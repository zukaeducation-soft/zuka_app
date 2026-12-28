// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-ari-operar.js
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
;
//#archivo js/explora-ari-divisibilidad.js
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
          { v: { n: 52, n0: 52, c: 6 }, mueve: ['n'], hasta: (c, v) => v.n === 48, sol: { n: 48 }, predice: { q: '¿Con cuántos cántaros saldrá exacto?', ops: ['50', '44', '48'], bien: 2, porque: 'En 52 caben 8 filas de 6, que son 48. Se quita el residuo: 4.' } }, 'Se quita el **residuo**, ni uno más.')],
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
          { v: { n: 440 }, hasta: (c, v) => v.n === 444, sol: { n: 444 }, predice: { q: '¿Cuál será?', ops: ['441', '442', '444'], bien: 2, porque: '441 es impar; 442 suma 10. 444 es par y suma 12.' } }, 'El siguiente queda 6 más adelante: 450. Los **múltiplos** van de 6 en 6.'))],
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
    dice: (v, c) => (c.r ? `La llave ${c.p} no abre: sobran ${c.r}.` : `¡Abrió! ${v.n} = ${c.p} · ${c.q}: esos eran los dos primos.`),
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
          { v: { t: 3, k: 1 }, hasta: (c, v) => v.k === 7, sol: { k: 7 }, predice: { q: '¿Cuál será?', ops: ['14', '35', '49'], bien: 2, porque: '14 cayó con el 2 y 35 con el 5. El 49 es 7 · 7.' } }, 'Los múltiplos más chicos de 7 ya tenían dueño. El primero nuevo es **7 · 7**.')],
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
          { v: { w: 50, h: 30, s: 5 }, hasta: (c, v) => v.s === 10, sol: { s: 10 }, predice: { q: '¿Qué lado tendrá?', ops: ['5', '10', '15'], bien: 1, porque: '15 cabe en 30, pero no en 50. El 10 cabe en los dos.' } }, 'MCD(50, 30) = **10**: salen 5 por 3 baldosas.'),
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
          { v: { w: 44, h: 16, k: 0 }, hasta: c => c.fin, sol: { k: 6 }, predice: { q: '¿Qué lado tendrá el último cuadrado?', ops: ['2', '4', '12'], bien: 1, porque: 'Salen de 16, de 12 y de 4. Los de 4 llenan lo que quedaba.' } }, 'Cada paso es una división: el **residuo** pasa a ser el lado siguiente.'))],
      ['Cuando solo queda el 1', ['dv-primos-entre-si'],
        simMira('nr-dv-vara', 'A veces dos números **no comparten** casi nada. Mira el 9 y el 16.', { a: 9, b: 16, s: 3 }, [
          ['La vara de 3 mide el 9, pero no el 16.', {}, '$16 = 5 \\cdot 3 + 1$'],
          ['La de 2 mide el 16, pero no el 9.', { s: 2 }, '$9 = 4 \\cdot 2 + 1$'],
          ['Solo la de 1 mide los dos. Su MCD es 1.', { s: 1 }, '$\\text{MCD}(9, 16) = 1$'],
          ['Se llaman primos entre sí. Ninguno es primo, pero no comparten ladrillos.', { s: 1.4 }, '$9 = 3 \\cdot 3 \\quad 16 = 2 \\cdot 2 \\cdot 2 \\cdot 2$'],
        ], '**Primos entre sí**: su MCD es 1.'),
        simHaz('nr-dv-vara', 'Las cuerdas de **20** y **25** comparten el 5. Estira la segunda hasta el primer largo **primo entre sí** con 20.',
          { v: { a: 20, b: 25, auto: 1, bmax: 30 }, mueve: ['b'], hasta: (c, v) => v.b === 27, sol: { b: 27 }, predice: { q: '¿Cuál será?', ops: ['26', '27', '28'], bien: 1, porque: '26 y 28 son pares, como 20. El 27 solo tiene ladrillos de 3.' } }, '27 no es primo, y aun así es **primo entre sí** con 20.')],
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
      { v: { w: 1920, h: 1080, k: 0 }, hasta: c => c.fin, sol: { k: 7 }, predice: { q: '¿Qué lado tendrá el último cuadrado?', ops: ['60', '120', '240'], bien: 1, porque: 'Van 1 080, 840, 240 y 120. En 240 caben dos de 120, justo.' } }, '1 920 ÷ 120 = 16 y 1 080 ÷ 120 = 9: por eso se dice pantalla **16 : 9**.'),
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
          { v: { a: 8, b: 10, t: 0, max: 60 }, hasta: (c, v) => v.t === 40, sol: { t: 40 }, predice: { q: '¿En qué año será?', ops: ['18', '40', '80'], bien: 1, porque: '40 = 5 · 8 = 4 · 10. El 80 sirve, pero es la segunda cita.' } }, 'La siguiente será en 80: las citas también van a **saltos iguales**.')],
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
          { v: { a: 10, b: 14, n: 0 }, hasta: (c, v) => v.n === 7, sol: { n: 7 }, predice: { q: '¿Cuántas vueltas dará la pequeña?', ops: ['5', '7', '70'], bien: 1, porque: 'Pasan MCM(10, 14) = 70 dientes, y 70 ÷ 10 = 7 vueltas.' } }, '70 dientes: **7** vueltas de la pequeña y **5** de la grande.')],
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
          { v: { a: 8, b: 20, h0: 390, t: 0 }, hasta: (c, v) => v.t === 40, sol: { t: 40 }, predice: { q: '¿A qué hora será?', ops: ['6:58', '7:10', '9:10'], bien: 1, porque: 'MCM(8, 20) = 40 minutos, y 6:30 más 40 minutos son las 7:10.' } }, 'Primero el **MCM**; después, la **hora**.')],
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
      { v: { a: 12, b: 30, t: 0, max: 72 }, hasta: (c, v) => v.t === 60, sol: { t: 60 }, predice: { q: '¿En qué año será?', ops: ['42', '60', '360'], bien: 1, porque: '60 = 5 · 12 = 2 · 30. El 360 llega mucho después.' } }, 'Cinco vueltas de Júpiter y dos de Saturno: **60 años**.'),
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
;
//#archivo js/explora-ari-signos.js
// Aritmética · «Números con Signo» contado con historias (spec 2026-12-27-aritmetica-narrada): ari-signos-1 a ari-signos-3.
// El termómetro al revés de Anders Celsius (Upsala, 1742), las varillas rojas y negras de China (Liu Hui, 263) y el muro que los
// Lumière levantaron pasando la película al revés (Lyon, 1896). Los ejercicios (js/courses/aritmetica-signos.js) van intercalados y
// ningún ejemplo repite los suyos, los de la evaluación ni los del gimnasio. Va después de explora-molde.js.
{
  const H = HIS, M = SIM.modelos, R = Math.round, cl = x => Math.max(0, Math.min(1, x));
  const sg = x => String(R(x)).replace('-', '−'), par = n => (n < 0 ? `(${n})` : `${n}`);
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, xk) => s.replace(/data-xk="[^"]*"/, `data-xk="${xk}"`);   // dos figuras iguales, con nombres distintos
  const cuenta = { calc: () => ({}) };
  const historia = o => ({ mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', ...o });

  // ==================================================================================== ari-signos-1 · el termómetro al revés
  // Termómetro de pie: el mercurio llega a la altura y.
  const termo = (x, y1, y2, y, xk, cls = 'rojo') => H.f(1, H.r(x - 9, y1 - 10, 18, y2 - y1 + 16, 'papel', 9) + H.c(x, y2 + 10, 13, 'papel') + H.c(x, y2 + 10, 9, cls) + H.r(x - 4, y, 8, y2 + 8 - y, cls, 4) + H.r(x - 7, y1 - 4, 2, y2 - y1, 'velo', 1), xk);
  const COPOS = [[22, 30], [58, 74], [104, 22], [128, 92], [206, 60], [236, 18], [262, 84], [300, 40], [322, 104], [40, 112], [186, 26], [318, 14]];
  const nieva = o => H.f(o, COPOS.map(([x, y], i) => H.c(x, y, i % 3 ? 1.8 : 2.6, 'nieve')).join(''), 'nieva');
  // Celsius, con peluca clara.
  const anders = (x, y, s = 1, mano) => nom(H.persona(x, y, s, { pelo: 'largo', tela: 1, mano }), 'anders').replace('class="hi pelo"', 'class="hi gris"');
  const olla = (x, y, xk) => H.g(x, y, 1, H.p('M-10 -24 Q-15 -31 -9 -37 M2 -24 Q-3 -32 3 -39 M13 -24 Q8 -31 14 -37', 'li') + H.r(-17, -20, 34, 20, 'gris', 4) + H.r(-20, -22, 40, 5, 'piedra', 2) + H.r(-25, -15, 7, 4, 'piedra', 2) + H.r(18, -15, 7, 4, 'piedra', 2) + H.r(2, -17, 15, 17, 'velo', 3), 0, xk);
  const hielo = (x, y, xk) => H.g(x, y, 1, H.p('M-17 -4 L-13 -24 L12 -26 L18 -5 L6 0 H-10 Z', 'vidrio') + H.p('M12 -26 L18 -5 L6 0 L2 -20 Z', 'velo') + H.p('M-10 -8 L-7 -20 L0 -21 L-5 -9 Z', 'brillo'), 0, xk);
  // La escala de Celsius (0 arriba, 100 abajo) y la de hoy. t: grados de hoy; flip: cuánto se ha volteado.
  const TY0 = t => 122 - t * 0.86;
  M['nr-sg-celsius'] = historia({
    alto: 184, v: { t: 55, marcas: 0, lab: 0, lee: 0, flip: 0, q: 0, nev: 1 },
    dib(v) {
      const y = TY0(v.t), dx = 12 * Math.sin(Math.PI * v.flip), viejo = v.flip < 0.5;
      let s = H.noche(184) + H.suelo(148, 184, 'nieve') + nieva(v.nev) + termo(168, 36, 136, y, 'termo');
      s += H.f(v.marcas, H.l(180, 36, 238, 36, 'li pun') + H.l(180, 122, 238, 122, 'li pun') + olla(272, 48, 'olla') + hielo(272, 134, 'hielo') + H.t(272, 66, 'hierve', 's hr') + H.t(272, 100, 'se congela', 's ha'), 'marcas');
      s += H.f(v.lab, H.t(150 - dx, 41 + 86 * v.flip, '0', 'b ho', 'end') + H.t(150 - 2 * dx, 127 - 86 * v.flip, '100', 'b ho', 'end'), 'escala');
      s += H.f(v.lee, H.r(186, y - 12, 44, 23, 'hueco', 8) + H.t(208, y + 4, v.q > 0.5 ? '¿?' : viejo ? sg(100 - v.t) : sg(v.t), 'ho'), 'lectura');
      return s + anders(62, 172, 1.25, [30, -44]);
    },
  });
  // Lo que marcaba el suyo (k) y lo que marcaría uno de hoy.
  const VY = k => 26 + k * 1.24;
  M['nr-sg-vieja'] = {
    alto: 184, v: { k: 40 },
    mandos: { k: { et: 'Grados en el termómetro de Celsius', min: 0, max: 100, paso: 5, cara: 'v', inv: [1], en: v => [150, VY(v.k)], de: (x, y) => (y - 26) / 1.24 } },
    ...cuenta,
    dib: v => H.noche(184) + H.suelo(166, 184, 'nieve') + termo(150, 26, 150, VY(v.k), 'termo') + [0, 20, 40, 60, 80, 100].map(k => H.l(134, VY(k), 141, VY(k), 'li') + H.t(128, VY(k) + 4, k, k % 100 ? 's hm' : 'ho', 'end')).join('')
      + olla(226, 48, 'olla') + hielo(226, 162, 'hielo') + H.l(162, 26, 200, 26, 'li pun') + H.l(162, 150, 200, 150, 'li pun') + anders(48, 176, 1.15, [28, -46]) + H.t(276, 84, 'el suyo', 's hm') + H.t(276, 116, R(v.k), 'B ho'),
    lee: v => `$100 - ${v.k} = ${100 - v.k}$`, dice: v => (v.k > 60 ? 'Está más cerca del hielo que del agua hirviendo.' : 'Más arriba, más calor… y un número más pequeño.'),
  };
  // Upsala de noche: el charco se congela, nieva. z: rótulos de los dos lados; l: se lee el número.
  const GY = t => 88 - t * 9;
  M['nr-sg-termo'] = {
    alto: 184, v: { t: 4, l: 1, z: 0 },
    mandos: { t: { et: 'Temperatura', min: -8, max: 8, paso: 1, cara: 'v', en: v => [66, GY(v.t)], de: (x, y) => (88 - y) / 9 } },
    ...cuenta,
    dib(v) {
      const f = cl(-v.t / 1.5 + 0.2), y = GY(v.t);
      let s = H.noche(184, { luna: [312, 26] }) + H.suelo(140, 184) + H.f(f, H.suelo(140, 184, 'nieve'), 'nevado') + H.arbol(148, 146, 0.85) + H.casa(222, 148, 1);
      s += H.f(f, H.p('M189 115 L222 87 L255 115 L245 115 L222 96 L199 115 Z', 'nieve') + H.e(131, 76, 13, 5, 'nieve') + H.e(160, 74, 14, 5, 'nieve'), 'techo') + H.e(286, 162, 38, 11, 'agua') + H.f(f, H.e(286, 162, 38, 11, 'vidrio') + H.l(262, 160, 280, 165, 'lib fino') + H.l(290, 157, 308, 161, 'lib fino'), 'helado') + nieva(f);
      s += H.r(18, 8, 40, 164, 'hueco', 8) + termo(66, 16, 160, y, 'termo', v.t < -0.05 ? 'azul' : 'rojo') + [-8, -6, -4, -2, 0, 2, 4, 6, 8].map(k => H.l(49, GY(k), 57, GY(k), k ? 'li' : 'lio') + H.t(43, GY(k) + 4, v.l < 0.5 && k < 0 ? '' : sg(k), k ? 's hm' : 'ho', 'end')).join('') + H.l(78, 88, 112, 88, 'lio pun');
      return s + H.f(v.l, H.t(216, 34, `${sg(v.t)}°`, `B ${v.t < -0.05 ? 'ha' : 'hr'}`), 'grados') + H.f(v.z, H.t(84, 32, '+ sobre cero', 's hr', 'start') + H.t(84, 178, '− bajo cero', `s ${f > 0.5 ? 'tinta' : 'ha'}`, 'start'), 'lados');
    },
    lee: v => `$${v.t}^{\\circ}$`, dice: v => (v.t < 0 ? `${-v.t} bajo cero: el charco es hielo.` : v.t ? `${v.t} sobre cero: el charco es agua.` : 'Justo en la frontera: el agua empieza a congelarse.'),
  };
  // La roca de las focas: la raya tallada es el 0. La foca (t) y un pez (p).
  const RY = t => 62 - t * 13;
  const foca = (x, y) => H.g(x, y, 1, H.p('M-26 4 Q-34 -4 -38 -2 Q-34 4 -38 10 Q-30 10 -24 6 Q-8 12 12 6 Q22 2 24 -6 Q24 -15 15 -15 Q8 -14 4 -7 Q-12 -9 -26 4 Z', 'gris') + H.p('M0 5 Q2 14 -6 15 Q-8 8 -8 5 Z', 'piedra') + H.c(17, -9, 1.7, 'negro') + H.c(24, -7, 1.6, 'negro'), 0, 'foca');
  M['nr-sg-roca'] = {
    alto: 184, v: { t: 2, p: -7 },
    mandos: { t: { et: 'Dónde está la foca', min: -8, max: 3, paso: 1, cara: 'v', en: v => [226, RY(v.t)], de: (x, y) => (62 - y) / 13 } },
    ...cuenta,
    dib: v => H.noche(184) + H.p('M0 62 H340 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + H.p('M0 184 V58 Q8 34 34 30 Q70 24 84 48 Q100 80 98 120 L108 184 Z', 'piedra2') + H.p('M34 30 Q70 24 84 48 Q92 66 95 88 Q70 60 34 30 Z', 'velo2') + H.l(50, 62, 106, 62, 'lio grueso') + H.t(40, 67, '0', 'b ho', 'end')
      + lista(11, i => i - 8).filter(k => k).map(k => H.l(100, RY(k), 109, RY(k), 'li') + (k % 2 ? '' : H.t(118, RY(k) + 4, sg(k), 's hm', 'start'))).join('') + H.l(112, 62, 336, 62, 'lib fino')
      + H.g(286, RY(v.p), 1, H.p('M-16 0 Q-4 -11 14 0 Q-4 11 -16 0 Z M12 0 L24 -8 V8 Z', 'oro') + H.c(-8, -2, 1.6, 'negro'), 0, 'pez') + H.t(286, RY(v.p) + 24, 'el pez', 's ho') + foca(188, RY(v.t)),
    lee: v => `$${v.t}$`, dice: v => (v.t > 0 ? 'La foca está fuera del agua, sobre la raya.' : v.t ? `La foca está ${-v.t} ${v.t === -1 ? 'metro' : 'metros'} bajo la raya.` : 'La foca está justo en la raya: en 0.'),
  };
  // El termómetro se acuesta y queda la recta. g: 0 de pie, 1 acostado; x: ficha; muda: solo se leen el 0 y el 3.
  const AC = (v, n, d = 0) => { const a = v.g * Math.PI / 2, u = 9.6 + 8.4 * v.g, cx = 170, cy = 88 - 6 * v.g; return [cx + Math.sin(a) * n * u + Math.cos(a) * d, cy - Math.cos(a) * n * u + Math.sin(a) * d]; };
  M['nr-sg-acuesta'] = {
    alto: 176, v: { g: 0, x: 0, f: 0, z: 0, muda: 0 },
    mandos: { x: { et: 'Dónde está la ficha', min: -8, max: 8, paso: 1, cara: 'h', en: v => [170 + v.x * 18, 82], de: x => (x - 170) / 18 } },
    ...cuenta,
    dib(v) {
      const P = (n, d) => AC(v, n, d), pg = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${q.map(K0 => R(K0 * 10) / 10).join(' ')}`).join(' ');
      let s = H.noche(176) + H.f(v.z, H.r(P(-8.6, 0)[0], 42, Math.max(0, P(0, 0)[0] - P(-8.6, 0)[0] - 8), 20, 'agua2', 8) + H.r(178, 42, Math.max(0, P(8.6, 0)[0] - 178), 20, 'rojo2', 8) + H.t(94, 56, 'negativos', 's') + H.t(250, 56, 'positivos', 's'), 'zonas');
      s += H.p(`${pg([P(-8.7, -8), P(8.7, -8), P(8.7, 8), P(-8.7, 8)])} Z`, 'papel') + H.p(pg([P(-8.4, 0), P(0, 0)]), 'lia grueso');
      for (let n = -8; n <= 8; n++) s += H.l(...P(n, 8), ...P(n, n ? 14 : 20), n ? 'li' : 'lio') + ((v.muda && n && n !== 3) || (n % 2 && v.g < 0.5) ? '' : H.t(P(n, 27)[0], P(n, 27)[1] + 6, sg(n), n ? 's hm' : 'ho'));
      const k = Math.abs(v.x);
      if (v.f > 0.01) s += H.f(v.f, lista(Math.ceil(k - 0.02), i => { const d = Math.sign(v.x), a = 170 + d * i * 18, b = 170 + d * Math.min(k, i + 1) * 18; return H.p(`M${a} 70 Q${(a + b) / 2} ${70 - 14 * Math.min(1, k - i)} ${b} 70`, 'lio'); }).join('') + H.c(170 + v.x * 18, 82, 9, 'oro'), 'ficha');
      return s;
    },
    lee: v => `$${v.x}$`, dice: v => (v.x ? `${Math.abs(v.x)} ${Math.abs(v.x) === 1 ? 'paso' : 'pasos'} a la ${v.x > 0 ? 'derecha' : 'izquierda'} del 0.` : 'Estás en el 0. Decide hacia qué lado vas.'),
  };
  // Un lazo que va de −k a k: cuántos enteros encierra.
  M['nr-sg-lazo'] = {
    alto: 150, v: { k: 1 },
    mandos: { k: { et: 'Hasta dónde llega el lazo', min: 1, max: 7, paso: 1, cara: 'h', en: v => [170 + v.k * 21 + 12, 66], de: x => (x - 182) / 21 } },
    calc: v => ({ n: 2 * v.k + 1 }),
    dib: v => H.noche(150) + H.r(158 - v.k * 21, 38, 24 + v.k * 42, 56, 'velo2', 28) + H.l(12, 66, 328, 66) + lista(15, i => i - 7).map(n => H.c(170 + n * 21, 66, 7, Math.abs(n) > v.k + 0.4 ? 'gris2' : n ? (n > 0 ? 'rojo' : 'azul') : 'oro') + H.t(170 + n * 21, 116, sg(n), Math.abs(n) > v.k + 0.4 ? 's hm' : 's')).join(''),
    lee: (v, c) => `$n = ${c.n}$`, dice: (v, c) => `De ${sg(-v.k)} a ${v.k}: el lazo encierra ${c.n} enteros.`,
  };
  // Tres noches, tres termómetros. La del medio (c) se mueve; r: rayas para comparar.
  const NY = t => 62 - t * 9;
  M['nr-sg-noches'] = {
    alto: 176, v: { a: 0, b: 0, c: 0, m: 0, r: 0 },
    mandos: { c: { et: 'La noche del medio', min: -9, max: 4, paso: 1, cara: 'v', en: v => [170, NY(v.c)], de: (x, y) => (62 - y) / 9 } },
    ...cuenta,
    dib(v) {
      const uno = (x, t, xk, cls) => termo(x, 24, 146, NY(t), xk, t < -0.05 ? 'azul' : 'rojo') + H.r(x + 16, NY(t) - 12, 34, 23, 'hueco', 7) + H.t(x + 33, NY(t) + 4, sg(t), cls);
      return H.noche(176) + H.suelo(152, 176, 'nieve') + nieva(1) + H.l(14, 62, 326, 62, 'lio pun') + H.t(20, 56, '0', 'ho', 'start') + H.f(v.r, H.l(76, NY(v.a), 326, NY(v.a), 'lia pun') + H.l(14, NY(v.b), 260, NY(v.b), 'lia pun'), 'rayas')
        + uno(76, v.a, 'noche1', 'ha') + uno(260, v.b, 'noche3', 'ha') + H.f(v.m, uno(170, v.c, 'noche2', 'ho'), 'medio');
    },
    lee: v => (v.c < v.b && v.c > v.a ? `$${v.a} < ${v.c} < ${v.b}$` : v.c === v.a ? `$${v.c} = ${v.a}$` : `$${Math.min(v.c, v.a)} < ${Math.max(v.c, v.a)}$`),
    dice: v => (v.c >= v.b ? `${sg(v.c)} no es menor que ${sg(v.b)}: todavía hace menos frío.` : v.c <= v.a ? v.c === v.a ? `${sg(v.c)} no es mayor que ${sg(v.a)}: es la misma noche.` : `Te pasaste: con ${sg(v.c)} ya no es mayor que ${sg(v.a)}.` : `${sg(v.c)} queda entre las dos noches.`),
  };
  // Media vuelta por cada signo menos: a, el número; n, cuántos menos hay; k, cuántos se han aplicado.
  const CHX = (v, i) => 170 + (i - v.n / 2) * 34;   // i = 0 … n − 1 menos; i = n, el número
  M['nr-sg-vuelta'] = {
    alto: 184, v: { a: 3, n: 1, k: 0, d: 0 },
    mandos: { k: { et: 'Cuántos menos se han leído', min: 0, max: 3, paso: 1, cara: 'h', inv: [1], en: v => [CHX(v, v.n - v.k), 54], de: (x, y, v) => v.n - ((x - 170) / 34 + v.n / 2), limita: v => v.k <= v.n } },
    ...cuenta,
    dib(v) {
      const U = 32, cy = 120, g = v.k * Math.PI, x = 170 + v.a * U * Math.cos(g), y = cy - Math.abs(v.a * U * Math.sin(g)) * 0.72;
      let s = H.noche(184) + H.l(22, cy, 318, cy) + lista(9, i => i - 4).map(n => H.l(170 + n * U, cy - 4, 170 + n * U, cy + 4, n ? 'li' : 'lio') + H.t(170 + n * U, cy + 21, sg(n), n ? 's hm' : 'ho')).join('');
      s += H.f(v.d, H.p(`M170 ${cy + 28} H${170 + v.a * U} M170 ${cy + 28} H${170 - v.a * U}`, 'lil') + H.t(170 - v.a * U / 2, cy + 42, `${v.a} pasos`, 's hl') + H.t(170 + v.a * U / 2, cy + 42, `${v.a} pasos`, 's hl'), 'pasos');
      s += H.l(170, cy, x, y, 'lio') + H.c(170, cy, 5, 'oro') + H.f(1, H.c(x, y, 12, 'oro') + H.c(x - 4, y - 4, 3.5, 'brillo'), 'disco');
      if (v.d > 0.5) return s;
      for (let i = 0; i <= v.n; i++) { const on = i === v.n || v.n - i <= v.k + 0.01; s += H.f(1, H.r(CHX(v, i) - 14, 8, 28, 28, on ? 'oro' : 'gris2', 7) + `<text class="xt ${on ? 'tinta' : 'ht'} b" x="${CHX(v, i)}" y="28" style="text-anchor:middle">${i < v.n ? '−' : v.a}</text>`, `letra${i}`); }
      return s;
    },
    lee: v => (v.k < 0.5 ? `$${v.a}$` : `$${'-('.repeat(Math.max(0, v.k - 1))}${v.k ? '-' : ''}${v.a}${')'.repeat(Math.max(0, v.k - 1))} = ${v.k % 2 ? -v.a : v.a}$`),
    dice: v => (v.k < 0.5 ? 'Arrastra hacia la izquierda para ir leyendo los menos.' : `${v.k} ${v.k === 1 ? 'media vuelta' : 'medias vueltas'}: el disco está en ${v.k % 2 ? sg(-v.a) : v.a}.`),
  };
  // Un camino con números y alguien que lo recorre. a: de dónde sale; x: dónde va; b: bandera (99 = no hay); modo: qué se escribe.
  const CX = n => 170 + n * 18;
  const trineo = (x, y, izq) => H.g(x, y, 1, `<g transform="scale(${izq ? -1 : 1} 1)">` + H.e(0, 1, 26, 3, 'sombra') + H.p('M-24 -2 H18 Q26 -3 26 -11', 'lio') + H.r(-20, -14, 32, 9, 'barro2', 3) + H.p('M-14 -14 Q-16 -36 -4 -37 Q8 -36 7 -14 Z', 'tela1') + H.p('M-4 -37 Q8 -36 7 -14 H1 Z', 'velo') + H.c(-3, -44, 8, 'piel1') + H.p('M-12 -44 Q-12 -55 -3 -55 Q6 -55 6 -44 Q-3 -49 -12 -44 Z', 'barro2') + H.p('M4 -27 L16 -22', 'brazo tela1') + '</g>', 0, 'trineo');
  const bandera = (x, y, cls, xk) => H.f(1, H.l(x, y, x, y - 40, 'lib') + H.p(`M${x} ${y - 40} L${x + 18} ${y - 33} L${x} ${y - 26} Z`, cls), xk);
  const camino = (v, fig, fondo) => {
    const x = CX(v.x), a = CX(v.a), n = Math.abs(v.x - v.a), d = Math.sign(v.x - v.a), y = 116;
    let s = fondo + (v.b < 90 ? bandera(CX(v.b), y, 'lima', 'meta') : '') + H.l(16, y + 6, 324, y + 6, 'lig') + H.l(a, y + 6, x, y + 6, d < 0 ? 'lia grueso' : 'lio grueso');
    for (let t = -8; t <= 8; t++) s += H.l(CX(t), y + 2, CX(t), y + (t ? 10 : 14), t ? 'lig fino' : 'lig') + `<text class="xt s ${t ? 'tinta' : 'tinta b'}" x="${CX(t)}" y="${y + 30}" style="text-anchor:middle">${sg(t)}</text>`;
    return s + H.f(v.p ?? 1, `<text class="xt tinta" x="${Math.max(50, Math.min(290, (x + a) / 2))}" y="${y + 50}" style="text-anchor:middle">${R(n) ? `${R(n)} ${R(n) === 1 ? 'paso' : 'pasos'}` : ''}</text>`, 'cuantos') + fig(x, y + 2, v.x < v.a - 0.01);
  };
  const LEECAMINO = {
    abs: v => `$|{${v.x}}| = ${Math.abs(v.x)}$`, dist: v => `$\\text{de } {${v.a}} \\text{ a } {${v.x}}: \\ ${Math.abs(v.x - v.a)}$`,
    suma: v => `$${v.a} + ${par(v.x - v.a)} = ${v.x}$`, resta: v => `$${v.a} - ${par(v.a - v.x)} = ${v.x}$`,
  };
  const nevado = H.noche(174) + H.p('M0 100 L46 58 L84 88 L132 40 L180 86 L226 56 L272 92 L312 62 L340 84 V110 H0 Z', 'monte') + H.p('M132 40 L117 55 L126 58 L133 53 L141 60 L148 55 Z M226 56 L213 67 L222 70 L230 66 L240 70 L243 68 Z', 'nieve') + H.suelo(98, 174, 'nieve');
  const carpa = H.g(170, 100, 1, H.p('M-22 0 L0 -34 L22 0 Z', 'oro') + H.p('M0 -34 L22 0 H8 Z', 'velo') + H.p('M-6 0 L0 -20 L6 0 Z', 'hueco'), 0, 'carpa');
  M['nr-sg-trineo'] = {
    alto: 174, v: { a: 0, x: 0, b: 99, modo: 'abs', p: 1 },
    mandos: { x: { et: 'Dónde está el trineo', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta, dib: v => camino(v, trineo, nevado + carpa), lee: v => LEECAMINO[v.modo](v),
    dice: v => (v.x === v.a ? 'Aún no se ha movido.' : `Ha recorrido ${Math.abs(v.x - v.a)} ${Math.abs(v.x - v.a) === 1 ? 'paso' : 'pasos'} hacia la ${v.x > v.a ? 'derecha' : 'izquierda'}.`),
  };
  // Dos vigías saben a qué distancia está el trineo, no de qué lado. c, d: iglesia; e, h: cabaña; r1, r2: se abren las distancias.
  const iglesia = (x, y, on) => H.g(x, y, 0.8, H.r(-12, -34, 40, 34, 'barro') + H.p('M-14 -34 H30 L22 -48 H-10 Z', 'rojo2') + H.r(-14, -54, 16, 54, 'papel') + H.p('M-17 -54 L-6 -80 L5 -54 Z', 'piedra2') + H.r(-10, -44, 8, 11, on ? 'luna' : 'hueco', 3) + H.r(10, -24, 8, 11, on ? 'luna' : 'hueco', 3), 0, 'iglesia');
  const cabana = (x, y, on) => nom(H.casa(x, y, 0.8, 'barro2'), 'cabana') + H.r(x + 9, y - 21, 8, 8, on ? 'luna' : 'hueco', 1);
  M['nr-sg-vigias'] = {
    alto: 176, v: { c: 2, d: 4, e: -5, h: 3, r1: 0, r2: 0, x: 0, tr: 1 },
    mandos: { x: { et: 'Dónde está el trineo', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    calc: v => ({ i: Math.abs(v.x - v.c) === v.d, j: Math.abs(v.x - v.e) === v.h }),
    dib(v, K, c) {
      const y = 116, i = v.tr < 0.5 || Math.abs(Math.abs(v.x - v.c) - v.d) < 0.01, j = v.tr < 0.5 || Math.abs(Math.abs(v.x - v.e) - v.h) < 0.01;
      const brazos = (o, d, r, cls, yy, xk) => H.f(r > 0.01 ? 1 : 0, [-1, 1].map(q => H.p(`M${CX(o)} ${yy} H${CX(o + q * d * r)}`, cls) + H.c(CX(o + q * d * r), yy, 7, cls === 'lio' ? 'oro' : 'verde')).join(''), xk);
      let s = H.noche(176) + H.suelo(98, 176, 'nieve') + iglesia(CX(v.c), 100, i) + cabana(CX(v.e), 100, j) + H.t(CX(v.c) + 2, 24, `a ${v.d}`, 'ho') + H.t(CX(v.e), 40, `a ${v.h}`, 'hl') + H.l(16, y + 6, 324, y + 6, 'lig');
      for (let t = -8; t <= 8; t++) s += H.l(CX(t), y + 2, CX(t), y + (t ? 10 : 14), 'lig fino') + `<text class="xt s tinta" x="${CX(t)}" y="${y + 30}" style="text-anchor:middle">${sg(t)}</text>`;
      return s + brazos(v.c, v.d, v.r1, 'lio', 158, 'brazo1') + brazos(v.e, v.h, v.r2, 'liv', 168, 'brazo2') + H.f(v.tr, trineo(CX(v.x), 118, v.x < 0), 'viajero');
    },
    lee: v => `$|{${v.x}} - ${par(v.c)}| = ${Math.abs(v.x - v.c)} \\qquad |{${v.x}} - ${par(v.e)}| = ${Math.abs(v.x - v.e)}$`,
    dice: (v, c) => (c.i && c.j ? 'Las dos ventanas encendidas.' : c.i ? 'La iglesia dice que sí; la cabaña, que no.' : c.j ? 'La cabaña dice que sí; la iglesia, que no.' : 'Ninguna ventana se enciende: ninguna distancia cuadra.'),
  };
  // Dos patinadores atados: uno en x y el otro siempre en su opuesto.
  M['nr-sg-patines'] = {
    alto: 168, v: { x: 3 },
    mandos: { x: { et: 'Dónde está x', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta,
    dib: v => H.noche(168) + H.p('M0 92 L60 66 L110 90 L190 60 L250 88 L300 70 L340 90 V108 H0 Z', 'monte') + H.suelo(96, 168, 'vidrio') + H.l(170, 22, 170, 118, 'lio pun') + H.l(16, 122, 324, 122, 'lig')
      + lista(17, i => i - 8).map(t => H.l(CX(t), 118, CX(t), 126, 'lig fino') + `<text class="xt s tinta" x="${CX(t)}" y="150" style="text-anchor:middle">${sg(t)}</text>`).join('')
      + nom(H.persona(CX(-v.x), 119, 0.86, { tela: 3, pelo: 'gorro', mano: [v.x > 0 ? 13 : -13, -34] }), 'opuesto') + H.t(CX(-v.x), 42, '−x', 'b hl') + nom(H.persona(CX(v.x), 119, 0.86, { tela: 1, pelo: 'gorro', mano: [v.x > 0 ? -13 : 13, -34] }), 'equis') + H.t(CX(v.x), Math.abs(v.x) < 1 ? 22 : 42, 'x', 'b ha'),
    lee: v => `$x = ${v.x} \\qquad {-x} = ${-v.x || 0}$`, dice: v => (v.x > 0 ? 'x es positivo, así que su opuesto queda bajo cero.' : v.x ? 'x ya es negativo. Mira de qué lado quedó −x.' : 'El 0 es su propio opuesto.'),
  };
  // Loma, Montana: el día que más ha cambiado la temperatura. De tres en tres grados.
  const LY = t => 26 + (12 - t) * 2.35;
  M['nr-sg-loma'] = {
    alto: 190, v: { t: -48 },
    mandos: { t: { et: 'Temperatura', min: -48, max: 12, paso: 3, cara: 'v', en: v => [78, LY(v.t)], de: (x, y) => 12 - (y - 26) / 2.35 } },
    calc: v => ({ d: v.t + 48 }),
    dib(v, K, c) {
      const f = cl(1 - c.d / 57);
      let s = H.noche(190) + H.p('M120 128 L176 70 L214 108 L262 52 L340 124 V150 H120 Z', 'monte') + H.suelo(140, 190) + H.f(f, H.suelo(140, 190, 'nieve') + H.p('M176 70 L160 87 L170 90 L178 84 L188 90 L193 87 Z M262 52 L243 73 L254 78 L264 70 L276 78 L283 71 Z', 'nieve'), 'nieve') + nieva(f) + H.casa(262, 158, 1.05) + H.r(26, 12, 44, 166, 'hueco', 8);
      s += H.f(1 - f, H.p('M136 40 Q160 30 184 40 T232 40 M150 54 Q172 45 194 54 T238 54', 'lio'), 'viento') + termo(78, 26, 167, LY(v.t), 'termo', v.t < 0 ? 'azul' : 'rojo') + [-48, -36, -24, -12, 0, 12].map(k => H.l(60, LY(k), 68, LY(k), k ? 'li' : 'lio') + H.t(54, LY(k) + 4, sg(k), k ? 's hm' : 'ho', 'end')).join('');
      return s + H.l(100, 167, 100, LY(v.t), 'lil') + H.t(110, 184, `${R(v.t) < 0 ? 'bajo cero' : 'sobre cero'}`, `s ${f > 0.4 ? 'tinta' : 'ha'}`, 'start');
    },
    lee: (v, c) => `$\\text{de } {-48} \\text{ a } {${v.t}}: \\ ${c.d}$`, dice: v => (v.t < 0 ? `Va en ${sg(v.t)}. Al 0 le faltan ${-v.t}.` : v.t ? `Ya pasó el 0: va ${v.t} grados arriba.` : 'Llegó al 0. Lo subido hasta aquí son 48.'),
  };
  M['nr-sg-v1'] = hisVueltas([
    () => H.suelo(128, 180, 'nieve') + H.r(150, 92, 120, 38, 'rojo2', 4) + H.r(150, 92, 120, 8, 'nieve', 3) + [168, 198, 228].map(x => H.r(x, 106, 16, 12, 'luna', 2)).join('') + bandera(292, 132, 'azul', 'polo') + termo(62, 36, 138, 126, 'frio', 'azul') + H.t(200, 62, '−89.2°', 'B ha') + nieva(1),
    () => H.p('M0 62 H112 L160 142 H250 L292 70 H340 V166 Q340 180 326 180 H14 Q0 180 0 166 Z', 'barro2') + H.p('M0 62 H112 L118 72 H0 Z', 'agua') + H.p('M148 122 H262 L250 142 H160 Z', 'agua') + H.l(112, 62, 336, 62, 'lio pun') + H.t(326, 54, '0: nivel del mar', 's ho', 'end') + H.l(205, 66, 205, 118, 'lib') + H.t(205, 166, 'mar Muerto: bajo −400 m', ''),
    () => H.suelo(120, 180, 'nieve') + H.g(170, 118, 1.7, H.p('M-34 6 L-28 -30 L24 -34 L34 4 L16 14 H-20 Z', 'vidrio') + H.p('M-20 4 Q-24 -12 -8 -14 Q-2 -24 8 -20 Q20 -18 18 -8 Q14 4 -20 4 Z', 'barro2') + H.p('M-14 4 Q-22 -4 -10 -8 Q0 -6 -4 4 Z', 'barro') + H.c(9, -16, 3.4, 'oro') + H.c(9, -16, 1.6, 'negro') + H.p('M-24 -4 L-20 -24 L-8 -26 L-16 -4 Z', 'brillo'), 0, 'rana') + nieva(1),
    () => H.p('M0 120 L70 62 L140 112 L220 54 L340 124 V166 Q340 180 326 180 H14 Q0 180 0 166 Z', 'monte') + H.suelo(132, 180, 'hoja2') + [[92, 158, 1], [236, 166, 1.2]].map(([x, y, s], i) => H.g(x, y, s, H.r(-9, -54, 18, 54, 'barro2', 6) + H.r(1, -54, 8, 54, 'velo', 6) + [-70, -46, -22, 0, 22, 46, 70].map(a => `<g transform="translate(0 -54) rotate(${a})">${H.e(0, -17, 5, 18, 'nieve')}</g>`).join('') + H.c(0, -56, 7, 'oro'), 0, `frailejon${i}`)).join('') + H.t(166, 34, 'madrugada: bajo cero', 's'),
  ]);

  xpNarra('ari-signos-1', {
    historia: simMira('nr-sg-celsius', 'Esta es la historia de un termómetro que contaba **al revés**.', {}, [
      ['Upsala, Suecia, 1742. Anders Celsius quiere un termómetro que diga lo mismo en todas partes.', {}],
      ['Escoge dos marcas que cualquiera puede repetir: el agua que hierve y el agua que se congela.', { marcas: 1 }],
      ['Entre las dos pone cien grados. Pero los escribe así: 0 donde hierve, 100 donde se congela.', { lab: 1 }],
      ['Con su escala, el frío hace crecer el número.', { t: 12, lee: 1 }],
      ['Hoy la usamos volteada. Y entonces, ¿qué número le toca al frío que pasa del cero?', { flip: 1, t: -10, q: 1 }],
    ], 'Al voltear la escala hicieron falta números **del otro lado del cero**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-sg-vieja', 'Empieza con una **resta**. Una tarde, el termómetro de Celsius marcó **85**. Lleva el mercurio hasta ahí.',
      { v: { k: 40 }, hasta: (c, v) => v.k === 85, sol: { k: 85 }, predice: { q: '¿Cuánto marcaría uno de hoy?', ops: ['85', '25', '15'], bien: 2, porque: 'Le faltaban 15 para el hielo, que hoy es el 0: 100 − 85 = 15.' } }, 'Las dos escalas miden el mismo calor, contado desde puntas opuestas.')),
    ideas: [
      ['Bajo cero', ['sg-altura'],
        simMira('nr-sg-termo', 'En el termómetro de hoy, el **0** es la frontera donde el agua se congela. ¿Y si hace más frío?', { t: 4, l: 1 }, [
          ['Por encima del cero contamos como siempre: cuatro grados.', {}, '$4$'],
          ['Cae la noche y el mercurio baja al 0. El charco empieza a volverse hielo.', { t: 0 }, '$0$'],
          ['Sigue el frío y el mercurio sigue bajando: cinco marcas más.', { t: -5 }, '$-5$'],
          ['Son cinco grados bajo cero. Se escribe con un menos y se lee «menos cinco».', {}, '$-5$'],
          ['Ese menos no resta nada: dice de qué lado del cero estás.', { z: 1 }, '$-5 \\qquad +5$'],
        ], '**Negativo**: bajo cero, con signo menos. **Positivo**: sobre cero, sin signo o con +.'),
        simHaz('nr-sg-roca', 'En 1731 Celsius mandó tallar una raya en una roca de focas, a ras del mar: ese es el **0**. Lleva la foca a **4 metros bajo** la raya.',
          { hasta: (c, v) => v.t === -4, sol: { t: -4 }, predice: { q: 'El pez está en −7. ¿Quién queda más hondo?', ops: ['La foca', 'El pez', 'Igual'], bien: 1, porque: 'La foca queda en −4. El −7 está más abajo: más lejos de la raya.' } }, 'Bajo la raya, menos. Cuatro metros abajo es $-4$.')],
      ['La recta', ['recta-muda'],
        simMira('nr-sg-acuesta', 'Un termómetro **acostado** sirve para ubicar cualquier número con signo.', {}, [
          ['Aquí está de pie, con el 0 en la mitad.', {}],
          ['Se acuesta: lo de arriba queda a la derecha y lo de abajo, a la izquierda.', { g: 1 }],
          ['Es la recta numérica. Negativos a la izquierda del 0, positivos a la derecha.', { z: 1 }],
          ['El −4 está a cuatro pasos del 0, hacia la izquierda. El 0 no cuenta como paso.', { x: -4, f: 1 }, '$-4$'],
          ['Todos juntos, con el 0, son los números enteros.', { x: 0 }, '$\\ldots, -2, -1, 0, 1, 2, \\ldots$'],
        ], 'El signo dice **hacia dónde**; la cifra, **cuántos pasos** desde el 0.'),
        simHaz('nr-sg-acuesta', 'A esta recta se le borraron casi todos los números. Lleva la ficha al **−6**.',
          { v: { g: 1, f: 1, muda: 1 }, hasta: (c, v) => v.x === -6, sol: { x: -6 }, predice: { q: '¿A cuántas marcas del 3 queda?', ops: ['3', '6', '9'], bien: 2, porque: 'Del 3 al 0 hay 3 marcas y del 0 al −6, otras 6: son 9.' } }, 'Seis pasos a la izquierda del 0: ahí vive el $-6$.'),
        xpLazo('alg-0a', simHaz('nr-sg-lazo', 'Los enteros forman un **conjunto**. Agranda el lazo hasta encerrar todos los que van de **−5 a 5**.',
          { hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: '¿Cuántos elementos tendrá?', ops: ['10', '11', '5'], bien: 1, porque: 'Cinco negativos, cinco positivos y el 0, que también es entero.' } }, 'El 0 no es positivo ni negativo, pero **sí** es entero.'))],
      ['Quién es menor', ['sg-orden'],
        simMira('nr-sg-noches', 'En Upsala se anota el clima desde 1722. Compara dos noches: **−8** y **−3** grados.', {}, [
          ['La primera noche, el mercurio baja ocho marcas.', { a: -8 }, '$-8$'],
          ['La segunda baja solo tres. Hizo menos frío.', { b: -3 }, '$-3$'],
          ['Menor es el que queda más abajo; en la recta, más a la izquierda.', { r: 1 }, '$-8 < -3$'],
          ['El signo < se lee «es menor que» y su punta señala al menor.', {}, '$-8 < -3$'],
          ['Ojo: 8 es mayor que 3, pero bajo cero se voltea. Y 2 es mayor que los dos.', { m: 1, c: 2 }, '$-8 < -3 < 2$'],
        ], 'Entre dos negativos es menor **el que está más lejos del 0**.'),
        simHaz('nr-sg-noches', 'Busca una noche **más fría que −6**, pero **menos fría que −8**. Mueve el termómetro del medio.',
          { v: { a: -8, b: -6, c: -2, m: 1, r: 1 }, hasta: (c, v) => v.c === -7, sol: { c: -7 }, predice: { q: '¿Cuál sirve?', ops: ['−5', '−7', '7'], bien: 1, porque: '−7 está debajo de −6 y encima de −8. El −5 es menos frío que −6.' } }, '$-8 < -7 < -6$: de más frío a menos frío.')],
      ['El opuesto', ['sg-espejo'],
        simMira('nr-sg-vuelta', 'Los suecos voltearon la escala. También se puede **voltear un número** alrededor del 0.', { a: 3, n: 1 }, [
          ['El disco está en 3, a la derecha del 0.', {}, '$3$'],
          ['Media vuelta alrededor del 0 y cae en −3. Ese es el opuesto de 3.', { k: 1 }, '$-3$'],
          ['Los dos quedan a tres pasos del 0, en lados contrarios.', { d: 1 }],
          ['¿Y el opuesto de −3? Otra media vuelta: regresa al 3.', { d: 0, n: 2, k: 2 }, '$-(-3) = 3$'],
          ['Un menos delante de un paréntesis pide el opuesto de lo que hay adentro.', {}, '$-(-3) = 3$'],
        ], 'Cada menos es **media vuelta**: cambia de lado y conserva la distancia al 0.'),
        simHaz('nr-sg-vuelta', 'Aquí hay **tres** menos: **−(−(−4))**. Léelos de adentro hacia afuera, arrastrando hacia la izquierda.',
          { v: { a: 4, n: 3, k: 0 }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Dónde termina el disco?', ops: ['En −4', 'En 4', 'En −12'], bien: 0, porque: 'Tres medias vueltas: −4, luego 4, luego −4. La distancia no crece.' } }, 'Vueltas impares, del otro lado; vueltas pares, donde empezó.')],
      ['El valor absoluto', ['sg-gemelos'],
        simMira('nr-sg-trineo', 'En 1736 Celsius viajó a Laponia para medir la Tierra. Un trineo no sabe de signos: cuenta **pasos**.', {}, [
          ['El campamento es el 0. El trineo sale hacia la derecha y llega al 6.', { x: 6 }, '$6$'],
          ['Otro día va a la izquierda y llega al −6. También recorrió seis pasos.', { x: -6 }, '$-6$'],
          ['Esa distancia al 0 es el valor absoluto. Se escribe entre dos rayitas.', {}, '$|{-6}| = 6$'],
          ['Una distancia no puede ser negativa: el resultado nunca lleva menos.', { x: 6 }, '$|6| = 6$'],
          ['Y si no se mueve, no recorre nada.', { x: 0 }, '$|0| = 0$'],
        ], 'Valor absoluto: **distancia al 0**. Lo comparten un número y su opuesto.'),
        simHaz('nr-sg-trineo', 'El trineo está en **3**. Llévalo al lado **izquierdo**, un paso más lejos del campamento que ahora.',
          { v: { x: 3 }, hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: '¿En qué número quedará?', ops: ['2', '−2', '−4'], bien: 2, porque: '|3| = 3 y |−4| = 4. Está más lejos del 0, aunque −4 es menor que 3.' } }, '$-4 < 3$, pero $|{-4}| > |3|$: menor no es lo mismo que más cerca.')],
      ['La distancia', ['sg-pasos-entre', 'dos-radares'],
        simMira('nr-sg-trineo', '¿Y la distancia entre dos lugares que **no** son el campamento? También se cuenta en pasos.', { a: -4, x: -4, b: 3, modo: 'dist' }, [
          ['El trineo está en −4 y quiere llegar a la bandera, en 3.', {}],
          ['Primero llega al 0: cuatro pasos.', { x: 0 }, '$4$'],
          ['Después sigue hasta el 3: tres más. En lados distintos, se suman.', { x: 3 }, '$4 + 3 = 7$'],
          ['Ahora de −8 a −2, los dos del mismo lado.', { a: -8, x: -8, b: -2 }],
          ['Ahí se restan: ocho menos dos son seis pasos.', { x: -2 }, '$8 - 2 = 6$'],
        ], 'Lados distintos del 0: se **suman** las distancias. Mismo lado: se **restan**.'),
        xpLazo('ari-operar-2', simHaz('nr-sg-trineo', 'El trineo está en **−5** y la bandera, en **4**. Llévalo hasta ella.',
          { v: { a: -5, x: -5, b: 4, modo: 'dist' }, hasta: (c, v) => v.x === 4, sol: { x: 4 }, predice: { q: '¿Cuántos pasos dará?', ops: ['1', '9', '8'], bien: 1, porque: 'Cinco hasta el 0 y cuatro más: 5 + 4 = 9. Restar valdría en el mismo lado.' } }, 'El 0 parte el camino en dos tramos que se **suman**.')),
        simMira('nr-sg-vigias', 'Hay niebla. Dos vigías oyen el trineo y saben **a qué distancia** está, pero no de qué lado.', { c: 3, d: 4, e: -3, h: 2, tr: 0 }, [
          ['La iglesia está en el 3 y oye el trineo a 4 pasos.', {}],
          ['Puede estar a la izquierda o a la derecha: en −1 o en 7.', { r1: 1 }, '$-1 \\quad \\text{o} \\quad 7$'],
          ['La cabaña está en el −3 y lo oye a 2 pasos: en −5 o en −1.', { r2: 1 }, '${-5} \\quad \\text{o} \\quad {-1}$'],
          ['Solo el −1 aparece en las dos listas. Ahí está.', { x: -1, tr: 1 }, '$-1$'],
        ], 'Una distancia deja **dos** lugares. La segunda decide cuál es.'),
        xpLazo('alg-0c', simHaz('nr-sg-vigias', 'La iglesia, en 2, lo oye a **4**; la cabaña, en −5, a **3**. Mueve el trineo hasta que las **dos** ventanas se enciendan.',
          { v: { x: 0 }, hasta: c => c.i && c.j, sol: { x: -2 }, predice: { q: '¿Cuántos lugares cumplen las dos?', ops: ['Cuatro', 'Dos', 'Uno'], bien: 2, porque: '{−2, 6} y {−8, −2} solo comparten el −2: es su intersección.' } }, 'Cumplir las dos pistas es estar en la **intersección**.'))],
    ],
    aparece: simMira('nr-sg-v1', 'En cuanto hay un **punto de partida**, aparecen números a los dos lados.', {}, [
      ['Base Vostok, Antártida, 1983: la temperatura del aire más baja que se ha medido en la Tierra.', {}, '$-89.2^{\\circ}$'],
      ['La orilla del mar Muerto queda a más de 400 metros por debajo del nivel del mar.', { s: 1 }, '$-400$'],
      ['La rana de bosque pasa el invierno bajo cero, medio congelada. En primavera vuelve a saltar.', { s: 2 }],
      ['En un páramo de Colombia puede helar de madrugada y hacer sol a mediodía. Los frailejones viven así.', { s: 3 }],
    ], 'Temperaturas, alturas, pisos o deudas: primero se decide dónde está el **0**.'),
    error: simHaz('nr-sg-patines', 'Error común: creer que **−x** siempre es negativo. Los patinadores van en **x** y en su opuesto, **−x**. Mueve x hasta que **−x valga 5**.',
      { hasta: (c, v) => v.x === -5, sol: { x: -5 }, predice: { q: '¿Puede −x ser positivo?', ops: ['Nunca', 'Sí, si x < 0', 'Solo si x = 0'], bien: 1, porque: '−x es el opuesto de x. Si x = −5, entonces −x = −(−5) = 5.' } }, '$-x$ se lee «el opuesto de x», no «un negativo».'),
    problema: simHaz('nr-sg-loma', 'Loma, Montana, enero de 1972. Un viento cálido subió la temperatura de **−48** a **9** grados en **un solo día**. Hazlo tú.',
      { hasta: (c, v) => v.t === 9, sol: { t: 9 }, predice: { q: '¿Cuántos grados subió?', ops: ['39', '48', '57'], bien: 2, porque: '48 hasta el 0 y 9 más: 57 grados. Es la distancia entre −48 y 9.' } }, 'Es el mayor cambio en 24 horas que se ha medido: $48 + 9 = 57$.'),
    final: simMira('nr-sg-celsius', 'Volvamos a **Upsala**. Ya sabes qué número le toca al frío que pasa del cero.', { marcas: 1, lab: 1, t: 12, lee: 1 }, [
      ['Celsius murió en 1744 sin ver su escala volteada.', {}],
      ['Poco después ya se usaba al derecho. Nadie sabe con certeza a quién se le ocurrió.', { flip: 1 }],
      ['Con el hielo en 0, una noche de invierno queda del otro lado: es negativa.', { t: -10 }, '$-10$'],
      ['La sorpresa: en la escala de Celsius esa misma noche no lleva ningún menos.', { flip: 0 }, '$110$'],
      ['El frío es el mismo. El signo depende de dónde pongas el cero.', { flip: 1 }, '$-10$'],
    ], 'Un negativo no es «menos que nada»: está **al otro lado** del punto que elegiste.'),
    cierre: 'El signo dice el lado del cero y el valor absoluto, la distancia. Más a la izquierda, menor.',
  });


  // ==================================================================================== ari-signos-2 · las varillas rojas y negras
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${x}" y="${y}" style="text-anchor:${a}">${s}</text>`;
  const varilla = (x, y, cls, o, xk) => H.f(o, H.r(x - 4, y, 8, 44, cls, 4) + H.r(x - 2, y + 4, 2, 34, 'velo2', 1), xk);
  // Animales de feria. El origen, entre las patas.
  const buey = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 25, 3, 'sombra') + H.p('M-17 -14 V0 M-9 -12 V0 M8 -12 V0 M15 -14 V0', 'pierna') + H.p('M-23 -29 Q-23 -36 -14 -36 H12 Q22 -36 21 -24 Q20 -11 10 -11 H-14 Q-23 -12 -23 -29 Z', 'barro2') + H.p('M-23 -29 Q-31 -24 -28 -12', 'lin') + H.p('M14 -34 Q16 -44 25 -42 L34 -31 Q35 -24 28 -24 Q19 -24 14 -34 Z', 'barro2') + H.e(32, -28, 4, 4, 'piel1') + H.p('M20 -42 Q17 -51 25 -53 M27 -41 Q30 -49 36 -47', 'lib') + H.c(25, -35, 1.6, 'negro'), 0, xk);
  const oveja = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 18, 3, 'sombra') + H.p('M-9 -10 V0 M8 -10 V0', 'pierna') + [[-11, -17], [-4, -23], [5, -23], [11, -16], [0, -13], [-6, -12], [7, -11]].map(([a, b]) => H.c(a, b, 8, 'nieve')).join('') + H.e(18, -22, 6, 7, 'pelo') + H.c(20, -23, 1.2, 'nieve'), 0, xk);
  const cerdo = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 18, 3, 'sombra') + H.p('M-10 -8 V0 M9 -8 V0', 'pierna') + H.e(0, -15, 18, 11, 'rojo') + H.p('M10 -23 L13 -31 L18 -23 Z', 'rojo2') + H.c(15, -17, 8, 'rojo') + H.e(22, -15, 3.5, 4.5, 'rojo2') + H.c(16, -20, 1.4, 'negro') + H.p('M-18 -17 Q-25 -20 -22 -25', 'lir'), 0, xk);
  // Liu Hui: túnica larga y moño.
  const liu = (x, y, s, mano) => nom(H.persona(x, y, s, { tela: 3, mano }), 'liu') + H.g(x, y, s, H.p('M-11 -30 L11 -30 L16 -2 H-16 Z', 'tela3') + H.p('M0 -30 L11 -30 L16 -2 H4 Z', 'velo') + H.c(0, -78, 5, 'pelo') + H.l(-8, -78, 8, -78, 'lio'), 0, 'tunica');
  const VX = i => 36 + i * 22;
  // La mesa de cálculo: r rojas arriba, n negras abajo, q parejas anuladas.
  const mesa = (cuerpo, alto = 176) => H.r(0, 0, 340, alto, 'barro2', 14) + H.r(12, 4, 316, 6, 'velo', 3) + H.r(12, 14, 316, alto - 28, 'papel', 8) + cuerpo;
  M['nr-sg-varillas'] = {
    alto: 176, v: { r: 0, n: 0, q: 0, modo: 'suma', a: 0 },
    mandos: {
      r: { et: 'Varillas rojas', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.r), 48], de: x => (x - 36) / 22 },
      n: { et: 'Varillas negras', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.n), 124], de: x => (x - 36) / 22, limita: v => v.modo !== 'resta' || v.n <= 5 },
      q: { et: 'Parejas anuladas', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.q) - 11, 86], de: x => (x - 25) / 22, limita: v => v.q <= Math.min(v.r, v.n) },
    },
    calc: v => ({ t: v.r - v.n }),
    dib: v => mesa(H.l(24, 86, 316, 86, 'lig pun')
      + lista(11, i => varilla(VX(i), 26, 'rojo', cl(v.r - i) * (1 - 0.86 * cl(v.q - i)), `ro${i}`)).join('') + lista(11, i => varilla(VX(i), 102, 'negro', cl(v.n - i) * (1 - 0.86 * cl(v.q - i)), `ne${i}`)).join('')
      + H.f(cl(v.r) * cl(v.r - v.q + 0.2), tinta(306, 54, R(v.r - v.q) ? `+${R(v.r - v.q)}` : '0', 'b'), 'cr') + H.f(cl(v.n) * cl(v.n - v.q + 0.2), tinta(306, 130, R(v.n - v.q) ? `−${R(v.n - v.q)}` : '0', 'b'), 'cn')),
    lee: (v, c) => (v.modo === 'resta' ? (v.n === 5 ? `$${c.t}$` : `$${v.a} - (-${5 - v.n}) = ${c.t}$`) : !v.r ? `$${-v.n || 0}$` : !v.n ? `$${v.r}$` : v.q === Math.min(v.r, v.n) ? `$${v.r} + (-${v.n}) = ${c.t}$` : `$${v.r} + (-${v.n})$`),
    dice: v => (v.modo === 'resta' ? (v.n ? `Has sacado ${5 - v.n} ${v.n === 4 ? 'negra' : 'negras'} de la mesa.` : 'Ya no quedan negras: solo rojas.') : !v.r ? (v.n === 1 ? '1 negra: salió 1.' : `${v.n} negras: salieron ${v.n}.`) : v.q < Math.min(v.r, v.n) ? 'Todavía queda una roja frente a una negra.' : 'Ya no quedan parejas: lo que sobra es el resultado.'),
  };
  // Diez varillas en fila: k rojas y las demás negras, unidas por parejas.
  M['nr-sg-diez'] = {
    alto: 168, v: { k: 6 },
    mandos: { k: { et: 'Cuántas son rojas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [38 + v.k * 26.4, 126], de: x => (x - 38) / 26.4 } },
    calc: v => ({ t: 2 * v.k - 10, p: Math.min(v.k, 10 - v.k) }),
    dib(v) {
      const X = i => 51.2 + i * 26.4, p = Math.min(v.k, 10 - v.k);
      return mesa(lista(10, i => varilla(X(i), 68, 'negro', 1, `b${i}`) + varilla(X(i), 68, 'rojo', cl(v.k - i), `a${i}`)).join('')
        + lista(5, j => { const c = 38 + v.k * 26.4, d = 13.2 + j * 26.4; return H.f(cl(p - j), H.p(`M${c - d} 64 C${c - d} ${56 - j * 7} ${c + d} ${56 - j * 7} ${c + d} 64`, 'liv'), `par${j}`); }).join(''), 168);
    },
    lee: (v, c) => `$${v.k} + (${v.k === 10 ? 0 : -(10 - v.k)}) = ${c.t}$`, dice: (v, c) => `${c.p} ${c.p === 1 ? 'pareja se anula' : 'parejas se anulan'} y ${c.t ? `sobran ${Math.abs(c.t)} ${c.t > 0 ? 'rojas' : 'negras'}` : 'no sobra nada'}.`,
  };
  // La historia: el mercado, la mesa y Liu Hui.
  M['nr-sg-mercado'] = historia({
    alto: 184, v: { r: 0, n: 0, q: 0, b: 0, c: 0, l: 0, libro: 0, eu: 0, hoy: 0 },
    dib: v => H.noche(184) + H.p('M0 92 L50 58 L96 84 L150 48 L206 86 L262 56 L340 90 V130 H0 Z', 'monte') + H.suelo(108, 184, 'hoja2')
      + H.g(66, 112, 1, H.r(-34, -40, 6, 40, 'barro2') + H.r(28, -40, 6, 40, 'barro2') + H.p('M-52 -38 Q-34 -44 -24 -62 H24 Q34 -44 52 -38 Z', 'rojo2') + H.p('M-24 -62 H24 L20 -67 H-20 Z', 'oro') + H.r(-28, -20, 56, 20, 'barro'), 0, 'puesto')
      + H.f(v.b, oveja(40, 116, 0.8, 'ov1') + oveja(82, 118, 0.8, 'ov2'), 'vende') + H.f(v.c, buey(156, 120, 0.8, 'bu'), 'compra') + H.f(v.l, liu(292, 130, 1.12, [-24, -30]), 'sabio')
      + H.f(v.libro, H.r(196, 24, 64, 46, 'papel', 4) + [34, 44, 54].map(y => H.l(204, y, 252, y, 'lig fino')).join('') + H.t(228, 86, 'año 263', 's ho'), 'pagina')
      + H.f(v.eu, H.r(186, 18, 80, 56, 'oro', 4) + tinta(226, 42, '−2 ?', 'b') + tinta(226, 62, '«absurdo»', 's') + H.t(226, 88, 'siglo XVI', 's ho'), 'europa')
      + H.f(v.hoy, H.r(178, 12, 96, 64, 'nieve', 9) + tinta(226, 32, 'tu saldo', 's') + H.r(188, 40, 76, 26, 'rojo2', 6) + H.t(226, 59, '−200', 'b') + H.t(226, 90, 'hoy', 's ho'), 'banco')
      + H.r(84, 128, 196, 52, 'barro2', 6) + H.r(90, 132, 184, 44, 'papel', 4)
      + lista(7, i => H.f(cl(v.r - i) * (1 - 0.86 * cl(v.q - i)), H.r(102 + i * 24, 135, 6, 18, 'rojo', 3), `r${i}`) + H.f(cl(v.n - i) * (1 - 0.86 * cl(v.q - i)), H.r(102 + i * 24, 156, 6, 18, 'negro', 3), `n${i}`)).join(''),
  });
  // Un camino de mercado con números: hacia la derecha se gana, hacia la izquierda se gasta.
  const feria = H.noche(174) + H.p('M0 96 Q50 52 104 88 Q156 44 212 86 Q270 50 340 92 V110 H0 Z', 'monte') + H.suelo(96, 174, 'papel') + H.g(170, 98, 0.8, H.r(-22, -26, 44, 26, 'barro') + H.p('M-36 -24 Q-22 -30 -16 -44 H16 Q22 -30 36 -24 Z', 'rojo2') + H.r(-6, -18, 12, 18, 'hueco'), 0, 'casita');
  const mercader = (x, y, izq) => nom(H.persona(x, y, 0.82, { tela: 1, pelo: 'gorro', mano: [izq ? -20 : 20, -34] }), 'mercader') + H.g(x + (izq ? -17 : 17), y - 22, 1, H.p('M-6 0 Q-9 -10 -2 -13 H2 Q9 -10 6 0 Z', 'oro') + H.l(-3, -12, 3, -12, 'lin'), 0, 'bolsa');
  M['nr-sg-feria'] = {
    alto: 174, v: { a: 0, x: 0, b: 99, modo: 'suma', p: 1 },
    mandos: { x: { et: 'Dónde está el mercader', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta, dib: v => camino(v, mercader, feria), lee: v => LEECAMINO[v.modo](v),
    dice: v => (v.x === v.a ? `El mercader sale de ${sg(v.a)}.` : `${Math.abs(v.x - v.a)} ${Math.abs(v.x - v.a) === 1 ? 'paso' : 'pasos'} hacia la ${v.x > v.a ? 'derecha' : 'izquierda'}: llega a ${sg(v.x)}.`),
  };
  // Tres pisos: cada ladrillo es la suma de los dos de abajo.
  M['nr-sg-ladrillos'] = {
    alto: 176, v: { a: 3, b: -7, c: 0 },
    mandos: { c: { et: 'El ladrillo de abajo a la derecha', min: -7, max: 7, paso: 1, cara: 'v', en: v => [300, 88 - v.c * 8], de: (x, y) => (88 - y) / 8 } },
    calc: v => ({ d: v.a + v.b, e: v.b + v.c, t: v.a + 2 * v.b + v.c }),
    dib(v) {
      const L = (x, y, n, xk, cls) => H.f(1, H.r(x - 36, y, 72, 38, cls, 5) + H.r(x - 36, y, 72, 7, 'velo2', 5) + tinta(x, y + 26, sg(n), 'b'), xk);
      return H.noche(176) + H.suelo(152, 176, 'hoja2') + L(66, 114, v.a, 'l1', 'barro') + L(142, 114, v.b, 'l2', 'barro') + L(218, 114, v.c, 'l3', 'oro') + L(104, 72, v.a + v.b, 'l4', 'barro') + L(180, 72, v.b + v.c, 'l5', 'barro') + L(142, 30, v.a + 2 * v.b + v.c, 'l6', 'barro')
        + H.l(300, 32, 300, 144, 'li') + H.l(292, 88, 308, 88, 'lio') + H.t(322, 92, '0', 's ho') + H.t(322, 38, '7', 's hm') + H.t(322, 146, '−7', 's hm');
    },
    lee: (v, c) => `$${c.d} + ${par(c.e)} = ${c.t}$`, dice: (v, c) => `Arriba a la derecha queda ${sg(c.e)}, y en la cima, ${sg(c.t)}.`,
  };
  // El cuadrado del río Luo sobre el caparazón. d: lo que se resta a cada casilla; x: la casilla que falta; m: qué se ilumina.
  const LUO = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  M['nr-sg-luo'] = {
    alto: 184, v: { d: 7, x: 3, f: 1, m: 0, t: 1 },
    mandos: { x: { et: 'La casilla que falta', min: -7, max: 5, paso: 1, cara: 'v', en: v => [300, 82 - v.x * 9], de: (x, y) => (82 - y) / 9 } },
    calc: v => ({ s: 8 - v.d + 1 - v.d + v.x }),
    dib(v) {
      let s = H.noche(184) + H.suelo(140, 184, 'agua2') + H.p('M10 160 Q40 154 70 160 T130 160 M210 172 Q240 166 270 172 T330 172', 'lib fino') + H.g(150, 94, 1, H.e(-62, -52, 18, 11, 'hoja') + H.e(62, -52, 18, 11, 'hoja') + H.e(-62, 58, 18, 11, 'hoja') + H.e(62, 58, 18, 11, 'hoja') + H.p('M66 -14 Q88 -26 100 -12 Q106 6 90 12 Q76 14 66 12 Z', 'hoja') + H.c(93, -6, 2.4, 'negro') + H.r(-76, -74, 152, 148, 'hoja2', 46) + H.r(-70, -68, 140, 136, 'velo', 42), 0, 'caparazon');
      s += H.f(cl(v.m), H.r(92, 38, 116, 40, 'oro', 8), 'fila');
      LUO.forEach((n, i) => { const x = 112 + (i % 3) * 38, y = 58 + ((i / 3) | 0) * 38, u = i === 8 && v.f > 0.5; s += H.r(x - 17, y - 17, 34, 34, u ? 'oro' : 'papel', 5) + tinta(x, y + 6, sg(u ? v.x : n - v.d), 'b'); });
      return s + H.f(v.t, H.t(38, 62, `suma ${sg(15 - 3 * v.d)}`, 's ho') + H.t(38, 100, `suma ${sg(15 - 3 * v.d)}`, 's hm') + H.t(38, 138, `suma ${sg(v.f > 0.5 ? 9 - 2 * v.d + v.x : 15 - 3 * v.d)}`, 's hm'), 'sumas') + H.f(v.f, H.l(300, 37, 300, 145, 'li') + H.l(292, 82, 308, 82, 'lio') + H.t(324, 86, '0', 's ho'), 'regla');
    },
    lee: (v, c) => `$1 - 6 + ${par(v.x)} = ${c.s}$`, dice: (v, c) => (c.s === -6 ? 'Esa fila ya suma lo mismo que las otras.' : `Esa fila suma ${sg(c.s)}: ${c.s > -6 ? 'le sobra' : 'le falta'}.`),
  };
  // El problema del libro: 6 ovejas y 8 cerdos vendidos; b bueyes comprados.
  M['nr-sg-bueyes'] = {
    alto: 190, v: { b: 0 },
    mandos: { b: { et: 'Cuántos bueyes compra', min: 0, max: 5, paso: 1, cara: 'h', en: v => [96 + v.b * 46, 166], de: x => (x - 96) / 46 } },
    calc: v => ({ m: 5400 - 1200 * v.b }),
    dib(v, K, c) {
      const y0 = 128, h = c.m * 0.0165;
      return H.noche(190) + H.suelo(148, 190, 'hoja2') + H.r(24, 26, 38, 124, 'hueco', 6) + (h >= 0 ? H.r(30, y0 - h, 26, h, 'rojo', 3) : H.r(30, y0, 26, -h * 1.6, 'gris', 3)) + H.l(18, y0, 68, y0, 'lio') + H.t(76, y0 + 4, '0', 's ho', 'start') + H.t(43, 20, sg(c.m), c.m < 0 ? 'ha' : 'ho')
        + H.t(214, 20, 'vendió', 's hm') + lista(6, i => oveja(100 + i * 18, 52, 0.52, `o${i}`)).join('') + lista(8, i => cerdo(212 + i * 15.6, 52, 0.5, `c${i}`)).join('') + H.t(214, 78, 'compra', 's hm')
        + lista(5, i => H.f(cl(v.b - i), buey(118 + i * 46, 146, 0.72, `b${i}`), `buey${i}`)).join('') + H.l(96, 166, 326, 166, 'li');
    },
    lee: (v, c) => `$5400 - 1200 \\cdot ${v.b} = ${c.m}$`, dice: (v, c) => (c.m < 0 ? `Gastó más de lo que tenía: le faltan ${-c.m}.` : `Le quedan ${c.m} monedas.`),
  };
  M['nr-sg-v2'] = hisVueltas([
    () => [30, 52, 74].map(r => H.p(`M${120 - r} 92 A${r} ${r} 0 1 0 ${120 + r} 92 A${r} ${r} 0 1 0 ${120 - r} 92`, 'li fino')).join('') + H.c(120, 92, 17, 'rojo') + tinta(120, 98, '+17') + [[30, 2, 0.4], [52, 8, 0.2], [74, 8, 0.5]].map(([r, n, g]) => lista(n, i => H.c(R(120 + r * Math.cos(g + i * 2 * Math.PI / n)), R(92 + r * Math.sin(g + i * 2 * Math.PI / n)), 5, 'azul')).join('')).join('') + H.t(264, 76, '18 electrones', 'ha') + H.t(264, 100, '17 protones', 'hr') + H.t(264, 128, 'carga −1', 'b ho'),
    () => H.suelo(104, 180, 'hoja2') + H.p('M204 104 V44 H314 V104', 'lib grueso') + lista(6, i => H.l(218 + i * 17, 46, 218 + i * 17, 102, 'li fino')).join('') + lista(3, i => H.l(206, 60 + i * 15, 312, 60 + i * 15, 'li fino')).join('') + H.c(238, 84, 9, 'nieve') + H.p('M238 79 L243 83 L241 89 H235 L233 83 Z', 'negro') + H.r(26, 30, 142, 62, 'hueco', 8) + H.t(62, 52, 'a favor', 's hm') + H.t(132, 52, 'en contra', 's hm') + H.t(62, 80, '3', 'B hr') + H.t(132, 80, '5', 'B ha') + H.t(97, 140, 'diferencia: −2', 'b'),
    () => H.p('M0 180 V120 L70 50 L118 84 L176 28 L246 96 L290 74 L340 112 V180 Z', 'monte') + H.p('M176 28 L132 70 Q150 82 146 104 Q150 134 190 150 Q230 158 236 140 Q206 122 212 96 Q222 84 224 75 Z', 'vidrio') + H.p('M176 28 L150 53 Q166 62 180 56 Q196 50 204 56 Z', 'nieve') + H.l(166, 80, 176, 92, 'lin') + H.l(172, 108, 186, 116, 'lin') + H.p('M236 146 Q262 158 292 154 T340 164', 'lia grueso') + H.t(74, 34, 'gana nieve', 's hr') + H.t(282, 134, 'pierde agua', 's ha') + nieva(1),
    () => H.suelo(96, 180, 'tierra2') + H.r(104, 18, 112, 156, 'gris2', 4) + lista(6, i => i).map(i => H.l(104, 18 + 26 * (i + 1), 216, 18 + 26 * (i + 1), 'lin') + H.t(92, 36 + 26 * i, sg(2 - i), i === 2 ? 'ho' : 's hm', 'end')).join('') + H.r(168, 18, 26, 156, 'hueco') + H.r(170, 148, 22, 24, 'oro', 3) + H.r(118, 24, 12, 13, 'luna', 2) + H.r(142, 24, 12, 13, 'luna', 2) + H.r(118, 50, 12, 13, 'luna', 2) + H.p('M234 82 V36 M228 44 L234 34 L240 44', 'lir') + H.p('M258 36 V160 M252 152 L258 162 L264 152', 'lia') + H.t(234, 24, '+2', 'hr') + H.t(278, 104, '−5', 'ha', 'start'),
  ]);

  xpNarra('ari-signos-2', {
    historia: simMira('nr-sg-mercado', 'Antes del signo menos, alguien ya sumaba negativos… con **palitos de dos colores**.', {}, [
      ['China, hace casi dos mil años. Las cuentas del mercado se hacen con varillas sobre una mesa.', {}],
      ['Rojas para lo que entra al vender.', { b: 1, r: 4 }],
      ['Negras para lo que sale al comprar.', { c: 1, n: 6 }],
      ['En el año 263, Liu Hui explica en un libro cómo juntar los dos colores.', { l: 1, libro: 1 }],
      ['Una roja y una negra, juntas, se anulan. ¿Qué queda entonces en la mesa?', { q: 2 }],
    ], 'Con dos colores se pueden sumar cantidades que **van en contra**.'),
    recuerda: xpLazo('ari-signos-1', simHaz('nr-sg-varillas', 'Cada varilla roja vale 1 y cada negra, **−1**. Pon negras hasta mostrar el **opuesto de 6**.',
      { v: { n: 2 }, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuántas negras son?', ops: ['Ninguna', '6', '12'], bien: 1, porque: 'El opuesto de 6 es −6: la misma cantidad, del otro color.' } }, 'Seis negras son $-6$; seis rojas, $6$. Opuestos.')),
    ideas: [
      ['Juntar', ['sg-neutros'],
        simMira('nr-sg-varillas', 'Sumar es **juntar varillas** en la misma mesa y mirar qué queda.', { n: 4 }, [
          ['Cuatro negras y tres negras más: siete negras.', { n: 7 }, '$-4 + (-3) = -7$'],
          ['Del mismo color, se juntan y el color se queda.', {}, '$-4 + (-3) = -7$'],
          ['Ahora, seis rojas y dos negras.', { r: 6, n: 2 }, '$6 + (-2)$'],
          ['Una roja y una negra se anulan: entra uno y sale uno. Eso vale cero.', { q: 1 }, '$1 + (-1) = 0$'],
          ['Quitamos las dos parejas y quedan cuatro rojas.', { q: 2 }, '$6 + (-2) = 4$'],
        ], 'Mismo signo: se **juntan**. Signos distintos: se **anulan** por parejas.'),
        simHaz('nr-sg-varillas', 'Suma **2 + (−7)**. Arrastra por la mesa para anular **parejas** hasta que quede un solo color.',
          { v: { r: 2, n: 7 }, mueve: ['q'], hasta: (c, v) => v.q === 2, sol: { q: 2 }, predice: { q: '¿Qué va a quedar?', ops: ['9 negras', '5 negras', '5 rojas'], bien: 1, porque: 'Se van dos parejas. Había más negras: sobran 7 − 2 = 5 negras.' } }, 'Se restan las cantidades y gana el signo de la **más grande**: $-5$.'),
        simHaz('nr-sg-diez', 'Sobre la mesa hay **10** varillas. Cambia colores hasta que todas juntas valgan **−4**.',
          { hasta: c => c.t === -4, sol: { k: 3 }, predice: { q: '¿Cuántas serán rojas?', ops: ['6', '4', '3'], bien: 2, porque: 'Con 3 rojas y 7 negras se anulan 3 parejas y sobran 4 negras.' } }, 'Tres parejas valen cero: se pueden poner o quitar sin cambiar la cuenta.')],
      ['Caminar', ['termometro-cambio'],
        simMira('nr-sg-feria', 'La misma suma se puede **caminar** en la recta. El signo dice hacia dónde.', { a: -6, x: -6 }, [
          ['El mercader empieza en −6: debe seis monedas.', {}, '$-6$'],
          ['Gana cuatro: camina cuatro pasos a la derecha.', { x: -2 }, '$-6 + 4 = -2$'],
          ['Otro día empieza con 3.', { a: 3, x: 3 }, '$3$'],
          ['Gasta ocho: ocho pasos a la izquierda. Pasa por el 0 y sigue.', { x: -5 }, '$3 + (-8) = -5$'],
          ['Sumar un negativo es restar: 3 − 8 da lo mismo.', {}, '$3 - 8 = -5$'],
        ], 'Sumar un positivo va a la **derecha**; sumar un negativo, a la **izquierda**.'),
        simHaz('nr-sg-feria', 'El mercader debe siete monedas: está en **−7**. Gana **5**. Llévalo a donde queda.',
          { v: { a: -7, x: -7 }, hasta: (c, v) => v.x === -2, sol: { x: -2 }, predice: { q: '¿Dónde queda?', ops: ['En −12', 'En 2', 'En −2'], bien: 2, porque: 'Desde −7, cinco pasos a la derecha llegan a −2. Todavía debe dos.' } }, 'Ganó, pero no alcanzó a pagar todo: $-7 + 5 = -2$.')],
      ['El que falta', ['sg-salto-falta'],
        simMira('nr-sg-feria', 'A veces sabes de dónde sales y a dónde llegas. Lo que falta es **el salto**.', { a: -2, x: -2, b: 3 }, [
          ['Está en −2 y la bandera, en 3. ¿Cuánto hay que sumar?', {}, '$-2 + \\square = 3$'],
          ['Cuenta los pasos: cinco. Van a la derecha, así que es +5.', { x: 3 }, '$-2 + 5 = 3$'],
          ['Ahora sale de 4 y la bandera está en −1.', { a: 4, x: 4, b: -1 }, '$4 + \\square = -1$'],
          ['También son cinco pasos, pero a la izquierda: −5.', { x: -1 }, '$4 + (-5) = -1$'],
        ], 'Los pasos dan el **número**; la dirección, el **signo**.'),
        xpLazo('ari-signos-1', simHaz('nr-sg-feria', '**6 + ▢ = −2**. Lleva al mercader del 6 hasta la **bandera** y mira qué número faltaba.',
          { v: { a: 6, x: 6, b: -2 }, hasta: (c, v) => v.x === -2, sol: { x: -2 }, predice: { q: '¿Qué número falta?', ops: ['8', '−4', '−8'], bien: 2, porque: 'De 6 a −2 hay 6 + 2 = 8 pasos, y van a la izquierda: −8.' } }, 'La distancia entre 6 y −2 es 8. El sentido le pone el menos.'))],
      ['Restar', ['sg-opuesto-suma', 'arma-viaje'],
        simMira('nr-sg-varillas', 'Sumar es poner varillas. **Restar** es quitarlas. ¿Y si se quitan negras?', { n: 5 }, [
          ['Cinco negras en la mesa.', {}, '$-5$'],
          ['Quitamos tres negras. Perder una deuda es ganar.', { n: 2 }, '$-5 - (-3) = -2$'],
          ['Ahora, 2 menos −4. Hay dos rojas y ninguna negra que quitar.', { r: 2, n: 0 }, '$2 - (-4)$'],
          ['Ponemos cuatro parejas. No cambian nada: sigue valiendo 2.', { r: 6, n: 4 }, '$2 + 4 - 4 = 2$'],
          ['Quitamos las cuatro negras. Quedan seis rojas.', { n: 0 }, '$2 - (-4) = 2 + 4 = 6$'],
        ], 'Restar un número es **sumar su opuesto**.'),
        simHaz('nr-sg-varillas', 'Calcula **3 − (−5)**. Ya pusimos cinco parejas: la mesa vale 3. **Saca las cinco negras.**',
          { v: { r: 8, n: 5, modo: 'resta', a: 3 }, mueve: ['n'], hasta: (c, v) => v.n === 0, sol: { n: 0 }, predice: { q: '¿Cuánto valdrá la mesa?', ops: ['−2', '8', '2'], bien: 1, porque: 'Al irse las negras quedan las 8 rojas: 3 − (−5) = 3 + 5 = 8.' } }, 'Quitar cinco negras dejó lo mismo que poner cinco rojas.'),
        simMira('nr-sg-feria', 'En la recta, restar es **dar la vuelta** antes de caminar.', { a: 5, x: 5, modo: 'resta' }, [
          ['Desde 5, restar 9 son nueve pasos a la izquierda.', { x: -4 }, '$5 - 9 = -4$'],
          ['Ahora sale de −3 y resta −5.', { a: -3, x: -3 }, '$-3 - (-5)$'],
          ['El −5 iba a la izquierda. Restarlo le da la vuelta: va a la derecha.', {}, '$-3 - (-5) = -3 + 5$'],
          ['Cinco pasos a la derecha: llega a 2.', { x: 2 }, '$-3 + 5 = 2$'],
        ], 'Dos menos seguidos, $-(-5)$, son **+5**: el opuesto del opuesto.'),
        simHaz('nr-sg-feria', 'El mercader está en **−6**. Haz el viaje **−6 − (−9)**.',
          { v: { a: -6, x: -6, modo: 'resta' }, hasta: (c, v) => v.x === 3, sol: { x: 3 }, predice: { q: '¿A dónde llega?', ops: ['A −15', 'A −3', 'A 3'], bien: 2, porque: 'Restar −9 es sumar 9: nueve pasos a la derecha desde −6, y llega a 3.' } }, '$-6 - (-9) = -6 + 9 = 3$.')],
      ['Cuentas largas', ['sg-magico', 'sg-piramide'],
        simMira('nr-sg-varillas', 'Una cuenta larga: **−4 + 9 − 6 + 2**. Todo cabe en la misma mesa.', {}, [
          ['Primero, lo rojo: 9 y 2 son once rojas.', { r: 11 }, '$9 + 2 = 11$'],
          ['Después, lo negro: 4 y 6 son diez negras.', { n: 10 }, '$-4 - 6 = -10$'],
          ['Se anulan diez parejas y queda una roja.', { q: 10 }, '$11 - 10 = 1$'],
          ['Paso a paso, de izquierda a derecha, da lo mismo: 5, luego −1, luego 1.', {}, '$-4 + 9 - 6 + 2 = 1$'],
        ], 'Junta los positivos, junta los negativos y al final **compara**.'),
        simHaz('nr-sg-ladrillos', 'Cada ladrillo es la **suma de los dos de abajo**. Mueve el dorado hasta que la cima valga **−6**.',
          { hasta: c => c.t === -6, sol: { c: 5 }, predice: { q: '¿Qué número va en el dorado?', ops: ['5', '−5', '9'], bien: 0, porque: '3 − 7 = −4. Para llegar a −6 falta −2, y −7 + 5 = −2.' } }, 'Se puede ir **de arriba hacia abajo** preguntando qué falta.'),
        simMira('nr-sg-luo', 'Una leyenda china cuenta que una **tortuga** salió del río Luo con números en el caparazón.', { d: 0, x: 6, f: 0, t: 0 }, [
          ['Son nueve números, del 1 al 9, en un cuadrado.', {}],
          ['Cada fila suma 15. También las columnas y las diagonales: es mágico.', { m: 1, t: 1 }, '$4 + 9 + 2 = 15$'],
          ['Réstale 7 a cada casilla. Aparecen negativos y sigue siendo mágico.', { d: 7 }, '$-3 + 2 - 5 = -6$'],
          ['Si se borra una casilla, las otras filas dicen qué había. Con un 0, esta da −5: no es.', { f: 1, x: 0, m: 0 }],
        ], 'En un cuadrado mágico todas las líneas suman **lo mismo**.'),
        xpLazo('ari-operar-2', simHaz('nr-sg-luo', 'Cada fila debe sumar **−6**. Mueve la casilla dorada hasta que la última fila, 1, −6 y ella, también lo haga.',
          { hasta: c => c.s === -6, sol: { x: -1 }, predice: { q: '¿Qué número falta?', ops: ['−1', '1', '−11'], bien: 0, porque: '1 − 6 = −5. De −5 a −6 falta un paso a la izquierda: −1.' } }, 'Suma lo que hay y busca el salto que falta hasta $-6$.'))],
    ],
    aparece: simMira('nr-sg-v2', 'Rojas y negras siguen por todas partes. Mira quién **tira para cada lado**.', {}, [
      ['En la sal, el cloro lleva 17 protones y 18 electrones. Queda con carga −1.', {}, '$17 - 18 = -1$'],
      ['En fútbol, tres goles a favor y cinco en contra dan diferencia −2.', { s: 1 }, '$3 - 5 = -2$'],
      ['Un glaciar gana nieve y pierde hielo. Si pierde más, su balance es negativo y se encoge.', { s: 2 }],
      ['Subes dos pisos y bajas cinco: terminas en el tercer sótano.', { s: 3 }, '$2 - 5 = -3$'],
    ], 'Cuando dos cosas van en contra, se anulan y queda **la diferencia**.'),
    error: simHaz('nr-sg-feria', 'Error común: ver dos menos y pensar «da positivo». El mercader debe tres, **−3**, y gasta **4** más. Muévelo.',
      { v: { a: -3, x: -3, modo: 'resta' }, hasta: (c, v) => v.x === -7, sol: { x: -7 }, predice: { q: '¿Cuánto es −3 − 4?', ops: ['7', '−7', '1'], bien: 1, porque: 'Debía tres y gastó cuatro más: debe siete. Nada le dio la vuelta.' } }, 'Solo un menos **delante de un negativo** da la vuelta: $-(-4)$.'),
    problema: simHaz('nr-sg-bueyes', 'Del libro chino: vendió **6 ovejas** a 500 y **8 cerdos** a 300. Luego compró **5 bueyes** a 1200. Compra los bueyes.',
      { hasta: (c, v) => v.b === 5, sol: { b: 5 }, predice: { q: '¿Cómo termina?', ops: ['Sobran 600', 'En cero', 'Faltan 600'], bien: 2, porque: 'Vendió 3000 + 2400 = 5400 y compró 6000: 5400 − 6000 = −600.' } }, 'El libro lo dice igual: «faltan 600 monedas». Hoy escribimos $-600$.'),
    final: simMira('nr-sg-mercado', 'De vuelta a la mesa. Ya sabes **qué queda** cuando se juntan los colores.', { b: 1, c: 1, r: 4, n: 6, l: 1, libro: 1 }, [
      ['Cuatro rojas y seis negras: se van cuatro parejas.', { q: 4 }, '$4 + (-6)$'],
      ['Quedan dos negras. Le faltan dos.', {}, '$4 + (-6) = -2$'],
      ['En Europa, trece siglos después, todavía llamaban «absurdos» a los negativos.', { libro: 0, eu: 1 }],
      ['Y una sorpresa: aquí el rojo era lo que se tiene. Hoy, «números rojos» son deudas.', { eu: 0, hoy: 1 }],
    ], 'El color lo elige la gente. Que **se anulen** no depende de nadie.'),
    cierre: 'Mismo signo, se junta; distinto, se anula. Restar es sumar el opuesto.',
  });


  // ==================================================================================== ari-signos-3 · la película al revés
  // Muro de ladrillo con el pivote en la esquina de abajo a la derecha: gira al caer.
  const muro = (x, y, caida) => H.g(x, y, 1, H.r(-22, -84, 22, 84, 'barro') + lista(7, i => H.r(-22 + (i % 2 ? 0 : 8), -84 + i * 12, 13, 10, 'rojo2', 1)).join('') + lista(6, i => H.l(-22, -72 + i * 12, 0, -72 + i * 12, 'lin')).join(''), caida * 90, 'muro');
  const proyector = (x, y, g) => H.g(x, y, 1, H.p('M-14 0 L-24 40 M14 0 L24 40 M0 0 V40', 'lib') + H.r(-24, -30, 48, 32, 'barro2', 4) + H.r(-24, -30, 48, 8, 'velo', 4) + H.r(24, -22, 12, 14, 'gris', 2), 0, 'proyector')
    + [[-10, -46], [18, -44]].map(([a, b], i) => H.g(x + a, y + b, 1, H.c(0, 0, 14, 'gris') + H.c(0, 0, 10, 'gris2') + H.p('M0 -10 V10 M-9 -5 L9 5 M-9 5 L9 -5', 'li') + H.c(0, 0, 3, 'oro'), g, `carrete${i}`)).join('') + H.g(x - 24, y - 12, 1, H.p('M0 0 L0 -14', 'lio') + H.c(0, -14, 4, 'rojo'), g, 'manivela');
  M['nr-sg-cine'] = historia({
    alto: 184, v: { a: 0, g: 0, s: 0, br: 0 },
    dib(v) {
      const polvo = cl((v.a - 0.6) * 2.5);
      return H.r(0, 0, 340, 184, 'hueco', 14) + H.p('M56 106 L116 12 V152 Z', 'faro') + H.r(112, 8, 220, 148, 'gris2', 4) + H.r(118, 14, 208, 136, 'papel', 2) + H.r(118, 128, 208, 22, 'gris', 0)
        + muro(218, 130, v.a) + H.f(polvo, [[212, 112, 12], [232, 100, 16], [256, 94, 18], [282, 100, 15], [304, 112, 11]].map(([x, y, r]) => H.c(x, y, r, 'velo') + H.c(x + 5, y - 6, r * 0.7, 'velo')).join(''), 'polvo')
        + nom(H.persona(166, 132, 0.86, { tela: 1, pelo: 'gorro', mano: [25, -36] }), 'obrero') + nom(H.persona(142, 134, 0.86, { tela: 2, pelo: 'barba', mano: [22, -30] }), 'capataz') + proyector(38, 128, v.g)
        + H.f(cl(v.s), H.p('M150 170 H196 M188 163 L198 170 L188 177', 'lio') + H.t(208, 175, 'hacia adelante', 's ho', 'start'), 'adelante') + H.f(cl(-v.s), H.p('M196 170 H150 M158 163 L148 170 L158 177', 'lia') + H.t(208, 175, 'hacia atrás', 's ha', 'start'), 'atras')
        + H.f(v.br, H.r(136, 16, 172, 32, 'oro', 5) + tinta(222, 29, 'Brahmagupta, año 628', 's') + tinta(222, 43, 'deuda · deuda = fortuna', 's'), 'regla');
    },
  });
  // Levantar un muro por filas de seis ladrillos.
  M['nr-sg-filas'] = {
    alto: 176, v: { f: 1 },
    mandos: { f: { et: 'Filas de ladrillos', min: 0, max: 6, paso: 1, cara: 'v', inv: [1], en: v => [292, 150 - v.f * 20], de: (x, y) => (150 - y) / 20 } },
    calc: v => ({ t: 6 * v.f }),
    dib: v => H.noche(176) + H.suelo(150, 176, 'tierra2') + nom(H.persona(36, 154, 1, { tela: 1, pelo: 'gorro', mano: [28, -34] }), 'obrero') + H.l(292, 26, 292, 150, 'li')
      + lista(6, i => H.f(cl(v.f - i), lista(6, j => H.r(76 + j * 33, 131 - i * 20, 31, 18, (i + j) % 2 ? 'rojo2' : 'barro2', 2)).join(''), `fila${i}`)).join(''),
    lee: (v, c) => `$${v.f} \\cdot 6 = ${c.t}$`, dice: (v, c) => `${v.f} ${v.f === 1 ? 'fila' : 'filas'} de 6: ${c.t} ladrillos.`,
  };
  // El balde del pozo: cada vuelta del torno baja p metros.
  const PZ = d => 52 + d * 5.8;
  M['nr-sg-pozo'] = {
    alto: 184, v: { n: 0, p: 3 },
    mandos: { n: { et: 'Vueltas del torno', min: 0, max: 6, paso: 1, cara: 'v', en: v => [170, PZ(v.n * v.p) + 6], de: (x, y, v) => (y - 58) / 5.8 / v.p } },
    calc: v => ({ h: -v.n * v.p }),
    dib(v) {
      const d = v.n * v.p, y = PZ(d);
      return H.noche(184) + H.r(0, 46, 340, 138, 'tierra2', 0) + H.suelo(42, 52, 'hoja2') + H.r(134, 44, 72, 140, 'hueco') + H.r(126, 34, 8, 150, 'piedra', 2) + H.r(206, 34, 8, 150, 'piedra', 2)
        + H.p('M126 38 V8 M214 38 V8', 'lib') + H.l(118, 12, 222, 12, 'lio grueso') + H.g(226, 12, 1, H.p('M0 0 V14', 'lio') + H.c(0, 14, 4, 'rojo'), v.n * 360, 'torno') + H.l(170, 12, 170, y - 6, 'lib fino')
        + H.g(170, y, 1, H.p('M-12 -4 Q0 -18 12 -4', 'lib') + H.p('M-13 -4 H13 L10 16 H-10 Z', 'gris') + H.p('M4 -4 H13 L10 16 H4 Z', 'velo'), 0, 'balde')
        + lista(7, i => H.l(116, PZ(i * 3), 126, PZ(i * 3), i ? 'li' : 'lio') + H.t(110, PZ(i * 3) + 4, sg(-i * 3), i ? 's hm' : 'ho', 'end')).join('')
        + nom(H.persona(258, 46, 0.52, { tela: 1, mano: [-28, -44] }), 'obrero') + lista(6, i => H.f(cl(v.n - i), H.p(`M222 ${PZ(i * v.p) + 1} Q236 ${PZ((i + 0.5) * v.p)} 222 ${PZ((i + 1) * v.p) - 1}`, 'lia') + (v.p > 2 ? H.t(234, PZ((i + 0.5) * v.p) + 4, `−${R(v.p)}`, 's ha', 'start') : ''), `salto${i}`)).join('');
    },
    lee: (v, c) => `$${v.n} \\cdot (-${v.p}) = ${c.h || 0}$`, dice: (v, c) => (v.n ? `${v.n} ${v.n === 1 ? 'vuelta' : 'vueltas'}: el balde está en ${sg(c.h)}.` : 'El balde está arriba, en 0. Bájalo.'),
  };
  // La tabla sobre el tablero: k baja de 3 a −3.
  const TBY = k => 24 + (3 - k) * 23;
  M['nr-sg-tabla'] = {
    alto: 184, v: { k: 1, b: 4, w: 0 },
    mandos: { k: { et: 'Hasta qué renglón', min: -3, max: 3, paso: 1, cara: 'v', en: v => [44, TBY(v.k)], de: (x, y) => 3 - (y - 24) / 23 } },
    ...cuenta,
    dib: v => H.r(0, 0, 340, 184, 'barro2', 14) + H.r(8, 6, 324, 172, 'hoja2', 6) + H.r(72, TBY(v.k) - 11, 176, 22, 'velo', 6)
      + [3, 2, 1, 0, -1, -2, -3].map(k => { const o = cl(k - v.k + 1), y = TBY(k) + 5; return H.t(126, y, `${sg(k)}`, '', 'end') + H.t(134, y, `· (−${v.b})`, '', 'start') + H.f(o, H.t(182, y, `= ${sg(-k * v.b)}`, 'b', 'start'), `res${k}`) + (k > -3 ? H.f(cl(k - v.k) * v.w, H.p(`M260 ${y - 3} Q276 ${y + 7} 260 ${y + 17}`, 'lio') + H.t(276, y + 11, `+${v.b}`, 's ho', 'start'), `mas${k}`) : ''); }).join(''),
    lee: v => `$${v.k} \\cdot (-${v.b}) = ${-v.k * v.b || 0}$`, dice: v => (v.k > 0 ? 'Baja un renglón: el resultado sube.' : v.k ? 'Ya pasaste el 0 y el resultado sigue subiendo.' : 'Cero veces algo es 0. ¿Y debajo del cero?'),
  };
  // Un obrero en la escalera, filmado. w: peldaños por segundo; t: segundos (negativo, rebobinar).
  const EY = h => 104 - h * 8;
  M['nr-sg-escalera'] = {
    alto: 190, v: { w: -2, t: 0 },
    mandos: { t: { et: 'Segundo de la película', min: -4, max: 4, paso: 1, cara: 'h', en: v => [246 + v.t * 19, 138], de: x => (x - 246) / 19 } },
    calc: v => ({ h: v.w * v.t }),
    dib(v, K, c) {
      const y = EY(c.h);
      return H.r(0, 0, 340, 190, 'cielo', 14) + H.r(0, 0, 134, 190, 'barro', 0) + lista(8, i => H.l(0, 12 + i * 24, 134, 12 + i * 24, 'lin') + H.l(i % 2 ? 18 : 6, 12 + i * 24, i % 2 ? 18 : 6, 36 + i * 24 > 190 ? 190 : 36 + i * 24, 'lin')).join('') + H.r(34, 0, 40, 190, 'hueco')
        + lista(9, i => { const h = i * 2 - 8; return H.t(54, EY(h) + 4, sg(h), h ? 's hm' : 'ho'); }).join('') + H.l(76, EY(0), 134, EY(0), 'lio')
        + H.p('M86 32 V184 M116 32 V184', 'lig') + lista(17, i => H.l(86, EY(i - 8), 116, EY(i - 8), 'lig fino')).join('') + nom(H.persona(101, y, 0.42, { tela: 1, pelo: 'gorro', mano: [14, -46] }), 'obrero')
        + H.t(246, 26, v.w < -0.5 ? `baja ${R(-v.w)} por segundo` : v.w > 0.5 ? `sube ${R(v.w)} por segundo` : 'no se mueve', 's') + H.f(cl(v.t), H.t(246, 50, 'hacia adelante', 's ho'), 'ade') + H.f(cl(-v.t), H.t(246, 50, 'rebobinando', 's ha'), 'atr') + H.t(246, 88, sg(c.h), 'B')
        + H.r(156, 116, 180, 44, 'negro', 3) + lista(9, i => H.r(161 + i * 19, 125, 17, 26, Math.abs(i - 4 - v.t) < 0.5 ? 'oro' : 'papel', 2) + H.r(166 + i * 19, 119, 6, 3, 'papel') + H.r(166 + i * 19, 154, 6, 3, 'papel') + H.t(169.5 + i * 19, 178, sg(i - 4), i === 4 ? 's ho' : 's hm')).join('');
    },
    lee: (v, c) => `$${v.w} \\cdot ${par(v.t)} = ${c.h || 0}$`, dice: (v, c) => (v.t > 0 ? `${v.t} s después está en ${sg(c.h)}.` : v.t ? `${-v.t} s antes estaba en ${sg(c.h)}.` : 'Ahora mismo pasa por el 0.'),
  };
  // Cinco factores: k llevan signo menos y cada uno le da media vuelta a la aguja.
  M['nr-sg-aguja'] = {
    alto: 184, v: { k: 0 },
    mandos: { k: { et: 'Cuántos factores llevan menos', min: 0, max: 5, paso: 1, cara: 'h', en: v => [42 + v.k * 51.2, 58], de: x => (x - 42) / 51.2 } },
    calc: v => ({ s: v.k % 2 ? -1 : 1 }),
    dib: v => H.r(0, 0, 340, 184, 'cielo', 14) + lista(5, i => { const on = cl(v.k - i); return H.r(46 + i * 51.2, 12, 43, 32, 'papel', 6) + H.f(on, H.r(46 + i * 51.2, 12, 43, 32, 'azul', 6), `m${i}`) + tinta(67.6 + i * 51.2, 34, on > 0.5 ? '−2' : '2', 'b'); }).join('')
      + H.p('M110 176 A60 60 0 0 1 230 176', 'li') + H.p('M170 116 A60 60 0 0 1 230 176 H170 Z', 'rojo2') + H.p('M170 116 A60 60 0 0 0 110 176 H170 Z', 'agua2') + H.t(140, 164, '−', 'B') + H.t(200, 164, '+', 'B')
      + H.g(170, 172, 1, H.p('M0 -5 L50 0 L0 5 Z', 'oro') + H.c(0, 0, 8, 'oro'), -14 - 152 * (1 - Math.abs(v.k % 2 - 1)), 'aguja') + H.t(286, 128, `${R(v.k)} menos`, 's hm') + H.t(286, 156, `${Math.round(v.k) % 2 ? '−' : '+'}32`, 'b ho'),
    lee: (v, c) => `$${lista(5, i => (i < v.k ? '(-2)' : '(2)')).join('')} = ${c.s * 32}$`, dice: v => `${v.k} ${v.k === 1 ? 'media vuelta' : 'medias vueltas'}: la aguja queda en el lado ${v.k % 2 ? 'negativo' : 'positivo'}.`,
  };
  // Tres socios pagan una deuda de 18: a cada uno le tocan c.
  M['nr-sg-socios'] = {
    alto: 184, v: { c: -1 },
    mandos: { c: { et: 'Lo que le toca a cada socio', min: -8, max: 0, paso: 1, cara: 'v', en: v => [314, 96 - v.c * 9], de: (x, y) => (96 - y) / 9 } },
    calc: v => ({ t: 3 * v.c }),
    dib: v => H.r(0, 0, 340, 184, 'cielo', 14) + H.suelo(88, 184, 'tierra2') + H.r(24, 14, 34, 74, 'hueco', 4) + lista(18, i => H.f(cl(i + 1 + 3 * v.c), H.r(27, 84 - (i % 18) * 3.9, 28, 3, 'rojo', 1), `d${i}`)).join('') + H.t(41, 108, 'deuda', 's hm') + H.t(41, 128, sg(-Math.max(0, 18 + 3 * v.c)), 'b hr')
      + [0, 1, 2].map(j => nom(H.persona(108 + j * 66, 90, 0.98, { tela: j + 1, pelo: ['corto', 'barba', 'gorro'][j], mano: [18, -26] }), `socio${j}`) + H.l(90 + j * 66, 94, 126 + j * 66, 94, 'lio') + lista(8, i => H.f(cl(-v.c - i), H.r(94 + j * 66, 98 + i * 9, 28, 7, 'rojo', 2), `p${j}${i}`)).join('') + H.t(140 + j * 66, 112, sg(v.c), 'hr')).join('') + H.l(314, 96, 314, 168, 'li'),
    lee: (v, c) => `$3 \\cdot (${v.c}) = ${c.t}$`, dice: (v, c) => (c.t < -18 ? 'Pagaron de más: la deuda era de 18.' : c.t > -18 ? `Todavía faltan ${18 + c.t} por repartir.` : 'La deuda quedó repartida.'),
  };
  // Potencia como tira de película: e cuadros iguales. par: el menos se filmó; fu: hay otro menos afuera.
  M['nr-sg-tira'] = {
    alto: 164, v: { b: 2, e: 1, par: 1, fu: 0 },
    mandos: { e: { et: 'Cuántos cuadros', min: 1, max: 6, paso: 1, cara: 'h', en: v => [56 + v.e * 42, 100], de: x => (x - 56) / 42 } },
    calc: v => ({ r: (v.par ? (-v.b) ** v.e : -(v.b ** v.e)) * (v.fu ? -1 : 1) }),
    dib: v => H.r(0, 0, 340, 164, 'cielo', 14) + H.f(Math.max(1 - v.par, v.fu), H.t(34, 58, '−', 'B ha'), 'menos') + lista(6, i => H.f(cl(v.e - i), H.r(56 + i * 42, 20, 42, 62, 'negro', 2) + H.r(60 + i * 42, 30, 34, 42, 'papel', 2) + [0, 1, 2].map(j => H.r(62 + i * 42 + j * 12, 23, 6, 4, 'papel') + H.r(62 + i * 42 + j * 12, 75, 6, 4, 'papel')).join('') + tinta(77 + i * 42, 57, v.par > 0.5 ? `−${R(v.b)}` : R(v.b), 'b'), `cuadro${i}`)).join('')
      + H.l(98, 100, 308, 100, 'li') + H.t(170, 142, v.par > 0.5 ? 'el menos sale en cada cuadro' : 'el menos se quedó afuera', `s ${v.par > 0.5 ? 'ho' : 'ha'}`),
    lee: (v, c) => `$${v.fu ? '-' : ''}${v.par ? `(-${v.b})` : `-${v.b}`}^{${v.e}} = ${c.r}$`, dice: v => `${v.e} ${v.e === 1 ? 'cuadro' : 'cuadros'}: ${v.par ? `${v.e} ${v.e === 1 ? 'signo' : 'signos'} menos.` : 'un solo signo menos, afuera.'}`,
  };
  // La cuenta como guion: una toma por renglón.
  const GUION = [['', '10 − 2 · (1 − 5)²'], ['paréntesis', '10 − 2 · (−4)²'], ['potencia', '10 − 2 · 16'], ['producto', '10 − 32'], ['resta', '−22']];
  M['nr-sg-guion'] = historia({
    alto: 184, v: { n: 0 },
    dib: v => H.noche(184) + H.r(20, 8, 300, 168, 'negro', 6) + lista(7, i => H.r(25, 16 + i * 23, 8, 12, 'papel', 2) + H.r(307, 16 + i * 23, 8, 12, 'papel', 2)).join('')
      + GUION.map(([paso, t], i) => H.f(cl(v.n - i + 1), H.r(40, 13 + i * 32, 260, 28, Math.abs(v.n - i) < 0.5 ? 'oro' : 'papel', 4) + tinta(50, 32 + i * 32, paso, 's', 'start') + tinta(290, 33 + i * 32, t, 'b', 'end'), `toma${i}`)).join(''),
  });
  // Suma y producto de −2 y b, una debajo del otro.
  M['nr-sg-dos'] = {
    alto: 168, v: { b: 3 },
    mandos: { b: { et: 'El número b', min: -6, max: 6, paso: 1, cara: 'h', en: v => [170 + (v.b - 2) * 11.6, 52], de: x => (x - 170) / 11.6 + 2 } },
    calc: v => ({ s: v.b - 2, p: -2 * v.b }),
    dib(v, K, c) {
      const eje = (y, n, cls, rot, xk) => H.r(24, y - 9, 292, 18, 'hueco', 9) + H.r(Math.min(170, 170 + n * 11.6), y - 6, Math.abs(n) * 11.6, 12, cls, 3) + H.l(170, y - 14, 170, y + 14, 'lio') + H.t(28, y - 18, rot, 's hm', 'start') + H.f(1, H.t(312, y - 18, sg(n), n < 0 ? 'b ha' : 'b hr', 'end'), xk);
      return H.r(0, 0, 340, 168, 'cielo', 14) + eje(52, c.s, c.s < 0 ? 'azul' : 'rojo', `suma: −2 + ${v.b < 0 ? `(${sg(v.b)})` : sg(v.b)}`, 'ns') + eje(116, c.p, c.p < 0 ? 'azul' : 'rojo', `producto: −2 · ${v.b < 0 ? `(${sg(v.b)})` : sg(v.b)}`, 'np') + H.t(170, 154, '0', 's ho') + H.t(70, 154, 'negativo', 's ha') + H.t(270, 154, 'positivo', 's hr');
    },
    lee: (v, c) => `$-2 + ${par(v.b)} = ${c.s} \\qquad {-2} \\cdot ${par(v.b)} = ${c.p || 0}$`, dice: (v, c) => `La suma da ${sg(c.s)} y el producto, ${sg(c.p || 0)}.`,
  };
  // Bajar del nevado: 6 grados más por cada kilómetro. k: kilómetros de cambio de altura.
  M['nr-sg-nevado'] = {
    alto: 190, v: { k: 0 },
    mandos: { k: { et: 'Kilómetros de altura que cambia', min: -4, max: 0, paso: 1, cara: 'v', en: v => [96 - v.k * 49, 46 - v.k * 30], de: (x, y) => (46 - y) / 30 } },
    calc: v => ({ t: -4 - 6 * v.k }),
    dib(v, K, c) {
      const x = 96 - v.k * 49, y = 46 - v.k * 30;
      return H.noche(190) + H.p('M0 72 L40 34 Q70 18 96 40 L292 161 L340 174 V190 H0 Z', 'monte') + H.p('M0 72 L40 34 Q70 18 96 40 L128 60 L104 66 L86 56 L64 70 L40 58 L16 80 L0 84 Z', 'nieve') + H.p('M0 190 V150 Q90 120 190 100 L292 161 L340 174 V190 Z', 'hoja2')
        + [[60, 168], [110, 158], [160, 172], [214, 168]].map(([a, b], i) => H.g(a, b, 0.42, H.r(-5, -30, 10, 30, 'tronco') + H.c(0, -44, 24, 'hoja'), 0, `arb${i}`)).join('') + lista(5, i => H.l(96 + i * 49, 46 + i * 30, 104 + i * 49, 40 + i * 30, 'lib') + (i ? H.t(74 + i * 49, 62 + i * 30, `−${i} km`, 's', 'end') : H.t(112, 42, 'cima', 's', 'start'))).join('')
        + nom(H.persona(x - 15, y - 1, 0.56, { tela: 1, pelo: 'gorro' }), 'caminante') + H.r(222, 12, 104, 44, 'hueco', 8) + H.t(274, 43, `${sg(c.t)}°`, `B ${c.t < 0 ? 'ha' : 'hr'}`);
    },
    lee: (v, c) => `$-4 + (-6) \\cdot ${par(v.k)} = ${c.t}$`, dice: (v, c) => (v.k ? `${-v.k} km más abajo: ${sg(c.t)} grados.` : 'En la cima hay 4 grados bajo cero.'),
  };
  M['nr-sg-v3'] = hisVueltas([
    () => H.p('M0 70 L60 34 L120 74 L190 40 L260 78 L340 46 V180 H0 Z', 'monte') + H.p('M20 84 H320 L292 164 Q290 172 280 172 H60 Q50 172 48 164 Z', 'hueco') + H.p('M34 124 H306 L292 164 Q290 172 280 172 H60 Q50 172 48 164 Z', 'agua') + H.l(26, 98, 314, 98, 'lib pun') + H.p('M170 100 V120 M164 113 L170 122 L176 113', 'lio') + H.t(184, 114, 'hace 5 días: +10 cm', 's', 'start') + H.t(170, 148, 'hoy', 'b'),
    () => [[112, 'a'], [204, 'b']].map(([x, k]) => H.g(x, 82, 1, H.c(0, 0, 26, 'agua') + H.c(-8, -9, 7, 'brillo'), 0, `carga${k}`) + H.t(x, 91, '−', 'B')).join('') + H.p('M78 82 H36 M46 74 L34 82 L46 90 M238 82 H292 M282 74 L294 82 L282 90', 'lil') + H.t(158, 146, 'signos iguales: se empujan', ''),
    () => [[64, 1], [170, -1], [276, 1]].map(([x, d], i) => H.r(x - 38, 34, 76, 92, i ? 'vidrio' : 'papel', 6) + `<g data-xk="letra${i}" transform="translate(${x} 92) scale(${d * 1.3} 1.3)"><text class="xt tinta B" x="0" y="0" style="text-anchor:middle">R</text></g>`).join('') + H.t(64, 150, 'original', 's hm') + H.t(170, 150, 'un espejo', 's hm') + H.t(276, 150, 'dos espejos', 's ho'),
    () => H.suelo(146, 180) + H.casa(256, 152, 1.1) + termo(70, 24, 132, 96, 'noche', 'azul') + H.p('M96 96 V48 M89 57 L96 46 L103 57', 'lil') + H.t(112, 54, 'hace 4 horas: +12°', 's hl', 'start') + H.t(112, 100, 'ahora', 's hm', 'start') + H.t(112, 122, 'baja 3° cada hora', 's ha', 'start'),
  ]);

  xpNarra('ari-signos-3', {
    historia: simMira('nr-sg-cine', 'Un muro se cae… y **se levanta solo**. Pasó en una pantalla.', {}, [
      ['Lyon, Francia, 1896. Los hermanos Lumière filman a unos obreros que tumban un muro.', {}],
      ['En la pantalla empujan, el muro cae y se levanta una nube de polvo.', { a: 1, g: 720, s: 1 }],
      ['Pero esa película también la pasaban al revés, girando la manivela hacia atrás.', { s: -1, g: 540 }],
      ['El polvo se recoge y el muro se pone de pie.', { a: 0, g: 0 }],
      ['Algo que cae, visto hacia atrás, sube. ¿Le pasará lo mismo a dos signos menos?', {}],
    ], 'Hay dos «al revés»: el de lo que **cae** y el de la **manivela**.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-sg-filas', 'Multiplicar es **repetir**. Cada fila del muro lleva 6 ladrillos. Levanta **4 filas**.',
      { hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántos ladrillos son?', ops: ['10', '24', '46'], bien: 1, porque: 'Son 6 + 6 + 6 + 6 = 24. Sumar 4 + 6 da 10, y eso no repite nada.' } }, '$4 \\cdot 6$ es sumar cuatro veces el 6. ¿Y si se repite un negativo?')),
    ideas: [
      ['Repetir un negativo', ['sg-patron'],
        simMira('nr-sg-pozo', 'Para la mezcla hace falta agua. Cada vuelta del torno **baja** el balde 4 metros: **−4**.', { p: 4 }, [
          ['Una vuelta: el balde queda en −4.', { n: 1 }, '$1 \\cdot (-4) = -4$'],
          ['Dos vueltas: otros 4 metros hacia abajo.', { n: 2 }, '$-4 - 4 = -8$'],
          ['Tres veces una bajada es una bajada más grande.', { n: 3 }, '$3 \\cdot (-4) = -12$'],
          ['El orden no importa: 4 por 3 es 12, y hay un solo menos.', {}, '$(-4) \\cdot 3 = -12$'],
        ], 'Positivo por negativo da **negativo**.'),
        simHaz('nr-sg-pozo', 'Ahora cada vuelta baja **3 metros**. Baja el balde hasta completar **6 vueltas**.',
          { hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Dónde quedará?', ops: ['En 18', 'En 3', 'En −18'], bien: 2, porque: 'Seis bajadas de 3: 6 · (−3) = −18. Sumar 6 y −3 es otra cuenta.' } }, 'Seis veces −3 es $-18$.'),
        simMira('nr-sg-tabla', '¿Y si los **dos** números son negativos? Mira la tabla del −5, renglón por renglón.', { k: 3, b: 5, w: 1 }, [
          ['Tres veces −5 es −15.', {}, '$3 \\cdot (-5) = -15$'],
          ['Al bajar un renglón, el resultado sube 5: −10, −5…', { k: 1 }, '$-15 \\to -10 \\to -5$'],
          ['Cero veces −5 es 0.', { k: 0 }, '$0 \\cdot (-5) = 0$'],
          ['El siguiente renglón es −1. Si la tabla no se rompe, sube otros 5.', { k: -1 }, '$(-1) \\cdot (-5) = 5$'],
          ['Y sigue: 10, 15. Todos positivos.', { k: -3 }, '$(-3) \\cdot (-5) = 15$'],
        ], 'Negativo por negativo da **positivo**: es lo único que respeta el patrón.'),
        simHaz('nr-sg-tabla', 'Esta es la tabla del **−4**. Baja por los renglones hasta **−3 · (−4)**.',
          { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: '¿Cuánto dará?', ops: ['−12', '12', '−7'], bien: 1, porque: 'De 0 en adelante sigue subiendo de 4 en 4: 4, 8 y 12.' } }, 'De $-12$ a $12$, siempre subiendo de 4 en 4.')],
      ['La película al revés', ['sg-pelicula', 'taller-saltos'],
        simMira('nr-sg-escalera', 'La misma regla se ve en una película. Un obrero **baja** 2 peldaños por segundo: **−2**.', {}, [
          ['En el segundo 0 pasa por la ventana. Ese es el 0.', {}, '$0$'],
          ['Tres segundos después está en −6.', { t: 3 }, '$-2 \\cdot 3 = -6$'],
          ['Ahora rebobina: tres segundos antes es −3. Estaba arriba, en 6.', { t: -3 }, '$-2 \\cdot (-3) = 6$'],
          ['Si el obrero sube, el pasado queda abajo.', { w: 2 }, '$2 \\cdot (-3) = -6$'],
        ], 'Bajar **y** rebobinar son dos «al revés»: juntos, hacia arriba.'),
        simHaz('nr-sg-escalera', 'Baja 2 peldaños por segundo. Arrastra la película **4 segundos hacia atrás**.',
          { v: { t: 1 }, hasta: (c, v) => v.t === -4, sol: { t: -4 }, predice: { q: '¿En qué peldaño estaba?', ops: ['En −8', 'En −6', 'En 8'], bien: 2, porque: 'Si viene bajando, antes estaba más arriba: −2 · (−4) = 8.' } }, 'Si algo baja, su pasado está **arriba**.'),
        xpHaz('saltos', 'Cada salto mide **−4**. Arrastra la punta hasta caer en **12**.', { a: -4, meta: 12, min: -16, max: 16, pista: 'Con saltos hacia la izquierda, para llegar a la derecha hay que voltear la cadena.' }, 'Un número negativo de saltos **voltea** la cadena: $-4 \\cdot (-3) = 12$.')],
      ['Muchos menos', ['signos-condiciones'],
        simMira('nr-sg-aguja', '¿Y si hay más de dos factores? Cada signo menos le da **media vuelta** a la aguja.', {}, [
          ['Cinco veces el 2, sin ningún menos: 32 y la aguja en el lado positivo.', {}, '$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$'],
          ['Un menos: media vuelta, al lado negativo.', { k: 1 }, '$-32$'],
          ['Dos menos: otra media vuelta y regresa.', { k: 2 }, '$32$'],
          ['Tres: negativo otra vez. El tamaño nunca cambió.', { k: 3 }, '$-32$'],
        ], 'Número **par** de menos: positivo. **Impar**: negativo.'),
        xpLazo('ari-signos-1', simHaz('nr-sg-aguja', 'Pon signo menos a los **cinco** factores. Es como sacar el **opuesto** cinco veces.',
          { v: { k: 1 }, hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: '¿De qué signo será?', ops: ['Positivo', 'Negativo', 'Vale cero'], bien: 1, porque: 'Cinco es impar: dos parejas se cancelan y queda un menos suelto.' } }, 'Junta los menos **por parejas**: cada pareja desaparece.')),
        xpHaz('signos', 'Pon exactamente **dos** signos menos y mira el signo del producto.', { factores: [4, 1, 6], menos: 2, pista: 'Toca dos de los tres números; cada toque cambia su signo.' }, 'No importa **cuáles** lleven el menos, sino **cuántos**.')],
      ['Dividir', ['sg-reparte'],
        simMira('nr-sg-escalera', 'Dividir es buscar **el factor que falta**. El obrero baja 2 por segundo. ¿Cuándo pasa por cada peldaño?', {}, [
          ['¿Cuándo llega a −6? A los 3 segundos.', { t: 3 }, '$-6 \\div (-2) = 3$'],
          ['¿Y cuándo estuvo en 8? Hace 4 segundos: −4.', { t: -4 }, '$8 \\div (-2) = -4$'],
          ['Si en vez de bajar sube, a −8 le toca −4.', { w: 2 }, '$-8 \\div 2 = -4$'],
          ['Y si no se mueve, nunca llega a 8. Por eso no se divide entre 0.', { w: 0, t: 2 }, '$8 \\div 0 \\ \\text{no existe}$'],
        ], 'Misma regla: signos iguales, **positivo**; distintos, **negativo**.'),
        xpLazo('ari-operar-4', simHaz('nr-sg-socios', 'Tres socios deben **18** entre todos: **−18**. Reparte la deuda por igual.',
          { hasta: c => c.t === -18, sol: { c: -6 }, predice: { q: '¿Cuánto es −18 ÷ 3?', ops: ['6', '−6', '−15'], bien: 1, porque: 'Cada uno queda debiendo 6. Se comprueba así: 3 · (−6) = −18.' } }, 'Repartir una deuda da deudas más pequeñas: $-18 \\div 3 = -6$.'))],
      ['Potencias', ['sg-potencias'],
        simMira('nr-sg-tira', 'Una potencia es una **tira de cuadros iguales** que se multiplican. ¿El menos salió en la foto?', { b: 4, e: 2 }, [
          ['Con paréntesis, el menos sale en los dos cuadros.', {}, '$(-4)^2 = (-4)(-4) = 16$'],
          ['Sin paréntesis, se queda afuera: solo se repite el 4.', { par: 0 }, '$-4^2 = -(4 \\cdot 4) = -16$'],
          ['Tres cuadros con menos: impar, negativo.', { par: 1, e: 3 }, '$(-4)^3 = -64$'],
          ['Y si hay otro menos afuera, se aplica al final.', { e: 2, fu: 1 }, '$-(-4)^2 = -16$'],
        ], 'El exponente repite **solo lo que toca**: por eso importa el paréntesis.'),
        simHaz('nr-sg-tira', 'Alarga la tira hasta tener **(−2)⁵**.',
          { hasta: (c, v) => v.e === 5, sol: { e: 5 }, predice: { q: '¿Cuánto da?', ops: ['32', '−10', '−32'], bien: 2, porque: 'Cinco menos es impar: negativo. Y 2 · 2 · 2 · 2 · 2 = 32, no 10.' } }, 'Base negativa: exponente par, **positivo**; impar, **negativo**.')],
      ['El orden', ['sg-orden-pasos'],
        simMira('nr-sg-guion', 'Una cuenta con de todo se filma **toma por toma**, en el orden de siempre.', {}, [
          ['Aquí hay resta, producto, paréntesis y potencia.', {}, '$10 - 2 \\cdot (1 - 5)^2$'],
          ['Toma 1, el paréntesis: 1 − 5 es −4.', { n: 1 }, '$10 - 2 \\cdot (-4)^2$'],
          ['Toma 2, la potencia: el menos está adentro, da 16.', { n: 2 }, '$10 - 2 \\cdot 16$'],
          ['Toma 3, el producto. Y al final, la resta.', { n: 4 }, '$10 - 32 = -22$'],
        ], 'Paréntesis, potencias, productos y divisiones, **y al final** sumas y restas.'),
        xpHaz('capas', 'Producto y división van **antes**, de izquierda a derecha. Toca cada operación cuando le llegue el turno.', { expr: '-20 / 5 * -2 + 3', pista: 'La división está más a la izquierda: va primero.' }, '$-20 \\div 5 = -4$. Por $-2$ da $8$, y al sumar $3$ queda $11$.'),
        xpLazo('ari-operar-5', xpHaz('capas', 'Ahora con **paréntesis** y potencia. Toca las operaciones en orden.', { expr: '20 - 3 * ( 2 - 4 ) ^ 2', pista: 'Empieza por el paréntesis; la resta de afuera es lo último.' }, '$20 - 3 \\cdot (-2)^2 = 20 - 12 = 8$.'))],
    ],
    aparece: simMira('nr-sg-v3', 'Dos «al revés» se cancelan en **muchas partes**.', {}, [
      ['Un lago baja 2 cm cada día. Hace 5 días tenía 10 cm más.', {}, '$-2 \\cdot (-5) = 10$'],
      ['Dos electrones: negativo con negativo se empujan. El producto de sus cargas es positivo.', { s: 1 }, '$(-) \\cdot (-) = +$'],
      ['Un espejo voltea la letra. Otro espejo la deja como estaba.', { s: 2 }],
      ['La noche se enfría 3 grados por hora. Hace 4 horas había 12 más.', { s: 3 }, '$-3 \\cdot (-4) = 12$'],
    ], 'Voltear **dos veces** es dejar como estaba.'),
    error: simHaz('nr-sg-dos', 'Error común: usar la regla del producto en una **suma**. Mueve **b** hasta que **−2 + b** valga **−6**.',
      { hasta: (c, v) => v.b === -4, sol: { b: -4 }, predice: { q: 'Con ese mismo b, ¿cuánto da −2 · b?', ops: ['−8', '8', '−6'], bien: 1, porque: 'b es −4. La suma junta deudas y da −6; el producto voltea: 8.' } }, '«Menos por menos es más» solo sirve para **multiplicar y dividir**.'),
    problema: simHaz('nr-sg-nevado', 'En la cima de un nevado hay **−4** grados. Por cada kilómetro que subes, la temperatura cambia unos **−6**. Baja **3 kilómetros**.',
      { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: '¿Qué temperatura habrá?', ops: ['−22', '14', '30'], bien: 1, porque: 'Bajar es −3: (−6) · (−3) = 18, y −4 + 18 = 14. El producto va antes.' } }, 'Se enfría al subir, así que al bajar **se calienta**: $-4 + 18 = 14$.'),
    final: simMira('nr-sg-cine', 'De vuelta a **Lyon**. Ahora el muro que se levanta tiene su cuenta.', { a: 1, g: 720, s: 1 }, [
      ['El muro cae: eso es negativo.', {}, '$-$'],
      ['La manivela va hacia atrás: otro negativo.', { s: -1, g: 540 }, '$(-) \\cdot (-)$'],
      ['Y el muro sube. Dos al revés, al derecho.', { a: 0, g: 0 }, '$(-) \\cdot (-) = +$'],
      ['La sorpresa: esa regla ya la había escrito Brahmagupta, en la India, 1268 años antes.', { br: 1 }],
      ['La decía con dinero: deuda por deuda es fortuna.', {}, '$(-) \\cdot (-) = +$'],
    ], 'Quitar una deuda, rebobinar una caída: **menos por menos es más**.'),
    cierre: 'Signos iguales, positivo; distintos, negativo. Con muchos menos, cuenta si son pares.',
  });
}
;
//#archivo js/explora-ari-fracciones.js
// Aritmética · mundo «Fracciones» contado con historias (spec 2026-12-27-aritmetica-narrada): los panes de Ahmes, la hamburguesa de un
// tercio, el compás de «Take Five», las arvejas de Mendel y el epitafio de Diofanto. Cada lección va con xpNarra (js/explora-molde.js):
// se explica dentro de la historia, se predice y se mueve la figura, y los ejercicios quedan intercalados. Los modelos se llaman
// `nr-fr-…`. Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const T = (n, d) => `\\tfrac{${n}}{${d}}`;
  const tinta = (x, y, s, cls = '') => `<text class="xt tinta ${cls}" x="${R(x * 10) / 10}" y="${R(y * 10) / 10}" style="text-anchor:middle">${s}</text>`;
  // Un pan largo en d tajadas; las k primeras, doradas. Con sk: 'carne', 'surco', 'cinta', 'papiro' o 'barra' cambia la materia.
  const PIEL = { pan: ['barro', 'oro'], carne: ['rojo2', 'fuego'], surco: ['tronco', 'verde'], cinta: ['gris2', 'azul'], papiro: ['barro', 'azul'], barra: ['gris2', 'lima'] };
  const pan = (x, y, w, h, d = 1, k = 0, sk = 'pan') => {
    d = Math.max(1, R(d)); const u = w / d, g = u > 14 ? 1 : 0.5, rx = d === 1 ? Math.min(16, h / 2) : Math.min(6, u / 3), [a, b] = PIEL[sk];
    return lista(d, i => H.r(x + i * u + g, y, u - 2 * g, h, a, rx) + (k > i ? H.r(x + i * u + g, y, (u - 2 * g) * c01(k - i), h, b, rx) : '') + H.r(x + i * u + g, y + h * 0.72, u - 2 * g, h * 0.28, 'velo', rx)
      + (sk === 'pan' && u > 11 ? H.r(x + i * u + u * 0.22, y + h * 0.18, u * 0.56, h * 0.14, 'velo2', h * 0.07) : '')
      + (sk === 'carne' && u > 9 ? H.c(x + (i + 0.3) * u, y + h * 0.3, 1.7, 'velo2') + H.c(x + (i + 0.62) * u, y + h * 0.5, 1.4, 'velo2') : '')).join('');
  };
  // Tajada redonda, en grados desde arriba y a favor del reloj.
  const tajada = (cx, cy, r, a, b, cls) => {
    const q = g => `${R((cx + r * Math.sin(g * Math.PI / 180)) * 100) / 100} ${R((cy - r * Math.cos(g * Math.PI / 180)) * 100) / 100}`;
    return b - a < 0.3 ? '' : H.p(`M${cx} ${cy} L${q(a)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q(Math.min(b, a + 359.8))} Z`, cls);
  };
  const giro = (x, y, cx, cy) => (Math.atan2(x - cx, cy - y) * 180 / Math.PI + 360) % 360;   // el ángulo que marca el dedo

  // ------------------------------------------------------------------------------------------------- escenas de varias lecciones
  // Tortas largas: n pedazos de 1/d que llenan unidades enteras, una tras otra.
  const UX = (n, d) => { const q = Math.max(0, Math.ceil(n / d - 1e-9) - 1); return 14 + q * 78 + (n - q * d) / d * 72; };
  const unidades = v => { const d = R(v.d); return lista(4, q => H.f(v.n > q * d + 0.01 || q < (v.min || 1) ? 1 : 0.35, pan(14 + q * 78, 50, 72, 40, d, v.n - q * d, v.sk) + lista(d, i => H.f(q * d + i < v.a - 0.01 ? 1 : 0, H.r(15 + q * 78 + i * 72 / d, 50, 72 / d - 2, 40, 'azul', 5), `ya${q}${i}`)).join(''), `unidad${q}`)).join(''); };
  M['nr-fr-unidades'] = {
    alto: 150, v: { n: 0, d: 5, a: 0, sk: 'pan', min: 1, mix: 0, uno: 'pan', son: 'panes' },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 20, paso: 1, cara: 'h', en: v => [UX(v.n, v.d), 104], limita: v => v.n <= 4 * v.d,
      de: (x, y, v) => { const t = (x - 14) / 78, q = Math.max(0, Math.min(3, Math.floor(t))); return (q + Math.min(1, (t - q) * 78 / 72)) * v.d; } } },
    calc: v => ({ e: Math.floor(R(v.n) / v.d), s: R(v.n) % v.d }),
    dib: v => H.noche(150) + H.r(6, 91, 328, 7, 'barro2', 3) + unidades(v) + lista(4, q => H.t(50 + q * 78, 38, q + 1, `s ${v.n >= (q + 1) * v.d - 0.01 ? 'hl' : 'hm'}`)).join('')
      + H.f(v.mix, H.t(170, 134, `${Math.floor(R(v.n) / v.d)} enteros y ${R(v.n) % v.d}/${v.d}`, 'b ho'), 'mixto'),
    lee: (v, c) => (v.n ? `$${T(R(v.n), v.d)}${c.e ? ` = ${c.e}${c.s ? `\\,${T(c.s, v.d)}` : ''}` : ''}$` : ''),
    dice: (v, c) => (!v.n ? 'Arrastra: cada paso pone un pedazo más.' : !c.e ? `${R(v.n) === 1 ? 'Va 1 pedazo' : `Van ${R(v.n)} pedazos`}: todavía no se completa ${v.uno === 'hora' ? 'una' : 'un'} ${v.uno}.` : `Van ${R(v.n)} pedazos: ${c.e} ${c.e === 1 ? v.uno : v.son} complet${v.uno === 'hora' ? 'a' : 'o'}${c.e === 1 ? '' : 's'}${c.s ? ` y ${c.s} más` : ', sin sobrantes'}.`),
  };
  // Lo que de verdad mide (arriba) y la fracción que alguien dijo (abajo): se cambia el número de abajo hasta que coincidan.
  M['nr-fr-dicho'] = {
    alto: 168, v: { a: 3, b: 7, n: 3, d: 4, sk: 'pan', ta: 'lo que hay', tb: 'lo que dijeron' },
    mandos: { d: { et: 'En cuántas partes', min: 3, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 * v.n / v.d, 148], de: (x, y, v) => 280 * v.n / Math.max(1, x - 30), limita: v => v.d >= v.n } },
    calc: v => ({ ok: v.a * v.d === v.b * v.n }),
    dib: v => H.noche(168) + H.t(30, 20, v.ta, 's hm', 'start') + pan(30, 28, 280, 36, v.b, v.a, v.sk) + H.t(30, 88, v.tb, 's hm', 'start') + pan(30, 96, 280, 36, v.d, v.n, v.sk)
      + H.l(30 + 280 * v.a / v.b, 22, 30 + 280 * v.a / v.b, 140, 'lil pun') + H.t(310, 88, `${v.n}/${R(v.d)}`, 'b ho', 'end') + H.t(310, 20, v.tapa && !(v.a * v.d === v.b * v.n) ? '?' : `${v.a}/${v.b}`, 'b hl', 'end'),
    lee: (v, c) => v.tapa && !c.ok ? `$${T(v.n, R(v.d))}$` : `$${T(v.n, R(v.d))} ${c.ok ? '=' : v.n / v.d > v.a / v.b ? '>' : '<'} ${T(v.a, v.b)}$`,
    dice: (v, c) => (c.ok ? 'Ahora las dos barras llegan a la misma raya.' : v.n / v.d > v.a / v.b ? 'Se pasa de la raya: los pedazos de abajo son muy grandes.' : 'No llega a la raya: los pedazos de abajo son muy pequeños.'),
  };

  // ============================================================================================= 1 · los panes de Ahmes
  // Seis panes para diez personas. es: el escriba con su papiro; ge: la gente; p: panes; c: cortes; r: mitades repartidas; z: décimos.
  const GX = i => 24 + i * 32.4;
  M['nr-fr-egipto'] = {
    ...quieta, alto: 184, v: { es: 1, ge: 0, p: 0, q: 0, c: 0, r: 0, z: 0, m: 0, t: 0, pa: 0 },
    dib(v) {
      const w = 44, h = 17, px = j => 14 + j * 53.5;
      let s = H.noche(184, { luna: [310, 20] }) + H.f(1 - v.ge * 0.55, H.piramide(252, 128, 0.85) + nom(H.piramide(306, 128, 0.55), 'piramide2'), 'lejos') + H.suelo(127, 184);
      s += H.f(v.es, nom(H.persona(62, 172, 1.55, { piel: 3, pelo: 'largo', tela: 2, mano: [26, -34] }), 'ahmes') + H.r(104, 84, 98, 62, 'barro', 3) + H.r(98, 80, 8, 70, 'barro2', 4) + H.r(200, 80, 8, 70, 'barro2', 4)
        + tinta(152, 106, '6 panes') + tinta(152, 126, '10 personas'), 'escriba');
      s += H.f(v.ge, lista(10, i => nom(H.persona(GX(i), 178, 0.6, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 3 ? 'corto' : 'largo', mano: [13 - 10 * v.m, -30 - 28 * v.m] }), `gente${i}`)).join(''), 'gente');
      for (let j = 0; j < 6; j++) {
        const on = c01(v.p - j); if (on < 0.01) continue;
        if (j < 5) s += [0, 1].map(k => { const x0 = px(j) + k * (w / 2 + v.c * 1.5), x1 = GX(2 * j + k) - w / 4 - 2; return H.f(on, H.r(x0 + (x1 - x0) * v.r, 46 + 60 * v.r, w / 2 - v.c, h, v.r > 0.5 ? 'oro' : 'barro', 5) + H.r(x0 + (x1 - x0) * v.r, 46 + 60 * v.r + h * 0.7, w / 2 - v.c, h * 0.3, 'velo', 4), `mitad${j}${k}`); }).join('');
        else s += lista(10, i => { const x0 = px(5) + i * w / 10, x1 = GX(i) + w / 4 - 0.5; return H.f(on, H.r(x0 + (x1 - x0) * v.z, 46 + 60 * v.z, w / 10 - 0.4, h, v.z > 0.5 ? 'fuego' : 'barro', 1.5), `decimo${i}`); }).join('');
        s += H.f(on * Math.max(0, 1 - 5 * (v.c + v.r + v.z)), H.r(px(j), 46, w, h, 'barro', 5) + H.r(px(j), 46 + h * 0.7, w, h * 0.3, 'velo', 4), `entero${j}`);   // el pan sin cortar
      }
      return s + H.f(v.q, H.t(116, 90, '¿cuánto le toca a cada quien?', 'ho'), 'duda') + H.f(v.p > 5.5 ? 1 - v.r : 0, H.t(14, 34, 'seis panes', 's hm', 'start'), 'seis') + H.f(v.t, H.t(170, 48, 'cinco décimos + un décimo', 'ho') + H.t(170, 70, 'seis décimos', 'b hl'), 'dicho')
        + H.f(v.pa, H.r(92, 14, 156, 58, 'barro', 3) + H.r(86, 10, 8, 66, 'barro2', 4) + H.r(246, 10, 8, 66, 'barro2', 4) + tinta(170, 38, 'un medio') + tinta(170, 60, 'y un décimo'), 'papiro');
    },
  };
  // Panes enteros por rondas: 26 panes, 10 personas.
  M['nr-fr-rondas'] = {
    alto: 180, v: { k: 0 },
    mandos: { k: { et: 'Rondas completas', min: 0, max: 3, paso: 1, cara: 'v', en: v => [324, 126 - v.k * 17], de: (x, y) => (126 - y) / 17 } },
    calc: v => ({ s: 26 - 10 * v.k }),
    dib(v, K, c) {
      const k = R(v.k);
      return H.noche(180) + H.suelo(146, 180) + lista(26, i => H.f(i >= 10 * v.k ? 1 : 0, H.r(16 + (i % 13) * 22.6, 14 + (i / 13 | 0) * 15, 20, 11, 'barro', 5), `pila${i}`)).join('')
        + lista(10, i => nom(H.persona(22 + i * 29.6, 174, 0.52, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 3 ? 'corto' : 'largo', mano: [3, -58] }), `ob${i}`)).join('')
        + lista(30, i => H.f(i < 10 * k ? 1 : 0, H.r(13 + (i % 10) * 29.6, 113 - (i / 10 | 0) * 17, 20, 11, i < 26 ? 'oro' : 'hueco', 5), `dado${i}`)).join('')
        + H.t(170, 62, c.s < 0 ? `faltan ${-c.s}` : `quedan ${R(c.s)}`, c.s < 0 ? 'hr' : 'ho');
    },
    lee: (v, c) => (c.s < 0 ? `$10 \\cdot ${v.k} = ${10 * v.k} > 26$` : `$26 = 10 \\cdot ${v.k} + ${c.s}$`),
    dice: (v, c) => (c.s < 0 ? 'Para esa ronda no alcanza: cuatro personas se quedan sin pan.' : v.k ? `Cada persona tiene ${v.k} ${v.k === 1 ? 'pan' : 'panes'}. ¿Alcanza para otra ronda?` : 'Arrastra hacia arriba: cada paso es un pan para cada persona.'),
  };
  // El pan del centro de la lección. mal: cortes disparejos; k: tajadas tomadas; arr, aba: los dos números.
  const MALO = [0, 0.14, 0.46, 0.62, 1];
  M['nr-fr-pan'] = {
    alto: 164, v: { d: 4, k: 1, mal: 0, arr: 1, aba: 1, nota: '' },
    mandos: {
      k: { et: 'Cuántas tajadas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 * v.k / v.d, 88], de: (x, y, v) => (x - 30) * v.d / 280, limita: v => v.k <= v.d },
      d: { et: 'Entre cuántos se reparte', min: 2, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 / v.d, 88], de: x => 280 / Math.max(1, x - 30) },
    },
    calc: v => ({ p: v.k / v.d }),
    dib(v) {
      const d = Math.max(1, R(v.d));
      let s = H.noche(164) + H.r(14, 74, 312, 8, 'barro2', 4);
      if (v.mal > 0.01) s += lista(4, i => { const a = i / 4 + (MALO[i] - i / 4) * v.mal, b = (i + 1) / 4 + (MALO[i + 1] - (i + 1) / 4) * v.mal; return H.r(31 + 280 * a, 30, 280 * (b - a) - 2, 44, 'barro', 6) + H.r(31 + 280 * a, 62, 280 * (b - a) - 2, 12, 'velo', 6); }).join('');
      else s += pan(30, 30, 280, 44, d, v.k);
      return s + H.f(v.arr, H.t(170, 116, R(v.k), 'b ho'), 'arriba') + H.f(Math.max(v.arr, v.aba), H.l(156, 122, 184, 122, 'lib fino'), 'raya') + H.f(v.aba, H.t(170, 141, d, 'b ha'), 'abajo')
        + H.f(v.arr * v.aba > 0.5 ? 1 : v.arr, H.t(148, 116, 'se toman', 's ho', 'end'), 'dn') + H.f(v.aba, H.t(148, 141, 'partes iguales', 's ha', 'end'), 'dd') + H.t(170, 126, v.nota, 'b ho');
    },
    lee: v => `$${T(R(v.k), R(v.d))}$`,
    dice: v => `El pan va en ${R(v.d)} partes iguales. Cada una es 1/${R(v.d)}.`,
  };
  // El cuchillo repite la primera tajada: 28 dedos para 4 personas.
  M['nr-fr-corte'] = {
    alto: 172, v: { s: 4 },
    mandos: { s: { et: 'Dedos por tajada', min: 4, max: 9, paso: 1, cara: 'h', en: v => [30 + 10 * v.s, 80], de: x => (x - 30) / 10 } },
    calc: v => ({ s: 28 - 4 * v.s }),
    dib(v) {
      const n = 4, x = 30, s0 = v.s * 10, ult = i => Math.min(280, (i + 1) * s0) - Math.min(280, i * s0);
      return H.noche(172) + H.suelo(140, 172) + lista(29, i => H.l(x + i * 10, 14, x + i * 10, i % 7 ? 18 : 22, 'li')).join('') + lista(n, i => H.r(x + i * s0 + 1, 26, ult(i) - 2, 38, ult(i) < s0 - 0.5 ? 'rojo' : 'oro', 5) + H.r(x + i * s0 + 1, 54, ult(i) - 2, 10, 'velo', 5) + tinta(x + i * s0 + ult(i) / 2, 50, R(ult(i) / 10), 'b')).join('')
        + H.f(n * s0 < 279 ? 1 : 0, H.r(x + n * s0 + 1, 26, Math.max(0, 279 - n * s0), 38, 'barro2', 5), 'sobra') + H.l(x + s0, 20, x + s0, 80, 'lib')
        + lista(n, i => nom(H.persona(66 + i * 70, 168, 0.72, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 2 ? 'corto' : 'largo', mano: [12, -54] }), `com${i}`)).join('');
    },
    lee: (v, c) => (c.s >= 0 ? `$4 \\cdot ${v.s} = ${4 * v.s}$, \\ ${c.s ? `$\\text{sobran } ${c.s}$` : '$\\text{no sobra nada}$'}`.replace(', \\ ', ' · ') : `$4 \\cdot ${v.s} = ${4 * v.s} > 28$`),
    dice: (v, c) => (c.s > 0 ? `Sobran ${c.s} dedos de pan: las tajadas pueden ser más largas.` : c.s < 0 ? 'A la última persona le toca menos: así no son partes iguales.' : 'Cuatro tajadas del mismo largo y no sobra pan.'),
  };
  // Pan redondo: lo que se comieron y lo que queda en la bandeja.
  M['nr-fr-queda'] = {
    alto: 172, v: { d: 9, n: 0 },
    mandos: { n: { et: 'Tajadas que se comieron', min: 0, max: 8, paso: 1, cara: 'xy', en: v => [104 + 62 * Math.sin(v.n * 2 * Math.PI / v.d), 86 - 62 * Math.cos(v.n * 2 * Math.PI / v.d)], de: (x, y, v) => giro(x, y, 104, 86) * v.d / 360 } },
    calc: v => ({ q: v.d - v.n }),
    dib(v, K, c) {
      const g = 360 / v.d;
      return H.noche(172) + H.c(104, 86, 76, 'gris2') + H.c(104, 86, 70, 'hueco') + lista(v.d, i => (i >= v.n - 0.01 ? tajada(104, 86, 62, i * g + 1.2, (i + 1) * g - 1.2, 'barro') + tajada(104, 86, 48, i * g + 3, (i + 1) * g - 3, 'oro') : tajada(104, 86, 62, i * g + 1.2, (i + 1) * g - 1.2, 'velo2'))).join('')
        + H.t(256, 56, 'se comieron', 's hm') + H.t(256, 80, R(v.n), 'b ha') + H.t(256, 112, 'quedan', 's hm') + H.t(256, 136, R(c.q), 'b ho');
    },
    lee: (v, c) => `$\\text{quedan } ${T(c.q, v.d)}$`,
    dice: (v, c) => (c.q === 4 ? 'Quedan 4 en la bandeja. Lo demás se lo comieron.' : `Se han comido ${v.n} de ${v.d}. En la bandeja quedan ${c.q}.`),
  };
  // 24 jarras: g grupos iguales, k tomadas; c: cuántas son de cerveza (para las clases).
  const jarra = (x, y, cls) => H.p(`M${x - 5} ${y - 13} H${x + 5} L${x + 4} ${y - 8} Q${x + 11} ${y + 2} ${x + 4} ${y + 14} H${x - 4} Q${x - 11} ${y + 2} ${x - 4} ${y - 8} Z`, cls) + H.r(x - 6, y - 15, 12, 3, 'velo2', 1);
  M['nr-fr-jarras'] = {
    alto: 156, v: { g: 0, k: 0, c: 0, l: 0 },
    mandos: { k: { et: 'Cuántas jarras', min: 0, max: 24, paso: 1, cara: 'h', en: v => [20 + v.k * 12.5, 138], de: x => (x - 20) / 12.5 } },
    calc: v => ({ p: 24 / Math.max(1, v.g) }),
    dib(v) {
      const g = R(v.g), w = g ? 300 / g : 0;
      return H.noche(156) + lista(g, i => H.r(21 + i * w, 20, w - 2, 98, i * 24 / g < v.k - 0.01 ? 'monte' : 'velo2', 8)).join('')
        + lista(24, i => jarra(20 + ((i / 2 | 0) + 0.5) * 25, 46 + (i % 2) * 46, v.c ? (i < v.c - 0.01 ? 'oro' : 'azul') : i < v.k - 0.01 ? 'oro' : 'barro2')).join('') + H.f(v.c ? c01(2 * v.l) * c01(3 - 2 * v.l) : 0, H.p('M20 122 V128 H320 V122', 'lib fino') + H.t(170, 148, 'todo el grupo: 24', 'ho'), 'todas') + H.f(c01(2 * v.l - 3), H.p('M20 122 V128 H106 V122', 'lio fino') + H.t(63, 148, 'cerveza: 7', 'ho') + H.p('M109 122 V128 H320 V122', 'lia fino') + H.t(214, 148, 'agua: 17', 'ha'), 'clases') + H.f(v.c ? 0 : 1, H.l(20 + v.k * 12.5, 14, 20 + v.k * 12.5, 124, 'lil pun'), 'corte');
    },
    lee: v => `$${R(v.k)} \\text{ de } 24$`,
    dice: v => `Llevas ${R(v.k)} ${R(v.k) === 1 ? 'jarra' : 'jarras'}. Mira cuántos grupos completos van.`,
  };
  // Una vara de tres codos; cada codo, siete palmos.
  M['nr-fr-codos'] = {
    alto: 164, v: { k: 0 },
    mandos: { k: { et: 'Cuántos palmos', min: 0, max: 21, paso: 1, cara: 'h', en: v => [20 + v.k * 100 / 7, 73], de: x => (x - 20) * 7 / 100 } },
    calc: v => ({ e: Math.floor(v.k / 7), s: v.k % 7 }),
    dib: v => H.noche(164) + H.r(20, 60, 300, 26, 'barro', 3) + H.r(20, 60, v.k * 100 / 7, 26, 'oro', 3) + H.r(20, 78, 300, 8, 'velo', 3) + lista(22, i => H.l(20 + i * 100 / 7, i % 7 ? 60 : 54, 20 + i * 100 / 7, i % 7 ? 71 : 92, 'lin')).join('')
      + lista(4, i => H.t(20 + i * 100, 112, i, 'b ho')).join('') + lista(21, i => H.f(c01(v.k - i), H.p(`M${R(200 + i * 1000 / 7) / 10} 54 Q${R(200 + (i + 0.5) * 1000 / 7) / 10} 34 ${R(200 + (i + 1) * 1000 / 7) / 10} 54`, 'lil fino'), `salto${i}`)).join('')
      + H.suelo(136, 164, 'agua') + H.p('M0 136 Q14 130 28 136 T56 136 T84 136 T112 136 T140 136 T168 136 T196 136 T224 136 T252 136 T280 136 T308 136 T340 136 V142 H0 Z', 'agua2') + H.t(20, 26, 'codos', 's hm', 'start') + H.t(320, 26, 'cada salto: 1 palmo', 's hl', 'end'),
    lee: v => `$${T(R(v.k), 7)}$`,
    dice: (v, c) => (!v.k ? 'Arrastra: cada salto es un palmo, un séptimo de codo.' : `${v.k} ${v.k === 1 ? 'palmo' : 'palmos'}: ${c.e ? `${c.e} ${c.e === 1 ? 'codo' : 'codos'}${c.s ? ` y ${c.s} más` : ' justos'}` : 'todavía no llega a un codo'}.`),
  };
  // Un solo codo, en dedos: 7 palmos de 4 dedos.
  M['nr-fr-dedos'] = {
    alto: 144, v: { n: 0 },
    mandos: { n: { et: 'Cuántos dedos', min: 0, max: 28, paso: 1, cara: 'h', en: v => [30 + v.n * 10, 100], de: x => (x - 30) / 10 } },
    calc: v => ({ p: v.n / 4 }),
    dib: v => H.noche(144) + lista(7, i => H.r(30.5 + i * 40, 40, 39, 40, i % 2 ? 'barro' : 'barro2', 2) + H.r(30.5 + i * 40, 40, Math.max(0, Math.min(39, v.n * 10 - i * 40)), 40, 'oro', 2)).join('') + lista(29, i => H.l(30 + i * 10, i % 4 ? 68 : 40, 30 + i * 10, 80, 'lin')).join('')
      + H.l(30 + v.n * 10, 32, 30 + v.n * 10, 100, 'lil') + H.t(30, 26, 'un codo real: 28 dedos', 's hm', 'start') + H.t(310, 130, `${R(v.n)} dedos`, 'ho', 'end'),
    lee: v => `$${R(v.n)} \\text{ de } 28$`,
    dice: v => (v.n % 4 ? `Vas en ${R(v.n)} ${R(v.n) === 1 ? 'dedo' : 'dedos'}: ese palmo quedó a medias.` : `${R(v.n)} dedos son ${v.n / 4} de los 7 palmos del codo.`),
  };
  M['nr-fr-v1'] = hisVueltas([
    () => H.c(170, 84, 56, 'gris2') + tajada(170, 84, 56, 0, 180, 'luna') + [[186, 62, 7], [202, 96, 9], [182, 118, 5]].map(q => H.c(...q, 'velo')).join('') + H.t(256, 80, 'la mitad', 'ho', 'start') + H.t(256, 98, 'iluminada', 's hm', 'start'),
    () => H.planeta(84, 82, 52, 'agua') + H.p('M52 56 Q70 36 92 44 Q98 58 82 66 Q74 82 62 78 Q50 72 52 56 Z M94 74 Q116 70 122 86 Q118 108 102 118 Q92 98 94 74 Z', 'hoja') + lista(10, i => H.r(166 + i * 15.6, 66, 14, 34, i < 7 ? 'azul' : 'hoja', 3)).join('') + H.t(220, 122, '7 de agua', 's ha') + H.t(300, 122, '3 de tierra', 's hl'),
    () => lista(5, i => H.l(52 + i * 59, 92, 52 + i * 59, 132) + H.e(52 + i * 59, 68, 22, 26, i ? 'azul' : 'rojo') + H.e(45 + i * 59, 58, 5, 8, 'velo2')).join('') + H.t(52, 152, 'oxígeno', 's hr') + H.t(226, 152, 'casi todo, nitrógeno', 's ha'),
    () => H.p('M70 132 A100 100 0 0 1 270 132 Z', 'gris2') + H.p('M84 132 A86 86 0 0 1 256 132 Z', 'hueco') + lista(5, i => H.l(170 - 84 * Math.cos(i * Math.PI / 4), 132 - 84 * Math.sin(i * Math.PI / 4), 170 - 72 * Math.cos(i * Math.PI / 4), 132 - 72 * Math.sin(i * Math.PI / 4), 'lib')).join('') + H.l(170, 132, 170 + 64 * Math.cos(Math.PI / 4), 132 - 64 * Math.sin(Math.PI / 4), 'lir') + H.c(170, 132, 7, 'rojo') + H.t(104, 156, 'vacío', 's hm') + H.t(236, 156, 'lleno', 's hm') + H.t(256, 62, '3/4', 'b ho', 'start'),
  ]);

  xpNarra('ari-fracciones-1', {
    historia: simMira('nr-fr-egipto', 'Esta es la historia de seis panes, diez personas y un **escriba** en apuros.', {}, [
      ['Egipto, hace unos 3 500 años. Ahmes copia en un papiro problemas que ya eran viejos.', {}],
      ['Los primeros hablan de repartir pan. Y siempre hay diez personas en la fila.', { es: 0, ge: 1 }],
      ['Con diez panes sería fácil, uno para cada quien. Pero en uno de ellos solo hay seis.', { p: 6 }],
      ['Nadie va a recibir un pan entero, y todos deben recibir lo mismo.', { m: 1 }],
      ['¿Cómo se corta? ¿Y cómo se escribe una cantidad más pequeña que uno?', { q: 1 }],
    ], 'Para nombrar lo que es menos que uno hacen falta las **fracciones**.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-fr-rondas', 'Un buen día llegan **26 panes** para diez personas. Reparte rondas completas, hasta que no alcance para otra.',
      { v: { k: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántos panes quedan sin repartir?', ops: ['6', '2', '16'], bien: 0, porque: 'Dos rondas gastan 20 panes: 26 = 10 · 2 + 6. El 2 es lo que recibe cada persona.' } }, 'La división deja un residuo: **seis panes** que no se pueden dar enteros.')),
    ideas: [
      ['Partes iguales', ['corta-iguales'],
        simMira('nr-fr-pan', 'Un pan se puede cortar de mil maneras. Solo una sirve para **repartir**.', { d: 1, k: 0, arr: 0, aba: 0, nota: 'un pan entero' }, [
          ['Este pan completo es el entero, o la unidad.', {}],
          ['Dos pedazos iguales: cada uno es una mitad.', { d: 2, k: 1, nota: 'una mitad' }],
          ['Cuatro pedazos iguales: cada uno es un cuarto.', { d: 4, nota: 'un cuarto' }],
          ['También son cuatro pedazos, pero disparejos. Ninguno es un cuarto.', { mal: 1, nota: 'disparejos' }],
          ['Las fracciones solo nombran partes iguales.', { mal: 0, nota: 'cuatro cuartos' }],
        ], 'Una **fracción** nombra partes **iguales**.'),
        simHaz('nr-fr-corte', 'Este pan mide **28 dedos** y es para cuatro. El cuchillo repite tu primera tajada: arrástrala hasta que todos reciban lo mismo.',
          { v: { s: 4 }, hasta: c => c.s === 0, sol: { s: 7 }, predice: { q: '¿Cuántos dedos mide cada tajada?', ops: ['4', '14', '7'], bien: 2, porque: 'Repartir 28 entre 4 da 7. El 4 dice cuántas tajadas son, no cuánto miden.' } }, 'Partes iguales: el largo se divide entre el número de partes.')],
      ['Arriba y abajo', ['fr-torta'],
        simMira('nr-fr-pan', 'Una fracción se escribe con **dos números** y una raya.', { d: 10, k: 0, arr: 0, aba: 0 }, [
          ['Un pan para diez: se corta en diez partes iguales. Ese 10 va abajo.', { aba: 1 }],
          ['El de abajo es el denominador: dice en cuántas partes se cortó.', {}],
          ['Toma tres tajadas. Ese 3 va arriba y es el numerador.', { k: 3, arr: 1 }, `$${T(3, 10)}$`],
          ['Se lee «tres décimos». Con otros cortes serían tercios, quintos, sextos…', {}],
          ['Las diez tajadas juntas vuelven a ser el pan entero.', { k: 10 }, `$${T(10, 10)} = 1$`],
        ], '**Abajo**: en cuántas partes iguales se cortó. **Arriba**: cuántas se toman.'),
        simHaz('nr-fr-pan', 'Este pan era para cuatro: a cada quien, $\\tfrac{1}{4}$. Llegan más y ahora son **ocho**. Arrastra el borde de la tajada.',
          { v: { d: 4, k: 1 }, mueve: ['d'], hasta: (c, v) => v.d === 8, sol: { d: 8 }, predice: { q: 'La tajada de 1/8, junto a la de 1/4, es…', ops: ['el doble', 'la mitad', 'igual'], bien: 1, porque: 'El pan es el mismo. Con el doble de personas, cada tajada es la mitad.' } }, 'Número más grande **abajo**, tajadas más **pequeñas**.'),
        simHaz('nr-fr-queda', 'Un pan redondo de nueve tajadas llega a la mesa. Arrastra el borde: lo que recorres se lo comen. Para cuando **queden 4**.',
          { hasta: c => c.q === 4, sol: { n: 5 }, predice: { q: '¿Qué fracción del pan se comieron?', ops: ['4/9', '5/4', '5/9'], bien: 2, porque: 'De 9 quedan 4: faltan 5. El entero sigue siendo el pan completo, 9 novenos.' } }, 'Lo comido y lo que queda completan el entero: $\\tfrac{5}{9}$ y $\\tfrac{4}{9}$.')],
      ['Un grupo también se parte', ['fr-grupo', 'fr-del-conjunto'],
        simMira('nr-fr-jarras', 'A los obreros les pagaban con pan y **cerveza**. Aquí hay 24 jarras.', { g: 0, k: 0 }, [
          ['El entero no tiene que ser una sola cosa. Ahora el entero son las 24 jarras.', {}],
          ['Para sacar tercios, se arman tres grupos iguales. Cada uno tiene 8.', { g: 3 }, '$24 \\div 3 = 8$'],
          ['Un tercio de las jarras es un grupo.', { k: 8 }, `$${T(1, 3)} \\text{ de } 24 = 8$`],
          ['Dos tercios son dos grupos.', { k: 16 }, `$${T(2, 3)} \\text{ de } 24 = 2 \\cdot 8 = 16$`],
        ], 'Abajo: cuántos **grupos iguales**. Arriba: cuántos grupos se toman.'),
        xpLazo('ari-divisibilidad-1', simHaz('nr-fr-jarras', 'De las 24 jarras, $\\tfrac{5}{6}$ van para la obra. Ya están en seis grupos iguales: arrastra **el corte** hasta tomar esa parte.',
          { v: { g: 6, k: 0 }, hasta: (c, v) => v.k === 20, sol: { k: 20 }, predice: { q: '¿Cuántas jarras son?', ops: ['5', '20', '19'], bien: 1, porque: 'Cada grupo tiene 24 ÷ 6 = 4 jarras, y cinco grupos son 20.' } }, '6 es divisor de 24: por eso los grupos salen justos.')),
        simMira('nr-fr-jarras', '¿Y si en el grupo hay **dos clases** de jarras? Mira cuál es el entero.', { g: 0, k: 0, c: 24 }, [
          ['Siete jarras tienen cerveza. Las otras 17, agua.', { c: 7 }, '$7 + 17 = 24$'],
          ['¿Qué fracción de las jarras tiene cerveza? Abajo van todas, las 24.', { l: 1 }, `$${T('?', 24)}$`],
          ['Arriba, solo las de cerveza.', { l: 2 }, `$${T(7, 24)}$`],
          ['Escribir 7 sobre 17 compararía cerveza con agua, no con el grupo.', { l: 1 }],
          ['Las dos partes juntas completan el grupo.', { l: 2 }, `$${T(7, 24)} \\ \\text{y} \\ ${T(17, 24)} \\to ${T(24, 24)}$`],
        ], 'Con dos clases, abajo va **todo** el grupo.'),
        xpHaz('casillas', 'En la obra hay **7** panaderas y **6** cargadores. ¿Qué fracción **del grupo** es cada oficio?',
          { filas: [{ tex: '$\\text{panaderas}$', r: '7/13' }, { tex: '$\\text{cargadores}$', r: '6/13' }, { tex: '$\\text{todo el grupo}$', r: '13/13' }], fichas: ['7/13', '6/13', '13/13', '7/6', '6/7'], pista: 'Cuenta primero cuántas personas hay en total.' }, 'El entero es el grupo: 13 personas.')],
      ['Un punto en la recta', ['fr-en-recta'],
        simMira('nr-fr-codos', 'Los egipcios medían con una vara: el **codo real**, que tenía siete palmos.', {}, [
          ['Cada codo está partido en siete partes iguales. Un palmo es un séptimo de codo.', { k: 1 }, `$${T(1, 7)}$`],
          ['Desde el 0 se cuentan saltos. Cuatro palmos son cuatro séptimos.', { k: 4 }, `$${T(4, 7)}$`],
          ['Con siete saltos se completa un codo.', { k: 7 }, `$${T(7, 7)} = 1$`],
          ['Y nadie obliga a parar: el que sigue es ocho séptimos.', { k: 8 }, `$${T(8, 7)}$`],
        ], 'Cada fracción es un **punto**: abajo, el tamaño del salto; arriba, cuántos saltos.'),
        xpLazo('ari-signos-1', simHaz('nr-fr-codos', 'Es la misma recta de los números con signo, con marcas entre enteros. Lleva **la medida** a $\\tfrac{16}{7}$ de codo.',
          { v: { k: 0 }, hasta: (c, v) => v.k === 16, sol: { k: 16 }, predice: { q: '¿Dónde va a caer?', ops: ['Antes del 1', 'Entre 1 y 2', 'Entre 2 y 3'], bien: 2, porque: 'Dos codos gastan 14 palmos, y sobran 2: queda poco después del 2.' } }, 'Si arriba hay más que abajo, el punto pasa del **1**.'))],
      ['Más de un entero', ['fr-mixto'],
        simMira('nr-fr-unidades', 'Cuando un pan no alcanza, se empieza **otro**.', { d: 3, n: 0 }, [
          ['Dos tercios: menos que un pan. Es una fracción propia.', { n: 2 }, `$${T(2, 3)} < 1$`],
          ['Tres tercios: un pan justo.', { n: 3 }, `$${T(3, 3)} = 1$`],
          ['Siete tercios llenan dos panes y empiezan otro. Es impropia: pasa de 1.', { n: 7 }, `$${T(7, 3)} > 1$`],
          ['También se dice «dos enteros y un tercio». Eso es un número mixto.', { mix: 1 }, `$${T(7, 3)} = 2\\,${T(1, 3)}$`],
          ['Es una división: el cociente son los enteros; el residuo, los pedazos sueltos.', {}, '$7 = 2 \\cdot 3 + 1$'],
        ], 'De **impropia** a **mixto**: se divide.'),
        xpLazo('ari-operar-4', simHaz('nr-fr-unidades', 'Una familia recibe $3\\,\\tfrac{2}{5}$ de pan. Van cortados en **quintos**: pon pedazos hasta completarla.',
          { v: { d: 5, n: 0 }, hasta: (c, v) => v.n === 17, sol: { n: 17 }, predice: { q: '¿Cuántos quintos son?', ops: ['10', '17', '6'], bien: 1, porque: 'Tres panes son 3 · 5 = 15 quintos, y 2 más son 17.' } }, '**Mixto** a **impropia**: entero por el de abajo, más el de arriba.'))],
    ],
    aparece: simMira('nr-fr-v1', 'Las fracciones no se quedaron en la **panadería**.', {}, [
      ['En cuarto creciente vemos iluminada la mitad de la cara de la Luna.', {}, `$${T(1, 2)}$`],
      ['Unos siete décimos de la superficie de la Tierra son agua.', { s: 1 }, `$${T(7, 10)}$`],
      ['De cada cinco partes del aire que respiras, cerca de una es oxígeno.', { s: 2 }, `$${T(1, 5)}$`],
      ['Y la aguja del tanque de un carro habla en cuartos.', { s: 3 }, `$${T(3, 4)}$`],
    ], 'Cuando algo se parte en partes **iguales**, hay una fracción.'),
    error: simHaz('nr-fr-dicho', 'Error común: de un pan se comieron **3** tajadas y quedan **4**. Alguien dice: «se comieron $\\tfrac{3}{4}$». Cambia los cortes de abajo hasta que diga la verdad.',
      { v: { a: 3, b: 7, n: 3, d: 4, tapa: 1, ta: 'el pan', tb: 'lo que dijo' }, hasta: c => c.ok, sol: { d: 7 }, predice: { q: '¿Qué fracción se comieron?', ops: ['3/7', '3/4', '4/3'], bien: 0, porque: 'El pan tenía 3 + 4 = 7 tajadas, y ese total va abajo.' } }, 'Abajo van **todas** las partes, no solo las que quedaron.'),
    errorJuegos: ['fr-lee-dibujo'],
    problema: simHaz('nr-fr-dedos', 'Un codo real tenía 28 dedos. Un carpintero necesita una tabla de $\\tfrac{5}{7}$ de codo. ¿Hasta qué **dedo** corta?',
      { hasta: (c, v) => v.n === 20, sol: { n: 20 }, predice: { q: '¿En qué dedo va el corte?', ops: ['5', '4', '20'], bien: 2, porque: 'Un séptimo del codo son 28 ÷ 7 = 4 dedos, y cinco séptimos, 20.' } }, 'El codo es el grupo: 28 dedos en siete partes iguales.'),
    final: simMira('nr-fr-egipto', 'Volvamos a la fila. Seis panes, diez personas. Así se llega a lo que escribió **Ahmes**.', { es: 0, ge: 1, p: 6 }, [
      ['Parte cinco panes por la mitad. Salen diez mitades: una para cada quien.', { c: 1, r: 1, m: 1 }, `$${T(1, 2)}$`],
      ['El sexto pan lo corta en diez: un décimo más para todos.', { z: 1 }, `$${T(1, 10)}$`],
      ['Medio pan son cinco décimos. Con el otro, seis décimos.', { t: 1 }, `$${T(6, 10)}$`],
      ['La sorpresa: los egipcios casi siempre escribían fracciones con un 1 arriba.', { t: 0 }],
      ['Por eso el papiro no dice seis décimos. Dice: un medio y un décimo.', { pa: 1 }, `$${T(1, 2)} \\ \\ ${T(1, 10)}$`],
    ], 'Seis panes entre diez: a cada quien, $\\tfrac{6}{10}$ de pan.'),
    cierre: 'Abajo, en cuántas partes iguales se corta el entero; arriba, cuántas se toman.',
  });

  // ============================================================================================= 2 · la hamburguesa de un tercio
  // Una hamburguesa apoyada en (x, y); g: qué tan gruesa va la carne.
  const burger = (x, y, s, k, g = 1) => nom(H.g(x, y, s, H.e(0, 1, 40, 4, 'sombra') + H.r(-36, -11, 72, 11, 'barro2', 6) + H.r(-38, -13 - 13 * g, 76, 13 * g + 2, 'rojo2', 6) + H.r(-38, -13 - 4 * g, 76, 4 * g, 'velo', 3)
    + H.p(`M-39 ${-13 * g - 13} H39 L26 ${-13 * g - 6} L14 ${-13 * g - 13} Z`, 'oro') + H.p(`M-42 ${-13 * g - 13} Q-34 ${-13 * g - 24} -24 ${-13 * g - 17} T-6 ${-13 * g - 17} T12 ${-13 * g - 17} T30 ${-13 * g - 17} L42 ${-13 * g - 14} Q38 ${-13 * g - 10} 30 ${-13 * g - 13} Z`, 'verde')
    + H.p(`M-38 ${-13 * g - 19} Q-36 ${-13 * g - 50} 0 ${-13 * g - 50} Q36 ${-13 * g - 50} 38 ${-13 * g - 19} Z`, 'barro') + H.p(`M-28 ${-13 * g - 32} Q-22 ${-13 * g - 44} -4 ${-13 * g - 45} Q-20 ${-13 * g - 38} -22 ${-13 * g - 30} Z`, 'velo2')
    + [[-10, -38], [4, -43], [16, -36], [2, -31], [25, -28]].map(q => H.e(q[0], q[1] - 13 * g, 2.6, 1.5, 'papel')).join('')), k);
  // El mostrador: a: la rival; b: la nueva; m: mismo precio; n: gente que duda; e: encuesta; co: comparación en doceavos; di: la diferencia.
  M['nr-fr-local'] = {
    ...quieta, alto: 184, v: { a: 1, b: 0, m: 0, n: 0, e: 0, co: 0, di: 0 },
    dib(v) {
      let s = H.noche(184) + lista(9, i => H.p(`M${8 + i * 36} 0 H${44 + i * 36} V14 Q${26 + i * 36} 26 ${8 + i * 36} 14 Z`, i % 2 ? 'papel' : 'rojo')).join('') + H.suelo(140, 184, 'barro2') + H.r(0, 136, 340, 8, 'barro');
      s += H.f(v.a, burger(84, 137, 0.86, 'burger1', 0.8), 'rival') + H.f(v.b, burger(250, 137, 0.98, 'burger2', 1.25), 'nueva');
      s += H.f(v.a * (1 - v.co), H.r(54, 38, 60, 22, 'papel', 5) + tinta(84, 54, '1/4 libra'), 'letrero1') + H.f(v.b * (1 - v.co), H.r(220, 36, 60, 22, 'oro', 5) + tinta(250, 52, '1/3 libra'), 'letrero2');
      s += H.f(v.m, H.r(125, 88, 80, 24, 'lima', 6) + tinta(165, 104, 'igual precio', 's'), 'precio');
      s += H.f(v.n, nom(H.persona(158, 180, 0.8, { tela: 1, pelo: 'largo', mano: [-16, -44] }), 'cliente1') + nom(H.persona(188, 180, 0.8, { tela: 3, piel: 2, mano: [16, -40] }), 'cliente2'), 'clientes');
      s += H.f(v.e, H.p('M132 34 H206 Q214 34 214 42 V66 Q214 74 206 74 H178 L170 84 L166 74 H132 Q124 74 124 66 V42 Q124 34 132 34 Z', 'papel') + tinta(169, 51, '3 es menos', 's') + tinta(169, 66, 'que 4…', 's'), 'globo');
      s += H.f(v.co, pan(24, 27, 292, 18, 12, 3, 'carne') + pan(24, 49, 292, 18, 12, 4, 'carne') + tinta(36, 40, '1/4', 's') + tinta(36, 62, '1/3', 's'), 'doceavos');
      return s + H.f(v.di, H.r(97.5, 48, 23, 20, 'lima', 4) + H.t(166, 104, '+1/12 de libra', 'hl'), 'extra');
    },
  };
  // Una libra de carne que se reparte en d porciones; al lado, el tamaño de cada una.
  M['nr-fr-libra'] = {
    alto: 160, v: { d: 4 },
    mandos: { d: { et: 'Cuántas porciones salen', min: 2, max: 8, paso: 1, cara: 'h', en: v => [24 + 292 / v.d, 72], de: x => 292 / Math.max(1, x - 24) } },
    calc: v => ({ g: 454 / v.d }),
    dib: v => H.noche(160) + H.t(24, 18, 'una libra de carne', 's hm', 'start') + pan(24, 26, 292, 34, v.d, 1, 'carne') + H.r(20, 148, 300, 6, 'gris2', 3) + burger(170, 149, 0.86, 'burger1', 3.2 / v.d) + H.t(290, 130, `1/${R(v.d)}`, 'b ho'),
    lee: v => `$1 \\div ${R(v.d)} = ${T(1, R(v.d))}$`,
    dice: v => `Salen ${R(v.d)} porciones. Cada una es 1/${R(v.d)} de libra.`,
  };
  // Dos barras de carne del mismo largo. Arriba a/b; abajo la misma barra en e pedazos, de los que se toman n.
  M['nr-fr-onzas'] = {
    alto: 164, v: { a: 3, b: 4, e: 16, n: 0, ta: 'en cuartos', tb: 'en onzas: 16 por libra' },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 40, paso: 1, cara: 'h', en: v => [24 + 292 * v.n / v.e, 144], de: (x, y, v) => (x - 24) * v.e / 292, limita: v => v.n <= v.e } },
    calc: v => ({ s: Math.sign(R(v.n) * v.b - v.a * v.e) }),
    dib: v => H.noche(164) + H.t(24, 18, v.ta, 's hm', 'start') + pan(24, 26, 292, 34, v.b, v.a, v.sk || 'carne') + H.t(316, 18, `${v.a}/${v.b}`, 'b ho', 'end') + H.t(24, 84, v.tb, 's hm', 'start') + pan(24, 92, 292, 34, v.e, v.n, v.sk || 'carne') + H.l(24 + 292 * v.a / v.b, 22, 24 + 292 * v.a / v.b, 132, 'lil pun'),
    lee: (v, c) => `$${T(R(v.n), v.e)} ${c.s ? (c.s > 0 ? '>' : '<') : '='} ${T(v.a, v.b)}$`,
    dice: (v, c) => (c.s < 0 ? `Con ${R(v.n)} ${R(v.n) === 1 ? 'pedazo' : 'pedazos'} no se llega todavía a la raya.` : c.s ? 'Te pasaste de la raya: ahora hay más que arriba.' : 'Llegan a la misma raya: es la misma cantidad.'),
  };
  // Un bloque de a/b que se corta en f tiras a lo largo: todo se multiplica por f.
  M['nr-fr-corta'] = {
    alto: 164, v: { a: 3, b: 7, f: 1 },
    mandos: { f: { et: 'En cuántas tiras se corta cada pedazo', min: 1, max: 6, paso: 1, cara: 'v', en: v => [326, 20 + 108 / v.f], de: (x, y) => 108 / Math.max(1, y - 20) } },
    calc: v => ({ n: v.a * v.f, d: v.b * v.f }),
    dib(v) {
      const f = Math.max(1, R(v.f)), w = 286 / v.b, h = 108 / f;
      return H.noche(164) + lista(v.b * f, i => { const x = i % v.b, y = i / v.b | 0; return H.r(24 + x * w + 1, 20 + y * h + 1, w - 2, h - 2, x < v.a ? 'fuego' : 'rojo2', 4) + H.r(24 + x * w + 1, 20 + y * h + h * 0.74, w - 2, h * 0.26 - 1, 'velo', 4); }).join('')
        + H.l(310, 20 + h, 326, 20 + h, 'lib fino') + H.t(24, 150, `claros: ${v.a * f}`, 'ho', 'start') + H.t(310, 150, `en total: ${v.b * f}`, 'ha', 'end');
    },
    lee: v => `$${T(`${v.a} \\cdot ${R(v.f)}`, `${v.b} \\cdot ${R(v.f)}`)} = ${T(v.a * R(v.f), v.b * R(v.f))}$`,
    dice: (v, c) => (v.f < 2 ? 'Arrastra hacia arriba: el cuchillo corta todos los pedazos a la vez.' : `Cada pedazo se volvió ${v.f}. Hay ${c.d} en total y ${c.n} son claros.`),
  };
  // d pedazos, n claros, juntados en bloques de b.
  M['nr-fr-bloques'] = {
    alto: 144, v: { n: 18, d: 30, b: 1 },
    mandos: { b: { et: 'Tamaño del bloque', min: 1, max: 10, paso: 1, cara: 'h', en: v => [20 + v.b * 300 / v.d, 112], de: (x, y, v) => (x - 20) * v.d / 300 } },
    calc(v) { const b = R(v.b); return { ok: v.n % b === 0 && v.d % b === 0, b }; },
    dib(v, K, c) {
      const b = Math.max(1, R(v.b)), u = 300 / v.d, m = Math.ceil(v.d / b);
      return H.noche(144) + pan(20, 34, 300, 40, v.d, v.n, 'carne') + (b > 1 ? lista(m, i => { const mix = (i * b < v.n && (i + 1) * b > v.n) || (i + 1) * b > v.d; return H.p(`M${R((21.5 + i * b * u) * 10) / 10} 80 V88 H${R((18.5 + Math.min(v.d, (i + 1) * b) * u) * 10) / 10} V80`, mix ? 'lir' : (i + 1) * b <= v.n ? 'lio' : 'lia'); }).join('') : '')
        + H.l(20 + v.b * u, 28, 20 + v.b * u, 112, 'lib fino') + H.t(20, 22, b > 1 ? `bloques de ${b}` : 'pedazo por pedazo', 's hm', 'start') + H.t(320, 134, c.ok ? `${v.n / b} de ${v.d / b} ${b > 1 ? 'bloques' : 'pedazos'}` : 'así no salen justos', c.ok ? 'hl' : 'hr', 'end');
    },
    lee: (v, c) => (c.ok ? `$${T(v.n, v.d)} = ${T(v.n / c.b, v.d / c.b)}$` : `$${c.b} \\text{ no divide a los dos}$`),
    dice: (v, c) => (c.b === 1 ? 'Arrastra para juntar pedazos en bloques más grandes.' : c.ok ? `Con bloques de ${c.b} todo sale justo. ¿Habrá uno mayor?` : `Con bloques de ${c.b}, alguno queda mezclado o incompleto.`),
  };
  // Dos fracciones, una debajo de la otra; mi: la raya de la mitad; D: pedazos comunes; si: el signo.
  M['nr-fr-dos'] = {
    ...quieta, alto: 172, v: { a: 2, b: 5, c: 2, e: 7, D: 0, mi: 0, si: 0, k: 1 },
    dib(w) {
      const v = { ...w, a: R(w.a), b: R(w.b), c: R(w.c), e: R(w.e) }, D = R(v.D), A = D ? R(v.a * D / v.b) : v.a, C = D ? R(v.c * D / v.e) : v.c, x = v.a / v.b, y = v.c / v.e;
      return H.noche(172) + H.t(24, 22, D ? `${A}/${D}` : `${v.a}/${v.b}`, 'b ho', 'start') + pan(24, 30, 292, 34, D || v.b, A * v.k, 'carne') + H.t(24, 92, D ? `${C}/${D}` : `${v.c}/${v.e}`, 'b ho', 'start') + pan(24, 100, 292, 34, D || v.e, C * v.k, 'carne')
        + H.f(v.mi, H.l(170, 22, 170, 140, 'lib pun') + H.t(170, 18, 'la mitad', 's hm'), 'mitad') + H.f(v.si, H.t(170, 160, `${v.a}/${v.b} ${x > y ? '&gt;' : '&lt;'} ${v.c}/${v.e}`, 'b hl'), 'signo');
    },
  };
  // Hasta la mitad y un poco más: d pedazos, n tomados.
  M['nr-fr-mitad'] = {
    alto: 140, v: { d: 11, n: 0 },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 11, paso: 1, cara: 'h', en: v => [24 + 292 * v.n / v.d, 112], de: (x, y, v) => (x - 24) * v.d / 292 } },
    calc: v => ({ s: 2 * v.n - v.d }),
    dib: v => H.noche(140) + pan(24, 36, 292, 46, v.d, v.n, 'carne') + H.l(170, 26, 170, 92, 'lil pun') + H.t(170, 20, 'la mitad', 's hl'),
    lee: (v, c) => `$${T(R(v.n), v.d)} ${c.s > 0 ? '>' : '<'} ${T(1, 2)}$`,
    dice: (v, c) => (c.s > 0 ? `${R(v.n)} onceavos ya pasaron de la mitad.` : `${R(v.n)} ${R(v.n) === 1 ? 'onceavo' : 'onceavos'}: todavía no se llega a la mitad.`),
  };
  // Entre 1/4 y 1/3: se corta la libra en D y se mira si una marca cae en la zona.
  const dentro = D => lista(D, i => i).filter(i => i * 4 > D && i * 3 < D);
  M['nr-fr-entre'] = {
    alto: 156, v: { D: 4, z: 1 },
    mandos: { D: { et: 'En cuántos pedazos se corta', min: 4, max: 12, paso: 1, cara: 'h', en: v => [24 + 292 / v.D, 122], de: x => 292 / Math.max(1, x - 24) } },
    calc: v => ({ q: dentro(R(v.D)) }),
    dib(v) {
      const D = Math.max(1, R(v.D)), q = dentro(D), x = f => 24 + 292 * f;
      return H.noche(156) + pan(24, 48, 292, 44, D, 1, 'carne') + H.f(v.z, H.r(x(1 / 4), 40, 292 / 12, 60, 'velo2') + H.l(x(1 / 4), 34, x(1 / 4), 100, 'lia') + H.l(x(1 / 3), 34, x(1 / 3), 100, 'lio') + H.t(x(1 / 4) - 4, 28, '1/4', 'ha', 'end') + H.t(x(1 / 3) + 4, 28, '1/3', 'ho', 'start'), 'zona')
        + q.map(i => H.f(1, H.l(x(i / D), 40, x(i / D), 100, 'lil') + H.t(x(i / D) + 60, 122, `${i}/${D}`, 'b hl'), `entra${i}`)).join('') + H.t(316, 146, `pedazos de 1/${D}`, 's hm', 'end');
    },
    lee: (v, c) => (c.q.length ? `$${T(1, 4)} < ${T(c.q[0], R(v.D))} < ${T(1, 3)}$` : ''),
    dice: (v, c) => (c.q.length ? `Una marca de 1/${R(v.D)} cae en medio.` : `Con pedazos de 1/${R(v.D)} ninguna marca cae adentro. Corta más fino.`),
  };
  // Una llave que se abre en dieciseisavos de pulgada sobre una tuerca de 5/8.
  M['nr-fr-llave'] = {
    alto: 172, v: { n: 4 },
    mandos: { n: { et: 'Abertura de la llave', min: 4, max: 15, paso: 1, cara: 'h', en: v => [110 + v.n * 11, 142], de: x => (x - 110) / 11 } },
    calc: v => ({ s: v.n - 10 }),
    dib(v) {
      const a = 110, b = 110 + v.n * 11, t = v.n >= 9.99;
      return H.noche(172) + H.f(1, `<polygon class="hi gris" points="110,${t ? 74 : 40} 137,${t ? 48 : 14} 193,${t ? 48 : 14} 220,${t ? 74 : 40} 193,${t ? 100 : 66} 137,${t ? 100 : 66}"/>` + H.c(165, t ? 74 : 40, 15, 'gris2') + H.c(165, t ? 74 : 40, 10, 'hueco'), 'tuerca')
        + H.r(a - 24, 58, 23, 62, 'papel', 5) + H.r(b + 1, 58, 23, 62, 'papel', 5) + H.r(a - 24, 104, b - a + 48, 26, 'papel', 8) + H.r(a - 24, 120, b - a + 48, 10, 'velo', 5) + H.r(20, 108, a - 30, 16, 'papel', 8)
        + lista(17, i => H.l(a + i * 11, 142, a + i * 11, 142 + (i % 4 ? 6 : 11), 'li')).join('') + H.t(a, 168, '0', 's hm') + H.t(a + 176, 168, '1 pulgada', 's hm') + H.t(28, 34, 'tuerca: 5/8', 's ho', 'start');
    },
    lee: v => `$${T(R(v.n), 16)}$`,
    dice: (v, c) => (c.s < 0 ? `Con ${v.n}/16 la tuerca no entra.` : c.s ? `Con ${v.n}/16 la llave queda floja.` : 'Abraza la tuerca justo: ni floja ni apretada.'),
  };
  M['nr-fr-v2'] = hisVueltas([
    () => [[66, 40, '/2'], [170, 20, '/4'], [274, 10, '/8']].map(([x, q, t]) => H.c(x, 78, 46, 'gris2') + H.c(x, 78, 42, 'piedra2') + lista(6, i => H.l(x + 42 * Math.cos(i * Math.PI / 3), 78 + 42 * Math.sin(i * Math.PI / 3), x + q * Math.cos(i * Math.PI / 3 + 0.7), 78 + q * Math.sin(i * Math.PI / 3 + 0.7), 'lin')).join('') + H.c(x, 78, q, 'luna') + H.t(x, 150, `f${t}`, 'b ho')).join(''),
    () => H.c(104, 90, 66, 'gris') + H.c(104, 90, 60, 'papel') + tajada(104, 90, 58, 0, 90, 'oro') + lista(12, i => H.l(104 + 52 * Math.sin(i * Math.PI / 6), 90 - 52 * Math.cos(i * Math.PI / 6), 104 + 58 * Math.sin(i * Math.PI / 6), 90 - 58 * Math.cos(i * Math.PI / 6), 'lin')).join('') + H.l(104, 90, 104, 42, 'lig') + H.l(104, 90, 150, 90, 'lig') + H.c(104, 90, 4, 'negro') + H.t(256, 78, '15 de 60', 'b ha') + H.t(256, 106, 'un cuarto de hora', 's ho'),
    () => H.p('M54 44 H132 L124 136 H62 Z', 'vidrio') + H.p('M59 90 H128 L124 136 H62 Z', 'papel') + H.p('M208 44 H286 L278 136 H216 Z', 'vidrio') + H.p('M213 90 H282 L278 136 H216 Z', 'papel') + H.l(60, 90, 78, 90, 'lig') + [67, 113].map(y => H.l(214, y, 232, y, 'lig fino')).join('') + H.l(214, 90, 232, 90, 'lig') + H.t(93, 160, '1/2 taza', 'ho') + H.t(247, 160, '2/4 de taza', 'ho') + H.t(170, 96, '=', 'B hl'),
    () => H.r(50, 24, 240, 118, 'gris2', 8) + H.r(58, 32, 224, 102, 'azul', 3) + H.p('M58 134 L112 74 L146 108 L190 62 L282 134 Z', 'monte') + H.c(240, 58, 12, 'luna') + H.r(150, 142, 40, 10, 'gris2') + H.r(126, 150, 88, 6, 'gris2', 3) + H.t(170, 174, '1920 de ancho, 1080 de alto', 's ho'),
  ]);

  xpNarra('ari-fracciones-2', {
    historia: simMira('nr-fr-local', 'Esta es la historia de una **hamburguesa** que lo tenía todo para ganar.', {}, [
      ['Años 80. En Estados Unidos triunfa una hamburguesa con un cuarto de libra de carne.', {}],
      ['Una cadena de hamburguesas de Estados Unidos responde con otra de un tercio de libra.', { b: 1 }],
      ['Cuesta lo mismo y, en las pruebas de sabor, la gente la prefiere.', { m: 1 }],
      ['Pero casi nadie la pide. El dueño manda a preguntar por qué.', { m: 0, n: 1 }],
      ['Más de la mitad se queja: ¿por qué pagar lo mismo por menos carne?', { e: 1 }],
    ], '¿De verdad traía **menos** carne? Hay que aprender a comparar fracciones.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-fr-libra', 'De una libra salen 4 porciones de $\\tfrac{1}{4}$. Arrastra **el primer corte** hasta que salgan porciones de $\\tfrac{1}{3}$.',
      { v: { d: 4 }, hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: 'La porción de 1/3, junto a la de 1/4, será…', ops: ['más pequeña', 'igual', 'más grande'], bien: 2, porque: 'La misma libra entre menos porciones da pedazos más grandes, aunque 3 sea menos que 4.' } }, 'El número de abajo dice en cuántos se reparte: si **baja**, el pedazo **crece**.')),
    ideas: [
      ['La misma cantidad', ['fraccion-gemela'],
        simMira('nr-fr-onzas', 'La misma carne puede tener **varios nombres**.', { a: 1, b: 2, e: 2, n: 1, ta: 'media libra', tb: 'la misma barra' }, [
          ['Media libra: una parte de dos.', {}, `$${T(1, 2)}$`],
          ['Corta la barra de abajo en cuatro. Ahora son dos pedazos.', { e: 4, n: 2 }, `$${T(1, 2)} = ${T(2, 4)}$`],
          ['Córtala en ocho: cuatro pedazos.', { e: 8, n: 4 }, `$${T(1, 2)} = ${T(4, 8)}$`],
          ['Cambian los números, pero la carne llega siempre a la misma raya.', { e: 12, n: 6 }, `$${T(1, 2)} = ${T(6, 12)}$`],
        ], '**Equivalentes**: la misma cantidad.'),
        simHaz('nr-fr-onzas', 'Una libra tiene **16 onzas**. Arriba hay $\\tfrac{3}{4}$ de libra. Pon abajo la misma carne, en onzas.',
          { v: { n: 1 }, hasta: c => c.s === 0, sol: { n: 12 }, predice: { q: '¿Cuántas onzas son?', ops: ['3', '12', '15'], bien: 1, porque: 'Cada cuarto de libra son 4 onzas: 3 · 4 = 12. Tres cuartos son doce dieciseisavos.' } }, '$\\tfrac{3}{4}$ y $\\tfrac{12}{16}$ son la misma carne.')],
      ['Cortar más fino', ['fr-amplifica'],
        simMira('nr-fr-corta', 'No hace falta medir. Hay una manera segura de fabricar **equivalentes**.', { a: 4, b: 9, f: 1 }, [
          ['Cuatro novenos: 9 pedazos, y 4 son claros.', {}, `$${T(4, 9)}$`],
          ['Un corte a lo largo parte en dos todos los pedazos, claros y oscuros.', { f: 2 }, `$${T('4 \\cdot 2', '9 \\cdot 2')} = ${T(8, 18)}$`],
          ['Con tres tiras, todo se multiplica por 3.', { f: 3 }, `$${T('4 \\cdot 3', '9 \\cdot 3')} = ${T(12, 27)}$`],
          ['La carne es la misma. Eso se llama amplificar.', {}, `$${T(4, 9)} = ${T(12, 27)}$`],
        ], '**Amplificar**: los dos por el mismo número.'),
        xpLazo('ari-operar-3', simHaz('nr-fr-corta', 'Hay $\\tfrac{3}{7}$ de un bloque. Sube **el cuchillo** hasta que el bloque tenga **35** pedazos en total.',
          { v: { a: 3, b: 7, f: 1 }, hasta: c => c.d === 35, sol: { f: 5 }, predice: { q: '¿Cuántos pedazos claros habrá?', ops: ['31', '3', '15'], bien: 2, porque: 'De 7 a 35 se multiplica por 5, y arriba también: 3 · 5 = 15. Sumar 28 a los dos no funciona.' } }, 'Filas por columnas: el mismo 5 multiplica arriba y abajo.'))],
      ['Juntar pedazos', ['fr-simplifica', 'fr-escalera', 'fr-gemelas'],
        simMira('nr-fr-bloques', 'Ahora al revés: muchos pedacitos se juntan en **bloques** grandes.', { n: 30, d: 48, b: 1 }, [
          ['Treinta pedazos de 48. Son muchos para imaginarlos.', {}, `$${T(30, 48)}$`],
          ['Júntalos de a dos: se dividen los dos números entre 2.', { b: 2 }, `$${T(30, 48)} = ${T(15, 24)}$`],
          ['Todavía hay un número que divide a 15 y a 24: el 3.', { b: 6 }, `$${T(15, 24)} = ${T(5, 8)}$`],
          ['A 5 y a 8 solo los divide el 1. Esta fracción es irreducible.', {}, `$${T(5, 8)}$`],
          ['Dos fracciones son equivalentes si terminan en la misma irreducible.', {}],
        ], '**Simplificar**: dividir arriba y abajo por el mismo número, hasta que solo sirva el 1.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-fr-bloques', 'Hay **18** pedazos claros de 30. Júntalos en el bloque **más grande** que no mezcle colores ni deje sueltos.',
          { v: { n: 18, d: 30, b: 1 }, hasta: c => c.b === 6, sol: { b: 6 }, predice: { q: '¿De qué tamaño es ese bloque?', ops: ['6', '2', '9'], bien: 0, porque: '6 es el máximo común divisor de 18 y 30. El 9 divide a 18, pero no a 30.' } }, 'Dividir entre el **máximo común divisor** simplifica de una sola vez: $\\tfrac{18}{30} = \\tfrac{3}{5}$.')),
        xpHaz('casillas', 'Simplifica cada una hasta el final. Dos de ellas eran la **misma** cantidad.',
          { filas: [{ tex: `$${T(21, 49)}$`, r: '3/7' }, { tex: `$${T(12, 28)}$`, r: '3/7' }, { tex: `$${T(10, 14)}$`, r: '5/7' }], fichas: ['3/7', '3/7', '5/7', '6/14', '7/3'], pista: 'Busca el número más grande que divide a los dos.' }, 'Si acaban en la misma irreducible, son equivalentes.')],
      ['¿Cuál es mayor?', ['fr-signos'],
        simMira('nr-fr-dos', 'A veces basta con **mirar** para saber cuál es mayor.', { a: 3, b: 8, c: 3, e: 11, k: 1 }, [
          ['Las dos toman tres pedazos. ¿Cuáles son más grandes?', {}],
          ['Los octavos: se reparte entre menos. El signo se abre hacia la mayor.', { si: 1 }, `$${T(3, 8)} > ${T(3, 11)}$`],
          ['Otro truco: mirar la mitad. Cuatro novenos no llegan a ella.', { a: 4, b: 9, c: 6, e: 11, si: 0, mi: 1 }, `$${T(4, 9)} < ${T(1, 2)}$`],
          ['Seis onceavos sí pasan. Sin hacer cuentas, ya se sabe.', { si: 1 }, `$${T(4, 9)} < ${T(6, 11)}$`],
        ], 'Mismo número arriba: gana el de abajo **menor**. O compara cada una con la **mitad**.'),
        simHaz('nr-fr-mitad', 'Una barra va cortada en **onceavos**. Avanza hasta la primera fracción que pase de la mitad.',
          { v: { n: 2 }, hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuál es la primera?', ops: ['5/11', '6/11', '7/11'], bien: 1, porque: 'La mitad de 11 es 5.5: con 5 todavía falta, y con 6 ya se pasó.' } }, 'La mitad de abajo es tu **referencia**.'),
        simMira('nr-fr-dos', 'Si están muy cerca, hay que cortarlas en pedazos del **mismo tamaño**.', { a: 4, b: 9, c: 5, e: 12, k: 1 }, [
          ['Cuatro novenos y cinco doceavos: a ojo casi no se nota.', {}],
          ['36 se divide entre 9 y entre 12. Sirve para las dos.', { D: 36 }, `$${T(4, 9)} = ${T(16, 36)} \\qquad ${T(5, 12)} = ${T(15, 36)}$`],
          ['Ahora los pedazos son iguales y solo hay que contarlos.', {}, '$16 > 15$'],
          ['Gana la de más pedazos.', { si: 1 }, `$${T(4, 9)} > ${T(5, 12)}$`],
        ], 'Con pedazos del **mismo tamaño** gana la que tiene más.'),
        simHaz('nr-fr-onzas', '¿Qué trae más carne: $\\tfrac{4}{7}$ o $\\tfrac{3}{5}$ de libra? $\\tfrac{3}{5}$ son 21 pedazos de 35. Pon abajo los de $\\tfrac{4}{7}$, **también de 35**.',
          { v: { a: 4, b: 7, e: 35, n: 5, ta: 'cuatro séptimos', tb: 'la misma libra, en 35' }, hasta: c => c.s === 0, sol: { n: 20 }, predice: { q: '¿Cuál es mayor?', ops: ['4/7', '3/5', 'iguales'], bien: 1, porque: 'Son 20 pedazos de 35 contra 21 de 35. Gana 3/5, por muy poquito.' } }, 'Igualar los de abajo convierte la duda en un conteo.')],
      ['Siempre cabe otra', ['entre-fracciones'],
        simMira('nr-fr-entre', '¿Podría existir una hamburguesa **entre** la de $\\tfrac{1}{4}$ y la de $\\tfrac{1}{3}$?', { D: 4, z: 1 }, [
          ['Con cuartos no: ninguna marca cae en la zona clara.', {}],
          ['Con doceavos, los bordes son tres y cuatro. En medio no hay nada.', { D: 12 }, `$${T(1, 4)} = ${T(3, 12)} \\qquad ${T(1, 3)} = ${T(4, 12)}$`],
          ['Corta cada doceavo en dos: los bordes son seis y ocho.', { D: 24 }, `$${T(6, 24)} \\qquad ${T(8, 24)}$`],
          ['Y aparece el siete.', {}, `$${T(1, 4)} < ${T(7, 24)} < ${T(1, 3)}$`],
        ], 'Si no hay hueco, **corta más fino**.'),
        simHaz('nr-fr-entre', 'Busca **otra**. Arrastra el borde del primer pedazo: corta cada vez más fino hasta que una marca caiga adentro.',
          { v: { D: 4 }, hasta: c => c.q.length > 0, sol: { D: 7 }, predice: { q: '¿Cuántas fracciones hay entre 1/4 y 1/3?', ops: ['Muchísimas', 'Ninguna', 'Solo 7/24'], bien: 0, porque: '2/7 cae ahí, 3/10 también, y 3/11. Cortando más fino siempre aparece otra.' } }, 'Entre dos fracciones distintas **siempre** cabe otra.')],
    ],
    aparece: simMira('nr-fr-v2', 'Lo que confundió a los clientes lo usan a diario **otros oficios**.', {}, [
      ['En una cámara, f/8 abre menos que f/2. Número grande abajo, hueco pequeño.', {}, `$${T(1, 8)} < ${T(1, 2)}$`],
      ['Quince minutos de sesenta: por eso se dice un cuarto de hora.', { s: 1 }, `$${T(15, 60)} = ${T(1, 4)}$`],
      ['¿Se perdió el pocillo de media taza? Sirven dos de un cuarto.', { s: 2 }, `$${T(1, 2)} = ${T(2, 4)}$`],
      ['Una pantalla de 1920 por 1080 se anuncia simplificada: 16 a 9.', { s: 3 }, `$${T(1920, 1080)} = ${T(16, 9)}$`],
    ], 'Simplificar y comparar fracciones es parte de muchos oficios.'),
    error: simHaz('nr-fr-dicho', 'Error común: «sumo 1 arriba y abajo y da lo mismo: $\\tfrac{1}{3} = \\tfrac{2}{4}$». Mira las barras y cambia **los cortes** hasta que 2 pedazos sí valgan $\\tfrac{1}{3}$.',
      { v: { a: 1, b: 3, n: 2, d: 4, sk: 'carne', ta: 'un tercio', tb: 'con 2 pedazos' }, hasta: c => c.ok, sol: { d: 6 }, predice: { q: 'Si arriba hay 2, ¿qué va abajo?', ops: ['4', '5', '6'], bien: 2, porque: 'Arriba se multiplicó por 2, así que abajo también: 3 · 2 = 6.' } }, 'Equivalentes: multiplicar o dividir, **nunca** sumar o restar.'),
    problema: simHaz('nr-fr-llave', 'Una tuerca mide $\\tfrac{5}{8}$ de **pulgada** y la llave se abre en dieciseisavos. Ábrela hasta que abrace justo la tuerca.',
      { v: { n: 4 }, hasta: c => c.s === 0, sol: { n: 10 }, predice: { q: '¿Qué abertura sirve?', ops: ['5/16', '13/16', '10/16'], bien: 2, porque: 'De 8 a 16 se multiplica por 2: 5/8 = 10/16. Sumar 8 daría 13/16, y quedaría floja.' } }, 'En un taller, $\\tfrac{5}{8}$ y $\\tfrac{10}{16}$ son la misma llave.'),
    final: simMira('nr-fr-local', 'Ya puedes contestarles a los **clientes** de aquella encuesta.', { b: 1, n: 1, e: 1 }, [
      ['Vieron que 3 es menos que 4 y creyeron que un tercio era menos que un cuarto.', {}],
      ['Corta las dos libras en doce pedazos iguales.', { n: 0, e: 0, co: 1 }, `$${T(1, 4)} = ${T(3, 12)} \\qquad ${T(1, 3)} = ${T(4, 12)}$`],
      ['La nueva traía un pedazo más: un doceavo de libra, casi 38 gramos.', { di: 1 }, `$${T(1, 3)} > ${T(1, 4)}$`],
      ['Más carne, mejor sabor y el mismo precio. Y fracasó.', { di: 0 }],
      ['El dueño contó años después que la venció una fracción mal leída.', { n: 1 }],
    ], 'Un tercio es **más** que un cuarto: se reparte entre menos.'),
    cierre: 'Multiplicar o dividir arriba y abajo no cambia la cantidad; para comparar, pedazos del mismo tamaño.',
  });

  // ============================================================================================= 3 · «Take Five», cinco cuartos
  // Una nota de música: t = 1 redonda, 2 blanca, 4 negra, 8 corchea, 16 semicorchea (el número es el de abajo de su fracción).
  const nota = (x, y, t, cls = 'papel') => H.e(x, y, 6, 4.4, cls) + (t < 4 ? H.e(x, y, 3.4, 2.1, 'hueco') : '') + (t > 1 ? H.r(x + 4.4, y - 23, 1.7, 23, cls, 0.8) : '')
    + (t > 4 ? H.p(`M${x + 5} ${y - 23} q9 5 5 14 q0 -6 -5 -8 Z`, cls) : '') + (t > 8 ? H.p(`M${x + 5} ${y - 16} q9 5 5 14 q0 -6 -5 -8 Z`, cls) : '');
  // El cuarteto en el escenario. b: pulsos por compás; on: los que ya sonaron; num: el 5/4 del papel; tr: 3 + 2; di: el disco.
  M['nr-fr-club'] = {
    ...quieta, alto: 186, v: { b: 4, on: 0, luz: 0, num: 0, tr: 0, di: 0 },
    dib(v) {
      const px = i => 74 + i * 48;
      let s = H.noche(186) + H.f(1 - v.di, H.p('M70 0 H110 L150 158 H36 Z', 'velo2') + H.p('M230 0 H270 L308 158 H196 Z', 'velo2'), 'focos') + H.suelo(156, 186, 'barro2') + H.r(0, 153, 340, 5, 'barro');
      s += H.f(1 - v.di, nom(H.persona(112, 160, 0.92, { piel: 1, tela: 2, mano: [-22, -30] }), 'pianista') + H.l(38, 126, 38, 158, 'lin') + H.l(84, 126, 84, 158, 'lin') + H.p('M22 124 V104 Q40 98 54 104 Q68 111 90 109 V124 Z', 'negro') + H.p('M24 103 L78 70 L90 108 Q68 110 54 103 Q40 97 24 103 Z', 'gris2') + H.r(80, 116, 20, 5, 'papel', 1), 'piano');
      s += H.f(1 - v.di, nom(H.persona(184, 150, 0.92, { piel: 2, tela: 1, mano: [20, -44] }), 'baterista') + H.l(206, 112, 220, 100, 'lin') + H.l(150, 104, 150, 158, 'lib fino') + H.l(222, 104, 222, 158, 'lib fino') + H.e(150, 103, 17, 3.4, 'oro') + H.e(222, 103, 17, 3.4, 'oro') + H.r(154, 116, 24, 16, 'rojo2', 4) + H.r(192, 116, 24, 16, 'rojo2', 4) + H.c(185, 141, 19, 'rojo') + H.c(185, 141, 15, 'papel'), 'bateria');
      s += H.f(1 - v.di, nom(H.persona(280, 162, 0.98, { piel: 1, tela: 3, mano: [-15, -36] }), 'saxofonista') + H.p('M273 98 L262 102 L256 136 Q254 146 247 145 Q241 143 242 132 L232 128 Q230 152 246 154 Q260 155 264 138 L269 106 L275 102 Z', 'oro') + [112, 120, 128].map(y => H.c(262.5 - (y - 112) * 0.17, y, 1.8, 'barro2')).join(''), 'saxo');
      s += H.f(v.di, H.c(170, 104, 74, 'negro') + [64, 54, 44].map(r => H.c(170, 104, r, r === 54 ? 'hueco' : 'negro')).join('') + H.c(170, 104, 29, 'oro') + H.c(170, 104, 4, 'hueco') + tinta(170, 94, 'Take', 's') + tinta(170, 122, 'Five', 's'), 'disco');
      s += lista(5, i => H.f((i < 4 ? 1 : c01(v.b - 4)) * (1 - v.di), H.c(px(i), 28, 15, i < v.on - 0.01 ? (v.tr > 0.5 && i > 2 ? 'azul' : 'oro') : 'gris2') + (i < v.on - 0.01 ? tinta(px(i), 33, i + 1, 'b') : H.t(px(i), 33, i + 1, 'b hm')), `pulso${i}`)).join('');
      return s + H.f(v.num, H.r(298, 34, 34, 62, 'papel', 4) + tinta(315, 59, 5, 'B') + tinta(315, 88, 4, 'B'), 'partitura') + H.f(v.tr, H.p('M60 50 V56 H184 V50', 'lio fino') + H.t(122, 72, '3/4', 'b ho') + H.p('M204 50 V56 H280 V50', 'lia fino') + H.t(242, 72, '2/4', 'b ha'), 'grupos');
    },
  };
  // Dos sumandos en fila y, debajo, la misma cinta en D pedazos por entero. L: cuántos enteros caben; nt: con notas encima.
  const SX = 24, SW = 292;
  M['nr-fr-suma'] = {
    alto: 172, v: { a: 1, b: 2, c: 1, d: 8, D: 8, n: 0, L: 1, nt: 1, ver: 1 },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 24, paso: 1, cara: 'h', en: v => [SX + SW * v.n / v.D / v.L, 154], de: (x, y, v) => (x - SX) * v.D * v.L / SW, limita: v => v.n <= v.D * v.L } },
    calc: v => ({ s: Math.sign(R(v.n) * v.b * v.d - (v.a * v.d + v.c * v.b) * v.D) }),
    dib(w) {
      const v = { ...w, a: R(w.a), b: Math.max(1, R(w.b)), c: R(w.c), d: Math.max(1, R(w.d)), D: R(w.D) }, u = SW / v.L, x1 = SX + u * v.a / v.b, x2 = x1 + u * v.c / v.d;
      const p = (x, d, cls, i) => H.r(x + i * u / d + 1, 48, u / d - 2, 34, cls, 6) + H.r(x + i * u / d + 1, 73, u / d - 2, 9, 'velo', 5) + (v.nt > 0.5 ? nota(x + (i + 0.5) * u / d - 2, 40, d, cls) : '');
      return H.noche(172) + H.r(SX, 48, SW, 34, 'hueco', 6) + lista(v.a, i => p(SX, v.b, 'azul', i)).join('') + lista(v.c, i => p(x1, v.d, 'oro', i)).join('') + (v.L > 1 ? H.l(SX + u, 44, SX + u, 140, 'lib pun') : '')
        + H.f(v.ver, pan(SX, 106, SW, 28, v.D * v.L, v.n, 'barra') + H.t(SX, 100, `pedazos de 1/${v.D}`, 's hm', 'start') + H.l(x2, 44, x2, 140, 'lil pun'), 'comun')
        + (v.nt > 0.5 ? '' : H.t(SX + u * v.a / v.b / 2, 40, `${v.a}/${v.b}`, 'b ha') + (v.c ? H.t((x1 + x2) / 2, 40, `${v.c}/${v.d}`, 'b ho') : ''));
    },
    lee: (v, c) => (c.s ? `$${T(R(v.n), v.D)}$` : `$${T(v.a, v.b)} + ${T(v.c, v.d)} = ${T(R(v.n), v.D)}$`),
    dice: (v, c) => (c.s < 0 ? `Van ${R(v.n)}/${v.D}: todavía falta para llegar a la raya.` : c.s ? 'Te pasaste de la raya.' : 'La medida coincide con las dos juntas.'),
  };
  // Dos golpes que se repiten: cada p pasos y cada q pasos.
  M['nr-fr-golpes'] = {
    alto: 164, v: { p: 6, q: 9, k: 0 },
    mandos: { k: { et: 'En qué paso', min: 0, max: 30, paso: 1, cara: 'h', en: v => [20 + v.k * 10, 142], de: x => (x - 20) / 10 } },
    calc: v => ({ a: v.k > 0 && v.k % v.p === 0, b: v.k > 0 && v.k % v.q === 0 }),
    dib: v => H.noche(164) + H.l(20 + v.k * 10, 26, 20 + v.k * 10, 142, 'lil fino') + [[50, v.p, 'azul', 'ha'], [104, v.q, 'oro', 'ho']].map(([y, p, cls, t]) => H.t(12, y - 20, `cada ${p}`, `s ${t}`, 'start') + H.l(20, y, 320, y, 'li') + lista(Math.floor(30 / p) + 1, i => H.c(20 + i * p * 10, y, Math.abs(i * p - v.k) < 0.3 ? 13 : 9.5, cls) + tinta(20 + i * p * 10, y + 4, i * p, 's')).join('')).join(''),
    lee: v => `$${R(v.k)}$`,
    dice: (v, c) => (!v.k ? 'En el 0 suenan los dos, pero ese no cuenta. Sigue a la derecha.' : c.a && c.b ? `En el ${v.k} suenan los dos a la vez.` : c.a ? `En el ${v.k} suena el azul, pero el otro no.` : c.b ? `En el ${v.k} suena el dorado, pero el otro no.` : `En el ${v.k} no hay golpes que coincidan.`),
  };
  // Una cinta de t pedazos de 1/D: lo ocupado (o y p) y lo que se va llenando (n).
  M['nr-fr-falta'] = {
    alto: 154, v: { t: 10, D: 8, o: 3, p: 0, n: 0, to: 'ya sonó', tn: 'falta', nt: 0 },
    mandos: { n: { et: 'Cuántos pedazos faltan', min: 0, max: 20, paso: 1, cara: 'h', en: v => [SX + SW * (v.o + v.p + v.n) / v.t, 104], de: (x, y, v) => (x - SX) * v.t / SW - v.o - v.p, limita: v => v.o + v.p + v.n <= v.t } },
    calc: v => ({ s: v.t - v.o - v.p - v.n }),
    dib(v) {
      const w = SW / v.t, y = 44;
      return H.noche(154) + pan(SX, y, SW, 40, v.t, 0, 'barra') + lista(v.t, i => { const op = c01(v.o + v.p + v.n - i); return H.f(op, H.r(SX + i * w + 1, y, w - 2, 40, i < v.o - 0.01 ? 'azul' : i < v.o + v.p - 0.01 ? 'oro' : 'lima', Math.min(6, w / 3)), `lleno${i}`); }).join('')
        + lista(Math.floor(v.t / v.D) + 1, i => H.l(SX + i * v.D * w, 36, SX + i * v.D * w, 92, 'lib fino') + H.t(SX + i * v.D * w, 30, i, 'b hm')).join('') + H.t(SX, 145, v.to, 's ha', 'start') + H.f(c01(v.n * 5), H.t(316, 146, `${v.tn}: ${R(v.n)}/${v.D}`, 'b hl', 'end'), 'cuanto');
    },
    lee: (v, c) => (c.s ? `$${T(R(v.n), v.D)}$` : `$${T(v.o + v.p, v.D)} + ${T(R(v.n), v.D)} = ${T(v.t, v.D)}$`),
    dice: (v, c) => (c.s ? `Llevas ${R(v.n)}. Todavía hay espacio sin llenar.` : 'Lleno justo, sin que sobre ni falte.'),
  };
  // Un compás de 5/4 con negras (x) y corcheas (y).
  M['nr-fr-compas'] = {
    alto: 176, v: { x: 0, y: 0 },
    mandos: {
      x: { et: 'Negras', min: 0, max: 5, paso: 1, cara: 'h', en: v => [20 + v.x * 60, 118], de: x => (x - 20) / 60, limita: v => 2 * v.x + v.y <= 10 },
      y: { et: 'Corcheas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [20 + v.x * 60 + v.y * 30, 156], de: (x, y, v) => (x - 20 - v.x * 60) / 30, limita: v => 2 * v.x + v.y <= 10 },
    },
    calc: v => ({ t: 2 * v.x + v.y, c: v.x + v.y }),
    dib: (v, K, c) => H.noche(176) + H.r(20, 62, 300, 40, 'hueco', 6) + lista(R(v.x), i => H.r(21 + i * 60, 62, 58, 40, 'azul', 6) + nota(48 + i * 60, 54, 4, 'azul')).join('') + lista(Math.min(R(v.y), 10 - 2 * R(v.x)), i => H.r(21 + v.x * 60 + i * 30, 62, 28, 40, 'oro', 6) + nota(33 + v.x * 60 + i * 30, 54, 8, 'oro')).join('')
      + lista(6, i => H.l(20 + i * 60, 58, 20 + i * 60, 106, 'li')).join('') + H.t(20, 20, `notas: ${R(c.c)}`, 'b ho', 'start') + H.t(320, 20, 'compás de 5/4', 's hm', 'end') + H.l(20 + v.x * 60, 102, 20 + v.x * 60, 118, 'lia fino') + H.l(Math.min(320, 20 + v.x * 60 + v.y * 30), 102, Math.min(320, 20 + v.x * 60 + v.y * 30), 156, 'lio fino'),
    lee: (v, c) => `$${T(v.x, 4)} + ${T(v.y, 8)} = ${T(c.t, 8)}$`,
    dice: (v, c) => (c.t < 10 ? `${c.c === 1 ? 'Va 1 nota' : `Van ${c.c} notas`} y ${c.t === 9 ? 'falta 1 octavo' : `faltan ${10 - c.t} octavos`} para llenar el compás.` : c.c === 7 ? 'Compás lleno, con siete notas.' : `Está lleno, pero con ${c.c} notas.`),
  };
  M['nr-fr-v3'] = hisVueltas([
    () => H.l(60, 24, 60, 172, 'lig') + H.r(62, 28, 200, 56, 'oro') + H.r(62, 84, 200, 28, 'azul') + H.r(62, 112, 200, 28, 'rojo') + tinta(162, 62, '1/2', 'b') + tinta(162, 103, '1/4', 'b') + tinta(162, 131, '1/4', 'b'),
    () => H.r(0, 52, 340, 128, 'agua') + H.p('M128 52 L144 34 L160 42 L176 26 L198 52 Z', 'blanco') + H.p('M112 52 H216 L226 88 L200 130 L170 160 L138 128 L104 92 Z', 'vidrio') + H.p('M170 52 H216 L226 88 L200 130 L170 160 Z', 'velo') + H.t(240, 40, '1/10', 'b hl', 'start') + H.t(240, 112, '9/10', 'b ho', 'start'),
    () => H.p('M60 40 H140 L132 140 H68 Z', 'vidrio') + H.p('M64.2 90 H135.8 L132 140 H68 Z', 'barro') + H.p('M62.2 65 H137.8 L135.8 90 H64.2 Z', 'oro') + H.l(64, 90, 82, 90, 'lig') + H.l(62, 65, 80, 65, 'lig') + H.t(156, 122, '1/2 taza de harina', 'ho', 'start') + H.t(156, 82, '1/4 de azúcar', 'ho', 'start') + H.t(156, 52, 'llega a 3/4', 'hl', 'start'),
    () => tajada(100, 90, 64, 0, 120, 'agua') + tajada(100, 90, 64, 120, 210, 'verde') + tajada(100, 90, 64, 210, 360, 'oro') + H.p('M124 62 a13 13 0 1 0 12 20 a11 11 0 0 1 -12 -20 Z', 'luna') + H.t(182, 66, '1/3 dormir: 8 horas', 'ha', 'start') + H.t(182, 92, '1/4 estudiar: 6 horas', 'hl', 'start') + H.t(182, 118, '5/12 libres: 10 horas', 'ho', 'start'),
  ]);

  xpNarra('ari-fracciones-3', {
    historia: simMira('nr-fr-club', 'Esta es la historia de un ritmo **raro** que nadie esperaba oír en la radio.', {}, [
      ['Nueva York, 1959. Casi todo el jazz cuenta de a cuatro: uno, dos, tres, cuatro.', { on: 4 }],
      ['Joe Morello, el baterista de un cuarteto, quiere algo menos común.', { on: 0 }],
      ['Pide una pieza de cinco pulsos. La escribe Paul Desmond, el saxofonista.', { b: 5, on: 5 }],
      ['En la partitura, ese compás se anota con dos números: un 5 y un 4.', { num: 1 }],
      ['¿Cómo se llenan justo cinco cuartos, con notas largas y cortas?', { num: 1, on: 2 }],
    ], 'Cada nota dura una **fracción**. Llenar un compás es **sumar** fracciones.'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-fr-onzas', 'La **redonda** es el entero. La **negra** dura $\\tfrac{1}{4}$ de ella y la semicorchea, $\\tfrac{1}{16}$. Pon abajo las semicorcheas que duran una negra.',
      { v: { a: 1, b: 4, e: 16, n: 0, sk: 'barra', ta: 'una negra', tb: 'en semicorcheas' }, hasta: c => c.s === 0, sol: { n: 4 }, predice: { q: '¿Cuántas semicorcheas son?', ops: ['4', '12', '16'], bien: 0, porque: 'De 4 a 16 se multiplica por 4, así que arriba también: 1/4 = 4/16.' } }, 'Equivalentes: la misma duración, partida en notas más cortas.')),
    ideas: [
      ['Pedazos iguales se cuentan', ['fr-junta'],
        simMira('nr-fr-suma', 'La **corchea** dura $\\tfrac{1}{8}$. Suenan tres y luego otras dos.', { a: 3, b: 8, c: 0, d: 8, D: 8, n: 0, ver: 0 }, [
          ['Tres corcheas son tres octavos.', {}, `$${T(3, 8)}$`],
          ['Suenan dos más. Todas duran lo mismo.', { c: 2 }, `$${T(3, 8)} + ${T(2, 8)}$`],
          ['Entonces basta con contar: cinco octavos.', { ver: 1, n: 5 }, `$${T(3, 8)} + ${T(2, 8)} = ${T(5, 8)}$`],
          ['El 8 no se suma: dice de qué tamaño es cada pedazo, y eso no cambió.', {}],
          ['Restar es igual: a siete octavos les quitas dos y quedan cinco.', { a: 7, c: 0 }, `$${T(7, 8)} - ${T(2, 8)} = ${T(5, 8)}$`],
        ], 'Mismo tamaño: se cuentan los de **arriba**.'),
        simHaz('nr-fr-suma', 'Ahora suenan **7** octavos y después **4** más. Mide cuánto dura todo.',
          { v: { a: 7, b: 8, c: 4, d: 8, D: 8, L: 2, n: 0 }, hasta: c => c.s === 0, sol: { n: 11 }, predice: { q: '¿Cuánto dura?', ops: ['11/16', '11/8', '3/8'], bien: 1, porque: 'Son 7 + 4 = 11 octavos. Pasó de un entero: 11/8 = 1 y 3/8.' } }, 'La suma puede pasar de **1**: $\\tfrac{11}{8} = 1\\,\\tfrac{3}{8}$.')],
      ['Primero, el mismo tamaño', ['fr-comun', 'fr-suma-arma'],
        simMira('nr-fr-suma', '¿Y si las notas duran **distinto**? Una blanca, $\\tfrac{1}{2}$, y una corchea, $\\tfrac{1}{8}$.', { a: 1, b: 2, c: 1, d: 8, D: 8, n: 0, ver: 0 }, [
          ['Son dos notas, pero no son «dos» de nada: sus tamaños no se parecen.', {}],
          ['Corta la blanca en octavos. Una mitad son cuatro octavos.', { ver: 1, n: 4 }, `$${T(1, 2)} = ${T(4, 8)}$`],
          ['Ahora todo está en octavos, y se cuenta.', { n: 5 }, `$${T(4, 8)} + ${T(1, 8)} = ${T(5, 8)}$`],
          ['A ese 8 se le llama denominador común.', {}, `$${T(1, 2)} + ${T(1, 8)} = ${T(5, 8)}$`],
        ], 'Distinto tamaño: primero **iguala** los de abajo.'),
        xpLazo('ari-divisibilidad-5', simHaz('nr-fr-golpes', 'Para sumar $\\tfrac{1}{6}$ y $\\tfrac{2}{9}$ sirve un número que esté en las dos filas. Lleva **la raya** al primero, sin contar el 0.',
          { hasta: (c, v) => c.a && c.b && v.k === 18, sol: { k: 18 }, predice: { q: '¿Cuál es el primero?', ops: ['15', '54', '18'], bien: 2, porque: 'Es el mínimo común múltiplo: 6 · 3 y 9 · 2. El 54 también sirve, pero es más grande.' } }, 'El denominador común más pequeño es el **mínimo común múltiplo**.')),
        simMira('nr-fr-suma', 'Con dieciochoavos ya se puede terminar esa **suma**.', { a: 1, b: 6, c: 2, d: 9, D: 18, n: 0, nt: 0, ver: 0 }, [
          ['Un sexto y dos novenos, uno detrás del otro.', {}, `$${T(1, 6)} + ${T(2, 9)}$`],
          ['De 6 a 18 se multiplica por 3: son tres dieciochoavos.', { ver: 1, n: 3 }, `$${T(1, 6)} = ${T(3, 18)}$`],
          ['De 9 a 18, por 2: son cuatro.', { n: 7 }, `$${T(2, 9)} = ${T(4, 18)}$`],
          ['Tres y cuatro, siete. Listo.', {}, `$${T(3, 18)} + ${T(4, 18)} = ${T(7, 18)}$`],
        ], 'Busca el múltiplo común, amplifica y suma.'),
        simHaz('nr-fr-suma', 'Una negra, $\\tfrac{1}{4}$, y **tres semicorcheas**, $\\tfrac{3}{16}$. Mide cuánto duran juntas.',
          { v: { a: 1, b: 4, c: 3, d: 16, D: 16, n: 0 }, hasta: c => c.s === 0, sol: { n: 7 }, predice: { q: '¿Cuánto suman?', ops: ['4/20', '4/16', '7/16'], bien: 2, porque: 'La negra son 4 semicorcheas: 4/16 + 3/16 = 7/16.' } }, 'Si un denominador es múltiplo del otro, ese ya sirve.')],
      ['Lo que falta', ['resta-falta'],
        simMira('nr-fr-falta', 'Un compás de $\\tfrac{5}{4}$ ya empezó. ¿Cuánto **falta** para terminarlo?', { t: 5, D: 4, o: 0, n: 0, to: '' }, [
          ['Cinco cuartos: un entero y un cuarto más.', {}, `$${T(5, 4)} = 1\\,${T(1, 4)}$`],
          ['Ya sonaron tres octavos. Entonces hay que ver todo en octavos.', { t: 10, D: 8, o: 3, to: 'ya sonó: 3/8' }, `$${T(5, 4)} = ${T(10, 8)}$`],
          ['Lo que falta es una resta: el total menos lo que sonó.', { n: 7 }, `$${T(10, 8)} - ${T(3, 8)} = ${T(7, 8)}$`],
          ['Se comprueba sumando: lo que sonó y lo que falta dan el total.', {}, `$${T(3, 8)} + ${T(7, 8)} = ${T(10, 8)}$`],
        ], '**Restar** dice cuánto falta o cuánto se usó.'),
        simHaz('nr-fr-falta', 'De este compás de $\\tfrac{5}{4}$ ya sonó una blanca, $\\tfrac{1}{2}$. **Llena** el resto con octavos.',
          { v: { t: 10, D: 8, o: 4, n: 0, to: 'ya sonó: 1/2' }, hasta: c => c.s === 0, sol: { n: 6 }, predice: { q: '¿Cuánto falta?', ops: ['4/2', '6/8', '6/4'], bien: 1, porque: '5/4 son 10/8 y 1/2 son 4/8. Faltan 6 octavos.' } }, '$\\tfrac{5}{4} - \\tfrac{1}{2} = \\tfrac{10}{8} - \\tfrac{4}{8} = \\tfrac{6}{8}$')],
      ['Con números mixtos', ['fr-cinta'],
        simMira('nr-fr-unidades', 'El cuarteto **ensaya** el lunes $1\\,\\tfrac{3}{4}$ horas y el martes $1\\,\\tfrac{2}{4}$.', { d: 4, a: 0, n: 0, sk: 'barra', uno: 'hora', son: 'horas' }, [
          ['El lunes: una hora y tres cuartos. En cuartos son siete.', { a: 7, n: 7 }, `$1\\,${T(3, 4)} = ${T(7, 4)}$`],
          ['El martes son seis cuartos más.', { n: 13 }, `$1\\,${T(2, 4)} = ${T(6, 4)}$`],
          ['Trece cuartos en total.', {}, `$${T(7, 4)} + ${T(6, 4)} = ${T(13, 4)}$`],
          ['Son tres horas completas y un cuarto.', { mix: 1 }, `$${T(13, 4)} = 3\\,${T(1, 4)}$`],
        ], 'Mixtos: pásalos a **impropias** y suma.'),
        simHaz('nr-fr-unidades', 'El miércoles ensayan $1\\,\\tfrac{1}{3}$ horas y el jueves $1\\,\\tfrac{1}{3}$ más. Agrega **los tercios** del jueves a los del miércoles.',
          { v: { d: 3, a: 4, n: 4, sk: 'barra', uno: 'hora', son: 'horas' }, hasta: (c, v) => v.n === 8, sol: { n: 8 }, predice: { q: '¿Cuántas horas van?', ops: ['2 y 2/3', '2 y 2/6', '3 y 1/3'], bien: 0, porque: 'Son 4/3 + 4/3 = 8/3, que hacen 2 horas y 2/3.' } }, 'Enteros con enteros y pedazos con pedazos del mismo tamaño.')],
      ['Llenar justo', ['fr-suman-uno', 'piezas-exactas'],
        simMira('nr-fr-suma', '¿Cuándo una suma completa **un entero**?', { a: 5, b: 8, c: 0, d: 8, D: 8, n: 5 }, [
          ['Cinco octavos: faltan tres para llegar a ocho.', {}, `$${T(5, 8)}$`],
          ['Con tres octavos se llena.', { c: 3, n: 8 }, `$${T(5, 8)} + ${T(3, 8)} = ${T(8, 8)} = 1$`],
          ['Una blanca y tres corcheas no alcanzan: siete octavos.', { a: 1, b: 2, n: 7 }, `$${T(1, 2)} + ${T(3, 8)} = ${T(7, 8)} < 1$`],
          ['Dos tercios y media se pasan: siete sextos.', { a: 2, b: 3, c: 1, d: 2, D: 6, n: 7, L: 2, nt: 0 }, `$${T(2, 3)} + ${T(1, 2)} = ${T(7, 6)} > 1$`],
        ], 'Suma **1** si arriba y abajo son iguales.'),
        xpLazo('ari-operar-2', simHaz('nr-fr-compas', 'Llena el compás de $\\tfrac{5}{4}$ con **7 notas**: unas negras, de $\\tfrac{1}{4}$, y otras corcheas, de $\\tfrac{1}{8}$.',
          { hasta: c => c.t === 10 && c.c === 7, sol: { x: 3, y: 4 }, predice: { q: 'Cinco negras lo llenan. ¿Cómo caben más?', ops: ['con más negras', 'con corcheas', 'no se puede'], bien: 1, porque: 'Una negra deja sitio a dos corcheas y suma una nota: 3 negras y 4 corcheas.' } }, '$\\tfrac{3}{4} + \\tfrac{4}{8} = \\tfrac{6}{8} + \\tfrac{4}{8} = \\tfrac{10}{8}$')),
        xpHaz('casillas', 'Primero estima: ¿llega a **1**, se pasa o no alcanza? Luego pon cada resultado.',
          { filas: [{ tex: `$${T(3, 7)} + ${T(4, 7)}$`, r: '1' }, { tex: `$${T(2, 7)} + ${T(1, 3)}$`, r: '13/21' }, { tex: `$${T(5, 6)} + ${T(1, 2)}$`, r: '4/3' }], fichas: ['4/3', '13/21', '1', '3/10', '7/14'], pista: 'Dos fracciones menores que la mitad no llegan a 1.' }, 'La **mitad** sirve para estimar una suma.')],
    ],
    aparece: simMira('nr-fr-v3', 'Pedazos que **completan** algo hay en todas partes.', {}, [
      ['La bandera de Colombia: media amarilla, un cuarto azul y un cuarto roja.', {}, `$${T(1, 2)} + ${T(1, 4)} + ${T(1, 4)} = 1$`],
      ['Un iceberg flota con cerca de un décimo afuera. Lo demás va hundido.', { s: 1 }, `$1 - ${T(1, 10)} = ${T(9, 10)}$`],
      ['En la cocina se suman tazas: media de harina y un cuarto de azúcar.', { s: 2 }, `$${T(1, 2)} + ${T(1, 4)} = ${T(3, 4)}$`],
      ['Y el día: si duermes ocho horas y estudias seis, te quedan diez.', { s: 3 }, `$${T(1, 3)} + ${T(1, 4)} = ${T(7, 12)}$`],
    ], 'Sumar para juntar; restar para saber lo que queda.'),
    error: simHaz('nr-fr-dicho', 'Error común: «dos negras suman $\\tfrac{1}{4} + \\tfrac{1}{4} = \\tfrac{2}{8}$». Mira cuánto duran arriba y corrige **los cortes** de abajo.',
      { v: { a: 2, b: 4, n: 2, d: 8, sk: 'barra', ta: 'dos negras', tb: 'lo que dijo' }, hasta: c => c.ok, sol: { d: 4 }, predice: { q: 'Con 2/8, la suma queda…', ops: ['como una negra', 'bien', 'más larga'], bien: 0, porque: '2/8 es lo mismo que 1/4: como si la segunda negra no hubiera sonado.' } }, 'Los de abajo **no** se suman: dicen el tamaño.'),
    problema: simHaz('nr-fr-falta', 'Alquilan el estudio por **3 horas**. Afinar tomó $\\tfrac{1}{2}$ hora y grabar, $1\\,\\tfrac{1}{3}$. ¿Cuánto tiempo queda? Llénalo en sextos.',
      { v: { t: 18, D: 6, o: 3, p: 8, n: 0, to: 'afinar y grabar', tn: 'queda' }, hasta: c => c.s === 0, sol: { n: 7 }, predice: { q: '¿Cuánto queda?', ops: ['1 y 1/6', '1 y 2/5', '1 y 5/6'], bien: 0, porque: 'Se usaron 3/6 + 8/6 = 11/6. De 18/6 quedan 7/6, que es 1 hora y 1/6: 70 minutos.' } }, '$3 - \\tfrac{1}{2} - 1\\,\\tfrac{1}{3} = \\tfrac{18}{6} - \\tfrac{11}{6} = \\tfrac{7}{6}$'),
    final: simMira('nr-fr-club', 'Volvamos al estudio, en **1959**. Ya sabes leer ese 5 sobre 4.', { b: 5, num: 1 }, [
      ['Cada compás son cinco negras: un entero y un cuarto.', { on: 5 }, `$${T(5, 4)} = 1\\,${T(1, 4)}$`],
      ['Una forma de contarlo es tres y dos. La suma da justo.', { tr: 1 }, `$${T(3, 4)} + ${T(2, 4)} = ${T(5, 4)}$`],
      ['Desmond creía que solo serviría de excusa para un solo de batería.', { tr: 0, on: 0 }],
      ['Y pasó lo contrario: es uno de los discos de jazz más vendidos.', { di: 1, num: 0 }],
      ['Se llama «Take Five»: toma cinco. Búscala y cuenta los pulsos.', { di: 0.99 }],
    ], 'Cinco cuartos: la suma que hizo famoso a un ritmo.'),
    cierre: 'Para sumar o restar, primero pedazos del mismo tamaño; después se cuentan los de arriba.',
  });

  // ============================================================================================= 4 · las arvejas de Mendel
  // Una arveja lisa (o arrugada, con ar) de radio r.
  const arveja = (x, y, r, ar, cls = ar ? 'oro' : 'verde') => (ar ? H.p(lista(12, i => { const a = i * Math.PI / 6, q = i % 2 ? r * 0.8 : r * 1.06; return `${i ? 'L' : 'M'}${R((x + q * Math.cos(a)) * 10) / 10} ${R((y + q * Math.sin(a)) * 10) / 10}`; }).join(' ') + ' Z', cls) + H.p(`M${x - r * 0.5} ${y - r * 0.1} q${r * 0.4} ${-r * 0.5} ${r * 0.9} ${-r * 0.1}`, 'lin fino') + H.p(`M${x - r * 0.4} ${y + r * 0.4} q${r * 0.4} ${-r * 0.3} ${r * 0.8} 0`, 'lin fino')
    : H.c(x, y, r, cls) + H.c(x - r * 0.3, y - r * 0.35, r * 0.28, 'velo2'));
  // Una mata de arveja trepando por su estaca.
  const mata = (x, y, s, k) => nom(H.g(x, y, s, H.r(-1.5, -92, 3, 92, 'tronco') + H.p('M0 0 Q12 -14 0 -28 T0 -56 T0 -86', 'lil') + [[-1, -20], [1, -34], [-1, -50], [1, -64], [-1, -78]].map(([d, h]) => H.e(d * 9, h, 8, 5, 'hoja')).join('')
    + H.p('M8 -48 Q24 -50 26 -34 Q16 -32 8 -48 Z', 'verde') + H.p('M-8 -62 Q-24 -62 -26 -46 Q-16 -46 -8 -62 Z', 'verde') + H.c(-5, -88, 4.5, 'papel') + H.c(2, -91, 4.5, 'papel')), k);
  // ge: el huerto; cr: el cruce; h1: hijas; n2: nietas; cu: el cuadro; oc: las que esconden lo arrugado.
  M['nr-fr-huerta'] = {
    ...quieta, alto: 186, v: { ge: 1, cr: 0, h1: 0, n2: 0, cu: 0, oc: 0 },
    dib(v) {
      let s = H.noche(186) + H.f(v.ge, H.r(14, 60, 120, 82, 'gris2') + H.p('M8 60 L74 26 L140 60 Z', 'barro2') + [34, 66, 98].map(x => H.r(x, 80, 16, 30, 'oro', 8)).join('') + H.r(70, 10, 5, 22, 'gris') + H.r(63, 16, 19, 5, 'gris'), 'convento') + H.suelo(142, 186, 'hoja');
      s += H.f(v.ge, [178, 224, 306].map((x, i) => mata(x, 156, 0.95, `mata${i}`)).join('') + nom(H.persona(262, 170, 1.05, { piel: 1, tela: 1, mano: [-22, -46] }), 'mendel'), 'jardin');
      s += H.f(v.cr, arveja(96, 78, 26) + arveja(244, 78, 26, true) + H.t(170, 88, '×', 'B hm') + H.t(96, 128, 'siempre lisa', 's hl') + H.t(244, 128, 'siempre arrugada', 's ho'), 'cruce');
      s += H.f(v.h1, lista(8, i => arveja(58 + i * 32, 78, 14)).join('') + H.t(170, 124, 'todas lisas', 'b hl'), 'hijas');
      s += H.f(v.n2, lista(24, i => { const ar = i % 4 === 3; return arveja(44 + (i % 12) * 23, 56 + (i / 12 | 0) * 28, 10.5, ar, ar ? 'oro' : i % 4 && v.oc > 0.5 ? 'agua' : 'verde'); }).join('') + H.f(1 - v.oc, H.t(110, 128, 'lisas: 5474', 'b hl') + H.t(250, 128, 'arrugadas: 1850', 'ho'), 'cuentas') + H.f(v.oc, H.t(170, 122, 'azules: lisas que esconden', 'ha') + H.t(170, 138, 'lo arrugado', 'ha'), 'ocultas'), 'nietas');
      return s + H.f(v.cu, lista(4, i => { const x = 118 + (i % 2) * 54, y = 34 + (i / 2 | 0) * 54; return H.r(x, y, 52, 52, i === 3 ? 'hueco' : 'cielo', 6) + arveja(x + 26, y + 26, 16, i === 3, i === 3 ? 'oro' : i ? 'agua' : 'verde'); }).join('') + H.t(144, 24, 'lisa', 's hl') + H.t(198, 24, 'arrugada', 's ho') + H.t(108, 64, 'lisa', 's hl', 'end') + H.t(108, 118, 'arrugada', 's ho', 'end'), 'cuadro');
    },
  };
  // Vainas de 9 arvejas, una encima de otra.
  const vaina = (x, y, w, n, r) => H.r(x, y - r - 5, w, 2 * r + 10, 'hoja', r + 5) + H.p(`M${x + 4} ${y} q-14 -4 -16 -12 q12 0 18 6 Z`, 'verde') + H.r(x + 5, y - r - 1, w - 10, 2 * r + 2, 'hoja2', r) + lista(n, i => arveja(x + 6 + (i + 0.5) * (w - 12) / n, y, r)).join('');
  M['nr-fr-vainas'] = {
    alto: 180, v: { k: 1, n: 9 },
    mandos: { k: { et: 'Cuántas vainas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [316, 8 + v.k * 26], de: (x, y) => (y - 8) / 26 } },
    calc: v => ({ t: v.k * v.n }),
    dib: (v, K, c) => H.noche(180) + lista(6, i => H.f(c01(v.k - i), vaina(34, 21 + i * 26, 250, v.n, 7.5), `vaina${i}`)).join('') + H.t(170, 175, `${R(v.k)} ${R(v.k) === 1 ? 'vaina' : 'vainas'}, ${R(c.t)} arvejas`, 'ho'),
    lee: (v, c) => `$${v.k} \\cdot ${v.n} = ${c.t}$`,
    dice: (v, c) => `Cada vaina que agregas suma ${v.n} arvejas: van ${c.t}.`,
  };
  // k surcos; cada uno gasta a/d de saco.
  M['nr-fr-tandas'] = {
    alto: 150, v: { a: 2, d: 3, k: 0 },
    mandos: { k: { et: 'Cuántos surcos', min: 0, max: 6, paso: 1, cara: 'h', en: v => [UX(v.k * v.a, v.d), 108], limita: v => v.k * v.a <= 4 * v.d,
      de: (x, y, v) => { const t = (x - 14) / 78, q = Math.max(0, Math.min(3, Math.floor(t))); return (q + Math.min(1, (t - q) * 78 / 72)) * v.d / v.a; } } },
    calc: v => ({ n: R(v.k) * v.a }),
    dib: v => H.noche(150) + lista(4, q => H.p(`M${24 + q * 78} 40 Q${50 + q * 78} 32 ${76 + q * 78} 40 L${84 + q * 78} 48 H${16 + q * 78} Z`, 'barro2') + pan(14 + q * 78, 48, 72, 44, v.d, 0, 'surco') + lista(v.d, i => H.f(c01(v.k * v.a - q * v.d - i), H.r(15 + q * 78 + i * 72 / v.d, 48, 72 / v.d - 2, 44, Math.floor((q * v.d + i) / v.a) % 2 ? 'oro' : 'azul', 5), `s${q}${i}`)).join('') + H.t(50 + q * 78, 26, q + 1, 's hm')).join('') + H.t(320, 138, `surcos: ${R(v.k)}`, 'b ho', 'end'),
    lee: (v, c) => { const e = Math.floor(c.n / v.d), s = c.n % v.d; return `$${R(v.k)} \\cdot ${T(v.a, v.d)} = ${T(c.n, v.d)}${e && s ? ` = ${e}\\,${T(s, v.d)}` : ''}$`; },
    dice: (v, c) => (v.k ? `Con ${R(v.k)} ${R(v.k) === 1 ? 'surco' : 'surcos'} van ${c.n} pedazos de 1/${v.d} de saco.` : 'Arrastra: cada paso abona un surco más.'),
  };
  // Un lote: a de b columnas sembradas y, de ellas, c de d filas en flor.
  const CX = 26, CY = 20, CW = 284, CH = 112;
  M['nr-fr-lote'] = {
    alto: 172, v: { a: 4, b: 5, c: 0, d: 3, to: 1, que: 'en flor' },
    mandos: {
      c: { et: 'Cuántas franjas', min: 0, max: 6, paso: 1, cara: 'v', en: v => [CX + CW * v.a / v.b, CY + CH * v.c / v.d], de: (x, y, v) => (y - CY) * v.d / CH, limita: v => v.c <= v.d },
      d: { et: 'En cuántas franjas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [326, CY + CH / v.d], de: (x, y) => CH / Math.max(1, y - CY) },
    },
    calc: v => ({ n: v.a * R(v.c), t: v.b * R(v.d) }),
    dib(v, K, c) {
      const d = Math.max(1, R(v.d)), w = CW / v.b, h = CH / d;
      return H.noche(172) + lista(v.b * d, i => { const x = i % v.b, y = i / v.b | 0, on = x < v.a - 0.01, fl = on && y < v.c - 0.01; return H.r(CX + x * w + 1, CY + y * h + 1, w - 2, h - 2, fl ? 'oro' : on ? 'verde' : 'tronco', 4) + (fl ? H.c(CX + (x + 0.5) * w, CY + (y + 0.5) * h, Math.min(w, h) * 0.2, 'blanco') : ''); }).join('')
        + H.f(v.to, H.t(CX, 158, `${v.que}: ${c.n}`, 'ho', 'start') + H.t(CX + CW, 158, `todo el lote: ${c.t}`, 'hm', 'end'), 'conteo');
    },
    lee: (v, c) => `$${T(R(v.c), R(v.d))} \\cdot ${T(v.a, v.b)} = ${T(c.n, c.t)}$`,
    dice: (v, c) => (c.n ? `Son ${c.n} cuadros de los ${c.t} del lote completo.` : 'Verde: lo sembrado. Baja la franja para escoger una parte de eso.'),
  };
  // Cuántas veces cabe s en t (todo en pedazos de 1/D).
  M['nr-fr-cabe'] = {
    alto: 172, v: { t: 6, D: 3, s: 1, k: 0, ta: '' },
    mandos: { k: { et: 'Cuántas veces', min: 0, max: 8, paso: 0.5, cara: 'h', en: v => [SX + SW * v.k * v.s / v.t, 134], de: (x, y, v) => (x - SX) * v.t / SW / v.s, limita: v => v.k * v.s <= v.t + 0.01 } },
    calc: v => ({ s: v.t - v.k * v.s }),
    dib(q) {
      const v = { ...q, k: Math.min(q.k, q.t / q.s) }, w = SW / v.t, u = w * v.s;
      return H.noche(172) + pan(SX, 34, SW, 32, v.t, 0, 'surco') + lista(Math.floor(v.t / v.D) + 1, i => H.l(SX + i * v.D * w, 28, SX + i * v.D * w, 70, 'lib fino') + H.t(SX + i * v.D * w, 22, i, 's hm')).join('')
        + lista(Math.ceil(v.k - 0.01), i => { const p = c01(v.k - i); return H.r(SX + i * u + 1, 76, Math.max(1, u * p - 2), 34, i % 2 ? 'oro' : 'verde', 7) + (p > 0.98 ? tinta(SX + (i + 0.5) * u, 98, i + 1, 'b') : p > 0.48 && p < 0.52 ? tinta(SX + (i + 0.25) * u, 98, '½', 'b') : ''); }).join('') + H.l(SX + v.k * u, 30, SX + v.k * u, 116, 'lil pun') + H.t(316, 165, v.ta, 's hm', 'end');
    },
    lee: v => `$${v.k % 1 ? `${Math.floor(v.k) || ''}\\,${T(1, 2)}` : v.k} \\text{ ${v.k === 1 || v.k === 0.5 ? 'vez' : 'veces'}}$`,
    dice: (v, c) => (c.s > 0.01 ? 'Todavía queda espacio. Sigue poniendo.' : 'Se llenó justo: ya sabes cuántas veces cabe.'),
  };
  // Una mata de 10 cm que se multiplica por n/5.
  M['nr-fr-estira'] = {
    alto: 172, v: { n: 10, d: 5, b: 10 },
    mandos: { n: { et: 'Por cuánto se multiplica', min: 1, max: 10, paso: 1, cara: 'v', en: v => [286, 150 - 13 * v.n], de: (x, y) => (150 - y) / 13 } },
    calc: v => ({ r: v.b * v.n / v.d }),
    dib(v, K, c) {
      const planta = (x, h, k) => H.f(1, H.r(x - 2, 150 - h, 4, h, 'verde', 2) + lista(Math.floor(h / 16), i => H.e(x + (i % 2 ? 11 : -11), 150 - 10 - i * 16, 10, 5, 'hoja')).join('') + H.c(x, 150 - h, 6, 'papel') + H.c(x, 150 - h, 2.6, 'oro'), k);
      return H.noche(172) + H.suelo(150, 172, 'tronco') + H.l(60, 85, 300, 85, 'lia pun') + H.t(58, 80, '10 cm', 's ha', 'start') + planta(110, 65, 'antes') + planta(230, 13 * v.n, 'despues') + H.l(236, 150 - 13 * v.n, 286, 150 - 13 * v.n, 'lil fino') + H.t(110, 166, 'antes', 's') + H.t(230, 166, `${R(c.r)} cm`, 'ho') + H.t(20, 26, `× ${R(v.n)}/${v.d}`, 'b hl', 'start');
    },
    lee: (v, c) => `$10 \\cdot ${T(R(v.n), v.d)} = ${R(c.r)}$`,
    dice: (v, c) => (v.n > v.d ? 'Multiplicas por más de 1: la mata crece.' : v.n === v.d ? 'Multiplicas por 1: queda igual.' : 'Multiplicas por menos de 1: la mata queda más baja.'),
  };
  M['nr-fr-v4'] = hisVueltas([
    () => [[22, 124, 88, 1], [166, 62, 88, 2], [248, 62, 44, 4]].map(([x, w, h, n]) => H.r(x, 90 - h / 2, w, h, 'papel', 2) + H.l(x + w / 2, 90 - h / 2, x + w / 2, 90 + h / 2, 'lig pun') + H.t(x + w / 2, 160, n === 1 ? 'la hoja' : `1/${n}`, 'b ho')).join('') + H.t(327, 96, '…', 'b hm'),
    () => H.p('M52 62 H136 L128 144 H60 Z', 'papel') + H.p('M136 76 q28 2 22 26 q-6 20 -27 18', 'lib grueso') + H.p('M56.8 94 H131.2 L128 144 H60 Z', 'barro2') + H.p('M78 50 q-8 -12 0 -22 M100 50 q-8 -12 0 -22', 'lib fino') + [[196, 88], [232, 44], [268, 22], [304, 11]].map(([x, h], i) => H.r(x - 12, 144 - h, 24, h, 'oro', 3) + H.t(x, 164, ['0 h', '5 h', '10 h', '15 h'][i], 's hm')).join(''),
    () => H.p('M44 36 H124 L116 142 H52 Z', 'vidrio') + H.p('M46.3 66 H121.7 L116 142 H52 Z', 'papel') + H.p('M212 36 H292 L284 142 H220 Z', 'vidrio') + H.p('M217.2 105 H286.8 L284 142 H220 Z', 'papel') + H.l(138, 90, 196, 90, 'lil') + H.p('M192 82 L206 90 L192 98 Z', 'lima') + H.t(168, 78, 'la mitad', 's hl') + H.t(84, 164, '3/4 de taza', 'ho') + H.t(252, 164, '3/8 de taza', 'ho'),
    () => H.p('M34 60 Q34 46 46 44 V26 H62 V44 Q74 46 74 60 V146 H34 Z', 'azul') + H.r(34, 82, 40, 34, 'papel') + tinta(54, 104, '2 L', 'b') + lista(10, i => H.p(`M${100 + (i % 5) * 44} ${40 + (i / 5 | 0) * 58} h30 l-4 40 h-22 Z`, 'vidrio') + H.p(`M${101 + (i % 5) * 44} ${50 + (i / 5 | 0) * 58} h28 l-3 30 h-22 Z`, 'agua')).join('') + H.t(206, 166, '10 vasos de 1/5 de litro', 'ho'),
  ]);

  xpNarra('ari-fracciones-4', {
    historia: simMira('nr-fr-huerta', 'Esta es la historia de un **monje** que contaba arvejas, y de una fracción que se repetía.', {}, [
      ['Hacia 1860, Gregor Mendel cultiva miles de arvejas en el huerto de su convento.', {}],
      ['Cruza plantas de arveja lisa con plantas de arveja arrugada.', { ge: 0, cr: 1 }],
      ['Las hijas salen todas lisas. Lo arrugado parece haberse perdido.', { cr: 0, h1: 1 }],
      ['Pero en las nietas vuelve: 5474 lisas y 1850 arrugadas.', { h1: 0, n2: 1 }],
      ['Casi exactamente una de cada cuatro. ¿De dónde sale ese cuarto?', { n2: 0.99 }, `$${T(1850, 7324)} \\approx ${T(1, 4)}$`],
    ], 'La respuesta es una **multiplicación** de fracciones.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-fr-vainas', 'Cada vaina de esta mata trae **9 arvejas**. Agrega vainas hasta tener 45.',
      { v: { k: 1, n: 9 }, hasta: c => c.t === 45, sol: { k: 5 }, predice: { q: '¿Cuántas vainas son?', ops: ['5', '36', '9'], bien: 0, porque: '5 · 9 = 45: multiplicar es repetir el mismo grupo.' } }, 'Multiplicar: tantas veces el mismo grupo.')),
    ideas: [
      ['Varias veces un pedazo', ['fr-veces'],
        simMira('nr-fr-tandas', 'Cada surco gasta $\\tfrac{2}{3}$ de **saco** de abono.', { a: 2, d: 3, k: 0 }, [
          ['Un surco: dos pedazos de un tercio.', { k: 1 }, `$${T(2, 3)}$`],
          ['Dos surcos: cuatro tercios. Ya se abrió el segundo saco.', { k: 2 }, `$2 \\cdot ${T(2, 3)} = ${T(4, 3)}$`],
          ['Cinco surcos: diez tercios.', { k: 5 }, `$5 \\cdot ${T(2, 3)} = ${T(10, 3)} = 3\\,${T(1, 3)}$`],
          ['Solo se multiplica arriba: hay más pedazos, pero del mismo tamaño.', {}],
        ], 'Entero por fracción: se multiplica **arriba**.'),
        simHaz('nr-fr-tandas', 'Otro abono rinde más: cada surco gasta $\\tfrac{3}{8}$ de saco. Abona **seis surcos**.',
          { v: { a: 3, d: 8, k: 0 }, hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Cuántos sacos se gastan?', ops: ['2 y 1/4', '18/48', '6 y 3/8'], bien: 0, porque: 'Son 6 · 3 = 18 octavos: 2 sacos y 2/8, que es 1/4. El 8 no se multiplica.' } }, '$6 \\cdot \\tfrac{3}{8} = \\tfrac{18}{8} = 2\\,\\tfrac{1}{4}$')],
      ['La parte de una parte', ['parte-de-parte'],
        simMira('nr-fr-lote', 'En un huerto como el de Mendel se siembran $\\tfrac{2}{3}$ de un **lote**. La mitad de eso ya tiene flores.', { a: 2, b: 3, c: 0, d: 1, to: 0 }, [
          ['Verde: lo sembrado, dos de tres columnas.', {}, `$${T(2, 3)}$`],
          ['Corta el lote en dos franjas y toma una, solo de lo verde.', { d: 2, c: 1 }, `$${T(1, 2)} \\text{ de } ${T(2, 3)}$`],
          ['Hay dos cuadros con flor. El lote entero tiene seis.', { to: 1 }, `$${T(2, 6)}$`],
          ['Ese «de» es una multiplicación.', {}, `$${T(1, 2)} \\cdot ${T(2, 3)} = ${T(2, 6)} = ${T(1, 3)}$`],
        ], '«Una parte **de** otra» es multiplicar.'),
        simHaz('nr-fr-lote', 'En otro lote están sembrados $\\tfrac{4}{5}$ y de eso florecieron $\\tfrac{2}{3}$. Baja **la franja** hasta tomar esa parte.',
          { v: { a: 4, b: 5, c: 0, d: 3 }, mueve: ['c'], hasta: (c, v) => v.c === 2, sol: { c: 2 }, predice: { q: '¿Qué parte del lote tiene flores?', ops: ['6/8', '8/15', '8/12'], bien: 1, porque: 'Son 2 · 4 = 8 cuadros en flor, de 3 · 5 = 15 en todo el lote, sembrado o no.' } }, 'Abajo va **todo** el lote, no solo lo sembrado.')],
      ['Arriba por arriba, abajo por abajo', ['fr-producto'],
        simMira('nr-fr-lote', 'El dibujo esconde una **regla** corta.', { a: 3, b: 4, c: 0, d: 3, to: 0 }, [
          ['Un tercio de tres cuartos. Arriba: una franja por tres columnas.', { c: 1 }, `$1 \\cdot 3 = 3$`],
          ['Abajo: tres franjas por cuatro columnas.', { to: 1 }, `$${T('1 \\cdot 3', '3 \\cdot 4')} = ${T(3, 12)}$`],
          ['Con dos franjas: dos por tres arriba.', { c: 2 }, `$${T(2, 3)} \\cdot ${T(3, 4)} = ${T(6, 12)}$`],
          ['Seis de doce es la mitad. Se puede ver antes: el 3 está arriba y abajo.', {}, `$${T(6, 12)} = ${T(1, 2)}$`],
          ['Si un número divide a uno de arriba y a uno de abajo, simplifica primero.', {}],
        ], 'Arriba por arriba, abajo por abajo.'),
        xpLazo('ari-fracciones-2', simHaz('nr-fr-bloques', '$\\tfrac{2}{9} \\cdot \\tfrac{3}{4}$ da 6 pedazos de 36. Júntalos en el bloque **más grande** que sirva.',
          { v: { n: 6, d: 36, b: 1 }, hasta: c => c.b === 6, sol: { b: 6 }, predice: { q: '¿Cuánto es, simplificado?', ops: ['5/13', '6/36', '1/6'], bien: 2, porque: '6 y 36 se dividen entre 6: queda 1/6. Quitando antes el 2 y el 3 sale igual.' } }, 'Simplificar antes o después da lo **mismo**.'))],
      ['¿Cuántas veces cabe?', ['fr-cabe'],
        simMira('nr-fr-cabe', 'Hay **2 litros** de agua y una regadera pequeña.', { t: 6, D: 3, s: 1, k: 0 }, [
          ['A la regadera le cabe un tercio de litro. En un litro hay tres tercios.', { k: 3 }, `$1 \\div ${T(1, 3)} = 3$`],
          ['En dos litros, seis. Dividir es preguntar cuántas veces cabe.', { k: 6 }, `$2 \\div ${T(1, 3)} = 6$`],
          ['Si le cabe el doble, dos tercios, se llena la mitad de veces.', { s: 2, k: 3 }, `$2 \\div ${T(2, 3)} = 3$`],
          ['Son seis tercios repartidos de a dos. Con pedazos iguales, se divide y ya.', {}, '$6 \\div 2 = 3$'],
        ], '**Dividir**: cuántas veces cabe una en la otra.'),
        xpLazo('ari-operar-4', simHaz('nr-fr-cabe', 'Hay $\\tfrac{5}{2}$ kilos de semilla y bolsas de $\\tfrac{5}{8}$ de kilo. **Llena** bolsas hasta acabar la semilla.',
          { v: { t: 20, D: 8, s: 5, k: 0, ta: 'cada cuadro: 1/8 de kilo' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 4 }, predice: { q: '¿Cuántas bolsas salen?', ops: ['5', '2', '4'], bien: 2, porque: '5/2 son 20 octavos, y 20 ÷ 5 = 4. Hay más bolsas que kilos porque son pequeñas.' } }, 'Con pedazos del mismo tamaño se dividen los de arriba.'))],
      ['Voltear y multiplicar', ['fr-voltea', 'fr-reparte'],
        simMira('nr-fr-cabe', 'Hay un camino **más corto** para dividir.', { t: 3, D: 3, s: 1, k: 0 }, [
          ['En un litro, un tercio cabe tres veces.', { k: 3 }, `$1 \\div ${T(1, 3)} = 3$`],
          ['Dos tercios es el doble y cabe la mitad: una vez y media, tres medios.', { s: 2, k: 1.5 }, `$1 \\div ${T(2, 3)} = ${T(3, 2)}$`],
          ['En cuatro litros cabe cuatro veces eso.', { t: 12, k: 6 }, `$4 \\div ${T(2, 3)} = 4 \\cdot ${T(3, 2)} = 6$`],
          ['La segunda fracción, volteada, se llama recíproco. La primera no se toca.', {}, `$${T(2, 3)} \\to ${T(3, 2)}$`],
        ], 'Dividir: multiplicar por el **recíproco**.'),
        simHaz('nr-fr-cabe', 'Quedan $\\tfrac{5}{3}$ de litro y la medida es de $\\tfrac{2}{3}$. **Sirve** hasta que no quede nada. La última puede ser media.',
          { v: { t: 5, D: 3, s: 2, k: 0, ta: 'cada cuadro: 1/3 de litro' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 2.5 }, predice: { q: '¿Cuántas medidas salen?', ops: ['2 y 1/2', '10/9', '3'], bien: 0, porque: '5/3 · 3/2 = 15/6 = 5/2. Multiplicar sin voltear daría 10/9.' } }, '$\\tfrac{5}{3} \\div \\tfrac{2}{3} = \\tfrac{5}{3} \\cdot \\tfrac{3}{2} = 2\\,\\tfrac{1}{2}$'),
        simHaz('nr-fr-lote', 'Otra división: $\\tfrac{4}{5}$ de lote se reparten entre **3 ayudantes**. Mueve el corte hasta tener tres franjas: una para cada quien.',
          { v: { que: 'para cada quien', a: 4, b: 5, c: 1, d: 1 }, mueve: ['d'], hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: '¿Qué parte del lote le toca a cada quien?', ops: ['4/15', '12/5', '4/2'], bien: 0, porque: 'Dividir entre 3 es tomar un tercio: 4/5 · 1/3 = 4/15.' } }, 'Entre 3 es lo mismo que por $\\tfrac{1}{3}$: el entero también se voltea.')],
    ],
    aparece: simMira('nr-fr-v4', 'La parte de una parte aparece más de lo que **crees**.', {}, [
      ['Dobla una hoja por la mitad, y otra vez: queda un cuarto.', {}, `$${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 4)}$`],
      ['La cafeína baja a la mitad cada cinco horas, más o menos.', { s: 1 }, `$${T(1, 2)} \\cdot ${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 8)}$`],
      ['Media receta de tres cuartos de taza: tres octavos.', { s: 2 }, `$${T(1, 2)} \\cdot ${T(3, 4)} = ${T(3, 8)}$`],
      ['Y dos litros de jugo alcanzan para diez vasos de un quinto.', { s: 3 }, `$2 \\div ${T(1, 5)} = 10$`],
    ], '«De» multiplica; «cuántas veces cabe» divide.'),
    error: simHaz('nr-fr-estira', 'Error común: «multiplicar siempre **agranda**». Esta mata mide 10 cm. Multiplícala por algo que la deje en 6 cm.',
      { hasta: c => R(c.r * 10) === 60, sol: { n: 3 }, predice: { q: '¿Por cuánto hay que multiplicar?', ops: ['Por más de 1', 'Por menos de 1', 'No se puede'], bien: 1, porque: '10 · 3/5 = 6: se toma solo una parte. Al dividir entre menos de 1, crece.' } }, 'Por **menos de 1** achica; entre menos de 1, agranda.'),
    errorJuegos: ['fr-crece'],
    problema: simHaz('nr-fr-cabe', 'Un tanque tiene $\\tfrac{8}{3}$ de litro y cada mata necesita $\\tfrac{4}{9}$. ¿Para cuántas alcanza? **Riégalas**.',
      { v: { t: 24, D: 9, s: 4, k: 0, ta: 'cada cuadro: 1/9 de litro' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 6 }, predice: { q: '¿Qué operación lo dice?', ops: ['8/3 · 4/9', '8/3 ÷ 4/9', '8/3 − 4/9'], bien: 1, porque: 'Se pregunta cuántas veces cabe: 8/3 · 9/4 = 72/12 = 6 matas.' } }, '$\\tfrac{8}{3} \\div \\tfrac{4}{9} = \\tfrac{8}{3} \\cdot \\tfrac{9}{4} = 6$'),
    final: simMira('nr-fr-huerta', 'Volvamos al huerto. Cada hija lisa guardaba dos **instrucciones**: una lisa y una arrugada.', { ge: 0, cu: 1 }, [
      ['Cada una pasa solo una de las dos, al azar: la mitad de las veces, la arrugada.', {}, `$${T(1, 2)}$`],
      ['Para salir arrugada, la nieta debe recibirla de los dos lados.', { cu: 0.99 }, `$${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 4)}$`],
      ['Ese es el cuarto que Mendel contaba. Lo demás, tres cuartos, sale liso.', { cu: 0, n2: 1 }],
      ['La sorpresa: dos de cada tres lisas esconden lo arrugado.', { oc: 1 }, `$${T(2, 3)} \\cdot ${T(3, 4)} = ${T(1, 2)}$`],
      ['Publicó todo en 1866 y casi nadie le hizo caso. Hoy abre los libros de genética.', { oc: 0.99 }],
    ], 'La mitad **de** la mitad: un cuarto.'),
    cierre: '«De» es multiplicar, arriba por arriba y abajo por abajo; «cuántas veces cabe» es dividir, y se voltea la segunda.',
  });

  // ============================================================================================= 5 · el epitafio de Diofanto
  // Los seis tramos de la vida que cuenta el acertijo, sobre 84 años.
  const VIDA = [[14, 'agua', 'niñez'], [7, 'verde', ''], [12, 'oro', 'boda'], [5, 'fuego', ''], [42, 'azul', 'el hijo'], [4, 'rojo', '']];
  const pilar = (x, y, h) => H.r(x - 13, y - 6, 26, 6, 'piedra2') + H.r(x - 9, y - h + 8, 18, h - 14, 'piedra') + [-5, 0, 5].map(d => H.r(x + d - 0.7, y - h + 10, 1.4, h - 18, 'velo')).join('') + H.r(x - 14, y - h, 28, 8, 'piedra2');
  // tu: la tumba; k: tramos dibujados; an: con sus años; fa: el faro de Alejandría.
  M['nr-fr-tumba'] = {
    ...quieta, alto: 188, v: { tu: 0, k: 0, an: 0, h: 1 },
    dib(v) {
      let x = 24; const e = 292 / 84;
      let s = H.noche(188, { luna: [32, 30] }) + H.suelo(126, 188) + H.f(1 - v.tu, H.r(196, 116, 144, 12, 'agua') + H.p('M232 118 L240 62 H268 L276 118 Z', 'piedra') + H.p('M242 62 L245 34 H263 L266 62 Z', 'piedra2') + H.r(247, 20, 14, 14, 'piedra') + H.p('M254 4 Q264 14 257 21 H251 Q244 14 254 4 Z', 'fuego') + H.p('M254 14 L190 2 V30 Z', 'velo2'), 'faro');
      s += H.f(1 - v.tu, nom(H.persona(108, 142, 1.25, { piel: 2, pelo: 'barba', tela: 1, mano: [22, -40] }), 'diofanto') + H.hoja(130, 74, 38, 44, [['?', 1]]), 'sabio');
      s += H.f(v.tu, pilar(84, 128, 94) + pilar(256, 128, 94) + H.p('M62 36 L170 8 L278 36 Z', 'piedra2') + H.r(66, 34, 208, 8, 'piedra') + H.p('M112 128 V62 Q112 48 126 48 H214 Q228 48 228 62 V128 Z', 'piedra') + lista(4, i => H.r(130, 86 + i * 9, i === 3 ? 50 : 80, 2.4, 'velo', 1)).join('') + tinta(170, 74, 'Diofanto', 'b') + H.r(230, 122, 11, 6, 'barro2', 2) + H.p('M235.5 108 Q241 116 237.5 122 H233.5 Q230 116 235.5 108 Z', 'fuego'), 'tumba');
      s += H.f(c01(v.k * 4 + v.an), H.r(24, 144, 292, 18, 'hueco', 4), 'vida');
      VIDA.forEach(([n, cls, t], i) => { const op = c01(v.k - i); s += H.f(op, H.r(x + 0.6, 144, n * e - 1.2, 18, cls, 3) + (t ? H.t(x + n * e / 2, 178, v.an ? `${n}` : t, 's') : v.an ? H.t(x + n * e / 2, 178, `${n}`, 's') : ''), `tramo${i}`); x += n * e; });
      return s;
    },
  };
  // Una cantidad N partida en d; se toman k partes. val: escribe cuánto vale cada una.
  M['nr-fr-tira'] = {
    alto: 140, v: { N: 63, d: 9, k: 0, val: 0, que: 'rollos' },
    mandos: { k: { et: 'Cuántas partes', min: 0, max: 12, paso: 1, cara: 'h', en: v => [SX + SW * v.k / v.d, 102], de: (x, y, v) => (x - SX) * v.d / SW, limita: v => v.k <= v.d } },
    calc: v => ({ c: R(v.k) * v.N / v.d }),
    dib(v, K, c) {
      const w = SW / v.d;
      return H.noche(140) + H.p(`M${SX} 30 V24 H${SX + SW} V30`, 'lib fino') + H.t(170, 18, `${v.N} ${v.que}`, 'b hm') + lista(v.d, i => H.r(SX + i * w + 1, 38, w - 2, 42, i < v.k - 0.01 ? 'oro' : 'barro', 5) + H.r(SX + i * w + 1, 38, 5, 42, 'velo', 3) + H.r(SX + (i + 1) * w - 6, 38, 5, 42, 'velo', 3) + (v.val > 0.5 ? tinta(SX + (i + 0.5) * w, 64, v.N / v.d, 'b') : '')).join('')
        + H.f(c01(v.val * v.k), H.t(SX, 128, `se toman ${R(c.c)}`, 'b ho', 'start'), 'toma');
    },
    lee: (v, c) => `$${T(R(v.k), v.d)} \\text{ de } ${v.N}$`,
    dice: v => `Llevas ${R(v.k)} de las ${v.d} partes iguales.`,
  };
  // Una cinta de N: primero a/b del total y luego c/d (q = 0 del total, q = 1 de lo que queda). x: hasta dónde va la marca.
  M['nr-fr-cercas'] = {
    alto: 180, v: { N: 72, a: 1, b: 6, c: 1, d: 4, q: 0, x: 0, m1: 1, m2: 1, que: 'años' },
    mandos: { x: { et: 'Hasta dónde', min: 0, max: 90, paso: 1, cara: 'h', en: v => [SX + SW * Math.min(1, v.x / v.N), 136], de: (x, y, v) => (x - SX) * v.N / SW, limita: v => v.x <= v.N } },
    calc(v) { const p = v.N * v.a / v.b, r = v.N - p, u = (v.q ? r : v.N) / v.d; return { p, r, u, f: p + v.c * u }; },
    dib(q, K, c) {
      const v = { ...q, x: Math.min(q.x, q.N) }, e = SW / v.N, X = n => SX + n * e, n2 = Math.floor((v.N - c.p) / c.u + 0.001);
      return H.noche(180) + H.r(SX, 54, SW, 36, 'barro2', 6) + H.r(SX, 54, Math.max(0, Math.min(v.x, c.p) * e), 36, 'azul', 6) + (v.x > c.p ? H.r(X(c.p), 54, (v.x - c.p) * e, 36, 'oro', 6) : '') + H.r(SX, 80, SW, 10, 'velo', 5)
        + H.f(v.m1, lista(v.b + 1, i => H.l(X(i * v.N / v.b), 44, X(i * v.N / v.b), 62, 'lia fino')).join('') + H.t(SX, 38, `todo, en ${v.b} partes`, 's ha', 'start'), 'primeras')
        + H.f(v.m2 * (v.c ? 1 : 0), H.p(`M${X(c.p)} 96 V102 H${X(v.q ? v.N : c.p + n2 * c.u)} V96`, 'lio fino') + lista(n2 + 1, i => H.l(X(c.p + i * c.u), 82, X(c.p + i * c.u), 102, 'lio fino')).join('') + H.t(316, 118, v.q ? `lo que queda, en ${v.d}` : `partes de 1/${v.d} del total`, 's ho', 'end'), 'segundas')
        + H.l(X(v.x), 48, X(v.x), 103, 'lil fino') + H.t(316, 38, `${v.N} ${v.que}`, 's hm', 'end') + H.t(SX, 174, `marca: ${R(v.x)}`, 'hl', 'start');
    },
    lee: v => `$${R(v.x)} \\text{ de } ${v.N}$`,
    dice: (v, c) => (v.x < c.p ? 'Todavía vas dentro de la primera parte.' : v.x === c.p ? 'Justo donde termina la primera parte.' : v.c ? 'Vas en la segunda parte. Cuenta sus pedazos.' : 'Pasaste la parte que se pide.'),
  };
  // Se conocen a pedazos, que juntos valen P; se agregan pedazos iguales hasta completar el total.
  M['nr-fr-total'] = {
    alto: 154, v: { P: 27, a: 3, b: 8, t: 3, val: 1, que: '' },
    mandos: { t: { et: 'Cuántos pedazos en total', min: 1, max: 10, paso: 1, cara: 'h', en: v => [SX + v.t * 29, 104], de: x => (x - SX) / 29, limita: v => v.t >= v.a } },
    calc: v => ({ u: v.P / v.a, n: R(v.t) * v.P / v.a }),
    dib: (v, K, c) => H.noche(154) + H.p(`M${SX} 32 V26 H${SX + R(v.a) * 29} V32`, 'lio fino') + H.t(SX, 19, `se sabe: ${R(v.P)}`, 'ho', 'start') + H.r(SX, 40, 290, 40, 'hueco', 6) + lista(10, i => H.f(c01(v.t - i), H.r(SX + i * 29 + 1, 40, 27, 40, i < v.a - 0.01 ? 'oro' : 'azul', 5) + (v.val > 0.5 ? tinta(SX + i * 29 + 14.5, 65, R(c.u), 'b') : ''), `p${i}`)).join('') + H.t(316, 19, v.que, 's hm', 'end') + H.t(SX, 146, `pedazos: ${R(v.t)}`, 'hm', 'start') + H.t(316, 146, v.val > 0.5 ? `total: ${R(c.n)}` : '', 'b hl', 'end'),
    lee: (v, c) => `$${R(v.t)} \\cdot ${c.u} = ${c.n}$`,
    dice: (v, c) => (v.t < v.b ? `Con ${R(v.t)} pedazos hay ${R(c.n)}. El entero necesita más.` : v.t === v.b ? `Están los ${v.b} pedazos del entero.` : `El entero solo tenía ${v.b} pedazos.`),
  };
  // Las cuatro preguntas: 0 «parte de», 1 «cuántas caben», 2 juntar, 3 quitar.
  M['nr-fr-ops'] = {
    ...quieta, alto: 156, v: { o: 0 },
    dib(v) {
      const o = R(v.o), q = [
        () => H.t(170, 34, '2/3 de 12', 'b ho') + lista(12, i => H.c(58 + i * 20 + (i / 4 | 0) * 4, 84, 8, i < 8 ? 'oro' : 'gris2')).join('') + lista(3, i => H.r(46 + i * 84, 66, 82, 36, 'velo2', 8)).join(''),
        () => H.t(170, 34, '¿cuántos 3/4 caben en 3?', 'b ho') + pan(26, 66, 288, 36, 12, 0, 'surco') + lista(4, i => H.r(27 + i * 72, 66, 70, 36, i % 2 ? 'oro' : 'verde', 6) + tinta(62 + i * 72, 90, i + 1, 'b')).join(''),
        () => H.t(170, 34, '1/2 y 1/3, juntos', 'b ho') + H.r(26, 66, 288, 36, 'hueco', 6) + H.r(27, 66, 142, 36, 'azul', 6) + H.r(171, 66, 94, 36, 'oro', 6) + tinta(98, 90, '1/2', 'b') + tinta(218, 90, '1/3', 'b'),
        () => H.t(170, 34, 'a 4/5 le quitan 1/2', 'b ho') + H.r(26, 66, 288, 36, 'hueco', 6) + H.r(27, 66, 229, 36, 'azul', 6) + H.r(113, 66, 143, 36, 'rojo', 6) + tinta(70, 90, 'queda', 's') + tinta(184, 90, 'se va 1/2', 's')][o];
      return H.noche(156) + H.f(1, q(), `caso${o}`) + H.t(170, 136, ['multiplicar', 'dividir', 'sumar', 'restar'][o], 'b hl');
    },
  };
  // El acertijo completo: se prueba una edad N y se ve si los tramos la llenan.
  const EY = 2.9;
  M['nr-fr-edad'] = {
    alto: 170, v: { N: 42 },
    mandos: { N: { et: 'Edad de prueba', min: 36, max: 100, paso: 1, cara: 'h', en: v => [SX + EY * v.N, 146], de: x => (x - SX) / EY } },
    calc: v => ({ s: v.N / 6 + v.N / 12 + v.N / 7 + 5 + v.N / 2 + 4 }),
    dib(v, K, c) {
      let x = SX; const q = [v.N / 6, v.N / 12, v.N / 7, 5, v.N / 2, 4];
      return H.noche(170) + H.t(SX, 24, `edad de prueba: ${R(v.N)}`, 'hl', 'start') + H.r(SX, 32, EY * v.N, 26, 'lima', 5) + H.t(SX, 80, 'los tramos del acertijo', 's hm', 'start') + q.map((n, i) => { const s = H.r(x + 0.5, 88, Math.max(1, n * EY - 1), 26, VIDA[i][1], 4); x += n * EY; return s; }).join('')
        + tinta(SX + v.N * EY / 12, 105, '1/6', 's') + tinta(SX + EY * (v.N * 11 / 28 + 5 + v.N / 4), 105, 'la mitad', 's') + H.l(SX + EY * v.N, 28, SX + EY * v.N, 146, 'lil pun');
    },
    lee: (v, c) => `$\\text{suma: } ${R(c.s * 10) / 10}$`,
    dice: (v, c) => (v.N === 84 ? 'Los tramos llenan la vida justo.' : c.s > v.N ? 'Los tramos se pasan de la edad: prueba con más años.' : 'Los tramos no alcanzan: prueba con menos años.'),
  };
  M['nr-fr-v5'] = hisVueltas([
    () => H.c(84, 34, 18, 'azul') + H.p('M58 58 Q84 48 110 58 L104 116 H98 V168 H70 V116 H64 Z', 'vidrio') + H.p('M61.6 94 H106.4 L104 116 H98 V168 H70 V116 H64 Z', 'azul') + H.t(150, 72, 'persona de 70 kg', 'hm', 'start') + H.t(150, 98, '3/5 de agua', 'b ha', 'start') + H.t(150, 124, 'unos 42 kg', 'b ho', 'start'),
    () => H.r(24, 26, 170, 116, 'hoja', 4) + H.r(32, 34, 154, 100, 'hoja2', 2) + H.l(109, 34, 109, 134, 'lib fino') + H.p('M109 62 a22 22 0 1 0 0.1 0 M32 58 H54 V110 H32 M186 58 H164 V110 H186', 'lib fino') + H.c(120, 92, 5, 'papel') + H.t(212, 72, '90 minutos', 'hm', 'start') + H.t(212, 98, '+ 1/3', 'b hl', 'start') + H.t(212, 124, '30 más', 'b ho', 'start'),
    () => H.p('M0 142 Q90 118 180 138 T340 132 V180 H0 Z', 'gris') + H.e(60, 154, 18, 5, 'gris2') + H.e(280, 152, 24, 6, 'gris2') + H.planeta(296, 44, 22, 'agua') + H.c(110, 72, 16, 'papel') + H.r(100, 66, 21, 12, 'azul', 6) + H.r(94, 88, 32, 34, 'papel', 8) + H.r(86, 92, 10, 26, 'gris2', 4) + H.r(96, 120, 12, 22, 'papel', 4) + H.r(112, 120, 12, 22, 'papel', 4) + H.t(148, 92, 'en la Tierra: 60', 'hm', 'start') + H.t(148, 116, 'en la Luna: 10', 'b ho', 'start'),
    () => H.p('M66 44 L84 30 Q100 42 116 30 L134 44 L156 72 L138 84 L130 74 V146 H70 V74 L62 84 L44 72 Z', 'rojo') + H.p('M84 30 Q100 42 116 30 Q112 48 100 48 Q88 48 84 30 Z', 'velo') + H.p('M196 58 H290 V116 H196 L176 87 Z', 'oro') + H.c(190, 87, 4, 'hueco') + tinta(242, 82, '48 000', 's') + tinta(242, 103, '− 1/4', 'b') + H.t(236, 144, 'pagas 36 000', 'b hl'),
  ]);

  xpNarra('ari-fracciones-5', {
    historia: simMira('nr-fr-tumba', 'Esta es la historia de una **vida** contada solo con fracciones.', {}, [
      ['Alejandría, hace unos 1 700 años. Diofanto resolvía acertijos de números.', {}],
      ['Cuentan que en su tumba escribieron uno más: el de su vida.', { tu: 1 }],
      ['Un sexto fue niñez. Un doceavo después tuvo barba, y un séptimo después se casó.', { k: 3 }],
      ['Cinco años más tarde nació un hijo, que vivió la mitad que su padre.', { k: 5 }],
      ['El padre murió cuatro años después. ¿Cuántos años vivió?', { k: 6 }],
    ], 'Para responder hay que saber **de qué** es cada fracción.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-fr-cercas', 'Una vida de 90 años, partida en quintos. Lleva **la marca** al final de los dos primeros quintos.',
      { v: { N: 90, a: 2, b: 5, c: 0, d: 1, x: 0 }, hasta: (c, v) => v.x === 36, sol: { x: 36 }, predice: { q: '¿A qué edad cae?', ops: ['18', '36', '45'], bien: 1, porque: 'Cada quinto son 90 ÷ 5 = 18 años. Dos quintos, 36.' } }, 'Abajo, en cuántas partes; arriba, cuántas se toman.')),
    ideas: [
      ['La fracción de una cantidad', ['fr-de-cantidad'],
        simMira('nr-fr-tira', 'La biblioteca de Alejandría guardaba rollos. Toma $\\tfrac{4}{9}$ de **63**.', { N: 63, d: 9, k: 0, val: 0, que: 'rollos' }, [
          ['El entero no es un pan: son los 63 rollos.', {}, `$${T(4, 9)} \\text{ de } 63$`],
          ['Divide entre 9 para saber cuánto vale una parte.', { val: 1 }, '$63 \\div 9 = 7$'],
          ['Ahora toma cuatro de esas partes.', { k: 4 }, '$4 \\cdot 7 = 28$'],
          ['Es una multiplicación: cuatro novenos por 63.', {}, `$${T(4, 9)} \\cdot 63 = 28$`],
        ], 'Divide entre el de abajo, por el de arriba.'),
        simHaz('nr-fr-tira', 'De **56 rollos**, $\\tfrac{3}{8}$ hablan de estrellas. Toma esa parte.',
          { v: { N: 56, d: 8, k: 0, val: 0, que: 'rollos' }, hasta: c => c.c === 21, sol: { k: 3 }, predice: { q: '¿Cuántos rollos son?', ops: ['7', '24', '21'], bien: 2, porque: 'Una parte son 56 ÷ 8 = 7 rollos, y tres partes son 21.' } }, '$\\tfrac{3}{8} \\cdot 56 = 3 \\cdot 7 = 21$')],
      ['Dos partes del mismo total', ['fr-reparto'],
        simMira('nr-fr-cercas', 'En una vida de **72 años**, un sexto fue niñez y un cuarto, estudio.', { N: 72, a: 1, b: 6, c: 1, d: 4, x: 0, m2: 0 }, [
          ['Un sexto de 72 son 12 años.', { x: 12 }, `$${T(1, 6)} \\cdot 72 = 12$`],
          ['El cuarto también es de los 72: son 18.', { m2: 1 }, `$${T(1, 4)} \\cdot 72 = 18$`],
          ['Se cuenta desde donde terminó la niñez, hasta los 30.', { x: 30 }, '$12 + 18 = 30$'],
          ['Lo que queda es una resta.', {}, '$72 - 30 = 42$'],
        ], 'Mismo total: cada una aparte, y se suman.'),
        simHaz('nr-fr-cercas', 'De 80 años, $\\tfrac{1}{5}$ fue niñez y $\\tfrac{3}{8}$ **de los 80**, viajes, enseguida. Lleva la marca al final de los viajes.',
          { v: { N: 80, a: 1, b: 5, c: 3, d: 8, x: 0 }, hasta: (c, v) => v.x === 46, sol: { x: 46 }, predice: { q: '¿A qué edad terminaron los viajes?', ops: ['46', '30', '40'], bien: 0, porque: 'La niñez son 16 años y los viajes 30. Van uno tras otro: 46.' } }, 'Suma los años, o suma antes las fracciones: da igual.')],
      ['Una parte de lo que queda', ['corta-barra'],
        simMira('nr-fr-cercas', 'Cuatro palabras lo cambian todo: «de lo que **queda**».', { N: 90, a: 1, b: 3, c: 1, d: 4, q: 1, x: 0, m2: 0, que: 'monedas' }, [
          ['De 90 monedas, gastas un tercio: 30.', { x: 30 }, `$${T(1, 3)} \\cdot 90 = 30$`],
          ['Quedan 60. Ese es ahora el entero.', { m2: 1 }, '$90 - 30 = 60$'],
          ['Gastas un cuarto de lo que queda: 15.', { x: 45 }, `$${T(1, 4)} \\cdot 60 = 15$`],
          ['Quedan 45. Si el cuarto fuera de las 90, serían 22 y media.', {}, '$60 - 15 = 45$'],
        ], '«De lo que queda»: cambia el **entero**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-fr-cercas', 'De 70 monedas gastas $\\tfrac{2}{7}$, y luego $\\tfrac{3}{5}$ **de lo que queda**. Lleva la marca hasta todo lo gastado.',
          { v: { N: 70, a: 2, b: 7, c: 3, d: 5, q: 1, x: 0, que: 'monedas' }, hasta: (c, v) => v.x === 50, sol: { x: 50 }, predice: { q: '¿Cuánto gastaste en total?', ops: ['62', '50', '30'], bien: 1, porque: 'Primero 20 y quedan 50. Tres quintos de 50 son 30: van 50. El 62 usa las 70.' } }, 'Es la parte de una parte: $\\tfrac{3}{5}$ de $\\tfrac{5}{7}$.'))],
      ['Del pedazo al total', ['total-escondido'],
        simMira('nr-fr-total', 'Ahora al revés: se sabe **el pedazo** y falta el total.', { P: 27, a: 3, b: 8, t: 3, val: 0, que: '3/8 del total' }, [
          ['Tres octavos de una vida son 27 años.', {}, `$${T(3, 8)} \\to 27$`],
          ['Esos 27 son tres pedazos iguales: 9 cada uno.', { val: 1 }, '$27 \\div 3 = 9$'],
          ['El entero tiene ocho pedazos.', { t: 8 }, '$8 \\cdot 9 = 72$'],
          ['Se divide entre el de arriba. Es dividir entre la fracción.', {}, `$27 \\div ${T(3, 8)} = 27 \\cdot ${T(8, 3)} = 72$`],
        ], 'Entre el de arriba, por el de abajo.'),
        simHaz('nr-fr-total', '$\\tfrac{5}{6}$ de un viaje fueron **40 días**. Agrega pedazos hasta completar el viaje.',
          { v: { P: 40, a: 5, b: 6, t: 5, val: 0, que: '5/6 del viaje' }, hasta: (c, v) => v.t === 6, sol: { t: 6 }, predice: { q: '¿Cuántos días duró todo?', ops: ['33', '48', '45'], bien: 1, porque: 'Cada sexto son 40 ÷ 5 = 8 días, y seis sextos son 48. El total tiene que ser mayor que 40.' } }, 'Comprueba: $\\tfrac{5}{6}$ de 48 son 40.')],
      ['Empezar por el final', ['desde-el-final'],
        simMira('nr-fr-total', 'Gastas $\\tfrac{1}{4}$, luego la mitad de lo que queda, y te quedan **18**. ¿Cuánto tenías?', { P: 18, a: 1, b: 2, t: 1, que: 'antes del segundo gasto' }, [
          ['Empieza por el final. Los 18 son la otra mitad.', {}, `$${T(1, 2)} \\to 18$`],
          ['Antes de ese gasto había 36.', { t: 2 }, '$2 \\cdot 18 = 36$'],
          ['Si gastaste un cuarto, esos 36 son los tres cuartos que quedaron.', { P: 36, a: 3, b: 4, t: 3, que: 'al comienzo' }, `$${T(3, 4)} \\to 36$`],
          ['Cada cuarto son 12. Al comienzo había 48.', { t: 4 }, '$4 \\cdot 12 = 48$'],
        ], 'Deshaz los pasos, del último al primero.'),
        simHaz('nr-fr-total', 'Alguien gasta $\\tfrac{1}{3}$ de sus monedas, luego $\\tfrac{1}{7}$ de lo que queda, y termina con **36**. Primero: ¿cuántas tenía antes del segundo gasto?',
          { v: { P: 36, a: 6, b: 7, t: 6, val: 0, que: 'lo que había antes' }, hasta: (c, v) => v.t === 7, sol: { t: 7 }, predice: { q: '¿Qué fracción son esas 36?', ops: ['6/7', '1/7', '2/3'], bien: 0, porque: 'Gastó un séptimo, así que quedaron seis: cada uno vale 6, y siete son 42.' } }, 'Si se fue $\\tfrac{1}{7}$, lo que queda es $\\tfrac{6}{7}$.'),
        simHaz('nr-fr-total', 'Esas **42** eran lo que quedó del primer gasto, que fue $\\tfrac{1}{3}$. Completa el total del comienzo.',
          { v: { P: 42, a: 2, b: 3, t: 2, val: 0, que: 'al comienzo' }, hasta: (c, v) => v.t === 3, sol: { t: 3 }, predice: { q: '¿Cuántas monedas tenía?', ops: ['126', '63', '56'], bien: 1, porque: '42 son dos tercios: cada tercio, 21. Tres tercios son 63.' } }, 'De 63 se van 21, quedan 42; se van 6, quedan 36.')],
      ['¿Qué operación es?', ['fr-que-operacion'],
        simMira('nr-fr-ops', 'Lo difícil no es la cuenta: es **escogerla**.', { o: 0 }, [
          ['«Una parte de» algo: multiplica.', {}, `$${T(2, 3)} \\cdot 12 = 8$`],
          ['«Cuántas veces cabe» o «para cuántas alcanza»: divide.', { o: 1 }, `$3 \\div ${T(3, 4)} = 4$`],
          ['Juntar pedazos del mismo entero: suma.', { o: 2 }, `$${T(1, 2)} + ${T(1, 3)} = ${T(5, 6)}$`],
          ['Quitar, o ver cuánto falta: resta.', { o: 3 }, `$${T(4, 5)} - ${T(1, 2)} = ${T(3, 10)}$`],
        ], 'Mira qué pasa en el dibujo, no los números.'),
        xpHaz('casillas', 'Escoge la **operación** de cada pregunta y pon su resultado.',
          { filas: [{ tex: `$${T(3, 5)} \\text{ de } 45$`, r: '27' }, { tex: `$${T(1, 8)} \\text{ que caben en } 3$`, r: '24' }, { tex: `$${T(1, 6)} \\text{ y } ${T(1, 2)} \\text{ juntos}$`, r: '2/3' }, { tex: `$${T(2, 3)} \\text{ sin } ${T(1, 9)}$`, r: '5/9' }], fichas: ['5/9', '75', '2/3', '27', '3/8', '24'], pista: 'Imagina la escena: ¿se toma una parte, se llena algo, se junta o se quita?' }, 'La palabra «de», después de una fracción, casi siempre multiplica.')],
    ],
    aparece: simMira('nr-fr-v5', 'Tomar la parte de una cantidad es de todos los **días**.', {}, [
      ['Unos tres quintos del peso de una persona adulta son agua.', {}, `$${T(3, 5)} \\cdot 70 = 42$`],
      ['El tiempo extra del fútbol es un tercio de los 90 minutos.', { s: 1 }, `$${T(1, 3)} \\cdot 90 = 30$`],
      ['En la Luna, una balanza marcaría cerca de un sexto.', { s: 2 }, `$${T(1, 6)} \\cdot 60 = 10$`],
      ['Y un descuento de un cuarto deja tres cuartos del precio.', { s: 3 }, `$${T(3, 4)} \\cdot 48\\,000 = 36\\,000$`],
    ], 'Primero, el entero: ¿un cuarto **de qué**?'),
    error: simHaz('nr-fr-cercas', 'Error común: «de 88 monedas gasté la mitad, y luego la mitad **de lo que quedaba**: no me queda nada». Marca lo que de verdad gastó.',
      { v: { N: 88, a: 1, b: 2, c: 1, d: 2, q: 1, x: 0, que: 'monedas' }, hasta: (c, v) => v.x === 66, sol: { x: 66 }, predice: { q: '¿Cuántas le quedan?', ops: ['0', '44', '22'], bien: 2, porque: 'La segunda mitad es de 44, no de 88: gasta 44 y 22, y quedan 22.' } }, 'Media y media solo hacen uno si son del **mismo** entero.'),
    errorJuegos: ['fr-resto'],
    problema: xpLazo('ari-divisibilidad-5', simHaz('nr-fr-edad', 'El acertijo: $\\tfrac{1}{6}$, $\\tfrac{1}{12}$ y $\\tfrac{1}{7}$ de la vida, 5 años, la **mitad** de la vida y 4 años. Busca la edad en que todo cuadra.',
      { hasta: (c, v) => v.N === 84, sol: { N: 84 }, predice: { q: '¿Qué edad se divide justo entre 6, 12 y 7?', ops: ['72', '84', '90'], bien: 1, porque: 'El mínimo común múltiplo de 6, 12 y 7 es 84. Y 14 + 7 + 12 + 5 + 42 + 4 = 84.' } }, 'La edad es un múltiplo de 6, 12 y 7: **84**.')),
    final: simMira('nr-fr-tumba', 'Con el **84** se puede leer la vida entera.', { tu: 1, k: 0, an: 1 }, [
      ['Un sexto, un doceavo y un séptimo: 14, 7 y 12 años. Se casó a los 33.', { k: 3 }, '$14 + 7 + 12 = 33$'],
      ['A los 38 nació el hijo.', { k: 4 }, '$33 + 5 = 38$'],
      ['El hijo vivió 42 años, la mitad de 84.', { k: 5 }, `$${T(1, 2)} \\cdot 84 = 42$`],
      ['El padre vivió cuatro más y murió a los 84.', { k: 6 }, '$38 + 42 + 4 = 84$'],
      ['La sorpresa: de su vida casi no se sabe nada más que este acertijo.', { k: 6 }],
    ], 'Cada fracción, de su entero; y al final todo suma 84.'),
    cierre: 'Antes de operar, pregunta de qué es la fracción: del total, de lo que queda, o del total que buscas.',
  });
}
;
//#archivo js/explora-ari-decimales.js
// Aritmética · mundo «Decimales» contado con historias (spec 2026-12-27-aritmetica-narrada): la centésima de Michael Phelps (Pekín,
// 2008), el gas escondido de Lord Rayleigh (1894), los animalitos de Antonie van Leeuwenhoek (Delft, 1676) y la película «Potencias
// de diez» de Charles y Ray Eames (1977). Los ocho ejercicios de cada lección están en js/courses/aritmetica-decimales.js.
// Las escenas son modelos SIM «nr-de-…»: las de historia, con el kit HIS (siempre de noche); las de cuentas, con XPK.
{
  const H = HIS, M = SIM.modelos, R = Math.round;
  const c01 = x => Math.max(0, Math.min(1, x)), veces = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const sg = x => { const [e, d] = String(Math.round(x * 1e8) / 1e8).split('.'); return (e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : e) + (d ? `.${d}` : ''); };   // 0.30000000000000004 → 0.3 y 95000 → 95 000
  const ti = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${Math.round(x * 100) / 100}" y="${Math.round(y * 100) / 100}" style="text-anchor:${a}">${s}</text>`;   // letra oscura, sobre papel
  const relato = (alto, v, dib) => ({ alto, v, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib });

  // ================================================================================== 1 · la centésima de Pekín (Phelps, 2008)
  // Nadador de mariposa visto desde arriba, que va hacia la derecha; (x, y) es la punta de los dedos.
  const nadador = (x, y, s, gorro, xk) => H.g(x, y, s, H.e(-112, 0, 12, 7, 'brillo') + H.e(-98, -8, 7, 4, 'brillo') + H.e(-98, 8, 7, 4, 'brillo') + H.p('M-68 -4 L-102 -3 M-68 4 L-102 3', 'pierna')
    + H.p('M-34 -9 L-16 -8 L-2 -3 M-34 9 L-16 8 L-2 3', 'pierna') + H.p('M-74 -6 Q-52 -13 -36 -12 Q-28 0 -36 12 Q-52 13 -74 6 Z', 'piel1') + H.p('M-74 6 Q-52 13 -36 12 Q-31 6 -31 1 Q-52 4 -74 1 Z', 'velo')
    + H.p('M-90 -7 L-68 -8 V8 L-90 7 Z', 'pelo') + H.c(-27, 0, 8, gorro) + H.c(-25, -3, 2.6, 'brillo'), 0, xk);
  const medalla = (x, y, cls, xk) => H.g(x, y, 1, H.p('M-10 -34 L-3 -8 H3 L10 -34 H4 L0 -20 L-4 -34 Z', 'azul') + H.c(0, 6, 15, cls) + H.c(0, 6, 10, 'velo') + H.c(-5, 1, 3, 'brillo'), 0, xk);
  M['nr-de-pool'] = relato(184, { a: 120, b: 138, t: 0, rio: 0, m: 3 }, v => {
    let s = H.r(0, 0, 340, 184, 'cielo', 14) + H.f(1 - v.rio, H.r(0, 50, 322, 134, 'agua', 0) + [58, 116, 175].map(y => H.l(4, y, 304, y, 'lir') + H.l(4, y, 304, y, 'lib pun')).join('')
      + H.r(318, 46, 22, 138, 'piedra') + H.r(308, 66, 10, 42, 'oro', 2) + H.r(308, 125, 10, 42, 'oro', 2), 'agua');
    s += H.f(1 - v.rio, nadador(v.a, 87, 0.95, 'papel', 'phelps') + nadador(v.b, 146, 0.95, 'rojo', 'cavic') + H.t(12, 74, 'Phelps', 's', 'start') + H.t(12, 133, 'Čavić', 's', 'start'), 'dos');
    s += H.r(56, 8, 228, 34, 'negro', 6) + H.f(v.rio > 0.5 ? 0 : 1 - v.t, H.t(170, 31, 'Pekín 2008 · 100 m mariposa', 's hm'), 'tit') + H.f(v.rio > 0.5 ? 0 : v.t, H.t(112, 32, '50.58', 'b ho') + H.t(170, 32, '·', 'b hm') + H.t(228, 32, '50.59', 'b hr'), 'tiempos') + H.f(v.rio > 0.5 ? 1 : 0, H.t(170, 31, 'Río 2016 · tres medallas de plata', 's ho'), 'tit2');
    return s + H.f(v.rio > 0.5 ? 1 : 0, [['Phelps', 66], ['le Clos', 170], ['Cseh', 274]].map(([t, x], i) => H.f(c01(v.m - i), medalla(x, 96, 'gris', `plata${i}`) + H.t(x, 140, t, 's') + H.t(x, 162, '51.14', 'b ho'), `podio${i}`)).join(''), 'rio');
  });

  // El 1 viaja por la tabla de posiciones; arriba, algo que mide eso de ancho.
  const PX = [36, 84, 132, 196, 244, 292], CASAS = ['centenas', 'decenas', 'unidades', 'décimas', 'centésimas', 'milésimas'];
  const VALE = ['100', '10', '1', '0.1', '0.01', '0.001'], COSA = ['ida y vuelta en la piscina', 'un bus grande', 'un paso largo', 'el ancho de una mano', 'el ancho del meñique', 'el grosor de una tarjeta'];
  const mano = xk => H.g(0, 0, 1, H.r(-24, -34, 48, 40, 'piel1', 12) + [-18, -6, 6, 18].map((x, i) => H.r(x - 5.4, [-60, -66, -64, -56][i], 10.8, 34, 'piel1', 5)).join('') + H.p('M22 -20 Q40 -26 40 -40 Q34 -48 28 -38 L18 -28 Z', 'piel1') + H.p('M-14 -18 Q0 -10 14 -20', 'lin'), 0, xk);
  const OBJ = [
    () => H.r(-70, -52, 140, 48, 'agua', 4) + [-40, -28, -16].map(y => H.l(-68, y, 68, y, 'lib pun')).join('') + H.p('M-50 -46 H48 M40 -51 L50 -46 L40 -41 M50 -10 H-48 M-40 -15 L-50 -10 L-40 -5', 'lio fino'),
    () => H.e(0, 0, 66, 4, 'sombra') + H.r(-64, -46, 128, 40, 'oro', 8) + [-54, -34, -14, 6].map(x => H.r(x, -40, 16, 14, 'vidrio', 3)).join('') + H.r(30, -40, 28, 18, 'vidrio', 3) + H.r(-64, -20, 128, 5, 'rojo2') + [-36, 36].map(x => H.c(x, -6, 9, 'pelo') + H.c(x, -6, 4, 'gris')).join(''),
    () => H.e(0, 0, 46, 4, 'sombra') + H.p('M0 -34 L22 -16 L38 -2 M0 -34 L-18 -18 L-38 -2', 'pierna') + H.p('M-9 -32 Q-9 -58 0 -59 Q10 -58 9 -32 Z', 'tela1') + H.c(0, -68, 8, 'piel1') + H.p('M-8 -69 Q-8 -79 1 -78 Q10 -77 8 -68 Q2 -73 -8 -69 Z', 'pelo') + H.p('M4 -52 L18 -44 L22 -52 M-4 -52 L-16 -40', 'pierna'),
    () => H.g(0, -6, 0.98, mano('m')),
    () => H.r(-13, -66, 26, 72, 'piel1', 12) + H.p('M-8 -46 V-54 Q-8 -62 0 -62 Q8 -62 8 -54 V-46 Q0 -42 -8 -46 Z', 'papel') + H.p('M-8 -26 Q0 -22 8 -26 M-8 -21 Q0 -17 8 -21', 'lin') + H.r(6, -58, 5, 60, 'velo', 3),
    () => H.r(-54, -20, 108, 7, 'azul', 1) + H.r(-54, -14, 108, 2, 'velo') + H.p('M-60 6 Q-40 -4 -30 -10 L-22 -12', 'pierna') + H.p('M-60 -44 Q-40 -30 -30 -24 L-22 -22', 'pierna'),
  ];
  M['nr-de-uno'] = {
    alto: 178, v: { k: 0 },
    mandos: { k: { et: 'En qué casilla va el 1', min: 0, max: 5, paso: 1, cara: 'h', en: v => [PX[Math.floor(v.k)] + (PX[Math.ceil(v.k)] - PX[Math.floor(v.k)]) * (v.k % 1), 89], de: x => PX.reduce((m, q, i) => (Math.abs(q - x) < Math.abs(PX[m] - x) ? i : m), 0) } },
    calc: v => ({ k: R(v.k) }),
    dib(v, K, c) {
      const x = M['nr-de-uno'].mandos.k.en(v)[0];
      let s = H.noche(178) + OBJ.map((q, i) => H.f(1 - Math.abs(v.k - i) * 2.2, H.g(170, 76, 0.92, q(), 0, `obj${i}`), `cosa${i}`)).join('');
      s += CASAS.map((t, i) => H.r(PX[i] - 20, 102, 40, 44, i === c.k ? 'gris' : 'gris2', 6) + (i !== c.k && ((i > c.k && i <= 2) || (i < c.k && i >= 2)) ? H.t(PX[i], 139, '0', 'B') : '') + H.t(PX[i], i % 2 ? 174 : 160, t, `s ${i === c.k ? 'ho' : 'hm'}`)).join('') + H.c(164, 142, 3.6, 'oro');
      return s + ti(x, 139, '1', 'B');
    },
    lee: (v, c) => `$${VALE[c.k]}\\ \\text{m}$`, dice: (v, c) => `El 1 en las ${CASAS[c.k]} vale ${VALE[c.k]} m: ${COSA[c.k]}.`,
  };

  // Un segundo como un cuadrado de 100 cuadritos, y el cronómetro al lado.
  const U = 15, QX = 18, QY = 12;
  const cien = (K, c, on = 'fa', suelto = 'fg') => veces(100).map(i => { const col = Math.floor(i / 10), lv = i % 10; return K.r(QX + col * U + 0.7, QY + (9 - lv) * U + 0.7, U - 1.4, U - 1.4, i < c ? (col < Math.floor(c / 10) ? on : suelto) : 'fc', 2); }).join('');
  const reloj = (K, x, y, r, f) => K.r(x - 4, y - r - 10, 8, 8, 'fz', 2) + K.c(x, y, r, 'fc') + K.sec(x, y, r - 5, 90, 90 - 359.9 * c01(f), 'fa') + veces(12).map(i => { const a = i * 30, p = K.at(x, y, r - 1, a), q = K.at(x, y, r - 5, a); return K.l(p[0], p[1], q[0], q[1], 'lm'); }).join('') + K.c(x, y, 2.6, 'fk');
  const enCien = c => { const q = Math.min(9, Math.floor(c / 10 + 1e-9)); return [QX + q * U + U / 2, QY + 10 * U - (c - q * 10) * U]; };
  const deCien = (x, y) => Math.max(0, Math.min(9, Math.floor((x - QX) / U))) * 10 + Math.max(0, Math.min(10, R((QY + 10 * U - y) / U)));
  M['nr-de-segundo'] = {
    alto: 176, v: { c: 0 },
    mandos: { c: { et: 'Cuadritos pintados', min: 0, max: 100, paso: 1, cara: 'xy', en: v => enCien(v.c), de: deCien } },
    calc: v => ({ d: Math.floor(R(v.c) / 10), s: R(v.c) % 10 }),
    dib: (v, K, c) => cien(K, R(v.c)) + reloj(K, 258, 62, 36, v.c / 100) + K.t(258, 128, `${c.d} ${c.d === 1 ? 'columna' : 'columnas'}`, 'ta') + K.t(258, 150, `${c.s} ${c.s === 1 ? 'suelto' : 'sueltos'}`, 'tg'),
    lee: v => `$${(R(v.c) / 100).toFixed(2)}\\ \\text{s}$`,
    dice: (v, c) => `${c.d} ${c.d === 1 ? 'décima' : 'décimas'} y ${c.s} ${c.s === 1 ? 'centésima' : 'centésimas'}: ${R(v.c)} de los 100 cuadritos.`,
  };

  // El tablero con sus casillas: −1 es una casilla apagada.
  const TX = [44, 100, 172, 234, 296], TN = ['decenas', 'unidades', 'décimas', 'centésimas', 'milésimas'];
  M['nr-de-tablero'] = relato(170, { a: 5, b: 0, d: -1, c: -1, m: -1, on: -1, q: 0 }, v => {
    const d = [v.a, v.b, v.d, v.c, v.m].map(R), on = R(v.on), q = ['Phelps, 2008', 'Larsson, 1972 (y 4 minutos)', 'McKee, 1972 (y 4 minutos)', 'cinco milésimas'][R(v.q)];
    return H.noche(170) + H.r(10, 34, 320, 82, 'negro', 10) + H.t(170, 22, q, 'ho') + d.map((n, i) => H.r(TX[i] - 23, 46, 46, 58, i === on ? 'gris2' : 'cielo', 8) + H.f(n >= 0 ? 1 : 0, H.t(TX[i], 85, Math.max(0, n), `B ${i === on ? 'ho' : 'ha'}`), `n${i}`) + H.t(TX[i], i % 2 ? 153 : 136, TN[i], `s ${i === on ? 'ho' : 'hm'}`)).join('') + H.c(136, 98, 4.4, 'oro');
  });

  // Una recta de un segundo y, debajo, la lupa sobre una décima. a: qué décima; k: rayita de la lupa.
  M['nr-de-lupa'] = {
    alto: 178, v: { s: 50, a: 5, k: 0, z: 1, p: 0 },
    mandos: { k: { et: 'Dónde va el punto', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + v.k * 26, 126], de: x => (x - 40) / 26 } },
    calc: v => ({ x: (R(v.s * 100) + v.a * 10 + R(v.k)) / 100 }),
    dib(v, K) {
      const X = t => 34 + t * 27.2, i = v.a, dos = K.c(X(i + 0.8), 34, 4.5, 'fA') + K.c(X(i + 0.9), 34, 4.5, 'fF');
      let s = K.l(X(0), 34, X(10), 34, 'gr') + veces(11).map(j => K.l(X(j), j % 5 ? 28 : 24, X(j), j % 5 ? 40 : 44, 'lm')).join('') + K.t(X(0), 62, v.s, 'ta') + K.t(X(10), 62, v.s + 1, 'ta') + K.f(v.p, dos);
      s += K.f(v.z, K.p([[X(i), 46], [X(i + 1), 46], [326, 82], [14, 82]], 'fa sn') + K.r(14, 82, 312, 90, 'fc', 14) + K.l(40, 126, 300, 126, 'gr') + veces(11).map(j => K.l(40 + j * 26, j % 5 ? 119 : 115, 40 + j * 26, j % 5 ? 133 : 137, 'lm')).join('')
        + K.t(44, 160, `${v.s}.${i}0`, 'ta') + K.t(296, 160, `${v.s}.${i + 1}0`, 'ta') + K.f(v.p, K.c(248, 126, 7, 'fA') + K.c(274, 126, 7, 'fF') + K.t(236, 104, 'Phelps', 's ta') + K.t(286, 104, 'Čavić', 's tf')));
      return s;
    },
    lee: (v, c) => (v.p ? '' : `$${c.x.toFixed(2)}$`), dice: (v, c) => `${R(v.k)} ${R(v.k) === 1 ? 'rayita' : 'rayitas'} después de ${v.s}.${v.a}0: el punto marca ${c.x.toFixed(2)}.`,
  };

  // Dos manos junto a la regla: cada centímetro, 10 rayitas. (x, y) es la punta del dedo.
  const RX = t => 18 + t * 38;
  const dedo = (x, y, tela, xk) => H.g(x, y, 1, H.r(Math.max(-150, 1 - x), -11, Math.max(8, Math.min(92, x - 59)), 24, tela, 4) + H.r(-66, -13, 40, 28, 'piel1', 10) + H.r(-34, -7, 34, 12, 'piel1', 6) + H.p('M-9 -5 H-3 Q0 -1 -3 3 H-9 Z', 'papel') + H.r(-40, 5, 20, 9, 'piel3', 4), 0, xk);
  M['nr-de-regla'] = {
    alto: 176, v: { a: 3.4, b: 5.3, f: 1, r: 1, g: 1 },
    mandos: { b: { et: 'Dónde llega el dedo de Phelps', min: 1, max: 8, paso: 0.1, cara: 'h', en: v => [RX(v.b) - 34, 96], de: x => (x + 34 - 18) / 38 } },
    calc: v => ({ d: R((v.b - v.a) * 10) / 10 }),
    dib: v => H.r(0, 0, 340, 176, 'agua2', 14) + H.f(v.f, dedo(RX(v.a), 48, 'rojo2', 'mc') + H.l(RX(v.a), 52, RX(v.a), 122, 'lib pun'), 'uno') + H.f(v.g, dedo(RX(v.b), 96, 'azul', 'mp') + H.l(RX(v.b), 100, RX(v.b), 122, 'lib pun'), 'otro')
      + H.r(8, 122, 324, 46, 'oro', 4) + veces(81).map(i => H.l(RX(i / 10), 122, RX(i / 10), i % 10 ? (i % 5 ? 129 : 134) : 139, 'lig fino')).join('') + veces(9).map(i => ti(RX(i), 156, i, '')).join(''),
    lee: (v, c) => `$${v.b.toFixed(1)} - ${v.a.toFixed(1)} = ${c.d.toFixed(1)}\\ \\text{cm}$`, dice: (v, c) => (c.d < 0 ? 'Todavía va atrás del dedo de Čavić.' : `Entre los dos dedos hay ${R(c.d * 10)} rayitas: ${c.d.toFixed(1)} cm.`),
  };

  // Dos tiras de centésimas para comparar. e: entero de adelante; cero: ya se completó con ceros.
  const BX = c => 20 + c * 4.7;
  M['nr-de-tiras'] = {
    alto: 166, v: { a: 40, b: 39, e: 50, cero: 1, na: 'Crocker', nb: 'Schooling', ta: '4', fin: 0 },
    mandos: { b: { et: 'Cuántas centésimas', min: 0, max: 60, paso: 1, cara: 'h', en: v => [BX(v.b), 122], de: x => (x - 20) / 4.7 } },
    calc: v => ({ b: R(v.b) }),
    dib(v, K) {
      const tira = (y, n, cls) => K.r(20, y, 282, 30, 'fc', 4) + veces(6).map(i => { const w = Math.max(0, Math.min(10, n - i * 10)); return w > 0.05 ? K.r(BX(i * 10) + 0.8, y + 1, w * 4.7 - 1.6, 28, cls, 3) : ''; }).join('');
      const A = `${v.e}.${v.cero > 0.5 ? String(v.a).padStart(2, '0') : v.ta}`;
      return K.t(20, 24, v.na, 's tm', 'start') + K.t(302, 24, A, 'b ta', 'end') + tira(34, v.a, 'fa') + K.t(20, 98, v.nb, 's tm', 'start') + K.t(302, 98, `${v.e}.${String(R(v.b)).padStart(2, '0')}`, 'b tg', 'end') + tira(107, v.b, 'fg') + K.f(v.fin, K.l(BX(v.a), 30, BX(v.a), 148, 'lo d'));
    },
    lee: (v, c) => `$${v.e}.${String(c.b).padStart(2, '0')} ${c.b === v.a ? '=' : c.b < v.a ? '<' : '>'} ${v.e}.${v.ta}$`,
    dice: (v, c) => `${c.b} ${c.b === 1 ? 'centésima' : 'centésimas'} contra ${v.a}: ${c.b === v.a ? 'miden lo mismo' : c.b < v.a ? 'la de abajo es menor' : 'la de abajo es mayor'}.`,
  };

  // Del disparo al salto: una recta de 0 a 1 con marcas de 0.05 y el nadador en el poyete.
  M['nr-de-salida'] = {
    alto: 166, v: { k: 0 },
    mandos: { k: { et: 'Cuándo salta', min: 0, max: 20, paso: 1, cara: 'h', en: v => [30 + v.k * 14, 122], de: x => (x - 30) / 14 } },
    calc: v => ({ t: R(v.k) * 5 / 100 }),
    dib: v => H.noche(166) + H.r(150, 74, 190, 24, 'agua', 0) + H.r(96, 60, 54, 38, 'piedra', 2) + H.r(110, 52, 36, 9, 'papel', 2)
      + H.g(134, 52, 0.82, H.p('M-6 -26 L6 -14 L0 0 M-6 -26 L-14 -12 L-10 0', 'pierna') + H.p('M-12 -22 Q-8 -42 14 -42 Q20 -36 14 -30 L-2 -20 Z', 'piel1') + H.r(-14, -28, 14, 9, 'pelo', 4) + H.p('M12 -36 L20 -20 L18 -4', 'pierna') + H.c(22, -40, 8, 'papel'), v.k * 0.9, 'salta')
      + H.g(44, 80, 1, H.p('M-14 -10 H14 V-2 H0 L-4 12 H-12 L-10 -2 H-14 Z', 'gris') + H.c(20, -7, 4 + 0.2 * v.k, 'fuego'), 0, 'pistola') + H.l(30, 122, 310, 122, 'lib') + veces(21).map(i => H.l(30 + i * 14, i % 10 ? 117 : 113, 30 + i * 14, i % 10 ? 127 : 131, 'li')).join('') + H.t(30, 154, '0', 'hm') + H.t(170, 154, '0.5', 'hm') + H.t(310, 154, '1', 'hm'),
    lee: (v, c) => `$${c.t.toFixed(2)}\\ \\text{s}$`, dice: (v, c) => `${R(v.k)} ${R(v.k) === 1 ? 'marca' : 'marcas'} de 0.05: van ${c.t.toFixed(2)} segundos desde el disparo.`,
  };

  // Redondear: el número es una bola en una loma entre dos marcas y rueda a la más cercana.
  const LY = k => 100 - 52 * Math.sin(Math.PI * k / 10), LX = k => 34 + k * 27.2;
  M['nr-de-loma'] = {
    alto: 160, v: { e: 31.98, u: 3, k: 1, cae: 0, mano: 0, luz: 1 },
    mandos: { k: { et: 'Dónde está el número', min: 0, max: 10, paso: 1, cara: 'h', en: v => [LX(v.k), LY(v.k) - 12], de: x => (x - 34) / 27.2 } },
    calc: v => { const p = 10 ** v.u, n = R(v.e * p) + R(v.k); return { n: (n / p).toFixed(v.u), r: ((R(v.e * p) + (R(v.k) >= 5 ? 10 : 0)) / p).toFixed(v.u - 1), sube: R(v.k) >= 5 }; },
    dib(v, K, c) {
      const ini = (v.e).toFixed(v.u - 1), fin = (v.e + 10 / 10 ** v.u).toFixed(v.u - 1), k = v.k + ((v.k >= 4.99 ? 10 : 0) - v.k) * v.cae, pts = veces(41).map(i => [LX(i / 4), LY(i / 4)]);
      return K.p([[LX(0), 118], ...pts, [LX(10), 118]], 'fc') + K.pl(pts, 'gr') + K.l(LX(5), LY(5), LX(5), 118, 'lm d') + veces(11).map(i => K.l(LX(i), 118, LX(i), i % 5 ? 124 : 129, 'lm')).join('') + K.l(LX(0), 118, LX(10), 118, 'lm')
        + K.t(46, 150, ini, `b ${v.luz && !c.sube ? 'to' : 'tm'}`) + K.t(294, 150, fin, `b ${v.luz && c.sube ? 'to' : 'tm'}`) + K.t(170, 146, 'la mitad', 's tm') + (v.mano ? '' : K.c(LX(k), LY(k) - 10, 10, 'fA'));
    },
    lee: (v, c) => `$${c.n} \\approx ${c.r}$`, dice: (v, c) => (c.sube ? `${R(v.k) === 9 ? 'Le falta 1 rayita' : `Le faltan ${10 - R(v.k)} rayitas`} para la marca de arriba: sube a ${c.r}.` : `Está a ${R(v.k)} ${R(v.k) === 1 ? 'rayita' : 'rayitas'} de la marca de abajo: baja a ${c.r}.`),
  };

  // Salto triple de Londres 2012: la huella en la arena. c: centímetros desde 14.70 m.
  const SX = c => 35 + c * 9;
  const bandera = (x, y, t, m, cls, xk) => H.g(x, 122, 1, H.l(0, 0, 0, y - 122, 'lib fino') + H.p(`M0 ${y - 122} L16 ${y - 116} L0 ${y - 110} Z`, cls), 0, xk) + H.t(x, y - 18, t, 's') + H.t(x, y - 4, m, 's ho');
  M['nr-de-arena'] = {
    alto: 172, v: { c: 0 },
    mandos: { c: { et: 'Dónde cae Caterine', min: 0, max: 30, paso: 1, cara: 'h', en: v => [SX(v.c), 122], de: x => (x - 35) / 9 } },
    calc: v => ({ m: (14.7 + R(v.c) / 100).toFixed(2), p: R(v.c) > 28 ? 'oro' : R(v.c) > 9 ? 'plata' : 'bronce' }),
    dib: v => H.noche(172) + H.suelo(104, 172, 'barro') + H.r(0, 104, 340, 4, 'barro2') + bandera(SX(9), 52, 'Saladukha', '14.79', 'azul', 'b1') + bandera(SX(28), 52, 'Rypakova', '14.98', 'oro', 'b2')
      + H.g(SX(v.c), 108, 0.78, H.p('M0 0 L-16 -16 L-30 -10 M-2 4 L-18 -10 L-30 -8', 'pierna') + H.p('M-40 -8 Q-42 -36 -30 -38 Q-20 -34 -22 -8 Z', 'oro') + H.p('M-28 -32 L-12 -30 L0 -22', 'pierna') + H.c(-28, -47, 8, 'piel2') + H.p('M-36 -47 Q-37 -58 -28 -57 Q-19 -56 -20 -49 Q-28 -53 -36 -47 Z', 'pelo'), 0, 'caterine')
      + veces(31).map(i => H.l(SX(i), 134, SX(i), i % 10 ? 140 : 146, 'lig fino')).join('') + [0, 10, 20, 30].map(i => ti(SX(i) + (i ? i === 30 ? -8 : 0 : 8), 162, (14.7 + i / 100).toFixed(2), 's')).join(''),
    lee: (v, c) => `$${c.m}\\ \\text{m}$`, dice: (v, c) => `Con ${c.m} m, la medalla sería de ${c.p}.`,
  };

  const vista = (x, y, s, cuerpo, xk) => H.g(x, y, s, cuerpo, 0, xk);
  M['nr-de-v1'] = hisVueltas([
    () => vista(210, 92, 1.25, H.e(0, 0, 30, 36, 'pelo') + H.e(0, -34, 7, 6, 'piel1') + H.e(-32, 0, 6, 10, 'piel1') + H.e(32, 0, 6, 10, 'piel1') + H.p('M-14 -26 Q0 -10 14 -26', 'lin'), 'cabeza') + H.r(24, 74, 26, 36, 'gris', 4) + H.p('M50 80 L68 66 V118 L50 104 Z', 'gris2')
      + [86, 104, 122].map((x, i) => H.p(`M${x} ${74 - i * 6} Q${x + 12 + i * 2} 92 ${x} ${110 + i * 6}`, 'lia')).join('') + H.t(148, 160, 'llega primero', 's ho') + H.t(272, 160, 'llega después', 's hm'),
    () => vista(176, 88, 1.5, H.p('M-22 -4 Q-54 -38 -48 -44 Q-24 -42 -6 -10 Z', 'ala') + H.p('M-16 -8 Q-20 -46 -10 -50 Q6 -36 2 -8 Z', 'ala') + H.p('M22 -8 Q30 -20 40 -14 Q46 -9 40 -4 Q34 4 22 12 Q0 24 -26 14 L-52 26 L-44 10 Q-20 -6 22 -8 Z', 'verde') + H.p('M34 -2 Q24 8 6 16 Q18 2 30 -4 Z', 'rojo') + H.p('M44 -10 L78 -14', 'lig') + H.c(37, -11, 2.2, 'negro') + H.c(36.4, -11.6, 0.8, 'blanco'), 'colibri') + vista(312, 70, 1, H.e(0, -9, 7, 9, 'rojo') + H.e(9, 0, 9, 7, 'rojo') + H.e(0, 9, 7, 9, 'rojo') + H.c(-2, 0, 6, 'oro') + H.p('M4 8 Q10 40 0 90', 'liv'), 'flor'),
    () => vista(170, 92, 1.1, H.r(-104, -22, 176, 44, 'papel', 20) + H.r(-88, -14, 74, 28, 'verde', 5) + H.c(10, 0, 9, 'azul') + H.p('M72 -10 L100 -5 Q108 0 100 5 L72 10 Z', 'gris') + H.r(-100, 10, 168, 8, 'velo', 4), 'termo') + ti(114, 99, '37.4', 'b'),
  ]);

  xpNarra('ari-decimales-1', {
    historia: simMira('nr-de-pool', 'Esta es la historia de una medalla de oro que se ganó por **casi nada**.', {}, [
      ['Pekín, 16 de agosto de 2008. Final de los 100 metros mariposa: ida y vuelta en la piscina.', {}],
      ['A mitad de camino, Michael Phelps va de séptimo. Adelante nada Milorad Čavić.', { a: 168, b: 214 }],
      ['Llega la pared. Čavić se desliza con los brazos estirados; Phelps da media brazada más.', { a: 268, b: 290 }],
      ['Los dos tocan casi juntos. A simple vista, muchos juraron que ganó Čavić.', { a: 306, b: 305 }],
      ['El tablero dijo otra cosa: 50.58 contra 50.59. ¿Qué tan poco es esa diferencia?', { t: 1 }],
    ], 'El oro se decidió en la **segunda cifra** después del punto.'),
    recuerda: xpLazo('ari-operar-1', simHaz('nr-de-uno', 'Cada casilla vale **diez veces menos** que la de su izquierda. Baja el 1 desde los 100 m de la carrera hasta **un metro**.',
      { v: { k: 0 }, hasta: c => c.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántas casillas baja?', ops: ['Una', 'Dos', 'Cien'], bien: 1, porque: 'Entre 10 da 10 m y otra vez entre 10 da 1 m. ¿Y si seguimos bajando?' } }, 'A la derecha del 1 todavía caben más casillas: ahí empiezan los decimales.')),
    ideas: [
      ['Partir un segundo', ['de-cuadrado-cien'],
        simMira('nr-de-segundo', 'Para ver esa diferencia hay que **partir un segundo**. El cuadrado completo es 1 segundo.', { c: 0 }, [
          ['Un segundo entero: lo que tardas en decir «mil uno».', { c: 100 }, '$1\\ \\text{s}$'],
          ['Pártelo en 10 columnas iguales. Cada una es una **décima**.', { c: 10 }, '$0.1$'],
          ['Parte cada columna en 10: salen 100 cuadritos. Uno solo es una **centésima**.', { c: 1 }, '$0.01$'],
          ['Un parpadeo dura cerca de dos décimas: veinte cuadritos.', { c: 20 }, '$0.2 = 0.20$'],
          ['Y Phelps ganó por esto: un cuadrito.', { c: 1 }, '$50.58 \\quad 50.59$'],
        ], 'Una **décima** es 0.1; una **centésima**, 0.01.'),
        simHaz('nr-de-segundo', 'Phelps tardó 50 segundos enteros y un pedazo. Pinta ese pedazo: **0.58**.',
          { v: { c: 0 }, hasta: (c, v) => v.c === 58, sol: { c: 58 }, predice: { q: '¿Cuántas columnas se llenan?', ops: ['58', '8', '5'], bien: 2, porque: 'El 5 cuenta décimas: 5 columnas. El 8 cuenta centésimas: 8 cuadritos sueltos.' } }, '0.58 son 5 décimas y 8 centésimas: 58 cuadritos de 100.')],
      ['Cada cifra, su casilla', ['de-tabla-posicion'],
        simMira('nr-de-tablero', 'En el tablero, el **lugar** de una cifra dice cuánto vale. El punto separa enteros y partes.', {}, [
          ['A la izquierda del punto van los segundos enteros: 50.', { on: 1 }],
          ['A la derecha, primero las décimas y después las centésimas.', { d: 5, c: 8, on: 3 }, '$50.58$'],
          ['Múnich, 1972: otra final se midió partiendo la centésima en diez. Son las **milésimas**.', { a: 3, b: 1, d: 9, c: 8, m: 1, on: 4, q: 1 }, '$31.981$'],
          ['Se lee «31 enteros y 983 milésimas»: solo dos milésimas más que el ganador.', { m: 3, q: 2 }, '$31.983$'],
          ['Una casilla vacía lleva 0 para que las demás no se corran.', { a: 0, b: 0, d: 0, c: 0, m: 5, q: 3 }, '$0.005$'],
        ], 'Después del punto: décimas, centésimas, milésimas. La casilla vacía lleva **0**.'),
        simHaz('nr-de-uno', 'Sigue bajando el 1: pasa el punto y llévalo hasta que valga **una milésima** de metro.',
          { v: { k: 2 }, hasta: c => c.k === 5, sol: { k: 5 }, predice: { q: '¿Cómo se escribirá?', ops: ['0.01', '0.001', '0.0001'], bien: 1, porque: 'La milésima es la tercera casilla después del punto; las otras dos llevan 0.' } }, 'Un metro tiene 1000 milésimas: son los milímetros de la regla.'),
        xpHaz('casillas', 'Escribe con cifras **ocho enteros y treinta y dos milésimas**. ¿Qué va en cada casilla?',
          { filas: [{ tex: '$\\text{décimas}$', r: '0' }, { tex: '$\\text{centésimas}$', r: '3' }, { tex: '$\\text{milésimas}$', r: '2' }], fichas: ['3', '2', '0', '8'], pista: 'La última cifra del 32 tiene que quedar en las milésimas, la tercera casilla.' }, '32 milésimas ocupan tres casillas: 8.032.')],
      ['La lupa y la regla', ['regla-mide', 'de-zoom-recta'],
        simMira('nr-de-lupa', 'En una recta, Phelps y Čavić parecen **el mismo punto**. Hace falta una lupa.', { z: 0, p: 0 }, [
          ['La recta va de 50 a 51 segundos. Cada rayita es una décima.', {}],
          ['Los dos caen entre 50.5 y 50.6. Así no se distinguen.', { p: 1 }],
          ['La lupa abre ese tramo y lo parte otra vez en 10: ahora cada rayita es una centésima.', { z: 1 }],
          ['Phelps queda 8 rayitas después de 50.50, y Čavić, 9.', {}, '$50.58 < 50.59$'],
          ['Otra lupa daría milésimas. Cada lupa agrega una cifra.', {}],
        ], 'Cada **lupa** agrega una cifra al número.'),
        simHaz('nr-de-lupa', 'La lupa abre ahora de 51.1 a 51.2. Pon el tiempo del bronce, Andrew Lauterstein: **51.12**.',
          { v: { s: 51, a: 1, k: 0, z: 1, p: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántas rayitas después de 51.10?', ops: ['12', '2', '1'], bien: 1, porque: 'Cada rayita es una centésima: de 51.10 a 51.12 van dos.' } }, 'El cuarto llegó en 51.13. ¡El bronce también se ganó por una centésima!'),
        simMira('nr-de-regla', 'Una **regla** es una recta de verdad. Midamos la distancia entre dos dedos.', { a: 3.4, b: 5.3, f: 0, g: 0 }, [
          ['Cada número es un centímetro, partido en 10 rayitas: los milímetros.', {}],
          ['Este dedo está 4 rayitas después del 3.', { f: 1 }, '$3.4\\ \\text{cm}$'],
          ['El otro, 3 rayitas después del 5.', { g: 1 }, '$5.3\\ \\text{cm}$'],
          ['Ninguno está en el cero. La distancia es donde termina menos donde empieza.', {}, '$5.3 - 3.4 = 1.9$'],
          ['Casi dos centímetros: eso avanzaba Phelps en una centésima de segundo.', { b: 5.4 }],
        ], 'Largo = **final** menos **inicio**.'),
        simHaz('nr-de-regla', 'Ahora un dedo está en 3.7 cm. Mueve el de Phelps hasta que vaya **2.0 cm** adelante.',
          { v: { a: 3.7, b: 2.5 }, hasta: c => c.d === 2, sol: { b: 5.7 }, predice: { q: '¿En qué marca queda?', ops: ['En 2.0', 'En 3.9', 'En 5.7'], bien: 2, porque: 'La regla no empieza en el dedo: hay que contar 2 cm desde 3.7.' } }, 'Lo que se lee en la regla es el lugar; el largo es la diferencia.')],
      ['Cuál es menor', ['cuelga-decimales', 'de-compara-decimales'],
        simMira('nr-de-tiras', 'En la piscina gana el tiempo **menor**. Ian Crocker nadó una vez en 50.4 y Joseph Schooling, en 50.39.', { a: 0, b: 0, cero: 0 }, [
          ['¿Quién fue más rápido? El 39 parece mucho más que el 4.', { a: 40 }],
          ['Pero 4 son décimas y 39 son centésimas: pedazos de distinto tamaño.', { b: 39 }],
          ['Un 0 al final no cambia nada: 50.4 es lo mismo que 50.40.', { cero: 1 }, '$50.4 = 50.40$'],
          ['Ahora sí: 40 centésimas contra 39. Schooling, por una sola.', { fin: 1 }, '$50.39 < 50.40$'],
          ['El signo abre la boca hacia el mayor y apunta al menor.', {}, '$50.40 > 50.39$'],
        ], 'Para comparar, completa con **ceros** hasta tener las mismas cifras después del punto.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-tiras', 'Dos fracciones distintas pueden valer igual: $\\tfrac{4}{10} = \\tfrac{?}{100}$. Alarga la tira de abajo hasta **igualar** 0.4.',
          { v: { a: 40, b: 4, e: 0, cero: 0, na: '4 décimas', nb: 'centésimas' }, hasta: c => c.b === 40, sol: { b: 40 }, predice: { q: '¿Cuántas centésimas hacen falta?', ops: ['4', '40', '400'], bien: 1, porque: 'Cada décima tiene 10 centésimas: 4 décimas son 40. Por eso 0.4 = 0.40.' } }, '0.4 y 0.40 son dos nombres de la misma cantidad; 0.04 es diez veces menor.')),
        xpLazo('ari-operar-4', simHaz('nr-de-salida', 'Suena el disparo y un nadador tarda **0.8 s** en saltar. Cada marca vale 0.05. Márcalo.',
          { hasta: (c, v) => v.k === 16, sol: { k: 16 }, predice: { q: '¿Cuántas marcas son?', ops: ['8', '16', '80'], bien: 1, porque: '0.8 son 80 centésimas, y 80 entre 5 da 16 marcas.' } }, 'Escrito como 0.80 se ve cuántas marcas de 5 centésimas caben.'))],
      ['Redondear', ['de-redondea-marca'],
        simMira('nr-de-loma', '**Redondear** es cambiar un número por la marca más cercana. Piensa en una bola sobre una loma.', { k: 1 }, [
          ['En 1972 ganó el que marcó 31.981. Está a una rayita de 31.98.', {}],
          ['Si solo se escriben centésimas, rueda hasta ahí.', { cae: 1 }, '$31.981 \\approx 31.98$'],
          ['El segundo, con 31.983, rueda al mismo lugar: habrían empatado.', { k: 3, cae: 1 }, '$31.983 \\approx 31.98$'],
          ['Justo en la mitad, la costumbre es subir.', { k: 5, cae: 0 }, '$31.985 \\approx 31.99$'],
          ['Atajo: mira la cifra que sigue. De 5 en adelante, sube.', { k: 8 }, '$31.988 \\approx 31.99$'],
        ], 'Mira la cifra que sigue: de 0 a 4 baja, de 5 a 9 **sube**. El signo ≈ dice «casi igual».'),
        xpLazo('ari-operar-1', simHaz('nr-de-loma', 'Ahora **a las décimas**, entre 51.1 y 51.2. Busca el tiempo más lento que todavía redondea a **51.1**.',
          { v: { e: 51.1, u: 2, k: 9, mano: 1, luz: 1 }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuál será?', ops: ['51.15', '51.11', '51.14'], bien: 2, porque: 'En 51.15 está la mitad y ya sube. El último que baja es 51.14.' } }, 'Guarda ese 51.14: va a volver al final de la historia.'))],
    ],
    aparece: simMira('nr-de-v1', 'Partir en décimas, centésimas y milésimas pasa también **dentro de tu cabeza**.', {}, [
      ['Un sonido llega a un oído antes que al otro, por menos de una milésima de segundo.', {}, '$0.0006\\ \\text{s}$'],
      ['Con esa diferencia, tu cerebro sabe de qué lado viene.', {}],
      ['Un colibrí sube y baja las alas en unas dos centésimas. Colombia es el país con más especies.', { s: 1 }, '$0.02\\ \\text{s}$'],
      ['Y en un termómetro, unas décimas separan estar bien de tener fiebre.', { s: 2 }, '$37.4 < 38$'],
    ], 'Donde algo se mide con cuidado, aparecen decimales.'),
    error: simHaz('nr-de-tiras', 'Error común: creer que 0.25 le gana a 0.3 «porque 25 es más que 3». Busca lo **mínimo** en centésimas que sí pasa de 0.3.',
      { v: { a: 30, b: 25, e: 0, cero: 0, ta: '3', na: '3 décimas', nb: 'centésimas' }, hasta: c => c.b === 31, sol: { b: 31 }, predice: { q: '¿Cuál es?', ops: ['0.26', '0.31', '0.4'], bien: 1, porque: '0.3 son 30 centésimas: 26 no alcanza y 31 es la primera que pasa.' } }, 'Más cifras no es más grande: primero iguala las cifras después del punto.'),
    problema: simHaz('nr-de-arena', 'Londres, 2012: en salto triple gana quien llega **más lejos**. La colombiana Caterine Ibargüen saltó **14.8 m**. Pon su marca.',
      { hasta: (c, v) => v.c === 10, sol: { c: 10 }, predice: { q: '¿Qué medalla ganó?', ops: ['Oro', 'Plata', 'Bronce'], bien: 1, porque: '14.80 pasa a 14.79 por una centésima de metro: un centímetro.' } }, '14.8 = 14.80, y 14.80 > 14.79. Cuatro años después, en Río, ganó el oro.'),
    final: simMira('nr-de-pool', 'Vuelve a **Pekín**. Ya sabes qué tan poco es la diferencia.', { a: 306, b: 303, t: 1 }, [
      ['Entre 50.58 y 50.59 hay una centésima: un cuadrito de los cien de un segundo.', {}, '$0.01\\ \\text{s}$'],
      ['En ese cuadrito, un nadador así avanza unos dos centímetros: el ancho de un pulgar.', { b: 296 }],
      ['Río, 2016, la misma prueba. Phelps llega segundo, con 51.14.', { rio: 1, m: 1 }, '$51.14\\ \\text{s}$'],
      ['Otros dos marcan 51.14. Como la natación ya no usa milésimas, reparten tres platas.', { rio: 1, m: 3 }, '$51.14 = 51.14 = 51.14$'],
      ['Una centésima da un oro. Y si nadie la saca, tres personas comparten el podio.', { rio: 0, a: 306, b: 303 }],
    ], 'Una cifra más puede decidir una medalla; una cifra menos, volverla un empate.'),
    cierre: 'Después del punto van décimas, centésimas y milésimas; para comparar, se completa con ceros.',
  });

  // ================================================================================== 2 · el gas escondido (Rayleigh, 1892–1894)
  // Balanza de dos platos: `a` es la inclinación en grados (positiva: baja la izquierda). Cada carga se dibuja con su base en (0, 0).
  const balanza = (cx, y, a, izq, der) => {
    const g = a * Math.PI / 180, L = 92, p = s => [cx + s * L * Math.cos(g), y - s * L * Math.sin(g)];
    const plato = (q, cosa, xk) => H.g(q[0], q[1] + 74, 1, H.l(0, -74, -30, 0, 'lig fino') + H.l(0, -74, 30, 0, 'lig fino') + cosa + H.p('M-34 0 H34 Q28 9 0 9 Q-28 9 -34 0 Z', 'oro'), 0, xk);
    const A = p(-1), B = p(1);
    return H.r(cx - 3, y, 6, 96, 'barro2') + H.p(`M${cx - 26} ${y + 104} Q${cx} ${y + 84} ${cx + 26} ${y + 104} Z`, 'barro2') + plato(A, izq, 'plato1') + plato(B, der, 'plato2')
      + H.p(`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`, 'lio grueso') + H.c(cx, y, 5, 'oro');
  };
  const globo = (cls, lleno) => H.r(-4, -58, 8, 14, 'gris') + H.c(0, -24, 22, 'vidrio') + H.c(0, -24, 19.5, 'cielo') + H.c(0, -24, 19.5 * c01(lleno), cls) + H.e(-8, -32, 4, 7, 'brillo');
  M['nr-de-rayleigh'] = relato(184, { a: 0, l: 0, k: 0, n: 0, fin: 0, b: 0, cav: 0 }, v => H.noche(184) + H.suelo(150, 184, 'barro') + H.r(0, 150, 340, 5, 'barro2')
    + H.f(1 - v.fin, balanza(176, 44, v.a, globo('azul', v.l), globo('lima', v.k)) + H.f(v.l, ti(84, 172, 'del aire', 's') + H.t(84, 20, '2.3102 g', 'b ha')) + H.f(v.k, ti(264, 172, 'de compuestos', 's') + H.t(268, 20, '2.2990 g', 'b hl')), 'pesan')
    + H.persona(24, 152, 0.92, { tela: 3, pelo: 'corto', mano: [18, -44] })
    + H.f(v.n * (1 - v.fin), H.r(132, 108, 88, 46, 'papel', 3) + [118, 126, 134].map(y => H.l(140, y, 212, y, 'lin fino')).join('') + ti(176, 148, '¿por qué?', 's'), 'carta')
    + H.f(v.fin, H.persona(312, 152, 0.92, { tela: 1, pelo: 'barba', mano: [-18, -40] }).replace('data-xk="persona"', 'data-xk="ramsay"') + H.r(92, 104, 156, 18, 'vidrio', 9) + H.r(128, 106, 64, 14, 'gris', 6) + H.r(244, 100, 4, 50, 'gris2') + H.r(92, 100, 4, 50, 'gris2')
      + H.p('M150 148 Q142 134 156 124 Q156 134 166 128 Q178 140 168 148 Z', 'fuego') + H.r(150, 146, 20, 5, 'gris2') + H.f(v.b, H.t(20, 30, v.cav > 0.5 ? '1785 · Cavendish' : '1894 · Rayleigh y Ramsay', 's hm', 'start') + H.r(146, 34, 48, 58, 'vidrio', 12) + H.r(146, 70, 48, 22, 'agua', 8) + H.c(170, 56, 9 - 4 * v.cav, 'oro') + H.c(167, 53, 2, 'brillo') + H.t(206, 60, v.cav > 0.5 ? '¿qué es?' : 'argón', 'b ho', 'start')), 'horno'));

  // La balanza con pesas de una décima: d pesas en el plato de la derecha, que ya tiene dos de un gramo.
  M['nr-de-pesas'] = {
    alto: 184, v: { d: 0, m: 23 },
    mandos: { d: { et: 'Pesas de una décima', min: 0, max: 6, paso: 1, cara: 'h', en: v => [70 + v.d * 38, 166], de: x => (x - 70) / 38 } },
    calc: v => ({ t: 20 + R(v.d), dif: v.m - 20 - v.d }),
    dib: (v, K, c) => H.noche(184) + balanza(170, 34, Math.max(-7, Math.min(7, c.dif * 2)), globo('azul', 1), [-18, 0].map((x, i) => H.r(x, -24, 16, 24, 'gris', 3) + ti(x + 8, -8, '1', 's b')).join('') + veces(6).map(i => H.r(18, -8 - i * 8, 12, 7 * c01(v.d - i), 'oro', 2)).join(''))
      + H.t(78, 20, `${(v.m / 10).toFixed(1)} g`, 'b ha') + H.r(30, 152, 280, 28, 'barro2', 6) + veces(6).map(i => H.f(1 - c01(v.d - i), H.r(83 + i * 38, 160, 12, 12, 'oro', 2))).join('') + H.t(306, 146, 'pesas de 0.1 g', 's ho', 'end'),
    lee: (v, c) => `$${(c.t / 10).toFixed(1)}\\ \\text{g}$`, dice: (v, c) => `2 gramos y ${R(v.d)} ${R(v.d) === 1 ? 'décima' : 'décimas'}: ${c.t < v.m ? 'todavía pesa más el globo' : c.t > v.m ? 'ahora pesan más las pesas' : 'la balanza quedó quieta'}.`,
  };

  // Cuenta en columnas. k: columnas que el renglón de abajo está corrido; z: ceros que completan; r: cifras del resultado, desde la derecha;
  // up: lo que se escribe arriba al llevar o pedir prestado, por columnas («0:3 -1:11»).
  const CX = p => 148 - p * 44, lugares = s => { const [e, d = ''] = s.split('.'); return [...[...e].map((x, i) => [e.length - 1 - i, x]), ...[...d].map((x, i) => [-1 - i, x])]; };
  M['nr-de-columnas'] = {
    alto: 190, v: { a: '12.5', b: '3.75', op: 1, k: 0, z: 0, r: 0, up: '', t: 0, auto: 1 },
    mandos: { k: { et: 'Corre el renglón de abajo', min: -1, max: 1, paso: 1, cara: 'h', en: v => [CX(0) + 22 + v.k * 44, 118], de: x => (x - CX(0) - 22) / 44 } },
    calc: v => { const n = Math.max(...[v.a, v.b].map(s => (s.split('.')[1] || '').length)); return { n, res: (Number(v.a) + v.op * Number(v.b)).toFixed(n), ok: Math.abs(v.k) < 0.5 }; },
    dib(v, K, c) {
      const fila = (s, y, dx, cls) => lugares(s).map(([p, d]) => K.r(CX(p) - 18 + dx, y - 19, 36, 38, cls, 6) + K.t(CX(p) + dx, y + 8, d, 'B')).join('') + K.c(CX(0) + 22 + dx, y + 15, 3.6, 'fO') + K.c(CX(0) + 22 + dx, y + 15, 3.6, 'fG');
      const ceros = (s, y, dx) => { const f = (s.split('.')[1] || '').length; return veces(c.n - f).map(i => K.r(CX(-f - 1 - i) - 18 + dx, y - 19, 36, 38, 'fo', 6) + K.t(CX(-f - 1 - i) + dx, y + 8, '0', 'B to')).join(''); };
      const q = lugares(c.res).reverse(), nr = v.auto ? (c.ok ? q.length : 0) : v.r;
      return K.f(v.t, String(v.up).split(' ').filter(Boolean).map(m => { const [p, d] = m.split(':'); return K.t(CX(+p), 21, d, 'b tf'); }).join('')) + fila(v.a, 48, 0, 'fa') + K.f(v.z, ceros(v.a, 48, 0)) + K.t(56, 100, v.op > 0 ? '+' : '−', 'B') + fila(v.b, 92, v.k * 44, 'fg') + K.f(v.z, ceros(v.b, 92, v.k * 44))
        + K.l(40, 138, 300, 138, 'gr') + q.map(([p, d], i) => K.f(c01(nr - i), K.t(CX(p), 170, d, 'B to'))).join('') + K.f(c01(nr - c.n + 1), K.c(CX(0) + 22, 170, 3.6, 'fO'));
    },
    lee: (v, c) => `$${v.a} ${v.op > 0 ? '+' : '-'} ${v.b}${c.ok ? ` = ${c.res}` : ''}$`,
    dice: (v, c) => (c.ok ? 'Los puntos están en la misma línea: cada cifra suma con una de su tamaño.' : `El punto de abajo está ${Math.abs(R(v.k))} ${Math.abs(R(v.k)) === 1 ? 'columna' : 'columnas'} a la ${v.k < 0 ? 'izquierda' : 'derecha'} del de arriba.`),
  };

  // Tiras de 10 décimas: cada tira llena es un entero. a: décimas que había; b: las que se agregan.
  const DX = i => 20 + i * 28, TY = r => 14 + r * 42;
  M['nr-de-decimas'] = {
    alto: 156, v: { a: 17, b: 0, u: 0 },
    mandos: { b: { et: 'Décimas que agregas', min: 0, max: 12, paso: 1, cara: 'xy', en: v => { const n = v.a + v.b, r = Math.max(0, Math.ceil(n / 10 - 1e-9) - 1); return [DX(n - r * 10), TY(r) + 16]; }, de: (x, y, v) => Math.max(0, Math.min(2, R((y - 30) / 42))) * 10 + Math.max(1, R((x - 20) / 28)) - v.a } },
    calc: v => ({ n: R(v.a + v.b), ent: Math.floor(R(v.a + v.b) / 10), res: R(v.a + v.b) % 10 }),
    dib: (v, K, c) => veces(3).map(r => K.r(18, TY(r) - 2, 284, 36, 'fc', 5) + veces(10).map(i => { const k = r * 10 + i, on = c01(v.a + v.b - k); return on > 0.02 ? K.r(DX(i) + 1, TY(r) + 1, 26 * on, 30, k < v.a ? 'fA' : 'fG', 3) : ''; }).join('') + K.t(320, TY(r) + 22, c.n >= (r + 1) * 10 ? '1' : '', 'b to')).join('') + K.t(160, 150, `${c.ent} ${v.u ? 'décima' : 'entero'}${c.ent === 1 ? '' : 's'} y ${c.res} ${v.u ? 'centésima' : 'décima'}${c.res === 1 ? '' : 's'}`, 'tm'),
    lee: (v, c) => `$${(v.a / 10).toFixed(1)} + ${(R(v.b) / 10).toFixed(1)} = ${(c.n / 10).toFixed(1)}$`, dice: (v, c) => `${c.n} décimas: ${c.ent} ${c.ent === 1 ? 'tira llena' : 'tiras llenas'} y ${c.res} ${c.res === 1 ? 'suelta' : 'sueltas'}.`,
  };

  // Probeta: había a, se echa t y hay que llegar a la marca m.
  M['nr-de-probeta'] = {
    alto: 184, v: { a: 1.25, t: 0, m: 2.1, max: 2.5 },
    mandos: { t: { et: 'Cuánto agregas', min: 0, max: 4, paso: 0.05, cara: 'v', limita: v => ({ t: Math.min(v.t, Math.floor((v.max - v.a) * 20 + 1e-6) / 20) }), en: v => [170, Math.max(18, 160 - (v.a + v.t) / v.max * 136)], de: (x, y, v) => (160 - y) / 136 * v.max - v.a } },
    calc: v => ({ n: R((v.a + Math.min(v.t, v.max - v.a)) * 100) / 100, t: R(Math.min(v.t, v.max - v.a) * 100) / 100 }),
    dib(v, K, c) {
      const Y = q => 160 - q / v.max * 136, u = v.max > 3 ? 1 : 0.5, t = Math.min(v.t, v.max - v.a);
      return H.noche(184) + H.suelo(164, 184, 'barro') + H.e(170, 168, 62, 6, 'sombra') + H.r(130, 10, 80, 154, 'vidrio', 8) + H.r(134, 14, 72, 146, 'cielo', 4) + H.r(134, Y(v.a), 72, 160 - Y(v.a), 'agua') + H.r(134, Y(v.a + t), 72, Y(v.a) - Y(v.a + t), 'lima') + H.r(116, 160, 108, 8, 'gris', 3) + H.r(138, 18, 6, 138, 'brillo', 3)
        + veces(Math.round(v.max / u) + 1).map(i => (i ? H.l(206, Y(i * u), 192, Y(i * u), 'lib fino') + H.t(216, Y(i * u) + 4, sg(i * u), 's hm', 'start') : '')).join('') + H.l(122, Y(v.m), 218, Y(v.m), 'lio pun') + H.t(116, Y(v.m) + 5, sg(v.m), 'b ho', 'end') + H.t(116, Y(v.a) + 5, sg(v.a), 'b ha', 'end');
    },
    lee: (v, c) => `$${sg(v.a)} + ${c.t.toFixed(2)} = ${c.n.toFixed(2)}$`, dice: (v, c) => (Math.abs(c.n - v.m) < 1e-6 ? `Llegó a la marca: agregaste ${sg(c.t)}.` : c.n < v.m ? `Agregaste ${sg(c.t)}. Todavía no llega a ${sg(v.m)}.` : `Agregaste ${sg(c.t)}: ya se pasó de ${sg(v.m)}.`),
  };

  // La vuelta, contando hacia arriba: del precio p, un salto s hasta una parada y otro hasta el billete m.
  M['nr-de-vuelta'] = {
    alto: 176, v: { p: 13.65, m: 20, s: 0, uno: 1, dos: 1 },
    mandos: { s: { et: 'Hasta dónde llega el primer salto', min: 0, max: 2, paso: 0.05, cara: 'h', en: v => { const lo = Math.floor(v.p); return [28 + (v.p + v.s - lo) * 284 / (v.m - lo), 128]; }, de: (x, y, v) => { const lo = Math.floor(v.p); return (x - 28) * (v.m - lo) / 284 + lo - v.p; } } },
    calc: v => { const s = R(v.s * 100) / 100; return { s, u: R((v.p + s) * 100) / 100, q: R((v.m - v.p - s) * 100) / 100 }; },
    dib(v, K, c) {
      const lo = Math.floor(v.p), W = 284 / (v.m - lo), X = q => 28 + (q - lo) * W, u = v.p + v.s, arco = (a, b, h, cls) => K.pl(veces(17).map(i => [X(a + (b - a) * i / 16), 122 - h * Math.sin(Math.PI * i / 16) * 0.55]), cls);
      return H.g(66, 40, 1, H.p('M-46 -20 H28 L46 0 L28 20 H-46 Z', 'oro') + H.c(34, 0, 4, 'cielo') + ti(-10, 6, sg(v.p), 'b'), 0, 'precio') + H.g(276, 40, 1, H.r(-46, -22, 92, 44, 'verde', 5) + H.c(0, 0, 15, 'velo2') + H.t(0, 6, sg(v.m), 'b') + H.r(-41, -17, 82, 34, 'velo', 3), 0, 'billete')
        + K.l(X(lo), 128, X(v.m), 128, 'gr') + veces(v.m - lo + 1).map(i => K.l(X(lo + i), 121, X(lo + i), 135, 'lm') + K.t(X(lo + i), 154, lo + i, 's tm')).join('') + K.f(v.uno, arco(v.p, u, 40, 'lg') + (c.s > 0.001 ? K.t(X((v.p + u) / 2), 90, `+${sg(c.s)}`, 'b tg') : '')) + K.f(v.dos, arco(u, v.m, 58, 'lo') + K.t(X((u + v.m) / 2) + 10, 84, `+${sg(c.q)}`, 'b to')) + K.c(X(v.p), 128, 5, 'fA');
    },
    lee: (v, c) => `$${sg(c.s)} + ${sg(c.q)}${Math.abs(c.u - R(c.u)) < 1e-6 ? ` = ${sg(R((c.s + c.q) * 100) / 100)}` : ''}$`, dice: (v, c) => `Paras en ${sg(c.u)}: un salto de ${sg(c.s)} y otro de ${sg(c.q)}.`,
  };

  // Tres compras en fila contra la plata que llevas. r: 0 el precio de verdad, 1 redondeado; e: lo que estimas.
  const GX = q => 18 + q * 12.6;
  M['nr-de-canasta'] = {
    alto: 184, v: { a: 5.9, b: 3.95, c: 8.1, r: 0, e: 0, tope: 20, mano: 0 },
    mandos: { e: { et: 'Tu estimación', min: 0, max: 24, paso: 1, cara: 'h', en: v => [GX(v.e), 150], de: x => (x - 18) / 12.6 } },
    calc: v => ({ red: R(v.a) + R(v.b) + R(v.c), ex: R((v.a + v.b + v.c) * 100) / 100 }),
    dib(v, K, c) {
      const q = [v.a, v.b, v.c].map(x => x + (R(x) - x) * v.r), ini = [0, q[0], q[0] + q[1]], col = ['azul', 'papel', 'oro'];
      return H.noche(184) + H.r(20, 68, 300, 6, 'barro2') + H.g(74, 68, 1, H.p('M-34 0 Q-38 -26 -14 -28 Q0 -34 14 -28 Q38 -26 34 0 Z', 'barro') + H.p('M-16 -26 L-10 -14 M-2 -29 L4 -16 M12 -27 L18 -15', 'lin fino'), 0, 'pan') + H.g(170, 68, 1, H.p('M-15 0 V-34 L-8 -46 H8 L15 -34 V0 Z', 'papel') + H.r(-15, -24, 30, 14, 'azul') + H.l(-15, -34, 15, -34, 'lin fino'), 0, 'leche')
        + H.g(266, 68, 1, H.p('M-34 0 V-18 L30 -32 Q36 -22 34 0 Z', 'oro') + H.c(-10, -9, 4, 'barro2') + H.c(12, -15, 5, 'barro2') + H.c(24, -6, 3, 'barro2'), 0, 'queso')
        + q.map((x, i) => H.r(GX(ini[i]) + 1, 97, x * 12.6 - 2, 32, col[i], 4) + ti(GX(ini[i] + x / 2), 118, v.r > 0.5 ? R(x) : sg([v.a, v.b, v.c][i]), x < 4.5 && v.r < 0.5 ? 's' : 'b')).join('') + H.l(GX(v.tope), 92, GX(v.tope), 136, 'liv') + H.t(GX(v.tope), 88, `llevas ${v.tope}`, 's hl')
        + (v.mano ? H.l(GX(0), 150, GX(24), 150, 'lib') + veces(25).map(i => H.l(GX(i), i % 5 ? 146 : 143, GX(i), i % 5 ? 154 : 157, 'li')).join('') + veces(5).map(i => H.t(GX(i * 5), 178, i * 5, 's hm')).join('') : '');
    },
    lee: v => `$\\approx ${R(v.e)}$`, dice: (v, c) => (R(v.e) === c.red ? `Esa es la estimación. La cuenta exacta da ${c.ex.toFixed(2)}: muy cerca.` : `Estimas ${R(v.e)} mil. Compara con el final de los bloques.`),
  };

  M['nr-de-maleta'] = {
    alto: 184, v: { x: 0 },
    mandos: { x: { et: 'Cuánto más metes', min: 0, max: 1.6, paso: 0.1, cara: 'h', en: v => [30 + (0.4 + v.x) * 140, 146], de: x => (x - 30) / 140 - 0.4 } },
    calc: v => ({ x: R(v.x * 10) / 10, t: R((9.4 + v.x) * 10) / 10 }),
    dib: (v, K, c) => H.noche(184) + H.r(96, 14, 116, 78, 'azul', 10) + H.p('M132 14 V4 H176 V14', 'lig') + H.r(110, 14, 6, 78, 'velo') + H.r(192, 14, 6, 78, 'velo') + H.t(154, 36, 'maleta 2.35', 's') + H.t(154, 56, 'ropa 5.8', 's') + H.t(154, 76, 'zapatos 1.25', 's') + H.r(82, 94, 144, 10, 'gris', 4) + H.r(236, 58, 84, 44, 'negro', 6)
      + H.t(278, 88, c.t.toFixed(1), `B ${c.t > 10 ? 'hr' : 'ho'}`) + H.f(c01(v.x / 0.2), H.g(48, 104, 1, H.r(-22, -16 - v.x * 22, 44, 16 + v.x * 22, 'lima', 5) + H.r(-22, -8, 44, 3, 'velo'), 0, 'extra')) + H.l(30, 146, 310, 146, 'lib') + veces(21).map(i => H.l(30 + i * 14, i % 10 ? 141 : 137, 30 + i * 14, i % 10 ? 151 : 155, 'li')).join('') + [9, 10, 11].map((n, i) => H.t(30 + i * 140, 176, n, n === 10 ? 'ho' : 's hm')).join('') + H.l(170, 122, 170, 137, 'lio pun') + H.t(170, 118, 'límite', 's ho'),
    lee: (v, c) => `$9.4 + ${c.x.toFixed(1)} = ${c.t.toFixed(1)}\\ \\text{kg}$`, dice: (v, c) => (c.t < 10 ? `Van ${c.t.toFixed(1)} kg: todavía cabe algo más.` : c.t > 10 ? `Van ${c.t.toFixed(1)} kg: se pasó del límite.` : 'Justo en el límite de 10 kg.'),
  };

  M['nr-de-v2'] = hisVueltas([
    () => H.suelo(140, 180, 'tierra2') + [56, 132, 208, 284].map((x, i) => H.corredor(x, 142, 0.72).replace(/data-xk="[^"]*"/, `data-xk="corre${i}"`)).join('') + [94, 170, 246].map(x => H.t(x, 100, '+', 'B ho')).join('') + H.t(170, 32, 'cuatro tiempos, una suma', 's'),
    () => H.g(104, 88, 1, H.p('M-34 34 Q-40 -34 6 -40 Q34 -36 32 -10 L42 6 L30 10 Q32 26 12 26 L12 40 Z', 'piel2') + H.p('M-34 34 Q-46 -44 8 -46 Q30 -44 30 -28 Q-6 -30 -10 6 Q-14 26 -20 40 Z', 'pelo') + H.c(18, -8, 2.6, 'negro'), 0, 'cara') + H.p('M260 74 H164 M178 64 L162 74 L178 84', 'lia') + H.p('M156 112 H252 M238 102 L254 112 L238 122', 'lio') + H.t(208, 55, 'entra 20.9', 's ha') + H.t(206, 142, 'sale 16', 's ho'),
    () => H.r(112, 8, 116, 164, 'papel', 3) + ti(170, 34, 'TIENDA', 'b') + [['Arroz', '4.2'], ['Huevos', '9.75']].map(([a, b], i) => ti(126, 62 + i * 24, a, 's', 'start') + ti(214, 62 + i * 24, b, 's', 'end')).join('') + H.l(124, 100, 216, 100, 'lin fino') + ti(126, 122, 'Total', '', 'start') + ti(214, 122, '13.95', '', 'end') + ti(126, 150, 'Vuelta', 's', 'start') + ti(214, 150, '6.05', 's', 'end'),
  ]);

  xpNarra('ari-decimales-2', {
    historia: simMira('nr-de-rayleigh', 'Esta es la historia de un gas que nadie veía y que apareció **en una resta**.', {}, [
      ['Inglaterra, década de 1890. Lord Rayleigh pesa gases con un cuidado enorme, en un globo de vidrio.', {}],
      ['Llena el globo con nitrógeno sacado del aire: 2.3102 gramos.', { l: 1, a: 5 }],
      ['Lo llena con nitrógeno sacado de compuestos químicos: 2.2990. ¡Debía pesar lo mismo!', { k: 1, a: 2 }],
      ['Repite, cambia los aparatos y vuelve a pesar. La diferencia sigue ahí.', { a: 2.6 }],
      ['Escribe a una revista pidiendo ideas. ¿Qué se escondía en esa resta?', { n: 1 }],
    ], 'Para hacer esa resta hay que saber **dónde va cada cifra**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-de-pesas', 'Se suman unidades con unidades. El globo pesa **2.3 g** y ya hay dos pesas de un gramo: agrega pesas de una **décima**.',
      { hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: '¿Cuántas pesas de 0.1 faltan?', ops: ['3', '23', '30'], bien: 0, porque: 'El 2 son gramos y el 3, décimas: tres pesas de 0.1.' } }, 'Se juntan pedazos del **mismo tamaño**: gramos con gramos, décimas con décimas.')),
    ideas: [
      ['Punto bajo punto', ['de-alinea-puntos'],
        simMira('nr-de-columnas', 'Con dos pesas en el plato, 2.3 g y 0.15 g, ¿cuánto hay? La regla es **punto debajo de punto**.', { a: '2.3', b: '0.15', k: -1, auto: 0 }, [
          ['Mal puestas: el 5 son centésimas y quedó debajo de las décimas.', {}],
          ['Corre el renglón hasta que los dos puntos queden en la misma línea.', { k: 0 }],
          ['El hueco de arriba se llena con 0, porque 2.3 y 2.30 valen lo mismo.', { z: 1 }, '$2.3 = 2.30$'],
          ['Suma cada columna de derecha a izquierda, y baja el punto derecho.', { r: 3 }, '$2.30 + 0.15 = 2.45$'],
        ], '**Punto debajo de punto**, y los huecos se llenan con 0.'),
        simHaz('nr-de-columnas', 'Ahora 12.5 + 3.75. Corre el renglón de abajo hasta que los **puntos** queden en línea.',
          { v: { a: '12.5', b: '3.75', k: -1 }, hasta: (c, v) => v.k === 0, sol: { k: 0 }, predice: { q: '¿Debajo de qué cifra queda el 3?', ops: ['Del 1', 'Del 2', 'Del 5'], bien: 1, porque: 'El 2 y el 3 son unidades, y van en la misma columna.' } }, 'No se alinean por la derecha, como los enteros: manda el punto.')],
      ['Llevar', ['de-balanza-bolsas'],
        simMira('nr-de-decimas', 'Cada tira tiene 10 **décimas**: cuando se llena, es un entero.', { a: 18, b: 0 }, [
          ['Un frasco pesa 1.8 gramos: una tira llena y 8 décimas.', {}, '$1.8$'],
          ['Le agregas 0.7: siete décimas más.', { b: 7 }, '$1.8 + 0.7$'],
          ['8 y 7 son 15 décimas. Diez de ellas completan otra tira.', {}],
          ['Eso es **llevar**: 1 pasa a los enteros y quedan 5 décimas.', {}, '$1.8 + 0.7 = 2.5$'],
          ['Con centésimas pasa igual: 10 centésimas llevan 1 décima.', { a: 6, b: 4, u: 1 }, '$0.06 + 0.04 = 0.10$'],
        ], 'Diez de una casilla son **una** de la casilla de la izquierda.'),
        simHaz('nr-de-decimas', 'Suma **1.7 + 0.6**: agrega seis décimas a la fila.',
          { v: { a: 17, b: 0 }, hasta: (c, v) => v.b === 6, sol: { b: 6 }, predice: { q: '¿Cuánto da?', ops: ['1.13', '2.3', '2.4'], bien: 1, porque: '7 y 6 son 13 décimas: un entero más y 3 décimas. 13 no cabe en una casilla.' } }, '1.7 + 0.6 = 2.3. Si vas a juntar varias bolsas, suma de a una.')],
      ['Pedir prestado', ['de-columnas-cero', 'de-jarra-falta'],
        simMira('nr-de-columnas', 'En un frasco había 4.2 y se gastaron 1.65. **Restar** también va punto debajo de punto.', { a: '4.2', b: '1.65', op: -1, k: 0, auto: 0 }, [
          ['El hueco se llena con 0. Pero a 0 no se le pueden quitar 5.', { z: 1 }],
          ['Se cambia una décima por 10 centésimas: queda 1 décima.', { t: 1, up: '-1:1 -2:10' }, '$10 - 5 = 5$'],
          ['A 1 no se le quitan 6: se cambia un entero por 10 décimas.', { r: 1, up: '0:3 -1:11 -2:10' }, '$11 - 6 = 5$'],
          ['Quedan 3 enteros menos 1. Baja el punto.', { r: 3 }, '$4.20 - 1.65 = 2.55$'],
          ['Comprueba sumando: lo que quedó más lo que gastaste da lo que había.', {}, '$2.55 + 1.65 = 4.20$'],
        ], 'Si no alcanza, cambia uno de la casilla vecina por **diez**. Comprueba sumando.'),
        xpLazo('ari-decimales-1', simHaz('nr-de-probeta', 'Hay **1.25** y la marca está en **2.1**, que es 2.10. Sube el nivel hasta la marca.',
          { v: { a: 1.25, t: 0, m: 2.1, max: 2.5 }, hasta: c => Math.abs(c.n - 2.1) < 1e-6, sol: { t: 0.85 }, predice: { q: '¿Cuánto falta?', ops: ['1.15', '0.85', '0.95'], bien: 1, porque: 'Faltan 0.75 para llegar a 2 y 0.10 más para 2.10.' } }, '«Cuánto falta» es una resta: $2.10 - 1.25 = 0.85$.'))],
      ['La vuelta', ['de-vuelta-saltos', 'de-tiquete-tienda'],
        simMira('nr-de-vuelta', 'En la tienda no restan en columnas: dan la vuelta **contando hacia arriba**.', { s: 0, uno: 0, dos: 0 }, [
          ['Compras algo de 13.65 mil pesos y pagas con un billete de 20 mil.', {}],
          ['Primer salto: hasta el entero siguiente, 14.', { s: 0.35, uno: 1 }, '$0.35$'],
          ['Segundo salto: de 14 hasta 20.', { dos: 1 }, '$6$'],
          ['La vuelta es la suma de los dos saltos: 6 mil 350 pesos.', {}, '$0.35 + 6 = 6.35$'],
        ], 'La vuelta: sube al **entero siguiente** y de ahí al billete. Si son varias cosas, primero súmalas.'),
        simHaz('nr-de-vuelta', 'Algo cuesta **4.55** mil y pagas con 10. Lleva el primer salto a la parada que hace **fácil** la cuenta.',
          { v: { p: 4.55, m: 10, s: 0.2 }, hasta: c => Math.abs(c.u - 5) < 1e-6, sol: { s: 0.45 }, predice: { q: '¿Cuánto te devuelven?', ops: ['6.45', '5.55', '5.45'], bien: 2, porque: '0.45 para llegar a 5 y 5 más para llegar a 10.' } }, 'Precio más vuelta da el billete: 4.55 + 5.45 = 10.')],
      ['Estimar', ['de-alcanza-plata'],
        simMira('nr-de-canasta', 'Antes de pagar conviene **estimar**: una cuenta rápida con números redondos.', {}, [
          ['Pan, leche y queso: 5.9, 3.95 y 8.1 mil. Llevas 20 mil. ¿Alcanza?', {}],
          ['Redondea cada precio al entero más cercano.', { r: 1 }, '$6 + 4 + 8 = 18$'],
          ['Queda lejos de 20: alcanza, y no hizo falta lápiz.', {}, '$18 < 20$'],
          ['Con otros precios, la estimación da 20 justos. ¿Y ahora?', { b: 6.4, c: 7.85 }, '$6 + 6 + 8 = 20$'],
          ['Tan cerca del tope hay que hacer la cuenta exacta: no alcanza.', { r: 0 }, '$5.9 + 6.4 + 7.85 = 20.15$'],
        ], '**Estima** para saber si alcanza; si queda cerca del tope, haz la cuenta exacta.'),
        xpLazo('ari-operar-1', simHaz('nr-de-canasta', 'Redondea cada precio al entero: 7.1, 2.95 y 4.05. Pon tu **estimación** del total.',
          { v: { a: 7.1, b: 2.95, c: 4.05, e: 0, mano: 1, tope: 20 }, hasta: (c, v) => v.e === 14, sol: { e: 14 }, predice: { q: '¿Cuánto es, más o menos?', ops: ['13', '14', '16'], bien: 1, porque: '7 + 3 + 4 = 14. El 2.95 sube a 3: le falta muy poco.' } }, 'La cuenta exacta da 14.10: la estimación avisa si te equivocaste de punto.'))],
    ],
    aparece: simMira('nr-de-v2', 'Sumar y restar decimales pasa **mientras respiras**.', {}, [
      ['En una carrera de relevos, el tiempo del equipo es la suma de cuatro tiempos.', {}],
      ['De cada 100 partes de aire que respiras, 20.9 son oxígeno. Al soplar salen unas 16.', { s: 1 }, '$20.9 - 16 = 4.9$'],
      ['Esa diferencia se quedó en tu cuerpo.', {}],
      ['Y cada tiquete trae las dos: suma para el total y resta para la vuelta.', { s: 2 }, '$20 - 13.95 = 6.05$'],
    ], 'Total: se **suma**. Diferencia, lo que falta o la vuelta: se **resta**.'),
    error: simHaz('nr-de-probeta', 'Error común: decir que de 1.8 a 5 faltan 4.2, «porque 5 menos 1 es 4». **Llena** hasta 5 y mira.',
      { v: { a: 1.8, t: 0, m: 5, max: 5.5 }, hasta: c => Math.abs(c.n - 5) < 1e-6, sol: { t: 3.2 }, predice: { q: '¿Cuánto falta de verdad?', ops: ['4.2', '3.8', '3.2'], bien: 2, porque: 'De 1.8 a 2 van 0.2, y de 2 a 5 van 3. Con 4.2 llegarías a 6.' } }, 'Un entero también tiene decimales: 5 es 5.0. Y sumar de vuelta descubre el error.'),
    problema: simHaz('nr-de-maleta', 'Una aerolínea deja llevar **10 kg**. Tu maleta pesa 2.35, la ropa 5.8 y los zapatos 1.25. ¿Cuánto más **cabe**?',
      { hasta: c => c.t === 10, sol: { x: 0.6 }, predice: { q: '¿Cuánto más puedes meter?', ops: ['0.6 kg', '1.6 kg', '0.4 kg'], bien: 0, porque: '2.35 + 5.80 + 1.25 = 9.40, y de 9.4 a 10 faltan 0.6.' } }, 'Primero se suma lo que hay y después se resta del límite.'),
    final: simMira('nr-de-rayleigh', 'Vuelve al laboratorio. La **resta** de Rayleigh ya la puedes hacer.', { l: 1, k: 1, a: 2.6 }, [
      ['Punto debajo de punto: sobra poco más de una centésima de gramo.', {}, '$2.3102 - 2.2990 = 0.0112$'],
      ['William Ramsay lo ayuda: con magnesio caliente le quita al aire todo el nitrógeno.', { fin: 1 }],
      ['Queda un poco de gas que no se junta con nada. Lo llaman argón, «perezoso» en griego.', { b: 1 }],
      ['Henry Cavendish había visto esa burbujita un siglo antes, y casi nadie le hizo caso.', { cav: 1 }],
      ['En 1904 los dos ganan el Nobel. Casi 1 de cada 100 partes del aire que respiras es argón.', { cav: 0, fin: 1, l: 0.5 }],
    ], 'No botó unas milésimas «que no importaban», y ahí había un gas entero.'),
    cierre: 'Punto debajo de punto, huecos con 0, y estimar antes para saber si el resultado tiene sentido.',
  });

  // ================================================================================== 3 · los animalitos de la gota (Leeuwenhoek, 1676)
  const animalito = (x, y, s, rot, xk, cls = 'verde') => H.g(x, y, s, veces(9).map(i => { const a = i * 40 * Math.PI / 180; return H.l(24 * Math.cos(a), 11 * Math.sin(a), 31 * Math.cos(a) - 3, 17 * Math.sin(a), 'liv fino'); }).join('') + H.e(0, 0, 26, 12, cls) + H.c(-6, 1, 5, 'velo') + H.c(9, -3, 2.6, 'brillo') + H.e(-2, -6, 14, 2.4, 'brillo'), rot, xk);
  const NADAN = [[-28, -26, 20], [22, -34, -30], [36, 4, 70], [-6, 2, 10], [-40, 14, -50], [14, 34, 160], [-20, 40, 35], [4, -14, 100]];
  const lente = (x, y, r, cuerpo, xk) => H.g(x, y, 1, H.c(0, 0, r + 6, 'barro2') + H.c(0, 0, r, 'agua') + cuerpo, 0, xk);
  M['nr-de-delft'] = relato(184, { z: 0, n: 0, w: 0, arena: 0, carta: 0, mucho: 0 }, v => H.noche(184) + H.suelo(154, 184, 'barro') + H.r(0, 154, 340, 5, 'barro2')
    + H.persona(62, 158, 1.45, { tela: 2, pelo: 'largo', mano: [24, -48] }) + H.g(98, 88, 1, H.r(-5, -14, 10, 28, 'oro', 3) + H.c(0, -4, 2.6, 'agua') + H.l(5, 0, 14, 0, 'lig fino'), 0, 'aparato')
    + H.f(1 - v.z, H.r(168, 60, 156, 6, 'barro2') + [['rojo2', 190], ['azul', 228], ['lima', 266], ['oro', 304]].map(([c, x], i) => H.g(x, 60, 1, H.r(-15, -34, 30, 34, c, 4) + H.e(0, -34, 15, 5, 'velo') + H.l(-15, -12, 15, -12, 'li fino'), 0, `rollo${i}`)).join('') + H.r(150, 128, 176, 7, 'barro2') + H.g(236, 128, 1, H.p('M-17 -40 H17 V-5 Q17 0 12 0 H-12 Q-17 0 -17 -5 Z', 'vidrio') + H.r(-14, -26, 28, 23, 'agua', 3) + [[-8, -8], [0, -6], [8, -9], [-4, -13], [5, -15]].map(([a, b]) => H.c(a, b, 2.8 * v.w, 'negro')).join(''), 0, 'frasco') + H.t(236, 148, 'pimienta en agua', 's'), 'tienda')
    + H.f(v.z, lente(236, 82, 66, [[-44, 34], [48, 30], [30, -46]].map(([a, b]) => H.c(a, b, 5, 'negro')).join(''), 'lente') + NADAN.map(([a, b, g], i) => H.f(c01(v.n - i), animalito(236 + a, 82 + b, 0.44, g + v.n * 9, `a${i}`), `nada${i}`)).join(''), 'vista')
    + H.f(v.arena, H.g(236, 82, 1, H.p('M-34 6 L-24 -22 L4 -32 L30 -18 L36 10 L14 32 L-18 28 Z', 'oro') + H.p('M-24 -22 L-6 -6 L4 -32 M-6 -6 L36 10 M-6 -6 L-18 28', 'lin fino'), 0, 'grano') + ti(236, 172, 'un grano de arena', 's'), 'arena')
    + H.f(v.carta, H.r(150, 26, 168, 104, 'papel', 4) + [44, 56, 68].map(y => H.l(164, y, 304, y, 'lin fino')).join('') + ti(234, 98, v.mucho > 0.5 ? '1 000 000' : '2 730 000', 'B') + ti(234, 118, 'en una sola gota', 's'), 'carta'));

  // Las cifras quietas y el punto que corre. i: después de qué cifra va el punto; i0: dónde estaba. Arriba, lo que se ve en la lente,
  // o los dos factores de una multiplicación (fa, fb).
  const LXi = (s, i) => 170 - (s.length - 1) * 24 + i * 48, vale = (s, i) => Number(`${s.slice(0, i + 1)}.${s.slice(i + 1) || 0}`);
  M['nr-de-punto'] = {
    alto: 184, v: { s: '002500', i0: 0, i: 0, cosa: 'bicho', fa: '', fb: '', dec: 0 },
    mandos: { i: { et: 'Dónde va el punto', min: 0, max: 5, paso: 1, cara: 'h', limita: v => v.i <= v.s.length - 1, en: v => [LXi(v.s, v.i) + 24, 164], de: (x, y, v) => (x - 24 - LXi(v.s, 0)) / 48 } },
    calc: v => { const i = R(v.i); return { i, n: vale(v.s, i), n0: vale(v.s, v.i0), k: i - v.i0 }; },
    dib(v, K, c) {
      const u = [...v.s].findIndex(d => d !== '0'), f = [...v.s].findLastIndex(d => d !== '0'), q = 0.13 * 1.72 ** v.i;
      const cosa = { bicho: () => animalito(170, 48, q, -14, 'animal'), pelo: () => H.g(170, 48, 1, H.p('M-34 -20 Q0 6 34 18', 'lin').replace('<path', `<path style="stroke-width:${Math.round(q * 260) / 10}"`), 0, 'pelo'), globulo: () => H.g(170, 48, 1, H.c(0, 0, 34 * q, 'rojo') + H.c(0, 0, 14 * q, 'rojo2'), 0, 'globulo') }[v.cosa];
      return H.noche(184) + (cosa ? lente(170, 48, 40, '', 'lente') + cosa() : [[v.fa, 92], [v.fb, 248]].map(([t, x], j) => H.r(x - 52, 22, 104, 46, j ? 'oro' : 'azul', 8) + ti(x, 54, t, 'B') + H.f(v.dec, H.t(x, 88, `decimales: ${t.split('.')[1]?.length || 0}`, 's ho'))).join('') + H.t(170, 54, '×', 'B'))
        + [...v.s].map((d, i) => { const on = i >= Math.min(u, c.i) && i <= Math.max(f, c.i); return H.r(LXi(v.s, i) - 19, 104, 38, 42, on ? 'papel' : 'gris2', 6) + (on ? ti(LXi(v.s, i), 134, d, 'B') : ''); }).join('') + H.c(LXi(v.s, v.i) + 24, 143, 4.4, 'oro');
    },
    lee: (v, c) => (v.fa ? `$${v.fa} \\times ${v.fb} ${c.n === R(Number(v.fa) * Number(v.fb) * 1e6) / 1e6 ? '=' : '\\neq'} ${sg(c.n)}$` : c.k ? `$${sg(c.n0)} ${c.k > 0 ? '\\times' : '\\div'} ${10 ** Math.abs(c.k)} = ${sg(c.n)}$` : `$${sg(c.n)}$`),
    dice: (v, c) => (v.fa ? `Con el punto ahí, el resultado sería ${sg(c.n)}.` : c.k ? `El punto corrió ${Math.abs(c.k)} ${Math.abs(c.k) === 1 ? 'lugar' : 'lugares'} a la ${c.k > 0 ? 'derecha: es más grande' : 'izquierda: es más pequeño'}.` : `El punto está donde empezó: ${sg(c.n0)}.`),
  };

  // Granos en fila junto a una regla de milímetros. d: lo que mide cada uno; m: la medida a la que hay que llegar.
  const MX = t => 20 + t * 60;
  M['nr-de-granos'] = {
    alto: 176, v: { d: 0.6, n: 1, m: 2.4, guia: 1 },
    mandos: { n: { et: 'Cuántos granos en fila', min: 0, max: 7, paso: 1, cara: 'h', limita: v => ({ n: Math.min(v.n, Math.floor(5 / v.d + 1e-9)) }), en: v => [Math.min(334, MX(v.n * v.d)), 46], de: (x, y, v) => (x - 20) / 60 / v.d } },
    calc: v => ({ n: R(v.n), t: R(R(v.n) * v.d * 100) / 100 }),
    dib: v => H.noche(176) + H.f(v.guia, H.l(MX(v.m), 26, MX(v.m), 124, 'lil pun') + H.t(MX(v.m), 20, sg(v.m), 'b hl')) + H.l(MX(v.n * v.d), 46, MX(v.n * v.d), 124, 'lib pun')
      + veces(8).map(i => { const q = c01(v.n - i), w = v.d * 60; return q > 0.02 ? H.g(MX((i + 0.5) * v.d), 100, q, H.p(`M${-w / 2} 4 L${-w * 0.32} -16 L${w * 0.1} -20 L${w / 2} -6 L${w * 0.42} 14 L${-w * 0.1} 20 Z`, i % 2 ? 'oro' : 'barro') + H.p(`M${-w * 0.32} -16 L${-w * 0.04} -2 L${w * 0.1} -20 M${-w * 0.04} -2 L${w * 0.42} 14`, 'lin fino'), 0, `grano${i}`) : ''; }).join('')
      + H.r(8, 124, 324, 44, 'papel', 4) + veces(51).map(i => H.l(MX(i / 10), 124, MX(i / 10), i % 10 ? (i % 5 ? 131 : 135) : 140, 'lig fino')).join('') + veces(6).map(i => ti(MX(i), 158, i, 's')).join(''),
    lee: (v, c) => `$${c.n} \\times ${sg(v.d)} = ${c.t.toFixed(1)}\\ \\text{mm}$`, dice: (v, c) => `${c.n} ${c.n === 1 ? 'grano' : 'granos'} de ${sg(v.d)} mm en fila ${c.n === 1 ? 'mide' : 'miden'} ${c.t.toFixed(1)} mm.`,
  };

  // El cuadrado de 1 por 1, partido en 100: w décimas de ancho por h de alto.
  const AX = 74, AY = 10, AU = 15;
  M['nr-de-area'] = {
    alto: 184, v: { w: 1, h: 1 },
    mandos: { w: { et: 'Ancho', min: 1, max: 10, paso: 1, cara: 'h', en: v => [AX + v.w * AU, AY + 162], de: x => (x - AX) / AU }, h: { et: 'Alto', min: 1, max: 10, paso: 1, cara: 'v', en: v => [AX - 14, AY + 150 - v.h * AU], de: (x, y) => (AY + 150 - y) / AU } },
    calc: v => ({ w: R(v.w), h: R(v.h), n: R(v.w) * R(v.h) }),
    dib: (v, K, c) => veces(100).map(i => { const a = i % 10, b = Math.floor(i / 10), on = c01(v.w - a) * c01(v.h - b); return K.r(AX + a * AU + 0.7, AY + (9 - b) * AU + 0.7, AU - 1.4, AU - 1.4, 'fc', 2) + (on > 0.05 ? K.r(AX + a * AU + 0.7, AY + (9 - b) * AU + 0.7, (AU - 1.4) * on, AU - 1.4, 'fA', 2) : ''); }).join('') + K.r(AX, AY, 150, 150, 'fo')
      + K.t(AX - 30, AY + 156 - v.h * AU, (c.h / 10).toFixed(1), 'b tg', 'end') + K.t(AX + v.w * AU + 20, AY + 170, (c.w / 10).toFixed(1), 'b tg', 'start') + K.t(284, 70, c.n, 'B ta') + K.t(284, 92, 'de 100', 's tm'),
    lee: (v, c) => `$${(c.w / 10).toFixed(1)} \\times ${(c.h / 10).toFixed(1)} = ${(c.n / 100).toFixed(2)}$`, dice: (v, c) => `${c.w} ${c.w === 1 ? 'columna' : 'columnas'} por ${c.h} ${c.h === 1 ? 'fila' : 'filas'}: ${c.n} de los 100 cuadritos.`,
  };

  // Repartir n décimas en d frascos. t: 0 sin repartir, 1 repartidas.
  M['nr-de-reparte'] = {
    alto: 184, v: { n: 24, d: 2, t: 1 },
    mandos: { d: { et: 'Cuántos frascos', min: 2, max: 8, paso: 1, cara: 'h', en: v => [41 + (v.d - 2) * 43, 170], de: x => (x - 41) / 43 + 2 } },
    calc: v => ({ d: R(v.d), c: Math.floor(v.n / R(v.d)), s: v.n % R(v.d) }),
    dib(v, K, c) {
      const fx = j => 170 + (j - (c.d - 1) / 2) * (300 / c.d);
      return H.noche(184) + H.r(10, 148, 320, 6, 'barro2') + veces(c.d).map(j => H.g(fx(j), 148, 1, H.p('M-15 -72 H15 V-6 Q15 0 9 0 H-9 Q-15 0 -15 -6 Z', 'vidrio') + H.p('M-12 -69 H12 V-7 Q12 -3 8 -3 H-8 Q-12 -3 -12 -7 Z', 'cielo') + H.r(-17, -76, 34, 5, 'gris', 2), 0, `frasco${j}`)).join('')
        + veces(v.n).map(i => { const j = Math.floor(i / c.c), k = i % c.c, a = [79 + (i % 14) * 14, 16 + Math.floor(i / 14) * 15], b = j < c.d ? [fx(j) - 5.5 + (k % 2) * 11, 139 - Math.floor(k / 2) * 10.4] : a; return H.r(a[0] + (b[0] - a[0]) * v.t - 4.6, a[1] + (b[1] - a[1]) * v.t - 4.6, 9.2, 9.2, 'azul', 2); }).join('') + H.l(41, 170, 299, 170, 'li pun');
    },
    lee: (v, c) => `$${(v.n / 10).toFixed(1)} \\div ${c.d} ${v.n * 10 % c.d ? '\\approx' : '='} ${c.s ? (v.n / 10 / c.d).toFixed(2) : (c.c / 10).toFixed(1)}$`, dice: (v, c) => `${v.n} décimas en ${c.d} frascos: ${c.c} en cada uno${c.s ? ` y ${c.s === 1 ? 'sobra 1' : `sobran ${c.s}`}` : ''}.`,
  };

  // Una división con sus dos números: los puntos corren juntos.
  const VX = i => 92 + i * 50;
  M['nr-de-pareja'] = {
    alto: 190, v: { a: '01500', b: '00300', k: 0 },
    mandos: { k: { et: 'Cuántos lugares corren', min: 0, max: 3, paso: 1, cara: 'h', en: v => [VX(1 + v.k) + 25, 158], de: x => (x - 25 - VX(1)) / 50 } },
    calc: v => { const k = R(v.k), a = vale(v.a, 1 + k), b = vale(v.b, 1 + k); return { k, a, b, q: R(a / b * 1000) / 1000, ent: Number.isInteger(b) }; },
    dib(v, K, c) {
      const fila = (s, y, cls) => { const u = [...s].findIndex(d => d !== '0'), f = [...s].findLastIndex(d => d !== '0'); return [...s].map((d, i) => { const on = i >= Math.min(u, 1 + c.k) && i <= Math.max(f, 1 + c.k); return K.r(VX(i) - 19, y - 21, 38, 42, on ? cls : 'fc', 6) + (on ? K.t(VX(i), y + 9, d, 'B') : ''); }).join('') + K.c(VX(1 + v.k) + 25, y + 18, 4.4, 'fO'); };
      return fila(v.a, 36, 'fa') + K.t(40, 122, '÷', 'B') + fila(v.b, 112, 'fg') + K.l(VX(1 + v.k) + 25, 62, VX(1 + v.k) + 25, 122, 'lo d') + K.t(314, 82, c.k ? `× ${10 ** c.k}` : '', 's to', 'end');
    },
    lee: (v, c) => `$${sg(c.a)} \\div ${sg(c.b)}${c.ent ? ` = ${sg(c.q)}` : ''}$`, dice: (v, c) => (c.k ? `Los dos corrieron ${c.k} ${c.k === 1 ? 'lugar' : 'lugares'}. ${c.ent ? 'El de abajo ya es entero.' : 'El de abajo todavía no es entero.'}` : 'Corre el punto de abajo: el de arriba lo acompaña.'),
  };

  // Una oruga de 6 que se multiplica por f.
  const OX = t => 24 + t * 24;
  M['nr-de-oruga'] = {
    alto: 170, v: { f: 10 },
    mandos: { f: { et: 'Por cuánto se multiplica', min: 1, max: 20, paso: 1, cara: 'h', en: v => [OX(v.f * 0.6), 134], de: x => (x - 24) / 24 / 0.6 } },
    calc: v => ({ f: R(v.f) / 10, t: R(R(v.f) * 6) / 10 }),
    dib(v) {
      const oruga = (y, L, cls, xk) => { const w = L * 24, r = Math.min(13, Math.max(4, w / 7)), n = Math.max(2, Math.round(w / (r * 1.5))); return H.g(24, y, 1, veces(n).map(i => H.c(r + (w - 2 * r) * i / (n - 1), i % 2 ? 1 : -1, r, i % 2 ? cls : 'verde')).join('') + H.c(w - r + r * 0.3, -r * 0.3, r * 0.22, 'negro') + H.p(`M${w - r} ${-r} Q${w - r * 0.6} ${-r * 1.7} ${w - r * 0.2} ${-r * 1.6}`, 'liv'), 0, xk); };
      return H.noche(170) + H.t(24, 24, 'antes: 6', 's hm', 'start') + oruga(48, 6, 'hoja', 'antes') + H.l(OX(6), 28, OX(6), 134, 'lio pun') + H.l(OX(0), 134, OX(12), 134, 'lib') + veces(13).map(i => H.l(OX(i), 130, OX(i), 138, 'li') + (i % 2 ? '' : H.t(OX(i), 156, i, 's hm'))).join('') + oruga(112, v.f * 0.6, 'lima', 'ahora');
    },
    lee: (v, c) => `$6 \\times ${sg(c.f)} = ${sg(c.t)}$`, dice: (v, c) => (c.f < 1 ? `Por ${sg(c.f)}: queda en ${sg(c.t)}, más corta que antes.` : c.f > 1 ? `Por ${sg(c.f)}: crece hasta ${sg(c.t)}.` : 'Por 1: queda exactamente igual, en 6.'),
  };

  M['nr-de-v3'] = hisVueltas([
    () => H.g(110, 88, 1.5, H.p('M0 34 C-46 4 -38 -34 -14 -32 Q-2 -30 0 -18 Q2 -30 14 -32 C38 -34 46 4 0 34 Z', 'rojo') + H.p('M-22 -22 Q-30 -12 -24 0', 'lib'), 0, 'corazon') + H.p('M186 92 H214 L222 70 L234 116 L246 56 L256 92 H320', 'lio') + H.t(252, 150, '1.2 latidos por segundo', 's'),
    () => H.g(170, 146, 1, veces(12).map(i => H.r(-80 + (i % 3) * 2, -10 - i * 9, 160, 7.6, i % 2 ? 'papel' : 'gris', 1)).join('') + H.r(-94, -2, 188, 6, 'barro2'), 0, 'resma') + H.p('M272 36 V144 M264 44 L272 34 L280 44 M264 136 L272 146 L280 136', 'lia') + H.t(292, 94, '50', 'b ha', 'start') + H.t(292, 110, 'mm', 's hm', 'start'),
    () => H.r(76, 116, 188, 34, 'gris', 6) + H.r(132, 124, 76, 18, 'negro', 3) + H.t(170, 138, '2.5', 's ho') + H.p('M90 108 H250 L238 116 H102 Z', 'gris2') + [[128, 88], [160, 84], [194, 88], [146, 64], [178, 62]].map(([x, y], i) => H.g(x, y, 1, H.c(0, 0, 19, i % 2 ? 'rojo' : 'rojo2') + H.c(-6, -7, 4, 'brillo') + H.p('M-6 -17 L0 -22 L6 -17 L0 -14 Z', 'verde'), 0, `tomate${i}`)).join(''),
  ]);

  xpNarra('ari-decimales-3', {
    historia: simMira('nr-de-delft', 'Esta es la historia de un vendedor de telas que descubrió un mundo **en una gota**.', {}, [
      ['Delft, Países Bajos. Antonie van Leeuwenhoek vende telas y fabrica lentes diminutas.', {}],
      ['Quiere saber por qué pica la pimienta, y la deja semanas en agua.', { w: 1 }],
      ['En 1676 mira una gota. ¡Está llena de animalitos que nadan!', { z: 1, n: 8 }],
      ['Lo escribe a Londres. Pero ¿cuánto miden? Ninguna regla alcanza.', { n: 7.2 }],
      ['Su idea: compararlos con un grano de arena. Y, con eso, multiplicar y dividir.', { n: 0, arena: 1 }],
    ], 'Para medir lo muy pequeño, se **multiplica** y se **divide** con decimales.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-de-granos', 'Multiplicar es repetir. Cada grano de arena mide **0.6 mm**: ponlos en fila hasta medir 2.4 mm.',
      { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuántos granos son?', ops: ['4', '3', '24'], bien: 0, porque: '4 veces 6 décimas son 24 décimas: 2 enteros y 4 décimas.' } }, '4 × 0.6 = 2.4: se multiplican las **décimas**, como cualquier cosa que se cuenta.')),
    ideas: [
      ['Corre el punto', ['corre-coma', 'de-cuentas-iguales'],
        simMira('nr-de-punto', 'Una lente que agranda 10 veces **corre el punto** un lugar a la derecha.', {}, [
          ['Un animalito mide 0.025 milímetros. A simple vista no se ve.', {}, '$0.025$'],
          ['Diez veces más grande: cada cifra vale diez veces más.', { i: 1 }, '$0.025 \\times 10 = 0.25$'],
          ['Por 100, el punto corre dos lugares.', { i: 2 }, '$0.025 \\times 100 = 2.5$'],
          ['Por 10 000, cuatro. Donde no hay cifra, se pone un 0.', { i: 4 }, '$0.025 \\times 10\\,000 = 250$'],
          ['Dividir hace lo contrario: corre el punto a la izquierda.', { i: 2 }, '$250 \\div 100 = 2.5$'],
        ], '× corre a la **derecha**; ÷, a la **izquierda**.'),
        simHaz('nr-de-punto', 'Un cabello mide **0.08 mm** de grueso. Corre el punto para ver cuánto medirá en una lente que agranda **100 veces**.',
          { v: { s: '008000', i0: 0, i: 0, cosa: 'pelo' }, hasta: (c, v) => v.i === 2, sol: { i: 2 }, predice: { q: '¿Cuánto se verá?', ops: ['0.8 mm', '8 mm', '800 mm'], bien: 1, porque: '100 tiene dos ceros: dos lugares a la derecha.' } }, '0.08 × 100 = 8: el punto quedó al final y ya no se escribe.'),
        xpLazo('ari-fracciones-4', simHaz('nr-de-punto', 'Multiplicar por 0.01 es tomar **la centésima parte**. Corre el punto y calcula 3.4 × **0.01**.',
          { v: { s: '003400', i0: 2, i: 2, cosa: 'bicho' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto da?', ops: ['0.034', '340', '0.34'], bien: 0, porque: 'La centésima parte es dividir entre 100: dos lugares a la izquierda.' } }, '× 0.1 es lo mismo que ÷ 10, y × 0.01 lo mismo que ÷ 100.'))],
      ['Decimal por decimal', ['de-area-decimal'],
        simMira('nr-de-area', 'El cuadrado mide **1 por 1** milímetro y tiene 100 cuadritos. Un pedazo de él es una multiplicación.', { w: 10, h: 10 }, [
          ['El cuadrado entero: 100 cuadritos de 100.', {}, '$1 \\times 1 = 1$'],
          ['Toma solo 0.7 del ancho: siete columnas.', { w: 7 }, '$0.7$'],
          ['Y de ahí, 0.3 del alto: tres filas.', { h: 3 }, '$0.7 \\times 0.3$'],
          ['Quedan 7 por 3 cuadritos, y cada uno es una centésima.', {}, '$0.7 \\times 0.3 = 0.21$'],
          ['0.21 es menos que 0.7: tomaste apenas un pedazo de un pedazo.', {}, '$0.21 < 0.7$'],
        ], 'Décimas por décimas dan **centésimas**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-de-area', 'Como $\\tfrac{9}{10}$ de $\\tfrac{5}{10}$. Arma el rectángulo de **0.9** de ancho por **0.5** de alto.',
          { hasta: c => c.w === 9 && c.h === 5, sol: { w: 9, h: 5 }, predice: { q: '¿Cuántos cuadritos cubre?', ops: ['14', '45', '4.5'], bien: 1, porque: '9 columnas por 5 filas: 45 centésimas, es decir 0.45.' } }, '0.9 × 0.5 = 0.45: se multiplica 9 por 5, y son centésimas.'))],
      ['Dónde va el punto', ['de-punto-producto'],
        simMira('nr-de-punto', 'Para multiplicar no hay que alinear puntos. Primero, **olvídalos**; al final, ponlos.', { s: '029400', i0: 3, i: 3, cosa: '', fa: '2.1', fb: '1.4' }, [
          ['Sin puntos, la cuenta es de enteros.', {}, '$21 \\times 14 = 294$'],
          ['Cuenta las cifras después del punto: una en 2.1 y una en 1.4. Son dos.', { dec: 1 }],
          ['El resultado lleva dos: corre el punto dos lugares desde el final.', { i: 1 }, '$2.1 \\times 1.4 = 2.94$'],
          ['Comprueba estimando: 2 por 1.5 es 3. Sí, 2.94 suena bien.', {}, '$2 \\times 1.5 = 3$'],
        ], 'Multiplica sin puntos y deja **tantos decimales** como los dos juntos.'),
        simHaz('nr-de-punto', 'Sin puntos, 32 × 15 = 480. Pon el **punto** en 3.2 × 0.15.',
          { v: { s: '048000', i0: 3, i: 3, cosa: '', fa: '3.2', fb: '0.15' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto da?', ops: ['4.8', '48', '0.48'], bien: 2, porque: 'Una cifra más dos cifras: tres lugares. 0.480 es lo mismo que 0.48.' } }, 'Cuenta los lugares antes de borrar el 0 del final.')],
      ['Dividir', ['de-corre-los-dos'],
        simMira('nr-de-reparte', '**Repartir** un decimal es repartir sus décimas. Hay 2.8 mililitros de agua de pimienta para 4 frascos.', { n: 28, d: 4, t: 0 }, [
          ['2.8 son 28 décimas: cada cuadrito es una.', {}, '$2.8$'],
          ['Ve repartiéndolas entre los cuatro frascos.', { t: 0.5 }, '$28 \\div 4$'],
          ['Listo: 28 entre 4 da 7.', { t: 1 }, '$28 \\div 4 = 7$'],
          ['Tocan 7 décimas en cada frasco.', {}, '$2.8 \\div 4 = 0.7$'],
          ['Escrita, la cuenta es 28 entre 4 y el punto sube derecho. Comprueba: 4 por 0.7 es 2.8.', {}, '$4 \\times 0.7 = 2.8$'],
        ], 'Entre un entero: sube el **punto** derecho.'),
        simHaz('nr-de-reparte', 'Ahora hay **2.4 mililitros**. ¿En cuántos frascos toca repartir para que cada uno tenga **0.4**?',
          { v: { n: 24, d: 2, t: 1 }, hasta: (c, v) => v.d === 6, sol: { d: 6 }, predice: { q: '¿Cuántos frascos?', ops: ['4', '6', '8'], bien: 1, porque: '24 décimas, de 4 en 4: salen 6 frascos.' } }, '2.4 ÷ 6 = 0.4, y también 2.4 ÷ 0.4 = 6.'),
        simMira('nr-de-pareja', '¿Y si el que divide es un decimal? Se corren **los dos puntos** a la vez.', { a: '00600', b: '00050', k: 0 }, [
          ['¿Cuántas veces cabe 0.05 en 0.6? Así cuesta verlo.', {}, '$0.6 \\div 0.05$'],
          ['Mira los dos en una lente que agranda 10 veces.', { k: 1 }, '$6 \\div 0.5$'],
          ['Otras 10 veces: el de abajo ya es entero.', { k: 2 }, '$60 \\div 5 = 12$'],
          ['Los dos crecieron igual, así que cabe el mismo número de veces.', {}, '$0.6 \\div 0.05 = 12$'],
        ], 'Entre un decimal: corre los **dos** puntos.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-pareja', 'Igual que en las fracciones equivalentes. Corre los puntos de **5.4 ÷ 0.09** hasta que abajo quede un **entero**.',
          { v: { a: '05400', b: '00090', k: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuánto da la división?', ops: ['6', '0.6', '60'], bien: 2, porque: 'Dos lugares los dos: 540 entre 9 es 60.' } }, 'Si a 5.4 le faltan cifras, se completa con un 0: 540.'))],
      ['¿Crece o se achica?', ['de-cuantas-caben', 'de-agranda-achica'],
        simMira('nr-de-granos', 'Dividir también pregunta **cuántas veces cabe**. Y a veces el resultado sorprende.', { d: 0.7, n: 0, m: 2.1 }, [
          ['¿Cuántos granos de 0.7 mm caben en 2.1 mm?', {}, '$2.1 \\div 0.7$'],
          ['Caben tres: llegan a 0.7, a 1.4 y a 2.1.', { n: 3 }, '$2.1 \\div 0.7 = 3$'],
          ['¡Dio más que 2.1! Es que cada grano mide menos de 1.', {}, '$3 > 2.1$'],
          ['Si fueran más finos cabrían más todavía: de 0.3 mm caben siete.', { d: 0.3, n: 7 }, '$2.1 \\div 0.3 = 7$'],
        ], 'Entre **menos de 1**, el resultado crece.'),
        simHaz('nr-de-granos', '¿Cuántos granos de **0.8 mm** caben en **4 mm**? Ponlos en fila.',
          { v: { d: 0.8, n: 0, m: 4 }, hasta: (c, v) => v.n === 5, sol: { n: 5 }, predice: { q: '¿Cuántos caben?', ops: ['5', '2', '3.2'], bien: 0, porque: '4 son 40 décimas, y 40 entre 8 es 5.' } }, '4 ÷ 0.8 = 5, más que 4. Se comprueba: 5 × 0.8 = 4.'),
        simHaz('nr-de-oruga', 'Al multiplicar pasa al revés. La oruga mide 6 en la foto: multiplícala para que quede de **3**.',
          { hasta: (c, v) => v.f === 5, sol: { f: 5 }, predice: { q: '¿Por qué número hay que multiplicar?', ops: ['Menor que 1', 'Por 1', 'Mayor que 1'], bien: 0, porque: 'Por 0.5 queda la mitad. Multiplicar no siempre agranda.' } }, 'Por menos de 1, **se achica**; por más de 1, crece.')],
    ],
    aparece: simMira('nr-de-v3', 'Tu **corazón** también multiplica decimales.', {}, [
      ['Si late 1.2 veces por segundo, en un minuto late 72.', {}, '$1.2 \\times 60 = 72$'],
      ['Una hoja de papel tiene unos 0.1 mm de grueso. Y 500 hojas, unos 5 centímetros.', { s: 1 }, '$0.1 \\times 500 = 50\\ \\text{mm}$'],
      ['En la plaza: 2.5 kilos de tomate a 3.2 mil el kilo.', { s: 2 }, '$2.5 \\times 3.2 = 8$'],
      ['Y si pagaste 8 mil por 2.5 kilos, dividir te dice el precio del kilo.', {}, '$8 \\div 2.5 = 3.2$'],
    ], '**Por** cada uno: se multiplica. **Cuánto toca** o cuántas caben: se divide.'),
    error: simHaz('nr-de-area', 'Error común: decir que 0.3 × 0.2 es 0.6. Arma **0.3** de ancho por **0.2** de alto y cuenta los cuadritos.',
      { hasta: c => c.w === 3 && c.h === 2, sol: { w: 3, h: 2 }, predice: { q: '¿Cuánto da de verdad?', ops: ['0.6', '0.06', '6'], bien: 1, porque: 'Son 6 cuadritos de 100: 6 centésimas. 0.6 serían sesenta.' } }, '6 centésimas necesitan dos casillas después del punto: 0.06.'),
    problema: simHaz('nr-de-punto', 'En una foto que agranda 400 veces, un glóbulo rojo mide 3 mm. 3 ÷ 4 = **0.75**; falta dividir **entre 100**.',
      { v: { s: '000750', i0: 2, i: 2, cosa: 'globulo' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto mide de verdad, en mm?', ops: ['0.075', '75', '0.0075'], bien: 2, porque: 'Dos lugares a la izquierda, y ceros en los huecos.' } }, 'Un glóbulo rojo mide 0.0075 mm. En un milímetro caben más de 130.'),
    final: simMira('nr-de-delft', 'Vuelve a la gota. Leeuwenhoek **multiplicó** hasta saber cuántos había.', { z: 1, n: 8 }, [
      ['Comparó cada animalito con un grano de arena, y el grano con la gota.', { n: 0, arena: 1 }],
      ['La cuenta le dio más de dos millones y medio en una sola gota.', { arena: 0, n: 8, carta: 1 }],
      ['Le pareció tan increíble que publicó mucho menos: «un millón».', { mucho: 1 }],
      ['En Londres dudaron, hasta que en 1677 Robert Hooke repitió el experimento y también los vio.', { carta: 0, n: 7.4 }],
      ['Eran microbios. Un vendedor de telas los había medido sin regla.', { n: 8 }],
    ], 'Lo que ninguna regla mide, se alcanza multiplicando y dividiendo.'),
    cierre: 'Estima antes de poner el punto: por menos de 1 se achica, entre menos de 1 crece.',
  });

  // ================================================================================== 4 · la película de los ceros (Charles y Ray Eames, 1977)
  // Cada cuadro de la película, centrado en 0,0 y de unos 130 de alto.
  const acostada = (x, y, cls, pelo) => H.r(x - 9, y + 26, 7, 28, 'gris2', 3) + H.r(x + 2, y + 26, 7, 28, 'gris2', 3) + H.r(x - 17, y + 4, 6, 24, cls, 3) + H.r(x + 11, y + 4, 6, 24, cls, 3) + H.r(x - 12, y - 1, 24, 32, cls, 8) + H.c(x, y - 12, 10, pelo) + H.c(x, y - 9, 7, 'piel2');
  const CUADROS = [
    () => H.c(0, 0, 60, 'velo') + [[0, 0], [15, 5], [-13, 8], [4, -15], [-9, -11], [9, 17], [-5, 19]].map(([x, y], i) => H.c(x, y, 11, i % 2 ? 'rojo' : 'azul') + H.c(x - 3, y - 4, 2.6, 'brillo')).join(''),
    () => H.c(0, 0, 58, 'piel1') + H.c(4, 4, 24, 'tela2') + H.c(8, 8, 9, 'rojo2') + [[-34, -18], [-30, 26], [28, -36], [40, 14], [6, 42]].map(([x, y]) => H.e(x, y, 7, 4, 'barro2')).join('') + H.c(0, 0, 58, 'lio'),
    () => H.p('M-34 60 L-30 4 Q-34 -34 -24 -36 Q-18 -36 -17 -8 L-13 -8 Q-13 -54 -5 -54 Q3 -54 3 -8 L7 -8 Q9 -50 16 -49 Q23 -47 21 -4 L25 -2 Q30 -30 36 -27 Q41 -24 36 6 L30 60 Z', 'piel2') + H.p('M-22 14 Q0 4 26 16 M-24 28 Q-4 20 6 46', 'lib fino'),
    () => H.r(-62, -62, 124, 124, 'hoja') + H.r(-48, -50, 96, 100, 'rojo', 3) + veces(5).map(i => H.r(-48 + i * 20, -50, 8, 100, 'velo')).join('') + acostada(-24, -10, 'tela1', 'pelo') + acostada(12, -8, 'tela3', 'barro2') + H.c(34, -30, 9, 'blanco') + H.c(34, -30, 5, 'oro') + H.r(28, 22, 16, 20, 'barro', 3),
    () => H.r(-62, -62, 124, 124, 'verde') + H.p('M-62 34 Q-10 20 62 44 V62 H-62 Z', 'agua') + H.p('M-62 -10 Q0 -26 62 0', 'lig grueso') + [[-40, -40], [-14, -46], [22, -40], [44, -28], [-46, 10], [34, 18], [-20, 16]].map(([x, y]) => H.c(x, y, 9, 'hoja2')).join('') + H.r(-3, -4, 6, 7, 'rojo'),
    () => H.g(0, 0, 1, H.c(0, 0, 56, 'agua') + H.p('M-36 -34 Q-16 -48 -4 -34 Q4 -20 -10 -12 Q-14 4 -26 -6 Q-42 -14 -36 -34 Z M2 6 Q20 0 22 16 Q18 40 6 44 Q-4 24 2 6 Z M22 -36 Q42 -30 44 -12 Q32 -8 24 -18 Z', 'hoja') + H.p('M-48 -22 Q-10 -34 40 -26 M-54 6 Q0 -4 52 10 M-44 30 Q0 22 40 34', 'lib fino') + H.e(-18, -28, 20, 12, 'velo'), 0, 'mundo'),
    () => H.g(0, 0, 1, H.c(0, 0, 13, 'luz'), 0, 'nucleo') + H.p(veces(2).map(b => veces(26).map(i => { const a = i * 0.24 + b * Math.PI, r = 8 + i * 2; return `${i ? 'L' : 'M'}${Math.round(r * Math.cos(a) * 10) / 10} ${Math.round(r * Math.sin(a) * 8) / 10}`; }).join(' ')).join(' '), 'lib grueso') + [[-40, 24], [36, -30], [48, 20], [-30, -36], [10, 42]].map(([x, y]) => H.c(x, y, 1.8, 'luz')).join(''),
  ];
  const ROTULOS = ['un núcleo: 0.00000000000001 m', 'una célula: 0.00001 m', 'una mano: 0.1 m', 'la manta: 1 m', 'el parque: 100 m', 'la Tierra: 10 000 000 m', 'una galaxia: un 1 y 21 ceros'];
  M['nr-de-eames'] = relato(184, { i: 3, cam: 0 }, v => H.noche(184) + CUADROS.map((f, k) => H.f(c01(1.15 - Math.abs(k - v.i) * 1.4), H.g(170, 80, 0.98 * 2.4 ** (k - v.i), f(), 0, `cuadro${k}`), `f${k}`)).join('')
    + H.r(104, 14, 132, 132, 'lib') + ['M104 28 V14 H118', 'M222 14 H236 V28', 'M236 132 V146 H222', 'M118 146 H104 V132'].map(d => H.p(d, 'lio grueso')).join('') + H.t(170, 170, ROTULOS[Math.max(0, Math.min(6, R(v.i)))], 's')
    + H.f(v.cam, H.g(48, 128, 1, H.r(-22, -26, 38, 24, 'negro', 4) + H.c(-10, -34, 9, 'gris2') + H.c(8, -34, 9, 'gris2') + H.c(-10, -34, 3, 'gris') + H.c(8, -34, 3, 'gris') + H.p('M16 -20 L28 -26 V-4 L16 -10 Z', 'gris') + H.p('M-4 -2 L-20 30 M-4 -2 L12 30 M-4 -2 V28', 'lig'), 0, 'camara'), 'cam'));

  // El cuadrado de 100. Con p = 'a/b', cada parte son 100/b cuadritos (las partes se turnan de tono).
  const cuadro100 = (K, n, tam) => veces(100).map(i => { const x = AX + Math.floor(i / 10) * AU, y = AY + (9 - i % 10) * AU, on = c01(n - i), par = Math.floor(i / tam) % 2; return K.r(x + 0.7, y + 0.7, AU - 1.4, AU - 1.4, 'fc', 2) + (par ? K.f(0.16, K.r(x + 0.7, y + 0.7, AU - 1.4, AU - 1.4, 'fk', 2)) : '') + (on > 0.05 ? K.r(x + 0.7, y + 0.7, AU - 1.4, (AU - 1.4) * on, par ? 'fG' : 'fA', 2) : ''); }).join('') + K.r(AX, AY, 150, 150, 'fo');
  M['nr-de-centesimas'] = {
    alto: 186, v: { b: '20', a: 1, n: 0 },
    mandos: { a: { et: 'Cuántas partes', min: 0, max: 25, paso: 1, cara: 'h', limita: v => ({ a: Math.min(v.a, +v.b) }), en: v => [AX + 150 * Math.min(1, v.a / v.b), AY + 162], de: (x, y, v) => (x - AX) / 150 * v.b } },
    calc: v => ({ a: R(v.a), n: R(R(v.a) * 100 / v.b) }),
    dib: (v, K, c) => cuadro100(K, v.a * 100 / v.b, 100 / v.b) + K.t(284, 70, c.n, 'B ta') + K.t(284, 92, 'de 100', 's tm') + K.t(38, 74, c.a, 'b') + K.l(26, 82, 50, 82, 'ls') + K.t(38, 100, v.b, 'b'),
    lee: (v, c) => `$\\dfrac{${c.a}}{${v.b}} = \\dfrac{${c.n}}{100} = ${(c.n / 100).toFixed(2)}$`, dice: (v, c) => `Cada parte son ${100 / v.b} cuadritos. ${c.a} ${c.a === 1 ? 'parte' : 'partes'}: ${c.n} de 100.`,
  };
  M['nr-de-simplifica'] = {
    alto: 172, v: { n: 16, g: 1 },
    mandos: { g: { et: 'Cuadritos por grupo', min: 1, max: 10, paso: 1, cara: 'v', en: v => [AX - 16, AY + 150 - v.g * AU], de: (x, y) => (AY + 150 - y) / AU } },
    calc: v => { const g = R(v.g); return { g, ok: v.n % g === 0 && 100 % g === 0 }; },
    dib: (v, K, c) => cuadro100(K, v.n, c.g) + K.l(AX - 16, AY + 150, AX - 16, AY + 150 - v.g * AU, 'lo') + K.t(284, 70, c.ok ? v.n / c.g : '?', 'B ta') + K.t(284, 92, c.ok ? `de ${100 / c.g}` : 'no cuadra', c.ok ? 'b tm' : 's to'),
    lee: (v, c) => `$0.${v.n} = \\dfrac{${v.n}}{100}${c.ok && c.g > 1 ? ` = \\dfrac{${v.n / c.g}}{${100 / c.g}}` : ''}$`, dice: (v, c) => (c.g === 1 ? 'De uno en uno: 16 de 100.' : c.ok ? `En grupos de ${c.g}: ${v.n / c.g} grupos de ${100 / c.g}. Cuadra.` : `En grupos de ${c.g} sobran cuadritos.`),
  };

  // La división como una ronda: lo que sobra en cada paso es un punto del círculo. n: cuántas cifras van.
  const ronda = p => { const [a, b] = p.split('/').map(Number), res = [a], cif = []; let r = a, ini = -1; for (let i = 0; i < 9; i++) { if (!r) break; cif.push(Math.floor(r * 10 / b)); r = r * 10 % b; const ya = res.indexOf(r); if (ini < 0 && r && ya >= 0) { ini = ya; res.fin = i + 1; } res.push(r); } return { a, b, res, cif, ini, fin: res.fin || 0 }; };
  M['nr-de-ronda'] = {
    alto: 184, v: { p: '1/3', n: 0 },
    mandos: { n: { et: 'Cuántas cifras', min: 0, max: 8, paso: 1, cara: 'h', limita: v => ({ n: Math.min(v.n, ronda(v.p).cif.length) }), en: v => [177 + v.n * 19, 114], de: x => (x - 177) / 19 } },
    calc: v => { const q = ronda(v.p), n = Math.min(R(v.n), q.cif.length); return { ...q, n, sobra: q.res[n], cierra: q.ini >= 0 && n >= q.fin }; },
    dib(v, K, c) {
      const P = r => [74 + 56 * Math.sin(r * 2 * Math.PI / c.b), 80 - 56 * Math.cos(r * 2 * Math.PI / c.b)], k = Math.min(Math.floor(v.n + 1e-6), c.cif.length), q = k < c.cif.length ? v.n - k : 0, A = P(c.res[k]), B = P(c.res[Math.min(k + 1, c.cif.length)]), yo = [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q];
      return K.c(74, 80, 56, 'fn') + veces(k).map(i => { const a = P(c.res[i]), b = P(c.res[i + 1]); return c.res[i] === c.res[i + 1] ? K.c(a[0], a[1], 17, 'lo') : K.l(...a, ...b, c.ini >= 0 && i >= c.ini && c.cierra ? 'lo' : 'la'); }).join('') + (q > 0.02 ? K.l(...A, ...yo, 'la d') : '')
        + veces(c.b).map(r => K.c(...P(r), 11, 'fc') + (r ? '' : K.c(...P(r), 11, 'fg')) + K.t(P(r)[0], P(r)[1] + 4.5, r, 's')).join('') + K.c(...yo, 13, 'fo') + K.t(74, 170, 'lo que sobra', 's tm')
        + K.t(167, 76, '0.', 'b', 'end') + c.cif.slice(0, 8).map((d, i) => (i < c.n ? K.r(169 + i * 19, 58, 17, 26, c.cierra && i >= c.ini && i < c.fin ? 'fg' : 'fa', 3) + K.t(177.5 + i * 19, 76, d, 'b') : K.r(169 + i * 19, 58, 17, 26, 'fc', 3))).join('') + (c.cierra ? K.l(170 + c.ini * 19, 49, 185 + (c.fin - 1) * 19, 49, 'lg') : '') + K.l(177, 114, 329, 114, 'gr');
    },
    lee(v, c) { const s = c.cif.join(''), f = `\\dfrac{${c.a}}{${c.b}} = `; return `$${f}${c.cierra ? `0.${s.slice(0, c.ini)}\\overline{${s.slice(c.ini, c.fin)}}` : !c.sobra ? `0.${s}` : `0.${s.slice(0, c.n)}\\ldots`}$`; },
    dice: (v, c) => (!c.n ? `Hay ${c.a} para repartir entre ${c.b}: hacen falta décimas.` : !c.sobra ? 'Sobra 0: se acabó la división.' : c.cierra ? 'Volvió a sobrar lo mismo que antes: las cifras se repiten.' : `Sobra ${c.sobra}: sigue bajando un 0.`),
  };

  // Un número de abajo, sus primos y si el decimal acaba.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a), primos = n => { const r = []; for (let p = 2; n > 1; p++) while (n % p === 0) { r.push(p); n /= p; } return r; };
  M['nr-de-acaba'] = {
    alto: 184, v: { a: 3, d: 16 },
    mandos: { d: { et: 'El número de abajo', min: 4, max: 16, paso: 1, cara: 'h', en: v => [26 + (v.d - 4) * 24, 154], de: x => (x - 26) / 24 + 4 } },
    calc(v) { const d = R(v.d), g = mcd(v.a, d), n = v.a / g, b = d / g, f = primos(b); return { d, g, n, b, f, ok: f.every(p => p === 2 || p === 5), q: v.a / d }; },
    dib: (v, K, c) => { const fr = (x, a, b, cls) => K.t(x, 44, a, `B ${cls}`) + K.l(x - 18, 54, x + 18, 54, 'ls') + K.t(x, 82, b, `B ${cls}`); return fr(48, v.a, c.d, '') + (c.g > 1 ? K.t(98, 62, '=', 'B') + fr(142, c.n, c.b, 'tg') + K.t(98, 100, `entre ${c.g}`, 's tm') : '')
      + K.t(256, 26, c.f.length ? `${c.b} está hecho de` : `${c.b}: entero`, 's tm') + c.f.map((p, i) => { const x = 256 + (i - (c.f.length - 1) / 2) * 36, ok = p === 2 || p === 5; return K.r(x - 16, 38, 32, 34, ok ? 'fa' : 'fg', 6) + K.t(x, 61, p, 'b'); }).join('') + K.t(256, 100, c.ok ? 'acaba' : 'se repite', `b ${c.ok ? 'ta' : 'tg'}`)
      + K.l(26, 154, 314, 154, 'gr') + veces(13).map(i => K.t(26 + i * 24, 180, i + 4, 's tm')).join(''); },
    lee: (v, c) => `$\\dfrac{${v.a}}{${c.d}}${c.g > 1 ? ` = ${c.b === 1 ? c.n : `\\dfrac{${c.n}}{${c.b}}`}` : ''}${c.b === 1 ? '' : c.ok ? ` = ${sg(c.q)}` : ` = ${String(c.q).slice(0, 7)}\\ldots`}$`, dice: (v, c) => (c.b === 1 ? 'Al simplificar queda un entero.' : c.ok ? `Abajo ${c.f.length === 1 ? 'hay un' : 'hay solo'} ${[...new Set(c.f)].join(' y ')}: el decimal acaba.` : `Abajo hay un ${c.f.find(p => p !== 2 && p !== 5)}: el decimal se repite sin fin.`),
  };

  // La regla de las potencias de diez, con algo de cada tamaño.
  const TAM = {
    '-5': ['Un glóbulo rojo', () => H.c(0, 0, 40, 'rojo') + H.c(0, 0, 17, 'rojo2') + H.e(-16, -20, 12, 6, 'brillo')],
    '-4': ['Un grano de polen', () => veces(14).map(i => { const a = i * Math.PI / 7; return H.p(`M${30 * Math.cos(a - 0.14)} ${30 * Math.sin(a - 0.14)} L${44 * Math.cos(a)} ${44 * Math.sin(a)} L${30 * Math.cos(a + 0.14)} ${30 * Math.sin(a + 0.14)} Z`, 'barro'); }).join('') + H.c(0, 0, 33, 'oro') + [[-12, -10], [10, -14], [14, 10], [-8, 14]].map(([x, y]) => H.c(x, y, 5, 'barro')).join('')],
    '-3': ['La cabeza de un alfiler', () => H.r(-3, 4, 6, 46, 'gris') + H.c(0, -10, 24, 'rojo') + H.e(-8, -18, 8, 5, 'brillo')],
    '-2': ['Un fríjol', () => H.p('M-38 6 Q-40 -26 -8 -24 Q4 -14 16 -24 Q42 -24 38 6 Q30 32 0 30 Q-32 30 -38 6 Z', 'rojo2') + H.e(4, -14, 8, 4, 'papel') + H.e(-20, -6, 9, 5, 'brillo')],
    '-1': ['Una mariposa', () => H.p('M0 0 Q-20 -48 -46 -36 Q-52 -8 0 4 Q52 -8 46 -36 Q20 -48 0 0 Z', 'azul') + H.p('M0 4 Q-42 4 -34 32 Q-14 42 0 8 Q14 42 34 32 Q42 4 0 4 Z', 'lima') + H.e(0, 4, 4, 20, 'negro') + H.p('M-1 -14 Q-6 -30 -14 -32 M1 -14 Q6 -30 14 -32', 'lib fino')],
    0: ['Una niña pequeña', () => H.persona(0, 44, 1.18, { tela: 1, pelo: 'largo', mano: [20, -40] })],
    1: ['Un bus', () => H.r(-54, -24, 108, 46, 'oro', 6) + veces(5).map(i => H.r(-47 + i * 20, -16, 15, 16, 'vidrio', 2)).join('') + H.r(-54, 8, 108, 5, 'rojo') + H.c(-30, 24, 10, 'negro') + H.c(30, 24, 10, 'negro') + H.c(-30, 24, 4, 'gris') + H.c(30, 24, 4, 'gris')],
    2: ['Una cancha de fútbol', () => H.r(-56, -34, 112, 68, 'hoja', 2) + veces(4).map(i => H.r(-56 + i * 28, -34, 14, 68, 'velo')).join('') + H.p('M0 -34 V34 M-56 -14 H-40 V14 H-56 M56 -14 H40 V14 H56', 'lib') + H.c(0, 0, 11, 'lib')],
    3: ['Un cerro', () => H.p('M-62 40 L-22 -24 L-8 -6 L12 -38 L62 40 Z', 'monte') + H.p('M12 -38 L0 -18 L10 -22 L18 -14 L25 -18 Z', 'nieve') + [[-40, 34], [-20, 36], [30, 35]].map(([x, y]) => H.c(x, y, 5, 'hoja2')).join('')],
  };
  const EX = e => 36 + (e + 5) * 33.5;
  M['nr-de-escala'] = {
    alto: 184, v: { e: 0 },
    mandos: { e: { et: 'El exponente', min: -5, max: 3, paso: 1, cara: 'h', en: v => [EX(v.e), 148], de: x => (x - 36) / 33.5 - 5 } },
    calc: v => ({ e: R(v.e), n: (10 ** R(v.e)).toFixed(Math.max(0, -R(v.e))) }),
    dib: (v, K, c) => H.noche(184) + Object.keys(TAM).map(k => { const d = +k - v.e; return Math.abs(d) < 0.75 ? H.f(c01(1.3 - Math.abs(d) * 2), H.g(170, 66, 1.12 * 2 ** d, TAM[k][1](), 0, `cosa${k}`), `ve${k}`) : ''; }).join('') + H.l(EX(-5), 148, EX(3), 148, 'lib') + veces(9).map(i => H.l(EX(i - 5), 144, EX(i - 5), 152, 'lib') + H.t(EX(i - 5), 176, String(i - 5).replace('-', '−'), `s ${i - 5 === c.e ? 'ho' : 'hm'}`)).join(''),
    lee: (v, c) => `$10^{${c.e}} = ${sg(c.n)}\\ \\text{m}$`, dice: (v, c) => `${TAM[c.e][0]}: cerca de ${sg(c.n)} ${c.e > 0 ? 'metros' : c.e ? 'de metro' : 'metro'}.`,
  };

  // Un número y su punto: cuántos lugares corre es el exponente.
  M['nr-de-cientifica'] = {
    alto: 168, v: { s: '150000000', i0: 8, i: 8 },
    mandos: { i: { et: 'Dónde va el punto', min: 0, max: 8, paso: 1, cara: 'h', limita: v => v.i <= v.s.length - 1, en: v => { const w = Math.min(44, 304 / v.s.length); return [Math.min(334, 170 + (v.i + 1 - v.s.length / 2) * w), 136]; }, de: (x, y, v) => (x - 170) / Math.min(44, 304 / v.s.length) - 1 + v.s.length / 2 } },
    calc: v => { const i = R(v.i), m = vale(v.s, i); return { i, m, e: R(v.i0) - i, ok: m >= 1 && m < 10, n: vale(v.s, v.i0) }; },
    dib(v, K, c) {
      const w = Math.min(44, 304 / v.s.length), X = i => 170 + (i + 0.5 - v.s.length / 2) * w, P = i => X(i) + w / 2, u = [...v.s].findIndex(d => d !== '0'), f = [...v.s].findLastIndex(d => d !== '0'), s = Math.sign(v.i - v.i0), k = Math.abs(v.i - v.i0);
      return veces(Math.ceil(k - 1e-6)).map(j => { const a = P(v.i0 + s * j), b = P(v.i0 + s * Math.min(j + 1, k)); return K.pl(veces(9).map(t => [a + (b - a) * t / 8, 58 - 18 * Math.sin(Math.PI * t / 8)]), 'lo'); }).join('') + K.t(170, 24, c.e ? `${Math.abs(c.e)} ${Math.abs(c.e) === 1 ? 'salto' : 'saltos'}` : '', 'b to')
        + [...v.s].map((d, i) => { const on = i >= Math.min(u, c.i) && i <= Math.max(f, c.i); return K.r(X(i) - w / 2 + 2, 66, w - 4, 44, on ? (c.ok && i === c.i ? 'fg' : 'fa') : 'fc', 5) + (on ? K.t(X(i), 96, d, w > 38 ? 'B' : 'b') : K.t(X(i), 96, d, 's tm')); }).join('') + K.c(P(v.i), 108, 4.4, 'fO');
    },
    lee: (v, c) => `$${sg(c.n)} = ${sg(c.m)}${c.e ? ` \\times 10^{${c.e}}` : ''}$`, dice: (v, c) => (c.ok ? `Queda una sola cifra antes del punto${c.e ? `, y el exponente es ${sg(c.e)}` : ''}.` : c.m >= 10 ? 'Todavía hay más de una cifra antes del punto.' : 'Antes del punto hay un 0: todavía no.'),
  };

  // Dos torres de pisos ×10. La de la izquierda es fija.
  M['nr-de-torre'] = {
    alto: 190, v: { m0: '', e0: 0, m: '1', e: 0, pot: 1 },
    mandos: { e: { et: 'Pisos de ×10', min: 0, max: 6, paso: 1, cara: 'v', en: v => [v.m0 ? 300 : 236, 140 - v.e * 19], de: (x, y) => (140 - y) / 19 } },
    calc: v => ({ e: R(v.e), n: R(v.m * 10 ** R(v.e) * 10) / 10 }),
    dib(v, K, c) {
      const torre = (x, m, e, n, on) => veces(6).map(i => { const q = c01(e - i); return q > 0.03 ? K.r(x - 34, 140 - (i + q) * 19 + 1, 68, 17 * q, on ? 'fa' : 'fg', 3) + (q > 0.8 ? K.t(x, 140 - i * 19 - 5, '×10', 's') : '') : ''; }).join('') + K.r(x - 34, 141, 68, 24, 'fo', 4) + K.t(x, 159, m, 'b') + K.t(x, 184, sg(n), 'b tm');
      return (v.m0 ? torre(92, v.m0, v.e0, R(v.m0 * 10 ** v.e0), 0) : '') + torre(v.m0 ? 240 : 170, v.m, v.e, c.n, 1) + K.l(v.m0 ? 300 : 236, 140, v.m0 ? 300 : 236, 26, 'gr');
    },
    lee: (v, c) => (v.pot ? `$${v.m} \\times 10^{${c.e}} = ${sg(c.n)}$` : `$${v.m}${' \\times 10'.repeat(c.e)}${c.e ? ` = ${sg(c.n)}` : ''}$`), dice: (v, c) => `${c.e} ${c.e === 1 ? 'piso' : 'pisos'} de ×10: el punto corre ${c.e} ${c.e === 1 ? 'lugar' : 'lugares'}.`,
  };

  const calculadora = t => H.r(108, 12, 124, 156, 'gris2', 10) + H.r(118, 24, 104, 34, 'vidrio', 4) + ti(214, 47, t, 'b', 'end') + veces(16).map(i => H.r(118 + (i % 4) * 27, 70 + Math.floor(i / 4) * 23, 23, 17, i % 4 === 3 ? 'oro' : 'gris', 4)).join('');
  M['nr-de-v4'] = hisVueltas([
    () => calculadora('0.3333333'),
    () => H.g(170, 164, 1, H.p('M-46 -130 H46 L40 -6 Q40 0 32 0 H-32 Q-40 0 -40 -6 Z', 'vidrio') + H.p('M-42 -126 H42 L36 -8 Q36 -4 31 -4 H-31 Q-36 -4 -36 -8 Z', 'cielo') + H.p('M-37.5 -31.5 H37.5 L36 -8 Q36 -4 31 -4 H-31 Q-36 -4 -36 -8 Z', 'blanco') + H.p('M46 -110 Q84 -108 76 -66 Q70 -34 42 -34', 'lib grueso'), 0, 'jarra') + [[0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, '1 L']].map(([t, s]) => H.l(110, 164 - t * 126, 128, 164 - t * 126, 'lio') + H.t(102, 168 - t * 126, s, 'b ho', 'end')).join(''),
    () => H.p('M0 22 A68 68 0 0 1 0 158 Z', 'oro') + H.p('M0 38 A52 52 0 0 1 0 142 Z', 'luz') + H.c(300, 90, 7, 'azul') + H.p('M92 90 H286 M104 82 L92 90 L104 98 M274 82 L286 90 L274 98', 'lia') + H.t(190, 74, '150 000 000 km', 'b') + H.t(300, 114, 'Tierra', 's'),
    () => calculadora('1.5E8'),
  ]);

  xpNarra('ari-decimales-4', {
    historia: simMira('nr-de-eames', 'Esta es la historia de una película en la que **solo cambian los ceros**.', {}, [
      ['Estados Unidos, 1977. Los diseñadores Charles y Ray Eames filman un picnic, en un cuadro de 1 metro.', { cam: 1 }],
      ['La cámara se aleja: cada diez segundos, el cuadro es diez veces más ancho.', { i: 4, cam: 0 }],
      ['Aparece la Tierra entera. Después, galaxias.', { i: 5 }],
      ['Luego regresa y entra en la mano de quien duerme en la manta.', { i: 2 }],
      ['Llega a una célula, y más adentro. ¿Cómo escribir tamaños tan distintos?', { i: 1 }],
    ], 'Hay números con **demasiados ceros**: hace falta otra manera de escribirlos.'),
    recuerda: xpLazo('ari-decimales-3', simHaz('nr-de-torre', 'Por 10, el punto corre un lugar. El cuadro empieza en **1 metro**: pon pisos de ×10 hasta que mida 1000.',
      { v: { pot: 0 }, hasta: (c, v) => v.e === 3, sol: { e: 3 }, predice: { q: '¿Cuántas veces hay que multiplicar?', ops: ['100', '3', '4'], bien: 1, porque: '1000 tiene tres ceros: 10 × 10 × 10.' } }, 'La película avanza así: **cada salto, un cero**.')),
    ideas: [
      ['De fracción a decimal', ['de-amplifica-cien', 'fraccion-decimal'],
        simMira('nr-de-centesimas', 'Una fracción y un decimal pueden ser **el mismo número** escrito de dos maneras.', {}, [
          ['El cuadrado está partido en 20 partes, y cada una son 5 cuadritos.', {}, '$\\tfrac{1}{20} = \\tfrac{5}{100}$'],
          ['Toma tres partes: 15 cuadritos de 100.', { a: 3 }, '$\\tfrac{3}{20} = \\tfrac{15}{100}$'],
          ['Quince centésimas se escriben 0.15.', {}, '$\\tfrac{3}{20} = 0.15$'],
          ['Con quintos: cada uno son 20 cuadritos. Cuatro quintos, 80.', { b: '5', a: 4 }, '$\\tfrac{4}{5} = 0.80 = 0.8$'],
        ], 'Lleva el de abajo a **10, 100 o 1000**.'),
        simHaz('nr-de-centesimas', 'Ahora hay **25 partes**. Toma $\\tfrac{13}{25}$ y mira qué decimal es.',
          { v: { b: '25', a: 2 }, hasta: (c, v) => v.a === 13, sol: { a: 13 }, predice: { q: '¿Qué decimal es?', ops: ['0.13', '1.325', '0.52'], bien: 2, porque: 'Cada parte son 4 cuadritos: 13 por 4 es 52, de 100.' } }, 'Arriba y abajo se multiplican por lo mismo: aquí, por 4.'),
        simMira('nr-de-ronda', '¿Y si no ves cómo llegar a 100? La fracción es una **división**: divide.', { p: '5/8' }, [
          ['5 entre 8 no alcanza. Cámbialo por 50 décimas.', {}, '$5 \\div 8$'],
          ['50 entre 8: van 6 décimas y sobran 2.', { n: 1 }, '$0.6\\ldots$'],
          ['20 centésimas entre 8: van 2 y sobran 4.', { n: 2 }, '$0.62\\ldots$'],
          ['40 entre 8: van 5 y sobra 0. Se acabó.', { n: 3 }, '$\\tfrac{5}{8} = 0.625$'],
        ], 'O **divide** el de arriba entre el de abajo.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-simplifica', 'De vuelta: 0.16 son 16 de 100. Agrúpalos en el **grupo más grande** que cuadre arriba y abajo.',
          { hasta: (c, v) => v.g === 4, sol: { g: 4 }, predice: { q: '¿Qué fracción queda?', ops: ['4/25', '1/16', '8/25'], bien: 0, porque: 'De 4 en 4 salen 4 grupos de 25. Con 8 ya no cuadra el 100.' } }, 'De decimal a fracción: escribe sobre 10, 100 o 1000 y **simplifica**.'))],
      ['Sin fin', ['de-sombrero-periodo'],
        simMira('nr-de-ronda', 'Algunas divisiones **nunca terminan**, porque vuelve a sobrar lo mismo.', { p: '1/3' }, [
          ['10 entre 3: van 3 y sobra 1. ¡Lo mismo que al empezar!', { n: 1 }, '$0.3\\ldots$'],
          ['Así que otra vez 3, y otra. No acaba nunca.', { n: 6 }, '$0.333333\\ldots$'],
          ['Se pone una raya sobre lo que se repite: el **período**.', {}, '$\\tfrac{1}{3} = 0.\\overline{3}$'],
          ['Con un sexto, el 1 sale una vez y el 6 se repite. La raya va solo sobre el 6.', { p: '1/6', n: 6 }, '$\\tfrac{1}{6} = 0.1\\overline{6}$'],
        ], 'La raya cubre **solo** las cifras que se repiten.'),
        simHaz('nr-de-ronda', 'Divide **1 entre 7** cifra por cifra. Para cuando vuelva a sobrar 1, como al empezar.',
          { v: { p: '1/7', n: 0 }, hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuántas cifras salen antes de repetir?', ops: ['1', '6', '10'], bien: 1, porque: 'Al dividir entre 7 solo pueden sobrar 1, 2, 3, 4, 5 o 6.' } }, 'Como lo que sobra tiene pocas opciones, tarde o temprano **se repite**.')],
      ['¿Acaba o se repite?', ['de-acaba-repite'],
        simMira('nr-de-acaba', 'Se puede saber **sin dividir**: basta mirar de qué primos está hecho el de abajo.', { a: 3, d: 16 }, [
          ['10, 100 y 1000 están hechos solo de 2 y de 5.', {}, '$10 = 2 \\times 5$'],
          ['16 es 2 · 2 · 2 · 2. Con cuatro 5 se lleva a 10 000: acaba.', {}, '$16 \\times 625 = 10\\,000$'],
          ['14 tiene un 7. Ningún 10, 100 o 1000 se parte en 7: se repite.', { d: 14 }, '$14 = 2 \\times 7$'],
          ['Pero simplifica primero: 3 de 15 es 1 de 5, y acaba.', { d: 15 }, '$\\tfrac{3}{15} = \\tfrac{1}{5} = 0.2$'],
        ], 'Simplifica: si abajo solo hay **2 y 5**, acaba.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-de-acaba', 'Lleva el de abajo hasta **12** y mira sus primos.',
          { v: { a: 3, d: 16 }, hasta: (c, v) => v.d === 12, sol: { d: 12 }, predice: { q: '¿Qué pasa con tres doceavos?', ops: ['Acaba', 'Se repite', 'Es un entero'], bien: 0, porque: '12 tiene un 3, pero se va al simplificar: queda 1 de 4.' } }, 'Tres doceavos es un cuarto: 0.25.'))],
      ['Potencias de diez', ['saltos-de-diez'],
        simMira('nr-de-escala', 'La película cabe en una regla: el **exponente** cuenta los saltos de 10.', {}, [
          ['En el centro, 1 metro. Cero saltos.', {}, '$10^{0} = 1$'],
          ['Un salto a la derecha: diez veces más. Un bus.', { e: 1 }, '$10^{1} = 10$'],
          ['Dos saltos: una cancha. Dos ceros.', { e: 2 }, '$10^{2} = 100$'],
          ['A la izquierda se divide: dos saltos, la centésima parte. Un fríjol.', { e: -2 }, '$10^{-2} = 0.01$'],
          ['El menos no es una deuda: dice que es pequeño.', { e: -5 }, '$10^{-5} = 0.00001$'],
        ], 'Exponente negativo: **entre 0 y 1**.'),
        xpLazo('ari-signos-1', simHaz('nr-de-escala', 'La cabeza de un alfiler mide **0.001 metros**. Búscala en la regla.',
          { hasta: (c, v) => v.e === -3, sol: { e: -3 }, predice: { q: '¿Qué exponente es?', ops: ['−2', '3', '−3'], bien: 2, porque: 'De 1 a 0.001 el punto corre tres lugares hacia lo pequeño.' } }, '0.001 = $10^{-3}$. Cuenta **lugares**, no ceros.'))],
      ['Notación científica', ['de-exponente-diez', 'de-arma-cientifica'],
        simMira('nr-de-cientifica', 'Un número corto por una potencia de diez: eso es la **notación científica**.', {}, [
          ['De la Tierra al Sol hay unos 150 000 000 de kilómetros.', {}],
          ['Corre el punto hasta que quede una sola cifra antes: 1.5.', { i: 0 }],
          ['Fueron 8 saltos. Ese es el exponente.', {}, '$1.5 \\times 10^{8}$'],
          ['Con algo pequeño, los saltos van al otro lado y el exponente es negativo.', { s: '00025', i0: 0, i: 3 }, '$0.0025 = 2.5 \\times 10^{-3}$'],
        ], '**Una** cifra (no 0) antes del punto; los saltos son el exponente.'),
        xpLazo('ari-decimales-3', simHaz('nr-de-cientifica', 'Un glóbulo rojo mide **0.0000075 metros**. Corre el punto hasta la forma científica.',
          { v: { s: '00000075', i0: 0, i: 0 }, hasta: c => c.ok, sol: { i: 6 }, predice: { q: '¿Cómo se escribe?', ops: ['75 × 10⁻⁷', '7.5 × 10⁻⁶', '7.5 × 10⁶'], bien: 1, porque: 'Seis saltos, y negativo porque es pequeño. 75 tiene dos cifras.' } }, 'Seis saltos hasta pasar el 7: el exponente es −6.')),
        simMira('nr-de-torre', 'Para comparar, mira primero **el exponente**: son los pisos de ×10.', { m0: '9.5', e0: 4, m: '1.2', e: 0 }, [
          ['9.5 con cuatro pisos.', {}, '$9.5 \\times 10^{4}$'],
          ['1.2 parece poca cosa… pero tiene seis pisos.', { e: 6 }, '$1.2 \\times 10^{6}$'],
          ['Gana el de más pisos: un millón doscientos mil contra noventa y cinco mil.', {}, '$1.2 \\times 10^{6} > 9.5 \\times 10^{4}$'],
          ['Con los mismos pisos, decide el número de abajo.', { e: 4 }, '$1.2 \\times 10^{4} < 9.5 \\times 10^{4}$'],
        ], 'Compara primero el **exponente**.'),
        simHaz('nr-de-torre', 'La Tierra mide de ancho $1.3 \\times 10^{4}$ km. Júpiter, unos **140 000 km**: sube sus pisos.',
          { v: { m0: '1.3', e0: 4, m: '1.4', e: 0 }, hasta: (c, v) => v.e === 5, sol: { e: 5 }, predice: { q: '¿Qué exponente lleva Júpiter?', ops: ['4', '6', '5'], bien: 2, porque: 'De 1.4 a ciento cuarenta mil, el punto corre 5 lugares.' } }, 'Un piso más: Júpiter es unas **once veces** más ancho que la Tierra.')],
    ],
    aparece: simMira('nr-de-v4', 'Prueba en una **calculadora**: 1 ÷ 3.', {}, [
      ['La pantalla se llena de 3 y se corta. El número de verdad sigue sin fin.', {}, '$\\tfrac{1}{3} = 0.\\overline{3}$'],
      ['En la cocina, un cuarto de litro es 0.25 litros.', { s: 1 }, '$\\tfrac{1}{4} = 0.25$'],
      ['En astronomía, casi todo se escribe con potencias de diez.', { s: 2 }, '$1.5 \\times 10^{8}\\ \\text{km}$'],
      ['Y si una calculadora muestra 1.5E8, te está diciendo eso mismo.', { s: 3 }, '$1.5 \\times 10^{8}$'],
    ], 'Fracción, decimal o potencia de diez: elige la que se **lea mejor**.'),
    error: simHaz('nr-de-cientifica', 'Error común: escribir 0.0005 como $5 \\times 10^{-3}$, «porque tiene tres ceros». Corre el **punto** y cuenta los saltos.',
      { v: { s: '00005', i0: 0, i: 0 }, hasta: c => c.ok, sol: { i: 4 }, predice: { q: '¿Cuál es el exponente?', ops: ['−3', '−4', '4'], bien: 1, porque: 'Tres saltos sobre los ceros y uno más para pasar el 5.' } }, 'Se cuentan los **saltos** del punto, no los ceros.'),
    problema: simHaz('nr-de-cientifica', 'La Luna está a unos **384 000 km**. Una nave necesita ese número en notación científica: corre el punto.',
      { v: { s: '384000', i0: 5, i: 5 }, hasta: c => c.ok, sol: { i: 0 }, predice: { q: '¿Cómo queda?', ops: ['3.84 × 10⁵', '38.4 × 10⁴', '3.84 × 10³'], bien: 0, porque: 'Una sola cifra antes del punto, y cinco saltos.' } }, '38.4 × 10⁴ vale lo mismo, pero no es la forma científica.'),
    final: simMira('nr-de-eames', 'Vuelve al picnic. Ahora puedes escribir **todos** sus tamaños.', { i: 3 }, [
      ['La manta: 1 metro.', {}, '$10^{0}$'],
      ['La Tierra mide poco más de diez millones de metros.', { i: 5 }, '$10^{7}$'],
      ['El viaje hacia afuera termina mucho más allá de las galaxias vecinas.', { i: 6 }, '$10^{24}$'],
      ['Y hacia adentro, en un protón, dentro de un átomo de esa mano.', { i: 0 }, '$10^{-16}$'],
      ['Cuarenta saltos de diez, en unos nueve minutos. La llamaron «Potencias de diez».', { i: 3 }],
    ], 'Todo lo que conocemos cabe en unos **cuarenta saltos** de diez.'),
    cierre: 'Cambia un número de vestido sin cambiar cuánto vale: fracción, decimal o potencia de diez.',
  });
}
;
//#archivo js/explora-ari-medidas.js
// Aritmética · mundo «Magnitudes y Medidas» contado con historias (spec 2026-12-27-aritmetica-narrada): el viaje que midió la Tierra
// para inventar el metro, el mar de Aral que se secó y los trineos que llevaron la medicina a Nome. Cada lección va con xpNarra
// (js/explora-molde.js): se explica dentro de la historia, se predice y se mueve la figura, y los ejercicios quedan intercalados.
// Los modelos se llaman `nr-md-…`. Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const tinta = (x, y, s, cls = '') => `<text class="xt tinta ${cls}" x="${R(x * 10) / 10}" y="${R(y * 10) / 10}" style="text-anchor:middle">${s}</text>`;
  const red = (x, d = 3) => Math.round(x * 10 ** d) / 10 ** d;
  const mil = (x, sep = ' ') => { const [a, b] = String(red(x, 5)).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, sep) + (b ? '.' + b : ''); };   // 5 200
  const tx = x => mil(x, '\\,');                                                    // lo mismo, dentro de una fórmula
  const poli = (ps, cls) => H.p(`M${ps.map(q => q.map(k => R(k * 10) / 10).join(' ')).join(' L')} Z`, cls);
  const fase = x => c01(2.2 * x - 1.2);                                              // lo que sale se va antes de que entre lo nuevo

  // ============================================================================================= 1 · el viaje para inventar el metro
  const FRANCIA = [[170, 21], [176, 20], [200, 36], [232, 56], [222, 76], [214, 92], [222, 112], [227, 130], [207, 136], [190, 133], [181, 145], [158, 139], [135, 133], [140, 114], [138, 94], [124, 78], [101, 62], [104, 54], [126, 56], [134, 40], [151, 44]];
  const ESPANA = [[135, 133], [158, 139], [181, 145], [185, 152], [173, 165], [152, 174], [146, 184], [68, 184], [68, 128], [96, 126]];
  const MERID = y => 175 + 2 * Math.sin((y - 20) / 46);                               // el meridiano, de Dunkerque (20) a Barcelona (165)
  // Triángulos de torre en torre, entre dos alturas del mapa.
  const cadena = (y0, y1, cls) => { const n = Math.max(1, R(Math.abs(y1 - y0) / 12)); let d = ''; for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; d += `${i ? 'L' : 'M'}${R((175 + (i % 2 ? 9 : -9)) * 10) / 10} ${R(y * 10) / 10} `; } return H.p(d, cls); };
  const tierra = (x, y, q) => nom(H.planeta(x, y, q, 'agua'), 'tierra') + H.g(x, y, q / 72, H.p('M-24 -60 Q-4 -68 16 -60 Q26 -48 12 -44 Q18 -34 4 -30 Q-10 -28 -16 -40 Q-30 -46 -24 -60 Z', 'hoja') + H.p('M-22 -20 Q4 -30 26 -18 Q40 0 26 18 Q20 42 8 52 Q-4 36 -6 16 Q-26 12 -22 -20 Z', 'hoja') + H.p('M50 -30 Q62 -26 66 -10 Q56 -4 48 -14 Z M-66 -6 Q-52 -10 -48 4 Q-54 22 -62 18 Z', 'hoja2'), 0, 'continentes');
  // me: el mercado; va: se comparan las varas; gl: la Tierra; ar: el arco del polo al ecuador; ma: el mapa; vi: cuánto avanzan;
  // tr: los triángulos; di: el arco partido; ba: la barra; ju: Méchain a solas; lu: la luz.
  M['nr-md-viaje'] = {
    ...quieta, alto: 184, v: { me: 1, va: 0, gl: 0, ar: 0, ma: 0, vi: 0, tr: 0, q: 0, di: 0, ba: 0, ju: 0, lu: 0 },
    dib(v) {
      let s = H.noche(184);
      s += H.f(fase(v.me), H.suelo(140, 184) + nom(H.casa(46, 142, 1.05, 'barro'), 'casa1') + nom(H.casa(296, 142, 1.05, 'piedra'), 'casa2')
        + nom(H.persona(112, 172, 1.2, { tela: 3, pelo: 'gorro', mano: [22, -46] }), 'vende1') + nom(H.persona(222, 172, 1.2, { tela: 1, piel: 2, pelo: 'largo', mano: [-22, -46] }), 'vende2')
        + H.r(135 - 8 * v.va, 68, 6, 100, 'oro', 2) + H.r(193 + 8 * v.va, 92, 6, 76, 'azul', 2) + H.t(98, 38, '«1 vara»', 'ho') + H.t(238, 38, '«1 vara»', 'ha')
        + H.f(v.va, H.l(127, 68, 214, 68, 'lir pun') + H.l(204, 70, 204, 90, 'lir fino'), 'dif'), 'mercado');
      s += H.f(fase(v.gl), tierra(170, 94, 72) + H.f(v.ar, H.p('M170 22 A72 72 0 0 1 242 94', 'lio grueso') + H.c(170, 22, 5, 'oro') + H.c(242, 94, 5, 'oro') + H.t(158, 18, 'polo', 's ho', 'end') + H.t(250, 98, 'ecuador', 's ho', 'start'), 'arco')
        + H.f(v.di, lista(9, i => { const a = (i + 1) * Math.PI / 20; return H.l(170 + 64 * Math.sin(a), 94 - 64 * Math.cos(a), 170 + 82 * Math.sin(a), 94 - 82 * Math.cos(a), 'lib fino'); }).join('') + H.t(330, 28, '10 000 000', 'b ho', 'end') + H.t(330, 46, 'de partes', 's hm', 'end'), 'partes'), 'globo');
      s += H.f(fase(v.ma), H.r(68, 0, 204, 184, 'agua2') + poli(ESPANA, 'piedra') + poli(FRANCIA, 'hoja2') + H.f(v.tr, cadena(20, 20 + 100 * v.vi, 'lil fino') + cadena(165, 165 - 45 * v.vi, 'lil fino'), 'red')
        + H.p(`M${MERID(20)} 20 L${MERID(92)} 92 L${MERID(165)} 165`, 'lio pun') + H.c(175, 20, 4, 'oro') + H.c(175, 165, 4, 'oro') + H.t(186, 18, 'Dunkerque', 's', 'start') + H.t(186, 172, 'Barcelona', 's', 'start')
        + H.c(175, 20 + 100 * v.vi, 6, 'azul') + H.c(175, 165 - 45 * v.vi, 6, 'rojo') + H.f(1 - v.ju, nom(H.persona(32, 160, 1.05, { tela: 1, pelo: 'corto', mano: [18, -44] }), 'delambre') + H.t(34, 178, 'Delambre', 's ha'), 'uno') + nom(H.persona(308, 160, 1.05, { tela: 3, pelo: 'largo', mano: [-16, -44 + 24 * v.ju] }), 'mechain') + H.t(304, 178, 'Méchain', 's hr')
        + H.f(v.ju, H.r(270, 58, 60, 30, 'papel', 3) + tinta(300, 78, '¿?', ''), 'dato'), 'mapa');
      s += H.f(fase(v.ba), H.suelo(150, 184, 'tierra2') + H.r(20, 92, 300, 20, 'gris', 3) + H.r(20, 92, 300, 6, 'brillo', 3) + H.r(20, 107, 300, 5, 'velo', 2) + H.r(44, 112, 20, 38, 'barro2') + H.r(276, 112, 20, 38, 'barro2') + H.t(170, 76, 'un metro', 'b ho') + H.f(v.lu, H.l(20, 40, 320, 40, 'lil') + H.p('M320 40 L306 32 V48 Z', 'lima') + H.t(170, 28, 'la luz', 's hl'), 'luz'), 'barra');
      return s + H.f(v.q, H.t(76, 24, '¿cuánto mide', 's ho', 'start') + H.t(76, 40, 'la Tierra?', 's ho', 'start'), 'duda');
    },
  };
  // El arco, acostado: Delambre ya midió 743 km; Méchain sube desde Barcelona (s km).
  const AX = k => 20 + k * 300 / 1076;
  M['nr-md-arco'] = {
    alto: 160, v: { s: 37 },
    mandos: { s: { et: 'Kilómetros de Méchain', min: 0, max: 370, paso: 37, cara: 'h', en: v => [AX(1076 - v.s), 84], de: x => 1076 - (x - 20) * 1076 / 300 } },
    calc: v => ({ t: 743 + v.s }),
    dib(v) {
      const z = (a, b, n, cls) => { let d = ''; for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${R((a + (b - a) * i / n) * 10) / 10} ${i % 2 ? 70 : 98} `; return H.p(d, cls); };
      return H.noche(160) + H.r(0, 46, 340, 76, 'monte') + H.p('M286 46 Q292 84 284 122 H340 V46 Z', 'piedra2') + H.l(20, 84, 320, 84, 'li pun') + z(20, AX(743), 18, 'lia fino') + H.l(20, 84, AX(743), 84, 'lia') + z(320, AX(1076 - v.s), Math.max(1, R(v.s / 37)), 'lir fino') + H.l(AX(1076 - v.s), 84, 320, 84, 'lir')
        + H.c(20, 84, 6, 'oro') + H.c(320, 84, 6, 'oro') + H.c(AX(743), 84, 6, 'azul') + H.t(12, 38, 'Dunkerque', 's hm', 'start') + H.t(328, 38, 'Barcelona', 's hm', 'end') + H.t(AX(743), 38, 'Rodez', 's hm') + H.t(AX(371), 144, '743 km', 'b ha') + H.t(300, 144, `${R(v.s)} km`, 'b hr');
    },
    lee: (v, c) => `$743 + ${v.s} = ${tx(c.t)}\\ \\text{km}$`,
    dice: (v, c) => (c.t < 1076 ? `Entre los dos llevan ${mil(c.t)} km. Todavía queda un tramo sin medir.` : c.t === 1076 ? 'Los dos tramos se unen en Rodez: 1 076 km medidos.' : `Eso da ${mil(c.t)} km: Méchain ya está pisando lo de Delambre.`),
  };
  // Una tela medida a cuartas. n: cuántas caben; k: cuántas van puestas; un: 1 = con la barra de todos.
  M['nr-md-cuartas'] = {
    ...quieta, alto: 170, v: { n: 10, k: 0, w: 0, un: 0 },
    dib(v) {
      const n = Math.max(1, R(v.n)), w = 280 / n;
      return H.noche(170) + H.r(30, 92, 280, 36, 'tela2', 3) + H.r(30, 116, 280, 12, 'velo', 3) + lista(13, i => H.l(41 + i * 21.5, 98, 41 + i * 21.5, 122, 'lin fino')).join('') + H.r(18, 128, 304, 8, 'barro2', 3) + H.r(30, 136, 8, 30, 'barro2') + H.r(302, 136, 8, 30, 'barro2')
        + H.f(1 - v.un, lista(n, i => H.f(c01(v.k - i), H.p(`M${R(30 + i * w + 3)} 88 Q${R(30 + (i + 0.5) * w)} ${R(88 - w * 1.15)} ${R(30 + (i + 1) * w - 3)} 88`, v.w > 0.5 ? 'lia' : 'lio') + H.t(30 + (i + 0.5) * w, 86, i + 1, `s ${v.w > 0.5 ? 'ha' : 'ho'}`), `cuarta${i}`)).join(''), 'manos')
        + H.f(v.un, lista(2, i => H.r(31 + i * 140, 66, 138, 16, 'gris', 2) + H.r(31 + i * 140, 66, 138, 5, 'brillo', 2) + H.t(100 + i * 140, 58, `${i + 1} m`, 's hl')).join(''), 'metros')
        + H.t(170, 30, v.un > 0.5 ? 'la misma barra para todos' : v.k < 0.5 ? 'una tela' : `${R(v.k)} cuartas`, v.un > 0.5 ? 'hl' : v.w > 0.5 ? 'b ha' : 'b ho');
    },
  };
  // Una regla y lo que se mide: una pluma de a hasta b; con j, dos tiras pegadas (de 0 a j y de j a b).
  const RX = c => 26 + c * 24;
  M['nr-md-regla'] = {
    alto: 158, v: { a: 3, b: 5, j: 0 },
    mandos: { b: { et: 'Dónde termina', min: 1, max: 12, paso: 0.5, cara: 'h', en: v => [RX(v.b), 30], de: x => (x - 26) / 24, limita: v => v.b > Math.max(v.a, v.j) } },
    calc: v => ({ l: red(v.b - v.a, 1) }),
    dib(v) {
      const a = RX(v.a), b = RX(v.b), j = RX(v.j);
      return H.noche(158) + (v.j ? H.r(a, 54, j - a, 26, 'oro', 3) + H.r(j, 54, b - j, 26, 'azul', 3) + H.r(a, 72, b - a, 8, 'velo', 3) + tinta((a + j) / 2, 72, `${v.j} cm`, 's')
        : H.p(`M${a} 78 L${R(a + 7)} 72 Q${R(a + (b - a) * 0.4)} 46 ${b} 50 Q${R(a + (b - a) * 0.7)} 78 ${R(a + (b - a) * 0.3)} 77 L${R(a + 6)} 78 Z`, 'papel') + H.p(`M${a} 78 Q${R(a + (b - a) * 0.5)} 68 ${b} 50`, 'lin'))
        + H.l(a, 60, a, 92, 'lil pun') + H.l(b, 30, b, 92, 'lil pun') + H.p(v.j ? 'M16 92 H324 V132 H16 Z' : 'M78 92 H324 V132 H84 L76 122 L86 112 L74 102 Z', 'barro') + H.r(v.j ? 16 : 84, 126, v.j ? 308 : 240, 6, 'velo')
        + lista(121, i => (!v.j && i < 23 ? '' : H.l(26 + i * 2.4, 92, 26 + i * 2.4, i % 10 ? (i % 5 ? 97 : 101) : 105, 'lin fino'))).join('') + lista(13, i => (!v.j && i < 3 ? '' : tinta(RX(i), 121, i, 's'))).join('') + H.t(170, 150, 'centímetros', 's hm');
    },
    lee: (v, c) => (v.j ? `$${v.b}\\ \\text{cm}$` : `$${v.b} - ${v.a} = ${c.l}\\ \\text{cm}$`),
    dice: (v, c) => (v.j ? (v.b === 7.5 ? 'La tira azul mide 5 rayitas: 5 milímetros.' : `La tira azul mide ${R((v.b - v.j) * 10)} milímetros.`) : `De la marca ${v.a} a la marca ${v.b} hay ${c.l} cm.`),
  };
  // Del metro al litro y al kilogramo. dm: se aparta un decímetro; cu: el cubo; ag: el agua; kg: la balanza; tr: las tres preguntas.
  const cubo = (x, y, u, ag) => { const q = u * 0.36; return H.p(`M${x} ${y} L${x + q} ${y - q} H${x + u + q} V${y + u - q} L${x + u} ${y + u} H${x} Z`, 'velo2') + H.r(x + 2, y + u - (u - 4) * ag, u - 3, (u - 4) * ag, 'agua') + poli([[x + u, y + u], [x + u + q, y + u - q], [x + u + q, y + u - q - (u - 6) * ag], [x + u, y + u - (u - 4) * ag]], 'agua2') + (ag > 0.05 ? poli([[x + 1, y + u - (u - 4) * ag], [x + q, y + u - q - (u - 6) * ag], [x + u + q, y + u - q - (u - 6) * ag], [x + u, y + u - (u - 4) * ag]], 'azul') : '')
    + H.p(`M${x} ${y} H${x + u} V${y + u} H${x} Z M${x} ${y} L${x + q} ${y - q} H${x + u + q} V${y + u - q} L${x + u} ${y + u} M${x + u} ${y} L${x + u + q} ${y - q}`, 'li'); };
  M['nr-md-tres'] = {
    ...quieta, alto: 180, v: { ba: 1, dm: 0, cu: 0, ag: 0, kg: 0, t1: 0, t2: 0, t3: 0 },
    dib(v) {
      const ficha = (x, f, n, u, ico, k) => H.f(fase(f), H.r(x - 52, 18, 104, 144, 'monte', 10) + ico + H.t(x, 116, n, '') + H.t(x, 144, u, 'b ho'), k);
      return H.noche(180) + H.f(fase(v.ba), lista(10, i => H.r(21 + i * 30, 22, 28, 14, i ? 'gris' : v.dm > 0.5 ? 'oro' : 'gris', 2) + H.r(21 + i * 30, 22, 28, 4, 'brillo', 2)).join('') + H.f(v.dm, H.t(21, 54, '1 decímetro', 's ho', 'start'), 'dm') + H.t(319, 54, '1 metro', 's hm', 'end'), 'metro')
        + H.f(fase(v.cu), H.f(v.kg, H.r(96, 150, 118, 10, 'gris2', 3) + H.r(124, 160, 60, 12, 'gris', 3) + H.t(236, 168, '1 kilogramo', 'ho', 'start'), 'plato') + cubo(112, 86, 64, v.ag) + H.t(144, 166, v.kg > 0.05 ? '' : '1 dm', 's hm') + H.f(v.ag, H.t(214, 112, '1 litro', 'b ha', 'start'), 'litro'), 'cubo')
        + ficha(60, v.t1, 'longitud', 'metro', H.r(20, 56, 80, 14, 'barro', 2) + lista(9, i => H.l(28 + i * 8, 56, 28 + i * 8, i % 2 ? 61 : 65, 'lin')).join(''), 'f1')
        + ficha(170, v.t2, 'capacidad', 'litro', H.p('M152 38 H188 V84 Q188 92 180 92 H160 Q152 92 152 84 Z', 'vidrio') + H.p('M153 58 H187 V84 Q187 91 180 91 H160 Q153 91 153 84 Z', 'agua'), 'f2')
        + ficha(280, v.t3, 'masa', 'gramo', H.p('M262 92 L267 58 H293 L298 92 Z', 'gris') + H.c(280, 50, 8, 'gris') + H.c(280, 50, 4, 'monte') + H.p('M280 58 H293 L298 92 H282 Z', 'velo'), 'f3');
    },
  };
  // Vasos de 200 mL que se vacían en una jarra de un litro.
  M['nr-md-jarra'] = {
    alto: 176, v: { q: 200 },
    mandos: { q: { et: 'Mililitros en la jarra', min: 0, max: 1000, paso: 100, cara: 'v', en: v => [252, 156 - v.q * 0.122], de: (x, y) => (156 - y) / 0.122 } },
    calc: v => ({ n: v.q / 200 }),
    dib(v) {
      const y = 156 - v.q * 0.122;
      return H.noche(176) + H.r(10, 158, 320, 8, 'barro2', 3) + H.p('M206 24 H296 V148 Q296 158 286 158 H216 Q206 158 206 148 Z', 'monte') + H.p('M296 52 Q326 52 326 84 Q326 116 296 116', 'li') + H.r(208, y, 86, Math.max(0, 155 - y), 'agua', 4) + H.r(208, y, 86, Math.min(5, Math.max(0, 155 - y)), 'azul', 2)
        + H.p('M200 20 L206 28 V148 Q206 158 216 158 H286 Q296 158 296 148 V24', 'li') + H.l(206, 34, 230, 34, 'lio') + H.t(198, 38, '1 L', 'ho', 'end')
        + lista(6, i => { const x = 40 + (i % 3) * 48, b = i < 3 ? 86 : 156, f = c01(1 - (v.q / 200 - i)); return H.p(`M${x - 16} ${b - 44} H${x + 16} L${x + 12} ${b} H${x - 12} Z`, 'monte') + (f > 0.02 ? H.p(`M${x - 12 - 3 * f} ${b - 36 * f} H${x + 12 + 3 * f} L${x + 11} ${b - 1} H${x - 11} Z`, 'agua') : ''); }).join('') + H.t(88, 28, 'vasos de 200 mL', 's hm') + H.r(18, 88, 140, 5, 'barro2', 2);
    },
    lee: v => `$${tx(v.q)}\\ \\text{mL}$`,
    dice: (v, c) => (!v.q ? 'La jarra está vacía.' : c.n === 1 ? 'Va 1 vaso: 200 mL.' : Number.isInteger(c.n) ? `Van ${c.n} vasos: ${mil(v.q)} mL.` : 'Ese vaso va por la mitad: sigue sirviendo.'),
  };
  // El metro de platino, partido. n: en cuántas partes; mm: se acerca un centímetro; km: mil metros seguidos; x: hasta dónde se marca.
  M['nr-md-barra'] = {
    alto: 166, v: { n: 1, mm: 0, km: 0, x: 0, ot: 0, he: 0, et: 'un metro' },
    mandos: { x: { et: 'Hasta dónde', min: 0, max: 1, paso: 0.05, cara: 'h', en: v => [20 + 300 * v.x, 118], de: x => (x - 20) / 300 } },
    calc: v => ({ cm: R(v.x * 100) }),
    dib(v) {
      const n = v.n < 5 ? 1 : v.n < 60 ? 10 : 100;
      return H.noche(166) + H.f(fase(1 - v.km), H.r(20, 62, 300, 26, 'gris', 3) + (v.x ? H.r(20, 62, 300 * v.x, 26, 'oro', 3) : '') + H.r(20, 62, 300, 7, 'brillo', 3) + H.r(20, 82, 300, 6, 'velo', 3) + lista(n - 1, i => H.l(20 + 300 * (i + 1) / n, 62, 20 + 300 * (i + 1) / n, n === 100 && (i + 1) % 10 ? 74 : 88, 'lin')).join('')
        + H.t(170, 38, v.et, 'b ho') + (v.x ? H.l(20 + 300 * v.x, 54, 20 + 300 * v.x, 118, 'lil') : '') + H.t(20, 108, '0', 's hm') + H.t(320, 108, '1 m', 's hm')
        + H.f(v.mm, H.p('M170 88 L122 112 H218 L173 88 Z', 'faro') + H.r(122, 112, 96, 34, 'gris', 4) + lista(9, i => H.l(122 + 9.6 * (i + 1), 112, 122 + 9.6 * (i + 1), i === 4 ? 134 : 128, 'lig fino')).join('') + H.t(228, 134, '1 cm, de cerca', 's hm', 'start'), 'lupa'), 'barra')
        + H.f(fase(v.km) * fase(1 - v.ot), H.suelo(110, 166) + H.p('M150 110 H190 L300 166 H40 Z', 'gris2') + lista(4, i => H.p(`M${168 - i * 1.5} ${114 + i * 13} H${172 + i * 1.5} L${173 + i * 2} ${120 + i * 13} H${167 - i * 2} Z`, 'papel')).join('') + nom(H.arbol(54, 118, 0.6), 'a1') + nom(H.arbol(286, 118, 0.6), 'a2') + H.r(148, 62, 44, 24, 'hoja2', 4) + H.l(170, 86, 170, 110, 'li') + H.t(170, 79, '1 km', 's') + H.t(170, 38, 'mil metros seguidos', 'b ho'), 'camino')
        + H.f(fase(v.ot) * fase(1 - v.he), H.r(28, 60, 130, 62, 'monte', 8) + H.r(182, 60, 130, 62, 'monte', 8) + H.t(93, 86, '1 kg', 'b ho') + H.t(93, 108, '1 000 g', '') + H.t(247, 86, '1 L', 'b ha') + H.t(247, 108, '1 000 mL', '') + H.t(170, 38, 'los mismos nombres', 'b ho'), 'otros')
        + H.f(fase(v.he), H.p('M50 62 H118 Q130 97 118 132 H50 Q38 97 50 62 Z', 'barro') + H.l(45, 78, 123, 78, 'li') + H.l(45, 116, 123, 116, 'li') + H.t(165, 104, '=', 'b') + H.p(lista(100, i => `M${206 + (i % 10) * 10} ${50 + (i / 10 | 0) * 9} h8 v7 h-8 Z`).join(' '), 'azul') + H.t(255, 158, '100 L', 'b ha') + H.t(84, 158, '1 hL', 'b ho') + H.t(170, 30, '«hecto» es cien', 'b ho'), 'hecto');
    },
    lee: (v, c) => `$${red(v.x, 2)}\\ \\text{m} = ${c.cm}\\ \\text{cm} = ${tx(c.cm * 10)}\\ \\text{mm}$`,
    dice: (v, c) => (c.cm % 10 ? `${c.cm} centímetros: vas entre dos décimas de metro.` : c.cm === 10 ? '1 décima de metro: son 10 centímetros.' : c.cm ? `${c.cm / 10} décimas de metro: cada una tiene 10 centímetros.` : 'Arrastra: cada raya larga es una décima de metro.'),
  };
  // La escalera de unidades: m metros, escritos en el escalón k.
  const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], EY = k => 70 + k * 14;
  M['nr-md-escalera'] = {
    alto: 184, v: { k: 3, m: 3.6, nm: 0 },
    mandos: { k: { et: 'En qué escalón', min: 0, max: 6, paso: 1, cara: 'xy', en: v => [29 + 47 * v.k, EY(v.k) - 14], de: x => (x - 29) / 47 } },
    calc: v => ({ q: red(v.m * 10 ** (R(v.k) - 3), 5) }),
    dib(v, K, c) {
      const k = R(v.k), NO = ['kilo', 'hecto', 'deca', 'unidad', 'deci', 'centi', 'mili'];
      return H.noche(184) + UN.map((u, i) => H.r(6 + i * 47, EY(i), 46, 176 - EY(i), i === k ? 'oro' : 'piedra', 3) + H.r(6 + i * 47, EY(i), 46, 5, 'gris', 3) + (i === k ? tinta(29 + i * 47, EY(i) + 21, u, '') : H.t(29 + i * 47, EY(i) + 21, u, ''))).join('')
        + H.f(v.nm, UN.map((u, i) => H.t(29 + i * 47, EY(i) - 8, NO[i], 's hm')).join(''), 'nombres') + H.f(1 - v.nm, H.c(29 + 47 * v.k, EY(v.k) - 14, 13, 'azul') + H.t(326, 28, `${mil(c.q)} ${UN[k]}`, 'b ho', 'end'), 'bola') + H.t(326, 50, 'baja: × 10', 's ha', 'end') + H.t(14, 28, 'sube: ÷ 10', 's hl', 'start');
    },
    lee: (v, c) => `$${tx(c.q)}\\ \\text{${UN[R(v.k)]}}$`,
    dice: v => `La misma altura, contada en ${['kilómetros', 'hectómetros', 'decámetros', 'metros', 'decímetros', 'centímetros', 'milímetros'][R(v.k)]}.`,
  };
  // Una cuerda de 1.5 m que se corta en trozos de 25 cm. cm: se escribe en centímetros; c: cortes; su: se le añade un trozo.
  M['nr-md-cuerda'] = {
    ...quieta, alto: 160, v: { cm: 0, c: 0, su: 0 },
    dib(v) {
      const X = i => 24 + i * 40;
      const soga = (x, w, cls, k) => H.f(1, H.r(x, 66, w, 14, cls, 6) + lista(Math.floor(w / 9), i => H.l(x + 4 + i * 9, 78, x + 9 + i * 9, 68, 'lin fino')).join(''), k);
      return H.noche(160) + lista(6, i => soga(X(i) + (v.c > i ? 2 : 0), 40 - (v.c > i ? 4 : 0), v.c > i + 0.5 ? 'oro' : 'barro', `soga${i}`)).join('') + H.f(v.su, soga(266, 38, 'azul', 'mas') + H.t(285, 104, '25 cm', 's ha'), 'extra')
        + H.l(24, 48, 264, 48, 'li') + H.l(24, 42, 24, 54, 'li') + H.l(264, 42, 264, 54, 'li') + H.t(144, 34, v.cm > 0.5 ? '150 cm' : '1.5 m', `b ${v.cm > 0.5 ? 'hl' : 'ho'}`)
        + lista(6, i => H.f(c01(v.c - i), H.t(X(i) + 20, 104, i + 1, 'ho'), `n${i}`)).join('') + H.f(1 - c01(v.c), H.r(24, 116, 40, 12, 'azul', 5) + H.t(74, 127, 'un trozo: 25 cm', 's ha', 'start'), 'trozo') + H.f(v.c > 5 ? 1 - v.su : 0, H.t(144, 136, '6 trozos', 'b ho'), 'seis') + H.f(v.su > 0.995 ? 1 : 0, H.t(170, 140, '175 cm', 'b hl'), 'total');
    },
  };
  // Una romana: el brazo largo tiene la escala en gramos y el pilón se corre hasta que queda derecho.
  const PX = q => 92 + q * 0.15, ROM = 1250, INC = q => 0.13 * Math.max(-1, Math.min(1, (q - ROM) / 700));
  M['nr-md-romana'] = {
    alto: 180, v: { q: 300 },
    mandos: { q: { et: 'Gramos en la escala', min: 0, max: 1500, paso: 50, cara: 'h', en: v => [PX(v.q), 90 + (PX(v.q) - 72) * INC(v.q)], de: x => (x - 92) / 0.15 } },
    calc: v => ({ d: v.q - ROM }),
    dib(v) {
      const t = INC(v.q), Y = x => 62 + (x - 72) * t, yb = Y(40);
      return H.noche(180) + H.r(66, 0, 12, 40, 'tronco', 2) + H.l(72, 40, 72, 58, 'lio') + H.p(`M26 ${R(Y(26) * 10) / 10 - 4} L326 ${R(Y(326) * 10) / 10 - 3} V${R(Y(326) * 10) / 10 + 3} L26 ${R(Y(26) * 10) / 10 + 4} Z`, 'gris') + H.c(72, 62, 5, 'oro')
        + lista(16, i => { const x = PX(i * 100); return H.l(x, Y(x) - (i % 5 ? 7 : 11), x, Y(x) - 2, 'lib fino') + (i % 5 ? '' : H.t(x, Y(x) - 16, i ? mil(i * 100) : '0', 's hm')); }).join('')
        + H.l(40, yb, 40, yb + 26, 'li') + H.p(`M10 ${R(yb + 26)} H70 L62 ${R(yb + 32)} H18 Z`, 'gris2') + H.p(`M18 ${R(yb + 26)} Q12 ${R(yb + 2)} 26 ${R(yb + 4)} Q40 ${R(yb + 4)} 38 ${R(yb + 26)} Z`, 'barro') + H.p(`M42 ${R(yb + 26)} Q40 ${R(yb + 12)} 50 ${R(yb + 11)} Q62 ${R(yb + 12)} 60 ${R(yb + 26)} Z`, 'papel')
        + H.t(12, 136, 'harina: 0.8 kg', 's ho', 'start') + H.t(12, 156, 'sal: 450 g', 's', 'start') + H.l(PX(v.q), Y(PX(v.q)), PX(v.q), Y(PX(v.q)) + 28, 'lil') + H.t(326, 156, `${mil(v.q)} g`, 'b hl', 'end');
    },
    lee: v => `$${tx(v.q)}\\ \\text{g} = ${red(v.q / 1000)}\\ \\text{kg}$`,
    dice: (v, c) => (c.d < 0 ? 'Pesan más las bolsas: el brazo largo se levanta. Aleja el pilón.' : c.d > 0 ? 'El pilón quedó muy lejos: el brazo largo se cae. Acércalo.' : 'Quedó derecho: la escala dice el total.'),
  };
  // La vuelta a la Tierra por los polos: k pedazos de 5 000 km.
  M['nr-md-mundo'] = {
    alto: 178, v: { k: 2 },
    mandos: { k: { et: 'Cuánto se camina', min: 0, max: 8, paso: 1, cara: 'h', en: v => [184 + v.k * 17, 108], de: x => (x - 184) / 17 } },
    calc: v => ({ km: v.k * 5000 }),
    dib(v, K, c) {
      const a = Math.min(359.5, v.k * 45) * Math.PI / 180, q = 62;
      return H.noche(178) + tierra(92, 90, q) + (v.k > 0.02 ? H.p(`M92 28 A${q} ${q} 0 ${v.k > 4 ? 1 : 0} 1 ${R((92 + q * Math.sin(a)) * 10) / 10} ${R((90 - q * Math.cos(a)) * 10) / 10}`, 'lio grueso') : '') + H.c(92, 28, 5, 'oro') + H.c(92 + q * Math.sin(a), 90 - q * Math.cos(a), 6, 'rojo') + H.t(92, 16, 'polo', 's ho') + H.t(172, 60, 'ecuador', 's hm', 'start') + H.l(154, 90, 168, 66, 'li fino')
        + H.l(184, 108, 320, 108, 'li') + lista(9, i => H.l(184 + i * 17, i % 2 ? 104 : 101, 184 + i * 17, i % 2 ? 112 : 115, 'li')).join('') + H.l(184, 108, 184 + v.k * 17, 108, 'lio') + H.t(252, 150, `${mil(R(c.km / 100) * 100)} km`, 'b ho');
    },
    lee: (v, c) => `$${tx(c.km * 1000)}\\ \\text{m} = ${tx(c.km)}\\ \\text{km}$`,
    dice: v => (v.k < 2 ? 'Todavía no llegas al ecuador.' : { 2: 'Llegaste al ecuador: va un cuarto de vuelta.', 4: 'Llegaste al otro polo: va media vuelta.', 6: 'Otra vez en el ecuador: van tres cuartos de vuelta.', 8: 'De regreso al polo: la vuelta está completa.' }[v.k] || 'Vas entre el ecuador y un polo.'),
  };
  M['nr-md-v1'] = hisVueltas([
    () => H.g(150, 88, 1.5, H.p('M-6 -4 Q-30 -34 -44 -26 Q-34 -8 -10 6 Z', 'verde') + H.p('M4 -8 Q-2 -40 14 -46 Q22 -26 14 -4 Z', 'hoja2') + H.p('M-34 26 Q-18 4 6 -8 Q20 -16 26 -6 Q26 8 8 14 Q-12 20 -34 26 Z', 'verde') + H.p('M2 12 Q16 6 25 -4 Q26 8 8 14 Z', 'papel') + H.l(26, -6, 50, -12, 'lig fino') + H.c(18, -7, 2, 'negro'), 0, 'colibri') + H.p('M240 60 Q236 40 252 38 Q268 38 266 58 Q264 80 240 60 Z', 'rojo') + H.l(262, 74, 276, 176, 'liv') + H.t(170, 162, 'cerca de 2 gramos', 'ho'),
    () => H.r(0, 40, 340, 126, 'agua2') + H.g(160, 100, 1, H.p('M-130 -4 Q-110 -44 -30 -40 Q60 -36 108 -4 L136 -30 Q146 -20 134 -2 Q146 10 138 20 L106 8 Q50 36 -50 34 Q-120 32 -130 -4 Z', 'azul') + H.p('M-128 4 Q-80 16 -20 14 Q-40 34 -60 34 Q-118 30 -128 4 Z', 'papel') + H.p('M-20 22 Q-10 54 16 60 Q14 34 4 22 Z', 'agua') + H.c(-84, -4, 3.4, 'negro'), 0, 'ballena') + H.t(170, 26, 'más de 100 toneladas', 'ho') + H.t(170, 160, '1 tonelada = 1 000 kg', 's'),
    () => H.g(150, 88, 1, H.r(-70, -20, 130, 40, 'vidrio', 5) + H.r(-68, -18, 74, 36, 'agua', 4) + H.r(6, -18, 8, 36, 'gris2') + H.r(14, -4, 76, 8, 'gris') + H.r(88, -18, 8, 36, 'gris') + H.p('M-70 -7 L-82 -4 H-122 V-2 H-82 L-70 7 Z', 'gris') + lista(11, i => H.l(-62 + i * 12, -20, -62 + i * 12, i % 5 ? -12 : -6, 'lin')).join(''), 0, 'jeringa') + H.t(170, 142, 'la dosis, en mililitros', 'ho'),
    () => nom(H.planeta(270, 120, 54, 'fuego'), 'marte') + H.g(120, 74, 1, H.r(-14, -14, 28, 28, 'oro', 3) + H.r(-64, -9, 44, 18, 'azul', 2) + H.r(20, -9, 44, 18, 'azul', 2) + H.l(-20, 0, -14, 0, 'li') + H.l(14, 0, 20, 0, 'li') + lista(3, i => H.l(-53 + i * 11, -9, -53 + i * 11, 9, 'lin') + H.l(31 + i * 11, -9, 31 + i * 11, 9, 'lin')).join('') + H.e(0, -21, 11, 5, 'papel'), 14, 'sonda') + H.p('M146 88 Q196 104 220 104', 'lir pun') + H.t(58, 152, 'libras', 'hr') + H.t(100, 152, '≠', '') + H.t(156, 152, 'newtons', 'ha'),
  ]);

  xpNarra('ari-medidas-1', {
    historia: simMira('nr-md-viaje', 'Esta es la historia de dos astrónomos que salieron a medir **la Tierra**.', {}, [
      ['Francia, 1792. Cada región tiene sus propias medidas, aunque se llamen igual.', {}],
      ['La vara de un pueblo no es la del otro. ¿Con cuál se mide la tela?', { va: 1 }],
      ['La Academia propone una medida que no sea de nadie: sacarla del tamaño de la Tierra.', { me: 0, gl: 1, ar: 1 }],
      ['Delambre y Méchain medirán un pedazo, de Dunkerque a Barcelona. Cada uno sale por una punta.', { gl: 0, ma: 1, vi: 0.12 }],
      ['El viaje dura más de seis años, en plena Revolución. ¿Qué puede salir de ahí?', { vi: 0.6, tr: 1, q: 1 }],
    ], 'Para entenderse, todo el mundo necesita medir con la **misma unidad**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-md-arco', 'El arco completo mide **1\u00a0076 km** y Delambre ya midió 743. Arrastra a **Méchain** hasta que se encuentren.',
      { hasta: (c, v) => v.s === 333, sol: { s: 333 }, predice: { q: '¿Cuántos kilómetros le tocan a Méchain?', ops: ['343', '333', '1\u00a0819'], bien: 1, porque: 'Lo que falta es una resta: 1\u00a0076 − 743 = 333.' } }, 'Dos medidas en la **misma unidad** se suman y se restan como cualquier número.')),
    ideas: [
      ['Medir es comparar', ['regla-mide'],
        simMira('nr-md-cuartas', 'Una tela sobre la mesa. ¿Cuánto **mide**?', {}, [
          ['Alguien la mide con la mano abierta. Le caben diez cuartas.', { k: 10 }],
          ['Eso es medir: escoger una unidad y contar cuántas veces cabe.', {}],
          ['Otra persona, de mano más grande, cuenta nueve. La tela es la misma.', { n: 9, k: 9, w: 1 }],
          ['Por eso toda medida lleva dos cosas: el número y la unidad.', {}, '$9\\ \\text{cuartas}$'],
          ['Con una sola barra para todos, el metro, la respuesta ya no cambia.', { un: 1 }, '$2\\ \\text{metros}$'],
        ], '**Medir**: contar cuántas veces cabe una unidad. Siempre **número y unidad**.'),
        simHaz('nr-md-regla', 'La regla está rota y la pluma empieza en la marca **3**. Arrastra la punta hasta que la pluma mida **6.5 cm**.',
          { hasta: c => c.l === 6.5, sol: { b: 9.5 }, predice: { q: '¿En qué marca queda la punta?', ops: ['6.5', '3.5', '9.5'], bien: 2, porque: 'No arranca en 0: a los 6.5 cm hay que sumarles los 3 del principio.' } }, 'Largo: marca **final** menos marca **inicial**. Cada rayita pequeña es un milímetro.')],
      ['Metro, gramo y litro', ['md-que-unidad'],
        simMira('nr-md-tres', 'Con el metro listo, lo demás **salió de él**.', {}, [
          ['Parte el metro en diez pedazos iguales. Uno solo es un decímetro.', { dm: 1 }],
          ['Arma un cubo con ese lado. Lo que cabe adentro es un litro.', { cu: 1, ag: 1 }],
          ['¿Y cuánta materia es esa agua? Un kilogramo: mil gramos.', { kg: 1 }, '$1\\ \\text{kg} = 1\\,000\\ \\text{g}$'],
          ['Son tres preguntas: cuán largo es, cuánto le cabe…', { ba: 0, cu: 0, t1: 1, t2: 1 }],
          ['…y cuánta materia tiene. Un clip tiene cerca de un gramo.', { t3: 1 }],
        ], '**Longitud**, **capacidad** y **masa**. A la masa, en la calle, le dicen «peso».'),
        simHaz('nr-md-jarra', 'Un litro son **1\u00a0000 mililitros**. Sirve vasos de 200 mL: arrastra el nivel hasta la raya de 1 L.',
          { hasta: (c, v) => v.q === 1000, sol: { q: 1000 }, predice: { q: '¿Cuántos vasos caben en la jarra?', ops: ['5', '2', '20'], bien: 0, porque: 'Cinco vasos de 200 son 1\u00a0000: un litro justo.' } }, '**1 L = 1\u00a0000 mL**. Una cucharadita tiene cerca de 5 mL.'),
        xpHaz('casillas', 'Estas tres cosas miden **200**. ¿Pero doscientos qué? Ponle a cada una su medida.',
          { filas: [{ tex: '$\\text{una manzana}$', r: '200 g' }, { tex: '$\\text{una torre alta}$', r: '200 m' }, { tex: '$\\text{una tina llena}$', r: '200 L' }], fichas: ['200 g', '200 m', '200 L', '200 kg', '200 mL'], pista: 'Primero la pregunta: ¿cuán larga, cuánta materia o cuánto le cabe?' }, 'El número solo no dice nada: la **unidad** lo cambia todo.')],
      ['Los prefijos', ['convierte-unidades'],
        simMira('nr-md-barra', 'El metro de **platino** quedó listo en 1799. Para medir cosas pequeñas, se parte.', {}, [
          ['En diez partes: decímetros. «Deci» es una décima.', { n: 10, et: '10 decímetros' }, '$1\\ \\text{m} = 10\\ \\text{dm}$'],
          ['En cien partes: centímetros, como los de tu regla.', { n: 100, et: '100 centímetros' }, '$1\\ \\text{m} = 100\\ \\text{cm}$'],
          ['Y cada centímetro, en diez. Salen mil milímetros.', { mm: 1, et: '1\u00a0000 milímetros' }, '$1\\ \\text{m} = 1\\,000\\ \\text{mm}$'],
          ['Hacia arriba está «kilo», que es mil: mil metros son un kilómetro.', { mm: 0, km: 1 }, '$1\\ \\text{km} = 1\\,000\\ \\text{m}$'],
          ['Los mismos prefijos sirven para gramos y litros.', { ot: 1 }],
          ['Y «hecto» es cien: un hectolitro son cien litros.', { he: 1 }, '$1\\ \\text{hL} = 100\\ \\text{L}$'],
        ], '**Deci**: décima parte. **Centi**: centésima. **Mili**: milésima. **Hecto**: cien. **Kilo**: mil.'),
        xpLazo('ari-decimales-1', simHaz('nr-md-barra', 'Un paso mide **0.6 m**. Arrastra la marca sobre la barra hasta esa medida.',
          { v: { n: 100, x: 0.1, et: 'un paso' }, hasta: c => c.cm === 60, sol: { x: 0.6 }, predice: { q: '¿Cuántos centímetros son?', ops: ['6 cm', '60 cm', '600 cm'], bien: 1, porque: 'Son 6 décimas de metro, y cada décima tiene 10 centímetros.' } }, 'Un **centímetro** es una centésima de metro; un **milímetro**, una milésima.'))],
      ['La escalera', ['md-tabla-punto'],
        simMira('nr-md-escalera', 'Entre kilo y mili hay **siete escalones**. Todos funcionan igual.', { nm: 1 }, [
          ['Hecto es cien y deca es diez. Cada escalón vale diez veces el de abajo.', {}],
          ['Una pared mide 3.6 metros. ¿Y en decímetros?', { nm: 0 }, '$3.6\\ \\text{m}$'],
          ['Bajas un escalón: la unidad se achica, entonces caben más. Por 10.', { k: 4 }, '$3.6 \\cdot 10 = 36\\ \\text{dm}$'],
          ['Bajas otro: el punto corre otro lugar.', { k: 5 }, '$3.6 \\cdot 100 = 360\\ \\text{cm}$'],
          ['Si subes, la unidad crece y caben menos. Divides entre 10 por escalón.', { k: 2 }, '$3.6 \\div 10 = 0.36\\ \\text{dam}$'],
        ], '**Bajar** multiplica; **subir** divide. Por 10 en cada escalón.'),
        xpLazo('ari-decimales-3', simHaz('nr-md-escalera', 'Medían desde lo alto de las torres. Una tiene **5\u00a0200 cm**: arrastra la bola hasta **los metros**.',
          { v: { k: 5, m: 52 }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántos metros son?', ops: ['520', '520\u00a0000', '52'], bien: 2, porque: 'De cm a m se suben dos escalones: 5\u00a0200 ÷ 100 = 52.' } }, 'Con la unidad más **grande**, el número es más **pequeño**.'))],
      ['La misma unidad', ['md-balanza-bolsas', 'md-jarra-mezcla'],
        simMira('nr-md-cuerda', 'Una cuerda de **1.5 m** se corta en trozos de 25 cm. ¿Cuántos salen?', {}, [
          ['Dividir 1.5 entre 25 no dice nada: unos son metros y otros, centímetros.', {}],
          ['Primero, la misma unidad: 1.5 metros son 150 centímetros.', { cm: 1 }, '$1.5 \\cdot 100 = 150$'],
          ['Ahora sí se divide. Salen seis trozos.', { c: 6 }, '$150 \\div 25 = 6$'],
          ['Para sumar es igual. Si se le añade un trozo, no son 26.5 de nada.', { su: 0.99 }],
          ['Son 150 más 25, todo en centímetros.', { su: 1 }, '$150 + 25 = 175\\ \\text{cm}$'],
        ], 'Antes de sumar, comparar o repartir: todo en la **misma unidad**.'),
        xpLazo('ari-decimales-2', simHaz('nr-md-romana', 'Una romana como las de los mercados. Corre **el pilón** hasta que el brazo quede derecho y lee el total.',
          { hasta: c => c.d === 0, sol: { q: 1250 }, predice: { q: '0.8 kg de harina y 450 g de sal: ¿cuánto es?', ops: ['450.8 g', '1\u00a0250 g', '530 g'], bien: 1, porque: '0.8 kg son 800 g, y 800 + 450 = 1\u00a0250. Son 1.25 kg.' } }, 'Kilos con kilos, gramos con gramos.'))],
    ],
    aparece: simMira('nr-md-v1', 'Hoy casi todo se mide con esa familia de **unidades**.', {}, [
      ['El zunzuncito, el ave más pequeña, tiene la masa de un par de clips.', {}],
      ['Una ballena azul pasa de cien toneladas. Una tonelada son mil kilogramos.', { s: 1 }],
      ['Una jeringa marca mililitros. Ahí, correr mal un punto es grave.', { s: 2 }, '$0.5\\ \\text{mL} \\neq 5\\ \\text{mL}$'],
      ['En 1999 se perdió una nave en Marte: un equipo usó libras y el otro, newtons.', { s: 3 }],
    ], 'Una medida sin su **unidad** puede costar una nave.'),
    error: simHaz('nr-md-regla', 'Error común: «7 cm y 5 mm son **12**». La tira azul mide 5 mm: arrastra su punta hasta donde de verdad termina.',
      { v: { a: 0, j: 7, b: 11 }, hasta: (c, v) => v.b === 7.5, sol: { b: 7.5 }, predice: { q: '¿Cuánto miden las dos tiras juntas?', ops: ['7.5 cm', '12 cm', '75 cm'], bien: 0, porque: 'Cinco milímetros son medio centímetro: 7 + 0.5 = 7.5 cm.' } }, '7 y 5 no se suman si uno son **centímetros** y el otro **milímetros**.'),
    errorJuegos: ['md-pasa-de'],
    problema: simHaz('nr-md-mundo', 'El metro se definió así: del polo al ecuador hay **10\u00a0000\u00a0000 m**. Da la vuelta completa y regresa al polo.',
      { hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: '¿Cuántos kilómetros tiene la vuelta?', ops: ['10\u00a0000', '4\u00a0000', '40\u00a0000'], bien: 2, porque: 'Cada cuarto son 10\u00a0000\u00a0000 ÷ 1\u00a0000 = 10\u00a0000 km, y son cuatro cuartos.' } }, 'La vuelta a la Tierra mide casi justo **40\u00a0000 km**. No es casualidad: así nació el metro.'),
    final: simMira('nr-md-viaje', 'Volvamos al viaje. Así terminó la aventura de **Delambre y Méchain**.', { me: 0, ma: 1, vi: 0.6, tr: 1 }, [
      ['De torre en torre, triángulo a triángulo, se encuentran en 1798.', { vi: 1 }],
      ['Con ese pedazo se calcula el resto: la distancia del polo al ecuador.', { ma: 0, gl: 1, ar: 1 }],
      ['La parten en diez millones. Uno solo de esos pedazos es el metro.', { di: 1 }],
      ['El secreto: Méchain escondió un dato que no le cuadraba. Se culpó hasta su muerte.', { gl: 0, ma: 1, ju: 1 }],
      ['El metro quedó corto por apenas 0.2 mm. Hoy se define con la luz.', { ma: 0, ba: 1, lu: 1 }],
    ], 'El metro **nació** como una diezmillonésima del camino del **polo al ecuador**.'),
    cierre: 'Medir es comparar con una unidad. Al bajar un escalón se multiplica por 10; al subir, se divide.',
  });

  // ============================================================================================= 2 · el mar que perdió su agua
  // Una caja vista de frente y desde arriba: esquina de abajo a la izquierda en (x, y), a de ancho, b de fondo, h de alto, u px por unidad.
  const FX = 0.42, FY = 0.34;
  const esq = (x, y, u) => (i, j, k) => [x + i * u + j * u * FX, y - k * u - j * u * FY];
  const bloque = (x, y, a, b, h, u, o = {}) => {
    const q = esq(x, y, u), [f, s, l] = o.cls || ['agua', 'azul', 'agua2'], ln = (p1, p2) => H.l(...p1, ...p2, 'lin fino');
    if (h < 0.01) return '';
    let d = poli([q(0, 0, 0), q(a, 0, 0), q(a, 0, h), q(0, 0, h)], f) + poli([q(0, 0, h), q(a, 0, h), q(a, b, h), q(0, b, h)], s) + poli([q(a, 0, 0), q(a, b, 0), q(a, b, h), q(a, 0, h)], l);
    if (o.rej) {
      const g = o.rej, H0 = Math.floor(h * g + 0.001);
      for (let i = 1; i < a * g; i++) d += ln(q(i / g, 0, 0), q(i / g, 0, h)) + ln(q(i / g, 0, h), q(i / g, b, h));
      for (let j = 1; j < b * g; j++) d += ln(q(0, j / g, h), q(a, j / g, h)) + ln(q(a, j / g, 0), q(a, j / g, h));
      for (let k = 1; k <= H0; k++) if (k < h * g - 0.01) d += ln(q(0, 0, k / g), q(a, 0, k / g)) + ln(q(a, 0, k / g), q(a, b, k / g));
    }
    return d;
  };
  const jaula = (x, y, a, b, h, u) => { const q = esq(x, y, u), L = (...ps) => `M${ps.map(p => p.map(k => R(k * 10) / 10).join(' ')).join(' L')}`; return H.p(`${L(q(0, 0, 0), q(a, 0, 0), q(a, 0, h), q(0, 0, h))} Z ${L(q(a, 0, 0), q(a, b, 0), q(a, b, h), q(a, 0, h))} ${L(q(0, 0, h), q(0, b, h), q(a, b, h))}`, 'li'); };
  const LAGO = [[150, 36], [178, 30], [206, 40], [214, 60], [226, 78], [224, 104], [212, 132], [192, 154], [168, 160], [148, 146], [138, 120], [136, 92], [144, 70], [138, 50]];
  const RESTO = [[146, 92], [150, 88], [154, 94], [156, 104], [157, 114], [156, 126], [154, 136], [152, 142], [149, 144], [146, 136], [144, 124], [142, 112], [142, 104], [143, 98]];
  const NORTE = [[152, 44], [172, 36], [194, 41], [206, 52], [192, 58], [176, 55], [160, 56]];
  const pesquero = (x, y, s, rot) => H.g(x, y, s, H.p('M-58 -20 H56 L44 6 H-46 Z', 'rojo2') + H.p('M-58 -20 H56 L53 -13 H-55 Z', 'papel') + H.r(-34, -46, 34, 26, 'papel', 2) + H.r(-29, -41, 9, 9, 'gris2', 1) + H.r(-15, -41, 9, 9, 'gris2', 1) + H.r(-38, -50, 42, 5, 'azul', 2) + H.r(20, -66, 4, 46, 'gris') + H.l(22, -64, 52, -22, 'li fino') + H.l(22, -64, 2, -48, 'li fino'), rot, 'pesquero');
  // ma: el mapa; se: cuánto se seca; al: el algodón; or: la orilla; re: cuánto se retira; di: el dique; no: el norte se recupera; pz: peces.
  M['nr-md-aral'] = {
    ...quieta, alto: 184, v: { ma: 1, se: 0, al: 0, or: 0, re: 0, di: 0, no: 0, pz: 0, q: 0 },
    dib(v) {
      let s = H.noche(184);
      s += H.f(fase(v.ma), H.r(0, 0, 340, 184, 'barro2', 14) + H.p('M340 74 Q290 58 262 72 T212 62', v.se > 0.5 ? 'lia fino' : 'lia') + H.p('M290 184 Q262 160 240 166 T196 150', v.se > 0.5 ? 'lia fino' : 'lia')
        +
        poli(LAGO, 'barro') + poli(LAGO.map(([x, y], i) => [x + (RESTO[i][0] - x) * v.se, y + (RESTO[i][1] - y) * v.se]), 'agua') + poli(NORTE.map(([x, y]) => [178 + (x - 178) * (1 + 0.22 * v.no), 47 + (y - 47) * (1 + 0.22 * v.no)]), v.no > 0.5 ? 'azul' : 'agua')
        + H.f(v.al, H.g(0, 0, 1, [[252, 40], [280, 36], [308, 44], [262, 100], [292, 96], [318, 104], [236, 138], [268, 134], [300, 140], [322, 150]].map(([x, y]) => H.r(x - 12, y - 8, 24, 16, 'hoja2', 3) + H.c(x - 6, y - 2, 2.6, 'blanco') + H.c(x + 1, y + 2, 2.6, 'blanco') + H.c(x + 7, y - 3, 2.6, 'blanco')).join(''), 0, 'campos') + H.t(290, 20, 'algodón', 's'), 'algodon')
        + H.f(v.di, H.l(172, 63, 206, 63, 'lio') + H.t(20, 60, 'dique, 2005', 's ho', 'start') + H.l(98, 57, 168, 62, 'li fino'), 'dique') + H.t(20, 28, 'mar de Aral', '', 'start') + H.f(1 - v.al, H.t(326, 54, 'río', 's', 'end') + H.t(322, 172, 'río', 's', 'end'), 'rios') + H.f(v.no, H.t(20, 40 + 66, 'el norte', 's ha', 'start') + H.t(20, 122, 'se recupera', 's ha', 'start'), 'nortes'), 'mapa');
      const xo = 96 + 226 * v.re;
      s += H.f(fase(v.or), H.c(292, 34, 14, 'luna') + H.p('M0 120 Q120 128 200 142 T340 158 V184 H0 Z', 'barro') + H.p('M0 150 Q160 156 340 172 V184 H0 Z', 'barro2') + (xo < 318 ? H.p(`M${R(xo)} 138 H340 V178 H${R(xo + 26)} Q${R(xo - 14)} 160 ${R(xo)} 138 Z`, 'agua') + H.r(xo, 138, 340 - xo, 5, 'azul') : '')
        + pesquero(222, 140 + 12 * v.re, 1, 9 * v.re) + nom(H.persona(44, 156, 1.05, { tela: 3, pelo: 'gorro', mano: [16, -34] }), 'pesca') + H.f(1 - v.re, H.l(61, 120, 84, 70, 'li') + H.l(84, 70, 108, 150, 'lib fino'), 'cana')
        + H.f(v.pz, lista(3, i => H.g(250 + i * 30, 164 + (i % 2) * 8, 0.8, H.e(0, 0, 11, 5, 'papel') + H.p('M-9 0 L-18 -6 V6 Z', 'papel') + H.c(6, -1, 1.4, 'negro'), 0, `pez${i}`)).join(''), 'peces'), 'orilla');
      return s + H.f(v.q, H.t(20, 34, '¿cuánta agua se fue?', 'ho', 'start'), 'duda');
    },
  };
  // El lago en 100 cuadros iguales: p por ciento que todavía tiene agua.
  M['nr-md-cien'] = {
    alto: 164, v: { p: 100 },
    mandos: { p: { et: 'Por ciento con agua', min: 0, max: 100, paso: 5, cara: 'h', en: v => [30 + v.p * 2.8, 136], de: x => (x - 30) / 2.8 } },
    calc: v => ({ k: v.p * 680 }),
    dib: v => H.noche(164) + lista(100, i => { const c = i / 5 | 0, f = i % 5; return H.r(31 + c * 14, 40 + f * 14, 12.6, 12.6, c * 5 < v.p - 0.01 ? 'agua' : 'barro', 2); }).join('') + H.l(30 + v.p * 2.8, 34, 30 + v.p * 2.8, 136, 'lil') + H.t(30, 24, 'todo el lago: 68 000 km²', 's hm', 'start') + H.t(310, 24, `${R(v.p)} %`, 'b ha', 'end'),
    lee: (v, c) => `$${R(v.p)}\\,\\% \\ \\to\\ ${tx(c.k)}\\ \\text{km}^2$`,
    dice: v => (v.p === 25 ? 'Una de cada cuatro partes: así estaba en 2004.' : v.p > 25 ? 'Todavía cubre más de lo que cubría en 2004.' : 'Te pasaste: en 2004 cubría más.'),
  };
  // Un criadero de a × b metros, en cuadros de 1 m; c: cuadros puestos; b0: se marca el borde; su: medio borde fijo (0: libre).
  M['nr-md-criadero'] = {
    alto: 178, v: { a: 5, b: 3, c: 0, bo: 0, u: 30, su: 0, y0: 34 },
    mandos: { a: { et: 'Largo del criadero', min: 1, max: 13, paso: 1, cara: 'h', en: v => [40 + v.a * v.u, v.y0 + (v.su ? v.su - v.a : v.b) * v.u / 2], de: (x, y, v) => (x - 40) / v.u } },
    calc: v => ({ b: v.su ? v.su - v.a : v.b, s: v.a * (v.su ? v.su - v.a : v.b) }),
    dib(v, K, c) {
      const { a, u } = v, b = c.b, x = 40, y = v.y0, n = R(a), m = R(b);
      return H.noche(178) + H.r(x, y, a * u, b * u, 'agua2') + lista(n * m, i => H.f(c01(v.c - i), H.r(x + (i % n) * a * u / n + 0.8, y + Math.floor(i / n) * b * u / m + 0.8, a * u / n - 1.6, b * u / m - 1.6, 'azul', 1), `cua${i}`)).join('')
        + (v.bo > 0.5 ? H.p(`M${x} ${y} H${x + a * u} V${y + b * u} H${x} Z`, 'lio grueso') : H.p(`M${x} ${y} H${x + a * u} V${y + b * u} H${x} Z`, 'lib fino')) + H.t(x + a * u / 2, y - 9, `${n} m`, 'ho') + H.t(x - 7, y + b * u / 2 + 4, `${m} m`, 'ho', 'end')
        + (v.su ? H.t(326, 28, `área: ${R(c.s)} m²`, 'b ha', 'end') + H.t(326, 170, `malla: ${2 * v.su} m`, 's ho', 'end') : H.t(330, 90, `${Math.min(R(v.c), R(c.s))} m²`, 'b ha', 'end') + H.t(330, 114, v.bo > 0.5 ? `borde: ${R(2 * a + 2 * b)} m` : '', 's ho', 'end'));
    },
    lee: (v, c) => `$${R(v.a)} \\cdot ${R(c.b)} = ${R(c.s)}\\ \\text{m}^2$`,
    dice: (v, c) => (v.a === c.b ? 'Quedó cuadrado: es lo más que encierra esa malla.' : `Con la misma malla, ahora encierras ${R(c.s)} metros cuadrados.`),
  };
  // Un metro cuadrado en decímetros cuadrados. g: en cuántas partes va cada lado; k: cuadritos pintados; z: uno de ellos, de cerca.
  M['nr-md-cuadro'] = {
    alto: 184, v: { g: 1, k: 0, z: 0 },
    mandos: { k: { et: 'Decímetros cuadrados', min: 0, max: 100, paso: 10, cara: 'h', en: v => [30 + v.k * 1.26, 170], de: x => (x - 30) / 1.26 } },
    calc: v => ({ m: red(v.k / 100, 2) }),
    dib(v) {
      const x = 30, y = 28, L = 126, g = v.g < 5 ? 1 : 10;
      return H.noche(184) + H.r(x, y, L, L, 'monte') + lista(10, i => H.r(x + i * 12.6, y, 12.6, L * c01(v.k / 10 - i), 'azul')).join('') + lista(g - 1, i => H.l(x + (i + 1) * 12.6, y, x + (i + 1) * 12.6, y + L, 'lin fino') + H.l(x, y + (i + 1) * 12.6, x + L, y + (i + 1) * 12.6, 'lin fino')).join('') + H.p(`M${x} ${y} H${x + L} V${y + L} H${x} Z`, 'lib fino')
        + H.t(x + L / 2, 20, g > 1 ? '10 dm' : '1 m', 'ho') + H.t(326, 174, g > 1 ? '1 m² = 100 dm²' : '1 m²', 'hl', 'end')
        + H.f(v.z, H.g(0, 0, 1, H.p('M156 53 L214 36 V126 L156 66 Z', 'faro'), 0, 'haz') + H.r(143.4, 53.2, 12.6, 12.6, 'oro') + H.r(214, 36, 90, 90, 'oro', 2) + lista(9, i => H.l(214 + 9 * (i + 1), 36, 214 + 9 * (i + 1), 126, 'lin fino') + H.l(214, 36 + 9 * (i + 1), 304, 36 + 9 * (i + 1), 'lin fino')).join('') + H.t(259, 148, '1 dm² = 100 cm²', 's ho'), 'zoom');
    },
    lee: (v, c) => `$${tx(v.k)}\\ \\text{dm}^2 = ${c.m}\\ \\text{m}^2$`,
    dice: v => (v.k === 10 ? 'Va 1 columna: 10 decímetros cuadrados.' : `Van ${v.k / 10} columnas de 10 decímetros cuadrados cada una.`),
  };
  // Un campo de algodón de a × b metros (0.7 px por metro).
  M['nr-md-campo'] = {
    alto: 178, v: { a: 100, b: 100, ha: 0 },
    mandos: { a: { et: 'Largo del campo', min: 50, max: 400, paso: 25, cara: 'h', en: v => [30 + v.a * 0.7, 40 + v.b * 0.35], de: x => (x - 30) / 0.7 } },
    calc: v => ({ s: v.ha ? 10000 : v.a * v.b }),
    dib(v, K, c) {
      const vb = v.ha ? 10000 / v.a : v.b, w = v.a * 0.7, h = vb * 0.7, nx = Math.floor(w / 17.5 + 0.01), ny = Math.max(1, Math.floor(h / 17.5 + 0.01));
      return H.noche(178) + H.r(0, 34, 340, 144, 'barro2', 14) + H.r(30, 40, w, h, 'hoja2', 2) + lista(nx * ny, i => H.c(30 + (i % nx + 0.5) * w / nx, 40 + (Math.floor(i / nx) + 0.5) * h / ny, 2.8, 'blanco')).join('') + H.p(`M30 40 H${R(30 + w)} V${R(40 + h)} H30 Z`, c.s === 10000 ? 'lil' : 'lib fino')
        + H.t(30 + Math.max(24, w / 2), 24, `${R(v.a)} m`, 'ho') + H.t(26, 44 + h / 2, R(vb), 'ho', 'end') + H.t(326, 150, `${mil(R(c.s))} m²`, `b ${c.s === 10000 ? 'hl' : ''}`, 'end') + H.t(326, 168, c.s === 10000 ? '1 hectárea' : c.s < 10000 ? 'todavía no es una hectárea' : 'más de una hectárea', 's', 'end');
    },
    lee: (v, c) => `$${tx(v.a)} \\cdot ${v.b} = ${tx(c.s)}\\ \\text{m}^2$`,
    dice: (v, c) => (c.s < 10000 ? 'Falta campo para completar una hectárea.' : c.s > 10000 ? 'Ya pasa de una hectárea.' : 'Diez mil metros cuadrados: una hectárea justa.'),
  };
  // Una caja que se llena de cubos por capas. h: capas; g: cubos por unidad de lado; um: 1 = se habla del metro cúbico.
  M['nr-md-cubos'] = {
    alto: 178, v: { a: 5, b: 3, h: 1, t: 5, u: 24, rej: 1, um: 0 },
    mandos: { h: { et: 'Capas de cubos', min: 0, max: 5, paso: 1, cara: 'v', en: v => [70 + v.a * v.u, 156 - v.h * v.u], de: (x, y, v) => (156 - y) / v.u } },
    calc: v => ({ n: v.a * v.b * v.h }),
    dib(v, K, c) {
      const y = 156;
      return H.noche(178) + (v.um > 0.5 ? bloque(50, 160, 1, 1, Math.max(0.1, v.h), 100, { rej: 10, cls: ['oro', 'luna', 'barro2'] }) + jaula(50, 160, 1, 1, 1, 100) + H.t(326, 50, `${R(v.h * 10)} ${R(v.h * 10) === 1 ? 'capa' : 'capas'} de 100`, 's hm', 'end') + H.t(326, 78, `${mil(R(v.h * 10) * 100)} dm³`, 'b ho', 'end') + H.t(100, 174, '1 m', 's hm')
        : bloque(70, y, v.a, v.b, v.h, v.u, { rej: 1, cls: ['oro', 'luna', 'barro2'] }) + jaula(70, y, v.a, v.b, v.t, v.u) + H.t(34, 60, `${R(c.n)}`, 'b ho') + H.t(34, 78, 'cubos', 's hm') + H.t(70 + v.a * v.u / 2, 172, `${v.a}`, 's hm') + H.t(70 + v.a * v.u + v.b * v.u * FX / 2 + 12, y - v.b * v.u * FY / 2 + 6, `${v.b}`, 's hm', 'start'));
    },
    lee: (v, c) => `$${v.a} \\cdot ${v.b} \\cdot ${v.h} = ${c.n}$`,
    dice: (v, c) => `${v.h} ${v.h === 1 ? 'capa' : 'capas'} de ${v.a * v.b} cubos: van ${c.n}.`,
  };
  // Lluvia sobre un metro cuadrado: h milímetros de agua en la bandeja.
  M['nr-md-lluvia'] = {
    alto: 172, v: { h: 0, ll: 1 },
    mandos: { h: { et: 'Milímetros de lluvia', min: 0, max: 10, paso: 1, cara: 'v', en: v => [226, 146 - v.h * 7], de: (x, y) => (146 - y) / 7 } },
    calc: v => ({ L: v.h }),
    dib(v) {
      return H.noche(172) + H.p('M60 34 Q56 14 80 16 Q92 0 116 10 Q140 2 150 18 Q176 18 172 34 Z', 'gris') + lista(12, i => H.l(66 + i * 9, 42 + (i * 17) % 22, 63 + i * 9, 52 + (i * 17) % 22, 'lia fino')).join('') + poli([[40, 146], [210, 146], [252, 114], [82, 114]], 'monte') + poli([[40, 146 - v.h * 7], [210, 146 - v.h * 7], [252, 114 - v.h * 7], [82, 114 - v.h * 7]], 'azul') + poli([[40, 146], [210, 146], [210, 146 - v.h * 7], [40, 146 - v.h * 7]], 'agua') + poli([[210, 146], [252, 114], [252, 114 - v.h * 7], [210, 146 - v.h * 7]], 'agua2')
        + H.t(125, 165, '1 m² de suelo', 's hm') + H.t(330, 120, `${R(v.h)} mm`, 'b ha', 'end') + H.t(330, 28, 'el alto, exagerado', 's hm', 'end');
    },
    lee: v => `$${red(v.h / 100, 2)}\\ \\text{dm} \\cdot 100\\ \\text{dm}^2 = ${v.h}\\ \\text{L}$`,
    dice: v => (v.h ? `${v.h} mm de alto sobre 100 decímetros cuadrados de suelo.` : 'Arrastra el agua hacia arriba: empieza a llover.'),
  };
  // Los tres cubos del agua: uno de 1 dm, uno de 1 cm y uno de 1 m.
  M['nr-md-litros'] = {
    ...quieta, alto: 178, v: { a: 1, b: 0, c: 0, d: 0 },
    dib(v) {
      const t = (x, n, u) => H.t(x, 146, n, 's') + H.t(x, 166, u, 'b ha');
      return H.noche(178) + H.f(v.b, bloque(26, 124, 1, 1, 1, 12) + t(40, '1 cm³', '1 mL'), 'chico') + H.f(v.a, bloque(98, 124, 1, 1, 1, 42, { rej: v.b > 0.5 ? 10 : 0 }) + t(124, '1 dm³', '1 L'), 'medio') + H.f(v.c, bloque(196, 124, 1, 1, 1, 84, { rej: v.d > 0.5 ? 10 : 0 }) + t(252, '1 m³', '1 000 L'), 'grande') + H.t(16, 28, 'no van a la misma escala', 's hm', 'start');
    },
  };
  // Un tanque de a × b con agua hasta h. um: 'dm' (litros directos) o 'm' (cada cubo son 1 000 litros).
  M['nr-md-tanque'] = {
    alto: 178, v: { a: 6, b: 5, h: 0, t: 5, u: 22, um: 'dm', fo: 0, x0: 40 },
    mandos: { h: { et: 'Alto del agua', min: 0, max: 5, paso: 0.5, cara: 'v', en: v => [v.x0 + v.a * v.u, 152 - v.h * v.u], de: (x, y, v) => (152 - y) / v.u, limita: v => v.h <= v.t } },
    calc: v => ({ L: v.a * v.b * v.h * (v.um === 'dm' ? 1 : 1000) }),
    dib(v, K, c) {
      const q = esq(v.x0, 152, v.u);
      return H.noche(178) + poli([q(0, 0, 0), q(v.a, 0, 0), q(v.a, v.b, 0), q(0, v.b, 0)], v.fo > 0.5 ? 'oro' : 'monte') + bloque(v.x0, 152, v.a, v.b, v.h, v.u) + jaula(v.x0, 152, v.a, v.b, v.t, v.u)
        + H.t(v.x0 + v.a * v.u / 2, 170, `${v.a} ${v.um}`, 's hm') + H.t(v.x0 + v.a * v.u + v.b * v.u * FX / 2 + 14, 158 - v.b * v.u * FY / 2, `${v.b} ${v.um}`, 's hm', 'start') + H.t(330, 40, `${mil(R(c.L))} L`, 'b ha', 'end') + H.t(330, 60, `alto: ${red(v.h, 1)} ${v.um}`, 's ho', 'end');
    },
    lee: (v, c) => `$${v.a} \\cdot ${v.b} \\cdot ${v.h} = ${tx(v.a * v.b * v.h)}\\ \\text{${v.um}}^3$`,
    dice: (v, c) => (v.h ? `Con ${v.h} ${v.um} de alto hay ${mil(c.L)} litros.` : 'Está vacío. Arrastra el nivel hacia arriba.'),
  };
  // Un estanque cuadrado que crece: s metros de lado; el de antes medía 3.
  M['nr-md-doble'] = {
    alto: 180, v: { s: 3 },
    mandos: { s: { et: 'Lado del estanque', min: 3, max: 7, paso: 1, cara: 'xy', en: v => [60 + v.s * 20, 24 + v.s * 20], de: (x, y) => ((x - 60) + (y - 24)) / 40 } },
    calc: v => ({ n: v.s * v.s }),
    dib(v, K, c) {
      const n = R(v.s);
      return H.noche(180) + H.r(60, 24, v.s * 20, v.s * 20, 'agua2') + lista(n * n, i => { const a = i % n, b = i / n | 0; return H.r(60.8 + a * 20, 24.8 + b * 20, 18.4, 18.4, a < 3 && b < 3 ? 'oro' : 'azul', 2); }).join('') + H.t(52, 28 + v.s * 10, `${n} m`, 'ho', 'end') + H.t(326, 60, `${R(c.n)} baldosas`, 'b ha', 'end') + H.t(326, 82, 'antes: 9', 's ho', 'end');
    },
    lee: (v, c) => `$${v.s} \\cdot ${v.s} = ${c.n}\\ \\text{m}^2$`,
    dice: (v, c) => `Con ${v.s} metros de lado caben ${c.n} baldosas de un metro.`,
  };
  M['nr-md-v2'] = hisVueltas([
    () => H.g(150, 88, 1, H.p('M-26 -50 L-64 -34 L-54 -8 L-38 -14 V52 H38 V-14 L54 -8 L64 -34 L26 -50 Q0 -32 -26 -50 Z', 'papel') + H.p('M0 -40 Q14 -42 26 -50 L64 -34 L54 -8 L38 -14 V52 H16 Q24 0 0 -40 Z', 'velo'), 0, 'camiseta') + H.g(270, 92, 1, H.p('M0 -46 Q34 0 26 18 Q18 38 0 38 Q-18 38 -26 18 Q-34 0 0 -46 Z', 'azul') + H.e(-10, 14, 5, 10, 'brillo'), 0, 'gota') + H.t(170, 166, 'unos 2 700 litros', 'ho'),
    () => H.p('M36 60 H304 L330 140 H10 Z', 'papel') + H.p('M46 66 H294 L316 134 H24 Z', 'azul') + lista(7, i => H.l(77 + i * 31, 66, 60.5 + i * 36.5, 134, 'lib fino')).join('') + H.t(170, 48, '50 m × 25 m × 2 m', 'ho') + H.t(170, 164, '2 500 m³ de agua', 'ha'),
    () => H.g(120, 88, 1, H.r(-5, -58, 10, 42, 'papel', 4) + H.p('M-8 -26 Q-14 -42 -28 -40 Q-62 -14 -58 44 Q-30 50 -8 34 Z', 'rojo') + H.p('M8 -26 Q14 -42 28 -40 Q62 -14 58 44 Q30 50 8 34 Z', 'rojo') + H.p('M0 -18 L-24 2 M0 -18 L24 2 M-24 2 L-36 22 M-24 2 L-20 26 M24 2 L36 22 M24 2 L20 26', 'lib fino'), 0, 'pulmones') + H.t(206, 72, 'caben: 6 L', 'ha', 'start') + H.t(206, 104, 'por dentro:', 's hm', 'start') + H.t(206, 124, '70 m²', 'b ho', 'start'),
    () => H.r(98, 22, 144, 140, 'papel', 4) + H.r(98, 22, 144, 24, 'azul', 4) + H.t(170, 39, 'recibo del agua', 's') + H.r(118, 60, 104, 30, 'hueco', 4) + H.t(170, 81, '0 0 1 2 m³', 'ha') + tinta(170, 114, '12 · 1 000', '') + tinta(170, 140, '12 000 L', 'b'),
  ]);

  xpNarra('ari-medidas-2', {
    historia: simMira('nr-md-aral', 'Esta es la historia de un lago tan grande que lo llamaban **mar**.', {}, [
      ['1960. El mar de Aral, en Asia central, es el cuarto lago más grande del mundo.', {}],
      ['Vive de dos ríos. En sus puertos, muchísima gente trabaja en la pesca.', { ma: 0, or: 1 }],
      ['Pero esos ríos se desvían para regar algodón. Al lago ya casi no le llega agua.', { ma: 1, or: 0, al: 1, se: 0.35 }],
      ['La orilla se aleja kilómetros. Los barcos quedan acostados en la arena.', { ma: 0, or: 1, re: 1, al: 0, se: 0.7 }],
      ['Y sigue encogiéndose. ¿Cómo se mide el agua que pierde un lago?', { ma: 1, or: 0, se: 1, al: 0 }],
    ], 'Un lago se mide de dos formas: cuánto **cubre** y cuánto **contiene**.'),
    recuerda: xpLazo('alg-13', simHaz('nr-md-cien', 'En 2004 quedaba cerca del **25 %** de la superficie. Arrastra **la orilla** hasta dejar solo esa parte.',
      { hasta: (c, v) => v.p === 25, sol: { p: 25 }, predice: { q: 'De 68\u00a0000 km², ¿cuántos quedaban?', ops: ['25\u00a0000', '17\u00a0000', '51\u00a0000'], bien: 1, porque: 'El 25 % es la cuarta parte: 68\u00a0000 ÷ 4 = 17\u00a0000. Se perdieron 51\u00a0000.' } }, 'La superficie va en **kilómetros cuadrados**. Veamos qué cuentan.')),
    ideas: [
      ['Cubrir y rodear', ['md-lote'],
        simMira('nr-md-criadero', 'Un criadero de peces mide **5\u00a0m por 3\u00a0m**. Lleva una tapa encima y una malla alrededor.', {}, [
          ['La tapa se cuenta en cuadros de un metro de lado: metros cuadrados.', { c: 5 }],
          ['Van cinco por fila, en tres filas. Eso es el área.', { c: 15 }, '$5 \\cdot 3 = 15\\ \\text{m}^2$'],
          ['La malla va por el borde. Se suman los lados, en metros.', { bo: 1 }, '$5 + 3 + 5 + 3 = 16\\ \\text{m}$'],
          ['Otro, de 7 por 1, gasta la misma malla. Pero mira su área.', { a: 7, b: 1, c: 7 }, '$7 \\cdot 1 = 7\\ \\text{m}^2$'],
        ], '**Área**: lo que cubre, en m². **Perímetro**: lo que mide el borde, en m. Uno no dice el otro.'),
        xpLazo('ari-operar-3', simHaz('nr-md-criadero', 'Hay **28\u00a0m** de malla y se gasta toda. Arrastra **el lado** hasta encerrar la mayor área posible.',
          { v: { a: 12, u: 10.5, su: 14, c: 200, y0: 32 }, hasta: (c, v) => v.a === 7, sol: { a: 7 }, predice: { q: '¿Cuál encierra más?', ops: ['13 × 1', '10 × 4', '7 × 7'], bien: 2, porque: '13 · 1 = 13 y 10 · 4 = 40, pero 7 · 7 = 49. Los tres gastan 28\u00a0m.' } }, 'Con el mismo borde, el **cuadrado** es el rectángulo que más encierra.'))],
      ['El salto de 100', ['md-pinta-dm'],
        simMira('nr-md-cuadro', 'Un metro tiene 10 decímetros. ¿Y un **metro cuadrado**?', {}, [
          ['Este cuadrado mide un metro de lado. Es un metro cuadrado.', {}, '$1\\ \\text{m}^2$'],
          ['Parte cada lado en diez. No salen diez cuadritos…', { g: 10, k: 10 }],
          ['…salen diez columnas de diez: cien.', { k: 100 }, '$10 \\cdot 10 = 100\\ \\text{dm}^2$'],
          ['Cada cuadrito tiene a su vez cien centímetros cuadrados.', { z: 1 }, '$1\\ \\text{m}^2 = 10\\,000\\ \\text{cm}^2$'],
          ['En área, cada escalón vale 100. Se cambia el largo y también el ancho.', { z: 0 }],
        ], 'En **área**, cada escalón es por **100**.'),
        xpLazo('ari-decimales-1', simHaz('nr-md-cuadro', 'Hay que remendar **0.3 m²** de una lona. Arrastra el borde azul hasta cubrir esa parte del metro cuadrado.',
          { v: { g: 10, k: 0 }, hasta: (c, v) => v.k === 30, sol: { k: 30 }, predice: { q: '¿Cuántos decímetros cuadrados son?', ops: ['3', '30', '300'], bien: 1, porque: 'Es 0.3 de 100 cuadritos: tres columnas de diez, 30.' } }, 'De m² a dm²: $0.3 \\cdot 100 = 30$.'))],
      ['La hectárea', ['md-hectarea'],
        simMira('nr-md-campo', 'El agua de los ríos se fue a los campos de algodón. El campo se mide en **hectáreas**.', { ha: 1 }, [
          ['Un cuadrado de 100 metros de lado: eso es una hectárea.', {}, '$100 \\cdot 100 = 10\\,000\\ \\text{m}^2$'],
          ['No tiene que ser cuadrada. Esta mide 400 por 25.', { a: 400 }, '$400 \\cdot 25 = 10\\,000\\ \\text{m}^2$'],
          ['Lo que cuenta son los diez mil metros cuadrados, con cualquier forma.', { a: 250 }],
          ['Y en un kilómetro cuadrado caben cien hectáreas.', { a: 100 }, '$1\\ \\text{km}^2 = 100\\ \\text{ha}$'],
        ], 'Una **hectárea** son 10\u00a0000 m², con cualquier forma.'),
        simHaz('nr-md-campo', 'Este campo tiene **50\u00a0m** de ancho. Arrastra su borde derecho hasta que mida **una hectárea** justa.',
          { v: { a: 100, b: 50 }, hasta: c => c.s === 10000, sol: { a: 200 }, predice: { q: '¿Cuántos metros de largo necesita?', ops: ['50', '9\u00a0950', '200'], bien: 2, porque: 'El área es largo por ancho: 10\u00a0000 ÷ 50 = 200.' } }, 'Si conoces el área y un lado, el otro sale **dividiendo**.')],
      ['El salto de 1\u00a0000', ['md-escalera-saltos'],
        simMira('nr-md-cubos', 'El área dice cuánto cubre el lago, pero no cuánta agua tiene. Eso es el **volumen**.', { h: 0 }, [
          ['El volumen se cuenta en cubos. Una capa de 5 por 3 lleva 15.', { h: 1 }, '$5 \\cdot 3 = 15$'],
          ['Cada capa nueva pone otros 15. Con dos, van 30.', { h: 2 }, '$5 \\cdot 3 \\cdot 2 = 30$'],
          ['Ahora un metro cúbico, en cubos de un decímetro. Cada capa lleva cien.', { um: 1, h: 0.1 }, '$10 \\cdot 10 = 100$'],
          ['Con diez capas se llena: son mil cubos.', { h: 1 }, '$1\\ \\text{m}^3 = 1\\,000\\ \\text{dm}^3$'],
        ], 'Volumen: **largo · ancho · alto**. Cada escalón es por **1\u00a0000**.'),
        simHaz('nr-md-cubos', 'Llena la caja **hasta la cuarta capa**: arrastra el nivel hacia arriba.',
          { v: { h: 1 }, hasta: (c, v) => v.h === 4, sol: { h: 4 }, predice: { q: 'Mide 5 × 3 y va a tener 4 capas. ¿Cuántos cubos?', ops: ['60', '12', '20'], bien: 0, porque: 'Cada capa lleva 5 · 3 = 15, y cuatro capas son 60. No se suman los lados.' } }, 'Primero una **capa**; después, cuántas capas.')],
      ['El litro es un cubo', ['md-envases-litro', 'md-litros-cubos'],
        simMira('nr-md-litros', 'El agua se mide en litros **y** en cubos. Es la misma cuenta.', {}, [
          ['Ya lo viste: un cubo de un decímetro de lado contiene un litro.', {}, '$1\\ \\text{dm}^3 = 1\\ \\text{L}$'],
          ['Adentro caben mil cubitos de un centímetro. Cada uno es un mililitro.', { b: 1 }, '$1\\ \\text{cm}^3 = 1\\ \\text{mL}$'],
          ['Y el metro cúbico contiene mil decímetros cúbicos…', { c: 1 }],
          ['…o sea, mil litros.', { d: 1 }, '$1\\ \\text{m}^3 = 1\\,000\\ \\text{L}$'],
        ], '1 cm³ = 1 **mL** · 1 dm³ = 1 **L** · 1 m³ = 1\u00a0000 **L**'),
        xpLazo('ari-medidas-1', simHaz('nr-md-lluvia', 'Sobre un metro cuadrado llueven **6\u00a0mm**. Arrastra el agua hasta esa altura.',
          { hasta: (c, v) => v.h === 6, sol: { h: 6 }, predice: { q: '¿Cuántos litros cayeron ahí?', ops: ['0.6 L', '6 L', '600 L'], bien: 1, porque: '6\u00a0mm son 0.06\u00a0dm, y 1 m² son 100 dm²: 0.06 · 100 = 6 dm³, o 6 litros.' } }, 'Por eso la lluvia se mide en milímetros: **1\u00a0mm** es **1 litro** por metro cuadrado.'))],
      ['Cuánta agua cabe', ['md-tanque-litros'],
        simMira('nr-md-tanque', 'Para saber cuántos litros hay en un tanque, mídelo en **decímetros**.', {}, [
          ['El fondo mide 6 por 5 decímetros. Son 30 decímetros cuadrados.', { fo: 1 }, '$6 \\cdot 5 = 30\\ \\text{dm}^2$'],
          ['Con un decímetro de agua hay 30 cubos: 30 litros.', { h: 1 }, '$30 \\cdot 1 = 30\\ \\text{L}$'],
          ['Cada decímetro que sube agrega otros 30.', { h: 3 }, '$30 \\cdot 3 = 90\\ \\text{L}$'],
          ['¿Y al revés? Si hay 120 litros, se divide entre el fondo.', { h: 4 }, '$120 \\div 30 = 4\\ \\text{dm}$'],
        ], 'En decímetros, los cubos ya son **litros**.'),
        xpLazo('ari-operar-4', simHaz('nr-md-tanque', 'Una pecera de fondo **8 × 4\u00a0dm** recibe **96 litros**. Arrastra el nivel hasta que tenga esa cantidad.',
          { v: { a: 8, b: 4, h: 1, t: 5, u: 20, x0: 30 }, hasta: c => c.L === 96, sol: { h: 3 }, predice: { q: '¿Hasta qué altura llega el agua?', ops: ['12\u00a0dm', '3\u00a0dm', '8\u00a0dm'], bien: 1, porque: 'El fondo tiene 8 · 4 = 32 dm², y 96 ÷ 32 = 3.' } }, 'Altura: litros **divididos** entre el área del fondo.'))],
    ],
    aparece: simMira('nr-md-v2', 'Áreas y volúmenes están en cosas de **todos los días**.', {}, [
      ['Producir una camiseta de algodón gasta unos 2\u00a0700 litros de agua.', {}],
      ['Una piscina de 50 por 25 metros, con dos de fondo, contiene 2\u00a0500 metros cúbicos.', { s: 1 }, '$50 \\cdot 25 \\cdot 2 = 2\\,500\\ \\text{m}^3$'],
      ['Tus pulmones guardan unos 6 litros. Por dentro, extendidos, cubrirían cerca de 70 metros cuadrados.', { s: 2 }],
      ['Y el recibo del agua cuenta metros cúbicos: cada uno son mil litros.', { s: 3 }],
    ], 'Con poco **volumen** puede haber mucha **área**: son medidas distintas.'),
    error: simHaz('nr-md-doble', 'Error común: «si el lado es **el doble**, el estanque también». Este mide 3\u00a0m de lado: arrastra **la esquina** hasta 6\u00a0m.',
      { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Cuántas baldosas de 1 m² lleva?', ops: ['18', '36', '15'], bien: 1, porque: 'Crecen el largo y el ancho: 6 · 6 = 36, cuatro veces 9.' } }, 'Doblar el lado **cuadruplica** el área. Por lo mismo, de m² a dm² es por 100.'),
    problema: simHaz('nr-md-tanque', 'Un pueblo que perdió el lago guarda agua en un tanque de **4\u00a0m × 3\u00a0m**. Llénalo hasta **2\u00a0m** de alto.',
      { v: { a: 4, b: 3, h: 0, t: 3, u: 34, um: 'm', x0: 34 }, hasta: (c, v) => v.h === 2, sol: { h: 2 }, predice: { q: '¿Cuántos litros guarda?', ops: ['24', '240', '24\u00a0000'], bien: 2, porque: 'Son 4 · 3 · 2 = 24 m³, y cada metro cúbico tiene 1\u00a0000 litros.' } }, 'Primero los **metros cúbicos**; después, por 1\u00a0000.'),
    final: simMira('nr-md-aral', 'Volvamos al mar de Aral. Ya sabes medir **lo que se fue**.', { se: 0 }, [
      ['Hacia 1998 le faltaba el 60 % de la superficie. ¿Y del agua? El 80 %.', { se: 0.6 }],
      ['Es que el lago perdió largo, ancho y también profundidad.', {}, '$\\text{largo} \\cdot \\text{ancho} \\cdot \\text{alto}$'],
      ['En 2007 quedaba cerca de la décima parte de la superficie.', { se: 1 }, '$68\\,000 \\div 10 = 6\\,800\\ \\text{km}^2$'],
      ['Pero en 2005 se terminó un dique, para guardar el agua del norte.', { di: 1 }],
      ['El nivel subió, el agua perdió sal y regresaron los peces.', { no: 1 }],
      ['El sur sigue casi seco. En el norte, otra vez se pesca.', { ma: 0, or: 1, re: 0, pz: 1 }],
    ], 'En **porcentaje**, el volumen cayó más que el área: también se perdió profundidad.'),
    cierre: 'Cada escalón es por 100 en el área y por 1\u00a0000 en el volumen.',
  });

  // ============================================================================================= 3 · la carrera a Nome
  const hm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  const hora = t => hm(Math.floor(R(t) / 60), R(t) % 60);                            // minutos desde la medianoche → 9:05
  const dura = t => { const h = Math.floor(R(t) / 60), m = R(t) % 60; return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`; };
  // Un perro que corre; w: el momento del paso.
  const perro = (x, y, s, w, cls, k) => { const a = Math.sin(w) * 5, b = Math.cos(w) * 5, pata = (p, d) => H.p(`M${p - 1.6} -11 H${p + 1.6} L${red(p + d + 1.2, 1)} 0 H${red(p + d - 1.6, 1)} Z`, cls); return H.g(x, y, s, pata(-9, -a) + pata(9, a) + pata(-7, b) + pata(7, -b) + H.p('M-11 -15 Q-20 -18 -18 -26 Q-13 -26 -8 -18 Z', cls) + H.r(-13, -19, 26, 10, cls, 5) + H.p('M8 -18 L12 -28 L14 -24 L17 -29 L19 -22 L26 -19 L24 -16 L16 -14 Z', cls) + H.c(19, -20.5, 1, 'negro'), 0, k); };
  // Un trineo con quien lo conduce y n perros, en una sola pieza; (x, y) es el apoyo del trineo.
  const trineo = (x, y, s, w, n, k) => H.g(x, y, s, H.p('M-34 0 H26 Q36 0 36 -10', 'lio') + H.l(-26, 0, -26, -12, 'lib fino') + H.l(16, 0, 16, -12, 'lib fino') + H.r(-28, -16, 46, 5, 'tronco', 2) + H.r(-14, -32, 26, 16, 'papel', 2) + H.r(-4, -29, 6, 10, 'rojo') + H.r(-6, -26.5, 10, 5, 'rojo') + H.l(-28, -14, -36, -40, 'lib') + H.l(18, -14, 40 + n * 34, -14, 'lin fino')
    + nom(H.persona(-44, 0, 0.92, { tela: 1, pelo: 'gorro', mano: [12, -40] }), `${k}-guia`) + lista(n, i => perro(60 + i * 34, 0, 1, w + i * 1.3, i % 2 ? 'gris' : 'barro', `${k}-p${i}`)).join(''), 0, k);
  const nieve = (y, alto) => H.p(`M0 ${y} Q80 ${y - 8} 170 ${y} T340 ${y - 2} V${alto - 14} Q340 ${alto} 326 ${alto} H14 Q0 ${alto} 0 ${alto - 14} Z`, 'nieve');
  const copos = w => H.g(0, 0, 1, lista(16, i => H.c((i * 47 + 340 - (w * 22) % 340) % 340, 12 + (i * 31 + w * 9) % 110, 1.4, 'nieve')).join(''), 0, 'copos');
  const LL = ps => ps.map(([lo, la]) => [30 + (lo + 169) * 9.6, 10 + (71.5 - la) * 10]);
  const ALASKA = LL([[-156.5, 71.3], [-150, 70.5], [-141, 69.6], [-141, 60.3], [-146, 60.9], [-149, 59.9], [-151.8, 59.2], [-151, 61.2], [-154, 59.2], [-158, 56.5], [-164.5, 54.8], [-160, 56.2], [-157.5, 58.7], [-162, 58.7], [-162, 60], [-166, 61.6], [-164.5, 63], [-161, 63.6], [-161, 64.5], [-165.4, 64.5], [-168, 65.6], [-163, 66.5], [-161.8, 66.2], [-163.8, 67.1], [-166.6, 68.3], [-163, 69.2], [-162, 70.3]]);
  const RUTA = LL([[-149.1, 64.56], [-152.1, 65.17], [-155.5, 64.74], [-158.1, 64.72], [-158.7, 64.33], [-160.8, 63.87], [-161.2, 64.33], [-163, 64.55], [-165.4, 64.5]]);
  const TREN = LL([[-149.4, 60.1], [-149.9, 61.4], [-149.1, 64.56]]);
  const largos = RUTA.slice(1).map((q, i) => Math.hypot(q[0] - RUTA[i][0], q[1] - RUTA[i][1])), suma = largos.reduce((a, b) => a + b, 0);
  const enRuta = f => { let d = c01(f) * suma, i = 0; while (i < largos.length - 1 && d > largos[i]) d -= largos[i++]; const k = c01(d / largos[i]); return { i, p: [RUTA[i][0] + (RUTA[i + 1][0] - RUTA[i][0]) * k, RUTA[i][1] + (RUTA[i + 1][1] - RUTA[i][1]) * k] }; };
  const linea = (ps, cls) => H.p(`M${ps.map(q => q.map(k => R(k * 10) / 10).join(' ')).join(' L')}`, cls);
  // pu: Nome; ma: el mapa; ca: los trineos en marcha. tr: el tren; ru: la ruta; f: hasta dónde va la medicina; w: el paso; sa: ya llegó.
  M['nr-md-nome'] = {
    ...quieta, alto: 184, v: { pu: 1, ma: 0, ca: 0, tr: 0, ru: 0, f: 0, w: 0, sa: 0, hi: 0 },
    dib(v) {
      const { i, p } = enRuta(v.f);
      let s = H.noche(184, v.ma > 0.5 ? {} : { luna: [298, 34] });
      s += H.f(fase(v.pu), H.p('M0 132 L60 96 L110 124 L170 88 L230 126 L290 100 L340 128 V150 H0 Z', 'monte') + nieve(140, 184) + nom(H.casa(66, 146, 1.1, 'rojo2'), 'casa1') + nom(H.casa(140, 150, 0.9, 'azul'), 'casa2') + H.t(103, 172, 'Nome', 'tinta b')
        + nom(H.persona(222, 164, 1, { tela: 2, pelo: 'gorro', mano: v.sa > 0.5 ? [18, -44] : [16, -30] }), 'medico') + nom(H.persona(258, 164, 0.62, { tela: 3, pelo: 'corto' }), 'nene') + H.f(v.sa, H.g(192, 166, 1, H.r(-13, -24, 26, 24, 'papel', 2) + H.r(-3, -20, 6, 16, 'rojo') + H.r(-8, -15, 16, 6, 'rojo'), 0, 'caja') + H.t(20, 30, '2 de febrero, 5:30 a. m.', 'ho', 'start'), 'llego'), 'pueblo');
      s += H.f(fase(v.ma), poli(ALASKA, 'nieve') + H.t(150, 22, 'Alaska', '', 'end').replace('x="150"', 'x="76"')
        + H.f(v.tr, linea(TREN, 'lir pun') + H.t(TREN[0][0] + 44, TREN[0][1] + 16, 'tren', 's hr', 'start'), 'tren') + H.f(v.ru, linea(RUTA, 'lin pun'), 'ruta')
        + (v.f > 0.01 ? linea([...RUTA.slice(0, i + 1), p], 'lio grueso') : '') + H.c(...RUTA[8], 5, 'rojo') + H.t(RUTA[8][0] - 9, RUTA[8][1] + 5, 'Nome', 'b', 'end') + H.f(v.tr, H.c(...RUTA[0], 5, 'azul') + tinta(RUTA[0][0] + 41, RUTA[0][1] + 5, 'Nenana', 'b'), 'nenana') + (v.f > 0.01 ? H.c(...p, 5, 'oro') : ''), 'mapa');
      s += H.f(fase(v.ca), H.p('M0 120 L50 92 L110 118 L180 84 L250 116 L340 90 V150 H0 Z', 'monte') + nieve(146, 184) + H.f(v.hi, H.r(0, 142, 340, 42, 'agua2') + H.l(20, 164, 90, 158, 'lib fino') + H.l(140, 174, 220, 166, 'lib fino') + H.l(250, 156, 320, 160, 'lib fino') + H.t(326, 178, 'mar congelado', 's', 'end'), 'hielo') + copos(v.w) + trineo(74, 162, 1, v.w, 5, 'tiro'), 'carrera');
      return s;
    },
  };
  // El camino en cuatro filas de 270 km; t: cuántos kilómetros hace cada relevo.
  M['nr-md-relevo'] = {
    alto: 164, v: { t: 108 },
    mandos: { t: { et: 'Kilómetros de cada relevo', min: 36, max: 108, paso: 6, cara: 'h', en: v => [20 + v.t / 0.9, 44], de: x => (x - 20) * 0.9 } },
    calc: v => ({ n: Math.ceil(1080 / v.t - 0.001) }),
    dib(v, K, c) {
      let s = H.noche(164);
      for (let k = 0; k < c.n; k++) { let a = k * v.t; const b = Math.min(1080, a + v.t); while (a < b - 0.01) { const f = Math.floor(a / 270 + 1e-6), e = Math.min(b, (f + 1) * 270); s += H.f(1, H.r(20 + (a - f * 270) / 0.9 + 0.7, 36 + f * 26, (e - a) / 0.9 - 1.4, 16, k % 2 ? 'azul' : 'oro', 3), `rel${k}-${f}`); a = e; } }
      return s + H.t(20, 24, 'Nenana', 's hm', 'start') + H.t(320, 24, `${c.n} relevos`, 'b ha', 'end') + H.t(320, 156, 'Nome', 's hm', 'end') + H.t(20, 156, 'unos 1 080 km', 's hm', 'start');
    },
    lee: (v, c) => `$1\\,080 \\div ${R(v.t)} ${Number.isInteger(10800 / v.t) ? '=' : '\\approx'} ${red(1080 / v.t, 1)}$`,
    dice: (v, c) => (c.n === 20 ? 'Veinte relevos iguales cubren todo el camino.' : c.n > 20 ? `Harían falta ${c.n} relevos: son demasiados.` : `Bastarían ${c.n} relevos, y hay veinte equipos.`),
  };
  // Los minutos llenan vueltas de reloj de 60 en 60. dia: se ve el día completo.
  const torta = (x, y, r, f, cls) => { if (f <= 0.001) return ''; if (f >= 0.999) return H.c(x, y, r, cls); const a = f * 2 * Math.PI; return H.p(`M${x} ${y} V${y - r} A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${red(x + r * Math.sin(a), 2)} ${red(y - r * Math.cos(a), 2)} Z`, cls); };
  M['nr-md-discos'] = {
    alto: 170, v: { m: 60, dia: 0 },
    mandos: { m: { et: 'Minutos', min: 0, max: 240, paso: 5, cara: 'h', en: v => [30 + v.m * 1.16, 132], de: x => (x - 30) / 1.16 } },
    calc: v => ({ h: Math.floor(v.m / 60), r: v.m % 60 }),
    dib(v) {
      return H.noche(170) + H.f(fase(1 - v.dia), lista(4, i => { const x = 48 + i * 81, f = c01(v.m / 60 - i); return H.c(x, 58, 30, 'monte') + torta(x, 58, 30, f, f > 0.999 ? 'oro' : 'azul') + lista(12, j => H.l(x + 26 * Math.sin(j * Math.PI / 6), 58 - 26 * Math.cos(j * Math.PI / 6), x + 30 * Math.sin(j * Math.PI / 6), 58 - 30 * Math.cos(j * Math.PI / 6), 'lib fino')).join('') + H.t(x, 106, f > 0.999 ? '1 h' : f > 0.001 ? `${R(f * 60)} min` : '', f > 0.999 ? 'ho' : 'ha'); }).join('') + H.l(30, 132, 308, 132, 'li') + H.l(30, 132, 30 + v.m * 1.16, 132, 'lia grueso') + lista(5, i => H.l(30 + i * 69.6, 126, 30 + i * 69.6, 138, 'lib fino') + H.t(30 + i * 69.6, 162, `${i * 60}`, 's hm')).join(''), 'vueltas')
        + H.f(fase(v.dia), H.g(170, 78, 1, lista(24, i => { const a = i * Math.PI / 12, b = a + Math.PI / 12 - 0.03, q = (r, t) => `${red(r * Math.sin(t), 1)} ${red(-r * Math.cos(t), 1)}`; return H.p(`M${q(34, a)} L${q(60, a)} A60 60 0 0 1 ${q(60, b)} L${q(34, b)} A34 34 0 0 0 ${q(34, a)} Z`, i < 6 || i > 17 ? 'azul' : 'oro'); }).join(''), 0, 'corona') + H.t(170, 84, '24 h', 'b') + H.t(170, 162, 'un día completo', 's hm'), 'dia');
    },
    lee: (v, c) => `$${R(v.m)}\\ \\text{min} = ${c.h}\\ \\text{h}\\ ${R(c.r)}\\ \\text{min}$`,
    dice: (v, c) => (v.m < 60 ? 'Todavía no se completa una vuelta.' : `${c.h} ${c.h === 1 ? 'vuelta completa' : 'vueltas completas'}${c.r ? ` y sobran ${c.r} minutos.` : ', sin que sobre nada.'}`),
  };
  // Una vuelta de reloj partida en diez décimas; e: horas enteras que ya van.
  M['nr-md-decimas'] = {
    alto: 184, v: { d: 1, e: 0 },
    mandos: { d: { et: 'Décimas de hora', min: 0, max: 9, paso: 1, cara: 'xy', en: v => [112 + 58 * Math.sin(v.d * Math.PI / 5), 94 - 58 * Math.cos(v.d * Math.PI / 5)], de: (x, y) => ((Math.atan2(x - 112, 94 - y) * 5 / Math.PI) + 10) % 10 } },
    calc: v => ({ m: v.d * 6 }),
    dib(v, K, c) {
      const P = (r, a) => [112 + r * Math.sin(a), 94 - r * Math.cos(a)];
      return H.noche(184) + H.c(112, 94, 74, 'gris') + H.c(112, 94, 69, 'monte') + torta(112, 94, 66, c01(v.d / 10), 'azul') + lista(10, i => H.l(...P(56, i * Math.PI / 5), ...P(68, i * Math.PI / 5), 'lib')).join('') + H.l(112, 94, ...P(58, v.d * Math.PI / 5), 'lio grueso') + H.c(112, 94, 4, 'oro')
        + H.t(326, 62, `${red(v.d, 1)} ${red(v.d, 1) === 1 ? 'décima' : 'décimas'}`, 'ha', 'end') + H.t(326, 98, `${R(c.m)} min`, 'b ho', 'end') + (v.e > 0.5 ? H.t(326, 134, `y ${R(v.e)} ${R(v.e) === 1 ? 'hora' : 'horas'} más`, 's hm', 'end') : '');
    },
    lee: (v, c) => `$${red(v.d / 10, 2)} \\cdot 60 = ${red(c.m, 1)}\\ \\text{min}$`,
    dice: v => (v.d === 1 ? '1 décima de hora: 6 minutos.' : v.d ? `${v.d} décimas de hora, de 6 minutos cada una.` : 'Arrastra la aguja: cada raya es una décima de hora.'),
  };
  // Una línea del tiempo de h0 a h1 (horas); el trineo va del minuto i al minuto i + t. ev: qué hay en el inicio.
  const lx = (v, t) => 24 + (t / 60 - v.h0) * 292 / (v.h1 - v.h0);
  M['nr-md-linea'] = {
    alto: 166, v: { h0: 7, h1: 12, i: 460, t: 0, atras: 0 },
    mandos: { t: { et: 'Minutos de camino', min: 0, max: 260, paso: 10, cara: 'h', en: v => [lx(v, v.i + v.t), 108], de: (x, y, v) => ((x - 24) * (v.h1 - v.h0) / 292 + v.h0) * 60 - v.i } },
    calc: v => ({ f: v.i + v.t }),
    dib(v, K, c) {
      const a = lx(v, v.i), b = lx(v, c.f);
      return H.noche(166) + nieve(100, 166) + H.l(24, 108, 316, 108, 'lin') + lista(v.h1 - v.h0 + 1, k => { const x = lx(v, (v.h0 + k) * 60); return H.l(x, 100, x, 116, 'lin') + tinta(x, 134, `${v.h0 + k}:00`, 's'); }).join('') + H.l(a, 108, b, 108, 'lia grueso') + H.c(a, 108, 6, 'rojo')
        + H.t(16, 28, v.atras > 0.5 ? `llegada ${hora(v.i)}` : `salida ${hora(v.i)}`, 'hr', 'start') + H.t(326, 28, hora(c.f), 'b ho', 'end') + H.t(326, 46, `${v.atras > 0.5 ? 'antes: ' : 'van: '}${dura(Math.abs(v.t))}`, 's ha', 'end') + perro(Math.min(306, Math.max(28, b - 4)), 99, 1.15, v.t * 0.12, 'barro', 'guia');
    },
    lee: (v, c) => `$\\text{${hora(v.i)}} ${v.t < 0 ? '-' : '+'} \\text{${dura(Math.abs(v.t))}} = \\text{${hora(c.f)}}$`,
    dice: (v, c) => (v.t ? `${dura(Math.abs(v.t))} ${v.atras ? 'antes eran' : 'después son'} las ${hora(c.f)}.` : 'Arrastra por la línea, primero las horas y luego los minutos.'),
  };
  M['nr-md-antes'] = { ...M['nr-md-linea'], v: { h0: 4, h1: 9, i: 495, t: 0, atras: 1 }, mandos: { t: { ...M['nr-md-linea'].mandos.t, et: 'Minutos hacia atrás', min: -240, max: 0 } } };
  // Un trineo a r km por hora sobre una pista de tot kilómetros; h: horas de camino.
  M['nr-md-paso'] = {
    alto: 170, v: { r: 12, h: 4, tot: 108, meta: 48 },
    mandos: { h: { et: 'Horas de camino', min: 0, max: 9, paso: 1, cara: 'h', en: v => [20 + v.h * v.r * 300 / v.tot, 116], de: (x, y, v) => (x - 20) * v.tot / 300 / v.r } },
    calc: v => ({ d: v.r * v.h }),
    dib(v, K, c) {
      const u = 300 / v.tot, n = Math.ceil(v.h - 0.001), xm = 20 + v.meta * u;
      return H.noche(170) + nieve(108, 170) + H.l(xm, 116, xm, 62, 'lin') + H.p(`M${red(xm, 1)} 62 l${xm > 290 ? -22 : 22} 8 l${xm > 290 ? 22 : -22} 8 Z`, 'rojo') + H.r(20, 112, 300, 8, 'gris2', 3) + lista(n, i => H.r(20 + i * v.r * u + 0.6, 112, Math.max(0, Math.min(1, v.h - i)) * v.r * u - 1.2 > 0 ? Math.min(1, v.h - i) * v.r * u - 1.2 : 0, 8, i % 2 ? 'azul' : 'oro', 2)).join('') + lista(n, i => (v.h - i < 0.3 ? '' : tinta(20 + (i + 0.5) * v.r * u, 140, `${v.h - i > 0.9 ? v.r : R((v.h - i) * v.r)}`, 's'))).join('')
        + trineo(Math.max(38, 20 + c.d * u - 50), 106, 0.6, v.h * 5, 2, 'paso') + H.t(16, 28, Math.abs(v.h - 0.5) < 0.01 ? '30 min' : `${R(v.h)} h`, 'b ho', 'start') + H.t(326, 28, `${R(c.d)} km`, 'b ha', 'end') + tinta(170, 160, `cada tramo: ${v.r} km en una hora`, 's');
    },
    lee: (v, c) => `$${v.r}\\ \\tfrac{\\text{km}}{\\text{h}} \\cdot ${v.h}\\ \\text{h} = ${c.d}\\ \\text{km}$`,
    dice: (v, c) => (c.d === v.meta ? 'Llegó a la bandera.' : c.d > v.meta ? 'Se pasó de la bandera.' : `Lleva ${c.d} km. Faltan ${v.meta - c.d} para la bandera.`),
  };
  // Lo que avanza en segundos algo que va a k km/h. q: las dos barras de la hora; s: segundos.
  M['nr-md-segundo'] = {
    alto: 178, v: { k: 18, s: 0, q: 1, m: 0, lib: 0 },
    mandos: { m: { et: 'Metros en un segundo', min: 0, max: 40, paso: 5, cara: 'h', en: v => [30 + v.m * 7, 142], de: x => (x - 30) / 7 } },
    calc: v => ({ m: v.lib ? v.m : v.k / 3.6 * v.s }),
    dib(v, K, c) {
      const x = 30 + c.m * 7;
      return H.noche(178) + H.f(v.q, H.r(30, 34, 280, 16, 'azul', 3) + H.r(30, 60, 280, 16, 'oro', 3) + lista(27, i => H.l(40 + i * 10, 34, 40 + i * 10, 76, 'lin fino')).join('') + H.t(30, 26, 'en una hora: 18 000 m', 's ha', 'start') + H.t(310, 92, 'una hora: 3 600 s', 's ho', 'end'), 'barras')
        + (v.lib ? H.t(326, 28, `viento: ${v.k} km/h`, 'ho', 'end') + lista(4, i => H.p(`M${red(Math.max(6, x - 70 + i * 6), 1)} ${64 + i * 14} q14 -7 28 0 t28 0`, 'lib')).join('') + H.g(x, 104, 1, lista(3, i => H.l(-9 * Math.cos(i * Math.PI / 3), -9 * Math.sin(i * Math.PI / 3), 9 * Math.cos(i * Math.PI / 3), 9 * Math.sin(i * Math.PI / 3), 'lia')).join(''), 0, 'copo') : perro(Math.max(24, x - 10), 136, 1, c.m * 0.9, 'barro', 'corre'))
        + H.l(30, 142, 310, 142, 'li') + H.l(30, 142, x, 142, 'lil grueso') + lista(9, i => H.l(30 + i * 35, 137, 30 + i * 35, 147, 'lib fino') + H.t(30 + i * 35, 168, `${i * 5}${i === 8 ? ' m' : ''}`, 's hm')).join('');
    },
    lee: v => `$${v.m}\\ \\tfrac{\\text{m}}{\\text{s}} \\cdot 3.6 = ${red(v.m * 3.6, 1)}\\ \\tfrac{\\text{km}}{\\text{h}}$`,
    dice: v => (v.m * 3.6 < v.k - 0.01 ? 'A ese paso el viento iría más lento.' : v.m * 3.6 > v.k + 0.01 ? 'A ese paso el viento iría más rápido.' : 'Eso avanza el copo en un solo segundo.'),
  };
  // La misma rapidez en dos reglas: metros por segundo arriba, kilómetros por hora abajo.
  M['nr-md-dosreglas'] = {
    alto: 180, v: { m: 3, otro: 25 },
    mandos: { m: { et: 'Metros por segundo', min: 1, max: 11, paso: 1, cara: 'h', en: v => [30 + v.m * 25.2, 92], de: x => (x - 30) / 25.2 } },
    calc: v => ({ k: v.m * 3.6 }),
    dib(v, K, c) {
      const x = 30 + v.m * 25.2, xo = 30 + v.otro * 7;
      return H.noche(180) + H.g(x, 62, 1, perro(0, 0, 1.15, v.m * 2, 'oro', 'zorro'), 0, 'arriba') + lista(12, i => H.l(30 + i * 25.2, 70, 30 + i * 25.2, 80, 'li fino')).join('') + H.l(30, 70, 310, 70, 'lio') + H.t(16, 28, `zorro: ${R(v.m)} m/s`, 'ho', 'start') + H.l(x, 70, x, 118, 'lil')
        + H.l(30, 118, 310, 118, 'lia') + lista(5, i => H.l(30 + i * 70, 112, 30 + i * 70, 124, 'lib fino') + H.t(30 + i * 70, 140, `${i * 10}`, 's hm')).join('') + H.t(326, 28, `${red(c.k, 1)} km/h`, 'b hl', 'end') + H.p(`M${xo} 122 l-7 12 h14 Z`, 'rojo') + H.t(xo, 166, `trineo: ${v.otro} km/h`, 'hr');
    },
    lee: (v, c) => `$${v.m} \\cdot 3.6 = ${red(c.k, 1)}\\ \\tfrac{\\text{km}}{\\text{h}}$`,
    dice: (v, c) => (c.k > v.otro ? 'A ese paso, el zorro le gana al trineo.' : 'A ese paso, el trineo va adelante.'),
  };
  M['nr-md-v3'] = hisVueltas([
    () => H.p('M50 40 Q46 14 78 18 Q92 0 120 12 Q150 4 156 24 Q180 26 172 44 Z', 'gris') + H.p('M118 44 L94 88 H112 L98 130 L140 78 H120 L134 44 Z', 'oro') + H.p('M0 140 H340 V180 H0 Z', 'hoja2') + nom(H.persona(264, 160, 1, { tela: 1, pelo: 'largo', mano: [-14, -54] }), 'cuenta') + H.t(214, 60, '1, 2, 3…', 'ho') + H.t(170, 172, '3 s · 340 m/s = 1 020 m', ''),
    () => H.p('M0 130 H340 V180 H0 Z', 'barro') + H.g(150, 126, 1.5, H.l(-24, -22, -46, -4, 'lio') + H.l(-20, -20, -34, 0, 'lio') + H.l(20, -22, 44, -6, 'lio') + H.l(16, -20, 34, 0, 'lio') + H.p('M-28 -26 Q-46 -30 -58 -44', 'lio') + H.p('M-30 -30 Q0 -36 24 -34 L26 -22 Q0 -14 -28 -20 Z', 'oro') + H.p('M20 -36 L32 -46 L46 -40 L48 -34 L30 -26 Z', 'oro') + H.c(38, -40, 1.6, 'negro') + lista(8, i => H.c(-20 + i * 5.6, -28 + (i % 3) * 3, 1.3, 'negro')).join(''), 0, 'guepardo') + H.t(326, 34, '100 km/h', 'b ho', 'end') + H.t(326, 54, 'casi 28 m/s', 's ha', 'end'),
    () => H.g(52, 80, 1, lista(12, i => H.l(38 * Math.cos(i * Math.PI / 6), 38 * Math.sin(i * Math.PI / 6), 48 * Math.cos(i * Math.PI / 6), 48 * Math.sin(i * Math.PI / 6), 'lio')).join('') + H.c(0, 0, 32, 'oro'), 0, 'sol') + H.l(108, 80, 262, 80, 'lio pun') + H.planeta(290, 80, 18, 'agua') + H.t(185, 66, '8 min 20 s', 'ho') + H.t(170, 162, '8 · 60 + 20 = 500 s', ''),
    () => H.g(100, 82, 1, H.c(0, 0, 50, 'agua') + H.p('M-34 -30 Q-10 -46 8 -32 Q2 -12 -14 -8 Q-34 -10 -34 -30 Z', 'hoja') + H.p('M4 2 Q26 -8 36 8 Q30 34 14 36 Q4 20 4 2 Z', 'hoja') + H.l(-50, 0, 50, 0, 'lib fino') + H.e(0, 0, 66, 13, 'brillo'), 0, 'tierra') + H.t(326, 66, '40 000 km', 'ha', 'end') + H.t(326, 88, 'en 24 horas', 'ho', 'end') + H.t(326, 124, 'casi 1 670 km/h', 'b', 'end'),
  ]);

  xpNarra('ari-medidas-3', {
    historia: simMira('nr-md-nome', 'Esta es la historia de una carrera **contra el reloj**, sobre la nieve.', {}, [
      ['Enero de 1925. En Nome, un pueblo de Alaska rodeado de hielo, hay niños muy enfermos.', {}],
      ['Es difteria. La medicina está lejos, y ningún barco puede entrar.', { pu: 0, ma: 1 }],
      ['Un tren la acerca hasta Nenana. Ahí se acaban las vías, y faltan 1\u00a0085 kilómetros.', { tr: 1, ru: 1 }],
      ['Veinte equipos de trineo, con unos 150 perros, se la van a pasar en relevos.', { ma: 0, ca: 1, w: 9 }],
      ['El mejor tiempo en ese camino es de nueve días. ¿Cuánto tardarán ellos?', { ca: 0, ma: 1, f: 0.25 }],
    ], 'Para saber si llegan a tiempo hay que contar **horas**, **minutos** y **rapidez**.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-md-relevo', 'Son unos **1\u00a0080\u00a0km** y hay 20 equipos. Arrastra el final del primer relevo hasta que salgan **20 iguales**.',
      { hasta: (c, v) => v.t === 54, sol: { t: 54 }, predice: { q: '¿Cuántos kilómetros le tocan a cada equipo?', ops: ['54', '20', '108'], bien: 0, porque: '1\u00a0080 ÷ 20 = 54. En la carrera real, unos hicieron más y otros menos.' } }, 'Repartir el camino es **dividir**. Ahora, a medir el tiempo.')),
    ideas: [
      ['De 60 en 60', ['md-bloques-hora'],
        simMira('nr-md-discos', 'El tiempo no va de 10 en 10, como los metros. Va de **60 en 60**.', { m: 20 }, [
          ['Un minuto son 60 segundos, y 60 minutos llenan una hora.', { m: 60 }, '$60\\ \\text{min} = 1\\ \\text{h}$'],
          ['Con 90 minutos se llena una vuelta y sobran 30.', { m: 90 }, '$90 = 60 + 30$'],
          ['Con 150 se llenan dos vueltas y sobran 30: son 2 horas y 30 minutos.', { m: 150 }, '$150 = 2 \\cdot 60 + 30$'],
          ['Y 24 horas completan un día.', { dia: 1 }, '$1\\ \\text{día} = 24\\ \\text{h}$'],
        ], 'De minutos a horas: **divide entre 60**. Lo que sobra queda en minutos.'),
        xpLazo('ari-operar-3', simHaz('nr-md-discos', 'Un relevo duró **3\u00a0h 15\u00a0min**. Arrastra hasta marcar ese tiempo.',
          { v: { m: 60 }, hasta: (c, v) => v.m === 195, sol: { m: 195 }, predice: { q: '¿Cuántos minutos son?', ops: ['315', '195', '180'], bien: 1, porque: '3 · 60 = 180, y 15 más son 195. Con 315, la hora tendría 100 minutos.' } }, 'De horas a minutos: **multiplica por 60** y suma los minutos sueltos.'))],
      ['Horas con decimales', ['md-dial-hora'],
        simMira('nr-md-decimas', 'En un informe se lee **2.5 horas**. ¿Son 2 horas y 5 minutos?', { d: 0 }, [
          ['La primera cifra después del punto cuenta décimas de hora. Cada décima dura 6 minutos.', { d: 1 }, '$60 \\div 10 = 6$'],
          ['Cinco décimas son media vuelta: 30 minutos.', { d: 5 }, '$0.5 \\cdot 60 = 30$'],
          ['Entonces, 2.5 horas son 2 horas y 30 minutos.', { e: 2 }, '$2.5\\ \\text{h} = 2\\ \\text{h}\\ 30\\ \\text{min}$'],
          ['Al revés se divide: 45 minutos son 0.75 de hora.', { d: 7.5, e: 0 }, '$45 \\div 60 = 0.75$'],
        ], 'Los decimales de una hora van **por 60**.'),
        xpLazo('ari-decimales-1', simHaz('nr-md-decimas', 'Un relevo duró **1.7\u00a0h**. La hora entera ya está: arrastra **la aguja** hasta las décimas que faltan.',
          { v: { d: 1, e: 1 }, hasta: (c, v) => v.d === 7, sol: { d: 7 }, predice: { q: '¿Cuánto tiempo es 1.7\u00a0h?', ops: ['1\u00a0h 70\u00a0min', '1\u00a0h 42\u00a0min', '1\u00a0h 7\u00a0min'], bien: 1, porque: '0.7 · 60 = 42. Son siete décimas de 6 minutos cada una.' } }, '1.7\u00a0h **no** es 1\u00a0h 7\u00a0min: son 1\u00a0h 42\u00a0min.'))],
      ['Sumar tiempos', ['md-linea-llegada'],
        simMira('nr-md-linea', 'Un equipo sale a las **7:40** y corre **3\u00a0h 35\u00a0min**. ¿A qué hora llega?', {}, [
          ['Primero, las horas enteras. De 7:40, tres horas después son las 10:40.', { t: 180 }, '$\\text{7:40} + 3\\ \\text{h} = \\text{10:40}$'],
          ['Faltan 35 minutos. Con 20 llegas a la hora en punto: las 11:00.', { t: 200 }, '$35 = 20 + 15$'],
          ['Y quedan 15: llega a las 11:15.', { t: 215 }],
          ['Con la cuenta sale igual: 75 minutos son 1 hora y 15.', {}, '$40 + 35 = 75 = 60 + 15$'],
        ], 'Si los minutos pasan de 59, saca **60** y suma **una hora**.'),
        xpLazo('ari-operar-2', simHaz('nr-md-linea', 'Otro equipo sale a las **6:50** y corre **2\u00a0h 40\u00a0min**. Arrastra hasta la hora de llegada.',
          { v: { h0: 6, h1: 12, i: 410, t: 0 }, hasta: (c, v) => v.t === 160, sol: { t: 160 }, predice: { q: '¿A qué hora llega?', ops: ['8:90', '9:30', '9:10'], bien: 1, porque: '50 + 40 son 90 minutos: 1 hora y 30. Por eso se pasa de las 8 a las 9.' } }, 'Un reloj nunca marca 8:90: esos 90 minutos traen **una hora** adentro.'))],
      ['Restar tiempos', ['md-reloj-antes'],
        simMira('nr-md-antes', 'La caja debe llegar a las **8:15** y el tramo toma **2\u00a0h 40\u00a0min**. ¿A qué hora hay que salir?', {}, [
          ['Se camina hacia atrás. Dos horas antes son las 6:15.', { t: -120 }],
          ['Quedan 40 minutos. Con 15 llegas a las 6:00.', { t: -135 }, '$40 = 15 + 25$'],
          ['Y 25 más hacia atrás: hay que salir a las 5:35.', { t: -160 }],
          ['Con la cuenta: como a 15 no le alcanza para 40, cambia una hora por 60 minutos.', {}, '$\\text{8:15} = 7\\ \\text{h}\\ 75\\ \\text{min}$'],
        ], 'Si faltan minutos, pide prestada **una hora**: vale **60**, no 100.'),
        simHaz('nr-md-antes', 'Un equipo llegó a las **10:10** después de correr **3\u00a0h 30\u00a0min**. Arrastra **hacia atrás** hasta la salida.',
          { v: { h0: 6, h1: 11, i: 610, t: 0, atras: 1 }, hasta: (c, v) => v.t === -210, sol: { t: -210 }, predice: { q: '¿A qué hora salió?', ops: ['7:40', '6:80', '6:40'], bien: 2, porque: '10:10 es lo mismo que 9\u00a0h 70\u00a0min. Al quitar 3\u00a0h 30\u00a0min quedan 6:40.' } }, 'Revisa sumando: 6:40 más **3\u00a0h 30\u00a0min** da 10:10.')],
      ['Rapidez', ['md-rapidez-hora'],
        simMira('nr-md-paso', 'Un trineo recorre **48\u00a0km en 4 horas**. ¿Qué tan rápido va?', { h: 4 }, [
          ['Reparte el camino entre las horas: a cada una le tocan 12 kilómetros.', { h: 4 }, '$48 \\div 4 = 12\\ \\tfrac{\\text{km}}{\\text{h}}$'],
          ['Eso es la rapidez: cuánto avanza en cada hora.', { h: 1 }],
          ['Con ella sabes la distancia. En 3 horas avanza tres tramos.', { h: 3 }, '$12 \\cdot 3 = 36\\ \\text{km}$'],
          ['Y también el tiempo. Para 60 kilómetros necesita cinco horas.', { h: 5 }, '$60 \\div 12 = 5\\ \\text{h}$'],
          ['Si hace 6 kilómetros en 30 minutos, en la hora completa hace el doble: 12.', { h: 0.5 }, '$6 \\cdot 2 = 12\\ \\tfrac{\\text{km}}{\\text{h}}$'],
        ], '**Rapidez** = distancia ÷ tiempo.'),
        xpLazo('alg-12f', simHaz('nr-md-paso', 'Este trineo va a **11\u00a0km/h** y la bandera está a **77\u00a0km**. Arrástralo hasta ella.',
          { v: { r: 11, h: 1, tot: 99, meta: 77 }, hasta: c => c.d === 77, sol: { h: 7 }, predice: { q: '¿Cuántas horas tarda?', ops: ['7', '66', '88'], bien: 0, porque: 'Cada hora avanza 11\u00a0km: 77 ÷ 11 = 7. Restar 77 − 11 solo quita una hora.' } }, 'Tiempo = distancia ÷ rapidez: cuántos **tramos** de una hora caben.'))],
      ['De km/h a m/s', ['md-puente-vel'],
        simMira('nr-md-segundo', 'Un perro corre a **18\u00a0km/h**. ¿Cuántos metros avanza en un segundo?', {}, [
          ['En una hora son 18\u00a0000 metros. Y una hora tiene 3\u00a0600 segundos.', {}],
          ['Se reparten: a cada segundo le tocan 5 metros.', { s: 1 }, '$18\\,000 \\div 3\\,600 = 5\\ \\tfrac{\\text{m}}{\\text{s}}$'],
          ['Es lo mismo que dividir 18 entre 3.6, porque 3\u00a0600 ÷ 1\u00a0000 = 3.6.', { s: 2 }, '$18 \\div 3.6 = 5$'],
          ['Al revés, de metros por segundo a kilómetros por hora, se multiplica.', { s: 4 }, '$5 \\cdot 3.6 = 18$'],
        ], 'De km/h a m/s: **÷ 3.6**. De m/s a km/h: **· 3.6**.'),
        simHaz('nr-md-segundo', 'En una tormenta de nieve, el viento va a **108\u00a0km/h**. Arrastra el copo hasta donde llega en **un segundo**.',
          { v: { k: 108, s: 1, q: 0, m: 5, lib: 1 }, hasta: (c, v) => v.m === 30, sol: { m: 30 }, predice: { q: '¿Cuántos metros avanza en un segundo?', ops: ['108', '30', '389'], bien: 1, porque: '108 ÷ 3.6 = 30. En un segundo avanza mucho menos que en una hora.' } }, 'En m/s el número es **más pequeño**: un segundo es muy corto.')],
    ],
    errorJuegos: ['md-mas-rapido'],
    aparece: simMira('nr-md-v3', 'Tiempo y rapidez aparecen **en todas partes**.', {}, [
      ['Ves un rayo y oyes el trueno 3 segundos después: cayó a un kilómetro, más o menos.', {}],
      ['Un guepardo alcanza unos 100 kilómetros por hora: casi 28 metros en cada segundo.', { s: 1 }],
      ['La luz del Sol tarda 8 minutos y 20 segundos en llegar: 500 segundos.', { s: 2 }],
      ['En el ecuador, la Tierra te lleva girando a casi 1\u00a0670 kilómetros por hora.', { s: 3 }, '$40\\,000 \\div 24 \\approx 1\\,670$'],
    ], 'Con dos de tres —**distancia, tiempo, rapidez**— sale la que falta.'),
    error: simHaz('nr-md-dosreglas', 'Error común: «25 es más que 8, gana el de **25**». Un zorro corre a **8\u00a0m/s** y un trineo a 25\u00a0km/h. Arrastra el zorro hasta 8.',
      { hasta: (c, v) => v.m === 8, sol: { m: 8 }, predice: { q: '¿Quién va más rápido?', ops: ['El trineo', 'El zorro', 'Van igual'], bien: 1, porque: '8 · 3.6 = 28.8\u00a0km/h, y eso es más que 25.' } }, 'Antes de comparar, pasa todo a la **misma unidad**.'),
    problema: simHaz('nr-md-linea', 'Un equipo sale a las **6:20** y le faltan **35\u00a0km**. Va a **10\u00a0km/h**. Arrastra hasta su hora de llegada.',
      { v: { h0: 6, h1: 11, i: 380, t: 0 }, hasta: (c, v) => v.t === 210, sol: { t: 210 }, predice: { q: '¿A qué hora llega?', ops: ['9:50', '10:10', '9:25'], bien: 0, porque: '35 ÷ 10 = 3.5\u00a0h, o 3\u00a0h 30\u00a0min. Desde las 6:20 se llega a las 9:50.' } }, 'Primero el tiempo (**3.5\u00a0h**), luego en minutos, y al final la suma.'),
    final: simMira('nr-md-nome', 'Volvamos a la nieve. Ya puedes **medir la carrera**.', { pu: 0, ca: 1, w: 0 }, [
      ['El primer relevo hace 84 kilómetros de noche, a más de 40 grados bajo cero.', { w: 7 }],
      ['Leonhard Seppala y su perro Togo hacen 146, el más largo, con un trozo sobre el mar congelado.', { hi: 1, w: 15 }],
      ['Gunnar Kaasen, con Balto, hace los últimos 85. Llegan el 2 de febrero, antes del amanecer.', { ca: 0, ma: 1, tr: 1, ru: 1, f: 1 }],
      ['En total, 127 horas y media. No fueron nueve días: fueron cinco y un poco más.', {}, '$127.5 = 5 \\cdot 24 + 7.5$'],
      ['Con descansos y tormentas, unos 8.5 kilómetros en cada hora.', {}, '$1\\,085 \\div 127.5 \\approx 8.5\\ \\tfrac{\\text{km}}{\\text{h}}$'],
      ['Llegó sin un solo frasco roto, y ayudó a controlar la epidemia.', { ma: 0, pu: 1, sa: 1 }],
    ], 'Tardaron **5 días y 7.5 horas**. El mejor tiempo anterior era de nueve días.'),
    cierre: 'El tiempo va de 60 en 60, y la rapidez dice cuánto se avanza en cada hora o en cada segundo.',
  });
}
;
//#archivo js/explora-ari-conjuntos.js
// Aritmética · «Conjuntos» contado con historias (spec 2026-12-27-aritmetica-narrada): Praga y Plutón (alg-0a), Viena y los
// grupos sanguíneos (alg-0b), Londres y la primera foto en color (alg-0c). Cada lección va con xpNarra (js/explora-molde.js), que
// reparte los ejercicios de js/courses/aritmetica-conjuntos.js entre las ideas. Los ejemplos son propios: no repiten los de los
// ejercicios, la evaluación ni el gimnasio. Reemplaza las explicaciones viejas de alg-0a, alg-0b y alg-0c (este archivo carga después).
{
  const N = x => Math.round(x), cl = x => Math.max(0, Math.min(1, x));

  // ============================================================================================== alg-0a · el día que Plutón salió
  // Praga, 2006. El conjunto de los planetas P pierde un elemento. La fila de cuerpos, el lazo y la regla son la misma figura siempre.
  const H = HIS, M = SIM.modelos, c01 = cl;
  const CUERPOS = [['Mercurio', 5, 'gris'], ['Venus', 8, 'barro'], ['Tierra', 9, 'azul'], ['Marte', 6, 'rojo'], ['Júpiter', 17, 'barro2'], ['Saturno', 13, 'oro', 1], ['Urano', 11, 'vidrio'], ['Neptuno', 11, 'agua'], ['Plutón', 4, 'papel'], ['Eris', 4, 'gris']];
  const PX = i => 32 + i * 30.6, astro = (i, x, y, s = 1) => H.planeta(x, y, CUERPOS[i][1] * s, CUERPOS[i][2], CUERPOS[i][3]);
  // La votación: gente con tarjeta en alto (voto), los cuerpos arriba, e: aparece Eris, fuera: Plutón se aparta.
  M['nr-cj-praga'] = {
    alto: 184, v: { gente: 1, voto: 0, e: 0, q: 0, fuera: 0, regla: 0, enano: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(184) + H.suelo(134, 184);
      s += CUERPOS.slice(0, 8).map((q, i) => H.f(1, astro(i, 26 + i * 28, 40, 0.72), `astro${i}`)).join('');
      s += H.f(1 - v.fuera * 0.35, astro(8, 254 + v.fuera * 30, 40 + v.fuera * 46, 1.3), 'pluton') + H.t(254 + v.fuera * 30, 60 + v.fuera * 46, 'Plutón', 's ho');
      s += H.f(v.e, astro(9, 312, 40, 1.3) + H.t(312, 60, 'Eris', 's hr'), 'eris') + H.f(v.q, H.t(170, 88, '¿planeta?', 'B ho'), 'duda');
      s += H.f(v.regla, H.t(120, 88, 'P = 8 planetas', 'hl'), 'ocho') + H.f(v.enano, H.r(238, 66, 92, 48, 'velo2', 20) + H.t(284, 128, 'planetas enanos', 's ha'), 'enanos');
      s += [44, 107, 170, 233, 296].map((x, i) => H.persona(x, 179, 0.8, { tela: i % 3 + 1, piel: i % 2 + 1, pelo: ['corto', 'largo', 'barba'][i % 3], mano: [12, -30 - 40 * v.voto] }).replace('data-xk="persona"', `data-xk="p${i}"`)
        + H.f(v.voto * v.gente, H.r(x + 3, 179 - 0.8 * (30 + 40 * v.voto) - 18, 13, 16, 'oro', 2), `tarjeta${i}`)).join('');
      return s;
    },
  };
  // Los cuerpos en fila, del más cercano al más lejano del Sol. k: hasta cuál llega el lazo.
  M['nr-cj-fila'] = {
    alto: 150, v: { k: 1 },
    mandos: { k: { et: 'Hasta dónde llega el lazo', min: 1, max: 10, paso: 1, cara: 'h', en: v => [Math.min(326, PX(v.k - 1) + 16), 76], de: x => (x - 16 - PX(0)) / 30.6 + 1 } },
    calc: v => ({ n: N(v.k) }),
    dib: (v, K) => H.noche(150) + H.r(PX(0) - 20, 40, PX(v.k - 1) - PX(0) + 36, 72, 'velo2', 26) + CUERPOS.map((q, i) => astro(i, PX(i), 76, 0.95).replace('data-xk="planeta"', `data-xk="ast${i}"`) + H.t(PX(i), i % 2 ? 30 : 130, q[0], `s ${i < v.k - 0.5 ? 'hl' : 'hm'}`)).join(''),
    lee: v => `$n(P) = ${N(v.k)}$`, dice: v => `${N(v.k) === 1 ? 'Va' : 'Van'} ${N(v.k)} adentro. El último que entró es ${CUERPOS[N(v.k) - 1][0]}.`,
  };
  // El límite de tamaño: barras de mayor a menor; k deja pasar las k más grandes.
  const TAM = [['Tierra', 12756], ['Venus', 12104], ['Marte', 6792], ['Mercurio', 4879], ['Luna', 3475], ['Plutón', 2377], ['Eris', 2326]];
  const TY = k => 23 + k * 23;
  M['nr-cj-corte'] = {
    alto: 200, v: { k: 4 },
    mandos: { k: { et: 'Dónde va el límite', min: 1, max: 7, paso: 1, cara: 'v', en: v => [318, TY(v.k) + 1], de: (x, y) => (y - 24) / 23 } },
    calc: v => ({ k: N(v.k) }),
    dib: (v, K) => TAM.map(([t, d], i) => K.t(74, TY(i) + 17, t, `s ${i < v.k - 0.5 ? '' : 'tm'}`, 'end') + K.r(82, TY(i) + 5, d / 12756 * 150, 14, i < v.k - 0.5 ? 'fa' : 'fn', 4) + K.t(90 + d / 12756 * 150, TY(i) + 17, d.toLocaleString('en-US').replace(',', ' '), 's tm', 'start')).join('') + K.l(16, TY(v.k) + 1, 308, TY(v.k) + 1, 'lf d'),
    lee: v => `$n = ${N(v.k)}$`,
    dice: v => (N(v.k) === 7 ? 'Pasan los siete, también Eris.' : `El límite cae entre ${TAM[N(v.k) - 1][0]} y ${TAM[N(v.k)][0]}.`),
  };
  // Las tres preguntas de 2006 para un cuerpo. Se desliza de uno a otro.
  const EX = [['la Luna', 3.2, 'gris', [0, 1, 0]], ['Ceres', 2, 'piedra', [1, 1, 0]], ['Plutón', 4, 'papel', [1, 1, 0]], ['Neptuno', 11, 'agua', [1, 1, 1]], ['el Halley', 2, 'vidrio', [1, 0, 0]]];
  const PREG = ['gira alrededor del Sol', 'es redondo', 'limpió su órbita'];
  const examen = (v, K) => {
    const i = Math.max(0, Math.min(4, N(v.i))), q = EX[i], pasa = q[3].every(Boolean);
    let s = H.noche(190) + EX.map((o, j) => H.planeta(46 + j * 62, 42, o[1] * 1.3 + 2, o[2]).replace('data-xk="planeta"', `data-xk="ex${j}"`) + H.t(46 + j * 62, 74, o[0], `s ${j === i ? 'ho' : 'hm'}`)).join('') + `<circle class="hi lio pun" cx="${46 + v.i * 62}" cy="42" r="24"/>`;
    s += PREG.map((t, j) => H.f(v.n > j - 0.5 + 1e-6 ? 1 : 0.0, H.t(60, 104 + j * 22, t, '', 'start') + H.t(292, 104 + j * 22, q[3][j] ? 'sí' : 'no', q[3][j] ? 'hl' : 'hr'), `preg${j}`)).join('');
    return s + H.f(Math.abs(v.i - i) < 0.02 ? v.f : 0, H.t(170, 178, `${q[0]} ${pasa ? '∈' : '∉'} P`, `B ${pasa ? 'hl' : 'hr'}`), 'veredicto');
  };
  M['nr-cj-examen'] = {
    alto: 190, v: { i: 0, n: 2, f: 0 },
    mandos: { i: { et: 'Qué cuerpo se examina', min: 0, max: 4, paso: 1, cara: 'h', en: v => [46 + v.i * 62, 42], de: x => (x - 46) / 62 } },
    calc: v => ({ pasa: EX[N(v.i)][3].every(Boolean) }), dib: examen, lee: v => (v.f > 0.5 ? '' : `$P = \\{x : x \\text{ cumple las tres}\\}$`),
    dice: (v, c) => (c.pasa ? 'Tres veces sí: pertenece.' : `Aquí falla: «${PREG[EX[N(v.i)][3].indexOf(0)]}».`),
  };
  // Distancia al Sol (en veces la de la Tierra): la regla x ≤ k recorta la fila y la lista entre llaves se escribe sola.
  const UA = [['Mercurio', 0.39], ['Venus', 0.72], ['Tierra', 1], ['Marte', 1.52], ['Júpiter', 5.2]], ux = d => 40 + d * 50;
  M['nr-cj-lejos'] = {
    alto: 176, v: { d: 0.5, lista: 1 },
    mandos: { d: { et: 'Hasta qué distancia', min: 0.5, max: 5.5, paso: 0.5, cara: 'h', en: v => [ux(v.d), 62], de: x => (x - 40) / 50 } },
    calc: v => ({ e: UA.filter(q => q[1] <= v.d).map(q => q[0]) }),
    dib(v, K, c) {
      const e = UA.filter(q => q[1] <= v.d).map(q => q[0]);
      return H.noche(176) + H.c(17, 62, 14, 'oro') + H.r(34, 30, Math.max(0, ux(v.d) - 34), 64, 'velo2', 8) + H.l(ux(v.d), 24, ux(v.d), 100, 'lil')
        + UA.map((q, i) => astro(i, ux(q[1]), 62, i === 4 ? 0.8 : 0.7).replace('data-xk="planeta"', `data-xk="ua${i}"`)).join('') + [1, 2, 3, 4, 5].map(k => H.l(ux(k), 102, ux(k), 108) + H.t(ux(k), 122, k, 's hm')).join('')
        + H.f(v.lista, H.t(170, 148, e.length > 3 ? `{${e.slice(0, 3).join(', ')},` : `{${e.join(', ')}}`, 'hl') + H.t(170, 168, e.length > 3 ? `${e.slice(3).join(', ')}}` : '', 'hl'), 'lista');
    },
    lee: v => `$\\{x : x \\text{ está a } ${v.d} \\text{ o menos}\\}$`, dice: (v, c) => (c.e.length ? c.e.length === 1 ? `Con ese tope entra 1: es ${c.e[0]}.` : `Con ese tope entran ${c.e.length}: el último es ${c.e.at(-1)}.` : 'Con ese tope no entra ninguno todavía.'),
  };
  // Una palabra o un año letra por letra: arriba lo escrito, abajo el conjunto, donde lo repetido no vuelve a entrar.
  M['nr-cj-letras'] = {
    alto: 170, v: { w: 'PLANETA', k: 0 },
    mandos: { k: { et: 'Hasta qué letra vas', min: 0, max: 8, paso: 1, cara: 'h', en: v => [34 + v.k * 34, 62], de: x => (x - 34) / 34, limita: v => v.k <= v.w.length } },
    calc: v => ({ e: [...new Set([...v.w].slice(0, N(v.k)))] }),
    dib(v, K) {
      const l = [...v.w], k = N(v.k), e = [...new Set(l.slice(0, k))];
      return K.l(34, 62, 34 + l.length * 34, 62, 'lm') + l.map((t, i) => K.f(i < k ? 1 : 0.4, K.r(36 + i * 34, 18, 30, 32, l.indexOf(t) < i && i < k ? 'fn' : 'fa', 7) + K.t(51 + i * 34, 40, t, 'b'))).join('')
        + K.r(14, 88, 312, 64, 'fg', 32) + e.map((t, i) => K.c(170 + (i - (e.length - 1) / 2) * 38, 120, 15, 'fc') + K.t(170 + (i - (e.length - 1) / 2) * 38, 125, t, 'b')).join('');
    },
    lee: (v, c) => `$n = ${c.e.length}$`,
    dice(v, c) { const k = Math.min(v.w.length, N(v.k)), t = v.w[k - 1]; return !k ? 'Arrastra: cada letra intenta entrar al conjunto.' : v.w.indexOf(t) < k - 1 ? `La ${t} ya estaba: el conjunto no crece.` : `Entra la ${t}. ${c.e.length === 1 ? 'Va 1 elemento' : `Van ${c.e.length} elementos`} en ${k} ${k === 1 ? 'letra' : 'letras'}.`; },
  };
  // Venus de madrugada y de tarde: dos nombres, un cuerpo (j los junta).
  M['nr-cj-lucero'] = {
    alto: 180, v: { a: 1, b: 0, j: 0, m: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib: v => H.noche(180) + H.suelo(128, 180) + H.l(170, 128, 170, 34, 'li pun') + H.f(1 - v.j, H.t(84, 118, 'madrugada', 's hm') + H.t(256, 118, 'tarde', 's hm'), 'horas')
      + H.f(v.a, H.planeta(84 + 86 * v.j, 62, 9, 'oro') + H.t(84 + 86 * v.j, 90, v.j > 0.5 ? 'Venus' : 'lucero del alba', 's ho'), 'alba') + H.f(v.b * (1 - v.j * 0.999), H.planeta(256 - 86 * v.j, 62, 9, 'oro') + H.f(1 - v.j, H.t(256, 90, 'lucero vespertino', 's ho'), 'tt'), 'tarde')
      + H.f(v.m, H.planeta(250, 62, 7, 'rojo') + H.t(250, 90, 'Marte', 's hr'), 'marte') + H.t(170, 160, v.m > 0.5 ? '{Venus, Marte} = {Marte, Venus}' : v.j > 0.5 ? '{Venus}' : v.b > 0.5 ? '{lucero del alba, lucero vespertino}' : '', 'hl'),
  };
  // El año cuyas cifras no se repiten.
  M['nr-cj-anio'] = {
    alto: 172, v: { y: 2006 },
    mandos: { y: { et: 'El año', min: 2006, max: 2015, paso: 1, cara: 'h', en: v => [38 + (v.y - 2006) * 29.4, 150], de: x => (x - 38) / 29.4 + 2006 } },
    calc: v => ({ e: [...new Set(String(N(v.y)))] }),
    dib(v, K) {
      const l = [...String(N(v.y))], e = [...new Set(l)];
      return l.map((t, i) => K.r(96 + i * 38, 10, 34, 38, l.indexOf(t) < i ? 'fn' : 'fa', 7) + K.t(113 + i * 38, 36, t, 'B')).join('') + K.r(60, 64, 220, 56, 'fg', 28)
        + e.map((t, i) => K.c(170 + (i - (e.length - 1) / 2) * 42, 92, 16, 'fc') + K.t(170 + (i - (e.length - 1) / 2) * 42, 98, t, 'b')).join('') + K.l(38, 150, 303, 150, 'lm');
    },
    lee: (v, c) => `$\\{${c.e.join(', ')}\\} \\quad n = ${c.e.length}$`, dice: (v, c) => `${N(v.y)} tiene 4 cifras y ${c.e.length} ${c.e.length === 1 ? 'elemento' : 'elementos'}.`,
  };
  M['nr-cj-v0a'] = hisVueltas([
    () => ['A', 'C', 'G', 'T'].map((t, i) => H.c(62 + i * 72, 64, 24, ['azul', 'oro', 'verde', 'rojo'][i]) + `<text class="xt tinta B" x="${62 + i * 72}" y="70" style="text-anchor:middle">${t}</text>`).join('') + H.adn(50, 130, 240, 14),
    () => ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'].map((t, i) => H.r(24 + (i % 5) * 60, 34 + (i / 5 | 0) * 58, 52, 50, 'papel', 6) + `<text class="xt tinta b" x="${50 + (i % 5) * 60}" y="${65 + (i / 5 | 0) * 58}" style="text-anchor:middle">${t}</text>`).join('') + H.t(170, 172, '… hasta 118', 's hm'),
    () => H.suelo(120, 180) + H.p('M118 120 V60 Q118 48 130 48 H210 Q222 48 222 60 V120 Z', 'gris2') + [0, 1, 2].map(i => H.r(130, 58 + i * 20, 80, 14, 'papel', 4) + H.c(139, 65 + i * 20, 4, ['azul', 'oro', 'rojo'][i])).join('') + H.persona(66, 164, 1, { tela: 2, pelo: 'largo', mano: [30, -48] }) + H.persona(276, 164, 1, { tela: 1, piel: 2, mano: [-30, -48] }),
    () => H.suelo(112, 180, 'agua2') + H.barco(82, 116, 0.8) + ['Magdalena', 'Cauca', 'Atrato'].map((t, i) => H.r(170, 26 + i * 28, 130, 22, 'papel', 5) + `<text class="xt tinta" x="235" y="${42 + i * 28}" style="text-anchor:middle">${t}</text>`).join(''),
  ]);

  xpNarra('alg-0a', {
    historia: simMira('nr-cj-praga', 'Esta es la historia de un conjunto que **perdió un elemento** en una votación.', {}, [
      ['Praga, 24 de agosto de 2006. Cientos de astrónomos van a decidir qué es un planeta.', {}],
      ['Suena raro, pero la palabra se usaba desde la antigüedad y nadie había votado una regla.', { voto: 0.4 }],
      ['El problema se llama Eris: un mundo helado, descubierto un año antes, casi igual a Plutón.', { e: 1, voto: 0 }],
      ['Si Plutón es planeta, ¿por qué Eris no? Sin una regla, cada quien contesta lo que quiere.', { q: 1 }],
      ['Votan. Esa tarde Plutón queda afuera, aunque en él nada cambió. ¿Qué cambió entonces?', { voto: 1, q: 0, fuera: 1 }],
    ], 'Lo que cambió fue la **regla** de un conjunto.'),
    recuerda: simHaz('nr-cj-fila', 'Empieza con algo que ya sabes: **contar**. Agranda el lazo hasta encerrar los planetas de hoy.',
      { v: { k: 1 }, hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: '¿Cuántos planetas quedaron?', ops: ['8', '9', '10'], bien: 0, porque: 'De Mercurio a Neptuno son 8. Plutón y Eris quedan afuera del lazo.' } }, 'Un lazo que encierra cosas: eso es, dibujado, un conjunto.'),
    ideas: [
      ['Juntar cosas', ['cj-lonchera'],
        simMira('nr-cj-fila', 'Lo que encierra el lazo es un **conjunto**. Cada cosa de adentro, un **elemento**.', { k: 1 }, [
          ['Un conjunto es una colección de cosas. Aquí empieza con una sola: Mercurio.', {}],
          ['Entran Venus, la Tierra y Marte. Ya son cuatro elementos: los rocosos.', { k: 4 }],
          ['Al conjunto se le pone una letra mayúscula y su lista va entre llaves.', {}, '$R = \\{\\text{Mercurio}, \\text{Venus}, \\text{Tierra}, \\text{Marte}\\}$'],
          ['Con ocho elementos está completo el conjunto P, el de los planetas.', { k: 8 }, '$n(P) = 8$'],
        ], 'Conjunto: una colección. Se nombra con mayúscula y sus **elementos** van entre llaves.'),
        xpHaz('conjunto', 'Arma el conjunto G de los planetas **gigantes**, todos más anchos que tres Tierras. Arrastra solo esos.',
          { nombre: 'G', items: ['Júpiter', 'Marte', 'Saturno', 'Venus', 'Urano', 'Neptuno'], meta: ['Júpiter', 'Saturno', 'Urano', 'Neptuno'], pista: 'Venus y Marte son más pequeños que la Tierra.' }, 'G tiene cuatro elementos: Júpiter, Saturno, Urano y Neptuno.')],
      ['¿Está bien definido?', ['cj-bien-definido'],
        simMira('nr-cj-corte', 'Antes de 2006 muchos decían: «un planeta es algo **grande**». Pruébalo.', { k: 4 }, [
          ['Estos son los diámetros, en kilómetros. ¿Desde dónde es «grande»?', {}],
          ['Alguien puede cortar aquí. Quedan cuatro.', { k: 4 }],
          ['Otra persona corta más abajo y le entra la Luna. Ya son cinco.', { k: 5 }],
          ['Dos personas, dos listas: con «grande» no hay conjunto.', { k: 3 }],
          ['En cambio, «mide más de 4 000 km» da siempre la misma lista.', { k: 4 }, '$x > 4000$'],
        ], 'Está **bien definido** si dos personas cualesquiera hacen la misma lista.'),
        simHaz('nr-cj-corte', '¿Habrá un límite de tamaño que deje a Plutón **adentro** y a Eris **afuera**? Búscalo.',
          { v: { k: 3 }, hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Existe ese límite?', ops: ['No hay', 'Sí: 2 350 km', 'Sí: 3 000 km'], bien: 1, porque: 'Cabe entre 2 326 y 2 377 km. Es una regla clara, pero ¿por qué justo ahí?' } }, 'Una regla puede ser **clara** y parecer caprichosa. Por eso buscaron otra.')],
      ['Pertenecer', ['cj-pertenece'],
        simMira('nr-cj-examen', 'La regla de 2006 tiene **tres preguntas**. Hay que responder sí a todas.', { i: 0, n: -1 }, [
          ['Primera: ¿gira alrededor del Sol? La Luna gira alrededor de la Tierra: no.', { n: 0 }],
          ['Con un «no» basta. Se escribe con una raya que lo tacha.', { f: 1 }, '$\\text{Luna} \\notin P$'],
          ['Segunda: ¿es redondo? El cometa Halley parece una papa: afuera.', { i: 4, n: 1 }, '$\\text{Halley} \\notin P$'],
          ['Tercera: ¿limpió su órbita? Neptuno manda en la suya: adentro.', { i: 3, n: 2 }, '$\\text{Neptuno} \\in P$'],
          ['Se lee «Neptuno pertenece a P». Primero el elemento, después el conjunto.', {}, '$x \\in P$'],
        ], '$\\in$ se lee «pertenece a»; $\\notin$, «no pertenece a».'),
        simHaz('nr-cj-examen', 'Ahora examina tú. Lleva el aro hasta un cuerpo que diga **sí tres veces**.',
          { v: { i: 0, n: 2 }, hasta: (c, v) => v.i === 3, sol: { i: 3 }, predice: { q: '¿Cuál cumple todo?', ops: ['Ceres', 'Plutón', 'Neptuno'], bien: 2, porque: 'Ceres y Plutón fallan en la misma: comparten su órbita con muchos otros cuerpos.' } }, 'Plutón cumple dos de tres. Por eso $\\text{Plutón} \\notin P$.')],
      ['La lista o la regla', ['cj-extension', 'cj-regla'],
        simMira('nr-cj-lejos', 'Un conjunto se puede decir de dos maneras: con la **lista** o con la **regla**.', { d: 0.5, lista: 0 }, [
          ['Abajo está la distancia al Sol. La Tierra está a 1: esa es la medida.', {}],
          ['Nombrar uno por uno se llama escribir por extensión.', { d: 1, lista: 1 }, '$\\{\\text{Mercurio}, \\text{Venus}, \\text{Tierra}\\}$'],
          ['Dar la regla se llama escribir por comprensión.', {}, '$\\{x : x \\text{ está a } 1 \\text{ o menos}\\}$'],
          ['Los dos puntos se leen «tal que»: los x tales que están a 1 o menos.', {}],
          ['Si cambia la regla, cambia la lista.', { d: 1.5 }],
        ], '**Extensión**: la lista. **Comprensión**: $\\{x : \\text{regla}\\}$, y los dos puntos se leen «tal que».'),
        simHaz('nr-cj-lejos', 'Mueve el tope de la regla hasta que la lista tenga **exactamente** los cuatro planetas rocosos.',
          { v: { d: 1 }, hasta: c => c.e.length === 4, sol: { d: 2 }, predice: { q: '¿Cuántos topes sirven?', ops: ['Solo uno', 'Ninguno', 'Varios'], bien: 2, porque: 'De 2 a 5 la lista no cambia: Júpiter está a 5.2. Reglas distintas, el mismo conjunto.' } }, 'Dos reglas distintas pueden dar el **mismo** conjunto.')],
      ['Sin repetidos ni orden', ['cj-traduce', 'cj-sin-repetir'],
        simMira('nr-cj-lucero', 'Mucho antes de Praga, el cielo ya había jugado una broma con la **lista** de planetas.', {}, [
          ['Los griegos veían una estrella muy brillante antes del amanecer: el lucero del alba.', {}],
          ['Y otra igual de brillante al caer la tarde: el lucero vespertino. Dos nombres.', { b: 1 }],
          ['Eran la misma: Venus. En un conjunto, lo repetido cuenta una sola vez.', { j: 1 }, '$n = 1$'],
          ['Y el orden da igual: es el mismo conjunto, escrito al revés.', { m: 1 }, '$n = 2$'],
          ['Ese número, cuántos elementos distintos hay, es el cardinal.', {}, '$n(A)$'],
        ], 'Nada se repite y el orden no importa. El **cardinal** $n(A)$ cuenta los distintos.'),
        simHaz('nr-cj-letras', 'Pasa por las letras de **PLANETA** hasta el final y mira cuáles entran al conjunto.',
          { v: { w: 'PLANETA', k: 0 }, hasta: (c, v) => v.k === 7, sol: { k: 7 }, predice: { q: '¿Cuántos elementos tendrá?', ops: ['7', '6', '5'], bien: 1, porque: 'Son 7 letras, pero la A está dos veces: n = 6.' } }, 'Siete letras, seis elementos.')],
    ],
    aparece: simMira('nr-cj-v0a', 'Hacer conjuntos es decidir **qué entra**. Pasa todo el tiempo.', {}, [
      ['El ADN de una ballena y el tuyo se escriben con el mismo conjunto de cuatro letras.', {}, '$\\{A, C, G, T\\}$'],
      ['La materia conocida sale de un conjunto de 118 elementos químicos. Sí: también se llaman elementos.', { s: 1 }],
      ['El grupo de un chat es un conjunto: nadie está dos veces y no importa quién entró primero.', { s: 2 }],
      ['Y los ríos de Colombia: con una regla clara, cualquier mapa da la misma lista.', { s: 3 }],
    ], 'Clasificar seres vivos, átomos o archivos es armar conjuntos.'),
    error: simHaz('nr-cj-anio', 'Error común: contar **lo escrito** y no lo distinto. 2006 tiene 4 cifras, pero su conjunto es {2, 0, 6}. Busca un año que sí tenga **4 elementos**.',
      { hasta: c => c.e.length === 4, sol: { y: 2013 }, predice: { q: '¿Cuál será?', ops: ['2010', '2012', '2013'], bien: 2, porque: 'En 2010 se repiten dos cifras y en 2012, el 2. En 2013 las cuatro son distintas.' } }, 'Primero tacha lo repetido; después cuenta.'),
    errorJuegos: [],
    problema: xpHaz('conjunto', 'Un **planeta enano** gira alrededor del Sol y es redondo, pero **no** limpió su órbita. Arma el conjunto E de los enanos.',
      { nombre: 'E', items: ['Plutón', 'Luna', 'Eris', 'Neptuno', 'Ceres', 'Halley'], meta: ['Plutón', 'Eris', 'Ceres'], cardinal: true, pista: 'La Luna no gira directamente alrededor del Sol, el Halley no es redondo y Neptuno limpió su órbita.' }, 'Plutón perdió un conjunto y ganó otro: ahora es elemento de E.'),
    final: simMira('nr-cj-praga', 'Ya puedes contestar qué cambió aquella tarde en **Praga**.', { fuera: 1, e: 1 }, [
      ['Plutón gira alrededor del Sol: sí. Es redondo: sí.', {}],
      ['Pero comparte su camino con miles de cuerpos helados. Tercera pregunta: no.', {}, '$\\text{Plutón} \\notin P$'],
      ['El conjunto de los planetas queda con ocho elementos.', { regla: 1 }, '$n(P) = 8$'],
      ['Y nace otro, el de los planetas enanos, con Plutón y Eris adentro.', { enano: 1 }, '$\\text{Plutón} \\in E$'],
      ['En el cielo todo siguió igual. Cambió la regla, y con ella, el conjunto.', { q: 0, gente: 0, voto: 0.5 }],
    ], 'Un conjunto es su **regla**: si ella cambia, cambian sus elementos.'),
    cierre: 'Un conjunto es una colección bien definida, sin repetidos ni orden; se dice con la lista o con la regla.',
  });

  // ============================================================================================== alg-0b · la sangre es un conjunto
  // Viena, 1901. Cada sangre es el conjunto de sus marcas (A, B, Rh) y donar es ser subconjunto. Una sangre se guarda como máscara:
  // A vale 1, B vale 2 y Rh vale 4. En las explicaciones va como texto ('5'), para que el motor no pase por las de en medio.
  const MARCA = ['A', 'B', 'Rh'], tiene = (m, i) => (m >> i) & 1, marcas = m => MARCA.filter((_, i) => tiene(m, i)), mas = x => N(+x);
  const conj = m => (m ? `{${marcas(m).join(', ')}}` : '∅'), conjT = m => (m ? `\\{${marcas(m).map(xpEl).join(', ')}\\}` : '\\varnothing');
  const tipo = m => ['O', 'A', 'B', 'AB'][m & 3] + (m & 4 ? '+' : '−'), FILA = [0, 4, 1, 5, 2, 6, 3, 7], cabe = (a, b) => (a & ~b) === 0;
  // Lo translúcido va dentro de un grupo: así, al entrar, no se ve opaco un momento.
  const vel = (s, nom) => H.g(0, 0, 1, s, 0, nom), media = x => cl(2 * x - 1);
  const xk = (s, a, b) => s.replace(`data-xk="${a}"`, `data-xk="${b}"`);
  // Una marca con su forma y su color: A triángulo, B círculo, Rh cuadrado.
  const marca = (i, x, y, s, nom, rot = 0) => H.g(x, y, s, [H.p('M-7 5.5 H7 L0 -8 Z', 'oro'), H.c(0, 0, 6.5, 'azul'), H.r(-6, -6, 12, 12, 'lima', 2)][i], rot, nom);
  // Un glóbulo rojo de radio r con sus marcas en el borde.
  const cel = (x, y, r, m, nom) => H.g(x, y, 1, H.c(0, 0, r, 'rojo') + H.e(r * 0.06, r * 0.08, r * 0.56, r * 0.5, 'rojo2') + H.e(-r * 0.42, -r * 0.5, r * 0.24, r * 0.13, 'brillo')
    + [0, 1, 2].filter(i => tiene(m, i)).flatMap(i => [0, 1, 2].map(k => { const a = -90 + i * 40 + k * 120, q = a * Math.PI / 180; return marca(i, r * Math.cos(q), r * Math.sin(q), Math.max(0.42, r / 36), `m${i}${k}`, a + 90); })).join(''), 0, nom);
  // Bolsa de sangre colgada, con su rótulo; llena de 0 a 1.
  const bolsa = (x, y, s, llena, nom) => H.g(x, y, s, H.r(-3, -26, 6, 6, 'gris', 2) + H.r(-15, -20, 30, 38, 'vidrio', 7) + H.f(llena, H.r(-12, -10, 24, 25, 'rojo', 5) + H.r(-12, -10, 7, 25, 'velo2', 4), 'sangre') + H.r(-2, 18, 4, 7, 'gris'), 0, nom);
  // Alguien con bata: la figura del kit, con la ropa blanca.
  const bata = (x, y, s, o, nom) => xk(H.persona(x, y, s, o).replace('class="hi tela1"', 'class="hi papel"').replace('class="hi brazo tela1"', 'class="hi brazo lib grueso"'), 'persona', nom);
  // Tubo de ensayo: g de 0 (liso) a 1 (hecho grumos).
  const tubo = (x, y, g, nom) => H.g(x, y, 1, H.r(-8, 0, 16, 44, 'vidrio', 8) + H.r(-9, -2, 18, 4, 'papel', 2) + H.r(-5, 5, 2, 30, 'brillo', 1) + H.f(1 - g, H.r(-6, 12, 12, 30, 'rojo', 6), 'liso') + H.f(g, H.r(-6, 12, 12, 30, 'barro', 6) + [[-2, 20, 3], [3, 26, 3.4], [-2, 32, 3.6], [2.4, 37, 3]].map(q => H.c(...q, 'rojo2')).join(''), 'grumos'), 0, nom);

  M['nr-cj-viena'] = {
    alto: 184, v: { cama: 1, sal: 0, mal: 0, tub: 0, gru: 0, q: 0, reg: 0, uni: 0, nob: 0, co: 0, mk: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(184) + H.suelo(150, 184);
      const ca = media(v.cama), tu = media(v.tub);
      s += H.f(ca, H.r(196, 138, 116, 8, 'gris') + H.r(202, 146, 5, 22, 'gris2') + H.r(300, 146, 5, 22, 'gris2') + H.r(204, 128, 26, 10, 'papel', 5) + H.c(222, 124, 10, 'piel1') + H.p('M212 122 Q213 111 224 113 Q233 115 231 122 Q222 116 212 122 Z', 'pelo') + H.p('M232 138 Q234 120 256 120 H300 Q308 122 308 138 Z', 'tela2') + H.p('M232 138 Q234 130 256 130 H308 V138 Z', 'velo')
        + bolsa(172, 60, 1.15, 1, 'bolsaH') + H.p('M172 88 Q172 118 200 116 T244 128', 'lir fino'), 'cama');
      s += H.f(v.sal * ca, H.t(262, 100, 'a veces salva', 'hl'), 'salva') + H.f(v.mal * ca, H.t(262, 78, 'a veces mata', 'hr'), 'mata');
      s += H.f(tu, H.r(98, 132, 226, 8, 'barro2', 2) + H.r(108, 140, 7, 32, 'barro2') + H.r(306, 140, 7, 32, 'barro2') + H.r(108, 112, 206, 6, 'tronco', 2)
        + [0, 1, 0, 1, 1, 0].map((g, i) => tubo(126 + i * 34, 86, g * v.gru, `tubo${i}`)).join(''), 'mesa');
      s += H.f(v.q, H.t(211, 62, '¿por qué?', 'B ho'), 'duda');
      s += H.f(media(v.reg), cel(134, 44, 17, 1, 'ra') + H.t(172, 50, '⊆', 'B hl') + cel(212, 44, 17, 5, 'rb') + H.t(290, 50, 'sí pasa', 'hl'), 'regla');
      s += H.f(media(v.uni), cel(134, 44, 17, 0, 'ua') + H.t(172, 50, '= ∅', 'b ho', 'start') + H.t(262, 50, 'le sirve a todos', 's hl'), 'vacia');
      s += H.f(media(v.co), cel(134, 44, 17, 4, 'ca') + H.t(166, 50, '= {Rh}', 'b ho', 'start') + H.t(278, 50, '60 de cada 100', 's hl'), 'colombia');
      s += H.f(media(v.mk), H.t(211, 52, 'A, B, Rh, K…', 'B ho'), 'muchas');
      s += H.f(v.nob, H.c(30, 38, 20, 'oro') + H.c(30, 38, 16, 'faro') + `<text class="xt s tinta" x="30" y="42" style="text-anchor:middle">1930</text>`, 'nobel');
      return s + bata(52, 178, 1.3, { mano: [22, -42 - 6 * v.tub] }, 'karl');
    },
  };
  // Seis colegas y un gotero con el suero de Pletschnig: k dice hasta quién va. Se hacen grumos quienes tienen la marca A.
  const SEIS = [['Sturli', 1], ['Pletschnig', 2], ['Störk', 0], ['Erdheim', 1], ['Zaritsch', 2], ['Landsteiner', 0]], TX = k => 12 + k * 46;
  M['nr-cj-gotero'] = {
    alto: 178, v: { k: 1 },
    mandos: { k: { et: 'A quién le toca', min: 1, max: 6, paso: 1, cara: 'h', en: v => [TX(v.k), 26], de: x => (x - 12) / 46 } },
    calc: v => ({ s: SEIS.filter((q, i) => i < N(v.k) && q[1] === 1).map(q => q[0]) }),
    dib: v => H.noche(178) + H.l(TX(1), 26, TX(6), 26, 'li pun') + H.g(TX(v.k), 26, 1, H.p('M-5 10 H5 L2 34 H-2 Z', 'vidrio') + H.c(0, 42, 3, 'oro'), 0, 'gotero')
      + H.r(36, 104, 268, 6, 'tronco', 2) + SEIS.map((q, i) => tubo(TX(i + 1), 76, i < v.k - 0.5 && q[1] === 1 ? 1 : 0, `t${i}`) + H.t(TX(i + 1), i % 2 ? 158 : 140, q[0], `s ${i < v.k - 0.5 ? (q[1] === 1 ? 'hr' : 'hl') : 'hm'}`)).join(''),
    lee: (v, c) => `$G = \\{${c.s.map(xpEl).join(', ')}\\}$`,
    dice(v, c) { const q = SEIS[N(v.k) - 1]; return q[1] === 1 ? `La sangre de ${q[0]} se hizo grumos: entra en G.` : `La de ${q[0]} quedó lisa: no entra en G.`; },
  };
  // Los ocho tipos en fila; la lupa agranda uno y se lee su conjunto.
  M['nr-cj-lupa'] = {
    alto: 180, v: { i: 7, xs: 0, mm: 0 },
    mandos: { i: { et: 'Qué sangre miras', min: 0, max: 7, paso: 1, cara: 'h', en: v => [30 + v.i * 40, 136], de: x => (x - 30) / 40 } },
    calc: v => ({ m: FILA[N(v.i)] }),
    dib(v, K, c) {
      const x = 30 + v.i * 40;
      return H.noche(180) + H.p(`M84 100 L${K.n(x - 13)} 122 H${K.n(x + 13)} Z`, 'faro') + H.c(84, 58, 47, 'gris') + H.c(84, 58, 43, 'cielo') + cel(84, 58, 27, c.m, 'grande')
        + H.t(228, 48, conj(c.m), 'B ho') + H.t(228, 76, `tipo ${tipo(c.m)}`, 'hm')
        + FILA.map((m, i) => H.g(30 + i * 40, 136, 1, H.p('M0 -14 Q10 0 10 5 A10 10 0 0 1 -10 5 Q-10 0 0 -14 Z', 'rojo') + H.c(-4, 4, 2.4, 'velo2'), 0, `gota${i}`) + H.t(30 + i * 40, 168, tipo(m), Math.abs(v.i - i) < 0.5 ? 'ho' : 'hm')).join('');
    },
    lee: (v, c) => `$n(${conjT(c.m)}) = ${marcas(c.m).length}$`,
    dice(v, c) { const n = marcas(c.m).length; return `Tipo ${tipo(c.m)}: ${n ? `${n} ${n === 1 ? 'marca' : 'marcas'}` : 'ninguna marca, el conjunto vacío'}.`; },
  };
  // Cuántas cosas caben: sin marcas, una, muchísimas, sin fin; y U.
  M['nr-cj-cuantas'] = {
    alto: 184, v: { a: 1, b: 0, u: 0, gota: 0, inf: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const p = cl(1 - 2 * (v.gota + v.inf)), az = k => { const q = Math.sin(k * 12.9898) * 43758.5453; return q - Math.floor(q); };
      return H.noche(184) + H.f(p, H.f(v.a, cel(66, 76, 28, 0, 'cero') + H.t(66, 134, 'O−', 'hm') + H.t(66, 160, '∅', 'b ho'), 'c0') + H.f(v.b, cel(170, 76, 28, 1, 'uno') + H.t(170, 134, 'A−', 'hm') + H.t(170, 160, '{A}', 'b ho'), 'c1')
        + H.f(v.u, H.r(226, 26, 98, 142, 'velo2', 16) + H.t(244, 48, 'U', 'b hl') + [0, 1, 2].map(i => marca(i, 256, 72 + i * 32, 1.3, `u${i}`) + H.t(282, 77 + i * 32, MARCA[i], 'ho', 'start')).join(''), 'c2'), 'pocas')
        + H.f(media(v.gota), H.r(96, 14, 148, 126, 'hueco', 12) + Array.from({ length: 60 }, (_, k) => H.c(106 + (k % 10) * 14.2 + az(k) * 4 - 2, 27 + (k / 10 | 0) * 20 + az(k + 70) * 6 - 3, 6.4, k % 3 ? 'rojo' : 'rojo2')).join('') + H.t(170, 162, '1 mm³: unos 5 millones', 'ho'), 'gota')
        + H.f(media(v.inf), H.l(16, 92, 324, 92, 'lia') + [1, 2, 3, 4, 5, 6].map((k, i) => H.c(34 + i * 46, 92, 5, 'oro') + H.t(34 + i * 46, 76, k, 'ho')).join('') + H.t(312, 78, '…', 'b ho') + H.t(170, 130, 'siempre hay uno más', 'hl'), 'inf');
    },
  };
  // Una nevera con una bolsa vacía: mientras esté adentro, la nevera tiene un elemento.
  M['nr-cj-nevera'] = {
    alto: 176, v: { x: 0 },
    mandos: { x: { et: 'La bolsa', min: 0, max: 4, paso: 1, cara: 'h', en: v => [116 + v.x * 43, 140], de: x => (x - 116) / 43 } },
    calc: v => ({ fuera: v.x > 2.5 }),
    dib: (v, K, c) => H.noche(176) + H.suelo(152, 176) + H.r(60, 12, 112, 150, 'gris', 10) + H.r(70, 22, 92, 130, 'hueco', 6) + H.r(70, 60, 92, 4, 'piedra') + H.r(70, 126, 92, 4, 'piedra') + H.p('M172 18 L214 30 V156 L172 158 Z', 'papel') + H.p('M172 18 L214 30 V156 L172 158 Z', 'velo') + H.r(204, 80, 4, 24, 'gris2', 2)
      + H.t(116, 47, c.fuera ? '∅' : '{∅}', 'b ho') + bolsa(116 + v.x * 43, 96, 1, 0, 'vacia'),
    lee: (v, c) => (c.fuera ? '$\\{\\,\\} = \\varnothing$' : '$\\{\\varnothing\\}$'),
    dice: (v, c) => (c.fuera ? 'Ahora sí: adentro no hay nada.' : 'Adentro todavía hay una cosa: una bolsa.'),
  };
  // Donar: las marcas del donante D viajan al conjunto del paciente P; la que no está en P choca en el borde.
  const PM = [[-34, 12], [0, -16], [34, 12]];
  const dona = (v, d, p) => {
    const f = cl(v.f), ok = cabe(d, p);
    let s = vel(H.e(78, 72, 58, 42, 'velo2'), 'ed') + vel(H.e(250, 72, 66, 46, 'velo2'), 'ep') + H.t(78, 22, v.nd || 'donante D', 's hm') + H.t(250, 18, v.np || 'paciente P', 's hm');
    s += [0, 1, 2].filter(i => tiene(p, i)).map(i => marca(i, 250 + PM[i][0], 72 + PM[i][1], 1.25, `p${i}`) + H.t(250 + PM[i][0], 72 + PM[i][1] + 24, MARCA[i], 's')).join('') + (p ? '' : H.t(250, 78, '∅', 'b hm')) + (d ? '' : H.t(78, 78, '∅', 'b hm'));
    s += [0, 1, 2].filter(i => tiene(d, i)).map(i => { const x = 78 + PM[i][0], y = 72 + PM[i][1], X = tiene(p, i) ? 250 + PM[i][0] : 172, Y = tiene(p, i) ? y : 50 + i * 22; return marca(i, x, y, 1.25, `d${i}`) + H.t(x, y + 24, MARCA[i], 's')
      + H.f(f > 0.02 ? 1 : 0, marca(i, x + (X - x) * f, y + (Y - y) * f, 1.25, 'v') + H.f(f > 0.9 ? 1 : 0, `<circle class="hi ${tiene(p, i) ? 'lil' : 'lir'} fino" cx="${X}" cy="${Y}" r="14"/>`, 'aro'), `viaja${i}`); }).join('');
    return s + H.f(cl(f * 8 - 7), H.t(164, 140, ok ? 'D ⊆ P' : 'D ⊄ P', `b ${ok ? 'hl' : 'hr'}`), 'veredicto');
  };
  M['nr-cj-dona'] = {
    alto: 152, v: { d: '1', p: '5', f: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib: v => H.noche(152) + dona(v, mas(v.d), mas(v.p)),
  };
  // Lo mismo, escogiendo la bolsa de la fila de abajo. p: el paciente.
  M['nr-cj-bolsas'] = {
    alto: 204, v: { i: 0, p: '3', f: 1 },
    mandos: { i: { et: 'Qué bolsa conectas', min: 0, max: 7, paso: 1, cara: 'h', en: v => [30 + v.i * 40, 168], de: x => (x - 30) / 40 } },
    calc: v => ({ d: FILA[N(v.i)], ok: cabe(FILA[N(v.i)], mas(v.p)) }),
    dib: (v, K, c) => H.noche(204) + dona(v, c.d, mas(v.p)) + FILA.map((m, i) => bolsa(30 + i * 40, 170, 0.72, 1, `b${i}`) + H.t(30 + i * 40, 200, tipo(m), `s ${Math.abs(v.i - i) < 0.5 ? 'ho' : 'hm'}`)).join(''),
    lee: (v, c) => `$${conjT(c.d)} ${c.ok ? '\\subseteq' : '\\not\\subset'} ${conjT(mas(v.p))}$`,
    dice: (v, c) => (c.ok ? `${tipo(c.d)}: ninguna marca se sale. Se puede.` : `${tipo(c.d)}: ${marcas(c.d & ~mas(v.p)).join(' y ')} no ${marcas(c.d & ~mas(v.p)).length === 1 ? 'está' : 'están'} en P. No se puede.`),
  };
  // Dos personas y dos flechas: de ida y de vuelta. ta: se ve la tabla de tipos, donde se escoge la segunda.
  M['nr-cj-ida'] = {
    alto: 196, v: { d: '6', m: 0, i: 1, w: 1, ta: 1, e: '', n1: 'B+', n2: '' },
    mandos: { m: { et: 'La otra persona', min: 0, max: 7, paso: 1, cara: 'xy', en: v => { const f = cl(v.m - 3); return [106 + (v.m - 4 * f) * 58, 142 + f * 36]; }, de: (x, y) => Math.max(0, Math.min(3, N((x - 106) / 58))) + (y > 160 ? 4 : 0) } },
    calc: v => ({ d: mas(v.d), e: v.e !== '' ? mas(v.e) : N(v.m) }),
    dib(v, K, c) {
      const y = 50 + 30 * (1 - v.ta), fl = (a, b, yy, ok, nom, f) => H.f(f, H.l(a, yy, b, yy, ok ? 'lil' : 'lir') + H.p(`M${b} ${yy} l${b > a ? -10 : 10} -6 v12 Z`, ok ? 'lima' : 'rojo') + H.t(170, yy + (b > a ? -9 : 20), ok ? 'cabe' : 'no cabe', `s ${ok ? 'hl' : 'hr'}`), nom);
      let s = H.noche(196) + cel(66, y, 27, c.d, 'uno') + cel(274, y, 27, c.e, 'dos') + H.t(66, y + 46, `${v.ta ? '' : 'D = '}${conj(c.d)}`, 'ho') + H.t(274, y + 46, `${v.ta ? '' : 'E = '}${conj(c.e)}`, 'ho') + H.t(66, y - 37, v.n1, 's hm') + H.t(274, y - 37, v.n2 || tipo(c.e), 's hm')
        + fl(112, 228, y - 12, cabe(c.d, c.e), 'ida', v.i) + fl(228, 112, y + 12, cabe(c.e, c.d), 'vuelta', v.w);
      return s + H.f(v.ta, ['O', 'A', 'B', 'AB'].map((t, g) => H.t(106 + g * 58, 124, t, 's hm')).join('') + [0, 1].map(r => H.t(58, 147 + r * 36, r ? 'con Rh' : 'sin Rh', 's hm') + [0, 1, 2, 3].map(g => H.r(84 + g * 58, 128 + r * 36, 44, 28, 'hueco', 8)).join('')).join(''), 'tabla');
    },
    lee: (v, c) => (c.d === c.e ? `$${conjT(c.d)} = ${conjT(c.e)}$` : `$${conjT(c.d)} \\ne ${conjT(c.e)}$`),
    dice: (v, c) => (c.d === c.e ? 'Cabe de ida y cabe de vuelta: son iguales.' : cabe(c.d, c.e) ? 'Cabe de ida, pero de vuelta algo se sale.' : cabe(c.e, c.d) ? 'De vuelta sí; de ida, algo se sale.' : 'No cabe ni de ida ni de vuelta.'),
  };
  // ¿Marca suelta o sangre completa? Tres renglones contra el conjunto P.
  M['nr-cj-llaves'] = {
    alto: 184, v: { k: 0, s: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const y = i => 36 + i * 56, ren = (i, dib, t, sig, c) => H.f(cl(v.k - i), dib + H.t(98, y(i) + 6, t, 'ho') + H.f(cl(v.s - i), H.t(158, y(i) + 8, sig, `B ${c}`) + H.t(190, y(i) + 6, 'P', 'b'), `sig${i}`), `ren${i}`);
      return H.noche(184) + H.t(268, 32, 'P = {A, Rh}', 'ho') + cel(268, 100, 38, 5, 'pac') + ren(0, marca(0, 40, y(0) + 2, 1.7, 'suelta'), 'A', '∈', 'hl') + ren(1, cel(40, y(1), 18, 1, 'caja'), '{A}', '⊆', 'hl') + ren(2, cel(40, y(2), 18, 6, 'otra'), '{B, Rh}', '⊄', 'hr');
    },
  };
  // Tres renglones contra P = {Rh}: cada perilla escoge el símbolo de su casilla. 0 es la casilla vacía.
  const SIMB = ['', '∈', '⊆', '⊄'], SIMT = ['\\square', '\\in', '\\subseteq', '\\not\\subset'], SX = k => 180 + k * 42, SY = i => 58 + i * 52;
  const pone = i => ({ et: `El símbolo del renglón ${i + 1}`, min: 0, max: 3, paso: 1, cara: 'h', en: v => [SX(v['abc'[i]]), SY(i)], de: x => (x - 180) / 42 });
  M['nr-cj-simbolo'] = {
    alto: 188, v: { a: 0, b: 0, c: 0 }, mandos: { a: pone(0), b: pone(1), c: pone(2) },
    calc: v => ({ bien: [N(v.a) === 1, N(v.b) === 2, N(v.c) === 3].filter(Boolean).length }),
    dib: v => H.noche(188) + [1, 2, 3].map(k => H.t(SX(k), 27, SIMB[k], 'B')).join('') + ['Rh', '{Rh}', '{A, Rh}'].map((t, i) => (i ? cel(28, SY(i), 17, [0, 4, 5][i], `r${i}`) : marca(2, 28, SY(0), 1.7, 'r0')) + H.t(80, SY(i) + 5, t, 'ho') + H.r(110, SY(i) - 15, 30, 30, 'hueco', 7) + H.t(125, SY(i) + 8, SIMB[N(v['abc'[i]])], 'B hl') + H.t(154, SY(i) + 6, 'P', 'b') + H.l(SX(0), SY(i), SX(3), SY(i), 'li pun')).join(''),
    lee: v => `$${['\\text{Rh}', '\\{\\text{Rh}\\}', '\\{A, \\text{Rh}\\}'].map((t, i) => `${t} ${SIMT[N(v['abc'[i]])]} P`).join(' \\quad ')}$`,
    dice: (v, c) => (c.bien === 3 ? 'Los tres quedaron en su sitio.' : 'Primero busca las llaves a la izquierda. Después mira si algo se sale de P.'),
  };
  // El árbol: cada marca va o no va. k: cuántas marcas se han decidido.
  M['nr-cj-arbol'] = {
    alto: 192, v: { k: 0, n: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const X = (L, i) => 44 + (i + 0.5) * 288 / 2 ** L, Y = L => 18 + L * 44, m = (L, i) => [0, 1, 2].reduce((s, j) => s + (j < L && (i >> (L - 1 - j)) & 1 ? 1 << j : 0), 0);
      let s = H.noche(192), a = '', b = '';
      for (let L = 0; L <= 3; L++) for (let i = 0; i < 2 ** L; i++) {
        const f = L ? cl(v.k - L + 1) : 1;
        if (L) a += H.f(f, H.l(X(L - 1, i >> 1), Y(L - 1), X(L, i), Y(L), i & 1 ? ['lio', 'lia', 'lil'][L - 1] + ' fino' : 'li pun'), `r${L}-${i}`);
        b += H.f(f, cel(X(L, i), Y(L), L === 3 ? 10 : 12, m(L, i), 'c'), `n${L}-${i}`);
      }
      s += a + b + [0, 1, 2].map(j => H.f(cl(v.k - j), marca(j, 14, Y(j) + 22, 0.9, 'q') + H.t(24, Y(j) + 27, '?', 'ho', 'start'), `p${j}`)).join('');
      return s + H.f(v.n, Array.from({ length: 8 }, (_, i) => H.t(X(3, i), 180, tipo(m(3, i)), 's hl')).join(''), 'tipos');
    },
  };
  // Cada marca nueva duplica la fila. n: cuántas marcas.
  const DY = n => 22 + n * 30;
  M['nr-cj-dobles'] = {
    alto: 188, v: { n: 0 },
    mandos: { n: { et: 'Cuántas marcas', min: 0, max: 5, paso: 1, cara: 'v', inv: [1], en: v => [318, DY(v.n)], de: (x, y) => (y - 22) / 30 } },
    calc: v => ({ t: 2 ** N(v.n) }),
    dib(v) {
      let s = H.noche(188) + H.l(318, DY(0), 318, DY(5), 'li pun');
      for (let j = 0; j <= 5; j++) { const c = 2 ** j, w = Math.min(28, 226 / c); s += H.f(cl(v.n - j + 1), H.t(10, DY(j) + 4, ['ninguna', '+ A', '+ B', '+ Rh', '+ K', '+ otra'][j], 's hm', 'start') + Array.from({ length: c }, (_, i) => H.c(181 + (i - (c - 1) / 2) * w, DY(j), Math.min(9, w * 0.42), i < c / 2 ? 'rojo' : ['rojo', 'oro', 'azul', 'lima', 'vidrio', 'papel'][j])).join(''), `f${j}`); }
      return s;
    },
    lee: (v, c) => `$2^{${N(v.n)}} = ${c.t}$`,
    dice: (v, c) => (N(v.n) ? `Con ${N(v.n)} ${N(v.n) === 1 ? 'marca' : 'marcas'}, ${c.t} tipos: el doble que antes.` : 'Sin marcas hay un solo tipo. Baja para agregar una.'),
  };
  // Los dos grupos de colegas como círculos; el de la marca B se acerca. ab: la persona con las dos marcas.
  const CX = k => 266 - k * 17;
  const cara = (x, y, i, nom, t) => H.g(x, y, 1, H.p('M-13 22 Q-12 8 0 8 Q12 8 13 22 Z', `tela${i % 3 + 1}`) + H.c(0, 0, 9, `piel${i % 2 + 1}`) + H.p('M-9 -1 Q-10 -13 0 -13 Q10 -13 9 -1 Q5 -7 0 -7 Q-6 -7 -9 -1 Z', 'pelo'), 0, nom) + H.t(x, y + 35, t, 's');
  M['nr-cj-circulos'] = {
    alto: 184, v: { k: 0, a: 1, b: 1, ab: 0, j: 0 },
    mandos: { k: { et: 'El círculo de B', min: 0, max: 5, paso: 1, cara: 'h', en: v => [CX(v.k), 162], de: x => (266 - x) / 17 } },
    calc: v => ({ toca: v.k > 4.5 }),
    dib(v, K, c) {
      const X = CX(v.k), aro = (x, cls, nom) => `<circle class="hi ${cls}" data-xk="${nom}" cx="${K.n(x)}" cy="92" r="70"/>`;
      return H.noche(184) + H.f(v.a, vel(H.c(76, 92, 70, 'velo2'), 'fa') + aro(76, 'lio', 'ca') + H.t(34, 18, 'marca A', 's ho') + cara(66, 54, 0, 'st', 'Sturli') + cara(66, 110, 1, 'er', 'Erdheim'), 'ga')
        + H.f(v.b, H.g(X, 92, 1, H.c(0, 0, 70, 'velo2'), 0, 'fb') + aro(X, 'lia', 'cb') + H.t(Math.min(X + 44, 310), 18, 'marca B', 's ha') + cara(X + 12, 44, 2, 'pl', 'Pletschnig') + cara(X + 12, 98, 3, 'za', 'Zaritsch'), 'gb')
        + H.f(v.ab, cara(127, 82, 4, 'los2', 'A y B'), 'ab') + H.f(v.j, H.t(171, 96, '∅', 'B hl'), 'nadie');
    },
    lee: (v, c) => (c.toca ? '$A \\cap B \\neq \\varnothing$' : '$A \\cap B = \\varnothing$'),
    dice: (v, c) => (c.toca ? 'Esa persona ya está en los dos círculos.' : 'La persona con A y B solo está en el círculo de A.'),
  };
  // Los ocho tipos como subconjuntos de {A, B, Rh}. Se encienden los que caben en el paciente p.
  const RED = [[170, 166], [88, 118], [170, 118], [88, 68], [252, 118], [170, 68], [252, 68], [170, 22]];
  M['nr-cj-red'] = {
    alto: 192, v: { p: 0 },
    mandos: { p: { et: 'El paciente', min: 0, max: 7, paso: 1, cara: 'xy', en: v => { const a = RED[Math.floor(v.p)], b = RED[Math.ceil(v.p)], f = v.p - Math.floor(v.p); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }, de: (x, y) => RED.map(([a, b], i) => [Math.hypot(a - x, b - y), i]).sort((q, w) => q[0] - w[0])[0][1] } },
    calc: v => ({ l: [0, 1, 2, 3, 4, 5, 6, 7].filter(m => cabe(m, N(v.p))) }),
    dib(v, K, c) {
      let s = H.noche(192);
      for (let a = 0; a < 8; a++) for (let i = 0; i < 3; i++) if (!tiene(a, i)) { const b = a | 1 << i; s += H.l(...RED[a], ...RED[b], c.l.includes(b) ? 'lil fino' : 'li pun'); }
      return s + RED.map(([x, y], m) => H.g(x, y, 1, H.f(c.l.includes(m) ? 1 : 0.28, cel(0, 0, 14, m, 'c'), 'q'), 0, `t${m}`) + H.t(x + (x < 100 ? -24 : 24), y + 5, tipo(m), c.l.includes(m) ? 'hl' : 'hm', x < 100 ? 'end' : 'start')).join('');
    },
    lee: (v, c) => `$P = ${conjT(N(v.p))}$`,
    dice: (v, c) => `Paciente ${tipo(N(v.p))}: ${c.l.length === 1 ? 'le sirve un solo tipo' : `le sirven ${c.l.length} tipos`}.`,
  };
  // Contornos sencillos en grados (longitud, latitud): Colombia, Antioquia y Chocó.
  const CO = [[-77.4, 8.6], [-76.8, 8], [-75.6, 9.5], [-75.5, 10.6], [-74.8, 11.1], [-73.3, 11.3], [-72.2, 11.9], [-71.4, 12.4], [-71.1, 12], [-71.9, 11.5], [-72.6, 10.9], [-73, 9.8], [-72.7, 9.1], [-72.4, 7.4], [-71.9, 7], [-70.2, 7], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 4.5], [-67.3, 3.3], [-67.9, 2.8], [-66.9, 1.2], [-69.8, 1.7], [-69.8, 1.1], [-69.2, 0.9], [-70, 0.5], [-69.4, -1.4], [-69.9, -4.2], [-70.7, -3.8], [-70.1, -2.7], [-71.5, -2.3], [-73.1, -2.4], [-74, -1], [-75.4, -0.1], [-77.5, 0.4], [-78.8, 1.4], [-78.5, 2.6], [-77.5, 3], [-77.1, 3.9], [-77.5, 4.2], [-77.3, 5.5], [-77.5, 6.4], [-77.9, 7.2]];
  const ANT = [[-76.9, 8.1], [-76.5, 8.7], [-76.2, 8], [-75.2, 8.2], [-74.8, 8.1], [-74.6, 7.3], [-74, 7], [-74.5, 6.3], [-74.7, 5.8], [-75.8, 5.6], [-76.1, 6.4], [-76.8, 6.8]], CHO = [[-77.4, 8.6], [-76.9, 8.1], [-76.8, 6.8], [-76.1, 6.3], [-76.1, 5.1], [-76.6, 4.2], [-77.5, 4.2], [-77.3, 5.5], [-77.5, 6.4], [-77.9, 7.2]];
  const mapaCo = (l, x, y, q, lon, lat, sur = -5) => l.map(([c, P], i) => H.g(0, 0, 1, H.p('M' + P.map(([a, b]) => `${N(x + (a - lon) * q)} ${N(y + (lat - Math.max(sur, b)) * q)}`).join(' L') + ' Z', c), 0, `mapa${i}`)).join('');
  M['nr-cj-v0b'] = hisVueltas([
    () => H.e(170, 94, 158, 78, 'monte') + H.e(182, 104, 118, 60, 'agua2') + H.e(200, 112, 76, 44, 'piedra2') + H.t(84, 40, 'animales') + H.t(110, 80, 'mamíferos', '') + H.t(236, 146, 'felinos', 's')
      + H.g(200, 106, 1, H.c(-15, -16, 7, 'barro2') + H.c(15, -16, 7, 'barro2') + H.c(0, 0, 22, 'oro') + H.e(0, 9, 10, 7, 'papel') + H.c(-8, -3, 2.6, 'negro') + H.c(8, -3, 2.6, 'negro') + H.p('M-3 5 H3 L0 9 Z', 'negro') + [[-15, 4], [15, 4], [-9, -14], [9, -14], [0, -13], [-17, -6], [17, -6]].map(q => H.c(...q, 2.2, 'barro2')).join(''), 0, 'jaguar'),
    () => [[1, 3, 5, 6], [1, 3, 6], [1, 3], [1]].map((l, i) => H.r(22 + i * 77, 28, 64, 96, 'papel', 8) + [1, 2, 3, 4, 5, 6].map(p => H.c(42 + i * 77 + (p > 3 ? 24 : 0), 50 + ((p - 1) % 3) * 26, l.includes(p) ? 8 : 3, l.includes(p) ? 'agua' : 'gris')).join('') + H.t(54 + i * 77, 148, 'zuka'[i], 'b ho')).join(''),
    () => H.r(20, 126, 300, 8, 'barro2', 3) + H.e(100, 118, 62, 12, 'papel') + H.p('M58 114 Q100 62 142 114 Z', 'oro') + H.c(84, 100, 4, 'rojo') + H.c(108, 92, 4, 'verde') + H.c(118, 106, 4, 'rojo') + H.t(100, 52, 'el plato', 'hl') + H.e(250, 118, 40, 9, 'gris') + [[-14, 0], [12, 3], [0, -12]].map(([x, y], i) => H.g(250 + x, 104 + y, 1, H.c(-6, 0, 7, 'barro') + H.c(6, 0, 7, 'barro') + H.r(-6, -5, 12, 10, 'barro'), i * 40 - 30, `mani${i}`)).join('') + H.t(250, 52, 'lo que hace daño', 'hr') + H.t(170, 164, 'ni un solo elemento en común', 's hm'),
    () => H.r(0, 0, 340, 180, 'agua2', 14) + mapaCo([['hoja2', CO], ['oro', ANT]], 150, 6, 9.8, -79, 12.6) + H.t(66, 60, 'Antioquia', 'ho') + H.l(100, 58, 186, 58, 'lio fino') + H.c(183, 68, 4, 'rojo') + H.t(66, 98, 'Medellín', 'hr') + H.l(98, 93, 180, 70, 'lir fino') + H.t(212, 104, 'Colombia', 's'),
  ]);

  xpNarra('alg-0b', {
    historia: simMira('nr-cj-viena', 'Una bolsa de sangre salva a una persona y **mata** a otra. Nadie sabe por qué.', {}, [
      ['Viena, 1900. Pasar sangre de una persona a otra es una lotería: a veces salva.', { sal: 1 }],
      ['Y a veces mata en unas horas. Las dos sangres se ven iguales: rojas.', { mal: 1 }],
      ['Karl Landsteiner toma sangre suya y de cinco colegas, y las mezcla todas con todas.', { cama: 0, tub: 1 }],
      ['Unas mezclas quedan lisas. Otras se vuelven grumos.', { gru: 1 }],
      ['¿Qué lleva una sangre que la otra rechaza?', { q: 1 }],
    ], 'La respuesta: cada sangre lleva un **conjunto** de marcas.'),
    recuerda: xpLazo('alg-0a', simHaz('nr-cj-gotero', 'Repite el experimento con el líquido de la sangre de Pletschnig. Lleva el gotero hasta el final: sale un **conjunto** G.',
      { hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Qué regla define bien a G?', ops: ['Es rara', 'Hace grumos', 'Es buena'], bien: 1, porque: 'Los grumos se ven: dos personas harían la misma lista, {Sturli, Erdheim}.' } }, 'Con una regla clara, G queda **bien definido**: Sturli y Erdheim.')),
    ideas: [
      ['Vacío, unitario, infinito', ['cj-cuantos'],
        simMira('nr-cj-cuantas', 'Los glóbulos rojos llevan marcas: **A**, **B** y otra, **Rh**, hallada en 1940. Algunos no llevan ninguna.', {}, [
          ['La sangre O negativo no tiene marcas. Es el conjunto vacío: se escribe ∅ o { }.', {}, '$n(\\varnothing) = 0$'],
          ['La A negativo tiene una sola. Con un elemento, el conjunto es unitario.', { b: 1 }, '$n(\\{A\\}) = 1$'],
          ['Todas las marcas de las que se habla forman el universal, U.', { u: 1 }, '$U = \\{A, B, \\text{Rh}\\}$'],
          ['En una gotica hay millones de glóbulos. Son muchísimos, pero se acaban: finito.', { gota: 1 }],
          ['Los números para contarlos no se acaban nunca: infinito.', { gota: 0, inf: 1 }, '$\\{1, 2, 3, \\ldots\\}$'],
        ], '**Vacío** ∅: nada. **Unitario**: uno. **Universal** U: todo de lo que se habla.'),
        xpLazo('alg-0a', simHaz('nr-cj-lupa', 'El **cardinal** cuenta elementos. Pasa la lupa y busca una sangre **O** que sea un conjunto **unitario**.',
          { v: { i: 7 }, hasta: (c, v) => v.i === 1, sol: { i: 1 }, predice: { q: '¿Cuál será?', ops: ['O negativo', 'O positivo', 'No existe'], bien: 1, porque: 'La O no lleva A ni B, pero «positivo» quiere decir que lleva Rh: {Rh}.' } }, 'O−, sin marcas, es ∅. O+ es {Rh}: **un** elemento.')),
        simHaz('nr-cj-nevera', 'En la nevera del hospital solo queda una **bolsa vacía**. Arrástrala hasta que la nevera sí sea el conjunto vacío.',
          { hasta: c => c.fuera, sol: { x: 4 }, predice: { q: 'Al empezar, ¿cuántos elementos tiene la nevera?', ops: ['0', '1', '2'], bien: 1, porque: 'Una bolsa vacía es una cosa: {∅} tiene un elemento. Al sacarla queda ∅.' } }, '$\\{\\varnothing\\}$ no es $\\varnothing$: tiene **un** elemento, una caja vacía.')],
      ['Caber adentro', ['cj-camisetas', 'cj-cabe-en'],
        simMira('nr-cj-dona', 'El cuerpo ataca toda marca que no conoce. Donar es una pregunta: ¿las marcas de D **caben** en P?', {}, [
          ['El donante tiene A. El paciente también la tiene: nada se sale y la sangre pasa.', { f: 1 }, '$\\{A\\} \\subseteq \\{A, \\text{Rh}\\}$'],
          ['Se lee «D es subconjunto de P»: todo elemento de D está en P.', {}, '$D \\subseteq P$'],
          ['Ahora dona un AB. La B no está en P: una sola marca afuera lo arruina.', { d: '3', f: 0.99 }, '$\\{A, B\\} \\not\\subset P$'],
          ['¿Y O negativo? No tiene nada que se pueda salir. El vacío cabe en todos.', { d: '0', f: 1 }, '$\\varnothing \\subseteq P$'],
          ['Con su misma sangre tampoco sobra nada: todo conjunto cabe en sí mismo.', { d: '5', f: 0.99 }, '$P \\subseteq P$'],
        ], '$D \\subseteq P$: todo lo de D está en P. Siempre caben $\\varnothing$ y el mismo P.'),
        simHaz('nr-cj-bolsas', 'El paciente es **AB negativo**: $P = \\{A, B\\}$. Conéctale la bolsa que quepa y traiga **más marcas**.',
          { hasta: (c, v) => v.i === 6, sol: { i: 6 }, predice: { q: '¿Cuál será?', ops: ['AB+', 'AB−', 'A+'], bien: 1, porque: 'A+ y AB+ traen Rh, que no está en P. La AB− es P mismo, y cabe.' } }, 'El subconjunto más grande de P es **P mismo**.')],
      ['Iguales, de ida y vuelta', ['cj-gemelo'],
        simMira('nr-cj-ida', 'Que D quepa en E no dice nada de la **vuelta**. Hay que mirar las dos flechas.', { d: '1', e: '5', i: 0, w: 0, ta: 0, n1: 'A negativo', n2: 'A positivo' }, [
          ['De A negativo a A positivo: la marca A está en los dos. Cabe.', { i: 1 }, '$D \\subseteq E$'],
          ['De vuelta no: la marca Rh se sale.', { w: 1 }, '$E \\not\\subset D$'],
          ['D cabe en E pero no es igual a E: es un subconjunto propio.', {}, '$D \\subsetneq E$'],
          ['La sangre de Sturli y la de Erdheim: ni de ida ni de vuelta hay grumos.', { e: '1', n1: 'Sturli', n2: 'Erdheim' }, '$D \\subseteq E \\ \\text{ y } \\ E \\subseteq D$'],
          ['Cuando caben en los dos sentidos, tienen los mismos elementos: son iguales.', { i: 0.99 }, '$D = E$'],
        ], '**Iguales**: caben de ida y de vuelta. **Propio**, $\\subsetneq$: cabe, pero no es igual.'),
        xpLazo('alg-0a', simHaz('nr-cj-ida', 'A una mujer **B positivo** le buscan una pareja de sangre que sirva **de ida y de vuelta**. Muévete por la tabla.',
          { v: { m: 1 }, hasta: c => c.e === c.d, sol: { m: 6 }, predice: { q: '¿Cuántos de los ocho tipos sirven?', ops: ['Uno', 'Dos', 'Cuatro'], bien: 0, porque: 'Solo B+, con sus mismas marcas. Un conjunto es sus elementos, nada más.' } }, '$D = E$ cuando no falta **ni** sobra ningún elemento.'))],
      ['¿Elemento o conjunto?', ['cj-simbolos'],
        simMira('nr-cj-llaves', 'Una **marca** suelta no es lo mismo que una **sangre** que solo tiene esa marca.', {}, [
          ['Esta es la marca A, sola. Es un elemento.', { k: 1 }],
          ['Un elemento pertenece o no pertenece.', { s: 1 }, '$A \\in P$'],
          ['Esto es un glóbulo que solo lleva A. Tiene llaves: es un conjunto.', { k: 2 }, '$\\{A\\}$'],
          ['Un conjunto cabe o no cabe.', { s: 2 }, '$\\{A\\} \\subseteq P$'],
          ['Este lleva B, que no está en P. Se tacha: no es subconjunto.', { k: 3, s: 3 }, '$\\{B, \\text{Rh}\\} \\not\\subset P$'],
        ], 'Elemento: $\\in$. Conjunto, con **llaves**: $\\subseteq$.'),
        simHaz('nr-cj-simbolo', 'El paciente es **O positivo**: $P = \\{\\text{Rh}\\}$. Corre cada perilla hasta el símbolo de su renglón.',
          { hasta: c => c.bien === 3, sol: { a: 1, b: 2, c: 3 }, predice: { q: '¿Qué va entre {Rh} y P?', ops: ['∈', '⊆', '⊄'], bien: 1, porque: 'Tiene llaves: es un conjunto. Y todo lo suyo está en P.' } }, 'Rh es una marca; {Rh}, una sangre entera. Por eso cambia el símbolo.')],
      ['Todos los subconjuntos', ['cj-arma-partes'],
        simMira('nr-cj-arbol', '¿Por qué hay justo **ocho** tipos de sangre? Se arma cada uno con preguntas de sí o no.', {}, [
          ['Se empieza sin nada: el vacío.', {}, '$\\varnothing$'],
          ['¿Lleva A? No o sí: dos caminos.', { k: 1 }, '$2$'],
          ['¿Lleva B? Cada camino se parte otra vez en dos.', { k: 2 }, '$2 \\cdot 2 = 4$'],
          ['¿Lleva Rh? Otra vez el doble.', { k: 3 }, '$2 \\cdot 2 \\cdot 2 = 2^3 = 8$'],
          ['Son todos los subconjuntos de U. Juntos forman el conjunto de partes.', { n: 1 }],
        ], 'Con n elementos hay $2^n$ subconjuntos. Juntos: el **conjunto de partes**.'),
        simHaz('nr-cj-dobles', 'En 1946 se halló otra marca, la **K**, del sistema Kell. Baja hasta contar los tipos con **cuatro** marcas.',
          { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuántos tipos habrá?', ops: ['9', '12', '16'], bien: 2, porque: 'Cada uno de los 8 se parte en dos, con K y sin K: 8 · 2 = 2⁴ = 16.' } }, 'Un elemento más no suma uno: **duplica**.')],
      ['Disjuntos', ['cj-traslapa'],
        simMira('nr-cj-circulos', 'Landsteiner separó a sus colegas en **grupos**. Míralos como círculos.', { a: 1, b: 0 }, [
          ['Sturli y Erdheim tienen la marca A.', {}, '$A = \\{\\text{Sturli}, \\text{Erdheim}\\}$'],
          ['Pletschnig y Zaritsch, la marca B.', { b: 1 }, '$B = \\{\\text{Pletschnig}, \\text{Zaritsch}\\}$'],
          ['¿Quién está en los dos? Nadie. Lo común es el vacío.', { j: 1 }, '$A \\cap B = \\varnothing$'],
          ['Se llaman disjuntos, y sus círculos se dibujan sin tocarse.', { j: 0 }],
        ], '**Disjuntos**: lo común, $A \\cap B$, es $\\varnothing$.'),
        simHaz('nr-cj-circulos', 'En 1902 aparecen personas con las **dos** marcas. Corre el círculo de B hasta que esta quede donde debe.',
          { v: { ab: 1 }, hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: 'Los conjuntos A y B, ¿siguen disjuntos?', ops: ['Sí', 'No, se cruzan', 'No, son iguales'], bien: 1, porque: 'Basta un elemento en los dos para que se crucen. Iguales no: comparten solo una parte.' } }, 'Un solo elemento en común y dejan de ser disjuntos. Así nació el grupo **AB**.')],
    ],
    aparece: simMira('nr-cj-v0b', 'Caber adentro, o no compartir nada, pasa en todas partes.', {}, [
      ['Todo felino es mamífero y todo mamífero es animal. El jaguar está en los tres.', {}, '$F \\subseteq M \\subseteq \\text{animales}$'],
      ['En braille, cada letra es un subconjunto de seis puntos: sobresalen o no. Aquí dice «zuka».', { s: 1 }, '$2^6 = 64$'],
      ['Con una alergia, lo que comes y lo que te hace daño tienen que ser disjuntos.', { s: 2 }],
      ['Quien nace en Medellín nace en Antioquia. Al revés, no siempre.', { s: 3 }],
    ], 'Clasificar es meter unos conjuntos **dentro** de otros.'),
    error: simHaz('nr-cj-bolsas', 'Error común: voltear el $\\subseteq$. «O negativo le dona a todos, entonces **recibe** de todos». El paciente es O−: busca lo que le sirve.',
      { v: { i: 5, p: '0' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿De cuántos tipos puede recibir?', ops: ['Ocho', 'Cuatro', 'Uno'], bien: 2, porque: 'En el vacío solo cabe el vacío: cualquier otra bolsa trae una marca de más.' } }, 'Que ∅ quepa en P no significa que P quepa en ∅.'),
    errorJuegos: [],
    problema: [
      xpLazo('alg-0a', xpHaz('conjunto', 'Urgencias: llega un paciente **B positivo**. Arma por extensión el conjunto S de las bolsas de la nevera que le **sirven**.',
        { nombre: 'S', items: ['A−', 'O−', 'AB+', 'B−', 'O+', 'A+'], meta: ['O−', 'B−', 'O+'], cardinal: true, pista: 'El paciente es {B, Rh}. Una bolsa con la marca A no cabe.' }, 'Sirven los subconjuntos de {B, Rh}: aquí, tres bolsas.')),
      simHaz('nr-cj-red', 'Los ocho tipos, unidos por sus marcas. Mueve al paciente hasta uno que pueda recibir de **exactamente cuatro**.',
        { hasta: c => c.l.length === 4, sol: { p: 3 }, predice: { q: '¿Cuántas marcas tendrá?', ops: ['Una', 'Dos', 'Cuatro'], bien: 1, porque: 'Con 2 marcas hay 2² = 4 subconjuntos. Tres son propios; el cuarto es él mismo.' } }, 'Recibe de sus subconjuntos: con n marcas, de $2^n$ tipos.')],
    final: simMira('nr-cj-viena', 'Ya puedes contestar qué pasaba en **Viena**.', { cama: 0, tub: 1, gru: 1 }, [
      ['La sangre pasa cuando toda marca del donante está en el paciente.', { reg: 1 }, '$D \\subseteq P$'],
      ['O negativo, sin marcas, le sirve a cualquiera. El conjunto vacío salva vidas.', { reg: 0, uni: 1 }, '$\\varnothing \\subseteq P$'],
      ['En 1930, Landsteiner recibió el Premio Nobel.', { nob: 1 }],
      ['En Colombia, unas 60 de cada 100 donaciones son O positivo: un conjunto unitario.', { uni: 0, co: 1 }, '$\\{\\text{Rh}\\}$'],
      ['Hay más marcas que estas tres. Por eso el hospital siempre hace otra prueba antes.', { co: 0, mk: 1 }],
    ], 'Donar glóbulos rojos es preguntar si un conjunto **cabe** en otro.'),
    cierre: 'Un conjunto cabe en otro si ninguno de sus elementos se sale.',
  });

  // ============================================================================================== alg-0c · tres linternas
  // Londres, 1861. Cada linterna alumbra un conjunto de puntos: R (roja), V (verde) y A (azul). Un color se guarda como máscara 1, 2, 4.
  const LUZ = [['negro', 'negro'], ['rojo', 'rojo'], ['verde', 'verde'], ['amarillo', 'oro'], ['azul', 'azul'], ['magenta', 'rojo'], ['cian', 'vidrio'], ['blanco', 'blanco']];
  // El magenta no tiene clase propia: es el rojo con el tono girado.
  const tinte = (m, s) => (m === 5 ? `<g data-xk="mg" style="filter:hue-rotate(-62deg)">${s}</g>` : s), luz = (m, dib) => tinte(m, dib(LUZ[m][1]));
  const aro = (x, y, q, cls, nom = 'aro') => `<circle class="hi ${cls}" data-xk="${nom}" cx="${K0(x)}" cy="${K0(y)}" r="${K0(q)}"/>`, K0 = x => Math.round(x * 100) / 100;
  // Lente donde se cruzan dos círculos iguales, y el centro de tres.
  const corta = ([ax, ay], [bx, by], R) => { const d = Math.hypot(bx - ax, by - ay), h = Math.sqrt(R * R - d * d / 4), mx = (ax + bx) / 2, my = (ay + by) / 2, ux = (by - ay) / d, uy = (ax - bx) / d; return [[mx + ux * h, my + uy * h], [mx - ux * h, my - uy * h]]; };
  const lente = (a, b, R) => { const [p, q] = corta(a, b, R).map(z => z.map(K0)); return `M${p} A${R} ${R} 0 0 1 ${q} A${R} ${R} 0 0 1 ${p} Z`; };
  const centro3 = (a, b, c, R) => { const den = (z, o) => Math.hypot(z[0] - o[0], z[1] - o[1]) < R, P = [[a, b, c], [b, c, a], [c, a, b]].map(([x, y, o]) => corta(x, y, R).find(z => den(z, o))), g = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3);
    const o = P.sort((u, w) => Math.atan2(u[1] - g[1], u[0] - g[0]) - Math.atan2(w[1] - g[1], w[0] - g[0])).map(z => z.map(K0)); return `M${o[0]} A${R} ${R} 0 0 1 ${o[1]} A${R} ${R} 0 0 1 ${o[2]} A${R} ${R} 0 0 1 ${o[0]} Z`; };

  // La cinta escocesa: un moño con rayas. c: de 0 (gris) a 1 (en color).
  const lazoCinta = (x, y, s, c, nom) => {
    const A = 'M0 0 Q-14 -40 -58 -34 Q-80 0 -58 34 Q-14 40 0 0 Z', B = 'M0 0 Q14 -40 58 -34 Q80 0 58 34 Q14 40 0 0 Z', T = 'M-6 6 L-34 62 L-14 56 L-6 70 L6 10 Z M6 6 L34 62 L14 56 L6 70 L-6 10 Z';
    const ray = (cl) => H.p('M-10 -16 Q-40 -26 -66 -14 M10 -16 Q40 -26 66 -14', cl[0]) + H.p('M-8 0 H-68 M8 0 H68', cl[1]) + H.p('M-10 16 Q-40 26 -66 14 M10 16 Q40 26 66 14', cl[0]) + H.p('M-44 -34 Q-54 0 -44 34 M44 -34 Q54 0 44 34', cl[2]) + H.p('M-24 -26 Q-32 0 -24 26 M24 -26 Q32 0 24 26', cl[1]);
    const capa = (f, r) => H.p(T, f[0]) + H.p(A, f[0]) + H.p(B, f[0]) + ray(r) + H.r(-9, -12, 18, 24, f[1], 5);
    return H.g(x, y, s, capa(['gris', 'gris2'], ['lig', 'li', 'lib fino']) + H.f(c, capa(['rojo2', 'rojo'], ['liv', 'lio', 'lia']), 'color'), 0, nom);
  };
  const linterna = (x, y, i, nom) => H.g(x, y, 1, H.r(-20, -8, 40, 30, 'gris2', 5) + H.r(-20, -8, 40, 8, 'velo2', 5) + H.r(-9, -17, 18, 10, 'gris', 2) + H.r(-9, -20, 18, 5, ['rojo', 'verde', 'azul'][i], 2) + H.r(-16, 22, 5, 7, 'gris') + H.r(11, 22, 5, 7, 'gris'), 0, nom);
  M['nr-cj-londres'] = {
    alto: 190, v: { ret: 1, mano: 0, pl: 0, fil: 0, haz: 0, col: 0, q: 0, am: 0, uv: 0, pix: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(190) + H.suelo(166, 190) + H.r(142, 12, 178, 92, 'gris2', 6) + H.r(147, 17, 168, 82, 'hueco', 3);
      s += H.f(v.ret, H.r(196, 20, 70, 76, 'gris', 3) + H.c(231, 48, 12, 'papel') + H.p('M206 92 Q208 64 231 64 Q254 64 256 92 Z', 'gris2') + H.p('M219 46 Q218 33 231 33 Q244 33 243 46 Q237 40 231 40 Q225 40 219 46 Z', 'negro'), 'retrato');
      s += H.f(v.haz, [0, 1, 2].map(i => H.g(0, 0, 1, H.p(`M${178 + i * 54} 128 L162 98 H300 L${184 + i * 54} 128 Z`, ['rojo', 'verde', 'azul'][i]).replace('/>', ' opacity="0.24"/>'), 0, `haz${i}`)).join(''), 'haces');
      s += H.f(v.haz, lazoCinta(204, 52, 0.62, v.col, 'cintaG'), 'proy');
      s += H.f(v.pl, H.r(144, 161, 176, 6, 'barro2', 2) + [0, 1, 2].map(i => H.f(media(1 - v.haz), H.g(178 + i * 54, 134, 1, H.r(-22, -24, 44, 48, 'papel', 3) + H.r(-18, -20, 36, 40, 'gris2', 2) + lazoCinta(0, -4, 0.22, 0, 'min') + H.f(v.fil, H.r(-22, -24, 44, 48, ['rojo', 'verde', 'azul'][i], 3).replace('/>', ' opacity="0.45"/>'), 'vid'), 0, 'pl'), `placa${i}`) + H.f(media(v.haz), linterna(181 + i * 54, 139, i, 'l'), `lint${i}`)).join(''), 'mesaL');
      s += H.f(v.q, H.t(284, 56, '¿amarillo?', 's ho'), 'duda') + H.f(cl(v.am), v.am > 1.5 ? H.t(284, 46, 'rojo', 's hr') + H.t(284, 68, 'R − V', 'hr') : H.t(284, 46, 'amarillo', 's ho') + H.t(284, 68, 'R ∩ V', 'ho'), 'amar');
      s += H.f(media(v.uv), H.p('M120 20 l-9 24 h8 l-6 22 l18 -28 h-9 l8 -18 Z', 'oro') + H.t(100, 84, 'luz invisible', 's ho'), 'uv');
      s += H.f(media(v.pix), H.r(84, 22, 48, 88, 'negro', 8) + H.r(88, 30, 40, 68, 'agua2', 3) + [0, 1, 2].map(i => H.r(93 + i * 11, 48, 8, 32, ['rojo', 'verde', 'azul'][i], 3)).join('') + H.c(108, 104, 2.4, 'gris'), 'celu');
      s += xk(H.persona(46, 186, 1.4, { pelo: 'barba', tela: 3, mano: [24, -44] }), 'persona', 'max');
      return s + H.f(v.mano, lazoCinta(94, 112, 0.42, 1, 'cintaM'), 'enmano');
    },
  };
  // Tres linternas con tapa: se corre la tapa y sale la luz. El disco es la mezcla.
  const LY = i => 32 + i * 58, LT = ['roja', 'verde', 'azul'], prende = v => N(v.r) + 2 * N(v.g) + 4 * N(v.b);
  const tapa = i => ({ et: `Luz ${LT[i]}`, min: 0, max: 1, paso: 1, cara: 'h', en: v => [78 + v['rgb'[i]] * 40, LY(i)], de: x => (x - 78) / 40 });
  M['nr-cj-luces'] = {
    alto: 184, v: { r: 0, g: 0, b: 0 }, mandos: { r: tapa(0), g: tapa(1), b: tapa(2) },
    calc: v => ({ m: prende(v) }),
    dib(v, K, c) {
      let s = H.noche(184);
      [v.r, v.g, v.b].forEach((f, i) => { s += H.f(f, vel(H.p(`M66 ${LY(i) - 9} L258 40 V136 L66 ${LY(i) + 9} Z`, ['rojo', 'verde', 'azul'][i]).replace('/>', ' opacity="0.26"/>'), 'luz'), `haz${i}`); });
      s += aro(258, 88, 51, 'gris2', 'marco') + luz(c.m, cl => H.c(258, 88, 47, cl));
      s += [0, 1, 2].map(i => H.g(36, LY(i), 1, H.r(-24, -15, 42, 30, 'gris2', 5) + H.r(-24, -15, 42, 8, 'velo2', 5) + H.r(18, -10, 9, 20, ['rojo', 'verde', 'azul'][i], 2), 0, `li${i}`) + H.t(33, LY(i) + 6, 'RVA'[i], 'b') + H.r(74, LY(i) - 15, 48, 30, 'hueco', 15)).join('');
      return s + H.t(258, 164, LUZ[c.m][0], 'b ho');
    },
    lee: (v, c) => (c.m ? `$\\{${LT.filter((_, i) => tiene(c.m, i)).map(xpEl).join(', ')}\\}$` : '$\\varnothing$'),
    dice: (v, c) => (c.m ? `Luces prendidas: ${['roja', 'verde', 'azul'].filter((_, i) => tiene(c.m, i)).join(', ')}. Se ve ${LUZ[c.m][0]}.` : 'Todo apagado: negro. Corre una tapa.'),
  };
  // Dos luces en la pared. zonas: a solo R, i las dos, b solo V, o ninguna. op: las que se encienden; col: las fichas de color adentro.
  const F1 = [126, 90], F2 = [214, 90], FR = 70, [FP, FQ] = corta(F1, F2, FR).map(z => z.map(K0));
  const ZONA = { i: lente(F1, F2, FR), a: `M${FP} A${FR} ${FR} 0 0 1 ${FQ} A${FR} ${FR} 0 1 1 ${FP} Z`, b: `M${FP} A${FR} ${FR} 0 1 1 ${FQ} A${FR} ${FR} 0 0 1 ${FP} Z` };
  if (Math.hypot(FP[0] - 170, FP[1] - 20) > Math.hypot(FQ[0] - 170, FQ[1] - 20)) { ZONA.a = `M${FQ} A${FR} ${FR} 0 0 1 ${FP} A${FR} ${FR} 0 1 1 ${FQ} Z`; ZONA.b = `M${FQ} A${FR} ${FR} 0 1 1 ${FP} A${FR} ${FR} 0 0 1 ${FQ} Z`; }
  const donde = (x, y) => (Math.hypot(x - F1[0], y - F1[1]) < FR ? 1 : 0) + (Math.hypot(x - F2[0], y - F2[1]) < FR ? 2 : 0);
  const FICHA = [[1, 92, 55], [5, 94, 103], [3, 170, 55], [7, 170, 103], [2, 248, 55], [6, 246, 103], [4, 32, 40], [0, 308, 40]];
  M['nr-cj-pared'] = {
    alto: 184, v: { r: 1, g: 1, luz: 1, op: '', col: 0, n: 1 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const on = v.op.split(' ').filter(Boolean), zn = m => 'oabi'[(m & 1) + (m & 2)];
      let s = H.noche(184) + H.f(on.includes('o') ? 1 : 0, H.r(4, 4, 332, 160, 'faro', 12), 'fuera') + H.f(on.includes('o') && !on.includes('a') ? 1 : 0, H.c(...F1, FR, 'cielo'), 'tapaR') + H.f(on.includes('o') && !on.includes('b') ? 1 : 0, H.c(...F2, FR, 'cielo'), 'tapaV');
      s += H.f(v.luz, H.f(v.r, H.p(ZONA.a, 'rojo'), 'za') + H.f(v.g, H.p(ZONA.b, 'verde'), 'zb') + H.f(v.r * v.g, H.p(ZONA.i, 'oro'), 'zi'), 'luces');
      for (const z of ['a', 'i', 'b']) s += H.f(on.includes(z) ? 1 : 0, H.p(ZONA[z], 'faro'), `op${z}`);
      s += H.f(v.r, aro(...F1, FR, 'lir', 'aR') + H.t(66, 22, 'R', 'b hr'), 'cR') + H.f(v.g, aro(...F2, FR, 'liv', 'aV') + H.t(274, 22, 'V', 'b hl'), 'cV') + H.t(16, 156, 'U', 'b hm', 'start');
      s += H.f(v.col, FICHA.map(([m, x, y], i) => H.f(!on.length || on.includes(zn(m)) ? 1 : 0.25, H.g(x, y, 1, H.c(0, 0, 12.5, 'gris') + luz(m, c => H.c(0, 0, 11, c)), 0, `f${i}`) + H.t(x, y + 27, LUZ[m][0], 's'), `fi${i}`)).join(''), 'fichas');
      return s + H.f(v.t ? 1 : 0, H.t(170, 178, v.t || '', 'b ho'), 'titulo');
    },
  };
  // Los sitios de la polilla son una rejilla de 24 × 10 puntos, cada 12 unidades: p dice en cuál está.
  const EN = p => { const a = Math.floor(p), f = p - a, q = i => [32 + (i % 24) * 12, 24 + Math.floor(i / 24) * 12], u = q(a), w = q(Math.min(239, a + 1)); return [u[0] + (w[0] - u[0]) * f, u[1] + (w[1] - u[1]) * f]; };
  const DE = (x, y) => Math.max(0, Math.min(23, N((x - 32) / 12))) + 24 * Math.max(0, Math.min(9, N((y - 24) / 12)));
  // Una polilla vuela por la pared: ¿en qué zona está?
  const polilla = (x, y) => H.g(x, y, 0.8, H.p('M0 -4 Q-20 -24 -26 -8 Q-26 6 -4 4 Q-20 16 -12 20 Q-4 20 0 6 Q4 20 12 20 Q20 16 4 4 Q26 6 26 -8 Q20 -24 0 -4 Z', 'papel') + H.c(-16, -8, 3, 'gris') + H.c(16, -8, 3, 'gris') + H.e(0, 2, 3, 10, 'gris2'), 0, 'polilla');
  M['nr-cj-polilla'] = {
    alto: 180, v: { p: DE(32, 140) },
    mandos: { p: { et: 'La polilla', min: 0, max: 239, paso: 1, cara: 'xy', en: v => [EN(v.p)[0], EN(v.p)[1] + 38], de: (x, y) => DE(x, y - 38) } },
    calc: v => ({ m: donde(...EN(v.p)) }),
    dib: (v, K, c) => H.noche(180) + H.p(ZONA.a, 'rojo') + H.p(ZONA.b, 'verde') + H.p(ZONA.i, 'oro') + aro(...F1, FR, 'lib fino', 'a1') + aro(...F2, FR, 'lib fino', 'a2') + H.t(62, 22, 'R', 'b hr') + H.t(278, 22, 'V', 'b hl') + H.t(324, 172, 'U', 'b hm') + polilla(...EN(v.p)),
    lee: (v, c) => `$x ${c.m & 1 ? '\\in' : '\\notin'} R \\quad x ${c.m & 2 ? '\\in' : '\\notin'} V$`,
    dice: (v, c) => ['No le llega ninguna luz.', 'Le llega solo la luz roja.', 'Le llega solo la luz verde.', 'Le llegan las dos luces: se ve amarilla.'][c.m],
  };
  // Las ocho tarjetas de color detrás de un vidrio: brillan las que tienen esa luz. f: 1 vidrio rojo, 2 verde. u: '1' deja solo tres.
  const TARJ = [1, 6, 7, 4, 3, 0, 5, 2];
  M['nr-cj-filtro'] = {
    alto: 176, v: { k: 0, f: 1, u: '0' },
    mandos: { k: { et: 'Hasta dónde va el filtro', min: 0, max: 8, paso: 1, cara: 'h', en: v => [Math.min(322, 18 + v.k * 38), 74], de: x => (x - 18) / 38 } },
    calc: v => ({ no: TARJ.filter((m, i) => i < N(v.k) && !(m & v.f)) }),
    dib(v) {
      const w = v.k * 38;
      return H.noche(176) + TARJ.map((m, i) => { const x = 20 + i * 38, bajo = v.k > i + 0.5, br = m & v.f, vive = v.u !== '1' || [1, 2, 4].includes(m);
        return H.f(vive ? 1 : 0.15, H.g(x, 38, 1, H.r(0, 0, 34, 72, 'gris', 5) + luz(m, c => H.r(2, 2, 30, 68, c, 4)) + H.f(bajo ? 1 : 0, H.r(2, 2, 30, 68, br ? (v.f === 1 ? 'rojo' : 'verde') : 'negro', 4), 'vista'), 0, `ta${i}`) + H.t(x + 17, i % 2 ? 146 : 130, LUZ[m][0], `s ${bajo && !br ? 'hm' : ''}`), `car${i}`); }).join('')
        + H.f(cl(v.k), vel(H.r(16, 24, w, 90, v.f === 1 ? 'rojo' : 'verde', 6).replace('/>', ' opacity="0.16"/>'), 'cristal') + H.p(`M20 24 H${K0(12 + Math.max(8, w))} M20 114 H${K0(12 + Math.max(8, w))}`, v.f === 1 ? 'lir' : 'liv'), 'vidrio') + H.t(18, 168, 'U: los ocho colores', 's hm', 'start');
    },
    lee: (v, c) => (N(v.k) ? `$${v.f === 1 ? 'R' : 'V'}' = \\{${c.no.map(m => xpEl(LUZ[m][0])).join(', ')}\\}$` : ''),
    dice(v, c) { const m = TARJ[N(v.k) - 1]; return !N(v.k) ? 'Corre el filtro sobre las tarjetas.' : m & v.f ? `La tarjeta de color ${LUZ[m][0]} brilla: tiene esa luz.` : `La de color ${LUZ[m][0]} se ve oscura: está en el complemento.`; },
  };
  // Tres luces: ocho zonas. t: cuántas luces ya están; n: los números de las zonas.
  const G3 = [[130, 68], [210, 68], [170, 130]], R3 = 52, L3 = [[0, 1, 3], [0, 2, 5], [1, 2, 6]], C3 = centro3(...G3, R3), en3 = (x, y) => G3.reduce((s, [a, b], i) => s + (Math.hypot(x - a, y - b) < R3 ? 1 << i : 0), 0);
  const tres = v => { const f = [cl(v.t), cl(v.t - 1), cl(v.t - 2)];
    return [0, 1, 2].map(i => H.f(f[i], H.c(...G3[i], R3, ['rojo', 'verde', 'azul'][i]), `d${i}`)).join('') + L3.map(([a, b, m], i) => H.f(f[a] * f[b], luz(m, c => H.p(lente(G3[a], G3[b], R3), c)), `l${i}`)).join('') + H.f(f[2], H.p(C3, 'blanco'), 'c3')
      + [0, 1, 2].map(i => H.f(f[i], aro(...G3[i], R3, 'lib fino', `a${i}`) + H.t([66, 274, 236][i], [26, 26, 172][i], 'RVA'[i], 'b'), `n${i}`)).join(''); };
  M['nr-cj-tres'] = {
    alto: 188, v: { t: 3, p: DE(44, 144), bug: 1, n: 0 },
    mandos: { p: { et: 'La polilla', min: 0, max: 239, paso: 1, cara: 'xy', en: v => [EN(v.p)[0], EN(v.p)[1] + 38], de: (x, y) => DE(x, y - 38) } },
    calc: v => ({ m: en3(...EN(v.p)) }),
    dib: v => H.noche(188) + tres(v) + H.f(v.n, [[108, 52], [232, 52], [170, 48], [170, 156], [128, 106], [212, 106], [170, 89], [30, 130]].map(([x, y], i) => H.c(x, y, 9, 'papel') + `<text class="xt s tinta" x="${x}" y="${y + 4}" style="text-anchor:middle">${i + 1}</text>`).join(''), 'nums') + H.f(v.bug, polilla(...EN(v.p)), 'bicho'),
    lee: (v, c) => `$${['R', 'V', 'A'].map((q, i) => `x ${tiene(c.m, i) ? '\\in' : '\\notin'} ${q}`).join(' \\quad ')}$`,
    dice: (v, c) => (c.m ? `Le llega: ${LT.filter((_, i) => tiene(c.m, i)).join(', ')}. Se ve de color ${LUZ[c.m][0]}.` : 'No le llega ninguna luz.'),
  };
  // Una pared de baldosas y dos ventanas de luz. a y b: columnas de cada una; s: dónde empieza la verde.
  const BX = c => 20 + c * 30, FILAS = 4;
  const cruz = v => Math.max(0, Math.min(v.r0 + v.a, v.s + v.b) - Math.max(v.r0, v.s));
  M['nr-cj-baldosas'] = {
    alto: 186, v: { a: 4, b: 3, r0: 1, s: 6, R: 1, V: 1, osc: 0 },
    mandos: { s: { et: 'La luz verde', min: 0, max: 7, paso: 1, cara: 'h', en: v => [BX(v.s + v.b / 2), 146], de: (x, y, v) => (x - 20) / 30 - v.b / 2 } },
    calc: v => ({ nr: v.a * FILAS, nv: v.b * FILAS, x: cruz(v) * FILAS, u: (v.a + v.b - cruz(v)) * FILAS }),
    dib(v) {
      let s = H.noche(186);
      for (let f = 0; f < FILAS; f++) for (let c = 0; c < 10; c++) { const R = v.R > 0.5 && c >= v.r0 && c < v.r0 + v.a, V = v.V > 0.5 && c + 0.5 > v.s && c + 0.5 < v.s + v.b; s += H.r(BX(c) + 1.5, 32 + f * 24 + 1.5, 27, 21, R && V ? 'oro' : R ? 'rojo' : V ? 'verde' : 'gris2', 3).replace('/>', `${v.osc && (R || V) ? ' opacity="0.3"' : ''}/>`); }
      const marco = (x, w, y, h, cls, t, tc) => `<rect class="hi ${cls}" x="${K0(x)}" y="${y}" width="${w}" height="${h}" rx="6"/>` + H.t(x + w / 2, 22, t, tc);
      return s + H.f(v.R, marco(BX(v.r0) - 1, v.a * 30 + 2, 29, 102, 'lir', 'R', 'b hr'), 'mR') + H.f(v.V, marco(BX(v.s) - 1, v.b * 30 + 2, 29, 102, 'liv', 'V', 'b hl'), 'mV') + H.t(20, 178, `${10 * FILAS} baldosas`, 's hm', 'start');
    },
    lee: (v, c) => `$n(R) = ${c.nr} \\quad n(V) = ${c.nv}$`,
    dice: (v, c) => (c.x ? `${c.x} baldosas reciben las dos luces: encendidas hay ${c.nr} + ${c.nv} − ${c.x} = ${c.u}.` : `No comparten ninguna: encendidas hay ${c.nr} + ${c.nv} = ${c.u}.`),
  };
  // Cuarenta fotos en fila: 26 con luz roja y 21 con verde. La cinta verde se corre hasta que sobren 5.
  const FX = k => 20 + k * 7.5;
  M['nr-cj-fotos'] = {
    alto: 176, v: { s: 19 },
    mandos: { s: { et: 'Las fotos con verde', min: 0, max: 19, paso: 1, cara: 'h', en: v => [FX(v.s + 10.5), 124], de: x => (x - 20) / 7.5 - 10.5 } },
    calc: v => ({ x: Math.max(0, 26 - v.s), nada: 40 - Math.max(26, v.s + 21) }),
    dib: v => H.noche(176) + Array.from({ length: 40 }, (_, k) => { const R = k < 26, V = k + 0.5 > v.s && k + 0.5 < v.s + 21; return H.r(FX(k) + 0.6, 34, 6.3, 34, R && V ? 'oro' : R ? 'rojo' : V ? 'verde' : 'gris2', 1.5); }).join('')
      + H.r(FX(0), 80, 26 * 7.5, 20, 'rojo', 5) + `<text class="xt s tinta" x="${FX(13)}" y="94" style="text-anchor:middle">26 con luz roja</text>` + H.g(FX(v.s), 114, 1, H.r(0, 0, 21 * 7.5, 20, 'verde', 5), 0, 'cintaV') + H.t(FX(v.s + 10.5), 156, '21 con luz verde', 's hl') + H.t(20, 24, '40 fotos', 's hm', 'start'),
    lee: () => '$n(U) = 40$',
    dice: (v, c) => `Sin ninguna luz quedan ${c.nada}; con las dos hay ${c.x}.`,
  };
  M['nr-cj-v0c'] = hisVueltas([
    () => H.r(28, 22, 82, 144, 'negro', 12) + H.r(35, 34, 68, 116, 'agua2', 4) + H.c(69, 68, 14, 'oro') + H.p('M35 150 V120 L58 96 L76 116 L88 104 L103 122 V150 Z', 'hoja2') + H.l(83, 66, 176, 36, 'li fino') + H.l(83, 72, 176, 146, 'li fino') + H.c(226, 91, 74, 'gris') + H.c(226, 91, 69, 'negro') + [0, 1, 2].map(i => H.r(183 + i * 30, 60, 25, 62, ['rojo', 'verde', 'azul'][i], 6).replace('/>', `${i === 2 ? ' opacity="0.22"' : ''}/>`)).join(''),
    () => H.p('M24 92 Q92 22 160 92 Q92 162 24 92 Z', 'papel') + H.c(92, 92, 30, 'agua') + H.c(92, 92, 14, 'negro') + H.c(84, 82, 5, 'blanco') + [0, 1, 2].map(i => H.g(210 + i * 44, 140, 1, H.p('M-12 0 L-6 -58 Q0 -68 6 -58 L12 0 Z', ['rojo', 'verde', 'azul'][i]) + H.r(-7, 0, 14, 16, 'gris', 5) + H.p('M-2 -8 L-3 -52', 'lib fino'), 0, `cono${i}`)).join('') + H.t(254, 54, 'conos', 'hm'),
    () => H.r(40, 20, 260, 32, 'papel', 16) + H.c(62, 34, 6, 'gris') + H.l(66, 39, 72, 45, 'lig') + `<text class="xt tinta" x="178" y="41" style="text-anchor:middle">cumbia sin letra</text>` + H.c(138, 116, 48, 'verde') + H.c(202, 116, 48, 'cielo') + aro(138, 116, 48, 'lil', 'b1') + aro(202, 116, 48, 'lib', 'b2') + H.t(122, 121, 'cumbia') + H.t(214, 121, 'letra', 'hm'),
    () => H.r(0, 0, 340, 180, 'agua2', 14) + mapaCo([['hoja2', CO], ['oro', CHO]], 90, 8, 18, -79, 12.6, 3.05) + H.t(60, 74, 'Chocó', 'ho') + H.l(82, 76, 122, 104, 'lio fino') + H.t(48, 140, 'Pacífico') + H.t(78, 30, 'Caribe') + H.t(214, 126, 'Colombia', 's'),
  ]);

  xpNarra('alg-0c', {
    historia: simMira('nr-cj-londres', 'Tres fotos **grises** van a dar una foto en **color**. ¿Cómo?', {}, [
      ['Londres, 17 de mayo de 1861. Las fotos llevan unos veinte años saliendo en grises.', {}],
      ['James Clerk Maxwell llega con una cinta escocesa llena de colores.', { mano: 1, ret: 0 }],
      ['Thomas Sutton la fotografió a través de tres filtros: rojo, verde y azul. Salieron tres fotos grises.', { pl: 1, fil: 1 }],
      ['Maxwell pone cada foto en una linterna con su color y apunta las tres al mismo sitio.', { haz: 1, mano: 0 }],
      ['Aparece la cinta en color. Tiene amarillo, y no hay ninguna linterna amarilla. ¿De dónde salió?', { col: 1, q: 1 }],
    ], 'Cada linterna alumbra un **conjunto** de puntos. El secreto está en cómo se cruzan.'),
    recuerda: xpLazo('alg-0b', simHaz('nr-cj-luces', 'Cada luz está prendida o apagada: cada color es un **subconjunto** de {roja, verde, azul}. Corre las tres tapas.',
      { hasta: c => c.m === 7, sol: { r: 1, g: 1, b: 1 }, predice: { q: '¿Cuántos colores salen, con el negro?', ops: ['Tres', 'Seis', 'Ocho'], bien: 2, porque: 'Tres luces, cada una va o no va: 2 · 2 · 2 = 8. Con todas sale el blanco.' } }, 'Ocho subconjuntos, ocho colores. El blanco es el conjunto **completo**.')),
    ideas: [
      ['Dos luces, cuatro zonas', ['cj-jugos'],
        simMira('nr-cj-pared', 'Un dibujo con círculos dentro de un marco se llama **diagrama de Venn**. Aquí lo pintan las luces.', { r: 0, g: 0 }, [
          ['El marco es U, toda la pared. A oscuras no hay nada marcado.', {}, '$U$'],
          ['La luz roja alumbra los puntos del conjunto R.', { r: 1 }, '$R$'],
          ['La verde alumbra V. Donde caen las dos hay un color nuevo.', { g: 1 }, '$V$'],
          ['Salen cuatro zonas: solo R, las dos, solo V y ninguna.', { luz: 0.35, col: 1 }],
          ['Los colores con luz roja y luz verde van en el cruce. Lo demás, a su zona.', { op: 'i' }],
        ], '¿Está en R? ¿Está en V? Eso dice la zona. Lo de ninguno, afuera pero **en U**.'),
        simHaz('nr-cj-polilla', 'Lleva la polilla a un punto que esté **en R y en V** a la vez.',
          { hasta: c => c.m === 3, sol: { p: DE(170, 90) }, predice: { q: '¿Cuántas de las cuatro zonas sirven?', ops: ['Una', 'Dos', 'Tres'], bien: 0, porque: 'Solo el cruce. En las otras falta una de las dos luces, o faltan ambas.' } }, 'Ahí estaba el amarillo de Maxwell: donde se **cruzan** las luces roja y verde.')],
      ['Unión, cruce y resta', ['cj-opera'],
        simMira('nr-cj-pared', 'Con dos conjuntos se arman otros. Mira qué colores quedan **encendidos** en cada operación.', { luz: 0.25, col: 1, op: '' }, [
          ['Unión: todo lo que está en R o en V. Son seis colores.', { op: 'a i b', t: 'R ∪ V' }, '$R \\cup V$'],
          ['Intersección: lo que está en R y en V a la vez. Amarillo y blanco.', { op: 'i', t: 'R ∩ V' }, '$R \\cap V = \\{\\text{amarillo}, \\text{blanco}\\}$'],
          ['Diferencia: lo de R que no está en V. Se quita el cruce.', { op: 'a', t: 'R − V' }, '$R - V = \\{\\text{rojo}, \\text{magenta}\\}$'],
          ['Al revés sale otra cosa. En la diferencia, el orden importa.', { op: 'b', t: 'V − R' }, '$V - R = \\{\\text{verde}, \\text{cian}\\}$'],
        ], '$\\cup$: en uno **o** en otro. $\\cap$: en uno **y** en otro. $R - V$: en R y **no** en V.'),
        simHaz('nr-cj-luces', 'Enciende un color de $R \\cap V$ que **no** sea el blanco.',
          { v: { b: 1 }, hasta: c => c.m === 3, sol: { r: 1, g: 1, b: 0 }, predice: { q: '¿Cuántos de los ocho colores hay en R ∩ V?', ops: ['Uno', 'Dos', 'Seis'], bien: 1, porque: 'Roja y verde prendidas; la azul puede ir o no: blanco y amarillo.' } }, 'Para estar en $\\cap$ hay que cumplir las **dos** condiciones; lo demás no importa.'),
        xpLazo('alg-0a', simHaz('nr-cj-polilla', 'Ahora **lleva la polilla** a un punto x de $R - V$.',
          { v: { p: DE(170, 90) }, hasta: c => c.m === 1, sol: { p: DE(92, 90) }, predice: { q: 'Un punto de R − V cumple…', ops: ['x ∈ R, x ∈ V', 'x ∈ R, x ∉ V', 'x ∉ R, x ∈ V'], bien: 1, porque: 'Restar V es sacar lo que también está en V. Queda lo rojo sin verde.' } }, '$x \\in R - V$ quiere decir $x \\in R$ y $x \\notin V$.'))],
      ['Lo que falta', ['cj-casilleros'],
        simMira('nr-cj-filtro', 'Sutton puso un **filtro rojo** frente a la cámara: solo deja pasar la luz roja. ¿Qué queda oscuro?', { k: 0 }, [
          ['Hay ocho tarjetas, una de cada color. Ese es el universal.', {}, '$U$'],
          ['Con el filtro brillan las que tienen luz roja: el conjunto R.', { k: 5 }],
          ['Las oscuras son las que no están en R. Forman su complemento.', { k: 8 }, '$R\' = \\{\\text{cian}, \\text{azul}, \\text{negro}, \\text{verde}\\}$'],
          ['Entre R y su complemento está todo U, sin repetir nada.', {}, '$R \\cup R\' = U$'],
          ['Si U fuera solo rojo, verde y azul, faltarían menos.', { u: '1' }, '$R\' = \\{\\text{verde}, \\text{azul}\\}$'],
        ], '$A\'$: lo de U que **no** está en A.'),
        simHaz('nr-cj-filtro', 'Cambia al filtro **verde** y pásalo por todas. Las oscuras son $V\'$.',
          { v: { f: 2 }, hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: '¿Cuál de estas quedará oscura?', ops: ['Blanco', 'Amarillo', 'Magenta'], bien: 2, porque: 'El magenta es roja con azul, sin verde. Blanco y amarillo sí llevan verde.' } }, '$V\' = \\{\\text{rojo}, \\text{azul}, \\text{negro}, \\text{magenta}\\}$: todo lo que no lleva verde.')],
      ['En uno, pero no en los dos', ['cj-elige-op'],
        simMira('nr-cj-pared', '¿Y si se piden los colores que llevan **exactamente una** de las dos luces, roja o verde?', { luz: 0.25, col: 1, op: '' }, [
          ['La unión trae de más: ahí están también el amarillo y el blanco.', { op: 'a i b', t: 'R ∪ V' }],
          ['Esos dos llevan ambas luces. Hay que sacar el cruce.', { op: 'i', t: 'R ∩ V' }],
          ['Quedan las dos puntas. Se llama diferencia simétrica.', { op: 'a b', t: 'R △ V' }, '$R \\triangle V$'],
          ['Es juntar las dos restas.', { col: 0.99 }, '$R \\triangle V = (R - V) \\cup (V - R)$'],
        ], '$R \\triangle V$: en uno o en otro, pero **no en los dos**.'),
        simHaz('nr-cj-luces', 'Enciende un color de $R \\triangle V$ que además lleve luz **azul**.',
          { v: { r: 1, g: 1, b: 1 }, hasta: c => c.m === 5 || c.m === 6, sol: { r: 0 }, predice: { q: '¿Cuál de estos está en R △ V?', ops: ['Blanco', 'Cian', 'Azul'], bien: 1, porque: 'El cian lleva verde y no roja: una sola de las dos. El blanco lleva ambas; el azul, ninguna.' } }, 'Sirven dos: cian y magenta. En cada uno falta **una** de las dos luces.')],
      ['Tres luces', ['cj-tres-zonas'],
        simMira('nr-cj-tres', 'Maxwell usó **tres** linternas. Con tres círculos el diagrama tiene más zonas.', { t: 1, bug: 0 }, [
          ['Una luz parte la pared en dos: adentro y afuera.', {}, '$2$'],
          ['Con la segunda ya son cuatro zonas.', { t: 2 }, '$4$'],
          ['La tercera corta cada zona en dos: ocho.', { t: 3 }, '$2^3 = 8$'],
          ['En el centro están las tres luces: blanco. La zona 8 queda afuera.', { n: 1 }, '$R \\cap V \\cap A$'],
          ['Para ubicar algo, tres preguntas: ¿está en R?, ¿en V?, ¿en A?', { n: 0.99 }],
        ], 'Tres conjuntos dan **ocho** zonas: $2^3$.'),
        xpLazo('alg-0b', simHaz('nr-cj-tres', 'Lleva la polilla a la zona que está **en R y en A, pero no en V**.',
          { hasta: c => c.m === 5, sol: { p: DE(128, 108) }, predice: { q: '¿De qué color se verá?', ops: ['Blanco', 'Magenta', 'Cian'], bien: 1, porque: 'Roja y azul, sin verde: magenta. En el centro habría también verde.' } }, 'Cada zona es un **subconjunto** de las tres luces: las que le llegan.'))],
      ['Contar sin repetir', ['cj-encuesta'],
        simMira('nr-cj-baldosas', '¿Cuántas baldosas quedan **encendidas**? Sumar las dos luces no siempre sirve.', { a: 4, b: 3, r0: 1, s: 4, V: 0 }, [
          ['La luz roja alumbra 16 baldosas.', {}, '$n(R) = 16$'],
          ['La verde alumbra 12. ¿Son 28 encendidas?', { V: 1 }, '$16 + 12 = 28$'],
          ['No: las 4 amarillas están en las dos cuentas. Se restan una vez.', { s: 3.99 }, '$n(R \\cup V) = 16 + 12 - 4 = 24$'],
          ['De 40 baldosas, las que no reciben luz son 16.', { osc: 1 }, '$40 - 24 = 16$'],
          ['Al revés también sirve: lo que la suma se pasa es el cruce.', { osc: 0 }, '$28 - 24 = 4$'],
        ], '$n(R \\cup V) = n(R) + n(V) - n(R \\cap V)$: lo común se resta **una** vez.'),
        simHaz('nr-cj-baldosas', 'Dos luces de **16** baldosas cada una. Corre la verde hasta que haya **24** encendidas.',
          { v: { a: 4, b: 4, r0: 1, s: 6 }, mueve: ['s'], hasta: c => c.u === 24, sol: { s: 3 }, predice: { q: '¿Cuántas recibirán las dos luces?', ops: ['4', '8', '12'], bien: 1, porque: 'La suma da 32 y solo hay 24: sobran 8, que se contaron dos veces.' } }, '16 + 16 − 24 = 8: la suma se **pasa** justo por el cruce.')],
    ],
    aparece: simMira('nr-cj-v0c', 'Cruzar, juntar y restar conjuntos: lo haces todos los días.', {}, [
      ['Mira tu pantalla con una lupa. No hay luz amarilla: hay roja y verde juntas.', {}, '$R \\cap V$'],
      ['Tu ojo hace lo mismo: tiene tres clases de conos y el cerebro los cruza.', { s: 1 }],
      ['Cuando buscas canciones sin algo, el buscador hace una diferencia.', { s: 2 }, '$\\text{cumbia} - \\text{con letra}$'],
      ['¿Qué departamento tiene costa en el Pacífico y en el Caribe? Solo Chocó.', { s: 3 }, '$P \\cap C = \\{\\text{Chocó}\\}$'],
    ], 'Cada filtro, cada búsqueda y cada color es una **operación** entre conjuntos.'),
    error: xpLazo('alg-0b', simHaz('nr-cj-baldosas', 'Error común: sumar **sin mirar el cruce**. Alguien anotó 16 + 12 = 28 encendidas. Corre la luz verde hasta que eso sea verdad.',
      { v: { a: 4, b: 3, r0: 1, s: 3 }, mueve: ['s'], hasta: c => c.x === 0, sol: { s: 6 }, predice: { q: 'Al empezar, ¿cuántas hay encendidas?', ops: ['28', '20', '8'], bien: 1, porque: '8 recibían las dos luces: 28 − 8 = 20. Solo se suma directo si no comparten nada.' } }, 'Sumar directo solo vale si son **disjuntos**.')),
    errorJuegos: ['cj-zonas-tienda'],
    problema: simHaz('nr-cj-fotos', 'En una exposición hay **40** fotos: 26 usan luz roja, 21 usan verde y **5** no usan ninguna. Corre la cinta verde hasta que cuadre.',
      { hasta: c => c.nada === 5, sol: { s: 14 }, predice: { q: '¿Cuántas usan las dos luces?', ops: ['7', '12', '5'], bien: 1, porque: 'Con luz hay 40 − 5 = 35. La suma da 47 y se pasa por 12: esas llevan las dos.' } }, 'Con las dos, 12. **Solo** roja: 26 − 12 = 14. **Solo** verde: 21 − 12 = 9.'),
    final: simMira('nr-cj-londres', 'Vuelve a **Londres**. ¿De dónde salió el amarillo?', { ret: 0, pl: 1, haz: 1, col: 1 }, [
      ['Donde la cinta es amarilla caen la luz roja y la verde a la vez.', { am: 1 }, '$R \\cap V$'],
      ['Donde es roja y no amarilla, la verde no llega.', { am: 2 }, '$R - V$'],
      ['La sorpresa: aquellas placas casi no veían el rojo. No debió funcionar.', { am: 0, col: 0.3 }],
      ['Un siglo después se propuso por qué: la tela roja quizá reflejaba luz ultravioleta, y la placa sí la veía.', { uv: 1, col: 1 }],
      ['Hoy tu pantalla repite el truco en cada punto.', { uv: 0, pix: 1 }],
    ], 'Tres conjuntos de puntos, bien **cruzados**, hacen todos los colores.'),
    cierre: 'Cada operación es una parte del diagrama. Al contar, lo común va una vez.',
  });
}
;
//#archivo js/explora-ari-numeros.js
// Aritmética · «Sistemas numéricos y axiomas» contado con historias (spec 2026-12-27-aritmetica-narrada): el hueso de Ishango, la cuerda
// de Pitágoras, la tablilla YBC 7289, Hamilton en el puente, el USS Yorktown y los signos de Harriot. Cada lección va con xpNarra
// (js/explora-molde.js), que reparte entre las ideas los ejercicios de js/courses/aritmetica-numeros.js. Los modelos se llaman
// `nr-nm-…`. Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  // Las sombras y los velos llevan su transparencia en el relleno: el motor de movimiento deja la opacidad de una pieza en 1.
  const tul = f => (...a) => f(...a).replace(/class="hi (velo2?|luz)"/, (_, k) => (k === 'velo' ? 'class="hi negro" fill-opacity=".2"' : `class="hi blanco" fill-opacity="${k === 'luz' ? 0.75 : 0.2}"`));
  const H = { ...HIS, r: tul(HIS.r), c: tul(HIS.c), e: tul(HIS.e), p: tul(HIS.p) }, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x)), lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const F = (n, d) => `\\tfrac{${n}}{${d}}`, sg = x => String(x).replace('-', '−');
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${R(x * 10) / 10}" y="${R(y * 10) / 10}" style="text-anchor:${a}">${s}</text>`;
  const ficha = (x, y, s, cls = 'papel', w = 46, k = 'ficha') => H.f(1, H.r(x - w / 2, y - 14, w, 28, cls, 7) + tinta(x, y + 6, s, 'b'), k);   // un número en su tarjeta
  // Una recta numerada de noche: de lo a hi entre x0 y x1.
  const eje = (x0, x1, lo, hi, y, cada = 1, dy = 24) => H.l(x0, y, x1, y, 'lib fino') + lista(hi - lo + 1, i => { const x = x0 + i * (x1 - x0) / (hi - lo); return H.l(x, y - 5, x, y + 5, 'lib fino') + ((lo + i) % cada ? '' : H.t(x, y + dy, sg(lo + i), 's hm')); }).join('');

  // ================================================================================== alg-11 · el hueso de Ishango
  const GRUPOS = [11, 13, 17, 19], HX = i => { let g = 0, a = 0; while (g < 3 && i >= a + GRUPOS[g]) a += GRUPOS[g++]; return 42 + i * 4 + g * 9; };
  const BORDE = [38, 87, 148, 225, 305];   // dónde termina cada grupo de marcas
  // El hueso visto de cerca, con su punta de cuarzo; n: cuántas de las 60 marcas de una orilla ya se ven.
  const hueso = (y, n, k = 0) => H.p(`M12 ${y + 4} Q20 ${y - 6} 40 ${y - 4} Q170 ${y + 6} 300 ${y - 6} Q328 ${y - 8} 326 ${y + 22} Q328 ${y + 52} 300 ${y + 48} Q170 ${y + 38} 40 ${y + 48} Q20 ${y + 50} 12 ${y + 40} Z`, 'barro') + H.p(`M12 ${y + 32} Q170 ${y + 26} 326 ${y + 32} Q326 ${y + 52} 300 ${y + 48} Q170 ${y + 38} 40 ${y + 48} Q20 ${y + 50} 12 ${y + 40} Z`, 'velo')
    + H.p(`M14 ${y + 10} L2 ${y + 22} L14 ${y + 34} Q20 ${y + 22} 14 ${y + 10} Z`, 'vidrio') + lista(60, i => H.f(c01(n - i), H.l(HX(i) + 2, y + 6, HX(i) + 2, y + 27, i < k - 0.5 ? 'lir fino' : 'lig fino'), `m${i}`)).join('');
  const pez = (x, y, s = 1, cls = 'azul', k = 'pez') => H.g(x, y, s, H.p('M10 0 L21 -8 V8 Z', cls) + H.e(0, 0, 14, 7.5, cls) + H.p('M-13 2 Q0 12 12 2 Q0 5 -13 2 Z', 'velo') + H.c(-8, -1.6, 1.5, 'negro'), 0, k);
  M['nr-nm-ishango'] = {
    ...quieta, alto: 184, v: { ex: 1, n: 0, gr: 0, q: 0, luna: 0, no: 0, deuda: 0, pr: 0 },
    dib(v) {
      const z = 1 - v.ex;
      return H.noche(184) + H.f(v.ex, H.p('M0 92 L70 48 L112 78 L168 34 L238 84 L290 60 L340 90 V110 H0 Z', 'monte') + H.r(0, 88, 340, 26, 'agua') + H.p('M20 98 H78 M130 104 H196 M250 96 H310', 'lia fino') + H.suelo(108, 184, 'barro2')
        + H.p('M118 122 H232 L222 178 H128 Z', 'negro') + H.p('M124 140 H226 M127 158 H223', 'li') + H.p('M156 166 L190 160 L193 166 L158 172 Z', 'barro') + H.p('M193 160 L201 162 L193 168 Z', 'vidrio')
        + nom(H.persona(82, 172, 1.25, { tela: 3, pelo: 'gorro', mano: [32, -14] }), 'cava') + nom(H.persona(272, 172, 1.25, { tela: 1, piel: 2, mano: [-30, -20] }), 'cava2') + H.t(170, 24, 'Ishango, 1950', 'ho'), 'excava')
        + H.f(z, H.g(0, 0, 1, hueso(70, v.n).replace(/<g data-xk="m\d+" opacity="([\d.]+)">(.*?)<\/g>/g, (_, o, d) => (o > 0.5 ? d : '')), 0, 'hueso'), 'cerca')
        + H.f(v.gr, GRUPOS.map((g, i) => H.t((BORDE[i] + BORDE[i + 1]) / 2 + 4, 58, g, 'b ho')).join(''), 'grupos') + H.f(v.pr, H.t(170, 26, 'solo primos', 'b hl'), 'primos')
        + H.f(v.q, H.t(170, 158, '¿qué contaban?', 'B ho'), 'duda') + H.f(v.luna, lista(5, i => H.c(74 + i * 48, 158, 11, 'luna') + H.c(74 + i * 48 + (i - 2) * 9, 158, i === 2 ? 0 : 11, 'cielo')).join(''), 'lunas')
        + H.f(v.no, H.t(170, 26, 'con marcas: 1, 2, 3, 4…', 'hl'), 'si') + H.f(v.deuda, H.t(170, 158, 'sin marcas: 0, −1, −2, −3…', 'hr'), 'nohay');
    },
  };
  M['nr-nm-grupos'] = {
    alto: 160, v: { k: 0 },
    mandos: { k: { et: 'Hasta qué grupo', min: 0, max: 4, paso: 1, cara: 'h', en: v => { const i = Math.min(3, Math.floor(v.k)); return [BORDE[i] + (BORDE[i + 1] - BORDE[i]) * (v.k - i) + 4, 124]; }, de: x => { let i = 0; while (i < 3 && x - 4 > BORDE[i + 1]) i++; return i + (x - 4 - BORDE[i]) / (BORDE[i + 1] - BORDE[i]); } } },
    calc: v => ({ s: GRUPOS.slice(0, R(v.k)).reduce((a, b) => a + b, 0) }),
    dib: (v, K, c) => H.noche(160) + H.g(0, 0, 1, hueso(52, 60, c.s), 0, 'hueso') + GRUPOS.map((g, i) => H.t((BORDE[i] + BORDE[i + 1]) / 2 + 4, 38, g, i < v.k - 0.5 ? 'b ho' : 'b hm')).join(''),
    lee: (v, c) => (v.k ? `$${GRUPOS.slice(0, R(v.k)).join(' + ')}${v.k > 1 ? ` = ${c.s}` : ''}$` : ''),
    dice: (v, c) => (v.k ? `Llevas ${c.s} marcas en ${R(v.k)} ${R(v.k) === 1 ? 'grupo' : 'grupos'}.` : 'Arrastra la manija por el hueso, de grupo en grupo.'),
  };
  // Una marca por cada pescado. n: pescados y marcas; sig: se anuncia el siguiente.
  M['nr-nm-marcas'] = {
    ...quieta, alto: 168, v: { n: 0, sig: 0, cero: 0, sin: 0 },
    dib: v => H.noche(168) + H.suelo(74, 168, 'agua2') + lista(12, i => H.f(c01(v.n - i), pez(28 + (i % 6) * 56, 34 + (i / 6 | 0) * 28, 0.95, i % 2 ? 'vidrio' : 'azul', `z${i}`), `pz${i}`)).join('')
      + H.r(20, 92, 300, 34, 'barro', 14) + H.r(20, 114, 300, 12, 'velo', 6) + lista(12, i => H.f(c01(v.n - i), H.l(40 + i * 23, 98, 40 + i * 23, 114, 'lig'), `ra${i}`)).join('')
      + H.f(v.cero, H.t(170, 48, 'sin pescados, sin marcas', 'ho'), 'cero') + H.f(v.sin, H.t(308, 112, '…', 'B tinta'), 'sigue') + H.t(170, 152, v.n > 0.5 ? R(v.n) : '', 'B ho'),
  };
  // Ocho pescados que se van dando de a uno. g: los dados.
  M['nr-nm-reparte'] = {
    alto: 166, v: { g: 0 },
    mandos: { g: { et: 'Pescados que se dan', min: 0, max: 8, paso: 1, cara: 'h', en: v => [314 - v.g * 35, 88], de: x => (314 - x) / 35 } },
    calc: v => ({ q: 8 - v.g }),
    dib: (v, K, c) => H.noche(166) + H.r(20, 26, 300, 42, 'barro2', 10) + lista(8, i => pez(50 + i * 35, 45 + c01(v.g - (7 - i)) * 74, 0.95, i < c.q - 0.01 ? 'oro' : 'gris', `p${i}`)).join('') + H.l(314 - v.g * 35, 18, 314 - v.g * 35, 84, 'lib')
      + H.t(24, 17, 'quedan', 's hm', 'start') + H.t(80, 18, R(c.q), 'b ho') + H.t(170, 154, 'los que se dan', 's hm'),
    lee: (v, c) => `$8 - ${v.g} = ${c.q}$`, dice: (v, c) => (c.q ? `${c.q === 1 ? 'Queda' : 'Quedan'} ${c.q}: es un número natural.` : 'No queda ninguno: 0 no es un número natural.'),
  };
  // Dos números entran, el resultado cae dentro de ℕ o por fuera. x: 1 = adentro.
  M['nr-nm-cerrada'] = {
    ...quieta, alto: 172, v: { a: 60, b: 48, op: '+', res: '108', x: 1, s: 0 },
    dib: v => H.noche(172) + H.r(118, 34, 128, 124, 'velo2', 44) + H.t(150, 66, 'ℕ', 'B ha') + ficha(42, 62, R(v.a), 'barro', 54, 'fa') + H.t(42, 100, v.op, 'B ho') + ficha(42, 124, R(v.b), 'barro', 54, 'fb')
      + H.l(76, 95, 100, 95, 'lio') + H.p('M96 88 L106 95 L96 102 Z', 'oro') + H.f(v.s, ficha(292 - 110 * v.x, 104, v.res, v.x > 0.5 ? 'lima' : 'rojo', 62, 'res') + H.t(292 - 110 * v.x, 136, v.x > 0.5 ? 'se queda' : 'se sale', v.x > 0.5 ? 's hl' : 's hr'), 'sale'),
  };
  // Doce marcas; se restan b saltando a la izquierda. La zona de ℕ empieza en el 1.
  const SX = x => 22 + (x + 6) * 16.4;
  M['nr-nm-salto'] = {
    alto: 150, v: { b: 0, a: 12 },
    mandos: { b: { et: 'Cuánto se resta', min: 0, max: 17, paso: 1, cara: 'h', en: v => [SX(v.a - v.b), 62], de: (x, y, v) => v.a - ((x - 22) / 16.4 - 6) } },
    calc: v => ({ r: v.a - v.b }),
    dib: (v, K, c) => H.noche(150) + H.r(SX(1) - 8, 82, SX(12) - SX(1) + 16, 20, 'verde', 9) + eje(SX(-6), SX(12), -6, 12, 92, 2, 30) + H.t(SX(6.5), 142, 'aquí vive ℕ', 's hl') + H.p(`M${SX(v.a)} 84 V40 H${R(SX(c.r) * 10) / 10} V56`, 'lio fino') + H.t(Math.min(SX(v.a) - 6, SX(v.a - v.b / 2) + 10), 32, `− ${R(v.b)}`, 'b ho') + H.c(SX(v.a), 92, 5, 'oro') + H.c(SX(c.r), 92, 8, c.r > 0.5 ? 'lima' : 'rojo'),
    lee: (v, c) => `$${v.a} - ${v.b} = ${c.r}$`, dice: (v, c) => (c.r > 0 ? `${c.r} es natural: este caso no desmiente la regla.` : `${sg(c.r)} no es natural: este es un contraejemplo.`),
  };
  // La vara de medir el lago. T: nivel del agua; anota: la cuenta al lado.
  const LY = t => 88 - t * 9.2;
  const lago = (v, K) => H.noche(178) + H.r(0, LY(v.T), 340, 178 - LY(v.T), 'agua', 0) + H.p(`M0 ${R(LY(v.T) * 10) / 10} q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t32 0 v7 H0 Z`, 'azul')
    + H.p('M218 178 L232 118 L262 76 L340 70 V178 Z', 'barro2') + H.p('M262 76 L340 70 V84 L256 86 Z', 'hoja2') + nom(H.persona(300, 74, 0.9, { tela: 3, piel: 2, mano: [-18, -38] }), 'mira')
    + H.r(92, 14, 14, 160, 'papel', 3) + lista(15, i => { const t = 6 - i; return H.l(92, LY(t), t % 2 ? 99 : 106, LY(t), 'lig fino') + (t % 2 ? '' : H.t(84, LY(t) + 4, sg(t), `s ${t ? '' : 'ho'}`, 'end')); }).join('') + H.l(92, LY(0), 262, LY(0), 'lio pun')
    + H.f(v.ir, H.l(134, LY(v.de), 134, LY(v.T) - (v.T > v.de ? -9 : 9), 'lir') + H.p(`M126 ${LY(v.T) - (v.T > v.de ? -10 : 10)} H142 L134 ${LY(v.T)} Z`, 'rojo'), 'baja') + H.f(v.nota ? 1 : 0, H.t(186, 34, v.nota || '', 'b ho'), 'nota');
  M['nr-nm-lago'] = {
    alto: 178, v: { T: 4, de: 4, ir: 0, nota: '' },
    mandos: { T: { et: 'Nivel del agua', min: -8, max: 6, paso: 1, cara: 'v', en: v => [180, LY(v.T)], de: (x, y) => (88 - y) / 9.2 } },
    calc: v => ({ T: v.T }), dib: lago, lee: v => `$\\text{nivel} = ${R(v.T)}$`,
    dice: v => (v.T > 0 ? `${R(v.T)} por encima de la marca del cero.` : v.T < 0 ? `${R(-v.T)} por debajo de la marca: es ${sg(R(v.T))}.` : 'Justo en la marca: el nivel es 0.'),
  };
  // Las cajas ℕ dentro de ℤ, y un resultado que cae donde le toca. z: 0 afuera, 1 en ℤ, 2 en ℕ.
  const cajas = (z, res, cu, s = 1) => { const x = [298, 184, 74][0] + (z < 1 ? z * -114 : -114 - (z - 1) * 110), y = 112; return H.noche(176) + H.r(12, 44, 236, 122, 'monte', 30) + H.r(24, 74, 104, 82, 'velo2', 26) + H.t(222, 72, 'ℤ', 'B ha') + H.t(76, 96, 'ℕ', 'b hl') + H.t(170, 28, cu, 'b ho') + H.f(s, ficha(x, y + 14, res, z > 1.5 ? 'lima' : z > 0.5 ? 'azul' : 'rojo', 62, 'cae'), 'res'); };
  M['nr-nm-cajas'] = { ...quieta, alto: 176, v: { z: 2, res: '6', cu: '10 − 4', s: 0 }, dib: v => cajas(v.z, v.res, v.cu, v.s) };
  const cota = x => String(R(x * 100) / 100);
  M['nr-nm-reparto'] = {
    alto: 176, v: { p: 1, n: 12 },
    mandos: { p: { et: 'Entre cuántas personas', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + v.p * 44, 26], de: x => (x - 40) / 44 } },
    calc: v => ({ r: v.n / v.p, ok: v.n % v.p === 0 }),
    dib(v, K, c) {
      const p = Math.max(1, R(v.p)), ok = v.n % p === 0;
      return H.noche(176) + H.l(84, 26, 304, 26, 'li') + lista(6, i => H.t(84 + i * 44, 66, i + 1, `s ${i + 1 === p ? 'ho' : 'hm'}`)).join('') + H.t(40, 32, `${v.n} ÷`, 'b ho') + H.r(12, 76, 236, 90, 'monte', 24) + H.t(228, 98, 'ℤ', 'b ha')
        + lista(p, i => H.f(1, nom(H.persona(36 + i * 34, 158, 0.6, { tela: i % 3 + 1, piel: i % 2 + 1 }), `q${i}`), `per${i}`)).join('') + H.f(1, ficha(ok ? 228 : 294, 128, cota(v.n / p), ok ? 'lima' : 'rojo', 56, 'parte'), 'result');
    },
    lee: (v, c) => `$${v.n} \\div ${v.p} = ${cota(c.r)}$`, dice: (v, c) => (c.ok ? `A cada quien le tocan ${cota(c.r)} pescados justos: es entero.` : `Da ${cota(c.r)}: habría que partir un pescado. Se sale de ℤ.`),
  };
  // Postes en el lago y una garza que salta. x: dónde está; a, b: extremos; c: los de en medio encendidos.
  const PX = x => 24 + (x + 6) * 24.3;
  const garza = (x, y) => H.g(x, y, 1, H.l(-2, 0, -2, -16, 'lio fino') + H.l(4, 0, 4, -16, 'lio fino') + H.p('M-18 -18 Q-6 -32 10 -24 Q12 -16 2 -14 Q-10 -12 -18 -18 Z', 'papel') + H.p('M8 -22 Q18 -30 11 -40 Q8 -48 16 -50', 'lib') + H.c(17, -50, 4, 'papel') + H.p('M20 -52 L32 -48 L20 -47 Z', 'oro') + H.p('M-16 -18 Q-6 -24 4 -18 Q-6 -14 -16 -18 Z', 'gris'), 0, 'garza');
  const postes = v => H.noche(168) + H.r(0, 108, 340, 60, 'agua2', 0) + H.p('M0 108 H340 V113 H0 Z', 'agua') + lista(13, i => { const n = i - 6, en = n > v.a && n < v.b && n <= v.x + 0.01; return H.r(PX(n) - 5, 86, 10, 48, en ? 'oro' : n === v.a || n === v.b ? 'azul' : 'tronco', 3) + H.t(PX(n), 158, sg(n), `s ${en ? 'ho' : 'hm'}`); }).join('') + garza(PX(v.x) - 1, 86 - 20 * Math.abs(Math.sin(v.x * Math.PI))) + H.t(170, 24, v.nota || '', 'ho');
  M['nr-nm-postes'] = {
    alto: 168, v: { x: 0, a: -7, b: -7, nota: '' },
    mandos: { x: { et: 'Dónde para la garza', min: -4, max: 2, paso: 1, cara: 'h', en: v => [PX(v.x), 112], de: x => (x - 24) / 24.3 - 6 } },
    calc: v => ({ n: Math.max(0, Math.min(v.x, v.b - 1) - v.a) }), dib: postes,
    lee: (v, c) => `$\\text{en medio: } ${R(c.n)}$`, dice: (v, c) => (v.x >= v.b ? `Llegó. En medio quedaron ${c.n} postes; los extremos no se cuentan.` : `Va en el ${sg(R(v.x))}. Lleva ${R(c.n)} ${R(c.n) === 1 ? 'poste' : 'postes'} de en medio.`),
  };
  // El corte del terreno: campamento a 6 m, lago a 0; h: altura de quien baja.
  const EY = h => 82 - h * 8.4;
  M['nr-nm-foso'] = {
    alto: 184, v: { h: 6 },
    mandos: { h: { et: 'Altura de la excavadora', min: -10, max: 6, paso: 1, cara: 'v', en: v => [254, EY(v.h) - 8], de: (x, y) => (74 - y) / 8.4 } },
    calc: v => ({ b: 6 - v.h }),
    dib: (v, K, c) => H.noche(184) + H.r(0, EY(0), 80, 184 - EY(0), 'agua', 0) + H.p(`M60 184 L84 ${EY(0)} L128 ${EY(6)} H340 V184 Z`, 'barro2') + H.p(`M76 ${EY(-3)} H340 M68 ${EY(-7)} H340`, 'li') + H.r(188, EY(6), 44, 146, 'negro', 0) + H.p('M278 32 L302 4 L326 32 Z', 'papel') + H.p('M302 4 L326 32 H308 Z', 'velo')
      + lista(9, i => H.l(150, EY(6 - i * 2), 158, EY(6 - i * 2), 'lib fino') + H.t(144, EY(6 - i * 2) + 4, sg(6 - i * 2), 's', 'end')).join('') + H.l(154, EY(6), 154, EY(-10), 'lib fino') + H.l(0, EY(0), 188, EY(0), 'lio pun') + H.l(210, EY(6), 210, EY(v.h) - 26, 'lib fino') + nom(H.persona(210, EY(v.h) + 0, 0.42, { tela: 3, pelo: 'gorro', mano: [0, -76] }), 'baja') + H.t(40, 108, 'lago', 's'),
    lee: (v, c) => `$6 - ${c.b} = ${v.h}$`, dice: (v, c) => (!c.b ? 'Arrastra hacia abajo: está en el campamento, a 6 m.' : `Bajó ${c.b} m. Está ${v.h > 0 ? `${v.h} m sobre` : v.h < 0 ? `${-v.h} m bajo` : 'justo al nivel d'}${v.h ? ' el nivel del lago' : 'el lago'}.`),
  };
  M['nr-nm-v11'] = hisVueltas([
    () => H.p('M0 146 Q90 128 170 142 T340 138 V180 H0 Z', 'hoja2') + lista(4, i => H.l(62 + i * 64, 146, 62 + i * 64, 98, 'liv') + lista(6, k => H.e(62 + i * 64 + 11 * Math.cos(k * Math.PI / 3), 90 + 11 * Math.sin(k * Math.PI / 3), 7, 7, 'oro')).join('') + H.c(62 + i * 64, 90, 7, 'rojo2') + H.t(62 + i * 64, 168, i + 1, 'b')).join('') + H.g(292, 48, 1.3, H.e(-3, -11, 6, 9, 'vidrio') + H.e(6, -11, 6, 9, 'vidrio') + H.e(0, 0, 14, 9, 'oro') + H.p('M-5 -8 V8 M2 -9 V9', 'lig') + H.c(-13, -1, 5.5, 'negro'), 0, 'abeja'),
    () => H.r(110, 20, 120, 88, 'gris2', 4) + H.r(110, 108, 120, 56, 'negro', 0) + H.r(0, 108, 110, 72, 'tierra', 0) + H.r(230, 108, 110, 72, 'tierra', 0) + ['4', '3', '2', '1', '−1', '−2'].map((t, i) => (i < 4 ? H.r(124, 26 + i * 21, 20, 13, 'oro', 2) + H.r(150, 26 + i * 21, 20, 13, 'vidrio', 2) : H.r(122, 114 + (i - 4) * 26, 60, 18, 'gris2', 3)) + H.t(206, (i < 4 ? 37 + i * 21 : 128 + (i - 4) * 26), t, i < 4 ? 'b' : 'b hr')).join(''),
    () => H.p('M40 120 L128 22 L206 120 Z', 'piedra') + H.p('M100 52 L128 22 L152 52 L140 62 L128 52 L114 64 Z', 'nieve') + H.r(0, 120, 340, 60, 'agua', 0) + H.p('M0 120 H40 L206 120 L228 180 H0 Z', 'barro2') + H.l(0, 120, 340, 120, 'lio pun') + H.t(196, 44, 'más de 5 000 m', 'hl', 'start') + H.t(326, 112, '0: el mar', 's ho', 'end') + H.t(284, 158, 'bajo cero', 'hr'),
    () => H.r(40, 34, 260, 112, 'hoja2', 10) + H.p('M50 44 H290 V136 H50 Z M170 44 V136', 'lib fino') + H.c(170, 90, 20, 'velo2') + ficha(110, 90, '+3', 'lima', 62, 'fav') + ficha(230, 90, '−3', 'rojo', 62, 'con') + H.t(170, 168, 'diferencia de gol', 's hm'),
  ]);

  xpNarra('alg-11', {
    historia: simMira('nr-nm-ishango', 'Esta es la historia de un **hueso** que alguien usó para contar, mucho antes de que existieran las cifras.', {}, [
      ['Año 1950. A orillas de un lago del Congo, un equipo excava en un sitio llamado Ishango.', {}],
      ['Sale un hueso pequeño, que cabe en la mano, con un cuarzo en la punta.', { ex: 0 }],
      ['Está lleno de marcas. Las hicieron hace unos 20 000 años.', { n: 60 }],
      ['Y no están al azar. En una orilla van once, trece, diecisiete y diecinueve.', { gr: 1 }],
      ['Alguien contaba. ¿Qué contaba? ¿Y hasta dónde se puede llegar solo con marcas?', { q: 1 }],
    ], 'Una marca por cada cosa: así empiezan los números.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-nm-grupos', 'Cuenta esa orilla del hueso. Pasa **la manija** por los cuatro grupos.',
      { v: { k: 0 }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuántas marcas hay en total?', ops: ['50', '60', '70'], bien: 1, porque: 'Por parejas sale fácil: 11 + 19 = 30 y 13 + 17 = 30. Juntas, 60.' } }, 'Sumar es juntar marcas: $11 + 13 + 17 + 19 = 60$.')),
    ideas: [
      ['Contar con marcas', ['rr-hasta-donde'],
        simMira('nr-nm-marcas', 'Imagina a alguien de Ishango que vuelve de **pescar**. Hace una marca por cada pescado.', {}, [
          ['Un pescado, una marca. Otro pescado, otra marca.', { n: 2 }],
          ['Los números de contar se llaman naturales. Su conjunto es ℕ.', { n: 5 }, '$\\mathbb{N} = \\{1, 2, 3, 4, 5, \\ldots\\}$'],
          ['No se acaban: siempre cabe una marca más. Después de cada natural viene otro.', { n: 11, sin: 1 }, '$11 + 1 = 12$'],
          ['¿Y un día sin pesca? No hay nada que marcar.', { n: 0, sin: 0, cero: 1 }],
          ['Por eso aquí el cero no es natural. El primero es el 1.', { n: 1, cero: 0 }, '$0 \\notin \\mathbb{N}$'],
        ], 'Naturales: $1, 2, 3, \\ldots$ Siempre hay un **siguiente**, y el primero es el 1.'),
        simHaz('nr-nm-reparte', 'Hay **8** pescados y se van dando de a uno. ¿Hasta cuántos se dan si lo que queda debe seguir siendo un **natural**? Arrastra **la línea**.',
          { v: { g: 0 }, hasta: c => c.q === 1, sol: { g: 7 }, predice: { q: '¿Cuántos se pueden dar, a lo sumo?', ops: ['8', '9', '7'], bien: 2, porque: 'Con 7 queda 1, que es natural. Con 8 queda 0, que no está en ℕ.' } }, 'Quitar todo da 0, y el 0 ya está fuera de ℕ.')],
      ['Sumar cabe, restar no siempre', ['rr-contraejemplos'],
        simMira('nr-nm-cerrada', 'El hueso tiene **tres** filas de marcas: 60, 60 y 48. Juntémoslas y miremos dónde cae el resultado.', { s: 0 }, [
          ['Dos filas juntas: 108 marcas. Es otro número de contar.', { s: 1 }, '$60 + 48 = 108$'],
          ['Con las tres, 168. Sumar naturales siempre da un natural.', { a: 108, b: 60, res: '168' }, '$108 + 60 = 168$'],
          ['Multiplicar también. Se dice que ℕ es cerrado para la suma y el producto.', { a: 6, b: 8, op: '·', res: '48' }, '$6 \\cdot 8 = 48$'],
          ['Pero si hay 9 marcas, no se pueden borrar 21.', { a: 9, b: 21, op: '−', res: '¿?', x: 0 }, '$9 - 21 = \\,?$'],
          ['Un solo caso así basta para tumbar la regla. Se llama contraejemplo.', { res: '−12' }, '$9 - 21 \\notin \\mathbb{N}$'],
        ], '**Cerrado**: el resultado nunca se sale. Basta un **contraejemplo** para negarlo.'),
        simHaz('nr-nm-salto', 'Alguien afirma: «si a 12 le resto un natural, siempre queda un natural». Mueve **el salto** hasta encontrar un contraejemplo.',
          { v: { b: 3 }, hasta: c => c.r < 1, sol: { b: 14 }, predice: { q: '¿Cuál es el primero que sirve?', ops: ['Restar 13', 'Restar 12', 'Restar 11'], bien: 1, porque: '12 − 12 = 0 ya no es natural. De ahí en adelante, todos son contraejemplos.' } }, 'Restar un número **igual o mayor** se sale de ℕ.')],
      ['Nacen los enteros', ['rr-tabla-posiciones', 'rr-borde-recta'],
        simMira('nr-nm-lago', 'Al lado del lago hay una **vara**. El 0 marca la altura de la orilla en un día normal.', { T: 0, de: 0 }, [
          ['Llueve y el agua sube 4. Ese número ya lo conoces.', { T: 4, nota: '4' }, '$0 + 4 = 4$'],
          ['Llega el verano y baja 7. Pasa por el cero y sigue bajando.', { de: 4, T: -3, ir: 1, nota: '4 − 7' }],
          ['Queda 3 por debajo de la marca. Se escribe con un signo menos.', { nota: '−3' }, '$4 - 7 = -3$'],
          ['Naturales, cero y negativos forman los enteros. Su conjunto es ℤ.', { ir: 0, nota: 'ℤ' }, '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$'],
          ['Si en un mes entran 2 y salen 8, el cambio es lo que entra menos lo que sale.', { de: 0, T: -6, ir: 1, nota: '2 − 8' }, '$2 - 8 = -6$'],
        ], 'ℤ junta los naturales, el **0** y los **negativos**. Ahora toda resta tiene respuesta.'),
        xpLazo('ari-signos-2', simHaz('nr-nm-lago', 'El lago está en **3** y en la sequía baja **10**. Lleva **el agua** a su nuevo nivel.',
          { v: { T: 3 }, hasta: (c, v) => v.T === -7, sol: { T: -7 }, predice: { q: '¿En qué nivel queda?', ops: ['7', '−7', '−13'], bien: 1, porque: 'Con 3 llega al cero y le faltan 7 más hacia abajo: 3 − 10 = −7.' } }, 'Si se quita más de lo que hay, el resultado queda **bajo cero**.'))],
      ['Dónde cae cada resultado', ['rr-donde-cae', 'rr-cerradura'],
        simMira('nr-nm-cajas', 'Ahora hay dos cajas, una dentro de otra: ℕ dentro de ℤ. ¿Dónde **cae** cada cuenta?', {}, [
          ['Diez menos cuatro da 6: cae en la caja pequeña.', { s: 1 }, '$6 \\in \\mathbb{N}$'],
          ['Al revés da −6: es entero, pero no natural.', { z: 1, res: '−6', cu: '4 − 10' }, '$-6 \\in \\mathbb{Z}$'],
          ['Multiplicar enteros también da un entero. Sumar, restar y multiplicar no se salen de ℤ.', { res: '−20', cu: '(−4) · 5' }],
          ['¿Y repartir? Nueve pescados entre dos personas dan 4.5. Se sale de las dos cajas.', { z: 0, res: '4.5', cu: '9 ÷ 2' }, '$4.5 \\notin \\mathbb{Z}$'],
          ['Entonces ℤ no es cerrado para la división. Un contraejemplo bastó.', { cu: 'ℤ no es cerrado para ÷' }],
        ], 'En ℤ se suma, se resta y se multiplica **sin salir**. Dividir todavía se sale.'),
        xpLazo('ari-operar-4', simHaz('nr-nm-reparto', 'Se reparten **12** pescados. Cambia **entre cuántas personas** hasta que el resultado se salga de ℤ.',
          { v: { p: 1 }, hasta: c => !c.ok, sol: { p: 5 }, predice: { q: '¿Con cuántas personas se sale?', ops: ['4', '6', '5'], bien: 2, porque: '4 y 6 dividen a 12. El 5 no: deja residuo 2, y el resultado es 2.4.' } }, 'Dividir enteros da un entero **a veces**. Para ser cerrado tendría que pasar **siempre**.'))],
      ['Vecinos sin nada en medio', ['rr-entre-enteros'],
        simMira('nr-nm-postes', 'Los enteros están como **postes** en el lago: todos a la misma distancia.', { x: -6 }, [
          ['Cada entero tiene un siguiente, un paso a la derecha. Después del 2 está el 3.', { x: 2, a: 2, b: 3, nota: '2 → 3' }],
          ['Entre dos enteros seguidos no cabe ningún otro: solo hay agua.', { x: 3, nota: 'nada en medio' }],
          ['Con los negativos pasa igual. El siguiente de −1 es 0, y el anterior es −2.', { a: -2, b: 0, x: -1, nota: '−2 · −1 · 0' }],
          ['¿Cuántos enteros hay entre −2 y 2? Sin contar los extremos: −1, 0 y 1.', { a: -2, b: 2, x: 1, nota: 'son tres' }, '$-1,\\ 0,\\ 1$'],
        ], 'Entre dos enteros **seguidos** no hay otro. «Entre» no cuenta los extremos.'),
        simHaz('nr-nm-postes', 'Una garza sale del poste **−4** y va saltando hasta el **2**. Llévala y cuenta los postes que quedan **en medio**.',
          { v: { x: -4, a: -4, b: 2 }, hasta: (c, v) => v.x === 2, sol: { x: 2 }, predice: { q: '¿Cuántos hay entre −4 y 2?', ops: ['5', '6', '7'], bien: 0, porque: '−3, −2, −1, 0 y 1. Da 6 saltos, pero en medio solo hay 5 postes.' } }, 'Saltos y postes de en medio no son lo mismo: siempre hay un salto más.')],
    ],
    aparece: simMira('nr-nm-v11', 'Naturales y enteros están **por todas partes**, no solo en los huesos.', {}, [
      ['En experimentos, las abejas aprenden a parar en la tercera o la cuarta señal: cuentan.', {}],
      ['Un ascensor usa enteros. Los sótanos quedan bajo la calle.', { s: 1 }, '$-1,\\ -2$'],
      ['Los mapas ponen el cero en el mar: arriba, las montañas; abajo, el fondo.', { s: 2 }],
      ['Y en el fútbol, un equipo puede tener diferencia de gol negativa.', { s: 3 }, '$1 - 4 = -3$'],
    ], 'ℕ responde «¿cuántos?». ℤ, además, «¿a qué lado del **cero**?».'),
    error: xpLazo('ari-signos-1', simHaz('nr-nm-lago', 'Error común: creer que **−8** es mayor que **−3** porque 8 es mayor que 3. Lleva el agua al **mayor** de esos dos niveles.',
      { v: { T: -6 }, hasta: (c, v) => v.T === -3, sol: { T: -3 }, predice: { q: '¿Con cuál queda el agua más alta?', ops: ['Con −8', 'Es igual', 'Con −3'], bien: 2, porque: '−3 está más cerca de la marca. Entre negativos, el que parece grande es el menor.' } }, 'Más arriba, o más a la derecha, es **mayor**: $-8 < -3$.')),
    errorJuegos: [],
    problema: simHaz('nr-nm-foso', 'Un campamento está **6 m** sobre el nivel de un lago. Desde ahí, una arqueóloga baja **9 m** por un foso. Llévala hasta su altura final.',
      { hasta: (c, v) => v.h === -3, sol: { h: -3 }, predice: { q: '¿Qué altura anota y dónde está?', ops: ['3, en ℕ', '−3, en ℤ', '−15, en ℤ'], bien: 1, porque: '6 − 9 = −3: entero, pero no natural. Quedó tres metros bajo el lago.' } }, '$6 - 9 = -3$: sin ℤ, esa altura no se podría escribir.'),
    final: simMira('nr-nm-ishango', 'Volvamos al **hueso** de Ishango.', { ex: 0, n: 60, gr: 1 }, [
      ['Con marcas se llega tan lejos como quieras: cada natural tiene un siguiente.', { no: 1 }, '$1, 2, 3, \\ldots$'],
      ['Pero ninguna marca dice cero, ni «me faltan tres». Eso llegó miles de años después.', { deuda: 1 }, '$\\mathbb{N} \\subset \\mathbb{Z}$'],
      ['¿Y qué contaban? Una idea es que llevaban la cuenta de la Luna.', { deuda: 0, luna: 1 }],
      ['La sorpresa: once, trece, diecisiete y diecinueve son justo los primos entre 10 y 20.', { luna: 0, no: 0, pr: 1 }],
      ['¿Lo sabían, o es casualidad? Nadie ha podido contestarlo.', { q: 1 }],
    ], 'Contar pide ℕ. Restar sin miedo pide ℤ.'),
    cierre: 'ℕ sirve para contar; ℤ añade el 0 y los negativos para que restar siempre tenga respuesta. Dividir todavía se sale.',
  });


  // ================================================================================== alg-11b · la cuerda de Pitágoras
  // Una caja de madera con una cuerda; el puente deja sonar solo la fracción p (0 a 1). onda: cuánto vibra.
  const QX = p => 30 + p * 280;
  const cuerda = (p, partes, onda = 1) => { const x = QX(p), a = 15 * onda; return H.r(18, 104, 304, 42, 'barro2', 8) + H.r(18, 134, 304, 12, 'velo', 6) + H.e(96, 122, 16, 7, 'negro') + H.e(244, 122, 16, 7, 'negro') + H.r(24, 88, 8, 20, 'tronco', 2) + H.r(308, 88, 8, 20, 'tronco', 2)
    + (partes ? lista(partes + 1, i => H.l(QX(i / partes), 106, QX(i / partes), 116, 'lib fino')).join('') : '')
    + H.f(1, H.p(`M30 90 Q${R((30 + x) / 2)} ${R(90 - a)} ${R(x * 10) / 10} 90 Q${R((30 + x) / 2)} ${R(90 + a)} 30 90 Z`, 'velo2') + H.p(`M30 90 Q${R((30 + x) / 2)} ${R(90 - a)} ${R(x * 10) / 10} 90`, 'lio'), 'suena') + H.l(x, 90, 310, 90, 'lib fino') + H.f(1, H.p(`M${R(x * 10) / 10 - 9} 106 L${R(x * 10) / 10} 88 L${R(x * 10) / 10 + 9} 106 Z`, 'oro'), 'puente'); };
  M['nr-nm-pitagoras'] = {
    ...quieta, alto: 184, v: { p: 1, partes: 0, t: '', b: '', ellos: 1, q: 0, tono: 0 },
    dib: v => H.noche(184) + H.f(v.ellos, H.r(230, 18, 12, 62, 'piedra', 2) + H.r(224, 12, 24, 8, 'piedra', 2) + H.r(290, 18, 12, 62, 'piedra', 2) + H.r(284, 12, 24, 8, 'piedra', 2) + H.r(216, 4, 100, 9, 'papel', 2) + nom(H.persona(92, 86, 0.92, { tela: 1, pelo: 'barba', mano: [26, -14] }), 'pita') + nom(H.persona(160, 86, 0.84, { tela: 2, piel: 2, mano: [-24, -14] }), 'disc'), 'gente')
      + cuerda(v.p, v.partes) + H.f(1 - v.ellos, H.t(170, 34, v.t, 'B ho') + H.t(170, 60, v.b, 'hm'), 'rotulo') + H.f(v.q, H.t(170, 172, '¿por qué suenan bien?', 'b ho'), 'duda') + H.f(v.tono, H.t(170, 172, 'números pequeños', 'b hl'), 'idea'),
  };
  M['nr-nm-puente'] = {
    alto: 184, v: { p: 12, partes: 3 },
    mandos: { p: { et: 'Dónde va el puente', min: 2, max: 12, paso: 1, cara: 'h', en: v => [QX(v.p / 12), 128], de: x => (x - 30) / 280 * 12 } },
    calc: v => ({ f: v.p / 12 }),
    dib: (v, K, c) => H.noche(184) + cuerda(c.f, v.partes) + H.p(`M30 58 V50 H${R(QX(c.f) * 10) / 10} V58`, 'lio fino') + H.t((30 + QX(c.f)) / 2, 40, 'esto suena', 's ho'),
    lee: v => `$\\text{suenan } ${F(R(v.p), 12)}\\text{ de la cuerda}$`, dice: v => (v.p === 12 ? 'La cuerda entera. Arrastra el puente para acortarla.' : v.p % 4 ? `Suenan ${R(v.p)} de 12 partes.` : `${v.p === 4 ? 'Suena' : 'Suenan'} ${v.p / 4} de los 3 tercios.`),
  };
  M['nr-nm-puente90'] = {
    alto: 184, v: { p: 18 },
    mandos: { p: { et: 'Dónde va el puente', min: 2, max: 18, paso: 1, cara: 'h', en: v => [QX(v.p / 18), 128], de: x => (x - 30) / 280 * 18 } },
    calc: v => ({ cm: v.p * 5 }),
    dib: (v, K, c) => H.noche(184) + cuerda(v.p / 18, 9) + H.p(`M30 58 V50 H${R(QX(v.p / 18) * 10) / 10} V58`, 'lio fino') + H.t(lim((30 + QX(v.p / 18)) / 2, 50, 290), 40, `${R(c.cm)} cm`, 'b ho') + H.t(30, 168, '0', 's hm') + H.t(310, 168, '90 cm', 's hm'),
    lee: (v, c) => `$${F(c.cm, 90)}\\text{ de la cuerda}$`, dice: (v, c) => (c.cm === 60 ? 'Eso es dos tercios. Falta tomar dos tercios de esto.' : `Suenan ${c.cm} cm de los 90.`),
  };
  // Una cuerda de L metros sobre una regla; se corta en n trozos de p metros.
  const RX = t => 24 + t * 42;
  const corte = (v, K) => {
    const n = Math.max(0, R(v.n)), fin = v.L + 0.001, sale = Math.min(n * v.p, 7.45);
    return H.noche(170) + H.r(RX(0), 108, 296, 22, 'barro', 3) + lista(29, i => H.l(RX(i / 4), 108, RX(i / 4), i % 4 ? 114 : 120, 'lig fino')).join('') + lista(8, i => H.t(RX(i), 148, i, 's')).join('') + H.r(RX(0), 74, Math.max(1, v.L * 42), 16, 'gris', 6)
      + lista(n, i => { const a = i * v.p, b = Math.min((i + 1) * v.p, Math.max(v.L, 0)); return b - a > 0.02 ? H.f(1, H.r(RX(a), 72, (b - a) * 42, 20, i % 2 ? 'azul' : 'lima', 5), `tr${i}`) : ''; }).join('') + (sale > fin ? H.l(RX(v.L), 98, RX(sale), 98, 'lir') : '') + H.t(lim(RX(v.L / 2), 92, 248), 58, v.rot || `${cota(v.L)} m de cuerda`, 'b ho');
  };
  M['nr-nm-corte'] = {
    alto: 170, v: { L: 7, n: 4, p: 0.5, rot: '' },
    mandos: { p: { et: 'Tamaño del trozo', min: 0.5, max: 2.5, paso: 0.25, cara: 'h', en: v => [RX(v.p), 82], de: x => (x - 24) / 42 } },
    calc: v => ({ t: v.n * v.p }), dib: corte,
    lee: (v, c) => `$${v.n} \\cdot ${cota(v.p)} = ${cota(c.t)}\\text{ m}$`,
    dice: (v, c) => (Math.abs(c.t - v.L) < 0.01 ? `Justo: ${v.n} trozos de ${cota(v.p)} m gastan los ${v.L} m.` : c.t < v.L ? `Cuatro trozos así gastan ${cota(c.t)} m: sobra cuerda.` : `Cuatro trozos así piden ${cota(c.t)} m: no alcanza.`),
  };
  // Una tira de 0 a 1 y, debajo, la lupa entre a y b.
  M['nr-nm-lupa'] = {
    ...quieta, alto: 176, v: { a: 0.5, b: 0.75, la: '1/2', lb: '3/4', lm: '5/8', s: 0, w: 1 },
    dib(v) {
      const X = t => 30 + 280 * t, a = X(v.a), b = X(v.b);
      return H.noche(176) + H.r(30, 34, 280, 14, 'barro', 4) + H.r(a, 32, Math.max(1.5, b - a), 18, 'oro', 2) + H.t(30, 24, '0', 's hm') + H.t(310, 24, '1', 's hm') + H.p(`M${R(a * 10) / 10} 52 L44 104 H296 L${R(b * 10) / 10} 52 Z`, 'velo2') + H.r(44, 104, 252, 18, 'oro', 3)
        + H.t(44, 150, v.la, 'b ha') + H.t(296, 150, v.lb, 'b ha') + H.f(v.s, H.l(170, 96, 170, 130, 'lir') + H.t(170, 150, v.lm, 'b hr'), 'medio');
    },
  };
  // Una ventana de la recta donde se arrastra un punto por pasos de 1/D.
  const ventana = (D, lo, hi, li, ls, nombra) => { const X = q => 44 + (q - lo) * 252 / (hi - lo); return {
    alto: 164, v: { q: lo },
    mandos: { q: { et: 'Dónde está el punto', min: lo, max: hi, paso: 1, cara: 'h', en: v => [X(v.q), 72], de: x => lo + (x - 44) * (hi - lo) / 252 } },
    calc: v => ({ x: v.q / D }),
    dib: (v, K, c) => H.noche(164) + H.r(44, 92, 252, 18, 'barro', 3) + lista(hi - lo + 1, i => H.l(X(lo + i), 92, X(lo + i), i % 2 ? 99 : 104, 'lig fino')).join('') + H.r(44, 92, Math.max(1, X(v.q) - 44), 18, 'oro', 3) + H.l(X(v.q), 78, X(v.q), 116, 'lir') + H.t(44, 140, li, 'b ha') + H.t(296, 140, ls, 'b ha') + H.t(170, 32, nombra(R(v.q)), 'b ho'),
    lee: (v, c) => `$${F(R(v.q), D)} = ${(Math.floor(v.q * 1e4 / D + 1e-9) / 1e4).toFixed(4).replace(/0+$/, '')}${Number.isInteger(R(v.q) * 1e4 / D) ? '' : '\\ldots'}$`, dice: v => (v.q === lo ? 'Está en el extremo. Arrástralo hacia adentro.' : v.q === hi ? 'Llegó al otro extremo: ya no está en medio.' : `Está adentro, a ${R(v.q) - lo} ${R(v.q) - lo === 1 ? 'paso' : 'pasos'} del extremo izquierdo.`),
  }; };
  M['nr-nm-media'] = ventana(24, 12, 16, '1/2', '2/3', q => ({ 12: '12/24 = 1/2', 13: '13/24', 14: '14/24 = 7/12', 15: '15/24 = 5/8', 16: '16/24 = 2/3' }[q] || ''));
  M['nr-nm-siete'] = ventana(90, 63, 72, '0.7', '0.8', q => `${q}/90`);
  // El reloj de los restos: al dividir n entre d, cada paso baja un 0 y deja otro resto.
  const divide = (n, d, k) => { const res = [n], cif = []; let r = n; for (let i = 0; i < k && r; i++) { r *= 10; cif.push(Math.floor(r / d)); r %= d; res.push(r); } return { res, cif }; };
  const reloj = (v, K) => {
    const d = Math.max(2, R(v.d)), n = R(v.n), k = Math.max(0, Math.floor(v.k + 0.01)), { res, cif } = divide(n, d, k), P = (r, s = 52) => [94 + s * Math.sin(r * 2 * Math.PI / d), 88 - s * Math.cos(r * 2 * Math.PI / d)];
    const ult = res[res.length - 1], vuelve = res.slice(0, -1).includes(ult);
    return H.noche(176) + H.c(94, 88, 60, 'monte') + lista(d, i => { const [x, y] = P(i), [a, b] = P(i, 72); return H.c(x, y, 4, res.includes(i) ? 'oro' : 'gris') + H.t(a, b + 4, i, res.includes(i) ? 's ho' : 's hm'); }).join('')
      + res.slice(1).map((r, i) => { const [a, b] = P(res[i]), [x, y] = P(r); return r === res[i] ? '' : H.l(a, b, x, y, 'lio fino'); }).join('') + H.f(1, H.c(...P(ult), 7, ult === 0 ? 'lima' : vuelve ? 'rojo' : 'azul'), 'resto')
      + H.t(248, 40, `${n} ÷ ${d}`, 'b ho') + H.t(188, 88, '0.', 'b', 'middle') + lista(8, i => H.f(i < cif.length ? 1 : 0, H.t(204 + i * 16, 88, cif[i] ?? 0, 'b'), `cf${i}`)).join('') + H.t(248, 62, ult === 0 ? 'resto 0: termina' : vuelve ? `el ${ult} ya salió: se repite` : `resto ${ult}`, ult === 0 ? 's hl' : vuelve ? 's hr' : 's ha');
  };
  M['nr-nm-restos'] = {
    alto: 176, v: { n: 5, d: 13, k: 0 },
    mandos: { k: { et: 'Cifras que se sacan', min: 0, max: 7, paso: 1, cara: 'h', en: v => [196 + v.k * 16, 122], de: x => (x - 196) / 16 } },
    calc: v => { const { res } = divide(v.n, v.d, R(v.k)), u = res[res.length - 1]; return { r: u, vuelve: res.slice(0, -1).includes(u) ? 1 : 0 }; }, dib: reloj,
    lee: (v, c) => `$\\text{resto } ${c.r}$`, dice: (v, c) => (!v.k ? `Empieza con ${v.n}. Arrastra para sacar cifras.` : c.vuelve ? `Volvió el resto ${c.r}: desde aquí las cifras se repiten.` : `${v.k} ${v.k === 1 ? 'cifra' : 'cifras'}. Queda el resto ${c.r}, que no había salido.`),
  };
  // Los factores del denominador se llenan con los doses y cincos de cada 10. f: factores en una cadena.
  const COLP = { 2: 'azul', 5: 'lima' };
  const dieces = (v, K) => {
    const f = String(v.f), k = Math.floor(v.k + 0.01), us = { 2: 0, 5: 0 }, w = f.length * 46;
    return H.noche(180) + H.t(170, 24, v.t || `${f.split('').reduce((a, b) => a * b, 1)} = ${f.split('').join(' · ')}`, 'b ho') + f.split('').map((p, i) => { const x = 170 - w / 2 + i * 46 + 3, lleno = p in us && us[p]++ < k; return H.r(x, 36, 40, 34, lleno ? COLP[p] : p in us ? 'negro' : 'rojo', 7) + (lleno || !(p in us) ? tinta(x + 20, 60, p, 'b') : H.t(x + 20, 60, p, 'b hm')); }).join('')
      + H.l(40, 154, 280, 154, 'li fino') + lista(4, i => H.f(c01(v.k - i), H.r(62 + i * 60, 80, 36, 24, 'azul', 6) + tinta(80 + i * 60, 98, '2', 'b') + H.r(62 + i * 60, 106, 36, 24, 'lima', 6) + tinta(80 + i * 60, 124, '5', 'b'), `diez${i}`)).join('');
  };
  M['nr-nm-dieces'] = {
    alto: 180, v: { f: '2225', d: 40, k: 0, t: '' },
    mandos: { k: { et: 'Cuántos dieces', min: 0, max: 4, paso: 1, cara: 'h', en: v => [40 + v.k * 60, 156], de: x => (x - 40) / 60 } },
    calc: v => ({ e: Number.isInteger(10 ** R(v.k) / v.d) ? 1 : 0 }), dib: dieces,
    lee: v => (R(v.k) ? `$${10 ** R(v.k)} \\div ${v.d} = ${String(+(10 ** R(v.k) / v.d).toFixed(3))}$` : `$1 \\div ${v.d}$`), dice: (v, c) => (!v.k ? 'Arrastra a la derecha: cada paso trae un 10, que es un 2 y un 5.' : v.k > 3 ? 'Con 3 dieces ya bastaba: aquí sobra uno.' : c.e ? `Con ${v.k} dieces se llenó todo: ${v.k} cifras y termina.` : `${v.k} ${v.k === 1 ? 'diez' : 'dieces'}: todavía falta algún factor.`),
  };
  // Dos filas de cifras con el punto en el mismo sitio: 10^k·x y 10^j·x. Si las colas son iguales, al restar se van.
  const cifras = (v, n) => (v.pre + v.per.repeat(14)).slice(0, n);
  const igual = (v, k, j) => k !== j && cifras(v, 14).slice(k, k + 6) === cifras(v, 14).slice(j, j + 6);
  const colas = (v, K) => {
    const fila = (e, y, cls, id) => H.t(14, y, `${e > 0.5 ? 10 ** R(e) : ''}x =`, 's ha', 'start') + lista(13, i => { const m = i - 1, x = 190 + (m - e + 0.5) * 20; return (m < 0 && e > 0.5) || x > 324 || x < 70 ? '' : H.t(x, y, m < 0 ? '0' : cifras(v, 13)[m], x > 190 ? `b ${cls}` : 'b'); }).join('') + H.c(190, y - 1, 2.2, 'blanco');
    const k = R(v.k), j = R(v.j), ok = igual(v, k, j) && Math.abs(v.k - k) < 0.05, ent = e => +(`0${cifras(v, 14).slice(0, e)}`);
    return H.noche(178) + (ok ? H.r(194, 50, 132, 62, 'verde', 8) : '') + H.l(190, 40, 190, 120, 'li fino') + fila(v.k, 72, ok ? 'hl' : 'hm', 'a') + fila(v.j, 102, ok ? 'hl' : 'hm', 'b') + H.l(60, 120, 326, 120, 'lib fino') + H.t(14, 146, 'resta', 's ha', 'start') + (ok ? H.t(184, 148, ent(k) - ent(j), 'b ho', 'end') + H.t(200, 148, 'las colas se van', 's hl', 'start') : H.t(200, 148, k === j ? 'es la misma fila' : 'las colas no son iguales', 's hm', 'start'));
  };
  M['nr-nm-colas'] = {
    alto: 178, v: { pre: '', per: '48', k: 0, j: 0 },
    mandos: { k: { et: 'Cuánto se corre la fila', min: 0, max: 3, paso: 1, cara: 'h', en: v => [250 - v.k * 20, 26], de: x => (250 - x) / 20 } },
    calc: v => ({ ok: igual(v, R(v.k), R(v.j)) ? 1 : 0 }), dib: colas,
    lee: (v, c) => { const e = n => (n ? `${10 ** n}x` : 'x'), t = n => +`0${cifras(v, 14).slice(0, n)}`; return c.ok ? `$${e(R(v.k))} - ${e(R(v.j))} = ${t(R(v.k)) - t(R(v.j))}$` : `$${e(R(v.k))}$`; },
    dice: (v, c) => (c.ok ? 'Las colas quedaron iguales: al restar, desaparecen.' : v.k && v.k === v.j ? 'Es la misma fila: al restar queda 0. Córrela un puesto más.' : v.k ? 'Mira las cifras después del punto: arriba y abajo no coinciden.' : 'Arrastra la fila de arriba hacia la izquierda.'),
  };
  M['nr-nm-v11b'] = hisVueltas([
    () => H.r(0, 72, 214, 38, 'tronco', 0) + H.p('M206 40 Q236 26 262 44 Q290 20 322 44 Q344 92 322 140 Q290 160 262 138 Q236 154 206 142 Q188 92 206 40 Z', 'barro2') + H.c(244, 91, 22, 'negro') + H.r(296, 70, 10, 42, 'negro', 2) + lista(4, i => H.l(0, 78 + i * 8.5, 300, 78 + i * 8.5, 'lib fino')).join('') + [6, 34, 60, 85, 108, 130, 151].map(x => H.l(x, 72, x, 110, 'li')).join('') + H.l(151, 72, 151, 110, 'lio grueso') + H.t(151, 60, '1/2', 'b ho') + H.t(100, 160, 'la mitad de la cuerda', 's hm'),
    () => H.l(120, 178, 120, 12, 'liv grueso') + lista(6, i => { const a = i * 144 * Math.PI / 180, y = 158 - i * 26, dx = 46 * Math.cos(a); return H.p(`M120 ${y} Q${R(120 + dx * 0.5)} ${y - 16} ${R(120 + dx)} ${y - 8} Q${R(120 + dx * 0.5)} ${y + 4} 120 ${y} Z`, i % 2 ? 'verde' : 'hoja'); }).join('') + H.e(120, 13, 4, 7, 'hoja') + H.p('M120 92 Q152 74 158 98', 'liv') + H.c(153, 112, 13, 'rojo') + H.c(163, 112, 13, 'rojo') + H.c(150, 107, 3, 'luz') + H.c(252, 92, 48, 'monte') + H.p(`M252 92 L252 44 A48 48 0 0 1 ${R(252 + 48 * Math.sin(2.513))} ${R(92 - 48 * Math.cos(2.513))} Z`, 'lima') + H.t(252, 164, '2/5 de vuelta', 'hl'),
    () => lista(5, i => H.l(20, 54 + i * 16, 320, 54 + i * 16, 'lib fino')).join('') + H.t(40, 80, '4', 'B') + H.t(40, 112, '4', 'B') + H.e(110, 102, 10, 7, 'papel') + H.e(110, 102, 6, 3.5, 'hueco') + H.l(119, 102, 119, 50, 'lib') + H.e(190, 94, 10, 7, 'oro') + H.l(199, 94, 199, 42, 'lio') + H.e(252, 86, 10, 7, 'oro') + H.l(261, 86, 261, 34, 'lio') + H.l(306, 54, 306, 118, 'lib') + H.t(110, 154, '1/2', 'b') + H.t(190, 154, '1/4', 'b ho') + H.t(252, 154, '1/4', 'b ho'),
    () => H.c(110, 90, 18, 'oro') + H.p('M48 90 A62 34 0 0 1 172 90 A62 34 0 0 1 48 90', 'lia fino') + H.p('M32 90 A96 56 0 0 1 224 90 A96 56 0 0 1 32 90', 'lib fino') + H.planeta(166, 76, 11, 'azul') + H.c(219, 72, 6, 'barro') + H.t(284, 66, 'Neptuno: 3', 's ha') + H.t(284, 96, 'Plutón: 2', 's ho') + H.t(284, 126, 'vueltas', 's hm'),
  ]);

  xpNarra('alg-11b', {
    historia: simMira('nr-nm-pitagoras', 'Esta historia empieza con **una cuerda** que suena, en una ciudad griega, hace unos 2500 años.', {}, [
      ['Cuentan que Pitágoras y su escuela estudiaban la música con una sola cuerda.', {}],
      ['Ponían un puente debajo, y solo un pedazo de cuerda sonaba.', { p: 0.8 }],
      ['Con la mitad, la nota era la misma, pero más aguda.', { ellos: 0, p: 0.5, partes: 2, t: '1/2', b: 'octava' }],
      ['Con dos tercios o tres cuartos salían notas que combinan muy bien.', { p: 2 / 3, partes: 3, t: '2/3', b: 'quinta' }],
      ['¿Qué tienen esos números? ¿Y qué otros números caben en la cuerda?', { q: 1 }],
    ], 'Una parte de la cuerda es una **fracción**, y cada fracción suena distinto.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-nm-puente', 'La cuerda está partida en **3** partes iguales. Mueve **el puente** para que suenen 2 de esas partes.',
      { hasta: (c, v) => v.p === 8, sol: { p: 8 }, predice: { q: '¿Qué fracción de la cuerda suena?', ops: ['3/2', '2/3', '1/3'], bien: 1, porque: 'Abajo, en cuántas partes se divide: 3. Arriba, cuántas suenan: 2.' } }, 'El de abajo **parte** la cuerda; el de arriba cuenta las partes.')),
    ideas: [
      ['Un entero entre otro', ['rr-reparte-panelas'],
        simMira('nr-nm-corte', 'Con los enteros, repartir a veces se salía. Con **cuerda** siempre se puede cortar.', { L: 2, n: 3, p: 2 / 3, rot: '2 m para 3' }, [
          ['Dos metros para tres personas. A cada una le tocan dos tercios de metro.', {}, `$2 \\div 3 = ${F(2, 3)}$`],
          ['Un entero dividido entre otro es racional. Su conjunto es ℚ, por «quotient», cociente en inglés.', { rot: 'racional: a / b' }, `$${F('a', 'b')},\\ \\ b \\ne 0$`],
          ['Los enteros también están ahí: cuatro es cuatro sobre uno.', { L: 4, n: 1, p: 4, rot: '4 = 4/1' }, `$4 = ${F(4, 1)},\\ \\ -4 = ${F(-4, 1)}$`],
          ['Y los decimales que terminan: 0.75 son 75 centésimos.', { L: 1, n: 1, p: 0.75, rot: '0.75 = 75/100' }, `$0.75 = ${F(75, 100)} = ${F(3, 4)}$`],
          ['Solo hay una prohibición: abajo no va el cero. Repartir entre nadie no tiene sentido.', { L: 5, n: 0, p: 1, rot: '5/0 no existe' }],
        ], '**Racional**: un entero sobre otro, con $b \\ne 0$. Los enteros caben: $\\mathbb{Z} \\subset \\mathbb{Q}$.'),
        simHaz('nr-nm-corte', 'Corta **7 m** de cuerda en **4** trozos iguales. Arrastra **el primer corte** hasta que no falte ni sobre.',
          { v: { L: 7, n: 4, p: 0.5 }, hasta: (c, v) => v.p === 1.75, sol: { p: 1.75 }, predice: { q: '¿Cuánto mide cada trozo?', ops: ['4/7 de metro', '3 metros', '7/4 de metro'], bien: 2, porque: 'Se reparten 7 entre 4: 7/4. Es 1 metro y 3/4 más, o sea 1.75 m.' } }, `Repartir $7$ entre $4$ da $${F(7, 4)}$: lo repartido va **arriba**.`)],
      ['Siempre cabe otra', ['rr-lupa-mitad', 'rr-entre-dos'],
        simMira('nr-nm-lupa', 'Entre dos enteros seguidos no había otro entero. ¿Y entre **dos fracciones** de la cuerda?', {}, [
          ['Entre un medio y tres cuartos queda un tramo. Acerquemos la lupa.', {}],
          ['En su mitad hay otra fracción: se suman las dos y se divide entre 2.', { s: 1 }, `$\\left(${F(1, 2)} + ${F(3, 4)}\\right) \\div 2 = ${F(5, 8)}$`],
          ['¿Y entre un medio y cinco octavos? Otra vez hay una mitad.', { b: 0.625, lb: '5/8', lm: '9/16' }, `$\\left(${F(1, 2)} + ${F(5, 8)}\\right) \\div 2 = ${F(9, 16)}$`],
          ['Y otra, y otra. Nunca se acaba.', { b: 0.5625, lb: '9/16', lm: '17/32' }],
          ['Por eso una fracción no tiene «la siguiente». Se dice que ℚ es denso.', { b: 0.53125, lb: '17/32', lm: '33/64' }],
        ], 'Entre dos racionales distintos **siempre** hay otro: por ejemplo, el del medio.'),
        xpLazo('ari-fracciones-2', simHaz('nr-nm-media', 'Entre **1/2** y **2/3** parece que no cabe nada. Lleva **el punto** a la mitad exacta.',
          { hasta: (c, v) => v.q === 14, sol: { q: 14 }, predice: { q: 'Con denominador 12 son 6/12 y 8/12. ¿Cuál está en medio?', ops: ['7/12', '3/5', 'Ninguna'], bien: 0, porque: '7/12 queda a la misma distancia de las dos. 3/5 está adentro, pero no en la mitad.' } }, 'Con un **denominador común** más grande aparecen las que faltaban.'))],
      ['El reloj de los restos', ['rr-cazar-racionales'],
        simMira('nr-nm-restos', 'Para pasar una fracción a decimal se divide. El secreto está en **los restos**.', { n: 3, d: 8, k: 0 }, [
          ['Tres octavos: 3 entre 8. Cada cifra deja un resto en el reloj.', { k: 1 }, `$${F(3, 8)}$`],
          ['3, 6, 4 y llega a 0. No queda nada: el decimal termina.', { k: 3 }, `$${F(3, 8)} = 0.375$`],
          ['Ahora 1 entre 13. Los restos solo pueden ir del 0 al 12.', { n: 1, d: 13, k: 2 }, `$${F(1, 13)} = 0.07\\ldots$`],
          ['Si nunca sale 0, alguno tiene que volver. Aquí vuelve el 1.', { k: 6 }, `$${F(1, 13)} = 0.076923\\ldots$`],
          ['Y desde ahí todo se repite. La rayita marca el bloque que se repite.', { k: 7 }, '$0.\\overline{076923}$'],
        ], 'Racional = decimal que **termina** o **se repite**. Si no hace ninguna, no lo es.'),
        xpLazo('ari-operar-4', simHaz('nr-nm-restos', 'Divide **5 entre 13**. Arrastra para sacar **cifras** hasta que vuelva un resto que ya salió.',
          { v: { n: 5, d: 13, k: 0 }, hasta: c => c.vuelve === 1, sol: { k: 6 }, predice: { q: '¿Cuántas cifras puede tener el bloque, a lo sumo?', ops: ['Infinitas', '12', '13'], bien: 1, porque: 'Hay 12 restos distintos de 0. Aquí el 5 volvió antes: bastaron 6 cifras.' } }, `$${F(5, 13)} = 0.\\overline{384615}$: cuando vuelve un resto, vuelven las cifras.`))],
      ['Doses y cincos', ['rr-acaba-repite'],
        simMira('nr-nm-dieces', 'Se puede saber si termina **sin dividir**. Basta mirar los primos de abajo.', { f: '225', d: 20 }, [
          ['Un decimal que termina es una fracción sobre 10, 100, 1000… Cada 10 trae un 2 y un 5.', { k: 1 }, '$10 = 2 \\cdot 5$'],
          ['Con dos dieces se llena el 20. Entonces un veinteavo termina.', { k: 2 }, `$${F(1, 20)} = ${F(5, 100)} = 0.05$`],
          ['El 6 tiene un 3. Ningún 10 trae un 3: un sexto nunca termina.', { f: '23', d: 6, k: 4 }, `$${F(1, 6)} = 0.1666\\ldots$`],
          ['Cuidado con 21 sobre 28. Abajo hay un 7 que asusta.', { f: '227', d: 28, k: 2 }, `$${F(21, 28)}$`],
          ['Pero arriba también: se simplifica y queda tres cuartos. Sí termina.', { f: '22', d: 4 }, `$${F(21, 28)} = ${F(3, 4)} = 0.75$`],
        ], 'Primero **simplifica**. Si abajo solo quedan 2 y 5, termina; si no, se repite.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-nm-dieces', 'El 40 es 2 · 2 · 2 · 5. Trae **dieces**, los menos posibles, hasta llenar todos sus factores.',
          { v: { f: '2225', d: 40 }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántas cifras decimales tiene 1/40?', ops: ['Dos', 'Tres', 'No termina'], bien: 1, porque: 'Hacen falta tres doses, y cada 10 trae uno solo. 1/40 = 25/1000 = 0.025.' } }, 'Manda el primo que **más veces** aparece.'))],
      ['De vuelta a la fracción', ['rr-generatriz-pura', 'rr-generatriz-mixta'],
        simMira('nr-nm-colas', '¿Y al revés? Un decimal que se repite tiene una **cola** infinita. Hay un truco para quitarla.', { per: '15', k: 0, j: 0 }, [
          ['Llama x al número. Por 100, las cifras se corren dos puestos.', { k: 2 }, '$100x = 15.1515\\ldots$'],
          ['Las colas quedaron iguales. Al restar, se van.', {}, '$100x - x = 15$'],
          ['Entonces 99 veces x es 15. Se despeja y se simplifica.', {}, `$x = ${F(15, 99)} = ${F(5, 33)}$`],
          ['Si se repite una sola cifra, basta correr un puesto.', { per: '7', k: 1 }, `$9x = 7,\\ \\ x = ${F(7, 9)}$`],
          ['¿Y si hay cifras antes del bloque? Se restan dos filas ya corridas.', { pre: '1', per: '6', k: 2, j: 1 }, `$90x = 15,\\ \\ x = ${F(1, 6)}$`],
        ], 'Corre la fila hasta que **las colas** sean iguales, resta y despeja.'),
        simHaz('nr-nm-colas', 'Abajo está x = 0.484848… Corre **la fila de arriba** lo justo para que las colas queden iguales.',
          { v: { per: '48', k: 0, j: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['Por 100', 'Por 10', 'Por 1000'], bien: 0, porque: 'El bloque 48 tiene dos cifras: dos puestos. Queda 99x = 48, x = 16/33.' } }, 'El bloque manda: **dos** cifras, por 100; **tres**, por 1000.'),
        xpLazo('ari-decimales-4', simHaz('nr-nm-colas', 'Ahora x = 0.8333… La fila de abajo ya es 10x. Corre **la de arriba** hasta que la cola se vaya.',
          { v: { pre: '8', per: '3', k: 0, j: 1 }, hasta: c => c.ok === 1, sol: { k: 2 }, predice: { q: '¿Cuánto da 100x − 10x?', ops: ['83', '80', '75'], bien: 2, porque: '83.33… − 8.33… = 75. Entonces 90x = 75 y x = 75/90 = 5/6.' } }, `Con cifras antes del bloque se resta $10x$: $0.8\\overline{3} = ${F(5, 6)}$.`))],
    ],
    aparece: simMira('nr-nm-v11b', 'Las fracciones no se quedaron en **la cuerda** de Pitágoras.', {}, [
      ['En una guitarra, el traste 12 queda justo en la mitad de la cuerda.', {}, `$${F(1, 2)}$`],
      ['En una rama de manzano, cada hoja nueva sale girada dos quintos de vuelta.', { s: 1 }, `$${F(2, 5)}$`],
      ['La música también se escribe con fracciones: un compás se llena con partes.', { s: 2 }, `$${F(1, 2)} + ${F(1, 4)} + ${F(1, 4)} = 1$`],
      ['Y en el cielo: por cada 3 vueltas de Neptuno al Sol, Plutón da 2. ¡Como la quinta!', { s: 3 }, `$${F(2, 3)}$`],
    ], 'Partir y tomar partes: eso es un **racional**, en la madera, en una planta o en el tiempo.'),
    error: simHaz('nr-nm-siete', 'Error común: creer que **0.777…** es 7/10. Pero 7/10 es solo 0.7. Lleva **el punto** a donde de verdad está 0.777…',
      { hasta: (c, v) => v.q === 70, sol: { q: 70 }, predice: { q: '¿Qué fracción vale 0.777…?', ops: ['7/10', '7/9', '77/100'], bien: 1, porque: '10x − x = 7, así que x = 7/9. Es lo mismo que 70/90.' } }, `$0.7 = ${F(7, 10)}$ termina; $0.\\overline{7} = ${F(7, 9)}$ es un poco **más**.`),
    errorJuegos: [],
    problema: xpLazo('ari-fracciones-4', simHaz('nr-nm-puente90', 'Una cuerda mide **90 cm**. Primero suenan 2/3. Luego, **2/3 de ese pedazo**. Lleva el puente al segundo lugar.',
      { hasta: (c, v) => v.p === 8, sol: { p: 8 }, predice: { q: '¿Cuántos centímetros suenan al final?', ops: ['30 cm', '40 cm', '60 cm'], bien: 1, porque: '2/3 de 90 es 60, y 2/3 de 60 es 40. En fracción: 2/3 · 2/3 = 4/9.' } }, `$${F(2, 3)} \\cdot ${F(2, 3)} = ${F(4, 9)} = 0.444\\ldots$ de la cuerda: también es racional.`)),
    final: simMira('nr-nm-pitagoras', 'Volvamos a **la cuerda**. ¿Qué tienen los números que suenan bien?', { ellos: 0, p: 0.5, partes: 2, t: '1/2', b: 'octava' }, [
      ['Un medio, dos tercios, tres cuartos: son cocientes de enteros muy pequeños.', { p: 0.75, partes: 4, t: '3/4', b: 'cuarta', tono: 1 }],
      ['Con enteros más grandes también hay nota, pero combina menos.', { p: 32 / 45, partes: 0, t: '32/45', b: 'suena tenso', tono: 0 }],
      ['Y entre dos notas siempre cabe otra, porque ℚ es denso.', { p: 0.7, t: '7/10', b: 'otra más' }],
      ['La escuela creía que todo se podía escribir con cocientes de enteros.', { ellos: 1 }],
      ['Hasta que alguien midió la diagonal de un cuadrado. Esa historia sigue ahora.', { p: 1 / Math.SQRT2 }],
    ], 'ℚ llena la cuerda de números. ¿La llena **toda**?'),
    cierre: 'Un racional es un entero sobre otro. Su decimal termina o se repite, y entre dos siempre cabe otro.',
  });


  // ================================================================================== alg-11c · la tablilla YBC 7289
  const RAIZ2 = Math.SQRT2;
  const cuna = (x, y) => H.p(`M${x} ${y} l7 -3 l0 6 Z M${x + 7} ${y} l9 0`, 'lig fino');   // una cuña en el barro
  M['nr-nm-tablilla'] = {
    ...quieta, alto: 188, v: { cerca: 0, sq: 0, lado: 0, dia: 0, rta: 0, t: '', err: 0 },
    dib(v) {
      return H.noche(188) + H.f(1 - v.cerca, H.p('M190 150 V122 H204 V98 H222 V74 H286 V98 H304 V122 H318 V150 Z', 'barro2') + H.p('M240 150 V74 H268 V150 Z', 'velo') + H.arbol(152, 152, 0.9) + H.suelo(150, 188, 'barro') + H.r(40, 128, 88, 10, 'tronco', 3) + H.r(48, 138, 8, 34, 'tronco') + H.r(112, 138, 8, 34, 'tronco') + nom(H.persona(26, 170, 1.15, { tela: 3, piel: 2, mano: [28, -16] }), 'aprendiz') + H.e(88, 122, 17, 8, 'barro') + H.l(66, 112, 78, 118, 'lib') + H.t(170, 28, 'Babilonia, hace unos 3 700 años', 'ho'), 'taller')
        + H.f(v.cerca, H.g(0, 0, 1, H.p('M170 8 Q262 8 264 94 Q262 178 172 180 Q78 178 76 96 Q78 10 170 8 Z', 'barro') + H.p('M84 128 Q104 172 172 176 Q240 172 256 128 Q246 180 172 180 Q96 180 84 128 Z', 'velo') + H.f(v.sq, H.p('M170 24 L242 94 L170 164 L98 94 Z M98 94 H242 M170 24 V74 M170 122 V164', 'lig'), 'cuadro') + H.f(v.lado, tinta(116, 62, '30', 'b'), 'treinta') + H.f(v.dia, tinta(170, 88, '1 · 24 · 51 · 10', 's'), 'raiz') + H.f(v.rta, tinta(170, 114, '42 · 25 · 35', 's'), 'diag') + lista(4, i => cuna(206 + (i % 2) * 14, 140 + (i / 2 | 0) * 10)).join(''), 0, 'barro'), 'pieza')
        + H.f(v.t ? 1 : 0, H.t(300, 100, v.t || '', 'b ho'), 'rot');
    },
  };
  M['nr-nm-sesenta'] = {
    alto: 160, v: { q: 0 },
    mandos: { q: { et: 'Cuántos sesentavos', min: 0, max: 60, paso: 4, cara: 'h', en: v => [170 + v.q * 2.4, 112], de: x => (x - 170) / 2.4 } },
    calc: v => ({ x: 1 + v.q / 60 }),
    dib: (v, K, c) => H.noche(160) + H.r(22, 60, 144, 34, 'barro', 4) + tinta(94, 83, '1', 'b') + H.r(170, 60, 144, 34, 'monte', 4) + H.r(170, 60, Math.max(1, v.q * 2.4), 34, 'oro', 4) + lista(16, i => H.l(170 + i * 9.6, 60, 170 + i * 9.6, i % 5 ? 67 : 76, 'lib fino')).join('') + H.t(94, 46, 'un entero', 's hm') + H.t(242, 46, 'otro, en 60 partes', 's hm') + H.t(60, 144, cota(1 + R(v.q) / 60), 'B ho'),
    lee: v => `$1 + ${F(R(v.q), 60)} ${R(v.q) * 5 % 3 ? '\\approx' : '='} ${cota(1 + v.q / 60)}$`, dice: v => (v.q === 24 ? 'Ahí está: 24 sesentavos.' : `Llevas ${R(v.q)} sesentavos. En la tablilla hay 24.`),
  };
  // Un cuadrado de 2 por 2 con otro inclinado adentro: p es dónde pisa la esquina en el lado de arriba.
  const IX = 104, IY = 24, IU = 66;
  const inclina = (v, K) => { const p = v.p, P = [[p, 0], [2, p], [2 - p, 2], [0, 2 - p]].map(([a, b]) => `${R((IX + a * IU) * 10) / 10} ${R((IY + b * IU) * 10) / 10}`);
    return H.noche(178) + H.r(IX, IY, 2 * IU, 2 * IU, 'barro2', 0) + H.f(1, H.p(`M${P.join(' L')} Z`, 'oro'), 'incl') + H.f(v.g, H.l(IX + IU, IY, IX + IU, IY + 2 * IU, 'lig pun') + H.l(IX, IY + IU, IX + 2 * IU, IY + IU, 'lig pun'), 'reja') + H.f(v.d, H.l(IX + 2 * IU, IY + IU, IX + IU, IY + 2 * IU, 'lir grueso'), 'lado') + tinta(IX + IU + (v.g > 0.5 ? 26 : 0), IY + IU + (v.g > 0.5 ? -9 : 6), v.t || cota(4 - 2 * p * (2 - p)), 'b') + H.t(84, IY + IU + 4, '2 m', 'hm', 'end') + H.t(IX + IU, 174, '2 m', 'hm') + H.f(v.d, H.t(300, 122, v.n || '', 'b hr'), 'nombre'); };
  M['nr-nm-inclina'] = {
    alto: 178, v: { p: 0, g: 0, d: 0, t: '', n: '' },
    mandos: { p: { et: 'Dónde pisa la esquina', min: 0, max: 2, paso: 0.25, cara: 'h', en: v => [IX + v.p * IU, IY], de: x => (x - IX) / IU } },
    calc: v => ({ A: 4 - 2 * v.p * (2 - v.p) }), dib: inclina,
    lee: (v, c) => `$\\text{área } = ${cota(c.A)}\\text{ m}^2$`, dice: (v, c) => (v.p === 1 ? 'La esquina está en la mitad: el inclinado mide 2 m², la mitad de 4.' : `El inclinado ocupa ${cota(c.A)} m² de los 4.`),
  };
  // Primero, fracciones que se acercan a 2 al multiplicarse por sí mismas; después, los doses de cada lado.
  M['nr-nm-prueba'] = {
    ...quieta, alto: 176, v: { x: 1.96, t: '7/5', m: 0, solo: 0, fin: 0 },
    dib(v) {
      const X = q => 170 + (q - 2) * 1900, dos = (x, y, cls) => H.r(x, y, 30, 28, cls, 6) + tinta(x + 15, y + 20, '2', 'b');
      return H.noche(176) + H.f(1 - v.m, H.l(30, 104, 310, 104, 'lib') + H.l(170, 92, 170, 116, 'lio') + H.t(170, 138, '2', 'B ho') + H.t(56, 138, 'se queda corta', 's hm') + H.t(276, 138, 'se pasa', 's hm') + H.f(1, H.c(X(v.x), 104, 8, 'rojo'), 'punto') + H.t(170, 40, v.t, 'B ha'), 'recta')
        + H.f(v.m * (1 - v.fin), H.t(41, 60, 'a · a', 'b ha') + H.t(41, 124, '2 · b · b', 'b ha') + [0, 1].map(i => H.r(84 + i * 82, 36, 74, 40, 'velo2', 9) + dos(90 + i * 82, 42, 'azul') + dos(122 + i * 82, 42, 'azul') + H.r(84 + i * 82, 100, 74, 40, 'velo2', 9) + dos(90 + i * 82, 106, 'lima') + dos(122 + i * 82, 106, 'lima')).join('') + H.f(v.solo, dos(258, 106, 'rojo') + H.t(273, 158, 'sobra uno', 's hr'), 'solo'), 'parejas')
        + H.f(v.fin, H.t(170, 66, '1.41421356…', 'B ho') + H.t(170, 104, 'ni termina ni se repite', 'hm') + H.t(170, 140, 'irracional', 'B hr'), 'nombre');
    },
  };
  // Un cuadrado que crece sobre una regla; N: el área que se busca. e: tamaño de un metro en el dibujo.
  M['nr-nm-acota'] = {
    alto: 184, v: { x: 1, N: 3 },
    mandos: { x: { et: 'Lado del cuadrado', min: 1, max: 3, paso: 0.1, cara: 'h', en: v => [34 + v.x * 46, 160 - v.x * 23], de: x => (x - 34) / 46 } },
    calc: v => ({ A: v.x * v.x }),
    dib(v, K) { const s = v.x * 46, z = Math.sqrt(v.N) * 46, pasa = R(v.x * 100) ** 2 / 1e4 > v.N + 1e-9; return H.noche(184) + H.r(34, 160 - s, s, s, pasa ? 'rojo' : 'lima', 0) + H.p(`M34 ${R(160 - z)} H${R(34 + z)} V160`, 'lio pun') + H.l(28, 160, 200, 160, 'lib fino') + lista(4, i => H.l(34 + i * 46, 156, 34 + i * 46, 164, 'lib fino') + H.t(34 + i * 46, 179, i, 's hm')).join('')
      + H.t(266, 40, `área ${v.N}`, 'b ho') + H.t(266, 58, 'la línea punteada', 's hm') + H.t(266, 98, `lado ${cota(v.x)}`, 'b') + H.t(266, 126, `área ${cota(R(v.x * 100) ** 2 / 1e4)}`, pasa ? 'b hr' : 'b hl') + H.t(266, 146, pasa ? 'se pasa' : 'no llega', pasa ? 's hr' : 's hl'); },
    lee: v => `$${(+v.x).toFixed(1)}^2 = ${cota(v.x * v.x)}$`, dice: (v, c) => (c.A > v.N + 1e-9 ? `Con ${(+v.x).toFixed(1)} el área ya es ${cota(c.A)}: se pasó de ${v.N}.` : `Con ${(+v.x).toFixed(1)} el área es ${cota(c.A)}: todavía cabe en ${v.N}.`),
  };
  // Un marco cuadrado y un listón que crece por su diagonal; q en porcentaje del lado.
  const liston = (v, K) => { const s = 116, d = v.q / 50 * s * Math.SQRT1_2; return H.noche(178) + H.r(60, 40, s, s, 'tronco', 3) + H.r(70, 50, s - 20, s - 20, 'luz', 0) + H.l(118, 50, 118, 146, 'li') + H.f(1, H.p(`M56 152 L64 160 L${R(64 + d)} ${R(160 - d)} L${R(56 + d)} ${R(152 - d)} Z`, 'barro'), 'liston') + H.t(118, 175, v.l, 'b') + H.t(262, 70, v.t, 'b ho') + H.t(262, 96, v.b, 'hm'); };
  M['nr-nm-liston'] = {
    alto: 178, v: { q: 40, l: '50 cm', t: '', b: '' },
    mandos: { q: { et: 'Largo del listón', min: 40, max: 80, paso: 1, cara: 'h', en: v => [60 + v.q * 1.6405, 156 - v.q * 1.6405], de: x => (x - 60) / 1.6405 } },
    calc: () => ({}), dib: (v, K) => liston({ ...v, t: v.t || `${R(v.q)} cm`, b: v.b || 'el listón' }, K),
    lee: v => `$${R(v.q)} \\div 50 = ${cota(v.q / 50)}$`, dice: v => (v.q < 70.5 ? 'Todavía no llega a la otra esquina.' : v.q > 71.5 ? 'Se salió del marco: es muy largo.' : 'Justo de esquina a esquina.'),
  };
  // La rueda que da una vuelta; q en octavos de vuelta. Debajo, el diámetro puesto una y otra vez.
  const rueda = (v, K) => { const X = 46 + v.q * 251.3 / 8, g = v.q * Math.PI / 4; return H.noche(178) + H.suelo(130, 178, 'tierra') + H.g(X, 90, 1, H.c(0, 0, 40, 'negro') + H.c(0, 0, 33, 'gris') + lista(8, i => H.l(0, 0, 33 * Math.cos(i * Math.PI / 4), 33 * Math.sin(i * Math.PI / 4), 'lib fino')).join('') + H.c(0, 0, 6, 'oro') + H.c(-40 * Math.sin(g), 40 * Math.cos(g), 5, 'rojo'), 0, 'rueda') + H.l(46, 132, X, 132, 'lir')
    + H.f(v.m, lista(3, i => H.r(46 + i * 80, 140, 78, 12, i % 2 ? 'azul' : 'lima', 3)).join('') + H.r(286, 140, 11, 12, 'oro', 2) + H.t(170, 171, '3 diámetros y un poquito', 's'), 'diam') + H.t(170, 28, v.t || '', 'b ho'); };
  M['nr-nm-rueda'] = {
    alto: 178, v: { q: 0, m: 1, D: 4, t: '' },
    mandos: { q: { et: 'Cuánto rueda', min: 0, max: 8, paso: 1, cara: 'h', en: v => [46 + v.q * 251.3 / 8, 90], de: x => (x - 46) * 8 / 251.3 } },
    calc: v => ({ s: Math.PI * v.D * v.q / 8 }), dib: rueda,
    lee: (v, c) => `$\\text{avanza } ${cota(c.s)}\\text{ m}$`, dice: (v, c) => (v.q === 8 ? `Una vuelta completa: ${cota(c.s)} m. El punto rojo volvió al suelo.` : `Va por ${R(v.q)} ${R(v.q) === 1 ? 'octavo' : 'octavos'} de vuelta: ${cota(c.s)} m.`),
  };
  // Las casas de los números: ℕ dentro de ℤ dentro de ℚ, y aparte 𝕀. z: 0 ℕ, 1 ℤ, 2 ℚ, 3 𝕀.
  const CX = z => 50 + z * 80, casas = (v, K) => H.noche(178) + H.r(8, 30, 230, 126, 'monte', 24) + H.r(14, 48, 152, 100, 'velo2', 20) + H.r(20, 66, 64, 76, 'velo2', 16) + H.r(252, 30, 80, 126, 'barro2', 24) + H.t(214, 54, 'ℚ', 'B ha') + H.t(142, 72, 'ℤ', 'B ha') + H.t(52, 88, 'ℕ', 'b hl') + H.t(292, 58, '𝕀', 'B') + H.t(170, 21, 'todos juntos: ℝ', 'hm') + H.f(1, ficha(CX(v.z), 112, v.n, 'papel', 56, 'num'), 'fic');
  const DONDE = ['ℕ', 'ℤ', 'ℚ', '𝕀'];
  M['nr-nm-casas'] = {
    alto: 178, v: { z: 3, n: '√81', t: '', cu: '\\sqrt{81}' },
    mandos: { z: { et: 'En qué casa', min: 0, max: 3, paso: 1, cara: 'h', en: v => [CX(v.z), 142], de: x => (x - 50) / 80 } },
    calc: () => ({}), dib: casas, lee: v => `$${v.cu}$`, dice: v => `Está en ${DONDE[R(v.z)]}. ${['Ahí van los números de contar.', 'Ahí van también el 0 y los negativos.', 'Ahí van los que son un entero sobre otro.', 'Ahí van los que no son ninguna fracción.'][R(v.z)]}`,
  };
  M['nr-nm-parque'] = {
    alto: 180, v: { q: 0 },
    mandos: { q: { et: 'Cuánto ha cruzado', min: 0, max: 10, paso: 1, cara: 'h', en: v => [100 + v.q * 13.6, 160 - v.q * 13.6], de: x => (x - 100) / 13.6 } },
    calc: v => ({ m: 90 * RAIZ2 * v.q / 10 }),
    dib: (v, K, c) => H.noche(180) + H.r(100, 24, 136, 136, 'hoja2', 6) + H.p('M100 160 H236 V24', 'lib pun') + [[128, 70], [150, 50], [206, 128], [176, 142]].map(([x, y]) => H.c(x, y, 10, 'verde') + H.c(x - 3, y - 3, 6, 'hoja')).join('') + H.c(128, 48, 8, 'verde') + H.l(100, 160, 100 + v.q * 13.6, 160 - v.q * 13.6, 'lio') + H.t(168, 176, '90 m', 'b') + H.t(272, 96, '90 m', 'b') + H.t(50, 60, 'cruzando', 's hm') + H.t(50, 84, `${R(c.m)} m`, 'b ho') + H.t(50, 116, 'por el borde', 's hm') + H.t(50, 140, '180 m', 'b'),
    lee: v => `$${R(v.q) * 10}\\%\\text{ de } 90\\sqrt{2}$`, dice: (v, c) => (v.q === 10 ? 'Llegó: 127 m, porque 90 · 1.414 es más o menos 127.' : `Lleva ${R(c.m)} m por la diagonal.`),
  };
  M['nr-nm-v11c'] = hisVueltas([
    () => H.l(170, 180, 170, 120, 'liv grueso') + lista(18, i => { const a = i * Math.PI / 9; return H.g(170, 88, 1, H.e(0, -64, 9, 20, i % 2 ? 'oro' : 'fuego'), i * 20, `pet${i}`); }).join('') + H.c(170, 88, 50, 'tronco') + lista(110, i => { const a = i * 2.39996, r = 4.5 * Math.sqrt(i); return H.c(R((170 + r * Math.cos(a)) * 10) / 10, R((88 + r * Math.sin(a)) * 10) / 10, 1.9, i % 3 ? 'barro' : 'oro'); }).join(''),
    () => H.r(60, 40, 91, 129, 'papel', 2) + tinta(105, 110, 'A4', 'b') + H.r(206, 22, 129 * 0.72, 91 * 0.72, 'papel', 2) + H.r(206, 22, 64.5 * 0.72, 91 * 0.72, 'velo2', 0) + H.l(206 + 46.4, 22, 206 + 46.4, 87.5, 'lig pun') + H.t(252, 108, 'doblada: A5', 's hm') + H.t(252, 140, 'largo ÷ ancho', 's') + H.t(252, 162, '1.414', 'b ho'),
    () => H.p('M118 180 Q128 90 112 0 H206 Q190 90 204 180 Z', 'tronco') + H.p('M130 180 Q138 90 126 0 M160 180 Q158 90 162 0 M184 180 Q178 90 188 0', 'lig fino') + H.p('M121 96 Q160 112 199 96 V112 Q160 128 121 112 Z', 'oro') + lista(8, i => H.l(128 + i * 9.6, 100 + 7 * Math.sin((i + 0.5) * Math.PI / 8), 128 + i * 9.6, 107 + 7 * Math.sin((i + 0.5) * Math.PI / 8), 'lig fino')).join('') + nom(H.persona(262, 164, 1.4, { tela: 3, mano: [-40, -46] }), 'mide') + H.t(56, 76, 'vuelta ÷ π', 'b ho') + H.t(56, 98, '= grosor', 'hm'),
    () => H.c(170, 90, 74, 'negro') + H.c(170, 90, 62, 'gris2') + H.c(170, 90, 46, 'vidrio') + H.c(170, 90, 24, 'cielo') + lista(6, i => { const a = i * Math.PI / 3; return H.l(170 + 24 * Math.cos(a), 90 + 24 * Math.sin(a), 170 + 46 * Math.cos(a + 0.9), 90 + 46 * Math.sin(a + 0.9), 'lig'); }).join('') + ['1.4', '2', '2.8', '4'].map((t, i) => H.t(42 + (i > 1 ? 254 : 0), i % 2 ? 122 : 74, t, 'b ho')).join(''),
  ]);

  xpNarra('alg-11c', {
    historia: simMira('nr-nm-tablilla', 'Esta es la historia de una **tarea** escolar escrita en barro, y de un número que no se deja atrapar.', {}, [
      ['En una escuela de Babilonia, alguien aplasta una bola de barro del tamaño de una mano.', {}],
      ['Dibuja un cuadrado con sus dos diagonales.', { cerca: 1, sq: 1 }],
      ['Junto al lado escribe treinta. Y sobre la diagonal, una fila rara: 1, 24, 51 y 10.', { lado: 1, dia: 1 }],
      ['Debajo pone la respuesta: cuánto mide la diagonal.', { rta: 1 }],
      ['¿Qué número es ese de arriba? ¿Y es exacto? Eso vamos a averiguar.', { t: '¿?' }],
    ], 'La tablilla existe: es una de las piezas de matemáticas más famosas del mundo.'),
    recuerda: xpLazo('ari-decimales-4', simHaz('nr-nm-sesenta', 'En Babilonia partían la unidad en **60**, como los minutos. Lee el comienzo: 1 y **24 sesentavos**.',
      { hasta: (c, v) => v.q === 24, sol: { q: 24 }, predice: { q: '¿Cuánto es 1 y 24 sesentavos?', ops: ['1.24', '1.4', '2.4'], bien: 1, porque: '24/60 se simplifica a 2/5, que es 0.4. Con el entero, 1.4.' } }, `$1 + ${F(24, 60)} = 1.4$. Con las otras cifras, la tablilla llega a 1.414213.`)),
    ideas: [
      ['El cuadrado inclinado', ['rr-baldosa-diagonal'],
        simMira('nr-nm-inclina', 'Empecemos con un piso de **2 m por 2 m**. Son 4 metros cuadrados.', { t: '4 m²' }, [
          ['Une los puntos medios de los lados. Sale otro cuadrado, inclinado.', { p: 1, t: '¿?' }],
          ['Parte el piso en 4 baldosas. El inclinado toma la mitad de cada una.', { g: 1 }],
          ['La mitad de 4 es 2. El inclinado mide 2 metros cuadrados.', { t: '2 m²' }, '$4 \\div 2 = 2$'],
          ['Su lado es la diagonal de una baldosa de un metro. ¿Cuánto mide?', { d: 1, n: '¿?' }],
          ['Es el número positivo que multiplicado por sí mismo da 2. Se llama raíz de dos.', { n: '√2' }, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
        ], 'La diagonal de un cuadrado de lado 1 mide $\\sqrt{2}$: el lado de un cuadrado de **área 2**.'),
        xpLazo('alg-11b', simHaz('nr-nm-inclina', 'Ahora tú. Arrastra **la esquina** hasta que el cuadrado inclinado ocupe justo la mitad del piso.',
          { hasta: c => Math.abs(c.A - 2) < 0.001, sol: { p: 1 }, predice: { q: 'Si su área es 2, ¿cuánto mide su lado?', ops: ['√2 m', '1 m', '2 m'], bien: 0, porque: '1 · 1 = 1 se queda corto y 2 · 2 = 4 se pasa. El lado es √2, algo entre 1 y 2.' } }, 'Para hallar el lado se hace la **raíz** del área.'))],
      ['Ninguna fracción sirve', ['rr-irracionales'],
        simMira('nr-nm-prueba', 'Busquemos una **fracción** que multiplicada por sí misma dé 2.', {}, [
          ['Siete quintos se queda corto por poquito.', {}, `$${F(7, 5)} \\cdot ${F(7, 5)} = 1.96$`],
          ['Diecisiete doceavos se pasa por casi nada.', { x: 2.0069, t: '17/12' }, `$${F(17, 12)} \\cdot ${F(17, 12)} = 2.0069\\ldots$`],
          ['Si una diera justo, a por a sería igual a 2 por b por b.', { m: 1 }, '$a \\cdot a = 2 \\cdot b \\cdot b$'],
          ['En a por a, los doses van en parejas. Al otro lado siempre sobra uno. ¡No puede ser!', { solo: 1 }],
          ['Entonces raíz de 2 no es ninguna fracción. Es irracional, igual que pi, el número de los círculos.', { fin: 1 }, '$\\sqrt{2} = 1.41421356\\ldots$'],
        ], '**Irracional**: ni termina ni se repite, como $\\sqrt{2}$ o $\\pi$. $\\sqrt{9} = 3$ y $22/7$ no lo son.'),
        xpLazo('alg-11b', xpHaz('conjunto', 'Mete en la bolsa **solo los irracionales**. Los demás se quedan afuera.', { nombre: '𝕀', items: ['√2', '√9', '0.333…', '√5', '3/7', '0.1010010001…'], meta: ['√2', '√5', '0.1010010001…'], pista: '√9 es 3, y 0.333… se repite: es 1/3. En 0.1010010001… los ceros van creciendo.' }, 'Que las cifras sigan un patrón no basta: tiene que **repetirse el mismo bloque**.'))],
      ['Acorralar una raíz', ['rr-acota-raiz'],
        simMira('nr-nm-acota', 'No tiene fracción, pero sí **lugar** en la recta. Busquemos el lado de un cuadrado de área 5.', { x: 2, N: 5 }, [
          ['Con lado 2, el área es 4. No llega.', {}, '$2^2 = 4 < 5$'],
          ['Con lado 3, el área es 9. Se pasa mucho. Está entre 2 y 3.', { x: 3 }, '$3^2 = 9 > 5$'],
          ['Vamos por décimas. Con 2.2 todavía no llega.', { x: 2.2 }, '$2.2^2 = 4.84$'],
          ['Con 2.3 ya se pasa. Quedó acorralado entre los dos.', { x: 2.3 }, '$2.2 < \\sqrt{5} < 2.3$'],
          ['Con centésimas se encierra más. Se puede seguir para siempre.', { x: 2.24 }, '$2.23 < \\sqrt{5} < 2.24$'],
        ], 'Una raíz se encierra probando **áreas**.'),
        xpLazo('ari-decimales-3', simHaz('nr-nm-acota', 'Busca el lado de un cuadrado de área **3**. Agranda **el cuadrado** hasta la última décima que **no se pasa**.',
          { v: { x: 1, N: 3 }, hasta: (c, v) => Math.abs(v.x - 1.7) < 0.001, sol: { x: 1.7 }, predice: { q: '¿Cuál es la última décima que cabe?', ops: ['1.5', '1.8', '1.7'], bien: 2, porque: '1.7 · 1.7 = 2.89 cabe. 1.8 · 1.8 = 3.24 se pasa. √3 está entre las dos.' } }, '$1.7 < \\sqrt{3} < 1.8$, y $\\sqrt{3}$ queda más cerca de $1.7$.'))],
      ['Diagonales y ruedas', ['rr-regla-carpintero', 'rr-rueda-pi'],
        simMira('nr-nm-liston', 'La tablilla escondía una **receta** que sirve para cualquier cuadrado.', { q: 70.71, l: 'lado 1', t: '√2', b: 'diagonal' }, [
          ['Con lado 1, la diagonal mide raíz de 2: más o menos 1.414.', {}, '$1 \\cdot \\sqrt{2} \\approx 1.414$'],
          ['Con lado 2, todo crece al doble. La diagonal también.', { l: 'lado 2', t: '2.83' }, '$2 \\cdot \\sqrt{2} \\approx 2.83$'],
          ['Con lado 30, la diagonal es 30 veces raíz de 2.', { l: 'lado 30', t: '42.43' }, '$30 \\cdot \\sqrt{2} \\approx 42.43$'],
          ['¡Eso dice el barro! 42, 25 y 35: cuarenta y dos y un poco menos de medio.', { b: '¡la tablilla!' }],
        ], 'Diagonal del cuadrado = lado $\\cdot \\sqrt{2}$, más o menos lado $\\cdot 1.414$.'),
        simHaz('nr-nm-liston', 'Una ventana cuadrada tiene **50 cm** de lado. Alarga **el listón** hasta que cruce justo de esquina a esquina.',
          { hasta: (c, v) => v.q === 71, sol: { q: 71 }, predice: { q: '¿Cuánto mide, más o menos?', ops: ['100 cm', '71 cm', '75 cm'], bien: 1, porque: '50 · 1.414 = 70.7. Seguir el borde serían 100: la diagonal es más corta.' } }, '$50 \\cdot \\sqrt{2} \\approx 70.7$ cm. Exacto solo se escribe $50\\sqrt{2}$.'),
        simMira('nr-nm-rueda', 'Raíz de 2 no está sola. Otro irracional vive en **las ruedas**.', { D: 1, m: 0, t: 'diámetro: 1 m' }, [
          ['Esta rueda mide 1 metro de lado a lado: ese es su diámetro.', {}],
          ['Rueda hasta que el punto rojo vuelve a tocar el suelo. Una vuelta.', { q: 8, t: 'una vuelta' }],
          ['Avanzó tres diámetros y un poquito. Ese número es pi.', { m: 1, t: 'π metros' }, '$\\pi = 3.14159\\ldots$'],
          ['Pi es irracional. Veintidós séptimos se le parece, pero no es pi.', {}, `$${F(22, 7)} = 3.1428\\ldots$`],
          ['Con otra rueda pasa igual: la vuelta mide pi por el diámetro.', { t: 'vuelta = π · d' }, '$\\text{vuelta} = \\pi \\cdot d$'],
        ], 'Una vuelta mide $\\pi$ **diámetros**.'),
        simHaz('nr-nm-rueda', 'La rueda de un tractor antiguo mide **2.5 m** de diámetro. Hazla rodar **una vuelta** completa.',
          { v: { q: 0, D: 2.5, m: 1 }, hasta: (c, v) => v.q === 8, sol: { q: 8 }, predice: { q: '¿Cuánto avanza, más o menos?', ops: ['7.85 m', '5 m', '2.5 m'], bien: 0, porque: 'Tres diámetros son 7.5 m, y falta el poquito: 2.5 · 3.14 = 7.85.' } }, '$2.5 \\cdot \\pi \\approx 7.85$ m por vuelta.')],
      ['La casa más pequeña', ['rr-clasifica', 'rr-casa-numero'],
        simMira('nr-nm-casas', 'Ya están todos. Racionales e irracionales juntos forman los **reales**, ℝ: llenan la recta.', { n: '−7', z: 1, cu: '' }, [
          ['Cada número tiene una casa más pequeña. La de −7 es ℤ.', {}, '$-7 \\in \\mathbb{Z}$'],
          ['0.25 es un cuarto: su casa es ℚ.', { n: '0.25', z: 2 }, `$0.25 = ${F(1, 4)}$`],
          ['Pi no es ninguna fracción, y su doble tampoco. Viven en 𝕀, con los irracionales.', { n: 'π', z: 3 }, '$\\pi \\in \\mathbb{I},\\ \\ 2\\pi \\in \\mathbb{I}$'],
          ['Pero primero se hace la cuenta. Seis medios parece de ℚ y es 3: vive en ℕ.', { n: '6/2', z: 0 }, `$${F(6, 2)} = 3$`],
          ['Y raíz de 3 por raíz de 3 da 3. ¡Dos irracionales dieron un natural!', { n: '√3·√3' }, '$\\sqrt{3} \\cdot \\sqrt{3} = 3$'],
        ], '$\\mathbb{R}$ une ℚ e 𝕀. **Simplifica** primero y busca la casa más pequeña.'),
        xpLazo('alg-11', simHaz('nr-nm-casas', 'La ficha dice **−18/6** y está en ℚ. ¿Es su casa más pequeña? Arrástrala a donde le toca.',
          { v: { z: 2, n: '−18/6', cu: `${F(-18, 6)}` }, hasta: (c, v) => v.z === 1, sol: { z: 1 }, predice: { q: '¿Cuál es su casa más pequeña?', ops: ['ℚ', 'ℕ', 'ℤ'], bien: 2, porque: '−18/6 = −3. Es entero, pero no es de contar: no baja hasta ℕ.' } }, 'También es racional y real, pero la **más pequeña** es ℤ.'))],
    ],
    aparece: simMira('nr-nm-v11c', 'Los irracionales no viven solo en la pizarra: míralos **afuera**.', {}, [
      ['El girasol gira cada semilla un ángulo ligado al número áureo, que es irracional. Así no deja huecos.', {}],
      ['El papel: en una hoja A4, el largo es raíz de 2 veces el ancho. Al doblarla, conserva la forma.', { s: 1 }, '$\\sqrt{2}$'],
      ['Para saber el grosor de un árbol, se mide la vuelta con una cinta y se divide entre pi.', { s: 2 }, '$\\pi$'],
      ['Las cámaras: 1.4, 2, 2.8, 4. Cada número es el anterior por raíz de 2.', { s: 3 }, '$1.4 \\cdot \\sqrt{2} \\approx 2$'],
    ], 'Diagonales, vueltas y crecimiento: ahí se esconden los **irracionales**.'),
    error: simHaz('nr-nm-casas', 'Error común: creer que todo lo que lleva **√** es irracional. Lleva **√81** a su casa más pequeña.',
      { v: { z: 3, n: '√81', cu: '\\sqrt{81}' }, hasta: (c, v) => v.z === 0, sol: { z: 0 }, predice: { q: '¿Dónde vive √81?', ops: ['En 𝕀', 'En ℕ', 'En ℚ, no en ℕ'], bien: 1, porque: '9 · 9 = 81, así que √81 = 9. Es un número de contar.' } }, 'Si la raíz es **exacta**, el número no es irracional. Calcula antes de clasificar.'),
    errorJuegos: [],
    problema: xpLazo('ari-operar-2', simHaz('nr-nm-parque', 'Un parque cuadrado mide **90 m** de lado. Por el borde son 180 m de una esquina a la opuesta. Cruza por **la diagonal**.',
      { hasta: (c, v) => v.q === 10, sol: { q: 10 }, predice: { q: '¿Cuántos metros se ahorra, más o menos?', ops: ['90 m', '53 m', '30 m'], bien: 1, porque: 'La diagonal mide 90 · 1.414 ≈ 127 m. Y 180 − 127 = 53.' } }, '$90\\sqrt{2} \\approx 127$ m: el atajo ahorra unos 53 metros.')),
    final: simMira('nr-nm-tablilla', 'Volvamos al **barro**. ¿Qué era el número de arriba?', { cerca: 1, sq: 1, lado: 1, dia: 1, rta: 1 }, [
      ['Leído en sesentavos da más o menos 1.414213. ¡Casi raíz de 2!', { t: '√2' }, '$\\sqrt{2} = 1.4142135\\ldots$'],
      ['Tan bueno, que en un campo de 100 metros fallaría menos de una décima de milímetro.', { t: 'casi' }],
      ['Pero exacto no es, ni podía ser: ninguna fracción lo es.', { t: '≈' }],
      ['Más de mil años después, en Grecia, se demostró que era imposible.', { t: 'ℝ' }],
      ['Hoy lo escribimos con un signo y listo: eso sí es exacto.', { t: '√2' }],
    ], 'Una fracción se **acerca** a $\\sqrt{2}$ todo lo que quieras. Nunca llega.'),
    cierre: 'Racionales e irracionales llenan la recta: juntos son los reales.',
  });


  // ================================================================================== alg-12b · Hamilton en el puente
  M['nr-nm-hamilton'] = {
    ...quieta, alto: 184, v: { x: 0, idea: 0, piedra: 0, q: 0, gira: 0, l1: '', l2: '' },
    dib(v) {
      return H.noche(184) + H.f(1 - v.piedra, H.p('M0 112 Q90 96 170 108 T340 100 V140 H0 Z', 'hoja2') + H.r(0, 150, 340, 34, 'agua', 0) + H.p('M16 164 H70 M110 172 H180 M236 164 H300', 'lia fino') + H.p('M168 150 V92 Q240 58 340 74 V150 H316 Q312 104 262 104 Q212 104 208 150 Z', 'piedra') + H.p('M168 92 Q240 58 340 74 V82 Q240 66 168 100 Z', 'gris') + H.p('M180 112 H200 M178 128 H202 M322 104 H340 M324 124 H340', 'lig fino')
        + H.r(0, 138, 200, 13, 'barro2', 0) + H.arbol(24, 140, 0.8) + nom(H.persona(56 + v.x * 96, 140, 0.95, { tela: 1, pelo: 'barba', mano: [22, -18] }), 'ham') + nom(H.persona(26 + v.x * 96, 140, 0.88, { tela: 3, pelo: 'largo', mano: [16, -6] }), 'helen') + H.f(v.idea, H.c(56 + v.x * 96, 62, 13, 'faro') + H.c(56 + v.x * 96, 62, 7, 'oro'), 'idea') + H.t(118, 26, 'Dublín, 1843', 'ho'), 'canal')
        + H.f(v.piedra * (1 - v.gira), H.r(14, 20, 312, 120, 'piedra', 0) + H.p('M14 58 H326 M14 100 H326 M90 20 V58 M216 20 V58 M150 58 V100 M276 58 V100 M80 100 V140 M210 100 V140', 'lig') + H.r(34, 56, 272, 46, 'piedra2', 5) + H.t(170, 86, 'i² = j² = k² = ijk = −1', 'b ho') + H.g(292, 122, 1, H.p('M-6 26 L-2 2 L8 2 L12 26 Z', 'tronco') + H.p('M-2 2 L2 -24 Q10 -14 8 2 Z', 'papel'), -30, 'navaja'), 'muro')
        + H.f(v.gira, H.t(92, 44, 'i · j = k', 'B ho') + H.t(248, 44, 'j · i = −k', 'B hr') + H.r(66, 66, 52, 92, 'gris2', 8) + H.r(71, 74, 42, 74, 'vidrio', 3) + H.r(202, 86, 92, 52, 'gris2', 8) + H.r(210, 91, 74, 42, 'vidrio', 3) + H.p('M136 90 Q170 66 188 92', 'lio') + H.p('M180 90 L190 98 L194 86 Z', 'oro') + H.p('M78 134 L92 108 L106 134 Z M218 124 L236 102 L256 124 Z', 'azul'), 'gira')
        + H.f(v.q, H.t(170, 172, v.l1, 'b ho'), 'duda');
    },
  };
  // Un cultivo de 3 filas por 7 que se gira con la esquina; q: grados.
  const giro = q => [170 + 78 * Math.cos((q - 23) * Math.PI / 180), 92 + 78 * Math.sin((q - 23) * Math.PI / 180)];
  M['nr-nm-gira'] = {
    alto: 184, v: { q: 0 },
    mandos: { q: { et: 'Cuánto se gira', min: 0, max: 90, paso: 15, cara: 'xy', en: v => giro(v.q), de: (x, y) => Math.atan2(y - 92, x - 170) * 180 / Math.PI + 23 } },
    calc: () => ({}),
    dib: v => H.noche(184) + H.g(170, 92, 1, H.r(-70, -30, 140, 60, 'barro2', 6) + lista(21, i => { const x = -60 + (i % 7) * 20, y = -20 + (i / 7 | 0) * 20; return H.c(x, y, 7, 'verde') + H.c(x, y, 3, 'lima'); }).join(''), v.q, 'cultivo') + H.t(46, 40, v.q < 45 ? '3 filas' : '7 filas', 'b ho') + H.t(46, 62, v.q < 45 ? 'de 7' : 'de 3', 'b ho') + H.t(46, 150, v.q ? '21 matas' : '¿cuántas?', 'hm'),
    lee: v => (!v.q ? '$3 \\cdot 7$' : v.q < 90 ? '$3 \\cdot 7 = 21$' : '$7 \\cdot 3 = 21$'), dice: v => (v.q === 90 ? 'Ahora son 7 filas de 3. Nadie sembró ni arrancó nada.' : v.q ? `Va girado ${R(v.q)} grados. Las matas son las mismas.` : 'Son 3 filas de 7 matas. Arrastra la esquina.'),
  };
  // Dos caminos sobre la misma recta: arriba a y luego b; abajo, al revés.
  const OX = q => 130 + q * 13;
  const caminos = (v, K) => { const r = v.op === '+' ? 1 : -1, fin1 = v.op === '÷' ? v.a / v.b : v.a + r * v.b, fin2 = v.op === '÷' ? v.b / v.a : v.b + r * v.a, tramo = (d, h, y, cls, id) => H.f(1, H.r(OX(Math.min(d, h)), y, Math.max(1, Math.abs(h - d) * 13), 13, cls, 4), id);
    return H.noche(172) + eje(OX(-8), OX(14), -8, 14, 88, 2, 24) + tramo(0, v.a, 36, 'azul', 'a1') + tramo(v.a, fin1, r > 0 ? 36 : 54, 'lima', 'b1') + tramo(0, v.b, 138, 'lima', 'b2') + tramo(v.b, v.fin === undefined ? fin2 : v.fin, r > 0 ? 138 : 122, 'azul', 'a2') + H.f(1, H.c(OX(fin1), 88, 7, 'oro'), 'm1') + H.f(1, H.c(OX(v.fin === undefined ? fin2 : v.fin), 88, 7, r > 0 ? 'oro' : 'rojo'), 'm2')
      + H.t(8, 24, `${R(v.a)} ${v.op} ${R(v.b)}`, 'b ho', 'start') + H.t(8, 164, `${R(v.b)} ${v.op} ${R(v.a)}`, `b ${r > 0 ? 'ho' : 'hr'}`, 'start'); };
  M['nr-nm-caminos'] = { ...quieta, alto: 172, v: { a: 5, b: 8, op: '+' }, dib: caminos };
  M['nr-nm-alreves'] = {
    alto: 172, v: { a: 9, b: 3, op: '−', fin: 3 },
    mandos: { fin: { et: 'Dónde termina', min: -8, max: 3, paso: 1, cara: 'h', en: v => [OX(v.fin), 128], de: x => (x - 130) / 13 } },
    calc: v => ({ q: 3 - v.fin }), dib: caminos,
    lee: (v, c) => `$3 - ${c.q} = ${v.fin}$`, dice: (v, c) => (c.q === 9 ? 'Restaste 9: terminó en −6, al otro lado del cero.' : c.q > 9 ? `Restaste ${c.q}: te pasaste, eran 9.` : `Has restado ${c.q} de los 9.`),
  };
  // Una fila de números en piedras; el arco (paréntesis) abraza dos vecinas. ps: puesto de cada piedra.
  const piedras = (v, K) => {
    const N = String(v.n).split(' '), w = 72, x0 = 170 - (N.length - 1) * w / 2, ps = v.ps ? String(v.ps).split(' ').map(Number) : N.map((_, i) => i), X = i => x0 + i * w, g = X(v.g);
    return H.noche(168) + H.r(0, 116, 340, 52, 'agua2', 0) + H.r(20, 108, 300, 12, 'tronco', 3) + H.f(v.ar, H.r(g - 26, 54, w + 52, 58, 'velo2', 14) + H.p(`M${R(g - 23)} 48 Q${R(g - 34)} 82 ${R(g - 23)} 115 M${R(g + w + 23)} 48 Q${R(g + w + 34)} 82 ${R(g + w + 23)} 115`, 'lio'), 'arco')
      + N.map((t, i) => H.g(X(ps[i]), 84, 1, H.r(-23, -19, 46, 40, 'piedra', 9) + H.r(-23, 11, 46, 10, 'velo', 5) + H.t(0, 7, t, 'b'), 0, `piedra${i}`)).join('') + lista(N.length - 1, i => H.t(X(i) + w / 2, 90, v.op, 'b hm')).join('') + H.t(170, 32, v.t || '', 'b ho');
  };
  M['nr-nm-piedras'] = { ...quieta, alto: 168, v: { n: '19 36 81', ps: '', g: 0, ar: 0, op: '+', t: '' }, dib: piedras };
  const PAR = [['7 · 50 = 350', '350 \\cdot 2 \\cdot 9'], ['50 · 2 = 100', '7 \\cdot 100 \\cdot 9'], ['2 · 9 = 18', '7 \\cdot 50 \\cdot 18']];
  M['nr-nm-abraza'] = {
    alto: 168, v: { g: 0, n: '7 50 2 9', op: '·', ar: 1, t: '' },
    mandos: { g: { et: 'Qué pareja abraza', min: 0, max: 2, paso: 1, cara: 'h', en: v => [98 + v.g * 72, 140], de: x => (x - 98) / 72 } },
    calc: () => ({}), dib: (v, K) => piedras({ ...v, t: PAR[R(v.g)][0] }, K), lee: v => `$${PAR[R(v.g)][1]}$`,
    dice: v => ['Queda 350 · 2 · 9: todavía hay trabajo.', 'Queda 7 · 100 · 9: eso sale de cabeza.', 'Queda 7 · 50 · 18: todavía hay trabajo.'][R(v.g)],
  };
  // Un rectángulo de a filas por b columnas, cortado en c. nada: columnas de la derecha que se quitan.
  const muro = (v, K, alto = 168) => {
    const u = 284 / v.b, a = R(v.a), h = a * 13, y = 48, X = q => 28 + q * u, c = v.c, q = v.quita || 0, corte = c > 0.3 && c < v.b - 0.3;
    return H.noche(alto) + H.f(1, H.r(28, y, Math.max(0, c * u), h, 'barro', 0), 'iz') + H.f(1, H.r(X(c), y, Math.max(0, (v.b - c) * u), h, q > 0.5 ? 'gris2' : 'lima', 0), 'de') + lista(a + 1, i => H.l(28, y + i * 13, 312, y + i * 13, 'lig fino')).join('') + (v.b <= 52 ? lista(R(v.b) + 1, i => H.l(X(i), y, X(i), y + h, 'lig fino')).join('') : '')
      + H.t(18, y + h / 2 + 5, a, 'b ho') + (corte ? H.l(X(c), y - 12, X(c), y + h + 12, 'lir') + H.t(lim(28 + c * u / 2, 44, 290), 34, R(c), 'b') + (q ? '' : H.t(lim(X(c) + (v.b - c) * u / 2, 60, 316), 34, R(v.b - c), 'b hl')) : H.t(170, 34, R(v.b), 'b')) + H.t(170, Math.min(alto - 6, y + h + 40), v.t || '', 'b ho');
  };
  M['nr-nm-muro'] = { ...quieta, alto: 184, v: { a: 5, b: 38, c: 0, quita: 0, t: '5 · 38' }, dib: (v, K) => muro(v, K, 184) };
  const corta = (a, b) => ({
    alto: 168, v: { a, b, c: 1 },
    mandos: { c: { et: 'Dónde se corta', min: 1, max: b - 1, paso: 1, cara: 'h', en: v => [28 + v.c * 284 / b, 48 + a * 13 + 12], de: x => (x - 28) * b / 284 } },
    calc: () => ({}), dib: (v, K) => muro({ ...v, t: '' }, K), lee: v => `$${a} \\cdot ${R(v.c)} + ${a} \\cdot ${b - R(v.c)} = ${a * R(v.c)} + ${a * (b - R(v.c))}$`,
    dice: v => { const p = R(v.c), q = b - p, D = b - b % 10, [f, o] = p % 10 ? [q, p] : [p, q]; return p === D || q === D ? `${a} · ${p} sale de cabeza, y ${a} · ${q} también.` : f % 10 ? `${a} · ${p} y ${a} · ${q}: se puede, pero no es la más fácil.` : `${a} · ${f} es fácil, pero ${a} · ${o} todavía cuesta. Busca una decena más grande.`; },
  });
  M['nr-nm-corta36'] = corta(4, 36); M['nr-nm-corta52'] = corta(6, 52);
  M['nr-nm-casi'] = {
    alto: 184, v: { c: 50 },
    mandos: { c: { et: 'Cuántas columnas quedan', min: 42, max: 50, paso: 1, cara: 'h', en: v => [28 + v.c * 5.68, 163], de: x => (x - 28) / 5.68 } },
    calc: v => ({ q: (50 - v.c) * 8 }), dib: (v, K) => muro({ a: 8, b: 50, c: v.c, quita: 1 }, K, 184),
    lee: (v, c) => `$8 \\cdot 50 - ${c.q} = ${400 - c.q}$`, dice: (v, c) => (v.c === 50 ? 'Son 50 columnas de 8. Arrastra para quitar.' : `Quitaste ${50 - v.c} ${v.c === 49 ? 'columna' : 'columnas'} de 8: son ${c.q} cuadros menos.`),
  };
  // Una foto del puente que cambia de tamaño; z: tamaño actual (1 = original).
  const foto = (v, K) => { const s = Math.max(0.02, v.z) * 0.27; return H.noche(180) + H.r(170 - 36 * 0.54, 88 - 26 * 0.54, 72 * 0.54, 52 * 0.54, 'velo2', 1) + H.f(v.z > 0.01 ? 1 : 0, H.g(170, 88, s, H.r(-72, -52, 144, 104, 'papel', 4) + H.r(-66, -46, 132, 92, 'monte', 2) + H.c(40, -26, 10, 'luna') + H.r(-66, 22, 132, 24, 'agua', 0) + H.p('M-66 22 V-4 Q0 -34 66 -4 V22 H40 Q34 -8 0 -8 Q-34 -8 -40 22 Z', 'piedra'), 0, 'foto'), 'marco') + H.t(170, 174, v.t || '', 'b ho'); };
  M['nr-nm-foto'] = { ...quieta, alto: 180, v: { z: 1, t: '× 1' }, dib: foto };
  M['nr-nm-devuelve'] = {
    alto: 180, v: { k: 1 },
    mandos: { k: { et: 'Por cuánto se multiplica', min: 0.1, max: 1, paso: 0.1, cara: 'xy', en: v => [170 + v.k * 97.2, 88 - v.k * 70.2], de: (x, y) => ((x - 170) * 97.2 + (88 - y) * 70.2) / (97.2 ** 2 + 70.2 ** 2) } },
    calc: v => ({ z: 5 * v.k }), dib: (v, K) => foto({ z: 5 * v.k, t: '' }, K), lee: (v, c) => `$5 \\cdot ${cota(v.k)} = ${cota(c.z)}$`,
    dice: (v, c) => (Math.abs(c.z - 1) < 0.01 ? 'Volvió a su tamaño: 5 por 0.2 da 1.' : c.z > 1 ? `Todavía es ${cota(c.z)} veces la original.` : `Quedó más pequeña que la original: ${cota(c.z)} veces.`),
  };
  // 4 filas de 6 naranjas y 3 bananos: f filas de bananos llenas.
  M['nr-nm-reparto4'] = {
    alto: 176, v: { f: 1 },
    mandos: { f: { et: 'Cajas con sus 3 manzanas', min: 1, max: 4, paso: 1, cara: 'v', en: v => [312, 12 + v.f * 36], de: (x, y) => (y - 12) / 36 } },
    calc: v => ({ s: 24 + 3 * v.f }),
    dib: v => H.noche(176) + lista(4, i => H.r(28, 14 + i * 38, 262, 32, 'barro2', 6) + lista(6, k => H.c(46 + k * 26, 30 + i * 38, 10, 'fuego') + H.c(43 + k * 26, 27 + i * 38, 2.4, 'luz')).join('') + H.l(196, 18 + i * 38, 196, 42 + i * 38, 'lig fino') + lista(3, k => H.f(c01(v.f - i), H.c(214 + k * 28, 31 + i * 38, 10, 'rojo') + H.p(`M${214 + k * 28} ${22 + i * 38} q2 -6 7 -5`, 'liv fino'), `mz${i}${k}`)).join('')).join(''),
    lee: v => `$4 \\cdot 6 + ${R(v.f)} \\cdot 3 = ${24 + 3 * R(v.f)}$`, dice: (v, c) => (v.f === 4 ? 'Las 4 cajas tienen naranjas y manzanas: 36 frutas.' : `Van ${c.s} frutas. A ${4 - v.f} ${v.f === 3 ? 'caja le' : 'cajas les'} faltan sus manzanas.`),
  };
  M['nr-nm-v12b'] = hisVueltas([
    () => H.p('M0 150 Q90 134 170 146 T340 142 V180 H0 Z', 'hoja2') + lista(4, i => { const x = 52 + i * 78; return H.l(x, 152, x, 92, 'liv') + [[-15, -6], [15, -6], [0, -26]].map(([a, b]) => H.c(x + a, 84 + b, 15, 'verde') + H.c(x + a, 84 + b, 7, 'lima')).join(''); }).join('') + H.t(170, 26, '4 tréboles de 3 = 12 hojas', 'hl'),
    () => H.r(30, 60, 280, 22, 'tronco', 0) + H.r(30, 82, 280, 80, 'piedra2', 0) + H.p('M56 60 V26 H84 V60 Z', 'azul') + H.r(62, 16, 16, 10, 'papel', 2) + H.r(118, 36, 46, 24, 'oro', 4) + H.c(214, 46, 14, 'rojo') + H.p('M214 34 q3 -8 10 -7', 'liv') + H.r(256, 28, 34, 32, 'papel', 3) + tinta(70, 50, '12', 's') + tinta(141, 54, '7', 's') + H.t(214, 51, '3', 's') + tinta(273, 50, '8', 's') + H.r(102, 104, 136, 40, 'negro', 5) + H.t(170, 131, '30', 'B hl'),
    () => H.suelo(160, 180) + H.r(84, 14, 172, 148, 'piedra2', 3) + lista(5, i => lista(6, k => H.r(94 + k * 26 + (k > 3 ? 4 : 0), 22 + i * 27, 18, 18, k > 3 ? 'lima' : 'oro', 2)).join('')).join('') + H.t(42, 80, '5 pisos', 'b') + H.t(298, 70, '4 + 2', 'b ho') + H.t(298, 92, 'ventanas', 's hm'),
    () => H.g(92, 96, 1, H.p('M-34 -56 H-6 V6 Q26 16 34 26 Q38 40 24 40 H-34 Z', 'oro') + H.p('M-34 -46 H-6 M-34 -36 H-6', 'lig fino'), 0, 'calcetin') + H.g(238, 100, 1, H.p('M-42 -26 Q-22 -34 -8 -24 L20 -2 Q50 4 52 24 V34 H-44 Z', 'azul') + H.r(-46, 32, 100, 9, 'papel', 3) + H.p('M-4 -16 L8 -20 M6 -8 L18 -12', 'lib fino'), 0, 'zapato') + H.l(142, 96, 176, 96, 'lio') + H.p('M172 88 L184 96 L172 104 Z', 'oro') + H.t(170, 168, 'al revés no es lo mismo', 'hr'),
  ]);

  xpNarra('alg-12b', {
    historia: simMira('nr-nm-hamilton', 'Esta es la historia de alguien que buscó una cuenta durante **años** y la encontró en un puente.', {}, [
      ['William Rowan Hamilton quería inventar números nuevos, para describir el espacio.', {}],
      ['Cada mañana sus hijos le preguntaban: «¿ya puedes multiplicarlos?». Y no podía.', { x: 0.4 }],
      ['El 16 de octubre caminaba con su esposa junto al canal. De pronto, lo vio.', { x: 1, idea: 1 }],
      ['Sacó una navaja y grabó la fórmula en la piedra del puente.', { piedra: 1, idea: 0 }],
      ['Funcionaba, pero tuvo que romper una regla que usas todos los días. ¿Cuál?', { q: 1, l1: '¿qué regla rompió?' }],
    ], 'Para saber qué regla rompió, primero hay que **conocerlas**.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-nm-gira', 'Un cultivo tiene **3 filas de 7** matas. Gíralo por **la esquina** hasta verlo acostado del otro lado.',
      { hasta: (c, v) => v.q === 90, sol: { q: 90 }, predice: { q: 'Al girarlo son 7 filas de 3. ¿Cuántas matas hay?', ops: ['10', 'Depende', '21'], bien: 2, porque: 'Son las mismas matas: 3 · 7 = 7 · 3 = 21.' } }, 'Un producto se puede mirar por filas o por columnas: da lo mismo.')),
    ideas: [
      ['Cambiar el orden', [],
        simMira('nr-nm-caminos', 'Caminemos por la orilla. ¿Importa el **orden** de los pasos?', {}, [
          ['Cinco pasos y luego ocho, u ocho y luego cinco: se llega al mismo punto.', {}, '$5 + 8 = 8 + 5$'],
          ['Eso es la propiedad conmutativa: cambiar el orden no cambia el resultado. Vale para sumar y multiplicar.', { a: 4, b: 7 }, '$a + b = b + a,\\ \\ a \\cdot b = b \\cdot a$'],
          ['¿Y restar? Diez menos cuatro da 6. Cuatro menos diez da −6. No es lo mismo.', { a: 10, b: 4, op: '−' }, '$10 - 4 \\ne 4 - 10$'],
          ['Dividir tampoco aguanta: repartir 8 entre 2 no es repartir 2 entre 8.', { a: 8, b: 2, op: '÷' }, `$8 \\div 2 = 4,\\ \\ 2 \\div 8 = ${F(1, 4)}$`],
        ], '**Conmutativa**: en sumas y productos el orden no importa. En restas y divisiones, sí.'),
        xpLazo('ari-signos-2', simHaz('nr-nm-alreves', 'Arriba está 9 − 3, que da 6. Ahora haz **3 − 9**: sal del 3 y arrastra **el final** nueve pasos atrás.',
          { hasta: (c, v) => v.fin === -6, sol: { fin: -6 }, predice: { q: '¿Dónde termina 3 − 9?', ops: ['En −6', 'En 6', 'En −12'], bien: 0, porque: 'Misma distancia al cero, pero al otro lado: 3 − 9 = −6.' } }, 'Al voltear una resta sale el **opuesto**, no el mismo número.'))],
      ['Escoger la pareja', ['rr-cambia-orden', 'rr-pareja-redonda'],
        simMira('nr-nm-piedras', 'Tres piedras por sumar: 19, 36 y 81. ¿Por **dónde** conviene empezar?', {}, [
          ['Diecinueve y ochenta y uno hacen buena pareja. Se cambia el orden: conmutativa.', { ps: '0 2 1' }, '$19 + 81 + 36$'],
          ['Los paréntesis dicen qué va primero. Escoger los grupos es la propiedad asociativa.', { ar: 1 }, '$(19 + 81) + 36$'],
          ['Queda 100 más 36. Sin lápiz.', { t: '100 + 36 = 136' }, '$100 + 36 = 136$'],
          ['Con productos pasa igual: 5 por 2 hace diez, y diez por 9 es noventa.', { n: '5 9 2', op: '·', t: '10 · 9 = 90' }, '$(5 \\cdot 2) \\cdot 9 = 90$'],
          ['Pero restando, los grupos sí cambian todo: da 3 o da 9.', { n: '10 4 3', ps: '0 1 2', op: '−', t: '(10 − 4) − 3 = 3' }, '$10 - (4 - 3) = 9$'],
        ], '**Asociativa**: en sumas y productos escoges qué pareja va primero.'),
        xpLazo('ari-operar-5', simHaz('nr-nm-abraza', 'Hay que calcular **7 · 50 · 2 · 9** de cabeza. Lleva **el paréntesis** a la pareja que más ayuda.',
          { hasta: (c, v) => v.g === 1, sol: { g: 1 }, predice: { q: '¿Qué pareja conviene primero?', ops: ['7 · 50', '50 · 2', '2 · 9'], bien: 1, porque: '50 · 2 = 100. Queda 7 · 9 = 63 con dos ceros: 6300.' } }, 'Busca la pareja que termina en **ceros**. Se vale porque el producto es asociativo.'))],
      ['Repartir una multiplicación', ['rr-rectangulo-parte', 'rr-combo-tienda', 'rr-casi-cien'],
        simMira('nr-nm-muro', 'Un muro tiene **5 filas de 38** ladrillos. ¿Cuántos son, sin hacer la cuenta larga?', {}, [
          ['Se corta el muro en 30 y 8. Son dos muros fáciles.', { c: 30, t: '5 · 30 + 5 · 8' }, '$5 \\cdot 38 = 5 \\cdot 30 + 5 \\cdot 8$'],
          ['150 más 40: ciento noventa. El 5 se repartió. Es la propiedad distributiva.', { t: '150 + 40 = 190' }, '$a(b + c) = ab + ac$'],
          ['Si falta poquito, se completa y se quita. Siete por 19 es siete por 20 menos una columna de 7.', { a: 7, b: 20, c: 19, quita: 1, t: '140 − 7 = 133' }, '$7 \\cdot 19 = 7 \\cdot 20 - 7$'],
          ['También sirve de vuelta: si el 4 está en las dos partes, se saca y se suma primero.', { a: 4, b: 30, c: 23, quita: 0, t: '4 · 30 = 120' }, '$4 \\cdot 23 + 4 \\cdot 7 = 4 \\cdot 30$'],
        ], '**Distributiva**: multiplicar el total es multiplicar cada parte y sumar.'),
        simHaz('nr-nm-corta36', 'Ahora un muro de **4 filas de 36**. Arrastra **el corte** para que las dos cuentas salgan de cabeza.',
          { hasta: (c, v) => v.c === 30 || v.c === 6, sol: { c: 30 }, predice: { q: '¿Dónde conviene cortar?', ops: ['En 18', 'En 35', 'En 30'], bien: 2, porque: '4 · 30 = 120 y 4 · 6 = 24. Juntos, 144.' } }, 'Corta en la **decena**: $4 \\cdot 36 = 120 + 24 = 144$.'),
        simHaz('nr-nm-casi', 'Para calcular **8 · 49** se parte de 8 · 50 = 400. Arrastra **el borde** hasta dejar 49 columnas.',
          { hasta: (c, v) => v.c === 49, sol: { c: 49 }, predice: { q: '¿Cuánto hay que quitarle a 400?', ops: ['1', '8', '49'], bien: 1, porque: 'Sobra una columna, y cada columna tiene 8. 400 − 8 = 392.' } }, 'Lo que sobra es una **columna entera**, no un cuadro.')],
      ['No cambiar nada y deshacer', ['rr-foto-deshace', 'rr-nombra-propiedad'],
        simMira('nr-nm-foto', 'Quedan los números que **no cambian** nada y los que **deshacen**. Mira esta foto del puente.', {}, [
          ['Sumar 0 o multiplicar por 1 deja todo igual. Son los neutros.', {}, '$a + 0 = a,\\ \\ a \\cdot 1 = a$'],
          ['La foto crece 5 veces.', { z: 5, t: '× 5' }],
          ['Para volver se multiplica por un quinto. Es su inverso: el recíproco.', { z: 1, t: '× 1/5' }, `$5 \\cdot ${F(1, 5)} = 1$`],
          ['En la suma, el inverso es el opuesto: el que hace llegar a 0.', { t: '6 + (−6) = 0' }, '$6 + (-6) = 0$'],
          ['Pero por 0 la foto desaparece. Nada la trae de vuelta: el 0 no tiene recíproco.', { z: 0, t: '× 0' }, '$0 \\cdot \\square = 1\\ ?$'],
        ], '**Neutro**: no cambia nada. **Inverso**: deshace. Dividir entre 5 es multiplicar por $\\tfrac{1}{5}$.'),
        xpLazo('ari-fracciones-4', simHaz('nr-nm-devuelve', 'La foto está ampliada **× 5**. Encógela por **la esquina** hasta que quepa justo en el marco pequeño.',
          { hasta: c => Math.abs(c.z - 1) < 0.01, sol: { k: 0.2 }, predice: { q: '¿Por cuánto se multiplica para volver?', ops: ['Por −5', 'Por 1/5', 'Por 0'], bien: 1, porque: '5 · 1/5 = 1. El −5 es el opuesto: sirve para deshacer sumas, no productos.' } }, `Un quinto es 0.2, y $5 \\cdot 0.2 = 1$: se llega al **neutro**.`))],
    ],
    aparece: simMira('nr-nm-v12b', 'Estas reglas se usan **sin nombrarlas**. Y a veces no se cumplen.', {}, [
      ['En el campo: 4 tréboles de 3 hojas, o 3 hojas en 4 tréboles. Son 12.', {}, '$4 \\cdot 3 = 3 \\cdot 4$'],
      ['En la caja del mercado, los productos pasan en cualquier orden. La cuenta no cambia.', { s: 1 }, '$12 + 8 + 7 + 3 = 30$'],
      ['En un edificio: 5 pisos con 4 ventanas de sala y 2 de cocina. Se cuentan de dos maneras.', { s: 2 }, '$5 \\cdot 4 + 5 \\cdot 2 = 5 \\cdot 6$'],
      ['Pero al vestirse el orden importa: media y zapato no es zapato y media.', { s: 3 }],
    ], 'Saber cuándo el orden **no** importa es lo que permite escoger el camino corto.'),
    error: xpLazo('ari-operar-3', simHaz('nr-nm-reparto4', 'Error común: decir que **4 · (6 + 3)** es 4 · 6 + 3. Son 4 cajas con 6 naranjas y 3 manzanas. **Llena** las que faltan.',
      { hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántas frutas hay en total?', ops: ['27', '36', '13'], bien: 1, porque: '27 deja tres cajas sin manzanas. Son 4 · 6 + 4 · 3 = 24 + 12 = 36.' } }, 'El de afuera multiplica a **todos** los de adentro.')),
    errorJuegos: [],
    problema: xpLazo('ari-operar-1', simHaz('nr-nm-corta52', 'Para arreglar un puente llegan **6 cajas de 52** piedras. ¿Cuántas son? Haz **el corte** que deja la cuenta más corta.',
      { hasta: (c, v) => v.c === 50 || v.c === 2, sol: { c: 50 }, predice: { q: '¿Qué propiedad te deja cortar?', ops: ['Distributiva', 'Conmutativa', 'Neutro'], bien: 0, porque: '6 · 52 = 6 · 50 + 6 · 2 = 300 + 12 = 312. El 6 se reparte.' } }, '$6 \\cdot 52 = 300 + 12 = 312$ piedras, sin escribir nada.')),
    final: simMira('nr-nm-hamilton', 'Volvamos **al puente**. Ya puedes descubrir qué regla rompió Hamilton.', { x: 1, piedra: 1 }, [
      ['Rompió la conmutativa. En sus números, el orden de un producto sí importa.', { gira: 1 }, '$i \\cdot j \\ne j \\cdot i$'],
      ['Suena raro, pero así es girar en el espacio: haz dos giros en otro orden y terminas mirando a otro lado.', { q: 1, l1: 'girar tiene orden' }],
      ['Los llamó cuaterniones. Hoy ayudan a girar videojuegos y naves espaciales.', { l1: 'cuaterniones' }],
      ['En nuestros números, las reglas se cumplen todas. Por eso puedes confiar en los atajos.', { gira: 0, q: 0 }],
    ], 'Una regla parece obvia **hasta que** alguien encuentra dónde no se cumple.'),
    cierre: 'Conmutativa, asociativa, distributiva, neutros e inversos: con esas reglas puedes cambiar una cuenta difícil por una fácil.',
  });


  // ================================================================================== alg-12c · El barco que dividió entre cero
  const crucero = (x, y, luz) => H.g(x, y, 1, H.p('M-104 -20 L104 -24 L88 6 H-92 Z', 'gris') + H.p('M-104 -20 L104 -24 L101 -17 L-101 -13 Z', 'papel') + H.r(-46, -44, 34, 23, 'piedra', 2) + H.r(-8, -58, 40, 36, 'gris', 2) + H.r(36, -40, 26, 18, 'piedra', 2) + H.r(-34, -58, 12, 14, 'gris2') + H.p('M12 -58 V-92 M4 -78 H20 M7 -86 H17 M-28 -58 V-78', 'lig') + H.c(12, -94, 3, 'rojo') + H.p('M70 -26 V-34 H94 M70 -31 H80', 'lig grueso') + H.p('M-80 -20 V-30 H-98', 'lig grueso') + lista(4, i => H.r(-3 + i * 8, -50, 5, 5, luz > 0.5 ? 'faro' : 'negro')).join('') + lista(7, i => H.c(-74 + i * 22, -5, 2.4, luz > 0.5 ? 'faro' : 'negro')).join(''), 0, 'barco');
  M['nr-nm-crucero'] = {
    ...quieta, alto: 184, v: { x: 0, luz: 1, pant: 0, n: '', r: '', q: 0, l1: '' },
    dib: v => H.noche(184) + H.f(1 - v.pant, H.p('M0 124 Q42 116 85 124 T170 124 T255 124 T340 124 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + crucero(118 + v.x * 74, 128, v.luz) + H.p('M0 136 Q42 128 85 136 T170 136 T255 136 T340 136 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua') + H.f(v.luz, H.p(`M${R(18 + v.x * 74)} 132 h-14 M${R(10 + v.x * 74)} 140 h-10`, 'lib'), 'estela') + H.t(78, 26, 'costa de Virginia, 1997', 's ho'), 'mar')
      + H.f(v.pant, H.r(62, 16, 216, 126, 'gris2', 10) + H.r(74, 27, 192, 104, 'negro', 5) + H.p('M150 142 H190 L198 158 H142 Z', 'gris2') + H.r(120, 156, 100, 8, 'gris', 3) + H.t(170, 58, v.n, 'b hl') + H.t(170, 100, v.r, 'B hr'), 'pantalla')
      + H.f(v.q, H.t(170, 178, v.l1, 'b ho'), 'duda'),
  };
  // Un espejo en el cero: el número y su reflejo.
  const EX = q => 170 + q * 26;
  M['nr-nm-espejo'] = {
    alto: 172, v: { x: 3 },
    mandos: { x: { et: 'El número', min: -5, max: 5, paso: 1, cara: 'h', en: v => [EX(v.x), 132], de: x => (x - 170) / 26 } },
    calc: v => ({ y: -v.x }),
    dib: v => H.noche(172) + eje(EX(-6), EX(6), -6, 6, 96, 1, 24) + H.r(166, 26, 8, 70, 'vidrio', 3) + H.f(1, H.c(EX(v.x), 96, 9, 'azul') + H.l(EX(v.x), 105, EX(v.x), 126, 'lia'), 'num') + H.f(1, H.c(EX(-v.x), 60, 9, 'oro') + H.l(EX(-v.x), 69, EX(-v.x), 94, 'lio pun'), 'ref') + H.t(EX(-v.x), 44, sg(R(-v.x)), 'b ho') + H.t(52, 28, 'reflejo', 's ho') + H.t(52, 164, 'número', 's ha'),
    lee: v => `$(-1) \\cdot ${v.x < 0 ? `(${v.x})` : v.x} = ${v.x ? -v.x : 0}$`, dice: v => (v.x ? `El reflejo de ${sg(v.x)} es ${sg(-v.x)}: mismo tamaño, otro lado.` : 'El 0 es su propio reflejo.'),
  };
  // Cajas en el muelle: n viajes de k cajas; T en total.
  const muelle = v => H.noche(180) + H.r(0, 126, 340, 54, 'agua2', 0) + H.r(0, 108, 112, 22, 'tronco', 3) + H.r(236, 108, 104, 22, 'tronco', 3)
    + lista(24, i => { const q = c01(R(v.n) * v.k >= i + 1 ? 1 : v.n * v.k - i), c = i % 6, f = i / 6 | 0; return H.f(c01(v.T - i), H.r(8 + c * 16 + q * 234, 93 - f * 16 - 26 * Math.sin(Math.PI * q), 14, 14, 'oro', 2), `caja${i}`); }).join('')
    + H.g(174, 126, 0.62, H.p('M-40 -14 H40 L28 4 H-28 Z', 'rojo2') + H.r(-8, -32, 24, 18, 'papel', 2) + H.r(-3, -28, 6, 6, 'azul'), 0, 'lancha') + H.t(174, 98, v.k ? `lleva ${R(v.k)}` : 'va vacía', 's hm')
    + lista(8, i => H.f(1, H.p(`M${36 + i * 38 - 11} 152 h22 l-5 9 h-12 Z`, i < R(v.n) ? 'lima' : 'agua'), `v${i}`)).join('') + H.t(170, 26, v.t || '', 'b ho');
  M['nr-nm-lancha'] = { ...quieta, alto: 180, v: { n: 0, k: 6, T: 24, t: '' }, dib: muelle };
  const viajes = (T, k) => ({
    alto: 180, v: { n: 0 },
    mandos: { n: { et: 'Viajes', min: 0, max: 8, paso: 1, cara: 'h', en: v => [17 + v.n * 38, 156], de: x => (x - 17) / 38 } },
    calc: v => ({ q: Math.max(0, T - v.n * k) }), dib: v => muelle({ n: v.n, k, T, t: '' }), lee: v => `$${k} \\cdot ${R(v.n)} = ${k * R(v.n)}$`,
    dice: (v, c) => (k ? (c.q ? `${R(v.n) === 1 ? 'Va 1 viaje' : `Van ${R(v.n)} viajes`} y quedan ${c.q} cajas en el muelle.` : v.n * k === T ? `Con ${R(v.n)} viajes no queda ninguna.` : 'Ya no hay cajas: sobran viajes.') : `${R(v.n) === 1 ? 'Va 1 viaje' : `Van ${R(v.n)} viajes`}. Siguen las ${T} cajas en el muelle.`),
  });
  M['nr-nm-quince'] = viajes(15, 3); M['nr-nm-vacia'] = viajes(10, 0);
  // Balanza: bolsas (iz a la izquierda; d1 y d2 a la derecha) y n pesas a cada lado, m más a la derecha.
  const pesa = (x, y) => H.p(`M${x - 7} ${y} L${x - 5} ${y - 13} H${x + 5} L${x + 7} ${y} Z`, 'gris') + H.r(x - 3, y - 17, 6, 4, 'gris2', 1);
  const bolsa = (x, y, s, w) => H.p(`M${x - w} ${y} Q${x - w - 4} ${y - 24} ${x - 7} ${y - 31} L${x - 11} ${y - 38} H${x + 11} L${x + 7} ${y - 31} Q${x + w + 4} ${y - 24} ${x + w} ${y} Z`, 'oro') + tinta(x, y - 8, s, 's');
  const balanza = v => H.noche(180) + H.r(165, 78, 10, 82, 'tronco', 2) + H.r(130, 158, 80, 8, 'tronco', 3) + H.l(82, 78, 258, 78, 'lig grueso') + H.c(170, 78, 7, 'oro')
    + [82, 258].map(x => H.l(x, 78, x - 52, 118, 'lig fino') + H.l(x, 78, x + 52, 118, 'lig fino') + H.p(`M${x - 62} 118 H${x + 62} Q${x + 50} 132 ${x} 132 Q${x - 50} 132 ${x - 62} 118 Z`, 'piedra')).join('')
    + H.f(v.iz, bolsa(v.n > 0.05 || v.pes ? 48 : 82, 118, v.la, 17), 'bi') + H.f(v.d1, bolsa(v.lc ? 238 : 224, 118, v.lb, 17), 'bd') + H.f(v.d2, bolsa(280, 118, v.lc, 17), 'be')
    + lista(8, i => H.f(c01(v.n - i), pesa(76 + (i % 4) * 15, 117 - (i / 4 | 0) * 18), `pi${i}`)).join('') + lista(8, i => H.f(c01(v.n + (v.m || 0) - i), pesa(v.d1 ? 252 + (i % 4) * 15 : 232 + (i % 4) * 17, 117 - (i / 4 | 0) * 18), `pd${i}`)).join('') + H.t(170, 30, v.t || '', 'b ho');
  M['nr-nm-balanza'] = { ...quieta, alto: 180, v: { n: 5, iz: 1, d1: 1, d2: 0, la: 'A', lb: 'B', lc: '', t: '' }, dib: balanza };
  M['nr-nm-quita'] = {
    alto: 180, v: { n: 3 },
    mandos: { n: { et: 'Pesas junto a la bolsa', min: 0, max: 3, paso: 1, cara: 'h', en: v => [70 + v.n * 15, 145], de: x => (x - 70) / 15 } },
    calc: v => ({ d: R(v.n) + 5 }), dib: v => balanza({ n: v.n, m: 5, pes: 1, iz: 1, d1: 0, d2: 0, la: '?', lb: '', lc: '' }),
    lee: (v, c) => `$x${R(v.n) ? ` + ${R(v.n)}` : ''} = ${c.d}$`, dice: (v, c) => (R(v.n) ? `Junto a la bolsa hay ${R(v.n)}. Al otro lado, ${c.d}. Sigue derecha.` : 'La bolsa quedó sola: pesa lo mismo que 5 pesas.'),
  };
  // Dos flechas en la recta: de 0 a p1 y de p1 a p2.
  const PM = q => 170 + q * 78;
  const flecha = (a, b, y, cls, id) => { const d = PM(b) - PM(a), s = d < 0 ? -1 : 1; return H.f(Math.abs(d) > 6 ? 1 : 0, H.r(Math.min(PM(a), PM(b) - s * 10), y - 4, Math.max(0, Math.abs(d) - 10), 8, cls) + H.p(`M${R(PM(b) - s * 13)} ${y - 10} L${R(PM(b))} ${y} L${R(PM(b) - s * 13)} ${y + 10} Z`, cls), id); };
  M['nr-nm-prueba-menos'] = {
    ...quieta, alto: 176, v: { p1: 1, p2: 0, l1: '1', l2: '+ (−1)', t: '' },
    dib: v => H.noche(176) + eje(PM(-2), PM(2), -2, 2, 128, 1, 24) + flecha(0, v.p1, 106, 'azul', 'f1') + flecha(v.p1, v.p2, 78, 'lima', 'f2') + H.t(PM(v.p1 / 2) + (v.p1 < 0 ? -80 : 82), 111, v.l1, 'b ha') + H.t(PM(v.p1 < 0 ? -0.5 : 0.5), 62, v.l2, 'b hl') + H.f(1, H.c(PM(v.p2), 128, 7, 'oro'), 'pt') + H.t(170, 28, v.t, 'b ho'),
  };
  // El cuadro de 10 por 10 menos dos tiras de ancho d.
  M['nr-nm-esquina'] = {
    alto: 176, v: { d: 1 },
    mandos: { d: { et: 'Ancho de cada tira', min: 1, max: 6, paso: 1, cara: 'xy', en: v => [34 + (10 - v.d) * 14.4, 16 + (10 - v.d) * 14.4], de: (x, y) => 10 - (x - 34 + y - 16) / 28.8 } },
    calc: v => ({ q: 10 - v.d }),
    dib(v) { const L = 144, a = (10 - v.d) * 14.4, w = L - a; return H.noche(176) + H.f(1, H.r(34, 16, a, a, 'verde'), 'queda') + H.f(1, H.r(34 + a, 16, w, a, 'azul'), 't1') + H.f(1, H.r(34, 16 + a, a, w, 'azul'), 't2') + H.f(1, H.r(34 + a, 16 + a, w, w, 'rojo'), 'esq') + lista(11, i => H.l(34 + i * 14.4, 16, 34 + i * 14.4, 160, 'lig fino') + H.l(34, 16 + i * 14.4, 178, 16 + i * 14.4, 'lig fino')).join('')
      + H.r(200, 40, 14, 14, 'verde', 2) + H.t(222, 52, `quedan ${(10 - R(v.d)) ** 2}`, 'b hl', 'start') + H.r(200, 76, 14, 14, 'azul', 2) + H.t(222, 88, `tiras de ${R(v.d) * 10}`, 'b ha', 'start') + H.r(200, 112, 14, 14, 'rojo', 2) + H.t(222, 124, `esquina ${R(v.d) ** 2}`, 'b hr', 'start') + H.t(222, 142, 'está en las dos', 's hm', 'start'); },
    lee: v => `$100 - ${R(v.d) * 10} - ${R(v.d) * 10} + ${R(v.d) ** 2} = ${(10 - R(v.d)) ** 2}$`, dice: v => `Con tiras de ${R(v.d)} queda un cuadro de ${10 - R(v.d)} por ${10 - R(v.d)}.`,
  };
  // Dos paredes de anchos 4 y 9 con el mismo alto.
  M['nr-nm-alto'] = {
    alto: 176, v: { h: 4 },
    mandos: { h: { et: 'Alto de las dos', min: 0, max: 4, paso: 1, cara: 'v', en: v => [68, 132 - v.h * 26], de: (x, y) => (132 - y) / 26 } },
    calc: v => ({ a: 4 * v.h, b: 9 * v.h }),
    dib: v => H.noche(176) + H.suelo(132, 176, 'tierra2') + H.f(1, H.r(30, 132 - v.h * 26, 76, v.h * 26, 'barro'), 'pa') + H.f(1, H.r(140, 132 - v.h * 26, 171, v.h * 26, 'azul'), 'pb') + lista(5, i => H.l(30 + i * 19, 132 - v.h * 26, 30 + i * 19, 132, 'lig fino')).join('') + lista(10, i => H.l(140 + i * 19, 132 - v.h * 26, 140 + i * 19, 132, 'lig fino')).join('') + H.t(68, 171, 'ancho 4', 'b') + H.t(225, 171, 'ancho 9', 'b') + H.t(122, 20, `alto ${R(v.h)}`, 'b ho'),
    lee: v => `$${R(v.h)} \\cdot 4 ${R(v.h) ? '\\ne' : '='} ${R(v.h)} \\cdot 9$`, dice: (v, c) => (v.h ? `Las áreas son ${c.a} y ${c.b}: distintas, porque los anchos son distintos.` : 'Las dos áreas son 0. Y los anchos siguen siendo 4 y 9.'),
  };
  // El tablero del barco: 60 ÷ (2x − 12).
  M['nr-nm-tablero'] = {
    alto: 180, v: { x: 10 },
    mandos: { x: { et: 'Valor de x', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + v.x * 26, 146], de: x => (x - 40) / 26 } },
    calc: v => ({ b: 2 * v.x - 12 }),
    dib(v) { const b = 2 * R(v.x) - 12, mal = b === 0; return H.noche(180) + H.r(20, 12, 300, 94, 'gris2', 10) + H.r(32, 22, 196, 74, 'negro', 5) + H.t(130, 50, '60 ÷ (2x − 12)', 'b hl') + H.t(130, 82, `60 ÷ ${b < 0 ? `(${sg(b)})` : b}`, `B ${mal ? 'hr' : 'ho'}`) + H.f(1, H.c(272, 48, 17, mal ? 'rojo' : 'verde') + H.c(267, 43, 5, 'brillo'), 'luz') + H.t(272, 86, mal ? '¡alto!' : 'se puede', `s ${mal ? 'hr' : 'hl'}`) + eje(40, 300, 0, 10, 146, 1, 26); },
    lee: (v, c) => `$2 \\cdot ${R(v.x)} - 12 = ${c.b}$`, dice: (v, c) => (c.b ? `Abajo da ${sg(c.b)}. Se puede dividir.` : 'Abajo da 0. El programa tiene que detenerse antes.'),
  };
  M['nr-nm-v12c'] = hisVueltas([
    () => H.r(112, 8, 116, 164, 'gris2', 12) + H.r(122, 18, 96, 42, 'papel', 4) + tinta(170, 47, 'Error', 'b') + lista(12, i => H.r(123 + (i % 4) * 24, 70 + (i / 4 | 0) * 32, 20, 24, i % 4 === 3 ? 'oro' : 'piedra', 4) + (i % 4 === 3 ? '' : H.t(133 + (i % 4) * 24, 87 + (i / 4 | 0) * 32, [7, 8, 9, 0, 4, 5, 6, 0, 1, 2, 3][i], 's'))).join('') + H.t(58, 92, '7 ÷ 0', 'b ho'),
    () => H.suelo(136, 180, 'tierra2') + H.carro(116, 138, 1.1) + H.reloj(272, 66, 1.5, 0, 0) + H.t(272, 126, '0 segundos', 's ho') + H.t(108, 34, 'velocidad = distancia ÷ tiempo', 's hm'),
    () => H.suelo(146, 180, 'hoja2') + H.p('M176 146 V56 H318 V146 M176 56 L188 80 H306 L318 56 M188 80 V146 M306 80 V146', 'lib') + H.p('M200 80 V146 M220 80 V146 M240 80 V146 M260 80 V146 M280 80 V146 M188 100 H306 M188 122 H306', 'lib fino') + H.persona(76, 152, 1.1, { tela: 2, mano: [18, -14] }) + H.c(116, 144, 9, 'papel') + H.p('M116 139 L121 143 L119 149 H113 L111 143 Z', 'pelo') + H.t(92, 34, '0 partidos jugados', 's ho'),
    () => H.r(34, 16, 272, 148, 'papel', 6) + H.r(34, 16, 272, 26, 'verde', 6) + lista(2, i => H.l(34 + (i + 1) * 68, 42, 34 + (i + 1) * 68, 164, 'lig fino')).join('') + lista(4, i => H.l(34, 42 + i * 30, 306, 42 + i * 30, 'lig fino')).join('') + tinta(68, 64, '80', 's') + tinta(136, 64, '4', 's') + tinta(238, 64, '20', 's') + tinta(68, 94, '80', 's') + tinta(136, 94, '0', 's') + H.r(171, 73, 134, 28, 'rojo') + tinta(238, 93, '¡DIV/0!', 'b') + tinta(68, 124, '90', 's') + tinta(136, 124, '3', 's') + tinta(238, 124, '30', 's'),
  ]);

  xpNarra('alg-12c', {
    historia: simMira('nr-nm-crucero', 'Un simple **0** dejó quieto a un **barco de guerra** en medio del mar.', {}, [
      ['El USS Yorktown navegaba frente a Virginia, con sus motores manejados por computadores.', { x: 0.6 }],
      ['Alguien de la tripulación escribió un 0 en una casilla de una base de datos.', { pant: 1, n: 'casilla: 0' }],
      ['El programa tomó ese 0 y trató de dividir entre él.', { n: 'dividir entre 0', r: '÷ 0' }],
      ['Se cayó la red del barco. Y con la red, los motores.', { pant: 0, luz: 0, x: 0.7 }],
      ['Quedó a la deriva más de dos horas. ¿Qué tiene de malo dividir entre 0?', { q: 1, l1: '¿por qué?' }],
    ], 'Las reglas de los números tienen **consecuencias**: hoy las vamos a probar.'),
    recuerda: xpLazo('ari-signos-3', simHaz('nr-nm-espejo', 'Multiplicar por −1 es mirarse en el **espejo del 0**. Arrastra **el número** hasta que su reflejo caiga en 4.',
      { hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: '¿Qué número tiene su reflejo en 4?', ops: ['−4', '4', '0'], bien: 0, porque: '(−1) · (−4) = 4: menos por menos da más. Hoy sabrás por qué.' } }, 'Por −1 se cambia de lado: el reflejo de $-4$ es $4$.')),
    ideas: [
      ['Dividir es preguntar al revés', ['rr-viajes'],
        simMira('nr-nm-lancha', 'En el puerto, una lancha pasa **cajas** de un muelle al otro.', {}, [
          ['Hay 24 cajas y caben 6 por viaje. ¿Cuántos viajes son?', {}, '$24 \\div 6 = \\square$'],
          ['Con dos viajes van 12. Todavía quedan.', { n: 2 }, '$6 \\cdot 2 = 12$'],
          ['Con cuatro se acaban: 24 entre 6 es 4.', { n: 4 }, '$6 \\cdot 4 = 24$'],
          ['Dividir es esa pregunta: ¿qué número por 6 da 24?', { t: '6 · ? = 24' }, '$24 \\div 6 = 4 \\iff 6 \\cdot 4 = 24$'],
        ], '$a \\div b$ pregunta: ¿qué número **multiplicado** por $b$ da $a$?'),
        xpLazo('ari-operar-4', simHaz('nr-nm-quince', 'Ahora hay **15 cajas** y caben 3. Suma **viajes** hasta que el muelle quede vacío.',
          { hasta: (c, v) => v.n === 5, sol: { n: 5 }, predice: { q: '¿Qué número por 3 da 15?', ops: ['12', '5', '45'], bien: 1, porque: '3 · 5 = 15. Por eso 15 ÷ 3 = 5.' } }, 'Toda división se comprueba **multiplicando**: $3 \\cdot 5 = 15$.'))],
      ['Y si hay un cero', ['rr-tiene-sentido'],
        simMira('nr-nm-lancha', 'Usemos la misma pregunta con un **0**, primero arriba y después abajo.', { T: 0 }, [
          ['No hay cajas y caben 6. Hacen falta 0 viajes: esa división sí tiene respuesta.', { t: '0 ÷ 6 = 0' }, '$6 \\cdot 0 = 0$'],
          ['Ahora hay 10 cajas, pero en la lancha no cabe ninguna.', { T: 10, k: 0, t: '10 ÷ 0 = ?' }, '$0 \\cdot \\square = 10$'],
          ['Ocho viajes, y las 10 cajas siguen ahí. Ningún número por 0 da 10.', { n: 8 }, '$0 \\cdot 8 = 0 \\ne 10$'],
          ['¿Y 0 entre 0? Servirían todos: 4, 9, el que quieras. Sin una sola respuesta, tampoco vale.', { T: 0, t: '0 ÷ 0 = ?' }, '$0 \\cdot 4 = 0,\\ \\ 0 \\cdot 9 = 0$'],
        ], '**0 arriba** está bien: da 0. **0 abajo** nunca: no hay respuesta.'),
        simHaz('nr-nm-vacia', 'Compruébalo tú: 10 cajas y una lancha donde cabe **0**. Haz **los ocho viajes**.',
          { hasta: (c, v) => v.n === 8, sol: { n: 8 }, predice: { q: '¿Cuántas cajas quedan después de 8 viajes?', ops: ['2', '0', '10'], bien: 2, porque: 'Cada viaje lleva 0. Con ocho, con cien o con mil, quedan las 10.' } }, '$10 \\div 0$ **no existe**. No da 0 ni da infinito: no hay número que sirva.')],
      ['Quitar lo mismo', ['rr-balanza-cancela', 'rr-prueba-cero'],
        simMira('nr-nm-balanza', '¿Por qué cualquier número **por 0** da 0? Se prueba con una balanza.', {}, [
          ['Una bolsa y 5 pesas en cada plato. Está derecha: pesan igual.', {}, '$A + 5 = B + 5$'],
          ['Quita las 5 de los dos lados. Sigue derecha, así que las bolsas son iguales.', { n: 0 }, '$A = B$'],
          ['Ahora el truco: 0 es 0 más 0. Entonces a por 0 es a por 0, dos veces.', { la: 'a·0', lb: 'a·0', lc: 'a·0', d2: 1 }, '$a \\cdot 0 = a \\cdot (0 + 0) = a \\cdot 0 + a \\cdot 0$'],
          ['Quita una bolsa de cada plato. A la izquierda no queda nada, y sigue derecha.', { iz: 0, d1: 0, t: '0 = a · 0' }, '$0 = a \\cdot 0$'],
        ], 'Si quitas **lo mismo** de los dos lados, la igualdad se mantiene.'),
        simHaz('nr-nm-quita', 'Una bolsa y 3 pesas equilibran **8 pesas**. Quita **pesas** hasta que la bolsa quede sola; del otro lado se quitan las mismas.',
          { hasta: (c, v) => v.n === 0, sol: { n: 0 }, predice: { q: '¿Cuántas pesas vale la bolsa?', ops: ['8', '5', '11'], bien: 1, porque: 'Se quitan 3 de cada lado: 8 − 3 = 5.' } }, '$x + 3 = 8$ se vuelve $x = 5$: un **sumando** igual se cancela siempre.')],
      ['Menos por menos', ['rr-prueba-menos', 'rr-esquina-doble'],
        simMira('nr-nm-prueba-menos', 'Nadie lo decidió: las otras reglas **obligan**.', {}, [
          ['Empieza con 1 y su opuesto: adelante y atrás. Suman 0.', {}, '$1 + (-1) = 0$'],
          ['Multiplica todo por −1. Da 0, porque cualquier número por 0 es 0.', { t: '(−1) · 0 = 0' }, '$(-1) \\cdot [1 + (-1)] = 0$'],
          ['Reparte el −1. La primera parte es −1. Falta la segunda.', { p1: -1, p2: -1, l1: '(−1) · 1', l2: '¿?', t: '' }, '$(-1) + (-1)(-1) = 0$'],
          ['¿Qué lleva de −1 a 0? Solo un paso adelante: 1.', { p2: 0, l2: '1' }, '$(-1)(-1) = 1$'],
          ['Ojo con el paréntesis: con él, el menos también se multiplica por sí mismo.', { t: '(−3)² = 9,  −3² = −9' }, '$(-3)^2 = 9,\\ \\ -3^2 = -9$'],
        ], 'Menos por menos da **más** porque, si no, la distributiva fallaría.'),
        simHaz('nr-nm-esquina', 'También se ve en un cuadro de 10 × 10. Arrastra **la esquina** hasta que el verde sea de **6 × 6**.',
          { hasta: (c, v) => v.d === 4, sol: { d: 4 }, predice: { q: 'Al quitar las dos tiras, ¿cuántas veces se quita la esquina?', ops: ['Una', 'Ninguna', 'Dos'], bien: 2, porque: '100 − 40 − 40 deja 20. Se devuelve la esquina, 16: son 36.' } }, '$(10 - 4)(10 - 4) = 100 - 40 - 40 + 16$. Ese $+16$ es $(-4)(-4)$.')],
    ],
    aparece: simMira('nr-nm-v12c', 'El 0 de abajo se asoma en muchos lugares, y siempre pide **parar**.', {}, [
      ['La calculadora no se dañó. «Error» es su forma de decir: eso no tiene respuesta.', {}, '$7 \\div 0$'],
      ['Si no ha pasado tiempo, no se puede hablar de velocidad media.', { s: 1 }],
      ['Goles por partido: quien no ha jugado no tiene promedio 0. No tiene promedio.', { s: 2 }, '$0 \\div 0$'],
      ['En una hoja de cálculo, una casilla vacía abajo basta para ver este aviso.', { s: 3 }, '$80 \\div 0$'],
    ], 'Antes de dividir, mira **abajo**.'),
    error: xpLazo('ari-operar-3', simHaz('nr-nm-alto', 'Error común: de **0 · 4 = 0 · 9** sacar que 4 = 9. Baja **el techo** hasta que las dos paredes tengan la misma área.',
      { hasta: (c, v) => v.h === 0, sol: { h: 0 }, predice: { q: '¿Con qué alto son iguales las áreas?', ops: ['Con 1', 'Con 0', 'Con 4'], bien: 1, porque: 'Con alto 0 las dos áreas son 0, y los anchos siguen siendo distintos.' } }, 'Un factor se cancela solo si **no es 0**: cancelar es dividir entre él.')),
    errorJuegos: ['rr-cancela-mal'],
    problema: xpLazo('ari-operar-5', simHaz('nr-nm-tablero', 'Un programa calcula **60 ÷ (2x − 12)**. Busca **el valor de x** que debe rechazar.',
      { hasta: (c, v) => v.x === 6, sol: { x: 6 }, predice: { q: '¿Qué x deja un 0 abajo?', ops: ['12', '0', '6'], bien: 2, porque: '2 · 6 = 12 y 12 − 12 = 0. Con x = 0, abajo queda −12: sí se puede.' } }, 'Se busca cuándo lo de **abajo** vale 0: $2x = 12$, así que $x = 6$ está prohibido.')),
    final: simMira('nr-nm-crucero', 'Volvamos al **Yorktown**, que seguía quieto en el mar.', { luz: 0, x: 0.7 }, [
      ['Le pidieron al programa una respuesta que no existe.', { pant: 1, n: '¿qué número por 0', r: 'da eso?' }],
      ['Nadie le había enseñado a decir: «espera, abajo hay un 0».', { n: 'si abajo hay 0:', r: 'parar' }],
      ['Basta una línea. Hoy, quien programa revisa el divisor antes de dividir.', { q: 1, l1: 'revisar antes de dividir' }],
      ['Según la Armada, a las dos horas y 45 minutos el Yorktown volvió a andar.', { pant: 0, luz: 1, x: 1, q: 0 }],
    ], 'Saber **por qué** una cuenta no se puede hacer también es saber matemáticas.'),
    cierre: 'Dividir pregunta al revés, por 0 siempre da 0, entre 0 nunca se puede, y un factor se cancela solo si no es 0.',
  });


  // ================================================================================== alg-12d · Los signos del libro de Harriot
  M['nr-nm-harriot'] = {
    ...quieta, alto: 184, v: { dib: 0, pila: 0, lib: 0, s: 0, q: 0, l1: '' },
    dib: v => H.noche(184) + H.f(1 - v.lib, H.c(286, 40, 22, 'luna') + H.c(279, 34, 4, 'velo') + H.c(293, 46, 5, 'velo') + H.c(288, 28, 3, 'velo') + H.suelo(150, 184, 'tierra2') + H.p('M118 150 L136 104 L154 150 M136 104 V150', 'lig') + H.g(136, 100, 1, H.r(-34, -6, 72, 12, 'oro', 3) + H.r(34, -8, 16, 16, 'barro2', 3) + H.r(-42, -4, 10, 8, 'gris', 2), -28, 'tubo') + H.persona(88, 152, 1.05, { tela: 3, pelo: 'barba', mano: [18, -36] }) + H.mesa(236, 152, 0.9)
        + H.f(v.dib, H.g(214, 104, 1, H.r(-15, -19, 30, 36, 'papel', 2) + H.c(0, -2, 10, 'luna') + H.c(-3, -5, 2.4, 'velo') + H.c(4, 1, 3, 'velo'), 8, 'luna'), 'dibujo') + lista(6, i => H.f(c01(v.pila * 6 - i), H.r(238 + (i % 2) * 3, 111 - i * 5, 40, 4, i % 2 ? 'papel' : 'gris', 1), `hoja${i}`)).join('') + H.t(72, 28, 'Inglaterra, 1609', 's ho'), 'noche')
      + H.f(v.lib, H.p('M170 34 Q118 18 46 30 V150 Q118 138 170 154 Q222 138 294 150 V30 Q222 18 170 34 Z', 'barro2') + H.p('M170 38 Q120 24 54 35 V143 Q120 131 170 147 Z', 'papel') + H.p('M170 38 Q220 24 286 35 V143 Q220 131 170 147 Z', 'papel') + H.l(170, 38, 170, 147, 'lig') + H.f(1 - v.s, H.p('M70 58 H150 M70 74 H146 M70 90 H150 M70 106 H140 M190 58 H270 M190 74 H266 M190 90 H270 M190 106 H258', 'lig fino'), 'renglones')
        + H.f(v.s, H.p('M134 62 L88 88 L134 114', 'lin grueso') + H.p('M206 62 L252 88 L206 114', 'lin grueso') + tinta(111, 138, 'menor', 's') + tinta(229, 138, 'mayor', 's'), 'signos'), 'libro')
      + H.f(v.q, H.t(170, 178, v.l1, 'b ho'), 'duda'),
  };
  // Dos números en la recta, corridos s y multiplicados por k.
  const PAX = q => 170 + q * 12;
  const par = v => { const a = v.a * v.k + v.s, b = v.b * v.k + v.s, A = R(a), B = R(b); return H.noche(168) + eje(PAX(-12), PAX(12), -12, 12, 104, 3, 26) + H.f(1, H.r(Math.min(PAX(a), PAX(b)), 100, Math.abs(b - a) * 12, 8, 'velo2', 4), 'hueco') + H.l(170, 88, 170, 120, 'lio') + H.f(1, H.c(PAX(a), 104, 9, 'azul'), 'pa') + H.f(1, H.c(PAX(b), 104, 9, 'lima'), 'pb')
    + H.t(116, 50, sg(A), 'B ha') + H.t(170, 50, A < B ? '<' : A > B ? '>' : '=', 'B ho') + H.t(224, 50, sg(B), 'B hl') + H.t(170, 80, v.t || '', 's hm'); };
  M['nr-nm-par'] = { ...quieta, alto: 168, v: { a: 2, b: 5, k: 1, s: 0, t: '' }, dib: par };
  M['nr-nm-pork'] = {
    alto: 168, v: { k: 1 },
    mandos: { k: { et: 'Por cuánto se multiplica', min: -3, max: 3, paso: 1, cara: 'h', en: v => [PAX(4 * v.k), 104], de: x => (x - 170) / 48 } },
    calc: v => ({ a: v.k, b: 4 * v.k }), dib: v => par({ a: 1, b: 4, k: v.k, s: 0, t: `por ${sg(R(v.k))}` }),
    lee: v => `$${v.k} ${v.k > 0 ? '<' : v.k < 0 ? '>' : '='} ${4 * v.k}$`, dice: v => (v.k > 0 ? 'Por un positivo, el 4 sigue siendo el mayor.' : v.k < 0 ? 'Pasaron al otro lado del 0: el orden se volteó.' : 'Por 0, los dos caen en el mismo punto.'),
  };
  // El mar: el pez en −5 y el buzo donde lo lleves.
  M['nr-nm-buzo'] = {
    alto: 184, v: { x: -2 },
    mandos: { x: { et: 'Dónde está el buzo', min: -9, max: 0, paso: 1, cara: 'v', en: v => [206, 28 - v.x * 16], de: (x, y) => (28 - y) / 16 } },
    calc: v => ({ d: v.x + 5 }),
    dib: v => H.noche(184) + H.r(0, 28, 340, 156, 'agua2', 0) + H.p('M0 28 Q42 22 85 28 T170 28 T255 28 T340 28 V36 H0 Z', 'agua') + H.barco(272, 31, 0.36) + H.l(50, 28, 50, 172, 'lib') + lista(10, i => H.l(44, 28 + i * 16, 56, 28 + i * 16, 'lib fino') + H.t(36, 33 + i * 16, sg(-i), 's', 'end')).join('')
      + H.g(112, 108, 1, H.e(0, 0, 18, 9, 'fuego') + H.p('M-14 0 L-28 -9 V9 Z', 'fuego') + H.c(10, -2, 2, 'ojo'), 0, 'pez') + H.l(50, 108, 82, 108, 'lib fino pun') + H.g(170, 28 - v.x * 16, 1, H.r(-14, -6, 24, 11, 'tela2', 5) + H.r(-12, -12, 16, 6, 'oro', 3) + H.c(14, -1, 7, 'piel1') + H.r(13, -5, 8, 6, 'vidrio', 2) + H.p('M-14 0 L-28 -7 M-14 2 L-28 8', 'lig grueso'), 0, 'buzo') + H.t(300, 176, 'metros', 's hm'),
    lee: v => `$${v.x} ${v.x < -5 ? '<' : v.x > -5 ? '>' : '='} -5$`, dice: v => (v.x < -5 ? `El buzo está más abajo que el pez: ${sg(v.x)} es menor que −5.` : v.x > -5 ? `El buzo está más arriba que el pez: ${sg(v.x)} es mayor que −5.` : 'El buzo y el pez están a la misma altura.'),
  };
  // Una recta que muestra qué números cumplen; p: el que se prueba.
  const DEX = q => 170 + (q + 2) * 24;
  M['nr-nm-despeja'] = {
    ...quieta, alto: 168, v: { z: 0, p: 2, vp: 0, t: '−3x + 2 > 14', r: '' },
    dib: v => H.noche(168) + H.t(170, 38, v.t, 'B ho') + eje(DEX(-8), DEX(4), -8, 4, 112, 1, 26) + H.f(v.z, H.r(16, 107, DEX(-4) - 16, 10, 'lima', 4) + H.c(DEX(-4), 112, 9, 'lima') + H.c(DEX(-4), 112, 5, 'cielo'), 'zona') + H.f(v.vp, H.p(`M${R(DEX(v.p))} 100 l-8 -13 h16 Z`, 'oro') + H.t(DEX(v.p), 80, v.r, 'b ho'), 'prueba'),
  };
  // Se prueba un número en a·x + b (op) c.
  const prueba = (a, b, op, c, cen, txt) => { const VX = q => 170 + (q - cen) * 24, val = x => a * x + b, ok = x => (op === '>' ? val(x) > c : val(x) <= c); return {
    alto: 172, v: { x: 0 },
    mandos: { x: { et: 'El número que pruebas', min: cen - 6, max: cen + 6, paso: 1, cara: 'h', en: v => [VX(v.x), 128], de: x => (x - 170) / 24 + cen } },
    calc: v => ({ y: val(v.x), ok: ok(v.x) }),
    dib: v => { const x = R(v.x), si = ok(x); return H.noche(172) + H.t(118, 38, txt, 'b') + H.t(118, 76, `${sg(val(x))} ${op === '>' ? '>' : '≤'} ${sg(c)}`, `B ${si ? 'hl' : 'hr'}`) + H.f(1, H.c(272, 50, 24, si ? 'verde' : 'rojo') + H.p(si ? 'M261 50 L269 59 L284 41' : 'M263 41 L281 59 M281 41 L263 59', 'lib grueso'), si ? 'si' : 'no') + H.t(272, 94, si ? 'cumple' : 'no cumple', `s ${si ? 'hl' : 'hr'}`) + eje(VX(cen - 6), VX(cen + 6), cen - 6, cen + 6, 128, 1, 28); },
    lee: v => `$${a} \\cdot ${v.x < 0 ? `(${v.x})` : v.x}${b ? ` + ${b}` : ''} = ${val(v.x)}$`, dice: v => `Con x = ${sg(v.x)} da ${sg(val(v.x))}: ${ok(v.x) ? 'sí cumple' : 'no cumple'}.`,
  }; };
  M['nr-nm-cumple5'] = prueba(-5, 4, '≤', -6, 1, '−5x + 4 ≤ −6'); M['nr-nm-cumple2'] = prueba(-2, 0, '>', 6, -2, '−2x > 6');
  // Un tramo de la recta con sus bordes; ia, ib: 1 si sigue sin fin por ese lado.
  const TRX = q => 26 + q * 12;
  M['nr-nm-tramo'] = {
    ...quieta, alto: 168, v: { a: 9, b: 17, on: 0, ia: 0, ib: 0, casa: 1, t: '' },
    dib(v) { const x0 = TRX(v.a) * (1 - v.ia) + 10 * v.ia, x1 = TRX(v.b) * (1 - v.ib) + 330 * v.ib; return H.noche(168) + H.f(v.casa, H.columna(118, 82, 0.42) + H.columna(150, 82, 0.42) + H.columna(182, 82, 0.42) + H.columna(214, 82, 0.42) + H.p('M104 44 L166 22 L228 44 Z', 'piedra') + H.r(104, 82, 124, 6, 'piedra2'), 'museo') + H.f(1, H.r(x0, 111, x1 - x0, 10, 'lima', 3), 'zona') + eje(TRX(0), TRX(24), 0, 24, 116, 3, 28)
      + H.f(1 - v.ia, H.c(TRX(v.a), 116, 9, 'lima'), 'ea') + H.f(1 - v.ib, H.c(TRX(v.b), 116, 9, 'lima') + H.f(v.on, H.c(TRX(v.b), 116, 5, 'cielo'), 'vacia'), 'eb') + H.f(v.ib, H.p('M320 104 L334 116 L320 128 Z', 'lima'), 'fb') + H.f(v.ia, H.p('M20 104 L6 116 L20 128 Z', 'lima'), 'fa') + H.t(170, 62, v.casa > 0.5 ? '' : v.t, 'B ho'); },
  };
  // El tren de los niños: suben de 4 años a menos de 9.
  const EDX = q => 38 + (q - 1) * 24;
  M['nr-nm-tren'] = {
    alto: 184, v: { x: 5 },
    mandos: { x: { et: 'Edad', min: 1, max: 12, paso: 1, cara: 'h', en: v => [EDX(v.x), 146], de: x => (x - 38) / 24 + 1 } },
    calc: v => ({ ok: v.x >= 4 && v.x < 9 }),
    dib: v => H.noche(184) + H.r(EDX(4), 141, EDX(9) - EDX(4), 10, 'lima', 3) + eje(EDX(1), EDX(12), 1, 12, 146, 1, 28) + H.c(EDX(4), 146, 7, 'lima') + H.c(EDX(9), 146, 7, 'lima') + H.c(EDX(9), 146, 4, 'cielo') + H.g(R(EDX(v.x) * 10) / 10, 130, 0.4 + v.x * 0.03, H.persona(0, 0, 1, { tela: 2, mano: [14, -18] }), 0, 'nino')
      + H.r(214, 14, 112, 30, 'papel', 5) + tinta(270, 34, '[4, 9) años', 'b') + H.g(20, 20, 1, H.r(0, 0, 40, 18, 'rojo2', 4) + H.r(46, 4, 26, 14, 'azul', 3) + H.r(78, 4, 26, 14, 'oro', 3) + H.r(4, -8, 10, 9, 'gris') + lista(6, i => H.c(9 + i * 18, 21, 5, 'gris2')).join(''), 0, 'tren') + H.t(170, 62, R(v.x) >= 4 && R(v.x) < 9 ? 'puede subir' : 'no puede subir', `b ${R(v.x) >= 4 && R(v.x) < 9 ? 'hl' : 'hr'}`),
    lee: v => `$${v.x} ${v.x >= 4 && v.x < 9 ? '\\in' : '\\notin'} [4, 9)$`, dice: (v, c) => (c.ok ? `Con ${v.x} años puede subir.` : v.x === 9 ? 'Con 9 ya no: el 9 lleva paréntesis.' : `Con ${v.x} ${v.x === 1 ? 'año' : 'años'} queda fuera del tramo.`),
  };
  // Un tramo como «estar cerca del centro»; recta de 0 a 30.
  const CEX = q => 26 + q * 9.6;
  M['nr-nm-cerca'] = {
    ...quieta, alto: 168, v: { a: 9, b: 14, c: 14, cen: 0, t: '' },
    dib: v => H.noche(168) + H.f(1, H.r(CEX(v.a), 107, CEX(v.b) - CEX(v.a), 10, 'lima', 3), 'zona') + eje(CEX(0), CEX(30), 0, 30, 112, 5, 28) + H.f(1, H.c(CEX(v.a), 112, 8, 'lima'), 'a') + H.f(1, H.c(CEX(v.b), 112, 8, 'lima'), 'b') + H.f(v.cen, H.c(CEX(v.c), 112, 8, 'oro') + H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((v.a + v.c) / 2))} 66 ${R(CEX(v.a))} 98 M${R(CEX(v.c))} 98 Q${R(CEX((v.b + v.c) / 2))} 66 ${R(CEX(v.b))} 98`, 'lio'), 'compas') + H.t(170, 40, v.t, 'B ho') + H.t(CEX(v.a), 164, R(v.a), 's hl') + H.t(CEX(v.b), 164, R(v.b), 's hl'),
  };
  M['nr-nm-centro'] = {
    alto: 172, v: { c: 10 },
    mandos: { c: { et: 'Dónde está el centro', min: 7, max: 23, paso: 1, cara: 'h', en: v => [CEX(v.c), 116], de: x => (x - 26) / 9.6 } },
    calc: v => ({ i: v.c - 6, d: 24 - v.c }),
    dib: v => H.noche(172) + H.r(CEX(6), 111, CEX(24) - CEX(6), 10, 'lima', 3) + eje(CEX(0), CEX(30), 0, 30, 116, 3, 28) + H.c(CEX(6), 116, 8, 'lima') + H.c(CEX(24), 116, 8, 'lima') + H.f(1, H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((6 + v.c) / 2))} 50 ${R(CEX(6))} 104`, 'lia'), 'ai') + H.f(1, H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((24 + v.c) / 2))} 50 ${R(CEX(24))} 104`, 'lio'), 'ad') + H.t(92, 40, `a la izquierda ${R(v.c) - 6}`, 'b ha') + H.t(250, 40, `a la derecha ${24 - R(v.c)}`, 'b ho'),
    lee: (v, c) => `$${v.c} - 6 = ${c.i},\\ \\ 24 - ${v.c} = ${c.d}$`, dice: (v, c) => (c.i === c.d ? 'Los dos bordes quedan a la misma distancia: es el centro.' : `Un borde está a ${c.i} y el otro a ${c.d}: todavía no es el centro.`),
  };
  // Un tornillo que debe medir 60 mm, con 3 de tolerancia.
  M['nr-nm-pieza'] = {
    alto: 172, v: { x: 60 },
    mandos: { x: { et: 'Largo del tornillo', min: 53, max: 66, paso: 1, cara: 'h', en: v => [40 + v.x * 4, 78], de: x => (x - 40) / 4 } },
    calc: v => ({ d: Math.abs(v.x - 60) }),
    dib: v => { const X = 40 + v.x * 4, ok = Math.abs(R(v.x) - 60) <= 3; return H.noche(172) + H.r(268, 40, 24, 76, 'verde', 3) + H.r(279, 34, 2, 88, 'papel') + H.r(40, 58, 22, 40, 'gris', 4) + H.f(1, H.r(60, 67, X - 60, 22, 'piedra', 3) + H.p(lista(Math.max(1, Math.floor((X - 84) / 9)), i => `M${80 + i * 9} 67 l5 22`).join(' '), 'lig fino'), 'tornillo') + H.t(150, 34, `${R(v.x)} mm`, `B ${ok ? 'hl' : 'hr'}`) + H.t(280, 142, '60 ± 3', 'b ho') + H.t(150, 142, ok ? 'se acepta' : 'se devuelve', `b ${ok ? 'hl' : 'hr'}`); },
    lee: (v, c) => `$|${v.x} - 60| = ${c.d}$`, dice: (v, c) => (c.d > 3 ? `Se aleja ${c.d} mm de 60: no se acepta.` : c.d ? `Se aleja ${c.d} mm de 60: se acepta.` : 'Mide justo 60 mm.'),
  };
  // Un camión de 6 t con cajas de 3 t; el puente aguanta 20 t.
  M['nr-nm-puente20'] = {
    alto: 184, v: { x: 1 },
    mandos: { x: { et: 'Cajas en el camión', min: 0, max: 6, paso: 1, cara: 'v', en: v => [146, 112 - v.x * 15], de: (x, y) => (112 - y) / 15 } },
    calc: v => ({ p: 6 + 3 * v.x }),
    dib: v => { const p = 6 + 3 * R(v.x), mal = p > 20; return H.noche(184) + H.p(`M0 140 Q170 ${mal ? 166 : 140} 340 140 V152 Q170 ${mal ? 178 : 152} 0 152 Z`, mal ? 'rojo2' : 'piedra') + H.r(20, 152, 16, 32, 'piedra2') + H.r(304, 152, 16, 32, 'piedra2') + H.f(1, H.r(92, 112, 92, 10, 'gris', 2) + H.p('M188 122 V88 H210 L222 106 V122 Z', 'azul') + H.p('M194 94 H207 L214 106 H194 Z', 'vidrio') + [108, 128, 206].map(x => H.c(x, 128, 10, 'pelo') + H.c(x, 128, 4, 'gris')).join(''), 'camion') + lista(6, i => H.f(c01(v.x - i), H.r(108, 97 - i * 15, 38, 14, 'oro', 2) + H.l(127, 97 - i * 15, 127, 111 - i * 15, 'lig fino'), `cj${i}`)).join('') + H.r(238, 18, 90, 48, 'papel', 6) + tinta(283, 38, 'máximo', 's') + tinta(283, 58, '20 t', 'b') + H.t(52, 40, `${p} t`, `B ${mal ? 'hr' : 'hl'}`) + H.t(52, 62, mal ? 'no pasa' : 'pasa', `s ${mal ? 'hr' : 'hl'}`); },
    lee: (v, c) => `$3 \\cdot ${R(v.x)} + 6 = ${c.p}$`, dice: (v, c) => (c.p > 20 ? `Pesa ${c.p} toneladas: el puente no aguanta.` : `Pesa ${c.p} toneladas: puede pasar.`),
  };
  M['nr-nm-v12d'] = hisVueltas([
    () => H.suelo(144, 180, 'tierra2') + H.r(82, 84, 7, 62, 'gris') + H.c(85, 56, 36, 'rojo') + H.c(85, 56, 27, 'papel') + tinta(85, 65, '80', 'B') + H.carro(178, 146, 0.98),
    () => H.r(112, 10, 104, 162, 'papel', 8) + H.r(120, 18, 88, 138, 'vidrio', 5) + H.p('M120 64 H208 M120 108 H208', 'lig') + lista(4, i => H.r(128 + i * 20, 38, 12, 24, 'azul', 3) + H.r(130 + i * 20, 33, 8, 6, 'gris')).join('') + lista(4, i => H.r(128 + i * 20, 84, 12, 22, 'verde', 3) + H.r(130 + i * 20, 79, 8, 6, 'gris')).join('') + H.t(276, 78, '2 a 8 °C', 'b ho') + H.t(56, 78, 'vacunas', 'hm'),
    () => H.r(40, 30, 260, 128, 'agua2', 8) + H.p('M40 142 Q110 130 170 142 T300 142 V158 H40 Z', 'barro') + H.p('M80 142 Q70 112 84 92 M92 142 Q100 116 90 100 M262 142 Q252 110 266 86', 'liv') + H.g(170, 84, 1, H.e(0, 0, 24, 13, 'oro') + H.p('M-18 0 L-38 -14 V14 Z', 'oro') + H.p('M-4 -12 V12 M8 -11 V11', 'lib') + H.c(15, -3, 2.4, 'ojo'), 0, 'pececito') + H.t(170, 22, 'de 24 a 28 °C', 'b ho'),
    () => H.r(48, 14, 244, 134, 'gris2', 10) + H.r(58, 24, 224, 114, 'negro', 5) + H.t(76, 56, 'si (vidas < 1):', 'b ha', 'start') + H.t(100, 86, 'fin del juego', 'b hl', 'start') + H.t(76, 118, 'si no: sigue', 'b ho', 'start') + H.r(130, 152, 80, 9, 'gris', 3),
  ]);

  xpNarra('alg-12d', {
    historia: simMira('nr-nm-harriot', 'Hay dos signos que escribes desde pequeño. Esta es la historia del **libro** donde se vieron por primera vez.', {}, [
      ['En 1609, Thomas Harriot apuntó un telescopio a la Luna y la dibujó. No lo publicó.', { dib: 1 }],
      ['Así era siempre: escribía muchísimo y guardaba todo. Murió en 1621.', { pila: 1 }],
      ['Diez años después, sus amigos imprimieron un libro con sus papeles.', { lib: 1 }],
      ['Allí salieron dos signos nuevos: uno que se abre y otro que se cierra.', { s: 1 }],
      ['Parecen fáciles. Pero a veces hay que voltearlos. ¿Cuándo?', { q: 1, l1: '¿cuándo se voltean?' }],
    ], 'El signo siempre se **abre** hacia el número mayor.'),
    recuerda: xpLazo('ari-signos-1', simHaz('nr-nm-buzo', 'El pez está en −5. Baja **al buzo** hasta que quede **3 metros por debajo** del pez.',
      { hasta: (c, v) => v.x === -8, sol: { x: -8 }, predice: { q: '¿Cuál es menor?', ops: ['−5', '−8', 'Son iguales'], bien: 1, porque: 'Menor es más abajo, o más a la izquierda: −8 < −5.' } }, '$a < b$ quiere decir que $b - a$ es **positivo**: $-5 - (-8) = 3$.')),
    ideas: [
      ['Lo mismo a los dos lados', ['rr-signo-tras', 'rr-balanza-voltea'],
        simMira('nr-nm-par', '2 es menor que 5. ¿Qué pasa si a los dos les haces **lo mismo**?', {}, [
          ['Súmales 4. Se corren juntos, y el orden sigue.', { s: 4, t: 'sumar 4' }, '$2 + 4 < 5 + 4$'],
          ['Multiplica por 2. Se separan, pero el orden sigue.', { s: 0, k: 2, t: 'por 2' }, '$4 < 10$'],
          ['Ahora por −2. Pasan al otro lado del 0, y el que iba adelante queda atrás.', { k: -2, t: 'por −2' }, '$-4 > -10$'],
          ['Ahí es cuando se voltea: al multiplicar o dividir por un negativo.', { k: -1, t: 'por −1' }, '$-2 > -5$'],
          ['Si también vale que sean iguales, se añade una raya: menor o igual.', { a: 5, k: 1, t: 'iguales' }, '$5 \\le 5$'],
        ], 'Solo multiplicar o dividir por un **negativo** voltea el signo. Sumar y restar, nunca.'),
        xpLazo('ari-signos-3', simHaz('nr-nm-pork', 'Aquí están 1 y 4. Arrastra **el punto del 4** hasta −12: los dos se multiplican por lo mismo.',
          { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: 'Por −3 quedan −3 y −12. ¿Cuál es mayor?', ops: ['−12', 'Iguales', '−3'], bien: 2, porque: '−3 está más a la derecha. Antes 1 < 4; ahora −3 > −12.' } }, 'Los puntos se reflejan en el 0, como en un **espejo**: por eso cambian de orden.'))],
      ['Buscar los que cumplen', ['rr-cumplen'],
        simMira('nr-nm-despeja', '¿Qué números cumplen **−3x + 2 > 14**? No es uno: son muchos.', {}, [
          ['Quita 2 de los dos lados. El signo no cambia.', { t: '−3x > 12' }, '$-3x > 12$'],
          ['Divide entre −3, que es negativo. El signo se voltea.', { t: 'x < −4', z: 1 }, '$x < -4$'],
          ['Prueba uno del tramo: con −5 da 17, y 17 es mayor que 14. Sirve.', { p: -5, vp: 1, r: '17' }, '$-3 \\cdot (-5) + 2 = 17$'],
          ['Prueba el borde: con −4 da 14 justo. No es mayor que 14: no cuenta.', { p: -4, r: '14' }, '$-3 \\cdot (-4) + 2 = 14$'],
        ], 'Despeja, voltea si divides por un negativo, y **prueba** el borde.'),
        simHaz('nr-nm-cumple5', 'Ahora **−5x + 4 ≤ −6**. Mueve **x** hasta el primer entero que cumple.',
          { hasta: (c, v) => v.x === 2, sol: { x: 2 }, predice: { q: 'Al despejar queda…', ops: ['x ≤ 2', 'x ≥ 2', 'x ≥ −2'], bien: 1, porque: '−5x ≤ −10. Al dividir entre −5 se voltea: x ≥ 2.' } }, 'Con $x = 2$ da $-6$, y $-6 \\le -6$ es cierto: aquí el **borde** sí cuenta.')],
      ['Tramos con sus bordes', ['rr-tramo-carretera', 'rr-intervalo-lee'],
        simMira('nr-nm-tramo', 'Un tramo de la recta se llama **intervalo**. Mira las horas de un museo.', {}, [
          ['Abre a las 9 en punto. A las 17 ya está cerrado.', { on: 1 }, '$9 \\le x < 17$'],
          ['El 9 cuenta: bolita rellena, corchete. El 17 no: bolita vacía, paréntesis.', { casa: 0, t: '[9, 17)' }, '$[9, 17)$'],
          ['Del 5 en adelante no hay final. Se escribe con el signo de infinito.', { a: 5, ib: 1, t: '[5, ∞)' }, '$x \\ge 5 \\iff [5, \\infty)$'],
          ['Del 8 hacia atrás, contando el 8. El infinito siempre va con paréntesis.', { b: 8, ib: 0, ia: 1, on: 0, t: '(−∞, 8]' }, '$x \\le 8 \\iff (-\\infty, 8]$'],
        ], '**Corchete**: el borde cuenta. **Paréntesis**: no cuenta.'),
        xpLazo('alg-0a', simHaz('nr-nm-tren', 'Al tren suben los de **[4, 9)** años. Mueve **la edad** hasta la mayor edad entera que puede subir.',
          { hasta: (c, v) => v.x === 8, sol: { x: 8 }, predice: { q: '¿Puede subir quien ya cumplió 9?', ops: ['Sí', 'No', 'Solo con 9 justos'], bien: 1, porque: 'El 9 lleva paréntesis: no pertenece. El 4 sí, porque lleva corchete.' } }, 'Un intervalo es un **conjunto**: $8 \\in [4, 9)$ y $9 \\notin [4, 9)$.'))],
      ['Cerca de un número', ['rr-calibrador', 'rr-centro-radio'],
        simMira('nr-nm-cerca', 'El valor absoluto de una resta es una **distancia**.', {}, [
          ['De 9 a 14 hay 5, se mire desde donde se mire.', { t: '|14 − 9| = 5' }, '$|14 - 9| = |9 - 14| = 5$'],
          ['Estar a 4 o menos del 14 es estar entre 10 y 18.', { a: 10, b: 18, cen: 1, t: '|x − 14| ≤ 4' }, '$|x - 14| \\le 4 \\iff 10 \\le x \\le 18$'],
          ['Al revés también: el centro de 10 y 18 es la mitad de su suma.', { t: '(10 + 18) ÷ 2 = 14' }, '$\\tfrac{10 + 18}{2} = 14$'],
          ['Así se fabrica. Una pieza de 20, con 2 de error, puede medir de 18 a 22.', { a: 18, b: 22, c: 20, t: '|x − 20| ≤ 2' }, '$|x - 20| \\le 2$'],
        ], '$|x - c| \\le t$ dice: estar **a lo sumo** a $t$ del centro $c$.'),
        simHaz('nr-nm-pieza', 'Este tornillo debe cumplir **|x − 60| ≤ 3**. Acorta **la punta** hasta la menor medida que se acepta.',
          { hasta: (c, v) => v.x === 57, sol: { x: 57 }, predice: { q: '¿Cuál es la menor que se acepta?', ops: ['63', '57', '3'], bien: 1, porque: '60 − 3 = 57. Hacia el otro lado, la mayor es 63.' } }, 'El error cuenta para los **dos lados**: de $57$ a $63$.'),
        simHaz('nr-nm-centro', 'Este tramo va de **6 a 24**. Mueve **el centro** hasta que quede a la misma distancia de los dos bordes.',
          { hasta: (c, v) => v.c === 15, sol: { c: 15 }, predice: { q: '¿Cuál es el centro?', ops: ['18', '30', '15'], bien: 2, porque: '(6 + 24) ÷ 2 = 15. El 18 es el largo de todo el tramo.' } }, 'De 6 a 24 se escribe $|x - 15| \\le 9$: el 9 es la **mitad** del largo.')],
    ],
    aparece: simMira('nr-nm-v12d', 'Las desigualdades ponen **límites** en todas partes.', {}, [
      ['La señal de velocidad no pide ir a 80. Pide no pasar de 80.', {}, '$v \\le 80$'],
      ['Muchas vacunas se guardan de 2 a 8 grados: a lo sumo a 3 del 5.', { s: 1 }, '$|x - 5| \\le 3$'],
      ['En un acuario tropical, el agua se cuida entre 24 y 28 grados.', { s: 2 }, '$|x - 26| \\le 2$'],
      ['Y un videojuego compara a cada instante: si te queda menos de una vida, terminó.', { s: 3 }, '$x < 1$'],
    ], 'Un límite deja pasar **un tramo** entero de números, no uno solo.'),
    error: simHaz('nr-nm-cumple2', 'Error común: de **−2x > 6** sacar x > −3. El 0 es mayor que −3, y mira: no cumple. Mueve **x** hasta el primero que sí.',
      { hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: 'Bien despejado, ¿cómo queda?', ops: ['x < −3', 'x > −3', 'x < 3'], bien: 0, porque: 'Se divide entre −2 y se voltea. Con −4 da 8, y 8 > 6.' } }, 'Si dudas del signo, **prueba un número**: es la forma más rápida de saber.'),
    errorJuegos: [],
    problema: xpLazo('ari-operar-5', simHaz('nr-nm-puente20', 'El camión vacío pesa 6 toneladas y cada caja, 3. El puente aguanta **20**. Carga **todas las cajas** que pueda llevar.',
      { hasta: (c, v) => v.x === 4, sol: { x: 4 }, predice: { q: '¿Cuántas cajas como máximo?', ops: ['5', '4', '6'], bien: 1, porque: '3 · 4 + 6 = 18 pasa. Con 5 son 21, y se pasa.' } }, '$3x + 6 \\le 20$ da $3x \\le 14$. El mayor **entero** que cumple es $4$.')),
    final: simMira('nr-nm-harriot', 'Volvamos al **libro** de 1631. Falta contar una sorpresa.', { lib: 1, s: 1 }, [
      ['En los papeles de Harriot, esos signos se veían distintos.', { s: 0, q: 1, l1: 'no estaban así' }],
      ['Es probable que la forma que usas la escogiera quien preparó el libro.', { s: 1, l1: '¿quién los dibujó?' }],
      ['Sea de quien sea, la idea es buena: el lado abierto mira al mayor.', { l1: '2 < 5' }],
      ['Y ya sabes cuándo se voltea: al multiplicar o dividir los dos lados por un negativo.', { l1: '−2 > −5' }],
    ], 'Un buen signo **se explica solo** con mirarlo.'),
    cierre: 'Por un negativo, el orden se voltea. Los tramos se escriben con corchetes o paréntesis, y |x − c| ≤ t es estar cerca de c.',
  });
}
