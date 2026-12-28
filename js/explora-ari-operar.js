// Aritmética · mundo «Operaciones con Naturales» contado con historias (spec 2026-12-27-aritmetica-narrada). Cinco relatos reales:
// el quipu que descifró Leland Locke, la máquina de sumar de Blaise Pascal, los pingüinos de las islas Peligro, los diez días que
// se borraron en 1582 y FORTRAN, de John Backus. Las ideas se explican con los objetos de cada historia y se arrastran sobre la
// figura. Los ejemplos no repiten los de los ejercicios, la evaluación ni el gimnasio. Va después de explora-molde.js.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), mtx = n => mil(n).replace(/ /g, '\\,');   // en pantalla y en TeX
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const tn = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${R(x * 100) / 100}" y="${R(y * 100) / 100}" style="text-anchor:${a}">${s}</text>`;
  const escena = (alto, v, dib) => ({ alto, v, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib });
  const liso = alto => H.r(0, 0, 340, alto, 'cielo', 14);   // fondo sin estrellas, para lo que pasa sobre una mesa
  const gente = (nombre, ...a) => H.persona(...a).replace('data-xk="persona"', `data-xk="${nombre}"`);
  const arco = (a, b, y, h, cls) => H.p(`M${R(a)} ${R(y)} Q${R((a + b) / 2)} ${R(y - 2 * h)} ${R(b)} ${R(y)}`, cls);
  // Bloques: cubito (1), barra (10) y placa (100), los mismos de los ejercicios.
  const cubito = (x, y, s = 11, cls = 'rojo') => H.r(x, y, s, s, cls, 2) + H.r(x, y, s, 3, 'velo2', 1);
  const barra = (x, y, h = 60, w = 10, cls = 'azul') => H.r(x, y, w, h, cls, 2) + H.r(x, y, 3, h, 'velo2', 1) + lista(9, i => H.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lin')).join('');
  const placa = (x, y, s = 38, cls = 'oro') => H.r(x, y, s, s, cls, 3) + lista(3, i => H.l(x + (i + 1) * s / 4, y, x + (i + 1) * s / 4, y + s, 'lin') + H.l(x, y + (i + 1) * s / 4, x + s, y + (i + 1) * s / 4, 'lin')).join('');

  // ============================================================================================ ari-operar-1 · los números que se tocan
  // Nudos de quipu: el simple cuenta de a uno en su puesto; en las unidades, uno largo con tantas vueltas como unidades (y un ocho para el 1).
  const simple = (x, y) => H.e(x, y, 4.2, 6.4, 'oro') + H.e(x - 1.2, y - 2, 1.3, 2.2, 'velo2');
  const ocho = (x, y) => H.c(x - 3.6, y, 5, 'lima') + H.c(x + 3.6, y, 5, 'lima') + H.c(x - 3.6, y, 1.8, 'cielo') + H.c(x + 3.6, y, 1.8, 'cielo');
  const vueltas = (x, y, n) => lista(Math.ceil(n), i => H.f(c01(n - i), H.e(x + i * 7, y, 4.2, 7.4, 'azul') + H.l(x + i * 7 - 1, y - 5, x + i * 7 + 1, y + 5, 'lin'), `v${i}`)).join('');
  const sueltos = (x, y, n) => lista(Math.ceil(n), i => H.f(c01(n - i), simple(x + i * 9.4, y), `n${i}`)).join('');
  const unos = (x, y, n) => (R(n) === 1 && Math.abs(n - 1) < 0.02 ? ocho(x + 4, y) : vueltas(x, y, n));
  const ZX = [28, 134, 240], PUESTO = ['cientos', 'dieces', 'unos'];
  const cuerda = (y, c, d, u) => H.l(6, y, 334, y, 'lib') + H.l(8, y - 13, 8, y + 13, 'lio grueso') + sueltos(ZX[0], y, c) + sueltos(ZX[1], y, d) + unos(ZX[2], y, u);

  // La historia: el quipu cuelga. i: el imperio, m: el museo, h: las alturas, s: la cuerda de la suma.
  const COL = [[1, 1, 2, 'lib'], [1, 2, 1, 'lia'], [1, 0, 2, 'lib'], [1, 1, 0, 'liv']], NIV = [66, 104, 142];
  const colgante = (x, [a, b, c, cls], k) => H.l(x, 26, x, 166, cls) + [a, b].map((n, z) => lista(n, i => H.f(k, H.e(x, NIV[z] + (i - (n - 1) / 2) * (n > 3 ? 7 : 9), 6.4, n > 3 ? 3.4 : 4.2, 'oro'), `k${z}${i}`)).join('')).join('')
    + (c === 1 ? H.f(k, H.c(x, NIV[2] - 4, 4.6, 'lima') + H.c(x, NIV[2] + 4, 4.6, 'lima'), 'u') : lista(c, i => H.f(k, H.e(x, NIV[2] + (i - (c - 1) / 2) * (c > 3 ? 5.4 : 6.6), 7, c > 3 ? 3 : 3.8, 'azul'), `u${i}`)).join(''));
  M['nr-op-quipu'] = escena(184, { i: 1, k: 0, m: 0, h: 0, q: 0, s: 0 }, v => H.noche(184) + H.f(v.i, H.p('M0 150 L60 92 L96 122 L150 70 L214 130 L262 96 L340 146 V184 H0 Z', 'monte'), 'andes') + H.suelo(158, 184, 'tierra2')
    + H.f(v.h, NIV.map((y, z) => H.r(108, y - 17, 218, 34, z % 2 ? 'velo' : 'velo2', 6) + H.t(100, y + 5, ['100', '10', '1'][z], 'ho', 'end')).join(''), 'alturas')
    + H.p('M112 30 Q214 18 326 30', 'lio grueso') + COL.map((q, j) => H.f(1, colgante(136 + j * 38, q, v.k), `col${j}`)).join('')
    + H.f(v.s, colgante(300, [4, 4, 5, 'lir'], 1) + H.t(300, 16, 'suma', 's hr'), 'suma')
    + H.f(v.i, gente('inca', 48, 172, 1.25, { tela: 3, piel: 2, pelo: 'largo', mano: [24, -52] }), 'antes') + H.f(v.m, gente('locke', 30, 172, 1.25, { tela: 1, piel: 1, mano: [14, -50] }) + H.lupa(52, 104, 0.66), 'museo') + H.f(v.q, H.t(34, 60, '?', 'B ho'), 'duda'));
  // Las clases de nudo que aparecen en una cuerda: el conjunto no repite.
  const SERIE = ['s', 's', 'l', 's', 'o', 's', 'l', 'o'], TIPO = { s: 'simple', l: 'largo', o: 'de ocho' }, nudo = (t, x, y) => (t === 's' ? simple(x, y) : t === 'l' ? vueltas(x - 7, y, 3) : ocho(x, y));
  M['nr-op-tipos'] = {
    alto: 172, v: { k: 0 },
    mandos: { k: { et: 'Hasta qué nudo vas', min: 0, max: 8, paso: 1, cara: 'h', en: v => [22 + v.k * 37, 76], de: x => (x - 22) / 37 } },
    calc: v => ({ e: [...new Set(SERIE.slice(0, R(v.k)))] }),
    dib(v, K, c) {
      return liso(172) + H.l(8, 38, 332, 38, 'lib') + SERIE.map((t, i) => H.f(i < v.k - 0.5 ? 1 : 0.55, nudo(t, 40 + i * 37, 38), `s${i}`)).join('') + H.l(22, 76, 318, 76, 'li') + H.r(24, 104, 292, 54, 'velo2', 27)
        + c.e.map((t, i) => H.f(1, nudo(t, 80 + i * 90, 122) + H.t(80 + i * 90, 148, TIPO[t], 's'), `e${t}`)).join('');
    },
    lee: (v, c) => `$n = ${c.e.length}$`,
    dice: (v, c) => (v.k === 0 ? 'Arrastra sobre la cuerda: cada clase entra una sola vez.' : `${R(v.k) === 1 ? 'Va 1 nudo' : `Van ${R(v.k)} nudos`} y ${c.e.length} ${c.e.length === 1 ? 'clase distinta' : 'clases distintas'}.`),
  };
  // Mazorcas que se cuentan una por una; cada diez se amarran y pasan como un nudo a los dieces.
  const maiz = (x, y, o = 1) => H.f(o, H.p(`M${x - 6} ${y + 9} Q${x - 9} ${y - 1} ${x - 2} ${y - 1} L${x} ${y + 9} Z M${x + 6} ${y + 9} Q${x + 9} ${y - 1} ${x + 2} ${y - 1} L${x} ${y + 9} Z`, 'hoja') + H.e(x, y - 1, 4.6, 8.4, 'oro') + H.l(x - 1.4, y - 7, x - 1.4, y + 4, 'lin'), 'maiz');
  M['nr-op-maiz'] = {
    alto: 180, v: { n: 0 },
    mandos: { n: { et: 'Mazorcas contadas', min: 0, max: 30, paso: 1, cara: 'xy', en: v => (v.n < 1 ? [18, 24] : [48 + ((v.n - 1) % 10) * 28, 24 + Math.floor((v.n - 1) / 10) * 34]), de: (x, y) => { const f = Math.max(0, Math.min(2, R((y - 24) / 34))), c = Math.max(f ? 0 : -1, Math.min(9, R((x - 48) / 28))); return f * 10 + c + 1; } } },
    calc: v => ({ d: Math.floor(v.n / 10 + 1e-6), u: Math.floor(v.n + 1e-6) % 10 }),
    dib(v, K, c) {
      return liso(180) + lista(3, f => H.f(c.d > f ? 1 : 0, H.r(34, 10 + f * 34, 280, 29, 'hoja2', 14) + H.c(326, 24 + f * 34, 4, 'oro'), `saco${f}`)).join('') + lista(30, i => maiz(48 + (i % 10) * 28, 24 + Math.floor(i / 10) * 34, i < v.n - 0.5 ? 1 : 0.3)).join('')
        + H.l(6, 136, 334, 136, 'lib') + H.l(8, 124, 8, 148, 'lio grueso') + sueltos(80, 136, c.d) + unos(210, 136, c.u) + H.t(92, 168, 'dieces', 's hm') + H.t(238, 168, 'unos', 's hm');
    },
    lee: (v, c) => `$${R(v.n)} = ${c.d} \\cdot 10 + ${c.u}$`,
    dice: (v, c) => (v.n < 1 ? 'Arrastra sobre las mazorcas para contarlas.' : c.u === 0 ? `Diez justas: se amarran y pasan como un nudo a los dieces.` : `${c.d} ${c.d === 1 ? 'paquete' : 'paquetes'} de diez y ${c.u} ${c.u === 1 ? 'suelta' : 'sueltas'}.`),
  };
  // Trece barras: al encerrar diez, se cambian por una placa.
  M['nr-op-cambio'] = {
    alto: 170, v: { z: 0 },
    mandos: { z: { et: 'Barras en el lazo', min: 0, max: 13, paso: 1, cara: 'h', en: v => [24 + v.z * 17, 90], de: x => (x - 24) / 17 } },
    calc: v => ({ ya: v.z >= 10 ? 1 : 0 }),
    dib(v, K, c) {
      return liso(170) + H.r(18, 8, v.z * 17 + 4, 68, 'velo2', 8) + lista(13, i => H.f(c.ya && i < 10 ? 0.22 : 1, barra(24 + i * 17, 12), `b${i}`)).join('') + H.l(24, 90, 245, 90, 'li') + H.t(290, 48, c.ya ? '3 barras' : '13 barras', 's ha')
        + placa(24, 112) + placa(70, 112) + H.f(c.ya, placa(116, 112, 38, 'lima'), 'nueva') + H.t(196, 136, c.ya ? '3 placas' : '2 placas', 's ho') + lista(4, i => cubito(262 + (i % 2) * 15, 114 + Math.floor(i / 2) * 15)).join('') + H.t(270, 160, '4 cubitos', 's hr');
    },
    lee: (v, c) => (c.ya ? '$300 + 30 + 4$' : '$2 \\cdot 100 + 13 \\cdot 10 + 4$'),
    dice: (v, c) => (c.ya ? 'Diez barras se cambiaron por una placa. La cantidad es la misma.' : `Llevas ${R(v.z)} ${v.z === 1 ? 'barra' : 'barras'} en el lazo. Se cambian cuando hay diez.`),
  };
  // La cuerda acostada, con la principal a la izquierda: cientos, dieces y unos quedan como los escribimos.
  const mando = (k, z) => ({ et: `Nudos en los ${PUESTO[z]}`, min: 0, max: 9, paso: 1, cara: 'h', en: v => [ZX[z] + v[k] * 9.2, 102], de: x => (x - ZX[z]) / 9.2 });
  M['nr-op-nudos'] = {
    alto: 162, v: { c: 0, d: 0, u: 0, h: 0 }, mandos: { c: mando('c', 0), d: mando('d', 1), u: mando('u', 2) },
    calc: v => ({ n: R(v.c) * 100 + R(v.d) * 10 + R(v.u) }),
    dib: v => liso(162) + ZX.map((x, z) => H.r(x - 10, 10, 102, 76, Math.abs(v.h - z - 1) < 0.5 ? 'velo2' : 'velo', 10) + H.t(x + 40, 40, R([v.c, v.d, v.u][z]), 'B ho') + H.t(x + 40, 148, PUESTO[z], 's hm')).join('') + cuerda(66, v.c, v.d, v.u),
    lee: (v, c) => `$${R(v.c) * 100} + ${R(v.d) * 10} + ${R(v.u)} = ${c.n}$`,
    dice: v => `${R(v.c)} de cien, ${R(v.d)} de diez y ${R(v.u)} de uno. Arrastra para atar o soltar nudos.`,
  };
  // Un número en fichas, en grupos de tres. s: el número escrito; si no, 12 y una ficha 4 que se corre (p: 0 cientos, 1 dieces, 2 unos).
  const FX = (i, sep = 1) => 44 + i * 56 + (i > 1 ? sep * 20 : 0), PU5 = ['dieces', 'unos', 'cientos', 'dieces', 'unos'];
  M['nr-op-fichas'] = {
    alto: 152, v: { s: '', p: 0, sep: 1, g: 0 },
    mandos: { p: { et: 'Puesto del 4', min: 0, max: 2, paso: 1, cara: 'h', en: v => [FX(2 + v.p), 122], de: x => (x - FX(2)) / 56 } },
    calc: v => ({ n: 12000 + [400, 40, 4][Math.max(0, Math.min(2, R(v.p)))] }),
    dib(v) {
      const l = [...(v.s || `12${['400', '040', '004'][Math.max(0, Math.min(2, R(v.p)))]}`)];
      return liso(152) + H.f(v.g < 0.5 ? 0 : 1, H.r(v.g < 1.5 ? 18 : 146, 36, v.g < 1.5 ? 108 : 164, 62, 'velo2', 10), 'grupo') + l.map((d, i) => { const on = !v.s && d === '4'; return H.r(FX(i, v.sep) - 20, 42, 40, 50, on ? 'oro' : 'papel', 6) + tn(FX(i, v.sep), 76, d, 'B') + H.t(FX(i, v.sep), 28, PU5[i], 's hm'); }).join('')
        + H.f(v.sep, H.t(FX(0.5), 118, 'miles', 's ho'), 'mil');
    },
    lee: (v, c) => (v.s ? '' : `$${mtx(c.n)}$`),
    dice: (v, c) => `Así se lee «doce mil ${['cuatrocientos', 'cuarenta', 'cuatro'][Math.max(0, Math.min(2, R(v.p)))]}». Los puestos vacíos llevan cero.`,
  };
  // Dos cuerdas: gana la que tiene más en el puesto más alto. h: columna que se mira; g: ya se sabe quién es mayor.
  M['nr-op-dos'] = {
    alto: 176, v: { a: 287, c: 1, d: 0, u: 1, h: 0, g: 1 },
    mandos: { c: { et: 'Nudos en los cientos de abajo', min: 1, max: 6, paso: 1, cara: 'h', en: v => [ZX[0] + v.c * 14, 142], de: x => (x - ZX[0]) / 14 } },
    calc: v => ({ b: R(v.c) * 100 + R(v.d) * 10 + R(v.u) }),
    dib(v, K, c) {
      const l = [Math.floor(v.a / 100), Math.floor(v.a / 10) % 10, v.a % 10], x = ZX[Math.max(0, R(v.h) - 1)];
      return liso(176) + H.f(v.h > 0.5 ? 1 : 0, H.r(x - 12, 6, 104, 122, 'velo2', 10), 'mira') + [[34, l], [98, [v.c, v.d, v.u]]].map(([y, q]) => q.map((n, z) => H.t(ZX[z] + 40, y - 10, R(n), 'b ho')).join('') + cuerda(y + 12, ...q)).join('')
        + H.f(v.g, H.t(206, 160, `${v.a} ${v.a < c.b ? '<' : v.a > c.b ? '>' : '='} ${c.b}`, 'B hl'), 'signo');
    },
    lee: (v, c) => `$${v.a} ${v.a < c.b ? '<' : '>'} ${c.b}$`,
    dice: (v, c) => (c.b > v.a ? `Con ${R(v.c)} cientos, la de abajo ya es mayor.` : `Con ${R(v.c)} ${R(v.c) === 1 ? 'ciento' : 'cientos'}, la de abajo todavía es menor.`),
  };
  // El camino entre dos posadas, partido en diez. t: por dónde va el chasqui (0 a 100); casa: con posadas; f1 y f2: las distancias.
  const TX = t => 34 + t * 2.72;
  M['nr-op-camino'] = {
    alto: 180, v: { a: 2000, b: 3000, t: 0, casa: 0, f1: 0, f2: 0, ver: 0 },
    mandos: { t: { et: 'Por dónde va', min: 0, max: 100, paso: 10, cara: 'h', en: v => [TX(v.t), 136], de: x => (x - 34) / 2.72 } },
    calc: v => ({ n: v.a + (v.b - v.a) * v.t / 100 }),
    dib(v, K, c) {
      const x = TX(v.t);
      return H.noche(180) + H.p('M0 112 L50 56 L92 90 L150 40 L212 96 L262 62 L340 108 V120 H0 Z', 'monte') + H.suelo(110, 180) + H.l(TX(0), 116, TX(100), 116, 'lib') + lista(11, i => H.l(TX(i * 10), i % 10 ? 111 : 106, TX(i * 10), i % 10 ? 121 : 126, 'lib fino')).join('')
        + H.f(v.casa, H.casa(24, 110, 0.6).replace('data-xk="casa"', 'data-xk="c1"') + H.casa(316, 110, 0.6, 'piedra').replace('data-xk="casa"', 'data-xk="c2"'), 'posadas')
        + H.f(v.f1, arco(TX(0), x, 60, 14, 'lia') + H.t((TX(0) + x) / 2, 38, mil(c.n - v.a), 'ha'), 'd1') + H.f(v.f2, arco(x, TX(100), 60, 14, 'lio') + H.t((x + TX(100)) / 2, 38, mil(v.b - c.n), 'ho'), 'd2')
        + gente('chasqui', x, 112, 0.62, { tela: 3, piel: 2, mano: [16, -46] }) + H.t(TX(0), 168, mil(v.a), 'hm') + H.t(TX(100), 168, mil(v.b), 'hm') + H.f(v.ver, H.t(170, 168, `${mil(c.n)}`, 'b hl'), 'num');
    },
    lee: (v, c) => (v.casa ? `$${mtx(c.n - v.a)}$ desde $${mtx(v.a)}$, $${mtx(v.b - c.n)}$ hasta $${mtx(v.b)}$` : `$${mtx(v.a)} + ${mtx(c.n - v.a)} = ${mtx(c.n)}$`),
    dice: (v, c) => (!v.casa ? (v.t === 0 ? 'Avanza de marca en marca.' : `Va ${R(v.t / 10)} ${R(v.t / 10) === 1 ? 'marca' : 'marcas'} después del comienzo.`) : v.t < 50 ? 'Queda más cerca la posada de atrás.' : v.t === 50 ? 'Justo en la mitad. Por acuerdo, se sigue adelante.' : 'Queda más cerca la posada de adelante.'),
  };
  // 340 a 360: los que a la decena quedan en 350 (oro) y los que a la centena suben a 400 (azul).
  const EX = n => 30 + (n - 340) * 14;
  M['nr-op-doble'] = {
    alto: 166, v: { n: 352 },
    mandos: { n: { et: 'El número', min: 340, max: 360, paso: 1, cara: 'h', en: v => [EX(v.n), 104], de: x => (x - 30) / 14 + 340 } },
    calc: v => ({ d: Math.floor((R(v.n) + 5) / 10) * 10, c: v.n < 350 ? 300 : 400 }),
    dib: (v, K, c) => liso(166) + H.r(EX(345) - 7, 40, 140, 18, 'oro', 9) + tn(EX(352), 53, 'da 350', 's') + H.r(EX(350) - 7, 66, 154, 18, 'azul', 9) + tn(EX(355), 79, 'da 400', 's') + H.l(EX(350) - 7, 34, EX(350) - 7, 94, 'lib fino pun')
      + H.l(EX(340), 104, EX(360), 104, 'li') + lista(21, i => H.l(EX(340 + i), i % 5 ? 101 : 97, EX(340 + i), i % 5 ? 107 : 111, 'li')).join('') + [340, 350, 360].map(q => H.t(EX(q), 136, q, 's hm')).join('') + H.t(170, 24, R(v.n), 'b ho') + H.t(96, 158, `a la decena ${c.d}`, 's ho') + H.t(248, 158, `a la centena ${c.c}`, 's ha'),
    lee: (v, c) => `$${R(v.n)} \\approx ${c.c}$`,
    dice: (v, c) => (c.d === 350 && c.c === 300 ? `${R(v.n)} está en el conjunto dorado y no en el azul.` : `A la decena queda en ${c.d}; a la centena, en ${c.c}.`),
  };
  // Machu Picchu: 2 430 m. La bandera marca la altura redondeada.
  const AY = a => 168 - (a - 2000) * 0.148;
  M['nr-op-montana'] = {
    alto: 186, v: { a: 2900 },
    mandos: { a: { et: 'Altura del letrero', min: 2000, max: 3000, paso: 100, cara: 'v', en: v => [306, AY(v.a)], de: (x, y) => 2000 + (168 - y) / 0.148 } },
    calc: v => ({ dif: Math.abs(v.a - 2430) }),
    dib: v => H.noche(186) + H.p('M40 186 L92 108 L120 122 L176 24 L214 92 L240 82 L300 186 Z', 'monte') + H.p('M176 24 L214 92 L240 82 L300 186 H220 Z', 'velo') + H.p('M92 108 L120 122 L150 104 L156 126 H72 Z', 'hoja2')
      + lista(4, i => H.r(82 + i * 18, AY(2430) - 12 + (i % 2) * 3, 13, 12 - (i % 2) * 3, 'papel', 1) + H.p(`M${81 + i * 18} ${AY(2430) - 12 + (i % 2) * 3} l7.5 -7 l7.5 7 Z`, 'barro')).join('') + H.t(98, 78, '2 430 m', 'b ho')
      + lista(11, i => H.l(i % 5 ? 50 : 44, AY(2000 + i * 100), 58, AY(2000 + i * 100), 'li')).join('') + [2000, 2500, 3000].map(a => H.t(41, AY(a) + 4, mil(a), 's hm', 'end')).join('') + H.l(58, AY(v.a), 292, AY(v.a), 'lil pun'),
    lee: v => `letrero: $${mtx(v.a)}$ m`,
    dice: (v, c) => `La marca ${mil(v.a)} queda a ${mil(c.dif)} metros de la ciudad.`,
  };
  const mano = (x, s) => H.g(x, 158, 1, lista(4, i => H.r(-26 + i * 14, -92 - [4, 14, 10, 0][s > 0 ? i : 3 - i], 11, 60, 'piel1', 5)).join('') + H.r(-28, -52, 58, 48, 'piel1', 14) + H.p(s > 0 ? 'M28 -40 L48 -62 Q56 -62 52 -52 L28 -14 Z' : 'M-26 -40 L-46 -62 Q-54 -62 -50 -52 L-26 -14 Z', 'piel1'), 0, s > 0 ? 'izq' : 'der');
  M['nr-op-v1'] = hisVueltas([
    () => mano(100, 1) + mano(240, -1) + H.t(170, 34, '10 dedos, 10 cifras', 'ho'),
    () => H.r(50, 28, 240, 130, 'barro2', 10) + H.r(62, 40, 216, 106, 'hueco', 4) + [3, 0, 7, 2, 5].map((n, i) => H.l(88 + i * 41, 40, 88 + i * 41, 146, 'li') + lista(9, k => H.e(88 + i * 41, k < n ? 140 - k * 7 : 46 + (8 - k) * 4.6, 13, 3.2, k < n ? 'oro' : 'gris')).join('')).join('') + [3, 0, 7, 2, 5].map((n, i) => H.t(88 + i * 41, 174, n, 's ho')).join(''),
    () => [['1 000', 'verde'], ['10 000', 'rojo'], ['100 000', 'oro']].map(([t, c], i) => H.r(66 + i * 22, 24 + i * 46, 160, 38, 'papel', 5) + H.r(66 + i * 22, 24 + i * 46, 30, 38, c, 5) + tn(162 + i * 22, 49 + i * 46, t, 'b')).join('') + [0, 1].map(i => H.t(290, 70 + i * 46, '× 10', 's ho')).join(''),
    () => H.p('M0 180 L0 120 L70 58 L118 104 L190 40 L262 110 L304 84 L340 112 V180 Z', 'monte') + lista(9, i => H.r(56 + i * 27, 130 - (i * 37 % 34), 19, 50 + (i * 37 % 34), i % 2 ? 'piedra' : 'gris2', 2)).join('') + H.r(74, 18, 192, 44, 'verde', 6) + H.t(170, 36, 'Bogotá', '') + H.t(170, 54, '2 600 metros', 's'),
  ]);

  xpNarra('ari-operar-1', {
    historia: simMira('nr-op-quipu', 'Esta es la historia de unos números que no se escribían: se **amarraban**.', {}, [
      ['Los Andes, hace más de 500 años. Los incas llevan las cuentas de un imperio sin escribir una cifra.', {}],
      ['Usan el quipu: cuerdas que cuelgan de otra, llenas de nudos. Se lee con los ojos y con los dedos.', { k: 1 }],
      ['Con la conquista se perdió la clave. Los quipus terminaron, mudos, en los museos.', { i: 0, m: 0.4 }],
      ['Nueva York, 1912. El profesor Leland Locke nota algo: los nudos van siempre a las mismas alturas.', { m: 1, h: 0.35 }],
      ['¿Y si la altura dijera cuánto vale cada nudo?', { q: 1 }],
    ], 'Un nudo no vale siempre lo mismo: depende de su **lugar**.'),
    recuerda: xpLazo('alg-0a', simHaz('nr-op-tipos', 'Locke empezó por armar el **conjunto** de las clases de nudo. Recorre la cuerda **hasta el final**.',
      { hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: 'Son 8 nudos. ¿Cuántos elementos tendrá el conjunto?', ops: ['8', '3', '5'], bien: 1, porque: 'Simple, largo y de ocho: lo repetido no vuelve a entrar.' } }, 'Solo tres clases de nudo bastan para escribir cualquier cantidad.')),
    ideas: [
      ['Paquetes de diez', ['op-bloques-arma'],
        simMira('nr-op-maiz', 'Antes de leer un quipu hay que saber cómo se **cuenta**: de diez en diez.', { n: 0 }, [
          ['Cuenta mazorcas, una por una. Hasta nueve alcanza con una sola cifra.', { n: 9 }, '$9$'],
          ['Llega la décima: se amarran todas y quedan como un paquete, una decena.', { n: 10 }, '$10$'],
          ['Sigue contando. Dos paquetes y cuatro sueltas son veinticuatro.', { n: 24 }, '$24 = 2 \\cdot 10 + 4$'],
          ['Diez paquetes de diez hacen una centena: cien. Diez centenas hacen mil, y así sigue.', { n: 30 }, '$100 = 10 \\cdot 10$'],
        ], 'Diez de un puesto se cambian por **uno** del puesto siguiente.'),
        simHaz('nr-op-maiz', 'Cuenta tú. Arrastra sobre las mazorcas hasta tener **un paquete y siete sueltas**.',
          { hasta: (c, v) => v.n === 17, sol: { n: 17 }, predice: { q: '¿Cuántos nudos habrá en los dieces?', ops: ['17', '7', '1'], bien: 2, porque: 'Un paquete es un solo nudo en los dieces. Las siete sueltas van en los unos.' } }, '17: el 1 cuenta paquetes y el 7, lo que quedó suelto.'),
        simHaz('nr-op-cambio', 'En una bodega hay 2 placas de cien, **13 barras** de diez y 4 cubitos. Encierra barras para **cambiarlas** por una placa.',
          { hasta: (c, v) => v.z === 10, sol: { z: 10 }, predice: { q: '¿Qué número es?', ops: ['2 134', '334', '234'], bien: 1, porque: '13 barras son 130: una placa más y 3 barras. En un puesto caben 9.' } }, 'En cada puesto quedan **9 o menos**. Lo que pasa de nueve se cambia.')],
      ['El puesto manda', ['op-toca-valor'],
        simMira('nr-op-nudos', 'Acuesta la cuerda, con la principal a la izquierda. Aparecen nuestros **puestos**.', {}, [
          ['A la derecha van los unos: un nudo largo de tres vueltas vale 3.', { u: 3, h: 3 }, '$3$'],
          ['Tres nudos en el puesto de los dieces ya no valen 3: valen 30.', { u: 0, d: 3, h: 2 }, '$30$'],
          ['Los mismos tres nudos, un puesto más a la izquierda, valen 300.', { d: 0, c: 3, h: 1 }, '$300$'],
          ['Si un puesto queda vacío, la cuerda queda lisa. Nosotros escribimos un cero.', { u: 5, h: 2 }, '$305$'],
        ], 'Una cifra vale según su **puesto**: 3, 30 o 300. El 0 guarda el puesto vacío.'),
        simHaz('nr-op-nudos', 'Ata los nudos del número **240**: arrastra las perillas de cada puesto.',
          { v: { c: 0, d: 0, u: 2 }, hasta: c => c.n === 240, sol: { c: 2, d: 4, u: 0 }, predice: { q: '¿Cuántos nudos habrá en los unos?', ops: ['Ninguno', 'Uno', 'Diez'], bien: 0, porque: 'El 0 dice que no hay unos sueltos: esa parte de la cuerda queda lisa.' } }, 'En 240 el 2 vale 200 y el 4 vale 40.')],
      ['Leer números grandes', ['op-escribe-numero'],
        simMira('nr-op-fichas', 'Un número largo se lee en **grupos de tres**, contados desde la derecha.', { s: '52070', sep: 0 }, [
          ['Así, pegado, cuesta leerlo.', {}],
          ['Cuenta tres cifras desde la derecha y deja un espacio.', { sep: 1 }, '$52\\,070$'],
          ['El grupo de la izquierda se lee y se le añade «mil»: cincuenta y dos mil.', { g: 1 }],
          ['El otro grupo se lee tal cual: setenta. Siempre tiene tres puestos.', { g: 2 }, '$070$'],
          ['Los ceros sostienen el 7. Sin ellos sería otro número.', { g: 0 }, '$52\\,070 \\neq 527$'],
        ], 'Después de «mil» van siempre **tres** cifras, aunque haya que poner ceros.'),
        simHaz('nr-op-fichas', 'Escribe **doce mil cuarenta**. Lleva el 4 a su puesto.',
          { v: { p: 0 }, hasta: (c, v) => v.p === 1, sol: { p: 1 }, predice: { q: '¿Cómo se escribe?', ops: ['1 240', '12 040', '12 400'], bien: 1, porque: 'Cuarenta son 4 dieces. Los cientos y los unos no se nombran: llevan 0.' } }, 'Pon un cero en cada puesto que la frase **no nombra**.')],
      ['¿Cuál es mayor?', ['op-signo-orden', 'op-ubica-numero'],
        simMira('nr-op-dos', 'Dos cuerdas. La de arriba tiene muchos más nudos. ¿Es el número **mayor**?', { a: 287, c: 3, d: 0, u: 5, g: 0 }, [
          ['No cuentes nudos: compara desde la izquierda, donde valen más.', { h: 1 }],
          ['En los cientos, arriba hay 2 y abajo 3. Ahí se decide todo.', { h: 1, g: 1 }, '$287 < 305$'],
          ['La boca abierta del signo mira al mayor. Se lee «menor que».', { h: 0 }],
          ['Si los cientos empatan, se pasa a los dieces: 8 contra 6.', { c: 2, d: 6, h: 2 }, '$287 > 265$'],
          ['Y si uno tiene más cifras, gana sin mirar nada más.', { h: 0, g: 0 }, '$1\\,020 > 985$'],
        ], 'Más cifras, mayor. Si empatan, decide la primera distinta desde la **izquierda**.'),
        simHaz('nr-op-dos', 'Ata nudos en los **cientos** de abajo hasta que esa cuerda sea mayor que 287. Usa los menos posibles.',
          { hasta: (c, v) => v.c === 3, sol: { c: 3 }, predice: { q: '¿Cuántos cientos necesita?', ops: ['2', '3', '9'], bien: 1, porque: 'Con 2 empatan los cientos y los dieces pierden: 201 < 287. Con 3 ya gana.' } }, 'Un nudo a la izquierda puede más que todos los de la derecha.'),
        simHaz('nr-op-camino', 'Los quipus viajaban con el **chasqui**, un mensajero que corría. Llévalo hasta el metro **2 700**.',
          { hasta: (c, v) => v.t === 70, sol: { t: 70 }, predice: { q: '¿Cuánto vale cada marca del camino?', ops: ['10', '1 000', '100'], bien: 2, porque: 'De 2 000 a 3 000 hay 1 000 en 10 pasos iguales: cada paso vale 100.' } }, 'Primero averigua cuánto vale **una marca**; después cuenta marcas.')],
      ['Redondear', ['op-redondea-marca', 'op-se-redondea'],
        simMira('nr-op-camino', 'En el camino hay posadas, los **tambos**. ¿A cuál conviene ir? Eso es **redondear**.', { a: 600, b: 700, t: 0, casa: 1 }, [
          ['El chasqui va en el 663, entre la posada 600 y la 700.', { t: 63, ver: 1 }],
          ['Atrás quedan 63 pasos.', { f1: 1 }, '$663 - 600 = 63$'],
          ['Adelante faltan 37: esa está más cerca.', { f2: 1 }, '$663 \\approx 700$'],
          ['El signo de dos olas se lee «aproximadamente».', { f1: 0 }],
          ['A la decena, las marcas son 660 y 670. Gana 660.', { f2: 0 }, '$663 \\approx 660$'],
        ], 'Redondear: buscar las dos marcas vecinas y quedarse con la **más cercana**.'),
        xpLazo('alg-0a', simHaz('nr-op-camino', 'Los que van a la posada 400 forman un **conjunto**. Avanza hasta el **primero** que pertenece.',
          { v: { a: 300, b: 400, t: 10, casa: 1, f1: 1, f2: 1, ver: 1 }, hasta: (c, v) => v.t === 50, sol: { t: 50 }, predice: { q: '¿Cuál es el primero?', ops: ['350', '360', '390'], bien: 0, porque: '350 está justo en la mitad y, por acuerdo, la mitad sube a 400.' } }, 'Mira la cifra que sigue: de 0 a 4 se queda; de 5 a 9 **sube**.'))],
    ],
    aparece: simMira('nr-op-v1', 'El diez y sus puestos están **por todas partes**.', {}, [
      ['¿Por qué diez? Lo más probable es que lo tengas a la mano: contamos con los dedos.', {}],
      ['En el ábaco cada varilla es un puesto, igual que cada altura del quipu.', { s: 1 }, '$30\\,725$'],
      ['En los billetes, un cero más es diez veces más plata.', { s: 2 }],
      ['Bogotá está a unos 2 640 metros. La ciudad redondea: «2 600 metros más cerca de las estrellas».', { s: 3 }, '$2\\,640 \\approx 2\\,600$'],
    ], 'Agrupar de diez en diez sirve para contar **mucho** con pocas cifras.'),
    error: xpLazo('alg-0c', simHaz('nr-op-doble', 'Error común: redondear **dos veces**. Busca un número que a la decena quede en 350 y a la centena baje a **300**.',
      { hasta: c => c.d === 350 && c.c === 300, sol: { n: 347 }, predice: { q: '¿Cuánto es 348 a la centena?', ops: ['300', '400', '350'], bien: 0, porque: '348 no llega a 350. Pasar antes por la decena lo empuja a 400, y está mal.' } }, 'Redondea **de un solo golpe**, desde el número original.')),
    problema: simHaz('nr-op-montana', 'Machu Picchu, ciudad inca, está a **2 430** metros. Pon la línea del letrero en su altura redondeada a la **centena**.',
      { hasta: (c, v) => v.a === 2400, sol: { a: 2400 }, predice: { q: '¿Qué dirá el letrero?', ops: ['2 500', '2 000', '2 400'], bien: 2, porque: 'Queda a 30 de 2 400 y a 70 de 2 500. A 2 000 sería redondear a los miles.' } }, 'La marca más cercana manda: $2\\,430 \\approx 2\\,400$.'),
    final: simMira('nr-op-quipu', 'Ya puedes leer un **quipu** como lo leyó Locke.', { i: 0, m: 1, k: 1 }, [
      ['Arriba, los cientos; en el medio, los dieces; abajo, los unos.', { h: 0.5 }, '$112, \\ 121, \\ 102, \\ 110$'],
      ['En la tercera cuerda no hay nudos en el medio. Es un cero hecho de silencio.', { h: 0.3 }, '$102$'],
      ['¿Y cómo saber que la clave era cierta? Locke halló cuerdas atadas a un grupo entero.', { s: 1 }, '$445$'],
      ['Era la suma de las otras. Con números como estos, los nudos cuadraban.', { h: 0.7 }, '$112 + 121 + 102 + 110 = 445$'],
    ], 'Un sistema de **puestos** de diez en diez cabe en cifras, en un ábaco o en una cuerda.'),
    cierre: 'Diez de un puesto son uno del siguiente; la cifra vale según su puesto, y redondear es ir a la marca más cercana.',
  });

  // ============================================================================================ ari-operar-2 · la máquina que llevaba sola
  // Rueda de diez dientes con su ventanilla: x puede quedar a medio girar y la cifra rueda como en un contador.
  const rueda = (x, y, q, val, k, cls = 'gris') => {
    const f = Math.floor(val + 1e-6), m = val - f < 1e-3 ? 0 : val - f, a0 = val * 36;
    return H.r(x - 17, y - q - 40, 34, 30, 'papel', 4) + H.f(1 - m, tn(x, y - q - 17 - m * 11, ((f % 10) + 10) % 10, 'B'), `${k}a`) + H.f(m, tn(x, y - q - 6 - m * 11, (((f + 1) % 10) + 10) % 10, 'B'), `${k}b`)
      + H.c(x, y, q, cls) + H.c(x, y, q - 5, 'gris2') + lista(10, i => { const a = (i * 36 + a0 - 90) * Math.PI / 180; return H.l(x + 7 * Math.cos(a), y + 7 * Math.sin(a), x + (q - 2) * Math.cos(a), y + (q - 2) * Math.sin(a), i ? 'lib fino' : 'lio'); }).join('') + H.c(x, y, 6, 'oro');
  };
  // Lo que marca cada rueda si las unidades van en u: al pasar de 9 a 0 empuja a la vecina (y esa, si también iba en 9, a la otra).
  const giros = n => { const u = n % 10, d = Math.floor(n / 10 + 1e-9) % 10 + Math.max(0, u - 9), c = Math.floor(n / 100 + 1e-9) % 10 + Math.max(0, d - 9); return [c, d, u]; };
  const pascal = (x, y, s, m) => gente('pascal', x, y, s, { tela: 1, piel: 1, pelo: 'largo', mano: m }), padre = (x, y, s, m) => gente('padre', x, y, s, { tela: 3, piel: 1, pelo: 'barba', mano: m });
  const caja = (x, y, s, giro = 0) => H.g(x, y, s, H.r(-62, -34, 124, 34, 'oro', 4) + H.r(-62, -34, 124, 6, 'velo2', 3) + lista(5, i => H.c(-46 + i * 23, -12, 9, 'gris') + lista(5, j => { const a = (j * 72 + giro * (i + 1) * 40) * Math.PI / 180; return H.l(-46 + i * 23, -12, -46 + i * 23 + 8 * Math.cos(a), -12 + 8 * Math.sin(a), 'lin fino'); }).join('') + H.r(-52 + i * 23, -29, 12, 6, 'papel', 1)).join(''), 0, 'caja');
  // La historia: cuarto de noche. p: papeles; m: la máquina; g: giro; d: el padre dormido o despierto; e: los intentos que no sirvieron.
  M['nr-op-taller'] = escena(184, { p: 1, m: 0, g: 0, pa: 1, e: 0 }, v => H.noche(184) + H.r(20, 18, 58, 60, 'velo', 4) + H.c(48, 42, 12, 'luna') + H.l(49, 18, 49, 78, 'lin') + H.l(20, 48, 78, 48, 'lin') + H.suelo(160, 184)
    + H.f(v.pa, padre(262, 168, 1.2, [-22, -38]), 'papa') + pascal(66, 168, 1.2, [24, -42 + 5 * Math.sin(v.g * 1.6)]) + H.mesa(166, 172, 1.5) + H.r(228, 104, 6, 22, 'papel', 2) + H.p('M231 86 Q239 97 231 103 Q223 97 231 86 Z', 'fuego')
    + H.f(v.p, lista(9, i => H.r(118 + (i % 3) * 31 + (i % 2) * 3, 120 - Math.floor(i / 3) * 9, 28, 7, i % 2 ? 'papel' : 'hoja2', 1)).join('') + H.t(162, 92, '¿+ − + − ?', 'ho'), 'papeles')
    + H.f(v.m, caja(162, 127, 0.92, v.g), 'maquina') + H.f(v.e, lista(12, i => H.r(116 + (i % 6) * 19, 142 + Math.floor(i / 6) * 13, 14, 9, 'barro', 2)).join(''), 'intentos'));
  // Tres ruedas. n: número de partida; a: dientes que se giran en las unidades.
  const RY = 116, rx = [70, 170, 270];
  M['nr-op-ruedas'] = {
    alto: 178, v: { n: 0, a: 0, t: 0 },
    mandos: {
      a: { et: 'Dientes de las unidades', min: 0, max: 9, paso: 1, cara: 'xy', en: v => [rx[2] + 42 * Math.sin(v.a * 0.6283), RY - 42 * Math.cos(v.a * 0.6283) + 8], de: (x, y) => { const g = Math.atan2(x - rx[2], RY + 8 - y) / 0.62832; return R(g < -0.5 ? g + 10 : Math.max(0, g)); } },
      t: { et: 'Dientes de las decenas', min: 0, max: 9, paso: 1, cara: 'xy', en: v => [rx[1] + 42 * Math.sin(v.t * 0.6283), RY - 42 * Math.cos(v.t * 0.6283) + 8], de: (x, y) => { const g = Math.atan2(x - rx[1], RY + 8 - y) / 0.62832; return R(g < -0.5 ? g + 10 : Math.max(0, g)); } },
    },
    calc: v => ({ s: v.n + v.a + 10 * v.t }),
    dib: (v, K, c) => H.r(0, 0, 340, 178, 'barro', 14) + H.r(8, 8, 324, 162, 'barro2', 10) + giros(c.s).map((q, i) => rueda(rx[i], RY, 38, q, `r${i}`)).join('') + [0, 1].map(i => H.p(`M${rx[i] + 44} ${RY} h12`, 'lio')).join(''),
    lee: (v, c) => `$${R(v.n)} + ${R(v.a + 10 * v.t)} = ${R(c.s)}$`,
    dice: v => (v.a + v.t < 0.5 ? 'Gira la rueda: cada diente suma uno en su puesto.' : v.t > 0 ? `Giraste ${R(v.t)} ${R(v.t) === 1 ? 'diente' : 'dientes'} en las decenas.` : `Giraste ${R(v.a)} ${R(v.a) === 1 ? 'diente' : 'dientes'} en las unidades.`),
  };
  // La cuenta en columnas, sobre el papel. El 1 que se lleva o la fila corregida salen al llegar a su columna. s: columnas resueltas.
  const cuentaCol = (a, b, op) => {
    const A = [...String(a).padStart(3, ' ')], B = [...String(b).padStart(3, ' ')], res = [...String(op === '+' ? a + b : a - b).padStart(3, ' ')], X = i => 128 + i * 44;
    const lleva = [], nuevo = [], etapas = [[...A]];   // lleva[i]: lo que recibe la columna i; nuevo[i]: la cifra de arriba después de prestar; etapas: préstamo por préstamo
    if (op === '+') { let c = 0; for (let i = 2; i >= 0; i--) { const s = +A[i] + +B[i] + c; c = s > 9 ? 1 : 0; if (i) lleva[i - 1] = c; } }
    else { const d = A.map(Number); for (let i = 2; i > 0; i--) if (d[i] < +B[i]) { let j = i - 1; while (d[j] === 0) j--; d[j]--; for (let k = j + 1; k < i; k++) d[k] = 9; d[i] += 10; etapas.push(d.map(String)); } d.forEach((q, i) => { if (q !== +A[i]) nuevo[i] = q; }); }
    return {
      alto: 176, v: { s: 0, u: 0, k: 1 },
      mandos: { s: { et: 'Columnas resueltas', min: 0, max: 3, paso: 1, cara: 'h', en: v => [X(2) + 44 - v.s * 44, 152], de: x => (X(2) + 44 - x) / 44 } },
      calc: v => ({ s: R(v.s) }),
      dib(v) {
        const y0 = 58, e = Math.max(v.u, Math.min(etapas.length - 1, v.s)), n0 = Math.min(etapas.length - 1, Math.floor(e + 1e-6)), n1 = Math.min(etapas.length - 1, n0 + 1), f = e - n0;
        return liso(176) + H.r(66, 8, 208, 126, 'papel', 6) + H.f(v.s < 2.95 && v.k ? 1 : 0, H.r(X(Math.max(0, 2 - v.s)) - 18, 12, 36, 118, 'velo', 6), 'col') + A.map((q, i) => { const a0 = etapas[n0][i], a1 = etapas[n1][i], o0 = a0 === q ? 0 : 1, o1 = a1 === q ? 0 : 1, tacha = o0 + (o1 - o0) * f; return H.f(1 - tacha * 0.6, tn(X(i), y0, q, 'B'), `a${i}`) + H.f(tacha, H.l(X(i) - 9, y0 - 3, X(i) + 9, y0 - 14, 'lir'), `t${i}`) + H.f(o0 * (a0 === a1 ? 1 : 1 - f), tn(X(i), 30, a0, 'b'), `n${i}`) + H.f(a0 === a1 ? 0 : o1 * f, tn(X(i), 30, a1, 'b'), `m${i}`) + tn(X(i), y0 + 32, B[i], 'B') + H.f(c01(v.s - (2 - i)), tn(X(i), y0 + 68, res[i], 'B'), `r${i}`); }).join('')
          + (op === '+' ? lleva.map((q, i) => (q ? H.f(c01(v.s - (1 - i)), H.c(X(i), 21, 9, 'oro') + tn(X(i), 25, 1, 's'), `l${i}`) : '')).join('') : '') + tn(88, y0 + 32, op === '+' ? '+' : '−', 'B') + H.l(76, y0 + 42, 264, y0 + 42, 'lig') + H.l(X(-1), 152, X(3), 152, 'li');
      },
      lee: v => (R(v.s) < 1 ? `$${a} ${op} ${b}$` : (() => { const i = 3 - R(v.s), x = op === '+' ? +A[i] + +B[i] + (lleva[i] || 0) : 0; return op === '+' ? `$${A[i]} + ${B[i]}${lleva[i] ? ' + 1' : ''} = ${x}$` : `$${nuevo[i] ?? A[i]} - ${B[i]} = ${res[i]}$`; })()),
      dice: v => ['Arrastra hacia la izquierda: se empieza por las unidades.', 'Unidades listas. Siguen las decenas.', 'Decenas listas. Faltan las centenas.', `Listo: el resultado es ${a + (op === '+' ? b : -b)}.`][Math.max(0, Math.min(3, R(v.s)))],
    };
  };
  M['nr-op-colsuma'] = cuentaCol(286, 157, '+'); M['nr-op-colsuma2'] = cuentaCol(194, 238, '+');
  M['nr-op-colresta'] = cuentaCol(431, 158, '-'); M['nr-op-colresta2'] = cuentaCol(503, 147, '-');
  // Romper una barra: r barras pasan a ser cubitos; q cubitos salen. Parte de 52.
  M['nr-op-rompe'] = {
    alto: 170, v: { r: 0, q: 0, b: 0 },
    mandos: { r: { et: 'Barras rotas', min: 0, max: 2, paso: 1, cara: 'h', en: v => [106 - v.r * 18, 98], de: x => (106 - x) / 18 }, q: { et: 'Cubitos que quitas', min: 0, max: 9, paso: 1, cara: 'h', en: v => [176 + v.q * 14.5, 138], de: x => (x - 176) / 14.5, limita: v => v.q <= 2 + 10 * v.r } },
    calc: v => ({ d: 5 - R(v.r) - R(v.b), u: 2 + 10 * R(v.r) - R(v.q) }),
    dib(v) {
      return liso(170) + lista(5, i => { const f = i >= 5 - v.r ? c01(v.r - (4 - i)) : 0, q = i < v.b ? c01(v.b - i) : 0; return H.f(1 - Math.max(f * 0.88, q * 0.8), barra(26 + i * 18, 20), `b${i}`); }).join('') + H.l(152, 14, 152, 116, 'lin') + lista(22, i => { const hay = c01(2 + 10 * v.r - i), va = c01(v.q - i); return H.f(hay * (1 - va * 0.8), cubito(170 + (i % 10) * 14.5, 24 + Math.floor(i / 10) * 20), `c${i}`); }).join('') + H.t(66, 158, 'barras de diez', 's ha') + H.t(240, 104, 'cubitos', 's hr');
    },
    lee: (v, c) => `$${c.d} \\cdot 10 + ${c.u} = ${c.d * 10 + c.u}$`,
    dice: (v, c) => (R(v.q) === 0 && R(v.r) === 0 ? 'Arriba, a la derecha, solo hay 2 cubitos sueltos.' : `Quedan ${c.d} barras y ${c.u} ${c.u === 1 ? 'cubito' : 'cubitos'}. Has quitado ${R(v.q)}.`),
  };
  // Un todo partido en dos: T fijo, a se mueve.
  M['nr-op-cinta'] = {
    alto: 160, v: { T: 92, a: 0, o: 1, s: 0 },
    mandos: { a: { et: 'Una parte', min: 0, max: 92, paso: 1, cara: 'h', en: v => [32 + v.a * 3, 106], de: x => (x - 32) / 3 } },
    calc: v => ({ b: v.T - v.a }),
    dib(v, K, c) {
      const w = 276 / v.T, x = 32 + v.a * w;
      return liso(160) + H.r(32, 20, 276, 32, 'oro', 5) + tn(170, 42, R(v.T), 'b') + H.r(32, 62, Math.max(0, x - 32), 32, 'azul', 5) + H.r(x, 62, Math.max(0, 308 - x), 32, 'lima', 5) + (v.a > 9 ? tn((32 + x) / 2, 84, R(v.a), 'b') : '') + H.f(v.o, 308 - x > 22 ? tn((x + 308) / 2, 84, R(c.b), 'b') : '', 'otra') + H.f(1 - v.o, tn((x + 308) / 2, 84, '?', 'b'), 'duda') + H.t(170, 146, 'el todo = una parte + la otra', 's hm');
    },
    lee: (v, c) => `$${R(v.a)} + ${R(c.b)} = ${R(v.T)}$`,
    dice: (v, c) => (v.a === 0 ? 'Todavía no has partido la cinta.' : `Si quitas ${R(v.a)} del todo, queda la otra parte: ${R(c.b)}.`),
  };
  // Saltar de más y volver, a escala: 138 + 100 − c.
  const QX = n => 30 + (n - 130) * 2.6;
  M['nr-op-corrige'] = {
    alto: 160, v: { m: 1, c: 0 },
    mandos: { c: { et: 'Pasos hacia atrás', min: 0, max: 12, paso: 1, cara: 'h', en: v => [QX(238 - v.c), 122], de: x => 238 - ((x - 30) / 2.6 + 130) } },
    calc: v => ({ n: 138 + 100 * v.m - v.c }),
    dib: (v, K, c) => liso(160) + H.l(QX(130), 100, QX(246), 100, 'lib') + lista(12, i => H.l(QX(130 + i * 10), 95, QX(130 + i * 10), 105, 'li')).join('') + [150, 200].map(q => H.t(QX(q), 146, q, 's hm')).join('') + H.c(QX(138), 100, 5, 'blanco') + H.t(QX(138), 86, '138', 'hl', 'middle')
      + H.f(c01(v.m * 1.5), arco(QX(138), QX(138 + 100 * v.m), 72, 24, 'lia') + H.t(QX(188), 40, '+ 100', 'b ha'), 'ida') + H.f(c01(v.c), H.l(QX(238 - v.c), 84, QX(238), 84, 'lir grueso') + H.t(QX(238 - v.c) - 22, 89, `− ${R(v.c)}`, 'b hr'), 'vuelta') + H.c(QX(c.n), 100, 6, 'lima'),
    lee: (v, c) => `$138 + 100 - ${R(v.c)} = ${R(c.n)}$`,
    dice: v => (R(v.c) === 0 ? 'Saltaste cien justos. Arrastra hacia atrás lo que sobró.' : `Volviste ${R(v.c)} ${R(v.c) === 1 ? 'paso' : 'pasos'}: en total sumaste ${100 - R(v.c)}.`),
  };
  // Restar subiendo por números redondos: de a hasta y, con las paradas que ya se pasaron.
  const subir = (a, b, paradas, paso, et, letrero) => {
    const X = n => 34 + (n - a) * 272 / (b - a);
    return {
      alto: 164, v: { y: a, d: 0 },
      mandos: { y: { et, min: a, max: b, paso, cara: 'h', en: v => [X(v.y), 122], de: x => a + (x - 34) * (b - a) / 272 } },
      calc: v => ({ q: R(v.y) - a, l: [a, ...paradas.filter(p => p < v.y - 1e-6), v.y] }),
      dib: (v, K, c) => liso(164) + H.t(170, 24, letrero, 's hm') + H.l(X(a), 100, X(b), 100, 'lib') + [a, ...paradas, b].map((p, i) => H.l(X(p), 93, X(p), 107, 'lib') + (i === 1 && X(p) - X(a) < 40 ? '' : H.t(p === b ? 315 : b - p < 5 ? X(p) - 16 : X(p), 152, a < 1500 ? mil(p) : p, 's hm'))).join('')
        + c.l.slice(1).map((q, i) => H.f(q - c.l[i] < 0.5 ? 0 : 1, arco(X(c.l[i]), X(q), 90, Math.min(24, 6 + (X(q) - X(c.l[i])) / 7), i % 2 ? 'lio' : 'lia') + H.t((X(c.l[i]) + X(q)) / 2, 82 - Math.min(24, 6 + (X(q) - X(c.l[i])) / 7), `+${R(q - c.l[i])}`, i % 2 ? 'ho' : 'ha'), `s${i}`)).join('') + H.c(X(v.y), 100, 6, 'lima'),
      lee: (v, c) => (c.q < 1 ? `$${a < 1500 ? mtx(a) : a}$` : `$${c.l.slice(1).map((q, i) => R(q - c.l[i])).join(' + ')} = ${c.q}$`),
      dice: (v, c) => (c.q < 1 ? 'Arrastra hacia la derecha y junta los saltos.' : `Desde ${a < 1500 ? mil(a) : a} hasta ${b < 1700 && a > 1500 ? R(v.y) : mil(v.y)} hay ${c.q}.`),
    };
  };
  M['nr-op-vida'] = subir(1623, 1662, [1630, 1660], 1, 'Año', 'Blaise Pascal, 1623 a 1662'); M['nr-op-cofre'] = subir(875, 1250, [900, 1000], 25, 'Monedas', 'monedas del cofre');
  // Comprobar una resta: lo quitado más lo que quedó tiene que dar el todo.
  M['nr-op-prueba'] = {
    alto: 160, v: { b: 10 },
    mandos: { b: { et: 'Lo que quedó', min: 10, max: 40, paso: 1, cara: 'h', en: v => [30 + (46 + v.b) * 3.2, 118], de: x => (x - 30) / 3.2 - 46 } },
    calc: v => ({ s: 46 + v.b }),
    dib: v => liso(160) + H.r(30, 18, 72 * 3.2, 32, 'oro', 5) + tn(30 + 115, 40, 'todo: 72', 'b') + H.r(30, 62, 46 * 3.2, 32, 'azul', 5) + tn(30 + 74, 84, 'quité 46', 'b') + H.r(30 + 46 * 3.2, 62, v.b * 3.2, 32, 'lima', 5) + tn(30 + (46 + v.b / 2) * 3.2, 84, R(v.b), 'b') + H.l(30 + 72 * 3.2, 10, 30 + 72 * 3.2, 104, 'lib fino pun') + H.t(170, 150, 'quité + quedó = todo', 's hm'),
    lee: (v, c) => `$46 + ${R(v.b)} = ${R(c.s)}$`,
    dice: (v, c) => (c.s > 72 ? `Se pasa del todo en ${R(c.s - 72)}: esa resta no puede estar bien.` : c.s < 72 ? `${R(72 - c.s) === 1 ? 'Le falta' : 'Le faltan'} ${R(72 - c.s)} para llegar al todo.` : 'Las dos partes llenan justo el todo.'),
  };
  M['nr-op-v2'] = hisVueltas([
    () => H.suelo(130, 180) + H.carro(92, 146, 1.35) + H.r(176, 34, 148, 52, 'negro', 8) + ['0', '2', '0', '0', '0'].map((q, i) => H.r(184 + i * 27, 42, 24, 36, 'papel', 3) + tn(196 + i * 27, 69, q, 'B')).join('') + H.t(250, 26, 'kilómetros', 's ho'),
    () => H.r(100, 18, 140, 148, 'gris2', 14) + H.r(114, 34, 112, 40, 'papel', 4) + tn(170, 61, '08 417', 'B') + H.c(170, 116, 27, 'papel') + lista(10, i => H.l(170 + 21 * Math.sin(i * 0.628), 116 - 21 * Math.cos(i * 0.628), 170 + 26 * Math.sin(i * 0.628), 116 - 26 * Math.cos(i * 0.628), 'lin')).join('') + H.l(170, 116, 184, 102, 'lir') + H.t(290, 60, 'luz', 'ho'),
    () => H.suelo(150, 180) + gente('tendera', 60, 166, 1.3, { tela: 2, piel: 2, pelo: 'largo', mano: [26, -46] }) + H.r(100, 118, 190, 48, 'barro2', 4) + [['1 000', 'verde'], ['5 000', 'barro'], ['10 000', 'rojo']].map(([q, c], i) => H.r(112 + i * 60, 84 - i * 8, 54, 26, 'papel', 3) + H.r(112 + i * 60, 84 - i * 8, 8, 26, c, 3) + tn(142 + i * 60, 101 - i * 8, q, 's')).join('') + H.t(200, 40, '34 000 → 35 000 → 40 000 → 50 000', 's ho'),
    () => lista(3, i => H.r(48 + i * 86, 26, 72, 92, 'negro', 8) + H.t(84 + i * 86, 88, ['2', '1', '0'][i], 'B hr')).join('') + H.t(170, 148, 'cuenta atrás: cada paso, menos uno', 's hm'),
  ]);

  xpNarra('ari-operar-2', {
    historia: simMira('nr-op-taller', 'Esta es la historia de un joven que inventó una **máquina** para su papá.', {}, [
      ['Ruan, Francia, 1642. Étienne Pascal cobra los impuestos y pasa las noches sumando columnas.', {}],
      ['Su hijo Blaise tiene unos 19 años y lo ayuda. Suma, se equivoca y vuelve a empezar.', { g: 1 }],
      ['Lo que más falla es siempre lo mismo: olvidar el uno que se lleva.', { g: 2, p: 0.6 }],
      ['Entonces se le ocurre algo: que lo lleve una rueda. Construye unos cincuenta modelos.', { p: 0, e: 1, g: 3 }],
      ['¿Cómo hace una rueda para acordarse de llevar?', { m: 1, e: 0.4, g: 5 }],
    ], 'Sumar con lápiz y sumar con ruedas es la misma **idea**.'),
    recuerda: xpLazo('ari-operar-1', simHaz('nr-op-ruedas', 'Cada rueda es un **puesto**: centenas, decenas y unidades. Gira la del medio hasta marcar **60**.',
      { mueve: ['t'], hasta: c => c.s === 60, sol: { t: 6 }, predice: { q: '¿Cuántos dientes hay que girar?', ops: ['60', '6', '10'], bien: 1, porque: '60 son 6 decenas. En esa rueda cada diente vale diez.' } }, 'Un diente vale 1, 10 o 100 según la **rueda** donde esté.')),
    ideas: [
      ['Juntar y pasar de diez', ['op-junta-bloques'],
        simMira('nr-op-ruedas', '**Sumar** es juntar. En la máquina, juntar es seguir girando.', { n: 7 }, [
          ['Hay 7. Para juntar 2 más, la rueda avanza dos dientes: 9.', { a: 2 }, '$7 + 2 = 9$'],
          ['Un diente más y la rueda da la vuelta: vuelve a 0.', { a: 3 }, '$7 + 3 = 10$'],
          ['Pero no se pierde nada. Al dar la vuelta empuja un diente a su vecina: una decena.', {}],
          ['Dos más y quedan una decena y dos sueltos. Al total se le llama suma.', { a: 5 }, '$7 + 5 = 12$'],
        ], 'Diez sueltos se vuelven **uno** en la rueda de al lado. Eso es llevar.'),
        simHaz('nr-op-ruedas', 'La máquina marca 36. Gira las **unidades** para sumarle **7**.',
          { v: { n: 36 }, mueve: ['a'], hasta: (c, v) => v.a === 7, sol: { a: 7 }, predice: { q: '¿Qué marcarán las decenas al final?', ops: ['3', '7', '4'], bien: 2, porque: '6 + 7 = 13: quedan 3 unidades y una decena más. En total, 43.' } }, '$36 + 7 = 43$: la rueda **se acordó** sola de llevar.')],
      ['Sumar en columnas', ['op-columna-suma'],
        simMira('nr-op-colsuma', 'En el papel no hay ruedas: el que se acuerda **eres tú**. Suma 286 y 157.', {}, [
          ['Cada puesto debajo de su puesto. Se empieza por las unidades.', {}],
          ['Seis más siete son trece: escribes 3 y anotas arriba el 1 que llevas.', { s: 1 }, '$6 + 7 = 13$'],
          ['Ocho más cinco, más el 1 que esperaba, son catorce: 4 y llevas 1.', { s: 2 }, '$8 + 5 + 1 = 14$'],
          ['Dos más uno, más el que llevas, son cuatro.', { s: 3 }, '$286 + 157 = 443$'],
        ], 'El 1 de arriba es una **decena** o una centena completa. Escríbelo para no olvidarlo.'),
        simHaz('nr-op-colsuma2', 'Suma 194 y 238. Arrastra de **derecha a izquierda** hasta resolver las tres columnas.',
          { hasta: (c, v) => v.s === 3, sol: { s: 3 }, predice: { q: '¿Cuántas veces vas a llevar?', ops: ['Ninguna', 'Una', 'Dos'], bien: 2, porque: '4 + 8 = 12 lleva una decena; 9 + 3 + 1 = 13 lleva una centena.' } }, 'Unidades con unidades, decenas con decenas: por eso se **alinean** a la derecha.')],
      ['Romper para quitar', ['op-quita-bloques', 'op-columna-resta'],
        simMira('nr-op-rompe', '**Restar** es quitar. A 52 vamos a quitarle 24, pero solo hay dos cubitos sueltos.', {}, [
          ['Hay que quitar 4 cubitos y solo tienes 2.', {}, '$52 - 24$'],
          ['No se voltea la cuenta: se rompe una barra. Salen diez cubitos y ahora hay 12.', { r: 1 }, '$4 \\cdot 10 + 12 = 52$'],
          ['Ahora sí salen los 4 cubitos. Quedan 8.', { q: 4 }, '$12 - 4 = 8$'],
          ['Y salen las 2 barras. Quedan 2 barras y 8 cubitos: la diferencia.', { b: 2 }, '$52 - 24 = 28$'],
        ], '52 también es **40 y 12**.'),
        simHaz('nr-op-rompe', 'A 52 quítale **7**. Rompe una **barra** con la perilla de la izquierda y después saca los cubitos.',
          { hasta: (c, v) => v.r === 1 && v.q === 7, sol: { r: 1, q: 7 }, predice: { q: 'Al romper la barra, ¿cuántos cubitos hay?', ops: ['12', '10', '3'], bien: 0, porque: 'Los 10 de la barra se juntan con los 2 que ya estaban: 12 − 7 = 5.' } }, '$52 - 7 = 45$: queda una barra menos, porque se rompió.'),
        simMira('nr-op-colresta', 'En columnas se hace lo mismo y se **anota arriba**: 431 menos 158.', {}, [
          ['A 1 no le puedes quitar 8. Pide una decena: el 3 queda en 2 y el 1, en 11.', { u: 1 }],
          ['Once menos ocho, tres.', { s: 1 }, '$11 - 8 = 3$'],
          ['A 2 no le quitas 5. Pide una centena: el 4 queda en 3 y el 2, en 12.', { u: 2 }],
          ['Doce menos cinco, siete. Y tres menos uno, dos.', { s: 3 }, '$431 - 158 = 273$'],
        ], 'Pedir prestado es **romper** uno del puesto de al lado en diez del tuyo.'),
        simHaz('nr-op-colresta2', 'En 503 − 147 las decenas están en **cero**: el préstamo viene de las centenas. Resuelve las **tres columnas**.',
          { hasta: (c, v) => v.s === 3, sol: { s: 3 }, predice: { q: '¿Cuánto queda en las decenas de arriba?', ops: ['0', '9', '10'], bien: 1, porque: 'La centena se rompe en 10 decenas, y una pasa a las unidades: quedan 9.' } }, '503 se reescribe como **4 centenas, 9 decenas y 13 unidades**.')],
      ['Una deshace la otra', ['op-familia-cuentas'],
        simMira('nr-op-cinta', 'Étienne recibió 80 monedas de dos pueblos. El **todo** y sus dos **partes** lo cuentan entero.', { T: 80, a: 0, o: 0 }, [
          ['Del primero llegaron 35. ¿Y del segundo?', { a: 35 }],
          ['Al todo le quitas esa parte y aparece la otra.', { o: 1 }, '$80 - 35 = 45$'],
          ['Si las juntas otra vez, vuelve el todo.', {}, '$35 + 45 = 80$'],
          ['Así se comprueba una resta: lo que quitaste más lo que quedó.', { a: 45 }, '$80 - 45 = 35$'],
        ], 'Parte más parte da el **todo**.'),
        xpLazo('alg-0c', simHaz('nr-op-cinta', 'La otra parte es el **complemento**: lo que le falta al todo. Arrastra hasta quitar **37** de 92.',
          { hasta: (c, v) => v.a === 37, sol: { a: 37 }, predice: { q: 'Alguien dice que 92 − 37 da 65. ¿Es cierto?', ops: ['Sí, da 65', 'No, da 55', 'No, da 45'], bien: 1, porque: '37 + 65 serían 102, más que el todo. Con 55 sí se completa 92.' } }, 'Suma para comprobar: $37 + 55 = 92$.'))],
      ['Cuentas de cabeza', ['op-ajusta-salto', 'op-saltos-completar'],
        simMira('nr-op-vida', '¿Cuántos años vivió Pascal? Restar también es **subir** de un número al otro.', {}, [
          ['Nació en 1623. Sube primero hasta un número redondo: 1630.', { y: 1630 }, '$7$'],
          ['Ahora un salto grande y fácil: hasta 1660.', { y: 1660 }, '$7 + 30$'],
          ['Y dos más, hasta 1662.', { y: 1662 }, '$7 + 30 + 2$'],
          ['Suma los saltos: vivió 39 años.', {}, '$1662 - 1623 = 39$'],
        ], 'Para restar dos números cercanos, sube por los **redondos** y suma los saltos.'),
        simHaz('nr-op-vida', '¿Y cuántos años cumplió Pascal en **1642**, el año de la máquina? Sube hasta ese **año**.',
          { hasta: (c, v) => v.y === 1642, sol: { y: 1642 }, predice: { q: '¿Cuántos cumplió?', ops: ['19', '21', '39'], bien: 0, porque: '7 hasta 1630 y 12 más hasta 1642: 7 + 12 = 19.' } }, '$1642 - 1623 = 19$, sin pedir prestado.'),
        xpLazo('ari-operar-1', simHaz('nr-op-corrige', 'Para sumar 92, redondea: suma **100** y devuelve lo que **sobró**.',
          { hasta: (c, v) => v.c === 8, sol: { c: 8 }, predice: { q: '¿Cuánto es 138 + 92?', ops: ['246', '238', '230'], bien: 2, porque: 'Sumaste 100 en vez de 92: sobran 8, así que se devuelven. 238 − 8 = 230.' } }, 'Si sumaste **de más**, quita la diferencia.'))],
    ],
    aparece: simMira('nr-op-v2', 'La idea de Pascal **sigue girando** a tu alrededor.', {}, [
      ['El cuentakilómetros: de 19 999 pasa a 20 000 porque cada rueda empuja a la siguiente.', {}, '$19\\,999 + 1 = 20\\,000$'],
      ['El contador de la luz. Lo que gastaste es la lectura de hoy menos la del mes pasado.', { s: 1 }, '$8\\,417 - 8\\,290 = 127$'],
      ['En la tienda, muchos dan la devuelta subiendo: de 34 000 hasta 50 000.', { s: 2 }, '$1\\,000 + 5\\,000 + 10\\,000$'],
      ['Y en un despegue se resta de uno en uno, hasta cero.', { s: 3 }],
    ], 'Llevar, prestar y subir por redondos: **tres** herramientas para la misma cuenta.'),
    error: simHaz('nr-op-prueba', 'Error común: en 72 − 46 hacen «6 menos 2» porque así **sí se puede**, y les da 34. Mueve la parte verde hasta que **cuadre**.',
      { hasta: c => c.s === 72, sol: { b: 26 }, predice: { q: '¿Cuánto da 46 + 34?', ops: ['72', '80', '70'], bien: 1, porque: '80 no es 72. Voltear la columna cambia la cuenta: había que romper una barra.' } }, 'La resta correcta es $72 - 46 = 26$. Una **suma** te avisa si te equivocaste.'),
    problema: simHaz('nr-op-cofre', 'Étienne debe reunir **1 250** monedas y ya tiene 875. Sube desde 875 hasta completar el **cofre**.',
      { hasta: (c, v) => v.y === 1250, sol: { y: 1250 }, predice: { q: '¿Cuántas le faltan?', ops: ['375', '475', '425'], bien: 0, porque: '25 hasta 900, 100 hasta 1 000 y 250 más: 25 + 100 + 250 = 375.' } }, 'Comprueba con una suma: $875 + 375 = 1\\,250$.'),
    final: simMira('nr-op-taller', '¿Y la **máquina** de Blaise? Funcionó.', { p: 0, m: 1, g: 5 }, [
      ['Una pieza se iba levantando y, al pasar de 9 a 0, caía y empujaba a la vecina: llevaba sola.', { g: 7 }, '$9 + 1 = 10$'],
      ['Para restar había un problema: las ruedas solo giraban hacia un lado.', { g: 8 }],
      ['Pascal lo resolvió restando con sumas, un truco pariente del tuyo cuando subes por redondos.', { g: 10 }],
      ['Era cara y vendió pocas. Hoy quedan nueve, y Étienne pudo dormir un poco más.', { pa: 0.35, g: 11 }],
    ], 'Llevar parece un detalle, pero enseñárselo a una rueda fue uno de los primeros pasos hacia las **calculadoras**.'),
    cierre: 'Puesto por puesto: diez se llevan y, si no alcanza, uno se rompe.',
  });

  // ============================================================================================ ari-operar-3 · un millón y medio de pingüinos
  const ping = (x, y, s = 1, k = 'ping') => H.g(x, y, s, H.e(0, -9, 6, 9.5, 'negro') + H.e(0, -7.6, 3.9, 7, 'blanco') + H.c(0, -18, 4.6, 'negro') + H.c(1.6, -18.8, 1.2, 'blanco') + H.p('M4 -18.4 L8.4 -17 L4 -16 Z', 'oro') + H.p('M-6 -13 Q-10 -7 -7.4 -3 M6 -13 Q10 -7 7.4 -3', 'lin') + H.l(-4, 0.6, -1, 0.6, 'lio') + H.l(1, 0.6, 4, 0.6, 'lio'), 0, k);
  const dron = (x, y, s = 1) => H.g(x, y, s, H.l(-20, -4, 20, -4, 'lig') + H.r(-9, -8, 18, 9, 'gris', 4) + H.e(-20, -8, 11, 2, 'vidrio') + H.e(20, -8, 11, 2, 'vidrio') + H.c(0, 3, 3.4, 'negro'), 0, 'dron');
  // La historia. a: satélite; b: barco; d: dron; f: cuadrícula de fotos; m: la mancha.
  M['nr-op-isla'] = escena(184, { a: 1, m: 0, b: 0, d: 0, f: 0, x: 0 }, v => H.noche(184) + H.p('M0 118 H340 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua') + H.p('M0 132 Q30 126 60 132 T120 132 T180 132 T240 132 T300 132 T340 132', 'lib fino') + H.p('M112 150 Q118 104 168 92 Q204 66 246 90 Q306 104 318 150 Z', 'piedra') + H.p('M168 92 Q204 66 246 90 L232 102 L212 92 L194 104 Z', 'nieve')
    + H.f(v.m, H.p('M142 140 Q150 108 192 112 Q232 100 270 116 Q300 126 296 142 Q220 150 142 140 Z', 'rojo'), 'mancha')
    + H.f(v.a, H.g(60 + v.x * 120, 36, 1, H.r(-8, -7, 16, 14, 'oro', 2) + H.r(-34, -5, 22, 10, 'azul', 1) + H.r(12, -5, 22, 10, 'azul', 1) + H.p('M-4 8 L4 8 L10 24 H-10 Z', 'faro'), 0, 'satelite'), 'cielo') + H.f(v.b, H.barco(52 + v.b * 18, 158, 0.85), 'mar')
    + H.f(v.d, dron(150 + v.x * 130, 48, 1.1) + H.p(`M${R(150 + v.x * 130)} 54 l-22 50 h44 Z`, 'faro'), 'aire') + H.f(v.f, lista(12, i => H.r(148 + (i % 6) * 25, 104 + Math.floor(i / 6) * 20, 25, 20, 'nieve', 1) + H.l(148 + (i % 6) * 25, 104 + Math.floor(i / 6) * 20, 173 + (i % 6) * 25, 104 + Math.floor(i / 6) * 20, 'lib fino') + H.l(148 + (i % 6) * 25, 104 + Math.floor(i / 6) * 20, 148 + (i % 6) * 25, 124 + Math.floor(i / 6) * 20, 'lig fino') + ping(160 + (i % 6) * 25, 121 + Math.floor(i / 6) * 20, 0.62, `n${i}`)).join(''), 'fotos'));
  // Nidos en filas y columnas. r: 1 si la cuenta se escribe como suma.
  const NX = 30, NY = 14, NC = 28, NF = 24;
  M['nr-op-nidos'] = {
    alto: 180, v: { f: 1, c: 5, r: 0 },
    mandos: { f: { et: 'Filas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [16, NY + v.f * NF], de: (x, y) => (y - NY) / NF }, c: { et: 'Nidos en cada fila', min: 1, max: 10, paso: 1, cara: 'h', en: v => [NX + v.c * NC, 166], de: x => (x - NX) / NC } },
    calc: v => ({ t: R(v.f) * R(v.c) }),
    dib: v => H.r(0, 0, 340, 180, 'nieve', 14) + H.r(NX, NY, v.c * NC, v.f * NF, 'vidrio', 6) + lista(Math.ceil(v.f - 0.01), i => lista(Math.ceil(v.c - 0.01), j => H.f(Math.min(c01(v.f - i), c01(v.c - j)), H.e(NX + 14 + j * NC, NY + 21 + i * NF, 9, 2.6, 'gris') + ping(NX + 14 + j * NC, NY + 21 + i * NF, 0.8, 'q'), `p${i}-${j}`)).join('')).join(''),
    lee: (v, c) => (v.r ? `$${lista(R(v.f), () => R(v.c)).join(' + ')} = ${c.t}$` : `$${R(v.f)} \\cdot ${R(v.c)} = ${c.t}$`),
    dice: (v, c) => `${R(v.f)} ${R(v.f) === 1 ? 'fila' : 'filas'} de ${R(v.c)}: ${c.t} ${c.t === 1 ? 'nido' : 'nidos'}.`,
  };
  // Un rectángulo de nidos que se parte con un corte: f filas de n, cortadas en k.
  const PX = 28, PC = 18;
  M['nr-op-parte'] = {
    alto: 176, v: { f: 6, n: 14, k: 0, e: 0 },
    mandos: { k: { et: 'Dónde cortas', min: 0, max: 14, paso: 1, cara: 'h', en: v => [PX + v.k * PC, 148], de: x => (x - PX) / PC } },
    calc: v => ({ a: R(v.f) * R(v.k), b: R(v.f) * (v.n - R(v.k)) }),
    dib(v) {
      const h = Math.min(112, v.f * 16), rh = h / v.f, y = 26 + (112 - h) / 2, x = PX + v.k * PC, sep = 5 * c01(v.k) * c01(v.n - v.k);
      return H.r(0, 0, 340, 176, 'nieve', 14) + H.f(1 - 0.6 * c01(v.e - 1), H.r(PX - sep, y, v.k * PC, h, 'azul', 3), 'izq') + H.f(1 - 0.6 * c01(1 - Math.abs(v.e - 1)), H.r(x + sep, y, (v.n - v.k) * PC, h, 'oro', 3), 'der') + lista(R(v.f), i => lista(R(v.n), j => H.e(PX + 9 + j * PC + (j < v.k ? -sep : sep), y + rh / 2 + i * rh, 4.4, 5, 'negro') + H.e(PX + 9 + j * PC + (j < v.k ? -sep : sep), y + rh / 2 + 1 + i * rh, 2.4, 3.6, 'blanco')).join('')).join('')
        + (v.k > 0.9 ? tn(PX + v.k * PC / 2 - sep, y - 7, R(v.k), 'b') : '') + (v.n - v.k > 0.9 ? tn(x + (v.n - v.k) * PC / 2 + sep, y - 7, R(v.n - v.k), 'b') : '') + tn(14, y + h / 2 + 5, R(v.f), 'b');
    },
    lee: (v, c) => (c.a && c.b ? `$${R(v.f)} \\cdot ${R(v.k)} + ${R(v.f)} \\cdot ${R(v.n - v.k)} = ${c.a} + ${c.b}$` : `$${R(v.f)} \\cdot ${v.n}$`),
    dice: (v, c) => (!c.a || !c.b ? 'Todavía es un solo rectángulo. Arrastra para cortarlo.' : `Quedan dos pedazos: ${c.a} y ${c.b}. No se perdió ningún nido.`),
  };
  // Las fichas de un número se corren a la izquierda y los puestos vacíos se llenan de ceros.
  const CX = p => 296 - p * 50, CP = ['unos', 'dieces', 'cientos', 'miles', 'dieces', 'cientos'];
  M['nr-op-ceros'] = {
    alto: 150, v: { n: 36, z: 0 },
    mandos: { z: { et: 'Puestos que corres', min: 0, max: 3, paso: 1, cara: 'h', en: v => [CX(v.z), 122], de: x => (296 - x) / 50 } },
    calc: v => ({ t: v.n * 10 ** R(v.z) }),
    dib(v) {
      const d = [...String(v.n)].reverse();
      return liso(150) + lista(6, i => H.r(CX(i) - 21, 36, 42, 54, 'velo2', 6) + H.t(CX(i), 26, CP[i], 's hm')).join('') + lista(3, i => H.f(c01(v.z - i), H.r(CX(i) - 18, 40, 36, 46, 'hoja2', 5) + H.t(CX(i), 72, '0', 'B hl'), `z${i}`)).join('') + d.map((q, i) => H.r(CX(i + v.z) - 19, 39, 38, 48, 'oro', 5) + tn(CX(i + v.z), 72, q, 'B')).join('');
    },
    lee: (v, c) => `$${v.n} \\cdot ${mtx(10 ** R(v.z))} = ${mtx(c.t)}$`,
    dice: v => (R(v.z) === 0 ? 'Las cifras están en su lugar de siempre.' : `Cada cifra se corrió ${R(v.z)} ${R(v.z) === 1 ? 'puesto' : 'puestos'} y vale ${mil(10 ** R(v.z))} veces más.`),
  };
  // A × B en cuatro pedazos: dos cortes, uno por lado.
  const cuatro = (A, B, ka, kb) => {
    const x0 = 46, y0 = 28, w = 256, h = 108, X = n => x0 + n * w / A, Y = n => y0 + n * h / B;
    const pz = (a0, a1, b0, b1, cls) => { const W = X(a1) - X(a0), T = Y(b1) - Y(b0), q = a1 - a0 > A - 0.5 && b1 - b0 > B - 0.5 ? '?' : R(a1 - a0) * R(b1 - b0); return H.r(X(a0), Y(b0), W, T, cls, 2) + (W > 30 && T > 17 ? tn((X(a0) + X(a1)) / 2, (Y(b0) + Y(b1)) / 2 + 5, q, 'b') : ''); };
    return {
      alto: 176, v: { a: 0, b: 0, e: 0 },
      mandos: { a: { et: `Corte de ${A}`, min: 0, max: A, paso: 1, cara: 'h', en: v => [X(v.a), 154], de: x => (x - x0) * A / w }, b: { et: `Corte de ${B}`, min: 0, max: B, paso: 1, cara: 'v', en: v => [22, Y(v.b)], de: (x, y) => (y - y0) * B / h } },
      calc: v => ({ l: [[v.a, v.b], [A - v.a, v.b], [v.a, B - v.b], [A - v.a, B - v.b]].map(([p, q]) => R(p) * R(q)).filter(Boolean) }),
      dib: v => H.r(0, 0, 340, 176, 'nieve', 14) + H.f(1 - 0.65 * c01(v.e - 1), pz(0, v.a, 0, v.b, 'azul') + pz(v.a, A, v.b, B, 'barro'), 'rectos') + H.f(1 - 0.65 * c01(1 - Math.abs(v.e - 1)), pz(v.a, A, 0, v.b, 'lima') + pz(0, v.a, v.b, B, 'oro'), 'cruzados') + H.l(X(v.a), y0, X(v.a), y0 + h, 'lin') + H.l(x0, Y(v.b), x0 + w, Y(v.b), 'lin') + (v.a > 2 ? tn(X(v.a / 2), 20, R(v.a), 'b') : '') + (A - v.a > 2 ? tn(X((v.a + A) / 2), 20, R(A - v.a), 'b') : '') + (v.b > 1.5 ? tn(320, Y(v.b / 2) + 6, R(v.b), 'b') : '') + (B - v.b > 1.5 ? tn(320, Y((v.b + B) / 2) + 6, R(B - v.b), 'b') : ''),
      lee: (v, c) => (c.l.length < 2 ? `$${A} \\cdot ${B}$` : `$${c.l.join(' + ')}$`),
      dice: (v, c) => (R(v.a) === ka && R(v.b) === kb ? 'Cuatro pedazos con cuentas fáciles. Súmalos todos.' : c.l.length < 2 ? 'Un solo rectángulo grande. Corta por los dos lados.' : `Vas en ${c.l.length} pedazos. ¿Se multiplican fácil?`),
    };
  };
  M['nr-op-cuatro'] = cuatro(24, 13, 20, 10); M['nr-op-cuatro2'] = cuatro(35, 12, 30, 10); M['nr-op-mosaico'] = cuatro(28, 14, 20, 10);
  // Lo mismo en dos renglones. s: renglones escritos.
  const renglones = (a, b) => {
    const u = b % 10, d = b - u, fila = [a * u, a * d, a * b], de = [`${a} × ${u}`, `${a} × ${d}`, 'la suma'], dig = (n, y) => [...String(n)].reverse().map((q, i) => tn(176 - i * 26, y, q, 'B')).join('');
    return {
      alto: 184, v: { s: 0 },
      mandos: { s: { et: 'Renglones escritos', min: 0, max: 3, paso: 1, cara: 'v', en: v => [306, 70 + v.s * 30], de: (x, y) => (y - 70) / 30 } },
      calc: v => ({ s: R(v.s) }),
      dib: v => liso(184) + H.r(52, 8, 142, 168, 'papel', 6) + dig(a, 32) + dig(b, 65) + tn(80, 65, '×', 'B') + H.l(62, 74, 186, 74, 'lig') + fila.map((q, i) => H.f(c01(v.s - i), dig(q, 101 + i * 30 + (i === 2 ? 6 : 0)) + H.t(204, 98 + i * 30 + (i === 2 ? 4 : 0), de[i], 's ho', 'start'), `r${i}`)).join('') + H.f(c01(v.s - 2), H.l(62, 139, 186, 139, 'lig'), 'raya') + H.l(306, 70, 306, 160, 'li'),
      lee: v => [`$${a} \\cdot ${b}$`, `$${a} \\cdot ${u} = ${fila[0]}$`, `$${a} \\cdot ${d} = ${mtx(fila[1])}$`, `$${fila[0]} + ${mtx(fila[1])} = ${mtx(fila[2])}$`][Math.max(0, Math.min(3, R(v.s)))],
      dice: v => ['Baja la perilla para escribir cada renglón.', `Primero, las ${u} unidades de ${b}.`, `Después, las decenas: ${d}. Por eso termina en cero.`, 'Al final se suman los dos renglones.'][Math.max(0, Math.min(3, R(v.s)))],
    };
  };
  M['nr-op-renglon'] = renglones(24, 13); M['nr-op-renglon2'] = renglones(47, 26);
  // Tres factores: el último se corre de lugar.
  const orden = (a, b, k) => ({
    alto: 158, v: { p: 0, r: 0 },
    mandos: { p: { et: `Lugar del ${k}`, min: 0, max: 2, paso: 1, cara: 'h', en: v => [270 - v.p * 100, 124], de: x => (270 - x) / 100 } },
    calc: v => { const l = [a, b]; l.splice(2 - R(v.p), 0, k); return { l, q: l[0] * l[1], t: a * b * k }; },
    dib(v, K, c) {
      const xa = 70 + 100 * c01(v.p - 1), xb = 170 + 100 * c01(v.p), q = (x, y, n, cls) => H.r(x - 34, y, 68, 52, cls, 8) + tn(x, y + 36, n, 'B');
      return liso(158) + [120, 220].map(x => H.t(x, 66, '×', 'b ho')).join('') + q(xa, 34, a, 'papel') + q(xb, 34, b, 'papel') + q(270 - v.p * 100, 34 - 8 * Math.sin(Math.PI * (v.p % 1)), k, 'lima') + H.p('M38 28 V22 H202 V28', 'lio') + H.t(120, 16, `primero: ${mil(c.q)}`, 'ho') + H.f(v.r, H.p('M212 28 V22 H302 V28', 'lil') + H.t(262, 16, `todo: ${mil(c.t)}`, 'b hl'), 'todo');
    },
    lee: (v, c) => `$${c.l[0]} \\cdot ${c.l[1]} \\cdot ${c.l[2]} = ${mtx(c.q)} \\cdot ${c.l[2]}$`,
    dice: (v, c) => (c.q % 10 === 0 ? `La primera cuenta da ${mil(c.q)}, un número redondo. Lo demás es fácil.` : `La primera cuenta da ${mil(c.q)}. Se puede, pero hay un camino mejor.`),
  });
  M['nr-op-orden'] = orden(5, 18, 20); M['nr-op-orden2'] = orden(5, 13, 2);
  // Error: del segundo pedazo solo se contó una fila.
  M['nr-op-olvido'] = {
    alto: 176, v: { h: 1 },
    mandos: { h: { et: 'Filas del segundo pedazo', min: 1, max: 7, paso: 1, cara: 'v', en: v => [312, 34 + v.h * 16], de: (x, y) => (y - 34) / 16 } },
    calc: v => ({ b: R(v.h) * 5 }),
    dib: v => H.r(0, 0, 340, 176, 'nieve', 14) + H.r(26, 34, 180, 112, 'azul', 3) + H.r(206, 34, 90, v.h * 16, 'oro', 3) + H.p('M206 34 H296 V146 H206 Z', 'lin') + lista(7, i => lista(15, j => H.f(j < 10 ? 1 : 0.25 + 0.75 * c01(v.h - i), H.e(35 + j * 18, 42 + i * 16, 4.4, 5, 'negro') + H.e(35 + j * 18, 43 + i * 16, 2.4, 3.6, 'blanco'), `n${i}-${j}`)).join('')).join('') + tn(116, 26, '10', 'b') + tn(251, 26, '5', 'b') + tn(13, 95, '7', 'b') + tn(116, 166, '70', 'b') + tn(251, 166, R(v.h) * 5, 'b'),
    lee: (v, c) => `$70 + ${c.b} = ${70 + c.b}$`,
    dice: v => (R(v.h) < 7 ? `Del pedazo de la derecha llevas ${R(v.h)} ${R(v.h) === 1 ? 'fila' : 'filas'} de 7. Quedan nidos sin contar.` : 'Las siete filas tienen sus 10 y también sus 5.'),
  };
  M['nr-op-v3'] = hisVueltas([
    () => H.r(62, 36, 216, 120, 'papel', 12) + lista(30, i => H.e(83 + (i % 6) * 35, 50 + Math.floor(i / 6) * 23, 11, 9, 'gris') + H.e(83 + (i % 6) * 35, 48 + Math.floor(i / 6) * 23, 8, 8.4, 'barro')).join('') + H.t(170, 24, '5 filas de 6', 'ho'),
    () => H.r(38, 18, 264, 132, 'negro', 8) + lista(8, i => H.r(48 + i * 31, 28, 27, 112, ['rojo', 'oro', 'verde', 'azul', 'lima', 'barro', 'agua2', 'rojo2'][i], 2)).join('') + lista(3, i => H.l(48, 56 + i * 28, 292, 56 + i * 28, 'lin fino')).join('') + H.r(150, 150, 40, 12, 'gris2') + H.t(170, 176, '1 920 columnas y 1 080 filas de puntos', 's ho'),
    () => H.p('M0 180 V70 Q90 40 170 66 T340 52 V180 Z', 'hoja2') + lista(5, i => lista(9, j => H.c(30 + j * 35, 84 + i * 20, 8, 'hoja') + H.c(27 + j * 35, 82 + i * 20, 1.8, 'rojo') + H.c(33 + j * 35, 87 + i * 20, 1.8, 'rojo')).join('')).join('') + H.t(170, 30, 'surcos de café', 'ho'),
    () => H.suelo(20, 180, 'tierra2') + lista(40, i => H.c(48 + (i % 10) * 27 + ((i * 7) % 5) * 2, 52 + Math.floor(i / 10) * 32 + ((i * 11) % 7), 6, ['tela1', 'tela2', 'tela3', 'oro'][i % 4]) + H.c(48 + (i % 10) * 27 + ((i * 7) % 5) * 2, 50 + Math.floor(i / 10) * 32 + ((i * 11) % 7), 3.6, ['piel1', 'piel2'][i % 2])).join('') + [94, 148, 202, 256].map(x => H.l(x + 2, 38, x + 2, 168, 'lio fino pun')).join('') + H.l(34, 102, 310, 102, 'lio fino pun'),
  ]);

  xpNarra('ari-operar-3', {
    historia: simMira('nr-op-isla', 'Esta es la historia de una mancha en el hielo que resultó estar **viva**.', {}, [
      ['2014. Un programa revisa fotos de satélite de la Antártida y se detiene en unas rocas: las islas Peligro.', { x: 1 }],
      ['Hay manchas de guano: popó de pingüino. Para verse desde el espacio tiene que ser muchísimo.', { m: 0.75 }],
      ['En diciembre de 2015 llega un barco. Lo que ven no se puede contar con el dedo.', { a: 0, b: 1, x: 0 }],
      ['Sueltan un dron que vuela en filas y toma una foto por segundo.', { d: 1, f: 1, m: 0, x: 1 }],
      ['¿Cómo se cuentan tantos nidos sin contarlos uno por uno?', { x: 0.3 }],
    ], 'Para contar mucho hay que contar por **grupos**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-op-nidos', 'En la foto, cada fila tiene **5** nidos. Baja la perilla y **suma** filas hasta tener **20**.',
      { v: { r: 1 }, mueve: ['f'], hasta: c => c.t === 20, sol: { f: 4 }, predice: { q: '¿Cuántas filas harán falta?', ops: ['15', '5', '4'], bien: 2, porque: '5 + 5 + 5 + 5 = 20: el mismo 5, sumado cuatro veces.' } }, 'Sumar siempre lo mismo pide un **atajo**.')),
    ideas: [
      ['Filas por columnas', ['op-rectangulo', 'op-misma-cantidad'],
        simMira('nr-op-nidos', 'El atajo se llama **multiplicar**: contar grupos iguales.', { f: 1, c: 6 }, [
          ['Una fila tiene seis nidos.', {}, '$1 \\cdot 6 = 6$'],
          ['Tres filas iguales son tres veces seis.', { f: 3 }, '$6 + 6 + 6 = 18$'],
          ['Se escribe con un punto o con una equis. Los que se multiplican son los factores.', {}, '$3 \\cdot 6 = 3 \\times 6 = 18$'],
          ['Si giras la foto quedan seis filas de tres. Los nidos son los mismos.', { f: 6, c: 3 }, '$6 \\cdot 3 = 18$'],
        ], 'Filas por columnas da el total, y el **orden** de los factores no lo cambia.'),
        simHaz('nr-op-nidos', 'Encierra **5 filas** de **7** nidos con las dos perillas.',
          { v: { f: 2, c: 2 }, hasta: (c, v) => v.f === 5 && v.c === 7, sol: { f: 5, c: 7 }, predice: { q: '¿Cuántos nidos son?', ops: ['12', '35', '57'], bien: 1, porque: 'Son cinco veces siete. 12 sale de sumar 5 + 7: solo cuenta dos orillas.' } }, 'Multiplicar cuenta **todo** el rectángulo, no solo sus bordes.')],
      ['Partir lo difícil', ['op-parte-rectangulo'],
        simMira('nr-op-parte', '¿Y si no te sabes la cuenta? **Corta** la foto en dos pedazos fáciles.', { f: 8, n: 13 }, [
          ['Ocho filas de trece nidos. Esa no está en las tablas.', {}, '$8 \\cdot 13$'],
          ['Corta en diez. A la izquierda quedan ocho filas de diez: ochenta.', { k: 10, e: 1 }, '$8 \\cdot 10 = 80$'],
          ['A la derecha quedan ocho filas de tres: veinticuatro.', { e: 2 }, '$8 \\cdot 3 = 24$'],
          ['Junta los pedazos: ciento cuatro. Al cortar no se perdió ningún nido.', { e: 0 }, '$8 \\cdot 13 = 80 + 24 = 104$'],
        ], 'Parte, multiplica **cada pedazo** y suma.'),
        simHaz('nr-op-parte', 'Son 6 filas de 14. Corta donde quede un pedazo de **diez** columnas a la izquierda.',
          { hasta: (c, v) => v.k === 10, sol: { k: 10 }, predice: { q: '¿Cuánto es 6 × 14?', ops: ['84', '64', '74'], bien: 0, porque: '6 × 10 = 60 y 6 × 4 = 24. Juntos son 84: el 6 multiplica a los dos.' } }, '$6 \\cdot 14 = 60 + 24$. El 10 sirve porque su cuenta es **inmediata**.')],
      ['Por diez, por cien', ['op-corre-lugares'],
        simMira('nr-op-ceros', 'El dron toma muchas fotos parecidas. Con 10, 100 o 1 000 basta **correr** las cifras.', { n: 25 }, [
          ['En una foto hay unos 25 nidos.', {}, '$25$'],
          ['En diez fotos, cada unidad se vuelve decena y cada decena, centena.', { z: 1 }, '$25 \\cdot 10 = 250$'],
          ['En cien fotos se corren dos puestos.', { z: 2 }, '$25 \\cdot 100 = 2\\,500$'],
          ['¿Y por 30? Es por tres y después por diez.', { z: 1 }, '$25 \\cdot 30 = 75 \\cdot 10 = 750$'],
        ], 'Por 10, 100 o 1 000, las cifras **se corren**.'),
        xpLazo('ari-operar-1', simHaz('nr-op-ceros', 'Cada cifra vale según su puesto. Hay **36** nidos por foto y **100** fotos: corre las fichas.',
          { hasta: (c, v) => v.z === 2, sol: { z: 2 }, predice: { q: '¿Cuántos nidos son?', ops: ['360', '36 000', '3 600'], bien: 2, porque: '100 tiene dos ceros: el 3 pasa a valer 3 000 y el 6, 600.' } }, 'Un puesto a la izquierda es **diez** veces más.'))],
      ['Dos cifras por dos cifras', ['op-cuadros-cuatro', 'op-columna-producto'],
        simMira('nr-op-cuatro', 'Una franja de la isla: **24 por 13** nidos. Se corta por los dos lados.', {}, [
          ['Corta el 24 en 20 y 4.', { a: 20 }, '$24 = 20 + 4$'],
          ['Corta el 13 en 10 y 3. Salen cuatro pedazos.', { b: 10 }, '$13 = 10 + 3$'],
          ['Veinte por diez, 200. Y cuatro por tres, 12.', { e: 1 }, '$200 + 12$'],
          ['Los dos cruzados también cuentan: 40 y 60.', { e: 2 }, '$40 + 60$'],
          ['Todos juntos: trescientos doce nidos.', { e: 0 }, '$24 \\cdot 13 = 312$'],
        ], 'Dos cifras por dos cifras son **cuatro** pedazos. Si falta uno, faltan nidos.'),
        simHaz('nr-op-cuatro2', 'Ahora **35 por 12**. Corta el 35 en 30 y 5, y el 12 en 10 y 2.',
          { hasta: (c, v) => v.a === 30 && v.b === 10, sol: { a: 30, b: 10 }, predice: { q: '¿Cuánto es 35 × 12?', ops: ['310', '420', '360'], bien: 1, porque: '300 + 50 + 60 + 10 = 420. Con 310 solo contaste dos de los cuatro.' } }, '30 por 10 y 5 por 2 **no bastan**: faltan los pedazos cruzados.'),
        simMira('nr-op-renglon', 'En el cuaderno, los cuatro pedazos caben en **dos renglones**.', {}, [
          ['Escribe 24 por 13, un número debajo del otro.', {}],
          ['Primer renglón: 24 por las tres unidades.', { s: 1 }, '$24 \\cdot 3 = 72$'],
          ['Segundo: 24 por la decena, que vale diez. Por eso termina en cero.', { s: 2 }, '$24 \\cdot 10 = 240$'],
          ['Se suman, y sale lo mismo que en la foto.', { s: 3 }, '$72 + 240 = 312$'],
        ], 'El renglón de las decenas **termina en 0**.'),
        simHaz('nr-op-renglon2', 'Haz **47 por 26** bajando la perilla, renglón por renglón, hasta la **suma**.',
          { hasta: (c, v) => v.s === 3, sol: { s: 3 }, predice: { q: 'El segundo renglón es 47 × 20. ¿Cuánto da?', ops: ['94', '940', '490'], bien: 1, porque: '47 × 2 = 94 y por diez, 940. El 2 de 26 no vale 2: vale 20.' } }, '$47 \\cdot 26 = 282 + 940 = 1\\,222$.')],
      ['Cambiar el orden', ['op-pareja-facil'],
        simMira('nr-op-orden', 'Cinco islas, 18 fotos en cada una, **20 nidos** por foto. ¿Por dónde empiezo?', {}, [
          ['En orden: cinco por dieciocho, noventa. Después, por veinte.', {}, '$90 \\cdot 20$'],
          ['Pero los factores se pueden cambiar de lugar. Acerca el 20 al 5.', { p: 1 }, '$5 \\cdot 20 = 100$'],
          ['Cien por dieciocho se hace de memoria.', { r: 1 }, '$100 \\cdot 18 = 1\\,800$'],
          ['Busca parejas que den 10, 100 o 1 000: dos y cinco, cuatro y veinticinco, dos y cincuenta.', {}, '$4 \\cdot 25 = 100$'],
        ], 'Primero, la pareja que da **redondo**.'),
        simHaz('nr-op-orden2', 'Para $5 \\cdot 13 \\cdot 2$, corre el **2** hasta que quede **al lado del 5**.',
          { hasta: (c, v) => v.p >= 1, sol: { p: 1 }, predice: { q: '¿Cuánto da todo?', ops: ['130', '65', '20'], bien: 0, porque: '5 × 2 = 10 y 10 × 13 = 130. Cambiar el orden no cambia el resultado.' } }, '$5 \\cdot 2 \\cdot 13 = 10 \\cdot 13$: una cuenta fea se volvió **inmediata**.')],
    ],
    aparece: simMira('nr-op-v3', 'Donde hay filas iguales, hay una **multiplicación** escondida.', {}, [
      ['En una cubeta de huevos: cinco filas de seis.', {}, '$5 \\cdot 6 = 30$'],
      ['En una pantalla: más de dos millones de puntos de luz, sin contarlos.', { s: 1 }, '$1\\,920 \\cdot 1\\,080 = 2\\,073\\,600$'],
      ['En una finca: surcos por matas en cada surco.', { s: 2 }, '$5 \\cdot 9 = 45$'],
      ['Y en una plaza llena: se cuenta un cuadro y se multiplica por los cuadros.', { s: 3 }],
    ], 'Contar **un grupo** y multiplicar: así se cuentan multitudes.'),
    error: simHaz('nr-op-olvido', 'Error común: en 7 por 15 hacen 7 por 10 y suman **5**. Baja la perilla hasta contar **todas las filas**.',
      { hasta: (c, v) => v.h === 7, sol: { h: 7 }, predice: { q: '¿Cuánto es 7 × 15?', ops: ['75', '77', '105'], bien: 2, porque: 'Con 75 solo una fila tiene sus 5. Son siete filas: 70 + 35 = 105.' } }, 'El factor de afuera multiplica a **los dos** pedazos.'),
    problema: xpLazo('ari-operar-1', simHaz('nr-op-mosaico', 'Pegaron fotos y salió un mosaico de **28 por 14** nidos. Córtalo en **20 y 8** y en **10 y 4**.',
      { hasta: (c, v) => v.a === 20 && v.b === 10, sol: { a: 20, b: 10 }, predice: { q: '¿Cuántos nidos hay?', ops: ['392', '232', '112'], bien: 0, porque: '200 + 80 + 80 + 32 = 392. Con 232 faltan los dos pedazos de 80.' } }, 'Redondea para revisar: 30 por 14 son 420, y 392 queda **cerca**.')),
    final: simMira('nr-op-isla', '¿Y cuántos **pingüinos** eran? El conteo tardó más que el viaje.', { a: 0, b: 1, d: 1, f: 1, m: 0 }, [
      ['Una computadora buscó nidos foto por foto. Varias personas contaron otras para revisarla.', { x: 1 }],
      ['El total: 751 527 nidos.', { x: 0.5 }, '$751\\,527$'],
      ['Cada nido es de una pareja. Dos por cada uno: más de un millón y medio de pingüinos.', { x: 0.2 }, '$2 \\cdot 751\\,527 = 1\\,503\\,054$'],
      ['En esas pocas islas hay más pingüinos adelia que en todo el resto de la península Antártica.', { x: 0 }],
    ], 'Nadie los contó uno por uno: contaron **grupos** y multiplicaron.'),
    cierre: 'Multiplicar es contar grupos iguales. Si es difícil, se parte en pedazos fáciles y se suman todos.',
  });

  // ============================================================================================ ari-operar-4 · los diez días que no existieron
  // La historia. h: cae la hoja del 4 y queda la del 15; d: los diez días sueltos; p: el papa; t: la vela de Teresa; z: 400 años después.
  const hojaCal = (x, y, mes, n, dia, k) => H.g(x, y, 1, H.r(-46, -46, 92, 98, 'papel', 6) + H.r(-46, -46, 92, 24, 'rojo2', 6) + H.t(0, -29, mes, 's') + tn(0, 18, n, 'B') + tn(0, 40, dia, 'b'), 0, k);
  M['nr-op-calendario'] = escena(186, { h: 0, d: 0, p: 0, t: 0, z: 0, s: 0 }, v => H.noche(186) + H.suelo(156, 186, 'barro2') + H.r(22, 26, 62, 74, 'agua2', 30) + H.c(53, 78 - v.s * 26, 12, 'oro') + H.l(53, 26, 53, 100, 'lig') + H.l(22, 64, 84, 64, 'lig')
    + H.f(c01(v.h * 2), hojaCal(170, 70, v.z > 0.5 ? 'octubre 1982' : 'octubre 1582', '15', 'viernes', 'quince'), 'nueva') + H.f(1 - v.h, H.g(170 + v.h * 10, 70 + v.h * 60, 1, hojaCal(0, 0, 'octubre 1582', '4', 'jueves', 'cuatro'), v.h * 14, 'cae'), 'vieja')
    + H.f(v.d, lista(10, i => H.g(104 + (i % 5) * 32, 142 + Math.floor(i / 5) * 24 - (1 - v.d) * 12, 1, H.r(-11, -10, 22, 20, 'papel', 3) + tn(0, 5, 5 + i, 's'), ((i * 37) % 24) - 12, `d${i}`)).join(''), 'sueltos')
    + H.f(v.p, gente('papa', 268, 172, 1.15, { tela: 2, pelo: 'barba', mano: [-26, -46] }) + H.p('M258 94 Q268 72 278 94 Z', 'oro'), 'gregorio') + H.f(v.t, H.r(300, 92, 8, 30, 'papel', 2) + H.p(`M304 90 Q${298 + v.t * 2} 82 304 70 Q310 82 304 90 Z`, 'fuego') + H.r(290, 122, 28, 5, 'tierra2', 2), 'vela'));
  // Un calendario de filas de siete. n: días; w: semanas cerradas.
  M['nr-op-semanas'] = {
    alto: 186, v: { n: 31, w: 0 },
    mandos: { w: { et: 'Semanas completas', min: 0, max: 5, paso: 1, cara: 'v', en: v => [40, 38 + v.w * 26], de: (x, y) => (y - 38) / 26, limita: v => 7 * v.w <= v.n } },
    calc: v => ({ r: R(v.n) - 7 * R(v.w) }),
    dib: v => liso(186) + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((q, i) => H.t(82 + i * 30, 24, q, 's hm')).join('') + lista(Math.ceil(v.n - 0.01), i => { const f = Math.floor(i / 7), c = c01(v.w - f), x = 69 + (i % 7) * 30, y = 34 + f * 26; return H.f(c01(v.n - i), H.r(x, y, 26, 22, 'papel', 4) + H.f(c, H.r(x, y, 26, 22, 'lima', 4), 'c') + tn(x + 13, y + 16, i + 1, 's'), `q${i}`); }).join('') + lista(5, i => H.f(c01(v.w - i), H.t(304, 50 + i * 26, '7', 'b hl'), `s${i}`)).join(''),
    lee: (v, c) => (c.r ? `$${R(v.n)} = 7 \\cdot ${R(v.w)} + ${c.r}$` : `$${R(v.n)} = 7 \\cdot ${R(v.w)}$`),
    dice: (v, c) => (c.r >= 7 ? `Quedan ${c.r} días sueltos: alcanza para otra semana.` : c.r ? `Sobran ${c.r} días: ya no alcanza para otra semana.` : 'No sobra ni un día.'),
  };
  // Repartir por rondas: n panes en k mesas, r rondas.
  M['nr-op-panes'] = {
    alto: 184, v: { n: 23, k: 5, r: 0 },
    mandos: { r: { et: 'Panes por mesa', min: 0, max: 6, paso: 1, cara: 'v', en: v => [318, 32 + v.r * 20], de: (x, y) => (y - 32) / 20, limita: v => v.r * v.k <= v.n } },
    calc: v => ({ s: R(v.n) - R(v.r) * R(v.k) }),
    dib(v) {
      const k = R(v.k), X = m => 14 + (m + 0.5) * 284 / k;
      return H.noche(184) + H.suelo(150, 184, 'tierra') + lista(k, m => H.r(X(m) - 20, 142, 40, 7, 'barro2', 2) + H.r(X(m) - 16, 149, 4, 20, 'barro2', 1) + H.r(X(m) + 12, 149, 4, 20, 'barro2', 1)).join('')
        + lista(R(v.n), j => { const t = Math.floor(j / k), f = c01(v.r - t), x0 = 34 + (j % 13) * 20, y0 = 26 + Math.floor(j / 13) * 18, x1 = X(j % k), y1 = 135 - t * 12; return H.g(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 1, H.e(0, 0, 8.4, 5.6, 'barro') + H.p('M-4 -1.6 L-1.6 1.6 M0 -2.2 L2.4 1', 'lin fino'), 0, `pan${j}`); }).join('');
    },
    lee: (v, c) => `$${R(v.n)} = ${R(v.k)} \\cdot ${R(v.r)} + ${c.s}$`,
    dice: (v, c) => (c.s >= R(v.k) ? `Quedan ${c.s} panes: alcanza para otra ronda.` : c.s ? `Quedan ${c.s}: no alcanza para una ronda más.` : 'Se repartieron todos.'),
  };
  // Bloques de k y un sobrante: juntos forman el número repartido.
  const QU = 5.2, Q0 = 26;
  M['nr-op-cuadra'] = {
    alto: 158, v: { k: 8, q: 1, r: 0 },
    mandos: { q: { et: 'Grupos', min: 0, max: 6, paso: 1, cara: 'h', en: v => [Q0 + v.q * v.k * QU, 116], de: (x, y, v) => (x - Q0) / QU / v.k }, r: { et: 'Lo que sobra', min: 0, max: 7, paso: 1, cara: 'h', en: v => [Q0 + (v.q * v.k + v.r) * QU, 32], de: (x, y, v) => (x - Q0) / QU - v.q * v.k } },
    calc: v => ({ t: R(v.q) * R(v.k) + R(v.r) }),
    dib: (v, K, c) => liso(158) + lista(6, i => H.f(c01(v.q - i), H.r(Q0 + i * v.k * QU, 54, Math.max(0, v.k * QU - 2), 40, 'azul', 5) + (v.k > 3 ? tn(Q0 + (i + 0.5) * v.k * QU, 80, R(v.k), 'b') : ''), `b${i}`)).join('') + H.r(Q0 + v.q * v.k * QU, 54, v.r * QU, 40, 'lima', 4) + (v.r > 1.5 ? tn(Q0 + (v.q * v.k + v.r / 2) * QU, 80, R(v.r), 'b') : '') + H.f(c01(1 - v.k / 3), lista(5, i => H.r(40 + i * 54, 54, 44, 40, 'velo2', 5) + H.t(62 + i * 54, 80, '0', 'b hm')).join(''), 'ceros') + H.t(170, 146, `en total: ${c.t}`, 'ho'),
    lee: (v, c) => `$${R(v.k)} \\cdot ${R(v.q)} + ${R(v.r)} = ${c.t}$`,
    dice: v => `${R(v.q)} ${R(v.q) === 1 ? 'grupo' : 'grupos'} de ${R(v.k)} y ${R(v.r)} que ${R(v.r) === 1 ? 'sobra' : 'sobran'}.`,
  };
  // División en el papel. s: medios pasos (multiplicar y restar, y luego bajar la cifra que sigue).
  const larga = (N, k) => {
    const D = [...String(N)].map(Number), pasos = []; let p = 0, c = 0;
    while (p < k) p = p * 10 + D[c++];
    for (c -= 1; ; ) { const q = Math.floor(p / k); pasos.push({ c, p, q, m: q * k, r: p - q * k }); if (++c >= D.length) break; p = pasos[pasos.length - 1].r * 10 + D[c]; }
    const n = pasos.length, X = i => 76 + i * 26, pon = (num, col, y, cls) => [...String(num)].reverse().map((q, i) => tn(X(col - i), y, q, cls)).join('');
    return {
      alto: 184, v: { s: 0 },
      mandos: { s: { et: 'Pasos de la división', min: 0, max: 2 * n, paso: 1, cara: 'v', en: v => [316, 28 + v.s * 21], de: (x, y) => (y - 28) / 21 } },
      calc: v => ({ j: Math.max(0, Math.ceil(R(v.s) / 2) - 1), s: R(v.s) }),
      dib: v => liso(184) + H.r(34, 6, 252, 172, 'papel', 6) + D.map((q, i) => tn(X(i), 34, q, 'b')).join('') + tn(212, 34, k, 'b') + H.l(192, 14, 192, 46, 'lig') + H.l(192, 46, 268, 46, 'lig')
        + pasos.map((q, j) => H.f(c01(v.s - 2 * j), tn(212 + j * 24, 72, q.q, 'B') + pon(q.m, q.c, 55 + j * 42, 'b') + tn(X(q.c - String(q.m).length) + 4, 55 + j * 42, '−', 'b') + H.l(X(q.c) - 34, 60 + j * 42, X(q.c) + 12, 60 + j * 42, 'lig fino'), `p${j}`) + H.f(c01(v.s - 2 * j - 1), pon(q.r, q.c, 76 + j * 42, 'b') + (j < n - 1 ? H.r(X(q.c + 1) - 10, 62 + j * 42, 20, 18, 'oro', 4) + tn(X(q.c + 1), 76 + j * 42, D[q.c + 1], 'b') : ''), `r${j}`)).join(''),
      lee: (v, c) => (!c.s ? `$${N} \\div ${k}$` : c.s < 2 * n ? `$${pasos[c.j].p} = ${k} \\cdot ${pasos[c.j].q} + ${pasos[c.j].r}$` : `$${N} = ${k} \\cdot ${Math.floor(N / k)} + ${N % k}$`),
      dice: (v, c) => (!c.s ? 'Baja la perilla para dar cada paso.' : c.s % 2 ? `En ${pasos[c.j].p} cabe ${pasos[c.j].q} ${pasos[c.j].q === 1 ? 'vez' : 'veces'}: escribe ${pasos[c.j].q} en el cociente.` : c.s < 2 * n ? `Sobra ${pasos[c.j].r}. Baja la cifra que sigue.` : `Terminaste. Sobra ${N % k}.`),
    };
  };
  M['nr-op-larga'] = larga(365, 7); M['nr-op-larga2'] = larga(854, 7); M['nr-op-larga3'] = larga(618, 6);
  // Barcas de k puestos que recogen a n personas.
  M['nr-op-barcas'] = {
    alto: 184, v: { n: 38, k: 8, b: 0 },
    mandos: { b: { et: 'Barcas', min: 0, max: 6, paso: 1, cara: 'h', en: v => [14 + v.b * 52, 168], de: x => (x - 14) / 52 } },
    calc: v => ({ q: Math.max(0, R(v.n) - R(v.b) * R(v.k)) }),
    dib(v) {
      const k = R(v.k);
      return H.noche(184) + H.p('M0 88 H340 V96 H0 Z', 'verde') + H.p('M0 96 H340 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua') + lista(R(v.n), i => { const B = Math.floor(i / k), f = c01(v.b - B), x0 = 26 + (i % 13) * 24, y0 = 24 + Math.floor(i / 13) * 19, s = i % k, x1 = 24 + B * 52 + (s % 3) * 12, y1 = 137 - Math.floor(s / 3) * 12; return H.g(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 1, H.c(0, 0, 5.6, ['piel1', 'piel2', 'piel3'][i % 3]) + H.p('M-5.6 -1 Q0 -9 5.6 -1 Z', ['tela1', 'tela2', 'oro'][i % 3]), 0, `g${i}`); }).join('') + lista(6, i => H.f(c01(v.b - i), H.p(`M${12 + i * 52} 140 H${60 + i * 52} L${53 + i * 52} 154 H${19 + i * 52} Z`, 'barro2'), `h${i}`)).join('');
    },
    lee: (v, c) => `$${R(v.k)} \\cdot ${R(v.b)} = ${R(v.k) * R(v.b)}$`,
    dice: (v, c) => (c.q ? `Todavía esperan ${c.q} en la orilla.` : 'No quedó nadie en la orilla.'),
  };
  // La rueda de la semana: solo se mueve con lo que sobra.
  const DIAS = ['jueves', 'viernes', 'sábado', 'domingo', 'lunes', 'martes', 'miércoles'], DA = i => (i / 7) * 2 * Math.PI;
  M['nr-op-rueda'] = {
    alto: 190, v: { n: 0 },
    mandos: { n: { et: 'Días que sobran', min: 0, max: 6, paso: 1, cara: 'xy', en: v => [170 + 38 * Math.sin(DA(v.n)), 96 - 38 * Math.cos(DA(v.n))], de: (x, y) => { const t = Math.atan2(x - 170, 96 - y) / (2 * Math.PI) * 7; return t < -0.5 ? t + 7 : t; } } },
    calc: v => ({ d: DIAS[R(v.n) % 7] }),
    dib: v => liso(190) + H.c(170, 96, 56, 'velo2') + H.l(170, 96, 170 + 38 * Math.sin(DA(v.n)), 96 - 38 * Math.cos(DA(v.n)), 'lio grueso') + H.c(170, 96, 5, 'oro') + DIAS.map((d, i) => { const x = 170 + 92 * Math.sin(DA(i)), y = 96 - 78 * Math.cos(DA(i)), f = c01(1 - Math.abs(v.n - i)); return H.r(x - 36, y - 11, 72, 22, 'vidrio', 11) + H.f(f, H.r(x - 36, y - 11, 72, 22, 'oro', 11), `o${i}`) + tn(x, y + 5, d, 's'); }).join(''),
    lee: v => `$100 = 7 \\cdot 14 + 2$`,
    dice: (v, c) => (R(v.n) ? `${R(v.n)} ${R(v.n) === 1 ? 'día' : 'días'} después del jueves: ${c.d}.` : 'Empiezas en jueves. Cada 7 días vuelves al mismo lugar.'),
  };
  M['nr-op-v4'] = hisVueltas([
    () => H.reloj(100, 90, 1.5, 2, 15) + H.r(186, 62, 126, 56, 'negro', 8) + H.t(249, 98, '2 h 15 min', 'b hl'),
    () => H.suelo(120, 180, 'tierra2') + lista(5, i => H.g(48 + i * 62, 104, 1, H.p('M-10 4 L-17 16 M0 5 L0 17 M10 4 L17 16 M-10 -2 L-17 -13 M0 -3 L0 -14 M10 -2 L17 -13', 'lio') + H.e(-13, 0, 8, 6, 'rojo2') + H.e(0, 0, 6, 5, 'rojo2') + H.c(12, 0, 5.4, 'rojo2') + H.p('M15 -4 Q20 -12 24 -10', 'lio fino'), 0, `h${i}`)).join('') + H.t(170, 40, '30 patas', 'b ho'),
    () => H.suelo(130, 180, 'hoja') + lista(4, i => lista(5, j => H.c(26 + i * 78 + (j % 3) * 18, 88 + Math.floor(j / 3) * 24, 7, ['azul', 'rojo', 'oro', 'verde'][i]) + H.c(26 + i * 78 + (j % 3) * 18, 78 + Math.floor(j / 3) * 24, 5, 'piel2')).join('')).join('') + lista(3, j => H.c(150 + j * 20, 162, 6, 'gris') + H.c(150 + j * 20, 153, 4.6, 'piel1')).join('') + H.t(170, 40, '23 personas, equipos de 5', 'ho'),
    () => H.suelo(150, 180, 'tierra2') + lista(4, i => gente(`am${i}`, 52 + i * 78, 166, 1, { tela: (i % 3) + 1, piel: (i % 2) + 1, pelo: ['corto', 'largo', 'corto', 'gorro'][i], mano: [0, -40] })).join('') + H.r(20, 128, 300, 12, 'barro2', 4) + H.r(34, 140, 8, 36, 'barro2') + H.r(298, 140, 8, 36, 'barro2') + lista(4, i => H.e(52 + i * 78, 126, 17, 4, 'papel') + H.e(52 + i * 78, 123, 9, 4, 'oro')).join('') + H.r(126, 22, 88, 34, 'papel', 4) + tn(170, 44, '$ 84 000', 'b'),
  ]);

  xpNarra('ari-operar-4', {
    historia: simMira('nr-op-calendario', 'Esta es la historia de una noche en la que se perdieron **diez días**.', {}, [
      ['Roma, 1582. El calendario y el sol no cuadran: la primavera llega diez días antes de su fecha.', { p: 1, s: 1 }],
      ['El papa Gregorio XIII ordena saltarse diez días de un golpe.', { d: 1 }],
      ['El jueves 4 de octubre la gente se acuesta. Al despertar es viernes 15.', { h: 1, s: 0 }],
      ['Esa noche murió Teresa de Ávila, en España. La enterraron al día siguiente: el 15.', { t: 1, p: 0 }],
      ['Saltaron los números, pero ¿por qué no saltó el viernes?', { s: 1 }],
    ], 'La semana lleva su propia cuenta: va de **siete en siete**.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-op-semanas', 'Cada fila es una semana de **7** días. Baja la perilla hasta cerrar **4 semanas**.',
      { v: { n: 35 }, hasta: (c, v) => v.w === 4, sol: { w: 4 }, predice: { q: '¿Cuántos días tienen 4 semanas?', ops: ['28', '11', '47'], bien: 0, porque: 'Cuatro filas de siete: 4 × 7 = 28.' } }, 'Dividir es la pregunta al **revés**: tengo los días, ¿cuántas semanas son?')),
    ideas: [
      ['Repartir por igual', ['op-reparte-platos'],
        simMira('nr-op-panes', 'En el convento hay **23 panes** y 5 mesas. Todas deben recibir lo mismo.', {}, [
          ['Primera ronda: un pan para cada mesa. Se van cinco.', { r: 1 }, '$23 - 5 = 18$'],
          ['Cuatro rondas y ya no alcanza para otra.', { r: 4 }, '$5 \\cdot 4 = 20$'],
          ['A cada mesa le tocan 4: es el cociente. Sobran 3: es el residuo.', {}, '$23 \\div 5 = 4$, sobran $3$'],
          ['El residuo siempre es menor que el número de mesas. Si no, faltó una ronda.', { r: 3 }, '$23 = 5 \\cdot 3 + 8$'],
        ], 'El **cociente** es lo que toca; el **residuo**, lo que sobra, siempre menor que el divisor.'),
        simHaz('nr-op-panes', 'Ahora son **26 panes** y **6 mesas**. Reparte hasta que no alcance para otra ronda.',
          { v: { n: 26, k: 6 }, hasta: (c, v) => v.r === 4, sol: { r: 4 }, predice: { q: '¿Cuántos panes van a sobrar?', ops: ['8', '6', '2'], bien: 2, porque: '6 × 4 = 24 y sobran 2. Con 6 u 8 todavía alcanza para otra ronda.' } }, '$26 \\div 6 = 4$ y sobran $2$.')],
      ['Hacer grupos', ['op-llena-cajas', 'op-residuos-valen'],
        simMira('nr-op-semanas', 'Dividir también es **agrupar**: ¿cuántas semanas caben en octubre?', {}, [
          ['Octubre tiene 31 días.', {}, '$31$'],
          ['Cierra una semana. Van siete.', { w: 1 }, '$31 - 7 = 24$'],
          ['Cierra otra, y otra…', { w: 3 }, '$31 - 21 = 10$'],
          ['Caben cuatro y sobran tres días. No alcanza para la quinta.', { w: 4 }, '$31 = 7 \\cdot 4 + 3$'],
        ], '¿Cuántos grupos de 7 **caben** en 31? Caben 4 y sobran 3.'),
        simHaz('nr-op-semanas', 'En 1582, Francia pasó del 9 al 20 de diciembre: le quedaron **21 días**. Cierra sus semanas.',
          { v: { n: 21 }, hasta: (c, v) => v.w === 3, sol: { w: 3 }, predice: { q: '¿Cuántos días sobran?', ops: ['Ninguno', 'Uno', 'Siete'], bien: 0, porque: '7 × 3 = 21 justos. El residuo es 0: la división es exacta.' } }, 'Si el residuo es **0**, la división es exacta.')],
      ['La prueba', ['op-arma-igualdad', 'op-numero-escondido'],
        simMira('nr-op-cuadra', 'Una división se comprueba **armando** otra vez el número.', { k: 7, q: 1, r: 0 }, [
          ['Pon los cuatro grupos de siete.', { q: 4 }, '$7 \\cdot 4 = 28$'],
          ['Pega los tres que sobraron. Volvió el 31.', { r: 3 }, '$7 \\cdot 4 + 3 = 31$'],
          ['Esta igualdad sirve siempre: divisor por cociente, más residuo.', { q: 5, r: 2 }, '$7 \\cdot 5 + 2 = 37$'],
          ['¿Y grupos de cero? Por más que pongas, no arman nada. Por eso no se divide entre 0.', { k: 0, r: 0 }, '$0 \\cdot 5 = 0$'],
        ], 'Dividendo = divisor · cociente + **residuo**.'),
        xpLazo('ari-operar-3', simHaz('nr-op-cuadra', 'Un número se dividió entre **8**: dio **5** y sobraron **3**. Ármalo con las dos perillas.',
          { hasta: (c, v) => v.q === 5 && v.r === 3, sol: { q: 5, r: 3 }, predice: { q: '¿Qué número era?', ops: ['40', '43', '16'], bien: 1, porque: '8 × 5 = 40, y los 3 que sobraron también eran parte: 43.' } }, 'Multiplica los grupos y **suma** lo que sobró.'))],
      ['Dividir números grandes', ['op-division-larga'],
        simMira('nr-op-larga', '¿Cuántas semanas tiene un año? Se reparte **puesto por puesto**, desde la izquierda.', {}, [
          ['Con 3 centenas no alcanza para 7. Toma las 36 decenas.', {}, '$365 \\div 7$'],
          ['En 36, el 7 cabe 5 veces: 35.', { s: 1 }, '$7 \\cdot 5 = 35$'],
          ['Sobra una decena. Baja el 5 y tienes 15.', { s: 2 }, '$36 - 35 = 1$'],
          ['En 15 cabe 2 veces: 14. Sobra 1.', { s: 4 }, '$15 - 14 = 1$'],
          ['Un año son 52 semanas y un día.', {}, '$365 = 7 \\cdot 52 + 1$'],
        ], 'Divide, multiplica, resta y **baja** la cifra que sigue.'),
        simHaz('nr-op-larga2', 'Haz **854 entre 7** bajando la perilla, paso por paso, hasta el final.',
          { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Cuántas cifras tendrá el cociente?', ops: ['Una', 'Dos', 'Tres'], bien: 2, porque: 'En las 8 centenas ya cabe el 7. Sale una cifra por cada puesto.' } }, '$854 \\div 7 = 122$, exacto. Prueba: $7 \\cdot 122 = 854$.')],
      ['¿Y lo que sobra?', ['op-que-sobra'],
        simMira('nr-op-barcas', '**38 personas** deben cruzar un río en barcas de 8. ¿Cuántas barcas pides?', {}, [
          ['Una barca lleva a ocho.', { b: 1 }],
          ['Cuatro barcas llenas llevan a 32.', { b: 4 }, '$38 = 8 \\cdot 4 + 6$'],
          ['Quedan seis en la orilla. Hace falta una más: son cinco.', { b: 5 }, '$4 + 1 = 5$'],
          ['Si preguntaran cuántas van llenas, serían cuatro. La cuenta es igual; la respuesta, no.', { b: 4 }, '$4$ llenas'],
        ], 'Lee la **pregunta**: a veces es el cociente, a veces uno más, a veces lo que sobra.'),
        simHaz('nr-op-barcas', 'Llegan **52 personas** y las barcas son de **9**. Pide las que hagan falta para que crucen **todas**.',
          { v: { n: 52, k: 9 }, hasta: (c, v) => v.b === 6, sol: { b: 6 }, predice: { q: '¿Cuántas barcas pides?', ops: ['5', '6', '7'], bien: 1, porque: '9 × 5 = 45 y quedan 7 en la orilla. Esos 7 necesitan la sexta.' } }, 'Aquí el residuo pide **un grupo más**.')],
    ],
    aparece: simMira('nr-op-v4', 'Repartir y agrupar pasa **todos los días**.', {}, [
      ['En una película: 135 minutos son dos horas y sobran quince.', {}, '$135 = 60 \\cdot 2 + 15$'],
      ['En un hormiguero: cada hormiga tiene seis patas. Treinta patas, cinco hormigas.', { s: 1 }, '$30 \\div 6 = 5$'],
      ['En la cancha: salen cuatro equipos y tres esperan turno.', { s: 2 }, '$23 = 5 \\cdot 4 + 3$'],
      ['Y en un almuerzo entre amigos.', { s: 3 }, '$84\\,000 \\div 4 = 21\\,000$'],
    ], 'Pregunta siempre dos cosas: cuánto **toca** y cuánto **sobra**.'),
    error: simHaz('nr-op-larga3', 'Error común: en 618 entre 6 se saltan un paso y les da **13**. Hazla **completa**, hasta el final.',
      { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Cuánto es 618 ÷ 6?', ops: ['13', '130', '103'], bien: 2, porque: 'En 1 decena el 6 cabe 0 veces, y ese 0 se escribe. 6 × 13 es solo 78.' } }, 'Cada cifra que bajas pone **una cifra** en el cociente, aunque sea 0.'),
    problema: xpLazo('ari-operar-2', simHaz('nr-op-rueda', 'Hoy es jueves. ¿Qué día será en **100 días**? Quita las semanas completas y gira **lo que sobra**.',
      { hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: '¿Qué día será?', ops: ['Jueves', 'Sábado', 'Domingo'], bien: 1, porque: '100 − 98 = 2. Las 14 semanas te dejan en jueves; dos días más, sábado.' } }, 'Aquí la respuesta es el **residuo**: 14 semanas no cambian el día.')),
    final: simMira('nr-op-calendario', '¿Por qué después del jueves 4 vino el **viernes** 15?', { h: 1, p: 1, d: 1 }, [
      ['Porque borraron fechas, no días vividos. Después de un jueves siempre sigue un viernes.', { d: 0 }],
      ['También arreglaron los bisiestos: desde entonces hay 97 cada 400 años.', { s: 1 }, '$400 \\cdot 365 + 97 = 146\\,097$'],
      ['Divide esos días entre siete: da exacto. No sobra ninguno.', { p: 0 }, '$146\\,097 = 7 \\cdot 20\\,871$'],
      ['Por eso el calendario se repite cada 400 años. El 15 de octubre de 1982 también fue viernes.', { z: 1 }],
    ], 'Un residuo de **cero** hace que todo vuelva a empezar igual.'),
    cierre: 'Dividir es repartir o agrupar. Lo que toca es el cociente; lo que sobra, el residuo.',
  });

  // ============================================================================================ ari-operar-5 · la máquina que aprendió a leer fórmulas
  // La historia. g: giro de las cintas; c: montón de tarjetas; f: la fórmula en la pared; q: la duda; l: luces encendidas; e: el equipo.
  const cinta = (x, y, g, k) => H.g(x, y, 1, H.c(0, 0, 17, 'negro') + H.c(0, 0, 14, 'gris') + lista(3, i => H.c(8 * Math.cos(g + i * 2.094), 8 * Math.sin(g + i * 2.094), 3.6, 'negro')).join('') + H.c(0, 0, 2.6, 'oro'), 0, k);
  M['nr-op-704'] = escena(186, { g: 0, c: 0, f: 0, q: 0, l: 0, e: 0 }, v => H.noche(186) + H.suelo(158, 186, 'barro2') + H.r(196, 34, 128, 126, 'gris2', 6) + H.r(204, 42, 112, 50, 'negro', 4) + cinta(232, 67, v.g, 'c1') + cinta(288, 67, v.g * 1.3, 'c2')
    + lista(24, i => H.r(208 + (i % 8) * 13.4, 102 + Math.floor(i / 8) * 13, 9, 8, 'velo', 2) + H.f(v.l * ((i * 7) % 3 ? 1 : 0.15), H.r(208 + (i % 8) * 13.4, 102 + Math.floor(i / 8) * 13, 9, 8, ['oro', 'lima', 'azul'][i % 3], 2), `z${i}`)).join('')
    + H.f(v.f, H.r(22, 14, 152, 36, 'papel', 5) + tn(98, 38, 'A + B × C', 'B'), 'formula') + H.f(v.q, H.t(98, 74, '¿suma o multiplica primero?', 's ho'), 'duda')
    + lista(9, i => H.f(c01(v.c * 9 - i), H.r(144 - (i % 2) * 3, 150 - i * 6, 48, 5, i % 2 ? 'papel' : 'barro', 1), `t${i}`)).join('')
    + H.f(v.e, gente('colega', 102, 174, 1.1, { tela: 3, piel: 1, pelo: 'largo', mano: [16, -44] }), 'equipo') + gente('backus', 54, 176, 1.2, { tela: 1, piel: 1, mano: [24, -44 - 4 * Math.sin(v.g)] }));
  // a tarjetas sueltas y f cajas de c: la cuenta a + f · c.
  M['nr-op-cajas'] = {
    alto: 172, v: { a: 6, f: 0, c: 5 },
    mandos: { f: { et: 'Cajas', min: 0, max: 5, paso: 1, cara: 'h', en: v => [94 + v.f * 46, 146], de: x => (x - 94) / 46 } },
    calc: v => ({ t: R(v.a) + R(v.f) * R(v.c) }),
    dib: v => liso(172) + H.suelo(124, 172, 'tierra2') + lista(R(v.a), i => H.r(16 + (i % 2) * 34, 108 - Math.floor(i / 2) * 18, 30, 13, 'papel', 2) + H.l(20 + (i % 2) * 34, 114.5 - Math.floor(i / 2) * 18, 42 + (i % 2) * 34, 114.5 - Math.floor(i / 2) * 18, 'lig fino pun')).join('') + H.l(90, 30, 90, 124, 'li fino pun') + lista(5, j => H.f(c01(v.f - j), H.r(98 + j * 46, 124 - 13 * R(v.c) - 8, 40, 13 * R(v.c) + 8, 'barro2', 4) + lista(R(v.c), i => H.r(103 + j * 46, 107 - i * 13, 30, 10, 'papel', 2)).join(''), `k${j}`)).join('') + H.t(48, 24, 'sueltas', 's ho') + H.t(212, 24, `cajas de ${R(v.c)}`, 's ho'),
    lee: (v, c) => !R(v.a) ? `$${R(v.f)} \\cdot ${R(v.c)} = ${c.t}$` : `$${R(v.a)} + ${R(v.f)} \\cdot ${R(v.c)} = ${R(v.a)} + ${R(v.f) * R(v.c)} = ${c.t}$`,
    dice: (v, c) => `${R(v.a)} sueltas y ${R(v.f)} ${R(v.f) === 1 ? 'caja' : 'cajas'} de ${R(v.c)}: ${c.t} tarjetas.`,
  };
  // Un renglón por paso. Cada línea es [fichas, desde, hasta]: lo marcado es lo que se hace para pasar a la siguiente.
  const renglon = (L, tex) => {
    const n = L.length - 1, alt = 27, y0 = 32, an = s => s.length * 10.4 + 9;
    const fila = ([t, a, b], i) => { let x = 150 - t.reduce((s, q) => s + an(q), 0) / 2; const P = t.map(q => { const p = x; x += an(q); return p; }), y = y0 + i * alt; return { marca: a == null ? '' : H.r(P[a] - 2, y - 17, P[b] + an(t[b]) - P[a] + 2, 24, 'oro', 6), txt: t.map((q, k) => tn(P[k] + an(q) / 2 - 1, y, q, 'b')).join('') }; };
    return {
      alto: y0 + n * alt + 20, v: { s: 0 },
      mandos: { s: { et: 'Renglones', min: 0, max: n, paso: 1, cara: 'v', en: v => [312, y0 - 5 + v.s * alt], de: (x, y) => (y - y0 + 5) / alt } },
      calc: v => ({ s: R(v.s) }),
      dib: v => liso(y0 + n * alt + 20) + H.r(14, 6, 276, y0 + n * alt + 8, 'papel', 6) + L.map((l, i) => { const q = fila(l, i); return H.f(c01(v.s - i), q.marca, `m${i}`) + H.f(i ? c01(v.s - i + 1) : 1, q.txt, `l${i}`); }).join(''),
      lee: (v, c) => tex[Math.max(0, Math.min(n, c.s))],
      dice: (v, c) => (!c.s ? 'Baja la perilla: un renglón por cada operación.' : c.s < n ? 'Lo marcado se hizo; lo demás se copia igual.' : 'Quedó un solo número: terminaste.'),
    };
  };
  M['nr-op-turno'] = renglon([[['48', '÷', '6', '×', '2', '−', '9', '+', '3'], 0, 2], [['8', '×', '2', '−', '9', '+', '3'], 0, 2], [['16', '−', '9', '+', '3'], 0, 2], [['7', '+', '3'], 0, 2], [['10']]], ['$48 \\div 6 \\cdot 2 - 9 + 3$', '$48 \\div 6 = 8$', '$8 \\cdot 2 = 16$', '$16 - 9 = 7$', '$7 + 3 = 10$']);
  M['nr-op-turno2'] = renglon([[['18', '−', '10', '+', '3', '×', '2'], 4, 6], [['18', '−', '10', '+', '6'], 0, 2], [['8', '+', '6'], 0, 2], [['14']]], ['$18 - 10 + 3 \\cdot 2$', '$3 \\cdot 2 = 6$', '$18 - 10 = 8$', '$8 + 6 = 14$']);
  M['nr-op-todo'] = renglon([[['60', '−', '2', '×', '(3', '+', '1)²', '÷', '8'], 4, 6], [['60', '−', '2', '×', '4²', '÷', '8'], 4, 4], [['60', '−', '2', '×', '16', '÷', '8'], 2, 4], [['60', '−', '32', '÷', '8'], 2, 4], [['60', '−', '4'], 0, 2], [['56']]], ['$60 - 2 \\cdot (3 + 1)^2 \\div 8$', '$3 + 1 = 4$', '$4^2 = 16$', '$2 \\cdot 16 = 32$', '$32 \\div 8 = 4$', '$60 - 4 = 56$']);
  M['nr-op-panel'] = renglon([[['3', '×', '5²', '−', '(6', '+', '2)'], 4, 6], [['3', '×', '5²', '−', '8'], 2, 2], [['3', '×', '25', '−', '8'], 0, 2], [['75', '−', '8'], 0, 2], [['67']]], ['$3 \\cdot 5^2 - (6 + 2)$', '$6 + 2 = 8$', '$5^2 = 25$', '$3 \\cdot 25 = 75$', '$75 - 8 = 67$']);
  // Un par de paréntesis que se corre sobre la cuenta. i, j: primer y último número que abrazan.
  const abraza = (N, O) => {
    const X = k => 48 + k * 80, corto = (n, o) => { n = [...n]; o = [...o]; for (let k = 0; k < o.length;) { if (o[k] === '×') { n.splice(k, 2, n[k] * n[k + 1]); o.splice(k, 1); } else k++; } return o.reduce((s, q, k) => (q === '+' ? s + n[k + 1] : s - n[k + 1]), n[0]); };
    const vale = (i, j) => corto([...N.slice(0, i), corto(N.slice(i, j + 1), O.slice(i, j)), ...N.slice(j + 1)], [...O.slice(0, i), ...O.slice(j)]), T = { '×': '\\cdot', '+': '+', '−': '-' };
    return {
      alto: 156, v: { i: 0, j: 3 },
      mandos: { i: { et: 'Abre', min: 0, max: 2, paso: 1, cara: 'h', en: v => [X(v.i) - 22, 116], de: x => (x + 22 - 48) / 80, limita: v => v.i < v.j }, j: { et: 'Cierra', min: 1, max: 3, paso: 1, cara: 'h', en: v => [X(v.j) + 22, 116], de: x => (x - 22 - 48) / 80, limita: v => v.i < v.j } },
      calc: v => { const i = Math.max(0, Math.min(2, R(v.i))), j = Math.max(i + 1, Math.min(3, R(v.j))); return { i, j, t: vale(i, j) }; },
      dib: (v, K, c) => liso(156) + H.r(X(v.i) - 28, 40, X(v.j) - X(v.i) + 56, 50, 'velo2', 14) + H.p(`M${R(X(v.i) - 19)} 42 Q${R(X(v.i) - 33)} 65 ${R(X(v.i) - 19)} 88`, 'liv grueso') + H.p(`M${R(X(v.j) + 19)} 42 Q${R(X(v.j) + 33)} 65 ${R(X(v.j) + 19)} 88`, 'liv grueso') + N.map((n, k) => H.t(X(k), 72, n, 'B')).join('') + O.map((o, k) => H.t(X(k) + 40, 71, o, 'B ho')).join('') + H.t(170, 26, `da ${c.t}`, 'b hl'),
      lee: (v, c) => `$${N.map((n, k) => (k === c.i ? '(' : '') + n + (k === c.j ? ')' : '') + (k < O.length ? ` ${T[O[k]]} ` : '')).join('')} = ${c.t}$`,
      dice: (v, c) => (c.i === 0 && c.j === 3 ? 'Abrazan todo: es como no ponerlos.' : `Lo abrazado se hace primero. Ahora da ${c.t}.`),
    };
  };
  M['nr-op-abraza'] = abraza([9, 6, 4, 1], ['+', '×', '−']); M['nr-op-abraza2'] = abraza([8, 5, 3, 1], ['×', '−', '+']);
  // Un cuadrado de anillos de memoria: n por lado y h capas (un cubo si h = n).
  M['nr-op-memoria'] = {
    alto: 186, v: { n: 2, h: 1 },
    mandos: { n: { et: 'Lado', min: 1, max: 7, paso: 1, cara: 'xy', en: v => [104 + v.n * 19, 172 - v.n * 19], de: (x, y) => ((x - 104) + (172 - y)) / 38 } },
    calc: v => ({ t: R(v.n) * R(v.n) * R(v.h) }),
    dib: v => liso(186) + lista(Math.ceil(v.h - 0.01), i => Math.ceil(v.h - 0.01) - 1 - i).map(z => H.f(z ? c01(v.h - z) : 1, H.r(100 + z * 24, 168 - v.n * 19 - z * 16, v.n * 19, v.n * 19, z % 2 ? 'azul' : 'vidrio', 4) + lista(Math.ceil(v.n - 0.01), a => lista(Math.ceil(v.n - 0.01), b => H.f(Math.min(c01(v.n - a), c01(v.n - b)), H.c(109.5 + a * 19 + z * 24, 158.5 - b * 19 - z * 16, 5.4, 'oro') + H.c(109.5 + a * 19 + z * 24, 158.5 - b * 19 - z * 16, 2, 'negro'), `a${z}-${a}-${b}`)).join('')).join(''), `z${z}`)).join('') + H.t(100 + v.n * 9.5, 182, R(v.n), 's ho') + H.t(88, 172 - v.n * 9.5, R(v.n), 's ho'),
    lee: (v, c) => (R(v.h) > 1 ? `$${R(v.n)}^3 = ${R(v.n)} \\cdot ${R(v.n)} \\cdot ${R(v.n)} = ${R(v.n) ** 3}$` : `$${R(v.n)}^2 = ${R(v.n)} \\cdot ${R(v.n)} = ${c.t}$`),
    dice: v => `${R(v.n)} por lado: ${R(v.n) * R(v.n)} ${R(v.n) === 1 ? 'anillo' : 'anillos'} en el cuadro.`,
  };
  // La devuelta de 10 000 al comprar e empanadas de 1 800 y un jugo de 2 500.
  const BX = 20, BU = 0.03;
  M['nr-op-devuelta'] = {
    alto: 168, v: { e: 0, j: 1 },
    mandos: { e: { et: 'Empanadas', min: 0, max: 4, paso: 1, cara: 'h', en: v => [BX + v.e * 1800 * BU, 130], de: x => (x - BX) / 1800 / BU } },
    calc: v => ({ g: R(v.e) * 1800 + R(v.j) * 2500 }),
    dib(v, K, c) {
      const x = BX + v.e * 1800 * BU, x2 = x + v.j * 2500 * BU, fin = BX + 10000 * BU;
      return liso(168) + H.r(BX, 28, 300, 32, 'verde', 6) + tn(170, 50, '10 000', 'b') + lista(4, i => H.f(c01(v.e - i), H.r(BX + i * 54, 72, 52, 36, 'oro', 5) + H.p(`M${BX + 12 + i * 54} 88 Q${BX + 26 + i * 54} 70 ${BX + 40 + i * 54} 88 Z`, 'barro2') + tn(BX + 26 + i * 54, 103, '1 800', 's'), `e${i}`)).join('') + H.f(c01(v.j), H.r(x, 72, Math.max(0, x2 - x - 2), 36, 'rojo', 5) + tn((x + x2) / 2, 95, '2 500', 's'), 'jugo') + H.p(`M${R(x2)} 112 V118 H${R(fin)} V112`, 'lil') + H.t(Math.min(290, (x2 + fin) / 2), 136, 'devuelta', 's hl');
    },
    lee: (v, c) => `$10\\,000 - (${R(v.e)} \\cdot 1\\,800${R(v.j) ? ' + 2\\,500' : ''}) = ${mtx(10000 - c.g)}$`,
    dice: (v, c) => `Gastaste ${mil(c.g)}. Eso, junto, se le quita al billete.`,
  };
  // Error: 20 − 8 + 5. Primero salen 8 tarjetas y después llegan 5.
  M['nr-op-llegan'] = {
    alto: 150, v: { x: 0 },
    mandos: { x: { et: 'Tarjetas que llegan', min: 0, max: 8, paso: 1, cara: 'h', en: v => [24 + (12 + v.x) * 14, 116], de: x => (x - 24) / 14 - 12 } },
    calc: v => ({ t: 12 + R(v.x) }),
    dib: v => liso(150) + lista(20, i => H.r(24 + i * 14, 46, 12, 42, i < 12 ? 'papel' : 'velo', 2) + (i < 12 ? '' : H.l(26 + i * 14, 84, 34 + i * 14, 50, 'lir fino'))).join('') + lista(8, i => H.f(c01(v.x - i), H.r(24 + (12 + i) * 14, 46, 12, 42, 'lima', 2), `n${i}`)).join('') + H.t(108, 32, 'quedaron 12', 's hb') + H.t(248, 32, 'salieron 8', 's hr'),
    lee: (v, c) => `$20 - 8 + ${R(v.x)} = ${c.t}$`,
    dice: (v, c) => `Quedaron 12 y llegaron ${R(v.x)}: ${c.t} tarjetas.`,
  };
  M['nr-op-v5'] = hisVueltas([
    () => H.r(40, 22, 104, 140, 'gris2', 14) + H.r(50, 32, 84, 38, 'papel', 4) + tn(126, 58, '11', 'B', 'end') + lista(12, i => H.r(52 + (i % 4) * 21, 80 + Math.floor(i / 4) * 24, 17, 18, i % 4 === 3 ? 'oro' : 'gris', 4)).join('') + H.r(206, 40, 90, 116, 'tierra2', 6) + H.r(214, 48, 74, 28, 'papel', 3) + tn(282, 68, '15', 'b', 'end') + lista(12, i => H.r(216 + (i % 4) * 18, 86 + Math.floor(i / 4) * 21, 14, 15, 'barro', 3)).join('') + H.t(92, 175, 'celular', 's ho') + H.t(251, 175, 'sencilla', 's ho'),
    () => H.r(30, 24, 280, 134, 'papel', 6) + H.r(30, 24, 280, 24, 'verde', 6) + lista(4, i => H.l(30, 70 + i * 22, 310, 70 + i * 22, 'lig fino')).join('') + lista(3, i => H.l(100 + i * 70, 48, 100 + i * 70, 158, 'lig fino')).join('') + tn(170, 41, '= A1 + B1 * C1', 's') + ['5', '3', '4', '17'].map((q, i) => tn(65 + i * 70, 65, q, 'b')).join('') + H.p('M241 49 H309 V69 H241 Z', 'liv'),
    () => H.planeta(120, 92, 50, 'azul') + H.p('M92 66 Q116 54 126 74 Q112 92 96 84 Z M124 102 Q148 92 150 112 Q136 130 124 120 Z', 'verde') + lista(3, i => H.p(`M${196} ${56 + i * 34} q14 -14 28 0 t28 0 t28 0`, i % 2 ? 'lib' : 'lia')).join('') + H.t(240, 168, 'pronóstico del clima', 's ho'),
    () => H.mesa(170, 160, 2.6) + H.r(62, 30, 120, 52, 'papel', 4) + tn(122, 52, '2 × 3 huevos', 's') + tn(122, 70, '+ 1 yema', 's') + lista(6, i => H.e(210 + (i % 3) * 30, 48 + Math.floor(i / 3) * 24, 9, 11, 'piel1')).join('') + H.c(306, 60, 9, 'oro'),
  ]);

  xpNarra('ari-operar-5', {
    historia: simMira('nr-op-704', 'Esta es la historia de alguien que inventó algo enorme por **pereza**.', {}, [
      ['Nueva York, 1954. Darle una orden a un computador es escribir filas y filas de códigos a mano.', { c: 1, l: 0.4, g: 2 }],
      ['A John Backus le aburre. Quiere escribir una fórmula y que la máquina la entienda.', { f: 1, g: 4 }],
      ['Les dicen que no se puede. Su equipo trabaja tres años.', { e: 1, l: 0.8, g: 7 }],
      ['Hay una trampa: la máquina obedece, pero no adivina.', { l: 0.2, g: 8 }],
      ['Con una suma y una multiplicación juntas, ¿cuál va primero?', { q: 1, g: 9 }],
    ], 'Una cuenta debe dar **un solo resultado**, la haga quien la haga.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-op-cajas', 'Los programas iban en tarjetas de cartón. No hay sueltas: llena **4 cajas** de **6**.',
      { v: { a: 0, c: 6 }, hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántas tarjetas son?', ops: ['24', '10', '46'], bien: 0, porque: 'Cuatro grupos iguales de seis: 4 × 6 = 24.' } }, 'Una multiplicación es un **paquete**: grupos ya armados.')),
    ideas: [
      ['Quién va primero', ['op-primero-toca'],
        simMira('nr-op-cajas', 'Hay 6 tarjetas sueltas y 4 cajas de 5. Se escribe **6 + 4 · 5**.', {}, [
          ['Aquí están las seis sueltas.', {}, '$6$'],
          ['Llegan las cajas, de a cinco tarjetas cada una.', { f: 2 }, '$6 + 2 \\cdot 5$'],
          ['Con cuatro cajas son veinte, más las sueltas.', { f: 4 }, '$6 + 20 = 26$'],
          ['Si sumas primero, inventas diez cajas que no existen.', { f: 4 }, '$10 \\cdot 5 = 50$ no'],
          ['Por eso: primero por y entre; después, más y menos.', { f: 4 }, '$6 + 4 \\cdot 5 = 26$'],
        ], 'Primero $\\times$ y $\\div$; después, $+$ y $-$.'),
        simHaz('nr-op-cajas', 'Ahora hay **8 sueltas** y cajas de 3. Pon **5 cajas**.',
          { v: { a: 8, c: 3 }, hasta: (c, v) => v.f === 5, sol: { f: 5 }, predice: { q: '¿Cuánto es 8 + 5 · 3?', ops: ['39', '23', '16'], bien: 1, porque: 'Las cajas tienen 15 y las sueltas son 8: 23. Con 39 sumaste antes.' } }, 'Los grupos se arman **primero** y las sueltas se suman después.'),
        simMira('nr-op-turno', '¿Y si solo hay por y entre, o solo más y menos? Son del **mismo nivel**.', {}, [
          ['Entre y por empatan: gana el que está a la izquierda.', { s: 1 }, '$48 \\div 6 = 8$'],
          ['Ahora sí le toca al por.', { s: 2 }, '$8 \\cdot 2 = 16$'],
          ['Menos y más también empatan: de izquierda a derecha.', { s: 3 }, '$16 - 9 = 7$'],
          ['Y al final sale la suma.', { s: 4 }, '$7 + 3 = 10$'],
        ], 'Si empatan, de **izquierda a derecha**.'),
        simHaz('nr-op-turno2', 'Haz $18 - 10 + 3 \\cdot 2$ bajando la perilla, **un renglón** por operación.',
          { hasta: (c, v) => v.s === 3, sol: { s: 3 }, predice: { q: '¿Cuánto da?', ops: ['22', '2', '14'], bien: 2, porque: '3 × 2 = 6. Luego, de izquierda a derecha: 18 − 10 = 8 y 8 + 6 = 14.' } }, 'El por se adelanta; lo demás va en **fila**, de izquierda a derecha.')],
      ['Los paréntesis mandan', ['parentesis-justo', 'op-signos-recibo'],
        simMira('nr-op-abraza', '¿Y si de verdad quiero sumar primero? Lo **abrazo** con paréntesis.', {}, [
          ['Sin ayuda, el por va primero: 24. Más 9 y menos 1, da 32.', {}, '$9 + 6 \\cdot 4 - 1 = 32$'],
          ['Abraza la suma: quince por cuatro, menos uno.', { j: 1 }, '$(9 + 6) \\cdot 4 - 1 = 59$'],
          ['Abraza la resta: seis por tres, más nueve.', { i: 2, j: 3 }, '$9 + 6 \\cdot (4 - 1) = 27$'],
          ['Mismos números, mismos signos y tres resultados.', { i: 0, j: 1 }],
        ], 'Lo que está entre **paréntesis** se hace antes que todo.'),
        simHaz('nr-op-abraza2', 'Corre los paréntesis de $8 \\cdot 5 - 3 + 1$ hasta abrazar solo la **resta**.',
          { hasta: (c, v) => v.i === 1 && v.j === 2, sol: { i: 1, j: 2 }, predice: { q: '¿Cuánto da 8 · (5 − 3) + 1?', ops: ['38', '17', '24'], bien: 1, porque: '5 − 3 = 2, 8 × 2 = 16 y 16 + 1 = 17. Con 38 los ignoraste.' } }, 'Un paréntesis se vuelve **un número** y la cuenta sigue.')],
      ['Potencias', ['op-baldosas-potencia'],
        simMira('nr-op-memoria', 'La memoria de esa máquina eran anillos en **cuadros**. Contarlos pide una operación nueva.', {}, [
          ['Dos filas de dos: cuatro anillos.', {}, '$2 \\cdot 2 = 4$'],
          ['Cuatro filas de cuatro: el mismo número, dos veces.', { n: 4 }, '$4 \\cdot 4 = 16$'],
          ['Se escribe cuatro al cuadrado. El 4 es la base; el 2, el exponente.', {}, '$4^2 = 16$'],
          ['Tres capas de tres por tres: un cubo.', { n: 3, h: 3 }, '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$'],
          ['La potencia va antes que el por.', { n: 4, h: 2 }, '$2 \\cdot 4^2 = 2 \\cdot 16 = 32$'],
        ], 'El exponente cuenta **cuántas veces** se multiplica la base.'),
        simHaz('nr-op-memoria', 'Estira la **esquina** hasta armar el cuadro de $6^2$.',
          { hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuántos anillos tiene?', ops: ['12', '36', '62'], bien: 1, porque: 'Son 6 filas de 6. 12 es 6 × 2, y el exponente no multiplica: repite.' } }, '$6^2$ es $6 \\cdot 6$, no $6 \\cdot 2$.')],
      ['Un renglón por paso', ['op-por-capas'],
        simMira('nr-op-todo', 'Todo junto. Cada renglón hace **una sola cosa** y copia lo demás.', {}, [
          ['Primero, el paréntesis: tres más uno.', { s: 1 }, '$(3 + 1) = 4$'],
          ['Después, la potencia: cuatro por cuatro.', { s: 2 }, '$4^2 = 16$'],
          ['Por y entre, de izquierda a derecha.', { s: 4 }, '$2 \\cdot 16 \\div 8 = 4$'],
          ['Y al final, la resta.', { s: 5 }, '$60 - 4 = 56$'],
        ], '**Paréntesis**, potencias, $\\times \\; \\div$ y luego $+ \\; -$'),
        xpHaz('capas', 'Ahora tú: toca cada operación cuando le llegue el **turno**.', { expr: '7 + 2 * ( 9 - 5 ) ^ 2 - 12' }, '$7 + 2 \\cdot 16 - 12 = 27$.')],
      ['Armar la cuenta', ['op-pon-signos', 'op-mismo-valor'],
        simMira('nr-op-devuelta', 'Pagas con **10 000**. El jugo vale 2 500 y la empanada, 1 800.', { j: 0 }, [
          ['Una empanada: 1 800 menos.', { e: 1 }, '$10\\,000 - 1\\,800$'],
          ['Con el jugo, gastas dos cosas.', { j: 1 }, '$1\\,800 + 2\\,500 = 4\\,300$'],
          ['El gasto entero se quita del billete. Por eso va abrazado.', {}, '$10\\,000 - (1\\,800 + 2\\,500)$'],
          ['Con dos empanadas cambia solo un número.', { e: 2 }, '$10\\,000 - (2 \\cdot 1\\,800 + 2\\,500)$'],
        ], 'Lo que va junto se **abraza**.'),
        xpLazo('ari-operar-2', simHaz('nr-op-devuelta', 'Ahora son **3 empanadas** y el jugo. Arrastra para comprarlas.',
          { hasta: (c, v) => v.e === 3, sol: { e: 3 }, predice: { q: '¿Cuánto te devuelven?', ops: ['7 100', '7 900', '2 100'], bien: 2, porque: '3 × 1 800 + 2 500 = 7 900 es el gasto. 10 000 − 7 900 = 2 100.' } }, 'Sin paréntesis daría 7 100: el jugo se **sumaría** en vez de restarse.'))],
    ],
    aparece: simMira('nr-op-v5', 'Ese acuerdo está en **casi todas** las máquinas que calculan.', {}, [
      ['Escribe 1 + 2 × 5 en el celular: 11. Muchas calculadoras sencillas dan 15: van en orden de llegada.', {}, '$1 + 2 \\cdot 5 = 11$'],
      ['En una hoja de cálculo, el por también se adelanta.', { s: 1 }, '$5 + 3 \\cdot 4 = 17$'],
      ['Muchos programas que pronostican el clima aún usan Fortran.', { s: 2 }],
      ['Y en una receta: dos veces tres huevos, y una yema.', { s: 3 }, '$2 \\cdot 3 + 1 = 7$'],
    ], 'El orden no es un capricho: es un **acuerdo** para entendernos.'),
    error: simHaz('nr-op-llegan', 'Error común: en 20 − 8 + 5 suman primero y les da **7**. Salieron 8; pon las **5** que llegaron.',
      { hasta: (c, v) => v.x === 5, sol: { x: 5 }, predice: { q: '¿Cuántas tarjetas hay al final?', ops: ['7', '33', '17'], bien: 2, porque: '20 − 8 = 12 y llegan 5: 17. Con 7, las que llegaron se restaron.' } }, 'Más y menos valen **lo mismo**: se hacen de izquierda a derecha.'),
    problema: xpLazo('ari-operar-2', simHaz('nr-op-panel', 'Tres tableros de 5 por 5 luces. Se fundieron 6 ayer y 2 hoy. ¿Cuántas prenden? Resuelve hasta el **final**.',
      { hasta: (c, v) => v.s === 4, sol: { s: 4 }, predice: { q: '¿Cuántas luces prenden?', ops: ['67', '71', '217'], bien: 0, porque: '3 × 25 = 75 y se quitan las 8 fundidas: 67. Con 71 sumaste 2 fundidas.' } }, 'Las fundidas van **juntas** entre paréntesis: se quitan todas.')),
    final: simMira('nr-op-704', '¿Y qué respondió Backus a la **trampa**?', { f: 1, l: 0.3, c: 1, q: 1 }, [
      ['Lo escribió en el manual de 1956: primero potencias, luego por y entre, al final más y menos.', { q: 0, g: 3 }],
      ['Y lo que empata, desde la izquierda. Las mismas reglas que acabas de usar.', { e: 1, l: 0.6, g: 5 }],
      ['En 1957 salió FORTRAN. Con 47 renglones, la máquina armaba sola unas mil instrucciones.', { c: 0.25, l: 1, g: 9 }, '$47 \\to 1\\,000$'],
      ['Backus contaba que mucho de su trabajo nació de ser perezoso.', { g: 12 }],
    ], 'Un buen **acuerdo** ahorra trabajo a todos.'),
    cierre: 'Paréntesis, potencias, por y entre, más y menos. Si empatan, de izquierda a derecha.',
  });
}
