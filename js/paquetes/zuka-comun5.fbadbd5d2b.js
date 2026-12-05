// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-icf-cn-2.js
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
    h += K.t(14, 38, 'oxígeno', 's ta', 'start') + [[28, 56], [52, 70], [96, 54], [38, 70], [74, 62]].map(o2).join('') + [[214, 70], [296, 66]].map(o2).join('') +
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
      xpHaz('hoja', 'Temperatura de tres personas al inicio, tras correr y una hora después. Subraya a quien **no** recuperó el equilibrio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['36.5 → 37.8 → 36.6'], ['36.6 → 38.9 → 38.7'], ['36.4 → 37.5 → 36.5']], pista: 'Esa volvió a su valor del comienzo.' }, 'B sigue en 38.7: no volvió.')],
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
;
//#archivo js/explora-icf-cn-2-pasos.js
// Preicfes · Ciencias Naturales, mundo 2 «Célula y Organismos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;

  // Microscopio y lo que se ve en el ocular: k = 0 nada, 1 célula animal, 2 célula vegetal; r1, r2: rótulos.
  const ocular = (v, K) => {
    const cx = 236, cy = 92;
    let s = X.microscopio(78, 168, 1.05) + `<path d="M96 52 L${cx - 60} ${cy - 30} M96 64 L${cx - 60} ${cy + 30}" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>` +
      `<circle cx="${cx}" cy="${cy}" r="70" fill="#000" opacity=".25" filter="url(#xlb-sombra)"/><circle cx="${cx}" cy="${cy}" r="66" fill="#f6f3e8" stroke="#2f3539" stroke-width="6"/>`;
    if (v.k === 1) s += X.celula(cx - 4, cy, 44, 'animal');
    if (v.k === 2) s += X.celula(cx, cy, 44, 'vegetal');
    if (v.r1) s += X.rot(cx, 182, v.r1, 'oscuro');
    if (v.r2) s += X.rot(cx + 46, 22, v.r2, 'oscuro');
    if (v.r3) s += X.rot(78, 22, v.r3);
    return X.foto(s, 200, 'lab');
  };
  // Dos vasos con sal disuelta: a y b granos, nivel na y nb.
  const granos = (x, y, h, nivel, cant) => {
    const ly = y - 3 - (h - 10) * nivel;
    return Array.from({ length: cant }, (_, i) => `<circle cx="${n(x - 24 + ((i * 29) % 48))}" cy="${n(ly + 8 + ((i * 17) % Math.max(6, y - ly - 14)))}" r="2.6" fill="#ffffff" stroke="#8aa9b8" stroke-width=".7"/>`).join('');
  };
  const concentra = (v, K) => X.foto(X.vaso(96, 166, 74, 96, v.na ?? 0.7, 'agua') + granos(96, 166, 96, v.na ?? 0.7, v.a || 0) +
    X.vaso(244, 166, 74, 96, v.nb ?? 0.7, 'agua') + granos(244, 166, 96, v.nb ?? 0.7, v.b || 0) +
    (v.ra ? X.rot(96, 188, v.ra) : '') + (v.rb ? X.rot(244, 188, v.rb) : '') + (v.t ? X.rot(170, 24, v.t, 'oscuro') : ''), 200, 'lab');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Un glóbulo rojo: el agua entra y sale a la vez; r es su tamaño, e y s cuánta agua entra y sale.
  const globulo = (v, K) => {
    const r = v.r, le = 12 + 66 * v.e, ls = 12 + 66 * v.s;
    // Afuera, con a = 6, la misma cantidad de sal por área que adentro: 22 puntos alrededor.
    const fuera = [];
    [36, 66, 126, 150].forEach((y, j) => [24, 60, 96, 132, 168, 204, 240, 276, 312].forEach((x, i) => { if (Math.hypot(x - 170, y - 96) > 69) fuera.push([x + ((i + j) % 3 - 1) * 4, y, (i * 7 + j * 5) % 26]); }));
    let h = fuera.sort((a, b) => a[2] - b[2] || a[0] - b[0]).slice(0, Math.round(v.a / 6 * 22)).map(([x, y]) => K.c(x, y, 4.5, 'fk')).join('');
    h += K.c(170, 96, r, 'ff') + [[-18, -12], [14, -18], [0, 4], [-14, 18], [20, 12], [2, -28]].map(([x, y]) => K.c(170 + x, 96 + y, 4.5, 'fk')).join('') + K.f(v.ref, K.c(170, 96, 46, 'fn d'));
    h += K.f(tope(v.e * 3), VV.flecha(165 - r - le, 96, 165 - r, 96, 'la gr', { fluye: true })) + K.f(tope(v.s * 3), VV.flecha(175 + r, 96, 175 + r + ls, 96, 'lg gr', { fluye: true }));
    h += VV.barra(24, 178, 130, 11, v.e, 'fa', 'agua que entra') + VV.barra(186, 178, 130, 11, v.s, 'fg', 'agua que sale');
    return h + K.t(170, 20, ['', 'el agua va y viene', 'afuera: menos sal', 'se hincha', 'suero: igual sal', 'queda como estaba'][Math.round(v.k)], 'ta') + K.t(170, 214, 'los puntos son sal', 's tm');
  };
  // El riñón guarda o suelta agua para que la sangre quede en su punto (c: de aguada −1 a concentrada 1).
  const rinon = (v, K) => {
    const a = 108 * v.a, u = 108 * v.u;
    let h = K.t(66, 26, 'sangre', 's tf') + K.t(276, 26, 'orina', 's tg') + K.r(24, 36, 84, 114, 'fn', 10) + K.r(27, 147 - a, 78, a, 'ff', 6);
    h += [[14, .12], [40, .3], [62, .16], [24, .5], [52, .6], [68, .44], [12, .76], [36, .84], [58, .78], [68, .9]].map(([x, f]) => K.c(30 + x, 145 - a * f * 0.96, 3.5, 'fk')).join('');
    h += `<path class="xf fv" d="M152 60 C202 50 214 142 160 138 C132 136 144 118 158 110 C170 102 166 90 154 88 C132 82 132 66 152 60 Z"/>` + K.t(170, 160, 'riñón', 's tm');
    h += K.r(240, 36, 72, 114, 'fn', 10) + K.f(0.22 + 0.78 * v.osc, K.r(243, 147 - u, 66, u, 'fG', 6));
    h += K.f(v.g, VV.flecha(144, 124, 111, 124, 'la gr', { fluye: true })) + K.f(v.s, VV.flecha(202, 96, 236, 96, 'lg gr', { fluye: true }));
    h += K.l(60, 188, 280, 188, 'lm') + K.l(170, 179, 170, 197, 'lo gr') + VV.punto(170 + 100 * v.c, 188, 'fA', 7) + K.t(60, 212, 'aguada', 's tm') + K.t(170, 212, 'justa', 's to') + K.t(276, 212, 'concentrada', 's tm');
    return h + K.f(v.h, VV.chip(170, 235, 'homeostasis', 'fo'));
  };
  // Una célula se vuelve dos con el mismo libro; cada una enciende una receta distinta.
  const recetas = (v, K) => {
    const cel = (x, lit, tono) => K.c(x, 92, 54, 'fv') + [0, 1, 2, 3, 4].map(i => K.r(x - 26, 66 + i * 12, 52, 8, 'fc', 4)).join('') + K.f(lit[1], K.r(x - 26, 66 + lit[0] * 12, 52, 8, tono, 4));
    const xa = 170 - 82 * v.s, xb = 170 + 82 * v.s;
    let h = cel(xa, [1, v.p], 'fG') + cel(xb, [3, v.q], 'fF') + K.f(1 - tope(v.s * 3), K.t(170, 168, 'una sola célula', 's tm'));
    h += K.f(v.o, VV.flecha(12, 82, 58, 82, 'lg gr', { fluye: true }) + VV.flecha(328, 106, 282, 106, 'lf gr', { fluye: true }));
    h += K.f(tope(v.s * 2 - 1), K.t(88, 166, 'piel', '') + K.t(252, 166, 'ojo', ''));
    h += K.f(v.p, VV.onda(50, 180, 76, 4, 25, 0, 'lg gr') + VV.onda(50, 192, 76, 4, 25, 0.5, 'lg gr') + VV.chip(88, 216, 'queratina', 'fg'));
    h += K.f(v.q, VV.particulas(214, 172, 76, 28, 9, { tono: 'fF', r: 4, a: 8 }) + VV.chip(252, 216, 'pigmentos', 'ff'));
    return h + K.f(v.m, VV.chip(170, 20, 'mismo ADN', 'fa'));
  };

  xpAmplia('icf-cn-celula-1', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: qué es una célula',
        xpMira('dibujo', 'Todo ser vivo está hecho de **células**. Son tan pequeñas que para verlas hace falta un microscopio.', { dib: ocular, v: { k: 0 }, alto: 200 }, [
          ['En la lección de datos viste que se concluye solo con lo que se observa y se mide.', { r3: 'microscopio' }],
          ['Al microscopio, una muestra de mejilla deja ver formas redondeadas: células.', { k: 1 }],
          ['La célula es la pieza más pequeña que está viva, como un ladrillo en una casa.', { k: 1 }],
          ['La envuelve la membrana, una bolsa fina que escoge qué entra y qué sale.', { k: 1, r1: 'membrana' }],
          ['Adentro, el núcleo guarda las instrucciones de la célula.', { k: 1, r1: 'membrana', r2: 'núcleo' }],
          ['Las de las plantas tienen además una pared dura por fuera, como una caja.', { k: 2, r1: 'pared + membrana', r2: 'núcleo' }],
        ], 'La célula es la unidad viva: membrana que escoge, núcleo que manda y, en plantas, pared.'),
        xpHaz('hoja', 'Cada parte tiene su oficio. Subraya la parte que **escoge** qué entra y qué sale de la célula.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El núcleo'], ['La membrana'], ['La pared de las plantas']], pista: 'Esa parte guarda instrucciones o solo da firmeza. Busca la bolsa que deja pasar unas cosas y otras no.' }, 'La membrana es la puerta: deja pasar unas sustancias y otras no.')],
      ['Desde cero: qué es estar concentrado',
        xpMira('dibujo', 'Para entender cómo se mueve el agua hacen falta tres palabras: **soluto**, **solvente** y **concentración**.', { dib: concentra, v: { a: 0, b: 0, na: 0.7, nb: 0.7 }, alto: 200 }, [
          ['Se echa sal en agua: la sal es el soluto y el agua, el solvente.', { a: 8, ra: 'sal en agua' }],
          ['Concentración es cuánta sal hay en cada porción de agua.', { a: 8, ra: '8 granos' }],
          ['Al lado, la misma sal en la mitad del agua.', { a: 8, b: 8, nb: 0.35, ra: '8 granos', rb: '8 granos' }],
          ['Esa está más concentrada, como un jugo cargado.', { a: 8, b: 8, nb: 0.35, ra: 'menos concentrada', rb: 'más concentrada' }],
          ['La de la izquierda es como un jugo aguado.', { a: 8, b: 8, nb: 0.35, ra: 'menos concentrada', rb: 'más concentrada' }],
          ['La membrana deja pasar el agua, casi no la sal: eso decide hacia dónde va.', { a: 8, b: 8, nb: 0.35, t: 'pasa el agua, no la sal' }],
        ], 'Más soluto en la misma agua, o el mismo soluto en menos agua: más concentrado.'),
        xpHaz('hoja', 'Subraya el vaso **más concentrado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['200 mL de agua con 2 cucharadas de sal'], ['100 mL de agua con 2 cucharadas de sal'], ['200 mL de agua con 1 cucharada de sal']], pista: 'Compara cuánta sal le toca a cada porción de agua, no solo cuánta sal hay.' }, 'La misma sal en menos agua: le toca más a cada porción.')],
    ],
    despues: [
      ['Más difícil: el agua no se detiene',
        xpMira('dibujo', 'Un paso más: el agua cruza la membrana **en los dos sentidos**. Lo que cuenta es hacia dónde pasa más.', { dib: globulo, v: { e: 0, s: 0, a: 6, r: 46, ref: 0, k: 0 }, alto: 222 }, [
          ['El agua entra y sale todo el tiempo de cada célula.', { e: 0.5, s: 0.5, k: 1 }],
          ['Agua pura en la sangre: afuera queda menos concentrado.', { a: 1, k: 2 }],
          ['Entra mucha más agua de la que sale: el glóbulo se hincha.', { e: 1, s: 0.25, r: 62, k: 3 }],
          ['Con igual concentración, entra tanta como sale.', { a: 6, e: 0.5, s: 0.5, r: 46, k: 4 }],
          ['La célula ni se hincha ni se arruga: queda como estaba.', { ref: 1, k: 5 }],
        ], 'Con igual concentración el agua sigue pasando, pero entra tanta como sale.'),
        xpHaz('hoja', 'Unas fresas picadas se dejan con mucho azúcar encima y sueltan jugo. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El azúcar entra a las fresas y las infla.'], ['Afuera quedó más concentrado: sale agua de sus células.'], ['El azúcar rompe la pared y la derrite.']], pista: '¿Dónde quedó más soluto: dentro de la fresa o en el azúcar de afuera?' }, 'El agua va hacia lo más concentrado: sale de la fresa.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante afirma: «una tajada de zanahoria en agua muy salada gana masa». El examen pregunta si tiene razón y **por qué**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque la sal entra y la hace pesar más.'], ['Sí, porque el agua siempre entra a las células.'], ['No, porque pierde agua: afuera está más concentrado.'], ['No, porque la membrana no deja pasar el agua.']] }, [
        ['Decide tú primero: más sal afuera, el agua sale. Pierde masa.', {}],
        ['Esta suena científica, pero la sal casi no cruza.', { luz: [0], nota: { 0: 'razón falsa' } }],
        ['Esta dice «siempre»: depende de dónde hay más soluto.', { luz: [1], nota: { 1: 'absoluto' } }],
        ['Esta dice «No», pero su razón es falsa: el agua sí pasa.', { luz: [3], nota: { 3: 'buen no, mal porqué' } }],
        ['Esta tiene la conclusión y la razón correctas.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Decide el Sí o el No con tu cuenta y luego revisa que el «porque» sea cierto.'),
      xpHaz('hoja', 'Trozos de mango deshidratado pasan la noche en agua de la llave. Alguien dice que se hinchan. ¿Tiene razón?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Sí, porque dentro del mango hay más azúcar y el agua entra.'], ['Sí, porque el agua gasta energía para entrar.'], ['No, porque el agua sale hacia donde hay menos azúcar.'], ['No, porque el mango seco ya no tiene células.']], pista: 'Mira dónde hay más soluto, y si la razón dice algo que no es cierto.' }, 'Adentro está más concentrado: el agua entra sin gastar energía.')],
    cierre: 'Membrana que escoge, agua que va a lo más concentrado, energía para ir en contra y pared que aguanta.',
  });

  // Niveles: célula, tejido, órgano, sistema y organismo (k cuántos se ven).
  const corazon = (x, y, s) => `<path d="M${n(x)} ${n(y + 16 * s)} C${n(x - 22 * s)} ${n(y)} ${n(x - 18 * s)} ${n(y - 18 * s)} ${n(x - 6 * s)} ${n(y - 14 * s)} C${n(x - 2 * s)} ${n(y - 13 * s)} ${n(x)} ${n(y - 10 * s)} ${n(x)} ${n(y - 8 * s)} C${n(x)} ${n(y - 10 * s)} ${n(x + 2 * s)} ${n(y - 13 * s)} ${n(x + 6 * s)} ${n(y - 14 * s)} C${n(x + 18 * s)} ${n(y - 18 * s)} ${n(x + 22 * s)} ${n(y)} ${n(x)} ${n(y + 16 * s)}Z" fill="url(#xlb-l-rojo)" stroke="#8b1222" stroke-width="1.2"/>` +
    `<path d="M${n(x - 8 * s)} ${n(y - 6 * s)} q4 -4 8 -2" stroke="#fff" stroke-opacity=".5" fill="none"/>`;
  const tejido = (x, y) => [0, 1, 2].flatMap(i => [0, 1, 2].map(j => `<rect x="${n(x - 24 + i * 16)}" y="${n(y - 24 + j * 16)}" width="15" height="15" rx="4" fill="url(#xlb-celula)" stroke="#b5527d" stroke-width=".8"/><circle cx="${n(x - 16.5 + i * 16)}" cy="${n(y - 16.5 + j * 16)}" r="2.6" fill="url(#xlb-nucleo)"/>`)).join('');
  const sistema = (x, y) => `<path d="M${x} ${y - 26} C${x + 30} ${y - 26} ${x + 30} ${y + 30} ${x} ${y + 30} C${x - 30} ${y + 30} ${x - 30} ${y - 26} ${x} ${y - 26}" stroke="#c0392b" stroke-width="3" fill="none"/>` +
    `<path d="M${x - 4} ${y - 30} C${x - 36} ${y - 34} ${x - 36} ${y + 36} ${x - 4} ${y + 34}" stroke="#2949b8" stroke-width="2.4" fill="none" opacity=".85"/>` + corazon(x, y, 0.9);
  const niveles = (v, K) => {
    const P = [[36, 'célula'], [102, 'tejido'], [170, 'órgano'], [236, 'sistema'], [302, 'organismo']], k = v.k || 0;
    let s = '';
    if (k >= 1) s += X.celula(36, 100, 18, 'animal');
    if (k >= 2) s += tejido(102, 100);
    if (k >= 3) s += corazon(170, 98, 1.5);
    if (k >= 4) s += sistema(236, 98);
    if (k >= 5) s += X.persona(302, 160, 1.2, '#3f6fb5');
    for (let i = 1; i < Math.min(k, 5); i++) s += X.flecha(P[i - 1][0] + 22, 150, P[i][0] - 22, 150);
    P.slice(0, k).forEach(([x, t]) => { s += X.rot(x, 182, t); });
    if (v.t) s += X.rot(170, 24, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-celula-2', {
    conecta: 'icf-cn-celula-1',
    desde: [
      ['Desde cero: de la célula al cuerpo',
        xpMira('dibujo', 'Un cuerpo tiene billones de células, pero no están revueltas: se organizan por **niveles**, de lo más pequeño a lo más grande.', { dib: niveles, v: { k: 0 }, alto: 200 }, [
          ['En la lección de transporte viste que cada célula toma y saca sustancias por su membrana.', { k: 1 }],
          ['Muchas células parecidas juntas forman un tejido, como ladrillos en un muro.', { k: 2 }],
          ['Varios tejidos forman un órgano, como el corazón.', { k: 3 }],
          ['Órganos que trabajan juntos forman un sistema: corazón, venas y arterias.', { k: 4 }],
          ['Todos los sistemas juntos forman el organismo: tú.', { k: 5 }],
          ['Mantener estable el interior de todo eso se llama homeostasis.', { k: 5, t: 'homeostasis = estable por dentro' }],
        ], 'Célula, tejido, órgano, sistema y organismo: cada nivel está hecho del anterior.'),
        xpHaz('hoja', 'Pon al margen el nivel de cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['sistema', 'órgano', 'tejido'], meta: [1, 2, 0], paras: [['El estómago'], ['Una capa de células del músculo'], ['Boca, estómago e intestinos trabajando juntos']], pista: 'Alguno no va ahí: ¿es una capa de células, una pieza o un equipo de piezas?' }, 'Capa de células: tejido. Pieza: órgano. Equipo: sistema.')],
    ],
    despues: [
      ['Más difícil: el riñón y el agua',
        xpMira('dibujo', 'Un caso que mezcla esta lección con la anterior: el riñón cuida que la sangre no quede ni muy **aguada** ni muy **concentrada**.', { dib: rinon, v: { a: 0.65, c: 0, u: 0.3, osc: 0.5, g: 0, s: 0, h: 0 }, alto: 250 }, [
          ['Sin beber, la sangre se concentra.', { a: 0.45, c: 0.9 }],
          ['El riñón guarda agua: la orina sale poca y oscura.', { u: 0.12, osc: 1, g: 1, c: 0.35, a: 0.55 }],
          ['Con mucha agua, la sangre se diluye.', { a: 0.95, c: -0.9, g: 0 }],
          ['El riñón suelta el sobrante: orina abundante y clara.', { u: 0.85, osc: 0, s: 1, c: -0.15, a: 0.72 }],
          ['Dos respuestas opuestas para una misma meta: eso es homeostasis.', { c: 0, a: 0.65, u: 0.4, osc: 0.5, s: 0, h: 1 }],
        ], 'El riñón guarda o suelta agua para que la sangre quede con la misma concentración.'),
        xpHaz('hoja', 'Un ciclista suda dos litros y no bebe nada. Subraya lo que hace su riñón.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Suelta más agua para limpiar el cuerpo.'], ['Guarda agua: orina poca y concentrada.'], ['Deja de funcionar hasta que beba.']], pista: 'Al sudar, la sangre perdió agua. ¿Qué conviene: soltar más o guardar?' }, 'Perdió agua: el riñón la guarda para no concentrar la sangre.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se mide cada hora la temperatura de una persona que pasa de un cuarto frío a uno caliente. ¿Qué serie muestra que **mantiene el equilibrio**?', { letras: ['A', 'B', 'C', 'D'], paras: [['36.5 → 33.0 → 39.0 °C'], ['36.5 → 36.7 → 36.6 °C'], ['36.5 → 37.5 → 38.5 °C'], ['La misma del cuarto en cada hora']] }, [
        ['Homeostasis no es que nada cambie: es volver cerca del valor normal.', {}],
        ['Esta sigue al cuarto: baja con el frío y sube con el calor.', { luz: [0], nota: { 0: 'sigue al ambiente' } }],
        ['Esta sube y no vuelve: el equilibrio se perdió.', { luz: [2], nota: { 2: 'no vuelve' } }],
        ['Esta confunde el cuerpo con el aire del cuarto.', { luz: [3], nota: { 3: 'otra cosa' } }],
        ['Esta cambia muy poco y se queda cerca de 36.5: es la respuesta.', { luz: [1], nota: { 1: 'equilibrio' } }],
      ], 'En las series busca la que se queda cerca de su valor aunque el ambiente cambie.'),
      xpHaz('hoja', 'La temperatura de un lagarto sube y baja con la del sol; la de un perro casi no cambia. ¿Qué lo explica?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['El perro regula su temperatura por dentro; el lagarto depende del ambiente.'], ['El lagarto no tiene células.'], ['El perro no tiene sangre.'], ['Los dos regulan su temperatura de la misma forma.']], pista: 'Hay opciones falsas sobre el cuerpo o que contradicen lo que dice la pregunta. ¿Quién se mantiene estable?' }, 'El perro mantiene su temperatura; el lagarto usa el sol.')],
    cierre: 'Células en niveles, un interior que vuelve a su valor y sistemas que trabajan en equipo.',
  });

  // Célula con núcleo y la doble hélice del ADN al lado (k: 0 hélice, 1 letras, 2 gen, 3 proteína).
  const BASE = 'ATGCGTACCATG', PAR = { A: 'T', T: 'A', G: 'C', C: 'G' }, COL = { A: '#e2544a', T: '#f2c230', G: '#3fb56a', C: '#3f8ee0' };
  const helice = (v, K) => {
    const k = v.k || 0, x0 = 150, dx = 15, yc = 92, A = 34;
    let s = X.celula(66, 96, 44, 'animal') + `<path d="M74 86 L${x0 - 6} 46 M74 108 L${x0 - 6} 140" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".8"/>` +
      `<rect x="${x0 - 8}" y="40" width="${dx * 12 + 10}" height="106" rx="10" fill="#0d1a2b" opacity=".85"/>`;
    const y1 = i => yc + A * Math.sin(i * 0.55), y2 = i => yc - A * Math.sin(i * 0.55);
    for (let i = 0; i < 12; i++) {
      const x = x0 + 4 + i * dx, a = y1(i), b = y2(i), m = (a + b) / 2, B = BASE[i];
      if (Math.abs(a - b) < 8) continue;
      s += `<line x1="${n(x)}" y1="${n(a)}" x2="${n(x)}" y2="${n(m)}" stroke="${COL[B]}" stroke-width="5"/><line x1="${n(x)}" y1="${n(m)}" x2="${n(x)}" y2="${n(b)}" stroke="${COL[PAR[B]]}" stroke-width="5"/>`;
      const letra = (y, L) => `<text x="${n(x)}" y="${n(y)}" fill="${COL[L]}" font-size="9" font-weight="700" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${L}</text>`;
      if (k >= 1) s += letra(Math.max(a, b) + 13, a > b ? B : PAR[B]) + letra(Math.min(a, b) - 6, a > b ? PAR[B] : B);
    }
    const tira = f => `<polyline points="${Array.from({ length: 45 }, (_, j) => { const i = j / 4; return `${n(x0 + 4 + i * dx)},${n(f(i))}`; }).join(' ')}" stroke="url(#xlb-metal)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s += tira(y1) + tira(y2);
    if (k >= 2) s += `<path d="M${x0 + 2} 34 v-6 h${dx * 6} v6" stroke="#ffe25a" stroke-width="2" fill="none"/>` + X.rot(x0 + 2 + dx * 3, 22, 'un gen = una receta', 'oscuro');
    if (k >= 3) s += [0, 1, 2, 3, 4, 5].map(j => `<circle cx="${n(x0 + 10 + j * 22)}" cy="170" r="8" fill="${['#e2544a', '#3fb56a', '#3f8ee0', '#f2c230', '#c79bf0', '#e2544a'][j]}" stroke="#1d2328" stroke-width=".8"/>`).join('') + X.rot(x0 + 64, 192, 'proteína: aminoácidos en fila');
    if (v.r) s += X.rot(66, 168, v.r);
    return X.foto(s, 206, 'lab');
  };

  xpAmplia('icf-cn-celula-3', {
    conecta: 'icf-cn-celula-1',
    desde: [
      ['Desde cero: un recetario en cada célula',
        xpMira('dibujo', 'En el núcleo hay una molécula larguísima, el **ADN**. Es como un libro de recetas que dice qué fabricar y cómo.', { dib: helice, v: { k: 0 }, alto: 206 }, [
          ['En la lección de la célula viste que el núcleo guarda las instrucciones.', { r: 'núcleo' }],
          ['Esas instrucciones son el ADN: dos tiras enrolladas como una escalera torcida.', {}],
          ['Está escrito con solo cuatro letras: A, T, G y C.', { k: 1 }],
          ['Las letras van en parejas fijas: A con T y G con C.', { k: 1 }],
          ['Un gen es un tramo del ADN: una receta para una proteína.', { k: 2 }],
          ['Las proteínas son los platos que hacen el trabajo, como la queratina del pelo.', { k: 3 }],
        ], 'ADN: el recetario. Gen: una receta. Proteína: lo que se fabrica con ella.'),
        xpHaz('hoja', 'En el ADN cada letra tiene una pareja fija. Subraya la pareja correcta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['A con G'], ['G con C'], ['T con C']], pista: 'En el ADN la A siempre va con la T. ¿Con quién queda la G?' }, 'A con T y G con C: así se arman los peldaños.')],
    ],
    despues: [
      ['Más difícil: el mismo libro, otras recetas',
        xpMira('dibujo', 'Algo que confunde: casi todas tus células tienen **el mismo ADN**. Entonces, ¿por qué una neurona no se parece a una célula de la piel?', { dib: recetas, v: { s: 0, o: 0, p: 0, q: 0, m: 0 }, alto: 232 }, [
          ['Todas vienen de una sola célula: copiaron el mismo libro.', { s: 1 }],
          ['Pero cada una abre el libro en páginas distintas.', { o: 1 }],
          ['La de la piel fabrica queratina.', { p: 1 }],
          ['La del ojo fabrica las proteínas que captan la luz.', { q: 1 }],
          ['Distintas proteínas, distinto trabajo, mismo ADN.', { m: 1 }],
        ], 'Las células de un cuerpo comparten el ADN y se diferencian por los genes que leen.'),
        xpHaz('hoja', 'Subraya lo cierto sobre una neurona y una célula del hígado de la misma persona.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tienen ADN distinto.'], ['Tienen el mismo ADN, pero leen genes distintos.'], ['La neurona no tiene ADN.']], pista: 'Las dos vienen de la misma primera célula. ¿Qué cambia entonces?' }, 'El libro es el mismo; las recetas que se leen, no.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tramo de ADN dice **TAC CGA**. Se copia a ARN y se lee. El examen pregunta qué afirmación es correcta.', { letras: ['A', 'B', 'C', 'D'], paras: [['El ARN es TAC CGA, igual al ADN.'], ['El ARN es AUG GCU e indica dos aminoácidos.'], ['El ARN es ATG GCT, con T.'], ['El ARN es AUG GCU e indica seis aminoácidos.']] }, [
        ['Haz tú la copia: T da A, A da U, C da G y G da C.', {}, '$\\text{TAC} \\to \\text{AUG} \\qquad \\text{CGA} \\to \\text{GCU}$'],
        ['Esta no copia nada: deja el ADN igual.', { luz: [0], nota: { 0: 'sin copiar' } }],
        ['Esta usa T: el ARN no tiene T, tiene U.', { luz: [2], nota: { 2: 'T en el ARN' } }],
        ['Esta cuenta letras, no codones: son 6 letras y 2 codones.', { luz: [3], nota: { 3: 'letras ≠ codones' } }],
        ['Copia bien y cuenta de tres en tres: es la respuesta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Copia letra por letra, cambia T por U y cuenta aminoácidos de tres en tres.'),
      xpHaz('hoja', 'Un tramo de ADN dice **GGA TTC**. ¿Cuál es su ARN y cuántos aminoácidos indica?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['CCT AAG, dos aminoácidos'], ['GGA UUC, dos aminoácidos'], ['CCU AAG, dos aminoácidos'], ['CCU AAG, seis aminoácidos']], pista: 'Revisa tres cosas: que cada letra cambie por su pareja, que no quede T y que cuentes de a tres.' }, 'GGA da CCU y TTC da AAG: dos codones, dos aminoácidos.')],
    cierre: 'ADN en el núcleo, copia en ARN con U, lectura de tres en tres y mismas recetas en todo el cuerpo.',
  });
}
;
//#archivo js/explora-icf-cn-3.js
// Preicfes · Ciencias Naturales, mundo 3 «Movimiento y Fuerzas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Gráfica posición contra tiempo: q son las posiciones de 0 a 4 s; n cuántas se ven.
  const X = t => 56 + t * 62, Y = q => 168 - q * 1.5;
  const pos = (v, K) => K.l(56, 168, 318, 168, 'lm') + K.l(56, 168, 56, 18, 'lm') + [0, 30, 60, 90].map(k => K.l(56, Y(k), 314, Y(k), 'ls') + K.t(48, Y(k) + 4, k, 's tm', 'end')).join('') + [0, 1, 2, 3, 4].map(t => K.t(X(t), 184, t, 's tm')).join('') + K.t(318, 200, 'segundos', 's tm', 'end') + K.t(60, 14, 'metros', 's tm', 'start') + K.pl(v.q.slice(0, v.n).map((q, t) => [X(t), Y(q)]), 'la gr') + v.q.slice(0, v.n).map((q, t) => K.c(X(t), Y(q), 5, 'fA')).join('') + K.t(190, 30, v.t || '', 'ta');
  // Caja con fuerzas hacia la derecha (d) y hacia la izquierda (i).
  const caja = (v, K) => K.l(20, 150, 320, 150, 'lm') + K.r(140, 100, 60, 50, 'fa', 4) + (v.d > 1 ? K.ar(200, 125, 200 + v.d, 125, 'lg gr') + K.t(204 + v.d / 2, 112, `${Math.round(v.d * 2)} N`, 's tg') : '') + (v.i > 1 ? K.ar(140, 125, 140 - v.i, 125, 'lf gr') + K.t(136 - v.i / 2, 112, `${Math.round(v.i * 2)} N`, 's tf') : '') + K.t(170, 40, v.t || '', 'ta') + K.t(170, 180, v.p || '', 's tm');
  // Torre: dos bolas que caen; y es la altura que han bajado (0 a 1).
  const torre = (v, K) => K.r(40, 30, 30, 140, 'fn', 2) + K.l(20, 172, 320, 172, 'lm') + K.c(120, 40 + v.y * 122, v.r1, 'fA') + K.c(210, 40 + v.z * 122, v.r2, 'fG') + K.t(120, 22, v.a || '', 's ta') + K.t(210, 22, v.b || '', 's tg') + K.t(170, 194, v.t || '', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Tres viajes de 0 a 100 m en 20 s: con dos paradas (t), sin parar (u) y de regreso (r).
  const viajes = (v, K) => {
    const X = m => 40 + m * 2.6, tramos = [[0, 0], [5, 40], [9, 40], [14, 75], [16, 75], [20, 100]];
    const conParadas = t => { for (let i = 1; i < tramos.length; i++) { const [a, p] = tramos[i - 1], [b, q] = tramos[i]; if (t <= b) return p + (q - p) * (t - a) / (b - a); } return 100; };
    const via = (y, rot) => K.l(40, y, 300, y, 'lm') + K.t(40, y - 38, rot, 's tm', 'start');
    const media = y => K.f(v.m, VV.chip(298, y - 36, '5 m/s', 'fg'));
    let h = via(66, 'con dos paradas') + K.f(v.p, VV.chip(X(40), 83, 'paró', 'fc', 'tm') + VV.chip(X(75), 83, 'paró', 'fc', 'tm')) +
      VV.carro(X(conParadas(v.t)), 66, { w: 34, rueda: -v.t * 90 }) + media(66);
    h += K.f(v.b, via(132, 'sin parar') + VV.carro(X(5 * v.u), 132, { w: 34, tono: 'fg', rueda: -v.u * 90 }) + media(132));
    h += K.f(clip(v.r * 4), via(198, 'de regreso') + VV.carro(X(100 - 100 * v.r), 198, { w: 34, tono: 'ff', rueda: v.r * 1800 }) + VV.chip(276, 162, '−5 m/s', 'ff') +
      VV.flecha(X(100 - 100 * v.r) + 56, 188, X(100 - 100 * v.r) + 22, 188, 'lf gr', { fluye: v.s > 0.5 }));
    h += K.f(v.s, K.t(170, 232, 'el − dice hacia dónde va', 'tf'));
    return h + K.t(40, 216, '0 m', 's tm') + K.t(300, 216, '100 m', 's tm') + VV.num(176, 28, Math.round(v.b > 0.01 ? v.u : v.t), 's', 'ta');
  };
  // Tres carritos con la misma salida: la distancia recorrida es proporcional a la aceleración.
  const empujones = (v, K) => {
    const carril = (y, f, m, prog, d, tono, visto) => {
      const x = 92 + d * prog, largo = f * 0.6;
      let s = K.l(14, y, 326, y, 'lm') + K.t(14, y - 47, `${f} N · ${m} kg`, 's', 'start') + VV.flecha(x - 22 - largo, y - 13, x - 22, y - 13, 'lg gr', { fluye: prog > 0.02 && prog < 0.98 }) +
        VV.carro(x, y, { w: 40, tono, rueda: -prog * d * 4 });
      for (let k = 0; k < m / 10; k++) s += K.r(x - 7, y - 30 - k * 12, 16, 10, 'fc', 2);
      return K.f(visto, s + K.f(clip((prog - 0.8) * 5), VV.chip(284, y - 45, `${f / m} m/s²`, 'fg')));
    };
    return carril(66, 40, 10, v.a, 90, 'fa', 1) + carril(134, 80, 10, v.b, 180, 'fa', clip(v.b * 6)) +
      carril(202, 40, 20, v.c, 45, v.l > 0.5 ? 'ff' : 'fa', clip(v.c * 6)) + K.f(v.l, K.t(236, 191, 'como un camión lleno', 's tf')) +
      K.f(v.f, K.t(170, 234, 'F = m · a', 'B ta'));
  };
  // Tres parejas de empujones: iguales, contrarios y cada uno sobre un cuerpo distinto.
  const pares = (v, K) => {
    const par = (y, f, izq, der, dibujo) => K.f(f, dibujo + VV.flecha(146, y, 146 - 62 * f, y, 'lf gr', { fluye: true }) + VV.flecha(194, y, 194 + 62 * f, y, 'la gr', { fluye: true }) +
      K.t(110, y + 20, izq, v.o > 0.5 ? 's tf' : 's tm') + K.t(230, y + 20, der, v.o > 0.5 ? 's ta' : 's tm') +
      K.f(v.i, K.t(56, y + 5, '=', 'b', 'end') + K.t(284, y + 5, '=', 'b', 'start')));
    const bote = `<path class="xf fc" d="M146 30 L194 30 L184 48 L156 48 Z" style="stroke:var(--ink)"/>` + K.l(170, 24, 150, 56, 'lg gr') + VV.onda(40, 70, 260, 3, 40, v.i, 'la');
    const pie = K.c(170, 96, 8, 'fa') + K.l(170, 104, 166, 124, '') + K.l(166, 124, 156, 142, '') + K.l(166, 124, 182, 134, '') + K.l(182, 134, 180, 142, '') + VV.suelo(144, 40, 300);
    const cohete = `<path class="xf fa" d="M150 188 L186 188 L202 200 L186 212 L150 212 Z"/>` + VV.particulas(122, 190, 24, 20, 7, { tono: 'ff', r: 3, t: 0.45, a: 9 });
    return par(38, v.a, 'sobre el agua', 'sobre el bote', bote) + par(122, v.b, 'sobre el suelo', 'sobre el pie', pie) + par(200, v.c, 'sobre el gas', 'sobre el cohete', cohete) +
      K.f(v.o, K.t(170, 240, 'no se anulan: son dos cuerpos', 'tg'));
  };
  // La misma masa colgada de un resorte en tres lugares: el estirón es el peso.
  const resortes = (v, K) => {
    const col = (x, lugar, w, largo, visto, tono, flota) => {
      let d = `M${x} 26`;
      for (let k = 1; k <= 8; k++) d += ` L${x + (k === 8 ? 0 : k % 2 ? 8 : -8)} ${K.n(26 + (14 + largo) * k / 8)}`;
      const y = 40 + largo;
      return K.f(visto, K.l(x - 24, 24, x + 24, 24, 'gr') + `<path class="xl lm" d="${d}"/>` + `<g class="${flota ? 'xv-flota' : ''}">` + VV.bloque(x, y + 36, 56, 36, '60 kg', tono) + `</g>` +
        VV.num(x, 164, w, 'N', 'tg') + K.t(x, 188, lugar, 's tm'));
    };
    return col(58, 'Tierra', v.a > 0.02 ? Math.round(600 * v.a) : '?', 60 * v.a, 1, 'fa', false) + col(170, 'Luna', v.b > 0.02 ? Math.round(100 * v.b) : '?', 10 * v.b, v.l, 'fa', false) +
      col(282, 'lejos de todo', v.s > 0.5 ? '≈ 0' : '?', 0, v.s, 'fa', true) +
      K.f(v.u, VV.chip(104, 214, 'masa: kg', 'fa') + VV.chip(236, 214, 'peso: N', 'fg'));
  };
  // Lanzar desde una montaña muy alta: cada vez más rápido, hasta que se cae «alrededor» de la Tierra.
  const orbita = (v, K) => {
    const cx = 170, cy = 142, R = 66, r0 = 88;
    const vuelo = (grados, k, cls) => {
      if (k < 0.02) return '';
      const pts = [];
      for (let i = 0; i <= 24; i++) { const q = k * i / 24; pts.push(K.at(cx, cy, r0 - (r0 - R) * q * q, 90 - grados * q)); }
      const u = pts.at(-1);
      return K.pl(pts, cls) + K.c(u[0], u[1], 4.5, 'fk');
    };
    let h = `<circle class="xf fo" cx="${cx}" cy="${cy}" r="${R}"/>` + K.t(cx, cy + 5, 'Tierra', 'to') + K.p([[cx - 12, cy - R + 1], [cx, cy - r0 + 4], [cx + 12, cy - R + 1]], 'fc');
    h += vuelo(34, v.a, 'lm gr') + vuelo(92, v.b, 'lg gr');
    if (v.c > 0.02) h += v.c >= 0.99 ? `<circle class="xl la gr" cx="${cx}" cy="${cy}" r="${r0}"/>` : K.arc(cx, cy, r0, 90, 90 - 359 * v.c, 'la gr');
    h += K.f(v.d, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px">${VV.punto(cx, cy - r0, 'fA', 6)}</g>`);
    h += K.f(v.n, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px;--xd:-.35s">${K.c(cx, cy - r0, 5, 'fG')}</g>` + K.t(cx, 254, 'nave y astronauta caen juntos', 'tg'));
    return h + K.f(v.a * (1 - clip(v.b * 3)), K.t(222, 66, 'despacio', 's tm', 'start')) + K.f(v.b * (1 - clip(v.c * 3)), K.t(266, 104, 'más rápido', 's tg', 'start')) +
      K.f(v.c, K.t(cx, 24, 'órbita', 'ta'));
  };

  xpLec('icf-cn-movimiento-1', [
    ['La gráfica cuenta un viaje',
      xpMira('dibujo', 'Empecemos por la idea: la gráfica muestra **dónde está** en cada momento.', { dib: pos, v: { q: [0, 20, 40, 60, 80], n: 1, t: '' }, alto: 206 }, [
        ['A los cero segundos está en cero.', {}],
        ['Cada segundo avanza 20 metros.', { n: 5 }, '$20 \\text{ m cada segundo}$'],
        ['Una recta: la velocidad no cambia.', { t: 'constante' }],
        ['Si se queda en 40, la línea es horizontal: está quieto.', { q: [0, 20, 40, 40, 40], t: 'quieto desde 2 s' }],
        ['Si baja, se devuelve.', { q: [0, 30, 60, 40, 20], t: 'se devuelve' }],
      ], 'Recta: velocidad constante. Horizontal: quieto. Baja: se devuelve.'),
      xpHaz('hoja', 'La posición fue 0, 10, 20, 20, 20 m. Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Avanzó todo el tiempo.'], ['Avanzó y luego se quedó quieto.'], ['Se devolvió.']], pista: 'Mira si los números cambian al final.' }, 'De 20 a 20 no cambia: quieto.')],
    ['Más rápido o más lento',
      xpMira('dibujo', 'Segunda idea: la **inclinación** es la velocidad.', { dib: pos, v: { q: [0, 10, 20, 30, 40], n: 5, t: '10 m/s' }, alto: 206 }, [
        ['Diez metros por segundo: poca inclinación.', {}],
        ['Veinte metros por segundo: más empinada.', { q: [0, 20, 40, 60, 80], t: '20 m/s' }],
        ['Si cada segundo avanza más, la línea se curva.', { q: [0, 5, 20, 45, 80], t: 'acelera' }],
        ['Avanza 5, 15, 25 y 35: gana 10 cada vez.', {}, '$15 - 5 = 25 - 15 = 10$'],
        ['Eso es acelerar: cambiar la velocidad.', {}],
      ], 'Velocidad: cuánto cambia la posición. Aceleración: cuánto cambia la velocidad.'),
      xpHaz('fichas', 'Un carro pasa de 12 a 20 m/s en 4 s. Pon cuánto cambió la velocidad y la aceleración.', { slots: [{ x: 110, y: 46, w: 90, et: 'cambio (m/s)' }, { x: 230, y: 46, w: 90, et: 'm/s cada s' }], fichas: ['8', '2', '32', '5', '3'], meta: ['8', '2'], alto: 96, pista: 'Resta las velocidades y reparte en 4 segundos.' }, '$20 - 12 = 8$ y $8 \\div 4 = 2$.')],
    ['Media y signo',
      xpMira('dibujo', 'Tercera idea: la **media** mira todo el viaje y el **signo**, el sentido.', { dib: viajes, v: { t: 0, u: 0, b: 0, m: 0, p: 0, r: 0, s: 0 }, alto: 240 }, [
        ['La media es toda la distancia entre todo el tiempo.', { t: 20, m: 1 }, '$100 \\div 20 = 5$'],
        ['Sin parar da lo mismo.', { b: 1, u: 20 }, '$100 \\div 20 = 5$'],
        ['Por eso la media no cuenta las paradas.', { p: 1 }],
        ['De regreso la velocidad es −5.', { r: 1 }],
        ['El menos indica el sentido, no que vaya despacio.', { s: 1 }],
      ], 'Media: total entre total. Signo: hacia dónde.'),
      xpHaz('fichas', 'Una ciclista hace 30 km en 2 horas, con una parada de media hora incluida. Pon su velocidad media y la que llevó mientras rodaba.', { slots: [{ x: 110, y: 46, w: 90, et: 'media (km/h)' }, { x: 230, y: 46, w: 90, et: 'rodando' }], fichas: ['15', '20', '12', '60', '17'], meta: ['15', '20'], alto: 96, pista: 'La media usa las 2 horas; rodando fue hora y media.' }, '$30 \\div 2 = 15$ y $30 \\div 1.5 = 20$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Dos gráficas de posición se cruzan a los 3 s. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A los 3 s están en el mismo lugar.'], ['A los 3 s van igual de rápido.'], ['Chocan y se detienen.']], pista: 'El eje vertical es la posición.' }, 'El cruce es la misma posición, no la misma velocidad.')],
  ], 'Lee el eje, mira la inclinación y separa media, signo y lugar.');

  xpLec('icf-cn-movimiento-2', [
    ['Juntar las fuerzas',
      xpMira('dibujo', 'Empecemos por la idea: importa la **fuerza neta**, la que resulta de juntar todas.', { dib: caja, v: { d: 30, i: 0, t: '', p: '' }, alto: 196 }, [
        ['Sesenta newtons hacia la derecha.', { t: 'neta: 60 N' }],
        ['El piso frena con veinte: se restan.', { i: 10, t: 'neta: 40 N' }, '$60 - 20 = 40$'],
        ['Si frena con sesenta, la neta es cero.', { i: 30, t: 'neta: 0 N' }, '$60 - 60 = 0$'],
        ['Con neta cero no cambia su movimiento.', { p: 'quieta sigue quieta; si iba, sigue igual' }],
        ['No quiere decir que no haya fuerzas.', {}],
      ], 'Mismo sentido se suma; contrario se resta. Neta cero: no cambia.'),
      xpHaz('dibujo', 'Empujan con 80 N a la derecha. Mueve el roce hasta que la neta sea **30 N**.', { dib: (v, K) => caja({ d: 40, i: v.r / 2, t: `neta: ${80 - v.r} N` }, K), v: { r: 10 }, metas: { r: 50 }, alto: 240, manijas: [{ k: 'r', min: 0, max: 80, paso: 10, et: 'roce (N)' }], lee: v => `$80 - ${v.r} = ${80 - v.r}$`, dice: () => 'El roce va en sentido contrario.' }, '$80 - 50 = 30$.')],
    ['Fuerza, masa y aceleración',
      xpMira('dibujo', 'Segunda idea: la aceleración es la fuerza neta **repartida** en la masa.', { dib: empujones, v: { a: 0, b: 0, c: 0, l: 0, f: 0 }, alto: 244 }, [
        ['Cuarenta newtons sobre diez kilos.', { a: 1 }, '$40 \\div 10 = 4$'],
        ['El doble de fuerza: el doble de aceleración.', { b: 1 }, '$80 \\div 10 = 8$'],
        ['El doble de masa: la mitad.', { c: 1 }, '$40 \\div 20 = 2$'],
        ['Por eso un camión lleno arranca lento.', { l: 1 }],
        ['Se escribe: fuerza neta igual a masa por aceleración.', { f: 1 }, '$F = m \\cdot a$'],
      ], 'Más fuerza, más aceleración; más masa, menos.'),
      xpHaz('fichas', 'Fuerza neta 90 N, masa 30 kg. Pon la aceleración, y la que habría con 60 kg.', { slots: [{ x: 110, y: 46, w: 90, et: 'con 30 kg' }, { x: 230, y: 46, w: 90, et: 'con 60 kg' }], fichas: ['3', '1.5', '6', '2 700', '60'], meta: ['3', '1.5'], alto: 96, pista: 'Divide la fuerza entre la masa.' }, '$90 \\div 30 = 3$ y $90 \\div 60 = 1.5$.')],
    ['Fuerzas por pares',
      xpMira('dibujo', 'Tercera idea: si empujas algo, te **empuja** igual y al contrario.', { dib: pares, v: { a: 0, b: 0, c: 0, i: 0, o: 0 }, alto: 248 }, [
        ['Empujas el agua y ella empuja el bote.', { a: 1 }],
        ['Caminar es que el suelo te empuje.', { b: 1 }],
        ['El cohete sube porque el gas lo empuja.', { c: 1 }],
        ['Son iguales y contrarias.', { i: 1 }],
        ['No se anulan: actúan sobre objetos distintos.', { o: 1 }],
      ], 'Acción y reacción: iguales, contrarias y sobre cuerpos distintos.'),
      xpHaz('hoja', 'Pateas un balón. Subraya la **pareja** de esa fuerza.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El peso del balón'], ['El balón empuja tu pie'], ['El roce del pasto']], pista: 'Debe ser entre los mismos dos: pie y balón.' }, 'Pie y balón se empujan mutuamente.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un tren va recto a 70 km/h sin cambiar. Subraya lo cierto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['No actúa ninguna fuerza.'], ['La del motor es mayor que el roce.'], ['Las fuerzas se equilibran: la neta es cero.']], pista: 'Su movimiento no cambia. ¿Qué dice eso de la neta?' }, 'Velocidad constante: neta cero, aunque haya fuerzas.')],
  ], 'Junta las fuerzas, reparte en la masa y busca la pareja.');

  xpLec('icf-cn-movimiento-3', [
    ['Caer igual',
      xpMira('dibujo', 'Empecemos por la idea: sin aire, **todo cae igual**.', { dib: torre, v: { y: 0, z: 0, r1: 9, r2: 14, a: '1 kg', b: '3 kg', t: '' }, alto: 202 }, [
        ['Dos bolas de masa distinta.', {}],
        ['Se sueltan al tiempo…', { y: 0.5, z: 0.5 }],
        ['…y llegan al tiempo.', { y: 1, z: 1, t: 'llegan juntas' }],
        ['Cada segundo ganan unos 10 m/s.', { t: '10, 20, 30 m/s' }, '$10 \\to 20 \\to 30$'],
        ['En el aire una pluma se demora: el aire la frena.', { t: '' }],
      ], 'Sin aire, la masa no cambia la caída: unos 10 m/s más cada segundo.'),
      xpHaz('fichas', 'Se suelta una piedra. Pon su velocidad a los 2 y a los 5 segundos (10 m/s más cada segundo).', { slots: [{ x: 110, y: 46, w: 90, et: 'a los 2 s' }, { x: 230, y: 46, w: 90, et: 'a los 5 s' }], fichas: ['20', '50', '10', '12', '25'], meta: ['20', '50'], alto: 96, pista: 'Empieza en cero y gana 10 en cada segundo.' }, '$2 \\cdot 10$ y $5 \\cdot 10$.')],
    ['Masa y peso',
      xpMira('dibujo', 'Segunda idea: la **masa** es materia; el **peso**, la fuerza con que te atraen.', { dib: resortes, v: { a: 0, l: 0, b: 0, s: 0, u: 0 }, alto: 232 }, [
        ['En la Tierra, 60 kilos y 600 newtons.', { a: 1 }, '$60 \\cdot 10 = 600$'],
        ['En la Luna, la misma masa.', { l: 1 }],
        ['Pero pesa seis veces menos.', { b: 1 }, '$600 \\div 6 = 100$'],
        ['Lejos de todo, la masa sigue ahí.', { s: 1 }],
        ['Kilogramos para masa; newtons para peso.', { u: 1 }],
      ], 'La masa no cambia de lugar a lugar; el peso, sí.'),
      xpHaz('fichas', 'Una roca de 12 kg pesa 120 N en la Tierra. En la Luna, pon su masa y su peso.', { slots: [{ x: 110, y: 46, w: 90, et: 'masa (kg)' }, { x: 230, y: 46, w: 90, et: 'peso (N)' }], fichas: ['12', '20', '2', '120', '720'], meta: ['12', '20'], alto: 96, pista: 'La masa no cambia; el peso es la sexta parte.' }, 'Masa 12 kg y peso $120 \\div 6 = 20$ N.')],
    ['Orbitar es caer',
      xpMira('dibujo', 'Tercera idea: una **órbita** es caer mientras se avanza de lado.', { dib: orbita, v: { a: 0, b: 0, c: 0, d: 0, n: 0 }, alto: 262 }, [
        ['Toda bola lanzada cae.', { a: 1 }],
        ['Con más velocidad llega más lejos.', { b: 1 }],
        ['Si va muy rápido, el suelo se curva al mismo ritmo.', { c: 1 }],
        ['Cae siempre, pero no llega.', { d: 1 }],
        ['Por eso flotan los astronautas: caen con su nave.', { n: 1 }],
      ], 'La Luna sí cae: cae alrededor de la Tierra.'),
      xpHaz('hoja', '¿Por qué flota una astronauta en la estación? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Allá no hay gravedad.'], ['No tiene masa.'], ['Cae junto con la estación.']], pista: 'La gravedad llega hasta allá y la masa no se pierde.' }, 'Ella y la estación caen a la vez.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se sueltan al tiempo, en el vacío, un tornillo y un papel. Subraya lo que ocurre.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Llegan al tiempo.'], ['Llega antes el tornillo.'], ['El papel flota.']], pista: 'En el vacío no hay aire que frene al papel.' }, 'Sin aire, caen igual.')],
  ], 'Caer igual, pesar distinto y orbitar cayendo.');
}
;
//#archivo js/explora-icf-cn-3-pasos.js
// Preicfes · Ciencias Naturales, mundo 3 «Movimiento y Fuerzas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;
  const txt = (x, y, s, c = '#1d2328', t = 10) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${t}" font-weight="600" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // Una calle con marcas cada 10 m, una persona en la posición p (m) y un cronómetro.
  const calle = (v, K) => {
    const xm = m => 34 + m * 5.4, p = v.p || 0;
    let s = `<rect x="0" y="150" width="340" height="16" fill="#8d8f8f"/><path d="M0 158 H340" stroke="#f4f4f4" stroke-width="1.5" stroke-dasharray="10 8"/>` +
      `<rect x="${xm(0) - 2}" y="70" width="4" height="80" fill="#5b646a"/><rect x="${xm(0) - 18}" y="62" width="36" height="14" rx="2" fill="#2f7d4a"/>` + txt(xm(0), 72, 'esquina', '#ffffff', 8);
    for (let m = 0; m <= 50; m += 10) s += `<rect x="${n(xm(m) - 1)}" y="166" width="2" height="8" fill="#ffffff"/>` + txt(xm(m), 186, `${m} m`, '#ffffff', 9);
    s += X.persona(xm(p), 150, 0.95, '#c0392b') + X.cronometro(296, 46, 22, v.c || '00:00');
    if (v.r) s += X.rot(Math.min(212, Math.max(76, xm(p))), 40, v.r, 'oscuro');
    return X.foto(s, 200, 'campo', 166);
  };
  // Gráfica de velocidad contra tiempo: m = 1 horizontal en 10, 2 sube, 3 pegada al cero.
  const vel = (v, K) => {
    const Xs = t => 56 + t * 62, Y = q => 160 - q * 5;
    let h = K.l(56, 160, 318, 160, 'lm') + K.l(56, 160, 56, 30, 'lm') + [0, 10, 20].map(q => K.l(56, Y(q), 314, Y(q), 'ls') + K.t(48, Y(q) + 4, q, 's tm', 'end')).join('') +
      [0, 1, 2, 3, 4].map(t => K.t(Xs(t), 176, t, 's tm')).join('') + K.t(318, 194, 'segundos', 's tm', 'end') + K.t(60, 22, 'velocidad (m/s)', 's tm', 'start');
    const L = { 1: [10, 10, 10, 10, 10], 2: [0, 5, 10, 15, 20], 3: [0, 0, 0, 0, 0] }[v.m];
    if (L) h += K.pl(L.map((q, t) => [Xs(t), Y(q)]), 'la gr');
    if (v.t) h += K.t(200, 50, v.t, 'ta');
    return h;
  };

  // El libro quieto sobre la mesa y la Tierra: dos fuerzas en equilibrio y el par del peso.
  const clip = x => Math.max(0, Math.min(1, x));
  const libro = (v, K) => {
    let h = `<circle class="xf fo" cx="170" cy="372" r="180"/>` + K.t(170, 222, 'Tierra', 's to') +
      K.r(96, 98, 148, 8, 'fc', 3) + K.l(112, 106, 112, 193, 'lm') + K.l(228, 106, 228, 193, 'lm') + K.r(122, 78, 96, 20, 'fa', 4) + K.t(170, 93, 'libro', 's');
    h += K.f(v.f, VV.flecha(146, 80, 146, 80 + 58 * clip(v.f), 'lf gr') + K.t(138, 132, 'peso', 's tf', 'end') +
      VV.flecha(194, 78, 194, 78 - 58 * clip(v.f), 'la gr') + K.t(202, 32, 'la mesa', 's ta', 'start'));
    h += K.f(v.e, VV.chip(60, 34, 'iguales', 'fc'));
    h += K.f(v.q, `<ellipse class="xl lg d" cx="170" cy="88" rx="70" ry="22"/>` + VV.chip(292, 68, 'mismo', 'fg') + VV.chip(292, 98, 'cuerpo', 'fg'));
    h += K.f(v.d, K.t(52, 158, 'par: en dos', 's') + K.t(52, 174, 'cuerpos', 's'));
    h += K.f(v.p, VV.flecha(146, 214, 146, 214 - 58 * clip(v.p), 'lf gr', { fluye: true }) + VV.chip(262, 150, 'el par', 'ff') + K.t(262, 180, 'libro ↔ Tierra', 's tf'));
    return h;
  };
  xpAmplia('icf-cn-movimiento-1', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: dónde estás y cuánto tardas',
        xpMira('dibujo', 'Para describir un viaje bastan dos medidas: **dónde** está algo y **cuándo**. Con ellas sale la velocidad.', { dib: calle, v: { p: 0 }, alto: 200 }, [
          ['En la lección de datos viste que una tabla junta lo que cambia con lo que se mide.', {}],
          ['Posición: dónde está algo, contado desde un punto cero, aquí la esquina.', { r: 'posición: 0 m' }],
          ['Como cuando dices «estoy a 20 metros de la esquina».', { p: 20, r: 'posición: 20 m' }],
          ['El tiempo se mide con un cronómetro: llegó ahí a los 10 segundos.', { p: 20, c: '00:10', r: '20 m a los 10 s' }],
          ['Velocidad: cuántos metros avanza en cada segundo.', { p: 20, c: '00:10', r: '2 m cada segundo' }, '$20 \\div 10 = 2$'],
          ['Si cada segundo avanza lo mismo, la velocidad es constante.', { p: 40, c: '00:20', r: '40 m a los 20 s' }],
        ], 'Posición: dónde está. Tiempo: cuándo. Velocidad: cuánto avanza en cada segundo.'),
        xpHaz('hoja', 'Cada medida tiene su unidad. Subraya la que es una **velocidad**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['30 metros'], ['5 segundos'], ['3 metros cada segundo']], pista: 'Esa es solo una distancia o solo un tiempo. La velocidad junta las dos.' }, 'Metros por cada segundo: distancia repartida en el tiempo.')],
    ],
    despues: [
      ['Más difícil: la gráfica de velocidad',
        xpMira('dibujo', 'La trampa más común: confundir la gráfica de **posición** con la de **velocidad**. Mira qué dice el eje vertical.', { dib: vel, v: { m: 0 }, alto: 200 }, [
          ['Ahora el eje vertical no dice dónde está, sino qué tan rápido va.', {}],
          ['Una línea horizontal aquí no es quieto: va siempre a 10 m/s.', { m: 1, t: 'velocidad constante' }],
          ['Una línea que sube es acelerar: cada segundo va más rápido.', { m: 2, t: 'acelera' }],
          ['Quieto, en esta gráfica, es estar pegado al cero.', { m: 3, t: 'quieto' }],
          ['Antes de leer cualquier gráfica, mira qué dice cada eje.', {}],
        ], 'En velocidad contra tiempo, horizontal es rapidez constante; quieto es estar en cero.'),
        xpHaz('hoja', 'En una gráfica de **velocidad** contra tiempo, la línea es horizontal en 15 m/s. Subraya lo que pasa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Está quieto.'], ['Va siempre a 15 m/s.'], ['Está frenando.']], pista: 'Esa sería la lectura de una gráfica de posición. Aquí el eje dice velocidad.' }, 'La velocidad no cambia: va parejo a 15 m/s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus sale del paradero, avanza parejo 3 minutos, se detiene 2 en un semáforo y sigue. ¿Qué tabla de **posiciones** (m, cada minuto) lo representa?', { letras: ['A', 'B', 'C', 'D'], paras: [['0, 400, 800, 1200, 1200, 1200, 1600'], ['0, 400, 800, 1200, 0, 0, 400'], ['0, 400, 800, 1200, 1600, 2000, 2400'], ['200, 600, 1000, 1400, 1400, 1400, 1800']] }, [
        ['Revisa tres cosas: dónde empieza, cómo cambia y dónde se repite.', {}],
        ['Esta vuelve al cero: confunde detenerse con regresar.', { luz: [1], nota: { 1: 'regresa' } }],
        ['Esta nunca se detiene: le falta el semáforo.', { luz: [2], nota: { 2: 'no para' } }],
        ['Esta tiene la forma buena, pero no sale del paradero, sale de 200.', { luz: [3], nota: { 3: 'mal comienzo' } }],
        ['Sale de 0, avanza parejo, repite 1200 dos veces y sigue.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'En las tablas de posición, quieto es repetir el número; volver es que baje.'),
      xpHaz('hoja', 'Una ciclista arranca quieta y cada segundo va más rápido. ¿Qué tabla de posiciones (m, cada segundo) la representa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['0, 3, 6, 9, 12'], ['0, 1, 4, 9, 16'], ['0, 5, 5, 5, 5'], ['16, 9, 4, 1, 0']], pista: 'Calcula cuánto avanza en cada segundo. Si va más rápido, cada salto debe ser mayor que el anterior.' }, 'Avanza 1, 3, 5 y 7: cada segundo más que el anterior.')],
    cierre: 'Lee qué dice cada eje: en posición, horizontal es quieto; en velocidad, horizontal es ir parejo.',
  });

  // Soporte con resorte (l = 0 suelto, 1 estirado con la pesa) y una caja que se empuja (e).
  const fuerza = (v, K) => {
    let s = X.soporte(40, 166, 150, 140) + X.resorte(96, 34, v.l ? 76 : 44, v.pesa ? '1 kg' : '');
    s += `<rect x="200" y="122" width="76" height="44" rx="3" fill="#b8844f" stroke="#6b4423"/><path d="M204 136 H272 M204 150 H272" stroke="#6b4423" stroke-width=".8" opacity=".6"/>`;
    if (v.e) s += X.flecha(146, 144, 196, 144) + X.rot(168, 118, v.re || '', 'oscuro');
    if (v.rr) s += X.rot(150, 66, v.rr);
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-movimiento-2', {
    conecta: 'icf-cn-movimiento-1',
    desde: [
      ['Desde cero: qué es una fuerza',
        xpMira('dibujo', 'Para cambiar un movimiento hace falta una **fuerza**. Veamos qué es y cómo se mide.', { dib: fuerza, v: {}, alto: 200 }, [
          ['En la lección de movimiento viste que acelerar es cambiar la velocidad.', {}],
          ['Una fuerza es un empujón o un jalón: lo que puede cambiar un movimiento.', { e: 1, re: 'empujón' }],
          ['Tiene tamaño y dirección: no es igual empujar de lado que hacia arriba.', { e: 1, re: 'tamaño y dirección' }],
          ['Se mide en newtons. Un resorte la mide: entre más se estira, más fuerza.', { e: 1, re: 'empujón', rr: 'dinamómetro' }],
          ['Una bolsa de un kilo lo estira con unos 10 newtons: su peso.', { e: 1, re: 'empujón', l: 1, pesa: 1, rr: '1 kg ≈ 10 N' }],
        ], 'Una fuerza empuja o hala, tiene tamaño y dirección y se mide en newtons.'),
        xpHaz('hoja', 'Subraya lo que **sí** es una fuerza.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La rapidez de un bus'], ['El jalón de una cuerda sobre un balde'], ['La masa de una piedra']], pista: 'Esa describe qué tan rápido va algo o cuánta materia tiene. Busca un empujón o un jalón.' }, 'El jalón de la cuerda tiene tamaño y dirección: es una fuerza.')],
    ],
    despues: [
      ['Más difícil: equilibrio no es acción y reacción',
        xpMira('dibujo', 'Una confusión que el examen aprovecha: dos fuerzas iguales y contrarias **no siempre** son un par de acción y reacción.', { dib: libro, v: { f: 0, e: 0, q: 0, d: 0, p: 0 }, alto: 232 }, [
          ['Sobre el libro hay dos fuerzas: peso y empuje de la mesa.', { f: 1 }],
          ['Son iguales y contrarias, y el libro sigue quieto.', { e: 1 }],
          ['Pero las dos están sobre el mismo cuerpo: eso es equilibrio.', { q: 1 }],
          ['Un par de acción y reacción actúa sobre cuerpos distintos.', { d: 1 }],
          ['La Tierra hala al libro y el libro hala a la Tierra: ese es el par.', { p: 1 }],
        ], 'Equilibrio: fuerzas sobre el mismo cuerpo. Par: entre dos cuerpos, una sobre cada uno.'),
        xpHaz('hoja', 'Una lámpara cuelga quieta de un cable. Subraya la pareja de acción y reacción del **peso** de la lámpara.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El cable hala la lámpara hacia arriba.'], ['La lámpara hala a la Tierra hacia arriba.'], ['El techo sostiene el cable.']], pista: 'El peso es entre la Tierra y la lámpara. Su pareja debe ser entre esos mismos dos.' }, 'Si la Tierra hala la lámpara, la lámpara hala a la Tierra.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un ascensor sube con velocidad constante. Alguien afirma que el cable hala **más** de lo que pesa el ascensor. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque si sube, la fuerza hacia arriba debe ganar.'], ['Sí, porque un cable siempre hala más que el peso.'], ['No, porque con velocidad constante la neta es cero: hala igual al peso.'], ['No, porque sobre el ascensor no actúa ninguna fuerza.']] }, [
        ['Decide primero: velocidad constante, nada cambia. Neta cero.', {}],
        ['Esta es la intuición de todos los días, y es falsa.', { luz: [0], nota: { 0: 'intuición' } }],
        ['Esta dice «siempre»: al arrancar sí gana, pero ya no.', { luz: [1], nota: { 1: 'absoluto' } }],
        ['Buen «No», mala razón: hay peso y hay jalón del cable.', { luz: [3], nota: { 3: 'razón falsa' } }],
        ['Esta tiene la conclusión y el porqué correctos.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Velocidad constante, en cualquier dirección, quiere decir fuerza neta cero.'),
      xpHaz('hoja', 'Una caja de 20 kg recibe 100 N hacia la derecha y 40 N hacia la izquierda. ¿Qué le pasa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Acelera hacia la derecha, 3 m/s más cada segundo.'], ['Acelera 7 m/s más cada segundo, sumando las fuerzas.'], ['Acelera 5 m/s más cada segundo, sin restar la de 40 N.'], ['Se queda quieta porque hay fuerzas contrarias.']], pista: 'Primero la neta: las contrarias se restan. Después reparte entre la masa.' }, 'Neta $100 - 40 = 60$ N y $60 \\div 20 = 3$.')],
    cierre: 'Fuerza neta: se suman o se restan; se reparte en la masa; equilibrio y par de acción no son lo mismo.',
  });

  // La Tierra con personas paradas alrededor y objetos que caen hacia el centro.
  const tierra = (v, K) => {
    const cx = 170, cy = 110, R = 50, k = v.k || 0;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#7fb8e6" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#xlb-l-azul)"/>` +
      `<path d="M${cx - 30} ${cy - 30} q18 -14 30 -2 q10 12 -4 22 q-16 6 -26 -6z M${cx + 8} ${cy + 6} q22 -8 30 8 q2 20 -18 24 q-18 -6 -12 -32z M${cx - 40} ${cy + 12} q10 -4 14 8 q-4 12 -14 6z" fill="url(#xlb-hoja)" opacity=".9"/>` +
      `<circle cx="${cx - 18}" cy="${cy - 22}" r="16" fill="#fff" opacity=".12"/>`;
    if (k >= 3) [0, 90, 180, 270].forEach(a => { s += `<g transform="rotate(${a} ${cx} ${cy})">${X.persona(cx, cy - R, 0.7, ['#c0392b', '#3f6fb5', '#2f7d4a', '#8e44ad'][a / 90])}</g>`; });
    if (k >= 2) (k >= 3 ? [45, 135, 225, 315] : [45]).forEach(a => {
      const r = Math.PI * (a - 90) / 180, P = d => [cx + d * Math.cos(r), cy + d * Math.sin(r)];
      s += `<circle cx="${n(P(100)[0])}" cy="${n(P(100)[1])}" r="7" fill="url(#xlb-l-rojo)" stroke="#8b1222"/>` + X.flecha(...P(90), ...P(64), '#ffe25a');
    });
    if (k >= 4) s += X.rot(cx, 218, 'el jalón de la Tierra sobre ti: tu peso', 'oscuro');
    if (v.t) s += X.rot(cx, 16, v.t);
    return X.foto(s, 228, 'noche');
  };
  // Dos hojas que caen: a (bola) y b (plana), de 0 (arriba) a 1 (piso).
  const hojas = (v, K) => {
    const y = f => 40 + f * 112, ya = y(v.a || 0), yb = y(v.b || 0);
    let s = `<circle cx="110" cy="${n(ya)}" r="13" fill="#f4f6f7" stroke="#9aa5ab"/><path d="M100 ${n(ya - 4)} l8 6 l6 -9 M104 ${n(ya + 7)} l9 -3 l5 6" stroke="#9aa5ab" fill="none"/>` +
      `<g transform="rotate(-8 230 ${n(yb)})"><rect x="200" y="${n(yb - 2)}" width="62" height="4" fill="#f4f6f7" stroke="#9aa5ab"/></g>`;
    if (v.aire) s += [210, 230, 250].map(x => X.flecha(x, yb + 30, x, yb + 10, '#7fd3ff')).join('') + X.rot(300, yb + 24, 'aire');
    if (v.r) s += X.rot(110, 190, 'hoja en bola') + X.rot(230, 190, 'hoja plana');
    if (v.t) s += X.rot(170, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-movimiento-3', {
    conecta: 'icf-cn-movimiento-2',
    desde: [
      ['Desde cero: qué es la gravedad',
        xpMira('dibujo', 'Si sueltas algo, cae. La fuerza que lo hala se llama **gravedad**, y funciona igual en cualquier lugar del planeta.', { dib: tierra, v: { k: 1 }, alto: 228 }, [
          ['En la lección de fuerzas viste que una fuerza cambia el movimiento y se mide en newtons.', {}],
          ['La gravedad es una fuerza de atracción: todo lo que tiene masa atrae a lo demás.', { k: 1, t: 'todo lo que tiene masa atrae' }],
          ['La Tierra tiene muchísima masa: por eso su jalón se nota tanto.', { k: 2 }],
          ['Todo cae hacia su centro: «abajo» es hacia el centro, también al otro lado.', { k: 3 }],
          ['Ese jalón de la Tierra sobre ti es tu peso.', { k: 4 }],
        ], 'La gravedad atrae todo hacia el centro de la Tierra; ese jalón es el peso.'),
        xpHaz('hoja', 'Subraya hacia dónde cae una piedra que se suelta en la Antártida.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hacia el espacio, porque allá está «abajo» en el mapa.'], ['Hacia el centro de la Tierra, como en todas partes.'], ['Hacia el norte, donde hay más tierra.']], pista: 'El mapa no decide para dónde se cae. ¿Hacia dónde hala la Tierra?' }, 'En todo el planeta, abajo es hacia el centro de la Tierra.')],
    ],
    despues: [
      ['Más difícil: con aire, la forma importa',
        xpMira('dibujo', 'En el vacío todo cae igual. Pero aquí hay aire, y el aire **frena** según la forma. Mira dos hojas de papel idénticas.', { dib: hojas, v: { a: 0, b: 0 }, alto: 200 }, [
          ['Dos hojas iguales: una arrugada en bola y otra plana.', { r: 1 }],
          ['Tienen la misma masa, así que pesan lo mismo.', { r: 1, t: 'mismo peso' }],
          ['Se sueltan juntas: la bola llega primero.', { a: 1, b: 0.4 }],
          ['La hoja plana empuja más aire y el aire la frena más.', { a: 1, b: 0.45, aire: 1 }],
          ['No es el peso: es cuánta superficie choca con el aire.', { a: 1, b: 1 }],
          ['Por eso un paracaídas grande baja despacio.', { a: 1, b: 1, t: 'más superficie, más freno' }],
        ], 'Con aire, la forma cambia la caída: más superficie, más freno, aunque el peso sea igual.'),
        xpHaz('hoja', 'Un paracaidista abre el paracaídas y baja más despacio. Subraya por qué.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Pierde masa al abrirlo.'], ['El paracaídas empuja mucho aire y el aire lo frena.'], ['Allá arriba se acaba la gravedad.']], pista: 'Su masa y la gravedad siguen iguales. ¿Qué cambió al abrir la tela?' }, 'Más superficie empuja más aire: más freno.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se suelta una llave desde un balcón, sin contar el aire. ¿Qué tabla muestra su **velocidad** (m/s) cada segundo?', { letras: ['A', 'B', 'C', 'D'], paras: [['0, 10, 20, 30'], ['0, 10, 10, 10'], ['0, 5, 20, 45'], ['10, 20, 30, 40']] }, [
        ['Recuerda: parte quieta y gana unos 10 m/s cada segundo.', {}],
        ['Esta deja de ganar velocidad: la gravedad no se apaga.', { luz: [1], nota: { 1: 'no acelera' } }],
        ['Esos son los metros que baja, no su velocidad: otro eje.', { luz: [2], nota: { 2: 'es la distancia' } }],
        ['Esta tiene buen ritmo, pero no parte de cero: se soltó quieta.', { luz: [3], nota: { 3: 'mal comienzo' } }],
        ['Parte de 0 y suma 10 cada segundo: es la respuesta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Fíjate qué mide la tabla: velocidad suma 10 cada segundo; distancia crece cada vez más.'),
      xpHaz('hoja', 'En el vacío se sueltan juntas una bola de 2 kg y otra de 6 kg. ¿Qué afirmación es correcta?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La de 6 kg cae tres veces más rápido.'], ['Caen igual, pero la de 6 kg pesa tres veces más.'], ['Caen igual porque pesan lo mismo.'], ['La de 2 kg llega primero por ser liviana.']], pista: 'Separa dos ideas: cómo caen y cuánto pesan. Una opción acierta en lo primero con una razón falsa.' }, 'Caen igual; el peso sí depende de la masa.')],
    cierre: 'Todo cae hacia el centro de la Tierra; sin aire caen igual, pero el peso depende de la masa.',
  });
}
;
//#archivo js/explora-icf-cn-4.js
// Preicfes · Ciencias Naturales, mundo 4 «Materia y Mezclas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Doce partículas que se separan: s de 0 (sólido) a 1 (gas).
  const PX = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]], GX = [[78, 44], [150, 36], [224, 50], [262, 92], [84, 104], [140, 82], [196, 100], [250, 140], [74, 152], [124, 136], [178, 150], [222, 156]], LX = [[70, 160], [104, 158], [138, 161], [172, 158], [206, 160], [240, 159], [268, 150], [86, 136], [120, 132], [156, 135], [192, 133], [228, 136]];
  const part = (v, K) => K.r(56, 24, 228, 148, 'fn', 8) + PX.map(([i, j], k) => { const S = [119 + i * 34, 94 + j * 32], A = v.s <= 1 ? S : LX[k], B = v.s <= 1 ? LX[k] : GX[k], f = v.s <= 1 ? v.s : v.s - 1; return K.c(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 10, 'fA'); }).join('') + K.t(170, 194, v.t || '', 'ta');
  // Temperatura contra tiempo; n: tramos que se ven.
  const CUR = [[40, 150], [70, 128], [130, 128], [190, 56], [290, 56]];
  const curva = (v, K) => K.l(40, 166, 320, 166, 'lm') + K.l(40, 166, 40, 24, 'lm') + K.t(32, 132, '0', 's tm', 'end') + K.t(32, 60, '100', 's tm', 'end') + K.t(44, 16, '°C', 's tm', 'start') + K.t(318, 184, 'tiempo', 's tm', 'end') + K.pl(CUR.slice(0, Math.round(v.n) + 1), 'la gr') + K.t(190, 36, v.t || '', 'ta');
  // Vaso con soluto: d disueltos (puntos) y q en el fondo.
  const vaso = (v, K) => K.r(100, 40, 140, 120, 'fn', 6) + Array.from({ length: Math.round(v.d) }, (_, i) => K.c(116 + (i * 37) % 112, 54 + (i * 23) % 80, 4, 'fA')).join('') + Array.from({ length: Math.round(v.q) }, (_, i) => K.r(108 + i * 12, 148, 9, 9, 'fF', 1)).join('') + K.t(170, 186, v.t || '', 'ta') + K.t(170, 24, v.p || '', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // 10 g repartidos en 20 cm³ (cada cubo medio lleno) y, abajo, quién flota.
  const densidad = (v, K) => {
    let h = K.f(v.c, K.t(159, 24, 'madera: 10 g en 20 cm³', 'tg'));
    for (let k = 0; k < 20; k++) {
      const x = 40 + (k % 10) * 24, y = 36 + Math.floor(k / 10) * 24;
      h += K.r(x, y, 22, 22, 'fc', 3) + K.f(tope(v.c * 20 - k), K.r(x, y, 22, 22, 'fn', 3)) + K.r(x, y + 22 - 11 * v.r, 22, 11 * v.r, 'fg', 2);
    }
    h += K.f(v.r, K.t(159, 102, '0.5 g en cada cm³', 's tg')) + K.f(v.a, K.r(298, 48, 22, 22, 'fA', 3) + K.t(309, 88, 'agua', 's ta') + K.t(309, 103, '1 g', 's ta'));
    h += K.r(16, 126, 308, 96, 'fn', 8) + K.r(19, 148, 302, 71, 'fa', 5);
    h += K.f(v.a, `<g class="xv-flota">${K.r(42, 134, 44, 28, 'fg', 6)}</g>` + K.t(64, 184, 'madera', 's'));
    h += K.f(v.t, `<g class="xv-flota" style="--xd:-1.4s">${K.r(110, 139, 108, 30, 'ff', 15) + K.c(204, 154, 8, 'fn')}</g>` + K.t(164, 186, 'tronco: pesa y flota', 's'));
    return h + K.f(tope(v.p * 4), K.c(298, 138 + 71 * v.p, 9, 'fk')) + K.f(tope(v.p * 2 - 1), K.t(280, 213, 'piedrita: se hunde', 's', 'end'));
  };
  // Tres frascos: dos mezclas y un compuesto.
  const mezclas3 = (v, K) => {
    const molecula = (x, y) => K.c(x - 10, y + 8, 4.5, 'fk') + K.c(x + 10, y + 8, 4.5, 'fk') + K.c(x, y, 8, 'ff');
    let h = [[62, 'limonada'], [170, 'agua'], [278, 'granola']].map(([x, s]) => K.t(x, 22, s, '') + K.r(x - 44, 32, 88, 108, 'fn', 12)).join('');
    h += K.f(v.a, K.r(21, 52, 82, 85, 'fa', 8) + VV.particulas(24, 56, 76, 76, 7, { tono: 'fG', r: 4.5, semilla: 3 }) + VV.particulas(24, 56, 76, 76, 8, { tono: 'fk', r: 2.5, semilla: 11 }) + VV.chip(62, 160, 'mezcla', 'fg'));
    h += K.f(v.b, K.r(129, 52, 82, 85, 'fa', 8) + [[150, 70], [190, 82], [152, 108], [190, 118]].map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.8}s">${molecula(x, y)}</g>`).join('') + VV.chip(170, 160, 'compuesto', 'fa'));
    h += K.f(v.c, [[254, 124], [288, 128], [268, 104], [300, 100], [262, 80]].map(([x, y]) => K.r(x - 13, y - 6, 24, 12, 'fg', 6)).join('') + [[272, 124], [304, 118], [250, 100], [290, 78]].map(([x, y]) => K.c(x, y, 6, 'fv')).join('') +
      [[286, 108], [252, 62], [304, 66], [278, 58]].map(([x, y]) => K.p([[x - 8, y + 6], [x, y - 8], [x + 9, y + 5]], 'ff')).join('') + VV.chip(278, 160, 'mezcla', 'fg'));
    h += K.f(v.h, K.t(62, 190, 'homogénea', 's tg') + K.t(278, 190, 'heterogénea', 's tg'));
    return h + K.f(v.q, VV.flecha(170, 176, 170, 192, 'la') + K.l(130, 200, 210, 200, 'gr d') + molecula(170, 214) + K.t(214, 217, 'colador', 's tm', 'start'));
  };
  // Cuatro maneras de separar, cada una con la diferencia que aprovecha.
  const metodos = (v, K) => {
    let h = K.l(170, 8, 170, 232, 'ls d') + K.l(12, 118, 328, 118, 'ls d') + K.t(85, 16, 'imán', 's tm') + K.t(255, 16, 'filtrar', 's tm') + K.t(85, 134, 'decantar', 's tm') + K.t(255, 134, v.t > 0.5 ? 'destilar' : 'evaporar', 's tm');
    h += K.r(58, 24, 56, 14, 'ff', 5) + K.r(58, 36, 14, 18, 'ff', 3) + K.r(100, 36, 14, 18, 'ff', 3) + K.p([[28, 108], [58, 96], [112, 94], [144, 108]], 'fg') +
      [64, 78, 90, 104].map((x, i) => { const y = 94 - 38 * tope(v.i * 1.3 - i * 0.1); return K.l(x, y, x + 3, y + 15, 'gr') + K.l(x - 4, y + 1, x + 4, y - 1, 'gr'); }).join('');
    h += `<path class="xl gr d" d="M208 46 Q255 112 302 46"/>` + K.f(1 - v.f, K.p([[220, 52], [290, 52], [276, 68], [234, 68]], 'fa')) +
      [[236, 66], [248, 74], [262, 70], [274, 64], [256, 61], [244, 58], [268, 57]].map(([x, y]) => K.r(x - 5, y - 3, 10, 5, 'fk', 2.5)).join('') +
      K.f(v.f, [[240, 90], [256, 102], [270, 92], [252, 87]].map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.7}s">${K.c(x, y + 4, 4, 'fa')}</g>`).join(''));
    const ac = 20 * (1 - v.d);
    h += K.r(30, 144, 66, 78, 'fn', 8) + K.r(33, 182, 60, 37, 'fa', 5) + K.r(33, 182 - ac, 60, ac, 'fg', 3) + K.r(114, 186, 40, 36, 'fn', 6) + K.r(117, 219 - 22 * v.d, 34, 22 * v.d, 'fg', 3) +
      K.f(v.d, VV.flecha(100, 158, 128, 180, 'lg gr', { fluye: v.d < 0.99 }));
    const ag = 32 * (1 - 0.8 * v.e);
    h += K.r(194, 172, 58, 38, 'fn', 6) + K.r(197, 207 - ag, 52, ag, 'fa', 3) + K.f(v.e, [202, 212, 222, 232, 242].map(x => K.r(x - 3, 201, 6, 6, 'fk', 1)).join('') + VV.particulas(200, 142, 46, 26, 7, { tono: 'fa', r: 3.5, a: 9 })) +
      `<g class="xv-late">${K.p([[212, 231], [223, 212], [234, 231]], 'ff')}</g>`;
    return h + K.f(v.t, K.l(244, 150, 300, 184, 'la gr') + K.t(290, 158, 'frío', 's ta') + K.r(284, 188, 34, 34, 'fn', 6) + K.r(287, 219 - 24 * v.t, 28, 24 * v.t, 'fa', 3));
  };
  // Agua (200 g) y sal (50 g) a escala: se juntan, se parten en cinco y se vuelven a separar.
  const masaTotal = (v, K) => {
    const xa = 22 + 10 * v.j, xs = 262 - 10 * v.j;
    let h = K.r(32, 66, 275, 40, 'fn d', 4);
    h += K.f(v.a, K.r(xa, 66, 220, 40, 'fa', 4) + VV.particulas(xa + 6, 70, 208, 32, 16, { tono: 'fA', r: 3, a: 5 }) + K.r(xs, 66, 55, 40, 'fg', 4) + VV.particulas(xs + 5, 70, 45, 32, 5, { tono: 'fG', r: 3, a: 4, semilla: 5 }) +
      K.t(xa + 110, 54, 'agua: 200 g', 's ta') + K.t(xs + 27, 54, 'sal: 50 g', 's tg'));
    h += K.f(v.j, K.cota(32, 126, 307, 126, 'mezcla: 250 g', 'ta'));
    h += K.f(v.q, [1, 2, 3, 4].map(k => K.l(32 + 55 * k, 66, 32 + 55 * k, 106, 'gr')).join('') + K.t(170, 168, 'la sal es 1 de 5 partes: 20 %', 's tg'));
    return h + K.f(v.x, VV.chip(96, 193, 'sal ÷ agua', 'fc', 'tm') + K.l(52, 204, 140, 182, 'lf gr') + VV.chip(244, 193, 'sal ÷ todo', 'fo'));
  };
  // Oxígeno en agua fría y tibia (a escala), y quién disuelve a quién.
  const gases = (v, K) => {
    const P = [[14, 18], [32, 40], [50, 22], [68, 44], [82, 20], [22, 48], [40, 28], [60, 10], [70, 28], [52, 44], [84, 44]];
    const o2 = ([x, y], dx, i, r = 4) => `<g class="xv-flota" style="--xd:${-i * 0.35}s">${K.c(dx + x, 36 + y, r, 'fA')}</g>`;
    let h = K.r(40, 28, 100, 66, 'fn', 10) + K.r(43, 38, 94, 53, 'fa', 6) + K.r(200, 28, 100, 66, 'fn', 10) + K.r(203, 38, 94, 53, 'ff', 6);
    h += K.f(v.a, P.map((p, i) => o2(p, 40, i)).join('') + K.t(90, 110, 'fría: 11 mg por litro', 's ta'));
    h += K.f(v.b, P.slice(0, 7).map((p, i) => o2(p, 200, i)).join('') + o2(P[8], 200, 8, 2.8) + [[222, 0], [250, 1], [278, 2]].map(([x, i]) => `<g class="xv-flota" style="--xd:${-i}s">${K.c(x, 46 - 32 * v.b + i * 3, 4, 'fA')}</g>`).join('') + K.t(250, 110, 'tibia: 7.5 mg por litro', 's tf'));
    h += K.l(14, 121, 326, 121, 'ls d');
    h += K.f(v.c, K.r(40, 130, 100, 68, 'fn', 10) + K.r(43, 166, 94, 29, 'fa', 6) + K.r(43, 142, 94, 24, 'fg', 3) + [[62, 180], [90, 186], [114, 178]].map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.9}s">${K.c(x, y, 5, 'fG')}</g>`).join('') + K.t(90, 214, 'agua y aceite: no', 's tg'));
    h += K.f(tope(v.g * 3), K.r(200, 130, 100, 68, 'fn', 10) + K.r(203, 140, 94, 55, 'fz', 6) + K.f(1 - v.g, K.c(250, 168, 20 - 14 * v.g, 'fF')) +
      Array.from({ length: 12 }, (_, i) => { const [x, y] = K.at(250, 168, (12 + (i % 3) * 11) * v.g, i * 30); return K.c(250 + (x - 250) * 1.3, 168 + (y - 168) * 0.7, 3.5, 'fF'); }).join('') + K.t(250, 214, 'gasolina y grasa: sí', 's tf'));
    return h + K.f(v.e, K.t(170, 237, 'lo semejante disuelve a lo semejante', 's ta'));
  };

  xpLec('icf-cn-materia-1', [
    ['Partículas',
      xpMira('dibujo', 'Empecemos por la idea: los estados se distinguen por **cómo se mueven** las partículas.', { dib: part, v: { s: 0, t: '' }, alto: 204 }, [
        ['En un sólido vibran en su sitio, muy juntas.', { t: 'sólido' }],
        ['Al calentar se sueltan y se deslizan.', { s: 1, t: 'líquido' }],
        ['Con más energía se separan del todo.', { s: 2, t: 'gas' }],
        ['Son las mismas doce: ni crecen ni desaparecen.', {}],
        ['Al enfriar, vuelven a juntarse.', { s: 1, t: 'líquido' }],
      ], 'Cambia el movimiento y la distancia; no las partículas.'),
      xpHaz('hoja', 'El vapor toca una tapa fría y salen gotas. Subraya lo que les pasa a sus partículas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Encogen.'], ['Se vuelven otras.'], ['Se juntan y se deslizan.']], pista: 'Siguen siendo las mismas.' }, 'Al enfriar se juntan; siguen siendo agua.')],
    ['El tramo plano',
      xpMira('dibujo', 'Segunda idea: mientras **cambia de estado**, la temperatura no sube.', { dib: curva, v: { n: 0, t: '' }, alto: 192 }, [
        ['El hielo se calienta hasta llegar a 0 °C.', { n: 1, t: 'hielo' }],
        ['Se derrite: la línea queda plana.', { n: 2, t: 'hielo y agua: 0 °C' }],
        ['Ya todo es agua: sube otra vez.', { n: 3, t: 'agua' }],
        ['Hierve: otra vez plana, a nivel del mar a 100.', { n: 4, t: 'agua y vapor: 100 °C' }],
        ['Ahí la energía vence las fuerzas entre partículas, no calienta.', {}],
        ['En la montaña hierve antes: el aire presiona menos.', {}],
      ], 'Plano: cambio de estado. A menor presión, hierve a menos.'),
      xpHaz('hoja', 'En una mezcla de hielo y agua a 0 °C se enciende la llama. Subraya qué pasa primero.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sube a 10 °C.'], ['Sigue a 0 °C mientras haya hielo.'], ['Hierve.']], pista: 'Todavía hay hielo por derretir.' }, 'La energía derrite el hielo antes de calentar.')],
    ['Densidad',
      xpMira('dibujo', 'Tercera idea: la **densidad** dice cuánta masa hay en cada unidad de volumen.', { dib: densidad, v: { c: 0, r: 0, a: 0, t: 0, p: 0 }, alto: 228 }, [
        ['Un trozo de madera de 10 gramos ocupa 20 centímetros cúbicos.', { c: 1 }],
        ['Se reparte la masa entre el volumen.', { r: 1 }, '$10 \\div 20 = 0.5$'],
        ['El agua tiene 1: esa madera es menos densa.', { a: 1 }],
        ['Pesar mucho no es hundirse: un tronco flota.', { t: 1 }],
        ['Importa la masa comparada con el volumen.', { p: 1 }],
      ], 'Densidad: masa entre volumen. Lo menos denso flota.'),
      xpHaz('fichas', 'Un bloque de 120 g ocupa 150 cm³. Pon su densidad y lo que hace en el agua.', { slots: fila('g por cm³', 'en agua'), fichas: ['0.8', 'flota', '1.25', 'se hunde', '30'], meta: ['0.8', 'flota'], alto: 96, pista: 'Masa entre volumen, y compara con 1.' }, '$120 \\div 150 = 0.8$, menos que 1: flota.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En un páramo, unos fríjoles tardan más en ablandarse en olla abierta. Subraya por qué.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El agua hierve a menor temperatura.'], ['El agua no hierve.'], ['Los fríjoles son más densos.']], pista: 'Allá el aire presiona menos.' }, 'Hierve antes de llegar a 100: cocina más frío.')],
  ], 'Partículas, tramos planos, presión y densidad.');

  xpLec('icf-cn-materia-2', [
    ['Mezcla o compuesto',
      xpMira('dibujo', 'Empecemos por la idea: en una **mezcla** cada sustancia sigue siendo ella.', { dib: mezclas3, v: { a: 0, b: 0, c: 0, h: 0, q: 0 }, alto: 232 }, [
        ['En la limonada cada cosa conserva su sabor.', { a: 1 }],
        ['En el agua hay dos elementos unidos en algo nuevo.', { b: 1 }],
        ['En la granola hasta se ven las partes.', { c: 1 }],
        ['Si se ve pareja es homogénea; si no, heterogénea.', { h: 1 }],
        ['Un compuesto no se separa con un colador.', { q: 1 }],
      ], 'Mezcla: juntas. Compuesto: unidas. Homogénea: pareja.'),
      xpHaz('hoja', 'Pon al margen qué es cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['heterogénea', 'compuesto', 'homogénea'], meta: [2, 0, 1], paras: [['Agua con azúcar disuelta'], ['Agua con piedras'], ['Óxido de hierro']], pista: 'Alguna no va ahí: ¿pareja, con partes o unida en algo nuevo?' }, 'Pareja, con partes y unida.')],
    ['Busca la diferencia',
      xpMira('dibujo', 'Segunda idea: para separar, busca **en qué se diferencian**.', { dib: metodos, v: { i: 0, f: 0, d: 0, e: 0, t: 0 }, alto: 238 }, [
        ['Los clavos se pegan al imán.', { i: 1 }],
        ['El arroz no pasa por el colador.', { f: 1 }],
        ['El aceite flota: se saca por arriba.', { d: 1 }],
        ['La sal no se evapora: queda al hervir.', { e: 1 }],
        ['Si quieres el agua, enfría el vapor: destilar.', { t: 1 }],
      ], 'Imán, filtro, decantar, evaporar o destilar: según la diferencia.'),
      xpHaz('hoja', 'Pon al margen el método.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['destilar', 'imán', 'filtrar'], meta: [2, 0, 1], paras: [['Hojas de té en agua'], ['Alcohol y agua'], ['Virutas de hierro y aserrín']], pista: 'Alguna no va ahí: ¿granos, hervor distinto o hierro?' }, 'Las hojas se filtran, los líquidos se destilan y el hierro se atrae.')],
    ['El orden y la masa',
      xpMira('dibujo', 'Tercera idea: **la masa se conserva** y el porcentaje es sobre todo.', { dib: masaTotal, v: { a: 0, j: 0, q: 0, x: 0 }, alto: 212 }, [
        ['Se juntan 200 gramos de agua y 50 de sal.', { a: 1 }],
        ['La mezcla pesa la suma de las dos.', { j: 1 }, '$200 + 50 = 250$'],
        ['Cincuenta de doscientos cincuenta son un quinto.', { q: 1 }, '$50 \\div 250 = 0.2$'],
        ['No se divide entre el agua: se divide entre todo.', { x: 1 }],
        ['Al separarlas vuelven a salir 200 y 50.', { j: 0, q: 0, x: 0 }],
      ], 'Nada se pierde; el porcentaje va sobre el total.'),
      xpHaz('fichas', 'Se mezclan 90 g de agua y 30 g de azúcar. Pon la masa y el porcentaje de azúcar.', { slots: fila('mezcla (g)', 'azúcar (%)'), fichas: ['120', '25', '33', '60', '30'], meta: ['120', '25'], alto: 96, pista: 'El total incluye el azúcar.' }, '$30 \\div 120 = 0.25$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Hay que separar hierro, azúcar y agua y recuperar las tres. Subraya el orden que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Imán y luego filtro'], ['Imán y luego destilar'], ['Filtro y luego filtro']], pista: 'El azúcar disuelta pasa por el filtro.' }, 'El imán saca el hierro; destilar separa el agua del azúcar.')],
  ], 'Distingue, busca la diferencia y cuida la masa.');

  xpLec('icf-cn-materia-3', [
    ['Hasta cuánto cabe',
      xpMira('dibujo', 'Empecemos por la idea: la **solubilidad** es lo máximo que cabe disuelto.', { dib: vaso, v: { d: 0, q: 0, t: '', p: 'caben 24 a 20 °C' }, alto: 200 }, [
        ['Con 12 gramos, se disuelve todo.', { d: 12, t: 'insaturada' }],
        ['Con 24 gramos está justo en el límite.', { d: 24, t: 'saturada' }],
        ['Con 30 gramos, 6 se quedan en el fondo.', { q: 6, t: 'saturada y sobran 6' }, '$30 - 24 = 6$'],
        ['Disolver no es derretir: el agua lo rodea y lo reparte.', {}],
        ['Y la masa es la del agua más la del soluto.', {}],
      ], 'Menos del límite: insaturada. En el límite: saturada. Lo demás, al fondo.'),
      xpHaz('fichas', 'En 100 g de agua caben 35 g. Se echan 50 g. Pon lo disuelto y lo que queda en el fondo.', { slots: fila('disuelto', 'en el fondo'), fichas: ['35', '15', '50', '85', '0'], meta: ['35', '15'], alto: 96, pista: 'Se disuelve hasta el límite.' }, '$50 - 35 = 15$.')],
    ['Más rápido o más',
      xpMira('dibujo', 'Segunda idea: agitar **apura**; calentar, en muchos sólidos, hace que **quepa más**.', { dib: vaso, v: { d: 24, q: 6, t: '', p: '20 °C' }, alto: 200 }, [
        ['Hay 6 gramos en el fondo.', { t: 'sobran 6' }],
        ['Se agita: se disuelve más rápido, pero no más.', { t: 'agitar: siguen sobrando 6' }],
        ['Se calienta a 60 grados: ahora caben más.', { d: 30, q: 0, t: 'se disolvió todo', p: '60 °C' }],
        ['También cabría más con más agua.', {}],
        ['Con la sal de cocina, calentar casi no ayuda.', {}],
      ], 'Agitar y moler apuran. Calentar o agregar agua: cabe más.'),
      xpHaz('hoja', 'Pon al margen qué logra cada acción con un sólido como el azúcar.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['cabe más', 'más rápido'], meta: [1, 0], paras: [['Moler los granos'], ['Duplicar el agua']], pista: 'Mira si al final se disuelve más.' }, 'Moler apura; con más agua cabe más.')],
    ['Gases y semejantes',
      xpMira('dibujo', 'Tercera idea: con los **gases** es al revés, y no todo disuelve a todo.', { dib: gases, v: { a: 0, b: 0, c: 0, g: 0, e: 0 }, alto: 246 }, [
        ['En agua fría cabe más oxígeno.', { a: 1 }],
        ['En agua tibia cabe menos: el gas se escapa.', { b: 1 }],
        ['El agua no disuelve el aceite.', { c: 1 }],
        ['La gasolina sí disuelve la grasa.', { g: 1 }],
        ['Lo semejante disuelve a lo semejante.', { e: 1 }],
      ], 'Más calor, menos gas. Lo semejante disuelve a lo semejante.'),
      xpHaz('hoja', 'Una fábrica vierte agua caliente, sin químicos, a un río y los peces sufren. Subraya por qué.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El agua caliente tiene más oxígeno.'], ['El agua caliente disuelve a los peces.'], ['En agua más caliente cabe menos oxígeno.']], pista: 'Con los gases es al revés.' }, 'Al calentarse, el río pierde oxígeno.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En 100 g de agua caben 40 g a 20 °C y 70 g a 60 °C. Se disuelven 70 g a 60 °C y se enfría a 20 °C con un cristal. Pon lo disuelto y lo que se cristaliza.', { slots: fila('disuelto', 'cristales'), fichas: ['40', '30', '70', '110', '20'], meta: ['40', '30'], alto: 96, pista: 'A 20 °C solo caben los de esa temperatura.' }, '$70 - 40 = 30$ se cristalizan.')],
  ], 'Hasta cuánto, qué apura, qué aumenta y qué pasa con los gases.');
}
;
//#archivo js/explora-icf-cn-4-pasos.js
// Preicfes · Ciencias Naturales, mundo 4 «Materia y Mezclas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));

  // Un vaso de agua quieta donde cae una gota de tinta que se riega sola (f de 0 a 1).
  const tinta = (v, K) => {
    const f = v.f || 0, cx = 170;
    let s = X.vaso(cx, 166, 96, 112, 0.72, 'agua', { marcas: false });
    if (f > 0 && f < 1) s += `<ellipse cx="${cx}" cy="${n(100 + 24 * f)}" rx="${n(10 + 30 * f)}" ry="${n(8 + 24 * f)}" fill="#3f63d0" opacity=".5" filter="url(#xlb-sombra)"/>` +
      `<ellipse cx="${cx}" cy="${n(98 + 18 * f)}" rx="${n(5 + 12 * f)}" ry="${n(4 + 10 * f)}" fill="#2949b8" opacity=".55" filter="url(#xlb-sombra)"/>`;
    if (f >= 1) s += `<rect x="126" y="91" width="88" height="71" rx="3" fill="#3f63d0" opacity=".38"/>`;
    if (v.g) s += X.gota(cx, f ? 40 : 66, 8, 'azul');
    if (v.lupa) s += X.lupa(276, 70, 24) + X.rot(290, 128, 'no se ven');
    if (v.t) s += X.rot(cx, 22, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Evaporar (ropa a 20 °C, por la superficie) junto a hervir (olla, en todo el líquido).
  const evapora = (v, K) => {
    let h = K.l(170, 10, 170, 204, 'ls d') + K.t(85, 18, 'evaporar', 'ta') + K.l(26, 52, 146, 52, 'lm');
    h += K.p([[54, 66], [74, 52], [86, 58], [100, 58], [112, 52], [132, 66], [122, 84], [112, 78], [112, 142], [74, 142], [74, 78], [64, 84]], 'fc');
    h += K.f(1 - 0.5 * v.s - 0.45 * v.e, [[84, 80], [100, 94], [86, 110], [102, 124], [92, 70], [80, 130], [104, 108]].map(([x, y]) => K.c(x, y, 4.5, 'fA')).join('')) + K.f(v.s, VV.chip(93, 164, '20 °C', 'fa'));
    h += K.f(v.e, VV.flecha(44, 108, 44, 62, 'la', { fluye: true }) + VV.flecha(142, 108, 142, 62, 'la', { fluye: true }) +
      [[48, 40], [70, 34], [93, 42], [116, 32], [140, 40]].map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.6}s">${K.c(x, y + 18 * (1 - v.e), 4, 'fA')}</g>`).join(''));
    h += K.f(v.o, K.t(255, 18, 'hervir', 'tf') + K.r(200, 92, 110, 70, 'fn', 8) + K.r(203, 106, 104, 53, 'fa', 5) +
      `<g class="xv-late">${K.p([[220, 182], [232, 165], [244, 182]], 'ff') + K.p([[244, 182], [256, 165], [268, 182]], 'ff') + K.p([[268, 182], [280, 165], [292, 182]], 'ff')}</g>` +
      [[222, 150], [246, 152], [272, 148], [294, 151], [234, 132], [260, 130], [286, 134], [216, 118], [250, 114]].slice(0, v.T >= 99.5 ? Math.round(v.b) : 0).map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.4}s">${K.c(x, y, 4 + (i % 3), 'fn')}</g>`).join('') +
      K.f(tope((v.T - 85) / 15), VV.particulas(212, 58, 86, 30, 8, { tono: 'fa', r: 3.5, a: 10 })) + VV.chip(255, 42, v.h > 0.5 ? 'hierve a 100 °C' : `${Math.round(v.T)} °C`, v.h > 0.5 ? 'fg' : 'ff'));
    return h + K.f(v.c, K.t(85, 198, 'por la superficie', 's ta') + K.t(255, 200, 'en todo el líquido', 's tf'));
  };
  // Cuatro sustancias en un vaso que salen en orden: aceite, arena y sal.
  const ordenPasos = (v, K) => {
    const mez = (a, b, f) => a + (b - a) * f;
    const wy = 70 + 48 * v.e;
    let h = K.r(120, 24, 100, 100, 'fn', 8) + K.r(123, wy, 94, 121 - wy, 'fa', 4);
    h += K.r(mez(123, 22, v.a * v.a), mez(52, 178, Math.sqrt(tope(v.a))), mez(94, 56, v.a), 18, 'fg', 3);
    h += [50, 170, 290].map(x => K.r(x - 32, 150, 64, 48, 'fn', 8)).join('');
    for (let i = 0; i < 12; i++) h += K.c(mez(130 + i * 7.3, 146 + (i % 6) * 9.6, v.s), mez(116 - (i % 3) * 3, 192 - Math.floor(i / 6) * 8, v.s), 4, 'fF');
    for (let i = 0; i < 10; i++) h += K.c(mez(132 + i * 8.4, 268 + (i % 5) * 11, v.e), mez(76 + (i * 13) % 24, 192 - Math.floor(i / 5) * 8, v.e), 3, 'fk');
    h += K.f(v.s * (1 - v.e), K.p([[150, 130], [190, 130], [170, 148]], 'fn d')) + K.f(tope(v.e * 3), VV.particulas(136, 4, 68, 18, 7, { tono: 'fa', r: 3, a: 7 }));
    h += K.f(v.n * (1 - v.a), K.t(112, 66, 'aceite', 's tg', 'end')) + K.f(v.n * (1 - v.e), K.t(112, 84, 'agua', 's ta', 'end') + K.t(112, 100, 'sal disuelta', 's tm', 'end')) + K.f(v.n * (1 - v.s), K.t(112, 118, 'arena', 's tf', 'end'));
    h += K.f(v.a, K.t(50, 214, '1. aceite', 's tg')) + K.f(v.s, K.t(170, 214, '2. arena', 's tf')) + K.f(v.e, K.t(290, 214, '3. sal', 's'));
    return h + K.f(v.w, K.t(280, 44, 'si evaporas antes', 's tf') + K.r(240, 70, 80, 34, 'fc', 17) + [[256, 84], [270, 94], [284, 82], [298, 92], [266, 80], [290, 96]].map(([x, y]) => K.c(x, y, 4, 'fF')).join('') +
      [[262, 92], [278, 86], [294, 80], [306, 86], [252, 94]].map(([x, y]) => K.c(x, y, 3, 'fk')).join('') + K.l(262, 56, 298, 118, 'lf gr') + K.l(298, 56, 262, 118, 'lf gr') + K.t(280, 136, 'sal con arena', 's tf'));
  };

  xpAmplia('icf-cn-materia-1', {
    conecta: 'icf-cn-particulas-3',
    desde: [
      ['Desde cero: todo está hecho de partículas',
        xpMira('dibujo', 'Antes de hablar de sólidos, líquidos y gases: ¿de qué están hechas las cosas? De **partículas** que nunca se quedan quietas.', { dib: tinta, v: {}, alto: 200 }, [
          ['En la lección del calor viste partículas que se agitan. Aquí vas a observar una gota de tinta.', {}],
          ['Materia es todo lo que tiene masa y ocupa espacio: agua, aire, tu lápiz.', { t: 'materia: masa y espacio' }],
          ['Está hecha de partículas tan pequeñas que no se ven ni con lupa.', { lupa: 1 }],
          ['Cae una gota de tinta en el agua quieta.', { g: 1 }],
          ['Nadie revuelve, y aun así el color se riega: las partículas se mueven solas.', { g: 1, f: 0.5 }],
          ['Al rato todo queda parejo. Qué tan libres se mueven decide el estado.', { f: 1, t: 'sólido, líquido o gas' }],
        ], 'La materia está hecha de partículas que se mueven solas; su movimiento decide el estado.'),
        xpHaz('hoja', 'Materia es lo que tiene masa y ocupa espacio. Subraya lo que **no** es materia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El aire dentro de una bomba'], ['La luz de una linterna'], ['El vapor que sale de la olla']], pista: 'El aire y el vapor no se ven bien, pero inflan cosas y ocupan espacio. ¿Cuál no tiene masa?' }, 'La luz es energía: no tiene masa ni llena una bomba.')],
    ],
    despues: [
      ['Más difícil: evaporar no es hervir',
        xpMira('dibujo', 'Dos maneras de pasar de líquido a gas que el examen mezcla a propósito: **evaporar** y **hervir**.', { dib: evapora, v: { s: 0, e: 0, o: 0, b: 0, T: 60, h: 0, c: 0 }, alto: 210 }, [
          ['La ropa se seca sin que el agua llegue a 100 °C.', { s: 1 }],
          ['Las partículas más rápidas escapan por la superficie.', { e: 1 }],
          ['En la olla salen burbujas de vapor desde el fondo.', { o: 1, b: 9, T: 100 }],
          ['Eso solo pasa al llegar a su punto de ebullición.', { h: 1 }],
          ['Las dos dan vapor; cambia dónde y cuándo ocurre.', { c: 1 }],
        ], 'Evaporar: por la superficie y a cualquier temperatura. Hervir: en todo el líquido, a una fija.'),
        xpHaz('hoja', 'Un charco desaparece en una tarde fresca. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hirvió con el sol.'], ['Se evaporó: algunas partículas escaparon por la superficie.'], ['Sus partículas desaparecieron.']], pista: 'La tarde estaba fresca, lejos de 100 °C, y las partículas no se destruyen.' }, 'Sin hervir, el agua se evapora poco a poco por arriba.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Mientras el agua hierve, un estudiante sube la llama y dice que el agua se calentará **más**. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque más llama siempre da más temperatura.'], ['No: la energía extra vuelve vapor más agua y sigue a la misma temperatura.'], ['No, porque la llama no le da energía al agua.'], ['Sí, porque las burbujas suben la temperatura.']] }, [
        ['Recuerda el tramo plano: mientras hierve, la temperatura no sube.', {}],
        ['Esta dice «siempre»: falla justo en el cambio de estado.', { luz: [0], nota: { 0: 'absoluto' } }],
        ['Buen «No», mala razón: la llama sí da energía.', { luz: [2], nota: { 2: 'razón falsa' } }],
        ['Esta suena científica, pero las burbujas son vapor, no calor extra.', { luz: [3], nota: { 3: 'suena bien' } }],
        ['La energía sirve para soltar partículas: hierve más rápido, no más caliente.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Mientras cambia de estado, más energía acelera el cambio, pero la temperatura se queda igual.'),
      xpHaz('hoja', 'Se calienta hielo a −10 °C en olla abierta, a nivel del mar, hasta que hierve un buen rato. ¿Qué serie de temperaturas (°C) es correcta?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['−10, 0, 0, 0, 50, 100, 100, 100'], ['−10, 10, 30, 50, 70, 90, 110, 130'], ['0, 0, 0, 50, 100, 100, 100, 100'], ['−10, 0, 0, 0, 50, 100, 120, 140']], pista: 'Revisa dónde empieza, si tiene los dos tramos planos y si se queda en 100 mientras hierve.' }, 'Empieza en −10, se detiene en 0 y en 100.')],
    cierre: 'Partículas que se mueven; el estado cambia con la energía, con tramos planos y evaporación sin hervir.',
  });

  // Tres vasos: agua pura, agua con arena y agua con sal (se ve igual que la pura).
  const tresVasos = (v, K) => {
    const k = v.k || 0;
    let s = X.vaso(66, 166, 66, 86, 0.66, 'agua') + X.rot(66, 188, 'agua pura');
    if (k >= 1) s += X.vaso(170, 166, 66, 86, 0.66, 'turbio', { solido: 0.6 }) + X.rot(170, 188, 'agua y arena');
    if (k >= 2) s += X.vaso(274, 166, 66, 86, 0.66, 'agua') + X.rot(274, 188, 'agua y sal');
    if (v.ojo) s += X.rot(274, 60, '¿pura?', 'oscuro');
    if (v.t) s += X.rot(170, 24, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Aparatos de separación: k = 1 filtración, 2 decantación, 3 destilación.
  const embudo = fx => `<path d="M${fx - 30} 50 L${fx + 30} 50 L${fx + 4} 92 V122 H${fx - 4} V92 Z" fill="url(#xlb-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
    `<path d="M${fx - 25} 52 L${fx + 25} 52 L${fx} 88 Z" fill="#f6f3e8" opacity=".95"/><path d="M${fx - 18} 58 H${fx + 18} L${fx + 6} 76 H${fx - 6} Z" fill="url(#xlb-l-turbio)" opacity=".9"/>` +
    `<path d="M${fx - 9} 80 Q${fx} 72 ${fx + 9} 80 L${fx} 88 Z" fill="#a07a4a"/>`;
  const decanta = fx => `<clipPath id="xlb-dec"><path d="M${fx - 6} 36 C${fx - 42} 60 ${fx - 38} 100 ${fx - 4} 118 L${fx + 4} 118 C${fx + 38} 100 ${fx + 42} 60 ${fx + 6} 36 Z"/></clipPath>` +
    `<g clip-path="url(#xlb-dec)"><rect x="${fx - 45}" y="58" width="90" height="26" fill="url(#xlb-l-aceite)"/><rect x="${fx - 45}" y="84" width="90" height="40" fill="url(#xlb-l-agua)"/></g>` +
    `<path d="M${fx - 6} 36 C${fx - 42} 60 ${fx - 38} 100 ${fx - 4} 118 L${fx + 4} 118 C${fx + 38} 100 ${fx + 42} 60 ${fx + 6} 36 Z" fill="url(#xlb-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
    `<rect x="${fx - 7}" y="26" width="14" height="11" rx="2" fill="#7b4f2a"/><rect x="${fx - 3}" y="118" width="6" height="22" fill="url(#xlb-vidrio)" stroke="#5d7684"/>` +
    `<rect x="${fx - 11}" y="124" width="22" height="6" rx="2" fill="#2f3539"/>`;
  const destila = () => {
    let s = `<rect x="40" y="103" width="62" height="4" fill="#59626a"/><path d="M46 107 L42 166 M96 107 L100 166" stroke="#59626a" stroke-width="2.5"/>` + X.mechero(71, 166, 0.8) +
      X.matraz(71, 103, 0.8, 0.45, 'agua', { burbujas: 4, tapon: 1 });
    s += `<path d="M71 26 V18 L250 96" stroke="#5d7684" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M71 26 V18 L250 96" stroke="#e8f4fb" stroke-width="2" fill="none" stroke-linejoin="round"/>` +
      `<path d="M126 38 L214 77" stroke="#7fd3ff" stroke-width="16" stroke-linecap="round" opacity=".45"/><path d="M126 38 L214 77" stroke="#5d7684" stroke-width="17" stroke-linecap="round" fill="none" opacity=".25"/>` +
      X.vaso(262, 166, 52, 62, 0.25, 'agua') + X.gota(251, 108, 4, 'agua');
    return s + X.rot(170, 40, 'tubo frío') + X.rot(262, 188, 'agua sin sal') + X.rot(71, 188, 'agua con sal');
  };
  const aparatos = (v, K) => {
    const k = v.k || 0;
    let s = '';
    if (k === 1) s += X.soporte(118, 166, 150, 104) + embudo(170) + X.vaso(170, 166, 56, 52, 0.4, 'agua') + X.gota(170, 128, 4, 'agua') + X.rot(250, 70, 'papel de filtro') + X.rot(250, 140, 'pasa el líquido');
    if (k === 2) s += X.soporte(118, 166, 150, 104) + decanta(170) + X.vaso(170, 166, 56, 20, 0.5, 'agua') + X.rot(260, 70, 'aceite arriba') + X.rot(260, 100, 'agua abajo') + X.rot(260, 130, 'llave');
    if (k === 3) s += destila();
    if (v.t) s += X.rot(170, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-materia-2', {
    conecta: 'icf-cn-materia-1',
    desde: [
      ['Desde cero: sustancia pura y mezcla',
        xpMira('dibujo', 'Casi nada de lo que usas es una sola sustancia. Empecemos por distinguir lo **puro** de lo **mezclado**.', { dib: tresVasos, v: { k: 0 }, alto: 200 }, [
          ['En la lección de estados viste que cada sustancia tiene sus partículas y sus propiedades.', {}],
          ['Sustancia pura: un solo tipo de partículas, como el agua destilada.', { t: 'un solo tipo de partícula' }],
          ['Mezcla: dos o más sustancias juntas sin unirse, como agua y arena.', { k: 1, t: 'mezcla: juntas, no unidas' }],
          ['Algunas mezclas se ven parejas y engañan, como agua con sal.', { k: 2, ojo: 1 }],
          ['Para separarlas se busca una propiedad en que se diferencien.', { k: 2, t: 'tamaño, densidad, hervor, imán…' }],
        ], 'Pura: un solo tipo de partícula. Mezcla: varias juntas, aunque a veces se vea pareja.'),
        xpHaz('hoja', 'Subraya la **sustancia pura**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Jugo de mora'], ['Agua de mar'], ['Azúcar refinada, sola en el frasco']], pista: 'Ese tiene varias sustancias juntas, aunque se vea parejo. ¿Cuál es de un solo tipo?' }, 'El azúcar refinada es casi solo sacarosa: una sustancia.')],
      ['Desde cero: los aparatos de separar',
        xpMira('dibujo', 'En el laboratorio cada método tiene su aparato. Conocerlos ayuda a leer los **montajes** que muestra el examen.', { dib: aparatos, v: { k: 1 }, alto: 200 }, [
          ['Filtración: el papel deja pasar el líquido y atrapa los granos.', { k: 1, t: 'filtración' }],
          ['Lo que pasa es el filtrado; lo atrapado, el residuo.', { k: 1, t: 'residuo arriba, filtrado abajo' }],
          ['Decantación: dos líquidos que no se mezclan forman capas.', { k: 2, t: 'decantación' }],
          ['Se abre la llave y sale primero el de abajo, el más denso.', { k: 2, t: 'sale primero el de abajo' }],
          ['Destilación: se hierve, el vapor pasa por un tubo frío y vuelve a ser líquido.', { k: 3 }],
          ['La sal no se evapora a esa temperatura: se queda en el matraz.', { k: 3 }],
        ], 'Filtrar atrapa sólidos; decantar separa capas; destilar recoge lo que hierve primero.'),
        xpHaz('hoja', 'Subraya el aparato que sirve para separar **agua y aceite**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Embudo con papel de filtro'], ['Embudo de decantación con llave'], ['Imán']], pista: 'Agua y aceite son dos líquidos que forman capas. ¿Qué aparato saca una capa sin la otra?' }, 'Se abre la llave, sale el agua y el aceite queda arriba.')],
    ],
    despues: [
      ['Más difícil: separar en varios pasos',
        xpMira('dibujo', 'Cuando hay tres o cuatro sustancias, **el orden** de los pasos decide si se recupera cada una.', { dib: ordenPasos, v: { n: 0, a: 0, s: 0, e: 0, w: 0 }, alto: 222 }, [
          ['Cuatro sustancias, cuatro diferencias que aprovechar.', { n: 1 }],
          ['El aceite no se mezcla con el agua: se decanta primero.', { a: 1 }],
          ['La arena no se disuelve: el filtro la atrapa.', { s: 1 }],
          ['La sal disuelta pasa el filtro: solo se recupera evaporando.', { e: 1 }],
          ['Si se evapora antes de filtrar, la sal queda revuelta con arena.', { w: 1 }],
        ], 'Saca primero lo que se separa fácil y deja para el final lo que está disuelto.'),
        xpHaz('hoja', 'Hay agua con arena y sal disuelta. Subraya el orden que recupera la **sal limpia**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Evaporar y luego filtrar.'], ['Filtrar y luego evaporar.'], ['Solo filtrar.']], pista: 'Si evaporas primero, ¿con qué queda revuelta la sal? ¿Y el filtro atrapa algo disuelto?' }, 'El filtro quita la arena; al evaporar queda la sal sola.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se filtra agua con arena y azúcar disuelta. El examen pregunta qué queda **en el papel** y qué pasa **al vaso**.', { letras: ['A', 'B', 'C', 'D'], paras: [['En el papel, arena y azúcar; al vaso, agua.'], ['En el papel, arena; al vaso, agua con azúcar.'], ['En el papel, azúcar; al vaso, agua con arena.'], ['En el papel, arena; al vaso, agua pura, porque el papel atrapa el azúcar.']] }, [
        ['Piensa en tamaños: los granos de arena no pasan; lo disuelto, sí.', {}],
        ['Esta cree que el papel atrapa lo disuelto.', { luz: [0], nota: { 0: 'disuelto no' } }],
        ['Esta lo voltea: la arena es la que no pasa.', { luz: [2], nota: { 2: 'al revés' } }],
        ['Esta acierta en el papel, pero su razón es falsa.', { luz: [3], nota: { 3: 'razón falsa' } }],
        ['Arena en el papel; agua con azúcar en el vaso: es la respuesta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Un filtro detiene granos, nunca lo que está disuelto.'),
      xpHaz('hoja', 'Se quiere sacar **agua para beber** de agua de mar. ¿Qué método da agua sin sal?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Filtrar con papel.'], ['Dejar reposar y decantar.'], ['Destilar y recoger el vapor enfriado.'], ['Evaporar al sol y guardar lo que queda.']], pista: 'La sal está disuelta. ¿Qué método se queda con el agua y deja la sal atrás?' }, 'El vapor deja la sal en el recipiente y se enfría como agua dulce.')],
    cierre: 'Puro o mezcla; cada diferencia tiene su aparato; el orden importa y lo disuelto no se filtra.',
  });

  // Un vaso de agua sobre una balanza; se echa azúcar (s: montoncito al fondo, d: disuelta).
  const disuelve = (v, K) => {
    let s = X.balanza(110, 166, v.m || '170.0 g') + X.vaso(110, 136, 70, 80, 0.6, 'agua', { solido: v.s || 0 });
    if (v.d) s += Array.from({ length: 18 }, (_, i) => `<circle cx="${n(84 + (i * 23) % 52)}" cy="${n(92 + (i * 13) % 38)}" r="1.4" fill="#ffffff" opacity=".9"/>`).join('');
    if (v.cu) s += `<path d="M150 44 L118 104" stroke="url(#xlb-metal)" stroke-width="4" stroke-linecap="round"/><ellipse cx="116" cy="108" rx="7" ry="4" fill="url(#xlb-metal)"/>`;
    s += `<rect x="226" y="96" width="54" height="64" rx="4" fill="#f4f1ea" stroke="#bdb6a6"/><rect x="226" y="112" width="54" height="18" fill="#c0392b"/>` +
      `<text x="253" y="125" fill="#fff" font-size="10" font-weight="700" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">AZÚCAR</text>`;
    if (v.r1) s += X.rot(110, 20, v.r1, 'oscuro');
    if (v.r2) s += X.rot(253, 188, v.r2);
    return X.foto(s, 200, 'lab');
  };
  // Curva de solubilidad del nitrato de potasio (g en 100 g de agua).
  const SOL = [[20, 32], [40, 64], [60, 110]];
  const curvaSol = (v, K) => {
    const Xs = t => 56 + (t / 70) * 250, Y = g => 166 - g * 1.2;
    let h = K.l(56, 166, 318, 166, 'lm') + K.l(56, 166, 56, 22, 'lm') + [0, 40, 80, 120].map(g => K.l(56, Y(g), 314, Y(g), 'ls') + K.t(48, Y(g) + 4, g, 's tm', 'end')).join('') +
      [20, 40, 60].map(t => K.t(Xs(t), 182, `${t} °C`, 's tm')).join('') + K.t(60, 16, 'g en 100 g de agua', 's tm', 'start');
    h += K.pl(SOL.slice(0, v.n || 0).map(([t, g]) => [Xs(t), Y(g)]), 'la gr') + SOL.slice(0, v.n || 0).map(([t, g]) => K.c(Xs(t), Y(g), 5, 'fA') + K.t(Xs(t) - 14, Y(g) - 6, g, 's')).join('');
    if (v.baja) h += K.ar(Xs(40), Y(64), Xs(20) + 6, Y(64), 'lf gr') + K.l(Xs(20), Y(64), Xs(20), Y(32), 'lf d') + K.t(Xs(20) + 30, Y(48) + 4, '32 g salen', 's tf', 'start');
    if (v.t) h += K.t(150, 44, v.t, 'ta');
    return h;
  };

  xpAmplia('icf-cn-materia-3', {
    conecta: 'icf-cn-materia-2',
    desde: [
      ['Desde cero: qué es disolver',
        xpMira('dibujo', 'Echas azúcar al agua, revuelves y deja de verse. ¿Dónde quedó? Con tres palabras se explica: **soluto**, **solvente** y **solución**.', { dib: disuelve, v: {}, alto: 200 }, [
          ['En la lección de mezclas viste que el agua con sal es una mezcla que se ve pareja.', { r2: 'agua: 170 g' }],
          ['Se echan 14 gramos de azúcar al agua.', { s: 0.7, r2: 'azúcar: 14 g', m: '184.0 g' }],
          ['Lo que se disuelve, el azúcar, es el soluto; el agua es el solvente.', { s: 0.7, cu: 1, r1: 'soluto + solvente', m: '184.0 g' }],
          ['Al revolver, sus partículas se reparten entre las del agua.', { cu: 1, d: 1, r1: 'se reparte', m: '184.0 g' }],
          ['La mezcla pareja que resulta se llama solución.', { d: 1, r1: 'solución', m: '184.0 g' }],
          ['No desapareció: sabe dulce y la balanza marca la suma.', { d: 1, r1: '170 + 14 = 184 g', m: '184.0 g' }],
        ], 'Soluto en solvente da una solución; el soluto no desaparece y la masa se suma.'),
        xpHaz('hoja', 'Se prepara café instantáneo en agua caliente. Pon al margen el papel de cada uno.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['solvente', 'soluto'], meta: [1, 0], paras: [['El polvo de café'], ['El agua caliente']], pista: 'Alguno no va ahí: ¿cuál se disuelve y cuál disuelve?' }, 'El polvo se disuelve: soluto. El agua lo disuelve: solvente.')],
    ],
    despues: [
      ['Más difícil: leer la curva y enfriar',
        xpMira('dibujo', 'En el examen la solubilidad llega como **curva**: cuánto cabe en 100 g de agua a cada temperatura. Aquí, el nitrato de potasio.', { dib: curvaSol, v: { n: 0 }, alto: 196 }, [
          ['Cada punto es el máximo que cabe a esa temperatura.', { n: 1 }],
          ['A 20 °C caben unos 32 g; a 40 °C, 64; a 60 °C, 110.', { n: 3 }],
          ['Debajo de la curva, insaturada; justo en ella, saturada.', { n: 3, t: 'el punto es el límite' }],
          ['Se disuelven 64 g a 40 °C y se enfría hasta 20 °C.', { n: 3, baja: 1 }],
          ['Ahora solo caben 32: los otros salen como cristales.', { n: 3, baja: 1 }, '$64 - 32 = 32$'],
        ], 'Al enfriar una solución saturada, sale como cristales lo que ya no cabe a la nueva temperatura.'),
        xpHaz('fichas', 'Con la misma curva: a 60 °C se disuelven 100 g en 100 g de agua y se enfría a 40 °C. Pon lo que sigue disuelto y lo que se cristaliza.', { slots: fila('disuelto', 'cristales'), fichas: ['64', '36', '100', '46', '110'], meta: ['64', '36'], alto: 96, pista: 'A 40 °C solo caben los de la curva en ese punto; el resto sale.' }, 'Caben 64; salen $100 - 64 = 36$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla muestra cuánta sal y cuánto azúcar caben en 100 g de agua a 20, 40 y 60 °C. ¿Qué pregunta se puede **responder** con ella?', { letras: ['A', 'B', 'C', 'D'], paras: [['¿Cuál se disuelve más rápido si se agita?'], ['¿Cómo cambia lo máximo que cabe de cada una con la temperatura?'], ['¿Cuál de las dos es más dulce?'], ['¿Cuánta sal cabe en aceite?']] }, [
        ['La tabla tiene tres cosas: sustancia, temperatura y máximo que cabe.', {}],
        ['La rapidez no se midió: nadie tomó tiempos.', { luz: [0], nota: { 0: 'no se midió' } }],
        ['El sabor no aparece en la tabla.', { luz: [2], nota: { 2: 'otra cosa' } }],
        ['Todo fue en agua: del aceite no hay datos.', { luz: [3], nota: { 3: 'otro solvente' } }],
        ['Máximo según la temperatura: eso sí está en la tabla.', { luz: [1], nota: { 1: 'se responde' } }],
      ], 'Una pregunta se responde con los datos solo si usa lo que se midió.'),
      xpHaz('hoja', 'Una gaseosa abierta en la nevera conserva más gas que otra al sol. Alguien dice que en frío el gas se queda más disuelto. ¿Tiene razón?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Sí, porque en un líquido frío cabe más gas.'], ['Sí, porque el frío vuelve líquido el gas.'], ['No, porque el calor siempre disuelve más.'], ['No, porque el gas no se disuelve en agua.']], pista: 'Recuerda que con los gases pasa al revés que con muchos sólidos. Revisa también el «porque».' }, 'En frío cabe más gas; al calentarse, se escapa.')],
    cierre: 'Soluto en solvente; hasta un límite que cambia con la temperatura; al enfriar, cristaliza lo que sobra.',
  });
}
;
//#archivo js/explora-icf-cn-5.js
// Preicfes · Ciencias Naturales, mundo 5 «Ecosistemas y Energía» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Cadena de cuatro círculos con n flechas.
  const NOM = ['pasto', 'saltamontes', 'sapo', 'culebra'];
  const cadena = (v, K) => NOM.map((s, i) => K.c(50 + i * 80, 80, 24, ['fa', 'fg', 'ff', 'fF'][i]) + K.t(50 + i * 80, 126, s, 's') + (i < 3 ? K.f(v.n - i, K.ar(76 + i * 80, 80, 104 + i * 80, 80, 'lg gr')) : '')).join('') + K.t(170, 30, v.t || '', 'ta') + K.f(v.h, K.c(170, 170, 18, 'fn') + K.t(170, 202, 'hongos y bacterias', 's tm') + [0, 1, 2, 3].map(i => K.l(50 + i * 80, 132, 170 + (i - 1.5) * 12, 154, 'lm')).join(''));
  // Pirámide: niveles de ancho proporcional a la raíz para que se vean.
  const pir = (v, K) => [0, 1, 2, 3].map(i => K.f(v.n - i, K.r(170 - [150, 100, 60, 26][i], 140 - i * 34, 2 * [150, 100, 60, 26][i], 32, ['fa', 'fg', 'ff', 'fF'][i], 2) + K.t(170, 161 - i * 34, v.k[i], 's'))).join('') + K.t(170, 190, v.t || '', 'ta');
  // Dos curvas: presas y depredadores.
  const A = [30, 80, 120, 70, 30, 60, 115], B = [20, 25, 55, 80, 45, 20, 40];
  const olas = (v, K) => { const X = i => 46 + i * 44, Y = y => 150 - y; return K.l(46, 150, 318, 150, 'lm') + K.l(46, 150, 46, 20, 'lm') + K.pl(A.slice(0, Math.round(v.a) + 1).map((y, i) => [X(i), Y(y)]), 'la gr') + K.pl(B.slice(0, Math.round(v.b) + 1).map((y, i) => [X(i), Y(y)]), 'lf gr') + K.t(60, 14, 'presas', 's ta', 'start') + K.t(120, 14, 'depredadores', 's tf', 'start') + K.t(318, 168, 'años', 's tm', 'end') + K.t(182, 186, v.t || '', 's tm'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Cuántos hay de cada eslabón: al caer los sapos, el cambio recorre la cadena.
  const eslabon = (v, K) => {
    const H = [90, 70, 54, 36], F = [1 - 0.45 * v.p, 1 + 0.5 * v.s, 1 - 0.94 * v.q, 1 - 0.55 * v.c], X = [48, 130, 212, 292];
    let h = K.l(14, 150, 326, 150, 'lm') + X.map((x, i) => K.r(x - 20, 150 - H[i] * F[i], 40, H[i] * F[i], ['fo', 'fa', 'fg', 'ff'][i], 4) + K.l(x - 25, 150 - H[i], x + 25, 150 - H[i], 'lm d') + K.t(x, 168, NOM[i], 's')).join('');
    h += K.f(v.f, [0, 1, 2].map(i => VV.flecha(X[i] + 20, 187, X[i + 1] - 20, 187, 'la gr', { fluye: true })).join(''));
    return h + K.f(v.q, VV.chip(214, 26, 'enfermedad', 'ff')) + K.f(v.s, VV.chip(130, 26, 'suben', 'fg')) + K.f(v.p, VV.chip(46, 26, 'baja')) + K.f(v.c, VV.chip(294, 26, 'baja'));
  };
  // El carbono entra a la planta y vuelve al aire al respirar y al quemar.
  const carbono = (v, K) => {
    let h = K.t(14, 15, 'aire: dióxido de carbono', 's ta', 'start') + K.f(v.a, VV.particulas(14, 22, 312, 40, v.n, { tono: 'fa', r: 4.5, a: 14 })) + K.l(14, 178, 326, 178, 'lm');
    h += K.r(55, 138, 12, 40, 'fg', 3) + K.c(61, 124, 31, 'fo') + K.f(v.f, VV.chip(61, 124, 'azúcar') + VV.flecha(42, 66, 42, 92, 'la gr', { fluye: true })) + K.t(61, 198, 'planta', 's to');
    h += K.l(158, 164, 156, 177, 'gr') + K.l(178, 166, 180, 177, 'gr') + K.c(168, 158, 17, 'fg') + K.c(189, 143, 10, 'fg') + K.l(188, 134, 184, 122, 'gr') + K.l(195, 136, 200, 126, 'gr') + K.t(170, 198, 'animal', 's tg');
    h += `<g class="xv-late">${K.p([[264, 170], [274, 134], [284, 150], [293, 124], [306, 170]], 'ff')}</g>` + K.l(262, 168, 308, 177, 'gr') + K.l(262, 177, 308, 168, 'gr') + K.t(285, 198, 'fuego', 's tf');
    h += K.f(v.r, VV.flecha(180, 116, 180, 68, 'lg gr', { fluye: true })) + K.f(v.q, VV.flecha(285, 118, 285, 68, 'lf gr', { fluye: true }) + VV.flecha(307, 122, 307, 72, 'lf gr', { fluye: true }) + K.t(272, 100, 'rápido', 's tf', 'end'));
    return h + K.f(v.p, VV.flecha(82, 98, 104, 68, 'lg gr', { fluye: true }) + K.t(106, 110, 'día y noche', 's tg', 'start'));
  };
  // El nitrógeno del aire pasa por las bacterias de la raíz antes de servirle a la planta.
  const nitrogeno = (v, K) => {
    const top = 96 - 22 * v.r, n2 = (x, y) => K.c(x - 4, y, 5, 'fA') + K.c(x + 4, y, 5, 'fA');
    let h = K.t(14, 16, 'aire: nitrógeno', 's ta', 'start') + K.f(v.a, [[40, 40], [92, 62], [140, 32], [196, 46], [248, 30], [298, 56], [58, 96], [112, 104], [272, 96], [316, 28]].map(([x, y], i) => `<g class="xv-flota" style="--xd:${-i * 0.45}s">${n2(x, y)}</g>`).join(''));
    h += K.r(14, 130, 312, 96, 'fc', 10) + K.t(24, 148, 'suelo', 's tm', 'start');
    h += [[172, 168], [202, 192], [234, 164]].map(([x, y]) => K.l(200, 130, x, y, 'lm')).join('') + K.l(200, 130, 200, top, 'lo gr') + K.c(187, top + 12, 11, 'fo') + K.c(213, top + 20, 11, 'fo') + K.c(200, top, 9, 'fo');
    h += K.f(v.x * (1 - v.b), VV.flecha(146, 68, 178, 90, 'la gr') + K.l(152, 68, 172, 92, 'lf gr') + K.l(172, 68, 152, 92, 'lf gr'));
    h += K.f(v.b, `<g class="xv-late">${K.c(172, 168, 9, 'fg') + K.c(202, 192, 9, 'fg') + K.c(234, 164, 9, 'fg')}</g>` + K.t(248, 194, 'bacterias', 's tg', 'start')) + K.f(v.b * (1 - v.s), VV.flecha(150, 100, 169, 152, 'la gr', { fluye: true }));
    h += K.f(v.s, [[140, 182], [158, 204], [180, 214], [228, 210], [256, 168], [150, 172]].map(([x, y], i) => { const f = i < 3 ? v.r : 0; return K.c(x + (200 - x) * f, y + (top + 26 + i * 14 - y) * f, 5, 'fF'); }).join(''));
    h += K.f(v.r, VV.flecha(215, 156, 215, 128, 'lf gr', { fluye: true }));
    return h + K.f(v.m, [[50, 172], [76, 192], [102, 168], [118, 196], [284, 178], [300, 208], [262, 214], [90, 214]].map(([x, y]) => K.c(x, y, 5, 'fF')).join('') + K.t(66, 154, 'suelo más rico', 's tf', 'start'));
  };
  // Del abono al río hasta la falta de oxígeno.
  const eutrofiza = (v, K) => {
    let h = K.f(v.a, VV.chip(46, 18, 'nitratos', 'fg')) + K.f(v.b, VV.chip(126, 18, 'algas', 'fo')) + K.f(v.c, VV.chip(202, 18, 'mueren')) + K.f(v.d, VV.chip(280, 18, 'sin O₂', 'ff'));
    h += K.p([[14, 62], [66, 62], [84, 200], [14, 200]], 'fc') + K.p([[66, 72], [326, 72], [326, 200], [84, 200]], 'fa') + K.c(312, 48, 11, 'fG') + K.f(1 - v.c, VV.flecha(300, 56, 276, 106, 'lg', { fluye: true }) + VV.flecha(316, 64, 306, 114, 'lg', { fluye: true }));
    h += [[96, 96], [112, 118], [100, 140], [130, 102], [140, 130], [120, 158]].map(([x, y], i) => { const f = tope(v.a * 1.5 - i * 0.1); return K.c(26 + i * 8 + (x - 26 - i * 8) * f, 54 + (y - 54) * f, 4.5, 'fG'); }).join('');
    h += Array.from({ length: 10 }, (_, i) => K.f(tope(v.b * 10 - i) * (i % 2 ? 1 - 0.85 * v.c : 1), K.c(80 + i * 26, 77 + (i % 2) * 5, 12, 'fo'))).join('');
    h += [[106, 164], [152, 178], [196, 168], [268, 180], [300, 160]].map(([x, y], i) => K.f(v.c, K.c(x, 84 + (y - 84) * v.c, 10, 'fz'))).join('');
    h += K.f(v.d, VV.particulas(96, 168, 224, 28, 16, { tono: 'fF', r: 3, t: 0.9, a: 8 }));
    const x = 222, y = 134 - 32 * v.p, t = v.p > 0.5 ? 'fz' : 'fg', pez = `<path class="xf ${t}" d="M${x - 26} ${K.n(y)} q22 -20 44 0 l14 -11 v22 l-14 -11 q-22 20 -44 0 Z"/>` + K.c(x - 14, y - 3, 2.5, 'fk');
    h += v.p > 0.5 ? pez : `<g class="xv-flota">${pez}</g>`;
    return h + K.t(102, 225, 'oxígeno', 's ta', 'end') + VV.barra(112, 215, 190, 11, v.o, 'fa');
  };
  // Cinco relaciones, y qué le pasa a cada uno: gana, le da igual o pierde.
  const relaciones = (v, K) => {
    const R = [['pez', 'anémona', '+', '+', 'mutualismo'], ['ave', 'árbol', '+', '0', 'comensalismo'], ['pulga', 'gato', '+', '−', 'parasitismo'], ['planta', 'planta', '−', '−', 'competencia'], ['zorro', 'conejo', '+', '−', 'depredación']];
    const signo = (x, y, s) => K.c(x, y, 12, s === '+' ? 'fa' : s === '−' ? 'ff' : 'fc') + K.t(x, y + 5, s, '');
    return K.t(170, 15, '+ gana   ·   0 igual   ·   − pierde', 's tm') + R.map(([a, b, p, q, n], i) => {
      const y = 44 + i * 44;
      return VV.chip(44, y, a) + VV.chip(150, y, b) + K.f(tope(v.n - i), signo(92, y, p) + signo(204, y, q) + K.t(224, y + 4, n, 's tg', 'start')) + (i < 4 ? K.l(14, y + 22, 326, y + 22, 'ls') : '');
    }).join('');
  };
  // Veinte hectáreas con tres monos cada una: la capacidad de carga.
  const capacidad = (v, K) => {
    const pop = Math.max(0, Math.round(3 * v.u * (1 - v.f) + 60 * v.f + 20 * v.x - 24 * v.inv));
    let h = K.f(v.u, K.t(114, 24, v.g > 0.5 ? '20 hectáreas' : '3 monos en 1 hectárea', 'ta'));
    for (let k = 0; k < 20; k++) {
      const x = 16 + (k % 5) * 40, y = 38 + Math.floor(k / 5) * 36, vis = tope(k ? v.g : v.u), inv = k % 5 > 2 ? v.inv : 0, monos = (k ? tope(v.f) : v.u) * (1 - inv);
      h += K.r(x, y, 36, 32, 'fc', 5) + K.f(vis * (1 - 0.85 * v.x), K.r(x, y, 36, 32, 'fo', 5)) +
        K.f(monos, [[9, 22], [18, 10], [27, 22]].map(([a, b]) => K.c(x + a, y + b, 4.5, 'fA')).join('')) + K.f(inv, [[11, 22], [25, 22], [18, 12]].map(([a, b]) => K.p([[x + a - 6, y + b + 5], [x + a, y + b - 7], [x + a + 6, y + b + 5]], 'fF')).join(''));
    }
    h += K.f(tope(v.x * 2 - 1), Array.from({ length: 20 }, (_, i) => K.c(26 + (i % 10) * 19, 192 + Math.floor(i / 10) * 13, 4.5, 'fG')).join('') + VV.flecha(238, 50, 238, 76, 'lf gr', { fluye: true }));
    h += K.r(262, 48 - 4, 22, 140, 'fn', 4) + K.r(262, 184 - 1.7 * pop, 22, 1.7 * pop, 'fa', 4) + K.f(v.f, K.l(254, 82, 292, 82, 'lg gr') + K.t(296, 78, 'caben', 's tg', 'start') + K.t(296, 94, '60', 's tg', 'start'));
    return h + K.t(273, 204, pop, 'b ta') + K.t(273, 222, 'monos', 's tm') + K.f(tope(v.inv * 2 - 1), VV.chip(114, 207, 'llega una invasora', 'ff'));
  };

  xpLec('icf-cn-ecosistemas-1', [
    ['La cadena',
      xpMira('dibujo', 'Empecemos por la idea: la flecha va **hacia quien come**.', { dib: cadena, v: { n: 0, h: 0, t: '' }, alto: 214 }, [
        ['El pasto fabrica su alimento con luz: productor.', { t: 'productor' }],
        ['El saltamontes come pasto: consumidor primario.', { n: 1, t: 'primario' }],
        ['El sapo come saltamontes: secundario.', { n: 2, t: 'secundario' }],
        ['La culebra come sapos: terciaria.', { n: 3, t: 'terciaria' }],
        ['Los descomponedores reciben de todos.', { h: 1, t: '' }],
      ], 'Productor, primario, secundario, terciario; y descomponedores para todos.'),
      xpHaz('hoja', 'Maíz → gallina → zorro. Pon al margen el nivel.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['secundario', 'productor', 'primario'], meta: [2, 0, 1], paras: [['Gallina'], ['Zorro'], ['Maíz']], pista: 'Alguna no va ahí: empieza por quien usa la luz.' }, 'El maíz produce, la gallina es primaria y el zorro, secundario.')],
    ['La décima parte',
      xpMira('dibujo', 'Segunda idea: de un nivel al otro pasa **cerca de la décima parte** de la energía.', { dib: pir, v: { n: 1, k: ['20 000', '2 000', '200', '20'], t: '' }, alto: 200 }, [
        ['Las plantas guardan veinte mil.', { t: 'productores' }],
        ['A los primarios pasan dos mil.', { n: 2 }, '$20\\,000 \\div 10 = 2\\,000$'],
        ['A los secundarios, doscientos.', { n: 3 }, '$2\\,000 \\div 10 = 200$'],
        ['Y a los terciarios, solo veinte.', { n: 4 }, '$200 \\div 10 = 20$'],
        ['Lo demás se va como calor o no se come.', { t: 'por eso hay pocos arriba' }],
      ], 'Cada paso, cerca del 10 %: por eso arriba hay pocos.'),
      xpHaz('fichas', 'Los productores tienen 9 000. Pon lo que llega a primarios y a secundarios.', { slots: fila('primarios', 'secundarios'), fichas: ['900', '90', '4500', '9', '8100'], meta: ['900', '90'], alto: 96, pista: 'Saca la décima parte y otra vez la décima parte.' }, '$9\\,000 \\div 10 = 900$ y $900 \\div 10 = 90$.')],
    ['Mover un eslabón',
      xpMira('dibujo', 'Tercera idea: si cambia un eslabón, **se mueve la red**.', { dib: eslabon, v: { f: 0, q: 0, s: 0, p: 0, c: 0 }, alto: 198 }, [
        ['Esta es la cadena de antes.', { f: 1 }],
        ['Una enfermedad acaba con los sapos.', { q: 1 }],
        ['Sin quien los coma, suben los saltamontes.', { s: 1 }],
        ['Comen más pasto: el pasto baja.', { p: 1 }],
        ['Y la culebra pierde su comida: también baja.', { c: 1 }],
      ], 'Mira quién lo comía y a quién se comía.'),
      xpHaz('hoja', 'Algas → camarón → pez. Se pesca casi todo el pez. Subraya lo que pasa primero con el **camarón**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Aumenta'], ['Disminuye'], ['Se vuelve productor']], pista: '¿Quién se lo comía?' }, 'Sin su depredador, aumenta.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un consumidor secundario le llegan 60 kcal. Si en cada paso pasa la décima parte, pon las del primario y las de los productores.', { slots: fila('primario', 'productores'), fichas: ['600', '6000', '6', '0.6', '120'], meta: ['600', '6000'], alto: 96, pista: 'Ahora vas hacia abajo: multiplica por diez.' }, '$60 \\cdot 10 = 600$ y $600 \\cdot 10 = 6\\,000$.')],
  ], 'La flecha, la décima parte y la red que se mueve.');

  xpLec('icf-cn-ecosistemas-2', [
    ['El carbono',
      xpMira('dibujo', 'Empecemos por la idea: el **carbono** va del aire a los seres vivos y vuelve.', { dib: carbono, v: { a: 0, n: 12, f: 0, r: 0, q: 0, p: 0 }, alto: 208 }, [
        ['El carbono está en el aire como gas.', { a: 1 }],
        ['La fotosíntesis lo toma y hace azúcar.', { f: 1, n: 7 }],
        ['Al respirar, los seres vivos lo devuelven.', { r: 1, n: 9 }],
        ['Quemar también lo devuelve, y muy rápido.', { q: 1, n: 14 }],
        ['Las plantas también respiran, de día y de noche.', { p: 1, n: 15 }],
      ], 'Fotosíntesis toma; respirar, descomponer y quemar devuelven.'),
      xpHaz('hoja', 'Subraya lo que **saca** dióxido de carbono del aire.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Una vaca que respira'], ['Un bosque que crece'], ['Un incendio']], pista: '¿Cuál guarda carbono en madera y hojas?' }, 'El bosque que crece lo guarda.')],
    ['El nitrógeno',
      xpMira('dibujo', 'Segunda idea: el **nitrógeno** necesita bacterias para servirle a la planta.', { dib: nitrogeno, v: { a: 0, x: 0, b: 0, s: 0, r: 0, m: 0 }, alto: 232 }, [
        ['En el aire hay de sobra, pero la planta no puede usarlo.', { a: 1, x: 1 }],
        ['Unas bacterias lo convierten.', { b: 1 }],
        ['Así queda disuelto en el suelo.', { s: 1 }],
        ['Y la planta lo toma por la raíz.', { r: 1 }],
        ['Por eso sembrar fríjol ayuda al suelo.', { m: 1 }],
      ], 'Aire, bacterias, suelo y raíz.'),
      xpHaz('hoja', 'Pon al margen qué hace cada uno con el nitrógeno.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['lo convierte', 'lo toma ya convertido'], meta: [1, 0], paras: [['La raíz del maíz'], ['Las bacterias de la raíz del fríjol']], pista: '¿Quién hace el trabajo y quién lo aprovecha?' }, 'Las bacterias convierten; el maíz aprovecha.')],
    ['Demasiado',
      xpMira('dibujo', 'Tercera idea: **demasiados** nutrientes en el agua quitan el oxígeno.', { dib: eutrofiza, v: { a: 0, b: 0, c: 0, d: 0, p: 0, o: 1 }, alto: 234 }, [
        ['El abono que sobra llega al río.', { a: 1 }],
        ['Con tanto alimento, las algas se disparan.', { b: 1 }],
        ['Tapan la luz y muchas mueren.', { c: 1 }],
        ['Las bacterias que las descomponen gastan el oxígeno.', { d: 1, o: 0.12 }],
        ['Los peces no mueren por el abono: les falta oxígeno.', { p: 1 }],
      ], 'Nitratos, algas, descomposición y falta de oxígeno.'),
      xpHaz('hoja', 'Una laguna se puso verde y murieron los peces. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Las algas se comieron los peces.'], ['El agua se calentó por el color.'], ['Al descomponerse las algas, se gastó el oxígeno.']], pista: 'Sigue la cadena hasta el oxígeno.' }, 'La descomposición consume el oxígeno.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una pila de compost pasa de 50 a 30 kg. Pon los kilos que perdió y qué porcentaje de la masa es.', { slots: fila('kilos', 'porcentaje'), fichas: ['20', '40', '60', '30', '67'], meta: ['20', '40'], alto: 96, pista: 'Compara lo perdido con los 50 del comienzo.' }, '$20 \\div 50 = 0.4$: salió al aire, no se destruyó.')],
  ], 'La materia circula: sigue dónde está y quién la mueve.');

  xpLec('icf-cn-ecosistemas-3', [
    ['Quién gana y quién pierde',
      xpMira('dibujo', 'Empecemos por la idea: pregunta qué le pasa **a cada uno**.', { dib: relaciones, v: { n: 0 }, alto: 244 }, [
        ['Ganan los dos: mutualismo.', { n: 1 }],
        ['El ave gana y al árbol le da igual: comensalismo.', { n: 2 }],
        ['La pulga gana y el gato pierde: parasitismo.', { n: 3 }],
        ['Las dos gastan energía: competencia.', { n: 4 }],
        ['Y si uno mata y come al otro: depredación.', { n: 5 }],
      ], 'Gana-gana, gana-igual, gana-pierde y pierde-pierde.'),
      xpHaz('hoja', 'Pon al margen la relación.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['competencia', 'mutualismo', 'parasitismo'], meta: [2, 0, 1], paras: [['Un gusano vive en el intestino de un perro.'], ['Dos gallos se pelean por la comida.'], ['Las bacterias de la vaca le digieren el pasto y reciben alimento.']], pista: 'Alguna no va ahí: di qué le pasa a cada uno.' }, 'El perro pierde, los gallos gastan y la vaca y sus bacterias ganan.')],
    ['Suben y bajan',
      xpMira('dibujo', 'Segunda idea: los depredadores **siguen** a sus presas, con retraso.', { dib: olas, v: { a: 0, b: 0, t: '' }, alto: 196 }, [
        ['Primero suben las presas.', { a: 2, t: 'hay más comida' }],
        ['Después suben los depredadores.', { b: 3, t: 'crían más' }],
        ['Con tantos, las presas bajan.', { a: 4, t: 'las cazan más' }],
        ['Y sin comida, bajan los depredadores.', { b: 5, t: 'falta comida' }],
        ['Entonces las presas vuelven a subir.', { a: 6, b: 6, t: '' }],
      ], 'Primero las presas, después los depredadores.'),
      xpHaz('hoja', 'Un año hay muchísimos conejos. Subraya lo más probable para los zorros al año siguiente.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Aumentan'], ['Desaparecen'], ['Comen pasto']], pista: 'Los depredadores siguen a la comida.' }, 'Con más comida crían más.')],
    ['El límite',
      xpMira('dibujo', 'Tercera idea: cada lugar sostiene **hasta cierto número**.', { dib: capacidad, v: { u: 0, g: 0, f: 0, x: 0, inv: 0 }, alto: 232 }, [
        ['Un bosque sostiene tres monos por hectárea.', { u: 1 }],
        ['Y tiene veinte hectáreas.', { g: 1 }],
        ['Su capacidad de carga son sesenta monos.', { f: 1 }, '$3 \\cdot 20 = 60$'],
        ['Si hay ochenta, se agota la comida y bajan.', { x: 1 }],
        ['Una invasora crece desplazando a las demás.', { x: 0, inv: 1 }],
      ], 'Capacidad de carga: cuántos sostiene el lugar.'),
      xpHaz('fichas', 'Una ladera sostiene 5 cabras por hectárea y tiene 8 hectáreas. Hay 52. Pon las que caben y las que sobran.', { slots: fila('caben', 'sobran'), fichas: ['40', '12', '13', '47', '92'], meta: ['40', '12'], alto: 96, pista: 'Multiplica y compara con las que hay.' }, '$5 \\cdot 8 = 40$ y $52 - 40 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Llega un pez que come lo mismo que el pez local y nadie se lo come. Subraya lo más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El local aumenta.'], ['El local disminuye por la competencia.'], ['Los dos se vuelven productores.']], pista: 'Comen lo mismo y al nuevo nadie lo caza.' }, 'Compiten, y el nuevo tiene ventaja.')],
  ], 'Di quién gana, sigue los números y respeta el límite.');
}
;
//#archivo js/explora-icf-cn-5-pasos.js
// Preicfes · Ciencias Naturales, mundo 5 «Ecosistemas y Energía», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;
  // Piezas propias: conejo, hongo, colibrí y nube.
  const conejo = (x, y, s = 1) => `<ellipse cx="${n(x)}" cy="${n(y + 3)}" rx="${n(20 * s)}" ry="3" fill="#000" opacity=".25"/>` +
    `<ellipse cx="${n(x)}" cy="${n(y - 10 * s)}" rx="${n(18 * s)}" ry="${n(12 * s)}" fill="#b7a58f" stroke="#7d6a52" stroke-width=".8"/><circle cx="${n(x - 17 * s)}" cy="${n(y - 8 * s)}" r="${n(4 * s)}" fill="#f4efe6"/>` +
    `<circle cx="${n(x + 17 * s)}" cy="${n(y - 20 * s)}" r="${n(8 * s)}" fill="#b7a58f" stroke="#7d6a52" stroke-width=".8"/><ellipse cx="${n(x + 14 * s)}" cy="${n(y - 34 * s)}" rx="${n(3 * s)}" ry="${n(9 * s)}" fill="#b7a58f" stroke="#7d6a52" stroke-width=".8"/>` +
    `<ellipse cx="${n(x + 21 * s)}" cy="${n(y - 33 * s)}" rx="${n(3 * s)}" ry="${n(9 * s)}" fill="#b7a58f" stroke="#7d6a52" stroke-width=".8"/><circle cx="${n(x + 20 * s)}" cy="${n(y - 21 * s)}" r="${n(1.3 * s)}" fill="#1d2328"/>`;
  const hongo = (x, y, s = 1) => `<rect x="${n(x - 4 * s)}" y="${n(y - 16 * s)}" width="${n(8 * s)}" height="${n(16 * s)}" rx="2" fill="#f1e7d2" stroke="#b9a988" stroke-width=".7"/>` +
    `<path d="M${n(x - 16 * s)} ${n(y - 14 * s)} Q${n(x)} ${n(y - 36 * s)} ${n(x + 16 * s)} ${n(y - 14 * s)} Z" fill="#c0392b" stroke="#7d1e15" stroke-width=".8"/>` +
    `<circle cx="${n(x - 6 * s)}" cy="${n(y - 22 * s)}" r="${n(2 * s)}" fill="#fff"/><circle cx="${n(x + 5 * s)}" cy="${n(y - 25 * s)}" r="${n(1.6 * s)}" fill="#fff"/>`;
  const colibri = (x, y, s = 1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(9 * s)}" ry="${n(5 * s)}" fill="#2e9e6a" stroke="#1d5f40" stroke-width=".6"/><circle cx="${n(x + 8 * s)}" cy="${n(y - 3 * s)}" r="${n(4 * s)}" fill="#2e9e6a"/>` +
    `<path d="M${n(x + 11 * s)} ${n(y - 3 * s)} L${n(x + 22 * s)} ${n(y - 1 * s)}" stroke="#1d2328" stroke-width="1.2"/><path d="M${n(x - 2 * s)} ${n(y - 3 * s)} L${n(x - 8 * s)} ${n(y - 15 * s)} L${n(x + 4 * s)} ${n(y - 4 * s)} Z" fill="#7fd3a8" opacity=".85"/>` +
    `<path d="M${n(x - 8 * s)} ${n(y)} L${n(x - 16 * s)} ${n(y + 4 * s)}" stroke="#1d5f40" stroke-width="2"/><circle cx="${n(x + 9 * s)}" cy="${n(y - 4 * s)}" r=".9" fill="#1d2328"/>`;
  const nube = (x, y, s = 1, gris = 0) => [[0, 0, 18], [-18, 6, 13], [18, 6, 14], [-6, 10, 14], [8, -8, 13]].map(([a, b, r]) => `<circle cx="${n(x + a * s)}" cy="${n(y + b * s)}" r="${n(r * s)}" fill="${gris ? '#b9c3cb' : '#ffffff'}"/>`).join('');

  // Campo: el Sol, una planta (productor), un conejo (consumidor) y un hongo (descomponedor).
  const campo = (v, K) => {
    const k = v.k || 0;
    let s = X.sol(44, 36, 18) + X.planta(110, 166, 46, 1, { hojas: 7 });
    if (k >= 1) s += X.flecha(70, 52, 100, 86, '#ffe25a') + X.rot(110, 188, 'productor');
    if (k >= 2) s += conejo(206, 162, 1.1) + X.rot(206, 188, 'consumidor');
    if (k >= 3) s += `<rect x="262" y="154" width="54" height="10" rx="4" fill="#6b4423"/>` + hongo(276, 156, 0.9) + hongo(298, 156, 0.7) + X.rot(288, 188, 'descomponedor');
    if (v.t) s += X.rot(200, 24, v.t, 'oscuro');
    return X.foto(s, 200, 'campo', 166);
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Dos cadenas que llegan a la misma persona, la energía de cada paso y a cuántos alimenta el terreno.
  const redes = (v, K) => {
    const nodo = (x, y, r, s, t) => K.c(x, y, r, t) + K.t(x, y + 4, s, 's');
    let h = nodo(46, 50, 25, 'papa', 'fg') + nodo(46, 150, 25, 'pasto', 'fo') + nodo(150, 150, 25, 'vaca', 'ff') + nodo(270, 100, 31, 'persona', 'fa');
    h += K.f(v.f, VV.arista([46, 50], [270, 100], 25, 31, 'lg gr', { fluye: true }) + VV.arista([46, 150], [150, 150], 25, 25, 'lf gr', { fluye: true }) + VV.arista([150, 150], [270, 100], 25, 31, 'lf gr', { fluye: true }));
    h += K.f(v.a, VV.chip(272, 48, 'primario', 'fg')) + K.f(v.b, VV.chip(272, 162, 'secundario', 'ff'));
    h += K.f(v.e, K.t(46, 92, '1 000', 's tg') + K.t(156, 56, '100', 'b tg') + K.t(46, 192, '1 000', 's tf') + K.t(150, 192, '100', 's tf') + K.t(196, 118, '10', 'b tf', 'end'));
    const gente = (x, t) => K.c(x, 210, 4, t) + K.r(x - 4.5, 215, 9, 11, t, 4);
    return h + K.f(v.g, K.t(14, 223, 'con papa', 's tg', 'start') + Array.from({ length: 10 }, (_, i) => K.f(tope(v.g * 10 - i), gente(78 + i * 12, 'fg'))).join('') +
      K.t(222, 223, 'con carne', 's tf', 'start') + gente(292, 'ff') + K.t(170, 245, 'personas con el mismo terreno', 's tm'));
  };
  // La abeja lleva el polen: sale el fruto, y del fruto dependen otros.
  const polen = (v, K) => {
    const flor = x => K.l(x, 172, x, 104, 'lo gr') + [0, 72, 144, 216, 288].map(g => { const [a, b] = K.at(x, 100, 13, g + 90); return K.c(a, b, 9, 'fv'); }).join('') + K.c(x, 100, 7, 'fG');
    const bx = 50 + 90 * v.p, sin = v.x > 0.5;
    let h = K.l(14, 172, 190, 172, 'lm') + flor(50) + flor(140);
    h += `<g class="xv-flota">${K.c(bx - 6, 53, 7, 'fc') + K.c(bx + 6, 53, 7, 'fc') + K.r(bx - 13, 55, 26, 15, sin ? 'fz' : 'fG', 7.5) + K.l(bx - 3, 56, bx - 3, 69, 'gr') + K.l(bx + 5, 57, bx + 5, 68, 'gr') +
      K.f(v.p * (1 - v.x), K.c(bx - 7, 76, 2.5, 'fG') + K.c(bx, 78, 2.5, 'fG') + K.c(bx + 6, 75, 2.5, 'fG'))}</g>`;
    h += K.f(v.n * (1 - v.p), VV.flecha(50, 90, 50, 76, 'la gr', { fluye: true })) + K.f(v.n * (1 - v.m), K.t(50, 30, 'néctar', 's ta')) + K.f(v.p * (1 - v.m), K.t(140, 30, 'polen', 's tg'));
    h += K.f(v.m, VV.chip(95, 194, 'mutualismo', 'fa'));
    h += K.f(tope(v.f * 3), K.c(160, 128, 14 * v.f * (1 - v.x), 'fo') + K.c(160, 128, 14 * v.f, 'fn d'));
    h += K.f(v.f, VV.flecha(178, 118, 258, 70, sin ? 'lm d' : 'lg gr', { fluye: !sin }) + VV.flecha(180, 132, 250, 144, sin ? 'lm d' : 'lg gr', { fluye: !sin }) +
      K.c(290, 56, 31, sin ? 'fc' : 'fa') + K.t(290, 60, 'animales', 's') + K.c(290, 146, 35, sin ? 'fc' : 'fg') + K.t(290, 150, 'agricultor', 's'));
    return h + K.f(v.x, K.l(bx - 16, 46, bx + 16, 76, 'lf gr') + K.l(bx + 16, 46, bx - 16, 76, 'lf gr') + K.t(170, 220, 'sin polen no hay fruto', 'tf'));
  };

  xpAmplia('icf-cn-ecosistemas-1', {
    conecta: 'icf-cn-celula-2',
    desde: [
      ['Desde cero: quién fabrica la comida',
        xpMira('dibujo', 'Todo ser vivo necesita energía para vivir. La pregunta de esta lección es **de dónde sale** y cómo pasa de uno a otro.', { dib: campo, v: { k: 0 }, alto: 200 }, [
          ['En la lección de sistemas viste que el alimento se rompe y la sangre lo lleva a las células.', {}],
          ['Esa energía casi siempre empieza en el Sol.', { t: 'la energía empieza en el Sol' }],
          ['Las plantas usan la luz para fabricar azúcar: son los productores.', { k: 1 }],
          ['Quien no fabrica su comida se come a otro: son los consumidores.', { k: 2 }],
          ['Hongos y bacterias deshacen lo muerto: son los descomponedores.', { k: 3 }],
          ['Ecosistema: un lugar con sus seres vivos, su suelo, su agua y su aire.', { k: 3, t: 'ecosistema' }],
        ], 'Productores fabrican con luz, consumidores comen a otros y descomponedores reciclan lo muerto.'),
        xpHaz('hoja', 'Subraya el **productor**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un hongo en un tronco podrido'], ['Un helecho al sol'], ['Una mariposa']], pista: 'Ese se alimenta de otros seres o de lo muerto. ¿Cuál fabrica su comida con luz?' }, 'El helecho hace fotosíntesis: fabrica su alimento.')],
    ],
    despues: [
      ['Más difícil: comer en dos niveles',
        xpMira('dibujo', 'Las cadenas reales se cruzan y forman **redes**. Un mismo animal puede ocupar dos niveles distintos.', { dib: redes, v: { f: 0, a: 0, b: 0, e: 0, g: 0 }, alto: 252 }, [
          ['Dos cadenas que terminan en la misma persona.', { f: 1 }],
          ['Al comer la planta, está en el primer nivel de consumidores.', { a: 1 }],
          ['Al comer al que comió la planta, sube un nivel.', { b: 1 }],
          ['Y como pasa la décima parte por nivel, comer más abajo rinde más.', { e: 1 }],
          ['Por eso el mismo terreno alimenta más personas con papa que con carne.', { g: 1 }],
        ], 'En una red, un animal cambia de nivel según lo que coma; más abajo, más energía disponible.'),
        xpHaz('hoja', 'Con el mismo terreno sembrado, subraya lo que alimenta a **más** personas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Sembrar maíz y comerlo.'], ['Sembrar maíz, dárselo a cerdos y comer los cerdos.'], ['Da lo mismo.']], pista: 'Cada paso de un nivel al otro pierde cerca de nueve décimas partes. ¿Cuál tiene menos pasos?' }, 'Un paso menos: no se pierde la energía que gastaría el cerdo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un potrero: pasto → grillo → rana → garza. Una fumigación mata casi todos los grillos. ¿Qué pasa **primero**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Aumentan las ranas, porque tienen menos competencia.'], ['Disminuyen las ranas, porque pierden su alimento.'], ['Disminuye el pasto, porque lo comen más.'], ['Aumentan las garzas, porque hay más ranas.']] }, [
        ['Mira quién comía grillos y a quién se comían los grillos.', {}],
        ['Esta invierte el efecto: sin alimento, las ranas no suben.', { luz: [0], nota: { 0: 'al revés' } }],
        ['Esta también va al revés: sin grillos, el pasto descansa.', { luz: [2], nota: { 2: 'al revés' } }],
        ['Esta salta dos eslabones y además se equivoca de sentido.', { luz: [3], nota: { 3: 'lejana y falsa' } }],
        ['El efecto directo: las ranas pierden su comida.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Busca el efecto directo: primero cambia quien se comía al afectado y quien era su comida.'),
      xpHaz('hoja', 'En un lago, el fitoplancton guarda 50 000 kcal. Si en cada nivel pasa cerca del 10 %, ¿cuánto llega a los **consumidores secundarios**?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['5 000 kcal'], ['500 kcal'], ['50 kcal'], ['45 000 kcal']], pista: 'Cuenta los pasos: productores a primarios es uno; a secundarios, otro. Divide entre 10 en cada uno.' }, '$50\\,000 \\div 10 \\div 10 = 500$.')],
    cierre: 'La energía entra con el Sol, pasa por niveles perdiendo cerca del 90 % y los cambios recorren la red.',
  });

  // Ciclo del agua: mar, Sol, nube y lluvia (k: 1 evapora, 2 nube, 3 llueve, 4 vuelve por el río).
  const ciclo = (v, K) => {
    const k = v.k || 0;
    let s = X.sol(40, 34, 16) + `<path d="M0 150 Q60 140 120 152 V166 H0Z" fill="url(#xlb-l-agua)"/>` + `<path d="M190 166 L260 92 L330 166Z" fill="#8a9a7a"/><path d="M247 106 L260 92 L274 108 L266 104 L260 110 L252 104Z" fill="#ffffff"/>`;
    if (k >= 1) s += [36, 66, 96].map(x => X.flecha(x, 144, x, 104, '#e8f4fb')).join('') + X.rot(66, 92, 'evaporación');
    if (k >= 2) s += nube(250, 42, 1, k >= 3) + X.rot(176, 34, 'condensación');
    if (k >= 3) s += [232, 248, 264, 280].map((x, i) => X.gota(x, 74 + (i % 2) * 10, 4, 'agua')).join('') + X.rot(300, 110, 'lluvia');
    if (k >= 4) s += `<path d="M262 120 C240 140 200 136 170 150 S120 156 110 156" stroke="#4f97c9" stroke-width="5" fill="none" stroke-linecap="round"/>` + (v.t ? '' : X.rot(170, 186, 'el río vuelve al mar'));
    if (v.t) s += X.rot(170, 186, v.t, 'oscuro');
    return X.foto(s, 200, 'campo', 166);
  };
  // Tres tubos con indicador: con planta a la luz, con planta a oscuras y sin planta.
  const ramita = x => `<path d="M${x} 154 V92" stroke="#2f7d2a" stroke-width="2"/>` + [100, 114, 128, 142].map((y, i) => `<path d="M${x} ${y} q${i % 2 ? 9 : -9} -5 ${i % 2 ? 12 : -12} 2 q${i % 2 ? -5 : 5} 3 ${i % 2 ? -12 : 12} -2Z" fill="url(#xlb-hoja)"/>`).join('');
  const tubos = (v, K) => {
    let s = `<circle cx="110" cy="100" r="60" fill="url(#xlb-luz)"/><circle cx="270" cy="100" r="60" fill="url(#xlb-luz)"/>`;
    [[110, v.c1 || 'verde', 1], [190, v.c2 || 'verde', 1], [270, v.c3 || 'verde', 0]].forEach(([x, c, p]) => { s += X.tubo(x, 160, 104, 0.82, c, { r: 13 }) + (p ? ramita(x) : ''); });
    s += `<rect x="173" y="50" width="34" height="114" rx="6" fill="url(#xlb-metal)" opacity="${v.ver ? 0.25 : 0.95}"/>`;
    s += X.rot(110, 188, 'planta, luz') + X.rot(190, 188, 'planta, oscuras') + X.rot(274, 188, 'sin planta');
    if (v.t) s += X.rot(190, 22, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-ecosistemas-2', {
    conecta: 'icf-cn-ecosistemas-1',
    desde: [
      ['Desde cero: la materia da vueltas',
        xpMira('dibujo', 'La energía entra y se va como calor. La **materia** no: los mismos átomos dan vueltas. El ciclo más fácil de ver es el del agua.', { dib: ciclo, v: { k: 0 }, alto: 200 }, [
          ['En la lección de cadenas viste que la energía se pierde en cada paso y no vuelve.', {}],
          ['La materia es distinta: no se gasta, cambia de lugar y de forma.', { t: 'la materia da vueltas' }],
          ['El Sol calienta el mar y el agua se evapora.', { k: 1 }],
          ['Arriba se enfría y forma nubes: se condensa.', { k: 2 }],
          ['Las gotas crecen y caen como lluvia.', { k: 3 }],
          ['Los ríos la devuelven al mar, y el ciclo empieza otra vez.', { k: 4 }],
        ], 'La energía fluye y se va; la materia circula: el agua se evapora, se condensa, llueve y vuelve.'),
        xpHaz('hoja', 'Pon al margen qué le pasa al agua en cada caso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['se condensa', 'se evapora', 'se precipita'], meta: [1, 0, 2], paras: [['El charco que se seca al sol'], ['Las gotitas que se forman en la nube'], ['El aguacero sobre la montaña']], pista: 'Alguno no va ahí: ¿pasa a vapor, vuelve a gotas o cae?' }, 'Seca: evapora. Nube: condensa. Aguacero: precipita.')],
    ],
    despues: [
      ['Más difícil: la planta hace las dos cosas',
        xpMira('dibujo', 'Un montaje típico: tubos con agua y un **indicador** verde que se pone amarillo con mucho CO₂ y azul con poco.', { dib: tubos, v: {}, alto: 200 }, [
          ['Tres tubos con el mismo indicador verde.', { t: 'verde al comienzo' }],
          ['Con planta y luz se pone azul: la planta tomó CO₂.', { c1: 'azul' }],
          ['Con planta a oscuras se pone amarillo: solo respiró.', { c1: 'azul', c2: 'aceite', ver: 1 }],
          ['Sin planta sigue verde: es el control.', { c1: 'azul', c2: 'aceite', ver: 1, t: 'el control no cambia' }],
          ['La planta siempre respira; con luz, la fotosíntesis gana.', { c1: 'azul', c2: 'aceite', ver: 1 }],
        ], 'La planta respira siempre; a la luz toma más CO₂ del que suelta. El tubo sin planta es el control.'),
        xpHaz('hoja', 'Un caracol solo, en un tubo con indicador verde, pasa una hora a la luz. Subraya qué color esperas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Azul, porque la luz le hace tomar CO₂.'], ['Amarillo, porque respira y suelta CO₂.'], ['Verde, porque con luz no respira.']], pista: 'El caracol no hace fotosíntesis, con luz o sin ella. ¿Qué hace todo el tiempo?' }, 'Solo respira: suelta CO₂ y el indicador se pone amarillo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se quiere saber si la **luz** hace que una planta acuática tome CO₂. El examen pregunta qué par de tubos sirve.', { letras: ['A', 'B', 'C', 'D'], paras: [['Planta a la luz y caracol a oscuras.'], ['Planta a la luz y planta igual a oscuras.'], ['Una planta a la luz, sola.'], ['Planta a la luz y tubo sin planta a oscuras.']] }, [
        ['La pregunta es sobre la luz: solo la luz debe cambiar.', {}],
        ['Esta cambia la luz y el ser vivo: dos cosas.', { luz: [0], nota: { 0: 'dos cambios' } }],
        ['Esta no tiene con qué comparar.', { luz: [2], nota: { 2: 'sin comparar' } }],
        ['Esta cambia la luz y quita la planta: otra vez dos.', { luz: [3], nota: { 3: 'dos cambios' } }],
        ['Misma planta, misma agua; solo cambia la luz.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'En los montajes, el par correcto cambia solo la variable de la pregunta.'),
      xpHaz('hoja', 'Un agricultor siembra arveja un año y maíz al siguiente en el mismo lote, sin abono, y el maíz crece bien. ¿Qué lo explica?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Las bacterias de la raíz de la arveja dejaron nitrógeno que el maíz puede usar.'], ['La arveja sacó el nitrógeno del suelo y lo devolvió al aire.'], ['El maíz toma el nitrógeno directo del aire.'], ['La arveja dejó azúcar en el suelo.']], pista: 'Recuerda quién convierte el nitrógeno del aire y dónde viven esas bacterias.' }, 'La arveja, con sus bacterias, deja nitrógeno en una forma útil.')],
    cierre: 'La materia circula: agua, carbono y nitrógeno van y vuelven, y cada montaje cambia una sola cosa.',
  });

  // Un colibrí, una población de colibríes y la comunidad entera.
  const vecinos = (v, K) => {
    const k = v.k || 0;
    let s = '';
    if (k >= 3) s += X.arbol(60, 166, 1.3) + X.planta(250, 166, 30, 1, { flor: 1, hojas: 4 }) + conejo(160, 164, 0.9) + hongo(310, 166, 0.8);
    const B = k >= 2 ? [[150, 60], [190, 44], [230, 70], [120, 92], [270, 40]] : k >= 1 ? [[190, 60]] : [];
    B.forEach(([x, y]) => { s += colibri(x, y, 1.1); });
    if (v.t) s += X.rot(170, 188, v.t, 'oscuro');
    return X.foto(s, 200, 'campo', 166);
  };

  xpAmplia('icf-cn-ecosistemas-3', {
    conecta: 'icf-cn-ecosistemas-1',
    desde: [
      ['Desde cero: especie, población y comunidad',
        xpMira('dibujo', 'Para hablar de cómo se relacionan los seres vivos hacen falta tres palabras que el examen usa sin explicar.', { dib: vecinos, v: { k: 0 }, alto: 200 }, [
          ['En la lección de cadenas viste que en un ecosistema unos se comen a otros.', {}],
          ['Especie: seres parecidos que pueden tener crías fértiles entre sí.', { k: 1, t: 'especie: un tipo de colibrí' }],
          ['Todos los de una especie que viven en un lugar forman una población.', { k: 2, t: 'población: los colibríes de aquí' }],
          ['Todas las poblaciones del lugar juntas forman la comunidad.', { k: 3, t: 'comunidad: todos los que viven aquí' }],
          ['Y comerse no es la única relación: también se ayudan o se estorban.', { k: 3 }],
        ], 'Especie: un tipo de ser. Población: los de una especie en un lugar. Comunidad: todas las poblaciones.'),
        xpHaz('hoja', 'Pon al margen qué es cada grupo.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['comunidad', 'población', 'especie'], meta: [1, 0, 2], paras: [['Todas las vacas de una finca'], ['Las vacas, el pasto, las garzas y los hongos de la finca'], ['Las vacas en general, que pueden tener crías entre sí']], pista: 'Alguno no va ahí: ¿una especie en un lugar, muchas especies juntas o el tipo de ser?' }, 'Vacas de la finca: población. Todos juntos: comunidad. El tipo: especie.')],
    ],
    despues: [
      ['Más difícil: cuando una relación sostiene a otra',
        xpMira('dibujo', 'Las relaciones se encadenan. El caso que más sale: los **polinizadores** y las cosechas.', { dib: polen, v: { n: 0, p: 0, m: 0, f: 0, x: 0 }, alto: 230 }, [
          ['La abeja gana comida: el néctar.', { n: 1 }],
          ['La planta gana quien le lleve el polen.', { p: 1 }],
          ['Ganan las dos: es mutualismo.', { m: 1 }],
          ['Y del fruto dependen otros: animales y agricultores.', { f: 1 }],
          ['Matar un polinizador toca a toda la red, no solo a la abeja.', { x: 1 }],
        ], 'Un mutualismo puede sostener a muchos: si cae el polinizador, caen los frutos y quienes los usan.'),
        xpHaz('hoja', 'Un murciélago come néctar de una flor que solo él poliniza. Desaparecen los murciélagos. Subraya lo más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La planta forma más frutos.'], ['La planta deja de formar frutos y su población baja.'], ['A la planta no le pasa nada.']], pista: 'Si nadie más lleva su polen, ¿cómo forma frutos y semillas?' }, 'Sin polinizador no hay frutos ni semillas nuevas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos escarabajos que comen semillas: cada uno solo llega a 300 individuos. Juntos, uno llega a 250 y el otro a 40. ¿Qué relación es más probable?', { letras: ['A', 'B', 'C', 'D'], paras: [['Mutualismo, porque viven juntos.'], ['Competencia, porque juntos los dos quedan con menos.'], ['Depredación, porque uno se comió al otro.'], ['Comensalismo, porque a uno no le pasa nada.']] }, [
        ['Compara cada uno solo y acompañado: los dos bajan.', {}],
        ['Vivir juntos no es ayudarse: aquí los dos pierden.', { luz: [0], nota: { 0: 'no se ayudan' } }],
        ['Nada dice que se coman: los dos comen semillas.', { luz: [2], nota: { 2: 'sin evidencia' } }],
        ['A los dos les pasa algo: de 300 a 250 y a 40.', { luz: [3], nota: { 3: 'falso' } }],
        ['Los dos pierden porque usan lo mismo: competencia.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Compara cada especie sola y acompañada: si las dos bajan, compiten.'),
      xpHaz('hoja', 'Una orquídea crece sobre un árbol sin quitarle agua ni comida; solo usa la altura para recibir luz. ¿Qué relación es?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Parasitismo, porque vive encima de otro.'], ['Comensalismo: ella gana y al árbol le da igual.'], ['Mutualismo, porque los dos ganan.'], ['Competencia, porque los dos pierden.']], pista: 'Pregunta qué gana o pierde cada uno. ¿Al árbol le quitan algo?' }, 'La orquídea gana luz y el árbol no gana ni pierde.')],
    cierre: 'Especie, población y comunidad; pregunta qué gana o pierde cada uno y sigue el efecto por la red.',
  });
}
;
//#archivo js/explora-icf-cn-6.js
// Preicfes · Ciencias Naturales, mundo 6 «Energía y Calor» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rampa: h de 1 (arriba) a 0 (abajo); barras de potencial, cinética y calor (c).
  const rampa = (v, K) => { const x = 40 + (1 - v.h) * 120, y = 60 + (1 - v.h) * 84; const P = v.h * 100, Q = v.c * 100, C = Math.max(0, 100 - P - Q); return K.l(30, 60, 160, 150, 'lm') + K.l(160, 150, 200, 150, 'lm') + K.c(x + 4, y - 10, 9, 'fA') + [[P, 'pot', 'fa'], [C, 'cin', 'fg'], [Q, 'calor', 'ff']].map(([n, t, c], i) => K.r(222 + i * 34, 150 - n, 24, n, c, 2) + K.t(234 + i * 34, 168, t, 's tm')).join('') + K.t(120, 26, v.t || '', 'ta'); };
  // Dos bloques: temperaturas a y b, flecha de calor.
  const par = (v, K) => K.r(60, 60, 90, 70, v.a > v.b + 1 ? 'ff' : 'fg', 6) + K.r(190, 60, 90, 70, v.b > v.a + 1 ? 'ff' : 'fa', 6) + K.t(105, 100, `${Math.round(v.a)}°`, 'b') + K.t(235, 100, `${Math.round(v.b)}°`, 'b') + (v.a > v.b + 1 ? K.ar(153, 95, 187, 95, 'lf gr') : '') + K.t(170, 166, v.t || '', 'ta');
  const barras = (v, K) => [['agua', v.x, 'fa'], ['arena', v.y, 'fg']].map(([s, n, c], i) => K.r(90, 40 + i * 60, n * 2, 34, c, 3) + K.t(82, 62 + i * 60, s, 's tm', 'end') + K.t(98 + n * 2, 62 + i * 60, `${Math.round(n)}°`, 's', 'start')).join('') + K.t(170, 176, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Velocidad v, 2v y 3v: la energía es un cuadrado de 1, 4 y 9 casillas, y así crece la frenada.
  const cuadrado = (v, K) => {
    let h = K.t(289, 18, 'energía', 's ta');
    [[58, v.a], [132, v.b], [214, v.c]].forEach(([g, vis], i) => {
      const k = i + 1;
      let s = VV.carro(40, g, { w: 40, rueda: v.f * 200 * k }) + VV.flecha(64, g - 12, 64 + 24 * k, g - 12, 'lg gr', { fluye: true }) + K.t(76 + 12 * k, g - 21, k > 1 ? `${k}v` : 'v', 's tg');
      for (let f = 0; f < k; f++) for (let c = 0; c < k; c++) s += K.r(262 + c * 18, g - (f + 1) * 18, 17, 17, 'fa', 3);
      s += K.t(329, g - 5, i === 0 && v.m > 0.5 ? 2 : k * k, 'ta') + K.f(v.f, K.l(62, g + 7, 62 + 20 * k * k * v.f, g + 7, 'lf gr'));
      h += K.l(14, g, 326, g, 'lm') + K.f(vis, s);
    });
    h += K.f(v.m, K.r(280, 40, 17, 17, 'fg', 3) + K.r(26, 24, 26, 13, 'fg', 3) + K.t(180, 36, 'doble masa', 'tg'));
    return h + K.f(v.f, K.t(150, 236, 'distancia para frenar', 's tf'));
  };
  // Tres caminos del calor y un aislante.
  const caminos = (v, K) => {
    let h = K.l(170, 8, 170, 232, 'ls d') + K.l(12, 120, 328, 120, 'ls d');
    h += K.f(v.a, K.t(85, 16, 'conducción', 's tf')) + K.p([[22, 68], [26, 46], [46, 34], [68, 46], [72, 68]], 'ff');
    for (let i = 0; i < 8; i++) { const hot = i < v.c * 8 - 0.5, q = K.c(24 + i * 17.5, 78, 8, hot ? 'fF' : 'fa'); h += hot ? `<g class="xv-vibra" style="--xd:${-i * 0.03}s">${q}</g>` : q; }
    h += K.f(v.m, K.t(85, 106, 'metal: conduce muy bien', 's tf'));
    h += K.f(v.b, K.t(255, 16, 'convección', 's ta') + K.r(206, 28, 98, 72, 'fn', 8) + K.r(209, 38, 92, 59, 'fa', 5) + `<g class="xv-late">${K.p([[240, 115], [255, 102], [270, 115]], 'ff')}</g>` +
      VV.flecha(255, 90, 255, 46, 'lf gr', { fluye: true }) + VV.flecha(224, 46, 224, 88, 'la gr', { fluye: true }) + VV.flecha(286, 46, 286, 88, 'la gr', { fluye: true }));
    h += K.f(v.s, K.t(85, 137, 'radiación', 's tg') + K.c(36, 176, 17, 'fG') + [160, 176, 192].map(y => VV.onda(62, y, 76, 4, 25, v.f, 'lg gr')).join('') + K.r(146, 150, 12, 52, 'fc', 3) + K.t(85, 222, 'cruza el vacío', 's tm'));
    return h + K.f(v.q, K.t(255, 137, 'aislante', 's tm') + K.r(194, 148, 122, 13, 'fg', 5) + K.r(194, 194, 122, 13, 'fg', 5) + Array.from({ length: 12 }, (_, i) => K.c(206 + (i % 6) * 19.5, 170 + Math.floor(i / 6) * 15, 4, 'fa')).join('') +
      VV.flecha(212, 233, 212, 212, 'lf gr', { fluye: true }) + K.t(272, 226, 'aire quieto', 's tm'));
  };

  xpLec('icf-cn-energia-1', [
    ['Dos formas',
      xpMira('dibujo', 'Empecemos por la idea: en alto hay energía **potencial**; en movimiento, **cinética**.', { dib: rampa, v: { h: 1, c: 0, t: '' }, alto: 180 }, [
        ['Arriba y quieta: toda es potencial.', { t: 'potencial 100' }],
        ['Al bajar, una parte se vuelve cinética.', { h: 0.5, t: '50 y 50' }],
        ['Abajo va más rápido: toda es cinética.', { h: 0, t: 'cinética 100' }],
        ['La suma no cambió en ningún momento.', {}],
        ['A esa suma se le llama energía mecánica.', { h: 0.7, t: '70 y 30' }],
      ], 'Sin roce, potencial más cinética siempre da lo mismo.'),
      xpHaz('fichas', 'Una bola tiene 60 J arriba, quieta. Sin roce, a cierta altura le quedan 45 de potencial. Pon la cinética ahí y la que tendrá abajo.', { slots: fila('ahí', 'abajo'), fichas: ['15', '60', '45', '105', '30'], meta: ['15', '60'], alto: 96, pista: 'Las dos deben sumar 60.' }, '$60 - 45 = 15$; abajo, toda: 60.')],
    ['Con roce',
      xpMira('dibujo', 'Segunda idea: con **roce**, una parte pasa a calor; nada desaparece.', { dib: rampa, v: { h: 1, c: 0, t: '' }, alto: 180 }, [
        ['Arranca con cien, toda potencial.', {}],
        ['El roce calienta un poco la pista.', { h: 0.5, c: 0.1, t: '50 + 40 + 10' }],
        ['Abajo le queda menos cinética.', { h: 0, c: 0.2, t: '80 + 20' }, '$100 - 20 = 80$'],
        ['Si sube, no llega a la misma altura.', {}],
        ['La total sigue siendo cien: parte es calor.', { t: 'total 100' }],
      ], 'La energía total se conserva; la mecánica, solo sin roce.'),
      xpHaz('hoja', 'Un columpio se va frenando solo. Subraya adónde va su energía.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Desaparece.'], ['Pasa al aire y a las cadenas como calor.'], ['Se vuelve altura.']], pista: 'Nada se pierde: se transforma.' }, 'El roce la convierte en calor.')],
    ['El cuadrado',
      xpMira('dibujo', 'Tercera idea: la cinética va con el **cuadrado** de la velocidad.', { dib: cuadrado, v: { a: 0, b: 0, c: 0, f: 0, m: 0 }, alto: 242 }, [
        ['A cierta velocidad tiene una unidad.', { a: 1 }],
        ['Al doble de velocidad, cuatro.', { b: 1 }, '$2^2 = 4$'],
        ['Al triple de velocidad, nueve.', { c: 1 }, '$3^2 = 9$'],
        ['Por eso frenar cuesta mucho más.', { f: 1 }],
        ['En cambio, con la masa es parejo: doble masa, doble energía.', { m: 1 }],
      ], 'Doble velocidad: cuatro veces. Doble masa: dos veces.'),
      xpHaz('fichas', 'Una moto va a 20 y pasa a 80 km/h. Pon por cuánto se multiplica su velocidad y por cuánto su energía cinética.', { slots: fila('velocidad', 'energía'), fichas: ['4', '16', '8', '2', '60'], meta: ['4', '16'], alto: 96, pista: 'La energía va con el cuadrado.' }, '$80 \\div 20 = 4$ y $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un bloque de 3 kg está a 4 m de altura (gravedad 10). Cae y llega con 90 J de cinética. Pon su potencial al comienzo y lo que pasó a calor.', { slots: fila('potencial', 'calor'), fichas: ['120', '30', '90', '12', '210'], meta: ['120', '30'], alto: 96, pista: 'Masa por gravedad por altura; después, resta.' }, '$3 \\cdot 10 \\cdot 4 = 120$ y $120 - 90 = 30$.')],
  ], 'Se transforma, se conserva y la velocidad pesa al cuadrado.');

  xpLec('icf-cn-energia-2', [
    ['No son lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: el **calor** pasa de lo más caliente a lo más frío hasta igualarse.', { dib: par, v: { a: 80, b: 20, t: '' }, alto: 178 }, [
        ['Dos bloques iguales: uno a 80 y otro a 20.', {}],
        ['El calor pasa del caliente al frío.', { a: 70, b: 30, t: 'pasa calor' }],
        ['Uno baja lo mismo que el otro sube.', { a: 60, b: 40 }],
        ['Cuando se igualan, deja de pasar.', { a: 50, b: 50, t: 'equilibrio' }, '$(80 + 20) \\div 2 = 50$'],
        ['Temperatura es lo que marcan; calor, lo que pasó.', {}],
      ], 'Temperatura se tiene; calor pasa, hasta el equilibrio.'),
      xpHaz('fichas', 'Se juntan dos bloques iguales, a 90 y a 30 grados, sin perder calor. Pon el equilibrio y cuánto baja el caliente.', { slots: fila('equilibrio', 'baja'), fichas: ['60', '30', '120', '45', '90'], meta: ['60', '30'], alto: 96, pista: 'Son iguales: el punto medio.' }, '$(90 + 30) \\div 2 = 60$ y $90 - 60 = 30$.')],
    ['Tres caminos',
      xpMira('dibujo', 'Segunda idea: el calor viaja por **conducción**, **convección** o **radiación**.', { dib: caminos, v: { a: 0, c: 0, m: 0, b: 0, s: 0, f: 0, q: 0 }, alto: 238 }, [
        ['Por contacto, de partícula en partícula.', { a: 1, c: 0.6 }],
        ['Por un fluido que se mueve.', { b: 1 }],
        ['En ondas, aun en el vacío.', { s: 1, f: 1.5 }],
        ['El aire quieto casi no lo deja pasar.', { q: 1 }],
        ['El metal, en cambio, lo conduce muy bien.', { c: 1, m: 1 }],
      ], 'Contacto, fluido u ondas; el aire quieto frena.'),
      xpHaz('hoja', 'Pon al margen el camino del calor.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['convección', 'radiación', 'conducción'], meta: [2, 0, 1], paras: [['Sartén sobre la hornilla, contacto directo'], ['Aire caliente que sube en una chimenea'], ['Calor de una bombilla sin tocarla, de lado']], pista: 'Alguna no va ahí: ¿contacto, fluido u ondas?' }, 'La sartén por contacto, el aire sube y la bombilla radia.')],
    ['Unos cuestan más',
      xpMira('dibujo', 'Tercera idea: el **calor específico** dice cuánto cuesta subir un grado.', { dib: barras, v: { x: 0, y: 0, t: '' }, alto: 186 }, [
        ['Un kilo de agua y uno de arena, con el mismo fuego.', {}],
        ['La arena sube rápido.', { x: 4, y: 21, t: 'mismo calor' }],
        ['El agua sube despacio: pide más calor por grado.', { x: 12, y: 63 }],
        ['Al enfriarse ocurre igual: la arena baja primero.', { x: 10, y: 30, t: 'de noche' }],
        ['Por eso el mar cambia poco de temperatura.', {}],
      ], 'Mayor calor específico: cambia más despacio.'),
      xpHaz('fichas', 'A 1 kg de agua se le dan 12 600 J. Si cada grado pide 4 200, pon cuánto sube y cuánto subirían 3 kg con el mismo calor.', { slots: fila('1 kg', '3 kg'), fichas: ['3', '1', '9', '6', '12'], meta: ['3', '1'], alto: 96, pista: 'Con el triple de agua, el calor se reparte en más.' }, '$12\\,600 \\div 4\\,200 = 3$; con el triple de masa, 1.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una banca de metal y una de madera llevan toda la noche afuera. La de metal se siente más fría. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El metal está a menor temperatura.'], ['La madera produce calor.'], ['El metal se lleva más rápido el calor del cuerpo.']], pista: 'Llevan horas en el mismo lugar.' }, 'Tienen igual temperatura; el metal conduce mejor.')],
  ], 'El calor pasa, por tres caminos, y unos se calientan más fácil.');
}
;
//#archivo js/explora-icf-cn-6-pasos.js
// Preicfes · Ciencias Naturales, mundo 6 «Energía y Calor», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;

  // Tres caras de la energía: pila y bombillo (k ≥ 1), llama que calienta agua (k ≥ 2) y una bolsa que se sube un metro (k ≥ 3).
  const formas = (v, K) => {
    const k = v.k || 0, sube = k >= 3 ? 1 : 0, yb = 150 - 64 * sube;
    let s = X.cable([[46, 140], [30, 140], [30, 76], [50, 76]]) + X.cable([[90, 140], [104, 140], [104, 76], [70, 76]], '#2b2f33') + X.pila(68, 140, '1.5 V') + X.bombillo(60, 66, k >= 1 ? 1 : 0);
    s += X.vaso(176, 120, 56, 64, 0.6, 'agua', { burbujas: k >= 2 ? 6 : 0 }) + `<rect x="146" y="120" width="60" height="4" fill="#59626a"/><path d="M152 124 L148 166 M200 124 L204 166" stroke="#59626a" stroke-width="2.5"/>` + X.mechero(176, 166, k >= 2 ? 0.75 : 0);
    s += `<rect x="252" y="${n(yb - 4)}" width="64" height="4" fill="#8a5a30"/>` +
      `<path d="M266 ${n(yb - 4)} L262 ${n(yb - 40)} Q284 ${n(yb - 48)} 306 ${n(yb - 40)} L302 ${n(yb - 4)} Z" fill="#f4f1ea" stroke="#bdb6a6"/>` +
      `<text x="284" y="${n(yb - 18)}" fill="#c0392b" font-size="10" font-weight="700" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">ARROZ 1 kg</text>`;
    if (sube) s += X.flecha(326, 150, 326, 92) + X.rot(268, 122, '1 m más arriba');
    if (v.t) s += X.rot(170, 22, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Patinadora en U: u de −1 a 1 es dónde va; la altura es u². l: la otra rampa; q: con roce.
  const patina = (v, K) => {
    const P = u => [130 + 100 * u, 150 - 100 * u * u], pot = v.u * v.u, calor = 0.4375 * v.q, cin = Math.max(0, 1 - pot - calor), [x, y] = P(v.u);
    let h = K.f(v.h, K.l(20, 50, 244, 50, 'lm d') + K.t(130, 40, 'misma altura', 's tm')) + K.pl(Array.from({ length: 41 }, (_, i) => P((i - 20) / 20)), 'gr');
    h += K.f(v.l * (1 - v.q), K.l(30, 50, 130, 150, 'lg gr d') + K.c(30 + 100 * v.l, 41 + 100 * v.l, 7, 'fG') + K.t(130, 190, 'misma rapidez abajo', 's tg'));
    h += K.f(v.q, K.l(20, 93.75, 244, 93.75, 'lf d') + K.t(130, 84, 'con roce sube menos', 's tf'));
    h += K.c(x, y - 11, 8, 'fk') + K.l(x - 11, y - 2, x + 11, y - 2, 'la gr');
    h += [[265, pot, 'fa', 'pot', 'ta'], [290, cin, 'fg', 'cin', 'tg'], [318, calor, 'ff', 'calor', 'tf']].map(([cx, n, c, s, tc], i) => { const b = K.r(cx - 9, 150 - 100 * n, 18, 100 * n, c, 3) + K.t(cx, 168, s, `s ${tc}`); return i === 2 ? K.f(v.q, b) : b; }).join('');
    return h + K.l(252, 150, 332, 150, 'lm');
  };
  // Mezclar 1 kg a 70 °C con agua a 10 °C: como una palanca, se equilibra en la temperatura final.
  const palanca = (v, K) => {
    const X = t => 30 + 3.5 * t, xf = X(v.f), torque = (70 - v.f) + (1 + 2 * v.k) * (10 - v.f), m = Math.max(-0.16, Math.min(0.16, -torque * 0.0025)) * tope(v.a);
    const Y = x => 92 + (xf - x) * m, yc = Y(65), yh = Y(275);
    let h = K.l(44, Y(44), 296, Y(296), 'gr') + K.p([[xf, 93], [xf - 12, 114], [xf + 12, 114]], 'fg');
    h += [0, 1, 2].map(j => K.f(j ? v.k : v.a, K.r(48, yc - 19 * (j + 1) - 1, 34, 18, 'fa', 4) + K.t(65, yc - 19 * j - 6, '1 kg', 's'))).join('');
    h += K.f(v.a, K.r(258, yh - 20, 34, 18, 'ff', 4) + K.t(275, yh - 7, '1 kg', 's') + K.t(275, yh - 27, '70 °C', 's tf') + K.t(65, yc - 27 - 38 * tope(v.k * 3), '10 °C', 's ta'));
    h += K.l(30, 124, 310, 124, 'lm') + [10, 20, 30, 40, 50, 60, 70].map(t => K.l(X(t), 121, X(t), 127, 'lm') + K.t(X(t), 140, t, 's tm')).join('') + VV.chip(xf, 160, `${Math.round(v.f)} °C`, 'fg');
    return h + K.f(v.d, K.cota(65, 180, xf, 180, `${Math.round(v.f - 10)}°`, 'ta') + K.cota(xf, 180, 275, 180, `${Math.round(70 - v.f)}°`, 'tf'));
  };

  xpAmplia('icf-cn-energia-1', {
    conecta: 'icf-cn-movimiento-3',
    desde: [
      ['Desde cero: qué es la energía',
        xpMira('dibujo', 'Todos hablamos de **energía**, pero ¿qué es? Antes de las fórmulas, mira lo que hace en tres situaciones de la casa.', { dib: formas, v: { k: 0 }, alto: 200 }, [
          ['En la lección de gravedad viste que todo cae hacia la Tierra, cada vez más rápido.', {}],
          ['La energía es lo que permite causar un cambio: mover, calentar o iluminar.', { t: 'energía: lo que causa cambios' }],
          ['No se ve, pero se nota en lo que hace: la pila enciende el bombillo.', { k: 1 }],
          ['La llama le pasa energía al agua y la calienta.', { k: 2 }],
          ['Se mide en julios: subir un kilo de arroz un metro pide unos 10 julios.', { k: 3 }, '$1 \\text{ kg} \\cdot 10 \\cdot 1 \\text{ m} = 10 \\text{ J}$'],
          ['No se crea ni se destruye: pasa de una forma a otra.', { k: 3, t: 'se transforma' }],
        ], 'Energía: lo que permite causar cambios. Se mide en julios y solo cambia de forma.'),
        xpHaz('hoja', 'Subraya la frase correcta sobre la energía.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Se gasta y desaparece.'], ['Pasa de una forma a otra, como de la pila a la luz.'], ['Solo la tienen los seres vivos.']], pista: 'Cuando el bombillo agota la pila, ¿la energía se acabó o se fue a otra parte?' }, 'La de la pila se vuelve luz y calor: cambia de forma.')],
    ],
    despues: [
      ['Más difícil: dónde va más rápido',
        xpMira('dibujo', 'Un caso que mezcla las ideas: una patinadora en una rampa en forma de **U**, sin roce. ¿Dónde va más rápido?', { dib: patina, v: { u: -0.55, h: 0, l: 0, q: 0 }, alto: 198 }, [
          ['Arriba y quieta: toda su energía es potencial.', { u: -1 }],
          ['Abajo la potencial es mínima: toda pasó a cinética.', { u: 0 }],
          ['Sin roce, vuelve a la misma altura: no perdió nada.', { u: 1, h: 1 }],
          ['La rapidez abajo depende de cuánto bajó, no del camino.', { u: 0, h: 0, l: 1 }],
          ['Con roce, en cambio, cada subida es un poco más baja.', { u: -0.75, q: 1 }],
        ], 'Sin roce, la rapidez en un punto depende solo de cuánto ha bajado desde donde se soltó.'),
        xpHaz('hoja', 'Una niña se lanza quieta por un rodadero desde 3 m, sin roce. Subraya dónde lleva la **mayor** rapidez.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Arriba, al soltarse.'], ['Abajo, al final del rodadero.'], ['A la mitad de la bajada.']], pista: 'La cinética crece mientras baja. ¿Dónde ha bajado más?' }, 'Abajo toda la potencial se volvió cinética.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una pelota de 0.5 kg se suelta desde 4 m, sin roce: arriba tiene 20 J. ¿Qué tabla de energía (J) **arriba, a la mitad y abajo** es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Potencial 20, 10, 0 · cinética 0, 10, 20'], ['Potencial 20, 10, 0 · cinética 0, 5, 10'], ['Potencial 20, 10, 0 · cinética 20, 10, 0'], ['Potencial 0, 10, 20 · cinética 20, 10, 0']] }, [
        ['La regla: sin roce, potencial más cinética da siempre 20.', {}, '$0.5 \\cdot 10 \\cdot 4 = 20$'],
        ['Aquí la suma baja a 15 y a 10: se perdió energía.', { luz: [1], nota: { 1: 'no se conserva' } }],
        ['Aquí las dos bajan juntas: arriba sumaría 40.', { luz: [2], nota: { 2: 'suma 40' } }],
        ['Aquí la potencial crece al bajar: está al revés.', { luz: [3], nota: { 3: 'al revés' } }],
        ['Lo que pierde la potencial lo gana la cinética: suma 20.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Suma cada fila: sin roce, potencial más cinética debe dar lo mismo en todos los puntos.'),
      xpHaz('hoja', 'Un carro duplica su velocidad. Alguien dice que su energía cinética también se duplica. ¿Tiene razón?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque energía y velocidad crecen igual.'], ['No: se multiplica por cuatro, porque va con el cuadrado de la velocidad.'], ['No, se queda igual porque la masa no cambia.'], ['Sí, porque doble masa da doble energía.']], pista: 'Recuerda cómo pesa la velocidad en la cinética. Una opción habla de la masa, que aquí no cambió.' }, 'Doble velocidad: $2^2 = 4$ veces la energía.')],
    cierre: 'La energía causa cambios y se transforma; sin roce, potencial más cinética da siempre lo mismo.',
  });

  // Un tinto caliente y un vaso de agua con hielo, con sus termómetros y partículas (h: se ven).
  const pts = (x, y, rapido) => Array.from({ length: 7 }, (_, i) => {
    const a = x - 18 + (i * 13) % 36, b = y + (i * 11) % 26, L = rapido ? 7 : 2;
    return `<circle cx="${n(a)}" cy="${n(b)}" r="2.2" fill="#ffffff"/><path d="M${n(a - L)} ${n(b + (i % 2 ? 2 : -2))} L${n(a - 2)} ${n(b)}" stroke="#ffffff" stroke-width="1" opacity=".7"/>`;
  }).join('');
  const temperatura = (v, K) => {
    let s = X.vaso(96, 166, 70, 84, 0.7, 'cafe') + X.termometro(118, 160, 104, 0.82, v.m ? '80 °C' : '') + X.vaso(236, 166, 70, 84, 0.7, 'agua', { hielo: 2 }) + X.termometro(258, 160, 104, 0.12, v.m ? '5 °C' : '');
    if (v.h) s += pts(92, 116, 1) + pts(232, 124, 0);
    if (v.c) s += [80, 96, 112].map((x, i) => `<path d="M${x} 74 q-6 -10 0 -20 q6 -10 0 -20" stroke="#ffffff" stroke-width="2" fill="none" opacity="${0.8 - i * 0.15}"/>`).join('') + X.rot(96, 20, 'calor hacia el aire');
    s += X.rot(96, 188, 'tinto') + X.rot(236, 188, 'agua con hielo');
    if (v.t) s += X.rot(236, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'mesa');
  };

  xpAmplia('icf-cn-energia-2', {
    conecta: 'icf-cn-materia-1',
    desde: [
      ['Desde cero: qué mide un termómetro',
        xpMira('dibujo', 'En la casa decimos «hace calor» para todo. En ciencias, **temperatura** y **calor** son cosas distintas. Empecemos por las partículas.', { dib: temperatura, v: {}, alto: 200 }, [
          ['En la lección de estados viste que las partículas se mueven más cuando se calientan.', { h: 1 }],
          ['La temperatura mide qué tan agitadas están, en promedio.', { h: 1, t: 'más agitadas, más temperatura' }],
          ['Se mide con termómetro, en grados Celsius.', { h: 1, m: 1 }],
          ['A nivel del mar, el agua se congela a 0 °C y hierve a 100 °C.', { m: 1 }],
          ['El calor es la energía que pasa de lo caliente a lo frío.', { m: 1, c: 1 }],
          ['Por eso el tinto se enfría en la mesa: le da calor al aire.', { m: 1, c: 1 }],
        ], 'Temperatura: qué tan agitadas están las partículas. Calor: energía que pasa de lo caliente a lo frío.'),
        xpHaz('hoja', 'Subraya la frase correcta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo frío tiene «frío» adentro que se pasa a lo demás.'], ['El calor pasa del objeto caliente al frío.'], ['Calor y temperatura son lo mismo.']], pista: 'El frío no viaja. ¿Qué es lo que pasa de un objeto al otro?' }, 'Solo viaja el calor, y siempre de lo caliente a lo frío.')],
    ],
    despues: [
      ['Más difícil: mezclar cantidades distintas',
        xpMira('dibujo', 'Con masas iguales, el equilibrio queda en el punto medio. ¿Y si una cantidad es **mayor**? Se mezcla 1 kg de agua a 70 °C con 3 kg a 10 °C, sin perder calor.', { dib: palanca, v: { a: 0, k: 0, f: 40, d: 0 }, alto: 206 }, [
          ['Si fueran iguales, quedaría en el punto medio: 40 °C.', { a: 1 }],
          ['Pero hay el triple de agua fría: tira más hacia 10.', { k: 1 }],
          ['Cada kilo cuenta en el promedio.', { f: 25 }, '$(1 \\cdot 70 + 3 \\cdot 10) \\div 4 = 25$'],
          ['Queda en 25 °C, más cerca de la temperatura de la mayor cantidad.', { f: 25 }],
          ['El kilo caliente bajó 45 grados; cada kilo frío subió 15.', { d: 1 }, '$1 \\cdot 45 = 3 \\cdot 15$'],
        ], 'Al mezclar la misma sustancia, el equilibrio queda más cerca de la temperatura de la mayor masa.'),
        xpHaz('hoja', 'Se mezclan 2 kg de agua a 76 °C con 1 kg a 16 °C, sin perder calor. Subraya la temperatura final.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['46 °C, el punto medio.'], ['56 °C, más cerca de la de los 2 kg.'], ['92 °C, la suma.']], pista: 'Hay más agua caliente que fría. ¿Hacia cuál temperatura se corre el resultado?' }, '$(2 \\cdot 76 + 1 \\cdot 16) \\div 3 = 56$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lata de gaseosa sale de la nevera y se sostiene en la mano. Alguien dice que la lata le **pasa frío** a la mano. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque el frío viaja de la lata a la mano.'], ['No: el calor pasa de la mano a la lata, y la mano lo siente como frío.'], ['No, porque entre ellas no pasa nada.'], ['Sí, porque la lata tiene más temperatura.']] }, [
        ['Decide el sentido: siempre de lo caliente a lo frío.', {}],
        ['Esta pone a viajar el frío: lo que viaja es calor.', { luz: [0], nota: { 0: 'sentido falso' } }],
        ['Buen «No», mala razón: sí pasa energía, por eso la mano se enfría.', { luz: [2], nota: { 2: 'razón falsa' } }],
        ['Esta invierte las temperaturas: la lata está más fría.', { luz: [3], nota: { 3: 'al revés' } }],
        ['La mano pierde calor y por eso la sentimos fría.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'El calor siempre va de lo caliente a lo frío; sentir frío es perder calor.'),
      xpHaz('hoja', 'Un tinto a 80 °C se deja en un cuarto a 20 °C. ¿Qué serie de temperaturas (cada 10 minutos) es la más probable?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['80, 62, 48, 38, 31'], ['80, 60, 40, 20, 0'], ['80, 80, 80, 80, 80'], ['80, 85, 90, 95, 100']], pista: 'El tinto se enfría hacia la temperatura del cuarto. ¿Puede bajar de 20 sin algo más frío al lado?' }, 'Baja cada vez más despacio y se acerca a 20 °C sin pasarse.')],
    cierre: 'Temperatura es agitación; el calor va de lo caliente a lo frío hasta igualarse, y la mayor masa pesa más en el equilibrio.',
  });
}
;
//#archivo js/explora-icf-cn-7.js
// Preicfes · Ciencias Naturales, mundo 7 «Átomo y Enlaces» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Átomo: p protones, n neutrones, e electrones repartidos en capas 2 y 8.
  const atomo = (v, K) => { const e = Math.round(v.e), cap = [Math.min(2, e), Math.max(0, e - 2)], nuc = Math.round(v.p) + Math.round(v.n); return K.c(170, 92, 78, 'fn') + K.c(170, 92, 48, 'fn') + Array.from({ length: nuc }, (_, i) => K.c(170 + 5 * Math.sqrt(i) * Math.cos(i * 2.4), 92 + 5 * Math.sqrt(i) * Math.sin(i * 2.4), 5, i < Math.round(v.p) ? 'fF' : 'fk')).join('') + cap.map((m, k) => Array.from({ length: m }, (_, i) => { const [x, y] = K.at(170, 92, [48, 78][k], 90 + 360 * i / m); return K.c(x, y, 5, 'fA'); }).join('')).join('') + K.t(170, 194, v.t || '', 'ta'); };
  // Dos átomos: electrón que pasa (t de 0 a 1), o se comparte (s).
  const par = (v, K) => K.c(110, 90, 44, 'fn') + K.c(230, 90, 44, 'fn') + K.t(110, 95, v.a, 'b') + K.t(230, 95, v.b, 'b') + (v.mar > 0.5 ? Array.from({ length: 10 }, (_, i) => K.c(60 + i * 24, i % 2 ? 60 : 120, 4, 'fA')).join('') : v.s > 0.01 ? K.c(170 + v.k, 82, 5, 'fA') + K.c(170 + v.k, 98, 5, 'fG') : K.c(154 + v.x * 32, 90, 6, 'fA')) + K.t(170, 168, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  // Un pedazo de la tabla con los átomos a escala (radios en picómetros).
  const tablaPer = (v, K) => {
    const X = [80, 150, 220, 290], Y = [56, 104, 158], S = [['Be', 'C', 'O', 'F'], ['Mg', 'Si', 'S', 'Cl'], ['Ca', 'Ge', 'Se', 'Br']], R = [[112, 77, 66, 64], [160, 118, 104, 99], [197, 122, 117, 114]];
    let h = K.t(6, 17, 'periodo', 's tm', 'start') + [2, 14, 16, 17].map((g, j) => K.t(X[j], 17, `grupo ${g}`, 's tm')).join('') + [2, 3, 4].map((p, i) => K.t(18, Y[i] + 4, p, 's tm')).join('');
    h += K.f(v.g * (1 - v.e), K.r(36, 28, 68, 154, 'fg', 12)) + K.f(v.p * (1 - v.c), K.r(8, 82, 318, 44, 'fn d', 10));
    S.forEach((f, i) => f.forEach((s, j) => {
      const r = 10 + (R[i][0] * 0.11 - 10) * v.c + (R[i][j] - R[i][0]) * 0.11 * v.r;
      h += K.c(X[j], Y[i], r, 'fa') + K.t(X[j] - 25, Y[i] + 4, s, 's', 'end');
    }));
    h += K.f(v.g * (1 - v.c), Y.map((y, i) => `<g class="xv-orbita" style="transform-origin:80px ${y}px;--t:${4 + i}s">${K.c(80, y - 15, 3.5, 'fG') + K.c(80, y + 15, 3.5, 'fG')}</g>`).join(''));
    h += K.f(v.c, VV.flecha(106, 40, 106, 176, 'lg gr', { fluye: true })) + K.f(v.r, VV.flecha(78, 189, 296, 189, 'lf gr', { fluye: true }));
    h += K.f(v.g * (1 - v.p), K.t(170, 216, 'grupo 2: 2 electrones externos', 's tg')) + K.f(v.p * (1 - v.c), K.t(170, 216, 'una fila: un periodo', 's')) +
      K.f(v.c * (1 - v.r), K.t(170, 216, 'al bajar: más grande', 's tg')) + K.f(v.r * (1 - v.e), K.t(170, 216, 'al avanzar: más pequeño', 's tf'));
    return h + K.f(v.e, VV.chip(78, 214, 'pierden e⁻', 'fg') + VV.chip(272, 214, 'ganan e⁻', 'ff'));
  };

  xpLec('icf-cn-atomo-1', [
    ['Tres partículas',
      xpMira('dibujo', 'Empecemos por la idea: el **núcleo** tiene protones y neutrones; alrededor, electrones.', { dib: atomo, v: { p: 6, n: 6, e: 6, t: '' }, alto: 202 }, [
        ['Seis protones en el centro: es carbono.', { t: '6 protones' }],
        ['Con los neutrones, la masa es doce.', { t: 'masa 12' }, '$6 + 6 = 12$'],
        ['Seis electrones: está neutro.', { t: 'neutro' }],
        ['Con siete protones ya sería nitrógeno.', { p: 7, e: 7, t: '7 protones' }],
        ['Los protones mandan: deciden el elemento.', {}],
      ], 'Protones: qué elemento es. Masa: protones más neutrones.'),
      xpHaz('fichas', 'Un átomo neutro tiene 9 protones y masa 19. Pon sus neutrones y sus electrones.', { slots: fila('neutrones', 'electrones'), fichas: ['10', '9', '19', '28', '8'], meta: ['10', '9'], alto: 96, pista: 'Resta los protones a la masa; neutro tiene iguales cargas.' }, '$19 - 9 = 10$; neutro: 9.')],
    ['Isótopos e iones',
      xpMira('dibujo', 'Segunda idea: cambian **neutrones**, isótopo; cambian **electrones**, ion.', { dib: atomo, v: { p: 3, n: 4, e: 3, t: 'litio' }, alto: 202 }, [
        ['Litio: tres protones, cuatro neutrones, tres electrones.', {}],
        ['Con un neutrón menos, es un isótopo.', { n: 3, t: 'litio 6' }],
        ['Sigue siendo litio: tiene tres protones.', {}],
        ['Si pierde un electrón, es un ion.', { n: 4, e: 2, t: 'carga +1' }, '$3 - 2 = +1$'],
        ['El núcleo no cambió.', {}],
      ], 'Isótopo: otros neutrones. Ion: otros electrones.'),
      xpHaz('hoja', 'Pon al margen qué es, comparado con oxígeno neutro (8 p, 8 n, 8 e).', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ion', 'otro elemento', 'isótopo'], meta: [2, 0, 1], paras: [['8 p, 10 n, 8 e'], ['8 p, 8 n, 10 e'], ['9 p, 10 n, 9 e']], pista: 'Alguna no va ahí: mira qué número cambió.' }, 'Neutrones, electrones o protones.')],
    ['La tabla',
      xpMira('dibujo', 'Tercera idea: la **tabla** ordena por protones y agrupa a los parecidos.', { dib: tablaPer, v: { g: 0, p: 0, c: 0, r: 0, e: 0 }, alto: 232 }, [
        ['Los de una columna tienen iguales electrones externos.', { g: 1 }],
        ['Cada fila es un periodo.', { p: 1 }],
        ['Al bajar, el átomo crece.', { c: 1 }],
        ['Al avanzar, en general se encoge.', { r: 1 }],
        ['Unos pierden electrones y otros los ganan.', { e: 1 }],
      ], 'Grupo: se parecen. Bajar: crece. Avanzar: se encoge.'),
      xpHaz('hoja', 'Litio, sodio y potasio están en la misma columna, de arriba abajo. Subraya el más **grande**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Litio'], ['Sodio'], ['Potasio']], pista: 'Al bajar hay más capas.' }, 'El de más abajo tiene más capas.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'El ion de azufre tiene 16 protones y 18 electrones; su masa es 32. Pon la carga y los neutrones.', { slots: fila('carga', 'neutrones'), fichas: ['−2', '16', '+2', '14', '18'], meta: ['−2', '16'], alto: 96, pista: 'Compara protones con electrones; resta protones a la masa.' }, '$16 - 18 = -2$ y $32 - 16 = 16$.')],
  ], 'Protones identifican; neutrones y electrones varían; la tabla ordena.');

  xpLec('icf-cn-atomo-2', [
    ['Entregar',
      xpMira('dibujo', 'Empecemos por la idea: en el enlace **iónico** un metal entrega electrones.', { dib: par, v: { a: 'Na', b: 'Cl', x: 0, s: 0, k: 0, mar: 0, t: '' }, alto: 178 }, [
        ['El sodio tiene un electrón suelto.', {}],
        ['Se lo entrega al cloro.', { x: 1, t: 'pasa un electrón' }],
        ['Quedan con cargas opuestas y se atraen.', { a: 'Na⁺', b: 'Cl⁻', t: '+1 y −1' }],
        ['Forman una red dura que se funde muy caliente.', {}],
        ['Disuelta, sus iones se mueven y conduce.', { t: 'disuelta conduce' }],
      ], 'Iónico: metal con no metal, red dura, conduce disuelto.'),
      xpHaz('hoja', 'Subraya la sustancia con enlace **iónico**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Oxígeno del aire (O₂)'], ['Bromuro de potasio (KBr)'], ['Cobre (Cu)']], pista: 'Busca un metal con un no metal.' }, 'El potasio es metal y el bromo, no metal.')],
    ['Compartir',
      xpMira('dibujo', 'Segunda idea: en el **covalente** dos no metales comparten.', { dib: par, v: { a: 'O', b: 'O', x: 0, s: 1, k: 0, mar: 0, t: '' }, alto: 178 }, [
        ['Los dos jalan igual: están en el medio.', { t: 'apolar' }],
        ['Si uno jala más, quedan más cerca de él.', { a: 'H', k: 22, t: 'polar' }],
        ['Un lado queda un poco negativo.', {}],
        ['Así es el agua: por eso disuelve la sal.', {}],
        ['Muchas covalentes se funden fácil y no conducen.', { t: 'no conduce' }],
      ], 'Covalente: comparten. Igual, apolar; desigual, polar.'),
      xpHaz('hoja', 'Pon al margen el enlace.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['polar', 'apolar'], meta: [1, 0], paras: [['Dos átomos iguales comparten'], ['Uno atrae más los electrones']], pista: 'Alguna no va ahí: ¿jalan igual?' }, 'Igual, apolar; desigual, polar.')],
    ['Un mar',
      xpMira('dibujo', 'Tercera idea: en el **metálico** los electrones se mueven por toda la pieza.', { dib: par, v: { a: 'Cu', b: 'Cu', x: 0, s: 0, k: 0, mar: 1, t: '' }, alto: 178 }, [
        ['Los electrones externos quedan sueltos.', { t: 'mar de electrones' }],
        ['Por eso conduce electricidad y calor.', {}],
        ['Y conduce aunque esté sólido.', { t: 'conduce sólido' }],
        ['Y se dobla: las capas se deslizan.', {}],
        ['La sal, en cambio, se parte.', {}],
      ], 'Metálico: conduce sólido y se dobla.'),
      xpHaz('hoja', 'Subraya la prueba que distingue un **metal** de una sal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Si conduce estando sólido'], ['Si es blanco o gris'], ['Si cabe en un frasco']], pista: 'La sal sólida no conduce.' }, 'Solo el metal conduce sólido.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'El calcio pierde 2 electrones y el flúor gana 1. Pon la carga del calcio y cuántos flúor hacen falta.', { slots: fila('calcio', 'flúor'), fichas: ['+2', '2', '−2', '1', '+1'], meta: ['+2', '2'], alto: 96, pista: 'Las cargas deben sumar cero.' }, '$+2 - 1 - 1 = 0$: dos flúor.')],
  ], 'Entregar, compartir o soltar: se nota en las propiedades.');
}
;
//#archivo js/explora-icf-cn-7-pasos.js
// Preicfes · Ciencias Naturales, mundo 7 «Átomo y Enlaces», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));

  // Un lápiz en la mesa, la lupa y un círculo que se acerca: z = 1 grafito, 2 átomos, 3 un átomo por dentro.
  const zoom = (v, K) => {
    const z = v.z || 0, cx = 255, cy = 88, R = 60;
    let s = `<path d="M40 146 H170 V158 H40Z" fill="#e7b56a" stroke="#9c6b2c"/><path d="M40 146 L18 152 L40 158Z" fill="#e9cfa1" stroke="#9c6b2c"/><path d="M24 150.4 L18 152 L24 153.6Z" fill="#3a3a3a"/>` +
      `<path d="M170 146 H182 V158 H170Z" fill="#d66a8a"/><path d="M40 149 H170" stroke="#fff" stroke-opacity=".35"/>`;
    if (z >= 1) {
      s += X.lupa(58, 120, 20) + `<path d="M74 110 L${cx - R + 4} ${cy}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4"/>` +
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f4f6f8" stroke="#3b4247" stroke-width="3"/>`;
      if (z < 2) for (let i = 0; i < 16; i++) s += `<rect x="${cx - 40 + (i * 37) % 80}" y="${cy - 34 + (i * 23) % 68}" width="${8 + (i % 3) * 4}" height="5" rx="2" fill="#4a4f55" opacity=".7"/>`;
      else if (z < 3) for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) { if (Math.hypot(c * 20 + (r % 2 ? 10 : 0), r * 18) > 46) continue; s += `<circle cx="${cx + c * 20 + (r % 2 ? 10 : 0)}" cy="${cy + r * 18}" r="9" fill="url(#xlb-metal)" stroke="#4d565c" stroke-width=".8"/>`; }
      else {
        s += `<ellipse cx="${cx}" cy="${cy}" rx="24" ry="24" fill="none" stroke="#8a969c" stroke-dasharray="3 3"/><ellipse cx="${cx}" cy="${cy}" rx="46" ry="46" fill="none" stroke="#8a969c" stroke-dasharray="3 3"/>`;
        for (let i = 0; i < 12; i++) s += `<circle cx="${(cx + 5 * Math.sqrt(i) * Math.cos(i * 2.4)).toFixed(1)}" cy="${(cy + 5 * Math.sqrt(i) * Math.sin(i * 2.4)).toFixed(1)}" r="4.4" fill="${i % 2 ? '#9aa3a8' : '#e0524f'}" stroke="#333" stroke-width=".5"/>`;
        [[24, 90], [24, 270], [46, 30], [46, 120], [46, 210], [46, 300]].forEach(([r, g]) => { s += `<circle cx="${(cx + r * Math.cos(g * Math.PI / 180)).toFixed(1)}" cy="${(cy - r * Math.sin(g * Math.PI / 180)).toFixed(1)}" r="4" fill="#3a6fd6" stroke="#fff" stroke-width=".8"/>`; });
      }
    }
    return X.foto(s + (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'mesa', 168);
  };
  // Casilla de la tabla periódica (potasio) con el dato que se mira (h: 1 número atómico, 2 masa, 3 ion).
  const casilla = (v, K) => {
    const h = Math.round(v.h || 0);
    return K.r(110, 18, 120, 128, 'fc', 8) + (h === 1 ? K.r(116, 26, 40, 26, 'fg', 5) : '') + (h === 2 ? K.r(182, 26, 44, 26, 'fg', 5) : '') + (h === 3 ? K.r(140, 70, 60, 40, 'fg', 6) : '') +
      K.t(122, 45, '19', 'b', 'start') + K.t(220, 45, '39.1', 's', 'end') + K.t(170, 102, h === 3 ? 'K⁺' : 'K', 'b') + K.t(170, 132, 'potasio', 's tm') +
      K.t(170, 172, v.t || '', 'ta');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  // Tres sustancias y sus pruebas: a qué temperatura funden (a escala) y cuándo prenden el bombillo.
  const propiedades = (v, K) => {
    const foco = (x, on) => (on > 0.5 ? `<g class="xv-late">${K.c(x, 142, 15, 'fn d')}</g>` : '') + K.c(x, 142, 10, on > 0.5 ? 'fG' : 'fc') + K.l(x - 5, 156, x + 5, 156, 'gr');
    let h = '';
    [['P', 60, 1000, '1 000 °C', v.a], ['Q', 170, 1080, '1 080 °C', v.a], ['R', 280, 5, '5 °C', v.r]].forEach(([s, x, T, rot, f]) => {
      const alto = Math.max(3, 70 * T / 1100) * f;
      h += K.t(x, 18, s, 'b') + K.r(x - 8, 28, 16, 72, 'fc', 8) + K.r(x - 8, 100 - alto, 16, alto, 'ff', Math.min(8, alto / 2)) + K.f(f, K.t(x, 117, rot, 's tf'));
    });
    const prueba = (x, on, s) => foco(x, on) + K.t(x, 173, s, 's tm');
    h += K.f(v.p, prueba(36, 0, 'sólida') + prueba(86, v.p, 'disuelta') + VV.particulas(22, 180, 76, 26, 6, { tono: 'fa', r: 5, a: 9 }) + VV.particulas(22, 180, 76, 26, 6, { tono: 'ff', r: 4, a: 9, semilla: 9 }) + VV.chip(60, 221, 'iónica', 'fa'));
    h += K.f(v.q, prueba(170, v.q, 'sólida') + VV.particulas(132, 180, 76, 26, 14, { tono: 'fA', r: 3, t: 0.8, a: 12 }) + VV.chip(170, 221, 'metálica', 'fg'));
    h += K.f(v.r, prueba(256, 0, 'sólida') + prueba(306, 0, 'disuelta') + [250, 280, 310].map((x, i) => `<g class="xv-flota" style="--xd:${-i}s">${K.c(x - 5, 193, 6, 'fv') + K.c(x + 5, 193, 6, 'fv')}</g>`).join('') + VV.chip(280, 221, 'covalente', 'ff'));
    return h + K.f(v.u, K.r(24, 104, 184, 19, 'fn d', 6) + K.t(170, 247, 'la temperatura sola no decide', 's tf'));
  };

  xpAmplia('icf-cn-atomo-1', {
    conecta: 'icf-cn-particulas-1',
    desde: [
      ['Desde cero: de qué está hecha la materia',
        xpMira('dibujo', 'Antes de contar partículas: todo lo que tocas está hecho de **átomos**, piezas tan pequeñas que no se ven ni con lupa.', { dib: zoom, v: { z: 0, r: '' }, alto: 200 }, [
          ['En la lección de átomo y molécula viste que todo está hecho de átomos.', { z: 0 }],
          ['Mira la punta de un lápiz: es grafito, una forma del carbono.', { z: 1, r: 'grafito' }],
          ['Si pudieras acercarte millones de veces, verías bolitas: los átomos.', { z: 2, r: 'átomos' }],
          ['Cada átomo tiene un centro, el núcleo, y electrones alrededor.', { z: 3, r: 'núcleo y electrones' }],
          ['El protón es positivo, el electrón negativo y el neutrón no tiene carga.', { z: 3, r: 'protón +, electrón −' }],
          ['Un elemento es una clase de átomo: carbono, oxígeno, hierro…', { z: 3, r: 'elemento: una clase de átomo' }],
        ], 'La materia está hecha de átomos: un núcleo con protones y neutrones, y electrones alrededor.'),
        xpHaz('hoja', 'Subraya la frase **correcta** sobre las cargas del átomo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El protón es negativo.'], ['El electrón es negativo.'], ['El neutrón es positivo.']], pista: 'El núcleo es positivo. ¿Qué carga tiene la partícula que se mueve fuera de él?' }, 'Protón positivo, electrón negativo, neutrón sin carga.')],
    ],
    despues: [
      ['Más difícil: leer una casilla de la tabla',
        xpMira('dibujo', 'Un paso más: te dan una **casilla** de la tabla y piden contar partículas. Cada número dice algo distinto.', { dib: casilla, v: { h: 0, t: '' }, alto: 184 }, [
          ['Cada casilla trae el símbolo, el número atómico y la masa atómica.', { h: 0, t: '' }],
          ['El número atómico, 19, son los protones: es potasio.', { h: 1, t: '19 protones' }],
          ['La masa, casi 39, suma protones y neutrones.', { h: 2, t: '39 − 19 = 20 neutrones' }, '$39 - 19 = 20$'],
          ['Neutro tiene 19 electrones; el ion K⁺ perdió uno.', { h: 3, t: 'K⁺: 18 electrones' }, '$19 - 1 = 18$'],
          ['La masa trae decimales porque promedia isótopos: se redondea.', { h: 2, t: 'masa promedio: 39.1' }],
        ], 'Número atómico: protones. Masa menos protones: neutrones. La carga dice cuántos electrones sobran o faltan.'),
        xpHaz('fichas', 'Una casilla dice: calcio, número atómico 20, masa 40. Pon los neutrones y los electrones del ion Ca²⁺.', { slots: fila('neutrones', 'electrones'), fichas: ['20', '18', '22', '40', '60'], meta: ['20', '18'], alto: 96, pista: 'Resta los protones a la masa; el ion +2 perdió dos electrones.' }, '$40 - 20 = 20$ neutrones y $20 - 2 = 18$ electrones.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Tres átomos: W (10 p, 10 n), X (10 p, 12 n) y Y (11 p, 11 n). Te preguntan cuáles son del **mismo elemento**.', { letras: ['A', 'B', 'C', 'D'], paras: [['W y Y, porque cada uno tiene tantos neutrones como protones.'], ['X y Y, porque los dos tienen masa 22.'], ['W y X, porque tienen el mismo número de protones.'], ['Los tres, porque todos son átomos neutros.']] }, [
        ['Decide tú primero: el elemento lo dicen los protones.', {}],
        ['La A usa un dato cierto, pero no es el que decide.', { luz: [0], nota: { 0: 'criterio falso' } }],
        ['La B compara masas: misma masa no es mismo elemento.', { luz: [1], nota: { 1: 'masa' } }],
        ['La D generaliza: ser neutro no dice qué elemento es.', { luz: [3], nota: { 3: 'generaliza' } }],
        ['La C cuenta protones: 10 y 10. Son isótopos.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Busca el dato que decide, los protones, y desconfía de razones ciertas que no responden.'),
      xpHaz('hoja', 'Un ion de bario tiene 56 protones y 54 electrones. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Es otro elemento, porque perdió electrones.'], ['Tiene carga −2, porque le faltan electrones.'], ['Tiene carga +2 y sigue siendo bario.'], ['Tiene carga +2, porque ganó dos protones.']], pista: 'Compara protones con electrones y pregúntate qué partícula cambió de verdad.' }, 'Faltan dos electrones: carga +2. El núcleo no cambió: sigue siendo bario.')],
    cierre: 'Los protones dicen el elemento; neutrones y electrones pueden variar; la tabla lo ordena todo.',
  });

  // Tres cosas de la cocina: sal en un plato, un vaso de agua y un alambre de cobre; k muestra sus rótulos.
  const cocina = (v, K) => {
    const k = v.k || 0;
    let s = `<ellipse cx="70" cy="160" rx="44" ry="9" fill="#f4f4f4" stroke="#b9b9b9"/>`;
    for (let i = 0; i < 18; i++) { const x = 46 + (i * 29) % 48, y = 152 - Math.floor(i / 6) * 6 - (i % 3); s += `<rect x="${x}" y="${y}" width="5" height="5" fill="#ffffff" stroke="#9aa3a8" stroke-width=".6" transform="rotate(${(i * 17) % 40 - 20} ${x + 2.5} ${y + 2.5})"/>`; }
    s += X.vaso(170, 166, 56, 76, 0.7, 'agua');
    const bob = [[230, 160]]; for (let i = 0; i < 14; i++) bob.push([250 + i * 4, 150 + (i % 2 ? -18 : 6)]);
    s += X.cable(bob, '#c87533') + X.cable([[306, 156], [320, 140]], '#c87533');
    if (k >= 1) s += X.rot(68, 132, 'sal: regala');
    if (k >= 2) s += X.rot(170, 78, 'agua: comparte');
    if (k >= 3) s += X.rot(270, 116, 'cobre: fondo común');
    return X.foto(s, 200, 'mesa', 168);
  };

  xpAmplia('icf-cn-atomo-2', {
    conecta: 'icf-cn-atomo-1',
    desde: [
      ['Desde cero: por qué se pegan los átomos',
        xpMira('dibujo', 'Antes de los nombres: un **enlace** es la forma en que dos o más átomos quedan pegados. Todo depende de qué hacen con sus electrones.', { dib: cocina, v: { k: 0 }, alto: 200 }, [
          ['En la lección del átomo viste que los metales pierden electrones y los no metales los ganan.', { k: 0 }],
          ['Los átomos se unen formando enlaces, como piezas que se enganchan.', { k: 0 }],
          ['En la sal, un átomo le regala un electrón al otro.', { k: 1 }],
          ['En el agua, los átomos comparten electrones, como dos bajo una misma sombrilla.', { k: 2 }],
          ['En el cobre, todos ponen electrones en un fondo común, como cuando se hace una vaca.', { k: 3 }],
          ['Regalar, compartir o juntar: así se unen casi todas las sustancias.', { k: 3 }],
        ], 'Enlace: cómo se pegan los átomos. Regalan (iónico), comparten (covalente) o juntan (metálico).'),
        xpHaz('hoja', 'Pon al margen qué hacen los átomos con sus electrones en cada sustancia.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['regalan', 'comparten', 'fondo común'], meta: [2, 0, 1], paras: [['Un alambre de cobre'], ['La sal de cocina'], ['El agua']], pista: 'Alguna no va ahí: ¿es un metal, un metal con un no metal, o dos no metales?' }, 'Metal: fondo común. Sal: regalan. Agua: comparten.')],
    ],
    despues: [
      ['Más difícil: el enlace por sus propiedades',
        xpMira('dibujo', 'Casi nunca te nombran el enlace: te dan una **tabla de propiedades** y tú lo deduces. Hay que usar dos pistas, no una.', { dib: propiedades, v: { a: 0, q: 0, p: 0, r: 0, u: 0 }, alto: 254 }, [
          ['P y Q funden muy calientes: con eso solo no basta.', { a: 1 }],
          ['Q conduce sólida: sus electrones se mueven. Es metálica.', { q: 1 }],
          ['P solo conduce disuelta: sus iones se sueltan. Es iónica.', { p: 1 }],
          ['R funde fácil y no conduce: es covalente.', { r: 1 }],
          ['Una sola pista engaña: un metal también funde muy caliente.', { u: 1 }],
        ], 'Conduce sólido: metálico. Solo disuelto: iónico. Funde fácil y no conduce: covalente.'),
        xpHaz('hoja', 'Una sustancia dura funde a 900 °C y sólida no conduce. Subraya la prueba que **falta** para saber si es iónica.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Ver si conduce disuelta en agua.'], ['Pesarla en una balanza.'], ['Mirar su color.']], pista: 'Piensa en qué propiedad separa lo iónico de lo covalente.' }, 'Si disuelta conduce, tiene iones: es iónica.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Con un bombillo se prueban tres líquidos: agua con bicarbonato prende; agua con alcohol y aceite no. ¿Qué conclusión tiene **evidencia**?', { letras: ['A', 'B', 'C', 'D'], paras: [['El bicarbonato es un metal, porque prendió el bombillo.'], ['El bicarbonato disuelto suelta iones que se mueven; el alcohol no.'], ['El agua sola hace prender el bombillo.'], ['El alcohol es iónico, porque se mezcla con el agua.']] }, [
        ['Fíjate en qué se probó y qué no se probó.', {}],
        ['La A confunde: conducir disuelto no es ser metal.', { luz: [0], nota: { 0: 'confunde' } }],
        ['La C habla del agua sola, que nadie probó.', { luz: [2], nota: { 2: 'sin dato' } }],
        ['La D suena científica, pero mezclarse no es tener iones.', { luz: [3], nota: { 3: 'suena bien' } }],
        ['La B explica justo lo que se vio: hay iones sueltos.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'La conclusión buena sale de los datos del experimento, no de lo que suena científico.'),
      xpHaz('hoja', 'Dos sólidos grises: X conduce y se dobla; Y no conduce sólido y se parte al golpearlo. Subraya lo que se **concluye**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Los dos son metales, porque son grises.'], ['Y es metálico, porque es muy duro.'], ['X es iónico, porque conduce.'], ['X es metálico y Y puede ser iónico.']], pista: 'El color no dice el enlace. Mira quién conduce sólido y quién se parte.' }, 'Conducir sólido y doblarse: metálico. Partirse sin conducir: puede ser iónico.')],
    cierre: 'Regalar, compartir o juntar electrones: se descubre mirando si conduce, cuándo, y cómo se funde.',
  });
}
;
//#archivo js/explora-icf-cn-8.js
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
;
//#archivo js/explora-icf-cn-8-pasos.js
// Preicfes · Ciencias Naturales, mundo 8 «Herencia y Evolución», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Cromosoma en forma de X, con su letra (alelo) opcional.
  const crom = (x, y, c, et = '') => `<g transform="rotate(-14 ${x} ${y})"><rect x="${x - 4}" y="${y - 15}" width="8" height="30" rx="4" fill="${c}" stroke="#00000055"/></g>` +
    `<g transform="rotate(14 ${x} ${y})"><rect x="${x - 4}" y="${y - 15}" width="8" height="30" rx="4" fill="${c}" stroke="#00000055"/></g><circle cx="${x}" cy="${y}" r="3" fill="#ffffffaa"/>` +
    (et ? `<text x="${x}" y="${y + 30}" fill="#1d2328" font-size="11" font-weight="700" style="text-anchor:middle;font-family:Jost,sans-serif">${et}</text>` : '');
  // Papá, mamá e hija con sus pares de cromosomas; k: 1 pares, 3 la hija recibe uno de cada uno, 4 letras.
  const familia = (v, K) => {
    const k = v.k || 0, L = k >= 4;
    let s = X.persona(70, 166, 1, '#3f6fb5') + X.persona(140, 166, 1, '#b5517a') + X.persona(262, 166, 0.82, '#4f9a55');
    if (k >= 1) s += crom(60, 36, '#3d73c9', L ? 'A' : '') + crom(80, 36, '#8db8f2', L ? 'a' : '') + crom(130, 36, '#c9497a', L ? 'a' : '') + crom(150, 36, '#f2a3c0', L ? 'a' : '');
    if (k >= 2) s += X.flecha(60, 14, 246, 14) + X.flecha(160, 58, 268, 58);
    if (k >= 3) s += crom(252, 36, '#3d73c9', L ? 'A' : '') + crom(272, 36, '#c9497a', L ? 'a' : '');
    return X.foto(s + (v.r ? X.rot(170, 190, v.r, 'oscuro') : ''), 200, 'campo', 170);
  };
  // Cruce de prueba: un negro (NN si g = 0, Nn si g = 1) con un blanco nn; n casillas llenas.
  const prueba = (v, K) => {
    const P = v.g > 0.5 ? ['N', 'n'] : ['N', 'N'], u = 52, x = 118, y = 40;
    let h = '';
    for (let i = 0; i < 2; i++) {
      h += K.t(x + u * (i + 0.5), 32, P[i], 'b ta') + K.t(x - 14, y + u * (i + 0.5) + 5, 'n', 'b tg');
      for (let j = 0; j < 2; j++) { const k = i * 2 + j, g = P[j] + 'n'; h += K.r(x + u * j, y + u * i, u - 3, u - 3, v.n > k ? (g.includes('N') ? 'fa' : 'ff') : 'fn', 3) + K.f(v.n - k, K.t(x + u * (j + 0.5) - 2, y + u * (i + 0.5) + 4, g, 'b')); }
    }
    return h + K.t(170, 172, v.t || '', 'ta');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Los cromosomas del gato, uno por rayita: piel, copia por mitosis, gametos y cigoto.
  const ciclo38 = (v, K) => {
    const rayas = (cx, cy, n, cols, tono) => Array.from({ length: n }, (_, i) => { const x = cx + ((i % cols) - (cols - 1) / 2) * 6, y = cy + (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 9; return K.l(x, y - 3, x, y + 3, tono(i)); }).join('');
    const cel = (x, y, r, n, cols, tono, borde = 'fc') => K.c(x, y, r, borde) + rayas(x, y, n, cols, tono);
    let h = K.f(v.a, cel(50, 62, 34, 38, 8, () => 'la') + K.t(50, 18, 'piel', 's tm') + K.t(50, 117, '38', 'b ta'));
    h += K.f(v.m, cel(50 + 104 * v.m, 62, 34, 38, 8, () => 'la') + K.t(110, 18, 'mitosis', 's ta') + K.t(50 + 104 * v.m, 117, '38', 'b ta')) + K.f(tope(v.m * 3 - 2), VV.flecha(88, 62, 116, 62, 'la gr', { fluye: true }));
    const x1 = 46 + 42 * v.z, x2 = 294 - 42 * v.z;
    h += K.f(v.g, cel(x1, 172, 25, 19, 5, () => 'la') + cel(x2, 172, 25, 19, 5, () => 'lg') + K.t(x1, 216, '19', 'b ta') + K.t(x2, 216, '19', 'b tg') + K.t(x1, 140, 'gameto', 's tm') + K.t(x2, 140, 'gameto', 's tm'));
    h += K.f(v.z, cel(170, 172, 36, 38, 8, i => (i < 19 ? 'la' : 'lg'), 'fv') + K.t(170, 227, 'cigoto: 38', 'tf') + VV.flecha(x1 + 28, 172, 131, 172, 'la gr', { fluye: true }) + VV.flecha(x2 - 28, 172, 209, 172, 'lg gr', { fluye: true }));
    return h + K.f(v.l, VV.flecha(200, 144, 238, 88, 'lf gr', { fluye: true }) + VV.chip(266, 66, 'siempre 38', 'ff'));
  };

  xpAmplia('icf-cn-herencia-1', {
    conecta: 'icf-cn-celula-3',
    desde: [
      ['Desde cero: qué se hereda',
        xpMira('dibujo', 'Antes de las letras: **heredar** es recibir de tus papás las instrucciones que arman tu cuerpo. Mira dónde están y cómo llegan.', { dib: familia, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección del ADN viste que el ADN guarda las recetas para hacer proteínas.', { k: 0 }],
          ['Cada receta se llama gen: por ejemplo, la del color de los ojos.', { k: 1, r: 'gen: una receta' }],
          ['Los genes van en cromosomas, que vienen en pares.', { k: 1, r: 'cromosomas en pares' }],
          ['De cada par, la hija recibe uno del papá y uno de la mamá.', { k: 3, r: 'uno de cada uno' }],
          ['Las dos copias pueden ser versiones distintas: se llaman alelos.', { k: 4, r: 'alelos: A y a' }],
          ['Es como un recetario con dos copias de cada receta, una de cada familia.', { k: 4, r: 'dos copias' }],
        ], 'Gen: una receta. Alelo: una versión de esa receta. Recibes un alelo de cada progenitor.'),
        xpHaz('hoja', 'Subraya lo que es un **alelo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Una versión de un gen, como ojos café u ojos azules.'], ['Un cromosoma entero.'], ['Una célula del cuerpo.']], pista: 'El alelo es más pequeño que un cromosoma: es una de las formas de un mismo gen.' }, 'Un gen puede venir en versiones: esas son los alelos.')],
    ],
    despues: [
      ['Más difícil: el cruce de prueba',
        xpMira('dibujo', 'Un paso más: lo dominante **esconde** a lo recesivo. ¿Cómo saber qué letras tiene un animal que se ve dominante?', { dib: prueba, v: { g: 0, n: 0, t: '' }, alto: 184 }, [
          ['Un conejo negro puede ser NN o Nn: por fuera se ven iguales.', { t: '¿NN o Nn?' }],
          ['El truco: cruzarlo con uno blanco, nn, que solo puede dar n.', { t: 'cruce con nn' }],
          ['Si era NN, todas las crías salen Nn: negras.', { n: 4, t: 'NN: todas negras' }],
          ['Si era Nn, la mitad sale nn: blanca.', { g: 1, n: 4, t: 'Nn: la mitad blancas' }],
          ['Basta una cría blanca para saber que tenía una n escondida.', { g: 1, n: 4, t: 'una blanca lo delata' }],
        ], 'Para destapar el genotipo se cruza con un recesivo: si aparece lo recesivo, había una letra escondida.'),
        xpHaz('hoja', 'Una planta alta (T domina) se cruza con una enana (tt). Salen 50 altas y 48 enanas. Subraya el genotipo de la alta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['TT'], ['Tt'], ['tt']], pista: 'Las enanas recibieron una t de cada planta. ¿Pudo darla la alta?' }, 'Salen mitad y mitad: la alta era Tt.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se cruzan dos moscas de alas largas y nacen 300 de alas largas y 100 de alas cortas. ¿Qué se **concluye**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Alas cortas es dominante, porque volvió a aparecer.'], ['Los dos padres son Aa: sale una corta de cada cuatro.'], ['Un padre es AA y el otro es aa.'], ['Es puro azar: con otros 400 hijos podría salir cualquier cosa.']] }, [
        ['Antes de leer opciones, saca tu cuenta: 300 a 100 es 3 a 1.', {}, '$300 \\div 100 = 3$'],
        ['La A invierte: lo que reaparece es lo recesivo que estaba escondido.', { luz: [0], nota: { 0: 'invierte' } }],
        ['La C no da cortas: AA con aa da todas Aa.', { luz: [2], nota: { 2: 'no cuadra' } }],
        ['La D olvida que con 400 hijos la proporción ya se cumple.', { luz: [3], nota: { 3: 'azar' } }],
        ['La B explica el 3 a 1: Aa con Aa.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Saca tu cuenta antes de leer: 3 a 1 dice que los dos padres esconden un recesivo.'),
      xpHaz('hoja', 'En el ganado, sin cuernos (S) domina. Un toro sin cuernos y una vaca con cuernos tienen 6 terneros sin cuernos. Subraya lo que tiene más apoyo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El toro es SS con total seguridad.'], ['El toro es ss.'], ['El toro quizá es SS, pero con 6 terneros no es seguro.'], ['La vaca es SS.']], pista: 'Con pocos terneros, una cría con cuernos pudo no salir por azar. Desconfía de «total seguridad».' }, 'Seis crías apuntan a SS, pero no lo prueban: con Ss, cada cría tenía 1 de 2 de salir sin cuernos.')],
    cierre: 'Dos alelos por gen, uno de cada padre; lo dominante esconde, y la proporción se lee en muchas crías.',
  });

  // Sábila con hijuelo a la izquierda; a la derecha dos flores y una abeja que lleva polen (a de 0 a 1).
  const abeja = (x, y) => `<ellipse cx="${x - 3}" cy="${y - 7}" rx="6" ry="4" fill="#e8f4fb" opacity=".85"/><ellipse cx="${x + 4}" cy="${y - 8}" rx="6" ry="4" fill="#e8f4fb" opacity=".85"/>` +
    `<ellipse cx="${x}" cy="${y}" rx="10" ry="6.5" fill="#f2c230" stroke="#6b4f12" stroke-width=".8"/><path d="M${x - 3} ${y - 6} V${y + 6} M${x + 3} ${y - 6} V${y + 6}" stroke="#2b2b2b" stroke-width="2.2"/><circle cx="${x + 10}" cy="${y - 1}" r="3.2" fill="#2b2b2b"/>`;
  const sabila = (x, y, s) => { let q = `<path d="M${x - 16 * s} ${y} H${x + 16 * s} L${x + 12 * s} ${y - 24 * s} H${x - 12 * s}Z" fill="url(#xlb-barro)"/>`; [-40, -20, 0, 20, 40].forEach((a, i) => { q += `<path d="M${x} ${y - 22 * s} Q${x + a * 0.9 * s} ${y - 50 * s} ${x + a * 1.1 * s} ${y - (66 - Math.abs(a) * 0.4) * s} Q${x + a * 0.5 * s} ${y - 40 * s} ${x + 4 * s} ${y - 22 * s}Z" fill="${i % 2 ? '#5f9a6a' : '#78b27f'}" stroke="#3d6b45" stroke-width=".7"/>`; }); return q; };
  const dosCaminos = (v, K) => {
    const k = v.k || 0, a = v.a || 0;
    let s = sabila(70, 168, 1) + (k >= 1 ? sabila(122, 168, 0.55) : '') + X.planta(232, 168, 58, 1, { flor: 1 }) + X.planta(306, 168, 50, 1, { flor: 1 });
    if (a > 0.01) { const bx = 238 + a * 64, by = 88 - Math.sin(a * Math.PI) * 30; s += abeja(bx, by) + `<circle cx="${bx - 6}" cy="${by + 8}" r="1.6" fill="#ffd23f"/><circle cx="${bx - 1}" cy="${by + 9}" r="1.6" fill="#ffd23f"/>`; }
    return X.foto(s + (v.r1 ? X.rot(90, 190, v.r1, 'oscuro') : '') + (v.r2 ? X.rot(262, 190, v.r2, 'oscuro') : ''), 200, 'campo', 172);
  };

  xpAmplia('icf-cn-herencia-2', {
    conecta: 'icf-cn-herencia-1',
    desde: [
      ['Desde cero: copiar o mezclar',
        xpMira('dibujo', 'Antes de las divisiones: todo ser vivo viene de otro. La pregunta es si viene de **uno** o de **dos**.', { dib: dosCaminos, v: { k: 0, a: 0, r1: '', r2: '' }, alto: 200 }, [
          ['En la lección anterior viste que recibes un alelo de cada progenitor.', { k: 0 }],
          ['Un progenitor es el ser vivo que da origen a otro.', { k: 0 }],
          ['La sábila saca hijuelos: una sola planta, hijas iguales a ella.', { k: 1, r1: 'un progenitor' }],
          ['Es como sacar fotocopias: reproducción asexual.', { k: 1, r1: 'asexual: copias' }],
          ['La abeja lleva polen de una flor a otra: hay dos progenitores.', { k: 1, a: 1, r1: 'asexual: copias', r2: 'dos progenitores' }],
          ['El polen lleva la célula sexual masculina; el óvulo es la femenina: son gametos.', { k: 1, a: 1, r1: 'asexual: copias', r2: 'gametos' }],
          ['Es como barajar dos mazos: reproducción sexual, hijos variados.', { k: 1, a: 1, r1: 'asexual: copias', r2: 'sexual: mezcla' }],
        ], 'Asexual: un progenitor, copias. Sexual: dos progenitores que aportan gametos, hijos variados.'),
        xpHaz('hoja', 'Subraya qué es un **gameto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Una célula sexual con la mitad de los cromosomas, como el óvulo.'], ['Un hijo recién nacido.'], ['Una célula cualquiera de la piel.']], pista: 'El gameto es la célula que se une con otra para formar un hijo.' }, 'Óvulo y espermatozoide: gametos con la mitad.')],
    ],
    despues: [
      ['Más difícil: contar cromosomas en cada paso',
        xpMira('dibujo', 'Un paso más: te preguntan cuántos cromosomas hay en **cada célula** del ciclo. La trampa es duplicar o dividir donde no toca.', { dib: ciclo38, v: { a: 0, m: 0, g: 0, z: 0, l: 0 }, alto: 234 }, [
          ['Una célula de la piel de un gato tiene 38 cromosomas.', { a: 1 }],
          ['La mitosis copia: cada célula nueva de piel también tiene 38.', { m: 1 }],
          ['La meiosis reparte: cada gameto lleva 19.', { g: 1 }, '$38 \\div 2 = 19$'],
          ['Dos gametos se unen: el cigoto vuelve a 38.', { z: 1 }, '$19 + 19 = 38$'],
          ['Así el número no se duplica en cada generación.', { l: 1 }],
        ], 'Mitosis: el mismo número. Meiosis: la mitad. Fecundación: se suman dos mitades.'),
        xpHaz('hoja', 'Por un error en la meiosis, un óvulo humano lleva 24 cromosomas. Lo fecunda un espermatozoide normal, de 23. Subraya los del cigoto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['46'], ['47'], ['48']], pista: 'Suma lo que trae cada gameto, sin suponer que todo salió normal.' }, '$24 + 23 = 47$: un cromosoma de más.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un vivero propaga rosas solo por esquejes, pedazos de tallo. ¿Las hijas tendrán flores de otro color que la madre? Mira las opciones «Sí/No, porque…».', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque cada esqueje mezcla genes de dos plantas.'], ['Sí, porque el ambiente del vivero cambia sus genes.'], ['No, porque vienen de un solo progenitor y copian sus genes por mitosis.'], ['No, porque las rosas no tienen genes del color.']] }, [
        ['Decide primero el Sí o el No con lo que sabes: es asexual.', {}],
        ['La A describe la reproducción sexual, no el esqueje.', { luz: [0], nota: { 0: 'otra cosa' } }],
        ['La B suena científica, pero el ambiente no reescribe genes así.', { luz: [1], nota: { 1: 'suena bien' } }],
        ['La D dice No, pero con una razón falsa.', { luz: [3], nota: { 3: 'razón falsa' } }],
        ['La C tiene el No y también la razón buena.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'En «Sí/No, porque…» decide primero con tu cuenta y luego revisa que la razón también sea cierta.'),
      xpHaz('hoja', 'Las bacterias se reproducen partiéndose en dos. Aun así aparecen bacterias distintas. Subraya **por qué**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque se aparean de dos en dos.'], ['Porque a veces hay errores al copiar el ADN: mutaciones.'], ['Porque la meiosis las mezcla.'], ['Porque crecen muy rápido.']], pista: 'Sin pareja no hay mezcla. Piensa qué puede cambiar al copiar.' }, 'Las mutaciones dan variedad aunque haya un solo progenitor.')],
    cierre: 'Uno o dos progenitores; la mitosis copia, la meiosis reduce a la mitad, y la variedad protege.',
  });

  // Peces variados en un río; una red (red de 0 a 1) se lleva los grandes (q de 0 a 1); g = 1 la generación siguiente.
  const PECES = [[50, 60, 1.3, '#f39c32'], [120, 92, 0.7, '#e8d44d'], [200, 52, 1.1, '#d9643a'], [272, 100, 0.6, '#f0b35a'], [80, 140, 0.65, '#c9a23a'], [176, 132, 1.25, '#f39c32'], [252, 150, 0.75, '#e07b39'], [300, 58, 0.9, '#f2c14e']];
  const HIJOS = [[50, 64, 0.62, '#e8d44d'], [112, 100, 0.7, '#f0b35a'], [196, 56, 0.66, '#c9a23a'], [276, 96, 0.6, '#e07b39'], [80, 140, 0.72, '#f2c14e'], [170, 134, 0.95, '#d9643a'], [250, 150, 0.64, '#e8d44d'], [302, 60, 0.68, '#f0b35a']];
  const rio = (v, K) => {
    let s = '';
    if ((v.g || 0) < 0.5) PECES.forEach(([x, y, e, c]) => { const op = e >= 0.9 ? 1 - (v.q || 0) : 1; if (op > 0.02) s += `<g opacity="${op.toFixed(2)}">${X.pez(x, y, e, c)}</g>`; });
    else HIJOS.forEach(([x, y, e, c]) => { s += X.pez(x, y, e, c); });
    if ((v.red || 0) > 0.01) { let m = ''; for (let x = 150; x <= 340; x += 22) m += `<path d="M${x} 0 V200" stroke="#7a5230" stroke-width="1.6"/>`; for (let y = 10; y <= 200; y += 22) m += `<path d="M150 ${y} H340" stroke="#7a5230" stroke-width="1.6"/>`; s += `<g opacity="${(0.8 * v.red).toFixed(2)}">${m}</g>`; }
    return X.foto(s + (v.r ? X.rot(170, 188, v.r) : ''), 200, 'agua');
  };
  // Porcentaje de peces pequeños por generación, dibujado hasta la generación x.
  const PCT = [20, 35, 55, 70, 78, 80];
  const curva = (v, K) => {
    const X0 = 50, Y0 = 150, gx = i => X0 + i * 50, gy = p => Y0 - p * 1.2, x = Math.max(0, Math.min(5, v.x || 0));
    let h = K.l(X0, Y0, 310, Y0, 'lm') + K.l(X0, Y0, X0, 20, 'lm') + K.t(X0 - 6, gy(100) + 4, '100', 's tm', 'end') + K.t(X0 - 6, gy(50) + 4, '50', 's tm', 'end') + K.t(X0 - 6, Y0 + 4, '0', 's tm', 'end') +
      K.l(X0, gy(50), 310, gy(50), 'ls d') + K.t(180, Y0 + 18, 'generación', 's tm') + K.t(X0 + 4, 16, '% de peces pequeños', 's tm', 'start');
    const pts = []; for (let i = 0; i <= Math.floor(x); i++) pts.push([gx(i), gy(PCT[i])]);
    const f = x - Math.floor(x); if (f > 0.01 && x < 5) { const i = Math.floor(x); pts.push([gx(i + f), gy(PCT[i] + (PCT[i + 1] - PCT[i]) * f)]); }
    if (pts.length > 1) h += K.pl(pts, 'la gr');
    pts.forEach(p => { h += K.c(p[0], p[1], 4, 'fA'); });
    return h + K.t(180, 188, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-herencia-3', {
    conecta: 'icf-cn-herencia-2',
    desde: [
      ['Desde cero: una población que cambia',
        xpMira('dibujo', 'Antes de Darwin: una **población** cambia cuando algo hace que unos tengan más crías que otros. Mira un río.', { dib: rio, v: { red: 0, q: 0, g: 0, r: '' }, alto: 200 }, [
          ['En la lección anterior viste que la reproducción sexual da hijos variados.', {}],
          ['Una población son todos los de una especie que viven en un lugar.', { r: 'población' }],
          ['Estos peces no son iguales: unos grandes, otros pequeños. Es la variación.', { r: 'variación' }],
          ['Llega una red con huecos grandes: atrapa a los grandes.', { red: 1, r: 'la red escoge' }],
          ['Los pequeños escapan y tienen más crías.', { red: 1, q: 1, r: 'sobreviven los pequeños' }],
          ['Años después la población tiene más peces pequeños.', { red: 0, q: 1, g: 1, r: 'cambió la población' }],
          ['Ningún pez se encogió: cambió cuántos hay de cada tipo.', { red: 0, q: 1, g: 1, r: 'selección' }],
        ], 'Variación, algo que escoge y herencia: cambia la población, no cada individuo.'),
        xpHaz('hoja', 'Subraya lo que es una **población**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todos los peces de una misma especie que viven en un río.'], ['Un solo pez muy grande.'], ['Todos los animales del planeta.']], pista: 'Población: una especie, un lugar, muchos individuos.' }, 'Misma especie y mismo lugar: una población.')],
    ],
    despues: [
      ['Más difícil: leer la gráfica del cambio',
        xpMira('dibujo', 'Un paso más: el cambio se muestra en una **gráfica**. Mira el punto de partida, cómo sube y dónde se aplana.', { dib: curva, v: { x: 0, t: '' }, alto: 198 }, [
          ['La gráfica cuenta el porcentaje de peces pequeños en cada generación.', { x: 0, t: 'empieza en 20 %' }],
          ['Primero sube rápido: la red sigue escogiendo.', { x: 3, t: 'sube' }],
          ['Después casi no cambia: ya casi todos son pequeños.', { x: 5, t: 'se aplana cerca de 80 %' }],
          ['Mira dónde empieza: no arranca en cero, ya había pequeños.', { x: 5, t: 'la variación ya existía' }],
          ['Si se deja de pescar así, la ventaja desaparece y puede bajar.', { x: 5, t: 'sin red, sin ventaja' }],
        ], 'En la gráfica: punto de partida, subida y meseta. Lo que se favorece depende de lo que escoge.'),
        xpHaz('hoja', 'Si se prohíbe pescar con esa red, subraya lo que se espera con **más sentido**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que el porcentaje de pequeños siga subiendo siempre.'], ['Que ser pequeño deje de dar ventaja y el porcentaje pueda bajar.'], ['Que los peces pequeños crezcan de golpe.']], pista: 'Sin la red, ¿qué escoge ahora a unos más que a otros?' }, 'Sin la presión que escogía, el rasgo ya no tiene ventaja.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Hoy casi todos los colibríes de una isla tienen pico largo, que alcanza el néctar de flores hondas. ¿Qué **explica** mejor el cambio?', { letras: ['A', 'B', 'C', 'D'], paras: [['Estiraron el pico al comer y se lo heredaron a sus crías.'], ['Los de pico largo comían mejor, tenían más crías y les heredaban el rasgo.'], ['Las flores cambiaron los genes de todos para que comieran mejor.'], ['Los colibríes decidieron tener crías de pico largo.']] }, [
        ['Busca la opción con variación, ventaja y herencia.', {}],
        ['La A: lo que se estira en vida no pasa a los genes.', { luz: [0], nota: { 0: 'no se hereda' } }],
        ['La C: el ambiente escoge, pero no fabrica mutaciones a la medida.', { luz: [2], nota: { 2: 'suena bien' } }],
        ['La D le pone intención: nadie decide sus genes.', { luz: [3], nota: { 3: 'intención' } }],
        ['La B tiene las tres piezas: esa es la selección natural.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Desconfía de «se estiró», «lo necesitaba» o «decidió»: la selección escoge entre lo que ya varía.'),
      xpHaz('hoja', 'Un herbicida mataba casi toda la maleza de una finca; años después casi no hace efecto. Subraya la **mejor** explicación.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['El herbicida le enseñó a la maleza a resistir.'], ['La maleza se volvió resistente porque lo necesitaba.'], ['Todas las plantas mutaron a la vez el mismo día.'], ['Las pocas que ya resistían sobrevivieron y se multiplicaron.']], pista: 'La resistencia tuvo que existir antes del herbicida, en unas pocas.' }, 'El herbicida no crea la resistencia: deja vivas a las que ya la tenían.')],
    cierre: 'Hay variación, el ambiente escoge y se hereda: así cambia la población, y fósiles, huesos y ADN lo muestran.',
  });
}
;
//#archivo js/explora-icf-cn-9.js
// Preicfes · Ciencias Naturales, mundo 9 «Reacciones y Cantidades» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // 2 CO + O2 → 2 CO2 con bolas: a moléculas de CO, b de O2, z de CO2.
  const C = (K, x, y) => K.c(x, y, 9, 'ff'), O = (K, x, y) => K.c(x, y, 9, 'fa');
  const bolas = (v, K) => Array.from({ length: 2 }, (_, i) => K.f(v.a - i, C(K, 40, 50 + i * 50) + O(K, 57, 50 + i * 50)) + K.f(v.z - i, O(K, 246, 50 + i * 50) + C(K, 263, 50 + i * 50) + O(K, 280, 50 + i * 50))).join('') + K.f(v.b, O(K, 118, 75) + O(K, 135, 75)) + K.l(164, 75, 206, 75, 'gr') + K.l(206, 75, 198, 69, 'gr') + K.l(206, 75, 198, 81, 'gr') + K.t(170, 150, v.t, 'ta');
  // Recetas: p de A (2 por receta), q de B (1 por receta), n recetas usadas.
  const receta = (v, K) => Array.from({ length: 8 }, (_, i) => K.c(50 + i * 32, 46, 11, i < v.n * 2 ? 'ff' : 'fa')).join('') + Array.from({ length: 5 }, (_, i) => K.r(40 + i * 32, 86, 20, 20, i < v.n ? 'ff' : 'fg', 3)).join('') + K.t(20, 22, 'A', 'b') + K.t(20, 101, 'B', 'b') + K.t(170, 150, v.t, 'ta');
  // Escala de pH con una marca.
  const escala = (v, K) => Array.from({ length: 15 }, (_, i) => K.r(21 + i * 20, 60, 18, 28, i < 7 ? 'ff' : i > 7 ? 'fg' : 'fc', 2) + K.t(30 + i * 20, 80, i, 's')).join('') + K.c(30 + v.h * 20, 44, 7, 'fF') + K.t(170, 124, v.t, 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Una llama con su punto más caliente, centrada en (x, y).
  const llama = (x, y, k = 1) => [['ff', k, 0], ['fg', k * 0.5, 4]].map(([t, e, b]) => {
    const X = a => Math.round((x + a * e) * 10) / 10, Y = a => Math.round((y + b + a * e) * 10) / 10;
    return `<path class="xf ${t}" d="M${X(0)} ${Y(-14)} Q${X(14)} ${Y(0)} ${X(8)} ${Y(8)} Q${X(0)} ${Y(13)} ${X(-8)} ${Y(8)} Q${X(-14)} ${Y(0)} ${X(0)} ${Y(-14)}Z"/>`;
  }).join('');
  // Cuatro cambios: un vaso que se parte, alcohol que se evapora, un fósforo que arde y una fruta que se pudre.
  const transforma = (v, K) => {
    const caja = (x, y, tit) => K.r(x, y, 156, 102, 'fc', 12) + K.t(x + 78, y + 17, tit, 's tm');
    const fin = (x, y, f, quim) => K.f(clip(f * 3 - 2), VV.chip(x + 78, y + 86, quim ? 'químico' : 'físico', quim ? 'ff' : 'fa'));
    const trozo = (pts, dx, dy) => K.p(pts.map(q => [q[0] + dx, q[1] + dy]), 'fa');
    let h = caja(10, 6, 'un vaso se parte') + trozo([[68, 32], [86, 32], [80, 52], [70, 48]], -26 * v.a, 4 * v.a) +
      trozo([[86, 32], [108, 32], [104, 60], [88, 54], [80, 52]], 24 * v.a, -2 * v.a) + trozo([[70, 48], [80, 52], [88, 54], [104, 60], [102, 74], [74, 74]], 0, 2 * v.a) +
      fin(10, 6, v.a, false);
    h += caja(174, 6, 'alcohol se evapora') + K.r(227, 61 + 10 * v.b, 50, 13 - 10 * v.b, 'fa', 1) + K.pl([[222, 56], [226, 74], [278, 74], [282, 56]], 'gr') +
      K.f(v.b, VV.particulas(222, 29, 60, 26, 9, { tono: 'fa', r: 3, t: 1.2, a: 8 })) + fin(174, 6, v.b, false);
    h += caja(10, 112, 'un fósforo arde') + K.l(42, 174, 100, 162, 'lg gr') + K.f(v.c, K.l(76, 167, 100, 162, 'gr')) + K.c(104, 161, 5, 'fF') +
      K.f(v.c, `<g class="xv-late">${llama(105, 149)}</g>` +
        VV.particulas(118, 134, 38, 36, 7, { tono: 'fM', r: 3, t: 1.5, a: 8, semilla: 3 }) + K.c(66, 180, 2.5, 'fM') + K.c(74, 182, 3, 'fM') + K.c(83, 180, 2, 'fM')) + fin(10, 112, v.c, true);
    h += caja(174, 112, 'una fruta se pudre') + K.c(240, 160, 20, 'ff') + K.l(240, 140, 244, 133, 'lo gr') +
      K.f(v.d, K.c(232, 153, 6, 'fz') + K.c(247, 168, 7, 'fz') + K.c(251, 152, 4, 'fz') + K.c(231, 170, 3.5, 'fz') +
        VV.particulas(266, 134, 52, 40, 8, { tono: 'fg', r: 3, t: 1.6, a: 8, semilla: 5 })) + fin(174, 112, v.d, true);
    return h + K.f(v.p, VV.chip(84, 232, '¿gas?', 'fg') + VV.chip(170, 232, '¿color?', 'fg') + VV.chip(256, 232, '¿calor?', 'fg'));
  };
  // Un recipiente sobre la balanza: m lectura, s sólido, gas (v visible, g qué tan arriba), h calor, t tapa, o oxígeno que entra.
  const pesada = (v, K) => {
    let h = K.p([[58, 148], [100, 148 - v.s * 0.9], [142, 148]], 'fg') + K.l(52, 54, 52, 150, 'gr') + K.l(52, 150, 148, 150, 'gr') + K.l(148, 54, 148, 150, 'gr');
    h += K.f(v.h, `<g class="xv-late">${llama(32, 137, 1.35)}</g>`);
    let gas = '';
    for (let i = 0; i < 8; i++) {
      const x = K.lerp(82 + (i % 4) * 12, 64 + (i % 4) * 24, v.g), y = K.lerp(142 - Math.floor(i / 4) * 7, 42 - Math.floor(i / 4) * 21, v.g);
      gas += `<g class="xv-vibra" style="--xd:-${i * 5 / 100}s">${K.c(x, y, 5, 'ff')}</g>`;
    }
    h += K.f(v.v, gas) + K.f(v.t, K.r(46, 46, 108, 9, 'fk', 3));
    let oxi = '';
    for (let i = 0; i < 6; i++) oxi += K.c(K.lerp(150 + (i % 3) * 18, 78 + i * 9, v.o), K.lerp(24 + Math.floor(i / 3) * 18, 141 - (i % 2) * 8, v.o), 5, 'fA');
    h += K.f(v.o, oxi);
    h += K.r(40, 153, 120, 8, 'fc', 3) + K.r(30, 163, 140, 34, 'fc', 8) + K.t(100, 186, v.o > 0.02 ? 'pesa más' : `${Math.round(v.m)} g`, 'b ta');
    h += K.l(190, 195, 316, 195, 'lm') + K.r(212, 85, 28, 110, 'fa', 3) + K.r(266, 195 - v.m * 2.2, 28, v.m * 2.2, 'fg', 3) + K.l(206, 85, 304, 85, 'lm d') +
      K.t(226, 77, '50 g', 's ta') + K.t(280, 187 - v.m * 2.2, v.o > 0.02 ? 'más' : `${Math.round(v.m)} g`, 's tg') + K.t(226, 213, 'antes', 's tm') + K.t(280, 213, 'ahora', 's tm');
    return h + K.f(v.f, VV.chip(204, 32, 'gas: 22 g', 'ff')) + K.f(v.o, VV.chip(226, 32, 'oxígeno', 'fa'));
  };
  // Un mol de C, de O₂ y de CO₂: la barra es la masa, a la misma escala.
  const paquete = (v, K) => {
    const C = x => K.c(x, 42, 9, 'ff'), O = x => K.c(x, 42, 9, 'fa'), co2 = x => O(x - 18) + C(x) + O(x + 18);
    const col = (x, f, capas, mol, nombre) => {
      let y = 180, s = '';
      for (const [g, tono] of capas) { const a = g * 2.1 * f; y -= a; s += K.r(x - 20, y, 40, a, tono, 3); }
      const total = capas.reduce((a, c) => a + c[0], 0);
      return K.f(f, s + mol + K.t(x, y - 8, `${total} g`, 's') + K.t(x, 198, nombre, 's tm'));
    };
    const tres = [[12, 'ff'], [16, 'fa'], [16, 'fa']];
    return K.l(18, 180, 322, 180, 'lm') + col(48, v.a, [[12, 'ff']], C(48), 'C') + col(128, v.b, [[16, 'fa'], [16, 'fa']], O(119) + O(137), 'O₂') +
      K.f(v.c, K.t(86, 47, '+', 'b') + K.ar(150, 42, 176, 42, 'lm')) + col(210, v.c, tres, co2(210), 'CO₂') + col(286, v.d, tres, co2(286), 'CO₂') +
      K.f(v.d * clip(1 - 2 * v.e), K.t(250, 18, '88 g = 2 mol', 'tg')) +
      K.f(v.e, [48, 128, 210, 286].map(x => VV.chip(x, 220, '6·10²³', 'fg')).join('')) + K.f(clip(2 * v.e - 1), K.t(170, 20, 'cada mol: el mismo número', 's tg'));
  };
  // La receta 2Al + 3Cl₂ → 2AlCl₃ en paquetes de un mol: p, q y r cuántos hay de cada uno.
  const paqMol = (v, K) => {
    const col = (x, n, tono) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x - 34 + (i % 3) * 23, 52 + Math.floor(i / 3) * 29, 20, 23, tono, 6)).join('') +
      (n > 0.5 ? K.t(x, 160, `${Math.round(n)} mol`, 'b') : '');
    let h = VV.chip(62, 24, '2Al', 'fa') + K.t(116, 29, '+') + VV.chip(170, 24, '3Cl₂', 'fg') + K.t(224, 29, '→') + VV.chip(278, 24, '2AlCl₃', 'ff');
    h += col(62, v.p, 'fa') + col(170, v.q, 'fg') + col(278, v.r, 'ff') + K.f(clip(v.p / 2), K.t(116, 96, '+', 'b') + K.ar(210, 90, 240, 90, 'lm'));
    h += K.f(v.k, K.t(116, 186, 'receta × 3', 'tg'));
    return h + K.f(v.x, VV.chip(92, 214, '2 g y 3 g', 'fc', 'tm') + K.l(50, 214, 134, 214, 'lf gr') + VV.chip(246, 214, 'son moles', 'fo'));
  };
  // Escalera de pH: 1, 10 y 100 partes de H⁺ en el mismo volumen.
  const partesPH = (v, K) => {
    const caja = (c, tit) => K.t(c, 36, tit, 'b') + K.r(c - 48, 46, 96, 96, 'fc', 10);
    const sitio = (c, i) => [c - 39.6 + (i % 10) * 8.8, 54.4 + Math.floor(i / 10) * 8.8];
    const diez = [4, 17, 23, 38, 41, 55, 62, 79, 86, 90];
    let h = caja(62, 'pH 6') + caja(170, 'pH 5') + caja(278, 'pH 4');
    h += K.f(v.u, K.c(62, 94, 4.5, 'fF') + K.t(62, 162, '1 parte', 's'));
    h += diez.slice(0, Math.round(v.n)).map(i => K.c(...sitio(170, i), 3.5, 'fF')).join('') + K.f(v.n / 10, K.t(170, 162, '10 partes', 's') + K.t(116, 15, '× 10', 'tg') + K.ar(96, 24, 138, 24, 'lg'));
    for (let i = 0; i < Math.round(v.m); i++) h += K.c(...sitio(278, i), 3, 'fF');
    h += K.f(v.m / 100, K.t(278, 162, '100 partes', 's') + K.t(224, 15, '× 10', 'tg') + K.ar(204, 24, 246, 24, 'lg'));
    h += K.f(v.x, VV.chip(88, 192, 'resta: 2 más', 'fc', 'tm') + K.l(36, 192, 140, 192, 'lf gr') + VV.chip(252, 192, '10 · 10', 'fg'));
    return h + K.f(v.y, `<rect class="xl la gr xv-late" x="226" y="42" width="104" height="104" rx="12"/>` + VV.chip(170, 226, '2 pasos: 100 veces más', 'ff'));
  };
  // Dos vasos con ácido: al de la izquierda se le agrega base (a, c); al de la derecha, agua (b, d). p y q son sus pH.
  const dosVasos = (v, K) => {
    const l2 = 50 + 35 * v.b + 10 * v.d, vaso = x => K.pl([[x, 40], [x, 140], [x + 130, 140], [x + 130, 40]], 'gr');
    let h = K.t(85, 22, 'agregar base', 's tg') + K.t(255, 22, 'agregar agua', 's ta') + K.r(21, 90, 128, 49, 'fa', 0) + K.r(191, 140 - l2, 128, l2 - 1, 'fa', 0) + vaso(20) + vaso(190);
    for (let i = 0; i < 6; i++) {
      const x = 35 + i * 20, y = 110 + (i % 2) * 18;
      h += K.c(x, y, 6, 'fF') + K.f(v.a, K.c(x + 9, K.lerp(38, y, v.a), 6, 'fG')) + K.f(clip(v.a * 4 - 3), `<ellipse class="xl lm" cx="${x + 4.5}" cy="${y}" rx="11.5" ry="9"/>`);
      h += K.c(K.lerp(237 + (i % 3) * 18, 208 + (i % 3) * 46, v.b), K.lerp(112 + Math.floor(i / 3) * 16, 154 - l2 + Math.floor(i / 3) * (l2 - 30), v.b), 6, 'fF');
    }
    for (let i = 0; i < 4; i++) h += K.f(v.c, `<g class="xv-flota" style="--xd:-${i * 4 / 10}s">${K.c(44 + i * 28, K.lerp(34, 97, v.c), 6, 'fG')}</g>`);
    const regla = (x, ph) => { const m = x + ph / 14 * 130; return K.r(x, 158, 65, 10, 'ff', 2) + K.r(x + 65, 158, 65, 10, 'fg', 2) + K.p([[m, 157], [m - 6, 146], [m + 6, 146]], 'fk') +
      K.t(x + 18, 184, 'ácido', 's tm') + K.t(x + 65, 184, '7', 's') + K.t(x + 112, 184, 'básico', 's tm'); };
    h += regla(20, v.p) + regla(190, v.q) + K.c(118, 207, 6, 'fF') + K.t(130, 211, 'H⁺', 's', 'start') + K.c(192, 207, 6, 'fG') + K.t(204, 211, 'OH⁻', 's', 'start');
    return h + K.f(v.e, `<g class="xv-late">${VV.chip(170, 238, 'ácido fuerte: siempre con cuidado', 'ff')}</g>`);
  };

  xpLec('icf-cn-reacciones-1', [
    ['Físico o químico',
      xpMira('dibujo', 'Empecemos por la idea: en una **reacción** aparecen sustancias **nuevas**.', { dib: transforma, v: { a: 0, b: 0, c: 0, d: 0, p: 0 }, alto: 250 }, [
        ['El vaso roto sigue siendo vidrio.', { a: 1 }],
        ['El vapor sigue siendo alcohol.', { b: 1 }],
        ['Salen gases y ceniza: algo nuevo.', { c: 1 }],
        ['También aparecen sustancias nuevas.', { d: 1 }],
        ['Gas, color o calor son pistas, no pruebas.', { p: 1 }],
      ], 'Misma sustancia: físico. Sustancia nueva: químico.'),
      xpHaz('hoja', 'Subraya el cambio **químico**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Moler café'], ['Fermentar jugo de uva'], ['Congelar agua']], pista: '¿Dónde aparece algo que no estaba?' }, 'Al fermentar aparece alcohol.')],
    ['Los átomos se reacomodan',
      xpMira('dibujo', 'Segunda idea: los átomos **no se crean ni se destruyen**.', { dib: bolas, v: { a: 1, b: 1, z: 0, t: 'CO + O₂ → CO₂' }, alto: 164 }, [
        ['Un carbono con un oxígeno, y un par de oxígenos.', {}],
        ['Si sale una molécula, sobra un oxígeno.', { z: 1, t: 'antes 3 oxígenos, después 2' }],
        ['Se pone otra molécula a la izquierda.', { a: 2, t: '2CO + O₂ → ?' }],
        ['Ahora salen dos y todo cuadra.', { z: 2, t: '2CO + O₂ → 2CO₂' }],
        ['Dos carbonos y cuatro oxígenos en cada lado.', {}],
      ], 'Los mismos átomos antes y después.'),
      xpHaz('fichas', 'Balancea: ? Na + Cl₂ → ? NaCl. Pon los dos números.', { slots: fila('Na', 'NaCl'), fichas: ['2', '2', '1', '3', '4'], meta: ['2', '2'], alto: 96, pista: 'El par de cloros necesita dos sodios.' }, '$2Na + Cl_2 \\to 2NaCl$.')],
    ['La masa no cambia',
      xpMira('dibujo', 'Tercera idea: en un recipiente **cerrado** la masa es la misma.', { dib: pesada, v: { s: 50, m: 50, h: 0, v: 0, g: 0, f: 0, t: 0, o: 0 }, alto: 222 }, [
        ['Se calientan 50 gramos de un mineral.', { h: 1 }],
        ['Queda un sólido de 28 gramos.', { s: 28, m: 28, v: 1, g: 1 }],
        ['Lo que falta se fue como gas.', { f: 1 }, '$50 - 28 = 22$'],
        ['Con tapa, la balanza no cambia.', { t: 1, g: 0.45, m: 50, h: 0, f: 0 }],
        ['Y si se une oxígeno del aire, pesa más.', { t: 0, v: 0, s: 58, m: 58, o: 1 }],
      ], 'Entra lo mismo que sale.'),
      xpHaz('fichas', 'Se queman 12 g de carbono y salen 44 g de gas. Pon el oxígeno que se unió y el total de reactivos.', { slots: fila('oxígeno', 'reactivos'), fichas: ['32', '44', '56', '12', '28'], meta: ['32', '44'], alto: 96, pista: 'Los reactivos juntos pesan lo que el gas.' }, '$44 - 12 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una lana de acero se quema en una balanza al aire y pesa **más**. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El fuego pesa'], ['Se crearon átomos'], ['Se le unió oxígeno del aire']], pista: '¿De dónde pueden venir esos átomos?' }, 'El oxígeno que se unió ya estaba en el aire.')],
  ], 'Algo nuevo, los mismos átomos y la misma masa.');

  xpLec('icf-cn-reacciones-2', [
    ['El mol',
      xpMira('dibujo', 'Empecemos por la idea: el **mol** es un paquete; su masa se **suma** con los átomos.', { dib: paquete, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 238 }, [
        ['Un mol de carbono pesa 12 gramos.', { a: 1 }],
        ['Dos oxígenos de 16 pesan 32.', { b: 1 }, '$2 \\cdot 16 = 32$'],
        ['Juntos, un mol pesa 44 gramos.', { c: 1 }, '$12 + 32 = 44$'],
        ['Con 88 gramos hay dos moles.', { d: 1 }, '$88 \\div 44 = 2$'],
        ['Mismo número de partículas, distinta masa.', { e: 1 }],
      ], 'Gramos entre masa molar: moles.'),
      xpHaz('fichas', 'Con H = 1, C = 12: pon la masa de un mol de CH₄ y los moles que hay en 48 g.', { slots: fila('un mol (g)', 'moles'), fichas: ['16', '3', '13', '4', '48'], meta: ['16', '3'], alto: 96, pista: 'Suma un carbono y cuatro hidrógenos.' }, '$12 + 4 = 16$ y $48 \\div 16 = 3$.')],
    ['La receta',
      xpMira('dibujo', 'Segunda idea: los coeficientes son la **receta**, en moles.', { dib: paqMol, v: { p: 0, q: 0, r: 0, k: 0, x: 0 }, alto: 232 }, [
        ['Esta es la ecuación balanceada.', {}],
        ['Se lee como una receta.', { p: 2, q: 3 }],
        ['Con el triple, todo se triplica.', { p: 6, q: 9, k: 1 }],
        ['También lo que sale.', { r: 6 }],
        ['No se lee en gramos: son moles.', { x: 1 }],
      ], 'Cuántas veces se hace la receta.'),
      xpHaz('fichas', 'En 4Fe + 3O₂ → 2Fe₂O₃, con 8 moles de Fe, pon los de O₂ y los de Fe₂O₃.', { slots: fila('O₂', 'Fe₂O₃'), fichas: ['6', '4', '3', '2', '8'], meta: ['6', '4'], alto: 96, pista: '8 es el doble de 4.' }, 'Receta doble: 6 y 4.')],
    ['El que limita',
      xpMira('dibujo', 'Tercera idea: el que se **acaba primero** decide cuánto sale.', { dib: receta, v: { n: 0, t: 'cada receta: 2 de A y 1 de B' }, alto: 164 }, [
        ['Hay ocho de A y cinco de B.', {}],
        ['Cada receta gasta dos de A y uno de B.', { n: 1 }],
        ['Ya van tres recetas completas.', { n: 3 }],
        ['A la cuarta se acaba A.', { n: 4, t: 'A se acabó; sobra 1 de B' }],
        ['A limita, aunque había más de A que de B.', {}],
      ], 'Divide lo que hay entre lo que pide la receta.'),
      xpHaz('hoja', 'La receta pide 3 de P y 2 de Q. Hay 12 de P y 10 de Q. Subraya el que limita.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['P'], ['Q'], ['Ninguno']], pista: 'Cuenta cuántas recetas permite cada uno.' }, 'P permite 4 recetas; Q, 5.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se esperaban 60 g y se obtuvieron 45 g. Pon lo que faltó y el rendimiento en %.', { slots: fila('faltó (g)', 'rendimiento'), fichas: ['15', '75', '25', '45', '133'], meta: ['15', '75'], alto: 96, pista: 'Divide lo obtenido entre lo esperado.' }, '$45 \\div 60 = 0.75$.')],
  ], 'Paquetes, receta y el que se acaba.');

  xpLec('icf-cn-reacciones-3', [
    ['La escala',
      xpMira('dibujo', 'Empecemos por la idea: el **pH** dice qué tan ácida o básica es una disolución.', { dib: escala, v: { h: 7, t: 'neutra' }, alto: 136 }, [
        ['En la mitad está el 7: neutra.', {}],
        ['El vinagre tiene cerca de 3: ácido.', { h: 3, t: 'ácida' }],
        ['Un limpiador de hornos llega a 13: básico.', { h: 13, t: 'básica' }],
        ['A menor pH, más iones H⁺.', { h: 2, t: 'muchos H⁺' }],
        ['A mayor pH, menos.', { h: 11, t: 'pocos H⁺' }],
      ], 'Menos de 7 ácida; más de 7 básica.'),
      xpHaz('dibujo', 'Arrastra la marca a un pH **neutro**.', { dib: escala, v: { h: 4, t: '' }, metas: { h: 7 }, manijas: [{ k: 'h', min: 0, max: 14, paso: 1, et: 'pH' }], alto: 190, pista: 'Es el punto medio de la escala.' }, 'El 7 es neutro.')],
    ['Por diez',
      xpMira('dibujo', 'Segunda idea: cada paso de pH es **por diez**.', { dib: partesPH, v: { u: 0, n: 0, m: 0, x: 0, y: 0 }, alto: 244 }, [
        ['Tomemos la de pH 6 como una parte.', { u: 1 }],
        ['Un paso más ácida: diez veces.', { n: 10 }],
        ['Dos pasos: cien veces.', { m: 100 }, '$10 \\cdot 10 = 100$'],
        ['No se restan: se multiplican dieces.', { x: 1 }],
        ['Pequeños cambios de pH son grandes.', { y: 1 }],
      ], 'Cuenta los pasos: un diez por cada uno.'),
      xpHaz('hoja', 'P tiene pH 8 y Q, pH 5. Subraya cuántas veces más H⁺ tiene Q.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['3'], ['30'], ['1 000']], pista: 'Son tres pasos.' }, '$10 \\cdot 10 \\cdot 10$.')],
    ['Neutralizar y diluir',
      xpMira('dibujo', 'Tercera idea: **neutralizar** no es lo mismo que **diluir**.', { dib: dosVasos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p: 3, q: 3 }, alto: 256 }, [
        ['Los H⁺ y los OH⁻ forman agua.', { a: 1, p: 7 }],
        ['Aquí solo se reparten más.', { b: 1, q: 5 }],
        ['Si se pasa, cambia de lado.', { c: 1, p: 10 }],
        ['Con agua nunca cambia de lado.', { d: 1, q: 6.7 }],
        ['Ante un ácido fuerte, siempre con cuidado.', { e: 1 }],
      ], 'Con base se puede pasar de 7; con agua, no.'),
      xpHaz('hoja', 'Pon al margen qué se hizo.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['diluir', 'neutralizar'], meta: [1, 0], paras: [['Echar bicarbonato a un jugo ácido'], ['Echarle agua al jugo ácido']], pista: 'Alguna no va ahí: ¿se agregó una base o agua?' }, 'Con base se neutraliza; con agua se diluye.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un cultivo necesita pH entre 6 y 7; el suelo tiene 8.5. Subraya lo que conviene agregar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cal, que es básica'], ['Un abono ácido'], ['Jabón']], pista: '¿Hacia qué lado hay que moverlo?' }, 'Está básico: hay que bajarlo con algo ácido.')],
  ], 'La escala, por diez y neutralizar.');
}
;
//#archivo js/explora-icf-cn-9-pasos.js
// Preicfes · Ciencias Naturales, mundo 9 «Reacciones y Cantidades», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const r2 = x => Math.round(x * 100) / 100;

  // De gramos a gramos pasando por moles: 2H₂ + O₂ → 2H₂O (spec 2026-11-30-explicaciones-vivas).
  const puente = (v, K) => {
    const mol = (x, f, tono, rot) => K.f(f, K.r(x, 36, 110, 66, 'fc', 12) + Array.from({ length: Math.round(4 * f) }, (_, i) => K.r(x + 12 + i * 23, 46, 18, 20, tono, 5)).join('') + K.t(x + 55, 90, rot, 's'));
    const gramos = (x, f, tono, rot) => K.f(f, K.r(x, 152, 110, 42, tono, 12) + K.t(x + 55, 178, rot));
    const via = (a, b, f, rot, x, y, tono) => K.f(f, VV.flecha(a[0], a[1], b[0], b[1], `${tono} gr`, { fluye: v.f > 0.5 }) + K.t(x, y, rot, 'b tg'));
    return gramos(20, 1, 'fa', '8 g de H₂') + via([75, 148], [75, 108], v.a, '÷ 2', 106, 132, 'la') + mol(20, v.a, 'fa', '4 mol de H₂') +
      K.f(v.r, VV.flecha(136, 70, 204, 70, 'lg gr', { fluye: v.f > 0.5 }) + K.t(170, 58, 'receta', 's tm') + K.t(170, 92, '2 : 2', 'b tg')) +
      mol(210, v.w, 'fg', '4 mol de agua') + via([265, 108], [265, 148], v.g, '· 18', 232, 132, 'lg') + gramos(210, v.g, 'fg', '72 g de agua') +
      K.f(v.f, VV.chip(170, 216, 'gramos → moles → moles → gramos', 'fc'));
  };

  // Pastilla efervescente que cae (c de 0 a 1) en un vaso, burbujea (b) y se deshace (d); un clavo que se oxida (o).
  const pastilla = (v, K) => {
    const c = v.c || 0, d = v.d || 0, o = v.o || 0, y = 40 + c * 92, rr = 13 * (1 - d * 0.85);
    let s = X.vaso(120, 166, 84, 104, 0.65, 'agua', { burbujas: Math.round((v.b || 0) * 16) });
    if (rr > 1.5) s += `<ellipse cx="120" cy="${r2(y)}" rx="${r2(rr)}" ry="${r2(rr * 0.4)}" fill="#f7f7f2" stroke="#b9b6aa"/>`;
    if ((v.b || 0) > 0.5) for (let i = 0; i < 6; i++) s += `<circle cx="${100 + i * 8}" cy="${92 - (i % 3) * 7}" r="1.8" fill="none" stroke="#ffffff" stroke-width=".9"/>`;
    s += `<path d="M232 158 L300 150" stroke="#6f787e" stroke-width="7" stroke-linecap="round"/><path d="M232 158 L300 150" stroke="url(#xlb-metal)" stroke-width="5" stroke-linecap="round"/><rect x="296" y="142" width="7" height="18" rx="2" fill="#8d969c" transform="rotate(-7 300 151)"/>`;
    if (o > 0.01) s += `<path d="M236 157 L298 150" stroke="#a0522d" stroke-width="6" stroke-linecap="round" opacity="${r2(0.9 * o)}" stroke-dasharray="7 3"/>`;
    return X.foto(s + (v.r ? X.rot(250, 40, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // Matraz con agua y pastilla sobre una balanza; con tapón (tap) el gas no sale. l = lectura.
  const balanza = (v, K) => {
    const tap = (v.tap || 0) > 0.5, b = (v.b || 0) > 0.5;
    let s = X.balanza(170, 168, v.l || '0.0 g') + X.matraz(170, 146, 0.9, 0.4, 'agua', { tapon: tap, burbujas: b ? 7 : 0 });
    if (b && !tap) s += `<circle cx="166" cy="62" r="2.4" fill="none" stroke="#fff"/><circle cx="174" cy="50" r="3" fill="none" stroke="#fff"/><circle cx="168" cy="38" r="3.4" fill="none" stroke="#fff"/>` + X.flecha(196, 64, 220, 30);
    return X.foto(s + (v.r ? X.rot(270, 40, v.r, 'oscuro') : ''), 200, 'lab');
  };

  xpAmplia('icf-cn-reacciones-1', {
    conecta: 'icf-cn-atomo-2',
    desde: [
      ['Desde cero: qué es una reacción',
        xpMira('dibujo', 'Antes de las ecuaciones: una **reacción química** es cuando unas sustancias se convierten en otras distintas. Se nota en el vaso.', { dib: pastilla, v: { c: 0, b: 0, d: 0, o: 0, r: '' }, alto: 200 }, [
          ['En la lección de enlaces viste que los átomos se unen regalando o compartiendo electrones.', {}],
          ['Una pastilla efervescente cae al agua.', { c: 1 }],
          ['Salen burbujas de un gas que no estaba: dióxido de carbono.', { c: 1, b: 1, d: 0.5, r: 'gas nuevo' }],
          ['Los átomos de la pastilla rompen sus enlaces y se unen de otra forma.', { c: 1, b: 1, d: 1, r: 'enlaces nuevos' }],
          ['Lo que entra se llama reactivo; lo que sale, producto.', { c: 1, b: 1, d: 1, r: 'reactivos → productos' }],
          ['El clavo que se oxida también es una reacción, solo que lenta.', { c: 1, b: 1, d: 1, o: 1, r: 'óxido: sustancia nueva' }],
        ], 'Reacción: los átomos rompen enlaces y forman otros. Entran reactivos, salen productos nuevos.'),
        xpHaz('hoja', 'Pon al margen qué es cada cosa en la pastilla que burbujea.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['reactivo', 'producto'], meta: [1, 0], paras: [['El gas de las burbujas'], ['La pastilla antes de caer']], pista: 'Alguna no va ahí: ¿estaba antes o apareció después?' }, 'La pastilla entra; el gas sale.')],
    ],
    despues: [
      ['Más difícil: abierto o cerrado',
        xpMira('dibujo', 'Un paso más: se compara una reacción **abierta** con una **cerrada** sobre una balanza. La diferencia es si el gas escapa.', { dib: balanza, v: { tap: 0, b: 0, l: '150.0 g', r: '' }, alto: 200 }, [
          ['Matraz abierto con agua y una pastilla: la balanza marca 150.0 g.', { tap: 0, b: 0, l: '150.0 g' }],
          ['Burbujea y el gas se escapa por la boca.', { b: 1, l: '149.2 g' }],
          ['Baja la lectura, pero la materia no se destruyó: se fue al aire.', { b: 1, l: '149.2 g', r: 'el gas salió' }],
          ['Se repite con tapón: el gas queda adentro.', { tap: 1, b: 1, l: '150.0 g', r: 'nada sale' }],
          ['Con todo encerrado, la masa no cambia: se conserva.', { tap: 1, b: 1, l: '150.0 g', r: 'masa igual' }],
        ], 'Si un gas escapa, la balanza baja; con todo cerrado, la masa se conserva.'),
        xpHaz('fichas', 'En un frasco cerrado se mezclan 80 g de reactivos y sale gas. Pon la masa final cerrado, y la que marca abierto si escapan 6 g.', { slots: fila('cerrado', 'abierto'), fichas: ['80', '74', '86', '6', '0'], meta: ['80', '74'], alto: 96, pista: 'Cerrado no sale nada; abierto, resta lo que escapó.' }, 'Cerrado: 80 g. Abierto: $80 - 6 = 74$ g.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una vela encendida en un plato pesa 30 g al empezar y 21 g al apagarse. ¿Qué conclusión es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Se destruyeron 9 g de materia.'], ['Fue un cambio físico, porque la vela solo se derritió.'], ['La parafina que falta se volvió gases que salieron al aire.'], ['La vela pesa menos porque el fuego la empujó hacia arriba.']] }, [
        ['Recuerda: la masa no se destruye, pero puede escaparse.', {}],
        ['La A contradice la conservación de la masa.', { luz: [0], nota: { 0: 'imposible' } }],
        ['La B mira solo la cera derretida; la que ardió formó gases nuevos.', { luz: [1], nota: { 1: 'incompleta' } }],
        ['La D suena a física, pero no explica la masa que falta.', { luz: [3], nota: { 3: 'suena bien' } }],
        ['La C: se formaron dióxido de carbono y vapor que se fueron.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Si la masa baja en un sistema abierto, busca qué gas se escapó.'),
      xpHaz('hoja', 'Se disuelve azúcar en agua y nada nuevo aparece; se calienta azúcar sola y queda un carbón negro. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Los dos son químicos, porque el azúcar desaparece.'], ['Disolver es químico, porque ya no se ve el azúcar.'], ['Disolver es físico; calentar hasta carbón es químico.'], ['Calentar es físico, porque solo cambia el color.']], pista: 'Pregunta en cada caso si apareció una sustancia que no estaba.' }, 'El azúcar disuelto sigue siendo azúcar; el carbón es nuevo.')],
    cierre: 'Sustancias nuevas, los mismos átomos reacomodados y la misma masa si nada se escapa.',
  });

  // Cartón de huevos, balanza con carbón (k = 2) o con hierro (k = 3).
  const paquetes = (v, K) => {
    const k = v.k || 0;
    let s = '';
    if (k >= 1) { s += `<path d="M22 150 H118 L112 166 H28Z" fill="#b9ad97" stroke="#7d7360"/>`; for (let i = 0; i < 12; i++) s += `<ellipse cx="${30 + (i % 6) * 15}" cy="${146 - Math.floor(i / 6) * 9}" rx="6.5" ry="8" fill="#f3e3c3" stroke="#c9b48c" stroke-width=".7"/>`; }
    s += X.balanza(220, 168, v.l || '0.0 g');
    if (k >= 2 && k < 3) s += `<path d="M190 146 Q220 120 250 146Z" fill="#2b2b2b"/><path d="M200 140 Q215 130 226 138" stroke="#555" fill="none"/>`;
    if (k >= 3) for (let i = 0; i < 6; i++) s += `<path d="M${194 + i * 9} 146 L${200 + i * 9} 118" stroke="#6f787e" stroke-width="4" stroke-linecap="round"/><path d="M${194 + i * 9} 146 L${200 + i * 9} 118" stroke="url(#xlb-metal)" stroke-width="2.6"/>`;
    return X.foto(s + (v.r ? X.rot(170, 34, v.r, 'oscuro') : ''), 200, 'mesa', 168);
  };

  xpAmplia('icf-cn-reacciones-2', {
    conecta: 'icf-cn-reacciones-1',
    desde: [
      ['Desde cero: contar por paquetes',
        xpMira('dibujo', 'Antes de las cuentas: los químicos cuentan átomos **por paquetes**, como los huevos por docenas. Ese paquete se llama **mol**.', { dib: paquetes, v: { k: 0, l: '0.0 g', r: '' }, alto: 200 }, [
          ['En la lección anterior viste que una ecuación se balancea contando átomos.', {}],
          ['Los huevos se cuentan por docenas: un paquete de 12.', { k: 1, r: '1 docena = 12 huevos' }],
          ['Los átomos son tantos que se cuentan por moles, un paquete gigante.', { k: 1, r: '1 mol ≈ 6 · 10²³ partículas' }],
          ['Un mol de carbono pesa 12 gramos.', { k: 2, l: '12.0 g', r: '1 mol de carbono' }],
          ['Un mol de hierro pesa casi 56 gramos: sus átomos pesan más.', { k: 3, l: '55.8 g', r: '1 mol de hierro' }],
          ['Mismo número de partículas, distinta masa: cada átomo pesa diferente.', { k: 3, l: '55.8 g', r: 'igual número, otra masa' }],
        ], 'Un mol es un paquete con el mismo número de partículas; su masa en gramos sale de sumar los átomos.'),
        xpHaz('hoja', 'Subraya lo que tienen **igual** un mol de hierro y un mol de agua.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La masa en gramos.'], ['El número de partículas.'], ['El color.']], pista: 'Una docena de huevos y una de naranjas no pesan igual. ¿Qué tienen igual?' }, 'Un mol de lo que sea tiene el mismo número de partículas.')],
    ],
    despues: [
      ['Más difícil: de gramos a gramos',
        xpMira('dibujo', 'Un paso más: te dan **gramos** de un reactivo y piden **gramos** de producto. Hay que pasar por moles: 2H₂ + O₂ → 2H₂O.', { dib: puente, v: { a: 0, r: 0, w: 0, g: 0, f: 0 }, alto: 232 }, [
          ['Hay 8 gramos de hidrógeno, H₂, que pesa 2 gramos por mol.', { a: 1 }, '$8 \\div 2 = 4$'],
          ['La receta dice: 2 de H₂ dan 2 de agua.', { r: 1 }],
          ['Entonces 4 moles de H₂ dan 4 moles de agua.', { w: 1 }],
          ['Cada mol de agua pesa 18 gramos.', { g: 1 }, '$4 \\cdot 18 = 72$'],
          ['Gramos, moles, receta y otra vez gramos.', { f: 1 }],
        ], 'Gramos a moles, la receta en moles, y de vuelta a gramos.'),
        xpHaz('fichas', 'C + O₂ → CO₂, con C = 12 y O = 16. Con 60 g de carbono, pon los moles de CO₂ y sus gramos.', { slots: fila('mol CO₂', 'g CO₂'), fichas: ['5', '220', '60', '44', '1'], meta: ['5', '220'], alto: 96, pista: 'Pasa los 60 g a moles; un mol de CO₂ pesa 44 g.' }, '$60 \\div 12 = 5$ y $5 \\cdot 44 = 220$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante calcula el oxígeno que sale al separar 54 g de agua: 2H₂O → 2H₂ + O₂. ¿En qué paso está el **error**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: un mol de agua pesa 18 g.'], ['Paso 2: 54 g de agua son 3 moles.'], ['Paso 3: 3 moles de agua dan 3 moles de O₂.'], ['Paso 4: 3 moles de O₂ pesan 96 g.']] }, [
        ['Revisa cada paso con tu propia cuenta, de arriba abajo.', {}],
        ['El paso 1 está bien: dos hidrógenos de 1 más un oxígeno de 16.', { luz: [0], nota: { 0: 'bien' } }, '$2 + 16 = 18$'],
        ['El paso 2 también: 54 entre 18.', { luz: [1], nota: { 1: 'bien' } }, '$54 \\div 18 = 3$'],
        ['El 3 copia mal la receta: 2 de agua dan solo 1 de O₂.', { luz: [2], nota: { 2: 'error' } }],
        ['El 4 hace bien su cuenta, pero arrastra el error anterior.', { luz: [3], nota: { 3: 'arrastra' } }],
      ], 'En «¿en qué paso está el error?», la respuesta es el primer paso que falla, aunque los siguientes cuadren.'),
      xpHaz('hoja', 'N₂ + 3H₂ → 2NH₃. Hay 6 moles de H₂ y nitrógeno de sobra. Subraya cuántos moles de NH₃ salen y por qué.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['6, porque sale lo mismo que entra.'], ['2, porque ese es el coeficiente.'], ['12, porque se multiplica 6 por 2.'], ['4, porque cada 3 de H₂ dan 2 de NH₃.']], pista: '6 moles de H₂ alcanzan para hacer la receta dos veces.' }, 'Receta doble: 6 de H₂ dan 4 de NH₃.')],
    cierre: 'El mol es un paquete; los coeficientes, la receta en moles; y el que se acaba primero decide.',
  });

  // Tres tubos (limón, agua, jabón) y sus tiras de tornasol; k: 1 limón, 2 jabón, 3 agua.
  const tornasol = (v, K) => {
    const k = v.k || 0;
    let s = X.gradilla(96, 166, [[0.6, 'aceite'], [0.6, 'agua'], [0.6, 'leche']]);
    [[200, 'limón', 1, '#e0473f'], [248, 'agua', 3, '#8d63b8'], [296, 'jabón', 2, '#3a64c9']].forEach(([x, et, desde, col]) => {
      s += `<rect x="${x - 7}" y="64" width="14" height="66" rx="1.5" fill="#efe6cf" stroke="#b9ab88" stroke-width=".7"/>`;
      if (k >= desde) s += `<rect x="${x - 7}" y="96" width="14" height="34" rx="1.5" fill="${col}"/>`;
      s += X.rot(x, 150, et);
    });
    return X.foto(s + (v.r ? X.rot(248, 34, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // pH mientras se agrega base (x de 0 a 20 mL): sube despacio, salta cerca de 10 mL y termina básico.
  const ph = x => 2 + 10 / (1 + Math.exp(-(x - 10) * 1.3));
  const curvaPH = (v, K) => {
    const X0 = 50, Y0 = 156, gx = x => X0 + x * 12.5, gy = p => Y0 - p * 9.6, x = Math.max(0, Math.min(20, v.x || 0));
    let h = K.l(X0, Y0, 310, Y0, 'lm') + K.l(X0, Y0, X0, 14, 'lm') + K.l(X0, gy(7), 310, gy(7), 'ls d') + K.t(X0 - 6, gy(7) + 4, '7', 's tm', 'end') + K.t(X0 - 6, gy(14) + 8, '14', 's tm', 'end') + K.t(X0 - 6, Y0 + 4, '0', 's tm', 'end') +
      K.t(180, Y0 + 18, 'base agregada (mL)', 's tm') + K.t(X0 + 4, 14, 'pH', 's tm', 'start');
    const pts = []; for (let i = 0; i <= 40; i++) { const xx = x * i / 40; pts.push([gx(xx), gy(ph(xx))]); }
    if (x > 0.05) h += K.pl(pts, 'la gr');
    h += K.c(gx(x), gy(ph(x)), 5, 'fA');
    return h + K.t(190, 196, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-reacciones-3', {
    conecta: 'icf-cn-reacciones-1',
    desde: [
      ['Desde cero: ácido, básico y neutro',
        xpMira('dibujo', 'Antes del número: hay sustancias **ácidas**, **básicas** y **neutras**. Se reconocen con un papel que cambia de color, el indicador.', { dib: tornasol, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de reacciones viste que al reaccionar aparecen sustancias nuevas.', {}],
          ['El limón y el vinagre saben agrios: son ácidos.', { k: 1, r: 'ácido: agrio' }],
          ['El jabón se siente resbaloso: es una base.', { k: 2, r: 'base: resbalosa' }],
          ['El agua pura no es ni lo uno ni lo otro: es neutra.', { k: 3, r: 'neutra' }],
          ['El papel tornasol avisa: rojo con ácido, azul con base.', { k: 3, r: 'indicador' }],
          ['Nunca se prueba con la lengua: para eso está el indicador.', { k: 3, r: 'sin probar' }],
        ], 'Ácido: agrio, como el limón. Base: resbalosa, como el jabón. Neutra: el agua pura. El indicador lo muestra.'),
        xpHaz('hoja', 'Pon al margen qué es cada sustancia según su tornasol.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['ácida', 'básica'], meta: [1, 0], paras: [['Agua con cal: el papel se pone azul.'], ['Jugo de naranja: el papel se pone rojo.']], pista: 'Alguna no va ahí: rojo es ácido; azul, básico.' }, 'Azul: básica. Rojo: ácida.')],
    ],
    despues: [
      ['Más difícil: la curva de una neutralización',
        xpMira('dibujo', 'Un paso más: una gráfica muestra cómo cambia el pH mientras se agrega una base. Mira dónde empieza, dónde salta y dónde termina.', { dib: curvaPH, v: { x: 0, t: '' }, alto: 206 }, [
          ['Un vaso con ácido: el pH empieza en 2.', { x: 0, t: 'empieza ácido' }],
          ['Se agrega base poco a poco: al principio casi no sube.', { x: 8, t: 'sube despacio' }],
          ['Cerca del punto neutro, unas gotas lo hacen saltar.', { x: 10, t: 'pH 7: neutro' }],
          ['Si se sigue echando base, pasa de 7 y queda básico.', { x: 20, t: 'se pasó: básico' }],
          ['Por eso se neutraliza gota a gota, midiendo.', { x: 20, t: 'gota a gota' }],
        ], 'Al neutralizar, el pH cambia poco, salta cerca de 7 y, si sobra base, termina básico.'),
        xpHaz('hoja', 'A un limpiador de pH 12 se le agrega vinagre gota a gota. Subraya cómo cambia el pH.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Sube hasta 14.'], ['Se queda en 12.'], ['Baja y, si sobra vinagre, pasa de 7 a ácido.']], pista: 'El vinagre es ácido: ¿hacia qué lado empuja?' }, 'Ahora va al revés: de básico a neutro y luego a ácido.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una hormiga pica y deja ácido en la piel. Hay leche de magnesia (pH 10), vinagre (pH 3), agua (pH 7) y limpiador (pH 13). ¿Qué conviene aplicar?', { letras: ['A', 'B', 'C', 'D'], paras: [['Vinagre, porque es un líquido que limpia.'], ['Agua, porque neutraliza cualquier cosa.'], ['Leche de magnesia, una base suave.'], ['Limpiador, porque es la base más fuerte.']] }, [
        ['Qué se pide: algo que neutralice un ácido sin dañar la piel.', {}],
        ['La A agrega más ácido: empeora.', { luz: [0], nota: { 0: 'más ácido' } }],
        ['La B confunde diluir con neutralizar.', { luz: [1], nota: { 1: 'diluye' } }],
        ['La D sí es una base, pero tan fuerte que quema.', { luz: [3], nota: { 3: 'demasiado' } }],
        ['La C es base y suave: neutraliza sin hacer daño.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Para neutralizar se usa lo contrario, pero suave: una opción puede ser cierta y aun así peligrosa.'),
      xpHaz('hoja', 'El agua de un acuario tiene pH 8 y los peces necesitan pH 7. Subraya la acción **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Agregar bicarbonato, que es básico.'], ['Agregar sal de cocina.'], ['Esperar a que el pH llegue solo a 7.'], ['Agregar poco a poco algo ácido y medir otra vez.']], pista: 'Está básica: ¿qué la mueve hacia 7 sin pasarse?' }, 'Para bajar el pH, un ácido en pequeñas cantidades, midiendo.')],
    cierre: 'Menos de 7, ácido; más de 7, básico; cada paso es por diez, y se neutraliza con lo contrario, despacio.',
  });
}
;
//#archivo js/explora-icf-cn-10.js
// Preicfes · Ciencias Naturales, mundo 10 «Ondas, Luz y Sonido» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Onda con n vueltas, amplitud A y fase g; un corcho en x = 170.
  const onda = (v, K) => { const y = x => 80 - v.A * Math.sin(2 * Math.PI * (v.n * (x - 24) / 292 - v.g)); return K.l(24, 80, 316, 80, 'lm') + K.pl(Array.from({ length: 121 }, (_, i) => { const x = 24 + 292 * i / 120; return [x, y(x)]; }), 'la gr') + K.f(v.k, K.c(170, y(170), 8, 'ff')) + K.t(170, 160, v.t, 'ta'); };
  // Espejo: llega a g de la normal y sale a s.
  const espejo = (v, K) => { const c = [170, 140]; return K.l(40, 140, 300, 140, 'gr') + K.f(v.nn, K.l(170, 20, 170, 140, 'lm d') + K.t(178, 26, 'normal', 's tm', 'start')) + K.l(...K.at(...c, 110, 90 + v.g), ...c, 'la gr') + K.f(v.s, K.l(...c, ...K.at(...c, 110, 90 - v.g), 'lg gr')) + K.t(170, 170, v.t, 'ta'); };
  // Aire arriba, agua abajo: entra a g, sale a r.
  const agua = (v, K) => { const c = [170, 90]; return K.r(20, 90, 300, 86, 'fa', 0) + K.l(170, 14, 170, 172, 'lm d') + K.l(...K.at(...c, 84, 90 + v.g), ...c, 'gr') + K.f(v.s, K.l(...c, ...K.at(...c, 84, 270 + v.r), 'lg gr')) + K.t(30, 24, 'aire', 's tm', 'start') + K.t(30, 168, 'agua', 's tm', 'start') + K.t(170, 196, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  // Sonido en el aire sobre una regla de 4 m (70 por metro): r rapidez, a/f frecuencia, m/l longitud, g avance, u mismo medio.
  const regla = (v, K) => {
    const L = v.l * 70, uno = x => Math.round(x * 10) / 10;
    const x0 = 40 + L * ((((0.25 + v.g) % 1) + 1) % 1);
    let h = `<g class="xv-vibra">${K.c(24, 80, 11, 'ff')}</g>` + VV.onda(40, 80, 280, 26, L, v.g, 'la gr') + VV.punto(180, 80 - 26 * Math.sin(2 * Math.PI * (140 / L - v.g)), 'fA', 5);
    h += K.l(40, 124, 320, 124, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(40 + 70 * k, 118, 40 + 70 * k, 130, 'lm') + K.t(40 + 70 * k, 144, `${k} m`, 's tm')).join('');
    h += K.f(v.r, VV.flecha(40, 20, 132, 20, 'la gr', { fluye: true }) + K.t(142, 25, 'rapidez', 's ta', 'start'));
    h += K.f(v.m, K.l(x0, 46, x0 + L, 46, 'lg') + K.l(x0, 41, x0, 52, 'lg') + K.l(x0 + L, 41, x0 + L, 52, 'lg') + K.t(x0 + L / 2, 40, `${uno(v.l)} m`, 's tg'));
    h += K.f(v.r, VV.chip(62, 172, '340 m/s', 'fa') + K.t(112, 177, '=', 'b')) + K.f(v.m, VV.chip(160, 172, `${uno(v.l)} m`, 'fg') + K.t(208, 177, '×', 'b')) +
      K.f(v.a, VV.chip(262, 172, `${Math.round(340 / v.l)} Hz`, 'ff'));
    return h + K.f(v.u, VV.chip(170, 210, 'mismo medio, misma rapidez', 'fa'));
  };
  // El eco: el pulso sale (t de 0 a 0.5), rebota en la pared y vuelve (hasta 1).
  const eco = (v, K) => {
    const ida = v.t <= 0.5, px = ida ? 58 + 456 * v.t : 286 - 456 * (v.t - 0.5);
    let h = VV.suelo(130, 14, 326) + K.c(34, 78, 10, 'fa') + K.l(34, 88, 34, 112) + K.l(34, 112, 24, 129) + K.l(34, 112, 44, 129) + K.l(34, 96, 48, 92) +
      K.r(300, 36, 24, 94, 'fc', 3) + [54, 74, 94, 114].map(y => K.l(300, y, 324, y, 'ls')).join('');
    if (v.t > 0.01) h += [12, 20, 28].map(r => (ida ? K.arc(px - 14, 98, r, -38, 38, 'la gr') : K.arc(px + 14, 98, r, 142, 218, 'lg gr'))).join('');
    h += K.t(170, 20, `t = ${(Math.round(v.t * 10) / 10).toFixed(1)} s`, 'b ta');
    h += K.f(v.r, VV.flecha(62, 50, 290, 50, 'la gr', { fluye: true }) + VV.flecha(290, 66, 62, 66, 'lg gr', { fluye: true }) + K.t(170, 154, 'recorrido: 340 m', 'tg'));
    h += K.f(v.i, K.t(176, 43, 'ida', 's ta') + K.t(176, 83, 'vuelta', 's tg'));
    h += K.f(v.d, K.cota(34, 168, 300, 168, 'distancia a la pared: 170 m', 'ta'));
    return h + K.f(v.b, VV.onda(44, 212, 96, 3, 24, v.b, 'la') + K.p([[66, 202], [118, 202], [106, 214], [78, 214]], 'fa') + K.l(92, 202, 92, 193) +
      [10, 19].map(r => K.arc(92, 216, r, 230, 310, 'lg gr')).join('') + K.t(92, 253, 'barcos', 's tm') +
      `<g class="xv-flota">${K.p([[240, 214], [214, 202], [224, 214], [218, 222], [234, 218]], 'fc') + K.p([[240, 214], [266, 202], [256, 214], [262, 222], [246, 218]], 'fc') + K.c(240, 215, 7, 'fc')}</g>` +
      [14, 22].map(r => K.arc(266, 218, r, -35, 35, 'lg gr')).join('') + K.t(246, 253, 'murciélagos', 's tm'));
  };

  xpLec('icf-cn-ondas-1', [
    ['Viaja la energía',
      xpMira('dibujo', 'Empecemos por la idea: la onda **viaja**; la materia **vibra** y se queda.', { dib: onda, v: { n: 3, A: 34, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['Una onda avanza por el agua.', { g: 1 }],
        ['Hay un corcho flotando.', { k: 1 }],
        ['Cuando pasa la cresta, sube.', { g: 1.25, t: 'sube y baja' }],
        ['Después baja, en el mismo sitio.', { g: 1.75 }],
        ['Lo que avanzó fue la energía.', { t: 'viaja la energía' }],
      ], 'Viaja la energía, no la materia.'),
      xpHaz('hoja', 'En un estadio, la gente hace «la ola» sin moverse de su puesto. Subraya lo que viaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las personas'], ['El movimiento que pasa de uno a otro'], ['Las sillas']], pista: '¿Alguien cambia de puesto?' }, 'La perturbación pasa; cada quien se queda.')],
    ['Medir una onda',
      xpMira('dibujo', 'Segunda idea: **amplitud**, **longitud** y **frecuencia** son medidas distintas.', { dib: onda, v: { n: 2, A: 20, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['De cresta a cresta: la longitud de onda.', { t: 'longitud: cresta a cresta' }],
        ['Si crece la altura, crece la amplitud.', { A: 46, t: 'más amplitud: más fuerte' }],
        ['Si hay más crestas, la longitud es menor.', { A: 30, n: 5, t: 'menos longitud' }],
        ['La frecuencia cuenta vibraciones por segundo.', { t: 'frecuencia en hertz' }],
        ['El periodo es lo que tarda una.', {}, '$T = \\tfrac{1}{f}$'],
      ], 'Altura, distancia y cuántas por segundo.'),
      xpHaz('fichas', 'Un punto vibra 30 veces en 6 s. Pon la frecuencia (Hz) y el periodo (s).', { slots: fila('frecuencia', 'periodo'), fichas: ['5', '0.2', '6', '30', '2'], meta: ['5', '0.2'], alto: 96, pista: 'Divide las vibraciones entre los segundos.' }, '$30 \\div 6 = 5$ Hz y $1 \\div 5 = 0.2$ s.')],
    ['La rapidez',
      xpMira('dibujo', 'Tercera idea: **rapidez = longitud por frecuencia**, y la pone el **medio**.', { dib: regla, v: { r: 0, a: 0, f: 170, m: 0, l: 2, g: 0, u: 0 }, alto: 230 }, [
        ['En el aire el sonido va a 340.', { r: 1, g: 1 }],
        ['Con 170 vibraciones por segundo…', { a: 1, g: 2 }],
        ['…cada onda mide dos metros.', { m: 1, g: 3 }, '$2 \\cdot 170 = 340$'],
        ['Con el doble de frecuencia mediría uno.', { f: 340, l: 1, g: 4 }, '$1 \\cdot 340 = 340$'],
        ['La rapidez no cambió: el medio es el mismo.', { u: 1, g: 5 }],
      ], 'Si una sube, la otra baja.'),
      xpHaz('fichas', 'Una ola viaja a 6 m/s con longitud de 3 m. Pon la frecuencia, y la longitud si la frecuencia sube a 6 Hz.', { slots: fila('frecuencia', 'nueva longitud'), fichas: ['2', '1', '18', '3', '6'], meta: ['2', '1'], alto: 96, pista: 'El producto debe dar 6.' }, '$3 \\cdot 2 = 6$ y $1 \\cdot 6 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En el mismo aire, un pito agudo y un tambor grave. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El pito llega primero'], ['El tambor llega primero'], ['Llegan a la vez, si suenan juntos y a igual distancia']], pista: '¿Quién pone la rapidez?' }, 'El medio pone la rapidez: es la misma.')],
  ], 'Energía, medidas y rapidez.');

  xpLec('icf-cn-ondas-2', [
    ['Rebotar',
      xpMira('dibujo', 'Empecemos por la idea: en la **reflexión** sale con el **mismo ángulo**.', { dib: espejo, v: { g: 30, nn: 0, s: 0, t: '' }, alto: 180 }, [
        ['Un rayo llega a un espejo.', {}],
        ['La normal es perpendicular al espejo.', { nn: 1 }],
        ['Sale al otro lado, con el mismo ángulo.', { s: 1, t: '30° y 30°' }],
        ['Si llega más inclinado, sale más inclinado.', { g: 60, t: '60° y 60°' }],
        ['Los ángulos se miden desde la normal.', {}],
      ], 'El ángulo que llega es igual al que sale.'),
      xpHaz('fichas', 'Un rayo llega a 25° de la normal. Pon el ángulo de salida y el que hay entre los dos rayos.', { slots: fila('sale', 'entre los dos'), fichas: ['25', '50', '65', '90', '130'], meta: ['25', '50'], alto: 96, pista: 'La normal está en medio de los dos.' }, '25° a cada lado: 50°.')],
    ['El eco',
      xpMira('dibujo', 'Segunda idea: el **eco** recorre **ida y vuelta**.', { dib: eco, v: { t: 0, r: 0, i: 0, d: 0, b: 0 }, alto: 260 }, [
        ['El eco vuelve en un segundo.', { t: 1 }],
        ['El sonido recorrió 340 metros.', { r: 1 }],
        ['Pero fue y volvió.', { i: 1 }],
        ['La pared está a la mitad.', { d: 1 }, '$340 \\div 2 = 170$'],
        ['Así miden los barcos y los murciélagos.', { b: 1 }],
      ], 'Recorrido entre dos.'),
      xpHaz('fichas', 'En el agua (1 500 m/s) el eco vuelve en 2 s. Pon el recorrido y la profundidad, en metros.', { slots: fila('recorrido', 'profundidad'), fichas: ['3 000', '1 500', '750', '6 000', '2'], meta: ['3 000', '1 500'], alto: 96, pista: 'Multiplica y después parte en dos.' }, '$1\\,500 \\cdot 2 = 3\\,000$; la mitad, 1 500.')],
    ['Doblarse',
      xpMira('dibujo', 'Tercera idea: en la **refracción** cambia la rapidez y, si entra inclinada, la **dirección**.', { dib: agua, v: { g: 50, r: 35, s: 0, t: '' }, alto: 206 }, [
        ['Un rayo llega inclinado al agua.', {}],
        ['En el agua va más despacio.', { t: 'más despacio' }],
        ['Por eso se acerca a la normal.', { s: 1, t: 'se acerca a la normal' }],
        ['Si llega derecho, no se desvía.', { g: 0, r: 0, t: 'derecho: sin desvío' }],
        ['Al salir al aire ocurre lo contrario.', { g: 50, r: 35, t: 'al salir, se aleja' }],
      ], 'Más despacio, se acerca; más rápido, se aleja.'),
      xpHaz('hoja', 'La luz sale inclinada de un diamante al aire, donde va más rápido. Subraya lo que hace.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Se aleja de la normal'], ['Se acerca a la normal'], ['Cambia de color']], pista: '¿Va más rápido o más despacio al salir?' }, 'Al ir más rápido se aleja de la normal.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué fenómeno hace posible cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['reflexión total', 'refracción', 'absorción'], meta: [1, 0, 2], paras: [['Una lupa que agranda'], ['La luz que viaja por una fibra óptica'], ['Un estudio de grabación con espumas, sin eco']], pista: 'Alguna no va ahí: ¿se dobla, rebota adentro o se queda?' }, 'Se dobla, rebota toda adentro y se queda en la espuma.')],
  ], 'Rebotar, volver y doblarse.');
}
;
//#archivo js/explora-icf-cn-10-pasos.js
// Preicfes · Ciencias Naturales, mundo 10 «Ondas, Luz y Sonido», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const r2 = x => Math.round(x * 100) / 100;

  // Un sonido de 500 Hz pasa del aire al agua, a escala: 0.68 m son 22 de largo y 3 m son 97 (spec 2026-11-30-explicaciones-vivas).
  const dosMedios = (v, K) => {
    const pts = [], fin = Math.min(320, v.fr), mod = x => ((x % 1) + 1) % 1;
    for (let x = 40; x <= fin + 0.01; x += x < 170 ? 1.5 : 3) {
      const u = x < 170 ? (x - 40) / 22 : 130 / 22 + (x - 170) / 97;
      pts.push([x, 82 - 24 * Math.sin(2 * Math.PI * (u - v.g))]);
    }
    const xa = 84 + 22 * mod(0.25 + v.g), xw = Math.min(223, 170 + 97 * mod(0.25 + v.g - 130 / 22));
    const cota = (x, w, rot, cx) => K.l(x, 122, x + w, 122, 'lg') + K.l(x, 117, x, 127, 'lg') + K.l(x + w, 117, x + w, 127, 'lg') + K.t(cx, 145, rot, 's tg');
    let h = K.r(170, 30, 160, 102, 'fa', 4) + K.t(105, 19, 'aire', 's tm') + K.t(250, 19, 'agua', 's ta') + VV.curva(pts, 'lg gr') +
      `<g class="xv-vibra">${K.p([[10, 72], [20, 72], [36, 58], [36, 106], [20, 92], [10, 92]], 'fc')}</g>`;
    h += K.f(v.p, `<circle class="xl lf gr xv-late" cx="24" cy="82" r="22"/>`);
    h += K.f(v.l, cota(xa, 22, '0.68 m', xa + 11) + cota(xw, 97, '3 m', xw + 48));
    h += K.f(v.a, VV.chip(105, 166, '500 Hz', 'ff')) + K.f(v.q, VV.chip(250, 166, '500 Hz', 'ff')) + K.f(v.p, K.t(177, 172, '=', 'b tf'));
    h += K.f(v.l, VV.chip(105, 198, '340 m/s', 'fa') + VV.chip(250, 198, '1 500 m/s', 'fa'));
    return h + K.f(v.s, VV.chip(170, 232, 'cambian v y λ; la f se queda', 'fg'));
  };

  // Una persona sacude una cuerda atada a un poste: la onda llega hasta f (0 a 1), amplitud A, fase g; una cinta roja en x = 200.
  const cuerda = (v, K) => {
    const A = v.A || 0, f = v.f || 0, g = v.g || 0, x0 = 50, x1 = 306, fr = x0 + f * (x1 - x0);
    const y = x => (x > fr ? 120 : 120 - A * Math.sin(2 * Math.PI * ((x - x0) / 86 - g)) * Math.min(1, (fr - x) / 30 + 0.2));
    const pts = Array.from({ length: 97 }, (_, i) => { const x = x0 + (x1 - x0) * i / 96; return `${r2(x)},${r2(y(x))}`; }).join(' ');
    const s = `<rect x="304" y="52" width="10" height="118" rx="2" fill="#7a5230"/><rect x="304" y="52" width="3" height="118" fill="#a5764a"/>` + X.persona(38, 170, 1, '#3f6fb5') +
      `<polyline points="${pts}" stroke="#000" stroke-opacity=".25" stroke-width="5" fill="none"/><polyline points="${pts}" stroke="#c9934f" stroke-width="3" fill="none"/>` +
      `<rect x="196" y="${r2(y(200) - 7)}" width="8" height="14" rx="2" fill="#e8434f" stroke="#a51f2a" stroke-width=".7"/>`;
    return X.foto(s + (v.r ? X.rot(170, 30, v.r, 'oscuro') : ''), 200, 'campo', 170);
  };

  xpAmplia('icf-cn-ondas-1', {
    conecta: 'icf-cn-energia-1',
    desde: [
      ['Desde cero: qué es una onda',
        xpMira('dibujo', 'Antes de medir: una **onda** es una perturbación que viaja y lleva energía de un lugar a otro. Mírala en una cuerda.', { dib: cuerda, v: { f: 0, A: 0, g: 0, r: '' }, alto: 200 }, [
          ['En la lección de energía viste que la energía pasa de una forma a otra.', {}],
          ['Sacude una cuerda atada a un poste: la mano sube y baja.', { f: 0.3, A: 22, g: 0.5, r: 'la mano vibra' }],
          ['La forma avanza hacia el poste: eso es una onda.', { f: 1, A: 22, g: 1.5, r: 'avanza la onda' }],
          ['La cinta roja solo sube y baja: no viaja con la onda.', { f: 1, A: 22, g: 2.5, r: 'la cuerda se queda' }],
          ['Lo más alto es la cresta y lo más bajo, el valle.', { f: 1, A: 22, g: 3, r: 'cresta y valle' }],
          ['La cuerda es el medio: el material por donde pasa la onda.', { f: 1, A: 22, g: 3.5, r: 'el medio: la cuerda' }],
        ], 'Onda: viaja la perturbación con su energía; el medio solo vibra en su sitio.'),
        xpHaz('hoja', 'Subraya qué es el **medio** de una onda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El material por donde pasa, como la cuerda o el aire.'], ['El punto más alto de la onda.'], ['La mitad de la cuerda.']], pista: 'El medio es lo que vibra para que la onda pueda pasar.' }, 'Cuerda, agua o aire: el medio.')],
    ],
    despues: [
      ['Más difícil: cuando la onda cambia de medio',
        xpMira('dibujo', 'Un paso más: si una onda pasa del aire al agua, algo se queda y algo cambia. Eso es justo lo que suelen preguntar.', { dib: dosMedios, v: { fr: 40, g: 0, a: 0, q: 0, p: 0, l: 0, s: 0 }, alto: 250 }, [
          ['Un parlante vibra 500 veces por segundo en el aire.', { fr: 170, g: 1, a: 1 }],
          ['El sonido entra al agua y sigue con 500 Hz.', { fr: 320, g: 2, q: 1 }],
          ['La frecuencia no cambia: la decide quien vibra.', { p: 1, g: 3 }],
          ['En el agua va más rápido, así que cada onda es más larga.', { l: 1, g: 4 }, '$3 \\cdot 500 = 1\\,500$'],
          ['Rapidez y longitud cambian juntas; la frecuencia se queda.', { s: 1, g: 5 }],
        ], 'Al cambiar de medio, la frecuencia se queda; cambian la rapidez y la longitud de onda.'),
        xpHaz('hoja', 'Una onda de 10 Hz pasa de una cuerda gruesa (2 m/s) a una delgada (6 m/s). Subraya su frecuencia en la delgada.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['10 Hz'], ['30 Hz'], ['3.3 Hz']], pista: 'La mano que vibra no cambió.' }, 'Sigue en 10 Hz; su longitud pasa de 0.2 m a 0.6 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el mismo aire, se duplica la frecuencia de un parlante. ¿Qué pasa con su sonido? Mira por qué cada opción falsa engaña.', { letras: ['A', 'B', 'C', 'D'], paras: [['La rapidez se duplica, porque vibra más rápido.'], ['La amplitud se duplica y suena más fuerte.'], ['La longitud se duplica, porque van juntas.'], ['La longitud de onda baja a la mitad y la rapidez no cambia.']] }, [
        ['Primero: el medio es el mismo, así que la rapidez es la misma.', {}],
        ['La A confunde vibrar más seguido con viajar más rápido.', { luz: [0], nota: { 0: 'confunde' } }],
        ['La B mezcla frecuencia con amplitud: el tono no es el volumen.', { luz: [1], nota: { 1: 'otra medida' } }],
        ['La C invierte: si una sube, la otra baja.', { luz: [2], nota: { 2: 'invierte' } }],
        ['La D: rapidez fija, frecuencia doble, longitud a la mitad.', { luz: [3], nota: { 3: 'sirve' } }, '$v = \\lambda \\cdot f$'],
      ], 'Con el mismo medio la rapidez no cambia: si la frecuencia sube, la longitud de onda baja.'),
      xpHaz('hoja', 'Un sonido se oye más fuerte, pero con el mismo tono. Subraya lo que **cambió**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La frecuencia.'], ['La rapidez en el aire.'], ['La amplitud.'], ['La longitud de onda.']], pista: 'El tono, agudo o grave, depende de la frecuencia. ¿Qué medida es el volumen?' }, 'Más fuerte es más amplitud; el tono sigue igual.')],
    cierre: 'La onda lleva energía; la frecuencia la pone quien vibra, la rapidez el medio, y $v = \\lambda f$.',
  });

  // Pecera con agua (superficie en y = 90). Un rayo de linterna llega a (150, 90): s lo dibuja, re rebota, w entra doblado,
  // nn la normal, d el camino que habría seguido sin doblarse.
  const pecera = (v, K) => {
    const rayo = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="#ff4b4b" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="#ff3030" stroke-width="2.2" stroke-linecap="round"/>`;
    const s0 = v.s || 0;
    let s = `<rect x="86" y="90" width="208" height="76" fill="url(#xlb-l-agua)" opacity=".75"/><rect x="86" y="60" width="208" height="106" fill="url(#xlb-vidrio)" stroke="#5d7684" stroke-width="1.6"/>` + X.pez(250, 136, 0.8);
    s += `<g transform="rotate(30 34 26)"><rect x="14" y="18" width="40" height="16" rx="4" fill="#2f3539"/><rect x="50" y="15" width="8" height="22" rx="2" fill="url(#xlb-metal)"/></g>`;
    if ((v.d || 0) > 0.01) s += `<line x1="150" y1="90" x2="278" y2="150" stroke="#9aa3a8" stroke-width="1.6" stroke-dasharray="4 4" opacity="${r2(v.d)}"/>`;
    if ((v.nn || 0) > 0.01) s += `<line x1="150" y1="40" x2="150" y2="164" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="5 4" opacity="${r2(v.nn)}"/>`;
    if (s0 > 0.01) s += rayo(52, 44, 52 + 98 * s0, 44 + 46 * s0);
    if ((v.re || 0) > 0.01) s += rayo(150, 90, 150 + 98 * v.re, 90 - 46 * v.re);
    if ((v.w || 0) > 0.01) s += rayo(150, 90, 150 + 63 * v.w, 90 + 68 * v.w);
    return X.foto(s + (v.r ? X.rot(246, 30, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // Del agua (abajo) al aire (arriba): un rayo sale de (60, 168) con ángulo g desde la normal; pasado el límite, rebota.
  const atrapa = (v, K) => {
    const g = v.g * Math.PI / 180, hx = 60 + 78 * Math.tan(g), hy = 90, sn = 1.33 * Math.sin(g), sale = sn < 1;
    let h = K.r(10, 90, 320, 86, 'fa', 0) + K.t(18, 22, 'aire', 's tm', 'start') + K.t(18, 166, 'agua', 's tm', 'start') + K.l(hx, 26, hx, 170, 'lm d') +
      K.l(60, 168, hx, hy, 'la gr');
    if (sale) { const r = Math.asin(sn); h += K.l(hx, hy, hx + 70 * Math.sin(r), hy - 70 * Math.cos(r), 'lg gr'); }
    else h += K.l(hx, hy, hx + 70 * Math.sin(g), hy + 70 * Math.cos(g), 'lg gr');
    return h + K.t(170, 190, v.t || (sale ? 'sale al aire' : 'no sale: rebota toda'), 'ta');
  };

  xpAmplia('icf-cn-ondas-2', {
    conecta: 'icf-cn-ondas-1',
    desde: [
      ['Desde cero: la luz cambia de camino',
        xpMira('dibujo', 'Antes de los ángulos: la luz va en línea recta hasta que llega a otro material. Ahí puede **rebotar**, **doblarse** o las dos.', { dib: pecera, v: { s: 0, re: 0, w: 0, nn: 0, d: 0, r: '' }, alto: 200 }, [
          ['En la lección anterior viste que la rapidez de una onda la pone el medio.', {}],
          ['La luz también es una onda, y viaja en línea recta.', { s: 1 }],
          ['Al llegar al agua, una parte rebota: es la reflexión.', { s: 1, re: 1, r: 'reflexión: rebota' }],
          ['Otra parte entra y se dobla: es la refracción.', { s: 1, re: 1, w: 1, r: 'refracción: se dobla' }],
          ['La normal es una línea imaginaria, perpendicular a la superficie.', { s: 1, re: 1, w: 1, nn: 1, r: 'la normal' }],
          ['Sin doblarse, la luz habría seguido la línea gris.', { s: 1, re: 1, w: 1, nn: 1, d: 1, r: 'se acercó a la normal' }],
        ], 'Reflexión: rebota. Refracción: entra a otro medio y se dobla. Los ángulos se miden desde la normal.'),
        xpHaz('hoja', 'Pon al margen qué le pasa a la luz en cada caso.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['reflexión', 'refracción'], meta: [1, 0], paras: [['El fondo de una piscina parece menos hondo.'], ['Ves tu cara en una vitrina oscura.']], pista: 'Alguna no va ahí: ¿la luz cambia de medio o se devuelve?' }, 'La piscina: refracción. La vitrina: reflexión.')],
    ],
    despues: [
      ['Más difícil: la luz atrapada',
        xpMira('dibujo', 'Un paso más: cuando la luz va del agua al aire, se aleja de la normal. Si está muy inclinada, pasa algo curioso: no sale.', { dib: atrapa, v: { g: 20, t: '' }, alto: 204 }, [
          ['Ahora la luz sale del agua hacia el aire, al revés que antes.', { g: 20, t: 'sale y se aleja de la normal' }],
          ['Con más inclinación, sale más tendida.', { g: 40, t: 'sale más tendida' }],
          ['Hay un ángulo límite, cerca de 49° en el agua: sale casi rasante.', { g: 48, t: 'casi rasante' }],
          ['Más inclinada que eso, no sale: rebota toda adentro.', { g: 60, t: 'reflexión total' }],
          ['Así viaja la luz por una fibra óptica, rebotando sin escaparse.', { g: 65, t: 'fibra óptica' }],
        ], 'Del agua al aire, pasado el ángulo límite, la luz no sale: se refleja toda. Así funciona la fibra óptica.'),
        xpHaz('dibujo', 'Arrastra el ángulo hasta que la luz quede **atrapada** en el agua.', { dib: atrapa, v: { g: 20, t: '' }, manijas: [{ k: 'g', min: 10, max: 70, paso: 5, et: 'ángulo con la normal' }], cumple: v => v.g >= 50, sol: { g: 60 }, alto: 250, pista: 'Inclínala más allá del ángulo límite, unos 49°.' }, 'Pasado el ángulo límite, rebota toda adentro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante mide en un espejo el ángulo con que llega la luz y con el que sale: 20° y 20°, 35° y 35°, 50° y 50°. ¿Qué concluye bien?', { letras: ['A', 'B', 'C', 'D'], paras: [['La luz se vuelve más lenta al tocar el espejo.'], ['Con más ángulo, la luz rebota con más fuerza.'], ['Pasa igual en el agua y en cualquier material.'], ['El ángulo de salida es igual al de llegada.']] }, [
        ['Mira solo lo que midió: dos ángulos en cada intento.', {}],
        ['La A habla de rapidez, que nadie midió.', { luz: [0], nota: { 0: 'sin dato' } }],
        ['La B inventa una «fuerza» del rebote.', { luz: [1], nota: { 1: 'sin dato' } }],
        ['La C generaliza a materiales que no se probaron.', { luz: [2], nota: { 2: 'generaliza' } }],
        ['La D dice justo lo que muestran los tres pares.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Una conclusión válida no va más allá de lo que se midió.'),
      xpHaz('hoja', 'Un delfín oye el eco de un pez 0.04 s después de chillar. En el agua el sonido va a 1 500 m/s. Subraya a qué distancia está el pez.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['60 m, porque 1 500 · 0.04.'], ['30 m, porque el sonido fue y volvió.'], ['37 500 m, porque 1 500 ÷ 0.04.'], ['15 m, porque es la cuarta parte.']], pista: 'El tiempo del eco cuenta la ida y la vuelta.' }, '$1\\,500 \\cdot 0.04 = 60$ m de recorrido: el pez está a 30 m.')],
    cierre: 'La luz rebota con el mismo ángulo, se dobla al cambiar de rapidez y, muy inclinada, queda atrapada.',
  });
}
;
//#archivo js/explora-icf-cn-11.js
// Preicfes · Ciencias Naturales, mundos 11 «Gases y Disoluciones» y 12 «Electricidad y Magnetismo» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const puntos = (K, x, y, w, h, n) => Array.from({ length: n }, (_, i) => K.c(x + 8 + ((i * 37) % 97) / 97 * (w - 16), y + 8 + ((i * 59) % 83) / 83 * (h - 16), 3.2, 'ff')).join('');
  // Émbolo con volumen w (0 a 1).
  const emb = (v, K) => { const w = 230 * v.w; return K.r(40, 30, 250, 76, 'fn', 4) + K.r(40, 30, w, 76, 'fa', 2) + puntos(K, 40, 30, w, 76, 18) + K.r(40 + w, 26, 10, 84, 'fk', 2) + K.t(170, 140, v.t, 'ta'); };
  const globo = (v, K) => K.c(170, 76, v.r, 'fa') + K.l(170, 76 + v.r, 170, 148, 'lm') + K.t(170, 168, v.t, 'ta');
  // Vaso con 16 granos de 1 g; n·5 son los litros (26 de alto cada uno): s señala el soluto, d marca los litros, c los cuenta,
  // o pone al lado un vaso pequeño con menos soluto y más concentrado.
  const vaso = (v, K) => {
    const litros = v.n * 5, alto = litros * 26;
    let h = K.r(70, 170 - alto, 100, alto, 'fa', 0) + K.pl([[70, 46], [70, 170], [170, 170], [170, 46]], 'gr') +
      Array.from({ length: 16 }, (_, i) => K.c(78 + ((i * 0.618 + 0.1) % 1) * 84, 170 - (i + 0.5) / 16 * alto, 2.8, 'fF')).join('') + K.t(120, 26, v.t, 'ta');
    for (let L = 1; L <= Math.floor(litros + 0.01); L++) {
      const y = 170 - 26 * L;
      h += K.f(v.d, K.l(70, y, 170, y, 'lm d') + K.t(62, y + 4, `${L} L`, 's tm', 'end') + K.t(178, y + 18, `${Math.round(16 / litros)} g`, 's tg', 'start'));
    }
    h += K.f(v.d, K.t(120, 196, `16 ÷ ${Math.round(litros)} = ${Math.round(160 / litros) / 10} g/L`, 'tg'));
    h += K.f(v.s, VV.chip(264, 92, 'soluto', 'ff') + VV.flecha(236, 104, 160, 146, 'lf gr', { fluye: true }));
    h += K.f(v.c, VV.chip(120, 222, 'soluto: 16 g, igual', 'ff'));
    return h + K.f(v.o, K.r(236, 148, 60, 22, 'fa', 0) + K.pl([[236, 124], [236, 170], [296, 170], [296, 124]], 'gr') +
      Array.from({ length: 8 }, (_, i) => K.c(242 + ((i * 0.618 + 0.1) % 1) * 48, 170 - (i + 0.5) / 8 * 22, 2.8, 'fF')).join('') +
      K.t(266, 114, '8 g en 0.5 L', 's') + K.t(266, 196, '16 g/L', 'tg'));
  };
  const pila = (K, x, y) => K.l(x - 10, y, x + 10, y, 'gr') + K.l(x - 5, y + 8, x + 5, y + 8, 'gr'), bom = (K, x, y, on) => K.c(x, y, 13, on > 0.5 ? 'ff' : 'fc') + K.l(x - 6, y - 6, x + 6, y + 6, 'lm') + K.l(x - 6, y + 6, x + 6, y - 6, 'lm');
  // Serie (p = 0) o paralelo (p = 1) con dos bombillos; a y b prendidos.
  const circ = (v, K) => (v.p < 0.5 ? K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + bom(K, 130, 24, v.a) + bom(K, 210, 24, v.b) : K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + K.l(170, 24, 170, 120, 'gr') + bom(K, 170, 72, v.a) + bom(K, 270, 72, v.b)) + pila(K, 70, 70) + K.t(170, 154, v.t, 'ta');
  const cargas = (v, K) => { const x = v.d / 2; return K.c(170 - x, 70, 20, v.s > 0 ? 'ff' : 'fa') + K.t(170 - x, 76, v.s > 0 ? '+' : '−', 'b') + K.c(170 + x, 70, 20, 'fa') + K.t(170 + x, 76, '−', 'b') + K.l(170 - x, 110, 170 - x + (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.l(170 + x, 110, 170 + x - (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.t(170, 148, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const r1 = x => Math.round(x * 10) / 10, clip = x => Math.max(0, Math.min(1, x));
  // Una llama con su punto más caliente, centrada en (x, y).
  const llama = (x, y, k = 1) => [['ff', k, 0], ['fg', k * 0.5, 4]].map(([t, e, b]) => {
    const X = a => Math.round((x + a * e) * 10) / 10, Y = a => Math.round((y + b + a * e) * 10) / 10;
    return `<path class="xf ${t}" d="M${X(0)} ${Y(-14)} Q${X(14)} ${Y(0)} ${X(8)} ${Y(8)} Q${X(0)} ${Y(13)} ${X(-8)} ${Y(8)} Q${X(-14)} ${Y(0)} ${X(0)} ${Y(-14)}Z"/>`;
  }).join('');
  // Circuito de 9 V: r resistencia (dientes), i corriente (electrones), o abierto, g avance de los electrones.
  const ohm = (v, K) => {
    const abierto = v.o > 0.5, pasa = v.i > 0.3 && !abierto, cable = pasa ? 'lg xv-fluye' : 'lm', n = Math.round(v.r);
    let z = [[270, 62]];
    for (let k = 0; k < n; k++) z.push([260, 62 + 66 * (k + 0.25) / n], [280, 62 + 66 * (k + 0.75) / n]);
    z.push([270, 128]);
    let h = K.pl([[70, 86], [70, 40], [270, 40], [270, 62]], cable) + K.pl(z, 'lf gr') + K.pl([[270, 128], [270, 150], [196, 150]], cable) +
      K.pl([[144, 150], [70, 150], [70, 100]], cable) + K.l(54, 86, 86, 86, 'gr') + K.l(61, 100, 79, 100, 'gr') +
      K.l(144, 150, abierto ? 188 : 196, abierto ? 128 : 150, 'gr') + K.c(144, 150, 3.5, 'fk') + K.c(196, 150, 3.5, 'fk');
    const punto = s => { const d = ((s % 620) + 620) % 620; return d < 200 ? [70 + d, 40] : d < 310 ? [270, 40 + d - 200] : d < 510 ? [270 - (d - 310), 150] : [70, 150 - (d - 510)]; };
    const quieto = Array.from({ length: 12 }, (_, k) => punto(k * 620 / 12 + 24)).filter(q => !(q[0] === 70 && q[1] > 78 && q[1] < 108) && !(q[1] === 150 && q[0] > 136 && q[0] < 204));
    if (abierto) h += K.f(v.o, quieto.map(q => K.c(q[0], q[1], 3.5, 'fM')).join(''));
    else for (let k = 0; k < Math.round(v.i * 4); k++) {
      const q = punto((k / Math.round(v.i * 4) + v.g) * 620);
      if (!(q[0] === 70 && q[1] > 78 && q[1] < 108)) h += K.c(q[0], q[1], 4, 'fG');
    }
    h += K.f(v.p, K.t(30, 99, '9 V', 'b tg')) + (n > 0 ? K.t(310, 101, `${n} Ω`, 'b tf') : '');
    h += K.f(v.c, VV.num(170, 100, abierto || n < 1 ? 0 : r1(9 / n), 'A', 'ta') + K.t(170, 122, 'corriente', 's tm'));
    return h + K.f(v.c, K.t(170, 184, abierto ? 'abierto: no pasa corriente' : n > 4 ? '9 V ÷ 6 Ω' : '9 V ÷ 3 Ω', abierto ? 'tf' : 'b'));
  };
  // Energía como área: potencia hacia arriba, horas hacia la derecha. El horno (600 W · 2 h) y 100 W durante 12 h.
  const area = (v, K) => {
    const E = VV.ejes(52, 190, 220, 130, { xmax: 12, ymax: 650, xp: 2, yp: 200, xl: 'horas', yl: 'W' }), w = E.px(v.t) - 52;
    let h = E.h + (v.p > 1 ? K.r(52, E.py(v.p), w, 190 - E.py(v.p), 'fa', 2) : '');
    h += K.f(v.k, K.r(52, E.py(500), w, 190 - E.py(500), 'fg', 2) + K.t(96, 134, '1 kWh', 'tg', 'start'));
    h += K.f(v.e, K.t(96, 96, '1 200 Wh', 'ta', 'start'));
    h += K.f(v.q, K.r(204, 40, 106, 58, 'fc', 8) + K.t(257, 60, 'recibo', 's tm') + K.t(257, 86, '1.2 kWh', 'b tg'));
    h += K.f(v.l, K.r(52, E.py(100), 220, 190 - E.py(100), 'ff', 2) + K.t(220, 162, '100 W · 12 h', 's tf') + K.t(220, 136, 'misma energía', 's tf'));
    return h + K.t(170, 20, v.r, 'ta');
  };
  // Imanes: se atraen o se repelen (g separación, f el de la derecha volteado), uno partido (m, k) y metales (j, h, q).
  const imanes = (v, K) => {
    const iman = (x, y, w, a, b, alto = 28) => K.r(x, y, w / 2, alto, a === 'N' ? 'ff' : 'fa', 3) + K.r(x + w / 2, y, w / 2, alto, b === 'N' ? 'ff' : 'fa', 3) +
      K.t(x + w / 4, y + alto / 2 + 5, a) + K.t(x + 3 * w / 4, y + alto / 2 + 5, b);
    const xd = 170 + v.g / 2, giro = Math.abs(1 - 2 * v.f);   // el de la derecha se voltea
    let h = iman(170 - v.g / 2 - 70, 14, 70, 'S', 'N') + (giro > 0.7 ? iman(xd + 35 * (1 - giro), 14, 70 * giro, v.f > 0.5 ? 'N' : 'S', v.f > 0.5 ? 'S' : 'N')
      : K.r(xd + 35 * (1 - giro), 14, Math.max(4, 70 * giro), 28, 'fc', 3));
    h += K.f(v.a * clip(1 - 2 * v.f), VV.flecha(70, 60, 126, 60, 'lg gr', { fluye: true }) + VV.flecha(270, 60, 214, 60, 'lg gr', { fluye: true }) + K.t(170, 64, 'se atraen', 's tg'));
    h += K.f(clip(2 * v.f - 1), VV.flecha(126, 60, 70, 60, 'lf gr', { fluye: true }) + VV.flecha(214, 60, 270, 60, 'lf gr', { fluye: true }) + K.t(170, 64, 'se repelen', 's tf'));
    h += K.f(v.m, v.k < 0.5 ? iman(100, 84, 140, 'N', 'S') : iman(100 - 52 * (v.k - 0.5), 84, 68, 'N', 'S') + iman(172 + 52 * (v.k - 0.5), 84, 68, 'N', 'S') +
      K.f(2 * v.k - 1, K.t(170, 130, 'dos imanes completos', 's tm')));
    const x = K.lerp(196, 118, v.h);
    h += K.f(v.j, iman(14, 168, 60, 'S', 'N') + VV.chip(x, 154, 'hierro', 'fg') + VV.chip(x, 181, 'níquel', 'fg') + VV.chip(x, 208, 'cobalto', 'fg') + K.t(118, 237, 'atrae', 's tg'));
    return h + K.f(v.q, VV.chip(270, 163, 'cobre', 'fc') + VV.chip(270, 195, 'aluminio', 'fc') + K.t(270, 237, 'no atrae', 's tm'));
  };
  // Ida: un clavo con corriente atrae (a, s clips). Vuelta: un imán que se mueve (m) prende un bombillo (b); g, el generador.
  const bobina = (v, K) => {
    const n = Math.round(v.n), fin = 118 + (n - 1) * 14, ac = v.c > 0.5 ? 'la xv-fluye' : 'lm';
    let h = K.r(80, 34, 10, 28, 'fc', 2) + K.r(90, 42, 150, 12, 'fc', 2) + K.p([[240, 42], [257, 48], [240, 54]], 'fc') +
      Array.from({ length: n }, (_, k) => K.l(110 + k * 14, 36, 118 + k * 14, 60, 'lg gr')).join('') +
      K.pl([[60, 84], [110, 84], [110, 60]], ac) + K.pl([[52, 84], [30, 84], [30, 24], [fin, 24], [fin, 36]], ac) + K.l(52, 74, 52, 94, 'gr') + K.l(60, 79, 60, 89, 'gr');
    [[276, 78, 252, 36], [300, 78, 258, 54], [264, 82, 262, 30], [292, 84, 270, 46]].forEach(([x0, y0, x1, y1], i) => {
      const f = i < 2 ? v.a : v.s;
      h += K.f(v.c, K.r(K.lerp(x0, x1, f), K.lerp(y0, y1, f), 9, 18, 'fn', 5));
    });
    h += K.f(v.c, K.t(298, 22, 'electroimán', 's tg')) + K.l(14, 108, 326, 108, 'ls');
    let abajo = Array.from({ length: 5 }, (_, k) => `<ellipse class="xl lg" cx="${184 + 8 * k}" cy="160" rx="7" ry="25"/>`).join('') +
      K.pl([[184, 185], [184, 200], [292, 200], [292, 173]], 'lm') + K.pl([[216, 135], [216, 124], [292, 124], [292, 147]], 'lm') +
      K.f(v.b, K.c(292, 160, 24, 'fg sn')) + K.c(292, 160, 13, 'fc') + K.f(v.b, K.c(292, 160, 13, 'fG'));
    const x = K.lerp(66, 156, v.m);
    // Mientras hay corriente, el imán va y viene: quieto no habría luz.
    abajo += K.f(1 - v.g, `<g class="xv-vaiven" style="--a:${v.b > 0.5 && v.q < 0.5 ? 16 : 0}px">` + K.r(x - 32, 150, 32, 20, 'fa', 2) + K.r(x, 150, 32, 20, 'ff', 2) + K.t(x - 16, 165, 'S', 's') + K.t(x + 16, 165, 'N', 's') + '</g>');
    abajo += K.f(v.b * (1 - v.g), VV.flecha(78, 190, 140, 190, 'la gr', { fluye: true }));
    abajo += K.f(1 - v.g, K.t(66, 130, 'inducción', 's tg')) + K.f(v.q * clip(1 - 2 * v.g), K.t(130, 228, 'imán quieto: no hay luz', 's tm'));
    abajo += K.f(v.g, K.l(98, 170, 180, 162, 'lm gr') + K.c(72, 172, 27, 'fn') +
      `<g class="xv-gira" style="--t:2s">${[0, 45, 90, 135].map(g => K.l(...K.at(72, 172, 26, g), ...K.at(72, 172, 26, g + 180), 'la')).join('')}</g>` +
      VV.particulas(34, 114, 40, 26, 6, { tono: 'fa', r: 3, t: 0.8, a: 10 }) + `<g class="xv-gira" style="--t:1.4s">${K.r(180, 154, 20, 12, 'ff', 2) + K.r(200, 154, 20, 12, 'fa', 2)}</g>` +
      K.f(clip(2 * v.g - 1), K.t(150, 228, 'generador de una represa', 's ta')));
    return h + K.f(v.i, abajo);
  };
  // Lata rígida: T en kelvin y P en atmósferas siguen la proporción 300 K → 2 atm; n partículas; f fuego.
  const lata = (v, K) => {
    const t = v.T < 375 ? 1.9 : v.T < 525 ? 1.3 : 0.8, alto = v.T / 600 * 106, P = 2 * (v.T / 300) * (v.n / 10);
    let h = K.r(145, 30, 30, 10, 'fk', 2) + K.r(90, 40, 140, 120, 'fc', 14) + `<rect class="xl gr" x="90" y="40" width="140" height="120" rx="14"/>` +
      VV.particulas(98, 48, 124, 104, 10, { tono: 'fa', r: 5, t, a: 22 }) + K.f((v.n - 10) / 5, VV.particulas(102, 52, 116, 96, 5, { tono: 'fa', r: 5, t, a: 22, semilla: 9 }));
    h += K.r(34, 42, 12, 118, 'fc', 6) + K.r(35, 158 - alto, 10, alto, 'ff sn', 4) + K.c(40, 168, 12, 'fF') + K.t(40, 28, `${Math.round(v.T)} K`, 's tf');
    h += K.l(230, 90, 252, 90, 'lm gr') + K.c(284, 90, 32, 'fc') + [1, 2, 3, 4].map(p => K.l(...K.at(284, 90, 27, 210 - p * 48), ...K.at(284, 90, 32, 210 - p * 48), 'lm')).join('') +
      K.l(284, 90, ...K.at(284, 90, 25, 210 - P * 48), 'lg gr') + K.c(284, 90, 3.5, 'fk') + K.t(284, 142, `${r1(P)} atm`, 'tg');
    h += K.f(v.l * (1 - v.e), K.t(160, 21, 'volumen fijo', 's tm'));
    h += K.f(v.f, `<g class="xv-late">${[122, 160, 198].map(x => llama(x, 178, 1.15)).join('')}</g>` + K.t(160, 210, '¡puede reventar!', 'tf'));
    return h + K.f(v.e, K.t(160, 212, 'P · V = n · R · T', 'b ta'));
  };
  // Dilución: 12 g de soluto; V litros (54 de alto cada uno).
  const diluye = (v, K) => {
    const alto = v.V * 54;
    let h = K.r(90, 200 - alto, 80, alto, 'fa', 0) + K.f(v.b, K.r(90, 38, 80, 108, 'fg', 0)) + K.pl([[90, 28], [90, 200], [170, 200], [170, 28]], 'gr');
    for (let L = 1; L <= 3; L++) h += K.l(82, 200 - 54 * L, 90, 200 - 54 * L, 'lm') + K.t(76, 204 - 54 * L, `${L} L`, 's tm', 'end') + K.f(v.p, K.t(178, 231 - 54 * L, '4 g', 's tg', 'start'));
    for (let i = 0; i < 12; i++) h += K.c(98 + ((i * 0.618) % 1) * 64, 200 - (i + 0.5) / 12 * alto, 3.5, 'fF');
    h += K.f(v.a, K.t(130, 19, `${r1(v.V)} L a ${r1(12 / v.V)} g/L`, 'ta') + K.t(130, 220, '12 g de soluto', 's tf'));
    h += K.f(v.m, VV.chip(272, 20, 'meta: 4 g/L', 'fg'));
    h += K.f(v.b, K.l(214, 40, 214, 143, 'lg') + K.l(209, 40, 219, 40, 'lg') + K.l(209, 143, 219, 143, 'lg') + K.t(224, 96, 'se agregan 2 L', 's tg', 'start') +
      K.l(214, 149, 214, 199, 'la') + K.l(209, 149, 219, 149, 'la') + K.l(209, 199, 219, 199, 'la') + K.t(224, 178, 'había 1 L', 's ta', 'start'));
    return h + K.f(v.f, VV.chip(262, 226, 'final: 3 L', 'ff'));
  };
  // Tres cambios en una disolución: evaporar (a), agregar soluto (b) y servir (c); m ppm; z la dosis con un cero de más.
  const tresCambios = (v, K) => {
    const vaso = (x, w) => K.pl([[x - w / 2, 50], [x - w / 2, 122], [x + w / 2, 122], [x + w / 2, 50]], 'gr');
    const sitio = (x, w, alto, i, n) => [x - w / 2 + 8 + ((i * 0.618 + 0.1) % 1) * (w - 16), 122 - (i + 0.5) / n * alto];
    let h = K.t(54, 18, 'evaporar', 's') + K.t(164, 18, 'agregar soluto', 's') + K.t(276, 18, 'servir', 's');
    const a = 60 - 30 * v.a;
    h += K.r(24, 122 - a, 60, a, 'fa', 0) + vaso(54, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(54, 60, a, i, 8), 3.5, 'fF')).join('') +
      K.f(v.a, VV.particulas(28, 24, 52, 34, 8, { tono: 'fa', r: 3, t: 1.1, a: 9 }));
    h += K.r(134, 62, 60, 60, 'fa', 0) + vaso(164, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(164, 60, 60, i, 8), 3.5, 'fF')).join('') +
      K.f(v.b, Array.from({ length: 8 }, (_, i) => K.c(142 + ((i * 0.618 + 0.55) % 1) * 44, K.lerp(32, 122 - (i + 0.95) / 8 * 60, v.b), 3.5, 'fF')).join(''));
    const c = 60 - 30 * v.c;
    h += K.r(222, 122 - c, 60, c, 'fa', 0) + vaso(252, 60) + K.f(v.c, K.r(290, 122 - 45 * v.c, 40, 45 * v.c, 'fa', 0) + K.pl([[290, 68], [290, 122], [330, 122], [330, 68]], 'gr'));
    for (let i = 0; i < 4; i++) {
      h += K.c(...sitio(252, 60, 30, i, 4), 3.5, 'fF');
      const de = [sitio(252, 60, 30, i + 4, 4)[0], sitio(252, 60, 30, i, 4)[1]], al = sitio(310, 40, 45, i, 4);
      h += K.c(K.lerp(de[0], al[0], v.c), K.lerp(de[1] - 30 * (1 - v.c), al[1], v.c), 3.5, 'fF');
    }
    h += K.f(v.a, VV.chip(54, 144, 'sube', 'ff')) + K.f(v.b, VV.chip(164, 144, 'sube', 'ff')) + K.f(v.c, VV.chip(276, 144, 'igual', 'fa'));
    h += K.f(v.m, VV.chip(170, 178, '1 ppm = 1 mg por kg', 'fg'));
    return h + K.f(v.z, VV.barra(60, 213, 220, 12, v.z * 0.1, 'fa', 'dosis indicada', '5 mg') + VV.barra(60, 244, 220, 12, v.z, 'ff', 'con un cero de más', '50 mg'));
  };

  xpLec('icf-cn-gases-1', [
    ['Boyle',
      xpMira('dibujo', 'Empecemos por la idea: con la **misma temperatura**, presión por volumen **no cambia**.', { dib: emb, v: { w: 1, t: '12 L a 1 atm' }, alto: 152 }, [
        ['El gas ocupa doce litros.', {}],
        ['Sus partículas chocan con las paredes.', {}],
        ['A la mitad, chocan el doble de seguido.', { w: 0.5, t: '6 L a 2 atm' }, '$12 \\cdot 1 = 6 \\cdot 2$'],
        ['A la cuarta parte, cuatro veces.', { w: 0.25, t: '3 L a 4 atm' }, '$3 \\cdot 4 = 12$'],
        ['El producto siempre es el mismo.', {}],
      ], 'Menos volumen, más presión.'),
      xpHaz('fichas', 'Un gas ocupa 10 L a 3 atm. Pon el producto y el volumen a 5 atm.', { slots: fila('producto', 'litros'), fichas: ['30', '6', '15', '50', '2'], meta: ['30', '6'], alto: 96, pista: 'Multiplica y después divide entre 5.' }, '$10 \\cdot 3 = 30$ y $30 \\div 5 = 6$.')],
    ['Charles',
      xpMira('dibujo', 'Segunda idea: con la **misma presión**, el volumen sigue a los **kelvin**.', { dib: globo, v: { r: 40, t: '200 K: 4 L' }, alto: 178 }, [
        ['Un globo a doscientos kelvin.', {}],
        ['Al calentarlo, sus partículas empujan más.', { r: 46, t: '300 K: 6 L' }, '$\\tfrac{4}{200} = \\tfrac{6}{300}$'],
        ['Con el doble de kelvin, el doble de volumen.', { r: 50, t: '400 K: 8 L' }],
        ['Para pasar de Celsius se suman 273.', {}, '$27 + 273 = 300$'],
        ['En Celsius la proporción no vale.', {}],
      ], 'Volumen y kelvin, en proporción.'),
      xpHaz('fichas', 'Pon 7 °C en kelvin, y el volumen de 5 L a 280 K si pasa a 560 K.', { slots: fila('kelvin', 'litros'), fichas: ['280', '10', '266', '2.5', '7'], meta: ['280', '10'], alto: 96, pista: 'Suma 273; los kelvin se duplican.' }, '$7 + 273 = 280$; el doble de 5 es 10.')],
    ['Recipiente rígido',
      xpMira('dibujo', 'Tercera idea: si el **volumen** no cambia, la **presión** sigue a los kelvin.', { dib: lata, v: { T: 300, P: 2, n: 10, f: 0, e: 0, l: 0 }, alto: 224 }, [
        ['La lata no puede crecer.', { l: 1 }],
        ['Con 1.5 veces los kelvin, 1.5 veces la presión.', { T: 450, P: 3 }, '$2 \\cdot 1.5 = 3$'],
        ['Por eso no se arroja al fuego.', { T: 600, P: 4, f: 1 }],
        ['Al inflar entran más partículas.', { T: 300, P: 3, n: 15, f: 0 }],
        ['Una sola ecuación lo reúne todo.', { e: 1 }],
      ], 'Mira qué queda fijo.'),
      xpHaz('hoja', 'Pon al margen qué queda fijo.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['el volumen', 'la temperatura'], meta: [1, 0], paras: [['Se empuja despacio una jeringa tapada'], ['Se calienta un tanque de acero cerrado']], pista: 'Alguna no va ahí: ¿cambia el tamaño o el calor?' }, 'Despacio, la temperatura no cambia; el acero no crece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una llanta a 2 atm y 300 K se calienta a 330 K sin cambiar de tamaño. Subraya su presión.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['1.8 atm'], ['2.2 atm'], ['32 atm']], pista: 'Los kelvin subieron un 10 %.' }, '$2 \\cdot 1.1 = 2.2$.')],
  ], 'Boyle, Charles y lo que queda fijo.');

  xpLec('icf-cn-gases-2', [
    ['Soluto y disolución',
      xpMira('dibujo', 'Empecemos por la idea: la concentración compara el **soluto** con la **disolución**.', { dib: vaso, v: { s: 0, n: 0.4, d: 0, c: 0, o: 0, t: '16 g en 2 L' }, alto: 238 }, [
        ['Los puntos son el soluto.', { s: 1 }],
        ['Dieciséis gramos en dos litros.', { s: 0, d: 1 }, '$16 \\div 2 = 8$ g/L'],
        ['Si hay más agua, están más separados.', { n: 0.8, t: '16 g en 4 L' }, '$16 \\div 4 = 4$ g/L'],
        ['El soluto es el mismo.', { c: 1 }],
        ['Mucho soluto no es lo mismo que concentrado.', { o: 1 }],
      ], 'Soluto entre disolución.'),
      xpHaz('fichas', 'Pon la concentración de 18 g en 3 L, y el porcentaje de 4 g en 80 g de disolución.', { slots: fila('g/L', '%'), fichas: ['6', '5', '54', '4', '20'], meta: ['6', '5'], alto: 96, pista: 'Divide en los dos casos.' }, '$18 \\div 3 = 6$ y $4 \\div 80 = 5\\%$.')],
    ['Diluir',
      xpMira('dibujo', 'Segunda idea: al **diluir**, concentración por volumen **no cambia**.', { dib: diluye, v: { V: 1, a: 0, m: 0, p: 0, b: 0, f: 0 }, alto: 244 }, [
        ['Un litro a doce gramos por litro.', { a: 1 }],
        ['Se quiere a cuatro gramos por litro.', { m: 1 }],
        ['Los doce gramos llenan tres litros.', { V: 3, p: 1 }, '$12 \\div 4 = 3$'],
        ['Se agregan dos, no tres.', { b: 1 }, '$3 - 1 = 2$'],
        ['Ojo: el volumen final no es lo agregado.', { f: 1 }],
      ], 'Gramos iguales; resta lo que ya había.'),
      xpHaz('fichas', '3 L a 8 g/L se llevan a 2 g/L. Pon el volumen final y el agua que se agrega.', { slots: fila('final (L)', 'agua (L)'), fichas: ['12', '9', '24', '8', '3'], meta: ['12', '9'], alto: 96, pista: 'Hay 24 g.' }, '$24 \\div 2 = 12$ y $12 - 3 = 9$.')],
    ['Otras cosas que se hacen',
      xpMira('dibujo', 'Tercera idea: **evaporar** concentra; **sacar** un poco no cambia nada.', { dib: tresCambios, v: { a: 0, b: 0, c: 0, m: 0, z: 0 }, alto: 260 }, [
        ['Menos agua, mismo soluto.', { a: 1 }],
        ['Más soluto, casi el mismo volumen.', { b: 1 }],
        ['Sale soluto y sale agua por igual.', { c: 1 }],
        ['Para cantidades mínimas: partes por millón.', { m: 1 }],
        ['En un remedio, un cero de más importa.', { z: 1 }],
      ], 'Pregunta qué salió y qué entró.'),
      xpHaz('hoja', 'De 1 L a 6 g/L se evapora medio litro de agua. Subraya la nueva concentración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['3 g/L'], ['6 g/L'], ['12 g/L']], pista: 'Los 6 g quedan en medio litro.' }, '$6 \\div 0.5 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un agua tiene 5 mg de cloro en 4 kg; lo permitido es hasta 2 ppm. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cumple: 1.25 ppm'], ['No cumple: 5 ppm'], ['No cumple: 20 ppm']], pista: 'Divide los miligramos entre los kilogramos.' }, '$5 \\div 4 = 1.25$.')],
  ], 'Soluto entre disolución, diluir y lo que cambia.');

  xpLec('icf-cn-electrico-1', [
    ['Ohm',
      xpMira('dibujo', 'Empecemos por la idea: **voltaje = corriente · resistencia**.', { dib: ohm, v: { p: 0, r: 0, i: 0, c: 0, o: 0, g: 0 }, alto: 196 }, [
        ['La pila empuja con nueve voltios.', { p: 1 }],
        ['La resistencia se opone: tres ohmios.', { r: 3 }],
        ['Entonces pasan tres amperios.', { i: 3, c: 1, g: 0.4 }, '$9 \\div 3 = 3$'],
        ['Con el doble de resistencia, la mitad.', { r: 6, i: 1.5, g: 0.6 }, '$9 \\div 6 = 1.5$'],
        ['Sin camino cerrado no pasa nada.', { o: 1, i: 0 }],
      ], 'Corriente es voltaje entre resistencia.'),
      xpHaz('fichas', 'Pon la corriente de 20 V en 5 Ω, y el voltaje que hace pasar 3 A por 7 Ω.', { slots: fila('corriente', 'voltaje'), fichas: ['4 A', '21 V', '100 A', '10 V', '2 A'], meta: ['4 A', '21 V'], alto: 96, pista: 'Divide en la primera y multiplica en la segunda.' }, '$20 \\div 5 = 4$ y $3 \\cdot 7 = 21$.')],
    ['Serie y paralelo',
      xpMira('dibujo', 'Segunda idea: en **serie** hay un camino; en **paralelo**, varios.', { dib: circ, v: { p: 0, a: 1, b: 1, t: 'en serie' }, alto: 164 }, [
        ['Dos bombillos en el mismo camino.', {}],
        ['Si uno se quema, se corta el camino.', { a: 0, b: 0, t: 'se apagan los dos' }],
        ['Ahora cada uno tiene el suyo.', { p: 1, a: 1, b: 1, t: 'en paralelo' }],
        ['Si uno se quema, el otro sigue.', { a: 0, t: 'el otro sigue' }],
        ['En serie se suman las resistencias.', {}, '$4 + 6 = 10$ Ω'],
      ], 'Serie: un camino. Paralelo: varios.'),
      xpHaz('fichas', '6 V en paralelo a dos resistencias de 3 Ω. Pon la corriente de cada rama y la total.', { slots: fila('cada rama', 'total'), fichas: ['2 A', '4 A', '1 A', '6 A', '3 A'], meta: ['2 A', '4 A'], alto: 96, pista: 'Cada una recibe los 6 V.' }, '$6 \\div 3 = 2$ y $2 + 2 = 4$.')],
    ['Potencia',
      xpMira('dibujo', 'Tercera idea: **potencia = voltaje · corriente**; la energía es potencia por **tiempo**.', { dib: area, v: { p: 0, t: 0.35, e: 0, k: 0, q: 0, l: 0, r: '' }, alto: 228 }, [
        ['Un horno pequeño usa esto.', { p: 600, r: '120 V · 5 A = 600 W' }],
        ['En dos horas gasta esta energía.', { t: 2, e: 1, r: '600 W · 2 h = 1 200 Wh' }],
        ['Mil vatios hora son un kilovatio hora.', { k: 1, r: '1 000 Wh = 1 kWh' }],
        ['Eso se paga en el recibo.', { q: 1, r: 'recibo: se cobran kWh' }],
        ['Poca potencia por mucho tiempo también suma.', { l: 1, r: '100 W · 12 h = 1 200 Wh' }],
      ], 'Vatios por horas.'),
      xpHaz('fichas', 'Un televisor de 80 W encendido 5 h. Pon los Wh y los kWh.', { slots: fila('Wh', 'kWh'), fichas: ['400', '0.4', '16', '4', '40'], meta: ['400', '0.4'], alto: 96, pista: 'Multiplica y después divide entre mil.' }, '$80 \\cdot 5 = 400$ Wh.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En serie, 12 V con 2 Ω y 4 Ω. Subraya el voltaje de la resistencia de **4 Ω**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 V'], ['8 V'], ['4 V']], pista: 'Halla primero la corriente.' }, '$12 \\div 6 = 2$ A y $2 \\cdot 4 = 8$ V.')],
  ], 'Ohm, caminos y vatios por horas.');

  xpLec('icf-cn-electrico-2', [
    ['Cargas',
      xpMira('dibujo', 'Empecemos por la idea: iguales se **repelen**, distintas se **atraen**; y la **distancia** importa mucho.', { dib: cargas, v: { d: 160, s: -1, f: 9, t: '' }, alto: 158 }, [
        ['Dos cargas negativas se repelen.', { t: 'iguales: se repelen' }],
        ['Una positiva y una negativa se atraen.', { s: 1, t: 'distintas: se atraen' }],
        ['Al acercarse, la fuerza crece.', { d: 80, f: 36, t: 'a la mitad: 4 veces más' }],
        ['Al alejarse, baja con el cuadrado.', { d: 200, f: 5.8, t: 'más lejos, menos' }],
        ['La carga no se crea: pasa de un cuerpo a otro.', {}],
      ], 'Al doble de lejos, la cuarta parte.'),
      xpHaz('fichas', 'Dos cargas se atraen con fuerza 100. Pon la fuerza al doble de distancia y con una carga tres veces mayor.', { slots: fila('doble distancia', 'carga · 3'), fichas: ['25', '300', '50', '900', '200'], meta: ['25', '300'], alto: 96, pista: 'La distancia, al cuadrado; la carga, no.' }, '$100 \\div 4 = 25$ y $100 \\cdot 3 = 300$.')],
    ['Imanes',
      xpMira('dibujo', 'Segunda idea: todo imán tiene **dos polos**, aunque se parta.', { dib: imanes, v: { g: 70, a: 0, f: 0, m: 0, k: 0, j: 0, h: 0, q: 0 }, alto: 244 }, [
        ['Los polos distintos se buscan.', { g: 4, a: 1 }],
        ['Polos iguales se rechazan.', { f: 1, g: 110 }],
        ['Al partirlo salen dos imanes completos.', { m: 1, k: 1 }],
        ['Atrae solo algunos metales.', { j: 1, h: 1 }],
        ['Y deja quietos a otros.', { q: 1 }],
      ], 'Dos polos, siempre.'),
      xpHaz('hoja', 'Subraya lo que un imán **sí** atrae.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Alambre de cobre'], ['Papel de aluminio'], ['Puntilla de hierro']], pista: 'No atrae todos los metales.' }, 'El hierro sí; cobre y aluminio, no.')],
    ['De ida y vuelta',
      xpMira('dibujo', 'Tercera idea: la **corriente** produce magnetismo y el **imán que se mueve**, corriente.', { dib: bobina, v: { c: 0, n: 4, a: 0, s: 0, i: 0, m: 0, b: 0, q: 0, g: 0 }, alto: 238 }, [
        ['Con corriente, el clavo atrae.', { c: 1, a: 1 }],
        ['Con más vueltas de cable es más fuerte.', { n: 8, s: 1 }],
        ['Al mover el imán aparece corriente.', { i: 1, m: 1, b: 1 }],
        ['Si se queda quieto, no.', { b: 0, q: 1 }],
        ['Así se produce casi toda la electricidad.', { g: 1, b: 1 }],
      ], 'Ida: electroimán. Vuelta: inducción.'),
      xpHaz('hoja', 'Pon al margen qué ocurre.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['inducción', 'electroimán'], meta: [1, 0], paras: [['Una cerradura que se abre con un botón y corriente'], ['Una bicicleta cuya rueda mueve un imán y prende una luz']], pista: 'Alguna no va ahí: ¿entra corriente o sale corriente?' }, 'La cerradura recibe corriente; la bicicleta la produce.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un imán quieto dentro de una bobina no prende la luz. Subraya qué hay que hacer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Mover el imán'], ['Enfriar la bobina'], ['Pintar el imán']], pista: 'La corriente aparece con un cambio.' }, 'Al moverlo aparece corriente.')],
  ], 'Cargas, polos, y de ida y vuelta.');
}
;
//#archivo js/explora-icf-cn-11-pasos.js
// Preicfes · Ciencias Naturales, mundos 11 «Gases y Disoluciones» y 12 «Electricidad y Magnetismo», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo
// pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const r2 = x => Math.round(x * 100) / 100;

  // Tres circuitos con bombillos iguales: uno, dos en serie y dos en paralelo (spec 2026-11-30-explicaciones-vivas).
  const brillo = (v, K) => {
    const luz = (x, y, b) => K.f(b, K.c(x, y, 20, 'fg sn')) + K.c(x, y, 11, 'fc') + K.f(b, K.c(x, y, 11, 'fG'));
    const caja = (c, tit) => K.t(c, 18, tit, 's') + K.pl([[c - 4, 120], [c - 40, 120], [c - 40, 54], [c + 40, 54], [c + 40, 120], [c + 4, 120]], 'lm') +
      K.l(c - 4, 110, c - 4, 130, 'gr') + K.l(c + 4, 114, c + 4, 126, 'gr');
    const barra = (c, f, rot) => VV.barra(c - 36, 152, 72, 12, f, 'fa', 'corriente') + K.t(c, 182, rot, 's ta');
    let h = caja(60, 'un bombillo') + luz(60, 54, v.a) + K.f(v.a, barra(60, 0.5, 'la normal'));
    h += K.f(v.b, caja(170, 'serie') + luz(150, 54, v.b * 0.38) + luz(190, 54, v.b * 0.38) + barra(170, 0.25, 'la mitad'));
    h += K.f(v.c, caja(280, 'paralelo') + K.l(240, 88, 320, 88, 'lm') + luz(280, 54, v.c) + luz(280, 88, v.c));
    h += K.f(v.w, K.t(307, 48, 'V', 's tg') + K.t(307, 82, 'V', 's tg')) + K.f(v.d, barra(280, 1, 'el doble'));
    return h + K.f(v.h, `<rect class="xl lg gr xv-late" x="232" y="28" width="96" height="108" rx="12"/>` + VV.chip(170, 214, 'en las casas: en paralelo', 'fg'));
  };
  // La brújula y la Tierra: a el ángulo de la aguja, q polos que se atraen, e el imán de la Tierra, k un imán que se acerca.
  const brujula = (v, K) => {
    const c = [86, 104], A = (r, g) => K.at(c[0], c[1], r, g), pn = K.at(...A(24, v.a), 13, v.a + 90);
    let h = K.c(256, 116, 62, 'fo') + K.t(256, 46, 'norte geográfico', 's tm') + K.c(c[0], c[1], 44, 'fc') +
      [0, 90, 180, 270].map(g => K.l(...A(39, g), ...A(44, g), 'lm')).join('') +
      K.p([A(37, v.a), A(7, v.a + 90), A(7, v.a - 90)], 'fF') + K.p([A(37, v.a + 180), A(7, v.a + 90), A(7, v.a - 90)], 'fA') + K.c(c[0], c[1], 3, 'fk') + K.t(pn[0], pn[1] + 4, 'N', 's tf');
    h += K.f(v.n, VV.flecha(86, 56, 86, 40, 'lg gr', { fluye: true }) + K.t(86, 32, 'al norte', 's tg'));
    h += K.f(v.q, VV.chip(222, 205, 'N', 'ff') + VV.chip(290, 205, 'S', 'fa') + VV.flecha(238, 205, 251, 205, 'lg gr') + VV.flecha(274, 205, 261, 205, 'lg gr') + K.t(256, 234, 'se atraen', 's tg'));
    h += K.f(v.e, K.r(243, 70, 26, 46, 'fa', 3) + K.r(243, 116, 26, 46, 'ff', 3) + K.t(256, 97, 'S') + K.t(256, 144, 'N') + K.t(256, 22, 'aquí: polo S magnético', 's ta'));
    const y = K.lerp(184, 158, v.k);
    return h + K.f(v.k, K.r(75, y, 22, 28, 'fa', 3) + K.r(75, y + 28, 22, 28, 'ff', 3) + K.t(86, y + 19, 'S', 's') + K.t(86, y + 47, 'N', 's'));
  };
  // Mezclar: 1 L a 10 g/L y 1 L a 4 g/L caen en un solo recipiente (m); r la recta de concentraciones; s la suma tachada.
  const mezcla = (v, K) => {
    const vaso = (x, w, y, alto) => K.pl([[x - w / 2, y - alto], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y - alto]], 'gr');
    const baja = 50 * (1 - v.m);
    let h = K.t(70, 17, '1 L a 10 g/L', 's ta') + K.t(270, 17, '1 L a 4 g/L', 's tg') + K.r(40, 82 - baja, 60, baja, 'fa', 0) + K.r(240, 82 - baja, 60, baja, 'fg', 0) +
      vaso(70, 60, 82, 56) + vaso(270, 60, 82, 56) + K.r(110, 178 - 50 * v.m, 120, 50 * v.m, 'fa', 0) + vaso(170, 120, 178, 62);
    for (let i = 0; i < 14; i++) {
      const izq = i < 10, n = izq ? i : i - 10, tot = izq ? 10 : 4;
      const x0 = (izq ? 70 : 270) - 22 + ((n * 0.618 + 0.1) % 1) * 44, y0 = 82 - (n + 0.5) / tot * 50;
      const j = (i * 5) % 14, x1 = 118 + ((j * 0.618 + 0.1) % 1) * 104, y1 = 178 - (j + 0.5) / 14 * 50;
      h += K.c(K.lerp(x0, x1, v.m), K.lerp(y0, y1, v.m), 3.2, izq ? 'fA' : 'fG');
    }
    h += K.f(v.a, K.t(70, 100, '10 g', 's ta') + K.t(270, 100, '4 g', 's tg')) + K.f(v.m, K.t(170, 199, v.l > 0.5 ? '14 g en 2 L' : '14 g', 'b'));
    const px = c => 30 + c * 20;
    h += K.f(v.r, K.l(30, 228, 316, 228, 'lm') + [0, 4, 7, 10, 14].map(c => K.l(px(c), 224, px(c), 232, 'lm') + K.t(px(c), 247, c, 's tm')).join('') +
      K.c(px(4), 228, 5, 'fG') + K.c(px(10), 228, 5, 'fA') + VV.punto(px(7), 228, 'fF', 6) + K.t(170, 216, 'mezcla: 7 g/L', 's tf'));
    return h + K.f(v.s, K.l(303, 221, 317, 235, 'lf gr') + K.l(303, 235, 317, 221, 'lf gr') + K.t(326, 214, '14: no', 's tf', 'end'));
  };

  // Balón con partículas adentro (n: más partículas, p: más inflado, c: choques marcados) y un inflador.
  const balon = (v, K) => {
    const p = v.p || 0, R = 34 + p * 10, cx = 210, cy = 128 - p * 6, n = 8 + Math.round((v.n || 0) * 10);
    let s = `<rect x="58" y="96" width="22" height="70" rx="4" fill="url(#xlb-metal)" stroke="#4d565c"/><rect x="66" y="70" width="6" height="28" fill="#5b646a"/><rect x="50" y="64" width="38" height="8" rx="3" fill="#2f3539"/><rect x="50" y="162" width="38" height="6" rx="2" fill="#2f3539"/>` +
      `<path d="M80 150 C120 160 140 150 ${cx - R + 2} ${r2(cy + 10)}" stroke="#2f3539" stroke-width="3" fill="none"/>` +
      `<circle cx="${cx}" cy="${r2(cy)}" r="${r2(R)}" fill="#f7f7f5" stroke="#5b646a" stroke-width="1.5"/>`;
    [[0, 0], [-0.55, -0.45], [0.55, -0.45], [-0.6, 0.5], [0.6, 0.5]].forEach(([a, b]) => { const x = cx + a * R, y = cy + b * R, q = R * 0.2; s += `<path d="M${r2(x)} ${r2(y - q)} L${r2(x + q)} ${r2(y - q * 0.3)} L${r2(x + q * 0.6)} ${r2(y + q * 0.8)} L${r2(x - q * 0.6)} ${r2(y + q * 0.8)} L${r2(x - q)} ${r2(y - q * 0.3)}Z" fill="#2b2f33" opacity=".85"/>`; });
    for (let i = 0; i < n; i++) { const a = i * 2.4, d = R * 0.78 * Math.sqrt((i + 0.5) / n); s += `<circle cx="${r2(cx + d * Math.cos(a))}" cy="${r2(cy + d * Math.sin(a))}" r="3.4" fill="#3a6fd6" stroke="#fff" stroke-width=".8"/>`; }
    if ((v.c || 0) > 0.5) [30, 110, 200, 290].forEach(g => { const a = g * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); s += `<circle cx="${r2(x)}" cy="${r2(y)}" r="5" fill="none" stroke="#ff9b1a" stroke-width="2"/>`; });
    return X.foto(s + (v.r ? X.rot(190, 30, v.r, 'oscuro') : ''), 200, 'campo', 172);
  };
  // Presión contra volumen a temperatura fija: n puntos, c la curva P = 12 / V, mal la recta que no sirve.
  const PV = [[12, 1], [6, 2], [3, 4], [2, 6]];
  const hiper = (v, K) => {
    const X0 = 50, Y0 = 156, gx = V => X0 + V * 20, gy = P => Y0 - P * 20;
    let h = K.l(X0, Y0, 320, Y0, 'lm') + K.l(X0, Y0, X0, 14, 'lm') + K.t(X0 + 8, Y0 - 6, 'volumen (L)', 's tm', 'start') + K.t(X0 + 4, 16, 'presión (atm)', 's tm', 'start');
    [2, 6, 12].forEach(V => { h += K.t(gx(V), Y0 + 14, V, 's tm'); }); [1, 2, 4, 6].forEach(P => { h += K.t(X0 - 6, gy(P) + 4, P, 's tm', 'end'); });
    if ((v.c || 0) > 0.01) h += K.f(v.c, K.pl(Array.from({ length: 41 }, (_, i) => { const V = 1.8 + i * 11.2 / 40; return [gx(V), gy(12 / V)]; }), 'la gr'));
    if ((v.mal || 0) > 0.01) h += K.f(v.mal, K.l(gx(2), gy(6), gx(12), gy(1), 'lf d'));
    PV.slice(0, Math.round(v.n || 0)).forEach(([V, P]) => { h += K.c(gx(V), gy(P), 5, 'fA'); });
    return h + K.t(185, 192, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-gases-1', {
    conecta: 'icf-cn-energia-2',
    desde: [
      ['Desde cero: qué es un gas',
        xpMira('dibujo', 'Antes de las leyes: un **gas** es un montón de partículas sueltas. Tres medidas lo describen: presión, volumen y temperatura.', { dib: balon, v: { p: 0, n: 0, c: 0, r: '' }, alto: 200 }, [
          ['En la lección de calor viste que el calor pasa de lo caliente a lo frío.', {}],
          ['Un gas son partículas sueltas que vuelan y chocan sin parar.', { r: 'partículas sueltas' }],
          ['Al chocar con la pared del balón la empujan: eso es la presión.', { c: 1, r: 'presión: empuje de los choques' }],
          ['Con el inflador entran más partículas: más choques, más presión.', { c: 1, n: 1, p: 1, r: 'más partículas, más presión' }],
          ['El volumen es el espacio que ocupa el gas: se mide en litros.', { c: 1, n: 1, p: 1, r: 'volumen: litros' }],
          ['Calentar las hace ir más rápido; en gases se usa kelvin: 0 °C son 273 K.', { c: 1, n: 1, p: 1, r: 'temperatura: kelvin' }],
        ], 'Presión: empuje de los choques. Volumen: espacio que ocupa. Temperatura: qué tan rápido se mueven, en kelvin.'),
        xpHaz('hoja', 'Subraya qué es la **presión** de un gas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El empuje de sus partículas al chocar con las paredes.'], ['El color del gas.'], ['Lo que pesa el recipiente.']], pista: 'Piensa en lo que hacen las partículas contra la pared del balón.' }, 'Choques contra la pared: presión.')],
    ],
    despues: [
      ['Más difícil: la gráfica de Boyle',
        xpMira('dibujo', 'Un paso más: te preguntan **cuál gráfica** representa la ley de Boyle. Mira la forma, no solo si sube o baja.', { dib: hiper, v: { n: 0, c: 0, mal: 0, t: '' }, alto: 198 }, [
          ['Con la temperatura fija, se mide la presión para varios volúmenes.', { n: 1, t: '12 L: 1 atm' }],
          ['Con la mitad del volumen, el doble de presión.', { n: 2, t: '6 L: 2 atm' }],
          ['Con 3 L, 4 atm; con 2 L, 6 atm.', { n: 4, t: 'P · V = 12 siempre' }],
          ['Los puntos no forman una recta: forman una curva que baja cada vez más despacio.', { n: 4, c: 1, t: 'curva, no recta' }],
          ['La recta es la trampa: no pasa por todos los puntos.', { n: 4, c: 1, mal: 1, t: 'la recta no sirve' }],
        ], 'Presión contra volumen da una curva que baja cada vez más despacio: el producto siempre es el mismo.'),
        xpHaz('hoja', 'Con la temperatura fija, subraya la forma de la gráfica de presión contra volumen.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Una recta que sube.'], ['Una recta horizontal.'], ['Una curva que baja cada vez más despacio.']], pista: 'Si el volumen se duplica, la presión se va a la mitad: ¿eso es una recta?' }, 'Curva que baja: es una relación inversa.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lata cerrada de aerosol está a 27 °C y 3 atm. Se calienta a 54 °C. ¿Su presión se duplica? Mira las opciones «Sí/No, porque…».', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque la temperatura se duplicó.'], ['Sí, porque el gas se expande el doble.'], ['No, porque la lata impide que cambie la presión.'], ['No: de 300 K a 327 K sube solo un 9 %, a unos 3.27 atm.']] }, [
        ['Decide primero con tu cuenta, en kelvin: 300 K y 327 K.', {}, '$27 + 273 = 300$'],
        ['La A usa Celsius: 54 no es el doble en kelvin.', { luz: [0], nota: { 0: 'en Celsius' } }],
        ['La B habla de expandirse, pero la lata es rígida.', { luz: [1], nota: { 1: 'no crece' } }],
        ['La C dice No con una razón falsa: la presión sí cambia.', { luz: [2], nota: { 2: 'razón falsa' } }],
        ['La D: la presión sigue a los kelvin, un 9 % más.', { luz: [3], nota: { 3: 'sirve' } }, '$3 \\cdot 1.09 \\approx 3.27$'],
      ], 'Con gases, pasa siempre a kelvin antes de comparar; luego revisa que la razón también sea cierta.'),
      xpHaz('hoja', 'Una bomba de bicicleta tapada tiene 300 mL de aire a 1 atm. Se empuja hasta 75 mL sin cambiar la temperatura. Subraya su presión.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['0.25 atm, porque el volumen bajó.'], ['225 atm, porque 300 − 75.'], ['1 atm, porque el aire es el mismo.'], ['4 atm, porque el volumen bajó a la cuarta parte.']], pista: 'Presión por volumen no cambia: ¿cuántas veces más pequeño quedó?' }, '$300 \\div 75 = 4$: cuatro veces la presión.')],
    cierre: 'Presión, volumen y temperatura en kelvin: mira qué queda fijo y cómo se mueven los otros dos.',
  });

  // Dos vasos de agua y panela: k 1 los bloques arriba (1 y 3), k 2 ya disueltos (claro y oscuro).
  const bloque = (x, y) => `<path d="M${x - 11} ${y - 7} H${x + 11} L${x + 13} ${y + 7} H${x - 13}Z" fill="#8a5a22" stroke="#5a3712" stroke-width=".8"/><path d="M${x - 11} ${y - 7} H${x + 11} L${x + 9} ${y - 3} H${x - 9}Z" fill="#b07a3a"/>`;
  const panela = (v, K) => {
    const k = v.k || 0;
    let s = X.vaso(110, 168, 74, 96, 0.72, k >= 2 ? 'te' : 'agua') + X.vaso(240, 168, 74, 96, 0.72, k >= 2 ? 'cafe' : 'agua');
    if (k >= 1 && k < 2) s += bloque(110, 58) + bloque(226, 58) + bloque(254, 58) + bloque(240, 43);
    if (k >= 1) s += X.rot(110, 188, '1 bloque') + X.rot(240, 188, '3 bloques');
    return X.foto(s + (v.r ? X.rot(175, 20, v.r, 'oscuro') : ''), 200, 'mesa', 170);
  };

  xpAmplia('icf-cn-gases-2', {
    conecta: 'icf-cn-materia-3',
    desde: [
      ['Desde cero: soluto, solvente y disolución',
        xpMira('dibujo', 'Antes de las cuentas: una **disolución** es una mezcla pareja, como el agua de panela. Tiene dos partes con nombre propio.', { dib: panela, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de solubilidad viste que en el agua solo cabe hasta cierta cantidad.', {}],
          ['El agua es el solvente: lo que disuelve.', { r: 'solvente: el agua' }],
          ['La panela es el soluto: lo que se disuelve.', { k: 1, r: 'soluto: la panela' }],
          ['Al revolver queda una sola mezcla pareja: la disolución.', { k: 2, r: 'disolución' }],
          ['Con más panela en la misma agua, queda más concentrada.', { k: 2, r: 'más soluto, más concentrada' }],
          ['Concentración: cuánto soluto hay en cada porción de disolución.', { k: 2, r: 'soluto por porción' }],
        ], 'Solvente: el que disuelve. Soluto: lo disuelto. Concentración: cuánto soluto hay por cada porción.'),
        xpHaz('hoja', 'Pon al margen qué es cada cosa en un tinto con azúcar.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['soluto', 'solvente'], meta: [1, 0], paras: [['El agua del tinto'], ['El azúcar que se disuelve']], pista: 'Alguna no va ahí: ¿cuál disuelve y cuál se disuelve?' }, 'El agua disuelve; el azúcar se disuelve.')],
    ],
    despues: [
      ['Más difícil: mezclar dos disoluciones',
        xpMira('dibujo', 'Un paso más: si se juntan dos disoluciones, las concentraciones **no se suman**. Se suman los gramos y los litros.', { dib: mezcla, v: { a: 0, m: 0, l: 0, r: 0, s: 0 }, alto: 254 }, [
          ['Un litro a 10 g/L tiene 10 gramos; otro a 4 g/L, 4 gramos.', { a: 1 }],
          ['Juntos tienen 14 gramos de soluto.', { m: 1 }, '$10 + 4 = 14$'],
          ['Y entre los dos ocupan 2 litros.', { l: 1 }],
          ['La mezcla queda a 7 g/L, entre las dos.', { r: 1 }, '$14 \\div 2 = 7$'],
          ['La trampa es sumar: 14 g/L sería más que las dos.', { s: 1 }],
        ], 'Al mezclar: gramos con gramos, litros con litros. La concentración queda entre las dos.'),
        xpHaz('fichas', 'Se mezclan 2 L a 6 g/L con 2 L a 10 g/L. Pon los gramos totales y la concentración final.', { slots: fila('gramos', 'g/L'), fichas: ['32', '8', '16', '4', '12'], meta: ['32', '8'], alto: 96, pista: 'Cada una: concentración por litros. Luego divide entre los 4 L.' }, '$12 + 20 = 32$ g y $32 \\div 4 = 8$ g/L.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Tres vasos de jugo en polvo: P, 10 g en 200 mL; Q, 10 g en 500 mL; R, 30 g en 1 000 mL. ¿Cuál quedó **más concentrado**?', { letras: ['A', 'B', 'C', 'D'], paras: [['R, porque tiene más soluto.'], ['Q, porque tiene más agua que P.'], ['P y Q quedaron iguales, porque tienen 10 g.'], ['P, porque tiene más soluto en cada litro.']] }, [
        ['Pasa todo a la misma unidad: gramos por litro.', {}],
        ['P: 50 g/L. Q: 20 g/L. R: 30 g/L.', {}, '$10 \\div 0.2 = 50$'],
        ['La A mira el total, no la proporción.', { luz: [0], nota: { 0: 'total' } }],
        ['La C olvida que el agua es distinta.', { luz: [2], nota: { 2: 'falta el agua' } }],
        ['La B confunde más agua con más concentrado: es al revés.', { luz: [1], nota: { 1: 'invierte' } }],
        ['La D compara bien: 50 es lo más alto.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Para comparar concentraciones, divide cada soluto entre su volumen, en la misma unidad.'),
      xpHaz('hoja', 'Un suero tiene 9 g de sal por litro. Se sirven 250 mL. Subraya la concentración de lo servido.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['2.25 g/L, porque es la cuarta parte.'], ['36 g/L, porque 9 · 4.'], ['9 g/L, porque servir no cambia la concentración.'], ['0.25 g/L, porque son 250 mL.']], pista: 'Sale soluto y agua en la misma proporción. ¿Qué cambia: los gramos o los gramos por litro?' }, 'Hay 2.25 g en 0.25 L: siguen siendo 9 g/L.')],
    cierre: 'Concentración es soluto entre disolución; al diluir o mezclar, cuenta gramos y litros por aparte.',
  });

  // Pila, interruptor (c: 1 cerrado) y bombillo sobre la mesa.
  const circuito = (v, K) => {
    const c = v.c || 0, on = c > 0.5;
    let s = X.cable([[124, 150], [160, 150]]) + X.cable([[186, 150], [300, 150], [300, 100], [259, 100]]) + X.cable([[241, 100], [36, 100], [36, 150], [60, 150]], '#2b2f33');
    s += `<rect x="154" y="152" width="40" height="8" rx="2" fill="#3b4247"/><circle cx="162" cy="150" r="3" fill="url(#xlb-metal)" stroke="#4d565c"/><circle cx="186" cy="150" r="3" fill="url(#xlb-metal)" stroke="#4d565c"/>` +
      `<line x1="162" y1="150" x2="${r2(162 + 24 * Math.cos((1 - c) * 0.6))}" y2="${r2(150 - 24 * Math.sin((1 - c) * 0.6))}" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>`;
    s += X.pila(92, 150, '9 V') + X.bombillo(250, 76, on ? 1 : 0);
    if (on && (v.e || 0) > 0.5) [[140, 150], [240, 150], [300, 126], [150, 100], [60, 100], [36, 128]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="2.6" fill="#ffd23f" stroke="#7a5b00" stroke-width=".5"/>`; });
    return X.foto(s + (v.r ? X.rot(150, 30, v.r, 'oscuro') : ''), 200, 'mesa', 168);
  };

  xpAmplia('icf-cn-electrico-1', {
    conecta: 'icf-cn-atomo-2',
    desde: [
      ['Desde cero: qué es un circuito',
        xpMira('dibujo', 'Antes de las fórmulas: un **circuito** es un camino cerrado por donde la pila empuja electrones. Si el camino se abre, no pasa nada.', { dib: circuito, v: { c: 0, e: 0, r: '' }, alto: 200 }, [
          ['En la lección de enlaces viste que en un metal los electrones se mueven libres.', {}],
          ['La pila empuja esos electrones: ese empuje es el voltaje.', { r: 'voltaje: el empuje (V)' }],
          ['Los cables de cobre son el camino de los electrones.', { r: 'cables: el camino' }],
          ['Con el interruptor cerrado, el camino da la vuelta y el bombillo prende.', { c: 1, e: 1, r: 'circuito cerrado' }],
          ['Lo que pasa por segundo es la corriente; lo que estorba, la resistencia.', { c: 1, e: 1, r: 'corriente (A), resistencia (Ω)' }],
          ['Como una manguera: la presión, el agua que pasa y la parte estrecha.', { c: 1, e: 1, r: 'como una manguera' }],
          ['Si se abre el interruptor, se corta el camino y se apaga.', { c: 0, e: 0, r: 'circuito abierto' }],
        ], 'Voltaje empuja, corriente es lo que pasa, resistencia estorba. Sin camino cerrado no hay corriente.'),
        xpHaz('hoja', 'Subraya en qué caso **prende** el bombillo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un solo cable de un polo de la pila al bombillo, sin volver al otro polo.'], ['Dos cables que forman un camino cerrado.'], ['El circuito con el interruptor abierto.']], pista: 'La corriente tiene que salir de la pila y volver a ella.' }, 'Sin vuelta a la pila no hay corriente.')],
    ],
    despues: [
      ['Más difícil: agregar bombillos',
        xpMira('dibujo', 'Un paso más: ¿qué pasa con el brillo al **agregar** bombillos iguales? Depende de si van en serie o en paralelo.', { dib: brillo, v: { a: 0, b: 0, c: 0, w: 0, d: 0, h: 0 }, alto: 232 }, [
          ['Con un bombillo, el brillo es el de siempre.', { a: 1 }],
          ['En serie, dos bombillos suman resistencia: pasa menos corriente.', { b: 1 }],
          ['En paralelo, cada uno recibe todo el voltaje de la pila.', { c: 1, w: 1 }],
          ['Pero la pila alimenta dos caminos: entrega el doble de corriente.', { d: 1 }],
          ['Por eso en las casas todo va en paralelo.', { h: 1 }],
        ], 'En serie, más bombillos brillan menos. En paralelo brillan igual, pero la pila se gasta más rápido.'),
        xpHaz('hoja', 'Tres bombillos iguales están en serie con una pila. Se agrega un cuarto en la misma fila. Subraya lo que pasa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Todos brillan más.'], ['Solo el nuevo brilla.'], ['Todos brillan menos.']], pista: 'En serie, cada bombillo nuevo agrega resistencia al único camino.' }, 'Más resistencia en serie: menos corriente para todos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos bombillos iguales están en paralelo con una pila. Se desenrosca uno. ¿Qué pasa con el otro?', { letras: ['A', 'B', 'C', 'D'], paras: [['Se apaga, porque se rompe el circuito.'], ['Brilla el doble, porque recibe la corriente del otro.'], ['Sigue igual, porque su rama sigue cerrada con el mismo voltaje.'], ['Brilla menos, porque la pila se cansa.']] }, [
        ['Primero imagina el dibujo: dos caminos separados.', {}],
        ['La A piensa en serie: allá sí se apagaría.', { luz: [0], nota: { 0: 'es serie' } }],
        ['La B supone que la corriente se pasa de rama.', { luz: [1], nota: { 1: 'no se pasa' } }],
        ['La D inventa un cansancio que nada en el dibujo muestra.', { luz: [3], nota: { 3: 'sin dato' } }],
        ['La C: su camino sigue cerrado y recibe el mismo voltaje.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Primero identifica si es serie o paralelo: muchas opciones falsas responden por el otro circuito.'),
      xpHaz('hoja', 'Un horno de 1 000 W y un cargador de 10 W se usan 1 hora cada uno. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Gastan lo mismo, porque fue el mismo tiempo.'], ['El cargador gasta más, porque se calienta.'], ['Ninguno gasta: la energía se conserva.'], ['El horno gasta 100 veces más energía.']], pista: 'Energía es potencia por tiempo. El tiempo es igual: compara las potencias.' }, '$1\\,000 \\div 10 = 100$: cien veces más energía.')],
    cierre: 'Camino cerrado, voltaje igual a corriente por resistencia, serie o paralelo, y energía es potencia por tiempo.',
  });

  // Peinilla frotada (q) que baja (b) hacia papelitos que saltan (a).
  const PAPEL = [[96, 2], [118, 6], [140, 1], [160, 5], [182, 3], [204, 7], [226, 2], [248, 4]];
  const peinilla = (v, K) => {
    const b = v.b || 0, a = v.a || 0, py = 36 + b * 52;
    let s = `<rect x="100" y="${r2(py)}" width="140" height="14" rx="4" fill="#2d6cdf"/>`;
    for (let i = 0; i < 26; i++) s += `<rect x="${103 + i * 5.2}" y="${r2(py + 13)}" width="2.6" height="16" rx="1" fill="#2d6cdf"/>`;
    if ((v.q || 0) > 0.5) for (let i = 0; i < 6; i++) s += `<text x="${118 + i * 21}" y="${r2(py + 11)}" fill="#fff" font-size="12" font-weight="700" style="text-anchor:middle">−</text>`;
    PAPEL.forEach(([x, g], i) => { const near = Math.abs(x - 170) < 70, y = 160 - (near ? a * (160 - (py + 34)) * (0.6 + (i % 3) * 0.2) : 0); s += `<rect x="${x - 5}" y="${r2(y - 3)}" width="10" height="6" rx="1" fill="#ffffff" stroke="#b9b6aa" stroke-width=".6" transform="rotate(${g * 12 - 40} ${x} ${r2(y)})"/>`; });
    return X.foto(s + (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'mesa', 166);
  };

  xpAmplia('icf-cn-electrico-2', {
    conecta: 'icf-cn-electrico-1',
    desde: [
      ['Desde cero: la carga eléctrica',
        xpMira('dibujo', 'Antes de las fuerzas: frota una peinilla en tu pelo y acércala a unos papelitos. Así se ve la **carga eléctrica**.', { dib: peinilla, v: { b: 0, q: 0, a: 0, r: '' }, alto: 200 }, [
          ['En la lección anterior viste que la corriente es carga eléctrica que se mueve.', {}],
          ['Toda la materia tiene cargas positivas y negativas, en igual cantidad.', { r: 'neutra: iguales cargas' }],
          ['Al peinarte, la peinilla le quita electrones al pelo.', { q: 1, r: 'gana electrones' }],
          ['Queda con carga negativa de más: está cargada.', { q: 1, r: 'carga negativa' }],
          ['El papel es neutro, pero sus cargas se acomodan: las positivas quedan más cerca y salta hacia ella.', { q: 1, b: 1, a: 1, r: 'atracción' }],
          ['Cargas iguales se repelen; distintas se atraen.', { q: 1, b: 1, a: 1, r: 'distintas se atraen' }],
        ], 'Frotar pasa electrones de un cuerpo a otro y deja carga. Iguales se repelen y distintas se atraen.'),
        xpHaz('hoja', 'Dos peinillas se frotan con el mismo pelo y quedan negativas. Subraya qué hacen al acercarlas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Se repelen.'], ['Se atraen.'], ['Nada, porque son de plástico.']], pista: 'Las dos tienen la misma carga.' }, 'Iguales se repelen.')],
    ],
    despues: [
      ['Más difícil: la brújula y la Tierra',
        xpMira('dibujo', 'Un paso más: la **brújula** es un imán pequeño que gira libre. Se alinea con el imán gigante que es la Tierra.', { dib: brujula, v: { a: 200, n: 0, q: 0, e: 0, k: 0 }, alto: 244 }, [
          ['La aguja de la brújula es un imán que gira libre.', { a: 330 }],
          ['Su polo norte apunta hacia el norte de la Tierra.', { a: 90, n: 1 }],
          ['Pero recuerda: lo que atrae a un polo N es un polo S.', { q: 1 }],
          ['Entonces, cerca del norte geográfico hay un polo sur magnético.', { e: 1 }],
          ['Si acercas un imán, la aguja le hace caso a él.', { k: 1, a: 270, n: 0 }],
        ], 'La brújula es un imán: su polo N apunta al norte porque allá hay un polo S magnético.'),
        xpHaz('hoja', 'Se acerca el polo N de un imán a una brújula. Subraya hacia dónde apunta el extremo N de la aguja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hacia el imán.'], ['Lejos del imán.'], ['Sigue al norte, sin cambio.']], pista: 'Dos polos iguales se rechazan.' }, 'N con N se repelen: la aguja se voltea.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se frota una peinilla y se cuentan los papelitos que levanta: 5 frotes, 2; 10 frotes, 4; 20 frotes, 8. ¿Qué conclusión tiene **evidencia**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Con 100 frotes levantará justo 40 papelitos.'], ['En este rango, más frotes levantan más papelitos.'], ['Una peinilla de metal levantaría los mismos.'], ['Los papelitos ya tenían carga antes de empezar.']] }, [
        ['Mira qué cambió (los frotes) y qué se midió (los papelitos).', {}],
        ['La A va mucho más allá de lo medido.', { luz: [0], nota: { 0: 'extrapola' } }],
        ['La C habla de un material que nadie probó.', { luz: [2], nota: { 2: 'sin dato' } }],
        ['La D afirma algo que el experimento no midió.', { luz: [3], nota: { 3: 'sin dato' } }],
        ['La B dice lo que muestran los datos, y solo eso.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Una conclusión con evidencia se queda dentro de lo que se midió.'),
      xpHaz('hoja', 'Se quiere saber si la humedad del aire cambia cuántos papelitos levanta la peinilla. Subraya el **mejor** diseño.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Peinillas distintas, en días distintos.'], ['Una sola prueba en un día seco.'], ['Misma peinilla y mismos frotes, en aire seco y en aire húmedo.'], ['Aire húmedo, pero con más frotes.']], pista: 'Solo debe cambiar la humedad; lo demás queda igual.' }, 'Una sola cosa cambia: la humedad.')],
    cierre: 'Cargas iguales se repelen y distintas se atraen; los imanes tienen dos polos, y corriente e imán se crean el uno al otro.',
  });
}
;
//#archivo js/explora-det-pu-cm-1.js
// Preuniversitario · pu-cm-1 «Enteros, signos y jerarquía», versión muy detallada (spec 2026-12-01-lecciones-detalladas): para
// quien casi no sabe nada. Antes de cada idea se explica la palabra que la nombra, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`). Modelo para las demás lecciones detalladas.
{
  // Edificio con sótanos: el ascensor va al piso v.p (0 es la calle).
  const ascensor = (v, K) => {
    const Y = p => 112 - p * 24;
    let h = K.r(60, Y(3) - 16, 96, 168, 'fn', 6);
    for (let p = -3; p <= 3; p++) h += K.l(60, Y(p) + 8, 156, Y(p) + 8, p === 0 ? 'lg gr' : 'lm') + K.t(48, Y(p) + 5, K.sig(p), p === 0 ? 's tg' : 's tm', 'end');
    h += K.r(86, Y(v.p) - 15, 44, 21, 'fa', 5) + K.t(108, Y(v.p) + 1, K.sig(Math.round(v.p)), 'b');
    return h + K.t(248, 56, v.a || '', 'ta') + K.t(248, 84, v.b || '', 'tg') + K.t(248, Y(0) + 5, 'calle', 's tm') + K.l(170, Y(0) + 8, 320, Y(0) + 8, 'lg gr');
  };
  // Monedas a favor (+1) y vales de deuda (−1): una moneda y un vale juntos se cancelan.
  const monedas = (v, K) => {
    let h = '';
    const a = Math.round(v.a), d = Math.round(v.d), par = Math.min(a, d, Math.round(v.par));
    for (let i = 0; i < a; i++) h += K.f(i < par ? 0.25 : 1, K.c(40 + i * 40, 56, 16, 'fg') + K.t(40 + i * 40, 61, '+1', 's'));
    for (let i = 0; i < d; i++) h += K.f(i < par ? 0.25 : 1, K.r(24 + i * 40, 96, 32, 32, 'ff', 6) + K.t(40 + i * 40, 117, '−1', 's'));
    for (let i = 0; i < par; i++) h += K.l(40 + i * 40, 74, 40 + i * 40, 94, 'la gr');
    return h + K.t(170, 24, v.t || '', 'ta') + K.t(170, 164, v.r || '', 'b');
  };
  // Grupos iguales: v.g filas de v.n bolitas cada una.
  const grupos = (v, K) => {
    let h = '';
    const g = Math.round(v.g), n = Math.round(v.n);
    for (let i = 0; i < g; i++) {
      h += K.r(34, 20 + i * 34, n * 30 + 12, 28, 'fn', 8);
      for (let j = 0; j < n; j++) h += K.c(55 + j * 30, 34 + i * 34, 9, v.neg ? 'ff' : 'fa');
      h += K.t(22, 39 + i * 34, `${i + 1}`, 's tm', 'end');
    }
    return h + K.t(330, 40, v.t || '', 'ta', 'end') + K.t(170, 208, v.r || '', 'b');
  };
  // Potencia como fichas repetidas: v.e copias de v.b (con paréntesis si v.par).
  const copias = (v, K) => {
    const e = Math.round(v.e), W = 62, x0 = 170 - (e * W) / 2;
    let h = K.t(170, 34, v.t || '', 'b ta');
    if (v.fuera) h += K.t(x0 - 8, 101, '−', 'b tf', 'end');
    for (let i = 0; i < e; i++) {
      h += K.r(x0 + i * W + 4, 72, W - 12, 44, v.par ? 'ff' : 'fa', 8) + K.t(x0 + i * W + W / 2 - 2, 101, v.par ? '−2' : '2', 'b');
      if (i) h += K.t(x0 + i * W - 2, 99, '·', 'b');
    }
    return h + K.t(170, 160, v.r || '', 'b tg') + K.t(170, 186, v.n || '', 's tm');
  };

  xpDetalla('pu-cm-1', {
    antes: [
      ['Desde cero: números con signo',
        xpMira('dibujo', 'Empecemos desde cero. ¿Para qué sirve un número con **signo menos**? Mira un edificio.', { dib: ascensor, v: { p: 0, a: '', b: '' }, alto: 200 }, [
          ['Un número sirve para contar: 1 piso, 2 pisos, 3 pisos.', { p: 0, a: 'contar: 1, 2, 3' }],
          ['La calle es el punto de partida. La llamamos piso 0.', { b: 'la calle es el 0' }],
          ['Si el ascensor sube 3 pisos desde la calle, llega al piso 3.', { p: 3, a: 'sube 3', b: 'piso 3' }],
          ['Pero este edificio tiene sótanos. Bajando 2 desde la calle, ¿qué piso es?', { p: -2, a: 'baja 2', b: '¿qué piso?' }],
          ['Se llama piso menos 2, y se escribe −2. El signo dice: está debajo del 0.', { b: 'piso −2' }],
          ['Entonces +3 y −3 miden lo mismo, 3 pisos, pero en sentidos contrarios.', { p: -3, a: '+3 arriba', b: '−3 abajo' }],
        ], 'El signo dice de qué lado del 0 está el número: sin signo o con +, arriba; con −, debajo.'),
        xpHaz('casillas', 'Un buzo baja 4 metros bajo el mar y una cometa sube 4 metros sobre él. El mar es el 0. ¿Qué número le toca a cada uno?',
          { filas: [{ tex: '$\\text{buzo}$', r: '−4' }, { tex: '$\\text{cometa}$', r: '4' }], fichas: ['4', '0', '−4'], pista: 'Debajo del 0 el número lleva signo menos.' },
          'Debajo del punto de partida: negativo. Encima: positivo.')],
      ['Desde cero: ganar y deber',
        xpMira('dibujo', 'Segunda forma de verlo: con **dinero**. Cada moneda vale +1 y cada vale de deuda, −1.', { dib: monedas, v: { a: 0, d: 0, par: 0, t: '', r: '' }, alto: 180 }, [
          ['Tienes 5 monedas. En números: +5, o simplemente 5.', { a: 5, t: 'lo que tienes', r: '+5' }],
          ['Además debes 3. Cada deuda es un vale con −1.', { d: 3, t: 'lo que tienes y lo que debes', r: '+5 y −3' }],
          ['Una moneda paga un vale: juntos valen 0. Se cancelan.', { par: 1, t: 'una moneda paga un vale', r: '+1 y −1 dan 0' }],
          ['Pagamos las tres deudas, una por una.', { par: 3, t: 'tres parejas se cancelan' }],
          ['Sobran 2 monedas. Por eso 5 más −3 da 2.', { r: '5 + (−3) = 2' }],
          ['Si debieras más de lo que tienes, sobrarían vales: el resultado sería negativo.', { a: 2, d: 5, par: 2, t: 'ahora sobran deudas', r: '2 + (−5) = −3' }],
        ], 'Juntar un +1 con un −1 da 0. Lo que sobra, monedas o deudas, es el resultado.'),
        xpHaz('casillas', 'Ana tiene 4 monedas y debe 6. Juan tiene 7 monedas y debe 2. ¿Cuánto le queda a cada uno?',
          { filas: [{ tex: '$4 + (-6)$', r: '−2' }, { tex: '$7 + (-2)$', r: '5' }], fichas: ['−2', '2', '5', '−5', '9'], pista: 'Empareja monedas con deudas y mira qué sobra.' },
          'Si sobra deuda, el saldo es negativo; si sobran monedas, positivo.')],
    ],
    previo: {
      'El menos da la vuelta': [['Desde cero: multiplicar es repetir',
        xpMira('dibujo', 'Antes de seguir: ¿qué es **multiplicar**? Es contar grupos iguales sin contar de uno en uno.', { dib: grupos, v: { g: 1, n: 4, neg: 0, t: '', r: '' }, alto: 220 }, [
          ['Un grupo de 4 bolitas. Son 4.', { g: 1, r: '4', t: '1 grupo' }],
          ['Dos grupos iguales: 4 y 4. Son 8.', { g: 2, r: '4 + 4 = 8', t: '2 grupos' }],
          ['Tres grupos: 4 y 4 y 4. Son 12. Eso se escribe 3 · 4.', { g: 3, r: '3 · 4 = 12', t: '3 grupos' }],
          ['El punto · significa «por», igual que el signo ×.', { t: '· es «por»' }],
          ['Cinco grupos de 4 son 20: sumar cinco veces el 4.', { g: 5, r: '5 · 4 = 20', t: '5 grupos' }],
          ['El signo ÷ es repartir: 12 ÷ 3 = 4, porque 3 grupos de 4 son 12.', { g: 3, r: '12 ÷ 3 = 4', t: '÷ es repartir' }],
          ['Si cada bolita es una deuda, 3 grupos de −4 son −12: tres deudas de 4.', { g: 3, neg: 1, r: '3 · (−4) = −12', t: 'grupos de deudas' }],
        ], 'Multiplicar es sumar el mismo número varias veces: $3 \\cdot 4 = 4 + 4 + 4 = 12$.'),
        xpHaz('casillas', 'Cada cuenta dice cuántos grupos y de cuánto. Pon el resultado.',
          { filas: [{ tex: '$4 \\cdot 6$', r: '24' }, { tex: '$5 \\cdot (-3)$', r: '−15' }], fichas: ['24', '10', '−15', '15', '−8'], pista: 'La segunda son cinco deudas de 3.' },
          'Grupos de números positivos dan positivo; grupos de deudas dan deuda.')]],
      'Las capas': [['Paso a paso: potencias y el menos',
        xpMira('dibujo', '¿Qué es ese numerito de arriba, como en $2^3$? Se llama **potencia**: cuántas veces se multiplica un número.', { dib: copias, v: { e: 2, par: 0, fuera: 0, t: '2²', r: '', n: '' }, alto: 196 }, [
          ['El número grande es el que se repite. El pequeño dice cuántas veces.', { e: 2, t: '2²', n: 'se repite el 2, dos veces' }],
          ['Dos al cuadrado es 2 por 2: da 4.', { r: '2 · 2 = 4' }],
          ['Dos al cubo son tres copias: 2 por 2 por 2 da 8. No es 2 por 3.', { e: 3, t: '2³', r: '2 · 2 · 2 = 8', n: 'tres copias, no «2 por 3»' }],
          ['Con paréntesis, todo lo de adentro se repite, también el menos.', { par: 1, e: 2, t: '(−2)²', r: '(−2) · (−2) = 4', n: 'dos menos: positivo' }],
          ['Tres copias de −2: tres signos menos, así que el resultado es negativo.', { e: 3, t: '(−2)³', r: '(−2)(−2)(−2) = −8', n: 'tres menos: negativo' }],
          ['Sin paréntesis, el menos espera afuera: solo se repite el 2.', { par: 0, fuera: 1, e: 2, t: '−2²', r: '−(2 · 2) = −4', n: 'el menos no se repite' }],
        ], 'La potencia dice cuántas copias se multiplican. El menos solo se repite si está dentro del paréntesis.'),
        xpHaz('casillas', 'Calcula cada potencia mirando bien dónde está el menos.',
          { filas: [{ tex: '$(-4)^2$', r: '16' }, { tex: '$-5^2$', r: '−25' }, { tex: '$(-1)^3$', r: '−1' }], fichas: ['16', '−16', '25', '−25', '−1', '1', '−3'], pista: 'Escribe las copias que se multiplican y cuenta los signos menos.' },
          'Número par de menos adentro: positivo. Menos afuera: el resultado queda negativo.')]],
    },
    luego: {
      'La recta': [['Paso a paso: comparar y medir',
        xpMira('recta', 'Vamos despacio con dos preguntas distintas: **cuál es menor** y **cuánto los separa**.', { modo: 'distancia', min: -8, max: 8, ancla: -7, desde: -7 }, [
          ['Pregunta 1: entre −7 y −1, ¿cuál es menor? Búscalos en la recta.', { de: -7, a: -7, marcas: [-7, -1] }],
          ['−7 está más a la izquierda, así que es el menor, aunque el 7 parezca grande.', { de: -7, a: -7, marcas: [-7] }, '$-7 < -1$'],
          ['Con deudas se entiende: deber 7 es estar peor que deber 1.', { de: -7, a: -7 }, '$-7 < -1$'],
          ['Pregunta 2: ¿cuánto los separa? Se cuentan los pasos de uno al otro.', { de: -7, a: -1, ms: 2600 }, '$|{-1} - (-7)| = 6$'],
          ['Contamos 6 pasos. La distancia es 6, sin signo: es una cantidad de pasos.', { de: -1, a: -1, marcas: [-7, -1] }, '$|{-1} - (-7)| = 6$'],
          ['Si seguimos hasta el 4, son 7 pasos hasta el 0 y 4 más: 11 en total.', { de: -1, a: 4, ms: 2200 }, '$|4 - (-7)| = 11$'],
        ], 'Menor: el que está más a la izquierda. Distancia: pasos entre los dos, siempre positiva.'),
        xpMira('recta', 'Con **un solo número**, las barras cuentan sus pasos hasta el 0.', { modo: 'distancia', min: -8, max: 8, ancla: 0, desde: 0 }, [
          ['Entre las barras puede ir un solo número, como |−6|.', { de: 0, a: 0, marcas: [0] }],
          ['Se cuentan los pasos desde el 0 hasta −6: son 6.', { de: 0, a: -6, ms: 2200 }, '$|{-6}| = 6$'],
          ['Hasta el 2 son 2 pasos: |2| es 2.', { de: -6, a: 2, ms: 2200 }, '$|2| = 2$'],
          ['Si hay un menos afuera, primero se cuenta y después se pone: −|7| es −7.', { de: 2, a: 7, ms: 1600 }, '$-|7| = -7$'],
        ], 'Las barras con un solo número cuentan los pasos hasta el 0; un menos de afuera se pone después.'),
        xpHaz('casillas', 'Pon el número **menor** de cada pareja.',
          { filas: [{ tex: '$-4 \\;\\text{o}\\; -6$', r: '−6' }, { tex: '$-8 \\;\\text{o}\\; 2$', r: '−8' }], fichas: ['−4', '−6', '−8', '2'], pista: 'Imagina la recta: el que esté más a la izquierda.' },
          'Entre dos negativos, es menor el que está más lejos del 0.'),
        xpHaz('recta', 'Arrastra la ficha desde $-6$ hasta el punto que está **9 pasos** a su derecha.',
          { modo: 'salto', min: -8, max: 8, desde: -6, suma: 9, meta: 3 }, 'De $-6$ a $3$ hay 9 pasos: 6 hasta el 0 y 3 más.')]],
      'Sumar y restar': [['Paso a paso: varios movimientos seguidos',
        xpMira('recta', 'Ahora una cuenta con **tres movimientos**. Se hacen uno por uno, de izquierda a derecha.', { modo: 'salto', min: -8, max: 8, desde: 2 }, [
          ['Esta es la cuenta. No hay que hacerla de golpe: empezamos en 2.', { de: 2, a: 2 }, '$2 - 7 + 4 - 1$'],
          ['Primer movimiento, restar 7: caminamos 7 pasos a la izquierda y caemos en −5.', { de: 2, a: -5, ms: 2200 }, '$2 - 7 = -5$'],
          ['Segundo, sumar 4: desde −5 son 4 pasos a la derecha. Llegamos a −1.', { de: -5, a: -1, ms: 1600 }, '$-5 + 4 = -1$'],
          ['Tercero, restar 1: un paso a la izquierda. Terminamos en −2.', { de: -1, a: -2, ms: 1000 }, '$-1 - 1 = -2$'],
          ['Resultado: −2. Cada signo dijo el sentido y cada número, cuántos pasos.', { de: -2, a: -2, marcas: [-2] }, '$2 - 7 + 4 - 1 = -2$'],
          ['Atajo: junta lo que avanza, 6, y lo que retrocede, 8. Sobran 2 hacia atrás.', { de: -2, a: -2 }, '$(2 + 4) - (7 + 1) = -2$'],
        ], 'Una cuenta larga de sumas y restas se camina paso a paso, de izquierda a derecha.'),
        xpHaz('casillas', 'Haz cada cuenta paso a paso.',
          { filas: [{ tex: '$-3 + 8 - 6$', r: '−1' }, { tex: '$4 - 9 + 2$', r: '−3' }], fichas: ['−1', '−3', '1', '3', '−5'], pista: 'Camina: empieza en el primer número y haz un movimiento cada vez.' },
          '$-3 + 8 = 5$ y $5 - 6 = -1$. $4 - 9 = -5$ y $-5 + 2 = -3$.')]],
      'Las capas': [
      ['Paso a paso: una cuenta completa',
        xpMira('capas', 'Juntemos todo en **una sola cuenta**, sin saltarnos nada: paréntesis, potencia, por y al final restar.', { expr: '20 - 2 * ( 7 - 4 ) ^ 2 + 5' }, [
          ['Paso 1. Busca paréntesis. Adentro hay 7 menos 4, que da 3.', {}, '$7 - 4 = 3$'],
          ['Paso 2. Busca potencias. 3 al cuadrado es 3 por 3, que da 9.', {}, '$3^2 = 9$'],
          ['Paso 3. Busca multiplicaciones y divisiones. 2 por 9 da 18.', {}, '$2 \\cdot 9 = 18$'],
          ['Paso 4. Quedan sumas y restas: de izquierda a derecha, primero 20 menos 18.', {}, '$20 - 18 = 2$'],
          ['Y por último 2 más 5: el resultado es 7.', {}, '$2 + 5 = 7$'],
        ], 'Cuatro preguntas en orden: ¿paréntesis?, ¿potencias?, ¿por o entre?, ¿sumas y restas?'),
        xpHaz('capas', 'Ahora tú, en el mismo orden. Toca cada operación cuando le toque.', { expr: '3 + 4 * ( 5 - 7 ) ^ 2 - 9' },
          'Paréntesis $-2$, potencia $4$, producto $16$, y $3 + 16 - 9 = 10$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer en ellos.', {
          dib: (v, K) => {
            const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal, '') + K.l(30, y - 5, 148, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien, ''));
            return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
          },
          v: { m1: '2 + 3 · 4 = 20', b1: '2 + 12 = 14', f1: 0, m2: '−6² = 36', b2: '−6² = −36', f2: 0, m3: '5 − (−2) = 3', b3: '5 + 2 = 7', f3: 0 }, alto: 190,
        }, [
          ['Error 1: sumar antes de multiplicar. La multiplicación va primero.', { f1: 1 }],
          ['Por eso 2 más 3 por 4 es 14, no 20.', {}],
          ['Error 2: creer que el menos de afuera también se eleva al cuadrado.', { f2: 1 }],
          ['Sin paréntesis, se eleva el 6 y el menos se pone después: −36.', {}],
          ['Error 3: restar un negativo como si fuera restar normal.', { f3: 1 }],
          ['Quitar una deuda hace subir: 5 menos −2 es 5 más 2, que da 7.', {}],
        ], 'Multiplica antes de sumar, cuida el menos de las potencias y restar un negativo es sumar.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$10 - 2 \\cdot 3$', r: '4' }, { tex: '$6 - (-4)$', r: '10' }, { tex: '$-2^2 + 1$', r: '−3' }], fichas: ['4', '24', '10', '2', '−3', '5'], pista: 'En la primera, el producto va antes. En la última, el menos está afuera.' },
          'Primero el producto; restar un negativo suma; $-2^2$ vale $-4$.')]],
    },
    practica: {
      'Paso a paso: comparar y medir': ['recta-muda', 'dos-radares'],
      'Paso a paso: varios movimientos seguidos': ['arma-viaje'],
      'El menos da la vuelta': ['taller-saltos', 'signos-condiciones'],
      'Paso a paso: potencias y el menos': ['potencia-signo'],
      'Paso a paso: una cuenta completa': ['parentesis-justo', 'lanza-ficha'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Signos, recta, distancia, sumar y restar, multiplicar, potencias y el orden de las operaciones.',
  });
}
;
//#archivo js/explora-det-icf-cn-atomo.js
// Lecciones muy detalladas del mundo «icf-cn-atomo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Átomo y Enlaces», para quien no sabe nada de química: el picómetro, los modelos del átomo, las capas y los
// electrones de valencia, los niveles y la luz, el octeto, metales y no metales, la masa promedio; y en los enlaces, las tres
// pruebas (fundir, disolver, conducir), quién jala más el par, la red, la molécula y el mar, y las cargas que suman cero.
// Trae cuatro modelos de simulación propios: `atomo-ion`, `enlace-jala`, `probador` y `cargas-cero`.
{
  const R = Math.round, TAU = Math.PI * 2;
  const SIMB = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const NOMB = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón', 'sodio', 'magnesio', 'aluminio', 'silicio', 'fósforo', 'azufre', 'cloro', 'argón', 'potasio', 'calcio'];
  const NOBLE = { 2: 'helio', 10: 'neón', 18: 'argón' };
  const dec = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cuántos electrones van en cada capa (hasta el calcio): 2, 8, 8 y 2.
  const capas = e => { const c = []; let q = Math.max(0, R(e)); for (const m of [2, 8, 8, 2]) { if (q <= 0) break; c.push(Math.min(m, q)); q -= m; } return c; };
  const cargaTxt = q => (q === 0 ? '0' : `${Math.abs(q)}${q > 0 ? '+' : '−'}`);
  const aro = (K, x, y, r, cls = 'lm d') => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  // Un átomo con sus capas. o: { r1, dr, capas (mínimo de aros), ult (resalta la última capa), rn, re }.
  const atomo = (K, cx, cy, e, o = {}) => {
    const cs = capas(e), r1 = o.r1 || 20, dr = o.dr || 13, n = Math.max(cs.length, o.capas || 0);
    let h = '';
    for (let i = 0; i < n; i++) h += aro(K, cx, cy, r1 + i * dr);
    h += K.c(cx, cy, o.rn || 6, 'fF');
    cs.forEach((m, i) => {
      for (let k = 0; k < m; k++) {
        const a = k / m * TAU - Math.PI / 2 + i * 0.4, r = r1 + i * dr;
        h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), o.re || 3.6, o.ult && i === cs.length - 1 ? 'fG' : 'fA');
      }
    });
    return h;
  };
  // Lo que se cree (izquierda) frente a lo que pasa (derecha): una fila por error, con su dibujito. Aparecen con v.f1, v.f2…
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([icoL, tL, icoR, tR], i) => {
      const y = 24 + i * 46;
      h += K.r(8, y, 158, 40, 'fc d', 8) + K.r(174, y, 158, 40, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(8, y, 158, 40, 'ff', 8) + icoL(K, 28, y + 20) + K.t(48, y + 17, tL[0], 's', 'start') + K.t(48, y + 33, tL[1], 's', 'start')
        + K.r(174, y, 158, 40, 'fo', 8) + icoR(K, 194, y + 20) + K.t(214, y + 17, tR[0], 's', 'start') + K.t(214, y + 33, tR[1], 's', 'start'));
    });
    return h;
  };
  const icoBola = (K, x, y) => K.c(x, y, 11, 'fz');
  const icoVacio = (K, x, y) => aro(K, x, y, 12) + K.c(x, y, 2, 'fF') + K.c(x + 12, y, 2.6, 'fA');
  const icoAtomo = nuc => (K, x, y) => aro(K, x, y, 11) + K.c(x, y, 4, nuc) + K.c(x - 11, y, 2.6, 'fA');
  const icoNucleo = (K, x, y) => K.c(x - 4, y - 4, 4.5, 'fF') + K.c(x + 4, y - 4, 4.5, 'fz') + K.c(x - 4, y + 4, 4.5, 'fz') + K.c(x + 4, y + 4, 4.5, 'fF');
  const icoEntra = (K, x, y) => aro(K, x + 3, y, 9) + K.c(x + 3, y, 3, 'fF') + K.c(x - 12, y, 2.6, 'fA') + K.l(x - 9, y, x - 6, y, 'la');
  const icoVaso = puntos => (K, x, y) => K.r(x - 10, y - 12, 20, 24, 'fn', 3) + K.r(x - 8, y - 4, 16, 14, 'fa sn', 2) + puntos.map(([a, b, f]) => K.c(x + a, y + b, 2.4, f)).join('');
  const icoRed = (K, x, y) => K.c(x - 6, y - 6, 5.5, 'fa') + K.c(x + 6, y - 6, 3.5, 'fF') + K.c(x - 6, y + 6, 3.5, 'fF') + K.c(x + 6, y + 6, 5.5, 'fa');
  const icoBarra = (K, x, y) => K.r(x - 12, y - 5, 24, 10, 'fg', 3);
  // Un vaso: borde, líquido y puntos disueltos.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0) => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, 'fa', 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 20), 2.6, 'fk');
    return s;
  };
  // Luz que sale: una onda con su punta.
  const onda = (K, x, y, n, cls = 'lg gr') => `<path class="xl ${cls}" d="M${x} ${K.n(y)}${' q6 -9 12 0 t12 0'.repeat(n)}"/>` + K.ar(x + 24 * n, y, x + 24 * n + 12, y, 'lg');

  // =========================================================================================== modelos de simulación
  // Armar un ion: los protones dicen el elemento; al quitar o poner electrones cambian la carga y la última capa.
  SIM.modelos['atomo-ion'] = {
    alto: 170, v: { p: 11, e: 11 },
    mandos: { p: { min: 3, max: 20, paso: 1, et: 'Protones (qué elemento es)' }, e: { min: 0, max: 20, paso: 1, et: 'Electrones' } },
    calc(v) {
      const p = R(v.p), e = R(v.e), cs = capas(e);
      return { p, e, cs, ult: cs.length ? cs[cs.length - 1] : 0, completa: e in NOBLE, noble: NOBLE[e] || '', carga: p - e, sim: SIMB[p], nombre: NOMB[p] };
    },
    dib(v, K, c) {
      let h = atomo(K, 104, 84, c.e, { r1: 22, dr: 15, capas: 3, rn: 12, ult: true }) + K.c(104, 84, 12, 'fc') + K.t(104, 88, `${c.p}+`, 's tf');
      h += VV.num(262, 50, c.sim) + K.t(262, 72, c.nombre, 's tm') + K.t(262, 98, `carga ${cargaTxt(c.carga)}`, c.carga ? 's tf' : 's');
      h += K.t(262, 124, c.e ? `última capa: ${c.ult}` : 'sin electrones', 's tg');
      return h + K.t(262, 144, c.completa ? 'completa' : 'incompleta', c.completa ? 's to' : 's tm');
    },
    lee: (v, c) => `Carga: $${c.p} - ${c.e} = ${c.carga}$${c.e ? ` · por capas: $${c.cs.join(',\\ ')}$` : ''}`,
    dice(v, c) {
      if (!c.e) return 'Sin electrones no hay capas: solo queda el núcleo, con toda su carga positiva.';
      if (c.carga === 0) return c.completa ? `Es ${c.nombre}, un gas noble: neutro y con la última capa completa. No necesita cambiar.` : `Neutro: ${c.p} protones y ${c.e} electrones. Su última capa tiene ${c.ult}: no está completa.`;
      return c.completa ? `Quedó con ${c.e} electrones, como el ${c.noble}: última capa completa. Es un ion ${cargaTxt(c.carga)}.` : `Es un ion ${cargaTxt(c.carga)}, pero su última capa tiene ${c.ult}: todavía no está completa.`;
    },
  };

  // Dos átomos y los electrones del enlace: se quedan donde manda la diferencia de electronegatividad (escala de Pauling).
  const PARES = [
    { a: 'Na', b: 'Cl', na: 'sodio', nb: 'cloro', xa: 0.9, xb: 3.2, est: 4 },
    { a: 'Cl', b: 'Cl', na: 'cloro', nb: 'cloro', xa: 3.2, xb: 3.2, est: 2 },
    { a: 'H', b: 'Cl', na: 'hidrógeno', nb: 'cloro', xa: 2.2, xb: 3.2, est: 3 },
  ];
  SIM.modelos['enlace-jala'] = {
    alto: 170, v: { par: 0, e: 0 },
    mandos: { par: { min: 0, max: 2, paso: 1, et: 'Pareja de átomos', rot: () => '' }, e: { min: 0, max: 4, paso: 1, et: 'Dónde quedan los electrones del enlace', rot: () => '' } },
    calc(v) { const P = PARES[xpClamp(R(v.par), 0, 2)], e = xpClamp(v.e, 0, 4); return { ...P, e, i: xpClamp(R(v.par), 0, 2), dif: Math.round((P.xb - P.xa) * 10) / 10, estable: R(e) === P.est }; },
    dib(v, K, c) {
      const x = 90 + c.e * 35;
      let h = K.t(170, 20, c.i === 1 ? 'cloro y cloro' : `${c.na} y ${c.nb}`, 's tm');
      h += K.c(90, 78, c.a === 'H' ? 22 : c.a === 'Na' ? 34 : 30, 'fa') + K.c(230, 78, 30, 'fg') + K.t(90, 100, c.a, '') + K.t(230, 100, c.b, '');
      h += K.t(90, 132, `jala ${dec(c.xa)}`, 's tm') + K.t(230, 132, `jala ${dec(c.xb)}`, 's tm');
      h += K.c(x - 5, 66, 4.2, 'fk') + K.c(x + 5, 66, 4.2, 'fk');
      if (!c.estable) return h + K.t(160, 158, 'ahí no se quedan', 's tf');
      if (c.est === 4) return h + K.t(90, 52, '+', 'b tf') + K.t(250, 44, '−', 'b tf') + K.t(160, 158, 'enlace iónico', 's to');
      if (c.est === 3) return h + K.t(90, 52, 'un poco +', 's tf') + K.t(248, 44, 'un poco −', 's tf') + K.t(160, 158, 'covalente polar', 's to');
      return h + K.t(160, 158, 'covalente apolar', 's to');
    },
    lee: (v, c) => `Diferencia de fuerza: $${dec(c.xb)} - ${dec(c.xa)} = ${dec(c.dif)}$`,
    dice(v, c) {
      if (c.estable) return c.est === 4 ? 'El cloro jala tanto más que se queda con el electrón: quedan Na⁺ y Cl⁻. Enlace iónico.' : c.est === 3 ? 'El cloro jala más, pero no los arranca: quedan más cerca de él. Covalente polar.' : 'Los dos jalan igual: el par queda justo en el medio. Covalente apolar.';
      if (c.est === 2) return 'Ahí no se quedan: los dos átomos jalan con la misma fuerza.';
      return R(c.e) > c.est ? 'Tan lejos no llegan: el hidrógeno también jala y no los suelta del todo.' : `Ahí no se quedan: el ${c.nb} los jala con más fuerza que el ${c.na}.`;
    },
  };

  // Probador de conductividad: pila, bombillo y dos electrodos. Enciende solo si en la muestra hay cargas que se muevan.
  const MUESTRAS = [
    ['sal en grano', 0, 'La sal sólida tiene iones, pero están fijos en la red: no pueden llevar la carga.'],
    ['sal disuelta en agua', 1, 'El agua separó los iones de la sal: ahora se mueven y llevan la carga. Enciende.'],
    ['azúcar disuelta en agua', 0, 'El azúcar se disuelve en moléculas enteras, sin carga: nada lleva la corriente.'],
    ['alambre de cobre', 1, 'El cobre conduce aun sólido: sus electrones libres corren por todo el alambre.'],
    ['agua destilada', 0, 'El agua destilada casi no tiene iones: sola, prácticamente no conduce.'],
    ['sal fundida, muy caliente', 1, 'Fundida, la red se desarma y los iones quedan libres: conduce sin necesidad de agua.'],
  ];
  SIM.modelos.probador = {
    alto: 176, v: { m: 0 },
    mandos: { m: { min: 0, max: 5, paso: 1, et: 'Muestra que se prueba', rot: () => '' } },
    calc(v) { const i = xpClamp(R(v.m), 0, 5); return { i, nombre: MUESTRAS[i][0], on: MUESTRAS[i][1], por: MUESTRAS[i][2] }; },
    dib(v, K, c) {
      let h = K.r(24, 20, 40, 18, 'fz', 3) + K.t(44, 56, 'pila', 's tm') + K.pl([[64, 29], [124, 29], [124, 60]]) + K.pl([[200, 60], [200, 29], [257, 29]]) + K.pl([[283, 29], [312, 29], [312, 8], [12, 8], [12, 29], [24, 29]]);
      h += K.c(270, 29, 13, c.on ? 'fG' : 'fc') + K.t(270, 62, c.on ? 'enciende' : 'apagado', c.on ? 's tg' : 's tm');
      if (c.on) h += K.l(250, 12, 244, 6, 'lg') + K.l(290, 12, 296, 6, 'lg') + K.l(250, 46, 244, 52, 'lg') + K.l(290, 46, 296, 52, 'lg');
      const liquido = cls => K.pl([[100, 72], [100, 142], [224, 142], [224, 72]]) + K.r(102, 86, 120, 54, cls, 2);
      if (c.i === 0) for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) h += (r + k) % 2 ? K.c(132 + k * 15, 96 + r * 15, 4, 'fF') : K.c(132 + k * 15, 96 + r * 15, 6.5, 'fa');
      if (c.i === 1 || c.i === 5) h += liquido(c.i === 5 ? 'ff sn' : 'fa sn') + VV.particulas(132, 90, 62, 46, 6, { r: 3.5, a: 12, t: 1.4, tono: 'fF', semilla: 3 }) + VV.particulas(132, 90, 62, 46, 6, { r: 5, a: 12, t: 1.8, tono: 'fk', semilla: 8 });
      if (c.i === 2) h += liquido('fa sn') + VV.particulas(132, 90, 62, 46, 8, { r: 5, a: 10, t: 2, tono: 'fG', semilla: 5 });
      if (c.i === 3) h += K.r(124, 98, 76, 16, 'fg', 4) + VV.particulas(128, 100, 68, 12, 7, { r: 2.2, a: 12, t: 0.8, tono: 'fk', semilla: 2 });
      if (c.i === 4) h += liquido('fa sn');
      h += K.r(120, 60, 8, 72, 'fz', 2) + K.r(196, 60, 8, 72, 'fz', 2);
      return h + K.t(162, 164, c.nombre, '');
    },
    lee: (v, c) => (c.on ? 'Hay cargas que se mueven: pasa corriente' : 'No hay cargas que se muevan: no pasa corriente'),
    dice: (v, c) => c.por,
  };

  // Un compuesto iónico es neutro: los electrones que sueltan los metales son los que reciben los no metales.
  SIM.modelos['cargas-cero'] = {
    alto: 170, v: { a: 1, b: 1, m: 2, x: 1 },
    mandos: { a: { min: 1, max: 3, paso: 1, et: 'Átomos del metal' }, b: { min: 1, max: 3, paso: 1, et: 'Átomos del no metal' },
      m: { min: 1, max: 3, paso: 1, et: 'Electrones que pierde cada metal' }, x: { min: 1, max: 3, paso: 1, et: 'Electrones que gana cada no metal' } },
    calc(v) { const a = R(v.a), b = R(v.b), m = R(v.m), x = R(v.x); return { a, b, m, x, salen: a * m, entran: b * x, total: a * m - b * x }; },
    dib(v, K, c) {
      let h = K.t(58, 16, 'metal', 's tm') + K.t(168, 16, 'no metal', 's tm');
      for (let i = 0; i < c.a; i++) h += K.c(58, 44 + i * 46, 17, 'fa') + K.t(58, 49 + i * 46, `${c.m}+`, 's');
      for (let i = 0; i < c.b; i++) h += K.c(168, 44 + i * 46, 19, 'fg') + K.t(168, 49 + i * 46, `${c.x}−`, 's');
      for (let j = 0; j < c.entran; j++) { const px = 196 + (j % c.x) * 10, py = 44 + Math.floor(j / c.x) * 46; h += j < c.salen ? K.c(px, py, 3.6, 'fk') : aro(K, px, py, 3.6); }
      for (let j = c.entran; j < c.salen; j++) h += K.c(104 + ((j - c.entran) % 2) * 12, 34 + Math.floor((j - c.entran) / 2) * 14, 3.6, 'fF');
      if (c.total > 0) h += K.t(110, 150, 'sin dueño', 's tf');
      h += VV.num(284, 62, cargaTxt(c.total), '', c.total ? 'tf' : 'ta') + K.t(284, 86, 'carga total', 's tm');
      return h + K.t(284, 112, c.total ? 'no es neutro' : 'neutro', c.total ? 's tf' : 's to');
    },
    lee: (v, c) => `$${c.a} \\times (+${c.m}) + ${c.b} \\times (-${c.x}) = ${c.total}$`,
    dice: (v, c) => (c.total === 0 ? `Cada electrón que sale tiene dónde llegar: ${c.salen} salen y ${c.entran} entran. Queda neutro.`
      : c.total > 0 ? `${c.total === 1 ? 'Sobra 1 electrón' : `Sobran ${c.total} electrones`} sin dueño: falta no metal que reciba, o sobra metal.`
        : `${c.total === -1 ? 'Queda 1 puesto vacío' : `Quedan ${-c.total} puestos vacíos`}: falta metal que entregue, o sobra no metal.`),
  };

  // ================================================================================ 1 · el átomo y la tabla periódica
  {
    // De la regla al átomo: milímetro, micrómetro, picómetro.
    const escalaPm = (v, K) => {
      let h = '';
      let regla = K.r(16, 16, 96, 24, 'fg', 3);
      for (let k = 1; k < 10; k++) regla += K.l(16 + k * 9.6, 16, 16 + k * 9.6, k === 5 ? 30 : 25, 'lm');
      h += K.f(v.a, regla + K.t(222, 26, 'entre dos rayitas:', 's') + K.t(222, 42, '1 milímetro (mm)', 's tg'));
      h += K.f(v.b, K.c(64, 76, 17, 'fa') + K.c(60, 73, 5, 'fA') + K.t(222, 70, 'micrómetro: 1 mm ÷ 1 000', 's') + K.t(222, 86, 'una célula mide unos 10', 's tm'));
      h += K.f(v.c, atomo(K, 64, 128, 6, { r1: 9, dr: 8, rn: 2.4, re: 2.4 }) + K.t(222, 114, 'picómetro (pm):', 's') + K.t(222, 130, '1 micrómetro ÷ 1 000 000', 's tg'));
      h += K.f(v.d, K.t(222, 160, 'ancho de un átomo:', 's') + K.t(222, 176, 'de 60 a 500 pm', 's ta'));
      h += K.f(v.e, K.t(64, 164, 'núcleo: un punto', 's tf'));
      return h + K.f(v.f, K.t(64, 180, 'lo demás: vacío', 's tm'));
    };
    // Cuatro modelos del átomo, uno al lado del otro. Con v.m (práctica) se resalta el elegido y no hay notas.
    const modelos = (v, K) => {
      const X = [47, 129, 211, 293], sel = R(v.m || 0), y = 88;
      const pic = [
        x => K.c(x, y, 26, 'fa'),
        x => K.c(x, y, 26, 'ff') + [[-10, -8], [9, -11], [-3, 6], [12, 7], [-13, 9]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 26) + K.c(x, y, 3.2, 'fF') + [[-17, -12], [19, -6], [-6, 21]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 13, 'lm') + aro(K, x, y, 26, 'lm') + K.c(x, y, 3.2, 'fF') + K.c(x + 13, y, 3.4, 'fA') + K.c(x - 18.4, y - 18.4, 3.4, 'fA') + K.c(x, y + 26, 3.4, 'fA'),
      ];
      const quien = [['Dalton', '1803'], ['Thomson', '1897'], ['Rutherford', '1911'], ['Bohr', '1913']];
      const nota = [['esfera', 'maciza'], ['masa con', 'electrones'], ['núcleo', 'y vacío'], ['niveles', 'de energía']];
      let h = '';
      X.forEach((x, i) => {
        h += K.r(x - 38, 8, 76, 152, sel === i + 1 ? 'fa' : 'fc d', 10);
        h += K.f(v.m ? 1 : v.k - i, K.t(x, 26, quien[i][0], 's') + K.t(x, 42, quien[i][1], 's tm') + pic[i](x));
        h += K.f(v.m ? 0 : v.k - i, K.t(x, 134, nota[i][0], 's ta') + K.t(x, 150, nota[i][1], 's ta'));
      });
      return h + K.f(v.z, K.t(170, 180, 'cada modelo corrige al anterior', 's to'));
    };
    // Un átomo que se llena capa por capa.
    const capasDib = (v, K) => {
      const e = R(v.e), cs = capas(e);
      let h = atomo(K, 100, 92, e, { r1: 20, dr: 15, capas: 3, ult: v.u > 0.5 });
      if (e < 1) return h + K.t(250, 62, 'solo el núcleo', 's tm');
      h += K.t(250, 36, NOMB[e], 'ta') + K.t(250, 58, `${e} ${e === 1 ? 'electrón' : 'electrones'}`, 's') + K.t(250, 86, cs.join(' · '), 'b') + K.t(250, 104, 'por capa', 's tm');
      h += K.f(v.u, K.t(250, 130, `externos: ${cs[cs.length - 1]}`, 's tg'));
      return h + K.f(v.w, K.t(250, 154, 'los que se mueven', 's tm') + K.t(250, 170, 'al unirse', 's tm'));
    };
    // Escalera de niveles de energía (los de arriba quedan más juntos) y un electrón que sube o baja.
    const NY = [0, 150, 100, 66, 44];
    const yNivel = n => { const a = xpClamp(n, 1, 4), i = Math.floor(a); return i >= 4 ? NY[4] : NY[i] + (NY[i + 1] - NY[i]) * (a - i); };
    const escalera = K => { let h = K.c(135, 176, 7, 'fF') + K.t(150, 180, 'núcleo', 's tm', 'start'); for (let n = 1; n <= 4; n++) h += K.l(70, NY[n], 200, NY[n], 'lm') + K.t(62, NY[n] + 4, `nivel ${n}`, 's tm', 'end'); return h; };
    const nivelesDib = (v, K) => {
      let h = escalera(K) + K.c(135, yNivel(v.n || 1), 6, 'fA');
      h += K.f(v.c, K.ar(226, 150, 226, 70, 'lf gr') + K.t(278, 106, 'recibe', 's tf') + K.t(278, 122, 'energía', 's tf'));
      h += K.f(v.p, K.t(135, 26, 'arriba no se queda', 's tm'));
      h += K.f(v.l, onda(K, 150, 112, 4) + K.t(294, 116, 'luz', 'tg'));
      h += K.f(v.s, K.t(276, 142, 'salto grande:', 's tm') + K.t(276, 158, 'más energía', 's tg'));
      return h + K.f(v.h, K.t(250, 196, 'litio: rojo · potasio: lila', 's ta'));
    };
    // Las primeras veinte casillas de la tabla: metales, no metales y gases nobles.
    const CLASE = z => ([2, 10, 18].includes(z) ? 'o' : [3, 4, 11, 12, 13, 19, 20].includes(z) ? 'm' : [5, 14].includes(z) ? 'x' : 'n');
    const CASILLAS = [[1, 0, 0], [2, 7, 0], [19, 0, 3], [20, 1, 3]];
    for (let z = 3; z <= 18; z++) CASILLAS.push([z, (z - 3) % 8, 1 + Math.floor((z - 3) / 8)]);
    const tablaMini = (v, K) => {
      let h = '';
      for (const [z, col, fila] of CASILLAS) {
        const x = 26 + col * 36, y = 34 + fila * 34, c = CLASE(z);
        const f = c === 'm' && v.m > 0.5 ? 'fa' : c === 'o' && v.o > 0.5 ? 'fo' : c === 'n' && (z === 1 ? v.h > 0.5 : v.n > 0.5) ? 'fg' : 'fc';
        h += K.r(x, y, 34, 30, f, 4) + K.t(x + 17, y + 20, SIMB[z], 's');
      }
      let cab = '';
      for (let c = 0; c < 8; c++) cab += K.t(43 + c * 36, 26, c + 1, 's tm');
      h += K.f(v.g, cab);
      return h + K.f(v.m, VV.chip(60, 188, 'metales', 'fa')) + K.f(v.n, VV.chip(162, 188, 'no metales', 'fg')) + K.f(v.o, VV.chip(272, 188, 'gases nobles', 'fo'));
    };
    // Cuatro átomos de cloro y su promedio.
    const bola = (K, x, y, r, s, f, cls = '') => K.c(x, y, r, f) + K.t(x, y + 5, s, cls);
    const promedioDib = (v, K) => {
      let h = K.f(v.a, bola(K, 60, 56, 24, '35', 'fa') + K.t(60, 100, '17 p + 18 n', 's tm'));
      h += K.f(v.b, bola(K, 280, 56, 24, '37', 'fg') + K.t(280, 100, '17 p + 20 n', 's tm'));
      h += K.f(v.c, bola(K, 132, 56, 24, '35', 'fa') + bola(K, 204, 56, 24, '35', 'fa'));
      h += K.f(v.d, K.t(170, 134, '3 × 35 + 37 = 142', ''));
      h += K.f(v.e, K.t(170, 160, '142 ÷ 4 = 35.5', 'b tg'));
      return h + K.f(v.f, K.t(170, 186, 'ningún átomo vale 35.5: es un promedio', 's tm'));
    };

    xpDetalla('icf-cn-atomo-1', {
      luego: {
        'Desde cero: de qué está hecha la materia': [
          ['Paso a paso: el picómetro, la regla de los átomos',
            xpMira('dibujo', 'Un átomo es tan pequeño que el milímetro no sirve para medirlo. Su unidad es el **picómetro**, que se escribe **pm**.', { dib: escalaPm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 192 }, [
              ['Un milímetro es el espacio entre dos rayitas seguidas de una regla escolar.', { a: 1 }],
              ['Parte ese milímetro en mil pedazos: cada uno es un micrómetro. Una célula mide unos diez.', { b: 1 }],
              ['Parte un micrómetro en un millón de pedazos: cada uno es un picómetro.', { c: 1 }],
              ['Un átomo mide entre 60 y 500 picómetros de ancho. Por eso nadie lo ve.', { d: 1 }],
              ['Y el núcleo es decenas de miles de veces más angosto que el átomo entero.', { e: 1 }],
              ['Casi todo el átomo es espacio vacío, con los electrones lejos del núcleo.', { f: 1 }],
            ], 'Picómetro, pm: la unidad para medir átomos. Un átomo mide cientos de pm y casi todo es vacío.'),
            xpHaz('dibujo', 'El radio de un átomo de cloro es de unos **100 pm**. Sube la barra hasta ese valor: las líneas van de 40 en 40.', {
              dib: (v, K) => { let h = K.t(60, 14, 'radio (pm)', 's tm'); for (let k = 0; k <= 4; k++) { const y = 150 - k * 30; h += K.l(96, y, 250, y, k ? 'ls' : 'lm') + K.t(88, y + 4, k * 40, 's tm', 'end'); } return h + K.r(150, 150 - v.h * 0.75, 46, v.h * 0.75, 'fa', 3) + K.t(173, 168, 'cloro', 's'); },
              v: { h: 40 }, metas: { h: 100 }, alto: 226, dice: () => 'Cada línea vale 40 pm: mira entre cuáles dos queda el tope de la barra.',
              manijas: [{ k: 'h', min: 10, max: 160, paso: 10, et: 'altura de la barra', rot: () => '' }], pista: 'Busca las dos líneas entre las que cae el valor y decide a qué parte del camino queda.' }, 'Entre 80 y 120 hay 40: el 100 queda justo a la mitad del camino.')],
        ],
        'Tres partículas': [
          ['La historia de una idea: cuatro modelos del átomo',
            xpMira('dibujo', 'Nadie ha visto un átomo por dentro. Lo que hay son **modelos**: dibujos que se corrigen cuando un experimento los contradice.', { dib: modelos, v: { k: 0, z: 0 }, alto: 190 }, [
              ['Un modelo es una idea de cómo es algo que no se puede ver directamente.', {}],
              ['Dalton, en 1803: cada átomo es una esfera maciza, sin partes por dentro.', { k: 1 }],
              ['Thomson descubrió el electrón en 1897: el átomo sí tiene partes, y con carga.', { k: 2 }],
              ['Rutherford, en 1911, disparó partículas contra una lámina de oro: casi todas pasaron derecho.', { k: 3 }],
              ['Concluyó que hay un núcleo diminuto en el centro y que el resto es vacío.', {}],
              ['Bohr, en 1913: los electrones solo pueden estar en ciertos niveles de energía.', { k: 4 }],
              ['Ninguno se equivocó por descuido: cada uno explicó lo que se sabía en su época.', { z: 1 }],
            ], 'Dalton: esfera. Thomson: electrón. Rutherford: núcleo. Bohr: niveles. Cada modelo corrige al anterior.'),
            xpHaz('dibujo', 'Recorre la historia y detente en el **primer** modelo en el que el átomo tiene un **núcleo** pequeño y casi todo es vacío.', {
              dib: modelos, v: { m: 1 }, metas: { m: 3 }, alto: 214,
              dice: v => ['', 'Una esfera maciza: aquí todavía no hay partes.', 'Electrones repartidos dentro de una masa positiva.', 'Un punto en el centro y los electrones lejos.', 'El centro sigue ahí; ahora los electrones van por niveles.'][R(v.m)],
              manijas: [{ k: 'm', min: 1, max: 4, paso: 1, et: 'modelo', rot: () => '' }], pista: 'Mira los dibujos, no los nombres: busca el primero que tiene un punto en el centro.' }, 'El experimento de la lámina de oro mostró el núcleo: es el modelo de Rutherford.')],
          ['Capas: dónde se acomodan los electrones',
            xpMira('dibujo', 'Los electrones se acomodan en **capas** alrededor del núcleo. Los de la última capa se llaman **electrones de valencia**.', { dib: capasDib, v: { e: 0, u: 0, w: 0 }, alto: 184 }, [
              ['Los electrones no andan en cualquier parte: se acomodan por capas. Este es el hidrógeno.', { e: 1 }],
              ['La primera capa, la más cercana al núcleo, se llena con solo dos electrones.', { e: 2 }],
              ['El tercer electrón ya no cabe ahí: abre una segunda capa. Así es el litio.', { e: 3 }],
              ['La segunda capa recibe hasta ocho. Con diez electrones, el neón la deja llena.', { e: 10 }],
              ['El sodio tiene once: el último queda solo en una tercera capa.', { e: 11 }],
              ['Los de la última capa se llaman electrones externos o de valencia.', { u: 1 }],
              ['Son los que el átomo pierde, gana o comparte cuando se une con otros.', { w: 1 }],
            ], 'Las capas se llenan de adentro hacia afuera: 2, 8, 8. Los de la última son los de valencia.'),
            xpHaz('dibujo', 'Agrega electrones de uno en uno hasta armar el átomo neutro con **3 capas** y **6 electrones externos**.', {
              dib: capasDib, v: { e: 1, u: 1, w: 0 }, cumple: v => R(v.e) === 16, sol: { e: 16 }, alto: 232,
              lee: v => `$${capas(v.e).join(' + ')} = ${R(v.e)}$`, dice: v => `${capas(v.e).length} ${capas(v.e).length === 1 ? 'capa' : 'capas'} y ${capas(v.e).at(-1)} en la última. Una capa nueva solo se abre cuando la anterior se llena.`,
              manijas: [{ k: 'e', min: 1, max: 18, paso: 1, et: 'electrones' }], pista: 'Llena primero las dos capas de adentro y después cuenta los que van en la tercera.' }, '$2 + 8 + 6 = 16$ electrones: es el azufre, con 6 electrones de valencia.')],
          ['Niveles de energía: de dónde sale la luz',
            xpMira('dibujo', 'Cada capa es también un **nivel de energía**. Cuando un electrón baja de nivel, el átomo **emite luz**.', { dib: nivelesDib, v: { n: 1, c: 0, p: 0, l: 0, s: 0, h: 0 }, alto: 206 }, [
              ['Cuanto más lejos del núcleo está un nivel, más energía tiene el electrón que anda en él.', {}],
              ['Si el átomo recibe energía, por ejemplo calor, un electrón salta a un nivel más alto.', { n: 3, c: 1 }],
              ['Allá arriba no se queda: es inestable, como una pelota en lo alto de una escalera.', { p: 1 }],
              ['Al regresar a su nivel devuelve esa energía, y la devuelve en forma de luz.', { n: 1, c: 0, p: 0, l: 1 }],
              ['Un salto grande da luz de más energía; uno corto, de menos. Cada salto tiene su color.', { s: 1 }],
              ['Cada elemento tiene sus propios niveles: el litio da llama roja y el potasio, lila.', { h: 1 }],
              ['Por eso, mirando la luz que emite algo, se sabe qué elementos tiene.', {}],
            ], 'Sube de nivel: absorbe energía. Baja de nivel: emite luz. Cada elemento emite sus propios colores.'),
            xpHaz('dibujo', 'Escoge de qué nivel **sale** el electrón y a cuál **llega** para que el átomo **emita luz** con el salto más grande.', {
              dib: (v, K) => {
                const a = R(v.a), b = R(v.b), ym = (NY[a] + NY[b]) / 2;
                let h = escalera(K) + K.c(135, NY[a], 7, 'fc') + (a === b ? '' : K.ar(135, NY[a], 135, NY[b] + (b > a ? 7 : -7), b > a ? 'lf' : 'lg')) + K.c(135, NY[b], 6, 'fA');
                if (b < a) h += onda(K, 152, ym, a - b) + K.t(288, ym + 5, 'luz', 'tg');
                if (b > a) h += K.t(270, ym - 4, 'recibe', 's tf') + K.t(270, ym + 12, 'energía', 's tf');
                return a === b ? h + K.t(270, 104, 'sin salto', 's tm') : h;
              },
              v: { a: 1, b: 3 }, cumple: v => R(v.a) === 4 && R(v.b) === 1, sol: { a: 4, b: 1 }, alto: 276,
              dice: v => (v.b > v.a ? 'Sube de nivel: para eso tiene que recibir energía, no la emite.' : v.a === v.b ? 'Sale y llega al mismo nivel: no hay salto ni luz.' : v.a === 4 && v.b === 1 ? 'Baja por toda la escalera: el salto más grande que hay.' : 'Baja y emite luz, pero todavía hay un salto más grande que este.'),
              manijas: [{ k: 'a', min: 1, max: 4, paso: 1, et: 'sale del nivel' }, { k: 'b', min: 1, max: 4, paso: 1, et: 'llega al nivel' }], pista: 'Para emitir luz tiene que bajar. Y para que el salto sea grande, que baje lo más que pueda.' }, 'Del nivel 4 al 1: el electrón baja lo máximo y el átomo emite la luz de más energía.')],
        ],
        'Isótopos e iones': [
          ['La regla del octeto: por qué se forman los iones',
            simMira('atomo-ion', 'Los **gases nobles** casi no reaccionan. La **regla del octeto** dice que los demás átomos ganan o pierden electrones para parecerse a ellos.', { p: 10, e: 10 }, [
              ['Los gases nobles, como el neón, tienen su última capa completa. Por eso casi no reaccionan.', {}],
              ['Regla del octeto: los demás átomos tienden a quedar con ocho electrones en la última capa.', {}],
              ['El sodio tiene un solo electrón externo. Le queda más fácil soltarlo que conseguir siete.', { p: 11, e: 11 }],
              ['Al perderlo queda con diez electrones, como el neón, y con carga positiva.', { e: 10 }],
              ['Al cloro, en cambio, le falta uno para completar ocho en su última capa.', { p: 17, e: 17 }],
              ['Lo gana: queda con dieciocho, como el argón, y con carga negativa.', { e: 18 }],
              ['El helio es la excepción: su única capa se llena con dos electrones.', { p: 2, e: 2 }],
            ], 'Octeto: los átomos ganan o pierden electrones hasta quedar con la última capa completa, como un gas noble.'),
            xpHaz('hoja', 'Pon al margen qué hará cada átomo para quedar con la última capa completa.', { modo: 'margen', rotulos: ['gana 1 electrón', 'pierde 2 electrones', 'no cambia'], meta: [1, 2, 0], paras: [['Calcio: tiene 2 electrones externos'], ['Argón: su última capa ya tiene 8'], ['Flúor: tiene 7 electrones externos']], pista: 'Pregunta qué es más corto para llegar a ocho: soltar los pocos que hay o conseguir los que faltan.' }, 'El calcio suelta sus 2, el flúor consigue 1 y el argón, que es gas noble, se queda como está.')],
        ],
        'La tabla': [
          ['Metales, no metales y gases nobles',
            xpMira('dibujo', 'En la tabla, los **metales** quedan a la izquierda, los **no metales** a la derecha y los **gases nobles** en la última columna.', { dib: tablaMini, v: { g: 0, m: 0, n: 0, o: 0, h: 0 }, alto: 208 }, [
              ['Esta es la parte alta de la tabla. Cada casilla es un elemento, ordenado por sus protones.', {}],
              ['El número de arriba dice cuántos electrones externos tienen los de esa columna.', { g: 1 }],
              ['A la izquierda están los metales: brillan, conducen la electricidad y tienen pocos electrones externos.', { m: 1 }],
              ['Como son pocos, tienden a perderlos: los metales forman iones positivos.', {}],
              ['A la derecha están los no metales: les faltan pocos para ocho y tienden a ganarlos.', { n: 1 }],
              ['La última columna son los gases nobles: capa completa, casi no reaccionan.', { o: 1 }],
              ['El hidrógeno es un no metal aunque esté a la izquierda. Casi todo el resto de la tabla son metales.', { h: 1 }],
            ], 'Metales a la izquierda: pierden electrones. No metales a la derecha: los ganan. Gases nobles: completos.'),
            xpHaz('dibujo', 'Recorre el tercer periodo, del sodio al argón, hasta el elemento que **gana 2 electrones** para completar ocho.', {
              dib: (v, K) => {
                const k = R(v.k), z = 10 + k;
                let h = atomo(K, 80, 66, z, { r1: 13, dr: 12, ult: true }) + K.t(232, 40, NOMB[z], 'ta') + K.t(232, 62, `externos: ${k}`, 's tg') + K.t(232, 84, ['', 'metal', 'metal', 'metal', 'metaloide', 'no metal', 'no metal', 'no metal', 'gas noble'][k], 's');
                for (let i = 1; i <= 8; i++) h += K.r(26 + (i - 1) * 36, 122, 34, 30, i === k ? 'fa' : 'fc', 4) + K.t(43 + (i - 1) * 36, 142, SIMB[10 + i], 's');
                return h;
              },
              v: { k: 1 }, metas: { k: 6 }, alto: 232,
              dice: v => (v.k <= 3 ? 'Metal: tiene pocos externos y le queda más fácil perderlos.' : v.k === 4 ? 'Metaloide: a medio camino entre metal y no metal; suele compartir.' : v.k === 8 ? 'Gas noble: capa completa. No gana ni pierde.' : 'No metal: cuenta cuántos le faltan a sus externos para llegar a ocho.'),
              manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'casilla del tercer periodo', rot: () => '' }], pista: 'Si gana 2 y queda con ocho, antes de ganarlos tenía dos menos.' }, 'El azufre tiene 6 electrones externos: con 2 más completa ocho y queda como ion 2−.')],
        ],
        'Más difícil: leer una casilla de la tabla': [
          ['Paso a paso: número de masa y masa atómica promedio',
            xpMira('dibujo', 'El **número de masa** es de un solo átomo y siempre es entero. La **masa atómica** de la tabla es el promedio de muchos átomos.', { dib: promedioDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['El número de masa cuenta los protones y neutrones de un átomo: siempre da un entero.', { a: 1 }],
              ['Pero el cloro de la naturaleza mezcla dos isótopos: el cloro 35 y el cloro 37.', { b: 1 }],
              ['De cada cuatro átomos de cloro, más o menos tres son del liviano y uno del pesado.', { c: 1 }],
              ['Se promedian: tres veces 35 más una vez 37, y el total entre cuatro.', { d: 1 }, '$3 \\times 35 + 37 = 142$'],
              ['Da 35.5: esa es la masa atómica que trae la casilla del cloro.', { e: 1 }, '$142 \\div 4 = 35.5$'],
              ['Ningún átomo de cloro tiene masa 35.5: es un promedio, como decir 2.5 hijos por familia.', { f: 1 }],
            ], 'Número de masa: entero, de un átomo. Masa atómica: promedio de los isótopos, por eso trae decimales.'),
            xpHaz('dibujo', 'El boro natural mezcla **boro 10** y **boro 11**. Pon cuántos de cada 10 átomos son boro 11 para que el promedio dé **10.8**.', {
              dib: (v, K) => { const k = R(v.k); let h = ''; for (let i = 0; i < 10; i++) h += bola(K, 35 + i * 30, 46, 13, i < k ? '11' : '10', i < k ? 'fg' : 'fa', 's'); return h + VV.num(170, 112, dec(10 + k / 10)) + K.t(170, 134, 'promedio de los 10', 's tm'); },
              v: { k: 5 }, metas: { k: 8 }, alto: 222,
              lee: v => `$\\dfrac{${R(v.k)} \\times 11 + ${10 - R(v.k)} \\times 10}{10} = ${dec(10 + R(v.k) / 10)}$`, dice: () => 'Con más átomos pesados, el promedio se acerca a 11; con menos, a 10.',
              manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'átomos de boro 11' }], pista: 'El promedio queda mucho más cerca de 11 que de 10: tiene que haber más del pesado.' }, '$(8 \\times 11 + 2 \\times 10) \\div 10 = 10.8$: ocho de cada diez átomos son boro 11.')],
          ['Errores comunes sobre el átomo',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** muy comunes sobre el átomo. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoBola, ['átomo: bolita', 'maciza'], icoVacio, ['casi todo', 'es vacío']],
              [icoAtomo('fz'), ['perdió un electrón', 'ya no es sodio'], icoAtomo('fF'), ['11 protones:', 'aún es sodio']],
              [icoNucleo, ['masa 23:', '23 neutrones'], icoNucleo, ['23 − 11 protones', '= 12 neutrones']],
              [icoEntra, ['ganó un electrón:', 'carga positiva'], icoEntra, ['el electrón es −:', 'carga negativa']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'gana electrones: −  ·  los pierde: +', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: imaginar el átomo como una bolita maciza. Casi todo él es espacio vacío.', { f1: 1 }],
              ['Error 2: creer que un ion es otro elemento. Los protones no cambiaron: es el mismo.', { f2: 1 }],
              ['Error 3: creer que el número de masa son los neutrones. Hay que restarle los protones.', { f3: 1 }],
              ['Error 4: creer que ganar un electrón deja carga positiva. El electrón es negativo.', { f4: 1 }],
              ['Ganar electrones deja carga negativa; perderlos, positiva. Suena al revés, pero así es.', { z: 1 }],
            ], 'Vacío por dentro; el ion sigue siendo el mismo elemento; neutrones = masa − protones; ganar electrones da carga −.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un átomo con 15 protones y 18 electrones tiene carga 3−'], ['El ion K⁺ dejó de ser potasio'], ['Con número de masa 31 y 15 protones hay 16 neutrones'], ['El átomo es una esfera maciza, sin huecos']], pista: 'Compara protones con electrones, y réstale los protones al número de masa.' }, '$15 - 18 = -3$ y $31 - 15 = 16$: la carga sale de los electrones y los neutrones, de restar.')],
        ],
      },
      practica: {
        'La historia de una idea: cuatro modelos del átomo': ['atomo-lamina-oro'],
        'Niveles de energía: de dónde sale la luz': ['atomo-salto-luz'],
        'Isótopos e iones': ['atomo-isotopo-ion'],
        'Metales, no metales y gases nobles': ['atomo-casilla-tabla'],
        'Paso a paso: número de masa y masa atómica promedio': ['atomo-mezcla-isotopos', 'completa-solucion'],
        'Errores comunes sobre el átomo': ['caza-error'],
      },
      cierre: 'Protones: qué elemento es. Capas y electrones externos: cómo reacciona. Octeto: por qué hay iones. La tabla lo ordena.',
    });

    // Armar un ion moviendo los electrones de la última capa (va después de la explicación del octeto).
    xpSuma('icf-cn-atomo-1', {
      'La regla del octeto: por qué se forman los iones': [
        simHaz('atomo-ion', 'Este es **magnesio** neutro. Quítale o ponle **electrones** hasta que su última capa quede completa por el camino más corto.',
          { v: { p: 12, e: 12 }, mueve: ['e'], hasta: (c, v) => v.p === 12 && v.e === 10, sol: { e: 10 } },
          'Soltó sus 2 electrones externos: quedó con 10, como el neón, y con carga 2+.'),
        simHaz('atomo-ion', 'Este es **azufre** neutro. Dale los **electrones** que le faltan para completar su última capa.',
          { v: { p: 16, e: 16 }, mueve: ['e'], hasta: (c, v) => v.p === 16 && v.e === 18, sol: { e: 18 },
            predice: { q: 'Al azufre le faltan 2 electrones para completar ocho. Si los gana, su carga queda…', ops: ['2−', '2+', 'en cero'], bien: 0,
              porque: 'Cada electrón que entra suma una carga negativa: con dos de más queda 2−.' } },
          'Ganó 2 electrones: quedó con 18, como el argón, y con carga 2−.'),
      ],
    });
  }

  // ============================================================================================== 2 · tipos de enlace
  {
    // Las tres pruebas: fundir, disolver y conducir.
    const pruebas = (v, K) => {
      let h = '';
      [[60, 'fundir'], [170, 'disolver'], [280, 'conducir']].forEach(([x, s]) => { h += K.r(x - 50, 8, 100, 150, 'fc d', 10) + K.t(x, 28, s, 'ta'); });
      h += K.f(v.a, K.r(24, 66, 28, 26, 'fz', 3) + K.ar(58, 80, 72, 80, 'lm') + `<ellipse class="xf fa" cx="90" cy="88" rx="16" ry="6"/>` + K.t(60, 124, 'de sólido', 's') + K.t(60, 140, 'a líquido', 's'));
      h += K.f(v.b, vaso(K, 146, 46, 48, 56, 0.75, 8) + K.t(170, 124, 'se reparte', 's') + K.t(170, 140, 'en el agua', 's'));
      h += K.f(v.c, K.r(244, 84, 30, 14, 'fz', 3) + K.pl([[259, 84], [259, 60], [288, 60]]) + K.pl([[274, 91], [300, 91], [300, 72]]) + K.c(300, 60, 12, 'fG') + K.t(280, 124, 'deja pasar', 's') + K.t(280, 140, 'la corriente', 's'));
      h += K.f(v.c - 1, K.c(259, 70, 2.6, 'fk') + K.c(272, 60, 2.6, 'fk') + K.c(288, 91, 2.6, 'fk') + K.t(170, 192, 'corriente: cargas que se mueven', 's ta'));
      return h + K.f(v.a - 1, K.t(170, 174, 'fusión alta: partículas bien agarradas', 's tg'));
    };
    // Sodio, neón y cloro con su última capa.
    const octeto2 = (v, K) => {
      let h = K.f(v.a, atomo(K, 60, 76, 11, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(60, 22, 'sodio', 's') + K.t(60, 128, 'externos: 1', 's tg'));
      h += K.f(v.b, atomo(K, 170, 76, 10, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(170, 22, 'neón', 's') + K.t(170, 128, 'externos: 8', 's tg') + K.t(170, 146, 'estable', 's to'));
      h += K.f(v.c, K.t(60, 146, 'metal: suelta 1', 's ta'));
      h += K.f(v.d, atomo(K, 280, 76, 17, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(280, 22, 'cloro', 's') + K.t(280, 128, 'externos: 7', 's tg') + K.t(280, 146, 'no metal: falta 1', 's ta'));
      return h + K.f(v.e, K.t(170, 178, 'solos no pueden: necesitan a otro átomo', 's to'));
    };
    // Los tres enlaces por dentro: red de iones, moléculas sueltas y mar de electrones.
    const tresClases = (v, K) => {
      let h = '';
      [[60, 'iónico'], [170, 'covalente'], [280, 'metálico']].forEach(([x, s]) => { h += K.r(x - 52, 8, 104, 150, 'fc d', 10) + K.t(x, 26, s, 'ta'); });
      let red = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) red += (r + c) % 2 ? K.c(27 + c * 22, 44 + r * 22, 6, 'fF') : K.c(27 + c * 22, 44 + r * 22, 9.5, 'fa');
      h += K.f(v.a, red + K.t(60, 134, 'red de iones', 's')) + K.f(v.a - 1, K.t(60, 150, 'fijos', 's tf'));
      let mol = '';
      [[140, 52], [192, 48], [162, 82], [200, 96], [140, 108]].forEach(([x, y], i) => { const g = i * 1.3; mol += K.c(x + 9 * Math.cos(g), y + 9 * Math.sin(g), 4.5, 'fc') + K.c(x + 9 * Math.cos(g + 1.9), y + 9 * Math.sin(g + 1.9), 4.5, 'fc') + K.c(x, y, 7.5, 'fg'); });
      h += K.f(v.b, mol + K.t(170, 134, 'moléculas', 's') + K.t(170, 150, 'sin carga', 's tm'));
      let mar = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) mar += K.c(244 + c * 24, 48 + r * 28, 8, 'fz');
      h += K.f(v.c, mar + VV.particulas(232, 36, 96, 84, 10, { r: 2.6, a: 14, t: 1.1, tono: 'fA', semilla: 6 }) + K.t(280, 134, 'mar de electrones', 's') + K.t(280, 150, 'libres', 's to'));
      return h + K.f(v.d, K.t(170, 184, 'conduce: si hay cargas que se muevan', 's tg'));
    };
    // Tres medidas de una planta y cuánto creció cada tramo.
    const pctDib = (v, K) => {
      let h = K.l(30, 150, 310, 150, 'lm');
      h += K.f(v.a, [[60, 20], [150, 30], [240, 42]].map(([x, n]) => K.r(x, 150 - n * 2, 40, n * 2, 'fa', 3) + K.t(x + 20, 144 - n * 2, n, 's')).join(''));
      h += K.f(v.b, K.ar(104, 104, 144, 90, 'lg') + K.t(118, 82, '+10', 's tg') + K.ar(194, 84, 234, 66, 'lg') + K.t(208, 58, '+12', 's tg'));
      h += K.f(v.c, K.t(125, 174, '10 ÷ 20: 50 %', 's tg'));
      h += K.f(v.d, K.t(225, 174, '12 ÷ 30: 40 %', 's tm'));
      return h + K.f(v.e, K.t(170, 198, 'en porcentaje gana el primer tramo', 's to'));
    };

    xpDetalla('icf-cn-atomo-2', {
      luego: {
        'Desde cero: por qué se pegan los átomos': [
          ['Tres pruebas: fundir, disolver y conducir',
            xpMira('dibujo', 'Un enlace no se ve, pero se delata. A cada sustancia se le hacen tres pruebas: **fundirla**, **disolverla** y ver si **conduce**.', { dib: pruebas, v: { a: 0, b: 0, c: 0 }, alto: 202 }, [
              ['Para descubrir un enlace no hace falta ver átomos: basta hacerle tres pruebas a la sustancia.', {}],
              ['Fundir es pasar de sólido a líquido. La temperatura a la que ocurre es el punto de fusión.', { a: 1 }],
              ['Un punto de fusión alto dice que las partículas están agarradas con mucha fuerza.', { a: 2 }],
              ['Disolverse es repartirse en el agua hasta que no se ven granos.', { b: 1 }],
              ['Conducir es dejar pasar la corriente eléctrica. Se prueba con una pila y un bombillo.', { c: 1 }],
              ['La corriente son cargas que se mueven. Sin cargas libres, el bombillo no enciende.', { c: 2 }],
            ], 'Fundir: de sólido a líquido. Disolver: repartirse en el agua. Conducir: dejar pasar cargas que se mueven.'),
            xpHaz('dibujo', 'Hay tres sólidos en la estufa. Calienta hasta que **dos** estén fundidos y el otro siga sólido.', {
              dib: (v, K) => {
                let h = VV.num(170, 34, R(v.T), '°C');
                [[60, 'azufre', 115], [170, 'estaño', 232], [280, 'bromuro de sodio', 747]].forEach(([x, s, pf]) => {
                  h += (v.T >= pf ? `<ellipse class="xf fa" cx="${x}" cy="98" rx="30" ry="8"/>` : K.r(x - 20, 70, 40, 34, 'fz', 4)) + K.t(x, 128, s, 's') + K.t(x, 144, `funde a ${pf} °C`, 's tm');
                });
                return h;
              },
              v: { T: 0 }, cumple: v => v.T >= 250 && v.T < 750, sol: { T: 400 }, alto: 226,
              dice: v => (v.T < 115 ? 'Todavía ninguno llega a su punto de fusión.' : v.T < 232 ? 'Ya se fundió el azufre: sus partículas eran las menos agarradas.' : v.T < 747 ? 'Dos ya son líquidos. La sal sigue sólida: su red es muy firme.' : 'Se fundieron los tres: te pasaste del punto de fusión de la sal.'),
              manijas: [{ k: 'T', min: 0, max: 900, paso: 50, et: 'temperatura (°C)' }], pista: 'Busca una temperatura que quede por encima de dos puntos de fusión y por debajo del tercero.' }, 'Entre 232 °C y 747 °C: el azufre y el estaño ya fundieron; la sal, de unión más fuerte, todavía no.'),
          ],
          ['Recuerda: ocho electrones y quién los consigue',
            xpMira('dibujo', 'Todo enlace sale de lo mismo: cada átomo busca **ocho electrones** en su última capa, y **solo** no lo logra.', { dib: octeto2, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 190 }, [
              ['En la lección anterior viste las capas: los electrones de la última son los externos.', { a: 1 }],
              ['También viste el octeto: un átomo queda estable con ocho electrones en su última capa.', { b: 1 }],
              ['Un metal, como el sodio, tiene pocos externos: le sale más fácil soltarlos.', { c: 1 }],
              ['Un no metal, como el cloro, tiene siete: le sale más fácil conseguir el que falta.', { d: 1 }],
              ['Ninguno lo logra solo. Para completar su capa necesita a otro átomo: eso es un enlace.', { e: 1 }],
            ], 'Metal: pocos electrones externos, los suelta. No metal: casi ocho, consigue los que faltan.'),
            xpHaz('hoja', 'Pon al margen qué hace cada átomo para completar su última capa.', { modo: 'margen', rotulos: ['pierde electrones', 'gana electrones', 'ya está completo'], meta: [1, 0, 2], paras: [['Yodo: no metal con 7 electrones externos'], ['Potasio: metal con 1 electrón externo'], ['Kriptón: gas noble con 8 electrones externos']], pista: 'Mira si es metal o no metal y cuántos electrones externos tiene.' }, 'El yodo consigue 1, el potasio suelta el suyo y el kriptón no necesita nada.')],
        ],
        Compartir: [
          ['Paso a paso: quién jala más los electrones',
            simMira('enlace-jala', 'Cada átomo **jala** los electrones del enlace con cierta fuerza: eso es su **electronegatividad**. Compararlas decide el enlace.', { par: 1, e: 2 }, [
              ['La electronegatividad es un número: cuanto más alto, más fuerte jala ese átomo los electrones.', {}],
              ['Dos cloros jalan igual, 3.2 cada uno: el par queda en el medio. Es covalente apolar.', {}],
              ['Hidrógeno y cloro: 2.2 contra 3.2. En el medio los electrones no se quedan.', { par: 2, e: 2 }],
              ['Se corren hacia el cloro, que queda un poco negativo. Es covalente polar.', { e: 3 }],
              ['Sodio y cloro: 0.9 contra 3.2. La diferencia es enorme.', { par: 0, e: 2 }],
              ['El cloro se lleva el electrón del todo: ya no comparten. Es iónico.', { e: 4 }],
              ['Diferencia nula, apolar; mediana, polar; muy grande, iónico.', {}],
            ], 'Electronegatividad: qué tan fuerte jala. Igual: apolar. Algo distinta: polar. Muy distinta: iónico.'),
            simHaz('enlace-jala', 'Pasa a la pareja **hidrógeno y cloro** y deja los **electrones** del enlace donde se quedan de verdad.',
              { v: { par: 1, e: 2 }, hasta: (c, v) => v.par === 2 && c.estable, sol: { par: 2, e: 3 },
                predice: { q: 'El cloro jala más que el hidrógeno. Los electrones del enlace quedan…', ops: ['más cerca del cloro', 'justo en el medio', 'más cerca del hidrógeno'], bien: 0,
                  porque: 'El que más jala acerca los electrones, y ese lado queda un poco negativo.' } },
              'Jalan distinto, pero ninguno se los arranca al otro: covalente polar.'),
            simHaz('enlace-jala', 'Ahora la pareja **sodio y cloro**: lleva los **electrones** hasta donde quedan estables.',
              { v: { par: 2, e: 3 }, hasta: (c, v) => v.par === 0 && c.estable, sol: { par: 0, e: 4 } },
              'Con una diferencia tan grande, el electrón pasa completo al cloro: enlace iónico.')],
        ],
        'Un mar': [
          ['Paso a paso: red, molécula y mar frente al bombillo',
            xpMira('dibujo', 'Los tres enlaces arman cosas distintas: una **red de iones**, **moléculas** sueltas o un **mar de electrones**.', { dib: tresClases, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 196 }, [
              ['Así se verían por dentro, muy aumentadas, una sal, el agua y un metal.', {}],
              ['Iónico: iones positivos y negativos intercalados en una red ordenada. No hay moléculas sueltas.', { a: 1 }],
              ['En el sólido cada ion está fijo en su puesto: hay cargas, pero no se pueden mover.', { a: 2 }],
              ['Covalente: grupos pequeños de átomos, las moléculas. Cada una es neutra, sin carga.', { b: 1 }],
              ['Metálico: átomos en fila que soltaron sus electrones externos. Esos electrones andan libres.', { c: 1 }],
              ['Solo conduce lo que tiene cargas que se muevan: electrones libres o iones sueltos.', { d: 1 }],
            ], 'Red iónica: cargas fijas. Moléculas: sin carga. Mar de electrones: cargas libres. Conduce lo que mueve cargas.'),
            simHaz('probador', 'El probador está sobre **sal en grano** y no enciende. Cambia la muestra a **sal disuelta en agua**.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 1, sol: { m: 1 },
                predice: { q: 'La sal sólida no enciende el bombillo. Disuelta en agua…', ops: ['sí lo enciende', 'tampoco lo enciende', 'depende del color de la sal'], bien: 0,
                  porque: 'Disuelta, sus iones quedan sueltos y llevan la carga de un electrodo al otro.' } },
              'Son los mismos iones: fijos en la red no conducen; sueltos en el agua, sí.'),
            simHaz('probador', 'Busca la muestra que tiene algo **disuelto** y aun así **no** enciende el bombillo.',
              { v: { m: 1 }, hasta: (c, v) => v.m === 2, sol: { m: 2 } },
              'El azúcar se disuelve en moléculas sin carga: disolverse no basta para conducir.'),
            simHaz('probador', 'Ahora encuentra la única muestra **sólida** que sí enciende el bombillo.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 3, sol: { m: 3 } },
              'Solo el metal conduce estando sólido: su mar de electrones ya anda suelto.')],
        ],
        'Más difícil: el enlace por sus propiedades': [
          ['Paso a paso: crecer en porcentaje',
            xpMira('dibujo', 'A veces preguntan en qué tramo algo creció más **en porcentaje**. No gana el salto más alto: se compara con el valor de **partida**.', { dib: pctDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Una planta medía 20 centímetros, después 30 y después 42.', { a: 1 }],
              ['Primer tramo: creció 10. Segundo tramo: creció 12. En centímetros gana el segundo.', { b: 1 }],
              ['En porcentaje se divide lo que creció entre el valor con que empezó el tramo.', {}],
              ['Primer tramo: 10 entre 20 da 0.5, o sea 50 %.', { c: 1 }, '$10 \\div 20 = 0.5$'],
              ['Segundo tramo: 12 entre 30 da 0.4, o sea 40 %.', { d: 1 }, '$12 \\div 30 = 0.4$'],
              ['En porcentaje gana el primero: creció menos centímetros, pero partía de menos.', { e: 1 }],
            ], 'Crecimiento en porcentaje: lo que creció dividido entre el valor de partida del tramo.'),
            xpHaz('dibujo', 'Una barra vale **25**. Súbela hasta que haya crecido un **40 %**.', {
              dib: (v, K) => K.l(60, 150, 280, 150, 'lm') + K.r(110, 150 - v.x * 2.4, 50, v.x * 2.4, 'fa', 3) + K.r(110, 90, 50, 60, 'fn d', 3) + K.t(86, 94, 'antes: 25', 's tm', 'end') + K.t(226, 100, `creció ${R(v.x) - 25}`, 'tg'),
              v: { x: 25 }, metas: { x: 35 }, alto: 226, lee: v => `$${R(v.x) - 25} \\div 25$`, dice: () => 'Lo que creció se compara con el valor de partida, que es 25.',
              manijas: [{ k: 'x', min: 25, max: 50, paso: 5, et: 'valor de la barra' }], pista: 'Halla primero cuánto es el 10 % de 25 y repítelo cuatro veces.' }, '$10 \\div 25 = 0.4$, o sea 40 %: la barra llega a 35.')],
          ['Paso a paso: cargas que suman cero',
            simMira('cargas-cero', 'Un compuesto iónico es **neutro**: los electrones que entrega el metal son justo los que reciben los no metales.', { a: 1, b: 1, m: 2, x: 1 }, [
              ['El bario es un metal que pierde 2 electrones: queda con carga 2+.', {}],
              ['Cada yodo es un no metal que gana 1 electrón: queda con carga 1−.', {}],
              ['Con un solo yodo sobra un electrón sin dueño: la cuenta da 1+, no cero.', {}],
              ['Con dos yodos cada electrón tiene dónde llegar: la suma da cero.', { b: 2 }, '$+2 - 1 - 1 = 0$'],
              ['Al revés: el potasio pierde 1 y el azufre gana 2. Con uno de cada uno queda un puesto vacío.', { a: 1, b: 1, m: 1, x: 2 }],
              ['Hacen falta dos potasios por cada azufre para que la suma dé cero.', { a: 2 }, '$+1 + 1 - 2 = 0$'],
            ], 'Las cargas de un compuesto iónico suman cero: se ajusta cuántos átomos de cada uno hacen falta.'),
            simHaz('cargas-cero', 'El sodio pierde 1 electrón y el oxígeno gana 2. Pon cuántos **átomos de cada uno** dejan la carga total en **cero**.',
              { v: { a: 1, b: 2, m: 1, x: 2 }, mueve: ['a', 'b'], hasta: c => c.total === 0, sol: { a: 2, b: 1 } },
              'Dos sodios entregan 2 electrones y un oxígeno los recibe: $+1 + 1 - 2 = 0$.')],
          ['Errores comunes sobre los enlaces',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** sobre los enlaces. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoVaso([[-4, 0, 'fA'], [3, 4, 'fA'], [4, -1, 'fA']]), ['sal disuelta:', 'electrones libres'], icoVaso([[-4, 0, 'fF'], [3, 4, 'fk'], [4, -1, 'fF']]), ['lleva la carga', 'con iones sueltos']],
              [icoVaso([[-3, 2, 'fk']]), ['todo lo disuelto', 'conduce'], icoVaso([[-4, 0, 'fG'], [3, 4, 'fG']]), ['azúcar disuelta:', 'no conduce']],
              [icoBola, ['sal sólida:', 'no tiene iones'], icoRed, ['sí tiene: están', 'fijos en la red']],
              [icoRed, ['funde muy alto:', 'es una sal'], icoBarra, ['un metal también', 'funde muy alto']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'pregunta siempre: ¿qué carga se mueve?', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: creer que la sal disuelta conduce con electrones libres. Conduce con iones.', { f1: 1 }],
              ['Error 2: creer que todo lo que se disuelve conduce. El azúcar se disuelve y no conduce.', { f2: 1 }],
              ['Error 3: creer que la sal sólida no tiene iones. Los tiene, pero fijos en la red.', { f3: 1 }],
              ['Error 4: decidir con una sola pista. Un metal también puede fundir muy alto.', { f4: 1 }],
              ['Ante cada prueba pregunta lo mismo: ¿hay cargas?, ¿se pueden mover?', { z: 1 }],
            ], 'Metal: electrones libres. Sal disuelta o fundida: iones sueltos. Sal sólida: iones fijos. Azúcar: sin cargas.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Un cristal de sal tiene iones, pero no se pueden mover'], ['El alcohol disuelto en agua conduce solo por estar disuelto'], ['El aluminio conduce porque sus iones nadan en agua'], ['Una sal fundida conduce porque sus iones quedan libres']], pista: 'En cada frase busca qué carga hay y si de verdad se puede mover.' }, 'Iones fijos no conducen; iones libres, sí. El alcohol no forma iones y el aluminio conduce con electrones.')],
        ],
      },
      practica: {
        'Compartir': ['atomo-comparte-hidrogenos'],
        'Paso a paso: quién jala más los electrones': ['atomo-jala-par'],
        'Paso a paso: red, molécula y mar frente al bombillo': ['atomo-probador-bombillo'],
        'Más difícil: el enlace por sus propiedades': ['atomo-estufa-molecular'],
        'Paso a paso: cargas que suman cero': ['atomo-pareja-tabla', 'completa-solucion'],
        'Errores comunes sobre los enlaces': ['caza-error'],
      },
      cierre: 'Entregar, compartir o soltar electrones: se descubre fundiendo, disolviendo y probando si hay cargas que se muevan.',
    });

    // La explicación de «Un mar» que ya estaba casi no cambiaba de un momento a otro: ahora el metal conduce y se dobla a la vista.
    const marDib = (v, K) => {
      let h = '';
      for (let i = 0; i < 6; i++) h += K.c(50 + i * 40, 62, 13, 'fz') + K.c(50 + i * 40 + 20 * (v.d || 0), 98, 13, 'fz');
      h += K.f(v.m, VV.particulas(34, 44, 262, 72, 16, { r: 2.6, a: 16, t: 1.1, tono: 'fA', semilla: 4 }));
      h += K.f(v.c, VV.flecha(40, 136, 300, 136, 'la gr', { fluye: true }));
      h += K.f(v.x, K.c(292, 160, 6.5, 'fa') + K.c(308, 160, 4, 'fF') + K.c(300, 176, 6.5, 'fa') + K.c(316, 176, 4, 'fF') + K.l(284, 168, 324, 168, 'lf'));
      const s = v.x > 0.5 ? 'la sal se parte: cargas iguales chocan' : v.d > 0.5 ? 'se dobla: una capa resbala sobre otra' : v.s > 0.5 ? 'conduce aunque esté sólido' : v.c > 0.5 ? 'las cargas corren: conduce' : v.m > 0.5 ? 'mar de electrones' : '';
      return h + K.t(150, 172, s, 's ta');
    };
    const L2 = EXPLORA['icf-cn-atomo-2'], iMar = L2.pasos.findIndex(p => p.tipo === 'muestra' && L2.caps[p.cap] === 'Un mar');
    if (iMar >= 0) L2.pasos[iMar] = { ...xpMira('dibujo', L2.pasos[iMar].texto, { dib: marDib, v: { m: 0, c: 0, s: 0, d: 0, x: 0 }, alto: 190 }, [
      ['Los electrones externos quedan sueltos entre los átomos del metal.', { m: 1 }],
      ['Por eso conduce la electricidad y el calor: esas cargas pueden correr.', { c: 1 }],
      ['Y conduce aunque esté sólido, sin fundirlo ni disolverlo.', { s: 1 }],
      ['También se dobla: una capa de átomos resbala sobre otra y el mar las sigue uniendo.', { d: 1, c: 0 }],
      ['Una sal, en cambio, se parte: al correrse la red quedan frente a frente cargas iguales.', { x: 1 }],
    ], L2.pasos[iMar].idea), cap: L2.pasos[iMar].cap };
  }
}
;
//#archivo js/explora-det-icf-cn-celula.js
// Lecciones muy detalladas del mundo «icf-cn-celula» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Célula y Organismos», para quien no sabe nada de biología. Va ANTES de «Dentro de la Célula»: aquí no se dan
// por sabidos los organelos. Cada palabra se explica antes de usarse, los ejercicios van entre un concepto y otro
// (`practica`) y en cada lección varios «Tu turno» se responden moviendo la escena (modelos SIM propios, abajo).
// Ejemplos propios, distintos de los de los ejercicios. Código genético real (tabla estándar de 64 codones).
{
  const X = XLAB, { el, via } = OGX, n = OGX.n;
  const tope = x => Math.max(0, Math.min(1, x));
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  // Valor de una lista en un punto intermedio (los dibujos se animan pasando por valores con decimales).
  const li = (a, x) => { const i = Math.max(0, Math.min(a.length - 1, Math.floor(x))), j = Math.min(a.length - 1, i + 1); return a[i] + (a[j] - a[i]) * tope(x - i); };

  // ------------------------------------------------------------------------------------- piezas realistas (sobre XLAB)
  const G = k => `url(#xlb-${k})`, borde = (c = 'ink', w = 1.2) => `style="stroke:var(--${c});stroke-width:${w}"`;
  // Bacteria: pared, membrana, ADN suelto y flagelo.
  const bact = (x, y, s = 1) => `<path d="M${n(x + 30 * s)} ${n(y)} q${n(8 * s)} ${n(-14 * s)} ${n(16 * s)} ${n(-3 * s)} t${n(14 * s)} ${n(2 * s)}" fill="none" ${borde('mute', 1.6)}/>` +
    `<rect x="${n(x - 34 * s)}" y="${n(y - 17 * s)}" width="${n(68 * s)}" height="${n(34 * s)}" rx="${n(17 * s)}" fill="${G('l-aceite')}" ${borde('gold', n(3.2 * s))}/>` +
    `<rect x="${n(x - 29 * s)}" y="${n(y - 12 * s)}" width="${n(58 * s)}" height="${n(24 * s)}" rx="${n(12 * s)}" fill="none" ${borde('ink', 1)}/>` +
    `<path d="M${n(x - 14 * s)} ${n(y - 2 * s)} c${n(6 * s)} ${n(-10 * s)} ${n(16 * s)} ${n(8 * s)} ${n(22 * s)} ${n(-2 * s)} c${n(4 * s)} ${n(-8 * s)} ${n(-10 * s)} ${n(-6 * s)} ${n(-8 * s)} ${n(4 * s)} c${n(2 * s)} ${n(10 * s)} ${n(-18 * s)} ${n(8 * s)} ${n(-14 * s)} ${n(-2 * s)}Z" fill="none" ${borde('fire', 1.6)}/>`;
  const mini = (x, y, r) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 0.85)}" fill="${G('celula')}" ${borde('fire', 0.9)}/><circle cx="${n(x + r * 0.15)}" cy="${n(y)}" r="${n(r * 0.32)}" fill="${G('nucleo')}"/>`;
  const miniV = (x, y, r) => `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="3" fill="${G('cel-v')}" ${borde('ok', 1.6)}/><circle cx="${n(x + r * 0.4)}" cy="${n(y + r * 0.2)}" r="${n(r * 0.25)}" fill="${G('nucleo')}"/>`;
  const globo = (x, y, r = 16) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${G('l-rojo')}" ${borde('fire', 1)}/><ellipse class="xf fk" cx="${n(x)}" cy="${n(y)}" rx="${n(r * 0.45)}" ry="${n(r * 0.4)}" opacity=".16"/>`;
  const hoz = (x, y, r = 16) => `<path d="M${n(x - r)} ${n(y - r * 0.6)} Q${n(x)} ${n(y + r * 0.2)} ${n(x + r)} ${n(y - r * 0.6)} Q${n(x + r * 0.1)} ${n(y + r * 1.1)} ${n(x - r)} ${n(y - r * 0.6)}Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
  // Lo que se ve por el microscopio: un círculo con la muestra adentro y las líneas del aumento.
  const ocular = (cx, cy, r, dentro) => `<circle class="xf fk" cx="${cx}" cy="${cy}" r="${r + 3}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${G('papel')}" ${borde('ink', 3)}/>${dentro}`;
  const aumento = (x, y1, y2) => `<path d="M${x - 8} ${y1} L${x - 22} ${y2} M${x + 8} ${y1} L${x + 22} ${y2}" fill="none" style="stroke:var(--mute);stroke-width:1;stroke-dasharray:3 4"/>`;
  // Flecha con la tinta del tema (se ve en claro y en oscuro).
  const flecha = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 8 * Math.cos(a + d))} ${n(y2 - 8 * Math.sin(a + d))}`; return `<path d="M${x1} ${y1} L${x2} ${y2} M${q(0.45)} L${x2} ${y2} L${q(-0.45)}" fill="none" stroke-linecap="round" ${borde('ink', 1.8)}/>`; };
  const guia = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${borde('mute', 1)}/>`;

  // Todo lo vivo está hecho de células: una persona, una mata y una bacteria (k cuántos se ven).
  const vivos = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.persona(60, 166, 0.8);
    if (k >= 2) s += aumento(60, 110, 92) + ocular(60, 60, 32, [[-14, -10], [10, -12], [-2, 9], [17, 10], [-18, 12]].map(([a, b]) => mini(60 + a, 60 + b, 9.5)).join('')) + X.rot(60, 186, 'billones');
    if (k >= 3) s += X.planta(170, 166, 22, 1, { hojas: 4 }) + aumento(170, 104, 92) + ocular(170, 60, 32, [[-17, -12], [3, -12], [-17, 6], [3, 6]].map(([a, b]) => miniV(170 + a + 7, 60 + b + 3, 9)).join('')) + X.rot(170, 186, 'millones');
    if (k >= 4) s += X.gota(282, 150, 11) + aumento(282, 136, 92) + ocular(282, 60, 32, bact(272, 62, 0.55)) + X.rot(282, 186, 'una sola');
    if (v.t) s += X.rot(170, 13, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Bacteria, célula animal y célula vegetal lado a lado.
  const tres = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += bact(52, 96, 1) + X.rot(60, 150, 'bacteria');
    if (v.a) s += X.rot(60, 52, 'ADN suelto');
    if (k >= 2) s += X.celula(172, 96, 40, 'animal') + X.rot(172, 150, 'animal');
    if (v.b) s += X.rot(172, 44, 'núcleo') + guia(174, 50, 174, 88);
    if (k >= 3) s += X.celula(286, 96, 36, 'vegetal') + X.rot(286, 150, 'vegetal');
    if (v.c) s += X.rot(286, 52, 'núcleo y pared');
    if (v.e) s += X.rot(60, 20, 'procariota', 'oscuro') + X.rot(229, 20, 'eucariotas', 'oscuro');
    if (v.m) s += X.rot(170, 186, 'las tres: membrana, citoplasma y ADN');
    return X.foto(s, 200, 'lab');
  };
  // Agua de la llave, agua destilada y una gota de sangre vista al microscopio.
  const sales = (x, y, k) => Array.from({ length: k }, (_, i) => `<circle class="xf fk" cx="${n(x - 18 + (i * 13) % 36)}" cy="${n(y - 12 - (i * 17) % 34)}" r="1.8" opacity=".6"/>`).join('');
  const sangre = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.vaso(50, 166, 58, 68, 0.7, 'agua') + sales(50, 166, 9) + X.rot(50, 186, 'de la llave') + X.rot(50, 84, 'agua + sales');
    if (k >= 2) s += X.vaso(150, 166, 58, 68, 0.7, 'agua') + X.rot(150, 186, 'destilada') + X.rot(150, 84, v.a ? 'nada disuelto' : 'solo agua');
    if (k >= 3) s += X.gota(262, 150, 11, 'rojo') + aumento(262, 136, 106) + ocular(262, 70, 36, [[-16, -12], [12, -16], [-2, 6], [20, 10], [-20, 14]].map(([a, b]) => globo(262 + a, 70 + b, 10)).join('')) + X.rot(262, 186, 'glóbulos rojos');
    if (k >= 4) s += X.rot(262, 16, 'sin núcleo ni pared', 'oscuro');
    if (v.q) s += flecha(184, 124, 220, 96);
    return X.foto(s, 200, 'lab');
  };
  // El cuerpo con un órgano de cada sistema (k cuántos se ven).
  const ORG = [['respiratorio · pulmones', [141, 88]], ['circulatorio · corazón', [120, 98]], ['digestivo · estómago', [134, 126]], ['excretor · riñones', [152, 130]], ['endocrino · páncreas', [116, 141]]];
  const cuerpo = v => {
    const k = v.k || 0;
    let s = `<circle cx="110" cy="30" r="15" fill="${G('piel')}"/><path d="M96 46 H124 Q160 50 160 78 V196 H60 V78 Q60 50 96 46Z" fill="${G('piel')}"/>`;
    if (k >= 1) s += guia(110, 48, 110, 74) + `<ellipse cx="92" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/><ellipse cx="128" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/>`;
    if (k >= 2) s += `<path d="M112 112 C96 100 100 86 112 94 C124 86 128 100 112 112Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
    if (k >= 3) s += `<ellipse cx="120" cy="128" rx="15" ry="9" transform="rotate(-20 120 128)" fill="${G('l-aceite')}" ${borde('gold', 1)}/><path d="M84 154 h52 a6 6 0 0 1 0 12 h-52 a6 6 0 0 0 0 12 h52" fill="none" ${borde('gold', 5)}/>`;
    if (k >= 4) s += `<ellipse cx="78" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/><ellipse cx="150" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/>`;
    if (k >= 5) s += `<ellipse cx="104" cy="141" rx="13" ry="4.5" fill="${G('seca')}" ${borde('ink', 0.8)}/>`;
    ORG.slice(0, k).forEach(([t, [x, y]], i) => { s += guia(x, y, 250 - (t.length * 6.4 + 14) / 2, 48 + i * 30) + X.rot(250, 50 + i * 30, t); });
    if (v.t) s += X.rot(250, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'papel');
  };
  // Del gen al glóbulo: arriba la hemoglobina normal, abajo la de la anemia falciforme.
  const falci = v => {
    const k = v.k || 0, fl = (x1, x2, y) => flecha(x1, y, x2, y);
    let s = X.rot(50, 24, 'ADN') + X.rot(132, 24, 'ARN') + X.rot(214, 24, 'aminoácido') + X.rot(296, 24, 'glóbulo');
    if (k >= 1) s += X.rot(170, 48, 'hemoglobina normal', 'oscuro') + X.rot(50, 78, 'CTC');
    if (k >= 2) s += fl(74, 108, 76) + X.rot(132, 78, 'GAG') + fl(156, 174, 76) + X.rot(214, 78, 'glutámico') + fl(254, 274, 76) + globo(296, 76, 16);
    if (k >= 3) s += X.rot(170, 114, 'una T cambiada por una A', 'oscuro') + X.rot(50, 146, 'CAC');
    if (k >= 4) s += fl(74, 108, 144) + X.rot(132, 146, 'GUG') + fl(156, 174, 144) + X.rot(214, 146, 'valina');
    if (k >= 5) s += fl(254, 274, 144) + hoz(296, 142, 17);
    if (k >= 6) s += X.rot(170, 186, 'los glóbulos en hoz se atascan');
    return X.foto(s, 200, 'papel');
  };

  // ---------------------------------------------------------------------------------------- dibujos planos (clases)
  // La membrana de canto: dos capas de grasa y una puerta. o, w, i, g: cuánto ha bajado cada partícula.
  const membrana = (v, K) => {
    const baja = (x, f, pieza) => pieza(x, 50 + 104 * tope(f || 0));
    let h = '';
    for (let x = 26; x <= 316; x += 14) { if (x > 208 && x < 250) continue; h += K.l(x, 92, x, 99, 'lm') + K.l(x, 103, x, 110, 'lm') + K.c(x, 88, 5, 'fg') + K.c(x, 114, 5, 'fg'); }
    h += K.r(213, 80, 12, 42, 'fv', 5) + K.r(237, 80, 12, 42, 'fv', 5);
    h += K.t(22, 70, 'afuera', 's tm', 'start') + K.t(22, 140, 'adentro', 's tm', 'start');
    h += K.t(90, 24, 'oxígeno', 's') + K.t(159, 24, 'agua', 's') + K.t(231, 24, 'sodio', 's') + K.t(296, 24, 'grande', 's');
    h += baja(90, v.o, (x, y) => K.c(x - 4, y, 4.5, 'fA') + K.c(x + 4, y, 4.5, 'fA')) + baja(159, v.w, (x, y) => K.c(x, y, 5.5, 'fa')) + baja(231, v.i, (x, y) => K.c(x, y, 5.5, 'fF') + K.t(x, y + 4, '+', 's tc'));
    h += K.c(296, 46 + 20 * tope(v.g || 0), 13, 'fz');
    return h + (v.t ? K.t(170, 190, v.t, 's ta') : '');
  };
  // Barras de antes y después y la cuenta del cambio en porcentaje, paso a paso.
  const cambio = (a, b, u, verbo, fin) => (v, K) => {
    const m = Math.max(a, b), H = x => 96 * x / m, d = Math.abs(b - a), p = Math.round(d / a * 100);
    let h = K.l(24, 150, 176, 150, 'lm');
    h += K.f(v.k, K.r(40, 150 - H(a), 52, H(a), 'fa', 6) + K.t(66, 142 - H(a), `${a} ${u}`, 's') + K.t(66, 168, 'antes', 's tm'));
    h += K.f((v.k || 0) - 1, K.r(108, 150 - H(b), 52, H(b), b > a ? 'fg' : 'ff', 6) + K.t(134, 142 - H(b), `${b} ${u}`, 's') + K.t(134, 168, 'después', 's tm'));
    h += K.f(v.a, K.l(40, 150 - H(a), 160, 150 - H(a), 'lm d') + K.t(256, 40, `${verbo} ${d} ${u}`, ''));
    h += K.f(v.b, K.t(256, 64, `se compara con ${a}`, 's tm')) + K.f(v.c, VV.num(256, 112, `${p} %`));
    return h + K.f(v.d, VV.chip(256, 152, fin, 'fo'));
  };
  // El mismo cambio para responder: p es el porcentaje que propone el estudiante y el dibujo dice cuánto es.
  const pct = (a, b, u, verbo) => (v, K) => K.r(30, 26, 120, 44, 'fa', 10) + K.t(90, 44, 'antes', 's tm') + K.t(90, 62, `${a} ${u}`, '') + K.ar(156, 48, 184, 48, 'lm') +
    K.r(190, 26, 120, 44, b > a ? 'fg' : 'ff', 10) + K.t(250, 44, 'después', 's tm') + K.t(250, 62, `${b} ${u}`, '') +
    K.t(170, 100, `${verbo} el ${v.p} %`, 'b tg') + K.t(170, 124, `${v.p} % de ${a} ${u} son ${simV(v.p * a / 100)} ${u}`, 's tm');
  // Errores comunes como situación: a la izquierda lo que se cree y a la derecha lo que pasa. k: cuál; a, b: qué lado se ve.
  const creePasa = esc => (v, K) => {
    const [tit, izq, ti, der, td] = esc[Math.max(0, Math.min(esc.length - 1, Math.round(v.k || 1) - 1))];
    return K.t(50, 22, 'se cree', 's tf') + K.t(292, 22, 'lo que pasa', 's to') + VV.chip(170, 18, tit) + K.l(170, 44, 170, 162, 'ls') +
      K.f(v.a, izq(K) + K.t(88, 182, ti, 's')) + K.f(v.b, der(K) + K.t(252, 182, td, 's'));
  };
  const puntos = (K, l, cls = 'fk', r = 2.6) => l.map(([x, y]) => K.c(x, y, r, cls)).join('');

  // ================================================================================================ modelos SIM propios
  // Difusión: 16 partículas a un lado de una membrana que las deja pasar. La diferencia se reduce a la mitad cada minuto.
  const DIF = [16, 12, 10, 9, 8, 8];
  SIM.modelos['celula-difusion'] = {
    alto: 160, v: { t: 0 },
    mandos: { t: { min: 0, max: 5, paso: 1, et: 'Minutos que pasan' } },
    calc(v) { const izq = Math.round(li(DIF, v.t)); return { izq, der: 16 - izq }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.l(170, 24, 170, 130, 'lm d') + K.t(170, 15, 'membrana', 's tm');
      h += VV.particulas(26, 30, 138, 94, c.izq, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 2 }) + VV.particulas(176, 30, 138, 94, c.der, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 6 });
      if (c.izq > c.der) h += VV.flecha(146, 77, 194, 77, 'la gr');
      return h + K.t(95, 150, `${c.izq} partículas`, 's') + K.t(245, 150, `${c.der} partículas`, 's');
    },
    lee: (v, c) => `Izquierda $${c.izq}$ · derecha $${c.der}$`,
    dice: (v, c) => (c.der === 0 ? 'Todas están a un lado: allá hay mucha concentración. Deja pasar el tiempo.' : c.izq > c.der ? 'Pasan más hacia el lado donde hay menos. Nadie las empuja ni se gasta energía.'
      : 'Quedaron iguales: siguen cruzando, pero tantas van como vuelven.'),
  };

  // Transporte activo: sin energía el potasio queda repartido igual; cada punto de energía mete 2 más a la célula.
  SIM.modelos['celula-bomba'] = {
    alto: 160, v: { e: 0 },
    mandos: { e: { min: 0, max: 4, paso: 1, et: 'Energía que gasta la bomba' } },
    calc(v) { const e = Math.round(v.e); return { e, fuera: 10 - 2 * e, dentro: 10 + 2 * e }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.r(170, 24, 150, 106, 'fa', 10) + K.t(95, 15, 'afuera', 's tm') + K.t(245, 15, 'dentro de la célula', 's tm');
      h += VV.particulas(26, 30, 126, 94, c.fuera, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 3 }) + VV.particulas(190, 30, 124, 94, c.dentro, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 8 });
      h += `<g class="${c.e ? 'xv-gira' : ''}">${K.c(170, 77, 15, 'fg') + K.l(170, 65, 170, 89, 'gr') + K.l(158, 77, 182, 77, 'gr')}</g>`;
      if (c.e) h += VV.flecha(140, 48, 200, 48, 'lg gr', { fluye: true });
      return h + K.t(95, 150, `${c.fuera} de potasio`, 's') + K.t(245, 150, `${c.dentro} de potasio`, 's');
    },
    lee: (v, c) => `Afuera $${c.fuera}$ · adentro $${c.dentro}$`,
    dice: (v, c) => (c.e ? 'La bomba gasta energía y mete potasio hacia donde ya hay más: transporte activo.' : 'Bomba apagada: la difusión deja igual de potasio a los dos lados.'),
  };

  // El termostato del cuerpo: el ambiente lo saca de 37 °C y la respuesta lo devuelve si va en contra.
  const AMB = ['helado', 'frío', 'templado', 'calor', 'mucho calor'], RESP = ['suda mucho', 'suda', 'sin respuesta', 'tirita', 'tirita mucho'];
  SIM.modelos['celula-calor'] = {
    alto: 170, v: { amb: 0, resp: 0 },
    mandos: { amb: { min: -2, max: 2, paso: 1, et: 'Ambiente: −2 helado · 2 mucho calor' }, resp: { min: -2, max: 2, paso: 1, et: 'Respuesta: −2 sudar mucho · 2 tiritar mucho' } },
    calc: v => ({ T: Math.round((37 + 0.5 * (v.amb + v.resp)) * 10) / 10 }),
    dib(v, K, c) {
      const Xt = t => 60 + (xpClamp(t, 35, 39) - 35) * 55, a = xpClamp(Math.round(v.amb), -2, 2) + 2, r = xpClamp(Math.round(v.resp), -2, 2) + 2, tono = c.T > 37.2 ? 'ff' : c.T < 36.8 ? 'fa' : 'fo';
      let cu = K.c(60, 50, 16, tono) + `<path class="xf ${tono}" d="M32 104 C32 62 88 62 88 104 Z"/>`;
      if (r > 2) cu = `<g class="xv-vibra">${cu}</g>`;
      if (r < 2) cu += puntos(K, [[36, 44], [84, 40], [92, 62]].slice(0, r === 0 ? 3 : 2), 'fA', 3.5);
      let h = cu + K.t(170, 14, 'ambiente', 's tm') + VV.chip(170, 34, AMB[a], a > 2 ? 'ff' : a < 2 ? 'fa' : 'fc') + K.t(170, 68, 'respuesta', 's tm') + VV.chip(170, 88, RESP[r], r === 2 ? 'fc' : 'fg');
      h += VV.num(280, 70, simV(c.T), '°C', c.T === 37 ? 'to' : 'tf') + K.r(Xt(36.5), 124, Xt(37.5) - Xt(36.5), 12, 'fo', 6) + K.l(60, 130, 280, 130, 'lm');
      for (let t = 35; t <= 39; t++) h += K.l(Xt(t), 126, Xt(t), 134, 'lm') + K.t(Xt(t), 154, t, 's tm');
      return h + VV.punto(Xt(c.T), 130, c.T === 37 ? 'fG' : 'fF');
    },
    lee: (v, c) => `Temperatura del cuerpo: $${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (c.T > 37 ? 'Está por encima de 37 °C: hace falta una respuesta que enfríe.' : c.T < 37 ? 'Está por debajo de 37 °C: hace falta una respuesta que caliente.'
      : v.amb === 0 ? 'Ambiente templado y sin respuesta: el cuerpo está en su meta, 37 °C.' : 'La respuesta va en contra del cambio y lo anula: el cuerpo vuelve a 37 °C.'),
  };

  // Glucosa después de comer: sube y, con insulina, vuelve a 90 mg/dL; sin insulina se queda alta. En ayuno la sostiene el glucagón.
  const GL_CON = [0, 1, 0.4, 0.1, 0], GL_SIN = [0, 1, 0.9, 0.85, 0.8], GL_AYU = [90, 85, 80, 86, 90], GL_GLU = [0.1, 0.5, 1, 0.6, 0.2];
  SIM.modelos['celula-glucosa'] = {
    alto: 180, v: { c: 2, h: 0, p: 1 },
    mandos: { h: { min: 0, max: 4, paso: 1, et: 'Horas después de comer' }, c: { min: 0, max: 3, paso: 1, et: 'Porciones de arroz que comió' }, p: { min: 0, max: 1, paso: 1, et: 'Insulina del páncreas: 0 no produce · 1 sí' } },
    calc(v) {
      const Gl = h => Math.round(v.c < 0.5 ? li(GL_AYU, h) : 90 + 30 * v.c * li(v.p > 0.5 ? GL_CON : GL_SIN, h)), g = Gl(v.h);
      return { G: g, curva: [0, 1, 2, 3, 4].map(Gl), ins: v.p > 0.5 ? Math.max(0.05, tope((g - 90) / 90)) : 0, glu: v.c < 0.5 ? li(GL_GLU, v.h) : 0.05 };
    },
    dib(v, K, c) {
      const E = VV.ejes(44, 136, 140, 104, { xmax: 4, ymin: 50, ymax: 200, xp: 1, yp: 50, xl: 'horas', yl: 'glucosa (mg/dL)' });
      const pts = c.curva.map((g, h) => [E.px(h), E.py(g)]), alta = c.G > 96, baja = c.G < 87;
      let h = E.h + K.l(44, E.py(90), 184, E.py(90), 'lo d') + K.pl(pts, 'lm d') + VV.curva(pts.slice(0, Math.round(v.h) + 1)) + VV.punto(E.px(v.h), E.py(c.G), alta ? 'fF' : baja ? 'fA' : 'fG');
      h += VV.num(268, 44, c.G, 'mg/dL', alta ? 'tf' : 'to') + VV.barra(214, 82, 112, 11, c.ins, 'fA', 'insulina', c.ins > 0.3 ? 'alta' : 'baja') + VV.barra(214, 122, 112, 11, c.glu, 'fG', 'glucagón', c.glu > 0.3 ? 'alto' : 'bajo');
      return h + VV.chip(270, 158, alta ? 'glucosa alta' : baja ? 'un poco baja' : 'en su valor', alta ? 'ff' : baja ? 'fa' : 'fo');
    },
    lee: (v, c) => `Glucosa: $${c.G}$ mg/dL`,
    dice(v, c) {
      if (v.h === 0) return 'Antes de comer está en su valor, 90. Avanza las horas y mira qué pasa.';
      if (v.c === 0) return v.h <= 2 ? 'Sin comer baja un poco: el páncreas suelta glucagón.' : 'El glucagón hizo que el hígado soltara glucosa guardada: vuelve a su valor.';
      if (v.p === 0) return v.h === 1 ? 'Subió después de comer, pero no hay insulina que avise a las células.' : 'Sin insulina las células casi no la toman: la glucosa sigue alta.';
      return v.h === 1 ? 'Acaba de comer: la glucosa sube y el páncreas suelta insulina.' : c.G > 91 ? 'Con la insulina las células toman glucosa: ya va bajando.' : 'Volvió a su valor y la insulina bajó: el aviso se apaga solo.';
    },
  };

  // El dióxido de carbono que producen las células sale por los pulmones: cada 12 respiraciones por minuto sacan 1 porción.
  SIM.modelos['celula-co2'] = {
    alto: 170, v: { es: 1, r: 12 },
    mandos: { r: { min: 12, max: 48, paso: 12, et: 'Respiraciones por minuto' }, es: { min: 1, max: 4, paso: 1, et: 'Esfuerzo: 1 reposo · 2 caminar · 3 trotar · 4 correr' } },
    calc(v) { const prod = xpClamp(Math.round(v.es), 1, 4), sale = xpClamp(Math.round(v.r / 12), 1, 4); return { prod, sale, neto: prod - sale }; },
    dib(v, K, c) {
      let h = K.c(56, 66, 30, 'fv') + K.t(56, 70, 'células', 's') + K.r(92, 54, 124, 24, 'ff', 12) + K.t(154, 96, 'sangre', 's tf');
      h += VV.particulas(98, 58, 112, 16, c.prod * 3, { r: 3, a: 5, t: 2.6 - c.prod * 0.4, tono: 'fk', semilla: 4 }) + VV.flecha(220, 66, 230, 66, 'lf');
      h += el(250, 70, 17, 28, 'fa') + el(288, 70, 17, 28, 'fa') + K.l(269, 28, 269, 50, 'gr') + K.pl([[258, 56], [269, 50], [280, 56]], 'gr');
      h += VV.flecha(269, 26, 269, 8, 'lf gr', { fluye: true }) + K.t(300, 20, 'CO₂', 's tf') + K.t(56, 116, `producen ${c.prod}`, 's') + K.t(269, 116, `pulmones: sacan ${c.sale}`, 's');
      return h + VV.barra(50, 148, 240, 11, tope(0.5 + c.neto * 0.16), c.neto > 0 ? 'fF' : c.neto < 0 ? 'fA' : 'fG', 'CO₂ en la sangre', c.neto > 0 ? 'se acumula' : c.neto < 0 ? 'baja de más' : 'en su valor');
    },
    lee: (v, c) => `CO₂ por minuto: producen $${c.prod}$ · salen $${c.sale}$`,
    dice: (v, c) => (c.neto > 0 ? 'Sale menos CO₂ del que producen las células: se acumula en la sangre.' : c.neto < 0 ? 'Sale más CO₂ del que se produce: respira más rápido de lo que hace falta.'
      : 'Sale tanto CO₂ como producen las células: la sangre queda en su valor.'),
  };

  // El código genético estándar: primera, segunda y tercera base en el orden U, C, A, G.
  const B4 = 'UCAG', TABLA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const AA = { F: ['fen', 'fenilalanina'], L: ['leu', 'leucina'], S: ['ser', 'serina'], Y: ['tir', 'tirosina'], '*': ['pare', 'señal de pare'], C: ['cis', 'cisteína'], W: ['trp', 'triptófano'],
    P: ['pro', 'prolina'], H: ['his', 'histidina'], Q: ['gln', 'glutamina'], R: ['arg', 'arginina'], I: ['ile', 'isoleucina'], M: ['met', 'metionina'], T: ['tre', 'treonina'], N: ['asn', 'asparagina'],
    K: ['lis', 'lisina'], V: ['val', 'valina'], A: ['ala', 'alanina'], D: ['asp', 'ácido aspártico'], E: ['glu', 'ácido glutámico'], G: ['gli', 'glicina'] };
  const amino = cod => TABLA[B4.indexOf(cod[0]) * 16 + B4.indexOf(cod[1]) * 4 + B4.indexOf(cod[2])];
  const PAR_ARN = { A: 'U', T: 'A', C: 'G', G: 'C' }, PAR_ADN = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const MOLDES = ['', 'GAT', 'CAG', 'ACC', 'CTA', 'CAC', 'TTC'];
  const letra = (v, k) => (v.adn > 0.5 ? 'TCAG' : B4)[xpClamp(Math.round(v[k]), 0, 3)];
  // Tres letras que se arman con los mandos. Con molde (d > 0): la pareja de un trío de ADN, en ADN (adn = 1) o en ARN.
  // Sin molde: un codón libre de ARN y el aminoácido que indica.
  SIM.modelos['celula-gen'] = {
    alto: 170, v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 },
    mandos: { r1: { min: 0, max: 3, paso: 1, et: 'Primera letra', rot: v => letra(v, 'r1') }, r2: { min: 0, max: 3, paso: 1, et: 'Segunda letra', rot: v => letra(v, 'r2') }, r3: { min: 0, max: 3, paso: 1, et: 'Tercera letra', rot: v => letra(v, 'r3') } },
    calc(v) {
      const cod = ['r1', 'r2', 'r3'].map(k => letra(v, k)).join(''), adn = v.adn > 0.5, molde = MOLDES[xpClamp(Math.round(v.d), 0, MOLDES.length - 1)], par = adn ? PAR_ADN : PAR_ARN;
      const ok = [...molde].map((b, i) => par[b] === cod[i]), bien = ok.filter(Boolean).length;
      return { cod, adn, molde, ok, bien, listo: !molde || bien === 3, aa: adn ? '' : amino(cod) };
    },
    dib(v, K, c) {
      const Xc = i => 46 + i * 56, y2 = c.molde ? 94 : 52;
      let h = '';
      if (c.molde) h += K.t(24, 46, 'ADN', 's ta') + [...c.molde].map((b, i) => K.r(Xc(i), 22, 44, 36, 'fa', 8) + K.t(Xc(i) + 22, 47, b, 'b') + K.l(Xc(i) + 22, 62, Xc(i) + 22, 90, c.ok[i] ? 'lo gr' : 'lm d')).join('');
      h += K.t(24, y2 + 24, c.adn ? 'ADN' : 'ARN', 's tg') + [...c.cod].map((b, i) => K.r(Xc(i), y2, 44, 36, c.molde && c.ok[i] ? 'fo' : 'fg', 8) + K.t(Xc(i) + 22, y2 + 25, b, 'b')).join('');
      h += K.t(124, 156, c.molde ? (c.adn ? 'A con T · G con C' : 'A→U · T→A · C→G · G→C') : 'un codón: tres letras de ARN', 's tm');
      if (!c.adn && c.listo) h += VV.flecha(206, y2 + 18, 240, 66, 'lm') + K.c(272, 62, 26, c.aa === '*' ? 'ff' : 'fv') + K.t(272, 67, AA[c.aa][0], '') + K.t(272, 110, AA[c.aa][1], 's');
      else h += K.t(272, 70, `${c.bien} de 3`, 'b') + K.t(272, 92, c.adn ? 'parejas armadas' : 'letras bien copiadas', 's tm');
      return h;
    },
    lee: (v, c) => (c.molde ? `$\\text{${c.molde}} \\to \\text{${c.cod}}$` : `$\\text{${c.cod}}$`) + (!c.adn && c.listo ? ` · ${AA[c.aa][1]}` : ''),
    dice: (v, c) => (c.molde && !c.listo ? `Van ${c.bien} de 3. Frente a cada base va su pareja${c.adn ? '' : '; en el ARN no hay T'}.` : c.adn ? 'Las tres parejas encajan: A con T y G con C.'
      : c.aa === '*' ? `${c.cod} es una señal de pare: ahí termina la proteína.` : `${c.molde ? 'Copia completa: ' : ''}${c.cod} indica ${AA[c.aa][1]}.`),
  };

  // Un mensaje de cuatro codones (AUG GAG CCU AAG) y una letra de más para llenar al quitar. Se cambia una letra (A↔U, G↔C)
  // o se quita, y se vuelve a leer de tres en tres con el código real.
  const SEQ = 'AUGGAGCCUAAGU', CAMBIO = { A: 'U', U: 'A', G: 'C', C: 'G' };
  const leeMarco = (pos, quita) => {
    let s = SEQ;
    if (pos >= 1) s = quita ? s.slice(0, pos - 1) + s.slice(pos) : s.slice(0, pos - 1) + CAMBIO[s[pos - 1]] + s.slice(pos);
    return [0, 1, 2, 3].map(k => s.slice(3 * k, 3 * k + 3));
  };
  SIM.modelos['celula-marco'] = {
    alto: 166, v: { pos: 0, tipo: 0 },
    mandos: { pos: { min: 0, max: 12, paso: 1, et: 'Letra que se toca (0: ninguna)' }, tipo: { min: 0, max: 1, paso: 1, et: 'Qué se le hace: 0 cambiarla · 1 quitarla' } },
    calc(v) {
      const pos = xpClamp(Math.round(v.pos), 0, 12), quita = v.tipo > 0.5, cods = leeMarco(pos, quita), aas = cods.map(amino), antes = leeMarco(0, false).map(amino), corte = aas.indexOf('*');
      const dif = aas.map((a, i) => a !== antes[i]);
      return { pos, quita, cods, aas, dif, n: dif.filter(Boolean).length, corte };
    },
    dib(v, K, c) {
      const Xl = i => 16 + i * 24 + Math.floor(i / 3) * 10;
      let h = K.t(16, 15, 'mensaje original', 's tm', 'start') + [...SEQ.slice(0, 12)].map((b, i) => (i === c.pos - 1 ? K.r(Xl(i) + 2, 21, 18, 20, 'ff', 5) : '') + K.t(Xl(i) + 11, 36, b, i === c.pos - 1 ? '' : 'tm')).join('');
      h += K.t(16, 60, c.pos ? (c.quita ? `sin la letra ${c.pos}, se lee así` : `con la letra ${c.pos} cambiada`) : 'así se lee, de tres en tres', 's tm', 'start');
      h += c.cods.map((cod, k) => [...cod].map((b, j) => K.r(Xl(3 * k + j), 66, 22, 26, c.dif[k] ? 'ff' : 'fc', 6) + K.t(Xl(3 * k + j) + 11, 85, b, 'b')).join('') +
        K.l(Xl(3 * k), 98, Xl(3 * k) + 70, 98, c.dif[k] ? 'lf gr' : 'lm') + K.c(Xl(3 * k) + 35, 122, 17, c.dif[k] ? 'ff' : 'fa') + K.t(Xl(3 * k) + 35, 126, AA[c.aas[k]][0], 's')).join('');
      return h + K.t(170, 158, `cambian ${c.n} de 4 aminoácidos`, 's ta');
    },
    lee: (v, c) => (c.pos ? `Cambian $${c.n}$ de $4$ aminoácidos` : 'Mensaje sin tocar'),
    dice: (v, c) => (!c.pos ? 'Elige una letra del mensaje y mira qué pasa con los aminoácidos.' : c.quita ? `Sin esa letra la lectura se corre desde ahí: ${c.n === 1 ? 'cambia 1 aminoácido' : `cambian ${c.n} aminoácidos`}.`
      : c.corte >= 0 ? 'Apareció una señal de pare: la proteína queda más corta.' : c.n === 0 ? 'El codón nuevo indica el mismo aminoácido: la proteína no cambia.' : 'Cambió un solo aminoácido; los demás codones siguen iguales.'),
  };

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  const IDS = ['icf-cn-celula-1', 'icf-cn-celula-2', 'icf-cn-celula-3'], simulas = id => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
  const ANTES = IDS.map(simulas);

  // =========================================================================================== 1 · célula y transporte
  const errores1 = creePasa([
    ['berenjena con sal', K => K.c(88, 104, 40, 'ff') + puntos(K, [[80, 96], [98, 110], [84, 118], [100, 92]]) + K.ar(26, 104, 46, 104, 'lf') + K.ar(150, 104, 130, 104, 'lf'), 'la sal entra y la infla',
      K => K.c(252, 104, 26, 'fo') + puntos(K, [[246, 100], [258, 110]]) + puntos(K, [[204, 76], [300, 82], [210, 134], [296, 130], [224, 150]]) + K.ar(224, 104, 198, 104, 'la') + K.ar(280, 104, 306, 104, 'la'), 'sale agua: se ablanda'],
    ['igual concentración', K => K.c(88, 104, 32, 'ff') + puntos(K, [[80, 98], [96, 110]]) + puntos(K, [[30, 80], [146, 128]]), 'el agua se queda quieta',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110]]) + puntos(K, [[194, 80], [310, 128]]) + K.ar(194, 96, 218, 96, 'la') + K.ar(218, 112, 194, 112, 'la') + K.ar(310, 96, 286, 96, 'la') + K.ar(286, 112, 310, 112, 'la'), 'entra tanta como sale'],
    ['el gasto', K => K.c(88, 104, 32, 'ff') + K.pl([[84, 86], [94, 100], [82, 104], [92, 122]], 'lg gr') + K.ar(26, 104, 52, 104, 'lf') + K.ar(150, 104, 124, 104, 'lf'), 'gasta energía para chuparla',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110], [250, 116]]) + K.ar(194, 104, 218, 104, 'la') + K.ar(310, 104, 286, 104, 'la'), 'el agua pasa sin gasto'],
  ]);

  xpDetalla('icf-cn-celula-1', {
    antes: [
      ['Desde cero: todo lo vivo está hecho de células',
        xpMira('dibujo', 'Mira de cerca cualquier ser vivo y siempre encuentras lo mismo: está hecho de **células**.', { dib: vivos, v: { k: 0, t: '' }, alto: 200 }, [
          ['Empecemos contigo: tu piel, tus músculos y tus huesos están vivos.', { k: 1 }],
          ['Con un microscopio, que agranda cientos de veces, la piel se ve hecha de bolsitas: son células.', { k: 2 }],
          ['Una mata también: cada hoja está armada con millones de células.', { k: 3 }],
          ['En una gota de agua de charco hay bacterias: seres vivos de una sola célula.', { k: 4 }],
          ['Una piedra o el agua misma no tienen células: no están vivas.', { t: 'sin células no hay vida' }],
          ['Por eso se dice que la célula es la unidad de la vida.', { t: 'célula: unidad de la vida' }],
        ], 'Todo ser vivo está hecho de células: de una sola o de muchísimas.'),
        xpHaz('fichas', 'Lleva cada cosa a su casilla, según cuántas células tiene.', { slots: fila('una sola célula', 'muchas células', 'ninguna'), fichas: ['bacteria', 'helecho', 'piedra', 'nube'], meta: ['bacteria', 'helecho', 'piedra'], alto: 96, pista: 'Pregunta primero si está viva y luego si se ve a simple vista.' }, 'La bacteria es una sola célula, el helecho tiene muchísimas y la piedra, ninguna.')],
    ],
    luego: {
      'Desde cero: qué es una célula': [
        ['Tres clases de célula',
          xpMira('dibujo', 'No todas las células son iguales. Hay **tres modelos** que debes reconocer con solo mirarlos.', { dib: tres, v: { k: 0, a: 0, b: 0, c: 0, e: 0, m: 0 }, alto: 200 }, [
            ['La más sencilla es la bacteria: una cápsula diminuta con una pared por fuera.', { k: 1 }],
            ['Sus instrucciones, el ADN, flotan sueltas: no tiene núcleo. Por eso se llama procariota.', { a: 1 }],
            ['La célula animal es mucho más grande y guarda su ADN en una bolsa: el núcleo.', { k: 2, b: 1 }],
            ['La célula vegetal también tiene núcleo, y además una pared firme por fuera.', { k: 3, c: 1 }],
            ['Las que tienen núcleo, como las de animales, plantas y hongos, se llaman eucariotas.', { e: 1 }],
            ['Las tres comparten lo básico: membrana, un relleno llamado citoplasma y ADN.', { m: 1 }],
          ], 'Procariota: sin núcleo (bacterias). Eucariota: con núcleo (animales, plantas y hongos).'),
          xpHaz('hoja', 'Pon al margen a qué célula corresponde cada descripción.', { modo: 'margen', rotulos: ['célula vegetal', 'bacteria', 'célula animal'], meta: [1, 2, 0], paras: [['ADN suelto, sin núcleo'], ['Con núcleo y sin pared'], ['Con núcleo y con pared']], pista: 'Mira dos cosas en cada una: si tiene núcleo y si tiene pared.' }, 'Sin núcleo: bacteria. Con núcleo: animal si no hay pared, vegetal si la hay.')],
        ['La membrana: una capa con puertas',
          xpMira('dibujo', 'Toda célula está envuelta por la **membrana**: una capa finísima y aceitosa que separa el adentro del afuera.', { dib: membrana, v: { o: 0, w: 0, i: 0, g: 0, t: '' }, alto: 200 }, [
            ['Así se vería de canto. Es tan delgada que diez mil apiladas igualan el grosor de un papel.', { t: 'la membrana, vista de canto' }],
            ['Está hecha de dos capas de grasa: por eso no cualquier cosa la atraviesa.', { t: 'dos capas de grasa' }],
            ['Moléculas muy pequeñas, como el oxígeno, se cuelan solas entre la grasa.', { o: 1, t: 'el oxígeno pasa solo' }],
            ['El agua también cruza, sobre todo por unos poros diminutos.', { w: 1, t: 'el agua cruza' }],
            ['Lo que tiene carga eléctrica, como el sodio de la sal, solo pasa por puertas especiales.', { i: 1, t: 'el sodio usa una puerta' }],
            ['Y lo muy grande no pasa. Por eso se dice que la membrana es selectiva: escoge.', { g: 1, t: 'selectiva: escoge qué pasa' }],
          ], 'La membrana es selectiva: lo pequeño cruza solo, lo cargado usa puertas y lo grande no pasa.'),
          xpHaz('hoja', 'Pon al margen qué le pasa a cada cosa cuando llega a la membrana.', { modo: 'margen', rotulos: ['no pasa', 'cruza sola', 'usa una puerta'], meta: [1, 2, 0], paras: [['Una molécula de oxígeno'], ['Sodio de la sal, que tiene carga'], ['Un grano entero de almidón']], pista: 'Fíjate en el tamaño de cada una y en si tiene carga.' }, 'El oxígeno cruza solo, el sodio necesita una puerta y lo muy grande no pasa.')],
      ],
      'Desde cero: qué es estar concentrado': [
        ['Difusión: de donde hay más a donde hay menos',
          simMira('celula-difusion', 'Antes de hablar del agua, una idea más general: las partículas se **riegan solas** de donde hay muchas a donde hay pocas.', { t: 0 }, [
            ['Las partículas de un perfume, de la tinta o de un gas nunca están quietas.', {}],
            ['Al comienzo todas están a la izquierda: allá la concentración es alta.', {}],
            ['Al moverse al azar, pasan más hacia el lado vacío que de regreso.', { t: 1 }],
            ['Nadie las empuja y la célula no gasta nada: eso es la difusión.', { t: 2 }],
            ['Cada vez la diferencia es menor y el paso se hace más lento.', { t: 3 }],
            ['Cuando los dos lados quedan iguales hay equilibrio, aunque sigan moviéndose.', { t: 4 }],
          ], 'Difusión: paso espontáneo de más concentrado a menos concentrado, sin gastar energía.'),
          simHaz('celula-difusion', 'Cae una gota de tinta a un lado. Avanza el **tiempo** hasta que los dos lados queden iguales.',
            { v: { t: 0 }, hasta: c => c.izq === c.der, sol: { t: 4 },
              predice: { q: 'Cuando los dos lados queden iguales, las partículas…', ops: ['se quedan quietas', 'siguen cruzando por igual', 'se devuelven todas'], bien: 1,
                porque: 'Nunca dejan de moverse; solo que ya cruzan tantas hacia un lado como hacia el otro.' } },
            'En el equilibrio no hay paso neto: cruzan tantas partículas de ida como de vuelta.')],
      ],
      'El agua busca lo salado': [
        ['Agua destilada y glóbulo rojo',
          xpMira('dibujo', 'Dos nombres que salen mucho en las preguntas de ósmosis: **agua destilada** y **glóbulo rojo**.', { dib: sangre, v: { k: 0, a: 0, q: 0 }, alto: 200 }, [
            ['El agua de la llave trae sales disueltas, aunque no se vean.', { k: 1 }],
            ['El agua destilada se obtiene hirviendo agua y enfriando su vapor: queda agua sola.', { k: 2 }],
            ['Sin nada disuelto, es el líquido menos concentrado que existe.', { a: 1 }],
            ['En una gota de sangre hay millones de glóbulos rojos: células en forma de disco.', { k: 3 }],
            ['Su trabajo es llevar oxígeno. No tienen núcleo ni pared: solo su membrana.', { k: 4 }],
            ['Por dentro llevan sales. Piensa qué pasará si quedan rodeados de agua destilada.', { q: 1 }],
          ], 'Agua destilada: agua sin nada disuelto. Glóbulo rojo: célula de la sangre, sin pared.'),
          simHaz('osmosis', 'Esta célula es un glóbulo rojo con 5 de sal adentro. Baja la **sal de afuera** hasta **0**: agua destilada.',
            { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 0, sol: { fuera: 0 },
              predice: { q: 'En agua destilada, sin nada disuelto, el glóbulo rojo…', ops: ['se arruga', 'se hincha', 'queda igual'], bien: 1,
                porque: 'Adentro hay más sal que afuera: el agua entra y el glóbulo se hincha.' } },
            'En agua destilada hay más soluto dentro de la célula: el agua entra y la hincha.')],
      ],
      'A favor o en contra': [
        ['Transporte pasivo y activo: la bomba',
          simMira('celula-bomba', 'Ponle nombre a lo que viste: sin gasto es **transporte pasivo**; con gasto de energía, **transporte activo**.', { e: 0 }, [
            ['Difusión y ósmosis son transporte pasivo: van de más a menos y no cuestan.', {}],
            ['Sin gastar energía, el potasio queda repartido igual adentro y afuera.', {}],
            ['Pero la célula necesita mucho potasio adentro. Enciende una bomba de su membrana.', { e: 1 }],
            ['La bomba lo mete a la fuerza, hacia donde ya hay más: transporte activo.', { e: 2 }],
            ['Entre más diferencia quiere mantener, más energía tiene que gastar.', { e: 4 }],
            ['Si se queda sin energía, la bomba para y la difusión vuelve a igualar todo.', { e: 0 }],
          ], 'Pasivo: de más a menos, sin gasto. Activo: de menos a más, con una bomba que gasta energía.'),
          simHaz('celula-bomba', 'Esta célula necesita **16** de potasio adentro. Sube la **energía** de la bomba hasta lograrlo.',
            { v: { e: 0 }, hasta: c => c.dentro === 16, sol: { e: 3 },
              predice: { q: 'Para pasar potasio del lado con menos al lado con más, la célula…', ops: ['no gasta nada', 'gasta energía', 'espera a que pase solo'], bien: 1,
                porque: 'Ir de menos a más es ir cuesta arriba: solo ocurre si una bomba gasta energía.' } },
            'Acumular una sustancia donde ya hay más exige transporte activo, que gasta energía.')],
      ],
      'Más difícil: el agua no se detiene': [
        ['Paso a paso: cuánto cambió la masa',
          xpMira('dibujo', 'En los experimentos de ósmosis se **pesa** antes y después. El cambio se dice en **porcentaje** de la masa inicial.', { dib: cambio(20, 23, 'g', 'ganó', 'ganó: entró agua'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['Una rodaja de pepino pesa 20 gramos antes de entrar al vaso.', { k: 1 }],
            ['Después de media hora en agua destilada pesa 23 gramos.', { k: 2 }],
            ['Primero la resta: ganó 3 gramos.', { a: 1 }, '$23 - 20 = 3$'],
            ['Luego se compara con lo que pesaba al comienzo: 3 de 20.', { b: 1 }],
            ['Se divide y se pasa a porcentaje: 0.15 es el 15 %.', { c: 1 }, '$3 \\div 20 = 0.15$'],
            ['Ganó masa, así que entró agua. Si hubiera perdido, habría salido.', { d: 1 }],
          ], 'Cambio en porcentaje: lo que ganó o perdió, dividido entre la masa inicial.'),
          xpHaz('dibujo', 'Un cubo de yuca pasa de **50 g** a **44 g** en agua salada. Pon el **porcentaje** de masa que perdió.', { dib: pct(50, 44, 'g', 'perdió'), v: { p: 0 }, metas: { p: 12 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 30, paso: 2, et: 'porcentaje que perdió (%)' }], pista: 'Resta primero y compara lo que perdió con la masa del comienzo.' }, '$6 \\div 50 = 0.12$: perdió el 12 %, así que salió agua de sus células.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas equivocadas muy comunes sobre la ósmosis, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores1, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Berenjena con sal. Se cree que la sal entra a las células y las infla.', { a: 1 }],
            ['Lo que pasa: la sal casi no cruza. Sale agua y la tajada se ablanda.', { b: 1 }],
            ['Igual concentración a los dos lados. Se cree que el agua se queda quieta.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: sigue cruzando, pero entra tanta como sale.', { b: 1 }],
            ['Se cree que la célula gasta energía para chupar el agua.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: la ósmosis es pasiva. Solo ir de menos a más gasta energía.', { b: 1 }],
          ], 'La sal casi no cruza, el agua nunca se detiene y la ósmosis no gasta energía.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['En agua muy salada la célula pierde agua'], ['La sal entra rápido y hincha la célula'], ['Con igual concentración el agua deja de cruzar'], ['La ósmosis ocurre sin gasto de energía']], pista: 'Revisa qué cruza la membrana, si alguna vez se detiene y si cuesta energía.' }, 'En agua salada la célula pierde agua, y la ósmosis no gasta energía.')],
      ],
    },
    practica: {
      'La membrana: una capa con puertas': ['celula-membrana-puertas'],
      'Difusión: de donde hay más a donde hay menos': ['celula-difusion-camaras'],
      'El agua busca lo salado': ['celula-tubo-osmosis'],
      'Agua destilada y glóbulo rojo': ['celula-suero-globulo'],
      'Transporte pasivo y activo: la bomba': ['celula-bomba-yodo'],
      'Paso a paso: cuánto cambió la masa': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ========================================================================================== 2 · sistemas y homeostasis
  // De la arepa a la célula: el almidón se corta en glucosas, que viajan por la sangre.
  const glucosa = (v, K) => {
    let h = K.f(v.a, K.r(20, 24, 70, 34, 'fg', 12) + K.t(55, 46, 'arepa', 's'));
    h += K.f(v.b, K.l(130, 41, 194, 41, 'gr') + [0, 1, 2, 3, 4].map(i => K.c(130 + i * 16, 41, 7, 'fg')).join('') + K.t(162, 72, 'almidón: cadena', 's tm'));
    h += K.f(v.c, [0, 1, 2, 3, 4].map(i => K.c(246 + (i % 3) * 22, 30 + Math.floor(i / 3) * 20, 7, 'fG')).join('') + K.t(268, 76, 'glucosas sueltas', 's tm'));
    h += K.r(20, 104, 300, 36, 'ff', 18) + K.t(30, 96, 'sangre', 's tf', 'start') + K.f(v.d, VV.particulas(30, 108, 280, 28, 9, { r: 4.5, tono: 'fG', a: 8, t: 2.2, semilla: 5 }));
    h += K.f(v.e, VV.num(150, 172, '90', 'mg/dL') + K.t(150, 192, 'valor normal en ayunas', 's tm'));
    h += K.f(v.f, K.ar(262, 142, 280, 158, 'lg gr') + K.c(292, 178, 22, 'fa') + K.t(292, 182, 'célula', 's'));
    return h + (v.t ? K.t(170, 210, v.t, 's ta') : '');
  };
  // Un termostato: nevera (c = 0) o cuerpo (c = 1). T: temperatura; on: 1 enfría, −1 calienta, 0 nada.
  const termo = (v, K) => {
    const cu = v.c > 0.5, lo = cu ? 35 : 0, hi = cu ? 39 : 8, meta = cu ? 37 : 4, T = Math.round(v.T * 10) / 10, on = Math.round(v.on || 0);
    const Y = t => 170 - (xpClamp(t, lo, hi) - lo) / (hi - lo) * 130;
    let h = '';
    if (cu) {
      const tono = T > meta + 0.2 ? 'ff' : T < meta - 0.2 ? 'fa' : 'fo';
      let c = K.c(80, 66, 20, tono) + `<path class="xf ${tono}" d="M40 166 C40 100 120 100 120 166 Z"/>`;
      if (on < 0) c = `<g class="xv-vibra">${c}</g>`;
      if (on > 0) c += puntos(K, [[52, 56], [108, 52], [112, 78]], 'fA', 4);
      h += c + K.t(80, 190, 'tu cuerpo', 's tm');
    } else {
      h += K.r(34, 26, 92, 148, 'fc', 10) + K.l(34, 80, 126, 80, 'lm') + K.l(114, 42, 114, 66, 'gr') + K.l(114, 94, 114, 130, 'gr') +
        `<g class="${on > 0 ? 'xv-gira' : ''}">${K.c(70, 150, 12, on > 0 ? 'fg' : 'fc') + K.l(70, 140, 70, 160, 'lm') + K.l(60, 150, 80, 150, 'lm')}</g>` + K.t(80, 190, 'nevera', 's tm');
    }
    h += K.l(220, 40, 220, 170, 'lm') + K.l(214, 40, 226, 40, 'lm') + K.l(214, 170, 226, 170, 'lm') + K.t(232, 44, `${hi} °C`, 's tm', 'start') + K.t(232, 174, `${lo} °C`, 's tm', 'start');
    h += K.l(206, Y(meta), 234, Y(meta), 'lo gr') + K.t(242, Y(meta) + 4, `meta: ${meta} °C`, 's to', 'start') + VV.punto(220, Y(T), T > meta + 0.2 ? 'fF' : T < meta - 0.2 ? 'fA' : 'fG') + K.t(204, Y(T) + 4, `${simV(T)} °C`, 's', 'end');
    return h + VV.chip(236, 200, cu ? (on > 0 ? 'suda: se enfría' : on < 0 ? 'tirita: se calienta' : 'en calma') : on > 0 ? 'motor encendido' : 'motor apagado', on ? 'fg' : 'fc');
  };
  // Una glándula suelta su hormona a la sangre; solo responde la célula que tiene el receptor.
  const hormona = (v, K) => {
    const tri = (x, y, cls = 'fG') => K.p([[x - 6, y + 5], [x + 6, y + 5], [x, y - 6]], cls);
    let h = K.c(50, 70, 26, 'fg') + K.f(v.g, K.t(50, 30, 'glándula', 's tg')) + K.r(16, 124, 308, 30, 'ff', 15) + K.t(30, 172, 'sangre', 's tf', 'start');
    h += K.c(180, 66, 24, 'fa') + K.t(180, 62, 'célula', 's') + tri(180, 84, 'fc') + K.c(280, 66, 24, 'fa') + K.t(280, 70, 'célula', 's');
    h += K.f(v.s, K.ar(56, 98, 62, 120, 'lg gr') + [0, 1, 2, 3].map(i => tri(64 + i * 14 + 190 * tope(v.h || 0) * (0.55 + i * 0.15), 139)).join(''));
    h += K.f(v.r, tri(180, 84) + K.ar(180, 122, 180, 96, 'lg') + VV.chip(180, 22, 'responde', 'fo')) + K.f(v.e, VV.chip(280, 22, 'no se entera'));
    return h + (v.t ? K.t(170, 196, v.t, 's ta') : '');
  };
  const errores2 = creePasa([
    ['homeostasis', K => K.l(30, 150, 146, 150, 'lm') + K.pl([[30, 110], [146, 110]], 'lf gr'), 'nada cambia nunca',
      K => K.l(194, 150, 310, 150, 'lm') + K.l(194, 120, 310, 120, 'lm d') + K.pl([[194, 120], [220, 78], [248, 100], [276, 116], [310, 120]], 'lo gr'), 'cambia y vuelve a su meta'],
    ['la insulina', K => VV.chip(88, 70, 'insulina', 'fa') + K.ar(88, 142, 88, 96, 'lf gr') + K.t(124, 124, 'glucosa', 's tf'), 'sube el azúcar',
      K => VV.chip(252, 70, 'insulina', 'fa') + K.ar(252, 96, 252, 142, 'lo gr') + K.t(288, 124, 'glucosa', 's to'), 'baja el azúcar'],
    ['el CO₂ que botas', K => el(72, 104, 16, 26, 'ff') + el(104, 104, 16, 26, 'ff') + K.ar(40, 62, 62, 80, 'lf') + K.ar(114, 80, 136, 62, 'lf'), 'es aire que no se usó',
      K => K.c(208, 108, 18, 'fv') + K.ar(230, 108, 258, 108, 'lo gr') + el(278, 104, 14, 24, 'fo') + el(304, 104, 14, 24, 'fo') + K.ar(291, 76, 291, 54, 'lo'), 'lo fabrican tus células'],
  ]);

  xpDetalla('icf-cn-celula-2', {
    luego: {
      'Desde cero: de la célula al cuerpo': [
        ['Cinco sistemas y sus órganos',
          xpMira('dibujo', 'Un **sistema** es un equipo de órganos con una tarea común. Conoce los cinco que más se preguntan.', { dib: cuerpo, v: { k: 0, t: '' }, alto: 200 }, [
            ['Respiratorio: los pulmones meten oxígeno del aire y sacan dióxido de carbono.', { k: 1 }],
            ['Circulatorio: el corazón bombea la sangre, que reparte todo por el cuerpo.', { k: 2 }],
            ['Digestivo: boca, estómago e intestinos rompen la comida en moléculas pequeñas.', { k: 3 }],
            ['Excretor: los riñones filtran la sangre y sacan los desechos en la orina.', { k: 4 }],
            ['Endocrino: órganos como el páncreas mandan mensajes químicos por la sangre.', { k: 5 }],
            ['Ninguno puede solo: cada uno depende de lo que hacen los demás.', { t: 'cinco equipos, un cuerpo' }],
          ], 'Respirar, repartir, digerir, filtrar y avisar: cada sistema es un equipo de órganos.'),
          xpHaz('fichas', 'Lleva cada órgano a su sistema.', { slots: fila('digestivo', 'excretor', 'respiratorio'), fichas: ['intestino', 'riñón', 'pulmón', 'corazón'], meta: ['intestino', 'riñón', 'pulmón'], alto: 96, pista: 'Piensa qué hace cada órgano: romper comida, filtrar la sangre o tomar aire.' }, 'El intestino digiere, el riñón filtra y el pulmón toma aire.')],
        ['La glucosa: el azúcar de la sangre',
          xpMira('dibujo', 'El combustible de tus células es un azúcar pequeño: la **glucosa**. Viaja disuelta en la sangre.', { dib: glucosa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, t: '' }, alto: 218 }, [
            ['Una arepa, el arroz o el pan tienen almidón: cadenas largas de glucosa.', { a: 1, b: 1 }],
            ['El sistema digestivo corta esas cadenas hasta dejar las glucosas sueltas.', { c: 1 }],
            ['Las glucosas pasan del intestino a la sangre, que las reparte.', { d: 1 }],
            ['Se mide en miligramos por decilitro de sangre: cerca de 90 cuando llevas horas sin comer.', { e: 1 }],
            ['Cada célula la toma de la sangre y saca de ella su energía.', { f: 1 }],
            ['Con muy poca, el cerebro falla; con demasiada, se dañan vasos y nervios.', { t: 'ni muy poca ni demasiada' }],
          ], 'Glucosa: azúcar que la sangre reparte como combustible. En ayunas, cerca de 90 mg/dL.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas sobre la glucosa.', { modo: 'toca', meta: [0, 2], paras: [['Sale del almidón cuando se digiere'], ['Es un mensaje químico del páncreas'], ['Viaja por la sangre hasta las células'], ['Solo sirve para dar sabor dulce']], pista: 'Recuerda de dónde viene y quién la reparte por el cuerpo.' }, 'Viene de digerir el almidón y la sangre la lleva a las células.')],
      ],
      'Volver al equilibrio': [
        ['El termostato: corregir lo que se desvía',
          xpMira('dibujo', 'El cuerpo regula como un **termostato**: mide, compara con una meta y responde **en contra** del cambio.', { dib: termo, v: { c: 0, T: 4, on: 0 }, alto: 218 }, [
            ['Una nevera tiene una meta: 4 grados. Un sensor mide la temperatura todo el tiempo.', {}],
            ['Abres la puerta y entra calor: la temperatura sube por encima de la meta.', { T: 7 }],
            ['El termostato lo nota y enciende el motor, que enfría: responde en contra.', { on: 1 }],
            ['Al volver a 4 grados, el motor se apaga solo. Eso es retroalimentación negativa.', { T: 4, on: 0 }],
            ['Tu cuerpo hace igual con su meta de 37 grados: si sube, sudas y te enfrías.', { c: 1, T: 38, on: 1 }],
            ['Y si baja, tiritas: los músculos tiemblan y producen calor hasta volver.', { T: 36, on: -1 }],
          ], 'Retroalimentación negativa: la respuesta va en contra del cambio y se apaga al volver a la meta.'),
          simHaz('celula-calor', 'Hace mucho calor y el cuerpo subió a 38 °C. Elige la **respuesta** que lo devuelve a 37 °C.',
            { v: { amb: 2, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -2 },
              predice: { q: 'Hace mucho calor y el cuerpo sube a 38 °C. Para volver a 37 °C debe…', ops: ['tiritar', 'sudar', 'no hacer nada'], bien: 1,
                porque: 'Sudar enfría: la respuesta va en contra del cambio y lo corrige.' } },
            'La respuesta que corrige siempre se opone al cambio: con calor, sudar; con frío, tiritar.')],
      ],
      'El cuerpo se avisa': [
        ['Hormonas: mensajes que viajan por la sangre',
          xpMira('dibujo', 'El aviso puede viajar por un nervio o por la sangre. Los mensajes químicos de la sangre se llaman **hormonas**.', { dib: hormona, v: { g: 0, s: 0, h: 0, r: 0, e: 0, t: '' }, alto: 204 }, [
            ['Una glándula es un órgano que fabrica una sustancia y la suelta.', { g: 1 }],
            ['Las glándulas endocrinas sueltan sus hormonas directo a la sangre.', { s: 1 }],
            ['La sangre las lleva a todo el cuerpo, como un cartero que pasa por todos los barrios.', { h: 1 }],
            ['Pero solo responden las células que tienen el receptor: la cerradura de esa llave.', { r: 1 }],
            ['Las demás la dejan pasar de largo, como una carta que no es para ellas.', { e: 1 }],
            ['Todas esas glándulas forman el sistema endocrino: páncreas, tiroides y otras.', { t: 'sistema endocrino' }],
          ], 'Hormona: mensaje químico que una glándula suelta a la sangre; responde la célula con receptor.'),
          xpHaz('fichas', 'Arma el recorrido de una hormona: quién la fabrica, por dónde viaja y qué necesita la célula que responde.', { slots: fila('la fabrica', 'viaja por', 'la recibe'), fichas: ['glándula', 'sangre', 'receptor', 'nervio', 'músculo'], meta: ['glándula', 'sangre', 'receptor'], alto: 96, pista: 'Empieza por el órgano que la suelta y termina en la cerradura.' }, 'La fabrica una glándula, viaja por la sangre y la recibe un receptor.')],
        ['Insulina: la llave de la glucosa',
          simMira('celula-glucosa', 'Ahora el caso que más se pregunta: cómo el **páncreas** usa una hormona, la **insulina**, para regular la glucosa.', { c: 2, h: 0, p: 1 }, [
            ['En ayunas la glucosa está en su valor, cerca de 90, y casi no hay insulina.', {}],
            ['Comes. Una hora después la glucosa subió: el páncreas lo detecta y suelta insulina.', { h: 1 }],
            ['La insulina es la llave que deja entrar la glucosa a las células: empieza a bajar.', { h: 2 }],
            ['Al acercarse a 90, el páncreas suelta menos insulina: el aviso se apaga solo.', { h: 4 }],
            ['Si pasas muchas horas sin comer, baja un poco y actúa otra hormona: el glucagón.', { c: 0, h: 2 }],
            ['El glucagón hace que el hígado suelte glucosa guardada, y vuelve a su valor.', { h: 4 }],
          ], 'Sube la glucosa: insulina y las células la toman. Baja: glucagón y el hígado la suelta.'),
          simHaz('celula-glucosa', 'Comió dos porciones de arroz. Avanza las **horas** hasta que la glucosa vuelva a **90**.',
            { v: { c: 2, h: 0, p: 1 }, mueve: ['h'], hasta: (c, v) => v.h > 0 && c.G === 90, sol: { h: 4 },
              predice: { q: 'Después de comer la glucosa sube. Cuatro horas después…', ops: ['sigue igual de alta', 'vuelve cerca de 90', 'baja hasta cero'], bien: 1,
                porque: 'La insulina hace que las células la tomen hasta que vuelve a su valor.' } },
            'Con insulina, la glucosa sube al comer y en pocas horas vuelve a su valor.'),
          simHaz('celula-glucosa', 'Otra persona comió lo mismo, pero su páncreas falla. Pon la **insulina** en 0 y mira su glucosa a las 4 horas.',
            { v: { c: 2, h: 4, p: 1 }, mueve: ['p'], hasta: (c, v) => v.p === 0, sol: { p: 0 },
              predice: { q: 'Sin insulina, cuatro horas después de comer la glucosa…', ops: ['vuelve a 90 igual', 'sigue alta', 'baja más rápido'], bien: 1,
                porque: 'Sin la llave, las células casi no toman glucosa y se queda en la sangre.' } },
            'Sin insulina la glucosa se queda en la sangre: es lo que ocurre en la diabetes.')],
      ],
      'Nadie trabaja solo': [
        ['El dióxido de carbono: un desecho que se exhala',
          simMira('celula-co2', 'Cuando una célula saca energía de la glucosa con oxígeno, le queda un desecho: el **dióxido de carbono**, CO₂.', { es: 1, r: 12 }, [
            ['En reposo tus células producen poco CO₂, y con respirar tranquilo sale todo.', {}],
            ['El CO₂ sale de cada célula a la sangre, viaja a los pulmones y lo botas al exhalar.', {}],
            ['Empiezas a trotar: los músculos gastan más glucosa y producen más CO₂.', { es: 3 }],
            ['Si respiraras igual de lento, el CO₂ se acumularía en la sangre.', {}],
            ['El cuerpo lo detecta y acelera la respiración hasta sacar tanto como produce.', { r: 36 }],
            ['De paso entra más oxígeno, y el corazón late más rápido para repartirlo.', {}],
          ], 'El CO₂ es un desecho de las células: va por la sangre a los pulmones y sale al exhalar.'),
          simHaz('celula-co2', 'Sube una loma corriendo: sus células producen **4 porciones** de CO₂ por minuto. Ajusta las **respiraciones** para sacarlas.',
            { v: { es: 4, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 48 },
              predice: { q: 'Al hacer ejercicio las células producen más CO₂. La respiración debe…', ops: ['hacerse más lenta', 'seguir igual', 'hacerse más rápida'], bien: 2,
                porque: 'Más respiraciones por minuto sacan más CO₂ y de paso traen más oxígeno.' } },
            'A más esfuerzo, más CO₂ producen las células y más rápido hay que respirar para sacarlo.')],
      ],
      'Más difícil: el riñón y el agua': [
        ['Paso a paso: en qué porcentaje subió',
          xpMira('dibujo', 'Muchas preguntas piden decir un cambio en **porcentaje**. Siempre se compara con el valor **de antes**.', { dib: cambio(80, 100, 'latidos', 'subió', 'se divide entre 80'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['En reposo, el corazón de Lina late 80 veces por minuto.', { k: 1 }],
            ['Después de subir unas escaleras late 100 veces por minuto.', { k: 2 }],
            ['Primero la resta: subió 20 latidos.', { a: 1 }, '$100 - 80 = 20$'],
            ['Se compara con el valor de antes, que es 80, no con el de después.', { b: 1 }],
            ['Veinte de ochenta es la cuarta parte: subió el 25 %.', { c: 1 }, '$20 \\div 80 = 0.25$'],
            ['Si dividieras entre 100 te daría 20 %: ese es el error más común.', { d: 1 }],
          ], 'Porcentaje de cambio: lo que cambió, dividido entre el valor de antes.'),
          xpHaz('dibujo', 'La glucosa de Raúl pasó de **80** a **104** mg/dL después de un jugo. Pon en qué **porcentaje** subió.', { dib: pct(80, 104, 'mg/dL', 'subió'), v: { p: 0 }, metas: { p: 30 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 60, paso: 5, et: 'porcentaje que subió (%)' }], pista: 'Halla cuánto subió y busca qué parte es eso del valor de antes.' }, '$24 \\div 80 = 0.3$: subió el 30 %.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el equilibrio del cuerpo, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores2, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que homeostasis es que nada cambie nunca dentro del cuerpo.', { a: 1 }],
            ['Lo que pasa: los valores suben y bajan, pero el cuerpo los devuelve a su meta.', { b: 1 }],
            ['Se cree que la insulina sube el azúcar, porque se oye junto a la diabetes.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: la insulina la baja, porque hace que las células la tomen.', { b: 1 }],
            ['Se cree que el CO₂ que botas es parte del aire que entró y no se usó.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: lo fabrican tus células al sacar energía, y la sangre lo trae.', { b: 1 }],
          ], 'Homeostasis es volver a la meta; la insulina baja la glucosa; el CO₂ lo producen las células.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La insulina hace que las células tomen glucosa'], ['Homeostasis quiere decir que nada cambia'], ['El CO₂ que exhalas lo produjeron tus células'], ['Las hormonas viajan por los nervios']], pista: 'Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.' }, 'La insulina mete glucosa a las células y el CO₂ lo fabrican ellas.')],
      ],
    },
    practica: {
      'Insulina: la llave de la glucosa': ['celula-insulina-dosis'],
      'Nadie trabaja solo': ['celula-falla-organo'],
      'El dióxido de carbono: un desecho que se exhala': ['celula-pulmon-ritmo'],
      'Más difícil: el riñón y el agua': ['celula-rinon-balance'],
      'Paso a paso: en qué porcentaje subió': ['celula-curva-desayuno', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · del ADN a la proteína
  // Una proteína: n aminoácidos en cadena que se pliega (p de 0 a 1); j: trabajos que se nombran; x: uno cambiado.
  const PL = [[150, 104], [172, 94], [194, 104], [200, 126], [186, 144], [162, 146], [144, 130], [168, 120]], PT = ['fa', 'fg', 'ff', 'fo', 'fv', 'fa', 'fg', 'ff'];
  const proteina = (v, K) => {
    const p = tope(v.p || 0), P = i => [K.lerp(44 + i * 36, PL[i][0], p), K.lerp(70, PL[i][1], p)], k = Math.round(v.n || 0);
    let h = '';
    for (let i = 0; i < k - 1; i++) h += K.l(...P(i), ...P(i + 1), 'gr');
    for (let i = 0; i < k; i++) h += K.c(...P(i), 11, PT[i]);
    h += K.f(v.q, K.t(170, 24, 'hay 20 clases de aminoácidos', 's ta')) + K.f(v.x, `<circle class="xl lf gr" cx="${K.n(P(2)[0])}" cy="${K.n(P(2)[1])}" r="16"/>`);
    return h + K.f(v.j, VV.chip(80, 180, 'pelo: queratina', 'fg')) + K.f((v.j || 0) - 1, VV.chip(252, 180, 'sangre: hemoglobina', 'ff') + VV.chip(170, 210, 'digestión: enzimas', 'fo'));
  };
  // Los tres personajes de la fábrica de proteínas.
  const fabrica = (v, K) => {
    let h = K.f(v.k, K.c(52, 76, 40, 'fv') + via('M34 68 q8 -14 16 0 t16 0', 'xl lf') + via('M34 86 q8 -14 16 0 t16 0', 'xl lf') + K.t(52, 134, 'núcleo: ADN', 's'));
    h += K.f(v.m, K.r(104, 112, 216, 16, 'fg', 8) + K.ar(84, 98, 104, 112, 'lg') + K.t(270, 148, 'ARN mensajero', 's tg'));
    h += K.f(v.r, el(178, 124, 44, 20, 'fa') + K.r(134, 112, 88, 16, 'fg', 0) + K.t(178, 168, 'ribosoma', 's ta'));
    h += K.f(v.t, K.p([[170, 108], [186, 108], [182, 84], [174, 84]], 'fo') + K.c(178, 72, 10, 'ff') + K.t(196, 76, 'aminoácido', 's', 'start') + K.t(196, 98, 'ARN de transferencia', 's to', 'start'));
    h += K.f(v.c, K.l(118, 60, 168, 68, 'gr') + [0, 1, 2].map(i => K.c(118 + i * 20, 60 + i * 2, 9, ['fa', 'fg', 'fv'][i])).join('') + K.t(138, 40, 'proteína que crece', 's'));
    return h + K.f(v.f, K.t(170, 192, 'copia · piezas · máquina', 's ta'));
  };
  const cuadritos = (K, x0, n3, cls) => Array.from({ length: 15 }, (_, i) => K.r(x0 + i * 8.6 + (n3 ? Math.floor(i / 3) * 5 : 0), 100, 7, 12, cls, 2)).join('');
  const errores3 = creePasa([
    ['el ADN', K => K.c(58, 108, 30, 'fv') + K.ar(90, 108, 136, 108, 'lf gr') + VV.chip(118, 76, 'ADN', 'ff'), 'el ADN sale a fabricar',
      K => K.c(216, 108, 30, 'fv') + K.t(216, 112, 'ADN', 's') + K.ar(248, 108, 300, 108, 'lo gr') + VV.chip(282, 76, 'ARN', 'fo'), 'sale una copia en ARN'],
    ['una mutación', K => [56, 88, 120].map(x => K.c(x, 104, 13, 'ff') + K.l(x - 6, 98, x + 6, 110, 'lf') + K.l(x + 6, 98, x - 6, 110, 'lf')).join(''), 'siempre daña la proteína',
      K => K.t(216, 80, 'GGU', '') + K.t(290, 80, 'GGA', '') + K.c(216, 112, 16, 'fo') + K.t(216, 116, 'gli', 's') + K.c(290, 112, 16, 'fo') + K.t(290, 116, 'gli', 's') + K.t(253, 116, '=', 'b'), 'a veces no cambia nada'],
    ['quince letras', K => cuadritos(K, 22, false, 'ff') + K.t(88, 140, '15', 'b tf'), '15 letras: 15 aminoácidos',
      K => cuadritos(K, 180, true, 'fo') + K.t(252, 140, '5 codones', 's to'), 'de a tres: 5 aminoácidos'],
  ]);

  xpDetalla('icf-cn-celula-3', {
    antes: [
      ['Desde cero: proteínas, las que hacen el trabajo',
        xpMira('dibujo', 'Antes del ADN, conoce lo que el ADN manda fabricar: las **proteínas**. Casi todo lo que hace una célula lo hacen ellas.', { dib: proteina, v: { n: 3, p: 0, q: 0, j: 0, x: 0 }, alto: 228 }, [
          ['Una proteína es una cadena de piezas pequeñas llamadas aminoácidos.', { n: 8 }],
          ['Hay veinte clases de aminoácidos, como veinte letras para escribir palabras.', { q: 1 }],
          ['El orden de la cadena hace que se doble de una forma precisa.', { p: 1 }],
          ['Y la forma decide el trabajo: la queratina arma tu pelo y tus uñas.', { j: 1 }],
          ['La hemoglobina lleva oxígeno en la sangre; las enzimas digieren tu comida.', { j: 2 }],
          ['Si cambia un solo aminoácido, la forma puede cambiar y el trabajo fallar.', { x: 1 }],
        ], 'Proteína: cadena de aminoácidos. El orden da la forma y la forma, el trabajo.'),
        xpHaz('fichas', 'El orden de los aminoácidos decide una cosa, y esa cosa decide otra. Pon cada una.', { slots: fila('el orden da la', 'y ella decide el'), fichas: ['forma', 'trabajo', 'color', 'tamaño'], meta: ['forma', 'trabajo'], alto: 96, pista: 'Piensa en una llave: primero importa cómo quedó hecha y después qué abre.' }, 'El orden da la forma, y la forma decide el trabajo de la proteína.')],
    ],
    luego: {
      'Desde cero: un recetario en cada célula': [
        ['Las cuatro bases y sus parejas',
          simMira('celula-gen', 'Las cuatro letras del ADN son sustancias llamadas **bases**. Cada base encaja con una sola pareja.', { adn: 1, d: 1, r1: 3, r2: 3, r3: 3 }, [
            ['Las bases son adenina, timina, guanina y citosina: A, T, G y C.', {}],
            ['Son los peldaños de la escalera: cada peldaño es una pareja de bases.', {}],
            ['La G solo encaja con la C. Frente a la G de arriba va una C.', { r1: 1 }],
            ['La A solo encaja con la T. Frente a la A va una T.', { r2: 0 }],
            ['Y frente a la T va una A: la pareja funciona en los dos sentidos.', { r3: 2 }],
            ['Por eso, si conoces una tira del ADN, puedes escribir la otra sin verla.', {}],
          ], 'A con T y G con C: conociendo una tira del ADN se deduce la otra.'),
          simHaz('celula-gen', 'Una tira del ADN dice **C A G**. Arma con los tres mandos la tira que le hace **pareja**.',
            { v: { adn: 1, d: 2, r1: 0, r2: 1, r3: 0 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 0, r3: 1 } },
            'Frente a C va G, frente a A va T y frente a G va C: la pareja de CAG es GTC.')],
      ],
      'Copiar la receta': [
        ['Paso a paso: transcribir letra por letra',
          simMira('celula-gen', '**Transcribir** es copiar un tramo de ADN en ARN, base por base. Hazlo siempre en el mismo orden.', { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, [
            ['El ARN se parece al ADN, pero es una sola tira y mucho más corta.', {}],
            ['En vez de la base T usa otra llamada uracilo, que se escribe U.', {}],
            ['Primera base del ADN: A. En el ARN, la pareja de la A es U.', { r1: 0 }],
            ['Segunda: C. Su pareja es G, igual que en el ADN.', { r2: 3 }],
            ['Tercera: C otra vez, así que va otra G. El ARN queda UGG.', { r3: 3 }],
            ['Ese trío ya se puede leer: UGG indica un aminoácido llamado triptófano.', {}],
          ], 'Transcribir: A da U, T da A, C da G y G da C, una base a la vez y sin dejar ninguna T.'),
          simHaz('celula-gen', 'El ADN dice **C T A**. Arma su **ARN mensajero** con los tres mandos.',
            { v: { adn: 0, d: 4, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 2, r3: 0 } },
            'C da G, T da A y A da U: el ARN es GAU, que indica ácido aspártico.')],
      ],
      'Leer de tres en tres': [
        ['El código genético: de codón a aminoácido',
          simMira('celula-gen', 'Cada trío de letras del ARN es un **codón**. El **código genético** dice qué aminoácido indica cada codón.', { adn: 0, d: 0, r1: 2, r2: 2, r3: 2 }, [
            ['Con cuatro letras tomadas de a tres se arman 64 codones distintos.', {}],
            ['El codón AAA indica lisina. Casi todos los seres vivos usan este mismo código.', {}],
            ['Si cambias la primera letra por G, queda GAA: indica ácido glutámico.', { r1: 3 }],
            ['Cambia ahora la última por G: GAG indica el mismo aminoácido.', { r3: 3 }],
            ['Hay 64 codones y solo 20 aminoácidos: varios codones indican lo mismo.', {}],
            ['Tres codones no indican ninguno: son la señal de pare, como UAA.', { r1: 0, r2: 2, r3: 2 }],
          ], 'Codón: tres letras de ARN. El código genético asigna a cada codón un aminoácido o un pare.'),
          simHaz('celula-gen', 'El codón **G A G** indica ácido glutámico. Cambia **una sola letra** para que indique **valina**.',
            { v: { adn: 0, d: 0, r1: 3, r2: 2, r3: 3 }, mueve: ['r2'], hasta: c => c.aa === 'V', sol: { r2: 0 } },
            'GUG indica valina: cambiar una sola letra del codón cambió el aminoácido.'),
          simHaz('celula-gen', 'El codón **G G U** indica glicina. Cambia su **tercera letra** por una **A** y mira el aminoácido.',
            { v: { adn: 0, d: 0, r1: 3, r2: 3, r3: 0 }, mueve: ['r3'], hasta: (c, v) => v.r3 === 2, sol: { r3: 2 },
              predice: { q: 'Si la tercera letra de GGU cambia a A, el aminoácido…', ops: ['cambia siempre', 'puede seguir siendo el mismo', 'desaparece'], bien: 1,
                porque: 'Varios codones indican el mismo aminoácido: GGU y GGA son los dos glicina.' } },
            'GGU y GGA indican glicina: hay cambios de una letra que no alteran la proteína.')],
      ],
      'Cuando cambia una letra': [
        ['Cambiar una letra o correr la lectura',
          simMira('celula-marco', 'Una **mutación** es un cambio en las letras de un gen. No es lo mismo **cambiar** una letra que **quitarla**.', { pos: 0, tipo: 0 }, [
            ['Este mensaje tiene cuatro codones y da cuatro aminoácidos.', {}],
            ['Cambiar la letra 9 no altera nada: el codón nuevo indica el mismo aminoácido.', { pos: 9 }],
            ['Cambiar la letra 5 sí: sale un aminoácido distinto, pero solo uno.', { pos: 5 }],
            ['Cambiar la letra 10 crea una señal de pare: la proteína queda cortada.', { pos: 10 }],
            ['Ahora se quita la letra 4. Todo lo que sigue se corre un puesto.', { pos: 4, tipo: 1 }],
            ['Los tríos quedan armados distinto: cambian todos los aminoácidos desde ahí.', {}],
          ], 'Cambiar una letra afecta un codón; quitar o agregar una corre la lectura de todos los que siguen.'),
          simHaz('celula-marco', 'La letra **4** está elegida. Pasa de cambiarla a **quitarla** y cuenta cuántos aminoácidos cambian.',
            { v: { pos: 4, tipo: 0 }, mueve: ['tipo'], hasta: (c, v) => v.tipo === 1, sol: { tipo: 1 },
              predice: { q: 'Cambiar la letra 4 daña un aminoácido. Quitarla dañará…', ops: ['también uno solo', 'ninguno', 'todos los que siguen'], bien: 2,
                porque: 'Al faltar una letra, todos los tríos siguientes quedan armados con otras letras.' } },
            'Quitar una letra corre el marco de lectura: cambian los aminoácidos desde ese punto.')],
        ['Un caso real: la anemia falciforme',
          xpMira('dibujo', 'Una enfermedad causada por **una sola letra**: la anemia falciforme. Mira toda la cadena, del gen al glóbulo.', { dib: falci, v: { k: 0 }, alto: 200 }, [
            ['La hemoglobina es la proteína que lleva el oxígeno dentro del glóbulo rojo.', { k: 1 }],
            ['En su gen, un trío del ADN dice CTC: se copia GAG e indica ácido glutámico.', { k: 2 }],
            ['En algunas personas ese trío dice CAC: una T quedó cambiada por una A.', { k: 3 }],
            ['Ahora se copia GUG, que indica valina: un solo aminoácido distinto.', { k: 4 }],
            ['Con valina, la hemoglobina se pega en fibras y el glóbulo toma forma de hoz.', { k: 5 }],
            ['Esos glóbulos se rompen fácil y se atascan en vasos finos: llega menos oxígeno.', { k: 6 }],
          ], 'Anemia falciforme: una letra del ADN cambia un aminoácido de la hemoglobina y deforma el glóbulo.'),
          simHaz('celula-gen', 'Otra variante real cambia ese mismo trío a **T T C**. Arma su **ARN** y mira qué aminoácido pone.',
            { v: { adn: 0, d: 6, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 2, r2: 2, r3: 3 } },
            'TTC se copia AAG, que indica lisina en vez de ácido glutámico: otra hemoglobina distinta.')],
      ],
      'Más difícil: el mismo libro, otras recetas': [
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el ADN y las proteínas, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores3, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que el ADN sale del núcleo y va hasta el ribosoma.', { a: 1 }],
            ['Lo que pasa: el ADN se queda. Lo que viaja es su copia, el ARN mensajero.', { b: 1 }],
            ['Se cree que cualquier mutación daña la proteína.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: si el codón nuevo indica el mismo aminoácido, nada cambia.', { b: 1 }],
            ['Se cree que quince letras de ARN dan quince aminoácidos.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: se leen de tres en tres. Quince letras son cinco codones.', { b: 1 }, '$15 \\div 3 = 5$'],
          ], 'El ADN no sale del núcleo, no toda mutación daña y los aminoácidos se cuentan por codones.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El ARN mensajero lleva la letra U'], ['El ADN viaja hasta el ribosoma'], ['Un ARN de 21 letras indica 7 aminoácidos'], ['Toda mutación cambia la proteína']], pista: 'Revisa qué sale del núcleo, qué letras usa el ARN y cómo se cuentan los aminoácidos.' }, 'El ARN usa U, y 21 letras son 7 codones: 7 aminoácidos.')],
      ],
    },
    previo: {
      'Leer de tres en tres': [
        ['Quién es quién: mensajero, ribosoma y transferencia',
          xpMira('dibujo', 'Para fabricar la proteína trabajan **tres personajes**. Conócelos antes de ver cómo leen.', { dib: fabrica, v: { k: 0, m: 0, r: 0, t: 0, c: 0, f: 0 }, alto: 204 }, [
            ['El ADN se queda en el núcleo: es el recetario original y no sale.', { k: 1 }],
            ['El ARN mensajero es la copia de una receta, y sí sale hacia el citoplasma.', { m: 1 }],
            ['El ribosoma es una máquina diminuta que se monta sobre el mensajero y lo lee.', { r: 1 }],
            ['Cada ARN de transferencia trae un aminoácido y reconoce tres letras del mensaje.', { t: 1 }],
            ['El ribosoma va uniendo los aminoácidos que llegan: así crece la proteína.', { c: 1 }],
            ['El mensajero lleva la receta, el de transferencia trae las piezas y el ribosoma las une.', { f: 1 }],
          ], 'ARN mensajero: la copia. ARN de transferencia: trae aminoácidos. Ribosoma: lee y une.'),
          xpHaz('hoja', 'Pon al margen quién hace cada tarea.', { modo: 'margen', rotulos: ['ribosoma', 'ARN de transferencia', 'ARN mensajero'], meta: [2, 0, 1], paras: [['Lleva la copia de la receta fuera del núcleo'], ['Lee el mensaje y une los aminoácidos'], ['Trae cada aminoácido hasta la máquina']], pista: 'Uno es la copia, otro es la máquina y otro es el que trae las piezas.' }, 'El mensajero lleva la copia, el ribosoma lee y une, y el de transferencia trae aminoácidos.')],
      ],
    },
    practica: {
      'Las cuatro bases y sus parejas': ['celula-hebra-pareja'],
      'Paso a paso: transcribir letra por letra': ['celula-transcribe-arn'],
      'El código genético: de codón a aminoácido': ['celula-ribosoma-pare'],
      'Cuando cambia una letra': ['celula-mutacion-silenciosa'],
      'Cambiar una letra o correr la lectura': ['celula-corre-marco'],
      'Más difícil: el mismo libro, otras recetas': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  IDS.forEach((id, i) => { const k = simulas(id) - ANTES[i]; if (k) XP_SUMA[id] = (XP_SUMA[id] || 0) + k; });
}
;
//#archivo js/explora-det-icf-cn-ecosistemas.js
// Lecciones muy detalladas del mundo «icf-cn-ecosistemas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ecosistemas y Energía», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada tipo de cuenta y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Modelos de simulación nuevos (datos, como los de explora-simula-2.js): `ecosistemas-red`, `ecosistemas-bio`,
// `ecosistemas-carbono` y `ecosistemas-presa`. Los pasos `simula` entran con xpSuma, después de cada xpDetalla.
{
  const n = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const P = (d, c) => `<path class="${c}" vector-effect="non-scaling-stroke" d="${d}"/>`;
  // Óvalo como trozo de trazado (los seres se dibujan solo con trazados, en su propio sistema, y se llevan a su sitio con `en`).
  const O = (x, y, rx, ry = rx) => `M${n(x - rx)} ${n(y)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const en = (x, y, s, h, g = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * g)} ${n(s)})">${h}</g>`;
  const paso = (K, v, k, h) => K.f((v.k || 0) - k + 1, h);
  const pie = (K, v, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // ------------------------------------------------------------------------------------------------- seres y cosas
  // Cada uno mira a la derecha y cabe en una caja de unos 44 × 34 alrededor de (0, 0). Son las ilustraciones naturalistas de
  // BIO (js/explora-bio.js); aquí solo se traducen los tonos que usaban las escenas a sus variantes de color.
  const DE_TONO = { fa: 'azul', fz: 'gris', ff: 'rojo', fg: 'dorado' };
  const B = {
    ...Object.fromEntries(['pasto', 'mata', 'alga', 'arbol', 'grillo', 'rana', 'garza', 'culebra', 'lombriz', 'raton', 'cuy', 'chiguiro', 'hipo', 'vaca', 'hongo', 'bacteria', 'hormiga', 'garrapata',
      'abeja', 'hoja', 'persona', 'sol', 'nube', 'gota', 'piedra', 'termo', 'fuego'].map(k => [k, o => BIO[k](o)])),
    pez: (c = 'fa') => BIO.pez(DE_TONO[c] || 'azul'),
    ave: (c = 'fz') => BIO.rapaz(DE_TONO[c] || 'gris'),
    flor: () => `<g transform="translate(0 -1)">${BIO.flor({ v: 'rosada', tallo: 11 })}</g>`,
  };
  const ser = (K, x, y, tipo, nombre, s = 1, arg) => en(x, y, s, B[tipo](arg)) + (nombre ? K.t(x, y + 16 * s + 12, nombre, 's') : '');

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // Red trófica de un potrero. El mando quita una especie (0: ninguna) y cada una muestra el efecto directo: sube quien era su
  // comida, baja quien se la comía. [figura, nombre, x, y, lo que come, dónde va el rótulo]
  const RED = [
    ['pasto', 'pasto', 170, 156, [], [170, 184, 'middle']],
    ['grillo', 'grillo', 100, 112, [0], [74, 116, 'end']],
    ['raton', 'ratón', 246, 112, [0, 1], [270, 116, 'start']],
    ['rana', 'rana', 88, 60, [1], [62, 64, 'end']],
    ['culebra', 'culebra', 176, 66, [3, 2], [176, 42, 'middle']],
    ['ave', 'gavilán', 268, 24, [2, 4], [238, 18, 'end']],
  ];
  SIM.modelos['ecosistemas-red'] = {
    alto: 192, v: { q: 0 },
    mandos: { q: { min: 0, max: 5, paso: 1, et: 'Especie que desaparece (0: ninguna)' } },
    calc(v) {
      const e = RED.map((s, i) => (!v.q || i === v.q ? 0 : s[4].includes(v.q) ? -1 : RED[v.q][4].includes(i) ? 1 : 0));
      const lista = d => RED.filter((_, i) => e[i] === d).map(s => s[1]).join(' y ');
      return { e, sube: lista(1), baja: lista(-1), sin: v.q ? RED[v.q][1] : '' };
    },
    dib(v, K, c) {
      let h = '';
      RED.forEach(([, , x, y, come], i) => come.forEach(j => {
        const [, , x0, y0] = RED[j], d = Math.hypot(x - x0, y - y0), ux = (x - x0) / d, uy = (y - y0) / d, fuera = v.q && (i === v.q || j === v.q);
        h += K.ar(x0 + ux * 24, y0 + uy * 20, x - ux * 26, y - uy * 22, fuera ? 'ls d' : 'lm');
      }));
      RED.forEach(([fig, nom, x, y, , [tx, ty, a]], i) => {
        const fuera = v.q && i === v.q, e = c.e[i];
        h += fuera ? K.f(0.28, en(x, y, 0.85, B[fig]())) + K.l(x - 14, y - 12, x + 14, y + 12, 'lf') + K.l(x + 14, y - 12, x - 14, y + 12, 'lf') : en(x, y, 0.85, B[fig]());
        h += K.t(tx, ty, `${i ? `${i}·` : ''}${nom}${e > 0 ? ' ▲' : e < 0 ? ' ▼' : ''}`, `s${fuera ? ' tm' : e > 0 ? ' to' : e < 0 ? ' tf' : ''}`, a);
      });
      return h;
    },
    lee: () => '',
    dice: (v, c) => (!v.q ? 'Cada flecha va de la comida hacia quien se la come. Quita una especie con el mando.'
      : `Sin ${c.sin}: ${c.sube ? `más ${c.sube}` : 'nadie sube'}; ${c.baja ? `menos ${c.baja}` : 'nadie baja'}. Es el efecto directo.`),
  };

  // Bioacumulación: una sustancia que no se degrada ni se bota. En este modelo cada nivel concentra diez veces lo del anterior,
  // porque para hacer 1 kg de cuerpo se comen cerca de 10 kg del nivel de abajo: la energía se va, la sustancia se queda.
  const ACUM = [['alga', 'algas'], ['pez', 'sardina'], ['pez', 'bagre'], ['ave', 'águila']];
  SIM.modelos['ecosistemas-bio'] = {
    alto: 172, v: { d: 2, n: 1 },
    mandos: { d: { min: 1, max: 5, paso: 1, et: 'Sustancia en las algas (mg en cada kg)' }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
    calc: v => ({ conc: [0, 1, 2, 3].map(k => v.d * 10 ** k), mira: v.d * 10 ** (v.n - 1) }),
    dib(v, K, c) {
      let h = '';
      ACUM.forEach(([fig, nom], k) => {
        const x = 50 + k * 80, aqui = k === v.n - 1, puntos = Math.min(36, Math.round([1, 3, 8, 20][k] * (0.6 + v.d * 0.2)));
        h += en(x, 24, k === 2 ? 1 : 0.8, B[fig](k === 2 ? 'fz' : k === 3 ? 'fg' : 'fa')) + K.t(x, 54, nom, `s${aqui ? '' : ' tm'}`) + K.r(x - 28, 62, 56, 56, aqui ? 'fa' : 'fc', 8);
        for (let j = 0; j < puntos; j++) { const q = (j * 7) % 36; h += K.c(x - 21 + (q % 6) * 8.4, 69 + Math.floor(q / 6) * 8.4, 2.4, 'fF'); }
        h += K.t(x, 136, `${mil(c.conc[k])} mg`, aqui ? 'ta' : 's tm');
        if (k) h += K.t(x - 40, 94, '×10', 's tf');
      });
      return h + K.t(170, 160, 'sustancia en cada kilo de cuerpo', 's tm');
    },
    lee: (v, c) => `$${v.d}${' \\times 10'.repeat(v.n - 1)} = ${mil(c.mira).replace(/ /g, '\\,')}\\ \\text{mg en cada kg}$`,
    dice: (v, c) => (v.n === 1 ? 'Las algas toman la sustancia del agua y no la botan. Sube de nivel y mira cada kilo.'
      : `Nivel ${v.n}: ${mil(c.mira)} mg en cada kilo. Comió muchos del nivel de abajo y guardó lo de todos.`),
  };

  // Ciclo del carbono: el mando lleva un átomo a uno de cuatro lugares y se encienden los caminos por los que puede salir de ahí.
  const CAR = { lugar: ['aire', 'pasto', 'cuy', 'suelo'], pos: [[206, 31], [40, 96], [300, 96], [214, 170]],
    via: [[0, 1, 140, 46, 84, 92, 'fotosíntesis', 72, 60, 'middle'], [1, 0, 96, 102, 150, 54, 'respiración', 96, 74, 'end'], [1, 2, 92, 118, 244, 118, 'lo comen', 214, 110, 'middle'],
      [1, 3, 76, 136, 118, 160, 'hojas caídas', 58, 164, 'middle'], [2, 0, 256, 94, 198, 50, 'respiración', 250, 66, 'start'], [2, 3, 262, 136, 226, 160, 'restos', 288, 164, 'middle'],
      [3, 0, 170, 148, 170, 54, 'descomponen y respiran', 178, 90, 'start']] };
  SIM.modelos['ecosistemas-carbono'] = {
    alto: 192, v: { l: 0 },
    mandos: { l: { min: 0, max: 3, paso: 1, et: 'Lugar donde está el átomo de carbono', rot: v => CAR.lugar[v.l] } },
    calc: v => ({ sale: CAR.via.filter(c => c[0] === v.l).map(c => CAR.lugar[c[1]]), entra: CAR.via.filter(c => c[1] === v.l).map(c => CAR.lugar[c[0]]) }),
    dib(v, K) {
      let h = K.r(118, 14, 104, 34, 'fc', 14) + K.t(162, 36, 'aire: CO₂', 's') + K.r(112, 152, 116, 34, 'fz', 8) + K.t(152, 174, 'suelo', 's') + en(184, 164, 0.6, B.hongo());
      h += en(64, 116, 1, B.pasto()) + K.t(64, 146, 'pasto', 's') + en(276, 116, 1, B.cuy()) + K.t(276, 146, 'cuy', 's');
      for (const [de, , x1, y1, x2, y2, nom, tx, ty, a] of CAR.via) h += de === v.l ? K.ar(x1, y1, x2, y2, 'la gr') + K.t(tx, ty, nom, 's ta', a) : K.ar(x1, y1, x2, y2, 'ls d');
      const [x, y] = CAR.pos[v.l];
      return h + K.c(x, y, 9, 'fA') + K.t(x, y + 4, 'C', 's tc');
    },
    lee: () => '',
    dice: v => ['En el aire, el carbono va dentro del CO₂. Solo la fotosíntesis lo saca de ahí.', 'En el pasto ya es azúcar. Puede volver al aire, ser comido o caer al suelo.',
      'En el cuy es parte de su cuerpo. Sale al respirar o queda en restos y excremento.', 'En el suelo, hongos y bacterias lo usan y, al respirar, lo devuelven al aire.'][v.l],
  };

  // Presa y depredador: ratones que crecen hasta el tope del lugar (100) y gavilanes que crían según cuánto comen.
  const presa = d => {
    let N = 40, G = d;
    const a = [], b = [];
    for (let t = 0; t <= 12; t++) {
      a.push(Math.round(N)); b.push(Math.round(G));
      const n1 = N + 0.8 * N * (1 - N / 100) - 0.03 * N * G, g1 = G + 0.012 * N * G - 0.45 * G;
      N = Math.max(0, n1); G = Math.max(0, g1);
    }
    return [a, b];
  };
  SIM.modelos['ecosistemas-presa'] = {
    alto: 182, v: { d: 4, a: 0 },
    mandos: { d: { min: 0, max: 10, paso: 2, et: 'Gavilanes que llegan al principio' }, a: { min: 0, max: 12, paso: 1, et: 'Año que miras' } },
    calc(v) {
      const [N, G] = presa(v.d);
      return { N, G, n: N[v.a], g: G[v.a], maxN: Math.max(...N), maxG: Math.max(...G) };
    },
    dib(v, K, c) {
      const X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
      let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, Y(100), 324, Y(100), 'ls d') + K.t(320, Y(100) - 5, 'tope del lugar', 's tm', 'end');
      for (const q of [0, 50, 100]) h += K.t(38, Y(q) + 4, q, 's tm', 'end');
      for (const t of [0, 4, 8, 12]) h += K.t(X(t), 155, t, 's tm');
      h += K.l(X(v.a), 140, X(v.a), 24, 'lm d') + K.pl(c.N.map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(c.G.map((q, t) => [X(t), Y(q)]), 'lf gr');
      h += K.c(X(v.a), Y(c.n), 5, 'fA') + K.c(X(v.a), Y(c.g), 5, 'fF');
      return h + K.t(44, 176, `ratones: ${c.n}`, 's ta', 'start') + K.t(184, 176, `año ${v.a}`, 's tm') + K.t(324, 176, `gavilanes: ${c.g}`, 's tf', 'end');
    },
    lee: () => '',
    dice: (v, c) => (v.d === 0 ? 'Sin gavilanes, los ratones crecen hasta el tope que aguanta el lugar: 100.'
      : `Año ${v.a}: ${c.n} ratones y ${c.g} gavilanes. Lo máximo de ratones fue ${c.maxN}.`),
  };
  // En una explicación los números viajan de un valor a otro: cada modelo trabaja con el valor redondeado.
  for (const m of ['red', 'bio', 'carbono', 'presa']) {
    const M = SIM.modelos[`ecosistemas-${m}`], r = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
    for (const f of ['calc', 'dib', 'lee', 'dice']) { const g = M[f]; M[f] = (v, ...o) => g(r(v), ...o); }
  }
  const redMira = (texto, v, momentos, idea) => simMira('ecosistemas-red', texto, v, momentos, idea);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos tableros «lo que se cree» y «lo que pasa»: el error dibujado como situación. k: 1 la creencia, 2 se tacha, 3 lo que pasa.
  const cree = (izq, der) => (v, K) => K.r(8, 26, 158, 124, 'fc', 12) + K.r(174, 26, 158, 124, 'fc', 12) + K.t(87, 18, 'lo que se cree', 's tf') + K.t(253, 18, 'lo que pasa', 's to')
    + paso(K, v, 1, izq(K)) + paso(K, v, 2, K.l(22, 40, 152, 136, 'lf') + K.l(152, 40, 22, 136, 'lf')) + paso(K, v, 3, der(K)) + pie(K, v, 172);
  // Crecer en porcentaje: dos barras, lo que subió y la división. v.a de dónde parte, v.b a dónde llega.
  const crece = (u, nomA, nomB) => (v, K) => {
    const e = 1.3, a = Math.round(v.a), b = Math.round(v.b), d = b - a, p = a ? Math.round(d / a * 1000) / 10 : 0;
    let h = K.l(30, 150, 310, 150, 'lm') + K.r(70, 150 - a * e, 60, a * e, 'fa', 5) + K.t(100, 144 - a * e, `${a} ${u}`, 's') + K.t(100, 166, nomA, 's tm');
    h += K.r(200, 150 - b * e, 60, b * e, 'fo', 5) + K.t(230, 144 - b * e, `${b} ${u}`, 's') + K.t(230, 166, nomB, 's tm');
    h += paso(K, v, 1, K.l(130, 150 - a * e, 268, 150 - a * e, 'lm d') + (d ? K.cota(272, 150 - b * e, 272, 150 - a * e, '', 'tf') : '') + K.t(304, 150 - (a + b) / 2 * e + 4, `${d > 0 ? '+' : ''}${d}`, 'tf'));
    h += paso(K, v, 2, K.t(170, 186, `${d} ÷ ${a} = ${n(d / a)}`, 's'));
    return h + paso(K, v, 3, K.t(170, 204, `creció ${p} %`, 'ta'));
  };

  // ================================================================================================ lección 1
  // Del individuo al ecosistema: v.z aleja la vista. v.mudo: no dice el nombre del nivel.
  const niveles = (v, K) => {
    const z = v.z || 0, k = Math.round(z), nom = ['individuo: una sola rana', 'población: las ranas de la charca', 'comunidad: todos los seres vivos', 'ecosistema: lo vivo + agua, luz y suelo'][k];
    let h = K.f(z - 2, P(O(170, 122, 138, 46), 'xf fa') + en(24, 46, 0.9, B.sol()) + en(308, 44, 0.9, B.nube()) + en(52, 160, 0.9, B.piedra()));
    h += K.f(z - 1, en(292, 104, 1.1, B.garza()) + en(44, 110, 1, B.mata()) + en(96, 150, 0.8, B.alga()) + en(236, 150, 0.9, B.pez()) + en(150, 156, 0.7, B.grillo()));
    h += K.f(z, en(108, 108, 0.75, B.rana()) + en(142, 86, 0.7, B.rana()) + en(214, 90, 0.7, B.rana()) + en(232, 118, 0.75, B.rana()));
    h += en(172, 112, z > 0.5 ? 0.8 : 1.4, B.rana());
    return h + (v.mudo ? '' : K.t(170, 16, nom, k === 3 ? 's ta' : 'ta'));
  };
  // Lo vivo y lo no vivo de la misma charca.
  const vivoNo = (v, K) => K.t(85, 20, 'bióticos: lo vivo', 's to') + K.t(255, 20, 'abióticos: lo no vivo', 's ta')
    + paso(K, v, 1, K.r(10, 28, 150, 124, 'fc', 12) + ser(K, 50, 58, 'rana', 'rana', 0.8) + ser(K, 120, 58, 'mata', 'planta', 0.8) + ser(K, 50, 112, 'hongo', 'hongo', 0.8) + ser(K, 120, 112, 'bacteria', 'bacteria', 1))
    + paso(K, v, 2, K.r(180, 28, 150, 124, 'fc', 12) + ser(K, 220, 58, 'sol', 'luz', 0.7) + ser(K, 290, 58, 'gota', 'agua', 0.8) + ser(K, 220, 112, 'termo', 'temperatura', 0.8) + ser(K, 290, 112, 'piedra', 'suelo', 0.8))
    + paso(K, v, 3, K.ar(182, 90, 158, 90, 'la gr') + K.ar(158, 100, 182, 100, 'lo gr')) + pie(K, v, 174);
  // Fotosíntesis y respiración, recordadas: la hoja guarda energía en azúcar; quien la usa suelta calor.
  const foto = (v, K) => en(34, 34, 1, B.sol()) + en(110, 100, 1.5, B.hoja()) + K.t(110, 144, 'hoja', 's')
    + paso(K, v, 1, K.ar(50, 48, 82, 80, 'lg gr') + K.t(84, 52, 'luz', 's tg') + K.ar(150, 40, 126, 76, 'lm') + K.t(160, 34, 'CO₂', 's') + K.ar(110, 178, 110, 152, 'la') + K.t(140, 176, 'agua', 's ta'))
    + paso(K, v, 2, K.ar(148, 100, 196, 100, 'lo gr') + K.t(172, 92, 'azúcar', 's to') + K.t(110, 16, 'fotosíntesis', 's to'))
    + paso(K, v, 3, en(238, 102, 1.3, B.grillo()) + K.t(250, 16, 'respiración', 's tf') + K.t(244, 132, 'usa el azúcar', 's'))
    + paso(K, v, 4, P('M262 84q6 -8 0 -16q-6 -8 0 -16M284 86q6 -8 0 -16q-6 -8 0 -16', 'xl lf') + K.t(300, 44, 'calor', 's tf')) + pie(K, v, 198);
  // Una cadena de río, armada eslabón por eslabón.
  const RIO = [['alga', 'algas', 'productor', 'fa'], ['pez', 'bocachico', 'primario', 'fa'], ['pez', 'bagre', 'secundario', 'fz'], ['ave', 'águila', 'terciario', 'fg']];
  const cadenaRio = (v, K) => RIO.map(([fig, nom, niv, c], i) => {
    const x = 46 + i * 83;
    return paso(K, v, i + 1, en(x, 60, i === 2 ? 1.05 : 0.85, B[fig](c)) + K.t(x, 96, nom, 's') + K.r(x - 36, 108, 72, 24, i ? 'fc' : 'fo', 8) + K.t(x, 124, niv, 's') + (i ? K.ar(x - 60, 60, x - 30, 60, 'lm') : ''));
  }).join('') + paso(K, v, 5, en(170, 160, 0.8, B.hongo()) + K.t(246, 166, 'descomponedores', 's tm') + K.l(46, 136, 46, 150, 'ls d') + K.l(295, 136, 295, 150, 'ls d') + K.l(46, 150, 150, 158, 'ls d') + K.l(295, 150, 290, 158, 'ls d')) + pie(K, v, 192);
  // A dónde van 100 kJ que come un grillo. v.c: lo que queda en su cuerpo; v.x muestra las tres partes.
  const reparto = (v, K) => {
    const c = Math.round(v.c ?? 10), tot = 60 + 30 + c, e = 2.4;
    let h = en(44, 34, 1.2, B.grillo()) + K.t(44, 64, 'come 100 kJ', 's') + K.r(50, 84, 240, 22, 'fn', 6) + K.t(170, 78, 'los 100 kJ de pasto que comió', 's tm');
    h += paso(K, v, 1, K.r(50, 84, 60 * e, 22, 'ff', 6) + K.t(50 + 30 * e, 100, '60', 's') + K.t(50 + 30 * e, 124, 'calor al respirar', 's tf'));
    h += paso(K, v, 2, K.r(50 + 60 * e, 84, 30 * e, 22, 'fz', 6) + K.t(50 + 75 * e, 100, '30', 's') + K.t(50 + 75 * e, 140, 'excremento', 's tm') + K.l(50 + 75 * e, 108, 50 + 75 * e, 128, 'ls'));
    h += paso(K, v, 3, K.r(50 + 90 * e, 84, Math.min(c, 60) * e, 22, 'fo', 6) + K.t(Math.min(318, 50 + 90 * e + c * e / 2 + 4), 124, `${c}`, 's to') + K.t(276, 162, 'queda en su cuerpo', 's to') + K.l(50 + 90 * e + 8, 128, 268, 150, 'ls'));
    if (v.suma) h += K.t(170, 180, `60 + 30 + ${c} = ${tot} kJ`, tot === 100 ? 'to' : 'tf');
    return h + pie(K, v, 186);
  };
  // La energía pasa y sale; la materia da la vuelta.
  const fluye = (v, K) => {
    const xs = [70, 150, 230];
    let h = en(26, 40, 0.9, B.sol()) + ser(K, 70, 74, 'pasto', '', 0.9) + ser(K, 150, 74, 'grillo', '', 0.9) + ser(K, 230, 74, 'rana', '', 0.9) + en(150, 150, 0.9, B.hongo()) + K.t(150, 178, 'descomponedores', 's tm');
    h += paso(K, v, 1, K.ar(40, 50, 54, 62, 'lg gr') + K.ar(94, 74, 126, 74, 'lg gr') + K.ar(174, 74, 206, 74, 'lg gr') + K.t(40, 20, 'energía', 's tg'));
    h += paso(K, v, 2, xs.map(x => P(`M${x} 52q5 -6 0 -12q-5 -6 0 -12`, 'xl lf') + K.ar(x, 30, x, 24, 'lf')).join('') + K.t(296, 30, 'sale: calor', 's tf'));
    h += paso(K, v, 3, K.ar(70, 92, 126, 142, 'la') + K.ar(230, 92, 174, 142, 'la') + K.ar(150, 92, 150, 130, 'la') + K.t(296, 120, 'materia', 's ta'));
    h += paso(K, v, 4, P('M128 156Q40 160 58 96', 'xl la gr') + K.ar(57, 100, 58, 94, 'la gr') + K.t(52, 168, 'vuelve', 's ta'));
    return h + pie(K, v, 196);
  };
  // Errores de la lección 1, como situación.
  const barraDe = (K, x, alto, tono, nom, val) => K.r(x - 16, 132 - alto, 32, alto, tono, 4) + K.t(x, 146, nom, 's tm') + K.t(x, 126 - alto, val, 's');
  const errToda = cree(K => barraDe(K, 52, 70, 'fo', 'pasto', '1 000') + barraDe(K, 122, 70, 'fg', 'águila', '1 000'),
    K => barraDe(K, 204, 70, 'fo', 'pasto', '1 000') + barraDe(K, 246, 7, 'fa', '1.º', '100') + barraDe(K, 280, 2, 'fz', '2.º', '10') + barraDe(K, 314, 1, 'fg', '3.º', '1'));
  const errFlecha = cree(K => en(46, 88, 1, B.grillo()) + en(126, 84, 0.9, B.rana()) + K.ar(104, 88, 72, 88, 'lf gr') + K.t(87, 132, 'hacia el comido', 's tf'),
    K => en(212, 88, 1, B.grillo()) + en(292, 84, 0.9, B.rana()) + K.ar(238, 88, 270, 88, 'lo gr') + K.t(253, 132, 'hacia quien come', 's to'));

  xpDetalla('icf-cn-ecosistemas-1', {
    antes: [
      ['Desde cero: del individuo al ecosistema',
        xpMira('dibujo', 'Antes de hablar de quién se come a quién, hay que saber **cómo se agrupan** los seres vivos. Piensa en una charca cerca de tu casa.', { dib: niveles, v: { z: 0 }, alto: 190 }, [
          ['En «Dentro de la Célula» viste lo más pequeño de un ser vivo. Ahora miramos hacia afuera.'],
          ['Un solo ser vivo es un individuo: esta rana, aquel árbol, tú.'],
          ['Todas las ranas de la misma clase que viven en la charca forman una población.', { z: 1 }],
          ['Las ranas, las garzas, los peces y las matas del lugar forman juntos la comunidad.', { z: 2 }],
          ['Si a la comunidad le sumas el agua, la luz y el suelo, tienes el ecosistema.', { z: 3 }],
          ['Cada palabra encierra a la anterior, como cajas una dentro de otra.'],
        ], 'Individuo: uno. Población: los de su clase en el lugar. Comunidad: todas las poblaciones. Ecosistema: comunidad más lo no vivo.'),
        xpHaz('dibujo', 'Aleja la **vista** hasta ver la **comunidad**: todos los seres vivos de la charca, sin contar todavía el agua ni la luz.', { dib: niveles, v: { z: 0, mudo: 1 }, alto: 240,
          manijas: [{ k: 'z', min: 0, max: 3, paso: 1, et: 'qué tan lejos miras' }], metas: { z: 2 }, pista: 'Deben verse seres vivos de varias clases, pero todavía no el sol ni el agua.' },
        'La comunidad son todas las poblaciones juntas: ranas, garza, peces, insectos y plantas.')],
      ['Lo vivo y lo no vivo',
        xpMira('dibujo', 'En un ecosistema hay dos clases de cosas. Los libros las llaman **factores bióticos** y **factores abióticos**: suena difícil y no lo es.', { dib: vivoNo, alto: 186 }, [
          ['«Bio» quiere decir vida. Lo biótico es todo lo que está vivo.', { k: 1 }],
          ['Ranas, plantas, hongos y bacterias: todos son factores bióticos.', { t: 'biótico = con vida' }],
          ['La «a» de adelante niega: abiótico es lo que no tiene vida.', { k: 2 }],
          ['La luz, el agua, la temperatura y el suelo son factores abióticos.', { t: 'abiótico = sin vida' }],
          ['Los dos se afectan: sin luz la planta no crece, y la planta le da sombra al suelo.', { k: 3, t: 'cada lado cambia al otro' }],
        ], 'Bióticos: los seres vivos. Abióticos: luz, agua, temperatura, suelo y aire. El ecosistema son los dos juntos.'),
        xpHaz('hoja', 'En un potrero hay todo esto. Pon al margen si es un factor **biótico** o **abiótico**.', { modo: 'margen', rotulos: ['biótico', 'abiótico'], meta: [1, 0, 1, 0],
          paras: [['La lluvia de la tarde'], ['Las lombrices del suelo'], ['El calor del mediodía'], ['El moho de un tronco']], pista: 'Pregunta de cada uno si nace, crece y muere.' },
        'Lombrices y moho están vivos: bióticos. La lluvia y el calor no: abióticos.')],
      ['De dónde sale la comida: recuerda la hoja',
        xpMira('dibujo', 'Todo ser vivo necesita **energía**. En «Dentro de la Célula» viste los dos procesos que la mueven; aquí los recordamos con un dibujo.', { dib: foto, alto: 204 }, [
          ['La hoja toma luz, agua y un gas del aire, el dióxido de carbono o CO₂.', { k: 1 }],
          ['Con eso fabrica azúcar: es la fotosíntesis. La energía de la luz queda guardada en el azúcar.', { k: 2 }],
          ['Quien come la hoja usa ese azúcar para moverse y crecer: es la respiración de sus células.', { k: 3 }],
          ['Al usar el azúcar, buena parte de la energía se escapa como calor.', { k: 4 }],
          ['Guarda esa idea: la energía entra como luz y termina saliendo como calor.', { t: 'entra luz, sale calor' }],
        ], 'La fotosíntesis guarda energía de la luz en azúcar; la respiración la saca para vivir y una parte sale como calor.'),
        xpHaz('fichas', 'Completa lo que hace cada proceso con la **energía**.', { slots: fila('la fotosíntesis la guarda en', 'al respirar, parte sale como'), fichas: ['azúcar', 'calor', 'luz', 'agua'], meta: ['azúcar', 'calor'], alto: 96,
          pista: 'Uno fabrica el alimento; el otro lo gasta y calienta el cuerpo.' },
        'Se guarda en azúcar y, al usarla, una parte sale como calor.')],
    ],
    luego: {
      'La cadena': [
        ['Paso a paso: armar una cadena y nombrar sus niveles',
          xpMira('dibujo', 'Vamos despacio con una cadena del río Magdalena. A cada escalón se le llama **nivel trófico**: «trófico» quiere decir «de la comida».', { dib: cadenaRio, alto: 198 }, [
            ['Primero busca quién fabrica su comida con luz: las algas. Es el productor.', { k: 1 }],
            ['El bocachico come algas. Quien come productores es consumidor primario.', { k: 2 }],
            ['El bagre come bocachicos. Quien come primarios es consumidor secundario.', { k: 3 }],
            ['El águila pescadora atrapa bagres: es consumidora terciaria.', { k: 4 }],
            ['Y cuando cualquiera muere, hongos y bacterias lo descomponen.', { k: 5 }],
            ['Truco: cuenta las flechas desde el productor. Una flecha, primario; dos, secundario.', { t: 'cuenta las flechas' }],
          ], 'Nivel trófico: el puesto en la cadena. Productor, y luego consumidor primario, secundario y terciario.'),
          xpHaz('fichas', 'Arma la cadena de un guayabo: cada uno se come al de su izquierda.', { slots: fila('productor', 'primario', 'secundario', 'terciario'), fichas: ['araña', 'guayaba', 'pájaro', 'mosca', 'hongo'],
            meta: ['guayaba', 'mosca', 'araña', 'pájaro'], alto: 96, pista: 'Empieza por quien no se come a nadie y sigue con quien se alimenta de la fruta.' },
          'Guayaba, mosca de la fruta, araña y pájaro. El hongo no va en la fila: descompone a todos.')],
      ],
      'La décima parte': [
        ['A dónde se va el resto de la energía',
          xpMira('dibujo', 'Si un grillo se come 100 kJ de pasto, ¿por qué a la rana que se lo come solo le tocan 10? Sigamos esos **100 kJ**. El kJ mide energía.', { dib: reparto, v: { c: 10 }, alto: 192 }, [
            ['El grillo salta, crece y mantiene su cuerpo andando: eso gasta energía.', { k: 0.5 }],
            ['Cerca de 60 de cada 100 se van como calor cuando sus células respiran.', { k: 1 }],
            ['Otros 30 ni siquiera los digiere: salen en el excremento.', { k: 2 }],
            ['Solo unos 10 quedan guardados en su cuerpo, como carne nueva.', { k: 3 }],
            ['La rana solo puede comerse lo que quedó en el cuerpo del grillo.', { t: 'a la rana le tocan esos 10' }],
            ['Además hay partes que nadie se come, como raíces, cáscaras y huesos.', { t: 'y hay partes que nadie come' }],
          ], 'De lo que come un animal, la mayor parte sale como calor o no se digiere; cerca del 10 % queda en su cuerpo.'),
          xpHaz('dibujo', 'Otro grillo comió 100 kJ. Gastó 60 en calor y botó 30. Ajusta lo que **queda en su cuerpo** para que la cuenta cierre.', { dib: reparto, v: { c: 40, k: 3, suma: 1 }, alto: 240,
            manijas: [{ k: 'c', min: 0, max: 60, paso: 5, et: 'queda en su cuerpo (kJ)' }], metas: { c: 10 }, pista: 'Las tres partes juntas tienen que dar exactamente lo que comió.' },
          '$100 - 60 - 30 = 10$ kJ: eso es todo lo que puede pasar al que se coma al grillo.')],
        ['La energía pasa, la materia vuelve',
          xpMira('dibujo', 'Hay dos cosas que viajan por la cadena y se portan distinto: la **energía** y la **materia**, que es de lo que están hechos los cuerpos.', { dib: fluye, alto: 202 }, [
            ['La energía entra con la luz del Sol y pasa de uno a otro con la comida.', { k: 1 }],
            ['En cada paso una parte sale como calor, y ese calor ya no regresa.', { k: 2 }],
            ['Por eso se dice que la energía fluye: va en una sola dirección.', { t: 'la energía fluye y se va' }],
            ['La materia de hojas, cuerpos y excrementos llega a los descomponedores.', { k: 3 }],
            ['Ellos la devuelven al suelo, y las plantas la toman otra vez.', { k: 4 }],
            ['Por eso se dice que la materia circula: los mismos átomos dan la vuelta.', { t: 'la materia circula y vuelve' }],
          ], 'La energía fluye en una dirección y sale como calor; la materia circula gracias a los descomponedores.'),
          xpHaz('hoja', 'Pon al margen si la frase habla de la **energía** o de la **materia**.', { modo: 'margen', rotulos: ['energía', 'materia'], meta: [0, 1, 0],
            paras: [['Sale como calor y no regresa'], ['Los hongos la devuelven al suelo'], ['Llega al potrero con la luz']], pista: 'Una de las dos da vueltas; la otra entra por un lado y sale por otro.' },
          'El calor y la luz son energía: pasa y se va. Lo que los hongos devuelven es materia.')],
      ],
      'Mover un eslabón': [
        ['De la cadena a la red',
          redMira('En la vida real casi nadie come una sola cosa. Varias cadenas cruzadas forman una **red trófica**. Mira esta de un potrero.', { q: 0 }, [
            ['Cada flecha sale de la comida y llega a quien se la come.'],
            ['El grillo solo come pasto: es consumidor primario.', ],
            ['El ratón come pasto y también grillos: ocupa dos niveles, primario y secundario.', ],
            ['Si desaparecen las ranas, a los grillos nadie los frena y aumentan.', { q: 3 }],
            ['Y la culebra pierde una comida, pero le quedan los ratones: baja menos.', ],
            ['Si falta el ratón, bajan dos cazadores a la vez: la culebra y el gavilán.', { q: 2 }],
          ], 'Red trófica: cadenas cruzadas. Un animal ocupa tantos niveles como clases de comida tenga.'),
          xpHaz('hoja', 'El ratón de la red come pasto y come grillos. Toca **los dos niveles** que ocupa.', { modo: 'toca', meta: [1, 2], paras: [['Productor'], ['Consumidor primario'], ['Consumidor secundario'], ['Descomponedor']],
            pista: 'Mira qué es cada una de sus comidas y súbele un escalón.' },
          'Al comer pasto es primario; al comer grillos, que ya son primarios, es secundario.')],
        ['Paso a paso: cuánto creció en porcentaje',
          xpMira('dibujo', 'Muchas gráficas de poblaciones preguntan dónde se creció **más en porcentaje**. No es lo mismo que crecer más en cantidad.', { dib: crece('', 'antes', 'después'), v: { a: 20, b: 30 }, alto: 212 }, [
            ['Un año había 20 venados y al siguiente 30. Primero resta: subió 10.', { k: 1 }],
            ['Ahora divide lo que subió entre lo que había al empezar.', { k: 2 }],
            ['Diez entre veinte da 0.5, que es lo mismo que 50 de cada 100.', { k: 3 }],
            ['Otro caso: de 60 a 75 suben 15, más venados que antes.', { a: 60, b: 75 }],
            ['Pero 15 entre 60 es apenas 25 %: creció más en cantidad y menos en porcentaje.', ],
          ], 'Porcentaje de crecimiento: lo que subió dividido entre lo que había al empezar.'),
          xpHaz('dibujo', 'Había 40 ranas. Sube la barra de **después** hasta que el crecimiento sea exactamente del 25 %.', { dib: crece('', 'antes', 'después'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'ranas después' }], metas: { b: 50 }, pista: 'Busca la cuarta parte de lo que había y súmasela.' },
          'La cuarta parte de 40 es 10: con 50 ranas, $10 \\div 40 = 0.25$.')],
      ],
      'Más difícil: comer en dos niveles': [
        ['Lo que no se degrada se acumula',
          simMira('ecosistemas-bio', 'Algunas sustancias, como el mercurio que deja la minería en los ríos, no se degradan ni salen del cuerpo. A eso se le llama **bioacumulación**.', { d: 2, n: 1 }, [
            ['Las algas toman un poco de la sustancia que hay en el agua.'],
            ['Una sardina come muchísimas algas en su vida y se queda con lo de todas.', { n: 2 }],
            ['El bagre come muchas sardinas: junta en su cuerpo lo que ellas juntaron.', { n: 3 }],
            ['Y el águila que come bagres termina con la mayor cantidad en cada kilo.', { n: 4 }],
            ['La energía se perdió en cada paso, pero la sustancia no: se fue concentrando.'],
            ['Por eso el daño aparece primero en lo más alto de la cadena.', { d: 3 }],
          ], 'Bioacumulación: lo que no se degrada ni se bota se concentra más en cada nivel; arriba hay más por kilo.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: bajar por la pirámide',
          simMira('piramide', 'Si dibujas la energía de cada nivel como un piso, sale una **pirámide**. Hagamos una cuenta completa, despacio.', { E: 4000, n: 1 }, [
            ['Los productores de un potrero guardan 4 000 kJ. Es el piso de abajo.'],
            ['Al primer consumidor pasa la décima parte: divide entre 10 y quedan 400.', { n: 2 }],
            ['Otro paso, otra división entre 10: al secundario le llegan 40.', { n: 3 }],
            ['Y al terciario, apenas 4. Tres pasos, tres divisiones.', { n: 4 }],
            ['Antes de dividir, cuenta cuántos pasos hay entre los dos niveles de la pregunta.', { n: 3 }],
          ], 'Cuenta los pasos entre los dos niveles y divide entre 10 una vez por cada paso.'),
          xpHaz('fichas', 'Los productores guardan 7 000 kJ. Pon lo que llega a cada consumidor.', { slots: fila('primario', 'secundario', 'terciario'), fichas: ['7', '70', '700', '3 500', '6 990'], meta: ['700', '70', '7'], alto: 96,
            pista: 'En cada casilla cabe la décima parte de la casilla anterior.' },
          '$7\\,000 \\div 10 = 700$, luego 70 y luego 7.')],
        ['Errores comunes sobre cadenas y pirámides',
          xpMira('dibujo', 'Primer error, muy repetido: creer que al último de la cadena le llega **toda** la energía de las plantas.', { dib: errToda, alto: 180 }, [
            ['Se cree que lo que guardó el pasto llega completo hasta el águila.', { k: 1 }],
            ['No puede ser: cada animal del camino gastó casi todo en vivir.', { k: 2 }],
            ['De 1 000 pasan 100, luego 10 y al tercer consumidor le llega 1.', { k: 3 }],
            ['Por eso hay pocas águilas y muchísimo pasto: arriba casi no queda energía.', { t: 'arriba queda muy poca' }],
          ], 'Al último nivel le llega muy poca energía: por eso los grandes cazadores son escasos.'),
          xpMira('dibujo', 'Segundo error: dibujar la flecha **al revés**, apuntando al que es comido.', { dib: errFlecha, alto: 180 }, [
            ['Se cree que la flecha señala a la víctima, como una lanza.', { k: 1 }],
            ['Pero la flecha no dice quién ataca: dice hacia dónde va la energía.', { k: 2 }],
            ['La energía del grillo termina en la rana: la flecha va del grillo a la rana.', { k: 3 }],
            ['Léela siempre como «es comido por».', { t: 'grillo → rana: «es comido por»' }],
          ], 'La flecha va de la comida hacia quien come, porque muestra el camino de la energía.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Los hongos son el último nivel: solo comen águilas'], ['El calor que pierde un animal vuelve a las plantas'], ['Un animal puede ocupar dos niveles a la vez'], ['Arriba hay menos animales porque son más débiles']],
            pista: 'Recuerda al ratón de la red y lo que comía.' },
          'Quien come de dos niveles ocupa dos niveles. Los hongos reciben de todos y el calor no vuelve.')],
      ],
    },
    practica: {
      'La cadena': ['ecosistemas-flechas'],
      'Paso a paso: armar una cadena y nombrar sus niveles': ['ecosistemas-pisos'],
      'La décima parte': ['ecosistemas-potrero'],
      'De la cadena a la red': ['ecosistemas-quita'],
      'Lo que no se degrada se acumula': ['ecosistemas-mercurio'],
      'Paso a paso: bajar por la pirámide': ['completa-solucion'],
      'Errores comunes sobre cadenas y pirámides': ['caza-error'],
    },
    cierre: 'La energía fluye y pierde cerca del 90 % en cada nivel; la materia circula, y lo que no se degrada se acumula hacia arriba.',
  });
  xpSuma('icf-cn-ecosistemas-1', {
    'De la cadena a la red': [
      simHaz('ecosistemas-red', 'Quita la **especie** que, al faltar, deja más grillos y menos comida para la culebra, sin que cambie el gavilán.',
        { hasta: c => c.e[1] === 1 && c.e[4] === -1 && c.e[5] === 0, sol: { q: 3 },
          predice: { q: 'Si se acaban las ranas, ¿qué les pasa primero a los grillos?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin ranas nadie se come a los grillos: su número sube.' } },
        'Sin ranas suben los grillos y la culebra pierde una de sus comidas.'),
      simHaz('ecosistemas-red', 'Ahora quita la **especie** cuya falta deja con menos comida a la culebra y al gavilán al mismo tiempo.',
        { hasta: c => c.e[4] === -1 && c.e[5] === -1, sol: { q: 2 } },
        'El ratón alimenta a la culebra y al gavilán: sin él bajan los dos, y suben el pasto y los grillos.'),
    ],
    'Lo que no se degrada se acumula': [
      simHaz('ecosistemas-bio', 'Las algas tienen 2 mg en cada kilo. Sube de **nivel** hasta encontrar al primero que pasa de 100 mg en cada kilo.',
        { v: { d: 2, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 3, sol: { n: 3 },
          predice: { q: '¿Quién tendrá más sustancia en cada kilo de su cuerpo?', ops: ['Las algas', 'La sardina', 'El águila'], bien: 2, porque: 'Cada nivel junta lo de todos los que se comió: arriba hay más.' } },
        'El bagre ya tiene 200 mg en cada kilo, cien veces lo de las algas.'),
      simHaz('ecosistemas-bio', 'Mira al águila. Baja la **sustancia de las algas** hasta que el águila no pase de 1 000 mg en cada kilo.',
        { v: { d: 4, n: 4 }, mueve: ['d'], hasta: c => c.mira <= 1000, sol: { d: 1 } },
        'Una diferencia pequeña abajo se multiplica por mil arriba: cuidar el agua protege a toda la cadena.'),
    ],
  });

  // ================================================================================================ lección 2
  // Los mismos átomos en una hoja, en una arepa y en tu cuerpo.
  const BOLAS = [[18, 62, 'C'], [45, 56, 'H'], [72, 64, 'O'], [30, 90, 'O'], [58, 94, 'C'], [76, 98, 'N']], TONO = { C: 'fz', H: 'fc', O: 'ff', N: 'fv' };
  const atomos = (v, K) => [['una hoja', 20], ['una arepa', 125], ['tu cuerpo', 230]].map(([nom, x], i) => paso(K, v, i + 1, K.r(x, 36, 90, 82, 'fn', 12) + K.t(x + 45, 28, nom, 's')
    + BOLAS.map(([bx, by, l]) => K.c(x + bx, by, 9, TONO[l]) + K.t(x + bx, by + 4, l, 's')).join(''))).join('')
    + paso(K, v, 4, K.ar(111, 77, 124, 77, 'la gr') + K.ar(216, 77, 229, 77, 'la gr')) + K.t(95, 142, 'C carbono · H hidrógeno', 's tm') + K.t(250, 142, 'O oxígeno · N nitrógeno', 's tm') + pie(K, v, 168);
  // El agua pasa por dentro de los seres vivos.
  const aguaViva = (v, K) => K.l(14, 150, 326, 150, 'lm') + P('M110 148L96 166M110 148L110 172M110 148L124 166', 'xl lg') + en(110, 98, 3.2, B.arbol())
    + paso(K, v, 1, en(60, 168, 0.6, B.gota()) + en(160, 168, 0.6, B.gota()) + K.ar(70, 168, 92, 166, 'la') + K.ar(150, 168, 128, 166, 'la') + K.t(60, 192, 'agua del suelo', 's ta'))
    + paso(K, v, 2, P('M92 24q6 -6 0 -12M110 22q6 -6 0 -12M128 24q6 -6 0 -12', 'xl la') + K.t(226, 26, 'transpiración: sale vapor', 's ta'))
    + paso(K, v, 3, en(256, 130, 1.2, B.vaca()) + K.ar(216, 168, 238, 152, 'la') + K.t(204, 184, 'bebe', 's ta') + P('M272 106q5 -6 0 -12q-5 -6 0 -12', 'xl la') + K.t(274, 70, 'aliento y sudor', 's ta'))
    + pie(K, v, 206);
  // Fotosíntesis y respiración, una frente a la otra.
  const frente = (v, K) => K.t(170, 20, 'fotosíntesis: toma CO₂', 's to') + en(170, 56, 1.1, B.hoja()) + K.t(170, 104, 'respiración: devuelve CO₂', 's tf') + en(170, 136, 1.3, B.cuy())
    + paso(K, v, 1, K.t(60, 52, 'CO₂ + agua', 's') + K.t(60, 68, '+ luz', 's tg') + K.ar(104, 56, 136, 56, 'lm'))
    + paso(K, v, 2, K.ar(204, 56, 236, 56, 'lm') + K.t(282, 52, 'azúcar', 's to') + K.t(282, 68, '+ oxígeno', 's'))
    + paso(K, v, 3, K.t(60, 132, 'azúcar', 's to') + K.t(60, 148, '+ oxígeno', 's') + K.ar(104, 136, 136, 136, 'lm'))
    + paso(K, v, 4, K.ar(204, 136, 236, 136, 'lm') + K.t(282, 132, 'CO₂ + agua', 's') + K.t(282, 148, '+ energía', 's tf')) + pie(K, v, 180);
  // Dónde queda guardado el carbono, y qué pasa al quemarlo.
  const guardado = (v, K) => K.r(118, 10, 104, 30, 'fc', 14) + K.t(170, 30, 'aire: CO₂', 's') + K.l(14, 112, 326, 112, 'lm')
    + paso(K, v, 1, en(64, 84, 1.7, B.arbol()) + K.t(64, 130, 'madera: décadas', 's'))
    + paso(K, v, 2, en(150, 106, 0.5, B.hoja()) + en(176, 108, 0.5, B.hoja()) + en(196, 106, 0.4, B.hoja()) + K.t(170, 130, 'suelo: años', 's'))
    + paso(K, v, 3, K.r(216, 138, 116, 30, 'fz', 6) + K.t(274, 158, 'carbón y petróleo', 's') + K.t(274, 184, 'millones de años', 's tm'))
    + paso(K, v, 4, en(280, 96, 1, B.fuego()) + K.ar(272, 74, 226, 40, 'lf gr') + K.t(302, 60, 'quemar', 's tf')) + pie(K, v, 204);
  // La raíz del fríjol y las bacterias que fijan el nitrógeno.
  const nodulos = (v, K) => en(90, 62, 1.8, B.mata()) + K.l(14, 100, 200, 100, 'lm') + P('M90 98Q88 120 76 140M90 104Q100 124 112 138M84 122Q70 126 62 134', 'xl lg gr')
    + K.c(80, 128, 5, 'fv') + K.c(104, 128, 5, 'fv') + K.c(66, 131, 4, 'fv') + K.t(90, 162, 'nódulos de la raíz', 's')
    + paso(K, v, 1, K.t(250, 20, 'aire: 78 % es nitrógeno', 's ta') + K.ar(196, 28, 132, 44, 'ls d') + K.t(178, 62, 'no lo puede usar', 's tf'))
    + paso(K, v, 2, K.l(109, 128, 222, 116, 'ls d') + K.c(264, 122, 42, 'fc') + en(252, 108, 1, B.bacteria()) + en(276, 126, 1, B.bacteria()) + en(250, 140, 1, B.bacteria()) + K.t(264, 180, 'bacterias fijadoras', 's'))
    + paso(K, v, 3, K.ar(264, 30, 264, 76, 'la gr') + K.t(300, 56, 'lo fijan', 's ta'))
    + paso(K, v, 4, K.ar(222, 112, 126, 98, 'lo gr') + K.t(176, 88, 'se lo dan a la mata', 's to')) + pie(K, v, 202);
  // Una prueba justa con tres materas. v.w: agua de la matera B; v.plan: todavía no han crecido.
  const prueba = (v, K) => {
    const k = v.k || 0, fin = k >= 3 && !v.plan, w = Math.round(v.w ?? 200);
    return [['A', 'sin abono', 1.2, 200, '12 cm'], ['B', 'con compost', 2, w, '20 cm'], ['C', 'abono químico', 2.2, 200, '22 cm']].map(([l, ab, s, agua, alt], i) => {
      const x = 70 + i * 100, e = fin ? s : 1.2;
      return paso(K, v, 1, en(x, 118 - 14 * e, e, B.mata()) + K.p([[x - 20, 118], [x + 20, 118], [x + 15, 140], [x - 15, 140]], 'fg') + K.t(x, 134, l, 's'))
        + paso(K, v, 2, K.t(x, 156, ab, 's tf')) + (fin ? K.t(x, 112 - 35 * e, alt, 's') : '') + paso(K, v, 4, K.t(x, 172, `${agua} mL de agua`, `s${agua === 200 ? ' ta' : ' tf'}`));
    }).join('') + paso(K, v, 5, K.r(34, 30, 72, 114, 'fn d', 10)) + pie(K, v, 16);
  };
  // La pila de compost: lo que falta no se destruyó, salió como gas. v.ini al empezar, v.q lo que queda, v.g el gas.
  const pila = (v, K) => {
    const ini = v.ini || 25, q = v.q || 16, g = Math.round(v.g ?? ini - q);
    let h = P('M20 130Q40 56 90 56Q140 56 160 130Z', 'xf fg') + K.t(90, 150, `al empezar: ${ini} kg`, 's');
    h += paso(K, v, 2, K.ar(166, 106, 194, 106, 'lm') + P('M200 130Q215 84 260 84Q305 84 320 130Z', 'xf fg') + K.t(260, 150, `quedan ${q} kg`, 's'));
    h += paso(K, v, 3, P('M240 78q5 -6 0 -12M280 78q5 -6 0 -12', 'xl lf') + en(258, 40, 1.7, B.nube({ vapor: true })) + K.t(262, 46, `${g} kg`, 's') + K.t(176, 30, 'CO₂ y vapor', 's tf'));
    return h + (v.suma ? K.t(170, 174, `${q} + ${g} = ${q + g} kg`, q + g === ini ? 'to' : 'tf') : '');
  };
  const errSauce = cree(K => en(87, 80, 1.5, B.mata()) + K.p([[67, 102], [107, 102], [102, 124], [72, 124]], 'fg') + K.ar(87, 122, 87, 104, 'lf gr') + K.t(87, 142, 'masa: de la tierra', 's tf'),
    K => en(253, 80, 1.5, B.mata()) + K.p([[233, 102], [273, 102], [268, 124], [238, 124]], 'fg') + K.ar(196, 46, 232, 68, 'lo gr') + K.t(194, 40, 'CO₂', 's') + K.ar(318, 62, 276, 76, 'la gr') + K.t(314, 54, 'agua', 's ta') + K.t(253, 142, 'masa: del aire y el agua', 's to'));

  xpDetalla('icf-cn-ecosistemas-2', {
    antes: [
      ['Desde cero: de qué está hecho lo vivo',
        xpMira('dibujo', 'Ya viste que la energía pasa por la cadena y se va como calor. Ahora la otra pregunta: ¿de qué están **hechos** los cuerpos?', { dib: atomos, alto: 176 }, [
          ['Todo cuerpo está hecho de piezas diminutas llamadas átomos. Hay de varias clases.'],
          ['En una hoja abundan cuatro clases: carbono, hidrógeno, oxígeno y nitrógeno.', { k: 1 }],
          ['Una arepa, que viene del maíz, está hecha de las mismas cuatro.', { k: 2 }],
          ['Y tu cuerpo también: tomaste esos átomos de lo que comes, bebes y respiras.', { k: 3 }],
          ['Los átomos no se gastan ni salen de la nada: solo pasan de un lugar a otro.', { k: 4 }],
          ['A ese ir y venir de los átomos entre el aire, el suelo y los seres vivos se le llama ciclo.', { t: 'los mismos átomos, en otro lugar' }],
        ], 'La materia está hecha de átomos. No se crean ni se destruyen: pasan de un cuerpo a otro y dan vueltas en ciclos.'),
        xpHaz('hoja', 'Te comes un mango. Toca lo que pasa con sus **átomos**.', { modo: 'toca', meta: [1], paras: [['Se destruyen cuando los digieres'], ['Pasan a ser parte de tu cuerpo o salen de él'], ['Se vuelven energía y desaparecen']],
          pista: 'Un átomo no se gasta: piensa a dónde puede haber ido.' },
        'Los átomos del mango siguen existiendo: unos quedan en tu cuerpo y otros salen en el aliento, el sudor o el excremento.')],
    ],
    luego: {
      'Desde cero: la materia da vueltas': [
        ['El agua pasa por los seres vivos',
          xpMira('dibujo', 'El ciclo del agua no pasa solo por mares y nubes. Una parte del camino va **por dentro** de plantas y animales.', { dib: aguaViva, alto: 212 }, [
            ['Mira este árbol: por debajo del suelo tiene raíces.'],
            ['La raíz toma agua del suelo y el tronco la sube hasta las hojas.', { k: 1 }],
            ['Por las hojas sale como vapor. A eso se le llama transpiración.', { k: 2 }],
            ['Los animales beben agua y la devuelven en el sudor, la orina y el aliento.', { k: 3 }],
            ['Un árbol grande puede soltar al aire más de cien litros de agua en un día.', { t: 'más de 100 litros en un día' }],
            ['Por eso sobre las selvas se forman tantas nubes: el bosque ayuda a que llueva.', { t: 'el bosque ayuda a que llueva' }],
          ], 'Transpiración: el agua que las plantas toman por la raíz y sueltan como vapor por las hojas.'),
          xpHaz('hoja', 'Se tala una selva entera y queda pasto corto. Toca lo que más probablemente pasa con el **vapor de agua** del aire.', { modo: 'toca', meta: [0],
            paras: [['Hay menos, porque ya no transpiran tantos árboles'], ['Hay más, porque el suelo queda destapado'], ['Queda igual: el vapor solo sale del mar']], pista: 'Piensa cuánta agua soltaba cada árbol por sus hojas.' },
          'Menos árboles, menos transpiración: el aire recibe menos vapor y tiende a llover menos.')],
      ],
      'El carbono': [
        ['Fotosíntesis y respiración, frente a frente',
          xpMira('dibujo', 'En «Dentro de la Célula» viste estos dos procesos. Ponlos **uno frente al otro** y fíjate en qué entra y qué sale.', { dib: frente, alto: 188 }, [
            ['Arriba, una hoja. Abajo, un cuy. Cada uno hace un proceso distinto con el carbono.'],
            ['La fotosíntesis toma CO₂ del aire, agua y luz.', { k: 1 }],
            ['Y entrega azúcar y oxígeno. El carbono del aire quedó dentro del azúcar.', { k: 2 }],
            ['La respiración hace el camino contrario: gasta azúcar y oxígeno.', { k: 3 }],
            ['Y devuelve CO₂ y agua, además de la energía que el cuerpo necesita.', { k: 4 }],
            ['Todos los seres vivos respiran. Solo plantas, algas y algunas bacterias hacen fotosíntesis.', { t: 'una deshace lo que la otra hace' }],
          ], 'Fotosíntesis: saca CO₂ del aire y lo guarda en azúcar. Respiración: gasta el azúcar y devuelve CO₂.'),
          xpHaz('fichas', 'Pon el proceso que **toma** CO₂ del aire y el que lo **devuelve**.', { slots: fila('lo toma del aire', 'lo devuelve al aire'), fichas: ['respiración', 'fotosíntesis', 'evaporación', 'lluvia'], meta: ['fotosíntesis', 'respiración'], alto: 96,
            pista: 'Uno fabrica azúcar con ese gas; el otro lo suelta al gastarla.' },
          'La fotosíntesis lo toma y la respiración lo devuelve. Evaporación y lluvia son del ciclo del agua.')],
        ['Paso a paso: el viaje de un átomo de carbono',
          simMira('ecosistemas-carbono', 'Sigamos a **un solo átomo de carbono**, marcado con una C. Hoy está en el aire, dentro de una molécula de CO₂.', { l: 0 }, [
            ['Empieza en el aire. De ahí solo hay un camino de salida: la fotosíntesis.'],
            ['Una mata de pasto lo atrapa y lo deja dentro de un azúcar.', { l: 1 }],
            ['Desde el pasto tiene tres salidas: volver al aire, ser comido o caer con una hoja.'],
            ['Un cuy se come el pasto: ahora el átomo hace parte del cuerpo del cuy.', { l: 2 }],
            ['Cuando el cuy deja excremento o muere, el átomo llega al suelo.', { l: 3 }],
            ['Allí hongos y bacterias lo usan, respiran, y el átomo vuelve al aire como CO₂.', { l: 0 }],
          ], 'Un átomo de carbono entra a lo vivo por la fotosíntesis y vuelve al aire por la respiración de alguien.')],
        ['El carbono guardado',
          xpMira('dibujo', 'No todo el carbono vuelve pronto al aire. Una parte queda **guardada** por mucho tiempo, y eso cambia cuánto CO₂ hay arriba.', { dib: guardado, alto: 210 }, [
            ['Un árbol guarda carbono en su madera durante décadas.', { k: 1 }],
            ['Las hojas y raíces que caen lo dejan en el suelo por años.', { k: 2 }],
            ['Hace millones de años, restos de seres vivos quedaron enterrados y se volvieron carbón y petróleo.', { k: 3 }],
            ['Al quemarlos, ese carbono vuelve al aire en poco tiempo.', { k: 4 }],
            ['Sale mucho más rápido de lo que las plantas alcanzan a retirarlo.', { t: 'sale más rápido de lo que entra' }],
            ['Por eso aumenta el CO₂ del aire, un gas que retiene el calor del planeta.', { t: 'más CO₂ en el aire: más calor' }],
          ], 'Madera, suelo y combustibles guardan carbono. Quemar lo devuelve al aire mucho más rápido de lo que la fotosíntesis lo retira.'),
          xpHaz('hoja', 'Toca lo que devuelve carbono al aire **más rápido**.', { modo: 'toca', meta: [1], paras: [['Un bosque joven que crece'], ['Un incendio en ese bosque'], ['Las hojas que se pudren poco a poco']],
            pista: 'Compara cuánto se demora cada uno en soltar lo que tenía guardado.' },
          'El fuego suelta en horas el carbono que el bosque tardó décadas en guardar.')],
      ],
      'El nitrógeno': [
        ['Bacterias que fijan el nitrógeno',
          xpMira('dibujo', 'Miremos de cerca la raíz de una mata de fríjol. Allí está la puerta por donde el **nitrógeno** del aire entra a los seres vivos.', { dib: nodulos, alto: 208 }, [
            ['El nitrógeno hace falta para fabricar proteínas, de las que están hechos hojas y músculos.'],
            ['El aire tiene muchísimo: 78 de cada 100 partes. Pero la planta no puede tomarlo de ahí.', { k: 1 }],
            ['En las raíces del fríjol, la arveja y el trébol hay bolitas llamadas nódulos, llenas de bacterias.', { k: 2 }],
            ['Esas bacterias atrapan el nitrógeno del aire y lo dejan en una forma útil. Eso es fijarlo.', { k: 3 }],
            ['La mata lo recibe y a cambio les da azúcar. Ganan las dos.', { k: 4 }],
            ['Cuando plantas y animales mueren, los descomponedores devuelven ese nitrógeno al suelo.', { t: 'los restos lo devuelven al suelo' }],
          ], 'Bacterias fijadoras: viven en los nódulos de las leguminosas y vuelven útil el nitrógeno del aire.'),
          xpHaz('fichas', 'Ordena el camino de un átomo de **nitrógeno** hasta llegar a una vaca.', { slots: fila('1.º', '2.º', '3.º', '4.º'), fichas: ['trébol', 'vaca', 'aire', 'bacterias', 'sol'], meta: ['aire', 'bacterias', 'trébol', 'vaca'], alto: 96,
            pista: 'La planta no puede tomarlo sola: alguien tiene que prepararlo antes.' },
          'Aire, bacterias del nódulo, trébol y vaca. El sol da energía, pero no nitrógeno.')],
      ],
      'Más difícil: la planta hace las dos cosas': [
        ['Una prueba justa: control y variables',
          xpMira('dibujo', 'Para saber si el **compost** hace crecer más una mata, no basta con echarlo y mirar. Hay que armar una prueba justa.', { dib: prueba, alto: 182 }, [
            ['Se siembran tres matas iguales en tres materas iguales.', { k: 1 }],
            ['Lo único que se cambia a propósito es el abono. Es la variable que tú manejas.', { k: 2, t: 'se cambia: el abono' }],
            ['Lo que se mide al final es la altura. Es la variable que responde.', { k: 3, t: 'se mide: la altura' }],
            ['Todo lo demás se deja igual: agua, luz, matera y tierra. Son las constantes.', { k: 4, t: 'se deja igual: agua, luz y tierra' }],
            ['La matera sin abono es el control: muestra qué pasa cuando no se hace nada.', { k: 5, t: 'control: la que no recibe abono' }],
            ['Si la del compost supera al control y solo cambió el abono, la causa fue el compost.', { t: 'solo así se sabe la causa' }],
          ], 'Se cambia una sola variable, se mide otra y lo demás se deja igual. El control es el grupo sin tratamiento.'),
          xpHaz('dibujo', 'Alguien regó la matera B con 350 mL y las otras con 200. Ajusta el **agua de B** para que la prueba sea justa.', { dib: prueba, v: { k: 4, plan: 1, w: 350 }, alto: 232,
            manijas: [{ k: 'w', min: 50, max: 400, paso: 50, et: 'agua para la matera B (mL)' }], metas: { w: 200 },
            dice: v => (v.w === 200 ? 'Ahora solo cambia el abono: lo que pase con la altura se le puede atribuir.' : 'B recibe otra cantidad de agua: si crece distinto, no sabrás si fue el abono o el agua.'),
            pista: 'Entre una matera y otra solo puede cambiar lo que se quiere poner a prueba.' },
          'Con la misma agua en las tres, la única diferencia es el abono: esa es una prueba justa.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuánto más creció, en porcentaje',
          xpMira('dibujo', 'Con los resultados de una prueba se pregunta **cuánto más** creció una mata que otra. Se compara contra la de referencia.', { dib: crece('cm', 'sin abono', 'con compost'), v: { a: 80, b: 100 }, alto: 212 }, [
            ['La mata sin abono midió 80 cm y la del compost 100. Primero resta: la diferencia es 20.', { k: 1 }],
            ['Divide esa diferencia entre la altura de la mata de referencia, la de 80.', { k: 2 }],
            ['Veinte entre ochenta da 0.25: la del compost creció 25 % más.', { k: 3 }],
            ['Otro par: 50 y 60. La diferencia es 10, y diez entre cincuenta da 0.2: un 20 % más.', { a: 50, b: 60 }],
            ['Ojo: siempre se divide entre la de referencia, no entre la más alta.'],
          ], 'Cuánto más, en porcentaje: la diferencia dividida entre el valor de referencia.'),
          xpHaz('dibujo', 'La mata A mide 40 cm. Sube la **mata B** hasta que sea exactamente 50 % más alta que A.', { dib: crece('cm', 'mata A', 'mata B'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'altura de la mata B (cm)' }], metas: { b: 60 }, pista: 'Busca la mitad de la altura de A y súmasela.' },
          'La mitad de 40 es 20: con 60 cm, $20 \\div 40 = 0.5$, o sea 50 % más.')],
        ['Errores comunes sobre los ciclos',
          xpMira('dibujo', 'Primer error: creer que una planta fabrica su cuerpo **con la tierra** de la matera.', { dib: errSauce, alto: 180 }, [
            ['Se cree que la mata se come la tierra y de ahí saca su tronco y sus hojas.', { k: 1 }],
            ['Hace siglos, alguien sembró un sauce en una matera y por cinco años solo le echó agua.', { k: 2 }],
            ['El árbol ganó cerca de 74 kilos y la tierra perdió apenas 57 gramos.', { t: 'árbol: +74 kg · tierra: −57 g' }],
            ['La madera se fabrica con el CO₂ del aire y con agua: eso es la fotosíntesis.', { k: 3 }],
            ['De la tierra toma poco: agua y sales, como las que traen el nitrógeno.', { t: 'de la tierra: agua y sales' }],
          ], 'Casi toda la masa de una planta viene del CO₂ del aire y del agua, no de la tierra.'),
          xpMira('dibujo', 'Segundo error: creer que lo que se pudre **desaparece**. Pesemos una pila de compost antes y después.', { dib: pila, alto: 184 }, [
            ['La pila de cáscaras y hojas pesa 25 kilos al empezar.', { k: 1 }],
            ['Semanas después pesa 16. Se cree que los 9 kilos que faltan se destruyeron.', { k: 2 }],
            ['No: hongos y bacterias respiraron, y esos 9 kilos salieron como CO₂ y vapor de agua.', { k: 3 }],
            ['Si pudieras pesar también esos gases, la suma daría los mismos 25.', { suma: 1 }],
          ], 'Lo que se descompone no se destruye: una parte sale al aire como CO₂ y vapor, y la masa total se conserva.'),
          xpHaz('dibujo', 'Otra pila pesaba 35 kg y quedó en 23. Ajusta el **gas que salió** para que no falte ni sobre materia.', { dib: pila, v: { ini: 35, q: 23, g: 4, k: 3, suma: 1 }, alto: 232,
            manijas: [{ k: 'g', min: 0, max: 20, paso: 1, et: 'CO₂ y vapor que salieron (kg)' }], metas: { g: 12 }, pista: 'Lo que queda más lo que salió tiene que dar lo que había.' },
          '$35 - 23 = 12$ kg salieron al aire: la materia cambió de lugar, no se destruyó.')],
      ],
    },
    practica: {
      'Paso a paso: el viaje de un átomo de carbono': ['ecosistemas-atomo'],
      'Bacterias que fijan el nitrógeno': ['ecosistemas-rotacion'],
      'Demasiado': ['ecosistemas-laguna-verde'],
      'Más difícil: la planta hace las dos cosas': ['ecosistemas-terrario'],
      'Una prueba justa: control y variables': ['ecosistemas-camas'],
      'Paso a paso: cuánto más creció, en porcentaje': ['completa-solucion'],
      'Errores comunes sobre los ciclos': ['caza-error'],
    },
    cierre: 'Los átomos no se crean ni se destruyen: agua, carbono y nitrógeno circulan, y una prueba justa cambia una sola cosa.',
  });
  xpSuma('icf-cn-ecosistemas-2', {
    'Paso a paso: el viaje de un átomo de carbono': [
      simHaz('ecosistemas-carbono', 'El átomo está en el aire. Llévalo al único **lugar** al que puede pasar directamente desde ahí.',
        { hasta: (c, v) => v.l === 1, sol: { l: 1 },
          predice: { q: '¿Qué proceso saca carbono del aire?', ops: ['La respiración', 'La fotosíntesis', 'La descomposición'], bien: 1, porque: 'Solo la fotosíntesis toma CO₂ del aire; las otras dos lo devuelven.' } },
        'Del aire solo se sale por la fotosíntesis: por eso las plantas son la puerta de entrada del carbono.'),
      simHaz('ecosistemas-carbono', 'Ahora deja el **átomo** en el lugar del que solo sale cuando hongos y bacterias respiran.',
        { v: { l: 1 }, hasta: (c, v) => v.l === 3, sol: { l: 3 } },
        'Del suelo vuelve al aire gracias a los descomponedores: sin ellos, el carbono se quedaría en los restos.'),
    ],
  });

  // ================================================================================================ lección 3
  // Un árbol y sus vecinos: varias relaciones a la vez.
  const vecinos = (v, K) => K.l(14, 148, 326, 148, 'lm') + en(170, 96, 3.2, B.arbol())
    + paso(K, v, 1, en(170, 44, 0.6, B.ave()) + K.t(256, 40, 'un ave anida', 's'))
    + paso(K, v, 2, en(96, 128, 1, B.flor()) + en(70, 104, 0.9, B.abeja()) + K.t(62, 84, 'una abeja visita', 's'))
    + paso(K, v, 3, en(250, 138, 0.9, B.culebra()) + en(304, 136, 0.6, B.rana()) + K.t(280, 116, 'una culebra caza', 's'))
    + paso(K, v, 4, K.t(170, 168, '+ le va mejor   − le va peor', 's ta') + K.t(170, 186, '0 le da igual', 's ta'));
  // Tres relaciones de vivir pegados.
  const tres = (v, K) => paso(K, v, 1, en(46, 62, 1.5, B.arbol()) + en(86, 72, 1, B.hormiga()) + K.t(60, 106, 'yarumo y hormigas', 's') + K.t(60, 128, '+  +', 'to') + K.t(60, 148, 'mutualismo', 's to'))
    + paso(K, v, 2, en(160, 70, 1.1, B.vaca()) + en(200, 62, 0.7, B.garza()) + K.t(172, 106, 'garcita y vaca', 's') + K.t(172, 128, '+  0', 'ta') + K.t(172, 148, 'comensalismo', 's ta'))
    + paso(K, v, 3, en(268, 70, 1.1, B.vaca()) + en(308, 58, 0.8, B.garrapata()) + K.t(282, 106, 'garrapata y res', 's') + K.t(282, 128, '+  −', 'tf') + K.t(282, 148, 'parasitismo', 's tf')) + pie(K, v, 174);
  // Competencia y depredación.
  const dos = (v, K) => K.l(170, 20, 170, 160, 'ls d')
    + paso(K, v, 1, en(46, 52, 0.85, B.ave('fz')) + en(134, 52, 0.85, B.ave('fg')) + en(90, 82, 0.8, B.raton()) + K.t(88, 112, 'gavilán, lechuza y ratón', 's') + K.t(88, 134, '−  −', 'tf') + K.t(88, 154, 'competencia', 's tf'))
    + paso(K, v, 2, en(222, 66, 1, B.culebra()) + en(292, 64, 0.9, B.rana()) + K.t(254, 112, 'culebra y rana', 's') + K.t(254, 134, '+  −', 'ta') + K.t(254, 154, 'depredación', 's ta')) + pie(K, v, 180);
  // Dos seres y lo que le pasa a cada uno: v.a y v.b valen −1, 0 o 1.
  const REL = { '1,1': 'mutualismo', '1,0': 'comensalismo', '0,1': 'comensalismo', '1,-1': 'parasitismo o depredación', '-1,1': 'parasitismo o depredación', '-1,-1': 'competencia',
    '0,0': 'no se afectan', '0,-1': 'uno pierde, al otro le da igual', '-1,0': 'uno pierde, al otro le da igual' };
  const signos = (nomA, figA, nomB, figB) => (v, K) => {
    const a = Math.round(v.a), b = Math.round(v.b), s = x => ['−', '0', '+'][x + 1], w = x => ['pierde', 'le da igual', 'gana'][x + 1], c = x => ['tf', 'tm', 'to'][x + 1];
    return K.t(170, 18, REL[`${a},${b}`], 'ta') + K.l(136, 62, 204, 62, 'lm') + en(90, 62, 1.5, figA()) + en(250, 62, 1.5, figB()) + K.t(90, 100, nomA, 's') + K.t(250, 100, nomB, 's')
      + K.t(90, 132, s(a), `B ${c(a)}`) + K.t(250, 132, s(b), `B ${c(b)}`) + K.t(90, 148, w(a), 's tm') + K.t(250, 148, w(b), 's tm');
  };
  const sig = (texto, nomA, figA, nomB, figB, metas, pista, idea) => xpHaz('dibujo', texto, { dib: signos(nomA, figA, nomB, figB), v: { a: 0, b: 0 }, alto: 250,
    manijas: [{ k: 'a', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomA}`, rot: v => ['−', '0', '+'][v.a + 1] }, { k: 'b', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomB}`, rot: v => ['−', '0', '+'][v.b + 1] }], metas, pista }, idea);
  // Una población que crece hasta su tope. v.a: el año.
  const TOPE = [10, 18, 31, 48, 66, 80, 90, 95, 98, 99, 100, 100, 100];
  const ejes = (K, rot) => {
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, 25, 324, 25, 'ls d') + K.t(320, 20, rot, 's tm', 'end');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 4, 8, 12]) h += K.t(44 + t * 23, 155, t, 's tm');
    return h;
  };
  const tope = (v, K) => {
    const a = Math.round(v.a || 0), X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
    return ejes(K, 'capacidad de carga: 100') + en(292, 112, 1, B.chiguiro()) + K.pl(TOPE.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.c(X(a), Y(TOPE[a]), 5, 'fA')
      + K.t(184, 176, `año ${a}: ${TOPE[a]} chigüiros`, 's ta');
  };
  // Una invasora que crece mientras caen las de aquí. v.a: el año (0 a 8).
  const LEON = [4, 7, 14, 24, 40, 60, 78, 87, 90], LOCAL = LEON.map(x => Math.round(80 - 0.72 * x));
  const invade = (v, K) => {
    const a = Math.min(8, Math.round(v.a || 0)), X = t => 44 + t * 34.5, Y = q => 140 - q * 1.15;
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + en(84, 94, 0.9, B.pez('ff')) + P('M78 82L76 70M84 82L85 69M90 83L94 72', 'xl lf');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 2, 4, 6, 8]) h += K.t(X(t), 155, t, 's tm');
    h += K.pl(LOCAL.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(LEON.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'lf gr') + K.c(X(a), Y(LOCAL[a]), 5, 'fA') + K.c(X(a), Y(LEON[a]), 5, 'fF');
    return h + K.t(44, 176, `pez león: ${LEON[a]}`, 's tf', 'start') + K.t(184, 176, `año ${a}`, 's tm') + K.t(324, 176, `locales: ${LOCAL[a]}`, 's ta', 'end');
  };
  // Cuántos caben: 3 chigüiros por hectárea. v.h hectáreas; v.hay los que se contaron.
  const caben = (v, K) => {
    const h0 = Math.max(1, Math.round(v.h || 1));
    let h = K.t(170, 22, `${h0} ha × 3 = ${h0 * 3} chigüiros`, 'ta');
    for (let i = 0; i < 12; i++) {
      const x = 50 + (i % 6) * 40, y = 36 + Math.floor(i / 6) * 40;
      h += K.r(x + 2, y + 2, 36, 36, i < h0 ? 'fo' : 'fn d', 5);
      if (i < h0) h += K.c(x + 12, y + 14, 3.4, 'fG') + K.c(x + 27, y + 14, 3.4, 'fG') + K.c(x + 20, y + 27, 3.4, 'fG');
    }
    const hay = Math.round(v.hay || 0);
    return h + (hay ? K.t(170, 142, `hay ${hay}: sobran ${hay - h0 * 3}`, 'tf') : '');
  };
  const errEncima = cree(K => en(87, 86, 2.3, B.arbol()) + P('M70 82q-3 10 0 20M80 86q3 10 0 18M100 84q-3 12 0 22', 'xl lm') + K.t(87, 144, '«le chupa la savia»', 's tf'),
    K => en(253, 86, 2.3, B.arbol()) + P('M236 82q-3 10 0 20M246 86q3 10 0 18M266 84q-3 12 0 22', 'xl lm') + en(306, 44, 0.5, B.nube()) + K.ar(298, 54, 272, 78, 'la') + K.t(253, 144, 'solo se apoya en él', 's to'));

  xpDetalla('icf-cn-ecosistemas-3', {
    antes: [
      ['Desde cero: nadie vive solo',
        xpMira('dibujo', 'En la lección de cadenas viste una manera de relacionarse: comerse a otro. Hay más. Mira un solo **árbol** de un parque.', { dib: vecinos, alto: 196 }, [
          ['Un ave arma su nido entre las ramas.', { k: 1 }],
          ['Una abeja visita las flores que crecen a su sombra.', { k: 2 }],
          ['Y entre las raíces, una culebra espera a una rana.', { k: 3 }],
          ['Cada pareja es una relación distinta. A todas se les llama relaciones entre especies.'],
          ['Para entenderlas basta una pregunta: ¿a cada uno le va mejor, peor o igual?', { k: 4 }],
          ['Se anota con signos: más si gana, menos si pierde y cero si le da igual.'],
        ], 'Una relación entre especies se entiende mirando qué le pasa a cada una: gana (+), pierde (−) o le da igual (0).'),
        xpHaz('hoja', 'Un ave hace su nido en un árbol y al árbol no le pasa nada. Toca los **signos** de esa relación.', { modo: 'toca', meta: [1], paras: [['Ave +, árbol +'], ['Ave +, árbol 0'], ['Ave +, árbol −']],
          pista: 'Pregunta por separado qué gana el ave y qué gana o pierde el árbol.' },
        'El ave gana un lugar seguro y al árbol le da igual: más y cero.')],
    ],
    luego: {
      'Quién gana y quién pierde': [
        ['Vivir pegados: tres relaciones de cerca',
          xpMira('dibujo', 'Tres relaciones se parecen porque los dos viven **muy juntos**. Lo que cambia es qué le pasa a cada uno. Van tres casos de Colombia.', { dib: tres, alto: 182 }, [
            ['Las hormigas viven dentro del tronco hueco del yarumo y lo defienden de quien se lo quiera comer.', { k: 1 }],
            ['El árbol les da casa y comida; ellas lo protegen. Ganan los dos: mutualismo.', { t: 'ganan los dos' }],
            ['La garcita del ganado come los insectos que la vaca espanta al caminar.', { k: 2 }],
            ['La garcita gana y a la vaca le da igual: comensalismo.', { t: 'una gana, a la otra le da igual' }],
            ['La garrapata chupa sangre de la res: una gana y la otra pierde. Es parasitismo.', { k: 3 }],
            ['El parásito vive a costa del otro, pero casi nunca lo mata: lo necesita vivo.', { t: 'una gana, la otra pierde' }],
          ], 'Mutualismo: + y +. Comensalismo: + y 0. Parasitismo: + y −, sin matar a quien lo sostiene.'),
          sig('Una rémora viaja pegada a un tiburón y come lo que a él le sobra; al tiburón le da igual. Pon lo que le pasa a **cada uno**.', 'la rémora', () => B.pez('fa'), 'el tiburón', () => B.pez('fz'), { a: 1, b: 0 },
            'Uno consigue comida y transporte; el otro ni se entera.', 'La rémora gana y el tiburón ni gana ni pierde: comensalismo.'),
          sig('Una lombriz vive en el intestino de un niño y le quita parte de lo que come. Pon lo que le pasa a **cada uno**.', 'la lombriz', () => B.lombriz(), 'el niño', () => B.persona(), { a: 1, b: -1 },
            'Uno se alimenta gracias al otro, y el otro queda con menos.', 'La lombriz gana y el niño pierde, sin que ella lo mate: parasitismo.')],
        ['Usar lo mismo o comerse: competencia y depredación',
          xpMira('dibujo', 'Faltan dos relaciones en las que **no** hace falta vivir pegados: en una se necesita lo mismo y en la otra uno se come al otro.', { dib: dos, alto: 188 }, [
            ['El gavilán caza de día y la lechuza de noche, pero los dos comen los mismos ratones.', { k: 1 }],
            ['Lo que atrapa uno ya no lo come el otro: los dos pierden. Es competencia.', { t: 'a cada uno le toca menos' }],
            ['Competir no es pelear: basta con necesitar lo mismo cuando no alcanza para todos.', { t: 'competir no es pelear' }],
            ['La culebra mata a la rana y se la come: una gana y la otra pierde. Es depredación.', { k: 2 }],
            ['En el parasitismo también uno gana y otro pierde, pero el parásito no mata a su víctima.', { t: 'el depredador mata; el parásito no' }],
          ], 'Competencia: − y −, por usar lo mismo. Depredación: + y −, y el depredador mata a su presa.'),
          sig('Dos matas crecen tan juntas que a ninguna le llega suficiente luz. Pon lo que le pasa a **cada una**.', 'una mata', () => B.mata(), 'la otra mata', () => B.mata(), { a: -1, b: -1 },
            'Las dos necesitan lo mismo y no alcanza para ambas.', 'Las dos pierden por usar la misma luz: competencia, aunque no se toquen.')],
      ],
      'Suben y bajan': [
        ['Paso a paso: leer las dos curvas',
          simMira('ecosistemas-presa', 'En esta gráfica van juntas dos poblaciones de una reserva. Aprendamos a **leerla** año por año.', { d: 4, a: 0 }, [
            ['La línea que empieza arriba son los ratones; la que empieza abajo, los gavilanes.'],
            ['Con pocos gavilanes, los ratones crecen: en el año 3 llegan a su punto más alto.', { a: 3 }],
            ['Con tanta comida, los gavilanes sacan adelante más crías y empiezan a subir.', { a: 5 }],
            ['Los gavilanes llegan a su pico en el año 8, cinco años después que los ratones.', { a: 8 }],
            ['Para entonces quedan pocos ratones, y los gavilanes empiezan a bajar por hambre.', { a: 10 }],
            ['Con menos gavilanes, los ratones vuelven a subir y el ciclo se repite.', { a: 12 }],
          ], 'El depredador sigue a la presa con retraso: primero sube la comida y después quien se la come.')],
      ],
      'El límite': [
        ['Por qué una población deja de crecer',
          xpMira('dibujo', 'Ninguna población crece para siempre. Soltemos 10 **chigüiros** en una sabana con pasto y agua, y contémoslos cada año.', { dib: tope, v: { a: 0 }, alto: 184 }, [
            ['Al principio hay comida para todos: cada año nacen más de los que mueren.', { a: 3 }],
            ['Entre más hay, más crías nacen: la curva se empina.', { a: 6 }],
            ['Pero el pasto, el agua y el espacio empiezan a no alcanzar. Nacen menos y mueren más.', { a: 9 }],
            ['La población se queda cerca de un número y ya no sube.', { a: 12 }],
            ['Ese número es la capacidad de carga: lo máximo que el lugar sostiene por mucho tiempo.'],
          ], 'Capacidad de carga: lo máximo que un lugar sostiene. La fijan la comida, el agua y el espacio.'),
          xpHaz('dibujo', 'Vuelve a empezar y avanza los **años** hasta el primero en que la población ya llegó a su tope.', { dib: tope, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 12, paso: 1, et: 'año' }], metas: { a: 10 }, pista: 'Busca el primer año en que el número ya es igual al de la línea punteada.' },
          'En el año 10 llegan a 100 y de ahí no pasan: se acabó lo que el lugar puede dar.')],
        ['Una especie que llega de fuera',
          xpMira('dibujo', 'Una **especie invasora** es la que llega de otro lugar, casi siempre llevada por personas, y se multiplica sin control.', { dib: invade, v: { a: 0 }, alto: 184 }, [
            ['El pez león vivía en otros mares. Alguien lo soltó en el Caribe y hoy está en los arrecifes de Colombia.'],
            ['Aquí ningún animal lo reconoce como comida: no tiene depredadores que lo frenen.', { a: 2 }],
            ['Come peces pequeños sin parar, y los peces locales no saben huir de él.', { a: 5 }],
            ['Él se multiplica y los de aquí caen: los desplaza.', { a: 8 }],
            ['Pasó igual con los hipopótamos del río Magdalena: de 4 animales a más de 160.'],
            ['Invasora no es cualquier forastera: es la que crece sin freno y daña a las de aquí.'],
          ], 'Especie invasora: llega de fuera, no tiene quién la frene, crece rápido y desplaza a las especies locales.'),
          xpHaz('dibujo', 'Avanza los **años** hasta el primero en que ya hay más peces león que peces locales.', { dib: invade, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 8, paso: 1, et: 'años desde que llegó' }], metas: { a: 5 }, pista: 'Compara los dos números de abajo en cada año.' },
          'En cinco años la invasora ya supera a las locales: por eso hay que actuar apenas aparece.')],
      ],
      'Más difícil: cuando una relación sostiene a otra': [
        ['Si falta una especie',
          redMira('Usa una red para predecir qué pasa si **falta una especie**. Empieza siempre por sus vecinos directos.', { q: 0 }, [
            ['Mira dos cosas: quién se la comía y a quién se comía ella.'],
            ['Sin gavilán, a ratones y culebras nadie los caza desde arriba: aumentan.', { q: 5 }],
            ['Pero no para siempre: más ratones comen más pasto, y cuando falte, bajarán.'],
            ['Sin grillos, la rana pierde su única comida: es la que más sufre.', { q: 1 }],
            ['El ratón también comía grillos, pero le queda el pasto: baja menos.'],
            ['Regla: quien pierde su única comida cae más que quien tiene otras.', { q: 0 }],
          ], 'Al faltar una especie, primero cambian quien se la comía y lo que ella comía; después el cambio sigue por la red.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuántos caben y cuántos sobran',
          xpMira('dibujo', 'La cuenta que más se pide con la capacidad de carga: **cuántos caben** en un terreno y cuántos sobran.', { dib: caben, v: { h: 1 }, alto: 156 }, [
            ['Una hectárea es como una manzana de ciudad. En una de sabana hay pasto para 3 chigüiros.'],
            ['Con 6 hectáreas caben seis veces más: 6 por 3 son 18.', { h: 6 }],
            ['La sabana completa tiene 12 hectáreas: su capacidad de carga es 36.', { h: 12 }],
            ['Hoy se cuentan 44 chigüiros. Sobran 44 menos 36: son 8.', { hay: 44 }],
            ['Si nada cambia, el pasto no alcanza y la población bajará hacia 36.'],
          ], 'Capacidad de carga del terreno: los que caben por hectárea por el número de hectáreas. Lo que pase de ahí, sobra.'),
          xpHaz('dibujo', 'Cada hectárea sostiene 3 chigüiros. Ajusta las **hectáreas** para que quepan justo 27.', { dib: caben, v: { h: 2 }, alto: 206,
            manijas: [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hectáreas de sabana' }], metas: { h: 9 }, pista: 'Piensa cuántos grupos de 3 hacen falta.' },
          '$27 \\div 3 = 9$ hectáreas. Con menos terreno, parte de los 27 sobraría.')],
        ['Errores comunes sobre las relaciones',
          xpMira('dibujo', 'Primer error: creer que todo el que vive **encima de otro** le hace daño.', { dib: errEncima, alto: 180 }, [
            ['Las barbas de viejo cuelgan de las ramas. Se cree que le chupan la savia al árbol.', { k: 1 }],
            ['No tienen raíces dentro del árbol: toman el agua de la lluvia y del aire.', { k: 2 }],
            ['Solo usan la rama para estar altas y recibir luz. Al árbol le da igual.', { k: 3 }],
            ['Antes de decir «parásito», pregunta si el otro de verdad pierde algo.', { t: 'más y cero: comensalismo' }],
          ], 'Vivir sobre otro no es parasitarlo: si el otro no pierde nada, es comensalismo.'),
          simMira('ecosistemas-presa', 'Segundo error: creer que si se quitan los depredadores, a la presa le va **bien para siempre**.', { d: 6, a: 12 }, [
            ['Con gavilanes, los ratones suben y bajan sin llegar nunca al tope del lugar.'],
            ['Se cree que sin gavilanes los ratones vivirán tranquilos y sin límite.', { d: 0 }],
            ['Crecen, sí, pero solo hasta el tope: 100. Ahí los frena la falta de comida.', { a: 6 }],
            ['Ya no mueren cazados: mueren de hambre y enfermedad, y acaban con el pasto de todos.', { a: 12 }],
            ['El depredador no es el malo de la historia: mantiene a la presa lejos del hambre.'],
          ], 'Sin depredador, a la presa la frena el hambre. El depredador mantiene sana la población de su presa.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Dos especies solo compiten si se pelean'], ['Un parásito mata rápido a quien lo sostiene'], ['Una invasora crece porque aquí nadie la frena'], ['Sin depredadores, una presa crece sin límite']],
            pista: 'Recuerda al pez león y por qué se multiplicó tanto.' },
          'A la invasora le faltan los enemigos de su lugar de origen: por eso crece sin freno.')],
      ],
    },
    practica: {
      'Usar lo mismo o comerse: competencia y depredación': ['ecosistemas-signos'],
      'Paso a paso: leer las dos curvas': ['ecosistemas-presa'],
      'Por qué una población deja de crecer': ['ecosistemas-carga'],
      'Una especie que llega de fuera': ['ecosistemas-invasora'],
      'Si falta una especie': ['ecosistemas-vecinos'],
      'Paso a paso: cuántos caben y cuántos sobran': ['completa-solucion'],
      'Errores comunes sobre las relaciones': ['caza-error'],
    },
    cierre: 'Pregunta qué gana o pierde cada especie, mira el tope del lugar y sigue por la red el efecto de quien llega o de quien falta.',
  });
  xpSuma('icf-cn-ecosistemas-3', {
    'Paso a paso: leer las dos curvas': [
      simHaz('ecosistemas-presa', 'Llegaron 2 gavilanes. Mueve el **año** hasta el momento en que hay más gavilanes que nunca.',
        { v: { d: 2, a: 0 }, mueve: ['a'], hasta: c => c.g === c.maxG, sol: { a: 9 },
          predice: { q: 'Los ratones tienen su pico en el año 4. ¿Cuándo será el de los gavilanes?', ops: ['Antes', 'Ese mismo año', 'Después'], bien: 2, porque: 'Primero abunda la comida; las crías de gavilán llegan después.' } },
        'El pico de gavilanes llega en el año 9, cinco años después del de ratones: el depredador va con retraso.'),
      simHaz('ecosistemas-presa', 'Sin gavilanes hay 100 ratones. Sube los **gavilanes que llegan**, lo menos posible, hasta que los ratones nunca pasen de 70.',
        { v: { d: 0, a: 12 }, mueve: ['d'], hasta: (c, v) => v.d === 6, sol: { d: 6 } },
        'Con 6 gavilanes al comienzo, los ratones no pasan de 68: el depredador mantiene a la presa por debajo del tope.'),
    ],
    'Si falta una especie': [
      simHaz('ecosistemas-red', 'Quita al **gavilán** de la red y mira a sus vecinos.',
        { hasta: (c, v) => v.q === 5, sol: { q: 5 },
          predice: { q: 'Sin gavilanes, ¿qué les pasa primero a los ratones?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin su cazador mueren menos ratones: la población sube.' } },
        'Sin gavilán suben el ratón y la culebra, sus dos presas.'),
      simHaz('ecosistemas-red', 'Ahora busca la **especie** cuya falta deja a la rana sin su única comida.',
        { hasta: (c, v) => v.q === 1, sol: { q: 1 } },
        'Sin grillos la rana no tiene qué comer; el ratón, que también los comía, todavía tiene el pasto.'),
    ],
  });
}
;
//#archivo js/explora-det-icf-cn-electrico.js
// Lecciones muy detalladas del mundo «icf-cn-electrico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Electricidad y Magnetismo», para quien no sabe nada de física: cada palabra y cada unidad se explica antes de
// usarse, hay un ejemplo resuelto despacio antes de cada cuenta y casi todos los «Tu turno» se responden moviendo la escena.
// Trae cinco modelos de simulación propios (kit SIM, js/explora-simula.js). Ejemplos y cifras propios.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un cable por el que pasa corriente (rayitas que avanzan, más rápido con más corriente) o un cable quieto.
  const hilo = (d, I) => (I > 0.01 ? `<path class="xl la xv-fluye" d="${d}" style="animation-duration:${XPK.n(Math.max(0.22, 1.5 / I))}s"/>` : `<path class="xl lm" d="${d}"/>`);
  const pila = (K, x, y, rot) => K.r(x - 14, y - 14, 28, 28, 'fop', 0) + K.l(x - 14, y - 6, x + 14, y - 6) + K.l(x - 7, y + 6, x + 7, y + 6, 'gr') + (rot ? K.t(x - 20, y + 5, rot, 's', 'end') : '');
  const foco = (K, x, y, luz) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) +
    (luz > 0.01 ? `<circle class="xf fG sn" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` : '') + K.c(x, y, 13, luz > 0.01 ? 'fg' : 'fc');
  const hueco = (K, x, y) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) + K.c(x, y, 13, 'fn d');
  const zig = (K, x, y) => K.r(x - 30, y - 8, 60, 16, 'fop', 0) + K.pl([[x - 30, y], [x - 22, y - 8], [x - 10, y + 8], [x + 2, y - 8], [x + 14, y + 8], [x + 24, y - 8], [x + 30, y]], 'lf');
  const espira = (K, x, y, ry, rx = 6) => `<ellipse class="xl la" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;
  // Dos cuadros para una idea equivocada: a la izquierda lo que se cree y a la derecha lo que pasa.
  const marco = K => K.r(8, 8, 158, 150, 'fc', 10) + K.r(174, 8, 158, 150, 'fc', 10) + K.t(87, 26, 'se cree', 's tf') + K.t(253, 26, 'lo que pasa', 's to');
  const creencias = casos => (v, K) => {
    let h = marco(K);
    casos.forEach(([dib, cree, pasa], i) => {
      const op = clip(1 - Math.abs(v.p - (i + 1)));
      h += K.f(op, dib(K, 8, false) + K.t(170, 178, cree, 's') + K.f(v.r, dib(K, 174, true) + K.t(170, 198, pasa, 's to')));
    });
    return h;
  };

  // ============================================================================================ modelos de simulación
  // Dos bombillos y una pila de 12 V. El bombillo 1 es de 2 Ω; el 2 se cambia. En serie o en paralelo, y el 2 se puede quitar.
  SIM.modelos['electrico-dos'] = {
    alto: 170, v: { par: 0, R2: 2, q: 0 },
    mandos: { par: { min: 0, max: 1, paso: 1, et: 'Conexión: en serie (izq.) o en paralelo (der.)', rot: () => '' },
      R2: { min: 2, max: 10, paso: 4, et: 'Resistencia del bombillo 2 (Ω)' },
      q: { min: 0, max: 1, paso: 1, et: 'Bombillo 2: puesto (izq.) o quitado (der.)', rot: () => '' } },
    calc(v) {
      const par = v.par >= 0.5, q = v.q >= 0.5;
      if (!par) { const I = q ? 0 : 12 / (2 + v.R2); return { par, q, I1: I, I2: I, It: I, V1: I * 2, V2: I * v.R2 }; }
      const I2 = q ? 0 : 12 / v.R2;
      return { par, q, I1: 6, I2, It: 6 + I2, V1: 12, V2: q ? 0 : 12 };
    },
    dib(v, K, c) {
      const luz = (V, I) => Math.min(1, Math.sqrt(V * I / 72));
      let h = '';
      if (!c.par) {
        h += c.q ? '<path class="xl lm" d="M254 34 L300 34 L300 140 L52 140 L52 34 L226 34"/>' : hilo('M52 140 L52 34 L300 34 L300 140 Z', c.It);
        h += foco(K, 140, 34, luz(c.V1, c.I1)) + (c.q ? hueco(K, 240, 34) : foco(K, 240, 34, luz(c.V2, c.I2)));
        h += K.t(140, 70, `${simV(c.V1)} V`, 's') + K.t(140, 86, '2 Ω', 's tm') + K.t(240, 70, c.q ? 'quitado' : `${simV(c.V2)} V`, c.q ? 's tf' : 's') + K.t(240, 86, `${simV(v.R2)} Ω`, 's tm');
        h += K.t(150, 124, 'corriente', 's tm', 'end') + VV.num(196, 128, simV(c.It), 'A') + K.t(170, 162, 'en serie: un solo camino', 's tm');
      } else {
        h += hilo('M52 140 L52 34 L206 34 L206 140 Z', c.It);
        h += c.q ? '<path class="xl lm" d="M206 34 L304 34 L304 71"/><path class="xl lm" d="M304 103 L304 140 L206 140"/>' : hilo('M206 34 L304 34 L304 140 L206 140', c.I2);
        h += foco(K, 206, 87, luz(12, c.I1)) + (c.q ? hueco(K, 304, 87) : foco(K, 304, 87, luz(12, c.I2)));
        h += K.t(172, 74, '12 V', 's', 'end') + K.t(172, 90, '6 A', 's ta', 'end') + K.t(172, 106, '2 Ω', 's tm', 'end');
        h += K.t(272, 74, c.q ? 'quitado' : '12 V', c.q ? 's tf' : 's', 'end') + K.t(272, 90, `${simV(c.I2)} A`, 's ta', 'end') + K.t(272, 106, `${simV(v.R2)} Ω`, 's tm', 'end');
        h += K.t(112, 70, 'total', 's tm') + VV.num(112, 100, simV(c.It), 'A') + K.t(170, 162, 'en paralelo: un camino para cada uno', 's tm');
      }
      return h + pila(K, 52, 87, '12 V');
    },
    lee: (v, c) => (!c.par ? (c.q ? 'Camino abierto: no pasa corriente' : `$${simX(c.V1)}\\ \\text{V} + ${simX(c.V2)}\\ \\text{V} = 12\\ \\text{V}$`)
      : `$6\\ \\text{A} + ${simX(c.I2)}\\ \\text{A} = ${simX(c.It)}\\ \\text{A}$`),
    dice: (v, c) => (!c.par ? (c.q ? 'En serie, sin un bombillo el único camino queda abierto: se apagan los dos.' : 'Un solo camino: la misma corriente pasa por los dos y el voltaje se reparte.')
      : c.q ? 'El otro bombillo conserva su camino y sus 12 V: sigue encendido igual.' : 'Cada bombillo tiene su camino y recibe los 12 V; la pila entrega la suma.'),
  };

  // Un alambre de nicromo (cerca de 1 Ω por cada metro con 1 mm² de grosor) conectado a 6 V: R = largo ÷ grosor.
  SIM.modelos['electrico-alambre'] = {
    alto: 150, v: { L: 2, G: 2 },
    mandos: { L: { min: 1, max: 4, paso: 1, et: 'Largo del alambre (m)' }, G: { min: 1, max: 4, paso: 1, et: 'Grosor del alambre (mm²)' } },
    calc: v => ({ R: v.L / v.G, I: 6 * v.G / v.L }),
    dib(v, K, c) {
      const x0 = 40, w = v.L * 62, g = 5 + v.G * 4;
      let h = K.r(x0, 58 - g / 2, w, g, 'fg', g / 2) + hilo(`M${x0 + 5} 58 L${K.n(x0 + w - 5)} 58`, c.I);
      h += K.l(x0, 34, x0 + w, 34, 'lm') + K.l(x0, 29, x0, 39, 'lm') + K.l(x0 + w, 29, x0 + w, 39, 'lm') + K.t(Math.max(74, x0 + w / 2), 24, `${simV(v.L)} m de largo`, 's');
      h += K.t(x0 + w + 8, 62, `${simV(v.G)} mm²`, 's tm', 'start');
      h += K.t(92, 100, 'resistencia', 's tm') + VV.num(92, 132, simV(c.R), 'Ω', 'tf') + K.t(248, 100, 'con 6 V pasan', 's tm') + VV.num(248, 132, simV(c.I), 'A');
      return h;
    },
    lee: (v, c) => `$R = \\dfrac{\\text{largo}}{\\text{grosor}} = \\dfrac{${v.L}}{${v.G}} = ${simX(c.R)}\\ \\Omega$`,
    dice: (v, c) => (c.R >= 3 ? 'Largo y delgado: a los electrones les cuesta pasar. Resiste mucho.' : c.R <= 0.5 ? 'Corto y grueso: camino breve y ancho. Casi no resiste.'
      : 'Más largo, más resistencia; más grueso, menos resistencia.'),
  };

  // Una casa a 120 V: cada aparato enchufado (en paralelo) pide 4 A y el interruptor automático corta por encima de 15 A.
  // Un cortocircuito deja unos 0.1 Ω entre los dos cables: 120 ÷ 0.1 = 1 200 A.
  SIM.modelos['electrico-casa'] = {
    alto: 172, v: { n: 1, corto: 0 },
    mandos: { n: { min: 1, max: 5, paso: 1, et: 'Aparatos enchufados (4 A cada uno)' },
      corto: { min: 0, max: 1, paso: 1, et: 'Cables pelados: separados (izq.) o juntos (der.)', rot: () => '' } },
    calc(v) { const corto = v.corto >= 0.5, n = R(v.n), It = corto ? 1200 : 4 * n; return { corto, n, It, salta: It > 15 }; },
    dib(v, K, c) {
      const pasa = c.salta ? 0 : c.It;
      let h = hilo('M74 62 L96 62 L96 40 L310 40', pasa) + hilo('M74 98 L96 98 L96 120 L310 120', pasa);
      h += K.r(14, 50, 60, 60, 'fc', 8) + K.t(44, 66, 'caja', 's tm') + K.r(36, 74, 16, 28, c.salta ? 'ff' : 'fo', 4) + K.c(44, c.salta ? 94 : 82, 5, 'fk');
      for (let i = 0; i < 5; i++) {
        const x = 134 + i * 43, on = i < c.n;
        h += on && !c.salta ? hilo(`M${x} 40 L${x} 120`, 4) : `<path class="xl ls${on ? '' : ' d'}" d="M${x} 40 L${x} 120"/>`;
        h += K.r(x - 14, 66, 28, 28, on ? (c.salta ? 'fz' : 'fa') : 'fc d', 5) + (on ? K.t(x, 84, '4 A', 's') : '');
      }
      if (c.corto) h += K.l(110, 40, 110, 120, 'lf gr') + K.t(110, 30, 'corto', 's tf');
      h += K.t(170, 146, `piden ${simMil(c.It)} A · el cable aguanta 15 A`, 's');
      return h + K.t(170, 164, c.salta ? 'el interruptor automático cortó' : 'el interruptor deja pasar', c.salta ? 's tf' : 's to');
    },
    lee: (v, c) => (c.corto ? '$I = \\dfrac{120}{0.1} = 1\\,200\\ \\text{A}$' : `$${c.n} \\cdot 4 = ${c.It}\\ \\text{A}$`),
    dice: (v, c) => (c.corto ? 'Camino casi sin resistencia: la corriente se dispara y el interruptor corta al instante.'
      : c.salta ? 'Más de 15 A calentarían los cables: el interruptor automático corta el paso.' : `En paralelo cada aparato suma sus 4 A: van ${c.It} A de los 15 A que aguanta el cable.`),
  };

  // Ley de Coulomb con dos cargas: a 1 cuadro y con carga 1 la fuerza vale 720. F = 720 · q ÷ d².
  SIM.modelos['electrico-coulomb'] = {
    alto: 160, v: { d: 1, q: 1, s: 0 },
    mandos: { d: { min: 1, max: 4, paso: 1, et: 'Distancia entre las cargas (cuadros)' }, q: { min: 1, max: 3, paso: 1, et: 'Tamaño de la carga de la derecha' },
      s: { min: 0, max: 1, paso: 1, et: 'Signos: distintos (izq.) o iguales (der.)', rot: () => '' } },
    calc: v => ({ F: 720 * v.q / (v.d * v.d), rep: v.s >= 0.5 }),
    dib(v, K, c) {
      const x1 = 60, x2 = 60 + v.d * 56, len = 14 + 42 * Math.sqrt(c.F / 2160);
      let h = K.l(60, 96, 284, 96, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(60 + k * 56, 91, 60 + k * 56, 101, 'lm') + K.t(60 + k * 56, 116, k, 's tm')).join('') + K.t(338, 116, 'cuadros', 's tm', 'end');
      h += K.c(x1, 64, 13, 'ff') + K.t(x1, 69, '+', '') + K.c(x2, 64, 10 + v.q * 3, c.rep ? 'ff' : 'fa') + K.t(x2, 69, c.rep ? '+' : '−', '');
      h += K.t(x1, 16, 'carga 1', 's tm') + K.t(x2, 16, `carga ${simV(v.q)}`, 's tm');
      h += c.rep ? K.ar(x1, 34, x1 - len, 34, 'lg gr') + K.ar(x2, 34, x2 + len, 34, 'lg gr') : K.ar(x1, 30, x1 + len, 30, 'lg gr') + K.ar(x2, 40, x2 - len, 40, 'lg gr');
      return h + K.t(122, 146, 'fuerza', 's tm', 'end') + VV.num(170, 150, simMil(c.F), '', 'tg') + K.t(216, 146, c.rep ? 'se repelen' : 'se atraen', 's', 'start');
    },
    lee: (v, c) => `$\\dfrac{720 \\cdot ${v.q}}{${v.d} \\cdot ${v.d}} = ${simX(c.F)}$`,
    dice: v => (v.d === 1 && v.q === 1 ? 'A 1 cuadro y con carga 1, la fuerza es 720: es el punto de partida.'
      : `Distancia ${v.d}: se divide entre ${v.d * v.d}. Carga ${v.q}: se multiplica por ${v.q}.`),
  };

  // Inducción: un imán dentro de una bobina conectada a un bombillo. El brillo sigue a qué tan rápido cambia el campo:
  // rapidez del imán por su fuerza. Quieto, aunque sea fuerte: nada.
  SIM.modelos['electrico-induce'] = {
    alto: 172, v: { vel: 0, im: 1 },
    mandos: { vel: { min: 0, max: 3, paso: 1, et: 'Rapidez con que se mueve el imán (0: quieto)' }, im: { min: 1, max: 3, paso: 1, et: 'Fuerza del imán' } },
    calc: v => ({ luz: v.vel * v.im }),
    dib(v, K, c) {
      const luz = Math.min(1, c.luz / 9), g = 14 + v.im * 4, mueve = v.vel > 0.01;
      let h = `<g${mueve ? ` class="xv-vaiven" style="--a:66px;animation-duration:${K.n(1.5 / v.vel)}s"` : ''}>` + K.r(118, 70 - g / 2, 32, g, 'fa', 3) + K.r(150, 70 - g / 2, 32, g, 'ff', 3) + K.t(134, 75, 'S', 's') + K.t(166, 75, 'N', 's') + '</g>';
      for (let i = 0; i < 6; i++) h += espira(K, 150 + i * 14, 70, 28, 7);
      h += hilo('M220 42 L290 42 L290 57', c.luz) + hilo('M150 98 L150 118 L290 118 L290 83', c.luz) + foco(K, 290, 70, luz);
      h += K.t(66, 20, mueve ? 'el imán se mueve' : 'imán quieto', 's') + K.t(66, 36, `fuerza ${simV(v.im)}`, 's tm') + K.t(290, 24, c.luz > 0.01 ? 'prende' : 'apagado', c.luz > 0.01 ? 's tg' : 's tm');
      h += K.t(160, 146, 'brillo del bombillo', 's tm', 'end') + VV.num(190, 150, simV(c.luz), '', 'tg');
      return h + K.t(170, 166, mueve ? 'el campo dentro de la bobina cambia' : 'el campo dentro de la bobina no cambia', 's tm');
    },
    lee: (v, c) => (v.vel === 0 ? 'Sin cambio no hay corriente' : `Rapidez por fuerza: $${v.vel} \\cdot ${v.im} = ${simX(c.luz)}$`),
    dice: (v, c) => (v.vel === 0 ? 'El imán está quieto: el campo en la bobina no cambia y no hay corriente.'
      : c.luz >= 6 ? 'Imán fuerte y rápido: el campo cambia muchísimo y la corriente es grande.' : 'El imán se mueve: el campo en la bobina cambia y aparece corriente.'),
  };

  // =============================================================================================== 1 · circuitos
  {
    // Electrones en un cable y el agua de una tubería cerrada.
    const agua = (v, K) => {
      let h = K.r(20, 8, 300, 20, 'fc', 10);
      for (let i = 0; i < 9; i++) h += K.c(36 + i * 32 + 16 * v.m, 18, 4, 'fA');
      h += K.t(170, 44, 'cable de cobre: electrones sueltos', 's tm') + K.f(v.m, K.t(170, 60, 'si avanzan todos: corriente', 's ta'));
      h += K.f(v.a, '<path class="xl la xv-fluye" d="M60 76 L290 76 L290 136 L60 136 Z"/>' + K.c(60, 106, 15, 'fa') + K.r(280, 96, 20, 20, 'ff', 3) + K.t(175, 124, 'tubería cerrada', 's tm'));
      h += K.f(v.b, K.t(60, 158, 'bomba: empuja', 's ta') + K.t(60, 182, 'voltaje', 's ta') + K.t(60, 198, 'voltios, V', 's tm'));
      h += K.f(v.c, K.t(175, 100, 'agua que pasa', 's') + K.t(175, 182, 'corriente', 's') + K.t(175, 198, 'amperios, A', 's tm'));
      h += K.f(v.d, K.t(282, 158, 'parte estrecha', 's tf') + K.t(282, 182, 'resistencia', 's tf') + K.t(282, 198, 'ohmios, Ω', 's tm'));
      return h + K.f(v.e, K.t(170, 220, 'más empuje: más · más estrecho: menos', 's to'));
    };
    // Un circuito con un hueco donde se prueba un material.
    const COSA = [['hueco: solo aire', 0], ['alambre de cobre', 1], ['regla de plástico', 0]];
    const conduce = (v, K) => {
      const k = R(v.k), [nom, si] = COSA[k];
      let h = si ? hilo('M50 30 L290 30 L290 110 L50 110 Z', 2) : '<path class="xl lm" d="M200 30 L290 30 L290 110 L50 110 L50 30 L140 30"/>';
      h += pila(K, 50, 70) + foco(K, 290, 70, si ? 0.7 : 0) + (k === 1 ? K.r(138, 25, 64, 10, 'fg', 5) : k === 2 ? K.r(138, 23, 64, 14, 'fz', 3) : '');
      h += K.t(170, 56, nom, 's') + K.t(170, 86, si ? 'pasa corriente' : 'no pasa corriente', si ? 's to' : 's tf');
      h += K.f(v.n, K.t(170, 136, 'conductores: metales, agua con sal', 's to') + K.t(170, 154, 'aislantes: plástico, caucho, vidrio', 's tf'));
      h += K.f(v.f, K.r(60, 172, 130, 20, 'fz', 10) + K.r(48, 178, 154, 8, 'fg', 4) + K.t(212, 180, 'cobre por dentro,', 's tm', 'start') + K.t(212, 195, 'plástico por fuera', 's tm', 'start'));
      return h + K.f(v.g, K.t(170, 216, 'piel mojada: conduce. ¡Cuidado!', 's tf'));
    };
    const OBJETO = [['borrador de caucho', 0], ['pitillo de plástico', 0], ['cuchara de acero', 1], ['palo de madera seca', 0], ['botón de vidrio', 0]];
    // La ley de Ohm, una cuenta a la vez.
    const ohm = (v, K) => {
      let h = hilo('M60 20 L300 20 L300 70 L60 70 Z', 3) + pila(K, 60, 45) + zig(K, 180, 20);
      h += K.f(1 - v.a, K.t(180, 52, 'tres datos que van juntos', 's tm'));
      h += K.f(v.a, K.t(40, 50, '10 V', 's', 'end') + K.t(180, 42, '2 Ω', 's tf')) + K.f(v.b, K.t(180, 60, 'pasan 5 A', 's ta'));
      [84, 124, 164].forEach(y => { h += K.r(8, y, 324, 34, 'fc d', 10); });
      h += K.f(v.b, K.t(64, 105, 'corriente', 's tm') + K.t(214, 106, '10 V ÷ 2 Ω = 5 A', 'ta'));
      h += K.f(v.c, K.t(64, 145, 'voltaje', 's tm') + K.t(214, 146, '3 A × 4 Ω = 12 V', 'tg'));
      h += K.f(v.d, K.t(64, 185, 'resistencia', 's tm') + K.t(214, 186, '18 V ÷ 6 A = 3 Ω', 'tf'));
      return h + K.f(v.e, K.t(170, 216, 'doble resistencia: mitad de corriente', 's to'));
    };
    // En serie: el voltaje de la pila se reparte.
    const serie = (v, K) => {
      let h = hilo('M60 26 L300 26 L300 76 L60 76 Z', 2) + pila(K, 60, 51, '20 V') + zig(K, 140, 26) + zig(K, 230, 26) + K.t(140, 50, '3 Ω', 's tf') + K.t(230, 50, '7 Ω', 's tf');
      h += K.f(v.b, K.t(185, 68, 'pasan 2 A por las dos', 's ta'));
      h += K.f(v.a, K.t(170, 100, 'todo el camino: 3 + 7 = 10 Ω', 'tf')) + K.f(v.b, K.t(170, 122, 'corriente: 20 ÷ 10 = 2 A', 'ta'));
      h += K.r(40, 136, 260, 24, 'fc d', 4) + K.f(v.c, K.r(40, 136, 78, 24, 'fa', 4) + K.t(79, 153, '6 V', 's') + K.r(118, 136, 182, 24, 'fg', 4) + K.t(209, 153, '14 V', 's') + K.t(79, 176, '2 × 3', 's tm') + K.t(209, 176, '2 × 7', 's tm'));
      h += K.f(v.d, K.t(170, 196, '6 V + 14 V = 20 V: lo que da la pila', 's to'));
      return h + K.f(v.e, K.t(170, 214, 'más resistencia: más voltaje', 's tg'));
    };
    // En paralelo: cada rama recibe todo el voltaje y las corrientes se suman.
    const ramas = (v, K) => {
      let h = hilo('M60 24 L170 24 L170 94 L60 94 Z', 2) + hilo('M170 24 L290 24 L290 94 L170 94', 5) + pila(K, 60, 59, '20 V');
      h += K.r(160, 47, 20, 24, 'ff', 4) + K.t(152, 56, '10 Ω', 's tf', 'end') + K.r(280, 47, 20, 24, 'ff', 4) + K.t(272, 56, '4 Ω', 's tf', 'end');
      h += K.f(v.a, K.t(152, 74, '20 V', 's', 'end') + K.t(272, 74, '20 V', 's', 'end'));
      h += K.f(v.b, K.t(188, 64, '2 A', 's ta', 'start') + K.t(170, 120, 'rama de 10 Ω: 20 ÷ 10 = 2 A', 's'));
      h += K.f(v.c, K.t(308, 64, '5 A', 's ta', 'start') + K.t(170, 140, 'rama de 4 Ω: 20 ÷ 4 = 5 A', 's'));
      h += K.f(v.d, K.t(102, 50, 'total', 's tm') + K.t(102, 68, '7 A', 'tg') + K.t(170, 166, 'total: 2 A + 5 A = 7 A', 'tg'));
      return h + K.f(v.e, K.t(170, 192, 'otra rama: más corriente total', 's to'));
    };
    // Potencia y energía.
    const vatios = (v, K) => {
      let h = K.t(170, 20, 'potencia: energía en cada segundo', 's tm') + K.f(v.a, K.t(170, 42, 'potencia = voltaje × corriente', 'ta'));
      h += K.t(20, 69, 'nevera', 's', 'start') + K.r(84, 56, 240, 16, 'fc d', 8) + K.t(20, 97, 'estufa', 's', 'start') + K.r(84, 84, 240, 16, 'fc d', 8);
      h += K.f(v.b, K.r(84, 56, 32, 16, 'fa', 8) + K.t(124, 69, '120 V × 2 A = 240 W', 's', 'start'));
      h += K.f(v.c, K.r(84, 84, 240, 16, 'ff', 8) + K.t(204, 97, '120 V × 15 A = 1 800 W', 's'));
      h += K.f(v.d, K.t(170, 128, 'energía = potencia × tiempo', 'tg'));
      return h + K.f(v.e, K.r(50, 140, 240, 30, 'fg', 6) + K.t(170, 160, '240 W × 10 h = 2 400 Wh', 's') + K.t(170, 194, '2 400 Wh = 2.4 kWh', 'to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const mini = (K, x) => hilo(`M${x + 24} 56 L${x + 134} 56 L${x + 134} 116 L${x + 24} 116 Z`, 2) + pila(K, x + 24, 86);
    const errores = creencias([
      [(K, x, bien) => mini(K, x) + foco(K, x + 134, 86, 0.5) + K.t(x + 79, 48, 'salen 3 A', 's') + K.t(x + 79, 138, bien ? 'vuelven 3 A' : 'vuelven 0 A', bien ? 's to' : 's tf'),
        '«la corriente se gasta en el bombillo»', 'se gasta energía, no carga'],
      [(K, x, bien) => mini(K, x) + foco(K, x + 62, 56, bien ? 0.35 : 0.7) + foco(K, x + 112, 56, bien ? 0.35 : 0.1) + K.t(x + 84, 104, bien ? 'brillan igual' : 'el primero, más', bien ? 's to' : 's tf'),
        '«el más cercano a la pila brilla más»', 'en serie pasa la misma corriente'],
      [(K, x, bien) => hilo(`M${x + 24} 56 L${x + 84} 56 L${x + 84} 116 L${x + 24} 116 Z`, 2) + hilo(`M${x + 84} 56 L${x + 134} 56 L${x + 134} 116 L${x + 84} 116`, 2) + pila(K, x + 24, 86) + foco(K, x + 84, 86, 0.4) + foco(K, x + 134, 86, 0.4) +
        K.t(x + 79, 48, bien ? 'total: 12 A' : 'total: 6 A', 's') + K.t(x + 79, 138, bien ? 'cada rama: 6 A' : 'cada rama: 3 A', bien ? 's to' : 's tf'),
        '«en paralelo la corriente se reparte»', 'cada rama pide la suya: se suman'],
    ]);

    xpDetalla('icf-cn-electrico-1', {
      antes: [
        ['Desde cero: carga, corriente y agua',
          xpMira('dibujo', 'Tres palabras mandan en esta lección: **voltaje**, **corriente** y **resistencia**. Se entienden pensando en **agua**.', { dib: agua, v: { m: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
            ['En la lección del átomo viste que los electrones tienen carga negativa.', {}],
            ['En un cable de cobre hay electrones sueltos. Si avanzan todos, hay corriente.', { m: 1 }],
            ['Piénsalo como agua en una tubería cerrada: una bomba la empuja a dar la vuelta.', { a: 1 }],
            ['El empuje de la bomba es como el voltaje de la pila. Se mide en voltios.', { b: 1 }],
            ['El agua que pasa cada segundo es como la corriente. Se mide en amperios.', { c: 1 }],
            ['Una parte estrecha deja pasar menos: es la resistencia. Se mide en ohmios.', { d: 1 }],
            ['Con más empuje pasa más agua; con más estrechez pasa menos.', { e: 1 }],
          ], 'Voltaje (V): el empuje. Corriente (A): la carga que pasa cada segundo. Resistencia (Ω): lo que estorba.'),
          xpHaz('dibujo', 'Deja la llave en **estrechez 3** y busca el **empuje** con que pasan **4 litros** cada segundo.', {
            dib: (v, K) => { const q = v.E / v.S; return hilo('M60 22 L280 22 L280 86 L60 86 Z', q) + K.c(60, 54, 15, 'fa') + K.r(268, 42, 24, 24, 'ff', 3) + K.r(280 - (5 - v.S) * 2, 42, (5 - v.S) * 4, 24, 'fop', 0) + VV.num(170, 58, K.sig(q), 'L/s') + K.t(170, 76, 'agua que pasa', 's tm') + K.t(60, 106, `empuje ${v.E}`, 's ta') + K.t(280, 106, `estrechez ${v.S}`, 's tf'); },
            v: { E: 6, S: 2 }, metas: { E: 12, S: 3 }, alto: 214, lee: v => `$${v.E} \\div ${v.S} = ${simX(v.E / v.S)}$`, dice: () => 'Más empuje, más agua; más estrechez, menos agua. Con la corriente pasa igual.',
            manijas: [{ k: 'E', min: 2, max: 12, paso: 2, et: 'Empuje de la bomba' }, { k: 'S', min: 1, max: 4, paso: 1, et: 'Estrechez de la llave' }],
            pista: 'El agua que pasa es el empuje repartido entre la estrechez. Fija primero la llave.' }, '$12 \\div 3 = 4$: con más estrechez hace falta más empuje para que pase lo mismo.')],
      ],
      luego: {
        'Desde cero: qué es un circuito': [['Conductores y aislantes',
          xpMira('dibujo', 'No todos los materiales dejan pasar la carga. Los que sí son **conductores**; los que no, **aislantes**.', { dib: conduce, v: { k: 0, n: 0, f: 0, g: 0 }, alto: 224 }, [
            ['Un circuito con un hueco: el aire no deja pasar la carga y el bombillo no prende.', {}],
            ['Con un alambre de cobre en el hueco, prende. El cobre es un conductor.', { k: 1 }],
            ['Con una regla de plástico, no prende. El plástico es un aislante.', { k: 2 }],
            ['En un conductor los electrones se mueven fácil; en un aislante están amarrados.', { n: 1 }],
            ['Por eso un cable es cobre por dentro y plástico por fuera: el forro te protege.', { k: 1, f: 1 }],
            ['Tu cuerpo mojado también conduce: nunca toques un enchufe con las manos húmedas.', { g: 1 }],
          ], 'Conductores: metales y agua con sales. Aislantes: plástico, caucho, vidrio, madera seca y aire.'),
          xpHaz('dibujo', 'El circuito tiene un hueco. Prueba los objetos y deja puesto el que hace **prender** el bombillo.', {
            dib: (v, K) => { const [nom, si] = OBJETO[R(v.m)]; return (si ? hilo('M50 24 L290 24 L290 96 L50 96 Z', 2) : '<path class="xl lm" d="M200 24 L290 24 L290 96 L50 96 L50 24 L140 24"/>') + pila(K, 50, 60) + foco(K, 290, 60, si ? 0.7 : 0) + K.r(138, 17, 64, 14, si ? 'fg' : 'fz', 4) + K.t(170, 52, nom, 's') + K.t(170, 78, si ? 'el bombillo prende' : 'el bombillo no prende', si ? 's to' : 's tm'); },
            v: { m: 0 }, metas: { m: 2 }, alto: 190, dice: v => (OBJETO[R(v.m)][1] ? 'El metal deja pasar los electrones: el camino quedó cerrado.' : 'Ese material amarra sus electrones: el camino sigue abierto.'),
            manijas: [{ k: 'm', min: 0, max: 4, paso: 1, et: 'Objeto que se pone en el hueco', rot: () => '' }],
            pista: 'Busca el único objeto hecho de metal.' }, 'El acero es un metal: conduce y cierra el camino. Caucho, plástico, madera seca y vidrio son aislantes.')]],
        Ohm: [['El alambre también resiste',
          simMira('electrico-alambre', 'Todo alambre **resiste** un poco. Cuánto, depende de su **largo**, de su **grosor** y del metal.', { L: 1, G: 2 }, [
            ['Un alambre es un pasillo para los electrones: en el camino chocan con los átomos.', {}],
            ['Si el alambre es más largo, hay más choques en el camino: resiste más.', { L: 2 }],
            ['Con el doble de largo otra vez, el doble de resistencia otra vez.', { L: 4 }],
            ['Si es más grueso, hay más espacio para pasar: resiste menos.', { G: 4 }],
            ['Un alambre delgado es un pasillo angosto: resiste más.', { G: 1 }],
            ['Corto y grueso resiste muy poco; largo y delgado, mucho.', { L: 1, G: 4 }],
          ], 'Más largo: más resistencia. Más grueso: menos resistencia. El metal también cuenta.'),
          simHaz('electrico-alambre', 'Cambia el **largo** y el **grosor** hasta que el alambre resista **4 Ω**, lo máximo que puede.',
            { v: { L: 2, G: 2 }, hasta: c => simCasi(c.R, 4), sol: { L: 4, G: 1 },
              predice: { q: 'Para que resista más, el alambre debe quedar…', ops: ['largo y delgado', 'corto y grueso', 'largo y grueso'], bien: 0, porque: 'Largo: más camino con choques. Delgado: menos espacio para pasar.' } },
            'Un alambre largo y delgado resiste más que uno corto y grueso del mismo metal.')]],
        'Serie y paralelo': [
          ['Paso a paso: en serie el voltaje se reparte',
            xpMira('dibujo', 'En **serie** la pila tiene que empujar la carga por todas las resistencias, una tras otra. Su voltaje se **reparte**.', { dib: serie, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['En serie hay un solo camino: las resistencias se suman, como dos tramos estrechos seguidos.', {}],
              ['Con 3 y 7 ohmios, el camino completo resiste 10 ohmios.', { a: 1 }, '$3 + 7 = 10$'],
              ['La corriente sale de todo el camino: 20 voltios entre 10 ohmios son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['Cada resistencia gasta su parte del empuje: la corriente por su resistencia.', { c: 1 }, '$2 \\times 3 = 6$ y $2 \\times 7 = 14$'],
              ['Las partes suman lo que da la pila: 6 más 14 son 20 voltios.', { d: 1 }, '$6 + 14 = 20$'],
              ['La que más resiste se queda con más voltaje. Si son iguales, mitad y mitad.', { e: 1 }],
            ], 'En serie: resistencias que se suman, una sola corriente y un voltaje que se reparte entre todas.'),
            simHaz('electrico-dos', 'Los bombillos están **en serie** con 12 V. Cambia la **resistencia del bombillo 2** hasta que le toquen **9 V**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.V2, 9), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, su parte del voltaje…', ops: ['crece', 'no cambia', 'baja'], bien: 0, porque: 'En serie, el que más resiste se queda con más voltaje. Entre los dos suman 12 V.' } },
              'Con 2 Ω y 6 Ω pasan 1.5 A: al bombillo 1 le tocan 3 V y al 2, 9 V. Suman 12 V.')],
          ['Paso a paso: en paralelo la corriente se suma',
            xpMira('dibujo', 'En **paralelo** cada rama se calcula **por separado**, como si estuviera sola con la pila. Después se suma.', { dib: ramas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['En paralelo, cada rama va directo de un polo de la pila al otro.', {}],
              ['Por eso cada rama recibe el voltaje completo: aquí, 20 voltios cada una.', { a: 1 }],
              ['Cada rama se calcula sola con la ley de Ohm: 20 entre 10 son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['La otra rama resiste menos y deja pasar más: 20 entre 4 son 5 amperios.', { c: 1 }, '$20 \\div 4 = 5$'],
              ['La pila entrega las dos a la vez: 2 más 5 son 7 amperios.', { d: 1 }, '$2 + 5 = 7$'],
              ['Cada rama nueva abre otro camino: la corriente total crece.', { e: 1 }],
            ], 'En paralelo: el mismo voltaje en cada rama; cada corriente se calcula sola y la total es la suma.'),
            simHaz('electrico-dos', 'Los bombillos están **en paralelo**. Cambia la **resistencia del bombillo 2** hasta que la pila entregue **8 A** en total.',
              { v: { par: 1, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.It, 8), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, la corriente total…', ops: ['baja', 'sube', 'no cambia'], bien: 0, porque: 'Por su rama pasa menos y la del bombillo 1 no cambia: la suma baja.' } },
              'El bombillo 1 sigue con sus 6 A; el 2, con 6 Ω, deja pasar $12 \\div 6 = 2$ A. Total: 8 A.')],
          ['Quitar un bombillo',
            simMira('electrico-dos', 'Un bombillo se **quema** o se desenrosca. ¿Se apaga el otro? Depende de cómo estén conectados.', { par: 0, R2: 2, q: 0 }, [
              ['Un bombillo quemado es un hueco en el cable: por ahí ya no pasa la carga.', {}],
              ['En serie ese hueco corta el único camino: no pasa corriente por ninguno.', { q: 1 }],
              ['Así fallaban las luces de Navidad antiguas: una mala y se apagaba toda la tira.', {}],
              ['Ahora en paralelo, con los dos puestos: cada uno tiene su camino.', { par: 1, q: 0 }],
              ['Se quita uno: su rama queda abierta, pero la del otro sigue cerrada.', { q: 1 }],
              ['El que queda recibe los mismos 12 voltios y brilla igual. Así es tu casa.', {}],
            ], 'En serie, uno que falla apaga a todos. En paralelo, cada uno depende solo de su propio camino.'),
            simHaz('electrico-dos', 'Consigue que haya **un bombillo quitado** y que el otro siga **encendido**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['par', 'q'], hasta: (c, v) => v.q === 1 && c.I1 > 0, sol: { par: 1, q: 1 } },
              'Solo en paralelo: el bombillo que queda conserva su camino cerrado y sus 12 V.')],
        ],
        'Más difícil: agregar bombillos': [
          ['Cortocircuito e interruptor automático',
            simMira('electrico-casa', 'En una casa todo va en **paralelo**. Cada aparato suma corriente y un **interruptor automático** vigila el total.', { n: 1, corto: 0 }, [
              ['En la casa cada aparato se enchufa en paralelo: recibe 120 voltios y pide su corriente.', {}],
              ['Con dos aparatos, por el cable principal pasan las dos corrientes sumadas.', { n: 2 }],
              ['Con tres van 12 amperios. Este cable aguanta 15 sin calentarse de más.', { n: 3 }],
              ['Con cuatro pedirían 16: el interruptor automático salta y corta todo.', { n: 4 }],
              ['Un fusible hace lo mismo: es un hilo delgado que se derrite y abre el camino.', { n: 1 }],
              ['Cortocircuito: los dos cables se tocan sin pasar por un aparato. Casi no hay resistencia.', { corto: 1 }],
              ['La corriente se dispara y el interruptor corta al instante. Sin él, habría un incendio.', {}],
            ], 'Más aparatos en paralelo: más corriente total. El interruptor automático o el fusible cortan antes de que el cable se queme.'),
            simHaz('electrico-casa', 'Enchufa **aparatos** de 4 A, uno por uno, hasta que el interruptor automático **salte**.',
              { v: { n: 1, corto: 0 }, mueve: ['n'], hasta: c => c.salta, sol: { n: 4 },
                predice: { q: 'Al enchufar más aparatos, la corriente total…', ops: ['aumenta', 'se reparte y queda igual', 'disminuye'], bien: 0, porque: 'Cada aparato abre otro camino en paralelo y suma sus 4 A al total.' } },
              'Con cuatro aparatos se piden 16 A, más de los 15 A que aguanta el cable: el interruptor corta.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Tres ideas sobre los circuitos que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
              ['Primera idea: la corriente se gasta en el bombillo y por eso no vuelve.', { p: 1 }],
              ['No: por el cable de regreso vuelve la misma corriente. Lo que se gasta es energía.', { r: 1 }],
              ['Segunda idea: en serie, el bombillo más cercano a la pila brilla más.', { p: 2, r: 0 }],
              ['No: por un solo camino pasa la misma corriente. Dos bombillos iguales brillan igual.', { r: 1 }],
              ['Tercera idea: en paralelo la corriente de la pila se reparte y no aumenta.', { p: 3, r: 0 }],
              ['No: cada rama pide su propia corriente y la pila entrega la suma.', { r: 1 }],
            ], 'La corriente no se gasta: vuelve toda. En serie es la misma en todos; en paralelo, las ramas se suman.'),
            xpHaz('dibujo', 'De la pila salen **4 A** hacia el bombillo. Pon lo que marca el medidor del cable de **regreso**.', {
              dib: (v, K) => hilo('M60 24 L280 24 L280 104 L60 104 Z', 4) + pila(K, 60, 64) + foco(K, 280, 64, 0.6) + K.c(170, 24, 16, 'fc') + K.t(170, 29, '4 A', 's') + K.c(170, 104, 16, 'fc') + K.t(170, 109, `${v.r} A`, 's ta') + K.t(170, 56, 'ida', 's tm') + K.t(170, 80, 'regreso', 's tm'),
              v: { r: 2 }, metas: { r: 4 }, alto: 190, dice: v => (v.r === 4 ? 'Entra y sale la misma corriente: el bombillo se queda con energía, no con carga.' : 'Si volviera otra cantidad, la carga se amontonaría o saldría de la nada.'),
              manijas: [{ k: 'r', min: 0, max: 6, paso: 1, et: 'Corriente en el cable de regreso (A)' }],
              pista: 'La carga no se queda en el bombillo ni aparece en él: solo lo atraviesa.' }, 'Vuelven los mismos 4 A. El bombillo transforma energía en luz y calor; la carga sigue su camino.')],
        ],
      },
      previo: {
        Ohm: [['Paso a paso: la ley de Ohm despacio',
          xpMira('dibujo', 'La **ley de Ohm** une voltaje, corriente y resistencia. Con **dos** de los datos se halla el **tercero**.', { dib: ohm, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Los tres datos van juntos: el empuje, lo que pasa y lo que estorba.', {}],
            ['Una pila de 10 voltios empuja la carga por una resistencia de 2 ohmios.', { a: 1 }],
            ['Para la corriente se reparte el empuje: 10 entre 2 son 5 amperios.', { b: 1 }, '$10 \\div 2 = 5$'],
            ['Si falta el voltaje, multiplica: 3 amperios por 4 ohmios piden 12 voltios.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Si falta la resistencia, divide el voltaje entre la corriente: 18 entre 6 son 3 ohmios.', { d: 1 }, '$18 \\div 6 = 3$'],
            ['Misma pila y doble resistencia: pasa la mitad de la corriente.', { e: 1 }],
          ], 'Corriente = voltaje ÷ resistencia. Voltaje = corriente × resistencia. Resistencia = voltaje ÷ corriente.'),
          xpHaz('casillas', 'Completa el dato que falta en cada circuito.', { filas: [{ tex: '$15$ V en $3$ Ω: corriente', r: '5 A' }, { tex: '$2$ A por $8$ Ω: voltaje', r: '16 V' }, { tex: '$30$ V y $6$ A: resistencia', r: '5 Ω' }], fichas: ['5 A', '16 V', '5 Ω', '45 A', '4 V', '180 Ω'], pista: 'Para la corriente y para la resistencia se divide el voltaje; para el voltaje se multiplica.' }, '$15 \\div 3 = 5$, $2 \\times 8 = 16$ y $30 \\div 6 = 5$.')]],
        'Serie y paralelo': [['Paso a paso: un camino o dos',
          simMira('electrico-dos', 'Dos bombillos se pueden conectar de **dos maneras**. Mira qué cambia al pasar de una a la otra.', { par: 0, R2: 2, q: 0 }, [
            ['En serie los dos bombillos van uno tras otro, en un solo camino.', {}],
            ['La carga no puede desviarse: por los dos pasa la misma corriente, 3 amperios.', {}],
            ['Si el bombillo 2 resiste más, pasa menos corriente, pero sigue siendo la misma en los dos.', { R2: 6 }],
            ['En paralelo, cada bombillo tiene su propio camino de ida y vuelta a la pila.', { par: 1, R2: 2 }],
            ['Cada uno queda conectado directo a la pila: recibe los 12 voltios completos.', {}],
            ['La pila alimenta dos caminos a la vez: entrega la suma de las dos corrientes.', { R2: 6 }],
          ], 'En serie: un camino y la misma corriente. En paralelo: un camino para cada uno y el mismo voltaje.'),
          simHaz('electrico-dos', 'Pasa el circuito de serie a **paralelo** y mira cuántos voltios recibe cada bombillo.',
            { v: { par: 0, R2: 2, q: 0 }, mueve: ['par'], hasta: (c, v) => v.par === 1, sol: { par: 1 },
              predice: { q: 'Al pasar a paralelo, cada bombillo recibe…', ops: ['los 12 V completos', 'la mitad: 6 V', 'menos de 6 V'], bien: 0, porque: 'Cada rama va directo de un polo de la pila al otro: recibe todo su voltaje.' } },
            'En serie se repartían los 12 V; en paralelo cada bombillo recibe los 12 V y brilla más.')]],
        Potencia: [['Paso a paso: vatios y kilovatios hora',
          xpMira('dibujo', 'La **potencia** dice qué tan rápido gasta energía un aparato. Con el **tiempo** de uso sale lo que cobra el recibo.', { dib: vatios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['La potencia es la energía que usa un aparato en cada segundo. Se mide en vatios, W.', {}],
            ['Se calcula multiplicando el voltaje por la corriente que pide el aparato.', { a: 1 }],
            ['Una nevera pide 2 amperios a 120 voltios: 240 vatios.', { b: 1 }, '$120 \\times 2 = 240$'],
            ['Una estufa pide 15 amperios: 1 800 vatios. Usa la energía mucho más rápido.', { c: 1 }, '$120 \\times 15 = 1\\,800$'],
            ['La energía gastada es la potencia por el tiempo encendido: vatios por horas.', { d: 1 }],
            ['La nevera, en 10 horas: 2 400 vatios hora. Mil de esos son un kilovatio hora.', { e: 1 }, '$240 \\times 10 = 2\\,400$'],
          ], 'Potencia (W) = voltaje × corriente. Energía (Wh) = potencia × horas. 1 kWh = 1 000 Wh.'),
          xpHaz('dibujo', 'Un bombillo de **25 W** queda encendido. Mueve las **horas** hasta que gaste justo **1 kWh**.', {
            dib: (v, K) => { const e = 25 * v.h; return foco(K, 50, 50, 0.5) + K.t(50, 90, '25 W', 's') + K.r(100, 36, 220, 22, 'fc', 6) + K.r(100, 36, Math.min(220, e / 2500 * 220), 22, 'fg', 6) + K.l(188, 28, 188, 66, 'lf') + K.t(188, 82, '1 kWh', 's tf') + K.t(210, 108, `25 W × ${v.h} h = ${simMil(e)} Wh`, 's'); },
            v: { h: 10 }, metas: { h: 40 }, alto: 184, lee: v => `$25 \\cdot ${v.h} = ${25 * v.h}\\ \\text{Wh}$`,
            manijas: [{ k: 'h', min: 10, max: 100, paso: 10, et: 'Horas encendido' }],
            pista: 'Un kilovatio hora son mil vatios hora: busca cuántas horas hacen falta para juntarlos.' }, '$25 \\times 40 = 1\\,000$ Wh, que es 1 kWh.')]],
      },
      practica: {
        Ohm: ['electrico-pilas-ohm'],
        'El alambre también resiste': ['electrico-alambre-justo'],
        'Paso a paso: en serie el voltaje se reparte': ['electrico-serie-reparto'],
        'Paso a paso: en paralelo la corriente se suma': ['electrico-paralelo-agujas'],
        'Quitar un bombillo': ['electrico-quita-uno'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Camino cerrado y ley de Ohm; en serie se reparte el voltaje, en paralelo se suman las corrientes; energía = potencia × tiempo.',
    });
  }

  // ========================================================================================== 2 · cargas e imanes
  {
    // Un átomo de tres protones: gana o pierde electrones.
    const atomo = (v, K) => {
      const n = R(v.e), neta = 3 - n;
      let h = K.c(96, 92, 62, 'fn d') + K.c(96, 92, 24, 'ff') + K.t(96, 97, '3 +', '');
      [90, 210, 330, 30].slice(0, n).forEach(g => { const [x, y] = K.at(96, 92, 62, g); h += K.c(x, y, 9, 'fA') + K.t(x, y + 4, '−', 's tc'); });
      h += K.t(254, 40, 'protones: 3', 's tf') + K.t(254, 60, `electrones: ${n}`, 's ta');
      h += K.f(v.a, K.r(200, 74, 108, 34, neta ? 'fg' : 'fo', 8) + K.t(254, 96, neta === 0 ? 'neutro' : `carga ${neta > 0 ? '+' : '−'}${Math.abs(neta)}`, ''));
      h += K.f(v.b, K.t(96, 182, 'núcleo: no se mueve', 's tm') + K.t(254, 134, 'electrones:', 's tm') + K.t(254, 150, 'se pueden mudar', 's tm'));
      return h + K.f(v.c, K.t(170, 206, 'cargar: quitar o poner electrones', 's to'));
    };
    // Un globo y un paño de lana: tres electrones cambian de dueño.
    const frota = (v, K) => {
      let h = K.c(86, 86, 44, 'fa') + K.l(86, 130, 86, 154, 'lm') + K.t(86, 26, 'globo', 's') + K.r(206, 52, 100, 68, 'fg', 14) + K.t(256, 26, 'paño de lana', 's');
      h += K.t(86, 112, '+ − + − + −', 's tm') + K.t(256, 106, '+ − + − + −', 's tm');
      for (let i = 0; i < 3; i++) { const f = clip(v.n - i), x = K.lerp(228 + i * 28, 62 + i * 24, f), y = 72 - 26 * Math.sin(Math.PI * f); h += K.c(x, y, 7, 'fA') + K.t(x, y + 4, '−', 's tc'); }
      h += K.f(v.a, K.r(46, 162, 80, 26, 'fa', 8) + K.t(86, 180, 'carga −3', ''));
      h += K.f(v.b, K.r(216, 162, 80, 26, 'ff', 8) + K.t(256, 180, 'carga +3', ''));
      return h + K.f(v.c, K.t(170, 212, 'suma: −3 + 3 = 0. No se creó carga', 's to'));
    };
    // Un papelito neutro frente a un globo negativo: sus cargas se acomodan.
    const neutro = (v, K) => {
      const dx = -66 * v.m, x0 = 220 + dx;
      let h = K.f(v.g, K.c(70, 84, 40, 'fa') + [[52, 74], [88, 70], [60, 102], [90, 100], [72, 86]].map(([x, y]) => K.t(x, y, '−', '')).join('') + K.t(72, 144, 'globo negativo', 's ta'));
      h += K.r(x0, 60, 70, 48, 'fc', 4) + K.t(x0 + 35, 50, 'papel neutro', 's');
      [[20, 46], [46, 22], [30, 54]].forEach(([p, q], i) => { const y = 76 + i * 14; h += K.t(x0 + K.lerp(p, 11, v.s), y, '+', 's tf') + K.t(x0 + K.lerp(q, 59, v.s), y, '−', 's ta'); });
      h += K.f(v.f * (1 - v.m), K.ar(x0 - 4, 78, x0 - 50, 78, 'lo gr') + K.ar(x0 + 74, 92, x0 + 94, 92, 'lf'));
      h += K.f(v.f, K.t(170, 168, 'atracción: de cerca, fuerte', 's to') + K.t(170, 186, 'repulsión: de lejos, débil', 's tf'));
      return h + K.f(v.c, K.t(170, 208, 'el papel sigue neutro: solo se acomodó', 's tg') + K.t(170, 226, 'así se pega un globo a la pared', 's tm'));
    };
    // Un imán de barra y su campo.
    const LINEAS = ['M224 84 C250 30 90 30 116 84', 'M230 90 C310 0 30 0 110 90', 'M224 108 C250 162 90 162 116 108', 'M230 102 C310 192 30 192 110 102'];
    const barra = (K, y) => K.r(110, y, 60, 24, 'fa', 3) + K.r(170, y, 60, 24, 'ff', 3) + K.t(140, y + 17, 'S', '') + K.t(200, y + 17, 'N', '');
    const brujula = (K, x, y, g, r = 10) => K.c(x, y, r, 'fc') + K.ar(...K.at(x, y, r - 3, g + 180), ...K.at(x, y, r - 3, g), 'lf');
    const campo = (v, K) => {
      let h = K.f(v.a, '<ellipse class="xf fn d" cx="170" cy="96" rx="156" ry="84"/>' + K.t(300, 26, 'campo', 's tm'));
      h += K.f(v.b, LINEAS.map(d => `<path class="xl lm" d="${d}"/>`).join('') + K.ar(178, 43.5, 164, 43.5, 'lm') + K.ar(178, 148.5, 164, 148.5, 'lm'));
      h += K.f(v.e, LINEAS.map(d => `<path class="xl lg d gr" d="${d}"/>`).join(''));
      h += barra(K, 84) + K.f(v.c, K.t(262, 126, 'fuerte', 's tf') + K.t(78, 126, 'fuerte', 's tf'));
      h += K.f(v.d, brujula(K, 262, 96, 0) + brujula(K, 78, 96, 0) + brujula(K, 170, 22.5, 180) + brujula(K, 170, 169.5, 180));
      return h + K.f(v.e, K.t(170, 198, 'limaduras de hierro: dibujan las líneas', 's tg'));
    };
    // De Oersted al electroimán: n vueltas, c interruptor cerrado.
    const electro = (v, K) => {
      const n = R(v.n), on = v.c >= 0.5, clips = on && v.b > 0.5 ? (n >= 8 ? 6 : 3) : 0, w = on ? 2 : 0;
      let h = (v.o > 0.5 ? hilo('M20 22 L160 22', 3) : K.l(20, 22, 160, 22, 'lm gr')) + K.c(90, 46, 12, 'fc') + K.ar(...K.at(90, 46, 9, 180 - 90 * v.o), ...K.at(90, 46, 9, -90 * v.o), 'lf');
      h += K.t(250, 26, 'cable recto y brújula', 's tm') + K.f(v.o, K.t(250, 44, 'con corriente: la aguja gira', 's tg'));
      h += K.f(v.b, K.r(84, 106, 192, 12, 'fz', 4) + K.t(56, 150, 'clavo de', 's tm') + K.t(56, 164, 'hierro', 's tm'));
      let bob = '';
      for (let i = 0; i < n; i++) bob += espira(K, 112 + i * 136 / (n - 1), 112, 18);
      bob += hilo('M112 130 L112 178 L160 178', w) + hilo('M248 130 L248 150', w) + hilo('M248 166 L248 178 L180 178', w) + (on ? hilo('M248 150 L248 166', w) : K.l(248, 150, 261, 163));
      bob += K.l(160, 168, 160, 188) + K.l(180, 172, 180, 184, 'gr') + K.t(180, 86, `${n} vueltas`, 's ta') + K.t(266, 162, on ? 'cerrado' : 'abierto', on ? 's to' : 's tm', 'start');
      h += K.f(v.a, bob);
      for (let i = 0; i < clips; i++) h += K.r(280, 104 + i * 12, 8, 10, 'fg', 3);
      return h + K.f(v.b, K.t(296, 202, `${clips} clips`, 's'));
    };
    // Un generador: agua, turbina, imán que gira y bobina.
    const genera = (v, K) => {
      const gira = v.c > 0.5, luz = v.d > 0.5;
      let h = `<g${gira ? ' class="xv-gira" style="--t:1.4s"' : ''}>${K.r(190, 122, 22, 20, 'fa', 3) + K.r(212, 122, 22, 20, 'ff', 3)}</g>` + K.t(212, 168, 'imán', 's tm');
      for (let i = 0; i < 4; i++) h += espira(K, 258 + i * 10, 132, 22, 5);
      h += K.t(273, 176, 'bobina', 's tm') + hilo('M258 110 L258 44 L288 44', luz ? 3 : 0) + hilo('M288 154 L326 154 L326 44 L320 44', luz ? 3 : 0) + foco(K, 304, 44, luz ? 0.8 : 0);
      h += K.f(v.a, K.r(8, 30, 56, 50, 'fa', 4) + K.t(36, 22, 'represa', 's ta') + K.t(36, 60, 'agua', 's') + '<path class="xl la gr" d="M64 70 L92 112"/>');
      h += K.f(v.b, `<g${v.b > 0.5 ? ' class="xv-gira" style="--t:2s"' : ''}>${K.c(110, 132, 24, 'fn') + [0, 45, 90, 135].map(a => K.l(...K.at(110, 132, 24, a), ...K.at(110, 132, 24, a + 180), 'la')).join('')}</g>` + K.t(110, 176, 'turbina', 's tm'));
      h += K.f(v.c, K.l(134, 132, 190, 132, 'gr') + K.t(162, 122, 'eje', 's tm'));
      h += K.f(v.d, K.t(212, 92, 'corriente', 's to'));
      h += K.f(v.e, K.t(96, 200, 'dinamo: lo mueve la rueda', 's tg') + K.t(254, 200, 'molino: el viento', 's tg'));
      return h + K.f(v.f, K.t(170, 222, 'movimiento → imán que gira → corriente', 's to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const bob4 = (K, x) => [0, 1, 2, 3].map(i => espira(K, x + 50 + i * 10, 84, 22, 5)).join('') + K.pl([[x + 50, 62], [x + 124, 62], [x + 124, 71]]) + K.pl([[x + 80, 106], [x + 124, 106], [x + 124, 97]]);
    const errores = creencias([
      [(K, x, bien) => K.c(x + 30, 58, 9, 'ff') + K.c(x + 62, 58, 9, 'fa') + K.t(x + 112, 62, 'fuerza 100', 's') + K.c(x + 30, 104, 9, 'ff') + K.c(x + 94, 104, 9, 'fa') + K.t(x + 79, 138, bien ? 'al doble: fuerza 25' : 'al doble: fuerza 50', bien ? 's to' : 's tf'),
        '«al doble de distancia, la mitad»', 'al doble: se divide entre 4'],
      [(K, x, bien) => K.r(x + 34, 76, 44, 16, 'ff', 3) + bob4(K, x) + foco(K, x + 124, 84, bien ? 0 : 0.6) + K.t(x + 79, 138, bien ? 'quieto: apagado' : 'quieto: prende', bien ? 's to' : 's tf'),
        '«un imán fuerte y quieto da corriente»', 'sin cambio no hay corriente'],
      [(K, x, bien) => K.r(x + 22, 72, 44, 22, 'ff', 3) + K.t(x + 44, 88, 'imán', 's') + K.r(bien ? x + 104 : x + 68, 64, 26, 38, 'fz', 4) + K.t(x + 79, 138, bien ? 'el aluminio no se pega' : 'el aluminio se pega', bien ? 's to' : 's tf'),
        '«un imán atrae cualquier metal»', 'solo hierro, níquel y cobalto'],
    ]);

    xpDetalla('icf-cn-electrico-2', {
      antes: [
        ['Desde cero: de qué está hecha la carga',
          xpMira('dibujo', 'Toda la materia está hecha de átomos, y en cada átomo hay cargas **positivas** y **negativas**.', { dib: atomo, v: { e: 3, a: 0, b: 0, c: 0 }, alto: 214 }, [
            ['En la lección del átomo viste protones, con carga positiva, y electrones, con carga negativa.', {}],
            ['Con tantos electrones como protones, las cargas se compensan: el átomo es neutro.', { a: 1 }],
            ['Los protones están amarrados en el núcleo. Los electrones de afuera sí se pueden mudar.', { b: 1 }],
            ['Si pierde un electrón, sobra un positivo: queda con carga positiva.', { e: 2 }],
            ['Si gana uno, sobra un negativo: queda con carga negativa.', { e: 4 }],
            ['Cargar un objeto es eso: quitarle o ponerle electrones. Los protones no se mueven.', { c: 1 }],
          ], 'Neutro: igual número de positivas y negativas. Cargado: le sobran o le faltan electrones.'),
          xpHaz('dibujo', 'Un objeto tiene **6 protones**. Mueve sus **electrones** hasta dejarlo con carga **−2**.', {
            dib: (v, K) => { let h = K.t(24, 38, 'protones', 's tm', 'start') + K.t(24, 78, 'electrones', 's tm', 'start'); for (let i = 0; i < 6; i++) h += K.c(112 + i * 24, 34, 9, 'ff') + K.t(112 + i * 24, 38, '+', 's'); for (let i = 0; i < v.e; i++) h += K.c(112 + i * 24, 74, 9, 'fA') + K.t(112 + i * 24, 78, '−', 's tc'); const q = 6 - v.e; return h + K.t(170, 116, `carga neta: ${q === 0 ? '0 (neutro)' : (q > 0 ? '+' : '−') + Math.abs(q)}`, 'b'); },
            v: { e: 6 }, metas: { e: 8 }, alto: 190, dice: v => (v.e > 6 ? 'Le sobran electrones: la carga es negativa.' : v.e < 6 ? 'Le faltan electrones: la carga es positiva.' : 'Tantos electrones como protones: neutro.'),
            manijas: [{ k: 'e', min: 3, max: 9, paso: 1, et: 'Electrones del objeto' }],
            pista: 'Carga negativa quiere decir que hay más electrones que protones. ¿Cuántos más?' }, 'Con 8 electrones y 6 protones sobran dos negativos: carga −2.')],
      ],
      luego: {
        'Desde cero: la carga eléctrica': [
          ['Cargar por frotamiento',
            xpMira('dibujo', 'Al **frotar** dos materiales, algunos electrones pasan de uno al otro. Mira un globo y un paño de lana.', { dib: frota, v: { n: 0, a: 0, b: 0, c: 0 }, alto: 222 }, [
              ['Un globo y un paño de lana empiezan neutros: cada uno con sus cargas en equilibrio.', {}],
              ['Al frotarlos se tocan muy de cerca, y un electrón salta de la lana al globo.', { n: 1 }],
              ['El globo agarra los electrones con más fuerza: por eso van en ese sentido.', { n: 3 }],
              ['El globo queda con electrones de más: carga negativa.', { a: 1 }],
              ['A la lana le faltan esos mismos electrones: queda positiva, en la misma cantidad.', { b: 1 }],
              ['No se creó carga: solo cambió de dueño. La suma sigue siendo cero.', { c: 1 }],
            ], 'Frotar no crea carga: pasa electrones de un cuerpo al otro. Uno queda negativo y el otro, igual de positivo.'),
            xpHaz('dibujo', 'Una regla se frota con un trapo y a la regla llegan **5 electrones**. Pon la carga con que queda el **trapo**.', {
              dib: (v, K) => { const s = v.t - 5, sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x); return K.r(30, 30, 130, 26, 'fa', 4) + K.t(95, 48, 'regla: −5', '') + K.r(200, 22, 100, 44, 'fg', 12) + K.t(250, 49, `trapo: ${sg(v.t)}`, '') + K.t(170, 100, `suma de las dos cargas: ${sg(s)}`, s ? 's tf' : 's to') + K.t(170, 122, 'antes de frotar, la suma era 0', 's tm'); },
              v: { t: 0 }, metas: { t: 5 }, alto: 194, dice: v => (v.t === 5 ? 'Lo que ganó la regla lo perdió el trapo: la suma sigue en cero.' : 'Antes de frotar la suma era cero. Frotar no crea ni destruye carga.'),
              manijas: [{ k: 't', min: -6, max: 6, paso: 1, et: 'Carga del trapo', rot: v => (v.t > 0 ? '+' : v.t < 0 ? '−' : '') + Math.abs(v.t) }],
              pista: 'Los electrones que llegaron a la regla salieron del trapo. ¿Qué le sobra ahora al trapo?' }, 'El trapo perdió 5 electrones: le sobran 5 positivas. Queda en +5 y la suma sigue en cero.')],
          ['Por qué atrae a lo neutro',
            xpMira('dibujo', 'Un objeto cargado atrae también a uno **neutro**, como un papelito. No es magia: las cargas del papel se **acomodan**.', { dib: neutro, v: { g: 0, s: 0, f: 0, m: 0, c: 0 }, alto: 234 }, [
              ['Un papelito es neutro: tiene igual cantidad de cargas positivas y negativas, revueltas.', {}],
              ['Se acerca un globo con carga negativa. Las cargas del papel lo sienten.', { g: 1 }],
              ['Las negativas del papel se corren hacia el lado lejano; las positivas quedan cerca.', { s: 1 }],
              ['El globo atrae a las positivas, que están cerca, y repele a las negativas, que están lejos.', { f: 1 }],
              ['Más cerca, más fuerza: la atracción gana y el papel salta hacia el globo.', { m: 1 }],
              ['El papel sigue neutro: solo se acomodó. Igual se pega a la pared un globo frotado.', { c: 1 }],
            ], 'Un objeto cargado atrae a uno neutro porque las cargas del neutro se acomodan: las contrarias quedan más cerca.'),
            xpHaz('dibujo', 'Ahora se acerca una barra **positiva** a una bolita neutra. Acomoda las cargas **negativas** de la bolita como quedan.', {
              dib: (v, K) => { const k = v.k; let h = K.r(30, 38, 26, 74, 'ff', 4) + [56, 80, 104].map(y => K.t(43, y, '+', '')).join('') + K.t(43, 26, 'barra', 's') + K.c(226, 75, 40, 'fc') + K.t(226, 26, 'bolita neutra', 's'); [0, 1, 2].forEach(i => { const y = 59 + i * 20, d = k === 0 ? (i % 2 ? 9 : -9) : 0; h += K.t(226 - 24 * k + d, y, '−', 'ta') + K.t(226 + 24 * k - d, y, '+', 'tf'); }); return h + (k === 1 ? K.ar(178, 75, 112, 75, 'lo gr') : k === -1 ? K.t(132, 81, '?', 'b tm') : ''); },
              v: { k: 0 }, metas: { k: 1 }, alto: 194, dice: v => (v.k === 1 ? 'Las negativas quedan cerca de la barra positiva: la atracción gana.' : v.k === -1 ? 'Una barra positiva no empuja a las negativas: las atrae.' : 'Cerca de una barra cargada las cargas no se quedan revueltas.'),
              manijas: [{ k: 'k', min: -1, max: 1, paso: 1, et: 'Cargas negativas: lejos (izq.) o cerca (der.)', rot: () => '' }],
              pista: 'Cargas de signo contrario se atraen: ¿hacia dónde se corren las negativas?' }, 'Las negativas se corren hacia la barra positiva. Quedan más cerca que las positivas y la bolita es atraída.')],
        ],
        Cargas: [
          ['Paso a paso: Coulomb y la distancia',
            simMira('electrico-coulomb', 'La fuerza entre dos cargas se divide entre la **distancia multiplicada por sí misma**. Es la ley de Coulomb.', { d: 1, q: 1, s: 0 }, [
              ['Dos cargas a un cuadro de distancia se atraen con una fuerza de 720.', {}],
              ['Al doble de distancia no queda la mitad: se divide entre 2 por 2. Quedan 180.', { d: 2 }, '$720 \\div 4 = 180$'],
              ['Al triple, se divide entre 3 por 3: queda la novena parte, 80.', { d: 3 }, '$720 \\div 9 = 80$'],
              ['A cuatro veces la distancia, se divide entre 4 por 4: un dieciseisavo, 45.', { d: 4 }, '$720 \\div 16 = 45$'],
              ['Al revés también: si se acercan a la mitad, la fuerza se multiplica por 4.', { d: 2 }, '$45 \\times 4 = 180$'],
              ['Con signos iguales la cuenta es idéntica; solo cambia que se repelen.', { s: 1 }],
            ], 'La distancia cuenta al cuadrado y al contrario: ×2 → ÷4, ×3 → ÷9, ×4 → ÷16.'),
            simHaz('electrico-coulomb', 'Las cargas están a 1 cuadro y la fuerza es 720. **Aléjalas** hasta que la fuerza sea la **novena parte**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d'], hasta: c => simCasi(c.F, 80), sol: { d: 3 },
                predice: { q: 'Para que quede la novena parte, la distancia debe ser…', ops: ['el triple', 'nueve veces mayor', 'cuatro veces y media mayor'], bien: 0, porque: 'La distancia se multiplica por sí misma: 3 por 3 da el 9 que divide.' } },
              'Al triple de distancia, $720 \\div 9 = 80$: la novena parte.')],
          ['Paso a paso: Coulomb con dos cambios',
            simMira('electrico-coulomb', 'La **carga** también cuenta, pero **sin cuadrado**. Si cambian dos cosas, se hace **un cambio a la vez**.', { d: 1, q: 1, s: 0 }, [
              ['Si una carga se duplica, la fuerza se duplica: la carga cuenta tal cual.', { q: 2 }, '$720 \\times 2 = 1\\,440$'],
              ['Con una carga triple, la fuerza es triple.', { q: 3 }, '$720 \\times 3 = 2\\,160$'],
              ['Ahora cambia también la distancia. Ya hiciste el cambio de la carga: por 3.', {}],
              ['Después la distancia: al doble, se divide entre 4. Quedan 540.', { d: 2 }, '$2\\,160 \\div 4 = 540$'],
              ['Con centímetros, busca primero el factor: de 3 cm a 12 cm la distancia se multiplicó por 4.', { d: 4 }, '$12 \\div 3 = 4$ y $2\\,160 \\div 16 = 135$'],
              ['Orden seguro: halla el factor; si es de distancia, multiplícalo por sí mismo; luego opera.', {}],
            ], 'Carga: la fuerza cambia igual que ella. Distancia: al cuadrado y al contrario. Un cambio a la vez.'),
            simHaz('electrico-coulomb', 'Mueve la **distancia** y la **carga** hasta que la fuerza sea exactamente **360**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d', 'q'], hasta: c => simCasi(c.F, 360), sol: { d: 2, q: 2 } },
              'Carga doble: $720 \\times 2 = 1\\,440$. Distancia doble: $1\\,440 \\div 4 = 360$.')],
        ],
        Imanes: [['Polos y campo de un imán',
          xpMira('dibujo', 'Un imán actúa **sin tocar**. La zona donde se siente su efecto es su **campo magnético**, y se puede dibujar.', { dib: campo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Un imán tiene dos polos, norte y sur. Ahí es donde atrae con más fuerza.', {}],
            ['Alrededor del imán hay una zona donde se siente su efecto: su campo magnético.', { a: 1 }],
            ['El campo se dibuja con líneas que salen del polo norte y entran por el sur.', { b: 1 }],
            ['Donde las líneas van más juntas, cerca de los polos, el campo es más fuerte.', { c: 1 }],
            ['Una brújula puesta en el campo gira hasta quedar a lo largo de la línea que pasa por ahí.', { d: 1 }],
            ['Las limaduras de hierro hacen lo mismo: dibujan las líneas sobre un papel.', { e: 1 }],
          ], 'El campo sale del polo norte y entra por el sur; es más fuerte cerca de los polos. La brújula sigue sus líneas.'),
          xpHaz('dibujo', 'La brújula está **encima** del centro del imán. Gira su **aguja** hasta dejarla como la pone el campo.', {
            dib: (v, K) => '<path class="xl ls" d="M224 96 C250 42 90 42 116 96"/><path class="xl ls" d="M230 102 C310 12 30 12 110 102"/>' + barra(K, 96) + brujula(K, 170, 46, v.g, 17) + K.t(170, 142, 'la flecha es el norte de la aguja', 's tm'),
            v: { g: 90 }, metas: { g: 180 }, alto: 204, dice: v => (v.g === 180 ? 'La aguja quedó a lo largo de la línea, con la punta hacia donde va el campo.' : v.g === 0 ? 'Quedó a lo largo de la línea, pero al revés: mira hacia dónde va el campo.' : 'La aguja no cruza las líneas del campo: se acuesta a lo largo de ellas.'),
            manijas: [{ k: 'g', min: 0, max: 270, paso: 90, et: 'Giro de la aguja', rot: () => '' }],
            pista: 'Fuera del imán, el campo va del polo norte al polo sur. ¿De qué lado queda el sur?' }, 'Encima del imán la línea va del norte al sur: la punta de la aguja mira hacia el lado del polo sur.')]],
        'De ida y vuelta': [
          ['El electroimán: un imán con interruptor',
            xpMira('dibujo', 'Una **corriente** produce magnetismo. Enrollando el cable en un clavo se arma un imán que se **prende y se apaga**.', { dib: electro, v: { o: 0, a: 0, b: 0, c: 0, n: 4 }, alto: 212 }, [
              ['En 1820, Oersted vio girar la aguja de una brújula cerca de un cable con corriente.', { o: 1 }],
              ['Conclusión: toda corriente eléctrica produce magnetismo a su alrededor.', {}],
              ['Si el cable se enrolla en muchas vueltas, los efectos de todas se suman.', { a: 1 }],
              ['Con un clavo de hierro adentro el efecto crece mucho: es un electroimán.', { b: 1 }],
              ['Con el interruptor cerrado pasa corriente y el clavo atrae clips.', { c: 1 }],
              ['Se abre el interruptor: sin corriente deja de ser imán y los clips caen.', { c: 0 }],
              ['Más vueltas o más corriente lo hacen más fuerte. Así trabaja la grúa de chatarra.', { c: 1, n: 8 }],
            ], 'Corriente → magnetismo. Electroimán: bobina con hierro adentro; se prende, se apaga y se gradúa.'),
            xpHaz('dibujo', 'Arma un electroimán que levante exactamente **4 clips**: elige las **vueltas** y cierra el **interruptor**.', {
              dib: (v, K) => { const on = v.on === 1, k = on ? v.n / 10 : 0, m = v.n / 5; let h = K.r(60, 40, 200, 12, 'fz', 4); for (let i = 0; i < m; i++) h += espira(K, 76 + i * 160 / (m - 1), 46, 15, 4); for (let i = 0; i < k; i++) h += K.r(264, 38 + i * 12, 8, 10, 'fg', 3); return h + K.t(160, 22, `${v.n} vueltas`, 's ta') + K.t(160, 86, on ? 'pasa corriente' : 'sin corriente', on ? 's to' : 's tm') + K.t(304, 62, `${k}`, 'b') + K.t(304, 80, 'clips', 's tm'); },
              v: { n: 20, on: 0 }, metas: { n: 40, on: 1 }, alto: 204, dice: v => (v.on === 1 ? 'Con corriente, cada 10 vueltas levantan un clip más.' : 'Sin corriente, el clavo con alambre no atrae nada.'),
              manijas: [{ k: 'n', min: 10, max: 50, paso: 10, et: 'Vueltas de alambre' }, { k: 'on', min: 0, max: 1, paso: 1, et: 'Interruptor: abierto (izq.) o cerrado (der.)', rot: () => '' }],
              pista: 'Sin corriente no hay imán. Con corriente, mira cuántos clips levanta cada grupo de vueltas.' }, 'Con el interruptor cerrado y 40 vueltas levanta 4 clips; al abrirlo, los suelta todos.')],
          ['La inducción: algo tiene que cambiar',
            simMira('electrico-induce', 'El camino de vuelta: un **imán** puede producir **corriente** en una bobina, pero solo si algo **cambia**.', { vel: 0, im: 1 }, [
              ['Una bobina conectada a un bombillo, sin pila. Dentro hay un imán quieto: nada pasa.', {}],
              ['Aunque el imán sea más fuerte, si está quieto el bombillo sigue apagado.', { im: 3 }],
              ['Al mover el imán, el campo dentro de la bobina cambia y empuja los electrones.', { im: 1, vel: 1 }],
              ['Eso es la inducción: un campo magnético que cambia produce corriente.', {}],
              ['Si se mueve más rápido, el cambio es más brusco y hay más corriente.', { vel: 3 }],
              ['Con un imán más fuerte, todavía más corriente.', { im: 3 }],
              ['En cuanto el imán se detiene, la corriente desaparece: no basta con que esté ahí.', { vel: 0 }],
            ], 'Inducción: aparece corriente mientras el campo magnético cambia. Imán quieto, aunque sea fuerte: nada.'),
            simHaz('electrico-induce', 'El imán está quieto en la bobina. Prueba con uno **más fuerte** y después consigue que el bombillo **prenda**.',
              { v: { vel: 0, im: 1 }, mueve: ['im', 'vel'], hasta: c => c.luz > 0, sol: { vel: 1 },
                predice: { q: 'Con el imán quieto, si se cambia por uno más fuerte, el bombillo…', ops: ['sigue apagado', 'prende un poco', 'prende mucho'], bien: 0, porque: 'Sin movimiento el campo en la bobina no cambia, por fuerte que sea el imán.' } },
              'Solo al mover el imán cambia el campo dentro de la bobina y aparece corriente.')],
          ['El generador: inducción en grande',
            xpMira('dibujo', 'Casi toda la electricidad que usas sale de un **generador**: un imán que gira sin parar frente a una bobina.', { dib: genera, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 230 }, [
              ['Para tener corriente todo el tiempo hay que mover un imán frente a una bobina sin parar.', {}],
              ['En una hidroeléctrica, el agua de la represa baja por una tubería con mucha fuerza.', { a: 1 }],
              ['El agua empuja las aspas de una turbina y la hace girar.', { b: 1 }],
              ['La turbina hace girar un imán que está unido a su eje.', { c: 1 }],
              ['El imán gira frente a la bobina: el campo cambia todo el tiempo y hay corriente.', { d: 1 }],
              ['Un dinamo de bicicleta hace lo mismo con la rueda, y un molino de viento, con el aire.', { e: 1 }],
              ['Siempre es igual: algo mueve el imán y el movimiento se vuelve electricidad.', { f: 1 }],
            ], 'Generador: agua, viento o vapor hacen girar un imán frente a una bobina. Es inducción sin pausa.'),
            simHaz('electrico-induce', 'En un generador el imán no para. Consigue el **mayor brillo**: sube la **rapidez** y la **fuerza del imán**.',
              { v: { vel: 1, im: 1 }, mueve: ['vel', 'im'], hasta: c => simCasi(c.luz, 9), sol: { vel: 3, im: 3 } },
              'Cuanto más rápido cambia el campo y más fuerte es el imán, más corriente se induce.')],
        ],
        'Más difícil: la brújula y la Tierra': [['Lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas sobre cargas e imanes que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
            ['Primera idea: al doble de distancia, la fuerza entre dos cargas baja a la mitad.', { p: 1 }],
            ['No: la distancia cuenta al cuadrado. Al doble, queda la cuarta parte.', { r: 1 }],
            ['Segunda idea: un imán muy fuerte, quieto en una bobina, mantiene la corriente.', { p: 2, r: 0 }],
            ['No: sin movimiento el campo no cambia y el bombillo sigue apagado.', { r: 1 }],
            ['Tercera idea: como es de metal, una lata de aluminio se pega al imán.', { p: 3, r: 0 }],
            ['No: el imán atrae hierro, níquel y cobalto. Al aluminio y al cobre no.', { r: 1 }],
          ], 'La distancia va al cuadrado; la inducción necesita un cambio; el imán no atrae todos los metales.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una carga se aleja a 5 veces la distancia: la fuerza queda 25 veces menor'], ['Un imán muy fuerte y quieto junto a una bobina mantiene encendido un bombillo'], ['Al frotar una regla, la regla y el trapo quedan con cargas contrarias y del mismo tamaño'], ['Una moneda de cobre se pega a un imán porque es de metal']], pista: 'Revisa en cada frase qué va al cuadrado, qué tiene que cambiar y qué metales atrae un imán.' }, '$5 \\times 5 = 25$, y al frotar la carga solo cambia de dueño.')]],
      },
      practica: {
        'Por qué atrae a lo neutro': ['electrico-pendulos'],
        'Paso a paso: Coulomb con dos cambios': ['electrico-coulomb-doble'],
        'Polos y campo de un imán': ['electrico-anillos-flotan'],
        'El electroimán: un imán con interruptor': ['electrico-grua-clips'],
        'El generador: inducción en grande': ['electrico-induce-brillo'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Frotar muda electrones; la fuerza va con la distancia al cuadrado; la corriente da imán y el imán que se mueve da corriente.',
    });
  }

  // Los pasos con simulación de estas dos lecciones cuentan como práctica añadida (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-electrico-1', 'icf-cn-electrico-2']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
;
//#archivo js/explora-det-icf-cn-energia.js
// Lecciones muy detalladas del mundo «icf-cn-energia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Energía y Calor», para quien no sabe nada de física: el julio, m·g·h y ½·m·v·v letra por letra, a dónde va la
// energía con roce, los tres caminos del calor, aislantes, el enfriamiento que se aplana y el color. Ejemplos propios.
// Tres modelos de simulación nuevos (kit SIM): `energia-roce`, `energia-vaso` y `energia-cajas`.
{
  const R = Math.round, r1 = x => Math.round(x * 10) / 10;
  const ve = x => String(r1(x)).replace('-', '−');   // un decimal, en pantalla
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;

  // ------------------------------------------------------------------------------------------------ modelos de simulación
  // Un carro de 2 kg baja desde 10 m por una rampa recta de 30° (g = 10): por cada metro que baja recorre 2 m de pista. El
  // roce (una fuerza de f newtons) convierte f × distancia en calor; lo demás de la potencial perdida se vuelve cinética.
  SIM.modelos['energia-roce'] = {
    alto: 176, v: { h: 10, f: 0 },
    mandos: { h: { min: 0, max: 10, paso: 1, et: 'Altura del carro (m)' }, f: { min: 0, max: 5, paso: 1, et: 'Roce de la pista (N)' } },
    calc(v) {
      const Ep = 20 * v.h, Q = v.f * 2 * (10 - v.h), Ec = 200 - Ep - Q;
      return { Ep, Q, Ec, vel: Math.sqrt(Math.max(0, Ec)) };   // con 2 kg, ½·2·v² = Ec
    },
    dib(v, K, c) {
      const X = h => 22 + (10 - h) * 16.5, Y = h => 150 - h * 11;
      let h = K.l(X(10), Y(10), X(0), Y(0), 'gr') + K.l(14, 152, 200, 152, 'lm') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d');
      for (let i = 1; i <= 9 && v.f; i++) h += K.l(X(i), Y(i) + 4, X(i) - v.f * 1.2, Y(i) + 4 + v.f * 1.8, 'lf');   // pista áspera
      h += VV.bola(X(v.h) + 5, Y(v.h) - 9, 9, 'fA') + K.t(Math.min(168, X(v.h) + 18), Math.max(16, Y(v.h) - 22), `${simV(v.h)} m`, 's', 'start');
      h += VV.barra(214, 34, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 74, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
      h += VV.barra(214, 114, 112, 12, c.Q / 200, 'fF', 'Calor', `${simV(c.Q)} J`);
      return h + K.t(214, 148, 'Total: 200 J', 's tm', 'start') + K.t(214, 168, `Rapidez: ${ve(c.vel)} m/s`, 's', 'start');
    },
    lee: (v, c) => `$E_p + E_c + \\text{calor} = ${simX(c.Ep)} + ${simX(c.Ec)} + ${simX(c.Q)} = 200\\ \\text{J}$`,
    dice: (v, c) => (v.h === 10 ? 'Arriba y quieto: los 200 J son potencial y el roce aún no ha hecho nada.'
      : !v.f ? 'Sin roce, todo lo que pierde la potencial lo gana la cinética.'
        : `El roce ya convirtió ${simV(c.Q)} J en calor: por eso la cinética es menor que sin roce.`),
  };

  // Chocolate a 90 °C en un cuarto a 20 °C: se enfría más rápido cuanto mayor es la diferencia con el cuarto (ley de
  // enfriamiento de Newton, T = 20 + 70·e^(−k·t)); k depende del material del vaso: icopor 0.015, vidrio 0.04, metal 0.08 por minuto.
  SIM.modelos['energia-vaso'] = {
    alto: 176, v: { m: 3, t: 0 },
    mandos: { m: { min: 1, max: 3, paso: 1, et: 'Vaso: 1 icopor · 2 vidrio · 3 metal' }, t: { min: 0, max: 60, paso: 5, et: 'Minutos sobre la mesa' } },
    calc(v) {
      const i = xpClamp(R(v.m), 1, 3) - 1, k = [0.015, 0.04, 0.08][i], T = t => 20 + 70 * Math.exp(-k * t);
      return { T: T(v.t), dif: T(v.t) - 20, baja10: v.t >= 10 ? T(v.t - 10) - T(v.t) : null, i, nombre: ['icopor', 'vidrio', 'metal'][i] };
    },
    dib(v, K, c) {
      const M = SIM.modelos['energia-vaso'], T = t => M.calc({ m: v.m, t }).T, tono = ['fc', 'fa', 'fz'][c.i];
      const g = VV.ejes(168, 136, 150, 100, { xmax: 60, ymax: 100, xp: 20, yp: 50, xl: 'minutos' });
      let h = K.r(26, 50, 68, 84, tono, 8) + K.r(22, 44, 76, 10, tono, 4) + K.r(34, 62, 52, 64, 'fa sn', 0);
      h += `<rect class="xf ff sn" x="34" y="62" width="52" height="64" opacity="${K.n(xpClamp(c.dif / 70, 0, 1))}"/>`;   // más rojo, más caliente
      h += VV.num(60, 30, R(c.T), '°C') + K.t(60, 154, `vaso de ${c.nombre}`, 's');
      h += K.l(168, g.py(20), 318, g.py(20), 'lo d') + K.t(318, g.py(20) + 14, 'cuarto: 20 °C', 's to', 'end') + g.h;
      const todo = [], hecho = [];
      for (let t = 0; t <= 60; t += 2.5) { todo.push([g.px(t), g.py(T(t))]); if (t <= v.t) hecho.push([g.px(t), g.py(T(t))]); }
      h += K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(g.px(v.t), g.py(c.T), 'fA');
      return h + (c.baja10 == null ? K.t(322, 22, 'temperatura (°C)', 's tm', 'end') : K.t(322, 22, `últimos 10 min: −${ve(c.baja10)} °C`, 's tg', 'end'));
    },
    lee: (v, c) => `$${simX(r1(c.T))}\\ ^{\\circ}\\text{C}$ · le faltan ${ve(c.dif)} °C para igualar al cuarto`,
    dice: (v, c) => (v.t === 0 ? 'Recién servido: 90 °C en un cuarto a 20 °C.'
      : c.dif < 1 ? 'Ya casi está a 20 °C: en equilibrio con el cuarto, el calor deja de pasar.'
        : c.baja10 == null ? 'Empieza a enfriarse: el calor pasa del chocolate al aire del cuarto.'
          : `En los últimos 10 minutos bajó ${ve(c.baja10)} °C: cada vez baja más despacio.`),
  };

  // Dos cajas iguales al sol, con el aire a 25 °C. Cada una sube hacia 25 + 40·a (a: la parte de la radiación que absorbe:
  // negra 0.9, gris 0.55, blanca 0.2) con el mismo ritmo: T = 25 + 40·a·(1 − e^(−t/15)).
  SIM.modelos['energia-cajas'] = {
    alto: 170, v: { t: 0, g: 1 },
    mandos: { t: { min: 0, max: 40, paso: 5, et: 'Minutos al sol' }, g: { min: 1, max: 3, paso: 1, et: 'Caja 2: 1 blanca · 2 gris · 3 negra' } },
    calc(v) {
      const i = xpClamp(R(v.g), 1, 3) - 1, k = 1 - Math.exp(-v.t / 15), a = [0.2, 0.55, 0.9][i], Tn = 25 + 36 * k, T2 = 25 + 40 * a * k;
      return { Tn, T2, a, dif: Tn - T2, nombre: ['blanca', 'gris', 'negra'][i] };
    },
    dib(v, K, c) {
      // Los únicos colores escritos del archivo: el de las cajas mismas (negro, gris y blanco reales, iguales en los dos temas).
      const pintura = { negra: '#15171c', gris: '#8a8f98', blanca: '#ffffff' };
      const caja = (x, s, nombre, a, T) => `<rect class="xl lm" x="${x - 38}" y="92" width="76" height="46" rx="5" style="fill:${pintura[nombre]}"/>`
        + K.t(x + s * 24, 84, nombre, 's tm') + K.t(x, 160, `${ve(T)} °C`, 'b')
        + VV.flecha(170 + s * 12, 34, x - s * 36, 86, 'lg')                                                           // la radiación que llega
        + VV.flecha(x - s * 28, 88, x - s * 28 + s * 0.55 * 46 * (1 - a), 88 - 0.83 * 46 * (1 - a), 'lm');            // la que rebota
      let h = K.c(170, 24, 13, 'fG') + K.l(14, 139, 326, 139, 'lm') + caja(76, -1, 'negra', 0.9, c.Tn) + caja(264, 1, c.nombre, c.a, c.T2);
      if (c.dif > 0.05) h += K.t(170, 106, 'diferencia', 's tm') + K.t(170, 124, `${ve(c.dif)} °C`, 's tg');
      return h;
    },
    lee: (v, c) => `negra: $${simX(r1(c.Tn))}\\ ^{\\circ}\\text{C}$ · ${c.nombre}: $${simX(r1(c.T2))}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (v.t === 0 ? 'Todavía no les ha dado el sol: las dos están a 25 °C, como el aire.'
      : c.nombre === 'negra' ? 'Dos cajas negras absorben lo mismo: se calientan igual.'
        : `La negra absorbe más radiación: ya le lleva ${ve(c.dif)} °C a la ${c.nombre}.`),
  };

  // ============================================================================================ 1 · energía mecánica
  {
    // El julio, el milijulio y el decímetro.
    const julio = (v, K) => {
      const y = 122 - 50 * v.s;
      let h = K.l(18, 132, 116, 132, 'lm') + K.f(v.a, K.c(56, y - 10, 11, 'ff') + K.l(56, y - 21, 60, y - 28, 'lo gr') + K.t(60, 152, 'manzana: 100 g', 's'));
      h += K.f(v.s, K.cota(88, 122, 88, 72, '1 m'));
      h += K.f(v.b, K.t(232, 34, 'subirla 1 m pide 1 J', '') + K.t(232, 54, 'J: julio, la unidad de energía', 's tm'));
      h += K.f(v.c, K.r(150, 72, 164, 14, 'fc', 7) + K.r(150, 72, 164 * (v.d ? 0.5 : 1), 14, 'fA', 7) + K.t(232, 104, v.d ? '0.5 J = 500 mJ' : '1 J = 1 000 mJ', 'ta'));
      h += K.f(v.c, K.t(232, 124, 'mJ: milijulio, la milésima', 's tm'));
      h += K.f(v.e, K.t(170, 180, '1 m = 10 dm · 1 m/s = 10 dm/s', 's tg'));
      return h + K.f(v.f, K.t(170, 202, 'mili: entre mil · deci: entre diez', 's to'));
    };
    // m · g · h, letra por letra.
    const mgh = (v, K) => {
      const y = 160 - 30 * v.h;
      let h = K.l(18, 160, 134, 160, 'lm') + VV.bloque(64, y, 46, 30, '4 kg', 'fa') + K.cota(104, 160, 104, y, `${ve(v.h)} m`);
      h += K.t(236, 26, 'potencial = m · g · h', '');
      h += K.f(v.a, K.t(236, 52, 'm: masa, en kilogramos', 's ta')) + K.f(v.b, K.t(236, 72, 'g: unos 10 N por cada kg', 's tg')) + K.f(v.c, K.t(236, 92, 'h: altura, en metros', 's to'));
      h += K.f(v.d, K.t(236, 124, '4 × 10 × 2 = 80 J', 'ta')) + K.f(v.e, K.t(236, 148, 'doble altura: 160 J', 's tg'));
      return h + K.f(v.f, K.t(236, 170, 'en el piso: 0 J', 's tm'));
    };
    // ½ · m · v · v, paso por paso.
    const cin = (v, K) => {
      const x = 40 + 200 * v.x;
      let h = K.l(18, 64, 322, 64, 'lm') + VV.bola(x, 52, 12, 'fA') + VV.flecha(x + 16, 52, x + 52, 52, 'lg') + K.t(170, 20, 'balón: 0.4 kg, a 10 m/s', 's tm');
      h += K.t(170, 92, 'cinética = ½ · m · v · v', '');
      h += K.f(v.a, K.t(88, 116, 'm: masa, en kg', 's ta')) + K.f(v.b, K.t(250, 116, 'v: rapidez, en m/s', 's tg'));
      h += K.f(v.c, K.t(170, 142, 'v · v = 10 × 10 = 100', 's')) + K.f(v.d, K.t(170, 162, 'por la masa: 0.4 × 100 = 40', 's'));
      h += K.f(v.e, K.t(170, 188, 'la mitad: 20 J', 'b ta'));
      return h + K.f(v.f, K.t(170, 210, 'quieto: rapidez 0, cinética 0 J', 's tm'));
    };
    // De la energía a la rapidez.
    const despeja = (v, K) => {
      let h = '';
      [8, 54, 100, 146].forEach(y => { h += K.r(8, y, 324, 40, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 33, 'arriba: 4 × 10 × 1.8 = 72 J', 'tg'));
      h += K.f(v.b, K.t(170, 79, 'abajo: ½ × 4 × v × v = 72', 'ta'));
      h += K.f(v.c, K.t(170, 125, '2 × v × v = 72 · v × v = 36', ''));
      h += K.f(v.d, K.t(170, 171, 'v = 6 m/s, porque 6 × 6 = 36', 'to'));
      h += K.f(v.e, K.t(170, 206, 'raíz cuadrada de 36: 6', 's tg'));
      return h + K.f(v.f, K.t(170, 226, 'con 8 kg: 144 ÷ 4 = 36, igual rapidez', 's tm'));
    };
    // Doble masa y doble altura.
    const dobles = (v, K) => {
      const col = (x, alt, r, f, masa, e, vel, fe, fv) => {
        const y = 126 - alt * 8;
        return K.f(f, K.l(x - 26, y, x + 26, y, 'gr') + K.l(x, y, x, 126, 'lm') + VV.bola(x, y - r - 2, r, 'fA') + K.t(x, 148, masa, 's'))
          + K.f(fe, K.t(x, 168, e, 's tg')) + K.f(fv, K.t(x, 190, vel, ''));
      };
      let h = K.l(14, 126, 326, 126, 'lm');
      h += col(60, 5, 8, v.a, '1 kg · 5 m', '50 J', '10 m/s', v.a, v.a) + col(170, 5, 12, v.b, '2 kg · 5 m', '100 J', '10 m/s', v.b, v.c) + col(280, 10, 8, v.d, '1 kg · 10 m', '100 J', '14.1 m/s', v.d, v.e);
      return h + K.f(v.e * (1 - v.f), K.t(170, 216, 'doble energía no es doble rapidez', 's to')) + K.f(v.f, K.t(170, 216, 'doble rapidez: 4 veces la altura', 's to'));
    };
    // Tres ideas equivocadas, cada una en su situación.
    const erroresE = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · un balón que rebota cada vez menos
      const arcos = [[34, 98, 84], [98, 158, 56], [158, 210, 36], [210, 254, 22], [254, 290, 12]], pts = [];
      arcos.forEach(([a, b, alt], i) => { for (let u = i ? 0 : 0.5; u <= 1.001; u += 0.1) pts.push([a + (b - a) * u, 132 - alt * 4 * u * (1 - u)]); });
      let h = K.f(op(1), K.t(170, 20, '«la energía se gastó»', 's tf') + K.l(18, 134, 322, 134, 'lm') + K.pl(pts, 'la') + VV.bola(66, 42, 8, 'fA')
        + K.f(v.r, [98, 158, 210, 254].map(x => K.c(x, 134, 4, 'fF')).join('') + K.t(170, 162, 'pasó a calor y a sonido en cada rebote', 's to')));
      // 2 · un camión y una moto igual de rápidos
      h += K.f(op(2), K.t(170, 20, '«igual rapidez, igual energía»', 's tf') + K.l(18, 112, 322, 112, 'lm') + VV.carro(100, 112, { w: 110, tono: 'fz' }) + VV.carro(262, 112, { w: 44 })
        + K.t(100, 132, '2 000 kg · 10 m/s', 's') + K.t(262, 132, '200 kg · 10 m/s', 's') + K.f(v.r, K.t(100, 158, '100 000 J', 'tg') + K.t(262, 158, '10 000 J', 'tg')));
      // 3 · frenar al doble de rapidez
      h += K.f(op(3), K.t(170, 20, '«doble rapidez, doble frenada»', 's tf') + VV.carro(36, 70, { w: 36 }) + K.r(60, 58, 55, 10, 'fa', 3) + K.t(124, 68, '30 km/h: frena en 5 m', 's', 'start')
        + VV.carro(36, 122, { w: 36 }) + K.f(1 - v.r, K.r(60, 110, 110, 10, 'ff', 3) + K.t(180, 120, '¿10 m?', 's tf', 'start'))
        + K.f(v.r, K.r(60, 110, 220, 10, 'fg', 3) + K.t(170, 146, '60 km/h: frena en 20 m', 's tg')));
      return h + K.f(v.e, K.t(170, 188, '¿de qué depende? ¿a dónde va?', 's to'));
    };

    xpDetalla('icf-cn-energia-1', {
      luego: {
        'Desde cero: qué es la energía': [['El julio y el milijulio',
          xpMira('dibujo', 'La energía se cuenta en **julios**. Antes de calcular nada, mira cuánto es un julio y qué son un **milijulio** y un **decímetro**.', { dib: julio, v: { a: 0, s: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 212 }, [
            ['En Movimiento y Fuerzas viste que la Tierra jala cada kilo con unos 10 newtons.', {}],
            ['Una manzana de 100 gramos pesa entonces cerca de 1 newton.', { a: 1 }],
            ['Subirla un metro pide 1 julio de energía. Se escribe 1 J.', { s: 1, b: 1 }, '$1 \\text{ N} \\times 1 \\text{ m} = 1 \\text{ J}$'],
            ['Para energías pequeñas se usa el milijulio, mJ: la milésima parte de un julio.', { c: 1 }],
            ['Así, 1 julio son 1 000 milijulios, y medio julio son 500.', { d: 1 }, '$0.5 \\text{ J} = 500 \\text{ mJ}$'],
            ['«Deci» es la décima parte: 1 metro son 10 decímetros, y 1 m/s son 10 dm/s.', { e: 1 }],
            ['Mili divide entre mil y deci entre diez: mira la unidad antes de comparar dos datos.', { f: 1 }],
          ], 'Julio (J): la unidad de energía. 1 J = 1 000 mJ. Y 1 m = 10 dm, así que 1 m/s = 10 dm/s.'),
          xpHaz('dibujo', 'Una canica que rueda lleva **0.35 J**. Pon esa misma energía en **milijulios**.', { dib: (v, K) => K.t(170, 34, `${R(v.e)} mJ`, 'b ta') + VV.barra(34, 70, 272, 16, v.e / 1000, 'fA', '0 J', '1 J = 1 000 mJ')
            + K.l(129.2, 62, 129.2, 96, 'lg gr') + K.t(129.2, 114, '0.35 J', 's tg'), v: { e: 100 }, metas: { e: 350 }, alto: 190,
            manijas: [{ k: 'e', min: 0, max: 1000, paso: 50, et: 'energía (mJ)', rot: () => '' }], pista: 'Cada julio trae mil milijulios: toma 35 centésimas de esos mil.' }, '$0.35 \\times 1\\,000 = 350$ mJ.')]],
        'Dos formas': [
          ['Paso a paso: la potencial, m · g · h',
            xpMira('dibujo', 'La energía **potencial** se calcula multiplicando tres números. Mira qué es cada **letra** antes de usar la fórmula.', { dib: mgh, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, h: 0 }, alto: 186 }, [
              ['La energía potencial es la que guarda un objeto por estar en alto.', { h: 1 }],
              ['Depende de tres cosas. La primera es la masa, m, en kilogramos.', { a: 1 }],
              ['La segunda es g: la Tierra jala cada kilo con unos 10 newtons.', { b: 1 }],
              ['La tercera es la altura, h, en metros, medida desde el piso.', { c: 1, h: 2 }],
              ['Se multiplican: una caja de 4 kg a 2 m de altura guarda 80 julios.', { d: 1 }, '$4 \\times 10 \\times 2 = 80$'],
              ['Si sube al doble de altura, guarda el doble: 160 julios.', { h: 4, e: 1 }, '$4 \\times 10 \\times 4 = 160$'],
              ['En el piso la altura es cero: su energía potencial también es cero.', { h: 0, f: 1 }],
            ], 'Potencial = masa × 10 × altura. Más masa o más altura, más energía guardada; en el piso, cero.'),
            xpHaz('dibujo', 'Sube la maleta de **5 kg** hasta la repisa donde guarda **150 J** de energía potencial.', { dib: (v, K) => {
              const y = 178 - 34 * v.h; let h = K.l(52, 178, 200, 178, 'lm');
              for (let k = 1; k <= 4; k++) h += K.l(52, 178 - 34 * k, 200, 178 - 34 * k, 'ls') + K.t(44, 182 - 34 * k, `${k} m`, 's tm', 'end');
              return h + VV.bloque(116, y, 52, 30, '', 'fa') + K.t(152, y - 10, '5 kg', 's', 'start') + K.t(262, 70, `5 × 10 × ${ve(v.h)}`, 's tm') + K.t(262, 96, `${R(50 * v.h)} J`, 'b ta') + K.t(262, 120, 'se buscan 150 J', 's tg');
            }, v: { h: 1 }, metas: { h: 3 }, alto: 190,
            manijas: [{ k: 'h', min: 0, max: 4, paso: 0.5, cara: 'v', en: v => [116, 163 - 34 * v.h], de: (x, y) => (163 - y) / 34 }], pista: 'Multiplica la masa por 10 y mira cuántos metros hacen falta para completar la energía.' }, '$5 \\times 10 \\times 3 = 150$ J.'),
            simHaz('energia', 'El carro es de 2 kg. Baja su **altura** hasta que le queden **60 J** de energía potencial.', { v: { h: 10 }, mueve: ['h'], hasta: c => cerca(c.Ep, 60), sol: { h: 3 } }, 'Con 2 kg, cada metro de altura guarda $2 \\times 10 = 20$ J: a 3 m quedan 60 J.')],
          ['Paso a paso: la cinética, ½ · m · v · v',
            xpMira('dibujo', 'La energía **cinética** también tiene su cuenta. La rapidez entra **dos veces**: eso quiere decir «al cuadrado».', { dib: cin, v: { x: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 220 }, [
              ['La energía cinética es la que tiene un objeto por estar en movimiento.', { x: 0.25 }],
              ['Depende de la masa, m, en kilogramos: a más masa, más energía.', { a: 1, x: 0.5 }],
              ['Y de la rapidez, v, en metros por segundo. La rapidez entra dos veces.', { b: 1, x: 0.75 }],
              ['Un balón de 0.4 kg va a 10 m/s. Primero, la rapidez por sí misma.', { c: 1 }, '$10 \\times 10 = 100$'],
              ['Después se multiplica por la masa: 0.4 por 100 son 40.', { d: 1 }, '$0.4 \\times 100 = 40$'],
              ['Y al final se saca la mitad: el balón lleva 20 julios.', { e: 1 }, '$\\tfrac12 \\times 40 = 20$'],
              ['Algo quieto tiene rapidez cero: su energía cinética es cero.', { f: 1, x: 1 }],
            ], 'Cinética = la mitad de masa × rapidez × rapidez. «v al cuadrado» es v por v.'),
            xpHaz('dibujo', 'Una patineta de **4 kg** rueda sola. Pon la **rapidez** con la que lleva **50 J** de energía cinética.', { dib: (v, K) => {
              const x = 50 + v.v * 22;
              return K.l(18, 72, 322, 72, 'lm') + K.r(x - 24, 56, 48, 8, 'fa', 4) + K.c(x - 15, 68, 4, 'fz') + K.c(x + 15, 68, 4, 'fz') + (v.v ? VV.flecha(x + 28, 60, x + 28 + v.v * 3, 60, 'lg') : '')
                + K.t(170, 24, 'patineta: 4 kg', 's tm') + K.t(170, 104, `½ × 4 × ${R(v.v)} × ${R(v.v)} = ${R(2 * v.v * v.v)} J`, 'b ta') + K.t(170, 126, 'se buscan 50 J', 's tg');
            }, v: { v: 2 }, metas: { v: 5 }, alto: 200,
            manijas: [{ k: 'v', min: 0, max: 10, paso: 1, et: 'rapidez (m/s)' }], pista: 'Saca primero la mitad de la masa; después busca qué número, por sí mismo, completa los 50.' }, '$\\tfrac12 \\times 4 \\times 5 \\times 5 = 50$ J.')],
        ],
        'Con roce': [['La pista con roce',
          simMira('energia-roce', 'Mira la bajada con tres barras: **potencial**, **cinética** y **calor**. Primero sin roce y después con una pista áspera.', { h: 10, f: 0 }, [
            ['Un carro de 2 kg está quieto a 10 m: guarda 200 julios de potencial.', {}],
            ['Sin roce, a mitad de camino tiene 100 de potencial y 100 de cinética.', { h: 5 }],
            ['Abajo, los 200 julios son cinética. La barra de calor sigue vacía.', { h: 0 }],
            ['Ahora la pista roza con 3 newtons. Arriba todavía no ha pasado nada.', { h: 10, f: 3 }],
            ['A mitad de camino el roce ya convirtió 30 julios en calor.', { h: 5 }, '$100 + 70 + 30 = 200$'],
            ['Abajo llega con 140 de cinética: los otros 60 calentaron la pista y las ruedas.', { h: 0 }, '$200 - 60 = 140$'],
            ['Con más roce hay más calor, pero las tres barras siempre suman 200.', { f: 5 }, '$0 + 100 + 100 = 200$'],
          ], 'Con roce, parte de la energía mecánica pasa a calor. Potencial + cinética + calor da siempre el total.'),
          simHaz('energia-roce', 'El carro ya llegó abajo. Sube el **roce** de la pista hasta que llegue con solo **120 J** de cinética.', { v: { h: 0, f: 0 }, mueve: ['f'], hasta: c => cerca(c.Ec, 120), sol: { f: 4 },
            predice: { q: 'Si la pista roza más, la energía total al llegar abajo…', ops: ['sigue siendo 200 J', 'es menor de 200 J', 'es mayor de 200 J'], bien: 0, porque: 'El roce no borra energía: la pasa a calor. Cinética más calor siguen sumando 200 J.' } },
          'Con 4 N de roce, 80 J pasan a calor y quedan 120 J de cinética: $120 + 80 = 200$.')]],
        'El cuadrado': [['Paso a paso: de la energía a la rapidez',
          xpMira('dibujo', 'Si conoces la **energía**, puedes hallar la **rapidez**: se devuelve la cuenta de la cinética, paso por paso.', { dib: despeja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 236 }, [
            ['Si no hay roce, la potencial de arriba es la cinética de abajo.', {}],
            ['Una matera de 4 kg cae desde 1.8 m: arriba guarda 72 julios.', { a: 1 }, '$4 \\times 10 \\times 1.8 = 72$'],
            ['Abajo esos 72 julios son cinética: la mitad de 4, por v, por v.', { b: 1 }],
            ['La mitad de 4 es 2. Entonces v por v vale 72 entre 2: 36.', { c: 1 }, '$72 \\div 2 = 36$'],
            ['Busca el número que por sí mismo da 36: es 6. Llega a 6 m/s.', { d: 1 }, '$6 \\times 6 = 36$'],
            ['Ese último paso se llama raíz cuadrada: la raíz de 36 es 6.', { e: 1 }, '$\\sqrt{36} = 6$'],
            ['Con 8 kg habría 144 julios, pero v por v seguiría en 36: la misma rapidez.', { f: 1 }, '$144 \\div 4 = 36$'],
          ], 'Iguala m·10·h con ½·m·v·v, despeja v·v y busca qué número por sí mismo lo da.'),
          xpHaz('casillas', 'Un coco de **2 kg** cae sin roce desde **3.2 m**. Completa el camino hasta su rapidez.', { filas: [{ tex: 'potencial arriba', r: '64 J' }, { tex: '$v \\times v$ abajo', r: '64' }, { tex: 'rapidez al llegar', r: '8 m/s' }], fichas: ['64 J', '64', '8 m/s', '32', '6.4 J', '32 m/s'], pista: 'Abajo toda la energía es cinética, y la mitad de la masa del coco es 1.' }, '$2 \\times 10 \\times 3.2 = 64$, $v \\times v = 64$ y $v = 8$ m/s.')]],
        'Más difícil: dónde va más rápido': [['Doble altura, doble masa: ¿doble rapidez?',
          xpMira('dibujo', 'Tres bolas caen **sin roce**. Cambia la **masa** en una y la **altura** en otra: mira qué le pasa a la rapidez de llegada.', { dib: dobles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 226 }, [
            ['Una bola de 1 kg cae desde 5 m: guarda 50 julios y llega a 10 m/s.', { a: 1 }, '$\\tfrac12 \\times 1 \\times 10 \\times 10 = 50$'],
            ['Otra bola, de 2 kg, cae desde la misma altura: guarda el doble, 100 julios.', { b: 1 }],
            ['Pero llega también a 10 m/s: la masa no cambia la rapidez de la caída.', { c: 1 }, '$\\tfrac12 \\times 2 \\times 10 \\times 10 = 100$'],
            ['Esa energía extra se nota al chocar: la bola pesada empuja el doble.', {}],
            ['Ahora la bola de 1 kg cae desde 10 m: también guarda 100 julios.', { d: 1 }],
            ['Llega a 14.1 m/s y no a 20: la rapidez crece solo 1.4 veces.', { e: 1 }, '$14.1 \\times 14.1 \\approx 200$'],
            ['Para llegar al doble de rapidez haría falta cuatro veces la altura.', { f: 1 }, '$2 \\times 2 = 4$'],
          ], 'Misma altura, misma rapidez, pese lo que pese. Doble altura: doble energía, rapidez solo 1.4 veces.'),
          xpHaz('dibujo', 'Una pelota de 1 kg llega al piso a **6 m/s**. Pon la rapidez con que llega una de **3 kg** soltada desde la **misma altura**, sin roce.', { dib: (v, K) => K.l(18, 118, 322, 118, 'lm') + K.l(40, 44, 300, 44, 'gr')
            + VV.bola(100, 34, 8, 'fa') + VV.bola(240, 30, 12, 'fA') + VV.flecha(100, 52, 100, 100, 'lm') + VV.flecha(240, 52, 240, 100, 'lg')
            + K.t(100, 138, '1 kg: 6 m/s', 's') + K.t(240, 138, `3 kg: ${R(v.u)} m/s`, 'ta') + K.t(170, 20, 'la misma altura', 's tm'), v: { u: 18 }, metas: { u: 6 }, alto: 208,
            manijas: [{ k: 'u', min: 0, max: 18, paso: 2, et: 'rapidez de la de 3 kg (m/s)' }], pista: 'La pesada guarda más energía, pero también tiene más masa que mover: recuerda las dos primeras bolas.' }, 'Sin roce, la rapidez de llegada depende de la altura y no de la masa: también 6 m/s.')]],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre la energía',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresE, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la energía se gasta y desaparece».', { p: 1 }],
            ['Un balón rebota cada vez menos, pero su energía sigue ahí: calentó el piso y sonó.', { r: 1 }],
            ['Segunda: «si dos cosas van igual de rápido, llevan la misma energía».', { p: 2, r: 0 }],
            ['A 10 m/s, un camión de 2 000 kg lleva diez veces la energía de una moto de 200 kg.', { r: 1 }, '$\\tfrac12 \\times 2\\,000 \\times 10 \\times 10 = 100\\,000$'],
            ['Tercera: «al doble de rapidez, el doble de distancia para frenar».', { p: 3, r: 0 }],
            ['Al doble de rapidez hay cuatro veces la energía: frenar pide cuatro veces la distancia.', { r: 1 }, '$2 \\times 2 = 4$'],
            ['Ante cualquier caso pregunta de qué depende la energía y a dónde va.', { e: 1 }],
          ], 'La energía no se gasta: cambia de forma. Depende de la masa y, sobre todo, de la rapidez al cuadrado.'),
          xpHaz('dibujo', 'A **30 km/h** un carro frena en **6 m**. Pon la distancia que necesita, con los mismos frenos, a **60 km/h**.', { dib: (v, K) => VV.carro(36, 60, { w: 36 }) + K.r(60, 48, 42, 10, 'fa', 3) + K.t(110, 58, '30 km/h: 6 m', 's', 'start')
            + VV.carro(36, 112, { w: 36 }) + K.r(60, 100, v.d * 7, 10, 'fg', 3) + K.t(170, 136, `60 km/h: ${R(v.d)} m`, 'ta') + K.t(170, 20, 'cada metro de frenada vuelve calor la misma energía', 's tm'), v: { d: 12 }, metas: { d: 24 }, alto: 204,
            manijas: [{ k: 'd', min: 6, max: 36, paso: 6, et: 'distancia para frenar a 60 km/h (m)' }], pista: 'La rapidez se duplicó. ¿Por cuánto se multiplica la energía que los frenos deben volver calor?' }, 'Doble rapidez: $2 \\times 2 = 4$ veces la energía y 4 veces la distancia: $6 \\times 4 = 24$ m.')]],
      },
      practica: {
        'Con roce': ['energia-pendulo'],
        'La pista con roce': ['energia-barras', 'energia-lomo'],
        'El cuadrado': ['energia-velocimetro'],
        'Doble altura, doble masa: ¿doble rapidez?': ['energia-tres-bolas'],
        'Errores sobre la energía': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Potencial = m·10·h y cinética = ½·m·v·v. Sin roce su suma no cambia; con roce, una parte pasa a calor.',
    });
  }

  // ========================================================================================= 2 · calor y temperatura
  {
    // Una taza y una olla a la misma temperatura.
    const gradosJ = (v, K) => {
      let h = K.l(18, 112, 322, 112, 'lm') + K.r(50, 78, 40, 34, 'fa', 5) + K.r(184, 52, 112, 60, 'fa', 6) + K.t(70, 130, 'taza', 's tm') + K.t(240, 130, 'olla', 's tm');
      h += K.f(v.a, K.t(70, 68, '60 °C', '') + K.t(240, 42, '60 °C', ''));
      h += K.f(v.b, K.t(137, 86, 'igual', 's ta') + K.t(137, 102, 'temperatura', 's ta'));
      h += K.f(v.c, K.t(70, 150, 'poca energía', 's tg') + K.t(240, 150, 'mucha más energía', 's tg'));
      h += K.f(v.d, K.t(170, 176, 'temperatura: se tiene, en °C', 's ta')) + K.f(v.e, K.t(170, 196, 'calor: energía que pasa, en julios', 's to'));
      return h + K.f(v.f, VV.flecha(40, 76, 22, 52, 'lf') + VV.flecha(210, 48, 210, 14, 'lf') + VV.flecha(270, 48, 270, 14, 'lf'));
    };
    // Una cuchara en la sopa y la sopa en el cuarto.
    const equil = (v, K) => {
      const col = (x, T, nombre, tono) => K.r(x - 22, 150 - T * 1.2, 44, T * 1.2, tono, 5) + K.t(x, 142 - T * 1.2, `${R(T)} °C`, '') + K.t(x, 168, nombre, 's tm');
      let h = K.l(18, 150, 322, 150, 'lm') + col(90, v.s, 'sopa', 'ff') + col(250, v.c, v.der, 'fa');
      h += Math.abs(v.s - v.c) > 1 ? VV.flecha(124, 110, 216, 110, 'lf') + K.t(170, 100, 'calor', 's tf') : K.t(170, 114, 'equilibrio', 'to');
      h += K.f(v.q, K.t(170, 190, 'iguales: el calor deja de pasar', 's to'));
      return h + K.f(v.w, K.t(170, 210, 'el cuarto es enorme: casi no cambia', 's tm'));
    };
    // Los tres caminos, uno a la vez.
    const caminos = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // conducción: una varilla con la punta en la llama
      let h = K.f(op(1), K.r(50, 66, 250, 16, 'fz', 5) + K.p([[28, 96], [40, 62], [52, 96]], 'fF')
        + Array.from({ length: 8 }, (_, i) => K.c(74 + i * 30, 74, 6, i < v.n ? 'fF' : 'fc')).join('')
        + K.t(170, 124, 'conducción: por contacto', 'ta') + K.t(170, 146, 'se empujan; ninguna viaja', 's tm'));
      // convección: el agua de una olla da vueltas
      h += K.f(op(2), K.pl([[110, 44], [110, 104], [230, 104], [230, 44]], 'gr') + K.r(112, 56, 116, 46, 'fa sn', 0) + K.p([[158, 122], [170, 106], [182, 122]], 'fF')
        + VV.flecha(170, 98, 170, 62, 'lf') + VV.flecha(132, 62, 132, 96, 'la') + VV.flecha(208, 62, 208, 96, 'la')
        + K.t(170, 146, 'convección: lo caliente sube', 'ta') + K.f(v.c, K.t(170, 166, 'el fluido viaja y reparte el calor', 's tm')));
      // radiación: ondas del Sol a la mano
      h += K.f(op(3), K.c(54, 80, 20, 'fG') + VV.onda(82, 80, 176, 9, 26, v.o, 'lg') + VV.persona(288, 84, '', 'fa')
        + K.t(170, 124, 'radiación: en ondas, sin tocar', 'ta') + K.f(v.s, K.t(170, 146, 'cruza incluso el espacio vacío', 's tm')));
      return h + K.f(v.e, K.t(170, 190, '¿contacto, fluido que sube u ondas?', 's to'));
    };
    // Conductores y aislantes.
    const conduce = (v, K) => {
      const varilla = (y, nombre, f, tono) => K.t(48, y + 10, nombre, 's', 'end') + K.r(70, y, 220, 12, tono, 4) + K.r(70, y, 220 * f, 12, 'fF', 4) + K.p([[52, y + 22], [62, y - 4], [72, y + 22]], 'fF');
      let h = K.t(170, 18, 'la misma llama en la punta', 's tm') + varilla(34, 'metal', v.m, 'fz') + varilla(74, 'madera', v.w, 'fc');
      h += K.f(v.a, K.t(180, 62, 'conductor: el calor pasa rápido', 's tf')) + K.f(v.b, K.t(180, 104, 'aislante: pasa muy despacio', 's ta'));
      h += K.f(v.c, K.r(90, 118, 160, 34, 'fc', 8) + Array.from({ length: 14 }, (_, i) => K.c(104 + (i % 7) * 22, 128 + Math.floor(i / 7) * 14, 5, 'fn')).join('') + K.t(170, 170, 'icopor, lana, plumas: aire quieto', 's to'));
      h += K.f(v.t, K.t(170, 192, 'frena el calor: entre o salga', 's tm'));
      return h + K.f(v.d, K.t(170, 214, 'el metal se siente frío: roba calor', 's tg'));
    };
    // Tres ideas equivocadas sobre el calor.
    const erroresC = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · dos hielos: uno al aire y otro envuelto en lana
      const s1 = 36 - 24 * v.r, s2 = 36 - 6 * v.r;
      let h = K.f(op(1), K.t(170, 20, '«la lana da calor»', 's tf') + K.l(18, 112, 322, 112, 'lm') + K.r(100 - s1 / 2, 112 - s1, s1, s1, 'fa', 4) + K.r(74, 109, 52 * v.r, 3, 'fa sn', 1)
        + K.r(212, 58, 56, 54, 'fg d', 14) + K.r(240 - s2 / 2, 110 - s2, s2, s2, 'fa', 4) + K.t(100, 132, 'hielo al aire', 's') + K.t(240, 132, 'envuelto en lana', 's')
        + K.f(v.r, K.t(170, 160, 'la lana frena el calor que entra', 's to')));
      // 2 · una ventana abierta en una noche fría
      h += K.f(op(2), K.t(170, 20, '«por la ventana entra el frío»', 's tf') + K.pl([[190, 62], [190, 36], [40, 36], [40, 132], [190, 132], [190, 106]], 'gr') + K.t(112, 90, 'cuarto: 22 °C', '') + K.t(276, 132, 'calle: 8 °C', 's tm')
        + K.f(1 - v.r, VV.flecha(250, 76, 198, 76, 'la') + K.t(262, 66, '¿frío?', 's ta')) + K.f(v.r, VV.flecha(180, 92, 244, 92, 'lf') + K.t(262, 96, 'calor', 's tf', 'start') + K.t(170, 160, 'sale calor: de lo caliente a lo frío', 's to')));
      // 3 · una chispa y una olla
      h += K.f(op(3), K.t(170, 20, '«más temperatura quema más»', 's tf') + K.c(90, 70, 4, 'fF') + K.l(90, 60, 90, 54, 'lf') + K.l(100, 70, 106, 70, 'lf') + K.l(80, 70, 74, 70, 'lf') + K.t(90, 100, 'chispa: 1 000 °C', 's')
        + K.r(196, 50, 88, 46, 'fa', 6) + K.t(240, 78, '80 °C', '') + K.t(240, 116, 'olla de agua', 's')
        + K.f(v.r, K.t(90, 142, 'muy poca energía', 's tm') + K.t(240, 142, 'mucha energía: quema', 's tg')));
      return h + K.f(v.e, K.t(170, 188, 'el calor va de lo caliente a lo frío', 's to'));
    };

    xpDetalla('icf-cn-energia-2', {
      luego: {
        'Desde cero: qué mide un termómetro': [['Grados y julios',
          xpMira('dibujo', 'La temperatura va en **grados** y el calor en **julios**. Una taza y una olla muestran por qué no son la misma cosa.', { dib: gradosJ, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 206 }, [
            ['En De Qué Está Hecho Todo viste que la temperatura dice qué tan agitadas están las partículas.', {}],
            ['Una taza y una olla llenas de agua están las dos a 60 grados Celsius.', { a: 1 }],
            ['Tienen la misma temperatura: sus partículas se agitan igual, en promedio.', { b: 1 }],
            ['Pero la olla tiene muchas más partículas: guarda mucha más energía.', { c: 1 }],
            ['La temperatura se tiene y se mide en grados, con un termómetro.', { d: 1 }],
            ['El calor es energía que pasa de un cuerpo a otro: se mide en julios.', { e: 1 }],
            ['Por eso la olla tarda más en enfriarse: tiene más energía para entregar.', { f: 1 }],
          ], 'Temperatura: agitación promedio, en °C. Calor: energía que pasa, en julios. No son lo mismo.'),
          xpHaz('hoja', 'Toca las **dos** frases que hablan de **calor**, es decir, de energía que pasa.', { modo: 'toca', meta: [1, 3], paras: [['La sopa está a 70 °C'], ['La estufa le entregó 8 000 J a la sopa'], ['Las partículas del hielo se agitan muy poco'], ['La sopa le pasa energía a la cuchara']], pista: 'Busca dónde algo pasa de un cuerpo a otro, o dónde se cuenta en julios.' }, 'Los grados y la agitación son temperatura; lo que se entrega o pasa es calor.')]],
        'No son lo mismo': [['Equilibrio térmico',
          xpMira('dibujo', 'El calor pasa hasta que las temperaturas se **igualan**. A ese final se le llama **equilibrio térmico**.', { dib: equil, v: { s: 70, c: 20, der: 'cuchara', q: 0, w: 0 }, alto: 220 }, [
            ['Una cuchara a 20 grados entra en una sopa que está a 70 grados.', {}],
            ['El calor pasa de la sopa a la cuchara: una se enfría un poco y la otra se calienta.', { s: 68, c: 50 }],
            ['Cuando las dos marcan lo mismo, el calor deja de pasar.', { s: 66, c: 66, q: 1 }],
            ['Eso es el equilibrio térmico: igual temperatura, aunque no igual energía.', {}],
            ['Ahora la sopa queda sobre la mesa, en un cuarto a 22 grados.', { der: 'aire del cuarto', c: 22, q: 0 }],
            ['Le entrega calor al aire hasta llegar a 22: el cuarto es tan grande que casi no cambia.', { s: 22, w: 1 }],
            ['Sola nunca baja de 22: sin diferencia de temperatura no pasa calor.', { q: 1 }],
          ], 'Equilibrio térmico: el calor pasa hasta que las temperaturas se igualan; después ya no pasa.'),
          simHaz('mezcla', 'Hay **3 vasos** de agua a 80 °C. Cambia los vasos de agua **fría** hasta que la mezcla quede justo a **50 °C**.', { v: { a: 3, b: 1 }, mueve: ['b'], hasta: c => cerca(c.T, 50), sol: { b: 3 } },
            'Con cantidades iguales de la misma sustancia, el equilibrio queda en el punto medio: 50 °C.')]],
        'Tres caminos': [
          ['Paso a paso: reconocer el camino',
            xpMira('dibujo', 'Cada camino del calor tiene una **señal** que lo delata: contacto, un fluido que sube u ondas. Míralos uno por uno.', { dib: caminos, v: { p: 0, n: 0, c: 0, o: 0, s: 0, e: 0 }, alto: 198 }, [
              ['Conducción: el calor pasa por contacto, de una partícula a su vecina.', { p: 1, n: 2 }],
              ['Las partículas no viajan: se agitan y empujan a las de al lado, a lo largo de la varilla.', { n: 8 }],
              ['Convección: en un líquido o en un gas, lo caliente sube y lo frío baja.', { p: 2 }],
              ['Ahí el material sí viaja: el agua da vueltas dentro de la olla y reparte el calor.', { c: 1 }],
              ['Radiación: el calor viaja en ondas, sin tocar y sin nada en medio.', { p: 3, o: 1 }],
              ['Así llega el calor del Sol por el espacio vacío, y el de una plancha que no tocas.', { o: 2, s: 1 }],
              ['Para reconocer el camino pregunta: ¿hay contacto, un fluido que sube o solo ondas?', { e: 1 }],
            ], 'Conducción: contacto. Convección: un fluido caliente que sube. Radiación: ondas, aun en el vacío.'),
            xpHaz('hoja', 'Pon al margen el camino por el que viaja el calor en cada caso.', { modo: 'margen', rotulos: ['radiación', 'conducción', 'convección'], meta: [1, 0, 2], paras: [['El mango de metal de una olleta se calienta aunque no toca la llama'], ['Una lámpara mantiene tibios a los pollitos sin tocarlos, desde un lado'], ['El humo de una fogata sube arrastrado por el aire caliente']], pista: 'Mira si el calor recorre un sólido, si algo caliente sube o si llega sin nada en medio.' }, 'El mango conduce, la lámpara radia y el aire caliente sube por convección.')],
          ['Conductores y aislantes',
            xpMira('dibujo', 'No todos los materiales dejan pasar el calor igual. Los **conductores** lo dejan pasar rápido; los **aislantes**, muy despacio.', { dib: conduce, v: { m: 0, w: 0, a: 0, b: 0, c: 0, t: 0, d: 0 }, alto: 224 }, [
              ['Dos varillas, una de metal y otra de madera, con la punta en la misma llama.', {}],
              ['En el metal el calor recorre la varilla en segundos: es un buen conductor.', { m: 1, w: 0.06, a: 1 }],
              ['En la madera casi no avanza: es un aislante, deja pasar el calor muy despacio.', { w: 0.14, b: 1 }],
              ['Los mejores aislantes atrapan aire quieto: icopor, lana, plumas, cartón.', { c: 1 }],
              ['Un aislante no calienta ni enfría: solo frena el paso del calor, entre o salga.', { t: 1 }],
              ['Por eso un termo conserva caliente el tinto y también fría la limonada.', {}],
              ['Y una reja de metal se siente fría: le quita rápido el calor a tu mano.', { d: 1 }],
            ], 'Conductor: el calor pasa rápido (metales). Aislante: pasa despacio (aire quieto, icopor, lana, madera).'),
            simHaz('energia-vaso', 'Sirve chocolate a 90 °C y pon el reloj en **30 minutos**. Elige el **vaso** donde sigue por encima de **60 °C**.', { v: { m: 3, t: 0 }, hasta: (c, v) => v.t === 30 && c.T > 60, sol: { m: 1, t: 30 },
              predice: { q: '¿En cuál vaso se enfría más despacio el chocolate?', ops: ['en el de metal', 'en el de vidrio', 'en el de icopor'], bien: 2, porque: 'El icopor está lleno de aire quieto: es aislante y deja salir el calor muy despacio.' } },
            'A los 30 minutos, en icopor sigue cerca de 65 °C; en vidrio va por 41 °C y en metal por 26 °C.')],
          ['Cada vez más despacio',
            simMira('energia-vaso', 'Una bebida no se enfría parejo: al comienzo baja **rápido** y después cada vez **más despacio**. Mira la curva del vaso de vidrio.', { m: 2, t: 0 }, [
              ['Chocolate a 90 grados en un vaso de vidrio, en un cuarto a 20 grados.', {}],
              ['En los primeros 10 minutos baja 23 grados: hay mucha diferencia con el cuarto.', { t: 10 }, '$90 - 67 = 23$'],
              ['En los 10 siguientes baja cerca de 15: la diferencia con el cuarto ya es menor.', { t: 20 }],
              ['Entre más parecidas son las dos temperaturas, menos calor pasa en cada minuto.', { t: 30 }],
              ['Por eso la curva se va acostando al acercarse a los 20 grados.', { t: 50 }],
              ['Nunca cruza esa línea: al llegar al equilibrio el calor deja de pasar.', { t: 60 }],
              ['En metal la curva cae más rápido, pero termina en el mismo lugar: 20 grados.', { m: 3 }],
            ], 'El calor pasa más rápido cuanto mayor es la diferencia de temperatura: la curva se aplana al final.'),
            simHaz('energia-vaso', 'Con el vaso de vidrio, avanza los **minutos** hasta que en los últimos 10 el chocolate baje **menos de 5 °C**.', { v: { m: 2, t: 0 }, mueve: ['t'], hasta: c => c.baja10 != null && c.baja10 < 5, sol: { t: 50 } },
              'Cerca del equilibrio casi no hay diferencia de temperatura: el calor pasa muy despacio.')],
          ['El color y la radiación',
            simMira('energia-cajas', 'Dos cajas iguales al sol, una **negra** y otra **blanca**. Reciben la misma radiación: ¿se calientan lo mismo?', { t: 0, g: 1 }, [
              ['Las dos cajas empiezan a 25 grados, la temperatura del aire.', {}],
              ['El Sol les manda la misma radiación a las dos.', { t: 5 }],
              ['La negra absorbe casi toda esa radiación: se calienta rápido.', { t: 15 }],
              ['La blanca refleja la mayor parte: absorbe poco y se calienta poco.', { t: 25 }],
              ['A los 40 minutos la negra pasa de 58 grados y la blanca apenas llega a 32.', { t: 40 }],
              ['Una caja gris queda en medio: entre más oscuro el color, más radiación absorbe.', { g: 2 }],
              ['Por eso en clima caliente se usa ropa clara y los techos se pintan de blanco.', { g: 1 }],
            ], 'Lo oscuro absorbe más radiación y se calienta más; lo claro la refleja y se calienta menos.'),
            simHaz('energia-cajas', 'Deja las dos cajas al sol. Avanza los **minutos** hasta que la negra esté **20 °C** más caliente que la blanca.', { v: { t: 0, g: 1 }, mueve: ['t'], hasta: c => c.dif >= 20, sol: { t: 20 },
              predice: { q: 'Una caja negra y una blanca, iguales, al sol. ¿Cuál se calienta más?', ops: ['la blanca', 'la negra', 'las dos igual'], bien: 1, porque: 'El negro absorbe casi toda la radiación que le llega; el blanco refleja la mayor parte.' } },
            'A los 20 minutos la negra ya le lleva más de 20 °C a la blanca: absorbe mucha más radiación.')],
        ],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre el calor',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre el calor. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresC, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la lana da calor».', { p: 1 }],
            ['Un hielo envuelto en lana se derrite más despacio: la lana solo frena el calor que entra.', { r: 1 }],
            ['Segunda: «por la ventana abierta entra el frío».', { p: 2, r: 0 }],
            ['El frío no viaja. Lo que pasa es que el calor del cuarto sale hacia la calle.', { r: 1 }],
            ['Tercera: «lo que tiene más temperatura siempre entrega más calor».', { p: 3, r: 0 }],
            ['Una chispa a 1 000 grados casi no quema; una olla de agua a 80 sí: tiene mucha más energía.', { r: 1 }],
            ['Pregunta siempre qué está más caliente y hacia dónde pasa el calor.', { e: 1 }],
          ], 'Un aislante no produce calor, el frío no viaja y una temperatura alta no es mucha energía.'),
          xpHaz('dibujo', 'Una baldosa y un tapete llevan toda la noche en un cuarto a **18 °C**. Pon la temperatura de la **baldosa**.', { dib: (v, K) => K.t(170, 22, 'aire del cuarto: 18 °C', 's tm') + K.l(18, 104, 322, 104, 'lm')
            + K.r(40, 92, 110, 12, 'fz', 2) + K.r(190, 88, 110, 16, 'fg', 7) + K.t(95, 124, 'baldosa', 's tm') + K.t(245, 124, 'tapete', 's tm') + K.t(95, 76, `${R(v.b)} °C`, 'b ta') + K.t(245, 72, '18 °C', 'b'), v: { b: 12 }, metas: { b: 18 }, alto: 196,
            manijas: [{ k: 'b', min: 10, max: 26, paso: 2, et: 'temperatura de la baldosa (°C)' }], pista: 'Llevan horas en el mismo cuarto: piensa en el equilibrio térmico, no en cómo se sienten al pisarlas.' }, 'Están en equilibrio con el cuarto: 18 °C las dos. La baldosa se siente fría porque conduce mejor.')]],
      },
      practica: {
        'Paso a paso: reconocer el camino': ['energia-caminos-cocina'],
        'Cada vez más despacio': ['energia-curva-enfria'],
        'El color y la radiación': ['energia-termo'],
        'Unos cuestan más': ['energia-arena-agua'],
        'Más difícil: mezclar cantidades distintas': ['energia-mezcla-tina', 'completa-solucion'],
        'Errores sobre el calor': ['caza-error'],
      },
      cierre: 'El calor va de lo caliente a lo frío hasta el equilibrio, por conducción, convección o radiación; un aislante lo frena.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-energia-1', 'icf-cn-energia-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-gases.js
// Lecciones muy detalladas del mundo «icf-cn-gases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Gases y Disoluciones», para quien casi no sabe nada: qué es la presión y en qué se mide, qué quiere decir
// proporcional e inversa, la escala kelvin, y cada forma de medir la concentración (g/L, % en masa, mol/L, ppm) con un
// ejemplo resuelto despacio antes del ejercicio que la pide (`practica`). Tres modelos de simulación propios, al comienzo.
{
  const R = Math.round;
  const L = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // El buzo: bajo el agua la presión es 1 atm del aire más 1 atm por cada 10 m. El globo (24 L arriba) sigue a Boyle.
  SIM.modelos['gases-buzo'] = {
    alto: 170, v: { d: 0 },
    mandos: { d: { min: 0, max: 50, paso: 10, et: 'Profundidad (m)' } },
    calc: v => ({ P: 1 + v.d / 10, V: 24 / (1 + v.d / 10) }),
    dib(v, K, c) {
      const yc = 60 + v.d * 1.8, r = 6 + Math.sqrt(c.V) * 3.6;
      let h = K.r(14, 34, 200, 132, 'fa sn', 0) + K.l(14, 34, 214, 34, 'la') + K.t(20, 24, 'aire: 1 atm', 's tm', 'start');
      for (let k = 0; k <= 5; k++) h += K.l(214, 60 + k * 18, 222, 60 + k * 18, 'lm') + (k % 2 ? '' : K.t(226, 64 + k * 18, `${k * 10} m`, 's tm', 'start'));
      h += K.c(84, yc, r, 'fc') + VV.particulas(84 - r * 0.6, yc - r * 0.6, r * 1.2, r * 1.2, 8, { r: 2.4, a: 3, t: 1.2, tono: 'fA', semilla: 3 });
      h += K.l(143, yc + 2, 84 + r, yc, 'lm') + K.c(150, yc - 8, 6, 'fz') + K.r(143, yc - 2, 14, 16, 'fz', 5);
      return h + K.t(294, 50, 'presión', 's tm') + VV.num(294, 78, simV(c.P), 'atm') + K.t(294, 114, 'globo', 's tm') + VV.num(294, 142, simV(c.V), 'L');
    },
    lee: (v, c) => `$P = 1 + \\dfrac{${simX(v.d)}}{10} = ${simX(c.P)}\\ \\text{atm} \\qquad V = \\dfrac{24}{${simX(c.P)}} = ${simX(c.V)}\\ \\text{L}$`,
    dice: (v, c) => (v.d === 0 ? 'En la superficie solo empuja el aire: 1 atm, y el globo ocupa sus 24 L.' : `A ${simV(v.d)} m hay ${simV(c.P)} atm: el mismo aire, más apretado, ocupa ${simV(c.V)} L.`),
  };

  // Charles: un émbolo libre con una pesa (presión fija). El volumen sigue a los kelvin: V = T / 50.
  SIM.modelos['gases-charles'] = {
    alto: 170, v: { T: 300 },
    mandos: { T: { min: 150, max: 500, paso: 50, et: 'Temperatura (K)' } },
    calc: v => ({ V: v.T / 50 }),
    dib(v, K, c) {
      const yp = 150 - c.V * 11, cal = v.T >= 350;
      let h = K.r(40, yp, 110, c.V * 11, cal ? 'ff sn' : 'fa sn', 0) + VV.particulas(44, yp + 4, 102, c.V * 11 - 8, 10, { r: 3.5, a: 12, t: K.n(1.5 * Math.sqrt(300 / v.T)), tono: cal ? 'fF' : 'fA', semilla: 6 });
      h += K.pl([[40, 26], [40, 150], [150, 150], [150, 26]]) + K.r(40, yp - 8, 110, 8, 'fz', 2) + K.r(78, yp - 22, 34, 14, 'fg', 3);
      for (let k = 2; k <= 10; k += 2) h += K.l(150, 150 - k * 11, 158, 150 - k * 11, 'lm') + K.t(162, 154 - k * 11, `${k} L`, 's tm', 'start');
      h += K.t(95, 166, 'presión fija: 1 atm', 's tm');
      return h + K.t(280, 36, 'temperatura', 's tm') + VV.num(280, 64, R(v.T), 'K', 'tg') + K.t(280, 84, `${simV(R(v.T) - 273)} °C`, 's') + K.t(280, 112, 'volumen', 's tm') + VV.num(280, 140, simV(c.V), 'L');
    },
    lee: (v, c) => `$\\dfrac{V}{T} = \\dfrac{${simX(c.V)}}{${simX(v.T)}} = 0.02\\ \\text{L/K}$`,
    dice: (v, c) => `A ${simV(R(v.T))} K ocupa ${simV(c.V)} L: los litros siguen a los kelvin y su cociente no cambia.`,
  };

  // Un vaso: gramos de soluto y gramos de agua. Porcentaje en masa = soluto entre el total, por cien; el tono lo muestra.
  SIM.modelos['gases-vaso'] = {
    alto: 170, v: { s: 5, a: 100 },
    mandos: { s: { min: 0, max: 50, paso: 5, et: 'Soluto: sal (g)' }, a: { min: 100, max: 250, paso: 10, et: 'Solvente: agua (g)' } },
    calc: v => ({ total: v.s + v.a, pct: v.s / (v.s + v.a) * 100 }),
    dib(v, K, c) {
      const hh = c.total * 0.36, top = 150 - hh;
      let h = K.r(52, top, 116, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="52" y="${K.n(top)}" width="116" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, c.pct / 40))}"/>`;
      h += VV.particulas(56, top + 4, 108, hh - 8, v.s / 2.5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[50, 34], [50, 150], [170, 150], [170, 34]]);
      h += K.t(110, 166, `${simV(v.s)} g + ${simV(v.a)} g = ${simV(c.total)} g`, 's');
      return h + K.t(262, 50, 'porcentaje en masa', 's tm') + VV.num(262, 86, simV(c.pct), '%') + K.t(262, 108, 'de soluto', 's tm');
    },
    lee: (v, c) => `$\\dfrac{${simX(v.s)}}{${simX(v.s)} + ${simX(v.a)}} \\cdot 100 = ${simX(c.pct)}\\ \\%$`,
    dice: (v, c) => (v.s === 0 ? 'Sin soluto es solo agua: 0 %. Agrega gramos de sal y mira el tono.' : `De cada 100 g de disolución, ${simV(c.pct)} g son sal. Se divide entre el total, no entre el agua.`),
  };

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un vaso: borde, líquido (con tinte de 0 a 1), puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.75, puntos = 0, fondo = 0, tinte = 0) => {
    const yl = y + h * (1 - nivel), hl = y + h - 3 - yl;
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, hl, 'fa', 4);
    if (tinte > 0.01) s += `<rect class="xf fF sn" x="${K.n(x + 3)}" y="${K.n(yl)}" width="${K.n(w - 6)}" height="${K.n(hl)}" rx="4" opacity="${K.n(tinte)}"/>`;
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, hl - 20), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };
  // Ideas equivocadas como situación: a la izquierda el dibujo (lo que se cree y, luego, lo que pasa) y a la derecha las dos
  // frases. filas: [clave, se cree, pasa, dibujo(K, x, y, f)]; con v[clave] = 1 sale la idea y con 2, lo que pasa.
  const creePasa = filas => (v, K) => {
    let h = '';
    filas.forEach(([k, cree, pasa, dib], i) => {
      const y = 6 + i * 68;
      h += K.r(6, y, 328, 62, 'fc d', 10);
      h += K.f(v[k], dib(K, 12, y + 4, v[k] - 1) + K.t(124, y + 25, cree, 's tf', 'start'));
      h += K.f(v[k] - 1, K.t(124, y + 47, pasa, 's to', 'start'));
    });
    return h;
  };
  // Cuánto simula añade este archivo a una lección (la prueba de las simulaciones lleva la cuenta en XP_SUMA).
  const detalla = (id, o) => {
    const cuenta = () => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length, antes = cuenta();
    xpDetalla(id, o);
    XP_SUMA[id] = (XP_SUMA[id] || 0) + cuenta() - antes;
  };

  // =========================================================================================== 1 · leyes de los gases
  {
    // Un globo, una botella «vacía» y una jarra de un litro.
    const aire = (v, K) => {
      let h = K.f(v.a, K.c(64, 74, 40, 'fa') + K.p([[58, 120], [70, 120], [64, 112]], 'fa') + K.t(64, 142, 'globo inflado', 's'));
      h += K.f(v.b, VV.particulas(38, 48, 52, 52, 9, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' }));
      h += K.f(v.c, K.r(146, 58, 44, 66, 'fn', 8) + K.r(159, 36, 18, 24, 'fn', 4) + VV.particulas(150, 62, 36, 58, 6, { r: 3.5, a: 10, t: 1, semilla: 7, tono: 'fA' }) + K.t(168, 142, 'botella «vacía»', 's'));
      h += K.f(v.d, K.r(248, 50, 64, 74, 'fn', 6) + [1, 2, 3].map(k => K.l(248, 124 - k * 18.5, 258, 124 - k * 18.5, 'lm')).join('') + K.t(282, 94, '1 L', 'b ta') + K.t(280, 142, 'volumen: litros', 's'));
      return h + K.f(v.e, K.t(170, 174, 'un gas llena todo su recipiente', 's tg'));
    };
    // Una caja con partículas que chocan y la columna de aire sobre una persona.
    const presion = (v, K) => {
      let h = K.r(16, 30, 130, 96, 'fn', 6) + VV.particulas(20, 34, 122, 88, R(6 + 10 * v.n), { r: 3.5, a: 16, t: 0.9, semilla: 5, tono: 'fA' });
      h += K.f(v.a, [48, 78, 108].map(y => VV.flecha(146, y, 164, y, 'lg') + VV.flecha(16, y, 2, y, 'lg')).join(''));
      h += K.f(v.p, K.t(8, 146, 'presión: choques en la pared', 's tg', 'start'));
      h += K.f(v.n, K.t(8, 166, 'más partículas: más presión', 's ta', 'start'));
      h += K.f(v.b, K.r(236, 16, 52, 92, 'fa sn', 0) + VV.particulas(238, 18, 48, 88, 10, { r: 3, a: 10, t: 1, semilla: 2, tono: 'fA' }) + VV.persona(262, 136, '', 'fz') + K.l(206, 148, 318, 148, 'lm') + K.t(304, 60, 'aire', 's tm'));
      h += K.f(v.c, K.t(262, 168, 'junto al mar: 1 atm', 's tg'));
      return h + K.f(v.d, K.t(170, 192, 'una llanta inflada: más de 2 atm', 's'));
    };
    // Dos tablas: panes y precio (proporcional), llaves y minutos (inversa).
    const propor = (v, K) => {
      let h = K.r(6, 6, 160, 174, 'fc d', 10) + K.r(174, 6, 160, 174, 'fc d', 10);
      const tabla = (x, f, titulo, cls, tono, filas, pie) => {
        let s = K.f(f, K.t(x + 80, 28, titulo, cls));
        filas.forEach(([a, b], i) => { s += K.f(f - (i < 2 ? 1 : 2), K.r(x + 10, 38 + i * 36, 140, 30, tono, 8) + K.t(x + 44, 58 + i * 36, a, 's') + K.t(x + 106, 58 + i * 36, b, 's')); });
        return s + K.f(f - 2, K.t(x + 80, 168, pie, `s ${cls}`));
      };
      h += tabla(6, v.a, 'proporcional', 'ta', 'fa', [['2 panes', '1 000 pesos'], ['4 panes', '2 000 pesos'], ['6 panes', '3 000 pesos']], 'precio ÷ panes = 500');
      return h + tabla(174, v.b, 'inversa', 'tg', 'fg', [['1 llave', '12 min'], ['2 llaves', '6 min'], ['3 llaves', '4 min']], 'llaves × minutos = 12');
    };
    // Un cilindro con émbolo: 9 L a 2 atm que se aprietan hasta 6 atm.
    const cuentaBoyle = (v, K) => {
      const w = v.V * 26;
      let h = K.r(24, 30, 240, 60, 'fc', 4) + K.r(24, 30, w, 60, 'fa', 4) + VV.particulas(28, 34, w - 8, 52, 12, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' });
      h += K.r(24 + w, 28, 10, 64, 'fz', 3) + K.l(34 + w, 60, 300, 60, 'gr');
      h += K.f(v.a, K.t(24, 20, v.c > 0.5 && v.d < 0.5 ? '¿? L' : `${simV(R(v.V * 10) / 10)} L`, 'ta', 'start') + K.t(300, 20, v.c > 0.5 ? '6 atm' : '2 atm', 'tg', 'end'));
      h += K.f(v.b, K.t(170, 122, 'presión × volumen: 2 · 9 = 18', 's tg'));
      h += K.f(v.d, K.t(170, 144, 'volumen nuevo: 18 ÷ 6 = 3 L', 's to'));
      h += K.f(v.e, K.t(170, 166, 'presión × 3 → volumen ÷ 3', 's ta'));
      return h + K.f(v.f, K.t(170, 188, 'apretar nunca da más volumen', 's tf'));
    };
    // Dos termómetros lado a lado: Celsius y kelvin.
    const kelvin = (v, K) => {
      const y = k => 168 - k * 0.36;
      let h = K.r(104, 24, 12, 150, 'fc', 6) + K.r(224, 24, 12, 150, 'fc', 6) + K.t(110, 16, '°C', 'ta') + K.t(230, 16, 'K', 'tg');
      const raya = (k, f) => K.f(f, K.l(98, y(k), 122, y(k), 'lm') + K.l(218, y(k), 242, y(k), 'lm'));
      const fila = (k, c, rot, f, cls = '') => K.f(f, K.t(92, y(k) + 4, c, 's', 'end') + K.t(170, y(k) + 4, rot, `s ${cls}`));
      const kel = (k, s, f) => K.f(f, K.t(248, y(k) + 4, s, 's tg', 'start'));
      h += raya(273, v.b) + fila(273, '0', 'hielo se funde', v.b) + raya(373, v.c) + fila(373, '100', 'agua hierve', v.c);
      h += raya(0, v.d) + fila(0, '−273', 'cero absoluto', v.d - 1, 'tf') + kel(0, '0', v.d - 1) + kel(273, '273', v.e) + kel(373, '373', v.e);
      h += K.f(v.e, VV.flecha(128, 120, 212, 120, 'lg') + K.t(170, 112, 'sumar 273', 's tg'));
      h += K.f(v.g, VV.flecha(212, 148, 128, 148, 'la') + K.t(170, 140, 'restar 273', 's ta'));
      h += K.f(v.g, K.c(110, y(310), 4, 'fF') + K.c(230, y(310), 4, 'fF') + K.t(92, y(310) + 2, '37', 's tf', 'end') + K.t(248, y(310) + 2, '310', 's tf', 'start') + K.t(170, y(310) + 2, 'tu cuerpo', 's tf'));
      return h + K.f(v.h, K.t(170, 196, 'doble de kelvin: doble de energía', 's to'));
    };
    // Un tanque rígido con manómetro: 3 atm a 250 K que se calienta a 300 K.
    const gay = (v, K) => {
      const T = R(250 + 50 * v.t), P = R((3 + 0.6 * v.p) * 10) / 10, cal = v.t > 0.5, g = Math.PI * (1 - (P - 2) / 3);
      let h = K.r(24, 52, 126, 86, cal ? 'ff' : 'fa', 14) + VV.particulas(30, 58, 114, 74, 10, { r: 3.5, a: 14, t: K.n(1.3 - 0.5 * v.t), semilla: 4, tono: cal ? 'fF' : 'fA' });
      h += K.l(87, 46, 87, 52, 'lm') + K.c(87, 30, 18, 'fc') + K.l(87, 30, 87 + 13 * Math.cos(g), 30 - 13 * Math.sin(g), 'lg gr');
      h += K.f(v.a, K.t(87, 156, 'tanque rígido', 's tm') + K.t(245, 44, `${T} K`, 'b') + K.t(245, 72, cal && v.p < 0.5 ? '¿? atm' : `${simV(P)} atm`, 'b tg'));
      h += K.f(v.b, K.t(245, 100, '300 ÷ 250 = 1.2', 's ta'));
      h += K.f(v.c, K.t(245, 120, '3 · 1.2 = 3.6 atm', 's to'));
      h += K.f(v.d, K.t(245, 140, 'no es 3 + 50', 's tf'));
      return h + K.f(v.e, K.t(58, 190, 'Boyle: T fija', 's') + K.t(163, 190, 'Charles: P fija', 's') + K.t(276, 190, 'Gay-Lussac: V fijo', 's'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const eCrece = (K, x, y, f) => {
      let s = K.c(x + 52, y + 27, 25, 'fa');
      [[-12, -8], [10, -10], [0, 6], [-10, 10], [12, 8]].forEach(([a, b]) => { s += K.c(x + 52 + a * L(0.9, 1.25, f), y + 27 + b * L(0.9, 1.25, f), L(7, 3.5, f), 'fA'); });
      return s;
    };
    const eTermo = (K, x, y, f) => {
      const a = L(10, 42, f), b = L(20, 44, f);
      return K.r(x + 28, y + 4, 12, 48, 'fc', 6) + K.r(x + 30, y + 50 - a, 8, a, 'fF', 3) + K.r(x + 64, y + 4, 12, 48, 'fc', 6) + K.r(x + 66, y + 50 - b, 8, b, 'fF', 3);
    };
    const eJeringa = (K, x, y, f) => {
      const n = R(L(12, 6, f));
      let s = K.r(x + 8, y + 12, 88, 30, 'fc', 4) + K.r(x + 8, y + 12, 44, 30, 'fa', 4) + K.r(x + 52, y + 9, 7, 36, 'fz', 2) + K.l(x + 59, y + 27, x + 98, y + 27, 'gr');
      for (let i = 0; i < n; i++) s += K.c(x + 14 + (i % 6) * 6.4, y + (n <= 6 ? 27 : 20 + Math.floor(i / 6) * 13), 2.6, 'fA');
      return s;
    };

    detalla('icf-cn-gases-1', {
      antes: [
        ['Desde cero: el aire también es materia',
          xpMira('dibujo', 'Antes de las leyes, lo más básico: el **aire** es un **gas**, ocupa espacio y está hecho de partículas que no ves.', { dib: aire, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 186 }, [
            ['En Materia y Mezclas viste tres estados: sólido, líquido y gas.', {}],
            ['El aire es un gas: no se ve, pero infla un globo porque ocupa espacio.', { a: 1 }],
            ['Por dentro son partículas sueltas, muy separadas, que vuelan en todas direcciones.', { b: 1 }],
            ['Una botella «vacía» en realidad está llena de aire: de esas mismas partículas.', { c: 1 }],
            ['El espacio que ocupa un gas es su volumen y se mide en litros, L.', { d: 1 }],
            ['Un gas no tiene tamaño propio: se riega hasta llenar el recipiente donde esté.', { e: 1 }],
          ], 'Un gas es materia: partículas sueltas que llenan todo el recipiente. Su volumen se mide en litros.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre el aire.', { modo: 'toca', meta: [0, 2], paras: [['Una botella destapada y «vacía» está llena de partículas de aire'], ['El aire no ocupa espacio, porque no se ve'], ['Un gas se riega hasta llenar su recipiente'], ['Las partículas de un gas están pegadas y quietas']], pista: 'Recuerda el globo: algo lo mantiene inflado, aunque no lo veas.' }, 'El aire es materia: ocupa espacio y llena el recipiente, aunque no se vea.')],
      ],
      luego: {
        'Desde cero: qué es un gas': [
          ['Paso a paso: la presión y la atmósfera',
            xpMira('dibujo', 'La **presión** de un gas es el empuje de sus choques sobre cada pedazo de pared. Se mide en **atmósferas**, atm.', { dib: presion, v: { a: 0, p: 0, n: 0, b: 0, c: 0, d: 0 }, alto: 202 }, [
              ['Cada partícula que choca con la pared le da un empujoncito hacia afuera.', { a: 1 }],
              ['La presión es el empuje de todos esos choques sobre cada pedazo de pared.', { p: 1 }],
              ['Si metes más partículas en la misma caja, hay más choques: sube la presión.', { n: 1 }],
              ['El aire que nos rodea también choca contra todo: contra ti y contra la mesa.', { b: 1 }],
              ['A esa presión del aire, medida junto al mar, se le llama una atmósfera: 1 atm.', { c: 1 }],
              ['Una llanta inflada guarda aire a más de 2 atm: empuja más que el aire de afuera.', { d: 1 }],
            ], 'Presión: choques contra la pared. Más partículas, más presión. El aire junto al mar empuja con 1 atm.'),
            xpHaz('dibujo', 'Un balón rígido marca 1 atm con 5 bombazos de aire. Pon los **bombazos** para que marque **3 atm**.', {
              dib: (v, K) => K.c(110, 78, 54, 'fa') + VV.particulas(74, 42, 72, 72, R(v.b * 1.2), { r: 3.2, a: 14, t: 0.9, semilla: 6, tono: 'fA' }) + K.t(250, 46, 'presión', 's tm') + VV.num(250, 78, simV(v.b / 5), 'atm') + K.t(250, 104, `${R(v.b)} bombazos`, 's'),
              v: { b: 5 }, metas: { b: 15 }, alto: 200, manijas: [{ k: 'b', min: 5, max: 25, paso: 5, et: 'bombazos de aire' }],
              pista: 'Piensa cuántas veces más choques necesitas: hacen falta esas mismas veces más partículas.' }, 'Mismo balón y misma temperatura: el triple de partículas da el triple de choques, 3 atm.')],
          ['Paso a paso: proporcional o inversa',
            xpMira('dibujo', 'Dos palabras que usan todas las leyes de los gases: **proporcional** e **inversa**. Míralas con cosas de la casa.', { dib: propor, v: { a: 0, b: 0 }, alto: 186 }, [
              ['Proporcional: dos cantidades que crecen juntas, en la misma medida.', { a: 1 }],
              ['Dos panes cuestan 1 000 pesos; cuatro panes, 2 000. Doble de panes, doble de precio.', { a: 2 }],
              ['Al dividir el precio entre los panes siempre da 500: ese cociente no cambia.', { a: 3 }, '$1\\,000 \\div 2 = 2\\,000 \\div 4 = 500$'],
              ['Inversa: cuando una cantidad crece, la otra se achica en la misma medida.', { b: 1 }],
              ['Una llave llena el tanque en 12 minutos; dos llaves, en 6. Doble de llaves, mitad de tiempo.', { b: 2 }],
              ['Al multiplicar llaves por minutos siempre da 12: ese producto no cambia.', { b: 3 }, '$1 \\cdot 12 = 2 \\cdot 6 = 3 \\cdot 4$'],
            ], 'Proporcional: crecen juntas y su cociente no cambia. Inversa: una crece, la otra baja; su producto no cambia.'),
            xpHaz('dibujo', 'Tres llaves iguales llenan un tanque en **8 min**. Pon los **minutos** que tardan **seis** llaves.', {
              dib: (v, K) => {
                let h = K.r(34, 52, 150, 70, 'fn', 6) + K.r(37, 76, 144, 43, 'fa', 4);
                for (let i = 0; i < 6; i++) h += K.r(40 + i * 24, 20, 12, 18, 'fz', 3) + K.l(46 + i * 24, 38, 46 + i * 24, 50, 'la');
                return h + K.t(262, 44, '3 llaves · 8 min = 24', 's tm') + K.t(262, 76, `6 llaves · ${R(v.m)} min`, 's') + VV.num(262, 108, 6 * R(v.m), '', 6 * R(v.m) === 24 ? 'to' : 'tf');
              },
              v: { m: 16 }, metas: { m: 4 }, alto: 200, manijas: [{ k: 'm', min: 1, max: 16, paso: 1, et: 'minutos con seis llaves' }],
              pista: 'Es una relación inversa: el producto de llaves por minutos debe quedar igual que antes.' }, 'El doble de llaves tarda la mitad: $6 \\cdot 4 = 24$, igual que $3 \\cdot 8$.')],
        ],
        Boyle: [
          ['Paso a paso: una cuenta de Boyle',
            xpMira('dibujo', 'La ley de Boyle es una relación **inversa** entre presión y volumen. Resolvamos una cuenta despacio, en dos pasos.', { dib: cuentaBoyle, v: { V: 9, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['Un gas encerrado ocupa 9 litros a 2 atmósferas. La temperatura no va a cambiar.', { a: 1 }],
              ['Paso 1: multiplica presión por volumen. Ese producto es el que no cambia.', { b: 1 }, '$2 \\cdot 9 = 18$'],
              ['Se empuja el émbolo, la tapa que se desliza, hasta que la presión sube a 6 atm.', { c: 1 }],
              ['Paso 2: divide el producto entre la presión nueva. Quedan 3 litros.', { V: 3, d: 1 }, '$18 \\div 6 = 3$'],
              ['Revisa el sentido: la presión se triplicó y el volumen quedó en la tercera parte.', { e: 1 }],
              ['Si al apretar te da un volumen más grande, multiplicaste donde era dividir.', { f: 1 }],
            ], 'Boyle en dos pasos: el producto de presión por volumen del comienzo; luego se divide entre el dato nuevo.'),
            xpHaz('hoja', 'Un fuelle guarda 15 L de aire a 2 atm. Se aprieta, sin calentarlo, hasta 5 atm. Subraya su volumen.', { modo: 'toca', meta: [1], paras: [['37.5 L, porque la presión creció 2.5 veces.'], ['6 L, porque 30 entre 5 da 6.'], ['12 L, porque la presión subió 3 atm.']], pista: 'Primero el producto del comienzo; después reparte ese producto entre la presión nueva.' }, '$2 \\cdot 15 = 30$ y $30 \\div 5 = 6$ L: más presión, menos volumen.')],
          ['Paso a paso: el globo del buzo',
            simMira('gases-buzo', 'Bajo el agua la presión crece: al aire de arriba se le suma el **peso del agua**. Mira qué le pasa a un globo.', { d: 0 }, [
              ['En la superficie solo empuja el aire de arriba: la presión es de 1 atm.', {}],
              ['El agua también pesa y aprieta: cada 10 metros de agua suman 1 atm más.', { d: 10 }],
              ['A 20 metros son 3 atm: una del aire y dos del agua. El globo queda en la tercera parte.', { d: 20 }],
              ['Es Boyle: presión por volumen da siempre 24, porque el aire del globo es el mismo.', { d: 50 }],
              ['Al subir pasa lo contrario: la presión baja y el aire del globo se expande.', { d: 10 }],
              ['Por eso un buzo nunca sube aguantando el aire: se le hincharían los pulmones.', { d: 0 }],
            ], 'Bajo el agua: 1 atm del aire más 1 atm por cada 10 m. El aire encerrado se encoge según Boyle.'),
            simHaz('gases-buzo', 'Un buzo baja con un globo de 24 L. Cambia la **profundidad** hasta que el globo ocupe **6 L**.',
              { v: { d: 0 }, hasta: c => simCasi(c.V, 6), sol: { d: 30 },
                predice: { q: 'Si el buzo baja de 10 m a 20 m, la presión sobre el globo…', ops: ['se duplica', 'pasa de 2 a 3 atm', 'no cambia'], bien: 1,
                  porque: 'Cuenta también el aire: son 2 atm a 10 m y 3 atm a 20 m. No es el doble.' } },
              'Para la cuarta parte del volumen hacen falta 4 atm: 1 del aire y 3 del agua, o sea 30 m.')],
        ],
        Charles: [
          ['Paso a paso: una cuenta de Charles',
            simMira('gases-charles', 'La ley de Charles es una relación **proporcional** entre el volumen y los kelvin, a presión fija. Una cuenta, despacio.', { T: 250 }, [
              ['Un émbolo libre, que sube y baja, encierra 5 litros de gas a −23 °C.', {}],
              ['Paso 1: pasa a kelvin. Menos 23 más 273 son 250 K.', {}, '$-23 + 273 = 250$'],
              ['Se calienta hasta 77 °C, que son 350 K. El émbolo sube: la presión sigue igual.', { T: 350 }, '$77 + 273 = 350$'],
              ['Paso 2: ¿por cuánto se multiplicaron los kelvin? 350 entre 250 da 1.4.', {}, '$350 \\div 250 = 1.4$'],
              ['Paso 3: el volumen se multiplica por lo mismo. 5 por 1.4 son 7 litros.', {}, '$5 \\cdot 1.4 = 7$'],
              ['Al enfriar pasa lo mismo al revés: a 150 K quedan apenas 3 litros.', { T: 150 }],
            ], 'Charles en tres pasos: a kelvin, cuántas veces cambiaron los kelvin, y el volumen cambia esas mismas veces.'),
            simHaz('gases-charles', 'El émbolo libre encierra 8 L de gas a 400 K. Cambia la **temperatura** hasta que el gas ocupe **6 L**.',
              { v: { T: 400 }, hasta: c => simCasi(c.V, 6), sol: { T: 300 },
                predice: { q: 'Si los kelvin bajan a la mitad, con la misma presión, el volumen…', ops: ['baja a la mitad', 'no cambia', 'se duplica'], bien: 0,
                  porque: 'A presión fija el volumen sigue a los kelvin: mitad de kelvin, mitad de litros.' } },
              'De 8 L a 6 L es quedar en tres cuartos: los kelvin también, de 400 a 300.')],
        ],
        'Recipiente rígido': [
          ['Paso a paso: Gay-Lussac con números',
            xpMira('dibujo', 'En un recipiente rígido manda la ley de **Gay-Lussac**: la presión es **proporcional** a los kelvin.', { dib: gay, v: { t: 0, p: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Un tanque de acero no puede crecer: su volumen es fijo. Marca 3 atm a 250 K.', { a: 1 }],
              ['Se calienta hasta 300 K. Las partículas van más rápido y golpean más fuerte.', { t: 1 }],
              ['Paso 1: ¿por cuánto se multiplicaron los kelvin? 300 entre 250 da 1.2.', { b: 1 }, '$300 \\div 250 = 1.2$'],
              ['Paso 2: la presión se multiplica por lo mismo. 3 por 1.2 son 3.6 atm.', { p: 1, c: 1 }, '$3 \\cdot 1.2 = 3.6$'],
              ['Ojo: subió 50 kelvin, pero a la presión no se le suman 50. Se multiplica.', { d: 1 }],
              ['Las tres leyes se distinguen por lo que queda fijo: temperatura, presión o volumen.', { e: 1 }],
            ], 'Gay-Lussac: con el volumen fijo, la presión cambia las mismas veces que los kelvin.'),
            simHaz('gas', 'Un tanque rígido de 4 L está a 4 atm. Baja la **temperatura** hasta que la presión sea de **1 atm**.',
              { v: { V: 4, T: 600 }, mueve: ['T'], hasta: c => simCasi(c.P, 1), sol: { T: 150 },
                predice: { q: 'Para bajar la presión a la cuarta parte, sin cambiar el volumen, los kelvin deben…', ops: ['bajar a la cuarta parte', 'bajar 4 K', 'quedar iguales'], bien: 0,
                  porque: 'A volumen fijo la presión sigue a los kelvin: la cuarta parte de 600 K son 150 K.' } },
              'De 600 K a 150 K los kelvin quedan en la cuarta parte, y la presión también: de 4 a 1 atm.')],
        ],
        'Más difícil: la gráfica de Boyle': [
          ['Errores con los gases',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes sobre los gases. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: las partículas crecen', 'pasa: corren y se separan', eCrece], ['b', 'idea: de 10 a 20 °C, el doble', 'pasa: 283 a 293 K, casi igual', eTermo], ['c', 'idea: aparece más gas', 'pasa: el mismo, más apretado', eJeringa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: al calentar un gas, cada partícula se infla y por eso ocupa más.', { a: 1 }],
              ['Lo que pasa: las partículas siguen del mismo tamaño; van más rápido y se separan.', { a: 2 }],
              ['Idea equivocada: pasar de 10 °C a 20 °C es duplicar la temperatura del gas.', { b: 1 }],
              ['Lo que pasa: en kelvin va de 283 a 293. Sube muy poco, menos de un 4 %.', { b: 2 }],
              ['Idea equivocada: al apretar una jeringa tapada aparece más gas adentro.', { c: 1 }],
              ['Lo que pasa: son las mismas partículas en menos espacio. Por eso chocan más.', { c: 2 }],
            ], 'Las partículas no crecen ni se multiplican: cambian su rapidez y su separación. Las cuentas van en kelvin.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Al calentar un globo, sus partículas se mueven más rápido y se separan'], ['De 50 °C a 100 °C un gas duplica su volumen, si la presión no cambia'], ['Al apretar aire en una jeringa tapada, la cantidad de aire es la misma'], ['A 0 °C las partículas de un gas ya están quietas']], pista: 'Revisa en cada una si la cuenta está en kelvin y si alguna partícula aparece, crece o se detiene.' }, 'De 323 K a 373 K no hay el doble; y a 0 °C, que son 273 K, las partículas todavía se mueven.')],
        ],
      },
      previo: {
        Charles: [
          ['Paso a paso: la escala kelvin',
            xpMira('dibujo', 'Las leyes de los gases usan la temperatura en **kelvin**, K: una escala que empieza donde el movimiento se acaba.', { dib: kelvin, v: { b: 0, c: 0, d: 0, e: 0, g: 0, h: 0 }, alto: 204 }, [
              ['El termómetro de la casa marca grados Celsius: 0 donde el hielo se funde.', { b: 1 }],
              ['Y 100 donde el agua hierve junto al mar. Pero el cero de Celsius no es «nada».', { c: 1 }],
              ['Al enfriar un gas, sus partículas van más lento. Hay un frío en que casi se detendrían.', { d: 1 }],
              ['Ese frío es −273 °C: el cero absoluto. Los kelvin empiezan a contar desde ahí.', { d: 2 }],
              ['Por eso, para pasar de Celsius a kelvin se suman 273. El hielo se funde a 273 K.', { e: 1 }, '$0 + 273 = 273$'],
              ['Y para volver se restan: tu cuerpo, a 310 K, está a 37 °C.', { g: 1 }, '$310 - 273 = 37$'],
              ['En kelvin no hay negativos, y el doble de kelvin sí es el doble de energía de movimiento.', { h: 1 }],
            ], 'Kelvin = Celsius + 273. Celsius = kelvin − 273. El cero de kelvin es el frío máximo.'),
            xpHaz('dibujo', 'Un horno de laboratorio debe quedar a **323 K**. Mueve el termómetro hasta esa temperatura, en **grados Celsius**.', {
              dib: (v, K) => K.r(40, 60, 260, 22, 'fc', 11) + K.r(40, 60, 26 + v.c * 2.34, 22, 'fF', 11) + K.c(40, 71, 18, 'fF') + VV.num(170, 40, R(v.c), '°C', 'tf') + K.t(170, 118, 'meta del horno: 323 K', 's tm'),
              v: { c: 0 }, metas: { c: 50 }, alto: 200, manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'grados Celsius' }],
              pista: 'Para volver de kelvin a Celsius se quita lo mismo que se había sumado.' }, '$323 - 273 = 50$: el horno queda a 50 °C.')],
        ],
      },
      practica: {
        'Paso a paso: la presión y la atmósfera': ['gases-balon-bombazos'],
        'Paso a paso: una cuenta de Boyle': ['gases-jeringa-manometro'],
        'Paso a paso: una cuenta de Charles': ['gases-globo-congelador'],
        'Paso a paso: Gay-Lussac con números': ['gases-lata-y-globo'],
        'Más difícil: la gráfica de Boyle': ['gases-curva-boyle'],
        'Errores con los gases': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Mira qué queda fijo. Boyle: presión por volumen no cambia. Charles y Gay-Lussac: siguen a los kelvin (°C + 273).',
    });
  }

  // ================================================================================================ 2 · concentración
  {
    // Un vaso donde el azúcar se disuelve y tres tarjetas de unidades.
    const medidas = (v, K) => {
      const dis = Math.min(1, v.b);
      let h = K.f(v.a, vaso(K, 24, 40, 84, 96, 0.75, 12 * dis, 12 * (1 - dis)) + K.t(66, 156, dis < 0.5 ? 'azúcar en el fondo' : 'azúcar disuelta', 's'));
      h += K.f(v.b - 1, K.t(72, 176, '200 g + 10 g = 210 g', 's tg'));
      h += K.f(v.c, K.r(150, 14, 182, 70, 'fg', 10) + K.t(241, 34, 'masa: gramos', 's') + K.t(241, 54, '1 g = 1 000 mg', 's') + K.t(241, 72, '1 kg = 1 000 g', 's'));
      h += K.f(v.d, K.r(150, 92, 182, 52, 'fa', 10) + K.t(241, 112, 'volumen: litros', 's') + K.t(241, 132, '1 L = 1 000 mL', 's'));
      return h + K.f(v.e, K.r(150, 152, 182, 36, 'fc', 10) + K.t(241, 175, '1 mL de agua pesa 1 g', 's'));
    };
    // 21 g en 3 L, repartidos en tres botellas de un litro.
    const gpl = (v, K) => {
      const dots = (x, y, w, hh, n) => { let s = ''; for (let i = 0; i < n; i++) s += K.c(x + 8 + (i * 29) % (w - 16), y + 8 + (i * 17) % (hh - 16), 2.8, 'fk'); return s; };
      let h = K.f(v.a, K.r(20, 34, 90, 110, 'fn', 6) + K.r(23, 54, 84, 87, 'fa', 4) + dots(23, 54, 84, 87, 21) + K.t(65, 162, '21 g en 3 L', 's'));
      h += K.f(v.b, [150, 212, 274].map(x => K.r(x, 64, 48, 80, 'fn', 6) + K.r(x + 3, 80, 42, 61, 'fa', 4) + dots(x + 3, 80, 42, 61, 7) + K.t(x + 24, 162, '1 L · 7 g', 's')).join(''));
      h += K.f(v.c, K.t(236, 30, '21 ÷ 3 = 7 g/L', 'tg'));
      h += K.f(v.d, K.t(236, 50, '«por cada litro»', 's tm'));
      h += K.f(v.e, K.t(170, 186, 'otro vaso: 10 g en 1 L = 10 g/L', 's ta'));
      return h + K.f(v.g, K.t(170, 206, 'gramos = 7 g/L · 3 L = 21 g', 's to'));
    };
    // 12 g de sal en 138 g de agua.
    const pmasa = (v, K) => {
      let h = K.f(v.a, K.r(20, 34, 24, 34, 'fg', 3) + K.r(44, 34, 276, 34, 'fa', 3) + K.t(20, 26, 'sal: 12 g', 's tg', 'start') + K.t(320, 26, 'agua: 138 g', 's ta', 'end'));
      h += K.f(v.b, K.cota(20, 80, 320, 80, 'disolución: 150 g', 'to'));
      h += K.f(v.c, K.t(96, 126, '12 ÷ 150 = 0.08', 'tg'));
      h += K.f(v.d, K.t(250, 126, '0.08 × 100 = 8 %', 'to'));
      h += K.f(v.e, K.r(70, 142, 200, 20, 'fa', 3) + K.r(70, 142, 16, 20, 'fg', 3) + K.t(170, 180, 'en cada 100 g: 8 g de sal', 's'));
      return h + K.f(v.g, K.t(170, 204, 'entre el total, no entre el agua', 's tf'));
    };
    // El mol, la masa molar y una jarra de 4 L con 2 mol.
    const molar = (v, K) => {
      const bolsa = (x, y) => K.r(x - 20, y - 16, 40, 32, 'fg', 9) + K.t(x, y + 4, '1 mol', 's');
      let h = K.f(v.a, bolsa(50, 40) + K.t(86, 36, 'un mol: un paquete de', 's', 'start') + K.t(86, 53, '6.02 × 10²³ partículas', 's ta', 'start'));
      h += K.f(v.b, K.t(170, 84, 'glucosa: 1 mol pesa 180 g', 's tg'));
      h += K.f(v.c, K.t(170, 106, '360 g ÷ 180 = 2 mol', 'tg'));
      h += K.f(v.d, K.r(40, 120, 110, 70, 'fn', 6) + K.r(43, 134, 104, 53, 'fa', 4) + bolsa(72, 162) + bolsa(118, 162) + K.t(95, 206, '4 L de disolución', 's'));
      h += K.f(v.e, K.t(244, 146, '2 mol ÷ 4 L', 's') + K.t(244, 172, '0.5 mol/L', 'b to'));
      return h + K.f(v.g, K.t(244, 196, 'se escribe 0.5 M', 's tm'));
    };
    // Un miligramo en un kilogramo, y un tanque con flúor.
    const ppm = (v, K) => {
      let h = K.f(v.a, K.r(20, 16, 84, 84, 'fa', 4) + K.c(96, 92, 2.2, 'fF') + K.t(62, 62, '1 kg', 'b') + K.t(62, 118, '= 1 000 000 mg', 's') + K.ar(126, 92, 102, 92, 'lg') + K.t(130, 96, '1 mg', 's tf', 'start'));
      h += K.f(v.b, K.t(250, 38, '1 ppm =', 'tg') + K.t(250, 58, '1 mg por cada kg', 's'));
      h += K.f(v.c, K.r(176, 74, 148, 44, 'fc', 8) + K.t(250, 92, 'flúor: 12 mg', 's') + K.t(250, 109, 'agua: 8 kg', 's'));
      h += K.f(v.d, K.t(170, 148, '12 mg ÷ 8 kg = 1.5 ppm', 'to'));
      h += K.f(v.e, K.t(170, 172, 'si viene en gramos: 1 g = 1 000 mg', 's tm'));
      return h + K.f(v.g, K.t(170, 196, 'en agua: 1 kg ≈ 1 L, o sea mg/L', 's ta'));
    };
    // Medio litro a 40 g/L que se lleva a 8 g/L: los mismos 20 puntos en más agua.
    const c1v1 = (v, K) => {
      const dots = (x, y, w, hh) => { let s = ''; for (let i = 0; i < 20; i++) s += K.c(x + 5 + (i * 13) % (w - 10), y + 4 + (i * 7) % Math.max(1, hh - 8), 2.4, 'fk'); return s; };
      const agua = (x, y, hh, op) => K.r(x, y, 66, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="${x}" y="${y}" width="66" height="${hh}" opacity="${op}"/>`;
      let h = K.f(v.a, agua(32, 120, 20, 0.6) + dots(32, 120, 66, 20) + K.pl([[30, 30], [30, 140], [100, 140], [100, 30]]) + K.t(65, 158, '0.5 L a 40 g/L', 's'));
      h += K.f(v.b, K.t(65, 178, '40 · 0.5 = 20 g', 's tg'));
      h += K.f(v.c, VV.flecha(112, 100, 168, 100, 'lm') + K.t(140, 92, '+ agua', 's ta') + agua(182, 40, 100, 0.12) + dots(182, 40, 66, 100) + K.pl([[180, 30], [180, 140], [250, 140], [250, 30]]) + K.t(215, 158, v.d > 0.5 ? '2.5 L a 8 g/L' : '¿? L a 8 g/L', 's'));
      h += K.f(v.d, K.t(215, 178, '20 ÷ 8 = 2.5 L', 's to'));
      h += K.f(v.e, K.t(296, 84, 'agua:', 's tm') + K.t(296, 102, '2.5 − 0.5', 's') + K.t(296, 122, '= 2 L', 'ta'));
      return h + K.f(v.g, K.t(170, 206, 'C₁ · V₁ = C₂ · V₂: 40 · 0.5 = 8 · 2.5', 's tg'));
    };
    // Tres vasos: diluida, concentrada y saturada (con granos en el fondo).
    const tresVasos = (v, K) => {
      let h = K.f(v.a, vaso(K, 20, 32, 84, 90, 0.75, 4, 0, 0.1) + K.t(62, 142, 'diluida', 'ta'));
      h += K.f(v.b, vaso(K, 128, 32, 84, 90, 0.75, 14, 0, 0.45) + K.t(170, 142, 'concentrada', 'tg'));
      h += K.f(v.c, vaso(K, 236, 32, 84, 90, 0.75, 18, 6 * Math.min(1, v.e), 0.7) + K.f(v.d, K.t(278, 142, 'saturada', 'tf')));
      h += K.f(v.d, K.t(170, 168, 'a 20 °C: 36 g de sal en 100 g de agua', 's'));
      h += K.f(v.e, K.t(334, 22, 'lo que sobra, al fondo', 's tm', 'end'));
      return h + K.f(v.g, K.t(170, 192, 'saturada: llegó al tope', 's to'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const tinte = (K, x, y, w, hh, op) => K.r(x, y, w, hh, 'fa', 4) + `<rect class="xf fF sn" x="${K.n(x)}" y="${K.n(y)}" width="${w}" height="${hh}" rx="4" opacity="${K.n(op)}"/>`;
    const eOlla = (K, x, y, f) => tinte(K, x + 4, y + 16, 62, 34, L(0.75, 0.15, f)) + tinte(K, x + 76, y + 28, 22, 22, L(0.15, 0.75, f));
    const eAgua = (K, x, y, f) => {
      const n = R(L(4, 10, f));
      let s = K.r(x + 26, y + 4, 52, 48, 'fn', 5) + K.r(x + 29, y + 12, 46, 37, 'fa', 3);
      for (let i = 0; i < n; i++) s += K.c(x + 36 + (i % 5) * 8, y + 24 + Math.floor(i / 5) * 14, 2.8, 'fk');
      return s;
    };
    const eBolsa = (K, x, y, f) => K.r(x + 16, y + 12, 72, 34, 'fg', 10) + K.t(x + 52, y + 34, f < 0.5 ? '5 g' : '5 000 mg', 's');

    detalla('icf-cn-gases-2', {
      antes: [
        ['Desde cero: disolver y medir cantidades',
          xpMira('dibujo', 'Antes de medir qué tan cargada está una bebida, repasa qué es **disolver** y en qué **unidades** se mide.', { dib: medidas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 196 }, [
            ['En Materia y Mezclas viste mezclas homogéneas: las que se ven iguales en todas partes.', { a: 1 }],
            ['Al revolver, el azúcar se disuelve: se reparte partícula por partícula y deja de verse.', { b: 1 }],
            ['No desapareció: sigue ahí. Por eso el agua queda dulce y pesa más que antes.', { b: 2 }],
            ['Las masas se miden en gramos. Un gramo tiene 1 000 miligramos; un kilogramo, 1 000 gramos.', { c: 1 }],
            ['Los líquidos se miden por su volumen: un litro tiene 1 000 mililitros.', { d: 1 }],
            ['Un dato útil: un mililitro de agua pesa un gramo; un litro, un kilogramo.', { e: 1 }],
          ], 'Disolver es repartir, no desaparecer. 1 g = 1 000 mg, 1 kg = 1 000 g, 1 L = 1 000 mL.'),
          xpHaz('hoja', 'Pon al margen la cantidad que es **igual** a cada una.', { modo: 'margen', rotulos: ['2 000 mg', '500 mL', '3 000 g'], meta: [1, 2, 0], paras: [['Medio litro de leche'], ['Tres kilogramos de arroz'], ['Dos gramos de sal']], pista: 'Cada unidad grande trae mil de la pequeña.' }, 'Medio litro son 500 mL, 3 kg son 3 000 g y 2 g son 2 000 mg.')],
      ],
      luego: {
        'Desde cero: soluto, solvente y disolución': [
          ['Paso a paso: gramos por litro',
            xpMira('dibujo', 'La forma más directa de medir la **concentración**: cuántos **gramos de soluto** le tocan a **cada litro**.', { dib: gpl, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En una jarra hay 21 gramos de panela disueltos en 3 litros de bebida.', { a: 1 }],
              ['Imagina repartir esa bebida en tres botellas de un litro: el soluto se reparte igual.', { b: 1 }],
              ['A cada litro le tocan 7 gramos. Esa es la concentración: 7 gramos por litro.', { c: 1 }, '$21 \\div 3 = 7$'],
              ['Se escribe 7 g/L. La rayita se lee «por cada»: gramos por cada litro.', { d: 1 }],
              ['Un vaso con 10 g en 1 litro tiene menos panela, pero está más cargado: 10 g/L.', { e: 1 }],
              ['Y al revés: si conoces los g/L y los litros, multiplicas para saber los gramos.', { g: 1 }, '$7 \\cdot 3 = 21$'],
            ], 'Concentración en g/L: gramos de soluto entre litros de disolución. Dice cuánto hay en cada litro.'),
            simHaz('diluye', 'Hay 2 L de agua de panela muy clara. Agrega **soluto** hasta que quede a **25 g por litro**.',
              { v: { g: 10, V: 2 }, mueve: ['g'], hasta: c => simCasi(c.conc, 25), sol: { g: 50 },
                predice: { q: 'Si se duplican los gramos de soluto en los mismos litros, la concentración…', ops: ['se duplica', 'no cambia', 'baja a la mitad'], bien: 0,
                  porque: 'El doble de gramos en los mismos litros: a cada litro le toca el doble.' } },
              'Para 25 g en cada litro, con 2 litros, hacen falta $25 \\cdot 2 = 50$ g.')],
        ],
        'Soluto y disolución': [
          ['Paso a paso: molaridad',
            xpMira('dibujo', 'En química el soluto se cuenta en **moles**. La **molaridad** dice cuántos moles hay en cada litro: mol/L.', { dib: molar, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En Reacciones y Cantidades viste el mol: un paquete con un número fijo y enorme de partículas.', { a: 1 }],
              ['La masa molar dice cuánto pesa un mol. Un mol de glucosa, un azúcar, pesa 180 gramos.', { b: 1 }],
              ['Entonces 360 gramos de glucosa son 2 moles: divide los gramos entre la masa molar.', { c: 1 }, '$360 \\div 180 = 2$'],
              ['Esos 2 moles se disuelven en agua hasta completar 4 litros de disolución.', { d: 1 }],
              ['Molaridad: moles de soluto entre litros de disolución. 2 entre 4 da 0.5 mol/L.', { e: 1 }, '$2 \\div 4 = 0.5$'],
              ['También se escribe 0.5 M. Es la misma idea de los g/L, pero contando en moles.', { g: 1 }],
            ], 'Molaridad: moles de soluto entre litros de disolución, en mol/L. Moles: gramos entre la masa molar.'),
            xpHaz('dibujo', 'Hay **3 mol** de sal disueltos. Ajusta el **volumen** de la disolución para que quede a **1.5 mol/L**.', {
              dib: (v, K) => {
                const hh = v.V * 16;
                let s = K.r(50, 20, 110, 104, 'fn', 6) + K.r(53, 121 - hh, 104, hh, 'fa', 4);
                for (let i = 0; i < 3; i++) s += K.c(75 + i * 30, 110, 9, 'fg');
                for (let k = 2; k <= 6; k += 2) s += K.l(160, 121 - k * 16, 168, 121 - k * 16, 'lm') + K.t(172, 125 - k * 16, `${k} L`, 's tm', 'start');
                return s + K.t(262, 50, `3 mol en ${simV(v.V)} L`, 's') + VV.num(262, 84, simV(3 / v.V)) + K.t(262, 104, 'mol/L', 's tm');
              },
              v: { V: 6 }, metas: { V: 2 }, alto: 200, manijas: [{ k: 'V', min: 1, max: 6, paso: 0.5, et: 'volumen de la disolución (L)' }],
              pista: 'Busca el volumen que, al repartir los 3 moles, le deje 1.5 a cada litro.' }, '$3 \\div 2 = 1.5$ mol/L: tres moles repartidos en dos litros.')],
          ['Paso a paso: partes por millón',
            xpMira('dibujo', 'Para cantidades diminutas se usan las **partes por millón**, ppm: miligramos de soluto en cada kilogramo.', { dib: ppm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['Un kilogramo tiene un millón de miligramos. Un miligramo ahí es una parte por millón.', { a: 1 }],
              ['Por eso 1 ppm es 1 miligramo de soluto por cada kilogramo de disolución.', { b: 1 }],
              ['Un tanque tiene 12 miligramos de flúor disueltos en 8 kilogramos de agua.', { c: 1 }],
              ['Divide los miligramos entre los kilogramos: 12 entre 8 da 1.5 ppm.', { d: 1 }, '$12 \\div 8 = 1.5$'],
              ['Antes de dividir revisa las unidades: si el soluto viene en gramos, pásalo a miligramos.', { e: 1 }],
              ['En agua, un kilogramo es casi un litro: por eso también verás miligramos por litro.', { g: 1 }],
            ], 'ppm: miligramos de soluto entre kilogramos de disolución. Sirve para cantidades muy pequeñas.'),
            xpHaz('dibujo', 'Un tanque tiene **5 kg** de agua. Pon los **miligramos** de cloro para que quede a **3 ppm**.', {
              dib: (v, K) => {
                let s = K.r(40, 24, 130, 96, 'fn', 8) + K.r(43, 40, 124, 77, 'fa', 5);
                for (let i = 0; i < R(v.mg); i++) s += K.c(54 + (i % 7) * 17, 54 + Math.floor(i / 7) * 22, 2.6, 'fF');
                return s + K.t(105, 138, '5 kg de agua', 's tm') + K.t(256, 50, `${R(v.mg)} mg ÷ 5 kg`, 's') + VV.num(256, 84, simV(R(v.mg) / 5)) + K.t(256, 104, 'ppm', 's tm');
              },
              v: { mg: 0 }, metas: { mg: 15 }, alto: 200, manijas: [{ k: 'mg', min: 0, max: 20, paso: 1, et: 'miligramos de cloro' }],
              pista: 'Cada ppm es 1 mg por cada kilogramo, y en este tanque hay varios kilogramos.' }, '$15 \\div 5 = 3$ ppm: tres miligramos por cada kilogramo.')],
        ],
        Diluir: [
          ['Paso a paso: la cuenta de diluir',
            xpMira('dibujo', 'Al diluir, el soluto **no se pierde**: lo que había antes es lo que hay después. De ahí sale $C_1 \\cdot V_1 = C_2 \\cdot V_2$.', { dib: c1v1, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Hay medio litro de un jarabe muy cargado: 40 gramos por litro.', { a: 1 }],
              ['Paso 1: ¿cuánto soluto hay? Concentración por volumen: 40 por 0.5 son 20 gramos.', { b: 1 }, '$40 \\cdot 0.5 = 20$'],
              ['Se quiere bajar a 8 g/L agregando solo agua. Los 20 gramos siguen siendo 20.', { c: 1 }],
              ['Paso 2: ¿en cuántos litros quedan 20 gramos a 8 por litro? En 2.5 litros.', { d: 1 }, '$20 \\div 8 = 2.5$'],
              ['Paso 3: ya había medio litro. El agua que se agrega es la diferencia: 2 litros.', { e: 1 }, '$2.5 - 0.5 = 2$'],
              ['En una línea: concentración por volumen de antes es igual a la de después.', { g: 1 }, '$40 \\cdot 0.5 = 8 \\cdot 2.5$'],
            ], 'Al diluir, $C_1 \\cdot V_1 = C_2 \\cdot V_2$: el soluto es el mismo. El agua agregada es $V_2 - V_1$.'),
            xpHaz('dibujo', 'Hay **1 L** de tinta a **18 g/L**. Mueve el **agua que agregas** hasta dejarla a **6 g/L**.', {
              dib: (v, K) => {
                const V = 1 + v.w, hh = V * 20;
                const s = K.r(52, 123 - hh, 96, hh, 'fa sn', 0) + `<rect class="xf fA sn" x="52" y="${K.n(123 - hh)}" width="96" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, 0.05 + 0.75 / V))}"/>` + K.pl([[50, 16], [50, 124], [150, 124], [150, 16]]);
                return s + K.t(100, 142, `volumen: ${simV(V)} L`, 's tm') + K.t(256, 44, `18 g ÷ ${simV(V)} L`, 's') + VV.num(256, 78, simV(18 / V)) + K.t(256, 98, 'g por litro', 's tm');
              },
              v: { w: 0 }, metas: { w: 2 }, alto: 200, manijas: [{ k: 'w', min: 0, max: 4, paso: 0.5, et: 'agua agregada (L)' }],
              pista: 'Los 18 g no cambian. Busca en cuántos litros quedan a 6 por litro y descuenta el litro que ya había.' }, 'Los 18 g a 6 g/L llenan 3 L: como ya había 1 L, se agregan 2 L.')],
        ],
        'Otras cosas que se hacen': [
          ['Paso a paso: diluida, concentrada y saturada',
            xpMira('dibujo', 'Tres palabras describen una disolución sin dar números: **diluida**, **concentrada** y **saturada**.', { dib: tresVasos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 202 }, [
              ['Diluida: tiene poco soluto para su cantidad de solvente. Un tinto claro.', { a: 1 }],
              ['Concentrada: tiene mucho soluto en el mismo solvente. Un tinto bien cargado.', { b: 1 }],
              ['Pero no cabe soluto sin fin: hay un máximo que se puede disolver.', { c: 1 }],
              ['Saturada: ya tiene disuelto ese máximo. Para la sal, 36 g en 100 g de agua, a 20 °C.', { d: 1 }],
              ['Si echas más, no se disuelve: se queda en el fondo, y la concentración no sube.', { e: 1 }],
              ['Diluida y concentrada comparan; saturada dice que llegó al tope a esa temperatura.', { g: 1 }],
            ], 'Diluida: poco soluto. Concentrada: mucho. Saturada: tiene el máximo que se disuelve a esa temperatura.'),
            xpHaz('dibujo', 'A 20 °C caben 36 g de sal por cada 100 g de agua. Aquí hay **200 g** de agua: echa **sal** hasta saturarla, sin que sobre.', {
              dib: (v, K) => {
                const d = Math.min(v.s, 72), f = Math.max(0, v.s - 72);
                return vaso(K, 60, 20, 110, 104, 0.8, d / 4, f / 3, Math.min(0.7, d / 100)) + K.t(115, 140, '200 g de agua a 20 °C', 's tm') + K.t(256, 50, `disueltos: ${R(d)} g`, 's ta') + K.t(256, 76, `en el fondo: ${R(f)} g`, f > 0 ? 's tf' : 's tm') + K.t(256, 102, `echados: ${R(v.s)} g`, 's');
              },
              v: { s: 0 }, metas: { s: 72 }, alto: 200, manijas: [{ k: 's', min: 0, max: 90, paso: 9, et: 'sal que echas (g)' }],
              pista: 'Con el doble de agua cabe el doble de sal. Agrega mientras todo se disuelva y devuélvete si quedan granos.' }, 'En 200 g de agua caben $36 \\cdot 2 = 72$ g: con más, el resto se queda en el fondo.')],
        ],
        'Más difícil: mezclar dos disoluciones': [
          ['Errores con la concentración',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre la concentración. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: más sal, más salada', 'pasa: olla 2 g/L, taza 10 g/L', eOlla], ['b', 'idea: el agua gasta el soluto', 'pasa: mismos gramos, más litros', eAgua], ['c', 'idea: 5 g en 2 kg, 2.5 ppm', 'pasa: 5 000 mg, o sea 2 500 ppm', eBolsa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: la olla tiene más sal que la taza, así que su caldo sabe más salado.', { a: 1 }],
              ['Lo que pasa: la olla va a 2 g/L y la taza a 10 g/L. Cuenta el soluto por cada litro.', { a: 2 }],
              ['Idea equivocada: al agregar agua, parte del soluto se gasta o desaparece.', { b: 1 }],
              ['Lo que pasa: los gramos son los mismos, repartidos en más litros. Solo baja la concentración.', { b: 2 }],
              ['Idea equivocada: 5 gramos en 2 kilogramos son 2.5 ppm, porque 5 entre 2 da 2.5.', { c: 1 }],
              ['Lo que pasa: las ppm van en miligramos. 5 gramos son 5 000 mg: da 2 500 ppm.', { c: 2 }],
            ], 'Concentrada no es «con mucho soluto»: es mucho por litro. Diluir no gasta soluto. Y revisa las unidades.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un tanque puede tener más sal que un vaso y, aun así, estar menos salado'], ['Al agregar agua a un jugo, parte del azúcar se pierde'], ['3 g de soluto en 1 kg de disolución son 3 000 ppm'], ['Una disolución saturada disuelve todo el soluto que se le eche']], pista: 'En cada una pregunta: ¿cuánto soluto por porción?, ¿salió soluto?, ¿en qué unidad va?' }, 'Cuenta el soluto por porción; y 3 g son 3 000 mg, que en 1 kg dan 3 000 ppm.')],
        ],
      },
      previo: {
        'Soluto y disolución': [
          ['Paso a paso: porcentaje en masa',
            xpMira('dibujo', 'El **porcentaje en masa** dice cuántos gramos de soluto hay en cada **100 gramos de disolución**. Ojo: de disolución.', { dib: pmasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Se disuelven 12 gramos de sal en 138 gramos de agua.', { a: 1 }],
              ['Paso 1: la disolución es todo junto, soluto más solvente (o disolvente). Pesa 150 gramos.', { b: 1 }, '$12 + 138 = 150$'],
              ['Paso 2: divide el soluto entre la disolución. 12 entre 150 da 0.08.', { c: 1 }, '$12 \\div 150 = 0.08$'],
              ['Paso 3: multiplica por 100. Es una disolución al 8 % en masa.', { d: 1 }, '$0.08 \\times 100 = 8$'],
              ['Significa que en cada 100 gramos de esa agua salada hay 8 gramos de sal.', { e: 1 }],
              ['El error típico es dividir entre el agua sola. Siempre se divide entre el total.', { g: 1 }],
            ], 'Porcentaje en masa: gramos de soluto entre gramos de disolución (soluto más solvente), por 100.'),
            simHaz('gases-vaso', 'Prepara **200 g** de disolución de sal al **10 %** en masa: ajusta los gramos de soluto y los de agua.',
              { v: { s: 5, a: 100 }, hasta: c => c.total === 200 && simCasi(c.pct, 10), sol: { s: 20, a: 180 },
                predice: { q: 'Con 20 g de sal en 100 g de agua, el porcentaje en masa…', ops: ['es menor que 20 %', 'es justo 20 %', 'es mayor que 20 %'], bien: 0,
                  porque: 'El total es 120 g, no 100: 20 entre 120 da cerca de 16.7 %.' } },
              'El 10 % de 200 g son 20 g de sal; el resto, 180 g, es agua.')],
        ],
      },
      practica: {
        'Paso a paso: porcentaje en masa': ['gases-salmuera-balanza'],
        'Paso a paso: molaridad': ['gases-soda-matraz'],
        'Paso a paso: partes por millón': ['gases-cloro-tanque'],
        'Otras cosas que se hacen': ['gases-salina-evapora'],
        'Paso a paso: diluida, concentrada y saturada': ['gases-vaso-saturado'],
        'Errores con la concentración': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Concentración: soluto entre disolución (g/L, %, mol/L o ppm). Al diluir el soluto no cambia: C₁·V₁ = C₂·V₂.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-herencia.js
// Lecciones muy detalladas del mundo «icf-cn-herencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Herencia y Evolución», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Trae cuatro modelos de simulación propios: `herencia-flores`, `herencia-ligada`, `herencia-divide` y `herencia-poblacion`.
{
  const { el, aro, via } = OGX;
  const R = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const pie = (v, K, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cromosoma sencillo (bastón) o ya copiado (dos bastones cruzados, en X).
  const baston = (K, x, y, h, cls) => K.r(x - 3, y - h / 2, 6, h, cls, 3);
  const doble = (K, x, y, h, cls) => K.l(x - 4, y - h / 2, x + 4, y + h / 2, `${cls} gr`) + K.l(x + 4, y - h / 2, x - 4, y + h / 2, `${cls} gr`);
  // Cromosomas dentro de una célula redonda: n bastones o n equis, en una fila centrada.
  const nucleoCon = (K, x, y, r, n, dup, par) => {
    let h = K.c(x, y, r, 'fc') + aro(x, y, r, r, 'lm');
    const paso = Math.min(9, (r * 1.5) / Math.max(1, n)), alto = Math.min(16, r * 0.8);
    for (let i = 0; i < n; i++) {
      const cx = x + (i - (n - 1) / 2) * paso, tono = par ? (i % 2 ? 'v' : 'a') : 'a';
      h += dup ? doble(K, cx, y, alto, `l${tono === 'v' ? 'g' : 'a'}`) : baston(K, cx, y, alto, `f${tono === 'v' ? 'G' : 'A'}`);
    }
    return h;
  };
  // Los seres vivos son las ilustraciones naturalistas de BIO (js/explora-bio.js). Estos ayudantes conservan el sitio, el tamaño
  // y el sentido de los tonos que usaban las escenas (roja, rosada y blanca; verde y pardo; rojo y amarillo…).
  const VAR = { flor: { fF: 'roja', ff: 'rosada', fc: 'blanca' }, tomate: { fF: 'rojo', fG: 'amarillo' }, salta: { fo: 'verde', fg: 'pardo' },
    caracol: { fg: 'dorado', ff: 'rojizo', fv: 'morado', fo: 'verde' }, liebre: { fc: 'blanca', fg: 'parda' } };
  // Flor de cinco pétalos con su tallo.
  const flor = (K, x, y, cls, s = 1) => BIO.en(x, y, 1.3 * s, 'flor', { v: VAR.flor[cls], tallo: 18 });
  // Tomate con su cáliz.
  const tomate = (K, x, y, r, cls) => BIO.en(x, y, r / 12, 'tomate', VAR.tomate[cls]);
  // Saltamontes de perfil.
  const salta = (K, x, y, cls, s = 1) => BIO.en(x + s, y - s, 0.64 * s, 'saltamontes', VAR.salta[cls]);
  // Ave pequeña que caza.
  const ave = (K, x, y) => BIO.en(x, y, 1, 'pajaro');
  // Caracol: concha en espiral y cuerpo.
  const caracol = (K, x, y, r, cls) => BIO.en(x + r * 0.5, y + r * 0.15, r / 10, 'caracol', VAR.caracol[cls]);
  // Liebre sentada.
  const liebre = (K, x, y, cls) => BIO.en(x + 1, y - 6.5, 1.18, 'liebre', VAR.liebre[cls]);
  // Pez, con patas si hace falta, y anfibio.
  const pez = (K, x, y, patas) => BIO.en(x - 4, y, 1.3, 'pez', { v: 'azul', patas });
  const anfibio = (K, x, y) => BIO.en(x - 3, y - 1, 1.3, 'anfibio');
  // Lo que se cree frente a lo que pasa: cuatro situaciones dibujadas, que aparecen de una en una (v.k).
  const casos = lista => (v, K) => lista.map(([cree, pasa, dib], i) => {
    const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 108, cx = x0 + 81;
    return K.f((v.k || 0) - i, K.r(x0, y0, 162, 102, 'fn', 10) + K.t(cx, y0 + 19, cree, 's tf') + K.l(cx - cree.length * 3.1, y0 + 15, cx + cree.length * 3.1, y0 + 15, 'lf') + dib(K, cx, y0 + 52) + K.t(cx, y0 + 92, pasa, 's to'));
  }).join('') + (v.e ? K.t(170, 234, v.e, 's ta') : '');
  // Fila de casillas con letras (una tira de ADN).
  const tira = (K, letras, y, x0 = 26, w = 24, marca = []) => [...letras].map((c, i) => K.r(x0 + i * w, y, w - 3, 26, marca.includes(i) ? 'ff' : 'fc', 5) + K.t(x0 + i * w + (w - 3) / 2, y + 18, c, marca.includes(i) ? 'tf' : '')).join('');
  // Puntos en rejilla: los primeros n1 de una clase y el resto de otra.
  const puntos = (K, x0, y0, n1, n2, c1, c2, cols = 10, d = 13) => Array.from({ length: n1 + n2 }, (_, i) => K.c(x0 + (i % cols) * d, y0 + Math.floor(i / cols) * d, 4.6, i < n1 ? c1 : c2)).join('');

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // Entre un momento y otro la escena pasa por valores intermedios: los mandos se leen redondeados.
  const ent = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
  // Dominancia incompleta: flores RR rojas, RB rosadas y BB blancas.
  const GF = ['RR', 'RB', 'BB'], CF = { RR: 'fF', RB: 'ff', BB: 'fc' }, NF = { RR: 'roja', RB: 'rosada', BB: 'blanca' };
  SIM.modelos['herencia-flores'] = {
    alto: 176, v: { a: 0, b: 2 },
    mandos: { a: { min: 0, max: 2, paso: 1, et: 'Planta 1', rot: v => `${GF[v.a]} · ${NF[GF[v.a]]}` }, b: { min: 0, max: 2, paso: 1, et: 'Planta 2', rot: v => `${GF[v.b]} · ${NF[GF[v.b]]}` } },
    calc(v0) {
      const v = ent(v0), hijos = [...GF[v.a]].flatMap(x => [...GF[v.b]].map(y => (x === 'B' && y === 'R' ? 'RB' : x + y)));
      const n = g => hijos.filter(h => h === g).length, roja = n('RR'), rosada = n('RB'), blanca = n('BB');
      return { hijos, roja, rosada, blanca, colores: [roja, rosada, blanca].filter(Boolean).length };
    },
    dib(v0, K, c) {
      const v = ent(v0), x0 = 62, y0 = 40, w = 64, hh = 62, A = [...GF[v.a]], B = [...GF[v.b]];
      let h = K.t(x0 - 34, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 12, 'P2', 's tm');
      B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 8, g, 'b'); });
      A.forEach((g, i) => { h += K.t(x0 - 14, y0 + (i + 0.5) * hh + 6, g, 'b'); });
      c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2, cx = x0 + (j + 0.5) * w, cy = y0 + i * hh; h += K.r(x0 + j * w + 2, cy + 2, w - 4, hh - 4, 'fn', 8) + flor(K, cx - 12, cy + 20, CF[g], 0.8) + K.t(cx + 14, cy + 36, g, ''); });
      [['RR', c.roja], ['RB', c.rosada], ['BB', c.blanca]].forEach(([g, q], i) => { const y = 40 + i * 46; h += K.c(226, y, 9, CF[g]) + aro(226, y, 9, 9, 'lm') + K.t(242, y + 5, `${NF[g]}: ${q} de 4`, 's', 'start'); });
      return h;
    },
    lee: (v, c) => `$\\text{${GF[v.a]}} \\times \\text{${GF[v.b]}}$ · rojas $\\tfrac{${c.roja}}{4}$ · rosadas $\\tfrac{${c.rosada}}{4}$ · blancas $\\tfrac{${c.blanca}}{4}$`,
    dice: (v, c) => (c.colores === 3 ? 'Salen los tres colores: 1 roja, 2 rosadas y 1 blanca de cada 4.' : c.colores === 1 ? `Todas las hijas salen iguales: ${NF[c.hijos[0]]}s.`
      : `Salen dos colores: la mitad ${NF[c.hijos[0]]}s y la mitad ${NF[c.hijos[3]]}s.`),
  };

  // Herencia ligada al X: la madre tiene dos X y el padre un X y un Y. D ve bien; d, daltonismo.
  const MA = ['DD', 'Dd', 'dd'], PA = ['D', 'd'], NM = ['ve bien', 'portadora', 'daltónica'], NP = ['ve bien', 'daltónico'];
  const equis = (K, x, y, a) => K.t(x, y, 'X', 'b') + K.c(x + 11, y - 12, 7, a === 'd' ? 'ff' : 'fo') + K.t(x + 11, y - 8, a, 's');
  const ye = (K, x, y) => K.t(x, y, 'Y', 'b tm');
  SIM.modelos['herencia-ligada'] = {
    alto: 196, v: { m: 1, p: 0 },
    mandos: { m: { min: 0, max: 2, paso: 1, et: 'Madre', rot: v => NM[v.m] }, p: { min: 0, max: 1, paso: 1, et: 'Padre', rot: v => NP[v.p] } },
    calc(v0) {
      const v = ent(v0), hijas = [...MA[v.m]].map(x => (x + PA[v.p] === 'dD' ? 'Dd' : x + PA[v.p])), hijos = [...MA[v.m]];
      return { hijas, hijos, hijasDal: hijas.filter(g => g === 'dd').length, hijasPort: hijas.filter(g => g === 'Dd').length, hijosDal: hijos.filter(g => g === 'd').length };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.t(96, 14, 'madre', 's tm') + equis(K, 80, 44, MA[v.m][0]) + equis(K, 112, 44, MA[v.m][1]) + K.t(244, 14, 'padre', 's tm') + equis(K, 228, 44, PA[v.p]) + ye(K, 260, 44);
      h += K.l(20, 62, 320, 62, 'lm d') + K.t(88, 80, 'hijas', 's tm') + K.t(252, 80, 'hijos', 's tm');
      c.hijas.forEach((g, i) => { const x = 50 + i * 76, mal = g === 'dd', por = g === 'Dd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : por ? 'fg' : 'fc', 9) + equis(K, x - 14, 128, g[0]) + equis(K, x + 12, 128, g[1]) + K.t(x, 162, mal ? 'daltónica' : por ? 'portadora' : 've bien', 's'); });
      c.hijos.forEach((g, i) => { const x = 214 + i * 76, mal = g === 'd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : 'fc', 9) + equis(K, x - 14, 128, g) + ye(K, x + 14, 128) + K.t(x, 162, mal ? 'daltónico' : 've bien', 's'); });
      return h;
    },
    lee: (v, c) => `hijas daltónicas $\\tfrac{${c.hijasDal}}{2}$ · hijas portadoras $\\tfrac{${c.hijasPort}}{2}$ · hijos daltónicos $\\tfrac{${c.hijosDal}}{2}$`,
    dice: (v, c) => (c.hijasDal ? `Hay hijas daltónicas: recibieron una d de la madre y otra del padre.` : c.hijosDal === 2 ? 'Todos los hijos varones salen daltónicos: la madre solo tiene X con d.'
      : c.hijosDal === 1 ? 'La mitad de los hijos varones sale daltónica: depende de cuál X les dé la madre.' : c.hijasPort ? 'Nadie es daltónico, pero las hijas quedan portadoras por el X del padre.' : 'Nadie recibe una d: ni hijas ni hijos son daltónicos.'),
  };

  // Mitosis y meiosis lado a lado: cuántas células hay y cuántos cromosomas lleva cada una en cada etapa.
  const ETAPA = ['inicio', 'copia del ADN', '1.ª división', 'final'];
  SIM.modelos['herencia-divide'] = {
    alto: 172, v: { n: 4, e: 0 },
    mandos: { n: { min: 2, max: 8, paso: 2, et: 'Cromosomas de la célula inicial' }, e: { min: 0, max: 3, paso: 1, et: 'Etapa', rot: v => ETAPA[v.e] } },
    calc(v0) {
      const v = ent(v0);
      return { mit: { cel: v.e < 2 ? 1 : 2, crom: v.n, dup: v.e === 1 }, mei: { cel: v.e < 2 ? 1 : v.e === 2 ? 2 : 4, crom: v.e < 2 ? v.n : v.n / 2, dup: v.e === 1 || v.e === 2 } };
    },
    dib(v, K, c) {
      const lado = (cx, nombre, q) => {
        const r = q.cel === 1 ? 34 : q.cel === 2 ? 26 : 17, sep = q.cel === 2 ? 60 : 39;
        let h = K.t(cx, 16, nombre, 's tm');
        for (let i = 0; i < q.cel; i++) h += nucleoCon(K, cx + (i - (q.cel - 1) / 2) * sep, 76, r, q.crom, q.dup, true);
        return h + K.t(cx, 136, `${q.cel} ${q.cel === 1 ? 'célula' : 'células'}`, 's') + K.t(cx, 156, `${q.crom} cromosomas${q.cel > 1 ? ' c/u' : ''}${q.dup ? ', dobles' : ''}`, 's ta');
      };
      return lado(86, 'mitosis', c.mit) + K.l(170, 8, 170, 164, 'lm d') + lado(254, 'meiosis', c.mei);
    },
    lee: (v, c) => `mitosis: $${c.mit.cel}$ de $${c.mit.crom}$ · meiosis: $${c.mei.cel}$ de $${c.mei.crom}$`,
    dice: (v, c) => (v.e === 0 ? `Las dos empiezan igual: una célula con ${v.n} cromosomas.` : v.e === 1 ? 'Las dos copian su ADN: cada cromosoma queda doble, en forma de X.'
      : v.e === 2 ? `La mitosis ya terminó: 2 células de ${v.n}. La meiosis separó los pares: 2 de ${v.n / 2}.` : `Mitosis: 2 células de ${v.n}. Meiosis: 4 gametos de ${v.n / 2}, la mitad.`),
  };

  // Una población de 20 saltamontes, 4 pardos y 16 verdes, que cambia por generaciones según el pasto y las aves.
  const SITIO = Array.from({ length: 20 }, (_, i) => [34 + (i % 5) * 42 + ((i * 7) % 3) * 5, 28 + Math.floor(i / 5) * 28 + ((i * 5) % 4) * 3]);
  SIM.modelos['herencia-poblacion'] = {
    alto: 160, v: { f: 0, d: 0, g: 0 },
    mandos: { f: { min: 0, max: 1, paso: 1, et: 'Pasto', rot: v => (v.f ? 'seco, pardo' : 'verde') }, d: { min: 0, max: 1, paso: 1, et: 'Aves que cazan', rot: v => (v.d ? 'hay' : 'no hay') }, g: { min: 0, max: 6, paso: 1, et: 'Generaciones' } },
    calc(v0) {
      const v = ent(v0);
      let p = 0.2;
      for (let i = 0; i < v.g; i++) if (v.d) p = v.f ? 2 * p / (2 * p + 1 - p) : p / (p + 2 * (1 - p));
      const par = Math.round(20 * p);
      return { par, ver: 20 - par, pct: Math.round(par * 5) };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.r(10, 10, 226, 122, v.f ? 'fg' : 'fo', 12);
      SITIO.forEach(([x, y], i) => { h += salta(K, x, y, (i * 7) % 20 < c.par ? 'fg' : 'fo', 0.85); });
      if (v.d) h += ave(K, 196, 26);
      return h + K.t(124, 150, `generación ${v.g} · pasto ${v.f ? 'seco' : 'verde'}`, 's tm') + VV.num(290, 50, c.par, '', 'tg') + K.t(290, 68, 'pardos', 's tm') + VV.num(290, 108, c.ver, '', 'to') + K.t(290, 126, 'verdes', 's tm');
    },
    lee: (v, c) => `pardos $\\tfrac{${c.par}}{20} = ${c.pct}\\,\\%$ · verdes $\\tfrac{${c.ver}}{20} = ${100 - c.pct}\\,\\%$`,
    dice: (v, c) => (!v.d ? 'Sin aves ningún color tiene ventaja: la proporción se queda como estaba.' : !v.g ? 'Hay aves, pero todavía no ha pasado ninguna generación.'
      : v.f ? `En pasto seco el pardo se esconde mejor: ya son ${c.par} de 20.` : `En pasto verde el pardo se ve más: quedan ${c.par} de 20.`),
  };

  // ------------------------------------------------------------------------------------------------- escenas, lección 1
  // De la persona al gen: cinco pasos de acercamiento.
  const zoom = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(34, 46, 9, 'fa') + K.r(22, 58, 24, 34, 'fa', 9) + K.t(34, 116, 'tú', 's'));
    h += K.f(k - 1, K.ar(54, 66, 76, 66, 'lm') + K.c(104, 66, 24, 'fc') + aro(104, 66, 24, 24, 'lm') + K.c(104, 66, 9, 'fv') + K.t(104, 116, 'célula', 's'));
    h += K.f(k - 2, K.ar(132, 66, 150, 66, 'lm') + K.c(176, 66, 22, 'fv') + via('M164 62 C170 50 176 78 182 64 C186 56 190 70 188 74', 'xl la') + K.t(176, 116, 'núcleo', 's'));
    h += K.f(k - 3, K.ar(202, 66, 220, 66, 'lm') + doble(K, 244, 66, 40, 'la') + K.t(244, 116, 'cromosoma', 's'));
    h += K.f(k - 4, K.ar(262, 66, 278, 66, 'lm') + K.l(294, 44, 294, 88, 'lm') + K.l(318, 44, 318, 88, 'lm') + [48, 56, 64, 72, 80].map((y, i) => K.l(294, y, 318, y, i === 1 || i === 2 ? 'lf gr' : 'lm')).join('') + K.t(306, 116, 'gen', 's tf'));
    return h + pie(v, K, 150);
  };
  // La receta del pigmento: C funciona, c está dañada. Tres plantas de tomate.
  const tarjetas = (K, x, y, g) => [...g].map((a, i) => K.r(x - 24 + i * 26, y, 22, 26, a === 'C' ? 'fo' : 'fc', 5) + K.t(x - 13 + i * 26, y + 18, a, a === 'C' ? '' : 'tm')).join('');
  const receta = (v, K) => [['CC', 60], ['Cc', 170], ['cc', 280]].map(([g, x], i) => K.f((v.k || 0) - i, tomate(K, x, 50, 24, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, x, 86, g) + K.t(x, 132, g === 'cc' ? 'amarillo' : 'rojo', 's'))).join('') + pie(v, K, 158);
  const unaMata = (v, K) => { const g = ['CC', 'Cc', 'cc'][Math.round(v.n)]; return tomate(K, 110, 60, 34, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, 230, 34, g) + K.t(230, 82, `genotipo: ${g}`, 's') + K.t(230, 102, `recetas buenas: ${2 - Math.round(v.n)}`, 's tm') + K.t(110, 122, g === 'cc' ? 'amarillo' : 'rojo', 'ta'); };
  // Tres pares de cromosomas con sus alelos: homocigotos y heterocigoto.
  const pares = (v, K) => [['CC', 60, 'a', 'homocigoto', 'dominante'], ['cc', 280, 'b', 'homocigoto', 'recesivo'], ['Cc', 170, 'c', 'heterocigoto', 'un alelo de cada uno']].map(([g, x, f, n1, n2]) => K.f(v[f],
    [...g].map((a, i) => { const cx = x - 12 + i * 24; return baston(K, cx, 60, 62, 'fc') + aro(cx, 60, 3, 31, 'lm') + K.r(cx - 5, 50, 10, 14, a === 'C' ? 'fF' : 'fG', 3) + K.t(cx, 108, a, 'b'); }).join('') + K.t(x, 130, n1, 's') + K.t(x, 146, n2, 's tm'))).join('') + pie(v, K, 172);
  // El cuadro de Punnett que se arma paso a paso: maíz morado (P) o amarillo (pp).
  const arma = (g1, g2) => (v, K) => {
    const k = v.k || 0, x0 = 122, y0 = 58, w = 62, hh = 46, orden = (a, b) => (a < b ? a + b : b + a);
    let h = K.f(k, K.t(170, 20, `${g1} × ${g2}`, 'b'));
    h += K.f(k - 1, [...g1].map((a, j) => K.c(x0 + (j + 0.5) * w, y0 - 16, 11, 'fa') + K.t(x0 + (j + 0.5) * w, y0 - 11, a, '')).join(''));
    h += K.f(k - 2, [...g2].map((a, i) => K.c(x0 - 18, y0 + (i + 0.5) * hh, 11, 'fg') + K.t(x0 - 18, y0 + (i + 0.5) * hh + 5, a, '')).join(''));
    [...g2].forEach((b, i) => [...g1].forEach((a, j) => { const g = orden(a, b), mor = g.includes('P'); h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, k >= 4 ? (mor ? 'fv' : 'fG') : 'fn', 8) + K.f(k - 3, K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b')); }));
    return h + pie(v, K, 174);
  };
  // Dos plantas, roja y blanca, y su hija rosada.
  const rosadas = (v, K) => K.f(v.k, flor(K, 90, 36, 'fF', 1.2) + K.t(90, 96, 'RR · roja', 's') + flor(K, 250, 36, 'fc', 1.2) + K.t(250, 96, 'BB · blanca', 's') + K.t(170, 50, '×', 'b tm'))
    + K.f((v.k || 0) - 1, K.ar(110, 104, 150, 124, 'lm') + K.ar(230, 104, 190, 124, 'lm') + flor(K, 170, 136, 'ff', 1.2) + K.t(170, 196, 'RB · rosada', 's tf')) + pie(v, K, 216);
  // Glóbulos rojos con sus marcas: grupos A, B, AB y O.
  const globulo = (K, x, y, a, b) => {
    let h = K.c(x, y, 26, 'fF') + aro(x, y, 26, 26, 'lm') + el(x, y, 12, 9, 'ff');
    [30, 150, 270].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (a) h += K.p([[px, py - 6], [px - 5, py + 4], [px + 5, py + 4]], 'fA'); });
    [90, 210, 330].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (b) h += K.r(px - 4.5, py - 4.5, 9, 9, 'fG', 2); });
    return h;
  };
  const sangre = (v, K) => [['grupo A', 1, 0], ['grupo B', 0, 1], ['grupo AB', 1, 1], ['grupo O', 0, 0]].map(([n, a, b], i) => K.f((v.k || 0) - i, globulo(K, 46 + i * 83, 58, a, b) + K.t(46 + i * 83, 118, n, 's'))).join('')
    + K.p([[30, 138], [25, 148], [35, 148]], 'fA') + K.t(42, 148, 'marca A', 's tm', 'start') + K.r(196, 139, 9, 9, 'fG', 2) + K.t(212, 148, 'marca B', 's tm', 'start') + pie(v, K, 174);
  // Los cromosomas sexuales: la madre da X; el padre, X o Y.
  const sexo = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(46, 10, 96, 46, 'fa', 10) + K.t(94, 28, 'madre', 's') + K.t(94, 48, 'X X', 'b') + K.r(198, 10, 96, 46, 'fg', 10) + K.t(246, 28, 'padre', 's') + K.t(246, 48, 'X Y', 'b'));
    h += K.f(k - 1, K.ar(78, 58, 68, 82, 'lm') + K.ar(110, 58, 120, 82, 'lm') + K.c(64, 98, 14, 'fa') + K.t(64, 104, 'X', '') + K.c(124, 98, 14, 'fa') + K.t(124, 104, 'X', '') + K.t(94, 128, 'óvulos', 's tm'));
    h += K.f(k - 2, K.ar(230, 58, 220, 82, 'lm') + K.ar(262, 58, 272, 82, 'lm') + K.c(216, 98, 14, 'fg') + K.t(216, 104, 'X', '') + K.c(276, 98, 14, 'fg') + K.t(276, 104, 'Y', '') + K.t(246, 128, 'espermatozoides', 's tm'));
    h += K.f(k - 3, K.r(60, 142, 100, 40, 'fc', 10) + K.t(110, 160, 'X + X', '') + K.t(110, 176, 'niña', 's ta'));
    h += K.f(k - 4, K.r(180, 142, 100, 40, 'fc', 10) + K.t(230, 160, 'X + Y', '') + K.t(230, 176, 'niño', 's tg'));
    return h + pie(v, K, 202);
  };
  // El gen de ver colores va en el X: portadora, daltónico y daltónica.
  const ligada = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, equis(K, 40, 38, 'D') + K.t(66, 34, 'X: lleva el gen de ver colores', 's', 'start')) + K.f(k - 1, ye(K, 40, 70) + K.t(66, 66, 'Y: no tiene ese gen', 's tm', 'start'));
    h += K.f(k - 2, K.r(14, 88, 100, 84, 'fg', 10) + equis(K, 46, 128, 'D') + equis(K, 76, 128, 'd') + K.t(64, 150, 'mujer', 's tm') + K.t(64, 166, 'portadora', 's'));
    h += K.f(k - 3, K.r(120, 88, 100, 84, 'ff', 10) + equis(K, 152, 128, 'd') + ye(K, 186, 128) + K.t(170, 150, 'hombre', 's tm') + K.t(170, 166, 'daltónico', 's'));
    h += K.f(k - 4, K.r(226, 88, 100, 84, 'ff', 10) + equis(K, 258, 128, 'd') + equis(K, 288, 128, 'd') + K.t(276, 150, 'mujer', 's tm') + K.t(276, 166, 'daltónica', 's'));
    return h + pie(v, K, 190);
  };
  const gente = (K, x, y, n, raro) => Array.from({ length: n }, (_, i) => K.c(x - (n - 1) * 7 + i * 14, y, 5.5, i === raro ? 'fF' : 'fc')).join('');
  const errores1 = casos([
    ['dominante = más común', 'puede ser muy raro', (K, x, y) => gente(K, x, y, 9, 4) + K.t(x, y + 22, 'seis dedos: 1 entre miles', 's tm')],
    ['el hijo sale igual', 'Aa × Aa puede dar aa', (K, x, y) => tomate(K, x - 46, y, 11, 'fF') + tomate(K, x - 18, y, 11, 'fF') + K.ar(x, y, x + 22, y, 'lm') + tomate(K, x + 42, y, 11, 'fG')],
    ['de 4 hijos, 1 exacto', 'es probabilidad, no cuota', (K, x, y) => [0, 1, 2, 3].map(i => tomate(K, x - 39 + i * 26, y, 10, 'fF')).join('')],
    ['papá da el X al hijo', 'al hijo le da el Y', (K, x, y) => K.t(x - 40, y + 6, 'X Y', 'b') + K.ar(x - 14, y, x + 14, y, 'lg') + K.c(x + 34, y, 15, 'fg') + K.t(x + 34, y + 6, 'Y', 'b')],
  ]);

  // ================================================================================================== 1 · genes y cruces
  xpDetalla('icf-cn-herencia-1', {
    antes: [
      ['Desde cero: del ADN al gen',
        xpMira('dibujo', 'Te pareces a tus padres porque heredaste sus **instrucciones**. Vamos a buscarlas, de lo grande a lo pequeño.', { dib: zoom, v: { k: 1, t: '' }, alto: 162 }, [
          ['En «Célula y Organismos» viste que el ADN guarda las instrucciones del cuerpo.', { k: 2 }],
          ['Casi todas tus células tienen un núcleo, y ahí adentro está el ADN.', { k: 3 }],
          ['El ADN es larguísimo: va enrollado en paquetes llamados cromosomas.', { k: 4 }],
          ['Un gen es un trozo de ese ADN con la instrucción para un rasgo.', { k: 5 }],
          ['Tienes 46 cromosomas: 23 vinieron de tu madre y 23 de tu padre.', { t: '46 = 23 + 23' }],
          ['Por eso de cada gen tienes dos copias: una de cada progenitor.', { t: 'dos copias de cada gen' }],
        ], 'Célula, núcleo, cromosoma, gen: de cada gen tienes dos copias, una de la madre y otra del padre.'),
        xpHaz('fichas', 'Ordena del más **grande** al más **pequeño**.', { slots: fila('el más grande', 'en medio', 'el más pequeño'), fichas: ['gen', 'núcleo', 'cromosoma', 'tejido'], meta: ['núcleo', 'cromosoma', 'gen'], alto: 96, pista: 'El gen es un trozo de ADN, y el ADN va enrollado dentro de algo que está en el núcleo.' }, 'El núcleo guarda los cromosomas y cada cromosoma lleva muchos genes.')],
    ],
    luego: {
      'Desde cero: qué se hereda': [['Dominante y recesivo: cuál se nota',
        xpMira('dibujo', 'Un mismo gen puede venir en **versiones** distintas, los alelos. ¿Cuál de las dos se nota?', { dib: receta, v: { k: 0, t: '' }, alto: 170 }, [
          ['Imagina que el gen del color del tomate es una receta para fabricar pigmento rojo.', { k: 1 }],
          ['El alelo C es la receta que funciona. El alelo c está dañado: no fabrica nada.', { t: 'C: funciona · c: no funciona' }],
          ['Con una sola receta buena alcanza: la mata Cc también da tomates rojos.', { k: 2, t: '' }],
          ['Solo la mata cc, sin ninguna receta buena, da tomates amarillos.', { k: 3 }],
          ['Dominante es el alelo que se nota con una sola copia. Recesivo, el que necesita dos.', { t: 'dominante: basta una copia' }],
          ['Dominante no significa más común: un alelo dominante puede ser muy raro.', { t: 'dominante no es «el más frecuente»' }],
        ], 'Dominante: se nota con una copia. Recesivo: solo se nota con dos. Dominante no es «más común».'),
        xpHaz('dibujo', 'Cambia cuántos alelos **c** tiene la mata hasta que el tomate salga **amarillo**.', { dib: unaMata, v: { n: 0 }, metas: { n: 2 }, alto: 190,
          manijas: [{ k: 'n', min: 0, max: 2, paso: 1, et: 'alelos c, la receta dañada', rot: v => ['CC', 'Cc', 'cc'][Math.round(v.n)] }], pista: 'Mientras quede una receta buena, el pigmento rojo se sigue fabricando.' }, 'El rasgo recesivo solo aparece cuando los dos alelos son recesivos: cc.')]],
      'Dos alelos': [['Homocigoto y heterocigoto',
        xpMira('dibujo', 'Dos palabras largas que solo dicen si los dos alelos son **iguales** o **distintos**.', { dib: pares, v: { a: 0, b: 0, c: 0, t: '' }, alto: 184 }, [
          ['Cada cromosoma del par lleva su copia del gen: son los dos alelos.', { a: 1 }],
          ['Si los dos alelos son iguales, el individuo es homocigoto. Homo significa igual.', { t: 'CC: dos iguales' }],
          ['También es homocigoto el que tiene dos recesivos: cc.', { b: 1, t: '' }],
          ['Si los alelos son distintos, es heterocigoto. Hetero significa diferente.', { c: 1 }],
          ['El heterocigoto muestra el rasgo dominante, pero guarda escondido el recesivo.', { t: 'Cc: se ve rojo y guarda una c' }],
          ['Las letras son el genotipo. Lo que se ve, como el color, es el fenotipo.', { t: 'genotipo: letras · fenotipo: aspecto' }],
        ], 'Homocigoto: dos alelos iguales (CC o cc). Heterocigoto: dos distintos (Cc).'),
        xpHaz('casillas', 'Un gen tiene los alelos **G** y **g**. Pon el genotipo que corresponde a cada nombre.', { filas: [{ tex: 'Homocigoto dominante', r: 'GG' }, { tex: 'Heterocigoto', r: 'Gg' }, { tex: 'Homocigoto recesivo', r: 'gg' }], fichas: ['Gg', 'gg', 'GG', 'G', 'g'], pista: 'Homo es «igual» y hetero es «diferente». La mayúscula es el alelo dominante.' }, 'GG y gg son homocigotos; Gg es heterocigoto.')]],
      'Lo que se espera': [['Ni dominante ni recesivo: mezcla y codominancia',
        xpMira('dibujo', 'No siempre un alelo tapa al otro. A veces el heterocigoto sale con un aspecto **intermedio**.', { dib: rosadas, v: { k: 0, t: '' }, alto: 226 }, [
          ['En la flor boca de dragón, una planta roja se cruza con una blanca.', { k: 1 }],
          ['La roja es RR y la blanca es BB: cada una solo puede dar un tipo de alelo.', { t: 'RR × BB' }],
          ['Todas las hijas son RB y salen rosadas: un color a medio camino.', { k: 2, t: '' }],
          ['Se llama dominancia incompleta: ningún alelo domina y el heterocigoto queda intermedio.', { t: 'dominancia incompleta' }],
          ['Aquí cada genotipo tiene su propio aspecto: el rosado delata al heterocigoto.', { t: 'RR roja · RB rosada · BB blanca' }],
        ], 'Dominancia incompleta: el heterocigoto muestra un rasgo intermedio, como la flor rosada.'),
        simHaz('herencia-flores', 'Cruza dos plantas para que entre las hijas salgan flores de los **tres colores**.', { v: { a: 0, b: 2 }, hasta: c => c.colores === 3, sol: { a: 1, b: 1 },
          predice: { q: 'Si cruzas dos plantas rosadas, RB × RB, las hijas…', ops: ['salen de tres colores', 'salen todas rosadas', 'salen rojas y blancas'], bien: 0, porque: 'Cada rosada puede dar R o B: se esperan 1 roja, 2 rosadas y 1 blanca.' } },
          'Dos rosadas dan 1 roja, 2 rosadas y 1 blanca: proporción 1 : 2 : 1.'),
        xpMira('dibujo', 'Otro caso: los dos alelos se muestran **completos a la vez**. Pasa con los grupos de sangre.', { dib: sangre, v: { k: 0, t: '' }, alto: 186 }, [
          ['Los glóbulos rojos de la sangre pueden llevar marcas en su superficie.', { k: 1 }],
          ['El alelo A pone la marca A. El alelo B pone la marca B.', { k: 2 }],
          ['Quien hereda A de un progenitor y B del otro tiene las dos marcas: grupo AB.', { k: 3 }],
          ['Eso es codominancia: los dos alelos se muestran completos, sin mezclarse.', { t: 'codominancia: se ven los dos' }],
          ['El alelo O no pone ninguna marca y es recesivo: solo se nota en quien es OO.', { k: 4, t: '' }],
          ['Por eso AO es grupo A, BO es grupo B y solo OO es grupo O.', { t: 'AO → A · BO → B · OO → O' }],
        ], 'Codominancia: se expresan los dos alelos a la vez, como en el grupo de sangre AB.'),
        xpHaz('casillas', 'Pon el **grupo de sangre** de una persona con cada pareja de alelos.', { filas: [{ tex: 'Alelos A y B', r: 'AB' }, { tex: 'Alelos B y O', r: 'B' }, { tex: 'Alelos O y O', r: 'O' }], fichas: ['B', 'O', 'AB', 'A', 'BO'], pista: 'A y B se muestran siempre. O es recesivo: solo se nota cuando no hay nada más.' }, 'A con B da AB; B con O da B; solo O con O da O.')],
      ['Cromosomas sexuales: XX y XY',
        xpMira('dibujo', 'Un par de cromosomas es especial: decide si nace una **niña** o un **niño**.', { dib: sexo, v: { k: 0, t: '' }, alto: 212 }, [
          ['De los 23 pares de cromosomas, uno decide el sexo: los cromosomas sexuales.', { k: 1 }],
          ['Las mujeres tienen dos cromosomas X. Los hombres, un X y un Y, más pequeño.', { t: 'mujer: XX · hombre: XY' }],
          ['La madre solo tiene X: todos sus óvulos llevan un X.', { k: 2, t: '' }],
          ['El padre reparte: la mitad de sus espermatozoides lleva X y la otra mitad, Y.', { k: 3 }],
          ['Si el espermatozoide trae X, nace una niña. Si trae Y, nace un niño.', { k: 5 }],
          ['Conclusión: el X de todo varón viene de su madre; el padre le dio el Y.', { t: 'varón: X de mamá, Y de papá' }],
        ], 'Mujer XX, hombre XY. El varón recibe siempre el X de la madre y el Y del padre.'),
        xpHaz('fichas', 'Nació un **niño**. ¿Qué cromosoma sexual le dio cada progenitor?', { slots: fila('de la madre', 'del padre'), fichas: ['Y', 'X', 'XX', 'XY'], meta: ['X', 'Y'], alto: 96, pista: 'La madre no tiene Y para dar. Y cada progenitor entrega uno solo.' }, 'La madre le dio un X y el padre el Y: por eso es XY.')],
      ['Herencia ligada al X: la portadora',
        xpMira('dibujo', 'Algunos genes viajan en el cromosoma **X**. Por eso ciertos rasgos se ven más en hombres.', { dib: ligada, v: { k: 0, t: '' }, alto: 200 }, [
          ['Un gen que sirve para distinguir colores está en el cromosoma X.', { k: 1 }],
          ['El Y es pequeño y no tiene ese gen. Eso cambia las cuentas entre hombres y mujeres.', { k: 2 }],
          ['El alelo d, recesivo, causa daltonismo: confundir el rojo con el verde.', { t: 'D: ve bien · d: daltonismo' }],
          ['Una mujer con un D y un d ve bien, pero lleva el alelo escondido: es portadora.', { k: 3, t: '' }],
          ['Un hombre tiene un solo X. Si trae d, no hay otro alelo que lo tape: es daltónico.', { k: 4 }],
          ['Una mujer solo es daltónica si sus dos X traen d. Por eso es menos común en ellas.', { k: 5 }],
        ], 'Portadora: mujer sana con un alelo recesivo en un X. Al hombre le basta un X con d.'),
        simMira('herencia-ligada', 'Paso a paso: madre **portadora** y padre que ve bien. Mira a las hijas y a los hijos por separado.', { m: 0, p: 0 }, [
          ['Empieza con una madre sin ningún d y un padre que ve bien: nadie es daltónico.', {}],
          ['Ahora la madre es portadora: tiene un X con D y otro con d.', { m: 1 }],
          ['Cada hija recibe el X del padre, que trae D. Ninguna hija es daltónica.', {}],
          ['Cada hijo recibe el Y del padre y un X de la madre: la mitad sale daltónica.', {}],
          ['Padre daltónico y madre sin d: él pasa su X solo a las hijas, que quedan portadoras.', { m: 0, p: 1 }],
          ['Ese padre no le pasa el daltonismo a ningún hijo varón: a ellos les da el Y.', {}],
        ], 'En lo ligado al X, el hijo varón depende solo del X de la madre.'),
        simHaz('herencia-ligada', 'Elige una madre y un padre para que pueda nacer una **hija daltónica**.', { v: { m: 0, p: 0 }, hasta: c => c.hijasDal >= 1, sol: { m: 1, p: 1 },
          predice: { q: 'Para que una hija sea daltónica, el alelo d le debe llegar…', ops: ['de los dos progenitores', 'solo de la madre', 'solo del padre'], bien: 0, porque: 'La hija necesita d en sus dos X: uno se lo da la madre y el otro, el padre.' } },
          'Una hija daltónica necesita un padre daltónico y una madre al menos portadora.')]],
      'Más difícil: el cruce de prueba': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro ideas equivocadas sobre la herencia, cada una frente a **lo que de verdad pasa**.', { dib: errores1, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: el rasgo dominante es el que más gente tiene. No: tener seis dedos es dominante y rarísimo.', { k: 1 }],
          ['Creencia: dos padres con el rasgo dominante no tienen hijos recesivos. Sí pueden, si ambos son Aa.', { k: 2 }],
          ['Creencia: si se espera 1 de cada 4, en cuatro hijos sale uno exacto. No: es una probabilidad.', { k: 3 }],
          ['Creencia: un padre daltónico se lo pasa a su hijo varón. No: al varón le entrega el Y.', { k: 4 }],
          ['Antes de marcar, pregúntate qué alelos tiene cada uno y cuál entrega.', { e: '¿qué alelos tiene? ¿cuál entrega?' }],
        ], 'Dominante no es frecuente, dos Aa pueden tener un aa y el padre da el Y al varón.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un alelo dominante puede ser poco común'], ['El padre le da su X al hijo varón'], ['Dos heterocigotos pueden tener un hijo recesivo'], ['El fenotipo son las letras del genotipo']], pista: 'Piensa en qué entrega cada progenitor y en qué significa «dominante».' }, 'Dominante no es común, y de Aa × Aa puede salir un aa.')]],
    },
    previo: {
      'El cuadro': [['Paso a paso: armar el cuadro',
        xpMira('dibujo', 'El **cuadro de Punnett** es una tabla para ver qué hijos pueden salir de un cruce. Se arma en orden.', { dib: arma('Pp', 'Pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['En este maíz, el alelo P da granos morados y es dominante. El amarillo es pp.', { k: 1 }],
          ['Cada progenitor entrega uno solo de sus dos alelos a cada hijo.', { k: 2 }],
          ['Arriba van los alelos que puede dar el primero; a la izquierda, los del segundo.', { k: 3 }],
          ['Cada casilla junta el alelo de su columna con el de su fila.', { k: 4 }],
          ['Tres casillas tienen al menos una P: granos morados. Una es pp: amarillo.', { k: 5, t: '3 morados : 1 amarillo' }],
          ['Es la proporción 3 a 1: tres cuartos dominantes y un cuarto recesivo.', { t: '3 : 1 → 75 % y 25 %' }],
        ], 'Heterocigoto por heterocigoto: 3 dominantes por cada recesivo.'),
        xpMira('dibujo', 'Otro cruce muy preguntado: un **heterocigoto** con un **homocigoto recesivo**.', { dib: arma('Pp', 'pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['Ahora se cruza un maíz Pp con uno amarillo, pp.', { k: 1 }],
          ['El primero puede dar P o p. El segundo solo tiene p para dar.', { k: 3 }],
          ['Se llena igual que antes: columna con fila.', { k: 4 }],
          ['Dos casillas quedan Pp, moradas, y dos quedan pp, amarillas.', { k: 5, t: '2 morados : 2 amarillos' }],
          ['Es la proporción 1 a 1: mitad y mitad.', { t: '1 : 1 → 50 % y 50 %' }],
        ], 'Heterocigoto por recesivo: mitad dominantes y mitad recesivos.'),
        simHaz('punnett', 'Elige dos progenitores para que **todos** los hijos salgan heterocigotos, Aa.', { v: { a: 1, b: 1 }, hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0, b: 2 } },
          'De AA × aa todos salen Aa: uno solo da A y el otro solo da a.')]],
    },
    practica: {
      'El cuadro': ['herencia-cuadro-reparar'],
      'Lo que se espera': ['herencia-cruce-conejos'],
      'Ni dominante ni recesivo: mezcla y codominancia': ['herencia-flores-rosadas'],
      'Herencia ligada al X: la portadora': ['herencia-daltonismo-familia'],
      'Más difícil: el cruce de prueba': ['herencia-prueba-acuario', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Dos alelos por gen, uno de cada progenitor: el cuadro dice qué hijos se esperan y en qué proporción.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 2
  const cuatroFormas = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, el(44, 50, 14, 8, 'fg') + aro(44, 50, 14, 8, 'lm') + K.ar(64, 50, 80, 50, 'lm') + el(98, 50, 12, 7, 'fg') + aro(98, 50, 12, 7, 'lm') + el(128, 50, 12, 7, 'fg') + aro(128, 50, 12, 7, 'lm') + K.t(88, 88, 'bipartición: bacteria', 's'));
    h += K.f(k - 1, K.c(244, 52, 17, 'fG') + aro(244, 52, 17, 17, 'lm') + K.c(264, 38, 9, 'fG') + aro(264, 38, 9, 9, 'lm') + K.t(252, 88, 'gemación: levadura', 's'));
    h += K.f(k - 2, K.l(48, 146, 48, 124, 'lo gr') + el(40, 122, 9, 5, 'fo') + el(57, 118, 9, 5, 'fo') + via('M48 146 C70 134 96 158 120 146', 'xl lo') + K.l(120, 146, 120, 132, 'lo gr') + el(114, 130, 6, 3.5, 'fo') + el(127, 128, 6, 3.5, 'fo')
      + K.l(20, 148, 150, 148, 'lm') + K.t(88, 176, 'estolón: fresa', 's'));
    h += K.f(k - 3, el(214, 138, 22, 7, 'fv') + aro(214, 138, 22, 7, 'lm') + K.l(214, 124, 214, 152, 'lf d') + K.ar(242, 138, 256, 138, 'lm') + el(284, 128, 16, 6, 'fv') + aro(284, 128, 16, 6, 'lm') + el(284, 148, 16, 6, 'fv') + aro(284, 148, 16, 6, 'lm')
      + K.t(252, 176, 'fragmentos: planaria', 's'));
    return h + pie(v, K, 200);
  };
  const colonia = (v, K) => { const n = 2 ** Math.round(v.t / 20); return Array.from({ length: n }, (_, i) => el(22 + (i % 16) * 19.6, 22 + Math.floor(i / 16) * 20, 7, 4, 'fg')).join('') + K.t(170, 124, `${n} ${n === 1 ? 'bacteria' : 'bacterias'}`, 'b ta'); };
  const esperma = (K, x, y) => el(x, y, 7, 4.5, 'fa') + via(`M${x - 7} ${y} C${x - 14} ${y - 7} ${x - 20} ${y + 7} ${x - 28} ${y}`, 'xl la');
  const fecunda = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(46, 60, 24, 'fg') + aro(46, 60, 24, 24, 'lm') + K.c(46, 60, 8, 'fG') + K.t(46, 106, 'óvulo', 's'));
    h += K.f(k - 1, esperma(K, 120, 60) + K.t(112, 106, 'espermatozoide', 's'));
    h += K.f(k - 2, K.ar(132, 60, 160, 60, 'lm') + K.t(146, 46, 'se unen', 's tm'));
    h += K.f(k - 3, K.c(190, 60, 24, 'fg') + aro(190, 60, 24, 24, 'lm') + K.c(184, 60, 7, 'fG') + K.c(197, 60, 6, 'fA') + K.t(190, 106, 'cigoto', 's ta'));
    h += K.f(k - 4, K.ar(220, 60, 244, 60, 'lm') + [[-10, -10], [10, -10], [-10, 10], [10, 10], [0, 0]].map(([dx, dy]) => K.c(282 + dx, 60 + dy, 11, 'fg') + aro(282 + dx, 60 + dy, 11, 11, 'lm')).join('') + K.t(282, 106, 'embrión', 's'));
    return h + pie(v, K, 136);
  };
  const bola = (K, x, y, n, cls) => K.c(x, y, 19, cls) + K.t(x, y + 5, n, '');
  const mitad = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, bola(K, 50, 44, 24, 'fa') + K.t(84, 49, '+', 'b tm') + bola(K, 118, 44, 24, 'fg') + K.t(66, 82, 'si llevaran todo', 's tm'));
    h += K.f(k - 1, K.ar(142, 44, 170, 44, 'lm') + bola(K, 196, 44, 48, 'ff') + K.ar(220, 44, 248, 44, 'lm') + bola(K, 274, 44, 96, 'ff') + K.t(236, 82, 'se duplica cada vez', 's tf'));
    h += K.f(k - 2, bola(K, 50, 128, 12, 'fa') + K.t(84, 133, '+', 'b tm') + bola(K, 118, 128, 12, 'fg') + K.t(84, 166, 'gametos: la mitad', 's tm'));
    h += K.f(k - 3, K.ar(142, 128, 170, 128, 'lm') + bola(K, 196, 128, 24, 'fo') + K.t(240, 166, 'cigoto: completo', 's to'));
    return h + pie(v, K, 192);
  };
  const rana = (v, K) => { const g = Math.round(v.g); return K.c(70, 62, 30, 'fg') + aro(70, 62, 30, 30, 'lm') + K.t(70, 68, g, 'b') + K.t(70, 112, 'óvulo', 's') + K.t(124, 68, '+', 'b tm') + esperma(K, 176, 44) + K.t(166, 76, g, 'b') + K.t(166, 112, 'espermatozoide', 's')
    + K.ar(216, 62, 240, 62, 'lm') + K.c(282, 62, 30, 'fo') + aro(282, 62, 30, 30, 'lm') + K.t(282, 68, 2 * g, 'b') + K.t(282, 112, 'cigoto', 's') + K.t(170, 138, 'la rana necesita 26', 's tm'); };
  // Mitosis o meiosis en cuatro cuadros, con una célula de 6 cromosomas.
  const etapas = tipo => (v, K) => {
    const mei = tipo === 'mei', xs = [46, 128, 212, 294], nom = mei ? ['1 · inicio', '2 · copia', '3 · pares', '4 · gametos'] : ['1 · inicio', '2 · copia', '3 · separa', '4 · dos hijas'];
    const cuenta = mei ? ['6', '6 dobles', '3 dobles c/u', '3 cada una'] : ['6', '6 dobles', '6 dobles', '6 cada una'];
    const cel = [
      x => nucleoCon(K, x, 62, 32, 6, false, true),
      x => nucleoCon(K, x, 62, 32, 6, true, true),
      x => (mei ? nucleoCon(K, x, 40, 19, 3, true, false) + nucleoCon(K, x, 84, 19, 3, true, false) : nucleoCon(K, x, 62, 32, 6, true, true) + K.l(x - 32, 62, x + 32, 62, 'lf d') + K.ar(x, 50, x, 34, 'lf') + K.ar(x, 74, x, 90, 'lf')),
      x => (mei ? [[-17, 42], [17, 42], [-17, 82], [17, 82]].map(([dx, y]) => nucleoCon(K, x + dx, y, 15, 3, false, false)).join('') : nucleoCon(K, x, 40, 19, 6, false, true) + nucleoCon(K, x, 84, 19, 6, false, true)),
    ];
    return xs.map((x, i) => K.f((v.k || 0) - i, cel[i](x) + K.t(x, 122, nom[i], 's') + K.t(x, 138, cuenta[i], 's ta') + (i ? K.ar(x - 48, 62, x - 38, 62, 'lm') : ''))).join('') + pie(v, K, 164);
  };
  const baraja = (v, K) => {
    const k = v.k || 0, g = (x, largo, corto) => K.c(x, 122, 22, 'fc') + aro(x, 122, 22, 22, 'lm') + baston(K, x - 6, 122, 26, largo) + baston(K, x + 7, 124, 14, corto);
    let h = K.f(k, K.c(170, 44, 30, 'fc') + aro(170, 44, 30, 30, 'lm') + baston(K, 152, 44, 30, 'fA') + baston(K, 162, 44, 30, 'fG') + baston(K, 178, 46, 16, 'fA') + baston(K, 188, 46, 16, 'fG') + K.t(248, 40, 'azul: de la madre', 's ta') + K.t(250, 58, 'dorado: del padre', 's tg'));
    h += K.f(k - 1, g(50, 'fA', 'fA') + g(130, 'fA', 'fG') + g(210, 'fG', 'fA') + g(290, 'fG', 'fG') + [50, 130, 210, 290].map(x => K.ar(170 + (x - 170) * 0.2, 78, 170 + (x - 170) * 0.8, 96, 'lm')).join(''));
    return h + pie(v, K, 172);
  };
  const combos = (v, K) => { const p = Math.round(v.p); return Array.from({ length: p }, (_, i) => baston(K, 170 + (i - (p - 1) / 2) * 34 - 6, 40, 34, 'fA') + baston(K, 170 + (i - (p - 1) / 2) * 34 + 6, 40, 34, 'fG')).join('')
    + K.t(170, 86, Array(p).fill(2).join(' × '), 's tm') + K.t(170, 118, `${2 ** p} gametos distintos`, 'b ta'); };
  const mata = (K, x, alto) => K.r(x - 11, 96, 22, 18, 'fg', 3) + K.l(x, 96, x, 96 - alto, 'lo gr') + el(x - 6, 96 - alto * 0.6, 6, 3, 'fo') + el(x + 6, 96 - alto * 0.85, 6, 3, 'fo');
  const experimento = (v, K) => {
    const k = v.k || 0, medido = k >= 4;
    let h = K.f(k, K.t(86, 18, 'grupo 1', 's tm') + K.t(254, 18, 'grupo 2', 's tm') + [50, 86, 122].map(x => mata(K, x, medido ? 30 : 18)).join('') + [218, 254, 290].map(x => mata(K, x, medido ? 52 : 18)).join('') + K.l(170, 10, 170, 150, 'lm d'));
    h += K.f(k - 1, K.r(204, 122, 100, 22, 'ff', 8) + K.t(254, 138, 'con abono', 's'));
    h += K.f(k - 2, K.r(36, 122, 100, 22, 'fc', 8) + K.t(86, 138, 'sin abono: control', 's'));
    h += K.f(k - 3, K.l(316, 44, 316, 96, 'la') + K.l(311, 44, 321, 44, 'la') + K.l(311, 96, 321, 96, 'la') + K.t(86, 54, 'altura: 30 cm', 's ta') + K.t(254, 34, 'altura: 52 cm', 's ta'));
    h += K.f(k - 4, K.t(170, 166, 'igual: agua, luz, maceta y tierra', 's tg'));
    return h + pie(v, K, 186);
  };
  const crece = (v, K) => {
    const k = v.k || 0, B = [[10, 70, 'hora 0'], [15, 170, 'hora 1'], [21, 270, 'hora 2']];
    let h = K.l(20, 140, 320, 140, 'lm') + B.map(([q, x, n], i) => K.f(k - i, K.r(x - 25, 140 - q * 5, 50, q * 5, i ? 'fa' : 'fc', 5) + K.t(x, 132 - q * 5, `${q} mil`, 's') + K.t(x, 158, n, 's tm'))).join('');
    h += K.f(v.a, K.ar(98, 76, 142, 62, 'lf') + K.t(118, 54, '+5 mil', 's tf')) + K.f(k - 2, K.ar(198, 50, 242, 36, 'lf') + K.t(218, 28, '+6 mil', 's tf'));
    return h + pie(v, K, 182);
  };
  const cultivo = (v, K) => { const q = R(20 * (1 + v.p / 100)); return K.l(30, 112, 310, 112, 'lm') + K.r(70, 112 - 40, 60, 40, 'fc', 5) + K.t(100, 64, '20', '') + K.t(100, 130, 'antes', 's tm') + K.r(200, 112 - q * 2, 60, q * 2, 'fa', 5) + K.t(230, 104 - q * 2, q, 'ta')
    + K.t(230, 130, 'después', 's tm') + K.l(190, 112 - 50, 270, 112 - 50, 'lf d') + K.t(296, 112 - 46, '25', 's tf') + K.t(170, 152, `20 + ${Math.round(v.p)} % = ${q}`, 's'); };
  const errores2 = casos([
    ['la mitosis hace gametos', 'los hace la meiosis', (K, x, y) => nucleoCon(K, x - 44, y, 13, 2, false, false) + K.ar(x - 26, y, x - 10, y, 'lm') + [0, 1, 2, 3].map(i => nucleoCon(K, x + 4 + i * 17, y, 7.5, 1, false, false)).join('')],
    ['el cigoto tiene la mitad', 'tiene el número completo', (K, x, y) => K.t(x, y + 7, '12 + 12 = 24', 'b')],
    ['sin pareja: siempre peor', 'rápida si nada cambia', (K, x, y) => el(x - 50, y, 10, 6, 'fg') + K.ar(x - 34, y, x - 18, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => el(x - 4 + (i % 3) * 22, y - 9 + Math.floor(i / 3) * 18, 9, 5, 'fg')).join('')],
    ['hermanos: mismo ADN', 'cada gameto es distinto', (K, x, y) => K.c(x - 22, y, 13, 'fa') + K.c(x + 22, y, 13, 'fg') + K.t(x, y + 6, '≠', 'b tm')],
  ]);

  // ================================================================================================== 2 · reproducción
  xpDetalla('icf-cn-herencia-2', {
    luego: {
      'Desde cero: copiar o mezclar': [['Formas de copiarse sin pareja',
        xpMira('dibujo', 'Muchos seres vivos se reproducen **solos**. Hay varias maneras de hacerlo y todas dan copias.', { dib: cuatroFormas, v: { k: 0, t: '' }, alto: 210 }, [
          ['En la reproducción asexual un solo progenitor hace copias de sí mismo.', { t: 'un solo progenitor' }],
          ['Una bacteria crece, copia su ADN y se parte en dos: bipartición.', { k: 1, t: '' }],
          ['A la levadura le sale un brote que crece y se suelta: gemación.', { k: 2 }],
          ['La fresa echa un tallo rastrero, el estolón, y de él nace otra mata.', { k: 3 }],
          ['A la planaria, un gusano plano, le crece el cuerpo completo desde un pedazo.', { k: 4 }],
          ['En todos los casos los hijos son clones: tienen el mismo ADN del progenitor.', { t: 'clones: el mismo ADN' }],
        ], 'Asexual: un progenitor, hijos idénticos a él (clones). Es rápida y no necesita pareja.'),
        xpHaz('dibujo', 'Una bacteria se parte en dos cada **20 minutos**. Mueve el tiempo hasta que haya **16**.', { dib: colonia, v: { t: 0 }, metas: { t: 80 }, alto: 196,
          manijas: [{ k: 't', min: 0, max: 120, paso: 20, et: 'tiempo (min)' }], pista: 'Cada 20 minutos la cantidad se multiplica por 2.' }, '1, 2, 4, 8, 16: cuatro divisiones, 80 minutos.')]],
      'Uno o dos progenitores': [['Gametos, fecundación y cigoto',
        xpMira('dibujo', 'En la reproducción sexual se **juntan** dos células, una de cada progenitor. Cada cosa tiene su nombre.', { dib: fecunda, v: { k: 0, t: '' }, alto: 148 }, [
          ['Cada progenitor aporta una célula especial para reproducirse: un gameto.', { k: 1 }],
          ['El gameto de la hembra es el óvulo, grande. El del macho es el espermatozoide, con cola.', { k: 2 }],
          ['Cuando un espermatozoide entra al óvulo, sus núcleos se unen: eso es la fecundación.', { k: 3 }],
          ['La célula que resulta se llama cigoto: es la primera célula del nuevo ser.', { k: 4 }],
          ['El cigoto se divide una y otra vez y forma un embrión.', { k: 5 }],
          ['En las plantas con flor pasa igual: el polen lleva el gameto masculino hasta el óvulo.', { t: 'polen + óvulo → semilla' }],
        ], 'Gametos: óvulo y espermatozoide. Fecundación: se unen. Cigoto: la primera célula del hijo.'),
        xpHaz('casillas', 'Ponle su nombre a cada cosa.', { filas: [{ tex: 'La unión de los dos gametos', r: 'fecundación' }, { tex: 'La primera célula del hijo', r: 'cigoto' }, { tex: 'El gameto de la hembra', r: 'óvulo' }], fichas: ['cigoto', 'óvulo', 'fecundación', 'embrión', 'clon'], pista: 'Una palabra nombra un suceso, otra una célula que resulta y otra una célula que se aporta.' }, 'Óvulo y espermatozoide se unen en la fecundación y forman el cigoto.')],
      ['Por qué los gametos llevan la mitad',
        xpMira('dibujo', 'Las células del tomate tienen **24** cromosomas. ¿Cuántos debe llevar cada gameto?', { dib: mitad, v: { k: 0, t: '' }, alto: 202 }, [
          ['Supón que cada gameto llevara los 24 cromosomas completos.', { k: 1 }],
          ['El cigoto tendría 48, el doble. Y sus hijos, 96. El número se dispararía.', { k: 2 }],
          ['Por eso cada gameto lleva solo la mitad: 12, uno de cada par.', { k: 3 }],
          ['Al unirse, 12 más 12 vuelven a dar 24: el número de la especie se mantiene.', { k: 4 }],
          ['Regla: gameto, la mitad. Cigoto y células del cuerpo, el número completo.', { t: 'gameto: mitad · cuerpo: completo' }],
        ], 'Los gametos llevan la mitad de cromosomas; al unirse, el cigoto recupera el número completo.'),
        xpHaz('dibujo', 'Las células del cuerpo de una rana tienen **26** cromosomas. Pon cuántos lleva cada gameto.', { dib: rana, v: { g: 26 }, metas: { g: 13 }, alto: 200,
          manijas: [{ k: 'g', min: 1, max: 26, paso: 1, et: 'cromosomas en cada gameto' }], pista: 'Los dos gametos juntos deben sumar lo que tiene una célula del cuerpo.' }, '$13 + 13 = 26$: cada gameto lleva la mitad.')]],
      'Dos divisiones': [['Paso a paso: la mitosis',
        xpMira('dibujo', 'La **mitosis** es la división con la que el cuerpo crece y se repara. Síguela con una célula de 6 cromosomas.', { dib: etapas('mit'), v: { k: 0, t: '' }, alto: 174 }, [
          ['Así cicatriza una herida y así crece un niño: células que se dividen por mitosis.', { k: 1 }],
          ['Esta célula tiene 6 cromosomas. Antes de dividirse copia cada uno.', { k: 2 }],
          ['Cada cromosoma queda doble, con forma de X: dos copias idénticas pegadas.', { t: '6 cromosomas dobles' }],
          ['Los cromosomas se alinean en el centro y las copias se separan hacia lados opuestos.', { k: 3, t: '' }],
          ['La célula se parte. Cada hija recibe una copia de cada cromosoma: 6 y 6.', { k: 4 }],
          ['Resultado: dos células idénticas a la original, con el mismo número de cromosomas.', { t: '2 células · el mismo número' }],
        ], 'Mitosis: una copia y una división. Dos células idénticas con el mismo número de cromosomas.'),
        xpHaz('casillas', 'Una célula de **14** cromosomas hace **mitosis**.', { filas: [{ tex: 'Células que resultan', r: '2' }, { tex: 'Cromosomas en cada una', r: '14' }], fichas: ['14', '2', '7', '4', '28'], pista: 'La mitosis hace copias fieles: no cambia el número de cromosomas.' }, 'Salen 2 células y cada una conserva los 14 cromosomas.')],
      ['Paso a paso: la meiosis',
        xpMira('dibujo', 'La **meiosis** fabrica los gametos. Empieza igual que la mitosis, pero divide **dos veces**.', { dib: etapas('mei'), v: { k: 0, t: '' }, alto: 174 }, [
          ['La meiosis solo ocurre en los órganos reproductores, donde se forman los gametos.', { k: 1 }],
          ['Empieza igual: la célula de 6 cromosomas copia cada uno.', { k: 2 }],
          ['Primera división: se separan los pares. Cada célula se queda con uno de cada par.', { k: 3 }],
          ['Ya tienen 3 cromosomas, la mitad, aunque todavía dobles.', { t: '3 cromosomas dobles' }],
          ['Segunda división: ahora sí se separan las copias, como en la mitosis.', { k: 4, t: '' }],
          ['Resultado: cuatro células con la mitad de cromosomas y distintas entre sí.', { t: '4 gametos · la mitad' }],
        ], 'Meiosis: una copia y dos divisiones. Cuatro células con la mitad de cromosomas.'),
        simHaz('herencia-divide', 'Lleva las dos divisiones hasta el **final** y logra que cada gameto quede con **3** cromosomas.', { v: { n: 4, e: 0 }, hasta: (c, v) => v.e === 3 && c.mei.crom === 3, sol: { n: 6, e: 3 },
          predice: { q: 'Comparada con la célula inicial, cada célula final de la meiosis tiene…', ops: ['la mitad de cromosomas', 'los mismos cromosomas', 'el doble de cromosomas'], bien: 0, porque: 'La meiosis copia una vez y divide dos: cada gameto queda con la mitad.' } },
          'De una célula de 6: la mitosis da 2 de 6 y la meiosis da 4 de 3.')],
      ['Barajar: por qué cada gameto es distinto',
        xpMira('dibujo', 'La meiosis no solo reduce: también **baraja**. Míralo con una célula de solo 2 pares.', { dib: baraja, v: { k: 0, t: '' }, alto: 182 }, [
          ['De cada par, un cromosoma te llegó de tu madre y el otro de tu padre.', { k: 1 }],
          ['En la meiosis cada par se reparte al azar, sin importar de quién vino.', { k: 2 }],
          ['Con solo 2 pares ya salen 4 gametos distintos.', { t: '2 pares → 4 combinaciones' }],
          ['Cada par más duplica las posibilidades: con 3 pares son 8; con 4, 16.', { t: '2 × 2 × 2 × …' }],
          ['Con 23 pares hay más de 8 millones de gametos distintos por persona.', { t: '23 pares → 8 388 608' }],
          ['Además, los cromosomas del par intercambian trozos antes de separarse: más variedad.', { t: 'y además intercambian trozos' }],
        ], 'Cada par se reparte al azar: por eso dos hermanos no reciben la misma combinación.'),
        xpHaz('dibujo', 'Cada par duplica las combinaciones. Mueve los pares hasta que haya **32** gametos distintos.', { dib: combos, v: { p: 1 }, metas: { p: 5 }, alto: 190,
          manijas: [{ k: 'p', min: 1, max: 8, paso: 1, et: 'pares de cromosomas' }], pista: 'Ve duplicando: 2, 4, 8… y cuenta cuántas veces duplicaste.' }, '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$: cinco pares.')]],
      'El seguro de la variedad': [['Paso a paso: leer un experimento',
        xpMira('dibujo', 'Muchas preguntas describen un **experimento**. Aprende a reconocer sus cuatro piezas.', { dib: experimento, v: { k: 0, t: '' }, alto: 196 }, [
          ['Para saber si un abono hace crecer más unas matas clonadas, se arman dos grupos.', { k: 1 }],
          ['A un grupo se le pone abono. Eso es lo que se cambia a propósito.', { k: 2 }],
          ['El otro grupo no recibe abono: es el control, sirve para comparar.', { k: 3 }],
          ['Después de un mes se mide la altura: eso es lo que se observa.', { k: 4 }],
          ['Todo lo demás debe ser igual en los dos: agua, luz, maceta y tierra.', { k: 5 }],
          ['Si solo cambió el abono, la diferencia de altura se debe al abono.', { t: 'una sola cosa cambia' }],
        ], 'Un experimento: lo que se cambia, lo que se mide, el control y lo que se deja igual.'),
        xpHaz('casillas', 'Se prueba si la **música** hace germinar más rápido unos fríjoles.', { filas: [{ tex: 'Lo que se cambia', r: 'la música' }, { tex: 'Lo que se mide', r: 'días en germinar' }, { tex: 'Lo que se deja igual', r: 'el agua' }], fichas: ['el agua', 'días en germinar', 'la música', 'el precio'], pista: 'Lo que se cambia es lo que se quiere probar; lo que se mide es el resultado.' }, 'Se cambia la música, se miden los días y el agua se deja igual.')],
      ['Paso a paso: crecer en porcentaje',
        xpMira('dibujo', '¿En qué tramo **creció más rápido** una colonia? Se compara cada aumento con lo que había antes.', { dib: crece, v: { k: 0, a: 0, t: '' }, alto: 192 }, [
          ['Una colonia tenía 10 mil bacterias y una hora después tiene 15 mil.', { k: 2 }],
          ['Aumentó 5 mil. Para el porcentaje se compara ese aumento con lo que había antes.', { a: 1 }],
          ['Cinco entre diez es 0.5, o sea, 50 %.', { t: '5 ÷ 10 = 0.50 → 50 %' }],
          ['En la hora siguiente pasa de 15 mil a 21 mil: aumentó 6 mil.', { k: 3, t: '' }],
          ['Seis entre quince es 0.4: creció 40 %. Más bacterias, pero menor porcentaje.', { t: '6 ÷ 15 = 0.40 → 40 %' }],
          ['Siempre se divide entre el valor de antes, no entre el de después.', { t: 'aumento ÷ lo de antes' }],
        ], 'Porcentaje de crecimiento: el aumento dividido entre el valor de antes.'),
        xpHaz('dibujo', 'Un cultivo pasó de **20** a **25** levaduras. Pon el porcentaje en que creció.', { dib: cultivo, v: { p: 0 }, metas: { p: 25 }, alto: 206,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'creció (%)' }], pista: 'Halla cuánto aumentó y compáralo con lo que había al comienzo.' }, 'Aumentó 5 y $5 \\div 20 = 0.25$: creció 25 %.')]],
      'Más difícil: contar cromosomas en cada paso': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro confusiones típicas sobre la reproducción, cada una frente a **lo que de verdad pasa**.', { dib: errores2, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: la mitosis fabrica óvulos y espermatozoides. No: los gametos salen de la meiosis.', { k: 1 }],
          ['Creencia: el cigoto tiene la mitad de cromosomas. No: junta dos mitades y queda completo.', { k: 2 }],
          ['Creencia: reproducirse sin pareja siempre es peor. No: es rápida y sirve si el ambiente no cambia.', { k: 3 }],
          ['Creencia: dos hermanos reciben el mismo ADN. No: cada gameto lleva una combinación distinta.', { k: 4 }],
          ['Pregunta siempre: cuántos progenitores, qué división y cuántos cromosomas quedan.', { e: '¿cuántos progenitores? ¿qué división?' }],
        ], 'Mitosis: crecer y reparar. Meiosis: gametos con la mitad. El cigoto vuelve al número completo.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La meiosis produce cuatro células'], ['La mitosis reduce los cromosomas a la mitad'], ['El cigoto tiene el número completo'], ['Los clones son muy distintos entre sí']], pista: 'Recuerda qué división reduce el número y qué pasa cuando dos gametos se juntan.' }, 'La meiosis da cuatro células y el cigoto recupera el número completo.')]],
    },
    practica: {
      'Paso a paso: la meiosis': ['herencia-fabrica-gametos'],
      'Barajar: por qué cada gameto es distinto': ['herencia-baraja-gameto'],
      'El seguro de la variedad': ['herencia-parcela-hongo'],
      'Paso a paso: leer un experimento': ['herencia-malla-justa'],
      'Más difícil: contar cromosomas en cada paso': ['herencia-ciclo-cebolla', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Asexual: copias rápidas. Sexual: gametos con la mitad que se unen en un cigoto y dan variedad.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 3
  const variacion = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, [[36, 10, 'fg'], [96, 15, 'ff'], [160, 11, 'fv'], [218, 17, 'fg'], [284, 12, 'fo']].map(([x, r, c]) => caracol(K, x, 48 - r * 0.9 + 12, r, c)).join(''));
    h += K.f(k - 1, caracol(K, 214, 122, 14, 'ff') + K.ar(246, 124, 262, 124, 'lm') + caracol(K, 280, 128, 8, 'ff') + K.t(250, 162, 'color: sí se hereda', 's to'));
    h += K.f(k - 2, caracol(K, 66, 122, 14, 'fg') + K.pl([[58, 110], [64, 118], [59, 124], [66, 132]], 'lf gr') + K.t(84, 162, 'concha rota: no se hereda', 's tf'));
    return h + pie(v, K, 188);
  };
  const mutacion = (v, K) => {
    const k = v.k || 0, o = 'ATGCCATG', c = k >= 3 ? 'ATGCTATG' : o;
    return K.t(170, 18, 'ADN original', 's tm') + tira(K, o, 26, 36, 34) + K.f(k - 1, K.ar(170, 58, 170, 72, 'lm') + K.t(206, 70, 'copia', 's tm') + tira(K, c, 80, 36, 34, k >= 3 ? [4] : [])) + pie(v, K, 136);
  };
  const lupa = (v, K) => { const x = Math.round(v.x), o = 'GATTCAGC', c = 'GATTCTGC', cx = 36 + (x - 1) * 34 + 15.5; return K.t(170, 14, 'original', 's tm') + tira(K, o, 20, 36, 34) + K.t(170, 68, 'copia', 's tm') + tira(K, c, 74, 36, 34)
    + K.r(cx - 18, 16, 36, 88, 'fn', 8) + K.l(cx + 14, 104, cx + 24, 116, 'la gr') + K.t(170, 136, `posición ${x}: ${o[x - 1]} arriba, ${c[x - 1]} abajo`, 's ta'); };
  const cuatro = (v, K) => {
    const k = v.k || 0, caja = (i, titulo, dib) => { const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 100; return K.f(k - i, K.r(x0, y0, 162, 94, 'fn', 10) + K.t(x0 + 81, y0 + 20, titulo, 's ta') + dib(x0 + 81, y0 + 56)); };
    return caja(0, '1 · hay variación', (x, y) => salta(K, x - 48, y, 'fo') + salta(K, x - 16, y, 'fg') + salta(K, x + 16, y, 'fo') + salta(K, x + 48, y, 'fo'))
      + caja(1, '2 · se hereda', (x, y) => salta(K, x - 40, y, 'fg', 1.2) + K.ar(x - 18, y, x, y, 'lm') + salta(K, x + 20, y - 10, 'fg', 0.7) + salta(K, x + 20, y + 10, 'fg', 0.7) + salta(K, x + 48, y, 'fg', 0.7))
      + caja(2, '3 · nacen de sobra', (x, y) => Array.from({ length: 12 }, (_, i) => salta(K, x - 55 + (i % 6) * 22, y - 8 + Math.floor(i / 6) * 18, i % 4 === 1 ? 'fg' : 'fo', 0.6)).join(''))
      + caja(3, '4 · unos sobreviven más', (x, y) => K.r(x - 72, y - 16, 144, 34, 'fg', 8) + salta(K, x - 46, y, 'fg') + salta(K, x - 10, y, 'fg') + salta(K, x + 28, y, 'fo') + K.l(x + 18, y - 9, x + 42, y + 9, 'lf gr') + K.l(x + 42, y - 9, x + 18, y + 9, 'lf gr'))
      + pie(v, K, 222);
  };
  const adapta = (v, K) => {
    const k = v.k || 0, lado = (x, cls, nombre, m) => K.r(x - 78, 26, 156, 104, cls, 12) + K.t(x, 18, nombre, 's tm') + liebre(K, x - 38, 86, 'fc') + liebre(K, x + 34, 86, 'fg')
      + K.f(m, K.t(x - 36, 122, cls === 'fc' ? 'se esconde' : 'se ve', `s ${cls === 'fc' ? 'to' : 'tf'}`) + K.t(x + 38, 122, cls === 'fc' ? 'se ve' : 'se esconde', `s ${cls === 'fc' ? 'tf' : 'to'}`));
    return K.f(k, lado(88, 'fc', 'nieve', k - 1)) + K.f(k - 2, lado(252, 'fg', 'bosque sin nieve', k - 3)) + pie(v, K, 152);
  };
  const arbolito = (K, x, y) => K.pl([[x, y + 18], [x, y], [x - 26, y - 18]], 'lm gr') + K.pl([[x, y], [x + 26, y - 18]], 'lm gr') + K.c(x, y + 18, 4, 'fM') + K.c(x - 26, y - 18, 5, 'fA') + K.c(x + 26, y - 18, 5, 'fG');
  const errores3 = casos([
    ['un individuo evoluciona', 'cambia la población', (K, x, y) => salta(K, x - 46, y, 'fo', 1.2) + K.ar(x - 24, y, x - 6, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => salta(K, x + 12 + (i % 3) * 22, y - 8 + Math.floor(i / 3) * 16, i < 4 ? 'fg' : 'fo', 0.6)).join('')],
    ['muta porque lo necesita', 'la variación ya estaba', (K, x, y) => salta(K, x - 44, y, 'fo') + salta(K, x - 12, y, 'fg') + salta(K, x + 20, y, 'fo') + salta(K, x + 50, y, 'fo') + aro(x - 11, y - 1, 17, 11, 'lf d')],
    ['evolucionar es mejorar', 'no hay meta ni perfección', (K, x, y) => K.ar(x - 50, y + 10, x - 14, y - 12, 'lm') + K.t(x + 30, y + 6, 'meta', 's tf') + K.l(x + 12, y + 2, x + 48, y + 2, 'lf')],
    ['venimos del chimpancé', 'un antepasado en común', (K, x, y) => arbolito(K, x, y)],
  ]);
  const artificial = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(8, 24, 150, 96, 'fo', 12) + salta(K, 40, 70, 'fo') + salta(K, 80, 94, 'fg') + salta(K, 112, 62, 'fo') + ave(K, 112, 44) + K.t(83, 16, 'natural', 's tm') + K.t(83, 138, 'escoge: el ambiente', 's'));
    h += K.f(k - 1, K.t(252, 16, 'artificial', 's tm') + tomate(K, 206, 48, 7, 'fF') + tomate(K, 248, 46, 10, 'fF') + tomate(K, 296, 44, 14, 'fF') + K.t(252, 138, 'escoge: una persona', 's'));
    h += K.f(k - 2, aro(296, 43, 19, 19, 'lf d') + K.ar(296, 64, 270, 82, 'lf'));
    h += K.f(k - 3, tomate(K, 206, 100, 12, 'fF') + tomate(K, 250, 100, 14, 'fF') + tomate(K, 298, 100, 15, 'fF'));
    return h + pie(v, K, 164);
  };
  const capasRoca = (K, k) => [['fc', 20], ['fg', 54], ['ff', 88], ['fv', 122]].map(([c, y]) => K.r(40, y, 190, 34, c, 4)).join('') + K.f(k, pez(K, 138, 138, false)) + K.f(k - 1, pez(K, 138, 102, true)) + K.f(k - 2, anfibio(K, 134, 70));
  const capas = (v, K) => capasRoca(K, v.k || 0) + K.f(v.f, K.ar(262, 150, 262, 28, 'lm') + K.t(290, 34, 'reciente', 's tm') + K.t(290, 152, 'antiguo', 's tm')) + pie(v, K, 178);
  // Tres extremidades con los mismos huesos: brazo, aleta y ala.
  const extremidad = (K, x, forma, h) => {
    const [l1, l2, sep, dedos] = { brazo: [34, 34, 5, 12], aleta: [16, 22, 8, 34], ala: [22, 40, 4, 50] }[forma], c1 = h ? 'fA' : 'fc', c2 = h ? 'fG' : 'fc', c3 = h ? 'lf' : 'lm';
    let s = K.r(x - 5, 20, 10, l1, c1, 5) + K.r(x - sep - 3, 22 + l1, 6, l2, c2, 3) + K.r(x + sep - 3, 22 + l1, 6, l2, c2, 3);
    for (let i = 0; i < 5; i++) s += K.l(x + (i - 2) * 3, 24 + l1 + l2, x + (i - 2) * (forma === 'brazo' ? 4 : forma === 'aleta' ? 5 : 11), 24 + l1 + l2 + dedos * (forma === 'ala' && i === 0 ? 0.3 : 1), `${c3} gr`);
    return s;
  };
  const huesos = (v, K) => [['brazo', 60, 'persona'], ['aleta', 170, 'ballena'], ['ala', 280, 'murciélago']].map(([f, x, n], i) => K.f((v.k || 0) - i, extremidad(K, x, f, v.h) + K.t(x, 156, n, 's'))).join('') + pie(v, K, 180);
  const SEC = ['GATTCAGCTA', 'GATTCAGCTT', 'GTTTCGGCAT'];
  const dif = (a, b) => [...a].map((c, i) => (c === b[i] ? -1 : i)).filter(i => i >= 0);
  const adn = (v, K) => SEC.map((s, i) => K.f((v.k || 0) - i, K.t(12, 40 + i * 40, `${'ABC'[i]}`, 'b', 'start') + tira(K, s, 22 + i * 40, 36, 27, v.d && i ? dif(SEC[0], s) : [])
    + (v.n && i ? K.t(322, 40 + i * 40, dif(SEC[0], s).length, 'b tf') : ''))).join('') + pie(v, K, 164);
  const SEQ = ['ATGGCATTCAGA', 'ATGGCTTTCAGC', 'TTGACATGCTGG'];
  const cuentaAdn = (v, K) => { const b = Math.round(v.b), c = Math.round(v.c); return SEQ.map((s, i) => K.t(10, 36 + i * 32, i + 1, '', 'start') + tira(K, s, 18 + i * 32, 30, 25)).join('')
    + K.t(170, 122, b === c ? 'pon cuántas letras cambian en cada una' : `más cercana a la 1: la especie ${b < c ? 2 : 3}`, 's ta'); };
  const antesDespues = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.t(78, 16, 'antes', 's tm') + puntos(K, 20, 30, 10, 40, 'fF', 'fc') + K.f(v.a, K.t(78, 108, '10 de 50 = 20 %', 's')));
    h += K.f(k - 1, K.ar(152, 56, 180, 56, 'lm') + K.t(254, 16, 'después', 's tm') + puntos(K, 196, 30, 8, 12, 'fF', 'fc') + K.f(v.b, K.t(254, 108, '8 de 20 = 40 %', 's')));
    return h + K.c(96, 132, 4.6, 'fF') + K.t(106, 136, 'rayado', 's tm', 'start') + K.c(196, 132, 4.6, 'fc') + K.t(206, 136, 'liso', 's tm', 'start') + pie(v, K, 162);
  };
  const ranasPct = (v, K) => puntos(K, 68, 24, 6, 18, 'fG', 'fo', 12, 18) + K.c(96, 76, 4.6, 'fG') + K.t(106, 80, 'cafés: 6', 's tm', 'start') + K.c(196, 76, 4.6, 'fo') + K.t(206, 80, 'verdes: 18', 's tm', 'start')
    + K.t(170, 112, `${Math.round(v.p)} % de 24 = ${R(24 * v.p / 100)} ranas`, 'ta');

  // ================================================================================================== 3 · selección natural
  xpDetalla('icf-cn-herencia-3', {
    luego: {
      'Desde cero: una población que cambia': [['Variación: nadie es igual a nadie',
        xpMira('dibujo', 'Todo empieza con algo sencillo: dentro de una misma especie **no hay dos iguales**.', { dib: variacion, v: { k: 0, t: '' }, alto: 198 }, [
          ['Mira un grupo de caracoles de la misma especie: ninguno es idéntico a otro.', { k: 1 }],
          ['Cambia el color de la concha, el tamaño, el grosor. Eso es la variación.', { t: 'variación: diferencias en el grupo' }],
          ['Parte de esa variación viene en los genes y pasa de padres a hijos.', { k: 2, t: '' }],
          ['Otra parte se adquiere en la vida, como una concha rota. Esa no se hereda.', { k: 3 }],
          ['Para la evolución solo cuenta la variación heredable: la que va en el ADN.', { t: 'solo cuenta lo heredable' }],
        ], 'Variación: diferencias entre individuos de una especie. Solo importa la que se hereda.'),
        xpHaz('hoja', 'Decide si cada diferencia **se hereda** o no.', { modo: 'margen', rotulos: ['se hereda', 'no se hereda'], meta: [1, 0], paras: [['Un perro con una cicatriz en la pata'], ['Un perro con el pelo rizado de nacimiento']], pista: 'Lo que le pasó al cuerpo durante la vida no cambia el ADN que va a los hijos.' }, 'La cicatriz no pasa a las crías; el pelo rizado de nacimiento va en los genes.')],
      ['Mutación: un cambio en el ADN',
        xpMira('dibujo', '¿De dónde salen los alelos **nuevos**? De errores al copiar el ADN.', { dib: mutacion, v: { k: 1, t: '' }, alto: 148 }, [
          ['Antes de dividirse, la célula copia su ADN letra por letra.', { k: 2 }],
          ['Casi siempre la copia sale perfecta. A veces se cuela un error.', { k: 3 }],
          ['Ese cambio en el ADN se llama mutación. Ocurre al azar, no porque haga falta.', { t: 'mutación: cambio al azar' }],
          ['Muchas mutaciones no cambian nada, algunas dañan y unas pocas ayudan.', { t: 'neutras · dañinas · útiles' }],
          ['Solo se hereda la mutación que queda en un óvulo o un espermatozoide.', { t: 'se hereda si va en un gameto' }],
          ['Las mutaciones son la fuente de los alelos nuevos: sin ellas no habría variación.', { t: 'mutación → alelo nuevo' }],
        ], 'Mutación: cambio al azar en el ADN. Es el origen de los alelos nuevos.'),
        xpHaz('dibujo', 'Compara letra por letra y lleva la lupa hasta la **mutación** de la copia.', { dib: lupa, v: { x: 1 }, metas: { x: 6 }, alto: 206,
          manijas: [{ k: 'x', min: 1, max: 8, paso: 1, et: 'posición de la lupa' }], pista: 'Avanza casilla por casilla: busca dónde la letra de arriba y la de abajo no coinciden.' }, 'En la posición 6 la A quedó copiada como T: esa es la mutación.')]],
      'La población cambia': [['Paso a paso: los cuatro pasos de la selección',
        xpMira('dibujo', 'La **selección natural** no es magia: son cuatro pasos que se repiten en cada generación.', { dib: cuatro, v: { k: 0, t: '' }, alto: 232 }, [
          ['Primero: en la población hay variación. Unos saltamontes son verdes y otros pardos.', { k: 1 }],
          ['Segundo: esa variación es heredable. Los hijos se parecen a sus padres.', { k: 2 }],
          ['Tercero: nacen más crías de las que el ambiente puede sostener. No todas sobreviven.', { k: 3 }],
          ['Cuarto: quienes tienen un rasgo que ayuda en ese ambiente sobreviven y se reproducen más.', { k: 4 }],
          ['Así, generación tras generación, ese rasgo se vuelve más común en la población.', { t: 'el rasgo útil se vuelve común' }],
          ['Nadie escoge: el ambiente filtra lo que ya existía.', { t: 'el ambiente filtra' }],
        ], 'Variación, herencia, más crías de las que caben y supervivencia desigual: eso es selección natural.'),
        simHaz('herencia-poblacion', 'De 20 saltamontes, 4 son pardos. Cambia el ambiente hasta que los **pardos** sean **16 o más**.', { v: { f: 0, d: 0, g: 0 }, hasta: c => c.par >= 16, sol: { f: 1, d: 1, g: 4 },
          predice: { q: 'Si no hay aves que se los coman, al pasar las generaciones los pardos…', ops: ['siguen siendo pocos', 'se vuelven mayoría', 'desaparecen'], bien: 0, porque: 'Sin un filtro ningún color tiene ventaja. Con aves y pasto seco, el pardo se esconde mejor.' } },
          'Con pasto seco y aves, los pardos sobreviven más y en pocas generaciones son mayoría.')]],
      'Al azar y escogido': [['Adaptación: sirve aquí, no en todas partes',
        xpMira('dibujo', 'Una **adaptación** no es buena en sí misma: es buena **para un ambiente**.', { dib: adapta, v: { k: 0, t: '' }, alto: 162 }, [
          ['Una adaptación es un rasgo heredable que ayuda a sobrevivir en un ambiente concreto.', { k: 1 }],
          ['En la nieve, la liebre blanca casi no se ve. La parda queda al descubierto.', { k: 2 }],
          ['Ahora lleva las mismas liebres a un bosque sin nieve.', { k: 3 }],
          ['Aquí la blanca es la que resalta y la parda es la que se esconde.', { k: 4 }],
          ['Ningún rasgo es mejor en todas partes: depende del ambiente.', { t: 'depende del ambiente' }],
          ['Si el ambiente cambia, lo que antes ayudaba puede volverse una desventaja.', { t: 'si el ambiente cambia, cambia la ventaja' }],
        ], 'Adaptación: rasgo heredable que ayuda en un ambiente. Si el ambiente cambia, puede dejar de servir.'),
        simHaz('herencia-poblacion', 'El pasto está **verde** y hay aves. Avanza las generaciones hasta que quede **1 pardo o menos**.', { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par <= 1, sol: { g: 2 },
          predice: { q: 'En pasto verde y con aves, los saltamontes pardos…', ops: ['van quedando menos', 'van quedando más', 'no cambian'], bien: 0, porque: 'Sobre el pasto verde el pardo se ve más: las aves se lo comen primero.' } },
          'El mismo color pardo que ayuda en pasto seco estorba en pasto verde.')],
      ['Errores comunes: la evolución no tiene propósito',
        xpMira('dibujo', 'Las cuatro ideas equivocadas que más se cuelan en las opciones, frente a **lo que de verdad pasa**.', { dib: errores3, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: un animal evoluciona durante su vida. No: el individuo no cambia sus genes; cambia la población.', { k: 1 }],
          ['Creencia: las mutaciones aparecen porque hacen falta. No: la variación ya estaba antes del cambio.', { k: 2 }],
          ['Creencia: evolucionar es volverse mejor. No: no hay meta; solo queda lo que funciona aquí y ahora.', { k: 3 }],
          ['Creencia: los humanos venimos del chimpancé. No: los dos venimos de un antepasado común.', { k: 4 }],
          ['Ojo con frases como «para poder» o «con el fin de»: la evolución no planea.', { e: 'la evolución no planea' }],
        ], 'Evoluciona la población, no el individuo; la variación ya existía y no hay propósito.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La población cambia a lo largo de generaciones'], ['El insecto mutó para resistir el veneno'], ['Los resistentes ya existían antes del veneno'], ['Evolucionar siempre es mejorar']], pista: 'Desconfía de las frases donde un ser vivo cambia «para» lograr algo.' }, 'Cambia la población, y los resistentes ya estaban antes del veneno.')],
      ['Natural o artificial: quién escoge',
        xpMira('dibujo', 'El mismo mecanismo puede tener **dos filtros** distintos: el ambiente o una persona.', { dib: artificial, v: { k: 0, t: '' }, alto: 174 }, [
          ['En la selección natural quien filtra es el ambiente: depredadores, clima, comida.', { k: 1 }],
          ['En la selección artificial quien escoge es una persona, según lo que le conviene.', { k: 2 }],
          ['Un agricultor guarda semillas solo de sus tomates más grandes y las siembra.', { k: 3 }],
          ['Tras muchas cosechas, casi todos sus tomates son grandes.', { k: 4 }],
          ['Así se obtuvieron las razas de perros, las vacas lecheras y el maíz de mazorca grande.', { t: 'perros, vacas lecheras, maíz' }],
          ['El mecanismo es el mismo: variación heredable y unos que dejan más hijos.', { t: 'mismo mecanismo, distinto filtro' }],
        ], 'Natural: filtra el ambiente. Artificial: escoge una persona qué individuos se reproducen.'),
        xpHaz('fichas', '¿Quién **escoge** a los que se reproducen en cada caso?', { slots: fila('cría de gallinas', 'ranas y garzas'), fichas: ['el azar', 'ambiente', 'personas', 'nadie'], meta: ['personas', 'ambiente'], alto: 96, pista: 'En uno hay alguien que decide a propósito; en el otro, un depredador que caza lo que ve.' }, 'En la cría escogen las personas; entre ranas y garzas filtra el ambiente.')]],
      'Las pruebas': [['Paso a paso: leer las capas de roca',
        xpMira('dibujo', 'Las rocas guardan la historia de la vida **en orden**: hay que saber leerlas.', { dib: capas, v: { k: 0, f: 0, t: '' }, alto: 188 }, [
          ['Un fósil es el resto o la huella de un ser vivo, conservado en la roca.', { t: 'fósil: resto en la roca' }],
          ['Las capas se depositan una sobre otra: la de abajo es la más antigua.', { f: 1, t: '' }],
          ['En la capa más honda hay peces con aletas.', { k: 1 }],
          ['Más arriba aparece un pez cuyas aletas ya tienen huesos de pata.', { k: 2 }],
          ['Y más arriba, un anfibio con cuatro patas completas.', { k: 3 }],
          ['Las capas muestran el orden del cambio, con formas intermedias entre un grupo y otro.', { t: 'de abajo hacia arriba: el cambio' }],
        ], 'En las capas de roca, lo de abajo es más antiguo; los fósiles intermedios muestran el cambio.'),
        xpHaz('fichas', 'Pon cada fósil en su capa: **abajo** va el más antiguo.', { slots: [{ x: 216, y: 28, w: 168, h: 36, et: 'arriba', ex: -150, ey: 5 }, { x: 216, y: 74, w: 168, h: 36, et: 'en medio', ex: -150, ey: 5 }, { x: 216, y: 120, w: 168, h: 36, et: 'abajo', ex: -150, ey: 5 }],
          fichas: ['reptil con plumas', 'ave', 'reptil'], meta: ['ave', 'reptil con plumas', 'reptil'], alto: 146, pista: 'La forma intermedia va entre el grupo del que viene y el grupo al que se parece.' }, 'Reptil abajo, reptil con plumas en medio y ave arriba: la forma intermedia queda entre los dos.')],
      ['Huesos y ADN: medir el parentesco',
        xpMira('dibujo', 'Segunda prueba: **comparar cuerpos**. Fíjate en los huesos, no en la forma de afuera.', { dib: huesos, v: { k: 0, h: 0, t: '' }, alto: 190 }, [
          ['Compara el brazo de una persona, la aleta de una ballena y el ala de un murciélago.', { k: 3 }],
          ['Por fuera no se parecen y sirven para cosas distintas.', { t: 'agarrar · nadar · volar' }],
          ['Por dentro tienen los mismos huesos en el mismo orden: uno, luego dos, luego los dedos.', { h: 1, t: '' }],
          ['Eso se explica si los tres heredaron ese esqueleto de un antepasado común.', { t: 'mismo plan: antepasado común' }],
          ['Son estructuras homólogas: mismo origen, aunque hoy tengan usos distintos.', { t: 'homólogas: mismo origen' }],
        ], 'Estructuras homólogas: mismos huesos con usos distintos. Señalan un antepasado común.'),
        xpMira('dibujo', 'Tercera prueba: **comparar el ADN**. Entre más parecido, más cercano el parentesco.', { dib: adn, v: { k: 0, d: 0, n: 0, t: '' }, alto: 174 }, [
          ['El ADN también guarda la historia. Se compara el mismo gen en tres especies.', { k: 3 }],
          ['Se marcan las letras distintas respecto a la especie A.', { d: 1 }],
          ['Entre A y B solo cambia una letra. Entre A y C cambian cuatro.', { n: 1 }],
          ['Menos diferencias: se separaron hace menos tiempo y son parientes más cercanos.', { t: 'menos diferencias: más cercanas' }],
          ['Fósiles, huesos y ADN son pruebas independientes y cuentan la misma historia.', { t: 'tres pruebas, una historia' }],
        ], 'Entre menos diferencias en el ADN, más reciente el antepasado común de dos especies.'),
        xpHaz('dibujo', 'Cuenta cuántas letras de las especies **2** y **3** son distintas de las de la especie **1**.', { dib: cuentaAdn, v: { b: 0, c: 0 }, metas: { b: dif(SEQ[0], SEQ[1]).length, c: dif(SEQ[0], SEQ[2]).length }, alto: 232,
          manijas: [{ k: 'b', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 2' }, { k: 'c', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 3' }], pista: 'Recorre cada fila casilla por casilla comparándola con la primera.' }, 'La especie 2 difiere en menos letras: es la pariente más cercana de la 1.')]],
      'Más difícil: leer la gráfica del cambio': [['Paso a paso: el porcentaje antes y después',
        xpMira('dibujo', 'Para saber si un rasgo **se volvió más común**, se compara su porcentaje antes y después.', { dib: antesDespues, v: { k: 0, a: 0, b: 0, t: '' }, alto: 172 }, [
          ['En una playa hay 50 caracoles: 10 son rayados y 40 son lisos.', { k: 1 }],
          ['Los rayados son 10 de 50. Diez entre cincuenta es 0.2: el 20 %.', { a: 1 }],
          ['Llegan aves que ven mejor a los lisos. Quedan 8 rayados y 12 lisos.', { k: 2 }],
          ['Ahora el total es 20. Ocho entre veinte es 0.4: el 40 %.', { b: 1 }],
          ['Hay menos rayados que antes, pero son una parte mayor del grupo.', { t: 'menos individuos, mayor porcentaje' }],
          ['El porcentaje siempre se saca con el total de ese momento.', { t: 'parte ÷ total de ese momento' }],
        ], 'Porcentaje de un rasgo: los que lo tienen entre el total de ese momento.'),
        xpHaz('dibujo', 'Después de la sequía quedaron **6** ranas cafés y **18** verdes. Pon el porcentaje de cafés.', { dib: ranasPct, v: { p: 0 }, metas: { p: 25 }, alto: 176,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'ranas cafés (%)' }], pista: 'Primero suma para saber cuántas ranas hay en total.' }, '$6 \\div 24 = 0.25$: las cafés son el 25 %.')]],
    },
    practica: {
      'Paso a paso: los cuatro pasos de la selección': ['herencia-caracoles-playa'],
      'Errores comunes: la evolución no tiene propósito': ['herencia-antibiotico-dias'],
      'Natural o artificial: quién escoge': ['herencia-seleccion-tomates'],
      'Paso a paso: leer las capas de roca': ['herencia-capas-fosiles'],
      'Huesos y ADN: medir el parentesco': ['herencia-adn-parentesco'],
      'Paso a paso: el porcentaje antes y después': ['completa-solucion'],
      'Así lo pregunta el examen': ['caza-error'],
    },
    cierre: 'La variación heredable ya existe; el ambiente filtra y, con las generaciones, cambia la población.',
  });

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-herencia-1', 'icf-cn-herencia-2', 'icf-cn-herencia-3']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
;
//#archivo js/explora-det-icf-cn-indaga.js
// Lecciones muy detalladas del mundo «icf-cn-indaga» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Indagación Científica», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Una rampa con un carrito arriba. `alt` = alto en cm (10 a 30); `d` = lo que ya rodó por el piso, en píxeles.
  const rampa = (K, alt, d, y0 = 160) => {
    const top = y0 - alt * 2.4;
    return K.p([[20, y0], [20, top], [130, y0]], 'fa') + K.l(14, y0, 328, y0, 'lm') +
      (d > 1 ? VV.carro(130 + d, y0, { w: 34, tono: 'fg' }) : VV.carro(40, top + 0.18 * (y0 - top), { w: 30, tono: 'fg' }));
  };
  // Un clavo parado dentro de un vaso; `ox` manchas de óxido (0 a 3).
  const clavo = (K, x, y, ox) => K.r(x - 2, y, 4, 40, 'fM', 1) + K.r(x - 6, y - 4, 12, 4, 'fM', 1) +
    [0, 1, 2].slice(0, ox).map(i => K.c(x, y + 8 + i * 12, 4, 'fF')).join('');
  // Tarjetas apiladas a la derecha: [título, contenido]; v.k dice cuántas van.
  const pila = (K, lista, k, x, w, alto = 40, paso = 46, y0 = 14, marca = 0) => lista.map(([t, c], i) => {
    const y = y0 + i * paso;
    return K.r(x, y, w, alto, 'fc d', 8) + K.f(k - i, K.r(x, y, w, alto, marca > 0.5 ? 'fa' : 'fc', 8) + K.t(x + w / 2, y + 16, t, 's ta') + K.t(x + w / 2, y + 33, c, 's'));
  }).join('');

  // ================================================================================== 1 · preguntas, variables y control
  {
    // Dos balones soltados desde la misma altura.
    const rebote = (v, K) => {
      let h = VV.suelo(150) + K.c(80, 48, 13, 'fn d') + K.c(260, 48, 13, 'fn d');
      h += K.f(v.a, K.l(80, 62, 80, 112, 'lm d') + K.c(80, 126, 13, 'ff') + K.t(80, 174, 'balón blando', 's tf'));
      h += K.f(v.b, K.c(260, 70, 13, 'fo') + K.ar(284, 136, 284, 72, 'lo') + K.t(260, 174, 'balón inflado', 's to'));
      h += K.f(v.q, K.t(170, 20, '¿el aire cambia el rebote?', 'ta'));
      h += K.f(v.e, K.r(112, 88, 116, 28, 'fg', 8) + K.t(170, 107, 'experimento', ''));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Tres plántulas de lenteja: germinar, promedio y masa seca.
    const plantulas = (v, K) => {
      let h = K.r(30, 12, 280, 30, 'fc', 8) + K.t(170, 32, 'informe: pregunta, prueba y resultado', 's');
      h += VV.suelo(150);
      [[70, 32, '4 cm'], [170, 40, '5 cm'], [270, 72, '9 cm']].forEach(([x, alto, et], i) => {
        const a = alto * Math.min(1, v.g), tono = v.d > 0.5 ? 'fg' : 'fo';
        h += K.c(x, 146, 5, 'fG');
        h += K.f(v.g, K.l(x, 146, x, 146 - a, v.d > 0.5 ? 'lg gr' : 'lo gr') + K.c(x - 9, 146 - a, 7, tono) + K.c(x + 9, 146 - a, 7, tono));
        h += K.f(v.m, K.t(x, 146 - alto - 13, et, 's ta'));
        h += K.t(x, 173, `planta ${i + 1}`, 's tm');
      });
      return h + K.t(170, 192, v.u || '', 'ta') + K.t(170, 211, v.t || '', 's tg');
    };
    // La rampa: qué se cambia, qué se mide y qué queda igual.
    const papeles = (v, K) => {
      let h = rampa(K, v.h, v.d);
      h += K.f(v.c, K.t(170, 20, 'cambia: la altura (10, 20, 30 cm)', 's tf') + K.cota(10, 160 - v.h * 2.4, 10, 160, '', 'tf'));
      h += K.t(170, 44, v.p || '', 's tm');
      h += K.f(v.m, K.ar(134, 176, 134 + Math.max(4, v.d), 176, 'la') + K.t(220, 193, 'se mide: la distancia', 's ta'));
      return h + K.f(v.g, K.t(170, 214, 'igual: el carrito y el piso', 's to'));
    };
    // El informe de los clavos: cuatro partes.
    const partes = (v, K) => {
      let h = '';
      [[36, 'con sal', 3], [86, 'sin sal', 1]].forEach(([x, n, ox]) => {
        h += K.r(x - 21, 60, 42, 70, 'fa', 6) + clavo(K, x, 76, v.c > 0.5 ? ox : 0) + K.t(x, 150, n, 's');
      });
      return h + pila(K, [['pregunta', '¿la sal adelanta el óxido?'], ['hipótesis', 'con sal aparecerá antes'], ['resultado', 'día 2: 5 con sal, 1 sin sal'], ['conclusión', 'la sal adelantó el óxido']], v.k, 118, 214, 40, 46, 12, v.h);
    };
    // Tres oraciones de un informe y una frase falsa que choca con una de ellas.
    const desmentir = (v, K) => {
      let h = '';
      ['1. ocho aguacates: 4 en bolsa', '2. todos en la misma cocina', '3. al día 3: maduros los de bolsa'].forEach((s, i) => {
        const y = 10 + i * 40;
        h += K.r(20, y, 300, 32, 'fc d', 8) + K.f(v.k - i, K.r(20, y, 300, 32, R(v.t) === i + 1 ? 'fo' : 'fc', 8) + K.t(170, y + 21, s, 's'));
      });
      if (v.f) h += K.r(20, 150, 300, 48, 'ff', 8) + K.t(170, 170, 'frase falsa', 's tf') + K.t(170, 189, v.f, 's');
      return h + K.f(v.t, K.t(170, 140, 'la oración marcada la desmiente', 's to'));
    };
    // Tres escalones: lo dice, se deduce, no se sabe.
    const escalones = (v, K) => {
      let h = K.t(48, 24, 'altura', 's ta') + K.t(112, 24, 'rodó', 's ta');
      [['10 cm', '40 cm'], ['20 cm', '80 cm'], ['30 cm', '120 cm']].forEach(([a, b], i) => {
        const y = 34 + i * 34;
        h += K.r(16, y, 130, 28, i === 1 && v.a > 0.5 && v.b < 0.5 ? 'fo' : 'fc', 6) + K.f(v.t, K.t(48, y + 19, a, 's') + K.t(112, y + 19, b, 's'));
      });
      [['lo dice', 'desde 20: rodó 80', 'fo'], ['se deduce', 'más alto, más lejos', 'fa'], ['no se sabe', v.n || '¿y un carro pesado?', 'ff']].forEach(([n, ej, cls], i) => {
        const y = 12 + i * 62;
        h += K.r(164, y, 168, 52, 'fc d', 8) + K.f([v.a, v.b, v.c][i], K.r(164, y, 168, 52, cls, 8) + K.t(248, y + 21, n, '') + K.t(248, y + 41, ej, 's'));
      });
      return h;
    };
    // Una balanza para pesar datos.
    const balanza = (v, K) => {
      const yl = 74 + v.t, yr = 74 - v.t;
      let h = K.t(170, 18, 'conclusión: más aire, rebota más', 's ta') + K.p([[150, 160], [190, 160], [170, 74]], 'fa') + K.l(70, yl, 270, yr, 'la gr');
      h += K.l(70, yl, 70, yl + 22, 'lm') + K.l(270, yr, 270, yr + 22, 'lm') + K.l(20, yl + 52, 120, yl + 52, 'gr') + K.l(220, yr + 52, 320, yr + 52, 'gr');
      h += K.f(v.a, K.r(22, yl + 24, 96, 26, 'fo', 6) + K.t(70, yl + 41, '90 contra 50', 's'));
      h += K.f(v.b, K.r(218, yr + 24, 104, 26, 'ff', 6) + K.t(270, yr + 41, 'otro: al revés', 's'));
      h += K.t(70, 180, 'a favor', 's to') + K.t(270, 180, 'en contra', 's tf');
      h += K.f(v.c, K.r(76, 188, 188, 26, 'fc', 6) + K.t(170, 205, 'comprado un lunes: no pesa', 's tm'));
      return h + K.f(v.q, K.t(170, 38, 'si es cierto, ¿creo más o menos?', 's tg'));
    };
    // El plan de una prueba con tres pisos.
    const plan = (v, K) => {
      const piso = R(v.f);
      let h = K.p([[14, 130], [14, 80], [70, 130]], 'fa') + VV.carro(28, 94, { w: 24, tono: 'fg' });
      h += K.r(14, 130, 100, 14, ['fc', 'fg', 'ff'][piso] || 'fc', 3) + K.t(64, 164, ['baldosa', 'madera', 'tapete'][piso] || '', 's');
      h += K.t(170, 18, v.q ? '¿el piso cambia lo que rueda?' : '', 'ta');
      [['cambio', 'el piso'], ['mido', 'los cm que rueda'], ['dejo igual', 'carro, rampa y altura'], ['repito', '4 veces en cada piso']].forEach(([a, b], i) => {
        const y = 32 + i * 42;
        h += K.r(130, y, 202, 36, 'fc d', 8) + K.f(v.k - i, K.r(130, y, 202, 36, i === 3 ? 'fo' : 'fc', 8) + K.t(231, y + 15, a, 's ta') + K.t(231, y + 31, b, 's'));
      });
      return h + K.f(v.x, K.t(64, 188, '¿salió raro?', 's tf'));
    };

    xpDetalla('icf-cn-indaga-1', {
      antes: [
        ['Desde cero: observar, preguntar, probar',
          xpMira('dibujo', 'Empecemos por lo más simple: **observar**, hacerse una **pregunta** y buscar la forma de probarla.', { dib: rebote, v: { a: 0, b: 0, q: 0, e: 0, r: 'observar: mirar con atención' }, alto: 210 }, [
            ['Observar es mirar con atención algo que pasa.', {}],
            ['Valeria suelta un balón blando: casi no rebota.', { a: 1, r: 'rebota poco' }],
            ['Después suelta uno bien inflado: sube mucho más.', { b: 1, r: 'rebota mucho' }],
            ['De ahí sale una pregunta: ¿el aire del balón cambia cuánto rebota?', { q: 1, r: 'una pregunta' }],
            ['Preparar una prueba para responderla se llama hacer un experimento.', { e: 1, r: 'una prueba' }],
            ['El aire sería la causa; el rebote, el efecto: lo que pasa por esa causa.', { r: 'causa: aire. efecto: rebote' }],
          ], 'Se observa, se pregunta y se prueba: un experimento averigua si una causa produce un efecto.'),
          xpHaz('hoja', 'Santiago estudia un balón en el parque. Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['observación', 'pregunta', 'experimento'], meta: [2, 1, 0], paras: [['Lo suelto sobre pasto y sobre cemento desde 1 m y mido'], ['¿El tipo de suelo cambia el rebote?'], ['Noté que en el pasto el balón salta poco']], pista: 'Una frase cuenta algo que se vio, otra duda y otra describe una prueba.' }, 'Primero se nota algo, luego se pregunta y después se arma la prueba.')],
      ],
      luego: {
        'Desde cero: qué es investigar': [['Desde cero: palabras de un informe',
          xpMira('dibujo', 'Lo que se investiga se cuenta en un **informe**. Vas a leer palabras nuevas: vamos una por una.', { dib: plantulas, v: { g: 0, m: 0, d: 0, u: '', t: '' }, alto: 216 }, [
            ['Un informe cuenta qué se preguntó, qué se hizo y qué salió.', {}],
            ['Germinar es que la semilla brote. La planta recién nacida es una plántula.', { g: 1 }],
            ['Estas tres plántulas de lenteja miden 4, 5 y 9 centímetros.', { m: 1 }],
            ['El promedio resume las tres. Primero se suman: 4 más 5 más 9 son 18.', { u: '4 + 5 + 9 = 18' }],
            ['Luego se reparte entre cuántas son: 18 entre 3 son 6 centímetros.', { t: '18 ÷ 3 = 6 cm: el promedio' }],
            ['La masa seca es lo que pesa la planta después de quitarle toda el agua.', { d: 1, u: 'masa seca: sin el agua', t: '' }],
            ['Una variedad es otra clase de la misma planta, como otra clase de lenteja.', { t: 'otra variedad: otra clase' }],
          ], 'El promedio resume varias medidas: se suman y se reparte la suma entre cuántas son.'),
          xpHaz('casillas', 'Tres plántulas miden **7, 8 y 12** cm.', { filas: [{ tex: 'suma de las tres', r: '27 cm' }, { tex: 'promedio', r: '9 cm' }], fichas: ['27 cm', '9 cm', '12 cm', '3 cm', '8 cm'], pista: 'Primero junta las tres medidas; después reparte esa suma entre el número de plántulas.' }, '$7 + 8 + 12 = 27$ y $27 \\div 3 = 9$ cm.')]],
        'Los nombres de las variables': [['Paso a paso: repartir los papeles',
          xpMira('dibujo', 'Repartamos los **tres papeles** en un experimento nuevo: un carrito que baja por una **rampa**, una tabla inclinada.', { dib: papeles, v: { h: 20, c: 0, d: 0, m: 0, g: 0, p: '' }, alto: 224 }, [
            ['Nicolás pregunta: ¿la altura de la rampa cambia lo lejos que rueda un carro?', {}],
            ['Primero: ¿qué cambia él a propósito? La altura: 10, 20 y 30 centímetros.', { c: 1, h: 30 }],
            ['Segundo: ¿qué mide después de soltarlo? La distancia que rueda.', { d: 150, m: 1 }],
            ['También puede contar otro resultado: los segundos que tarda en parar.', { p: 'también se mide: los segundos' }],
            ['Tercero: ¿qué deja igual? El mismo carrito y el mismo piso.', { g: 1 }],
            ['Truco: lo que se escoge antes, se cambia; lo que se lee después, se mide.', { h: 10, d: 50 }],
          ], 'Se cambia a propósito una cosa; lo que resulta se mide; lo demás se deja igual.'),
          xpHaz('hoja', '¿El largo de las alas de un avión de papel cambia lo lejos que vuela? Pon cada papel.', { modo: 'margen', rotulos: ['la cambia', 'la mide', 'la deja igual'], meta: [2, 1, 0], paras: [['La clase de papel de los aviones'], ['Los metros que vuela cada avión'], ['El largo de las alas']], pista: 'Mira qué se quiere probar, qué se averigua al lanzar y qué no debe estorbar.' }, 'Las alas se cambian, los metros se miden y el papel queda igual.')]],
        'Una hipótesis se puede tumbar': [['Paso a paso: las partes del informe',
          xpMira('dibujo', 'Un informe tiene **cuatro partes** que no se deben confundir. Probemos con clavos de hierro que se **oxidan**.', { dib: partes, v: { k: 0, c: 0, h: 0 }, alto: 206 }, [
            ['Oxidarse es cubrirse de esa capa café que le sale al hierro.', {}],
            ['La pregunta abre el trabajo: todavía no afirma nada.', { k: 1 }],
            ['La hipótesis es lo que se espera. Se escribe antes de probar.', { k: 2 }],
            ['El resultado es lo que se vio y se contó: un dato.', { c: 1, k: 3 }],
            ['La conclusión se piensa al final, mirando los resultados.', { k: 4 }],
            ['Pistas: pregunta con signos, hipótesis en futuro, resultado con números.', { h: 1 }],
          ], 'La pregunta abre, la hipótesis predice, el resultado es lo medido y la conclusión lo interpreta.'),
          xpHaz('hoja', 'Otro informe, de un carrito y una rampa. Pon al margen qué parte es cada oración.', { modo: 'margen', rotulos: ['resultado', 'conclusión', 'hipótesis', 'pregunta'], meta: [0, 3, 1, 2], paras: [['Desde 30 cm el carrito rodó 150 cm'], ['¿La altura cambia lo que rueda?'], ['En esta prueba, más alto fue más lejos'], ['Si subo la rampa, rodará más']], pista: 'Una trae signos de pregunta, otra una medida, otra habla en futuro y otra resume lo visto.' }, 'Medida: resultado. Signos: pregunta. Resumen: conclusión. Futuro: hipótesis.')],
        ['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es mostrar que es falsa con algo que **sí está escrito** en el informe.', { dib: desmentir, v: { k: 0, f: '', t: 0 }, alto: 204 }, [
            ['Vamos a revisar un informe sobre aguacates, oración por oración.', {}],
            ['Primera: se guardaron 8 aguacates verdes, 4 de ellos en bolsa de papel.', { k: 1 }],
            ['Segunda y tercera: la cocina era la misma y los de bolsa maduraron antes.', { k: 3 }],
            ['Alguien afirma que estaban en cocinas distintas. ¿Será cierto?', { f: '«estaban en cocinas distintas»' }],
            ['Busca su tema, la cocina. La segunda dice que era la misma: desmentida.', { t: 2 }],
            ['Otra: «ninguno maduró». La desmiente la tercera, que habla de madurar.', { f: '«ningún aguacate maduró»', t: 3 }],
          ], 'Toma la palabra clave de la afirmación, busca la oración que habla de eso y mira si dice lo contrario.'),
          xpHaz('hoja', 'Frase falsa: «La rampa se cambió en cada lanzamiento». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El carrito se lanzó tres veces desde cada altura'], ['Siempre se usó la misma tabla como rampa'], ['Desde más alto, el carrito rodó más'], ['La distancia se midió con una cinta']], pista: 'La palabra clave es la rampa: busca la oración que habla de ella.' }, 'Si siempre se usó la misma tabla, la rampa no cambió.')]],
        'Más difícil: el grupo de control': [['Paso a paso: lo dice o se deduce',
          xpMira('dibujo', 'Con un informe, una afirmación puede estar en **tres escalones**. **Deducir** es sacar algo que no está escrito, uniendo datos.', { dib: escalones, v: { t: 0, a: 0, b: 0, c: 0, n: '' }, alto: 200 }, [
            ['Usemos la tabla de un carrito: altura de la rampa y lo que rodó.', {}],
            ['Desde 10, 20 y 30 centímetros rodó 40, 80 y 120 centímetros.', { t: 1 }],
            ['Lo dice: «desde 20 rodó 80». Está en la tabla tal cual.', { a: 1 }],
            ['Se deduce: «a más altura, más lejos». Nadie lo escribió, pero se ve.', { b: 1 }],
            ['Ni lo dice ni se deduce: «un carro pesado llega más lejos». El peso no se cambió.', { c: 1 }],
            ['Tampoco se sabe qué pasa desde 3 metros: nadie probó tan alto.', { n: '¿y desde 3 metros?' }],
          ], 'Lo dice: está escrito. Se deduce: sale de juntar datos. Lo que no se probó, no se sabe.'),
          xpHaz('hoja', 'Clavos, día 2: había óxido en **5** clavos con sal y en **1** sin sal. Pon el escalón de cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no se sabe'], meta: [2, 0, 1], paras: [['En agua caliente se oxidarían igual'], ['Un clavo sin sal ya tenía óxido'], ['Con sal hubo más clavos oxidados']], pista: 'Mira si está escrito, si sale de comparar los dos números o si nadie lo probó.' }, 'El agua caliente no se probó; el clavo sin sal está escrito; «más con sal» sale de comparar.')],
        ['Paso a paso: pesar cada dato',
          xpMira('dibujo', 'Una conclusión se pone a prueba **pesando datos**, como en una balanza: unos la apoyan, otros la debilitan y otros no cuentan.', { dib: balanza, v: { t: 0, a: 0, b: 0, c: 0, q: 0 }, alto: 218 }, [
            ['La conclusión que vamos a pesar es: con más aire, el balón rebota más.', {}],
            ['Con más aire subió 90 cm y con menos, 50. Apoya: pesa a favor.', { a: 1, t: 16 }],
            ['Otro balón con más aire rebotó menos. Debilita: pesa en contra.', { b: 1, t: 4 }],
            ['El balón se compró un lunes. No habla del aire ni del rebote: no pesa.', { c: 1 }],
            ['Truco: imagina que el dato es cierto. ¿Crees más, menos o igual?', { q: 1 }],
          ], 'Apoya si te hace creer más, debilita si te hace creer menos y no pesa si no cambia nada.'),
          xpHaz('hoja', 'Conclusión: «la sal hace que el hierro se oxide antes». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El informe se escribió a lápiz'], ['En otros 20 clavos, los de sal fueron primero'], ['Con otro hierro, la sal no adelantó nada']], pista: 'Supón que cada dato es cierto y mira si la conclusión queda más firme o más débil.' }, 'El lápiz no importa; los 20 clavos apoyan; el otro hierro debilita.')],
        ['Paso a paso: diseñar y repetir',
          xpMira('dibujo', '**Diseñar** es decidir el plan **antes** de empezar. Armemos uno para saber si el **piso** cambia lo que rueda un carrito.', { dib: plan, v: { f: 0, k: 0, q: 0, x: 0 }, alto: 200 }, [
            ['La pregunta: ¿el piso cambia lo que rueda el carrito?', { q: 1 }],
            ['Cambio el piso, baldosa, madera o tapete, y mido los centímetros.', { k: 2, f: 1 }],
            ['Dejo igual el carrito, la rampa y la altura desde donde lo suelto.', { k: 3, f: 2 }],
            ['Una sola prueba puede salir rara: un empujón sin querer la daña.', { x: 1 }],
            ['Por eso en cada piso se prueba 4 veces y se saca el promedio.', { k: 4, x: 0 }],
            ['Si algo más cambiara entre pisos, no sabrías a qué se debe la diferencia.', { f: 0 }],
            ['Disolverse es deshacerse en el agua hasta no verse, como el azúcar en el tinto.', {}],
          ], 'El plan: una cosa que cambio, una que mido, las demás iguales y cada prueba repetida.'),
          xpHaz('casillas', '¿Un paracaídas de juguete más **grande** tarda más en caer? Arma el plan.', { filas: [{ tex: 'lo que cambio', r: 'el tamaño' }, { tex: 'lo que mido', r: 'el tiempo' }, { tex: 'lo que dejo igual', r: 'la altura' }], fichas: ['el tamaño', 'el tiempo', 'la altura', 'mi opinión', 'el gusto'], pista: 'Una cosa la escoges distinta, otra la lees en el reloj y otra no debe estorbar.' }, 'Cambia el tamaño, se mide el tiempo y todos caen desde la misma altura.')],
        ['Errores al armar experimentos',
          xpMira('dibujo', 'Antes del examen, mira **tres errores** que dañan un experimento. Búscalos paso por paso.', { dib: malBien([['cambiar piso y altura', 'cambiar solo el piso'], ['solo con bolsa', 'con bolsa y sin ella'], ['medir una sola vez', 'repetir y promediar']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: cambiar dos cosas a la vez, como el piso y también la altura.', { f1: 1 }],
            ['Así no se sabe cuál de las dos movió el resultado.', {}],
            ['Error 2: no tener con qué comparar, como guardar todo en bolsa.', { f2: 1 }],
            ['Error 3: medir una sola vez y creerle sin revisar.', { f3: 1 }],
            ['Para cazarlos, mira en cada paso en qué se diferencian los grupos.', {}],
          ], 'Entre los grupos solo puede ser distinto lo que se prueba; además hay que comparar y repetir.'),
          xpHaz('hoja', '¿La bolsa de papel madura antes el aguacate? Toca el paso que **daña** la prueba.', { modo: 'toca', meta: [2], paras: [['Compra 6 aguacates verdes el mismo día'], ['Mete 3 en bolsa de papel y deja 3 afuera'], ['Pone la bolsa junto a la estufa y los otros en la nevera'], ['Cada día anota cuáles están blandos']], pista: 'Busca el paso donde los dos grupos dejan de ser iguales en algo que no es la bolsa.' }, 'El lugar también cambiaría: no se sabría si fue la bolsa o el calor.')]],
      },
      practica: {
        'Cambiar una sola cosa': ['indaga-macetas-justas'],
        'Paso a paso: repartir los papeles': ['indaga-vasos-pastilla'],
        'Más difícil: el grupo de control': ['indaga-reparte-grupos'],
        'Paso a paso: lo dice o se deduce': ['indaga-zona-probada'],
        'Paso a paso: pesar cada dato': ['indaga-dato-debilita'],
        'Paso a paso: diseñar y repetir': ['completa-solucion'],
        'Errores al armar experimentos': ['caza-error'],
      },
      cierre: 'Pregunta e hipótesis antes de medir; cambia una sola cosa, compara, repite y concluye solo lo que los datos muestran.',
    });
  }

  // ============================================================================================= 2 · datos y conclusiones
  {
    // Tres baldes que se llenan con una llave.
    const baldes = (v, K) => {
      const llave = R(v.m);
      let h = K.t(170, 20, llave ? 'cambio cuánto abro la llave' : 'cambio el color del balde', 'ta');
      [[60, v.a, v.x, 'ff'], [170, v.b, v.y, 'fa'], [280, v.c, v.z, 'fo']].forEach(([x, t, et, cls], i) => {
        h += K.p([[x - 34, 64], [x + 34, 64], [x + 26, 130], [x - 26, 130]], llave ? 'fc' : cls) + K.r(x - 24, 96, 48, 32, 'fa', 3);
        if (llave) h += K.r(x - 3 - i * 2, 34, 6 + i * 4, 30, 'fa', 2);
        h += K.t(x, 150, et, 's') + K.t(x, 172, t, 'b ta');
      });
      return h + K.t(170, 200, v.r || '', 's to');
    };
    // Bloques: una base de 3 y sus múltiplos.
    const veces = (v, K) => {
      let h = K.t(170, 18, v.r || '', 'ta') + K.l(20, 162, 320, 162, 'lm');
      [3, 6, 9, 12].forEach((n, i) => {
        const x = 56 + i * 76;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(x - 20, 152 - j * 9, 40, 8, i ? 'fg' : 'fa', 2);
        h += K.f(v.n - i, g + K.t(x, 180, n, '') + (i ? K.t(x, 152 - n * 9 + 2, `× ${i + 1}`, 's tg') : ''));
      });
      return h;
    };
    // Reloj de arena y sus dos series de datos.
    const arena = (v, K) => {
      const arenas = ['fG', 'fF', 'fo'][R(v.c)] || 'fG';
      let h = K.p([[28, 34], [86, 34], [57, 90]], 'fc') + K.p([[57, 90], [86, 146], [28, 146]], 'fc') + K.p([[40, 56], [74, 56], [57, 88]], arenas) + K.p([[57, 118], [74, 144], [40, 144]], arenas);
      [[v.a, 12, 'serie 1: color de la arena', 'amarilla, roja y verde', '30, 30 y 30 s'], [v.b, 90, 'serie 2: gramos de arena', '50, 100 y 150 g', '15, 30 y 45 s']].forEach(([f, y, t, d, r]) => {
        h += K.r(108, y, 226, 66, 'fc d', 8) + K.f(f, K.r(108, y, 226, 66, 'fc', 8) + K.t(221, y + 18, t, 's ta') + K.t(221, y + 38, d, 's') + K.t(221, y + 57, r, 's tg'));
      });
      return h + K.t(170, 180, v.t || '', 's to') + K.t(170, 200, v.u || '', 's to');
    };
    // Tres columnas: antes de medir, al medir y después.
    const momentos = (v, K) => {
      let h = K.ar(14, 28, 326, 28, 'lm');
      [['antes de medir', v.a, ['la gruesa', 'tardará', 'más'], 'hipótesis', 'fg'], ['al medir', v.b, ['fina: 28 s', 'gruesa:', '41 s'], 'dato', 'fa'], ['después', v.c, ['el grosor', 'cambia el', 'tiempo'], 'conclusión', 'fo']].forEach(([t, f, l, n, cls], i) => {
        const x = 62 + i * 108;
        h += K.t(x, 18, t, 's tm') + K.r(x - 50, 42, 100, 78, 'fc d', 8);
        h += K.f(f, K.r(x - 50, 42, 100, 78, cls, 8) + l.map((s, j) => K.t(x, 63 + j * 21, s, 's')).join('') + K.t(x, 142, n, ''));
      });
      return h + K.f(v.p, K.t(170, 172, '«tardará», futuro: es hipótesis', 's tg'));
    };
    // La sombra de un palo a lo largo del día y los cinco pasos.
    const sombra = (v, K) => {
      let h = K.l(8, 146, 172, 146, 'lm') + K.c(v.x, 28 + Math.abs(v.x - 95) * 0.35, 13, 'fG') + K.r(92, 84, 6, 62, 'fa', 2);
      h += K.l(95, 149, 95 + v.l, 149, 'lg gr') + K.t(90, 172, v.t || '', 's tg');
      ['1. pregunta', '2. hipótesis', '3. diseño', '4. medir', '5. concluir'].forEach((s, i) => {
        const y = 10 + i * 34;
        h += K.r(190, y, 140, 28, 'fc d', 8) + K.f(v.k - i, K.r(190, y, 140, 28, R(v.k) === i + 1 ? 'fa' : 'fc', 8) + K.t(260, y + 19, s, 's'));
      });
      return h;
    };
    // «Nada influye» frente a tres relojes.
    const tumbar = (v, K) => {
      let h = K.r(8, 12, 164, 38, 'fc', 14) + K.t(90, 36, '«nada influye»', '') + K.f(v.o, K.l(20, 18, 160, 44, 'lf gr'));
      [[v.x, 'repite: «casi igual»', 'ff'], [v.y, 'un dato: «50 g, 15 s»', 'ff'], [v.z, 'la tumba: «sube»', 'fo']].forEach(([f, s, cls], i) => {
        const y = 64 + i * 36;
        h += K.f(f, K.r(8, y, 164, 30, cls, 8) + K.t(90, y + 20, s, 's'));
      });
      h += K.l(188, 150, 330, 150, 'lm');
      [['50 g', 15], ['100 g', 30], ['150 g', 45]].forEach(([g, s], i) => {
        const x = 210 + i * 50, alto = s * 2 * v.a;
        h += K.r(x - 16, 150 - alto, 32, alto, 'fg', 3) + K.t(x, 168, g, 's') + K.f(v.a, K.t(x, 142 - alto, `${s} s`, 's ta'));
      });
      return h;
    };
    // Dos pares de relojes: cuántas cosas cambian.
    const pares = (v, K) => {
      let h = '';
      [[6, 'par A', v.a, [['fina', 'gruesa', 1], ['100 g', '100 g', 0], ['chico', 'chico', 0]], '1 diferencia: sirve'], [174, 'par B', v.b, [['gruesa', 'fina', 1], ['100 g', '100 g', 0], ['grande', 'chico', 1]], '2 diferencias: no']].forEach(([x, t, f, filas, fin], i) => {
        h += K.r(x, 6, 160, 112, 'fc d', 10) + K.t(x + 80, 24, t, 'ta');
        ['arena', 'cantidad', 'hueco'].forEach((n, j) => {
          const y = 50 + j * 26, [a, b, d] = filas[j];
          h += K.f(f, (v.c > 0.5 && d ? K.r(x + 58, y - 16, 98, 23, i ? 'ff' : 'fo', 6) : '') + K.t(x + 6, y, n, 's tm', 'start') + K.t(x + 82, y, a, 's') + K.t(x + 130, y, b, 's'));
        });
        h += K.f(v.c, K.t(x + 80, 138, fin, i ? 's tf' : 's to'));
      });
      return h + K.t(170, 162, v.r || '', 's ta');
    };
    // Un tanque que se llena a ritmo parejo.
    const tanque = (v, K) => {
      const alto = v.l / 55 * 130;
      let h = K.r(20, 20, 80, 130, 'fc', 6) + K.r(22, 150 - alto, 76, alto, 'fa', 3) + K.t(60, 170, `${R(v.l)} L`, 'ta');
      h += K.f(v.o, K.l(14, 20, 106, 20, 'lf gr') + K.t(60, 14, 'cabe 55 L', 's tf'));
      ['0 min: 15 L', '1 min: 19 L', '2 min: 23 L', '3 min: 27 L'].forEach((s, i) => { h += K.f(v.k - i, K.t(150, 36 + i * 22, s, 's', 'start')); });
      return h + K.t(220, 134, v.r || '', 's ta') + K.t(220, 156, v.s || '', 's tg') + K.t(220, 178, v.u || '', 's to');
    };
    // Una máquina que llena botellas: tiempo proporcional.
    const botellas = (v, K) => {
      let h = '';
      [3, 6, 9, 15].forEach((n, i) => {
        const y = 14 + i * 30;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(16 + j * 13, y + 5, 9, 18, 'fa', 3) + K.r(18 + j * 13, y, 5, 6, 'fa', 1);
        h += K.f(v.k - i, g + K.t(326, y + 18, `${n * 2} s`, i === 3 ? 'tg' : 'ta', 'end') + (n < 15 ? K.t(240, y + 18, `${n} botellas`, 's tm') : K.t(240, y + 18, '15', 's tm')));
      });
      return h + K.t(170, 150, v.r || '', 's ta') + K.t(170, 174, v.q || '', 's to');
    };

    xpDetalla('icf-cn-indaga-2', {
      antes: [
        ['Desde cero: ¿influye o no influye?',
          xpMira('dibujo', 'Una **variable** es algo que puede **cambiar**: un color, un largo, un tiempo. Se dice que **influye** si al moverla cambia el resultado.', { dib: baldes, v: { m: 0, a: '', b: '', c: '', x: 'rojo', y: 'azul', z: 'verde', r: '' }, alto: 208 }, [
            ['Vamos a cronometrar cuánto tarda en llenarse un balde.', {}],
            ['Primero cambio solo el color. Tarda 40, 40 y 40 segundos.', { a: '40 s', b: '40 s', c: '40 s' }],
            ['El tiempo quedó igual: el color no influye en el llenado.', { r: 'el color no influye' }],
            ['Ahora abro más la llave cada vez: 40, 30 y 20 segundos.', { m: 1, x: 'poco', y: 'medio', z: 'mucho', b: '30 s', c: '20 s', r: '' }],
            ['El tiempo bajó cada vez: abrir la llave sí influye. El tiempo disminuye.', { r: 'abrir más: el tiempo disminuye' }],
            ['Si el resultado creciera cada vez, se diría que aumenta.', { r: 'si creciera: aumenta' }],
          ], 'Influye si el resultado cambia cuando mueves la variable; si queda igual, no influye.'),
          xpHaz('casillas', 'Cada lista es un resultado mientras una variable iba **subiendo**. ¿Qué le pasó?', { filas: [{ tex: '7, 7 y 7', r: 'no cambia' }, { tex: '12, 15 y 19', r: 'aumenta' }, { tex: '50, 41 y 33', r: 'disminuye' }], fichas: ['no cambia', 'aumenta', 'disminuye', 'se duplica'], pista: 'Lee cada lista de izquierda a derecha: ¿los números suben, bajan o siguen iguales?' }, 'Iguales: no cambia. Cada vez más: aumenta. Cada vez menos: disminuye.')],
      ],
      luego: {
        'Desde cero: qué es un dato': [['Desde cero: doble, triple y cuádruple',
          xpMira('dibujo', 'Para comparar dos datos también se pregunta **cuántas veces** creció uno. Hay palabras para eso.', { dib: veces, v: { n: 1, r: '¿cuántas veces creció?' }, alto: 190 }, [
            ['No basta decir que creció: a veces importa cuántas veces.', {}],
            ['Partimos de un dato base: una torre de 3 bloques.', { r: 'base: 3' }],
            ['Duplicar es multiplicar por 2: de 3 se pasa a 6.', { n: 2, r: 'duplicar: 3 × 2 = 6' }],
            ['Triplicar es multiplicar por 3: de 3 se pasa a 9.', { n: 3, r: 'triplicar: 3 × 3 = 9' }],
            ['Cuadruplicar es multiplicar por 4: de 3 se pasa a 12.', { n: 4, r: 'cuadruplicar: 3 × 4 = 12' }],
            ['Para saber las veces, divide el nuevo entre el viejo: 12 entre 3 son 4.', { r: '12 ÷ 3 = 4 veces' }],
          ], 'Duplicar: por 2. Triplicar: por 3. Cuadruplicar: por 4. Las veces = dato nuevo ÷ dato viejo.'),
          xpHaz('casillas', 'Compara el número nuevo con el viejo y pon qué le pasó.', { filas: [{ tex: 'de $6$ a $12$', r: 'se duplicó' }, { tex: 'de $5$ a $15$', r: 'se triplicó' }, { tex: 'de $2$ a $8$', r: 'se cuadruplicó' }], fichas: ['se duplicó', 'se triplicó', 'se cuadruplicó', 'sumó 6'], pista: 'Divide el segundo número entre el primero y mira cuántas veces salió.' }, '$12 \\div 6 = 2$, $15 \\div 5 = 3$ y $8 \\div 2 = 4$.')]],
        'Leer la tendencia': [['Paso a paso: leer dos series',
          xpMira('dibujo', 'Una **serie** es un grupo de pruebas donde se mueve **una sola variable**. Mira un **reloj de arena** casero.', { dib: arena, v: { a: 0, b: 0, c: 0, t: '', u: '' }, alto: 208 }, [
            ['La arena cae por un hueco y se cronometra cuánto tarda.', {}],
            ['Serie 1: se cambia el color. Tarda 30, 30 y 30 segundos.', { a: 1, c: 1 }],
            ['Conclusión 1: al cambiar el color, el tiempo no cambia.', { t: 'otro color: el tiempo no cambia', c: 2 }],
            ['Serie 2: se echan 50, 100 y 150 g. Tarda 15, 30 y 45 segundos.', { b: 1, c: 0 }],
            ['Conclusión 2: al echar más arena, el tiempo aumenta.', { u: 'más arena: el tiempo aumenta' }],
            ['De 50 a 150 g es el triple, y de 15 a 45 s también. Haz las dos cuentas.', { t: '150 ÷ 50 = 3', u: '45 ÷ 15 = 3' }],
          ], 'Lee cada serie por separado y, para decir cuántas veces creció algo, haz su propia división.'),
          xpHaz('casillas', 'En una olla, **200, 400 y 600** mL de agua tardan **4, 6 y 8** minutos en hervir.', { filas: [{ tex: 'agua: de 200 a 600', r: '× 3' }, { tex: 'tiempo: de 4 a 8', r: '× 2' }, { tex: 'con más agua, el tiempo', r: 'aumenta' }], fichas: ['× 3', '× 2', 'aumenta', '× 4', 'no cambia'], pista: 'Divide cada dato final entre el inicial: el agua por un lado y el tiempo por el otro.' }, '$600 \\div 200 = 3$ y $8 \\div 4 = 2$: el tiempo aumenta, pero no igual que el agua.')]],
        'Qué se puede concluir': [['Paso a paso: dato, hipótesis, conclusión',
          xpMira('dibujo', 'En un informe hay tres clases de oración. Se distinguen preguntando **cuándo** se pudo decir cada una.', { dib: momentos, v: { a: 0, b: 0, c: 0, p: 0 }, alto: 184 }, [
            ['Ahora se compara arena fina con arena gruesa en el mismo reloj.', {}],
            ['Antes de medir: «la gruesa tardará más». Es una hipótesis.', { a: 1 }],
            ['Al medir: «la fina tardó 28 s y la gruesa 41». Son datos.', { b: 1 }],
            ['Después: «el grosor del grano cambia el tiempo». Es una conclusión.', { c: 1 }],
            ['Palabras como «tardará» o «debería» delatan una hipótesis.', { p: 1 }],
            ['Un número leído en un aparato es dato; la idea que junta datos, conclusión.', {}],
          ], 'Antes de medir: hipótesis. Lo leído en el aparato: dato. La idea que junta los datos: conclusión.'),
          xpHaz('hoja', 'Se estudia la sombra de un palo. Pon qué clase de oración es cada una.', { modo: 'margen', rotulos: ['dato', 'hipótesis', 'conclusión'], meta: [1, 2, 0], paras: [['Al mediodía la sombra debería ser más corta'], ['En general, la hora cambia el largo de la sombra'], ['A las 12 la sombra midió 20 cm']], pista: 'Mira cuál se dijo antes de medir, cuál trae una medida y cuál resume todo.' }, '«Debería» es hipótesis; la idea general es conclusión; los 20 cm son un dato.')],
        ['Paso a paso: el orden del método',
          xpMira('dibujo', 'Una investigación sigue un **orden**, llamado **método**: cada paso necesita lo que dejó el anterior.', { dib: sombra, v: { k: 0, x: 45, l: 55, t: '' }, alto: 184 }, [
            ['El tema de hoy: la sombra que hace un palo clavado en el patio.', {}],
            ['Uno, la pregunta: ¿la hora cambia el largo de la sombra?', { k: 1 }],
            ['Dos, la hipótesis: al mediodía la sombra será más corta.', { k: 2, x: 95, l: 8 }],
            ['Tres, el diseño: el mismo palo, en el mismo sitio, a varias horas.', { k: 3 }],
            ['Cuatro, medir: se anota la sombra por la mañana, al mediodía y de tarde.', { k: 4, x: 45, l: 55, t: '9 a. m.' }],
            ['Cinco, concluir: se comparan las medidas y se responde la pregunta.', { k: 5, x: 145, l: -50, t: '3 p. m.' }],
          ], 'Preguntar, suponer, diseñar, medir y concluir: no se puede medir sin saber antes qué se cambia.'),
          xpHaz('hoja', 'Estudio: ¿el piso cambia el rebote de una pelota? Pon el **orden** de cada acción.', { modo: 'margen', rotulos: ['1.º', '2.º', '3.º', '4.º'], meta: [2, 0, 3, 1], paras: [['Soltar la pelota en cada piso y medir'], ['Preguntarse si el piso cambia el rebote'], ['Comparar las alturas y responder'], ['Decidir que siempre se suelta desde 1 m']], pista: 'Piensa qué necesitas tener antes de poder medir y antes de poder comparar.' }, 'Preguntar, diseñar la prueba, medir y comparar para responder.')],
        ['Paso a paso: responder «nada influye»',
          xpMira('dibujo', 'A veces alguien concluye que **nada influye**. Para mostrarle que se equivoca, hay que escoger bien la frase.', { dib: tumbar, v: { a: 0, x: 0, y: 0, z: 0, o: 0 }, alto: 178 }, [
            ['Mateo mira el reloj de arena y dice: «aquí nada influye».', {}],
            ['Miremos los datos: con 50, 100 y 150 g tardó 15, 30 y 45 s.', { a: 1 }],
            ['Repetir lo que dijo Mateo no sirve: eso no lo desmiente.', { x: 1 }],
            ['Un dato suelto, «con 50 g tardó 15 s», no compara nada: tampoco lo desmiente.', { y: 1 }],
            ['Lo tumba un cambio claro: «con más arena, siempre tardó más».', { z: 1 }],
            ['Basta una variable que cambie el resultado siempre hacia el mismo lado.', { o: 1 }],
          ], 'Para tumbar «nada influye», muestra una variable que cambie el resultado siempre en el mismo sentido.'),
          xpHaz('hoja', 'Juan dice: «el sol no cambia nada al secar ropa». Toca la frase que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['Juan está seguro de que el sol no cambia nada'], ['Toda la ropa se lavó con el mismo jabón'], ['Los cuatro días, la ropa al sol secó antes que a la sombra'], ['Toda la ropa tendida era de algodón']], pista: 'Busca la frase donde, al cambiar el sol, el resultado cambia.' }, 'Al sol siempre secó antes: el sol sí influye.')]],
        'Repetir y medir bien': [['Paso a paso: una prueba que aísla',
          xpMira('dibujo', '**Aislar** una variable es lograr que sea **la única** que cambia entre las pruebas que comparas.', { dib: pares, v: { a: 0, b: 0, c: 0, r: '' }, alto: 170 }, [
            ['Quiero probar solamente si el grosor de la arena cambia el tiempo.', {}],
            ['Par A: igual cantidad e igual hueco; una arena fina y otra gruesa.', { a: 1 }],
            ['Par B: arena gruesa por un hueco grande y fina por uno chico.', { b: 1 }],
            ['Cuenta las diferencias de cada par: en A hay una; en B hay dos.', { c: 1 }],
            ['En B, si cambia el tiempo, no se sabe si fue la arena o el hueco.', { r: 'B mezcla dos variables' }],
          ], 'Una prueba sirve para estudiar una variable solo si esa es la única distinta.'),
          xpHaz('hoja', 'Quieres probar solo la **hora** en el largo de una sombra. Toca las **dos** pruebas que sirven.', { modo: 'toca', meta: [0, 2], paras: [['Mismo palo y mismo patio, a las 8 y a las 11'], ['Palo largo a las 8 y palo corto a las 12'], ['Un palo en un solo sitio, a cuatro horas distintas'], ['A las 9 en el patio y a las 4 sobre un techo inclinado']], pista: 'En cada prueba cuenta qué cambia además de la hora.' }, 'Sirven las que dejan igual el palo y el sitio, y solo cambian la hora.')]],
        'Más difícil: ir juntos no es causar': [['Paso a paso: predecir a ritmo parejo',
          xpMira('dibujo', '**Predecir** es calcular un dato que aún no se mide. Sirve si el cambio es **constante**: lo mismo cada vez.', { dib: tanque, v: { l: 15, k: 0, o: 0, r: '', s: '', u: '' }, alto: 188 }, [
            ['Un tanque tenía 15 litros cuando abrieron la llave.', {}],
            ['En los minutos 0, 1, 2 y 3 tenía 15, 19, 23 y 27 litros.', { k: 4, l: 27 }],
            ['Restas: sube 4, 4 y 4. Es constante; si fuera irregular, sería variable.', { r: 'sube 4 L cada minuto' }],
            ['Minuto 6: al comienzo súmale 6 veces 4. Primero 6 por 4, que es 24.', { s: '6 × 4 = 24', r: '¿y en el minuto 6?' }],
            ['Después 15 más 24: en el minuto 6 habrá 39 litros.', { l: 39, s: '15 + 24 = 39 L' }],
            ['El ritmo tiene límite: con 55 litros se llena y no sube más.', { o: 1, l: 55, r: 'tope: 55 L', s: '' }],
            ['En la estufa pasa igual: junto al mar, el agua hierve cerca de 100 °C y no se calienta más.', { r: 'el agua hierve', s: 'cerca de 100 °C', u: 'y ahí se queda' }],
          ], 'Ritmo parejo: al dato inicial súmale minutos × cambio por minuto. Y mira hasta dónde puede seguir.'),
          xpHaz('casillas', 'Una vela mide **18 cm** al encenderla y pierde **2 cm** cada hora.', { filas: [{ tex: 'altura a las 4 horas', r: '10 cm' }, { tex: 'se acaba a las', r: '9 horas' }], fichas: ['10 cm', '9 horas', '8 cm', '26 cm', '18 horas'], pista: 'Calcula cuánto pierde en 4 horas y réstalo. Para el final, mira cuántas veces caben 2 en 18.' }, 'En 4 horas pierde $4 \\times 2 = 8$ cm y quedan $18 - 8 = 10$. Dura $18 \\div 2 = 9$ horas.')],
        ['Paso a paso: ¿es proporcional?',
          xpMira('dibujo', 'Ya viste la relación **directa**: si una cantidad se **duplica**, la otra también. A eso se le llama ser **proporcional**.', { dib: botellas, v: { k: 0, r: '', q: '' }, alto: 186 }, [
            ['Una máquina llena botellas. Medimos cuántos segundos tarda.', { r: 'botellas y segundos' }],
            ['Llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s.', { k: 3 }],
            ['Doble de botellas, doble de tiempo: siempre son 2 s por botella.', { r: 'siempre 2 s por botella' }],
            ['Para 15 botellas: 15 es 5 veces 3, así que son 5 veces 6 s: 30 s.', { k: 4, r: '15 = 5 × 3, y 5 × 6 = 30 s' }],
            ['No sumes de a ojo: de 9 a 15 hay 6 botellas más, que piden 12 s más.', { q: '18 + 12 = 30 s' }],
            ['El tanque no era así: a los 3 min tenía 27 L y a los 6, 39 L, no el doble.', { r: 'el tanque no es proporcional' }],
          ], 'Si es proporcional, halla cuántas veces creció una cantidad y multiplica la otra por lo mismo.'),
          xpHaz('casillas', 'Una llave da **5 L en 2 minutos**, de forma proporcional.', { filas: [{ tex: 'tiempo para 20 L', r: '8 min' }, { tex: 'litros en 6 min', r: '15 L' }], fichas: ['8 min', '15 L', '17 min', '9 L', '24 min'], pista: 'Mira cuántas veces creció el dato que te dan y haz crecer el otro igual.' }, '20 L son 4 veces 5: $4 \\times 2 = 8$ min. 6 min son 3 veces 2: $3 \\times 5 = 15$ L.')],
        ['Errores al sacar conclusiones',
          xpMira('dibujo', 'Antes del examen, **tres errores** que se repiten al calcular y al concluir.', { dib: malBien([['8 cuadernos: 12 000', '4 × 6 000 = 24 000'], ['el tanque no se llena', 'vale hasta llenarse'], ['siempre pasa así', 'pasó en lo medido']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', {}],
            ['Error 1: sumar 6 000 una sola vez más y decir 12 000, sin mirar cuántas veces creció.', { f1: 1 }],
            ['8 es 4 veces 2: se paga 4 veces 6 000, o sea 24 000.', {}],
            ['Error 2: alargar una tendencia sin límite, como un tanque sin fondo.', { f2: 1 }],
            ['Error 3: decir «siempre» cuando solo se midieron unos casos.', { f3: 1 }],
          ], 'Revisa cuántas veces creció, hasta dónde vale la tendencia y qué se midió de verdad.'),
          xpHaz('hoja', 'Una impresora sacó **10** hojas en 30 s y **30** hojas en 90 s. Toca las **dos** conclusiones bien hechas.', { modo: 'toca', meta: [0, 2], paras: [['Para 20 hojas gastaría unos 60 s'], ['Dentro de diez años seguirá igual de rápida'], ['En lo medido, gastó 3 s por hoja'], ['Es rápida porque es nueva']], pista: 'Descarta lo que habla del futuro lejano o de una causa que nadie probó.' }, 'Son 3 s por hoja y $20 \\times 3 = 60$ s; los años y la causa no se midieron.')]],
      },
      practica: {
        'Desde cero: ¿influye o no influye?': ['indaga-barras-dicen'],
        'Paso a paso: leer dos series': ['indaga-pendulo-doble'],
        'Paso a paso: una prueba que aísla': ['indaga-secado-aisla'],
        'Más difícil: ir juntos no es causar': ['indaga-calor-detras'],
        'Paso a paso: predecir a ritmo parejo': ['indaga-carro-cuerda'],
        'Paso a paso: ¿es proporcional?': ['completa-solucion'],
        'Errores al sacar conclusiones': ['caza-error'],
      },
      cierre: 'Lee cada serie, compara cuántas veces cambió, concluye solo lo medido y revisa hasta dónde vale la tendencia.',
    });
  }
}
