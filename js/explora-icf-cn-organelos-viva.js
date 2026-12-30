// Ciencias del Preicfes · «Las partes de la célula» contada como una historia y con la célula en la mano (spec 2026-12-30-celula-viva).
// Mismo molde de Aritmética (xpNarra, js/explora-molde.js): Hooke y sus celdas vacías (Londres, 1665) dejan una pregunta, cada idea
// se ve en la célula en 3D o en 2D (js/explora-celula.js), se usa y se practica, y la historia se cierra con el microscopio
// electrónico. Los ejercicios son los de siempre (js/courses/preicfes-cn-organelos.js); ningún ejemplo repite los suyos.
{
  const H = HIS, M = SIM.modelos, E = 'icf-cn-organelos-1';
  const historia = o => ({ mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', ...o });
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');

  // ------------------------------------------------------------------------------------------- la historia: Hooke y el corcho
  const cobre = (x, y) => H.g(x, y, 1, H.r(-20, -5, 40, 5, 'barro2', 2) + H.r(10, -58, 4, 54, 'oro', 2) + H.r(-14, -26, 28, 4, 'oro', 1) + H.r(-7, -66, 14, 34, 'oro', 3) + H.r(-7, -66, 5, 34, 'velo', 3) + H.r(-5, -74, 10, 9, 'negro', 2) + H.r(-4, -33, 8, 6, 'negro', 1) + H.r(-8, -29, 16, 3, 'barro', 1), 0, 'cobre');
  // Lo que se ve por la lente: celdas de corcho, como un panal. o: cuánto se ven.
  const corcho = (x, y, q, o) => {
    const P = H.celdas(x, y, 9.6, 6).filter(c => Math.hypot(c[0] - x, c[1] - y) < q - 6);
    return H.c(x, y, q + 5, 'oro') + H.c(x, y, q, 'barro2') + H.f(o, P.map(c => H.hexa(c[0], c[1], 7.6, 'negro')).join(''), 'celdas');
  };
  M['cel-hooke'] = historia({
    alto: 190, v: { lente: 0, voz: 0, muerta: 0, q: 0 },
    dib: v => H.noche(190, { luna: [300, 28] }) + H.suelo(160, 190) + H.mesa(96, 162, 1.05) + cobre(112, 130) + H.r(64, 126, 20, 5, 'barro', 2)
      + H.persona(40, 168, 1.2, { pelo: 'largo', tela: 3, mano: [28, -36] })
      + H.f(v.lente, H.p('M112 60 L196 34 M112 66 L190 134', 'li pun') + corcho(240, 92, 56, 1) + H.f(v.voz, H.r(192, 150, 96, 24, 'hueco', 8) + H.t(240, 167, '«cells»: celdas', 's ho'), 'voz') + H.f(v.muerta, H.t(240, 24, 'solo quedan las paredes', 's hm'), 'muerta') + H.f(v.q, H.c(240, 92, 24, 'cielo') + H.t(240, 101, '¿?', 'B ho'), 'duda'), 'lente'),
  });

  // --------------------------------------------------------------------------------------- dónde aparece: insulina, riego, vuelo, pan
  const bicho = (x, y, o, k) => H.g(x, y, 1, H.r(-22, -10, 44, 20, 'verde', 10) + H.p('M-10 0 Q-6 -8 0 0 T10 0 Q6 7 0 2 T-10 0', 'lio') + H.f(o, H.c(28, -8, 3.4, 'oro') + H.c(33, 2, 3.4, 'oro') + H.c(27, 10, 3.4, 'oro'), 'sale'), 0, k);
  const lechuga = (x, y, f, k) => H.g(x, y, 1, [-1, 1, -0.5, 0.5, 0].map((a, i) => { const dx = a * (30 + 16 * (1 - f)), h = 22 + 30 * f - Math.abs(a) * 10; return H.p(`M0 0 Q${dx - 16} ${-h * 0.5} ${dx} ${-h} Q${dx + 16} ${-h * 0.5} 0 0 Z`, i % 2 ? 'hoja' : 'hoja2'); }).join(''), 0, k);
  M['cel-vueltas'] = hisVueltas([
    () => H.suelo(150, 180) + H.p('M112 30 H168 V66 L196 142 Q198 150 188 150 H92 Q82 150 84 142 L112 66 Z', 'vidrio') + H.p('M101 96 H179 L194 140 Q196 148 188 148 H92 Q84 148 86 140 Z', 'agua2') + bicho(124, 116, 1, 'bac1') + bicho(152, 134, 1, 'bac2') + H.l(206, 118, 238, 118, 'lib') + H.r(246, 88, 40, 56, 'papel', 6) + H.r(252, 78, 28, 12, 'azul', 3) + H.r(246, 108, 40, 18, 'oro') + H.t(266, 166, 'insulina', 's ho'),
    () => H.suelo(134, 180) + lechuga(92, 140, 0, 'floja') + H.t(92, 166, 'sin agua', 's hm') + H.l(150, 116, 186, 116, 'lib') + H.p('M166 72 Q176 88 166 94 Q156 88 166 72 Z', 'agua') + lechuga(248, 140, 1, 'firme') + H.t(248, 166, 'media hora en agua', 's hl'),
    () => H.suelo(156, 180, 'hoja2') + H.g(166, 88, 1.5, H.p('M-4 -4 Q-34 -44 -58 -38 Q-44 -8 -8 6 Z', 'verde') + H.p('M4 -6 Q-2 -48 22 -60 Q30 -26 14 2 Z', 'velo') + H.p('M-20 14 Q-6 -16 18 -14 Q34 -14 32 -2 Q22 14 -2 18 L-34 32 L-26 18 Z', 'hoja') + H.p('M14 2 Q26 6 32 -2 Q26 14 10 14 Z', 'rojo') + H.p('M32 -5 L66 -9 L32 -1 Z', 'negro') + H.c(23, -6, 2, 'negro'), 0, 'colibri') + H.l(286, 156, 280, 92, 'lil') + [0, 72, 144, 216, 288].map(a => `<g transform="translate(280 78) rotate(${a})">${H.e(0, -11, 5, 11, 'rojo')}</g>`).join('') + H.c(280, 78, 5, 'oro'),
    () => H.suelo(146, 180, 'barro2') + H.p('M50 146 Q44 92 106 88 Q168 92 162 146 Z', 'barro') + H.p('M50 146 Q44 92 106 88 Q90 100 84 146 Z', 'velo') + H.p('M82 104 L92 122 M106 98 L112 118 M130 104 L132 122', 'lib') + H.c(250, 84, 48, 'hueco') + [[238, 76, 15], [264, 92, 17], [240, 106, 10], [268, 64, 9]].map(([x, y, q]) => H.c(x, y, q, 'luna') + H.c(x - q * 0.2, y, q * 0.36, 'barro')).join('') + H.l(158, 110, 200, 92, 'li pun') + H.t(250, 154, 'levaduras', 's ho'),
  ]);

  // ------------------------------------------------------------------------------------------- el final: el microscopio electrónico
  M['cel-final'] = historia({
    alto: 190, v: { ve: 0, tres: 0, lis: 0, nobel: 0, viva: 0 },
    dib: (v, K) => H.noche(190) + H.suelo(160, 190)
      + H.f(1 - v.tres, H.g(74, 160, 1, H.r(-30, -26, 60, 26, 'gris2', 3) + H.r(-15, -118, 30, 94, 'gris', 6) + H.r(-15, -118, 9, 94, 'velo', 6) + H.r(-20, -96, 40, 8, 'piedra', 2) + H.r(-20, -68, 40, 8, 'piedra', 2) + H.r(-8, -132, 16, 16, 'piedra', 3) + H.c(0, -14, 8, 'verde'), 0, 'electronico'), 'maquina')
      + H.f(v.tres, H.persona(38, 164, 1, { tela: 1, mano: [14, -32] }) + H.persona(80, 166, 1, { tela: 2, piel: 1, mano: [14, -32] }).replace('data-xk="persona"', 'data-xk="palade"') + H.persona(122, 164, 1, { tela: 3, mano: [14, -32] }).replace('data-xk="persona"', 'data-xk="duve"'), 'cientificos')
      + H.f(v.nobel, H.c(80, 52, 19, 'oro') + H.c(80, 52, 14, 'luna') + H.t(80, 57, '1974', 's tinta'), 'medalla')
      + H.r(166, 14, 162, 140, 'hueco', 12) + H.f(1 - v.ve, corcho(247, 84, 52, 1), 'viejo')
      + H.f(v.ve, `<g data-xk="viva" transform="translate(${170 + (1 - v.viva)} 26) scale(.455)">${CEL.dib({ ...CEL.TODO, l: '', foco: v.lis ? 'lis' : '', lis: Math.max(v.lis, v.viva) }, K)}</g>`, 'nueva'),
  });

  // ---------------------------------------------------------------------------------- cuánto mide: barras a escala y una fila que cabe
  const u = 1.02;   // la célula de hoja (50 µm) ocupa 163 del ancho y deja sitio para su medida
  M['cel-escala'] = historia({
    alto: 196, v: { k: 0, n: 0 },
    dib(v, K) {
      const B = [['célula de hoja', 50, '50 µm', 'fo'], ['glóbulo rojo', 7, '7 µm', 'ff'], ['bacteria', 2, '2 µm', 'fg'], ['virus', 0.1, '0.1 µm', 'fc']];
      let s = K.f(1 - v.n, K.l(110, 12, 110, 178, 'lm') + K.t(116, 190, 'ancho de cada una', 's tm', 'start') + B.map(([n, mide, m, c], i) => K.f(v.k - i, K.t(100, 34 + i * 44, n, 's', 'end') + K.r(110, 20 + i * 44, Math.max(1, mide * 3.2 * u), 20, c, Math.min(8, mide * 1.6)) + K.t(118 + mide * 3.2 * u, 34 + i * 44, m, 's tm', 'start'))).join(''));
      const N = Math.round(v.n * 10 - 10);
      if (v.n > 0.01) s += K.f(v.n, K.r(38, 58, 264, 56, 'fa', 26) + K.t(170, 40, 'célula: 30 µm de ancho', 's ta') + lista(N, i => K.r(40 + i * 43.4, 74, 40, 24, 'fg', 11)) + K.t(170, 146, 'cada bacteria: 5 µm', 's tg'));
      return s;
    },
  });

  // --------------------------------------------------------------------------------------------- el gameto: la mitad de los cromosomas
  const X = x => 40 + x / 50 * 260, cromo = (K, x, y, cls) => K.r(x - 1.6, y - 5, 3.2, 10, cls, 1.5);
  const gameto = (v, K) => K.c(90, 70, 58, 'fc') + K.c(90, 70, 36, 'fa') + K.t(90, 146, 'núcleo: 46', 's ta') + lista(46, i => cromo(K, 90 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 2.5) * 11, 'fz')) + K.ar(156, 70, 190, 70, 'lm')
    + K.c(256, 70, 50, 'fc') + K.t(256, 146, 'gameto', 's tg') + lista(Math.min(v.n, 50), i => cromo(K, 256 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 3) * 10, 'fg'))
    + K.l(40, 168, 300, 168, 'lm') + lista(6, i => K.l(X(i * 10), 163, X(i * 10), 173, 'lm') + K.t(X(i * 10), 193, i * 10, 's tm')) + K.t(300, 208, 'cromosomas en el gameto', 's tm', 'end');

  // Una mata en su matera: se dobla cuando a sus células les falta agua.
  const mata = (v, K) => {
    const a = (v.agua - 20) / 80, x = 48 + 30 * (1 - a), y = 20 + 34 * (1 - a), hoja = (q, l) => { const px = 48 + (x - 48) * q * q, py = 66 - (66 - y) * q; return `<path class="xf fo" d="M${px} ${py} q${l * 10} ${-9 + 14 * (1 - a)} ${l * 22} ${-2 + 14 * (1 - a)} q${l * -10} 8 ${l * -22} ${2 - 14 * (1 - a)} Z"/>`; };
    return K.r(33, 66, 30, 22, 'ff', 4) + `<path class="xl lo gr" d="M48 66 Q48 ${40 + 6 * (1 - a)} ${x} ${y}"/>` + hoja(0.45, -1) + hoja(0.7, 1) + hoja(1, -1) + hoja(1, 1);
  };
  const quien = [[CEL.RET, 'c', 'retículo'], [CEL.GOL, 'a', 'Golgi']];
  const grafProteina = v => {
    const g = { x: { n: 'Minutos', de: 0, a: 120, paso: 20 }, y: { n: 'Proteínas marcadas (%)', de: 0, a: 100, paso: 25 }, marcas: [{ x: v.min }],
      curvas: [...quien.map(([p, c, n]) => ({ p, c, n, en: { c: [27, 78], a: [62, 40] }[c], lado: 'start' })), { p: INM.curva(t => CEL.reparto(t)[2], 0, 120, 60), c: 'd', n: 'gránulos', en: [118, 84] }] }, m = INM.mapa(g);
    const [r, o, s] = CEL.reparto(v.min);
    return INM.graf(g) + [[r, 'c'], [o, 'a'], [s, 'd']].map(([y, c]) => `<circle class="inm-pt z-${c}" cx="${m.X(v.min).toFixed(1)}" cy="${m.Y(y).toFixed(1)}" r="4.5"/>`).join('');
  };

  const { TODO, PLANTA } = CEL;
  xpNarra(E, {
    historia: simMira('cel-hooke', 'Esta es la historia de una palabra que nació de un **corcho**.', {}, [
      ['Londres, 1665. Robert Hooke corta una lámina muy delgada de corcho y la mira con su microscopio.', {}],
      ['Está llena de huecos pequeñísimos, uno junto a otro, como un panal de abejas.', { lente: 1 }],
      ['Los llama «cells», celdas. De ahí viene la palabra célula.', { voz: 1 }],
      ['Pero el corcho es tejido muerto: lo que Hooke ve son las paredes de celdas vacías.', { muerta: 1 }],
      ['¿Y qué hay adentro cuando una célula está viva? Hoy vas a abrir una.', { q: 1 }],
    ], 'En el corcho solo quedaban las **paredes**. Falta ver lo que las llena cuando están vivas.'),
    recuerda: xpLazo('icf-cn-celula-1', celHaz('Ya conoces la **membrana**: envuelve la célula y escoge qué pasa. Toca cada molécula para empujarla y mira **por dónde** entra.', {
      esc: 'membrana', titulo: 'La membrana de cerca: toca cada molécula para empujarla', v: { oxi: 0, glu: 0, pro: 0 }, sol: { oxi: 1, glu: 1, pro: 1 },
      falta: v => (v.oxi && v.glu && v.pro ? '' : 'Hay una molécula que no has empujado. Pruébalas todas antes de responder.'),
      q: { q: '¿Cómo entra la glucosa?', ops: ['Por cualquier parte', 'Por una proteína que le abre paso', 'No puede entrar'], bien: 1, no: ['Tócala otra vez: ¿qué le pasa cuando choca con la capa de grasas?', null, 'Tócala otra vez y síguela hasta el final: ¿de qué lado queda?'] },
    }, 'El oxígeno cruza solo, la glucosa usa una **puerta** de proteína y la proteína grande se queda afuera.')),
    ideas: [
      ['Por dentro', [],
        celMira('Vamos a **abrir** una célula de tu cuerpo. Mientras se explica, puedes girarla.', { v: { ...TODO, abre: 0, l: '' } }, [
          ['Por fuera la envuelve la membrana: muy delgada y flexible, por todos lados.', { l: 'mem' }],
          ['La abrimos. Adentro no hay un hueco como en el corcho: está llena.', { abre: 1, l: '' }, 2600],
          ['La llena el citoplasma: casi todo agua, con proteínas, sales y azúcares.', { l: 'cit' }],
          ['La esfera grande es el núcleo. Tiene su propia envoltura, con poros.', { foco: 'nuc', l: 'nuc' }],
          ['Adentro guarda casi todo el ADN: las instrucciones de la célula.', { foco: 'adn', l: 'adn' }],
          ['Las otras piezas son los organelos, cada una con su oficio. Vienen enseguida.', { foco: '', l: '' }],
        ], 'La **membrana** envuelve, el **citoplasma** llena y el **núcleo** guarda casi todo el ADN.'),
        celHaz('Ahora búscalas tú. Gira la célula, **toca** la parte que cumple cada misión y comprueba.', {
          v: { ...TODO, l: '' }, misiones: [
            { pide: 'Llega una sal del exterior. Toca la parte que decide si pasa.', es: 'mem', bien: 'Eso es: la membrana controla lo que entra y lo que sale.', ayuda: 'Aquí hace falta algo que separe el adentro del afuera.', no: { nuc: 'El núcleo tiene envoltura, pero solo cuida el ADN. La sal todavía no ha llegado hasta ahí.' } },
            { pide: 'Hay que copiar la receta de una proteína. Toca donde está guardada.', es: 'nuc', bien: 'Sí: la receta está en el ADN, dentro del núcleo.', ayuda: 'La receta es ADN: ¿en qué parte lo viste guardado?', no: { rib: 'Los ribosomas leen una copia de la receta, pero no guardan la original.' } },
            { pide: 'Toca lo que llena la célula y rodea a todas las demás piezas.', es: 'cit', bien: 'Ese es el citoplasma: ahí ocurren muchísimas reacciones.', ayuda: 'No es una pieza con forma propia: está en todas partes.', no: { mem: 'La membrana es el borde. Lo que buscas está hacia adentro.' } },
          ] }, 'Borde, relleno y archivo: con esas **tres partes** ya se reconoce una célula animal.')],
      ['Los organelos', ['organelos-rotulos-cruzados', 'organelos-ruta-proteina'],
        celMira('Sigue a una **proteína** desde que nace hasta que sale: en el camino están los organelos.', { v: { ...TODO, l: '' } }, [
          ['Los ribosomas, esos puntitos, leen la copia de la receta y arman la proteína.', { foco: 'rib', l: 'rib' }],
          ['Si va a salir de la célula, entra al retículo endoplasmático: membranas junto al núcleo.', { foco: 're', l: 're' }],
          ['De ahí viaja al aparato de Golgi, que la termina y la empaca en bolsitas: los gránulos.', { foco: 'gol', l: 'gol' }],
          ['Todo eso gasta energía útil. La mitocondria, la cápsula con pliegues, la saca del alimento con oxígeno.', { foco: 'mit', l: 'mit' }],
          ['Lo dañado llega al lisosoma, que lo deshace para volver a usar sus piezas.', { foco: 'lis', l: 'lis' }],
          ['Todos trabajan a la vez, cada uno en lo suyo.', { foco: '', l: 'rib gol mit' }],
        ], 'Ribosomas arman, Golgi empaca, mitocondrias dan **energía útil** y lisosomas reciclan.'),
        celHaz('Llegan cuatro células con una **avería**. Toca la parte que está fallando en cada una.', {
          v: { ...TODO, l: '' }, misiones: [
            { pide: 'Le sobran glucosa y oxígeno, pero casi no tiene energía útil.', es: 'mit', bien: 'La mitocondria no está sacando la energía de la glucosa.', ayuda: 'Eso no es lo que se detuvo: aquí el alimento llega, pero no se aprovecha.', no: { nuc: 'El núcleo guarda instrucciones; no saca energía del alimento.' } },
            { pide: 'Hay proteínas armadas que salieron del retículo, pero nadie las empaca.', es: 'gol', bien: 'Sin el aparato de Golgi se quedan sin empacar y no llegan a donde iban.', ayuda: 'Las proteínas ya existen: falta el paso que sigue.', no: { re: 'El retículo ya cumplió: las proteínas salieron de ahí. ¿A dónde iban después?', rib: 'Los ribosomas ya cumplieron: las proteínas están armadas.' } },
            { pide: 'Está llena de piezas viejas y dañadas que nadie deshace.', es: 'lis', bien: 'El lisosoma es el que recicla.', ayuda: 'Aquí no falta fabricar nada: sobra lo viejo.', no: { mem: 'La membrana deja salir desechos pequeños, pero no deshace piezas enteras.' } },
            { pide: 'La copia de la receta llegó bien, pero no aparece ninguna proteína.', es: 'rib', bien: 'Los ribosomas son los que leen la copia y arman.', ayuda: 'Hay receta y no hay producto: ¿quién la lee?', no: { nuc: 'El núcleo cumplió: la copia ya salió de ahí.', re: 'El retículo recibe las proteínas ya empezadas. Aquí ni siquiera se arman.' } },
          ] }, 'Del **síntoma** se llega a la parte que dejó de hacer su oficio.'),
        xpLazo('icf-cn-celula-3', simHaz('celula-gen', 'El ADN del **núcleo** dice **A C C**. Arma la copia de **ARN** que saldrá a buscar un **ribosoma**.',
          { v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, hasta: c => c.listo, sol: { r1: 0, r2: 3, r3: 3 } },
          'A pasa a U y C pasa a G: ACC da UGG. El núcleo guarda el mensaje; el ribosoma arma la proteína.'))],
      ['La célula vegetal', ['organelos-arma-vegetal', 'organelos-apagon'],
        celMira('Hooke miraba un pedazo de **árbol**. Convirtamos esta célula animal en una de **hoja**.', { v: { ...TODO, l: '' } }, [
          ['Membrana, citoplasma, núcleo y mitocondrias: eso también lo tiene la planta.', { l: 'nuc mit' }],
          ['Por fuera de la membrana se añade la pared, firme. Es lo que quedaba en el corcho.', { forma: 1, par: 1, lis: 0, l: 'par' }, 2600],
          ['Adentro crece una vacuola enorme, llena de agua, que empuja contra la pared.', { vac: 1, l: 'vac' }],
          ['Y como es de hoja, tiene cloroplastos: hacen azúcar con luz, agua y CO₂.', { clo: 1, foco: 'clo', l: 'clo' }],
          ['No reemplazan a nadie: las mitocondrias siguen ahí, trabajando.', { foco: 'mit', l: 'mit' }],
          ['Una célula de raíz, bajo tierra, no lleva cloroplastos: ahí no llega la luz.', { foco: '', clo: 0, l: 'par vac' }],
        ], 'La vegetal suma **pared**, **vacuola** grande y, donde hay luz, **cloroplastos**.'),
        celHaz('Una mata sin riego se dobla. Cambia el **agua de la vacuola** y compara la célula con la mata.', {
          v: { ...PLANTA, agua: 100, l: 'vac par' }, mandos: [{ k: 'agua', n: 'Agua en la vacuola', min: 20, max: 100, paso: 10, u: '%' }], mini: mata, sol: { agua: 20 },
          falta: v => (v.agua > 40 ? 'Todavía le queda bastante agua. Baja más el mando y fíjate en lo que cambia.' : ''),
          q: { q: 'La mata está doblada. ¿Qué dejó de pasar en sus células?', ops: ['La vacuola ya no empuja la pared', 'La pared se deshizo', 'El núcleo desapareció'], bien: 0, no: [null, 'Mueve el mando y mira el borde de afuera: ¿se deshace o sigue ahí?', 'Búscalo en la célula: ¿de verdad ya no está?'] },
        }, 'La vacuola llena **empuja la pared** y la mata se sostiene. Sin agua, se dobla.')],
      ['La bacteria', [],
        celMira('Falta la célula más sencilla: una **bacteria**. Busca qué le falta.', { v: { ...TODO, bac: 0, comp: 0, l: '' } }, [
          ['También tiene membrana, citoplasma y ribosomas. Y casi siempre, una pared.', { bac: 1, l: 'mem rib par' }, 2000],
          ['Pero no hay núcleo: su ADN va suelto en el citoplasma.', { l: 'adn', foco: 'adn' }],
          ['A la célula sin núcleo se le dice procariota. A la que sí lo tiene, eucariota.', { foco: '', l: 'adn mem' }],
          ['Tampoco tiene mitocondrias: saca la energía en su propia membrana.', { foco: 'mem', l: 'mem' }],
          ['Algunas nadan girando un flagelo, como una hélice.', { foco: 'fla', l: 'fla' }],
          ['Y es diminuta. Al lado de una célula animal se ve así.', { foco: '', comp: 1, l: 'bact' }, 2400],
        ], '**Procariota**: sin núcleo, como la bacteria. **Eucariota**: animales, plantas y hongos.'),
        celHaz('La **penicilina** mata bacterias sin dañar tus células. Averigua por qué: toca la parte de cada misión.', {
          v: { ...TODO, bac: 1, comp: 0, l: '' }, titulo: 'Una bacteria en 3D: gírala y toca sus partes', misiones: [
            { pide: 'Antes, un repaso: toca las instrucciones de esta célula.', es: 'adn', bien: 'Ahí está el ADN, sin núcleo que lo guarde.', ayuda: 'Las instrucciones son un hilo largo y enredado.', no: { rib: 'Los ribosomas leen las instrucciones y arman proteínas; no son las instrucciones.' } },
            { pide: 'La penicilina daña algo que envuelve a la bacteria y que tus células no tienen.', es: 'par', bien: 'La pared: sin ella la bacteria revienta. Tus células no tienen pared.', ayuda: 'Busca algo que la envuelva y que no hayas visto en la célula animal.', no: { mem: 'Envuelve, sí, pero tus células también tienen membrana: les haría daño.', fla: 'El flagelo sirve para nadar; no envuelve a la bacteria.', adn: 'Tus células también tienen ADN.', rib: 'Tus células también tienen ribosomas, y estos no envuelven nada.' } },
          ] }, 'Conocer qué tiene **una** célula y no la otra permite atacar a la bacteria sin tocarte.')],
      ['Qué tan pequeñas son', ['organelos-escala-micras'],
        simMira('cel-escala', 'Las células se miden en **micrómetros** (µm): en un milímetro caben 1 000.', { k: 0, n: 0 }, [
          ['Una célula de hoja mide unos 50 micrómetros de ancho.', { k: 1 }, '$50$'],
          ['Un glóbulo rojo mide unos 7 y una bacteria típica, unos 2.', { k: 3 }, '$50 > 7 > 2$'],
          ['Un virus mide cerca de 0.1 y ni siquiera es una célula: no tiene ribosomas.', { k: 4 }, '$0.1$'],
          ['¿Cuántas bacterias caben en fila? Si la célula mide 30 y cada bacteria 5, tres llenan la mitad.', { n: 1.3 }, '$3 \\times 5 = 15$'],
          ['Con seis se llena justo: se divide el ancho grande entre el pequeño.', { n: 1.6 }, '$30 \\div 5 = 6$'],
        ], 'Lo que **cabe** varias veces es más pequeño: se divide. Lo que lo contiene, se multiplica.')],
    ],
    aparece: simMira('cel-vueltas', 'Con estas piezas se entienden cosas que ves **todos los días**.', {}, [
      ['Insulina: desde 1978 la fabrican bacterias. Se les puso la receta humana y sus ribosomas la arman.', {}],
      ['Una lechuga floja revive en agua fría: sus vacuolas se vuelven a llenar.', { s: 1 }],
      ['Un colibrí aletea decenas de veces por segundo: las mitocondrias llenan un tercio de ese músculo.', { s: 2 }],
      ['El pan crece por las levaduras, hongos de una sola célula. Enseguida armas una.', { s: 3 }],
    ], 'Un detalle que no se ve a simple vista explica algo que **sí** se ve.'),
    error: celHaz('Hay un error común sobre las plantas **de noche**. Apaga la luz y mira quién sigue activo.', {
      v: { ...PLANTA, luz: 100, l: 'clo mit' }, leyenda: [['az', 'azúcar'], ['en', 'energía útil']], mandos: [{ k: 'luz', n: 'Luz sobre la hoja', min: 0, max: 100, paso: 20, u: '%' }], sol: { luz: 0 },
      falta: v => (v.luz > 0 ? 'Todavía hay luz. Llévala hasta cero para ver la noche.' : ''),
      q: { q: 'De noche, ¿de dónde saca energía útil?', ops: ['De sus cloroplastos', 'De sus mitocondrias', 'De ninguna parte: descansa'], bien: 1, no: ['Míralos con la luz en cero: ¿todavía sale algo de ellos?', null, 'Mira toda la célula a oscuras: ¿de verdad está todo quieto?'] },
    }, 'El cloroplasto **no reemplaza** a la mitocondria: él hace azúcar con luz; ella le saca energía de día y de noche.'),
    errorJuegos: ['completa-solucion'],
    problema: [
      celHaz('Arma una **levadura**, el hongo del pan. Es **eucariota**, tiene pared y no hace su azúcar. Toca las piezas para ponerlas o quitarlas.', {
        arma: true, titulo: 'Taller: toca las piezas de abajo para armar la célula', v: { tall: 1, par: 0, nuc: 0, mit: 0, rib: 0, clo: 0, re: 0, gol: 0, lis: 0, vac: 0, l: '' }, sol: { par: 1, nuc: 1, mit: 1, rib: 1, clo: 0 },
        falta: v => (v.clo ? 'La pieza verde hace azúcar con luz. Lee otra vez: ¿la levadura hace su azúcar?' : !v.nuc ? 'Dijimos que es eucariota. ¿Qué tiene siempre una célula eucariota?' : !v.par ? 'Está envuelta solo por la membrana. Vuelve a leer cómo es una levadura por fuera.' : !(v.mit && v.rib) ? 'Le falta un oficio. Revisa: ¿quién saca la energía y quién arma las proteínas?' : ''),
      }, 'Pared como la planta, mitocondrias como tú y **ningún** cloroplasto. También tiene retículo y Golgi.'),
      celHaz('Mueve el **reloj** hasta ver **la mitad o más** de las proteínas en el Golgi.', {
        v: { ...TODO, min: 0, l: 're gol' }, mandos: [{ k: 'min', n: 'Reloj', min: 0, max: 120, paso: 5, u: 'min' }], sol: { min: 20 }, graf: grafProteina,
        falta: v => (CEL.reparto(v.min)[1] >= 50 ? '' : v.min < 15 ? 'Es muy pronto: la mayoría no ha salido del retículo.' : 'Se te pasó el momento: muchas ya van en los gránulos.'),
        q: { q: '¿En qué orden pasan las proteínas?', ops: ['Golgi, retículo, gránulos', 'Retículo, Golgi, gránulos', 'Gránulos, Golgi, retículo'], bien: 1, no: ['Lleva el reloj a cero: ¿en qué parte están todas?', null, 'Lleva el reloj a cero y avanza despacio: ¿qué curva empieza arriba?'] },
      }, 'Retículo, Golgi, gránulos y afuera. Las curvas redondean un experimento de 1967 con un páncreas.'),
      { ...xpHaz('dibujo', 'El **núcleo** de una célula de tu piel guarda **46 cromosomas**. Un **gameto** (óvulo o espermatozoide) lleva la mitad: ajústalo. Lo usarás en la herencia.', {
        dib: gameto, v: { n: 46 }, metas: { n: 23 }, alto: 216, manijas: [{ k: 'n', min: 0, max: 50, paso: 1, cara: 'h', en: v => [X(v.n), 168], de: x => (x - 40) / 260 * 50 }],
        lee: v => `$${v.n} + ${v.n} = ${2 * v.n}$ al juntarse dos gametos`,
        dice: v => (v.n === 46 ? 'Con 46, al unirse dos gametos el hijo tendría 92: demasiados.' : 'Dos gametos se juntan para formar al hijo, que debe volver a tener 46.'),
      }, 'La mitad: $46 \\div 2 = 23$. Al unirse dos gametos, cada núcleo del hijo vuelve a tener 46.'), prepara: 'icf-cn-herencia-2' },
    ],
    final: simMira('cel-final', 'Volvamos a las celdas **vacías** de Hooke. ¿Cómo se llegó a ver lo de adentro?', {}, [
      ['Las lentes mostraron el núcleo y poco más. Casi 300 años después, el microscopio electrónico dio el detalle.', {}],
      ['Albert Claude y George Palade vieron el interior: membranas, gránulos y mitocondrias.', { ve: 1, tres: 1 }],
      ['Christian de Duve descubrió los lisosomas al revés: primero midió lo que hacían.', { lis: 1 }],
      ['En 1974 los tres recibieron el Nobel de Medicina.', { nobel: 1 }],
      ['Las celdas de Hooke estaban vacías. Las tuyas trabajan mientras lees esto.', { viva: 1 }],
    ], 'Una célula viva no es una caja con cosas: cada parte **hace algo** y depende de las demás.'),
    cierre: 'Membrana y citoplasma en toda célula; núcleo solo en las eucariotas; cada organelo, su oficio.',
  });
  {
    const L = EXPLORA[E];
    L.practica['Un problema real'] = ['caza-error'];
    L.pasos.at(-1).texto = 'Esto fue lo que construiste. Te falta encontrar el error de otra persona, como en el examen.';
  }
  // Los pasos de la célula traen su propio «Comprobar» junto a la escena; los otros dos usan el de abajo.
  EXPLORA[E].pasos.forEach(p => { if (p.tipo === 'celula') delete p.revisa; });
  xpAvisa(E, [
    ['Mira letra por letra: ¿con quién hace pareja cada base del ADN? Recuerda que en el ARN no hay T.', []],
    ['Al juntarse dos gametos, el hijo debe quedar con los mismos cromosomas que tú. Mira cuánto da ahora la suma.', []],
  ]);
  inmSuma(E, { 'Qué tan pequeñas son': [inmHaz('microscopio', 'Acércate paso a paso hasta que el **virus**, de 0.1 µm, ocupe al menos la **cuarta parte** del campo.', { hasta: r => 0.1 / r.w >= 0.25, sol: { z: 9 }, predice: { q: 'Cuando el virus se ve grande, ¿qué pasa con la célula de cebolla?', ops: ['Se ve entera, muy grande', 'Ya no cabe en el campo', 'Se ve del mismo tamaño'], bien: 1, porque: 'La célula mide 50 µm: unas 500 veces más que el virus. El campo ya es mucho más pequeño que ella.' } }, 'Célula, bacteria y virus no son «igual de chiquitos»: entre la célula de cebolla y el virus hay unas 500 veces.')] });
}
