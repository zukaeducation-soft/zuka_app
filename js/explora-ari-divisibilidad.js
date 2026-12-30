// Aritmética · «Divisibilidad y Primos», contada con historias (spec 2026-12-27-aritmetica-narrada): por qué la hora tiene 60 minutos,
// el dígito que vigila los libros, el reto RSA-129, el cuadrado de Euclides y la cita de los planetas de las Voyager. Cada idea se
// explica dentro de su historia y luego se mueve sobre la figura; los ejercicios van repartidos (xpNarra, js/explora-molde.js).
// Los ejemplos no son los de los ejercicios, la evaluación ni el gimnasio. Escenas: SIM.modelos['nr-dv-…'].
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x)), EPS = 1e-6;
  // Muchas piezas del mismo color en un solo trazo: al cambiar de número se reacomodan juntas. l: [x, y, ancho, alto].
  const piezas = (l, cls) => H.p(l.map(([x, y, w, h]) => `M${R(x * 100) / 100} ${R(y * 100) / 100} h${R(w * 100) / 100} v${R(h * 100) / 100} h${R(-w * 100) / 100} Z`).join(' '), cls);
  const parim = (l, a, b) => piezas(l.filter(q => !q[4]), a) + piezas(l.filter(q => q[4]), b);   // alternadas en dos colores
  const va = q => c01(q * 2 - 1);   // lo que comparte sitio: uno termina de salir antes de que entre el otro
  const rango = (n, f) => Array.from({ length: Math.max(0, R(n)) }, (_, i) => f(i));
  const mcd = (a, b) => (b ? mcd(b, a % b) : a), entero = x => Math.abs(x - R(x)) < 0.02;
  const nada = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: solo se mira
  const nom = (dib, xk) => dib.replace(/data-xk="[^"]*"/, `data-xk="${xk}"`);
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${R(x * 100) / 100}" y="${R(y * 100) / 100}" style="text-anchor:${a}">${s}</text>`;
  const pol = (x, y, r, g) => [x + r * Math.sin(g * Math.PI / 180), y - r * Math.cos(g * Math.PI / 180)];   // g: grados desde arriba, como un reloj
  const giro = (x, y, cx, cy) => (Math.atan2(x - cx, cy - y) * 180 / Math.PI + 360) % 360;
  const tajada = (x, y, r, a, b, cls) => { const p = pol(x, y, r, a), q = pol(x, y, r, b), f = k => k.map(z => R(z * 100) / 100).join(' '); return b - a < 0.3 ? '' : H.p(`M${x} ${y} L${f(p)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${f(q)} Z`, cls); };
  // Frases con un hueco: [antes, después, la palabra que va]. Se completan arrastrando fichas.
  const frases = (texto, l, fichas, pista, idea) => xpHaz('fichas', texto, {
    slots: l.map((q, i) => ({ x: 164, y: 28 + i * 50, w: 92 })), alto: l.length * 50 + 6, fichas, meta: l.map(q => q[2]), pista,
    fondo: K => l.map((q, i) => K.t(110, 33 + i * 50, q[0], 'b', 'end') + K.t(218, 33 + i * 50, q[1], 'b', 'start')).join(''),
  }, idea);
  // Cinta de cifras: los números arriba y la perilla corre por la línea. Va con mandoCifra.
  const cinta = (y, val, n = 10, ult) => H.l(40, y, 40 + (n - 1) * 27, y, 'li') + rango(n, i => H.t(40 + i * 27, y - 16, i === n - 1 && ult ? ult : i, i === R(val) ? 'b ho' : 'hm')).join('');
  const mandoCifra = (et, k, y, max = 9) => ({ et, min: 0, max, paso: 1, cara: 'h', en: v => [40 + v[k] * 27, y], de: x => (x - 40) / 27 });
  const foco = (x, y, on, t) => H.c(x, y, 15, on ? 'lima' : 'gris2') + (on ? tinta(x, y + 6, t, 'b') : H.t(x, y + 6, t, 'b hm'));
  const libro = (x, y, w, h, cls) => H.r(x, y - h, w, h, cls, 1.5) + H.r(x + w * 0.2, y - h * 0.82, w * 0.6, 2.4, 'velo2');
  const COL = ['rojo', 'azul', 'oro', 'verde', 'tela2', 'barro', 'fuego'];
  // Un número grande, cifra por cifra; las últimas k, doradas.
  const cifras = (x, y, n, k = 0) => { const t = String(n), m = t.length; return [...t].map((q, i) => H.t(x + i * 17 + (m > 3 && i >= m - 3 ? 7 : 0), y, q, i >= m - k ? 'B ho' : 'B hs')).join(''); };

  // ============================================================================================= 1 · por qué la hora tiene 60 minutos
  const zigurat = (x, y) => H.g(x, y, 1, H.r(-62, -26, 124, 26, 'barro2') + H.r(-47, -50, 94, 24, 'barro') + H.r(-32, -72, 64, 22, 'barro2') + H.r(-17, -92, 34, 20, 'barro') + H.p('M-9 0 L-5 -72 H5 L9 0 Z', 'papel') + H.p('M12 0 L8 -72 H32 V-50 H47 V-26 H62 V0 Z', 'velo') + H.r(-4, -86, 8, 14, 'gris2'), 0, 'zigurat');
  const cuna = (x, y, s = 1) => H.p(`M${x - 4 * s} ${y - 6 * s} H${x + 4 * s} L${x} ${y + 7 * s} Z`, 'barro2');   // la marca de la caña en el barro
  const tablilla = (x, y, w, h) => H.r(x, y + 3, w, h, 'barro2', 12) + H.r(x, y, w, h, 'barro', 12);
  const jarra = (x, y, cls) => H.p(`M${R(x * 100) / 100 - 3.4} ${R(y * 100) / 100 - 7.5} h6.8 v2.4 c5 1.6 5.6 8.4 -0.6 12 h-5.6 c-6.2 -3.6 -5.6 -10.4 -0.6 -12 Z`, cls);
  const caraReloj = (x, y, q) => H.c(x, y, q + 5, 'gris2') + H.c(x, y, q, 'papel') + rango(12, i => { const a = pol(x, y, q - 3, i * 30), b = pol(x, y, q - 8, i * 30); return H.l(...a, ...b, 'lig fino'); }).join('');
  M['nr-dv-babel'] = {
    ...nada, alto: 184, v: { sol: 1, b: 0, d: 0, r: 0, q: 0, doce: 0, cien: 0 },
    dib(v) {
      let s = H.noche(184) + H.f(v.sol, H.c(150, 34, 15, 'oro'), 'sol') + H.suelo(140, 184) + zigurat(76, 142);
      s += H.persona(178, 172, 1.15, { tela: 3, pelo: 'barba', mano: [25, -46] });
      s += H.f(va(1 - v.r), tablilla(216, 26, 108, 104) + [0, 1, 2].map(i => cuna(236 + i * 13, 44) + cuna(284 + i * 13, 44)).join('') + H.f(va(1 - v.b), [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => cuna(234 + i * 18, 68 + j * 20, 0.8)).join('')).join(''), 'marcas')
        + H.f(va(v.b * (1 - v.d)), tinta(270, 96, '60', 'B'), 'sesenta') + H.f(va(v.d), ['2 grupos de 30', '3 grupos de 20', '4 grupos de 15'].map((t, i) => tinta(270, 72 + i * 21, t, 's')).join(''), 'grupos'), 'tablilla');
      s += H.f(va(v.r), caraReloj(270, 78, 44) + H.l(270, 78, 270, 46, 'lig') + H.l(270, 78, 292, 78, 'lig fino') + H.c(270, 78, 3, 'negro'), 'reloj');
      s += H.f(va(v.q), H.t(270, 148, '¿60 o 100?', 'b ho'), 'duda') + H.f(va(v.doce), H.t(270, 148, '12 divisores', 'b hl'), 'doce');
      return s + H.f(va(v.cien), H.t(270, 148, 'París, 1793: 100', 'hr'), 'cien');
    },
  };
  // Cántaros en filas de c. Los que no completan fila quedan en rojo; los que se quitaron (de n0 a n), en sombra.
  const FX = 30, FY = 16, FU = 23, FH = 17, sitio = (v, i) => { const c = Math.max(1, R(v.c)); return [FX + (i % c + 0.5) * FU, FY + Math.floor(i / c) * FH]; };
  M['nr-dv-filas'] = {
    alto: 190, v: { n: 60, n0: 0, c: 10 },
    mandos: {
      c: { et: 'Cántaros por fila', min: 6, max: 12, paso: 1, cara: 'h', en: v => [FX + v.c * FU + 11, FY], de: x => (x - FX - 11) / FU },
      n: { et: 'Cántaros que quedan', min: 40, max: 60, paso: 1, cara: 'h', en: v => sitio(v, R(v.n) - 1), de: (x, y, v) => { const f = Math.max(0, R((y - FY) / FH)); return Math.max(40, Math.min(v.n0 || 60, f * v.c + Math.max(0, Math.min(v.c - 1, R((x - FX) / FU - 0.5))) + 1)); }, limita: v => v.n <= (v.n0 || 60) },
    },
    calc: v => ({ f: Math.floor(R(v.n) / R(v.c)), s: R(v.n) % R(v.c) }),
    dib(v, K, c) {
      const n = R(v.n);
      return H.noche(190) + rango(Math.max(n, v.n0), i => { const [x, y] = sitio(v, i); return i < n ? jarra(x, y, i >= n - c.s ? 'rojo' : 'oro') : jarra(x, y, 'velo2'); }).join('');
    },
    lee: (v, c) => `$${R(v.n)} = ${c.f} \\cdot ${R(v.c)}${c.s ? ` + ${c.s}` : ''}$`,
    dice: (v, c) => (c.s ? `${c.f} filas completas de ${R(v.c)} y ${c.s} ${c.s === 1 ? 'cántaro suelto' : 'cántaros sueltos'}.` : `${c.f} filas de ${R(v.c)}: no queda ninguno suelto.`),
  };
  // La hora como un círculo de 60 minutos partido en pedazos de m.
  const RX = 126, RY = 92, RR = 72;
  M['nr-dv-hora'] = {
    alto: 184, v: { m: 30 },
    mandos: { m: { et: 'Minutos de cada pedazo', min: 2, max: 30, paso: 1, cara: 'xy', en: v => pol(RX, RY, RR, v.m * 6), de: (x, y) => { const g = giro(x, y, RX, RY); return g > 270 ? 2 : g / 6; } } },
    calc: v => ({ k: Math.floor(60 / v.m + EPS), s: 60 - Math.floor(60 / v.m + EPS) * v.m }),
    dib(v, K, c) {
      const q = R(c.s), fijo = entero(v.m) && entero(c.s) ? 1 : 0;
      let s = H.noche(184) + H.c(RX, RY, RR + 6, 'gris2') + H.c(RX, RY, RR, 'papel');
      s += rango(c.k, i => tajada(RX, RY, RR, i * v.m * 6, (i + 1) * v.m * 6, i ? (i % 2 ? 'azul' : 'vidrio') : 'oro')).join('') + (c.s > 0.05 ? tajada(RX, RY, RR, c.k * v.m * 6, 360, 'rojo') : '');
      s += rango(60, i => H.l(...pol(RX, RY, RR - 1, i * 6), ...pol(RX, RY, RR - (i % 5 ? 4 : 9), i * 6), 'lin')).join('') + H.c(RX, RY, 4, 'negro');
      return s + H.f(fijo, H.t(270, 70, c.k, 'B ha') + H.t(270, 90, c.k === 1 ? 'pedazo' : 'pedazos', 's hm') + (q > 0 ? H.t(270, 122, q, 'B hr') + H.t(270, 142, 'sin usar', 's hm') : H.t(270, 126, 'justo', 'b hl')), 'cuenta');
    },
    lee: (v, c) => `$60 = ${c.k} \\cdot ${R(v.m)}${R(c.s) ? ` + ${R(c.s)}` : ''}$`,
    dice: (v, c) => (R(c.s) ? `El ${R(v.m)} cabe ${c.k} veces y deja ${R(c.s)} min: no es divisor de 60.` : `El ${R(v.m)} cabe justo ${c.k} veces: es divisor de 60.`),
  };
  // n ladrillos en f filas iguales; lo que no alcanza queda en rojo. En la tablilla se anotan las parejas encontradas.
  const LH = 13.5;
  M['nr-dv-ladrillos'] = {
    alto: 184, v: { n: 24, f: 1, ver: 1, rot: 0, una: 0, todo: 0 },
    mandos: { f: { et: 'Cuántas filas', min: 1, max: 10, paso: 1, cara: 'v', en: v => [118, 14 + v.f * LH + 13], de: (x, y) => (y - 27) / LH } },
    calc(v) { const n = R(v.n), f = Math.max(1, R(v.f)); return { q: Math.floor(n / f), s: n % f }; },
    dib(v, K, c) {
      const n = R(v.n), f = Math.max(1, R(v.f)), col = c.q + (c.s ? 1 : 0), u = Math.min(18, 196 / col), pares = rango(f, i => i + 1).filter(d => n % d === 0 && d * d <= n);
      let s = H.noche(184);
      for (let j = 0; j < f; j++) s += H.r(20, 14 + j * LH, c.q * u - 0.6, LH - 1.5, j % 2 ? 'barro' : 'oro', 1) + (j < c.s ? H.r(20 + c.q * u, 14 + j * LH, u - 0.6, LH - 1.5, 'rojo', 1) : '');
      if (u > 3) for (let i = 1; i < c.q; i++) s += H.l(20 + i * u, 14, 20 + i * u, 14 + f * LH - 1.5, 'lin');
      return s + H.f(v.ver, tablilla(238, 14, 88, 26 + Math.max(4, pares.length) * 21) + tinta(282, 33, n, 'b') + pares.map((d, i) => tinta(282, 55 + i * 20, `${d} · ${n / d}`)).join(''), 'tabla')
        + H.f(v.una, H.r(17, 11, c.q * u + 5, LH + 4, 'lio', 3) + H.t(232, 26, c.q, 'b ho', 'start') + H.t(20, 112, 'una fila cabe justo: divisor', 'ho', 'start'), 'una')
        + H.f(v.todo, H.r(17, 11, c.q * u + 5, f * LH + 5, 'lil', 3) + H.t(232, 46, n, 'b hl', 'start') + H.t(20, 134, 'el muro entero repite la fila: múltiplo', 'hl', 'start'), 'todo')
        + H.f(v.rot, H.t(20, 166, `${f} filas de ${c.q}`, 'hm', 'start'), 'rot');
    },
    lee: (v, c) => `$${R(v.n)} = ${R(v.f)} \\cdot ${c.q}${c.s ? ` + ${c.s}` : ''}$`,
    dice: (v, c) => (c.s ? `En ${R(v.f)} filas ${c.s === 1 ? 'sobra 1 ladrillo' : `sobran ${c.s} ladrillos`}: el ${R(v.f)} no es divisor de ${R(v.n)}.` : R(v.f) * R(v.f) > R(v.n) ? 'Esa pareja ya salió, al revés.' : `${R(v.f)} y ${c.q}: los dos dividen a ${R(v.n)}.`),
  };
  // Una caravana que acampa cada a kilómetros.
  const burro = (x, y) => H.g(x, y, 1, H.e(0, 1, 20, 3, 'sombra') + [-11, -6, 7, 12].map(k => H.r(k - 1.5, -13, 3, 13, 'piedra2', 1)).join('') + H.e(0, -18, 17, 8, 'piedra') + H.p('M10 -20 L20 -36 L26 -36 L31 -28 L27 -25 L22 -27 L17 -13 Z', 'piedra') + H.p('M20 -35 L18 -45 L24 -37 Z M24 -36 L25 -46 L28 -36 Z', 'piedra2') + H.p('M-17 -20 Q-23 -14 -20 -7', 'lig fino') + H.r(-9, -31, 16, 12, 'barro', 3) + H.r(-2.5, -31, 3, 12, 'barro2') + H.c(26, -31, 1.2, 'negro'), 0, 'burro');
  const CX = (v, t) => 28 + t * 276 / v.max;
  M['nr-dv-caravana'] = {
    alto: 164, v: { a: 12, k: 0, max: 72, muro: 0 },
    mandos: { k: { et: 'Jornadas', min: 0, max: 6, paso: 1, cara: 'h', en: v => [CX(v, v.k * v.a), 58], de: (x, y, v) => (x - 28) * v.max / 276 / v.a, limita: v => v.k * v.a <= v.max } },
    calc: v => ({ x: R(v.k) * v.a }),
    dib(v, K, c) {
      let s = H.noche(164, { luna: [306, 30] }) + H.p('M0 100 Q60 74 130 96 T270 88 T340 96 V112 H0 Z', 'monte') + H.suelo(106, 164);
      if (v.muro) s += H.g(CX(v, v.muro), 107, 1, H.r(-13, -40, 26, 40, 'barro') + [-13, -4, 5].map(k => H.r(k, -47, 8, 8, 'barro')).join('') + H.r(-5, -16, 10, 16, 'gris2'), 0, 'ciudad') + H.t(CX(v, v.muro), 156, `ciudad: ${v.muro}`, 's hr');
      s += rango(Math.floor(v.max / v.a) + 1, i => H.f(c01(v.k - i + 1), H.l(CX(v, i * v.a), 107, CX(v, i * v.a), 116, 'lib') + H.c(CX(v, i * v.a), 107, 3.5, 'lima') + H.t(CX(v, i * v.a), 134, i * v.a, 'hl'), `camp${i}`)).join('');
      return s + burro(CX(v, v.k * v.a), 107);
    },
    lee: (v, c) => `$${v.a} \\cdot ${R(v.k)} = ${c.x}$`,
    dice: (v, c) => (R(v.k) === 0 ? 'Arrastra la caravana: avanza de campamento en campamento.' : v.muro ? (c.x < v.muro ? `Duermen en el km ${c.x}: la ciudad sigue adelante.` : `Duermen en el km ${c.x}: ya pasaron la ciudad.`) : `Van ${R(v.k)} ${R(v.k) === 1 ? 'jornada' : 'jornadas'} de ${v.a} km.`),
  };
  // Dos tiras: una fija de b y otra de n que se estira. Se ve cuál cabe dentro de cuál.
  M['nr-dv-tiras'] = {
    alto: 150, v: { b: 20, n: 10 },
    mandos: { n: { et: 'Largo de tu tira', min: 4, max: 60, paso: 1, cara: 'h', en: v => [24 + v.n * 4.75 + 8, 110], de: x => (x - 32) / 4.75 } },
    calc(v) { const n = R(v.n); return { mult: n % v.b === 0, div: v.b % n === 0 }; },
    dib(v, K, c) {
      const n = R(v.n), u = 4.75, chica = Math.min(n, v.b), larga = Math.max(n, v.b), y = n <= v.b ? 40 : 96, veces = Math.floor(larga / chica);
      let s = K.t(24, 32, `la tira de ${v.b}`, 's tg', 'start') + K.r(24, 40, v.b * u, 28, 'fg', 4) + K.t(24, 88, `tu tira: ${n}`, 's ta', 'start') + K.r(24, 96, v.n * u, 28, 'fa', 4);
      for (let i = 1; i <= veces; i++) if (i * chica < larga) s += K.l(24 + i * chica * u, y, 24 + i * chica * u, y + 28, 'gr');
      return s + (larga % chica ? K.r(24 + veces * chica * u, y, (larga % chica) * u, 28, 'ff', 3) : '');
    },
    lee: (v, c) => (c.mult ? `$${R(v.n)} = ${R(v.n) / v.b} \\cdot ${v.b}$` : c.div ? `$${v.b} = ${v.b / R(v.n)} \\cdot ${R(v.n)}$` : ''),
    dice: (v, c) => (c.mult && c.div ? 'Son iguales: cada una cabe una vez en la otra.' : c.mult ? `El ${R(v.n)} se arma repitiendo el ${v.b}: es múltiplo.` : c.div ? `El ${R(v.n)} cabe justo en ${v.b}: es divisor, no múltiplo.` : 'Ninguna cabe justo en la otra: queda un pedazo rojo.'),
  };
  const hormiga = (x, y) => H.g(x, y, 1, H.e(-13, 0, 9, 7, 'bicho') + H.e(0, 0, 6, 4.5, 'bicho') + H.c(12, -1, 6, 'bicho') + H.p('M-4 3 L-9 13 M0 4 L0 14 M4 3 L9 13 M-4 -3 L-9 -13 M0 -4 L0 -14 M4 -3 L9 -13', 'lib fino') + H.p('M16 -5 L23 -11 M17 1 L25 4', 'lib fino') + H.c(14, -2, 1.3, 'ojo'), 0, 'hormiga');
  M['nr-dv-v1'] = hisVueltas([
    () => H.suelo(28, 180) + [[64, 74], [170, 60], [276, 78], [118, 126], [226, 128]].map(([x, y], i) => nom(hormiga(x, y), `horm${i}`)).join('') + H.t(170, 172, '6, 12, 18, 24, 30', 'ho'),
    () => H.r(62, 26, 216, 128, 'gris', 10) + rango(30, i => H.e(84 + (i % 6) * 34, 46 + (i / 6 | 0) * 22, 12, 9.5, 'barro') + H.e(81 + (i % 6) * 34, 43 + (i / 6 | 0) * 22, 4, 3, 'brillo')).join('') + H.t(170, 174, '5 filas de 6', 'ho'),
    () => H.suelo(136, 180) + H.r(60, 44, 220, 92, 'papel', 4) + H.r(150, 56, 40, 40, 'rojo', 4) + H.r(165, 62, 10, 28, 'blanco') + H.r(156, 71, 28, 10, 'blanco') + [76, 104, 212, 240].map(x => H.r(x, 60, 18, 20, 'vidrio', 2)).join('') + H.r(154, 104, 32, 32, 'gris2') + ['mañana', 'tarde', 'noche'].map((t, i) => H.t(70 + i * 100, 154, t, 's hm') + H.t(70 + i * 100, 174, '8 h', 'ho')).join(''),
    () => H.c(170, 92, 68, 'agua') + rango(8, i => H.l(170, 92, ...pol(170, 92, 68, i * 45), 'lib fino')).join('') + [['0', 0], ['90', 90], ['180', 180], ['270', 270]].map(([t, g]) => { const p = pol(170, 92, g % 180 ? 90 : 78, g); return H.t(p[0], p[1] + 5, t, 'ho'); }).join(''),
  ]);

  xpNarra('ari-divisibilidad-1', {
    historia: simMira('nr-dv-babel', 'Hay un invento de barro que todavía llevas en la **muñeca**. Esta es su historia.', {}, [
      ['Babilonia, hace casi 4 000 años. En una escuela de escribas se hacen cuentas sobre barro.', {}],
      ['Tú juntas de diez en diez. En Babilonia, los grupos grandes eran de 60.', { b: 1 }],
      ['Con 60 repartían grano, tierra o plata, y pocas veces quedaba algo suelto.', { d: 1 }],
      ['La ciudad cayó y el barro se secó. El 60 siguió vivo: son los minutos de una hora.', { r: 1, sol: 0 }],
      ['Cien parece más cómodo. ¿Qué tiene el 60 que no tenga el 100?', { q: 1 }],
    ], 'El secreto está en **repartir sin que sobre**.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-dv-filas', 'Hay **50 cántaros** de aceite. Alarga las filas hasta que queden de **8** y mira los sueltos.',
      { v: { n: 50, c: 7 }, mueve: ['c'], hasta: (c, v) => v.c === 8, sol: { c: 8 }, predice: { q: 'En filas de 8, ¿cuántos quedan sueltos?', ops: ['6', '2', '8'], bien: 1, porque: 'Salen 6 filas, que son 48, y sobran 2. El 6 es el cociente.' } }, '50 = 6 · 8 + 2: el **cociente** es 6 y el **residuo**, 2.')),
    ideas: [
      ['Repartir exacto', ['dv-sobrantes'],
        simMira('nr-dv-filas', 'Pon a prueba el número favorito de Babilonia: **60 cántaros** en filas iguales.', { n: 60, c: 12 }, [
          ['Filas de 12: salen cinco y no queda ninguno suelto.', {}, '$60 = 5 \\cdot 12$'],
          ['Filas de 10: salen seis. Tampoco sobra nada.', { c: 10 }, '$60 = 6 \\cdot 10$'],
          ['Filas de 7: salen ocho y quedan 4 en rojo. Ese sobrante es el residuo.', { c: 7 }, '$60 = 8 \\cdot 7 + 4$'],
          ['Si quitas justo esos 4, las filas vuelven a quedar completas.', { n: 56, n0: 60 }, '$56 = 8 \\cdot 7$'],
          ['Cuando el residuo es cero, la división es exacta.', { n: 60, n0: 0, c: 6 }, '$60 \\div 6 = 10$'],
        ], 'División **exacta**: residuo cero. Si sobra, basta quitar el residuo.'),
        simHaz('nr-dv-filas', 'Hay **52 cántaros** y van en filas de **6**. Quita desde el último **lo menos posible** para que no sobre ninguno.',
          { v: { n: 52, n0: 52, c: 6 }, mueve: ['n'], hasta: (c, v) => v.n === 48, sol: { n: 48 }, predice: { q: '¿Con cuántos cántaros sale exacto?', ops: ['50', '44', '48'], bien: 2, porque: 'En 52 caben 8 filas de 6, que son 48. Se quita el residuo: 4.' } }, 'Se quita el **residuo**, ni uno más.')],
      ['Divisor: cabe justo', ['dv-rectangulos'],
        simMira('nr-dv-hora', 'Ahora reparte **una hora**. El círculo tiene 60 rayitas, una por minuto.', { m: 30 }, [
          ['Media hora son 30 minutos: cabe dos veces, justo.', {}, '$60 = 2 \\cdot 30$'],
          ['Un cuarto de hora: 15 minutos, cuatro veces.', { m: 15 }, '$60 = 4 \\cdot 15$'],
          ['El número que cabe justo en otro se llama su divisor.', { m: 20 }, '$20 \\text{ es divisor de } 60$'],
          ['Pedazos de 8 minutos: caben siete y quedan 4 sin usar. El 8 no es divisor.', { m: 8 }, '$60 = 7 \\cdot 8 + 4$'],
          ['El 1 siempre cabe, y el 60 cabe una vez en sí mismo: también son divisores.', { m: 5 }, '$1 \\text{ y } 60$'],
        ], '**Divisor** de un número: el que cabe justo en él, con residuo cero.'),
        simHaz('nr-dv-hora', 'Una clase de una hora se parte en **5 momentos iguales**. Arrastra el borde del pedazo dorado hasta lograrlo.',
          { v: { m: 20 }, hasta: (c, v) => v.m === 12, sol: { m: 12 }, predice: { q: '¿Cuánto dura cada momento?', ops: ['5 min', '10 min', '12 min'], bien: 2, porque: '5 pedazos de 12 son 60. De a 5 minutos saldrían 12 pedazos.' } }, 'El 12 y el 5 son divisores de 60: van **juntos**.')],
      ['Vienen en parejas', ['dv-parejas'],
        simMira('nr-dv-ladrillos', 'En Babilonia se aprendían una tabla de **parejas** que daban 60. Rehazla con ladrillos.', { n: 60, f: 1 }, [
          ['Una fila de 60. Ya hay dos divisores: el 1 y el 60.', {}, '$60 = 1 \\cdot 60$'],
          ['Dos filas de 30. Tres de 20. Cada acierto trae dos divisores.', { f: 3 }, '$2 \\cdot 30 \\quad 3 \\cdot 20$'],
          ['Cuatro de 15, cinco de 12, seis de 10.', { f: 6 }, '$4 \\cdot 15 \\quad 5 \\cdot 12 \\quad 6 \\cdot 10$'],
          ['Con siete filas sobran 4 ladrillos. Con ocho y con nueve también sobra.', { f: 7 }, '$60 = 7 \\cdot 8 + 4$'],
          ['Diez filas de 6: esa pareja ya salió, al revés. Terminamos: seis parejas.', { f: 10 }, '$6 \\cdot 2 = 12 \\text{ divisores}$'],
        ], 'Prueba 1, 2, 3… y anota la pareja. Cuando se repiten, ya están **todos**.'),
        simHaz('nr-dv-ladrillos', 'El día tiene **24 horas**. Agrega filas y busca todas las parejas, hasta la última que no se repite.',
          { v: { n: 24, f: 1 }, hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántos divisores tiene 24?', ops: ['4', '8', '6'], bien: 1, porque: 'Son 4 parejas: 1·24, 2·12, 3·8 y 4·6. Cada una trae dos.' } }, 'Los divisores de 24: 1, 2, 3, 4, 6, 8, 12 y 24.')],
      ['Múltiplos: seguir sumando', ['dv-primer-multiplo', 'dv-toca-multiplos'],
        simMira('nr-dv-caravana', 'Una caravana sale de Babilonia y **acampa cada 12 km**. Mira los números que va pisando.', { a: 12, k: 0 }, [
          ['Sale del kilómetro 0. Primer campamento: el 12.', { k: 1 }, '$12 \\cdot 1 = 12$'],
          ['Después, 24 y 36. Siempre 12 más.', { k: 3 }, '$12 \\cdot 3 = 36$'],
          ['Esos números son los múltiplos de 12: 12 por algo.', { k: 5 }, '$12 \\cdot 5 = 60$'],
          ['Y no se acaban: siempre se puede caminar un día más.', { k: 6 }, '$12, 24, 36, 48, 60, 72, \\ldots$'],
          ['El 0 también cuenta: es el múltiplo de cero jornadas.', { k: 0 }, '$12 \\cdot 0 = 0$'],
        ], '**Múltiplo** de 12: 12 multiplicado por 0, 1, 2, 3… Son infinitos.'),
        xpLazo('ari-operar-3', simHaz('nr-dv-caravana', 'Otra caravana acampa cada **14 km** y la ciudad está en el km **50**. Llévala al **primer** campamento que la pasa.',
          { v: { a: 14, k: 0, max: 72, muro: 50 }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿En qué kilómetro duerme?', ops: ['42', '56', '64'], bien: 1, porque: '14 · 3 = 42 no llega; 14 · 4 = 56 es el primero que pasa.' } }, 'La **tabla de multiplicar** del 14 es su lista de múltiplos.'))],
      ['Dos nombres, una cuenta', ['dv-palabras-division'],
        simMira('nr-dv-ladrillos', 'Un muro de **60 ladrillos** cuenta la misma cosa de dos maneras.', { n: 60, f: 2, ver: 0, rot: 1 }, [
          ['Cuatro filas de 15 hacen el muro completo.', { f: 4 }, '$60 = 4 \\cdot 15$'],
          ['El 15 cabe justo en 60: el 15 es divisor de 60.', { una: 1 }, '$15 \\text{ divide a } 60$'],
          ['El 60 se arma repitiendo 15: el 60 es múltiplo de 15.', { todo: 1 }, '$60 \\text{ es múltiplo de } 15$'],
          ['Con cinco filas de 12 pasa igual. El pequeño divide; el grande es el múltiplo.', { f: 5 }, '$60 = 5 \\cdot 12$'],
        ], 'Si $a \\cdot b = n$: $a$ y $b$ son **divisores** de $n$, y $n$ es **múltiplo** de los dos.'),
        frases('Una vuelta completa: **360 = 6 · 60**. Pon la palabra que va en cada frase.', [['60 es', 'de 360', 'divisor'], ['360 es', 'de 60', 'múltiplo'], ['6 es', 'de 360', 'divisor']],
          ['divisor', 'múltiplo', 'divisor', 'múltiplo', 'residuo'], '¿Cuál cabe dentro del otro? Ese es el divisor.', 'Una sola multiplicación, y salen todas las frases.')],
    ],
    aparece: simMira('nr-dv-v1', 'Filas completas y saltos iguales hay en **todas partes**.', {}, [
      ['Cada insecto tiene 6 patas: las de un grupo de hormigas siempre suman un múltiplo de 6.', {}, '$6 \\cdot 5 = 30$'],
      ['La cubeta de huevos de la tienda trae 30: cinco filas de seis, sin huecos.', { s: 1 }, '$30 = 5 \\cdot 6$'],
      ['Un hospital reparte el día en tres turnos iguales, porque 8 es divisor de 24.', { s: 2 }, '$24 = 3 \\cdot 8$'],
      ['La vuelta completa tiene 360 grados. También viene del 60, y se parte en muchos pedazos exactos.', { s: 3 }, '$360 = 6 \\cdot 60$'],
    ], 'Donde algo se reparte sin sobrar hay un **divisor**.'),
    error: simHaz('nr-dv-tiras', 'Error común: decir «10 es **múltiplo** de 20 porque cabe en él». Eso es ser divisor. Estira tu tira hasta un múltiplo de 20 **mayor que 20**.',
      { v: { n: 10 }, hasta: (c, v) => c.mult && v.n > 20, sol: { n: 40 }, predice: { q: '¿Cuál es múltiplo de 20?', ops: ['5', '30', '40'], bien: 2, porque: '40 = 2 · 20. El 5 es divisor de 20, y en 30 el 20 no cabe justo.' } }, 'Los divisores no pasan del número; los múltiplos mayores que 0 no bajan de él.'),
    errorJuegos: ['dv-numero-secreto'],
    problema: xpLazo('ari-operar-1', simHaz('nr-dv-ladrillos', 'En 1793, Francia estrenó horas de **100 minutos**, para que todo fuera de diez en diez. Busca las parejas de 100.',
      { v: { n: 100, f: 1 }, hasta: (c, v) => v.f === 10, sol: { f: 10 }, predice: { q: '¿Cuántos divisores tiene 100?', ops: ['Más de 12', '12', '9'], bien: 2, porque: 'Son 1·100, 2·50, 4·25, 5·20 y 10·10, y el 10 se cuenta una sola vez.' } }, '100 es más grande que 60, pero tiene **menos** divisores: 9 contra 12.')),
    final: simMira('nr-dv-babel', 'Ya puedes contestar: ¿por qué **60** y no 100?', { sol: 0, r: 0, b: 1 }, [
      ['Nadie dejó escrita la razón. Pero hay una pista muy buena.', {}],
      ['Entre 2, 3, 4, 5, 6, 10, 12… el 60 se reparte sin que sobre.', { d: 1 }],
      ['Es el número más pequeño que tiene doce divisores.', { r: 1, doce: 1 }],
      ['La hora francesa de 100 minutos gustó tan poco que en 1795 ya la habían suspendido.', { doce: 0, cien: 1 }],
      ['Cada vez que dices «un cuarto de hora», usas una cuenta de Babilonia.', { cien: 0, sol: 1, doce: 1 }, '$60 \\div 4 = 15$'],
    ], 'Tener muchos **divisores** hace que un número sirva para repartir.'),
    cierre: 'Divisor: cabe justo. Múltiplo: se arma repitiendo. Los divisores salen en parejas.',
  });

  // ============================================================================================= 2 · la cifra que vigila los libros
  const LOMOS = [[9, 34], [12, 40], [8, 30], [14, 38], [10, 42], [9, 33], [13, 37], [11, 41], [8, 35], [12, 31], [10, 39]];
  M['nr-dv-librero'] = {
    ...nada, alto: 184, v: { num: 0, mal: 0, cam: 0, vig: 0, q: 0, bien: 0 },
    dib(v) {
      let s = H.noche(184) + H.suelo(150, 184) + H.r(14, 20, 128, 132, 'tronco', 3);
      [62, 106, 148].forEach((y, j) => { s += H.r(18, y - 44 + (j ? 4 : 2), 120, j ? 40 : 42, 'hueco'); let x = 20; for (let i = 0; i < 10; i++) { const [w, h] = LOMOS[(i + j * 4) % 11]; if (x + w > 137) break; s += libro(x, y, w - 1, h - 4, COL[(i * 3 + j) % 7]); x += w; } });
      s += H.persona(186, 176, 1.1, { tela: 1, pelo: 'corto', piel: 2, mano: [24, -44] });
      s += H.r(222, 34, 104, 74, 'gris', 6) + H.r(228, 40, 92, 56, 'negro', 3) + H.r(262, 108, 24, 14, 'gris2') + H.r(236, 120, 76, 8, 'gris', 3) + H.r(216, 128, 116, 24, 'gris2', 2);
      s += H.f(va(1 - v.num), H.t(274, 73, 'pedidos', 'hm'), 'pant');
      s += H.f(va(v.num), H.t(274, 62, v.mal > 0.5 ? '030670615' : v.cam > 0.5 ? '030640651' : '030640615', v.mal > 0.5 || v.cam > 0.5 ? 'hr' : 'hs'), 'cod') + H.f(va(v.mal), H.t(274, 86, 'un 7 por un 4', 's hr'), 'mal') + H.f(va(v.cam), H.t(274, 86, '51 por 15', 's hr'), 'cam');
      s += H.f(va(v.vig), H.t(274, 87, '2', 'b ho') + H.c(274, 81, 12, 'lio fino'), 'vig') + H.f(v.q, H.t(274, 24, '¿cómo lo sabe?', 'ho'), 'duda');
      return s;
    },
  };
  // t cajas de 10 y u libros sueltos. Las cajas se parten solas en 2, 5 o 10; deciden los sueltos.
  M['nr-dv-cola'] = {
    alto: 186, v: { t: 13, u: 4, corte: 0 },
    mandos: { u: mandoCifra('Libros sueltos', 'u', 172) },
    calc: v => ({ n: R(v.t) * 10 + R(v.u) }),
    dib(v, K, c) {
      const u = R(v.u);
      let s = H.noche(186) + cifras(28, 36, c.n, 1);
      s += [2, 5, 10].map((q, i) => foco(216 + i * 44, 28, c.n % q === 0, q)).join('');
      s += rango(v.t, i => { const x = 20 + (i % 7) * 27, y = 54 + (i / 7 | 0) * 27; return H.r(x, y, 24, 23, 'barro', 3) + tinta(x + 12, y + 16, 10, 's') + H.f(v.corte, H.l(x + 12, y, x + 12, y + 23, 'lin'), `corte${i}`); }).join('');
      s += H.r(216, 110, 110, 5, 'tronco') + rango(u, i => libro(219 + i * 11.6, 110, 10, 38, COL[i % 7])).join('');
      return s + cinta(172, v.u);
    },
    lee: (v, c) => `$${c.n} = ${R(v.t)} \\cdot 10 + ${R(v.u)}$`,
    dice(v, c) { const l = [2, 5, 10].filter(q => c.n % q === 0); return l.length ? `${c.n} es divisible entre ${l.join(l.length > 2 ? ', ' : ' y ')}.` : `${c.n} no es divisible entre 2, ni 5, ni 10.`; },
  };
  // Cada centena esconde 99 + 1 y cada decena, 9 + 1. Los unos sobrantes bajan a formar grupos de `por`.
  M['nr-dv-nueves'] = {
    alto: 190, v: { a: 2, d: 3, b: 4, por: 9, e: 1, hueco: 1, ap: 0, gr: 1 },
    mandos: { d: mandoCifra('La cifra de las decenas', 'd', 176) },
    calc: v => ({ n: R(v.a) * 100 + R(v.d) * 10 + R(v.b), s: R(v.a) + R(v.d) + R(v.b) }),
    dib(v, K, c) {
      const a = R(v.a), d = R(v.d), b = R(v.b), por = Math.max(2, R(v.por)), x0 = 14, xd = x0 + a * 36 + (a ? 8 : 0), xu = xd + d * 10 + 6;
      let s = H.noche(190) + (a ? H.t(150, 26, a, 'B hs') : '') + H.t(170, 26, d, v.hueco ? 'B ho' : 'B hs') + H.t(190, 26, b, 'B hs');
      const base = i => (i < a ? [x0 + i * 36 + 22, 38] : i < a + d ? [xd + (i - a) * 10, 38] : [xu + Math.floor((i - a - d) / 3) * 11, 38 + ((i - a - d) % 3) * 11]);
      const W = 14, sit = i => [16 + i * W + Math.floor(i / por) * 6, 92];
      s += H.f(1 - 0.65 * v.ap, rango(a, i => H.p(`M${x0 + i * 36} 38 h21 v10 h11 v22 h-32 Z`, 'azul') + tinta(x0 + i * 36 + 14, 64, 99, 's')).join('') + rango(d, i => H.r(xd + i * 10, 49, 8.5, 21, 'vidrio', 1)).join(''), 'bloques');
      s += rango(c.s, i => { const p = base(i), q = sit(i), k = v.e; return H.r(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, 9 + k * 2.5, 9 + k * 2.5, k > 0.9 && i >= c.s - c.s % por ? 'rojo' : 'oro', 1.5); }).join('');
      if (v.e > 0.9) s += H.f(v.gr, rango(Math.floor(c.s / por), g => H.r(sit(g * por)[0] - 3, 88, por * W + 1, 20, 'lil', 4)).join(''), 'grupos');
      s += H.f(v.e, H.t(16, 130, `sobran ${c.s}`, 'ho', 'start') + H.t(326, 130, c.s % por ? `grupos de ${por}: no cierra` : `grupos de ${por}: justo`, c.s % por ? 'hr' : 'hl', 'end'), 'cuenta');
      return s + (v.hueco ? cinta(176, v.d) : '');
    },
    lee: (v, c) => `$${[v.a, v.d, v.b].map(R).filter((x, i) => i || x).join(' + ')} = ${c.s}$`,
    dice: (v, c) => (c.s % v.por ? `${c.n}: las cifras suman ${c.s}, que no es múltiplo de ${v.por}.` : `${c.n}: las cifras suman ${c.s}. Es divisible entre ${v.por}.`),
  };
  // Tarimas de 100 partidas en 4 pedazos de 25, y los últimos libros en columnas de 4.
  const cel4 = i => [122 + (i >> 2) * 16, 62 + (i % 4) * 18];
  M['nr-dv-cuartos'] = {
    alto: 176, v: { h: 19, r: 50, r0: 50, parte: 1, marca: 0 },
    mandos: { r: { et: 'Libros en columnas', min: 40, max: 50, paso: 1, cara: 'xy', en: v => cel4(R(v.r) - 1).map((z, i) => z + (i ? 6 : 5)), de: (x, y, v) => Math.max(40, Math.min(v.r0, Math.max(0, R((x - 127) / 16)) * 4 + Math.max(0, Math.min(3, R((y - 68) / 18))) + 1)), limita: v => v.r <= v.r0 } },
    calc: v => ({ n: R(v.h) * 100 + R(v.r), s: R(v.r) % 4 }),
    dib(v, K, c) {
      const r = R(v.r), d = v.parte * 3, ancho = 16 * Math.ceil(r / 4);
      let s = H.noche(176) + cifras(30, 38, c.n, 2) + H.f(v.marca, H.r(117, 56, ancho + 6, 78, 'lio', 6), 'marca');
      s += [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j], k) => H.r(22 + i * 36 + (i ? d : -d) / 2, 58 + j * 36 + (j ? d : -d) / 2, 36, 36, ['azul', 'vidrio', 'vidrio', 'azul'][k], 2) + H.f(v.parte, tinta(40 + i * 36, 81 + j * 36, 25, 's b'), `q${k}`)).join('');
      s += H.t(58, 152, `${R(v.h)} ${R(v.h) === 1 ? 'tarima' : 'tarimas'} de 100`, 's hm');
      s += rango(Math.max(r, v.r0), i => H.r(...cel4(i), 12, 14, i >= r ? 'velo2' : i >= r - c.s ? 'rojo' : i >> 2 & 1 ? 'barro' : 'oro', 2)).join('');
      return s + H.t(122, 152, c.s ? `columnas de 4: ${c.s === 1 ? 'queda' : 'quedan'} ${c.s}` : 'columnas de 4: completas', c.s ? 'hr' : 'hl', 'start');
    },
    lee: (v, c) => `$${R(v.r)} = 4 \\cdot ${Math.floor(R(v.r) / 4)}${c.s ? ` + ${c.s}` : ''}$`,
    dice: (v, c) => (c.s ? `Las tarimas no estorban. En la cola ${c.s === 1 ? 'queda 1 suelto' : `quedan ${c.s} sueltos`}: no es de 4.` : 'La cola quedó en columnas completas: el número es divisible entre 4.'),
  };
  // Dos puertas seguidas: ¿par? y ¿suma de cifras múltiplo de 3? La tarjeta avanza mientras cumple.
  const PX = n => 28 + (n - 430) * 14.9;
  const puerta = (x, on, t) => H.r(x - 27, 40, 54, 74, 'tronco', 3) + H.r(x - 21, 46, 42, 68, on ? 'luz' : 'barro2', 2) + (on ? '' : H.c(x + 14, 82, 2.6, 'oro')) + H.t(x, 32, t, on ? 'hl' : 'hr');
  M['nr-dv-puertas'] = {
    alto: 186, v: { n: 440 },
    mandos: { n: { et: 'El número', min: 430, max: 449, paso: 1, cara: 'h', en: v => [PX(v.n), 164], de: x => 430 + (x - 28) / 14.9 } },
    calc(v) { const n = R(v.n), s = String(n).split('').reduce((a, q) => a + +q, 0); return { n, s, par: n % 2 === 0, tres: s % 3 === 0 }; },
    dib(v, K, c) {
      const x = !c.par ? 46 : !c.tres ? 172 : 306;
      let s = H.noche(186) + H.suelo(114, 186) + puerta(110, c.par, '¿par?') + puerta(238, c.tres, `¿${c.s} es de 3?`);
      s += H.g(x, 0, 1, H.r(-25, 70, 50, 34, 'papel', 4) + tinta(0, 93, c.n, 'b') + H.r(-3, 104, 6, 11, 'gris'), 0, 'tarjeta');
      return s + H.l(28, 164, PX(449), 164, 'li') + rango(20, i => H.l(PX(430 + i), 160, PX(430 + i), 168, 'li')).join('') + [430, 435, 440, 445, 449].map(q => H.t(PX(q), 148, q, 's hm')).join('');
    },
    lee: (v, c) => `$${String(c.n).split('').join(' + ')} = ${c.s}$`,
    dice: (v, c) => (c.par && c.tres ? `${c.n} pasó las dos puertas: es divisible entre 6.` : !c.par ? `${c.n} es impar: no pasa la primera puerta.` : `${c.n} es par, pero sus cifras suman ${c.s}: no pasa la segunda.`),
  };
  // Cifras repartidas, una sí y otra no, en los dos platos de una balanza.
  M['nr-dv-once'] = {
    alto: 194, v: { m: 4, c: 3, d: 7, u: 3, sig: 1, pesa: 1, hueco: 1 },
    mandos: { c: mandoCifra('La cifra de las centenas', 'c', 182) },
    calc: v => ({ n: R(v.m) * 1000 + R(v.c) * 100 + R(v.d) * 10 + R(v.u), a: R(v.u) + R(v.c), b: R(v.d) + R(v.m) }),
    dib(v, K, c) {
      const q = [v.m, v.c, v.d, v.u].map(R), x = i => 65 + i * 70, incl = Math.max(-13, Math.min(13, (c.a - c.b) * 1.4)) * v.pesa, r = incl * Math.PI / 180;
      const P = s => [170 + s * 92 * Math.cos(r), 98 + s * 92 * Math.sin(r)], izq = P(-1), der = P(1);
      let s = H.noche(194) + q.map((n, i) => H.r(x(i) - 17, 10, 34, 36, i % 2 ? 'papel' : 'vidrio', 4) + tinta(x(i), 36, n, i === 1 && v.hueco ? 'B' : 'b')).join('');
      s += H.f(v.sig, q.map((_, i) => H.t(x(i), 64, i % 2 ? 'sobra 1' : 'falta 1', i % 2 ? 's ho' : 's ha')).join(''), 'signos');
      const plato = ([px, py], n, cls, t) => H.l(px, py, px - 20, py + 28, 'li fino') + H.l(px, py, px + 20, py + 28, 'li fino') + H.p(`M${R(px * 10) / 10 - 28} ${R(py * 10) / 10 + 28} h56 q-6 11 -28 11 q-22 0 -28 -11 Z`, 'gris') + H.t(px, py + 24, n, `b ${cls}`);
      s += H.f(v.pesa, H.p('M166 100 h8 l4 44 h-16 Z', 'gris2') + H.l(...izq, ...der, 'lib') + H.c(170, 98, 5, 'oro') + plato(izq, c.b, 'ha') + plato(der, c.a, 'ho'), 'balanza');
      return s + (v.hueco ? cinta(182, v.c) : '');
    },
    lee: (v, c) => `$${Math.max(c.a, c.b)} - ${Math.min(c.a, c.b)} = ${Math.abs(c.a - c.b)}$`,
    dice(v, c) { const d = Math.abs(c.a - c.b); return d % 11 ? `Diferencia ${d}: ${c.n} no es divisible entre 11.` : `Diferencia ${d}: ${c.n} es divisible entre 11.`; },
  };
  // Un ISBN de diez cifras: cada una por su puesto (10, 9, … 1). Abajo, lo que le sobra a la suma después de los grupos de 11.
  const ISBN = [0, 3, 0, 6, 4, 0, 6, 1, 5];
  M['nr-dv-isbn'] = {
    alto: 194, v: { d: 0, mal: 0, cam: 0, cinta: 1, tot: 1 },
    mandos: { d: mandoCifra('La cifra que vigila', 'd', 180, 10) },
    calc(v) {
      const q = [...ISBN, R(v.d)]; if (v.mal > 0.5) q[4] = 7; if (v.cam > 0.5) [q[7], q[8]] = [q[8], q[7]];
      const s = q.reduce((a, n, i) => a + n * (10 - i), 0); return { q, s, r: s % 11 };
    },
    dib(v, K, c) {
      const x = i => 35 + i * 30, roto = i => (v.mal > 0.5 && i === 4) || (v.cam > 0.5 && (i === 7 || i === 8));
      let s = H.noche(194) + H.r(12, 8, 316, 46, 'papel', 5) + rango(26, i => H.r(22 + i * 11.6, 12, i % 3 ? 2 : 4.6, 9, 'negro')).join('');
      s += c.q.map((n, i) => (roto(i) ? H.r(x(i) - 11, 25, 22, 25, 'rojo', 3) : i === 9 ? H.r(x(i) - 11, 25, 22, 25, 'oro', 3) : '') + tinta(x(i), 45, n === 10 ? 'X' : n, 'b')).join('');
      s += rango(10, i => H.t(x(i), 71, `×${10 - i}`, 's hm') + H.t(x(i), 90, c.q[i] * (10 - i), roto(i) ? 'hr' : i === 9 ? 'ho' : 'hs')).join('');
      s += H.f(v.tot, H.t(20, 120, `suma ${c.s}`, 'b hs', 'start') + rango(11, i => H.r(128 + i * 12, 106, 10, 15, c.r === 0 ? 'lima' : i < c.r ? 'rojo' : 'gris2', 2)).join('') + H.t(326, 120, c.r ? `sobran ${c.r}` : 'justo', c.r ? 'hr' : 'hl', 'end'), 'total');
      if (!v.cinta) s += H.persona(60, 188, 0.75, { tela: 1, piel: 2, mano: [24, -40] }) + H.c(170, 160, 17, 'gris2') + H.c(170, 160, 13, c.r ? 'rojo' : 'lima') + H.f(c.r ? 1 : 0, H.p('M142 146 q-8 14 0 28 M198 146 q8 14 0 28', 'lir'), 'timbre') + H.t(250, 166, c.r ? '¡error!' : 'en orden', c.r ? 'b hr' : 'b hl');
      return s + (v.cinta ? cinta(180, v.d, 11, 'X') : '');
    },
    lee: (v, c) => `$${c.s} = 11 \\cdot ${Math.floor(c.s / 11)}${c.r ? ` + ${c.r}` : ''}$`,
    dice: (v, c) => (c.r ? `La suma es ${c.s} y entre 11 sobran ${c.r}: este número no vale.` : `La suma es ${c.s}, múltiplo de 11: el código está bien.`),
  };
  const estrella = (x, y, q, rot, xk) => H.g(x, y, q, H.p(rango(10, i => { const p = pol(0, 0, i % 2 ? 9 : 25, i * 36); return `${i ? 'L' : 'M'}${R(p[0] * 10) / 10} ${R(p[1] * 10) / 10}`; }).join(' ') + ' Z', 'fuego') + rango(5, i => { const p = pol(0, 0, 13, i * 72); return H.c(...p, 2, 'brillo'); }).join(''), rot, xk);
  M['nr-dv-v2'] = hisVueltas([
    () => H.r(0, 0, 340, 180, 'agua2') + H.p('M0 138 Q80 126 170 138 T340 136 V180 H0 Z', 'barro') + [[56, 60, 8], [130, 96, 30], [206, 54, -14], [280, 92, 20]].map(([x, y, g], i) => estrella(x, y, 1.15, g, `est${i}`)).join('') + tinta(170, 166, '5, 10, 15, 20', 'b'),
    () => H.r(70, 20, 200, 134, 'papel', 8) + H.r(70, 20, 200, 34, 'rojo', 8) + H.t(170, 43, 'FEBRERO 2028', 'b hs') + rango(29, i => tinta(88 + (i % 10) * 18.2, 76 + (i / 10 | 0) * 28, i + 1, 's')).join('') + H.c(88 + 8 * 18.2, 128, 10.5, 'lir fino') + H.t(170, 174, '28 es de 4: año bisiesto', 'ho'),
    () => H.r(60, 34, 220, 100, 'papel', 8) + rango(30, i => H.r(82 + i * 6, 48, i % 4 === 1 ? 4 : 2, 50, 'negro')).join('') + tinta(170, 122, '7 70 1234 56789 ?', 'b') + H.l(52, 74, 288, 74, 'lir') + H.t(170, 164, 'la suma debe terminar en 0', 'ho'),
    () => H.suelo(146, 180) + H.r(92, 40, 156, 106, 'barro', 3) + H.p('M84 40 H256 L246 22 H94 Z', 'rojo') + rango(5, i => H.r(94 + i * 32, 40, 16, 12, i % 2 ? 'blanco' : 'rojo2')).join('') + H.r(108, 66, 60, 44, 'vidrio', 2) + H.r(188, 72, 42, 74, 'gris2', 2) + H.r(100, 118, 78, 20, 'papel', 2) + tinta(139, 133, 'NIT … - 4', 's b') + H.t(170, 172, 'la cifra tras el guion vigila', 'ho'),
  ]);

  xpNarra('ari-divisibilidad-2', {
    historia: simMira('nr-dv-librero', 'Hay libros que llevan un **vigilante** escondido en la contraportada.', {}, [
      ['Inglaterra, años sesenta. Una gran librería quiere manejar sus pedidos con un computador.', {}],
      ['Cada libro recibe un número. Pero la gente lo copia a mano y se equivoca.', { num: 1, mal: 1 }],
      ['Un 4 que parece 7. Dos cifras en desorden. Y llega el libro que no es.', { mal: 0, cam: 1 }],
      ['El estadístico Gordon Foster propone añadir una cifra más: solo para vigilar.', { cam: 0, vig: 1 }],
      ['¿Cómo puede una sola cifra descubrir un error en las otras?', { q: 1 }],
    ], 'La respuesta es un **criterio de divisibilidad**: mirar las cifras sin dividir.'),
    recuerda: xpLazo('ari-operar-1', simHaz('nr-dv-cola', 'Un pedido trae **6 cajas de 10** libros y unos sueltos. Mueve los sueltos hasta completar **67**.',
      { v: { t: 6, u: 2 }, hasta: (c, v) => v.u === 7, sol: { u: 7 }, predice: { q: 'De 67, ¿qué cifra cuenta los sueltos?', ops: ['El 6', 'El 7', 'Las dos'], bien: 1, porque: 'El 7 son unidades sueltas; el 6 son cajas completas de 10.' } }, 'En 67, el 6 vale 60 y el 7 vale 7: así funciona el **sistema decimal**.')),
    ideas: [
      ['Mirar el final: 2, 5 y 10', ['tabla-criterios'],
        simMira('nr-dv-cola', 'Llegan **134 libros**. ¿134 es **divisible** entre 2, entre 5 o entre 10? Es decir, ¿se reparte sin que sobre?', { t: 13, u: 4 }, [
          ['Trece cajas de 10 y 4 libros sueltos.', {}, '$134 = 13 \\cdot 10 + 4$'],
          ['Cada caja se parte sola: en 2 grupos de 5 o en 5 grupos de 2.', { corte: 1 }, '$10 = 2 \\cdot 5$'],
          ['Las cajas nunca estorban. Deciden los sueltos: 4 se parte en 2, pero no en 5.', { corte: 0 }, '$134 \\div 2 = 67$'],
          ['Con 5 sueltos pasa al revés: sirve el 5 y no el 2.', { u: 5 }, '$135 \\div 5 = 27$'],
          ['Con 0 sueltos sirven los tres.', { u: 0 }, '$130 \\div 10 = 13$'],
        ], 'Entre **2**: termina en 0, 2, 4, 6 u 8. Entre **5**: en 0 o 5. Entre **10**: en 0.'),
        simHaz('nr-dv-cola', 'Un pedido de **8_** libros debe repartirse entre **2** y también entre **5**. Cambia la última cifra.',
          { v: { t: 8, u: 7 }, hasta: (c, v) => v.u === 0, sol: { u: 0 }, predice: { q: '¿En qué cifra tiene que terminar?', ops: ['En 0', 'En 2', 'En 5'], bien: 0, porque: 'Con 2 no se reparte entre 5; con 5, no se reparte entre 2. El 0 cumple las dos.' } }, 'Entre 2 **y** entre 5: termina en 0. Es lo mismo que entre 10.')],
      ['Sumar las cifras: 3 y 9', ['dv-sobras-nueve', 'dv-cifra-hueco'],
        simMira('nr-dv-nueves', 'Con el 9, mirar el final no sirve. Abre el número **234** y verás por qué.', { a: 2, d: 3, b: 4, e: 0, hueco: 0, gr: 0 }, [
          ['Un 100 es 99 y 1 más. Un 10 es 9 y 1 más.', {}, '$100 = 99 + 1 \\quad 10 = 9 + 1$'],
          ['El 99 y el 9 se reparten entre 9. Solo quedan los unos amarillos.', { ap: 1 }],
          ['¿Cuántos son? Dos, tres y cuatro: justo las cifras.', { e: 1 }, '$2 + 3 + 4 = 9$'],
          ['Nueve sobrantes hacen un grupo más: 234 es divisible entre 9.', { gr: 1 }, '$234 = 9 \\cdot 26$'],
          ['Para el 3 vale lo mismo, porque 9 y 99 también son de 3.', { por: 3 }, '$234 = 3 \\cdot 78$'],
        ], 'Suma las cifras. Si la suma es múltiplo de **3** o de **9**, el número también.'),
        simHaz('nr-dv-nueves', 'De un código se borró la cifra del medio: **7_5**. Muévela hasta que el número sea divisible entre **9**.',
          { v: { a: 7, d: 0, b: 5 }, hasta: (c, v) => v.d === 6, sol: { d: 6 }, predice: { q: '¿Qué cifra se borró?', ops: ['El 3', 'El 6', 'El 9'], bien: 1, porque: '7 + 5 = 12, y el siguiente múltiplo de 9 es 18: faltan 6.' } }, 'Busca lo que falta para el próximo **múltiplo de 9**.')],
      ['Las dos últimas: 4', ['dv-parte-cien'],
        simMira('nr-dv-cuartos', 'Los libros viajan en **tarimas de 100**. ¿Un pedido grande se reparte entre 4 camiones?', { h: 3, r: 47, r0: 0, parte: 0 }, [
          ['Llegan 347 libros: 3 tarimas completas y 47 libros más.', {}, '$347 = 3 \\cdot 100 + 47$'],
          ['Una tarima se parte exacta en cuatro: 25 para cada camión.', { parte: 1 }, '$100 = 4 \\cdot 25$'],
          ['Así que las tarimas no estorban. Mira los últimos 47: sobran 3.', { marca: 1 }, '$47 = 4 \\cdot 11 + 3$'],
          ['Con 44 quedan columnas completas: 344 sí es divisible entre 4.', { r: 44, marca: 0 }, '$344 = 4 \\cdot 86$'],
          ['Y da igual si hay 3 tarimas u 80.', { h: 80, marca: 0 }, '$8\\,044 = 4 \\cdot 2\\,011$'],
        ], 'Entre **4**: solo cuentan las **dos últimas cifras**, porque 100 = 4 · 25.'),
        simHaz('nr-dv-cuartos', 'Hay **1 950 libros** para 4 camiones iguales. Quita desde el último **lo menos posible** para que no sobre ninguno.',
          { v: { h: 19, r: 50, r0: 50 }, hasta: (c, v) => v.r === 48, sol: { r: 48 }, predice: { q: '¿Con cuántos libros se puede?', ops: ['1 950', '1 948', '1 945'], bien: 1, porque: 'Mira el 50: 4 · 12 = 48 y sobran 2. Las 19 tarimas ya se parten.' } }, 'Terminar en cifra par **no basta** para el 4.')],
      ['Dos condiciones: 6', ['dv-dos-puertas'],
        simMira('nr-dv-puertas', 'Para el 6 no hay cifra mágica. Hay **dos puertas**, y se pasan las dos.', { n: 432 }, [
          ['Como 6 es 2 por 3, el número debe cumplir con el 2 y con el 3.', {}, '$6 = 2 \\cdot 3$'],
          ['435 es impar. Ni entra: que sus cifras sumen 12 no alcanza.', { n: 435 }, '$435 = 2 \\cdot 217 + 1$'],
          ['434 es par y entra, pero suma 11: se queda en la segunda.', { n: 434 }, '$4 + 3 + 4 = 11$'],
          ['438 es par y suma 15. Pasa las dos.', { n: 438 }, '$438 = 6 \\cdot 73$'],
        ], 'Entre **6**: el número es par **y** sus cifras suman un múltiplo de 3.'),
        xpLazo('ari-divisibilidad-1', simHaz('nr-dv-puertas', 'Empieza en **440** y avanza hasta el **primer múltiplo de 6** que encuentres.',
          { v: { n: 440 }, hasta: (c, v) => v.n === 444, sol: { n: 444 }, predice: { q: '¿Cuál es?', ops: ['441', '442', '444'], bien: 2, porque: '441 es impar; 442 suma 10. 444 es par y suma 12.' } }, 'El siguiente queda 6 más adelante: 450. Los **múltiplos** van de 6 en 6.'))],
      ['Una sí, una no: 11', ['dv-once-zigzag'],
        simMira('nr-dv-once', 'El vigilante de los libros usa el **11**. Pesa las cifras del número 5 357.', { m: 5, c: 3, d: 5, u: 7, sig: 0, pesa: 0, hueco: 0 }, [
          ['Un 100 es 99 y sobra 1. A un 10 le falta 1 para ser 11.', { sig: 0.01 }, '$100 = 99 + 1 \\quad 10 = 11 - 1$'],
          ['Desde la derecha: sobra, falta, sobra, falta. Una sí, una no.', { sig: 1 }, '$1\\,000 = 1\\,001 - 1$'],
          ['Pesa lo que sobra contra lo que falta: 7 y 3 contra 5 y 5.', { pesa: 1 }, '$7 + 3 = 10 \\quad 5 + 5 = 10$'],
          ['Se cancelan. La diferencia es 0: el número es divisible entre 11.', { sig: 0 }, '$5\\,357 = 11 \\cdot 487$'],
          ['También sirve si la diferencia es 11 o 22: son grupos de 11 completos.', { m: 9, c: 1, d: 5, u: 2, sig: 1 }, '$9\\,152: \\; 14 - 3 = 11$'],
        ], 'Entre **11**: suma las cifras una sí y una no. La diferencia debe ser 0, 11, 22…'),
        simHaz('nr-dv-once', 'Al código **4_73** le falta una cifra. Muévela hasta que sea divisible entre **11**.',
          { v: { m: 4, c: 3, d: 7, u: 3 }, hasta: (c, v) => v.c === 8, sol: { c: 8 }, predice: { q: '¿Qué cifra falta?', ops: ['El 4', 'El 0', 'El 8'], bien: 2, porque: 'De un lado 7 + 4 = 11; del otro hay 3 y falta 8 para igualar.' } }, 'La balanza en equilibrio: **4 873** = 11 · 443.')],
    ],
    aparece: simMira('nr-dv-v2', 'Alguien mira las **cifras** de un número muchas veces al día.', {}, [
      ['Casi todas las estrellas de mar tienen cinco brazos: juntas, sus brazos acaban en 0 o en 5.', {}, '$5 \\cdot 4 = 20$'],
      ['Casi siempre bastan las dos últimas cifras del año para saber si febrero tiene 29 días.', { s: 1 }, '$28 = 4 \\cdot 7$'],
      ['La caja suma las cifras del código de barras, unas por 1 y otras por 3. Debe dar un múltiplo de 10.', { s: 2 }],
      ['En Colombia, el NIT de un negocio trae tras el guion una cifra que se calcula con el 11.', { s: 3 }],
    ], 'Un **criterio** ahorra la división y, además, atrapa errores.'),
    error: simHaz('nr-dv-nueves', 'Error común: «termina en 3, entonces es de 3». El 13 lo desmiente: deja 1. Mueve la **decena** hasta que _3 sí sea divisible entre **3**.',
      { v: { a: 0, d: 1, b: 3, por: 3 }, hasta: (c, v) => v.d > 0 && c.s % 3 === 0, sol: { d: 6 }, predice: { q: '¿Cuál es divisible entre 3?', ops: ['23', '43', '63'], bien: 2, porque: '6 + 3 = 9. En cambio 2 + 3 = 5 y 4 + 3 = 7 no son de 3.' } }, 'Para el 2, el 5 y el 10 se mira el final. Para el 3 y el 9, la **suma**.'),
    errorJuegos: ['dv-odometro'],
    problema: xpLazo('ari-operar-3', simHaz('nr-dv-isbn', 'Un libro real: **0-306-40615-_**. Cada cifra se multiplica por su puesto. Pon el vigilante para que la suma sea múltiplo de **11**.',
      { v: { d: 0 }, hasta: (c, v) => v.d === 2, sol: { d: 2 }, predice: { q: 'Las otras nueve suman 130. ¿Cuál falta?', ops: ['0', '2', '9'], bien: 1, porque: '11 · 12 = 132: a 130 le faltan 2.' } }, 'La última cifra se elige para que la suma quede **justa** en 11. Si tiene que ser 10, se escribe X.')),
    final: simMira('nr-dv-isbn', 'Mira trabajar al **vigilante** cuando alguien copia mal.', { d: 2, cinta: 0, tot: 0 }, [
      ['Aquí está el código completo, con su última cifra dorada.', {}],
      ['El computador multiplica y suma: 132. Se divide entre 11, así que pasa.', { tot: 1 }, '$132 = 11 \\cdot 12$'],
      ['Alguien lee 7 donde decía 4. La suma cambia a 150 y suena la alarma.', { mal: 1 }, '$150 = 11 \\cdot 13 + 7$'],
      ['Otro cambia de lugar el 1 y el 5. Da 136: también lo atrapa.', { mal: 0, cam: 1 }, '$136 = 11 \\cdot 12 + 4$'],
      ['Aquel número se volvió el ISBN. Con diez cifras vigiló libros hasta 2006.', { cam: 0 }],
    ], 'El 11 atrapa cualquier cifra mal copiada. Su secreto: es **primo**, y eso viene ahora.'),
    cierre: 'Final para 2, 5 y 10; suma para 3 y 9; dos últimas para 4; dos puertas para 6; una sí y una no para 11.',
  });

  // ============================================================================================= 3 · el número de 129 cifras
  const N129 = ['11438162575788886766923577997614', '66120102182967212423625625618429', '35706935245733897830597123563958', '705058989075147599290026879543541'];
  const bala = (x, y, ab) => H.g(x, y, 1, H.r(-44, -86, 88, 86, 'gris2', 7) + H.r(-37, -79, 74, 72, ab > 0.5 ? 'hueco' : 'gris', 5) + (ab > 0.5 ? H.r(-26, -54, 52, 34, 'papel', 2) + [0, 1, 2].map(i => H.l(-20, -46 + i * 9, 20 - i * 6, -46 + i * 9, 'lig fino')).join('') + H.p('M37 -79 L58 -70 V2 L37 -7 Z', 'gris') : H.c(0, -43, 21, 'gris2') + H.c(0, -43, 15, 'oro') + H.p('M0 -56 V-30 M-13 -43 H13', 'lin') + H.r(-37, -72, 4, 14, 'gris2') + H.r(-37, -28, 4, 14, 'gris2')) + H.r(-38, 0, 14, 6, 'gris2') + H.r(24, 0, 14, 6, 'gris2'), 0, 'caja');
  const compu = (x, y, xk, on) => H.g(x, y, 1, H.r(-14, -22, 28, 18, 'gris', 2) + H.r(-11, -19, 22, 12, on ? 'azul' : 'negro', 1) + H.r(-9, -4, 18, 4, 'gris2'), 0, xk);
  M['nr-dv-reto'] = {
    ...nada, alto: 190, v: { num: 0, oro: 0, q: 0, red: 0, pq: 0, ab: 0, hoy: 0 },
    dib(v) {
      let s = H.noche(190) + H.suelo(150, 190);
      s += H.f(va(1 - v.red), [[52, 1, 'corto', 1], [98, 2, 'barba', 1], [144, 3, 'corto', 2]].map(([x, t, p, k], i) => nom(H.persona(x, 178, 1, { tela: t, pelo: p, piel: k, mano: [18, -44] }), `p${i}`)).join(''), 'gente');
      s += H.f(va(v.red), rango(12, i => compu(30 + (i % 6) * 34, 134 + (i / 6 | 0) * 38, `pc${i}`, 1)).join(''), 'red');
      s += bala(276, 172, v.ab);
      s += H.f(v.num, H.r(20, 10, 300, 68, 'papel', 5) + N129.map((t, i) => tinta(170, 25 + i * 15.5, t, 's')).join(''), 'numero');
      s += H.f(v.oro, H.c(204, 108, 20, 'oro') + H.c(204, 108, 17, 'lin fino') + tinta(204, 112, '$100', 's'), 'premio') + H.f(va(v.q), H.t(110, 94, '¿cuánto resistirá?', 'b ho'), 'duda');
      s += H.f(va(v.pq), H.t(110, 100, '64 cifras × 65 cifras', 'b hl'), 'pq');
      return s + H.f(v.hoy, H.p('M194 116 v-10 a11 11 0 0 1 22 0 v10', 'lib') + H.r(188, 114, 34, 26, 'lima', 4) + H.c(205, 126, 3.5, 'negro'), 'candado');
    },
  };
  const menorDiv = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; }, esPrimo = n => n > 1 && menorDiv(n) === n;
  // n baldosas en el rectángulo de menos filas que se pueda (sin contar la fila única).
  M['nr-dv-baldosas'] = {
    alto: 176, v: { n: 24 },
    mandos: { n: { et: 'Baldosas', min: 1, max: 30, paso: 1, cara: 'h', en: v => [22 + (v.n - 1) * 10.2, 158], de: x => 1 + (x - 22) / 10.2 } },
    calc(v) { const n = R(v.n), d = menorDiv(n), f = n < 2 || d === n ? 1 : d; return { n, f, q: n / f, p: esPrimo(n) }; },
    dib(v, K, c) {
      const w = Math.min(24, 300 / c.q), y0 = 88 - c.f * w / 2, x0 = 170 - c.q * w / 2;
      let s = H.noche(176) + piezas(rango(c.n, i => [x0 + (i % c.q) * w + 0.7, y0 + Math.floor(i / c.q) * w + 0.7, w - 1.4, w - 1.4]), c.p ? 'oro' : c.n === 1 ? 'gris' : 'azul');
      s += H.t(170, 26, c.n === 1 ? '1: ninguno de los dos' : c.p ? `${c.n}: primo` : `${c.n}: compuesto`, c.p ? 'b ho' : 'b ha');
      return s + H.l(22, 158, 317.8, 158, 'li') + [1, 5, 10, 15, 20, 25, 30].map(k => H.t(22 + (k - 1) * 10.2, 144, k, 's hm')).join('');
    },
    lee: (v, c) => (c.n === 1 ? '$1 = 1 \\cdot 1$' : `$${c.n} = ${c.f} \\cdot ${c.q}$`),
    dice: (v, c) => (c.n === 1 ? 'El 1 tiene un solo divisor: él mismo. No es primo ni compuesto.' : c.p ? `El ${c.n} solo se arma en una fila: es primo.` : `El ${c.n} se arma en ${c.f} filas de ${c.q}: es compuesto.`),
  };
  // Criba del 1 al 50. t: turnos hechos (1: el del 2, 2: el del 3, 3: el del 5). k: saltos del 7.
  const CEL = n => [26 + ((n - 1) % 10) * 32, 20 + Math.floor((n - 1) / 10) * 29];
  M['nr-dv-criba'] = {
    alto: 186, v: { t: 3, k: 0 },
    mandos: { k: { et: 'Saltos del 7', min: 0, max: 7, paso: 1, cara: 'h', en: v => [46 + v.k * 36, 170], de: x => (x - 46) / 36 } },
    calc(v) { const k = R(v.k), n = 7 * k, ya = k > 1 && [2, 3, 5].some(p => n % p === 0); return { k, n, ya }; },
    dib(v, K, c) {
      const PR = [2, 3, 5];
      return H.noche(186) + (v.t > 2.5 ? H.l(46, 170, 298, 170, 'li') + rango(8, i => H.l(46 + i * 36, 165, 46 + i * 36, 175, 'li')).join('') : '') + rango(50, i => {
        const n = i + 1, [x, y] = CEL(n), g = PR.findIndex((p, j) => v.t > j + 0.5 && n > p && n % p === 0), pasa7 = n % 7 === 0 && n <= c.n && n > 7, activo = PR.some((p, j) => n === p && v.t > j + 0.5) || (n === 7 && c.k > 0);
        const cls = n === 1 ? 'gris2' : pasa7 ? 'rojo' : activo ? 'oro' : v.t > 2.5 && esPrimo(n) && c.k >= 7 ? 'lima' : 'vidrio';
        return H.g(0, 0, 1, H.r(x - 14, y - 13, 28, 26, 'gris2', 4) + (g >= 0 || n === 1 ? '' : H.r(x - 14, y - 13, 28, 26, cls, 4)) + (g >= 0 || n === 1 ? H.t(x, y + 5, n, 'hm') : tinta(x, y + 5, n)) + (g >= 0 ? H.l(x - 9, y + 8, x + 9, y - 8, 'li fino') : ''), 0, `n${n}`);
      }).join('') + (c.k > 1 ? H.r(CEL(c.n)[0] - 15.5, CEL(c.n)[1] - 14.5, 31, 29, 'lir', 5) : '');
    },
    lee: (v, c) => (c.k ? `$7 \\cdot ${c.k} = ${c.n}$` : ''),
    dice: (v, c) => (c.k < 2 ? 'Arrastra: el 7 salta de 7 en 7 y tacha a sus múltiplos.' : c.ya ? `El ${c.n} ya estaba tachado por un primo más pequeño.` : `El ${c.n} seguía libre: 7 · 7. El 7 es quien lo tacha.`),
  };
  // Un cuadrado de p × p dentro de n baldosas.
  M['nr-dv-cuadrado'] = {
    alto: 184, v: { n: 113, p: 2 },
    mandos: { p: { et: 'Lado del cuadrado', min: 2, max: 13, paso: 1, cara: 'xy', en: v => [24 + v.p * 12, 14 + v.p * 12], de: (x, y) => ((x - 24) + (y - 14)) / 24 } },
    calc(v) { const p = R(v.p); return { p, a: p * p, cabe: p * p <= v.n, primo: esPrimo(p) }; },
    dib(v, K, c) {
      const p = c.p;
      let s = H.noche(184) + [0, 1].map(k => piezas(rango(p * p, i => [24 + (i % p) * 12 + 0.6, 14 + Math.floor(i / p) * 12 + 0.6, 10.8, 10.8, i >= v.n ? 1 : 0]).filter(q => q[4] === k), k ? 'rojo' : c.primo ? 'oro' : 'azul')).join('');
      s += H.t(270, 40, `${p} · ${p}`, 'b hs') + H.t(270, 70, c.a, c.cabe ? 'B hl' : 'B hr') + H.t(270, 98, c.cabe ? `cabe en ${v.n}` : `pasa de ${v.n}`, c.cabe ? 'hl' : 'hr');
      return s + H.t(270, 130, c.primo ? 'lado primo' : 'lado compuesto', c.primo ? 's ho' : 's ha');
    },
    lee: (v, c) => `$${c.p} \\cdot ${c.p} = ${c.a} ${c.cabe ? '\\leq' : '>'} ${v.n}$`,
    dice: (v, c) => (!c.cabe ? `Con lado ${c.p} ya te pasaste de ${v.n}: no hace falta probar el ${c.p}.` : c.primo ? `${c.p} · ${c.p} todavía cabe: al ${c.p} hay que probarlo.` : `Cabe, pero el ${c.p} es compuesto: a ese no se le prueba.`),
  };
  // Dos árboles del mismo número; al final los primos se juntan abajo en orden.
  const ARB = [{ m: [6, 10], h: [2, 3, 2, 5], o: [0, 2, 1, 3] }, { m: [4, 15], h: [2, 2, 3, 5], o: [0, 1, 2, 3] }];
  const hoja = (x, y, n, cls, q = 16) => H.c(x, y, q, cls) + tinta(x, y + 6, n, 'b');
  M['nr-dv-arbol'] = {
    ...nada, alto: 192, v: { a: 1, b: 0, c: 0, ig: 0 },
    dib(v) {
      const lado = (A, x0, m, xk) => {
        const xs = [x0 - 54, x0 - 18, x0 + 18, x0 + 54], xm = [x0 - 36, x0 + 36], jun = v.c, xo = k => x0 - 48 + A.o[k] * 32, py = k => 122 + jun * 48, px = k => xs[k] + (xo(k) - xs[k]) * jun;
        return H.f(m, H.f(1 - jun, xm.map((x, i) => H.l(x0, 24, x, 72, 'li') + H.l(x, 72, xs[2 * i], 122, 'li') + H.l(x, 72, xs[2 * i + 1], 122, 'li')).join(''), `${xk}r`) + hoja(x0, 24, 60, 'vidrio', 19) + A.m.map((n, i) => hoja(xm[i], 72, n, 'azul')).join('') + A.h.map((n, k) => hoja(px(k), py(k), n, 'oro', 14)).join(''), xk);
      };
      return H.noche(192) + lado(ARB[0], 86, v.a, 'arb0') + lado(ARB[1], 254, v.b, 'arb1') + H.f(v.ig, H.t(170, 178, '=', 'B hl') + H.r(18, 150, 136, 38, 'lil', 10) + H.r(186, 150, 136, 38, 'lil', 10) + H.t(170, 128, 'los mismos primos', 'hl'), 'igual');
    },
  };
  // Dividir siempre entre el primo más pequeño: la escalera baja hasta el 1.
  const pasosDe = n => { const l = []; while (n > 1) { const p = menorDiv(n); l.push([n, p]); n /= p; } return l; };
  M['nr-dv-escalera'] = {
    alto: 184, v: { n: 156, k: 0 },
    mandos: { k: { et: 'Divisiones hechas', min: 0, max: 4, paso: 1, cara: 'v', en: v => [66, 24 + v.k * 34], de: (x, y) => (y - 24) / 34, limita: v => v.k <= pasosDe(v.n).length } },
    calc(v) { const l = pasosDe(v.n); return { l, k: Math.min(R(v.k), l.length) }; },
    dib(v, K, c) {
      let s = H.noche(184) + H.l(146, 8, 146, 176, 'li');
      s += rango(c.k + 1, i => H.t(134, 30 + i * 34, i < c.l.length ? c.l[i][0] : 1, i === c.k ? 'b hs' : 'b hm', 'end')).join('') + rango(c.k, i => hoja(170, 24 + i * 34, c.l[i][1], 'oro', 14)).join('');
      return s + H.t(262, 60, 'primos', 's hm') + H.t(262, 90, c.k ? c.l.slice(0, c.k).map(q => q[1]).join(' · ') : '…', 'b ho') + (c.k === c.l.length ? H.t(262, 122, `= ${v.n}`, 'b hl') : '');
    },
    lee: (v, c) => (c.k ? `$${v.n} = ${c.l.slice(0, c.k).map(q => q[1]).join(' \\cdot ')}${c.k < c.l.length ? ` \\cdot ${c.l[c.k][0]}` : ''}$` : `$${v.n}$`),
    dice: (v, c) => (c.k === c.l.length ? 'Llegaste a 1: a la derecha quedaron todos sus primos.' : `Queda ${c.l[c.k][0]}. Su divisor primo más pequeño es ${c.l[c.k][1]}.`),
  };
  // Tres torres de ladrillos: cuántos 2, cuántos 3 y cuántos 5.
  const TX = [62, 142, 222], torre = (k, i, et, max) => ({ et, min: 0, max, paso: 1, cara: 'v', en: v => [TX[i], 138 - v[k] * 24 - 18], de: (x, y) => (120 - y) / 24 });
  M['nr-dv-torres'] = {
    alto: 184, v: { a: 0, b: 0, c: 0, meta: 0, p12: 0, p8: 0 },
    mandos: { a: torre('a', 0, 'Cuántos 2', 4), b: torre('b', 1, 'Cuántos 3', 3), c: torre('c', 2, 'Cuántos 5', 2) },
    calc: v => ({ n: 2 ** R(v.a) * 3 ** R(v.b) * 5 ** R(v.c) }),
    dib(v, K, c) {
      const q = [v.a, v.b, v.c].map(R), P = [2, 3, 5], CL = ['azul', 'oro', 'verde'], pide = v.p12 > 0.5 ? 12 : v.p8 > 0.5 ? 8 : 0, ped = pide === 12 ? [2, 1, 0] : pide === 8 ? [3, 0, 0] : [0, 0, 0], hay = pide === 12 || q[0] > 2;
      let s = H.noche(184) + H.r(20, 138, 244, 6, 'gris2', 2);
      s += q.map((n, i) => rango(n, j => H.r(TX[i] - 25, 138 - (j + 1) * 24 + 1, 50, 22, CL[i], 3) + tinta(TX[i], 138 - j * 24 - 6, P[i], 'b')).join('') + H.t(TX[i], 164, `${n} ${n === 1 ? 'vez' : 'veces'}`, 's hm')
        + rango(ped[i], j => H.r(TX[i] - 28, 138 - (j + 1) * 24 - 1, 56, 25, j < n ? 'lil' : 'lir', 4)).join('')).join('');
      return s + H.t(302, 60, c.n, c.n === v.meta ? 'B hl' : 'B hs') + (v.meta ? H.t(302, 84, `meta ${v.meta}`, 's hm') : '') + (pide ? H.t(302, 120, pide, hay ? 'B hl' : 'B hr') + H.t(302, 138, hay ? 'está' : 'falta un 2', hay ? 's hl' : 's hr') : '');
    },
    lee(v, c) { const l = [[2, v.a], [3, v.b], [5, v.c]].flatMap(([p, n]) => Array(R(n)).fill(p)); return `$${l.length ? l.join(' \\cdot ') : 1}${l.length > 1 ? ` = ${c.n}` : ''}$`; },
    dice: (v, c) => (c.n === 1 ? 'Sube las torres: cada ladrillo multiplica.' : `${R(v.a)} de 2, ${R(v.b)} de 3 y ${R(v.c)} de 5: en total, ${c.n}.`),
  };
  // Un candado con número público n: abre con un divisor.
  const GX = p => 30 + (p - 2) * 15.5;
  M['nr-dv-candado'] = {
    alto: 184, v: { n: 221, p: 2 },
    mandos: { p: { et: 'Llave que pruebas', min: 2, max: 20, paso: 1, cara: 'h', en: v => [GX(v.p), 164], de: x => 2 + (x - 30) / 15.5 } },
    calc(v) { const p = R(v.p); return { p, r: v.n % p, q: Math.floor(v.n / p) }; },
    dib(v, K, c) {
      const ab = c.r === 0;
      let s = H.noche(184) + H.p(ab ? 'M86 62 V44 a24 24 0 0 1 48 0 v2' : 'M86 66 V48 a24 24 0 0 1 48 0 V66', 'lib grueso') + H.r(68, 62, 84, 64, ab ? 'lima' : 'oro', 8) + tinta(110, 101, v.n, 'B');
      s += H.g(236, 58, 1, H.c(0, 0, 21, esPrimo(c.p) ? 'vidrio' : 'gris') + H.r(18, -5, 62, 10, esPrimo(c.p) ? 'vidrio' : 'gris', 2) + H.r(58, 4, 7, 11, 'vidrio') + H.r(70, 4, 7, 9, 'vidrio') + tinta(0, 7, c.p, 'b'), 0, 'llave');
      s += H.t(246, 108, ab ? `la otra es ${c.q}` : `sobran ${c.r}`, ab ? 'b hl' : 'b hr');
      return s + H.l(GX(2), 164, GX(20), 164, 'li') + [2, 5, 10, 15, 20].map(k => H.t(GX(k), 150, k, 's hm')).join('');
    },
    lee: (v, c) => `$${v.n} = ${c.p} \\cdot ${c.q}${c.r ? ` + ${c.r}` : ''}$`,
    dice: (v, c) => (c.r ? `La llave ${c.p} no abre: ${c.r === 1 ? 'sobra' : 'sobran'} ${c.r}.` : `¡Abrió! ${v.n} = ${c.p} · ${c.q}: esos eran los dos primos.`),
  };
  M['nr-dv-v3'] = hisVueltas([
    () => H.suelo(136, 180) + H.arbol(80, 140, 1.1) + H.arbol(268, 140, 0.95).replace('data-xk="arbol"', 'data-xk="arb2"') + H.cigarra(150, 84, 1.3) + H.cigarra(206, 112, 1).replace('data-xk="cigarra"', 'data-xk="cig2"') + H.t(170, 168, '13 años · 17 años', 'b ho'),
    () => H.r(50, 22, 240, 128, 'gris', 8) + H.r(58, 30, 224, 112, 'papel', 4) + H.r(58, 30, 224, 24, 'gris2', 4) + H.r(92, 35, 180, 14, 'blanco', 7) + H.p('M73 41 v-4 a4 4 0 0 1 8 0 v4', 'lib fino') + H.r(70, 40, 14, 10, 'lima', 2) + tinta(178, 47, 'https://', 's') + [72, 90, 108, 126].map((y, i) => H.r(74, y, 190 - i * 34, 7, 'vidrio', 3)).join('') + H.t(170, 174, 'el candado del navegador', 'ho'),
    () => H.suelo(150, 180) + H.p('M66 104 Q136 156 206 104 Z', 'gris') + H.p('M96 128 L70 150 H202 L176 128', 'gris2') + H.l(136, 118, 136, 62, 'lib') + H.c(136, 60, 5, 'oro') + [0, 1, 2].map(i => H.p(`M${152 + i * 12} ${50 - i * 9} q10 10 4 24`, 'lio')).join('') + rango(23, i => rango(6, j => ((i * 7 + j * 5 + i * j) % 4 < 2 ? H.r(222 + j * 9, 16 + i * 5.4, 8, 4.4, 'vidrio') : '')).join('')).join('') + H.t(136, 172, '23 · 73 = 1 679', 'b ho'),
    () => H.r(0, 0, 340, 180, 'hoja2') + H.r(20, 14, 300, 128, 'lib fino') + H.l(170, 14, 170, 142, 'lib fino') + H.c(170, 78, 24, 'lib fino') + rango(11, i => nom(H.persona(36 + i * 27, 120, 0.62, { tela: 1, piel: 1 + (i % 2), pelo: 'corto', mano: [9, -30] }), `jug${i}`)).join('') + H.t(170, 168, '11: una sola fila', 'b hs'),
  ]);

  xpNarra('ari-divisibilidad-3', {
    historia: simMira('nr-dv-reto', 'Un número puede ser una **caja fuerte**. Este tuvo a medio mundo buscando la llave.', {}, [
      ['1977. Rivest, Shamir y Adleman inventan una cerradura hecha solo con números.', {}],
      ['Publican este, de 129 cifras. Es el producto de dos números que guardan en secreto.', { num: 1 }],
      ['Quien encuentre los dos gana 100 dólares y lee un mensaje escondido.', { oro: 1 }],
      ['Multiplicar tardó un instante. Para deshacerlo se habló de miles de billones de años.', { num: 0.35 }],
      ['¿Qué tenían esos dos números para esconderse tan bien?', { num: 1, oro: 0, q: 1 }],
    ], 'Los dos números secretos eran **primos**. Vas a ver por qué importa.'),
    recuerda: xpLazo('ari-divisibilidad-1', simHaz('nr-dv-ladrillos', 'Recuerda los divisores en parejas. Agrega filas y busca las de **18**, hasta la última que no se repite.',
      { v: { n: 18, f: 1 }, hasta: (c, v) => v.f === 3, sol: { f: 3 }, predice: { q: '¿Cuántas parejas tiene 18?', ops: ['3', '6', '9'], bien: 0, porque: 'Son 1·18, 2·9 y 3·6. Seis divisores hacen tres parejas.' } }, 'El 18 se arma de **varias** maneras. Hay números que no.')),
    ideas: [
      ['Una sola fila', ['toca-primos'],
        simMira('nr-dv-baldosas', 'Arma cada número como un **rectángulo** de baldosas. Algunos se resisten.', { n: 14 }, [
          ['El 14 se deja: dos filas de 7. Es compuesto.', {}, '$14 = 2 \\cdot 7$'],
          ['El 13 no. Solo cabe en una fila: 1 por 13.', { n: 13 }, '$13 = 1 \\cdot 13$'],
          ['Un número así, con exactamente dos divisores, se llama primo.', { n: 11 }, '$11: \\; 1 \\text{ y } 11$'],
          ['El 2 es primo. Es el único par: los demás pares se parten en dos filas.', { n: 2 }, '$2 = 1 \\cdot 2$'],
          ['El 1 queda aparte: tiene un solo divisor.', { n: 1 }, '$1 = 1 \\cdot 1$'],
        ], '**Primo**: exactamente dos divisores, el 1 y él mismo. Con más, es **compuesto**.'),
        simHaz('nr-dv-baldosas', 'Empieza en **24** y sube hasta encontrar el siguiente número **primo**.',
          { v: { n: 24 }, hasta: (c, v) => v.n === 29, sol: { n: 29 }, predice: { q: '¿Cuál es el siguiente primo?', ops: ['25', '27', '29'], bien: 2, porque: '25 = 5 · 5 y 27 = 3 · 9. El 29 solo cabe en una fila.' } }, 'Ser impar **no** basta para ser primo.')],
      ['Tachar a los demás', ['dv-criba'],
        simMira('nr-dv-criba', 'Hace unos 2 200 años, Eratóstenes halló los primos **sin buscarlos**: tachó a los otros.', { t: 0 }, [
          ['Escribe los números del 1 al 50. El 1 no juega.', {}],
          ['Turno del 2: él se queda y se tachan sus múltiplos, de 2 en 2.', { t: 1 }, '$4, 6, 8, 10, \\ldots$'],
          ['Turno del 3: igual, de 3 en 3. Algunos ya estaban tachados.', { t: 2 }, '$6, 9, 12, 15, \\ldots$'],
          ['El 4 ya cayó, así que sigue el 5.', { t: 3 }, '$10, 15, 20, 25, \\ldots$'],
          ['Siempre toca el siguiente que sigue sin tachar. Ese es primo.', { k: 1 }, '$7$'],
        ], '**Criba**: deja el primo y tacha sus múltiplos. Lo que nadie tacha es primo.'),
        simHaz('nr-dv-criba', 'Turno del **7**. Salta por sus múltiplos hasta el primero que **nadie había tachado**.',
          { v: { t: 3, k: 1 }, hasta: (c, v) => v.k === 7, sol: { k: 7 }, predice: { q: '¿Cuál es?', ops: ['14', '35', '49'], bien: 2, porque: '14 cayó con el 2 y 35 con el 5. El 49 es 7 · 7.' } }, 'Los múltiplos más chicos de 7 ya tenían dueño. El primero nuevo es **7 · 7**.')],
      ['¿Hasta dónde probar?', ['dv-hasta-raiz'],
        simMira('nr-dv-cuadrado', '¿Es primo el **101**? Para saberlo no hay que probar con todos los números.', { n: 101, p: 2 }, [
          ['Los divisores van en parejas: si uno es grande, el otro es pequeño.', {}, '$101 = 2 \\cdot 50 + 1$'],
          ['Las parejas se encuentran en el cuadrado. 5 por 5 cabe: hay que probar el 5.', { p: 5 }, '$5 \\cdot 5 = 25$'],
          ['7 por 7 también cabe. Se prueba el 7, y sobra.', { p: 7 }, '$101 = 7 \\cdot 14 + 3$'],
          ['11 por 11 ya se pasa. Aquí se termina de probar.', { p: 11 }, '$11 \\cdot 11 = 121$'],
          ['Ni 2, ni 3, ni 5, ni 7 lo dividen: 101 es primo.', { p: 10 }, '$101 \\text{ es primo}$'],
        ], 'Prueba con los primos cuyo **cuadrado** cabe en el número. Con más, sería repetir.'),
        xpLazo('ari-operar-3', simHaz('nr-dv-cuadrado', '¿Es primo el **113**? Agranda el cuadrado hasta el **último primo** que hace falta probar.',
          { v: { n: 113, p: 3 }, hasta: (c, v) => v.p === 7, sol: { p: 7 }, predice: { q: '¿Hasta qué primo se prueba?', ops: ['7', '11', '56'], bien: 0, porque: '7 · 7 = 49 cabe en 113, pero 11 · 11 = 121 ya se pasa.' } }, 'Con 2, 3, 5 y 7 basta. Ninguno lo divide: **113 es primo**.'))],
      ['Romper en primos', ['arbol-primos', 'dv-dos-caminos'],
        simMira('nr-dv-arbol', 'Si un número es compuesto, se puede **romper**. Rompe el 60 hasta que ya no se pueda.', {}, [
          ['60 es 6 por 10. El 6 y el 10 se rompen otra vez, y ahí paran: son primos.', {}, '$60 = 2 \\cdot 3 \\cdot 2 \\cdot 5$'],
          ['Otra persona empieza distinto: 4 por 15.', { b: 1 }, '$60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$'],
          ['Ordena lo que quedó en cada árbol.', { c: 1 }],
          ['Son los mismos primos, repetidos las mismas veces. Siempre pasa.', { ig: 1 }, '$60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$'],
        ], '**Factorizar** es romper en primos. Por cualquier camino se llega a los mismos.'),
        xpLazo('ari-operar-4', simHaz('nr-dv-escalera', 'Otra manera: divide **156** entre su primo más pequeño, una y otra vez. Baja la escalera hasta el **1**.',
          { v: { n: 156 }, hasta: c => c.k === 4, sol: { k: 4 }, predice: { q: '¿Cuántos primos salen, con repetidos?', ops: ['3', '4', '6'], bien: 1, porque: '156 = 2 · 2 · 3 · 13. El 2 sale dos veces y cuenta dos.' } }, 'Cada **división exacta** saca un primo.'))],
      ['Los ladrillos del número', ['dv-ladrillos', 'dv-quien-divide'],
        simMira('nr-dv-torres', 'Los primos son los **ladrillos** de los números. Mira los del 180.', { a: 0, b: 0, c: 0 }, [
          ['Dos ladrillos de 2, dos de 3 y uno de 5.', { a: 2, b: 2, c: 1 }, '$180 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$'],
          ['¿12 divide a 180? Pide dos 2 y un 3. Están: sí lo divide.', { p12: 1 }, '$180 = 12 \\cdot 15$'],
          ['¿Y el 8? Pide tres ladrillos de 2, y solo hay dos: no.', { p12: 0, p8: 1 }, '$180 = 8 \\cdot 22 + 4$'],
          ['Con un 2 más, el número crece a 360 y el 8 ya cabe.', { a: 3 }, '$360 = 8 \\cdot 45$'],
        ], 'Un número **divide** a otro si todos sus ladrillos, con repetidos, están en el otro.'),
        simHaz('nr-dv-torres', 'Sube las torres hasta construir el **300**.',
          { v: { a: 1, b: 1, c: 1, meta: 300 }, mueve: ['a', 'b', 'c'], hasta: c => c.n === 300, sol: { a: 2, c: 2 }, predice: { q: '¿Cuántos ladrillos de 5 lleva?', ops: ['1', '2', '3'], bien: 1, porque: '300 = 3 · 100, y 100 = 2 · 2 · 5 · 5: hay dos cincos.' } }, '300 = 2 · 2 · 3 · 5 · 5. No hay **otra** receta.')],
    ],
    aparece: simMira('nr-dv-v3', 'Los primos trabajan donde conviene que algo **no se pueda partir**.', {}, [
      ['Hay cigarras que salen de la tierra cada 13 o cada 17 años: dos primos.', {}],
      ['Muchas páginas web cierran su candado con el producto de dos primos enormes.', { s: 1 }],
      ['En 1974 se envió un mensaje al espacio con 1 679 señales: solo se ordena en 23 por 73.', { s: 2 }, '$1\\,679 = 23 \\cdot 73$'],
      ['Once futbolistas no se separan en equipos iguales de dos o más. El 11 es primo.', { s: 3 }, '$11 = 1 \\cdot 11$'],
    ], 'Un **primo** no se deja repartir. A veces eso es justo lo que se busca.'),
    error: xpLazo('ari-divisibilidad-2', simHaz('nr-dv-ladrillos', 'Error común: «91 es impar y no está en las tablas del 2, 3 ni 5: es **primo**». Agrega filas hasta que quede exacto.',
      { v: { n: 91, f: 2 }, hasta: (c, v) => v.f === 7, sol: { f: 7 }, predice: { q: '¿En cuántas filas cabe justo?', ops: ['3', '7', '9'], bien: 1, porque: '7 · 13 = 91. Faltaba probar el 7: su cuadrado, 49, cabe en 91.' } }, 'Antes de decir «primo», prueba **todos** los primos que hacen falta.')),
    problema: simHaz('nr-dv-candado', 'Un candado como el de 1977, en pequeño: **221** es el producto de dos primos. Prueba llaves hasta abrirlo.',
      { v: { n: 221, p: 2 }, hasta: c => c.r === 0, sol: { p: 13 }, predice: { q: '¿Qué llave abre?', ops: ['7', '11', '13'], bien: 2, porque: '13 · 17 = 221. Con 7 sobran 4 y con 11 sobra 1.' } }, 'Multiplicar 13 · 17 es fácil. **Volver atrás** obliga a probar.'),
    final: simMira('nr-dv-reto', 'Tú probaste unas pocas llaves. Con **129 cifras**, la historia fue otra.', { num: 1 }, [
      ['El número resistió 17 años.', {}],
      ['En 1994, unos 1 600 computadores se repartieron el trabajo por internet. Tardaron varios meses.', { red: 1 }],
      ['Aparecieron los dos primos: uno de 64 cifras y otro de 65.', { pq: 1 }],
      ['El mensaje decía: «Las palabras mágicas son quebrantahuesos melindroso». Era una broma.', { ab: 1 }],
      ['La idea sigue en uso, con números todavía más largos.', { pq: 0, hoy: 1 }],
    ], 'Multiplicar primos es fácil; **separarlos**, no. En esa diferencia vive el secreto.'),
    cierre: 'Un primo solo se arma en una fila. Todo compuesto se rompe en primos, y siempre en los mismos.',
  });

  // ============================================================================================= 4 · el cuadrado más grande de Euclides
  // Cuadrados de Euclides en un rectángulo w × h: [x, y, lado] de cada uno, del más grande al más chico.
  const cuadrados = (w, h) => { const l = []; let x = 0, y = 0; while (w > 0 && h > 0) { const s = Math.min(w, h); l.push([x, y, s]); if (w >= h) { x += s; w -= s; } else { y += s; h -= s; } } return l; };
  const CQ = ['azul', 'oro', 'verde', 'fuego', 'vidrio', 'rojo'];
  const patio = (w, h, x0, y0, u, k, num = 1) => {
    const l = cuadrados(w, h), lados = [...new Set(l.map(q => q[2]))];
    return H.r(x0, y0, w * u, h * u, 'papel') + l.map(([x, y, s], i) => (i < k + EPS ? H.f(c01(k - i), H.r(x0 + x * u + 0.6, y0 + y * u + 0.6, s * u - 1.2, s * u - 1.2, CQ[lados.indexOf(s) % 6]) + (num && s * u > 30 ? tinta(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, s * u > 40 ? 'b' : 's') : ''), `cu${i}`) : '')).join('');
  };
  M['nr-dv-alejandria'] = {
    ...nada, alto: 190, v: { libro: 0, patio: 0, k: 0, rej: 0, q: 0, pc: 0 },
    dib(v) {
      let s = H.noche(190) + H.f(1 - v.patio, H.r(0, 98, 340, 50, 'agua2') + H.r(0, 98, 340, 5, 'agua') + H.barco(262, 118, 0.8), 'mar') + H.suelo(142, 190);
      s += H.f(1 - v.patio, H.columna(30, 150, 1.15) + nom(H.columna(74, 150, 1.15), 'col2') + nom(H.columna(118, 150, 1.15), 'col3'), 'templo');
      s += H.persona(v.patio > 0.5 ? 38 : 168, 178, 1.05, { tela: 2, pelo: 'barba', mano: [22, -46] });
      s += H.f(v.libro * (1 - v.patio), H.r(206, 40, 112, 62, 'papel', 3) + H.r(200, 36, 8, 70, 'barro2', 4) + H.r(316, 36, 8, 70, 'barro2', 4) + H.r(222, 52, 56, 7, 'azul', 2) + H.r(222, 66, 32, 7, 'oro', 2) + H.r(222, 80, 80, 3, 'gris', 1) + H.r(222, 88, 66, 3, 'gris', 1), 'rollo');
      const u = 4, x0 = 88, y0 = 14;
      s += H.f(v.patio, patio(56, 35, x0, y0, u, v.k) + H.f(v.rej, H.r(x0, y0, 224, 140, 'papel') + parim(rango(40, i => [x0 + (i % 8) * 28 + 0.6, y0 + Math.floor(i / 8) * 28 + 0.6, 26.8, 26.8, (i + Math.floor(i / 8)) % 2]), 'fuego', 'vidrio'), 'rejilla') + H.t(200, 172, '56 pasos', 's hm') + H.t(326, 88, '35', 's hm'), 'patio');
      return s + H.f(v.q, tinta(200, 92, '¿qué baldosa?', 'b'), 'duda') + H.f(v.pc, H.r(28, 22, 50, 34, 'gris', 3) + H.r(32, 26, 42, 24, 'negro', 2) + H.r(46, 36, 14, 10, 'lima', 2) + H.p('M49 36 v-3 a4 4 0 0 1 8 0 v3', 'lib fino') + H.r(40, 56, 26, 4, 'gris2'), 'pc');
    },
  };
  // Dos cuerdas y una vara de largo s que se lleva de punta a punta. Con `auto`, la vara es la más larga que mide las dos.
  const UR = v => 290 / Math.max(v.a, v.bmax || v.b, 1);
  M['nr-dv-vara'] = {
    alto: 180, v: { a: 28, b: 42, s: 4, auto: 0, bmax: 0 },
    mandos: {
      s: { et: 'Largo de la vara', min: 1, max: 16, paso: 1, cara: 'h', en: v => [24 + v.s * UR(v), 156], de: (x, y, v) => (x - 24) / UR(v) },
      b: { et: 'Segunda cuerda', min: 20, max: 30, paso: 1, cara: 'h', en: v => [24 + v.b * UR(v), 104], de: (x, y, v) => (x - 24) / UR(v) },
    },
    calc(v) { const a = R(v.a), b = R(v.b), s = v.auto ? mcd(a, b) : Math.max(1, R(v.s)); return { a, b, s, ra: a % s, rb: b ? b % s : 0 }; },
    dib(v, K, c) {
      const u = UR(v), tira = (y, n, r, cls) => { const m = Math.floor(n / c.s); return H.g(0, 0, 1, H.t(24, y - 8, n, 'b hs', 'start') + parim(rango(m, i => [24 + i * c.s * u + 0.5, y, c.s * u - 1, 20, i % 2]), cls, cls === 'azul' ? 'vidrio' : 'barro') + (r ? H.r(24 + m * c.s * u, y, r * u, 20, 'rojo', 2) + H.t(316, y - 8, `sobran ${r}`, 'hr', 'end') : H.t(316, y - 8, `${m} ${m === 1 ? 'vez' : 'veces'}`, 'hl', 'end')), 0, cls); };
      return H.noche(180) + tira(36, c.a, c.ra, 'azul') + (c.b ? tira(94, c.b, c.rb, 'oro') : '') + H.r(24, 146, c.s * u, 9, c.ra || c.rb ? 'gris' : 'lima', 3) + H.t(316, 162, `vara de ${c.s}`, 'hs', 'end');
    },
    lee: (v, c) => (c.b ? `$${c.a} = ${Math.floor(c.a / c.s)} \\cdot ${c.s}${c.ra ? ` + ${c.ra}` : ''} \\quad ${c.b} = ${Math.floor(c.b / c.s)} \\cdot ${c.s}${c.rb ? ` + ${c.rb}` : ''}$` : `$${c.a} = ${Math.floor(c.a / c.s)} \\cdot ${c.s}${c.ra ? ` + ${c.ra}` : ''}$`),
    dice: (v, c) => (!c.b ? (c.ra ? `La vara de ${c.s} no mide justo.` : `La vara de ${c.s} mide justo: es divisor de ${c.a}.`) : v.auto ? (c.s === 1 ? `Solo el 1 mide a ${c.a} y a ${c.b}: son primos entre sí.` : `La vara más larga que mide las dos es de ${c.s}: comparten algo.`)
      : c.ra && c.rb ? `La vara de ${c.s} no mide justo ninguna de las dos.` : c.ra || c.rb ? `La vara de ${c.s} mide justo el ${c.ra ? c.b : c.a}, pero no el ${c.ra ? c.a : c.b}.` : `La vara de ${c.s} mide justo las dos: es un divisor común.`),
  };
  // Un patio w × h con baldosas cuadradas de lado s.
  const UP = v => Math.min(270 / v.w, 150 / v.h);
  M['nr-dv-patio'] = {
    alto: 184, v: { w: 40, h: 24, s: 4 },
    mandos: { s: { et: 'Lado de la baldosa', min: 2, max: 16, paso: 1, cara: 'xy', en: v => [20 + v.s * UP(v), 14 + v.s * UP(v)], de: (x, y, v) => ((x - 20) + (y - 14)) / 2 / UP(v), limita: v => v.s <= v.h } },
    calc(v) { const s = Math.max(1, R(v.s)); return { s, c: Math.floor(v.w / s), f: Math.floor(v.h / s), rw: v.w % s, rh: v.h % s }; },
    dib(v, K, c) {
      const u = UP(v);
      let s = H.noche(184) + H.r(20, 14, v.w * u, v.h * u, 'rojo') + parim(rango(c.c * c.f, i => [20 + (i % c.c) * c.s * u + 0.6, 14 + Math.floor(i / c.c) * c.s * u + 0.6, c.s * u - 1.2, c.s * u - 1.2, (i + (c.c % 2 ? 0 : Math.floor(i / c.c))) % 2]), 'azul', 'vidrio') + H.r(20, 14, c.s * u, c.s * u, 'lio', 1);
      return s + H.t(20 + v.w * u / 2, 14 + v.h * u + 15, v.w, 'hm') + H.t(20 + v.w * u + 14, 18 + v.h * u / 2, v.h, 'hm');
    },
    lee: (v, c) => `$${v.w} = ${c.c} \\cdot ${c.s}${c.rw ? ` + ${c.rw}` : ''} \\quad ${v.h} = ${c.f} \\cdot ${c.s}${c.rh ? ` + ${c.rh}` : ''}$`,
    dice: (v, c) => (c.rw || c.rh ? `Con lado ${c.s} queda piso rojo sin cubrir: no sirve.` : `Con lado ${c.s} se cubre todo: ${c.c * c.f} baldosas enteras.`),
  };
  // a higos y b panes repartidos en g canastas iguales.
  const GC = i => [42 + (i % 5) * 64, 34 + Math.floor(i / 5) * 62];
  M['nr-dv-canastas'] = {
    alto: 190, v: { a: 20, b: 12, g: 2 },
    mandos: { g: { et: 'Canastas', min: 1, max: 10, paso: 1, cara: 'h', en: v => [40 + (v.g - 1) * 28, 172], de: x => 1 + (x - 40) / 28 } },
    calc(v) { const g = Math.max(1, R(v.g)); return { g, qa: Math.floor(v.a / g), qb: Math.floor(v.b / g), ra: v.a % g, rb: v.b % g }; },
    dib(v, K, c) {
      const mal = c.ra || c.rb;
      let s = H.noche(190) + rango(c.g, i => { const [x, y] = GC(i); return H.p(`M${x - 19} ${y - 8} A19 17 0 0 1 ${x + 19} ${y - 8}`, 'lio') + H.p(`M${x - 26} ${y - 8} H${x + 26} L${x + 20} ${y + 32} H${x - 20} Z`, 'barro2') + H.r(x - 28, y - 11, 56, 6, 'barro', 3) + H.c(x - 10, y + 5, 5.5, 'verde') + H.l(x - 10, y - 1, x - 8, y - 4, 'lib fino') + H.r(x - 17, y + 18, 14, 9, 'oro', 4.5) + H.t(x + 1, y + 10, c.qa, 'hs', 'start') + H.t(x + 1, y + 27, c.qb, 'hs', 'start'); }).join('');
      s += H.l(40, 172, 292, 172, 'li') + rango(10, i => H.l(40 + i * 28, 168, 40 + i * 28, 176, 'li')).join('');
      return s + H.t(170, 148, mal ? `sin repartir: ${c.ra} higos y ${c.rb} panes` : `${c.g} canastas iguales`, mal ? 'hr' : 'hl');
    },
    lee: (v, c) => `$${v.a} \\div ${c.g} \\quad ${v.b} \\div ${c.g}$`,
    dice: (v, c) => (c.ra || c.rb ? `Con ${c.g} canastas sobran cosas: el ${c.g} no divide a los dos.` : `${c.g} ${c.g === 1 ? 'canasta' : 'canastas'} con ${c.qa} higos y ${c.qb} panes cada una.`),
  };
  // Los ladrillos de dos números en dos círculos: j los acerca y lo repetido cae al centro.
  M['nr-dv-comun'] = {
    ...nada, alto: 196, v: { j: 0, m: 0, q: 0 },
    dib(v) {
      const xa = 90 + 34 * v.j, xb = 250 - 34 * v.j, lad = (x, y, n, cls) => H.r(x - 15, y - 7, 30, 26, cls, 4) + tinta(x, y + 12, n, 'b'), z = (a, b) => a + (b - a) * v.j;
      let s = H.noche(196) + H.c(xa, 98, 70, 'velo2') + H.c(xb, 98, 70, 'velo2') + H.c(xa, 98, 70, 'lia') + H.c(xb, 98, 70, 'lio');
      s += H.t(z(90, 84), 20, 40, 'b ha') + H.t(z(250, 256), 20, 28, 'b ho');
      s += lad(z(58, 82), 72, 2, 'azul') + lad(z(58, 82), 112, 5, 'azul') + lad(z(250, 256), 92, 7, 'oro');
      s += lad(z(104, 166), z(72, 74), 2, v.j > 0.9 ? 'lima' : 'azul') + lad(z(104, 166), z(112, 114), 2, v.j > 0.9 ? 'lima' : 'azul') + lad(z(218, 174), z(60, 74), 2, v.j > 0.9 ? 'lima' : 'oro') + lad(z(218, 174), z(124, 114), 2, v.j > 0.9 ? 'lima' : 'oro');
      return s + H.f(v.q * (1 - v.m), H.r(60, 60, 44, 76, 'lir', 8) + H.r(234, 78, 44, 40, 'lir', 8), 'solos') + H.f(v.m, H.t(170, 188, '2 · 2 = 4', 'b hl'), 'mcd');
    },
  };
  // Euclides con la perilla: cada paso recorta el cuadrado más grande que cabe.
  const n3 = n => `${n}`.replace(/(\d)(\d{3})$/, '$1\\,$2');
  const UE = v => Math.min(290 / v.w, 148 / v.h), YE = v => 14 + (150 - v.h * UE(v)) / 2;
  const esquina = (v, k) => { const l = cuadrados(v.w, v.h), n = l.length; if (k >= n) return [v.w, v.h]; const [x, y] = l[k]; return [x, y]; };
  M['nr-dv-euclides'] = {
    alto: 184, v: { w: 56, h: 35, k: 0 },
    mandos: { k: { et: 'Cuadrados recortados', min: 0, max: 7, paso: 1, cara: 'xy', limita: v => v.k <= cuadrados(v.w, v.h).length,
      en: v => { const [x, y] = esquina(v, R(v.k)); return [22 + x * UE(v), YE(v) + y * UE(v)]; },
      de(x, y, v) { let m = 0, d = 1e9; for (let k = 0; k <= cuadrados(v.w, v.h).length; k++) { const [a, b] = esquina(v, k), e = Math.hypot(x - 22 - a * UE(v), y - YE(v) - b * UE(v)); if (e < d - EPS) { d = e; m = k; } } return m; } } },
    calc(v) { const l = cuadrados(v.w, v.h), k = Math.min(R(v.k), l.length); return { l, k, s: k ? l[k - 1][2] : 0, fin: k === l.length, g: mcd(v.w, v.h) }; },
    dib(v, K, c) {
      const n = v.w > 999 ? [`${v.w}`.replace(/(\d)(\d{3})$/, '$1 $2'), `${v.h}`.replace(/(\d)(\d{3})$/, '$1 $2')] : [v.w, v.h];
      return H.noche(184) + patio(v.w, v.h, 22, YE(v), UE(v), v.k) + H.t(24, 180, `${n[0]} por ${n[1]}`, 'hm', 'start') + (c.k ? H.t(132, 180, c.fin ? `último cuadrado: ${c.s}` : `cuadrado de ${c.s}`, c.fin ? 'hl' : 'ho', 'start') : '');
    },
    lee(v, c) { return c.k ? `$${[...new Set(c.l.slice(0, c.k).map(q => (q[2] > 999 ? n3(q[2]) : q[2])))].join(' \\to ')}$` : `$${v.w > 999 ? n3(v.w) : v.w} \\times ${v.h > 999 ? n3(v.h) : v.h}$`; },
    dice: (v, c) => (!c.k ? 'Arrastra: se recorta el cuadrado más grande que cabe.' : c.fin ? `No queda nada. El último cuadrado, de ${c.s}, es la medida común más grande.` : `Se recortó uno de ${c.s}. Lo que queda es un rectángulo más pequeño.`),
  };
  const engrane = (x, y, r, n, cls, rot, xk) => H.g(x, y, 1, rango(n, i => { const p = pol(0, 0, r, i * 360 / n); return H.c(...p, Math.PI * r / n * 0.62, cls); }).join('') + H.c(0, 0, r, cls) + H.c(0, 0, r * 0.62, 'velo') + H.c(0, 0, r * 0.2, 'hueco') + H.c(0, -r * 0.78, 3, 'blanco'), rot, xk);
  M['nr-dv-v4'] = hisVueltas([
    () => H.r(0, 0, 340, 180, 'cielo') + rango(24, i => { const p = pol(170, 78, 58, i * 15); return `<g data-bio="" data-xk="pet${i}" transform="translate(${R(p[0])} ${R(p[1])}) rotate(${i * 15})">${H.e(0, 0, 8, 19, 'oro')}</g>`; }).join('') + H.c(170, 78, 50, 'barro2') + rango(150, i => { const p = pol(170, 78, 3.8 * Math.sqrt(i + 0.5), i * 137.508); return H.c(...p, 1.9, i % 3 ? 'pelo' : 'oro'); }).join('') + H.t(170, 174, '34 y 55 espirales', 'b ho'),
    () => H.r(0, 0, 340, 180, 'gris2') + engrane(118, 82, 44, 15, 'oro', 0, 'eng1') + engrane(208, 88, 40.5, 14, 'azul', 8, 'eng2') + H.t(170, 168, '15 y 14 dientes', 'b hs'),
    () => H.r(80, 20, 180, 120, 'papel', 3) + H.r(88, 28, 164, 104, 'azul') + H.c(222, 52, 11, 'oro') + H.p('M88 132 L138 66 L172 104 L198 80 L252 132 Z', 'hoja2') + H.p('M138 66 L126 82 L138 78 L149 80 Z', 'nieve') + [1, 2].map(i => H.l(80 + i * 60, 20, 80 + i * 60, 140, 'lio fino')).join('') + H.l(80, 80, 260, 80, 'lio fino') + H.t(170, 170, '15 por 10: tres por dos', 'ho'),
    () => rango(40, i => H.r(66 + (i % 8) * 26, 16 + Math.floor(i / 8) * 26, 25, 25, COL[(i * 3 + Math.floor(i / 8)) % 7], 2) + (i % 2 ? H.p(`M${66 + (i % 8) * 26} ${16 + Math.floor(i / 8) * 26} h25 l-25 25 Z`, 'papel') : H.c(78.5 + (i % 8) * 26, 28.5 + Math.floor(i / 8) * 26, 6, 'papel'))).join('') + H.t(170, 172, '160 cm por 100 cm', 'ho'),
  ]);

  xpNarra('ari-divisibilidad-4', {
    historia: simMira('nr-dv-alejandria', 'Una pregunta sobre **baldosas** tiene una de las respuestas más viejas que aún usas.', {}, [
      ['Alejandría, hacia el año 300 antes de nuestra era. Allí trabaja Euclides.', {}],
      ['Escribe un libro que se estudiará dos mil años. En él busca medidas que sirvan para dos números.', { libro: 1 }],
      ['Imagina un patio de 56 por 35 pasos. Quieres cubrirlo con baldosas cuadradas iguales.', { patio: 1 }],
      ['Sin cortar ninguna y sin dejar huecos. ¿Cuál es la más grande que sirve?', { q: 1 }],
    ], 'Hay que buscar un número que quepa justo en el **56** y en el **35**.'),
    recuerda: xpLazo('ari-divisibilidad-1', simHaz('nr-dv-vara', 'Primero un solo lado: **35 pasos**. Alarga la vara hasta el divisor más grande de 35, **sin contar el 35**.',
      { v: { a: 35, b: 0, s: 3 }, mueve: ['s'], hasta: (c, v) => v.s === 7, sol: { s: 7 }, predice: { q: '¿Cuánto mide esa vara?', ops: ['5', '7', '15'], bien: 1, porque: '35 = 5 · 7. El 15 cabe dos veces y sobran 5.' } }, 'Los **divisores** de 35 son 1, 5, 7 y 35.')),
    ideas: [
      ['Medir dos a la vez', ['dv-comunes'],
        simMira('nr-dv-vara', 'Dos cuerdas, de **28** y de **42**. Busca una vara que las mida a las dos.', { a: 28, b: 42, s: 4 }, [
          ['La vara de 4 mide justo la primera. En la segunda sobran 2.', {}],
          ['La de 3 falla en la primera y acierta en la segunda.', { s: 3 }],
          ['La de 7 mide las dos: es un divisor común.', { s: 7 }],
          ['También la de 2 y la de 1. El 1 siempre sirve.', { s: 2 }],
          ['Y la de 14. Después de esa, ninguna.', { s: 14 }, '$1, \\; 2, \\; 7, \\; 14$'],
        ], '**Divisor común**: divide a los dos números, con residuo cero en ambos.'),
        simHaz('nr-dv-vara', 'Cuerdas de **32** y **56**. Alarga la vara desde 4 hasta **otra más larga** que también mida las dos.',
          { v: { a: 32, b: 56, s: 4 }, mueve: ['s'], hasta: (c, v) => v.s === 8, sol: { s: 8 }, predice: { q: '¿Cuál mide las dos?', ops: ['6', '7', '8'], bien: 2, porque: '32 = 4 · 8 y 56 = 7 · 8. El 7 solo mide el 56.' } }, 'Un divisor común tiene que cumplir con **los dos**.')],
      ['El más grande: MCD', ['baldosa-mayor', 'dv-bolsas'],
        simMira('nr-dv-patio', 'Un patio de **40 por 24**. Las baldosas crecen y el piso rojo avisa.', { w: 40, h: 24, s: 2 }, [
          ['Lado 2: sirve, pero son muchísimas.', {}, '$20 \\cdot 12 = 240$'],
          ['Lado 4: también sirve.', { s: 4 }, '$10 \\cdot 6 = 60$'],
          ['Lado 5: cabe a lo ancho, no a lo alto. Queda piso sin cubrir.', { s: 5 }, '$24 = 4 \\cdot 5 + 4$'],
          ['Lado 8: todo cubierto con 15. De ahí en adelante, ninguna sirve.', { s: 8 }, '$\\text{MCD}(40, 24) = 8$'],
        ], '**MCD**: el máximo común divisor, el más grande de los divisores comunes.'),
        simHaz('nr-dv-patio', 'Patio de **50 por 30**. Agranda la baldosa hasta la **mayor** que lo cubre todo.',
          { v: { w: 50, h: 30, s: 5 }, hasta: (c, v) => v.s === 10, sol: { s: 10 }, predice: { q: '¿Qué lado tiene?', ops: ['5', '10', '15'], bien: 1, porque: '15 cabe en 30, pero no en 50. El 10 cabe en los dos.' } }, 'MCD(50, 30) = **10**: salen 5 por 3 baldosas.'),
        simMira('nr-dv-canastas', 'El MCD también dice en **cuántos grupos** iguales se puede repartir. Hay 20 higos y 12 panes.', { g: 2 }, [
          ['Dos canastas iguales: 10 higos y 6 panes en cada una.', {}, '$20 \\div 2 \\quad 12 \\div 2$'],
          ['Tres canastas: los panes van bien, pero sobran 2 higos.', { g: 3 }, '$20 = 6 \\cdot 3 + 2$'],
          ['Cuatro canastas: 5 higos y 3 panes. Nada sobra.', { g: 4 }, '$\\text{MCD}(20, 12) = 4$'],
          ['Cinco canastas: ahora sobran panes. Cuatro era lo máximo.', { g: 5 }, '$12 = 2 \\cdot 5 + 2$'],
        ], 'Mayor número de grupos iguales: el **MCD**.'),
        simHaz('nr-dv-canastas', 'Hay **32 higos** y **20 panes**. Pon la **mayor** cantidad de canastas iguales, sin que sobre nada.',
          { v: { a: 32, b: 20, g: 2 }, hasta: (c, v) => v.g === 4, sol: { g: 4 }, predice: { q: '¿Cuántas canastas salen?', ops: ['4', '5', '8'], bien: 0, porque: '8 no divide a 20 y 5 no divide a 32. El 4 divide a los dos.' } }, 'Cada canasta lleva 32 ÷ 4 = **8** higos y 20 ÷ 4 = **5** panes.')],
      ['Buscarlo con primos', ['dv-venn-primos'],
        simMira('nr-dv-comun', 'Rompe **40** y **28** en ladrillos primos y junta los dos círculos.', {}, [
          ['40 es 2 por 2 por 2 por 5. El 28 es 2 por 2 por 7.', {}, '$40 = 2 \\cdot 2 \\cdot 2 \\cdot 5 \\quad 28 = 2 \\cdot 2 \\cdot 7$'],
          ['Al juntarlos, cada 2 de un lado busca pareja en el otro. Se forman dos.', { j: 1 }],
          ['Al 40 le quedó un 2 sin pareja, y el 5. Al 28 le quedó el 7.', { q: 1 }],
          ['Lo del centro está en los dos números. Multiplícalo: ese es el MCD.', { m: 1 }, '$2 \\cdot 2 = 4$'],
        ], 'MCD: los primos que los dos **comparten**.'),
        xpLazo('ari-divisibilidad-3', xpHaz('fichas', 'Ahora tú: **50 = 2 · 5 · 5** y **70 = 2 · 5 · 7**. Pon en el centro los primos con pareja.',
          { slots: [{ x: 76, y: 88, w: 62, h: 46 }, { x: 170, y: 88, w: 100, h: 46, n: 2 }, { x: 264, y: 88, w: 62, h: 46 }], alto: 166, fichas: ['5', '2', '7', '5'], meta: ['5', ['2', '5'], '7'],
            fondo: K => K.c(122, 88, 80, 'fh') + K.c(218, 88, 80, 'fhg') + K.arc(122, 88, 80, 0, 360, 'la') + K.arc(218, 88, 80, 0, 360, 'lg') + K.t(56, 24, '50', 'b ta') + K.t(284, 24, '70', 'b tg'), pista: 'Al centro va cada primo que está en los dos números, una vez por pareja.' }, 'MCD(50, 70) = 2 · 5 = **10**.'))],
      ['El atajo de los cuadrados', ['dv-cuadrados-euclides'],
        simMira('nr-dv-euclides', 'Euclides no necesita primos. Recorta **cuadrados** de un rectángulo de 65 por 25.', { w: 65, h: 25, k: 0 }, [
          ['Una baldosa que cubra todo también debe cubrir un cuadrado de 25.', { k: 1 }, '$65 - 25 = 40$'],
          ['Recorta otro. Queda una tira de 15 por 25.', { k: 2 }, '$65 = 2 \\cdot 25 + 15$'],
          ['En la tira cabe uno de 15, y queda un rectángulo de 15 por 10.', { k: 3 }, '$25 = 1 \\cdot 15 + 10$'],
          ['Uno de 10 y, por fin, dos de 5. No sobra nada.', { k: 6 }, '$15 = 10 + 5 \\quad 10 = 2 \\cdot 5$'],
        ], 'Recorta el cuadrado más grande y repite. El **último** da el MCD: aquí, 5.'),
        xpLazo('ari-operar-4', simHaz('nr-dv-euclides', 'Hazlo con **44 por 16**. Recorta cuadrados hasta que no quede nada.',
          { v: { w: 44, h: 16, k: 0 }, hasta: c => c.fin, sol: { k: 6 }, predice: { q: '¿Qué lado tiene el último cuadrado?', ops: ['2', '4', '12'], bien: 1, porque: 'Salen de 16, de 12 y de 4. Los de 4 llenan lo que quedaba.' } }, 'Cada paso es una división: el **residuo** pasa a ser el lado siguiente.'))],
      ['Cuando solo queda el 1', ['dv-primos-entre-si'],
        simMira('nr-dv-vara', 'A veces dos números **no comparten** casi nada. Mira el 9 y el 16.', { a: 9, b: 16, s: 3 }, [
          ['La vara de 3 mide el 9, pero no el 16.', {}, '$16 = 5 \\cdot 3 + 1$'],
          ['La de 2 mide el 16, pero no el 9.', { s: 2 }, '$9 = 4 \\cdot 2 + 1$'],
          ['Solo la de 1 mide los dos. Su MCD es 1.', { s: 1 }, '$\\text{MCD}(9, 16) = 1$'],
          ['Se llaman primos entre sí. Ninguno es primo, pero no comparten ladrillos.', { s: 1.4 }, '$9 = 3 \\cdot 3 \\quad 16 = 2 \\cdot 2 \\cdot 2 \\cdot 2$'],
        ], '**Primos entre sí**: su MCD es 1.'),
        simHaz('nr-dv-vara', 'Las cuerdas de **20** y **25** comparten el 5. Estira la segunda hasta el primer largo **primo entre sí** con 20.',
          { v: { a: 20, b: 25, auto: 1, bmax: 30 }, mueve: ['b'], hasta: (c, v) => v.b === 27, sol: { b: 27 }, predice: { q: '¿Cuál es?', ops: ['26', '27', '28'], bien: 1, porque: '26 y 28 son pares, como 20. El 27 solo tiene ladrillos de 3.' } }, '27 no es primo, y aun así es **primo entre sí** con 20.')],
    ],
    aparece: simMira('nr-dv-v4', 'Buscar lo que dos números comparten, o que **no compartan nada**, sirve en muchos lugares.', {}, [
      ['Muchos girasoles forman 34 espirales hacia un lado y 55 hacia el otro. Son primos entre sí.', {}, '$\\text{MCD}(34, 55) = 1$'],
      ['Con 15 y 14 dientes, cada diente toca a todos los de la otra rueda: el desgaste se reparte.', { s: 1 }, '$\\text{MCD}(15, 14) = 1$'],
      ['Una foto de 15 por 10 tiene la forma 3 por 2: se dividió entre el MCD.', { s: 2 }, '$15 \\div 5 = 3 \\quad 10 \\div 5 = 2$'],
      ['Una colcha de 160 por 100 sale con retazos de 20, sin cortar ninguno.', { s: 3 }, '$\\text{MCD}(160, 100) = 20$'],
    ], 'El **MCD** simplifica formas y reparte sin desperdicio.'),
    error: simHaz('nr-dv-vara', 'Error común: «36 y 60 se dividen entre 2: su MCD es **2**». Ese es común, pero no el mayor. Alarga la vara todo lo que se pueda.',
      { v: { a: 36, b: 60, s: 2 }, mueve: ['s'], hasta: (c, v) => v.s === 12, sol: { s: 12 }, predice: { q: '¿Cuál es el MCD de 36 y 60?', ops: ['6', '12', '120'], bien: 1, porque: '36 = 3 · 12 y 60 = 5 · 12. Un divisor de 36 nunca pasa de 36.' } }, 'No pares en el primero. Y si el menor cabe en el mayor, **él** es el MCD: MCD(14, 42) = 14.'),
    errorJuegos: ['dv-reparte-trozos'],
    problema: simHaz('nr-dv-euclides', 'Una pantalla tiene **1 920 por 1 080** puntos. Usa los cuadrados de Euclides para hallar su MCD.',
      { v: { w: 1920, h: 1080, k: 0 }, hasta: c => c.fin, sol: { k: 7 }, predice: { q: '¿Qué lado tiene el último cuadrado?', ops: ['60', '120', '240'], bien: 1, porque: 'Van 1 080, 840, 240 y 120. En 240 caben dos de 120, justo.' } }, '1 920 ÷ 120 = 16 y 1 080 ÷ 120 = 9: por eso se dice pantalla **16 : 9**.'),
    final: simMira('nr-dv-alejandria', 'Vuelve al patio de **56 por 35** y resuélvelo como Euclides.', { patio: 1, libro: 1 }, [
      ['Cabe un cuadrado de 35. Queda una tira de 21 por 35.', { k: 1 }, '$56 = 35 + 21$'],
      ['Luego uno de 21, y uno de 14 en lo que queda.', { k: 3 }, '$35 = 21 + 14 \\quad 21 = 14 + 7$'],
      ['Los dos últimos son de 7 y llenan el patio.', { k: 5 }, '$14 = 2 \\cdot 7$'],
      ['Esa es la baldosa: 8 a lo ancho y 5 a lo alto.', { rej: 1 }, '$8 \\cdot 5 = 40$'],
      ['Los computadores aún usan este atajo para preparar los candados de internet.', { pc: 1 }],
    ], 'No hace falta romper en primos: con restas y divisiones, **Euclides** llega al MCD.'),
    cierre: 'El MCD es la medida más grande que cabe justa en los dos. Se halla con primos o con cuadrados.',
  });

  // ============================================================================================= 5 · la cita de los planetas
  const mcm = (a, b) => a * b / mcd(a, b);
  const GIG = [['Júpiter', 70, 80, 6, 11, 'barro'], ['Saturno', 130, 60, 14, 9, 'oro'], ['Urano', 200, 42, 22, 7, 'vidrio'], ['Neptuno', 270, 4, 28, 7, 'azul']];
  const SOL = [26, 164], polar = (r, g) => [SOL[0] + r * Math.cos(g * Math.PI / 180), SOL[1] - r * Math.sin(g * Math.PI / 180)];
  const sonda = (x, y, q, rot) => H.g(x, y, q, H.l(-20, 9, 18, -7, 'lib fino') + H.r(-7, -4, 14, 10, 'oro', 2) + H.p('M-13 -6 Q0 -20 13 -6 Z', 'blanco') + H.l(0, -12, 0, -19, 'lib fino') + H.c(0, -20, 2, 'rojo'), rot, 'sonda');
  M['nr-dv-voyager'] = {
    ...nada, alto: 190, v: { al: 0, ruta: 0, s: 0, q: 0, pers: 1, fin: 0 },
    dib(v) {
      const P = GIG.map(g => polar(g[1], g[2] + (g[3] - g[2]) * v.al)), F = [[68, 158], ...GIG.map(g => polar(g[1], g[3])), [318, 14]];
      let s = H.noche(190) + GIG.map(g => H.p(`M${SOL[0] + g[1]} ${SOL[1]} A${g[1]} ${g[1]} 0 0 0 ${polar(g[1], g[1] > 250 ? 34 : g[1] > 190 ? 46 : g[1] > 100 ? 82 : 90).map(z => R(z * 10) / 10).join(' ')}`, 'li fino')).join('') + H.c(...SOL, 17, 'oro');
      s += H.f(v.ruta, H.p(`M${F[0].join(' ')} L${F.slice(1).map(p => p.map(z => R(z)).join(' ')).join(' L')}`, 'lir pun'), 'ruta');
      s += GIG.map((g, i) => nom(H.planeta(...P[i], g[4], g[5], i === 1), g[0])).join('') + H.f(v.al, GIG.map((g, i) => H.t(P[i][0] + [6, 16, 20, -36][i], P[i][1] + (i === 3 ? -6 : g[4] + 15), g[0], 's hm')).join(''), 'nombres');
      const k = v.s * 5, i = Math.min(4, Math.floor(k)), f = k - i, x = F[i][0] + (F[i + 1][0] - F[i][0]) * f, y = F[i][1] + (F[i + 1][1] - F[i][1]) * f;
      s += H.f(v.pers, H.r(212, 140, 110, 6, 'tronco', 2) + H.r(222, 146, 6, 40, 'tronco') + H.r(306, 146, 6, 40, 'tronco') + H.r(226, 130, 60, 10, 'papel', 1) + H.persona(300, 186, 1.02, { tela: 1, pelo: 'corto', mano: [-22, -48] }), 'mesa');
      s += H.f(1 - v.pers, sonda(x, y - 4, 0.9, -18), 'nave');
      return s + H.f(v.q, H.t(92, 28, '¿cada cuánto?', 'b ho'), 'duda') + H.f(v.fin, H.t(240, 176, 'próxima cita: hacia 2150', 'hl'), 'fin');
    },
  };
  // Dos planetas que dan la vuelta en a y en b años. t: años desde que estaban alineados.
  const XT = (v, t) => 26 + t * 288 / v.max, vueltas = x => (x === 1 ? '1 vuelta' : `${x} vueltas`);
  M['nr-dv-orbitas'] = {
    alto: 196, v: { a: 12, b: 30, t: 0, max: 72, solo: 0 },
    mandos: { t: { et: 'Años', min: 0, max: 72, paso: 1, cara: 'h', en: v => [XT(v, v.t), 178], de: (x, y, v) => (x - 26) * v.max / 288, limita: v => v.t <= v.max } },
    calc(v) { const t = R(v.t); return { t, ja: t % v.a === 0, jb: t % v.b === 0, va: Math.floor(t / v.a), vb: Math.floor(t / v.b) }; },
    dib(v, K, c) {
      const X = 96, Y = 78, pa = pol(X, Y, 38, v.t / v.a * 360), pb = pol(X, Y, 64, v.t / v.b * 360), los = c.t > 0 && c.ja && c.jb && !v.solo;
      let s = H.noche(196) + H.l(X, Y, X, 6, los ? 'lil' : 'li fino') + H.c(X, Y, 38, 'li fino') + (v.solo ? '' : H.c(X, Y, 64, 'li fino')) + H.c(X, Y, 11, 'oro') + nom(H.planeta(...pa, 9, 'fuego', 0), 'pa') + (v.solo ? '' : nom(H.planeta(...pb, 8, 'azul', 0), 'pb'));
      s += H.t(256, 40, `año ${c.t}`, 'B hs') + H.t(256, 72, `cada ${v.a}: ${vueltas(c.va)}${c.ja ? '' : ' y algo'}`, c.ja && c.t ? 's hl' : 's hm') + (v.solo ? '' : H.t(256, 92, `cada ${v.b}: ${vueltas(c.vb)}${c.jb ? '' : ' y algo'}`, c.jb && c.t ? 's hl' : 's hm')) + (los ? H.t(256, 122, '¡se encontraron!', 'hl') : '');
      s += H.l(26, 178, 314, 178, 'li') + rango(Math.floor(v.t / v.a + EPS), i => H.c(XT(v, (i + 1) * v.a), 162, 4, 'fuego')).join('') + (v.solo ? '' : rango(Math.floor(v.t / v.b + EPS), i => H.c(XT(v, (i + 1) * v.b), 151, 4, 'azul')).join(''));
      return s;
    },
    lee: (v, c) => (c.t ? [[v.a, c.ja, c.va], ...(v.solo ? [] : [[v.b, c.jb, c.vb]])].filter(q => q[1]).map(q => `${c.t} = ${q[2]} \\cdot ${q[0]}`).join(' \\quad ').replace(/^(.+)$/, '$$$1$$') : ''),
    dice: (v, c) => (!c.t ? 'Año 0: aquí empiezan. Arrastra para que pasen los años.' : v.solo ? (c.ja ? `Año ${c.t}: volvió justo al punto de salida.` : `Año ${c.t}: todavía no está en la salida.`) : c.ja && c.jb ? `Año ${c.t}: los dos están otra vez en la salida.` : c.ja || c.jb ? `Año ${c.t}: solo llegó el de cada ${c.ja ? v.a : v.b} años.` : `Año ${c.t}: ninguno está en la salida.`),
  };
  // Dos trenes de vagones: el de abajo crece de b en b y el de arriba se llena con vagones de a.
  const UV = v => 288 / (v.b * 5);
  M['nr-dv-trenes'] = {
    alto: 160, v: { a: 9, b: 15, n: 1 },
    mandos: { n: { et: 'Vagones de abajo', min: 1, max: 5, paso: 1, cara: 'h', en: v => [22 + v.n * v.b * UV(v) + 2, 128], de: (x, y, v) => (x - 24) / UV(v) / v.b } },
    calc(v) { const m = R(v.n) * v.b; return { m, q: Math.floor(m / v.a), r: m % v.a }; },
    dib(v, K, c) {
      const u = UV(v), L = v.n * v.b, vag = (x, y, w, n, cls) => H.r(x + 1, y, w - 2, 28, cls, 5) + H.c(x + w * 0.25, y + 31, 4, 'gris') + H.c(x + w * 0.75, y + 31, 4, 'gris') + (w > 15 ? tinta(x + w / 2, y + 19, n, w > 22 ? '' : 's') : '');
      let s = H.noche(160) + H.l(16, 79, 326, 79, 'li') + H.l(16, 137, 326, 137, 'li') + rango(Math.floor(L / v.a + 0.05), i => vag(22 + i * v.a * u, 42, v.a * u, v.a, 'fuego')).join('') + rango(Math.ceil(v.n - 0.05), i => vag(22 + i * v.b * u, 100, Math.min(v.b, L - i * v.b) * u, v.b, 'azul')).join('');
      if (entero(v.n) && c.r) s += H.r(22 + c.q * v.a * u, 44, c.r * u, 26, 'lir', 3);
      return s + (entero(v.n) ? H.t(22, 28, c.m, 'B hs', 'start') + H.t(316, 28, c.r ? `falta un pedazo` : 'terminan juntos', c.r ? 'hr' : 'hl', 'end') : '');
    },
    lee: (v, c) => `$${c.m} = ${c.q} \\cdot ${v.a}${c.r ? ` + ${c.r}` : ''}$`,
    dice: (v, c) => (c.r ? `${c.m} es múltiplo de ${v.b}, pero no de ${v.a}.` : `${c.m} es múltiplo de ${v.a} y de ${v.b}: terminan juntos.`),
  };
  // Dos engranajes. n: vueltas de la pequeña (a dientes); la grande tiene b.
  const rueda = (x, y, n, m, cls, rot, xk) => { const q = n * m; return H.g(x, y, 1, H.p(rango(n, i => { const g = 360 / n; return [[-0.27, q - 3], [-0.16, q + 4], [0.16, q + 4], [0.27, q - 3]].map(([d, rr], j) => { const p = pol(0, 0, rr, (i + d) * g); return `${i || j ? 'L' : 'M'}${R(p[0] * 10) / 10} ${R(p[1] * 10) / 10}`; }).join(' '); }).join(' ') + ' Z', cls) + H.c(0, 0, q * 0.55, 'velo') + H.c(0, 0, q * 0.16, 'hueco') + H.p(`M0 ${-q + 5} l-5 11 h10 Z`, 'rojo'), rot, xk); };
  M['nr-dv-ruedas'] = {
    alto: 190, v: { a: 12, b: 16, n: 0 },
    mandos: { n: { et: 'Vueltas de la pequeña', min: 0, max: 8, paso: 1, cara: 'h', en: v => [40 + v.n * 32, 174], de: x => (x - 40) / 32 } },
    calc(v) { const n = R(v.n), d = n * v.a; return { n, d, q: Math.floor(d / v.b), r: d % v.b }; },
    dib(v, K, c) {
      const m = Math.min(3.1, 122 / (v.a + v.b) / 1.55), ra = v.a * m, rb = v.b * m, x = 62, y = 74, x2 = x + ra + rb + 1, ok = entero(v.n) && c.n > 0 && !c.r;
      let s = H.noche(190) + rueda(x, y, v.a, m, 'oro', v.n * 360, 'chica') + rueda(x2, y, v.b, m, 'azul', -v.n * 360 * v.a / v.b, 'grande');
      s += H.p(`M${x} ${y - ra - 8} l-5 -9 h10 Z M${x2} ${y - rb - 8} l-5 -9 h10 Z`, 'blanco');
      s += H.t(284, 40, c.d, ok ? 'B hl' : 'B hs') + H.t(284, 58, 'dientes', 's hm') + H.t(284, 88, `pequeña: ${c.n}`, 's ho') + H.t(284, 106, `grande: ${c.q}${c.r ? ' y algo' : ''}`, 's ha');
      return s + H.l(40, 174, 296, 174, 'li') + rango(9, i => H.t(40 + i * 32, 158, i, i === c.n ? 'b ho' : 's hm')).join('');
    },
    lee: (v, c) => `$${v.a} \\cdot ${c.n} = ${c.d}${c.n ? ` = ${v.b} \\cdot ${c.q}${c.r ? ` + ${c.r}` : ''}` : ''}$`,
    dice: (v, c) => (!c.n ? 'Las dos marcas rojas están arriba. Dale vueltas a la pequeña.' : c.r ? `Pasaron ${c.d} dientes: la marca de la grande no está arriba.` : `Pasaron ${c.d} dientes: las dos marcas vuelven arriba.`),
  };
  // Recetas de primos de dos números. La torre verde es la que arma el estudiante (o la que muestra el mínimo y el máximo).
  const RX2 = [70, 160, 250], fact = n => [2, 3, 5].map(p => { let k = 0; while (n % p === 0) { n /= p; k++; } return k; });
  const alza = (k, i, et) => ({ et, min: 0, max: 3, paso: 1, cara: 'v', en: v => [RX2[i] + 29, 142 - v[k] * 28 - 19], de: (x, y) => (123 - y) / 28 });
  M['nr-dv-recetas'] = {
    alto: 186, v: { na: 18, nb: 60, a: 0, b: 0, c: 0, ver: 1 },
    mandos: { a: alza('a', 0, 'Cuántos 2'), b: alza('b', 1, 'Cuántos 3'), c: alza('c', 2, 'Cuántos 5') },
    calc(v) { const q = [v.a, v.b, v.c].map(R), n = 2 ** q[0] * 3 ** q[1] * 5 ** q[2]; return { q, n, da: n % v.na === 0, db: n % v.nb === 0 }; },
    dib(v, K, c) {
      const A = fact(v.na), B = fact(v.nb), pila = (x, n, p, cls, w = 26) => rango(n, j => H.r(x - w / 2, 142 - (j + 1) * 28 + 1, w, 26, cls, 3) + tinta(x, 142 - j * 28 - 9, p)).join('');
      let s = H.noche(186) + H.r(20, 142, 292, 5, 'gris2', 2) + H.t(26, 26, v.na, 'b ha', 'start') + H.t(66, 26, v.nb, 'b ho', 'start');
      s += [2, 3, 5].map((p, i) => pila(RX2[i] - 28, A[i], p, 'azul') + pila(RX2[i], B[i], p, 'oro') + H.t(RX2[i] - 14, 166, `los ${p}`, 's hm') + rango([v.a, v.b, v.c][i], j => H.r(RX2[i] + 16, 142 - (j + 1) * 28 + 1, 26, 26, 'lima', 3) + tinta(RX2[i] + 29, 142 - j * 28 - 9, p)).join('')).join('');
      return s + H.f(v.ver, H.t(314, 30, c.n, 'B hl', 'end'), 'prod');
    },
    lee(v, c) { const l = [2, 3, 5].map((p, i) => (c.q[i] ? `${p}${c.q[i] > 1 ? `^{${c.q[i]}}` : ''}` : '')).filter(Boolean); return `$${l.join(' \\cdot ') || 1} = ${c.n}$`; },
    dice: (v, c) => (c.da && c.db ? `${c.n} es múltiplo de ${v.na} y de ${v.nb}.` : c.da || c.db ? `${c.n} es múltiplo de ${c.da ? v.na : v.nb}. Al ${c.da ? v.nb : v.na} le falta algún ladrillo.` : `A ${c.n} le faltan ladrillos de los dos números.`),
  };
  // a · b en un plato y MCD · m en el otro.
  M['nr-dv-pesas'] = {
    alto: 186, v: { a: 21, b: 6, g: 3, m: 12, p: 1 },
    mandos: { m: { et: 'El MCM que pruebas', min: 3, max: 66, paso: 3, cara: 'h', en: v => [30 + (v.m - 3) * 4.4, 166], de: x => 3 + (x - 30) / 4.4 } },
    calc: v => ({ i: v.a * v.b, d: v.g * R(v.m) }),
    dib(v, K, c) {
      const inc = Math.max(-14, Math.min(14, (v.g * v.m - c.i) / c.i * 22)), r = inc * Math.PI / 180, P = s => [170 + s * 96 * Math.cos(r), 46 + s * 96 * Math.sin(r)], A = P(-1), B = P(1), ok = c.i === c.d;
      const caja = (x, y, w, n, cls) => H.r(x - w / 2, y - 22, w, 22, cls, 3) + tinta(x, y - 6, n);
      const plato = ([x, y], l) => H.l(x, y, x - 34, y + 54, 'li fino') + H.l(x, y, x + 34, y + 54, 'li fino') + H.r(x - 42, y + 54, 84, 6, 'gris', 3) + l.map(([n, cls], i) => caja(x - 19 + i * 38, y + 54, 34, n, cls)).join('');
      let s = H.noche(186) + H.p('M165 48 h10 l5 84 h-20 Z', 'gris2') + H.l(...A, ...B, 'lib') + H.c(170, 46, 6, 'oro') + plato(A, [[v.a, 'azul'], [v.b, 'azul']]) + plato(B, [[v.g, 'oro'], [R(v.m), ok ? 'lima' : 'fuego']]);
      s += H.t(74, 146, `${v.a} · ${v.b} = ${c.i}`, 'ha') + H.t(266, 146, `${v.g} · ${R(v.m)} = ${c.d}`, ok ? 'hl' : 'ho');
      return s + H.l(30, 166, 307.2, 166, 'li');
    },
    lee: (v, c) => `$${v.a} \\cdot ${v.b} ${c.i === c.d ? '=' : c.i > c.d ? '>' : '<'} ${v.g} \\cdot ${R(v.m)}$`,
    dice: (v, c) => (c.i === c.d ? `En equilibrio: el MCM es ${R(v.m)}.` : c.d < c.i ? `Con ${R(v.m)} el plato derecho queda liviano.` : `Con ${R(v.m)} el plato derecho pesa de más.`),
  };
  // Arriba, partir una cinta; abajo, dos luces que se vuelven a juntar.
  M['nr-dv-decide'] = {
    ...nada, alto: 186, v: { p: 0, j: 0, r1: 0, r2: 0 },
    dib(v) {
      const g = v.p * 9;
      let s = H.noche(186) + H.t(20, 24, 'partir', 'hm', 'start') + [[36, 4, 'rojo'], [62, 3, 'azul']].map(([y, n, cls]) => rango(n, i => H.r(20 + i * (46 + g), y, 46.5, 18, cls, 2)).join('')).join('');
      s += H.f(v.r1, H.t(318, 60, 'MCD', 'B ho', 'end'), 'mcd') + H.l(16, 96, 324, 96, 'li fino') + H.t(20, 116, 'juntar', 'hm', 'start');
      s += H.l(20, 136, 236, 136, 'li') + H.l(20, 162, 236, 162, 'li') + rango(7, i => H.f(c01(v.j * 6 - i + 1), H.c(20 + i * 36, 136, i % 3 ? 5 : 8, 'fuego'), `la${i}`)).join('') + rango(5, i => (i * 54 <= 216 ? H.f(c01(v.j * 6 - i * 1.5 + 1), H.c(20 + i * 54, 162, i % 2 ? 5 : 8, 'azul'), `lb${i}`) : '')).join('');
      return s + H.f(v.j > 0.4 ? 1 : 0, H.r(119, 124, 18, 50, 'lil', 9), 'cita') + H.f(v.r2, H.t(318, 156, 'MCM', 'B hl', 'end'), 'mcm');
    },
  };
  const bus = (x, y, cls, xk, n) => H.g(x, y, 1, H.r(-30, -34, 60, 28, cls, 5) + [-25, -11].map(k => H.r(k, -29, 12, 11, 'vidrio', 2)).join('') + H.r(-30, -15, 60, 3, 'velo') + H.c(-16, -5, 6, 'negro') + H.c(16, -5, 6, 'negro') + H.c(-16, -5, 2.4, 'gris') + H.c(16, -5, 2.4, 'gris') + tinta(16, -19, n, 's'), 0, xk);
  // Dos buses que salen juntos a las h0 (minutos desde las 0:00) y pasan cada a y cada b minutos.
  const hora = m => `${Math.floor(m / 60)}:${String(R(m) % 60).padStart(2, '0')}`;
  M['nr-dv-buses'] = {
    alto: 194, v: { a: 8, b: 20, h0: 390, t: 0 },
    mandos: { t: { et: 'Minutos que pasan', min: 0, max: 60, paso: 1, cara: 'h', en: v => [30 + v.t * 4.7, 178], de: x => (x - 30) / 4.7 } },
    calc(v) { const t = R(v.t); return { t, ja: t % v.a === 0, jb: t % v.b === 0, h: hora(v.h0 + t) }; },
    dib(v, K, c) {
      const pos = p => { const f = (v.t % p) / p; return f < 0.5 ? 236 + f * 2 * 130 : 90 + (f - 0.5) * 2 * 146; }, vis = p => { const f = (v.t % p) / p, d = Math.min(f, 1 - f) * p; return c01(1.15 - d / 2.2); };
      const ang = v.h0 + v.t;
      let s = H.noche(194) + H.r(134, 76, 196, 38, 'gris2') + H.r(134, 116, 196, 38, 'gris2') + H.l(134, 115, 330, 115, 'lio pun') + H.r(228, 54, 4, 60, 'gris') + H.r(212, 44, 36, 18, 'azul', 3) + H.t(230, 57, 'bus', 's hs');
      s += caraReloj(66, 66, 44) + H.l(66, 66, ...pol(66, 66, 22, ang / 2), 'lig') + H.l(66, 66, ...pol(66, 66, 34, ang * 6), 'lig fino') + H.c(66, 66, 3, 'negro') + H.t(66, 142, c.h, 'B hs');
      s += H.f(vis(v.a), bus(Math.max(168, Math.min(296, pos(v.a))), 112, 'fuego', 'busA', v.a), 'va') + H.f(vis(v.b), bus(Math.max(168, Math.min(296, pos(v.b))), 152, 'verde', 'busB', v.b), 'vb');
      return s + H.l(30, 178, 312, 178, 'li') + rango(Math.floor(v.t / v.a + EPS), i => H.c(30 + (i + 1) * v.a * 4.7, 168, 3, 'fuego')).join('') + rango(Math.floor(v.t / v.b + EPS), i => H.c(30 + (i + 1) * v.b * 4.7, 161, 3, 'verde')).join('');
    },
    lee: (v, c) => `$${hora(v.h0)} + ${c.t} \\text{ min} = ${c.h}$`.replace(/:/g, '{:}'),
    dice: (v, c) => (!c.t ? `Salen juntos a las ${c.h}. Arrastra para que pase el tiempo.` : c.ja && c.jb ? `${c.h}: los dos buses están en la parada.` : c.ja || c.jb ? `${c.h}: solo está el de cada ${c.ja ? v.a : v.b} minutos.` : `${c.h}: no hay ningún bus en la parada.`),
  };
  M['nr-dv-v5'] = hisVueltas([
    () => H.r(0, 0, 340, 180, 'cielo') + H.p('M0 24 A66 66 0 0 1 0 156 Z', 'barro') + H.p('M52 50 Q26 58 2 56 M65 84 Q30 92 2 90 M56 122 Q26 128 2 126', 'lio') + [[130, 'Ío', 4, 'fuego'], [200, 'Europa', 2, 'vidrio'], [284, 'Ganímedes', 1, 'gris']].map(([x, t, n, cls], i) => H.l(x, 30, x, 78, 'li fino') + nom(H.planeta(x, 90, 11 + i * 2, cls, 0), `luna${i}`) + H.r(x - 32, 108, 64, 42, 'cielo') + H.t(x, 124, t, 's hm') + H.t(x, 146, n, 'b ho')).join('') + H.t(206, 172, 'vueltas en el mismo tiempo', 's ho'),
    () => H.r(0, 0, 340, 180, 'gris2') + [[96, 'fuego', 4, 'b1'], [244, 'azul', 3, 'b2']].map(([x, cls, n, xk]) => H.g(x, 78, 1, H.r(-40, -20, 80, 44, cls) + H.e(0, 24, 40, 11, cls) + H.e(0, -20, 40, 11, 'papel') + H.l(-40, -20, -40, 24, 'lib fino') + H.l(40, -20, 40, 24, 'lib fino') + H.l(-10, -24, -52, -50, 'lio') + H.l(10, -24, 52, -50, 'lio'), 0, xk)).join('') + rango(12, i => H.c(38 + i * 24, 132, i % 4 ? 4 : 7, 'fuego') + H.c(38 + i * 24, 150, i % 3 ? 4 : 7, 'azul')).join('') + H.t(170, 175, '12 golpes y vuelve a empezar', 's hs'),
    () => H.suelo(120, 180) + rango(4, i => H.g(50 + i * 34, 118, 1, H.r(-14, -62, 28, 62, 'rojo', 4) + H.r(-14, -44, 28, 20, 'papel') + tinta(0, -29, 10), 0, `sal${i}`)).join('') + rango(5, i => H.g(196 + i * 29, 118, 1, H.r(-12, -44, 24, 44, 'barro', 6) + H.r(-12, -30, 24, 18, 'papel') + tinta(0, -16, 8), 0, `pan${i}`)).join('') + H.t(100, 146, '4 · 10 = 40', 'ho') + H.t(254, 146, '5 · 8 = 40', 'ho'),
    () => [[92, '2000'], [248, '2028']].map(([x, t]) => H.r(x - 62, 26, 124, 108, 'papel', 6) + H.r(x - 62, 26, 124, 28, 'rojo', 6) + H.t(x, 46, `ENERO ${t}`, 'hs') + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => tinta(x - 48 + i * 16, 72, d, 's')).join('') + rango(23, i => tinta(x - 48 + ((i + 5) % 7) * 16, 90 + Math.floor((i + 5) / 7) * 13, i + 1, 's').replace('s"', 's" data-m="1"')).join('')).join('') + H.t(170, 166, '4 · 7 = 28 años', 'ho'),
  ]);

  xpNarra('ari-divisibilidad-5', {
    historia: simMira('nr-dv-voyager', 'Una nave aprovechó una **cita** que ocurre, más o menos, cada 175 años.', {}, [
      ['Años sesenta. El estudiante Gary Flandro pasa el verano en un laboratorio de la NASA.', {}],
      ['Dibuja dónde estarán los planetas lejanos. Cada uno da la vuelta a su propio ritmo.', { al: 0.45 }],
      ['Y lo ve: a finales de los setenta, los cuatro gigantes quedarán del mismo lado del Sol.', { al: 1 }],
      ['Una nave podría saltar de uno a otro, tomando impulso en cada planeta.', { ruta: 1 }],
      ['Si cada uno lleva su ritmo, ¿cómo se sabe cuándo vuelven a coincidir?', { ruta: 0.35, q: 1 }],
    ], 'Para hallar una cita se buscan números que estén en **las dos listas**.'),
    recuerda: xpLazo('ari-divisibilidad-1', simHaz('nr-dv-orbitas', 'Un planeta da la vuelta en **14 años**. Mueve el tiempo hasta que complete justo **3 vueltas**.',
      { v: { a: 14, b: 60, t: 0, max: 60, solo: 1 }, hasta: (c, v) => v.t === 42, sol: { t: 42 }, predice: { q: '¿En qué año las completa?', ops: ['28', '42', '45'], bien: 1, porque: '14 · 3 = 42. Vuelve a la salida en 14, 28, 42…' } }, 'Los años en que vuelve son los **múltiplos** de 14.')),
    ideas: [
      ['Dos ritmos, una cita', ['saltos-cada-una', 'dv-multiplos-comunes'],
        simMira('nr-dv-orbitas', 'Un planeta tarda **6 años** en dar la vuelta; el otro, **10**. ¿Cuándo vuelven los dos **a la salida**?', { a: 6, b: 10, t: 0, max: 60 }, [
          ['Año 6: el naranja vuelve a la salida. El azul todavía no.', { t: 6 }, '$6 = 1 \\cdot 6$'],
          ['Año 10: ahora llega el azul, pero el naranja ya se fue.', { t: 10 }, '$10 = 1 \\cdot 10$'],
          ['Año 30: llegan los dos. El 30 está en las dos listas.', { t: 30 }, '$30 = 5 \\cdot 6 = 3 \\cdot 10$'],
          ['Año 60: otra vez. Las citas siguen, de 30 en 30, sin acabarse.', { t: 60 }, '$30, 60, 90, 120, \\ldots$'],
        ], '**Múltiplo común**: está en las dos tablas. Aquí, un año en que los dos vuelven a la salida.'),
        simHaz('nr-dv-orbitas', 'Estos tardan **8** y **10** años. Mueve el tiempo hasta que los dos vuelvan **a la salida** por primera vez.',
          { v: { a: 8, b: 10, t: 0, max: 60 }, hasta: (c, v) => v.t === 40, sol: { t: 40 }, predice: { q: '¿En qué año es?', ops: ['18', '40', '80'], bien: 1, porque: '40 = 5 · 8 = 4 · 10. El 80 sirve, pero es la segunda cita.' } }, 'La siguiente será en 80: las citas también van a **saltos iguales**.')],
      ['La primera: MCM', ['dv-engranajes'],
        simMira('nr-dv-trenes', 'No hay que esperar años. Pon vagones de **15** y pregunta si el tren también se arma con vagones de **9**.', { a: 9, b: 15, n: 1 }, [
          ['Un vagón de 15: con los de 9 no se completa.', {}, '$15 = 1 \\cdot 9 + 6$'],
          ['Dos, que son 30: tampoco.', { n: 2 }, '$30 = 3 \\cdot 9 + 3$'],
          ['Tres, que son 45: terminan juntos.', { n: 3 }, '$45 = 5 \\cdot 9 = 3 \\cdot 15$'],
          ['Ese primer encuentro es el mínimo común múltiplo. El 0 no cuenta.', { n: 3.02 }, '$\\text{MCM}(9, 15) = 45$'],
        ], '**MCM**: el múltiplo común más pequeño, sin contar el 0.'),
        simHaz('nr-dv-trenes', 'Vagones de **21** abajo y de **14** arriba. Añade vagones hasta que terminen juntos por **primera** vez.',
          { v: { a: 14, b: 21, n: 1 }, hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: '¿Cuánto vale MCM(14, 21)?', ops: ['35', '42', '294'], bien: 1, porque: '21 no es múltiplo de 14; 42 sí: 42 = 3 · 14.' } }, 'Recorrer los múltiplos del **mayor** ahorra pasos.'),
        simMira('nr-dv-ruedas', 'En dos engranajes pasan los **mismos dientes** por el punto donde se tocan.', { a: 12, b: 16, n: 0 }, [
          ['La pequeña tiene 12 dientes y la grande, 16. Las marcas rojas empiezan arriba.', {}],
          ['Una vuelta de la pequeña: pasan 12 dientes. A la grande le faltan 4.', { n: 1 }, '$12 = 16 - 4$'],
          ['Dos vueltas son 24. La grande va en vuelta y media.', { n: 2 }, '$24 = 16 + 8$'],
          ['Con 48 vuelven las dos: 4 vueltas de la pequeña y 3 de la grande.', { n: 4 }, '$48 = 12 \\cdot 4 = 16 \\cdot 3$'],
        ], 'MCM ÷ dientes de una rueda = sus **vueltas**.'),
        simHaz('nr-dv-ruedas', 'Ruedas de **10** y **14** dientes. Dale vueltas a la pequeña hasta que las dos marcas vuelvan arriba.',
          { v: { a: 10, b: 14, n: 0 }, hasta: (c, v) => v.n === 7, sol: { n: 7 }, predice: { q: '¿Cuántas vueltas da la pequeña?', ops: ['5', '7', '70'], bien: 1, porque: 'Pasan MCM(10, 14) = 70 dientes, y 70 ÷ 10 = 7 vueltas.' } }, '70 dientes: **7** vueltas de la pequeña y **5** de la grande.')],
      ['Con los ladrillos', ['exponentes-mcd'],
        simMira('nr-dv-recetas', 'Pon lado a lado los ladrillos del **20** y del **50**.', { na: 20, nb: 50, a: 0, b: 0, c: 0, ver: 0 }, [
          ['El 20 lleva dos 2 y un 5. El numerito dice cuántas veces va cada primo.', {}, '$20 = 2^{2} \\cdot 5 \\quad 50 = 2 \\cdot 5^{2}$'],
          ['Para el MCD toma lo que tienen los dos: de cada primo, la torre más baja.', { a: 1, c: 1, ver: 1 }, '$2 \\cdot 5 = 10$'],
          ['Para el MCM hacen falta los ladrillos de cualquiera: la torre más alta.', { a: 2, c: 2 }, '$2^{2} \\cdot 5^{2} = 100$'],
          ['100 contiene al 20 y al 50 completos, y no le sobra ninguno.', { a: 2, c: 2, ver: 0.98 }, '$100 = 5 \\cdot 20 = 2 \\cdot 50$'],
        ], 'Exponente menor: **MCD**. Mayor: **MCM**.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-dv-recetas', 'Arma con ladrillos verdes el **MCM** de 18 y 60: contiene a los dos y no le sobra nada.',
          { v: { na: 18, nb: 60, a: 1, b: 1, c: 0 }, mueve: ['a', 'b', 'c'], hasta: c => c.n === 180, sol: { a: 2, b: 2, c: 1 }, predice: { q: '¿Cuántos ladrillos de 3 lleva?', ops: ['1', '2', '3'], bien: 1, porque: 'El 18 tiene dos 3 y el 60 tiene uno: se toma la torre alta.' } }, 'MCM(18, 60) = 2² · 3² · 5 = **180**.'))],
      ['Se equilibran', ['dv-balanza-mcm'],
        simMira('nr-dv-pesas', 'Entre los dos números, su MCD y su MCM hay un **equilibrio**. Pesa el 14 y el 10.', { a: 14, b: 10, g: 2, m: 20 }, [
          ['A la izquierda, 14 por 10. A la derecha, el MCD, que es 2, por un número que falta.', {}],
          ['Con 50 aún queda liviano.', { m: 50 }],
          ['Con 70 se equilibra: ese es el MCM.', { m: 70 }, '$14 \\cdot 10 = 2 \\cdot 70$'],
          ['El producto cuenta dos veces lo que comparten. Al dividir entre el MCD queda una sola.', { m: 70, p: 0 }, '$140 \\div 2 = 70$'],
        ], '$a \\cdot b = \\text{MCD} \\cdot \\text{MCM}$'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-dv-pesas', 'El MCD de **21** y **6** es 3. Mueve el otro número hasta equilibrar y tendrás el **MCM**.',
          { v: { a: 21, b: 6, g: 3, m: 12 }, hasta: c => c.i === c.d, sol: { m: 42 }, predice: { q: '¿Cuánto vale el MCM?', ops: ['27', '42', '63'], bien: 1, porque: '21 · 6 = 126, y 126 ÷ 3 = 42.' } }, 'Si ya tienes el **MCD**, el MCM sale con una división.'))],
      ['¿Partir o juntar?', ['dv-calendario', 'hora-del-cruce'],
        simMira('nr-dv-decide', 'La parte difícil de un problema es saber **cuál** de los dos pide.', {}, [
          ['Dos cintas se cortan en pedazos iguales, lo más largos que se pueda.', { p: 1 }],
          ['Partir algo que ya tienes: la respuesta es pequeña. Es el MCD.', { r1: 1 }],
          ['Dos luces parpadean, cada una a su ritmo, hasta volver a coincidir.', { j: 1 }],
          ['Repetir hasta juntarse: la respuesta es grande. Es el MCM.', { r2: 1 }],
        ], '**Partir** en iguales: MCD. **Coincidir**: MCM.'),
        xpHaz('fichas', '¿Qué pide cada problema? Pon **MCD** o **MCM**.', {
          slots: [0, 1, 2].map(i => ({ x: 278, y: 30 + i * 50, w: 84 })), alto: 158, fichas: ['MCM', 'MCD', 'MCM', 'MCD'], meta: ['MCD', 'MCM', 'MCD'], pista: '¿Se parte algo que ya hay, o se repite hasta encontrarse?',
          fondo: K => ['Trozos iguales, sin sobrar', 'Dos turnos que coinciden', 'La mayor cantidad de bolsas'].map((t, i) => K.t(222, 35 + i * 50, t, '', 'end')).join(''),
        }, 'Mira si la respuesta debe ser más **pequeña** o más **grande** que los datos.'),
        simMira('nr-dv-buses', 'Dos buses salen juntos a las **5:20**. Uno pasa cada **10** minutos y el otro, cada **25**.', { a: 10, b: 25, h0: 320, t: 0 }, [
          ['A las 5:20 están los dos.', {}],
          ['A las 5:40 pasa solo el de cada 10.', { t: 20 }, '$20 = 2 \\cdot 10$'],
          ['El MCM de 10 y 25 es 50: en 50 minutos vuelven a coincidir.', { t: 50 }, '$50 = 5 \\cdot 10 = 2 \\cdot 25$'],
          ['El MCM da minutos, no la hora. Falta sumarlos: 6:10.', { t: 50.02 }, '$5{:}20 + 50 \\text{ min} = 6{:}10$'],
        ], 'El MCM dice **cuánto falta** para coincidir.'),
        simHaz('nr-dv-buses', 'A las **6:30** salen juntos dos buses. Pasan cada **8** y cada **20** minutos. Mueve el tiempo hasta que coincidan otra vez.',
          { v: { a: 8, b: 20, h0: 390, t: 0 }, hasta: (c, v) => v.t === 40, sol: { t: 40 }, predice: { q: '¿A qué hora es?', ops: ['6:58', '7:10', '9:10'], bien: 1, porque: 'MCM(8, 20) = 40 minutos, y 6:30 más 40 minutos son las 7:10.' } }, 'Primero el **MCM**; después, la **hora**.')],
    ],
    aparece: simMira('nr-dv-v5', 'No solo pasa con los planetas: hay **ritmos** que se repiten en muchas partes.', {}, [
      ['Mientras Ganímedes da una vuelta a Júpiter, Europa da casi justo dos e Ío, casi justo cuatro.', {}],
      ['En la música, un tambor puede ir de 3 en 3 y otro de 4 en 4. Coinciden cada 12.', { s: 1 }, '$\\text{MCM}(3, 4) = 12$'],
      ['Salchichas de a 10 y panes de a 8. Para que no sobre nada: 40 de cada uno.', { s: 2 }, '$\\text{MCM}(10, 8) = 40$'],
      ['El calendario de 2000 vuelve a servir en 2028: se juntan los bisiestos y la semana.', { s: 3 }, '$\\text{MCM}(4, 7) = 28$'],
    ], 'Donde dos cosas se **repiten**, el MCM dice cuándo se encuentran.'),
    error: simHaz('nr-dv-trenes', 'Error común: «para el MCM, multiplica: 12 por 15 da **180**». Es un múltiplo común, pero puede haber uno antes. Búscalo.',
      { v: { a: 12, b: 15, n: 1 }, hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuánto vale MCM(12, 15)?', ops: ['27', '60', '180'], bien: 1, porque: '60 = 5 · 12 = 4 · 15. Como comparten un 3, llegan antes de 180.' } }, 'Multiplicar sirve si son **primos entre sí**. Y si el mayor es múltiplo del menor, él es el MCM: MCM(5, 20) = 20.'),
    errorJuegos: [],
    problema: simHaz('nr-dv-orbitas', 'Con números redondos, Júpiter tarda **12 años** en su vuelta y Saturno, **30**. Salen juntos: ¿cuándo vuelven los dos a la salida?',
      { v: { a: 12, b: 30, t: 0, max: 72 }, hasta: (c, v) => v.t === 60, sol: { t: 60 }, predice: { q: '¿En qué año es?', ops: ['42', '60', '360'], bien: 1, porque: '60 = 5 · 12 = 2 · 30. El 360 llega mucho después.' } }, 'Cinco vueltas de Júpiter y dos de Saturno: **60 años**.'),
    final: simMira('nr-dv-voyager', 'Con cuatro planetas la cita es mucho más rara. Alguien tenía que **aprovecharla**.', { pers: 0, al: 1, ruta: 0 }, [
      ['Los ritmos reales no son números redondos. Por eso la cita es aproximada: unos 175 años.', {}],
      ['En 1977 despegaron las dos naves Voyager.', { ruta: 1, s: 0.08 }],
      ['La Voyager 2 pasó por Júpiter en 1979 y por Saturno en 1981.', { s: 0.42 }],
      ['Siguió hasta Urano, en 1986, y Neptuno, en 1989. Ninguna otra nave ha ido allá.', { s: 0.86 }],
      ['La próxima cita será hacia 2150.', { s: 1, fin: 1 }],
    ], 'Flandro no adivinó: buscó **cuándo coinciden** varios ritmos.'),
    cierre: 'Partir en iguales pide el MCD; volver a coincidir, el MCM.',
  });
}
