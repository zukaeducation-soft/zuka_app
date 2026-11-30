// Preicfes · Ciencias Naturales, mundo 2 «Célula y Organismos» (Explora, escenas «hoja» y «dibujo»). Ejemplos propios.
{
  // Célula con puntos de soluto adentro y afuera; r es su tamaño y f la flecha del agua (1 entra, −1 sale).
  const AD = [[150, 90], [175, 110], [195, 85], [165, 125], [185, 130], [150, 110]], AF = [[40, 50], [60, 140], [300, 60], [280, 145], [50, 95], [310, 105], [90, 40], [255, 35]];
  const celula = (v, K) => K.r(20, 20, 300, 160, 'fn', 8) + K.c(170, 105, v.r, 'fa') + AD.slice(0, Math.round(v.d)).map(([x, y]) => K.c(x, y, 5, 'fF')).join('') + AF.slice(0, Math.round(v.a)).map(([x, y]) => K.c(x, y, 5, 'fF')).join('') + (v.f > 0.5 ? K.ar(62, 105, 105, 105, 'lg gr') + K.ar(278, 105, 235, 105, 'lg gr') : v.f < -0.5 ? K.ar(105, 105, 62, 105, 'lg gr') + K.ar(235, 105, 278, 105, 'lg gr') : '') + K.t(170, 198, v.t || '', 's ta');
  // Curva: valores en cuatro horas, con un nivel normal punteado.
  const curva = (v, K) => { const X = i => 60 + i * 78, Y = q => 170 - q * 0.55; return K.l(50, 170, 320, 170, 'lm') + K.l(50, 20, 50, 170, 'lm') + K.l(50, Y(90), 320, Y(90), 'lg d') + K.t(318, Y(90) + 14, 'normal', 's tg', 'end') + K.pl(v.q.slice(0, v.n).map((q, i) => [X(i), Y(q)]), 'la gr') + v.q.slice(0, v.n).map((q, i) => K.c(X(i), Y(q), 5, 'fA') + K.t(X(i), Y(q) - 10, q, 's')).join('') + ['0 h', '1 h', '2 h', '3 h'].map((t, i) => K.t(X(i), 188, t, 's tm')).join(''); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Tres pasos por la membrana: el oxígeno y el agua cruzan solos; el sodio necesita una bomba con energía.
  const gasto = (v, K) => {
    const va = (a, b, f) => [a[0] + (b[0] - a[0]) * tope(f), a[1] + (b[1] - a[1]) * tope(f)];
    const o2 = ([x, y]) => K.c(x - 3.5, y, 4, 'fA') + K.c(x + 3.5, y, 4, 'fA');
    let h = K.r(163, 26, 14, 174, 'fc', 7) + K.t(78, 18, 'afuera', 's tm') + K.t(170, 18, 'membrana', 's tm') + K.t(262, 18, 'adentro', 's tm') + K.l(14, 82, 326, 82, 'ls') + K.l(14, 140, 326, 140, 'ls');
    h += K.t(14, 38, 'oxígeno', 's ta', 'start') + [[28, 56], [52, 70], [96, 54], [38, 40 + 30], [74, 62]].map((p, i) => (i === 3 ? '' : o2(p))).join('') + [[214, 70], [296, 66]].map(o2).join('') +
      [[[120, 70], [200, 58]], [[142, 52], [236, 62]], [[118, 46], [262, 74]]].map(([a, b], i) => o2(va(a, b, v.o * 1.4 - i * 0.2))).join('') + K.f(tope(v.o), VV.chip(290, 42, 'sin gasto'));
    h += K.t(14, 98, 'agua', 's ta', 'start') + [[200, 120], [226, 130], [254, 116], [282, 128], [306, 118], [240, 108], [52, 126]].map(([x, y]) => K.r(x - 3, y - 3, 7, 7, 'fG', 1)).join('') +
      [[34, 112], [68, 130], [96, 114]].map(([x, y]) => K.c(x, y, 6, 'fa')).join('') + [[[128, 108], [214, 106]], [[144, 128], [268, 132]], [[116, 126], [190, 130]]].map(([a, b], i) => { const [x, y] = va(a, b, v.w * 1.4 - i * 0.2); return K.c(x, y, 6, 'fa'); }).join('') +
      K.f(tope(v.w), VV.chip(290, 98, 'sin gasto'));
    const on = v.e > 0.05 && v.p > 0.05;
    h += K.t(14, 156, 'sodio', 's tf', 'start') + [[28, 174], [50, 190], [66, 170], [90, 186], [104, 168], [40, 160 + 34]].map(([x, y]) => K.c(x, y, 5.5, 'fF')).join('') + [[304, 190]].map(([x, y]) => K.c(x, y, 5.5, 'fF')).join('') +
      K.f(tope(v.p * 2), `<g class="${on ? 'xv-gira' : ''}">${K.c(170, 178, 16, 'fg') + K.l(170, 166, 170, 190, 'gr') + K.l(158, 178, 182, 178, 'gr') + K.l(162, 170, 178, 186, 'lg') + K.l(178, 170, 162, 186, 'lg')}</g>`) +
      [[[214, 178], [128, 182]], [[246, 190], [140, 166]], [[272, 188], [122, 194]]].map(([a, b], i) => { const [x, y] = va(a, b, v.p - i); return K.c(x, y, 5.5, 'fF'); }).join('');
    return h + K.f(tope(v.p * 2), VV.chip(290, 156, on ? 'con gasto' : 'detenida', on ? 'fg' : 'fc') + K.t(102, 224, 'energía', 's tm', 'end') + VV.barra(110, 214, 140, 12, v.e, 'fg'));
  };
  // Cambio, aviso, respuesta y efecto en círculo; en el centro, lo que el cuerpo cuida.
  const aviso = (v, K) => {
    const az = v.az > 0.5, N = az ? ['azúcar', 'páncreas', 'insulina', 'células'] : ['frío', 'cerebro', 'temblor', 'calor'];
    const P = [[62, 58], [278, 58], [278, 168], [62, 168]], C = ['fa', 'fg', 'ff', 'fa'];
    let h = K.t(62, 18, 'cambio', 's tm') + K.t(278, 18, 'aviso', 's tm') + K.t(278, 218, 'respuesta', 's tm') + K.t(62, 218, 'efecto', 's tm');
    h += P.map(([x, y], i) => { const g = K.c(x, y, 31, v.n > i + 0.5 ? C[i] : 'fc') + K.f(tope(v.n - i), K.t(x, y + 4, N[i], 's')); return i === 2 && !az && v.n > 2.5 ? `<g class="xv-vibra">${g}</g>` : g; }).join('');
    h += K.f(tope(v.n - 1), VV.flecha(98, 58, 242, 58, 'lg gr', { fluye: true })) + K.f(tope(v.n - 2), VV.flecha(278, 93, 278, 133, 'lf gr', { fluye: true })) +
      K.f(tope(v.n - 3), VV.flecha(242, 168, 98, 168, 'la gr', { fluye: true })) + K.f(v.c, VV.flecha(62, 133, 62, 93, 'la gr', { fluye: true }));
    const alto = 54 * tope(v.t);
    return h + K.r(163, 88, 14, 54, 'fc', 7) + K.r(163, 142 - alto, 14, alto, az ? 'fg' : 'ff', 7) + K.l(150, 101.5, 190, 101.5, 'lm d') + K.t(170, 156, az ? 'sangre' : 'cuerpo', 's tm');
  };
  // Un punto a la fracción t de un recorrido quebrado.
  const porRuta = (P, t) => {
    const d = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1]));
    let k = tope(t) * d.reduce((a, b) => a + b, 0);
    for (let i = 0; i < d.length; i++) { if (k <= d[i]) { const f = d[i] ? k / d[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; } k -= d[i]; }
    return P[P.length - 1];
  };
  // Los sistemas trabajan juntos: la comida se parte, la sangre la lleva, entra oxígeno y salen desechos.
  const equipo = (v, K) => {
    const falla = v.x > 0.5;
    let h = VV.chip(60, 22, 'digestivo', 'fg') + VV.chip(272, 22, 'respiratorio', 'fa') + K.r(14, 92, 312, 24, 'ff', 12) +
      VV.flecha(24, 104, 62, 104, falla ? 'lm' : 'lf', { fluye: !falla }) + VV.flecha(240, 104, 272, 104, falla ? 'lm' : 'lf', { fluye: !falla }) + K.t(14, 134, 'circulatorio', 's tf', 'start') +
      K.c(170, 180, 32, falla ? 'fc' : 'fv') + K.t(170, 185, 'célula', 's') + VV.chip(290, 192, 'excretor');
    h += K.f(1 - v.d, K.r(46, 44, 28, 26, 'fg', 7));
    for (let i = 0; i < 4; i++) {
      const sale = [60 + (i - 1.5) * 18 * v.d, 57], [x, y] = porRuta([sale, [78 + i * 11, 104], [148 + i * 13, 104], [156 + i * 9.5, 165]], v.s);
      h += K.f(tope(v.d * 3) * (1 - 0.75 * v.x), K.c(x, y, 5.5, 'fG'));
    }
    for (let i = 0; i < 3; i++) { const [x, y] = porRuta([[258 + i * 14, 54], [244 + i * 10, 104], [186 + i * 9, 104], [160 + i * 10, 198]], v.o * 1.3 - i * 0.15); h += K.f(1 - 0.75 * v.x, K.c(x, y, 5, 'fA')); }
    for (let i = 0; i < 3; i++) { const t = v.r * 1.4 - i * 0.2, [x, y] = porRuta([[192, 172], [214, 104], [262 + i * 14, 104], [264 + i * 20, 168]], t); h += K.f(tope(t * 5), K.c(x, y, 5, 'fF')); }
    return h + K.f(v.x, K.l(98, 88, 126, 120, 'lf gr') + K.l(126, 88, 98, 120, 'lf gr') + K.t(170, 230, 'sin reparto, nada llega', 's tf'));
  };
  // El ADN se queda en el núcleo; la copia en ARN sale.
  const copia = (v, K) => {
    const X = i => 92 + i * 52;
    let h = K.r(18, 14, 304, 150, 'fn d', 44) + K.t(46, 34, 'núcleo', 's tm', 'start') + K.t(318, 232, 'citoplasma', 's tm', 'end');
    h += K.f(v.adn, K.l(86, 45, 294, 45, 'la gr') + ['T', 'A', 'G', 'C'].map((b, i) => K.r(X(i), 48, 40, 30, 'fa', 7) + K.t(X(i) + 20, 69, b, 'b')).join('') + K.t(58, 69, 'ADN', 's ta'));
    h += ['A', 'U', 'C', 'G'].map((b, i) => {
      const f = tope([v.a, v.b, v.c, v.c][i]), y = 82 + 14 * f + 82 * v.s;
      return K.f(f * (1 - v.s), K.l(X(i) + 20, 79, X(i) + 20, y - 1, 'lm d')) + K.f(f, K.r(X(i), y, 40, 30, 'fg', 7) + K.t(X(i) + 20, y + 21, b, 'b'));
    }).join('');
    return h + K.f(v.a, K.t(58, 117 + 82 * v.s, 'ARN', 's tg')) + K.f(v.s, VV.flecha(309, 126, 309, 196, 'lg gr', { fluye: true }) + K.t(150, 232, 'ARN mensajero', 'tg'));
  };
  // El ribosoma recorre el ARN de tres en tres y arma la cadena de aminoácidos.
  const codones = (v, K) => {
    const X = i => 20 + i * 31 + Math.floor(i / 3) * 10 * v.g + 10 * (1 - v.g), C = k => 65 + k * 103;
    let h = K.f(v.a1, K.r(15 + v.r * 103, 120, 100, 46, 'fa', 20) + K.t(65 + v.r * 103, 184, 'ribosoma', 's ta'));
    h += [...'AUGGAAGUA'].map((b, i) => K.r(X(i), 128, 28, 30, 'fg', 7) + K.t(X(i) + 14, 149, b, 'b')).join('');
    h += [0, 1, 2].map(k => K.f(v.g, K.l(X(3 * k), 170, X(3 * k) + 90, 170, 'lg') + K.t(X(3 * k) + 45, 200, `codón ${k + 1}`, 's tm'))).join('');
    h += [['met', 'fa'], ['glu', 'fg'], ['val', 'ff']].map(([s, c], k) => {
      const f = tope([v.a1, v.a2, v.a3][k]), x = C(k) + (170 + (k - 1) * 50 - C(k)) * v.j, y = 92 - 30 * f;
      return K.f(f * (1 - v.j), K.l(C(k), 87, C(k), 117, 'lm d')) + K.f(f, K.c(x, y, 22, c) + K.t(x, y + 5, s, ''));
    }).join('');
    return h + K.f(v.j, K.l(142, 62, 148, 62, 'gr') + K.l(192, 62, 198, 62, 'gr') + K.t(170, 24, 'proteína', 'ta'));
  };
  // Cambiar una letra afecta un codón; quitarla corre todos los grupos.
  const mutacion = (v, K) => {
    const fila = (y, letras, marca, tono) => letras.map((b, i) => K.r(20 + i * 28, y, 26, 26, i === marca ? tono : 'fc', 6) + K.t(33 + i * 28, y + 19, b, 'b')).join('');
    const bola = (y, s, tono) => VV.flecha(110, y, 134, y, 'lm') + K.c(156, y, 17, tono) + K.t(156, y + 5, s, '');
    let h = fila(14, ['G', 'A', v.a > 0.5 ? 'G' : 'A'], v.a > 0.5 ? 2 : -1, 'fg') + bola(27, 'glu', 'fa') + K.f(v.a, VV.chip(254, 27, 'sin efecto', 'fa'));
    h += K.f(v.b, fila(58, ['G', 'U', 'A'], 1, 'fg') + bola(71, 'val', 'ff') + VV.chip(254, 71, 'cambia uno', 'ff'));
    const X = i => 20 + i * 30 + Math.floor(i / 3) * 12;
    h += K.f(v.q, K.t(20, 110, 'quitar una letra: todo se corre', 's tf', 'start'));
    h += [...'AUGGAAGUA'].map((b, i) => {
      if (i === 1) return K.f(1 - v.q, K.r(X(1), 120 + 24 * v.q, 26, 26, v.q > 0.01 ? 'ff' : 'fc', 6) + K.t(X(1) + 13, 139 + 24 * v.q, b, 'b'));
      const x = i > 1 ? X(i) + (X(i - 1) - X(i)) * v.q : X(i);
      return K.r(x, 120, 26, 26, 'fc', 6) + K.t(x + 13, 139, b, 'b');
    }).join('');
    h += [0, 1, 2].map(k => K.l(X(3 * k), 152, X(3 * k + 2) + 26, 152, v.q > 0.5 ? 'lf gr' : 'lm')).join('');
    const A = [0, 1, 2.8, 3.8, 4.8, 6.6, 7.6, 8.6], B = [0, 1, 2, 3.8, 4.8, 5.8, 7.6, 8.6];
    h += K.f(v.d, [...'UNSOLMÁS'].map((b, i) => K.t(93 + 18 * (A[i] + (B[i] - A[i]) * v.e), 190, b, 'b ta')).join(''));
    return h + K.f(v.f, K.r(15, 53, 92, 36, 'fn', 9) + K.r(15, 115, 303, 36, 'fn', 9) + K.t(170, 222, 'cambiar: 1 codón · quitar: todos', 's tg'));
  };

  xpLec('icf-cn-celula-1', [
    ['El agua busca lo salado',
      xpMira('dibujo', 'Empecemos por la idea: por la membrana pasa el **agua**, casi no la sal.', { dib: celula, v: { r: 52, d: 5, a: 2, f: 0, t: '' }, alto: 206 }, [
        ['Los puntos son sal disuelta: hay más adentro.', { t: 'más sal adentro' }],
        ['El agua va hacia donde hay más sal: entra.', { f: 1, t: 'el agua entra' }],
        ['La célula se hincha.', { r: 64, f: 0, t: '' }],
        ['Ahora hay más sal afuera.', { r: 52, a: 8, d: 3, t: 'más sal afuera' }],
        ['El agua sale y la célula se encoge: eso es la ósmosis.', { f: -1, r: 40, t: 'el agua sale' }],
      ], 'Ósmosis: el agua va hacia donde hay más sustancia disuelta.'),
      xpHaz('hoja', '¿Dónde **entra** agua a la célula? Subraya los dos casos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Fríjol seco en agua pura'], ['Pepino en sal'], ['Ciruela pasa en agua'], ['Carne salada']], pista: 'En alguna hay más sal afuera que adentro.' }, 'En agua pura hay más soluto dentro: entra.')],
    ['A favor o en contra',
      xpMira('dibujo', 'Segunda idea: ir **a favor** no gasta energía; ir **en contra**, sí.', { dib: gasto, v: { o: 0, w: 0, p: 0, e: 0 }, alto: 236 }, [
        ['De mucho a poco: solo. Es difusión.', { o: 1 }],
        ['La ósmosis tampoco gasta.', { w: 1 }],
        ['De poco a mucho, en contra: cuesta.', { p: 1, e: 1 }],
        ['Es como subir agua con una bomba: transporte activo.', { p: 3, e: 0.55 }],
        ['Si la célula se queda sin energía, esto se detiene.', { e: 0 }],
      ], 'A favor es gratis; en contra hace falta energía.'),
      xpHaz('hoja', 'Subraya el caso que **gasta** energía.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Perfume que se riega por el cuarto'], ['Célula que mete yodo donde ya hay más'], ['Agua que entra a una pasa']], pista: 'Esa va de más a menos, o es ósmosis.' }, 'Meter donde ya hay más va en contra.')],
    ['Con pared o sin pared',
      xpMira('dibujo', 'Tercera idea: la **pared** de las plantas evita que la célula reviente.', { dib: (v, K) => K.f(v.p, K.r(100, 35, 140, 140, 'fc', 10)) + celula(v, K), v: { r: 48, d: 5, a: 1, f: 1, t: '', p: 0 }, alto: 206 }, [
        ['Un glóbulo rojo en agua destilada.', { t: 'glóbulo rojo' }],
        ['Entra agua y se hincha…', { r: 68, t: 'se hincha' }],
        ['…hasta que puede romperse: no tiene pared.', { r: 74, t: 'puede romperse' }],
        ['Una célula vegetal sí la tiene.', { r: 50, p: 1, t: 'célula vegetal' }],
        ['Se llena hasta donde la pared deja y queda rígida.', { r: 66, t: 'rígida' }],
      ], 'Con pared, la célula se pone rígida; sin ella, puede reventar.'),
      xpHaz('hoja', 'Pon al margen lo que le pasa a cada una en agua pura.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['puede romperse', 'queda rígida'], meta: [1, 0], paras: [['Célula de tomate'], ['Glóbulo rojo']], pista: '¿Cuál de las dos tiene pared?' }, 'El tomate tiene pared; el glóbulo, no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Riegan una planta con agua muy salada. Subraya lo que ocurre.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Las raíces se llenan de agua.'], ['La pared desaparece.'], ['Sale agua de las raíces y se marchita.']], pista: '¿Dónde quedó más sal: en el suelo o en la raíz?' }, 'Hay más sal afuera: el agua sale.')],
  ], 'El agua va a lo salado, en contra cuesta energía y la pared protege.');

  xpLec('icf-cn-celula-2', [
    ['Volver al equilibrio',
      xpMira('dibujo', 'Empecemos por la idea: **homeostasis** es mantener el interior estable.', { dib: curva, v: { q: [90, 150, 110, 92], n: 1 }, alto: 200 }, [
        ['Azúcar en la sangre antes de comer: 90.', {}],
        ['Una hora después de comer sube.', { n: 2 }],
        ['El cuerpo responde y empieza a bajar.', { n: 3 }],
        ['A las tres horas volvió cerca del comienzo.', { n: 4 }],
        ['No importa que suba: importa que vuelva.', {}],
      ], 'Homeostasis: ante un cambio, el cuerpo vuelve a su valor.'),
      xpHaz('hoja', 'Temperatura de tres personas tras correr, al inicio y una hora después. Subraya a quien **no** recuperó el equilibrio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['36.5 → 37.8 → 36.6'], ['36.6 → 38.9 → 38.7'], ['36.4 → 37.5 → 36.5']], pista: 'Esa volvió a su valor del comienzo.' }, 'B sigue en 38.7: no volvió.')],
    ['El cuerpo se avisa',
      xpMira('dibujo', 'Segunda idea: hay un **aviso**, una **respuesta** y un **efecto**.', { dib: aviso, v: { n: 0, t: 0.75, c: 0, az: 0 }, alto: 226 }, [
        ['Primero ocurre un cambio: hace frío.', { n: 1, t: 0.4 }],
        ['Algo lo detecta y avisa.', { n: 2 }],
        ['El cuerpo responde con un movimiento.', { n: 3, t: 0.48 }],
        ['Y el efecto corrige el cambio.', { n: 4, c: 1, t: 0.75 }],
        ['Con el azúcar es igual: páncreas, insulina y células.', { az: 1 }],
      ], 'Cambio, aviso, respuesta y efecto que lo corrige.'),
      xpHaz('hoja', 'Hace mucho calor. Pon al margen cada parte.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['respuesta', 'efecto', 'aviso'], meta: [2, 0, 1], paras: [['La piel detecta el calor.'], ['Las glándulas sudan.'], ['El cuerpo se enfría.']], pista: 'Alguno no va ahí: ¿detecta, actúa o corrige?' }, 'Detectar, sudar y enfriarse.')],
    ['Nadie trabaja solo',
      xpMira('dibujo', 'Tercera idea: los sistemas **dependen** unos de otros.', { dib: equipo, v: { d: 0, s: 0, o: 0, r: 0, x: 0 }, alto: 238 }, [
        ['El digestivo deja la comida en moléculas pequeñas.', { d: 1 }],
        ['Sin sangre que las lleve, no llegan a las células.', { s: 1 }],
        ['Sin oxígeno, la célula no aprovecha bien la glucosa.', { o: 1 }],
        ['Y los desechos salen por los riñones.', { r: 1 }],
        ['Si uno falla, los demás lo sienten.', { x: 1 }],
      ], 'Romper, repartir, respirar y limpiar: un solo equipo.'),
      xpHaz('hoja', 'Subraya el sistema que **reparte** el oxígeno por el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Respiratorio'], ['Circulatorio'], ['Excretor']], pista: 'Ese lo toma del aire o limpia: ¿quién lo lleva?' }, 'Uno lo toma del aire y el otro lo reparte.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Al subir una montaña alta hay menos oxígeno y el corazón se acelera. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Así llega más oxígeno por minuto a las células.'], ['El corazón fabrica oxígeno.'], ['Con el frío se contrae.']], pista: '¿Qué gana el cuerpo si la sangre pasa más veces?' }, 'Más vueltas de sangre compensan el poco oxígeno.')],
  ], 'Vuelve al equilibrio, se avisa y trabaja en equipo.');

  xpLec('icf-cn-celula-3', [
    ['Copiar la receta',
      xpMira('dibujo', 'Empecemos por la idea: el ADN no sale del núcleo; sale una **copia**.', { dib: copia, v: { adn: 0, a: 0, b: 0, c: 0, s: 0 }, alto: 240 }, [
        ['Arriba, cuatro letras de ADN.', { adn: 1 }],
        ['La T se copia como A.', { a: 1 }],
        ['La A se copia como U: el ARN no usa T.', { b: 1 }],
        ['La G se copia como C y la C como G.', { c: 1 }],
        ['La copia es el ARN mensajero: transcripción.', { s: 1 }],
      ], 'Transcripción: A con U, T con A, G con C y C con G.'),
      xpHaz('fichas', 'ADN: A C T. Pon su ARN mensajero.', { slots: [0, 1, 2].map(i => ({ x: 90 + i * 80, y: 46, w: 56, et: ['A', 'C', 'T'][i] })), fichas: ['U', 'G', 'A', 'T', 'C'], meta: ['U', 'G', 'A'], alto: 96, pista: 'El ARN no tiene T.' }, 'A con U, C con G y T con A.')],
    ['Leer de tres en tres',
      xpMira('dibujo', 'Segunda idea: el ribosoma lee **tripletas**, los codones.', { dib: codones, v: { g: 0, r: 0, a1: 0, a2: 0, a3: 0, j: 0 }, alto: 208 }, [
        ['Nueve letras de ARN son tres codones.', { g: 1 }, '$9 \\div 3 = 3$'],
        ['Cada codón indica un aminoácido.', { a1: 1 }],
        ['GAA indica ácido glutámico.', { a2: 1, r: 1 }],
        ['Y el codón GUA indica valina.', { a3: 1, r: 2 }],
        ['Unidos en fila forman la proteína: traducción.', { j: 1 }],
      ], 'Tres letras, un codón; un codón, un aminoácido.'),
      xpHaz('fichas', 'Un ARN de 18 letras. Pon cuántos codones tiene y cuántos aminoácidos indica (sin contar señales de parada).', { slots: [{ x: 110, y: 46, w: 90, et: 'codones' }, { x: 230, y: 46, w: 90, et: 'aminoácidos' }], fichas: ['6', '6', '18', '9', '54'], meta: ['6', '6'], alto: 96, pista: 'Divide entre 3; hay un aminoácido por codón.' }, '$18 \\div 3 = 6$ y uno por cada codón.')],
    ['Cuando cambia una letra',
      xpMira('dibujo', 'Tercera idea: una **mutación** puede no hacer nada o cambiarlo todo.', { dib: mutacion, v: { a: 0, b: 0, q: 0, d: 0, e: 0, f: 0 }, alto: 232 }, [
        ['GAA y GAG indican lo mismo: la proteína no cambia.', { a: 1 }],
        ['GUA indica otro: puede cambiar.', { b: 1 }],
        ['Si se quita o agrega una letra, todo se corre.', { q: 1 }],
        ['Como leer con los espacios mal puestos.', { d: 1, e: 1 }],
        ['Por eso quitar una suele ser peor que cambiar una.', { f: 1 }],
      ], 'Cambiar una letra afecta un codón; quitar una, todos los que siguen.'),
      xpHaz('hoja', 'Subraya el cambio que **más** puede dañar la proteína.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cambiar GAA por GAG'], ['Quitar la segunda letra del gen'], ['Cambiar una letra del último codón']], pista: 'Ese afecta un solo codón.' }, 'Quitarla corre todos los grupos desde el comienzo.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'ADN: C T T. Pon su ARN y el aminoácido (GAA: glutámico, GUA: valina).', { slots: [{ x: 110, y: 46, w: 90, et: 'ARN' }, { x: 230, y: 46, w: 110, et: 'aminoácido' }], fichas: ['GAA', 'glutámico', 'GTT', 'valina', 'GUA'], meta: ['GAA', 'glutámico'], alto: 96, pista: 'C con G y T con A.' }, 'CTT se copia GAA, que indica ácido glutámico.')],
  ], 'Copiar, leer de a tres y cuidar las letras.');
}
