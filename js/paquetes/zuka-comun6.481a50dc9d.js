// Generado por tools/empaquetar.js: no editar a mano.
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
          { v: { b: 3 }, hasta: c => c.r < 1, sol: { b: 12 }, predice: { q: '¿Cuál es el primero que sirve?', ops: ['Restar 13', 'Restar 12', 'Restar 11'], bien: 1, porque: '12 − 12 = 0 ya no es natural. De ahí en adelante, todos son contraejemplos.' } }, 'Restar un número **igual o mayor** se sale de ℕ.')],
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
;
//#archivo js/explora-ari-razones.js
// Aritmética · mundo «Razones, proporciones y porcentajes» contado con historias (spec 2026-12-27-aritmetica-narrada): el cuerpo que
// dibujó Leonardo, la sombra con la que Eratóstenes midió la Tierra, las raciones de Shackleton, las cuentas de Florence Nightingale,
// el impuesto de Maurice Lauré y las ballenas jorobadas. Cada lección va con xpNarra (js/explora-molde.js): se explica dentro de la
// historia, se predice y se mueve la figura, y los ejercicios quedan intercalados. Los modelos se llaman `nr-rz-…`.
// Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const D1 = x => R(x * 10) / 10, D2 = x => R(x * 100) / 100;
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const T = (n, d) => `\\tfrac{${n}}{${d}}`;
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+$)/g, ' '), milT = n => String(R(n)).replace(/\B(?=(\d{3})+$)/g, '\\,');
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${D1(x)}" y="${D1(y)}" style="text-anchor:${a}">${s}</text>`;
  const cota = (x1, x2, y, s, cls = 'lib', tx = 'hm') => H.l(x1, y, x2, y, `${cls} fino`) + H.l(x1, y - 4, x1, y + 4, `${cls} fino`) + H.l(x2, y - 4, x2, y + 4, `${cls} fino`) + (s ? H.t((x1 + x2) / 2, y + 16, s, `s ${tx}`) : '');
  const alza = (x, y1, y2, cls = 'lib') => H.l(x, y1, x, y2, `${cls} fino`) + H.l(x - 4, y1, x + 4, y1, `${cls} fino`) + H.l(x - 4, y2, x + 4, y2, `${cls} fino`);

  // ======================================================================================= 1 · el cuerpo que dibujó Leonardo
  // Hombre de frente, con la cabeza en 1/8 de la estatura y los brazos abiertos tan largos como ella. En unidades de 100 de alto.
  const gira = (pts, g, px, py, m) => `M${pts.map(([x, y]) => { const t = g * Math.PI / 180, a = x - px, b = y - py; return `${D2(m * (px + a * Math.cos(t) - b * Math.sin(t)))} ${D2(py + a * Math.sin(t) + b * Math.cos(t))}`; }).join(' L')} Z`;
  const brazo = (g, c, m = 1) => H.p(gira([[-10, -84.5], [-40, -83], [-44, -83.2], [-49, -82], [-50, -80.8], [-48, -79.6], [-43, -79], [-40, -79], [-10, -76]], g, -11, -81, m), c);
  const pierna = (g, c, m = 1) => H.p(gira([[-8.6, -50], [-7.4, -26], [-5.8, -4], [-8.6, -1.6], [-8.2, 0], [-1.8, 0], [-1.7, -4], [-1.2, -26], [-0.3, -48]], g, -4, -48, m), c);
  const hombre = (x, y, alto, o = {}) => {
    const c = o.piel || 'piel3', dos = (g, q = c) => brazo(g, q) + brazo(g, q, -1), pie = (g, q = c) => pierna(g, q) + pierna(g, q, -1);
    return H.g(x, y, alto / 100, (o.abre > 0.02 ? dos(35 * o.abre, o.atras || 'barro2') + pie(20 * o.abre, o.atras || 'barro2') : '') + dos(0) + pie(0) + H.r(-3, -89, 6, 7, c) + H.p('M-12.5 -83.5 Q0 -87 12.5 -83.5 L10 -66 L9 -49 H-9 L-10 -66 Z', c) + H.p('M0 -85 Q9 -85 12.5 -83.5 L10 -66 L9 -49 H0 Z', 'velo')
      + H.p('M-9.4 -56 H9.4 L8.6 -43 H1 L0 -47 L-1 -43 H-8.6 Z', o.tela || 'tela1') + H.p('M-6.4 -93 Q-8 -101 0 -101 Q8 -101 6.4 -93 L6.6 -86 L-6.6 -86 Z', 'pelo') + H.e(0, -93.4, 4.7, 5.9, c) + H.p('M-4.7 -94.6 Q-3 -99.4 0 -99.2 Q3 -99.4 4.7 -94.6 Q5 -100 0 -100 Q-5 -100 -4.7 -94.6 Z', 'pelo'), 0, o.nombre || 'hombre');
  };
  // Cuerpo con cabeza de hc píxeles y estatura h: al estirarlo cambian sus razones.
  const cuerpo = (x, y, h, hc, o = {}) => {
    const b = Math.max(1, h - hc), w = Math.min(hc, 24), c = o.piel || 'piel3', t = o.tela || 'tela1';
    return H.g(x, y, 1, H.e(0, 1, w * 1.1, 2.6, 'sombra') + H.r(-w * 0.62, -b * 0.52, w * 0.5, b * 0.52, 'gris2', w * 0.15) + H.r(w * 0.12, -b * 0.52, w * 0.5, b * 0.52, 'gris2', w * 0.15)
      + H.r(-w * 1.05, -b * 0.95, w * 0.34, b * 0.52, c, w * 0.17) + H.r(w * 0.71, -b * 0.95, w * 0.34, b * 0.52, c, w * 0.17) + H.r(-w * 0.75, -b * 0.99, w * 1.5, b * 0.55, t, w * 0.3) + H.r(0, -b * 0.99, w * 0.75, b * 0.55, 'velo', w * 0.3)
      + H.e(0, -b - hc * 0.5, hc * 0.4, hc * 0.5, c) + H.p(`M${D2(-hc * 0.42)} ${D2(-b - hc * 0.5)} Q${D2(-hc * 0.42)} ${D2(-b - hc * 1.04)} 0 ${D2(-b - hc * 1.04)} Q${D2(hc * 0.42)} ${D2(-b - hc * 1.04)} ${D2(hc * 0.42)} ${D2(-b - hc * 0.5)} Q${D2(hc * 0.2)} ${D2(-b - hc * 0.78)} 0 ${D2(-b - hc * 0.74)} Q${D2(-hc * 0.2)} ${D2(-b - hc * 0.78)} ${D2(-hc * 0.42)} ${D2(-b - hc * 0.5)} Z`, 'pelo'), 0, o.nombre || 'cuerpo');
  };
  const cabecita = (x, y, hc, k) => H.g(x, y, hc / 20, H.e(0, -10, 8, 10, 'piel3') + H.p('M-8.4 -10 Q-8.4 -20.6 0 -20.6 Q8.4 -20.6 8.4 -10 Q4 -15.5 0 -15 Q-4 -15.5 -8.4 -10 Z', 'pelo') + H.c(-3, -9, 1, 'negro') + H.c(3, -9, 1, 'negro') + H.l(-2.4, -4.4, 2.4, -4.4, 'lin'), 0, k);

  M['nr-rz-vitru'] = {
    ...quieta, alto: 184, v: { li: 0, sq: 0, ci: 0, q: 0, ca: 0, ma: 0, pi: 0, mo: 0 },
    dib(v) {
      const y = 170, h = 116, x = 170, u = h / 8;
      return H.noche(184) + H.f(1 - v.mo, H.r(74, 8, 192, 170, 'barro', 4) + H.r(74, 8, 6, 170, 'barro2', 3) + H.f(v.sq, H.p(`M${x - h / 2} ${y} V${y - h} H${x + h / 2} V${y} Z`, 'lig fino'), 'cuadrado') + H.f(v.ci, `<circle class="hi lig fino" cx="${x}" cy="${y - 70.6}" r="70.6"/>`, 'circulo') + hombre(x, y, h, { abre: v.ci }), 'hojaL')
        + H.f((1 - v.mo) * (1 - v.q) * (1 - v.ca), H.persona(306, 176, 1.05, { pelo: 'barba', tela: 3, mano: [-24, -42] }) + H.t(300, 82, 'Leonardo', 's hm'), 'leo')
        + H.f(v.li, H.libro(36, 172, 0.8) + H.t(36, 130, 'Vitruvio', 's hm'), 'vitruvio')
        + H.f(v.ca, lista(8, i => H.r(274, y - (i + 1) * u + 0.7, 13, u - 1.4, i === 7 ? 'oro' : 'gris2', 2)).join('') + H.t(292, 66, 'cabeza', 's ho', 'start') + H.t(306, 86, '1 : 8', 'ho'), 'ca')
        + H.f(v.ma, lista(10, i => H.r(x - h / 2 + i * h / 10 + 0.6, 39, h / 10 - 1.2, 8, i === 0 ? 'azul' : 'gris2', 2)).join('') + H.t(36, 40, 'mano', 's ha') + H.t(36, 60, '1 : 10', 'ha'), 'ma')
        + H.f(v.pi, H.t(306, 132, 'pie', 's hl') + H.t(306, 152, '1 : 7', 'hl'), 'pi')
        + H.f(v.q, H.t(36, 60, '¿y en un', 's ho') + H.t(36, 76, 'gigante?', 's ho') + H.t(304, 60, '¿y en una', 's ho') + H.t(304, 76, 'miniatura?', 's ho'), 'duda')
        + H.f(v.mo, H.c(170, 94, 74, 'oro') + H.c(170, 94, 56, 'gris') + `<circle class="hi lig fino" cx="170" cy="92" r="46"/>` + hombre(170, 138, 76, { abre: 1, piel: 'gris2', atras: 'piedra', tela: 'piedra2', nombre: 'moneda' }) + H.c(140, 60, 16, 'brillo'), 'mon');
    },
  };
  // Cuántas cabezas caben en la estatura (un palmo son cuatro dedos).
  M['nr-rz-cabezas'] = {
    alto: 184, v: { n: 1 },
    mandos: { n: { et: 'Cabezas apiladas', min: 1, max: 9, paso: 1, cara: 'v', en: v => [272, 174 - 18 * v.n], de: (x, y) => (174 - y) / 18 } },
    calc: v => ({ s: 24 - 3 * v.n }),
    dib(v) {
      const n = R(v.n);
      return H.noche(184) + hombre(116, 174, 144) + alza(14, 30, 174) + H.t(20, 112, '24', 'b ho', 'start') + H.t(20, 128, 'palmos', 's hm', 'start') + H.l(116, 30, 250, 30, 'lil pun')
        + lista(n, i => cabecita(236, 174 - 18 * i, 18, `cab${i}`)).join('') + H.t(222, 172, '3 palmos', 's hm', 'end') + H.t(311, 98, 3 * n, `b ${n > 8 ? 'hr' : 'ho'}`) + H.t(311, 114, 'palmos', 's hm');
    },
    lee: v => `$3 \\cdot ${v.n} = ${3 * v.n}$`,
    dice: (v, c) => (c.s > 0 ? `Faltan ${c.s} palmos para llegar a la coronilla.` : c.s < 0 ? 'Se pasó: la pila es más alta que la persona.' : 'La pila llega justo a la coronilla.'),
  };
  // Dos figuras (y un recién nacido): la resta cambia, el cociente no.
  M['nr-rz-figuras'] = {
    ...quieta, alto: 184, v: { b: 0, n: 0, re: 0, di: 0, bb: 0 },
    dib(v) {
      const uno = (x, cm, hc, o, on, col) => H.f(on, cuerpo(x, 158, cm * 0.76, hc * 0.76, o) + alza(x - 38, 158 - cm * 0.76, 158, col) + H.l(x + 30, 158 - cm * 0.76, x + 30, 158 - (cm - hc) * 0.76, 'lio'), `fig${x}`)
        + H.f(on, H.t(x, 176, `${cm} cm · ${hc} cm`, 's hm'), `rot${x}`);
      return H.noche(184) + H.r(8, 158, 324, 5, 'tierra', 2) + uno(66, 176, 22, { nombre: 'adulta' }, 1, 'lib') + uno(182, 88, 11, { piel: 'gris', tela: 'gris', nombre: 'estatua' }, v.b, 'lib') + uno(286, 48, 12, { tela: 'tela3', nombre: 'bebe' }, v.bb, 'lib')
        + H.f(v.re, H.t(112, 60, '176 − 22', 's hr', 'start') + H.t(112, 78, '154', 'b hr', 'start') , 'resta1') + H.f(v.re * v.b, H.t(222, 60, '88 − 11', 's hr', 'start') + H.t(222, 78, '77', 'b hr', 'start'), 'resta2')
        + H.f(v.di, H.t(112, 24, '176 ÷ 22', 's hl', 'start') + H.t(112, 43, '8', 'b hl', 'start') + H.t(222, 24, '88 ÷ 11', 's hl', 'start') + H.t(222, 43, '8', 'b hl', 'start'), 'divide') + H.f(v.bb, H.t(286, 96, '48 ÷ 12 = 4', 'ho'), 'bebeD');
    },
  };
  // La estatura se estira; la cabeza no.
  M['nr-rz-estatua'] = {
    alto: 184, v: { e: 15 },
    mandos: { e: { et: 'Estatura', min: 15, max: 60, paso: 5, cara: 'v', en: v => [214, 172 - 2.6 * v.e], de: (x, y) => (172 - y) / 2.6 } },
    calc: v => ({ q: v.e / 5 }),
    dib: v => H.noche(184) + H.r(96, 172, 150, 6, 'piedra', 2) + cuerpo(150, 172, v.e * 2.6, 13, { piel: 'barro', tela: 'barro2' }) + H.l(150, 172 - 2.6 * v.e, 200, 172 - 2.6 * v.e, 'lil pun')
      + lista(Math.floor(v.e / 5 + 1e-6), i => H.r(100, 172 - 13 * (i + 1) + 1, 10, 11, i % 2 ? 'gris2' : 'oro', 2)).join('') + H.t(52, 90, 'cabeza', 's hm') + H.t(52, 108, '5 cm', 'ho') + H.t(286, 90, 'estatura', 's hm') + H.t(286, 110, `${R(v.e)} cm`, 'b hl'),
    lee: v => `$${v.e} \\div 5 = ${D1(v.e / 5)}$`,
    dice: (v, c) => (c.q === 8 ? 'Caben ocho cabezas, como en el original.' : c.q < 8 ? `Caben ${c.q} cabezas: todavía parece un niño.` : `Caben ${c.q} cabezas: ya parece un zancudo.`),
  };
  // Los cuatro cuartos que marca Leonardo: rodilla, mitad del cuerpo, pecho y coronilla. r: la razón escrita.
  M['nr-rz-cuartos'] = {
    ...quieta, alto: 184, v: { m: 0, a: 0, b: 0, t: 0, r: '', w: '' },
    dib(v) {
      const y = 174, h = 152, q = h / 4, X = 176;
      return H.noche(184) + hombre(88, y, h) + H.f(v.m, lista(5, i => H.l(14, y - i * q, X + 30, y - i * q, 'li pun')).join(''), 'marcas')
        + lista(4, i => H.r(X, y - (i + 1) * q + 1.5, 26, q - 3, 'gris2', 4) + H.f(i === 0 ? v.a : v.b, H.r(X, y - (i + 1) * q + 1.5, 26, q - 3, i === 0 ? 'oro' : 'azul', 4), `cuarto${i}`)).join('')
        + H.f(v.t, H.p(`M210 ${y - 2} H217 V${y - h + 2} H210`, 'lil fino'), 'todo') + H.t(274, 84, v.r, 'B') + H.t(274, 108, v.w, 's hm');
    },
  };
  // 12 frascos azules y 18 ocres en g grupos iguales.
  M['nr-rz-frascos'] = {
    alto: 176, v: { g: 1 },
    mandos: { g: { et: 'Cuántos grupos', min: 1, max: 6, paso: 1, cara: 'h', en: v => [20 + 300 / v.g, 108], de: x => 300 / Math.max(1, x - 20) } },
    calc: v => { const g = R(v.g); return { a: Math.floor(12 / g), b: Math.floor(18 / g), ra: 12 % g, rb: 18 % g }; },
    dib(v, K, c) {
      const g = R(v.g), w = 300 / g, por = Math.max(1, Math.floor((w - 6) / 19)), fr = (x, y, cls) => H.r(x - 6, y - 6, 12, 15, cls, 3) + H.r(x - 3.5, y - 11, 7, 5, 'gris', 1) + H.r(x - 4, y - 3, 2.5, 8, 'brillo', 1);
      const filas = Math.ceil(c.a / por);
      return H.noche(176) + lista(g, i => H.r(21 + i * w, 14, w - 2, 118, 'monte', 9) + lista(c.a, k => fr(20 + i * w + w / 2 + (k % por - (Math.min(por, c.a) - 1) / 2) * 19, 34 + Math.floor(k / por) * 23, 'azul')).join('')
        + lista(c.b, k => fr(20 + i * w + w / 2 + (k % por - (Math.min(por, c.b) - 1) / 2) * 19, 40 + (filas + Math.floor(k / por)) * 23, 'oro')).join('')).join('')
        + (c.ra + c.rb ? H.t(20, 158, 'sobran', 's hr', 'start') + lista(c.ra, k => fr(76 + k * 19, 155, 'azul')).join('') + lista(c.rb, k => fr(80 + (c.ra + k) * 19, 155, 'oro')).join('') : H.t(170, 158, `en cada grupo: ${c.a} azules y ${c.b} ocres`, 'ho'));
    },
    lee: (v, c) => (c.ra + c.rb ? '' : `$12 : 18 = ${c.a} : ${c.b}$`),
    dice: (v, c) => (c.ra + c.rb ? `Con ${R(v.g)} grupos sobran frascos: no sirve.` : R(v.g) === 6 ? 'Seis grupos iguales. Ya no se pueden partir más.' : `${R(v.g) === 1 ? 'Un solo grupo' : `${R(v.g)} grupos iguales`}. ¿Se puede partir más?`),
  };
  // Mezcla por tandas: 1 balde de cal con 3 de arena. mal: la que sale de sumar 2 a cada una.
  const balde = (x, y, cls) => H.p(`M${x - 12} ${y - 19} H${x + 12} L${x + 9} ${y} H${x - 9} Z`, 'piedra2') + H.p(`M${x - 11} ${y - 16} H${x + 11} L${x + 8.4} ${y - 2} H${x - 8.4} Z`, cls) + H.e(x, y - 18, 11, 3, cls);
  M['nr-rz-mezcla'] = {
    alto: 170, v: { k: 1, mal: 0, tot: 1 },
    mandos: { k: { et: 'Tandas de mezcla', min: 1, max: 7, paso: 1, cara: 'h', en: v => [18 + 42 * v.k, 26], de: x => (x - 18) / 42 } },
    calc: v => ({ t: 4 * v.k }),
    dib(v) {
      const k = R(v.k);
      return H.noche(170) + H.r(8, 150, 324, 5, 'barro2', 2) + lista(7, i => H.f(i < k ? 1 : 0, lista(4, j => balde(39 + 42 * i, 150 - 26 * j, j === 3 ? 'papel' : 'oro')).join(''), `tanda${i}`)).join('') + H.l(18 + 42 * v.k, 38, 18 + 42 * v.k, 150, 'lil pun')
        + H.f(v.mal, lista(2, i => balde(81 + 30 * i, 150 - 26, 'papel') + balde(81 + 30 * i, 150, 'oro')).join('') + H.t(236, 92, '1 + 2 de cal', 's hr') + H.t(236, 110, '3 + 2 de arena', 's hr') + H.t(236, 132, '3 : 5', 'b hr'), 'mala')
        + H.f(v.tot * (1 - v.mal), H.t(334 - 12, 166, `cal ${k} · arena ${3 * k} · en total ${4 * k}`, 's ho', 'end'), 'suma');
    },
    lee: v => `$${R(v.k)} : ${3 * R(v.k)}$`,
    dice: (v, c) => (c.t === 24 ? 'Van 24 baldes: la mezcla alcanza justo.' : c.t < 24 ? `Van ${c.t} baldes. Hacen falta 24.` : `Van ${c.t} baldes: sobra mezcla.`),
  };
  // Dos bolsas de azul: cuánto cuesta cada onza.
  const moneda = (x, y, q = 6) => H.c(x, y, q, 'oro') + H.c(x, y, q * 0.6, 'velo');
  M['nr-rz-azul'] = {
    ...quieta, alto: 176, v: { u: 0, g: 0 },
    dib(v) {
      const fila = (y, n, p, k) => H.t(16, y - 8, `${n} onzas por ${n * p} monedas`, 's hm', 'start') + lista(n, i => { const x = 16 + i * (30 + 8 * v.u); return H.r(x, y, 28 + 6 * v.u, 44, 'monte', 5) + lista(p, j => moneda(x + 8 + (6 + 3 * v.u) * (j % 3), y + 9 + 12 * Math.floor(j / 3), 4)).join(''); }).join('') + H.f(v.g, H.t(16 + n * 38 + 8, y + 28, `${p} cada una`, k, 'start'), `cada${y}`);
      return H.noche(176) + fila(34, 5, 8, 'hr') + fila(112, 6, 7, 'hl');
    },
  };
  // Seis onzas que en total cuestan 54 monedas: qué tan alta es cada pila.
  M['nr-rz-onza'] = {
    alto: 176, v: { p: 2 },
    mandos: { p: { et: 'Monedas por onza', min: 1, max: 12, paso: 1, cara: 'v', en: v => [308, 148 - 10.5 * v.p], de: (x, y) => (148 - y) / 10.5 } },
    calc: v => ({ s: 54 - 6 * v.p }),
    dib: v => H.noche(176) + H.r(14, 148, 312, 5, 'barro2', 2) + lista(6, i => H.g(38 + i * 46, 171, 1, H.p('M-11 0 Q-14 -12 -5 -15 H5 Q14 -12 11 0 Z', 'azul') + H.r(-5, -18, 10, 4, 'papel', 1), 0, `onza${i}`) + lista(R(v.p), j => H.e(38 + i * 46, 143 - 10.5 * j, 14, 4.6, 'barro2') + H.e(38 + i * 46, 141 - 10.5 * j, 14, 4.6, 'oro')).join('')).join('')
      + H.l(20, 148 - 10.5 * v.p, 296, 148 - 10.5 * v.p, 'lil pun'),
    lee: v => `$6 \\cdot ${R(v.p)} = ${6 * R(v.p)}$`,
    dice: (v, c) => (c.s > 0 ? `Vas en ${54 - c.s} monedas. Faltan ${c.s} para 54.` : c.s < 0 ? `Vas en ${54 - c.s} monedas: te pasaste de 54.` : 'Las seis pilas suman 54 monedas.'),
  };
  // Un plano arriba y el terreno abajo. esc: metros por cada centímetro.
  const torre = (x, y, s, k) => H.g(x, y, s, H.r(-9, -40, 18, 40, 'barro') + H.r(-9, -40, 6, 40, 'velo2') + H.p('M-12 -40 H12 V-48 H7 V-44 H3 V-48 H-3 V-44 H-7 V-48 H-12 Z', 'barro2') + H.r(-3, -13, 6, 13, 'negro', 3) + H.r(-2, -32, 4, 7, 'negro', 2), 0, k);
  M['nr-rz-plano'] = {
    alto: 184, v: { d: 1, esc: 40, n: '1 cm : 40 m', muro: 0 },
    mandos: { d: { et: 'Centímetros en el plano', min: 1, max: 14, paso: 1, cara: 'h', en: v => [36 + 20 * v.d, 48], de: x => (x - 36) / 20 } },
    calc: v => ({ m: v.d * v.esc }),
    dib(v, K, c) {
      const a = 36, b = 36 + 20 * v.d;
      return H.noche(184) + H.r(12, 10, 316, 74, 'papel', 5) + H.r(12, 10, 5, 74, 'gris', 2) + lista(15, i => H.l(a + 20 * i, 82, a + 20 * i, i % 5 ? 77 : 73, 'lig fino')).join('') + H.l(a, 48, b, 48, 'lia grueso') + H.c(a, 48, 5, 'azul') + tinta(322, 26, v.n, 's', 'end') + tinta(26, 30, `${R(v.d)} cm`, 'b', 'start')
        + H.p('M0 156 Q90 146 170 154 T340 152 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'tierra') + (v.muro ? H.r(a, 120, b - a, 34, 'barro', 2) + H.r(a, 120, b - a, 4, 'barro2', 2) : torre(a, 156, 0.8, 'torre1') + torre(b, 156, 0.8, 'torre2')) + cota(a, b, 164, '') + H.t(Math.max(60, (a + b) / 2), 181, `${mil(c.m)} m`, 'ho');
    },
    lee: (v, c) => `$${R(v.d)}\\,\\text{cm} \\to ${milT(c.m)}\\,\\text{m}$`,
    dice: (v, c) => `${R(v.d)} cm en el plano son ${mil(c.m)} metros de verdad.`,
  };
  // Ampliar un retrato de 4 × 6 hasta 12 de alto: w es el ancho nuevo.
  const retrato = (x, y, sx, sy, k) => `<g data-bio="" data-xk="${k}" transform="translate(${D1(x)} ${D1(y)}) scale(${D2(sx)} ${D2(sy)})">${H.r(0, 0, 40, 60, 'barro2', 2) + H.r(3, 3, 34, 54, 'monte') + H.p('M3 40 Q12 30 20 38 T37 34 V57 H3 Z', 'hoja2') + H.p('M7 57 Q8 42 20 41 Q32 42 33 57 Z', 'tela3') + H.p('M11 42 Q8 14 20 13 Q32 14 29 42 Z', 'pelo') + H.r(17, 33, 6, 10, 'piel1') + H.e(20, 26, 7, 9.4, 'piel1') + H.c(17.2, 25, 1, 'negro') + H.c(22.8, 25, 1, 'negro') + H.p('M17.4 30.4 Q20 32.4 22.6 30.4', 'lin')}</g>`;
  M['nr-rz-retrato'] = {
    alto: 176, v: { w: 10 },
    mandos: { w: { et: 'Ancho nuevo', min: 4, max: 14, paso: 1, cara: 'h', en: v => [150 + 10 * v.w, 82], de: x => (x - 150) / 10 } },
    calc: v => ({ ok: v.w === 8 }),
    dib: v => H.noche(176) + retrato(26, 52, 1, 1, 'chico') + H.t(46, 130, '4 de ancho', 's hm') + H.t(46, 146, '6 de alto', 's hm') + H.p('M88 82 H112 M104 74 L112 82 L104 90', 'lib') + retrato(150, 22, v.w / 4, 2, 'grande') + alza(136, 22, 142) + H.t(128, 134, '12', 'ho', 'end') + H.t(150 + 5 * v.w, 163, `${R(v.w)} de ancho`, 'ho'),
    lee: (v, c) => `$${R(v.w)} : 12 ${c.ok ? '=' : '\\neq'} 4 : 6$`,
    dice: (v, c) => (c.ok ? 'Se reconoce: es la misma cara, más grande.' : v.w > 8 ? 'La cara quedó ancha: no es la misma persona.' : 'La cara quedó flaca: no es la misma persona.'),
  };
  // Una huella de 24 cm: cuántos pies hay en la estatura.
  const huella = (x, y, s, k, rot = 0) => H.g(x, y, s, H.p('M-6 0 Q-9 -8 -6 -16 Q-10 -30 -6 -37 Q1 -41 7 -36 Q10 -28 5 -17 Q8 -7 5 0 Q0 4 -6 0 Z', 'negro') + H.c(-5, -42, 3.4, 'negro') + H.c(0.6, -43.6, 2.2, 'negro') + H.c(4.6, -42, 1.9, 'negro') + H.c(7.8, -39.4, 1.7, 'negro'), rot, k);
  M['nr-rz-huella'] = {
    alto: 184, v: { e: 120 },
    mandos: { e: { et: 'Estatura', min: 120, max: 200, paso: 8, cara: 'v', en: v => [262, 174 - 0.78 * v.e], de: (x, y) => (174 - y) / 0.78 } },
    calc: v => ({ q: v.e / 24 }),
    dib: v => H.noche(184) + H.p('M8 174 V60 Q60 50 112 60 V174 Z', 'barro') + huella(60, 146, 1.5, 'pista', 12) + H.t(60, 42, 'huella: 24 cm', 's hm') + H.r(120, 174, 212, 4, 'tierra2', 2) + H.r(150, 174 - 0.78 * 204, 18, 0.78 * 204, 'gris2', 2)
      + lista(Math.floor(v.e / 24 + 1e-6), i => H.r(152, 174 - 18.72 * (i + 1) + 1, 14, 16.7, i % 2 ? 'azul' : 'oro', 3)).join('') + cuerpo(212, 174, 0.78 * v.e, 0.78 * v.e / 8, { tela: 'tela2' }) + H.l(150, 174 - 0.78 * v.e, 250, 174 - 0.78 * v.e, 'lil pun') + H.t(300, 172, `${R(v.e)} cm`, 'ho'),
    lee: v => `$${R(v.e)} \\div 24 = ${D1(v.e / 24)}$`,
    dice: (v, c) => (c.q === 7 ? 'Siete pies, uno sobre otro, llegan justo a la coronilla.' : `En esta estatura caben ${D1(c.q)} pies.`),
  };
  const bici = (x, y, g) => { const rueda = (cx, k) => H.g(cx, y, 1, `<circle class="hi li" cx="0" cy="0" r="30"/>` + H.c(0, 0, 3, 'gris') + lista(6, i => H.l(0, 0, D2(30 * Math.cos(i * Math.PI / 3)), D2(30 * Math.sin(i * Math.PI / 3)), 'li')).join(''), g * 3, k);
    return rueda(x - 52, 'ruedaA') + rueda(x + 52, 'ruedaB') + H.g(x, y, 1, H.p('M-52 0 L-28 -42 H26 L-4 0 Z M-28 -42 L-4 0 M26 -42 L52 0 M26 -42 L22 -56 H34', 'lia') + H.r(-38, -52, 20, 5, 'papel', 2) + H.p('M-4 -13 L-52 -5 M-4 13 L-52 5', 'li'), 0, 'marco') + H.g(x - 4, y, 1, H.c(0, 0, 13, 'oro') + H.l(0, 0, 0, 20, 'lio') + H.r(-6, 18, 12, 4, 'papel', 1), g, 'plato'); };
  M['nr-rz-v1'] = hisVueltas([
    (K, v) => H.r(20, 158, 300, 5, 'tierra', 2) + H.r(86, 32, 168, 94.5, 'gris2', 6) + H.r(90, 36, 160, 90, 'agua2', 2) + H.p('M90 126 L130 80 L160 108 L196 66 L250 126 Z', 'monte') + H.c(218, 56, 9, 'luna') + lista(15, i => H.l(100 + 10 * i, 36, 100 + 10 * i, 126, 'li')).join('') + lista(8, i => H.l(90, 46 + 10 * i, 250, 46 + 10 * i, 'li')).join('') + H.p('M150 128 H190 L198 158 H142 Z', 'gris2') + H.t(170, 24, '16 : 9', 'ho'),
    (K, v) => H.r(20, 150, 300, 5, 'tierra', 2) + bici(156, 118, 120 * c01(v.t)) + H.t(280, 60, '48 dientes', 's hm') + H.t(280, 78, '16 dientes', 's hm') + H.t(280, 102, '3 : 1', 'b ho'),
    () => H.g(120, 150, 1, H.p('M-42 -96 H42 L30 0 H-30 Z', 'vidrio') + H.p('M-39 -72 H39 L30 0 H-30 Z', 'papel') + H.p('M-33.6 -28 H33.6 L30 0 H-30 Z', 'barro2') + H.r(-34, -86, 6, 70, 'brillo', 3), 0, 'vaso') + H.t(190, 100, '3 partes de leche', '', 'start') + H.t(190, 142, '1 parte de café', 'ho', 'start') + H.r(40, 152, 160, 5, 'barro2', 2),
    () => H.r(20, 160, 300, 5, 'tierra', 2) + cuerpo(110, 160, 132, 16.5, { nombre: 'mayor' }) + cuerpo(226, 160, 60, 15, { tela: 'tela3', nombre: 'nene' }) + H.t(110, 176, '1 : 8', 'ho') + H.t(226, 176, '1 : 4', 'ho'),
  ]);

  xpNarra('alg-12', {
    historia: simMira('nr-rz-vitru', 'Esta es la historia de un **dibujo** que cabe en un cuadrado y en un círculo a la vez.', {}, [
      ['Hacia 1490, Leonardo da Vinci tiene una hoja de papel y quiere meter en ella un cuerpo entero.', {}],
      ['Ha leído a Vitruvio, un arquitecto romano que comparaba las partes del cuerpo.', { li: 1 }],
      ['Leonardo lo comprueba: con los brazos abiertos, una persona mide lo mismo que de pies a cabeza.', { sq: 1 }],
      ['Si abre brazos y piernas, la figura también cabe en un círculo.', { ci: 1 }],
      ['¿Cómo se anotan las medidas para que sirvan en un gigante y en una miniatura?', { li: 0, q: 1 }],
    ], 'No se anotan centímetros. Se anotan **razones**.'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-rz-cabezas', 'Vitruvio contaba en palmos: la persona mide **24** y su cabeza, **3**. Apila cabezas hasta llegar a la coronilla.',
      { hasta: c => c.s === 0, sol: { n: 8 }, predice: { q: '¿Qué fracción de la estatura es la cabeza?', ops: ['1/21', '1/8', '3/8'], bien: 1, porque: 'Es 3/24. Arriba y abajo se divide entre 3 y queda 1/8.' } }, 'Simplificar deja la comparación en sus números más pequeños: $\\tfrac{3}{24} = \\tfrac{1}{8}$.')),
    ideas: [
      ['Comparar dividiendo', [],
        simMira('nr-rz-figuras', 'Hay dos maneras de comparar dos medidas: **restar** o **dividir**.', {}, [
          ['Esta persona mide 176 centímetros y su cabeza, 22.', {}],
          ['Restando, hay 154 centímetros de diferencia.', { re: 1 }, '$176 - 22 = 154$'],
          ['Su estatua mide la mitad. Ahora la diferencia es otra: 77.', { b: 1 }, '$88 - 11 = 77$'],
          ['Pero al dividir, las dos dan 8. Por eso se parecen.', { di: 1 }, '$176 \\div 22 = 88 \\div 11 = 8$'],
          ['En un recién nacido la cabeza cabe unas 4 veces. Otra razón, otra forma.', { bb: 1 }, '$48 \\div 12 = 4$'],
        ], 'Una **razón** compara dos cantidades **dividiendo**: dice cuántas veces cabe una en la otra.'),
        simHaz('nr-rz-estatua', 'Haces una figura de barro con la cabeza de **5 cm**. Estira **la estatura** para que se parezca al dibujo de Leonardo: 8 cabezas.',
          { hasta: c => c.q === 8, sol: { e: 40 }, predice: { q: '¿Cuánto debe medir?', ops: ['13 cm', '40 cm', '45 cm'], bien: 1, porque: 'Ocho cabezas de 5 son 40. Sumar 5 + 8 no cuenta cabezas.' } }, 'La razón es 8: la estatura es **8 veces** la cabeza, no 8 centímetros más.')],
      ['Parte y todo', ['rz-parte-todo'],
        simMira('nr-rz-cuartos', 'Leonardo marca el cuerpo en **cuatro partes iguales**.', {}, [
          ['Las marcas caen en la rodilla, la mitad del cuerpo, el pecho y la coronilla.', { m: 1 }],
          ['Del suelo a la rodilla hay 1 parte. De la rodilla para arriba, 3.', { a: 1, b: 1, r: '1 : 3', w: 'abajo : arriba' }, '$1 : 3$'],
          ['Se lee «1 a 3». El orden importa: si nombras primero lo de arriba, es 3 a 1.', { r: '3 : 1', w: 'arriba : abajo' }, '$3 : 1$'],
          ['También se compara una parte con todo el cuerpo. Entonces es 1 a 4.', { t: 1, r: '1 : 4', w: 'abajo : todo' }, `$1 : 4 = ${T(1, 4)}$`],
          ['Una razón se puede escribir como fracción o como decimal.', {}, `$1 : 4 = ${T(1, 4)} = 0.25$`],
        ], 'Fíjate en **qué se compara**: parte con parte, o parte con el **todo**.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-rz-frascos', 'En el taller hay **12** frascos azules y **18** ocres. Mueve el borde: arma el mayor número de grupos iguales, sin sobrantes.',
          { hasta: (c, v) => v.g === 6, sol: { g: 6 }, predice: { q: 'Azules a ocres, en lo más simple:', ops: ['3 : 2', '2 : 5', '2 : 3'], bien: 2, porque: 'Se divide entre 6 y queda 2 a 3. El 2 : 5 compara con el total.' } }, 'Se simplifica con el máximo común divisor. Y de **todos** los frascos, los azules son $2 : 5$.'))],
      ['La misma razón, más grande', ['rz-receta-jugo', 'rz-razon-equiv'],
        simMira('nr-rz-mezcla', 'Vitruvio también daba recetas. Para pegar piedras: **1** balde de cal por **3** de arena de mina.', { k: 1 }, [
          ['Una tanda: 1 de cal, 3 de arena. En total, 4 baldes.', {}, '$1 : 3$'],
          ['Si el muro crece, se repite la tanda. Dos tandas: 2 y 6.', { k: 2 }, '$2 : 6 = 1 : 3$'],
          ['Con cinco tandas, todo va multiplicado por 5.', { k: 5 }, '$5 : 15 = 1 : 3$'],
          ['Sumar lo mismo a cada una no sirve: 3 y 5 ya es otra mezcla.', { k: 1, mal: 1 }, '$3 : 5 \\neq 1 : 3$'],
          ['Razones equivalentes: se multiplican o se dividen las dos por el mismo número.', { k: 4, mal: 0 }, '$4 : 12 = 1 : 3$'],
        ], 'Para agrandar una mezcla se **multiplican** todas sus partes por lo mismo.'),
        simHaz('nr-rz-mezcla', 'Un muro pide **24 baldes** de mezcla en total, con la misma receta: 1 de cal por 3 de arena. Agrega tandas.',
          { v: { k: 1 }, hasta: c => c.t === 24, sol: { k: 6 }, predice: { q: '¿Cuántos baldes son de cal?', ops: ['8', '6', '3'], bien: 1, porque: 'Cada tanda tiene 4 baldes, no 3: salen 24 ÷ 4 = 6 tandas.' } }, 'Con el total se cuentan las partes: $1 + 3 = 4$. Luego se divide.')],
      ['Cuánto toca por cada uno', ['rz-precio-unidad', 'rz-compara-ofertas'],
        simMira('nr-rz-azul', 'El azul era carísimo. Dos vendedores ofrecen bolsas **distintas**.', {}, [
          ['Uno pide 40 monedas por 5 onzas. El otro, 42 por 6.', {}],
          ['Comparar 40 con 42 engaña: no traen la misma cantidad.', { u: 0.4 }],
          ['Reparte las monedas entre las onzas de cada bolsa.', { u: 1 }],
          ['En la primera, cada onza sale a 8. En la segunda, a 7.', { g: 1 }, '$40 \\div 5 = 8 \\quad 42 \\div 6 = 7$'],
          ['La segunda es más barata, aunque la bolsa cueste más.', {}],
        ], 'La **razón unitaria** dice cuánto toca por **cada uno**. Con ella se comparan ofertas.'),
        xpLazo('ari-operar-4', simHaz('nr-rz-onza', 'Un tercer vendedor pide **54 monedas** por **6 onzas**. Sube las pilas, todas iguales, hasta pagar justo.',
          { hasta: c => c.s === 0, sol: { p: 9 }, predice: { q: '¿A cómo sale cada onza?', ops: ['48', '9', '8'], bien: 1, porque: 'Se reparte: 54 ÷ 6 = 9 monedas. Es la oferta más cara de las tres.' } }, 'Precio de uno: el total **dividido** entre cuántos vienen.'))],
      ['Mapas y planos', ['rz-escala-mapa', 'rz-plano-casa'],
        simMira('nr-rz-plano', 'En 1502, Leonardo dibujó la ciudad de **Imola** vista desde el cielo. Un mapa también es una razón.', { d: 1 }, [
          ['Supón que cada centímetro del papel vale 40 metros de calle.', {}, '$1\\,\\text{cm} : 40\\,\\text{m}$'],
          ['Entre estas torres hay 5 centímetros. Son 5 veces 40 metros.', { d: 5 }, '$5 \\cdot 40 = 200\\,\\text{m}$'],
          ['Al revés, 480 metros de calle ocupan 12 centímetros.', { d: 12 }, '$480 \\div 40 = 12\\,\\text{cm}$'],
          ['Sin unidades, se pasa todo a centímetros: 40 metros son 4 000.', { n: '1 : 4 000' }, '$1 : 4\\,000$'],
        ], 'La **escala** dice cuánto mide de verdad cada centímetro del papel.'),
        simHaz('nr-rz-plano', 'Un plano tiene escala **1 : 200**: cada centímetro son 200 cm, o sea 2 m. Dibuja un muro que de verdad mide **8 m**.',
          { v: { d: 1, esc: 2, n: '1 : 200', muro: 1 }, hasta: c => c.m === 8, sol: { d: 4 }, predice: { q: '¿Cuánto mide en el plano?', ops: ['16 cm', '4 cm', '25 cm'], bien: 1, porque: 'Cada centímetro vale 2 metros: 8 ÷ 2 = 4.' } }, 'Del plano a la realidad se multiplica. De la realidad al plano se **divide**.')],
    ],
    aparece: simMira('nr-rz-v1', 'Las razones de Leonardo siguen por **todas partes**.', { t: 0 }, [
      ['Una pantalla ancha mide 16 partes de largo por 9 de alto, sea celular o televisor.', {}, '$16 : 9$'],
      ['En esta bicicleta, una vuelta del pedal son tres vueltas de la rueda.', { s: 1, t: 1 }, '$48 : 16 = 3 : 1$'],
      ['Un café con leche puede ser 1 parte de café por 3 de leche.', { s: 2 }, '$1 : 3$'],
      ['Y quien dibuja sabe que un bebé no es un adulto pequeño: cambia la razón.', { s: 3 }, '$1 : 4 \\neq 1 : 8$'],
    ], 'Donde algo se agranda sin **deformarse**, hay una razón que no cambia.'),
    error: simHaz('nr-rz-retrato', 'Error común: ampliar **sumando**. Un retrato de 4 × 6 pasa a 12 de alto. Subió 6, así que alguien sumó 6 al ancho. Corrígelo.',
      { hasta: c => c.ok, sol: { w: 8 }, predice: { q: '¿Qué ancho necesita?', ops: ['10', '8', '6'], bien: 1, porque: 'El alto se multiplicó por 2. El ancho también: 4 · 2 = 8.' } }, 'Ampliar es **multiplicar**. Si sumas lo mismo a los dos lados, la cara se deforma.'),
    problema: simHaz('nr-rz-huella', 'Leonardo anotó: el **pie** es un séptimo de la estatura. En la arena hay una huella de **24 cm**. ¿Cuánto mide, más o menos, quien la dejó?',
      { hasta: c => c.q === 7, sol: { e: 168 }, predice: { q: 'Tu cálculo:', ops: ['144 cm', '192 cm', '168 cm'], bien: 2, porque: 'Pie y estatura van 1 a 7: son 24 · 7 = 168 centímetros.' } }, 'Con una razón y **una** medida se calcula la otra. Es un estimado: cada cuerpo varía.'),
    final: simMira('nr-rz-vitru', 'Volvamos a la hoja. Leonardo no escribe centímetros: escribe **partes**.', { sq: 1, ci: 1 }, [
      ['La cabeza es un octavo de la estatura.', { ca: 1 }, `$1 : 8 = ${T(1, 8)}$`],
      ['La mano, un décimo.', { ma: 1 }, `$1 : 10 = ${T(1, 10)}$`],
      ['Vitruvio decía que el pie es un sexto. Leonardo midió y escribió otra cosa: un séptimo.', { pi: 1 }, `$1 : 7 = ${T(1, 7)}$`],
      ['Como son razones, sirven en cualquier tamaño: un mural, un afiche, un sello.', {}],
      ['Hoy ese hombre cabe en la moneda italiana de un euro. Y nadie lo ve deformado.', { ca: 0, ma: 0, pi: 0, mo: 1 }],
    ], 'Las medidas cambian con el tamaño. Las **razones** no.'),
    cierre: 'Una razón compara dividiendo; si multiplicas todo por lo mismo, no cambia.',
  });

  // ======================================================================================= 2 · Eratóstenes mide la Tierra
  const sol = (x, y, q = 15) => H.g(x, y, 1, lista(8, i => H.l(D2((q + 4) * Math.cos(i * Math.PI / 4)), D2((q + 4) * Math.sin(i * Math.PI / 4)), D2((q + 9) * Math.cos(i * Math.PI / 4)), D2((q + 9) * Math.sin(i * Math.PI / 4)), 'lio')).join('') + H.c(0, 0, q, 'luna'), 0, 'sol');
  const pozo = (x, y, on = 1) => H.r(x - 17, y, 34, 50, 'piedra2') + H.r(x - 12, y, 24, 47, 'hueco') + H.f(on, H.p(`M${x - 12} ${y} H${x + 12} V${y + 40} H${x - 12} Z`, 'faro') + H.r(x - 12, y + 38, 24, 9, 'luna', 2), 'fondo') + H.f(1 - on, H.r(x - 12, y + 38, 24, 9, 'agua2', 2), 'fondoN') + H.r(x - 20, y - 11, 40, 12, 'piedra', 3) + H.l(x - 20, y - 5, x + 20, y - 5, 'lin');
  const globo = (x, y, q) => H.c(x, y, q, 'agua') + H.p(`M${D1(x - q * 0.7)} ${D1(y - q * 0.45)} Q${D1(x - q * 0.2)} ${D1(y - q * 0.95)} ${D1(x + q * 0.3)} ${D1(y - q * 0.7)} Q${D1(x + q * 0.5)} ${D1(y - q * 0.2)} ${D1(x + q * 0.1)} ${D1(y + q * 0.5)} Q${D1(x - q * 0.2)} ${D1(y + q * 0.3)} ${D1(x - q * 0.25)} ${D1(y - q * 0.1)} Z`, 'verde');
  const punto = (x, y, q, g) => [x + q * Math.sin(g * Math.PI / 180), y - q * Math.cos(g * Math.PI / 180)];   // 0 arriba, a favor del reloj
  const cuna = (x, y, q, a, b, cls) => (b - a < 0.2 ? '' : b - a >= 359.9 ? H.c(x, y, q, cls) : H.p(`M${x} ${y} L${punto(x, y, q, a).map(D2).join(' ')} A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${punto(x, y, q, b).map(D2).join(' ')} Z`, cls));

  const TY = x => 598 - Math.sqrt(480 * 480 - (x - 90) * (x - 90));   // el suelo es curvo: solo así una vara da sombra y la otra no
  M['nr-rz-erato'] = {
    ...quieta, alto: 184, v: { li: 1, po: 0, va: 0, di: 0, q: 0, gl: 0, an: 0, vu: 0, to: 0 },
    dib(v) {
      const camp = 1 - v.gl;
      return H.noche(184)
        + H.f(v.li, lista(4, i => H.columna(40 + i * 34, 164, 1.3).replace('data-xk="columna"', `data-xk="col${i}"`)).join('') + H.p('M14 76 L92 44 L170 76 Z', 'papel') + H.r(10, 164, 170, 7, 'gris', 1) + H.persona(224, 170, 1.15, { pelo: 'barba', tela: 2, mano: [20, -36] }) + H.libro(268, 170, 0.8) + H.t(258, 60, 'Eratóstenes', 'ho') + H.t(92, 34, 'Alejandría', 's hm'), 'biblio')
        + H.f(camp * v.po, H.p(`M0 ${D1(TY(0))} ${lista(17, i => `L${20 * i} ${D1(TY(20 * i))}`).join(' ')} L328 181 L324 184 H14 Q0 184 0 170 Z`, 'barro') + sol(186, 26, 11) + lista(3, i => H.l(78 + 12 * i, 40, 78 + 12 * i, i === 1 ? 154 : 104, 'lio pun')).join('') + pozo(90, 118) + tinta(42, 146, 'Siena') + H.t(38, 72, 'sin sombra', 's ho'), 'siena')
        + H.f(camp * v.va, H.p('M259 152 L265 151 L286 160 L281 163 Z', 'negro') + H.p('M259 151 L265 153 L286.5 95 L280.5 93 Z', 'tronco') + H.l(272, 40, 272, 92, 'lio pun') + H.l(284, 40, 284, 157, 'lio pun') + H.l(296, 40, 296, 162, 'lio pun') + tinta(277, 180, 'Alejandría', 's') + H.f(1 - v.q, H.t(250, 112, 'sombra', 's ho', 'end'), 'somb'), 'alej')
        + H.f(camp * v.di, H.p(`M112 ${D1(TY(112) + 10)} ${lista(15, i => `L${112 + 10 * (i + 1)} ${D1(TY(112 + 10 * (i + 1)) + 10)}`).join(' ')}`, 'lin') + tinta(178, 162, '5 000 estadios', 's'), 'camino')
        + H.f(v.q, H.r(128, 60, 108, 52, 'negro', 8) + H.t(182, 82, '¿y la Tierra', 's ho') + H.t(182, 100, 'entera?', 's ho'), 'duda')
        + H.f(v.gl, globo(112, 92, 62) + cuna(112, 92, 62, 0, 7.2 + 352.8 * v.vu, 'velo2') + lista(50, i => (i * 7.2 <= 7.2 + 352.8 * v.vu ? H.l(...punto(112, 92, 62, i * 7.2), ...punto(112, 92, 70, i * 7.2), i < 2 ? 'lio fino' : 'li') : '')).join('') + H.f(v.an, cuna(112, 92, 74, 0, 7.2, 'oro') + H.t(132, 16, '7.2°', 'ho', 'start'), 'ang') + H.f(v.to, H.t(262, 72, 'la vuelta entera', 's hm') + H.t(262, 96, '250 000', 'b hl') + H.t(262, 114, 'estadios', 's hl'), 'total'), 'globo');
    },
  };
  // Dos varas al mismo sol: la sombra es siempre dos tercios de la altura. a1, a2: alturas; s2: sombra que se arrastra.
  const vara = (x, y, a, s, cls, k) => H.f(1, H.p(`M${D1(x - 2)} ${y} H${D1(x + 2)} L${D1(x + 3 + s)} ${y + 9} H${D1(x - 6 + s)} Z`, 'negro') + H.r(x - 3, y - a, 6, a, cls, 2) + H.r(x - 3, y - a, 2, a, 'velo2', 1), k);
  M['nr-rz-sombras'] = {
    alto: 176, v: { s: 1, h: 6, t1: 'vara', t2: 'columna', pr: 0 },
    mandos: { s: { et: 'Sombra larga', min: 1, max: 9, paso: 1, cara: 'h', en: v => [176 + 14 * v.s, 154], de: x => (x - 176) / 14 } },
    calc: v => ({ ok: 3 * v.s === 2 * v.h }),
    dib(v, K, c) {
      const u = 14, y = 146, justo = Math.abs(v.s - v.h * 2 / 3) < 0.06;
      return H.noche(176) + sol(36, 28, 11) + H.suelo(y, 176, 'barro') + vara(56, y, 3 * u, 2 * u, 'barro', 'corta') + H.l(56, y - 3 * u, 56 + 2 * u, y + 3, 'lio pun') + H.t(44, y - 14, '3', 'ho', 'end') + tinta(72, y + 25, '2')
        + H.f(v.h > 0.1 ? 1 : 0, vara(176, y, v.h * u, v.s * u, 'papel', 'larga') + H.t(164, y - v.h * u / 2, D1(v.h), 'ho', 'end') + H.l(176, y - v.h * u, 176 + v.h * u * 2 / 3, y + 3, 'lio pun') + H.t(200 + 14 * Math.max(v.s, v.h * 2 / 3), y - 6, R(v.s), justo ? 'hl' : 'hr'), 'dos')
        + H.f(v.pr, H.t(258, 30, '3 es a 2', 's hm') + H.t(258, 48, `como ${D1(v.h)} es a ${R(v.s)}`, 's hm'), 'lectura');
    },
    lee: (v, c) => `$${T(3, 2)} ${c.ok ? '=' : '\\neq'} ${T(D1(v.h), v.s)}$`,
    dice: (v, c) => (c.ok ? 'La sombra llega justo donde termina el rayo de sol.' : 3 * v.s < 2 * v.h ? 'El rayo cae más lejos: la sombra es más larga.' : 'La sombra se pasó del rayo de sol.'),
  };
  // Producto cruzado: dos losas de la misma área. a × d arriba, b × c abajo.
  M['nr-rz-losas'] = {
    alto: 172, v: { a: 4, d: 9, b: 6, x: 2, ta: '4 · 9', dos: 1, ej: 0 },
    mandos: { x: { et: 'El número que falta', min: 1, max: 12, paso: 1, cara: 'h', en: v => [96 + 17 * v.x, 90 + 6 * v.b], de: x => (x - 96) / 17 } },
    calc: v => ({ s: v.a * v.d - v.b * v.x }),
    dib(v, K, c) {
      const u = 17, celdas = (x0, y0, w, h, cls, k) => H.f(1, lista(R(h), j => lista(Math.ceil(w - 0.02), i => H.r(x0 + i * u + 0.8, y0 + j * 12 + 0.8, Math.min(1, w - i) * u - 1.6, 10.4, cls, 2)).join('')).join(''), k);
      return H.noche(172) + celdas(96, 18, v.d, v.a, 'oro', 'arriba') + H.t(84, 42, `${R(v.a)} · ${R(v.d)}`, 'ho', 'end') + H.t(84, 64, R(v.a * v.d), 'b ho', 'end')
        + H.f(v.dos, celdas(96, 90, v.x, v.b, c.s < -0.01 ? 'rojo' : 'azul', 'abajo') + H.t(84, 114, `${R(v.b)} · ${R(v.x)}`, 'ha', 'end') + H.t(84, 136, R(v.b * v.x), 'b ha', 'end'), 'losa2');
    },
    lee: (v, c) => `$${v.b} \\cdot ${v.x} = ${v.b * v.x}$`,
    dice: (v, c) => (c.s === 0 ? 'Las dos losas tienen los mismos cuadros.' : c.s > 0 ? `A la losa azul le faltan ${c.s} cuadros.` : `A la losa azul le sobran ${-c.s} cuadros.`),
  };
  // Caravana: días contra estadios, sobre una recta que sale de cero.
  const camello = (x, y, s = 1) => H.g(x, y, s, H.e(0, 1, 22, 3, 'sombra') + H.p('M-15 0 L-14 -18 M-9 0 L-9 -18 M8 0 L8 -18 M14 0 L13 -18', 'lin') + H.r(-16, -20, 4, 20, 'barro2', 1) + H.r(-9, -20, 4, 20, 'barro', 1) + H.r(6, -20, 4, 20, 'barro', 1) + H.r(12, -20, 4, 20, 'barro2', 1) + H.p('M-18 -20 Q-20 -32 -8 -32 Q-2 -46 6 -32 Q16 -32 17 -22 Q24 -22 24 -38 L32 -39 Q33 -34 27 -33 Q28 -16 16 -17 Z', 'barro') + H.r(-6, -34, 14, 9, 'rojo2', 2) + H.c(28, -37, 1, 'negro'), 0, 'camello');
  M['nr-rz-camino'] = {
    alto: 184, v: { d: 10, ra: 0, li: 1 },
    mandos: { d: { et: 'Días de viaje', min: 5, max: 50, paso: 5, cara: 'xy', en: v => [56 + 5 * v.d, 150 - 2.4 * v.d], de: x => (x - 56) / 5 } },
    calc: v => ({ e: 100 * v.d }),
    dib(v, K, c) {
      const x = 56 + 5 * v.d, y = 150 - 2.4 * v.d;
      return H.noche(184) + lista(5, i => H.l(56, 126 - 24 * i, 316, 126 - 24 * i, 'li pun') + H.t(50, 130 - 24 * i, mil(1000 * (i + 1)), 's hm', 'end')).join('') + H.l(56, 22, 56, 150, 'lib fino') + H.l(56, 150, 322, 150, 'lib fino') + lista(5, i => H.t(106 + 50 * i, 166, 10 * (i + 1), 's hm')).join('') + H.t(322, 181, 'días', 's hm', 'end') + H.t(64, 18, 'estadios', 's hm', 'start')
        + H.f(v.li, H.l(56, 150, 306, 30, 'lia'), 'recta') + H.l(x, y, x, 150, 'lio pun') + H.l(56, y, x, y, 'lio pun') + H.c(x, y, 5, 'oro') + camello(Math.min(300, x), 150, 0.62) + H.t(Math.min(230, Math.max(110, x - 40)), Math.max(16, y - 18), mil(c.e), 'b ho');
    },
    lee: (v, c) => `$${milT(c.e)} \\div ${R(v.d)} = 100$`,
    dice: (v, c) => `En ${R(v.d)} días, la caravana recorre ${mil(c.e)} estadios.`,
  };
  // Copiar 24 rollos: escribas por días, siempre el mismo rectángulo.
  M['nr-rz-rollos'] = {
    alto: 184, v: { e: 2, d: 12, li: 0 },
    mandos: { d: { et: 'Días', min: 1, max: 12, paso: 1, cara: 'v', en: v => [52 + 28 * v.e, 144 - 10.5 * v.d], de: (x, y) => (144 - y) / 10.5 } },
    calc: v => ({ t: v.e * v.d }),
    dib(v, K, c) {
      const e = Math.max(1, v.e), n = Math.abs(c.t - 24) < 1.4 ? 24 : R(c.t), curva = lista(23, i => { const q = 2 + i * 0.3; return `${D1(52 + 28 * q)} ${D1(144 - 10.5 * 24 / q)}`; });
      return H.noche(184) + H.l(52, 12, 52, 144, 'lib fino') + H.l(52, 144, 326, 144, 'lib fino') + lista(Math.ceil(e - 0.02), i => lista(Math.ceil(v.d - 0.02), j => H.r(53 + 28 * i, 144 - 10.5 * (j + 1) + 1, 26 * Math.min(1, e - i), 8.5, n > 24 ? 'rojo' : 'oro', 3) + H.r(53 + 28 * i, 144 - 10.5 * (j + 1) + 1, 3, 8.5, 'barro2', 2)).join('')).join('')
        + H.f(v.li, H.p(`M${curva.join(' L')}`, 'lil pun'), 'curva') + lista(8, i => H.f(i < e - 0.5 ? 1 : 0, nom(H.persona(66 + 28 * i, 180, 0.42, { tela: i % 3 + 1, piel: i % 2 ? 2 : 3, pelo: i % 3 ? 'corto' : 'barba', mano: [13, -34] }), `esc${i}`), `pers${i}`)).join('')
        + H.t(44, 42, R(v.d), 'b ho', 'end') + H.t(44, 58, 'días', 's hm', 'end') + H.t(44, 106, n, `b ${n === 24 ? 'hl' : 'hr'}`, 'end') + H.t(44, 122, 'rollos', 's hm', 'end');
    },
    lee: (v, c) => `$${R(v.e)} \\cdot ${R(v.d)} = ${c.t}$`,
    dice: (v, c) => (c.t === 24 ? 'Los 24 rollos quedan copiados, ni uno más.' : c.t < 24 ? `Copian ${c.t} rollos: faltan ${24 - c.t}.` : `Copiarían ${c.t} rollos, y solo hay 24.`),
  };
  // Taxi: 4 mil al subir y 2 mil por kilómetro. No pasa por el cero.
  M['nr-rz-taxi'] = {
    alto: 184, v: { k: 5 },
    mandos: { k: { et: 'Kilómetros', min: 1, max: 12, paso: 1, cara: 'xy', en: v => [50 + 22 * v.k, 129.2 - 8.4 * v.k], de: x => (x - 50) / 22 } },
    calc: v => ({ p: 4 + 2 * v.k }),
    dib(v, K, c) {
      const x = 50 + 22 * v.k, y = q => 146 - 4.2 * q;
      return H.noche(184) + H.l(50, 14, 50, 146, 'lib fino') + H.l(50, 146, 326, 146, 'lib fino') + H.l(50, y(4), 314, y(28), 'lia') + H.c(50, y(4), 4, 'azul') + H.t(56, y(4) + 14, '4 mil al subir', 's ha', 'start') + H.l(x, y(c.p), x, 146, 'lio pun') + H.r(x - 5, y(c.p), 10, 4.2 * c.p, 'oro', 2) + H.r(x - 5, y(4), 10, 16.8, 'fuego', 2)
        + H.t(Math.max(120, x - 30), y(c.p) - 8, `${R(c.p)} mil`, 'b ho', 'end') + H.carro(x, 182, 0.42).replace(/<path class="hi faro"[^>]*>/, '');
    },
    lee: (v, c) => `$4 + 2 \\cdot ${R(v.k)} = ${R(c.p)}$`,
    dice: (v, c) => `${R(v.k)} km cuestan ${R(c.p)} mil: cada kilómetro sale a ${D2(c.p / v.k)} mil.`,
  };
  // La Tierra: cuántas tajadas de 7.2 grados caben en la vuelta.
  M['nr-rz-tierra'] = {
    alto: 184, v: { n: 1 },
    mandos: { n: { et: 'Tajadas de 7.2 grados', min: 1, max: 50, paso: 1, cara: 'xy', en: v => punto(110, 92, 70, 7.2 * v.n), de: (x, y) => { const g = (Math.atan2(x - 110, 92 - y) * 180 / Math.PI + 360) % 360; return g < 3.6 ? 50 : g / 7.2; } } },
    calc: v => ({ g: 7.2 * v.n, e: 5000 * v.n }),
    dib: (v, K, c) => H.noche(184) + globo(110, 92, 58) + cuna(110, 92, 58, 0, c.g, 'faro') + cuna(110, 92, 58, 0, 7.2, 'oro') + lista(R(v.n) + 1, i => H.l(...punto(110, 92, 58, 7.2 * i), ...punto(110, 92, 64, 7.2 * i), 'lio fino')).join('') + H.t(262, 40, 'ángulo', 's hm') + H.t(262, 62, `${D1(c.g)}°`, 'b ho') + H.t(262, 100, 'camino', 's hm') + H.t(262, 122, mil(c.e), 'b hl') + H.t(262, 138, 'estadios', 's hm'),
    lee: (v, c) => `$${T('5\\,000', '7.2^\\circ')} = ${T(milT(c.e), `${D1(c.g)}^\\circ`)}$`,
    dice: (v, c) => (v.n === 50 ? 'Vuelta completa: 50 tajadas iguales.' : `${R(v.n) === 1 ? 'Va 1 tajada' : `Van ${R(v.n)} tajadas`}. La vuelta completa son 360 grados.`),
  };
  const engrane = (x, y, q, n, g, cls, k) => H.g(x, y, 1, lista(n, i => H.p(`M${D2(q * Math.cos((i - 0.26) * 2 * Math.PI / n))} ${D2(q * Math.sin((i - 0.26) * 2 * Math.PI / n))} L${D2((q + 6) * Math.cos((i - 0.14) * 2 * Math.PI / n))} ${D2((q + 6) * Math.sin((i - 0.14) * 2 * Math.PI / n))} L${D2((q + 6) * Math.cos((i + 0.14) * 2 * Math.PI / n))} ${D2((q + 6) * Math.sin((i + 0.14) * 2 * Math.PI / n))} L${D2(q * Math.cos((i + 0.26) * 2 * Math.PI / n))} ${D2(q * Math.sin((i + 0.26) * 2 * Math.PI / n))} Z`, cls)).join('') + H.c(0, 0, q + 0.6, cls) + H.c(0, 0, q * 0.62, 'velo') + H.c(0, 0, 4, 'negro') + H.c(q * 0.42, 0, 3.4, 'papel'), g, k);
  M['nr-rz-v2'] = hisVueltas([
    (K, v) => H.suelo(140, 180) + H.p('M30 46 Q32 28 54 32 Q66 16 86 28 Q110 24 108 46 Z', 'gris') + H.p('M66 48 L52 82 H66 L54 116 L86 72 H70 L82 48 Z', 'luna') + H.persona(270, 164, 0.95, { tela: 1, mano: [16, -56] }) + H.f(v.t, H.p('M130 84 Q142 100 130 116 M150 74 Q168 100 150 126 M172 64 Q194 100 172 136', 'lia'), 'onda') + H.t(200, 30, '3 segundos = 1 km', 'ho'),
    () => H.r(30, 78, 150, 34, 'vidrio', 5) + H.r(34, 82, 74, 26, 'azul', 3) + lista(8, i => H.c(44 + (i % 4) * 18, 89 + (i % 2) * 12, 3, 'papel')).join('') + H.r(108, 76, 9, 38, 'gris2', 2) + H.r(116, 90, 100, 10, 'gris', 3) + H.r(214, 74, 9, 42, 'gris', 3) + H.r(14, 90, 18, 10, 'gris', 2) + H.l(284, 95, 234, 95, 'lio') + H.p('M242 88 L234 95 L242 102', 'lio') + H.t(170, 146, 'mitad de espacio, doble de presión', 'ho'),
    (K, v) => engrane(116, 96, 46, 24, 90 * v.t, 'oro', 'grande') + engrane(196, 96, 23, 12, -180 * v.t + 15, 'azul', 'chica') + H.t(116, 168, '24 dientes · 1 vuelta', 's ho') + H.t(256, 58, '12 dientes', 's ha') + H.t(262, 76, '2 vueltas', 's ha'),
    () => H.r(20, 156, 300, 5, 'barro2', 2) + retrato(40, 86, 1.1, 1.1, 'foto1') + retrato(150, 30, 2.05, 2.05, 'foto2') + H.t(62, 74, '4 × 6', 'ho') + H.t(272, 100, '8 × 12', 'ho'),
  ]);

  xpNarra('alg-12e', {
    historia: simMira('nr-rz-erato', 'Esta es la historia de alguien que midió la Tierra con **una sombra**.', {}, [
      ['Hacia el 240 a. C., Eratóstenes está a cargo de la gran biblioteca de Alejandría, en Egipto.', {}],
      ['Cuentan que supo algo raro: en Siena, al sur, un día de junio el Sol ilumina el fondo de un pozo.', { li: 0, po: 1 }],
      ['Allá, a mediodía, nada da sombra. Pero en Alejandría, ese mismo día, una vara sí.', { va: 1 }],
      ['Entre las dos ciudades hay unos 5 000 estadios, la medida de los griegos.', { di: 1 }],
      ['¿Se puede saber cuánto mide la Tierra entera con ese pedacito?', { q: 1 }],
    ], 'Sí, si el pedacito y la vuelta entera guardan la **misma razón**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-rz-sombras', 'A cierta hora, una vara de **3** codos da una sombra de **2**. Al lado hay una columna de **6** codos. Arrastra su sombra.',
      { v: { s: 1, h: 6 }, hasta: c => c.ok, sol: { s: 4 }, predice: { q: '¿Cuánto mide esa sombra?', ops: ['5 codos', '4 codos', '9 codos'], bien: 1, porque: 'La columna mide el doble y su sombra también. Sumar 3 daría 5: no.' } }, 'El Sol es el mismo: altura y sombra van siempre $3 : 2$.')),
    ideas: [
      ['Dos razones iguales', ['rz-sombras'],
        simMira('nr-rz-sombras', 'Cuando dos razones valen lo mismo, forman una **proporción**.', { s: 2, h: 3, pr: 0 }, [
          ['Dos varas iguales dan sombras iguales. Hasta aquí, nada nuevo.', {}, `$${T(3, 2)} = ${T(3, 2)}$`],
          ['Si una mide el doble, su sombra también.', { h: 6, s: 4 }, `$${T(3, 2)} = ${T(6, 4)}$`],
          ['Se lee: 3 es a 2 como 6 es a 4.', { pr: 1 }, `$${T(3, 2)} = ${T(6, 4)}$`],
          ['Con el triple pasa igual. Las dos razones valen 1.5.', { h: 9, s: 6 }, '$3 \\div 2 = 9 \\div 6 = 1.5$'],
          ['Si una sombra no cumple, algo se midió mal, o el Sol ya se movió.', { s: 4 }, `$${T(3, 2)} \\neq ${T(9, 4)}$`],
        ], '**Proporción**: dos razones iguales. Lo que multiplica a una, multiplica a la otra.'),
        simHaz('nr-rz-sombras', 'Ahora mide otra: una columna de **7.5** codos, a la misma hora. La vara sigue en 3 a 2. ¿Hasta dónde llega **la sombra**?',
          { v: { s: 1, h: 7.5 }, hasta: c => c.ok, sol: { s: 5 }, predice: { q: 'La sombra mide…', ops: ['5 codos', '6.5 codos', '15 codos'], bien: 0, porque: '7.5 es 3 por 2.5. Y 2 por 2.5 da 5. El 6.5 sale de sumar.' } }, 'El factor puede ser decimal: aquí todo se multiplica por **2.5**.')],
      ['Multiplicar en cruz', ['rz-cruzados', 'rz-balanza-prop'],
        simMira('nr-rz-losas', 'Hay un atajo para hallar el número que falta: los **productos cruzados**.', { a: 3, d: 4, b: 2, x: 6, dos: 0 }, [
          ['En 3 sobre 2 igual a 6 sobre 4, multiplica en cruz: 3 por 4 da 12.', {}, `$${T(3, 2)} = ${T(6, 4)} \\quad 3 \\cdot 4 = 12$`],
          ['Y 2 por 6 también da 12. En una proporción, siempre coinciden.', { dos: 1 }, '$2 \\cdot 6 = 12$'],
          ['Ahora falta uno: 4 es a 6 como x es a 9.', { a: 4, d: 9, b: 6, x: 3 }, `$${T(4, 6)} = ${T('x', 9)}$`],
          ['Un producto está completo: 4 por 9, 36. El otro también debe dar 36.', {}, '$6 \\cdot x = 36$'],
          ['Entonces x es 36 entre 6. Esa es la que cuadra.', { x: 6 }, '$x = 36 \\div 6 = 6$'],
        ], 'En una proporción, los **productos cruzados** son iguales.'),
        xpLazo('ari-fracciones-2', simHaz('nr-rz-losas', 'Resuelve $\\tfrac{5}{4} = \\tfrac{x}{8}$. La losa dorada es $5 \\cdot 8$. Estira la azul, que es $4 \\cdot x$, hasta que tengan **los mismos cuadros**.',
          { v: { a: 5, d: 8, b: 4, x: 2 }, hasta: c => c.s === 0, sol: { x: 10 }, predice: { q: '¿Cuánto vale x?', ops: ['9', '10', '40'], bien: 1, porque: '5 · 8 = 40, y 40 ÷ 4 = 10. El 9 sale de sumar 4 arriba y abajo.' } }, 'El que falta: multiplica los dos que se cruzan y **divide** entre el que queda.'))],
      ['Crecen juntas', ['rz-tabla-directa', 'rz-recta-origen'],
        simMira('nr-rz-camino', 'Cuentan que la distancia a Siena se sabía por las **caravanas**: 100 estadios cada día.', { d: 10 }, [
          ['En 10 días, 1 000 estadios.', {}, '$1\\,000 \\div 10 = 100$'],
          ['Con el doble de días, el doble de camino.', { d: 20 }, '$2\\,000 \\div 20 = 100$'],
          ['Con el triple, el triple. La división da siempre 100: es la constante.', { d: 30 }, '$3\\,000 \\div 30 = 100$'],
          ['Eso es proporción directa. Su dibujo es una recta que sale del cero.', { d: 5 }, '$y = 100 \\cdot x$'],
        ], '**Directa**: si una se duplica, la otra también. El **cociente** no cambia.'),
        simHaz('nr-rz-camino', 'La caravana avanza **100 estadios** por día. Llévala por la recta hasta Siena, a **5 000** estadios.',
          { v: { d: 15 }, hasta: c => c.e === 5000, sol: { d: 50 }, predice: { q: '¿Cuántos días tarda?', ops: ['500', '5', '50'], bien: 2, porque: 'Se divide entre la constante: 5 000 ÷ 100 = 50 días.' } }, 'Con la **constante** se va y se vuelve: días · 100, o estadios ÷ 100.')],
      ['Una sube y la otra baja', ['rz-tabla-inversa', 'rz-llaves-tanque'],
        simMira('nr-rz-rollos', 'En la biblioteca hay que copiar **24 rollos**. Cada escriba copia uno por día.', { e: 2, d: 12 }, [
          ['Dos escribas tardan 12 días.', {}, '$2 \\cdot 12 = 24$'],
          ['Con el doble de escribas, la mitad de los días.', { e: 4, d: 6 }, '$4 \\cdot 6 = 24$'],
          ['Con seis, solo 4 días. El rectángulo cambia de forma, no de tamaño.', { e: 6, d: 4 }, '$6 \\cdot 4 = 24$'],
          ['Eso es proporción inversa: lo que no cambia es el producto.', { li: 1 }, '$x \\cdot y = 24$'],
        ], '**Inversa**: si una se duplica, la otra se reduce a la mitad. El **producto** no cambia.'),
        xpLazo('ari-operar-3', simHaz('nr-rz-rollos', 'Llegan más y ahora son **8 escribas** para los mismos 24 rollos. Baja los **días** hasta que alcance justo.',
          { v: { e: 8, d: 12 }, hasta: c => c.t === 24, sol: { d: 3 }, predice: { q: 'Dos tardaban 12 días. ¿Y ocho?', ops: ['48 días', '3 días', '6 días'], bien: 1, porque: 'Son 4 veces más manos: 4 veces menos días. 8 · 3 = 24.' } }, 'Más manos, **menos** días. Pregúntate siempre hacia dónde va.'))],
    ],
    aparece: simMira('nr-rz-v2', 'Directas e inversas te rodean, aunque nadie las **nombre**.', { t: 0 }, [
      ['El trueno tarda unos 3 segundos por cada kilómetro. Cuentas 6: cayó a unos 2.', { t: 1 }, '$6 \\div 3 = 2\\,\\text{km}$'],
      ['Tapa una jeringa y empuja: con la mitad de espacio, el aire aprieta el doble. Inversa.', { s: 1 }],
      ['Dos engranajes: el de la mitad de dientes da el doble de vueltas.', { s: 2, t: 2 }, '$24 \\cdot 1 = 12 \\cdot 2$'],
      ['Ampliar una foto es directa: ancho y alto crecen juntos.', { s: 3 }, `$${T(4, 6)} = ${T(8, 12)}$`],
    ], 'Pregunta clave: si una se **duplica**, ¿qué hace la otra?'),
    error: simHaz('nr-rz-taxi', 'Error común: creer que todo lo que crece es proporcional. Un taxi cobra **4 mil** al subir y **2 mil** por km. Lleva el taxi hasta **10 km**.',
      { hasta: (c, v) => v.k === 10, sol: { k: 10 }, predice: { q: 'Si 5 km cuestan 14 mil, 10 km cuestan…', ops: ['28 mil', '24 mil', '19 mil'], bien: 1, porque: 'Los 4 mil de subir se pagan una sola vez: 4 + 2 · 10 = 24.' } }, 'La recta no sale del **cero**: doble de camino, pero no doble de precio.'),
    problema: simHaz('nr-rz-tierra', 'Eratóstenes midió la sombra: **7.2°**. A ese pedazo de la Tierra le tocan **5 000** estadios. Recorre la vuelta entera.',
      { hasta: (c, v) => v.n === 50, sol: { n: 50 }, predice: { q: '¿Cuánto mide toda la vuelta, 360°?', ops: ['36 000', '250 000', '1 800 000'], bien: 1, porque: '360 ÷ 7.2 = 50 pedazos, y 50 · 5 000 = 250 000 estadios.' } }, 'Directa: $\\tfrac{5\\,000}{7.2} = \\tfrac{C}{360}$. El ángulo y el camino crecen juntos.'),
    final: simMira('nr-rz-erato', 'Volvamos a la sombra. Con ella, **Eratóstenes** le dio la vuelta al mundo sin salir de Egipto.', { li: 0, gl: 1 }, [
      ['El ángulo entre las dos ciudades es 1 parte de 50 de la circunferencia.', { an: 1 }, `$${T('7.2', '360')} = ${T(1, 50)}$`],
      ['Entonces la vuelta entera son 50 caminos de Alejandría a Siena.', { vu: 1 }, '$50 \\cdot 5\\,000$'],
      ['Le dio 250 000 estadios.', { to: 1 }, '$250\\,000$'],
      ['No sabemos cuánto medía su estadio. Según cuál se use, salen entre 39 000 y 46 000 kilómetros.', {}],
      ['La medida actual es de unos 40 000. Con una vara, un pozo y una proporción.', { an: 0 }],
    ], 'Un pedazo bien medido y una **proporción** alcanzan para el planeta entero.'),
    cierre: 'Directa: el cociente no cambia. Inversa: el producto no cambia.',
  });

  // ======================================================================================= 3 · las raciones de Shackleton
  const caja = (x, y, s, k, t = '') => H.g(x, y, s, H.r(-16, -24, 32, 24, 'barro', 2) + H.r(-16, -24, 32, 5, 'barro2', 2) + H.r(-16, -5, 32, 5, 'barro2', 2) + H.r(-16, -24, 4, 24, 'barro2') + H.r(12, -24, 4, 24, 'barro2') + (t ? tinta(0, -9, t, 's') : ''), 0, k);
  const marino = (x, y, s, i, k = 'mar', mano) => nom(H.persona(x, y, s, { tela: i % 3 + 1, piel: i % 4 === 3 ? 2 : 1, pelo: i % 5 === 2 ? 'barba' : 'gorro', mano: mano || [13, -30] }), `${k}${i}`);
  const perro = (x, y, s, k) => H.g(x, y, s, H.e(0, 1, 17, 2.4, 'sombra') + H.r(-13, -10, 3.6, 10, 'gris', 1) + H.r(-7, -10, 3.6, 10, 'gris', 1) + H.r(5, -10, 3.6, 10, 'gris', 1) + H.r(10, -10, 3.6, 10, 'gris', 1) + H.p('M-15 -18 Q-24 -28 -18 -30 Q-14 -28 -12 -21 Z', 'papel') + H.e(0, -14, 15, 7, 'papel') + H.p('M9 -16 L13 -30 L17 -25 L21 -30 L22 -23 L29 -19 L27 -14 L16 -11 Z', 'papel') + H.c(21, -20.5, 1.2, 'negro') + H.c(28.4, -18, 1.4, 'negro') + H.r(6, -21, 4, 13, 'rojo', 2), 0, k);
  const iglu = (x, y, s, k, cls = 'verde') => H.g(x, y, s, H.p('M-26 0 L0 -40 L26 0 Z', cls) + H.p('M0 -40 L26 0 H10 Z', 'velo') + H.p('M-7 0 L0 -16 L7 0 Z', 'negro'), 0, k);
  const endurance = (x, y, s, rot) => H.g(x, y, s, H.r(-34, -92, 3, 78, 'tronco') + H.r(0, -100, 3, 86, 'tronco') + H.r(32, -88, 3, 74, 'tronco') + H.l(-46, -74, -20, -74, 'lig') + H.l(-46, -54, -20, -54, 'lig') + H.l(-12, -82, 15, -82, 'lig') + H.l(-12, -60, 15, -60, 'lig') + H.l(1, -100, 66, -18, 'li') + H.l(-32, -92, 1, -76, 'li') + H.l(-56, -18, -33, -90, 'li') + H.p('M-60 -20 H72 L52 8 H-50 Z', 'barro2') + H.p('M-60 -20 H72 L69 -14 H-58 Z', 'papel') + H.r(-22, -30, 28, 11, 'gris', 1), rot, 'endurance');
  const hielo = (y, alto) => H.p(`M0 ${y} L26 ${y - 6} L60 ${y + 2} L108 ${y - 5} L150 ${y + 1} L204 ${y - 6} L252 ${y + 2} L300 ${y - 4} L340 ${y} V${alto - 14} Q340 ${alto} 326 ${alto} H14 Q0 ${alto} 0 ${alto - 14} Z`, 'nieve');

  M['nr-rz-hielo'] = {
    ...quieta, alto: 184, v: { ba: 1, ge: 0, co: 0, q: 0, mar: 0, bo: 0, re: 0 },
    dib: v => H.noche(184, { luna: [306, 26] }) + H.f(1 - v.mar, H.f(v.ba, endurance(170, 116, 1, -4 - 10 * v.ge), 'barcoH') + hielo(112, 184) + H.f(v.ba, H.p('M96 122 L118 96 L136 122 Z M208 124 L228 90 L250 122 Z', 'vidrio') + H.p('M118 96 L136 122 H126 Z M228 90 L250 122 H238 Z', 'velo'), 'bloques')
        + H.f(v.ge, lista(28, i => marino(24 + (i % 14) * 22.4, 150 + 26 * Math.floor(i / 14), 0.34, i)).join(''), 'hombres'), 'banquisa')
      + H.f(v.co, H.r(18, 14, 150, 74, 'papel', 5) + H.r(18, 14, 5, 74, 'gris', 2) + tinta(96, 36, '28 hombres') + tinta(96, 56, 'raciones completas:', 's') + tinta(96, 78, '56 días', 'b'), 'lista')
      + H.f(v.q, H.t(250, 34, '¿para cuánto', 's ho') + H.t(250, 50, 'alcanza?', 's ho'), 'duda')
      + H.f(v.mar, H.p('M0 96 L30 60 L58 84 L92 40 L128 78 L150 104 V140 H0 Z', 'piedra2') + H.p('M92 40 L104 54 L92 60 L80 54 Z M30 60 L40 70 L28 74 L20 72 Z', 'nieve') + H.r(0, 116, 340, 54, 'agua2') + H.p('M0 116 Q40 110 80 116 T160 116 T240 116 T340 116 V126 H0 Z', 'agua') + H.p('M0 170 H340 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + lista(22, i => marino(10 + (i % 11) * 12.6, 114 + 12 * Math.floor(i / 11), 0.24, i, 'isla')).join('') + H.t(76, 28, 'isla Elefante', 's hm')
        + H.f(v.bo, H.g(180 + 100 * v.bo, 140, 1, H.p('M-28 -10 H28 L20 4 H-20 Z', 'papel') + H.r(-1, -46, 2.4, 38, 'tronco') + H.p('M3 -44 L22 -14 H3 Z', 'barro') + lista(6, i => H.c(-20 + i * 7.4, -13, 3, i % 2 ? 'azul' : 'oro')).join(''), 0, 'caird') + H.t(262, 164, 'seis hombres', 's hm'), 'bote')
        + H.f(v.re, H.g(224, 140, 0.8, H.p('M-48 -16 H50 L40 6 H-40 Z', 'gris2') + H.r(-20, -34, 34, 18, 'papel', 2) + H.r(-6, -58, 11, 26, 'rojo', 1) + H.c(4, -70, 8, 'gris') + H.c(16, -80, 6, 'gris') + H.r(-46, -13, 94, 3, 'papel'), 0, 'yelcho') + H.t(296, 88, '30 de agosto', 's hm') + H.t(296, 104, 'de 1916', 's hm'), 'rescate'), 'marH'),
  };
  // 910 libras entre siete perros.
  M['nr-rz-perros'] = {
    alto: 176, v: { p: 60 },
    mandos: { p: { et: 'Libras por perro', min: 60, max: 160, paso: 10, cara: 'v', en: v => [316, 138 - 0.72 * v.p], de: (x, y) => (138 - y) / 0.72 } },
    calc: v => ({ s: 910 - 7 * v.p }),
    dib: v => H.noche(176) + hielo(146, 176) + lista(7, i => H.r(22 + 40 * i, 138 - 0.72 * v.p, 26, 0.72 * v.p - 14, 'barro', 4) + H.r(22 + 40 * i, 138 - 0.72 * v.p, 26, 5, 'barro2', 3) + perro(35 + 40 * i, 162, 0.78, `perro${i}`)).join('') + H.l(18, 138 - 0.72 * v.p, 300, 138 - 0.72 * v.p, 'lil pun') + H.t(20, 20, `${R(v.p)} libras cada uno`, 'ho', 'start'),
    lee: v => `$7 \\cdot ${R(v.p)} = ${7 * R(v.p)}$`,
    dice: (v, c) => (c.s === 0 ? 'La carga completa queda repartida.' : c.s > 0 ? `Llevan ${910 - c.s} libras. Quedan ${c.s} en el trineo.` : `Eso suma ${910 - c.s} libras, y solo hay 910.`),
  };
  // Cajas de galletas: 300 en cada una. f1, f2, f3: renglones de la tabla.
  M['nr-rz-cajas'] = {
    alto: 172, v: { k: 2, f1: 0, f2: 0, f3: 0, x: 0 },
    mandos: { k: { et: 'Cajas', min: 1, max: 9, paso: 1, cara: 'h', en: v => [16 + 34 * v.k, 40], de: x => (x - 16) / 34 } },
    calc: v => ({ g: 300 * v.k }),
    dib(v, K, c) {
      const tabla = H.f(v.f1, H.r(168, 14, 158, 82, 'papel', 5) + tinta(196, 34, 'cajas', 's') + tinta(276, 34, 'galletas', 's') + tinta(196, 52, '2') + tinta(276, 52, '600'), 'fila1') + H.f(v.f2, tinta(196, 70, '1') + tinta(276, 70, '300'), 'fila2') + H.f(v.f3, tinta(196, 88, '5') + tinta(276, 88, '1 500'), 'fila3') + H.f(v.x, H.r(168, 76, 158, 20, 'velo2', 4) + tinta(196, 88, '5') + tinta(276, 88, 'x'), 'filaX');
      return H.noche(172) + hielo(138, 172) + lista(9, i => H.f(i < v.k - 0.5 ? 1 : 0, caja(33 + 34 * i, 140, 0.98, `caja${i}`, '300'), `cj${i}`)).join('') + (v.f1 + v.x > 0.01 ? tabla : H.l(16 + 34 * v.k, 52, 16 + 34 * v.k, 140, 'lil pun')) + tinta(170, 163, `${mil(c.g)} galletas`);
    },
    lee: (v, c) => `$${R(v.k)} \\cdot 300 = ${milT(c.g)}$`,
    dice: (v, c) => (c.g === 2100 ? 'Justo: 2 100 galletas.' : c.g < 2100 ? `Van ${mil(c.g)} galletas. Faltan ${mil(2100 - c.g)}.` : `Van ${mil(c.g)}: son más de las que piden.`),
  };
  // Si los hombres se duplican, ¿qué hace lo otro? a: comida, b: días, c: temperatura.
  M['nr-rz-doble'] = {
    ...quieta, alto: 180, v: { d: 0, a: 1, b: 0, c: 0 },
    dib(v) {
      const tit = (t, cls) => H.t(250, 30, t, cls);
      return H.noche(180) + hielo(146, 180) + lista(8, i => H.f(i < 4 ? 1 : v.d, marino(26 + (i % 4) * 32, i < 4 ? 164 : 124, 0.8, i), `m${i}`)).join('') + H.t(76, 30, v.d > 0.5 ? '8 hombres' : '4 hombres', 'ho') + H.p('M156 92 H176 M168 84 L176 92 L168 100', 'lib')
        + H.f(v.a, tit('comida por día', 'hm') + lista(4, i => H.f(i < 2 ? 1 : v.d, caja(226 + (i % 2) * 48, i < 2 ? 150 : 124, 1.2, `co${i}`), `cc${i}`)).join('') + H.f(v.d, H.t(250, 62, 'el doble', 'b hl'), 'ra'), 'casoA')
        + H.f(v.b, tit('días que dura', 'hm') + lista(6, i => H.f(i < 3 ? 1 : 1 - v.d, H.r(202 + (i % 3) * 34, 84 + Math.floor(i / 3) * 30, 28, 24, 'papel', 3) + H.r(202 + (i % 3) * 34, 84 + Math.floor(i / 3) * 30, 28, 7, 'rojo', 3) + tinta(216 + (i % 3) * 34, 105 + Math.floor(i / 3) * 30, i + 1, 's'), `dia${i}`)).join('') + H.f(v.d, H.t(250, 66, 'la mitad', 'b hr'), 'rb'), 'casoB')
        + H.f(v.c, tit('temperatura', 'hm') + H.r(242, 74, 16, 62, 'papel', 8) + H.c(250, 138, 13, 'papel') + H.c(250, 138, 9, 'rojo') + H.r(247, 108, 6, 28, 'rojo', 2) + H.t(270, 112, '−20°', 'ho', 'start') + H.f(v.d, H.t(250, 62, 'igual', 'b ha'), 'rc'), 'casoC');
    },
  };
  // El James Caird, de la isla Elefante a Georgia del Sur: 800 millas a 40 por día.
  M['nr-rz-bote'] = {
    alto: 172, v: { d: 4, r: 40 },
    mandos: { d: { et: 'Días de viaje', min: 2, max: 24, paso: 1, cara: 'h', en: v => [40 + 11.5 * v.d, 92], de: x => (x - 40) / 11.5 } },
    calc: v => ({ m: v.r * v.d }),
    dib(v, K, c) {
      const x = 40 + 11.5 * v.d, X = 270;
      return H.noche(172, { luna: [170, 24] }) + H.p('M0 112 L14 78 L30 96 L44 112 Z', 'piedra2') + H.p(`M${X - 14} 112 L${X + 14} 58 L${X + 30} 82 L${X + 46} 62 L340 104 V112 Z`, 'piedra') + H.p(`M${X + 14} 58 L${X + 22} 70 L${X + 13} 74 L${X + 6} 72 Z M${X + 46} 62 L${X + 55} 73 L${X + 44} 77 L${X + 38} 73 Z`, 'nieve') + H.r(0, 112, 340, 46, 'agua2') + H.p('M0 112 Q20 104 40 112 T80 112 T120 112 T160 112 T200 112 T240 112 T280 112 T340 112 V122 H0 Z', 'agua') + H.p('M0 156 H340 V158 Q340 172 326 172 H14 Q0 172 0 158 Z', 'agua2')
        + H.g(x, 122, 0.9, H.p('M-28 -10 H28 L20 4 H-20 Z', 'papel') + H.r(-1, -44, 2.4, 36, 'tronco') + H.p('M-3 -42 L-22 -14 H-3 Z', 'barro') + lista(6, i => H.c(-20 + i * 7.4, -13, 3, i % 2 ? 'azul' : 'oro')).join(''), 0, 'caird') + cota(40, X, 138, '') + H.t(155, 156, '800 millas', 's hm') + H.t(20, 28, `día ${R(v.d)}`, 'b ho', 'start') + H.t(320, 28, `${R(c.m)} millas`, 'b hl', 'end');
    },
    lee: (v, c) => `$${R(v.d)} \\cdot ${v.r} = ${R(c.m)}$`,
    dice: (v, c) => (c.m === 800 ? 'Tierra a la vista: 800 millas.' : c.m < 800 ? `Llevan ${R(c.m)} millas. Faltan ${R(800 - c.m)}.` : `Serían ${R(c.m)} millas: se pasaron de la isla.`),
  };
  // Raciones: hombres × días, siempre la misma área. tot: raciones que hay.
  M['nr-rz-raciones'] = {
    alto: 180, v: { h: 28, d: 56, li: 0, tot: 1568 },
    mandos: { d: { et: 'Días', min: 14, max: 112, paso: 7, cara: 'v', en: v => [70 + 4.4 * v.h, 152 - 1.16 * v.d], de: (x, y) => (152 - y) / 1.16 } },
    calc: v => ({ t: v.h * v.d }),
    dib(v, K, c) {
      const w = 4.4 * v.h, a = 1.16 * v.d, igual = Math.abs(c.t - v.tot) < 24, X = q => 70 + 4.4 * q, Y = q => 152 - 1.16 * q;
      return H.noche(180) + H.l(70, 14, 70, 152, 'lib fino') + H.l(70, 152, 326, 152, 'lib fino') + H.r(70, 152 - a, w, a, igual ? 'oro' : c.t > v.tot ? 'rojo' : 'azul', 3) + lista(Math.floor(v.d / 14 + 0.01), i => H.l(70, 152 - 16.24 * (i + 1), 70 + w, 152 - 16.24 * (i + 1), 'lin')).join('') + lista(Math.floor(v.h / 4 + 0.01) - 1, i => H.l(X(4 * (i + 1)), 152 - a, X(4 * (i + 1)), 152, 'lin')).join('')
        + H.f(v.li, H.p(`M${lista(25, i => { const q = 14 + 1.75 * i; return `${D1(X(q))} ${D1(Y(v.tot / q))}`; }).join(' L')}`, 'lil pun'), 'curva') + H.t(64, 84, R(v.d), 'b ho', 'end') + H.t(64, 100, 'días', 's hm', 'end') + H.t(70 + w / 2, 170, `${R(v.h)} hombres`, 'ho') + H.t(326, 30, mil(igual ? v.tot : c.t), `b ${igual ? 'hl' : 'hr'}`, 'end') + H.t(326, 46, 'raciones', 's hm', 'end');
    },
    lee: (v, c) => `$${R(v.h)} \\cdot ${R(v.d)} = ${milT(c.t)}$`,
    dice: (v, c) => (c.t === v.tot ? `Se gastan justo las ${mil(v.tot)} raciones que hay.` : c.t < v.tot ? `Sobran ${mil(v.tot - c.t)} raciones: alcanza para más días.` : `Faltan ${mil(c.t - v.tot)} raciones: no alcanza para tantos días.`),
  };
  // Cocineros por horas: en cada casilla se derriten dos ollas de nieve.
  const olla = (x, y, s = 1) => H.p(`M${D1(x - 8 * s)} ${D1(y - 9 * s)} H${D1(x + 8 * s)} L${D1(x + 7 * s)} ${D1(y)} H${D1(x - 7 * s)} Z`, 'gris') + H.e(x, y - 9 * s, 8 * s, 2.6 * s, 'agua');
  M['nr-rz-ollas'] = {
    alto: 184, v: { c: 5, h: 1, uno: 0 },
    mandos: { h: { et: 'Horas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [66 + 44 * v.c, 146 - 21 * v.h], de: (x, y) => (146 - y) / 21 } },
    calc: v => ({ o: 2 * v.c * v.h }),
    dib: (v, K, c) => H.noche(184) + lista(6, i => lista(Math.ceil(v.h - 0.05), j => (i < v.c - 0.5 ? H.g(67 + 44 * i, 125 - 21 * j, 1, H.r(0, 1, 42, 19, i + j === 0 && v.uno > 0.5 ? 'verde' : 'monte', 4) + olla(11, 16) + olla(31, 16), 0, `cel${i}${j}`) : '')).join('') + H.f(i < v.c - 0.5 ? 1 : 0, marino(88 + 44 * i, 182, 0.42, i, 'coc', [13, -44]), `cc${i}`)).join('') + H.t(56, 84, R(v.h), 'b ho', 'end') + H.t(56, 100, R(v.h) === 1 ? 'hora' : 'horas', 's hm', 'end') + H.t(56, 164, R(c.o), 'b hl', 'end') + H.t(56, 179, 'ollas', 's hm', 'end'),
    lee: (v, c) => `$${R(v.c)} \\cdot ${R(v.h)} \\cdot 2 = ${R(c.o)}$`,
    dice: (v, c) => (c.o === 30 ? 'Las 30 ollas están listas.' : c.o < 30 ? `Van ${c.o} ollas. Hacen falta 30.` : `Salen ${c.o} ollas: más de las 30 que piden.`),
  };
  // Montar carpas: cada una pide 8 horas de una persona. n hombres, m carpas, t horas.
  M['nr-rz-carpas'] = {
    alto: 180, v: { n: 8, m: 5, t: 1, f1: 0, f2: 0, txt: '' },
    mandos: { t: { et: 'Horas', min: 1, max: 12, paso: 1, cara: 'h', en: v => [36 + 23 * v.t, 154], de: x => (x - 36) / 23 } },
    calc: v => ({ k: v.n * v.t / 8 }),
    dib: (v, K, c) => H.noche(180) + hielo(108, 180) + lista(8, i => H.f(i < v.n - 0.5 ? 1 : 0, marino(20 + 17 * i, 116, 0.6, i, 'obr', [12, -40]), `o${i}`)).join('') + lista(5, i => H.f(i < v.m - 0.5 ? 1 : 0, H.p(`M${166 + 34 * i} 114 L${182 + 34 * i} 88 L${198 + 34 * i} 114 Z`, 'gris') + iglu(182 + 34 * i, 114, 0.62 * Math.max(0.02, c01(c.k - i)), `carpa${i}`, 'rojo'), `t${i}`)).join('')
      + H.r(36, 146, 276, 16, 'gris2', 8) + H.r(36, 146, 23 * v.t, 16, 'azul', 8) + lista(13, i => H.l(36 + 23 * i, 164, 36 + 23 * i, 168, 'lig fino')).join('') + tinta(20, 159, R(v.t), 'b') + tinta(326, 159, 'h', '') + H.t(20, 26, `${R(v.n)} hombres · ${R(v.m)} carpas`, 'ho', 'start') + H.t(322, 26, v.txt, 'hl', 'end'),
    lee: v => `$${R(v.t)}\\,\\text{h}$`,
    dice: (v, c) => (Math.abs(c.k - v.m) < 1e-6 ? `Las ${R(v.m)} carpas quedan en pie.` : c.k < v.m ? `Van ${D1(c.k)} carpas de ${R(v.m)}. Falta tiempo.` : 'Ya acabaron hace rato: sobra tiempo.'),
  };
  // Tres ollas, cada una con su estufa.
  M['nr-rz-hervir'] = {
    alto: 180, v: { t: 2 },
    mandos: { t: { et: 'Minutos', min: 2, max: 40, paso: 2, cara: 'h', en: v => [34 + 6.8 * v.t, 158], de: x => (x - 34) / 6.8 } },
    calc: v => ({ g: Math.min(100, 100 * v.t / 12) }),
    dib(v, K, c) {
      const f = c.g / 100;
      return H.noche(180) + lista(3, i => { const x = 66 + 104 * i; return H.r(x - 32, 118, 64, 10, 'gris2', 3) + H.p(`M${x - 14} 118 Q${x - 18} 104 ${x - 8} 98 Q${x - 6} 108 ${x} 94 Q${x + 6} 108 ${x + 8} 98 Q${x + 18} 104 ${x + 14} 118 Z`, 'fuego') + H.r(x - 28, 50, 56, 44, 'gris', 6) + H.r(x - 24, 56, 48, 34, f >= 1 ? 'agua' : 'agua2', 4) + H.r(x - 24, 90 - 34 * f, 48, 34 * f, 'azul', 4) + H.r(x - 38, 58, 10, 6, 'gris', 2) + H.r(x + 28, 58, 10, 6, 'gris', 2) + H.f(f >= 0.999 ? 1 : 0, H.p(`M${x - 12} 44 Q${x - 18} 34 ${x - 12} 26 M${x} 44 Q${x - 6} 34 ${x} 24 M${x + 12} 44 Q${x + 6} 34 ${x + 12} 26`, 'lib fino') + H.c(x - 8, 66, 3, 'papel') + H.c(x + 6, 74, 4, 'papel') + H.c(x + 12, 63, 2.4, 'papel'), `vapor${i}`); }).join('') + H.l(34, 158, 306, 158, 'li') + H.t(v.t < 20 ? 306 : 34, 149, `${R(v.t)} minutos`, 'ho', v.t < 20 ? 'end' : 'start');
    },
    lee: v => `$${R(v.t)}\\,\\text{min}$`,
    dice: (v, c) => (v.t < 12 ? 'Las tres se calientan a la vez. Todavía no hierven.' : v.t === 12 ? 'Las tres hierven al mismo tiempo.' : 'Ya hervían desde antes: se está perdiendo el agua.'),
  };
  // 2 520 libras, 28 hombres, una libra diaria cada uno.
  M['nr-rz-bodega'] = {
    alto: 180, v: { d: 10 },
    mandos: { d: { et: 'Días', min: 10, max: 100, paso: 5, cara: 'h', en: v => [30 + 2.8 * v.d, 156], de: x => (x - 30) / 2.8 } },
    calc: v => ({ q: 2520 - 28 * v.d }),
    dib: (v, K, c) => H.noche(180) + hielo(134, 180) + lista(18, i => H.f(c01(c.q / 140 - i), H.g(38 + (i % 9) * 33, 136 - 31 * Math.floor(i / 9), 1, H.p('M-13 0 Q-17 -18 -7 -23 L-9 -28 H9 L7 -23 Q17 -18 13 0 Z', 'barro') + H.p('M-7 -23 H7', 'lin') + H.p('M4 0 Q12 -12 5 -23 L7 -23 Q17 -18 13 0 Z', 'velo'), 0, `saco${i}`), `sc${i}`)).join('') + H.t(20, 30, `quedan ${mil(Math.max(0, c.q))} libras`, 'ho', 'start') + H.t(322, 30, `día ${R(v.d)}`, 'b hl', 'end') + H.l(58, 156, 310, 156, 'lig fino') + H.l(30, 156, 30 + 2.8 * v.d, 156, 'lia'),
    lee: v => `$28 \\cdot ${R(v.d)} = ${milT(28 * v.d)}$`,
    dice: (v, c) => (c.q === 0 ? 'Se acabó justo el último saco.' : c.q > 0 ? `Han comido ${mil(28 * v.d)} libras. Todavía hay.` : 'Para tantos días no alcanza: la comida ya se acabó.'),
  };
  M['nr-rz-v3'] = hisVueltas([
    () => H.g(110, 158, 1.1, H.r(-26, -78, 52, 78, 'barro2', 8) + H.r(-14, -96, 28, 18, 'papel', 3) + H.r(-26, -54, 52, 34, 'papel') + H.r(-20, -34, 40, 4, 'rojo'), 0, 'jarabe') + H.persona(230, 158, 0.8, { tela: 3 }) + H.r(196, 158, 68, 8, 'gris', 2) + H.t(230, 76, '18 kilos', 'ho') + H.t(110, 34, '10 mg por kilo', 'ho'),
    () => H.r(20, 150, 300, 6, 'barro2', 2) + lista(8, i => H.g(60 + (i % 4) * 46, 146 - Math.floor(i / 4) * 24, 1, H.e(0, -8, 20, 9, 'oro') + H.e(-4, -10, 9, 3, 'velo2') + H.c(6, -7, 2, 'barro2') + H.c(-9, -6, 1.6, 'barro2'), 0, `arepa${i}`)).join('') + H.r(256, 98, 48, 52, 'papel', 4) + tinta(280, 128, 'harina', 's') + H.t(130, 82, 'el doble de arepas', 'ho') + H.t(280, 84, 'doble', 's hl'),
    () => H.r(46, 60, 100, 50, 'verde', 5) + H.c(96, 85, 17, 'velo2') + tinta(96, 91, '10', 'b') + H.p('M160 85 H184 M175 77 L184 85 L175 93', 'lib') + H.r(200, 44, 100, 34, 'azul', 5) + H.r(200, 92, 100, 34, 'azul', 5) + tinta(250, 66, 'pesos') + tinta(250, 114, 'pesos') + H.t(170, 152, 'cambiar moneda: directa', 'ho'),
    () => H.r(30, 122, 280, 46, 'papel', 8) + H.r(38, 130, 264, 38, 'agua', 6) + lista(3, i => H.p(`M${70 + 70 * i} 60 V92 Q${70 + 70 * i} 108 ${90 + 70 * i} 108`, 'lia grueso') + H.p(`M${92 + 70 * i} 108 Q${108 + 70 * i} 108 ${112 + 70 * i} 132 M${92 + 70 * i} 110 Q${102 + 70 * i} 112 ${102 + 70 * i} 134`, 'lib fino')).join('') + H.t(170, 38, 'más mangueras, menos tiempo', 'ho'),
  ]);

  xpNarra('alg-12f', {
    historia: simMira('nr-rz-hielo', 'Esta es la historia de **28 hombres** atrapados en el hielo, y de su despensa.', {}, [
      ['Octubre de 1915. El hielo de la Antártida aprieta al barco Endurance hasta quebrarlo.', {}],
      ['28 hombres, con Ernest Shackleton al mando, bajan al hielo con botes, trineos y perros.', { ge: 1 }],
      ['Nadie sabe dónde están. Ningún rescate viene en camino.', { ba: 0 }],
      ['Shackleton hace la cuenta: hay raciones completas para 56 días.', { co: 1 }],
      ['¿Y si comen la mitad? ¿Y si son menos? ¿Para cuánto alcanza?', { q: 1 }],
    ], 'Tres datos y una incógnita: eso resuelve la **regla de tres**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-rz-perros', 'En una marcha, un equipo de **7 perros** arrastró **910 libras**. Sube la carga, igual para todos, hasta completarla.',
      { hasta: c => c.s === 0, sol: { p: 130 }, predice: { q: '¿Cuánto le toca a cada perro?', ops: ['903 libras', '130 libras', '91 libras'], bien: 1, porque: 'Lo de uno se halla dividiendo: 910 ÷ 7 = 130.' } }, 'Cuánto toca **por cada uno**: la razón unitaria.')),
    ideas: [
      ['Pasar por uno', ['rz-unidad-camino', 'rz-gasolina'],
        simMira('nr-rz-cajas', 'Para el viaje en bote cargan **2 cajas** con **600 galletas**. ¿Cuántas traen 5 cajas iguales?', { k: 2 }, [
          ['Se anota lo que se sabe: 2 cajas, 600 galletas.', { f1: 1 }],
          ['Y lo que falta, con un nombre: 5 cajas, x galletas.', { x: 1 }],
          ['Primero, una sola caja. Son la mitad: 300.', { k: 1, f2: 1 }, '$600 \\div 2 = 300$'],
          ['Ahora sí, cinco cajas: cinco veces 300.', { k: 5, x: 0, f3: 1 }, '$5 \\cdot 300 = 1\\,500$'],
          ['Es lo mismo que una proporción con productos cruzados.', {}, `$${T(600, 2)} = ${T('x', 5)}$`],
        ], '**Regla de tres**: baja a uno dividiendo y sube multiplicando.'),
        simHaz('nr-rz-cajas', 'Ahora al revés: hacen falta **2 100 galletas**. Son las mismas cajas, 2 por cada 600. Agrega **cajas**.',
          { v: { k: 2 }, hasta: c => c.g === 2100, sol: { k: 7 }, predice: { q: '¿Cuántas cajas son?', ops: ['3', '5', '7'], bien: 2, porque: 'Una caja trae 300, y 2 100 ÷ 300 = 7.' } }, 'La misma regla: lo de **uno** sirve para ir y para volver.')],
      ['¿Directa o inversa?', ['rz-viaje-bus'],
        simMira('nr-rz-doble', 'Antes de hacer cuentas, una pregunta: si los hombres son el **doble**, ¿qué hace lo otro?', {}, [
          ['Cuatro hombres comen dos cajas al día.', {}],
          ['Ocho comen el doble. Suben juntas: directa.', { d: 1 }],
          ['Otra pregunta: con la misma despensa, cuatro hombres comen seis días.', { a: 0, b: 1, d: 0 }],
          ['Si son ocho, dura la mitad. Una sube y la otra baja: inversa.', { d: 1 }],
          ['Y la temperatura no cambia porque haya más gente. Ahí no hay regla de tres.', { b: 0, c: 1 }],
        ], 'Duplica una. Si la otra se duplica, **directa**; si se parte en dos, **inversa**; si no, ninguna.'),
        simHaz('nr-rz-bote', 'Un bote debe cruzar 800 millas. A **50** millas por día tarda **16 días**. Con mal tiempo avanza solo **40** al día. Llévalo a la isla.',
          { hasta: c => c.m === 800, sol: { d: 20 }, predice: { q: '¿Cuántos días tarda?', ops: ['12.8 días', '20 días', '26 días'], bien: 1, porque: 'Más lento, más días: 50 · 16 = 800, y 800 ÷ 40 = 20.' } }, 'Velocidad y tiempo son **inversas**: el camino, su producto, no cambia.')],
      ['El total que no cambia', ['rz-pintores', 'rz-raciones'],
        simMira('nr-rz-raciones', 'Raciones completas: **28 hombres**, **56 días**. ¿Qué es lo que está fijo?', {}, [
          ['Cada hombre gasta una ración por día. En total hay 1 568.', {}, '$28 \\cdot 56 = 1\\,568$'],
          ['Si fueran la mitad de hombres, durarían el doble de días.', { h: 14, d: 112 }, '$14 \\cdot 112 = 1\\,568$'],
          ['Si fueran el doble, la mitad.', { h: 56, d: 28 }, '$56 \\cdot 28 = 1\\,568$'],
          ['La despensa es la misma: el rectángulo solo cambia de forma.', { li: 1 }],
          ['En la inversa se multiplica primero, y después se divide.', { h: 28, d: 56 }, `$x = ${T('28 \\cdot 56', '\\text{hombres}')}$`],
        ], '**Inversa**: multiplica los que se conocen y divide entre el nuevo.'),
        xpLazo('alg-12e', simHaz('nr-rz-raciones', 'Supón que en el campamento fueran **32 hombres**, con las mismas 1 568 raciones. Baja **los días** hasta que alcance justo.',
          { v: { h: 32, d: 84 }, hasta: c => c.t === 1568, sol: { d: 49 }, predice: { q: '28 hombres comían 56 días. ¿Y 32?', ops: ['64 días', '52 días', '49 días'], bien: 2, porque: '1 568 ÷ 32 = 49. El 64 sale de tratarla como directa.' } }, 'Revisa el resultado: más hombres, **menos** días. 49 tiene sentido; 64 no.'))],
      ['Varias cosas a la vez', ['rz-costureras', 'rz-compuesta-factores'],
        simMira('nr-rz-ollas', 'Para beber hay que derretir nieve. **2 cocineros**, en **3 horas**, sacan **12 ollas**.', { c: 2, h: 3 }, [
          ['Dibuja cada hora de cada cocinero. Son 2 por 3: seis casillas.', {}, '$2 \\cdot 3 = 6$'],
          ['Las 12 ollas se reparten: 2 en cada casilla.', { uno: 1 }, '$12 \\div 6 = 2$'],
          ['Eso saca un cocinero en una hora. Es la unidad de todo a la vez.', { c: 1, h: 1 }, '$1 \\cdot 1 \\cdot 2 = 2$'],
          ['Con 4 cocineros y 5 horas hay 20 casillas: 40 ollas.', { c: 4, h: 5, uno: 0 }, '$4 \\cdot 5 \\cdot 2 = 40$'],
        ], 'Regla de tres **compuesta**: halla lo que hace uno en una hora, y luego multiplica.'),
        simHaz('nr-rz-ollas', 'Hoy hacen falta **30 ollas** y hay **5 cocineros**. Cada uno saca 2 por hora. Agrega **horas**.',
          { v: { c: 5, h: 1 }, hasta: c => c.o === 30, sol: { h: 3 }, predice: { q: '¿Cuántas horas?', ops: ['6 horas', '15 horas', '3 horas'], bien: 2, porque: 'Los cinco sacan 10 ollas por hora, y 30 ÷ 10 = 3.' } }, 'Primero lo que rinden **todos** en una hora. Después se divide.'),
        simMira('nr-rz-carpas', 'Otro camino: un **factor** por cada dato. 4 hombres montan 3 carpas en 6 horas.', { n: 4, m: 3, t: 6 }, [
          ['¿Cuánto tardan 8 hombres con 5 carpas? Se cambia un dato a la vez.', {}],
          ['Hombres: de 4 a 8. Más hombres, menos horas: es inversa, y el factor va volteado.', { n: 8, t: 3, txt: '6 · 4/8 = 3' }, `$6 \\cdot ${T(4, 8)} = 3$`],
          ['Carpas: de 3 a 5. Más carpas, más horas: directa.', { m: 5, t: 5, txt: '3 · 5/3 = 5' }, `$3 \\cdot ${T(5, 3)} = 5$`],
          ['En una sola línea, los dos factores juntos.', {}, `$6 \\cdot ${T(4, 8)} \\cdot ${T(5, 3)} = 5$`],
        ], 'Directa: **nuevo sobre viejo**. Inversa: **viejo sobre nuevo**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-rz-carpas', 'Ahora son **6 hombres** y **3 carpas**. Recuerda: 4 hombres montaban 3 en 6 horas. Corre **el tiempo** hasta que queden en pie.',
          { v: { n: 6, m: 3, t: 1 }, hasta: (c, v) => v.t === 4, sol: { t: 4 }, predice: { q: '¿Qué cuenta da las horas?', ops: ['6 · 6/4 = 9', '6 · 4/6 = 4', '6 − 2 = 4'], bien: 1, porque: 'Más hombres, menos horas: el factor va volteado, 4/6. Restar es casualidad.' } }, 'Las carpas no cambiaron: su factor es 1. Solo cuentan los **hombres**.'))],
    ],
    aparece: simMira('nr-rz-v3', 'La regla de tres se usa todos los días, muchas veces sin **papel**.', {}, [
      ['Un jarabe se da según el peso: a 10 miligramos por kilo, un niño de 18 kilos toma 180.', {}, '$18 \\cdot 10 = 180$'],
      ['¿El doble de arepas? El doble de harina, de agua y de sal.', { s: 1 }],
      ['Cambiar dinero de un país a otro es una directa.', { s: 2 }],
      ['Y llenar una piscina con más mangueras, una inversa.', { s: 3 }],
    ], 'Primero decide si es **directa** o **inversa**. La cuenta viene después.'),
    error: simHaz('nr-rz-hervir', 'Error común: usar la regla de tres donde no va. Una olla hierve en **12 minutos**. Hay **tres**, cada una en su estufa. Deja correr el tiempo.',
      { hasta: (c, v) => v.t === 12, sol: { t: 12 }, predice: { q: '¿En cuánto hierven las tres?', ops: ['36 minutos', '4 minutos', '12 minutos'], bien: 2, porque: 'Cada una tiene su fuego y se calientan a la vez. Tres ollas, los mismos 12.' } }, 'Si una cantidad **no afecta** a la otra, no hay regla de tres.'),
    problema: simHaz('nr-rz-bodega', 'De los restos del barco sacaron más comida. Supón **2 520 libras**, y una libra diaria para cada uno de los **28**. ¿Cuántos días comen?',
      { hasta: c => c.q === 0, sol: { d: 90 }, predice: { q: 'Tu cálculo:', ops: ['252 días', '70 días', '90 días'], bien: 2, porque: 'Entre todos gastan 28 libras al día, y 2 520 ÷ 28 = 90.' } }, 'Shackleton también lo calculó: a una libra por día, unos **tres meses**.'),
    final: simMira('nr-rz-hielo', 'Volvamos al hielo. Las cuentas de **Shackleton** decían 56 días. Estuvieron allí mucho más.', { ge: 1 }, [
      ['Guardaron las raciones y comieron foca y pingüino. Menos gasto por día, más días.', { ba: 0 }],
      ['En abril de 1916 el hielo se abrió. En tres botes llegaron a la isla Elefante.', { mar: 1 }],
      ['Seis siguieron en un bote, con comida para un mes, a buscar ayuda.', { bo: 1 }],
      ['Cruzaron unas 800 millas en 16 días y, tras varios intentos, volvieron con un barco.', { bo: 0, re: 1 }, '$800 \\div 16 = 50$'],
      ['Los 22 que esperaban seguían vivos. Se salvaron los 28.', {}, '$22 + 6 = 28$'],
    ], 'Saber para cuánto alcanza ayuda a **decidir a tiempo**.'),
    cierre: 'Decide primero: directa o inversa. Después baja a uno, o multiplica por los factores.',
  });

  // ======================================================================================= 4 · los porcentajes de Florence Nightingale
  const cama = (x, y, s, k, oc = 1, tela = 'azul') => H.g(x, y, s, H.r(-22, -26, 3, 26, 'gris2', 1) + H.r(20, -16, 3, 16, 'gris2', 1) + H.r(-20, -14, 41, 7, 'papel', 2) + H.r(-18, -19, 11, 6, 'nieve', 3) + (oc ? H.c(-12, -21, 4.6, 'piel1') + H.p('M-16.4 -22 A4.6 4.6 0 0 1 -7.6 -22 Q-12 -24.4 -16.4 -22 Z', 'pelo') : '') + H.p(`M-6 -14 Q-4 ${oc ? -21 : -15} 6 ${oc ? -20 : -15} L20 ${oc ? -17 : -15} V-7 H-6 Z`, tela), 0, k);
  const farol = (x, y, s = 1) => H.c(x, y, 24 * s, 'faro') + H.r(x - 4 * s, y - 8 * s, 8 * s, 14 * s, 'oro', 2) + H.r(x - 5.5 * s, y + 5 * s, 11 * s, 3 * s, 'gris2', 1) + H.r(x - 5.5 * s, y - 10 * s, 11 * s, 3 * s, 'gris2', 1) + H.l(x, y - 10 * s, x, y - 15 * s, 'lig');
  // Diagrama de abril de 1854 a marzo de 1855: el área de cada porción es proporcional a la tasa de ese mes.
  const ROSA = [1.4, 6.2, 4.7, 150, 328.5, 312.2, 197, 340.6, 631.5, 1022.8, 822.8, 480.3], HERIDAS = [0, 0, 0, 0, 0.4, 32.1, 51.7, 115.8, 41.7, 30.7, 16.3, 12.8];
  const petalo = (x, y, i, t, cls, q) => { const rr = q * Math.sqrt(t / 1022.8); return rr < 1 ? '' : cuna(x, y, D2(rr), 30 * i + 75, 30 * i + 105, cls); };

  M['nr-rz-escutari'] = {
    ...quieta, alto: 184, v: { x: 60, ca: 0, nu: 0, q: 0, ro: 0, he: 0, fe: 0, ju: 0, me: 0 },
    dib: v => H.noche(184)
      + H.f(1 - v.ro, lista(3, i => H.p(`M${46 + 100 * i} 78 V38 Q${46 + 100 * i} 20 ${64 + 100 * i} 20 Q${82 + 100 * i} 20 ${82 + 100 * i} 38 V78 Z`, 'cielo') + H.l(64 + 100 * i, 20, 64 + 100 * i, 78, 'li') + H.l(46 + 100 * i, 50, 82 + 100 * i, 50, 'li')).join('') + H.r(0, 132, 340, 40, 'barro2') + H.r(0, 164, 340, 20, 'barro2', 12) + lista(5, i => cama(38 + 66 * i, 140, 1.1, `camaA${i}`, 1, i % 2 ? 'gris' : 'azul')).join('') + lista(5, i => cama(60 + 62 * i, 178, 1.1, `camaB${i}`, 1, i % 2 ? 'azul' : 'gris')).join('')
        + H.persona(v.x, 152, 1.35, { pelo: 'largo', tela: 2, mano: [22, -36] }) + farol(v.x + 31, 106, 0.9), 'sala')
      + H.f(v.ca, H.r(196, 12, 132, 100, 'papel', 5) + H.r(196, 12, 6, 100, 'rojo2', 2) + tinta(265, 31, 'enero de 1855', 's') + H.f(v.nu, tinta(210, 53, 'enfermedad', 's', 'start') + tinta(320, 53, '2 761', '', 'end') + tinta(210, 74, 'heridas', 's', 'start') + tinta(320, 74, '83', '', 'end') + tinta(210, 95, 'otras', 's', 'start') + tinta(320, 95, '324', '', 'end'), 'cifras'), 'cuaderno')
      + H.f(v.q, H.r(6, 12, 108, 36, 'negro', 8) + H.t(60, 35, '¿y de un vistazo?', 's ho'), 'duda')
      + H.f(v.ro, H.r(8, 8, 196, 168, 'papel', 6) + lista(12, i => petalo(106, 114, i, ROSA[i], 'azul', 88)).join('') + H.f(v.he, lista(12, i => petalo(106, 114, i, HERIDAS[i], 'rojo', 88)).join(''), 'heridas') + H.c(106, 114, 2, 'negro') + H.persona(272, 178, 1, { pelo: 'largo', tela: 2, mano: [-24, -34] })
        + H.f(v.he, H.r(214, 22, 11, 11, 'azul', 2) + H.t(231, 32, 'enfermedad', 's hm', 'start') + H.r(214, 42, 11, 11, 'rojo', 2) + H.t(231, 52, 'heridas', 's hm', 'start'), 'leyenda') + H.f(v.fe, H.t(272, 74, 'febrero', 's hm') + H.t(272, 94, '43 %', 'b hr'), 'feb') + H.f(v.ju, H.t(272, 74, 'junio', 's hm') + H.t(272, 94, '2 %', 'b hl'), 'jun'), 'rosa'),
  };
  // Tablero de cien cuadros. n: pintados; a de b: camas ocupadas.
  M['nr-rz-cien'] = {
    alto: 180, v: { n: 5, a: 0, b: 0 },
    mandos: { n: { et: 'Cuadros pintados', min: 5, max: 100, paso: 5, cara: 'h', en: v => [20 + 1.5 * v.n, 162], de: x => (x - 20) / 1.5 } },
    calc: v => ({ n: v.n }),
    dib: v => H.noche(180) + H.r(20, 8, 150, 140, 'monte', 3) + lista(10, i => { const k = 14 * Math.max(0, Math.min(10, v.n - 10 * i)); return H.r(20 + 15 * i, D1(148 - k), 15, D1(k), 'oro'); }).join('') + H.p(lista(9, i => `M${35 + 15 * i} 8 V148 M20 ${22 + 14 * i} H170`).join(' '), 'lin fino') + H.l(20, 162, 170, 162, 'lig fino')
      + H.t(258, 34, `${R(v.n)} %`, 'b ho') + H.t(258, 52, `${R(v.n)} de cada 100`, 's hm') + (v.b > 0.5 ? lista(R(v.b), i => cama(v.b > 6 ? 200 + 24 * (i % 5) : 208 + 50 * (i % 3), (v.b > 6 ? 92 : 104) + (v.b > 6 ? 24 : 44) * Math.floor(i / (v.b > 6 ? 5 : 3)), v.b > 6 ? 0.46 : 0.9, `cc${i}`, i < v.a ? 1 : 0, i < v.a ? 'oro' : 'gris2')).join('') : H.t(258, 104, D2(R(v.n) / 100), 'b ha') + H.t(258, 122, 'en decimal', 's hm')),
    lee: v => `$${T(R(v.n), 100)} = ${R(v.n)}\\%$`,
    dice: v => `${R(v.n)} de cada 100. ${v.b ? `En la sala, ${v.a} de cada ${v.b}.` : ''}`,
  };
  // Una venda: arriba el porcentaje, abajo los centímetros.
  M['nr-rz-venda'] = {
    alto: 160, v: { p: 10, t: 250 },
    mandos: { p: { et: 'Porcentaje de la venda', min: 5, max: 100, paso: 5, cara: 'h', en: v => [30 + 2.8 * v.p, 80], de: x => (x - 30) / 2.8 } },
    calc: v => ({ q: v.p * v.t / 100 }),
    dib(v, K, c) {
      const x = 30 + 2.8 * v.p;
      return H.noche(160) + H.r(30, 62, 280, 36, 'velo') + H.r(30, 62, x - 30, 36, 'nieve') + H.p(lista(10, i => `M${58 + 28 * i} 62 V98`).join(' '), 'lig fino') + H.p(lista(11, i => `M${30 + 28 * i} 56 V62 M${30 + 28 * i} 98 V104`).join(' '), 'lib fino') + H.l(30, 56, 310, 56, 'lib fino') + H.l(30, 104, 310, 104, 'lib fino') + H.p(`M${D1(x)} 62 V98`, 'lio')
        + H.t(30, 48, '0 %', 's hm') + H.t(306, 48, '100 %', 's hm') + H.t(30, 120, '0', 's hm') + H.t(306, 120, `${v.t} cm`, 's hm') + H.t(Math.min(250, Math.max(76, x)), 32, `${R(v.p)} %`, 'b ho') + H.t(Math.min(240, Math.max(82, x)), 140, `${D1(c.q)} cm`, 'b ha');
    },
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot ${v.t} = ${D1(c.q)}$`,
    dice: (v, c) => `El ${R(v.p)} % de ${v.t} es ${D1(c.q)}.`,
  };
  // Un pan largo partido en trozos iguales: medios, cuartos, quintos, décimos.
  M['nr-rz-pan'] = {
    alto: 160, v: { n: 1, d: '4', t: 320 },
    mandos: { n: { et: 'Trozos', min: 1, max: 4, paso: 1, cara: 'h', en: v => [30 + 280 * v.n / +v.d, 84], de: (x, y) => (x - 30) / 70 } },
    calc: v => ({ q: v.t * v.n / +v.d, p: 100 * v.n / +v.d }),
    dib(v, K, c) {
      const x = 30 + 280 * v.n / +v.d;
      return H.noche(160) + H.r(16, 112, 308, 8, 'barro2', 3) + H.r(30, 60, 280, 52, 'barro', 24) + H.p(`M54 60 H${D1(Math.max(54, Math.min(286, x)))} V112 H54 Q30 112 30 86 Q30 60 54 60 Z`, 'oro') + (c.p > 99.5 ? H.r(262, 60, 48, 52, 'oro', 24) : '') + H.p('M48 70 Q170 62 292 70', 'li') + H.p(lista(+v.d - 1, i => `M${D1(30 + 280 * (i + 1) / +v.d)} 61 V111`).join(' '), v.d === '100' ? 'lin fino' : 'lin') + H.l(x, 54, x, 118, 'lio')
        + H.t(Math.max(70, Math.min(262, 30 + (x - 30) / 2)), 44, `${R(c.p)} %`, 'b ho') + H.t(Math.max(70, Math.min(262, 30 + (x - 30) / 2)), 144, D1(c.q), 'b hl') + H.t(326, 26, `todo: ${v.t}`, 's hm', 'end');
    },
    lee: (v, c) => `$${v.t} \\div ${v.d} ${R(v.n) > 1 ? `\\cdot ${R(v.n)}` : ''} = ${D1(c.q)}$`,
    dice: (v, c) => `${R(v.n)} de ${v.d} partes: el ${R(c.p)} %, o sea ${D1(c.q)}.`,
  };
  // Camas en diez columnas: cada columna es el 10 %.
  M['nr-rz-camas'] = {
    alto: 184, v: { p: 10, t: 60, e: 1, oc: 0 },
    mandos: { p: { et: 'Porcentaje de camas', min: 5, max: 100, paso: 5, cara: 'h', en: v => [20 + 3 * v.p, 164], de: x => (x - 20) / 3 } },
    calc: v => ({ o: v.p * v.t / 100 }),
    dib(v, K, c) {
      const fil = R(v.t / 10);
      return H.noche(184) + H.t(20, 26, `${R(c.o)} de ${v.oc > 0.5 ? '?' : v.t} camas`, 'ho', 'start') + H.f(v.e, H.t(320, 26, `${R(v.p)} %`, 'b hl', 'end'), 'porc') + lista(10, i => lista(fil, j => cama(35 + 30 * i, 50 + (150 - 38) / fil * (j + 0.55) - 4, 0.56, `k${i}_${j}`, i * fil + j < c.o - 0.02 ? 1 : 0, i * fil + j < c.o - 0.02 ? 'oro' : 'gris2')).join('')).join('') + H.l(20, 164, 320, 164, 'lig fino');
    },
    lee: (v, c) => `$${T(R(c.o), v.t)} = ${D2(v.p / 100)}$`,
    dice: (v, c) => `${R(c.o)} camas ocupadas de ${v.t}: el ${R(v.p)} %.`,
  };
  // Hallar el total: cada bloque es el 10 %.
  M['nr-rz-total'] = {
    alto: 160, v: { k: 3, u: 9, f: 3 },
    mandos: { k: { et: 'Bloques de 10 %', min: 3, max: 11, paso: 1, cara: 'h', en: v => [24 + 26 * v.k, 124], de: x => (x - 24) / 26 } },
    calc: v => ({ n: v.k * v.u, p: 10 * v.k }),
    dib: (v, K, c) => H.noche(160) + lista(11, i => H.f(i < v.k - 0.5 ? 1 : 0, H.r(24 + 26 * i + 1, 66, 24, 44, i < v.f ? 'oro' : i < 10 ? 'azul' : 'rojo', 4) + tinta(24 + 26 * i + 13, 93, v.u, ''), `bl${i}`)).join('') + H.l(284, 54, 284, 122, 'lil pun') + H.t(284, 48, '100 %', 's hl') + H.t(24 + 13 * v.f, 58, `${10 * v.f} %`, 's ho') + H.l(24 + 26 * v.k, 62, 24 + 26 * v.k, 122, 'lio pun') + H.t(300, 26, `${R(c.n)} camas`, 'b ho', 'end') + H.t(24, 26, `llega al ${R(c.p)} %`, 'ha', 'start'),
    lee: (v, c) => `$${R(v.k)} \\cdot ${v.u} = ${R(c.n)}$`,
    dice: (v, c) => (c.p === 100 ? 'Diez bloques: el hospital completo.' : c.p < 100 ? `Va el ${R(c.p)} %. Falta para el 100 %.` : 'Más del 100 %: te pasaste del total.'),
  };
  // Una planta contra su altura de antes. p: porcentaje de la altura vieja.
  M['nr-rz-planta'] = {
    alto: 184, v: { p: 100, b: 40, ce: 0 },
    mandos: { p: { et: 'Porcentaje de la altura', min: 50, max: 300, paso: 25, cara: 'v', en: v => [228, 160 - 0.46 * v.p], de: (x, y) => (160 - y) / 0.46 } },
    calc: v => ({ q: v.b * v.p / 100 }),
    dib(v, K, c) {
      const mata = (x, a, k) => H.f(1, H.p(`M${x} 160 Q${x - 4} ${D1(160 - a / 2)} ${x} ${D1(160 - a)}`, 'liv grueso') + lista(Math.max(1, Math.floor(a / 15)), i => { const y = D1(160 - 14 - 15 * i), d = i % 2 ? 1 : -1; return H.p(`M${x} ${y} Q${x + 8 * d} ${D1(y - 12)} ${x + 22 * d} ${D1(y - 8)} Q${x + 12 * d} ${D1(y + 2)} ${x} ${y} Z`, i % 2 ? 'hoja' : 'hoja2'); }).join('') + H.e(x, D1(160 - a), 5, 7, 'verde'), k);
      return H.noche(184) + H.f(1 - v.ce, H.suelo(160, 184, 'barro2') + H.l(60, 160 - 46, 300, 160 - 46, 'lil pun') + H.t(56, 118, '100 %', 's hl', 'end') + mata(110, 46, 'antes') + mata(200, 0.46 * v.p, 'hoy') + tinta(110, 178, `antes: ${v.b} cm`, 's') + tinta(222, 178, `hoy: ${R(c.q)} cm`, 's') + H.t(322, 28, `${R(v.p)} %`, 'b ho', 'end'), 'matas')
        + H.f(v.ce, lista(10, i => H.g(20 + 15 * i, 20, 1, lista(10, j => H.r(0.7, 14 * j + 0.7, 13.6, 12.6, 'monte', 2)).join(''), 0, `mc${i}`)).join('') + H.r(20.7, 146.7, 6.8, 12.6, 'oro', 1) + H.t(252, 80, '0.5 %', 'b ho') + H.t(252, 100, 'medio cuadro', 's hm') + H.t(252, 116, 'de cien', 's hm'), 'medio');
    },
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot ${v.b} = ${R(c.q)}$`,
    dice: (v, c) => (v.p > 100 ? `Mide el ${R(v.p)} % de antes: ya pasó de la raya verde.` : v.p === 100 ? 'El 100 %: mide lo mismo que antes.' : 'Menos del 100 %: más baja que antes.'),
  };
  // Dos salas: la cuenta engaña, el porcentaje compara.
  M['nr-rz-dossalas'] = {
    alto: 184, v: { p: 5 },
    mandos: { p: { et: 'Porcentaje de la sala B', min: 5, max: 40, paso: 5, cara: 'v', en: v => [268, 142 - 2.7 * v.p], de: (x, y) => (142 - y) / 2.7 } },
    calc: v => ({ n: 60 * v.p / 100 }),
    dib: (v, K, c) => H.noche(184) + H.l(30, 142, 316, 142, 'lib fino') + lista(4, i => H.l(30, 142 - 27 * (i + 1), 316, 142 - 27 * (i + 1), 'li pun') + H.t(26, 146 - 27 * (i + 1), `${10 * (i + 1)}`, 's hm', 'end')).join('') + H.r(76, 115, 44, 27, 'azul', 4) + H.t(98, 108, '10 %', 'b ha') + H.r(222, 142 - 2.7 * v.p, 44, 2.7 * v.p, c.n > 12.01 ? 'rojo' : 'oro', 4) + H.t(214, 138 - 2.7 * v.p + 14, `${R(v.p)} %`, 'b ho', 'end') + H.t(98, 160, 'sala A', '') + H.t(98, 176, '30 de 300', 's hm') + H.t(244, 160, 'sala B', '') + H.t(244, 176, '12 de 60', 's hm'),
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot 60 = ${R(c.n)}$`,
    dice: (v, c) => (c.n === 12 ? 'Justo 12 enfermos de 60.' : c.n < 12 ? `Con ${R(v.p)} % serían ${R(c.n)} enfermos, y hay 12.` : `Con ${R(v.p)} % serían ${R(c.n)} enfermos: demasiados.`),
  };
  // Enero de 1855: 2 761 de 3 168.
  M['nr-rz-torta'] = {
    alto: 184, v: { p: 40 },
    mandos: { p: { et: 'Porcentaje', min: 5, max: 100, paso: 1, cara: 'xy', en: v => punto(110, 92, 64, 3.6 * v.p), de: (x, y) => { const g = (Math.atan2(x - 110, 92 - y) * 180 / Math.PI + 360) % 360; return g < 1.8 ? 100 : g / 3.6; } } },
    calc: v => ({ n: 31.68 * v.p }),
    dib: (v, K, c) => H.noche(184) + H.c(110, 92, 64, 'gris2') + cuna(110, 92, 64, 0, 3.6 * v.p, Math.abs(v.p - 87) < 1.2 ? 'azul' : 'agua') + lista(20, i => H.l(...punto(110, 92, 66, 18 * i), ...punto(110, 92, i % 5 ? 70 : 74, 18 * i), 'li')).join('') + H.t(262, 44, 'por enfermedad', 's hm') + H.t(262, 70, `${R(v.p)} %`, 'b ha') + H.t(262, 108, mil(R(c.n)), 'b ho') + H.t(262, 126, 'de 3 168', 's hm'),
    lee: v => `$${D2(v.p / 100)} \\cdot 3\\,168 \\approx ${milT(R(31.68 * v.p))}$`,
    dice: (v, c) => (Math.abs(v.p - 87) <= 1 ? 'Casi las 2 761 muertes por enfermedad.' : c.n < 2761 ? `Eso serían ${mil(R(c.n))} muertes. Fueron 2 761.` : `Eso serían ${mil(R(c.n))}: más de las 2 761.`),
  };
  M['nr-rz-v4'] = hisVueltas([
    () => H.r(0, 60, 340, 108, 'agua2') + H.r(0, 150, 340, 30, 'agua2', 14) + H.p('M150 60 L166 34 L182 44 L196 26 L214 60 Z', 'nieve') + H.p('M118 60 H250 L240 112 L206 162 L160 158 L128 104 Z', 'vidrio') + H.p('M190 60 H250 L240 112 L206 162 Z', 'velo') + H.l(0, 60, 340, 60, 'li') + H.t(70, 44, 'a la vista: 10 %', 's ho') + H.t(64, 116, 'bajo el agua:', 's hm') + H.t(64, 136, '90 %', 'b hl'),
    () => H.r(124, 14, 92, 156, 'negro', 14) + H.r(130, 24, 80, 136, 'cielo', 8) + H.r(146, 72, 44, 24, 'papel', 4) + H.r(190, 79, 4, 10, 'papel', 1) + H.r(149, 75, 7.6, 18, 'rojo', 2) + H.t(170, 124, '20 %', 'b hr') + H.t(270, 88, 'quedan 20', 's hm') + H.t(270, 104, 'de cada 100', 's hm'),
    () => lista(3, i => lista(5, j => H.r(44 + 36 * j, 44 + 34 * i, 33, 31, 'barro2', 4) + H.r(49 + 36 * j, 48 + 34 * i, 23, 21, 'barro', 3)).join('')).join('') + H.t(278, 86, 'cacao', 's hm') + H.t(278, 110, '70 %', 'b ho'),
    () => lista(10, i => lista(10, j => H.c(50 + 14 * i, 24 + 14 * j, 4.6, 10 * i + j < 21 ? 'rojo' : 'gris')).join('')).join('') + H.t(262, 74, 'oxígeno', 's hm') + H.t(262, 98, '21 %', 'b hr') + H.t(262, 118, 'del aire', 's hm'),
  ]);

  xpNarra('alg-13', {
    historia: simMira('nr-rz-escutari', 'Esta es la historia de una enfermera que salvó vidas con **un dibujo**.', {}, [
      ['Noviembre de 1854. Florence Nightingale llega con 38 enfermeras a un hospital de guerra, en Turquía.', {}],
      ['Las salas están repletas y los desagües, tapados. De noche recorre las camas con una lámpara.', { x: 240 }],
      ['Además de cuidar, anota: quién muere, cuándo y de qué.', { x: 130, ca: 1 }],
      ['Enero de 1855: 2 761 mueren por enfermedad. Por heridas de guerra, solo 83.', { nu: 1 }],
      ['¿Cómo lograr que unos generales entiendan esto de un vistazo?', { q: 1 }],
    ], 'Con números sobre la **misma base**: de cada cien, ¿cuántos?'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-rz-cien', 'En una sala de **20 camas** hay **9** ocupadas. Pinta el mismo pedazo en un tablero de **100** cuadros.',
      { v: { n: 5, a: 9, b: 20 }, hasta: (c, v) => v.n === 45, sol: { n: 45 }, predice: { q: '9 de 20 es lo mismo que… de 100', ops: ['89', '45', '9'], bien: 1, porque: 'Fracciones equivalentes: 20 · 5 = 100 y 9 · 5 = 45. Sumar 80 no sirve.' } }, 'La fracción equivalente con **denominador 100**.')),
    ideas: [
      ['De cada cien', ['rz-pinta-cien', 'rz-porc-fraccion'],
        simMira('nr-rz-cien', '**Por ciento** quiere decir «de cada cien». El tablero tiene cien cuadros.', { n: 1 }, [
          ['Un cuadro es el 1 %.', {}, `$1\\% = ${T(1, 100)} = 0.01$`],
          ['Tres columnas son treinta cuadros: el 30 %.', { n: 30 }, `$30\\% = ${T(30, 100)} = ${T(3, 10)}$`],
          ['Un cuarto del tablero es el 25 %.', { n: 25 }, `$25\\% = ${T(25, 100)} = ${T(1, 4)}$`],
          ['Tres cuartos, el 75 %.', { n: 75 }, `$75\\% = ${T(75, 100)} = ${T(3, 4)}$`],
          ['Para tener el decimal, divide entre 100. Ojo: 8 % es 0.08, no 0.8.', { n: 8 }, '$8\\% = 8 \\div 100 = 0.08$'],
        ], 'Un porcentaje, una fracción sobre 100 y un decimal: el mismo número con **tres trajes**.'),
        simHaz('nr-rz-cien', 'En otra sala están ocupadas **3 de cada 5** camas. Píntalo en el **tablero** de cien.',
          { v: { n: 5, a: 3, b: 5 }, hasta: (c, v) => v.n === 60, sol: { n: 60 }, predice: { q: '¿Qué porcentaje es?', ops: ['35 %', '53 %', '60 %'], bien: 2, porque: 'De 5 a 100 se multiplica por 20, y 3 · 20 = 60.' } }, 'Lleva el denominador a **100** y lee el numerador.')],
      ['El tanto por ciento de algo', ['rz-ahorro-porc', 'rz-tanque-porc'],
        simMira('nr-rz-venda', 'Una venda mide **300 cm**. ¿Cuánto es el **45 %**?', { p: 100, t: 300 }, [
          ['La venda entera es el 100 %.', {}, '$100\\% \\to 300$'],
          ['Se parte en diez tramos. Uno es el 10 %: 30 centímetros.', { p: 10 }, '$300 \\div 10 = 30$'],
          ['Cuatro tramos, el 40 %: 120.', { p: 40 }, '$4 \\cdot 30 = 120$'],
          ['El 5 % es la mitad de un tramo: 15. Con él, 45 % son 135.', { p: 45 }, '$120 + 15 = 135$'],
          ['O de una sola vez: escribe el 45 % como decimal y multiplica.', {}, '$0.45 \\cdot 300 = 135$'],
        ], 'El % de una cantidad: pásalo a **decimal** y multiplica.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-venda', 'Otra venda mide **250 cm**. Desenrolla el **30 %**.',
          { hasta: (c, v) => v.p === 30, sol: { p: 30 }, predice: { q: '¿Cuántos centímetros son?', ops: ['30 cm', '75 cm', '220 cm'], bien: 1, porque: 'El 10 % es 25, y tres veces 25 son 75. También 0.30 · 250.' } }, '30 % no son 30: depende de **cuánto** es el total.'))],
      ['De cabeza', ['rz-cabeza'],
        simMira('nr-rz-pan', 'Hay porcentajes que salen sin lápiz. Mira **240 raciones** de pan.', { t: 240, d: '2' }, [
          ['50 % es la mitad.', {}, '$240 \\div 2 = 120$'],
          ['25 % es la mitad de la mitad: un cuarto.', { d: '4' }, '$240 \\div 4 = 60$'],
          ['20 % es una de cinco partes.', { d: '5' }, '$240 \\div 5 = 48$'],
          ['10 % es una de diez. Basta correr el punto un lugar.', { d: '10' }, '$240 \\div 10 = 24$'],
          ['Y 1 % es una de cien: el punto corre dos lugares.', { d: '100' }, '$240 \\div 100 = 2.4$'],
        ], 'La mitad, 50 %. Un cuarto, 25 %. Un quinto, 20 %. Un décimo, 10 %. Con esas piezas armas **casi todos**.'),
        simHaz('nr-rz-pan', 'Ahora son **320 raciones**, en cuartos. Toma el **75 %**.',
          { hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: 'De cabeza, ¿cuántas son?', ops: ['240', '80', '75'], bien: 0, porque: 'Un cuarto es 80, y 75 % son tres cuartos: 3 · 80 = 240.' } }, '75 % es 50 % más 25 %: 160 + 80.')],
      ['¿Qué porcentaje? ¿Y el total?', ['rz-bus-sillas', 'rz-hallar-total'],
        simMira('nr-rz-camas', 'De **60 camas** hay **18** ocupadas. ¿Qué porcentaje es?', { p: 30, e: 0 }, [
          ['Divide la parte entre el total.', {}, `$${T(18, 60)} = 18 \\div 60 = 0.3$`],
          ['0.3 son 30 de cada 100. Se ve: tres de las diez columnas.', { e: 1 }, '$0.3 = 30\\%$'],
          ['Otra pregunta: 24 camas son el 40 % de un hospital. ¿Cuántas tiene?', { p: 40, oc: 1 }, '$40\\% \\to 24$'],
          ['Baja al 10 %: 24 entre 4 son 6, una columna.', { p: 10 }, '$24 \\div 4 = 6$'],
          ['Y sube al 100 %: diez veces 6.', { p: 100, oc: 0 }, '$10 \\cdot 6 = 60$'],
        ], '¿Qué %? **Parte entre total**. ¿El total? Baja a 10 % o a 1 % y sube a 100 %.'),
        simHaz('nr-rz-camas', 'Hoy hay **21** camas ocupadas de las **60**. Corre hasta tener esas 21.',
          { hasta: c => c.o === 21, sol: { p: 35 }, predice: { q: '¿Qué porcentaje es?', ops: ['21 %', '39 %', '35 %'], bien: 2, porque: '21 ÷ 60 = 0.35. El 21 % serían apenas unas 13 camas.' } }, 'Parte entre total, y el decimal por **100**.'),
        xpLazo('alg-12f', simHaz('nr-rz-total', 'En otro hospital, **27 camas** son el **30 %**. Agrega bloques de 10 % hasta el hospital completo.',
          { hasta: c => c.p === 100, sol: { k: 10 }, predice: { q: '¿Cuántas camas tiene en total?', ops: ['57', '90', '81'], bien: 1, porque: '27 ÷ 3 = 9 es el 10 %. Diez veces 9 son 90.' } }, 'Es una regla de tres: 30 % es a 27 como **100 %** es a x.'))],
      ['Más de cien, menos de uno', [],
        simMira('nr-rz-planta', '¿Puede haber **150 %**? Sí, si se compara con lo de antes.', {}, [
          ['100 % es todo lo de antes: 40 centímetros.', {}, '$1 \\cdot 40 = 40$'],
          ['150 % es todo eso y la mitad más.', { p: 150 }, '$1.5 \\cdot 40 = 60$'],
          ['200 % es el doble.', { p: 200 }, '$2 \\cdot 40 = 80$'],
          ['Y hay menos de 1 %: medio cuadro de los cien es 0.5 %.', { ce: 1 }, '$0.5\\% = 0.005$'],
        ], 'Más de 100 %: **más que el total** de referencia. Menos de 1 %: ni un cuadro.'),
        simHaz('nr-rz-planta', 'La planta medía **40 cm**. Hazla crecer hasta el **250 %** de esa altura.',
          { hasta: (c, v) => v.p === 250, sol: { p: 250 }, predice: { q: '¿Cuánto mide ahora?', ops: ['290 cm', '100 cm', '10 cm'], bien: 1, porque: '250 % es 2.5 veces: 2.5 · 40 = 100.' } }, '250 % **de** 40 es dos veces y media 40.')],
    ],
    aparece: simMira('nr-rz-v4', 'Los porcentajes sirven para comparar **cualquier cosa**.', {}, [
      ['De un iceberg asoma cerca del 10 %. El otro 90 % va bajo el agua.', {}, '$10\\% + 90\\% = 100\\%$'],
      ['Batería al 20 %: queda la quinta parte.', { s: 1 }, `$20\\% = ${T(1, 5)}$`],
      ['Un chocolate con 70 % de cacao trae 70 gramos en cada 100.', { s: 2 }, '$0.7 \\cdot 100 = 70$'],
      ['Y el aire que respiras tiene cerca de 21 % de oxígeno.', { s: 3 }, '$21\\% = 0.21$'],
    ], 'Siempre pregunta: ¿el porcentaje **de qué**?'),
    error: simHaz('nr-rz-dossalas', 'Error común: comparar cuentas sin mirar el total. Sala A: **30 enfermos de 300**. Sala B: **12 de 60**. Levanta la barra de **B** a su porcentaje.',
      { hasta: c => c.n === 12, sol: { p: 20 }, predice: { q: '¿Dónde es más probable enfermar?', ops: ['En A', 'En B', 'Es igual'], bien: 1, porque: '30 de 300 es 10 %. 12 de 60 es 20 %: el doble, aunque sean menos.' } }, 'Más enfermos no es más **riesgo**. Para comparar grupos distintos, porcentajes.'),
    problema: simHaz('nr-rz-torta', 'Enero de 1855: murieron **3 168** soldados, **2 761** por enfermedad. Abre la porción azul hasta esa cantidad.',
      { hasta: (c, v) => Math.abs(v.p - 87) <= 1, sol: { p: 87 }, predice: { q: '¿Qué porcentaje fue por enfermedad?', ops: ['Cerca de 28 %', 'Cerca de 61 %', 'Cerca de 87 %'], bien: 2, porque: '2 761 ÷ 3 168 ≈ 0.87: de cada 100 muertes, 87 eran por enfermedad.' } }, 'Las heridas fueron 83 de 3 168: menos del **3 %**.'),
    final: simMira('nr-rz-escutari', 'Volvamos al hospital. **Nightingale** convirtió sus tablas en un dibujo que nadie pudo ignorar.', { ro: 1 }, [
      ['Un círculo con doce porciones, una por mes. El área dice cuántos morían.', {}],
      ['Azul, enfermedad. Rojo, heridas. Casi todo es azul.', { he: 1 }],
      ['En febrero de 1855 morían unos 43 de cada 100 pacientes.', { fe: 1 }, '$42.7\\% \\approx 43\\%$'],
      ['En marzo se limpiaron los desagües y el agua. En junio morían 2 de cada 100.', { fe: 0, ju: 1 }, '$2.2\\% \\approx 2\\%$'],
      ['Pocos años después fue la primera mujer en la sociedad de estadística de su país.', { ju: 0 }],
    ], 'Un porcentaje bien puesto se entiende de **un vistazo**.'),
    cierre: 'Por ciento es de cada cien. Decimal por cantidad da la parte; parte entre total da el porcentaje.',
  });

  // ======================================================================================= 5 · Maurice Lauré y el impuesto escondido en el pan
  const baguette = (x, y, s = 1, k = 'pan') => H.g(x, y, s, H.r(-34, -14, 68, 16, 'barro', 8) + H.p('M-32 -8 Q0 -20 32 -8 Q0 -13 -32 -8 Z', 'oro') + H.p('M-20 -12 L-12 -3 M-6 -13 L2 -3 M8 -13 L16 -3', 'li'), 0, k);
  const trigo = (x, y, s = 1, k = 'trigo') => H.g(x, y, s, lista(5, i => H.l(-8 + 4 * i, 0, -16 + 8 * i, -40, 'lio')).join('') + lista(5, i => H.e(-16 + 8 * i, -46, 3.2, 8, 'oro') + H.e(-19 + 8 * i, -38, 2.4, 5, 'luna') + H.e(-13 + 8 * i, -38, 2.4, 5, 'luna')).join('') + H.r(-9, -20, 18, 5, 'barro2', 2), 0, k);
  const harina = (x, y, s = 1, k = 'harina') => H.g(x, y, s, H.p('M-17 0 Q-21 -26 -13 -38 L-15 -44 H15 L13 -38 Q21 -26 17 0 Z', 'papel') + H.p('M-13 -38 H13', 'lin') + H.c(0, -19, 8, 'oro') + H.p('M5 0 Q14 -20 9 -38 L13 -38 Q21 -26 17 0 Z', 'velo'), 0, k);
  const franco = (x, y, s = 1, k = 'fr') => H.g(x, y, s, H.c(0, 0, 9, 'oro') + H.c(0, 0, 6.6, 'luna') + H.p('M-2.4 4 V-4 H3 M-2.4 0 H1.6', 'lin'), 0, k);

  M['nr-rz-iva'] = {
    ...quieta, alto: 184, v: { ci: 1, ca: 0, im: 0, so: 0, la: 0, q: 0, hoy: 0, mu: 0 },
    dib: v => H.noche(184)
      + H.f(v.ci, H.r(0, 150, 340, 20, 'piedra2') + H.r(0, 164, 340, 20, 'piedra2', 12) + H.p('M40 150 L52 104 L58 104 L62 58 L66 22 L70 58 L74 104 L80 104 L92 150 H82 Q66 128 50 150 Z', 'gris') + H.l(56, 104, 76, 104, 'lin') + H.l(60, 74, 72, 74, 'lin') + H.r(150, 66, 170, 84, 'barro', 3) + H.r(144, 56, 182, 14, 'rojo2', 4) + H.r(160, 82, 88, 46, 'velo2', 3) + H.r(262, 84, 40, 66, 'barro2', 2) + baguette(204, 108, 0.7, 'panA') + baguette(204, 124, 0.7, 'panB') + H.t(235, 46, 'panadería', 's ho') + H.persona(120, 168, 1.1, { tela: 1, mano: [18, -34] }) + tinta(66, 178, 'París', 's'), 'ciudad')
      + H.f(v.ca, trigo(56, 112, 1.15) + harina(170, 112, 1.15) + baguette(286, 104, 1.05, 'panC') + H.p('M92 88 H128 M120 81 L128 88 L120 95 M210 88 H242 M234 81 L242 88 L234 95', 'lib') + H.t(56, 136, 'campesino', 's hm') + H.t(170, 136, 'molino', 's hm') + H.t(286, 136, 'panadera', 's hm')
        + H.f(v.im, lista(3, i => H.g(56 + 115 * i, 34, 1, H.r(-30, -13, 60, 24, 'rojo', 5) + tinta(0, 4, 'impuesto', 's'), 0, `imp${i}`)).join(''), 'impuestos')
        + H.f(v.so, H.t(170, 168, 'impuesto sobre impuesto', 'hr'), 'sobre'), 'cadena')
      + H.f(v.la, H.persona(270, 178, 1.5, { tela: 3, mano: [-26, -40] }) + H.t(270, 50, 'Maurice Lauré', 's hm') + H.r(20, 28, 190, 104, 'papel', 6) + H.r(20, 28, 6, 104, 'azul', 2) + tinta(118, 56, 'solo sobre el valor') + tinta(118, 76, 'que cada uno añade') + H.f(1 - v.hoy, tinta(118, 112, 'I · V · A', 'b'), 'sigla') + H.f(v.hoy, tinta(118, 112, '÷ 1.20', 'b'), 'cuenta'), 'laure')
      + H.f(v.q, H.r(20, 140, 190, 30, 'negro', 8) + H.t(115, 160, '¿y para quitarlo?', 's ho'), 'duda')
      + H.f(v.mu, globo(110, 92, 60) + lista(16, i => franco(...punto(110, 92, 22 + 26 * (i % 2) + 5 * (i % 3), 22.5 * i), 0.6, `frm${i}`)).join('') + H.t(262, 82, 'más de 170', 'b ho') + H.t(262, 102, 'países', 's hm'), 'mundo'),
  };
  // Vagones de precio: base y lo que se le suma o se le quita. p con signo.
  M['nr-rz-pila'] = {
    alto: 180, v: { b: 80, p: 0, s: 1 },
    mandos: { p: { et: 'Porcentaje', min: 0, max: 50, paso: 5, cara: 'v', en: v => [246, 156 - v.b * (1 + v.s * v.p / 100)], de: (x, y, v) => ((156 - y) / v.b - 1) * 100 * v.s } },
    calc: v => ({ q: v.b * (1 + v.s * v.p / 100), d: v.b * v.p / 100 }),
    dib(v, K, c) {
      const Y = q => 156 - q, alto = v.b * v.p / 100;
      return H.noche(180) + H.l(20, 156, 320, 156, 'lib fino') + H.r(66, Y(v.b), 66, v.b, 'oro', 4) + H.t(99, Y(v.b) - 8, v.b, 'b ho') + H.t(99, 173, 'antes', 's hm') + H.p(`M136 ${Y(v.b)} H250`, 'lil pun')
        + H.r(178, Y(v.s > 0 ? v.b : c.q), 66, v.s > 0 ? v.b : c.q, 'oro', 4) + (v.p > 0.2 ? H.r(178, v.s > 0 ? Y(c.q) : Y(v.b), 66, alto, v.s > 0 ? 'verde' : 'velo2', 3) : '') + H.t(211, 173, 'después', 's hm') + H.t(172, v.s > 0 ? Y(v.b) - 8 : Y(v.b) + 22, `${v.s > 0 ? '+' : '−'}${D1(c.d)}`, v.s > 0 ? 'hl' : 'hr', 'end') + H.t(322, 40, D1(c.q), 'b ho', 'end') + H.t(322, 58, `${v.s > 0 ? '+' : '−'}${R(v.p)} %`, 's hm', 'end');
    },
    lee: (v, c) => `$${v.b} ${v.s > 0 ? '+' : '-'} ${D1(c.d)} = ${D1(c.q)}$`,
    dice: (v, c) => `${R(v.p)} % de ${v.b} es ${D1(c.d)}. Queda en ${D1(c.q)}.`,
  };
  // El factor como palanca sobre una recta de 0 a 2.
  M['nr-rz-factor'] = {
    alto: 160, v: { f: 1, b: 40, u: '' },
    mandos: { f: { et: 'Factor', min: 0.5, max: 1.6, paso: 0.05, cara: 'h', en: v => [20 + 180 * v.f, 92], de: x => (x - 20) / 180 } },
    calc: v => ({ q: v.b * v.f, p: 100 * (v.f - 1) }),
    dib(v, K, c) {
      const x = 20 + 180 * v.f, sube = v.f >= 1;
      return H.noche(160) + H.r(20, 78, Math.min(180, 180 * v.f), 28, 'oro', 4) + (sube ? H.r(200, 78, 180 * (v.f - 1), 28, 'verde', 2) : H.r(x, 78, 180 * (1 - v.f), 28, 'velo2', 2)) + H.l(200, 62, 200, 118, 'lib pun') + H.l(20, 118, 320, 118, 'lib fino') + lista(7, i => H.l(20 + 45 * i, 114, 20 + 45 * i, 122, 'lib fino')).join('') + H.t(20, 138, '0', 's hm') + H.t(200, 138, '1', 's hm') + H.t(110, 138, '0.5', 's hm') + H.t(290, 138, '1.5', 's hm')
        + H.t(200, 54, 'como estaba', 's hm') + H.t(24, 26, `× ${D2(v.f)}`, 'b ho', 'start') + H.t(320, 26, `${sube ? '+' : '−'}${R(Math.abs(c.p))} %`, `b ${sube ? 'hl' : 'hr'}`, 'end') + H.t(110, 26, v.b ? `${v.b} → ${D1(c.q)}` : '', 'hm', 'start');
    },
    lee: (v, c) => `$${v.b} \\cdot ${D2(v.f)} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(v.f - 1) < 0.001 ? 'Por 1 no cambia: es el 100 %.' : v.f > 1 ? `Es el 100 % y ${R(c.p)} % más.` : `Queda el ${R(100 * v.f)} % de lo que había.`),
  };
  // Deshacer un porcentaje: busca el precio de antes; la escena le suma el impuesto.
  M['nr-rz-atras'] = {
    alto: 180, v: { x: 120, f: 1.2, m: 180, te: '+20 %' },
    mandos: { x: { et: 'Precio de antes', min: 90, max: 200, paso: 5, cara: 'h', en: v => [20 + 1.3 * v.x, 54], de: x => (x - 20) / 1.3 } },
    calc: v => ({ q: v.x * v.f }),
    dib(v, K, c) {
      const X = q => 20 + 1.3 * q, ok = Math.abs(c.q - v.m) < 0.6;
      return H.noche(180) + H.r(20, 40, 1.3 * v.x, 28, 'azul', 4) + H.t(20, 32, 'antes', 's hm', 'start') + tinta(48, 60, R(v.x), 'b', 'start') + H.p(`M${D1(20 + 0.65 * v.x)} 74 V96 M${D1(14 + 0.65 * v.x)} 88 L${D1(20 + 0.65 * v.x)} 96 L${D1(26 + 0.65 * v.x)} 88`, 'lib') + H.t(32 + 0.65 * v.x, 92, `× ${v.f}`, 'ho', 'start') + H.r(20, 106, Math.min(300, 1.3 * c.q), 28, ok ? 'verde' : 'oro', 4) + tinta(48, 126, D1(c.q), 'b', 'start') + H.l(X(v.m), 98, X(v.m), 146, 'lil pun') + H.t(Math.min(300, X(v.m)), 164, `debe dar ${v.m}`, 's hl') + H.t(322, 26, v.te, 'hm', 'end');
    },
    lee: (v, c) => `$${R(v.x)} \\cdot ${v.f} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(c.q - v.m) < 0.6 ? `Con ${v.te} da justo ${v.m}.` : c.q < v.m ? `Con ${v.te} da ${D1(c.q)}: se queda corto.` : `Con ${v.te} da ${D1(c.q)}: se pasa.`),
  };
  // Cuánto subió: el precio de antes partido en diez, y la diferencia medida con esas partes.
  M['nr-rz-subio'] = {
    alto: 180, v: { p: 0, a: 80, b: 92, co: 0, ba: 0 },
    mandos: { p: { et: 'Porcentaje de aumento', min: 0, max: 40, paso: 5, cara: 'v', en: v => [262, 154 - 0.92 * (100 + v.p)], de: (x, y) => (154 - y) / 0.92 - 100 } },
    calc: v => ({ q: v.a * (1 + v.p / 100), m: 100 * (v.b / v.a - 1) }),
    dib(v, K, c) {
      const Y = q => 154 - 0.92 * 100 * q / v.a;
      return H.noche(180) + H.l(20, 154, 320, 154, 'lib fino') + H.r(60, Y(v.a), 56, 92, 'azul', 4) + H.p(lista(9, i => `M60 ${D1(154 - 9.2 * (i + 1))} H116`).join(' '), 'lin fino') + H.t(54, 112, v.a, 'b ha', 'end') + H.f(v.ba, H.t(88, Y(v.a) - 8, '100 %', 's hl'), 'cien') + H.t(88, 171, 'antes', 's hm') + H.r(136, Y(v.b), 56, 154 - Y(v.b), 'oro', 4) + H.t(164, Y(v.b) - 8, v.b, 'b ho') + H.t(164, 171, 'ahora', 's hm') + H.p(`M116 ${Y(v.a)} H290`, 'lil pun')
        + H.f(v.co, H.r(136, Y(v.b), 56, Y(v.a) - Y(v.b), 'verde', 3) + tinta(164, (Y(v.a) + Y(v.b)) / 2 + 5, `+${v.b - v.a}`, 's'), 'dif') + H.r(228, Y(c.q), 32, 92, 'velo2', 3) + (v.p > 0.2 ? H.r(228, Y(c.q), 32, 0.92 * v.p, 'verde', 2) : '') + H.t(292, Y(c.q) + 5, `+${R(v.p)} %`, 'hl', 'start') + H.t(244, 171, D1(c.q), 's hm');
    },
    lee: (v, c) => `$${v.a} \\cdot ${D2(1 + v.p / 100)} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(c.q - v.b) < 0.1 ? `Llega justo a ${v.b}.` : c.q < v.b ? `Con ${R(v.p)} % llega a ${D1(c.q)}. Falta.` : `Con ${R(v.p)} % llega a ${D1(c.q)}. Se pasa.`),
  };
  // Los mismos 10 mil de descuento en dos precios.
  M['nr-rz-diez'] = {
    alto: 180, v: { p: 25 },
    mandos: { p: { et: 'Porcentaje de descuento', min: 5, max: 50, paso: 5, cara: 'h', en: v => [310 - 2.6 * v.p, 118], de: x => (310 - x) / 2.6 } },
    calc: v => ({ d: 2 * v.p }),
    dib: (v, K, c) => H.noche(180) + H.t(50, 30, 'gorra: 40 mil', 's ho', 'start') + H.r(50, 38, 52, 24, 'oro', 4) + H.r(89, 38, 13, 24, 'rojo', 3) + H.t(110, 56, '−10 mil = 25 %', 'hr', 'start') + H.t(50, 94, 'chaqueta: 200 mil', 's ho', 'start') + H.r(50, 102, 260, 32, 'oro', 5) + H.r(310 - 2.6 * v.p, 102, 2.6 * v.p, 32, c.d > 10.05 ? 'rojo' : 'verde', 4) + H.l(297, 98, 297, 140, 'lib pun') + H.t(297, 154, '−10 mil', 's hm') + H.t(50, 164, `−${R(v.p)} % = −${R(c.d)} mil`, 'b hr', 'start'),
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot 200 = ${R(c.d)}$`,
    dice: (v, c) => (c.d === 10 ? 'Esos sí son 10 mil menos.' : `Un ${R(v.p)} % de 200 mil son ${R(c.d)} mil: es más de 10.`),
  };
  // Tres ventas del mismo pan: 40, 70 y 120 francos sin impuesto. Cada quien entrega el 20 % de lo que añadió.
  M['nr-rz-cadena'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Impuesto que entrega la panadera', min: 2, max: 26, paso: 2, cara: 'v', en: v => [304, 146 - 4.2 * v.t], de: (x, y) => (146 - y) / 4.2 } },
    calc: v => ({ s: 8 + 6 + v.t }),
    dib(v, K, c) {
      const col = (x, partes, k) => H.f(1, partes.map(([a, b, cls]) => H.r(x, 146 - b, 44, b - a - 1, cls, 2)).join(''), k);
      return H.noche(184) + H.l(20, 146, 324, 146, 'lib fino') + col(28, [[0, 40, 'verde']], 'c1') + col(104, [[0, 40, 'gris2'], [40, 70, 'verde']], 'c2') + col(180, [[0, 70, 'gris2'], [70, 120, 'verde']], 'c3') + H.t(50, 98, '40', 'ho') + H.t(126, 68, '70', 'ho') + H.t(202, 20, '120', 'ho') + tinta(50, 130, '+40', 's') + tinta(126, 96, '+30', 's') + tinta(202, 56, '+50', 's') + H.t(50, 162, 'campesino', 's hm') + H.t(126, 162, 'molino', 's hm') + H.t(202, 162, 'panadera', 's hm') + H.t(50, 179, 'entrega 8', 's hr') + H.t(126, 179, 'entrega 6', 's hr') + H.r(290, 146 - 4.2 * v.t, 28, 4.2 * v.t, 'rojo', 3) + H.t(304, 162, 'entrega', 's hm') + H.t(304, 179, R(v.t), 'hr') + H.t(232, 40, `total: ${R(c.s)}`, 'hl', 'start');
    },
    lee: (v, c) => `$8 + 6 + ${R(v.t)} = ${R(c.s)}$`,
    dice: (v, c) => (c.s === 24 ? 'Entre los tres entregan 24, el 20 % de 120.' : `Entre los tres serían ${R(c.s)}. El 20 % de 120 es otro número.`),
  };
  M['nr-rz-v5'] = hisVueltas([
    () => H.r(106, 8, 128, 164, 'papel', 4) + lista(4, i => H.r(120, 26 + 18 * i, 62 - 8 * (i % 2), 5, 'gris', 2) + H.r(200, 26 + 18 * i, 22, 5, 'gris2', 2)).join('') + H.l(118, 102, 222, 102, 'lin') + tinta(120, 122, 'valor', 's', 'start') + tinta(222, 122, '100', 's', 'end') + tinta(120, 140, 'IVA 19 %', 's', 'start') + tinta(222, 140, '19', 's', 'end') + tinta(120, 160, 'total', '', 'start') + tinta(222, 160, '119', '', 'end'),
    () => H.suelo(150, 180) + H.persona(70, 160, 1.2, { tela: 2, mano: [20, -40] }) + lista(6, i => H.r(146 + 28 * i, 146 - 60 * Math.pow(1.08, i), 20, 60 * Math.pow(1.08, i), i === 5 ? 'verde' : 'azul', 3)).join('') + H.t(226, 32, 'salario: +8 % cada año', 's ho'),
    () => H.r(36, 40, 116, 92, 'gris', 8) + H.r(48, 52, 92, 34, 'negro', 4) + H.r(56, 60, 34, 18, 'cielo', 2) + H.r(44, 126, 100, 12, 'papel', 2) + H.r(196, 88, 34, 46, 'papel', 2) + tinta(213, 122, 'A', 'b') + H.r(262, 74, 44, 60, 'papel', 2) + tinta(284, 114, 'A', 'b') + H.p('M236 108 H254 M248 102 L254 108 L248 114', 'lib') + H.t(246, 48, '130 % = × 1.3', 'ho'),
    () => H.r(84, 20, 172, 140, 'papel', 8) + H.r(84, 20, 172, 40, 'rojo', 8) + tinta(170, 47, 'lleva 3, paga 2', '') + lista(3, i => baguette(170, 88 + 22 * i, 0.9, `ofer${i}`)).join('') + H.t(296, 100, '−33 %', 'b hr'),
  ]);

  xpNarra('alg-13c', {
    historia: simMira('nr-rz-iva', 'Esta es la historia de un impuesto **escondido** dentro del pan.', {}, [
      ['Francia, hacia 1950. Una barra de pan pasa por muchas manos antes de llegar a la mesa.', {}],
      ['El campesino le vende al molino, y el molino a la panadera.', { ci: 0, ca: 1 }],
      ['En cada venta se cobra impuesto. Y el siguiente paga impuesto sobre ese impuesto.', { im: 1, so: 1 }],
      ['El funcionario Maurice Lauré propone otra regla: que cada uno pague solo por el valor que añadió.', { ca: 0, la: 1 }],
      ['Pero queda un problema: si el precio ya trae el impuesto adentro, ¿cómo se quita?', { q: 1 }],
    ], 'Todo aumento y todo descuento es **una multiplicación**. Y se puede deshacer.'),
    recuerda: xpLazo('alg-13', simHaz('nr-rz-venda', 'Antes de subir precios, recuerda: ¿cuánto es el **20 %** de **150**? Desenrolla la venda hasta ahí.',
      { v: { p: 5, t: 150 }, hasta: (c, v) => v.p === 20, sol: { p: 20 }, predice: { q: '20 % de 150 es…', ops: ['30', '20', '130'], bien: 0, porque: '0.20 · 150 = 30. O dos veces el 10 %, que es 15.' } }, 'Decimal por cantidad: $0.20 \\cdot 150 = 30$.')),
    ideas: [
      ['Subir y bajar', ['rz-etiqueta-desc', 'rz-propina'],
        simMira('nr-rz-pila', 'Un aumento se calcula sobre el **precio de antes** y se le suma.', { b: 80, p: 0 }, [
          ['Una harina vale 80. Sube 25 %.', {}],
          ['El 25 % de 80 es 20.', { p: 25 }, '$0.25 \\cdot 80 = 20$'],
          ['Se suma: ahora vale 100.', {}, '$80 + 20 = 100$'],
          ['Con un descuento se resta. 25 % menos de 80 deja 60.', { s: -1 }, '$80 - 20 = 60$'],
          ['También puedes ver lo que queda: si quitan 25 %, pagas el 75 %.', {}, '$0.75 \\cdot 80 = 60$'],
        ], 'Descuento de 25 % = pagar el **75 %**.'),
        simHaz('nr-rz-pila', 'Un canasto vale **90 mil** y tiene **30 %** de descuento. Baja la columna.',
          { v: { b: 90, p: 0, s: -1 }, hasta: (c, v) => v.p === 30, sol: { p: 30 }, predice: { q: '¿Cuánto se paga?', ops: ['60 mil', '27 mil', '63 mil'], bien: 2, porque: 'El 30 % de 90 es 27, y 90 − 27 = 63. Restar 30 no es quitar 30 %.' } }, 'O de una vez, lo que queda: $0.70 \\cdot 90 = 63$.')],
      ['Un solo factor', ['rz-factor', 'rz-iva'],
        simMira('nr-rz-factor', 'Subir o bajar se hace en **un paso**: multiplicar por un factor.', { b: 40 }, [
          ['El precio de antes es el 100 %: por 1 se queda igual.', {}, '$40 \\cdot 1 = 40$'],
          ['Subir 20 % es tener el 120 %: por 1.20.', { f: 1.2 }, '$1 + 0.20 = 1.20$'],
          ['Bajar 20 % es quedarse con el 80 %: por 0.80.', { f: 0.8 }, '$1 - 0.20 = 0.80$'],
          ['Subir 60 %: por 1.60.', { f: 1.6 }, '$1 + 0.60 = 1.60$'],
          ['Factor mayor que 1, sube. Menor que 1, baja.', { f: 1 }],
        ], 'Subir $p\\%$: por $1 + \\tfrac{p}{100}$. Bajar $p\\%$: por $1 - \\tfrac{p}{100}$.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-factor', 'El arriendo del molino, de **40**, sube **5 %**. Pon el **factor**.',
          { hasta: (c, v) => Math.abs(v.f - 1.05) < 0.001, sol: { f: 1.05 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['1.5', '1.05', '0.05'], bien: 1, porque: '5 % es 0.05, y 1 + 0.05 = 1.05. Por 1.5 subiría 50 %.' } }, 'Cuidado con el cero: 5 % es **0.05**. Nuevo precio, $40 \\cdot 1.05 = 42$.'))],
      ['Volver al precio de antes', ['rz-precio-original', 'rz-quita-iva'],
        simMira('nr-rz-atras', 'Un pan ya trae **20 %** de impuesto y cuesta **120**. ¿Cuánto valía sin él?', { x: 120, m: 120 }, [
          ['Al de antes se le multiplicó por 1.20 y dio 120.', {}, '$x \\cdot 1.20 = 120$'],
          ['¿Y si le quito el 20 % a 120? Da 96. Probemos.', { x: 96 }, '$120 - 24 = 96$'],
          ['Si a 96 le sumas su 20 %, llega a 115.2. No es.', {}, '$96 \\cdot 1.20 = 115.2$'],
          ['Para deshacer una multiplicación, se divide.', { x: 100 }, '$120 \\div 1.20 = 100$'],
        ], 'Para volver atrás, **divide** entre el factor.'),
        simHaz('nr-rz-atras', 'Una máquina cuesta **180** con el **20 %** ya incluido. Busca el precio de **antes**.',
          { hasta: c => Math.abs(c.q - 180) < 0.01, sol: { x: 150 }, predice: { q: '¿Cuánto valía sin impuesto?', ops: ['144', '160', '150'], bien: 2, porque: '180 ÷ 1.20 = 150. El 144 le quita 20 % a 180, que no es la base.' } }, 'El 20 % se calculó sobre 150, no sobre **180**.')],
      ['¿Cuánto cambió?', ['rz-cuanto-subio'],
        simMira('nr-rz-subio', 'Una entrada pasó de **50** a **60**. ¿Qué porcentaje subió?', { a: 50, b: 60, p: 0 }, [
          ['Primero, la diferencia: 10.', { co: 1 }, '$60 - 50 = 10$'],
          ['¿Con qué se compara? Con el precio de antes, que es el 100 %.', { ba: 1 }, `$${T(10, 50)} = 0.20$`],
          ['Entonces, la entrada subió 20 %.', { p: 20 }, '$0.20 = 20\\%$'],
          ['Otra forma: nuevo entre viejo da el factor.', {}, '$60 \\div 50 = 1.20$'],
        ], 'Cambio en %: **diferencia ÷ precio de antes**.'),
        simHaz('nr-rz-subio', 'El pan pasó de **80** a **92**. Sube la columna de la derecha hasta igualarlo.',
          { hasta: c => Math.abs(c.q - 92) < 0.01, sol: { p: 15 }, predice: { q: '¿Qué porcentaje subió?', ops: ['15 %', '12 %', '13 %'], bien: 0, porque: 'Subió 12, y 12 ÷ 80 = 0.15. Entre 92 daría 13 %: base equivocada.' } }, 'Subió 12 **pesos**, pero 15 **por ciento**.')],
    ],
    aparece: simMira('nr-rz-v5', 'Aumentos y descuentos, en la vida de **todos los días**.', {}, [
      ['En una factura de Colombia: valor, IVA de 19 % y total.', {}, '$100 \\cdot 1.19 = 119$'],
      ['Un salario que sube 8 % se multiplica por 1.08.', { s: 1 }, '$1 + 0.08 = 1.08$'],
      ['En la fotocopiadora, 130 % agranda la letra: por 1.3.', { s: 2 }],
      ['«Lleva 3, paga 2»: pagas dos tercios. Es un descuento de 33 %.', { s: 3 }, `$1 - ${T(2, 3)} \\approx 0.33$`],
    ], 'Traduce cada anuncio a **su factor**.'),
    error: simHaz('nr-rz-diez', 'Error común: creer que los mismos pesos son el mismo porcentaje. A una **gorra** de 40 mil le quitan 10 mil. A una **chaqueta** de 200 mil, también.',
      { hasta: c => c.d === 10, sol: { p: 5 }, predice: { q: 'En la gorra es 25 %. ¿Y en la chaqueta?', ops: ['25 %', '5 %', '10 %'], bien: 1, porque: '10 ÷ 200 = 0.05. Los mismos 10 mil pesan mucho menos ahí.' } }, 'El porcentaje depende de la **base**. Pregunta siempre: ¿de qué precio?'),
    problema: xpLazo('ari-operar-1', simHaz('nr-rz-cadena', 'El trigo se vende en **40**, la harina en **70** y el pan en **120**. Cada uno entrega el **20 %** de lo que añadió. Pon lo de la panadera.',
      { hasta: (c, v) => v.t === 10, sol: { t: 10 }, predice: { q: 'La panadera añadió 50. ¿Cuánto entrega?', ops: ['24', '10', '14'], bien: 1, porque: 'Solo por lo que añadió: 20 % de 50 es 10. El resto ya lo pagaron.' } }, '$8 + 6 + 10 = 24$, justo el 20 % de 120. Nadie paga impuesto **sobre impuesto**.')),
    final: simMira('nr-rz-iva', 'Volvamos al pan. La idea de **Lauré** se volvió ley el 10 de abril de 1954.', { ci: 0, la: 1 }, [
      ['La llamaron impuesto al valor añadido. En Colombia le decimos IVA.', {}],
      ['Hoy en Francia la tasa general es 20 %. Para ponerlo: por 1.20.', {}, '$100 \\cdot 1.20 = 120$'],
      ['Y para quitarlo, no se resta 20 %: se divide entre 1.20.', { hoy: 1 }, '$120 \\div 1.20 = 100$'],
      ['Más de 170 países usan ya un impuesto así.', { la: 0, mu: 1 }],
    ], 'Poner un porcentaje es **multiplicar**; quitarlo, **dividir**.'),
    cierre: 'Subir o bajar es multiplicar por un factor. Volver es dividir entre él.',
  });

  // ======================================================================================= 6 · las ballenas jorobadas que volvieron
  const ballena = (x, y, s = 1, k = 'ballena', rot = 0) => H.g(x, y, s, H.p('M-60 2 Q-60 -26 -22 -28 Q20 -28 46 -5 L56 -26 Q67 -20 64 -5 Q77 -4 77 8 L48 9 Q24 27 -24 25 Q-56 23 -60 2 Z', 'gris') + H.p('M-59 8 Q-52 24 -24 25 Q6 26 28 17 Q-16 18 -59 8 Z', 'papel') + H.p('M8 -26 Q18 -36 24 -20 Z', 'gris2') + H.p('M-24 8 Q-20 34 6 44 Q6 22 -6 9 Z', 'gris2') + H.c(-41, -3, 3.6, 'negro'), rot, k);
  const ballenero = (x, y, s = 1) => H.g(x, y, s, H.p('M-52 -14 H56 L44 8 H-44 Z', 'rojo2') + H.p('M-52 -14 H56 L54 -9 H-50 Z', 'papel') + H.r(-20, -34, 30, 20, 'papel', 2) + H.r(-15, -29, 7, 7, 'cielo', 1) + H.r(-3, -29, 7, 7, 'cielo', 1) + H.r(-12, -56, 11, 22, 'negro', 1) + H.c(-4, -66, 7, 'gris') + H.c(8, -74, 5, 'gris') + H.r(40, -22, 5, 9, 'gris2', 1) + H.l(38, -22, 58, -30, 'lin grueso'), 0, 'ballenero');
  const mar = (y, alto) => H.r(0, y, 340, alto - y, 'agua2', 14) + H.r(0, y, 340, 30, 'agua2') + H.p(`M0 ${y} Q20 ${y - 6} 40 ${y} T80 ${y} T120 ${y} T160 ${y} T200 ${y} T240 ${y} T280 ${y} T340 ${y} V${y + 9} H0 Z`, 'agua');

  M['nr-rz-ballena'] = {
    ...quieta, alto: 184, v: { n: 27, ba: 0, an: '1830', to: '27 000', q: 0, ca: 0, gr: 0 },
    dib: v => H.noche(184) + mar(66, 184) + lista(27, i => H.f(i < 1 ? 1 : c01(v.n - i), ballena(34 + 34 * (i % 9), 98 + 30 * Math.floor(i / 9), 0.23, `b${i}`), `bb${i}`)).join('') + H.t(18, 28, v.an, 'b ho', 'start') + H.t(18, 46, `${v.to} ballenas`, 'hl', 'start')
      + H.f(v.gr, ballena(236, 112, 0.85, 'madre') + ballena(148, 118, 0.38, 'cria'), 'familia')
      + H.f(v.ba, ballenero(262, 64, 0.72), 'barcoB') + H.f(v.ca, H.p('M286 26 V44 Q286 50 279 50 Q273 49 274 44 Q276 40 282 41 V28 L298 24 V40 Q298 46 291 46 Q285 45 286 40', 'lio'), 'canto') + H.f(v.q, H.r(14, 144, 184, 30, 'negro', 8) + H.t(106, 164, '¿subir 98 % alcanza?', 'ho'), 'duda'),
  };
  // Tres columnas: al principio, tras el primer cambio y tras el segundo (p2 se mide sobre la del medio).
  M['nr-rz-escalones'] = {
    alto: 184, v: { b: 500, f1: 1.2, t1: '+20 %', p2: 0, m1: 1, m2: 1 },
    mandos: { p2: { et: 'Baja del segundo año', min: 0, max: 60, paso: 5, cara: 'v', en: v => [306, 156 - 0.19 * v.b * v.f1 * (1 - v.p2 / 100)], de: (x, y, v) => 100 * (1 - (156 - y) / (0.19 * v.b * v.f1)) } },
    calc: v => ({ a: v.b * v.f1, c: v.b * v.f1 * (1 - v.p2 / 100), d: v.b * v.f1 * v.p2 / 100 }),
    dib(v, K, c) {
      const Y = q => 156 - 0.19 * q;
      return H.noche(184) + H.l(20, 156, 324, 156, 'lib fino') + H.r(34, Y(v.b), 60, 0.19 * v.b, 'azul', 4) + H.t(64, Y(v.b) - 8, v.b, 'b ha') + H.t(64, 173, 'al empezar', 's hm') + H.p(`M94 ${D1(Y(v.b))} H320`, 'li pun')
        + H.f(v.m1, H.r(136, Y(c.a), 60, 0.19 * c.a, 'azul', 4) + H.r(136, Y(c.a), 60, 0.19 * (c.a - v.b), 'verde', 3) + H.t(166, Y(c.a) - 8, R(c.a), 'b hl') + H.t(166, 173, v.t1, 's hl'), 'uno') + H.f(v.m1 * v.m2, (v.p2 > 0.2 ? H.r(238, Y(c.a), 60, 0.19 * c.d, 'velo2', 3) : '') + H.r(238, Y(c.c), 60, 0.19 * c.c, 'oro', 4) + tinta(260, Y(c.c) + 20, R(c.c), 'b') + H.t(268, 173, `−${R(v.p2)} %`, 's hr'), 'dos');
    },
    lee: (v, c) => `$${R(c.a)} - ${R(c.d)} = ${R(c.c)}$`,
    dice: (v, c) => `El ${R(v.p2)} % de ${R(c.a)} es ${R(c.d)}. Quedan ${R(c.c)}.`,
  };
  // El cuadro entero es el 100 %. Lo que queda después de dos descuentos es ancho por alto.
  M['nr-rz-cuadro'] = {
    alto: 184, v: { a: 0.8, b: 1, et: '' },
    mandos: { b: { et: 'Lo que deja el segundo', min: 0.1, max: 1, paso: 0.1, cara: 'v', en: v => [30 + 150 * v.a, 164 - 140 * v.b], de: (x, y) => (164 - y) / 140 } },
    calc: v => ({ q: v.a * v.b }),
    dib: (v, K, c) => H.noche(184) + H.r(30, 24, 150, 140, 'monte', 3) + H.r(30, 164 - 140 * v.b, 150 * v.a, 140 * v.b, 'oro', 3) + H.p(lista(9, i => `M${45 + 15 * i} 24 V164 M30 ${38 + 14 * i} H180`).join(' '), 'li fino') + H.t(30 + 75 * v.a, 179, D2(v.a), 'ho') + H.t(26, 164 - 70 * v.b + 5, D2(v.b), 's ho', 'end') + H.t(262, 56, 'queda', 's hm') + H.t(262, 80, `${R(100 * c.q)} %`, 'b ho') + H.t(262, 118, 'descuento total', 's hm') + H.t(262, 142, `${R(100 - 100 * c.q)} %`, 'b hr'),
    lee: (v, c) => `$${D2(v.a)} \\cdot ${D2(v.b)} = ${D2(c.q)}$`,
    dice: (v, c) => `El segundo quita ${R(100 - 100 * v.b)} % de lo que quedaba. Se paga el ${R(100 * c.q)} %.`,
  };
  // Un cambio que se repite cada año.
  M['nr-rz-anios'] = {
    alto: 184, v: { n: 0, r: 1.07, b: 100, me: 200 },
    mandos: { n: { et: 'Años', min: 0, max: 14, paso: 1, cara: 'h', en: v => [36 + 20 * v.n, 164], de: x => (x - 36) / 20 } },
    calc: v => ({ q: v.b * Math.pow(v.r, v.n) }),
    dib(v, K, c) {
      const u = 48 / v.b;
      return H.noche(184) + H.l(24, 148, 330, 148, 'lib fino') + lista(15, i => H.f(c01(v.n - i + 1), H.r(28 + 20 * i, 148 - u * v.b * Math.pow(v.r, i), 16, u * v.b * Math.pow(v.r, i), Math.abs(i - R(v.n)) < 0.5 ? 'oro' : 'azul', 3), `an${i}`)).join('') + H.f(v.me ? 1 : 0, H.l(24, 148 - u * v.me, 330, 148 - u * v.me, 'lil pun') + H.t(326, 142 - u * v.me, `el doble: ${v.me}`, 's hl', 'end'), 'meta') + H.t(24, 26, `año ${R(v.n)}`, 'hm', 'start') + H.t(90, 26, mil(R(c.q)), 'b ho', 'start') + H.t(326, 26, `× ${D2(v.r)} cada año`, 's hm', 'end') + H.l(36, 164, 316, 164, 'lig fino');
    },
    lee: (v, c) => `$${v.b} \\cdot ${v.r}^{${R(v.n)}} \\approx ${milT(R(c.q))}$`,
    dice: (v, c) => (c.q < v.me ? `Año ${R(v.n)}: ${R(c.q)}. Todavía no llega al doble.` : `Año ${R(v.n)}: ${R(c.q)}. Ya pasó del doble.`),
  };
  // Después de una caída, ¿cuánto hay que subir para volver?
  M['nr-rz-subida'] = {
    alto: 184, v: { b: 100, q: 40, p: 0, tc: '−60 %' },
    mandos: { p: { et: 'Porcentaje de subida', min: 0, max: 200, paso: 10, cara: 'v', en: v => [306, 154 - 116 * v.q / v.b * (1 + v.p / 100)], de: (x, y, v) => ((154 - y) / (116 * v.q / v.b) - 1) * 100 } },
    calc: v => ({ x: v.q * (1 + v.p / 100) }),
    dib(v, K, c) {
      const e = 116 / v.b, Y = q => 154 - e * q;
      return H.noche(184) + H.l(20, 154, 324, 154, 'lib fino') + H.r(40, Y(v.b), 54, e * v.b, 'azul', 4) + H.t(67, Y(v.b) - 8, R(v.b), 'b ha') + H.t(67, 171, 'antes', 's hm') + H.l(94, Y(v.b), 326, Y(v.b), 'lil pun') + H.r(138, Y(v.b), 54, e * (v.b - v.q), 'velo', 3) + H.r(138, Y(v.q), 54, e * v.q, 'fuego', 4) + H.t(165, Y(v.q) - 8, R(v.q), 'b ho') + H.t(165, 171, v.tc, 's hr') + H.r(236, Y(v.q), 54, e * v.q, 'fuego', 4) + (v.p > 0.5 ? H.r(236, Y(c.x), 54, e * (c.x - v.q), 'verde', 3) : '') + H.t(263, Math.max(14, Y(c.x) - 8), D1(c.x), 'b hl') + H.t(263, 171, `+${R(v.p)} %`, 's hl');
    },
    lee: (v, c) => `$${v.q} \\cdot ${D2(1 + v.p / 100)} = ${D1(c.x)}$`,
    dice: (v, c) => (Math.abs(c.x - v.b) < 0.1 ? `Volvió a ${v.b}: justo donde estaba.` : c.x < v.b ? `Llega a ${D1(c.x)}. Falta para ${v.b}.` : `Llega a ${D1(c.x)}: más de lo que había.`),
  };
  // Doblar y doblar: 450, 900, 1 800…
  M['nr-rz-dobles'] = {
    alto: 184, v: { k: 0 },
    mandos: { k: { et: 'Veces que se dobla', min: 0, max: 7, paso: 1, cara: 'h', en: v => [34 + 38 * v.k, 164], de: x => (x - 34) / 38 } },
    calc: v => ({ q: 450 * Math.pow(2, v.k) }),
    dib(v, K, c) {
      const a = i => 1.6 * Math.pow(2, i), corta = i => Math.min(108, a(i));
      return H.noche(184) + H.l(18, 148, 326, 148, 'lib fino') + lista(8, i => H.f(c01(v.k - i + 1), H.r(20 + 38 * i, 148 - corta(i), 28, corta(i), i === 7 ? 'verde' : Math.abs(i - v.k) < 0.5 ? 'oro' : 'azul', 3), `do${i}`)).join('') + H.l(18, 148 - 1.6 * 60, 326, 148 - 1.6 * 60, 'lil pun') + H.t(20, 44, '27 000', 's hl', 'start') + H.t(20, 24, `${mil(R(c.q))} ballenas`, 'b ho', 'start') + H.t(322, 24, `× ${R(Math.pow(2, R(v.k)))}`, 'b ha', 'end') + H.l(34, 164, 300, 164, 'lig fino');
    },
    lee: (v, c) => `$450 \\cdot ${R(Math.pow(2, R(v.k)))} = ${milT(R(c.q))}$`,
    dice: (v, c) => (c.q < 27000 ? `Tras doblar ${R(v.k)} ${R(v.k) === 1 ? 'vez' : 'veces'} hay ${mil(R(c.q))}. Falta.` : `Tras doblar ${R(v.k)} veces hay ${mil(R(c.q))}. ¡Pasó la raya!`),
  };
  M['nr-rz-v6'] = hisVueltas([
    () => H.p('M0 60 H126 V120 H0 Z', 'luna') + H.p('M126 60 H216 V120 H126 Z', 'oro') + H.p('M216 60 H340 V120 H216 Z', 'barro2') + H.r(120, 40, 14, 100, 'gris2', 4) + H.r(210, 40, 14, 100, 'gris2', 4) + tinta(60, 95, '100 %') + tinta(172, 95, '50 %') + H.t(284, 95, '25 %', '') + H.t(170, 164, 'dos vidrios oscuros', 's hm'),
    () => H.l(24, 146, 320, 146, 'lib fino') + lista(5, i => H.r(50 + 54 * i, 146 - 112 / Math.pow(2, i), 34, 112 / Math.pow(2, i), i ? 'azul' : 'rojo', 4) + H.t(67 + 54 * i, 164, `${4 * i} h`, 's hm')).join('') + H.t(230, 40, 'remedio en la sangre', 's ho'),
    () => lista(8, i => H.g(200 + 34 * (i % 4), 74 + 40 * Math.floor(i / 4), 1, H.r(-13, -7, 26, 14, 'verde', 7) + H.c(-4, 0, 2.4, 'barro2') + H.c(5, 1, 1.8, 'barro2'), 20 * (i % 3) - 20, `bac${i}`)).join('') + H.g(60, 94, 1.4, H.r(-13, -7, 26, 14, 'verde', 7) + H.c(-4, 0, 2.4, 'barro2'), 10, 'bacA') + H.p('M96 94 H160 M150 86 L160 94 L150 102', 'lib') + H.t(128, 78, '1 hora', 's ho') + H.t(60, 140, '1', 'b ho') + H.t(250, 158, '8', 'b hl'),
    () => H.r(0, 150, 340, 18, 'barro2') + H.r(0, 160, 340, 20, 'barro2', 10) + lista(5, i => lista(3 + i, j => H.e(56 + 56 * i, 146 - 9 * j, 19, 6.5, 'oro') + H.e(56 + 56 * i, 144 - 9 * j, 19, 6.5, 'luna')).join('')).join('') + H.t(170, 48, 'ahorro: × 1.05 cada año', 'ho'),
  ]);

  xpNarra('alg-13d', {
    historia: simMira('nr-rz-ballena', 'Esta es la historia de unas **ballenas** que casi desaparecen.', {}, [
      ['Atlántico Sur, 1830. Nadan unas 27 000 ballenas jorobadas. Los machos cantan bajo el agua.', { ca: 1 }],
      ['Llegan los barcos con arpones. A comienzos del siglo XX cazan unas 25 000 en doce años.', { ca: 0, ba: 1, an: '1916', to: 'unas pocas', n: 3 }],
      ['Hacia 1955 quedan unas 450.', { n: 0, an: '1955', to: '450' }],
      ['Se prohíbe cazarlas. Las que quedan empiezan a tener crías, año tras año.', { ba: 0, gr: 1, an: 'años 60', to: 'pocas' }],
      ['Si bajaron 98 %, ¿basta con que suban 98 % para volver?', { q: 1 }],
    ], 'Un cambio tras otro no se suma: cada uno mira **lo que dejó el anterior**.'),
    recuerda: xpLazo('alg-13c', simHaz('nr-rz-factor', 'En una bahía hay **300** ballenas y ese año aumentan **10 %**. Pon el **factor**.',
      { v: { f: 1, b: 300 }, hasta: (c, v) => Math.abs(v.f - 1.1) < 0.001, sol: { f: 1.1 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['10', '1.01', '1.10'], bien: 2, porque: '10 % es 0.10, y 1 + 0.10 = 1.10. Quedan 330 ballenas.' } }, 'Cada cambio tiene **su factor**. Ahora vamos a encadenarlos.')),
    ideas: [
      ['El segundo mira al primero', ['rz-dos-escalones'],
        simMira('nr-rz-escalones', 'Una población sube **20 %** y luego baja **20 %**. ¿Queda igual?', { m1: 0 }, [
          ['El primer año hay 500 ballenas.', {}],
          ['Sube 20 %: el 20 % de 500 es 100. Ahora hay 600.', { m1: 1, m2: 0 }, '$500 \\cdot 1.20 = 600$'],
          ['Baja 20 %. Pero ahora es el 20 % de 600: son 120.', { m2: 1, p2: 20 }, '$0.20 \\cdot 600 = 120$'],
          ['Quedan 480, no 500.', {}, '$600 - 120 = 480$'],
          ['El porcentaje era el mismo. La base, no.', {}, '$480 < 500$'],
        ], 'Cada cambio se calcula sobre **el resultado anterior**.'),
        simHaz('nr-rz-escalones', 'Otra bahía: **400** ballenas suben **25 %** y al año siguiente bajan **40 %**. Baja la última **columna**.',
          { v: { b: 400, f1: 1.25, t1: '+25 %', p2: 0 }, hasta: (c, v) => v.p2 === 40, sol: { p2: 40 }, predice: { q: '¿Cuántas quedan?', ops: ['340', '300', '385'], bien: 1, porque: '400 · 1.25 = 500, y el 40 % de 500 es 200. Restar 15 % daría 340.' } }, 'Primero 500, y **sobre 500** se calcula el 40 %.')],
      ['Los factores se multiplican', ['rz-factor-total', 'rz-cadena', 'rz-dos-descuentos'],
        simMira('nr-rz-cuadro', 'El museo de ballenas descuenta **30 %**, y otro **10 %** sobre lo que queda.', { a: 1, b: 1 }, [
          ['El cuadro entero es el precio: el 100 %.', {}, '$1 \\cdot 1 = 1$'],
          ['Quitar 30 % deja 0.7 de ancho.', { a: 0.7 }, '$1 - 0.30 = 0.70$'],
          ['Quitar 10 % de lo que queda deja 0.9 de alto.', { b: 0.9 }, '$1 - 0.10 = 0.90$'],
          ['Se paga 0.7 por 0.9: 63 cuadros de cien.', {}, '$0.7 \\cdot 0.9 = 0.63$'],
          ['El descuento real es 37 %, no 40 %. Y al revés da igual.', { a: 0.9, b: 0.7 }, '$0.9 \\cdot 0.7 = 0.63$'],
        ], 'Los porcentajes no se suman: los **factores se multiplican**, en cualquier orden.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-cuadro', 'Una tienda descuenta **20 %**, y además **50 %** de lo que queda. Baja el borde hasta el segundo **descuento**.',
          { hasta: (c, v) => Math.abs(v.b - 0.5) < 0.001, sol: { b: 0.5 }, predice: { q: '¿Cuánto descuento es en total?', ops: ['70 %', '40 %', '60 %'], bien: 2, porque: '0.8 · 0.5 = 0.40: pagas el 40 %, así que te descuentan el 60 %.' } }, 'Ojo: 0.40 es **lo que pagas**. El descuento es lo que falta para 1.')),
        simMira('nr-rz-factor', 'Con una subida y una bajada se hace igual. Sube **60 %** y baja **50 %**.', { b: 50, f: 1 }, [
          ['Mira un precio que empieza en 50.', {}, '$50$'],
          ['Sube 60 %: por 1.6.', { f: 1.6 }, '$50 \\cdot 1.6 = 80$'],
          ['Baja 50 %: por 0.5. Todo junto es un solo factor, 0.8.', { f: 0.8 }, '$1.6 \\cdot 0.5 = 0.8$'],
          ['Un factor de 0.8 es bajar 20 %. No subió 10 %.', {}, '$0.8 - 1 = -0.20$'],
        ], 'Multiplica los factores y compara el resultado **con 1**.'),
        simHaz('nr-rz-factor', 'Un precio de **100** sube **50 %** y después baja **20 %**. Pon el **factor total**.',
          { v: { f: 1, b: 100 }, hasta: (c, v) => Math.abs(v.f - 1.2) < 0.001, sol: { f: 1.2 }, predice: { q: 'En total, el precio…', ops: ['sube 20 %', 'sube 30 %', 'baja 10 %'], bien: 0, porque: '1.5 · 0.8 = 1.2, o sea 20 % más. El 30 % sale de restar.' } }, 'Un solo factor, **1.2**, resume los dos cambios.')],
      ['El mismo cambio muchas veces', ['rz-repite', 'rz-depreciacion'],
        simMira('nr-rz-anios', 'Una población de **1 000** crece **10 %** cada año.', { b: 1000, r: 1.1, me: 0 }, [
          ['Primer año: por 1.1. Son 1 100.', { n: 1 }, '$1\\,000 \\cdot 1.1 = 1\\,100$'],
          ['Segundo año: otra vez por 1.1, pero sobre 1 100.', { n: 2 }, '$1\\,100 \\cdot 1.1 = 1\\,210$'],
          ['Tres veces 1.1 se escribe con un 3 pequeño arriba.', { n: 3 }, '$1.1 \\cdot 1.1 \\cdot 1.1 = 1.1^{3}$'],
          ['Son 1 331. No creció 30 %, sino 33.1 %.', {}, '$1.1^{3} = 1.331$'],
          ['Si perdiera 10 % cada año, sería por 0.9 cada vez: 729.', { n: 3, r: 0.9 }, '$0.9 \\cdot 0.9 \\cdot 0.9 = 0.729$'],
        ], 'Mismo cambio, muchas veces: **el factor por sí mismo**, una vez por año.'),
        simHaz('nr-rz-anios', 'Unas ballenas crecen **7 %** cada año, y empiezan siendo **100**. Avanza **los años** hasta el primero que pase del doble.',
          { hasta: (c, v) => v.n === 11, sol: { n: 11 }, predice: { q: '¿Cuándo pasan de 200?', ops: ['Año 15', 'Año 11', 'Año 29'], bien: 1, porque: 'Sumando 7 cada año serían 15. Pero cada año el 7 % es de más ballenas.' } }, 'Crecer sobre lo crecido **acelera**: por eso 11 y no 15.')],
      ['Deshacer una caída', ['rz-vuelve'],
        simMira('nr-rz-subida', 'De **200** ballenas quedan **50**: cayó **75 %**. ¿Cuánto debe subir para volver?', { b: 200, q: 50, tc: '−75 %' }, [
          ['Quedó una cuarta parte.', {}, '$200 \\cdot 0.25 = 50$'],
          ['Si sube 75 %, llega apenas a 87.5.', { p: 75 }, '$50 \\cdot 1.75 = 87.5$'],
          ['Hay que multiplicar por 4: eso es subir 300 %.', { p: 300 }, '$50 \\cdot 4 = 200$'],
          ['¿De dónde sale el 4? De dividir entre el factor de la caída.', {}, '$1 \\div 0.25 = 4$'],
        ], 'Para deshacer una caída se sube **más** de lo que se bajó, porque la base es menor.'),
        xpLazo('alg-13c', simHaz('nr-rz-subida', 'Otra vez: de **100** quedan **40**. Cayó **60 %**. Sube la última columna hasta volver a **100**.',
          { hasta: c => Math.abs(c.x - 100) < 0.01, sol: { p: 150 }, predice: { q: '¿Qué porcentaje debe subir?', ops: ['60 %', '100 %', '150 %'], bien: 2, porque: '1 ÷ 0.4 = 2.5, y por 2.5 es subir 150 %. Con 60 % llega a 64.' } }, 'Faltan 60, pero comparados con **40**: $60 \\div 40 = 1.5$.'))],
    ],
    aparece: simMira('nr-rz-v6', 'Cambios sobre cambios, por **todas partes**.', {}, [
      ['Dos vidrios que dejan pasar la mitad de la luz: juntos dejan pasar un cuarto.', {}, '$0.5 \\cdot 0.5 = 0.25$'],
      ['De ciertos remedios, el cuerpo elimina la mitad cada cuatro horas. Luego, la mitad de lo que queda.', { s: 1 }],
      ['Una bacteria que se duplica cada 20 minutos son ocho en una hora.', { s: 2 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
      ['Un ahorro que gana 5 % al año gana también sobre lo ganado.', { s: 3 }, '$1.05 \\cdot 1.05 = 1.1025$'],
    ], 'Si el cambio mira lo que hay **ahora**, se multiplica.'),
    error: simHaz('nr-rz-cuadro', 'Error común: sumar. Un anuncio dice «**40 %** de descuento, y **60 %** más sobre lo que queda». Baja el borde.',
      { v: { a: 0.6, b: 1 }, hasta: (c, v) => Math.abs(v.b - 0.4) < 0.001, sol: { b: 0.4 }, predice: { q: '40 + 60 = 100. ¿Sale gratis?', ops: ['Sí, gratis', 'Pagas 24 %', 'Pagas 50 %'], bien: 1, porque: 'Pagas 0.6 · 0.4 = 0.24. El segundo solo quita parte de lo que quedaba.' } }, 'Dos descuentos seguidos **nunca suman**: el segundo tiene menos de dónde quitar.'),
    problema: simHaz('nr-rz-dobles', 'Quedaban **450** ballenas y antes había **27 000**. Dobla y dobla hasta pasar la **raya**.',
      { hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Cuántas veces hay que doblar?', ops: ['60 veces', '30 veces', '6 veces'], bien: 2, porque: '27 000 ÷ 450 = 60, y al doblar 6 veces ya se multiplica por 64.' } }, 'Seis dobles seguidos: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$.'),
    final: simMira('nr-rz-ballena', 'Volvamos al mar. ¿Alcanzaba con subir **98 %**?', { n: 0, an: '1955', to: '450' }, [
      ['No. Con 98 % más habría apenas unas 890.', { n: 0.9, an: 'con 98 % más', to: '890' }, '$450 \\cdot 1.98 = 891$'],
      ['Había que multiplicar por 60. Eso es subir 5 900 %.', { n: 27, an: 'por 60', to: '27 000' }, '$27\\,000 \\div 450 = 60$'],
      ['Parecía imposible. Pero cada año nacían crías de más madres.', { n: 9, an: 'los años 90', to: 'miles de' }],
      ['En 2019, un estudio calculó unas 25 000: el 93 % de las que hubo.', { n: 25, an: '2019', to: '25 000' }, '$25\\,000 \\div 27\\,000 \\approx 0.93$'],
      ['Y los machos siguen cantando.', { ca: 1 }],
    ], 'Un cambio pequeño, repetido sin parar, **mueve montañas**. O ballenas.'),
    cierre: 'Cada cambio mira el anterior: multiplica los factores, nunca sumes los porcentajes.',
  });
}
;
//#archivo js/explora-ari-potencias.js
// Aritmética · «Potenciación y radicación» contado con historias (spec 2026-12-27-aritmetica-narrada): Britney Gallivan y los doce
// dobleces (alg-21a), Arquímedes y la arena del universo (alg-21b), Kepler y los años de los planetas (alg-22a), Lichtenberg y la
// hoja que no cambia de forma (alg-22b). Cada lección va con xpNarra (js/explora-molde.js), que reparte los ejercicios de
// js/courses/aritmetica-potencias.js entre las ideas. Los ejemplos son propios: no repiten los de los ejercicios, la evaluación ni
// el gimnasio. Reemplaza las explicaciones de js/explora-alg-mundos-3-5.js (este archivo carga después).
{
  const H = HIS, M = SIM.modelos, N = Math.round, cl = x => Math.max(0, Math.min(1, x || 0));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:${a}">${s}</text>`;
  const nom = (s, n) => s.replace(/data-xk="[^"]*"/, `data-xk="${n}"`);
  const mil = simMil, media = x => cl(2 * x - 1);

  // ============================================================================================== alg-21a · doce dobleces
  // Un fajo de papel visto de lado: esquina de abajo a la izquierda en (x, y), ancho w, `capas` hojas de grueso t y fondo d.
  const fajo = (x, y, w, capas, t = 3, cls = 'papel', d = 20) => {
    const h = capas * t, q = d * 0.55, k = Math.min(capas, 32), e = h / k;
    return H.p(`M${XPK.n(x)} ${XPK.n(y - h)} L${XPK.n(x + d)} ${XPK.n(y - h - q)} H${XPK.n(x + w + d)} L${XPK.n(x + w)} ${XPK.n(y - h)} Z`, cls) + H.r(x, y - h, w, h, cls, 1)
      + H.p(`M${XPK.n(x + w)} ${XPK.n(y - h)} L${XPK.n(x + w + d)} ${XPK.n(y - h - q)} V${XPK.n(y - q)} L${XPK.n(x + w)} ${XPK.n(y)} Z`, cls === 'oro' ? 'barro2' : 'gris')
      + lista(k - 1, i => H.l(x + 1, y - (i + 1) * e, x + w - 1, y - (i + 1) * e, 'lin'));
  };
  // El salón y, al final, el centro comercial. n: dobleces de lo que hay en la mesa; largo: la tira por el piso.
  M['nr-pt-salon'] = {
    ...quieta, alto: 184, v: { n: 0, oro: 0, piz: 1, q: 0, no: 0, tira: 0, pila: 0, cap: 0 },
    dib(v) {
      const s0 = cl(1 - 2 * (v.tira + v.pila)), n = N(v.n);
      let s = H.noche(184) + H.suelo(146, 184);
      s += H.f(s0, H.r(112, 14, 204, 58, 'barro2', 5) + H.r(117, 19, 194, 48, 'hoja2', 3) + H.f(media(v.piz), H.t(214, 40, 'el reto', 's hm') + H.t(214, 58, '12 dobleces', 'b ho'), 'reto') + H.f(media(v.no), H.t(214, 40, 'nadie pasa', 's hm') + H.t(214, 58, 'de 7 u 8', 'b hr'), 'nadie') + H.f(media(v.q), H.t(214, 50, '¿por qué?', 'B ho'), 'duda')
        + H.mesa(216, 174, 1.6), 'aula');
      s += H.f(s0, H.g(0, 0, 1, fajo(148, 126, 130 / 2 ** Math.min(v.n, 2.6), 2 ** n, 2.4, v.oro > 0.5 ? 'oro' : 'papel', 16), 0, 'fajo'), 'enmesa');
      s += H.f(cl(2 * (v.tira + v.pila) - 1), lista(4, i => H.r(96 + i * 60, 34, 48, 70, 'gris2', 4) + H.r(100 + i * 60, 38, 40, 56, 'oro', 2)) + H.r(92, 24, 240, 7, 'piedra2', 2), 'vitrinas');
      s += H.f(cl(2 * v.tira - 1), H.g(0, 0, 1, H.p('M74 172 L88 162 H336 V172 Z', 'papel') + H.p('M74 172 H336 V175 H74 Z', 'gris') + H.c(82, 160, 11, 'papel') + H.c(82, 160, 4, 'gris2'), 0, 'tira') + H.t(214, 154, '1 200 metros', 'b ho'), 'larga');
      s += H.f(cl(2 * v.pila - 1), H.g(0, 0, 1, fajo(116, 174, 56, 30, 2.7, 'papel', 24), 0, 'pila') + H.f(v.cap, H.t(268, 132, '12 dobleces', 'hm') + H.t(268, 156, '4 096 capas', 'b ho'), 'cuantas'), 'monton');
      return s + nom(H.persona(50, 178, 1.35, { pelo: 'largo', tela: 2, mano: [22, -36 - 12 * v.oro] }), 'britney');
    },
  };
  // Una tira que se dobla: el borde derecho se lleva hacia la izquierda y el largo queda a la mitad. ver: m metros, c capas, f fracción.
  const DX = 24, DW = 272;
  M['nr-pt-doblez'] = {
    alto: 168, v: { n: 0, ver: 'c' },
    mandos: { n: { et: 'Dobleces', min: 0, max: 4, paso: 1, cara: 'h', en: v => [DX + DW / 2 ** v.n, 136], de: x => Math.log2(DW / Math.max(8, x - DX)) } },
    calc: v => ({ capas: 2 ** N(v.n), m: 1200 / 2 ** N(v.n) }),
    dib(v, K, c) {
      const w = DW / 2 ** v.n, n = N(v.n);
      return H.noche(168) + H.suelo(118, 168) + H.r(DX, 113, DW, 5, 'velo2', 2) + H.g(0, 0, 1, fajo(DX, 118, w, c.capas), 0, 'fajo')
        + H.t(316, 28, n === 1 ? '1 doblez' : `${n} dobleces`, 'hm', 'end') + H.t(316, 62, v.ver === 'm' ? `${mil(c.m)} m` : v.ver === 'f' ? `ancho: ${n ? `1/${2 ** n}` : '1'}` : c.capas === 1 ? '1 capa' : `${c.capas} capas`, 'B ho', 'end');
    },
    lee: (v, c) => { const n = N(v.n); return v.ver === 'm' ? `$1200 \\div ${2 ** n} = ${c.m}$` : v.ver === 'f' ? `$2^{${n ? -n : 0}} = ${n ? `\\tfrac{1}{${2 ** n}}` : 1}$` : `$2^{${n}} = ${c.capas}$`; },
    dice: (v, c) => (v.ver === 'm' ? `La tira mide ${mil(c.m)} metros de largo.` : v.ver === 'f' ? (N(v.n) ? `Quedó en 1 de ${2 ** N(v.n)} partes del ancho.` : 'Sin doblar: el ancho completo.') : `Con ${N(v.n)} dobleces hay ${c.capas} ${c.capas === 1 ? 'capa' : 'capas'}.`),
  };
  // Una caja de rollos de papel: k por arista; d dice si es una fila (1), un piso (2) o la caja entera (3).
  const rollo = (x, y, n) => H.g(x, y, 1, H.e(0, 0, 12, 5, 'gris') + H.r(-12, -19, 24, 19, 'papel') + H.r(3, -19, 9, 19, 'velo') + H.e(0, -19, 12, 5, 'papel') + H.e(0, -19, 11, 4.2, 'velo') + H.e(0, -19, 4, 1.7, 'negro'), 0, n);
  M['nr-pt-rollos'] = {
    alto: 180, v: { k: 1, d: 3, t: '' },
    mandos: { k: { et: 'Rollos por arista', min: 1, max: 4, paso: 1, cara: 'h', en: v => [62 + v.k * 27, 158], de: x => (x - 62) / 27 } },
    calc: v => ({ n: N(v.k) ** N(v.d) }),
    dib(v, K, c) {
      const k = N(v.k), d = N(v.d), J = d > 1 ? k : 1, L = d > 2 ? k : 1; let s = H.noche(180) + H.suelo(118, 180);
      for (let j = J - 1; j >= 0; j--) for (let l = 0; l < L; l++) for (let i = 0; i < k; i++) s += rollo(62 + i * 27 + j * 12, 140 - l * 23 - j * 9, `r${i}${j}${l}`);
      return s + H.t(262, 62, ['', 'una fila', 'un piso', 'una caja'][d], 'hm') + H.t(262, 90, `${c.n} ${c.n === 1 ? 'rollo' : 'rollos'}`, 'B ho') + H.t(262, 116, v.t || '', 'b hl');
    },
    lee: (v, c) => `$${Array(N(v.d)).fill(N(v.k)).join(' \\cdot ')} = ${c.n}$`,
    dice: (v, c) => `Con ${N(v.k)} por arista, la caja lleva ${c.n} ${c.n === 1 ? 'rollo' : 'rollos'}.`,
  };
  // Multiplicar por −2: la cinta se estira al doble y pasa al otro lado del doblez (el 0). par = 0: el menos queda afuera, −2ⁿ.
  const VU = 9, val2 = (n, par, b = 2) => (par ? (-b) ** n : -(b ** n)), entre = (f, x) => { const a = Math.floor(x), t = x - a; return f(a) + (t ? (f(a + 1) - f(a)) * t : 0); };
  M['nr-pt-voltea'] = {
    alto: 166, v: { n: 0, par: 1, b: '2' },
    mandos: { n: { et: 'Cuántos factores', min: 0, max: 4, paso: 1, cara: 'h', en: v => [170 + VU * entre(k => val2(k, v.par), v.n), 141], de: (x, y, v) => [0, 1, 2, 3, 4].reduce((a, k) => (Math.abs(170 + VU * val2(k, v.par) - x) < Math.abs(170 + VU * val2(a, v.par) - x) ? k : a), 0) } },
    calc: v => ({ r: val2(N(v.n), v.par > 0.5, +v.b) }),
    dib(v, K, c) {
      const n = N(v.n), par = v.par > 0.5, x = VU * entre(k => val2(k, par, +v.b), v.n);
      return H.noche(166) + H.r(20, 58, 150, 58, 'velo', 6) + H.g(0, 0, 1, H.r(Math.min(170, 170 + x), 70, Math.abs(x), 26, x < 0 ? 'rojo' : 'azul', 3) + H.r(Math.min(170, 170 + x), 88, Math.abs(x), 8, 'velo', 3), 0, 'cinta') + H.l(170, 52, 170, 104, 'lib pun')
        + H.l(20, 100, 320, 100, 'li') + [-16, -8, 8, 16].map(q => H.l(170 + q * VU, 97, 170 + q * VU, 104) + H.t(170 + q * VU, 116, String(q).replace('-', '−'), 's hm')).join('') + H.t(170, 116, '0', 's hm')
        + H.g(0, 0, 1, H.t(170, 24, n ? (par ? lista(n, () => `(−${v.b})`) : `−(${Array(n).fill(v.b).join(' · ')})`) : par ? '1' : '−1', 'b ho') + H.t(170, 46, `= ${String(c.r).replace('-', '−')}`, `b ${c.r < 0 ? 'hr' : 'ha'}`), 0, 'cuenta');
    },
    lee: (v, c) => `$${v.par > 0.5 ? `(-${v.b})` : `-${v.b}`}^{${N(v.n)}} = ${c.r}$`,
    dice: (v, c) => (v.par < 0.5 ? 'El menos está afuera: siempre queda a la izquierda del cero.' : N(v.n) ? `Van ${N(v.n)} vueltas al otro lado: queda ${c.r < 0 ? 'a la izquierda, negativo' : 'a la derecha, positivo'}.` : 'Todavía no hay factores: la cinta mide 1.'),
  };
  // Escalera de potencias de b: cada escalón hacia abajo divide entre b. Se ve el valor de lo ya pisado.
  const EY = i => 48 + i * 13, valE = (b, e) => (e >= 0 ? `${b ** e}` : `1/${b ** -e}`), texE = (b, e) => (e >= 0 ? `${b ** e}` : `\\tfrac{1}{${b ** -e}}`);
  M['nr-pt-escalon'] = {
    alto: 178, v: { b: '5', k: 3 },
    mandos: { k: { et: 'Exponente', min: -3, max: 3, paso: 1, cara: 'h', en: v => [38 + (3 - v.k) * 44, EY(3 - v.k) - 25], de: x => 3 - (x - 38) / 44 } },
    calc: v => ({ e: N(v.k) }),
    dib: (v, K, c) => H.noche(178) + [0, 1, 2, 3, 4, 5, 6].map(i => { const e = 3 - i, on = e === c.e; return H.r(17 + i * 44, EY(i), 42, 166 - EY(i), on ? 'oro' : e >= c.e ? 'azul' : 'gris2', 4) + (on || e >= c.e ? tinta(38 + i * 44, EY(i) + 17, `${v.b}${sup(e)}`, 'b') + tinta(38 + i * 44, EY(i) + 35, valE(v.b, e), 's') : H.t(38 + i * 44, EY(i) + 17, `${v.b}${sup(e)}`, 'b hm') + H.t(38 + i * 44, EY(i) + 35, '?', 's hm')); }).join(''),
    lee: (v, c) => `$${v.b}^{${c.e}} = ${texE(v.b, c.e)}$`,
    dice: (v, c) => (c.e === 3 ? `Arriba: ${v.b ** 3}. Cada escalón hacia abajo divide entre ${v.b}.` : `${valE(v.b, c.e + 1)} entre ${v.b} da ${valE(v.b, c.e)}.`),
  };
  // Lo que se cree (2 · n) y lo que pasa (2ⁿ), en pilas de papel.
  M['nr-pt-pilas'] = {
    alto: 180, v: { n: 4 },
    mandos: { n: { et: 'Dobleces', min: 1, max: 5, paso: 1, cara: 'v', en: v => [306, 160 - 4 * 2 ** v.n], de: (x, y) => Math.log2(Math.max(1, (160 - y) / 4)) } },
    calc: v => ({ a: 2 * N(v.n), b: 2 ** N(v.n) }),
    dib: (v, K, c) => H.noche(180) + H.suelo(160, 180) + H.g(0, 0, 1, fajo(64, 160, 60, c.a, 4, 'barro', 18), 0, 'mal') + H.g(0, 0, 1, fajo(206, 160, 60, c.b, 4, 'papel', 18), 0, 'bien')
      + H.t(16, 28, `${N(v.n)} ${N(v.n) === 1 ? 'doblez' : 'dobleces'}`, 'b hm', 'start') + H.t(94, 176, `2 · ${N(v.n)} = ${c.a}`, 'hr') + H.t(236, 176, `2${sup(N(v.n))} = ${c.b}`, 'hl'),
    lee: (v, c) => `$2 \\cdot ${N(v.n)} = ${c.a} \\qquad 2^{${N(v.n)}} = ${c.b}$`,
    dice: (v, c) => (c.a === c.b ? `Con ${N(v.n)} las dos pilas quedan iguales.` : `Se llevan ${c.b - c.a} capas de diferencia.`),
  };
  // Una hoja de 0.1 mm: a los n dobleces, la pila junto a una persona de 1.60 m.
  const PA = n => 2 ** n / 10000 * 45;
  M['nr-pt-altura'] = {
    alto: 184, v: { n: 10 },
    mandos: { n: { et: 'Dobleces', min: 10, max: 15, paso: 1, cara: 'v', en: v => [146, 168 - PA(v.n)], de: (x, y) => Math.log2(Math.max(4, 168 - y) / 45 * 10000) } },
    calc: v => ({ m: Math.round(2 ** N(v.n) / 100) / 100, c: 2 ** N(v.n) }),
    dib(v, K, c) {
      const h = PA(v.n);
      return H.noche(184) + H.suelo(168, 184) + [1, 2, 3].map(q => H.l(40, 168 - q * 45, 238, 168 - q * 45, 'li pun') + H.t(34, 172 - q * 45, `${q} m`, 's hm', 'end')).join('')
        + H.g(0, 0, 1, H.r(64, 168 - h, 58, h, 'papel', 1) + H.r(108, 168 - h, 14, h, 'velo', 1) + lista(Math.floor(h / 5), i => H.l(65, 165 - i * 5, 121, 165 - i * 5, 'lin')), 0, 'pila') + nom(H.persona(206, 170, 0.92, { tela: 3, piel: 2 }), 'alguien')
        + H.t(284, 100, `${N(v.n)} dobleces`, 'hm') + H.t(284, 122, `${mil(c.c)}`, 'b ho') + H.t(284, 138, 'capas', 's hm');
    },
    lee: (v, c) => `$2^{${N(v.n)}} = ${mil(c.c).replace(/ /g, '\\,')}$`,
    dice: (v, c) => `La pila mide ${c.m < 1 ? `${N(c.m * 100)} cm` : `${c.m} m`}.`,
  };
  const rama = (x, y, a, l, k) => { if (!k) return H.c(x, y, 2.6, 'rojo'); const p = [a - 0.42, a + 0.42].map(b => [x + l * Math.sin(b), y + l * Math.cos(b), b]); return p.map(q => H.l(x, y, q[0], q[1], k > 2 ? 'lir' : 'lir fino') + rama(q[0], q[1], q[2], l * 0.76, k - 1)).join(''); };
  M['nr-pt-v1'] = hisVueltas([
    () => [[1, 44], [2, 128], [4, 212], [8, 296]].map(([n, x]) => H.c(x, 86, 34, 'velo2') + lista(n, i => { const a = i / n * 6.283 + 0.4, d = n === 1 ? 0 : n === 2 ? 13 : 17, q = [24, 14, 11, 8.5][Math.log2(n)]; return H.c(x + d * Math.cos(a), 86 + d * Math.sin(a), q, 'barro') + H.c(x + d * Math.cos(a), 86 + d * Math.sin(a), q * 0.32, 'rojo'); }) + H.t(x, 146, n, 'b ho')).join(''),
    () => H.p('M160 20 V46', 'lib grueso') + H.g(0, 0, 1, H.p('M146 52 Q88 48 68 104 Q58 150 80 162 Q132 164 148 128 Z', 'velo2') + H.p('M174 52 Q232 48 252 104 Q262 150 240 162 Q188 164 172 128 Z', 'velo2'), 0, 'pulmon') + H.g(0, 0, 1, rama(160, 46, 0, 36, 5), 0, 'bronquios') + H.t(296, 40, '2 · 2 · 2…', 'ho'),
    () => H.r(30, 44, 280, 76, 'gris2', 8) + lista(10, i => H.r(41 + i * 26.5, 58, 20, 48, 'hueco', 6) + H.r(43 + i * 26.5, i % 3 ? 60 : 84, 16, 20, i % 3 ? 'lima' : 'gris', 4)) + H.t(170, 152, '10 interruptores: 1 024 mensajes', 'ho'),
    () => lista(8, i => H.r(24, 14 + i * 19, 40, 13, i % 2 ? 'azul' : 'oro', 3)) + lista(4, i => H.p(`M64 ${20.5 + i * 38} H86 V${39.5 + i * 38} H64 M86 ${30 + i * 38} H110`, 'lib fino') + H.r(110, 23 + i * 38, 40, 14, 'papel', 3)) + lista(2, i => H.p(`M150 ${30 + i * 76} H172 V${68 + i * 76} H150 M172 ${49 + i * 76} H196`, 'lib fino') + H.r(196, 42 + i * 76, 40, 14, 'papel', 3)) + H.p('M236 49 H258 V125 H236 M258 87 H276', 'lib fino') + H.p('M280 66 H312 Q312 92 300 96 V106 H308 V112 H284 V106 H292 V96 Q280 92 280 66 Z', 'oro'),
  ]);

  xpNarra('alg-21a', {
    historia: simMira('nr-pt-salon', 'Esta historia empieza con un reto que suena **facilísimo**: doblar por la mitad.', {}, [
      ['Pomona, California, 2001. En una clase lanzan un reto: doblar algo por la mitad doce veces.', {}],
      ['Suena fácil. Pero mucha gente repite que nadie pasa de siete u ocho dobleces.', { piz: 0, no: 1, n: 1 }],
      ['Britney Gallivan, de secundaria, lo logra con una lámina de oro finísima.', { oro: 1, n: 3, no: 0, piz: 1 }],
      ['Le piden repetirlo con papel. Y el papel se vuelve un ladrillo que ya nadie dobla.', { oro: 0, n: 4 }],
      ['Solo son doce dobleces. ¿Por qué cuesta tanto?', { piz: 0, q: 1 }],
    ], 'La respuesta está en **cuántas capas** hay después de cada doblez.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-pt-doblez', 'Una tira de 1 200 m. Cada doblez la **divide entre 2**. Llévale el borde a la izquierda hasta que mida 150 m.',
      { v: { ver: 'm' }, hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: '¿Cuántos dobleces hacen falta?', ops: ['3', '4', '8'], bien: 0, porque: '1 200, 600, 300, 150: tres mitades. Entre 8 queda dividida, pero en tres pasos.' } }, 'Tres veces entre 2 es lo mismo que una vez entre 8.')),
    ideas: [
      ['Doblar es multiplicar', ['pt-doblar'],
        simMira('nr-pt-doblez', 'Ahora no mires el largo. Cuenta las **capas** de papel.', {}, [
          ['Sin doblar hay una sola capa.', {}, '$1$'],
          ['Un doblez, y hay dos: una encima de la otra.', { n: 1 }, '$2$'],
          ['El segundo doblez vuelve dos cada una de las que ya había.', { n: 2 }, '$2 \\cdot 2 = 4$'],
          ['El tercero duplica otra vez.', { n: 3 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
          ['Repetir el mismo factor se escribe corto, con un número pequeño arriba.', {}, '$2 \\cdot 2 \\cdot 2 = 2^3$'],
        ], 'Cada doblez **multiplica por 2**. Multiplicar repetido se llama **potencia**.'),
        simHaz('nr-pt-doblez', 'Dobla la tira hasta que tenga **16 capas**.',
          { hasta: c => c.capas === 16, sol: { n: 4 }, predice: { q: '¿Cuántos dobleces son?', ops: ['4', '8', '16'], bien: 0, porque: '8 es la mitad de 16, pero cada doblez duplica: 2, 4, 8, 16. Van cuatro.' } }, '$2^4 = 16$: cuatro dobleces, dieciséis capas.')],
      ['Base y exponente', ['pt-base-exp', 'pt-lado-area-vol'],
        simMira('nr-pt-rollos', 'Para tanto papel hacen falta **rollos**. Empácalos y aparecen otras potencias.', { k: 2, d: 1 }, [
          ['Una fila de 2 rollos.', { t: '2¹' }, '$2^1 = 2$'],
          ['Un piso: 2 filas de 2. Se dice «dos al cuadrado».', { d: 2, t: '2²' }, '$2 \\cdot 2 = 2^2$'],
          ['Una caja: 2 pisos iguales. Se dice «dos al cubo».', { d: 3, t: '2³' }, '$2 \\cdot 2 \\cdot 2 = 2^3$'],
          ['El número que se repite es la base. El pequeño, el exponente: cuántas veces va.', {}, '$\\text{base}^{\\,\\text{exponente}}$'],
          ['Con 4 por lado, un piso lleva 4 por 4.', { k: 4, d: 2, t: '4²' }, '$4^2 = 16$'],
        ], '**Base**: el factor que se repite. **Exponente**: cuántas veces se repite.'),
        simHaz('nr-pt-rollos', 'Alarga la arista de la caja hasta **3 rollos** de largo, 3 de fondo y 3 de alto.',
          { hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántos rollos lleva la caja?', ops: ['9', '27', '6'], bien: 1, porque: 'Un piso lleva 3 · 3 = 9, y son 3 pisos: 27. El exponente no multiplica a la base.' } }, '$3^3 = 27$, y no $3 \\cdot 3 = 9$.'),
        xpHaz('casillas', 'Escribe cada multiplicación como **potencia**.', { filas: [{ tex: '$6 \\cdot 6 \\cdot 6 \\cdot 6$', r: '6⁴' }, { tex: '$10 \\cdot 10 \\cdot 10$', r: '10³' }], fichas: ['6⁴', '4⁶', '10³', '30', '24'], pista: 'Cuenta cuántas veces aparece el factor: ese número es el exponente.' }, 'El factor es la base; las veces, el exponente.')],
      ['El signo y los paréntesis', ['pt-signo'],
        simMira('nr-pt-voltea', 'Doblar pasa el papel **al otro lado** de la raya. Eso hace también un factor negativo.', {}, [
          ['La raya del doblez es el cero. Multiplicar por −2 estira al doble y voltea.', { n: 1 }, '$(-2)^1 = -2$'],
          ['Otra vez por −2: vuelve a la derecha. Dos vueltas se cancelan.', { n: 2 }, '$(-2)^2 = 4$'],
          ['Con tres vueltas termina a la izquierda.', { n: 3 }, '$(-2)^3 = -8$'],
          ['Sin paréntesis, el exponente toca solo al 2. El menos espera afuera.', { n: 2, par: 0 }, '$-2^2 = -(2 \\cdot 2) = -4$'],
          ['Con base −1 solo importa si las vueltas son pares.', { par: 1, n: 4, b: '1' }, '$(-1)^{100} = 1 \\quad (-1)^{101} = -1$'],
        ], 'Base negativa: exponente **par** da positivo e **impar**, negativo. Sin paréntesis, el menos va al final.'),
        xpLazo('ari-signos-3', simHaz('nr-pt-voltea', 'Lleva la punta de la cinta hasta $(-2)^4$: **cuatro** vueltas.',
          { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Dónde termina?', ops: ['−16', '−8', '16'], bien: 2, porque: 'Cuatro vueltas son dos parejas, y cada pareja de menos da más: 4 · 4 = 16.' } }, 'Menos por menos da más: por eso los signos se cancelan **de dos en dos**.'))],
      ['Cero dobleces', ['pt-valen-igual'],
        simMira('nr-pt-doblez', '¿Y si vas **hacia atrás**, desdoblando? Cada paso divide entre 2.', { n: 3 }, [
          ['Tres dobleces, ocho capas.', {}, '$2^3 = 8$'],
          ['Desdobla una vez: la mitad.', { n: 2 }, '$2^2 = 4$'],
          ['Otra. Con exponente 1 queda la base sola.', { n: 1 }, '$2^1 = 2$'],
          ['Otra más: cero dobleces. No quedan cero capas, queda una.', { n: 0 }, '$2^0 = 1$'],
          ['Pasa con toda base que no sea cero. Aparte: uno por uno sigue dando 1, y cero por cero, 0.', { ver: 'f' }, '$1^9 = 1 \\quad 0^4 = 0$'],
        ], '$a^1 = a$ y $a^0 = 1$: sin dobleces, la hoja **sigue ahí**. ($0^0$ queda por fuera.)'),
        simHaz('nr-pt-escalon', 'En esta escalera la base es **5**. Baja la marca hasta el exponente **0**.',
          { hasta: c => c.e === 0, sol: { k: 0 }, predice: { q: '¿Cuánto vale 5⁰?', ops: ['0', '5', '1'], bien: 2, porque: '125, 25, 5… y 5 entre 5 da 1. El exponente 0 no vuelve cero a la potencia.' } }, '125, 25, 5, **1**: cada escalón divide entre la base.')],
      ['Exponente negativo', ['pt-escalera', 'pt-recorte'],
        simMira('nr-pt-escalon', 'La escalera **sigue bajando** después del 1. ¿Qué hay ahí?', { b: '2', k: 0 }, [
          ['Desde 1 se sigue dividiendo entre 2: un medio.', { k: -1 }, '$2^{-1} = \\tfrac12$'],
          ['Otro escalón: la mitad de un medio es un cuarto.', { k: -2 }, '$2^{-2} = \\tfrac14$'],
          ['Y otro: un octavo. Abajo está la potencia de siempre.', { k: -3 }, '$2^{-3} = \\tfrac{1}{2^3} = \\tfrac18$'],
          ['El menos del exponente no hace negativo el número: lo manda abajo.', { b: '10', k: -2 }, '$10^{-2} = \\tfrac{1}{100} = 0.01$'],
        ], '$a^{-n} = \\tfrac{1}{a^n}$: un pedazo **pequeño**, no un número negativo.'),
        xpLazo('ari-fracciones-4', simHaz('nr-pt-doblez', 'Mira el **ancho** que queda: la mitad, la mitad de la mitad… Dobla hasta tener **1/8** del ancho.',
          { v: { ver: 'f' }, hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: '¿Qué potencia de 2 es 1/8?', ops: ['2⁻³', '2⁻⁸', '−2³'], bien: 0, porque: '1/8 es 1 entre 2 · 2 · 2: tres mitades seguidas. No es un número negativo.' } }, 'El mismo doblez hace dos cosas: $2^3$ capas y $2^{-3}$ del ancho.')),
        simHaz('nr-pt-escalon', 'Otra vez la base **5**. Baja hasta el exponente **−2**.',
          { v: { k: 0 }, hasta: c => c.e === -2, sol: { k: -2 }, predice: { q: '¿Cuánto vale 5⁻²?', ops: ['−25', '1/25', '−10'], bien: 1, porque: '1 entre 5 y otra vez entre 5: 1/25. Es pequeño, pero sigue siendo positivo.' } }, '$5^{-2} = \\tfrac{1}{5^2} = \\tfrac{1}{25}$')],
    ],
    aparece: simMira('nr-pt-v1', 'Duplicar una y otra vez: así trabajan también **el cuerpo** y las máquinas.', {}, [
      ['Empezaste siendo una célula. Se partió en dos, y cada una en dos: 2, 4, 8…', {}, '$2^3 = 8$'],
      ['Tus bronquios se dividen en dos unas 23 veces hasta llegar al fondo del pulmón.', { s: 1 }, '$2^{23}$'],
      ['Con diez interruptores de una memoria se pueden escribir 1 024 mensajes distintos.', { s: 2 }, '$2^{10} = 1024$'],
      ['Y un torneo va al revés: 8 equipos, y en tres rondas queda uno.', { s: 3 }, '$8 = 2^3$'],
    ], 'Donde cada cosa se vuelve dos, o tres, hay una **potencia**.'),
    error: simHaz('nr-pt-pilas', 'Hay quien cree que 4 dobleces dan **2 · 4** capas. Baja a 2 dobleces: ahí las dos pilas quedan **iguales**.',
      { hasta: c => c.a === c.b, sol: { n: 2 }, predice: { q: '¿Cuándo dan lo mismo 2 · n y 2ⁿ?', ops: ['Siempre', 'Solo en 1 y 2', 'Nunca'], bien: 1, porque: 'Con 1 doblez hay 2 y con 2 hay 4. Desde el tercero, multiplicar deja atrás a sumar.' } }, 'El exponente dice **cuántas veces**, no es otro factor: $2^3 = 8$.'),
    errorJuegos: [],
    problema: simHaz('nr-pt-altura', 'Una hoja tiene 0.1 mm de grueso. Dóblala hasta que la pila **pase** a una persona de 1.60 m.',
      { hasta: (c, v) => v.n === 14, sol: { n: 14 }, predice: { q: '¿Cuántos dobleces hacen falta?', ops: ['14', '160', '16 000'], bien: 0, porque: 'Con 13 mide 82 cm y el 14 la duplica: 1.64 m. Hacen falta 16 000 capas, no dobleces.' } }, '$2^{14} = 16\\,384$ capas de 0.1 mm: 1.64 m.'),
    final: simMira('nr-pt-salon', 'Vuelve con **Britney**. Ya sabes a qué se enfrentaba.', { q: 1, piz: 0, n: 4 }, [
      ['Hizo primero las cuentas: cada doblez duplica las capas y gasta papel en la curva.', {}],
      ['La salida: una tira larguísima y delgada. Papel higiénico, unos 1 200 metros.', { tira: 1, q: 0 }],
      ['27 de enero de 2002, en un centro comercial. Fueron siete u ocho horas de trabajo en el piso.', {}],
      ['Doce dobleces. La pila tenía miles de capas.', { tira: 0, pila: 1, cap: 1 }, '$2^{12} = 4096$'],
      ['¿Y uno más? Ese solo doblez agrega tantas capas como los doce anteriores juntos.', { cap: 0.99 }, '$2^{13} = 8192$'],
    ], 'Doce pasos parecen pocos. Pero no se suman: se **multiplican**.'),
    cierre: 'Una potencia repite un factor: la base dice cuál y el exponente, cuántas veces.',
  });

  // ============================================================================================== alg-21b · la arena del universo
  const ficha = (x, y, s, cls, n, q = 10) => H.g(x, y, 1, H.c(0, 0, q, cls) + H.c(-3, -3, q * 0.32, 'velo2') + tinta(0, 4, s, 's'), 0, n);
  const granos = (x, y, r, n) => lista(n, i => { const a = i * 2.39996, d = r * Math.sqrt((i + 0.5) / n) * 0.93; return H.c(x + d * Math.cos(a), y + d * Math.sin(a), 1.5 + (i % 3) * 0.35, i % 4 ? 'oro' : 'barro'); });
  M['nr-pt-arena'] = {
    ...quieta, alto: 186, v: { inf: 0, esf: 0, max: 0, q: 0, ord: 0, reg: 0, fin: 0, mas: 0 },
    dib: v => H.noche(186, { luna: [128, 32] }) + H.r(0, 116, 340, 40, 'agua') + H.r(0, 126, 340, 10, 'agua2') + H.p('M0 146 Q90 132 190 142 T340 136 V186 H0 Z', 'oro') + H.p('M150 158 Q206 104 262 154 Q208 168 150 158 Z', 'barro') + lista(26, i => H.c(12 + (i * 53) % 318, 164 + (i * 7) % 18, 1.4, 'barro2'))
      + H.f(media(v.esf), H.g(0, 0, 1, H.c(222, 76, 64, 'velo2') + granos(222, 76, 60, 130) + H.c(222, 76, 14, 'lib fino') + H.c(222, 76, 7, 'fuego') + H.c(235, 71, 3.4, 'azul') + H.c(222, 76, 64, 'lio pun'), 0, 'esfera'), 'bola')
      + H.f(media(v.inf), H.t(222, 76, '¿infinitos?', 'B hm'), 'inf') + H.f(media(v.max), H.t(222, 46, 'la última palabra', 'hm') + H.t(222, 76, '100 000 000', 'B ho'), 'max') + H.f(media(v.q), H.t(222, 80, '¿?', 'B hr'), 'q')
      + H.f(media(v.ord), H.t(222, 44, 'segundo orden', 'hm') + H.t(222, 72, 'desde 10⁸', 'B ho'), 'ord') + H.f(media(v.reg), H.t(222, 44, 'juntar es sumar', 'hm') + H.t(222, 72, '10⁸ · 10³ = 10¹¹', 'b hl'), 'reg')
      + H.f(media(v.fin), H.r(164, 146, 116, 30, 'negro', 8) + H.t(222, 167, '10⁶³ granos', 'b ho'), 'fin') + H.f(media(v.mas), H.t(222, 44, 'y aún quedaban', 'hm') + H.t(222, 72, 'nombres de sobra', 'b ho'), 'mas')
      + nom(H.persona(66, 176, 1.35, { pelo: 'barba', tela: 1, mano: [22, -34 - 16 * cl(v.esf + v.reg)] }), 'arquimedes'),
  };
  // Una cuerda de factores: m azules y n dorados. El total se cuenta de corrido.
  M['nr-pt-cuerda'] = {
    alto: 158, v: { m: 8, n: 0, b: '10', ox: 0 },
    mandos: { n: { et: 'Factores dorados', min: 0, max: 6, paso: 1, cara: 'h', en: v => [12 + v.ox + (v.m + v.n) * 21.5, 118], de: (x, y, v) => (x - 12 - v.ox) / 21.5 - v.m } },
    calc: v => ({ t: N(v.m) + N(v.n) }),
    dib(v, K, c) {
      const x = i => 22 + v.ox + i * 21.5, w = 21.5, m = v.m, n = v.n;
      return H.noche(158) + H.l(x(0) - 10, 82, x(m + n) - 10, 82, 'lib') + H.p(`M${x(0) - 8} 62 V54 H${x(m) - 14} V62`, 'lia fino') + H.t((x(0) + x(m) - w) / 2, 46, `${v.b}${sup(N(m))}`, 'b ha')
        + H.f(cl(n), H.p(`M${x(m) - 8} 62 V54 H${Math.max(x(m) - 6, x(m + n) - 14)} V62`, 'lio fino') + H.t((x(m) + x(m + n) - w) / 2, 46, `${v.b}${sup(Math.max(1, N(n)))}`, 'b ho'), 'dor')
        + lista(Math.ceil(m), i => ficha(x(i), 82, v.b, 'azul', `a${i}`)) + lista(Math.ceil(n), i => H.f(cl(n - i), ficha(x(m + i), 82, v.b, 'oro', `d${i}`), `fd${i}`)) + H.t(170, 18, `${c.t} factores`, 's hm');
    },
    lee: (v, c) => `$${v.b}^{${N(v.m)}} \\cdot ${v.b}^{${N(v.n)}} = ${v.b}^{${c.t}}$`,
    dice: (v, c) => `${N(v.m)} factores y ${N(v.n)} más: ${c.t} en total.`,
  };
  // Una fracción de factores: cada uno de abajo tacha uno de arriba.
  M['nr-pt-tacha'] = {
    alto: 172, v: { p: 6, q: 0 },
    mandos: { q: { et: 'Factores abajo', min: 0, max: 8, paso: 1, cara: 'h', en: v => [34 + v.q * 27, 150], de: x => (x - 34) / 27 } },
    calc: v => ({ e: N(v.p) - N(v.q) }),
    dib(v, K, c) {
      const x = i => 48 + i * 27, q = v.q, p = N(v.p);
      const una = (i, y, hay, ta, cls, n) => H.f(hay, H.g(x(i), y, 1, H.c(0, 0, 11.5, ta ? 'gris2' : cls) + (ta ? H.t(0, 4, '10', 's hm') + H.l(-10, 10, 10, -10, 'lir') : tinta(0, 4, '10', 's')), 0, n), `f${n}`);
      return H.noche(172) + H.l(30, 86, 270, 86, 'lib') + lista(p, i => una(i, 58, 1, i < N(q), 'azul', `n${i}`)) + lista(Math.ceil(q), i => una(i, 114, cl(q - i), i < p, 'rojo', `d${i}`))
        + H.t(306, 64, `10${sup(p)}`, 'b ha') + H.t(306, 120, `10${sup(N(q))}`, 'b hr') + H.t(48, 28, c.e > 0 ? `quedan ${c.e} arriba` : c.e < 0 ? `quedan ${-c.e} abajo` : 'no queda ninguno: 1', 'ho', 'start');
    },
    lee: (v, c) => `$\\dfrac{10^{${N(v.p)}}}{10^{${N(v.q)}}} = 10^{${c.e}}$`,
    dice: (v, c) => (c.e > 0 ? `Cada 10 de abajo se va con uno de arriba. Quedan ${c.e}.` : c.e === 0 ? 'Se van todos en parejas: queda 1.' : `Arriba ya no hay. Sobran ${-c.e} abajo.`),
  };
  // Bolsas iguales, cada una con m factores.
  M['nr-pt-bolsas'] = {
    alto: 176, v: { m: 8, g: 1, ox: 0, esf: 0 },
    mandos: { g: { et: 'Bolsas', min: 1, max: 5, paso: 1, cara: 'v', en: v => [52 + v.ox + v.m * 22, 31 + (v.g - 1) * 28], de: (x, y) => (y - 31) / 28 + 1 } },
    calc: v => ({ t: N(v.m) * N(v.g) }),
    dib(v, K, c) {
      const m = N(v.m), x = i => 34 + v.ox + i * 22;
      return H.noche(176) + lista(Math.ceil(v.g), j => H.f(cl(v.g - j), H.g(0, 31 + j * 28, 1, H.r(x(0) - 15, -13, m * 22 + 8, 26, 'barro2', 10) + lista(m, i => H.c(x(i), 0, 9.5, 'oro') + tinta(x(i), 4, '10', 's')), 0, `b${j}`) + (v.esf ? H.t(x(0) - 28, 35 + j * 28, ['ancho', 'fondo', 'alto', '', ''][j], 'hm', 'end') : ''), `fb${j}`))
        + H.t(298, 74, `${N(v.g)} ${N(v.g) === 1 ? 'bolsa' : 'bolsas'}`, 'hm') + H.t(298, 110, `10${sup(c.t)}`, 'B ho');
    },
    lee: (v, c) => `$(10^{${N(v.m)}})^{${N(v.g)}} = 10^{${c.t}}$`,
    dice: (v, c) => (N(v.g) === 1 ? `Una bolsa con ${N(v.m)} factores.` : `${N(v.g)} bolsas de ${N(v.m)} factores: ${c.t} en total.`),
  };
  // Un mosaico cuadrado: su lado es k·a (modo a) o k de d partes (modo f).
  M['nr-pt-mosaico'] = {
    alto: 182, v: { k: 1, d: '4', modo: 'a' },
    mandos: { k: { et: 'Lado', min: 1, max: 4, paso: 1, cara: 'xy', en: v => [78 + 128 / +v.d * v.k, 34 + 128 / +v.d * v.k], de: (x, y, v) => Math.max(x - 78, y - 34) / (128 / +v.d) } },
    calc: v => ({ n: N(v.k) ** 2 }),
    dib(v, K, c) {
      const d = +v.d, u = 128 / d, k = Math.ceil(v.k), f = v.modo === 'f', K0 = N(v.k);
      return H.noche(182) + H.r(70, 26, 128, 128, 'gris2', 4) + (f ? lista(d - 1, i => H.l(70 + u * (i + 1), 26, 70 + u * (i + 1), 154, 'lin') + H.l(70, 26 + u * (i + 1), 198, 26 + u * (i + 1), 'lin')) : '')
        + lista(k * k, i => { const a = i % k, b = Math.floor(i / k); return H.f(cl(v.k - Math.max(a, b)), H.g(70 + u * a, 26 + u * b, 1, H.r(1, 1, u - 2, u - 2, (a + b) % 2 ? 'azul' : 'oro', 3) + (f ? '' : tinta(u / 2, u / 2 + 5, 'a²')), 0, `t${a}${b}`), `ft${a}${b}`); })
        + H.t(70 + u * v.k / 2, 18, f ? `${K0}/${d}` : K0 === 1 ? 'a' : `${K0}a`, 'b hl') + H.t(270, 74, f ? 'del cuadrado' : 'cabe', 'hm') + H.t(270, 102, f ? `${c.n}/${d * d}` : `${c.n === 1 ? '' : c.n}a²`, 'B ho');
    },
    lee: (v, c) => (v.modo === 'f' ? `$\\left(\\tfrac{${N(v.k)}}{${v.d}}\\right)^2 = \\tfrac{${c.n}}{${v.d * v.d}}$` : `$(${N(v.k) === 1 ? '' : N(v.k)}a)^2 = ${c.n === 1 ? '' : c.n}a^2$`),
    dice: (v, c) => (v.modo === 'f' ? `${N(v.k)} ${v.k === 1 ? 'parte' : 'partes'} por lado: ${c.n} de ${v.d * v.d} cuadritos.` : `${c.n === 1 ? 'Cabe' : 'Caben'} ${c.n} ${c.n === 1 ? 'baldosa' : 'baldosas'} de lado a.`),
  };
  // Piezas de b² que se parten en dos de b.
  M['nr-pt-parte'] = {
    alto: 158, v: { b: '2', q: 3, s: 4, k: 0 },
    mandos: { k: { et: 'Piezas partidas', min: 0, max: 3, paso: 1, cara: 'h', limita: v => v.k <= v.q, en: v => [170 - (2 * v.q + v.s) * 13 + 52 * v.k, 122], de: (x, y, v) => (x - 170 + (2 * v.q + v.s) * 13) / 52 } },
    calc: v => ({ u: 2 * N(v.k) + N(v.s), f: N(v.q) - N(v.k) }),
    dib(v, K, c) {
      const o = 170 - (2 * v.q + v.s) * 13, B = v.b ** 2, x = i => o + 13 + i * 26, q = N(v.q), s = N(v.s);
      return H.noche(158) + H.t(x(0) + (2 * q - 1) * 13, 44, c.f === q ? `${B}${sup(q)}` : c.f ? `${B}${c.f > 1 ? sup(c.f) : ''} · ${v.b}${sup(2 * (q - c.f))}` : `${v.b}${sup(2 * q)}`, 'b ho') + H.t(x(2 * q) + (s - 1) * 13, 44, `${v.b}${sup(s)}`, 'b ha')
        + lista(q, i => H.f(1 - cl(v.k - i), H.g(x(2 * i) + 13, 80, 1, H.r(-24, -13, 48, 26, 'oro', 13) + tinta(0, 5, B, 'b'), 0, `g${i}`), `fg${i}`) + H.f(cl(v.k - i), H.g(x(2 * i), 80, 1, H.c(0, 0, 12, 'oro') + H.c(26, 0, 12, 'oro') + tinta(0, 5, v.b) + tinta(26, 5, v.b), 0, `p${i}`), `fp${i}`))
        + lista(s, i => H.g(x(2 * q + i), 80, 1, H.c(0, 0, 12, 'azul') + tinta(0, 5, v.b), 0, `s${i}`));
    },
    lee: (v, c) => `$${v.b ** 2}^{${N(v.q)}} \\cdot ${v.b}^{${N(v.s)}} ${c.f ? `= ${v.b ** 2}${c.f > 1 ? `^{${c.f}}` : ''} \\cdot ${v.b}^{${c.u}}` : `= ${v.b}^{${c.u}}`}$`,
    dice: (v, c) => (c.f ? `${c.f === 1 ? 'Falta' : 'Faltan'} ${c.f} por partir. Cada ${v.b ** 2} es ${v.b} · ${v.b}.` : `Todo es base ${v.b}: hay ${c.u} factores.`),
  };
  // Los exponentes como saltos: +p·q, +r, −k.
  M['nr-pt-saltos'] = {
    alto: 184, v: { p: 4, q: 2, r: 3, k: 0, s: 3 },
    mandos: { k: { et: 'Exponente que divide', min: 0, max: 9, paso: 1, cara: 'h', en: v => [24 + 24.3 * (v.p * v.q + v.r - v.k), 164], de: (x, y, v) => v.p * v.q + v.r - (x - 24) / 24.3 } },
    calc: v => ({ e: N(v.p) * N(v.q) + N(v.r) - N(v.k) }),
    dib(v, K, c) {
      const X = e => 24 + 24.3 * e, a = v.p * v.q, b = a + v.r, arco = (d, e, h, cls) => H.p(`M${K.n(X(d))} 122 Q${K.n((X(d) + X(e)) / 2)} ${122 - h} ${K.n(X(e))} 122`, cls);
      return H.noche(184) + H.l(X(0), 122, X(12), 122, 'li') + lista(13, i => H.l(X(i), 118, X(i), 126) + H.t(X(i), 141, i, 's hm'))
        + H.f(cl(v.s), arco(0, a, 110, 'lio') + H.t(76, 26, `(10${sup(N(v.p))})${sup(N(v.q))}`, 'b ho'), 's1') + H.f(cl(v.s - 1), arco(a, b, 70, 'lia') + H.t(170, 26, `· 10${sup(N(v.r))}`, 'b ha'), 's2') + H.f(cl(v.s - 2) * cl(v.k), arco(b, b - v.k, 44, 'lir') + H.t(262, 26, `÷ 10${sup(Math.max(1, N(v.k)))}`, 'b hr'), 's3')
        + H.g(X(v.s <= 1 ? a * v.s : v.s <= 2 ? a + v.r * (v.s - 1) : b - v.k * (v.s - 2)), 122, 1, H.c(0, 0, 6, 'lima'), 0, 'punta');
    },
    lee: (v, c) => `$${N(v.p) * N(v.q)} + ${N(v.r)} - ${N(v.k)} = ${c.e} \\;\\Rightarrow\\; 10^{${c.e}}$`,
    dice: (v, c) => (N(v.k) ? `Subió ${N(v.p) * N(v.q)} y ${N(v.r)}, bajó ${N(v.k)}: queda 10${sup(c.e)}.` : `Subió ${N(v.p) * N(v.q)} y luego ${N(v.r)}: va en 10${sup(c.e)}.`),
  };
  // (2 + b)²: los dos cuadrados y los dos rectángulos que se olvidan.
  M['nr-pt-binomio'] = {
    alto: 188, v: { b: 1 },
    mandos: { b: { et: 'Lo que se suma a 2', min: 1, max: 4, paso: 1, cara: 'xy', en: v => [66 + (2 + v.b) * 24, 32 + (2 + v.b) * 24], de: (x, y) => Math.max(x - 66, y - 32) / 24 - 2 } },
    calc: v => ({ t: (2 + N(v.b)) ** 2, m: 4 + N(v.b) ** 2 }),
    dib(v, K, c) {
      const u = 24, b = v.b * u, q = N(v.b), X = 54, Y = 20;
      return H.noche(188) + H.g(0, 0, 1, H.r(X, Y, 48, 48, 'azul', 3) + tinta(X + 24, Y + 29, '4', 'b'), 0, 'aa') + H.g(0, 0, 1, H.r(X + 48, Y + 48, b, b, 'oro', 3) + tinta(X + 48 + b / 2, Y + 53 + b / 2, q * q, 'b'), 0, 'bb')
        + H.g(0, 0, 1, H.r(X + 48, Y, b, 48, 'rojo', 3) + tinta(X + 48 + b / 2, Y + 29, 2 * q, 'b'), 0, 'ab') + H.g(0, 0, 1, H.r(X, Y + 48, 48, b, 'rojo', 3) + tinta(X + 24, Y + 53 + b / 2, 2 * q, 'b'), 0, 'ba')
        + H.t(X + 24, 14, '2', 'hm') + H.t(X + 48 + b / 2, 14, q, 'hm') + H.t(X - 12, Y + 29, '2', 'hm') + H.t(X - 12, Y + 53 + b / 2, q, 'hm')
        + H.t(272, 58, `4 + ${q * q} = ${c.m}`, 'ha') + H.t(272, 84, `y ${2 * q} + ${2 * q}`, 'b hr') + H.t(272, 114, `total ${c.t}`, 'b ho');
    },
    lee: (v, c) => `$(2 + ${N(v.b)})^2 = 4 + ${4 * N(v.b)} + ${N(v.b) ** 2} = ${c.t}$`,
    dice: (v, c) => `Los dos cuadrados suman ${c.m}. Los dos rectángulos ponen ${4 * N(v.b)} más.`,
  };
  // De 10⁵¹ granos hacia afuera: cada esfera es cien veces más ancha.
  M['nr-pt-universo'] = {
    alto: 192, v: { k: 0 },
    mandos: { k: { et: 'Esferas de cien en cien', min: 0, max: 3, paso: 1, cara: 'h', en: v => [106 + 20 + 23 * v.k, 96], de: x => (x - 126) / 23 } },
    calc: v => ({ e: 51 + 6 * N(v.k) }),
    dib(v, K, c) {
      const r = 20 + 23 * v.k;
      return H.noche(192) + [1, 2, 3].map(i => H.c(106, 96, 20 + 23 * i, 'lib fino pun')).join('') + H.g(0, 0, 1, H.c(106, 96, r, 'velo2') + granos(106, 96, r, 40 + N(v.k) * 45) + H.c(106, 96, r, 'lio'), 0, 'esfera') + H.g(0, 0, 1, H.c(106, 96, 6.5, 'fuego') + H.c(120, 82, 3.6, 'azul'), 0, 'tierra')
        + H.t(272, 62, 'más ancha', 's hm') + H.t(272, 84, `× 10${sup(2 * N(v.k))}`, 'b hl') + H.t(272, 112, 'granos', 's hm') + H.t(272, 146, `10${sup(c.e)}`, 'B ho');
    },
    lee: (v, c) => (N(v.k) ? `$10^{51} \\cdot (10^{${2 * N(v.k)}})^3 = 10^{${c.e}}$` : '$10^{51}$'),
    dice: (v, c) => (N(v.k) ? `A lo ancho, ${2 * N(v.k)} ceros más. En granos, ${6 * N(v.k)} más.` : 'La esfera que otros llamaban el mundo entero.'),
  };
  // Un 1 con sus ceros.
  M['nr-pt-ceros'] = {
    alto: 150, v: { n: 0 },
    mandos: { n: { et: 'Ceros', min: 0, max: 8, paso: 1, cara: 'h', en: v => [58 + v.n * 29, 118], de: x => (x - 58) / 29 } },
    calc: v => ({ x: 10 ** N(v.n) }),
    dib: v => H.noche(150) + H.r(0, 92, 340, 58, 'oro') + lista(20, i => H.c(8 + (i * 47) % 326, 100 + (i * 11) % 46, 1.3, 'barro2')) + H.g(43, 64, 1, H.r(-13, -22, 26, 44, 'papel', 5) + tinta(0, 9, '1', 'B'), 0, 'uno')
      + lista(Math.ceil(v.n), i => H.f(cl(v.n - i), H.g(72 + i * 29, 64, 1, H.r(-13, -22, 26, 44, 'azul', 5) + tinta(0, 9, '0', 'B'), 0, `c${i}`), `fc${i}`)),
    lee: v => `$10^{${N(v.n)}} = ${mil(10 ** N(v.n)).replace(/ /g, '\\,')}$`,
    dice: v => (N(v.n) ? `${N(v.n)} ${N(v.n) === 1 ? 'vez' : 'veces'} por 10: ${N(v.n)} ${N(v.n) === 1 ? 'cero' : 'ceros'}.` : 'Todavía es un solo grano.'),
  };
  const espiral = (x, y, r, cls, n) => H.g(x, y, 1, H.e(0, 0, r, r * 0.45, 'velo2') + lista(26, i => { const a = i * 0.36, d = r * i / 26; return H.c(d * Math.cos(a), d * 0.45 * Math.sin(a), 1.6, cls) + H.c(-d * Math.cos(a), -d * 0.45 * Math.sin(a), 1.6, cls); }) + H.c(0, 0, r * 0.14, 'luz'), -18, n);
  M['nr-pt-v2'] = hisVueltas([
    () => H.r(30, 60, 44, 60, 'gris2', 6) + H.c(52, 78, 9, 'negro') + H.c(52, 102, 13, 'negro') + lista(4, i => H.p(`M${92 + i * 20} ${74 - i * 11} Q${108 + i * 26} 90 ${92 + i * 20} ${106 + i * 11}`, i < 2 ? 'lia' : 'lir')) + H.t(262, 56, 'hablar: 60 dB', 'ha') + H.t(262, 84, 'una moto: 90 dB', 'hr') + H.t(262, 116, '10⁹ ÷ 10⁶', 'b ho'),
    () => H.r(34, 22, 108, 132, 'negro', 12) + H.g(0, 0, 1, H.c(88, 66, 22, 'rojo') + H.c(72, 96, 22, 'lima') + H.c(104, 96, 22, 'azul') + H.c(88, 87, 8, 'blanco'), 0, 'pixel') + H.t(242, 54, '256 rojos: 2⁸', 'hr') + H.t(242, 82, '256 verdes: 2⁸', 'hl') + H.t(242, 110, '256 azules: 2⁸', 'ha') + H.t(242, 144, '2²⁴ colores', 'b ho'),
    () => ['A', 'C', 'G', 'T'].map((l, i) => H.g(48 + i * 34, 44, 1, H.c(0, 0, 13, ['oro', 'azul', 'lima', 'rojo'][i]) + tinta(0, 5, l, 'b'), 0, `l${i}`)).join('') + H.r(30, 78, 280, 58, 'gris2', 12) + ['G', 'A', 'T'].map((l, i) => H.g(74 + i * 44, 107, 1, H.r(-18, -20, 36, 40, ['lima', 'oro', 'rojo'][i], 6) + tinta(0, 6, l, 'b'), 0, `k${i}`)).join('') + H.t(252, 102, '4 · 4 · 4', 'hm') + H.t(252, 124, '64 palabras', 'b ho') + H.t(250, 50, 'cuatro letras', 'hm'),
    () => espiral(92, 86, 66, 'azul', 'g1') + espiral(226, 48, 30, 'oro', 'g2') + espiral(286, 96, 26, 'rojo', 'g3') + espiral(210, 122, 20, 'lima', 'g4') + H.t(170, 168, 'galaxias por estrellas', 'ho'),
  ]);

  xpNarra('alg-21b', {
    historia: simMira('nr-pt-arena', 'Hace más de dos mil años, alguien quiso contar **toda** la arena.', {}, [
      ['Siracusa, siglo III antes de nuestra era. Arquímedes le escribe a Gelón, el hijo del rey.', {}],
      ['Hay quien cree, le dice, que los granos de arena son infinitos.', { inf: 1 }],
      ['Él propone algo más atrevido: contar los que llenarían el universo entero.', { inf: 0, esf: 1 }],
      ['Pero las palabras griegas para contar solo llegaban a cien millones.', { esf: 0, max: 1 }, '$100\\,000\\,000 = 10^8$'],
      ['¿Cómo se cuenta lo que no cabe en las palabras?', { max: 0, q: 1 }],
    ], 'La salida: no contar los granos, sino **los factores**.'),
    recuerda: xpLazo('ari-decimales-4', simHaz('nr-pt-ceros', 'En una semilla de amapola, decía, caben a lo sumo **10 000** granos. Ponle al 1 sus ceros.',
      { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cómo se escribe con una potencia?', ops: ['10³', '10⁴', '4¹⁰'], bien: 1, porque: 'Cuatro ceros son cuatro veces por 10. La base es 10 y el exponente, 4.' } }, '$10\\,000 = 10^4$: el exponente cuenta los **ceros**.')),
    ideas: [
      ['Juntar: se suman', ['pt-tren'],
        simMira('nr-pt-cuerda', 'Multiplicar potencias es **amarrar dos cuerdas** de factores.', { m: 3, ox: 90 }, [
          ['Aquí hay tres factores de 10.', {}, '$10^3$'],
          ['Se amarran dos más. Todos son 10, así que se cuentan de corrido.', { n: 2 }, '$10^3 \\cdot 10^2 = 10^{3+2} = 10^5$'],
          ['Un 10 sin exponente es un solo factor. Lleva un 1 que no se escribe.', { n: 1 }, '$10^3 \\cdot 10 = 10^{3+1} = 10^4$'],
          ['Con letras pasa igual: lo que importa es que la base sea la misma.', { b: 'a', n: 4 }, '$a^3 \\cdot a^4 = a^7$'],
        ], 'Con la **misma base**: $a^m \\cdot a^n = a^{m+n}$'),
        simHaz('nr-pt-cuerda', 'Hay $10^8$ granos. Amarra factores dorados hasta llegar a **10¹³**.',
          { hasta: c => c.t === 13, sol: { n: 5 }, predice: { q: '¿Por cuánto hay que multiplicar?', ops: ['10⁵', '10¹³', '10²¹'], bien: 0, porque: 'De 8 factores a 13 faltan 5. Los exponentes se suman: 8 + 5 = 13.' } }, '$10^8 \\cdot 10^5 = 10^{13}$'),
        xpHaz('casillas', 'Junta cada pareja en **una sola** potencia.', { filas: [{ tex: '$m \\cdot m^5$', r: 'm⁶' }, { tex: '$2^3 \\cdot 2^4$', r: '2⁷' }], fichas: ['m⁶', 'm⁵', '2⁷', '4⁷', '2¹²'], pista: 'La base no cambia: solo se cuentan los factores.' }, 'La base **se queda igual**: $2^3 \\cdot 2^4$ es $2^7$, no $4^7$.')],
      ['Dividir: se restan', ['pt-cociente'],
        simMira('nr-pt-tacha', 'Dividir es **tachar parejas**: un 10 de arriba con uno de abajo.', {}, [
          ['Arriba hay seis factores de 10.', {}, '$10^6$'],
          ['Entre dos: se tachan dos parejas y quedan cuatro.', { q: 2 }, '$\\dfrac{10^6}{10^2} = 10^{6-2} = 10^4$'],
          ['Entre seis se tachan todos. Queda 1, y por eso el exponente cero vale 1.', { q: 6 }, '$\\dfrac{10^6}{10^6} = 10^0 = 1$'],
          ['Entre ocho sobran dos abajo: exponente negativo.', { q: 8 }, '$\\dfrac{10^6}{10^8} = 10^{-2} = \\dfrac{1}{10^2}$'],
        ], 'Al dividir **se resta**: $a^m \\div a^n = a^{m-n}$'),
        simHaz('nr-pt-tacha', '$10^7$ granos se reparten en montones. Agrega factores abajo hasta que cada montón tenga **10³**.',
          { v: { p: 7 }, hasta: c => c.e === 3, sol: { q: 4 }, predice: { q: '¿Cuántos montones salen?', ops: ['10⁴', '10¹⁰', '10³'], bien: 0, porque: 'Se tachan 4 parejas: 7 − 4 = 3. Son diez mil montones de mil granos.' } }, '$10^7 \\div 10^4 = 10^3$'),
        simHaz('nr-pt-tacha', 'Ahora arriba solo hay **dos** factores. Pon cinco abajo.',
          { v: { p: 2 }, hasta: (c, v) => v.q === 5, sol: { q: 5 }, predice: { q: '¿Cuánto da 10² ÷ 10⁵?', ops: ['10³', '−10³', '10⁻³'], bien: 2, porque: '2 − 5 = −3. Sobran tres abajo: es 1 entre 1 000, un número positivo.' } }, '$10^{2-5} = 10^{-3} = \\tfrac{1}{1000}$')],
      ['Potencia de potencia', ['pt-paquetes'],
        simMira('nr-pt-bolsas', 'Arquímedes pasaba de una esfera a otra **cien veces más ancha**. ¿Cuánta más arena le cabe?', { m: 2, ox: 74, esf: 1 }, [
          ['A lo ancho caben cien veces más: una bolsa con dos factores.', {}, '$10^2$'],
          ['Pero también crece hacia el fondo.', { g: 2 }, '$10^2 \\cdot 10^2$'],
          ['Y hacia arriba. Tres bolsas iguales.', { g: 3 }, '$10^2 \\cdot 10^2 \\cdot 10^2 = (10^2)^3$'],
          ['Tres bolsas de dos: seis factores. Un millón de veces más arena.', { g: 2.99 }, '$(10^2)^3 = 10^{2 \\cdot 3} = 10^6$'],
        ], 'Potencia de potencia: **se multiplican**, $(a^m)^n = a^{m \\cdot n}$'),
        simHaz('nr-pt-bolsas', 'Cada bolsa lleva $10^8$, la última palabra griega. Baja hasta tener **tres** bolsas.',
          { hasta: (c, v) => v.g === 3, sol: { g: 3 }, predice: { q: '¿Cuánto es (10⁸)³?', ops: ['10¹¹', '10²⁴', '10⁵¹²'], bien: 1, porque: 'Son 8 factores repetidos 3 veces: 8 · 3 = 24. Sumar 8 + 3 sirve para juntar dos cuerdas.' } }, '$(10^8)^3 = 10^{24}$')],
      ['El exponente se reparte', ['pt-reparte-exp'],
        simMira('nr-pt-mosaico', 'Un mosaico cuadrado de lado **3a**. ¿Cuántas baldosas de lado a lleva?', {}, [
          ['Una baldosa de lado a mide a².', {}, '$a^2$'],
          ['Con lado 3a hay tres por tres. El 3 también se eleva.', { k: 3 }, '$(3a)^2 = 3^2 \\cdot a^2 = 9a^2$'],
          ['Con una fracción sucede lo mismo: siete partes por lado, y se pintan dos.', { modo: 'f', d: '7', k: 2 }, '$\\left(\\tfrac{2}{7}\\right)^2$'],
          ['Son 4 cuadritos de 49: se elevan el de arriba y el de abajo.', { k: 1.99 }, '$\\left(\\tfrac{2}{7}\\right)^2 = \\tfrac{2^2}{7^2} = \\tfrac{4}{49}$'],
        ], 'Les llega a **todos** los factores: $(ab)^n = a^n b^n$ y $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$'),
        simHaz('nr-pt-mosaico', 'Jala la esquina hasta que el lado mida **4a**.',
          { hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuánto es (4a)²?', ops: ['4a²', '8a²', '16a²'], bien: 2, porque: 'Cuatro filas de cuatro: 16 baldosas. El cuadrado también le toca al 4.' } }, '$(4a)^2 = 4^2 a^2 = 16a^2$'),
        xpLazo('ari-fracciones-4', simHaz('nr-pt-mosaico', 'Este cuadrado tiene 4 partes por lado. Pinta **3/4** a lo ancho y 3/4 a lo alto.',
          { v: { modo: 'f' }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Qué parte queda pintada?', ops: ['9/16', '6/8', '3/16'], bien: 0, porque: '3 por 3 son 9 cuadritos, y el total es 4 por 4, que da 16.' } }, '$\\tfrac34 \\cdot \\tfrac34 = \\tfrac{9}{16}$: arriba con arriba y abajo con abajo.'))],
      ['Primero, la misma base', ['pt-balanza'],
        simMira('nr-pt-parte', '¿Y si las bases son **distintas**? A veces una se esconde dentro de la otra.', { b: '5', q: 2, s: 3 }, [
          ['25 y 5 no son la misma base. Así no se pueden sumar los exponentes.', {}, '$25^2 \\cdot 5^3$'],
          ['Pero 25 es 5 por 5. Se parte el primero…', { k: 1 }, '$25 = 5^2$'],
          ['…y el segundo. Eran dos bolsas de dos.', { k: 2 }, '$25^2 = (5^2)^2 = 5^4$'],
          ['Ahora sí, todos son 5: se cuentan.', { k: 1.99 }, '$5^4 \\cdot 5^3 = 5^7$'],
        ], 'Bases distintas: busca **una común**.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-pt-parte', 'Aquí hay $4^3 \\cdot 2^4$. Pasa por encima de cada 4 para **partirlo** en factores primos.',
          { hasta: c => c.f === 0, sol: { k: 3 }, predice: { q: '¿Cuánto da 4³ · 2⁴?', ops: ['8⁷', '2⁷', '2¹⁰'], bien: 2, porque: 'Cada 4 son dos 2: salen 6, y con los 4 que había son 10 factores.' } }, '$4^3 \\cdot 2^4 = 2^6 \\cdot 2^4 = 2^{10}$'))],
      ['Varias leyes juntas', ['pt-escalones-ley'],
        simMira('nr-pt-saltos', 'Mira los exponentes como **saltos** en una recta.', { p: 3, r: 2, s: 0 }, [
          ['Primero el paréntesis: potencia de potencia, tres por dos.', { s: 1 }, '$(10^3)^2 = 10^6$'],
          ['Multiplicar suma: dos pasos adelante.', { s: 2 }, '$10^6 \\cdot 10^2 = 10^8$'],
          ['Dividir resta: cinco pasos atrás.', { s: 3, k: 5 }, '$10^8 \\div 10^5 = 10^3$'],
          ['Todo eso quedó en una sola potencia.', { k: 4.99 }, '$\\dfrac{(10^3)^2 \\cdot 10^2}{10^5} = 10^3$'],
        ], 'Orden: **paréntesis**, juntar, dividir.'),
        simHaz('nr-pt-saltos', 'La cuenta $(10^4)^2 \\cdot 10^3$ ya saltó. Divide, hacia atrás, hasta caer en **10⁴**.',
          { hasta: c => c.e === 4, sol: { k: 7 }, predice: { q: '¿Entre cuánto hay que dividir?', ops: ['10⁴', '10⁵', '10⁷'], bien: 2, porque: '4 · 2 = 8, y 8 + 3 = 11. De 11 a 4 hay que bajar 7.' } }, '$4 \\cdot 2 + 3 - 7 = 4$')],
    ],
    aparece: simMira('nr-pt-v2', 'Las leyes de los exponentes trabajan donde los números son **enormes**.', {}, [
      ['Cada 10 decibeles son diez veces más energía. De 60 a 90, mil veces más.', {}, '$10^9 \\div 10^6 = 10^3$'],
      ['Tu pantalla mezcla 256 rojos, 256 verdes y 256 azules.', { s: 1 }, '$2^8 \\cdot 2^8 \\cdot 2^8 = 2^{24}$'],
      ['Tus genes se leen de a tres letras, y hay cuatro letras posibles.', { s: 2 }, '$4^3 = (2^2)^3 = 2^6 = 64$'],
      ['Unas 10¹¹ galaxias con unas 10¹¹ estrellas cada una: es un cálculo aproximado.', { s: 3 }, '$10^{11} \\cdot 10^{11} = 10^{22}$'],
    ], 'Con exponentes, una cuenta gigante se vuelve una **suma pequeña**.'),
    error: simHaz('nr-pt-binomio', 'Hay quien reparte el cuadrado en una **suma**: $(2+3)^2 = 4 + 9$. Estira el 1 hasta 3 y compruébalo.',
      { hasta: (c, v) => v.b === 3, sol: { b: 3 }, predice: { q: '¿Cuánto da (2 + 3)²?', ops: ['13', '25', '10'], bien: 1, porque: 'Es un cuadrado de lado 5. A 4 + 9 le faltan los dos rectángulos rojos, de 6 cada uno.' } }, 'En una suma **no** se reparte: $(a+b)^2 = a^2 + 2ab + b^2$'),
    errorJuegos: ['pt-binomio-area'],
    problema: simHaz('nr-pt-universo', 'El «mundo» de entonces llenaba $10^{51}$ granos. El de Aristarco era **10⁴** veces más ancho. Crece hasta él.',
      { hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántos granos le caben?', ops: ['10⁵⁵', '10⁶³', '10⁶¹²'], bien: 1, porque: 'Crece en tres direcciones: (10⁴)³ = 10¹². Y 51 + 12 = 63.' } }, '$10^{51} \\cdot (10^4)^3 = 10^{51+12} = 10^{63}$'),
    final: simMira('nr-pt-arena', '**Arquímedes** terminó su cuenta. Así lo hizo.', { q: 1 }, [
      ['Donde se acababan las palabras, volvió a empezar: cien millones sería el nuevo «uno».', { q: 0, ord: 1 }, '$10^8$'],
      ['Para avanzar demostró una regla. Hoy la escribimos sumando exponentes.', { ord: 0, reg: 1 }, '$10^m \\cdot 10^n = 10^{m+n}$'],
      ['Esfera tras esfera, llegó al borde del universo de Aristarco, con el Sol en el centro.', { reg: 0, esf: 1 }],
      ['Su respuesta: a lo sumo un 1 con 63 ceros. Muchísimos, pero no infinitos.', { fin: 1 }, '$10^{63}$'],
      ['Y a sus nombres todavía les sobraba camino.', { fin: 0, esf: 0, mas: 1 }],
    ], 'No contó granos: contó **factores**, y con eso le cupo el universo.'),
    cierre: 'Un exponente cuenta factores; las leyes solo los juntan, los tachan o los repiten.',
  });

  // ============================================================================================== alg-22a · los años de los planetas
  const orbita = (r, a) => [236 + r * Math.cos(a), 82 - r * 0.92 * Math.sin(a)];
  M['nr-pt-kepler'] = {
    ...quieta, alto: 186, v: { g: 0, sis: 1, tab: 0, cuatro: 0, mal: 0, q: 0, ley: 0, imp: 0, lejos: 0 },
    dib(v) {
      const p = [[24, 5, 'azul', 5], [44, 1.9, 'rojo', 4], [66, 0.6, 'barro', 8]].map(([r, w, cl2, q], i) => { const [x, y] = orbita(r, 0.7 + i * 1.7 + v.g * w); return H.e(236, 82, r, r * 0.92, 'lib fino') + H.g(x, y, 1, H.c(0, 0, q, cl2) + H.c(-q * 0.3, -q * 0.3, q * 0.35, 'velo2'), 0, `pl${i}`); }).join('');
      return H.noche(186) + H.suelo(160, 186) + H.r(146, 8, 182, 148, 'barro2', 6) + H.r(152, 14, 170, 136, 'hueco', 3)
        + H.f(media(v.sis), p + H.g(236, 82, 1, H.c(0, 0, 11, 'fuego') + H.c(0, 0, 7, 'luna'), 0, 'sol'), 'cielo')
        + H.f(media(v.cuatro), H.t(236, 48, '4 veces más lejos', 'hm') + H.t(236, 78, '¿4 veces el tiempo?', 'hr') + H.t(236, 104, '¿16 veces?', 'hr') + H.t(236, 134, 'ni una ni otra', 's hm'), 'cuatro')
        + H.f(media(v.mal), H.t(236, 58, '8 de marzo de 1618', 'hm') + H.t(236, 92, 'la idea', 'B ho') + H.l(188, 100, 284, 72, 'lir grueso') + H.t(236, 128, 'la cuenta no da', 'hr'), 'mal')
        + H.f(media(v.q), H.t(236, 92, '¿cuánto tarda?', 'b ho'), 'q')
        + H.f(media(v.ley), H.t(236, 48, '15 de mayo de 1618', 'hm') + H.t(236, 86, 'T² = a³', 'B hl') + H.t(236, 116, 'todos cumplen', 'hm'), 'ley')
        + H.f(media(v.imp), H.g(236, 104, 1.5, H.p('M0 -26 Q-20 -36 -42 -28 V14 Q-20 6 0 16 Q20 6 42 14 V-28 Q20 -36 0 -26 Z', 'papel') + H.l(0, -26, 0, 16, 'lin') + lista(4, i => H.l(-34, -18 + i * 7, -8, -20 + i * 7, 'lin') + H.l(8, -20 + i * 7, 34, -18 + i * 7, 'lin')), 0, 'libro') + H.t(236, 42, '1619', 'B ho'), 'imp')
        + H.f(media(v.lejos), H.c(236, 82, 26, 'velo') + H.c(236, 82, 15, 'rojo') + H.e(236, 82, 60, 24, 'lib fino') + H.c(290, 92, 6, 'azul') + H.t(236, 136, 'otro sol, otro planeta', 'hm'), 'lejos')
        + H.mesa(98, 178, 0.8) + H.g(98, 145, 1, H.r(-22, -4, 26, 4, 'papel', 1) + H.r(10, -20, 6, 20, 'luz', 2) + H.p('M13 -32 Q19 -23 13 -20 Q7 -23 13 -32 Z', 'fuego'), 0, 'vela')
        + nom(H.persona(42, 180, 1.35, { pelo: 'barba', tela: 3, mano: [22, -34 - 12 * cl(v.ley + v.imp)] }), 'johannes');
    },
  };
  // Un cuadrado de baldosas: se jala la esquina.
  M['nr-pt-lado'] = {
    alto: 180, v: { s: 2, q: '' },
    mandos: { s: { et: 'Lado', min: 1, max: 9, paso: 1, cara: 'xy', en: v => [38 + 14.5 * v.s + 8, 28 + 14.5 * v.s + 8], de: (x, y) => Math.max(x - 46, y - 36) / 14.5 } },
    calc: v => ({ A: N(v.s) ** 2 }),
    dib(v, K, c) {
      const k = Math.ceil(v.s);
      return H.noche(180) + lista(k * k, i => { const a = i % k, b = Math.floor(i / k); return H.f(cl(v.s - Math.max(a, b)), H.r(38.5 + 14.5 * a, 28.5 + 14.5 * b, 13.5, 13.5, (a + b) % 2 ? 'azul' : 'agua', 2), `b${a}_${b}`); })
        + H.t(38 + 7.25 * v.s, 20, v.q === 'lado' ? '¿lado?' : N(v.s), 'b hl') + H.t(272, 62, 'baldosas', 'hm') + H.t(272, 94, c.A, 'B ho') + (v.q === 'raiz' ? H.t(272, 128, `√${c.A} = ${N(v.s)}`, 'b hl') : '');
    },
    lee: (v, c) => `$${N(v.s)} \\cdot ${N(v.s)} = ${N(v.s)}^2 = ${c.A}$`,
    dice: (v, c) => `Lado ${N(v.s)}: ${c.A} ${c.A === 1 ? 'baldosa' : 'baldosas'}.`,
  };
  const bloque = (x, y, u, n) => H.g(x, y, 1, H.r(0, -u, u, u, 'azul', 1) + H.p(`M0 ${-u} L${u * 0.42} ${-u * 1.34} H${u * 1.42} L${u} ${-u} Z`, 'vidrio') + H.p(`M${u} ${-u} L${u * 1.42} ${-u * 1.34} V${-u * 0.34} L${u} 0 Z`, 'agua2'), 0, n);
  M['nr-pt-cubo'] = {
    alto: 178, v: { k: 1 },
    mandos: { k: { et: 'Arista', min: 1, max: 4, paso: 1, cara: 'h', en: v => [44 + 24 * v.k, 160], de: x => (x - 44) / 24 } },
    calc: v => ({ V: N(v.k) ** 3 }),
    dib(v, K, c) {
      const k = N(v.k), u = 24; let s = H.noche(178) + H.suelo(128, 178);
      for (let j = k - 1; j >= 0; j--) for (let l = 0; l < k; l++) for (let i = 0; i < k; i++) if (!j || l === k - 1 || i === k - 1) s += bloque(44 + i * u + j * u * 0.42, 140 - l * u - j * u * 0.34, u, `q${i}${j}${l}`);
      return s + H.t(262, 52, 'cubitos', 'hm') + H.t(262, 84, c.V, 'B ho') + H.t(262, 112, `arista ${k}`, 'hl');
    },
    lee: (v, c) => `$${N(v.k)} \\cdot ${N(v.k)} \\cdot ${N(v.k)} = ${N(v.k)}^3 = ${c.V}$`,
    dice: (v, c) => `Arista ${N(v.k)}: ${c.V} ${c.V === 1 ? 'cubito' : 'cubitos'}.`,
  };
  // Un cuadrado que crece de décima en décima hasta el área buscada.
  M['nr-pt-decimas'] = {
    alto: 188, v: { x: 2, A: 30 },
    mandos: { x: { et: 'Lado', min: 1, max: 8, paso: 0.1, cara: 'xy', en: v => [36 + 17 * v.x, 154 - 17 * v.x], de: (x, y) => Math.max(x - 36, 154 - y) / 17 } },
    calc: v => ({ x: Math.round(v.x * 10) / 10, y: Math.round(v.x * v.x * 100) / 100 }),
    dib(v, K, c) {
      const l = 17 * v.x, X = 28, Y = 162, cerca = Math.abs(v.x - Math.sqrt(v.A)) < 0.1;
      return H.noche(188) + H.r(X, Y - l, l, l, cerca ? 'lima' : v.x * v.x > v.A ? 'rojo' : 'azul', 2) + lista(Math.floor(v.x), i => H.l(X + 17 * (i + 1), Y - l, X + 17 * (i + 1), Y, 'lin') + H.l(X, Y - 17 * (i + 1), X + l, Y - 17 * (i + 1), 'lin'))
        + H.l(X, Y, X + 144, Y, 'li') + lista(9, i => H.l(X + 17 * i, Y - 3, X + 17 * i, Y + 4) + H.t(X + 17 * i, Y + 18, i, 's hm')) + H.t(262, 38, `busco ${v.A}`, 'hl') + H.t(262, 68, 'área', 's hm') + H.t(262, 102, c.y, 'B ho') + H.t(262, 132, `lado ${c.x}`, 'ha');
    },
    lee: (v, c) => `$${c.x}^2 = ${c.y}$`,
    dice: (v, c) => (Math.abs(v.x - Math.sqrt(v.A)) < 0.1 ? `Casi: ${c.x} por ${c.x} da ${c.y}.` : c.y > v.A ? `Se pasa: ${c.y} es más que ${v.A}.` : `Falta: ${c.y} es menos que ${v.A}.`),
  };
  // Arriba el número; abajo, su cuadrado o su cubo. Al cuadrado nadie cae a la izquierda.
  M['nr-pt-espejo'] = {
    alto: 166, v: { x: 0, e: '2' },
    mandos: { x: { et: 'Número', min: -4, max: 4, paso: 1, cara: 'h', en: v => [170 + 34 * v.x, 46], de: x => (x - 170) / 34 } },
    calc: v => ({ r: N(v.x) ** +v.e }),
    dib(v, K, c) {
      const cu = v.e === '2', q = cu ? 8.5 : 2.125, y = 170 + q * v.x ** +v.e, ts = cu ? [-16, -9, -4, 0, 4, 9, 16] : [-64, -27, 0, 27, 64], m = z => String(z).replace('-', '−');
      return H.noche(166) + (cu ? H.r(26, 96, 142, 56, 'hueco', 6) + H.t(96, 114, 'aquí nadie cae', 's hr') : '') + H.l(26, 46, 314, 46, 'li') + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => H.l(170 + 34 * i, 42, 170 + 34 * i, 50) + H.t(170 + 34 * i, 74, m(i), 's hm')).join('') + H.l(26, 128, 314, 128, 'li') + ts.map(i => H.l(170 + q * i, 124, 170 + q * i, 132) + H.t(170 + q * i, 147, m(i), 's hm')).join('')
        + H.l(170 + 34 * v.x, 46, y, 128, 'lio pun') + H.g(170 + 34 * v.x, 46, 1, H.c(0, 0, 8, 'azul'), 0, 'arriba') + H.g(y, 128, 1, H.c(0, 0, 8, c.r < 0 ? 'rojo' : 'oro'), 0, 'abajo') + H.t(30, 20, 'número', 's ha', 'start') + H.t(310, 100, cu ? 'su cuadrado' : 'su cubo', 's ho', 'end');
    },
    lee: (v, c) => `$${N(v.x) < 0 ? `(${N(v.x)})` : N(v.x)}^${v.e} = ${c.r}$`,
    dice: (v, c) => (N(v.x) === 0 ? 'El cero se queda en cero.' : v.e === '2' ? `${String(N(v.x)).replace('-', '−')} al cuadrado cae en ${c.r}, a la derecha.` : `${String(N(v.x)).replace('-', '−')} al cubo cae en ${String(c.r).replace('-', '−')}, de su mismo lado.`),
  };
  // Distancia a = r², años T = r³: la ley con números enteros.
  M['nr-pt-ley'] = {
    alto: 184, v: { r: 1, paso: 0 },
    mandos: { r: { et: 'Raíz de la distancia', min: 1, max: 4, paso: 1, cara: 'h', en: v => [38 + 15 * v.r ** 2, 146], de: x => Math.sqrt(Math.max(1, (x - 38) / 15)) } },
    calc: v => ({ a: N(v.r) ** 2, T: N(v.r) ** 3 }),
    dib(v, K, c) {
      const arco = (d, cls) => { const R = 15 * d, h = Math.min(R * 0.98, 58), z = Math.sqrt(R * R - h * h); return H.p(`M${K.n(38 + z)} ${K.n(92 - h)} A${R} ${R} 0 0 1 ${K.n(38 + z)} ${K.n(92 + h)}`, cls); }, a = v.r ** 2, x = 38 + 15 * a;
      return H.noche(184) + arco(1, 'lib fino') + arco(a, 'lio fino') + H.g(24, 92, 1, H.c(0, 0, 16, 'fuego') + H.c(0, 0, 11, 'luna'), 0, 'sol') + H.c(53, 92, 4, 'azul') + H.f(cl(v.r - 1), H.l(x, 100, x, 132, 'lib pun') + H.g(x, 92, 1, H.c(0, 0, 11, 'barro') + H.c(-3, -3, 4, 'velo2'), 0, 'planeta'), 'pl')
        + H.t(92, 20, `distancia ${c.a}`, 'b ha') + H.t(246, 20, `${c.T} ${c.T === 1 ? 'año' : 'años'}`, 'b ho') + H.f(media(v.paso), H.t(170, 172, `√${c.a} = ${N(v.r)}, y ${N(v.r)}³ = ${c.T}`, 'hl'), 'camino');
    },
    lee: (v, c) => `$${c.a}^{3/2} = (\\sqrt{${c.a}})^3 = ${N(v.r)}^3 = ${c.T}$`,
    dice: (v, c) => (c.a === 1 ? 'La Tierra: distancia 1 y un año por vuelta.' : `${c.a} veces más lejos del Sol que la Tierra: ${c.T} años por vuelta.`),
  };
  // Veinticinco baldosas que antes eran dos cuadrados.
  M['nr-pt-junta'] = {
    alto: 180, v: { s: 7 },
    mandos: { s: { et: 'Lado del cuadrado', min: 3, max: 8, paso: 1, cara: 'xy', en: v => [184 + 15 * v.s + 8, 26 + 15 * v.s + 8], de: (x, y) => Math.max(x - 192, y - 34) / 15 } },
    calc: v => ({ A: N(v.s) ** 2 }),
    dib(v, K, c) {
      const s = N(v.s), n = Math.min(25, c.A), T = (x, y, cls, u = 14) => H.r(x, y, u - 1, u - 1, cls, 2);
      return H.noche(180) + H.g(0, 0, 1, lista(9, i => T(22 + (i % 3) * 14, 52 + Math.floor(i / 3) * 14, 'oro')) + lista(16, i => T(84 + (i % 4) * 14, 38 + Math.floor(i / 4) * 14, 'azul')), 0, 'dos') + H.t(43, 112, '9', 'b ho') + H.t(74, 78, '+', 'b') + H.t(112, 112, '16', 'b ha') + H.t(80, 142, '25 en total', 'hm')
        + H.g(0, 0, 1, H.r(183, 25, 15 * v.s + 1, 15 * v.s + 1, 'hueco', 3), 0, 'marco') + lista(n, i => T(184 + (i % s) * 15, 26 + Math.floor(i / s) * 15, i < 9 ? 'oro' : 'azul', 15)) + H.t(184 + 7.5 * v.s, 18, `lado ${s}`, 'hl');
    },
    lee: (v, c) => `$${N(v.s)}^2 = ${c.A} ${c.A === 25 ? '= 9 + 16' : '\\neq 9 + 16'}$`,
    dice: (v, c) => (c.A === 25 ? 'Las 25 caben justas.' : c.A > 25 ? `Quedan ${c.A - 25} huecos.` : `No caben: sobran ${25 - c.A} baldosas.`),
  };
  // Júpiter da una vuelta mientras pasan T años.
  M['nr-pt-jupiter'] = {
    alto: 196, v: { T: 5 },
    mandos: { T: { et: 'Años', min: 1, max: 14, paso: 0.1, cara: 'h', en: v => [26 + 20.5 * v.T, 174], de: x => (x - 26) / 20.5 } },
    calc: v => ({ T: Math.round(v.T * 10) / 10, y: Math.round(v.T * v.T * 10) / 10 }),
    dib(v, K, c) {
      const a = Math.min(1, v.T / 11.86) * 6.2831, t = v.T * 6.2831, X = 96, Y = 72;
      return H.noche(196) + H.c(X, Y, 19, 'lib fino') + H.c(X, Y, 58, 'lib fino') + H.p(`M${X + 58} ${Y} A58 58 0 ${a > 3.1416 ? 1 : 0} 0 ${K.n(X + 58 * Math.cos(Math.min(a, 6.27)))} ${K.n(Y - 58 * Math.sin(Math.min(a, 6.27)))}`, 'lio') + H.g(X, Y, 1, H.c(0, 0, 9, 'fuego') + H.c(0, 0, 6, 'luna'), 0, 'sol') + H.g(X + 19 * Math.cos(t), Y - 19 * Math.sin(t), 1, H.c(0, 0, 4, 'azul'), 0, 'tierra')
        + H.g(X + 58 * Math.cos(a), Y - 58 * Math.sin(a), 1, H.c(0, 0, 11, 'barro') + H.r(-10, -4, 20, 3, 'barro2', 1) + H.r(-10, 2, 20, 2.5, 'papel', 1), 0, 'jupiter') + H.l(26, 150, 313, 150, 'li') + lista(15, i => H.l(26 + 20.5 * i, 146, 26 + 20.5 * i, 154) + (i % 2 ? '' : H.t(26 + 20.5 * i, 143, i, 's hm')))
        + H.t(256, 34, 'T · T debe dar 140.6', 's hm') + H.t(256, 64, `T = ${c.T}`, 'b ha') + H.t(256, 96, c.y, 'B ho');
    },
    lee: (v, c) => `$${c.T}^2 ${Number.isInteger(c.T) ? '=' : '\\approx'} ${c.y}$`,
    dice: (v, c) => (Math.abs(v.T - 11.86) < 0.1 ? 'Júpiter acaba de cerrar su vuelta.' : v.T < 11.86 ? 'A Júpiter todavía le falta para cerrar la vuelta.' : 'Se pasó: la vuelta ya había terminado.'),
  };
  M['nr-pt-v3'] = hisVueltas([
    () => H.r(40, 18, 260, 5, 'piedra', 2) + H.g(98, 22, 1, H.l(0, 0, 0, 34, 'lib') + H.c(0, 40, 9, 'oro'), 16, 'corto') + H.g(226, 22, 1, H.l(0, 0, 0, 122, 'lib') + H.c(0, 128, 9, 'azul'), 12, 'largo') + H.t(74, 96, 'largo 1', 'ho') + H.t(74, 118, 'tarda 1', 'ho') + H.t(278, 96, 'largo 4', 'ha') + H.t(278, 118, 'tarda 2', 'ha'),
    () => H.g(104, 150, 1, H.r(-56, -112, 112, 112, 'azul', 3) + H.p('M-56 -112 L-26 -134 H86 L56 -112 Z', 'vidrio') + H.p('M56 -112 L86 -134 V-22 L56 0 Z', 'agua2'), 0, 'tanque') + H.t(104, 100, '1 000 litros', 'b') + H.t(262, 76, 'cada arista:', 'hm') + H.t(262, 102, '10 decímetros', 'ho') + H.t(262, 126, 'es un metro', 'hm'),
    () => H.suelo(136, 180) + H.g(52, 140, 1, H.e(0, -7, 12, 8, 'gris') + H.c(12, -9, 5, 'gris') + H.c(10, -14, 3.4, 'piel1') + H.p('M-11 -5 Q-24 0 -28 -10', 'lin'), 0, 'raton') + H.g(222, 144, 1, H.r(-52, -40, 14, 40, 'piedra', 4) + H.r(24, -40, 14, 40, 'piedra', 4) + H.e(-6, -56, 58, 36, 'piedra') + H.c(56, -70, 24, 'piedra') + H.p('M74 -74 Q92 -50 82 -14 Q76 -10 74 -16 Q80 -44 62 -56 Z', 'piedra') + H.e(44, -68, 13, 19, 'piedra2') + H.c(62, -78, 2.6, 'negro'), 0, 'elefante') + H.t(88, 40, '10 000 veces el peso', 'ha') + H.t(88, 64, '1 000 veces el gasto', 'ho'),
    () => H.suelo(150, 180) + H.r(60, 118, 40, 34, 'barro', 2) + H.r(196, 16, 40, 136, 'barro', 2) + H.g(112, 128, 1, H.c(0, 0, 6, 'rojo'), 0, 'b1') + H.g(250, 70, 1, H.c(0, 0, 6, 'rojo'), 0, 'b2') + H.l(112, 118, 112, 100, 'lir pun') + H.l(250, 60, 250, 24, 'lir pun') + H.t(80, 88, '1 piso', 'hm') + H.t(290, 90, '4 pisos', 'hm') + H.t(290, 114, 'el doble', 'ho') + H.t(290, 130, 'de tiempo', 'ho'),
  ]);

  xpNarra('alg-22a', {
    historia: simMira('nr-pt-kepler', 'Los planetas tenían un secreto, y alguien lo buscó durante **años**.', { g: 0 }, [
      ['Linz, 1618. Johannes Kepler revisa sus tablas: la distancia de cada planeta y su año.', {}],
      ['Los más lejanos tardan más en dar la vuelta. Pero ¿cuánto más?', { g: 1.6 }],
      ['Con 4 veces la distancia no se tarda 4 veces más. Tampoco 16.', { sis: 0, cuatro: 1 }],
      ['El 8 de marzo prueba una idea. Se equivoca en la cuenta, no le da y la descarta.', { cuatro: 0, mal: 1 }],
      ['La idea era buena. ¿Cuánto tarda ese planeta?', { mal: 0, q: 1 }],
    ], 'La respuesta pide caminar una potencia **hacia atrás**.'),
    recuerda: xpLazo('alg-21a', simHaz('nr-pt-lado', 'Un cuadrado de lado 6 es una **potencia**: 6². Jala la esquina hasta el lado 6.',
      { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Cuántas baldosas tiene?', ops: ['12', '36', '24'], bien: 1, porque: 'Son 6 filas de 6: 36. El 12 es 6 · 2, y el 24 es el borde.' } }, 'Del lado al área: se eleva al **cuadrado**.')),
    ideas: [
      ['Del área al lado', ['pt-lote'],
        simMira('nr-pt-lado', 'Ahora al revés: se conoce el **área** y falta el lado.', { s: 7, q: 'lado' }, [
          ['Este cuadrado tiene 49 baldosas. ¿Cuánto mide su lado?', {}, '$\\square \\cdot \\square = 49$'],
          ['Hay que buscar un número que por sí mismo dé 49. Es 7.', { q: 'raiz' }, '$7 \\cdot 7 = 49$'],
          ['A ese lado se le llama raíz cuadrada.', { s: 6.99 }, '$\\sqrt{49} = 7$'],
          ['Con 25, el lado es 5. No es la mitad de 25: es lo que se multiplica por sí mismo.', { s: 5 }, '$\\sqrt{25} = 5$'],
          ['Pista para números grandes: 289 acaba en 9, así que su raíz acaba en 3 o en 7. Es 17.', { s: 7 }, '$\\sqrt{289} = 17$'],
        ], '**Raíz cuadrada**: el lado del cuadrado que tiene esa área.'),
        simHaz('nr-pt-lado', 'Un planeta está 4 veces más lejos del Sol que la Tierra. Sus años T cumplen T · T = **64**. Busca el lado.',
          { hasta: c => c.A === 64, sol: { s: 8 }, predice: { q: '¿Cuánto es √64?', ops: ['32', '8', '16'], bien: 1, porque: '8 · 8 = 64. El 32 es la mitad de 64, y 32 · 32 pasa de mil.' } }, '$\\sqrt{64} = 8$: ese planeta tarda **8 años**.')],
      ['Raíz cúbica y más', ['pt-cubo-raiz', 'pt-deshace'],
        simMira('nr-pt-cubo', 'También se puede volver desde el **volumen** hasta la arista.', { k: 2 }, [
          ['Ocho cubitos forman un cubo de arista 2.', {}, '$2^3 = 8$'],
          ['Volver es la raíz cúbica. El 3 pequeño, el índice, dice qué potencia se deshace.', { k: 2.01 }, '$\\sqrt[3]{8} = 2$'],
          ['En la raíz cuadrada el índice es 2, y no se escribe.', { k: 1 }, '$\\sqrt[2]{49} = \\sqrt{49}$'],
          ['Hay raíces de cualquier índice. ¿Qué número, cinco veces como factor, da 32?', { k: 2 }, '$\\sqrt[5]{32} = 2$'],
          ['Raíz y potencia con el mismo número, índice y exponente, se deshacen.', { k: 3 }, '$(\\sqrt{50})^2 = 50 \\quad \\sqrt[3]{7^3} = 7$'],
        ], 'El **índice** dice cuántas veces va el factor: $\\sqrt[n]{a} = b$ si $b^n = a$ (con $n$ par, $b \\geq 0$).'),
        simHaz('nr-pt-cubo', 'Estira la arista hasta que el cubo tenga **27** cubitos.',
          { hasta: c => c.V === 27, sol: { k: 3 }, predice: { q: '¿Cuánto es ∛27?', ops: ['9', '3', '13.5'], bien: 1, porque: '3 · 3 · 3 = 27. El 9 es 27 ÷ 3, y 9 · 9 · 9 da 729.' } }, '$\\sqrt[3]{27} = 3$, porque $3^3 = 27$.'),
        xpHaz('casillas', 'Pregúntate siempre: ¿**qué número** elevado da eso?', { filas: [{ tex: '$\\sqrt[3]{1000}$', r: '10' }, { tex: '$(\\sqrt{21})^2$', r: '21' }, { tex: '$\\sqrt[4]{81}$', r: '3' }], fichas: ['10', '21', '3', '441', '9'], pista: 'Comprueba elevando: el índice dice cuántas veces va el factor.' }, 'Una raíz se **comprueba elevando**.')],
      ['Entre dos enteros', ['pt-acota'],
        simMira('nr-pt-decimas', '¿Y si el área no es de un cuadrado **exacto**? Por ejemplo, 20.', { x: 4, A: 20 }, [
          ['Con lado 4 el área es 16. Falta.', {}, '$4^2 = 16$'],
          ['Con lado 5 es 25. Se pasa. La raíz está en medio.', { x: 5 }, '$4 < \\sqrt{20} < 5$'],
          ['Se prueba con décimas: 4.4 se queda corto.', { x: 4.4 }, '$4.4^2 = 19.36$'],
          ['Y 4.5 se pasa por poco. Es la décima más cercana.', { x: 4.5 }, '$4.5^2 = 20.25$'],
          ['Así que √20 es más o menos 4.5. Sus decimales nunca terminan.', { x: 4.47 }, '$\\sqrt{20} \\approx 4.5$'],
        ], 'Si no es exacta, está **entre dos enteros**; luego se afina con décimas.'),
        xpLazo('alg-11c', simHaz('nr-pt-decimas', 'Agranda el cuadrado hasta que su área quede lo más cerca posible de **30**.',
          { hasta: (c, v) => Math.abs(v.x - 5.5) < 0.04, sol: { x: 5.5 }, predice: { q: '¿Entre qué enteros está √30?', ops: ['5 y 6', '6 y 7', '14 y 16'], bien: 0, porque: '5² = 25 y 6² = 36: el 30 queda en medio. El 15 es la mitad, no la raíz.' } }, '$5.5^2 = 30.25$, así que $\\sqrt{30} \\approx 5.5$. El valor exacto es **irracional**.'))],
      ['Raíz de un negativo', ['pt-raiz-signo'],
        simMira('nr-pt-espejo', '¿De qué número es **−9** el cuadrado? Busca abajo.', { x: 3 }, [
          ['El cuadrado de 3 cae en 9.', {}, '$3^2 = 9$'],
          ['El de −3 también cae en 9. Por acuerdo, √9 es solo el positivo.', { x: -3 }, '$\\sqrt{9} = 3 \\quad \\sqrt{(-3)^2} = 3$'],
          ['Ninguno cae a la izquierda: √−9 no es un número real.', { x: -4 }, '$\\sqrt{-9}$'],
          ['Con el cubo es distinto: −2 cae en −8.', { e: '3', x: -2 }, '$(-2)^3 = -8$'],
          ['Entonces sí se puede volver, y con el mismo signo.', { x: -2.01 }, '$\\sqrt[3]{-8} = -2$'],
        ], 'De un negativo: índice **par**, no hay raíz real; **impar**, sale negativa.'),
        xpLazo('ari-signos-3', simHaz('nr-pt-espejo', 'Estos son **cubos**. Mueve el número de arriba hasta que el de abajo sea **−27**.',
          { v: { e: '3', x: 1 }, hasta: c => c.r === -27, sol: { x: -3 }, predice: { q: '¿Cuánto es ∛(−27)?', ops: ['No existe', '3', '−3'], bien: 2, porque: '(−3)(−3) da 9, y otra vez por −3 da −27. Con tres factores el signo queda.' } }, '$\\sqrt[3]{-27} = -3$, porque $(-3)^3 = -27$.'))],
      ['Exponente fracción', ['pt-fraccion-exp'],
        simMira('nr-pt-ley', 'Una raíz también se escribe como **exponente**. Kepler lo necesita.', {}, [
          ['¿Qué exponente hace que dos iguales, juntos, den 4? Un medio y un medio suman 1.', {}, '$4^{1/2} \\cdot 4^{1/2} = 4^1$'],
          ['Eso mismo hace la raíz de 4. Son la misma cosa.', { r: 2 }, '$4^{1/2} = \\sqrt{4} = 2$'],
          ['¿Y 3/2? Primero la raíz, luego el cubo: los años de ese planeta.', { paso: 1 }, '$4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$'],
          ['El número de abajo es el índice; el de arriba, la potencia.', { paso: 0.99 }, '$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$'],
        ], '**Abajo** el índice, **arriba** la potencia: $a^{m/n} = (\\sqrt[n]{a})^m$'),
        simHaz('nr-pt-ley', 'Aleja el planeta hasta la distancia **16**. Su año será $16^{3/2}$.',
          { hasta: c => c.a === 16, sol: { r: 4 }, predice: { q: '¿Cuántos años tarda?', ops: ['24', '64', '16'], bien: 1, porque: 'La raíz de 16 es 4, y 4 al cubo es 64. El 24 es 16 por 3/2: multiplica, no eleva.' } }, '$16^{3/2} = (\\sqrt{16})^3 = 4^3 = 64$'),
        xpHaz('casillas', 'Primero la **raíz**, después la potencia.', { filas: [{ tex: '$8^{1/3}$', r: '2' }, { tex: '$32^{3/5}$', r: '8' }, { tex: '$9^{1/2}$', r: '3' }], fichas: ['2', '8', '3', '8/3', '4.5'], pista: 'El de abajo es el índice de la raíz. No se divide ni se multiplica.' }, '$8^{1/3}$ es $\\sqrt[3]{8} = 2$, y **no** $8 \\div 3$.')],
    ],
    aparece: simMira('nr-pt-v3', 'Muchas cosas de la naturaleza van al ritmo de una **raíz**.', {}, [
      ['Un péndulo 4 veces más largo tarda solo el doble en ir y volver.', {}, '$\\sqrt{4} = 2$'],
      ['Un tanque cúbico de mil litros tiene aristas de un metro.', { s: 1 }, '$\\sqrt[3]{1000} = 10$'],
      ['Un animal 10 000 veces más pesado gasta apenas unas mil veces más energía.', { s: 2 }, '$10\\,000^{3/4} = 10^3$'],
      ['Caer de 4 pisos toma el doble de tiempo que caer de uno, sin contar el aire.', { s: 3 }, '$\\sqrt{4} = 2$'],
    ], 'Cuando algo crece **más despacio** que su causa, a menudo hay una raíz.'),
    error: simHaz('nr-pt-junta', 'Hay quien suma las raíces: 3 + 4 = **7**. Achica el marco hasta que las 25 baldosas quepan sin huecos.',
      { hasta: c => c.A === 25, sol: { s: 5 }, predice: { q: '¿Cuánto es √(9 + 16)?', ops: ['7', '5', '12.5'], bien: 1, porque: 'Son 25 baldosas: 5 por 5. Un cuadrado de lado 7 necesita 49.' } }, 'Primero se suma adentro: $\\sqrt{9+16} = \\sqrt{25} = 5$, y **no** $3 + 4$.'),
    errorJuegos: ['pt-junta-cuadrados'],
    problema: simHaz('nr-pt-jupiter', 'Júpiter está 5.2 veces más lejos del Sol que la Tierra, y 5.2³ es **140.6**. Mueve los años hasta que T · T dé eso.',
      { hasta: (c, v) => Math.abs(v.T - 11.86) < 0.1, sol: { T: 11.9 }, predice: { q: '¿Cuánto tarda Júpiter en dar una vuelta?', ops: ['5 años', '12 años', '70 años'], bien: 1, porque: '11² = 121 y 12² = 144: la raíz queda casi en 12. El 70 es la mitad de 140.' } }, '$\\sqrt{140.6} \\approx 11.9$ años. Eso tarda de **verdad**.'),
    final: simMira('nr-pt-kepler', '**Kepler** no soltó del todo su idea.', { sis: 0, mal: 1 }, [
      ['El 15 de mayo la vuelve a probar, ahora con la cuenta bien hecha.', { g: 0.01 }],
      ['Con la distancia de la Tierra como 1, los años al cuadrado dan la distancia al cubo.', { mal: 0, ley: 1 }, '$T^2 = a^3$'],
      ['Contó que al principio creyó estar soñando.', { ley: 0, sis: 1, g: 1.2 }, '$T = a^{3/2}$'],
      ['La publicó en 1619. Años después le sirvió a Newton para explicar la gravedad.', { sis: 0, imp: 1 }],
      ['Hoy esa ley, con la masa de la estrella, dice qué tan lejos giran los planetas de otros soles.', { imp: 0, lejos: 1 }],
    ], 'Quien sabe volver de una potencia puede leer **el cielo**.'),
    cierre: 'Una raíz pregunta qué número, elevado, da ese resultado.',
  });

  // ============================================================================================== alg-22b · la hoja que no cambia de forma
  const R2 = Math.SQRT2;
  // Una hoja de ancho w y largo w·r, con su doblez a media altura; (x, y) es la esquina de abajo a la izquierda.
  const pliego = (x, y, w, r, n, cls = 'papel') => H.g(x, y, 1, H.r(0, -w * r, w, w * r, cls, 1) + H.l(0, -w * r / 2, w, -w * r / 2, 'lin pun') + H.p(`M${XPK.n(w - 10)} ${XPK.n(-w * r)} L${XPK.n(w)} ${XPK.n(-w * r + 10)} H${XPK.n(w - 10)} Z`, 'gris'), 0, n);
  M['nr-pt-carta'] = {
    ...quieta, alto: 186, v: { r: 1.4, hoja: 0, med: 0, q: 0, carta: 1, si: 0, serie: 0 },
    dib(v) {
      const w = 58, h = w * v.r, X = 150, Y = 144;
      return H.noche(186) + H.suelo(160, 186) + H.r(20, 18, 74, 62, 'hueco', 4) + H.r(24, 22, 66, 54, 'velo', 2) + H.l(57, 22, 57, 76, 'lib') + H.l(24, 49, 90, 49, 'lib')
        + H.f(media(v.carta), H.g(236, 84, 1, H.r(-62, -48, 124, 92, 'papel', 3) + lista(6, i => H.l(-48, -30 + i * 12, i === 5 ? 6 : 48, -30 + i * 12, 'lin')) + H.c(44, 32, 8, 'rojo'), -4, 'carta') + H.t(236, 156, '25 de octubre de 1786', 's hm'), 'carta')
        + H.f(media(v.hoja), pliego(X, Y, w, v.r, 'entera') + H.g(X + 84, Y, 1, H.r(0, -w, h / 2, w, 'oro', 1), 0, 'media') + H.t(X + w / 2, Y + 14, 'entera', 's hm') + H.t(X + 84 + h / 4, Y + 14, 'doblada', 's ho') + H.f(media(v.si), H.t(268, 48, 'misma', 'b hl') + H.t(268, 68, 'forma', 'b hl'), 'si') + H.f(media(v.med), H.t(268, 48, 'otra', 'b hr') + H.t(268, 68, 'forma', 'b hr'), 'no') + H.f(media(v.q), H.t(256, 64, '¿?', 'B ho'), 'q'), 'hojas')
        + H.f(media(v.serie), H.g(0, 0, 1, [[130, 152, 100, 141.4, 'papel'], [231, 152, 70.7, 100, 'oro'], [231, 51, 50, 35.4, 'azul'], [282, 51, 25, 35.4, 'lima']].map(q => H.r(q[0], q[1] - q[3], q[2], q[3], q[4], 1)).join('') + tinta(180, 88, 'A4', 'B') + tinta(266, 108, 'A5', 'b') + tinta(256, 38, 'A6', 's'), 0, 'seriea'), 'serie')
        + H.mesa(92, 178, 0.62) + H.g(92, 152, 1, H.p('M-6 0 V-9 H6 V0 Z', 'negro') + H.p('M0 -8 Q14 -22 18 -38 Q6 -30 -2 -10 Z', 'papel'), 0, 'tintero')
        + nom(H.persona(42, 180, 1.35, { pelo: 'largo', tela: 3, mano: [22, -36 - 10 * cl(v.hoja + v.serie)] }), 'georg');
    },
  };
  const forma2 = r => Math.round(20 / r) / 10;
  M['nr-pt-dobla'] = {
    alto: 192, v: { r: 2 },
    mandos: { r: { et: 'Largo de la hoja', min: 1, max: 2, paso: 0.1, cara: 'v', en: v => [66, 180 - 78 * v.r], de: (x, y) => (180 - y) / 78 } },
    calc: v => ({ r: Math.round(v.r * 10) / 10, m: forma2(v.r) }),
    dib(v, K, c) {
      const ok = c.r === c.m;
      return H.noche(192) + pliego(27, 180, 78, v.r, 'entera') + H.g(136, 180, 1, H.r(0, -78, 39 * v.r, 78, ok ? 'lima' : 'oro', 1), 0, 'media') + H.t(136 + 19.5 * v.r, 92, 'doblada', 's ho') + H.t(276, 40, 'largo por cada 1', 's hm') + H.t(276, 54, 'de ancho', 's hm')
        + H.t(276, 84, `entera: ${c.r}`, 'b ha') + H.t(276, 112, `doblada: ${c.m}`, `b ${ok ? 'hl' : 'ho'}`);
    },
    lee: (v, c) => `$${c.r} : 1 \\qquad ${c.m} : 1$`,
    dice: (v, c) => (c.r === c.m ? 'Entera y doblada tienen la misma forma.' : c.r > c.m ? 'La hoja entera es más alargada que la doblada.' : 'La hoja doblada es más alargada que la entera.'),
  };
  // Ladrillos de largo √b sobre una regla; los dorados pueden ser de otra base (o).
  const LU = b => 41 * Math.sqrt(b);
  M['nr-pt-hilera'] = {
    alto: 164, v: { b: '2', o: '2', m: 1, n: 0 },
    mandos: {
      m: { et: 'Ladrillos', min: 1, max: 5, paso: 1, cara: 'h', en: v => [24 + LU(+v.b) * v.m, 48], de: (x, y, v) => (x - 24) / LU(+v.b) },
      n: { et: 'Ladrillos dorados', min: 0, max: 4, paso: 1, limita: v => LU(+v.b) * v.m + LU(+v.o) * v.n < 296, cara: 'h', en: v => [24 + LU(+v.b) * v.m + LU(+v.o) * v.n, 48], de: (x, y, v) => (x - 24 - LU(+v.b) * v.m) / LU(+v.o) },
    },
    calc: v => ({ t: N(v.m) + N(v.n), L: Math.round((N(v.m) * Math.sqrt(+v.b) + N(v.n) * Math.sqrt(+v.o)) * 10) / 10 }),
    dib(v, K) {
      const lb = LU(+v.b), lo = LU(+v.o), X = 24, lad = (x, l, cls, s, n) => H.g(x, 104, 1, H.r(1, -30, l - 2, 30, cls, 4) + H.r(1, -8, l - 2, 8, 'velo', 3) + tinta(l / 2, -9, `√${s}`, 'b'), 0, n);
      return H.noche(164) + H.r(X, 104, 296, 26, 'gris2', 2) + lista(8, i => H.l(X + 41 * i, 104, X + 41 * i, 116) + H.t(X + 41 * i, 127, i, 's hm')) + lista(Math.ceil(v.m), i => H.f(cl(v.m - i), lad(X + lb * i, lb, 'azul', v.b, `a${i}`), `fa${i}`)) + lista(Math.ceil(v.n), i => H.f(cl(v.n - i), lad(X + lb * v.m + lo * i, lo, 'oro', v.o, `d${i}`), `fd${i}`))
        + H.t(X + lb * v.m / 2, 151, `${N(v.m) > 1 ? N(v.m) : ''}√${v.b}`, 'b ha') + (N(v.n) ? H.t(Math.min(310, X + lb * v.m + lo * v.n / 2), 151, `${N(v.n) > 1 ? N(v.n) : ''}√${v.o}`, 'b ho') : '');
    },
    lee(v) { const m = N(v.m), n = N(v.n), k = (z, b) => `${z > 1 ? z : ''}\\sqrt{${b}}`; return n ? (v.b === v.o ? `$${k(m, v.b)} + ${k(n, v.b)} = ${k(m + n, v.b)}$` : `$${k(m, v.b)} + ${k(n, v.o)}$`) : m > 1 ? `$(${k(m, v.b)})^2 = ${m * m} \\cdot ${v.b} = ${m * m * v.b}$` : `$(\\sqrt{${v.b}})^2 = ${v.b}$`; },
    dice: (v, c) => (N(v.n) ? (v.b === v.o ? `${N(v.m)} y ${N(v.n)}: ${c.t} ladrillos iguales de √${v.b}.` : 'Son ladrillos de distinto largo: no se cuentan juntos.') : `${N(v.m)} ${N(v.m) === 1 ? 'ladrillo' : 'ladrillos'}: mide cerca de ${c.L}.`),
  };
  // Los primos dentro de la raíz; cada pareja sale convertida en uno.
  M['nr-pt-salen'] = {
    alto: 168, v: { f: '223 3 2'.replace(/ /g, ''), p: 0 },
    mandos: { p: { et: 'Parejas que salen', min: 0, max: 2, paso: 1, cara: 'h', en: v => [262 - 96 * v.p, 140], de: x => (262 - x) / 96 } },
    calc(v) { const f = [...v.f].map(Number), p = N(v.p), fu = [f[0], f[2]].slice(0, p).reduce((a, b) => a * b, 1); return { fu, de: f.slice(2 * p).reduce((a, b) => a * b, 1), tot: f.reduce((a, b) => a * b, 1) }; },
    dib(v, K, c) {
      const f = [...v.f], x = i => 148 + i * 36, col = d => ({ 2: 'azul', 3: 'oro', 5: 'lima' })[d];
      return H.noche(168) + H.r(118, 46, 204, 60, 'hueco', 6) + H.p('M96 82 L104 76 L114 108 L126 40 H324', 'lib grueso') + f.map((d, i) => { const j = i >> 1, s = i < 4 ? cl(v.p - j) : 0, X = x(i) + (34 + j * 34 - x(i)) * s, Y = 76 - 26 * Math.sin(s * 3.1416); return (i < 4 && i % 2 === 0 ? H.f(1 - cl(s * 3), H.r(x(i) - 16, 58, 68, 36, 'velo', 16), `par${i}`) : '') + (i % 2 && s > 0.98 && i < 4 ? '' : H.g(X, Y, 1, H.c(0, 0, 14, col(d)) + tinta(0, 5, d, 'b'), 0, `n${i}`)); }).join('')
        + H.t(50, 120, 'afuera', 's hm') + H.t(220, 26, 'adentro', 's hm') + H.t(50, 34, c.fu > 1 ? c.fu : '', 'B hl');
    },
    lee: (v, c) => `$\\sqrt{${c.tot}} = ${c.fu > 1 ? `${c.fu}\\sqrt{${c.de}}` : `\\sqrt{${[...v.f].join(' \\cdot ')}}`}$`,
    dice: (v, c) => (N(v.p) === 0 ? 'Todos siguen adentro. Mira las parejas.' : `${N(v.p) === 1 ? 'Salió una pareja' : 'Salieron dos parejas'}: ${c.fu} afuera y ${c.de} adentro.`),
  };
  // Las mismas A baldosas en filas de w: cuando es cuadrado, la raíz sale exacta.
  M['nr-pt-acomoda'] = {
    alto: 178, v: { A: '36', w: 12, t: '' },
    mandos: { w: { et: 'Baldosas por fila', min: 4, max: 12, paso: 1, cara: 'h', en: v => [30 + 14.5 * v.w, 164], de: x => (x - 30) / 14.5 } },
    calc: v => ({ h: Math.ceil(+v.A / N(v.w)), ok: N(v.w) ** 2 === +v.A }),
    dib(v, K, c) {
      const w = N(v.w), A = +v.A;
      return H.noche(178) + H.l(28, 152, 30 + 14.5 * v.w, 152, 'lio') + lista(A, i => H.r(30 + 14.5 * (i % w), 134 - 14.5 * Math.floor(i / w), 13.5, 13.5, c.ok ? 'lima' : i % 2 ? 'azul' : 'agua', 2)) + H.t(272, 50, `${A} baldosas`, 'hm') + H.t(272, 82, A % w ? `filas de ${w}` : `${w} · ${A / w}`, 'b ho') + H.t(272, 112, c.ok ? `√${A} = ${w}` : 'no es cuadrado', c.ok ? 'b hl' : 'hm');
    },
    lee: (v, c) => `$\\sqrt{${v.A}}${c.ok ? ` = ${N(v.w)}` : ''}$`,
    dice: (v, c) => (c.ok ? `Quedó un cuadrado de ${N(v.w)} por ${N(v.w)}.` : +v.A % N(v.w) ? 'La última fila queda incompleta.' : `Rectángulo de ${N(v.w)} por ${c.h}.`),
  };
  // Debajo de la raya: √b · √m es el lado de un rectángulo de b por m baldosas. Cuando m = b, la raíz desaparece.
  M['nr-pt-abajo'] = {
    alto: 184, v: { a: '12', b: '6', m: 1 },
    mandos: { m: { et: 'Lo que multiplica', min: 1, max: 8, paso: 1, cara: 'v', en: v => [44 + 15 * +v.b + 8, 22 + 17 * v.m], de: (x, y) => (y - 22) / 17 } },
    calc: v => ({ P: +v.b * N(v.m), ok: Number.isInteger(Math.sqrt(+v.b * N(v.m))), q: +v.a / Math.sqrt(+v.b * N(v.m)) }),
    dib(v, K, c) {
      const b = +v.b, m = N(v.m), fr = (x, a, d, cls, n) => H.g(x, 0, 1, H.t(0, 66, a, `b ${cls}`) + H.l(-20, 78, 20, 78, 'lib') + H.t(0, 100, d, `b ${cls}`), 0, n);
      return H.noche(184) + lista(b * Math.ceil(v.m), i => H.f(cl(v.m - Math.floor(i / b)), H.r(24 + 15 * (i % b), 14 + 17 * Math.floor(i / b), 14, 16, m === b ? 'lima' : 'azul', 2), `t${i}`)) + fr(196, v.a, `√${b}`, 'ha', 'f1') + (m > 1 ? H.t(230, 84, '·', 'b') + fr(262, `√${m}`, `√${m}`, 'ho', 'f2') : '')
        + H.t(230, 136, 'abajo queda', 's hm') + H.t(230, 162, c.ok ? `√${c.P} = ${Math.sqrt(c.P)}` : `√${c.P}`, `b ${c.ok ? 'hl' : 'hr'}`);
    },
    lee(v, c) { const m = N(v.m), k = Math.sqrt(c.P), a = v.a / k; return c.ok ? `$\\dfrac{${v.a}\\sqrt{${m}}}{${k}}${Number.isInteger(a) && a > 1 ? ` = ${a}\\sqrt{${m}}` : ''}$` : `$\\dfrac{${m > 1 ? `${v.a}\\sqrt{${m}}` : v.a}}{\\sqrt{${c.P}}}$`; },
    dice: (v, c) => (c.ok ? `${c.P} baldosas forman un cuadrado: abajo ya no hay raíz.` : `Abajo sigue una raíz: ${c.P} no es un cuadrado.`),
  };
  // a² − b²: lo que queda del cuadrado grande se vuelve un rectángulo de (a − b) por (a + b).
  M['nr-pt-corta'] = {
    alto: 176, v: { t: 0 },
    mandos: { t: { et: 'Mover el pedazo', min: 0, max: 1, paso: 0.1, cara: 'h', en: v => [54 + 124 * v.t, 58 + 64 * v.t], de: x => (x - 54) / 124 } },
    calc: v => ({ ok: v.t > 0.95 }),
    dib(v, K, c) {
      const a = 118, b = 74, d = a - b, X = 32, Y = 26, f = 1 - v.t;
      return H.noche(176) + H.f(cl(1 - 2 * v.t), H.r(X + d, Y, b, b, 'rojo2', 2) + H.t(X + d + b / 2, Y + 34, 'se quita', 's') + H.t(X + d + b / 2, Y + 52, '2', 'b'), 'fuera') + H.g(0, 0, 1, H.r(X, Y + b, a, d, 'azul', 2), 0, 'base') + H.g(X + d / 2 + (a + b / 2 - d / 2) * v.t, Y + b / 2 + (b / 2 + d / 2) * v.t, 1, H.r(-d / 2, -b / 2, d, b, 'oro', 2), 90 * v.t, 'pedazo')
        + H.f(f, H.t(X + a / 2, 17, '√5', 'b ha'), 'l1') + H.f(cl(2 * v.t - 1), H.t(X + (a + b) / 2, 164, '√5 + √2', 'b hl') + H.t(X + a + b + 34, Y + b + 27, '√5 − √2', 'b hl') + H.t(112, 62, 'un solo rectángulo', 'hm'), 'l2') + H.t(280, 42, 'área azul', 's hm') + H.t(280, 57, 'y dorada:', 's hm') + H.t(280, 84, '5 − 2', 'b ho');
    },
    lee: (v, c) => (c.ok ? '$(\\sqrt5 - \\sqrt2)(\\sqrt5 + \\sqrt2) = 3$' : '$(\\sqrt5)^2 - (\\sqrt2)^2 = 5 - 2$'),
    dice: (v, c) => (c.ok ? 'La misma área, ahora en un rectángulo.' : 'Lleva el pedazo dorado al lado del azul.'),
  };
  // La regla: √2 y √3 pegados contra √5.
  M['nr-pt-mide'] = {
    alto: 174, v: { x: 0.5 },
    mandos: { x: { et: 'Marca de la regla', min: 0, max: 4, paso: 0.1, cara: 'h', en: v => [22 + 74 * v.x, 156], de: x => (x - 22) / 74 } },
    calc: v => ({ x: Math.round(v.x * 10) / 10 }),
    dib(v, K, c) {
      const U = 74, X = 22, bar = (x, l, y, cls, s, n) => H.g(x, y, 1, H.r(0, 0, U * l, 24, cls, 3) + tinta(U * l / 2, 17, s, 'b'), 0, n);
      return H.noche(174) + bar(X, Math.sqrt(5), 28, 'lima', '√5', 'c') + bar(X, R2, 66, 'azul', '√2', 'a') + bar(X + U * R2, Math.sqrt(3), 66, 'oro', '√3', 'b') + H.r(X - 8, 100, U * 4 + 16, 32, 'gris2', 3) + lista(41, i => H.l(X + 7.4 * i, 100, X + 7.4 * i, i % 10 ? (i % 5 ? 106 : 109) : 113)) + lista(5, i => H.t(X + U * i, 127, i, 's'))
        + H.l(X + U * v.x, 20, X + U * v.x, 134, 'lir') + H.t(282, 46, c.x.toFixed(1), 'B hr');
    },
    lee: (v, c) => `$${c.x.toFixed(1)}$`,
    dice: (v, c) => (Math.abs(c.x - 3.1) < 0.05 ? 'Ahí terminan √2 y √3 pegados.' : Math.abs(c.x - 2.2) < 0.05 ? 'Ahí termina √5, mucho antes que los otros dos.' : `La marca está en ${c.x.toFixed(1)}.`),
  };
  // La hoja A4: 210 mm de ancho.
  M['nr-pt-a4'] = {
    alto: 190, v: { L: 230 },
    mandos: { L: { et: 'Largo en milímetros', min: 210, max: 330, paso: 1, cara: 'v', en: v => [76, 182 - 0.5 * v.L], de: (x, y) => (182 - y) / 0.5 } },
    calc: v => ({ L: N(v.L), e: Math.round(N(v.L) / 2.1) / 100, d: Math.round(42000 / N(v.L)) / 100 }),
    dib(v, K, c) {
      const ok = Math.abs(v.L - 297) < 2;
      return H.noche(190) + pliego(24, 182, 105, v.L / 210, 'hoja') + H.g(144, 182, 1, H.r(0, -105, 0.25 * v.L, 105, ok ? 'lima' : 'oro', 1), 0, 'media') + H.t(284, 38, `${c.L} mm`, 'b ha') + H.t(284, 68, 'entera', 's hm') + H.t(284, 88, c.e.toFixed(2), 'b ha') + H.t(284, 116, 'doblada', 's hm') + H.t(284, 136, c.d.toFixed(2), `b ${ok ? 'hl' : 'ho'}`);
    },
    lee: (v, c) => `$${c.L} \\div 210 \\approx ${c.e.toFixed(2)}$`,
    dice: (v, c) => (Math.abs(v.L - 297) < 2 ? 'Entera y doblada: la misma forma.' : v.L < 297 ? 'Le falta largo: doblada queda más alargada.' : 'Le sobra largo: doblada queda menos alargada.'),
  };
  M['nr-pt-v4'] = hisVueltas([
    () => [[0, 1], [1, 0.707], [2, 0.5], [3, 0.354]].map(([i, q]) => H.g([50, 130, 210, 290][i], 78, 1, H.c(0, 0, 32, 'negro') + H.c(0, 0, 27 * q, 'luz') + lista(6, k => { const a = k * 1.0472; return H.l(27 * q * Math.cos(a), 27 * q * Math.sin(a), 30 * Math.cos(a + 0.6), 30 * Math.sin(a + 0.6), 'lin'); }), 0, `f${i}`) + H.t([50, 130, 210, 290][i], 136, ['1.4', '2', '2.8', '4'][i], 'b ho')).join('') + H.t(170, 28, 'la abertura de una cámara', 'hm'),
    () => H.g(0, 0, 1, H.r(24, 64, 300, 40, 'barro', 4) + lista(13, i => { const x = 24 + 300 * (1 - 2 ** (-i / 12)) / 0.62; return x < 324 ? H.l(x, 64, x, 104, 'li') : ''; }) + [72, 80, 88, 96].map(y => H.l(24, y, 324, y, 'lib fino')).join('') + H.c(24 + 300 * (1 - 2 ** (-6 / 12)) / 0.62 - 6, 84, 7, 'rojo'), 0, 'mastil') + H.t(170, 38, 'seis trastes arriba', 'hm') + H.t(170, 136, 'el tono sube √2 veces', 'ho'),
    () => H.g(110, 90, 1, H.r(-52, -52, 104, 104, 'barro', 1) + H.l(-52, 52, 52, -52, 'lib grueso pun'), 0, 'baldosa') + H.t(110, 164, '30 cm', 'b ha') + H.t(262, 82, 'el corte:', 'hm') + H.t(262, 108, '30√2 ≈ 42 cm', 'b ho'),
    () => H.g(108, 146, 1, H.r(-66, -60, 132, 60, 'gris', 6) + H.r(-66, -74, 132, 16, 'gris2', 4) + H.r(-50, -44, 40, 8, 'azul', 2) + H.r(20, -46, 34, 12, 'lima', 2) + H.r(66, -36, 40, 5, 'gris2', 2), 0, 'copiadora') + H.r(180, 88, 18, 25, 'papel', 1) + H.r(150, 16, 32, 45, 'papel', 1) + H.t(262, 66, 'reducir', 'hm') + H.t(262, 94, '71 %', 'B ho') + H.t(262, 124, '1 ÷ √2', 'hl'),
  ]);

  xpNarra('alg-22b', {
    historia: simMira('nr-pt-carta', 'Detrás de la hoja **A4**, la que usan en casi todo el mundo, hay un viejo **reto de álgebra**.', {}, [
      ['Gotinga, 1786. El profesor Georg Lichtenberg le escribe una carta a un colega.', {}],
      ['Le cuenta el reto que le puso a un estudiante: doblar una hoja sin que cambie de forma.', { carta: 0, hoja: 1, q: 1 }],
      ['Una cuadrada no sirve: doblada queda alargada.', { r: 1, q: 0, med: 1 }],
      ['Una del doble de largo tampoco: doblada queda cuadrada.', { r: 1.9 }],
      ['¿Qué largo tiene la que nunca cambia?', { r: 1.5, med: 0, q: 1 }],
    ], 'Hay **una sola** forma que lo logra, y esconde una raíz.'),
    recuerda: xpLazo('alg-12', simHaz('nr-pt-dobla', 'La forma es una **razón**: largo entre ancho. Acorta la hoja hasta que entera y doblada den lo mismo.',
      { hasta: c => c.r === c.m, sol: { r: 1.4 }, predice: { q: '¿Cuántas veces el ancho es el largo?', ops: ['1.5', '1.4', '1.2'], bien: 1, porque: 'Con 1.5, doblada da 1.3. Con 1.4 da 1.4: la misma forma.' } }, 'Si r es la razón, doblada es 2 ÷ r. Iguales: $r \\cdot r = 2$, o sea $r = \\sqrt{2}$.')),
    ideas: [
      ['Ladrillos de raíz', ['pt-ladrillos'],
        simMira('nr-pt-hilera', '√2 no cabe en decimales, pero sí es un **largo**. Úsalo como ladrillo.', {}, [
          ['Este ladrillo mide √2. Por sí mismo da 2.', {}, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
          ['Dos seguidos miden dos veces √2. Se escribe 2√2.', { m: 2 }, '$2\\sqrt{2}$'],
          ['¿De qué número es raíz? Se eleva: el 2 da 4 y la raíz da 2.', { m: 2.01 }, '$(2\\sqrt{2})^2 = 4 \\cdot 2 = 8$'],
          ['Entonces 2√2 y √8 son el mismo largo.', { m: 1.99 }, '$2\\sqrt{2} = \\sqrt{8}$'],
          ['Con tres: 9 por 2 son 18.', { m: 3 }, '$3\\sqrt{2} = \\sqrt{9 \\cdot 2} = \\sqrt{18}$'],
        ], 'Para entrar a la raíz, **se eleva**: $k\\sqrt{n} = \\sqrt{k^2 n}$'),
        simHaz('nr-pt-hilera', 'Arma con ladrillos de √2 el largo **√32**.',
          { mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 }, predice: { q: '¿Cuántos ladrillos son?', ops: ['4', '16', '30'], bien: 0, porque: '16 · 2 = 32, y el 16 es 4 al cuadrado: son 4 ladrillos.' } }, '$4\\sqrt{2} = \\sqrt{16 \\cdot 2} = \\sqrt{32}$')],
      ['Sacar parejas', ['pt-saca-parejas'],
        simMira('nr-pt-salen', 'Ahora al revés: lo que está adentro puede **salir** si tiene pareja.', {}, [
          ['Adentro está 72, partido en primos.', {}, '$\\sqrt{72} = \\sqrt{2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 2}$'],
          ['Dos doses hacen un cuadrado. Su raíz es 2: sale uno.', { p: 1 }, '$\\sqrt{2 \\cdot 2} = 2$'],
          ['Los dos treses igual: sale un 3. Afuera se multiplican.', { p: 2 }, '$2 \\cdot 3 = 6$'],
          ['El que no tiene pareja se queda.', { p: 1.99 }, '$\\sqrt{72} = 6\\sqrt{2}$'],
          ['Atajo: buscar el cuadrado más grande que divide a 72.', { p: 2 }, '$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$'],
        ], 'De cada **pareja** sale uno; el solo se queda.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-pt-salen', 'Aquí hay 108 en **factores primos**. Saca todas las parejas.',
          { v: { f: '22333' }, hasta: (c, v) => v.p === 2, sol: { p: 2 }, predice: { q: '¿Cómo queda √108?', ops: ['36√3', '6√3', '3√6'], bien: 1, porque: 'Salen un 2 y un 3, que dan 6. Queda un 3 sin pareja. El 36 es lo de adentro.' } }, '$\\sqrt{108} = \\sqrt{36 \\cdot 3} = 6\\sqrt{3}$'))],
      ['Sumar las iguales', ['pt-semejantes'],
        simMira('nr-pt-hilera', '¿Cuándo se pueden **sumar** dos raíces?', { b: '5', o: '5', m: 1, n: 1 }, [
          ['Un ladrillo de √5 y otro igual son dos.', {}, '$\\sqrt{5} + \\sqrt{5} = 2\\sqrt{5}$'],
          ['Se cuentan los de afuera. La raíz solo dice de qué ladrillo se habla.', { m: 2 }, '$2\\sqrt{5} + \\sqrt{5} = 3\\sqrt{5}$'],
          ['Con ladrillos distintos no hay un solo nombre. Se deja así.', { b: '2', o: '3', m: 1, n: 1 }, '$\\sqrt{2} + \\sqrt{3}$'],
          ['A veces parecen distintos y no lo son: √8 son dos de √2.', { o: '2', m: 2 }, '$\\sqrt{8} + \\sqrt{2} = 2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$'],
        ], 'Primero simplifica; luego suma solo las que tienen el **mismo número adentro** (el radicando).'),
        simHaz('nr-pt-hilera', 'Los tres azules son √18. Ponle al lado **√8**, con ladrillos dorados.',
          { v: { m: 3 }, mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: '¿Cuánto da √18 + √8?', ops: ['√26', '5√2', '5√4'], bien: 1, porque: '√8 son 2 ladrillos. 3 y 2 son 5, todos de √2: el de adentro no se suma.' } }, '$3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2}$')],
      ['Multiplicar por dentro', ['pt-producto-raiz'],
        simMira('nr-pt-acomoda', 'Multiplicar sí deja **juntar** raíces distintas.', { A: '16', w: 8 }, [
          ['Un piso de 8 por 2 lleva 16 baldosas.', {}, '$8 \\cdot 2 = 16$'],
          ['Las mismas baldosas arman un cuadrado de 4 por 4.', { w: 4 }, '$\\sqrt{16} = 4$'],
          ['Por eso, bajo una sola raíz, se multiplican los de adentro.', { w: 4.01 }, '$\\sqrt{8} \\cdot \\sqrt{2} = \\sqrt{8 \\cdot 2} = \\sqrt{16} = 4$'],
          ['Con la división pasa igual.', { A: '45', w: 9 }, '$\\dfrac{\\sqrt{45}}{\\sqrt{5}} = \\sqrt{\\dfrac{45}{5}} = \\sqrt{9} = 3$'],
        ], 'Al multiplicar o dividir, **todo entra** en una raíz: $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$'),
        simHaz('nr-pt-acomoda', '√3 · √12: son 12 por 3 baldosas. Acorta las filas hasta formar un **cuadrado**.',
          { hasta: c => c.ok, sol: { w: 6 }, predice: { q: '¿Cuánto da √3 · √12?', ops: ['√15', '36', '6'], bien: 2, porque: 'Adentro queda 3 · 12 = 36, y la raíz de 36 es 6. El √15 sale de sumar.' } }, '$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$')],
      ['Sin raíz abajo', ['pt-racionaliza'],
        simMira('nr-pt-abajo', 'De una A4 a una A5, cada lado se divide entre √2. ¿Se puede **quitar** esa raíz de abajo?', { a: '4', b: '2' }, [
          ['Abajo hay √2. Dividir a mano entre 1.4142… es incómodo.', {}, '$\\dfrac{4}{\\sqrt{2}}$'],
          ['Se multiplica por √2 arriba y abajo. Es multiplicar por 1: nada cambia.', { m: 2 }, '$\\dfrac{4}{\\sqrt{2}} \\cdot \\dfrac{\\sqrt{2}}{\\sqrt{2}}$'],
          ['Abajo, √2 por √2 es 2. La raíz pasó arriba.', { m: 2.01 }, '$\\dfrac{4\\sqrt{2}}{2} = 2\\sqrt{2}$'],
          ['En una copiadora, 1 entre √2 es el botón de 71 %.', { a: '1' }, '$\\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\approx 0.71$'],
        ], '**Racionalizar**: multiplicar arriba y abajo por la raíz de abajo.'),
        simHaz('nr-pt-abajo', 'Abajo hay **√6**. Agrega filas hasta que las baldosas formen un cuadrado.',
          { hasta: (c, v) => v.m === 6, sol: { m: 6 }, predice: { q: '¿Cómo queda 12/√6?', ops: ['2', '6√2', '2√6'], bien: 2, porque: 'Por √6 arriba y abajo: 12√6 entre 6. Y 12 entre 6 es 2.' } }, '$\\dfrac{12}{\\sqrt{6}} = \\dfrac{12\\sqrt{6}}{6} = 2\\sqrt{6}$')],
      ['La pareja contraria', ['pt-conjugado'],
        simMira('nr-pt-corta', '¿Y si abajo hay una **resta** de raíces? Mira este cuadrado.', {}, [
          ['Un cuadrado de lado √5 tiene área 5. Se le quita uno de lado √2, de área 2.', {}, '$(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2$'],
          ['Lo que queda se corta y se acomoda.', { t: 0.5 }, '$5 - 2 = 3$'],
          ['Sale un rectángulo: un lado es la resta y el otro, la suma.', { t: 1 }, '$(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 3$'],
          ['Así que la resta se multiplica por la suma, arriba y abajo, y las raíces se van.', { t: 0.99 }, '$\\dfrac{6}{\\sqrt{5} - \\sqrt{2}} = \\dfrac{6(\\sqrt{5} + \\sqrt{2})}{3}$'],
        ], 'Resta por suma, **sin raíces**: $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$'),
        xpLazo('alg-21b', simHaz('nr-pt-corta', 'En $(a+b)^2$ aparecían dos rectángulos más. Aquí no: lleva el pedazo **dorado** al otro lado.',
          { hasta: c => c.ok, sol: { t: 1 }, predice: { q: '¿Por cuánto se multiplica √5 − √2?', ops: ['√5 + √2', '√5 − √2', '√3'], bien: 0, porque: 'La resta por la suma da 5 − 2 = 3. Por ella misma volverían a salir raíces.' } }, 'Ese contrario se llama **conjugado**.'))],
    ],
    aparece: simMira('nr-pt-v4', '√2 aparece cuando algo se **duplica** en dos pasos iguales.', {}, [
      ['En una cámara, de 1.4 a 2 y de 2 a 2.8 entra cada vez la mitad de luz.', {}, '$2 \\cdot \\sqrt{2} \\approx 2.8$'],
      ['En una guitarra, doce trastes duplican la frecuencia del sonido. Seis la suben √2 veces.', { s: 1 }, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
      ['El corte en diagonal de una baldosa de 30 cm mide unos 42.', { s: 2 }, '$30\\sqrt{2} \\approx 42.4$'],
      ['Y una copiadora pone una hoja en la mitad del papel con 71 %.', { s: 3 }, '$\\dfrac{\\sqrt{2}}{2} \\approx 0.71$'],
    ], 'El área va **al doble**; el largo, por √2.'),
    error: xpLazo('alg-22a', simHaz('nr-pt-mide', 'Hay quien junta √2 + √3 en **√5**. Lleva la marca hasta donde acaban los dos pegados.',
      { hasta: c => Math.abs(c.x - 3.1) < 0.05, sol: { x: 3.1 }, predice: { q: '¿Cuánto mide √2 + √3?', ops: ['2.2', '3.1', '5'], bien: 1, porque: 'Con décimas: 1.4 + 1.7 = 3.1. La raíz de 5 mide apenas 2.2.' } }, '$\\sqrt{2} + \\sqrt{3} \\approx 1.4 + 1.7 = 3.1$, y $\\sqrt{5} \\approx 2.2$.')),
    errorJuegos: ['pt-mide-suma'],
    problema: simHaz('nr-pt-a4', 'Una hoja A4 mide 210 mm de ancho. Alárgala hasta que, doblada, tenga la **misma forma**.',
      { hasta: (c, v) => Math.abs(v.L - 297) < 2, sol: { L: 297 }, predice: { q: '¿Cuánto es 210 · √2?', ops: ['252 mm', '297 mm', '420 mm'], bien: 1, porque: '210 · 1.414 da casi 297. Con 420 la hoja sería el doble de larga.' } }, '$210\\sqrt{2} \\approx 297$ mm: eso mide una hoja **A4**. La hoja carta tiene otra forma.'),
    final: simMira('nr-pt-carta', '**Lichtenberg** cuenta en su carta lo que encontró.', { r: 1.5, hoja: 1, carta: 0, q: 1 }, [
      ['La hoja debía medir, de largo, √2 veces su ancho.', { r: 1.414, q: 0, si: 1 }, '$r^2 = 2$'],
      ['Y entonces vino la sorpresa: el papel en que escribía ya tenía esa forma.', { hoja: 0, si: 0, carta: 1 }],
      ['En 1922, en Alemania, esa razón se volvió norma. De ahí salen A4, A5 y A6.', { carta: 0, serie: 1 }],
      ['Dos hojas A5 juntas hacen una A4. Y ninguna cambia de forma.', { serie: 0.99 }, '$297 \\div 210 \\approx \\sqrt{2}$'],
    ], 'Cada vez que doblas una hoja A4, **√2 trabaja** por ti.'),
    cierre: 'Una raíz es un largo exacto: se trabaja sin pasarla a decimales.',
  });
}
;
//#archivo js/explora-ari-problemas.js
// Aritmética · «Problemas del Día a Día» contado con historias (spec 2026-12-27-aritmetica-narrada): Plymouth y el buey que pesó la
// multitud (promedio), Venecia y las cuentas de los socios (repartos), Jobra y los 27 dólares (interés simple) y Katherine Johnson
// antes del vuelo de John Glenn (varios pasos). Cada lección va con xpNarra (js/explora-molde.js), que reparte los ejercicios de
// js/courses/aritmetica-problemas.js entre las ideas. Los ejemplos son propios: no repiten los de los ejercicios, la evaluación ni
// el gimnasio. Es el último mundo del curso: por eso enlaza con lecciones de todos los demás.
{
  const H = HIS, M = SIM.modelos, N = x => Math.round(x), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), n2 = x => Math.round(x * 100) / 100;
  const mil = x => String(N(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), milT = x => mil(x).replace(/ /g, '\\,');
  const seq = n => Array.from({ length: Math.max(0, n) }, (_, i) => i), nada = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };
  // Una persona con nombre propio, para que el motor no la confunda con otra.
  const gente = (nom, x, y, s, o) => H.persona(x, y, s, o).replace('data-xk="persona"', `data-xk="${nom}"`);
  const tinta = (x, y, s, cls = '') => `<text class="xt tinta ${cls}" x="${n2(x)}" y="${n2(y)}" style="text-anchor:middle">${s}</text>`;
  const letrero = (x, y, w, s, cls = '') => H.r(x - w / 2, y - 16, w, 23, 'papel', 5) + tinta(x, y, s, cls);

  // ============================================================================================== ari-problemas-1 · el buey que pesó la multitud
  // Plymouth, 1906. 787 tarjetas, cada una con su peso; el promedio es el nivel parejo de todas.
  const buey = (x, y, s, nom = 'buey') => H.g(x, y, s, H.e(6, 1, 66, 5, 'sombra') + H.r(-40, -30, 11, 30, 'tronco', 3) + H.r(34, -30, 11, 30, 'tronco', 3)
    + H.p('M-60 -62 Q-70 -50 -66 -30', 'li grueso') + H.p('M-62 -64 Q-36 -74 6 -70 Q28 -78 46 -70 L52 -36 Q30 -20 -2 -22 Q-40 -18 -60 -32 Z', 'barro2') + H.p('M-62 -44 Q-20 -30 50 -44 L52 -36 Q30 -20 -2 -22 Q-40 -18 -60 -32 Z', 'velo')
    + H.p('M-34 -70 Q-12 -76 -6 -66 Q-10 -46 -26 -48 Q-42 -54 -34 -70 Z', 'papel') + H.r(-54, -32, 12, 32, 'barro2', 3) + H.r(20, -32, 12, 32, 'barro2', 3) + H.r(-54, -6, 12, 6, 'negro', 2) + H.r(20, -6, 12, 6, 'negro', 2)
    + H.p('M40 -74 Q56 -88 72 -80 L88 -58 Q88 -46 76 -46 L52 -50 Z', 'barro2') + H.e(82, -53, 9, 7, 'barro') + H.c(85, -54, 1.6, 'negro') + H.c(67, -69, 2.4, 'negro') + H.p('M54 -78 Q44 -84 40 -76 Q46 -70 55 -73 Z', 'barro2') + H.p('M58 -81 Q54 -96 68 -100 Q62 -90 67 -81 Z', 'papel'), 0, nom);
  const cordero = (x, y, s, nom) => H.g(x, y, s, H.r(-10, -8, 4, 8, 'negro', 1) + H.r(7, -8, 4, 8, 'negro', 1) + [[-9, -14, 8], [0, -17, 9], [9, -14, 8], [-4, -11, 8], [6, -10, 7]].map(q => H.c(...q, 'papel')).join('') + H.e(18, -18, 6, 5, 'gris2') + H.c(20, -19, 1.2, 'papel') + H.p('M13 -21 L8 -19 L13 -17 Z', 'gris2'), 0, nom);
  const gallina = (x, y, s, nom) => H.g(x, y, s, H.p('M-22 -2 Q-24 10 0 10 Q24 10 22 -2 Z', 'barro2') + H.p('M-20 -4 Q-26 -20 -20 -24 Q-10 -14 2 -14 L8 -26 Q14 -30 17 -24 L18 -6 Q10 2 -4 2 Q-16 2 -20 -4 Z', 'papel') + H.p('M9 -26 Q8 -32 12 -30 Q14 -34 16 -29 Q19 -31 18 -25 Z', 'rojo') + H.p('M17 -23 L24 -20 L17 -18 Z', 'oro') + H.c(14, -23, 1.4, 'negro') + H.p('M-8 -9 Q0 -3 8 -9 Q4 0 -4 -1 Z', 'gris'), 0, nom);
  const cinta = () => H.l(0, 8, 340, 8, 'li fino') + seq(17).map(i => H.p(`M${4 + i * 20} 8 H${18 + i * 20} L${11 + i * 20} 20 Z`, ['oro', 'rojo', 'azul', 'lima'][i % 4])).join('');

  const OPINA = [['950', 196], ['1 300', 238], ['1 120', 280], ['1 400', 322]];
  M['nr-pb-feria'] = {
    alto: 184, v: { t: 0, num: 0, g: 0, q: 0, med: 0, prom: 0, real: 0, mal: 0 }, ...nada,
    dib(v) {
      let s = H.noche(184) + H.suelo(146, 184) + cinta() + H.g(82, 164, 1, H.r(-74, -4, 148, 8, 'gris') + H.r(-74, 4, 148, 6, 'gris2'), 0, 'tarima') + buey(74, 160, 0.92);
      const pub = 1 - v.g;
      s += H.f(pub, OPINA.map(([p, x], i) => H.g(x, 180, 1, H.persona(0, 0, 0.84, { tela: i % 3 + 1, piel: i % 2 + 1, pelo: ['gorro', 'corto', 'largo', 'barba'][i], mano: [2, -34 - 52 * v.t] }) + H.f(v.t, H.r(-19, -98, 40, 24, 'papel', 4) + H.f(v.num, tinta(1, -81, p, 's'), `n${i}`), `tar${i}`), 0, `pub${i}`)).join(''), 'publico');
      s += H.f(v.g, gente('galton', 296, 180, 1.15, { tela: 3, pelo: 'barba', mano: [-20, -36] }) + H.g(232, 160, 1, seq(9).map(i => H.r(-24 + (i % 2) * 3, -4 - i * 5, 46, 4, i % 3 ? 'papel' : 'gris', 1)).join('') + H.t(0, 16, '787 tarjetas', 's hm'), 0, 'monton'), 'galton');
      s += H.f(v.q, H.t(170, 48, '¿cuánto pesa?', 'B ho'), 'duda');
      s += H.f(v.med, H.t(20, 44, 'la tarjeta del medio', 'hm', 'start') + H.t(320, 44, '1 208 libras', 'ha', 'end'), 'med');
      s += H.f(v.prom, H.t(232, 57, 'promedio', 's hm') + H.t(232, 88, '1 197', 'B hl'), 'prom');
      s += H.f(v.real, letrero(78, 178, 108, 'pesó 1 197', 'b'), 'real') + H.f(v.mal, H.t(304, 53, 'publicó', 's hm') + H.t(304, 84, '1 198', 'B hr'), 'mal');
      return s;
    },
  };
  // Dos montones de monedas de un penique: pasar de uno a otro no cambia lo que hay entre los dos.
  M['nr-pb-peniques'] = {
    alto: 180, v: { p: 0 },
    mandos: { p: { et: 'Monedas que pasan', min: 0, max: 9, paso: 1, cara: 'v', en: v => [122, 146 - (11 - v.p) * 10 - 12], de: (x, y) => 11 - (134 - y) / 10 } },
    calc: v => ({ a: 11 - v.p, b: 3 + v.p }),
    dib(v) {
      const pila = (x, k, nom) => seq(Math.ceil(k - 0.01)).map(i => H.g(x, 146 - i * 10, 1, H.r(-22, -9, 44, 9, 'barro2', 4) + H.r(-22, -9, 44, 4, 'barro', 3), 0, `${nom}${i}`)).join('');
      return H.noche(180) + H.suelo(146, 180) + gente('emma', 60, 170, 1.15, { tela: 2, pelo: 'largo', mano: [24, -34] }) + gente('tom', 282, 170, 1.15, { tela: 3, piel: 2, pelo: 'gorro', mano: [-24, -34] })
        + pila(122, 11 - v.p, 'a') + pila(220, 3 + v.p, 'b') + H.t(122, 166, N(11 - v.p), 'b ho') + H.t(220, 166, N(3 + v.p), 'b ho');
    },
    lee: (v, c) => `$${c.a} + ${c.b} = 14$`, dice: v => `Pasaron ${N(v.p)}. Entre los dos sigue habiendo 14 peniques.`,
  };
  // Torres: lo que dijo cada persona, en libras. La línea es el nivel parejo que se busca.
  const TY = q => 152 - q * 10.5, KS = ['a', 'b', 'c', 'd', 'e'];
  M['nr-pb-torres'] = {
    alto: 180, v: { n: 4, a: 2, b: 9, c: 7, d: 6, e: 0, lv: 0 },
    mandos: { lv: { et: 'El nivel', min: 1, max: 12, paso: 0.5, cara: 'v', en: v => [320, TY(v.lv)], de: (x, y) => (152 - y) / 10.5 } },
    calc(v) { const h = KS.slice(0, v.n).map(k => v[k]); return { so: h.reduce((s, q) => s + Math.max(0, q - v.lv), 0), fa: h.reduce((s, q) => s + Math.max(0, v.lv - q), 0) }; },
    dib(v) {
      const n = N(v.n), p = 288 / n, w = Math.min(44, p - 12);
      let s = H.noche(180) + H.suelo(152, 180);
      KS.slice(0, n).forEach((k, i) => {
        const x = 12 + p * (i + 0.5) - w / 2, q = v[k], c = v.lv > 0 ? Math.min(q, v.lv) : q;
        s += H.g(x, 0, 1, H.r(0, TY(c), w, c * 10.5, 'azul', 3) + (q > c + 0.01 ? H.r(0, TY(q), w, (q - c) * 10.5, 'fuego', 3) : '') + (v.lv > q + 0.01 ? H.r(0, TY(v.lv), w, (v.lv - q) * 10.5, 'velo2', 3) : '')
          + seq(Math.ceil(q) - 1).map(j => H.l(0, TY(j + 1), w, TY(j + 1), 'lin fino')).join('') + H.t(w / 2, 170, N(q), 'b'), 0, `torre${i}`);
      });
      return s + H.f(v.lv > 0 ? 1 : 0, H.l(8, TY(v.lv), 308, TY(v.lv), 'lil'), 'nivel');
    },
    lee: (v, c) => `$\\text{sobra } ${n2(c.so)} \\quad \\text{falta } ${n2(c.fa)}$`,
    dice: (v, c) => (c.so > c.fa ? 'A las altas todavía les sobra: el nivel puede subir.' : c.so < c.fa ? 'No alcanza para llenar los huecos: el nivel está muy arriba.' : 'Lo que sobra llena justo lo que falta.'),
  };
  // Corderos sobre columnas tan altas como su peso. s: se ve la suma.
  const CY = q => 160 - q * 1.6;
  M['nr-pb-corral'] = {
    alto: 184, v: { n: 5, a: 40, b: 40, c: 40, d: 40, e: 40, x: 0, r: '' }, ...nada,
    dib(v) {
      const p = 316 / 5, w = 46;
      return H.noche(184) + H.suelo(160, 184) + KS.map((k, i) => {
        const o = i < v.n ? 1 : i === N(v.n) ? 1 : 0, q = v[k], x = 12 + p * (i + 0.5);
        return q < 1 || !o ? '' : H.f(1, H.r(x - w / 2, CY(q), w, q * 1.6, i === 4 && v.x > 0.5 ? 'fuego' : 'azul', 4) + cordero(x - 4, CY(q), 1.05, `cor${i}`) + H.t(x, 176, N(q), 'b'), `col${i}`);
      }).join('') + H.t(170, 24, v.r, 'ho');
    },
  };
  // Romana: los corderos cuelgan a la izquierda y la pesa corre por el brazo marcado.
  M['nr-pb-romana'] = {
    alto: 184, v: { c: 50, tot: 210, n: 6 },
    mandos: { c: { et: 'La pesa', min: 0, max: 300, paso: 10, cara: 'h', en: v => { const a = cl((v.tot - v.c) * 0.0009, -0.1, 0.1), L = 14 + v.c * 0.7; return [92 + L * Math.cos(a), 62 - L * Math.sin(a) + 20]; }, de: x => (x - 106) / 0.7 } },
    calc: () => ({}),
    dib(v) {
      const a = cl((v.tot - v.c) * 0.0009, -0.1, 0.1), g = -a * 180 / Math.PI, yl = 62 + 44 * Math.sin(a), xl = 92 - 44 * Math.cos(a);
      let s = H.noche(184) + H.suelo(160, 184) + H.r(88, 24, 8, 138, 'tronco', 3) + H.r(66, 158, 52, 8, 'tronco', 3);
      s += H.g(92, 62, 1, H.r(-50, -4, 276, 8, 'gris', 4) + seq(7).map(i => H.l(14 + i * 35, -4, 14 + i * 35, -11) + H.t(14 + i * 35, -16, i * 50, 's hm')).join('') + H.c(0, 0, 6, 'oro'), g, 'brazo');
      s += H.g(xl, yl, 1, H.l(0, 0, -34, 62) + H.l(0, 0, 34, 62) + H.r(-40, 62, 80, 6, 'barro2', 2) + seq(N(v.n)).map(i => cordero(-26 + (i % 3) * 22, 62 - Math.floor(i / 3) * 19, 0.72, `rc${i}`)).join(''), 0, 'plato');
      const L = 14 + v.c * 0.7;
      return s + H.g(92 + L * Math.cos(a), 62 - L * Math.sin(a), 1, H.l(0, 0, 0, 12, 'li') + H.c(0, 20, 15, 'gris2'), 0, 'pesa') + H.t(228, 142, `marca ${N(v.c)} kilos`, 'b ho');
    },
    lee: v => `$\\text{suma} = ${N(v.c)}$`,
    dice: v => (v.c < v.tot ? 'El plato todavía cae: los corderos pesan más que eso.' : v.c > v.tot ? 'Ahora cae el brazo: marcaste de más.' : 'La romana queda quieta.'),
  };
  // Gallinas y los huevos de una semana, en columnas. m: la meta (el nivel que se quiere).
  const EY = q => 122 - q * 9.4;
  M['nr-pb-huevos'] = {
    alto: 184, v: { n: 4, a: 6, b: 3, c: 4, d: 0, e: 0, m: 0, q: 1, tope: 0 },
    mandos: { e: { et: 'Huevos de la quinta', min: 0, max: 10, paso: 1, cara: 'v', en: v => [317, EY(v.e) - 2], de: (x, y) => (120 - y) / 9.4 } },
    calc: v => ({ s: KS.slice(0, N(v.n)).reduce((t, k) => t + v[k], 0) }),
    dib(v) {
      const n = N(v.n), p = 290 / n;
      return H.noche(184) + H.suelo(150, 184) + KS.slice(0, n).map((k, i) => {
        const x = 10 + p * (i + 0.5);
        return H.f(1, gallina(x, 156, 1, `gal${i}`) + seq(Math.ceil(v[k] - 0.01)).map(j => H.g(x, EY(j) - 4, 1, H.e(0, 0, 7.6, 4.7, 'papel') + H.e(-2, -1.4, 2.4, 1.2, 'blanco'), 0, `h${i}-${j}`)).join('')
          + H.t(x, 180, v[k] > 0.5 ? N(v[k]) : '?', `b ${v[k] > 0.5 ? '' : 'ho'}`), `nido${i}`);
      }).join('') + H.f(v.m > 0 ? 1 - v.tope : 0, H.l(8, EY(v.m) + 1, 300, EY(v.m) + 1, 'lil pun') + H.t(10 + p, EY(v.m) - 5, `meta ${N(v.m)}`, 's hl'), 'meta') + H.f(v.tope, H.l(8, EY(7) + 1, 332, EY(7) + 1, 'lir pun') + H.t(330, EY(7) - 5, 'uno al día', 's hr', 'end'), 'tope');
    },
    lee: (v, c) => `$\\text{suma} = ${c.s}$`, dice: (v, c) => (v.e ? `Con ${N(v.e)}, las cinco promedian ${n2(c.s / 5)}.` : 'Sube la columna de la quinta gallina.'),
  };
  // Baja un cordero de 5: el bloque es lo que pesan los cuatro que quedan, ya nivelado.
  M['nr-pb-baja'] = {
    alto: 184, v: { w: 20, m: 38 },
    mandos: { w: { et: 'Peso del que baja', min: 10, max: 60, paso: 2, cara: 'v', en: v => [292, CY(v.w)], de: (x, y) => (160 - y) / 1.6 } },
    calc: v => ({ r: (200 - v.w) / 4 }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(160, 184) + H.r(20, CY(c.r), 184, c.r * 1.6, 'azul', 4) + [1, 2, 3].map(i => H.l(20 + i * 46, CY(c.r), 20 + i * 46, 160, 'lin')).join('') + seq(4).map(i => cordero(40 + i * 46, CY(c.r), 1, `q${i}`)).join('')
        + H.r(238, CY(v.w), 46, v.w * 1.6, 'fuego', 4) + cordero(257, CY(v.w), 1, 'sale') + H.l(12, CY(v.m), 212, CY(v.m), 'lil pun') + H.t(112, 176, 'los cuatro que quedan', 's hm') + H.t(262, 176, 'el que baja', 's hm') + H.t(112, 146, `promedio ${n2(c.r)}`, 'b');
    },
    lee: (v, c) => `$200 - ${N(v.w)} = ${200 - N(v.w)} \\quad \\tfrac{${200 - N(v.w)}}{4} = ${n2(c.r)}$`,
    dice: (v, c) => `Si pesaba ${N(v.w)} kilos, los cuatro promedian ${n2(c.r)}. Meta: ${v.m}.`,
  };
  // El jurado de la feria: el ancho es lo que pesa cada nota; el alto, la nota (de 0 a 10).
  const PY = q => 148 - q * 11, PX = p => 30 + p * 2.7;
  M['nr-pb-jurado'] = {
    alto: 184, v: { p: 70, x: 8, y: 5, fin: 0, meta: 0 },
    mandos: { p: { et: 'Lo que pesa la carne', min: 10, max: 90, paso: 10, cara: 'h', en: v => [PX(v.p), 126], de: x => (x - 30) / 2.7 } },
    calc: v => ({ f: (v.p * v.x + (100 - v.p) * v.y) / 100 }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(148, 184) + H.g(0, 0, 1, H.r(30, PY(v.x), v.p * 2.7, v.x * 11, 'fuego', 3) + H.t((30 + PX(v.p)) / 2, PY(v.x) - 8, N(v.x), 'b') + H.t(30, 168, `carne ${N(v.p)} %`, 'ho', 'start'), 0, 'carne')
        + H.g(0, 0, 1, H.r(PX(v.p), PY(v.y), 270 - v.p * 2.7, v.y * 11, 'azul', 3) + H.t((300 + PX(v.p)) / 2, PY(v.y) - 8, N(v.y), 'b') + H.t(300, 168, `estampa ${N(100 - v.p)} %`, 'ha', 'end'), 0, 'estampa')
        + H.f(v.fin, H.l(22, PY(c.f), 308, PY(c.f), 'lil') + H.t(334, PY(c.f) + 5, n2(c.f), 'b hl', 'end'), 'final') + H.f(v.meta ? 1 : 0, H.l(22, PY(v.meta), 308, PY(v.meta), 'lib pun') + H.t(300, PY(v.meta) - 6, `meta ${v.meta}`, 's', 'end'), 'meta');
    },
    lee: (v, c) => `$${v.x} \\cdot ${n2(v.p / 100)} + ${v.y} \\cdot ${n2(1 - v.p / 100)} = ${n2(c.f)}$`, dice: (v, c) => `La nota final va en ${n2(c.f)}.`,
  };
  // Dos grupos sobre un tablón: cada grupo carga según cuántas personas trae. El apoyo es el promedio de todos.
  const BX = q => 30 + (q - 950) / 300 * 280;
  M['nr-pb-tablon'] = {
    alto: 184, v: { x: 1100 },
    mandos: { x: { et: 'El apoyo', min: 1000, max: 1200, paso: 10, cara: 'h', en: v => [BX(v.x), 138], de: x => (x - 30) / 280 * 300 + 950 } },
    calc: v => ({ t: 15 * (1000 - v.x) + 5 * (1200 - v.x) }),
    dib(v, K, c) {
      const f = BX(v.x), g = cl(c.t * 0.004, -7, 7), cara = (x, y, i, t) => H.c(x, y - 11, 5, i % 2 ? 'piel2' : 'piel1') + H.p(`M${x - 7} ${y} Q${x - 7} ${y - 7} ${x} ${y - 7} Q${x + 7} ${y - 7} ${x + 7} ${y} Z`, t);
      const grupo = (q, k, col, t) => seq(k).map(i => cara(BX(q) - f + (i % col - (col - 1) / 2) * 15, -5 - Math.floor(i / col) * 18, i, t)).join('');
      return H.noche(184) + H.suelo(158, 184) + H.p(`M${f} 108 L${f - 17} 158 H${f + 17} Z`, 'oro') + H.g(f, 104, 1, H.r(22 - f, -4, 306, 8, 'barro2', 3) + grupo(1000, 15, 5, 'tela1') + grupo(1200, 5, 5, 'tela3'), g, 'tablon')
        + H.t(BX(1000), 22, '15 dicen 1 000', 's ha') + H.t(BX(1200) - 6, 22, '5 dicen 1 200', 's hl') + H.t(f, 176, mil(v.x), 'b ho');
    },
    lee: v => `$\\text{apoyo en } ${milT(v.x)}$`, dice: (v, c) => (c.t < 0 ? 'Se hunde el lado de los quince.' : c.t > 0 ? 'Se hunde el lado de los cinco.' : 'El tablón queda quieto.'),
  };
  // El pulso de cinco minutos de carrera, uno por corazón.
  const LY = q => 158 - (q - 80) * 1.7, LX = i => 44 + i * 60, PUL = [96, 112, 124, 128];
  M['nr-pb-pulso'] = {
    alto: 184, v: { z: 100 },
    mandos: { z: { et: 'El quinto minuto', min: 90, max: 150, paso: 5, cara: 'v', en: v => [LX(4) + 30, LY(v.z)], de: (x, y) => 80 + (158 - y) / 1.7 } },
    calc: v => ({ m: (460 + v.z) / 5 }),
    dib(v, K, c) {
      const co = (x, y, nom, cls) => H.g(x, y, 1, H.p('M0 11 Q-15 0 -10 -7 Q-5 -13 0 -5 Q5 -13 10 -7 Q15 0 0 11 Z', cls), 0, nom), P = [...PUL, v.z];
      return H.noche(184) + H.l(20, LY(120), 320, LY(120), 'lil pun') + H.t(22, LY(120) - 6, 'meta 120', 's hl', 'start') + H.p(`M${P.map((q, i) => `${LX(i)} ${n2(LY(q))}`).join(' L')}`, 'lir') + P.map((q, i) => co(LX(i), LY(q), `co${i}`, i === 4 ? 'fuego' : 'rojo') + H.t(LX(i), LY(q) + 27, N(q), i === 4 ? 'b ho' : 's')).join('') + H.t(170, 178, 'minuto 1, 2, 3, 4 y 5', 's hm');
    },
    lee: (v, c) => `$\\text{promedio} = ${n2(c.m)}$`, dice: (v, c) => `Con ${N(v.z)} latidos en el quinto, el promedio va en ${n2(c.m)}.`,
  };
  const pez = (x, y, rot, nom, cls) => H.g(x, y, 1, H.p('M-13 0 Q0 -9 14 0 Q0 9 -13 0 Z M-11 0 L-21 -7 V7 Z', cls) + H.c(8, -1.6, 1.4, 'negro'), rot, nom);
  M['nr-pb-v1'] = hisVueltas([
    () => H.suelo(150, 180) + H.c(270, 46, 20, 'oro') + H.p('M34 62 Q34 44 54 46 Q60 28 82 34 Q98 26 108 44 Q126 44 124 62 Z', 'gris') + seq(6).map(i => H.l(44 + i * 14, 72, 40 + i * 14, 84, 'lia fino')).join('') + [40, 62, 30, 74, 52, 44, 68, 36, 58, 50].map((h, i) => H.r(36 + i * 27, 150 - h * 0.7, 18, h * 0.7, 'azul', 2)).join('') + H.l(28, 114, 312, 114, 'lil'),
    () => [[-30, -14], [22, -24], [30, 12], [-14, 22], [6, -34], [-36, 10], [12, 28]].map(([a, b]) => H.c(214 + a, 66 + b, 2.6, 'oro')).join('') + H.c(214, 66, 7, 'faro') + H.c(214, 66, 4, 'blanco') + H.suelo(150, 180) + H.g(96, 128, 1, H.r(-44, -9, 78, 18, 'gris', 4) + H.r(30, -11, 10, 22, 'gris2', 3), -32, 'telescopio') + H.p('M92 132 L70 168 M98 132 L120 168', 'lig grueso') + gente('astro', 40, 172, 1.05, { tela: 2, pelo: 'gorro', mano: [18, -36] }),
    () => [0, 1, 2].map(i => H.r(20 + i * 30, 34 + i * 12, 70, 96, 'gris2', 8) + H.r(25 + i * 30, 41 + i * 12, 60, 78, 'hueco', 4) + seq(9).map(k => H.c(30 + i * 30 + (k * 17 + i * 11) % 50, 46 + i * 12 + (k * 23 + i * 7) % 66, 1.2, 'luz')).join('')).join('') + H.t(196, 92, '=', 'B ho') + H.r(222, 34, 86, 118, 'gris2', 10) + H.r(228, 42, 74, 98, 'agua2', 5) + H.c(282, 60, 9, 'luna') + H.p('M228 140 L252 96 L268 118 L282 104 L302 140 Z', 'piedra2'),
    () => [[70, 60, 12], [120, 44, 2], [112, 88, 8], [168, 70, 4], [66, 112, 0], [160, 118, 6], [216, 46, 9], [222, 96, 3], [272, 72, 6], [212, 142, 5], [118, 146, 10]].map(([x, y, a], i) => pez(x, y, a, `pez${i}`, i === 7 ? 'oro' : 'azul')).join('') + seq(6).map(i => H.c(300 - i * 9, 30 + i * 5, 2, 'brillo')).join(''),
  ]);

  xpNarra('ari-problemas-1', {
    historia: simMira('nr-pb-feria', 'Esta es la historia de un buey al que lo pesó **una multitud**, sin tocarlo.', {}, [
      ['Plymouth, Inglaterra, 1906. En la feria ganadera hay un buey enorme.', {}],
      ['Por seis peniques escribes en una tarjeta cuánto pesará su carne. Quien más se acerque gana.', { t: 1 }],
      ['Unos se pasan, otros se quedan cortos. Casi nadie le atina.', { num: 1 }],
      ['Francis Galton, de 84 años, estudia las tarjetas. Sirven 787, con pesos muy distintos entre sí.', { t: 0, num: 0, g: 1 }],
      ['¿Se puede sacar una sola respuesta de 787 tarjetas que no se ponen de acuerdo?', { q: 1 }],
    ], 'Muchos números, una pregunta: ¿cuál los **representa** a todos?'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-pb-peniques', 'Emma tiene **11** peniques y Tom, **3**. Que Emma le pase monedas hasta que queden **iguales**.',
      { hasta: (c, v) => v.p === 4, sol: { p: 4 }, predice: { q: '¿Cuántas le pasa?', ops: ['8', '4', '7'], bien: 1, porque: 'La diferencia es 8, pero cada moneda quita de un lado y pone en el otro: basta la mitad.' } }, 'Pasar de un lado a otro no cambia la **suma**: siguen siendo 14.')),
    ideas: [
      ['El nivel parejo', ['pb-nivela'],
        simMira('nr-pb-torres', 'Empieza con algo pequeño: cuatro personas adivinan cuántas libras pesa **una gallina**.', {}, [
          ['Dijeron 2, 9, 7 y 6. Cada torre es una respuesta.', {}],
          ['Emparéjalas. La de 9 le pasa 3 a la de 2.', { a: 5, b: 6 }],
          ['La de 7 le pasa 1. Todas quedan en 6.', { a: 6, c: 6 }],
          ['Ese nivel parejo se llama promedio.', { lv: 6 }, '$\\text{promedio} = 6$'],
          ['El atajo: juntar todo y repartir en partes iguales.', { a: 2, b: 9, c: 7 }, '$\\tfrac{2 + 9 + 7 + 6}{4} = \\tfrac{24}{4} = 6$'],
        ], '**Promedio**: el nivel parejo. Se suma todo y se divide entre cuántos son.'),
        simHaz('nr-pb-torres', 'Ahora son cinco respuestas: **3, 4, 12, 5 y 6**. Mueve la línea hasta que lo que sobra llene justo lo que falta.',
          { v: { n: 5, a: 3, b: 4, c: 12, d: 5, e: 6, lv: 2 }, hasta: (c, v) => v.lv === 6, sol: { lv: 6 }, predice: { q: '¿Dónde queda el nivel?', ops: ['5', '6', '7.5'], bien: 1, porque: '7.5 es la mitad entre 3 y 12, pero solo hay una torre alta. 30 ÷ 5 = 6.' } }, 'El promedio cuenta **todas** las torres, no solo la más baja y la más alta.')],
      ['La suma escondida', ['pb-suma-total', 'pb-cual-promedio'],
        simMira('nr-pb-corral', 'En la feria también hay corderos. Alguien te dice solo esto: «los **cinco** promedian **40** kilos».', {}, [
          ['No sabes cuánto pesa cada uno. Imagina que todos pesan lo mismo.', {}],
          ['Son cinco columnas de 40. Entre todos hay 200 kilos.', { r: 'juntos: 200 kilos' }, '$5 \\cdot 40 = 200$'],
          ['De verdad pesaban 35, 48, 40, 32 y 45.', { a: 35, b: 48, c: 40, d: 32, e: 45 }],
          ['Súmalos: otra vez 200. El promedio guarda la suma.', { r: 'juntos: 200 kilos, igual' }, '$35 + 48 + 40 + 32 + 45 = 200$'],
        ], 'Promedio · cantidad = **suma** de todos.'),
        xpLazo('ari-operar-3', simHaz('nr-pb-romana', '**Seis** corderos promedian **35** kilos; el más pesado llega a 50. Corre la pesa hasta equilibrarlos.',
          { hasta: (c, v) => v.c === 210, sol: { c: 210 }, predice: { q: '¿Cuánto pesan juntos?', ops: ['300', '210', '260'], bien: 1, porque: '6 · 35 = 210. El de 50 ya está contado dentro del promedio.' } }, 'Con el promedio y la cantidad ya tienes el total: no hace falta más.'))],
      ['El dato que falta', ['pb-falta-dato'],
        simMira('nr-pb-huevos', 'Otro premio de la feria: cuatro gallinas que **promedien 5** huevos por semana. Falta contar la cuarta.', {}, [
          ['Las tres primeras pusieron 6, 3 y 4 huevos.', {}],
          ['Para promediar 5 entre cuatro, deben sumar 20.', { m: 5 }, '$4 \\cdot 5 = 20$'],
          ['Ya hay 13. Faltan 7.', { d: 7 }, '$20 - 13 = 7$'],
          ['¿Y para promediar 6? Harían falta 24 y a la cuarta le tocarían 11.', { m: 6, d: 11 }, '$24 - 13 = 11$'],
          ['Imposible: una gallina pone más o menos un huevo al día. Siete por semana.', { tope: 1 }],
        ], 'Lo que falta = lo que **debe sumar** todo menos lo que ya hay.'),
        simHaz('nr-pb-huevos', 'Cuatro gallinas pusieron **2, 5, 3 y 4**. Sube la quinta columna hasta que las cinco promedien **4**.',
          { v: { n: 5, a: 2, b: 5, c: 3, d: 4, e: 0, m: 4 }, hasta: (c, v) => v.e === 6, sol: { e: 6 }, predice: { q: '¿Cuántos debe poner la quinta?', ops: ['4', '5', '6'], bien: 2, porque: 'Con 4 no alcanza: tiene que tapar lo que les falta a las otras. 20 − 14 = 6.' } }, 'La última no pone el promedio: pone **lo que falta** para la suma.')],
      ['Alguien entra o sale', ['pb-entra-sale'],
        simMira('nr-pb-corral', 'Al corral entra **un cordero más**. ¿Se puede saber cuánto pesa sin subirlo a la romana?', { n: 3, a: 40, b: 40, c: 40, d: 0, e: 0 }, [
          ['Había tres y promediaban 40. Sumaban 120.', { r: 'antes: 120' }, '$3 \\cdot 40 = 120$'],
          ['Entra otro. Los cuatro promedian 45.', { n: 4, a: 45, b: 45, c: 45, d: 45, r: '' }],
          ['Ahora la suma es 180.', { r: 'después: 180' }, '$4 \\cdot 45 = 180$'],
          ['Los 60 kilos de diferencia los trajo el nuevo.', { a: 40, b: 40, c: 40, d: 60, r: 'el nuevo: 60' }, '$180 - 120 = 60$'],
        ], 'Pasa los dos promedios a **sumas**. La diferencia es quien entró o salió.'),
        simHaz('nr-pb-baja', 'Cinco corderos promediaban **40**. Baja uno y los que quedan promedian **38**. Encuentra su peso.',
          { hasta: (c, v) => v.w === 48, sol: { w: 48 }, predice: { q: '¿Cuánto pesaba?', ops: ['2', '42', '48'], bien: 2, porque: 'Antes: 5 · 40 = 200. Después: 4 · 38 = 152. Se fueron 48. Los promedios no se restan.' } }, 'Se restan las **sumas**, no los promedios.')],
      ['Cuando uno pesa más', ['pb-ponderado'],
        simMira('nr-pb-jurado', 'El jurado pone dos notas al buey: **carne** y **estampa**. No valen lo mismo.', {}, [
          ['El alto es la nota. El ancho, cuánto pesa: 70 % y 30 %.', {}],
          ['La carne aporta 8 por 0.70.', { x: 8.001 }, '$8 \\cdot 0.70 = 5.6$'],
          ['La estampa aporta 5 por 0.30.', { x: 8 }, '$5 \\cdot 0.30 = 1.5$'],
          ['La nota final suma los dos aportes.', { fin: 1 }, '$5.6 + 1.5 = 7.1$'],
          ['No es 6.5, la mitad. La nota ancha jala más.', {}],
        ], '**Ponderado**: cada nota por su peso en decimal, y se suman los aportes.'),
        xpLazo('alg-13', simHaz('nr-pb-jurado', 'Otro buey sacó **9** en carne y **4** en estampa. Mueve la frontera hasta que la nota final sea **8**.',
          { v: { p: 40, x: 9, y: 4, fin: 1, meta: 8 }, hasta: (c, v) => v.p === 80, sol: { p: 80 }, predice: { q: '¿Cuánto debe pesar la carne?', ops: ['50 %', '80 %', '90 %'], bien: 1, porque: 'Con 50 % da 6.5. Con 80 %: 9 · 0.80 + 4 · 0.20 = 7.2 + 0.8 = 8.' } }, 'Los pesos siempre suman 100 %: si uno crece, el otro baja.'))],
    ],
    aparece: simMira('nr-pb-v1', 'El promedio trabaja en silencio en muchos lugares.', {}, [
      ['El clima de tu ciudad es un promedio: junta el tiempo de unos treinta años.', {}],
      ['En astronomía se mide muchas veces la misma estrella y se promedia: unos errores tapan a otros.', { s: 1 }],
      ['De noche, tu celular toma varias fotos seguidas y las promedia. Así borra los puntitos.', { s: 2 }],
      ['Y en un cardumen, cada pez parece seguir el rumbo promedio de sus vecinos.', { s: 3 }],
    ], 'Promediar **borra** los errores que van para un lado y para el otro.'),
    error: simHaz('nr-pb-tablon', 'Error común: promediar promedios. **15** curiosos dijeron en promedio **1 000** libras y **5** expertos, **1 200**. Equilibra el tablón.',
      { v: { x: 1100 }, hasta: (c, v) => v.x === 1050, sol: { x: 1050 }, predice: { q: '¿Promedio de los veinte?', ops: ['1 100', '1 050', '1 150'], bien: 1, porque: '15 000 + 6 000 = 21 000, y 21 000 ÷ 20 = 1 050. El grupo grande jala más.' } }, 'Grupos distintos: junta las **sumas** y divide entre todas las personas.'),
    errorJuegos: ['pb-trampa-promedios'],
    problema: simHaz('nr-pb-pulso', 'Una corredora quiere **120** latidos por minuto en promedio. Lleva **96, 112, 124 y 128**. Sube el quinto corazón.',
      { hasta: (c, v) => v.z === 140, sol: { z: 140 }, predice: { q: '¿Cuántos en el quinto minuto?', ops: ['120', '125', '140'], bien: 2, porque: 'Deben sumar 5 · 120 = 600 y ya hay 460. Faltan 140.' } }, 'Empezó suave; el último minuto tiene que **compensar**.'),
    final: simMira('nr-pb-feria', 'De vuelta en **Plymouth**, con 787 tarjetas sobre la mesa.', { g: 1 }, [
      ['Galton mira primero la tarjeta que queda en la mitad: 1 208 libras.', { med: 1 }],
      ['Después suma las 787 y divide entre 787. El nivel parejo es 1 197.', { prom: 1 }, '$\\text{suma} \\div 787 = 1197$'],
      ['¿Y la carne del buey? Pesó 1 197 libras. Exacto.', { real: 1 }],
      ['Los que se pasaron taparon a los que se quedaron cortos.', { med: 0 }],
      ['Parece que Galton nunca lo supo: copió mal el peso y publicó 1 198.', { mal: 1 }],
    ], 'Nadie sabía la respuesta. El **promedio** de todos, sí.'),
    cierre: 'El promedio es el nivel parejo: suma entre cantidad. Por la cantidad, devuelve la suma.',
  });

  // ============================================================================================== ari-problemas-2 · el cofre de Venecia
  // Luca Pacioli, maestro de los hijos de un mercader. Los viajes, los socios y los cofres de los ejemplos son inventados.
  const ducados = (x, y, k, nom, w = 18) => H.g(x, y, 1, seq(k).map(i => H.r(-w / 2, -4 - i * 4, w, 4, i % 2 ? 'oro' : 'barro2', 1.5)).join(''), 0, nom);
  const DUENO = [['bianca', { tela: 1, pelo: 'largo' }], ['marco', { tela: 3, pelo: 'gorro', piel: 2 }], ['nina', { tela: 2, pelo: 'corto' }]], TELA = ['tela1', 'tela3', 'tela2'];
  const duena = (i, x, y, s) => gente(DUENO[i][0], x, y, s, DUENO[i][1]);
  // Cofre abierto por el frente, de x = 20 a x = 320.
  const cofre = dentro => H.r(14, 88, 312, 9, 'barro2', 3) + H.r(14, 97, 312, 50, 'barro', 3) + H.r(20, 99, 300, 44, 'hueco', 2) + dentro + H.r(160, 85, 20, 13, 'oro', 3);
  const palacio = (x, y, s, nom) => H.g(x, y, s, H.r(-46, -92, 92, 92, 'barro') + H.p('M-50 -92 H50 L44 -100 H-44 Z', 'rojo2') + seq(5).map(i => H.r(-44 + i * 19, -106, 8, 8, 'papel', 1)).join('')
    + [0, 1, 2, 3].map(i => H.p(`M${-40 + i * 21} -48 V-66 Q${-40 + i * 21} -76 ${-32 + i * 21} -82 Q${-24 + i * 21} -76 ${-24 + i * 21} -66 V-48 Z`, 'faro') + H.r(-41 + i * 21, -47, 18, 4, 'papel', 1)).join('')
    + [0, 1, 2].map(i => H.p(`M${-40 + i * 29} 0 V-20 Q${-40 + i * 29} -34 ${-29 + i * 29} -34 Q${-18 + i * 29} -34 ${-18 + i * 29} -20 V0 Z`, 'gris2')).join(''), 0, nom);
  const torre = (x, y, s) => H.g(x, y, s, H.r(-10, -104, 20, 104, 'rojo2') + H.r(-12, -112, 24, 10, 'papel', 1) + H.r(-9, -124, 18, 12, 'papel') + H.r(-6, -122, 4, 9, 'gris2') + H.r(2, -122, 4, 9, 'gris2') + H.p('M-10 -124 L0 -148 L10 -124 Z', 'verde'), 0, 'campanario');

  M['nr-pb-venecia'] = {
    alto: 184, v: { b: 0, bol: 0, cof: 0, q: 0, lib: 0, jue: 0, soc: 0, fal: 0 }, ...nada,
    dib(v) {
      const ciudad = 1 - v.lib;
      let s = H.noche(184, v.lib > 0.5 ? undefined : { luna: [316, 36] });
      s += H.f(ciudad, torre(112, 134, 0.78) + palacio(52, 134, 1, 'palacio'), 'ciudad') + H.f(ciudad, H.r(0, 134, 340, 50, 'agua2') + H.p('M0 142 Q20 138 40 142 T80 142 T120 142 T160 142 T200 142 T240 142 T280 142 T320 142 Q330 146 340 142', 'lia fino') + H.l(20, 166, 62, 166, 'lia fino') + H.l(96, 158, 130, 158, 'lia fino'), 'canal');
      s += H.f(ciudad, H.barco(196 + 60 * (1 - v.b), 146, 0.82), 'nave');
      s += H.f(ciudad, H.r(146, 160, 194, 24, 'piedra', 3) + gente('luca', 172, 178, 0.98, { tela: 3, pelo: 'corto', mano: [16, -40] }) + [['h1', 282, 1, 'corto'], ['h2', 304, 2, 'gorro'], ['h3', 326, 1, 'corto']].map(([n, x, t, pe], i) => gente(n, x, 178, 0.66, { tela: t, pelo: pe, piel: 1 + i % 2, mano: v.bol > 0.5 ? [-4, -76] : undefined })).join(''), 'muelle');
      s += H.f(v.bol * ciudad, [282, 304, 326].map((x, i) => H.g(x - 3, 125, 1, H.p('M-7 0 Q-10 -12 -3 -13 H3 Q10 -12 7 0 Z', 'oro') + H.l(-4, -13, 4, -13, 'lig'), 0, `bolsa${i}`)).join(''), 'bolsas');
      s += H.f(v.cof * ciudad, H.g(228, 178, 1, H.r(-26, -20, 52, 20, 'barro2', 3) + H.p('M-26 -22 Q-24 -40 0 -40 Q24 -40 26 -22 Z', 'barro') + H.p('M-22 -20 Q-10 -30 0 -24 Q10 -31 22 -20 Z', 'oro') + H.r(-4, -20, 8, 8, 'oro', 1), 0, 'cofrecito'), 'gana');
      s += H.f(v.q * ciudad, H.t(216, 40, '¿partes iguales?', 'b ho'), 'duda');
      // El libro de 1494 y el juego de pelota.
      s += H.f(v.lib, H.suelo(156, 184) + gente('fraile', 46, 178, 1.2, { tela: 3, pelo: 'corto', mano: [28, -34] }) + H.g(104, 156, 1.1, H.r(-40, -4, 80, 6, 'barro2', 2) + H.r(-34, 2, 5, 22, 'barro2') + H.r(29, 2, 5, 22, 'barro2') + H.g(0, -4, 1, H.p('M0 -2 Q-16 -12 -34 -6 V-32 Q-16 -38 0 -28 Q16 -38 34 -32 V-6 Q16 -12 0 -2 Z', 'papel') + H.l(0, -28, 0, -2, 'lin'), 0, 'pag'), 0, 'atril') + H.t(104, 100, '1494', 'b ho'), 'escribe');
      s += H.f(v.jue, H.r(174, 10, 156, 82, 'hueco', 6) + H.t(214, 28, 'rojos', 's hr') + H.t(290, 28, 'azules', 's ha') + H.t(214, 56, '50', 'B') + H.t(290, 56, '20', 'B') + H.t(252, 56, 'a 60', 's hm') + H.c(250, 168, 7, 'papel') + gente('rojo', 208, 176, 0.84, { tela: 1, pelo: 'corto', mano: [14, -44] }).replace(/hi tela1/g, 'hi rojo') + gente('azul', 296, 176, 0.84, { tela: 1, piel: 2, pelo: 'gorro', mano: [-14, -44] }), 'juego');
      s += H.f(v.soc, H.t(214, 82, '5 partes', 'ho') + H.t(290, 82, '2 partes', 'ho'), 'reparto');
      s += H.f(v.fal, H.t(214, 82, 'falta 1', 'hl') + H.t(290, 82, 'faltan 4', 'hl'), 'faltan');
      return s;
    },
  };
  // Dos montones de monedas; m: cuántas pone Marco. Las franjas marcan los grupos.
  M['nr-pb-socios'] = {
    alto: 180, v: { m: 3 },
    mandos: { m: { et: 'Monedas de Marco', min: 1, max: 24, paso: 1, cara: 'v', en: v => [216, 146 - v.m * 5 - 8], de: (x, y) => (138 - y) / 5 } },
    calc: () => ({}),
    dib(v) {
      const pila = (x, k, g, nom) => seq(k).map(i => H.r(x - 24, 146 - (i + 1) * 5, 48, 5, Math.floor(i / g) % 2 ? 'oro' : 'barro2', 2).replace('<rect', `<rect data-xk="${nom}${i}"`)).join('');
      return H.noche(180) + H.suelo(146, 180) + duena(0, 58, 172, 1.15) + duena(1, 284, 172, 1.15) + pila(124, 8, 2, 'mb') + pila(216, N(v.m), 5, 'mm') + H.t(124, 166, '8', 'b') + H.t(216, 166, N(v.m), 'b ho');
    },
    lee: v => `$8 \\text{ y } ${N(v.m)}$`,
    dice: v => `Hay ${Math.floor(v.m / 5)} ${Math.floor(v.m / 5) === 1 ? 'grupo' : 'grupos'} de 5${v.m % 5 ? ` y ${v.m % 5} ${v.m % 5 === 1 ? 'suelta' : 'sueltas'}` : ''}. Bianca tiene 4 grupos de 2.`,
  };
  // El cofre de tres: a, b, c son las partes; k: se ven los cortes; d: cada quien con lo suyo; r: lo que recibe.
  M['nr-pb-cofre3'] = {
    alto: 184, v: { a: 3, b: 4, c: 5, u: 6, k: 0, m: 0, d: 0, r: 0, ap: 0, si: 0, mal: 0 }, ...nada,
    dib(v) {
      const T = v.a + v.b + v.c, P = [v.a, v.b, v.c], w = 300 / T, ini = [0, v.a, v.a + v.b];
      const cel = P.map((p, i) => H.f(v.d, H.r(20 + ini[i] * w, 99, p * w, 44, TELA[i], 2), `lote${i}`)).join('') + seq(N(T)).map(i => ducados(20 + (i + 0.5) * w, 141, 6, `du${i}`, Math.min(18, w - 6))).join('')
        + H.f(v.k, seq(N(T) - 1).map(i => H.l(20 + (i + 1) * w, 99, 20 + (i + 1) * w, 143, 'lib fino')).join(''), 'cortes') + H.f(v.m, seq(N(T)).map(i => H.t(20 + (i + 0.5) * w, 112, N(v.u), 's')).join(''), 'cada');
      const X = P.map((p, i) => (1 - v.d) * [70, 170, 270][i] + v.d * (20 + (ini[i] + p / 2) * w));
      return H.noche(184) + H.suelo(147, 184) + cofre(cel) + P.map((p, i) => duena(i, X[i], 88, 0.86) + H.t(X[i] + 14, 40, N(p * (v.si > 0.5 ? v.ap : 1)), 'b ho', 'start') + H.f(v.r, H.t(X[i], 170, N(p * v.u), 'b'), `rec${i}`)).join('') + H.f(v.mal, [10, 20, 30].map((q, i) => H.t(X[i], 170, q, 'b hr')).join(''), 'mal');
    },
  };
  // El cofre de dos: se corre la división. p y q: las partes; T: ducados.
  const cofre2 = (nom, { T, p, q, paso, ini, et, rot = [`${p} partes`, `${q} partes`] }) => {
    M[`nr-pb-${nom}`] = {
      alto: 184, v: { x: ini },
      mandos: { x: { et, min: paso, max: T - paso, paso, cara: 'h', en: v => [20 + v.x / T * 300, 121], de: x => (x - 20) / 300 * T } },
      calc: v => ({ a: n2(v.x / p), b: n2((T - v.x) / q) }),
      dib(v) {
        const f = v.x / T * 300, A = cl(20 + f / 2, 46, 294), B = cl(20 + f + (300 - f) / 2, 66, 294), ax = Math.min(A, B - 60);
        return H.noche(184) + H.suelo(147, 184) + cofre(H.r(20, 99, f, 44, 'tela1', 2) + H.r(20 + f, 99, 300 - f, 44, 'tela3', 2) + seq(15).map(i => ducados(30 + i * 20, 141, 5, `du${i}`, 14)).join('') + H.l(20 + f, 97, 20 + f, 145, 'lib'))
          + duena(0, ax, 88, 0.86) + duena(1, B, 88, 0.86) + H.t(ax + 14, 40, rot[0], 's ho', 'start') + H.t(B + (B > 250 ? -14 : 14), 40, rot[1], 's ho', B > 250 ? 'end' : 'start') + H.t(Math.max(24, ax - 12), 170, N(v.x), 'b', 'start') + H.t(B, 170, N(T - v.x), 'b');
      },
      lee: (v, c) => `$\\tfrac{${N(v.x)}}{${p}} = ${c.a} \\quad \\tfrac{${N(T - v.x)}}{${q}} = ${c.b}$`,
      dice: (v, c) => (c.a < c.b ? 'Cada parte de Bianca vale menos que cada parte de Marco.' : c.a > c.b ? 'Ahora cada parte de Bianca vale más.' : 'Cada parte vale lo mismo.'),
    };
  };
  cofre2('cofre', { T: 63, p: 2, q: 5, paso: 3, ini: 33, et: 'Lo de Bianca' });
  cofre2('horas', { T: 64, p: 3, q: 5, paso: 4, ini: 48, et: 'Pago de Bianca', rot: ['9 horas', '15 horas'] });
  cofre2('revisa', { T: 96, p: 3, q: 5, paso: 3, ini: 30, et: 'Lo de Bianca' });
  // Nueve montones iguales: 2 de Bianca y 7 de Marco. u: lo que vale cada uno.
  M['nr-pb-montones'] = {
    alto: 184, v: { u: 2 },
    mandos: { u: { et: 'Cada montón', min: 1, max: 10, paso: 1, cara: 'v', en: v => [320, 146 - v.u * 9 - 4], de: (x, y) => (142 - y) / 9 } },
    calc: v => ({ m: 7 * v.u, t: 9 * v.u }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(146, 184) + seq(9).map(i => H.g((i < 2 ? 26 : 40) + i * 32, 146, 1, seq(N(v.u)).map(k => H.r(-12, -(k + 1) * 9, 24, 8.4, i < 2 ? 'tela1' : 'oro', 3)).join(''), 0, `mo${i}`)).join('')
        + H.l(12, 154, 72, 154, 'lia') + H.l(90, 154, 310, 154, 'lio') + H.t(42, 174, 'Bianca: ?', 'ha') + H.t(200, 174, `Marco: ${N(c.m)}`, 'b ho') + H.t(170, 26, 'a Marco le tocaron 42', 's hm');
    },
    lee: (v, c) => `$7 \\cdot ${N(v.u)} = ${c.m} \\quad 9 \\cdot ${N(v.u)} = ${c.t}$`, dice: (v, c) => `Si cada montón vale ${N(v.u)}, el cofre tenía ${N(c.t)}.`,
  };
  // Puertos: la base es el viaje en días; la altura, los sacos. El área es el trabajo de cada barco.
  const saco = (x, y, nom) => H.g(x, y, 1, H.p('M-7 0 Q-10 -9 -4 -11 L-2 -14 H2 L4 -11 Q10 -9 7 0 Z', 'papel'), 0, nom);
  const puertos = (v, da, db, T, u, kd, area) => {
    const x0 = 44, xa = x0 + da * kd, xb = xa + 34, e = xb + db * kd, h = q => q * u, bloque = (x, d, q, cls, nom) => H.g(0, 0, 1, H.r(x, 150 - h(q), d * kd, h(q), cls, 2) + (area ? seq(d - 1).map(i => H.l(x + (i + 1) * kd, 150 - h(q), x + (i + 1) * kd, 150, 'lin fino')).join('') : ''), 0, nom);
    return H.noche(184) + H.r(0, 150, 340, 34, 'agua2') + bloque(x0, da, v.a, 'azul', 'ba') + bloque(xb, db, T - v.a, 'oro', 'bb') + H.barco(x0 + da * kd / 2, 148 - h(v.a), 0.42).replace('data-xk="barco"', 'data-xk="nave1"') + H.barco(xb + db * kd / 2, 148 - h(T - v.a), 0.42).replace('data-xk="barco"', 'data-xk="nave2"')
      + H.t(x0 + da * kd / 2, 169, `${da} ${da === 1 ? 'día' : 'días'}`, 's') + H.t(xb + db * kd / 2, 169, `${db} días`, 's') + H.t(x0 - 6, 154 - h(v.a) / 2, N(v.a), 'b ha', 'end') + H.t(e + 6, 154 - h(T - v.a) / 2, N(T - v.a), 'b ho', 'start');
  };
  M['nr-pb-puertos'] = {
    alto: 184, v: { a: 15, s: 1, ar: 0, p: 0 }, ...nada,
    dib(v) { return puertos(v, 2, 3, 30, 4.4, 40, v.ar) + H.f(v.p, H.t(170, 26, '3 partes y 2 partes', 'b ho'), 'partes') + H.f(v.s, seq(5).map(i => saco(130 + i * 20, 30, `sa${i}`)).join('') + H.t(238, 28, '30', 'b', 'start'), 'sacos'); },
  };
  M['nr-pb-islas'] = {
    alto: 184, v: { a: 20 },
    mandos: { a: { et: 'Sacos al puerto cercano', min: 5, max: 41, paso: 1, cara: 'v', en: v => [20, 150 - v.a * 2.7], de: (x, y) => (150 - y) / 2.7 } },
    calc: v => ({ p: v.a, q: 4 * (45 - v.a) }),
    dib: v => puertos({ a: v.a }, 1, 4, 45, 2.7, 46, 1).replace(/<text[^>]*text-anchor:end[^>]*>[^<]*<\/text>/, '') + H.t(67, 146, N(v.a), 'b'),
    lee: (v, c) => `$${N(v.a)} \\cdot 1 = ${N(c.p)} \\quad ${45 - N(v.a)} \\cdot 4 = ${N(c.q)}$`,
    dice: (v, c) => (c.p < c.q ? 'El barco del puerto lejano trabaja más.' : c.p > c.q ? 'Ahora trabaja más el del puerto cercano.' : 'Los dos bloques tienen la misma área: igual trabajo.'),
  };
  // Un queso de 100 que se corta con el dedo.
  const QA = q => (q / 100 * 360 - 90) * Math.PI / 180;
  M['nr-pb-queso'] = {
    alto: 184, v: { x: 50 },
    mandos: { x: { et: 'La tajada de Bianca', min: 5, max: 95, paso: 5, cara: 'xy', en: v => [170 + 62 * Math.cos(QA(v.x)), 92 + 62 * Math.sin(QA(v.x))], de: (x, y) => { const g = (Math.atan2(y - 92, x - 170) * 180 / Math.PI + 450) % 360; return g / 3.6; } } },
    calc: v => ({ b: (100 - v.x) / 4 }),
    dib(v) {
      const a = QA(v.x), P = (r, t) => `${n2(170 + r * Math.cos(t))} ${n2(92 + r * Math.sin(t))}`, m = (QA(0) + a) / 2;
      return H.noche(184) + H.c(170, 96, 82, 'barro2') + H.c(170, 92, 80, 'oro') + H.p(`M170 92 L170 12 A80 80 0 ${v.x > 50 ? 1 : 0} 1 ${P(80, a)} Z`, 'tela1') + [[-30, 26, 6], [-50, -14, 5], [-14, 52, 4], [-38, 50, 4], [-58, 18, 3]].map(([x, y, r]) => H.c(170 + x, 92 + y, r, 'velo')).join('') + H.l(170, 92, 170, 12, 'lib') + H.l(170, 92, ...P(80, a).split(' ').map(Number), 'lib')
        + duena(0, 296, 120, 0.95) + duena(1, 40, 120, 0.95) + H.t(296, 144, '1 parte', 's ha') + H.t(296, 166, N(v.x), 'b') + H.t(40, 144, '4 partes', 's ho') + H.t(40, 166, N(100 - v.x), 'b') + H.f(0, H.t(170 + 40 * Math.cos(m), 92 + 40 * Math.sin(m), ''), 'nada');
    },
    lee: (v, c) => `$\\tfrac{${N(v.x)}}{1} = ${N(v.x)} \\quad \\tfrac{${N(100 - v.x)}}{4} = ${n2(c.b)}$`,
    dice: (v, c) => (v.x > c.b ? 'La parte de Bianca vale más que cada parte de Marco.' : v.x < c.b ? 'Ahora la parte de Bianca vale menos.' : 'Las cinco partes valen lo mismo.'),
  };
  // Un apartamento de dos cuartos, 10 y 14 m², y el arriendo en miles.
  M['nr-pb-arriendo'] = {
    alto: 184, v: { x: 480 },
    mandos: { x: { et: 'Lo que paga Leo', min: 80, max: 880, paso: 40, cara: 'h', en: v => [32 + v.x / 960 * 276, 150], de: x => (x - 32) / 276 * 960 } },
    calc: v => ({ a: v.x / 10, b: (960 - v.x) / 14 }),
    dib(v) {
      const cuarto = (x, c, cls, nom) => H.g(x, 20, 1, H.r(0, 0, c * 19, 38, cls) + seq(c - 1).map(i => H.l((i + 1) * 19, 0, (i + 1) * 19, 38, 'lin fino')).join('') + H.l(0, 19, c * 19, 19, 'lin fino'), 0, nom), f = v.x / 960 * 276;
      const cama = (x, y, cls, nom) => H.g(x, y, 1, H.r(-22, -9, 44, 18, 'papel', 3) + H.r(-8, -9, 30, 18, cls, 3) + H.r(-20, -6, 9, 12, 'gris', 2), 0, nom);
      return H.noche(184) + H.r(44, 14, 252, 50, 'gris', 3) + cuarto(50, 5, 'azul', 'cu1') + cuarto(157, 7, 'oro', 'cu2') + cama(98, 39, 'tela2', 'cama1') + cama(224, 39, 'tela3', 'cama2') + H.r(145, 34, 12, 14, 'papel') + H.t(98, 84, 'Leo: 10 m²', 'ha') + H.t(224, 84, 'Sara: 14 m²', 'ho')
        + H.r(32, 136, f, 28, 'azul', 3) + H.r(32 + f, 136, 276 - f, 28, 'oro', 3) + H.t(32, 124, `${mil(v.x)} mil`, 'b', 'start') + H.t(308, 124, `${mil(960 - v.x)} mil`, 'b', 'end');
    },
    lee: (v, c) => `$\\tfrac{${N(v.x)}}{10} = ${n2(c.a)} \\quad \\tfrac{${N(960 - v.x)}}{14} = ${n2(c.b)}$`,
    dice: (v, c) => (Math.abs(c.a - c.b) < 0.01 ? 'Cada metro cuesta lo mismo en los dos cuartos.' : c.a > c.b ? 'Leo paga más por cada metro.' : 'Sara paga más por cada metro.'),
  };
  M['nr-pb-v2'] = hisVueltas([
    () => seq(4).flatMap(f => seq(7 + f * 2).map(i => { const n = 7 + f * 2, a = Math.PI * (1 - i / (n - 1)), r = 46 + f * 20; return H.c(170 + r * Math.cos(a), 142 - r * Math.sin(a), 6.5, i / n < 0.5 ? 'azul' : i / n < 0.8 ? 'oro' : 'lima'); })).join('') + H.r(142, 128, 56, 22, 'barro2', 3) + H.l(170, 128, 170, 114, 'lib'),
    () => H.p('M170 118 Q118 82 132 54 Q148 32 170 56 Q192 32 208 54 Q222 82 170 118 Z', 'rojo') + H.p('M170 54 Q172 24 204 26', 'lir grueso') + H.p('M150 48 Q138 20 96 34', 'lir grueso') + H.p('M206 84 Q244 92 262 118', 'lir grueso') + H.p('M66 26 Q50 32 52 46 Q56 60 74 58 Q98 60 98 42 Q96 24 80 24 Q72 20 66 26 Z', 'luna') + H.p('M58 40 Q68 34 74 42 T92 40', 'lin fino') + H.t(76, 82, 'cerebro: 15 de 100', 's') + H.p('M262 114 Q250 122 254 138 Q262 152 274 142 Q266 132 276 122 Q272 110 262 114 Z', 'barro') + H.p('M302 114 Q314 122 310 138 Q302 152 290 142 Q298 132 288 122 Q292 110 302 114 Z', 'barro') + H.t(276, 170, 'riñones: 20 de 100', 's'),
    () => H.r(40, 22, 78, 136, 'gris2', 12) + H.r(46, 32, 66, 112, 'hueco', 5) + H.g(79, 78, 1, H.l(8, 16, 8, -20, 'lio grueso') + H.p('M8 -20 L-0 -20', 'lio') + H.p('M8 -20 Q22 -14 20 0', 'lio') + H.e(1, 18, 9, 7, 'oro'), 0, 'nota') + [[96, 'azul'], [58, 'oro'], [26, 'lima']].map(([w, c], i) => H.c(152, 46 + i * 42, 12, 'piel' + (1 + i % 2)) + H.r(174, 36 + i * 42, w * 1.4, 20, c, 4)).join(''),
    () => H.suelo(146, 180) + [0, 1, 2].map(i => H.casa(62 + i * 108, 146, 1.05).replace('data-xk="casa"', `data-xk="ca${i}"`)).join('') + [14, 30, 22].map((h, i) => H.p(`M${106 + i * 104} ${146 - h * 1.6} Q${98 + i * 104} ${158 - h * 1.6} ${98 + i * 104} ${168 - h * 1.6} A8 8 0 0 0 ${114 + i * 104} ${168 - h * 1.6} Q${114 + i * 104} ${158 - h * 1.6} ${106 + i * 104} ${146 - h * 1.6} Z`, 'agua')).join('') + H.r(20, 24, 300, 8, 'gris', 4) + [62, 170, 278].map(x => H.l(x, 32, x, 88, 'lia')).join(''),
  ]);

  xpNarra('ari-problemas-2', {
    historia: simMira('nr-pb-venecia', 'Vamos a **Venecia**, donde un cofre de monedas podía acabar con una amistad.', {}, [
      ['Hacia 1465, el joven Luca Pacioli enseña cuentas a los tres hijos de un mercader.', {}],
      ['Allí muchos viajes por mar se pagan entre varios. Cada socio pone lo que puede.', { bol: 1 }],
      ['El barco vuelve y vende todo. ¡Hubo ganancia!', { b: 1, cof: 1 }],
      ['Pero uno puso mucho, otro poco. ¿Partes iguales?', { q: 1 }],
    ], 'Repartir **igual** no siempre es repartir **justo**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-pb-socios', 'Por cada **2** monedas de Bianca, Marco pone **5**. Bianca puso **8**. Arma el montón de Marco.',
      { hasta: (c, v) => v.m === 20, sol: { m: 20 }, predice: { q: '¿Cuántas pone Marco?', ops: ['11', '20', '16'], bien: 1, porque: '8 son 4 grupos de 2, y a Marco le van 4 grupos de 5. Sumar 3 daría 11 y rompería la razón.' } }, 'Una **razón** se mantiene multiplicando los dos lados por lo mismo.')),
    ideas: [
      ['Contar las partes', ['pb-bolsa-partes', 'pb-total-desde-parte'],
        simMira('nr-pb-cofre3', 'Imagina un cofre con **72 ducados** para tres socios. A Bianca le tocan **3** partes; a Marco, **4**; a Nina, **5**.', {}, [
          ['Primero, ¿cuántas partes hay en total? Doce.', { k: 1 }, '$3 + 4 + 5 = 12$'],
          ['Los 72 ducados caben en 12 montones iguales, de 6.', { m: 1 }, '$72 \\div 12 = 6$'],
          ['Ahora cada quien toma sus montones: 3, 4 y 5.', { d: 1 }],
          ['Salen 18, 24 y 30. Juntos vuelven a ser 72.', { r: 1 }, '$18 + 24 + 30 = 72$'],
        ], 'Suma las partes, divide el total entre esa **suma** y multiplica por cada parte.'),
        simHaz('nr-pb-cofre', 'Un cofre de **63** ducados: **2** partes para Bianca y **5** para Marco. Corre la división.',
          { hasta: (c, v) => v.x === 18, sol: { x: 18 }, predice: { q: '¿Cuánto le toca a Bianca?', ops: ['31', '21', '18'], bien: 2, porque: 'Son 2 + 5 = 7 partes, y 63 ÷ 7 = 9. A Bianca le van 2 · 9 = 18.' } }, 'Está bien repartido cuando cada parte **vale lo mismo**.'),
        simHaz('nr-pb-montones', 'Ahora no sabes el total. Bianca lleva **2** partes y Marco **7**. A Marco le tocaron **42**. Haz crecer los montones.',
          { hasta: (c, v) => v.u === 6, sol: { u: 6 }, predice: { q: '¿Cuánto había en el cofre?', ops: ['54', '44', '84'], bien: 0, porque: '42 ÷ 7 = 6 vale cada parte, y son 9 partes: 9 · 6 = 54.' } }, 'De una parte conocida sacas el valor de **un montón**, y de ahí el total.')],
      ['Lo que puso cada quien', ['pb-vaca-vuelto', 'pb-horas-cosecha'],
        simMira('nr-pb-cofre3', 'Casi nadie te dice «partes». Te dicen **cuánto puso** cada uno. Ganaron 90 ducados.', { a: 1, b: 2, c: 3, u: 15, ap: 40, si: 1 }, [
          ['Bianca puso 40 ducados; Marco, 80; Nina, 120.', {}],
          ['Divide los tres entre 40. Quedan 1, 2 y 3 partes.', { si: 0 }, '$40 : 80 : 120 = 1 : 2 : 3$'],
          ['Son 6 partes. Los 90 ducados dan 15 por parte.', { k: 1, m: 1 }, '$90 \\div 6 = 15$'],
          ['Reciben 15, 30 y 45. Quien puso el triple gana el triple.', { d: 1, r: 1 }],
        ], 'Los **aportes** son las partes. Simplifícalos y reparte igual que antes.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-pb-horas', 'También sirve con el tiempo. Bianca reparó el barco **9** horas y Marco **15**. Hay **64** ducados. Reparte.',
          { hasta: (c, v) => v.x === 24, sol: { x: 24 }, predice: { q: '¿Cuánto por las 9 horas?', ops: ['32', '24', '27'], bien: 1, porque: 'El MCD de 9 y 15 es 3: quedan 3 y 5 partes. 64 ÷ 8 = 8, y 3 · 8 = 24.' } }, 'Con el **MCD** las horas se vuelven partes pequeñas.'))],
      ['Repartir al revés', ['pb-faltas-partes', 'pb-fincas-camino'],
        simMira('nr-pb-puertos', 'Dos barcos llevan **30 sacos** de sal. Un puerto está a **2 días** y el otro a **3**. El trabajo debe ser igual.', {}, [
          ['Con 15 y 15, el que va lejos trabaja más: su bloque es más grande.', { ar: 1 }],
          ['Quien va más lejos lleva menos. Es al revés que antes.', { a: 17 }],
          ['Busca un número que 2 y 3 dividan: 6. Divídelo entre cada uno.', { s: 0, p: 1 }, '$6 \\div 2 = 3 \\quad 6 \\div 3 = 2$'],
          ['Son 5 partes de 6 sacos: 18 y 12.', { a: 18 }, '$30 \\div 5 = 6$'],
          ['Los bloques ya tienen la misma área.', { p: 0 }, '$18 \\cdot 2 = 12 \\cdot 3 = 36$'],
        ], 'Reparto **inverso**: a más distancia o más faltas, menos partes.'),
        simHaz('nr-pb-islas', 'Un puerto queda a **1** día y el otro a **4**. Hay **45** sacos. Sube el bloque azul hasta que los dos trabajen igual.',
          { hasta: (c, v) => v.a === 36, sol: { a: 36 }, predice: { q: '¿Cuántos van al puerto lejano?', ops: ['36', '9', '15'], bien: 1, porque: '4 ÷ 1 = 4 partes y 4 ÷ 4 = 1 parte. 45 ÷ 5 = 9: van 36 cerca y 9 lejos.' } }, 'Cuatro veces más lejos, **cuatro veces menos** sacos.'),
        xpLazo('ari-divisibilidad-5', xpHaz('casillas', 'Tres grumetes faltaron **1**, **2** y **5** días. Quien menos faltó recibe más. Parte de **10** y arma las partes.',
          { filas: [{ tex: '$\\text{faltó 1: } 10 \\div 1$', r: '10' }, { tex: '$\\text{faltó 2: } 10 \\div 2$', r: '5' }, { tex: '$\\text{faltó 5: } 10 \\div 5$', r: '2' }], fichas: ['2', '10', '1', '5'], pista: 'Divide 10 entre los días que faltó cada uno.' },
          'Sirve cualquier **múltiplo común** de los tres; el menor da las partes más pequeñas.'))],
      ['¿Quedó bien repartido?', ['pb-reparto-revisa'],
        simMira('nr-pb-cofre3', 'Alguien reparte **60** ducados en **1**, **4** y **7** partes. Entrega 10, 20 y 30. ¿Le crees?', { a: 1, b: 4, c: 7, u: 5, k: 1, mal: 1 }, [
          ['Primera prueba: ¿suman el total? 10, 20 y 30 suman 60. Pasa.', { d: 0.01 }, '$10 + 20 + 30 = 60$'],
          ['Segunda prueba: ¿cada parte vale lo mismo?', { d: 1 }, '$\\tfrac{10}{1} = 10 \\quad \\tfrac{20}{4} = 5$'],
          ['No pasa. Una parte vale 10 y otra 5.', { d: 0.99 }],
          ['Lo justo: 5 por parte. Reciben 5, 20 y 35.', { m: 1, r: 1, d: 1, mal: 0 }, '$5 + 20 + 35 = 60$'],
        ], 'Dos pruebas: la **suma** da el total y cada parte **vale lo mismo**.'),
        simHaz('nr-pb-revisa', 'Un escribano repartió **96** ducados en **3** y **5** partes: dio 30 y 66. La suma está bien. Corrige la división.',
          { hasta: (c, v) => v.x === 36, sol: { x: 36 }, predice: { q: '¿Cuánto era lo justo para Bianca?', ops: ['32', '48', '36'], bien: 2, porque: '32 sale de dividir entre 3 y olvidar las otras 5 partes. Son 8 partes de 12: 3 · 12 = 36.' } }, 'Que sume bien **no basta**: mira también cuánto vale cada parte.')],
    ],
    aparece: simMira('nr-pb-v2', 'Repartir según lo que toca pasa a cada rato, hasta dentro de ti.', {}, [
      ['En muchos países, las sillas del congreso se reparten según los votos.', {}],
      ['Tu corazón reparte la sangre: en reposo, el cerebro recibe cerca de 15 partes de cada 100.', { s: 1 }],
      ['Muchas plataformas de música reparten el dinero según cuánto suena cada artista.', { s: 2 }],
      ['Y el recibo del agua crece con los litros que gasta cada casa.', { s: 3 }],
    ], 'Cuando alguien usa, pone o necesita más, el reparto va por **partes**.'),
    error: simHaz('nr-pb-queso', 'Error común: ver **1** y **4** partes y dividir entre 4 un queso de **100** gramos. Corta bien la tajada de Bianca.',
      { hasta: (c, v) => v.x === 20, sol: { x: 20 }, predice: { q: '¿Cuánto mide la tajada de Bianca?', ops: ['20', '25', '50'], bien: 0, porque: 'Son 1 + 4 = 5 partes, no 4. 100 ÷ 5 = 20. Con 25 no alcanzaría para las otras cuatro.' } }, 'Se divide entre la **suma** de las partes, no entre la más grande.'),
    problema: simHaz('nr-pb-arriendo', 'Leo y Sara pagan **960 000** de arriendo. Sus cuartos miden **10** y **14** metros cuadrados. Reparte según el tamaño.',
      { hasta: (c, v) => v.x === 400, sol: { x: 400 }, predice: { q: '¿Cuánto paga Leo?', ops: ['480 000', '400 000', '560 000'], bien: 1, porque: 'Son 24 metros: cada uno cuesta 40 000. Leo tiene 10, paga 400 000.' } }, 'El precio de **un metro** reparte todo lo demás.'),
    final: simMira('nr-pb-venecia', 'Luca nunca dejó de pensar en **repartos justos**. Uno de ellos le ganó.', { lib: 1 }, [
      ['En 1494 publica un gran libro de cuentas. Trae este acertijo.', {}],
      ['Dos equipos juegan a 60 puntos por 10 ducados. El juego se corta 50 a 20.', { jue: 1 }],
      ['Él reparte como entre socios: 5 partes y 2 partes.', { soc: 1 }, '$50 : 20 = 5 : 2$'],
      ['En 1654, Pascal y Fermat miran otra cosa: cuánto le falta a cada uno para ganar.', { soc: 0, fal: 1 }],
      ['A uno le falta un tanto de 10; al otro, cuatro. Esa idea abrió el camino de la probabilidad.', { fal: 0.99 }],
    ], 'La cuenta de Luca estaba bien. Lo difícil es escoger **qué** hace justo el reparto.'),
    cierre: 'Suma las partes, halla cuánto vale una y multiplica. Luego comprueba las dos cosas.',
  });

  // ============================================================================================== ari-problemas-3 · 27 dólares
  // Jobra, Bangladés, 1976: 42 personas debían entre todas 27 dólares. Los préstamos de los ejemplos, en takas, son inventados.
  const banquito = (x, y, s, nom) => H.g(x, y, s, H.l(-13, -15, -8, 0, 'lio grueso') + H.l(13, -15, 8, 0, 'lio grueso') + H.l(-13, -15, 6, -1, 'lio') + H.l(13, -15, -6, -1, 'lio') + H.e(0, -16, 17, 6, 'barro2') + H.e(0, -18, 17, 5.5, 'barro') + H.l(-12, -18, 12, -18, 'lin fino') + H.l(-8, -21, 8, -15, 'lin fino') + H.l(8, -21, -8, -15, 'lin fino'), 0, nom);
  const bambu = (x, y, s, nom) => H.g(x, y, s, [-9, -3, 3, 9].map((k, i) => H.r(k - 2.5, -58 - (i % 2) * 7, 5, 58 + (i % 2) * 7, 'verde', 2) + [-14, -30, -46].map(j => H.l(k - 3, j, k + 3, j, 'lig fino')).join('')).join('') + H.r(-13, -26, 26, 4, 'barro2', 2), 0, nom);
  const choza = (x, y, s, nom) => H.g(x, y, s, H.r(-34, -38, 68, 38, 'barro') + H.r(-9, -28, 18, 28, 'gris2') + H.r(16, -28, 11, 11, 'gris2') + H.p('M-46 -34 Q-24 -70 0 -72 Q24 -70 46 -34 Q0 -44 -46 -34 Z', 'barro2') + [-28, -10, 10, 28].map(k => H.l(k * 0.5, -66 + Math.abs(k) * 0.3, k, -39, 'lin fino')).join(''), 0, nom);
  const palma = (x, y, s) => H.g(x, y, s, H.p('M-4 0 Q2 -40 -2 -78 L4 -78 Q8 -40 5 0 Z', 'barro2') + [[-34, -72], [-26, -96], [0, -108], [28, -96], [36, -72]].map(([a, b]) => H.p(`M1 -78 Q${a * 0.5 - 4} ${b - 6} ${a} ${b} Q${a * 0.55} ${b + 14} 1 -78 Z`, 'verde')).join(''), 0, 'palma');
  const monedas = (x, y, k, nom, r = 7) => H.g(x, y, 1, seq(k).map(i => H.e(0, -i * 4, r, r * 0.42, i % 2 ? 'oro' : 'barro2')).join(''), 0, nom);

  M['nr-pb-jobra'] = {
    alto: 184, v: { m: 0, dos: 0, l: 0, q: 0, sem: 0, da: 0, ban: 0, nob: 0 }, ...nada,
    dib(v) {
      let s = H.noche(184, { luna: [36, 34] }) + H.p('M0 150 Q60 118 130 138 T270 128 T340 140 V184 H0 Z', 'monte') + H.suelo(148, 184) + palma(26, 152, 0.8);
      s += H.f(1 - v.ban, choza(96, 154, 1, 'choza'), 'casa');
      s += gente('tejedora', 158, 176, 1.05, { tela: 1, piel: 2, pelo: 'largo', mano: [14, -26] }) + banquito(186, 176, 1, 'b1') + H.f(1 - v.m, bambu(122, 174, 0.7, 'mata'), 'mimbre');
      s += H.f(v.m, gente('comerciante', 300, 176, 1.1, { tela: 3, piel: 2, pelo: 'gorro', mano: [-22, -38] }) + bambu(256, 174, 0.8, 'atado') + H.t(258, 72, 'todo me lo', 's hr') + H.t(258, 88, 'vendes a mí', 's hr'), 'trato');
      s += H.f(v.dos, H.c(202, 128, 7, 'oro') + H.c(218, 128, 7, 'oro') + H.t(210, 112, 'al día', 's hm'), 'dos');
      s += H.f(v.l, gente('yunus', 306, 176, 1.12, { tela: 2, piel: 2, pelo: 'corto', mano: [-26, -36] }) + H.g(250, 58, 1, H.r(-26, 0, 54, 72, 'papel', 3) + tinta(1, 16, 'lista', 's') + seq(6).map(i => H.l(-18, 26 + i * 7, 20 - (i * 7) % 16, 26 + i * 7, 'lin fino')).join(''), 0, 'lista'), 'maestro');
      s += H.f(v.q, letrero(178, 44, 226, '42 personas: 27 dólares', 'b'), 'deuda');
      s += H.f(cl(2 * v.sem - 1), H.t(196, 22, 'en un año, al 10 % semanal', 's hm') + H.t(196, 48, '140 dólares', 'B hr'), 'anual');
      s += H.f(cl(2 * v.da - 1), H.t(196, 40, '27 dólares, sin interés', 'b hl') + monedas(226, 150, 4, 'mano'), 'regala');
      s += H.f(v.ban, H.g(96, 154, 1, H.r(-40, -44, 80, 44, 'papel') + H.p('M-46 -44 L0 -68 L46 -44 Z', 'gris') + [-30, -12, 6, 24].map(k => H.r(k, -40, 6, 38, 'gris')).join('') + tinta(0, -47, 'banco', 's'), 0, 'edificio'), 'grameen');
      s += H.f(v.nob, H.c(196, 46, 19, 'oro') + H.c(196, 46, 14, 'barro2') + H.p('M196 36 L199 43 L206 43 L200 48 L203 55 L196 51 L189 55 L192 48 L186 43 L193 43 Z', 'oro') + H.t(222, 51, '2006', 'b ho', 'start'), 'medalla');
      return s;
    },
  };
  // Fajos de 100 takas con 4 monedas de interés encima.
  M['nr-pb-fajos'] = {
    alto: 180, v: { c: 100 },
    mandos: { c: { et: 'Takas prestados', min: 100, max: 800, paso: 100, cara: 'h', en: v => [36 + v.c / 100 * 36, 128], de: x => (x - 36) / 36 * 100 } },
    calc: v => ({ i: v.c / 25 }),
    dib(v) {
      return H.noche(180) + H.suelo(148, 180) + seq(N(v.c / 100)).map(i => H.g(38 + i * 36, 148, 1, H.r(-15, -40, 30, 40, 'verde', 3) + H.r(-15, -25, 30, 9, 'papel') + tinta(0, -17, '100', 's') + seq(4).map(k => H.e(0, -46 - k * 6, 10, 4, k % 2 ? 'barro2' : 'oro')).join(''), 0, `fajo${i}`)).join('') + H.t(170, 28, 'cada 100 pagan 4', 'ho') + H.t(170, 170, `prestados: ${N(v.c)}`, 'b');
    },
    lee: (v, c) => `$${N(v.c)} \\cdot \\tfrac{4}{100} = ${N(c.i)}$`, dice: (v, c) => `Con ${N(v.c)} prestados se pagan ${N(c.i)} de interés.`,
  };
  // Escalera: azul, lo prestado; naranja, el interés que se junta mes a mes.
  const escalera = (v, C, I, n, u) => {
    const w = 290 / (n + 1), X = i => 24 + i * w, k = Math.floor(v.t + 0.15);
    return H.noche(184) + H.suelo(156, 184) + seq(n + 1).map(i => (i > k ? '' : H.g(X(i), 0, 1, H.r(0, 106, w - 6, 50, 'azul', 2) + seq(i).map(j => H.r(0, 106 - (j + 1) * u, w - 6, u - 1.2, 'fuego', 1.5)).join('') + H.t((w - 6) / 2, 172, i ? i : 'hoy', 's hm'), 0, `mes${i}`))).join('');
  };
  M['nr-pb-prestamo'] = {
    alto: 184, v: { t: 0, c: 1, i: 0, m: 0 }, ...nada,
    dib(v) {
      const w = 290 / 6, tope = 106 - Math.floor(v.t + 0.15) * 15;
      return escalera(v, 800, 40, 5, 15) + H.f(v.c, H.t(24 + (w - 6) / 2, 136, '800', 's'), 'cap') + H.f(v.i, H.t(24 + w + (w - 6) / 2, 84, '+ 40', 's ho'), 'paso') + H.f(v.m, H.t(24 + 4 * w + (w - 6) / 2, tope - 8, '960', 'b hl'), 'monto') + H.f(1, H.t(24, 30, `interés: ${N(v.t) * 40}`, 'ho', 'start'), 'cuenta');
    },
  };
  M['nr-pb-escala'] = {
    alto: 184, v: { t: 1 },
    mandos: { t: { et: 'Meses', min: 0, max: 8, paso: 1, cara: 'h', en: v => [24 + v.t * 290 / 9 + 13, 106 - v.t * 10 - 14], de: x => (x - 37) * 9 / 290 } },
    calc: v => ({ m: 600 + 30 * v.t }),
    dib: v => escalera(v, 600, 30, 8, 10) + H.t(24, 30, 'cada mes: + 30', 'ho', 'start') + H.t(24, 50, `debes ${600 + 30 * N(v.t)}`, 'b', 'start'),
    lee: (v, c) => `$600 + 30 \\cdot ${N(v.t)} = ${N(c.m)}$`, dice: (v, c) => N(v.t) === 0 ? 'Hoy debes 600: todavía no hay interés.' : `En el mes ${N(v.t)} debes ${N(c.m)}: 600 prestados y ${30 * N(v.t)} de interés.`,
  };
  // Rejilla del interés: cada columna, un mes; cada fila, un punto de la tasa. cel: lo que vale una casilla.
  const rejilla = (t, r, cel, num) => seq(Math.ceil(t - 0.01)).map(i => H.g(56 + i * 33, 0, 1, seq(Math.ceil(r - 0.01)).map(j => H.r(0, 148 - (j + 1) * 15, 31, 13.6, j % 2 ? 'oro' : 'fuego', 2) + (num ? tinta(15.5, 148 - (j + 1) * 15 + 11, cel, 's') : '')).join('') + H.t(15.5, 164, i + 1, 's hm'), 0, `mes${i}`)).join('');
  M['nr-pb-formula'] = {
    alto: 184, v: { t: 0, r: 4, a: 0, n: 0, g: 0 }, ...nada,
    dib(v) {
      const ficha = (x, tit, val, cls, on, nom) => H.f(on, H.r(x - 51, 14, 102, 42, 'hueco', 6) + H.t(x, 29, tit, `s ${cls}`) + H.t(x, 49, val, 'b'), nom);
      return H.noche(184) + H.suelo(148, 184) + ficha(58, 'capital', '2 000', 'ha', 1, 'fc') + ficha(170, 'tasa', '4 % al mes', 'ho', v.a, 'fr') + ficha(282, 'tiempo', '5 meses', 'hl', v.n, 'ft') + rejilla(v.t, v.r, 20, 1) + H.t(170, 180, 'meses', 's hm') + H.f(v.g, H.t(290, 124, '400', 'B ho'), 'total');
    },
  };
  M['nr-pb-meses'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Meses', min: 1, max: 8, paso: 1, cara: 'h', en: v => [56 + v.t * 33, 104], de: x => (x - 56) / 33 } },
    calc: v => ({ i: 60 * v.t }),
    dib: (v, K, c) => H.noche(184) + H.suelo(148, 184) + rejilla(v.t, 2, 30, 1) + H.t(48, 140, '2 %', 's ho', 'end') + H.t(170, 180, 'meses', 's hm') + H.g(70, 92, 1, H.r(-26, -44, 52, 44, 'verde', 4) + H.r(-26, -28, 52, 11, 'papel') + tinta(0, -19, '3 000', 's'), 0, 'fajo') + H.t(150, 72, 'interés', 'hm', 'start') + H.t(216, 72, N(c.i), 'B ho', 'start'),
    lee: (v, c) => `$3\\,000 \\cdot 0.02 \\cdot ${N(v.t)} = ${N(c.i)}$`, dice: v => `Cada mes agrega 60. Van ${N(v.t)} ${N(v.t) === 1 ? 'mes' : 'meses'}.`,
  };
  M['nr-pb-tasa'] = {
    alto: 184, v: { r: 1 },
    mandos: { r: { et: 'Tasa mensual', min: 1, max: 8, paso: 1, cara: 'v', en: v => [272, 148 - v.r * 15 + 4], de: (x, y) => (152 - y) / 15 } },
    calc: v => ({ i: 120 * v.r }),
    dib: (v, K, c) => H.noche(184) + H.suelo(148, 184) + rejilla(6, v.r, 20, 1) + H.t(48, 146 - v.r * 7.5, `${N(v.r)} %`, 'b ho', 'end') + H.t(170, 180, 'meses', 's hm') + H.t(324, 24, 'cobraron 480', 's hr', 'end') + H.t(16, 24, `interés ${N(c.i)}`, 'b', 'start'),
    lee: (v, c) => `$2\\,000 \\cdot ${n2(v.r / 100)} \\cdot 6 = ${N(c.i)}$`, dice: (v, c) => (c.i < 480 ? 'Todavía no llega a los 480 que cobraron.' : c.i > 480 ? 'Pasa de 480: la tasa es menor.' : 'Con esa tasa el interés da justo 480.'),
  };
  M['nr-pb-falta'] = {
    alto: 184, v: { t: 0, r: 5, a: 1, b: 0, x: 0, y: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.suelo(148, 184) + rejilla(v.t, v.r, 10, 1) + H.t(170, 180, 'meses', 's hm') + H.f(v.a, H.t(16, 26, 'recibió 1 000 · devolvió 1 150', 's', 'start'), 'uno') + H.f(v.b, H.t(16, 26, 'recibió 1 000 · devolvió 1 200 a los 5 meses', 's', 'start'), 'dos') + H.f(v.x, H.t(324, 50, '3 meses', 'b hl', 'end'), 'x') + H.f(v.y, H.t(324, 50, '4 % al mes', 'b hl', 'end'), 'y');
    },
  };
  // El año, en doce tajadas.
  const reloj12 = (cx, cy, r, t, por) => seq(12).map(i => { const a = i * Math.PI / 6 - Math.PI / 2, b = a + Math.PI / 6 - 0.04, P = (q, z) => `${n2(cx + q * Math.cos(z))} ${n2(cy + q * Math.sin(z))}`; return H.p(`M${P(r * 0.42, a)} L${P(r, a)} A${r} ${r} 0 0 1 ${P(r, b)} L${P(r * 0.42, b)} A${n2(r * 0.42)} ${n2(r * 0.42)} 0 0 0 ${P(r * 0.42, a)} Z`, i < t - 0.01 ? 'fuego' : 'gris2') + (por ? H.t(cx + r * 0.72 * Math.cos(a + 0.26), cy + r * 0.72 * Math.sin(a + 0.26) + 4, por, 's') : ''); }).join('');
  M['nr-pb-ano'] = {
    alto: 184, v: { t: 12, p: 0, n: 0, r: 0, i: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + reloj12(96, 92, 78, v.t, v.p > 0.5 ? '2 %' : '') + H.t(96, 97, v.t > 11.5 ? '24 %' : `${N(v.t)} meses`, v.t > 11.5 ? 'b ho' : 's ho') + H.t(196, 40, '10 000 takas', 'ha', 'start') + H.t(196, 62, '24 % al año', 'ho', 'start') + H.f(v.p, H.t(196, 90, '2 % al mes', 'b ho', 'start'), 'mes') + H.f(v.r, H.t(196, 118, '5 meses: 10 %', 'b', 'start'), 'cinco') + H.f(v.i, H.t(196, 152, 'interés 1 000', 'b hl', 'start'), 'int');
    },
  };
  const RA = t => t * Math.PI / 6 - Math.PI / 2;
  M['nr-pb-giro'] = {
    alto: 184, v: { t: 1 },
    mandos: { t: { et: 'Meses que pasan', min: 1, max: 11, paso: 1, cara: 'xy', en: v => [96 + 78 * Math.cos(RA(v.t)), 92 + 78 * Math.sin(RA(v.t))], de: (x, y) => ((Math.atan2(y - 92, x - 96) * 180 / Math.PI + 450) % 360) / 30 } },
    calc: v => ({ p: 3 * v.t }),
    dib: v => H.noche(184) + reloj12(96, 92, 78, v.t, '') + H.t(96, 97, `${N(v.t)} ${N(v.t) === 1 ? 'mes' : 'meses'}`, 's ho') + H.t(200, 56, '36 % al año', 'ho', 'start') + H.t(200, 92, 'llevas', 'hm', 'start') + H.t(200, 120, `${3 * N(v.t)} %`, 'B', 'start') + H.t(200, 146, 'meta: 15 %', 'hl', 'start'),
    lee: (v, c) => `$\\tfrac{36}{12} \\cdot ${N(v.t)} = ${N(c.p)}\\,\\%$`, dice: (v, c) => `${N(v.t)} de 12 tajadas del año: ${N(c.p)} %.`,
  };
  // Simple (azul) y compuesto (azul y naranja), semana a semana, desde 100 takas al 10 %.
  const CO = t => 100 * 1.1 ** t, SY = q => 156 - q * 0.46;
  const semanas = (t, comp) => seq(11).map(i => (i > t + 0.15 ? '' : H.g(18 + i * 28, 0, 1, H.r(0, SY(100 + 10 * i), 22, (100 + 10 * i) * 0.46, 'azul', 2) + (comp > 0.01 && i > 1 ? H.r(0, SY(100 + 10 * i + (CO(i) - 100 - 10 * i) * comp), 22, (CO(i) - 100 - 10 * i) * comp * 0.46, 'fuego', 2) : '') + H.t(11, 172, i || 'hoy', 's hm'), 0, `sem${i}`))).join('');
  M['nr-pb-bola'] = {
    alto: 184, v: { t: 0, k: 0, a: 0, b: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.suelo(156, 184) + semanas(v.t, v.k) + H.f(v.a, H.t(18, 34, `simple: ${100 + 10 * N(v.t)}`, 'b ha', 'start'), 'si') + H.f(v.b, H.t(18, 58, `compuesto: ${N(CO(N(v.t)))}`, 'b ho', 'start'), 'co');
    },
  };
  M['nr-pb-doble'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Semanas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [29 + v.t * 28, SY(CO(v.t)) - 14], de: x => (x - 29) / 28 } },
    calc: v => ({ m: CO(v.t) }),
    dib: (v, K, c) => H.noche(184) + H.suelo(156, 184) + semanas(v.t, 1) + H.l(14, SY(200), 326, SY(200), 'lil pun') + H.t(18, SY(200) - 6, 'el doble: 200', 's hl', 'start') + H.t(18, 34, `debes ${N(c.m)}`, 'b ho', 'start'),
    lee: (v, c) => `$100 \\cdot 1.1^{${N(v.t)}} = ${n2(c.m)}$`, dice: v => N(v.t) < 2 ? `Todavía va igual que con interés simple: ${100 + 10 * N(v.t)}.` : `Con interés simple irían ${100 + 10 * N(v.t)}. Lo naranja es interés del interés.`,
  };
  // El interés de un año, 288, repartido en doce cajas de 24.
  M['nr-pb-cajas'] = {
    alto: 184, v: { t: 12 },
    mandos: { t: { et: 'Meses que cobras', min: 1, max: 12, paso: 1, cara: 'h', en: v => [20 + v.t * 25, 110], de: x => (x - 20) / 25 } },
    calc: v => ({ i: 24 * v.t }),
    dib: (v, K, c) => H.noche(184) + H.suelo(146, 184) + H.r(16, 74, 308, 72, 'barro2', 4) + seq(12).map(i => H.g(20 + i * 25, 78, 1, H.r(1, 0, 23, 64, i < v.t ? 'fuego' : 'hueco', 2) + (i < v.t ? tinta(12.5, 20, '24', 's') : '') + H.t(12.5, 84, i + 1, 's hm'), 0, `caja${i}`)).join('') + H.t(20, 34, '1 200 al 24 % anual: 288 en el año', 's', 'start') + H.t(20, 60, `cobras ${N(c.i)}`, 'b ho', 'start'),
    lee: (v, c) => `$24 \\cdot ${N(v.t)} = ${N(c.i)}$`, dice: v => `${N(v.t)} de las 12 cajas del año.`,
  };
  // Dos ofertas para la misma bicicleta.
  const bici = (x, y, s) => H.g(x, y, s, H.p('M-22 -14 L-6 -34 L18 -34 L4 -14 Z M-6 -34 L4 -14 M18 -34 L24 -14 M16 -40 L20 -34 M16 -40 H26 M-6 -34 L-9 -41 M-14 -42 H-4', 'lia') + H.c(-22, -14, 13, 'velo') + H.c(24, -14, 13, 'velo') + H.p('M-35 -14 A13 13 0 1 0 -9 -14 A13 13 0 1 0 -35 -14 M11 -14 A13 13 0 1 0 37 -14 A13 13 0 1 0 11 -14', 'lib'), 0, 'bici');
  M['nr-pb-ofertas'] = {
    alto: 184, v: { r: 4 },
    mandos: { r: { et: 'Tasa mensual de la tienda', min: 0.5, max: 5, paso: 0.5, cara: 'v', en: v => [176, 150 - v.r * 22], de: (x, y) => (150 - y) / 22 } },
    calc: v => ({ i: 150 * v.r }),
    dib: (v, K, c) => H.noche(184) + H.suelo(150, 184) + bici(56, 150, 1.15) + H.t(56, 88, '1 500 000', 's') + H.r(130, 150 - v.r * 22, 56, v.r * 22, 'fuego', 3) + H.r(236, 95, 56, 55, 'azul', 3) + H.l(120, 95, 300, 95, 'lil pun') + H.t(158, 170, `tienda: ${v.r} %`, 's ho') + H.t(264, 170, 'banco: 30 % anual', 's ha') + tinta(158, 143, `${N(c.i)} mil`, 's') + tinta(264, 143, '375 mil', 's'),
    lee: v => `$${n2(v.r)}\\,\\% \\cdot 12 = ${n2(v.r * 12)}\\,\\% \\text{ al año}$`, dice: (v, c) => (c.i > 375 ? 'A esa tasa la tienda sale más cara.' : c.i < 375 ? 'A esa tasa la tienda sale más barata.' : 'Las dos cobran lo mismo en 10 meses.'),
  };
  M['nr-pb-v3'] = hisVueltas([
    () => H.suelo(150, 180) + H.p('M40 150 V60 Q40 34 62 34 Q84 34 84 60 V150 Z', 'gris2') + seq(9).map(i => H.l(48, 66 + i * 8, 76 - (i * 5) % 11, 66 + i * 8, 'li fino')).join('') + H.g(170, 150, 1, H.p('M-26 0 Q-32 -34 -12 -42 H12 Q32 -34 26 0 Z', 'barro') + H.p('M-14 -42 Q0 -56 14 -42 Z', 'oro') + H.t(0, -64, 'cebada: 33 %', 's ho'), 0, 'cebada') + H.g(272, 150, 1, seq(4).map(i => H.r(-22 + (i % 2) * 5, -10 - i * 10, 40, 9, i % 2 ? 'papel' : 'gris', 2)).join('') + H.t(0, -64, 'plata: 20 %', 's'), 0, 'plata'),
    () => H.suelo(150, 180) + gente('obrero', 74, 168, 1.3, { tela: 2, piel: 2, pelo: 'corto', mano: [20, -34] }) + H.p('M53 80 Q54 60 74 60 Q94 60 95 80 Z', 'oro') + H.r(48, 79, 52, 5, 'oro', 2) + H.g(214, 150, 1, H.r(-52, -86, 104, 86, 'papel', 4) + tinta(0, -66, 'cesantías', 's b') + H.l(-40, -56, 40, -56, 'lin') + tinta(0, -36, '12 % al año', 'b') + tinta(0, -14, 'interés simple', 's'), 0, 'hojaces'),
    () => H.suelo(150, 180) + H.g(170, 150, 1, H.r(-62, -122, 124, 122, 'papel', 3) + H.p('M-44 -104 L-56 -84 H-46 L-52 -66 L-32 -90 H-42 L-34 -104 Z', 'oro') + tinta(14, -88, 'factura de luz', 's') + seq(3).map(i => H.l(-44, -58 + i * 11, 44 - i * 8, -58 + i * 11, 'lin')).join('') + H.r(-46, -20, 92, 15, 'rojo', 2) + H.t(0, -8, 'vencida', 's'), -3, 'factura'),
    () => H.suelo(150, 180) + H.g(98, 92, 1, H.r(-56, -34, 112, 68, 'azul', 8) + H.r(-56, -20, 112, 13, 'gris2') + H.r(-44, 6, 20, 14, 'oro', 3) + H.l(-12, 16, 40, 16, 'li'), -8, 'tarjeta') + seq(7).map(i => H.r(186 + i * 19, 150 - 14 * 1.35 ** i, 15, 14 * 1.35 ** i, 'fuego', 2)).join(''),
  ]);

  xpNarra('ari-problemas-3', {
    historia: simMira('nr-pb-jobra', 'En una aldea, un préstamo **de menos de un dólar** tenía atrapada a una familia.', {}, [
      ['Jobra, Bangladés, 1976. Una mujer hace banquitos de bambú, muy bien hechos.', {}],
      ['No tiene para el bambú. Un comerciante le presta, pero debe venderle todo al precio que él diga.', { m: 1 }],
      ['Al final del día le quedan dos centavos de dólar.', { dos: 1 }],
      ['El profesor Muhammad Yunus recorre la aldea. Con una estudiante, hace una lista de quienes deben.', { m: 0, dos: 0, l: 1 }],
      ['Son 42 personas. Entre todas deben 27 dólares.', { q: 1 }],
    ], '¿Cuánto **cuesta** de verdad un dinero prestado?'),
    recuerda: xpLazo('alg-13', simHaz('nr-pb-fajos', 'Un préstamo cobra **4 %**: 4 takas por cada 100. Corre los fajos hasta que el interés sea **20**.',
      { hasta: (c, v) => v.c === 500, sol: { c: 500 }, predice: { q: '¿Cuánto fue el préstamo?', ops: ['80', '500', '400'], bien: 1, porque: 'Cada fajo de 100 paga 4. Para juntar 20 hacen falta 5 fajos: 500.' } }, 'El 4 % es **4 de cada 100**, aunque haya muchos cientos.')),
    ideas: [
      ['La escalera del interés', ['pb-escalera-interes', 'pb-cdt-anos'],
        simMira('nr-pb-prestamo', 'Te prestan **800 takas** al **5 % mensual**. Mira cómo crece la deuda.', {}, [
          ['Lo prestado se llama capital. Aquí son 800.', {}],
          ['La tasa dice cuánto se paga cada mes: 5 % de 800 son 40.', { t: 1, i: 1 }, '$800 \\cdot 0.05 = 40$'],
          ['Cada mes sube el mismo escalón. Eso es interés simple.', { t: 3, i: 0 }],
          ['En 4 meses van 160 de interés.', { t: 4 }, '$40 \\cdot 4 = 160$'],
          ['Devuelves todo junto: el monto.', { m: 1 }, '$800 + 160 = 960$'],
        ], '**Interés simple**: el mismo escalón cada período. Monto = capital + interés.'),
        simHaz('nr-pb-escala', 'Otra persona recibe **600** takas al **5 %** mensual. Avanza los meses hasta que deba **780**.',
          { hasta: (c, v) => v.t === 6, sol: { t: 6 }, predice: { q: '¿En qué mes debe 780?', ops: ['26', '6', '4'], bien: 1, porque: 'De 780 solo 180 son interés. A 30 por mes: 180 ÷ 30 = 6.' } }, 'Primero quita el **capital**: el resto es interés.')],
      ['Capital, tasa y tiempo', ['pb-formula-interes'],
        simMira('nr-pb-formula', 'La escalera cabe en **una sola cuenta**. Se arma con tres datos.', {}, [
          ['Capital: 2 000 takas.', {}],
          ['Tasa: 4 % mensual. Un mes cuesta 80.', { a: 1, t: 1 }, '$2\\,000 \\cdot 0.04 = 80$'],
          ['Tiempo: 5 meses. El mismo mes, cinco veces.', { n: 1, t: 5 }],
          ['Multiplicas los tres. La tasa va en decimal: 0.04, no 4.', { g: 1 }, '$I = 2\\,000 \\cdot 0.04 \\cdot 5 = 400$'],
        ], '$I = C \\cdot r \\cdot t$, con la tasa en **decimal**.'),
        xpLazo('ari-decimales-3', simHaz('nr-pb-meses', '**3 000** takas al **2 %** mensual. Estira el préstamo hasta los **7 meses**.',
          { hasta: (c, v) => v.t === 7, sol: { t: 7 }, predice: { q: '¿Cuánto interés se paga?', ops: ['420', '42 000', '60'], bien: 0, porque: '3 000 · 0.02 = 60 cada mes, y 60 · 7 = 420. Con 2 en vez de 0.02 daría 42 000.' } }, 'Si el interés sale enorme, revisa la **coma** de la tasa.'))],
      ['Meses con meses', ['pb-ano-en-meses'],
        simMira('nr-pb-ano', 'A veces la tasa viene **por año** y el préstamo dura **meses**. ¿Y entonces?', {}, [
          ['Un banco cobra 24 % por un año entero.', {}],
          ['El año tiene 12 meses: a cada uno le toca 2 %.', { p: 1 }, '$24 \\div 12 = 2$'],
          ['El préstamo dura 5 meses: solo 5 tajadas, 10 %.', { t: 5, r: 1 }, '$2 \\cdot 5 = 10$'],
          ['El 10 % de 10 000 es 1 000.', { i: 1 }, '$10\\,000 \\cdot 0.02 \\cdot 5 = 1\\,000$'],
        ], 'Tasa y tiempo en la **misma unidad**: la anual, entre 12, queda mensual.'),
        xpLazo('ari-medidas-3', simHaz('nr-pb-giro', 'Una tasa es del **36 % anual**. Gira el año hasta que lo cobrado sea **15 %**.',
          { hasta: (c, v) => v.t === 5, sol: { t: 5 }, predice: { q: '¿Cuántos meses pasan?', ops: ['15', '2', '5'], bien: 2, porque: '36 ÷ 12 = 3 % por mes, y 15 ÷ 3 = 5 meses.' } }, 'Parte el año en **meses** antes de contar.'))],
      ['El dato que esconden', ['pb-cuantos-meses', 'pb-cual-tasa'],
        simMira('nr-pb-falta', 'Muchos préstamos te dicen lo que pagas, pero **callan** el tiempo o la tasa.', {}, [
          ['Alguien recibe 1 000 al 5 % mensual y devuelve 1 150.', {}],
          ['El interés fue 150 y cada mes cuesta 50: tres meses.', { t: 3, x: 1 }, '$150 \\div 50 = 3$'],
          ['Otra persona recibe 1 000 y devuelve 1 200, a los 5 meses.', { t: 0, x: 0, a: 0, b: 1 }],
          ['Son 200 en 5 meses: 40 cada mes.', { t: 5, r: 4 }, '$200 \\div 5 = 40$'],
          ['Y 40 de 1 000 es 4 %.', { y: 1 }, '$40 \\div 1\\,000 = 0.04$'],
        ], 'Divide el interés entre lo que cuesta **un mes**, o entre los **meses**.'),
        simHaz('nr-pb-tasa', 'A un señor le prestaron **2 000** takas. En **6** meses le cobraron **480** de interés. Sube la tasa hasta descubrirla.',
          { hasta: (c, v) => v.r === 4, sol: { r: 4 }, predice: { q: '¿Cuál era la tasa mensual?', ops: ['24 %', '8 %', '4 %'], bien: 2, porque: '480 ÷ 6 = 80 por mes, y 80 de 2 000 es 4 %. El 24 % es de los seis meses juntos.' } }, 'Una tasa sin su **período** no dice nada.')],
      ['Interés sobre el interés', ['pb-simple-compuesto'],
        simMira('nr-pb-bola', 'Algunos prestamistas de aldea cobraban **10 % por semana**. Mira 100 takas.', {}, [
          ['Con interés simple, cada semana suma 10.', { t: 2, a: 1 }],
          ['Si no pagas, el interés puede sumarse a la deuda. Ahora el 10 % es de 110.', { k: 1, b: 1 }, '$110 \\cdot 0.10 = 11$'],
          ['Son 121, no 120. Parece poquito.', { t: 2.01 }],
          ['A las 10 semanas: 200 contra 259.', { t: 10 }],
        ], '**Compuesto**: el interés también cobra interés. La escalera se vuelve curva.'),
        xpLazo('alg-13d', simHaz('nr-pb-doble', '**100** takas al **10 %** semanal, compuesto. Avanza hasta la **primera** semana en que la deuda pase del doble.',
          { hasta: (c, v) => v.t === 8, sol: { t: 8 }, predice: { q: '¿Cuántas semanas?', ops: ['10', '8', '5'], bien: 1, porque: 'Con simple serían 10. Aquí cada semana multiplica por 1.1, y a la octava van 214.' } }, 'Cada semana **multiplica** en vez de sumar.'))],
    ],
    aparece: simMira('nr-pb-v3', 'El interés es más viejo que las monedas, y sigue en tu casa.', {}, [
      ['Hace unos 3 800 años, leyes de Mesopotamia ya le ponían tope: 33 % en cebada, 20 % en plata.', {}],
      ['En Colombia, las cesantías de un trabajador ganan 12 % al año, con interés simple.', { s: 1 }],
      ['Una factura vencida cobra interés de mora por cada día de retraso.', { s: 2 }],
      ['Y una tarjeta de crédito sin pagar puede crecer como la curva naranja.', { s: 3 }],
    ], 'Antes de firmar, busca tres datos: capital, **tasa** y tiempo.'),
    error: simHaz('nr-pb-cajas', 'Error común: **1 200** al **24 % anual** por **3 meses** no es 24 % tres veces. Deja solo lo que toca cobrar.',
      { hasta: (c, v) => v.t === 3, sol: { t: 3 }, predice: { q: '¿Cuánto interés es?', ops: ['864', '72', '288'], bien: 1, porque: 'El año entero son 288, o sea 24 por mes. Tres meses: 72. Con 864 cobrarías 3 años.' } }, 'La tasa es **anual** y el tiempo son meses: primero, a la misma unidad.'),
    problema: simHaz('nr-pb-ofertas', 'Una bicicleta a **10 meses**: el banco cobra **30 % anual** y la tienda, una tasa **mensual**. Baja la de la tienda hasta empatar.',
      { hasta: (c, v) => v.r === 2.5, sol: { r: 2.5 }, predice: { q: '¿Qué tasa mensual empata?', ops: ['3 %', '2.5 %', '1.5 %'], bien: 1, porque: '30 ÷ 12 = 2.5. Un 3 % mensual suena a poco y son 36 % al año.' } }, 'Para comparar dos créditos, pasa las tasas al **mismo período**.'),
    final: simMira('nr-pb-jobra', 'Vuelve a **Jobra**, con la lista de 27 dólares en la mano.', { l: 1 }, [
      ['Al 10 % por semana, 27 dólares cobran 2.70 cada semana. En un año, unos 140.', { sem: 1 }, '$27 \\cdot 0.10 \\cdot 52 = 140.4$'],
      ['Yunus los presta de su bolsillo a las 42 personas. Sin interés.', { sem: 0, da: 1 }],
      ['Años después funda un banco para gente sin garantías, con interés simple.', { da: 0, ban: 1 }],
      ['En 2006, el banco y él reciben el Nobel de la Paz.', { nob: 1 }],
    ], 'La deuda era pequeña. Lo que atrapaba eran las **condiciones**: la tasa y el precio que ponía otro.'),
    cierre: 'Interés simple: capital por tasa por tiempo, con tasa y tiempo en la misma unidad.',
  });

  // ============================================================================================== ari-problemas-4 · la cuenta que revisó Katherine Johnson
  // Friendship 7, 20 de febrero de 1962: 3 vueltas de 88.5 minutos, 4 h 55 min de vuelo, 2 h 17 min de conteo detenido.
  const capsula = (x, y, s, rot, nom) => H.g(x, y, s, H.p('M-13 10 L-6 -8 H6 L13 10 Z', 'gris2') + H.r(-5, -18, 10, 10, 'negro', 1) + H.p('M-14 10 Q0 17 14 10 Z', 'barro2') + H.r(-3.5, -3, 7, 6, 'faro', 1) + H.l(-10, 4, 10, 4, 'lin fino'), rot, nom);
  const cohete = (x, y, s, fuego) => H.g(x, y, s, (fuego > 0.02 ? H.p(`M-9 0 Q0 ${n2(20 + 34 * fuego)} 9 0 Z`, 'fuego') + H.p(`M-5 0 Q0 ${n2(12 + 18 * fuego)} 5 0 Z`, 'oro') : '') + H.r(-10, -92, 20, 92, 'gris') + H.r(-10, -92, 6, 92, 'papel') + H.r(-10, -46, 20, 4, 'gris2') + H.p('M-10 -14 L-17 0 H-10 Z M10 -14 L17 0 H10 Z', 'gris2') + H.p('M-10 -92 L-5 -108 H5 L10 -92 Z', 'negro') + H.r(-3, -118, 6, 10, 'negro') + H.l(0, -118, 0, -138, 'lir') + H.l(-4, -134, 4, -122, 'lir fino') + H.l(4, -134, -4, -122, 'lir fino'), 0, 'cohete');
  const calcula = (x, y, s) => H.g(x, y, s, H.p('M-22 0 L-18 -16 H18 L22 0 Z', 'gris2') + H.r(-18, -23, 36, 8, 'gris', 2) + seq(12).map(i => H.c(-13 + (i % 6) * 5.2, -11 + Math.floor(i / 6) * 6, 1.7, i % 5 ? 'papel' : 'oro')).join('') + H.l(22, -8, 29, -14, 'li'), 0, 'calculadora');

  M['nr-pb-langley'] = {
    alto: 184, v: { pc: 1, kj: 0, q: 0, ok: 0, sube: 0, mar: 0, m: 0 }, ...nada,
    dib(v) {
      const tierra = 1 - v.mar, y = 156 - 104 * v.sube;
      let s = H.noche(184, { luna: [186, 32] }) + H.f(tierra, H.suelo(152, 184), 'piso');
      s += H.f(tierra, H.g(300, 156, 1, H.r(-4, -118, 8, 118, 'rojo2') + seq(7).map(i => H.l(-4, -8 - i * 16, 4, -20 - i * 16, 'lin fino')).join('') + H.r(-26, -92, 24, 4, 'rojo2') + H.r(-52, 0, 62, 6, 'gris2'), 0, 'torre'), 'rampa');
      s += H.f(tierra, cohete(266, y, 1 - 0.7 * v.sube, v.sube > 0 ? Math.min(1, v.sube * 5) : 0), 'atlas');
      s += H.f(v.pc, [0, 1, 2].map(i => H.g(24 + i * 38, 156, 1, H.r(-17, -86, 34, 86, 'gris2', 3) + H.c(-7, -70, 6, 'negro') + H.c(8, -70, 6, 'negro') + H.c(-7, -70, 2, 'gris') + H.c(8, -70, 2, 'gris') + seq(9).map(k => H.r(-12 + (k % 3) * 9, -52 + Math.floor(k / 3) * 9, 6, 5, (k + i) % 3 ? 'verde' : 'fuego', 1)).join(''), 0, `armario${i}`)).join(''), 'maquina');
      s += H.f(v.kj, gente('katherine', 56, 178, 1.25, { tela: 2, piel: 2, pelo: 'largo', mano: [30, -34] }) + H.g(122, 178, 1, H.r(-46, -36, 104, 6, 'barro2', 2) + H.r(-40, -30, 6, 30, 'barro2') + H.r(46, -30, 6, 30, 'barro2') + calcula(-12, -36, 0.95) + seq(5).map(i => H.r(20 + (i % 2) * 2, -40 - i * 3, 32, 3, i % 2 ? 'gris' : 'papel')).join(''), 0, 'escritorio'), 'mesa');
      s += H.f(v.q, H.t(100, 40, '¿por dónde', 'b ho') + H.t(100, 62, 'empezar?', 'b ho'), 'duda');
      s += H.f(v.ok, H.r(72, 30, 94, 40, 'papel', 4) + H.p('M82 51 L90 60 L104 40', 'liv grueso') + tinta(134, 56, 'igual', 's b'), 'igual');
      s += H.f(v.mar, H.r(0, 120, 340, 64, 'agua2') + H.p('M0 130 Q20 125 40 130 T80 130 T120 130 T160 130 T200 130 T240 130 T280 130 Q310 125 340 130', 'lia fino') + H.g(108, 128, 1.2, H.p('M-34 -72 Q0 -112 34 -72 Q17 -80 0 -72 Q-17 -80 -34 -72 Z', 'fuego') + H.l(-34, -72, 0, -20) + H.l(34, -72, 0, -20) + H.l(0, -72, 0, -20), 0, 'paracaidas') + capsula(108, 126, 1.2, 0, 'cap') + H.g(276, 138, 1, H.p('M-46 -14 H46 L36 8 H-36 Z', 'gris2') + H.r(-20, -26, 40, 12, 'gris', 2) + H.r(-8, -38, 20, 12, 'papel', 2) + H.r(-18, -34, 7, 8, 'gris2', 1) + H.l(8, -38, 8, -54, 'li') + H.l(2, -48, 14, -48, 'li fino') + seq(4).map(i => H.c(-22 + i * 15, -5, 2, 'faro')).join(''), 0, 'rescate'), 'oceano');
      s += H.f(v.m, H.l(108, 156, 276, 156, 'lio') + H.l(108, 150, 108, 162, 'lio') + H.l(276, 150, 276, 162, 'lio') + H.t(192, 176, '64 km antes', 'b ho'), 'cuanto');
      return s;
    },
  };
  // Hojas sueltas y carpetas de cinco: la pila de la derecha se cuenta con el dedo.
  M['nr-pb-hojas'] = {
    alto: 180, v: { n: 4 },
    mandos: { n: { et: 'Hojas en total', min: 0, max: 30, paso: 1, cara: 'v', en: v => [308, 150 - v.n * 4 - 2], de: (x, y) => (148 - y) / 4 } },
    calc: () => ({}),
    dib(v) {
      return H.noche(180) + H.suelo(150, 180) + seq(7).map(i => H.g(34 + (i % 2) * 4, 146 - i * 9, 1, H.r(-20, -4, 40, 6, 'papel', 1), 0, `ho${i}`)).join('') + seq(3).map(i => H.g(102 + i * 48, 150, 1, H.r(-19, -52, 38, 52, 'azul', 3) + H.r(-15, -46, 32, 46, 'papel', 1) + H.r(-19, -40, 38, 40, 'azul', 3) + H.t(0, -16, '5', 'b'), 0, `carpeta${i}`)).join('')
        + H.t(36, 170, '7 sueltas', 's') + H.t(150, 170, '3 carpetas de 5', 's') + seq(N(v.n)).map(i => H.r(250, 150 - (i + 1) * 4, 40, 3.2, i % 5 === 4 ? 'gris' : 'papel').replace('<rect', `<rect data-xk="p${i}"`)).join('') + H.t(270, 170, N(v.n), 'b ho');
    },
    lee: v => `$\\text{tu pila: } ${N(v.n)}$`, dice: v => `Vas contando ${N(v.n)} ${N(v.n) === 1 ? 'hoja' : 'hojas'}.`,
  };
  // La hoja de datos del vuelo: lo que sirve se prende y lo que sobra se apaga.
  const DATOS = ['Despega a las 9:47', 'Da 3 vueltas', 'Cada vuelta: 88.5 minutos', 'Sube a unos 260 km'];
  M['nr-pb-datos'] = {
    alto: 184, v: { p: 0, s: 0, x: 0, r: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.r(14, 12, 222, 160, 'papel', 5) + H.f(v.p, H.r(20, 123, 210, 45, 'oro', 4), 'marca') + tinta(125, 140, '¿Cuántos minutos pasa', 's b') + tinta(125, 162, 'dando vueltas?', 's b')
        + DATOS.map((d, i) => { const sirve = i === 1 || i === 2, y = 36 + i * 24; return H.g(0, 0, 1, (sirve ? H.f(v.s, H.r(20, y - 16, 210, 22, 'lima', 4), `lu${i}`) : '') + `<text class="xt tinta s" x="30" y="${y}" style="text-anchor:start">${d}</text>` + (!sirve ? H.f(v.x, H.l(28, y - 5, 34 + d.length * 6.6, y - 5, 'lir'), `no${i}`) : ''), 0, `dato${i}`); }).join('')
        + H.f(cl(1 - 2 * v.r), capsula(288, 96, 1.7, -14, 'nave'), 'deriva') + H.f(cl(2 * v.r - 1), H.t(288, 74, '3 · 88.5', 'b') + H.t(288, 104, '265.5', 'B hl') + H.t(288, 124, 'minutos', 's hm'), 'cuenta');
    },
  };
  // Un pasillo con cabezas: la fila crece o se acorta.
  M['nr-pb-sala'] = {
    alto: 170, v: { n: 26 },
    mandos: { n: { et: 'Personas en la sala', min: 5, max: 50, paso: 1, cara: 'h', en: v => [20 + v.n * 6, 98], de: x => (x - 20) / 6 } },
    calc: () => ({}),
    dib(v) {
      return H.noche(170) + H.suelo(124, 170) + H.r(108, 14, 124, 46, 'hueco', 5) + H.p('M114 44 Q134 14 154 38 T194 36 T226 30', 'lil') + H.r(28, 22, 58, 34, 'hueco', 4) + H.r(254, 22, 58, 34, 'hueco', 4) + seq(N(v.n)).map(i => H.g(23 + i * 6, 124, 1, H.r(-2.4, -14, 4.8, 14, ['tela1', 'tela2', 'tela3'][Math.floor(i / 5) % 3], 2) + H.c(0, -17, 2.7, i % 3 ? 'piel1' : 'piel2'), 0, `in${i}`)).join('') + [0, 10, 20, 30, 40, 50].map(k => H.l(20 + k * 6, 126, 20 + k * 6, 132, 'li') + H.t(20 + k * 6, 146, k, 's hm')).join('');
    },
    lee: v => `$\\text{en la sala: } ${N(v.n)}$`, dice: v => (v.n === 26 ? 'Así empieza la mañana: 26.' : v.n < 26 ? `Hay ${26 - N(v.n)} menos que al empezar.` : `Hay ${N(v.n) - 26} más que al empezar.`),
  };
  // Barras: la pequeña y la que lleva «tantas veces» o «tanto más».
  const caja = (x, y, w, cls, s, nom) => H.g(x, y, 1, H.r(0, 0, w, 32, cls, 3) + (s ? tinta(w / 2, 21, s, 'b') : ''), 0, nom);
  M['nr-pb-barras'] = {
    alto: 184, v: { ve: 1, c: 0, r: 0, ma: 0, q: 0, f: 0 }, ...nada,
    dib(v) {
      const w = 42, s = v.r > 0.5 ? '12' : '';
      return H.noche(184) + H.f(cl(2 * v.ve - 1), H.t(20, 46, 'agua', 'ha', 'start') + H.t(20, 112, 'comida: 5 veces', 'ho', 'start') + caja(20, 54, w, 'azul', s, 'ag') + (v.c > 0.02 ? seq(5).map(i => H.f(v.c, caja(20 + i * (w + 2), 120, w, 'oro', s, `co${i}`), `fco${i}`)).join('') : '') + H.t(320, 28, 'juntos: 72 kilos', 'b', 'end'), 'veces')
        + H.f(cl(2 * v.ma - 1), H.t(20, 46, 'guantes', 'ha', 'start') + H.t(20, 112, 'cámara', 'ho', 'start') + caja(20, 54, 96, 'azul', v.f > 0.5 ? '18' : '', 'gu') + caja(20, 120, 96, 'oro', v.f > 0.5 ? '18' : '', 'ca') + H.g(118 + 90 * v.q, 120 - 66 * v.q, 1, H.r(0, 0, 75, 32, 'fuego', 3) + tinta(37, 21, '14 más', 's b'), 0, 'resto') + H.t(320, 28, 'juntos: 50 kilos', 'b', 'end') + H.f(v.f, H.t(210, 142, '18 y 18 + 14 = 32', 'b hl', 'start').replace('x="210"', 'x="140"'), 'fin'), 'mas');
    },
  };
  M['nr-pb-veces'] = {
    alto: 184, v: { x: 3 },
    mandos: { x: { et: 'La barra pequeña', min: 1, max: 11, paso: 1, cara: 'h', en: v => [20 + v.x * 4.2, 62], de: x => (x - 20) / 4.2 } },
    calc: v => ({ t: 7 * v.x }),
    dib: (v, K, c) => H.noche(184) + H.t(20, 36, 'aire', 'ha', 'start') + H.t(20, 110, 'agua: 6 veces', 'ho', 'start') + H.r(20, 46, v.x * 4.2, 32, 'azul', 2) + seq(6).map(i => H.r(20 + i * v.x * 4.2, 120, v.x * 4.2 - 1.5, 32, 'oro', 2).replace('<rect', `<rect data-xk="ve${i}"`)).join('') + H.t(320, 36, `juntos: ${N(c.t)}`, 'b', 'end') + H.t(320, 58, 'deben ser 56', 's hl', 'end') + H.t(96, 68, N(v.x), 'b ha', 'start') + H.t(20, 174, N(6 * v.x), 'b ho', 'start'),
    lee: (v, c) => `$${N(v.x)} + 6 \\cdot ${N(v.x)} = ${N(c.t)}$`, dice: (v, c) => `Siete pedazos de ${N(v.x)} hacen ${N(c.t)} kilos.`,
  };
  M['nr-pb-mas'] = {
    alto: 184, v: { x: 12 },
    mandos: { x: { et: 'La barra pequeña', min: 5, max: 40, paso: 1, cara: 'h', en: v => [20 + v.x * 5.2, 62], de: x => (x - 20) / 5.2 } },
    calc: v => ({ t: 2 * v.x + 10 }),
    dib: (v, K, c) => H.noche(184) + H.t(20, 36, 'traje', 'ha', 'start') + H.t(20, 110, 'silla: 10 más', 'ho', 'start') + H.r(20, 46, v.x * 5.2, 32, 'azul', 2) + H.r(20, 120, v.x * 5.2, 32, 'oro', 2) + H.r(21 + v.x * 5.2, 120, 51, 32, 'fuego', 2) + tinta(46.5 + v.x * 5.2, 141, '10', 'b') + tinta(34, 68, N(v.x), 'b') + tinta(34, 141, N(v.x), 'b') + H.t(320, 28, `juntos: ${N(c.t)} · deben ser 64`, 's hl', 'end'),
    lee: (v, c) => `$${N(v.x)} + (${N(v.x)} + 10) = ${N(c.t)}$`, dice: (v, c) => `Uno pesa ${N(v.x)} y el otro ${N(v.x) + 10}. Juntos, ${N(c.t)}.`,
  };
  // La órbita: vueltas contadas y, abajo, los pasos del plan.
  M['nr-pb-orbita'] = {
    alto: 184, v: { t: 0, a: 0, b: 0, c: 0 }, ...nada,
    dib(v) {
      const g = v.t * 2 * Math.PI - Math.PI / 2, x = 82 + 66 * Math.cos(g), y = 92 + 66 * Math.sin(g), paso = (yy, n, tx, res, on, nom) => H.f(on, H.r(176, yy, 152, 42, 'hueco', 6) + H.t(186, yy + 17, `${n}. ${tx}`, 's hm', 'start') + H.t(186, yy + 35, res, 'b', 'start'), nom);
      return H.noche(184) + H.c(82, 92, 44, 'azul') + H.p('M58 66 Q72 54 86 64 Q88 78 74 82 Q70 98 60 90 Q50 78 58 66 Z M92 92 Q110 86 116 100 Q108 122 96 120 Q88 104 92 92 Z', 'verde') + H.p('M82 48 A44 44 0 0 1 82 136 A60 60 0 0 0 82 48 Z', 'velo') + H.p('M82 26 A66 66 0 1 1 81.9 26', 'li pun fino') + capsula(x, y, 0.72, g * 180 / Math.PI + 180, 'nave') + paso(14, 1, 'dando vueltas', '265.5 minutos', v.a, 'p1') + paso(66, 2, 'subir y bajar: 30', '295.5 minutos', v.b, 'p2') + paso(118, 3, 'a horas: ÷ 60', 'casi 5 horas', v.c, 'p3');
    },
  };
  // Kiosco: lo que se vende sube contra la línea de lo que costó. 60 cohetes, 2 000 cada uno.
  M['nr-pb-kiosco'] = {
    alto: 184, v: { n: 10 },
    mandos: { n: { et: 'Cohetes vendidos', min: 0, max: 60, paso: 5, cara: 'v', en: v => [306, 150 - v.n * 2], de: (x, y) => (150 - y) / 2 } },
    calc: v => ({ g: 2 * v.n - 90 }),
    dib(v, K, c) {
      const mini = (x, y, on, nom) => H.g(x, y, 1, H.p('M-4 0 V-10 L0 -17 L4 -10 V0 Z', on ? 'gris2' : 'papel') + H.p('M-4 -4 L-7 1 H-4 Z M4 -4 L7 1 H4 Z', on ? 'gris2' : 'rojo'), 0, nom);
      return H.noche(184) + H.suelo(150, 184) + H.r(12, 16, 178, 134, 'barro2', 4) + H.r(18, 22, 166, 122, 'hueco', 2) + [0, 1, 2].map(b => H.r(18, 60 + b * 40, 166, 3, 'barro').replace('<rect', `<rect data-xk="es${b}"`)).join('') + seq(30).map(i => mini(28 + (i % 10) * 16.2, 59 + Math.floor(i / 10) * 40, i < v.n / 2, `mi${i}`)).join('')
        + H.r(216, 150 - v.n * 2, 84, v.n * 2, c.g >= 0 ? 'lima' : 'oro', 2) + H.l(204, 60, 332, 60, 'lir pun') + H.t(204, 50, 'costó 90 mil', 's hr', 'start') + H.t(258, 170, `${2 * N(v.n)} mil`, 'b') + H.t(100, 170, `vendidos: ${N(v.n)}`, 'b');
    },
    lee: (v, c) => `$${N(v.n)} \\cdot 2\\,000 - 90\\,000 = ${c.g < 0 ? '-' : ''}${milT(Math.abs(c.g) * 1000)}$`,
    dice: (v, c) => (c.g < 0 ? `Todavía faltan ${-N(c.g)} mil para recuperar lo gastado.` : c.g > 0 ? `Ganancia: ${N(c.g)} mil.` : 'Ni gana ni pierde: recuperó lo gastado.'),
  };
  // Máquina de pasos, de ida y de vuelta.
  M['nr-pb-regreso'] = {
    alto: 184, v: { ida: 0, v1: 0, v2: 0, k: 0 }, ...nada,
    dib(v) {
      const caj = (x, y, s, cls, nom, on = 1) => H.f(on, H.r(x - 27, y - 22, 54, 44, 'hueco', 8) + H.t(x, y + 7, s, `B ${cls}`), nom), fl = (x1, x2, y, s, cls, on, nom) => { const d = Math.sign(x2 - x1); return H.f(on, H.l(x1, y, x2 - d * 6, y, cls === 'ha' ? 'lia' : 'lio') + H.p(`M${x2} ${y} L${x2 - d * 9} ${y - 5} V${y + 5} Z`, cls === 'ha' ? 'azul' : 'oro') + H.t((x1 + x2) / 2, y + (cls === 'ha' ? -9 : 20), s, `b ${cls}`), nom); };
      return H.noche(184) + caj(48, 92, v.v2 > 0.5 ? '7' : '?', v.v2 > 0.5 ? 'hl' : 'ho', 'ini') + caj(170, 92, v.v1 > 0.5 ? '13' : '', 'ho', 'med') + caj(292, 92, '52', '', 'fin', v.ida) + fl(62, 156, 56, '+ 6', 'ha', 1, 'f1') + fl(184, 278, 56, '· 4', 'ha', v.ida, 'f2') + fl(278, 184, 128, '÷ 4', 'ho', v.v1, 'g1') + fl(156, 62, 128, '− 6', 'ho', v.v2, 'g2') + H.f(v.k, H.t(170, 178, '7 + 6 = 13 y 13 · 4 = 52', 'hl'), 'prueba');
    },
  };
  // Línea del tiempo del conteo: el arranque se corre y la pausa (2 h 17 min) lo sigue. Minutos desde medianoche.
  const hora = m => `${Math.floor(m / 60)}:${String(N(m) % 60).padStart(2, '0')}`, TX = m => 20 + (m - 360) * 1.16;
  M['nr-pb-conteo'] = {
    alto: 184, v: { h: 390 },
    mandos: { h: { et: 'Hora sin pausas', min: 370, max: 490, paso: 10, cara: 'h', en: v => [TX(v.h), 130], de: x => (x - 20) / 1.16 + 360 } },
    calc: v => ({ d: v.h + 137 }),
    dib(v, K, c) {
      const r = (x, m, nom, et, cls) => H.g(x, 52, 1, H.c(0, 0, 28, 'gris2') + H.c(0, 0, 25, 'papel') + seq(12).map(i => H.l(21 * Math.sin(i * Math.PI / 6), -21 * Math.cos(i * Math.PI / 6), 24 * Math.sin(i * Math.PI / 6), -24 * Math.cos(i * Math.PI / 6), 'lin')).join('') + H.l(0, 0, 13 * Math.sin(m / 360 * Math.PI), -13 * Math.cos(m / 360 * Math.PI), 'lig grueso') + H.l(0, 0, 20 * Math.sin(m / 30 * Math.PI), -20 * Math.cos(m / 30 * Math.PI), 'lir'), 0, nom) + H.t(x + 38, 48, et, 's hm', 'start') + H.t(x + 38, 68, hora(m), `b ${cls}`, 'start');
      return H.noche(184) + r(40, v.h, 'rel1', 'sin pausas', 'ha') + r(206, c.d, 'rel2', 'despegue', 'ho') + H.l(14, 150, 326, 150) + [360, 420, 480, 540, 600].map(m => H.l(TX(m), 146, TX(m), 154) + H.t(TX(m), 172, `${m / 60}:00`, 's hm')).join('') + H.r(TX(v.h), 118, 137 * 1.16, 24, 'fuego', 3) + tinta(TX(v.h) + 90, 135, '2 h 17 min', 's b') + H.l(TX(587), 108, TX(587), 158, 'lil') + H.t(TX(587), 104, '9:47', 's hl');
    },
    lee: (v, c) => `$\\text{${hora(v.h)}} + \\text{2:17} = \\text{${hora(c.d)}}$`, dice: (v, c) => (c.d < 587 ? 'Despegaría antes de las 9:47.' : c.d > 587 ? 'Despegaría después de las 9:47.' : 'Cae justo en las 9:47.'),
  };
  // Recta de miles con tramos.
  const EX = q => 20 + q * 2.4;
  const ER = q => 20 + q * 3.7, COSTOS = [38.2, 21.9, 12.4];
  const tramos = (l, y, h, cls, nom) => l.reduce(([s, a], q, i) => [s + H.g(ER(a), y, 1, H.r(0, 0, q * 3.7 - 1.5, h, cls[i], 3) + tinta(q * 1.85, h / 2 + 5, Math.abs(q - COSTOS[i]) < Math.abs(q - N(COSTOS[i] / 10) * 10) ? COSTOS[i] : N(COSTOS[i] / 10) * 10, 's b'), 0, `${nom}${i}`), a + q], ['', 0])[0];
  M['nr-pb-redondo'] = {
    alto: 184, v: { a: 38.2, b: 21.9, c: 12.4, e: 0, x: 0, m: 0 }, ...nada,
    dib(v) {
      const l = [v.a, v.b, v.c];
      return H.noche(184) + H.f(cl(1 - 2 * v.m), tramos(l, 74, 34, ['azul', 'oro', 'lima'], 'tr') + H.l(20, 120, 320, 120) + seq(9).map(i => H.l(ER(i * 10), 116, ER(i * 10), 124)).join('') + [0, 40, 80].map(k => H.t(ER(k), 142, k ? `${k} mil` : '0', 's hm')).join('') + H.f(v.e, H.t(20, 58, 'más o menos 70 mil', 'b hl', 'start'), 'est') + H.f(v.x, H.t(20, 168, 'la cuenta exacta: 72 500', 'b', 'start'), 'exa'), 'recta')
        + H.f(cl(2 * v.m - 1), H.r(80, 34, 180, 118, 'gris2', 10) + H.r(94, 46, 152, 40, 'hueco', 4) + H.t(238, 74, '725 000', 'B hr', 'end') + seq(10).map(i => H.r(98 + (i % 5) * 30, 98 + Math.floor(i / 5) * 24, 24, 17, i === 4 || i === 9 ? 'oro' : 'papel', 3)).join('') + H.t(170, 174, '¿le crees?', 'b ho'), 'aparato');
    },
  };
  M['nr-pb-estima'] = {
    alto: 184, v: { x: 40 },
    mandos: { x: { et: 'Tu estimación', min: 0, max: 120, paso: 10, cara: 'h', en: v => [EX(v.x), 122], de: x => (x - 20) / 2.4 } },
    calc: () => ({}),
    dib: v => H.noche(184) + [['47 800', 62, 'azul'], ['21 300', 170, 'oro'], ['18 600', 278, 'lima']].map(([p, x, c], i) => H.g(x, 0, 1, H.r(-44, 18, 88, 44, 'papel', 5) + H.r(-44, 18, 88, 8, c, 3) + H.c(0, 22, 3, 'negro') + tinta(0, 50, p, 'b'), 0, `et${i}`)).join('') + H.r(20, 116, v.x * 2.4, 12, 'fuego', 3) + H.l(20, 140, 320, 140) + seq(13).map(i => H.l(EX(i * 10), 136, EX(i * 10), 144)).join('') + [0, 50, 100].map(k => H.t(EX(k), 162, k ? `${k} mil` : '0', 's hm')).join('') + H.t(EX(v.x), 98, N(v.x), 'b ho'),
    lee: v => `$\\text{más o menos } ${milT(v.x * 1000)}$`, dice: () => 'Lleva cada precio a la decena de mil más cercana y suma.',
  };
  // Un billete de 100 mil: lo que se gasta y lo que vuelve.
  M['nr-pb-vuelto'] = {
    alto: 184, v: { v: 90 },
    mandos: { v: { et: 'El vuelto', min: 6, max: 96, paso: 2, cara: 'h', en: v => [320 - v.v * 3, 118], de: x => (320 - x) / 3 } },
    calc: v => ({ g: 100 - v.v }),
    dib: (v, K, c) => H.noche(184) + [0, 1, 2].map(i => H.g(66 + i * 104, 40, 1, H.r(-44, -20, 88, 40, 'oro', 4) + H.l(22, -20, 22, 20, 'lin pun') + H.c(-44, 0, 5, 'hueco') + H.c(44, 0, 5, 'hueco') + tinta(-10, 6, '18 mil', 'b'), 0, `bol${i}`)).join('') + H.r(20, 92, 300, 52, 'verde', 5) + H.r(20, 92, c.g * 3, 52, 'fuego', 5) + H.c(290, 118, 15, 'velo') + H.t(20, 84, 'pagas con 100 mil', 's', 'start') + H.t(20, 168, `se gastan ${N(c.g)} mil`, 'ho', 'start') + H.t(320, 168, `vuelven ${N(v.v)} mil`, 'b hl', 'end'),
    lee: (v, c) => `$100\\,000 - ${milT(c.g * 1000)} = ${milT(v.v * 1000)}$`, dice: (v, c) => `Quedaría un gasto de ${N(c.g)} mil. Compáralo con las 3 boletas.`,
  };
  // El paseo: ida y vuelta con 80 000 pesos de gasolina. Un galón rinde 40 km y cuesta 16 000.
  M['nr-pb-paseo'] = {
    alto: 184, v: { d: 30 },
    mandos: { d: { et: 'Kilómetros de ida', min: 10, max: 140, paso: 10, cara: 'h', en: v => [40 + v.d * 1.95, 106], de: x => (x - 40) / 1.95 } },
    calc: v => ({ g: v.d / 20, p: v.d * 0.8 }),
    dib(v, K, c) {
      return H.noche(184) + H.p('M0 140 L60 92 L110 130 L170 78 L236 128 L286 96 L340 134 V184 H0 Z', 'monte') + H.suelo(138, 184) + H.casa(26, 140, 0.62) + H.r(0, 142, 340, 16, 'gris2') + H.l(0, 150, 340, 150, 'lio pun') + H.carro(40 + v.d * 1.95, 146, 0.72).replace(/<path[^>]*M40 -14[^>]*>/, '') + [0, 40, 80, 120].map(k => H.t(40 + k * 1.95, 176, k ? `${k} km` : '0', 's hm')).join('')
        + H.r(92, 14, 190, 20, 'hueco', 4) + H.r(92, 14, Math.min(190, c.p * 1.9), 20, c.p > 80 ? 'rojo' : 'lima', 4) + H.l(244, 9, 244, 39, 'lib') + H.t(84, 29, 'gasto', 's', 'end') + H.t(244, 54, 'tienes 80 mil', 's') + H.t(20, 54, `${N(c.p)} mil`, 'b ho', 'start');
    },
    lee: (v, c) => `$\\tfrac{2 \\cdot ${N(v.d)}}{40} \\cdot 16\\,000 = ${milT(c.p * 1000)}$`, dice: (v, c) => `Ida y vuelta son ${2 * N(v.d)} km: ${n2(c.g)} ${c.g === 1 ? 'galón' : 'galones'}.`,
  };
  M['nr-pb-v4'] = hisVueltas([
    () => H.r(0, 112, 340, 68, 'gris2') + H.p('M20 104 Q30 20 150 20 L190 20 Q310 20 320 104 Z', 'agua2') + H.l(170, 20, 170, 104, 'lig grueso') + [70, 118, 222, 270].map((x, i) => H.g(x, 142, 1, H.c(0, 0, 17, 'negro') + H.l(0, 0, 11 * Math.cos(i * 1.4), -11 * Math.abs(Math.sin(i * 1.4 + 0.5)), 'lil') + H.c(0, 0, 2.4, 'papel'), 0, `rj${i}`)).join('') + H.g(170, 140, 1, H.r(-24, -34, 48, 66, 'papel', 3) + [0, 1, 2, 3].map(i => H.p(`M-18 ${-20 + i * 14} L-14 ${-16 + i * 14} L-8 ${-25 + i * 14}`, 'liv') + H.l(-2, -20 + i * 14, 18, -20 + i * 14, 'lin')).join(''), 0, 'chequeo'),
    () => H.suelo(150, 180) + gente('enf1', 78, 158, 1.4, { tela: 2, pelo: 'largo', mano: [28, -40] }) + gente('enf2', 262, 158, 1.4, { tela: 3, piel: 2, pelo: 'corto', mano: [-28, -40] }) + H.g(170, 98, 1, H.r(-22, -44, 44, 60, 'vidrio', 8) + H.r(-12, -54, 24, 11, 'gris', 3) + H.r(-22, -14, 44, 30, 'agua', 6) + H.l(0, 16, 0, 44, 'lia') + H.p('M-10 -34 H10 M0 -44 V-24', 'lir grueso'), 0, 'suero'),
    () => H.suelo(150, 180) + [['6:15', 62, 'salir'], ['6:25', 170, 'bus'], ['7:00', 278, 'llegar']].map(([h, x, s], i) => H.g(x, 78, 1, H.r(-34, -22, 68, 40, 'hueco', 6) + H.t(0, 7, h, 'b ho') + H.t(0, 40, s, 's'), 0, `ho${i}`)).join('') + [[242, 206], [134, 98]].map(([a, b]) => H.l(a, 78, b + 6, 78, 'lil') + H.p(`M${b} 78 L${b + 9} 73 V83 Z`, 'lima')).join('') + H.t(224, 62, '35 min', 's hl') + H.t(116, 62, '10 min', 's hl') + H.r(140, 132, 62, 26, 'fuego', 5) + H.r(146, 137, 50, 9, 'agua') + H.c(154, 159, 5, 'negro') + H.c(188, 159, 5, 'negro'),
    () => H.suelo(150, 180) + H.r(70, 22, 200, 116, 'gris2', 8) + H.r(78, 30, 184, 100, 'hueco', 4) + H.r(150, 138, 40, 14, 'gris2') + [0, 1, 2, 3, 4].map(i => H.t(90, 50 + i * 18, i + 1, 's hm', 'start') + H.r(106 + (i % 3) * 12, 42 + i * 18, [96, 70, 84, 58, 90][i], 8, ['azul', 'oro', 'lima', 'azul', 'oro'][i], 3)).join(''),
  ]);

  xpNarra('ari-problemas-4', {
    historia: simMira('nr-pb-langley', 'Un astronauta se prepara para despegar. Pero antes pide ayuda a **una persona**, no a una máquina.', {}, [
      ['Estados Unidos, 1962. John Glenn va a dar vueltas a la Tierra. La ruta la calculó un computador.', {}],
      ['Los computadores son nuevos y a veces fallan. ¿Quién se fía?', { q: 0.01 }],
      ['Glenn pide que Katherine Johnson repita las cuentas a mano.', { pc: 0, q: 0, kj: 1 }],
      ['Son páginas y páginas de pasos. Un error, y la cápsula cae donde no es.', { kj: 0.99 }],
      ['¿Cómo se resuelve un problema tan largo sin perderse?', { q: 1 }],
    ], 'Un problema largo no se adivina: se **parte en pasos**.'),
    recuerda: xpLazo('ari-operar-5', simHaz('nr-pb-hojas', 'Sobre el escritorio hay **7** hojas sueltas y **3** carpetas de **5** hojas. Arma la pila con todas.',
      { hasta: (c, v) => v.n === 22, sol: { n: 22 }, predice: { q: '¿Cuántas hojas hay?', ops: ['22', '50', '15'], bien: 0, porque: 'Primero las carpetas: 3 · 5 = 15. Después 7 + 15 = 22. Con 10 · 5 = 50 inventas hojas.' } }, 'La **multiplicación** va antes que la suma: así lo cuenta la historia.')),
    ideas: [
      ['Leer antes de calcular', ['pb-bus-datos'],
        simMira('nr-pb-datos', 'El vuelo de Glenn trae muchos números. **No todos** sirven para cada pregunta.', {}, [
          ['Empieza por la pregunta: minutos dando vueltas.', { p: 1 }],
          ['¿Qué datos hablan de eso? Las 3 vueltas y los 88.5 minutos.', { s: 1 }],
          ['La hora y la altura sobran. Son ciertas, pero no ayudan.', { x: 1 }],
          ['Ahora sí, haz la cuenta con esos dos.', { r: 1 }, '$3 \\cdot 88.5 = 265.5$'],
        ], 'Primero la **pregunta**, luego los datos que la responden. Lo demás sobra.'),
        simHaz('nr-pb-sala', 'En la sala de control hay **26** personas y 3 pantallas. Salen **9** a desayunar y entran **14**. Mueve la fila como en la historia.',
          { hasta: (c, v) => v.n === 31, sol: { n: 31 }, predice: { q: '¿Cuántas quedan?', ops: ['49', '34', '31'], bien: 2, porque: '26 − 9 = 17 y 17 + 14 = 31. Las pantallas no son personas: sobran.' } }, 'Cada frase de la historia es **un paso**: salir resta, entrar suma.')],
      ['Dibujar barras', ['pb-barras-veces', 'pb-barras-mas'],
        simMira('nr-pb-barras', 'Cuando no conoces ninguna cantidad, **dibújala**. Imagina el equipaje de un vuelo.', {}, [
          ['Agua y comida pesan 72 kilos. La comida pesa 5 veces lo que el agua.', { c: 1 }],
          ['Son 6 pedazos iguales. Cada uno, 12: agua 12, comida 60.', { r: 1 }, '$72 \\div 6 = 12$'],
          ['Otra: guantes y cámara, 50 kilos. La cámara pesa 14 más.', { ve: 0, ma: 1 }],
          ['Quita esos 14 y quedan dos barras iguales.', { q: 1 }, '$50 - 14 = 36$'],
          ['Cada una, 18. La cámara, 32.', { f: 1 }, '$36 \\div 2 = 18$'],
        ], '«Veces»: cuenta **pedazos** iguales. «Más que»: quita lo que **sobra** y divide.'),
        simHaz('nr-pb-veces', 'El aire y el agua pesan **56** kilos. El agua pesa **6 veces** lo que el aire. Estira la barra azul.',
          { hasta: (c, v) => v.x === 8, sol: { x: 8 }, predice: { q: '¿Cuánto pesa el aire?', ops: ['9', '8', '50'], bien: 1, porque: 'Hay 6 pedazos de agua y 1 de aire: 7 en total. 56 ÷ 7 = 8.' } }, 'No olvides contar la **barra pequeña**.'),
        xpLazo('ari-operar-2', simHaz('nr-pb-mas', 'El traje y la silla pesan **64** kilos. La silla pesa **10 más**. Estira la barra azul hasta cuadrar.',
          { hasta: (c, v) => v.x === 27, sol: { x: 27 }, predice: { q: '¿Cuánto pesa el traje?', ops: ['32', '22', '27'], bien: 2, porque: '64 − 10 = 54 y 54 ÷ 2 = 27. Con 32 la silla pesaría lo mismo que el traje.' } }, '«10 más» **no** es la mitad más 10.'))],
      ['Un plan de varios pasos', ['pb-plan-tienda'],
        simMira('nr-pb-orbita', '¿Cuántas **horas** dura todo el vuelo? No sale en una sola cuenta.', {}, [
          ['Primero, lo que ya sabes: tres vueltas de 88.5 minutos.', { t: 0.9, a: 1 }],
          ['Eso no es la respuesta. Falta subir y bajar, unos 30 minutos.', { t: 1.8, b: 1 }, '$265.5 + 30 = 295.5$'],
          ['Y la pregunta pide horas: divide entre 60.', { t: 2.8, c: 1 }, '$295.5 \\div 60 \\approx 4.9$'],
          ['El vuelo real duró 4 horas y 55 minutos.', { t: 3 }],
        ], 'Cada paso responde una pregunta **pequeña** que hace falta para la grande.'),
        simHaz('nr-pb-kiosco', 'Un kiosco compra **3** cajas de 20 cohetes de juguete, a **30 000** la caja. Vende cada uno a **2 000**. Véndelos hasta recuperar lo gastado.',
          { hasta: (c, v) => v.n === 45, sol: { n: 45 }, predice: { q: '¿Con cuántos recupera el dinero?', ops: ['15', '45', '60'], bien: 1, porque: 'Gastó 3 · 30 000 = 90 000. Y 90 000 ÷ 2 000 = 45. Con 15 solo paga una caja.' } }, 'Ganancia = lo que **vende** menos lo que **costó**. Los otros 15 son ganancia.')],
      ['De atrás para adelante', ['pb-hacia-atras'],
        simMira('nr-pb-regreso', 'Katherine contaba que así hacía rutas: le decían dónde debía **caer** la cápsula y ella calculaba hacia atrás.', {}, [
          ['Pruébalo con un número secreto. Primero le suman 6.', {}],
          ['Luego lo multiplican por 4 y llega a 52.', { ida: 1 }],
          ['Devuélvete: lo último que se hizo se deshace primero.', { v1: 1 }, '$52 \\div 4 = 13$'],
          ['Y ahora se quitan los 6.', { v2: 1 }, '$13 - 6 = 7$'],
          ['Compruébalo hacia adelante: de 7 se llega otra vez a 52.', { k: 1 }],
        ], 'Desde el final, cada paso con su **contrario** y en orden **inverso**.'),
        xpLazo('ari-medidas-3', simHaz('nr-pb-conteo', 'El cohete despegó a las **9:47**, y antes el conteo se detuvo **2 h 17 min** en total. Corre la salida hasta donde estaría sin esas pausas.',
          { hasta: (c, v) => v.h === 450, sol: { h: 450 }, predice: { q: '¿A qué hora habría salido sin pausas?', ops: ['12:04', '7:30', '7:40'], bien: 1, porque: 'Se devuelve el reloj: 9:47 − 2:17 = 7:30. Sumando darías con las 12:04, más tarde.' } }, 'Sabías el **final**: la pausa se resta.'))],
      ['Estimar antes', ['pb-estima-mercado'],
        simMira('nr-pb-redondo', 'Tres repuestos cuestan **38 200**, **21 900** y **12 400** pesos. Antes de sumar, calcula a ojo.', {}, [
          ['Son números incómodos. Lleva cada uno a la decena de mil más cercana.', {}],
          ['Quedan 40, 20 y 10 mil. Más o menos 70 mil.', { a: 40, b: 20, c: 10, e: 1 }, '$40\\,000 + 20\\,000 + 10\\,000$'],
          ['La cuenta exacta da 72 500. Está cerca: se puede creer.', { a: 38.2, b: 21.9, c: 12.4, x: 1 }],
          ['¿Y si la calculadora dice 725 000? Hay un cero de más.', { m: 1 }],
        ], 'Una **estimación** no da la respuesta: te avisa cuando está mal.'),
        xpLazo('ari-operar-1', simHaz('nr-pb-estima', 'Tres precios: **47 800**, **21 300** y **18 600**. Lleva la barra a tu estimación, en decenas de mil.',
          { hasta: (c, v) => v.x === 90, sol: { x: 90 }, predice: { q: '¿Cuánto suman, más o menos?', ops: ['70 000', '90 000', '110 000'], bien: 1, porque: '50 + 20 + 20 = 90 mil. Con 70 mil cortaste cifras en vez de redondear.' } }, 'Redondear es ir al **más cercano**: 47 800 está junto a 50 000.'))],
    ],
    aparece: simMira('nr-pb-v4', 'Partir en pasos y revisar salva vidas todos los días.', {}, [
      ['En la cabina, los pilotos siguen una lista de pasos antes de despegar.', {}],
      ['En muchos hospitales, dos personas revisan por separado las medicinas delicadas.', { s: 1 }],
      ['Para llegar a las 7:00 cuentas hacia atrás a qué hora salir.', { s: 2 }],
      ['Y un programa de computador es eso: pasos pequeños, uno detrás de otro.', { s: 3 }],
    ], 'Quien parte bien un problema ya tiene **medio camino**.'),
    error: simHaz('nr-pb-vuelto', 'Error común: parar en la primera cuenta. Compras **3** boletas de **18 000** y pagas con **100 000**. Corre el corte hasta tu **vuelto**.',
      { hasta: (c, v) => v.v === 46, sol: { v: 46 }, predice: { q: '¿Cuánto te devuelven?', ops: ['54 000', '82 000', '46 000'], bien: 2, porque: '54 000 es lo que gastas, no el vuelto. Falta un paso: 100 000 − 54 000 = 46 000.' } }, 'Vuelve a la **pregunta** y comprueba: 54 000 de gasto y 46 000 de vuelto suman 100 000.'),
    errorJuegos: ['pb-revisa-respuesta'],
    problema: simHaz('nr-pb-paseo', 'Tienes **80 000** para gasolina. Un galón cuesta **16 000** y rinde **40 km**. Lleva el carro lo más lejos que puedas, contando el **regreso**.',
      { hasta: (c, v) => v.d === 100, sol: { d: 100 }, predice: { q: '¿Hasta dónde llegas?', ops: ['200 km', '100 km', '50 km'], bien: 1, porque: '80 000 ÷ 16 000 = 5 galones: 200 km. Pero hay que volver, así que 100 de ida.' } }, 'Dinero, galones, kilómetros y regreso: **cuatro** pasos cortos.'),
    final: simMira('nr-pb-langley', 'Katherine termina la última página. ¿Coincide con el **computador**?', { pc: 0, kj: 1 }, [
      ['Sus números y los de la máquina son los mismos. Glenn ya puede volar.', { ok: 1 }],
      ['El 20 de febrero de 1962 despega.', { ok: 0, sube: 1 }],
      ['Da tres vueltas y vuelve sano. Pero cae 64 kilómetros antes del punto previsto.', { kj: 0, mar: 1, m: 1 }],
      ['¿Una suma mala? No. Al planear la bajada faltó un dato: la cápsula ya pesaba menos.', { m: 0.99 }],
    ], 'La máquina hace la cuenta. Preguntar **qué falta** es trabajo de quien piensa.'),
    cierre: 'Lee la pregunta, haz un plan, calcula por pasos y comprueba en la historia.',
  });
}
;
//#archivo js/explora-ari-avisos-conjuntos.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «conjuntos» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('alg-0a', [
  ['Mira qué cuerpos encierra el lazo: tiene que entrar el último planeta de hoy, y Plutón ya quedarse afuera.', [null,
    'Esa era la cuenta de antes de 2006, con Plutón en la lista. Mira si el lazo todavía lo encierra.',
    'Esa cuenta mete también a Plutón y a Eris. Cuenta solo los que quedan dentro del lazo.']],
  ['Compara cada cuerpo del conjunto con la Tierra: los gigantes son mucho más anchos. ¿Entró uno pequeño o falta alguno?'],
  ['Pon el límite de modo que Plutón lo pase y Eris no. Fíjate en cuál de los dos es un poco más ancho.', [
    'Plutón y Eris no miden lo mismo. Mira el espacio que hay entre los dos tamaños: ¿cabe ahí una línea?',
    null,
    'Con ese límite se quedan afuera los dos: ni Plutón ni Eris llegan a ese ancho.']],
  ['Mira las tres condiciones debajo del cuerpo que examinas. Si una sola dice que no, sigue con el aro hasta otro.', [
    'Ceres gira alrededor del Sol y es redondo. Llévale el aro y mira la tercera condición: comparte su órbita con miles de asteroides.',
    'Plutón gira alrededor del Sol y es redondo, pero le falta una condición: mira cuántos vecinos tiene en su órbita.',
    null]],
  ['Compara la lista con los cuatro rocosos: Mercurio, Venus, Tierra y Marte. Mira si el tope deja a alguno afuera o mete a Júpiter.', [
    'Mueve el tope un poquito más allá de Marte, sin llegar a Júpiter. ¿Cambió la lista?',
    'Mira la lista de ahora: ya tiene a los cuatro rocosos y a nadie más. Ese tope funciona.',
    null]],
  ['Todavía quedan letras de la palabra sin pasar. Llega hasta la última y mira qué hace el conjunto con cada una.', [
    'Esas son las letras escritas. Mira qué pasó cuando la A intentó entrar por segunda vez.',
    null,
    'Así se queda afuera la letra repetida. La A sí pertenece al conjunto: lo que no hace es entrar dos veces.']],
  ['Mira cuántos círculos distintos quedaron dentro del conjunto. Busca un año en el que ninguna cifra se repita.', [
    'Lleva la perilla a 2010 y mira sus ceros: están escritos dos veces y entran al conjunto una sola.',
    'Lleva la perilla a 2012 y compara la primera cifra con la última: al conjunto entran como una sola.',
    null]],
  ['Haz las tres preguntas a cada cuerpo: ¿gira alrededor del Sol?, ¿es redondo?, ¿comparte su órbita? Si una falla, no entra.'],
]);
xpAvisa('alg-0b', [
  ['El gotero todavía no pasa por todas las personas. Llévalo hasta la última y mira qué sangre cambia.', [
    '«Rara» depende de quién mire: dos personas podrían armar listas distintas. Busca algo que se vea en el tubo.',
    null,
    '«Buena» no dice para qué ni cómo se comprueba. Mira qué les pasó a las gotas de quienes sí entraron en G.']],
  ['Unitario quiere decir con un solo elemento. Busca una sangre de letra O y cuenta sus marcas con la lupa.', [
    'Pasa la lupa por O negativo y cuenta sus marcas. ¿Queda algún elemento dentro de esas llaves?',
    null,
    'Hay dos sangres con la letra O. La O dice que faltan A y B, pero no dice nada del Rh: revisa las dos.']],
  ['Mira dentro de la nevera: mientras la bolsa siga ahí, el conjunto tiene algo. Arrástrala hasta que quede afuera.', [
    'Eso es lo que hay dentro de la bolsa. Al empezar, ¿qué se veía al abrir la nevera?',
    null,
    'Contaste la bolsa y también su vacío. El vacío no agrega ninguna cosa: cuenta solo lo que podrías sacar con la mano.']],
  ['Mira las marcas que viajan de la bolsa al paciente: ninguna puede chocar en el borde, y deben ser todas las que quepan.', [
    'Esa bolsa trae también Rh. Búscalo entre las marcas del paciente: ¿dónde se quedaría?',
    null,
    'Mira el signo de esa bolsa: el + es la marca Rh, y este paciente no la tiene.']],
  ['Mira las dos flechas: la sangre debe caber de ida y también de vuelta. Si una falla, sobra o falta alguna marca.', [
    null,
    'Esos son los tipos que pueden recibir de B positivo. Falta mirar cuáles, además, le pueden dar.',
    'Esos son los tipos que le pueden dar a B positivo. Falta mirar a cuáles les sirve la sangre de vuelta.']],
  ['Revisa cada renglón. Sin llaves es un elemento suelto. Con llaves es un conjunto: mira si algo suyo se sale de P.', [
    'Ese símbolo es para un elemento suelto, como Rh sin llaves. Aquí {Rh} lleva llaves: ya es un conjunto.',
    null,
    'Ese símbolo dice que algo de la izquierda se sale de P. Busca Rh dentro de P y mira si se sale.']],
  ['Cuenta las marcas que llevas, no los tipos. Baja hasta tener A, B, Rh y también K.', [
    'Eso agrega un solo tipo. Pero la K puede acompañar a cualquiera de los que ya había: compara los círculos de una fila con los de la siguiente.',
    'Así, solo la mitad de los tipos de antes tendría su versión con K. Mira si alguno se queda sin partirse.',
    null]],
  ['Mira a la persona que tiene las marcas A y B: debe quedar dentro de los dos círculos a la vez.', [
    'Disjuntos quiere decir que nadie está en los dos. Mira a la persona de las dos marcas: ¿en qué círculos quedó?',
    null,
    'Para ser iguales tendrían que encerrar a las mismas personas. Sturli tiene la marca A: ¿está también en B?']],
  ['Este paciente no tiene ninguna marca. Busca una bolsa de la que no se salga nada al pasar.', [
    'Esa es la cuenta de a quiénes les puede dar. Aquí recibe: prueba con la bolsa A+ y mira qué marcas chocan.',
    'Esas son las bolsas sin Rh. Pero prueba la A− o la B−: su letra también es una marca que el paciente no tiene.',
    null]],
  ['Mira las marcas de cada bolsa: todas deben estar en {B, Rh}. Revisa si entró una con A o si quedó afuera otra que cabe.'],
  ['Cuenta los tipos encendidos en la red, con el propio paciente incluido. Muévelo hasta que sean cuatro.', [
    'Ese paciente solo puede recibir de O− y de su mismo tipo. Llévalo ahí y cuenta los tipos encendidos.',
    null,
    'Cuatro son los tipos que le sirven, no sus marcas. Las marcas posibles son A, B y Rh: mira cuáles tiene el paciente.']],
]);
xpAvisa('alg-0c', [
  ['Mira qué tapas siguen cerradas: para ver el conjunto completo tienen que estar prendidas las tres luces.', [
    'Esas son las luces, no los colores. Cada color es una combinación: también cuentan las mezclas y el negro.',
    'Ahí sumaste prendida y apagada de cada luz. Pero cada estado de una luz se combina con todos los de las otras.',
    null]],
  ['Mira los dos círculos de luz: la polilla debe estar dentro del rojo y, a la vez, dentro del verde.', [null,
    'Mira las zonas de un solo color: ahí llega la roja o llega la verde, pero no ambas. Se piden las dos a la vez.',
    'Esas son las zonas donde llega al menos alguna luz. Aquí la palabra es «y»: revisa en cuáles se cumplen ambas.']],
  ['Para estar en R y en V deben estar prendidas la roja y la verde. Después mira cuál luz convierte la mezcla en blanco.', [
    'Con la roja y la verde prendidas, abre y cierra la tapa azul: el color cambia y sigue estando en R y en V.',
    null,
    'Esos son los colores que llevan roja o verde. El símbolo ∩ pide que estén prendidas ambas.']],
  ['Mira qué luces le llegan a la polilla: debe recibir la roja y salirse por completo de la verde.', [
    'Eso describe el cruce, donde llegan las dos luces. Al restar V, justo esa parte se quita.',
    null,
    'Eso es la resta al revés, V − R: verde sin roja. Mira cuál conjunto está escrito primero.']],
  ['Revisa que el filtro sea el verde y que haya pasado por todas las tarjetas, hasta la última.', [
    'El blanco lleva las tres luces prendidas. Mira si entre ellas hay verde: con el filtro verde, ¿brilla o se apaga?',
    'El amarillo sale de juntar roja y verde. Mira su tarjeta debajo del filtro verde: ¿qué luz deja pasar?',
    null]],
  ['Deja prendida la azul. De la roja y la verde, △ pide que esté una sola: mira cuántas de esas dos tienes.', [
    'El blanco tiene prendidas la roja y la verde a la vez. El símbolo △ deja afuera lo que está en ambas.',
    null,
    'Con solo la azul, el color no está en R ni en V. Para △ hace falta estar en alguno de los dos.']],
  ['Mira los tres círculos: la polilla debe estar dentro del rojo y del azul, y por fuera del verde.', [
    'Para ver blanco tienen que llegar las tres luces. En esta zona hay una que no llega: ¿cuál?',
    null,
    'Ese color sale de juntar verde y azul. Aquí la verde no llega: mira qué luces sí tocan a la polilla.']],
  ['Lee cuántas baldosas hay encendidas. Si son más de 24, los cuadros deben cruzarse más. Si son menos, sepáralos.', [
    'Con ese cruce quedarían 28 encendidas. Compara 16 + 16 con las 24 que hay: lo que sobra se contó dos veces.',
    null,
    'Con ese cruce quedarían solo 20 encendidas. Cuenta en el dibujo las baldosas donde se enciman las dos luces.']],
  ['La suma directa solo es cierta si ninguna baldosa recibe las dos luces. Mira si todavía hay cruce.', [
    'Esa cuenta suma 16 + 12 como si no hubiera cruce. Al empezar sí lo hay, y esas baldosas quedaron contadas dos veces.',
    null,
    'Esas son solo las baldosas del cruce. La pregunta es por todas las encendidas: las del cruce y las demás.']],
  ['Mira cuántas fotos quedan sin ninguna luz: deben ser 5. Corre la cinta verde hasta que se vean esas cinco libres.', [
    'Esa cuenta hace que las 40 fotos lleven alguna luz. Hay 5 sin ninguna: quítalas del total antes de comparar.',
    null,
    'Esas son las fotos que no usan ninguna luz. Busca en las cintas el tramo donde la roja y la verde se enciman.']],
]);
;
//#archivo js/explora-ari-avisos-operar.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «operar» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-operar-1', [
  ['La cuerda sigue: quedan nudos sin mirar. Llega hasta el último y fíjate si cada uno es de una clase nueva.', [
    'Esos son todos los nudos de la cuerda. En un conjunto, una clase repetida no vuelve a entrar.',
    null,
    'Con esa cuenta, alguna clase entró más de una vez. Cuenta solo los dibujos distintos que quedaron en el conjunto.']],
  ['Mira cuántas mazorcas quedaron fuera del paquete: deben ser siete sueltas, con un solo paquete completo.', [
    'Esas son todas las mazorcas. En los dieces cada nudo ya vale diez: ahí se anotan los paquetes.',
    'Esas son las mazorcas sueltas, y van en los unos. En los dieces se anota lo que está empacado.',
    null]],
  ['Mira cuántas barras encierra el lazo. Una placa vale cien: ¿cuántas barras de diez hacen falta para igualarla?', [
    'Ahí escribiste el 13 completo en medio del número. En cada puesto cabe una sola cifra: cambia barras por una placa.',
    null,
    'Ahí las placas siguen siendo las del comienzo. ¿A dónde fueron las diez barras que encerraste?']],
  ['Lee las cifras de 240 de izquierda a derecha y compara cada una con los nudos de su puesto.', [null,
    'Un nudo ahí valdría uno, y la cuerda diría 241. Mira la última cifra de 240.',
    'Diez nudos en los unos se cambian por un nudo en los dieces. Mira qué dice la última cifra de 240.']],
  ['Lee cómo se nombra el número que tienes ahora. El 4 debe quedar en el puesto donde vale cuarenta.', [
    'Ese número se lee «mil doscientos cuarenta»: se perdió un puesto. Falta un cero que guarde el lugar de los cientos.',
    null,
    'Ahí el 4 cayó en los cientos y se lee «cuatrocientos». Busca el puesto donde vale cuarenta.']],
  ['Compara primero los cientos de las dos cuerdas. Si empatan, deciden los dieces. Usa los menos que alcancen para ganar.', [
    'Con esos cientos las dos cuerdas empatan en el primer puesto. Mira los dieces: arriba hay 8 y abajo, 0.',
    null,
    'Con tantos sí gana, pero se piden los menos posibles. Ve quitando nudos mientras siga siendo mayor.']],
  ['Ubica el tramo que va de 2 000 a 3 000. Mira cuánto vale cada marca y cuántas hacen falta para avanzar 700.', [
    'Con ese valor, los diez pasos no alcanzarían para ir de 2 000 a 3 000. Reparte esa distancia entre los pasos.',
    'Eso es lo que hay entre dos números escritos. En medio hay marcas que parten ese tramo en pasos más cortos.',
    null]],
  ['Compara las dos distancias: a la posada 300 y a la 400. Busca el primer punto donde la de atrás ya no gana.', [null,
    'Desde ahí sí se va a 400, pero no es el primero. Devuélvete un poco y mira si otro punto también va.',
    'Ese queda muy cerca de 400, pero antes de él hay otros que también van. Devuélvete hasta el primero.']],
  ['Busca un número que por la decena suba a 350, pero que no llegue a la mitad del camino entre 300 y 400.', [null,
    'Ahí redondeaste dos veces: primero a 350 y luego otra vez. Mira solo el 348 en el camino: ¿alcanza a llegar a la mitad?',
    'Eso es redondear a la decena. A la centena hay que terminar en una de las dos marcas de cien, no en medio del camino.']],
  ['Lee a cuántos metros queda tu línea de la ciudad. Prueba las marcas de cien de abajo y de arriba y compara.', [
    'Esa marca queda por encima de la ciudad. Mide cuánto falta hasta ella y compáralo con la marca de cien de abajo.',
    'Ahí redondeaste a los miles. La centena más cercana es una marca de cien en cien: hay varias entre 2 000 y 3 000.',
    null]],
]);
xpAvisa('ari-operar-2', [
  ['Lee la ventana de la máquina: debe marcar 60. Mira cuánto sube el número con cada diente de la rueda del medio.', [
    'Con tantos dientes de esta rueda pasarías de 60, porque aquí cada diente no vale uno. Mira cuánto subió con el primero.',
    null,
    'Con esos dientes la rueda da la vuelta entera y pasa una centena. Mira cuánto vale cada diente y cuántos caben en 60.']],
  ['Cuenta los dientes que has girado en las unidades: tienen que ser los siete que vas a sumar.', [
    'Esas eran las decenas del comienzo. Mira qué hizo su rueda cuando las unidades pasaron de 9 a 0.',
    'Ese es el número que sumas, y va en las unidades. Las decenas solo se mueven cuando la otra rueda da la vuelta.',
    null]],
  ['Quedan columnas sin resolver. Sigue hacia la izquierda hasta las centenas y mira qué se anota encima de cada una.', [
    'Mira la primera columna: 4 + 8 pasa de 9. En un puesto cabe una sola cifra, así que algo se va a la columna siguiente.',
    'Contaste solo la primera vez. Revisa las decenas: súmalas junto con la que llegó de las unidades.',
    null]],
  ['Revisa las dos perillas: tiene que haber una barra rota y siete cubitos afuera.', [null,
    'Esos son los cubitos que salen de la barra. ¿Y los que ya estaban sueltos antes de romperla?',
    'Ahí la barra rota contó como un solo cubito. Al romperla se vuelve diez pedazos sueltos.']],
  ['Quedan columnas sin resolver. Sigue hacia la izquierda y mira cómo cambian las cifras de arriba.', [
    'Ese cero es el del comienzo. Al romper una centena llegan decenas a ese puesto: mira la cifra que se escribe encima.',
    null,
    'Esas son las que llegan al romper la centena. Pero las unidades también pidieron ayuda, y salió de ahí mismo.']],
  ['Mira el tramo que vas quitando: tiene que medir 37. Lo demás de la cinta es la otra parte.', [
    'Suma 37 y 65: se pasa de 92. Ese 5 salió de voltear la columna y hacer 7 − 2.',
    null,
    'Suma 37 y 45: no alcanza a llenar la cinta de 92. Compara con el largo de la parte que quedó.']],
  ['Mira en qué año vas: los saltos deben llegar justo hasta 1642.', [null,
    'Ese 1 salió de hacer 3 − 2, con la columna volteada. Junta mejor los saltos: hasta 1630 y de ahí a 1642.',
    'Con esos años habría nacido en 1603. Suma solo los dos saltos que muestra la recta.']],
  ['Saltaste 100 y solo querías sumar 92. Devuélvete exactamente lo que hay de diferencia entre los dos.', [
    'Ahí sumaste lo que sobraba en vez de devolverlo. Si el salto fue más largo que 92, ¿hacia dónde hay que ir?',
    'Ese es el punto donde caíste al saltar 100. Falta corregir, porque el salto debía ser más corto.',
    null]],
  ['Pon las dos partes una tras otra y compáralas con la cinta del 72: mira si queda un hueco o si se pasan.', [
    'Ese es el todo de donde se partió. Suma de verdad las dos partes: 6 + 4 en las unidades y luego las decenas.',
    null,
    'Sumaste bien las decenas, 4 + 3, pero 6 + 4 completa otra decena. ¿Dónde quedó?']],
  ['Mira hasta dónde llegan los saltos: el cofre se llena en 1 250. Para en los números redondos, 900 y 1 000.', [null,
    'Prueba sumando: 875 más eso da 1 350, y el cofre es de 1 250. Al restar faltó descontar la centena que se rompió.',
    'Prueba sumando: 875 más eso da 1 300 y se pasa. Ese 2 salió de voltear las decenas, 7 − 5.']],
]);
xpAvisa('ari-operar-3', [
  ['Lee cuántos nidos llevas: tienen que ser 20. Cada fila que agregas suma otros cinco.', [
    'Esos son los nidos que faltan después de la primera fila, no las filas. ¿De a cuántos nidos se agregan?',
    'Esos son los nidos de cada fila. Con esa cantidad de filas tendrías 25: cuenta cuántas veces se suma el 5.',
    null]],
  ['Revisa las dos perillas: una dice cuántas filas hay y la otra, cuántos nidos lleva cada fila.', [
    'Ahí sumaste 5 + 7, que son solo dos orillas del rectángulo. Faltan todos los nidos de adentro.',
    null,
    'Ahí pusiste las cifras una junto a otra. Cuenta de siete en siete, una vez por cada fila.']],
  ['Cuenta las columnas del pedazo de la izquierda: tienen que ser diez. A la derecha queda el resto del 14.', [null,
    'Ese total es 60 + 4: contaste el pedazo de la derecha como si tuviera una sola fila. ¿Cuántas filas tiene?',
    'Ese total es 60 + 14. Al segundo pedazo no le toca el 14 completo: mira cuántas columnas y cuántas filas tiene.']],
  ['Mira cuánto vale ahora cada cifra: por cada cero de 100, las cifras se corren un puesto.', [
    'Eso es 36 por 10: las cifras se corrieron un solo puesto. Cuenta los ceros de 100.',
    'Eso es 36 por 1 000: las cifras se corrieron de más. Cuenta los ceros de 100.',
    null]],
  ['Revisa los dos cortes: el 35 se parte en 30 y 5, y el 12, en 10 y 2. Tienen que quedar cuatro pedazos.', [
    'Eso suma solo 300 y 10, dos de los cuatro pedazos. Mira los otros dos, los de las esquinas cruzadas.',
    null,
    'Eso es 30 por 12: quedó por fuera la franja del 5. Suma también sus dos pedazos.']],
  ['Faltan renglones por escribir. Baja la perilla hasta que aparezca la suma de los dos.', [
    'Eso es 47 por 2. Pero ese 2 está en las decenas de 26: mira qué lleva al final el segundo renglón.',
    null,
    'Eso es 47 por 10 y 20 más. El renglón es por 20: ese 20 multiplica al 47 completo, no se suma al final.']],
  ['Mira cuáles dos números se multiplican primero: el 2 tiene que quedar pegado al 5.', [null,
    'Eso es solo 5 por 13. Todavía falta multiplicar por el 2.',
    'Ahí sumaste los tres números. Entre ellos hay puntos de multiplicar: empieza por el 5 y el 2.']],
  ['Mira el pedazo de la derecha: todavía hay filas con sus 5 nidos sin contar.', [
    'Ahí solo una fila puso sus 5 nidos. Mira cuántas filas tiene el pedazo de la derecha.',
    'Ahí sumaste un nido por cada fila del segundo pedazo. Cuenta cuántas columnas tiene ese pedazo.',
    null]],
  ['Revisa los dos cortes: el 28 se parte en 20 y 8, y el 14, en 10 y 4. Tienen que quedar cuatro pedazos.', [null,
    'Eso suma solo 20 por 10 y 8 por 4. Mira el dibujo: hay otros dos pedazos sin contar.',
    'Eso es 28 por 4. Falta la parte más grande del mosaico, la que corresponde al 10.']],
]);
xpAvisa('ari-operar-4', [
  ['Cuenta las filas cerradas: cada una es una semana y tienen que ser cuatro.', [null,
    'Ahí sumaste 4 + 7. Cada una de las cuatro filas tiene siete días: cuenta fila por fila.',
    'Ahí pusiste el 4 y el 7 juntos, como cifras. Cuenta los días que hay dentro de las filas cerradas.']],
  ['Mira los panes que quedan afuera y compáralos con las seis mesas: ¿alcanza para dar otro a cada una?', [
    'Si sobraran tantos, cada mesa podría recibir otro pan. Sigue repartiendo y mira qué queda.',
    'Ese es el número de mesas. Si sobraran tantos panes, todavía alcanzaría para otra ronda completa.',
    null]],
  ['Mira los días sueltos: mientras haya siete o más, todavía se puede cerrar otra semana.', [null,
    'Con uno suelto, el mes habría tenido 22 días. Cierra todas las semanas y mira qué queda afuera.',
    'Si quedaran siete, con ellos se cierra otra semana. Lo que sobra siempre es menos que una semana.']],
  ['Revisa las dos perillas: una son los grupos de 8 que salieron y la otra, lo que quedó por fuera.', [
    'Esos son solo los cinco grupos de ocho. Al número también le pertenece lo que quedó por fuera.',
    null,
    'Ahí sumaste 8 + 5 + 3. El 5 dice cuántos grupos de ocho hay: arma los grupos y después agrega lo que sobró.']],
  ['La división no ha terminado: quedan cifras de 854 por bajar. Sigue hasta el último paso.', [
    'Con una cifra, el cociente sería 9 como mucho, y 7 por 9 es 63. Queda muy lejos de 854.',
    'Con dos cifras, lo más grande es 99, y 7 por 99 es 693. Todavía no llega a 854: mira si el 7 cabe en las centenas.',
    null]],
  ['Mira cuánta gente sigue en la orilla. Pide barcas hasta que no espere nadie, sin que sobre una barca vacía.', [
    'Con esas barcas cruzan 45. Mira la orilla: todavía hay gente esperando, y también tiene que cruzar.',
    null,
    'Con esas, una barca se iría vacía. El 7 son las personas que no cupieron en las barcas llenas: ¿cuántas barcas ocupan?']],
  ['La división no ha terminado. Baja cifra por cifra y mira qué se escribe arriba cada vez, aunque el 6 no quepa.', [
    'Comprueba: 6 por 13 es 78, muy lejos de 618. Se saltó un paso: mira qué pasa al bajar el 1.',
    'Comprueba: 6 por 130 es 780, más que 618. Mira en cuál de los pasos el 6 no cabe: ahí va el cero.',
    null]],
  ['Gira solo los días que sobran después de quitar las 14 semanas. Cada semana completa te deja en el mismo día.', [
    'Eso pasaría si 100 fuera un número exacto de semanas. Mira los días que sobran después de las 14.',
    null,
    'Mira cuántos días sobran y desde dónde los cuentas. Hoy, jueves, todavía no cuenta: el primero que pasa es el viernes.']],
]);
xpAvisa('ari-operar-5', [
  ['Cuenta las cajas llenas: tienen que ser cuatro, cada una con seis tarjetas.', [null,
    'Ahí sumaste 4 + 6: una cosa son cajas y otra, tarjetas. Cuenta las tarjetas que hay dentro de todas las cajas.',
    'Ahí pusiste el 4 y el 6 juntos, como cifras. Cuenta de seis en seis, una vez por caja.']],
  ['Cuenta las cajas que pusiste: tienen que ser cinco. Las sueltas no se tocan.', [
    'Ahí sumaste 8 + 5 primero y armaste trece cajas de 3. Mira el dibujo: las 8 sueltas no están en cajas.',
    null,
    'Ahí sumaste 8 + 5 + 3. El 5 dice cuántas cajas de 3 hay: cuenta primero las tarjetas que van en ellas.']],
  ['La cuenta no ha terminado: baja la perilla hasta que quede un solo número y mira qué se resuelve en cada renglón.', [
    'Ese resultado sale si haces todo en fila y multiplicas al final. El 2 solo multiplica al 3 que tiene al lado.',
    'Ahí juntaste 10 + 6 y restaste todo. Solo el 10 lleva el menos: después de multiplicar, ve de izquierda a derecha.',
    null]],
  ['Mira qué números quedan dentro de los paréntesis: solo deben abrazar el 5, el menos y el 3.', [
    'Eso da sin mirar los paréntesis: 40 − 3 + 1. Resuelve primero lo que está abrazado y deja ahí un solo número.',
    null,
    'Ahí el 8 multiplicó también al 1. Mira dónde se cierra el paréntesis: el 1 quedó afuera.']],
  ['Cuenta los anillos de un lado del cuadro: tienen que ser seis, y seis también hacia arriba.', [
    'Eso es 6 por 2, dos filas de seis. Mira el cuadro: tiene tantas filas como anillos hay en cada lado.',
    null,
    'Ahí pusiste el 6 y el 2 juntos, como cifras. El 2 pequeño dice cuántas veces aparece el 6 multiplicando.']],
  ['Mira qué queda por resolver y en qué orden: paréntesis, exponente, por, y al final más y menos de izquierda a derecha.'],
  ['Cuenta las empanadas de la compra: tienen que ser tres, además del jugo.', [
    'Ahí se restaron las empanadas y se sumó el jugo. El jugo también se paga: junta todo el gasto antes de restar.',
    'Eso es lo que gastaste. La pregunta es por lo que vuelve a tu mano del billete de 10 000.',
    null]],
  ['Cuenta las tarjetas que llegaron: tienen que ser cinco, después de que ya salieron 8.', [
    'Ahí las 5 que llegaron se restaron junto con las 8. Mira la escena: las que llegan, ¿agrandan o achican el montón?',
    'Ahí sumaste también las 8 que salieron. Mira cuántas quedaron antes de que llegaran las otras.',
    null]],
  ['La cuenta no ha terminado: baja la perilla hasta que quede un solo número. Mira qué se resuelve primero.', [null,
    'Ahí se quitaron las 6 de ayer, pero las 2 de hoy se sumaron. Las dos cantidades se fundieron: van juntas.',
    'Ahí multiplicaste 3 por 5 antes de elevar al cuadrado. El exponente es solo del 5: arma primero un tablero.']],
]);
;
//#archivo js/explora-ari-avisos-divisibilidad.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «divisibilidad» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-divisibilidad-1', [
  ['Cuenta los cántaros de una fila completa: tienen que ser ocho. Los que no llenan fila quedan sueltos.', [
    'Esas son las filas completas que salieron, el cociente. La pregunta es por los que quedaron por fuera.',
    null,
    'Si quedaran ocho sueltos, con ellos se arma otra fila. Mira los que no alcanzan a llenarla.']],
  ['Mira la última fila: si está incompleta, todavía sobran. Si ya no sobra ninguno, revisa que no hayas quitado de más.', [
    'Con esos cántaros todavía quedan algunos sueltos al final. Arma filas de 6 y míralo.',
    'Ahí quitaste tantos cántaros como filas hay. Lo que se quita son los sueltos de la última fila.',
    null]],
  ['Cuenta los pedazos que caben en la hora: tienen que ser cinco, todos iguales y sin que sobre nada.', [
    'Ese es el número de momentos. Si cada uno durara 5 minutos, saldrían muchos más de cinco pedazos.',
    'Con pedazos de ese largo salen seis, uno más de los que se piden. ¿El pedazo debe ser más largo o más corto?',
    null]],
  ['Todavía puede haber parejas sin mirar. Sigue agregando filas mientras el primer número sea menor que el segundo.', [
    'Esas son las parejas. En cada una hay dos números que dividen a 24: cuéntalos por separado.',
    null,
    'En esa cuenta faltan divisores. Prueba con 1, 2, 3 y sigue, sin saltarte ningún número de filas.']],
  ['Mira si la caravana ya pasó el km 50. Si pasó, revisa que el campamento anterior quedara antes de la ciudad.', [
    'Ese campamento queda antes de la ciudad: todavía no la pasan. ¿Dónde duermen la noche siguiente?',
    null,
    'Ahí sumaste 14 desde la ciudad. Los campamentos se cuentan desde la salida, de 14 en 14.']],
  ['Lee cada frase con 360 = 6 · 60 al lado. El número que cabe justo en el otro es el divisor. El que lo contiene, el múltiplo.'],
  ['Tu tira debe ser más larga que la de 20 y quedar cubierta con copias enteras de 20, sin que sobre un pedazo.', [
    'El 5 cabe justo en 20, así que es divisor. Un múltiplo se arma al revés: repitiendo el 20.',
    'Mide el 30 con tiras de 20: cabe una y sobra un pedazo de 10. Tiene que quedar cubierto justo.',
    null]],
  ['Sigue agregando filas hasta que las filas y las columnas sean iguales: después, las parejas se repiten volteadas.', [
    'Que 100 sea más grande que 60 no le da más divisores. Cuenta los que aparecen en las parejas que encontraste.',
    'Esa es la cuenta de 60. Con 100 fallan varios: prueba 3 y 6 filas y mira si queda exacto.',
    null]],
]);
xpAvisa('ari-divisibilidad-2', [
  ['Lee el total: seis cajas son 60 libros. Los sueltos deben completar lo que le falta a 67.', [
    'Esa cifra cuenta las cajas completas de diez. Mira los libros que están fuera de las cajas.',
    null,
    'Cada cifra cuenta algo distinto: una, las cajas, y la otra, lo que no cabe en ellas. Búscalas en el dibujo.']],
  ['Lee entre cuáles números es divisible ahora: deben aparecer el 2 y el 5 a la vez, no uno solo.', [null,
    'Con esa cifra se parte entre 2, pero al repartir entre 5 sobran dos libros. Tiene que servir para ambos.',
    'Con esa cifra se reparte entre 5, pero el número queda impar y entre 2 sobra un libro.']],
  ['Mira la suma de las tres cifras: tiene que llegar justo a un múltiplo de 9. Ahora mira cuánto le falta o le sobra.', [
    'Con esa cifra la suma da 15, que es múltiplo de 3 pero no de 9. Compárala con la tabla del 9.',
    null,
    'Que la cifra sea 9 no basta: la suma quedaría en 21. Lo que debe ser múltiplo de 9 es la suma completa.']],
  ['Mira la cola: los libros deben quedar en columnas completas de 4. Quita solo los sueltos, ninguno más.', [
    'Ese número es par, pero la cola tiene 50 libros. Arma columnas de 4 con ellos y mira si sobran.',
    null,
    'Ese número es impar: ni siquiera se parte en dos partes iguales. Mira cuántos sueltos había en la cola.']],
  ['Pasa las dos puertas: el número tiene que ser par y la suma de sus cifras, múltiplo de 3. Mira cuál falla y avanza.', [
    'Sus cifras suman 9, así que pasa la puerta del 3. Mira la otra: ¿termina en cifra par?',
    'Es par, así que pasa la primera puerta. Pero sus cifras suman 10: revisa la puerta del 3.',
    null]],
  ['Mira la balanza: de un lado van las cifras 7 y 4, y del otro, la que falta y el 3. La diferencia debe quedar en 0.', [
    'Con esa cifra un lado suma 7 y el otro, 11. La balanza sigue inclinada: ¿a qué lado le falta peso?',
    'Esa cifra no pesa nada: ese lado se queda solo con el 3, contra 11 del otro.',
    null]],
  ['Mira la suma de las dos cifras: tiene que ser múltiplo de 3. Cambia la decena y sigue la suma, no el final.', [
    'Suma sus cifras: 2 + 3 = 5. Al armar grupos de 3 quedan sueltos, aunque el número termine en 3.',
    'Suma sus cifras: 4 + 3 = 7. Terminar en 3 no alcanza: mira si 7 está en la tabla del 3.',
    null]],
  ['Lee cuánto sobra al dividir la suma entre 11. Mueve el vigilante hasta que no sobre nada.', [
    'Con esa cifra la suma se queda en 130, que termina en 0 pero no está en la tabla del 11: mira cuánto sobra.',
    null,
    'Eso es lo que sobra al dividir 130 entre 11. La cifra debe ser lo que falta para llegar al siguiente múltiplo.']],
]);
xpAvisa('ari-divisibilidad-3', [
  ['Todavía puede haber parejas sin mirar. Agrega filas mientras el primer número sea menor que el segundo.', [null,
    'Esos son los divisores uno por uno. Aquí se cuentan las parejas: cada rectángulo trae dos divisores.',
    'El 9 es uno de los divisores de 18. Cuenta cuántos rectángulos distintos armaste, no sus medidas.']],
  ['Mira si las baldosas se arman en más de una fila sin que sobre. Si se puede, es compuesto: sube al siguiente.', [
    'Es impar, pero pon 25 baldosas: salen cinco filas iguales. Un primo solo deja armar la fila única.',
    'Es impar, pero está en la tabla del 3: pon 27 baldosas y mira en cuántas filas se acomodan.',
    null]],
  ['Mira si el múltiplo donde caíste ya estaba tachado por el 2, el 3 o el 5. Si lo estaba, salta otra vez.', [
    'Ese es par: el 2 ya lo había tachado. Busca uno donde todos los factores sean 7 o más.',
    'Ese termina en 5: el 5 ya lo había tachado. Busca uno que no esté en las tablas del 2, 3 ni 5.',
    null]],
  ['Compara el cuadrado con 113: mientras quepa, hay que probar ese primo. Busca el último que todavía cabe.', [null,
    'Lleva el lado hasta ahí: 11 por 11 da 121. Compara ese cuadrado con 113.',
    'Esa es casi la mitad de 113, y además es par, no primo. No hace falta ir tan lejos: mira hasta dónde cabe el cuadrado.']],
  ['La escalera no ha llegado a 1. Sigue dividiendo entre el primo más pequeño que divida justo.', [
    'Esos son los primos distintos. Mira la columna de la derecha: hay uno que salió más de una vez.',
    null,
    'La escalera llega a 1 antes de dar tantos pasos. Cuenta los números que quedaron en la columna de la derecha.']],
  ['Lee el producto de las torres: tiene que dar 300. Si se pasa, quita ladrillos. Si falta, mira por cuánto.', [
    'Con ese solo ladrillo quedaría por armar 300 ÷ 5 = 60, y 60 todavía se divide entre 5.',
    null,
    'Con tantos, solo los cincos ya darían 125. Mide 300 con pedazos de 125: ¿cabe justo?']],
  ['Lee cuántos ladrillos sobran. Sigue agregando filas hasta que no sobre ninguno.', [
    'En esas filas caben 90 ladrillos y sobra 1. Prueba con primos más grandes.',
    null,
    'En esas filas caben 90 ladrillos y sobra 1. Además, si el 3 no sirve, el 9 tampoco: prueba primos.']],
  ['Lee cuánto sobra con esa llave: el candado abre cuando 221 se divide sin que sobre nada.', [
    'Con esa llave sobran 4: 7 por 31 es 217. Prueba con el siguiente primo.',
    'Con esa llave sobra 1: 11 por 20 es 220. Muy cerca, pero el candado pide que quede justo.',
    null]],
]);
xpAvisa('ari-divisibilidad-4', [
  ['Mira si la vara cubre los 35 pasos sin que sobre. Si cubre justo, prueba si hay otra más larga, sin llegar al 35.', [
    'Esa vara sí mide justo, pero hay una más larga que también lo hace. Pruébala en la figura.',
    null,
    'Esa vara cabe dos veces, que son 30, y sobran 5 pasos. Tiene que cubrir los 35 justos.']],
  ['Mira las dos cuerdas a la vez: la vara debe cubrir las dos sin que sobre, y ser más larga que 4.', [
    'Esa vara deja un pedazo de 2 en las dos cuerdas: 6 por 5 es 30 y 6 por 9 es 54.',
    'Esa vara mide justo la de 56, pero en la de 32 cabe cuatro veces y sobra un pedazo.',
    null]],
  ['Mira los dos bordes del patio: las baldosas deben terminar justas en los dos. Después prueba si hay otra más grande.', [
    'Esa baldosa cubre todo, pero es la del comienzo. Agrándala y mira si otra también cubre los dos bordes.',
    null,
    'Esa baldosa termina justa en el borde de 30, pero en el de 50 sobra una franja de 5.']],
  ['Revisa si sobran higos o panes. Si no sobra nada, prueba si todavía alcanza para más canastas iguales.', [null,
    'Los panes se reparten bien, pero los higos no: 32 entre 5 deja 2 sueltos.',
    'Los higos se reparten bien, pero los panes no: 20 entre 8 deja sueltos. Tienen que salir justos los dos.']],
  ['Compara las dos listas primo por primo. Los que están en ambas van al centro. A cada lado, lo que quedó sin pareja.'],
  ['Todavía queda rectángulo sin cubrir. Recorta otra vez el cuadrado más grande que quepa en lo que queda.', [
    'Esa medida cubre todo, pero no es la más grande que lo logra. Mira el tamaño del cuadrado que llena la última tira.',
    null,
    'Ese cuadrado sale en el camino, pero deja una tira sin cubrir. Sigue recortando en esa tira.']],
  ['Busca la vara más larga que mide las dos cuerdas. Si es mayor que 1, comparten algo: estira un poco más.', [
    'Ese largo es par y 20 también: la vara de 2 mide justo las dos cuerdas.',
    null,
    'La vara de 4 mide justo las dos: 28 es 7 · 4 y 20 es 5 · 4. Todavía comparten algo.']],
  ['Mira si la vara mide las dos cuerdas sin que sobre. Si lo hace, sigue: puede haber otra más larga.', [
    'Esa vara mide las dos, pero no es la más larga. Con ella salen 6 y 10 pedazos: ¿esos números comparten algo?',
    null,
    'Esa vara es más larga que las dos cuerdas: no cabe en ninguna. Ese número es un múltiplo de los dos, no un divisor.']],
  ['Todavía queda pantalla sin cubrir. Sigue recortando el cuadrado más grande que quepa en lo que queda.', [
    'Esa medida divide a los dos lados, pero hay otra más grande que también. Mira el cuadrado que llena la última tira.',
    null,
    'Ese cuadrado sale en el camino, pero en el lado de 1 080 cabe cuatro veces y deja una tira. Sigue recortando.']],
]);
xpAvisa('ari-divisibilidad-5', [
  ['Cuenta cuántas veces ha pasado el planeta por la salida: tienen que ser tres vueltas, sin pedazos de más.', [
    'En ese año completa apenas la segunda vuelta. Súmale el tiempo de otra.',
    null,
    'En ese año ya pasó por la salida y va más adelante. Cuenta de 14 en 14 desde cero.']],
  ['Mira a los dos planetas: tienen que estar en la salida al mismo tiempo, y es la primera vez después del año 0.', [
    'Ahí sumaste 8 + 10. En ese año ninguno de los dos está en la salida: lleva el tiempo hasta ahí y míralo.',
    null,
    'En ese año sí coinciden, pero ya se habían encontrado antes. Devuelve el tiempo y busca la primera cita.']],
  ['Mira dónde terminan los dos trenes. Añade vagones de 21 hasta que el final también caiga en un vagón entero de 14.', [
    'Ahí sumaste 14 + 21. Un tren de ese largo no se arma solo con vagones de 14, ni solo con los de 21.',
    null,
    'Ese es 14 por 21. Sirve a los dos, pero antes hay otro largo donde ya terminan juntos: el 14 y el 21 comparten el 7.']],
  ['Mira las dos marcas: deben estar arriba a la vez. Fíjate si pasaron dientes para vueltas enteras de las dos ruedas.', [
    'Esas son las vueltas de la rueda grande. La pequeña tiene menos dientes: ¿da más vueltas o menos?',
    null,
    'Esos son los dientes que pasan, no las vueltas. Cada vuelta de la pequeña gasta 10 dientes.']],
  ['Compara tu número con las torres de 18 y de 60: debe contener las dos y no llevar ladrillos de más.', [
    'Con ese solo ladrillo alcanza para el 60, pero no para el 18. Mira la torre de 3 del 18.',
    null,
    'Ahí juntaste los ladrillos de 3 de los dos números. Basta con la torre más alta: la otra ya cabe en ella.']],
  ['Mira qué plato pesa más. El producto 21 · 6 debe igualar a 3 por tu número: súbelo si el derecho está liviano.', [
    'Ahí sumaste 21 + 6. Haz la prueba: 3 por 27 da 81, y en el otro plato hay 126.',
    null,
    'Ahí multiplicaste 21 por 3. Con ese número el plato derecho pesa 189, contra 126 del otro.']],
  ['Pregunta en cada caso: ¿se reparte algo que ya hay, o se espera a que dos cosas coincidan? Repartir usa divisores.'],
  ['Mira los minutos que han pasado: deben ser un salto entero de cada bus, y la primera vez que los dos están en la parada.', [
    'Ahí sumaste 8 + 20 minutos. A esa hora no llega ninguno de los dos: mueve el tiempo y míralo.',
    null,
    'Ahí multiplicaste 8 por 20 minutos. A esa hora coinciden, pero ya se habían encontrado antes.']],
  ['Mira dónde terminan los dos trenes. Añade vagones de 15 hasta que el final también caiga en un vagón entero de 12.', [
    'Ahí sumaste 12 + 15. Un tren de ese largo no se arma solo con vagones de 12, ni solo con los de 15.',
    null,
    'Ese es 12 por 15, el que el problema puso en duda. El 12 y el 15 comparten un 3: busca un final común más corto.']],
  ['Mira a Júpiter y a Saturno: tienen que estar los dos en la salida, por primera vez después del año 0.', [
    'Ahí sumaste 12 + 30. En ese año Júpiter va por la mitad de una vuelta y Saturno tampoco está en la salida.',
    null,
    'Ese es 12 por 30. En ese año coinciden, pero no es la primera vez: devuelve el tiempo y busca una cita anterior.']],
]);
;
//#archivo js/explora-ari-avisos-signos.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «signos» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('ari-signos-1', [
  ['Fíjate en el número que señala el mercurio en la escala de Celsius. Esa escala crece hacia abajo, al revés que la de hoy.', ['Ese número es el de la escala vieja. La de hoy cuenta desde el hielo hacia arriba: mide cuánto hay del hielo al mercurio.', 'Si juntas ese número con 85 te pasas de 100, que es toda la escala. Mira las decenas al restar.', null]],
  ['La raya es el 0. Cuenta los metros desde ella hacia abajo, dentro del agua.', ['Quizá miraste cuál número es mayor. Bajo la raya eso no mide la hondura: compara cuánto hay desde la raya hasta cada animal.', null, 'Los dos están bajo la raya, pero no a los mismos metros. Compara qué tan lejos de ella nada cada uno.']],
  ['El menos dice de qué lado del 0 va la ficha. Desde el 0, cuenta los pasos marca por marca.', ['Restaste 6 − 3, como si los dos números estuvieran del mismo lado. El 0 queda en medio: hay camino a ambos lados.', 'Esas son las marcas que hay desde el 0. La pregunta arranca en el 3, que está al otro lado.', null]],
  ['Mira los dos bordes del lazo: tiene que entrar hasta el último número pedido, a la izquierda y a la derecha.', ['Contaste los positivos y los negativos. Mira el centro del lazo: ahí hay otro número que también quedó adentro.', null, 'Esos son los de un solo lado. El lazo también encerró números al otro lado y en el centro.']],
  ['Su mercurio debe quedar más abajo que el de una noche y más arriba que el de la otra. Compara las tres alturas.', ['Una noche de −5 es menos fría que −6: el mercurio quedaría por encima de los dos termómetros.', null, 'Ese número está por encima de cero: sería una noche mucho más templada. Las otras dos están bajo cero.']],
  ['Cada menos da una media vuelta. Cuenta cuántos hay en la expresión y compáralos con los que ya leíste.', [null, 'Eso pasa cuando las medias vueltas se cancelan todas por parejas. Cuenta los menos: ¿alguno se queda sin pareja?', 'Tener tres menos no triplica la distancia: cada uno solo pasa el disco al otro lado. Mira si se aleja del 0 al girar.']],
  ['Recuerda cuántos pasos había del campamento al trineo al empezar. Al otro lado debe quedar un paso más lejos.', ['Ese número está a la derecha y más cerca del campamento que antes. Se pide el lado izquierdo y más lejos.', 'Ahí el trineo queda más cerca del campamento que en 3. Cuenta los pasos hasta el 0, no mires solo el signo.', null]],
  ['Busca la bandera en la recta: está al otro lado del 0, donde los números ya no llevan menos.', ['Restaste 5 − 4. Eso sirve cuando los dos están del mismo lado del 0, y aquí el trineo tuvo que cruzarlo.', null, 'Esas son las marcas que quedan entre la salida y la bandera. Cuenta los saltos: el último termina justo en la bandera.']],
  ['Enciende primero una ventana y mira su distancia. Cada lugar se oye igual por dos lados: prueba también el otro.', ['Juntaste los lugares de la iglesia con los de la cabaña. Aquí solo cuentan los que encienden las dos ventanas a la vez.', 'Cada pista, sola, tiene dos lugares. Cuenta solo aquellos donde se encienden las dos ventanas al tiempo.', null]],
  ['Mira a quien patina en −x: debe llegar al 5. Se mueve al revés que x, así que piensa hacia qué lado llevar a x.', ['Mira dónde quedó −x en la figura: ¿de qué lado del 0 está? El menos no dice «negativo», dice «al otro lado».', null, 'Con x en 0, los dos se juntan en el 0, y el 0 no es positivo. Mira dónde está x ahora.']],
  ['Sube el mercurio hasta la temperatura del final del día, que ya está por encima del 0.', ['Restaste 48 − 9, como si todo pasara del mismo lado del 0. El mercurio lo cruzó: mira los dos tramos.', 'Eso es solo lo que subió hasta llegar al 0. El mercurio siguió subiendo después.', null]],
]);

xpAvisa('ari-signos-2', [
  ['Cada negra resta 1. Mira cuánto valen todas: deben quedar tan lejos del 0 como el número del enunciado, al otro lado.', ['Sin negras la mesa vale 0, y el 0 es su propio opuesto. Mira cuántas negras hay ahora y cuánto valen.', null, 'Contaste todo el viaje de un número hasta su opuesto. Aquí solo se pregunta por las varillas que hay sobre la mesa.']],
  ['Cada roja se va con una negra. Mira si aún queda alguna roja enfrente de una negra.', ['Eso sería juntar todas las varillas, 2 y 7, como si fueran del mismo color. Cada roja se anuló con una negra.', null, 'Mira el color de las que sobran en la mesa. Al comienzo, ¿de qué color había más?']],
  ['Mira cuántas sobran después de anular parejas y de qué color son. El menos dice cuál color tiene que ganar.', ['Con 6 rojas y 4 negras sobran rojas, y el total es positivo. Cuenta las rojas que ves en la mesa.', 'Con 4 rojas quedan 6 negras y el total es −2. El −4 dice cuántas negras sobran, no cuántas rojas hay.', null]],
  ['Ganar es avanzar hacia la derecha. Cuenta un paso por cada moneda ganada, desde −7.', ['Eso pasa si avanza hacia la izquierda: la deuda crecería. Ganar monedas acerca al mercader al 0.', 'Para llegar ahí tendría que pagar toda la deuda, y le sobraría dinero. Mira si alcanzó a cruzar el 0.', null]],
  ['Lleva al mercader hasta la bandera, que está al otro lado del 0, y mira los pasos que da.', ['Si sumas 8, el mercader avanza a la derecha y se aleja de la bandera. Mira hacia qué lado caminó.', 'Con −4 el mercader se queda en 2, sin cruzar el 0. Restaste 6 − 2, pero la bandera está al otro lado.', null]],
  ['Mira si todavía queda alguna varilla negra en la mesa: cada una sigue restando 1.', ['Esa es la cuenta 3 + (−5), la de poner negras. Aquí las sacaste: mira qué color quedó solo en la mesa.', null, 'Restaste 5 − 3 sin mirar la mesa. Cuenta las varillas que quedaron y fíjate en su color.']],
  ['Restar un negativo es quitar una deuda. Decide primero hacia qué lado va y luego cuenta los pasos desde −6.', ['Eso es −6 − 9, agrandar la deuda. Aquí se quita una deuda, así que el viaje va hacia el otro lado.', 'Ahí aún no habría cruzado el 0. Compara los pasos del viaje con los que hay desde −6 hasta el 0.', null]],
  ['Mira los dos ladrillos que sostienen la cima. El de la izquierda ya es −4: piensa cuánto tiene que valer el otro.', [null, 'Con ese número, el ladrillo de encima sería −12 y la cima bajaría demasiado. Piensa si el dorado debe subir o bajar el −7.', 'Con 9, el ladrillo de encima sería 2 y la cima quedaría en −2. Ese ladrillo tiene que salir negativo.']],
  ['Suma primero las dos casillas que ya están en la última fila. Después mira si falta bajar o subir hasta −6.', [null, 'Con 1 la fila daría 1 − 6 + 1 = −4: se aleja del −6. Mira hacia qué lado falta moverse.', 'Juntaste el −5 que ya había con el −6. No se suman: se busca el salto que lleva de uno al otro.']],
  ['Gastar lleva al mercader hacia la izquierda. Cuenta un paso por cada moneda gastada, desde −3.', ['Eso diría que tiene 7 monedas a favor. Debía y gastó más: mira de qué lado del 0 quedó.', null, 'Eso es 4 − 3, como si el gasto pagara la deuda. Gastar no paga nada: la deuda crece.']],
  ['Cuenta los bueyes que lleva y compáralos con los del libro. Mira cómo cambian las monedas con cada uno.', ['Compara lo que recibió por ovejas y cerdos con lo que costaron los bueyes: ¿cuál de los dos números es mayor?', 'Para quedar en cero, lo vendido y lo comprado tendrían que valer lo mismo. Mira el signo de la última cuenta.', null]],
]);

xpAvisa('ari-signos-3', [
  ['Cuenta las filas completas del muro y compáralas con las que pide el enunciado.', ['Sumaste 4 + 6: filas con ladrillos. Cada fila trae 6, así que el 6 se repite tantas veces como filas hay.', null, 'Pusiste el 4 al lado del 6, pero eso no es una cuenta. Suma los ladrillos fila por fila.']],
  ['Cada vuelta baja el balde otro tramo igual. Cuenta las vueltas que llevas, no los metros.', ['Ahí el balde estaría por encima del borde del pozo. Cada vuelta baja: mira de qué lado del 0 quedó.', 'Eso es 6 − 3, juntar vueltas con metros. Cada vuelta vuelve a bajar 3: son bajadas repetidas.', null]],
  ['Busca el renglón donde el primer número es −3. Está más abajo que el renglón del 0.', ['Eso da 3 · (−4), el renglón que está al otro lado del 0. Mira si al bajar los resultados suben o bajan.', null, 'Sumaste −3 y −4. La tabla multiplica: sigue el salto de 4 en 4 de un renglón al siguiente.']],
  ['Hacia atrás, el tiempo es negativo. Mira qué segundo marca la película y de qué lado del 0 está.', ['Ahí llega 4 segundos después. Si viene bajando, piensa si antes estaba más arriba o más abajo.', 'Sumaste −2 y −4. Cada segundo son 2 peldaños: cuenta los de los cuatro segundos, hacia atrás.', null]],
  ['Cuenta de 4 en 4 desde el 0 hasta la meta. Mira de qué lado está: los saltos de −4 van hacia el otro.'],
  ['Recorre los factores uno por uno y busca si queda alguno sin su signo menos.', ['Eso pasa cuando todos los menos se van por parejas. Cuenta cuántos hay y mira si alguno queda suelto.', null, 'Para dar cero, algún factor tendría que ser 0. Aquí no hay ninguno: mira hacia qué lado apunta la aguja.']],
  ['Cuenta los factores que llevan menos. No importa cuáles sean, sino cuántos pide el enunciado.'],
  ['Las tres partes iguales tienen que juntar toda la deuda. Mira si falta deuda por repartir o si ya te pasaste.', ['Comprueba: 3 · 6 da 18 a favor, no una deuda. Mira de qué lado del 0 quedó cada socio.', null, 'Hiciste −18 + 3. Repartir es otra cosa: tres partes iguales que juntas hagan −18.']],
  ['El exponente dice cuántas veces se repite el −2. Cuenta los cuadros de la tira.', ['Fíjate en los signos menos de la tira: agrúpalos de a dos y mira si alguno se queda sin pareja.', 'Multiplicaste −2 por 5. El exponente no multiplica: dice cuántos −2 se multiplican entre sí.', null]],
  ['Mira si queda algún producto o división sin hacer. De ellos, va primero el que esté más a la izquierda.'],
  ['Mira si aún hay un paréntesis por resolver. Luego busca la potencia, y después lo que multiplica.'],
  ['Mira solo la suma: desde −2, ¿hacia qué lado hay que ir para llegar a −6, y cuántos pasos?', ['Dejaste el menos de la suma. En el producto, cada factor negativo da media vuelta: cuenta cuántos hay.', null, 'Eso es lo que da la suma. El producto no junta deudas: repite un número y le da la vuelta.']],
  ['Bajar es ir hacia el lado negativo de la altura. Mira cuántos kilómetros llevas y en qué sentido.', ['Esa temperatura sale al subir 3 kilómetros: −4 − 18. Al bajar, ¿se enfría o se calienta?', null, 'Juntaste −4 con −6 antes de multiplicar. Primero va lo que cambia con los kilómetros y al final se junta el −4.']],
]);
;
//#archivo js/explora-ari-avisos-fracciones.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «fracciones» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('ari-fracciones-1', [
  ['Mira cuántos panes quedan arriba: ¿alcanzan para que cada persona reciba otro?', [null, 'Eso es lo que recibe cada persona. La pregunta es por los panes que nadie recibió.', 'Con esos panes todavía se completa otra ronda para las diez personas.']],
  ['Mira el final del pan: si sobra, las cuatro tajadas pueden ser más largas. Si no alcanza, más cortas.', ['Ese es el número de tajadas. La pregunta es por el largo de una sola: cuenta sus dedos en la figura.', 'Con tajadas de 14 dedos el pan se acaba en dos personas. ¿Y las otras dos?', null]],
  ['Cuenta en cuántas partes va cortado el pan: debe haber una para cada persona.', ['El 8 es mayor que el 4, pero cuenta personas, no pan. Si hay más gente, ¿cada tajada crece o se encoge?', null, 'El pan es el mismo, pero se corta en más partes. Compara el ancho de las dos tajadas en la figura.']],
  ['Cuenta las tajadas que siguen en la bandeja, no las que ya se comieron.', ['Eso es lo que quedó en la bandeja. La pregunta es por las tajadas que ya no están.', 'Comparaste lo comido con lo que quedó. Abajo va el pan completo: cuenta todas las tajadas que tenía.', null]],
  ['Cuenta los grupos completos antes del corte. El número de arriba de la fracción dice cuántos van.', ['Ese es el número de grupos. Cada grupo trae varias jarras: cuenta cuántas hay en uno.', null, 'Restaste 24 − 5. El 5 cuenta grupos, no jarras: mira cuántas jarras trae cada grupo.']],
  ['El entero es todo el grupo, no el otro oficio. Junta a las panaderas con los cargadores: ese total va abajo.'],
  ['Cada salto es un palmo, y siete palmos hacen un codo. Compara los palmos que llevas con el número de arriba.', ['Eso pasa cuando arriba hay menos que abajo. Aquí son más palmos de los que caben en un codo.', 'Dos codos completos gastan dos veces siete palmos. Compara esos palmos con los que llevas.', null]],
  ['Cuenta los panes completos y los pedazos sueltos que llevas, y compáralos con el entero y la fracción pedidos.', ['Sumaste 3 + 2 + 5. Cada pan completo trae cinco quintos: cuenta los de los tres panes y luego los sueltos.', null, 'Multiplicaste 3 por 2. Lo que se repite en cada pan son sus quintos: ¿cuántos trae un pan completo?']],
  ['Las dos barras deben llegar a la misma raya. Abajo van todas las tajadas que tenía el pan, no solo las que quedan.', [null, 'Ahí abajo solo están las tajadas que quedaron. Las que se comieron también eran parte del pan.', 'Eso es más que un pan entero, y solo hubo uno. Además pone arriba las que quedaron, no las que se comieron.']],
  ['El codo va en siete palmos iguales. Mira cuántos palmos completos lleva tu corte.', ['Ese es el número de palmos. La pregunta es por dedos: mira cuántos dedos tiene cada palmo.', 'Eso mide un solo palmo, un séptimo del codo. Cuenta cuántos palmos necesita la tabla.', null]],
]);

xpAvisa('ari-fracciones-2', [
  ['Cuenta las porciones que salen de la libra: el número de abajo de la fracción dice cuántas deben ser.', ['El 3 es menor que el 4, pero dice en cuántas partes se corta. Con menos cortes, ¿qué le pasa al pedazo?', 'La libra es la misma, pero no se corta en las mismas partes. Compara el ancho de las dos porciones.', null]],
  ['La barra de abajo debe terminar en la misma raya que la de arriba. Mira si le falta o si se pasa.', ['Tres son los cuartos de arriba. Una onza es mucho más pequeña: mira cuántas caben en un cuarto de libra.', null, 'Sumaste lo mismo arriba y abajo. Para cambiar de tamaño se multiplica: ¿cuántas onzas caben en un cuarto?']],
  ['Mira el total de pedazos del bloque, no solo los claros. Cada tira de más agrega otros siete.', ['Sumaste 28 a los dos números. El cuchillo parte cada pedazo claro en varios: cuenta en cuántos.', 'Esos había antes de cortar. Cada pedazo claro quedó partido en varios: cuéntalos en la figura.', null]],
  ['Prueba bloques de otro tamaño: deben cuadrar los claros y también el total, sin dejar sueltos.', [null, 'Con bloques de 2 nada queda suelto, pero todavía se pueden juntar en bloques más grandes.', 'Con bloques de 9 cuadran los 18 claros, pero mira el total: 30 no sale justo.']],
  ['Divide arriba y abajo entre el mismo número, y repite hasta que ya no se pueda. Mira si alguna quedó a medias.'],
  ['Mira la raya de la mitad: tu último pedazo tiene que ser el primero que la cruza.', ['La mitad de 11 no es un número entero. Con 5 pedazos, mira si la barra ya cruzó la raya o se quedó antes.', null, 'Esa también pasa de la mitad, pero se pide la primera que lo logra. Mira cuál pedazo cruza la raya.']],
  ['Haz que la barra de abajo termine en la misma raya que $\\tfrac{4}{7}$. Mira si le falta o si se pasa.', ['Sus dos números son más grandes, pero eso no decide. Compara cuántos pedazos de 35 tiene cada una.', null, 'Están muy cerca, pero no terminan en el mismo punto. Cuenta los pedazos de 35 de cada una.']],
  ['Corta el entero en pedazos más finos y mira si alguna marca cae entre las dos rayas.', [null, 'Acabas de encontrar una: mira la marca que cayó en medio. ¿Y si cortas todavía más fino?', 'Esa sí está en medio, pero mira tu marca: también cayó adentro y es otra fracción.']],
  ['Los 2 pedazos de abajo deben llegar a la raya de $\\tfrac{1}{3}$. Mira si se pasan o si no alcanzan.', ['Sumaste 1 arriba y abajo. Con cuartos, 2 pedazos llegan a la mitad: se pasan de la raya.', 'Con quintos, 2 pedazos todavía pasan de la raya. Arriba se duplicó: ¿qué tiene que pasar abajo?', null]],
  ['Mira los dos lados de la tuerca: si no entra, abre más la llave. Si queda hueco, ciérrala.', ['Dejaste el 5 igual, pero un dieciseisavo es más pequeño que un octavo. En esa llave no entra la tuerca.', 'Sumaste 8 arriba y abajo. La llave quedaría floja: mira cuántos dieciseisavos caben en un octavo.', null]],
]);

xpAvisa('ari-fracciones-3', [
  ['La barra de abajo debe durar lo mismo que la negra: mira si le falta para llegar a la raya o si se pasa.', [null, 'Esas son las que faltan después de la negra para completar la redonda. Cuenta solo las que caben en la negra.', 'Con 16 se llena la redonda entera. La negra dura menos: mira dónde está la raya.']],
  ['Mide con octavos desde el comienzo hasta donde terminan las dos duraciones juntas. Mira si falta o te pasaste.', ['Sumaste también los de abajo. Al juntar octavos el tamaño no cambia: mira los pedazos de tu medida.', null, 'Eso es 7 − 4, o solo lo que pasa del entero. Mira la medida completa, desde el comienzo.']],
  ['En esa raya tienen que sonar las dos filas a la vez. Busca la primera después del 0.', ['Sumaste 6 + 9. En el 15 no suena ninguna de las dos filas: cuenta de 6 en 6 y de 9 en 9.', 'Ahí también suenan las dos, porque es 6 · 9. Pero no es la primera vez: busca antes en las filas.', null]],
  ['La medida debe terminar donde acaban las cuatro notas juntas. Mira si le falta o si se pasa.', ['Sumaste arriba y abajo. Una negra y una semicorchea no duran lo mismo: cambia primero la negra a semicorcheas.', 'Contaste la negra como una semicorchea más. Mira en la figura cuántas semicorcheas dura una negra.', null]],
  ['Llena con octavos el espacio libre hasta el final del compás. Mira si queda hueco o si te pasaste.', ['Restaste los de arriba y los de abajo. $\\tfrac{4}{2}$ son dos redondas: más que todo el compás.', null, 'Mira el tamaño de los pedazos que pusiste: no son cuartos. $\\tfrac{6}{4}$ sería más largo que el compás.']],
  ['El jueves también tiene una hora completa y un pedazo. Piensa cuántos tercios son y agrégalos todos.', [null, 'Sumaste también los de abajo. Juntar tercios no los vuelve más pequeños: mira el tamaño de los pedazos.', 'Mira los pedazos sueltos: no alcanzan a completar otra hora. Cuenta cuántos quedaron.']],
  ['Revisa dos cosas: que el compás quede lleno y que haya siete notas. ¿Qué nota puede dejarle sitio a otras?', ['Cinco negras ya llenan el compás: otra no cabe. Mira qué notas ocupan menos espacio.', null, 'Tu compás está lleno y tiene siete notas: ya lo lograste. Mira qué notas usaste además de las negras.']],
  ['Compara cada fracción con la mitad para saber si la suma llega a 1. Luego iguala los de abajo antes de sumar.'],
  ['Las barras deben llegar a la misma raya. Mira de qué tamaño es cada nota de arriba: abajo va ese mismo tamaño.', [null, 'Arriba suenan dos notas, y al empezar la barra de $\\tfrac{2}{8}$ no alcanzaba la raya. ¿Hasta dónde llegaba?', 'Al partir en 8 los pedazos se encogen. Recuerda que la barra de $\\tfrac{2}{8}$ se quedaba antes de la raya.']],
  ['Lo que ya se usó está puesto. Llena con sextos lo que falta para completar las 3 horas.', [null, 'Sumaste $\\tfrac{1}{2}$ y $\\tfrac{1}{3}$ como $\\tfrac{2}{5}$. Pásalos a sextos, y recuerda que se pregunta por lo que queda.', 'Eso es lo que ya se usó entre afinar y grabar. La pregunta es por lo que resta hasta las 3 horas.']],
]);

xpAvisa('ari-fracciones-4', [
  ['Cada vaina trae el mismo grupo. Mira el total de arvejas: ¿le falta para 45 o ya se pasó?', [null, 'Restaste 45 − 9. Eso dice cuántas arvejas faltan después de la primera vaina, no cuántas vainas son.', 'Esas son las arvejas de una vaina. Cuenta las vainas que hay en la mata.']],
  ['Cuenta los surcos abonados y compáralos con los que pide el enunciado.', [null, 'Multiplicaste también el 8. Los pedazos siguen siendo octavos de saco: solo hay más pedazos.', 'Sumaste surcos con sacos. Cada surco gasta menos de un saco: cuenta los octavos que se fueron.']],
  ['Lo verde es lo sembrado. El lote va en tres franjas: baja tantas como dice la fracción de lo que floreció.', ['Sumaste arriba y abajo. Tomar una parte de otra parte achica: cuenta los cuadros con flor y los de todo el lote.', null, 'Abajo pusiste solo los cuadros sembrados. Cuenta también los que no tienen semilla: son parte del lote.']],
  ['Prueba bloques más grandes: deben cuadrar los pedazos tomados y también los 36, sin dejar sueltos.', ['Sumaste los de arriba y los de abajo. Esto es un producto: da 6 pedazos de 36.', 'Vale lo mismo, pero se pide simplificado. Cuenta los bloques que se formaron, no los pedazos.', null]],
  ['Mira si todavía queda semilla sin empacar o si la última bolsa se pasó del final.', ['Cinco son los octavos que trae cada bolsa. Cuenta las bolsas que llenaste.', 'Contaste los kilos completos de semilla. Cada bolsa lleva menos de un kilo: cuéntalas en la figura.', null]],
  ['Mira lo que falta por servir. Si ya no cabe una medida entera, puede caber solo una parte.', [null, 'Eso sale al multiplicar las dos fracciones. Aquí se pregunta cuántas medidas caben: cuéntalas en la figura.', 'Con esas medidas te pasarías de lo que hay. Mira la última: ¿quedó llena del todo?']],
  ['Cuenta las franjas: tiene que haber una por cada ayudante, todas iguales.', [null, 'Multiplicaste por 3, y eso es más de dos lotes. Al repartir, a cada quien le toca menos de lo que había.', 'Le restaste 3 al 5, y eso da dos lotes enteros. Cuenta los cuadros de una franja y los de todo el lote.']],
  ['Compara la altura de la mata con los 6 cm que se piden. Si quedó más alta, el número es muy grande.', ['Con un número así la mata crecería. Mira si quedó más alta o más baja que al empezar.', null, 'Mira la mata: ya quedó en 6 cm y solo multiplicaste. Compara ese número con el 1.']],
  ['Mira si todavía queda agua en el tanque. Cada mata se lleva la misma medida.', ['Multiplicar tomaría solo una parte del agua. Aquí llenaste varias veces la misma medida hasta acabarla.', null, 'Eso dice cuánta agua queda después de regar una sola mata. Regaste varias, siempre con la misma medida.']],
]);

xpAvisa('ari-fracciones-5', [
  ['La vida va en cinco partes iguales. Cuenta desde el nacimiento y mira dónde termina la segunda.', ['Eso mide un solo quinto. Mira cuántos quintos hay antes de la marca.', null, 'Esa es la mitad de 90. Dos de cinco partes no llegan a la mitad: mide primero un quinto.']],
  ['Los rollos van en ocho partes iguales. Cuenta cuántas llevas y compáralas con el número de arriba.', ['Eso es lo que trae una sola parte. Cuenta cuántas partes tomaste.', 'Multiplicaste 3 por 8. El 8 dice en cuántas partes van los 56 rollos: ¿cuántos trae cada una?', null]],
  ['Primero va la niñez y enseguida los viajes. Cuenta los octavos de los viajes desde donde acaba la niñez.', [null, 'Eso es lo que duraron los viajes. Empezaron después de la niñez: mira desde dónde se cuentan.', 'Ahí apenas va la mitad de la vida, y los viajes no habían terminado. Mira dónde acaba su último pedazo.']],
  ['Lo que queda después del primer gasto va en cinco partes. Mira cuántas de esas partes ya marcaste.', ['Tomaste los tres quintos de las 70. El segundo gasto sale solo de lo que quedaba después del primero.', null, 'Eso es solo el segundo gasto. Antes ya se había ido otra parte: mira desde el comienzo hasta la marca.']],
  ['Los 40 días son solo una parte. Mira el número de abajo: dice cuántos pedazos tiene el viaje completo.', ['Tomaste $\\tfrac{5}{6}$ de 40. Pero 40 ya es una parte del viaje: el total tiene que ser más largo.', null, 'Sumaste 5 días a los 40. El pedazo que falta mide lo mismo que los otros: ¿cuántos días hay en cada uno?']],
  ['Las 36 son lo que quedó después del segundo gasto. Completa todos los pedazos que había antes de él.', [null, 'Esa es la parte que se gastó. Las 36 son las que quedaron: cuenta sus pedazos en la figura.', 'Esa parte es la que quedó del primer gasto. Las 36 quedaron después del segundo, que fue de séptimos.']],
  ['Las 42 son lo que quedó, no el total. Mira en cuántos pedazos iguales iba el total del comienzo.', ['Multiplicaste 42 por 3, como si 42 fuera un solo tercio. Mira cuántos pedazos ocupan esas 42.', null, 'Le sumaste a 42 su propia tercera parte. El tercio gastado es del total: mira cuánto vale un pedazo.']],
  ['Imagina cada escena: tomar una parte, llenar con medidas, juntar o quitar. Eso dice qué operación va.'],
  ['La primera mitad es de las 88. Para la segunda, parte en dos solo lo que quedó.', ['Para quedar en 0, la segunda mitad tendría que ser tan grande como la primera. Compara los dos tramos.', 'Eso quedaba después del primer gasto. Luego se fue otra parte: mira lo que hay después de la marca.', null]],
  ['Mira si los tramos se pasan de la edad o si dejan hueco. La edad debe partirse justo entre 6, 12 y 7.', ['Se divide entre 6 y entre 12, pero 72 ÷ 7 deja residuo. Ese tramo no tendría años enteros.', null, 'Se divide entre 6, pero no entre 12 ni entre 7. Prueba la lista de 12 en 12.']],
]);
;
//#archivo js/explora-ari-avisos-decimales.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «decimales» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('ari-decimales-1', [
  ['Mira en qué casilla está el 1 y cuánto vale ahí. Tiene que valer un solo metro.', ['Con una casilla el 1 valdría 10 metros. Sigue la cadena: cada paso divide entre diez.', null, 'Cien es cuántas veces se achica el valor. Cuenta los saltos de casilla que dio el 1.']],
  ['Cada columna llena es una décima y cada cuadrito suelto, una centésima. Compara con las dos cifras del tiempo.', ['Esos son los cuadritos pintados en total. Cada columna llena junta diez de ellos.', 'Esos son los cuadritos sueltos. Mira las columnas que quedaron llenas del todo.', null]],
  ['Pasa el punto y lee el nombre de cada casilla: décimas, centésimas… Mira en cuál está el 1.', ['Esa es una centésima: el 1 va en la segunda casilla después del punto. Mira dónde quedó el tuyo.', null, 'Ahí el 1 vale diez veces menos que una milésima. Cuenta las casillas después del punto en la figura.']],
  ['Treinta y dos milésimas no alcanzan a completar una décima. Piensa qué va entonces en la primera casilla.'],
  ['La lupa empieza en 51.10 y cada rayita es una centésima. Mira el tiempo que marca el punto.', ['Eso contaría desde 51.00. La lupa empieza en 51.10: cuenta solo las rayitas de ahí en adelante.', null, 'Con una sola rayita el tiempo sería 51.11. Mira el número que marca el punto y cuenta los saltos.']],
  ['Cuenta desde el dedo que ya está puesto, no desde el 0 de la regla. Cada centímetro tiene diez rayitas.', ['Eso es lo que hay entre los dos dedos. La marca se lee en la regla, donde quedó el dedo de Phelps.', 'Le agregaste 2 a las décimas. Dos centímetros son enteros: ¿cuál cifra del 3.7 tiene que cambiar?', null]],
  ['Las dos tiras deben terminar en el mismo punto. Piensa en cuántas centésimas se parte cada décima.', ['Con 4 centésimas la tira queda diez veces más corta. Mira cuántas centésimas caben en una décima.', null, 'Con 400 centésimas la tira mediría cuatro enteros y se saldría. Mira cuántas centésimas caben en una décima.']],
  ['Mira los segundos que llevas. Una marca vale 5 centésimas: ¿cuántas hacen falta para una décima?', ['Esas son las décimas. Aquí cada marca vale solo 5 centésimas: ¿cuántas marcas caben en una décima?', null, 'Esas son las centésimas. Cada marca junta 5 de ellas: cuenta las marcas, no las centésimas.']],
  ['Busca la última rayita que todavía baja a 51.1. Acércate a la mitad y mira hacia dónde redondea.', ['Ahí está justo en la mitad, y por acuerdo la mitad sube. Se pide uno que todavía baje.', 'También baja a 51.1, pero hay tiempos más lentos que también bajan. Más lento es un número mayor.', null]],
  ['Piensa cuántas centésimas hay en 0.3. La tira de abajo debe pasarla por lo menos posible.', ['Ese le gana a 0.25, no a 0.3. Mira cuál de las dos tiras quedaría más larga con 26 centésimas.', null, 'Sí pasa de 0.3, pero por una décima entera. Se pide lo mínimo, contando de centésima en centésima.']],
  ['Las marcas se leen con dos cifras después del punto. Escribe 14.8 con dos cifras y busca ese lugar.', ['El oro es para la marca más larga de todas. Mira si alguien cayó todavía más lejos que Caterine.', null, 'Compara 14.8 con 14.79 usando dos cifras después del punto. Tener más cifras no lo hace más largo.']],
]);

xpAvisa('ari-decimales-2', [
  ['Mira hacia qué lado se inclina la balanza. Los gramos enteros ya están: falta la parte después del punto.', [null, 'Ese es todo el globo contado en décimas. Las pesas de un gramo ya están: cuenta solo las pequeñas.', 'Con 30 pesas de 0.1 agregarías varios gramos enteros. Lo que falta es menos de un gramo.']],
  ['Mira los dos puntos: tienen que quedar en la misma línea vertical, uno encima del otro.', ['Eso sale al alinear por la derecha, como con enteros. El 1 es una decena y el 3 son unidades: mira los puntos.', null, 'El 5 de arriba son décimas y el 3 son unidades. Mira qué cifra está justo antes del punto de arriba.']],
  ['Cuenta las décimas que agregaste y compáralas con las del segundo número.', ['7 y 6 son 13 décimas, y no caben en una sola casilla. Mira cuántas tiras llenas se formaron.', null, 'La segunda tira sí se llenó. Cuenta otra vez las décimas que quedaron sueltas.']],
  ['Mira si el nivel llegó justo a la marca. Lee 2.1 con dos cifras después del punto para compararlo.', ['Restaste las centésimas al revés: 25 − 10. Con esa cantidad te pasas: 1.25 + 1.15 es más que 2.1.', null, 'Con eso llegarías a 2.20 y te pasarías. Cuenta en dos tramos: primero hasta el 2 y luego hasta la marca.']],
  ['Busca una parada que sea un número entero y quede cerca del precio. Desde ahí el segundo salto es fácil.', ['Restaste 10 − 4, pero el primer salto ya gastó parte de esos enteros. Suma los dos saltos de la figura.', 'Copiaste el 55 del precio. Comprueba: 4.55 + 5.55 se pasa de 10.', null]],
  ['Lleva cada precio al entero más cercano y júntalos. Mira hasta dónde llegan los bloques.', ['Borraste lo que va después del punto: 7, 2 y 4. A 2.95 le falta muy poco para el entero siguiente.', null, 'Subiste todos los precios. 7.1 y 4.05 apenas pasan de un entero: ¿cuál les queda más cerca?']],
  ['Llena justo hasta el 5. Completa primero el entero más cercano y después los enteros que falten.', ['Con 4.2 llegarías a 6, más allá de la marca. Mira por dónde pasa el nivel antes de llegar a 5.', 'Copiaste el 8 de 1.8. Con 3.8 llegarías a 5.6: mira cuánto le falta a 1.8 para llegar a 2.', null]],
  ['Mira el total de la maleta: ¿todavía cabe algo o ya se pasó del límite?', [null, 'Con eso la maleta pesaría 11 kg. Al restar 9.4 de 10, las décimas también gastan de los enteros.', 'Esas son las décimas que ya lleva la maleta. La pregunta es cuánto falta desde ahí hasta el límite.']],
]);

xpAvisa('ari-decimales-3', [
  ['Mira cuánto mide la fila y compáralo con 2.4 mm. Cada grano agrega 6 décimas.', [null, 'Tres granos miden 1.8 mm: se quedan cortos. Mira cuántos hay en tu fila.', 'Esas son las décimas que mide la fila. Cada grano ocupa 6 de ellas: cuenta los granos.']],
  ['Cada cero del 100 corre el punto un lugar. Al agrandar, piensa hacia qué lado va.', ['Eso es agrandar solo 10 veces. Cuenta los ceros del 100: cada uno corre el punto.', null, 'Eso sería agrandar 10 000 veces. Cuenta los lugares que corrió el punto en la figura.']],
  ['Tomar la centésima parte achica. Mira hacia qué lado corre el punto y cuántos lugares lleva.', [null, 'Eso es multiplicar por 100. La centésima parte de 3.4 tiene que ser más pequeña que 3.4.', 'Esa es la décima parte: el punto corrió un solo lugar. Compara 0.1 con 0.01.']],
  ['El ancho se cuenta en columnas y el alto en filas. Cada columna y cada fila es una décima.', ['Sumaste 9 + 5. En cada columna hay varios cuadritos: se repiten columna por columna.', null, 'Los cuadritos se cuentan enteros y no hay medios en la figura. El punto se pone después, en el resultado.']],
  ['Cuenta las cifras después del punto en los dos números. El resultado necesita las de ambos juntas.', ['Dejaste solo dos lugares: 4.80. Cuenta las cifras después del punto de los dos números juntos.', 'Dejaste un solo lugar: 48.0. Además 0.15 es menos que 1, así que debe salir menos que 3.2.', null]],
  ['Mira cuánto queda en cada frasco. Si tiene más de 0.4, reparte entre más frascos.', ['Esas son las décimas que lleva cada frasco. Cuenta los frascos que llenaste.', null, 'Con 8 frascos, cada uno tendría 0.3: muy poco. Cuenta las 24 décimas de 4 en 4.']],
  ['Mira el número de abajo: ¿todavía tiene cifras después del punto? Los dos corren a la vez.', ['Eso es 54 entre 9. Mira cómo quedó el de arriba al correr los mismos lugares que el de abajo.', 'Eso es 5.4 entre 9: solo corriste el punto de abajo. Los dos tienen que correr lo mismo.', null]],
  ['Mira hasta dónde llega la fila: tiene que terminar justo en los 4 mm.', [null, 'Dividiste 8 entre 4. Dos granos miden apenas 1.6 mm: mira cuánto espacio quedaría.', 'Eso sale al multiplicar 4 × 0.8. Aquí se cuenta cuántos granos caben, y son granos enteros.']],
  ['Compara el largo de la oruga con el de la foto. Mira si ya quedó en 3 o si le falta achicarse.', [null, 'Por 1 la oruga queda igual que en la foto. Mira si la tuya cambió de largo.', 'Así la oruga saldría más larga que en la foto. Compara los dos largos.']],
  ['Compara las columnas con la cifra del ancho y las filas con la del alto: cada una es una décima.', ['0.6 serían 60 cuadritos de los 100. Cuenta los que cubre tu rectángulo.', null, 'Eso serían seis cuadrados completos. Tu rectángulo no llena ni uno: mira qué parte de los 100 cuadritos cubre.']],
  ['Dividir achica. Cada cero del 100 corre el punto un lugar: mira hacia qué lado y cuántos llevas.', ['Ahí el punto corrió un solo lugar: eso es dividir entre 10. Cuenta los ceros del 100.', 'Eso es multiplicar por 100: mediría más que en la foto agrandada. Mira hacia qué lado va el punto.', null]],
]);

xpAvisa('ari-decimales-4', [
  ['Mira cuánto mide el cuadro: cada piso le agrega un cero al 1.', ['Con cien pisos el número tendría cien ceros. Cuenta los pisos que pusiste.', null, 'Esas son las cifras de 1000, contando el 1. Cada piso agrega un cero: cuenta solo los ceros.']],
  ['Cuenta las partes que tomaste y compáralas con el número de arriba de la fracción.', ['Eso serían 13 de 100. Aquí son 13 de 25, y cada parte cubre varios cuadritos: ¿cuántos?', 'Pusiste los números uno tras otro. Tomaste menos que el entero, así que el decimal no llega a 1.', null]],
  ['Agranda el grupo mientras cuadren los 16 de arriba y también los 100 de abajo.', [null, 'Tomaste los 16 como un solo pedazo de 16. Cuenta los grupos que salen de los 16 y los que salen de los 100.', 'Arriba y abajo no agrupaste igual. Con el mismo tamaño de grupo, cuenta cuántos salen de los 16.']],
  ['Mira lo que sobra en cada paso. Para cuando vuelva a sobrar lo mismo que al comienzo.', ['Eso sería repetir siempre la misma cifra. Lee las que salieron: ¿son todas iguales?', null, 'Diez son las cifras que existen. Aquí manda lo que puede sobrar al dividir entre 7: cuenta las que salieron.']],
  ['Mira el número de abajo de la fracción: ¿ya son doceavos? Ahí fíjate en qué primos quedan al simplificar.', [null, 'El 12 tiene un 3 entre sus primos, pero primero hay que simplificar. Mira cuáles primos quedan abajo.', 'Tres de doce partes no completan el entero. Mira el decimal que sale debajo.']],
  ['Mira la medida que marca la regla. Decide si lo pequeño está hacia los exponentes con menos o sin él.', ['Contaste solo los ceros que siguen al punto. $10^{-2}$ es 0.01: cuenta los lugares hasta pasar el 1.', '$10^{3}$ son 1000 metros. El signo del exponente dice si se va hacia lo grande o hacia lo pequeño.', null]],
  ['Corre el punto hasta que quede una sola cifra antes de él, y que esa cifra no sea 0.', ['Vale lo mismo, pero antes del punto hay dos cifras. La forma científica deja una sola.', null, 'Eso son 7.5 millones de metros. El número es muy pequeño: piensa qué signo lleva el exponente.']],
  ['Cada piso corre el punto un lugar. Compara el número que sale con el ancho de Júpiter.', ['Contaste solo los ceros. El punto empieza después del 1, así que también pasa sobre otra cifra.', 'Esas son todas las cifras de 140 000. El punto ya empieza después de la primera: cuenta los saltos.', null]],
  ['Mira dónde está el punto: debe quedar justo después de la primera cifra que no es 0.', ['Contaste los ceros que siguen al punto. Cuenta los saltos: el último pasa por encima del 5.', null, 'Con ese exponente saldría 50 000. El número es menor que 1: mira el signo.']],
  ['Mira cuántas cifras quedan antes del punto: en la forma científica solo puede haber una.', [null, 'Vale lo mismo, pero quedaron dos cifras antes del punto. La forma científica pide una sola.', 'Contaste solo los tres ceros del final. El punto también pasó sobre otras cifras: cuenta todos los saltos.']],
]);
;
//#archivo js/explora-ari-avisos-numeros.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «numeros» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('alg-11', [
  ['La cuenta de abajo solo junta los grupos por donde ya pasó la manija. ¿Queda alguno sin tocar?', ['Las unidades 1, 9, 3 y 7 suman más de una sola decena. Junta parejas que terminen en cero y no se te pierde ninguna.', null, 'Ahí sobra una decena. Junta las unidades 1, 9, 3 y 7 aparte y mira cuántas decenas completas forman.']],
  ['Mira cuántos pescados quedan al mover la línea: ¿es lo último que quitas sin salirte de los naturales?', ['Si se dan los 8, el canasto queda vacío. Mira si ese resultado está entre los números de contar.', 'Solo hay 8 pescados: para dar 9 habría que deber uno.', null]],
  ['Mira dónde cae el salto. Mientras caiga en un número de contar, la afirmación sigue en pie.', ['Ese también desmiente la regla, pero no es el primero. Retrocede un paso el salto y mira dónde cae.', null, 'Con 11 el salto cae en 1, que todavía es de contar. La regla aguanta ese caso.']],
  ['El agua debe bajar 10 rayas desde el 3. Cuenta las rayas que ya bajó, también las que van bajo el cero.', ['El tamaño está bien, pero ese nivel queda por encima de la marca del cero. Mira de qué lado terminó el agua.', null, 'Esa cuenta baja 10 empezando en −3. El lago empezó 3 por encima del cero: primero se gastan esas rayas.']],
  ['Mira cuánto le toca a cada quien. Buscas un reparto en el que haya que partir algún pescado.', ['Entre 4 a cada quien le tocan 3 pescados justos: ese reparto sigue en los enteros.', 'Entre 6 a cada quien le tocan 2 pescados justos. Busca un reparto en el que sobren.', null]],
  ['La garza tiene que terminar en el poste 2. Mira en cuál va parada ahora.', [null, 'Esos son los saltos. El último salto llega al 2, que es un extremo y no está en medio.', 'Ahí contaste también los postes de los extremos, el −4 y el 2. Quedan por fuera de «en medio».']],
  ['Compara las rayas de −8 y de −3 en la escala y deja el agua en la que esté más arriba.', ['El 8 dice a qué distancia del cero está, pero hacia abajo. Busca esa raya en la escala: ¿queda arriba o abajo de la otra?', 'Son dos rayas distintas de la escala. Llévale el agua a cada una y mira en cuál sube más.', null]],
  ['Empieza en 6 y tiene que bajar 9 metros. Mira cuántos lleva bajados y dónde quedó el nivel del lago.', ['Con 9 metros de bajada se cruza el nivel del lago. Mira de qué lado del cero quedó y qué signo le toca.', null, 'Ahí se juntaron 6 y 9 hacia abajo. El campamento está sobre el lago: los primeros metros de bajada solo llegan al nivel cero.']],
]);

xpAvisa('alg-11b', [
  ['Ubica las marcas que parten la cuerda en tres pedazos iguales. Del puente en adelante deben sonar dos.', ['Esa fracción pasa de una cuerda entera, y aquí suena menos que toda. Mira cuál número dice en cuántas partes se cortó.', null, 'Esa es la parte que queda callada. La pregunta es por los pedazos que suenan.']],
  ['Mira si los cuatro trozos juntos gastan toda la cuerda. Si sobra, cada trozo puede ser más largo.', ['Eso no llega ni a un metro. Con cuatro trozos así se gastan poco más de 2 metros: mira cuál cantidad se reparte.', 'Restaste 7 y 4. Cuatro trozos de 3 metros pedirían 12 metros de cuerda, y no los hay.', null]],
  ['Cuenta los pasos del punto a cada extremo. En la mitad, los dos lados tienen los mismos.', [null, '3/5 es 0.6: está adentro, pero más cerca de 2/3 que de 1/2. Compara las dos distancias.', 'Entre 6 y 8 hay un entero. Con doceavos, la fracción que buscas ya tiene su lugar en la recta.']],
  ['Mira la fila de restos: todavía todos son distintos. Saca cifras hasta ver uno repetido.', ['Cada cifra sale de un resto, y los restos son menores que 13. Se acaban: en algún momento uno tiene que volver.', null, 'Ahí contaste también el resto 0. Si sale el 0, la división termina y no hay bloque que se repita.']],
  ['Cada 10 trae un 2 y un 5. Mira si todos los factores del 40 ya tienen pareja y si no sobran dieces.', ['Con dos dieces llegan solo dos doses. Cuenta los doses que tiene el 40 y mira cuál queda sin llenar.', null, 'Los factores del 40 son solo doses y cincos, y cada 10 trae de los dos. Con suficientes dieces se llenan todos.']],
  ['Mira las cifras después del punto en las dos filas. Tienen que coincidir puesto por puesto.', [null, 'Con un solo puesto, arriba queda la cola 8484… y abajo 4848…: al restar no se van. Mira de qué tamaño es el bloque.', 'Con ese corrimiento las colas quedan cruzadas, 8484… con 4848…. Cuenta las cifras del bloque que se repite.']],
  ['La cola de abajo es 333… Corre la de arriba hasta que después del punto quede exactamente lo mismo.', ['Ese es el entero de la fila de arriba. Falta restarle la fila de abajo, que es 10x.', 'Se resta toda la fila 10x, no solo su último 3. Lee el entero que tiene antes del punto.', null]],
  ['El extremo izquierdo es 0.7 justo. 0.777… es un poco más: busca el lugar donde el decimal repite el 7.', ['7/10 es 0.7 y ahí termina. A 0.777… le siguen más sietes: queda a la derecha de ese punto.', null, '77/100 es 0.77 y ahí termina. En 0.777… los sietes no paran. Resta 10x y x para quitar la cola.']],
  ['Primero ubica 2/3 de la cuerda entera. Después toma 2/3 de ese pedazo, no de toda la cuerda.', ['30 es un tercio de la cuerda entera. El segundo corte se hace sobre el pedazo que ya sonaba, y se toman dos de sus tercios.', null, 'Ese es el primer pedazo. Falta volverlo a partir en tres y quedarse con dos de esas partes.']],
]);

xpAvisa('alg-11c', [
  ['Lee cuántos sesentavos llevas y compáralos con los que dice la tablilla.', ['Eso sería 24 centésimos. Aquí la unidad se partió en 60 y no en 100, y cada sesentavo es más grande que un centésimo.', null, 'El entero es 1 y no 2. Los 24 sesentavos no completan otra unidad: harían falta 60.']],
  ['El piso mide 4 m². Mira el área del cuadrado inclinado y busca que sea la mitad, lo más pequeño que puede quedar.', [null, 'Con lado 1 el área sería 1 · 1 = 1 y te quedarías corto. El área que quieres es 2.', '2 es el área, no el lado. Con lado 2 el área sería 2 · 2 = 4: todo el piso.']],
  ['Pregunta en cada ficha: ¿termina, repite siempre el mismo bloque o es una raíz exacta? Si es así, se queda afuera.'],
  ['Mira el área del cuadrado: debe caber en 3, y con una décima más ya no debería caber.', ['1.5 cabe, pero su área es apenas 2.25. Agranda otra décima y mira si todavía cabe.', '1.8 · 1.8 = 3.24: ese cuadrado ya se pasa de 3.', null]],
  ['El listón debe tocar las dos esquinas opuestas. Mira si todavía le falta o si ya se sale de la ventana.', ['100 es ir por el borde: dos lados de 50. El listón cruza en línea recta y ese camino es más corto.', null, 'Con 75 el listón se sale de la esquina: 75 · 75 = 5625, y el doble de 50 · 50 es 5000.']],
  ['Sigue el punto rojo: la vuelta está completa cuando vuelve a tocar el suelo por primera vez.', [null, 'Eso son dos diámetros. Pon el ancho de la rueda sobre el camino: en una vuelta cabe más de dos veces.', 'Ese es el ancho de la rueda. El camino es el borde completo desenrollado, bastante más largo que el ancho.']],
  ['Haz primero la división 18 ÷ 6 y ponle el signo. Después mira en cuál casa cabe ese resultado.', ['Está ahí, pero la división es exacta y no queda fracción. Hay una casa más pequeña que también lo recibe.', 'En ℕ solo están los números de contar. Mira el signo que queda al dividir.', null]],
  ['Pregunta primero: ¿qué número por sí mismo da 81? Clasifica ese resultado, no el signo de raíz.', ['Ahí van las raíces que no son exactas. Busca un número que por sí mismo dé 81: sí lo hay.', null, 'Esa zona es para fracciones que no dan entero. Calcula la raíz: ¿queda alguna parte decimal?']],
  ['Recorre la diagonal completa, hasta la esquina opuesta. Mira qué porcentaje llevas.', ['Ahorrar 90 dejaría la diagonal igual a un lado, y en el dibujo se ve más larga que un lado.', null, 'Ahorrar 30 pondría la diagonal en 150 m. Calcula cuánto mide: un lado por 1.414.']],
]);

xpAvisa('alg-12b', [
  ['Gira el cultivo por la esquina hasta que quede acostado por completo: donde había filas debe haber columnas.', ['Sumaste filas y matas. Cada fila trae 7 matas, y hay que contar las de todas las filas.', 'Al girarlo nadie sembró ni arrancó matas. Cuéntalas antes y después del giro.', null]],
  ['Sales del 3 y tienes que dar nueve pasos hacia la izquierda. Mira cuántos has restado ya.', [null, 'Ese es el resultado de 9 − 3. Aquí sales del 3 y retrocedes más de lo que tienes: mira de qué lado del cero caes.', 'Ahí empezaste en −3. La flecha sale del 3 positivo: los primeros pasos solo la llevan hasta el cero.']],
  ['Mira qué queda en la cuenta al abrazar cada pareja. Buscas un producto terminado en ceros.', ['Da 350, y todavía faltaría 350 · 2 · 9. Busca una pareja que deje un número más redondo.', null, 'Da 18, y todavía faltaría multiplicar 7 · 50 · 18. Hay una pareja que ahorra más trabajo.']],
  ['Mira los dos pedazos en que se parte el 36. Uno debe ser un número redondo, terminado en cero.', ['Partir por la mitad deja 4 · 18 dos veces, y 4 · 18 no sale tan fácil. Busca un pedazo redondo.', 'Con 35 queda un pedazo de una columna, pero 4 · 35 sigue siendo larga. Busca un pedazo terminado en cero.', null]],
  ['Lee cuántas columnas quedan. Tienen que ser 49, y cada una se quita completa.', ['Se quita una columna, no un solo cuadro. Cuenta cuántos cuadros tiene de arriba abajo.', null, '49 son las columnas que se quedan. Mira la tira que se quitó y cuenta sus cuadros.']],
  ['Encoge la foto hasta que llene justo el marco pequeño. Mira el producto: debe volver a 1.', ['Multiplicar por −5 da −25: la agranda y la voltea. El opuesto deshace una suma, y aquí se multiplicó.', null, 'Por 0 la foto desaparece. Buscas que vuelva a su tamaño, o sea que el producto dé 1.']],
  ['Mira caja por caja: todas deben tener naranjas y también sus manzanas. ¿A cuáles les faltan?', ['Ahí solo una caja recibió manzanas. El 4 cuenta cajas completas, con las dos frutas.', null, 'Sumaste 4, 6 y 3. El 4 no son frutas: dice cuántas veces se repite la caja.']],
  ['Mira los dos pedazos en que queda partido el 52. Uno debe ser un número redondo, terminado en cero.', [null, 'Esa cambia el orden: 6 · 52 y 52 · 6. En el corte nada cambia de lugar: el 6 aparece en los dos pedazos.', 'El neutro es el número que no cambia nada, como el 1 al multiplicar. En el corte, el 52 sí se partió.']],
]);

xpAvisa('alg-12c', [
  ['Mira dónde cae el reflejo. Tiene que quedar en el 4, a la derecha del cero.', [null, 'Con 4, el reflejo cae al otro lado del cero, no en el 4. Mira cuál punto es el número y cuál es el reflejo.', 'El 0 está justo en el espejo: su reflejo se queda en el mismo sitio.']],
  ['Mira cuántas cajas quedan en el muelle. Cada viaje se lleva 3 hasta que no quede ninguna.', ['Eso es 15 − 3: las cajas que quedan después de un viaje. La pregunta es cuántos viajes hacen falta.', null, 'Multiplicaste 15 por 3. En 45 viajes de 3 cajas se llevarían muchas más de las que hay.']],
  ['Haz los ocho viajes, aunque la lancha vaya vacía. Mira el muelle después de cada uno.', ['Eso sería si cada viaje se llevara una caja. En esta lancha caben 0: mira cuántas salen del muelle.', 'Para vaciar el muelle, algún viaje tendría que llevar cajas. Mira cuántas se han movido en total.', null]],
  ['Mira el plato de la bolsa: todavía tiene pesas al lado. Tiene que quedar sola.', ['Las 8 equilibran la bolsa junto con sus 3 pesas. La bolsa sola pesa menos que todo eso.', null, 'Ahí sumaste las 3 pesas. Para dejar sola la bolsa se quitan de los dos platos, no se agregan.']],
  ['Mira el lado del cuadro verde. Mientras más ancha la tira, más pequeño queda: busca que mida 6.', ['Cada tira va de lado a lado del cuadro grande. Mira la esquina: ¿por ella pasa solo una de las tiras?', 'La esquina está en el cruce de las tiras. Si no se quitara, quedaría pintada: mírala en el dibujo.', null]],
  ['Compara las dos áreas mientras baja el techo. Los anchos son distintos: ¿qué alto las deja iguales?', ['Con alto 1 las áreas son 4 y 9: todavía distintas. Sigue mirando qué pasa al bajar el techo.', null, 'Con alto 4 las áreas son 16 y 36. Mientras más alto el techo, más se separan.']],
  ['Mira cuánto da lo de abajo con el valor que tienes. Buscas el que lo deja en cero.', ['Con 12, abajo queda 2 · 12 − 12, que es 12. El programa puede dividir entre eso. Recuerda que x va multiplicada por 2.', 'El cero prohibido es el de abajo, no el de x. Con x = 0, abajo queda −12 y se puede dividir.', null]],
]);

xpAvisa('alg-12d', [
  ['Mira la altura del pez y cuenta tres metros hacia abajo desde ahí, no desde la superficie.', ['Esa es la altura del pez, y el buzo está más hondo. En la recta vertical, menor es lo que queda más abajo.', null, 'Los separan tres metros: uno está más hondo que el otro. Mira cuál queda más abajo.']],
  ['Mira dónde cae el punto que era el 4: debe llegar a −12, al otro lado del cero.', ['El 12 está más lejos del cero, pero hacia la izquierda. En la recta, mayor es el que queda más a la derecha.', 'Los dos puntos siguen separados después de multiplicar. Mira cuál quedó más a la derecha.', null]],
  ['Mira el resultado de −5x + 4 con cada x. Busca el primer entero que lo deja en −6 o por debajo.', ['Prueba con x = 0, que está en ese grupo: da 4, y 4 no es menor que −6. ¿Qué le pasa al signo al dividir entre −5?', null, 'Prueba con x = 0, que está en ese grupo: da 4 y no cumple. ¿Qué signo queda al dividir un negativo entre otro?']],
  ['Mira el borde derecho del tramo: lleva paréntesis. Busca la última edad entera que queda adentro.', ['El 9 está justo en el borde, y ese borde lleva paréntesis. Compáralo con el borde del 4, que lleva corchete.', null, 'El borde del 9 es un punto hueco: justo ahí el tramo ya terminó. El corchete, que incluye, está en el 4.']],
  ['La punta puede alejarse de 60 hasta 3 mm. Acórtala mientras todavía se acepte.', ['Esa es la mayor que se acepta: queda 3 mm por encima de 60. La pregunta va hacia el otro lado.', null, 'El 3 es cuánto se puede alejar de 60, no lo que mide el tornillo. Un tornillo de 3 mm está muy lejos de 60.']],
  ['Compara las distancias del punto a los dos bordes, 6 y 24. Corre hacia el lado que tenga la mayor.', ['Ese es el largo del tramo, de 6 a 24. Puesto como punto, queda a 12 de un borde y a 6 del otro.', '30 es la suma de los bordes y queda por fuera del tramo. El centro está entre 6 y 24.', null]],
  ['Mira cuánto da −2x con cada número. Tiene que pasar de 6, no solo llegar a 6.', [null, 'El 0 está en ese grupo y da 0, que no pasa de 6. Al dividir entre un negativo, algo más tiene que cambiar.', 'El 0 está en ese grupo y da 0, que no pasa de 6. Mira hacia qué lado del cero están los que cumplen.']],
  ['Mira el peso total: no puede pasar de 20. Si todavía cabe una caja más, súbela.', ['Con 5 cajas son 15 toneladas, y falta sumar el camión vacío. Mira si el puente aguanta ese total.', null, 'Con 6 cajas son 18 toneladas solo de carga. Al puente también le pesa el camión vacío.']],
]);
;
//#archivo js/explora-ari-avisos-razones.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «razones» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('alg-12', [
  ['Mira el último borde de la pila: tiene que llegar justo a la coronilla, sin pasarse.', ['El 21 sale de restar 24 − 3. La pregunta es cuántas cabezas caben en la estatura, no cuántos palmos faltan.', null, 'Dividiste solo el 24 entre 3 y dejaste el 3 de arriba igual. Al simplificar se dividen los dos.']],
  ['Cuenta cuántas cabezas de 5 cm caben en la figura. Deben ser las mismas que en el dibujo de Leonardo.', ['Sumaste 5 + 8. El 8 no son centímetros: dice cuántas veces cabe la cabeza.', null, 'En 45 cm caben 9 cabezas de 5: la figura queda más alargada que el dibujo.']],
  ['Mira si los grupos que tienes todavía se pueden partir en más grupos iguales, sin que sobren frascos.', ['Esos son ocres a azules. La pregunta nombra primero los azules, y ese orden se respeta.', 'Ahí comparas los azules con todos los frascos. La pregunta es por los azules frente a los ocres.', null]],
  ['Mira cuántos baldes van en total, cal y arena juntas. Agrega tandas hasta completar los que pide el muro.', ['Eso es 24 ÷ 3. Pero cada tanda no tiene 3 baldes: a los de arena súmales el de cal.', null, 'El 3 es la arena de una sola tanda. Mira cuántas tandas hicieron falta: cada una trae su balde de cal.']],
  ['Suma todas las pilas y compara con lo que cobra el vendedor. Todas deben crecer por igual.', ['Restaste 54 − 6. Con 48 monedas por cada onza, las seis costarían 288.', null, 'Seis pilas de 8 suman 48 monedas: todavía no alcanza para pagar.']],
  ['Cada centímetro del dibujo son 2 metros. Mira cuántos metros de verdad representa tu muro.', ['Multiplicaste 8 por 2. Un muro de 16 cm en el plano mediría 32 metros de verdad.', null, 'Dividiste 200 entre 8. Pasa todo a las mismas unidades: un centímetro del plano son 2 metros.']],
  ['Compara las dos caras. La razón de ancho a alto debe ser la misma que en 4 × 6.', ['Es el error del que habla el problema: sumar 6 al ancho. Mira la cara: queda más ancha que la del retrato.', null, 'Con ese ancho la cara queda más angosta que en el retrato. Mira por cuánto se multiplicó el alto y haz lo mismo.']],
  ['Cuenta cuántos pies caben, uno sobre otro, en la figura. La razón de Leonardo dice cuántos deben ser.', ['Ahí solo caben 6 pies. Leonardo escribió que el pie es un séptimo de la estatura.', 'Ahí caben 8 pies. El 8 es la razón de la cabeza, y esta huella es de un pie.', null]],
]);

xpAvisa('alg-12e', [
  ['Sigue el rayo que pasa por la punta de la columna. La sombra debe acabar justo donde ese rayo toca el suelo.', ['Sumaste 3 a la sombra porque la columna mide 3 codos más. Compara cuántas veces cabe la vara en la columna.', null, 'Esa sombra sería más larga que la columna. Con este sol, la vara da una sombra más corta que ella.']],
  ['Sigue el rayo por encima de la columna y pon ahí el final de la sombra.', [null, 'Sumaste 4.5 a la sombra porque la columna mide 4.5 más. Busca por cuánto se multiplicó la altura.', 'Multiplicaste 7.5 por 2. Falta dividir entre los 3 codos de la vara: la sombra es más corta que la columna.']],
  ['Cuenta los cuadros de las dos losas. La azul debe crecer hasta tener tantos como la dorada.', ['Sumaste 4 arriba porque abajo se sumó 4. Con 9, la losa azul tiene 36 cuadros y le faltan.', null, '40 son los cuadros de la losa dorada. La azul tiene 4 filas: reparte esos cuadros entre ellas.']],
  ['Mira los estadios recorridos: la caravana tiene que llegar hasta Siena, al final de la recta.', ['En 500 días la caravana llegaría diez veces más lejos que Siena. Mira cuántas veces cabe un día de camino en el viaje.', 'En 5 días a 100 por día apenas se recorren 500 estadios. Mira cuánto falta para Siena.', null]],
  ['Mira cuántos rollos copiarían los ocho en esos días. Solo hay 24: baja hasta que no sobre trabajo.', ['Ahí los días crecen con los escribas. Con más manos el mismo trabajo se acaba antes: compáralo con los 12 de antes.', null, 'Eso sería con el doble de escribas. De 2 a 8 hay más que el doble: mira cuántas veces más manos son.']],
  ['Mira el kilómetro en que va el taxi: tiene que llegar hasta el 10.', ['Doblaste todo el precio, también los 4 mil de subir. ¿Cuántas veces se cobra la subida en un solo viaje?', null, 'Sumaste 5 mil por los 5 km de más. Cada kilómetro cuesta 2 mil.']],
  ['Mira los grados que llevas. La vuelta se completa cuando las tajadas llenan todo el círculo.', ['Multiplicaste 7.2 por 5 000. Los 5 000 estadios son de una tajada completa, no de cada grado.', null, 'Multiplicaste 360 por 5 000, como si cada grado midiera eso. Los 5 000 son de una tajada de 7.2 grados.']],
]);

xpAvisa('alg-12f', [
  ['Mira cuánto queda en el trineo. Sube la carga de todos por igual hasta que no quede nada.', ['Restaste 910 − 7. Con 903 libras, un solo perro llevaría casi toda la carga.', null, 'Eso es dividir entre 10. Siete perros con 91 libras llevan 637: todavía queda carga en el trineo.']],
  ['Mira cuántas galletas van y compáralas con las 2 100 que hacen falta.', ['Con 3 cajas apenas hay 900 galletas. Halla cuántas trae una caja y mira cuántas veces cabe en el total.', 'Con 5 cajas hay 1 500 galletas: faltan. Esas 2 cajas del comienzo ya van en la cuenta total.', null]],
  ['Mira las millas que lleva el bote: tiene que llegar a la isla, a 800.', ['Ahí tarda menos que a 50 millas por día. Con mal tiempo va más lento: ¿tardaría menos o más?', null, 'Sumaste 10 días porque avanza 10 millas menos. A 40 por día, en 26 días pasaría de las 800 millas.']],
  ['Mira las raciones que se gastarían. No pueden pasar de 1 568, ni deben sobrar.', ['Con más hombres comiendo, la comida no puede durar más que los 56 días de antes.', 'Restaste 4 días porque hay 4 hombres más. En 52 días, 32 hombres gastan 1 664 raciones: no alcanza.', null]],
  ['Mira cuántas ollas van listas. Agrega horas hasta completar las 30.', ['Eso es 30 ÷ 5: las ollas que hace cada cocinero, no las horas. Cada uno saca 2 en una hora.', 'Eso tardaría un solo cocinero. Hay cinco trabajando a la vez: junta lo que rinden todos en una hora.', null]],
  ['Mira las carpas: las tres deben quedar en pie, ni antes ni después.', ['Con esa cuenta más hombres tardarían más que los de antes. Mira la escena: ¿el trabajo se alarga o se acorta?', null, 'Restar una hora por cada hombre falla en otros casos: con 10 hombres diría que tardan 0 horas.']],
  ['Mira las tres ollas: se calientan a la vez. Deja correr el tiempo hasta que hiervan.', ['Eso sería calentarlas una después de otra. En la escena cada una tiene su propia estufa.', 'Tres ollas no se reparten el tiempo. Cada una necesita su propio calor: ¿una olla sola hervía en 4 minutos?', null]],
  ['Mira la comida que queda. Deja pasar los días hasta que se acabe justo el último saco.', ['Eso es dividir entre 10. Son 28 personas comiendo: cada día se gastan 28 libras.', 'En 70 días gastan 1 960 libras: todavía queda comida. Mira cuántas veces cabe el gasto diario en el total.', null]],
]);

xpAvisa('alg-13', [
  ['Divide el tablero en grupos de 20 cuadros: en cada grupo van pintados 9, como en la sala.', ['Sumaste 80 a los dos. Con 89 de cada 100 la sala estaría casi llena, y no llega ni a la mitad.', null, 'Son 9 de 20, no 9 de 100. El tablero es más grande: los pintados crecen en la misma proporción.']],
  ['Cuenta el tablero de 5 en 5 cuadros: de cada grupo se pintan 3.', ['Juntaste las cifras 3 y 5. Con 35 de cada 100 no habría ni la mitad ocupada, y 3 de 5 es más de la mitad.', 'Juntaste las cifras al revés. Mira cuántos grupos de 5 caben en 100: de cada uno se pintan 3.', null]],
  ['Mira el porcentaje que marca la venda desenrollada: debe llegar al que pide el problema.', ['30 es el porcentaje, no los centímetros. Serían 30 cm si la venda midiera 100, y mide más.', null, 'Restaste 250 − 30. El 30 % es una parte menor que la mitad, y 220 es casi toda la venda.']],
  ['Cada trozo es una cuarta parte. Mira qué porcentaje llevan los trozos que tomaste.', [null, 'Eso es un solo trozo, el 25 %. Mira cuántos trozos hacen falta para el 75 %.', '75 es el porcentaje. Serían 75 raciones si hubiera 100 en total, y hay más.']],
  ['Mira cuántas camas ocupadas marca. Corre hasta que sean 21, no hasta el 21 %.', ['21 son las camas. Serían el 21 % si la sala tuviera 100, y tiene menos.', '39 son las camas libres: 60 − 21. La pregunta es qué parte del total son las ocupadas.', null]],
  ['Mira el porcentaje que suman los bloques: el hospital completo es el 100 %.', ['Sumaste 27 camas y 30 por ciento. Son cosas distintas: halla primero cuántas camas trae un bloque de 10 %.', null, 'Eso es 27 por 3. Cada 27 son tres bloques: mira en la escena el bloque que todavía falta para completar el hospital.']],
  ['Mira la marca de porcentaje: 100 % es la altura de antes. Tiene que pasar bastante de ahí.', ['Sumaste 40 + 250. El 250 es un porcentaje de la altura, no centímetros que se añaden.', null, 'Eso es menos de lo que ya medía. Un porcentaje mayor que 100 % da más que la altura de antes.']],
  ['Mira cuántos enfermos salen con ese porcentaje. En la sala B hay 12 de 60.', ['Ahí miraste solo la cantidad de enfermos. En A son 30, pero repartidos entre 300: compara de cada 100.', null, 'Para ser igual, las dos barras tendrían la misma altura. Compara el porcentaje de A con el de la otra.']],
  ['Mira cuántas muertes da esa porción y compáralas con las 2 761 por enfermedad.', ['Con 28 % serían unas 890 muertes. Las de enfermedad son mucho más de la mitad del círculo.', 'Con 61 % serían unas 1 930 muertes, y fueron 2 761. A la porción todavía le falta.', null]],
]);

xpAvisa('alg-13c', [
  ['Mira el porcentaje que marca la venda: tiene que llegar al 20 %.', [null, '20 es el porcentaje. Serían 20 si el total fuera 100, y aquí es 150.', 'Restaste 150 − 20. Aquí se pide la parte que es el 20 %, bastante menor que la mitad.']],
  ['Mira el porcentaje que has quitado de la columna: debe llegar al descuento del canasto.', ['Restaste 90 − 30. El 30 es un porcentaje: calcula primero cuántos miles son de esos 90.', 'Eso es lo que te descuentan. La pregunta es cuánto queda por pagar.', null]],
  ['Mira la columna: lo de antes completo y encima un pedacito, que es solo 5 de cada 100.', ['Con 1.5 el arriendo sube la mitad: de 40 pasa a 60. Un 5 % es un pedazo mucho más pequeño.', null, 'Con 0.05 quedaría solo la parte que sube, y el arriendo bajaría a 2. Falta contar lo que ya se pagaba.']],
  ['Prueba un precio de antes y mira a cuánto llega con el 20 % encima. Debe dar 180.', ['Ahí le quitaste 20 % a 180. Pruébalo: 144 más su 20 % da 172.8, y no llega.', 'Restaste 20 de 180. El 20 % de 160 es 32, no 20: con impuesto pasaría de 180.', null]],
  ['Mira la altura de la columna de la derecha: tiene que igualar los 92 del pan nuevo.', [null, '12 es lo que subió en plata. Compáralo con el precio de antes, que no era 100.', 'Ahí comparaste la subida con 92. El aumento se mide sobre el precio de antes de subir.']],
  ['Mira cuántos miles quita ese porcentaje a la chaqueta: deben ser 10 mil.', ['El 25 % de 200 mil son 50 mil. A la chaqueta le quitaron mucho menos que eso.', null, 'El 10 % de 200 mil son 20 mil. 10 mil son los pesos que le quitan, no el porcentaje.']],
  ['Suma lo de las tres personas: debe dar el 20 % del pan de 120. Mira cuánto falta.', ['Eso es el 20 % de todo el pan. Quien cultivó y quien molió ya entregaron su parte: aquí cuenta solo lo añadido.', null, 'Eso es el 20 % de 70, el precio de la harina. Mira cuánto se le añadió desde ahí hasta 120.']],
]);

xpAvisa('alg-13d', [
  ['Mira la columna: las ballenas de antes completas y encima un pedazo, que es 10 de cada 100.', ['Por 10 habría 3 000 ballenas. El factor debe dejar las 300 que había y sumarles solo un pedazo.', 'Con 1.01 aumentan apenas 1 %: serían 3 ballenas más. Escribe 10 % como decimal antes de sumarlo.', null]],
  ['Mira la baja del segundo año: debe quitar el 40 % de lo que había después de subir.', ['Restaste los porcentajes: 40 − 25 = 15, y quitaste 15 %. Pero el segundo se calcula sobre otra cantidad.', null, 'Ahí sumaste 25 y restaste 40 como ballenas. Son porcentajes: halla primero cuántas son en cada año.']],
  ['El segundo descuento quita la mitad de lo que quedaba. Mira cuánto queda y pon ahí el borde.', ['Sumaste 20 y 50. El segundo descuento no se aplica al precio completo, solo a lo que quedaba.', 'Esa es la parte que pagas. El descuento es todo lo demás.', null]],
  ['Primero sube y después baja sobre lo ya subido. Mira en cuánto termina el 100 y busca ese factor.', [null, 'Restaste 50 − 20. El 20 % de baja se calcula sobre el precio ya subido, y ahí pesa más.', 'Tras subir quedó en 150. Para acabar por debajo de 100 tendría que perder más de 50, y pierde el 20 %.']],
  ['Mira la cantidad de cada año. Busca el primero que pase de 200, sin saltarte ninguno.', ['Ahí sumaste 7 ballenas cada año. El 7 % se calcula sobre las que ya hay: cada año son más.', null, 'Dividiste 200 entre 7. Ya hay 100 al comienzo, y además cada año el aumento es mayor.']],
  ['Mira la última columna: tiene que volver a la altura de 100, no quedarse corta.', ['El 60 % de 40 son 24: llegaría apenas a 64. Ahora el porcentaje se mide sobre 40.', 'Subir 100 % es doblar: de 40 llegaría a 80. Mira cuánto falta todavía.', null]],
  ['El segundo descuento quita 60 de cada 100 de lo que quedaba. Baja el borde hasta dejar solo el resto.', ['Tras el primer descuento queda el 60 % del precio. El segundo quita una parte de eso, no todo.', null, '50 es el promedio de 40 y 60. Solo con el primer descuento ya pagas 60 %, y el segundo quita más de la mitad de eso.']],
  ['Mira la raya de 27 000. Sigue doblando hasta la primera vez que la pases.', ['60 es cuántas veces cabe 450 en 27 000. Al doblar no sumas 450 cada vez: lo que hay crece mucho más rápido.', 'Eso es la mitad de 60. Tras doblar 30 veces habría cientos de miles de millones. Dobla paso a paso: 2, 4, 8…', null]],
]);
;
//#archivo js/explora-ari-avisos-potencias.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «potencias» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).

xpAvisa('alg-21a', [
  ['Mira el largo de la tira: cada doblez lo deja en la mitad. Tiene que medir 150 m.', [null, 'Ahí contaste también los 1 200 del comienzo, cuando la tira aún no tiene dobleces.', '8 es entre cuánto quedó dividida la tira en total. Cada doblez divide entre 2: cuenta los pasos.']],
  ['Mira cuántas capas hay: cada doblez las duplica. Busca que sean 16.', [null, 'Dividiste 16 entre 2. Pero cada doblez duplica todas las capas, no añade dos: con 8 dobleces habría 256.', '16 son las capas. Cuenta cuántas veces hay que duplicar, empezando en una sola capa.']],
  ['Mira la arista: debe tener 3 rollos a lo largo, a lo ancho y a lo alto.', ['Esos son los rollos de un solo piso. Mira la altura de la caja: hay más pisos encima.', null, 'Sumaste 3 + 3. Cada fila de 3 se repite a lo ancho y el piso entero se repite hacia arriba.']],
  ['Cuenta cuántas veces aparece el factor: eso va arriba, en pequeño. El número que se repite va abajo.'],
  ['Cuenta las vueltas de la cinta: cada factor −2 la dobla de largo y la pasa al otro lado.', ['El tamaño está bien. Mira de qué lado termina la cinta: cada vuelta la cruza, y son cuatro vueltas.', 'Ahí multiplicaste −2 por 4, o te detuviste una vuelta antes. Cada factor duplica el largo y cambia de lado.', null]],
  ['Baja escalón por escalón, dividiendo entre 5, hasta que el exponente marque 0.', ['Cada escalón divide entre 5, no resta. Al dividir 5 entre 5 siempre queda algo.', 'Ese es el valor del escalón de arriba. Falta bajar otro, y en cada bajada se divide entre la base.', null]],
  ['Mira en cuántas partes iguales quedó el ancho: deben ser ocho, y solo ves una.', [null, 'El 8 cuenta las partes, no los dobleces. Con ocho dobleces quedarían 256 partes.', 'Eso es −8, un número bajo cero. El ancho se achica, pero sigue siendo un pedazo de papel.']],
  ['Sigue bajando la escalera: después del exponente 0 cada escalón vuelve a dividir entre 5.', ['El menos del exponente no pasa al resultado. Al dividir entre 5 algo positivo, sigue siendo positivo.', null, 'Multiplicaste 5 por −2. El exponente cuenta escalones: cada uno divide entre 5 y nunca cruza el cero.']],
  ['Mira las dos pilas y baja dobleces hasta que tengan la misma altura.', ['Con 4 dobleces una pila tenía 8 capas y la otra 16. Mira cómo se separan al subir.', null, 'Mira las dos pilas donde las dejaste: ahí tienen las mismas capas.']],
  ['Compara la pila con la persona. Al último doblez que se queda corto súmale otro.', [null, '160 son los centímetros de la persona. Cada doblez duplica la pila: con muchos menos ya la alcanza.', '16 000 son las capas que hacen falta, no los dobleces. Cada doblez duplica las capas que hay.']],
]);

xpAvisa('alg-21b', [
  ['Cuenta los ceros que lleva el 1 y compáralos con los de 10 000.', ['Esa potencia es 1 000. Cuenta otra vez los ceros de 10 000.', null, 'Cambiaste los lugares: ahí el 4 se multiplica por sí mismo diez veces. Lo que se repite aquí es el 10.']],
  ['Cuenta todos los factores de la cuerda, los que había y los dorados: tienen que ser 13.', [null, 'Ese es el total al que se llega. Ya había 8 factores: cuenta solo los dorados.', 'Sumaste 8 y 13. El 13 ya incluye los 8 que había: cuenta solo los que se añadieron.']],
  ['Cuenta los factores de las dos potencias juntas. La base se queda igual, y una letra sola vale por un factor.'],
  ['Mira los factores que quedan arriba después de tachar parejas: deben ser 3.', [null, 'Sumaste 7 y 3. Con tantos montones de 10³ harían falta 10¹³ granos, y solo hay 10⁷.', 'Eso es lo que lleva cada montón. Los montones son los factores que pusiste abajo.']],
  ['Cuenta los factores de abajo: el divisor es 10⁵, y arriba solo hay dos para tachar.', ['Restaste al revés, 5 − 2. Los factores que sobran están abajo: el resultado es menor que 1.', 'El tamaño del exponente está bien, pero un número positivo entre otro positivo no da negativo. Mira dónde sobran factores.', null]],
  ['Cuenta las bolsas: deben ser tres, cada una con sus 8 factores.', ['Sumaste 8 y 3. El 3 no son factores: dice cuántas bolsas de 8 hay.', null, 'Elevaste 8 al cubo. Cuenta los factores de la escena: tres bolsas con 8 cada una.']],
  ['Mira el lado del cuadrado en baldosas de lado a: tienen que caber cuatro.', ['Ahí solo se elevó la a. Cuenta las baldosas del dibujo: hay cuatro a lo ancho y también a lo alto.', 'Eso es 4 por 2. Elevar al cuadrado es multiplicar el lado por sí mismo, no por 2.', null]],
  ['Mira las partes pintadas: deben ser 3 de las 4 a lo ancho y otras tantas a lo alto.', [null, 'Ahí se dobló cada número. Cuenta los cuadritos: los pintados y todos los del cuadrado.', 'El total de cuadritos está bien, pero pintaste más de una fila. Cuéntalos todos, no solo los de una.']],
  ['Pasa por cada 4 que siga entero. Mientras quede alguno, no todo está en la misma base.', ['Multiplicaste las bases 4 y 2 y sumaste los exponentes. Los exponentes solo se suman si la base es la misma.', 'Sumaste 3 y 4 como si cada 4 fuera un solo 2. Mira cuántos doses salen al partir cada 4.', null]],
  ['Mira en qué exponente vas. Divide, bajando de uno en uno, hasta que quede 10⁴.', ['Ese es el lugar donde quieres caer. La pregunta es cuánto hay que bajar para llegar ahí.', 'Ahí sumaste 4 + 2. Una potencia elevada a otra repite el grupo: mira hasta dónde llegó el primer salto.', null]],
  ['Estira el pedazo que se suma al 2 hasta que mida 3. Mira todas las piezas del cuadrado grande.', ['Eso es 4 + 9: solo los dos cuadrados. Mira los rectángulos que quedan entre ellos.', null, 'Multiplicaste 5 por 2. El cuadrado grande mide 5 de lado: cuenta filas y columnas.']],
  ['Mira los ceros a lo ancho: la esfera de Aristarco tiene cuatro más que el «mundo» de entonces.', ['Ahí solo creció a lo ancho. Una esfera crece también a lo alto y a lo hondo.', null, 'Multiplicaste 51 por 12. Al multiplicar potencias de 10, los factores se juntan: ¿se suman o se multiplican los exponentes?']],
]);

xpAvisa('alg-22a', [
  ['Mira la medida del lado y jala la esquina hasta que sea 6.', ['Eso es 6 por 2. El exponente dice que el lado se multiplica por sí mismo: cuenta filas y columnas.', null, 'Eso es lo que mide el borde: cuatro lados de 6. La pregunta es por las baldosas de adentro.']],
  ['Mira cuántas baldosas tiene el cuadrado: deben ser 64.', ['Es la mitad de 64. Un cuadrado de lado 32 tendría más de mil baldosas.', null, 'Es 64 entre 4. Un cuadrado de lado 16 tiene 256 baldosas, muchas más que 64.']],
  ['Mira cuántos cubitos tiene el cubo: deben ser 27.', ['Repartiste 27 en partes iguales, y una raíz no reparte. Con arista 9, el cubo tendría 729 cubitos.', null, 'Es la mitad de 27. Con esa arista cabrían más de dos mil cubitos.']],
  ['Eleva cada ficha a lo que dice el índice y mira si vuelve lo de adentro. Al cuadrado, la raíz se deshace.'],
  ['Mira el área del cuadrado: busca la que quede más cerca de 30, aunque se pase un poquito.', [null, 'Un cuadrado de lado 6 ya tiene 36, más que 30. El lado tiene que ser menor.', 'Ahí está la mitad de 30. Un cuadrado de lado 14 tiene 196: se pasa muchísimo.']],
  ['Mira de qué lado del cero cae el cubo y a qué distancia. Tiene que llegar a −27.', ['Eso pasa con las raíces cuadradas. Con tres factores iguales sí se puede llegar a un negativo: mira la recta.', 'El tamaño está bien, pero 3 · 3 · 3 cae en 27, al lado derecho del cero.', null]],
  ['Mira la distancia del planeta: es el cuadrado del número que mueves, y debe ser 16.', ['Multiplicaste 16 por 3/2. El exponente no multiplica: el 2 pide una raíz y el 3, un cubo.', null, '16 es la distancia. A los años se llega sacando la raíz y elevando al cubo el resultado.']],
  ['El número de abajo del exponente dice qué raíz sacar. El de arriba, a cuánto elevar después.'],
  ['Mira los huecos del marco: con las 25 baldosas no debe quedar ninguno.', ['Sumaste las raíces, 3 + 4. Un marco de lado 7 tiene 49 lugares y solo hay 25 baldosas.', null, 'Es la mitad de 25. Un marco de ese lado pediría más de 150 baldosas.']],
  ['Mira el resultado de T por T: tiene que acercarse lo más posible a 140.6.', ['Eso se parece a la distancia, 5.2. Con 5 años, T por T da 25, muy lejos de 140.6.', null, 'Es la mitad de 140. Con 70 años, T por T da 4 900: se pasa muchísimo.']],
]);

xpAvisa('alg-22b', [
  ['Compara las dos razones, la de la hoja entera y la de la doblada: deben ser iguales.', ['Con 1.5 la hoja doblada da cerca de 1.3: más ancha que la entera. Todavía no tienen la misma forma.', null, 'Con 1.2 la hoja doblada da cerca de 1.7: más alargada que la entera. Te pasaste al acortar.']],
  ['Mira lo que da el largo al cuadrado: debe ser 32. Cada ladrillo mide √2.', [null, '16 es 32 entre 2. Falta un paso: al meter los ladrillos en la raíz, su número va al cuadrado.', 'Restaste 32 − 2. Con 30 ladrillos el largo pasa de 42, y √32 no llega ni a 6.']],
  ['Busca factores repetidos adentro: cada pareja igual sale como uno solo. ¿Queda alguna pareja?', ['36 es el producto de las parejas adentro. De cada pareja sale un solo número, no los dos.', null, 'Cambiaste los lugares. Afuera va un número por cada pareja, y adentro el factor que se quedó solo.']],
  ['Mira el pedazo dorado: solo, su largo al cuadrado debe dar 8. ¿Cuántos ladrillos de √2 son?', ['Sumaste 18 + 8 dentro de la raíz. Mide los ladrillos: √26 es cerca de 5.1, y puestos en fila llegan más lejos.', null, 'Contaste bien los ladrillos, pero también sumaste lo de adentro. Cada ladrillo sigue midiendo √2.']],
  ['Mira cuántas baldosas hay por fila y cuántas filas: en un cuadrado son iguales.', ['Sumaste 3 + 12. Al multiplicar raíces, lo de adentro se multiplica: cuenta las baldosas del rectángulo.', 'Esas son todas las baldosas, lo que queda dentro de la raíz. La respuesta es el lado del cuadrado.', null]],
  ['Mira las filas de baldosas: el rectángulo debe quedar con el mismo número a lo ancho y a lo alto.', ['Hiciste 12 entre 6, pero abajo está la raíz de 6, no 6. ¿Qué quedó arriba al multiplicar por esa raíz?', 'Compruébalo al cuadrado: 144 ÷ 6 da 24, y 6√2 al cuadrado da 72. Mira cuál número queda en la raíz.', null]],
  ['Lleva el pedazo dorado del todo, hasta que forme un solo rectángulo con el azul.', [null, 'Por ella misma sale un cuadrado: 5 + 2 − 2√10, y vuelve a quedar una raíz. Mira los dos lados del rectángulo.', 'Restaste 5 − 2 dentro de una raíz. Mira el rectángulo: uno de sus lados es largo, con los dos pedazos juntos.']],
  ['Mira dónde termina el segundo pedazo, pegado al final del primero. Ahí va la marca.', ['Eso mide √5. Pero √2 ya mide 1.4, y todavía falta pegarle √3 completo.', null, 'Sumaste 2 + 3 sin las raíces. Los pedazos miden √2 y √3, bastante menos que 2 y 3.']],
  ['Compara la hoja entera con la doblada. Alárgala hasta que tengan la misma forma.', ['Eso es 210 por 1.2. La raíz de 2 es más grande: 1.2 · 1.2 da apenas 1.44.', null, 'Eso es 210 por 2, sin sacar la raíz. La hoja sería dos veces más larga que ancha.']],
]);
;
//#archivo js/explora-ari-avisos-logaritmos.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «logaritmos» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-logaritmos-1', [
  ['Cada aumento multiplica otra vez por 10. Cuenta cuántos llevas y compáralos con los que pide el enunciado.', ['Eso es $10 \\cdot 3$: el 10 sumado tres veces. Aquí cada aumento multiplica por 10 lo que ya tenías.', '300 sale de multiplicar dos veces por 10 y luego por 3. El 3 no se multiplica: dice cuántos dieces hay.', null]],
  ['Mira cuántas personas saben en cada ronda y sigue avanzando hasta que sea todo el edificio.', ['Eso es partir 128 a la mitad una sola vez. La pregunta es cuántas veces se duplica, desde una persona hasta llegar a todas.', 'Con tantas rondas sobrarían avisos: cada una duplica, y en la décima ya sabrían más de mil personas.', null]],
  ['En $\\log_5 25 = 2$, el número pequeño de abajo va en el riel de la base. El otro riel debe llevarte a 25.', ['La base es el número pequeño, el que va debajo de «log». Mira en qué riel quedó el 2.', null, 'El número es 25, lo que da la potencia. El 2 está al otro lado del igual: es lo que vale el logaritmo.']],
  ['Cada ronda multiplica por 3 las personas que saben. Compara ese total con el que pide el enunciado.', ['Un salto de «por 3» es más grande que uno de «por 2». Mira si con esos saltos el camino se alarga o se acorta.', null, '27 es $81 \\div 3$: eso deshace una sola ronda. El logaritmo cuenta todas las rondas desde la primera persona.']],
  ['Cada paso de la regla le agrega un cero al número. Mira qué objeto aparece y párate en la abeja.', [null, 'Contaste las cifras, y el 1 también es una cifra. Cada paso de la regla agrega un cero: cuenta solo los ceros.', 'Eso es $10\\,000 \\div 10$: otro tamaño, no un logaritmo. El logaritmo es la marca de la regla: cuántas veces va el 10.']],
  ['Cada piso hacia abajo divide entre 10. Lee la fracción del piso donde estás y compárala con una milésima.', ['Ese piso está arriba del 1: ahí se multiplica por 10 y se llega a mil. Mira de qué lado del 1 quedó la cabina.', null, 'Sí hay un piso para ese tamaño: al dividir entre 10 se sigue bajando desde el 1. Lee la marca que tiene la cabina.']],
  ['La línea marca 25. Busca dos torres seguidas: una debe quedar por debajo de la línea y la otra, por encima.', ['Esas torres miden 8 y 16: las dos se quedan cortas. El 25 tiene que quedar en medio de las dos.', null, 'Por ahí queda $25 \\div 2$. El logaritmo no parte el 25: dice cuántas veces se duplica. Lee los números bajo las torres.']],
  ['Cuenta los cuadritos: cada 9 que pones multiplica por 9 los que había. Detente al llegar a 81.', ['Eso es $81 \\div 9$, lo que da la división. El logaritmo cuenta otra cosa: cuántos nueves se multiplicaron.', null, '$9 \\cdot 9 \\cdot 9$ son 729 cuadritos: se pasa de 81. Cuenta los nueves que hay en la figura.']],
  ['Cada magnitud más multiplica la onda por 10. Mira cuántas veces la de Armenia va la onda de Tumaco.', ['Una magnitud más hace la onda 10 veces mayor. La de Tumaco es 100 veces la de Armenia.', null, 'Eso es el doble de 6.1. La magnitud no se duplica: sube un paso cada vez que la onda se hace 10 veces mayor.']],
]);

xpAvisa('ari-logaritmos-2', [
  ['La fila de abajo trae los números. Busca ahí el 16 y mira qué dice la fila de arriba en esa columna.', ['Eso es $16 \\div 2$, una sola división. La fila de arriba cuenta cuántos doses se multiplican para llegar a 16.', null, 'El 2 es la base, el número que se repite. Falta decir cuántas veces va: eso está en la fila de arriba.']],
  ['Las tiras no pueden montarse ni dejar un hueco. La segunda arranca justo donde se acaba la primera.', ['Multiplicaste los logaritmos. Al unir las tiras se cuentan los doses de una y los de la otra: cuenta todas las fichas.', null, '64 es lo que da $4 \\cdot 16$. El logaritmo pregunta otra cosa: cuántos doses se multiplican para formar ese número.']],
  ['Cada 5 de abajo se tacha con uno de arriba. Mira si abajo todavía queda alguno sin tachar.', ['125 es lo que da la división. El logaritmo no es ese número: es cuántos cincos quedan arriba sin tachar.', 'Dividiste los logaritmos. Mira la figura: al tachar parejas, ¿los cincos de arriba se reparten en grupos o se van quitando?', null]],
  ['Cada fila es una copia de 8. Cuenta las filas y compáralas con el exponente que lleva el 8.', ['Eso suma los doses de una fila con el número de filas. Mira la figura: ¿cuántos doses hay en todas las filas?', null, 'Ahí cada fila nueva triplicaría los doses. En la figura, cada copia agrega siempre la misma cantidad.']],
  ['Mira los extremos de la derecha: el final de la regla roja debe coincidir con el final de la azul.', ['Restaste los números: $80 - 5$. Restar logaritmos viene de dividir. ¿Cuántas veces cabe el 5 en el 80?', null, '400 es $80 \\cdot 5$, y multiplicar alarga. Aquí la roja le quita un pedazo a la azul: lo que sobra es más corto.']],
  ['Una tira multiplica por 10 y la otra pasa al doble o a la mitad. Lee el número de la marca y compáralo con 500.', [null, 'Haz el camino: 100, 200, 400. Se queda corto, y otro «por 2» ya se pasa de 500.', 'Eso da 998. La tira del 2 no quita unidades: pasa al doble o a la mitad.']],
  ['Mira qué hace cada número dentro del paréntesis: el que multiplica sube y el que divide baja. El exponente dice cuánto.', ['El 2 está multiplicando dentro del logaritmo, y lo que multiplica suma. Busca qué número está dividiendo.', 'El 11 tiene delante un signo de multiplicar, así que suma. Busca qué número tiene delante el de dividir.', null]],
  ['A la izquierda están las fichas de 8 + 8. Baja el exponente hasta que a la derecha haya la misma cantidad.', ['Ese 6 es 3 + 3, y con 6 doses salen 64 fichas. Eso sirve para $8 \\cdot 8$, y aquí los ochos se suman.', null, '9 es $3 \\cdot 3$, y con 9 doses habría 512 fichas. Cuenta las de la izquierda antes de buscar el exponente.']],
  ['El segundo tramo debe arrancar justo donde se acaba el primero, sin montarse ni dejar un hueco.', ['Los que se multiplican son los números, no sus logaritmos. En la figura un tramo sigue al otro: mira dónde acaban.', null, 'Eso da 2, o sea unos 100 km en todo un año. En un solo segundo la luz ya recorre mucho más.']],
]);

xpAvisa('ari-logaritmos-3', [
  ['Cada paso deja la mitad de lo que había. Lee la fracción que queda y sigue hasta la que pide el enunciado.', ['El 8 dice en cuántas partes se dividió, no cuántas veces se partió. Cada mitad duplica el número de abajo.', 'Eso es la mitad de 8, no una cuenta de mitades. Con 4 pasos quedaría $\\tfrac{1}{16}$, menos de lo que pide el enunciado.', null]],
  ['La pregunta ya trae dos piezas: cuántas veces y a cuánto se llega. El marco va sobre la otra.', ['La potencia sirve cuando no sabes a cuánto se llega. Aquí eso ya lo dice la pregunta: 243.', null, 'El logaritmo sirve cuando no sabes cuántas veces se multiplica. Aquí eso ya lo dice la pregunta: 5 veces.']],
  ['Mira lo que sale de la segunda máquina: tiene que ser el mismo 6 que entró en la primera.', ['La raíz de 64 es 8. Deshace un número multiplicado por sí mismo, y aquí el 6 entró como exponente del 2.', '$64 \\div 2$ es 32: eso quita uno solo de los doses. El 6 dice cuántos doses hay, y la máquina debe contarlos todos.', null]],
  ['La raíz cuarta pide cuatro partes iguales. Cuenta los grupos que hay y sigue repartiendo si faltan.', ['Restar quitaría doses, y en la figura no se va ninguno: se reparten. Mira cuántos quedan en cada grupo.', null, 'Eso reparte el número 256. Lo que se reparte son sus ocho doses, porque el logaritmo cuenta doses.']],
  ['Mira qué números necesita cada operación. Va primero la que ya los tiene todos.', ['Para restar hay que saber cuánto se le quita a 20. Eso es $3 \\cdot \\log_2 16$, y todavía no está calculado.', 'Para multiplicar por 3 hace falta otro número. Ese otro sigue escrito sin calcular: búscalo en la cuenta.', null]],
  ['Todavía quedan cajas cerradas. Abre siempre la de más adentro y sigue hasta que no quede ninguna.', [null, 'Un 1 está debajo del techo de la raíz y el otro está afuera: no se pueden juntar. Mira cuál caja está más adentro.', 'Bajo el techo no está solo el 50: también hay una resta. La raíz espera a que adentro quede un solo número.']],
  ['Lee cuánto da la raíz más 3: debe dar 9. Si se queda corto, agranda el cuadrado. Si se pasa, achícalo.', ['Eso es lo que debe dar la raíz, el lado del cuadrado. El número borrado está debajo de la raíz: es el área.', null, 'La raíz de 81 es 9, y todavía falta sumarle el logaritmo: se pasa. La raíz sola tiene que dar menos.']],
  ['El número que multiplica al logaritmo dice cuántas bolsas van. Las fichas sueltas ya están puestas.', ['Eso es $7 \\cdot 2$: metiste las 4 sueltas en bolsas. El 3 solo multiplica al logaritmo.', null, 'Ahí cada bolsa tendría 100 fichas. Cada bolsa trae log 100, y eso cuenta los ceros del 100.']],
  ['Busca los 12 400 años en la línea. La marca va en la última mitad que ya se completó antes de esa fecha.', ['La mitad queda a los 5 730 años. Este carbón es mucho más antiguo: mira cuántas marcas de la línea ya pasó.', null, 'Cada 5 730 años se va la mitad de lo que hay, y la otra mitad se queda. Mira cuántos átomos siguen ahí.']],
]);
;
//#archivo js/explora-ari-avisos-medidas.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «medidas» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-medidas-1', [
  ['Entre los dos tramos no debe quedar un hueco ni montarse uno sobre otro. Juntos hacen el arco completo.', ['Con 343 los dos tramos sumarían 1 086 km y se pasarían del arco. Revisa la resta de las decenas.', null, 'Eso es sumar los dos números. El arco completo mide 1 076 km: un tramo no puede medir más que todo el arco.']],
  ['La pluma empieza en la marca 3. Cuenta los centímetros desde ahí, no desde el 0, y mira cuánto lleva.', ['Ahí terminaría si la pluma empezara en 0. De la marca 3 a la 6.5 solo hay 3.5 cm.', 'Restaste el comienzo. Desde la marca 3 hasta la 3.5 la pluma mediría apenas medio centímetro.', null]],
  ['La raya de 1 L marca los 1 000 mililitros. Mira si el nivel ya la toca o si la pasó.', [null, 'Con 2 vasos hay 400 mL y el nivel no llega ni a la mitad. Compara con los mililitros que tiene un litro.', '20 vasos de 200 son 4 000 mL, o sea 4 litros. En la jarra solo cabe uno.']],
  ['Pregunta qué se mide en cada cosa: el largo, la masa o lo que le cabe. Luego piensa si 200 de eso es creíble.'],
  ['La barra está partida en décimas de metro. Cuenta las décimas hasta llegar a 0.6 m.', ['El 6 cuenta décimas de metro, los pedazos grandes de la barra. Cada uno tiene varios centímetros adentro.', null, 'El 600 cuenta milímetros. Con 600 centímetros el paso mediría 6 metros: se saldría de la barra.']],
  ['La altura no cambia, solo la unidad. Busca en la escalera el escalón que dice «m» y deja la bola ahí.', ['Eso es dividir entre 10 una sola vez: te quedaste en los decímetros. Cuenta los escalones que hay de cm a m.', 'Eso es multiplicar por 100, como al bajar la escalera. El metro es más grande que el centímetro: caben menos en la torre.', null]],
  ['Mira el brazo largo: si se levanta, aleja el pilón. Si se cae, acércalo. Debe quedar derecho.', ['Sumaste 0.8 y 450 como si fueran lo mismo. Uno está en kilos y el otro en gramos: pásalos a la misma unidad.', null, 'Ahí tomaste 0.8 kg como 80 g. Un kilo tiene 1 000 gramos: piensa cuántos hay en 8 décimas de kilo.']],
  ['Las rayitas pequeñas son milímetros. Cuenta desde el 7, donde se acaba la primera tira, las que mide la azul.', [null, 'Sumaste 7 y 5 como si todo fueran centímetros. La tira azul mide 5 rayitas pequeñas, no 5 centímetros.', '75 es la cuenta en milímetros, no en centímetros. Con 75 cm las tiras se saldrían de la regla.']],
  ['La vuelta termina donde empezó, en el polo. Mira si el recorrido ya rodeó toda la Tierra.', ['Eso es solo del polo al ecuador. Mira cuántos tramos como ese hacen falta para rodear toda la Tierra.', 'Ahí cada cuarto de vuelta mediría 1 000 km. Pasa otra vez los 10 000 000 m a kilómetros: se divide entre 1 000.', null]],
]);

xpAvisa('ari-medidas-2', [
  ['El lago está partido en 100 cuadros iguales. El por ciento dice cuántos deben quedar con agua.', ['Cambiaste el 25 % por 25 mil. El 25 % es una parte de los 68 000: piensa en 25 de cada 100 cuadros.', null, 'Esa es la parte que se secó. La pregunta es por los cuadros que todavía tienen agua.']],
  ['Mira el número del área mientras mueves el lado. Si al seguir empieza a bajar, ya pasaste por el mejor punto.', ['Gasta los 28 m de malla, pero es una tira tan angosta que adentro solo caben 13 cuadros. Compara el área, no el largo.', 'Adentro caben 40 cuadros, y todavía se puede ganar más. Mira qué pasa con el área si acortas el largo.', null]],
  ['El metro cuadrado va en columnas de 10 cuadritos. Mira qué parte del metro cuadrado es cada columna.', ['El 3 cuenta columnas. Cada columna tiene varios decímetros cuadrados: cuenta los cuadritos.', null, 'El metro cuadrado completo tiene 100 dm². Con 300 tendrías tres metros cuadrados, y el remiendo no llega ni a uno.']],
  ['Una hectárea son 10 000 metros cuadrados. Mira el área del campo: si falta, estíralo. Si sobra, recógelo.', ['Con 50 m de largo sería un cuadrado de 2 500 m²: falta campo. Piensa cuántas veces cabe el ancho en el área.', 'Restaste un largo de un área. El área sale de multiplicar: piensa por cuánto hay que multiplicar el 50.', null]],
  ['Cada vez que sube el nivel se agrega una capa entera de cubos. Cuenta las capas que ya hay.', [null, 'Eso es 5 + 3 + 4. Sumar los lados no cuenta cubos: mira cuántos hay en una sola capa.', 'Eso es $5 \\cdot 4$: solo los cubos de la cara del frente. Detrás hay más filas.']],
  ['El rótulo del agua dice cuántos milímetros han caído. Compáralo con la lluvia del enunciado.', ['Ahí el suelo tendría solo 10 dm². Un metro cuadrado son 100 dm²: mira la cuenta que acompaña la figura.', null, 'Multiplicaste los milímetros por 100 sin cambiar la unidad. Primero pasa el alto a decímetros.']],
  ['Mira los litros que marca la pecera mientras sube el nivel. Cada decímetro de alto agrega una capa completa.', ['Eso es $96 \\div 8$: usaste un solo lado del fondo. El fondo también mide 4 dm hacia el otro lado.', null, 'Con 8 dm de alto habría 256 litros. Mira cuántos litros trae una capa de 1 dm y cuántas capas hacen 96.']],
  ['Lee cuánto mide el lado en la figura y sigue abriendo la esquina hasta los 6 m del enunciado.', ['18 es el doble de 9, como si creciera un solo lado. Mira la figura: el estanque crece a lo largo y también a lo ancho.', null, '15 es 9 + 6: sumaste el lado nuevo a las baldosas viejas. Cuenta las filas y cuántas baldosas lleva cada una.']],
  ['Fíjate en el alto que marca el agua y compáralo con los 2 m que pide el enunciado.', ['Esos son metros cúbicos. La pregunta pide litros, y en cada metro cúbico caben muchos.', 'Ahí cada metro cúbico tendría solo 10 litros, un balde. Piensa cuántos cubos de 1 dm caben en uno de 1 m.', null]],
]);

xpAvisa('ari-medidas-3', [
  ['Mira cuántos relevos salen con ese tramo. Si son pocos, acórtalo. Si son demasiados, alárgalo.', [null, 'Ese es el número de equipos, no los kilómetros. Con 20 km cada uno, entre todos solo cubren 400 km.', 'Eso es repartir el camino entre 10. Con tramos de 108 km bastan diez equipos, y hay más.']],
  ['Cada disco completo es una hora. Mira cuántos discos llevas y cuántos minutos hay en el último.', ['Pegaste el 3 y el 15. Así la hora tendría 100 minutos, y en el reloj una vuelta tiene 60.', null, 'Esas son solo las tres horas completas. Mira el último disco: falta contar los minutos sueltos.']],
  ['La vuelta está partida en diez décimas. Cuenta tantas como dice la cifra que va después del punto.', ['Ahí cada décima valdría 10 minutos y la hora tendría 100. Lee en la figura cuántos minutos trae una décima.', null, 'El 7 cuenta décimas de hora, no minutos. Mira cuántos minutos trae cada décima.']],
  ['Mira el rótulo «van» de la línea: debe decir el tiempo que corre el equipo, contado desde la salida.', ['Sumaste horas con horas y minutos con minutos, pero un reloj no llega a 90. Al completar 60 empieza otra hora.', null, 'De las 6:50 a las 9:10 no alcanzan a pasar 2 h 40 min. Suma primero las horas y después todos los minutos.']],
  ['Retrocede desde la llegada. El rótulo «antes» debe decir todo el tiempo que corrió el equipo.', ['Saliendo a las 7:40 solo correría 2 h 30 min. Al abrir una hora para restar los minutos, esa hora ya no se cuenta.', 'Un reloj no marca 80 minutos. Al abrir una hora salen 60 minutos, no 100.', null]],
  ['Cada tramo es una hora de camino. Mira cuántos kilómetros faltan para la bandera.', [null, 'Eso es $77 - 11$: los kilómetros que faltan después de una hora. Piensa cuántos tramos de 11 caben en 77.', 'Eso es $77 + 11$, y sumar kilómetros no da horas. Cuenta los tramos: en cada hora el trineo avanza 11 km.']],
  ['Mira la cuenta: los metros de un segundo, multiplicados por 3.6, deben dar la rapidez del viento.', ['El 108 cuenta kilómetros en una hora. Si fueran metros en un segundo, el copo se saldría de la línea.', null, 'Multiplicaste por 3.6, y así se pasa de m/s a km/h. Aquí vas en el sentido contrario.']],
  ['Lleva el zorro a los 8 m/s del enunciado y mira en la otra regla cuántos km/h son.', ['Comparaste 25 con 8, pero uno está en km/h y el otro en m/s. Mira las dos marcas en la regla de km/h.', null, 'Para empatar, las dos marcas tendrían que caer en el mismo punto de la regla de km/h. Mira si coinciden.']],
  ['Primero piensa cuánto tarda en recorrer 35 km a 10 km por hora. El rótulo «van» debe decir ese tiempo.', [null, 'Tomaste 3.5 horas como 3 h 50 min. Ese 5 son décimas de hora, no decenas de minutos.', 'Tomaste 3.5 horas como 3 h 5 min. Ese 5 son décimas de hora, y cada décima dura varios minutos.']],
]);
;
//#archivo js/explora-ari-avisos-problemas.js
// Aritmética · lo que se dice al fallar en las explicaciones del mundo «problemas» (xpAvisa, js/explora-molde.js; spec 2026-12-30-aritmetica-mover-y-comprobar).
xpAvisa('ari-problemas-1', [
  ['Compara los dos montones: mientras uno tenga más monedas que el otro, no están repartidas por igual.', ['Esa es la diferencia. Si pasan 8, Tom queda con 11 y Emma con 3: cada moneda baja un montón y sube el otro.', null, 'Eso es lo que tiene cada persona al final. La pregunta es cuántas monedas cambiaron de mano.']],
  ['Lo que asoma sobre la línea debe llenar los huecos de abajo. Si sobra, sube la línea. Si falta, bájala.', ['Ese es el dato del medio al ordenarlos. Con la línea ahí, a las torres altas les sobra más de lo que les falta a las bajas.', null, 'Eso promedia solo el 3 y el 12. Las otras tres torres también cuentan, y son bajas: la línea no llega tan arriba.']],
  ['Si el plato cae, la pesa marca poco. Si sube, marca demasiado. Piensa cuánto suman seis corderos de 35.', ['Eso es $6 \\cdot 50$, como si cada cordero pesara lo mismo que el más pesado. Usa el peso parejo: el promedio.', null, 'Sumaste aparte los 50 del más pesado. Ese cordero ya es uno de los seis: lo contaste dos veces.']],
  ['La meta está en 4. Lo que la quinta tenga por encima debe tapar los huecos que dejan las otras.', ['Con 4, la quinta queda justo en la meta y no tapa ningún hueco. Mira las columnas que están por debajo.', 'Con 5, la quinta tapa solo una parte de los huecos. Compara la suma con la de cinco gallinas de a 4 huevos.', null]],
  ['Mira el promedio de los cuatro que quedan. Si todavía pasa de 38, el que baja pesa más que eso.', ['Eso es $40 - 38$, la resta de los promedios. Si bajara uno de 2 kilos, el promedio de los demás subiría.', 'Eso es 40 + 2. Si bajara uno de 42, los demás promediarían 39.5. Compara la suma de los cinco con la de los cuatro.', null]],
  ['El ancho es lo que pesa cada nota. Si el resultado va por debajo de 8, dale más ancho a la nota más alta.', ['Con mitad y mitad la nota da 6.5. Para acercarse a 8, una de las dos notas tiene que pesar más.', null, 'Con 90 % la nota da 8.5 y se pasa. Le dejaste muy poco peso a la estampa, que es la que baja el resultado.']],
  ['Mira qué lado del tablón se hunde y corre el apoyo hacia ese lado hasta que quede quieto.', ['Eso es la mitad entre 1 000 y 1 200, como si los grupos fueran iguales. Mira cuántas personas hay en cada lado.', null, 'Ese punto queda más cerca de los expertos, y son pocos. El grupo más numeroso jala el promedio hacia su lado.']],
  ['Mira cómo cambia el promedio mientras sube el quinto corazón. Debe llegar a la meta con los cinco minutos.', ['Con 120 en el último, el promedio se queda en 116. Los cuatro primeros minutos suman menos de lo que debían.', 'Con 125 el promedio llega a 117. El último minuto tiene que tapar todo lo que faltó en los cuatro anteriores.', null]],
]);

xpAvisa('ari-problemas-2', [
  ['Cada grupo de 2 monedas de Bianca pide un grupo de 5 de Marco. Mira cuántos grupos tiene Bianca.', ['Sumaste 3, la diferencia entre 2 y 5. Esa diferencia vuelve a aparecer en cada grupo: recórrelos uno por uno.', null, 'Eso es el doble de 8, pero Marco no pone el doble: pone 5 por cada 2. Arma un grupo de 5 por cada grupo de Bianca.']],
  ['Compara cuánto vale una parte de cada quien. Quien tenga la parte más valiosa debe ceder ducados.', ['Eso es casi la mitad del cofre. Bianca lleva 2 partes y Marco 5: no les toca lo mismo.', 'Eso es $63 \\div 3$: a Marco le quedaría el doble que a Bianca, y 5 partes son más del doble de 2. Cuenta todas las partes.', null]],
  ['Todos los montones valen lo mismo. Hazlos crecer hasta que los 7 de Marco junten lo que le tocó.', [null, 'Sumaste 42 y 2, pero ese 2 son partes, no ducados. Averigua cuántos ducados vale cada parte.', 'Eso es el doble de 42, como si a Bianca le tocara igual que a Marco. Ella lleva 2 partes y Marco 7.']],
  ['Simplifica 9 y 15 para tener menos partes. Luego compara cuánto vale una parte de cada quien.', ['Eso es la mitad de 64, como si hubieran trabajado igual. Bianca trabajó menos horas que Marco.', null, 'Eso es $9 \\cdot 3$, como si cada hora valiera 3 ducados. Con las 15 horas de Marco se pasarían de 64.']],
  ['Cada bloque mide días por sacos. El que tenga más área trabaja más: pásale sacos al otro hasta igualar.', ['Esos son los del puerto cercano. Con 36 sacos a cuatro días de viaje, ese barco trabajaría muchísimo más.', null, 'Con 15 lejos y 30 cerca, un barco trabaja 60 y el otro 30. Mira cuál de los dos bloques quedó más grande.']],
  ['Divide 10 entre los días que faltó cada persona. A más días de falta, una parte más pequeña.'],
  ['Compara cuánto vale una parte de Bianca y una de Marco. Mueve ducados hasta que las dos valgan igual.', ['Eso es $96 \\div 3$: deja por fuera las 5 partes de Marco. El cofre se divide entre las partes de los dos.', 'Eso es la mitad del cofre. Bianca tiene 3 partes y Marco 5, así que no les toca igual.', null]],
  ['Cuenta todas las partes del queso, la de Bianca y las otras. Cada una debe valer lo mismo.', [null, 'Eso es $100 \\div 4$. Si Bianca se lleva 25 quedan 75, y no alcanzan para cuatro partes iguales a la suya.', 'Eso es cortar por la mitad. Del otro lado hay cuatro partes: cada una sería mucho más pequeña que la de Bianca.']],
  ['Compara cuánto paga cada quien por un metro cuadrado. Debe costar lo mismo en los dos cuartos.', ['Eso es la mitad para cada quien. El cuarto de Leo es más pequeño, así que pagaría más por cada metro.', null, 'Así Leo pagaría 56 000 por metro y Sara, menos de 29 000. Mira cuál de los dos cuartos es más grande.']],
]);

xpAvisa('ari-problemas-3', [
  ['Cada fajo de 100 trae 4 takas de interés. Suma las de todos los fajos y compáralas con 20.', ['Eso es $20 \\cdot 4$. El 4 son las takas que paga cada fajo de 100: mira cuántos fajos hacen falta para juntar 20.', null, 'Con 400 se pagan 16 de interés: falta para los 20. El 4 de la tasa no dice cuántos fajos hay.']],
  ['Lee cuánto se debe en cada escalón. Se arranca en 600 y cada mes agrega el mismo interés.', ['Eso es $780 \\div 30$: tomaste toda la deuda como interés. Los 600 prestados están desde el principio.', null, 'En el mes 4 se deben 720: todavía falta. Averigua qué parte de 780 es interés y cuánto se agrega cada mes.']],
  ['Cada columna es un mes de interés. Cuenta las columnas y compáralas con el plazo del enunciado.', [null, 'Ahí multiplicaste por 2 y no por 2 %. Es muchísimo más que lo prestado: escribe la tasa como decimal.', 'Eso es el interés de un solo mes. Mira cuántas columnas de esas lleva el préstamo completo.']],
  ['El año está en doce tajadas iguales. Mira cuánto por ciento agrega cada una y párate al llegar a la meta.', ['15 es el por ciento que se cobra, no los meses. En 15 meses se cobraría más que la tasa de todo un año.', 'Con 2 meses apenas va 6 %. Mira cuánto por ciento trae cada tajada y cuántas hacen falta.', null]],
  ['Cada fila de la rejilla es un punto de tasa. Compara el interés que llevas con los 480 que cobraron.', ['Eso es lo cobrado en los seis meses juntos. La pregunta es por la tasa de un solo mes.', 'Con 8 % cobrarían 160 cada mes, y en seis meses se pasarían de lejos de los 480.', null]],
  ['Busca la línea del doble. La semana que sirve es la primera en que la deuda queda por encima.', ['Eso sería con interés simple, que suma 10 cada semana. Aquí también se cobra interés del interés: crece más rápido.', null, 'En la semana 5 la deuda va en 161: todavía no llega al doble. Mira la línea de los 200.']],
  ['Cada caja es el interés de un mes. Deja prendidas solo las de los meses que duró el préstamo.', ['Eso es cobrar el 24 % tres veces, o sea tres años completos. El préstamo dura tres meses.', null, 'Eso es el interés de todo el año, las doce cajas. El préstamo dura menos: mira cuántas cajas le tocan.']],
  ['Compara lo que cobra cada oferta en los 10 meses. Si la tienda cobra más, baja su tasa. Si cobra menos, súbela.', ['Eso es $30 \\div 10$, los meses que dura la deuda. La tasa del banco es de un año completo, que tiene doce meses.', null, 'Con 1.5 % al mes la tienda cobraría 18 % al año: menos que el banco. Mira cuál de las dos barras queda más alta.']],
]);

xpAvisa('ari-problemas-4', [
  ['Cuenta las hojas de las carpetas, de a 5 en cada una, y luego las sueltas. Tu pila debe llevarlas todas.', [null, 'Eso es $10 \\cdot 5$: trataste las 7 sueltas como carpetas. Solo las 3 carpetas traen 5 hojas.', 'Esas son solo las hojas de las carpetas. Sobre el escritorio también hay sueltas.']],
  ['Sigue la historia frase por frase: quien sale acorta la fila y quien entra la alarga. ¿Las pantallas cuentan?', ['Sumaste también las 9 personas que salieron a desayunar. Quien sale acorta la fila.', 'Ahí contaste también las 3 pantallas. La pregunta es por las personas.', null]],
  ['El agua son seis pedazos iguales al del aire. Estira hasta que todos juntos hagan los 56 kilos.', ['Un poco más de 9 da $56 \\div 6$, y ahí solo cuentas los pedazos del agua. Mira cuántos hay en las dos barras.', null, 'Eso es $56 - 6$. El 6 no son kilos: dice cuántas veces cabe el aire en el agua.']],
  ['Las dos barras son iguales, salvo los 10 kilos de más. Mira el total y estira hasta llegar a 64.', ['Eso es la mitad de 64: la silla pesaría lo mismo que el traje. ¿Dónde quedaron los 10 de más?', 'Eso es la mitad menos 10. Así la silla pesaría 42, y la diferencia ya no sería de 10.', null]],
  ['La línea marca lo que costaron las tres cajas. Vende hasta que el dinero la toque, sin pasarte.', ['Con 15 recupera lo que costó una sola caja. Mira cuántas cajas compró el kiosco.', null, 'Esos son todos los cohetes. Al venderlos todos ya hay ganancia: la línea del costo se cruza antes.']],
  ['La pausa siempre dura lo mismo y va pegada a la salida. Su final debe caer en las 9:47.', ['Sumaste la pausa. Sin pausas el cohete sale más temprano que las 9:47, no más tarde.', null, 'Desde las 7:40, con la pausa se llega a las 9:57. Revisa los minutos de la resta.']],
  ['Lleva cada precio a su decena de mil más cercana y suma. La barra debe quedar en ese total.', ['Eso es 40 + 20 + 10 en miles: solo cortaste cifras. Mira si 47 800 y 18 600 están más cerca de la decena de arriba.', null, 'Ni subiendo los tres precios a la decena de arriba se llega a eso. Busca la decena más cercana de cada uno.']],
  ['Lo que se gasta debe ser igual a las 3 boletas. El resto del billete es tu vuelto.', ['Eso es lo que cuestan las boletas. La pregunta es cuánto vuelve de los 100 000.', 'Ahí pagas una sola boleta. Compras 3, y todas salen del mismo billete.', null]],
  ['Mira el gasto, que cuenta la ida y el regreso. Aleja el carro hasta usar los 80 000, sin pasarte.', ['Eso rinde toda la gasolina, pero gastándola solo de ida. ¿Con qué vuelves?', null, 'A 50 km, entre ida y vuelta gastas 40 000: todavía te sobra gasolina. Puedes alejarte más.']],
]);
;
//#archivo js/explora-det-icf-ma-cuentas.js
// Lecciones muy detalladas del mundo «icf-ma-cuentas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Es la
// base de todo: se supone que no se saben las tablas ni dividir. Cada signo se explica, antes de cada ejercicio hay un «Paso a paso»
// y los ejercicios van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };
  // Casillas de la tabla de posiciones centradas.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  // Recta de lo a hi con n marcas iguales.
  const rayas = (K, y, n, x0 = 24, x1 = 316) => K.l(x0 - 8, y, x1 + 8, y, 'lm') + Array.from({ length: n + 1 }, (_, i) => K.l(x0 + i * (x1 - x0) / n, y - 6, x0 + i * (x1 - x0) / n, y + 6, 'lm')).join('');

  // ============================================================================================ 1 · valor posicional
  const cifras = (v, K) => {
    let h = '';
    for (let i = 0; i < 6; i++) h += K.f(v.p, K.c(110 + i * 24, 30, 9, 'fg'));
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(11 + i * 32, 62, 30, 38, (v.z > 0.5 && (i === 0 || i === 9)) ? 'fg' : 'fa', 6) + K.t(26 + i * 32, 88, i, 'b'));
    h += K.f(v.n, K.t(170, 128, 'cada una es una cifra', 'ta'));
    return h + K.f(v.d, K.t(100, 172, '10', 'B tg') + K.t(214, 168, 'dos cifras juntas', 's tg'));
  };
  const bloques = (v, K) => {
    const c = R(v.c), d = R(v.d), u = R(v.u);
    let h = '';
    for (let i = 0; i < c; i++) { const x = 14 + i * 62; h += K.r(x, 14, 56, 56, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 5.6, 14, x + j * 5.6, 70, 'lr') + K.l(x, 14 + j * 5.6, x + 56, 14 + j * 5.6, 'lr'); }
    for (let i = 0; i < d; i++) { const x = 150 + i * 14; h += K.r(x, 14, 9, 56, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 14 + j * 5.6, x + 9, 14 + j * 5.6, 'lr'); }
    for (let i = 0; i < u; i++) h += K.r(228 + (i % 5) * 20, 18 + Math.floor(i / 5) * 20, 12, 12, 'ff', 1);
    h += ['centenas', 'decenas', 'unidades'].map((t, i) => K.t(72 + i * 98, 94, t, 's tm') + K.r(44 + i * 98, 104, 56, 40, 'fc', 8)).join('');
    h += (v.tc > 0.5 || v.t > 0.5 ? K.t(72, 132, c, 'B') : '') + (v.td > 0.5 || v.t > 0.5 ? K.t(170, 132, d, 'B') : '') + (v.tu > 0.5 || v.t > 0.5 ? K.t(268, 132, u, 'B') : '');
    return h + (v.tu > 0.5 || v.t > 0.5 ? K.t(170, 176, `el número: ${100 * c + 10 * d + u}`, 'b to') : '');
  };
  const dictado = (v, K) => K.f(v.a, K.t(170, 24, 'dos mil trescientos nueve', 'ta')) +
    posiciones(K, ['millar', 'centena', 'decena', 'unidad'], [v.m > 0.5 ? '2' : '', v.c > 0.5 ? '3' : '', v.d > 0.5 ? '0' : '', v.u > 0.5 ? '9' : ''], 64, v.u > 0.5 ? 3 : v.d > 0.5 ? 2 : v.c > 0.5 ? 1 : v.m > 0.5 ? 0 : -1) +
    K.f(v.u, K.t(170, 150, '2 309', 'B to'));
  const ruedas = (v, K) => posiciones(K, ['millar', 'centena', 'decena', 'unidad'], [R(v.m), R(v.c), R(v.d), R(v.u)], 18, -1, 70);
  // El 0 que faltaba en 572 («cinco mil setecientos dos»): se corre entre las columnas y la escena escribe el número que queda.
  const ceroFalta = (v, K) => {
    const z = R(v.z), d = ['5', '7', '2']; d.splice(z, 0, '0');
    return posiciones(K, ['millar', 'centena', 'decena', 'unidad'], d, 26, z, 70) + K.t(65 + z * 70, 128, 'el 0', 's tg') +
      K.t(170, 154, z ? `queda escrito ${mil(Number(d.join('')))}` : 'queda escrito 0572', 'ta');
  };
  const rectaIntro = (v, K) => {
    const X = i => 24 + i * 29.2, y = 92, esc = v.k > 5 ? 10 : 1;
    let h = K.f(v.a, rayas(K, y, 10) + Array.from({ length: 11 }, (_, i) => K.t(X(i), y + 24, i * esc, 's')).join(''));
    h += K.f(v.f, K.ar(200, 56, 314, 56, 'la gr') + K.t(257, 44, 'crece', 's ta'));
    h += K.f(clip(v.p), K.c(X(v.p), y, 7, 'fg') + K.t(X(v.p), y - 16, R(v.p) * esc, 'tg'));
    return h + K.f(v.s, K.cota(X(2), 134, X(3), 134, 'un espacio'));
  };
  const cuenta400 = (v, K) => {
    const X = i => 24 + i * 29.2, y = 100;
    let h = K.f(v.a, rayas(K, y, 10) + K.t(X(0), y + 26, '0', 's') + K.t(X(10), y + 26, '400', 's'));
    for (let i = 1; i <= 10; i++) h += K.f(clip(v.c - i + 1), K.t(X(i - 0.5), y + 26, i === 10 ? '' : i, 's tm'));
    h += K.f(v.v, K.t(170, 28, 'cada espacio vale 40', 'ta'));
    for (let i = 0; i < v.j - 0.02 && i < 7; i++) h += K.arc(X(i + 0.5), y, 14.6, 180, 180 - 180 * clip(v.j - i), 'la gr');
    h += K.f(clip(v.j), K.t(X(Math.min(7, v.j)), y - 26, 40 * R(v.j), 'tg'));
    return h + K.f(v.p, K.c(X(7), y, 7, 'fg') + K.t(170, 158, '7 espacios de 40: 280', 'b to'));
  };
  const linea600 = (v, K) => {
    const X = n => 24 + n * 292 / 600;
    return rayas(K, 90, 12) + K.t(X(0), 116, '0', 's') + K.t(X(600), 116, '600', 's') + K.t(170, 30, 'busca el 450', 'ta') + K.f(1, K.c(X(v.x), 90, 5, 'fg'));
  };
  const redondea2683 = (v, K) => {
    const X = m => 40 + (m - 2600) * 2.6, y = 100;
    let h = rayas(K, y, 10, 40, 300);
    h += K.f(v.a, K.c(X(2683), y, 6, 'fG') + K.t(X(2683), 72, '2 683', 'b tg'));
    h += K.f(v.b, K.t(40, 128, '2 600', 'ta') + K.t(300, 128, '2 700', 'ta'));
    h += K.f(v.m, K.l(X(2650), y - 10, X(2650), y + 10, 'lf gr') + K.t(X(2650), 148, 'mitad 2 650', 's tf'));
    h += K.f(v.d, K.l(X(2683) + 4, 86, X(2700), 86, 'la gr') + K.t(300, 46, 'cerca de 2 700', 's ta', 'end'));
    h += K.f(v.r, K.t(170, 178, '2 683 ≈ 2 700', 'b to'));
    return h + K.f(v.t, K.t(170, 24, 'a los miles: 2 683 ≈ 3 000', 's tg'));
  };
  const franja = (K, v, lo, hi, flag) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260;
    let h = rayas(K, 90, 8, 40, 300);
    for (let n = lo; n <= hi; n += 100) h += K.t(X(n), 114, mil(n), 's');
    return h + K.c(X(flag), 90, 5, 'fG') + K.t(X(flag), 66, mil(flag), 'tg') + K.l(X(v.r), 122, X(v.r), 134, 'la') + K.t(170, 24, 'tu redondeo va abajo', 's tm');
  };
  const canje = (v, K) => {
    const a = R(v.a), d = 5 + a, u = 34 - 10 * a;
    let h = K.t(90, 18, `decenas: ${d}`, 's tg') + K.t(250, 18, `sueltas: ${u}`, 's tf') + K.r(20, 28, 140, 140, 'fc', 8) + K.r(180, 28, 140, 140, 'fc', 8);
    for (let i = 0; i < d; i++) h += K.c(40 + (i % 5) * 25, 46 + Math.floor(i / 5) * 25, 9, 'fg');
    for (let i = 0; i < u; i++) h += K.c(200 + (i % 5) * 25, 42 + Math.floor(i / 5) * 18, 7, 'ff');
    return h + K.f(v.r, K.t(170, 194, 'siguen siendo 84', 'b to'));
  };
  const empaques = (v, K) => {
    const r = (y, f, t, n, tono) => K.f(f, caja(K, 16, y, 180, 32, t, tono) + K.t(262, y + 22, n, 'b'));
    let h = r(12, v.a, '3 cajas de mil', '3 000', 'fa') + r(52, v.b, '21 bolsas de cien', '2 100', 'fg') + r(92, v.c, '4 sueltas', '4', 'ff');
    h += K.f(v.t, K.l(220, 130, 306, 130) + K.t(262, 152, '5 104', 'B to'));
    return h + K.f(v.r, K.t(170, 188, '5 mil, 1 cien, 0 dieces y 4 unos', 's ta'));
  };

  xpDetalla('icf-ma-cuentas-1', {
    antes: [
      ['Desde cero: las diez cifras',
        xpMira('dibujo', 'Empecemos desde cero: ¿con qué se escriben los números? Con **diez signos** llamados cifras.', { dib: cifras, v: { p: 0, k: 0, n: 0, z: 0, d: 0 }, alto: 184 }, [
          ['Un número sirve para decir cuántos hay: cuántas frutas, cuántos pesos.', { p: 1 }],
          ['Para escribirlos usamos diez signos, del 0 al 9.', { k: 10 }],
          ['Cada uno de esos signos se llama cifra, o también dígito.', { n: 1 }],
          ['El 0 quiere decir que no hay nada y el 9 es la cifra más grande.', { z: 1 }],
          ['¿Y después del 9? Se acaban los signos: toca juntar dos cifras.', { d: 1 }, '$10$'],
        ], 'Con diez cifras, del 0 al 9, se escriben todos los números juntándolas en distintos lugares.'),
        xpHaz('casillas', 'Escribe la cifra de cada cantidad.', { filas: [{ tex: '$\\text{cuatro}$', r: '4' }, { tex: '$\\text{ninguno}$', r: '0' }, { tex: '$\\text{siete}$', r: '7' }], fichas: ['4', '0', '7', '1', '10'], pista: 'Si no hay nada, hay una cifra para eso.' },
          'Cuatro es 4, ninguno es 0 y siete es 7.')],
    ],
    luego: {
      'El lugar de cada cifra': [['Paso a paso: contar bloques',
        xpMira('dibujo', 'Los números se pueden armar con **bloques**: placas de cien, barras de diez y cubitos.', { dib: bloques, v: { c: 0, d: 0, u: 0, tc: 0, td: 0, tu: 0, t: 0 }, alto: 190 }, [
          ['En la mesa hay bloques de tres tamaños. Primero las placas de cien.', { c: 2 }],
          ['Cuento 2 placas: escribo 2 en las centenas.', { tc: 1 }],
          ['Luego las barras de diez: hay 4. Van en las decenas.', { d: 4, td: 1 }],
          ['Al final los cubitos sueltos: son 7. El número es 247.', { u: 7, tu: 1 }, '$247$'],
          ['Otra mesa: 1 placa, ninguna barra y 5 cubitos.', { c: 1, d: 0, u: 5 }],
          ['En las decenas va un 0: el número es 105 y no 15.', { t: 1 }, '$105$'],
        ], 'Cuenta cada tamaño por separado y escribe su cifra en su columna; si no hay, escribe 0.'),
        xpHaz('casillas', '¿Qué número forman estos bloques?', { filas: [{ tex: '$\\text{4 placas y 1 barra}$', r: '410' }, { tex: '$\\text{4 placas y 1 cubito}$', r: '401' }], fichas: ['410', '401', '41', '4 100', '14'], pista: 'Son tres columnas: la que no tiene bloques lleva 0.' },
          '410 no tiene cubitos y 401 no tiene barras.')]],
      'El cero guarda el puesto': [['Paso a paso: formar un número',
        xpMira('dibujo', 'Cuando un número se **dice en palabras**, se arma columna por columna.', { dib: dictado, v: { a: 0, m: 0, c: 0, d: 0, u: 0 }, alto: 162 }, [
          ['Me dictan «dos mil trescientos nueve». Lo parto en pedazos.', { a: 1 }],
          ['«Dos mil» son 2 millares: escribo 2 en esa columna.', { m: 1 }, '$2\\,000$'],
          ['«Trescientos» son 3 centenas.', { c: 1 }, '$300$'],
          ['Nadie nombró decenas: en esa columna pongo 0.', { d: 1 }, '$0$'],
          ['«Nueve» son 9 unidades. El número queda 2 309.', { u: 1 }, '$2\\,309$'],
        ], 'Cada pedazo de la frase llena una columna; las que no se nombran llevan 0.'),
        xpHaz('dibujo', 'Para «cinco mil setecientos dos» alguien escribió 572: le faltó el 0. Lleva el 0 a la columna donde va.', { dib: ceroFalta, v: { z: 3 }, metas: { z: 2 }, alto: 166,
          manijas: [{ k: 'z', min: 0, max: 3, paso: 1, r: 13, cara: 'h', en: v => [65 + v.z * 70, 96], de: x => (x - 65) / 70 }],
          dice: v => (v.z === 2 ? 'Sin decenas: el 0 guarda ese puesto.' : v.z === 3 ? 'Así hay 2 decenas, y la frase no nombra decenas.' : v.z === 1 ? 'Así no quedan setecientos.' : 'Un número no empieza en 0.') }, 'Cinco mil setecientos dos es 5 702: no hay decenas.')],
        ['Desde cero: la recta numérica',
          xpMira('dibujo', 'Una **recta numérica** pone los números en fila, a la misma distancia uno de otro.', { dib: rectaIntro, v: { a: 0, f: 0, k: 0, p: 0, s: 0 }, alto: 164 }, [
            ['Sobre una línea se ponen rayitas igual de separadas.', { a: 1 }],
            ['Empieza en 0 y los números crecen hacia la derecha.', { f: 1 }],
            ['A veces las rayitas no van de uno en uno: aquí van de diez en diez.', { k: 10 }],
            ['Mientras más a la derecha está un número, más grande es.', { p: 7 }, '$70$'],
            ['Entre dos rayitas hay un espacio, y todos valen lo mismo.', { s: 1 }],
          ], 'En la recta los números crecen hacia la derecha y todos los espacios valen igual.'),
          xpHaz('recta', 'Arrastra la ficha hasta el número 9.', { modo: 'llegar', min: 0, max: 12, desde: 2, meta: 9 }, 'El 9 está nueve espacios a la derecha del 0.')],
        ['Paso a paso: ubicar en la recta',
          xpMira('dibujo', 'Si solo hay **pocos números escritos**, primero se descubre cuánto vale cada espacio.', { dib: cuenta400, v: { a: 0, c: 0, v: 0, j: 0, p: 0 }, alto: 172 }, [
            ['Solo están escritos el 0 y el 400, con rayitas en medio.', { a: 1 }],
            ['Cuento los espacios del 0 al 400: son 10.', { c: 10 }],
            ['Diez espacios iguales hacen 400: cada uno vale 40, porque 10 veces 40 es 400.', { v: 1 }, '$10 \\cdot 40 = 400$'],
            ['Para ubicar el 280 avanzo de 40 en 40.', { j: 7 }, '$40, 80, 120, \\ldots, 280$'],
            ['Di 7 saltos desde el 0: ahí queda el 280.', { p: 1 }, '$7 \\cdot 40 = 280$'],
          ], 'Cuenta los espacios entre dos números escritos, averigua cuánto vale cada uno y salta desde ahí.'),
          xpHaz('dibujo', 'Hay 12 espacios iguales entre 0 y 600. Mueve el punto hasta el 450.', { dib: linea600, v: { x: 0 }, metas: { x: 450 }, alto: 190,
            manijas: [{ k: 'x', min: 0, max: 600, paso: 50, et: 'punto', r: 11, en: v => [24 + v.x * 292 / 600, 90], de: x => (x - 24) * 600 / 292 }],
            dice: v => (v.x > 450 ? 'Te pasaste: cada espacio vale 50.' : v.x < 450 ? 'Falta: cada espacio vale 50.' : 'Ahí está el 450.') }, '12 espacios hacen 600: cada uno vale 50 y 450 está a 9 espacios.')],
      ],
      'Redondear': [['Paso a paso: redondear en la recta',
        xpMira('dibujo', 'Para redondear a la **centena** se buscan las dos centenas que encierran el número.', { dib: redondea2683, v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 188 }, [
          ['Redondeemos 2 683 a la centena.', { a: 1 }],
          ['Lo encierran 2 600 y 2 700.', { b: 1 }],
          ['La mitad entre las dos es 2 650.', { m: 1 }, '$2\\,650$'],
          ['2 683 ya pasó la mitad: está más cerca de 2 700.', { d: 1 }],
          ['A la centena queda 2 700.', { r: 1 }, '$2\\,683 \\approx 2\\,700$'],
          ['A los miles las vecinas son 2 000 y 3 000: queda 3 000.', { t: 1 }, '$2\\,683 \\approx 3\\,000$'],
        ], 'La unidad a la que se redondea decide las dos vecinas; se escoge la más cercana.'),
        xpHaz('dibujo', 'Redondea 5 218 a la centena: mueve la bandera de abajo.', { dib: (v, K) => franja(K, v, 5000, 5400, 5218), v: { r: 5000 }, metas: { r: 5200 }, alto: 190,
          manijas: [{ k: 'r', min: 5000, max: 5400, paso: 100, et: 'redondeo', r: 11, en: v => [40 + (v.r - 5000) * 0.65, 146], de: x => 5000 + (x - 40) / 0.65 }],
          dice: v => (v.r === 5200 ? 'Esa es la centena más cercana.' : 'Mira cuál centena está más cerca de 5 218.') }, '5 218 está a 18 de 5 200 y a 82 de 5 300.')],
        ['Paso a paso: cambiar de a diez',
          xpMira('dibujo', 'Cuando hay **diez o más** en una columna, diez se **cambian** por uno de la siguiente.', { dib: canje, v: { a: 0, r: 0 }, alto: 204 }, [
            ['Hay 5 fichas de diez y 34 sueltas. Son demasiadas sueltas.', {}],
            ['Junto 10 sueltas y las cambio por una ficha de diez.', { a: 1 }],
            ['Repito: quedan 7 de diez y 14 sueltas. Aún hay diez o más.', { a: 2 }],
            ['Otro cambio: 8 de diez y 4 sueltas. Ya ninguna pasa de 9.', { a: 3 }, '$84$'],
            ['La cantidad no cambió: 50 más 34 también era 84.', { r: 1 }, '$50 + 34 = 84$'],
          ], 'Cambiar diez unidades por una decena no cambia la cantidad: solo la escribe bien.'),
          xpHaz('casillas', 'Cambia de a diez y escribe el número.', { filas: [{ tex: '$\\text{3 decenas y 25 unidades}$', r: '55' }, { tex: '$\\text{1 centena y 16 decenas}$', r: '260' }], fichas: ['55', '260', '325', '116', '45'], pista: 'Primero cambia cada grupo de diez y después escribe cada columna.' },
            '$30 + 25 = 55$ y $100 + 160 = 260$.')]],
      'Más difícil: miles y millones': [['Paso a paso: sumar empaques',
        xpMira('dibujo', 'Contar mercancía empacada es **sumar lo que aporta cada clase** de empaque.', { dib: empaques, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 198 }, [
          ['Tres cajas de mil tornillos son 3 000.', { a: 1 }, '$3 \\cdot 1\\,000$'],
          ['Veintiuna bolsas de cien son 2 100: veinte ya hacen 2 000.', { b: 1 }, '$21 \\cdot 100$'],
          ['Quedan 4 tornillos sueltos.', { c: 1 }],
          ['Se suma por lugares: 3 000 y 2 100 y 4.', { t: 1 }, '$3\\,000 + 2\\,100 + 4 = 5\\,104$'],
          ['En 5 104 hay 5 millares, 1 centena, 0 decenas y 4 unidades.', { r: 1 }],
        ], 'Calcula lo que aporta cada empaque y suma; si una columna pasa de 9, se convierte en la siguiente.'),
        xpHaz('fichas', 'Hay 2 cajas de mil, 15 bolsas de cien y 9 sueltas. Pon cada parte y el total.', { slots: fila('cajas', 'bolsas', 'total'), fichas: ['2 000', '1 500', '3 509', '150', '2 159', '200'], meta: ['2 000', '1 500', '3 509'], alto: 96, pista: 'Quince cienes son más que mil.' },
          '$2\\,000 + 1\\,500 + 9 = 3\\,509$.')],
        ['Errores comunes al escribir y redondear',
          xpMira('dibujo', 'Cuatro **errores comunes**. Míralos bien para no caer.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: 'mil cinco: 15', b1: 'mil cinco: 1 005', m2: '999 > 1 000', b2: '1 000 > 999', m3: '4 249 ≈ 4 300', b3: '4 249 ≈ 4 200', m4: '3 520 ≈ 3 000', b4: '3 520 ≈ 4 000' }, alto: 200 }, [
            ['Olvidar los ceros: «mil cinco» no es 15, es 1 005.', { f1: 1 }],
            ['Mirar solo la primera cifra: 1 000 gana porque tiene más cifras.', { f2: 1 }],
            ['4 249 no llega a la mitad, que es 4 250: se redondea hacia abajo.', { f3: 1 }],
            ['No siempre se baja: 3 520 ya pasó la mitad y sube a 4 000.', { f4: 1 }],
            ['La regla: halla la mitad y mira si el número ya la pasó.', { f1: 0.4, f2: 0.4 }],
          ], 'Escribe los ceros que guardan puesto, cuenta cifras al comparar y compara con la mitad al redondear.'),
          xpHaz('casillas', 'Redondea con cuidado a la **centena**.', { filas: [{ tex: '$8\\,349$', r: '8 300' }, { tex: '$8\\,350$', r: '8 400' }], fichas: ['8 300', '8 400', '8 000', '8 500'], pista: 'La mitad entre 8 300 y 8 400 es 8 350.' },
            '8 349 no llega a la mitad; 8 350 está justo en ella y sube.')]],
    },
    practica: {
      'Paso a paso: contar bloques': ['mc-bloques'], 'Paso a paso: formar un número': ['mc-ruedas'], 'Paso a paso: ubicar en la recta': ['mc-ubica'],
      'Paso a paso: redondear en la recta': ['mc-redondea'], 'Paso a paso: cambiar de a diez': ['mc-canjea'], 'Paso a paso: sumar empaques': ['completa-solucion'],
      'Errores comunes al escribir y redondear': ['caza-error'],
    },
  });

  // ============================================================================================ 2 · operar por partes
  const juntar = (v, K) => {
    const celda = i => [40 + (i % 5) * 24 + (i >= 10 ? 150 : 0), 40 + (Math.floor(i / 5) % 2) * 26];
    let h = K.r(26, 24, 126, 58, 'fc', 8) + K.r(176, 24, 126, 58, 'fc', 8);
    const n = R(v.a) + R(v.b);
    for (let i = 0; i < n; i++) { const quita = i >= n - R(v.q); const [x, y] = celda(i); h += K.c(x, y + 4, 9, quita ? 'fc d' : i < 8 ? 'fa' : i < 10 && v.t > 0.5 ? 'ff' : 'fg'); }
    h += K.t(170, 116, R(v.q) ? `quedan ${n - R(v.q)}` : R(v.b) ? `hay ${n}` : `hay ${n}`, 'b ta');
    return h + K.f(v.t, K.t(170, 144, '8 + 2 = 10 y 10 + 3 = 13', 's tf')) + K.f(v.n, K.t(170, 174, 'suma o total · diferencia', 's tg'));
  };
  const prestar = (v, K) => {
    let h = '';
    const rota = v.r > 0.5, quita = v.q > 0.5;
    for (let i = 0; i < 4; i++) {
      if (i === 3 && rota) continue;
      h += K.r(30 + i * 22, 14, 13, 90, quita && i === 2 ? 'fc d' : 'fg', 2);
    }
    const u = rota ? 11 : 1;
    for (let i = 0; i < u; i++) h += K.r(150 + (i % 4) * 30, 18 + Math.floor(i / 4) * 30, 16, 16, quita && i >= u - 7 ? 'fc d' : 'ff', 2);
    h += K.f(v.s, K.t(170, 134, '3 barras y 11 cubitos', 'ta'));
    return h + K.f(v.t, K.t(170, 168, '41 − 17 = 24', 'b to'));
  };
  const grupos = (v, K) => {
    const f = Math.max(1, R(v.f)), gira = v.g > 0.5, filas = gira ? 6 : f, cols = gira ? 3 : 6;
    let h = '';
    for (let i = 0; i < filas; i++) for (let j = 0; j < cols; j++) h += K.c(170 + (j - (cols - 1) / 2) * 24, 18 + i * 22, 8, 'fa');
    h += K.t(170, 164, gira ? '6 filas de 3: 18' : `${f} ${f === 1 ? 'fila' : 'filas'} de 6: ${6 * f}`, 'b ta');
    return h + K.t(170, 192, v.z > 0.5 ? '7 · 1 = 7 y 7 · 0 = 0' : v.p > 0.5 ? 'factores · factores = producto' : v.n > 0.5 ? '3 · 6 se lee «tres por seis»' : '', 's tg');
  };
  const tablaSiete = (v, K) => {
    let h = K.t(170, 16, 'la tabla del 7', 's tm');
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(13 + (i % 5) * 64, 26 + Math.floor(i / 5) * 34, 58, 28, 'fa', 8) + K.t(42 + (i % 5) * 64, 45 + Math.floor(i / 5) * 34, 7 * (i + 1), ''));
    const t = (f, y, s, c) => K.f(f, caja(K, 30, y, 280, 26, s, 'fc', c));
    return h + t(v.d, 100, '4 · 7 = 14 + 14 = 28', 's ta') + t(v.c, 130, '5 · 8 = 80 ÷ 2 = 40', 's tg') + t(v.n, 160, '9 · 6 = 60 − 6 = 54', 's tf') + t(v.z, 190, '34 · 100 = 3 400', 's to');
  };
  const rect = (v, K) => {
    const x0 = 46, w = 270, wd = 226;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, '9', 'b') + K.t(x0 + w / 2, 146, '9 estantes de 35 cajas', 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, '30', 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, '5', 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, '270', 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, '45', 'b'));
    return h + K.f(v.t, K.t(170, 174, '270 + 45 = 315', 'b to'));
  };
  const billetes = (v, K) => {
    const d = R(v.d), c = R(v.c), u = R(v.u), diez = 7 - 3 * d - c, uno = 5 + 10 * c - 3 * u;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < diez; i++) h += K.r(14 + i * 24, 22, 20, 20, 'fa', 3) + K.t(24 + i * 24, 36, '10', 's');
    for (let i = 0; i < uno; i++) h += K.r(20 + diez * 24 + i * 12, 22, 9, 20, 'fg', 2);
    if (!diez && !uno) h += K.t(170, 36, 'no sobra nada', 's to');
    for (let j = 0; j < 3; j++) {
      const x = 14 + j * 106;
      h += K.r(x, 54, 100, 116, 'fc', 10) + K.c(x + 50, 70, 8, 'fk');
      for (let i = 0; i < d; i++) h += K.r(x + 14, 86 + i * 20, 30, 15, 'fa', 3);
      for (let i = 0; i < u; i++) h += K.r(x + 54 + (i % 3) * 13, 86 + Math.floor(i / 3) * 20, 10, 15, 'fg', 2);
    }
    return h + K.f(v.t, K.t(170, 196, 'cada uno: 25 mil', 'b to'));
  };
  const sobra = (v, K) => {
    const k = R(v.k);
    let h = '';
    for (let i = 0; i < k; i++) { const x = 12 + (i % 5) * 64, y = 10 + Math.floor(i / 5) * 40; h += K.r(x, y, 58, 34, 'fn', 6) + [0, 1, 2, 3].map(j => K.c(x + 11 + j * 12, y + 17, 5, 'fa')).join(''); }
    const q = 33 - 4 * k;
    for (let i = 0; i < q; i++) h += K.c(18 + (i % 17) * 19, 108 + Math.floor(i / 17) * 20, 5, v.s > 0.5 ? 'fF' : 'fg');
    h += K.t(170, 160, k ? `${k} paquetes de 4: ${4 * k}` : '33 jugos', 'b ta');
    return h + K.f(v.r, K.t(170, 188, 'el resto es menor que 4', 's tg')) + K.f(v.s, K.t(300, 130, 'sobra 1', 's tf'));
  };
  const falta = (v, K) => {
    const b = R(v.b);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) h += K.r(98 + j * 18, 20 + i * 18, 16, 16, j < b ? 'fa' : 'fn d', 2);
    h += K.t(80, 68, '5 filas', 's tm', 'end') + K.t(170, 134, b ? `5 · ${b} = ${5 * b}` : '5 · ? = 40', 'b ta');
    return h + K.f(v.t, K.t(170, 166, '40 ÷ 5 = 8', 'b to'));
  };
  const compraGrande = (v, K) => {
    const t = (f, y, s, tono, c = '') => K.f(f, caja(K, 30, y, 280, 28, s, tono, c));
    return t(v.a, 8, '14 gorras de 23 mil · pago 400', 'fc') + t(v.b, 44, '23 = 20 + 3', 'fa') + t(v.c, 80, '14 · 20 = 280  y  14 · 3 = 42', 'fg') + t(v.d, 116, 'costo: 280 + 42 = 322', 'fc', 'ta') + t(v.e, 152, 'devuelta: 400 − 322 = 78', 'fo', 'b');
  };

  xpDetalla('icf-ma-cuentas-2', {
    antes: [
      ['Desde cero: juntar y quitar',
        xpMira('dibujo', 'Empecemos desde cero. **Sumar** es juntar y **restar** es quitar. Los signos son + y −.', { dib: juntar, v: { a: 0, b: 0, t: 0, q: 0, n: 0 }, alto: 184 }, [
          ['Aquí hay 8 fichas. Sumar es juntarles más.', { a: 8 }],
          ['Llegan 5 y cuento hacia adelante: 9, 10, 11, 12, 13.', { b: 5 }, '$8 + 5 = 13$'],
          ['Un truco: completa 10 primero. A 8 le faltan 2 y quedan 3.', { t: 1 }, '$8 + 2 + 3 = 13$'],
          ['Restar es quitar. Ahora se van 6 de las 13.', { t: 0, q: 6 }, '$13 - 6 = 7$'],
          ['El resultado de sumar se llama suma; el de restar, diferencia.', { n: 1 }],
        ], 'Sumar junta y restar quita; completar 10 ayuda a sumar sin contar con los dedos.'),
        xpHaz('casillas', 'Suma y resta juntando o quitando.', { filas: [{ tex: '$7 + 6$', r: '13' }, { tex: '$15 - 8$', r: '7' }, { tex: '$9 + 9$', r: '18' }], fichas: ['13', '7', '18', '12', '8', '17'], pista: 'Para 7 + 6, primero llega a 10 y suma lo que falta.' },
          '$7 + 6 = 13$, $15 - 8 = 7$ y $9 + 9 = 18$.')],
    ],
    luego: {
      'Restar prestando': [['Paso a paso: prestar una decena',
        xpMira('dibujo', '**Prestar** es romper una barra de diez en diez cubitos para poder quitar.', { dib: prestar, v: { a: 0, r: 0, s: 0, q: 0, t: 0 }, alto: 182 }, [
          ['41 son 4 barras de diez y 1 cubito. Hay que quitar 17.', { a: 1 }],
          ['No hay 7 cubitos sueltos: rompo una barra en 10 cubitos.', { r: 1 }],
          ['Quedan 3 barras y 11 cubitos. Siguen siendo 41.', { s: 1 }, '$30 + 11 = 41$'],
          ['Quito 7 cubitos y 1 barra, que son los 17.', { q: 1 }],
          ['Quedan 2 barras y 4 cubitos: 41 − 17 = 24.', { t: 1 }, '$41 - 17 = 24$'],
        ], 'Prestar cambia una decena por diez unidades: la cantidad no cambia y ya se puede restar.'),
        xpHaz('fichas', 'En $95 - 49$, después de prestar, ¿qué queda arriba en cada columna?', { slots: fila('decenas', 'unidades'), fichas: ['8', '15', '9', '5', '14'], meta: ['8', '15'], alto: 96, pista: 'Quita una decena a las 9 y súmale diez unidades a las 5.' },
          'Arriba quedan 8 decenas y 15 unidades.')],
        ['Desde cero: qué es multiplicar',
          xpMira('dibujo', '**Multiplicar** es contar grupos iguales. El signo · o × se lee «por».', { dib: grupos, v: { f: 1, g: 0, n: 0, p: 0, z: 0 }, alto: 202 }, [
            ['Una fila tiene 6 puntos.', { f: 1 }, '$6$'],
            ['Con 3 filas iguales son 6 más 6 más 6.', { f: 3 }, '$6 + 6 + 6 = 18$'],
            ['Se escribe corto: 3 · 6. Se lee «tres por seis».', { n: 1 }, '$3 \\cdot 6 = 18$'],
            ['Si giro el dibujo hay 6 filas de 3: el mismo total.', { g: 1 }, '$3 \\cdot 6 = 6 \\cdot 3$'],
            ['Los números que se multiplican son factores; el resultado, producto.', { p: 1 }],
            ['Por 1 el número queda igual; por 0 queda 0, porque no hay grupos.', { z: 1 }, '$7 \\cdot 0 = 0$'],
          ], 'Multiplicar es repetir grupos iguales, y el orden de los factores no cambia el producto.'),
          xpHaz('casillas', 'Cuenta grupos iguales.', { filas: [{ tex: '$4 \\cdot 5$', r: '20' }, { tex: '$2 \\cdot 8$', r: '16' }, { tex: '$9 \\cdot 0$', r: '0' }], fichas: ['20', '16', '0', '9', '10', '18'], pista: '4 · 5 son cuatro grupos de 5.' },
            '$4 \\cdot 5 = 20$, $2 \\cdot 8 = 16$ y $9 \\cdot 0 = 0$.')],
        ['Las tablas sin adivinar',
          xpMira('dibujo', 'Las **tablas** no se adivinan: se arman sumando el mismo número, o con **atajos**.', { dib: tablaSiete, v: { k: 0, d: 0, c: 0, n: 0, z: 0 }, alto: 224 }, [
            ['La tabla del 7 se arma sumando 7 cada vez.', { k: 5 }, '$7, 14, 21, 28, 35$'],
            ['Sigue hasta 70: no hace falta saberla de golpe.', { k: 10 }, '$42, 49, 56, 63, 70$'],
            ['Por 4 es el doble del doble: 14 y 14.', { d: 1 }, '$4 \\cdot 7 = 28$'],
            ['Por 5 es la mitad de por 10.', { c: 1 }, '$5 \\cdot 8 = 40$'],
            ['Por 9 es por 10 y quitar una vez el número.', { n: 1 }, '$9 \\cdot 6 = 54$'],
            ['Por 10 o por 100 se agregan uno o dos ceros.', { z: 1 }, '$34 \\cdot 100 = 3\\,400$'],
          ], 'Una tabla se arma sumando; los atajos del 4, 5, 9 y 10 ahorran cuentas.'),
          xpHaz('rejilla', 'Toca las casillas que dan **24**: cruza cada fila con cada columna.', { f: 3, c: 3, filas: ['3', '4', '8'], cols: ['3', '6', '8'], rot: ['', '✓'], meta: [2, 4, 6], lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Multiplica fila por columna en cada casilla.' },
            '$3 \\cdot 8$, $4 \\cdot 6$ y $8 \\cdot 3$ dan 24.'),
          xpHaz('casillas', 'Usa los atajos.', { filas: [{ tex: '$8 \\cdot 7$', r: '56' }, { tex: '$5 \\cdot 14$', r: '70' }, { tex: '$9 \\cdot 7$', r: '63' }], fichas: ['56', '70', '63', '54', '65', '72'], pista: '9 · 7 es 70 menos 7.' },
            '56, 70 y 63.')],
      ],
      'Multiplicar por partes': [['Paso a paso: partir un rectángulo',
        xpMira('dibujo', 'Un rectángulo de filas y columnas se **parte** para multiplicar con tablas fáciles.', { dib: rect, v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
          ['Una bodega tiene 9 estantes con 35 cajas cada uno.', { a: 1 }, '$9 \\cdot 35$'],
          ['Parto el 35 en 30 y 5.', { c: 1 }, '$35 = 30 + 5$'],
          ['9 por 30: 9 por 3 son 27, y un cero.', { g: 1 }, '$9 \\cdot 30 = 270$'],
          ['9 por 5 son 45.', { h: 1 }, '$9 \\cdot 5 = 45$'],
          ['Juntos son 315 cajas.', { t: 1 }, '$270 + 45 = 315$'],
        ], 'Parte un factor en decenas y unidades; cada pedazo sale de una tabla.'),
        xpHaz('fichas', 'Calcula $6 \\cdot 73$ por partes.', { slots: fila('6 · 70', '6 · 3', 'total'), fichas: ['420', '18', '438', '42', '4 218', '423'], meta: ['420', '18', '438'], alto: 96, pista: '6 · 70 es 6 · 7 con un cero. Al final se suman las dos partes.' },
          '$420 + 18 = 438$.')]],
      'Dividir es repartir': [['Paso a paso: repartir billetes',
        xpMira('dibujo', 'Para repartir dinero se empieza por los **billetes grandes** y lo que sobre se **cambia**.', { dib: billetes, v: { d: 0, c: 0, u: 0, t: 0 }, alto: 204 }, [
          ['Tres amigos reparten 75 mil: 7 billetes de 10 y 5 de mil.', {}, '$75 \\div 3$'],
          ['Cada uno toma 2 billetes de 10: se usan 6.', { d: 2 }, '$3 \\cdot 20 = 60$'],
          ['Sobra 1 de 10: lo cambio por 10 billetes de mil.', { c: 1 }],
          ['Ahora hay 15 de mil: a cada uno le tocan 5.', { u: 5 }, '$15 \\div 3 = 5$'],
          ['Cada uno recibe 25 mil, porque 3 veces 25 son 75.', { t: 1 }, '$75 \\div 3 = 25$'],
        ], 'Reparte primero lo grande, cambia lo que sobre y comprueba multiplicando.'),
        xpHaz('casillas', 'Reparte 64 mil entre 4 personas.', { filas: [{ tex: '$\\text{billetes de 10 a cada una}$', r: '1' }, { tex: '$\\text{billetes de mil a cada una}$', r: '6' }, { tex: '$64 \\div 4$', r: '16' }], fichas: ['1', '6', '16', '2', '4', '24'], pista: 'De 6 billetes de 10 entre 4, cada quien toma uno y sobran dos para cambiar.' },
          'Un billete de 10 y 6 de mil: $64 \\div 4 = 16$.')],
        ['Paso a paso: lo que sobra',
          xpMira('dibujo', 'Para **empacar** se recorre la tabla hasta el último resultado **sin pasarse**.', { dib: sobra, v: { k: 0, s: 0, r: 0 }, alto: 196 }, [
            ['Hay 33 jugos y se empacan de a 4.', {}, '$33 \\div 4$'],
            ['Recorro la tabla del 4: 4, 8, 12, 16 y 20.', { k: 5 }, '$4 \\cdot 5 = 20$'],
            ['Sigo con 24, 28 y 32. Con 36 ya me paso.', { k: 8 }, '$4 \\cdot 8 = 32$'],
            ['Salen 8 paquetes llenos y sobra 1 jugo.', { s: 1 }, '$33 = 4 \\cdot 8 + 1$'],
            ['Lo que sobra siempre es menor que el tamaño del paquete.', { r: 1 }],
          ], 'El cociente es la última multiplicación que cabe; el residuo es lo que falta para el total.'),
          xpHaz('casillas', 'Pega 59 fotos de a 8 por hoja.', { filas: [{ tex: '$\\text{hojas llenas}$', r: '7' }, { tex: '$\\text{fotos que sobran}$', r: '3' }], fichas: ['7', '3', '8', '5', '2'], pista: 'Recorre la tabla del 8 sin pasarte de 59.' },
            '$59 = 8 \\cdot 7 + 3$.')],
        ['Paso a paso: el número que falta',
          xpMira('dibujo', 'A veces se sabe el total y las filas, y falta **un factor**. Eso es dividir.', { dib: falta, v: { b: 0, t: 0 }, alto: 178 }, [
            ['¿Cuántas columnas necesita un piso de 5 filas para 40 baldosas?', {}, '$5 \\cdot ? = 40$'],
            ['Con 4 columnas hay 20: faltan.', { b: 4 }, '$5 \\cdot 4 = 20$'],
            ['Con 6 hay 30: todavía faltan.', { b: 6 }, '$5 \\cdot 6 = 30$'],
            ['Con 8 columnas hay justo 40.', { b: 8 }, '$5 \\cdot 8 = 40$'],
            ['Por eso 40 entre 5 es 8: dividir es buscar el factor que falta.', { t: 1 }, '$40 \\div 5 = 8$'],
          ], 'Para dividir, busca en la tabla del divisor el factor que da el total.'),
          xpHaz('fichas', 'Pon el factor que falta en cada multiplicación.', { slots: fila('6 · ? = 54', '? · 4 = 28'), fichas: ['9', '7', '8', '6', '48'], meta: ['9', '7'], alto: 96, pista: 'Recorre la tabla del 6 hasta 54 y la del 4 hasta 28.' },
            '$6 \\cdot 9 = 54$ y $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: varias cuentas seguidas': [['Paso a paso: una compra grande',
        xpMira('dibujo', 'Con dos cifras en cada factor, se **parte** uno y luego se resta la **devuelta**.', { dib: compraGrande, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 188 }, [
          ['Se compran 14 gorras de 23 mil y se paga con 400 mil.', { a: 1 }],
          ['Parto el 23 en 20 y 3.', { b: 1 }, '$23 = 20 + 3$'],
          ['14 por 20 son 280 y 14 por 3 son 42.', { c: 1 }, '$14 \\cdot 3 = 42$'],
          ['El costo es la suma de las dos partes.', { d: 1 }, '$280 + 42 = 322$'],
          ['La devuelta es lo pagado menos el costo.', { e: 1 }, '$400 - 322 = 78$'],
        ], 'Parte, multiplica cada parte, suma para el costo y resta para la devuelta.'),
        xpHaz('fichas', '12 libros de 35 mil, pagados con 500 mil. Pon el costo y la devuelta.', { slots: fila('costo', 'devuelta'), fichas: ['420', '80', '370', '90', '47'], meta: ['420', '80'], alto: 96, pista: 'Parte el 12 en 10 y 2.' },
          '$35 \\cdot 10 + 35 \\cdot 2 = 420$ y $500 - 420 = 80$.')],
        ['Errores comunes en las cuentas',
          xpMira('dibujo', 'Cuatro **errores comunes** al operar. Todos se descubren **comprobando**.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: '52 − 38 = 26', b1: '52 − 38 = 14', m2: '47 + 36 = 713', b2: '47 + 36 = 83', m3: '6 · 40 = 24', b3: '6 · 40 = 240', m4: '84 ÷ 4 = 201', b4: '84 ÷ 4 = 21' }, alto: 200 }, [
            ['Restar 8 menos 2 en vez de prestar: 52 menos 38 es 14.', { f1: 1 }],
            ['Escribir el 13 completo en una columna: hay que llevar el 1.', { f2: 1 }],
            ['Olvidar el cero: 6 por 40 son 6 por 4 y un cero.', { f3: 1 }],
            ['Pegar los repartos: 20 y 1 se suman, dan 21.', { f4: 1 }],
            ['Comprueba: 14 más 38 da 52, y 21 por 4 da 84.', { f1: 0.4, f2: 0.4 }],
          ], 'Comprueba restas sumando y divisiones multiplicando: así aparecen los errores.'),
          xpHaz('casillas', 'Escoge el resultado correcto de cada cuenta.', { filas: [{ tex: '$73 - 46$', r: '27' }, { tex: '$68 \\div 2$', r: '34' }, { tex: '$58 + 29$', r: '87' }], fichas: ['27', '33', '34', '304', '87', '717'], pista: 'Comprueba cada una con la operación contraria.' },
            '$73 - 46 = 27$, $68 \\div 2 = 34$ y $58 + 29 = 87$.')]],
    },
    practica: {
      'Paso a paso: prestar una decena': ['mc-resta'], 'Paso a paso: partir un rectángulo': ['mc-areas'], 'Paso a paso: repartir billetes': ['mc-billetes'],
      'Paso a paso: lo que sobra': ['mc-empaca'], 'Paso a paso: el número que falta': ['mc-area-pedida'], 'Paso a paso: una compra grande': ['completa-solucion'],
      'Errores comunes en las cuentas': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · múltiplos, divisores y primos
  const tapas = (v, K) => {
    const w = Math.max(1, R(v.w)), llenas = Math.floor(10 / w) * w, x0 = 170 - (w - 1) * 13;
    let h = '';
    for (let i = 0; i < 10; i++) h += K.c(x0 + (i % w) * 26, 22 + Math.floor(i / w) * 24, 9, i < llenas ? 'fa' : 'fF');
    h += K.t(170, 150, 10 % w ? `de a ${w}: sobra ${10 % w}` : `de a ${w}: filas completas`, 10 % w ? 'tf' : 'ta');
    return h + K.f(v.t, K.t(170, 176, '10 = 5 · 2', 'b to'));
  };
  const rect28 = (v, K) => {
    const f = Math.max(1, R(v.f)), c = Math.floor(28 / f), r = 28 - f * c, s = Math.min(18, 300 / c);
    let h = '';
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) h += K.r(170 - c * s / 2 + j * s + 0.8, 14 + i * s + 0.8, s - 1.6, s - 1.6, 'fa', 2);
    for (let j = 0; j < r; j++) h += K.r(170 - c * s / 2 + j * s + 0.8, 14 + f * s + 6, s - 1.6, s - 1.6, 'ff', 2);
    h += K.t(170, 158, r ? `${f} filas: ${r === 1 ? 'sobra 1' : `sobran ${r}`}` : `${f} ${f === 1 ? 'fila' : 'filas'} de ${c}`, r ? 'tf' : 'ta');
    return h + K.f(v.l, K.t(170, 184, 'divisores: 1 2 4 7 14 28', 's tg'));
  };
  const conejos = (v, K) => {
    const X = n => 22 + n * 14.8, y = 96;
    let h = K.l(14, y, 326, y, 'lm');
    for (let n = 0; n <= 20; n += 2) h += K.l(X(n), y - 4, X(n), y + 4, 'lm') + (n % 4 === 0 || n === 10 ? K.t(X(n), y + 44, n, 's tm') : '');
    for (let i = 0; i < v.a - 0.02 && i < 5; i++) h += K.arc(X(4 * i + 2), y, 29.6, 180, 180 - 180 * clip(v.a - i), 'la gr');
    for (let i = 0; i < v.b - 0.02 && i < 2; i++) { const x1 = X(10 * i), x2 = X(10 * i + 10 * clip(v.b - i)); h += `<path class="xl lg gr" d="M${K.n(x1)} ${y} Q${K.n((x1 + x2) / 2)} ${y + 46} ${K.n(x2)} ${y}"/>`; }
    h += K.f(v.t, K.c(X(20), y, 8, 'fo') + K.t(300, 42, '¡20!', 'to'));
    return h + K.f(v.s, K.t(170, 172, '5 saltos de 4 y 2 de 10', 's ta'));
  };
  const reglas = (v, K) => {
    const t = (f, y, s, tono) => K.f(f, caja(K, 16, y, 308, 30, s, tono, 's'));
    return t(v.a, 6, 'entre 2: termina en 0, 2, 4, 6 u 8', 'fa') + t(v.b, 40, 'entre 5: en 0 o 5 · entre 10: en 0', 'fg') + t(v.c, 74, 'entre 3: suma las cifras', 'fc') +
      t(v.d, 108, '372: 3 + 7 + 2 = 12, está en la del 3', 'fo') + t(v.e, 142, 'entre 9: la suma en la tabla del 9', 'fc') + t(v.f, 176, 'entre 6: entre 2 y entre 3 a la vez', 'ff');
  };
  const criba = (v, K) => {
    let h = '';
    for (let n = 1; n <= 30; n++) {
      const x = 14 + ((n - 1) % 6) * 53, y = 8 + Math.floor((n - 1) / 6) * 32, primo = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].includes(n);
      const fuera = (n === 1 && v.u > 0.5) || (v.b > 0.5 && n > 2 && n % 2 === 0) || (v.c > 0.5 && ((n > 3 && n % 3 === 0) || (n > 5 && n % 5 === 0)));
      h += K.f(v.a, K.r(x, y, 47, 28, fuera ? 'fn d' : v.t > 0.5 && primo ? 'fg' : 'fc', 6) + K.t(x + 23.5, y + 19, n, fuera ? 's tm' : 's'));
      if (fuera) h += K.l(x + 8, y + 22, x + 39, y + 6, 'lf');
    }
    return h + K.f(v.s, K.t(170, 190, 'hasta 50, revisa también la del 7', 's tg'));
  };
  const arbol = (v, K) => {
    const nodo = (x, y, n, tono) => K.c(x, y, 17, tono) + K.t(x, y + 5, n);
    const ro = (a, b, c, d) => K.l(a, b + 17, c, d - 17, 'lm');
    let h = nodo(170, 24, '90', 'fc') + K.f(v.a, ro(170, 24, 110, 74) + nodo(110, 74, '2', v.t > 0.5 ? 'fg' : 'fa'));
    h += K.f(v.b, ro(170, 24, 230, 74) + nodo(230, 74, '45', 'fc'));
    h += K.f(v.c, ro(230, 74, 185, 120) + ro(230, 74, 275, 120) + nodo(185, 120, '3', v.t > 0.5 ? 'fg' : 'fa') + nodo(275, 120, '15', 'fc') +
      ro(275, 120, 240, 166) + ro(275, 120, 310, 166) + nodo(240, 166, '3', v.t > 0.5 ? 'fg' : 'fa') + nodo(310, 166, '5', v.t > 0.5 ? 'fg' : 'fa'));
    return h + K.f(v.r, K.t(92, 172, '2 · 3 · 3 · 5 = 90', 'b to'));
  };
  const varillas = (v, K) => {
    const s = Math.max(1, R(v.s)), u = 12;
    const una = (n, y, tono) => {
      const q = Math.floor(n / s), r = n - q * s;
      let h = K.t(26, y - 8, `varilla de ${n} cm`, 's tm', 'start');
      for (let j = 0; j < q; j++) h += K.r(26 + j * s * u + 0.8, y, s * u - 1.6, 24, tono, 3);
      if (r) h += K.r(26 + q * s * u + 0.8, y, r * u - 1.6, 24, 'ff', 3);
      return h + K.t(314, y - 8, r ? `sobran ${r}` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end');
    };
    return una(18, 30, 'fa') + una(24, 86, 'fg') + K.t(170, 136, `trozos de ${s} cm`, 'b ta') + K.f(v.t, K.t(170, 164, 'mcd de 18 y 24: 6', 'b to'));
  };
  const varillas2 = (v, K) => {
    const s = Math.max(1, R(v.s)), u = 9;
    const una = (n, y, tono) => {
      const q = Math.floor(n / s), r = n - q * s;
      let h = K.t(26, y - 8, `varilla de ${n} cm`, 's tm', 'start');
      for (let j = 0; j < q; j++) h += K.r(26 + j * s * u + 0.8, y, s * u - 1.6, 22, tono, 3);
      if (r) h += K.r(26 + q * s * u + 0.8, y, r * u - 1.6, 22, 'ff', 3);
      return h;
    };
    return una(20, 26, 'fa') + una(30, 78, 'fg') + K.t(170, 122, `trozos de ${s} cm`, 'ta');
  };
  const campanas = (v, K) => {
    const X = n => 26 + n * 10.4;
    const linea = (y, paso, k, tono, rot) => {
      let h = K.t(26, y - 24, rot, 's tm', 'start') + K.l(X(0), y, X(28), y, 'lm');
      for (let i = 1; i <= k; i++) h += K.c(X(paso * i), y, 6, tono) + K.t(X(paso * i), y + 22, paso * i, 's');
      return h;
    };
    return linea(46, 4, R(v.b), 'fa', 'cada 4 minutos') + linea(108, 14, R(v.c), 'fg', 'cada 14 minutos') + K.f(v.t, K.l(X(28), 46, X(28), 108, 'lo gr d') + K.t(170, 155, 'juntas a los 28 minutos', 'b to')) +
      K.f(v.r, K.t(170, 177, '7 campanadas y 2 campanadas', 's ta')) + K.f(v.a, K.t(314, 22, 'minutos', 's tm', 'end'));
  };

  xpDetalla('icf-ma-cuentas-3', {
    antes: [
      ['Desde cero: filas iguales',
        xpMira('dibujo', 'Empecemos desde cero: acomodar objetos en **filas del mismo largo**.', { dib: tapas, v: { w: 10, t: 0 }, alto: 184 }, [
          ['Toma 10 tapas y ponlas en una sola fila.', { w: 10 }],
          ['De a 5 quedan 2 filas completas: forman un rectángulo.', { w: 5 }],
          ['De a 3 queda 1 tapa suelta: no se arma el rectángulo.', { w: 3 }],
          ['De a 2 salen 5 filas completas. Se escribe como multiplicación.', { w: 2, t: 1 }, '$10 = 5 \\cdot 2$'],
          ['Cuando no sobra nada, el ancho de la fila es especial.', { w: 5 }],
        ], 'Si las filas quedan completas, el total se escribe como una multiplicación.'),
        xpHaz('casillas', 'Pon 14 tapas en filas de 4.', { filas: [{ tex: '$\\text{filas completas}$', r: '3' }, { tex: '$\\text{tapas sueltas}$', r: '2' }], fichas: ['3', '2', '4', '1', '0'], pista: 'Recorre la tabla del 4 sin pasarte de 14.' },
          '$14 = 4 \\cdot 3 + 2$.')],
    ],
    luego: {
      'Divisores: partir sin resto': [['Paso a paso: todos los rectángulos',
        xpMira('dibujo', 'Para hallar **todos los divisores** se prueba cada ancho, en orden, desde 1.', { dib: rect28, v: { f: 1, l: 0 }, alto: 194 }, [
          ['Con 28 baldosas, una sola fila de 28 sirve.', { f: 1 }, '$28 = 1 \\cdot 28$'],
          ['Dos filas de 14 también.', { f: 2 }, '$28 = 2 \\cdot 14$'],
          ['Con 3 filas queda una baldosa suelta: el 3 no sirve.', { f: 3 }, '$28 = 3 \\cdot 9 + 1$'],
          ['Cuatro filas de 7 sirven.', { f: 4 }, '$28 = 4 \\cdot 7$'],
          ['Con 5 y con 6 sobran baldosas.', { f: 5 }],
          ['Desde 7 se repiten parejas al revés: 7 · 4, 14 · 2 y 28 · 1.', { f: 7, l: 1 }],
        ], 'Prueba en orden; cada pareja que sirve da dos divisores a la vez.'),
        xpHaz('fichas', 'Completa las parejas de $32 = 1 \\cdot 32$.', { slots: fila('2 · …', '4 · …'), fichas: ['16', '8', '12', '4', '30'], meta: ['16', '8'], alto: 96, pista: '¿Cuánto hay que repetir el 2 para llegar a 32? ¿Y el 4?' },
          '$32 = 2 \\cdot 16 = 4 \\cdot 8$.')],
        ['Paso a paso: saltos que coinciden',
          xpMira('dibujo', 'Dos que saltan distinto **coinciden** en un número que es múltiplo de los dos.', { dib: conejos, v: { a: 0, b: 0, t: 0, s: 0 }, alto: 184 }, [
            ['Dos conejos salen del 0: uno salta de 4 en 4 y el otro de 10 en 10.', {}],
            ['El primero cae en 4, 8, 12, 16 y 20.', { a: 5 }, '$4, 8, 12, 16, 20$'],
            ['El segundo cae en 10 y en 20.', { b: 2 }, '$10, 20$'],
            ['La primera vez que coinciden es en el 20.', { t: 1 }, '$4 \\cdot 5 = 10 \\cdot 2 = 20$'],
            ['El primero dio 5 saltos y el segundo, 2.', { s: 1 }],
          ], 'La primera coincidencia es el primer número que está en las dos tablas.'),
          xpHaz('casillas', 'Uno salta de 6 en 6 y otro de 9 en 9. Completa la primera coincidencia.', { filas: [{ tex: '$\\text{primer lugar común}$', r: '18' }, { tex: '$\\text{saltos de 6}$', r: '3' }, { tex: '$\\text{saltos de 9}$', r: '2' }], fichas: ['18', '3', '2', '36', '6', '4'], pista: 'Escribe las dos tablas y busca el primero repetido.' },
            'Coinciden en 18: 3 saltos de 6 y 2 de 9.')],
        ['Reglas para saber sin dividir',
          xpMira('dibujo', 'Hay **reglas** para saber si una división es exacta mirando solo las **cifras**.', { dib: reglas, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 212 }, [
            ['Entre 2: el número termina en cifra par, como 0 o 8.', { a: 1 }],
            ['Entre 5 termina en 0 o en 5. Entre 10 termina en 0.', { b: 1 }],
            ['Para el 3 se suman las cifras del número.', { c: 1 }],
            ['Como 12 está en la tabla del 3, el 372 se divide entre 3.', { d: 1 }, '$3 + 7 + 2 = 12$'],
            ['Para el 9 es igual, pero la suma debe estar en la tabla del 9.', { e: 1 }],
            ['Para el 6 deben cumplirse las dos: la del 2 y la del 3.', { f: 1 }],
          ], 'La última cifra decide 2, 5 y 10; la suma de cifras, 3 y 9; el 6 pide la del 2 y la del 3.'),
          xpHaz('rejilla', 'Toca las casillas en las que la división es **exacta**.', { f: 2, c: 3, filas: ['135', '248'], cols: ['2', '3', '5'], rot: ['', '✓'], meta: [1, 2, 3], lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Mira la última cifra y suma las cifras.' },
            '135 se divide entre 3 y 5; 248, entre 2.')],
      ],
      'Números primos': [['Paso a paso: tachar la criba',
        xpMira('dibujo', 'La **criba** encuentra primos tachando los múltiplos de cada primo pequeño.', { dib: criba, v: { a: 0, u: 0, b: 0, c: 0, t: 0, s: 0 }, alto: 200 }, [
          ['Para hallar los primos hasta 30, escribo los números en una tabla.', { a: 1 }],
          ['Tacho el 1: no es primo.', { u: 1 }],
          ['Tacho los múltiplos de 2, pero dejo el 2.', { b: 1 }],
          ['Tacho los de 3 y los de 5, dejando el 3 y el 5.', { c: 1 }],
          ['Quedan diez números: esos son los primos hasta 30.', { t: 1 }, '$2, 3, 5, 7, \\ldots, 29$'],
          ['Si llegas hasta 50, revisa también la tabla del 7.', { s: 1 }],
        ], 'Tacha el 1 y los múltiplos de 2, 3, 5 y 7, sin tachar esos primos: queda la lista.'),
        xpHaz('fichas', 'Entre 60 y 70 hay solo dos primos. Ponlos en la caja.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'primos' }], fichas: ['61', '63', '65', '67', '69'], meta: [['61', '67']], alto: 96, pista: 'Descarta con las reglas del 3 y del 5; los pares no están.' },
          '63 y 69 son de la tabla del 3 y 65 termina en 5.')],
        ['Paso a paso: partir en primos',
          xpMira('dibujo', 'Todo número compuesto se escribe como **producto de primos**. Se parte hasta que no se pueda.', { dib: arbol, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 190 }, [
            ['Parto el 90 entre el primo más pequeño que sirva: el 2.', { a: 1 }],
            ['90 es 2 por 45. El 45 todavía se puede partir.', { b: 1 }, '$90 = 2 \\cdot 45$'],
            ['45 es 3 por 15, y 15 es 3 por 5.', { c: 1 }],
            ['Las puntas son 2, 3, 3 y 5: todas primas.', { t: 1 }],
            ['Se comprueba multiplicando las puntas.', { r: 1 }, '$2 \\cdot 3 \\cdot 3 \\cdot 5 = 90$'],
          ], 'Divide entre primos hasta que todas las puntas sean primas; su producto es el número.'),
          xpHaz('fichas', 'Escribe 50 como producto de tres primos.', { slots: fila('primo', 'primo', 'primo'), fichas: ['2', '5', '5', '10', '25'], meta: ['2', '5', '5'], sol: ['2', '5', '5'], cumple: q => q.map(l => l[0]).sort().join() === '2,5,5', alto: 96, pista: 'Divide 50 entre 2 y sigue partiendo lo que quede.' },
            '$50 = 2 \\cdot 5 \\cdot 5$.')],
      ],
      'Lo que comparten dos números': [['Paso a paso: el trozo más largo',
        xpMira('dibujo', 'Para cortar dos piezas en trozos iguales **lo más largos**, se busca un divisor común.', { dib: varillas, v: { s: 1, t: 0 }, alto: 176 }, [
          ['Hay varillas de 18 y 24 cm. De 1 cm sirve, pero son trocitos.', { s: 1 }],
          ['De 2 cm también sirve en las dos.', { s: 2 }],
          ['De 3 cm sirve y los trozos son más largos.', { s: 3 }],
          ['De 6 cm sirve en las dos.', { s: 6 }],
          ['De 8 cm sirve en la de 24, pero en la de 18 sobran 2.', { s: 8 }],
          ['El más largo que sirve en las dos es 6.', { s: 6, t: 1 }],
        ], 'El trozo más largo es el máximo común divisor de las dos medidas.'),
        xpHaz('dibujo', 'Varillas de 20 y 30 cm: mueve el largo hasta el trozo más grande que sirva en las dos.', { dib: varillas2, v: { s: 1 }, metas: { s: 10 }, alto: 190,
          manijas: [{ k: 's', min: 1, max: 20, paso: 1, et: 'largo del trozo' }], dice: v => (20 % v.s || 30 % v.s ? 'En alguna varilla sobra.' : v.s < 10 ? 'Sirve, pero hay uno más largo.' : 'Ese es el más largo.') }, 'El mayor divisor común de 20 y 30 es 10.')]],
      'Más difícil: ¿múltiplo o divisor?': [['Paso a paso: cuándo vuelven a coincidir',
        xpMira('dibujo', 'Si algo pasa cada cierto tiempo, vuelven a coincidir en un **múltiplo común**.', { dib: campanas, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 184 }, [
          ['Una campana suena cada 4 minutos y otra cada 14.', { a: 1 }],
          ['La primera suena a los 4, 8, 12, 16, 20, 24 y 28.', { b: 7 }],
          ['La segunda, a los 14 y a los 28.', { c: 2 }],
          ['El primer minuto en las dos listas es 28: ahí suenan juntas.', { t: 1 }, '$\\text{mcm}(4, 14) = 28$'],
          ['La primera habrá sonado 7 veces y la segunda, 2.', { r: 1 }, '$28 \\div 4 = 7$'],
        ], 'Escribe los múltiplos de cada tiempo; el primero repetido dice cuándo coinciden.'),
        xpHaz('casillas', 'Un faro parpadea cada 9 s y otro cada 15 s. Parten juntos.', { filas: [{ tex: '$\\text{segundos hasta coincidir}$', r: '45' }, { tex: '$\\text{veces el de 9 s}$', r: '5' }], fichas: ['45', '5', '135', '24', '3'], pista: 'Recorre la tabla del 15 y mira cuál está también en la del 9.' },
          'Coinciden a los 45 s: el de 9 s parpadeó 5 veces.')],
        ['Errores comunes con primos y divisores',
          xpMira('dibujo', 'Cuatro **errores comunes** con primos y divisores.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: '1 es primo', b1: '1 no es primo', m2: 'impar: es primo', b2: '35 = 5 · 7', m3: '9 es primo', b3: '9 = 3 · 3', m4: 'mcd(4, 6) = 12', b4: 'mcd(4, 6) = 2' }, alto: 200 }, [
            ['El 1 no es primo: solo tiene un divisor.', { f1: 1 }],
            ['Que un número sea impar no lo hace primo.', { f2: 1 }],
            ['Mira la tabla del 3: el 9 se parte en 3 filas de 3.', { f3: 1 }],
            ['El mcd divide a los dos: nunca es mayor que ellos.', { f4: 1 }],
            ['Antes de decir «primo», prueba con 2, 3, 5 y 7.', { f1: 0.4, f2: 0.4 }],
          ], 'Prueba divisores primos antes de decir primo; el mcd no pasa de los números.'),
          xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['29', '33', '31', '39', '37', '45'], meta: [['29', '31', '37'], ['33', '39', '45']], alto: 100, pista: 'Suma las cifras para probar el 3 y mira la última para el 5.' },
            '29, 31 y 37 son primos; los otros tres son de la tabla del 3.')]],
    },
    practica: {
      'Paso a paso: todos los rectángulos': ['mc-rectangulos'], 'Paso a paso: saltos que coinciden': ['saltos-cada-una'], 'Paso a paso: tachar la criba': ['mc-criba'],
      'Paso a paso: partir en primos': ['mc-primas'], 'Paso a paso: el trozo más largo': ['mc-cintas'], 'Paso a paso: cuándo vuelven a coincidir': ['completa-solucion'],
      'Errores comunes con primos y divisores': ['caza-error'],
    },
  });
}
;
//#archivo js/explora-det-icf-ma-frecuencias.js
// Lecciones muy detalladas del mundo «icf-ma-frecuencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe nada de tablas ni de gráficas: cada palabra y cada signo se explica, antes de cada ejercicio hay un «Paso a
// paso» y los ejercicios van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la
// explicación. Usa las piezas de dibujo FRX (js/explora-icf-ma-frecuencias.js).
{
  const { N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: t, r })), fichas, pista }, idea);
  const T = t => `$\\text{${t.replace(/%/g, '\\%')}}$`;   // en TeX, el % suelto es un comentario
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };
  // Manija de la punta de una barra: i-ésima de las que empiezan en x0, separadas `paso`.
  const man = (k, x, base, u, max, paso = 1) => ({ k, min: 0, max, paso, r: 11, en: v => [x, base - v[k] * u], de: (px, y) => (base - y) / u });

  // ============================================================================================ 1 · variables y frecuencias
  const numeros = (v, K) => {
    let h = K.f(v.c, K.t(60, 24, 'se cuenta', 's ta') + [0, 1, 2].map(i => K.c(36 + i * 24, 48, 9, 'fa')).join('') + K.t(60, 80, '3 gatos', 's') + K.t(60, 100, '0, 1, 2, 3…', 's tm'));
    h += K.f(v.m, K.t(180, 24, 'se mide', 's tg') + K.r(140, 40, 80, 16, 'fg', 4) + [0, 1, 2, 3, 4].map(i => K.l(140 + i * 20, 40, 140 + i * 20, 50)).join('') + K.t(180, 80, '3.7 metros', 's') + K.t(180, 100, 'admite coma', 's tm'));
    h += K.f(v.n, K.t(288, 24, 'solo nombra', 's tf') + K.r(258, 32, 60, 40, 'ff', 8) + K.t(288, 58, '47', 'b') + K.t(288, 90, 'ruta 47', 's') + K.t(288, 108, 'cualitativa', 's tf'));
    h += K.f(v.r, K.l(14, 124, 232, 124, 'la gr') + K.t(122, 146, 'cuantitativas', 'ta'));
    return h + K.f(v.d, K.t(60, 172, 'discreta', 's ta') + K.t(180, 172, 'continua', 's tg'));
  };
  const VIAJES = ['metro', 'moto', 'metro', 'a pie', 'moto', 'metro', 'metro', 'moto', 'a pie', 'metro', 'moto', 'metro'];
  const columnas = (v, K) => {
    const cats = ['metro', 'moto', 'a pie'], usadas = R(v.k);
    let h = chips(K, VIAJES, 4, 6, 50, i => (i < usadas ? 'fc d' : 'fc')) + rayas(K, 50, 310, 172, 16, 6, 1);
    cats.forEach((c, j) => { const n = VIAJES.slice(0, usadas).filter(x => x === c).length; h += K.r(76 + j * 80, 172 - n * 16, 48, n * 16, ['fa', 'fg', 'ff'][j], 0) + K.t(100 + j * 80, 190, c, 's'); });
    return h + K.f(v.t, K.t(170, 70, '6 + 4 + 2 = 12', 'to'));
  };
  const partes = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.r(25 + i % 10 * 29, 34 + Math.floor(i / 10) * 32, 26, 28, i < v.k - 0.01 ? 'fg' : 'fc', 4);
    h += K.f(v.a, K.t(170, 22, '5 de 20 cuadros', 's tg'));
    h += K.f(v.f, K.t(60, 126, '5/20', 'b ta') + K.t(60, 148, 'fracción', 's tm'));
    h += K.f(v.d, K.t(170, 126, '0.25', 'b ta') + K.t(170, 148, '5 ÷ 20', 's tm'));
    h += K.f(v.p, K.t(280, 126, '25 %', 'b ta') + K.t(280, 148, '25 de cada 100', 's tm'));
    return h + K.f(v.t, K.t(170, 182, 'tres formas de decir la misma parte', 's'));
  };
  const tablaBebida = (v, K) => {
    const a = v.a > 0.5, b = v.b > 0.5, c = v.c > 0.5, d = v.d > 0.5;
    return tabla(K, [60, 170, 275], 22, [['bebida', 'cuántos', 'relativa'], ['agua', '11', a ? '44 %' : '?'], ['avena', b ? '5' : '?', '20 %'], ['leche', c ? '9' : '?', d ? '36 %' : '?'], ['total', '25', '100 %']], 30,
      (r, k) => (r === 1 && k === 2 && a ? 'fg' : r === 2 && k === 1 && b ? 'fg' : r === 3 && ((k === 1 && c) || (k === 2 && d)) ? 'fo' : '')) +
      K.t(170, 184, d ? '9 ÷ 25 = 0.36' : c ? '25 − 11 − 5 = 9' : b ? '0.20 · 25 = 5' : a ? '11 ÷ 25 = 0.44' : 'faltan datos', 'ta');
  };
  const barraMusica = (v, K) => {
    const pc = [16, 44, 40], nom = ['salsa', 'cumbia', 'rock'];
    let h = K.t(170, 18, '25 personas: salsa 4, cumbia 11, rock 10', 's');
    h += K.r(20, 54, 300, 36, 'fc', 5);
    for (let n = 0; n <= 100; n += 10) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm');
    h += [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join('');
    let a = 0;
    pc.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(20 + 3 * a, 54, 3 * n, 36, ['fa', 'fg', 'ff'][i], 3) + K.t(20 + 3 * a + 1.5 * n, 77, `${n} %`, 's') + K.t(20 + 3 * a + 1.5 * n, 44, nom[i], 's tm')); a += n; });
    h += K.f(v.u, K.l(68, 54, 68, 136, 'la gr') + K.t(68, 152, 'corte en 16', 's ta'));
    h += K.f(v.s, K.l(200, 54, 200, 136, 'lg gr') + K.t(200, 152, 'corte en 60', 's tg'));
    return h + K.f(v.t, K.t(170, 180, '16 + 44 = 60', 'b to'));
  };
  const todo = (v, K) => {
    let h = K.t(170, 18, '6 respuestas son el 30 %', 'ta') + K.r(20, 42, 300, 32, 'fc', 5);
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(20 + i * 30, 42, 30, 32, i < 3 && v.k <= 3.01 ? 'fg' : i < 3 ? 'fg' : 'fa', 2));
    for (let i = 0; i < 10; i++) h += K.f(clip(v.n - i), K.t(35 + i * 30, 63, 2, 's'));
    h += K.f(v.a, K.t(65, 96, '30 %: 6', 's tg')) + K.f(v.b, K.t(170, 120, 'cada 10 %: 6 ÷ 3 = 2', 's'));
    return h + K.f(v.t, K.t(170, 156, 'el 100 %: 10 · 2 = 20', 'b to') + K.t(170, 180, 'respondieron 20 personas', 's tm'));
  };
  const escalera = (v, K) => {
    const f = [6, 2, 7, 3], ac = [6, 8, 15, 18];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['viajes', 1, 2, 3, 4], ['personas', ...f]], 24) + rayas(K, 50, 330, 176, 6, 18, 3);
    ac.forEach((n, i) => {
      const q = clip(v.k - i), viejo = i ? ac[i - 1] : 0;
      h += K.f(q, K.r(106 + i * 60, 176 - viejo * 6, 48, viejo * 6, 'fa', 0) + K.r(106 + i * 60, 176 - n * 6, 48, f[i] * 6, 'fg', 0) + K.t(130 + i * 60, 171 - n * 6, n, 's') + K.t(130 + i * 60, 192, `hasta ${i + 1}`, 's tm'));
    });
    return h + K.f(v.t, K.t(100, 78, 'azul: lo anterior', 's ta') + K.t(100, 96, 'oro: lo nuevo', 's tg'));
  };
  const motos = (v, K) => {
    const q = R(v.q), ac = [7, 15, 21, 25];
    const luz = i => (q === 1 ? (i <= 1 ? 'fg' : 'fc') : q === 2 ? (i > 1 ? 'ff' : 'fc') : q === 3 ? (i === 1 ? 'fa' : 'fc') : q === 4 ? (i >= 1 ? 'fo' : 'fc') : 'fc');
    let h = K.t(170, 18, 'motos por casa, en 25 casas', 's tm') + K.t(18, 54, 'casas con', 's tm', 'start');
    h += ['0', '1', '2', '3'].map((t, i) => K.t(122 + i * 58, 54, t, 'b') + K.r(98 + i * 58, 68, 48, 34, luz(i), 6) + K.t(122 + i * 58, 90, [7, 8, 6, 4][i], 's') + K.t(122 + i * 58, 126, ac[i], 'ta')).join('');
    h += K.t(18, 90, 'cuántas', 's tm', 'start') + K.t(18, 126, 'acumulada', 's tm', 'start');
    return h + K.t(170, 160, ['', 'como máximo 1: 15', 'más de 1: 25 − 15 = 10', 'exactamente 1: 15 − 7 = 8', 'al menos 1: 25 − 7 = 18'][q] || 'cuatro frases distintas', 'b') + K.t(170, 186, ['', 'incluye 0 y 1', 'no incluye el 1', 'solo la fila del 1', 'incluye 1, 2 y 3'][q] || '', 's tm');
  };
  const bus = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '30 estudiantes', 'b ta') + caja(K, 14, 34, 100, 32, 'bus: 9', 'fa') + caja(K, 120, 34, 100, 32, 'a pie: 15', 'fg') + caja(K, 226, 34, 100, 32, 'bici: ?', 'fc'));
    h += K.f(v.b, caja(K, 40, 78, 260, 30, 'bici: 30 − 9 − 15 = 6', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 114, 260, 30, 'relativa: 6 ÷ 30 = 0.2', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 150, 260, 30, 'porcentaje: 20 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada renglón usa el anterior', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-1', {
    previo: {
      'La parte del total: frecuencia relativa': [['Desde cero: partes de un total',
        mira('Antes de seguir: ¿cómo se nombra una **parte** de algo? Con una fracción, un decimal o un porcentaje.', partes, { k: 0, a: 0, f: 0, d: 0, p: 0, t: 0 }, 194, [
          ['Hay 20 cuadros iguales y pinto 5 de ellos.', { k: 5, a: 1 }],
          ['La fracción dice cuántos pinté, sobre cuántos hay: 5 de 20.', { f: 1 }, '$\\tfrac{5}{20}$'],
          ['Si hago la división 5 entre 20, obtengo el decimal 0.25.', { d: 1 }, '$5 \\div 20 = 0.25$'],
          ['El signo % se lee «por ciento»: de cada cien. 0.25 es 25 %.', { p: 1 }, '$0.25 = 25\\,\\%$'],
          ['Las tres formas dicen lo mismo: la cuarta parte.', { t: 1 }],
        ], 'Parte ÷ total da el decimal; multiplicado por 100 es el porcentaje.'),
        casillas('Escribe cada parte como **porcentaje**.', [[T('7 de 10'), '70 %'], [T('1 de 5'), '20 %'], [T('3 de 4'), '75 %']], ['70 %', '20 %', '75 %', '7 %', '15 %', '34 %'],
          'Divide la parte entre el total y piensa cuántos serían de cada cien.', '7 de 10 es 70 %; 1 de 5, 20 %; y 3 de 4, 75 %.')]],
    },
    luego: {
      'Qué es una variable': [['Paso a paso: contar, medir o nombrar',
        mira('Que haya un número **no basta**: pregunta si el número **cuenta**, **mide** o solo **nombra**.', numeros, { c: 0, m: 0, n: 0, r: 0, d: 0 }, 186, [
          ['La cantidad de gatos se cuenta: 0, 1, 2, 3.', { c: 1 }],
          ['El largo de un salón se mide y puede llevar decimales.', { m: 1 }, '$3.7 \\text{ m}$'],
          ['El 47 de una ruta de bus es su nombre: no cuenta nada.', { n: 1 }],
          ['Contar y medir dan cantidades: son variables cuantitativas.', { r: 1, n: 0.4 }],
          ['La que se cuenta se llama discreta; la que se mide, continua.', { d: 1 }],
        ], 'Prueba: si sumar o promediar las respuestas tiene sentido, es cuantitativa.'),
        casillas('¿Qué hace el número o la respuesta en cada caso?', [[T('goles de un partido'), 'se cuenta'], [T('lo que dura una canción'), 'se mide'], [T('número en la camiseta'), 'solo nombra']], ['solo nombra', 'se cuenta', 'se mide', 'se reparte'],
          'Pregúntate si tendría sentido sumar dos de esas respuestas.', 'Los goles se cuentan, la duración se mide y la camiseta solo identifica.')]],
      'Contar: frecuencia absoluta': [['Paso a paso: apilar respuestas',
        mira('Para contar sin perderte, **apila**: cada respuesta de la lista sube un cuadro a su columna.', columnas, { k: 0, t: 0 }, 196, [
          ['Doce personas dijeron cómo llegan al trabajo.', {}],
          ['Tomo las primeras cuatro y cada una sube su columna.', { k: 4 }],
          ['Marco las que ya usé para no contarlas dos veces.', { k: 8 }],
          ['Al acabar la lista, las columnas muestran las frecuencias.', { k: 12 }],
          ['Compruebo: las tres alturas suman las 12 respuestas.', { t: 1 }, '$6 + 4 + 2 = 12$'],
        ], 'Una respuesta, un cuadro. Al final las columnas deben sumar el total de datos.'),
        xpHaz('dibujo', 'Respuestas: rojo, verde, rojo, azul, verde, rojo, azul, rojo, rojo. Sube cada columna.', { dib: (v, K) => rayas(K, 50, 310, 150, 18, 6, 1) + barras(K, [v.a, v.b, v.c], { base: 150, u: 18, x0: 100, paso: 80, w: 48, nombres: ['rojo', 'verde', 'azul'], cls: i => ['fa', 'fg', 'ff'][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 5, b: 2, c: 2 }, alto: 180, manijas: [man('a', 100, 150, 18, 6), man('b', 180, 150, 18, 6), man('c', 260, 150, 18, 6)], pista: 'Cuenta un color cada vez. Las tres columnas deben sumar nueve.' },
          'Rojo 5, verde 2 y azul 2: suman 9.')]],
      'La parte del total: frecuencia relativa': [['Paso a paso: la tabla completa',
        mira('Una **tabla de frecuencias** reúne cada respuesta, su cantidad y su parte. Completemos una.', tablaBebida, { a: 0, b: 0, c: 0, d: 0 }, 196, [
          ['A 25 personas se les preguntó su bebida; faltan datos.', {}],
          ['Para la relativa del agua divido su cantidad entre 25.', { a: 1 }, '$11 \\div 25 = 44\\,\\%$'],
          ['Para la cantidad de avena saco el 20 % de 25.', { b: 1 }, '$0.20 \\cdot 25 = 5$'],
          ['La leche es lo que falta para llegar al total.', { c: 1 }, '$25 - 11 - 5 = 9$'],
          ['Y su relativa se calcula igual que las otras.', { d: 1 }, '$9 \\div 25 = 36\\,\\%$'],
        ], 'Absoluta a relativa: dividir. Relativa a absoluta: multiplicar. La que falta: restar del total.'),
        casillas('En 50 respuestas, 27 dijeron «sí» y las demás «no». Completa la tabla.', [[T('relativa de sí'), '54 %'], [T('cantidad de no'), '23'], [T('relativa de no'), '46 %']], ['54 %', '23', '46 %', '27 %', '77', '23 %'],
          'Divide entre el total para la relativa y resta del total para la cantidad que falta.', '27 de 50 es 54 %; quedan 23, que son el 46 %.')],
      ['Paso a paso: la barra del cien',
        mira('La **barra del 100 %** es todo el grupo. Cada respuesta ocupa un pedazo igual a su porcentaje.', barraMusica, { k: 0, u: 0, s: 0, t: 0 }, 192, [
          ['La barra completa representa a las 25 personas.', {}],
          ['Salsa es 4 de 25: ocupa el 16 % del largo.', { k: 1 }, '$4 \\div 25 = 16\\,\\%$'],
          ['Cumbia y rock siguen, uno a continuación del otro.', { k: 3 }],
          ['El primer corte queda donde termina la salsa.', { u: 1 }],
          ['El segundo no es 44: se suma salsa más cumbia.', { s: 1, t: 1 }, '$16 + 44 = 60$'],
        ], 'Cada corte se pone en la suma de los porcentajes que quedan a su izquierda.'),
        xpHaz('dibujo', 'De 20 personas, 3 toman té, 12 café y 5 agua. Pon los dos cortes, en ese orden.', { dib: (v, K) => K.t(170, 26, 'té · café · agua', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 40, b: 50 }, metas: { a: 15, b: 75 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Halla el porcentaje de té; para el segundo corte súmale el de café.' },
          'Té es 15 % y café 60 %: los cortes van en 15 y en 75.')],
      ['Paso a paso: hallar el total',
        mira('A veces se conoce una **parte y su porcentaje**, y falta saber **cuántos** son en total.', todo, { k: 0, n: 0, a: 0, b: 0, t: 0 }, 192, [
          ['Sé que 6 personas son el 30 % de las encuestadas.', {}],
          ['Parto la barra en diez pedazos de 10 % cada uno.', { k: 3, a: 1 }],
          ['Tres pedazos guardan 6 personas: cada uno guarda 2.', { n: 3, b: 1 }, '$6 \\div 3 = 2$'],
          ['Todos los pedazos guardan lo mismo, también los que faltan.', { k: 10, n: 10 }],
          ['El total son diez pedazos de 2: 20 personas.', { t: 1 }, '$10 \\cdot 2 = 20$'],
        ], 'Halla cuánto vale un pedazo pequeño del porcentaje y multiplícalo hasta llegar al 100 %.'),
        casillas('Halla el **total** en cada caso.', [[T('5 son el 10 %'), '50'], [T('7 son el 20 %'), '35'], [T('12 son el 40 %'), '30']], ['50', '35', '30', '70', '15', '48'],
          'Averigua cuánto es el 10 % o el 20 % y repítelo hasta completar cien.', 'Totales: 50, 35 y 30.')]],
      'Sumar hacia adelante: frecuencia acumulada': [['Paso a paso: la escalera',
        mira('Los acumulados forman una **escalera**: cada escalón es el anterior **más** su propia fila.', escalera, { k: 0, t: 0 }, 200, [
          ['La tabla cuenta cuántas veces por semana va la gente al mercado.', {}],
          ['El primer escalón es solo su fila: 6 personas.', { k: 1 }, '$6$'],
          ['El segundo guarda esas 6 y le pone 2 encima.', { k: 2, t: 1 }, '$6 + 2 = 8$'],
          ['El tercero arranca en 8 y sube 7.', { k: 3 }, '$8 + 7 = 15$'],
          ['El último llega a 18, que son todas las personas.', { k: 4 }, '$15 + 3 = 18$'],
        ], 'Un acumulado nunca baja. El último es el total.'),
        xpHaz('dibujo', 'Las filas tienen 2, 5 y 4 datos. Sube los tres escalones acumulados.', { dib: (v, K) => rayas(K, 50, 310, 160, 11, 12, 2) + barras(K, [v.a, v.b, v.c], { base: 160, u: 11, x0: 100, paso: 80, w: 48, nombres: ['fila 1', 'fila 2', 'fila 3'], num: i => [v.a, v.b, v.c][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 2, b: 7, c: 11 }, alto: 190, manijas: [man('a', 100, 160, 11, 12), man('b', 180, 160, 11, 12), man('c', 260, 160, 11, 12)], pista: 'Cada escalón suma su fila a lo que ya tenía el de antes.' },
          'Escalones de 2, 7 y 11.')],
      ['Paso a paso: preguntar a la acumulada',
        mira('Las palabras importan: **como máximo**, **más de**, **exactamente** y **al menos** piden pedazos distintos.', motos, { q: 0 }, 196, [
          ['Abajo está la acumulada: cuenta desde 0 hasta cada columna.', {}],
          ['«Como máximo 1» es hasta 1: se lee directo.', { q: 1 }],
          ['«Más de 1» es lo que queda después: se resta del total.', { q: 2 }, '$25 - 15 = 10$'],
          ['«Exactamente 1» es una sola columna: se restan dos acumulados.', { q: 3 }, '$15 - 7 = 8$'],
          ['«Al menos 1» es 1 o más: se quita solo la de 0.', { q: 4 }, '$25 - 7 = 18$'],
        ], 'Como máximo: hasta ahí. Más de: lo que sobra. Exactamente: una resta. Al menos: incluye ese valor.'),
        casillas('Para los valores 0, 1 y 2 los acumulados son 5, 13 y 21. Completa.', [[T('más de 0'), '16'], [T('exactamente 2'), '8'], [T('menos de 2'), '13']], ['16', '8', '13', '5', '21', '18'],
          'Decide qué columnas entran en cada frase antes de restar.', 'Más de 0: $21 - 5 = 16$. Exactamente 2: $21 - 13 = 8$. Menos de 2: 13.')]],
      'Más difícil: completar lo que falta': [['Paso a paso: escribir la solución',
        mira('Una **solución** se escribe en renglones: cada uno halla un dato y lo usa el siguiente.', bus, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici.', { a: 1 }],
          ['Primero la frecuencia que falta, restando del total.', { b: 1 }, '$30 - 9 - 15 = 6$'],
          ['Luego su frecuencia relativa, dividiendo entre el total.', { c: 1 }, '$6 \\div 30 = 0.2$'],
          ['Por último se escribe como porcentaje.', { d: 1 }, '$0.2 = 20\\,\\%$'],
          ['Revisa que cada renglón use un número que ya conoces.', { e: 1 }],
        ], 'Cantidad que falta, luego dividir entre el total, luego pasar a porcentaje.'),
        casillas('De 20 frutas, 7 son peras, 8 son mangos y el resto, limas.', [[T('limas'), '5'], [T('relativa de las limas'), '0.25'], [T('en porcentaje'), '25 %']], ['5', '0.25', '25 %', '0.5', '5 %', '15'],
          'Resta del total, divide entre 20 y pasa a porcentaje.', 'Son 5 limas: $5 \\div 20 = 0.25 = 25\\,\\%$.')],
      ['Errores comunes con las frecuencias',
        mira('Cuatro **errores comunes**. Míralos despacio para no caer en ellos.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '7 de 50 es 7 %', b1: '7 de 50 es 14 %', m2: 'relativa: 50 ÷ 10', b2: 'relativa: 10 ÷ 50', m3: 'acumular colores', b3: 'acumular con orden', m4: 'último: 12 de 9', b4: 'último: el total' }, 200, [
          ['La cantidad no es el porcentaje: primero se divide.', { f1: 1 }, '$7 \\div 50 = 14\\,\\%$'],
          ['Se divide la parte entre el total, no al revés.', { f2: 1 }],
          ['Los colores no tienen orden: acumularlos no dice nada.', { f3: 1 }],
          ['Ningún acumulado puede pasar del total de datos.', { f4: 1 }],
          ['Revisa siempre: sumas igual al total y partes que dan 100 %.', { f1: 0.4, f2: 0.4 }],
        ], 'Parte entre total, acumular solo con orden y el último acumulado igual al total.'),
        casillas('En 9 días llovió 3. Los otros no. Completa con cuidado.', [[T('días sin lluvia'), '6'], [T('acumulado al final'), '9'], [T('la parte con lluvia'), '3/9']], ['6', '9', '3/9', '12', '9/3', '3 %'],
          'La parte se escribe con lo que cuentas arriba y el total abajo.', 'Sin lluvia 6, en total 9 días, y la parte con lluvia es 3 de 9.')]],
    },
    practica: {
      'Paso a paso: contar, medir o nombrar': ['fr-cuantitativas'], 'Paso a paso: apilar respuestas': ['fr-apila'], 'Paso a paso: la tabla completa': ['fr-tabla'],
      'Paso a paso: la barra del cien': ['fr-corta'], 'Paso a paso: hallar el total': ['fr-muestra'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores comunes con las frecuencias': ['caza-error'],
    },
  });

  // ============================================================================================ 2 · histogramas y líneas
  const borde = (v, K) => {
    const X = n => 30 + (n - 55) * 14;
    let h = K.l(16, 92, 324, 92, 'lm');
    for (let n = 55; n <= 75; n += 5) h += K.l(X(n), 86, X(n), 98, 'lm') + K.t(X(n), 116, n, 's');
    h += K.f(v.t, K.r(X(60), 58, X(70) - X(60), 18, 'fa', 4) + K.t(X(65), 44, '[60, 70)', 'ta'));
    h += K.f(v.a, K.c(X(59), 92, 6, 'fF') + K.t(X(59), 140, '59 no', 's tf'));
    h += K.f(v.b, K.c(X(60), 92, 6, 'fo') + K.t(X(60) + 8, 160, '60 sí', 's to'));
    h += K.f(v.c, K.c(X(65), 92, 6, 'fo') + K.t(X(65), 140, '65 sí', 's to'));
    return h + K.f(v.d, K.c(X(70), 92, 6, 'fF') + K.t(X(70), 160, '70 no', 's tf'));
  };
  const EDAD = ['21', '34', '27', '40', '38', '22', '29', '31', '45', '26'];
  const armar = (v, K) => {
    const k = R(v.k), grupo = n => (n < 30 ? 0 : n < 40 ? 1 : 2);
    const alt = [0, 1, 2].map(g => EDAD.filter((d, i) => grupo(+d) === g && g < k).length);
    return chips(K, EDAD, 4, 10, 29, i => (grupo(+EDAD[i]) === k - 1 ? 'fg' : 'fc')) + rayas(K, 50, 310, 170, 20, 5, 1) + histo(K, alt, { x0: 62, w: 80, base: 170, u: 20, desde: 20, ancho: 10 }) + K.f(v.t, K.t(250, 66, '5 + 3 + 2 = 10', 'to'));
  };
  const PTS = [2, 3, 7, 9, 12, 13, 14, 18, 21, 26];
  const probar = (v, K) => {
    const w = [5, 10, 15][R(v.w)], n = 30 / w, c = Array.from({ length: n }, (_, i) => PTS.filter(d => d >= i * w && d < (i + 1) * w).length), X = d => 26 + d * 9.6;
    let h = K.t(170, 16, `ancho ${w}`, 'ta') + K.l(16, 160, 324, 160, 'lm');
    for (let d = 0; d <= 30; d += 5) h += K.t(X(d), 192, d, 's tm');
    h += PTS.map(d => K.c(X(d) + 2, 172, 3.2, 'fG')).join('');
    h += c.map((q, i) => K.r(X(i * w) + 1, 150 - q * 14, w * 9.6 - 2, q * 14, q === Math.max(...c) ? 'fg' : 'fa', 2) + K.t(X(i * w + w / 2), 145 - q * 14, q, 's')).join('');
    return h + K.f(v.m, K.t(170, 34, `el más lleno tiene ${Math.max(...c)}`, 's tg'));
  };
  const puntos = (v, K) => {
    const X = i => 70 + i * 60, Y = n => 160 - n * 3;
    let h = K.l(46, 160, 320, 160, 'lm') + K.l(46, 20, 46, 160, 'lm');
    for (let n = 10; n <= 40; n += 10) h += K.f(v.y, K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'));
    h += [1, 2, 3, 4, 5].map((d, i) => K.f(v.x, K.t(X(i), 180, d, 's'))).join('') + K.f(v.x, K.t(180, 198, 'día', 's tm')) + K.f(v.y, K.t(16, 14, 'clientes', 's tm', 'start'));
    h += K.f(v.g, K.l(X(2), 160, X(2), Y(30), 'lg d') + K.l(46, Y(30), X(2), Y(30), 'lg d'));
    return h + K.f(v.p, K.c(X(2), Y(30), 6, 'fG') + K.t(X(2) + 54, Y(30) - 10, 'día 3: 30', 's tg'));
  };
  const serie = (v, K) => {
    const vals = [40, 20, 30, 10], X = i => 110 + i * 62, Y = n => 176 - n * 2.5;
    let h = tabla(K, [60, 110, 172, 234, 296], 18, [['día', 1, 2, 3, 4], ['panes', ...vals]], 24, (r, c) => (c === R(v.k) && c ? 'fg' : ''));
    return h + rayas(K, 74, 320, 176, 2.5, 40, 10) + linea(K, vals, X, Y, { hasta: v.k, num: false }) + [1, 2, 3, 4].map((d, i) => K.t(X(i), 194, d, 's tm')).join('');
  };
  const subida = (v, K) => {
    const vals = [12, 9, 14, 18, 17, 20], X = i => 40 + i * 52, Y = n => 150 - (n - 5) * 7;
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    h += K.f(v.a, K.pl([[X(1), Y(9)], [X(2), Y(14)]], 'lg gr') + K.t(X(1), Y(9) + 18, 'empieza', 's tg'));
    h += K.f(v.b, K.pl([[X(2), Y(14)], [X(3), Y(18)]], 'lg gr'));
    h += K.f(v.c, K.pl([[X(3), Y(18)], [X(4), Y(17)]], 'lf gr') + K.t(X(4), Y(17) + 22, 'cae', 's tf'));
    return h + K.f(v.d, K.l(X(1), 192, X(3), 192, 'lo gr') + K.t(X(2), 207, 'sin parar: 2 a 4', 's to'));
  };
  const formas = (v, K) => {
    const vals = [30, 26, 26, 31, 22], X = i => 50 + i * 60, Y = n => 150 - (n - 15) * 6, q = R(v.q);
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    if (q) h += K.pl([[X(q - 1), Y(vals[q - 1])], [X(q), Y(vals[q])]], vals[q] < vals[q - 1] ? 'lf gr' : vals[q] > vals[q - 1] ? 'lo gr' : 'lg gr');
    return h + K.t(170, 200, ['mira un tramo a la vez', '1 a 2: baja', '2 a 3: igual', '3 a 4: sube', '4 a 5: baja'][q] || '', 'ta');
  };
  const vuelta = (v, K) => {
    let h = rayas(K, 40, 190, 164, 16, 8, 1) + histo(K, [5, 8, 2], { x0: 46, w: 46, base: 164, u: 16, desde: 0, ancho: 20, cls: i => (R(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(270, 24, 'tramo y datos', 's tm');
    ['[0, 20): 5', '[20, 40): 8', '[40, 60): 2'].forEach((t, i) => { h += K.f(clip(v.k - i), caja(K, 214, 36 + i * 34, 112, 28, t, R(v.f) === i + 1 ? 'fg' : 'fc')); });
    return h + K.f(v.t, caja(K, 214, 146, 112, 28, 'total: 15', 'fo')) + K.f(v.u, K.t(170, 206, '20 min o más: 8 + 2 = 10', 'ta'));
  };
  const escrito = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '40 personas y tres tramos', 'b ta') + caja(K, 14, 34, 100, 32, '[0, 5): 14', 'fa') + caja(K, 120, 34, 100, 32, '[5, 10): 16', 'fg') + caja(K, 226, 34, 100, 32, '[10, 15): ?', 'fc'));
    h += K.f(v.b, caja(K, 30, 78, 280, 30, 'último: 40 − 14 − 16 = 10', 'fc', ''));
    h += K.f(v.c, caja(K, 30, 114, 280, 30, 'menos de 10: 14 + 16 = 30', 'fc', ''));
    h += K.f(v.d, caja(K, 30, 150, 280, 30, 'su parte: 30 ÷ 40 = 75 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada tramo mide 5', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-2', {
    luego: {
      'Intervalos: agrupar medidas': [['Paso a paso: los bordes',
        mira('El error está en los **bordes**. Revisemos despacio quién entra en **[60, 70)**.', borde, { t: 0, a: 0, b: 0, c: 0, d: 0 }, 172, [
          ['El intervalo va desde 60 hasta antes de 70.', { t: 1 }, '$[60, 70)$'],
          ['59 es menor que 60: queda por fuera.', { a: 1 }],
          ['60 está en el borde del corchete: entra.', { b: 1 }],
          ['65 está entre los dos bordes: entra sin duda.', { c: 1 }],
          ['70 está junto al paréntesis: pasa al intervalo siguiente.', { d: 1 }, '$[70, 80)$'],
        ], 'Entra el número igual al borde del corchete y todos los mayores que sean menores que el otro borde.'),
        xpHaz('fichas', 'Para el intervalo [5, 15), reparte los cuatro números.', { slots: [{ x: 87, y: 52, w: 158, h: 60, n: 2, et: 'entra' }, { x: 253, y: 52, w: 158, h: 60, n: 2, et: 'no entra' }], fichas: ['5', '15', '14', '4'], meta: [['5', '14'], ['15', '4']], alto: 104, pista: 'El borde del corchete entra y el del paréntesis no.' },
          'Entran 5 y 14. Quedan fuera 4 y 15.')]],
      'El histograma': [['Paso a paso: armar el histograma',
        mira('Para armarlo, toma **un intervalo a la vez**, busca sus datos en la lista y sube su barra.', armar, { k: 0, t: 0 }, 196, [
          ['Estas son las edades de 10 personas de un coro.', {}],
          ['De 20 a menos de 30 hay cinco edades.', { k: 1 }, '$21, 27, 22, 29, 26$'],
          ['De 30 a menos de 40 aparecen tres.', { k: 2 }, '$34, 38, 31$'],
          ['De 40 a menos de 50 quedan dos.', { k: 3 }, '$40, 45$'],
          ['Las barras suman las 10 personas: no se perdió ningún dato.', { t: 1 }],
        ], 'Cada dato va a un solo tramo; al final las alturas suman la cantidad de datos.'),
        xpHaz('dibujo', 'Datos: 2, 7, 12, 4, 15, 10, 8 y 11. Sube la barra de cada tramo de 5.', { dib: (v, K) => rayas(K, 40, 310, 150, 22, 5, 1) + histo(K, [v.a, v.b, v.c, v.d], { x0: 48, w: 64, base: 150, u: 22, ancho: 5 }),
          v: { a: 0, b: 0, c: 0, d: 0 }, metas: { a: 2, b: 2, c: 3, d: 1 }, alto: 182, manijas: ['a', 'b', 'c', 'd'].map((k, i) => man(k, 80 + i * 64, 150, 22, 5)), pista: 'Busca en la lista los datos de cada tramo; el borde izquierdo entra.' },
          'Las barras miden 2, 2, 3 y 1.')]],
      'Cambiar el ancho': [['Paso a paso: escoger el ancho',
        mira('Probemos **tres anchos** con los mismos 10 datos y miremos el intervalo **más lleno**.', probar, { w: 0, m: 0 }, 200, [
          ['Cada punto de abajo es un dato entre 0 y 30.', {}],
          ['Con ancho 5, el tramo más lleno reúne 3 datos.', { m: 1 }],
          ['Con ancho 10 cada tramo abarca más: el más lleno tiene 4.', { w: 1 }],
          ['Con ancho 15 quedan dos tramos y uno junta 7.', { w: 2 }],
          ['Para lograr una cantidad exacta se prueba cada ancho y se cuenta.', { w: 1.01 }],
        ], 'Entre más ancho el tramo, más datos puede reunir. Se comprueba contando.'),
        xpHaz('dibujo', 'Datos: 1, 2, 4, 7, 8, 9, 10, 14, 17 y 22. Deja el tramo más lleno con 4.', { dib: (v, K) => { const w = [3, 6, 12][R(v.w)], X = d => 26 + d * 12; let h = K.t(170, 20, `ancho ${w}`, 'ta') + K.l(16, 90, 324, 90, 'lm'); for (let d = 0; d <= 24; d += w) h += K.l(X(d), 40, X(d), 98, 'lm d'); h += [0, 6, 12, 18, 24].map(d => K.t(X(d), 118, d, 's tm')).join(''); return h + [1, 2, 4, 7, 8, 9, 10, 14, 17, 22].map(d => K.c(X(d) + 2, 80, 3.5, 'fG')).join(''); },
          v: { w: 0 }, metas: { w: 1 }, alto: 180, manijas: [{ k: 'w', min: 0, max: 2, paso: 1, et: 'ancho: 3, 6 o 12' }], pista: 'Cuenta los puntos que quedan entre dos cortes vecinos.' },
          'Con ancho 6, el tramo de 6 a menos de 12 reúne 4 datos.')],
      ['Desde cero: puntos en el tiempo',
        mira('En una gráfica de líneas cada **punto** une dos cosas: **cuándo** (abajo) y **cuánto** (arriba).', puntos, { x: 0, y: 0, g: 0, p: 0 }, 206, [
          ['La línea acostada marca el tiempo: aquí, los días.', { x: 1 }],
          ['La línea parada marca la cantidad: aquí, los clientes.', { y: 1 }],
          ['Para el día 3 subo desde su marca.', { g: 1 }],
          ['Me detengo a la altura de 30: ahí va el punto.', { p: 1 }],
          ['Leer es el camino contrario: del punto a cada eje.', { g: 0.4 }],
        ], 'Un punto dice un momento y una cantidad: se ubica con los dos ejes.'),
        xpHaz('dibujo', 'El día 4 llegaron 15 clientes. Mueve el punto a su **día** y a su **altura**.', { dib: (v, K) => { const X = d => 70 + (d - 1) * 60, Y = n => 110 - n * 2.2; let h = K.l(46, 110, 320, 110, 'lm') + K.l(46, 14, 46, 110, 'lm'); for (let n = 10; n <= 40; n += 10) h += K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'); for (let d = 1; d <= 5; d++) h += K.t(X(d), 128, d, 's'); return h + K.c(X(v.d), Y(v.n), 6, 'fG') + K.l(X(v.d), 110, X(v.d), Y(v.n), 'lg d'); },
          v: { d: 1, n: 35 }, metas: { d: 4, n: 15 }, alto: 232, manijas: [{ k: 'd', min: 1, max: 5, paso: 1, et: 'día' }, { k: 'n', min: 0, max: 40, paso: 5, et: 'clientes' }], pista: 'Abajo se escoge cuándo ocurrió; a la izquierda se lee cuántos fueron.' },
          'El punto queda sobre el día 4, a la altura de 15.')]],
      'La gráfica de líneas': [['Paso a paso: dibujar la serie',
        mira('Para dibujar una serie se pone **un punto por cada dato** de la tabla, en orden, y se unen.', serie, { k: 0 }, 200, [
          ['La tabla anota los panes que sobraron en cuatro días.', {}],
          ['Día 1: subo hasta 40 y pongo el punto.', { k: 1 }],
          ['Día 2: ahora el punto queda en 20, más abajo.', { k: 2 }],
          ['Día 3: sube hasta 30 y lo uno con el anterior.', { k: 3 }],
          ['Día 4: baja a 10 y la serie queda completa.', { k: 4 }],
        ], 'Un dato, un punto; se unen en el orden del tiempo.'),
        xpHaz('dibujo', 'Dibuja la serie 25, 15 y 35: sube cada punto.', { dib: (v, K) => rayas(K, 60, 310, 160, 3, 40, 10) + linea(K, [v.a, v.b, v.c], i => 100 + i * 90, n => 160 - n * 3, { num: false }) + [1, 2, 3].map((d, i) => K.t(100 + i * 90, 180, d, 's tm')).join(''),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 25, b: 15, c: 35 }, alto: 192, manijas: ['a', 'b', 'c'].map((k, i) => man(k, 100 + i * 90, 160, 3, 40, 5)), pista: 'Las rayas van de 10 en 10: el 5 queda a medio camino.' },
          'Los puntos quedan en 25, 15 y 35.')],
      ['Paso a paso: encerrar una subida',
        mira('**Subir sin parar** significa que cada punto queda **más alto** que el anterior. Busquemos ese tramo.', subida, { a: 0, b: 0, c: 0, d: 0 }, 214, [
          ['La línea sube y baja a lo largo de seis días.', {}],
          ['Después del día 2 empieza a subir.', { a: 1 }],
          ['Sigue subiendo hasta el día 4.', { b: 1 }],
          ['Del 4 al 5 cae: allí se acaba la racha.', { c: 1 }],
          ['La subida más larga sin parar va del día 2 al 4.', { d: 1 }],
        ], 'La racha llega hasta el último punto antes de que la línea deje de subir.'),
        xpHaz('dibujo', 'Encierra el tramo más largo en que la línea sube sin parar.', { dib: (v, K) => { const vals = [25, 28, 33, 30, 26, 29], X = i => 45 + i * 50, Y = n => 120 - (n - 20) * 6; return K.l(20, 130, 320, 130, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 148, i + 1, 's tm')).join('') + K.l(X(v.a), 165, X(v.b), 165, 'lg gr') + K.t(170, 13, `de ${R(v.a) + 1} a ${R(v.b) + 1}`, 's tg'); },
          v: { a: 3, b: 4 }, metas: { a: 0, b: 2 }, alto: 250, manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'desde el día', rot: v => `${R(v.a) + 1}` }, { k: 'b', min: 0, max: 5, paso: 1, et: 'hasta el día', rot: v => `${R(v.b) + 1}` }], pista: 'Cuenta cuántos pasos seguidos hacia arriba tiene cada racha.' },
          'Sube dos pasos seguidos: del día 1 al día 3.')],
      ['Paso a paso: subir, bajar o seguir',
        mira('Un **tramo** es el pedazo entre dos puntos vecinos. Puede subir, bajar o quedar **plano**.', formas, { q: 0 }, 210, [
          ['Cinco puntos forman cuatro tramos.', {}],
          ['El primero termina más abajo de donde empieza: baja.', { q: 1 }, '$30 \\to 26$'],
          ['El segundo va de 26 a 26: ni sube ni baja.', { q: 2 }, '$26 \\to 26$'],
          ['El tercero termina más arriba: sube.', { q: 3 }, '$26 \\to 31$'],
          ['El cuarto vuelve a bajar, y con más fuerza.', { q: 4 }, '$31 \\to 22$'],
        ], 'Compara el final del tramo con su comienzo; si son iguales, no cambió.'),
        casillas('Una serie vale 8, 8, 5 y 9. ¿Qué hace cada tramo?', [[T('de 8 a 8'), 'plano'], [T('de 8 a 5'), 'baja'], [T('de 5 a 9'), 'sube']], ['plano', 'baja', 'sube', 'salta'],
          'Mira si el segundo número es mayor, menor o igual.', 'Plano, baja y sube.')]],
      'Más difícil: lo que el histograma calla': [['Paso a paso: volver a la tabla',
        mira('De un histograma se puede **reconstruir la tabla**: cada barra es un renglón.', vuelta, { f: 0, k: 0, t: 0, u: 0 }, 214, [
          ['Los tramos miden 20 minutos y las barras tienen su altura.', {}],
          ['La primera barra llega a 5: primer renglón.', { f: 1, k: 1 }],
          ['La segunda llega a 8 y la tercera a 2.', { f: 2, k: 3 }],
          ['El total es la suma de las alturas.', { f: 0, t: 1 }, '$5 + 8 + 2 = 15$'],
          ['Una pregunta como «20 o más» suma las barras que sirven.', { u: 1 }, '$8 + 2 = 10$'],
        ], 'Altura es frecuencia; el total y las preguntas salen sumando barras completas.'),
        casillas('Un histograma tiene barras de 3, 9 y 6 en [0, 5), [5, 10) y [10, 15).', [[T('total'), '18'], [T('menos de 10'), '12'], [T('5 o más'), '15']], ['18', '12', '15', '9', '14', '30'],
          'Decide qué barras cumplen y suma solo esas.', 'Total 18; menos de 10 son 12; de 5 en adelante son 15.')],
      ['Paso a paso: escribir lo hallado',
        mira('Resolver es encadenar: lo que **falta**, lo que se **junta** y qué **parte** representa.', escrito, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 40 personas se conocen dos barras.', { a: 1 }],
          ['La tercera es lo que falta para el total.', { b: 1 }, '$40 - 14 - 16 = 10$'],
          ['«Menos de 10» junta los dos primeros tramos.', { c: 1 }, '$14 + 16 = 30$'],
          ['Su parte se halla dividiendo entre las 40.', { d: 1 }, '$30 \\div 40 = 75\\,\\%$'],
          ['Y el ancho es la resta de dos bordes vecinos.', { e: 1 }, '$10 - 5 = 5$'],
        ], 'Restar para completar, sumar para juntar y dividir para hallar la parte.'),
        casillas('Son 20 datos: 6 en [0, 4), 9 en [4, 8) y el resto en [8, 12).', [[T('el resto'), '5'], [T('de 4 o más'), '14'], [T('ancho del tramo'), '4']], ['5', '14', '4', '15', '8', '12'],
          'Primero completa la tabla; luego suma lo que se pide.', 'El resto son 5; de 4 o más, $9 + 5 = 14$; y el ancho es 4.')],
      ['Errores comunes con intervalos',
        mira('Cuatro **errores comunes** al leer intervalos y gráficas.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '30 en [20, 30)', b1: '30 en [30, 40)', m2: 'barras separadas', b2: 'barras pegadas', m3: 'sumar los bordes', b3: 'sumar alturas', m4: 'dato exacto: sí', b4: 'solo su tramo' }, 200, [
          ['El borde del paréntesis nunca entra en ese tramo.', { f1: 1 }],
          ['En un histograma no se dejan huecos entre tramos seguidos.', { f2: 1 }],
          ['Los números de abajo son bordes; los datos se cuentan arriba.', { f3: 1 }],
          ['Una barra no revela cuánto vale cada dato.', { f4: 1 }],
          ['Antes de responder, señala qué barras usa la pregunta.', { f1: 0.4, f2: 0.4 }],
        ], 'Cuida el borde, pega las barras, suma alturas y no inventes datos exactos.'),
        casillas('Completa sin caer en los errores.', [[T('tramo que recibe el 8'), '[8, 10)'], [T('alturas 4 y 3: total'), '7'], [T('hueco entre barras'), 'ninguno']], ['[8, 10)', '7', 'ninguno', '[6, 8)', '14', 'uno'],
          'El número del borde va con su corchete y el total sale de las alturas.', 'El 8 abre [8, 10); son 7 datos y no hay huecos.')]],
    },
    practica: {
      'Paso a paso: los bordes': ['fr-intervalo'], 'Paso a paso: armar el histograma': ['fr-histograma'], 'Paso a paso: escoger el ancho': ['fr-ancho'],
      'Paso a paso: dibujar la serie': ['fr-linea'], 'Paso a paso: encerrar una subida': ['fr-corchete'], 'Paso a paso: escribir lo hallado': ['completa-solucion'], 'Errores comunes con intervalos': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · escoger y comparar gráficas
  const decidir = (v, K) => {
    const q = R(v.q), op = [['¿cambia con el tiempo?', 'líneas'], ['¿son partes de un todo?', 'circular'], ['¿son medidas en tramos?', 'histograma'], ['¿comparo categorías?', 'barras']];
    let h = K.t(170, 18, 'cuatro preguntas para decidir', 's tm');
    op.forEach(([p, g], i) => { const y = 30 + i * 40; h += caja(K, 14, y, 196, 32, p, q === i + 1 ? 'fg' : 'fc') + K.f(clip(v.k - i), K.ar(214, y + 16, 236, y + 16, 'lm') + caja(K, 240, y, 86, 32, g, 'fa')); });
    return h + K.f(v.t, K.t(170, 206, 'la pregunta escoge la figura', 's to'));
  };
  const pasar = (v, K) => {
    let h = K.t(90, 20, 'curso rojo', 's ta') + K.t(250, 20, 'curso azul', 's tg') + K.t(90, 42, '28 de 80', 'b') + K.t(250, 42, '18 de 25', 'b');
    h += K.f(v.a, K.t(90, 70, '28 ÷ 80 = 0.35', 's')) + K.f(v.b, K.t(250, 70, '18 ÷ 25 = 0.72', 's'));
    h += K.f(v.c, cien(K, 84, [35, 65], { x0: 20, w: 140, cls: ['fa', 'fc'], rot: i => (i ? '' : '35 %') }) + cien(K, 84, [72, 28], { x0: 180, w: 140, cls: ['fg', 'fc'], rot: i => (i ? '' : '72 %') }));
    h += K.f(v.d, K.t(170, 144, '28 es más que 18…', 's tm'));
    return h + K.f(v.e, K.t(170, 170, 'pero 72 % es más que 35 %', 'to'));
  };
  const puntosP = (v, K) => {
    const X = n => 30 + n * 2.8;
    let h = K.t(30, 20, 'antes: 35 %', 's ta', 'start') + K.r(X(0), 28, X(35) - X(0), 22, 'fa', 4) + K.t(30, 76, 'otro grupo: 72 %', 's tg', 'start') + K.r(X(0), 84, X(72) - X(0), 22, 'fg', 4);
    h += K.f(v.a, K.l(X(35), 28, X(35), 126, 'lm d') + K.l(X(72), 84, X(72), 126, 'lm d'));
    h += K.f(v.b, K.l(X(35), 122, X(35) + (X(72) - X(35)) * clip(v.b), 122, 'lf gr') + K.t(X(53.5), 144, '72 − 35 = 37', 'tf'));
    h += K.f(v.c, K.t(170, 170, '37 puntos porcentuales', 'b to'));
    return h + K.f(v.d, K.t(170, 194, 'no se dice «37 por ciento más»', 's tm'));
  };
  const ejeNuevo = (v, K) => {
    const Y = k => 164 - k * 32;
    let h = K.l(90, 20, 90, 164);
    for (let k = 0; k <= 4; k++) h += K.l(86, Y(k), 300, Y(k), k ? 'ls' : 'lm') + (k % 2 === 0 ? K.t(70, Y(k) + 4, k * 40, '') : K.f(v.h, K.t(70, Y(k) + 4, k * 40, 'to')) + K.f(1 - v.h, K.t(70, Y(k) + 4, '?', 'tg')));
    h += K.f(v.a, K.arc(112, (Y(0) + Y(2)) / 2, 32, 90, -90, 'lg gr') + K.t(176, Y(1) - 6, 'dos saltos: 80', 's tg'));
    h += K.f(v.s, K.t(240, Y(2) - 8, 'cada salto: 40', 's ta'));
    return h + K.f(v.f, K.t(190, 192, '0, 40, 80, 120, 160', 'b to'));
  };
  const apilar = (v, K) => {
    let h = K.t(170, 18, 'curso 1: lee 4, juega 10, dibuja 6', 's') + K.r(20, 34, 300, 34, 'fc', 5);
    h += K.f(v.a, cien(K, 34, [20], { h: 34, rot: () => '20 %' }));
    h += K.f(v.b, K.r(80, 34, 150, 34, 'fg', 3) + K.t(155, 56, '50 %', 's')) + K.f(v.c, K.r(230, 34, 90, 34, 'ff', 3) + K.t(275, 56, '30 %', 's'));
    h += K.f(v.d, K.l(80, 34, 80, 88, 'gr') + K.t(80, 104, 'corte 20', 's ta') + K.l(230, 34, 230, 88, 'gr') + K.t(230, 104, 'corte 70', 's tg'));
    h += K.f(v.e, K.t(170, 128, 'curso 2: 50 % lee, 20 % juega', 's') + cien(K, 140, [50, 20, 30], { h: 30, rot: i => `${[50, 20, 30][i]} %` }));
    return h + K.f(v.e, K.t(170, 194, 'se comparan pedazo a pedazo', 's tm'));
  };
  const pastel = (v, K) => {
    const q = R(v.q), pc = [25, 50, 25];
    let h = K.t(170, 16, 'mercado 20, aseo 10, bus 10', 's');
    for (let i = 0, a = 0; i < 3; a += pc[i], i++) h += K.f(clip(v.k - i), K.sec(96, 106, 66, 90 - (a + pc[i]) * 3.6, 90 - a * 3.6, ['fa', 'fg', 'ff'][[1, 0, 2][i]]));
    h += K.c(96, 106, 66, 'fn');
    const t = ['aseo: 10 de 40', 'mercado: 20 de 40', 'bus: 10 de 40'], g = ['360 ÷ 4 = 90°', '360 ÷ 2 = 180°', '360 ÷ 4 = 90°'];
    for (let i = 0; i < 3; i++) h += K.f(clip(v.k - i), K.t(184, 56 + i * 46, t[i], q === i + 1 ? 's tg' : 's', 'start') + K.t(184, 74 + i * 46, g[i], q === i + 1 ? 's tg' : 's ta', 'start'));
    return h + K.f(v.t, K.t(170, 198, '90 + 180 + 90 = 360', 'to'));
  };
  const mismas = (v, K) => {
    let h = K.t(170, 18, 'tabla: X 5, Y 15, Z 30', 'ta');
    h += K.f(v.a, K.l(16, 130, 116, 130, 'lm') + barras(K, [5, 15, 30], { base: 130, u: 2.6, x0: 36, paso: 30, w: 22, cls: i => ['fa', 'fg', 'ff'][i], nombres: ['X', 'Y', 'Z'], num: i => [5, 15, 30][i] }));
    h += K.f(v.b, K.t(232, 46, 'total 50', 's tm') + K.t(232, 68, 'X 10 %  Y 30 %  Z 60 %', 's'));
    h += K.f(v.c, cien(K, 82, [10, 30, 60], { x0: 140, w: 184, h: 28, rot: i => `${[10, 30, 60][i]}` }));
    h += K.f(v.d, torta(K, 232, 156, 34, [10, 30, 60], {}));
    return h + K.f(v.e, K.t(90, 180, 'mismos datos,', 's to') + K.t(90, 198, 'tres dibujos', 's to'));
  };
  const frases = (v, K) => {
    let h = K.t(20, 18, 'taller A: 40 personas', 's', 'start') + cien(K, 26, [25, 75], { cls: ['fa', 'fc'], rot: i => (i ? '' : '25 %') });
    h += K.t(20, 80, 'taller B: 120 personas', 's', 'start') + cien(K, 88, [15, 85], { cls: ['fg', 'fc'], rot: i => (i ? '' : '15 %') });
    h += K.f(v.a, caja(K, 20, 128, 148, 26, 'A: 10 personas', 'fa')) + K.f(v.b, caja(K, 174, 128, 148, 26, 'B: 18 personas', 'fg'));
    h += K.f(v.c, K.t(170, 176, 'parte mayor en A: cierto', 's to')) + K.f(v.d, K.t(170, 196, 'más personas en A: falso', 's tf'));
    return h;
  };
  const feria = (v, K) => {
    let h = K.f(v.a, caja(K, 20, 14, 144, 34, 'C: 14 de 40', 'fa', '') + caja(K, 176, 14, 144, 34, 'D: 15 de 25', 'fg', ''));
    h += K.f(v.b, caja(K, 40, 62, 260, 30, 'C: 14 ÷ 40 = 35 %', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 98, 260, 30, 'D: 15 ÷ 25 = 60 %', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 134, 260, 30, 'mayor parte: D', 'fc', ''));
    return h + K.f(v.e, caja(K, 40, 170, 260, 30, '60 − 35 = 25 puntos', 'fo', ''));
  };

  xpDetalla('icf-ma-frecuencias-3', {
    luego: {
      'Una pregunta, una gráfica': [['Paso a paso: escoger la gráfica',
        mira('Para escoger, hazle a la información **cuatro preguntas**. La que responda «sí» señala la figura.', decidir, { q: 0, k: 0, t: 0 }, 214, [
          ['Si interesa un cambio a lo largo del tiempo, líneas.', { q: 1, k: 1 }],
          ['Si son pedazos que juntos completan un total, circular.', { q: 2, k: 2 }],
          ['Si son medidas agrupadas en intervalos, histograma.', { q: 3, k: 3 }],
          ['Si se comparan cantidades de categorías, barras.', { q: 4, k: 4 }],
          ['Una misma tabla puede admitir otra figura, pero una se lee mejor.', { q: 0, t: 1 }],
        ], 'Tiempo: líneas. Partes: circular. Tramos de medida: histograma. Categorías: barras.'),
        casillas('Escoge la figura para cada caso.', [[T('peso de una cría cada semana'), 'líneas'], [T('masas en tramos de 10 g'), 'histograma'], [T('pasaje en siete ciudades'), 'barras']], ['barras', 'líneas', 'histograma', 'circular'],
          'Fíjate en si hay tiempo, tramos de medida o categorías.', 'Líneas para el tiempo, histograma para los tramos y barras para las ciudades.')]],
      'Grupos de distinto tamaño': [['Paso a paso: de cantidades a porcentajes',
        mira('Cambiar **cantidades por porcentajes** es medir a los dos grupos con la misma regla: de cada cien.', pasar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 184, [
          ['Dos cursos dicen cuántos traen botella de agua.', {}],
          ['En el rojo divido 28 entre sus 80 estudiantes.', { a: 1 }, '$28 \\div 80 = 35\\,\\%$'],
          ['En el azul divido 18 entre sus 25.', { b: 1 }, '$18 \\div 25 = 72\\,\\%$'],
          ['Ahora las dos barras miden lo mismo: el 100 %.', { c: 1 }],
          ['El rojo tiene más botellas, pero el azul una parte mayor.', { d: 1, e: 1 }],
        ], 'Cada grupo se divide entre su propio total; luego se comparan los porcentajes.'),
        casillas('En el grupo M, 17 de 50 cantan; en el N, 21 de 25.', [[T('porcentaje de M'), '34 %'], [T('porcentaje de N'), '84 %'], [T('parte mayor'), 'N']], ['34 %', '84 %', 'N', 'M', '17 %', '21 %'],
          'No compares 17 con 21 todavía: primero divide cada uno entre su total.', 'M: $17 \\div 50 = 34\\,\\%$. N: $21 \\div 25 = 84\\,\\%$.')],
      ['Paso a paso: puntos porcentuales',
        mira('La resta de dos porcentajes se mide en **puntos porcentuales**.', puntosP, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Un grupo llega a 35 % y el otro a 72 %.', {}],
          ['Marco dónde termina cada porcentaje.', { a: 1 }],
          ['La distancia entre las marcas sale restando.', { b: 1 }, '$72 - 35 = 37$'],
          ['Se dice que hay 37 puntos porcentuales de diferencia.', { c: 1 }],
          ['«37 % más» sería otra cuenta: por eso se dice «puntos».', { d: 1 }],
        ], 'Puntos porcentuales: un porcentaje menos el otro. Primero calcula cada uno con su total.'),
        casillas('En P aprueban 9 de 10; en Q, 31 de 50.', [[T('porcentaje de P'), '90 %'], [T('porcentaje de Q'), '62 %'], [T('puntos de diferencia'), '28']], ['90 %', '62 %', '28', '22', '31 %', '9 %'],
          'Saca los dos porcentajes y solo entonces réstalos.', '$90 - 62 = 28$ puntos porcentuales.')]],
      'El eje debe ser justo': [['Paso a paso: completar el eje',
        mira('Si faltan números en un eje, se halla **cuánto vale cada salto** entre dos rayas.', ejeNuevo, { a: 0, s: 0, h: 0, f: 0 }, 200, [
          ['El eje muestra 0, un hueco, 80, otro hueco y 160.', {}],
          ['Del 0 al 80 hay dos saltos, no uno.', { a: 1 }],
          ['80 repartido en dos saltos da 40 en cada uno.', { s: 1 }, '$80 \\div 2 = 40$'],
          ['Los huecos se llenan sumando 40 a la raya de abajo.', { h: 1 }, '$0 + 40, \\; 80 + 40$'],
          ['Reviso: de una raya a otra siempre hay 40.', { f: 1 }],
        ], 'Salto = diferencia entre dos números escritos ÷ cantidad de saltos que los separan.'),
        casillas('Un eje dice 0, ?, ?, 36 y ?, con rayas igual de separadas.', [[T('segunda raya'), '12'], [T('tercera raya'), '24'], [T('quinta raya'), '48']], ['12', '24', '48', '18', '9', '46'],
          'Cuenta los saltos que hay desde el 0 hasta el 36.', 'Son tres saltos de 12: 0, 12, 24, 36 y 48.')]],
      'Barras apiladas': [['Paso a paso: apilar dos grupos',
        mira('Para apilar, convierte cada parte en **porcentaje** y pon los pedazos **uno tras otro**.', apilar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 204, [
          ['El curso 1 tiene 20 estudiantes. Leen 4: el 20 %.', { a: 1 }, '$4 \\div 20 = 20\\,\\%$'],
          ['Juegan 10: ocupan la mitad de la barra.', { b: 1 }, '$10 \\div 20 = 50\\,\\%$'],
          ['Dibujan 6: llenan el 30 % que queda.', { c: 1 }, '$6 \\div 20 = 30\\,\\%$'],
          ['Los cortes van en las sumas: 20 y 70.', { d: 1 }, '$20 + 50 = 70$'],
          ['Con otra barra debajo, los grupos se comparan de un vistazo.', { e: 1 }],
        ], 'Cada barra usa el total de su grupo; el segundo corte suma los dos primeros porcentajes.'),
        xpHaz('dibujo', 'De 10 personas, 6 prefieren playa, 3 campo y 1 ciudad. Pon los dos cortes.', { dib: (v, K) => K.t(170, 26, 'playa · campo · ciudad', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 30, b: 70 }, metas: { a: 60, b: 90 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Cada persona es una décima parte. El segundo corte junta playa y campo.' },
          'Playa es 60 % y con campo llega a 90 %.')],
      ['Paso a paso: la torta de tres partes',
        mira('En la circular, cada gasto toma de los **360°** la misma parte que toma del total.', pastel, { q: 0, k: 0, t: 0 }, 208, [
          ['El total es 40 mil y la vuelta completa mide 360°.', {}],
          ['Aseo es la cuarta parte: le tocan 90 grados.', { q: 1, k: 1 }],
          ['Mercado es la mitad: media vuelta.', { q: 2, k: 2 }],
          ['Bus es otra cuarta parte: 90 grados más.', { q: 3, k: 3 }],
          ['Los tres ángulos completan la vuelta.', { q: 0, t: 1 }, '$90 + 180 + 90 = 360$'],
        ], 'Parte ÷ total, y esa fracción de 360° es el ángulo del sector.'),
        casillas('El total es 40. Halla el ángulo de cada parte.', [[T('una parte de 5'), '45°'], [T('una parte de 25'), '225°'], [T('una parte de 8'), '72°']], ['45°', '225°', '72°', '25°', '200°', '8°'],
          'Divide la parte entre 40 y toma esa fracción de 360.', '$5/40$ de 360 son 45°; $25/40$, 225°; y $8/40$, 72°.')],
      ['Paso a paso: la misma tabla en otra figura',
        mira('Una tabla se puede dibujar de **varias maneras**. Para reconocerlas, calcula sus partes.', mismas, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 206, [
          ['La tabla tiene tres cantidades: 5, 15 y 30.', {}],
          ['En barras se escriben las cantidades tal cual.', { a: 1 }],
          ['El total es 50: saco el porcentaje de cada una.', { b: 1 }, '$5 \\div 50 = 10\\,\\%$'],
          ['La apilada y la circular usan esos porcentajes.', { c: 1, d: 1 }],
          ['Las tres figuras cuentan exactamente lo mismo.', { e: 1 }],
        ], 'Dos figuras muestran los mismos datos si mantienen las mismas partes en las mismas categorías.'),
        casillas('Una tabla dice X 6, Y 3 y Z 11. ¿Qué porcentaje es cada una?', [[T('X'), '30 %'], [T('Y'), '15 %'], [T('Z'), '55 %']], ['30 %', '15 %', '55 %', '6 %', '11 %', '60 %'],
          'Suma las tres cantidades para hallar el total.', 'El total es 20: 30 %, 15 % y 55 %.')]],
      'Más difícil: qué sostiene la figura': [['Paso a paso: partes o personas',
        mira('Revisa cada frase: si habla de **partes**, usa el porcentaje; si habla de **personas**, usa el total.', frases, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Dos talleres dicen qué parte llega en bicicleta.', {}],
          ['En A es el 25 % de 40 personas: son 10.', { a: 1 }, '$0.25 \\cdot 40 = 10$'],
          ['En B es el 15 % de 120: son 18.', { b: 1 }, '$0.15 \\cdot 120 = 18$'],
          ['«La parte es mayor en A» es cierto: 25 supera a 15.', { c: 1 }],
          ['«Hay más ciclistas en A» es falso: 10 es menos que 18.', { d: 1 }],
        ], 'Una figura en porcentajes sostiene frases sobre partes; con los totales, también sobre personas.'),
        casillas('En C, 50 % de 20 personas votan sí; en D, 30 % de 100. Responde.', [[T('sí en C'), '10'], [T('sí en D'), '30'], [T('juntos, sí de 120'), '40']], ['10', '30', '40', '80', '50', '15'],
          'Convierte cada porcentaje en personas y solo después suma.', 'Son 10 y 30: en total 40 de 120, que no es el promedio de 50 % y 30 %.')],
      ['Paso a paso: comparar y escribirlo',
        mira('Una comparación completa tiene **dos porcentajes**, quién gana y por cuántos **puntos**.', feria, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['Dos jornadas cuentan cuántos puestos venden flores.', { a: 1 }],
          ['Primero el porcentaje de la jornada C.', { b: 1 }, '$14 \\div 40 = 35\\,\\%$'],
          ['Luego el de la jornada D.', { c: 1 }, '$15 \\div 25 = 60\\,\\%$'],
          ['Se compara: la parte mayor es la de D.', { d: 1 }],
          ['Y la distancia se da en puntos porcentuales.', { e: 1 }, '$60 - 35 = 25$'],
        ], 'Dos divisiones, una comparación y una resta de porcentajes.'),
        casillas('En E, 12 de 48 usan casco; en F, 18 de 40.', [[T('porcentaje de E'), '25 %'], [T('porcentaje de F'), '45 %'], [T('puntos que las separan'), '20']], ['25 %', '45 %', '20', '6', '12 %', '18 %'],
          'Cada porcentaje con su total; la diferencia es una resta.', '25 % y 45 %: los separan 20 puntos.')],
      ['Errores comunes al graficar',
        mira('Cuatro **errores comunes** que cambian lo que una gráfica parece decir.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: 'comparar 20 y 30', b1: 'comparar partes', m2: 'barras desde 50', b2: 'barras desde 0', m3: '0, 10, 20, 50', b3: '0, 10, 20, 30', m4: 'torta que da 120 %', b4: 'torta: 100 %' }, 200, [
          ['Con grupos distintos, las cantidades solas no deciden la parte.', { f1: 1 }],
          ['Cortar el eje de las barras exagera las diferencias.', { f2: 1 }],
          ['Rayas iguales con saltos distintos deforman las alturas.', { f3: 1 }],
          ['Los sectores de un círculo deben sumar el 100 %.', { f4: 1 }],
          ['Antes de creerle a una gráfica, lee el eje y los totales.', { f1: 0.4, f2: 0.4 }],
        ], 'Revisa totales, el cero del eje, los saltos y que las partes sumen 100 %.'),
        casillas('Revisa y completa.', [[T('45 + 35 + ? = 100'), '20 %'], [T('eje 0, ?, 18, 27'), '9'], [T('eje 0, 35, ?, 105'), '70']], ['20 %', '9', '70', '10', '30 %', '40'],
          'Las partes suman cien y el eje avanza de a lo mismo.', 'Falta el 20 %, y en los ejes van el 9 y el 70.')]],
    },
    practica: {
      'Paso a paso: escoger la gráfica': ['fr-elige'], 'Paso a paso: de cantidades a porcentajes': ['fr-porcientos'], 'Paso a paso: completar el eje': ['fr-eje'],
      'Paso a paso: apilar dos grupos': ['fr-apilada'], 'Paso a paso: partes o personas': ['fr-sostiene'], 'Paso a paso: comparar y escribirlo': ['completa-solucion'], 'Errores comunes al graficar': ['caza-error'],
    },
  });
}
;
//#archivo js/explora-sim-icf-ma.js
// Preicfes · Matemáticas: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega)
// en dos mundos donde la práctica era tocar un enunciado: finanzas y datos. Va después de explora-sim-icf-sc-2.js.

// --------------------------------------------------------------------------------------------- Finanzas: los dos intereses
xpSuma('icf-ma-finanzas-1', {
  'Compuesto: multiplica': [
    simHaz('interes', 'Pones 100 mil al 10 % anual. Avanza los **años** hasta el primero en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 8, sol: { t: 8 },
        predice: { q: 'Al 10 %, el interés simple duplica la plata en 10 años. El compuesto lo hace…', ops: ['antes', 'también en 10 años', 'después'], bien: 0,
          porque: 'Cada año gana interés sobre lo ya ganado: crece cada vez más rápido.' } },
      'El simple suma lo mismo cada año; el compuesto multiplica, y por eso se despega con el tiempo.'),
  ],
  'Más difícil: ¿cuándo se duplica?': [
    simHaz('interes', 'Sube la **tasa** al 20 % y busca el primer **año** en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, hasta: (c, v) => v.r === 20 && v.t === 4, sol: { r: 20, t: 4 } },
      'Con el doble de tasa, el compuesto se duplica en cerca de la mitad del tiempo.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Datos: media y mediana
xpSuma('icf-ma-datos-2', {
  'El dato que jala y el que pesa': [
    simHaz('media', 'Cuatro datos están quietos. Sube el **quinto dato** hasta que la media llegue a **8**.',
      { v: { x: 8 }, hasta: c => simCasi(c.media, 8), sol: { x: 18 },
        predice: { q: 'Si un solo dato se dispara, ¿cuál se mueve más?', ops: ['la mediana', 'la media', 'las dos igual'], bien: 1,
          porque: 'La media reparte el dato lejano entre todos; la mediana solo mira al del centro.' } },
      'Un dato extremo jala la media; por eso, con datos muy desiguales, la mediana describe mejor al grupo.'),
  ],
});
;
//#archivo js/explora-ma-cuentas.js
// Preicfes · Matemáticas · mundo icf-ma-cuentas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el puesto de huevos de doña Rosa (valor posicional), el taller de Mateo, que arregla una sumadora
// vieja (operar por partes), y la relojería de don Elías (múltiplos, divisores y primos). Cada una empieza con un problema del
// personaje, tiene su sorpresa a mitad de camino y vuelve al principio antes del cierre.
(() => {
  const R = Math.round, n = x => R(x);
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const huevo = (K, x, y) => `<ellipse class="xf ff" cx="${K.n(x)}" cy="${K.n(y)}" rx="4.5" ry="6"/>`;
  // Cajas de cien, cubetas de diez y huevos sueltos: la pila de doña Rosa, cada cosa en su columna.
  const huevos = (K, cuantos, x, y) => {
    const c = Math.floor(cuantos / 100), d = Math.floor(cuantos / 10) % 10, u = cuantos % 10;
    let s = K.t(x + 40, y - 8, 'cajas · 100', 's tm') + K.t(x + 140, y - 8, 'cubetas · 10', 's tm') + K.t(x + 240, y - 8, 'huevos · 1', 's tm');
    for (let i = 0; i < c; i++) s += K.r(x + 10 + (i % 3) * 22, y + Math.floor(i / 3) * 22, 18, 18, 'fa', 3);
    for (let i = 0; i < d; i++) s += K.r(x + 106 + (i % 5) * 14, y + Math.floor(i / 5) * 34, 10, 30, 'fg', 2);
    for (let i = 0; i < u; i++) s += huevo(K, x + 214 + (i % 5) * 12, y + 8 + Math.floor(i / 5) * 16);
    return s;
  };
  // Perillas de cifras (millares, centenas, decenas, unidades) que suben y bajan; cada una lleva una sola cifra.
  const XS4 = [70, 135, 200, 265], Y0 = 160, PH = 11, NOMBRE = { m: 'UM', c: 'C', d: 'D', u: 'U' };
  const perillas = (K, v, ks) => ks.map((k, i) => {
    const x = XS4[i + 4 - ks.length];
    return K.l(x, Y0, x, Y0 - 9 * PH, 'lm') + K.r(x - 20, 14, 40, 34, 'fz', 6) + K.t(x, 38, n(v[k]), 'B') + K.t(x, Y0 + 26, NOMBRE[k], 's tm');
  }).join('');
  const manijasCifra = ks => ks.map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: 'v', r: 11, en: v => [XS4[i + 4 - ks.length], Y0 - v[k] * PH], de: (x, y) => (Y0 - y) / PH }));
  const valor = (v, ks) => ks.reduce((a, k) => a * 10 + n(v[k]), 0);
  const rielX = (mn, mx) => ({ en: x => 40 + (x - mn) / (mx - mn) * 260, de: px => mn + (px - 40) / 260 * (mx - mn) });
  const asaH = (k, mn, mx, y, et) => { const r = rielX(mn, mx); return { k, min: mn, max: mx, paso: 1, et, r: 11, cara: 'h', en: v => [r.en(v[k]), y], de: x => r.de(x) }; };

  // ================================================================ icf-ma-cuentas-1 · el puesto de huevos de doña Rosa
  xpCambia('icf-ma-cuentas-1', {
    'Cambia de tamaño con grupos de diez.': xpHaz('dibujo', 'Doña Rosa empaca **10 huevos** por cubeta y **10 cubetas** por caja. Lleva el contador hasta los huevos de **1 caja y 3 cubetas**.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos`, 'b ta'), v: { h: 0 }, metas: { h: 130 }, alto: 200,
      manijas: [{ ...asaH('h', 0, 200, 178, 'huevos'), paso: 10 }],
      dice: v => (v.h === 130 ? 'Una caja y tres cubetas: 130 huevos.' : 'Cada cubeta son diez huevos; una caja, cien.') }, 'Diez de un tamaño hacen uno del siguiente: 1 caja y 3 cubetas son 130 huevos.'),
    'doscientos sesenta y nueve': null,
    '¿Qué número forman estos bloques?': xpHaz('dibujo', 'En el ábaco de doña Rosa hay que mostrar **6 centenas y 15 unidades**. Ninguna varilla puede tener más de 9 cuentas: sube las cuentas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 6, d: 1, u: 5 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 615 ? 'Diez de las quince unidades hacen una decena: 615.' : 'Quince unidades no caben en una varilla: diez hacen una decena.') }, '6 centenas y 15 unidades son 6 centenas, 1 decena y 5 unidades: 615.'),
    'Escribe el número que forman.': xpHaz('dibujo', 'Doña Rosa anota **4 centenas y 7 unidades** de huevos, sin decenas. Ponlo en las perillas: la columna vacía también se escribe.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 4, d: 0, u: 7 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 407 ? 'El 0 guarda el puesto de las decenas: 407.' : 'Cada cantidad va en su columna.') }, 'Sin decenas se escribe un 0 en su lugar: 4 centenas y 7 unidades son 407.'),
    'Redondea cada número a la **decena**.': xpHaz('dibujo', 'Un paquete pesa **63 gramos** y la etiqueta lleva la **decena** más cercana. Mueve la etiqueta a esa decena.', {
      dib: (v, K) => { const X = q => 40 + (q - 40) / 50 * 260; let s = K.l(40, 100, 300, 100, 'lm'); for (let q = 40; q <= 90; q += 10) s += K.l(X(q), 94, X(q), 106, 'lm') + K.t(X(q), 124, q, 's tm'); for (let q = 41; q < 90; q++) if (q % 10) s += K.l(X(q), 97, X(q), 103, 'lm'); return s + K.c(X(63), 100, 5, 'fA') + K.t(X(63), 84, '63', 's ta'); },
      v: { r: 90 }, metas: { r: 60 }, alto: 190,
      manijas: [{ k: 'r', min: 40, max: 90, paso: 10, et: 'etiqueta', r: 11, cara: 'h', en: v => [40 + (v.r - 40) / 50 * 260, 156], de: x => 40 + (x - 40) / 260 * 50 }],
      dice: v => (v.r === 60 ? '63 está a 3 de 60 y a 7 de 70.' : 'Mira cuál decena queda más cerca del punto.') }, 'Redondear a la decena es escoger la decena más cercana: 63 queda en 60.'),
    'Cambia de a diez y escribe el número.': xpHaz('dibujo', 'Llegaron **3 cubetas** y **27 huevos** sueltos. Canjea diez sueltos por una cubeta hasta que los sueltos no pasen de 9.', {
      dib: (v, K) => {
        const k = n(v.k), d = 3 + k, u = 27 - 10 * k;
        let s = K.t(80, 24, 'cubetas', 's tm') + K.t(240, 24, 'sueltos', 's tm');
        for (let i = 0; i < d; i++) s += K.r(30 + i * 14, 40, 10, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += huevo(K, 190 + (i % 9) * 12, 46 + Math.floor(i / 9) * 16);
        return s + K.t(170, 130, `${d} cubetas y ${u} sueltos`, u > 9 ? 's tf' : 's ta');
      }, v: { k: 0 }, metas: { k: 2 }, alto: 200,
      manijas: [asaH('k', 0, 2, 172, 'canjes')],
      dice: v => (v.k === 2 ? 'Cinco cubetas y siete sueltos: 57.' : 'Todavía hay diez o más sueltos.') }, 'Canjear no cambia la cantidad: 3 cubetas y 27 sueltos son 5 cubetas y 7 sueltos, 57.'),
    'Hay 2 cajas de mil, 15 bolsas de cien y 9 sueltas.': xpHaz('dibujo', 'En la bodega hay **2 cajas de mil**, **15 bolsas de cien** y **9 sueltas**. Pon el total con las cuatro perillas: cada una lleva una sola cifra.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 3, c: 5, d: 0, u: 9 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 3509 ? 'Diez bolsas de cien hacen otro mil: 3 509.' : 'Quince bolsas de cien son mil quinientos.') }, '2 000 + 1 500 + 9 = 3 509: diez bolsas de cien forman otro millar.'),
    'En una colecta hay 4 billetes de mil': xpHaz('dibujo', 'En una colecta hay **4 billetes de mil**, **3 monedas de cien** y **6 de un peso**. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 4, c: 3, d: 0, u: 6 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 4306 ? 'Sin decenas: el cero guarda el puesto.' : 'Cada clase de billete o moneda va en su columna.') }, 'Cuatro millares, tres centenas, ninguna decena y seis unidades: 4 306.'),
    '$': xpHaz('dibujo', 'Doña Rosa ya escribe bien sus cuentas. Mañana vende **2 cubetas y 7 huevos** a cada uno de **3 clientes**: para eso se opera por partes, lo que viene.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos para 3 clientes`, 'b ta'), v: { h: 0 }, metas: { h: 81 }, alto: 200, prepara: 'icf-ma-cuentas-2',
      manijas: [asaH('h', 0, 120, 178, 'huevos')],
      dice: v => (v.h === 81 ? '6 cubetas y 21 huevos: 81, sumando por partes.' : 'Junta las cubetas por un lado y los huevos por otro.') }, '3 veces 27: 6 cubetas y 21 huevos, que son 8 cubetas y 1 huevo, 81.'),
  });

  // ================================================================ icf-ma-cuentas-2 · el taller de Mateo y la sumadora vieja
  const colX = [110, 170, 230], cif = (x, k) => Math.floor(x / 10 ** k) % 10;
  xpCambia('icf-ma-cuentas-2', {
    'Suma y resta juntando o quitando.': xpHaz('dibujo', 'Mateo tenía **8 tornillos** en el banco y le traen **5** más. Lleva el contador hasta los que tiene ahora.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 8; i++) s += K.c(40 + i * 18, 50, 7, 'fA'); for (let i = 0; i < 5; i++) s += K.c(40 + (8 + i) * 18, 50, 7, 'fg'); return s + K.t(170, 100, `${n(v.t)} tornillos`, 'b ta'); },
      v: { t: 0 }, metas: { t: 13 }, alto: 190,
      manijas: [asaH('t', 0, 20, 150, 'tornillos')],
      dice: v => (v.t === 13 ? 'Juntar es sumar: 8 + 5 = 13.' : 'Cuenta los de los dos colores.') }, 'Sumar es juntar: $8 + 5 = 13$.'),
    'Alinea en tu cabeza y suma.': xpHaz('dibujo', 'La sumadora escribe $205 + 43$ si cada cifra va debajo de su lugar. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `205 + 43 = ${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 2, d: 4, u: 8 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 248 ? 'Unidades con unidades y decenas con decenas: 248.' : 'El 43 no tiene centenas: su 4 va en las decenas.') }, 'Alinear es poner unidades bajo unidades: $205 + 43 = 248$.'),
    'En $596 + 238$, empieza por las unidades': xpHaz('dibujo', 'Mateo arregla una sumadora vieja. En $596 + 238$, pon cada palanca en lo que se lleva: la máquina escribe con lo que le llega.', {
      dib: (v, K) => {
        const k1 = n(v.k1), k2 = n(v.k2), u = 6 + 8, d = 9 + 3 + k1, c = 5 + 2 + k2;
        let s = '';
        [[596, 40], [238, 76]].forEach(([q, y]) => colX.forEach((x, j) => { s += K.t(x, y, cif(q, 2 - j), 'B'); }));
        s += K.t(70, 76, '+', 'B') + K.l(80, 88, 260, 88, 'la gr');
        s += K.t(colX[0], 120, c, 'b ta') + K.t(colX[1], 120, d % 10, 'b ta') + K.t(colX[2], 120, u % 10, 'b ta');
        return s + [200, 140].map(x => K.l(x, 186, x, 156, 'lm') + K.t(x, 204, 'lleva', 's tm')).join('');
      }, v: { k1: 0, k2: 0 }, metas: { k1: 1, k2: 1 }, alto: 212,
      manijas: [['k1', 200], ['k2', 140]].map(([k, x]) => ({ k, min: 0, max: 1, paso: 1, cara: 'v', r: 11, en: v => [x, 186 - v[k] * 30], de: (px, y) => (186 - y) / 30 })),
      dice: v => (v.k1 === 1 && v.k2 === 1 ? '6 + 8 = 14 lleva 1; 9 + 3 + 1 = 13 lleva 1: 834.' : 'Mira cada columna: ¿pasa de 9?') }, 'Se lleva 1 cuando una columna pasa de 9: $596 + 238 = 834$.'),
    'Resta y comprueba en tu cabeza sumando.': xpHaz('dibujo', 'Para $52 - 17$, busca el número que, sumándole 17, vuelve a dar 52. Así se comprueba una resta.', {
      dib: (v, K) => { const r = n(v.r), x = r + 17; return K.r(40, 50, r * 4, 26, 'fg', 3) + K.r(40 + r * 4, 50, 17 * 4, 26, 'fa', 3) + K.l(40 + 52 * 4, 40, 40 + 52 * 4, 86, 'la d') + K.t(40 + 52 * 4, 32, '52', 's tm') + K.t(170, 116, `${r} + 17 = ${x}`, x === 52 ? 'b to' : 'b ta'); },
      v: { r: 20 }, metas: { r: 35 }, alto: 190,
      manijas: [asaH('r', 20, 45, 156, 'resultado')],
      dice: v => (v.r === 35 ? '35 + 17 = 52: la resta está bien.' : 'Ajusta hasta que la barra llegue justo a 52.') }, 'Restar y sumar se deshacen: $52 - 17 = 35$ porque $35 + 17 = 52$.'),
    'En $95 - 49$, después de prestar': xpHaz('dibujo', 'En $95 - 49$ hay que quitar 9 cubitos y solo hay 5. Rompe barras de diez en cubitos, **las justas**, para poder quitar.', {
      dib: (v, K) => {
        const r = n(v.r), b = 9 - r, u = 5 + 10 * r;
        let s = K.t(70, 24, 'barras', 's tm') + K.t(240, 24, 'cubitos', 's tm');
        for (let i = 0; i < b; i++) s += K.r(20 + i * 12, 36, 8, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += K.r(180 + (i % 10) * 12, 40 + Math.floor(i / 10) * 12, 9, 9, 'ff', 2);
        return s + K.t(170, 128, `${b} barras y ${u} cubitos`, u >= 9 && u - 9 <= 9 ? 's ta' : 's tf');
      }, v: { r: 0 }, metas: { r: 1 }, alto: 200,
      manijas: [asaH('r', 0, 2, 172, 'barras rotas')],
      dice: v => (v.r === 1 ? 'Con una barra rota: 8 − 4 = 4 y 15 − 9 = 6. Da 46.' : v.r > 1 ? 'Rompiste de más: quedan más de 9 cubitos.' : 'Así no alcanzan los cubitos.') }, 'Prestar es romper una barra: 9 barras y 5 cubitos son 8 barras y 15 cubitos.'),
    'Cuenta grupos iguales.': xpHaz('dibujo', 'En la lección anterior armaste grupos de diez. Multiplicar también es contar grupos iguales: arma filas de **6** tornillos hasta tener **24**.', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 6; j++) s += K.c(90 + j * 26, 30 + i * 24, 8, 'fA'); return s + K.t(170, 190, `${f} filas de 6 = ${6 * f}`, 'b ta'); },
      v: { f: 1 }, metas: { f: 4 }, alto: 210, conecta: 'icf-ma-cuentas-1',
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [270, 30 + (v.f - 1) * 24], de: (x, y) => 1 + (y - 30) / 24 }],
      dice: v => (v.f === 4 ? '4 filas de 6 son 24.' : 'Cuenta de 6 en 6.') }, 'Contar filas iguales es multiplicar: $4 \\cdot 6 = 24$.'),
    'Usa los atajos.': null,
    'Por 10, por 100 y por decenas.': null,
    'Calcula $6 \\cdot 73$ por partes.': xpHaz('dibujo', 'Ahora $6 \\cdot 73$: mueve la tijera y parte el rectángulo de 6 filas en dos pedazos que salgan de tablas fáciles.', {
      dib: (v, K) => {
        const c = n(v.c), w = 3.5, fa = q => q <= 9 || q % 10 === 0;
        return K.r(30, 40, c * w, 50, 'fg', 2) + K.r(30 + c * w + 6, 40, (73 - c) * w, 50, 'fg', 2)
          + K.t(30 + c * w / 2, 110, `6 · ${c}`, fa(c) ? 's to' : 's tf') + K.t(36 + c * w + (73 - c) * w / 2, 128, `6 · ${73 - c}`, fa(73 - c) ? 's to' : 's tf');
      }, v: { c: 36 }, cumple: v => [3, 70].includes(n(v.c)), sol: { c: 70 }, alto: 190,
      manijas: [{ k: 'c', min: 1, max: 72, paso: 1, cara: 'h', r: 11, en: v => [33 + v.c * 3.5, 24], de: x => (x - 33) / 3.5 }],
      dice: v => ([3, 70].includes(v.c) ? '6 · 70 = 420 y 6 · 3 = 18: 438.' : 'Corta en decenas justas.') }, '$6 \\cdot 73 = 6 \\cdot 70 + 6 \\cdot 3 = 438$.'),
    'Reparte 26 colores entre 3 niños': xpHaz('dibujo', 'Reparte **26 colores** entre **3 niños**, igual para todos y lo más que se pueda. Mueve lo que recibe cada uno.', {
      dib: (v, K) => {
        const c = n(v.c), quedan = 26 - 3 * c;
        let s = '';
        [70, 170, 270].forEach(x => { s += K.c(x, 30, 12, 'fc'); for (let i = 0; i < c; i++) s += K.r(x - 18 + (i % 4) * 10, 52 + Math.floor(i / 4) * 18, 6, 14, 'fA', 1); });
        return s + K.t(170, 146, quedan < 0 ? 'no alcanza' : `sobran ${quedan}`, quedan < 0 ? 's tf' : 's ta');
      }, v: { c: 0 }, metas: { c: 8 }, alto: 200,
      manijas: [asaH('c', 0, 10, 176, 'a cada uno')],
      dice: v => (v.c === 8 ? '8 a cada uno y sobran 2: el residuo.' : 3 * v.c > 26 ? 'No alcanzan los colores.' : 'Todavía alcanza para otra vuelta.') }, '$26 = 3 \\cdot 8 + 2$: a cada niño 8 y sobran 2.'),
    'Pega 59 fotos de a 8 por hoja.': xpHaz('dibujo', 'Mateo pega **59 fotos** en un álbum, **8 por hoja**. Pon las hojas que quedan **llenas**.', {
      dib: (v, K) => { const h = n(v.h), llenas = Math.min(h, 7); let s = ''; for (let i = 0; i < h; i++) { const en = Math.max(0, Math.min(8, 59 - 8 * i)); s += K.r(20 + i * 36, 40, 30, 44, en === 8 ? 'fg' : 'mal', 4) + K.t(35 + i * 36, 68, en, 's'); } return s + K.t(170, 120, h > 7 ? 'una hoja no se llena' : `${llenas} hojas llenas · quedan ${59 - 8 * llenas} fotos`, h > 7 ? 's tf' : 's ta'); },
      v: { h: 1 }, metas: { h: 7 }, alto: 190,
      manijas: [asaH('h', 1, 8, 160, 'hojas')],
      dice: v => (v.h === 7 ? '8 · 7 = 56 y quedan 3: 7 hojas llenas.' : v.h > 7 ? 'Esa hoja ya no se llena.' : 'Aún alcanza para otra hoja llena.') }, 'Empacar es recorrer la tabla sin pasarse: $8 \\cdot 7 = 56 \\le 59$.'),
    'Pon el factor que falta en cada multiplicación.': xpHaz('dibujo', 'Un piso tiene **7 filas** y **56 baldosas** en total. Corre el borde hasta las columnas que tiene: es el factor que falta.', {
      dib: (v, K) => { const c = n(v.c); let s = ''; for (let i = 0; i < 7; i++) for (let j = 0; j < c; j++) s += K.r(40 + j * 22, 20 + i * 18, 18, 14, 'fg', 2); return s + K.t(170, 180, `7 · ${c} = ${7 * c}`, 7 * c === 56 ? 'b to' : 'b ta'); },
      v: { c: 1 }, metas: { c: 8 }, alto: 196,
      manijas: [{ k: 'c', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [40 + v.c * 22 + 8, 150], de: x => (x - 48) / 22 }],
      dice: v => (v.c === 8 ? '7 · 8 = 56: faltaba el 8.' : 'Cuenta las baldosas que dan las filas completas.') }, 'Buscar el factor que falta es dividir: $56 \\div 7 = 8$.'),
    'Un puesto recibe 4 cubetas de 36 huevos': xpHaz('dibujo', 'Un puesto recibe **4 cubetas de 36 huevos** y **19** llegan rotos. Lleva el contador hasta los huevos **buenos**.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 4; i++) s += K.r(30 + i * 72, 30, 60, 50, 'fc', 6) + K.t(60 + i * 72, 60, '36', 's'); return s + K.t(170, 116, `buenos: ${n(v.b)}`, 'b ta'); },
      v: { b: 100 }, metas: { b: 125 }, alto: 200,
      manijas: [asaH('b', 100, 150, 166, 'buenos')],
      dice: v => (v.b === 125 ? '4 · 36 = 144 y 144 − 19 = 125.' : 'Primero cuenta todos; después quita los rotos.') }, 'Una cuenta a la vez: $4 \\cdot 36 = 144$ y $144 - 19 = 125$.'),
    '$': xpHaz('dibujo', 'La sumadora de Mateo ya suma, resta y reparte. Lo que viene: cuándo un reparto no deja sobrante. Mete 24 tornillos en bolsas de más de 5, sin que sobre.', {
      dib: (v, K) => { const k = n(v.k), q = Math.floor(24 / k), r = 24 % k; let s = ''; for (let i = 0; i < q; i++) s += K.r(20 + (i % 12) * 25, 30 + Math.floor(i / 12) * 40, 20, 30, 'fg', 4) + K.t(30 + (i % 12) * 25, 50 + Math.floor(i / 12) * 40, k, 's'); return s + K.t(170, 140, r ? `sobran ${r}` : 'no sobra nada', r ? 's tf' : 's to'); },
      v: { k: 5 }, cumple: v => 24 % v.k === 0 && v.k > 5, sol: { k: 6 }, alto: 200, prepara: 'icf-ma-cuentas-3',
      manijas: [asaH('k', 1, 8, 178, 'por bolsa')],
      dice: v => (24 % v.k === 0 ? (v.k > 5 ? 'Exacto: es un divisor de 24.' : 'Exacto, pero busca bolsas de más de 5.') : `Sobran ${24 % v.k}.`) }, 'Los tamaños que reparten sin sobrante son los divisores: la próxima lección.'),
  });

  // ================================================================ icf-ma-cuentas-3 · la relojería de don Elías
  const r60 = rielX(1, 60);
  const coinciden = (K, a, b, hasta, X, t) => {
    let s = '';
    [[a, 50, 'fG'], [b, 90, 'fF']].forEach(([c, y, cls]) => { s += K.l(X(0), y, X(hasta), y, 'ls') + K.t(X(0) - 8, y + 4, c, 's tm', 'end'); for (let q = c; q <= hasta; q += c) s += K.c(X(q), y, 5, cls); });
    return s + K.l(X(t), 30, X(t), 110, 'la d') + K.t(X(t), 128, n(t), 's ta');
  };
  xpCambia('icf-ma-cuentas-3', {
    '¿Cuánto sobra en cada reparto?': xpHaz('dibujo', 'En la lección anterior repartiste y a veces sobraba. Don Elías guarda **18 tornillos** en filas iguales de **más de 5**, sin que sobre ninguno.', {
      dib: (v, K) => { const w = n(v.w), r = 18 % w; let s = ''; for (let i = 0; i < 18; i++) s += K.c(40 + (i % w) * 24, 40 + Math.floor(i / w) * 24, 8, r && i >= 18 - r ? 'mal' : 'fA'); return s + K.t(170, 208, r ? `sobran ${r}` : `${18 / w} filas de ${w}`, r ? 's tf' : 's ta'); },
      v: { w: 4 }, cumple: v => 18 % v.w === 0 && v.w > 5, sol: { w: 6 }, alto: 206, conecta: 'icf-ma-cuentas-2',
      manijas: [{ k: 'w', min: 2, max: 9, paso: 1, cara: 'h', r: 11, en: v => [40 + (v.w - 1) * 24, 16], de: x => 1 + (x - 40) / 24 }],
      dice: v => (18 % v.w ? 'Queda una fila incompleta.' : v.w > 5 ? 'No sobra ninguno.' : 'Exacto, pero las filas deben ser de más de 5.') }, 'Un ancho que no deja sobrante es un divisor: 6 divide a 18.'),
    'Halla cada múltiplo con la tabla.': xpHaz('dibujo', 'El segundero de don Elías salta de **7 en 7**. ¿Cuántos saltos necesita para caer en el **56**?', {
      dib: (v, K) => {
        const k = n(v.k), X = q => 20 + q * 4.2;
        let s = K.l(20, 120, 320, 120, 'lm');
        for (let q = 0; q <= 70; q += 7) s += K.l(X(q), 116, X(q), 124, 'lm') + K.t(X(q), 140, q, 's tm');
        for (let i = 0; i < k; i++) s += `<path class="xl la" d="M${K.n(X(7 * i))} 116 Q${K.n(X(7 * i + 3.5))} 80 ${K.n(X(7 * i + 7))} 116" fill="none"/>`;
        return s + K.t(170, 40, `${k} saltos: ${7 * k}`, 'b ta');
      }, v: { k: 1 }, metas: { k: 8 }, alto: 200,
      manijas: [{ k: 'k', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [20 + v.k * 29.4, 172], de: x => (x - 20) / 29.4 }],
      dice: v => (v.k === 8 ? '7 · 8 = 56: el 56 es múltiplo de 7.' : 'Cada salto suma 7.') }, 'Los múltiplos de 7 son los lugares donde cae saltando de 7 en 7.'),
    'Uno salta de 6 en 6 y otro de 9 en 9.': xpHaz('dibujo', 'Dos péndulos marcan cada **6** y cada **9** segundos y empiezan juntos. Lleva el cursor al primer segundo en que vuelven a marcar juntos.', {
      dib: (v, K) => coinciden(K, 6, 9, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 18 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 18 ? '18 está en las dos tablas: la primera coincidencia.' : v.t % 6 === 0 && v.t % 9 === 0 ? 'Coinciden, pero antes ya lo habían hecho.' : 'Busca un punto de los dos colores.') }, 'La primera coincidencia de dos tablas es el mínimo común múltiplo.'),
    'Entre 60 y 70 hay solo dos primos.': xpHaz('dibujo', 'Don Elías busca el **mayor primo** entre 60 y 70. Pasa el puntero: la criba tacha lo que tiene divisores.', {
      dib: (v, K) => { const p = n(v.p); let s = ''; for (let q = 60; q <= 70; q++) { const x = 30 + (q - 60) * 28, pr = [61, 67].includes(q), t = q <= p; s += K.r(x - 12, 50, 24, 24, t && !pr ? 'fn' : 'fc', 4) + K.t(x, 67, q, 's'); if (t && !pr) s += K.l(x - 9, 71, x + 9, 53, 'lf'); } return s; },
      v: { p: 60 }, metas: { p: 67 }, alto: 170,
      manijas: [{ k: 'p', min: 60, max: 70, paso: 1, cara: 'h', r: 11, en: v => [30 + (v.p - 60) * 28, 120], de: x => 60 + (x - 30) / 28 }],
      dice: v => (v.p === 67 ? '67 no se tacha: no tiene divisores entre 2 y 8.' : [61].includes(v.p) ? 'Ese es primo, pero hay uno mayor.' : 'Ese tiene divisores: lo tacha la criba.') }, 'Entre 60 y 70 solo 61 y 67 son primos; el mayor es 67.'),
    'Escribe 50 como producto de tres primos.': xpHaz('dibujo', 'Parte **50** con un **primo mayor que 2** que lo divida exacto. Mueve el divisor.', {
      dib: (v, K) => { const p = n(v.p), ok = 50 % p === 0; return K.t(170, 60, ok ? `50 = ${p} · ${50 / p}` : `${p} no divide a 50`, ok ? 'b ta' : 's tf') + K.t(170, 100, '50 = 2 · 5 · 5 cuando ya no se puede partir más', 's tm'); },
      v: { p: 2 }, metas: { p: 5 }, alto: 170,
      manijas: [asaH('p', 2, 10, 140, 'divisor')],
      dice: v => (v.p === 5 ? '50 = 5 · 10 = 5 · 2 · 5: tres primos.' : 50 % v.p ? 'Sobra algo.' : v.p === 2 ? 'El 2 sirve, pero se pide mayor que 2.' : 'Divide, pero no es primo.') }, 'Partir en primos: $50 = 2 \\cdot 5 \\cdot 5$.'),
    'Haz las dos listas en tu cabeza.': xpHaz('dibujo', 'Las listas de **4** y de **10** se cruzan. Lleva el cursor al primer número que está en las dos.', {
      dib: (v, K) => coinciden(K, 4, 10, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 20 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 20 ? '20 está en la lista del 4 y en la del 10.' : 'Busca un punto de los dos colores.') }, 'El primer número de las dos listas es el mínimo común múltiplo: 20.'),
    'Varillas de 20 y 30 cm': xpHaz('dibujo', 'Don Elías corta varillas de **20** y **30 cm** en trozos iguales, sin sobrante y lo más largos posible. Estira la plantilla.', {
      dib: (v, K) => {
        const L = n(v.L), u = 9;
        let s = '';
        [[20, 40], [30, 90]].forEach(([q, y]) => { s += K.r(20, y, q * u, 18, 'fg', 3); for (let k = L; k < q; k += L) s += K.l(20 + k * u, y - 3, 20 + k * u, y + 21, 'la'); if (q % L) s += K.r(20 + (q - q % L) * u, y, (q % L) * u, 18, 'mal', 2); });
        return s + K.r(20, 140, L * u, 12, 'fa', 3) + K.t(20 + L * u / 2, 176, `${L} cm`, 's ta');
      }, v: { L: 1 }, metas: { L: 10 }, alto: 200,
      manijas: [{ k: 'L', min: 1, max: 20, paso: 1, cara: 'h', r: 11, en: v => [20 + v.L * 9, 146], de: x => (x - 20) / 9 }],
      dice: v => (v.L === 10 ? '10 cabe exacto en 20 y en 30: el más largo.' : 20 % v.L || 30 % v.L ? 'Sobra un pedazo.' : 'Sin sobrante, pero puede ser más largo.') }, 'El trozo más largo que cabe en las dos es el máximo común divisor.'),
    'Con $45 = 5 \\cdot 9$, completa las dos frases.': xpHaz('dibujo', '45 está en la tabla del 9. Acomoda las **45 fichas en filas de 9**: ¿cuántas filas salen?', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 9; j++) s += K.c(40 + j * 24, 20 + i * 22, 8, i * 9 + j < 45 ? 'fA' : 'mal'); return s + K.t(170, 176, f * 9 === 45 ? '45 = 5 · 9: 9 es divisor de 45 y 45 es múltiplo de 9' : `${f} filas de 9 = ${f * 9}`, f * 9 === 45 ? 's to' : 's ta'); },
      v: { f: 1 }, metas: { f: 5 }, alto: 200,
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [280, 20 + (v.f - 1) * 22], de: (x, y) => 1 + (y - 20) / 22 }],
      dice: v => (v.f === 5 ? 'Cinco filas exactas: múltiplo y divisor a la vez.' : 'Cuenta de 9 en 9 hasta 45.') }, 'Si $45 = 5 \\cdot 9$, 45 es múltiplo de 9 y 9 es divisor de 45.'),
    'Un faro parpadea cada 9 s y otro cada 15 s.': xpHaz('dibujo', 'Dos relojes de pared dan campanada cada **9** y cada **15** minutos y sonaron juntos. Lleva el cursor a la próxima vez que suenan juntos.', {
      dib: (v, K) => coinciden(K, 9, 15, 60, r60.en, v.t), v: { t: 1 }, metas: { t: 45 }, alto: 190,
      manijas: [asaH('t', 1, 60, 162)],
      dice: v => (v.t === 45 ? '45 es el primer múltiplo de 9 y de 15.' : 'Busca un punto de los dos colores.') }, 'La sorpresa: mcm(9, 15) = 45 y no 9 · 15, porque comparten el 3.'),
    'Con 24 rosas y 40 claveles': xpHaz('dibujo', 'Con **24 rosas** y **40 claveles** se arman los más ramos iguales posibles, sin que sobre ninguna flor. ¿Cuántos ramos?', {
      dib: (v, K) => { const r = n(v.r), mal = 24 % r || 40 % r; let s = ''; for (let i = 0; i < r; i++) s += K.c(30 + (i % 12) * 25, 40 + Math.floor(i / 12) * 30, 9, 'fc'); return s + K.t(170, 130, mal ? 'sobran flores' : `${24 / r} rosas y ${40 / r} claveles por ramo`, mal ? 's tf' : 's ta'); },
      v: { r: 1 }, metas: { r: 8 }, alto: 200,
      manijas: [asaH('r', 1, 12, 172, 'ramos')],
      dice: v => (v.r === 8 ? '8 divide a 24 y a 40: el máximo común divisor.' : 24 % v.r || 40 % v.r ? 'Así sobran flores.' : 'Sin sobrante, pero caben más ramos.') }, 'MCD(24, 40) = 8: 8 ramos de 3 rosas y 5 claveles.'),
    '$': xpHaz('dibujo', 'Lo que viene son las fracciones: con un divisor común, $\\tfrac{18}{24}$ se simplifica. Don Elías busca el mayor que divide a los dos.', {
      dib: (v, K) => { const d = n(v.d), ok = 18 % d === 0 && 24 % d === 0; return K.t(170, 60, ok ? `18 ÷ ${d} = ${18 / d}   ·   24 ÷ ${d} = ${24 / d}` : `${d} no divide a los dos`, ok ? 'b ta' : 's tf') + K.t(170, 110, 'divisor común', 's tm'); },
      v: { d: 1 }, metas: { d: 6 }, alto: 190, prepara: 'icf-ma-base-2',
      manijas: [asaH('d', 1, 12, 150, 'divisor')],
      dice: v => (v.d === 6 ? '18/24 = 3/4.' : 18 % v.d || 24 % v.d ? 'No divide a los dos.' : 'Sirve, pero hay uno mayor.') }, 'Simplificar una fracción es dividir arriba y abajo por un divisor común.'),
  });

  // Los juegos nuevos, cada uno después del capítulo que practica; la zona de examen sigue cerrando la lección.
  EXPLORA['icf-ma-cuentas-1'].practica = {
    'El lugar de cada cifra': ['abaco-cinco-cuentas'], 'Comparar números': ['tarjetas-cerca'], 'Paso a paso: redondear en la recta': ['valles-redondeo'],
    'Paso a paso: cambiar de a diez': ['maquina-canje'], 'Más difícil: miles y millones': ['cajas-de-diez'], 'Paso a paso: sumar empaques': ['completa-solucion'],
    'Errores comunes al escribir y redondear': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-2'].practica = {
    'Sumar llevando': ['sumadora-engranes'], 'Paso a paso: prestar una decena': ['rompe-barras'], 'Paso a paso: partir un rectángulo': ['tijera-por-partes'],
    'Paso a paso: repartir billetes': ['reparte-billetes'], 'Paso a paso: el número que falta': ['mesa-banquete'], 'Paso a paso: una compra grande': ['completa-solucion'],
    'Errores comunes en las cuentas': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-3'].practica = {
    'Paso a paso: todos los rectángulos': ['patio-rectangulos'], 'Paso a paso: saltos que coinciden': ['engranajes-coinciden'], 'Reglas para saber sin dividir': ['candado-divisible'],
    'Paso a paso: tachar la criba': ['tamiz-primos'], 'Paso a paso: el trozo más largo': ['corta-tablas'], 'Paso a paso: cuándo vuelven a coincidir': ['completa-solucion'],
    'Errores comunes con primos y divisores': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-base.js
// Preicfes · Matemáticas · mundo icf-ma-base: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Una puesta en escena por lección: 1 · Mateo maneja el ascensor de un edificio con sótanos; 2 · Rosa reparte en su cocina;
// 3 · doña Lucía pesa y cobra en su tienda; 4 · Tomás arregla cuentas y máquinas en su taller.
(() => {
  const sg = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const tex = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------ 1 · el edificio de Mateo (los enteros son pisos)
  // El edificio va del sótano −6 al piso 8; el ascensor está en v.p (puede quedar a medio piso).
  const PY = f => 22 + (8 - f) * 12;
  const edificio = meta => (v, K) => {
    let h = K.r(60, PY(0) + 2, 220, PY(-6) - PY(0) + 6, 'fz', 0) + K.l(50, PY(0) + 2, 290, PY(0) + 2, 'gr');
    h += K.r(146, PY(8) - 12, 52, PY(-6) - PY(8) + 16, 'fc', 3);
    for (let f = -6; f <= 8; f++) h += K.l(136, PY(f), 208, PY(f), 'ls') + K.t(130, PY(f) + 4, sg(f), `s ${f ? 'tm' : 'ta'}`, 'end');
    h += K.t(292, PY(0) - 4, 'calle', 's tm', 'end') + K.t(274, PY(-6) - 4, 'sótanos', 's tm', 'end');
    if (meta != null) h += K.l(208, PY(meta), 230, PY(meta), 'lg d') + K.t(234, PY(meta) - 4, meta === Math.round(meta) ? 'aquí' : 'medio piso', 's tg', 'start');
    return h + K.l(172, PY(8) - 12, 172, PY(v.p) - 11, 'lm') + K.r(150, PY(v.p) - 11, 44, 11, 'fA', 2);
  };
  const asc = { k: 'p', min: -6, max: 8, paso: 1, cara: 'v', en: v => [172, PY(v.p) - 6], de: (x, y) => 8 - (y + 6 - 22) / 12 };

  // Termómetros de pueblos: cada mercurio se arrastra.
  const TY = t => 112 - t * 10;
  const pueblos = nombres => (v, K) => {
    let h = K.l(40, TY(0), 300, TY(0), 'lm d') + K.t(36, TY(0) + 4, '0', 's ta', 'end');
    for (let t = -8; t <= 8; t += 4) if (t) h += K.t(36, TY(t) + 4, sg(t), 's tm', 'end');
    nombres.forEach((n, i) => {
      const x = 90 + i * 80, t = v['abc'[i]], fondo = TY(-8) + 6;
      h += K.r(x - 6, TY(8) - 6, 12, fondo - TY(8) + 6, 'fc', 6) + K.c(x, fondo + 6, 9, t < 0 ? 'fG' : 'fA');
      h += K.r(x - 3, Math.min(TY(t), fondo), 6, Math.max(0, fondo - TY(t)), t < 0 ? 'fG' : 'fA', 3);
      h += K.t(x, 230, n, 's ta');
    });
    return h;
  };
  // Saldos o temperaturas tras cada cambio: tres barras; la primera es fija y las otras dos se arrastran.
  const cambios = (ini, et, u) => (v, K) => {
    const Y = q => 112 - q * u, val = [ini, v.x, v.y];
    let h = K.l(30, Y(0), 316, Y(0), 'lm') + K.t(26, Y(0) + 4, '0', 's ta', 'end');
    val.forEach((q, i) => {
      const x = 70 + i * 100;
      h += K.r(x - 20, Math.min(Y(0), Y(q)), 40, Math.abs(Y(q) - Y(0)), q < 0 ? 'fg' : 'fa', 2);
      if (!i) h += K.t(x, q < 0 ? Y(q) + 16 : Y(q) - 6, sg(q), 's');
      h += K.t(x, 214, et[i], 's tm');
    });
    return h;
  };
  const barra = (k, i, u, min, max) => ({ k, min, max, paso: 1, rot: v => sg(v[k]), en: v => [70 + i * 100, 112 - v[k] * u], de: (x, y) => (112 - y) / u });

  // Una deuda que crece igual cada semana: saltos de −3 en una recta.
  const RX = q => 40 + (q + 15) * 15;
  const deuda = (v, K) => {
    let h = K.l(RX(-15), 130, RX(3), 130, 'lm');
    for (let q = -15; q <= 3; q++) h += K.l(RX(q), 126, RX(q), 134, 'lm') + (q % 3 ? '' : K.t(RX(q), 154, sg(q), `s ${q ? 'tm' : 'ta'}`));
    for (let i = 0; i < v.n; i++) h += K.arc((RX(-3 * i) + RX(-3 * i - 3)) / 2, 130, 22.5, 0, 180, 'la') + K.t((RX(-3 * i) + RX(-3 * i - 3)) / 2, 100, '−3', 's tg');
    return h + K.t(RX(-12), 66, 'debe 12 mil', 's tg') + K.l(RX(-12), 74, RX(-12), 122, 'lg d') + K.t(170, 190, `${v.n} ${v.n === 1 ? 'semana' : 'semanas'} de deber 3 mil`, 's ta');
  };

  // Tres cartas a las que se les cambia el signo: arriba +, abajo −.
  const cartas = ns => (v, K) => {
    let h = K.t(170, 22, 'arriba: +   ·   abajo: −', 's tm');
    ns.forEach((n, i) => {
      const x = 90 + i * 80, s = v['abc'[i]];
      h += K.l(x, 64, x, 136, 'ls') + K.r(x - 24, 82, 48, 36, s < 0 ? 'fg' : 'fa', 6) + K.t(x, 107, sg(s * n), 'b');
    });
    return h;
  };
  const signo = (k, i) => ({ k, min: -1, max: 1, paso: 2, cara: 'v', en: v => [90 + i * 80, 100 - v[k] * 36], de: (x, y) => (100 - y) / 36 });

  xpCambia('icf-ma-base-1', {
    '^': xpHaz('dibujo', 'En **Operar por partes** partías una cuenta en pedazos. Mateo cruza la calle igual: de −3 sube 8, primero hasta el 0 y luego lo que falta. **Lleva el ascensor**.',
      { conecta: 'icf-ma-cuentas-2', dib: edificio(5), v: { p: -3 }, metas: { p: 5 }, alto: 210, manijas: [asc], lee: v => `$-3 + 8$`, dice: v => (v.p === 0 ? 'Ya llegó a la calle: subió 3. Faltan los otros.' : '') },
      'Cruzar el cero se hace por partes: −3 + 8 es subir 3 hasta el 0 y luego 5 más. Queda en 5.'),
    'Escribe el número que le toca a cada situación': xpHaz('dibujo', 'Mateo debe dejar una caja en el **segundo sótano**, dos pisos bajo la calle. **Lleva el ascensor** a ese piso.',
      { dib: edificio(null), v: { p: 3 }, metas: { p: -2 }, alto: 210, manijas: [asc], dice: v => (v.p > 0 ? 'Ese piso está sobre la calle.' : '') },
      'Bajo la calle los pisos llevan signo menos: el segundo sótano es el −2.'),
    'En tres pueblos hace': xpHaz('dibujo', 'En Arcabuco hace 3 °C, en Cerrito −1 °C y en Mongua −7 °C. **Pon cada mercurio** en su temperatura.',
      { dib: pueblos(['Arcabuco', 'Cerrito', 'Mongua']), v: { a: 0, b: 0, c: 0 }, metas: { a: 3, b: -1, c: -7 }, alto: 238,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: -8, max: 8, paso: 1, cara: 'v', en: v => [90 + i * 80, TY(v[k])], de: (x, y) => (112 - y) / 10 })) },
      'El más frío es el que queda más abajo: −7 es menor que −1, aunque 7 sea mayor que 1.'),
    'Amanece a −8 °C': xpHaz('dibujo', 'Amanece a −8 °C, sube 11 grados y después baja 9. **Arrastra cada barra** a la temperatura que queda tras su cambio.',
      { dib: cambios(-8, ['amanece', 'sube 11', 'baja 9'], 6.5), v: { x: 0, y: 0 }, metas: { x: 3, y: -6 }, alto: 224,
        manijas: [barra('x', 1, 6.5, -10, 10), barra('y', 2, 6.5, -10, 10)],
        dice: v => (v.x === 3 && v.y === -9 ? 'La última barra sale de la anterior, no del cero.' : v.x === 11 ? 'Sube 11 desde −8, no desde el cero.' : '') },
      'Un cambio a la vez: −8 + 11 = 3 y 3 − 9 = −6.'),
    'Cada cuenta dice de cuánto es el grupo': xpHaz('dibujo', 'Cada semana Mateo queda debiendo **3 mil** más: es sumar −3. **Arrastra las semanas** hasta deber 12 mil.',
      { dib: deuda, v: { n: 0 }, metas: { n: 4 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 5, paso: 1, cara: 'h', en: v => [RX(-3 * v.n), 130], de: x => -((x - 40) / 15 - 15) / 3 }],
        lee: v => `$${v.n} \\cdot (-3) = ${-3 * v.n}$` },
      'Repetir una deuda es multiplicar: 4 · (−3) = −12.'),
    'Con los números $-2$, $3$ y $-7$': xpHaz('dibujo', 'Con 2, 3 y 6, **sube o baja cada carta** para cambiar su signo: el **producto** debe quedar positivo y la **suma**, negativa.',
      { dib: cartas([2, 3, 6]), v: { a: 1, b: 1, c: 1 }, cumple: v => v.a * v.b * v.c > 0 && 2 * v.a + 3 * v.b + 6 * v.c < 0, sol: { a: 1, b: -1, c: -1 }, alto: 170,
        manijas: [signo('a', 0), signo('b', 1), signo('c', 2)],
        dice: v => { const n = [v.a, v.b, v.c].filter(s => s < 0).length; return n % 2 ? 'Con una cantidad impar de signos menos, el producto es negativo.' : n === 2 && 2 * v.a + 3 * v.b + 6 * v.c >= 0 ? 'El producto ya es positivo; la suma aún no baja de cero.' : ''; } },
      'Dos signos menos dejan el producto positivo; si esos dos pesan más, la suma queda negativa.'),
    'Hay 15 mil. Se paga un recibo de 24 mil': xpHaz('dibujo', 'Mateo tiene 15 mil. Paga un recibo de 24 mil y después le llegan 20 mil. **Arrastra cada barra** al saldo que queda.',
      { dib: cambios(15, ['tiene', 'paga 24', 'recibe 20'], 5.5), v: { x: 0, y: 0 }, metas: { x: -9, y: 11 }, alto: 224,
        manijas: [barra('x', 1, 5.5, -12, 15), barra('y', 2, 5.5, -12, 15)],
        dice: v => (v.x === 9 ? 'Pagó más de lo que tenía: el saldo queda bajo el cero.' : '') },
      'Pagar más de lo que hay deja una deuda: 15 − 24 = −9. Y −9 + 20 = 11.'),
    'Ahora sales de $1$': xpHaz('fichas', 'Sales de $1$ y llegas a $-5$. Pon en la caja lo que **sumaste**.',
      { slots: [{ x: 170, y: 28, w: 110, et: 'sumaste' }], fichas: ['−6', '6', '−4', '4', '−5'], meta: ['−6'], alto: 84, pista: 'Cuenta los pasos de 1 a −5 y mira hacia qué lado caminaste.' },
      'De 1 a −5 se baja 6: $1 + (-6) = -5$. Bajar es sumar un negativo.'),
    '$': xpHaz('dibujo', 'A veces el ascensor se para **entre dos pisos**. Ese medio piso es un número con pedazos: una fracción, la próxima lección. **Déjalo** entre el 1 y el 2.',
      { prepara: 'icf-ma-base-2', dib: edificio(1.5), v: { p: 0 }, metas: { p: 1.5 }, alto: 210, manijas: [{ ...asc, paso: 0.5 }], lee: v => `$${tex(v.p)}$` },
      'Entre dos enteros caben pedazos: medio piso más arriba del 1 es 1.5.'),
  });

  // ------------------------------------------------------------------ 2 · la cocina de Rosa (repartir en partes iguales)
  const platos = (v, K) => {
    let h = K.t(170, 22, '12 galletas en platos iguales', 's ta');
    const cada = Math.floor(12 / v.n), sobra = 12 - cada * v.n;
    for (let i = 0; i < v.n; i++) {
      const x = 170 + (i - (v.n - 1) / 2) * 52;
      h += K.c(x, 86, 22, 'fc') + K.c(x, 86, 16, 'fz');
      for (let j = 0; j < cada; j++) h += K.c(x - 8 + (j % 3) * 8, 78 + Math.floor(j / 3) * 8, 3.5, 'fG');
    }
    if (sobra) h += K.t(170, 128, `sobran ${sobra}`, 's tf');
    return h + K.t(170, 184, `${v.n} ${v.n === 1 ? 'plato' : 'platos'}`, 's ta');
  };
  // Una cinta con dos cortes que se arrastran.
  const CX = c => 40 + c * 14;
  const cinta = (v, K) => {
    let h = K.r(CX(0), 70, CX(18) - CX(0), 24, 'fg', 3);
    for (let c = 0; c <= 18; c++) h += K.l(CX(c), 100, CX(c), 100 + (c % 6 ? 3 : 8), 'lm') + (c % 6 ? '' : K.t(CX(c), 124, `${c}`, 's tm'));
    [v.a, v.b].forEach(c => { h += K.l(CX(c), 60, CX(c), 104, 'la gr'); });
    [v.a, v.b - v.a, 18 - v.b].forEach((q, i) => { const x0 = [0, v.a, v.b][i]; if (q > 0) h += K.t(CX(x0 + q / 2), 87, `${q}`, 's'); });
    return h + K.t(170, 156, 'centímetros', 's tm');
  };
  // Dos barras: arriba 3/5 fija; abajo, cortada en décimos.
  const decimos = (v, K) => {
    let h = K.r(40, 40, 260, 30, 'fc', 3) + K.r(40, 40, 260 * 3 / 5, 30, 'fa', 3);
    for (let i = 1; i < 5; i++) h += K.l(40 + i * 52, 40, 40 + i * 52, 70, 'lm');
    h += K.r(40, 110, 260, 30, 'fc', 3) + K.r(40, 110, 26 * v.k, 30, 'fg', 3);
    for (let i = 1; i < 10; i++) h += K.l(40 + i * 26, 110, 40 + i * 26, 140, 'lm');
    return h + K.t(170, 30, 'tres quintos', 's ta') + K.t(170, 168, `${v.k} décimos`, 's tg');
  };
  // Dos tiras de baldosas, de 4 cm y de 6 cm, que deben terminar juntas.
  const TX = c => 30 + c * 11;
  const tiras = (v, K) => {
    let h = '';
    for (let i = 0; i < v.a; i++) h += K.r(TX(4 * i) + 1, 60, 42, 26, 'fa', 3);
    for (let i = 0; i < v.b; i++) h += K.r(TX(6 * i) + 1, 120, 64, 26, 'fg', 3);
    h += K.t(24, 78, '4', 's ta', 'end') + K.t(24, 138, '6', 's ta', 'end');
    const fa = 4 * v.a, fb = 6 * v.b;
    h += K.l(TX(fa), 50, TX(fa), 96, 'lm d') + K.l(TX(fb), 110, TX(fb), 156, 'lm d');
    return h + K.t(170, 186, fa === fb ? `las dos terminan en ${fa} cm` : `${fa} cm y ${fb} cm`, `s ${fa === fb ? 'to' : 'tm'}`);
  };
  // La báscula de un cuarto de kilo: una barra de 0 a 1 kg en centésimas.
  const BX = k => 40 + k * 2.6;
  const bolsa = (v, K) => {
    let h = K.r(BX(0), 70, 260, 26, 'fc', 3) + K.r(BX(0), 70, 2.6 * v.k, 26, 'fg', 3);
    for (let k = 0; k <= 100; k += 25) h += K.l(BX(k), 100, BX(k), 108, 'lm') + K.t(BX(k), 126, k === 100 ? '1 kg' : k ? `${k / 100}` : '0', 's tm');
    return h + K.t(170, 50, `la báscula marca ${(v.k / 100).toFixed(2)} kg`, 's ta');
  };

  xpCambia('icf-ma-base-2', {
    'Haz cada reparto': xpHaz('dibujo', 'Rosa reparte **12 galletas** en platos iguales, sin que sobre ninguna. **Arrastra cuántos platos** pone para que cada uno reciba 3.',
      { dib: platos, v: { n: 1 }, metas: { n: 4 }, alto: 194, manijas: [{ k: 'n', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 52, 156], de: x => 1 + (x - 40) / 52 }],
        lee: v => `$12 \\div ${v.n}$`, dice: v => (v.n === 3 ? 'Así cada plato recibe 4, no 3.' : '') },
      'Repartir es dividir: 12 galletas en 4 platos son 3 por plato, porque 4 · 3 = 12.'),
    'Una cinta de **21 cm**': xpHaz('dibujo', 'Rosa parte una cinta de **18 cm** en **tercios**. **Arrastra los dos cortes** para que las tres partes queden iguales.',
      { dib: cinta, v: { a: 3, b: 9 }, metas: { a: 6, b: 12 }, alto: 168,
        manijas: [{ k: 'a', min: 1, max: 17, paso: 1, cara: 'h', en: v => [CX(v.a), 50], de: x => (x - 40) / 14, limita: v => v.a < v.b },
          { k: 'b', min: 1, max: 17, paso: 1, cara: 'h', en: v => [CX(v.b), 50], de: x => (x - 40) / 14, limita: v => v.a < v.b }] },
      'Un tercio de 18 son 6 cm: los cortes van en 6 y en 12.'),
    'Busca la fracción equivalente que pide cada renglón': xpHaz('dibujo', 'La barra de abajo está cortada en **décimos**. **Arrastra** hasta tomar lo mismo que los tres quintos de arriba.',
      { dib: decimos, v: { k: 1 }, metas: { k: 6 }, alto: 180, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + 26 * v.k, 125], de: x => (x - 40) / 26 }],
        lee: v => `$\\tfrac{${v.k}}{10}$`, dice: v => (v.k === 3 ? 'Tres décimos son más cortos que tres quintos.' : '') },
      'Cada quinto se partió en dos décimos: tres quintos son seis décimos.'),
    'Pon el **primer** número de partes': xpHaz('dibujo', 'En **Múltiplos, divisores y primos** buscabas un número de dos tablas. Una tira de baldosas de 4 cm y otra de 6 cm deben **terminar juntas**. Alárgalas.',
      { conecta: 'icf-ma-cuentas-3', dib: tiras, v: { a: 1, b: 1 }, cumple: v => 4 * v.a === 6 * v.b, sol: { a: 3, b: 2 }, alto: 196,
        manijas: [{ k: 'a', min: 1, max: 6, paso: 1, cara: 'h', en: v => [TX(4 * v.a), 73], de: x => (x - 30) / 44 },
          { k: 'b', min: 1, max: 4, paso: 1, cara: 'h', en: v => [TX(6 * v.b), 133], de: x => (x - 30) / 66 }] },
      'El primer múltiplo común de 4 y 6 es 12: ese pedazo sirve para cuartos y sextos a la vez.'),
    'De un viaje de 28 km': xpHaz('fichas', 'De un viaje de 28 km ya recorriste tres cuartos. Pon cuánto es **un cuarto** y cuánto **llevas**.',
      { slots: [{ x: 100, y: 28, w: 90, et: 'un cuarto' }, { x: 240, y: 28, w: 90, et: 'llevas' }], fichas: ['7 km', '21 km', '4 km', '12 km', '14 km'], meta: ['7 km', '21 km'], alto: 84, pista: 'Primero reparte el viaje en 4 partes iguales; después toma tres de ellas.' },
      '$28 \\div 4 = 7$ km es un cuarto, y tres cuartos son $3 \\cdot 7 = 21$ km.'),
    '$': xpHaz('dibujo', 'En la próxima lección las fracciones se escriben con **punto**: un cuarto de kilo es 0.25 kg. **Llena la bolsa** hasta un cuarto de kilo.',
      { prepara: 'icf-ma-base-3', dib: bolsa, v: { k: 0 }, metas: { k: 25 }, alto: 150, manijas: [{ k: 'k', min: 0, max: 100, paso: 5, cara: 'h', en: v => [BX(v.k), 83], de: x => (x - 40) / 2.6 }] },
      'Un cuarto es 25 de cada 100: 0.25.'),
  });

  // ------------------------------------------------------------------ 3 · la tienda de doña Lucía (punto y factor)
  // Media barra de chocolate en una regla de 0 a 1 por décimas (conecta con las fracciones).
  const RX3 = d => 40 + d * 26;
  const media = (v, K) => {
    let h = K.r(RX3(0), 60, 260, 30, 'fc', 3) + K.r(RX3(0), 60, 26 * v.d, 30, 'fg', 3);
    for (let d = 1; d < 10; d++) h += K.l(RX3(d), 60, RX3(d), 90, 'lm');
    for (let d = 0; d <= 10; d += 5) h += K.t(RX3(d), 116, d === 10 ? '1' : d ? '0.5' : '0', 's tm');
    return h + K.t(170, 40, 'una barra partida en décimos', 's ta') + K.t(170, 150, `${v.d} ${v.d === 1 ? 'décimo' : 'décimos'} = ${tex(v.d / 10)}`, 's tg');
  };
  // Un precio que sube y baja: tres barras en pesos de cada 100 (las dos últimas se arrastran).
  const SX = q => 40 + q * 1.7;
  const dosCambios = et => (v, K) => {
    let h = '';
    [[100, 'antes'], [v.x, et[0]], [v.y, et[1]]].forEach(([q, t], i) => {
      const y = 36 + i * 52;
      h += K.t(40, y - 6, t, 's tm', 'start') + K.r(40, y, q * 1.7, 22, i ? 'fg' : 'fa', 3) + K.t(SX(q) + 20, y + 16, `${q}`, 's', 'start');
    });
    return h + K.l(SX(100), 24, SX(100), 170, 'lm d');
  };
  // Volver al precio de antes: la barra de antes se estira; la de ahora es fija (las dos en miles, desde 3 000).
  const antes = (v, K) => K.t(30, 40, 'antes', 's tm', 'start') + K.r(30, 46, (v.a - 3000) * 0.07, 24, 'fa', 3) + K.t(30 + (v.a - 3000) * 0.07 + 18, 63, `${v.a}`, 's', 'start')
    + K.t(30, 108, 'después de subir 25 %', 's tm', 'start') + K.r(30, 114, 2000 * 0.07, 24, 'fg', 3) + K.t(30 + 2000 * 0.07 + 6, 131, '5000', 's', 'start')
    + K.t(170, 180, `${v.a} · 1.25 = ${tex(v.a * 1.25)}`, 's ta');
  // Lo que se paga de cada 100 con descuento (prepara la lección de porcentajes).
  const paga = (v, K) => {
    let h = '';
    for (let k = 1; k <= 100; k++) { const x = 70 + ((k - 1) % 20) * 10, y = 24 + Math.floor((k - 1) / 20) * 10; h += K.r(x, y, 8.4, 8.4, k <= v.k ? 'fg' : 'fc', 1.5); }
    return h + K.t(170, 118, `se pagan ${v.k} de cada 100`, 's ta') + K.t(170, 136, `factor ${tex(v.k / 100)}`, 's tg');
  };

  xpCambia('icf-ma-base-3', {
    'Escribe cada cantidad como número decimal': xpHaz('dibujo', 'En **Fracciones con barras** partías en partes iguales. Doña Lucía vende media barra de chocolate: en décimos, **arrastra** hasta la mitad.',
      { conecta: 'icf-ma-base-2', dib: media, v: { d: 0 }, metas: { d: 5 }, alto: 166, manijas: [{ k: 'd', min: 0, max: 10, paso: 1, cara: 'h', en: v => [RX3(v.d), 75], de: x => (x - 40) / 26 }] },
      'Una mitad son cinco décimos: 0.5. Un decimal es una fracción de 10, 100 o 1 000.'),
    'Un lápiz cuesta 1.8 mil': viejo => ({ ...viejo, texto: viejo.texto.replace('Corre el punto', '**Arrastra el punto**'),
      manijas: viejo.manijas.map(m => ({ k: m.k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [170 + v.k * 26, 76], de: x => (x - 170) / 26 })) }),
    'el **factor** que baja': xpHaz('cien', 'Un precio se multiplicó por **0.65**. **Pinta** lo que se sigue pagando de cada 100 y mira cuánto bajó.', { meta: 65 },
      'Multiplicar por 0.65 es pagar 65 de cada 100: el precio bajó 35 %.'),
    'sube 40 %': xpHaz('dibujo', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. **Arrastra cada barra** a lo que vale tras su cambio.',
      { dib: dosCambios(['sube 40 %', 'baja 50 %']), v: { x: 100, y: 100 }, metas: { x: 140, y: 70 }, alto: 180,
        manijas: [{ k: 'x', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.x), 99], de: x => (x - 40) / 1.7 }, { k: 'y', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.y), 151], de: x => (x - 40) / 1.7 }],
        dice: v => (v.x === 140 && v.y === 90 ? 'El 50 % se saca de 140, no de 100.' : v.y === 50 ? 'Así bajaría desde 100; el precio ya había subido.' : '') },
      'El segundo cambio se saca del precio ya subido: 140 · 0.5 = 70. No vuelve a 100.'),
    'Tras subir 25 %, un pasaje quedó en 5 000': xpHaz('dibujo', 'Tras subir 25 %, un pasaje quedó en 5 000. **Estira la barra** del precio de antes.',
      { dib: antes, v: { a: 3500 }, metas: { a: 4000 }, alto: 194, manijas: [{ k: 'a', min: 3000, max: 6000, paso: 250, cara: 'h', en: v => [30 + (v.a - 3000) * 0.07, 58], de: x => 3000 + (x - 30) / 0.07 }],
        dice: v => (v.a === 3750 ? 'Quitarle 25 % a 5 000 no devuelve el precio de antes.' : '') },
      'Para volver se divide entre el factor: 5 000 ÷ 1.25 = 4 000.'),
    'Un computador de 2 500 000 sube 4 %': xpHaz('cien', 'Un computador de 2 500 000 sube 4 %. **Pinta** el 4 % y mira de cuánto es el aumento.', { meta: 4, total: 2500000 },
      'El 4 % de 2 500 000 es 100 000: el precio nuevo es 2 600 000, o sea, 2 500 000 · 1.04.'),
    '$': xpHaz('dibujo', 'En **Porcentajes y cambios** usarás mucho el factor. Una camisa tiene 20 % de descuento: **pinta** lo que se paga de cada 100.',
      { prepara: 'icf-ma-proporcion-2', dib: paga, v: { k: 0 }, metas: { k: 80 }, alto: 146,
        manijas: [{ k: 'k', min: 0, max: 100, paso: 5, cara: 'h', en: v => [70 + v.k * 2, 90], de: x => (x - 70) / 2 }],
        dice: v => (v.k === 20 ? 'Eso es lo que se descuenta, no lo que se paga.' : '') },
      'Con 20 % de descuento se paga el 80 %: se multiplica por 0.8.'),
  });

  // ------------------------------------------------------------------ 4 · el taller de Tomás (orden y despeje)
  // Las cuatro operaciones con 12 y 4: se arrastra el resultado de cada una.
  const CY = q => 150 - q * 2.6;
  const cuatro = ops => (v, K) => {
    let h = K.l(20, CY(0), 320, CY(0), 'lm');
    ops.forEach((t, i) => {
      const x = 55 + i * 77, q = v['abcd'[i]];
      h += K.r(x - 22, CY(q), 44, CY(0) - CY(q), 'fa', 3) + K.t(x, 178, t, 's ta');
    });
    return h;
  };
  // C = 3 + 2h con h = 4: se estira el recibo hasta lo que se paga.
  const recibo = (v, K) => {
    let h = K.t(170, 22, 'C = 3 + 2h  con h = 4 horas', 'ta') + K.r(40, 50, v.c * 10, 24, 'fa', 3) + K.l(40, 80, 320, 80, 'lm');
    for (let k = 0; k <= 28; k++) h += K.l(40 + k * 10, 80, 40 + k * 10, 84 + (k % 5 ? 0 : 4), 'lm') + (k % 10 ? '' : K.t(40 + k * 10, 102, `${k}`, 's tm'));
    return h + K.t(40, 126, `se paga ${v.c} mil`, 's ta', 'start');
  };
  // El paréntesis en dos lugares: 6 + 2 · 5 − 1 con el paréntesis que se arrastra.
  const NX = i => 60 + i * 74, NUM = [6, 2, 5, 1], OPS = ['+', '·', '−'];
  const vale = (ns, os) => { const n = [...ns], o = [...os]; for (let i = 0; i < o.length;) if (o[i] === '·') { n.splice(i, 2, n[i] * n[i + 1]); o.splice(i, 1); } else i++; return o.reduce((a, op, i) => (op === '+' ? a + n[i + 1] : a - n[i + 1]), n[0]); };
  const conPar = (l, r) => vale([...NUM.slice(0, l), vale(NUM.slice(l, r + 1), OPS.slice(l, r)), ...NUM.slice(r + 1)], [...OPS.slice(0, l), ...OPS.slice(r)]);
  const parent = (v, K) => {
    let h = K.r(20, 60, 300, 44, 'fc', 8);
    NUM.forEach((n, i) => { h += K.t(NX(i), 90, `${n}`, 'b') + (i < 3 ? K.t(NX(i) + 37, 90, OPS[i], 'b tm') : ''); });
    return h + K.t(NX(v.l) - 22, 92, '(', 'b ta') + K.t(NX(v.r) + 22, 92, ')', 'b ta') + K.t(170, 160, `da ${conPar(v.l, v.r)}`, 's tm');
  };
  // Balanza que se resuelve quitando lo mismo de los dos lados.
  const term = (a, b) => [a ? (a === 1 ? 'x' : `${a}x`) : '', b ? `${b}` : ''].filter(Boolean).join(' + ') || '0';
  const quita = (v, K) => {
    let h = K.p([[160, 132], [180, 132], [170, 92]], 'fz') + K.l(60, 86, 280, 86, 'la gr');
    h += K.r(22, 96, 96, 30, 'fc', 8) + K.t(70, 117, term(4 - v.x, 3 - v.n), 'b') + K.r(222, 96, 96, 30, 'fc', 8) + K.t(270, 117, term(1 - v.x, 18 - v.n), 'b');
    return h + K.t(70, 180, `quitar ${v.x ? 'x' : 'nada'}`, 's ta') + K.t(265, 180, `quitar ${v.n}`, 's ta');
  };
  // La cuenta de un taller: lo fijo y lo repetido.
  const taller = (v, K) => {
    let h = K.r(30, 50, 40 * 3.2, 26, 'fz', 3) + K.t(30, 42, 'revisión 40', 's tm', 'start');
    for (let i = 0; i < v.p; i++) h += K.r(158 + i * 19.2, 50, 17.2, 26, 'fa', 2);
    h += K.l(30 + 76 * 3.2, 40, 30 + 76 * 3.2, 90, 'lg d') + K.t(30 + 76 * 3.2, 104, '76', 's tg');
    return h + K.t(170, 136, `${v.p} ${v.p === 1 ? 'pieza' : 'piezas'}: 40 + 6 · ${v.p} = ${40 + 6 * v.p}`, 's ta');
  };
  // El gimnasio: matrícula y meses (el problema final).
  const gym = (v, K) => {
    let h = K.r(30, 60, 28, 26, 'fz', 3) + K.t(30, 52, 'matrícula 20', 's tm', 'start');
    for (let i = 0; i < v.m; i++) h += K.r(58 + i * 42, 60, 40, 26, 'fa', 2);
    h += K.l(268, 50, 268, 100, 'lg d') + K.t(268, 116, 'pagó 170', 's tg');
    return h + K.t(170, 150, `${v.m} ${v.m === 1 ? 'mes' : 'meses'}: 20 + 30 · ${v.m} = ${20 + 30 * v.m}`, 's ta');
  };
  // Prepara las ecuaciones: una balanza con x en los dos lados que se deja derecha moviendo x.
  const dos = (v, K) => {
    const a = 3 * v.x + 2, b = v.x + 10, g = Math.sign(a - b) * 8;
    let h = K.p([[160, 132], [180, 132], [170, 92]], 'fz') + K.l(60, 86 + g, 280, 86 - g, 'la gr');
    h += K.r(22, 96 + g, 96, 30, 'fc', 8) + K.t(70, 117 + g, '3x + 2', 'b') + K.r(222, 96 - g, 96, 30, 'fc', 8) + K.t(270, 117 - g, 'x + 10', 'b');
    return h + K.t(170, 30, `x = ${v.x}: ${a} y ${b}`, `s ${a === b ? 'to' : 'tm'}`);
  };
  // Los deslizadores viejos de los pasos 12 y 14 pasan a una regla dibujada que se arrastra (misma posición).
  const regla = (viejo, max) => {
    const y = (viejo.alto || 200) - 20, X = x => 34 + x * 272 / max;
    return { ...viejo, dib: (v, K) => { let h = viejo.dib(v, K) + K.l(34, y, 306, y, 'lm'); for (let k = 0; k <= max; k++) h += K.l(X(k), y - 4, X(k), y + 4, 'lm'); return h; },
      manijas: viejo.manijas.map(m => ({ k: m.k, min: m.min, max: m.max, paso: m.paso, rot: v => `${v[m.k]}`, en: v => [X(v[m.k]), y], de: x => (x - 34) * max / 272 })) };
  };

  xpCambia('icf-ma-base-4', {
    'Calcula cada cuenta según su signo': xpHaz('dibujo', 'En **Decimales y el porcentaje** multiplicabas por un factor. Tomás repasa los cuatro signos con 12 y 4: **sube cada barra** a su resultado.',
      { conecta: 'icf-ma-base-3', dib: cuatro(['12 + 4', '12 − 4', '12 · 4', '12 ÷ 4']), v: { a: 0, b: 0, c: 0, d: 0 }, metas: { a: 16, b: 8, c: 48, d: 3 }, alto: 190,
        manijas: ['a', 'b', 'c', 'd'].map((k, i) => ({ k, min: 0, max: i === 2 ? 50 : 30, paso: 1, rot: v => `${v[k]}`, en: v => [55 + i * 77, CY(v[k])], de: (x, y) => (150 - y) / 2.6 })) },
      'Cada signo pide algo distinto: juntar, quitar, repetir o repartir.'),
    'Reemplaza en $C = 3 + 2h$': xpHaz('dibujo', 'Un parqueadero cobra $C = 3 + 2h$ mil por h horas. Alguien se quedó **4 horas**: **estira el recibo** hasta lo que paga.',
      { dib: recibo, v: { c: 3 }, metas: { c: 11 }, alto: 140, manijas: [{ k: 'c', min: 0, max: 28, paso: 1, cara: 'h', en: v => [40 + 10 * v.c, 62], de: x => (x - 40) / 10 }],
        dice: v => (v.c === 20 ? 'Eso es (3 + 2) · 4: la multiplicación va antes que la suma.' : v.c === 8 ? 'Eso es 2 · 4; faltan los 3 fijos.' : '') },
      'Reemplazar es poner 4 en lugar de h: 3 + 2 · 4 = 3 + 8 = 11. La multiplicación va primero.'),
    'Los mismos números con el paréntesis en dos lugares': xpHaz('dibujo', 'Con $6 + 2 \\cdot 5 - 1$, **mueve los paréntesis** para que la cuenta dé 39.',
      { dib: parent, v: { l: 0, r: 3 }, cumple: v => v.l < v.r && conPar(v.l, v.r) === 39, sol: { l: 0, r: 1 }, alto: 170,
        manijas: [{ k: 'l', min: 0, max: 3, paso: 1, cara: 'h', en: v => [NX(v.l) - 22, 128], de: x => (x + 22 - 60) / 74, limita: v => v.l < v.r },
          { k: 'r', min: 0, max: 3, paso: 1, cara: 'h', en: v => [NX(v.r) + 22, 36], de: x => (x - 22 - 60) / 74, limita: v => v.l < v.r }] },
      'Sin paréntesis da 15; con (6 + 2) · 5 − 1 da 39. El paréntesis cambia qué se hace primero.'),
    'Resuelve $4x + 3 = x + 18$': xpHaz('dibujo', 'Resuelve $4x + 3 = x + 18$: **quita lo mismo** de los dos platos hasta dejar las x de un lado y los números del otro.',
      { dib: quita, v: { x: 0, n: 0 }, metas: { x: 1, n: 3 }, alto: 190,
        manijas: [{ k: 'x', min: 0, max: 1, paso: 1, cara: 'h', en: v => [40 + v.x * 60, 152], de: x => (x - 40) / 60 }, { k: 'n', min: 0, max: 3, paso: 1, cara: 'h', en: v => [220 + v.n * 30, 152], de: x => (x - 220) / 30 }],
        dice: v => (v.x && v.n === 3 ? '' : v.n === 3 ? 'Los números ya están de un lado; falta la x de la derecha.' : '') },
      'Sin la x de la derecha y sin el 3: 3x = 15, así que x = 5.'),
    'Un taller cobra 40 000': xpHaz('dibujo', 'Un taller cobra 40 000 por revisar y 6 000 por cada pieza. La cuenta fue de 76 000. **Agrega piezas** hasta la cuenta.',
      { dib: taller, v: { p: 1 }, metas: { p: 6 }, alto: 150, manijas: [{ k: 'p', min: 0, max: 8, paso: 1, cara: 'h', en: v => [158 + v.p * 19.2, 63], de: x => (x - 158) / 19.2 }] },
      'Lo fijo se quita primero: 76 − 40 = 36, y 36 ÷ 6 = 6 piezas.'),
    'Un gimnasio cobra 20 mil de matrícula': xpHaz('dibujo', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. **Agrega meses** hasta lo que pagó.',
      { dib: gym, v: { m: 1 }, metas: { m: 5 }, alto: 166, manijas: [{ k: 'm', min: 0, max: 6, paso: 1, cara: 'h', en: v => [58 + v.m * 42, 73], de: x => (x - 58) / 42 }] },
      '170 − 20 = 150 y 150 ÷ 30 = 5 meses.'),
    'El parqueadero cobró **21** mil': viejo => ({ ...regla(viejo, 12), texto: viejo.texto.replace('Mueve las horas', '**Arrastra las horas**') }),
    'La máquina hace **× 6**': viejo => ({ ...regla(viejo, 12), texto: viejo.texto.replace('Mueve la perilla', '**Arrastra la perilla**') }),
    '$': xpHaz('dibujo', 'En **Ecuaciones** la x estará a los dos lados de la balanza. **Mueve x** hasta que $3x + 2$ pese lo mismo que $x + 10$.',
      { prepara: 'icf-ma-ecuaciones-1', dib: dos, v: { x: 0 }, metas: { x: 4 }, alto: 170, manijas: [{ k: 'x', min: 0, max: 8, paso: 1, cara: 'h', en: v => [40 + v.x * 32, 152], de: x => (x - 40) / 32 }] },
      'Con x = 4 los dos lados valen 14: eso es resolver una ecuación.'),
  });

  // Los juegos nuevos de cada lección (js/games/ma-base.js) van después del capítulo que practican; la zona de examen sigue igual.
  const practica = (id, juegos) => {
    const L = EXPLORA[id];
    L.practica = { ...L.practica, ...juegos };
  };
  practica('icf-ma-base-1', {
    'Paso a paso: ubicar en la recta': ['ciudad-mas-fria'], 'Paso a paso: varios cambios seguidos': [], 'Restar es al revés': ['extracto-roto'],
    'Paso a paso: armar un viaje': ['ascensor-ordenes'], 'Paso a paso: elegir salto y veces': ['tanque-del-pasado'],
    'Paso a paso: producto y suma': ['caja-fuerte-signos'],
  });
  practica('icf-ma-base-2', {
    'Paso a paso: cortar en partes iguales': [], 'Paso a paso: hallar el pedazo común': ['pizza-para-dos'], 'Paso a paso: simplificar y agrandar': ['jarras-iguales'],
    'Paso a paso: una fracción en medio': ['cucharadas-exactas'], 'Paso a paso: restar pedazos': ['jarra-completa'],
    'Paso a paso: la parte de una parte': ['bandeja-galletas'],
  });
  practica('icf-ma-base-3', {
    'Paso a paso: decimales en la recta': ['pesas-decimales'], 'Paso a paso: hacia dónde y cuánto': ['bascula-dos-pantallas'],
    'Paso a paso: 10 %, 5 % y 1 %': ['sala-y-cien'], 'Paso a paso: armar un porcentaje': [], 'Más difícil: volver al precio de antes': ['arriendo-de-antes'],
    'Paso a paso: dos cambios seguidos': ['descuento-que-devuelve'],
  });
  practica('icf-ma-base-4', {
    'Paso a paso: dónde va el paréntesis': ['parentesis-movil'], 'Paso a paso: de palabras a letras': ['dos-calculadoras'],
    'Paso a paso: deshacer una máquina': ['maquina-ajusta'], 'Paso a paso: ¿sigue derecha?': ['balanza-del-taller'],
    'Paso a paso: despejar por renglones': ['torre-de-capas'],
  });
})();
;
//#archivo js/explora-ma-proporcion.js
// Preicfes · Matemáticas · mundo icf-ma-proporcion: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos. Cuatro puestas en escena:
// 1 · la mesa del cartógrafo (grupos, recetas, cintas, planos y la baldosa que se agranda), 2 · la tienda (cuadrícula de cien, piezas,
// factores y el ahorro que crece), 3 · la obra (cuadernos, jugos, máquinas, llaves y la recta del precio), 4 · la carretera (lancha,
// cambio de moneda, tramos, persecución, minutos y la gráfica distancia–tiempo).
const PRX = (() => {
  const texMil = x => simMil(x).replace(/ /g, '\\,');
  const ejes = (K, x0, y0, w, h, ex, ey) => K.l(x0, y0, x0 + w, y0, 'lm') + K.l(x0, y0, x0, y0 - h, 'lm') + K.t(x0 + w, y0 + 16, ex, 's tm', 'end') + K.t(x0 + 4, y0 - h - 4, ey, 's tm', 'start');
  return { texMil, ejes };
})();

// ═══════════════════════════════════════════════════════ Lección 1 · la mesa del cartógrafo ═══════════════════════════════════
SIM.modelos['pr-grupos'] = {
  alto: 140, v: { a: 12, b: 18, g: 1 },
  mandos: { g: { min: 1, max: 6, paso: 1, et: 'Tamaño de cada grupo' } },
  calc: v => ({ ok: v.a % v.g === 0 && v.b % v.g === 0 }),
  dib(v, K, c) {
    let h = K.t(170, 18, 'grupos iguales en las dos filas', 's tm');
    [[v.a, 52, 'fA'], [v.b, 104, 'fG']].forEach(([n, y, cls]) => {
      const llenos = Math.floor(n / v.g);
      for (let q = 0; q < llenos; q++) h += K.r(26 + q * v.g * 16 - 7, y - 11, v.g * 16 - 2, 22, 'fc', 6);
      for (let i = 0; i < n; i++) h += K.c(26 + i * 16, y, 5, i < llenos * v.g ? cls : 'fM');
    });
    return h + K.t(170, 134, c.ok ? `${v.a / v.g} : ${v.b / v.g}` : 'sobran puntos', c.ok ? 'ta' : 'tf');
  },
  lee: (v, c) => (c.ok ? `$${v.a} : ${v.b} = ${v.a / v.g} : ${v.b / v.g}$` : `$${v.a} \\div ${v.g}$ o $${v.b} \\div ${v.g}$ no da exacto`),
  dice: (v, c) => (v.g === 6 ? 'Grupos de 6 caben exactos en las dos: 12 : 18 = 2 : 3, la forma más corta.'
    : c.ok ? `Grupos de ${v.g} caben exactos: queda ${v.a / v.g} : ${v.b / v.g}. ¿Sirve un grupo más grande?` : `Con grupos de ${v.g} sobran puntos: ese tamaño no parte las dos filas.`),
};

SIM.modelos['pr-receta'] = {
  alto: 140, v: { k: 1 },
  mandos: { k: { min: 1, max: 5, paso: 1, et: 'Veces la receta' } },
  calc: v => ({ ha: 2 * v.k, le: 3 * v.k }),
  dib(v, K, c) {
    let h = K.t(12, 46, 'harina', 's', 'start') + K.t(12, 96, 'leche', 's', 'start');
    for (let i = 0; i < c.ha; i++) h += K.r(64 + i * 17, 32, 13, 20, 'fz', 3);
    for (let i = 0; i < c.le; i++) h += K.r(64 + i * 17, 82, 13, 20, 'fg', 3);
    return h + K.t(170, 128, `diferencia ${c.le - c.ha} · razón ${c.ha} : ${c.le}`, 's tm');
  },
  lee: (v, c) => `$${c.ha} : ${c.le} = 2 : 3$`,
  dice: (v, c) => `${c.ha} de harina y ${c.le} de leche: la leche lleva ${c.le - c.ha} más, pero la razón sigue en 2 : 3.`,
};

SIM.modelos['pr-cinta'] = {
  alto: 130, v: { m: 0 },
  mandos: { m: { min: 0, max: 5, paso: 0.5, et: 'Metros de cinta' } },
  calc: v => ({ cm: Math.round(v.m * 100) }),
  dib(v, K, c) {
    let h = K.r(26, 54, 56 * v.m, 22, 'fg', 2) + K.l(26, 54, 306, 54, 'lm') + K.l(26, 76, 306, 76, 'lm');
    for (let k = 0; k <= 50; k++) h += K.l(26 + k * 5.6, 54, 26 + k * 5.6, k % 10 === 0 ? 70 : k % 5 === 0 ? 64 : 59, 'lm');
    for (let m = 0; m <= 5; m++) h += K.t(26 + m * 56, 94, `${m} m`, 's tm') + K.t(26 + m * 56, 44, `${m * 100}`, 's tm');
    return h + K.t(26, 18, 'centímetros', 's tm', 'start') + K.t(26 + 56 * v.m, 118, `${simV(v.m)} m`, 's ta');
  },
  lee: (v, c) => `$${simX(v.m)}\\ \\text{m} = ${c.cm}\\ \\text{cm}$`,
  dice: (v, c) => `${simV(v.m)} m de cinta son ${c.cm} cm: cada metro tiene 100 cm.`,
};

SIM.modelos['pr-reparto'] = {
  alto: 140, v: { a: 1, b: 4, T: 60, c: 0 },
  mandos: { c: { min: 0, max: 100, paso: 1, et: 'Dónde va el corte' } },
  calc: v => { const parte = v.T / (v.a + v.b); return { parte, meta: v.a * parte, sale: v.c > v.T }; },
  dib(v, K, c) {
    const X = n => 30 + Math.min(n, v.T) / v.T * 280;
    let h = K.r(30, 58, X(v.c) - 30, 28, 'fA', 3) + K.r(X(v.c), 58, 310 - X(v.c), 28, 'fG', 3);
    for (let i = 1; i < v.a + v.b; i++) h += K.l(30 + i * 280 / (v.a + v.b), 52, 30 + i * 280 / (v.a + v.b), 92, 'lm d');
    h += K.l(X(v.c), 44, X(v.c), 100, 'la gr') + K.t(30, 40, `${Math.min(v.c, v.T)}`, 's ta', 'start') + K.t(310, 40, `${Math.max(0, v.T - v.c)}`, 's tg', 'end');
    return h + K.t(170, 124, `${v.T} en razón ${v.a} : ${v.b}: los trazos marcan ${v.a + v.b} partes`, 's tm');
  },
  lee: (v, c) => `$${Math.min(v.c, v.T)} : ${Math.max(0, v.T - v.c)}$${v.c === c.meta ? ` $= ${v.a} : ${v.b}$` : ''}`,
  dice: (v, c) => (c.sale ? `El corte se salió: la barra solo tiene ${v.T}.` : v.c === c.meta ? `Una parte vale ${c.parte}: ${v.a} ${v.a === 1 ? 'parte es' : 'partes son'} ${c.meta} y ${v.b} partes son ${v.T - c.meta}.`
    : `Queda ${v.c} : ${v.T - v.c}; a la izquierda van ${v.a} de las ${v.a + v.b} partes iguales.`),
};

SIM.modelos['pr-plano'] = {
  alto: 160, v: { esc: 50, real: 200, cm: 0 },
  mandos: { cm: { min: 0, max: 8, paso: 0.5, et: 'Alto de la puerta en el plano (cm)' } },
  calc: v => ({ m: v.cm * v.esc / 100 }),
  dib(v, K, c) {
    let h = K.r(16, 12, 180, 140, 'fc', 4);
    for (let y = 148; y > 14; y -= 16) h += K.l(16, y, 196, y, 'lr');
    h += K.r(84, 148 - v.cm * 16, 40, v.cm * 16, 'fz', 1) + K.t(24, 28, `plano 1 : ${v.esc}`, 's tm', 'start');
    h += K.t(270, 24, 'de verdad', 's tm') + K.r(252, 148 - v.real / 100 * 56, 36, v.real / 100 * 56, 'fG', 2) + K.c(306, 148 - 92, 7, 'fA') + K.r(300, 148 - 84, 12, 84, 'fA', 4);
    return h + K.t(270, 158, `${simV(v.real / 100)} m`, 's tg');
  },
  lee: (v, c) => `$${simX(v.cm)} \\cdot ${v.esc} = ${simX(v.cm * v.esc)}\\ \\text{cm} = ${simX(c.m)}\\ \\text{m}$`,
  dice: (v, c) => `En el plano mide ${simV(v.cm)} cm; de verdad serían ${simV(c.m)} m. La puerta mide ${simV(v.real / 100)} m.`,
};

SIM.modelos['pr-maqueta'] = {
  alto: 150, v: { k: 1 },
  mandos: { k: { min: 1, max: 4, paso: 1, et: 'Veces que crece cada lado' } },
  calc: v => ({ area: v.k * v.k }),
  dib(v, K, c) {
    let h = K.r(24, 60, 24, 24, 'fg', 2) + K.t(36, 104, 'baldosa', 's tm');
    for (let i = 0; i < v.k; i++) for (let j = 0; j < v.k; j++) h += K.r(130 + i * 24, 18 + j * 24, 23, 23, i === 0 && j === 0 ? 'fg' : 'fa', 2);
    return h + K.t(250, 60, `lado × ${v.k}`, 's ta', 'start') + K.t(250, 82, `área × ${c.area}`, 's tg', 'start') + K.t(178, 140, c.area === 1 ? 'cabe 1 baldosa' : `caben ${c.area} baldosas`, 's tm');
  },
  lee: (v, c) => `$\\text{lado} \\cdot ${v.k} \\;\\Rightarrow\\; \\text{área} \\cdot ${v.k}^2 = ${c.area}$`,
  dice: (v, c) => (v.k === 1 ? 'Lado por 1: la baldosa grande es igual a la pequeña.' : `El lado creció ${v.k} veces y caben ${v.k} filas de ${v.k}: el área creció ${c.area} veces.`),
};

// ═══════════════════════════════════════════════════════ Lección 2 · la tienda ═══════════════════════════════════════════════
SIM.modelos['pr-cien'] = {
  alto: 140, v: { p: 0 },
  mandos: { p: { min: 0, max: 100, paso: 5, et: 'Cuadritos pintados de cada cien' } },
  calc: v => ({ d: v.p / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k < 100; k++) h += K.r(24 + (k % 10) * 12, 14 + Math.floor(k / 10) * 12, 11, 11, k < v.p ? 'fg' : 'fc', 1);
    return h + K.t(240, 44, `${v.p} %`, 'ta') + K.t(240, 74, `${v.p}/100`, 's') + K.t(240, 104, simV(c.d), 's tg');
  },
  lee: (v, c) => `$${v.p}\\% = \\tfrac{${v.p}}{100} = ${simX(c.d)}$`,
  dice: (v, c) => `${v.p} de cada 100 cuadritos: como decimal, ${simV(c.d)}.`,
};

SIM.modelos['pr-piezas'] = {
  alto: 130, v: { T: 900, d: 0, u: 0 },
  mandos: { d: { min: 0, max: 9, paso: 1, et: 'Piezas del 10 %' }, u: { min: 0, max: 9, paso: 1, et: 'Piezas del 1 %' } },
  calc: v => ({ pct: 10 * v.d + v.u, val: (10 * v.d + v.u) * v.T / 100 }),
  dib(v, K, c) {
    let h = K.r(30, 34, 280, 26, 'fc', 3);
    for (let i = 0; i < v.d; i++) h += K.r(30 + i * 28, 34, 27, 26, 'fA', 2);
    for (let i = 0; i < v.u; i++) h += K.r(30 + v.d * 28 + i * 2.8, 34, 2.4, 26, 'fG', 0);
    return h + K.t(30, 24, `${v.T} en total`, 's tm', 'start') + K.t(30, 88, `una del 10 % = ${v.T / 10}`, 's ta', 'start') + K.t(30, 110, `una del 1 % = ${v.T / 100}`, 's tg', 'start') + K.t(310, 99, `${c.pct} % = ${simV(c.val)}`, 's', 'end');
  },
  lee: (v, c) => `$${v.d} \\cdot ${v.T / 10} + ${v.u} \\cdot ${v.T / 100} = ${simX(c.val)}$`,
  dice: (v, c) => `${v.d} piezas del 10 % y ${v.u} del 1 %: el ${c.pct} % de ${v.T} es ${simV(c.val)}.`,
};

SIM.modelos['pr-total'] = {
  alto: 130, v: { parte: 9, pct: 30, T: 10 },
  mandos: { T: { min: 10, max: 60, paso: 1, et: 'Total que supones' } },
  calc: v => ({ sale: v.pct * v.T / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.r(30 + i * 28, 44, 27, 28, i < v.pct / 10 ? 'fg' : 'fc', 2);
    h += K.t(30 + v.pct / 10 * 14, 36, `${v.pct} % = ${simV(c.sale)}`, 's ta') + K.t(310, 36, `total ${v.T}`, 's tm', 'end');
    return h + K.r(100, 96, 140, 26, 'fz', 6) + K.t(170, 114, `${v.parte} son el ${v.pct} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.pct}}{100} \\cdot ${v.T} = ${simX(c.sale)}$`,
  dice: (v, c) => (simCasi(c.sale, v.parte) ? `El ${v.pct} % de ${v.T} es ${v.parte}: el 10 % vale ${simV(v.parte * 10 / v.pct)} y el total, 10 veces eso.` : `Si el total fuera ${v.T}, el ${v.pct} % sería ${simV(c.sale)}, no ${v.parte}.`),
};

SIM.modelos['pr-factor'] = {
  alto: 120, v: { P: 50, f: 1 },
  mandos: { f: { min: 0.5, max: 1.5, paso: 0.05, et: 'Factor que multiplica el precio' } },
  calc: v => ({ n: v.P * v.f, cambio: Math.round(Math.abs(1 - v.f) * 100) }),
  dib(v, K, c) {
    return K.t(20, 26, 'antes', 's tm', 'start') + K.r(80, 12, v.P * 3.2, 22, 'fg', 3) + K.t(86 + v.P * 3.2, 28, `${v.P}`, 's', 'start')
      + K.t(20, 76, 'ahora', 's tm', 'start') + K.r(80, 62, c.n * 3.2, 22, 'fA', 3) + K.t(Math.min(300, 86 + c.n * 3.2), 78, simV(c.n), 's', c.n * 3.2 > 214 ? 'end' : 'start') + K.t(170, 112, `× ${simV(v.f)}`, 'ta');
  },
  lee: (v, c) => `$${v.P} \\cdot ${simX(v.f)} = ${simX(c.n)}$`,
  dice: (v, c) => (simCasi(v.f, 1) ? 'Por 1 el precio no cambia.' : `× ${simV(v.f)}: el precio ${v.f < 1 ? 'baja' : 'sube'} ${c.cambio} % y queda en ${simV(c.n)} mil.`),
};

SIM.modelos['pr-cortes'] = {
  alto: 150, v: { N: 400, a: 25, b: 40, o: 0 },
  mandos: { o: { min: 0, max: 100, paso: 5, et: 'Los de once que juegan fútbol' } },
  calc: v => { const F = v.N * v.a / 100; return { F, pct: v.o / F * 100, meta: F * v.b / 100 }; },
  dib(v, K, c) {
    const w = v.a / 100 * 280;
    let h = K.t(30, 22, `colegio: ${v.N}`, 's tm', 'start') + K.r(30, 30, 280, 22, 'fc', 3) + K.r(30, 30, w, 22, 'fA', 3) + K.t(30 + w / 2, 46, `${c.F}`, 's');
    h += K.l(30, 52, 30, 92, 'lm d') + K.l(30 + w, 52, 310, 92, 'lm d') + K.t(310, 82, 'los de fútbol, en grande', 's tm', 'end');
    h += K.r(30, 94, 280, 24, 'fA', 3) + K.r(30, 94, Math.min(1, v.o / c.F) * 280, 24, 'fG', 3);
    return h + K.t(170, 140, `${v.o} de ${c.F}: el ${simV(c.pct)} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.o}}{${c.F}} = ${simX(c.pct)}\\%$`,
  dice: (v, c) => (v.o === c.meta ? `El ${v.b} % de los ${c.F} de fútbol son ${c.meta}: se saca del grupo, no del colegio.` : `${v.o} de los ${c.F} de fútbol son el ${simV(c.pct)} %; deben ser el ${v.b} %.`),
};

SIM.modelos['pr-ahorro'] = {
  alto: 160, v: { C: 100, r: 10, n: 0 },
  mandos: { n: { min: 0, max: 5, paso: 1, et: 'Años que pasan' } },
  calc: v => ({ S: v.C * (1 + v.r / 100) ** v.n }),
  dib(v, K, c) {
    let h = K.l(26, 140, 320, 140, 'lm');
    for (let k = 0; k <= v.n; k++) {
      const s = v.C * (1 + v.r / 100) ** k, hh = s * 0.75;
      h += K.r(40 + k * 52, 140 - hh, 32, hh, k === v.n ? 'fg' : 'fa', 3) + K.t(56 + k * 52, 136 - hh, simV(Math.round(s * 10) / 10), 's tm') + K.t(56 + k * 52, 156, `año ${k}`, 's tm');
    }
    return h;
  },
  lee: (v, c) => `$${v.C} \\cdot ${simX(1 + v.r / 100)}^{${v.n}} = ${simX(c.S)}$`,
  dice: (v, c) => (v.n === 0 ? `Hoy hay ${v.C}: mueve los años y mira cuánto crece.` : `En ${v.n} años hay ${simV(c.S)}: un ${simV((c.S / v.C - 1) * 100)} % más. Cada año se gana sobre lo ganado.`),
};

// ═══════════════════════════════════════════════════════ Lección 3 · la obra ═════════════════════════════════════════════════
SIM.modelos['pr-unitario'] = {
  alto: 140, v: { k: 6, P: 21000, n: 1 },
  mandos: { n: { min: 1, max: 10, paso: 1, et: 'Cuadernos' } },
  calc: v => ({ u: v.P / v.k, tot: v.P / v.k * v.n }),
  dib(v, K, c) {
    let h = K.t(20, 22, `${v.k} cuadernos cuestan ${simMil(v.P)}`, 's tm', 'start');
    for (let i = 0; i < v.n; i++) h += K.r(20 + i * 30, 40, 24, 40, i < v.k ? 'fa' : 'fg', 3) + K.l(24 + i * 30, 48, 40 + i * 30, 48, 'lm');
    return h + K.r(90, 98, 160, 30, 'fz', 6) + K.t(170, 118, `${simMil(c.tot)} pesos`, 's');
  },
  lee: (v, c) => `$${v.n} \\cdot ${PRX.texMil(c.u)} = ${PRX.texMil(c.tot)}$`,
  dice: (v, c) => `Uno vale ${simMil(v.P)} ÷ ${v.k} = ${simMil(c.u)}: ${v.n} cuestan ${simMil(c.tot)} pesos.`,
};

SIM.modelos['pr-tabla'] = {
  alto: 160, v: { j: 2, P: 7, n: 0 },
  mandos: { n: { min: 0, max: 10, paso: 1, et: 'Jugos' } },
  calc: v => ({ u: v.P / v.j, tot: v.P / v.j * v.n }),
  dib(v, K, c) {
    const X = n => 40 + n * 26, Y = p => 140 - p * 3.4;
    let h = PRX.ejes(K, 40, 140, 280, 126, 'jugos', 'mil');
    for (let n = 1; n <= 10; n++) h += K.c(X(n), Y(n * c.u), 2.5, n <= v.n ? 'fA' : 'fM');
    h += K.l(X(0), Y(0), X(v.n), Y(c.tot), 'la') + K.l(X(v.n), 140, X(v.n), Y(c.tot), 'lm d');
    return h + K.t(X(v.n), Y(c.tot) - 8, simV(c.tot), 's ta');
  },
  lee: (v, c) => `$${v.n} \\cdot ${simX(c.u)} = ${simX(c.tot)}$`,
  dice: (v, c) => `Un jugo vale ${v.P} ÷ ${v.j} = ${simV(c.u)} mil: ${v.n} jugos valen ${simV(c.tot)} mil.`,
};

SIM.modelos['pr-maquinas'] = {
  alto: 150, v: { u: 5, m: 1, h: 1 },
  mandos: { m: { min: 1, max: 6, paso: 1, et: 'Máquinas' }, h: { min: 1, max: 8, paso: 1, et: 'Horas' } },
  calc: v => ({ p: v.m * v.h * v.u }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < v.m; i++) h += K.r(20 + i * 50, 24, 40, 34, 'fz', 5) + K.c(40 + i * 50, 41, 9, 'fc');
    h += K.t(20, 82, `${v.h} h`, 's tm', 'start') + K.r(30, 96, 280, 18, 'fc', 3) + K.r(30, 96, c.p / 240 * 280, 18, 'fg', 3);
    return h + K.l(30 + 120 / 240 * 280, 90, 30 + 120 / 240 * 280, 120, 'lf d') + K.t(170, 140, `${c.p} piezas`, 's');
  },
  lee: (v, c) => `$${v.m} \\cdot ${v.h} \\cdot ${v.u} = ${c.p}$`,
  dice: (v, c) => `${v.m} máquinas en ${v.h} horas sacan ${c.p} piezas; una máquina saca ${v.u} por hora.`,
};

SIM.modelos['pr-inversa'] = {
  alto: 150, v: { W: 180, q: 6 },
  mandos: { q: { min: 3, max: 30, paso: 3, et: 'Litros por minuto de la llave' } },
  calc: v => ({ t: v.W / v.q }),
  dib(v, K, c) {
    const w = v.q * 8, hh = c.t * 2;
    return K.l(40, 144, 320, 144, 'lm') + K.l(40, 144, 40, 18, 'lm') + K.r(40, 144 - hh, w, hh, 'ag2', 0) + K.t(40 + w / 2, 140 - hh, `${simV(c.t)} min`, 's ta')
      + K.t(316, 136, 'litros por minuto', 's tm', 'end') + K.t(320, 30, `área = ${v.W}`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.q} \\cdot ${simX(c.t)} = ${v.W}$`,
  dice: (v, c) => `A ${v.q} litros por minuto tarda ${simV(c.t)} min: el producto siempre da ${v.W}.`,
};

SIM.modelos['pr-recta'] = {
  alto: 150, v: { u: 1 },
  mandos: { u: { min: 1, max: 6, paso: 1, et: 'Precio de un kilo (mil)' } },
  calc: v => ({ fin: 5 * v.u }),
  dib(v, K, c) {
    const X = k => 40 + k * 52, Y = p => 136 - p * 3.9;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'kilos', 'mil');
    for (let k = 1; k <= 5; k++) h += K.c(X(k), Y(k * v.u), 3, 'fA') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(5), Y(c.fin), 'la gr') + K.t(X(5), Y(c.fin) - 8, `${c.fin}`, 's ta');
  },
  lee: v => `$\\text{precio} = ${v.u} \\cdot \\text{kilos}$`,
  dice: v => `Cada kilo suma ${v.u} mil: la recta sale del cero y sube ${v.u} por cada paso.`,
};

// ═══════════════════════════════════════════════════════ Lección 4 · la carretera ═══════════════════════════════════════════
SIM.modelos['pr-viaje'] = {
  alto: 120, v: { vel: 40, t: 0 },
  mandos: { t: { min: 0, max: 4, paso: 0.25, et: 'Horas de viaje' } },
  calc: v => ({ d: v.vel * v.t }),
  dib(v, K, c) {
    const X = km => 20 + km / 160 * 300;
    let h = K.r(14, 44, 312, 30, 'ag', 4);
    for (let k = 0; k <= 160; k += 20) h += K.l(X(k), 78, X(k), 84, 'lm') + K.t(X(k), 98, k, 's tm');
    return h + K.p([[X(c.d) - 16, 54], [X(c.d) + 12, 54], [X(c.d) + 18, 46], [X(c.d) - 10, 46]], 'fA') + K.t(170, 114, 'kilómetros', 's tm') + K.t(320, 26, `${v.vel} km/h`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.vel} \\cdot ${simX(v.t)} = ${simX(c.d)}\\ \\text{km}$`,
  dice: (v, c) => `En ${simV(v.t)} h a ${v.vel} km/h la lancha lleva ${simV(c.d)} km.`,
};

SIM.modelos['pr-cambio'] = {
  alto: 140, v: { tasa: 4000, d: 0 },
  mandos: { d: { min: 0, max: 60, paso: 5, et: 'Dólares' } },
  calc: v => ({ p: v.d * v.tasa }),
  dib(v, K, c) {
    let h = K.t(20, 22, `1 dólar = ${simMil(v.tasa)} pesos`, 's tm', 'start');
    for (let i = 0; i < v.d / 5; i++) h += K.r(24 + i * 22, 44, 18, 40, 'fa', 2);
    return h + K.r(70, 100, 200, 30, 'fz', 6) + K.t(170, 120, `${simMil(c.p)} pesos`, 's');
  },
  lee: (v, c) => `$${v.d} \\cdot ${PRX.texMil(v.tasa)} = ${PRX.texMil(c.p)}$`,
  dice: (v, c) => `${v.d} dólares son ${simMil(c.p)} pesos: cada dólar vale ${simMil(v.tasa)}.`,
};

SIM.modelos['pr-media'] = {
  alto: 140, v: { d: 240, v1: 80, v2: 40 },
  mandos: { v2: { min: 20, max: 120, paso: 10, et: 'Velocidad del segundo tramo (km/h)' } },
  calc: v => { const t1 = v.d / v.v1, t2 = v.d / v.v2; return { t1, t2, m: 2 * v.d / (t1 + t2) }; },
  dib(v, K, c) {
    return K.t(20, 22, 'horas de cada tramo', 's tm', 'start') + K.r(60, 34, c.t1 * 20, 22, 'fA', 3) + K.t(24, 50, `${v.v1}`, 's', 'start')
      + K.r(60, 66, c.t2 * 20, 22, 'fG', 3) + K.t(24, 82, `${v.v2}`, 's', 'start') + K.t(66 + c.t1 * 20, 50, `${simV(c.t1)} h`, 's tm', 'start')
      + K.t(Math.min(300, 66 + c.t2 * 20), 82, `${simV(c.t2)} h`, 's tm', c.t2 * 20 > 230 ? 'end' : 'start') + K.t(170, 124, `media: ${simV(c.m)} km/h`, 's ta');
  },
  lee: (v, c) => `$\\dfrac{${2 * v.d}}{${simX(c.t1)} + ${simX(c.t2)}} = ${simX(c.m)}$`,
  dice: (v, c) => (v.v2 === v.v1 ? `Los dos tramos a ${v.v1}: la media es ${v.v1} km/h.` : `Tramo 2 en ${simV(c.t2)} h: media de ${simV(c.m)} km/h, no el promedio ${simV((v.v1 + v.v2) / 2)}.`),
};

SIM.modelos['pr-alcance'] = {
  alto: 130, v: { vent: 75, va: 40, vb: 65, t: 0 },
  mandos: { t: { min: 0, max: 6, paso: 0.5, et: 'Horas' } },
  calc: v => { const a = v.vent + v.va * v.t, b = v.vb * v.t; return { a, b, gap: a - b }; },
  dib(v, K, c) {
    const X = km => 20 + Math.min(km, 400) / 400 * 300;
    let h = K.r(14, 40, 312, 50, 'fz', 4) + K.l(20, 65, 320, 65, 'ls d');
    h += K.r(X(c.a) - 12, 46, 24, 12, 'fG', 3) + K.r(X(c.b) - 12, 72, 24, 12, 'fA', 3);
    for (let k = 0; k <= 400; k += 100) h += K.t(X(k), 108, k, 's tm');
    return h + K.t(20, 26, `adelante: ${v.va} km/h`, 's tg', 'start') + K.t(320, 26, `atrás: ${v.vb} km/h`, 's ta', 'end');
  },
  lee: (v, c) => `$${v.vent} - ${v.vb - v.va} \\cdot ${simX(v.t)} = ${simX(c.gap)}$`,
  dice: (v, c) => (simCasi(c.gap, 0) ? `A las ${simV(v.t)} h lo alcanza: ${v.vent} km entre ${v.vb - v.va} por hora.` : c.gap > 0 ? `A las ${simV(v.t)} h le faltan ${simV(c.gap)} km: descuenta ${v.vb - v.va} por hora.` : `Ya lo pasó: va ${simV(-c.gap)} km adelante.`),
};

SIM.modelos['pr-minutos'] = {
  alto: 130, v: { km: 9, h: 2, m: 0 },
  mandos: { m: { min: 0, max: 55, paso: 5, et: 'Minutos de más' } },
  calc: v => { const dec = v.h + v.m / 60; return { dec, vel: v.km / dec }; },
  dib(v, K, c) {
    const a = (90 - v.m * 6) * Math.PI / 180;
    let h = K.c(70, 64, 46, 'fc');
    for (let k = 0; k < 12; k++) { const b = (90 - k * 30) * Math.PI / 180; h += K.l(70 + 40 * Math.cos(b), 64 - 40 * Math.sin(b), 70 + 46 * Math.cos(b), 64 - 46 * Math.sin(b), 'lm'); }
    h += K.sec(70, 64, 34, 90 - v.m * 6, 90, 'ag') + K.l(70, 64, 70 + 38 * Math.cos(a), 64 - 38 * Math.sin(a), 'la gr') + K.c(70, 64, 3, 'fk');
    return h + K.t(220, 44, `${v.h} h ${v.m} min`, 's') + K.t(220, 72, `= ${simV(c.dec)} h`, 's ta') + K.t(220, 104, `${simV(c.vel)} km/h`, 's tg');
  },
  lee: (v, c) => `$${v.h} + \\tfrac{${v.m}}{60} = ${simX(c.dec)}\\ \\text{h}$`,
  dice: (v, c) => `${v.h} h ${v.m} min son ${simV(c.dec)} h: ${v.km} km en ese tiempo dan ${simV(c.vel)} km/h.`,
};

SIM.modelos['pr-grafica'] = {
  alto: 150, v: { vel: 20 },
  mandos: { vel: { min: 20, max: 100, paso: 10, et: 'Velocidad (km/h)' } },
  calc: v => ({ fin: 4 * v.vel }),
  dib(v, K, c) {
    const X = h => 40 + h * 65, Y = km => 136 - km * 0.3;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 136, X(k), 140, 'lm') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(4), Y(c.fin), 'la gr') + K.t(X(4) - 4, Y(c.fin) - 6, `${c.fin} km`, 's ta', 'end');
  },
  lee: v => `$\\text{pendiente} = ${v.vel}\\ \\text{km/h}$`,
  dice: v => `A ${v.vel} km/h la recta sube ${v.vel} km por cada hora: más rápido, más empinada.`,
};

// La persecución en la gráfica distancia–tiempo: el camión sale con ventaja y el carro del cero; se cruzan donde lo alcanza.
SIM.modelos['pr-persigue'] = {
  alto: 170, v: { vent: 30, va: 40, vb: 20, T: 3, c: 1, a: 1, m: 1, x: 1, s: 0 },
  mandos: { vb: { min: 20, max: 100, paso: 5, et: 'Velocidad del carro (km/h)' } },
  calc: v => { const km = v.vent + v.va * v.T; return { km, t: v.vb > v.va ? v.vent / (v.vb - v.va) : Infinity, junto: simCasi(v.vb * v.T, km) }; },
  dib(v, K, c) {
    const X = h => 40 + h * 66, Y = km => 146 - km / 300 * 128, fin = Math.min(4, 300 / v.vb);
    let h = PRX.ejes(K, 40, 146, 280, 132, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 146, X(k), 150, 'lm') + (k < 4 ? K.t(X(k), 162, k, 's tm') : '');   // el 4 queda bajo el rótulo «horas»
    for (let km = 100; km <= 300; km += 100) h += K.l(36, Y(km), 40, Y(km), 'lm') + K.t(34, Y(km) + 4, km, 's tm', 'end');
    if (v.c) h += K.l(X(0), Y(v.vent), X(4), Y(v.vent + 4 * v.va), 'lg gr') + K.t(X(0) + 6, Y(v.vent + v.va * 0.7) - 15, 'camión', 's tg', 'start');
    if (v.m) h += K.l(X(v.T), 146, X(v.T), Y(c.km), 'lm d') + K.c(X(v.T), Y(c.km), 4, 'fG') + K.t(X(v.T) - 8, Y(c.km) - 8, `${c.km} km`, 's tg', 'end');
    if (v.a) h += K.l(X(0), Y(0), X(fin), Y(v.vb * fin), 'la gr') + K.t(X(fin) - 4, Y(v.vb * fin) + 17, v.s ? `carro: ${v.vb} km/h` : 'carro', 's ta', 'end');
    if (v.x && c.t <= 4) h += K.c(X(c.t), Y(v.vb * c.t), 6, 'fo') + K.t(X(c.t), Y(v.vb * c.t) - 12, 'lo alcanza', 's to');
    return h;
  },
  lee: (v, c) => `$${v.vent} + ${v.va} \\cdot ${v.T} = ${c.km}$, carro: $${v.vb} \\cdot ${v.T} = ${v.vb * v.T}$`,
  dice: (v, c) => (c.junto ? `A las ${v.T} h los dos están en el km ${c.km}: las rectas se cruzan ahí.`
    : v.vb * v.T < c.km ? `A las ${v.T} h el carro va en ${v.vb * v.T} km y el camión en ${c.km}: le falta.` : `A las ${v.T} h el carro ya va en ${v.vb * v.T} km: lo pasó antes de esa hora.`),
};

// Dos llaves a la vez: el tanque partido en cuadritos; cada hora A llena los suyos y B los suyos, y se suman.
const prMcd = (a, b) => (b ? prMcd(b, a % b) : a);
SIM.modelos['pr-llaves'] = {
  alto: 160, v: { a: 10, b: 15, h: 0, s: 1, f: 0 },
  mandos: { h: { min: 0, max: 8, paso: 1, et: 'Horas abiertas las dos' } },
  calc: v => { const N = v.a * v.b / prMcd(v.a, v.b), pa = N / v.a, pb = N / v.b, echan = (pa + pb) * v.h; return { N, pa, pb, echan, llenos: Math.min(N, echan) }; },
  dib(v, K, c) {
    const cols = c.N <= 12 ? c.N : 10, filas = Math.ceil(c.N / cols), u = Math.min(26, 220 / cols), x0 = 170 - cols * u / 2, base = 132;
    let h = K.t(20, 18, `A sola: ${v.a} h`, 's ta', 'start') + K.t(320, 18, `B sola: ${v.b} h`, 's tg', 'end');
    if (!v.s) h += K.r(x0, base - filas * u, cols * u, filas * u, 'fc', 3);
    else for (let i = 0; i < c.N; i++) {
      const hora = i % (c.pa + c.pb), cls = i >= c.llenos ? 'fc' : hora < c.pa ? 'fA' : 'fG';
      h += K.r(x0 + (i % cols) * u, base - (Math.floor(i / cols) + 1) * u, u - 2, u - 2, cls, 2);
    }
    if (v.f) h += K.t(170, 38, `juntas: ${c.N / (c.pa + c.pb)} h, no ${v.a + v.b} h`, 's to');
    return h + K.t(170, 152, v.s ? `${Math.round(v.h)} h: ${Math.round(c.llenos)} de ${c.N} cuadritos${c.echan > c.N ? ', se rebosa' : ''}` : 'el tanque', 's');
  },
  lee: (v, c) => `$\\tfrac{1}{${v.a}} + \\tfrac{1}{${v.b}} = \\tfrac{${c.pa}}{${c.N}} + \\tfrac{${c.pb}}{${c.N}} = \\tfrac{${c.pa + c.pb}}{${c.N}}$`,
  dice: (v, c) => (v.h === 0 ? `Cada hora A llena ${c.pa} de ${c.N} cuadritos y B, ${c.pb}. Pasa las horas.`
    : c.echan > c.N ? `En ${v.h} h echarían ${c.echan} cuadritos y el tanque tiene ${c.N}: se rebosó.`
      : c.echan === c.N ? `En ${v.h} h llenan los ${c.N} cuadritos: el tanque entero.` : `En ${v.h} h llevan ${c.llenos} de ${c.N} cuadritos: falta.`),
};

// La pintura de una pared ampliada: la pequeña (2 cuadros) gasta 1 tarro; la grande se mide por cuántas pequeñas caben.
const prPared = (v0, K) => {
  const v = { ...v0, w: Math.round(v0.w), h: Math.round(v0.h) };
  const u = 20, cols = 2 * v.w, x0 = 120, base = 140;
  let h = K.t(46, 22, 'pequeña', 's tm') + K.t(46, base + 18, '1 tarro', 's tg');
  for (let i = 0; i < 2; i++) h += K.r(26 + i * u, base - u, u - 2, u - 2, 'fa', 2);
  for (let i = 0; i < cols; i++) for (let j = 0; j < v.h; j++) h += K.r(x0 + i * u, base - (j + 1) * u, u - 2, u - 2, (Math.floor(i / 2) + j * v.w) % 2 ? 'fA' : 'fa', 2);
  h += K.t(x0 + cols * u / 2, 22, 'grande', 's tm') + K.t(x0 + cols * u / 2, base + 18, `ancho × ${v.w}`, 's ta') + K.t(x0 + cols * u + 8, base - v.h * u / 2 + 4, `alto × ${v.h}`, 's ta', 'start');
  if (v.t) { for (let k = 0; k < v.w * v.h; k++) h += K.r(278 + (k % 2) * 22, 34 + Math.floor(k / 2) * 26, 16, 20, 'fG', 3); h += K.t(298, 104, `${v.w * v.h} tarros`, 's tg'); }
  return h;
};

// Un capítulo nuevo detrás de otro de una lección ya detallada: los pasos de los capítulos siguientes corren un número.
const prCapitulo = (id, tras, titulo, pasos) => {
  const L = EXPLORA[id], c = L ? L.caps.indexOf(tras) : -1;
  if (c < 0) return void XP_CAMBIA_FALLA.push(`${id} no tiene el capítulo «${tras}»`);
  L.caps.splice(c + 1, 0, titulo);
  L.pasos = L.pasos.map(p => (p.cap > c ? { ...p, cap: p.cap + 1 } : p));
  const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
  L.pasos.splice(fin + 1, 0, ...pasos.map(p => ({ ...p, cap: c + 1 })));
  if (XP_DETALLE[id]) XP_DETALLE[id] = L.caps.length;
};

// ═══════════════════════════════════════════════════════ los cambios a cada explicación ══════════════════════════════════════
xpCambia('icf-ma-proporcion-1', {
  'Simplifica cada pareja': {
    ...simHaz('pr-grupos', 'En **Fracciones con barras** viste que 12/18 y 2/3 son la misma barra. Aquí igual: busca el grupo más grande que parte **12 : 18** exacto.', { mueve: ['g'], hasta: (c, v) => v.g === 6, sol: { g: 6 } }, 'Una razón se simplifica partiendo las dos cantidades en grupos iguales, como una fracción.'),
    conecta: 'icf-ma-base-2' },
  'En un salón hay 12 niñas': simHaz('pr-receta', 'Una receta lleva **2** tazas de harina por **3** de leche. Hazla para **8** tazas de harina y mira qué cambia y qué no.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Si multiplicas la receta, ¿qué se mantiene igual?', ops: ['La diferencia entre leche y harina', 'La razón harina : leche', 'Las dos cosas'], bien: 1, porque: 'La diferencia creció de 1 a 4 tazas; la razón siguió en 2 : 3.' } },
    'Multiplicar las dos cantidades cambia la diferencia, pero conserva la razón.'),
  'Mueve el punto y escribe': simHaz('pr-cinta', 'Multiplicar por 100 corre el punto dos lugares. Estira la cinta hasta **2.5 m** y mira los centímetros.', { mueve: ['m'], hasta: (c, v) => v.m === 2.5, sol: { m: 2.5 } }, 'Por 10, por 100 o por 1 000: el punto corre a la derecha tantos lugares como ceros.'),
  'Pasa **3.5 m**': simHaz('pr-cinta', 'El cartógrafo mide con una cinta. Estírala hasta que marque **350 cm** y mira cuántos metros son.', { mueve: ['m'], hasta: (c, v) => v.m === 3.5, sol: { m: 3.5 } }, 'Un metro tiene 100 cm: de metros a centímetros se multiplica por 100.'),
  'Reparte 60 en razón 1 : 4': simHaz('pr-reparto', 'Reparte **60** en razón **1 : 4**: pon el corte de la barra.', { v: { a: 1, b: 4, T: 60, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 12, sol: { c: 12 } }, 'Para repartir en razón a : b se cuentan a + b partes iguales y se halla cuánto vale una.'),
  'Una limonada lleva **6** vasos': simHaz('pr-reparto', 'Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos. Corta: agua a la izquierda.', { v: { a: 6, b: 5, T: 55, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 30, sol: { c: 30 },
    predice: { q: 'Con 55 vasos en razón 6 : 5, cada parte vale…', ops: ['5 vasos', '11 vasos', '6 vasos'], bien: 0, porque: 'Son 6 + 5 = 11 partes iguales: 55 ÷ 11 = 5 vasos cada una, y el agua lleva 6 partes.' } }, 'Con el total se cuentan las partes: 55 entre 11 partes da 5 por parte.'),
  'Se reparten **70** kilómetros': simHaz('pr-reparto', 'Con tres partes el primer corte separa una de las otras dos. Reparte **70** en **2 : 3 : 5**: la primera contra las demás va **2 : 8**.', { v: { a: 2, b: 8, T: 70, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 14, sol: { c: 14 },
    predice: { q: 'Para repartir 70 en razón 2 : 3 : 5, una parte vale…', ops: ['7', '35', '10'], bien: 0, porque: 'Son 2 + 3 + 5 = 10 partes iguales: cada una vale 70 ÷ 10 = 7.' } }, 'Con tres partes se cuentan todas (2 + 3 + 5 = 10) y cada corte cae en múltiplos de una parte.'),
  '**Fer** puso **20** mil': simHaz('pr-receta', 'La receta va **2** de harina por **3** de leche. Ya echaste **10** tazas de harina: multiplica la receta hasta igualarlas y lee la leche.', { mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 } }, 'Si conoces una parte, cuentas cuántas veces cabe su número de la razón y multiplicas las otras.'),
  'Plano 1 : 50': simHaz('pr-plano', 'Plano a escala **1 : 50**. Una puerta mide **2 m** de alto: dibújala con su altura en el plano.', { mueve: ['cm'], hasta: (c, v) => v.cm === 4, sol: { cm: 4 } }, 'En escala 1 : 50, cada centímetro del plano son 50 cm de verdad: medio metro.'),
  'Escala **1 : 40 000**': simHaz('pr-plano', 'Otro plano, ahora a escala **1 : 25**. La misma puerta de **2 m**: dibújala con su altura en este plano.', { v: { esc: 25, real: 200, cm: 0 }, mueve: ['cm'], hasta: (c, v) => v.cm === 8, sol: { cm: 8 } }, 'Medida real = medida del dibujo × la escala; al revés se divide: 200 ÷ 25 = 8 cm.'),
  'Resuelve sin caer en las trampas': simHaz('pr-reparto', 'La trampa: dividir entre uno de los números. Reparte **45** en razón **4 : 5**, sin dividir entre 4 ni entre 5.', { v: { a: 4, b: 5, T: 45, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 20, sol: { c: 20 }, predice: { q: 'Para repartir 45 en razón 4 : 5, primero…', ops: ['45 ÷ 4', '45 ÷ 9', '45 ÷ 5'], bien: 1, porque: 'Son 4 + 5 = 9 partes iguales: cada una vale 5.' } }, 'En un reparto se divide entre la suma de las partes, nunca entre una sola.'),
  $: { ...simHaz('pr-maqueta', 'Lo que sigue: en **Cuadrado y raíz** el área crece con el cuadrado. Triplica el lado de la baldosa y mira cuántas veces crece su área.',
    { mueve: ['k'], hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: 'Si cada lado de una baldosa se triplica, su área…', ops: ['se triplica', 'se multiplica por 9', 'crece 3 unidades'], bien: 1, porque: 'Caben 3 filas de 3 baldosas: el área se multiplica por 3 × 3 = 9.' } },
    'Si cada medida se multiplica por k, el área se multiplica por k · k.'), prepara: 'icf-ma-potencias-1' },
});

xpCambia('icf-ma-proporcion-2', {
  'Escribe el **40 %**': { ...simHaz('pr-cien', 'En **Decimales y el porcentaje como factor** el 40 % ya era 0.4. Pinta el **40 %** de la cuadrícula y mira sus tres escrituras.', { mueve: ['p'], hasta: (c, v) => v.p === 40, sol: { p: 40 } }, 'Un porcentaje es una razón contra 100: 40 % = 40/100 = 0.4.'), conecta: 'icf-ma-base-3' },
  'Pon las **cuatro** piezas': simHaz('pr-piezas', 'Arma el **13 %** de **900** con piezas del 10 % y del 1 %.', { mueve: ['d', 'u'], hasta: c => c.pct === 13, sol: { d: 1, u: 3 } }, 'El 10 % y el 1 % se sacan corriendo el punto; con ellos se arma cualquier porcentaje.'),
  'Nueve son el 30 %': simHaz('pr-total', '**9** son el **30 %** de un grupo. Mueve el total hasta que su 30 % sea justo 9.', { mueve: ['T'], hasta: (c, v) => v.T === 30, sol: { T: 30 } }, 'Si 9 son el 30 %, el 10 % es 3 y el total, 10 veces 3.'),
  '**22** niños son el **55 %**': simHaz('pr-total', '**18** son el **45 %** de un grupo. Mueve el total hasta que su 45 % sea justo 18.', { v: { parte: 18, pct: 45, T: 10 }, mueve: ['T'], hasta: (c, v) => v.T === 40, sol: { T: 40 } }, 'Para el total, la parte se divide entre el porcentaje escrito como decimal: 18 ÷ 0.45 = 40.'),
  'Escribe el factor que corresponde': simHaz('pr-factor', 'Una camisa de **50** mil **baja 20 %**. Busca el factor que deja el precio nuevo.',
    { mueve: ['f'], hasta: (c, v) => simCasi(v.f, 0.8), sol: { f: 0.8 }, predice: { q: 'Bajar 20 % es multiplicar por…', ops: ['0.2', '0.8', '1.2'], bien: 1, porque: 'Queda el 80 % del precio: el factor es 0.8, no 0.2.' } },
    'Bajar un porcentaje es multiplicar por 1 menos ese porcentaje; subirlo, por 1 más.'),
  'En un colegio de 400': simHaz('pr-cortes', 'En un colegio de **400**, el **25 %** juega fútbol y, de esos, el **40 %** es de once. Pon cuántos son de once.',
    { mueve: ['o'], hasta: (c, v) => v.o === 40, sol: { o: 40 }, predice: { q: 'El 40 %, ¿de quiénes se saca?', ops: ['De los 400 del colegio', 'De los que juegan fútbol', 'De los que no juegan fútbol'], bien: 1, porque: 'Se saca del grupo de fútbol: el 40 % de 100 son 40, no 160.' } },
    'Un porcentaje de un porcentaje se saca del grupo que quedó, no del total.'),
  'Un mueble de **400** mil': simHaz('pr-factor', 'Ya rebajado, un pedido queda en **60** mil y el envío le suma **15 %**. Busca el factor que da el precio final.', { v: { P: 60, f: 1 }, mueve: ['f'], hasta: (c, v) => simCasi(v.f, 1.15), sol: { f: 1.15 } }, 'Cada cambio se aplica sobre el precio que dejó el anterior: el envío multiplica el rebajado por 1.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-cortes', 'La trampa: sacar el segundo porcentaje del total. En un colegio de **200**, la mitad juega fútbol y de esos el **30 %** es de once.', { v: { N: 200, a: 50, b: 30, o: 0 }, mueve: ['o'], hasta: (c, v) => v.o === 30, sol: { o: 30 } }, 'El 30 % se saca de los 100 que juegan, no de los 200: son 30.'),
  $: { ...simHaz('pr-ahorro', 'Lo que sigue: en **finanzas** el interés de cada año se gana sobre lo ya ganado. Mueve los años de un ahorro al **10 %** hasta dos.',
    { mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: 'Con 10 % cada año, en dos años el ahorro crece…', ops: ['20 %', '21 %', '19 %'], bien: 1, porque: 'El segundo 10 % se saca de 110: crece 21 %.' } },
    'Dos aumentos seguidos se multiplican: 1.1 · 1.1 = 1.21.'), prepara: 'icf-ma-finanzas-1' },
});

xpCambia('icf-ma-proporcion-3', {
  '6 cuadernos cuestan 21 000': { ...simHaz('pr-unitario', 'Como en **Razones y escalas**, todo sale de cuánto vale **una** parte. **6** cuadernos cuestan **21 000**: lleva la pila a **10**.',
    { mueve: ['n'], hasta: (c, v) => v.n === 10, sol: { n: 10 }, predice: { q: 'Si 6 cuadernos cuestan 21 000, 10 cuestan…', ops: ['25 000: son 4 más', '35 000', 'Más de 40 000'], bien: 1, porque: 'Uno vale 3 500 y 10 valen 35 000: se multiplica, no se suma la diferencia.' } },
    'En una directa se halla lo que vale uno y se multiplica.'), conecta: 'icf-ma-proporcion-1' },
  '**8** litros de pintura': simHaz('pr-unitario', '**4** cuadernos cuestan **10 000**. Uno sale con punto en miles: lleva la pila a **6**.', { v: { k: 4, P: 10000, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'El valor de uno puede tener punto: 2.5 mil son 2 500 pesos.'),
  '3 boletas cuestan 24 mil': simHaz('pr-tabla', '**3** jugos cuestan **12** mil. Mueve los jugos hasta **7** y mira la recta.', { v: { j: 3, P: 12, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 7, sol: { n: 7 } }, 'Si una crece, la otra crece en la misma razón: el doble de jugos, el doble de precio.'),
  'Los jugos tienen precio fijo': simHaz('pr-tabla', '**2** jugos cuestan **7** mil. Mueve los jugos hasta los que se pagan con **21** mil.', { mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'Con precio fijo, cada jugo suma lo mismo: los puntos quedan en una recta que sale del cero.'),
  '5 vacas en 2 días': simHaz('pr-maquinas', 'Una máquina saca **5** piezas por hora. Con **3** máquinas, ¿cuántas horas para **120** piezas?', { mueve: ['m', 'h'], hasta: (c, v) => v.m === 3 && c.p === 120, sol: { m: 3, h: 8 } }, 'Con tres cantidades se baja a lo que hace una máquina en una hora.'),
  '**4** recolectores llenan': simHaz('pr-maquinas', 'Una máquina saca **4** piezas por hora. Pon **5** máquinas y busca las horas para **120** piezas.', { v: { u: 4, m: 1, h: 1 }, mueve: ['m', 'h'], hasta: (c, v) => v.m === 5 && c.p === 120, sol: { m: 5, h: 6 } }, 'Del equipo se baja a uno en una hora y de ahí se sube al tiempo pedido.'),
  'Una llave de **12** litros por minuto': simHaz('pr-inversa', 'Un tanque de **180** litros. Busca la llave que lo llena en **10** minutos.',
    { mueve: ['q'], hasta: (c, v) => v.q === 18, sol: { q: 18 }, predice: { q: 'Si la llave echa el doble de litros por minuto, el tiempo…', ops: ['se duplica', 'se vuelve la mitad', 'no cambia'], bien: 1, porque: 'El producto no cambia: el doble de caudal, la mitad de tiempo.' } },
    'En una inversa el producto no cambia: el rectángulo cambia de forma, no de área.'),
  'Resuelve sin caer en las trampas': simHaz('pr-inversa', 'La trampa: tratar una inversa como directa. Un tanque de **240** litros: busca la llave que lo llena en **20** minutos.', { v: { W: 240, q: 6 }, mueve: ['q'], hasta: (c, v) => v.q === 12, sol: { q: 12 }, predice: { q: 'Con 6 L/min tarda 40 min. Con 12 L/min tardará…', ops: ['80 min', '20 min', '46 min'], bien: 1, porque: 'Es inversa: el doble de caudal, la mitad de tiempo.' } }, 'Antes de la cuenta se pregunta: si una sube, ¿la otra sube o baja?'),
  'Es una proporción **directa**': simHaz('pr-tabla', '**5** jugos cuestan **20** mil. Mueve los jugos hasta **8**: es la x de la regla de tres.', { v: { j: 5, P: 20, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 8, sol: { n: 8 } }, 'En la directa, x = 8 · 20 ÷ 5: se multiplica en cruz y se divide por el que queda.'),
  $: { ...simHaz('pr-recta', 'Lo que sigue: en **Pendiente**, una directa es una recta que sale del cero y su inclinación es el valor de uno. Sube el precio del kilo a **4** mil.',
    { mueve: ['u'], hasta: (c, v) => v.u === 4, sol: { u: 4 }, predice: { q: 'Si el kilo sube de precio, la recta de precios…', ops: ['se empina más', 'se corre hacia arriba sin girar', 'no cambia'], bien: 0, porque: 'Sigue saliendo del cero, pero cada kilo suma más: se empina.' } },
    'El valor de uno es la inclinación de la recta de una proporción directa.'), prepara: 'icf-ma-lineal-1' },
});

xpCambia('icf-ma-proporcion-4', {
  'Una lancha va a **40 km/h**': { ...simHaz('pr-viaje', 'Como en la **Regla de tres**, distancia y tiempo son directas si la velocidad no cambia. Mueve el reloj hasta que la lancha lleve **100 km**.',
    { mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Distancia = velocidad × tiempo: a 40 km/h, cada hora suma 40 km.'), conecta: 'icf-ma-proporcion-3' },
  'Un ciclista hace 36 km': simHaz('pr-viaje', 'Una tasa dice cuánto por cada uno. La lancha lenta va a **20** km por cada hora: mueve el reloj hasta que lleve **30 km**.', { v: { vel: 20, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 1.5, sol: { t: 1.5 } }, 'Una tasa compara dos magnitudes distintas: kilómetros por cada hora, pesos por cada kilo.'),
  '40 dólares son 160 000': simHaz('pr-cambio', '**40** dólares son **160 000** pesos. ¿Cuántos dólares son **100 000** pesos? Mueve la pila de billetes.', { mueve: ['d'], hasta: (c, v) => v.d === 25, sol: { d: 25 } }, 'Primero la tasa, lo que vale un dólar; luego se divide o se multiplica por ella.'),
  'Un bus recorre 100 km a 80': simHaz('pr-viaje', 'Ahora va a **60** km/h. Mueve el reloj hasta que lleve **150 km** y mira el tiempo con punto.', { v: { vel: 60, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Tiempo = distancia ÷ velocidad: 150 ÷ 60 = 2.5 h, que son 2 horas y media.'),
  'Dos tramos de **240** km': simHaz('pr-media', 'Dos tramos de **240** km: el primero a **80** km/h. Pon el segundo a **120** y mira la velocidad media.',
    { mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La velocidad media será el promedio de 80 y 120?', ops: ['Sí, 100 km/h', 'No, menos de 100', 'No, más de 100'], bien: 1, porque: 'Se pasa más tiempo en el tramo lento: la media es 96 km/h.' } },
    'La velocidad media es toda la distancia entre todo el tiempo.'),
  'Uno va a 40 y otro lo sigue a 65': simHaz('pr-alcance', 'Uno va a **40** km/h con **75** km de ventaja y otro lo sigue a **65**. Mueve el reloj hasta el alcance.',
    { mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 3 }, predice: { q: 'Cada hora, el de atrás descuenta…', ops: ['65 km', '25 km', '105 km'], bien: 1, porque: 'Detrás, las velocidades se restan: 65 − 40 = 25 km por hora.' } },
    'Para alcanzar, la ventaja se divide entre la diferencia de velocidades.'),
  'Una bicicleta sale a **18** km/h': simHaz('pr-alcance', 'Un camión sale a **20** km/h y, cuando ya lleva **30** km, sale una moto a **50**. Mueve el reloj hasta que lo alcance.', { v: { vent: 30, va: 20, vb: 50, t: 0 }, mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 1 } }, 'Salir más tarde es dar ventaja: los kilómetros que ya lleva el primero se descuentan con la diferencia.'),
  'Una llave echa 12 litros por minuto': simHaz('pr-minutos', 'Una caminata de **6** km dura 1 hora y unos minutos. Pon **30** minutos y mira la hora con punto y la velocidad en km/h.', { v: { km: 6, h: 1, m: 0 }, mueve: ['m'], hasta: (c, v) => v.m === 30, sol: { m: 30 } }, 'Antes de dividir, las dos unidades deben casar: 30 minutos son 0.5 h.'),
  'Supón que un dólar vale **4 100**': simHaz('pr-cambio', 'Si un dólar vale **3 800** pesos, ¿cuántos dólares compras con **57 000**? Mueve la pila de billetes.', { v: { tasa: 3800, d: 0 }, mueve: ['d'], hasta: (c, v) => v.d === 15, sol: { d: 15 } }, 'De pesos a dólares se divide entre la tasa; de dólares a pesos se multiplica.'),
  'Una caminata de **9** km': simHaz('pr-minutos', 'Una caminata de **9** km dura 2 horas y 15 minutos. Pon los minutos y mira la hora con punto y la velocidad.', { mueve: ['m'], hasta: (c, v) => v.m === 15, sol: { m: 15 } }, '15 minutos son un cuarto de hora: 0.25, no 0.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-media', 'La trampa: promediar velocidades. Dos tramos de **90** km: el primero a **40** km/h. Pon el segundo a **120**.', { v: { d: 90, v1: 40, v2: 40 }, mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La media será 80, el promedio de 40 y 120?', ops: ['Sí, 80 km/h', 'No, menos de 80', 'No, más de 80'], bien: 1, porque: 'El tramo lento dura 2.25 h y el rápido 0.75 h: la media es 60.' } }, 'La velocidad media se saca con la distancia total y el tiempo total.'),
  $: { ...simHaz('pr-grafica', 'Lo que sigue: en **Pendiente** la velocidad es la inclinación de la recta distancia–tiempo. Sube la velocidad a **80** km/h.',
    { mueve: ['vel'], hasta: (c, v) => v.vel === 80, sol: { vel: 80 }, predice: { q: 'Un carro más rápido deja en la gráfica una recta…', ops: ['más empinada', 'más plana', 'igual'], bien: 0, porque: 'En cada hora sube más kilómetros: la recta se empina.' } },
    'La velocidad es la pendiente de la recta distancia–tiempo.'), prepara: 'icf-ma-lineal-1' },
});

// Lo que los ejercicios piden y la explicación aún no enseñaba en su sitio: el área al ampliar (maqueta-pintura), la persecución
// en la gráfica (grafica-persecucion) y sumar lo que llena cada llave en una hora (llaves-juntas y la evaluación).
prCapitulo('icf-ma-proporcion-1', 'Paso a paso: del mapa a los kilómetros', 'Escala y área', [
  xpMira('dibujo', 'Cuando un dibujo se amplía, ¿cuánta **pintura** más gasta? La pintura cubre el **área**, y el área no crece igual que el lado.',
    { dib: prPared, v: { w: 1, h: 1, t: 0 }, alto: 170 }, [
      ['Una pared pequeña de dos cuadros se pinta con un tarro. Vamos a copiarla en grande.', {}],
      ['Si solo el ancho crece al doble, caben dos paredes pequeñas: dos tarros.', { w: 2 }],
      ['Pero en una ampliación crecen las dos medidas: el doble de ancho y el doble de alto.', { h: 2 }],
      ['Ahora caben dos filas de dos paredes pequeñas: son cuatro, no dos.', { t: 1 }, '$2 \\cdot 2 = 4$'],
      ['La pintura cubre el área, así que crece dos por dos: cuatro tarros.', {}, '$1 \\cdot 2^2 = 4$'],
    ], 'Si cada medida se multiplica por k, el área (y la pintura que la cubre) se multiplica por k · k.'),
  simHaz('pr-maqueta', '**Tu turno.** Una baldosa se amplía hasta que su **área** es **16** veces mayor. Mueve cuántas veces crece cada lado.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Para que el área crezca 16 veces, cada lado crece…', ops: ['16 veces', '8 veces', '4 veces'], bien: 2, porque: 'Caben 4 filas de 4 baldosas: el lado crece 4 veces y el área 4 · 4 = 16.' } },
    'Área 16 veces mayor: el lado crece 4 veces, porque 4 · 4 = 16.'),
]);
xpCambia('icf-ma-proporcion-4', {
  'Hay **120 km** de ventaja': viejo => [viejo,
    simMira('pr-persigue', 'La persecución también se **dibuja**: el tiempo va abajo, los kilómetros a la izquierda y cada vehículo es una **recta**.',
      { vent: 30, va: 40, vb: 50, T: 3, c: 0, a: 0, m: 0, x: 0, s: 0 }, [
        ['El tiempo va abajo, en horas, y la distancia a la izquierda, en kilómetros.', {}],
        ['El camión lleva 30 km de ventaja: su recta arranca en el 30 y sube 40 por hora.', { c: 1 }],
        ['A las 3 horas el camión va en 30 más 3 por 40: 150 km.', { m: 1 }, '$30 + 3 \\cdot 40 = 150$'],
        ['El carro sale del cero. Para alcanzarlo a las 3 h, su recta debe llegar a ese punto.', { a: 1 }],
        ['Donde las dos rectas se cruzan, los dos están en el mismo kilómetro a la misma hora.', { x: 1 }],
        ['La inclinación del carro es su velocidad: 150 entre 3, 50 km por cada hora.', { s: 1 }, '$150 \\div 3 = 50$'],
      ], 'En la gráfica distancia–tiempo, alcanzar es cruzarse; la velocidad es lo que sube la recta en una hora.'),
    simHaz('pr-persigue', '**Tu turno.** Un camión lleva **40 km** de ventaja a **50** km/h. Sube la velocidad del carro hasta que su recta corte la del camión a las **2** h.',
      { v: { vent: 40, va: 50, vb: 20, T: 2, c: 1, a: 1, m: 1, x: 1, s: 1 }, mueve: ['vb'], hasta: c => c.junto, sol: { vb: 70 } },
      'La recta del carro pasa por el punto del camión: 40 + 2 · 50 = 140 km, y 140 ÷ 2 = 70 km/h.')],
});
prCapitulo('icf-ma-proporcion-4', 'Paso a paso: salir más tarde', 'Trabajar juntas: sumar lo de una hora', [
  simMira('pr-llaves', 'Dos llaves llenan un tanque. Para saber cuánto tardan **juntas** no se suman las horas: se suma la **parte** del tanque que llena cada una en **una hora**.',
    { a: 10, b: 15, h: 0, s: 0, f: 0 }, [
      ['La llave A sola llena el tanque en 10 horas y la B sola, en 15. ¿Y abiertas las dos?', {}],
      ['Partimos el tanque en 30 cuadritos iguales, porque 30 se divide entre 10 y entre 15.', { s: 1 }],
      ['En una hora A llena la décima parte, 3 cuadritos, y B la quinceava parte, 2.', { h: 1 }, '$30 \\div 10 = 3,\\ 30 \\div 15 = 2$'],
      ['Juntas, en una hora llenan 3 más 2: 5 de 30, la sexta parte del tanque.', {}, '$\\tfrac{1}{10} + \\tfrac{1}{15} = \\tfrac{5}{30} = \\tfrac{1}{6}$'],
      ['Cada hora suman otros 5 cuadritos. A las 6 horas hay 30: el tanque está lleno.', { h: 6 }, '$30 \\div 5 = 6$'],
      ['Juntas tardan 6 horas, menos que la más rápida sola. Se suman las partes, no las horas.', { f: 1 }],
    ], 'Juntas llenan en una hora la suma de lo que llena cada una; el tanque entero tarda 1 entre esa suma.'),
  simHaz('pr-llaves', '**Tu turno.** Una llave sola llena un tanque en **3** horas y otra en **6**. Pasa las horas hasta que, abiertas las dos, quede lleno.',
    { v: { a: 3, b: 6, h: 0, s: 1, f: 0 }, mueve: ['h'], hasta: (c, v) => v.h === 2, sol: { h: 2 },
      predice: { q: 'Abiertas las dos, ¿cuánto tardan?', ops: ['9 horas: 3 + 6', 'Menos de 3 horas', '4.5 horas: el promedio'], bien: 1, porque: 'En una hora llenan 1/3 + 1/6 = 1/2 del tanque: tardan 2 horas.' } },
    'En una hora llenan $\\tfrac13 + \\tfrac16 = \\tfrac12$ del tanque: el tanque entero, en 2 horas.'),
]);

// «Así lo pregunta el examen»: la figura del problema en la hoja (figura.dib(K, n)), con las piezas de las escenas del mundo. Muestra
// los datos del enunciado; en la muestra, `fig` en un momento resalta el dato del que habla. En «Tu turno» no delata la opción.
const PRF = (() => {
  const gente = (K, x, y, cls = 'fA') => K.c(x, y - 15, 4, cls) + K.r(x - 4, y - 10, 8, 10, cls, 3);
  const carro = (K, x, y, cls = 'fA') => K.r(x - 15, y - 9, 30, 10, cls, 3) + K.r(x - 8, y - 15, 16, 7, cls, 3) + K.c(x - 8, y + 2, 3.5, 'fk') + K.c(x + 8, y + 2, 3.5, 'fk');
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 26, '') + K.p([[x, y - 26], [x + 15, y - 21], [x, y - 15]], cls);
  const regla = (K, X, y, n) => { let s = K.l(X(0), y, X(n), y, 'lm'); for (let c = 0; c <= n; c++) s += K.l(X(c), y - 6, X(c), y, 'lm') + K.t(X(c), y + 15, c, 's tm'); return s + K.t(X(n) + 10, y + 15, 'cm', 's tm', 'start'); };
  // Lección 1, muestra: dos parques en el mapa, la regla y la escala. 1 · un centímetro del mapa; 2 · la escalera de unidades.
  const mapa = (K, n) => {
    const X = c => 52 + c * 38;
    let s = K.r(8, 6, 324, 122, 'fc', 6) + K.pl([[184, 8], [174, 40], [190, 70], [182, 90]], 'la d') + K.t(22, 28, 'escala 1 : 20 000', 's ta', 'start');
    s += K.l(X(0), 70, X(6), 70, 'lm d') + [0, 6].map(c => K.c(X(c), 70, 9, 'fG') + K.t(X(c), 52, 'parque', 's tg')).join('');
    s += regla(K, X, 104, 6);
    if (n === 1) s += K.l(X(0), 99, X(1), 99, 'la gr') + K.t(170, 150, '1 cm del mapa = 20 000 cm de verdad', 's ta');
    if (n === 2) s += K.t(60, 154, 'cm', 's ta') + K.ar(76, 150, 150, 150, 'lm') + K.t(113, 142, '÷ 100', 's tm') + K.t(170, 154, 'm', 's ta')
      + K.ar(184, 150, 262, 150, 'lm') + K.t(223, 142, '÷ 1 000', 's tm') + K.t(280, 154, 'km', 's ta');
    return s;
  };
  // Lección 1, «Tu turno»: el plano de una pieza a escala 1 : 200 y la pared que mide 4.5 cm en la regla.
  const plano = K => {
    const X = c => 40 + c * 40;
    let s = K.r(X(0), 30, X(4.5) - X(0), 70, 'fc', 0) + K.pl([[X(0), 30], [X(4.5), 30], [X(4.5), 100], [X(0), 100], [X(0), 30]], 'gr');
    s += K.l(X(0), 100, X(4.5), 100, 'la gr') + K.t((X(0) + X(4.5)) / 2, 90, '4.5 cm', 's ta') + K.t(236, 26, 'plano 1 : 200', 's tm', 'start');
    return s + regla(K, X, 124, 5);
  };
  // Lección 2: tres barras de precio (o de salario). n = 1 · los valores de verdad; 2 · lo que daría sumar los porcentajes.
  const barras = (K, filas, vals, n) => {
    const x0 = 40, w = x => x * 2.2;
    let s = '';
    filas.forEach((et, i) => {
      const y = 28 + i * 42;
      s += K.t(x0, y - 6, et, 's tm', 'start');
      if (!i || (n && vals)) s += K.r(x0, y, w(i ? vals[i] : 100), 20, i ? 'fa' : 'fG', 3) + (vals && n ? K.t(x0 + w(i ? vals[i] : 100) + 6, y + 15, `${simMil(vals[i] * 1000)}`, 's', 'start') : '');
      else s += K.r(x0, y, w(100), 20, 'fc', 3) + K.t(x0 + w(50), y + 15, '?', 's tm');
    });
    if (n === 2) s += K.l(x0 + w(50), 68, x0 + w(50), 92, 'lf d') + K.l(x0 + w(50), 110, x0 + w(50), 134, 'lf d') +K.t(x0 + w(50), 150, 'si se sumaran: 50 000', 's tf');
    return s;
  };
  // Lección 3, muestra: 4 pintores en 6 horas y 8 pintores en ? horas. 1 · las 12 horas de Sofía; 2 · el mismo trabajo, en 3 horas.
  const pintores = (K, n) => {
    const u = 13, x0 = 140, celdas = (y, k, cls) => Array.from({ length: k }, (_, i) => K.r(x0 + i * u, y, u - 2, 14, cls, 2)).join('');
    let s = K.t(20, 22, '4 pintores', 's tm', 'start') + K.t(20, 80, '8 pintores', 's tm', 'start');
    for (let i = 0; i < 4; i++) s += gente(K, 26 + i * 14, 58);
    for (let i = 0; i < 8; i++) s += gente(K, 26 + i * 14, 116, 'fG');
    s += celdas(44, 6, 'fg') + K.t(x0 + 6 * u + 4, 55, '6 h', 's ta', 'start');
    if (n === 1) s += celdas(102, 12, 'fc') + K.t(x0 + 12 * u + 4, 113, '12 h', 's tf', 'start') + K.t(170, 146, 'con más pintores, ¿más horas?', 's tf');
    else if (n === 2) s += celdas(102, 3, 'fg') + K.t(x0 + 3 * u + 4, 113, '3 h', 's to', 'start') + K.t(170, 146, '4 · 6 = 24 = 8 · 3', 's ta');
    else s += K.t(x0 + 4, 113, '? h', 's tm', 'start');
    return s;
  };
  // Lección 3, «Tu turno»: el mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.
  const camino = K => [[50, 'fA', '60 km/h · 3 h'], [112, 'fG', '90 km/h · ? h']].map(([y, cls, et]) =>
    K.t(30, y - 24, et, 's tm', 'start') + K.r(24, y - 4, 286, 16, 'fz', 4) + K.l(30, y + 4, 304, y + 4, 'ls d') + carro(K, 46, y + 2, cls) + bandera(K, 312, y + 12)).join('');
  // Lección 4, muestra: el bus de A a B a 60 km/h, que sale a las 6:00. 1 · lo que no se sabe: cuántos km hay.
  const bus = (K, n) => {
    let s = K.r(30, 70, 280, 24, 'fz', 4) + K.l(36, 82, 304, 82, 'ls d') + K.c(30, 82, 7, 'fG') + K.c(310, 82, 7, 'fG') + K.t(30, 112, 'A', 's') + K.t(310, 112, 'B', 's');
    s += carro(K, 66, 84, 'fA') + K.t(66, 60, '60 km/h', 's ta') + K.c(170, 34, 13, 'fc') + K.l(170, 34, 170, 43, 'la') + K.l(170, 34, 170, 24, 'lm') + K.c(170, 34, 1.6, 'fk') + K.t(190, 38, 'sale a las 6:00', 's tm', 'start');
    if (n === 1) s += K.cota(30, 126, 310, 126, '¿cuántos km hay de A a B?', 'tf');
    return s;
  };
  // Lección 4, «Tu turno»: 500 000 pesos de un lado y los dólares que se reciben del otro.
  const billetes = K => {
    let s = '';
    for (let i = 0; i < 6; i++) s += K.r(34, 92 - i * 10, 84, 9, 'fg', 2);
    for (let i = 0; i < 3; i++) s += K.r(226, 92 - i * 10, 76, 9, 'fc', 2);
    return s + K.t(76, 120, '500 000 pesos', 's tg') + K.ar(132, 70, 208, 70, 'lm') + K.t(264, 52, '?', 'b tm') + K.t(264, 120, '¿cuántos dólares?', 's ta');
  };
  return { mapa, plano, barras, pintores, camino, bus, billetes };
})();
// Pone la figura en la muestra (en `en`) y marca los momentos que la redibujan; en «Tu turno», en el paso.
const prFig = (figura, fig = {}) => viejo => (viejo.tipo === 'muestra'
  ? { ...viejo, en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (fig[i] ? { ...m, fig: fig[i] } : m)) }
  : { ...viejo, figura });
xpCambia('icf-ma-proporcion-1', {
  'dos parques quedan a 6 cm': prFig({ alto: 164, alt: 'Mapa con dos parques a 6 cm en la regla y la escala 1 : 20 000.', dib: PRF.mapa }, { 0: 1, 3: 2 }),
  'una pared mide 4.5 cm': prFig({ alto: 148, alt: 'Plano a escala 1 : 200 con una pared que mide 4.5 cm en la regla.', dib: PRF.plano }),
});
xpCambia('icf-ma-proporcion-2', {
  'Pedro dice que en total': prFig({ alto: 158, alt: 'El precio, el precio después de rebajar 30 % y después de rebajar otro 20 %.',
    dib: (K, n) => PRF.barras(K, ['precio', 'después de − 30 %', 'después de − 20 % del rebajado'], [100, 70, 56], n) }, { 1: 1, 3: 2, 5: 1 }),
  'Juan dice que en total': prFig({ alto: 130, alt: 'El salario, después de subir 10 % un año y después de subir otro 10 %.',
    dib: K => PRF.barras(K, ['salario', 'año 1: + 10 %', 'año 2: + 10 % más'], null, 0) }),
});
xpCambia('icf-ma-proporcion-3', {
  'Sofía calcula para 8': prFig({ alto: 156, alt: 'Cuatro pintores tardan 6 horas; ocho pintores, ? horas.', dib: PRF.pintores }, { 1: 1, 4: 2 }),
  'Leo calcula a 90': prFig({ alto: 136, alt: 'El mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.', dib: PRF.camino }),
});
xpCambia('icf-ma-proporcion-4', {
  'cuánto tarda un bus de A a B': prFig({ alto: 152, alt: 'Un bus en la vía de A a B, a 60 km/h, que sale a las 6:00.', dib: PRF.bus }, { 1: 1 }),
  'cuántos dólares se reciben por 500 000': prFig({ alto: 132, alt: 'Billetes de 500 000 pesos y una pila de dólares que no se sabe.', dib: PRF.billetes }),
});

// Los ejercicios nuevos, cada uno detrás del capítulo que lo prepara.
EXPLORA['icf-ma-proporcion-1'].practica = {
  'Paso a paso: ¿saben igual?': ['jarra-sabor'], 'Paso a paso: partir de una parte': ['foto-marco'],
  'Paso a paso: del mapa a los kilómetros': ['pueblo-mapa', 'plano-repara'], 'Escala y área': ['maqueta-pintura'],
  'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-2'].practica = {
  'Paso a paso: hallar el total': ['salon-sillas'], 'Paso a paso: un precio que sube': ['etiqueta-lista'], 'Los cambios multiplican': ['dos-rebajas'],
  'Más difícil: el porcentaje de un porcentaje': ['salario-canasta'], 'Paso a paso: rebaja y envío': ['factura-cadena', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-3'].practica = {
  'Paso a paso: el unitario con punto': ['bascula-mango'], 'Paso a paso: repartir el mismo trabajo': ['despensa-expedicion'], 'Paso a paso: del equipo a las horas': ['hornos-pan'],
  'Paso a paso: la prueba del doble': ['prueba-doble'], 'Paso a paso: resolver una inversa': ['cuadrilla-plazo', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-4'].practica = {
  'Paso a paso: la velocidad media': ['media-carrera'], 'Paso a paso: dos que se acercan': ['bandera-encuentro'], 'Paso a paso: uno persigue a otro': ['grafica-persecucion'],
  'Paso a paso: salir más tarde': ['salida-justa'], 'Paso a paso: comprar con otra moneda': ['balanza-divisas', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
;
//#archivo js/explora-ma-potencias.js
// Preicfes · Matemáticas · mundo icf-ma-potencias: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos: las fichas y casillas
// pasan a ser dibujos que se arrastran (el patio que crece, la bandera sobre la recta, el tren de ceros, la marca del exponente),
// y cada lección dice de dónde viene y a dónde lleva (conecta / prepara).
(() => {
  const SP = n => [...String(Math.round(n))].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const V = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const ML = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // Cambia el paso cuyo texto (sin «Tu turno.») empieza así; `vez` elige entre pasos que empiezan igual. Conserva su capítulo y
  // su «Tu turno.».
  const cambia = (id, lista) => {
    const L = EXPLORA[id]; if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`); const turno = '**Tu turno.** ', sin = p => (p.texto || '').replace(turno, '');
    for (const [ini, nuevo, vez = 0] of lista) {
      const hay = L.pasos.map((p, k) => (p.tipo !== 'muestra' && sin(p).startsWith(ini) ? k : -1)).filter(k => k >= 0);
      if (hay.length <= vez) { XP_CAMBIA_FALLA.push(`cambia: «${ini}» no está en ${id}`); continue; }
      const viejo = L.pasos[hay[vez]], q = { ...nuevo, cap: viejo.cap };
      if ((viejo.texto || '').startsWith(turno) && !q.texto.startsWith(turno)) q.texto = turno + q.texto;
      L.pasos.splice(hay[vez], 1, q);
    }
    XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
  };

  // ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // Un cuadrado que crece desde su esquina de arriba a la izquierda; se arrastra la esquina opuesta.
  const cuadro = (texto, o, idea) => {
    const { meta, max, u, x0 = 96, y0 = 18, min = 1, paso = 1, ref = 0, dice, pista } = o, malla = o.malla ?? (u >= 6), H = y0 + max * u + 26;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        const L = v.s * u;
        let h = (o.extra ? o.extra(K) : '') + K.r(x0, y0, max * u, max * u, 'fc d', 2);
        if (ref) h += K.r(x0, y0, ref * u, ref * u, 'fa d', 1);
        h += K.r(x0, y0, L, L, 'fg', 2);
        if (malla) { const n = Math.round(v.s / paso); for (let i = 1; i < n; i++) h += K.l(x0 + i * paso * u, y0, x0 + i * paso * u, y0 + L, 'ls') + K.l(x0, y0 + i * paso * u, x0 + L, y0 + i * paso * u, 'ls'); }
        return h + K.r(x0, y0, L, L, 'fn', 2) + K.t(x0 + L / 2, y0 + L + 18, `lado ${V(v.s)}`, 's ta');
      },
      v: { s: min }, metas: { s: meta }, alto: H, pista,
      manijas: [{ k: 's', min, max, paso, cara: 'xy', en: v => [x0 + v.s * u, y0 + v.s * u], de: (x, y) => ((x - x0) + (y - y0)) / 2 / u }],
      dice,
    }, idea);
  };
  // Banderas sobre una recta: una por clave, cada una a su altura.
  const banderas = (texto, o, idea) => {
    const { lo, hi, paso, ks, metas, cumple, sol, et, cada = paso, pista, dice } = o, X = x => 30 + (x - lo) / (hi - lo) * 280, yr = 46 + ks.length * 40;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.l(22, yr, 318, yr, 'la gr');
        for (let x = lo; x <= hi + 1e-9; x += paso) {
          const m = Math.abs(Math.round((x - lo) / cada) * cada - (x - lo)) < 1e-9;
          h += K.l(X(x), yr - (m ? 6 : 3), X(x), yr + (m ? 6 : 3), 'la') + (m ? K.t(X(x), yr + 22, V(x), 's tm') : '');
        }
        ks.forEach((k, i) => { const y = 34 + i * 40; h += K.l(X(v[k]), y + 12, X(v[k]), yr, i ? 'lg d' : 'la d') + K.t(X(v[k]) + (X(v[k]) > 280 ? -18 : 18), y + 5, et[i], `b ${i ? 'tg' : 'ta'}`, X(v[k]) > 280 ? 'end' : 'start'); });
        return h;
      },
      v: Object.fromEntries(ks.map(k => [k, o.ini ?? lo])), ...(cumple ? { cumple, sol } : { metas }), alto: yr + 40, pista,
      manijas: ks.map((k, i) => ({ k, min: lo, max: hi, paso, cara: 'h', en: v => [X(v[k]), 34 + i * 40], de: x => lo + (x - 30) / 280 * (hi - lo) })),
      dice,
    }, idea);
  };
  // Un tren: la primera cifra y después ceros; se arrastra el final para poner o quitar ceros.
  const tren = (texto, o, idea) => {
    const { cifra = '1', meta, max = 10, cab = '', pista, dice } = o, w = 25, x0 = 34, y = 92;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = cab ? K.t(170, 30, cab, 'b tm') : '';
        h += K.r(x0, y - 16, w - 4, 30, 'fG', 5) + K.t(x0 + (w - 4) / 2, y + 5, cifra, 'b');
        for (let i = 1; i <= v.n; i++) h += K.r(x0 + i * w, y - 16, w - 4, 30, 'fg', 5) + K.t(x0 + i * w + (w - 4) / 2, y + 5, '0', 'b');
        return h + K.t(170, y + 66, `${cifra} · 10${SP(v.n)}`, 's ta');
      },
      v: { n: 0 }, metas: { n: meta }, alto: 180, pista,
      manijas: [{ k: 'n', min: 0, max, paso: 1, cara: 'h', en: v => [x0 + (v.n + 1) * w + 8, y + 28], de: x => (x - 8 - x0) / w - 1 }],
      dice: dice || (v => `${cifra} con ${v.n} ceros: ${ML(+cifra * 10 ** v.n)}.`),
    }, idea);
  };
  // Una regla de exponentes de diez con una marca que se arrastra.
  const regla = (texto, o, idea) => {
    const { lo, hi, meta, cab, ini = 0, pista, dice } = o, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 104;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.t(170, 30, cab, 'b ta') + K.l(24, y, 316, y, 'la gr');
        for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 5, X(e), y + 5, 'la') + ((e - lo) % 2 ? '' : K.t(X(e), y + 24, `10${SP(e)}`, 's tm'));
        return h + K.p([[X(v.e), y - 8], [X(v.e) - 7, y - 22], [X(v.e) + 7, y - 22]], 'fA');
      },
      v: { e: ini }, metas: { e: meta }, alto: 150, pista,
      manijas: [{ k: 'e', min: lo, max: hi, paso: 1, cara: 'h', en: v => [X(v.e), y - 40], de: x => lo + (x - 30) / 280 * (hi - lo) }],
      dice,
    }, idea);
  };

  // ── Lección 1 · Cuadrado y raíz cuadrada: el taller de baldosas ──────────────────────────────────────────────────────────
  const P1 = 'icf-ma-potencias-1';
  cambia(P1, [
    ['Pon el valor de cada cuadrado.', cuadro('Un tapete **cuadrado** está tejido con **64** cuadritos. Arrastra la esquina hasta que el tapete tenga justo esos cuadritos.',
      { meta: 8, max: 12, u: 16, pista: 'Busca el número que multiplicado por sí mismo da 64.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} cuadritos.` },
      'El lado es 8, porque 8 · 8 = 64: el área de un cuadrado es su lado al cuadrado.')],
    ['Un mosaico **cuadrado** tiene **484** piezas', cuadro('Un mosaico **cuadrado** tiene **484** piezas. Arrastra la esquina hasta el lado justo: termina en 2 o en 8.',
      { meta: 22, max: 26, u: 7, pista: 'Parte de 20 · 20 = 400 y sube de uno en uno.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} piezas.` },
      '22 · 22 = 484: van 22 piezas por lado.')],
    ['Pon el valor de cada potencia.', banderas('Lleva la bandera **A** al valor de $(-7)^2$ y la **B** al de $-7^2$.',
      { lo: -56, hi: 56, paso: 7, cada: 14, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], metas: { a: 49, b: -49 }, pista: 'Mira si el menos está dentro del paréntesis: solo entonces se multiplica dos veces.' },
      '(−7)² = 49, porque el menos va dentro; −7² = −49, porque el cuadrado solo toma el 7.')],
    ['Calcula.', cuadro('Una baldosa de **1 m** de lado se parte en cien cuadritos. Arrastra la esquina hasta cubrir **0.49 m²**.',
      { meta: 0.7, max: 1, min: 0.1, paso: 0.1, u: 180, pista: 'Busca el número con punto que multiplicado por sí mismo da 0.49.', dice: v => `${V(v.s)} · ${V(v.s)} = ${V(v.s * v.s)} m².` },
      '0.7 · 0.7 = 0.49: un número con punto al cuadrado puede dar menos que él mismo.')],
    ['Estima $\\sqrt{40}$ paso a paso.', banderas('Pon la bandera donde va $\\sqrt{40}$, en décimas: el número que al cuadrado se acerca más a 40 **sin pasarse**.',
      { lo: 5, hi: 7, paso: 0.1, cada: 0.5, ini: 5, ks: ['r'], et: ['√40'], metas: { r: 6.3 }, pista: '36 y 49 encierran a 40. Prueba décimas después del 6.', dice: v => `${V(v.r)}² = ${V(v.r * v.r)}` },
      '6.3² = 39.69 y 6.4² = 40.96: √40 vale casi 6.3.')],
    ['Un cuadrado de **3 m** de lado se agranda a **49 veces**', cuadro('Un cuadrado de **3 m** de lado se agranda hasta tener **49 veces** su área. Arrastra la esquina hasta el lado nuevo.',
      { meta: 21, max: 30, u: 6, ref: 3, malla: false, pista: 'Si el área se multiplica por 49, el lado se multiplica por la raíz de 49.', dice: v => `El área quedó × ${V((v.s / 3) ** 2)}.` },
      '√49 = 7: el lado pasa de 3 a 21 m, y el área, de 9 a 441 m².')],
    ['Pon los **dos** números que al cuadrado dan **100**', banderas('Lleva las banderas **A** y **B** a los **dos** números distintos que al cuadrado dan **100**.',
      { lo: -12, hi: 12, paso: 1, cada: 4, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], cumple: v => v.a * v.a === 100 && v.b * v.b === 100 && v.a !== v.b, sol: { a: 10, b: -10 }, pista: 'Uno es positivo; el otro está al otro lado del cero, igual de lejos.' },
      '10 · 10 = 100 y (−10) · (−10) = 100: dos números con el mismo cuadrado.')],
    ['Al revés: un marco **cuadrado** usa **100 cm**', cuadro('Al revés: un marco **cuadrado** usa **100 cm** de moldura en total. Arrastra la esquina hasta el lado justo.',
      { meta: 25, max: 30, u: 6, malla: false, pista: 'La moldura recorre los cuatro lados: reparte en cuatro partes iguales.', dice: v => `Lado ${v.s}: el marco usa ${4 * v.s} cm.` },
      '100 ÷ 4 = 25 cm por lado; el área sería 625 cm², pero aquí se pedía el borde.')],
  ]);
  xpCambia(P1, {
    '^': { ...cuadro('Ya usaste escalas: en un plano **1 : 100**, un patio cuadrado dibujado de **4 cm** de lado mide en la realidad 400 cm. Arrastra la esquina del patio real, en metros.',
      { meta: 4, max: 8, u: 22, x0: 120, extra: K => K.t(56, 30, 'plano 1 : 100', 's tm') + K.r(36, 44, 40, 40, 'fa', 1) + K.l(46, 44, 46, 84, 'ls') + K.l(56, 44, 56, 84, 'ls') + K.l(66, 44, 66, 84, 'ls') + K.l(36, 54, 76, 54, 'ls') + K.l(36, 64, 76, 64, 'ls') + K.l(36, 74, 76, 74, 'ls') + K.t(56, 102, '4 cm', 's ta') + K.ar(84, 64, 112, 64, 'lm'), pista: 'Cada centímetro del dibujo son cien de la realidad: pásalo a metros.', dice: v => `Lado ${v.s} m: el patio tiene ${v.s * v.s} m².` },
      'El patio real mide 4 m de lado y 4 · 4 = 16 m²: el área es el lado al cuadrado.'), conecta: 'icf-ma-proporcion-1' },
    '$': { ...cuadro('Lo que viene: los ceros. Un cuadrado de lado **10** tiene $10^2$ cuadritos y uno de lado 100, $100^2 = 10\\,000$. Arrastra hasta el lado de 100 cuadritos.',
      { meta: 10, max: 12, u: 15, pista: 'Diez por diez: un uno con dos ceros.', dice: v => `${v.s}² = ${v.s * v.s}` },
      '10² = 100: dos ceros. En la próxima lección los ceros se cuentan con potencias de diez.'), prepara: 'icf-ma-potencias-2' },
  });
  EXPLORA[P1].practica = {
    'Paso a paso: buscar el lado probando': ['patio-baldosas'], 'Paso a paso: colgar cuentas en la recta': ['reacomoda-baldosas'],
    'Paso a paso: exponente y menos': ['contra-cuadrado'], 'Paso a paso: afinar con décimas': ['raiz-semillas'],
    'Paso a paso: del área al lado nuevo': ['dos-patios'], 'Paso a paso: del área a la malla': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 2 · Potencias de diez: el microscopio y el telescopio ────────────────────────────────────────────────────────
  const P2 = 'icf-ma-potencias-2';
  cambia(P2, [
    ['Junta los ceros', tren('Junta los ceros de $10^2 \\cdot 10^4$: arrastra el final del tren hasta tener el producto.',
      { meta: 6, cab: '10² · 10⁴', pista: 'Cuenta los ceros de cada factor y júntalos en un solo tren.' }, '10² · 10⁴ = 10⁶: dos ceros y cuatro ceros son seis.')],
    ['Estima **6 800 × 11**', tren('Estima **6 800 × 11**: redondea cada número a una cifra y arrastra el tren hasta la estimación.',
      { cifra: '7', meta: 4, cab: '6 800 × 11 ≈ ?', pista: '6 800 se redondea a 7 000 y 11 a 10: junta sus ceros.' }, '7 000 · 10 = 70 000 = 7 · 10⁴.')],
    ['Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$', regla('Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: los números dan 8. Lleva la marca al exponente de la potencia de diez.',
      { lo: 0, hi: 14, meta: 10, cab: '(2 · 10⁴) · (4 · 10⁶) = 8 · 10^?', pista: 'Al multiplicar potencias de diez, los exponentes se suman.', dice: v => `8 · 10${SP(v.e)}` }, '4 + 6 = 10: el producto es 8 · 10¹⁰.')],
    ['Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$', regla('Divide $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$: los números dan 3. Lleva la marca al exponente que queda.',
      { lo: 0, hi: 12, meta: 6, cab: '(9 · 10⁸) ÷ (3 · 10²) = 3 · 10^?', pista: 'Al dividir potencias de diez, los exponentes se restan.', dice: v => `3 · 10${SP(v.e)}` }, '8 − 2 = 6: el cociente es 3 · 10⁶.')],
  ]);
  xpCambia(P2, {
    '^': { ...tren('Del cuadrado a los ceros: un cuadrado de lado **100** tiene $100 \\cdot 100$ cuadritos. Arrastra el final del tren hasta ese número.',
      { meta: 4, cab: '100 · 100', pista: 'Cien tiene dos ceros y se multiplica por otro cien.' }, '100 · 100 = 10 000: un uno con cuatro ceros, 10⁴.'), conecta: 'icf-ma-potencias-1' },
    '$': { ...regla('Lo que sigue: en notación científica **0.003** es 3 por una potencia de diez. Lleva la marca a su exponente: con él se comparan números muy pequeños.',
      { lo: -8, hi: 4, meta: -3, cab: '0.003 = 3 · 10^?', pista: 'Cuenta cuántos lugares corre el punto hasta dejar el 3 adelante.', dice: v => `3 · 10${SP(v.e)}` }, '0.003 = 3 · 10⁻³: el punto corre tres lugares.'), prepara: 'icf-ma-numeros-1' },
  });
  EXPLORA[P2].practica = {
    'Paso a paso: por 0.1 y por 0.01': ['diluye-gotas', 'pila-de-hojas'], 'Paso a paso: contar los lugares': ['rotula-muestra', 'regla-de-tamanos'],
    'Paso a paso: tamaños muy pequeños': ['zoom-de-diez'], 'Paso a paso: dividir y repartir': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 3 · El plano cartesiano: la ciudad en cuadrícula ─────────────────────────────────────────────────────────────
  const P3 = 'icf-ma-potencias-3';
  const PX = x => 170 + x * 22, PY = y => 150 - y * 17;
  // Dos «Tu turno» de arrastrar el punto pasan a pregunta inversa: el punto ya está en el mapa y se escriben sus coordenadas
  // con fichas, en el orden (x, y). Mapa de −6 a 6 como el de la explicación detallada.
  const QX = x => 170 + x * 15, QY = y => 105 - y * 15, MN = n => String(n).replace('-', '−');
  const mapaPar = pinta => K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(QX(i), QY(-6), QX(i), QY(6), i ? 'lr' : 'lm') + K.l(QX(-6), QY(i), QX(6), QY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(QX(i), QY(0) + 13, MN(i), 's tm') + K.t(QX(0) - 5, QY(i) + 4, MN(i), 's tm', 'end');
    h += K.t(QX(6) + 5, QY(0) + 4, 'x', 's tm', 'start') + K.t(QX(0) + 9, QY(6) + 9, 'y', 's tm', 'start');
    return h + pinta(K) + K.t(100, 232, '(', 'B') + K.t(170, 236, ',', 'B') + K.t(240, 232, ')', 'B');
  };
  const pto = (K, x, y, s, dx, dy, a = 'start') => K.c(QX(x), QY(y), 4.5, 'fa') + K.t(QX(x) + dx, QY(y) + dy, s, 's ta', a);
  const par = (texto, pinta, fichas, meta, pista, idea) => xpHaz('fichas', texto, { slots: [{ x: 135, y: 224, w: 56 }, { x: 205, y: 224, w: 56 }], fichas, meta, alto: 250, pista, fondo: mapaPar(pinta) }, idea);
  cambia(P3, [
    ['La piscina del barrio está en $(2, -5)$', par('La **piscina** del barrio está marcada en el mapa. Pon sus coordenadas: primero la x, después la y.',
      K => pto(K, 2, -5, 'piscina', 8, 4), ['2', '−5', '5', '−2'], ['2', '−5'],
      'El primer número dice cuánto se camina de lado desde el origen; el segundo, de alto. Abajo es negativo.',
      '2 a la derecha y 5 hacia abajo: la piscina está en (2, −5).')],
    ['A, B y C son tres esquinas seguidas. Arrastra', par('A, B y C son tres esquinas seguidas de un rectángulo. Completa las coordenadas de la cuarta esquina, **D**.',
      K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [QX(x), QY(y)]), 'la gr') + pto(K, 5, 4, 'A', 8, -7) + pto(K, -2, 4, 'B', -9, -7, 'end') + pto(K, -2, 1, 'C', -9, 14, 'end'),
      ['5', '1', '−2', '4'], ['5', '1'],
      'Desde C se repite el camino de B a A. D se queda en la misma línea parada que A y en la misma acostada que C.',
      'De B a A se avanzan 7 a la derecha; desde C se llega a D = (5, 1): la x de A y la y de C.')],
  ]);
  xpCambia(P3, {
    '^': { ...banderas('Como con los exponentes en una regla, aquí también se cuentan saltos: desde **−2**, da **5** pasos a la derecha sobre el eje x.',
      { lo: -6, hi: 6, paso: 1, cada: 2, ini: -2, ks: ['x'], et: ['aquí'], metas: { x: 3 }, pista: 'Cuenta de uno en uno desde el −2, pasando por el cero.' },
      'De −2, cinco pasos a la derecha llegan a 3: dos hasta el cero y tres más.'), conecta: 'icf-ma-potencias-2' },
    '$': { ...xpHaz('dibujo', 'Lo que viene: los puntos **(0, 1)** y **(1, 3)** suben 2 por cada paso a la derecha. Arrastra el punto de x = 2 hasta la altura que sigue.', {
      dib: (v, K) => {
        let h = '';
        for (let i = -1; i <= 3; i++) h += K.l(PX(i), PY(-1), PX(i), PY(7), 'ls');
        for (let j = -1; j <= 7; j++) h += K.l(PX(-1), PY(j), PX(3), PY(j), 'ls') + (j % 2 ? '' : K.t(PX(0) - 8, PY(j) + 4, j, 's tm', 'end'));
        h += K.l(PX(-1), PY(0), PX(3), PY(0), 'la') + K.l(PX(0), PY(-1), PX(0), PY(7), 'la');
        h += K.c(PX(0), PY(1), 5, 'fG') + K.c(PX(1), PY(3), 5, 'fG') + K.l(PX(2), PY(0), PX(2), PY(v.y), 'lm d');
        return h + K.t(PX(2), PY(0) + 16, '2', 's tm');
      },
      v: { y: 0 }, metas: { y: 5 }, alto: 176, pista: 'Repite el mismo salto: un paso a la derecha, dos hacia arriba.',
      manijas: [{ k: 'y', min: -1, max: 7, paso: 1, cara: 'v', en: v => [PX(2), PY(v.y)], de: (x, y) => (150 - y) / 17 }],
      dice: v => `(2, ${V(v.y)})`,
    }, 'Sube 2 por cada paso: en x = 2 llega a 5. Esa subida pareja es la pendiente de una función lineal.'), prepara: 'icf-ma-lineal-1' },
  });
  EXPLORA[P3].practica = {
    'Paso a paso: ubicar con signos': ['dron-programa'], 'Paso a paso: deslizar una figura': ['repara-traslado'],
    'Paso a paso: el espejo acostado': ['doble-espejo'], 'Paso a paso: la cuarta esquina': ['lote-esquinas'],
    'Paso a paso: el área de un terreno': ['punto-de-encuentro', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-numeros.js
// Preicfes · Matemáticas · mundo icf-ma-numeros: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: la curadora del museo de escalas (fracciones, decimales y potencias de diez), la encuestadora de la
// feria de clubes (conjuntos y diagramas) y la pelota que baja por la escalera (sucesiones y límites).
(() => {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = e => (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(d => SUP[+d]).join('');
  const rail = (K, x0, x1, y, n) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let i = 0; i <= n; i++) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 3, x, y + 3, 'lm'); }
    return s;
  };
  const primer = (txt, conecta) => old => ({ ...old, conecta, momentos: old.momentos.map((m, i) => (i ? m : { ...m, dice: txt })) });
  // «Así lo pregunta el examen»: la figura del problema va en la hoja (en `en` de la muestra o en el paso «Tu turno»);
  // `fig` en un momento la redibuja con ese n.
  const conFigura = (figura, figs = {}) => old => (old.tipo === 'muestra'
    ? { ...old, en: { ...old.en, figura }, momentos: old.momentos.map((m, i) => (figs[i] ? { ...m, fig: figs[i] } : m)) }
    : { ...old, figura });

  // ═════════════ Lección 1 · el museo de escalas ═════════════
  // La regla del museo: de lo diminuto a lo enorme, cada raya es una potencia de diez.
  const MUSEO = [['virus', -7], ['hormiga', -3], ['persona', 0], ['montaña', 3], ['país', 6]];
  const reglaMuseo = (v, K) => {
    const x = e => 30 + (e + 8) / 15 * 280;
    let s = K.r(20, 54, 300, 22, 'fc', 11);
    for (let e = -8; e <= 7; e++) s += K.l(x(e), 59, x(e), 71, 'lm') + (e % 2 === 0 ? K.t(x(e), 96, `10${sup(e)}`, 's tm') : '');
    MUSEO.slice(0, v.k).forEach(([n, e], i) => { s += K.c(x(e), 65, 6, 'fA') + K.t(x(e), 40 - (i % 2) * 14, n, 's ta'); });
    if (v.t) s += K.t(170, 128, v.t, 's tg');
    return s;
  };
  const barra8 = (v, K) => {
    let s = K.t(30, 30, 'una barra en 8 pedazos iguales', 's tm', 'start') + K.r(30, 40, 280, 40, 'fc', 4) + K.r(30, 40, v.n * 35, 40, 'fa', 4);
    for (let i = 1; i < 8; i++) s += K.l(30 + i * 35, 40, 30 + i * 35, 80, 'lm');
    return s + K.t(170, 126, `${v.n}/8`, 'b ta');
  };
  const cien = (v, K) => {
    let s = '';
    for (let i = 0; i < 100; i++) s += K.r(110 + (i % 10) * 12 + 0.5, 14 + Math.floor(i / 10) * 12 + 0.5, 11, 11, i < v.s * 5 ? 'fa' : 'fc', 1);
    for (let r = 1; r < 20; r++) if (r % 2) s += K.l(110 + 60, 14 + Math.floor(r / 2) * 12, 110 + 60, 26 + Math.floor(r / 2) * 12, 'lm');
    return s + rail(K, 30, 310, 170, 20) + K.t(30, 156, 'franjas de 5 casillas', 's tm', 'start');
  };
  const dosBarras = (v, K) => {
    const X = q => 40 + q * 270;
    let s = K.t(20, 46, '1/3', 'b tg', 'start') + K.t(20, 96, '1/4', 'b ta', 'start');
    s += K.r(40, 26, 270, 30, 'fc', 4) + K.r(40, 26, 90, 30, 'fg', 4) + K.r(40, 76, 270, 30, 'fc', 4) + K.r(40, 76, 67.5, 30, 'fa', 4);
    for (let i = 1; i < v.k; i++) s += K.l(X(i / v.k), 26, X(i / v.k), 106, 'lr');
    return s + rail(K, 38, 302, 150, 22) + K.t(170, 136, `${v.k} partes`, 's tm');
  };
  const coma = (v, K) => {
    const dig = '40000', x0 = 85;
    let s = K.t(170, 24, 'una vuelta a la Tierra: unos 40 000 km', 's tm');
    dig.split('').forEach((d, i) => { s += K.r(x0 + i * 34, 40, 30, 34, 'fa', 6) + K.t(x0 + i * 34 + 15, 63, d, 'b'); });
    const cx = x0 + v.c * 34 - 2;
    return s + K.l(cx, 80, cx, 88, 'lf') + K.c(cx, 78, 4.5, 'fF');
  };
  // La figura del examen: dos tamaños en la regla del museo (de 10⁻⁷ a 10⁻¹ m). a y b: [nombre, corto, número, exponente];
  // n = 1 los números de adelante, 2 las potencias, 3 olvidar la potencia, 4 dividir al revés, 5 la respuesta.
  const escalaFig = (a, b) => (K, n) => {
    const X = q => 30 + (q + 7) / 6 * 280, lg = o => o[3] + Math.log10(o[2]), xa = X(lg(a)), xb = X(lg(b));
    const fmt = q => String(Number(q.toPrecision(4)));
    let s = K.t(90, 16, `${a[1]}: ${a[2]} · 10${sup(a[3])} m`, 's ta') + K.t(250, 16, `${b[1]}: ${b[2]} · 10${sup(b[3])} m`, 's tg');
    s += K.r(24, 66, 292, 14, 'fc', 7);
    for (let e = -7; e <= -1; e++) s += K.l(X(e), 62, X(e), 84, 'lm') + K.t(X(e), 100, `10${sup(e)}`, 's tm');
    s += K.l(xa, 56, xa, 66, 'lm') + K.t(xa, 52, a[0], 's ta') + K.c(xa, 73, 6, 'fa');
    s += K.l(xb, 42, xb, 66, 'lm') + K.t(xb, 38, b[0], 's tg') + K.c(xb, 73, 6, 'fg');
    const veces = b[2] / a[2], pot = b[3] - a[3];
    if (n === 1) s += K.t(170, 136, `adelante: ${b[2]} ÷ ${a[2]} = ${fmt(veces)}`, 's ta');
    if (n === 2) s += K.l(X(a[3]), 112, X(b[3]), 112, 'lg gr') + K.l(X(a[3]), 107, X(a[3]), 117, 'lg') + K.l(X(b[3]), 107, X(b[3]), 117, 'lg')
      + K.t(170, 136, `potencias: 10${sup(b[3])} ÷ 10${sup(a[3])} = 10${sup(pot)}`, 's tg');
    if (n === 3) { const xg = X(lg(a) + Math.log10(veces)); s += K.c(xg, 73, 5, 'ff') + K.ar(xa, 112, xg, 112, 'lf') + K.t(170, 136, `solo × ${fmt(veces)}: no alcanza al ${b[1]}`, 's tf'); }
    if (n === 4) s += K.ar(xb, 112, xa, 112, 'lf') + K.t(170, 136, `al revés: ${a[2]} · 10${sup(a[3])} ÷ (${b[2]} · 10${sup(b[3])}) = ${fmt(1 / (veces * 10 ** pot))}`, 's tf');
    if (n === 5) s += K.ar(xa, 112, xb, 112, 'lo') + K.t(170, 136, `× ${fmt(veces)} y × 10${sup(pot)}: ${fmt(veces * 10 ** pot)} veces`, 's to');
    return s;
  };

  xpCambia('icf-ma-numeros-1', {
    '^': xpMira('dibujo', 'La curadora del **museo de escalas** ordena sus piezas en una regla donde cada raya es diez veces la anterior.', { dib: reglaMuseo, v: { k: 0, t: '' }, alto: 146 }, [
      ['En «Potencias de diez» viste que cada cero de más multiplica por diez: esa es la regla del museo.', {}],
      ['Un virus mide cerca de una diezmillonésima de metro: va muy a la izquierda.', { k: 1, t: 'virus: 10⁻⁷ m' }],
      ['Una hormiga, unas milésimas; una persona, cerca de un metro.', { k: 3, t: 'hormiga: 10⁻³ · persona: 10⁰' }],
      ['Una montaña, miles de metros; un país, millones.', { k: 5, t: 'montaña: 10³ · país: 10⁶' }],
      ['Con fracciones, decimales y potencias de diez, todo cabe en la misma regla.', { t: 'de lo diminuto a lo enorme' }],
    ], 'Cada raya de la regla es una potencia de diez: diez veces la anterior.'),
    'Una barra está partida en 8 pedazos': xpHaz('dibujo', 'La barra está partida en **8** pedazos iguales. Arrastra el borde de lo pintado hasta que la barra muestre **0.625**.', {
      dib: barra8, v: { n: 0 }, alto: 140, metas: { n: 5 },
      manijas: [{ k: 'n', min: 0, max: 8, paso: 1, cara: 'h', en: v => [30 + v.n * 35, 96], de: x => (x - 30) / 35 }],
      lee: v => `$\\tfrac{${v.n}}{8} = ${v.n} \\div 8 = ${v.n / 8}$`, dice: v => (v.n ? `${v.n} de 8 pedazos: divide ${v.n} entre 8.` : 'Arrastra el borde: cada pedazo es un octavo.'),
    }, '$\\tfrac{5}{8} = 5 \\div 8 = 0.625$: la raya de la fracción es una división.'),
    'Pon 9/20 como decimal': xpHaz('dibujo', 'La cuadrícula de 100 casillas está partida en **20** franjas de 5. Pinta las franjas de **3/20** y mira qué porcentaje es.', {
      dib: cien, v: { s: 0 }, alto: 186, metas: { s: 3 },
      manijas: [{ k: 's', min: 0, max: 20, paso: 1, cara: 'h', en: v => [30 + v.s * 14, 170], de: x => (x - 30) / 14 }],
      lee: v => `$\\tfrac{${v.s}}{20} = \\tfrac{${v.s * 5}}{100} = ${v.s * 5}\\,\\%$`, dice: v => `${v.s} franjas de 20 son ${v.s * 5} casillas de 100.`,
    }, '$\\tfrac{3}{20} = \\tfrac{15}{100} = 0.15 = 15\\,\\%$: amplificar a 100 da el porcentaje.'),
    'Pon 1/4 + 1/6': xpHaz('dibujo', 'Para sumar **1/3 + 1/4** hay que cortar las dos barras en partes del mismo tamaño. Corre los cortes hasta que los dos bordes caigan en una raya.', {
      dib: dosBarras, v: { k: 2 }, alto: 168, cumple: v => v.k % 12 === 0, sol: { k: 12 },
      manijas: [{ k: 'k', min: 2, max: 24, paso: 1, cara: 'h', en: v => [38 + (v.k - 2) * 12, 150], de: x => (x - 38) / 12 + 2 }],
      lee: v => (v.k % 12 ? `$${v.k}$ partes` : `$\\tfrac13 + \\tfrac14 = \\tfrac{${v.k / 3}}{${v.k}} + \\tfrac{${v.k / 4}}{${v.k}} = \\tfrac{${7 * v.k / 12}}{${v.k}}$`),
      dice: v => (v.k % 12 ? 'Algún borde aún queda entre dos rayas.' : 'Los dos bordes caen en una raya: ya se pueden sumar.'),
    }, '$\\tfrac13 + \\tfrac14 = \\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}$: partes del mismo tamaño.'),
    'Pon el exponente de 950 000': xpHaz('dibujo', 'Corre la coma de **40 000** hasta que adelante quede un número entre 1 y 10, y mira cómo sube el exponente.', {
      dib: coma, v: { c: 5 }, alto: 120, metas: { c: 1 },
      manijas: [{ k: 'c', min: 1, max: 5, paso: 1, cara: 'h', en: v => [85 + v.c * 34 - 2, 104], de: x => (x - 85 + 2) / 34 }],
      lee: v => `$40\\,000 = ${(40000 / 10 ** (5 - v.c)).toString()} \\cdot 10^{${5 - v.c}}$`,
      dice: v => `La coma corrió ${5 - v.c} lugares a la izquierda.`,
    }, '$40\\,000 = 4 \\cdot 10^4$: cada lugar a la izquierda sube el exponente en uno.'),
    'Una célula mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con la célula entre 10⁻⁵ y 10⁻⁴ m y el grano de arena entre 10⁻⁴ y 10⁻³ m.', dib: escalaFig(['célula', 'célula', 2, -5], ['grano de arena', 'grano', 5, -4]) }, { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }),
    'Un glóbulo rojo mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con el glóbulo rojo entre 10⁻⁶ y 10⁻⁵ m y la hormiga entre 10⁻³ y 10⁻² m.', dib: escalaFig(['glóbulo rojo', 'glóbulo', 8, -6], ['hormiga', 'hormiga', 4, -3]) }),
    '$': xpMira('dibujo', 'La curadora cerró la sala: cada pieza quedó en su potencia. En la escalera del museo esas fracciones vuelven, cada vez más pequeñas.', { dib: reglaMuseo, v: { k: 5, t: '' }, alto: 146 }, [
      ['Fracción, decimal o potencia: el mismo número se puede escribir de varias formas.', { t: 'mismo número, otra forma' }],
      ['Para comparar, todo a decimal; para lo enorme o lo diminuto, potencias de diez.', { t: 'comparar: a decimal' }],
      ['En «Sucesiones y sus límites», una pelota que rebota a la mitad deja alturas cada vez menores.', { t: '8, 4, 2, …' }],
      ['Esas alturas son fracciones que se acercan a cero sin llegar nunca.', { k: 1, t: 'se acercan a cero' }],
    ], 'Las fracciones de hoy son los pasos de las sucesiones de mañana.'),
  });
  { const L = EXPLORA['icf-ma-numeros-1']; L.pasos[1].conecta = 'icf-ma-potencias-2'; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-numeros-3'; }

  // ═════════════ Lección 2 · la feria de los clubes ═════════════
  const vennCuenta = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(130, 74, 54, 'fa') + K.c(210, 74, 54, 'fg');
    s += K.t(78, 30, 'dibujo: 14', 's ta') + K.t(262, 30, 'robótica: 11', 's tg');
    const i = Math.round(v.i);
    s += K.t(104, 80, 14 - i, 'b') + K.t(170, 80, i, 'b') + K.t(236, 80, 11 - i, 'b');
    return s + rail(K, 40, 304, 172, 11) + K.t(40, 158, 'los de los dos', 's tm', 'start');
  };
  const OPS = ['P ∪ Q', 'P ∩ Q', 'P − Q', 'Q − P'];
  const LET = [['a', 'p', 112, 64], ['o', 'p', 112, 96], ['e', 'pq', 170, 80], ['i', 'q', 228, 80]];
  const enOp = (op, z) => [z !== '', z === 'pq', z === 'p', z === 'q'][op];
  const vennOp = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(140, 80, 54, 'fn la') + K.c(200, 80, 54, 'fn lg') + K.t(84, 32, 'P', 'b ta') + K.t(256, 32, 'Q', 'b tg');
    LET.forEach(([l, z, x, y]) => { const on = enOp(v.op, z); s += K.c(x, y, 12, on ? 'fA' : 'fc') + K.t(x, y + 5, l, on ? 'b' : 's tm'); });
    s += rail(K, 60, 280, 172, 3);
    OPS.forEach((o, i) => { s += K.t(60 + i * 220 / 3, 196, o, v.op === i ? 's ta' : 's tm'); });
    return s;
  };
  const franjas = (v, K) => {
    const u = 6, x0 = 20, X = q => x0 + q * u;
    let s = K.t(X(0), 30, 'cine: 28', 's ta', 'start') + K.r(X(0), 36, 28 * u, 24, 'fa', 4);
    s += K.t(X(v.o), 82, 'teatro: 22', 's tg', 'start') + K.r(X(v.o), 88, 22 * u, 24, 'fg', 4);
    const cub = Math.max(28, v.o + 22);
    return s + K.l(X(0), 126, X(cub), 126, 'lf gr') + K.t(X(cub), 120, `cubierto: ${cub}`, 's tm', 'end');
  };
  const TP = { C: [150, 84, 62], r: 24 };
  const tpPos = v => [54 + 16 * v.i, 26 + 8 * v.j];
  const tpDentro = v => { const [x, y] = tpPos(v); return Math.hypot(x - TP.C[0], y - TP.C[1]) + TP.r <= TP.C[2]; };
  const teatro = (v, K) => {
    const [x, y] = tpPos(v);
    let s = K.r(20, 10, 300, 150, 'fn', 8) + K.c(TP.C[0], TP.C[1], TP.C[2], 'fn lg') + K.t(250, 40, 'cantan', 's tg');
    return s + K.c(x, y, TP.r, 'fa') + K.t(x, y + 4, 'teatro', 's');
  };

  xpCambia('icf-ma-numeros-2', {
    'Un **conjunto** es una colección bien definida': primer('En «Múltiplos, divisores y primos» listaste los múltiplos de un número: esa lista ya era un conjunto.', 'icf-ma-cuentas-3'),
    'De 30: 18 en A': xpHaz('dibujo', 'La encuestadora de la feria anota: **14** se apuntan a dibujo, **11** a robótica y **19** a alguno. Corre el número del centro hasta que todo cuadre.', {
      dib: vennCuenta, v: { i: 0 }, alto: 186, metas: { i: 6 },
      manijas: [{ k: 'i', min: 0, max: 11, paso: 1, cara: 'h', en: v => [40 + v.i * 24, 172], de: x => (x - 40) / 24 }],
      lee: v => `$${14 - v.i} + ${v.i} + ${11 - v.i} = ${25 - v.i}$`, dice: v => `Adentro hay ${25 - v.i} personas y deben ser 19.`,
    }, '$14 + 11 - 19 = 6$ están en los dos: al sumar los clubes, esos se cuentan dos veces.'),
    'P = {a, e, o}': xpHaz('dibujo', 'P = {a, e, o} y Q = {e, i}. Corre la perilla de la operación hasta que se iluminen **solo a y o**.', {
      dib: vennOp, v: { op: 0 }, alto: 206, metas: { op: 2 },
      manijas: [{ k: 'op', min: 0, max: 3, paso: 1, cara: 'h', en: v => [60 + v.op * 220 / 3, 172], de: x => (x - 60) / (220 / 3) }],
      lee: v => `$${OPS[v.op].replace('∪', '\\cup').replace('∩', '\\cap').replace('−', '-')}$`, dice: v => `${OPS[v.op]} ilumina ${LET.filter(([, z]) => enOp(v.op, z)).map(q => q[0]).join(', ') || 'nada'}.`,
    }, '$P - Q = \\{a, o\\}$: los de P que no están en Q.'),
    'En alguno hay 40': xpHaz('dibujo', 'Dos listas: **28** van al cine y **22** al teatro; en alguna de las dos hay **41**. Corre la franja del teatro hasta que lo cubierto sea 41.', {
      dib: franjas, v: { o: 28 }, alto: 150, metas: { o: 19 },
      manijas: [{ k: 'o', min: 0, max: 28, paso: 1, cara: 'h', en: v => [20 + (v.o + 11) * 6, 100], de: x => (x - 20) / 6 - 11 }],
      lee: v => `$28 + 22 - ${28 + 22 - Math.max(28, v.o + 22)} = ${Math.max(28, v.o + 22)}$`, dice: v => `Montadas: ${28 + 22 - Math.max(28, v.o + 22)} personas están en las dos listas.`,
    }, '$28 + 22 - 41 = 9$: lo que se monta es lo que se contó dos veces.'),
    'De 50 personas, 30 leen': xpHaz('dibujo', '**Todos** los que hacen teatro también cantan, y hay quien canta sin hacer teatro. Arrastra el círculo de teatro hasta que el dibujo lo diga.', {
      dib: teatro, v: { i: 0, j: 0 }, alto: 170, cumple: tpDentro, sol: { i: 6, j: 7 },
      manijas: [{ k: ['i', 'j'], min: [0, 0], max: [12, 16], paso: [1, 1], cara: 'xy', en: v => tpPos(v), de: (x, y) => [(x - 54) / 16, (y - 26) / 8] }],
      dice: v => (tpDentro(v) ? 'Nadie de teatro queda fuera de canto.' : 'Hay gente de teatro que no canta: así no.'),
    }, '«Todos los de teatro cantan»: el círculo de teatro va entero dentro del de canto.'),
    '$': xpMira('dibujo', 'La encuestadora cierra la feria con el diagrama lleno. Cada zona es un grupo que se puede contar sin repetir.', { dib: vennCuenta, v: { i: 0 }, alto: 186 }, [
      ['Del centro hacia afuera: primero los de los dos, luego los de un solo club.', { i: 3 }],
      ['La unión suma los dos grupos y quita una vez a los repetidos.', { i: 6 }, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
      ['En «Probabilidad simple», cada zona dividida entre el total es la probabilidad de caer en ella.', {}],
      ['Un diagrama bien lleno es la mitad de un problema de probabilidad.', {}],
    ], 'Contar sin repetir prepara la probabilidad: casos de la zona entre el total.'),
  });
  { const L = EXPLORA['icf-ma-numeros-2']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-azar-3'; }

  // ═════════════ Lección 3 · la escalera de los rebotes ═════════════
  const cuadros = (v, K) => {
    const s0 = Math.min(18, 260 / v.n), x0 = 170 - v.n * s0 / 2, y = 84;
    let s = '';
    for (let i = 0; i <= v.n; i++) s += K.l(x0 + i * s0, y - s0, x0 + i * s0, y, 'la gr');
    s += K.l(x0, y, x0 + v.n * s0, y, 'la gr') + K.l(x0, y - s0, x0 + v.n * s0, y - s0, 'la gr');
    return s + K.t(170, 116, `figura ${v.n}: ${1 + 3 * v.n} palillos`, 's ta') + rail(K, 40, 300, 150, 13);
  };
  const escalon = (v, K) => {
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let n = 1; n <= 6; n++) { const h = 9 + (n - 1) * v.d, x = 30 + (n - 1) * 44; s += K.r(x, 150 - h * 3.4, 34, h * 3.4, n === 6 ? 'fg' : 'fa', 2) + K.t(x + 17, 166, n, 's tm'); }
    if (v.u) s += K.l(47, 150 - 9 * 3.4, 30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4, 'la d');   // las puntas en línea recta
    return s + K.t(30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4 - 6, Math.round(9 + 5 * v.d), 'b tg') + rail(K, 40, 300, 192, 5);
  };
  // Las figuras del examen. La tira: n = 0 solo la tira; 1 los tres primeros dobleces; 2 resalta el tercero; 3 sigue
  // achicándose hacia cero.
  const tiraFig = (K, n) => {
    const x0 = 140, u = 85, ET = ['sin doblar', '1 doblez', '2 dobleces', '3 dobleces', '4 dobleces'];
    let s = '';
    const filas = n === 0 ? 1 : n === 3 ? 5 : 4;
    for (let k = 0; k < filas; k++) {
      const y = 14 + k * 22, L = 2 / 2 ** k, on = n === 2 && k === 3;
      s += K.t(14, y + 11, n === 0 ? 'la tira: 2 m' : `${ET[k]}: ${L} m`, on ? 's tg' : 's ta', 'start') + K.r(x0, y, L * u, 14, on ? 'fg' : 'fa', 3);
    }
    if (n === 0) s += K.l(x0 + u, 8, x0 + u, 36, 'lf d') + K.t(170, 66, 'se dobla por la mitad, una y otra vez', 's tm');
    if (n === 2) s += K.t(170, 128, 'tras el tercer doblez: 0.25 m, no 0.5 m', 's tg');
    if (n === 3) s += K.t(170, 136, 'cada doblez, la mitad: se acerca a 0', 's to');
    return s;
  };
  const tanqueFig = K => K.r(40, 18, 90, 104, 'fa', 6) + K.l(34, 70, 136, 70, 'lf d') + K.ar(85, 124, 85, 140, 'la')
    + K.t(150, 46, 'hoy: 80 litros', 'b ta', 'start') + K.t(150, 76, 'cada semana se va', 's tm', 'start') + K.t(150, 94, 'la mitad de lo que hay', 's tm', 'start');
  const ronda = (v, K) => {
    let s = K.l(20, 140, 320, 140, 'lm gr');
    for (let n = 1; n <= 4; n++) { const q = 5 * v.r ** (n - 1), h = Math.min(110, q * 1.6), x = 50 + (n - 1) * 66; s += K.r(x, 140 - h, 40, h, n === 4 ? 'fg' : 'fa', 3) + K.t(x + 20, 132 - h, q, 's') + K.t(x + 20, 156, `ronda ${n}`, 's tm'); }
    return s + rail(K, 40, 300, 186, 4);
  };
  const pilas = (v, K) => {
    const t = k => 2 + 4 * (k - 1), S = 2 * v.n * v.n;
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let k = 1; k <= 9; k++) { const h = t(k) * 3.4, x = 24 + (k - 1) * 32; s += K.r(x, 150 - h, 24, h, k <= v.n ? 'fa' : 'fc', 2) + K.t(x + 12, 166, t(k), 's tm'); }
    return s + K.t(310, 30, `suma de ${v.n}: ${S}`, 's ta', 'end') + rail(K, 40, 300, 196, 8);
  };

  xpCambia('icf-ma-numeros-3', {
    'Una **sucesión** es una lista en orden': primer('En «Potencias de diez» multiplicaste por diez una y otra vez: 10, 100, 1 000. Eso ya era una sucesión.', 'icf-ma-potencias-2'),
    'Con la regla 1 + 3n': xpHaz('dibujo', 'Con la regla 1 + 3n, arrastra hasta la figura que usa **31** palillos.', {
      dib: cuadros, v: { n: 1 }, alto: 166, metas: { n: 10 },
      manijas: [{ k: 'n', min: 1, max: 14, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 20, 150], de: x => (x - 40) / 20 + 1 }],
      lee: v => `$1 + 3 \\cdot ${v.n} = ${1 + 3 * v.n}$`, dice: v => `La figura ${v.n} usa ${1 + 3 * v.n} palillos.`,
    }, '$1 + 3 \\cdot 10 = 31$: para el lugar n basta reemplazar n en la regla.'),
    '9, 13, 17…': xpHaz('dibujo', 'Una escalera empieza en **9** bloques y sube de a lo mismo. Arrastra el salto hasta que el escalón **6** tenga **29**.', {
      dib: escalon, v: { d: 1 }, alto: 206, metas: { d: 4 },
      manijas: [{ k: 'd', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.d - 1) * 52, 192], de: x => (x - 40) / 52 + 1 }],
      lee: v => `$9 + 5 \\cdot ${v.d} = ${9 + 5 * v.d}$`, dice: v => `Del escalón 1 al 6 hay cinco saltos de ${v.d}.`,
    }, 'Del 1 al 6 hay cinco saltos: $9 + 5 \\cdot 4 = 29$.'),
    '2, 10, 50…': xpHaz('dibujo', 'Un mensaje lo reciben **5** personas y cada una lo reenvía al mismo número. Arrastra el multiplicador hasta que en la ronda **4** lo reciban **40**.', {
      dib: ronda, v: { r: 1 }, alto: 200, metas: { r: 2 },
      manijas: [{ k: 'r', min: 1, max: 5, paso: 1, cara: 'h', en: v => [40 + (v.r - 1) * 65, 186], de: x => (x - 40) / 65 + 1 }],
      lee: v => `$5 \\cdot ${v.r}^3 = ${5 * v.r ** 3}$`, dice: v => `Se multiplica por ${v.r} en cada ronda.`,
    }, 'De la ronda 1 a la 4 hay tres multiplicaciones: $5 \\cdot 2^3 = 40$.'),
    'Una tira de papel de 2 m': conFigura({ alto: 146, alt: 'Una tira de papel de 2 m que se dobla por la mitad una y otra vez.', dib: tiraFig }, { 0: 1, 1: 2, 2: 1, 3: 3 }),
    'Un tanque pierde la mitad': conFigura({ alto: 144, alt: 'Un tanque lleno con 80 litros; cada semana se va la mitad de lo que hay.', dib: tanqueFig }),
    '2, 6, 10, 14…': xpHaz('dibujo', 'En la sucesión 2, 6, 10, 14… arrastra cuántos términos sumar hasta que la suma llegue a **72**.', {
      dib: pilas, v: { n: 1 }, alto: 210, metas: { n: 6 },
      manijas: [{ k: 'n', min: 1, max: 9, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 32.5, 196], de: x => (x - 40) / 32.5 + 1 }],
      lee: v => `$S_{${v.n}} = ${2 * v.n * v.n}$`, dice: v => `Se suman los primeros ${v.n} términos.`,
    }, 'El término 6 es 22 y la suma de seis es $\\tfrac{6 \\cdot (2 + 22)}{2} = 72$: el término no es la suma.'),
    '$': xpMira('dibujo', 'La pelota llegó al pie de la escalera. Sus escalones sumaban de a lo mismo: dibujados, quedan en línea recta.', { dib: escalon, v: { d: 2, u: 0 }, alto: 206 }, [
      ['Una sucesión aritmética sube lo mismo en cada paso.', { d: 4 }],
      ['Si se unen las puntas de los escalones, queda una recta.', { u: 1 }],
      ['En «Pendiente como razón de cambio», ese salto fijo es la pendiente de la recta.', {}],
      ['Y el primer escalón dice desde dónde arranca.', {}],
    ], 'Aritmética = recta: el salto es la pendiente.'),
  });
  { const L = EXPLORA['icf-ma-numeros-3']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-lineal-1'; }
})();
