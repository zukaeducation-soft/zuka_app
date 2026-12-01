// Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Las células se dibujan con sus partes que van apareciendo,
// los procesos como cajas y flechas y cada lección tiene una ilustración XLAB. Los «Tu turno» se hacen sobre la escena; solo la
// práctica del examen es A–D. Ejemplos propios, distintos de los de los ejercicios. Las piezas de dibujo (OGX) las usa también
// js/explora-det-icf-cn-organelos.js.
const OGX = (() => {
  const n = v => Math.round(v * 100) / 100;
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
  const aro = (x, y, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
  const via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');

  // Dónde está cada parte y a qué altura va su nombre, a la derecha.
  const NOMBRE = { par: 'pared', mem: 'membrana', cit: 'citoplasma', nuc: 'núcleo', mit: 'mitocondria', rib: 'ribosomas', vac: 'vacuola', clo: 'cloroplasto', adn: 'ADN', fla: 'flagelo' };
  const SITIO = {
    animal: { mem: [[150, 46], 40], rib: [[142, 76], 72], nuc: [[90, 96], 104], mit: [[130, 134], 136], cit: [[100, 164], 170] },
    vegetal: { par: [[160, 22], 22], mem: [[168, 36], 46], rib: [[140, 66], 70], vac: [[104, 92], 94], clo: [[150, 128], 118], nuc: [[60, 146], 142], cit: [[96, 168], 166], mit: [[116, 150], 190] },
    bacteria: { par: [[150, 55], 34], mem: [[158, 66], 62], adn: [[96, 100], 90], rib: [[144, 112], 118], cit: [[80, 124], 146], fla: [[190, 100], 174] },
  };
  const nombres = (v, K, tipo) => String(v.l || '').split(' ').filter(k => SITIO[tipo][k]).map(k => {
    const [[x, y], yl] = SITIO[tipo][k];
    return K.l(x, y, 212, yl, 'lm') + K.c(x, y, 3.5, 'fk') + K.t(218, yl + 4, NOMBRE[k], 's', 'start');
  }).join('');
  // v: par, mem, cit, nuc, mit, rib, vac, clo de 0 a 1 · l: partes con nombre · t: rótulo de abajo.
  const celula = (v, K) => K.f(v.cit, el(100, 104, 80, 72, 'fa')) + K.f(v.mem, aro(100, 104, 80, 72, 'la gr')) + K.f(v.nuc, nucleo(K, 88, 94, 27)) +
    K.f(v.mit, mito(K, 130, 134) + mito(K, 54, 132, 0.9)) + K.f(v.rib, ribos(K, [[142, 76], [152, 94], [56, 66], [48, 98], [110, 52]])) + nombres(v, K, 'animal') + (v.t ? K.t(100, 200, v.t, 's ta') : '');
  const vegetal = (v, K) => K.f(v.par, via('M34 22 H164 Q182 22 182 40 V166 Q182 184 164 184 H34 Q16 184 16 166 V40 Q16 22 34 22 Z', 'xl lg gr')) +
    K.f(v.cit, K.r(26, 32, 146, 142, 'fa', 14)) + K.f(v.mem, via('M40 32 H158 Q172 32 172 46 V160 Q172 174 158 174 H40 Q26 174 26 160 V46 Q26 32 40 32 Z', 'xl la')) +
    K.f(v.vac, el(92, 92, 44, 34, 'fc') + aro(92, 92, 44, 34, 'la')) + K.f(v.clo, cloro(K, 150, 128) + cloro(K, 146, 52) + cloro(K, 44, 122, 0.9)) +
    K.f(v.nuc, nucleo(K, 60, 150, 17)) + K.f(v.mit, mito(K, 116, 150, 0.85)) + K.f(v.rib, ribos(K, [[140, 66], [156, 90], [40, 62], [96, 46], [150, 156]])) + nombres(v, K, 'vegetal') + (v.t ? K.t(99, 204, v.t, 's ta') : '');
  const bacteria = (v, K) => K.f(v.par, K.r(22, 50, 168, 100, 'fn', 48) + via('M70 50 H142 Q190 50 190 100 Q190 150 142 150 H70 Q22 150 22 100 Q22 50 70 50 Z', 'xl lg gr')) +
    K.f(v.cit, K.r(30, 58, 152, 84, 'fa', 40)) + K.f(v.mem, K.r(30, 58, 152, 84, 'fn', 40) + via('M70 58 H142 Q182 58 182 100 Q182 142 142 142 H70 Q30 142 30 100 Q30 58 70 58 Z', 'xl la')) +
    K.f(v.adn, via('M66 92 C80 70 110 120 118 92 C128 66 96 72 98 100 C100 130 62 122 66 92 Z', 'xl lf')) + K.f(v.rib, ribos(K, [[52, 84], [140, 80], [144, 112], [124, 126], [60, 118], [158, 96]])) +
    K.f(v.fla, via('M190 100 q7 -16 3 -28 q-4 -14 6 -22', 'xl la gr')) + nombres(v, K, 'bacteria') + (v.t ? K.t(106, 196, v.t, 's ta') : '');

  // Cajas con texto y flechas que van apareciendo según v.k. caja: [x, y, ancho, texto, tono, turno, segundo renglón].
  const pasos = (cajas, flechas = []) => (v, K) => cajas.map(([x, y, w, t, tono, k, t2]) => K.f((v.k || 0) - k + 1,
    K.r(x - w / 2, y - (t2 ? 22 : 15), w, t2 ? 44 : 30, tono, 9) + K.t(x, y + (t2 ? -3 : 5), t, 's') + (t2 ? K.t(x, y + 15, t2, 's tm') : ''))).join('') +
    flechas.map(([a, b, c, d, cls, k]) => K.f((v.k || 0) - k + 1, K.ar(a, b, c, d, cls))).join('') + (v.t ? K.t(170, v.ty || 190, v.t, 's ta') : '');
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(8, y - 22, 162, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(174, y - 22, 162, 32, 'fo', 8) + K.t(255, y - 2, b, 's'));
    });
    return h;
  };
  return { n, el, aro, via, mito, cloro, nucleo, ribos, celula, vegetal, bacteria, pasos, malBien };
})();

