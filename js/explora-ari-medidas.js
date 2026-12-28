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
