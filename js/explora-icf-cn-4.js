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
