// Preicfes · Ciencias Naturales, mundo 8 «Herencia y Evolución» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Cuadro de cruces: padre p1 p2 arriba, madre m1 m2 a la izquierda; n casillas llenas.
  const cuadro = (v, K) => { const u = 56, x = 124, y = 44, P = v.p, M = v.m; let h = ''; for (let i = 0; i < 2; i++) { h += K.t(x + u * (i + 0.5), 34, P[i], 'b ta') + K.t(x - 14, y + u * (i + 0.5) + 5, M[i], 'b tg'); for (let j = 0; j < 2; j++) { const k = i * 2 + j, g = [P[j], M[i]].sort().join(''); h += K.r(x + u * j, y + u * i, u - 3, u - 3, v.n > k ? (/[A-Z]/.test(g) ? 'fa' : 'ff') : 'fn', 3) + K.f(v.n - k, K.t(x + u * (j + 0.5) - 2, y + u * (i + 0.5) + 4, g, 'b')); } } return h + K.t(170, 186, v.t || '', 'ta'); };
  // Población: k oscuros entre 20.
  const pob = (v, K) => Array.from({ length: 20 }, (_, i) => K.c(70 + (i % 5) * 50, 34 + Math.floor(i / 5) * 34, 11, i < Math.round(v.k) ? 'fF' : 'fA')).join('') + K.t(170, 184, v.t || '', 'ta');
  // División celular: n células con c cromosomas.
  const celulas = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const n = Math.round(v.n), x = 170 + (i - (n - 1) / 2) * 74; return K.c(x, 92, n > 2 ? 30 : 34, 'fn') + Array.from({ length: Math.round(v.c) }, (_, j) => K.l(x - 12 + j * 8, 80, x - 12 + j * 8, 104, j % 2 ? 'lg gr' : 'la gr')).join(''); }).join('') + K.t(170, 176, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  const petalos = (K, x, y, r, tono) => [0, 72, 144, 216, 288].map(g => { const [a, b] = K.at(x, y, r * 1.25, g + 90); return K.c(a, b, r, tono); }).join('');
  // Tres parejas de alelos y la flor que se ve con cada una.
  const alelos = (v, K) => {
    let h = [['AA', 70, v.c, 'fa'], ['Aa', 170, v.a, 'fa'], ['aa', 270, v.b, 'ff']].map(([g, x, f, t], i) =>
      `<g class="xv-flota" style="--xd:${-i}s">${petalos(K, x, 52, 11, 'fc') + K.f(f, petalos(K, x, 52, 11, t)) + K.c(x, 52, 7, 'fG')}</g>` +
      [...g].map((l, j) => K.r(x - 18 + j * 21, 88, 15, 48, l === 'A' ? 'fa' : 'ff', 7) + K.t(x - 10.5 + j * 21, 117, l, '')).join('') + K.t(x, 160, g, 'b')).join('');
    h += K.f(v.c, K.cota(70, 174, 170, 174, 'se ven iguales', 'ta')) + K.f(v.d, K.c(270, 52, 32, 'fn d') + VV.chip(270, 184, 'solo aa', 'ff'));
    return h + K.f(v.e, K.t(170, 219, 'letras: genotipo · flor: fenotipo', 's tg'));
  };
  // Lo esperado, dos camadas pequeñas, 400 hijos a escala y dos casos especiales.
  const muchos = (v, K) => {
    const punto = (x, y, r, rec) => K.c(x, y, r, rec ? 'fF' : 'fA');
    let h = K.t(14, 32, 'esperado', 's tm', 'start') + K.f(v.a, [0, 1, 2, 3].map(i => punto(110 + i * 30, 28, 11, i === 3)).join('') + K.t(240, 33, '1 de 4', 'tf', 'start'));
    h += K.t(14, 70, 'camadas', 's tm', 'start') + K.f(v.b, [0, 1, 2, 3].map(i => punto(92 + i * 19, 66, 7.5, 0) + punto(212 + i * 19, 66, 7.5, i === 1 || i === 3)).join('') + K.t(120, 92, '0 de 4', 's ta') + K.t(240, 92, '2 de 4', 's tf'));
    h += K.f(v.c, K.t(14, 112, '400 hijos', 's tm', 'start') + K.r(20, 119, 300, 18, 'fa', 5) + K.r(20, 119, 73.5 * v.c, 18, 'fF', 5) + K.l(95, 113, 95, 144, 'lg gr') + K.t(20, 156, '98 recesivos', 's tf', 'start') + K.t(106, 156, 'esperado: 100', 's tg', 'start'));
    h += K.l(14, 168, 326, 168, 'ls d');
    h += K.f(v.d, petalos(K, 32, 196, 6.5, 'fF') + petalos(K, 74, 196, 6.5, 'fn') + K.t(53, 201, '×', '') + VV.flecha(92, 196, 116, 196, 'lm', { fluye: true }) +
      `<g class="xv-flota">${petalos(K, 142, 196, 9, 'fn') + K.f(0.45 * v.d, petalos(K, 142, 196, 9, 'fF'))}</g>` + K.t(90, 231, 'flores rosadas', 's'));
    const equis = (x, marca) => K.l(x - 7, 183, x + 7, 209, 'la gr') + K.l(x + 7, 183, x - 7, 209, 'la gr') + (marca ? K.c(x + 5, 186, 4.5, 'fF') : '');
    return h + K.f(v.x, equis(208, 1) + K.l(228, 188, 234, 197, 'lg gr') + K.l(240, 188, 234, 197, 'lg gr') + K.l(234, 197, 234, 209, 'lg gr') + K.t(221, 231, 'XY: se ve', 's tf') + equis(278, 1) + equis(304, 0) + K.t(292, 231, 'XX: se tapa', 's ta'));
  };
  // Uno o dos progenitores: copias iguales a un lado, hijos variados al otro.
  const repro = (v, K) => {
    let h = K.l(170, 8, 170, 232, 'ls d') + K.t(85, 18, 'un progenitor', 's ta') + K.t(255, 18, 'dos progenitores', 's tf');
    h += [-1, 1].map(s => K.r(67 + 30 * s * v.a, 40, 36, 22, 'fa', 11)).join('');
    h += [-1, 1].map(s => { const x = 85 + 30 * s * v.b; return K.l(x, 100, x, 100 - 20 * v.b, 'lo gr') + K.c(x + 6, 100 - 20 * v.b, 6 * v.b, 'fo') + K.c(x, 113, 14, 'fg'); }).join('');
    h += K.f(v.b, [0, 1, 2, 3].map(i => `<g class="xv-flota" style="--xd:${-i * 0.5}s">${K.c(37 + i * 32, 174, 10, 'fg') + K.c(42 + i * 32, 161, 5, 'fo')}</g>`).join(''));
    h += [210, 300].map(x => petalos(K, x, 56, 8, 'fv') + K.c(x, 56, 6, 'fG')).join('') + K.f(tope(v.c * 5), K.c(210 + 90 * v.c, 38 - 8 * Math.sin(Math.PI * v.c), 4.5, 'fG'));
    h += K.f(v.c, VV.flecha(232, 56, 278, 56, 'lg', { fluye: true }));
    const sx = 196 + 54 * v.d;
    h += K.c(272, 116, 20, 'fv') + K.t(272, 148, 'óvulo', 's tm') + `<path class="xl la" d="M${K.n(sx - 6)} 116 q-5 -7 -10 0 t-10 0"/>` + K.c(sx, 116, 6, 'fa');
    h += K.f(v.d, [[196, 10, 'fa'], [232, 14, 'fg'], [270, 8, 'ff'], [306, 12, 'fv']].map(([x, r, t], i) => `<g class="xv-flota" style="--xd:${-i * 0.5}s">${K.c(x, 173, r, t)}</g>`).join(''));
    return h + K.f(v.e, VV.chip(85, 214, 'rápida, iguales', 'fa') + VV.chip(255, 214, 'variadas', 'ff'));
  };
  // Un cultivo de plantas iguales y otro variado ante la misma plaga.
  const variedad = (v, K) => {
    const viva = (x, b, a, forma, t) => K.l(x, b, x, b - a, 'lo gr') + (forma === 0 ? K.c(x - 9, b - a * 0.55, 7, 'fo') + K.c(x + 9, b - a * 0.55, 7, 'fo') : forma === 1 ? K.p([[x, b - a * 0.75], [x - 17, b - a * 0.3], [x, b - a * 0.35]], 'fo') + K.p([[x, b - a * 0.6], [x + 17, b - a * 0.2], [x, b - a * 0.2]], 'fo') : K.r(x - 15, b - a * 0.5, 30, 9, 'fo', 4.5)) + K.c(x, b - a, 6.5, t);
    const caida = (x, b, a) => `<path class="xl lm gr" d="M${K.n(x)} ${b} q0 ${K.n(-a * 0.8)} 18 ${K.n(-a * 0.45)}"/>` + K.c(x + 19, b - a * 0.45 + 3, 6, 'fz') + K.c(x - 6, b - 7, 6, 'fz');
    let h = K.t(14, 16, 'iguales', 's ta', 'start') + K.t(14, 116, 'variadas', 's tf', 'start') + K.l(14, 92, 326, 92, 'lm') + K.l(14, 192, 326, 192, 'lm');
    for (let i = 0; i < 6; i++) {
      const x = 48 + i * 48, a = 18 + 30 * v.g, b = [38, 52, 32, 46, 56, 36][i] * (0.45 + 0.55 * v.g), forma = [1, 0, 2, 1, 2, 0][i], t = ['fA', 'fG', 'fF', 'fA', 'fG', 'fF'][i], resiste = i === 1 || i === 4, w = resiste ? 0 : v.s;
      h += K.f(1 - v.w, viva(x, 92, a, 0, 'fA')) + K.f(v.w, caida(x, 92, a)) + K.f(1 - w, viva(x, 192, b, forma, t)) + K.f(w, caida(x, 192, b)) + (resiste ? K.f(v.s, K.c(x, 192 - b * 0.6, 24, 'fn d')) : '');
    }
    h += K.f(v.p, VV.particulas(30, 28, 280, 40, 14, { tono: 'fF', r: 3, t: 0.8, a: 14 }) + VV.particulas(30, 128, 280, 40, 14, { tono: 'fF', r: 3, t: 0.8, a: 14, semilla: 7 }));
    return h + K.f(v.j, K.t(224, 220, 'semillas guardadas', 's tg', 'end') + K.r(232, 199, 90, 34, 'fn', 9) + Array.from({ length: 12 }, (_, i) => K.c(244 + (i % 6) * 13.5, 210 + Math.floor(i / 6) * 13, 5, ['fa', 'fg', 'ff', 'fv'][(i * 3 + Math.floor(i / 6)) % 4])).join(''));
  };
  // La mutación aparece al azar y cada suelo favorece a unos.
  const mutsel = (v, K) => {
    const bicho = (x, y, t) => K.l(x - 8, y - 14, x - 3, y - 8, 'lm') + K.l(x + 4, y - 14, x + 1, y - 8, 'lm') + K.l(x - 8, y + 14, x - 3, y + 8, 'lm') + K.l(x + 4, y + 14, x + 1, y + 8, 'lm') + K.c(x + 11, y, 5.5, t) + K.c(x, y, 10, t);
    let h = K.t(89, 26, 'suelo naranja', 's tf') + K.t(251, 26, 'suelo azul', 's ta') + K.r(14, 36, 150, 124, 'ff', 14) + K.r(176, 36, 150, 124, 'fa', 14);
    [[14, v.a, false], [176, v.b, true]].forEach(([x0, sel, azul]) => {
      [[28, 28], [82, 24], [122, 48], [40, 76], [90, 70], [118, 100]].forEach(([dx, dy], i) => {
        const x = x0 + dx, y = 36 + dy, muta = i % 2 === 1, pierdeA = !muta !== azul, pierdeN = muta && azul, pierde = azul ? pierdeN : !muta, f = pierde ? sel : 0;
        h += `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.f(1 - 0.78 * f, K.f(muta ? 1 - v.m : 1, bicho(x, y, 'fA')) + (muta ? K.f(v.m, bicho(x, y, 'fF')) : '')) + '</g>' +
          (muta ? K.f(v.m * (1 - v.a), K.c(x + 3, y, 19, 'fn d')) : '') + K.f(f, K.l(x - 9, y - 10, x + 13, y + 10, 'gr') + K.l(x + 13, y - 10, x - 9, y + 10, 'gr'));
      });
    });
    h += K.f(v.m * (1 - v.a), K.t(170, 180, 'aparece al azar', 's tg'));
    h += K.f(v.x, K.r(80, 196, 180, 28, 'fc', 14) + K.t(170, 214, '«cambió porque quería»', 's tm') + K.l(86, 226, 254, 194, 'lf gr'));
    return h + K.f(v.f, VV.chip(89, 176, 'gana naranja', 'ff') + VV.chip(251, 176, 'gana azul', 'fa'));
  };
  // Cuatro clases de pruebas: fósiles, huesos, ADN y lo que ocurre hoy.
  const pruebas = (v, K) => {
    let h = K.l(170, 8, 170, 244, 'ls d') + K.l(12, 126, 328, 126, 'ls d');
    h += K.f(v.a, K.t(85, 16, 'fósiles', 's tg') + [2, 5, 9].map((pata, i) => { const y = 24 + i * 29; return K.r(20, y, 130, 26, 'fc', 5) + [66, 76, 88, 98].map(x => K.l(x, y + 14, x - 2, y + 14 + pata, 'lg gr')).join('') + K.r(60, y + 6, 44, 10, 'fg', 5) + K.c(109, y + 9, 6, 'fg'); }).join('') + K.t(85, 120, 'abajo: lo más antiguo', 's tm'));
    h += K.f(v.b, K.t(255, 16, 'huesos', 's ta') + [[202, 'brazo', 5, [12, 16, 18, 16, 11], ''], [253, 'ala', 11, [14, 24, 28, 24, 16], ''], [306, 'aleta', 5, [9, 13, 15, 12, 8], ' gr']].map(([x, s, ab, L, g]) =>
      K.l(x, 26, x, 46, 'la gr') + K.l(x - 3, 50, x - 5, 70, 'lg gr') + K.l(x + 3, 50, x + 5, 70, 'lg gr') + L.map((l, k) => K.l(x + (k - 2) * 3, 74, x + (k - 2) * ab, 74 + l, 'lf' + g)).join('') + K.t(x, 118, s, 's tm')).join(''));
    h += K.f(v.c, K.t(85, 142, 'ADN', 's tf') + [['A', []], ['B', [4]], ['C', [1, 3, 4]]].map(([s, dif], f) => { const y = 150 + f * 23; return K.t(24, y + 13, s, 's') + [0, 1, 2, 0, 2, 1].map((c, j) => K.r(40 + j * 19.5, y, 17, 17, ['fa', 'fg', 'ff'][dif.includes(j) ? (c + 1) % 3 : c], 4)).join(''); }).join('') + K.t(85, 236, 'B se parece más a A', 's tm'));
    h += K.f(tope(v.d * 4), K.t(255, 142, 'bacterias hoy', 's ta') + K.c(255, 188, 39, 'fn') +
      K.f(1 - v.d, [[236, 170], [256, 160], [274, 172], [232, 192], [252, 182], [278, 194], [244, 208], [266, 210]].map(([x, y]) => K.c(x, y, 5, 'fA')).join('')) +
      [[240, 180], [268, 186], [248, 196], [260, 170], [280, 182], [228, 184], [256, 214], [262, 198], [238, 160], [274, 204]].map(([x, y], i) => (i < 2 ? `<g class="xv-late">${K.c(x, y, 5, 'fF')}</g>` : K.f(tope(v.d * 10 - i), K.c(x, y, 5, 'fF')))).join(''));
    return h + K.f(v.e, K.t(255, 245, 'con receta, no al gusto', 's ta'));
  };

  xpLec('icf-cn-herencia-1', [
    ['Dos alelos',
      xpMira('dibujo', 'Empecemos por la idea: de cada gen recibes **dos alelos**, uno de cada progenitor.', { dib: alelos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
        ['Con uno dominante basta.', { a: 1 }],
        ['El recesivo necesita dos.', { b: 1 }],
        ['Estos dos se ven iguales.', { c: 1 }],
        ['Solo este muestra lo recesivo.', { d: 1 }],
        ['Genotipo son las letras; fenotipo, lo que se ve.', { e: 1 }],
      ], 'Letras: genotipo. Lo que se ve: fenotipo.'),
      xpHaz('hoja', 'En la arveja, la semilla lisa (R) domina a la rugosa. Subraya el genotipo de una planta de semilla **rugosa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['RR'], ['Rr'], ['rr']], pista: 'Lo recesivo necesita dos iguales.' }, 'Sin ninguna R se ve lo recesivo.')],
    ['El cuadro',
      xpMira('dibujo', 'Segunda idea: el **cuadro** muestra las cuatro combinaciones.', { dib: cuadro, v: { p: ['B', 'b'], m: ['B', 'b'], n: 0, t: '' }, alto: 196 }, [
        ['El padre puede dar B o b; la madre también.', {}],
        ['Primera casilla: una B de cada uno.', { n: 1 }],
        ['Las otras tres se llenan igual.', { n: 4 }],
        ['Tres llevan alguna B: se ve lo dominante.', { t: '3 de 4' }],
        ['Solo una es bb: la cuarta parte.', { t: '1 de 4' }],
      ], 'Bb con Bb: tres a uno.'),
      xpHaz('fichas', 'Se cruza Rr con rr. Pon cuántas casillas de cuatro son Rr y cuántas rr.', { slots: fila('Rr', 'rr'), fichas: ['2', '2', '1', '3', '4'], meta: ['2', '2'], alto: 96, pista: 'Uno da R o r; el otro, solo r.' }, 'La mitad de cada una.')],
    ['Lo que se espera',
      xpMira('dibujo', 'Tercera idea: la probabilidad vale en **muchos** nacimientos, no en cada camada.', { dib: muchos, v: { a: 0, b: 0, c: 0, d: 0, x: 0 }, alto: 240 }, [
        ['Se espera uno recesivo de cada cuatro.', { a: 1 }],
        ['En una camada de cuatro puede salir otra cosa.', { b: 1 }],
        ['En cuatrocientas se acerca a cien.', { c: 1 }, '$400 \\div 4 = 100$'],
        ['También hay genes sin dominancia: flores rosadas.', { d: 1 }],
        ['Y rasgos recesivos de genes del cromosoma X: se ven más en hombres.', { x: 1 }],
      ], 'Mientras más nacimientos, más se acerca.'),
      xpHaz('fichas', 'Dos Aa tienen 240 hijos (son plantas). Pon los recesivos y los dominantes que se esperan.', { slots: fila('recesivos', 'dominantes'), fichas: ['60', '180', '120', '80', '240'], meta: ['60', '180'], alto: 96, pista: 'La cuarta parte y el resto.' }, '$240 \\div 4 = 60$ y $240 - 60 = 180$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Dos cobayos negros tienen una cría blanca. El negro domina. Subraya los genotipos de los padres.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['NN y NN'], ['Nn y Nn'], ['NN y nn']], pista: 'La cría es nn: recibió una n de cada uno.' }, 'Cada padre tiene una n escondida.')],
  ], 'Dos alelos, cuatro casillas y muchos nacimientos.');

  xpLec('icf-cn-herencia-2', [
    ['Uno o dos progenitores',
      xpMira('dibujo', 'Empecemos por la idea: hay reproducción con **uno** o con **dos** progenitores.', { dib: repro, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 234 }, [
        ['Aquí hay un solo progenitor.', { a: 1 }],
        ['Aquí también: hijas iguales.', { b: 1 }],
        ['Aquí hay dos progenitores.', { c: 1 }],
        ['Y aquí: hijos variados.', { d: 1 }],
        ['Una es rápida; la otra da variedad.', { e: 1 }],
      ], 'Asexual: uno, iguales. Sexual: dos, variados.'),
      xpHaz('hoja', 'Subraya la ventaja de la reproducción **asexual**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Es rápida y no necesita pareja.'], ['Da hijos muy distintos.'], ['Protege de enfermedades nuevas.']], pista: 'Las otras dos son de la sexual.' }, 'Rápida y sin pareja, pero sin variedad.')],
    ['Dos divisiones',
      xpMira('dibujo', 'Segunda idea: **mitosis** copia; **meiosis** reduce a la mitad.', { dib: celulas, v: { n: 1, c: 4, t: 'una célula, 4 cromosomas' }, alto: 186 }, [
        ['Una célula con cuatro cromosomas.', {}],
        ['Por mitosis: dos iguales, con cuatro.', { n: 2, t: 'mitosis: 2 células, 4 cada una' }],
        ['Sirve para crecer y reparar.', {}],
        ['Por meiosis: cuatro, con la mitad.', { n: 4, c: 2, t: 'meiosis: 4 células, 2 cada una' }],
        ['Sirve para formar gametos, y casi siempre son distintos.', {}],
      ], 'Mitosis: dos iguales. Meiosis: cuatro con la mitad.'),
      xpHaz('fichas', 'Una especie tiene 20 cromosomas. Pon los de sus gametos y los del cigoto.', { slots: fila('gameto', 'cigoto'), fichas: ['10', '20', '40', '5', '80'], meta: ['10', '20'], alto: 96, pista: 'El gameto lleva la mitad; dos gametos se juntan.' }, '$20 \\div 2 = 10$ y $10 + 10 = 20$.')],
    ['El seguro de la variedad',
      xpMira('dibujo', 'Tercera idea: la **variedad** protege cuando algo cambia.', { dib: variedad, v: { g: 0, p: 0, w: 0, s: 0, j: 0 }, alto: 238 }, [
        ['Iguales: si nada cambia, van bien.', { g: 1 }],
        ['Pero llega una plaga.', { p: 1 }],
        ['Si una cae, caen todas.', { w: 1 }],
        ['Entre distintas, alguna aguanta.', { s: 1 }],
        ['Por eso se guardan semillas viejas.', { j: 1 }],
      ], 'Variedad: el seguro de vida de una especie.'),
      xpHaz('hoja', 'Subraya el cultivo con **menor** riesgo ante un hongo nuevo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Mil matas de un mismo esqueje'], ['Mil matas de semillas de muchas plantas'], ['Mil matas de estolones de una sola planta']], pista: '¿Dónde hay plantas distintas?' }, 'La variedad aumenta la opción de que alguna resista.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una mula nace de yegua (64 cromosomas) y burro (62). Subraya cuántos tiene.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['126'], ['64'], ['63']], pista: 'Cada gameto lleva la mitad.' }, '$32 + 31 = 63$.')],
  ], 'Uno o dos, copiar o reducir, y variar.');

  xpLec('icf-cn-herencia-3', [
    ['La población cambia',
      xpMira('dibujo', 'Empecemos por la idea: no cambia el individuo, cambia la **proporción**.', { dib: pob, v: { k: 2, t: '2 oscuros de 20' }, alto: 194 }, [
        ['Dos escarabajos de veinte son oscuros.', {}],
        ['Los pájaros ven mejor a los claros.', { t: 'cazan más claros' }],
        ['Los oscuros dejan más crías oscuras.', { k: 8, t: '8 de 20' }],
        ['Generación tras generación aumentan.', { k: 15, t: '15 de 20' }],
        ['Ninguno cambió de color.', {}],
      ], 'Variación, herencia, más nacen y unos se reproducen más.'),
      xpHaz('hoja', 'Subraya la explicación **correcta** de por qué hoy hay más ratones de pelo grueso en el frío.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Les creció porque lo necesitaban.'], ['Los de pelo grueso sobrevivieron y tuvieron más crías.'], ['El frío les cambió los genes a todos.']], pista: '¿Cambia el individuo o la población?' }, 'La variación ya existía y fue seleccionada.')],
    ['Al azar y escogido',
      xpMira('dibujo', 'Segunda idea: la mutación es **al azar**; el ambiente **selecciona**.', { dib: mutsel, v: { m: 0, a: 0, b: 0, x: 0, f: 0 }, alto: 232 }, [
        ['La mutación no la pide nadie.', { m: 1 }],
        ['Luego el lugar decide cuál conviene.', { a: 1 }],
        ['En otra parte conviene lo contrario.', { b: 1 }],
        ['Este es el error típico.', { x: 1 }],
        ['Estar adaptado es estarlo a un lugar.', { f: 1 }],
      ], 'Primero la variación; después, la selección.'),
      xpHaz('hoja', 'Pon al margen qué es cada cosa.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['selección', 'mutación'], meta: [1, 0], paras: [['Un cambio en el ADN de una cría'], ['Los peces rápidos escapan y se reproducen más']], pista: 'Alguna no va ahí: ¿aparece al azar o se favorece?' }, 'El ADN muta; los rápidos son seleccionados.')],
    ['Las pruebas',
      xpMira('dibujo', 'Tercera idea: muchas **pruebas** apuntan a lo mismo.', { dib: pruebas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['La roca guarda formas de paso.', { a: 1 }],
        ['Un mismo plan, acomodado distinto.', { b: 1 }],
        ['Mientras más cercanos, más parecido.', { c: 1 }],
        ['Y lo vemos ocurrir hoy.', { d: 1 }],
        ['Por eso el antibiótico se usa como lo ordene el médico.', { e: 1 }],
      ], 'Roca, huesos, ADN y lo que pasa hoy.'),
      xpHaz('hoja', 'La aleta de la ballena y el ala del murciélago tienen los mismos huesos. Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Tienen un antepasado común.'], ['Viven en el mismo lugar.'], ['Comen lo mismo.']], pista: 'Una nada y el otro vuela: ¿de dónde viene el plan?' }, 'Un mismo plan heredado, acomodado distinto.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'De 100 insectos, 5 resisten un veneno. Tras fumigar quedan 4 resistentes y 6 que no. Pon el porcentaje de resistentes antes y después.', { slots: fila('antes (%)', 'después (%)'), fichas: ['5', '40', '4', '10', '60'], meta: ['5', '40'], alto: 96, pista: 'Compara con el total de cada momento.' }, '5 de 100 y 4 de 10.')],
  ], 'Cambia la proporción, el ambiente escoge y hay pruebas.');
}