{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const { el, aro, via, mito, cloro, nucleo, ribos, celula, vegetal, bacteria, pasos } = OGX;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));

  // =================================================================================================== 1 · las partes
  const CA = o => ({ cit: 0, mem: 0, nuc: 0, mit: 0, rib: 0, l: '', t: '', ...o });
  // Microscopio y lo que se ve por él: v.k 0 nada, 1 célula animal, 2 célula de planta.
  const ocular = (v, K) => {
    let s = X.microscopio(78, 168, 1.05) + `<path d="M96 52 L176 62 M96 64 L176 122" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>` +
      `<circle cx="236" cy="92" r="66" fill="#f6f3e8" stroke="#2f3539" stroke-width="6"/>`;
    if (Math.round(v.k) === 1) s += X.celula(232, 92, 44, 'animal');
    if (Math.round(v.k) === 2) s += X.celula(236, 92, 44, 'vegetal');
    if (v.r) s += X.rot(236, 182, v.r, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Dos células lado a lado: a la de la planta se le suman pared, vacuola y cloroplastos.
  const dos = (v, K) => {
    let h = el(82, 96, 62, 56, 'fa') + aro(82, 96, 62, 56, 'la gr') + nucleo(K, 74, 88, 18) + mito(K, 106, 122, 0.8) + mito(K, 52, 118, 0.7);
    h += K.r(194, 40, 126, 112, 'fa', 14) + aro(0, -99, 1, 1, 'la') + nucleo(K, 218, 132, 14) + mito(K, 266, 134, 0.7);
    h += K.f(v.p, K.r(188, 34, 138, 124, 'fn', 18) + via('M206 34 H308 Q326 34 326 52 V140 Q326 158 308 158 H206 Q188 158 188 140 V52 Q188 34 206 34 Z', 'xl lg gr'));
    h += K.f(v.v, el(246, 88, 32, 26, 'fc') + aro(246, 88, 32, 26, 'la'));
    h += K.f(v.c, cloro(K, 300, 110, 0.9) + cloro(K, 296, 58, 0.9) + cloro(K, 212, 62, 0.8));
    return h + K.t(82, 20, 'célula animal', 's') + K.t(257, 20, 'célula vegetal', 's to') + (v.t ? K.t(170, 188, v.t, 's ta') : '');
  };

  xpLec('icf-cn-organelos-1', [
    ['Membrana, citoplasma y núcleo',
      xpMira('dibujo', 'Casi todas las células de animales y plantas tienen **tres partes** básicas. Míralas aparecer una por una.', { dib: celula, v: CA({}), alto: 210 }, [
        ['La membrana es una capa muy fina que envuelve toda la célula.', { mem: 1, l: 'mem' }],
        ['Funciona como una portería: deja pasar unas sustancias y frena otras.', { l: 'mem', t: 'controla el paso' }],
        ['Dentro está el citoplasma: un relleno gelatinoso, casi todo agua.', { cit: 1, l: 'mem cit', t: 'ahí ocurren reacciones' }],
        ['El núcleo es una bolsa redonda que guarda casi todo el ADN.', { nuc: 1, l: 'mem cit nuc', t: 'las instrucciones' }],
        ['ADN es la molécula que lleva las instrucciones para construir y mantener la célula.', { l: 'mem cit nuc', t: 'ADN: instrucciones' }],
      ], 'Membrana envuelve, citoplasma rellena y núcleo guarda casi todo el ADN.'),
      xpHaz('hoja', 'Pon al margen el nombre de cada parte.', { modo: 'margen', rotulos: ['membrana', 'citoplasma', 'núcleo'], meta: [2, 0, 1], paras: [['La esfera con las instrucciones'], ['El borde que decide quién pasa'], ['El gel que llena el interior']], pista: 'Una está por fuera, otra rellena y otra guarda instrucciones.' }, 'El ADN va en el núcleo, el borde es la membrana y el relleno es el citoplasma.')],
    ['Organelos con oficio',
      xpMira('dibujo', 'Dentro del citoplasma hay **organelos**: partes pequeñas, cada una con su propio oficio.', { dib: celula, v: CA({ cit: 1, mem: 1, nuc: 1 }), alto: 210 }, [
        ['Organelo quiere decir pequeño órgano: una parte que hace una tarea.', { t: 'cada uno, su oficio' }],
        ['Las mitocondrias sacan del alimento energía que la célula puede usar.', { mit: 1, l: 'mit', t: 'energía útil' }],
        ['Los ribosomas son puntitos que arman las proteínas, como una máquina de ensamblar.', { rib: 1, l: 'mit rib', t: 'fabrican proteínas' }],
        ['Los ribosomas no tienen membrana, y por eso muchos libros los llaman estructuras.', { l: 'mit rib', t: 'en casi toda célula' }],
        ['El núcleo, con su ADN, da las instrucciones que los ribosomas siguen.', { l: 'nuc mit rib', t: 'trabajan en equipo' }],
      ], 'Mitocondrias: energía útil. Ribosomas: proteínas. Núcleo: instrucciones.'),
      xpHaz('fichas', 'Pon quién hace cada oficio en la célula.', { slots: fila('proteínas', 'energía útil'), fichas: ['ribosomas', 'mitocondrias', 'membrana'], meta: ['ribosomas', 'mitocondrias'], alto: 96, pista: 'Unos son puntitos que arman; los otros tienen pliegues por dentro.' }, 'Los ribosomas arman proteínas y las mitocondrias entregan energía útil.')],
    ['Animal y vegetal',
      xpMira('dibujo', 'La célula de una **planta** tiene lo mismo que la animal y, además, **tres cosas** propias.', { dib: dos, v: { p: 0, v: 0, c: 0, t: '' }, alto: 200 }, [
        ['Las dos tienen membrana, citoplasma, núcleo, mitocondrias y ribosomas.', { t: 'en común' }],
        ['La vegetal suma una pared firme por fuera de la membrana: le da forma.', { p: 1, t: '1 · pared' }],
        ['Suma una vacuola grande: una bolsa de agua que la mantiene firme.', { v: 1, t: '2 · vacuola grande' }],
        ['Y en sus partes verdes tiene cloroplastos, que usan la luz para hacer azúcar.', { c: 1, t: '3 · cloroplastos' }],
        ['Por eso un tallo se sostiene sin huesos: pared y agua lo mantienen derecho.', { t: 'se sostiene' }],
      ], 'La vegetal añade pared, vacuola grande y, en lo verde, cloroplastos.'),
      xpHaz('hoja', 'Toca lo que tiene la célula de una **hoja** y **no** la célula de tu piel.', { modo: 'toca', meta: [0, 2], paras: [['Pared firme'], ['Membrana'], ['Cloroplastos'], ['Mitocondrias']], pista: 'Descarta lo que tienen las dos clases de célula.' }, 'La pared y los cloroplastos son de la hoja; membrana y mitocondrias están en las dos.')],
    ['La bacteria: sin núcleo',
      xpMira('dibujo', 'Una **bacteria** es un ser vivo de **una sola célula**, mucho más pequeña y sencilla.', { dib: bacteria, v: { par: 0, cit: 0, mem: 0, adn: 0, rib: 0, fla: 0, l: '', t: '' }, alto: 204 }, [
        ['También tiene membrana y citoplasma, y casi siempre una pared por fuera.', { mem: 1, cit: 1, par: 1, l: 'par mem cit' }],
        ['Su ADN no está encerrado: flota en una zona del citoplasma.', { adn: 1, l: 'mem adn', t: 'sin núcleo' }],
        ['Tiene ribosomas, porque necesita fabricar proteínas como todas.', { rib: 1, l: 'adn rib' }],
        ['No tiene mitocondrias ni cloroplastos. Algunas nadan con una cola, el flagelo.', { fla: 1, l: 'adn rib fla' }],
        ['A las células sin núcleo se les llama procariotas; a las que sí lo tienen, eucariotas.', { l: 'adn', t: 'procariota: sin núcleo' }],
      ], 'Bacteria: célula procariota, sin núcleo ni mitocondrias, con ADN en el citoplasma.'),
      xpHaz('fichas', 'Pon el nombre de cada clase de célula.', { slots: fila('con núcleo', 'sin núcleo'), fichas: ['eucariota', 'procariota', 'organelo'], meta: ['eucariota', 'procariota'], alto: 96, pista: 'La bacteria es de las que no tienen núcleo y su nombre empieza por «pro».' }, 'Con núcleo: eucariota. Sin núcleo: procariota.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Tres muestras: una con núcleo y **sin** pared, otra con pared y cloroplastos y otra **sin** núcleo. Pon de qué es cada una.', { slots: fila('muestra 1', 'muestra 2', 'muestra 3'), fichas: ['animal', 'planta', 'bacteria', 'virus'], meta: ['animal', 'planta', 'bacteria'], alto: 96, pista: 'Mira primero cuál no tiene núcleo y cuál tiene partes verdes.' }, 'Sin pared: animal. Con cloroplastos: planta. Sin núcleo: bacteria.')],
  ], 'La célula tiene partes con oficios, y según cuáles tenga se sabe de qué clase es.');

  xpAmplia('icf-cn-organelos-1', {
    conecta: 'icf-cn-celula-3',
    desde: [
      ['Desde cero: la célula por el microscopio',
        xpMira('dibujo', 'Un **microscopio** es un aparato con lentes que **agranda** lo diminuto. Con él se ven las células.', { dib: ocular, v: { k: 0, r: '' }, alto: 200 }, [
          ['Ya viste que el ADN de una célula lleva las recetas. Ahora miremos la célula entera.', { k: 0 }],
          ['A simple vista, la piel de tu mejilla se ve lisa y sin divisiones.', { k: 0, r: 'a simple vista' }],
          ['Al microscopio aparecen unidades separadas: esta es una célula animal.', { k: 1, r: 'célula animal' }],
          ['En una hoja se ven otras, con forma más de caja: son células vegetales.', { k: 2, r: 'célula vegetal' }],
          ['Cada una está viva: toma sustancias, gasta energía y puede dar origen a otras.', { k: 2, r: 'unidad viva' }],
        ], 'La célula es la unidad más pequeña que está viva; el microscopio permite verla.'),
        xpHaz('hoja', 'Toca las frases **ciertas** sobre las células.', { modo: 'toca', meta: [0, 2], paras: [['Una célula está viva'], ['Solo los animales tienen células'], ['Casi todas necesitan microscopio para verse'], ['Una piedra está hecha de células']], pista: 'Piensa qué seres están hechos de células y qué tan grandes son.' }, 'Las células están vivas y casi todas son diminutas.')],
    ],
    despues: [
      ['Más difícil: células que se salen de la regla',
        xpMira('dibujo', 'No todas las células tienen todo. Cada una conserva lo que sirve para **su trabajo**.', { dib: pasos([
          [80, 40, 140, 'glóbulo rojo', 'ff', 1, 'sin núcleo al madurar'], [260, 40, 140, 'célula de raíz', 'fg', 2, 'sin cloroplastos'],
          [80, 116, 140, 'hongo', 'fa', 3, 'no hace fotosíntesis'], [260, 116, 140, 'virus', 'fc', 4, 'no es una célula']]), v: { k: 0, t: '', ty: 172 }, alto: 184 }, [
          ['El glóbulo rojo de las personas pierde su núcleo al madurar: así carga más oxígeno.', { k: 1 }],
          ['La célula de una raíz es vegetal, pero no tiene cloroplastos: bajo tierra no hay luz.', { k: 2 }],
          ['Los hongos tienen núcleo y pared, pero no cloroplastos: no hacen fotosíntesis.', { k: 3 }],
          ['Un virus no tiene membrana propia de célula ni ribosomas: solo se copia dentro de otra.', { k: 4 }],
          ['Por eso, ante un caso nuevo, mira qué partes tiene y para qué le sirven.', { t: 'mira las partes y su oficio' }],
        ], 'Una célula puede carecer de una parte si su trabajo no la necesita.'),
        xpHaz('fichas', 'Pon qué le **falta** a cada célula.', { slots: fila('de raíz', 'glóbulo rojo'), fichas: ['cloroplastos', 'núcleo', 'membrana'], meta: ['cloroplastos', 'núcleo'], alto: 96, pista: 'Una vive a oscuras y la otra deja espacio para llevar oxígeno.' }, 'La raíz no tiene cloroplastos y el glóbulo rojo maduro no tiene núcleo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen describen lo que se ve al microscopio y preguntan **de qué ser vivo** puede venir.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Se ven células sin núcleo, con pared y ribosomas. Provienen de:'], ['un perro'], ['una planta'], ['una bacteria'], ['un hongo']] }, [
        ['La pista más fuerte es que no hay núcleo.', { luz: [0] }],
        ['El perro y el hongo tienen células con núcleo: quedan fuera.', { luz: [1, 4], nota: { 1: 'con núcleo', 4: 'con núcleo' } }],
        ['La planta tiene pared, pero también núcleo.', { luz: [2], nota: { 2: 'con núcleo' } }],
        ['Solo la bacteria no tiene núcleo. La C es correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Busca primero la característica que descarta más opciones.'),
      xpHaz('hoja', 'Se ven células con núcleo y sin pared ni cloroplastos. Provienen de:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['una hoja de lechuga'], ['el hígado de una vaca'], ['una bacteria del suelo'], ['el tallo de un frijol']], pista: 'Con núcleo descartas una opción; sin pared descartas las plantas.' }, 'Núcleo sin pared ni cloroplastos: una célula animal.')],
    cierre: 'Membrana y citoplasma en toda célula; ADN en casi todas; núcleo en las eucariotas; cada organelo, su oficio.',
  });

  // =============================================================================================== 2 · respiración celular
  // Lo que entra y sale de la célula en la respiración: v.k cuántas cajas van.
  const RESP = pasos([[70, 36, 108, 'glucosa', 'fg', 1], [70, 86, 108, 'oxígeno', 'fa', 2], [270, 36, 108, 'CO₂', 'fc', 4], [270, 86, 108, 'agua', 'fv', 5], [170, 140, 150, 'energía útil', 'fo', 6]],
    [[126, 42, 150, 54, 'la gr', 1], [126, 82, 150, 70, 'la gr', 2], [192, 54, 214, 42, 'lg gr', 4], [192, 70, 214, 82, 'lg gr', 5], [170, 90, 170, 122, 'lo gr', 6]]);
  const resp = (v, K) => K.f((v.k || 0) - 2, K.c(170, 62, 24, 'ff') + K.t(170, 67, 'célula', 's')) + RESP(v, K);
  // Una mitocondria por dentro y las moneditas de energía (ATP) que salen.
  const dentro = (v, K) => {
    let h = el(104, 84, 86, 52, 'ff') + aro(104, 84, 86, 52, 'lf gr') + K.pl([[36, 84], [52, 52], [70, 116], [90, 48], [110, 120], [130, 52], [150, 114], [168, 80]], 'lf');
    h += K.t(104, 156, 'mitocondria', 's tf') + K.f(v.a, K.ar(2, 36, 36, 56, 'la gr') + K.t(26, 20, 'oxígeno', 's ta')) + K.f(v.b, K.t(30, 180, 'glucosa ya partida', 's tg', 'start') + K.ar(34, 164, 50, 126, 'lg gr'));
    for (let i = 0; i < 6; i++) h += K.f((v.n || 0) - i, K.c(234 + (i % 2) * 44, 40 + Math.floor(i / 2) * 42, 17, 'fo') + K.t(234 + (i % 2) * 44, 44 + Math.floor(i / 2) * 42, 'ATP', 's'));
    return h + K.f(v.n, K.t(256, 180, 'energía en moléculas', 's to'));
  };
  // Una persona que va del reposo a la carrera: v.e de 0 a 1.
  const correr = (v, K) => {
    const e = v.e || 0, x = 66 + 70 * e;
    const s = X.persona(x, 150, 1 + 0.05 * e, '#c8553d') + X.cronometro(280, 60, 24, v.r || '00:00') + X.rot(262, 112, `aire: ${Math.round(12 + 28 * e)} veces/min`, 'oscuro') +
      X.rot(104, 24, e < 0.2 ? 'en reposo' : e < 0.7 ? 'caminando rápido' : 'corriendo', 'claro');
    return X.foto(s, 186, 'campo');
  };

  xpLec('icf-cn-organelos-2', [
    ['La respiración celular',
      xpMira('dibujo', 'La **respiración celular** es la reacción con la que la célula saca energía de su alimento usando oxígeno.', { dib: resp, v: { k: 0, t: '', ty: 176 }, alto: 190 }, [
        ['Entra glucosa, el azúcar que viene de la comida.', { k: 1 }],
        ['Entra oxígeno, el gas que tomas del aire.', { k: 2 }],
        ['Dentro de la célula, los átomos se reorganizan paso a paso.', { k: 3 }],
        ['Sale dióxido de carbono, que se escribe CO₂, y sale agua.', { k: 5 }],
        ['Y se libera energía: una parte la aprovecha la célula y otra se vuelve calor.', { k: 6 }],
      ], 'Glucosa y oxígeno entran; CO₂, agua y energía salen.'),
      xpHaz('hoja', 'Pon al margen si cada sustancia **entra** o **sale** de la respiración.', { modo: 'margen', rotulos: ['la célula la gasta', 'sale como producto'], meta: [1, 0, 1, 0], paras: [['Dióxido de carbono'], ['Oxígeno'], ['Agua'], ['Glucosa']], pista: 'La célula gasta su azúcar y el gas que respiras; lo demás resulta.' }, 'Se gastan glucosa y oxígeno; salen CO₂ y agua.')],
    ['La mitocondria y el ATP',
      xpMira('dibujo', 'La mayor parte de la respiración ocurre en las **mitocondrias**. Allí la energía se guarda en **ATP**.', { dib: dentro, v: { a: 0, b: 0, n: 0 }, alto: 190 }, [
        ['La respiración empieza en el citoplasma, donde la glucosa se parte en dos.', { b: 1 }],
        ['Esos pedazos entran a la mitocondria, y allí se usa el oxígeno.', { a: 1 }],
        ['Los pliegues de adentro dan mucha superficie para hacer reacciones.', {}],
        ['La energía queda guardada en moléculas pequeñas llamadas ATP.', { n: 3 }],
        ['El ATP es como monedas: la célula las gasta para moverse, construir y transportar.', { n: 6 }],
      ], 'En la mitocondria se usa el oxígeno y se carga ATP, la energía que la célula gasta.'),
      xpHaz('fichas', 'Completa la idea de la energía.', { slots: fila('se hace en', 'se guarda como'), fichas: ['mitocondria', 'ATP', 'núcleo', 'agua'], meta: ['mitocondria', 'ATP'], alto: 96, pista: 'El primero es un organelo con pliegues; el segundo, una molécula con tres letras.' }, 'La mayor parte ocurre en la mitocondria y la energía queda como ATP.')],
    ['Más esfuerzo, más respiración',
      xpMira('dibujo', 'Cuando te mueves más, tus músculos gastan más ATP y por eso **respiran** más.', { dib: correr, v: { e: 0, r: '' }, alto: 186 }, [
        ['En reposo, el cuerpo respira despacio: gasta poca energía.', { e: 0 }],
        ['Al caminar rápido, los músculos necesitan más ATP.', { e: 0.45, r: '02:00' }],
        ['Para hacerlo piden más glucosa y más oxígeno.', { e: 0.45, r: '02:00' }],
        ['Al correr, respiras y late tu corazón más rápido para llevar el oxígeno.', { e: 1, r: '05:00' }],
        ['También sale más CO₂ y sientes calor: parte de la energía se libera así.', { e: 1, r: '05:00' }],
      ], 'A más actividad, más oxígeno y glucosa gastados, más CO₂ y más calor.'),
      xpHaz('hoja', 'Un ciclista acelera. Toca lo que **aumenta** en sus piernas.', { modo: 'toca', meta: [0, 1, 3], paras: [['El oxígeno que gastan'], ['El CO₂ que producen'], ['La cantidad de núcleos'], ['El calor que liberan']], pista: 'Piensa en la reacción: más trabajo es más reacción.' }, 'Gastan más oxígeno, sacan más CO₂ y sueltan más calor.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una lombriz en un frasco cerrado: pon qué gas **baja** y qué gas **sube** en el aire del frasco.', { slots: fila('baja', 'sube'), fichas: ['oxígeno', 'CO₂', 'glucosa'], meta: ['oxígeno', 'CO₂'], alto: 96, pista: 'La lombriz respira: uno lo gasta y el otro lo suelta.' }, 'Baja el oxígeno y sube el dióxido de carbono.')],
  ], 'La respiración celular convierte glucosa y oxígeno en CO₂, agua y energía útil.');

  xpAmplia('icf-cn-organelos-2', {
    conecta: 'icf-cn-organelos-1',
    desde: [
      ['Desde cero: glucosa y oxígeno',
        xpMira('dibujo', 'Antes de la reacción, los dos ingredientes: la **glucosa** y el **oxígeno**.', { dib: pasos([
          [90, 40, 150, 'pan, arroz, fruta', 'fg', 1], [250, 40, 130, 'aire', 'fa', 3], [90, 112, 130, 'glucosa', 'fg', 2, 'un azúcar: C₆H₁₂O₆'], [250, 112, 130, 'oxígeno', 'fa', 4, 'un gas: O₂']],
        [[90, 58, 90, 88, 'lg gr', 2], [250, 58, 250, 88, 'la gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['Recuerda las partes de la célula: ahora veremos qué hace en las mitocondrias.', { k: 0 }],
          ['De alimentos como el pan o la fruta el cuerpo obtiene azúcares.', { k: 1 }],
          ['El más usado es la glucosa. Su fórmula dice 6 carbonos, 12 hidrógenos y 6 oxígenos.', { k: 2 }],
          ['El otro ingrediente está en el aire que inhalas.', { k: 3 }],
          ['Es el oxígeno, O₂: dos átomos de oxígeno unidos.', { k: 4, t: 'los dos llegan por la sangre' }],
        ], 'Glucosa: el azúcar que sale de la comida. Oxígeno: el gas que llega con el aire.'),
        xpHaz('fichas', 'Pon de dónde sale cada ingrediente.', { slots: fila('glucosa', 'oxígeno'), fichas: ['comida', 'aire', 'huesos'], meta: ['comida', 'aire'], alto: 96, pista: 'Uno se come y el otro se inhala.' }, 'La glucosa viene de la comida y el oxígeno del aire.')],
    ],
    despues: [
      ['Más difícil: contar moléculas',
        xpMira('dibujo', 'La reacción tiene una **receta fija**: por cada glucosa van **seis** de cada una de las otras.', { dib: pasos([
          [60, 40, 92, '1 glucosa', 'fg', 1], [170, 40, 106, '6 de oxígeno', 'fa', 2], [100, 130, 92, '6 de CO₂', 'fc', 3], [240, 130, 92, '6 de agua', 'fv', 4]],
        [[170, 62, 170, 104, 'la gr', 3]]), v: { k: 0, t: '', ty: 178 }, alto: 190 }, [
          ['Con una glucosa se empieza.', { k: 1 }],
          ['La acompañan seis moléculas de oxígeno.', { k: 2 }],
          ['De la reacción salen seis moléculas de dióxido de carbono.', { k: 3 }],
          ['Y salen seis moléculas de agua.', { k: 4 }],
          ['Con varias glucosas, cada seis se repite: con 5 glucosas son 30 de cada una.', { t: '5 glucosas: 5 × 6 = 30' }],
        ], 'C₆H₁₂O₆ + 6 O₂ da 6 CO₂ + 6 H₂O + energía: la regla del seis.'),
        xpHaz('casillas', 'Usa la regla del seis y completa.', { filas: [{ tex: 'Oxígeno, 4 glucosas', r: '24' }, { tex: 'CO₂, 7 glucosas', r: '42' }], fichas: ['24', '42', '10', '13', '36'], pista: 'Multiplica seis por el número de glucosas.' }, '$4 \\cdot 6 = 24$ y $7 \\cdot 6 = 42$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen suelen **medir un gas** en un experimento y preguntar qué proceso lo explica.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['En un frasco con grillos baja el oxígeno. La mejor explicación es:'], ['los grillos fabrican oxígeno'], ['los grillos hacen respiración celular'], ['el frasco absorbe el gas'], ['los grillos hacen fotosíntesis']] }, [
        ['El dato es que el oxígeno disminuye.', { luz: [0] }],
        ['Si lo fabricaran, subiría; la A dice lo contrario del dato.', { luz: [1], nota: { 1: 'al revés' } }],
        ['El vidrio no gasta oxígeno y los animales no hacen fotosíntesis.', { luz: [3, 4], nota: { 3: 'sin razón', 4: 'no pueden' } }],
        ['Sus células gastan oxígeno al respirar. La B es correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Relaciona el gas que cambia con el proceso que lo gasta o lo produce.'),
      xpHaz('hoja', 'Una levadura en agua con azúcar produce burbujas de un gas. Lo más probable es que sea:', { modo: 'toca', letras: ABCD, meta: [0], paras: [['CO₂ que sueltan sus células'], ['oxígeno de su fotosíntesis'], ['nitrógeno que sale del azúcar'], ['aire que fabrica el vaso']], pista: 'La levadura es un hongo: no hace fotosíntesis.' }, 'La levadura gasta azúcar y suelta CO₂.')],
    cierre: 'Toda célula viva gasta glucosa para cargar ATP; con oxígeno, deja CO₂ y agua.',
  });

  // ====================================================================================================== 3 · fotosíntesis
  const hoja = (K, x, y, w, ang = 0, cls = 'fo') => `<g transform="rotate(${ang} ${x} ${y})">${via(`M${x} ${y} C${x + w * 0.25} ${y - w * 0.36} ${x + w * 0.75} ${y - w * 0.36} ${x + w} ${y} C${x + w * 0.75} ${y + w * 0.36} ${x + w * 0.25} ${y + w * 0.36} ${x} ${y} Z`, `xf ${cls}`)}${K.l(x + 4, y, x + w - 6, y, 'lo')}</g>`;
  // La receta sobre una hoja: v.l luz, v.c CO₂, v.a agua, v.g glucosa, v.o oxígeno.
  const receta = (v, K) => {
    let h = hoja(K, 90, 96, 160, 0) + K.l(30, 150, 92, 98, 'lo gr');
    h += K.f(v.l, K.c(170, 18, 11, 'fG') + K.ar(170, 32, 170, 60, 'lg gr') + K.t(190, 22, 'luz', 's tg', 'start'));
    h += K.f(v.c, K.ar(54, 40, 104, 70, 'la gr') + K.t(46, 32, 'CO₂', 's ta'));
    h += K.f(v.a, K.ar(24, 176, 56, 140, 'la gr') + K.t(14, 194, 'agua', 's ta', 'start'));
    h += K.f(v.g, K.r(176, 160, 96, 28, 'fg', 9) + K.t(224, 179, 'glucosa', 's') + K.ar(180, 128, 204, 156, 'lg gr'));
    h += K.f(v.o, K.ar(236, 70, 286, 40, 'lg gr') + K.t(296, 32, 'oxígeno', 's tg'));
    return h + (v.t ? K.t(170, 212, v.t, 's ta') : '');
  };
  // El cloroplasto con sus pilas verdes donde está la clorofila.
  const cp = (v, K) => {
    let h = el(150, 90, 120, 58, 'fo') + aro(150, 90, 120, 58, 'lo gr');
    for (let i = 0; i < 4; i++) h += K.f(v.p, [0, 1, 2, 3].map(j => K.r(66 + i * 46, 68 + j * 12, 30, 8, 'fo', 4)).join(''));
    h += K.f(v.luz, K.ar(28, 16, 66, 54, 'lg gr') + K.t(30, 14, 'luz', 's tg'));
    h += K.f(v.cl, K.l(228, 74, 282, 42, 'lm') + K.t(280, 34, 'clorofila', 's to'));
    h += K.f(v.g, K.ar(230, 140, 286, 168, 'lg gr') + K.t(290, 186, 'azúcar', 's tg'));
    return h + K.t(120, 172, 'cloroplasto', 's to') + (v.t ? K.t(170, 202, v.t, 's ta') : '');
  };
  // Una planta con su lámpara: v.d distancia (0 cerca, 1 lejos), v.b burbujas.
  const luzPlanta = (v, K) => {
    const d = v.d || 0, lx = 36 + 70 * d;
    let s = X.vaso(244, 162, 96, 112, 0.8, 'agua') + `<path d="M244 156 q-8 -30 6 -62" stroke="#2f7d2a" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="${232 + (i % 2) * 26}" cy="${148 - i * 12}" rx="13" ry="5" transform="rotate(${i % 2 ? -25 : 25} ${232 + (i % 2) * 26} ${148 - i * 12})" fill="url(#xlb-hoja)"/>`;
    for (let i = 0; i < Math.round(v.b || 0); i++) s += `<circle cx="${226 + (i * 17) % 40}" cy="${64 + (i * 23) % 60}" r="2.4" fill="none" stroke="#ffffff" stroke-width="1.1"/>`;
    s += X.lampara(lx, 166, 1) + X.rot(170, 22, v.r || 'planta de agua', 'oscuro');
    return X.foto(s, 196, 'lab');
  };

  xpLec('icf-cn-organelos-3', [
    ['La receta de la fotosíntesis',
      xpMira('dibujo', 'La **fotosíntesis** es la reacción con la que la planta **fabrica su alimento** usando luz.', { dib: receta, v: { l: 0, c: 0, a: 0, g: 0, o: 0, t: '' }, alto: 222 }, [
        ['La hoja recibe luz, del sol o de una lámpara.', { l: 1 }],
        ['Toma del aire dióxido de carbono, CO₂.', { c: 1 }],
        ['Recibe agua, que sube desde la raíz por el tallo.', { a: 1 }],
        ['Con la energía de la luz une esos átomos y forma glucosa, un azúcar.', { g: 1, t: 'su energía queda guardada' }],
        ['Y libera oxígeno al aire.', { o: 1, t: 'CO₂ + agua + luz → glucosa + oxígeno' }],
      ], 'CO₂ y agua, con la energía de la luz, dan glucosa y oxígeno.'),
      xpHaz('fichas', 'Pon lo que **entra** y lo que **sale**.', { slots: fila('entra gas', 'sale gas'), fichas: ['CO₂', 'oxígeno', 'helio'], meta: ['CO₂', 'oxígeno'], alto: 96, pista: 'Es al revés de lo que haces al respirar.' }, 'Entra dióxido de carbono y sale oxígeno.')],
    ['El cloroplasto y la clorofila',
      xpMira('dibujo', 'La fotosíntesis ocurre en los **cloroplastos**, gracias a un pigmento verde: la **clorofila**.', { dib: cp, v: { p: 0, luz: 0, cl: 0, g: 0, t: '' }, alto: 212 }, [
        ['Un cloroplasto es un organelo con membranas apiladas por dentro.', { p: 1 }],
        ['En esas pilas está la clorofila, un pigmento: una sustancia que da color.', { cl: 1, t: 'pigmento verde' }],
        ['La clorofila capta la energía de la luz, sobre todo roja y azul.', { luz: 1 }],
        ['La luz verde la refleja más, y por eso vemos verdes las hojas.', { t: 'refleja el verde' }],
        ['Con esa energía el cloroplasto fabrica el azúcar.', { g: 1, t: 'aquí se hace el azúcar' }],
      ], 'La clorofila del cloroplasto capta la luz y con esa energía se fabrica azúcar.'),
      xpHaz('hoja', 'Toca las frases **ciertas**.', { modo: 'toca', meta: [1, 3], paras: [['La clorofila está en el núcleo'], ['La clorofila capta la luz'], ['Los animales tienen cloroplastos'], ['El cloroplasto fabrica azúcar']], pista: 'Recuerda dónde está el pigmento verde y quién lo tiene.' }, 'La clorofila está en el cloroplasto, capta luz y allí se fabrica azúcar.')],
    ['La luz marca el ritmo',
      xpMira('dibujo', 'Mientras más **luz** recibe una planta, más rápido hace fotosíntesis, **hasta cierto punto**.', { dib: luzPlanta, v: { d: 1, b: 1, r: '' }, alto: 196 }, [
        ['Una planta de agua suelta burbujas de oxígeno: se pueden contar.', { d: 1, b: 2 }],
        ['Con la lámpara lejos llega poca luz y salen pocas burbujas.', { d: 1, b: 3, r: 'lejos: pocas' }],
        ['Al acercarla llega más luz y salen más burbujas.', { d: 0.4, b: 8, r: 'más cerca: más' }],
        ['Muy cerca ya no sube mucho: otra cosa, como el CO₂, empieza a faltar.', { d: 0, b: 9, r: 'hasta un tope' }],
        ['Para saber si fue la luz, solo se cambia la distancia y se deja igual lo demás.', { d: 0, b: 9, r: 'control: lo demás igual' }],
      ], 'Más luz, más fotosíntesis, hasta que otro factor la limita.'),
      xpHaz('fichas', 'Con la misma planta, pon las burbujas de cada montaje.', { slots: fila('lámpara cerca', 'lámpara lejos'), fichas: ['40', '8', '0'], meta: ['40', '8'], alto: 96, pista: 'Con la lámpara encendida siempre llega algo de luz.' }, 'Cerca salen más: 40; lejos, menos: 8.')],
    ['De día y de noche',
      xpMira('dibujo', 'La planta **respira siempre** y hace **fotosíntesis solo con luz**.', { dib: pasos([
        [90, 34, 150, 'de día con sol', 'fg', 1], [250, 34, 150, 'de noche', 'fc', 3], [90, 90, 150, 'fotosíntesis', 'fo', 2, 'y respiración'], [250, 90, 150, 'respiración', 'ff', 4, 'sin fotosíntesis'],
        [90, 148, 150, 'sale oxígeno', 'fa', 5, 'en total'], [250, 148, 150, 'sale CO₂', 'fa', 6, 'en total']]), v: { k: 0, t: '', ty: 192 }, alto: 204 }, [
        ['De día, con buena luz, ocurren los dos procesos al tiempo.', { k: 2 }],
        ['De noche no hay luz: la fotosíntesis se detiene.', { k: 3 }],
        ['La respiración continúa, porque las células siguen gastando energía.', { k: 4 }],
        ['Con mucho sol la fotosíntesis va más rápido: en total sale oxígeno.', { k: 5 }],
        ['A oscuras solo respira: toma oxígeno y suelta CO₂.', { k: 6 }],
      ], 'Respiración: todo el día. Fotosíntesis: solo con luz.'),
      xpHaz('hoja', 'Pon al margen qué ocurre en la mata.', { modo: 'margen', rotulos: ['solo respiración', 'los dos procesos'], meta: [1, 0], paras: [['A mediodía, al sol'], ['A las dos de la madrugada']], pista: 'Uno de los dos procesos necesita luz.' }, 'Con sol ocurren los dos; a oscuras, solo respira.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una pecera con plantas, al sol hay burbujas y a oscuras no. Pon qué gas forma las burbujas y qué las hace posibles.', { slots: fila('gas', 'necesita'), fichas: ['oxígeno', 'luz', 'CO₂', 'sal'], meta: ['oxígeno', 'luz'], alto: 96, pista: 'Piensa en el producto gaseoso de la fotosíntesis.' }, 'Las burbujas son oxígeno de la fotosíntesis, que necesita luz.')],
  ], 'La fotosíntesis usa luz, agua y CO₂ para fabricar azúcar y liberar oxígeno.');

  xpAmplia('icf-cn-organelos-3', {
    conecta: 'icf-cn-organelos-2',
    desde: [
      ['Desde cero: lo que entra a la planta',
        xpMira('dibujo', 'Una planta toma cosas por **dos puertas**: las **hojas** y las **raíces**.', { dib: receta, v: { l: 0, c: 0, a: 0, g: 0, o: 0, t: '' }, alto: 222 }, [
          ['En la respiración viste células que gastan azúcar. Ahora veremos quién lo fabrica.', {}],
          ['Las raíces absorben agua del suelo, con sales minerales disueltas.', { a: 1, t: 'raíz: agua y sales' }],
          ['En las hojas hay poros diminutos llamados estomas.', { c: 1, t: 'estomas: poros' }],
          ['Por los estomas entra el CO₂ del aire.', { c: 1, t: 'CO₂ entra por la hoja' }],
          ['Y la hoja, plana y delgada, recibe mucha luz.', { l: 1, t: 'la hoja capta la luz' }],
        ], 'Raíz: agua y sales. Hoja: CO₂ por los estomas, y luz.'),
        xpHaz('fichas', 'Pon por dónde entra cada cosa.', { slots: fila('el agua', 'el CO₂'), fichas: ['raíz', 'hoja', 'flor'], meta: ['raíz', 'hoja'], alto: 96, pista: 'Una está en el suelo y la otra en el aire.' }, 'El agua entra por la raíz y el CO₂ por la hoja.')],
    ],
    despues: [
      ['Más difícil: un ciclo con la respiración',
        xpMira('dibujo', 'Fotosíntesis y respiración forman un **ciclo**: lo que sale de una entra en la otra.', { dib: pasos([
          [170, 26, 170, 'fotosíntesis', 'fo', 1, 'en el cloroplasto'], [170, 154, 170, 'respiración', 'ff', 3, 'en la mitocondria'], [48, 90, 92, 'azúcar', 'fg', 2, 'y oxígeno'], [292, 90, 92, 'CO₂', 'fa', 4, 'y agua']],
        [[86, 30, 56, 66, 'lg gr', 2], [56, 114, 86, 148, 'lg gr', 3], [254, 148, 284, 114, 'la gr', 4], [284, 66, 254, 30, 'la gr', 5]]), v: { k: 0, t: '', ty: 194 }, alto: 206 }, [
          ['La fotosíntesis ocurre en el cloroplasto.', { k: 1 }],
          ['Sus productos son glucosa y oxígeno.', { k: 2 }],
          ['La respiración los gasta en la mitocondria.', { k: 3 }],
          ['De ella salen dióxido de carbono y agua.', { k: 4 }],
          ['La planta puede usarlos otra vez en la fotosíntesis. La luz pone la energía.', { k: 5, t: 'la luz mantiene el ciclo' }],
        ], 'Los productos de un proceso son los ingredientes del otro; la energía entra como luz.'),
        xpHaz('fichas', 'Pon lo que fabrica cada organelo para el otro.', { slots: fila('cloroplasto', 'mitocondria'), fichas: ['oxígeno', 'CO₂', 'luz'], meta: ['oxígeno', 'CO₂'], alto: 96, pista: 'El gas que respiras sale de uno; el que exhalas, del otro.' }, 'El cloroplasto entrega oxígeno y la mitocondria CO₂.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen cambian **una condición** en un experimento y preguntan qué explica el resultado.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Dos plantas iguales: una al sol y otra en un armario. Solo la primera creció. Lo mejor es decir que:'], ['la oscura no recibió agua'], ['sin luz no hay fotosíntesis'], ['la oscura no respira'], ['el sol le da tierra']] }, [
        ['Lo único distinto entre las dos fue la luz.', { luz: [0] }],
        ['El agua no se cambió: la A inventa una diferencia.', { luz: [1], nota: { 1: 'no cambió' } }],
        ['La C es falsa: respira siempre. La D no tiene sentido.', { luz: [3, 4], nota: { 3: 'falsa', 4: 'no' } }],
        ['Sin luz no fabrica alimento y crece menos. La B es correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Mira qué variable cambió: la explicación tiene que salir de ella.'),
      xpHaz('hoja', 'A dos peceras con plantas se les pone luz. Solo a una se le quita el CO₂ del agua. Esa suelta menos burbujas porque:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['el CO₂ le daba calor'], ['la luz se apagó'], ['falta un ingrediente de la fotosíntesis'], ['el agua se volvió sal']], pista: 'Piensa en el papel del gas que se quitó en la receta.' }, 'Sin CO₂ falta un ingrediente y la fotosíntesis va más lento.')],
    cierre: 'La planta toma agua y CO₂, usa luz en sus cloroplastos y entrega azúcar y oxígeno.',
  });

  // ================================================================================================== 4 · alimento y enzimas
  // Tres grupos de alimentos que van apareciendo.
  const GRUPOS = pasos([[62, 34, 108, 'carbohidratos', 'fg', 1], [62, 76, 108, 'arroz, yuca', 'fc', 1], [62, 118, 108, 'energía rápida', 'fc', 2],
    [170, 34, 100, 'grasas', 'fa', 3], [170, 76, 100, 'aceite, maní', 'fc', 3], [170, 118, 100, 'reserva', 'fc', 4],
    [278, 34, 108, 'proteínas', 'ff', 5], [278, 76, 108, 'fríjol, carne', 'fc', 5], [278, 118, 108, 'construyen', 'fc', 6]]);
  // Una enzima con su hueco: v.a acerca la molécula, v.b la corta, v.m acerca una que no encaja.
  const enzima = (v, K) => {
    const a = v.a || 0, b = v.b || 0, m = v.m || 0;
    let h = via('M40 62 H128 L128 82 L104 100 L128 118 L128 146 H40 Q24 146 24 130 V78 Q24 62 40 62 Z', 'xf fv') + K.t(70, 108, 'enzima', 's');
    const x = 232 - 124 * a;
    h += K.f(1 - m, `<g transform="translate(${OGX.n(b * 54)} ${OGX.n(-b * 26)})">${via(`M${x} 100 L${x + 24} 82 L${x + 24} 100 Z`, 'xf fg')}</g><g transform="translate(${OGX.n(b * 54)} ${OGX.n(b * 26)})">${via(`M${x} 100 L${x + 24} 100 L${x + 24} 118 Z`, 'xf fg')}</g>`);
    h += K.f(m, K.r(236 - 84 * m, 82, 36, 36, 'ff', 4) + K.f(2 * m - 1, K.t(188, 142, 'no encaja', 's tf')));
    return h + (v.t ? K.t(170, 178, v.t, 's ta') : '') + K.f(1 - b - m, K.t(240, 146, 'su molécula', 's tg'));
  };
  // Cuánto trabaja una enzima del cuerpo según la temperatura.
  const PTS = [[0, 5], [10, 15], [20, 35], [30, 75], [37, 100], [45, 55], [55, 8], [70, 0]];
  const curva = (v, K) => {
    const g = VV.ejes(52, 150, 250, 116, { xmax: 70, ymax: 100, xp: 10, yp: 25, xl: '°C', yl: 'actividad' });
    const k = Math.max(0, Math.min(PTS.length, Math.round(v.k || 0)));
    return g.h + VV.curva(PTS.slice(0, k).map(([t, a]) => [g.px(t), g.py(a)])) + PTS.slice(0, k).map(([t, a]) => K.c(g.px(t), g.py(a), 3.5, 'fA')).join('') +
      K.f(v.o, K.l(g.px(37), g.py(100), g.px(37), 150, 'lo d')) + (v.t ? K.t(214, 22, v.t, 's ta') : '');
  };
  // El mismo almidón en dos tubos de saliva: uno con saliva fresca y otro con saliva hervida.
  const saliva = (v, K) => {
    const c = v.c || 0;
    const s = X.tubo(104, 154, 100, 0.5, c > 0.5 ? 'te' : 'morado') + X.tubo(236, 154, 100, 0.5, 'morado') + X.termometro(40, 154, 100, 0.37, '37 °C') +
      X.rot(104, 176, 'saliva fresca') + X.rot(236, 176, 'saliva hervida') + (v.r ? X.rot(170, 26, v.r, 'oscuro') : '');
    return X.foto(s, 196, 'lab');
  };

  xpLec('icf-cn-organelos-4', [
    ['Tres grupos de alimentos',
      xpMira('dibujo', 'La comida trae tres grandes clases de moléculas: **carbohidratos**, **grasas** y **proteínas**.', { dib: GRUPOS, v: { k: 0, t: '', ty: 176 }, alto: 150 }, [
        ['Los carbohidratos son azúcares y almidones, como el arroz o la yuca.', { k: 1 }],
        ['Son la fuente de energía que el cuerpo usa más rápido.', { k: 2 }],
        ['Las grasas están en el aceite, el maní o el aguacate.', { k: 3 }],
        ['Guardan mucha energía de reserva. Sustancias parecidas forman las membranas.', { k: 4 }],
        ['Las proteínas vienen en el fríjol, la carne, el huevo o la leche.', { k: 5 }],
        ['Sirven sobre todo para construir y reparar el cuerpo.', { k: 6 }],
      ], 'Carbohidratos: energía rápida. Grasas: reserva. Proteínas: construir y reparar.'),
      xpHaz('hoja', 'Pon al margen el grupo que más aporta cada alimento.', { modo: 'margen', rotulos: ['carbohidratos', 'grasas', 'proteínas'], meta: [2, 0, 1], paras: [['Pescado'], ['Plátano maduro'], ['Mantequilla']], pista: 'Piensa cuál es dulce o harinoso, cuál es grasoso y cuál construye el cuerpo.' }, 'Pescado: proteínas. Plátano: carbohidratos. Mantequilla: grasas.')],
    ['Cortar para absorber',
      xpMira('dibujo', 'Las moléculas grandes **no pasan** a la sangre: la **digestión** las corta en pedazos pequeños.', { dib: pasos([
        [60, 34, 100, 'boca', 'fa', 1], [170, 34, 100, 'estómago', 'fa', 2], [280, 34, 100, 'intestino', 'fa', 3, 'delgado'], [280, 112, 100, 'sangre', 'ff', 4], [150, 112, 120, 'células', 'fo', 5]],
      [[112, 34, 118, 34, 'la gr', 2], [222, 34, 228, 34, 'la gr', 3], [280, 60, 280, 94, 'lf gr', 4], [228, 112, 212, 112, 'lf gr', 5]]), v: { k: 0, t: '', ty: 170 }, alto: 182 }, [
        ['La digestión empieza en la boca: se mastica y la saliva empieza a cortar el almidón.', { k: 1 }],
        ['En el estómago, que es ácido, empiezan a cortarse las proteínas.', { k: 2 }],
        ['En el intestino delgado se termina de cortar casi todo, incluidas las grasas.', { k: 3 }],
        ['Los pedazos pequeños atraviesan la pared del intestino y terminan en la sangre.', { k: 4 }],
        ['Cada célula los recibe para sacar energía o armar sus propias moléculas.', { k: 5 }],
      ], 'Digerir es cortar moléculas grandes en piezas que puedan pasar a la sangre.'),
      xpHaz('fichas', 'Pon dónde empieza a cortarse cada cosa.', { slots: fila('el almidón', 'la proteína'), fichas: ['boca', 'estómago', 'pulmón'], meta: ['boca', 'estómago'], alto: 96, pista: 'Uno empieza donde masticas y el otro donde hay ácido.' }, 'El almidón empieza en la boca y la proteína en el estómago.')],
    ['Las enzimas y su forma',
      xpMira('dibujo', 'Las **enzimas** son los obreros de ese trabajo: **aceleran** reacciones. Cada una tiene **forma propia**.', { dib: enzima, v: { a: 0, b: 0, m: 0, t: '' }, alto: 190 }, [
        ['Casi todas las enzimas son proteínas, con un hueco de forma precisa.', { t: 'sitio activo: el hueco' }],
        ['Su molécula encaja en el hueco, como una llave en su cerradura.', { a: 1, t: 'encaja' }],
        ['Allí la reacción ocurre muchísimo más rápido: la molécula se corta.', { a: 1, b: 1, t: 'se corta' }],
        ['Los pedazos salen y la enzima queda igual, lista para otra.', { a: 0, b: 1, t: 'no se gasta' }],
        ['Una molécula con otra forma no encaja: esa enzima no la corta.', { b: 0, m: 1, t: 'cada una, la suya' }],
      ], 'Una enzima acelera una reacción, encaja con su molécula y no se gasta.'),
      xpHaz('hoja', 'Toca las frases **ciertas** sobre una enzima.', { modo: 'toca', meta: [0, 2], paras: [['Acelera una reacción'], ['Se gasta toda al primer uso'], ['Encaja con ciertas moléculas'], ['Sirve igual para cualquier cosa']], pista: 'Recuerda la llave y la cerradura.' }, 'Acelera y encaja con su molécula; no se gasta ni sirve para todo.')],
    ['El calor y la acidez',
      xpMira('dibujo', 'La forma de una enzima es delicada: la **temperatura** cambia cuánto trabaja.', { dib: curva, v: { k: 0, o: 0, t: '' }, alto: 192 }, [
        ['En frío las moléculas se mueven poco y la enzima trabaja despacio.', { k: 2, t: 'frío: lenta' }],
        ['Al calentar, chocan más y la actividad sube.', { k: 4, t: 'sube' }],
        ['Cerca de 37 grados, la de tu cuerpo trabaja mejor: es su temperatura óptima.', { k: 5, o: 1, t: 'óptima: 37 °C' }],
        ['Mucho más caliente, la proteína pierde su forma: se desnaturaliza.', { k: 7, o: 1, t: 'pierde la forma' }],
        ['Sin forma ya no encaja nada y la actividad cae a cero.', { k: 8, o: 1, t: 'no trabaja' }],
      ], 'Frío: lenta. Temperatura óptima: máxima. Calor fuerte: pierde la forma.'),
      xpHaz('fichas', 'Una enzima del cuerpo en tres baños. Pon cómo trabaja.', { slots: fila('a 4 °C', 'a 37 °C', 'a 90 °C'), fichas: ['lenta', 'muy bien', 'dañada', 'crece'], meta: ['lenta', 'muy bien', 'dañada'], alto: 96, pista: 'Mira la gráfica: dos extremos y una temperatura ideal.' }, 'Lenta en frío, muy bien a 37 °C y dañada al calor fuerte.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ablandador de carne trae una enzima. Pon qué molécula corta y qué le pasa si se hierve antes.', { slots: fila('corta', 'si se hierve'), fichas: ['proteínas', 'no funciona', 'almidón', 'mejora'], meta: ['proteínas', 'no funciona'], alto: 96, pista: 'La carne es sobre todo de un grupo; el calor fuerte daña la forma.' }, 'Corta proteínas y, hervida, pierde su forma.')],
  ], 'La comida se corta en piezas con enzimas que encajan y que el calor fuerte puede dañar.');

  xpAmplia('icf-cn-organelos-4', {
    conecta: 'icf-cn-organelos-2',
    desde: [
      ['Desde cero: moléculas hechas de piezas',
        xpMira('dibujo', 'Muchas moléculas de la comida son **cadenas** de piezas pequeñas, como un collar.', { dib: pasos([
          [60, 36, 92, 'glucosa', 'fg', 1], [170, 36, 92, 'glucosa', 'fg', 1], [280, 36, 92, 'glucosa', 'fg', 1], [60, 114, 92, 'amino-', 'ff', 3, 'ácido 1'], [170, 114, 92, 'amino-', 'ff', 3, 'ácido 2'], [280, 114, 92, 'amino-', 'ff', 3, 'ácido 3']],
        [[108, 36, 122, 36, 'lg gr', 2], [218, 36, 232, 36, 'lg gr', 2], [108, 114, 122, 114, 'lf gr', 4], [218, 114, 232, 114, 'lf gr', 4]]), v: { k: 0, t: '', ty: 168 }, alto: 180 }, [
          ['Ya viste que las células gastan glucosa. Ahora veamos de dónde la sacan.', { k: 0 }],
          ['El almidón de la comida está hecho de muchas glucosas.', { k: 1 }],
          ['Van unidas en cadenas muy largas: aquí se dibujan solo tres.', { k: 2, t: 'almidón' }],
          ['Las proteínas son cadenas de otras piezas: los aminoácidos.', { k: 3 }],
          ['Hay unos veinte aminoácidos comunes, y su orden decide qué proteína es.', { k: 4, t: 'proteína' }],
        ], 'El almidón es una cadena de glucosas; una proteína, de aminoácidos.'),
        xpHaz('fichas', 'Pon de qué piezas está hecha cada cadena.', { slots: fila('almidón', 'proteína'), fichas: ['glucosas', 'aminoácidos', 'células'], meta: ['glucosas', 'aminoácidos'], alto: 96, pista: 'Una es de un azúcar y la otra de piezas con «amino».' }, 'Almidón: glucosas. Proteína: aminoácidos.')],
    ],
    despues: [
      ['Más difícil: leer un experimento',
        xpMira('dibujo', 'Con **yodo** el almidón se pone azul oscuro. Si el almidón ya se cortó, ese color **no aparece**.', { dib: saliva, v: { c: 0, r: '' }, alto: 196 }, [
          ['Dos tubos con almidón y saliva a 37 grados. Al probarlos con yodo, ambos se ven oscuros.', { c: 0, r: 'al empezar' }],
          ['En la saliva fresca hay amilasa activa.', { c: 0, r: 'amilasa' }],
          ['Minutos después, la prueba de ese tubo sale clara: el almidón fue cortado.', { c: 1, r: 'sale claro' }],
          ['En el tubo con saliva hervida la prueba sigue oscura: su amilasa se dañó.', { c: 1, r: 'sigue oscuro' }],
          ['Como solo cambió el hervido, el calor es la causa de la diferencia.', { c: 1, r: 'una sola variable' }],
        ], 'Para atribuir el resultado a una causa, los tubos deben diferir solo en ella.'),
        xpHaz('fichas', 'Pon el color final de cada tubo.', { slots: fila('con enzima', 'sin enzima'), fichas: ['claro', 'oscuro', 'verde'], meta: ['claro', 'oscuro'], alto: 96, pista: 'El color oscuro indica que todavía hay almidón.' }, 'Con enzima se aclara; sin ella sigue oscuro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen muestran resultados de una enzima y preguntan **qué se puede concluir**.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Una enzima cortó mucho a pH 2 y casi nada a pH 8. Se puede concluir que:'], ['trabaja mejor en medio ácido'], ['trabaja mejor en medio básico'], ['el pH no le importa'], ['es un carbohidrato']] }, [
        ['El pH dice qué tan ácido es un medio: bajo es ácido.', { luz: [0] }],
        ['La B invierte los datos: a pH 8 casi no cortó.', { luz: [2], nota: { 2: 'al revés' } }],
        ['La C contradice los resultados y la D no se midió.', { luz: [3, 4], nota: { 3: 'sí cambió', 4: 'no se midió' } }],
        ['Cortó mucho a pH 2: prefiere el medio ácido. La A es correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Escoge solo lo que los datos muestran, sin añadir nada que no se midió.'),
      xpHaz('hoja', 'Una enzima cortó 2, 9 y 3 gramos a 15, 35 y 55 °C. Lo mejor es concluir que:', { modo: 'toca', letras: ABCD, meta: [3], paras: [['el calor siempre ayuda'], ['a 15 °C está destruida'], ['trabaja igual a todo'], ['de las tres, a 35 °C trabajó más']], pista: 'Compara las tres cantidades sin ir más allá de lo medido.' }, 'Con los tres datos, el máximo fue a 35 °C.')],
    cierre: 'Comer es recibir moléculas grandes; las enzimas las cortan y la célula usa las piezas.',
  });
}
