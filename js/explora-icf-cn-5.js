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
