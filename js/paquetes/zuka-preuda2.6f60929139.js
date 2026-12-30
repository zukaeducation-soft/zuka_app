// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-pu-pb-1.js
// Preuniversitario · pu-pb-1 «Espacio muestral y Laplace» (Explora). Los ejemplos no son los de los ejercicios.
{
  const caras = (v, K) => [1, 2, 3, 4, 5, 6].map(n => K.r(26 + (n - 1) * 49, 60, 42, 42, v.s.includes(n) ? 'fA' : 'fc', 9) + K.t(47 + (n - 1) * 49, 88, n, v.s.includes(n) ? 'b tc' : 'b')).join('') + K.t(170, 32, v.p || '', 'ta');
  // Urna con r rojas (naranja) y a azules (verde).
  const urna = (v, K) => { const r = v.r, a = Math.round(v.a), n = r + a; let h = K.r(50, 20, 240, 130, 'fn', 18); for (let i = 0; i < n; i++) h += K.c(78 + (i % 7) * 31, 134 - Math.floor(i / 7) * 32, 13, i < r ? 'fF' : 'fA'); return h; };
  const escala = (v, K) => K.l(30, 90, 310, 90, 'gr') + [['0', 30], ['1/2', 170], ['1', 310]].map(([t, x]) => K.l(x, 84, x, 96) + K.t(x, 116, t, '')).join('') + K.t(30, 60, 'imposible', 's tm') + K.t(310, 60, 'seguro', 's tm') + K.f(v.f, K.c(30 + v.x * 280, 90, 9, 'fA') + K.t(Math.max(60, Math.min(285, 30 + v.x * 280)), 40, v.t || '', 'ta'));
  const D = { f: 6, c: 6, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], izq: 30, cw: 42, ch: 32 }, sum = { ...D, celda: (i, r, c) => String(r + c + 2) };
  const con = f => Array.from({ length: 36 }, (_, i) => i).filter(i => f(Math.floor(i / 6) + 1, i % 6 + 1));

  // Un dado de verdad: se encienden las caras que sirven.
  const vDado = (v, K) => {
    const PT = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]], e = Math.round(v.e);
    const sirve = n => (e === 1 || e === 2 ? n >= 3 : e === 3 ? n === 5 : true);
    let h = '';
    for (let n = 1; n <= 6; n++) {
      const x = 31 + (n - 1) * 55.6, y = 60 - (sirve(n) && (e > 0 && e < 4) ? 10 : 0);
      h += K.r(x - 23, y - 23, 46, 46, sirve(n) ? (e === 3 ? 'fg' : 'fa') : 'fc', 10) + PT[n - 1].map(([i, j]) => K.c(x + i * 12, y + j * 12, 4.2, 'fk')).join('');
    }
    const cuantos = e === 1 || e === 2 ? 4 : e === 3 ? 1 : 6;
    for (let i = 0; i < 6; i++) h += K.r(20 + i * 50, 100, 48, 20, i < cuantos ? (e === 3 ? 'fg' : 'fa') : 'fc', 4);
    return h + K.t(170, 146, ['6 resultados posibles', 'más de 2: sirven 4', 'P = 4/6 = 2/3', 'un 5: P = 1/6', 'favorables ÷ posibles'][e], 'b ta');
  };
  xpLec('pu-pb-1', [
    ['Favorables sobre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es una **fracción** de los casos.', { dib: vDado, v: { e: 0 }, alto: 160 }, [
        ['Un dado tiene seis resultados posibles, todos igual de fáciles.', { e: 0.01 }, '$6 \\text{ posibles}$'],
        ['¿Probabilidad de sacar más de 2? Sirven 3, 4, 5 y 6: cuatro casos.', { e: 1 }],
        ['Cuatro de seis: dos tercios.', { e: 2 }, '$P = \\tfrac46 = \\tfrac23$'],
        ['¿Y de sacar un 5? Un caso de seis.', { e: 3 }, '$P = \\tfrac16$'],
        ['Favorables arriba, posibles abajo. Vale si todos los casos son igual de fáciles.', { e: 4 }],
      ], '$P = \\tfrac{\\text{casos favorables}}{\\text{casos posibles}}$, con casos igual de fáciles.'),
      xpHaz('dibujo', 'Una urna tiene 5 bolas naranjas. Echa verdes hasta que sacar naranja tenga probabilidad un tercio.', { dib: urna, v: { r: 5, a: 2 }, metas: { a: 10 }, alto: 205, manijas: [{ k: 'a', min: 0, max: 16, paso: 1, et: 'verdes' }],
        lee: v => `$P(\\text{naranja}) = \\tfrac{5}{${5 + v.a}}$`, dice: v => `Hay ${5 + v.a} bolas y 5 son naranjas.` }, 'Un tercio: 5 de 15, así que hacen falta 10 verdes.')],
    ['Dos dados: la tabla',
      xpMira('rejilla', 'Segunda idea: con dos dados los casos son **36 parejas**.', sum, [
        ['La fila es un dado y la columna, el otro. Cada casilla dice la suma.', {}, '$6 \\cdot 6 = 36$'],
        ['La suma 7 sale en seis casillas.', { on: con((a, b) => a + b === 7) }, '$P(7) = \\tfrac{6}{36} = \\tfrac16$'],
        ['La suma 12 sale en una sola: 6 y 6.', { luz: con((a, b) => a + b === 12) }, '$P(12) = \\tfrac{1}{36}$'],
        ['Por eso 7 es la suma más fácil: hay más maneras de lograrla.', {}],
        ['Ojo: 3 y 4 no es la misma casilla que 4 y 3. Son dos casos.', { luz: [15, 20] }],
      ], 'Dos dados: 36 parejas ordenadas. No todas las sumas son igual de probables.'),
      xpHaz('rejilla', 'Pinta los resultados en que la suma es 5.', { ...D, meta: con((a, b) => a + b === 5), lee: c => `$\\tfrac{${c.filter(x => x).length}}{36}$`, dice: () => 'La fila es el primer dado; la columna, el segundo.' }, '1+4, 2+3, 3+2 y 4+1: $\\tfrac{4}{36} = \\tfrac19$.')],
    ['De imposible a seguro',
      xpMira('dibujo', 'Tercera idea: toda probabilidad está **entre 0 y 1**.', { dib: escala, v: { x: 0, f: 0, t: '' }, alto: 130 }, [
        ['Cero es imposible: sacar un 7 con un dado corriente.', { f: 1, t: 'un 7' }, '$P = \\tfrac06 = 0$'],
        ['Uno es seguro: sacar un número menor que 7.', { x: 1, t: 'menor que 7' }, '$P = \\tfrac66 = 1$'],
        ['Un medio es tan fácil como difícil: sacar par.', { x: 0.5, t: 'par' }, '$P = \\tfrac36 = \\tfrac12$'],
        ['Sacar más de 1 está muy cerca de lo seguro.', { x: 5 / 6, t: 'más de 1' }, '$P = \\tfrac56$'],
        ['Si al hacer la cuenta te da más de 1, algo quedó mal.', {}],
      ], '0 es imposible, 1 es seguro, y ninguna probabilidad pasa de 1.'),
      xpHaz('fichas', 'Se saca una ficha al azar de A, B, C, D. Pon la probabilidad de cada cosa.', { slots: [{ x: 66, y: 58, w: 90, et: 'que sea Z' }, { x: 170, y: 58, w: 90, et: 'que sea B' }, { x: 274, y: 58, w: 90, et: 'una letra' }], fichas: ['0', '1/4', '1', '1/2', '4'], meta: ['0', '1/4', '1'], alto: 106, pista: 'No hay Z; hay una B entre cuatro; todas son letras.' }, 'Imposible 0, una de cuatro $\\tfrac14$, y seguro 1.')],
    ['Ahora sí, un problema',
      xpHaz('rejilla', 'Se saca una tarjeta del 1 al 12. Pinta las favorables a «sale un número **primo**».', { f: 3, c: 4, cw: 56, ch: 44, celda: i => String(i + 1), meta: [1, 2, 4, 6, 10], lee: c => `$P = \\tfrac{${c.filter(x => x).length}}{12}$`, dice: c => (c[0] ? 'El 1 no es primo.' : c[8] ? 'El 9 es 3 por 3.' : 'Primo: solo lo dividen 1 y él mismo.') }, '2, 3, 5, 7 y 11: $\\tfrac{5}{12}$.')],
  ], 'Favorables sobre posibles, 36 parejas con dos dados, y siempre entre 0 y 1.');
}
;
//#archivo js/explora-pu-pb-2.js
// Preuniversitario · pu-pb-2 «Complemento e independencia» (Explora). Los ejemplos no son los de los ejercicios.
{
  const barra = (v, K) => K.r(24, 60, 292, 44, 'fg', 6) + K.r(24, 60, 292 * v.p, 44, 'fa', 6) + (v.p > 0.12 ? K.t(24 + 146 * v.p, 88, v.ta, '') : '') + K.f(v.f, K.t(24 + 292 * (v.p + 1) / 2, 88, v.tb, '')) + K.t(24, 46, v.ea || '', 's ta', 'start') + K.f(v.f, K.t(316, 46, v.eb || '', 's tg', 'end'));
  // Bolsa con r naranjas y g verdes, y los pasos de la cuenta.
  const bolsa = (v, K) => { let h = K.r(30, 30, 130, 120, 'fn', 16); const n = Math.round(v.r) + v.g; for (let i = 0; i < n; i++) h += K.c(56 + (i % 4) * 26, 130 - Math.floor(i / 4) * 30, 11, i < Math.round(v.r) ? 'fF' : 'fA'); return h + v.l.map((t, i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(246, 56 + i * 44, t, i === 2 ? 'B ta' : 'b'))).join(''); };
  const grid = (f, c, o) => ({ f, c, cw: 50, ch: 42, ...o });

  xpLec('pu-pb-2', [
    ['El complemento',
      xpMira('dibujo', 'Empecemos por la idea: lo que pasa y lo que **no** pasa completan 1.', { dib: barra, v: { p: 0.2, f: 0, ta: '1/5', tb: '4/5', ea: 'gana', eb: 'no gana' }, alto: 125 }, [
        ['La probabilidad de ganar una rifa es un quinto.', {}],
        ['La de no ganar es todo lo demás: cuatro quintos.', { f: 1 }, '$1 - \\tfrac15 = \\tfrac45$'],
        ['Si la de ganar sube al 60 %, la de no ganar baja al 40 %.', { p: 0.6, ta: '60 %', tb: '40 %' }, '$100\\,\\% - 60\\,\\% = 40\\,\\%$'],
        ['Sirve para «al menos uno»: es más fácil contar cuándo no sale ninguno.', { ea: 'al menos uno', eb: 'ninguno', p: 0.8, ta: '1 − ninguno', tb: '' }, '$P(\\text{al menos uno}) = 1 - P(\\text{ninguno})$'],
      ], '$P(\\text{no A}) = 1 - P(A)$. «Al menos uno» es 1 menos «ninguno».'),
      xpHaz('rejilla', 'Se lanzan dos monedas. Pinta los casos en que sale **al menos una** cara.', grid(2, 2, { cw: 70, ch: 56, filas: ['1.ª cara', '1.ª sello'], cols: ['2.ª cara', '2.ª sello'], izq: 84, celda: i => ['CC', 'CS', 'SC', 'SS'][i], meta: [0, 1, 2], lee: c => `$\\tfrac{${c.filter(x => x).length}}{4}$`, dice: () => 'Solo falla si las dos son sello.' }), 'Solo SS falla: $1 - \\tfrac14 = \\tfrac34$.')],
    ['Independientes: se multiplican',
      xpMira('rejilla', 'Segunda idea: si una cosa no afecta a la otra, las probabilidades **se multiplican**.', grid(4, 6, { cw: 44, ch: 36, estados: 3, rot: ['', '', ''] }), [
        ['Un cuadro de 24 casillas es el total. Llueve con probabilidad un medio: tres columnas.', { x: [0, 1, 2, 6, 7, 8, 12, 13, 14, 18, 19, 20] }, '$\\tfrac12$'],
        ['El bus llega tarde con probabilidad un cuarto, llueva o no: una fila.', { luz: [0, 1, 2, 3, 4, 5] }, '$\\tfrac14$'],
        ['Que pasen las dos cosas es el cruce: tres casillas.', { on: [0, 1, 2], luz: [0, 1, 2, 3, 4, 5] }],
        ['Tres de 24 es un octavo: un medio por un cuarto.', {}, '$\\tfrac12 \\cdot \\tfrac14 = \\tfrac{3}{24} = \\tfrac18$'],
      ], 'Si A y B son independientes, $P(A \\text{ y } B) = P(A) \\cdot P(B)$.'),
      xpHaz('rejilla', 'A pasa con probabilidad dos tercios y B, con un cuarto; son independientes. Pinta el cruce: «A y B».', grid(4, 3, { cw: 62, ch: 40, cols: ['A', 'A', 'no A'], filas: ['B', 'no B', 'no B', 'no B'], izq: 60, meta: [0, 1], lee: c => `$\\tfrac{${c.reduce((a, b) => a + b, 0)}}{12}$`, dice: () => 'Dos de las tres columnas, y de ellas una de las cuatro filas.' }), '$\\tfrac23 \\cdot \\tfrac14 = \\tfrac{2}{12} = \\tfrac16$.')],
    ['Sin devolver: cambia la bolsa',
      xpMira('dibujo', 'Tercera idea: si no se devuelve, el segundo paso es con **otra bolsa**.', { dib: bolsa, v: { r: 3, g: 2, l: ['3/5', '2/4', '3/10'], n: 0 }, alto: 170 }, [
        ['Una bolsa con 3 bolas naranjas y 2 verdes. Se sacan dos, sin devolver.', {}],
        ['La primera es naranja con probabilidad tres quintos.', { n: 1 }, '$\\tfrac35$'],
        ['Ahora quedan 2 naranjas y 2 verdes: la segunda, dos cuartos.', { r: 2, n: 2 }, '$\\tfrac24$'],
        ['Las dos naranjas: se multiplican. Tres décimos.', { n: 3 }, '$\\tfrac35 \\cdot \\tfrac24 = \\tfrac{6}{20} = \\tfrac{3}{10}$'],
        ['Si se devolviera la primera, sería tres quintos otra vez: nueve veinticincoavos.', { r: 3, l: ['3/5', '3/5', '9/25'] }, '$\\tfrac35 \\cdot \\tfrac35 = \\tfrac{9}{25}$'],
      ], 'Sin devolver: en el segundo paso hay una bola menos, abajo y (si salió de ese color) arriba.'),
      xpHaz('fichas', 'Hay 5 fichas verdes y 3 negras. Se sacan dos sin devolver. Pon la probabilidad de cada paso y la de que las dos sean verdes.', { slots: [{ x: 66, y: 58, w: 88, et: '1.ª verde' }, { x: 170, y: 58, w: 88, et: '2.ª, tras verde' }, { x: 274, y: 58, w: 88, et: 'las dos' }], fichas: ['5/8', '4/7', '5/14', '5/7', '25/64', '4/8'], meta: ['5/8', '4/7', '5/14'], alto: 106, pista: 'Después de sacar una verde quedan 4 verdes de 7 fichas.' }, '$\\tfrac58 \\cdot \\tfrac47 = \\tfrac{20}{56} = \\tfrac{5}{14}$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ana acierta 2 de cada 3 tiros y Beto, 1 de cada 2. Tiran una vez, cada uno por su lado. Pon la probabilidad de que falle cada uno y de que acierte al menos uno.', { slots: [{ x: 66, y: 58, w: 88, et: 'falla Ana' }, { x: 170, y: 58, w: 88, et: 'falla Beto' }, { x: 274, y: 58, w: 92, et: 'al menos uno' }], fichas: ['1/3', '1/2', '5/6', '1/6', '2/3', '7/6'], meta: ['1/3', '1/2', '5/6'], alto: 106, pista: 'Fallan los dos con probabilidad 1/3 · 1/2.' }, 'Fallan los dos: $\\tfrac13 \\cdot \\tfrac12 = \\tfrac16$; al menos uno: $1 - \\tfrac16 = \\tfrac56$.')],
  ], 'El complemento completa 1, lo independiente se multiplica, y sin devolver cambia la bolsa.');
}
;
//#archivo js/explora-pu-el-1.js
// Preuniversitario · pu-el-1 «Prelectura» (Explora). Textos cortos propios: no son los de los ejercicios.
{
  const HIELO = { cab: ['Lo que el hielo recuerda', 'Grupo de glaciología de una universidad', 'Revista de divulgación', 'Marzo de 2025'],
    paras: [['Cada invierno, la nieve que cae sobre un nevado se aplasta y se vuelve una capa de hielo.', 'En esa capa quedan atrapados el polvo y el aire de aquel año.', 'Por eso, perforar un nevado es como leer un diario del clima.']] };

  xpLec('pu-el-1', [
    ['Los bordes del texto',
      xpMira('hoja', 'Empecemos por la idea: antes de leer un texto se leen **sus bordes**.', { ...HIELO, tapa: true }, [
        ['El texto está tapado. Solo se ven sus bordes: título, autor, fuente y fecha.', {}],
        ['El título anuncia el tema: algo sobre lo que el hielo guarda.', { luz: ['t'] }],
        ['El autor dice quién habla: científicos que estudian los glaciares.', { luz: ['a'] }],
        ['La fuente dice para qué se escribió: una revista de divulgación explica.', { luz: ['f'] }],
        ['La fecha dice de cuándo son los datos.', { luz: ['d'] }],
        ['Con eso se apuesta: explicará qué guarda el hielo. Y al destaparlo, así es.', { luz: [2], tapa: false }],
      ], 'El título anuncia el tema; el autor, quién habla; la fuente, para qué; la fecha, de cuándo es.'),
      xpHaz('hoja', 'Subraya los **dos** bordes que anuncian que este texto va a **defender una postura**.', { modo: 'toca', meta: ['t', 'f'], cab: ['Prohibir los patines no arregla los andenes', 'Vecina del barrio', 'Columna de opinión', 'Mayo de 2025'], paras: [],
        pista: 'Quién firma y cuándo no dicen si habrá postura. Busca dónde se toma partido y qué clase de texto es.' }, 'Un título que toma partido y una columna de opinión anuncian que se va a defender algo.')],
    ['La fuente dice para qué',
      xpMira('hoja', 'Segunda idea: el mismo tema cambia según **de dónde viene** el texto.', { letras: ['A', 'B', 'C'], paras: [['Informe técnico de la empresa de acueducto.'], ['Columna de opinión de un periódico.'], ['Testimonio en un libro de memorias.']] }, [
        ['Tres textos sobre el mismo río. Todavía no hemos leído ninguno.', {}],
        ['Un informe técnico registra: dirá cuánta agua lleva y qué tan limpia está.', { luz: [0], nota: { 0: 'registra datos' } }],
        ['Una columna de opinión defiende: dirá qué se debería hacer con el río.', { luz: [1], nota: { 1: 'defiende una postura' } }],
        ['Un testimonio cuenta: dirá cómo era crecer junto al río.', { luz: [2], nota: { 2: 'cuenta lo vivido' } }],
        ['Al texto que explica se le llama expositivo; al que cuenta, narrativo.', {}],
        ['¿Buscas un dato? Sirve más la fuente que mide y, entre esas, la más reciente.', { luz: [0] }],
        ['Por eso la fuente dice qué buscar, y también qué no esperar.', {}],
      ], 'Un informe registra, la divulgación explica, una columna defiende y un testimonio cuenta.'),
      xpHaz('hoja', 'Pon al margen para qué se escribió cada texto.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['contar lo vivido', 'explicar algo', 'defender una postura'], meta: [1, 2, 0],
        paras: [['«Por qué flotan los barcos de hierro», revista de ciencia para jóvenes.'], ['«El tren sí vale la pena», editorial de un diario.'], ['«Mis años en el faro», memorias de un farero.']], pista: 'Alguno no va ahí. Mira otra vez la fuente de cada uno, no solo el tema.' }, 'La fuente y el título, juntos, dicen para qué se escribió.')],
    ['La vista rápida',
      xpMira('hoja', 'Tercera idea: antes de leer todo, se pasa la vista por **el comienzo de cada párrafo**.', { paras: [['Los pulpos tienen tres corazones.', 'Dos llevan la sangre a las branquias y el otro, al resto del cuerpo.'], ['Su inteligencia también sorprende.', 'En los acuarios abren frascos y reconocen a quien los alimenta.'], ['Sin embargo, viven poco.', 'La mayoría no pasa de dos años.']] }, [
        ['Este texto tiene tres párrafos. No hace falta leerlos completos todavía.', {}],
        ['Se leen solo los comienzos: con eso se sabe de qué trata cada uno.', { luz: [0, 2, 4] }],
        ['Quedan tres pistas al margen: el cuerpo, la inteligencia y la vida.', { nota: { 0: 'cuerpo', 1: 'inteligencia', 2: 'cuánto viven' } }],
        ['Si preguntan qué hacen con los frascos, ya sabes a qué párrafo ir.', { luz: [3] }],
        ['También ayudan las palabras que se repiten: muestran el tema.', {}],
      ], 'El comienzo de cada párrafo y las palabras que se repiten dicen dónde está cada cosa.'),
      xpHaz('hoja', 'Solo ves los comienzos. Subraya el párrafo al que irías para saber **cuánto cuesta** mantener un huerto.', { modo: 'toca', meta: [2], paras: [['Los huertos de azotea empezaron como un pasatiempo.'], ['Hoy alimentan comedores enteros.'], ['Sostenerlos, eso sí, exige dinero y tiempo.'], ['Por eso algunos edificios reparten las tareas.']], pista: 'Ese comienzo anuncia otra cosa. Busca el que habla de lo que hace falta para mantenerlos.' }, 'Un buen comienzo anuncia lo que sigue: allá se vuelve a buscar el dato.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Antes de leer «Cinco mitos sobre el café», de una revista de salud, **tacha** las dos preguntas que el texto seguramente **no** va a responder.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['¿Qué creencias falsas hay sobre el café?'], ['¿Qué sintió la autora la primera vez que lo probó?'], ['¿Le hace daño al corazón?'], ['¿Cuál es la mejor cafetería de la ciudad?']], pista: 'Alguna de las tachadas sí cabe en un texto que corrige creencias sobre la salud. Busca las que pedirían otra clase de texto.' }, 'Los bordes dicen qué esperar del texto y también qué no.')],
  ], 'Antes de leer: los bordes para apostar el tema y el propósito, y una vista rápida para saber dónde está cada cosa.');
}
;
//#archivo js/explora-pu-el-2.js
// Preuniversitario · pu-el-2 «Idea central y mapa del texto» (Explora). Textos cortos propios.
xpLec('pu-el-2', [
  ['Una idea por párrafo',
    xpMira('hoja', 'Empecemos por la idea: cada párrafo tiene **una idea** que reúne lo demás.', { paras: [['En el patio del colegio, el piso llega a cincuenta grados al mediodía.', 'Los niños se quedan en los pasillos y las canchas están vacías.', 'Un patio sin árboles es un patio que no se puede usar.']] }, [
      ['Tres oraciones. ¿Cuál dice lo que dice todo el párrafo?', {}],
      ['La primera es un dato: cuánto calienta el piso.', { luz: [0], sello: { 0: 'dato' } }],
      ['La segunda es una consecuencia: las canchas vacías.', { luz: [1], sello: { 1: 'consecuencia' } }],
      ['La última las reúne: sin árboles, el patio no sirve. Esa es la idea.', { luz: [2], sello: { 2: 'idea' } }],
      ['La idea puede estar al final, al principio o en la mitad: no hay puesto fijo.', { luz: [2] }],
      ['Quedarse en un detalle es poco; decir que no debería haber patios es de más.', {}],
    ], 'La idea reúne lo que dicen las demás: ni un detalle suelto ni más de lo que dice el párrafo.'),
    xpHaz('hoja', 'Subraya la oración que **reúne** a las demás.', { modo: 'toca', meta: [1], paras: [['La nueva línea de buses ahorra veinte minutos por viaje.', 'Pero llegar más rápido no sirve si nadie puede subirse.', 'A las seis de la mañana pasan llenos y la fila da la vuelta a la manzana.', 'Muchos terminan yéndose a pie.']], pista: 'Esa aporta un dato o un caso. Busca la que los demás datos, juntos, hacen ver.' }, 'Los datos y los casos apoyan; la idea es lo que todos juntos hacen ver.')],
  ['El mapa del texto',
    xpMira('hoja', 'Segunda idea: una nota al margen por párrafo arma **el mapa** del texto.', { paras: [['Las abejas polinizan buena parte de lo que comemos.'], ['Sin embargo, su número cae cada año.'], ['Además, cada vez hay menos flores silvestres.'], ['Por eso conviene dejar franjas de flores junto a los cultivos.']] }, [
      ['Cuatro párrafos de los que solo vemos el comienzo.', {}],
      ['El primero dice por qué importan las abejas.', { luz: [0], nota: { 0: 'dice por qué importa' } }],
      ['«Sin embargo» opone: aquí aparece el problema.', { luz: [1], nota: { 1: 'plantea el problema' } }],
      ['«Además» suma otra cosa en la misma dirección.', { luz: [2], nota: { 2: 'suma otro problema' } }],
      ['«Por eso» saca una consecuencia: la propuesta.', { luz: [3], nota: { 3: 'propone algo' } }],
      ['Las palabras que retoman, como «su número», van después de lo que retoman.', { luz: [1] }],
      ['Lo que se defiende es la tesis; lo que otros discuten, una objeción; rematar es cerrar con la tesis.', {}],
    ], '«Sin embargo» opone, «además» suma, «por eso» concluye: el comienzo dice qué hace el párrafo.'),
    xpHaz('hoja', 'Pon al margen qué **hace** cada párrafo.', { modo: 'margen', rotulos: ['propone algo', 'responde a quien no está de acuerdo', 'da una razón', 'dice lo que defiende'], meta: [3, 2, 1, 0],
      paras: [['El recreo del colegio debería durar más.'], ['La razón es sencilla: moverse ayuda a concentrarse.'], ['Algunos dicen que se pierde clase; pero una clase sin atención también se pierde.'], ['Por eso conviene probar un mes con diez minutos más.']], pista: 'Algún rótulo no va ahí. Mira cómo empieza cada párrafo: ¿afirma, explica, contesta o propone?' }, 'El mapa dice qué hace cada párrafo, no de qué habla.')],
  ['Lo que sostiene y lo que adorna',
    xpMira('hoja', 'Tercera idea: un resumen se queda con lo que **sostiene** la idea central y suelta lo demás.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Leer en voz alta mejora la lectura.'], ['Obliga a ir despacio y a no saltarse palabras.'], ['La maestra usaba un libro de tapas verdes.'], ['Al oírse, uno nota lo que no entendió.'], ['Eran las cuatro de la tarde.']] }, [
      ['La primera es la idea central: leer en voz alta mejora la lectura.', { luz: [0], nota: { 0: 'idea central' } }],
      ['Ir despacio la sostiene: es una razón.', { luz: [1], nota: { 1: 'apoyo' } }],
      ['Oírse también la sostiene: otra razón.', { luz: [3], nota: { 3: 'apoyo' } }],
      ['El color del libro y la hora son ciertos, pero si se quitan, nada se cae.', { luz: [2, 4] }],
      ['Se tachan. Lo que queda es el resumen.', { tacha: [2, 4] }],
      ['Y un buen título dice lo mismo en pocas palabras: «Leer en voz alta sirve».', { luz: [0] }],
    ], 'La prueba: quita la oración. Si la idea central pierde apoyo, era importante; si no, era adorno.'),
    xpHaz('hoja', 'Idea central: «Al mercado se puede ir en bicicleta». **Tacha** las dos oraciones que no la sostienen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Hay una ciclorruta que llega hasta la puerta.'], ['El mercado se fundó hace ochenta años.'], ['Los domingos venden flores.'], ['Adentro hay dónde dejar la bicicleta con llave.']], pista: 'Alguna de las tachadas sí sostiene la idea. Quita cada una y mira si sigue siendo fácil llegar en bicicleta.' }, 'Lo cierto no siempre es importante: importa lo que sostiene.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración que dice la **idea central** de todo el texto.', { modo: 'toca', meta: [4], paras: [['El museo abre hasta tarde los jueves.', 'Ese día entran más estudiantes que en toda la semana.'], ['Además, la mitad llega sin que nadie se lo haya pedido.', 'Una guía cuenta que algunos vuelven con sus abuelos.'], ['Cuando el horario se acomoda a la gente, la gente va al museo.']], pista: 'Esa vale para una parte. Busca la que explica por igual los dos primeros párrafos.' }, 'La idea central del texto reúne las ideas de sus párrafos.')],
], 'Una idea por párrafo, una nota al margen que diga qué hace, y para el resumen solo lo que sostiene.');
;
//#archivo js/explora-pu-el-3.js
// Preuniversitario · pu-el-3 «Tiempo y preguntas EXCEPTO» (Explora). Textos cortos propios.
{
  // Barra de minutos: l lectura, q preguntas, r repaso; m: la pregunta difícil que se come el resto.
  const barra = (v, K) => {
    const T = v.t, X = x => 24 + 292 * x / T, tr = (a, b, cls, s) => (b - a > 0.1 ? K.r(X(a), 70, X(b) - X(a), 46, cls, 6) + (b - a > 1.6 ? K.t(X((a + b) / 2), 98, s, 's') : '') : '');
    let h = K.r(24, 70, 292, 46, 'fn', 6) + tr(0, v.l, 'fa', 'leer') + tr(v.l, v.l + v.q, 'fg', v.m > 0.5 ? '' : 'responder') + tr(v.l + v.q, v.l + v.q + v.r, 'fA', v.m > 0.5 ? '' : 'repasar') + K.f(v.m, K.r(X(v.l), 70, (X(T) - X(v.l)) * v.m, 46, 'fF', 6) + K.t(X(v.l) + (X(T) - X(v.l)) / 2, 98, 'una sola pregunta', 's'));
    for (let k = 0; k <= T; k += T > 12 ? 2 : 1) h += K.l(X(k), 120, X(k), 126, 'lm') + (k % (T > 12 ? 4 : 2) === 0 ? K.t(X(k), 142, k, 's tm') : '');
    return h + K.t(170, 46, `${T} minutos`, 's ta');
  };
  xpLec('pu-el-3', [
    ['El tiempo',
      xpMira('dibujo', 'Empecemos por la idea: el tiempo se **reparte antes** de empezar.', { dib: barra, v: { t: 18, l: 0, q: 0, r: 0, m: 0 }, alto: 160 }, [
        ['Un texto con ocho preguntas y 18 minutos para todo.', {}],
        ['Primero, una lectura completa: cinco minutos.', { l: 5 }],
        ['Después, las preguntas, volviendo siempre al texto: once minutos.', { q: 11 }],
        ['Y dos minutos para repasar las que quedaron marcadas.', { r: 2 }],
        ['El error es quedarse en una difícil: se come el tiempo de las demás.', { m: 1 }],
        ['Mejor: marcarla, seguir y volver al final con el tiempo que quede.', { m: 0 }],
      ], 'Leer una vez, responder volviendo al texto, marcar la difícil y no dejar nada en blanco.'),
      xpHaz('dibujo', 'Tienes **12** minutos. Deja **4** para leer y **1** para repasar; lo demás es para responder. Mueve los dos deslizadores.', { dib: (v, K) => barra({ t: 12, l: v.l, q: v.q, r: 12 - v.l - v.q, m: 0 }, K), v: { l: 1, q: 3 }, alto: 260, manijas: [{ k: 'l', min: 1, max: 6, paso: 1, et: 'minutos para leer' }, { k: 'q', min: 2, max: 8, paso: 1, et: 'minutos para responder', limita: v => v.l + v.q <= 12 }], metas: { l: 4, q: 7 }, limita: v => v.l + v.q <= 12 }, 'La mayor parte del tiempo es para responder con el texto a la vista.')],
    ['Volver al párrafo',
      xpMira('hoja', 'Segunda idea: en una pregunta **EXCEPTO**, tres opciones están en el texto y una no.', { letras: ['1', '2', 'a', 'b', 'c', 'd'], paras: [['El faro se encendía con aceite y lo cuidaba una familia.'], ['Hoy funciona con energía solar y se vigila a distancia.'], ['tenía cuidadores'], ['usaba aceite'], ['recibe turistas'], ['usa energía solar']] }, [
        ['«Del faro se dice todo lo siguiente, EXCEPTO». Se subraya la palabra que manda.', {}],
        ['Tenía cuidadores: está en el párrafo 1. Se descarta.', { luz: [0, 2], tacha: [2], nota: { 2: 'párrafo 1' } }],
        ['Usaba aceite: también en el párrafo 1. Se descarta.', { luz: [0, 3], tacha: [3], nota: { 3: 'párrafo 1' } }],
        ['Energía solar: está en el párrafo 2. Se descarta.', { luz: [1, 5], tacha: [5], nota: { 5: 'párrafo 2' } }],
        ['Recibe turistas: puede ser cierto, pero el texto no lo dice.', { luz: [4], nota: { 4: 'en ninguno' } }],
        ['La que se queda sin párrafo es la respuesta.', { luz: [4] }],
      ], 'En EXCEPTO cada opción busca su párrafo. La que no lo encuentra es la respuesta.'),
      xpHaz('hoja', '«Todo lo siguiente se dice de la laguna, EXCEPTO». **Tacha** las tres opciones que sí tienen párrafo.', { modo: 'tacha', letras: ['1', '2', 'a', 'b', 'c', 'd'], quietos: [0, 1], meta: [2, 4, 5], paras: [['La laguna se alimenta de tres quebradas y en ella anidan patos.'], ['Desde hace un año está prohibido pescar.'], ['anidan aves'], ['se puede nadar'], ['recibe agua de quebradas'], ['no se puede pescar']], pista: 'Alguna de las tachadas no está en el texto. Vuelve a los párrafos 1 y 2 y busca cada una.' }, 'Que algo suene lógico no basta: tiene que estar escrito.')],
    ['La intrusa disfrazada',
      xpMira('hoja', 'Tercera idea: si la pregunta nombra **un párrafo**, solo vale lo que está ahí.', { letras: ['1', '2', 'a', 'b', 'c'], paras: [['El páramo guarda agua en su musgo y la suelta poco a poco.'], ['Las quemas y el ganado lo secan; por eso hay guardas.'], ['guarda agua'], ['hay guardas'], ['las quemas le hacen daño']] }, [
        ['«Según el párrafo 2, se dice todo, EXCEPTO». La orden nombra un párrafo.', { luz: [1] }],
        ['Que hay guardas y que las quemas dañan está ahí: se descartan.', { tacha: [3, 4], luz: [1] }],
        ['Guarda agua sí está en el texto, pero en el párrafo 1.', { luz: [0, 2], nota: { 2: 'otro párrafo' } }],
        ['Como la orden pide el 2, esa es la respuesta, aunque suene conocida.', { luz: [2] }],
        ['Ojo: «lo dice» es estar escrito; «se deduce» es tener que pensarlo con lo escrito.', { limpia: true }],
        ['Que da agua aun después de la lluvia no está escrito: se deduce de «poco a poco».', { luz: [0] }],
        ['Y una opción falsa se desmiente con una oración que diga lo contrario.', {}],
      ], 'Lo que está en otro párrafo no cuenta. Y deducir es sacar algo de lo escrito, sin inventar.'),
      xpHaz('hoja', 'Marca al margen: ¿el texto lo dice, se deduce de él o no está? El texto: «La panadería abre a las cinco; a las siete ya no hay pan».', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['no está', 'se deduce', 'lo dice'], meta: [1, 2, 0], paras: [['El pan se vende rápido.'], ['La panadería abre a las cinco.'], ['El pan es barato.']], pista: 'Alguno no va ahí. Pregúntate: ¿está escrito, sale de lo escrito o habría que inventarlo?' }, 'Escrito, deducido o inventado: tres cosas distintas.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Según el **párrafo 1**, el taller hace todo lo siguiente, EXCEPTO». Subraya la respuesta.', { modo: 'toca', letras: ['1', '2', 'a', 'b', 'c'], quietos: [0, 1], meta: [3], paras: [['En el taller reparan radios viejos y enseñan a soldar.'], ['Los sábados regalan piezas sueltas a los colegios.'], ['dar clases de soldadura'], ['donar piezas'], ['arreglar aparatos']], pista: 'Esa sí está en el párrafo 1, quizá con otras palabras. Busca la que solo aparece en otro lado.' }, 'La orden manda: primero qué pide y dónde; después, las opciones.')],
  ], 'Reparte el tiempo, lee la orden, lleva cada opción a su párrafo y no dejes nada en blanco.');
}
;
//#archivo js/explora-pu-tt-1.js
// Preuniversitario · pu-tt-1 «Tipologías» (Explora). Textos cortos propios.
xpLec('pu-tt-1', [
  ['Cuatro maneras',
    xpMira('hoja', 'Empecemos por la idea: con las palabras se pueden hacer **cuatro cosas** distintas.', { letras: ['A', 'B', 'C', 'D'], paras: [['Anoche un búho entró al dormitorio y nadie pudo dormir.'], ['El búho es pequeño, pardo y tiene los ojos amarillos.'], ['El búho gira la cabeza porque sus ojos no se mueven.'], ['El colegio debería conservar el árbol viejo, porque allí vive el búho.']] }, [
      ['Cuatro oraciones sobre el mismo búho. Cada una hace algo distinto.', {}],
      ['La primera cuenta algo que pasó: narra. Se nota en el tiempo y en la acción.', { luz: [0], nota: { 0: 'narra' } }],
      ['La segunda muestra cómo es: describe. Se nota en colores y formas.', { luz: [1], nota: { 1: 'describe' } }],
      ['La tercera dice cómo funciona: explica. También se llama expositiva.', { luz: [2], nota: { 2: 'explica' } }],
      ['La cuarta pide algo y da una razón: argumenta. «Debería» la delata.', { luz: [3], nota: { 3: 'argumenta' } }],
    ], 'Narrar es contar; describir, mostrar; explicar, decir cómo funciona; argumentar, defender.'),
    xpHaz('hoja', 'Pon al margen qué hace cada oración.', { modo: 'margen', letras: ['A', 'B', 'C', 'D'], rotulos: ['explica', 'argumenta', 'narra', 'describe'], meta: [3, 2, 1, 0], paras: [['La feria huele a naranja y está llena de toldos verdes.'], ['El domingo se cayó un toldo y todos corrieron a levantarlo.'], ['Los toldos deberían ir amarrados, porque el viento es fuerte.'], ['El toldo se infla porque el aire entra por debajo.']], pista: 'Alguno no va ahí. Pregunta: ¿cómo es?, ¿qué pasó?, ¿qué hay que hacer? o ¿cómo funciona?' }, 'La misma feria sirve para narrar, describir, explicar o argumentar.')],
  ['Las pistas',
    xpMira('hoja', 'Segunda idea: cada tipología deja **pistas en las palabras**.', { paras: [['Primero se calienta el agua;', 'después se agrega la sal', 'y al final se apaga.'], ['Llegó tarde, saludó y se sentó.'], ['Es una casa baja, azul, con olor a madera.'], ['Vale la pena arreglarla porque aún sirve.']] }, [
      ['Cuatro trozos. Busquemos la pista de cada uno.', {}],
      ['«Primero», «después», «al final»: pasos en orden. Explica un proceso.', { luz: [0, 1, 2], nota: { 0: 'pasos' } }],
      ['«Llegó», «saludó», «se sentó»: acciones en pasado. Narra.', { luz: [3], nota: { 1: 'acciones pasadas' } }],
      ['«Baja», «azul», «olor»: lo que se ve y se huele. Describe.', { luz: [4], nota: { 2: 'sensaciones' } }],
      ['«Vale la pena… porque»: un juicio y su razón. Argumenta.', { luz: [5], nota: { 3: 'juicio y razón' } }],
      ['Si cambias la pista, cambia la tipología: «arregló la casa» ya narra.', {}],
    ], 'Pasos: explica. Acciones en pasado: narra. Sensaciones: describe. «Debería» o «porque» con un juicio: argumenta.'),
    xpHaz('hoja', 'Subraya las **dos** oraciones que narran.', { modo: 'toca', meta: [1, 3], paras: [['La laguna es redonda y oscura.', 'Mi tío la cruzó a nado una sola vez.', 'El fondo se oscurece porque la luz no llega.'], ['Salió temblando y no quiso volver.', 'Deberían poner un aviso en la orilla.']], pista: 'Alguna de las subrayadas no cuenta una acción que ya pasó. Busca los verbos en pasado con alguien que hace algo.' }, 'Narrar necesita que pase algo en el tiempo.')],
  ['Se mezclan',
    xpMira('hoja', 'Tercera idea: un texto mezcla tipologías, pero **una manda**.', { paras: [['El parque tiene bancas rotas y una fuente seca.'], ['El mes pasado se cayó un niño.'], ['Las bancas se pudren porque nadie las pinta.'], ['Por eso, el barrio debería adoptar el parque.']] }, [
      ['Este texto empieza describiendo el parque.', { luz: [0], nota: { 0: 'describe' } }],
      ['Después narra una caída.', { luz: [1], nota: { 1: 'narra' } }],
      ['Y explica por qué se dañan las bancas.', { luz: [2], nota: { 2: 'explica' } }],
      ['Al final pide: todo lo anterior estaba para llegar ahí.', { luz: [3], nota: { 3: 'argumenta' } }],
      ['Por eso predomina la argumentación: es el propósito de todo el texto.', { luz: [3] }],
      ['Una crónica también mezcla: relata, describe, da voz a testigos y a veces cierra con una postura.', {}],
    ], 'Predomina la tipología que organiza todo el texto, no la que ocupa más renglones.'),
    xpHaz('hoja', 'Subraya la oración que dice el **propósito de todo** el texto.', { modo: 'toca', meta: [3], paras: [['La panadería de la esquina abre a las cuatro.', 'Ayer se quedó sin harina y cerró a las siete.'], ['El pan se endurece porque pierde agua.'], ['Conviene comprarle a ella, para que no desaparezca.']], pista: 'Esa sirve a una parte. Busca aquello para lo que se dijeron las demás.' }, 'Pregunta para qué está cada parte: casi siempre, todas sirven a una.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'De estas cuatro oraciones, dos **explican** el eco y dos son de otra tipología. **Tacha** esas dos.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['El sonido choca contra la montaña y regresa.'], ['Aquella tarde mi hermana gritó su nombre tres veces.'], ['Todos deberíamos gritar al menos una vez en un cañón.'], ['Si la pared está muy cerca, el eco no se distingue del grito.']], pista: 'Alguna de las tachadas sí dice cómo funciona el eco. Busca la que cuenta y la que pide.' }, 'Explicar es decir cómo funciona, sin contar ni pedir.')],
], 'Narrar, describir, explicar y argumentar: busca la pista en las palabras y pregunta cuál manda en todo el texto.');
;
//#archivo js/explora-pu-tt-2.js
// Preuniversitario · pu-tt-2 «Géneros del examen» (Explora). Textos cortos propios.
xpLec('pu-tt-2', [
  ['Quién habla y para qué',
    xpMira('hoja', 'Empecemos por la idea: el **género** se reconoce por quién habla y para qué.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Yo vi crecer el puerto desde mi ventana.'], ['Cerrar el puerto fue un error.'], ['El agua sube dos veces al día por la atracción de la Luna.'], ['A las cinco de la mañana, el muelle ya olía a café.'], ['—¿Extraña el mar? —Todos los días.']] }, [
      ['Alguien cuenta lo que vivió, en primera persona: testimonio.', { luz: [0], nota: { 0: 'testimonio' } }],
      ['Alguien juzga algo de actualidad y firma: artículo de opinión.', { luz: [1], nota: { 1: 'opinión' } }],
      ['Se explica ciencia para quien no es experto: texto divulgativo.', { luz: [2], nota: { 2: 'divulgativo' } }],
      ['Se relata con hora y lugar: crónica.', { luz: [3], nota: { 3: 'crónica' } }],
      ['Preguntas y respuestas, dos voces: entrevista.', { luz: [4], nota: { 4: 'entrevista' } }],
      ['Y un ensayo reflexiona con calma alrededor de una tesis.', {}],
    ], 'Testimonio: lo vivido. Opinión: un juicio. Divulgación: ciencia. Crónica: hora y lugar. Entrevista: dos voces.'),
    xpHaz('hoja', 'Pon al margen el género de cada fragmento.', { modo: 'margen', letras: ['A', 'B', 'C', 'D'], rotulos: ['crónica', 'divulgativo', 'opinión', 'testimonio'], meta: [1, 3, 0, 2], paras: [['La miel no se daña porque tiene muy poca agua.'], ['Yo aprendí a nadar el año de la creciente.'], ['Era mediodía en la plaza y el desfile aún no llegaba.'], ['Subir el pasaje sin mejorar los buses es una burla.']], pista: 'Alguno no va ahí. ¿Explica, cuenta su propia vida, relata con hora y lugar, o juzga?' }, 'La voz y el propósito dicen el género.')],
  ['Dos voces y sus signos',
    xpMira('hoja', 'Segunda idea: en una entrevista, los **signos** dicen quién habla.', { paras: [['Sara Díaz arregla relojes hace veinte años.'], ['—¿Por qué relojes?'], ['—Por una razón: me gusta oír que algo vuelve a andar.'], ['—¿Y cuáles prefiere?', '—Los viejos.']] }, [
      ['El periodista presenta: habla de ella como «ella».', { luz: [0], nota: { 0: 'periodista' } }],
      ['La raya da el turno. Aquí pregunta el periodista.', { luz: [1], nota: { 1: 'periodista' } }],
      ['Otra raya: ahora responde Sara, en primera persona.', { luz: [2], nota: { 2: 'Sara' } }],
      ['Los dos puntos anuncian lo que viene: cuál es la razón.', { luz: [2] }],
      ['Los signos de pregunta abren y cierran lo que se pregunta.', { luz: [3] }],
      ['A veces la raya cambia en el mismo renglón: cambia la voz.', { luz: [4] }],
    ], 'La raya da el turno, los dos puntos anuncian y los de pregunta encierran lo que se pregunta.'),
    xpHaz('hoja', 'Subraya las **dos** oraciones que dice la entrevistada.', { modo: 'toca', meta: [2, 4], paras: [['Elena Ruiz pinta murales desde niña.', '—¿Qué es lo más difícil?', '—Esperar a que el muro se seque.'], ['Se ríe y mira sus manos.', '—Yo nunca aprendí a esperar.']], pista: 'Alguna de las subrayadas no es suya: alguien la presenta, la mira o le pregunta. Busca sus respuestas.' }, 'Quien presenta, describe o pregunta es el periodista.')],
  ['A qué apunta una palabra',
    xpMira('hoja', 'Tercera idea: palabras como «ese», «ella» o «lo» **apuntan** a algo ya nombrado.', { unidos: true, paras: [['Sara compró ', 'un reloj', ' y ', 'una lupa', '. ', 'Lo', ' abrió con cuidado y con ', 'ella', ' buscó la pieza rota.']] }, [
      ['«Lo abrió». ¿Qué abrió? Hay que volver atrás.', { luz: [5] }],
      ['Se prueba cada opción: «abrió un reloj» tiene sentido.', { luz: [1, 5] }],
      ['«Lo» es masculino y singular, como «un reloj».', { luz: [1, 5] }],
      ['«Con ella buscó»: femenino y sirve para mirar. Apunta a la lupa.', { luz: [3, 7] }],
      ['Dos palabras pueden apuntar a lo mismo, o cada una a algo distinto.', {}],
      ['Reemplaza, lee la oración entera y revisa que concuerde.', {}],
    ], 'Para saber a qué apunta una palabra, pon cada opción en su lugar y lee toda la oración.'),
    xpHaz('hoja', 'Subraya aquello a lo que apunta «**esta**».', { modo: 'toca', unidos: true, meta: [3], quietos: [0, 2, 4, 5, 6], paras: [['El taller tiene ', 'un banco', ' junto a ', 'una ventana', '. Por ', 'esta', ' entra la luz de la mañana.']], pista: 'Prueba: ¿por un banco entra la luz?' }, 'Concuerda en género y, sobre todo, tiene sentido.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'El género anticipa las preguntas. De un **testimonio** sobre una mudanza, tacha las dos preguntas que **no** esperarías.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['¿Qué sintió al dejar su casa?'], ['¿Cuál es la fórmula para calcular la carga?'], ['¿Por qué tuvo que irse?'], ['¿Qué ley propone el autor?']], pista: 'Alguna de las tachadas sí se responde con una vida contada. Busca las que pedirían ciencia o una postura.' }, 'En un testimonio se pregunta por lo vivido: qué sintió y por qué pasó.')],
], 'Quién habla y para qué dicen el género; los signos, los turnos; y cada «ese» o «lo» apunta a algo ya dicho.');
;
//#archivo js/explora-pu-tt-3.js
// Preuniversitario · pu-tt-3 «Estructura y testimonio» (Explora). Textos cortos propios.
xpLec('pu-tt-3', [
  ['Cómo está armado',
    xpMira('hoja', 'Empecemos por la idea: un texto está **armado por piezas**, y cada una cumple un papel.', { paras: [['El parque debería cerrar más tarde.'], ['De noche es cuando la gente sale del trabajo.'], ['Algunos dicen que es peligroso.'], ['Pero donde hay luz y gente, hay menos peligro.']] }, [
      ['Este texto argumenta. Veamos sus piezas.', {}],
      ['Lo que defiende es la tesis.', { luz: [0], nota: { 0: 'tesis' } }],
      ['La razón que la apoya es un argumento.', { luz: [1], nota: { 1: 'argumento' } }],
      ['Lo que dirían otros en contra es el contraargumento.', { luz: [2], nota: { 2: 'contraargumento' } }],
      ['Y la respuesta lo contesta: «pero…».', { luz: [3], nota: { 3: 'respuesta' } }],
      ['Un texto que cuenta una vida se arma distinto: antes, cambio y después.', {}],
    ], 'Argumentar: tesis, argumento, contraargumento y respuesta. Contar una vida: antes, cambio y después.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', rotulos: ['contraargumento', 'tesis', 'respuesta', 'argumento'], meta: [1, 3, 0, 2], paras: [['El salón debería tener plantas.'], ['Las plantas refrescan el aire.'], ['Hay quienes creen que ensucian.'], ['Sin embargo, basta regarlas con cuidado.']], pista: 'Alguno no va ahí. ¿Qué se pide, con qué razón, qué dicen otros y cómo se les contesta?' }, 'Cada pieza responde a otra: por eso el orden importa.')],
  ['La voz del testimonio',
    xpMira('hoja', 'Segunda idea: el testimonio suena a **alguien que habla** de su vida.', { paras: [['Yo salí del pueblo a los quince.', 'Uno a esa edad no sabe nada, ¿sí me entiende?'], ['Un día llegó una carta.', 'Entonces decidí volver.'], ['Ahora siembro otra vez.']] }, [
      ['«Yo salí»: primera persona. Quien habla lo vivió.', { luz: [0], nota: { 0: 'antes' } }],
      ['«Uno», «¿sí me entiende?»: así se habla. Son marcas de oralidad.', { luz: [1], sello: { 1: 'oralidad' } }],
      ['«Uno» parece cualquiera, pero habla de sí misma.', { luz: [1] }],
      ['«Un día» marca el momento del cambio.', { luz: [2, 3], nota: { 1: 'cambio' } }],
      ['«Ahora» marca el después.', { luz: [4], nota: { 2: 'después' } }],
      ['Las palabras de tiempo ordenan la vida que se cuenta.', {}],
    ], 'Primera persona, marcas de oralidad como «uno» y palabras de tiempo que ordenan la vida.'),
    xpHaz('hoja', 'Subraya las **dos** oraciones con marcas de oralidad.', { modo: 'toca', meta: [1, 3], paras: [['Yo manejaba un bus escolar.', 'Mire, uno ahí aprende a tener paciencia.'], ['Los niños subían en la misma esquina.', 'Eran terribles, pues, pero qué se le va a hacer.']], pista: 'Alguna de las subrayadas no tiene muletillas del habla. Léelas en voz alta: ¿en cuáles parece que te conversan?' }, 'Las marcas de oralidad dejan oír la voz.')],
  ['Género o cita',
    xpMira('hoja', 'Tercera idea: «testimonio» puede ser **todo el texto** o solo **una cita** adentro.', { letras: ['A', 'B'], paras: [['Yo fui telegrafista treinta años.', 'Mandé miles de mensajes que nunca leí.'], ['La oficina de telégrafos debería ser un museo.', '«Yo mandé miles de mensajes», cuenta Ana Vega.', 'Esa memoria merece un techo.']] }, [
      ['En A habla la misma persona de principio a fin.', { luz: [0, 1] }],
      ['Todo el texto es su voz: el género es testimonio.', { luz: [0, 1], nota: { 0: 'testimonio' } }],
      ['En B escribe otra persona, que defiende algo.', { luz: [2, 4] }],
      ['Solo deja hablar un momento a Ana: es una cita testimonial.', { luz: [3], sello: { 3: 'cita' } }],
      ['B sigue siendo un texto de opinión, aunque tenga una cita.', { nota: { 1: 'opinión con una cita' } }],
      ['A veces quien habla pregunta sin esperar respuesta: es una pregunta retórica.', {}],
    ], 'El género lo da quien habla en todo el texto. Una pregunta retórica no pide un dato: señala algo.'),
    xpHaz('hoja', 'Subraya la **pregunta retórica**: la que no espera que le contesten.', { modo: 'toca', meta: [3], paras: [['«¿Qué hora es?», le preguntó al vecino.', '«¿Me ayuda con la maleta?», dijo después.'], ['Había perdido el bus, el dinero y los papeles.', '«¿Y ahora quién podría creerme?», pensó en voz alta.']], pista: 'Esa no pregunta, o alguien puede contestarla con un dato o con un gesto. Busca la que no espera contestación.' }, 'Si una respuesta sonaría rara, la pregunta es retórica.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la **cita testimonial** de este artículo.', { modo: 'toca', meta: [2], paras: [['El molino de agua lleva dos siglos en pie.', 'Cerrarlo sería perder una escuela.'], ['«Yo aprendí a contar con los bultos de maíz», dice Pedro, el molinero.', 'Su historia es la de muchos.', 'Por eso hay que cuidarlo.']], pista: 'Esa la dice quien escribe el artículo. Busca dónde habla en primera persona alguien que lo vivió.' }, 'La cita deja oír al testigo; el artículo sigue siendo de quien lo escribe.')],
], 'Mira cómo está armado el texto, quién habla en todo y quién solo en una cita.');
;
//#archivo js/explora-pu-ie.js
// Preuniversitario · lectura, mundo 3 «Información explícita» (Explora): pu-ie-1 a pu-ie-4. Textos cortos propios.
xpLec('pu-ie-1', [
  ['La palabra clave',
    xpMira('hoja', 'Empecemos por la idea: «según el texto» pide un dato **escrito**. No se recuerda: se busca.', { paras: [['El faro se encendió por primera vez en 1907.'], ['Lo cuidaban dos familias que se turnaban cada mes.'], ['Su luz se ve a 30 kilómetros.']] }, [
      ['Pregunta: ¿cada cuánto se turnaban? No respondas de memoria.', {}],
      ['Se saca una palabra clave: «turnaban».', {}],
      ['Se pasa la vista buscando solo eso.', { luz: [1], nota: { 1: 'turnos' } }],
      ['Ahí está: cada mes. El dato queda señalado.', { luz: [1] }],
      ['Si preguntan por una fecha o una distancia, la pista es un número.', { luz: [0, 2] }],
    ], 'Saca una palabra clave de la pregunta (un nombre, una cifra) y vuelve al texto a buscarla.'),
    xpHaz('hoja', 'Subraya la oración que responde: ¿**cuánto** pesa la campana?', { modo: 'toca', meta: [2], paras: [['La campana llegó en un barco en 1820.', 'La subieron entre cuarenta hombres.'], ['Pesa novecientos kilos.', 'Suena dos veces al día.']], pista: 'Esa trae un dato, pero de otra cosa. La palabra clave es «pesa».' }, 'El dato está escrito: solo hay que encontrarlo.')],
  ['Datos que se juntan',
    xpMira('hoja', 'Segunda idea: a veces la respuesta necesita **dos datos** de oraciones distintas.', { paras: [['Al torneo llegaron 48 equipos.', 'La lluvia obligó a cambiar de cancha.'], ['De ellos, 30 venían de otros municipios.']] }, [
      ['Pregunta: ¿cuántos equipos eran del mismo municipio?', {}],
      ['Nadie lo dice en una sola oración.', {}],
      ['Aquí está el total.', { luz: [0], sello: { 0: 'total' } }],
      ['Y aquí los que venían de afuera.', { luz: [2], sello: { 2: 'de afuera' } }],
      ['Se juntan: 48 menos 30 son 18.', { luz: [0, 2] }],
      ['La lluvia es cierta, pero no hace falta.', { luz: [1] }],
    ], 'Si no está en una oración, mira si sale de juntar dos. Lo demás se deja quieto.'),
    xpHaz('hoja', 'Subraya las **dos** oraciones que se juntan para saber cuántos años duró abierto el teatro.', { modo: 'toca', meta: [0, 3], paras: [['El teatro abrió en 1931.', 'Tenía doscientas sillas rojas.'], ['Allí cantó una vez una niña del barrio.', 'Cerró sus puertas en 1986.']], pista: 'Alguna de las subrayadas no habla de cuándo abrió ni de cuándo cerró.' }, 'Un comienzo y un final: dos datos, una respuesta.')],
  ['Ni más ni menos que lo escrito',
    xpMira('hoja', 'Tercera idea: al volver, se compara **verbo por verbo**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Los vecinos pidieron un semáforo y la oficina prometió estudiarlo.'], ['Los vecinos pidieron un semáforo.'], ['La oficina instaló un semáforo.'], ['La oficina dijo que lo estudiaría.']] }, [
      ['Arriba, lo que dice el texto. Abajo, tres opciones.', { luz: [0] }],
      ['«Pidieron» está tal cual.', { luz: [0, 1], nota: { 1: 'lo dice' } }],
      ['«Instaló» no es «prometió estudiar». Cambió el verbo.', { luz: [0, 2], tacha: [2] }],
      ['«Dijo que lo estudiaría» usa otras palabras para lo mismo.', { luz: [0, 3], nota: { 3: 'lo mismo' } }],
      ['Una opción falsa se descarta con la oración que la contradice.', { luz: [0] }],
      ['Y si algo no está escrito pero sale de lo escrito, se deduce.', {}],
    ], '«Pidió» no es «logró». Compara el verbo de la opción con el del texto.'),
    xpHaz('hoja', 'El texto: «El club **propuso** abrir los lunes». **Tacha** las dos opciones que no dice.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['El club abre los lunes.'], ['El club hizo una propuesta.'], ['Se planteó abrir los lunes.'], ['Los lunes el club se llena.']], pista: 'Alguna de las tachadas sí sale de «propuso abrir los lunes». Proponer no es hacer.' }, 'Proponer, pedir o prometer no es hacer.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración que responde: ¿**por qué** cambiaron de lugar la feria?', { modo: 'toca', meta: [3], paras: [['La feria del libro reúne a sesenta editoriales.', 'Este año se hizo en la plaza cubierta.'], ['Duró cuatro días y la entrada fue gratis.', 'La lluvia del año pasado había dañado muchas cajas.']], pista: 'Esa dice qué pasó, no por qué se cambió. Busca lo que había salido mal antes.' }, 'La pregunta dice qué clase de dato buscar: cuánto, cuándo o por qué.')],
], 'Palabra clave, volver al texto, juntar si hace falta y comparar verbo por verbo.');

xpLec('pu-ie-2', [
  ['Lo mismo, con otras palabras',
    xpMira('hoja', 'Empecemos por la idea: parafrasear es decir **lo mismo** con otras palabras.', { letras: ['1', 'a', 'b', 'c'], paras: [['Muchos jóvenes prefieren oír un podcast que leer el periódico.'], ['A bastantes muchachos les gusta más oír un podcast.'], ['Los jóvenes ya no leen.'], ['Los podcast duran media hora.']] }, [
      ['Arriba, el original. ¿Cuál de las tres dice lo mismo?', { luz: [0] }],
      ['«Muchos» es «bastantes» y «prefieren» es «les gusta más»: es fiel.', { luz: [0, 1], nota: { 1: 'fiel' } }],
      ['«Ya no leen» dice más de lo dicho: exagera.', { luz: [2], nota: { 2: 'dice de más' } }],
      ['La duración no estaba: agrega.', { luz: [3], nota: { 3: 'agrega' } }],
      ['Cambian las palabras; lo que se dice, no.', { luz: [0, 1] }],
    ], 'Una paráfrasis fiel no agrega ni quita: solo cambia las palabras.'),
    xpHaz('hoja', 'Original: «Casi siempre llueve en abril». Subraya la paráfrasis **fiel**.', { modo: 'toca', meta: [1], letras: ['A', 'B', 'C', 'D'], paras: [['En abril llueve todos los días.'], ['La lluvia es habitual en abril.'], ['A veces llueve en abril.'], ['Abril es el mes más triste.']], pista: 'Esa cambia cuánto llueve o agrega algo. Busca la que conserve «casi siempre».' }, '«Casi siempre» y «habitual» miden lo mismo.')],
  ['El alcance',
    xpMira('hoja', 'Segunda idea: las trampas cambian **cuánto** o **hasta dónde**.', { letras: ['A', 'B', 'C'], paras: [['Algunos…', 'varios…', 'muchos…', 'todos.'], ['Puede…', 'suele…', 'siempre.'], ['Reduce…', 'elimina.']] }, [
      ['Estas palabras miden. Van de menos a más.', {}],
      ['De «algunos» a «todos» hay mucho trecho.', { luz: [0, 3], nota: { 0: 'cuántos' } }],
      ['«Puede» o «suele» no es «siempre».', { luz: [4, 5, 6], nota: { 1: 'qué tan seguido' } }],
      ['«Reduce» deja algo; «elimina» no deja nada.', { luz: [7, 8], nota: { 2: 'hasta dónde' } }],
      ['Si la opción sube o baja de escalón, ya no es fiel.', {}],
      ['Otra trampa: «sugiere» propone; «demuestra» asegura.', {}],
    ], 'Cuida las palabras que miden: cuántos, qué tan seguido y hasta dónde.'),
    xpHaz('hoja', 'Original: «El filtro **puede reducir** el ruido». **Tacha** las dos que cambian el alcance.', { modo: 'tacha', meta: [1, 2], letras: ['A', 'B', 'C', 'D'], paras: [['Con el filtro es posible que haya menos ruido.'], ['El filtro acaba con el ruido.'], ['El filtro siempre baja el ruido.'], ['Quizá el filtro disminuya el ruido.']], pista: 'Alguna de las tachadas conserva «puede» y «reducir». Busca la que asegura o la que elimina.' }, '«Puede» es quizá; «reducir» es menos, no nada.')],
  ['Las bisagras también dicen',
    xpMira('hoja', 'Tercera idea: al decirlo con otras palabras, se conserva **cómo se unen** las ideas.', { paras: [['El bus se varó;', 'por eso llegamos tarde.'], ['El bus se varó;', 'sin embargo, llegamos a tiempo.'], ['El bus se varó.', 'Además, llovía.'], ['Solo había una salida:', 'caminar.']] }, [
      ['«Por eso»: lo segundo resulta de lo primero.', { luz: [0, 1], nota: { 0: 'resulta' } }],
      ['«Sin embargo»: lo segundo va en contra de lo esperado.', { luz: [2, 3], nota: { 1: 'se opone o limita' } }],
      ['«Además»: se suma otra cosa del mismo lado.', { luz: [4, 5], nota: { 2: 'suma' } }],
      ['Los dos puntos anuncian lo que viene; las rayas meten una aclaración o ejemplos.', { luz: [6, 7], nota: { 3: 'anuncia' } }],
      ['Cambiar la bisagra cambia lo que se dice, aunque las palabras sean las mismas.', {}],
    ], '«Por eso» resulta, «sin embargo» limita y «además» suma: la paráfrasis conserva esa relación.'),
    xpHaz('hoja', 'Pon al margen cómo se une lo segundo con lo primero.', { modo: 'margen', rotulos: ['se opone', 'resulta', 'suma'], meta: [1, 2, 0], paras: [['Dejó la ventana abierta; por eso se mojó el libro.'], ['Es barato. Además, dura años.'], ['Es viejo; sin embargo, funciona.']], pista: 'Alguno no va ahí. Mira la palabra que une las dos mitades.' }, 'La relación entre las ideas también se parafrasea.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Original: «Varios estudios **sugieren** que caminar **ayuda** a la memoria». Subraya la fiel.', { modo: 'toca', meta: [2], letras: ['A', 'B', 'C', 'D'], paras: [['Está demostrado que caminar da memoria.'], ['Todos los estudios recomiendan caminar.'], ['Algunas investigaciones apuntan a que caminar favorece la memoria.'], ['Sin caminar no hay memoria.']], pista: 'Esa asegura, generaliza o exagera. Busca la que propone sin asegurar.' }, 'Mismo número, misma seguridad, misma fuerza.')],
], 'Otras palabras, el mismo alcance y la misma relación entre las ideas.');

xpLec('pu-ie-3', [
  ['Verdadero no es «dicho»',
    xpMira('hoja', 'Empecemos por la idea: algo puede ser **verdad** y aun así **no estar en el texto**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Los murciélagos de la cueva salen al anochecer y comen frutas.'], ['Salen cuando oscurece.'], ['Son mamíferos.'], ['Le temen a la luz.']] }, [
      ['Arriba, todo lo que dice el texto.', { luz: [0] }],
      ['«Salen cuando oscurece»: está, con otras palabras.', { luz: [0, 1], nota: { 1: 'lo dice' } }],
      ['«Son mamíferos»: es verdad, pero aquí nadie lo dijo.', { luz: [2], nota: { 2: 'no lo dice' } }],
      ['«Le temen a la luz»: suena lógico. Tampoco está.', { luz: [3], nota: { 3: 'no lo dice' } }],
      ['La pregunta que salva: ¿dónde lo dice?', { luz: [0] }],
    ], 'Para aceptar una opción, señala la frase que la dice. Si no puedes, no está.'),
    xpHaz('hoja', 'Texto: «La tortuga vuelve cada año a la misma playa a poner sus huevos». **Tacha** las dos que **no** dice.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Regresa todos los años.'], ['Vive más de cien años.'], ['Está en peligro.'], ['Pone huevos en la playa.']], pista: 'Alguna de las tachadas sí está en el texto, aunque con otras palabras.' }, 'Que lo sepas tú no significa que lo diga el texto.')],
  ['Los huecos que uno llena',
    xpMira('hoja', 'Segunda idea: sin darnos cuenta, **llenamos huecos** con lo que sabemos.', { paras: [['Inés llegó empapada', 'y colgó el abrigo.'], ['Su tío usa hojas de sauce para el dolor,', 'como hacía su madre.']] }, [
      ['Uno piensa: «Llovía». El texto no lo dice: pudo caer al río.', { luz: [0] }],
      ['El texto solo dice que llegó empapada.', { luz: [0], sello: { 0: 'dicho' } }],
      ['Uno piensa: «El sauce cura». El texto tampoco lo dice.', { luz: [2] }],
      ['Dice que el tío lo usa, por tradición.', { luz: [2, 3], sello: { 3: 'dicho' } }],
      ['Que alguien haga algo no prueba que funcione.', {}],
      ['Advertir, pedir o creer no es asegurar.', {}],
    ], 'Que alguien lo haga, lo crea o lo pida no es que el texto lo afirme.'),
    xpHaz('hoja', 'Subraya la única opción que el texto **dice**: «Rosa le reza a la luna para que crezca su huerta».', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['La luna hace crecer las plantas.'], ['La huerta de Rosa está creciendo.'], ['Rosa no usa abono.'], ['Rosa le pide algo a la luna.']], pista: 'Esa llena un hueco. El texto solo cuenta lo que hace Rosa y para qué.' }, 'El texto cuenta lo que hace Rosa, no que funcione.')],
  ['En otro lugar o en ninguno',
    xpMira('hoja', 'Tercera idea: antes de decir «no está», **se busca** en todo el texto.', { letras: ['1', '2', 'a', 'b', 'c'], paras: [['El taller abrió en una cochera.'], ['Hoy ocupa una bodega y tiene seis mesas.'], ['empezó en una cochera'], ['tiene seis mesas'], ['vende por internet']] }, [
      ['«Según el párrafo 2, se dice todo, EXCEPTO».', { luz: [1] }],
      ['Las seis mesas están ahí: se descarta.', { luz: [1, 3], tacha: [3] }],
      ['La cochera está, pero en el párrafo 1.', { luz: [0, 2], nota: { 2: 'en otro' } }],
      ['Vender por internet no está en ninguno.', { luz: [4], nota: { 4: 'en ninguno' } }],
      ['Las dos quedan fuera del párrafo 2, por razones distintas.', { luz: [2, 4] }],
      ['Para entender una palabra como «ninguno», se busca a quién apunta.', {}],
    ], 'Está aquí, está en otro lado o no está: se decide buscando, no recordando.'),
    xpHaz('hoja', 'Pon al margen dónde está cada opción. Párrafo 1: «Es un pan de yuca». Párrafo 2: «Se hornea en hojas».', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['en ninguno', 'en el 1', 'en el 2'], meta: [2, 0, 1], paras: [['Se cocina envuelto.'], ['Se come con queso.'], ['Se hace con yuca.']], pista: 'Alguno no va ahí. Busca cada opción en los dos párrafos del enunciado.' }, 'Buscar antes de descartar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Texto: «Dos alumnos cambiaron de mesa y dicen que piensan quedarse». Subraya lo que **sí** se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sus notas mejoraron.'], ['Quieren seguir en la mesa nueva.'], ['La mesa vieja era incómoda.'], ['El profesor los movió.']], pista: 'Para aceptar esa tendrías que agregar algo que el texto no dice.' }, 'Solo lo leído: lo demás lo puso uno.')],
], 'Pregunta siempre: ¿dónde lo dice? Lo que solo suena bien se queda afuera.');

xpLec('pu-ie-4', [
  ['Cada idea tiene dueño',
    xpMira('hoja', 'Empecemos por la idea: en un texto hablan **varias voces**, y cada idea tiene dueño.', { paras: [['Según la entrenadora, faltó descanso.'], ['«Nos sobró confianza», dijo el capitán.'], ['A mi juicio, las dos cosas son ciertas.']] }, [
      ['Tres ideas sobre el mismo partido. ¿De quién es cada una?', {}],
      ['«Según la entrenadora»: la idea es de ella.', { luz: [0], nota: { 0: 'la entrenadora' } }],
      ['Comillas y «dijo»: son las palabras exactas del capitán.', { luz: [1], nota: { 1: 'el capitán' } }],
      ['«A mi juicio»: habla quien escribe, el autor.', { luz: [2], nota: { 2: 'el autor' } }],
      ['Otras marcas: sostiene, afirma, reconoce, a mi modo de ver.', {}],
    ], '«Según», las comillas y verbos como «sostiene» dicen de quién es la idea; «a mi juicio», que es del autor.'),
    xpHaz('hoja', 'Pon al margen de quién es cada idea.', { modo: 'margen', rotulos: ['el autor', 'la bióloga', 'el alcalde'], meta: [1, 2, 0], paras: [['El humedal se seca, sostiene la bióloga Paz.'], ['«Hay otras prioridades», respondió el alcalde.'], ['A mi modo de ver, sin agua no hay ninguna.']], pista: 'Alguno no va ahí. Busca el verbo o la marca junto a cada idea.' }, 'La marca manda: sin ella, la idea sería del autor.')],
  ['La trampa de la voz',
    xpMira('hoja', 'Segunda idea: el examen pone en boca de uno lo que dijo **otro**.', { letras: ['1', '2', 'a', 'b'], paras: [['Ruiz afirma que el tren es caro.'], ['Creo, en cambio, que es caro no tenerlo.'], ['El autor dice que el tren es caro.'], ['Ruiz dice que el tren es caro.']] }, [
      ['Dos voces: la de Ruiz y la de quien escribe.', { luz: [0, 1] }],
      ['La opción a: la idea está en el texto…', { luz: [0, 2] }],
      ['…pero no es del autor. Es falsa, aunque suene conocida.', { luz: [2], tacha: [2] }],
      ['La opción b le da la idea a su dueño.', { luz: [0, 3], nota: { 3: 'bien atribuida' } }],
      ['«Creo» es del autor: él piensa otra cosa.', { luz: [1] }],
      ['Por eso se revisan dos cosas: qué se dice y quién.', {}],
    ], 'No basta con que la idea esté: tiene que ser de quien dice la opción.'),
    xpHaz('hoja', 'Subraya la oración que podrías atribuir al **autor**.', { modo: 'toca', meta: [2], paras: [['Los taxistas alegan que perderán pasajeros.', 'Según un informe, hay menos trancones.'], ['Pienso que la ciudad gana tiempo para todos.', '«Ya era hora», comentó una ciclista.']], pista: 'Esa es de otra voz: mira «alegan», «según» o las comillas.' }, '«Pienso», «creo» y «a mi juicio» son del autor.')],
  ['Quién va antes y quién después',
    xpMira('hoja', 'Tercera idea: las **fechas** y las palabras que retoman ordenan lo que pasó.', { paras: [['En 2010 abrió la panadería.'], ['Dos años después llegó Luis,', 'el panadero de las trenzas.'], ['En 2015, Luis abrió la suya,', 'porque ya sabía el oficio.']] }, [
      ['Una fecha escrita es el punto de partida.', { luz: [0], nota: { 0: '2010' } }],
      ['«Dos años después» también es una fecha: 2012.', { luz: [1], nota: { 1: '2012' } }],
      ['Si un párrafo nombra a Luis como conocido, va después de presentarlo.', { luz: [2, 3] }],
      ['«Porque» dice qué trajo qué: es una cadena.', { luz: [3, 4], nota: { 2: '2015' } }],
      ['Primero aprende, después abre. La causa va antes.', { luz: [1, 3] }],
      ['Los dos puntos aclaran en qué consiste algo.', {}],
    ], 'Cuenta desde la fecha escrita; quien se menciona como conocido ya apareció; la causa va antes.'),
    xpHaz('hoja', 'Pon al margen el año de cada hecho.', { modo: 'margen', rotulos: ['2020', '2018', '2021'], meta: [1, 0, 2], paras: [['En 2018 se fundó el coro.'], ['Dos años después grabó un disco.'], ['Al año siguiente salió de gira.']], pista: 'Alguno no va ahí. Cuenta desde 2018, paso a paso.' }, '«Al año siguiente» se cuenta desde lo último que se dijo.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Según **la vecina**…» Subraya lo que dice ella y nadie más.', { modo: 'toca', meta: [3], paras: [['El parque estuvo cerrado un año.', 'La alcaldía asegura que fue por seguridad.'], ['«Fue por abandono», cuenta doña Luz, la vecina.', 'Según ella, los columpios llevaban meses rotos.'], ['Quizá las dos cosas sean ciertas.']], quietos: [2], pista: 'Esa es de otra voz. Busca a quién apunta «ella».' }, '«Según ella» retoma a la persona que se acaba de nombrar.')],
], 'Qué se dice, quién lo dice y cuándo pasó: las tres cosas se revisan.');
;
//#archivo js/explora-pu-in.js
// Preuniversitario · lectura, mundo 4 «Inferencia» (Explora): pu-in-1 a pu-in-4. Textos cortos propios.
xpLec('pu-in-1', [
  ['Leer entre líneas',
    xpMira('hoja', 'Empecemos por la idea: **inferir** es ver lo que el texto no dice, pero deja ver.', { paras: [['Cerró el paraguas', 'y se quitó los lentes llenos de vaho.', 'Dejó un charco en la entrada.']] }, [
      ['Nadie dice qué tiempo hacía.', {}],
      ['Pero hay un paraguas…', { luz: [0], sello: { 0: 'pista' } }],
      ['…unos lentes llenos de vaho…', { luz: [1], sello: { 1: 'pista' } }],
      ['…y un charco. Tres pistas para lo mismo: venía de la lluvia.', { luz: [2], sello: { 2: 'pista' } }],
      ['Eso es inferir: las pistas están en la página.', { luz: [0, 1, 2] }],
      ['El sentido de una palabra también se infiere de lo que la rodea.', {}],
    ], 'Una inferencia se apoya en pistas del texto: se puede señalar con el dedo.'),
    xpHaz('hoja', 'Subraya las **dos** pistas de que Marta **no esperaba** visita.', { modo: 'toca', meta: [1, 2], paras: [['Tocaron el timbre a las ocho.', 'Marta escondió los platos sucios.', 'Salió a abrir en pantuflas.'], ['Era su prima.', 'Traía un pan bajo el brazo.']], pista: 'Alguna de las subrayadas no muestra a Marta sorprendida. Busca lo que ella hace.' }, 'Lo que alguien hace deja ver lo que no dice.')],
  ['Inferencia o suposición',
    xpMira('hoja', 'Segunda idea: si la idea no tiene pista, es **suposición**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Iván revisa el correo cada cinco minutos y no toca el almuerzo.'], ['Está pendiente de una respuesta.'], ['Lo van a despedir.'], ['Está enamorado.']] }, [
      ['Arriba está lo que se ve.', { luz: [0] }],
      ['Que espera una respuesta se apoya en que revisa una y otra vez.', { luz: [0, 1], nota: { 1: 'inferencia' } }],
      ['Que lo van a despedir: no hay pista del trabajo.', { luz: [2], nota: { 2: 'suposición' } }],
      ['Que está enamorado: podría ser, pero lo pone uno.', { luz: [3], nota: { 3: 'suposición' } }],
      ['Que sea posible no basta: hace falta la pista.', { luz: [0] }],
    ], 'Si para sostenerla tienes que agregar algo tuyo, ya no es inferencia.'),
    xpHaz('hoja', 'Texto: «El perro duerme junto a la puerta desde que Leo viajó». **Tacha** las dos suposiciones.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['El perro espera a Leo.'], ['Leo no va a volver.'], ['El perro está apegado a Leo.'], ['Nadie más cuida al perro.']], pista: 'Alguna de las tachadas sí tiene pista: la puerta y el viaje.' }, 'La puerta es la pista: lo demás sobra.')],
  ['Gestos y cadenas',
    xpMira('hoja', 'Tercera idea: los relatos **muestran** lo que se siente y encadenan hechos.', { paras: [['Cerró la fábrica de la esquina.', 'Desde entonces,', 'la cafetería abre solo medio día.'], ['El dueño limpia mesas que ya están limpias.']] }, [
      ['Primero pasó algo: cerró la fábrica.', { luz: [0], nota: { 0: 'cadena' } }],
      ['«Desde entonces» une ese hecho con el que sigue.', { luz: [1] }],
      ['Abre menos: se deduce que tiene menos clientes.', { luz: [2] }],
      ['Y el gesto: limpia lo limpio. Está inquieto, aunque no lo diga.', { luz: [3], nota: { 1: 'gesto' } }],
      ['Un cambio también se muestra: alguien bota lo que antes guardaba.', {}],
      ['Pregunta siempre: ¿qué siente quien hace eso?', { luz: [3] }],
    ], '«Desde entonces» encadena hechos; un gesto deja ver lo que se siente.'),
    xpHaz('hoja', 'Subraya el gesto que muestra que Sofía está **nerviosa**.', { modo: 'toca', meta: [2], paras: [['Sofía llegó temprano al teatro.', 'Se sentó en la tercera fila.', 'Dobló el programa hasta volverlo un cuadrito.'], ['Había unas cien personas.', 'A las ocho se apagaron las luces.']], pista: 'Esa cuenta un hecho, pero no deja ver nervios. Busca qué hace con las manos.' }, 'Las manos hablan.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Texto: «Tomás bajó el precio dos veces y ya no canta al abrir el puesto». Subraya lo que **se infiere**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Tomás va a cerrar.'], ['A Tomás no le está yendo bien.'], ['Tomás perdió la voz.'], ['Los vecinos son tacaños.']], pista: 'Esa agrega algo que no tiene pista. Busca la que junta el precio y el canto.' }, 'Dos pistas, una inferencia.')],
], 'Pista en la página: inferencia. Sin pista: suposición. Y los gestos hablan.');

xpLec('pu-in-2', [
  ['Lo que se da por hecho',
    xpMira('hoja', 'Empecemos por la idea: un **presupuesto** es lo que la frase da por cierto sin decirlo.', { paras: [['Julia dejó de fumar.'], ['Volvió a llover.'], ['Ya es hora de que arreglen el puente.']] }, [
      ['«Dejó de fumar»: si antes no fumara, la frase no tendría sentido.', { luz: [0], nota: { 0: 'antes fumaba' } }],
      ['«Volvió a llover»: da por hecho que ya había llovido.', { luz: [1], nota: { 1: 'ya había llovido' } }],
      ['«Ya es hora»: da por hecho que no lo han arreglado.', { luz: [2], nota: { 2: 'sigue dañado' } }],
      ['Nadie lo afirma: se cuela sin discutirse.', {}],
      ['La prueba: ¿qué tiene que ser cierto para que se pueda decir así?', {}],
    ], 'Presupuesto: lo que tiene que ser cierto para que la frase tenga sentido.'),
    xpHaz('hoja', 'Pon al margen lo que da por hecho cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['antes vivía allí', 'ya había ganado', 'aún no llega'], meta: [1, 2, 0], paras: [['Ganó otra vez.'], ['Todavía la esperan.'], ['Ya no vive en el puerto.']], pista: 'Alguno no va ahí. Pregunta qué tuvo que pasar antes.' }, '«Otra vez», «todavía» y «ya no» cargan con algo de antes.')],
  ['Las palabras delatoras',
    xpMira('hoja', 'Segunda idea: hay palabras que casi siempre **cargan** un presupuesto.', { letras: ['A', 'B', 'C', 'D'], paras: [['por fin…', 'todavía…', 'ya no…'], ['otra vez…', 'volver a…', 'dejar de…'], ['Los reparan, como hacían sus abuelos.'], ['El pueblo sí sabe esperar.']] }, [
      ['«Por fin», «todavía», «ya no»: algo venía de antes.', { luz: [0, 1, 2] }],
      ['«Otra vez», «volver a», «dejar de»: se repite o se corta.', { luz: [3, 4, 5] }],
      ['Sin palabra de la lista: «como hacían sus abuelos» supone años.', { luz: [6], nota: { 2: 'comparación' } }],
      ['Y el «sí» que insiste responde a alguien que lo duda.', { luz: [7], nota: { 3: 'insiste' } }],
      ['Verbos como «saber» también: «sabe lo que vale» lo da por cierto.', {}],
      ['El examen lo dice así: da por sentado, supone, presupone.', {}],
    ], 'Busca «por fin», «todavía», «ya no», «dejar de»… y también comparaciones, un «sí» que insiste o «saber».'),
    xpHaz('hoja', 'Subraya las **dos** oraciones que dan algo por hecho.', { modo: 'toca', meta: [1, 3], paras: [['El teatro tiene cien sillas.', 'Por fin le pusieron techo.'], ['La entrada cuesta cinco mil.', 'La obra volvió a empezar tarde.']], pista: 'Alguna de las subrayadas solo informa. Busca las palabras que cargan con algo de antes.' }, '«Por fin» y «volvió a» traen historia.')],
  ['Dar por hecho no es decir',
    xpMira('hoja', 'Tercera idea: no confundas lo que **dice**, lo que **supone** y lo que no está.', { letras: ['1', 'a', 'b', 'c'], paras: [['La ludoteca dejó de cerrar los lunes.'], ['Antes cerraba los lunes.'], ['Ahora abre los lunes.'], ['Abre hasta la noche.']] }, [
      ['Arriba está la frase.', { luz: [0] }],
      ['Que ahora abre los lunes es lo que dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
      ['Que antes cerraba lo da por hecho.', { luz: [0, 1], nota: { 1: 'lo supone' } }],
      ['Hasta qué hora: ni lo dice ni lo supone.', { luz: [3], nota: { 3: 'no está' } }],
      ['Criticar una parte tampoco es rechazarlo todo.', {}],
      ['Una razón sostiene lo que se pide; un dato suelto, no.', {}],
    ], 'Lo que dice está escrito; lo que supone, tiene que ser cierto; lo demás no está.'),
    xpHaz('hoja', 'Frase: «El coro sigue ensayando en el garaje». **Tacha** las dos que ni dice ni supone.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['El coro ya ensayaba en el garaje.'], ['El garaje es pequeño.'], ['El coro canta mal.'], ['El coro ensaya hoy en el garaje.']], pista: 'Alguna de las tachadas sale de «sigue». ¿Qué tiene que ser cierto?' }, '«Sigue» dice que ahora y supone que antes.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La paciencia de los vecinos es más corta de lo que cree el alcalde». Subraya lo que **da por sentado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Los vecinos son pacientes.'], ['El alcalde es impaciente.'], ['El alcalde cree que tienen alguna paciencia.'], ['Los vecinos van a protestar.']], pista: 'Esa no hace falta para que la comparación tenga sentido. ¿Qué cree el alcalde?' }, 'Una comparación también presupone.')],
], 'Pregunta qué tiene que ser cierto para que se diga así: eso es lo que se da por hecho.');

xpLec('pu-in-3', [
  ['Encadenar hechos',
    xpMira('hoja', 'Empecemos por la idea: una causa **empuja** a la siguiente, como fichas de dominó.', { paras: [['Se secó la quebrada.'], ['Los molinos se quedaron sin agua.'], ['Los molineros buscaron otro oficio.'], ['El pan empezó a llegar de lejos.']] }, [
      ['Cuatro hechos. ¿Cuál empuja a cuál?', {}],
      ['Sin quebrada, los molinos se paran.', { luz: [0, 1], nota: { 0: 'empieza' } }],
      ['Sin molinos, los molineros se van a otra cosa.', { luz: [1, 2] }],
      ['Sin molineros, el pan viene de lejos.', { luz: [2, 3], nota: { 3: 'termina' } }],
      ['«Por eso», «con menos», «desde entonces» marcan la cadena.', {}],
      ['Y «porque» presenta la causa al revés: después del efecto.', {}],
    ], 'De cada hecho pregunta qué tuvo que pasar antes. «Por eso» trae el efecto; «porque», la causa.'),
    xpHaz('hoja', 'Pon al margen el lugar de cada hecho en la cadena.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['primero', 'segundo', 'tercero'], meta: [1, 2, 0], paras: [['La bodega se inundó.'], ['Se dañaron los libros.'], ['Se rompió un tubo.']], pista: 'Alguno no va ahí. ¿Qué tuvo que pasar antes de que la bodega se inundara?' }, 'El tubo, el agua, los libros.')],
  ['Después no es por',
    xpMira('hoja', 'Segunda idea: que algo pase **después** no prueba que pase **por** eso.', { paras: [['Estrenó zapatos y ganó el partido.'], ['Pintaron el puente y ese mes subió el arroz.'], ['Apagaron la estufa y se enfrió la sopa.']] }, [
      ['¿Ganó por los zapatos? Solo pasó después.', { luz: [0], nota: { 0: 'coincide' } }],
      ['¿El arroz subió por la pintura? Tampoco.', { luz: [1], nota: { 1: 'coincide' } }],
      ['¿La sopa se enfrió por apagar la estufa? Sí: eso la mantenía caliente.', { luz: [2], nota: { 2: 'causa' } }],
      ['La prueba: quita lo primero. ¿Lo segundo habría pasado igual?', {}],
      ['Si algo empezó antes, lo de después no pudo causarlo.', {}],
    ], 'Quita el primer hecho: si lo segundo pasaría igual, solo coinciden.'),
    xpHaz('hoja', 'Subraya la oración en la que hay una **causa** de verdad.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Compró un cuaderno rojo y pasó el examen.'], ['Cambió la luna y se dañó la nevera.'], ['Dejó la puerta abierta y entró el gato.'], ['Cantó un gallo y salió el sol.']], pista: 'Quita lo primero de esa: lo segundo habría pasado igual.' }, 'Con la puerta cerrada, el gato no entra.')],
  ['Nombrar no es afirmar',
    xpMira('hoja', 'Tercera idea: un texto a veces nombra una causa para **descartarla**.', { paras: [['Hay quien culpa al colegio del ruido.'], ['Pero el ruido empezó antes de que abriera.'], ['Lo que cambió fue la ruta de los camiones.']] }, [
      ['«Hay quien culpa»: no lo dice el autor, lo dicen otros.', { luz: [0], nota: { 0: 'lo que otros creen' } }],
      ['«Pero»: la desmiente. Empezó antes.', { luz: [1], nota: { 1: 'lo desmiente' } }],
      ['Y pone la causa de fondo.', { luz: [2], nota: { 2: 'la causa' } }],
      ['Una opción que culpe al colegio sería falsa, aunque esté nombrado.', { luz: [0], tacha: [0] }],
      ['Para descartarla, se señala la oración que la contradice.', { luz: [1] }],
      ['Que la ruta causó ruido se puede apoyar con hechos; un dato suelto no ayuda.', {}],
    ], '«Hay quien culpa… pero»: el autor nombra una causa para negarla.'),
    xpHaz('hoja', 'Subraya la oración con la causa que el autor **sí** acepta.', { modo: 'toca', meta: [2], paras: [['Dicen que el lago se secó por los pescadores.', 'Sin embargo, ellos se habían ido años antes.'], ['El agua se desvió para regar las fincas.', 'Hoy queda un barrizal.']], pista: 'Esa la dicen otros, la niega el autor o es la consecuencia.' }, 'Entre «dicen que» y «sin embargo», busca lo que el autor afirma.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La tienda cerró en mayo; las ventas venían cayendo desde enero, cuando abrieron la plaza». **Tacha** las dos causas que **no** sirven.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1, 2], paras: [['La plaza le quitó clientes.'], ['Mayo es un mal mes.'], ['El cierre hizo caer las ventas.']], pista: 'Alguna de las tachadas sí encaja: mira qué pasó en enero.' }, 'Lo que pasó después (el cierre) no pudo causar lo de antes.')],
], 'Encadena hechos del texto, desconfía de lo que solo pasó después y distingue nombrar de afirmar.');

xpLec('pu-in-4', [
  ['Mostrar, no nombrar',
    xpMira('hoja', 'Empecemos por la idea: en un relato, lo que se siente casi nunca se **nombra**: se **muestra**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Estoy muy triste.'], ['Dejó su silla en el mismo sitio, aunque estorbaba.'], ['Infló el pecho al oír su nombre.'], ['Se encogió de hombros: «Ya qué».']] }, [
      ['«Estoy triste» lo nombra: no hay nada que descubrir.', { luz: [0], nota: { 0: 'lo nombra' } }],
      ['Dejar la silla de alguien que no está: nostalgia.', { luz: [1], nota: { 1: 'nostalgia' } }],
      ['Inflar el pecho: orgullo.', { luz: [2], nota: { 2: 'orgullo' } }],
      ['«Ya qué»: resignación, aceptar lo que no se puede cambiar.', { luz: [3], nota: { 3: 'resignación' } }],
      ['También están el desdén (creer algo poca cosa) y la reserva (callarlo).', {}],
    ], 'Nostalgia, orgullo, resignación, desdén, reserva: cada una deja su huella en lo que se hace.'),
    xpHaz('hoja', 'Pon al margen lo que deja ver cada gesto.', { modo: 'margen', rotulos: ['desdén', 'nostalgia', 'reserva'], meta: [1, 2, 0], paras: [['Huele cada tanto el abrigo de su abuelo.'], ['«Nada, estoy bien», dice, y cambia de tema.'], ['«Eso lo hace cualquiera», dijo sin mirar.']], pista: 'Alguno no va ahí. ¿Quién extraña, quién calla y quién desprecia?' }, 'El gesto dice lo que la persona no.')],
  ['Los motivos',
    xpMira('hoja', 'Segunda idea: el **motivo** se ve en lo que se hace y en lo que se guarda.', { paras: [['Ahorró dos años en un tarro.'], ['Compró el violín de segunda.'], ['Lo dejó en la cama de su hermana', 'sin nota.']] }, [
      ['Dos años de ahorro: algo le importa mucho.', { luz: [0] }],
      ['Un violín: ya se sabe qué quería.', { luz: [1] }],
      ['En la cama de su hermana: el motivo es ella.', { luz: [2], nota: { 2: 'lo hizo por ella' } }],
      ['Sin nota: no busca que le den las gracias.', { luz: [3] }],
      ['La respuesta se apoya en una frase, no en lo que uno sentiría.', {}],
      ['Y lo que se calla («nadie lo admite») también es pista.', {}],
    ], 'El motivo se prueba con una frase del texto, no con lo que uno habría sentido.'),
    xpHaz('hoja', 'Subraya la oración que prueba que **no valoró** el regalo.', { modo: 'toca', meta: [2], paras: [['Le regalaron un reloj de pared.', 'Era de madera y sonaba cada hora.'], ['Nunca lo sacó de la caja.', 'Un día lo pidió su vecina.']], pista: 'Esa cuenta el regalo o lo que pasó después. Busca qué hizo con él.' }, 'La prueba está en lo que hizo con él.')],
  ['Seguir el hilo del relato',
    xpMira('hoja', 'Tercera idea: para entender, hay que saber **qué ya se contó** y **a qué apunta** cada palabra.', { paras: [['Mi abuelo tenía un bote azul.'], ['En ese bote aprendí a remar.'], ['Hoy está en el patio, boca abajo.', 'Lo cubre una lona.']] }, [
      ['Se presenta el bote: «un bote».', { luz: [0], nota: { 0: 'se presenta' } }],
      ['«Ese bote» ya es conocido: va después.', { luz: [1], nota: { 1: 'se retoma' } }],
      ['«Hoy» trae el presente.', { luz: [2], nota: { 2: 'hoy' } }],
      ['«Lo cubre»: ¿qué? El bote, que está boca abajo.', { luz: [3] }],
      ['Lo que sigue ayuda: una lona cubre un bote, no un patio.', { luz: [2, 3] }],
      ['El sentido de una palabra también sale de lo que la rodea.', {}],
    ], '«Ese», «lo» y «hoy» dicen qué ya se contó; lo que sigue ayuda a decidir.'),
    xpHaz('hoja', 'Subraya aquello a lo que apunta «**lo**».', { modo: 'toca', unidos: true, quietos: [0, 2, 4, 5], meta: [1], paras: [['Guardó ', 'el sombrero', ' en ', 'la repisa', '. ', 'Cada domingo se lo pone para salir.']], pista: 'Reemplaza: ¿se pondría la repisa para salir?' }, 'Lo que sigue dice qué se puede poner uno.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración que deja ver que el padre está **orgulloso**.', { modo: 'toca', meta: [3], paras: [['Le entregaron el diploma a las seis.', 'El padre llegó tarde, con el uniforme puesto.'], ['«¿Y eso para qué sirve?», preguntó.', 'Esa noche lo colgó en la pared de la sala.']], pista: 'Esa cuenta lo que pasó o lo que dijo. Busca lo que hizo con el diploma.' }, 'Dijo una cosa; hizo otra. El gesto pesa más.')],
], 'Busca el gesto, señala la frase y no pongas lo que sentirías tú.');
;
//#archivo js/explora-pu-vo.js
// Preuniversitario · lectura, mundo 5 «Vocabulario en contexto» (Explora): pu-vo-1 a pu-vo-4. Textos cortos propios.
xpLec('pu-vo-1', [
  ['La prueba del reemplazo',
    xpMira('hoja', 'Empecemos por la idea: el sinónimo bueno es el que **encaja en la oración**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Presentó una propuesta sólida y la aprobaron.'], ['Presentó una propuesta dura y la aprobaron.'], ['Presentó una propuesta pesada y la aprobaron.'], ['Presentó una propuesta bien fundada y la aprobaron.']] }, [
      ['¿Qué quiere decir «sólida» aquí?', { luz: [0] }],
      ['«Dura» es un sentido de sólida, pero la oración se vuelve rara.', { luz: [1], tacha: [1] }],
      ['«Pesada»: tampoco es eso.', { luz: [2], tacha: [2] }],
      ['«Bien fundada»: por eso la aprobaron. Encaja.', { luz: [0, 3], nota: { 3: 'encaja' } }],
      ['Se reemplaza y se lee la oración entera, hasta el final.', {}],
    ], 'Reemplaza, lee la oración completa y quédate con la que dice lo mismo.'),
    xpHaz('hoja', '«Fue una respuesta **seca**: dijo no y colgó». Subraya la palabra que encaja.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['árida'], ['deshidratada'], ['cortante'], ['delgada']], pista: 'Ponla en la oración: ¿una respuesta puede ser así? Mira «dijo no y colgó».' }, 'Lo que sigue en la oración confirma el sentido.')],
  ['Verbos concretos, ideas',
    xpMira('hoja', 'Segunda idea: a veces un verbo de **cosas** se usa con **ideas**.', { paras: [['Con un dato derribó la mentira.'], ['Cocinaron el plan durante meses.'], ['El rumor apagó el entusiasmo.']] }, [
      ['Nadie tumba paredes ni prende una estufa aquí.', {}],
      ['Derribar una idea: mostrar que es falsa.', { luz: [0], nota: { 0: 'mostrar que es falsa' } }],
      ['Cocinar un plan: prepararlo con calma.', { luz: [1], nota: { 1: 'preparar con calma' } }],
      ['Apagar el entusiasmo: hacer que se acabe.', { luz: [2], nota: { 2: 'acabar' } }],
      ['Se aplica la misma prueba: reemplazar y leer.', {}],
    ], 'Piensa qué hace el verbo con una cosa y busca lo parecido con una idea.'),
    xpHaz('hoja', 'Pon al margen lo que quiere decir cada verbo.', { modo: 'margen', rotulos: ['aclarar', 'detener', 'aumentar'], meta: [1, 0, 2], paras: [['Frenó los rumores con un comunicado.'], ['Despejó las dudas de todos.'], ['El video alimentó la polémica.']], pista: 'Alguno no va ahí. ¿Qué hace un freno, qué pasa cuando se despeja, qué hace un alimento?' }, 'De la cosa a la idea.')],
  ['Ni al pie de la letra ni de más',
    xpMira('hoja', 'Tercera idea: al entender una frase, cuida **hasta dónde** llega.', { letras: ['1', 'a', 'b', 'c'], paras: [['«El coro me enseñó a oír», dice Rita.'], ['Le curó los oídos.'], ['Aprendió a prestar atención a los demás.'], ['Ahora oye todo lo que pasa en el mundo.']] }, [
      ['Rita no habla de sus oídos.', { luz: [0] }],
      ['«Le curó»: al pie de la letra, se queda corta.', { luz: [1], nota: { 1: 'corta' } }],
      ['«Todo lo que pasa en el mundo»: exagera.', { luz: [3], nota: { 3: 'de más' } }],
      ['Prestar atención a los demás: en un coro se aprende eso.', { luz: [2], nota: { 2: 'justa' } }],
      ['Y una bisagra como «porque» o «sin embargo» también ajusta lo dicho.', {}],
      ['Lo que se dice con otras palabras sigue siendo el mismo hecho.', {}],
    ], 'La justa recoge lo que el texto cuenta: ni literal ni exagerada.'),
    xpHaz('hoja', '«La montaña le bajó los humos». Subraya la versión **justa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Allá arriba no hay humo.'], ['Subirla lo volvió menos presumido.'], ['Nunca volvió a creer en sí mismo.']], pista: 'Esa la toma al pie de la letra o la exagera.' }, 'Ni el humo de verdad ni un cambio total.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Su explicación fue **clara** y hasta los más pequeños entendieron». Tacha las dos que **no** encajan.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['blanca'], ['sencilla'], ['fácil de seguir'], ['transparente como el agua del río']], pista: 'Alguna de las tachadas sí explica que los pequeños entendieran.' }, 'El final de la oración decide.')],
], 'Reemplaza, lee hasta el final y cuida hasta dónde llega.');

xpLec('pu-vo-2', [
  ['Una palabra, varios sentidos',
    xpMira('hoja', 'Empecemos por la idea: la misma palabra cambia de sentido; la **oración** elige.', { letras: ['A', 'B', 'C'], paras: [['Se le rompió la hoja del cuchillo.'], ['Cayó una hoja del árbol.'], ['Firmó la última hoja.']] }, [
      ['Tres veces «hoja». Tres cosas distintas.', {}],
      ['«Del cuchillo»: es la parte que corta.', { luz: [0], nota: { 0: 'filo' } }],
      ['«Del árbol»: es parte de una planta.', { luz: [1], nota: { 1: 'de una planta' } }],
      ['«Firmó»: es de papel.', { luz: [2], nota: { 2: 'de papel' } }],
      ['Las palabras vecinas eligen el sentido. Eso se llama polisemia.', {}],
    ], 'Mira las palabras vecinas: ellas eligen el sentido.'),
    xpHaz('hoja', 'Pon al margen qué es «**cabo**» en cada oración.', { modo: 'margen', rotulos: ['militar', 'punta de tierra', 'extremo o final'], meta: [1, 2, 0], paras: [['El barco rodeó el cabo.'], ['Al cabo de un rato volvió.'], ['El cabo saludó al sargento.']], pista: 'Alguno no va ahí. ¿Quién saluda, qué se rodea y qué llega al final?' }, 'El verbo de cada oración decide.')],
  ['El sentido más común',
    xpMira('hoja', 'Segunda idea: la opción trampa es el sentido **más común**, que no es el del texto.', { letras: ['1', 'a', 'b'], paras: [['El jurado falló a favor de la niña.'], ['El jurado se equivocó.'], ['El jurado decidió.']] }, [
      ['«Falló»: lo primero que uno piensa es «se equivocó».', { luz: [0] }],
      ['Pero «a favor de» no va con equivocarse.', { luz: [0, 1], tacha: [1] }],
      ['Fallar, en un jurado, es decidir.', { luz: [0, 2], nota: { 2: 'encaja' } }],
      ['El sentido más común es la trampa favorita.', {}],
      ['Desconfía de la primera que se te ocurra y haz la prueba.', {}],
    ], 'El sentido más común suele ser la trampa: pruébalo en la oración.'),
    xpHaz('hoja', '«El actor hizo un **papel** difícil». Subraya el sentido que tiene ahí.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['hoja para escribir'], ['documento'], ['billete'], ['personaje']], pista: 'Esa es otra clase de papel. ¿Qué hace un actor?' }, 'Quién lo hace también elige el sentido.')],
  ['Lo que retoma y lo que aclara',
    xpMira('hoja', 'Tercera idea: para entender, mira también qué **retoma** cada palabra y qué hace cada **signo**.', { paras: [['El pueblo hizo una minga:', 'todos pusieron un día de trabajo.'], ['Con ese esfuerzo,', 'abrieron el camino.'], ['Los dueños de la finca,', 'que viven lejos,', 'no ayudaron; nadie contó con ellos.']] }, [
      ['Los dos puntos aclaran qué es una minga.', { luz: [0, 1], nota: { 0: 'aclara' } }],
      ['«Ese esfuerzo» retoma lo anterior: va después.', { luz: [2], nota: { 1: 'retoma' } }],
      ['La coma abre una aclaración que se puede quitar.', { luz: [5], nota: { 2: 'aclaración' } }],
      ['«Ellos»: los dueños, no el pueblo.', { luz: [4, 6] }],
      ['«Al cabo de», «mientras tanto» ordenan en el tiempo.', {}],
      ['Y un hecho trae otro: el esfuerzo abre el camino.', { luz: [2, 3] }],
    ], '«Ese…» retoma, los dos puntos aclaran y la coma puede abrir algo que se quita.'),
    xpHaz('hoja', 'Subraya la oración que **solo puede ir después** de otra.', { modo: 'toca', meta: [2], paras: [['Los vecinos pintaron la cancha.', 'En la cuadra viven treinta familias.'], ['Con ese arreglo volvieron los torneos.', 'Los sábados hay mercado en la plaza.']], pista: 'Esa no retoma nada con «ese». Busca la que da algo por contado.' }, '«Ese arreglo» necesita un arreglo ya contado.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La **corriente** se fue a las ocho y prendimos velas». Tacha los dos sentidos que **no** son.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 1], paras: [['agua que corre'], ['moda de pensamiento'], ['electricidad']], pista: 'Alguna de las tachadas es justo la que obliga a prender velas.' }, 'Las velas eligieron el sentido.')],
], 'Mira las vecinas, desconfía del sentido más común y sigue lo que se retoma.');

xpLec('pu-vo-3', [
  ['No es la suma de las palabras',
    xpMira('hoja', 'Empecemos por la idea: en una **frase hecha**, el sentido no sale de sumar las palabras.', { paras: [['Pedro se durmió en los laureles.'], ['A Ana se le fueron las luces.'], ['A Luis le tomaron el pelo con la rifa.']] }, [
      ['Aquí no hay laureles, ni luces, ni pelo.', {}],
      ['Dormirse en los laureles: confiarse y dejar de esforzarse.', { luz: [0], nota: { 0: 'se confió' } }],
      ['Irse las luces: no poder pensar.', { luz: [1], nota: { 1: 'se bloqueó' } }],
      ['Tomar el pelo: burlarse de alguien.', { luz: [2], nota: { 2: 'se burlaron de él' } }],
      ['El sentido está en la situación, no en las palabras sueltas.', {}],
    ], 'No sumes las palabras: mira qué está pasando.'),
    xpHaz('hoja', 'Pon al margen lo que quiere decir cada expresión.', { modo: 'margen', rotulos: ['fingir no ver', 'acertar', 'excederse'], meta: [1, 2, 0], paras: [['Dio en el clavo: halló la falla al primer intento.'], ['Se le fue la mano: le echó sal tres veces.'], ['Hizo la vista gorda: los vio copiar y siguió de largo.']], pista: 'Alguno no va ahí. Lo que va después de los dos puntos lo explica.' }, 'Lo que sigue a los dos puntos da el sentido.')],
  ['El contexto la explica',
    xpMira('hoja', 'Segunda idea: si no conoces la expresión, **la situación** la explica.', { paras: [['Probó una llave, probó otra', 'y volvió a la primera:', 'daba palos de ciego.'], ['No decía nada;', 'su hermana le dijo: «suelte la lengua».']] }, [
      ['«Daba palos de ciego». ¿Qué será?', { luz: [2] }],
      ['Lo que pasó antes fue probar sin saber.', { luz: [0, 1], nota: { 0: 'probar sin saber' } }],
      ['«Suelte la lengua». No decía nada…', { luz: [3, 4] }],
      ['…así que soltar la lengua es hablar.', { luz: [4], nota: { 1: 'hablar' } }],
      ['No hace falta saber de dónde viene.', {}],
      ['Las comillas traen palabras exactas; sin ellas, es con otras palabras.', {}],
    ], 'Busca antes o después la situación que la explica.'),
    xpHaz('hoja', '«Sacó la mejor nota: **se lució**». Subraya lo que explica la expresión.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['brilló en la oscuridad'], ['lo hizo muy bien'], ['se cansó'], ['apagó la luz']], pista: 'Esa la toma al pie de la letra o no va con la nota.' }, 'La nota explica el lucirse.')],
  ['Exagerar para decir',
    xpMira('hoja', 'Tercera idea: muchas expresiones **exageran**. No se leen al pie de la letra.', { letras: ['A', 'B', 'C'], paras: [['Es más viejo que el agua.'], ['Me lo dijo mil veces.'], ['Caminó dos horas hasta la escuela.']] }, [
      ['Nadie es más viejo que el agua: exagera para decir «muy viejo».', { luz: [0], nota: { 0: 'exagera' } }],
      ['Nadie contó mil veces: quiere decir «muchas».', { luz: [1], nota: { 1: 'exagera' } }],
      ['Dos horas sí se caminan: al pie de la letra.', { luz: [2], nota: { 2: 'tal cual' } }],
      ['Exagerar así se llama hipérbole.', {}],
      ['La prueba: imagínalo tal cual. Si es imposible, es una manera de decir.', {}],
      ['Y lo que alguien dice deja ver su ánimo: vergüenza, desánimo, conformidad.', {}],
    ], 'Imagínalo tal cual: si es imposible, es una manera de decir.'),
    xpHaz('hoja', '**Tacha** las dos que **no** se leen al pie de la letra.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Tengo un hambre de lobo.'], ['Comí a las doce.'], ['Se me vino el mundo encima.'], ['El plato estaba frío.']], pista: 'Alguna de las tachadas sí pudo pasar tal cual.' }, 'Ni lobo ni mundo: exageraciones.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Le dieron la noticia y **se quedó de una pieza**». Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['No se rompió.'], ['Se alegró mucho.'], ['Se sorprendió tanto que no pudo moverse.'], ['Siguió caminando.']], pista: 'Esa la toma al pie de la letra o no va con quedarse quieto.' }, 'De una pieza, como una estatua.')],
], 'No sumes las palabras; mira la situación y prueba si es posible tal cual.');

xpLec('pu-vo-4', [
  ['Las piezas',
    xpMira('hoja', 'Empecemos por la idea: muchas palabras están hechas de **piezas** con sentido.', { letras: ['A', 'B', 'C', 'D'], paras: [['bio', 'logía'], ['in', 'vis', 'ible'], ['sub', 'marino'], ['micro', 'scopio']] }, [
      ['Bio- es vida y -logía, estudio: estudio de la vida.', { luz: [0, 1], nota: { 0: 'estudio de la vida' } }],
      ['In- niega, vis- es ver, -ible es «que se puede».', { luz: [2, 3, 4], nota: { 1: 'que no se puede ver' } }],
      ['Sub- quiere decir debajo.', { luz: [5, 6], nota: { 2: 'debajo del mar' } }],
      ['Micro- quiere decir pequeño.', { luz: [7, 8], nota: { 3: 'para ver lo pequeño' } }],
      ['Otras: anti- contra, inter- entre, foto- luz, -voro que come, -fobia rechazo, aud- oír.', {}],
      ['Una palabra nueva se parte y se arma.', {}],
    ], 'Parte la palabra: comienzo, raíz y final. Busca otras que tengan la misma pieza.'),
    xpHaz('hoja', 'Pon al margen lo que significa cada palabra.', { modo: 'margen', rotulos: ['que come hierba', 'contra el robo', 'debajo del suelo'], meta: [1, 2, 0], paras: [['antirrobo'], ['subsuelo'], ['herbívoro']], pista: 'Alguno no va ahí. Anti- es contra, sub- es debajo y -voro es que come.' }, 'Con las piezas se deduce lo que nunca se ha visto.')],
  ['Piezas que engañan',
    xpMira('hoja', 'Segunda idea: a veces la pieza **engaña**, y manda el contexto.', { letras: ['A', 'B', 'C'], paras: [['Va a rehacer la tarea.'], ['Le gusta recordar a su abuela.'], ['El regalo es para ti.']] }, [
      ['Rehacer: hacer otra vez. Aquí re- ayuda.', { luz: [0], nota: { 0: 'otra vez' } }],
      ['Recordar no es «cordar» otra vez: es traer a la memoria.', { luz: [1], nota: { 1: 'engaña' } }],
      ['Regalo no es «galo» otra vez.', { luz: [2], nota: { 2: 'engaña' } }],
      ['La prueba: quita la pieza y agrega «otra vez». ¿Dice lo mismo?', {}],
      ['Si no encaja en la oración, manda el contexto.', {}],
    ], 'Prueba la lectura por piezas en la oración; si no encaja, manda el contexto.'),
    xpHaz('hoja', '**Tacha** las dos palabras en que re- **no** es «otra vez».', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['reescribir'], ['resolver un problema'], ['rellenar el vaso'], ['respetar una regla']], pista: 'Alguna de las tachadas sí es hacer algo otra vez.' }, 'Escribir y llenar se repiten; resolver y respetar, no.')],
  ['El texto también ayuda',
    xpMira('hoja', 'Tercera idea: muchas veces el texto **traduce** la palabra difícil.', { paras: [['Es un animal nocturno:', 'sale cuando oscurece.'], ['Son insectívoros, es decir,', 'comen insectos.'], ['Podría servir de medicina;', 'en cambio, la raíz es venenosa.']] }, [
      ['Los dos puntos traducen «nocturno».', { luz: [0, 1], nota: { 0: 'traduce' } }],
      ['«Es decir» también traduce.', { luz: [2, 3], nota: { 1: 'traduce' } }],
      ['«Podría» no es «ya sirve»: cuida el verbo.', { luz: [4] }],
      ['«En cambio» compara dos cosas distintas.', { luz: [5], nota: { 2: 'compara' } }],
      ['Nombrar algo para comparar no es decir que esté ahí.', {}],
      ['Y un proceso se sigue paso a paso.', {}],
    ], '«Es decir» y los dos puntos traducen; «podría» no asegura; «en cambio» compara.'),
    xpHaz('hoja', 'Subraya el trozo que **traduce** «perenne».', { modo: 'toca', meta: [1], paras: [['Es un árbol perenne, es decir,', 'no pierde las hojas en todo el año.'], ['Crece junto al agua', 'y da una sombra fresca.']], pista: 'Ese no explica la palabra. Busca lo que va después de «es decir».' }, 'El propio texto suele dar la clave.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Una planta **fotófila** no crece bajo techo». Subraya lo que significa (foto-, luz; -fila, que ama).', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['que sale en fotos'], ['que le teme a la luz'], ['que forma filas'], ['que necesita mucha luz']], pista: 'Esa suena parecido, pero no va con las piezas ni con «bajo techo».' }, 'Piezas y contexto dicen lo mismo: ahí no hay duda.')],
], 'Parte la palabra, arma el sentido y pruébalo en la oración.');
;
//#archivo js/explora-pu-ap.js
// Preuniversitario · lectura, mundo 6 «Aplicación y analogía» (Explora): pu-ap-1 y pu-ap-2. Textos cortos propios.
xpLec('pu-ap-1', [
  ['Sacar el principio',
    xpMira('hoja', 'Empecemos por la idea: para llevar una idea a otro caso, primero se saca el **principio**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Rosa anota cada gasto; desde entonces gasta menos.'], ['Rosa tiene una libreta.'], ['Lo que se mide, mejora.'], ['Todo el que anota se vuelve rico.']] }, [
      ['Este es el caso.', { luz: [0] }],
      ['La libreta es un detalle: no sirve para otro tema.', { luz: [1], nota: { 1: 'el caso' } }],
      ['«Se vuelve rico» dice más de lo que muestra el caso.', { luz: [3], nota: { 3: 'de más' } }],
      ['«Lo que se mide, mejora»: sirve para gastos, sueño o entrenamientos.', { luz: [2], nota: { 2: 'principio' } }],
      ['El principio no nombra a Rosa ni su libreta.', { luz: [2] }],
    ], 'El principio dice lo mismo sin nombrar el caso, y no exagera.'),
    xpHaz('hoja', '«El equipo ensayó la jugada lenta cien veces; en el partido le salió rápida». Subraya el **principio**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El equipo ganó el partido.'], ['Cien es un buen número.'], ['Lo que se practica despacio sale bien deprisa.'], ['Practicar hace perfecto todo.']], pista: 'Esa se queda en el caso, agrega algo o exagera.' }, 'Sirve también para un músico o para un cirujano.')],
  ['La estructura, no el tema',
    xpMira('hoja', 'Segunda idea: el caso nuevo puede ser de **otro tema**; importa la estructura.', { letras: ['1', 'a', 'b', 'c'], paras: [['Principio: quien avisa a tiempo evita un daño mayor.'], ['El conductor llama al taller al primer ruido.'], ['La vecina cuenta que anoche llovió.'], ['Una salvavidas pita al ver la primera ola grande.']] }, [
      ['Dos piezas: avisar pronto y evitar algo peor.', { luz: [0] }],
      ['El conductor: aviso temprano y daño evitado. Cumple.', { luz: [1], nota: { 1: 'cumple' } }],
      ['La vecina cuenta algo, pero no evita nada.', { luz: [2], nota: { 2: 'no cumple' } }],
      ['La salvavidas: otro tema, la misma estructura. Cumple.', { luz: [3], nota: { 3: 'cumple' } }],
      ['Que se parezca el tema no basta; que cambie no importa.', {}],
      ['Un dato apoya la idea, la debilita o simplemente no pesa.', {}],
    ], 'Busca las piezas del principio en el caso. Si falta una, no se cumple.'),
    xpHaz('hoja', 'Principio: **repartir una carga la hace liviana**. Tacha los dos casos que **no** lo cumplen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Diez vecinos cargan el piano.'], ['Un atleta levanta más cada mes.'], ['Cada quien estudia un capítulo y lo explica.'], ['Compran un piano más pequeño.']], pista: 'Alguna de las tachadas sí reparte algo entre varios.' }, 'Un piano o un libro: se reparte la carga.')],
  ['Del caso al límite',
    xpMira('hoja', 'Tercera idea: un texto va **del caso a la idea**, y a veces le pone un **límite**.', { paras: [['En la esquina, todos cruzan por el mismo hueco.'], ['Ponerle una reja no sirvió.'], ['La idea va más allá de esa esquina:', 'la gente busca lo fácil.'], ['Eso no quiere decir que todo se valga.']] }, [
      ['Primero presenta lo que pasa.', { luz: [0], nota: { 0: 'presenta' } }],
      ['Después cuenta lo que no funcionó.', { luz: [1], nota: { 1: 'lo que falló' } }],
      ['«Va más allá»: de ahí sale la idea general.', { luz: [2], nota: { 2: 'la idea' } }],
      ['Los dos puntos anuncian en qué consiste.', { luz: [3] }],
      ['«Eso no quiere decir»: le pone un límite.', { luz: [4], nota: { 3: 'un límite' } }],
      ['Las comillas a veces solo presentan un nombre especial.', {}],
    ], '«Va más allá» saca la idea; «eso no significa» le pone un límite.'),
    xpHaz('hoja', 'Subraya la oración que le pone un **límite** a la idea.', { modo: 'toca', meta: [3], paras: [['Los gatos eligen la caja y no la cama cara.', 'La idea sirve para muchos regalos.'], ['A veces lo sencillo gusta más.', 'Pero no todo lo barato gusta.']], pista: 'Esa cuenta el caso o dice la idea. Busca la que la frena.' }, 'Todo principio tiene un hasta dónde.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Principio: **un error visto a tiempo enseña**. Subraya el caso que lo cumple.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Esconden la nota mala.'], ['Revisan el examen y anotan en qué fallaron.'], ['El profesor no corrige.'], ['Nadie falló.']], pista: 'A ese le falta una pieza: que el error se vea o que enseñe.' }, 'Error, verlo y aprender: las tres piezas.')],
], 'Saca el principio, busca sus piezas en el caso y respeta sus límites.');

xpLec('pu-ap-2', [
  ['La misma relación',
    xpMira('hoja', 'Empecemos por la idea: en una **analogía**, la relación es la misma a los dos lados.', { letras: ['1', 'a', 'b', 'c'], paras: [['Remo es a bote como…'], ['pedal es a bicicleta'], ['agua es a río'], ['bote es a lago']] }, [
      ['Primero se dice la relación con un verbo.', { luz: [0] }],
      ['El remo mueve al bote.', { luz: [0], nota: { 0: 'mueve' } }],
      ['El pedal mueve a la bicicleta: es la misma.', { luz: [1], nota: { 1: 'mueve' } }],
      ['El agua forma el río: es otra relación.', { luz: [2], nota: { 2: 'forma' } }],
      ['El bote flota en el lago: otra, aunque haya agua.', { luz: [3], nota: { 3: 'flota en' } }],
      ['El tema parecido engaña; el verbo no.', {}],
    ], 'Di la relación con un verbo y prueba el mismo verbo al otro lado.'),
    xpHaz('hoja', '«**Llave es a puerta** como…». Subraya la que conserva la relación.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['puerta es a casa'], ['madera es a puerta'], ['contraseña es a celular'], ['ventana es a pared']], pista: 'La llave abre la puerta. ¿En esa, la primera abre la segunda?' }, 'Lo que abre y lo abierto.')],
  ['Tipos de relación',
    xpMira('hoja', 'Segunda idea: hay relaciones que se repiten mucho.', { letras: ['A', 'B', 'C', 'D'], paras: [['ladrillo y muro'], ['pincel y pintora'], ['chispa e incendio'], ['cachorro y perro']] }, [
      ['El ladrillo es parte del muro: parte y todo.', { luz: [0], nota: { 0: 'parte y todo' } }],
      ['La pintora usa el pincel: herramienta y quien la usa.', { luz: [1], nota: { 1: 'herramienta y quien la usa' } }],
      ['La chispa trae el incendio: causa y efecto.', { luz: [2], nota: { 2: 'causa y efecto' } }],
      ['El cachorro llega a ser perro: etapa y lo que llega a ser.', { luz: [3], nota: { 3: 'etapa y lo que llega a ser' } }],
      ['Antes de mirar opciones, nombra la relación.', {}],
    ], 'Parte y todo, herramienta y usuario, causa y efecto, etapa y lo que llega a ser.'),
    xpHaz('hoja', 'Pon al margen la relación de cada pareja.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['causa y efecto', 'herramienta y quien la usa', 'parte y todo'], meta: [2, 0, 1], paras: [['pétalo y flor'], ['frío y escarcha'], ['tijera y peluquero']], pista: 'Alguno no va ahí. Arma una oración corta con cada pareja.' }, 'Una oración corta dice la relación.')],
  ['Hasta dónde llega',
    xpMira('hoja', 'Tercera idea: una comparación **explica**, pero siempre tiene un **límite**.', { paras: [['La memoria es como una bodega:', 'ahí se guarda lo vivido.'], ['Así como una bodega se llena, la memoria también.'], ['Pero una bodega no cambia lo que guarda,', 'y la memoria sí.']] }, [
      ['Se presenta la comparación.', { luz: [0], nota: { 0: 'compara' } }],
      ['«Así como… también» dice en qué se parecen.', { luz: [2], nota: { 1: 'se parecen' } }],
      ['«Pero» señala en qué falla: el límite.', { luz: [3, 4], nota: { 2: 'el límite' } }],
      ['Que tenga un límite no la vuelve inútil.', {}],
      ['Una explicación avanza con «primero», «detrás», «después».', {}],
      ['Y «por eso» trae lo que resulta.', {}],
    ], '«Así como… también» dice en qué se parecen; «pero», en qué no.'),
    xpHaz('hoja', 'Subraya la oración que dice el **límite** de la comparación.', { modo: 'toca', meta: [2], paras: [['Un libro es como un viaje.', 'Los dos llevan a otra parte.'], ['Solo que del libro se puede volver en un segundo.', 'Por eso se lee en el bus.']], pista: 'Esa dice en qué se parecen o qué resulta. Busca la diferencia.' }, '«Solo que» también pone límites.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«**Borrador es a novela** como…». Tacha las dos que **no** conservan la relación.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['boceto es a pintura'], ['lápiz es a escritor'], ['plano es a edificio'], ['capítulo es a novela']], pista: 'Alguna de las tachadas sí es una etapa de lo que llega a ser.' }, 'Antes fue borrador, boceto o plano.')],
], 'Di la relación con un verbo, nómbrala y cuida el límite de la comparación.');
;
//#archivo js/explora-pu-fu.js
// Preuniversitario · lectura, mundo 7 «Fuentes y voces» (Explora): pu-fu-1 y pu-fu-2. Textos cortos propios.
xpLec('pu-fu-1', [
  ['Directa e indirecta',
    xpMira('hoja', 'Empecemos por la idea: las palabras de otro se **copian** o se **cuentan**.', { paras: [['«El mar está cansado», dice la buzo.'], ['La buzo dice que el mar está cansado.'], ['Según la buzo, el mar está cansado.'], ['Dijo que el mar estaba «como de lata».']] }, [
      ['Comillas y palabras exactas: cita directa.', { luz: [0], nota: { 0: 'directa' } }],
      ['«Dice que…»: se cuenta. Cita indirecta.', { luz: [1], nota: { 1: 'indirecta' } }],
      ['«Según…» también cuenta con otras palabras.', { luz: [2], nota: { 2: 'indirecta' } }],
      ['A veces solo se copia una expresión, dentro de la oración de otro.', { luz: [3], nota: { 3: 'solo una expresión' } }],
      ['Las comillas prometen: esto lo dijo tal cual.', {}],
    ], 'Comillas: palabras exactas. «Que» o «según»: contadas por quien escribe.'),
    xpHaz('hoja', '**Tacha** las dos citas **indirectas**.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['«Me iré al alba», anunció.'], ['Anunció que se iría al alba.'], ['«¿Y el perro?», preguntó.'], ['Según su tía, se fue temprano.']], pista: 'Alguna de las tachadas copia las palabras exactas. Mira las comillas.' }, 'Sin comillas, alguien lo cuenta a su manera.')],
  ['Quién habla y quién escribe',
    xpMira('hoja', 'Segunda idea: la voz de quien **escribe** no es la de quienes **cita**.', { paras: [['El doctor Paz sostiene que hay que dormir más.'], ['La entrenadora admite que no siempre se puede.'], ['Me parece que los dos tienen razón a medias.']] }, [
      ['«Sostiene»: es la idea del doctor.', { luz: [0], nota: { 0: 'el doctor' } }],
      ['«Admite»: la entrenadora reconoce algo que no le conviene.', { luz: [1], nota: { 1: 'la entrenadora' } }],
      ['«Me parece»: ahora habla quien escribe.', { luz: [2], nota: { 2: 'el autor' } }],
      ['Cada párrafo suele presentar a su voz en la primera oración.', {}],
      ['«Eso» puede apuntar a un hecho completo, y «su», a quien habla.', {}],
      ['Antes de atribuir una idea, busca su marca.', {}],
    ], '«Yo», «creo», «me parece», «a mi modo de ver» son de quien escribe. Lo demás tiene otro dueño.'),
    xpHaz('hoja', 'Pon al margen de quién es cada idea.', { modo: 'margen', rotulos: ['el autor', 'el panadero', 'la inspectora'], meta: [2, 1, 0], paras: [['Faltan extintores, afirma la inspectora.'], ['«Los compro el lunes», prometió el panadero.'], ['Creo que el lunes es tarde.']], pista: 'Alguno no va ahí. Busca el verbo y la primera persona.' }, 'La primera persona sin comillas es de quien escribe.')],
  ['Lo que concluye el autor',
    xpMira('hoja', 'Tercera idea: al final, el autor dice **su tesis**, y hay datos que la mueven.', { paras: [['Unos quieren más buses;', 'otros, más calles.'], ['No se trata de buses o calles,', 'sino de viajar menos.'], ['Quien trabaja cerca no necesita ni lo uno ni lo otro.']] }, [
      ['Primero, las voces que discuten.', { luz: [0, 1], nota: { 0: 'las voces' } }],
      ['«No se trata de… sino de…»: ahí está la tesis.', { luz: [2, 3], nota: { 1: 'la tesis' } }],
      ['Un dato que la favorece, la apoya.', { luz: [4], nota: { 2: 'la apoya' } }],
      ['Si un estudio dijera que nadie quiere vivir cerca, la debilitaría.', {}],
      ['El color de los buses no le haría nada.', {}],
      ['Un resumen guarda el tema, las voces y la tesis.', { luz: [2, 3] }],
    ], '«No… sino…» suele decir la tesis. Un dato la apoya, la debilita o no pesa.'),
    xpHaz('hoja', 'Tesis: «Hay que **sembrar árboles** en la avenida». Subraya el dato que la **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La sombra baja la temperatura.'], ['La avenida tiene tres carriles.'], ['Las raíces romperían el tubo del agua.'], ['A la gente le gusta caminar con sombra.']], pista: 'Ese la apoya o no le hace nada. Busca el que daría una razón para no hacerlo.' }, 'Debilitar es dar una razón en contra.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración con la **tesis del autor**.', { modo: 'toca', meta: [3], paras: [['«El circo educa», dice un payaso.', 'Una maestra opina que distrae.'], ['Los dos hablan de niños distintos.', 'A mi juicio, depende de qué circo se lleve.']], pista: 'Esa es de otra voz o prepara el terreno. Busca la primera persona.' }, '«A mi juicio» abre la tesis.')],
], 'Distingue lo copiado de lo contado, a quien habla de quien escribe, y busca la tesis.');

xpLec('pu-fu-2', [
  ['Tres posturas',
    xpMira('hoja', 'Empecemos por la idea: frente a un tema se está **a favor**, **en contra** o se **matiza**.', { paras: [['Sí: el tren hace falta ya.'], ['No: el tren destruirá el bosque.'], ['Sí, pero por la orilla y de noche no.']] }, [
      ['Tres voces sobre un tren.', {}],
      ['«Sí»: esta voz está a favor.', { luz: [0], nota: { 0: 'a favor' } }],
      ['«No»: esta voz está en contra.', { luz: [1], nota: { 1: 'en contra' } }],
      ['«Sí, pero»: acepta con condiciones. Matiza.', { luz: [2], nota: { 2: 'matizada' } }],
      ['Alguien puede estar a favor y aun así pedir algo: mira qué quiere al final.', {}],
      ['Y querer cerrar casi todo es estar en contra, aunque no diga «todo».', {}],
    ], 'A favor, en contra o sí, pero con condiciones.'),
    xpHaz('hoja', 'Pon al margen la postura sobre el **horario nocturno**.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['matizada', 'a favor', 'en contra'], meta: [2, 0, 1], paras: [['Nadie debería estudiar a esa hora.'], ['Está bien, si hay transporte de regreso.'], ['Es lo mejor que han hecho.']], pista: 'Alguno no va ahí. Busca el «si» que pone una condición.' }, 'La condición es la huella del matiz.')],
  ['La cita de afuera',
    xpMira('hoja', 'Segunda idea: el examen trae una **cita que no está** y pregunta qué le hace a la tesis.', { letras: ['1', 'a', 'b', 'c'], paras: [['Tesis: el mercado debe cerrar a las seis.'], ['«Después de las seis hay más robos.»'], ['«A las siete llega la mitad de los clientes.»'], ['«El mercado tiene techo de zinc.»']] }, [
      ['Se compara con la tesis, no con un detalle.', { luz: [0] }],
      ['Más robos: le da la razón. Apoya.', { luz: [0, 1], nota: { 1: 'apoya' } }],
      ['Se perderían clientes: le quita razón. Debilita.', { luz: [0, 2], nota: { 2: 'debilita' } }],
      ['El techo: habla del mercado, pero no de la hora.', { luz: [3], nota: { 3: 'no pesa' } }],
      ['Si la tesis tiene dos partes, basta con que toque una.', {}],
    ], 'Supón que la cita es cierta: ¿la tesis queda más fuerte, más débil o igual?'),
    xpHaz('hoja', 'Tesis: «Los murales del parque deben **conservarse**». Subraya la cita que **apoya**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['«Los pintaron en una noche.»'], ['«Desde que están, hay más visitantes.»'], ['«Tapan las grietas que hay que reparar.»'], ['«El parque tiene dos entradas.»']], pista: 'Esa debilita o no pesa. ¿Cuál daría una razón para dejarlos?' }, 'Apoyar es dar una razón.')],
  ['Cómo se matiza',
    xpMira('hoja', 'Tercera idea: matizar tiene **sus palabras**, y hay que leer el verbo.', { paras: [['El plan es bueno, aunque se queda corto.'], ['Reconozco que costará, pero vale la pena.'], ['Propone cobrar la entrada;', 'por eso habrá dinero para cuidar.'], ['Antes talaban; ahora guían.']] }, [
      ['«Aunque» acepta y frena.', { luz: [0], nota: { 0: 'sí, pero' } }],
      ['«Reconozco… pero» admite algo y sigue.', { luz: [1], nota: { 1: 'sí, pero' } }],
      ['«Propone» no es «hizo». Cuida el verbo.', { luz: [2] }],
      ['«Por eso» trae lo que resulta.', { luz: [3] }],
      ['De comparar «antes» con «ahora» se deduce un cambio.', { luz: [4], nota: { 3: 'se deduce' } }],
      ['«La mayor parte» no es «todo»: una opción que exagera es falsa.', {}],
    ], '«Aunque», «pero», «reconozco»: matiz. «Propone» no es «hizo» ni «la mayor parte» es «todo».'),
    xpHaz('hoja', 'Subraya la oración que **matiza**.', { modo: 'toca', meta: [2], paras: [['El festival atrae a miles.', 'Los hoteles se llenan.'], ['Es una fiesta, aunque deja mucha basura.', 'Dura tres días.']], pista: 'Esa solo informa. Busca la que acepta y frena a la vez.' }, 'Aceptar y frenar: eso es matizar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Tesis: «Las visitas al faro **necesitan guía**». Tacha las dos citas que **no** la apoyan.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['«El faro mide veinte metros.»'], ['«Sin guía, la mitad se pierde.»'], ['«Con o sin guía, todos llegan bien.»'], ['«Con guía, hay menos caídas.»']], pista: 'Alguna de las tachadas sí da una razón para llevar guía.' }, 'Una no pesa y la otra debilita.')],
], 'Ubica la postura, compara cada cita con la tesis y lee con cuidado los verbos.');
;
//#archivo js/explora-pu-cn.js
// Preuniversitario · lectura, mundo 8 «Conectores y función de partes» (Explora): pu-cn-1 y pu-cn-2. Textos cortos propios.
xpLec('pu-cn-1', [
  ['Lo que anuncia un conector',
    xpMira('hoja', 'Empecemos por la idea: un **conector** avisa qué viene.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Llovió; sin embargo, salimos.'], ['Llovió; por lo tanto, no salimos.'], ['Llovió. Además, hacía frío.'], ['Llevamos de todo; por ejemplo, botas.'], ['No salimos porque llovía.']] }, [
      ['«Sin embargo»: viene algo contra lo esperado. Contraste.', { luz: [0], nota: { 0: 'contraste' } }],
      ['«Por lo tanto»: viene lo que resulta. Consecuencia.', { luz: [1], nota: { 1: 'consecuencia' } }],
      ['«Además», «por otra parte»: suman.', { luz: [2], nota: { 2: 'suma' } }],
      ['«Por ejemplo»: viene un caso.', { luz: [3], nota: { 3: 'ejemplo' } }],
      ['«Porque»: viene la causa.', { luz: [4], nota: { 4: 'causa' } }],
      ['Y «en suma», «en conclusión» recogen lo dicho.', {}],
    ], 'Contraste, consecuencia, suma, ejemplo, causa y conclusión: el conector dice qué esperar.'),
    xpHaz('hoja', 'Pon al margen lo que anuncia cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['contraste', 'suma', 'consecuencia'], meta: [2, 0, 1], paras: [['Se fue la luz; por eso cerraron.'], ['Es pequeño; no obstante, cabe todo.'], ['Es barato. Asimismo, dura más.']], pista: 'Alguno no va ahí. ¿Resulta, choca o se agrega?' }, '«No obstante» contrasta y «asimismo» suma.')],
  ['Oponer y rectificar',
    xpMira('hoja', 'Segunda idea: después de un **no**, «al contrario» **rectifica**.', { letras: ['A', 'B', 'C'], paras: [['Es caro, pero dura.'], ['No es caro; al contrario, es regalado.'], ['El problema no es el ruido; es, más bien, la hora.']] }, [
      ['«Pero»: las dos ideas siguen en pie. Es caro y dura.', { luz: [0], nota: { 0: 'opone' } }],
      ['«No es caro; al contrario…»: la primera se cae.', { luz: [1] }],
      ['Se niega una y se pone otra: rectifica.', { luz: [1], nota: { 1: 'rectifica' } }],
      ['«Más bien», «antes bien» y «sino» hacen lo mismo.', { luz: [2], nota: { 2: 'rectifica' } }],
      ['La pista es el «no» de la primera parte.', {}],
      ['Por eso ahí no cabe «sin embargo»: no hay nada a qué oponerse.', {}],
    ], 'Oponer deja dos ideas en pie; rectificar niega una y pone otra en su lugar.'),
    xpHaz('hoja', 'Subraya la oración que **rectifica**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Estudió, pero no pasó.'], ['Aunque llovía, jugaron.'], ['No fue un error, sino una broma.'], ['Llegó tarde; sin embargo, entró.']], pista: 'En esa siguen en pie las dos ideas. Busca la que niega una y pone otra.' }, '«No… sino…»: el rectificador más corto.')],
  ['Lo que necesita un conector',
    xpMira('hoja', 'Tercera idea: un conector **necesita** algo antes, y lo que sigue al contraste **pesa más**.', { paras: [['Dicen que el bus es lento.', 'Sin embargo, hoy llegó primero.'], ['Las razones son dos.'], ['En primer lugar, tiene carril propio.', 'Por otra parte, no busca parqueo.']] }, [
      ['Lo que sigue a «sin embargo» suele ser lo que importa.', { luz: [1] }],
      ['«Las razones» explican algo ya dicho.', { luz: [2], nota: { 1: 'explica lo anterior' } }],
      ['«Por otra parte» solo va después de otra razón.', { luz: [3, 4], nota: { 2: 'razones' } }],
      ['«Esto no quiere decir» frena algo que se acaba de decir.', {}],
      ['Así se ordena un texto desordenado.', {}],
      ['Y frenar no es negar: se le baja el volumen.', {}],
    ], 'Cada conector pide algo antes. Después del contraste viene lo que más pesa.'),
    xpHaz('hoja', 'Subraya la oración que el autor quiere que **más pese**.', { modo: 'toca', meta: [2], paras: [['El parque es bonito y tiene árboles.', 'Los domingos se llena.'], ['Sin embargo, no hay un solo baño.', 'Lo abrieron hace un año.']], pista: 'Esa prepara el terreno o agrega un dato. ¿Qué viene después del contraste?' }, 'El contraste señala lo importante.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Estaba cansado; ___ siguió». Tacha los dos conectores que **no** sirven.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['sin embargo,'], ['por lo tanto,'], ['no obstante,'], ['por ejemplo,']], pista: 'Alguno de los tachados sí marca que seguir va contra lo esperado.' }, 'Seguir cansado va contra lo esperado: contraste.')],
], 'Pregunta qué anuncia, si opone o rectifica, y qué necesita antes.');

xpLec('pu-cn-2', [
  ['Lo que hace un párrafo',
    xpMira('hoja', 'Empecemos por la idea: cada parte **hace** algo en el argumento, y eso tiene nombre.', { paras: [['Pongamos un caso: la calle del puerto.'], ['Es verdad que había baches.'], ['Pero los baches no se arreglan con semáforos.'], ['En suma, hacía falta pavimento.']] }, [
      ['Un caso que muestra la idea: ejemplifica o ilustra.', { luz: [0], nota: { 0: 'ejemplifica' } }],
      ['«Es verdad que»: acepta algo del otro lado. Concede.', { luz: [1], nota: { 1: 'concede' } }],
      ['«Pero»: muestra que no se sostiene. Refuta o desmonta.', { luz: [2], nota: { 2: 'refuta' } }],
      ['«En suma»: recoge lo dicho. Concluye.', { luz: [3], nota: { 3: 'concluye' } }],
      ['«Es decir» traduce: dice de frente lo que quedó escondido.', {}],
      ['Las primeras palabras suelen delatar la función.', {}],
    ], 'Ejemplificar, conceder, refutar, concluir: busca la marca en el comienzo.'),
    xpHaz('hoja', 'Pon al margen qué hace cada oración.', { modo: 'margen', rotulos: ['concluye', 'concede', 'ejemplifica'], meta: [1, 2, 0], paras: [['Con razón se dice que cuesta.'], ['Por ejemplo, un pueblo vecino ahorró la mitad.'], ['En definitiva, conviene.']], pista: 'Alguno no va ahí. ¿Acepta, muestra un caso o recoge?' }, '«Con razón» acepta algo del otro lado.')],
  ['Matizar y relativizar',
    xpMira('hoja', 'Segunda idea: se **matiza** lo propio y se **relativiza** lo ajeno.', { letras: ['A', 'B'], paras: [['No digo que la música sobre;', 'digo que tape las voces.'], ['Puede que vengan más turistas,', 'pero eso dice poco del barrio.']] }, [
      ['«No digo que…»: le pone límite a su propia crítica.', { luz: [0] }],
      ['Es lo suyo: matiza.', { luz: [0, 1], nota: { 0: 'matiza lo propio' } }],
      ['«Puede que…»: acepta un dato del otro.', { luz: [2] }],
      ['«Pero eso dice poco»: le quita peso. Relativiza.', { luz: [2, 3], nota: { 1: 'relativiza lo ajeno' } }],
      ['La pregunta es: ¿de quién es la idea que se limita?', {}],
    ], '¿De quién es la idea que se limita? Propia: matiza. Ajena: relativiza.'),
    xpHaz('hoja', 'Subraya la oración que **matiza lo propio**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tal vez suban las ventas, pero importa poco.'], ['No estoy en contra de los perros, sino de que anden sueltos.'], ['Es posible que guste; eso no lo hace útil.']], pista: 'En esa se acepta algo del otro y se le quita peso. Busca dónde alguien aclara su propia postura.' }, 'Quien matiza aclara hasta dónde llega lo suyo.')],
  ['Los signos',
    xpMira('hoja', 'Tercera idea: los **signos** también hacen cosas.', { unidos: true, paras: [['Llegó el ', '«gran»', ' cambio: un semáforo.'], ['Vende frutas ', '—mango, lulo, guama—', ' en la esquina.'], ['Cualquiera puede ir ', '(si paga antes)', '.']] }, [
      ['Comillas sobre «gran»: el autor no lo cree. Son irónicas.', { luz: [1], nota: { 0: 'ironía' } }],
      ['Rayas: meten una lista de ejemplos.', { luz: [4], nota: { 1: 'ejemplos' } }],
      ['Paréntesis: guardan una condición o aclaración.', { luz: [7], nota: { 2: 'condición' } }],
      ['A veces lo que va en el paréntesis es lo más importante.', { luz: [7] }],
      ['La ironía dice bonito lo grave; la burla muestra lo ridículo.', {}],
      ['Y otras frases reconocen lo cierto o señalan un daño.', {}],
    ], 'Comillas irónicas, rayas que meten ejemplos, paréntesis que guardan condiciones.'),
    xpHaz('hoja', 'Subraya el trozo en que el autor **no cree** lo que dice la palabra.', { modo: 'toca', unidos: true, quietos: [0, 2, 4], meta: [3], paras: [['Abrieron la sede ', '(a las seis)', '. La ', '«comodidad»', ' de dos sillas para cien personas.']], pista: 'Ese aclara la hora. Busca la palabra que se contradice con lo que sigue.' }, 'Dos sillas para cien: la palabra no se sostiene.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración que **concede**.', { modo: 'toca', meta: [1], paras: [['El tranvía debe volver.', 'Sin duda, los rieles cuestan.'], ['Aun así, duran cincuenta años.', 'Por ejemplo, los de 1930 siguen ahí.']], pista: 'Esa defiende, responde o ilustra. Busca dónde se acepta algo en contra.' }, '«Sin duda» acepta antes de responder.')],
], 'Nombra lo que hace cada parte, pregunta de quién es la idea y lee los signos.');
;
//#archivo js/explora-pu-ag.js
// Preuniversitario · lectura, mundo 9 «Argumentación, intención y tono» (Explora): pu-ag-1 a pu-ag-3. Textos cortos propios.
xpLec('pu-ag-1', [
  ['Qué y por qué',
    xpMira('hoja', 'Empecemos por la idea: la **tesis** dice **qué** se defiende; los argumentos, **por qué**.', { paras: [['Muchos llegan con hambre a clase.'], ['Sostengo que el colegio debe dar desayuno.'], ['Quien desayuna se concentra mejor.'], ['Además, cuesta menos que repetir un año.']] }, [
      ['La primera prepara el terreno.', { luz: [0] }],
      ['«Sostengo que»: ahí está lo que se defiende. La tesis.', { luz: [1], nota: { 1: 'tesis: qué' } }],
      ['¿Por qué? Porque se concentra mejor. Argumento.', { luz: [2], nota: { 2: 'por qué' } }],
      ['¿Por qué más? Porque cuesta menos. Otro argumento.', { luz: [3], nota: { 3: 'por qué' } }],
      ['La prueba: responde «¿qué?» o responde «¿por qué?».', {}],
    ], 'Tesis: ¿qué defiende? Argumento: ¿por qué?'),
    xpHaz('hoja', 'Subraya la **tesis**.', { modo: 'toca', meta: [2], paras: [['El río pasa a dos cuadras.', 'Nadie lo mira.'], ['La ciudad debería abrir un paseo en la orilla.', 'Caminar baja el estrés.']], pista: 'Esa prepara el terreno o responde «¿por qué?».' }, 'Lo que se defiende, no las razones.')],
  ['Tipos de argumento',
    xpMira('hoja', 'Segunda idea: las razones pueden ser de **varias clases**.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Ocho de cada diez lo prefieren.'], ['En Tunja lo hicieron y bajó el ruido.'], ['Según la física Ana Gil, funciona.'], ['Quitar el freno no hace mejor un carro.'], ['Si hay sombra, la gente camina más.']] }, [
      ['Cifras: argumento de datos.', { luz: [0], nota: { 0: 'datos' } }],
      ['Un caso con nombre: ejemplo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Habla un experto: argumento de autoridad.', { luz: [2], nota: { 2: 'autoridad' } }],
      ['Una comparación con otra cosa: analogía.', { luz: [3], nota: { 3: 'analogía' } }],
      ['Una cosa trae otra: causa.', { luz: [4], nota: { 4: 'causa' } }],
    ], 'Datos, ejemplo, autoridad, analogía y causa.'),
    xpHaz('hoja', 'Pon al margen el tipo de cada argumento.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['analogía', 'datos', 'autoridad'], meta: [2, 0, 1], paras: [['Lo recomienda la pediatra Luz Rey.'], ['Una ciudad sin parques es una casa sin ventanas.'], ['El 40 % no tiene carro.']], pista: 'Alguno no va ahí. Busca un experto, una comparación y una cifra.' }, 'Cada clase tiene su huella.')],
  ['La objeción y su respuesta',
    xpMira('hoja', 'Tercera idea: un buen texto nombra lo que diría **el otro lado** y le responde.', { paras: [['Hay quien piensa que el desayuno es tarea de la casa.'], ['Algunas casas, sin duda, pueden.'], ['Las loncheras vacías de los lunes cuentan el resto.']] }, [
      ['«Se dirá que» o «Hay quien piensa»: la objeción.', { luz: [0], nota: { 0: 'objeción' } }],
      ['«Sin duda», «admito que»: concede una parte.', { luz: [1], nota: { 1: 'concesión' } }],
      ['Y responde con un hecho, sin decir «pero».', { luz: [2], nota: { 2: 'respuesta' } }],
      ['La respuesta puede refutar o quitarle peso (relativizar).', {}],
      ['Un dato apoya la tesis, la debilita o no pesa.', {}],
      ['Al final, el texto suele volver a la tesis.', {}],
    ], '«Hay quien piensa» objeta, «sin duda» concede y un hecho puede responder sin «pero».'),
    xpHaz('hoja', 'Subraya la **concesión**.', { modo: 'toca', meta: [1], paras: [['Dirán que sale caro.', 'Admito que el primer año cuesta.'], ['Desde el segundo, se paga solo.', 'Por eso hay que empezar ya.']], pista: 'Esa objeta, responde o concluye. Busca dónde acepta una parte.' }, '«Admito que» acepta una parte.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Tesis: «Hay que **cerrar al tráfico** la calle los domingos». Tacha los dos datos que **no** la apoyan.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['En otra ciudad, las ventas subieron.'], ['La calle tiene doce cuadras.'], ['Los niños juegan sin peligro.'], ['El hospital quedaría sin acceso.']], pista: 'Alguna de las tachadas sí da una razón para cerrarla.' }, 'Uno no pesa y el otro la debilita.')],
], 'Qué defiende, por qué, qué diría el otro lado y cómo se le responde.');

xpLec('pu-ag-2', [
  ['Para qué escribe',
    xpMira('hoja', 'Empecemos por la idea: la **intención** es para qué se escribe.', { letras: ['A', 'B', 'C', 'D'], paras: [['El tren sale a las seis y cuesta tres mil.'], ['Súbase al tren: llegará antes y contaminará menos.'], ['Prometieron tren y entregaron un anuncio.'], ['¿Qué perdemos cuando dejamos de esperar un tren?']] }, [
      ['Datos y ya: informar.', { luz: [0], nota: { 0: 'informar' } }],
      ['Invita a hacer algo: persuadir.', { luz: [1], nota: { 1: 'persuadir' } }],
      ['Señala un defecto: criticar.', { luz: [2], nota: { 2: 'criticar' } }],
      ['Piensa en voz alta: reflexionar.', { luz: [3], nota: { 3: 'reflexionar' } }],
      ['Los bordes ya dan una pista: una columna de humor no informa a secas.', {}],
    ], 'Informar, persuadir, criticar o reflexionar: ¿qué quiere lograr en quien lee?'),
    xpHaz('hoja', 'Pon al margen la intención de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['criticar', 'informar', 'persuadir'], meta: [1, 2, 0], paras: [['El museo abre a las nueve.'], ['Venga: no se arrepentirá.'], ['Gastaron en la puerta lo que faltaba para los cuadros.']], pista: 'Alguno no va ahí. ¿Da un dato, invita o señala un defecto?' }, 'El mismo museo sirve para tres intenciones.')],
  ['El tono',
    xpMira('hoja', 'Segunda idea: el **tono** es la actitud, y se oye hasta en un adverbio.', { paras: [['El informe, curiosamente, se perdió.'], ['Por fortuna, había copia.'], ['Una oficina ejemplar: abre una hora al mes.'], ['Entiendo a quien se cansó de esperar.']] }, [
      ['«Curiosamente» no agrega un dato: sospecha.', { luz: [0], nota: { 0: 'sospecha' } }],
      ['«Por fortuna» muestra alivio.', { luz: [1], nota: { 1: 'alivio' } }],
      ['«Ejemplar», pero abre una hora: dice lo contrario. Ironía.', { luz: [2], nota: { 2: 'ironía' } }],
      ['Y aquí comprende: el tono cambia según de quién se habla.', { luz: [3], nota: { 3: 'comprensión' } }],
      ['La prueba: quita la palabra. Si el dato queda, solo había actitud.', {}],
    ], 'Quita el adverbio: si el dato sigue, lo que perdiste era la actitud del autor.'),
    xpHaz('hoja', 'Subraya la palabra que **solo** muestra actitud.', { modo: 'toca', unidos: true, quietos: [0, 2, 4, 6], meta: [3], paras: [['El bus pasó ', 'dos veces', ' y, ', 'lamentablemente', ', las ', 'dos', ' iba lleno.']], pista: 'Si quitas esa, se pierde un dato. Busca la que solo dice lo que le parece.' }, 'Sin «lamentablemente», el hecho queda completo.')],
  ['Comillas con intención',
    xpMira('hoja', 'Tercera idea: las **comillas** también tienen intención, y cada párrafo, una función.', { paras: [['Ofrecen viajes «sin sorpresas».'], ['En su contrato no está la palabra «devolución».'], ['No me burlo de quien compra.'], ['Antes de pagar, pregunte quién responde.']] }, [
      ['Copia la promesa y toma distancia.', { luz: [0], nota: { 0: 'con distancia' } }],
      ['Aquí muestra una palabra que falta.', { luz: [1], nota: { 1: 'lo que no dicen' } }],
      ['«No me burlo»: aclara a quién no critica.', { luz: [2], nota: { 2: 'aclara' } }],
      ['Y termina con un consejo.', { luz: [3], nota: { 3: 'aconseja' } }],
      ['Criticar un método no es burlarse de quien cae en él.', {}],
      ['La ironía se prueba: debajo del elogio hay un problema.', {}],
    ], 'Comillas que toman distancia o muestran lo que falta. Y criticar algo no es burlarse de las personas.'),
    xpHaz('hoja', 'Subraya la oración **irónica**.', { modo: 'toca', meta: [1], paras: [['El ascensor lleva un mes dañado.', 'Excelente servicio: así hacemos ejercicio.'], ['Los vecinos firmaron una carta.', 'Nadie ha respondido.']], pista: 'Esa cuenta un hecho. Busca el elogio que no puede ser en serio.' }, 'Elogiar lo dañado: dice lo contrario.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Por supuesto, el puente se cayó **otra vez**». Tacha los dos tonos que **no** tiene.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['alegre'], ['crítico'], ['neutral']], pista: 'Alguno de los tachados sí se oye en «por supuesto» y «otra vez».' }, 'Se esperaba lo peor: eso es criticar.')],
], 'Para qué escribe, con qué actitud, y de quién habla en cada frase.');

xpLec('pu-ag-3', [
  ['Comprobar o valorar',
    xpMira('hoja', 'Empecemos por la idea: un **hecho** se puede **comprobar**; una **opinión** **valora**.', { letras: ['A', 'B', 'C'], paras: [['El puente mide 80 metros.'], ['El puente es horrible.'], ['El puente se abrió en 1960.']] }, [
      ['Se puede medir: es un hecho.', { luz: [0], nota: { 0: 'hecho' } }],
      ['¿Con qué se mide lo horrible? Opinión.', { luz: [1], nota: { 1: 'opinión' } }],
      ['Hay un registro: es un hecho.', { luz: [2], nota: { 2: 'hecho' } }],
      ['«Mejor», «peor», «lamentable», «a mi juicio» suelen delatar opinión.', {}],
      ['Pero la prueba es otra: ¿se puede verificar?', {}],
    ], 'Pregunta: si alguien lo duda, ¿hay a dónde ir a mirar?'),
    xpHaz('hoja', '**Tacha** las dos opiniones.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['El mercado cierra a las dos.'], ['Cerrar a las dos es absurdo.'], ['Es el mercado más acogedor.'], ['Hay cuarenta puestos.']], pista: 'Alguna de las tachadas se puede ir a comprobar.' }, 'La hora y los puestos se verifican.')],
  ['Opiniones escondidas',
    xpMira('hoja', 'Segunda idea: hay opiniones **sin** palabra que las delate, y hechos con palabras que **parecen** valorar.', { letras: ['A', 'B', 'C', 'D'], paras: [['El plan es acertado y ya es hora de aplicarlo.'], ['Nada ha unido tanto al pueblo.'], ['Es un suelo rico en hierro.'], ['Buena parte, el 45 %, vive lejos.']] }, [
      ['«Acertado», «ya es hora»: juzga y exige. Opinión.', { luz: [0], nota: { 0: 'opinión' } }],
      ['«Tanto» no se puede medir: opinión.', { luz: [1], nota: { 1: 'opinión' } }],
      ['«Rico en hierro» se mide en un laboratorio: hecho.', { luz: [2], nota: { 2: 'hecho' } }],
      ['«Buena parte», con su cifra: hecho.', { luz: [3], nota: { 3: 'hecho' } }],
      ['No mires la palabra sola: mira la oración.', {}],
      ['Y hay palabras que opinan calladas, como «mendigar» por «pedir».', {}],
    ], 'No basta la palabra: «rico en» describe y «ya es hora» opina.'),
    xpHaz('hoja', 'Subraya la oración que es un **hecho**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tienen toda la razón en protestar.'], ['Es el árbol más alto: mide veinte metros.'], ['Hace falta que alguien responda.']], pista: 'Esa juzga o exige. ¿Cuál se puede ir a medir?' }, '«Más alto», aquí, se mide en metros.')],
  ['Hechos que apoyan opiniones',
    xpMira('hoja', 'Tercera idea: los textos mezclan los dos, y un **hecho** es lo que **prueba**.', { paras: [['Prestó ocho mil juegos el año pasado.'], ['Es la ludoteca más querida.'], ['Quienes jugaban allí hoy la atienden.'], ['Ojalá la arreglen pronto.']] }, [
      ['Un dato: se puede revisar.', { luz: [0], nota: { 0: 'hecho' } }],
      ['Una valoración apoyada en ese dato.', { luz: [1], nota: { 1: 'opinión' } }],
      ['Otro hecho: prueba que formó gente.', { luz: [2], nota: { 2: 'hecho' } }],
      ['Un deseo: también es opinión.', { luz: [3], nota: { 3: 'opinión' } }],
      ['Si comparas dos cifras, también deduces hechos.', {}],
      ['Una crónica cuenta hechos y de paso opina.', {}],
    ], 'Para probar hace falta un hecho; la opinión se apoya en él.'),
    xpHaz('hoja', 'Subraya el hecho que **prueba** que el coro crece.', { modo: 'toca', meta: [2], paras: [['El coro canta precioso.', 'Todos lo admiran.'], ['Pasó de nueve a treinta voces en un año.', 'Merece una sala mejor.']], pista: 'Esa valora o desea. Busca lo que se puede contar.' }, 'Nueve y treinta: se cuentan.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la **opinión** que no usa «mejor», «peor» ni «debería».', { modo: 'toca', meta: [3], paras: [['La feria dura tres días.', 'Vienen artesanos de ocho pueblos.'], ['El año pasado llovió dos tardes.', 'Ninguna fiesta se le compara.']], pista: 'Esa se puede verificar. ¿Cuál no tiene con qué medirse?' }, 'No hay cómo medir «ninguna se le compara».')],
], 'Verificar es la prueba. Y las palabras, solas, engañan.');
;
//#archivo js/explora-pu-dt.js
// Preuniversitario · lectura, mundo 10 «Lectura de dos textos» (Explora): pu-dt-1 y pu-dt-2. Textos cortos propios.
xpLec('pu-dt-1', [
  ['En los dos o en uno',
    xpMira('hoja', 'Empecemos por la idea: una **coincidencia** tiene que estar en **los dos** textos.', { letras: ['1', '2', 'a', 'b', 'c'], paras: [['Los patios con árboles refrescan; hay que cuidarlos.'], ['Los patios con árboles ensucian; hay que cuidarlos con turnos.'], ['Hay que cuidarlos.'], ['Refrescan.'], ['Ensucian.']] }, [
      ['Dos textos sobre lo mismo, con enfoques distintos.', { luz: [0, 1] }],
      ['«Hay que cuidarlos» está en los dos: coincidencia.', { luz: [0, 1, 2], nota: { 2: 'los dos' } }],
      ['«Refrescan» solo está en el primero.', { luz: [0, 3], nota: { 3: 'solo el 1' } }],
      ['«Ensucian», solo en el segundo.', { luz: [1, 4], nota: { 4: 'solo el 2' } }],
      ['El enfoque: uno mira lo que dan y otro lo que quitan.', {}],
    ], 'Busca cada idea en los dos. Si solo está en uno, es diferencia.'),
    xpHaz('hoja', 'Texto 1: «Leer en papel cansa menos y se recuerda más». Texto 2: «Leer en papel se recuerda más, pero pesa». Subraya la **coincidencia**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cansa menos.'], ['Se recuerda más.'], ['Pesa.']], pista: 'Esa está solo en uno. Búscala en el otro texto.' }, 'Coincidir: estar en los dos.')],
  ['Uno explica al otro',
    xpMira('hoja', 'Segunda idea: a veces un texto **explica** lo que el otro solo afirma.', { letras: ['1', 'a', 'b', 'c'], paras: [['Texto 1: los niños se duermen en la tercera clase.'], ['Texto 2: el almuerzo se sirve a las diez y da sueño.'], ['Texto 2: los niños se duermen en clase.'], ['Texto 2: las clases duran una hora.']] }, [
      ['El primero cuenta algo, pero no dice por qué.', { luz: [0] }],
      ['«El almuerzo da sueño»: esa es la causa. Lo explica.', { luz: [0, 1], nota: { 1: 'lo explica' } }],
      ['Repetir no es explicar.', { luz: [2], nota: { 2: 'repite' } }],
      ['Un dato que no toca la causa, tampoco.', { luz: [3], nota: { 3: 'no toca la causa' } }],
      ['La prueba: pon «porque» entre los dos.', { luz: [0, 1] }],
      ['Y no hace falta que los autores estén de acuerdo.', {}],
    ], 'Pon «porque» entre los dos: si tiene sentido, uno explica al otro.'),
    xpHaz('hoja', 'Texto 1: «En esa calle hay menos accidentes». Subraya lo que lo **explica**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['En esa calle casi no hay choques.'], ['La calle tiene nombre de pájaro.'], ['Allá pusieron reductores de velocidad.']], pista: 'Esa repite o no toca la causa. Prueba con «porque».' }, 'Menos accidentes porque van más despacio.')],
  ['Con qué se sostiene',
    xpMira('hoja', 'Tercera idea: también se compara **con qué** respalda cada texto lo que dice.', { paras: [['Varios estudios señalan que puede servir.'], ['Una maestra cuenta que le funcionó.'], ['Yo lo he visto en mi taller.']] }, [
      ['«Estudios», «puede»: investigación y cautela.', { luz: [0], nota: { 0: 'investigación' } }],
      ['Lo que cuenta otra persona.', { luz: [1], nota: { 1: 'lo cuenta otro' } }],
      ['«Yo», «mi taller»: experiencia propia.', { luz: [2], nota: { 2: 'experiencia del autor' } }],
      ['Es una diferencia de respaldo, no de tema.', {}],
      ['Y los textos se unen con «en cambio», «del mismo modo», «por eso».', {}],
    ], 'Investigación, lo que cuenta otro o experiencia propia: mira la persona y la cautela.'),
    xpHaz('hoja', 'Pon al margen el respaldo de cada oración.', { modo: 'margen', rotulos: ['experiencia propia', 'lo cuenta otro', 'investigación'], meta: [1, 2, 0], paras: [['Mi vecino dice que su huerta mejoró.'], ['Una encuesta a mil hogares lo confirma.'], ['En mi huerta, el abono tardó un mes.']], pista: 'Alguno no va ahí. ¿Habla «yo», habla otro o habla un estudio?' }, 'La primera persona delata la experiencia.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Texto 1: «El tren une y contamina poco». Texto 2: «El tren une, pero parte el bosque». **Tacha** las dos que no son coincidencia.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Contamina poco.'], ['Une a la gente.'], ['Parte el bosque.']], pista: 'Alguna de las tachadas sí está en los dos textos.' }, 'Solo una idea está en ambos.')],
], 'Busca en los dos, prueba con «porque» y compara los respaldos.');

xpLec('pu-dt-2', [
  ['La tesis como lente',
    xpMira('hoja', 'Empecemos por la idea: para saber qué **diría** un autor, se usa **su tesis** como lente.', { letras: ['1', 'a', 'b', 'c'], paras: [['Autora: los museos deberían ser gratis.'], ['«Cobremos solo a los turistas.»'], ['«Que entre quien quiera, sin boleta.»'], ['«Subamos la entrada.»']] }, [
      ['Esta es su tesis.', { luz: [0] }],
      ['«Sin boleta»: encaja con su tesis.', { luz: [0, 2], nota: { 2: 'lo diría' } }],
      ['«Subamos»: contradice su tesis.', { luz: [3], nota: { 3: 'no lo diría' } }],
      ['«Solo a los turistas»: tampoco; pidió gratis, sin excepción.', { luz: [1], nota: { 1: 'no lo diría' } }],
      ['No puede contradecir lo que ya dijo.', {}],
    ], 'Pon la frase frente a la tesis: si la contradice, no lo diría.'),
    xpHaz('hoja', 'Tesis: «Las tareas deben hacerse **en clase**». Subraya lo que **diría** ese autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«Más tareas para el fin de semana.»'], ['«Guarden los últimos veinte minutos para practicar aquí.»'], ['«Los papás deben ayudar por la noche.»']], pista: 'Esa manda la tarea para la casa: contradice su tesis.' }, 'Lo que diría cabe dentro de su tesis.')],
  ['Conceder, proponer, rechazar',
    xpMira('hoja', 'Segunda idea: mira qué **sostiene**, qué **concede** y qué **rechaza** cada autor.', { paras: [['El taxi es más cómodo.'], ['Por supuesto, cuesta más.'], ['Los críticos dicen que es inseguro;'], ['pero esa crítica es vieja.'], ['Propongo compartirlo.']] }, [
      ['Lo que sostiene: es idea suya.', { luz: [0], nota: { 0: 'sostiene' } }],
      ['«Por supuesto», «no niego»: lo concede. También vale como idea suya.', { luz: [1], nota: { 1: 'concede' } }],
      ['«Los críticos dicen»: no es de él.', { luz: [2], nota: { 2: 'lo dicen otros' } }],
      ['«Pero» la rechaza: no está de acuerdo.', { luz: [3], nota: { 3: 'la rechaza' } }],
      ['«Propongo»: ofrece una salida.', { luz: [4], nota: { 4: 'propone' } }],
      ['Con eso se oye su tono: tajante, conciliador, propositivo…', {}],
    ], 'Lo que concede cuenta como suyo; lo que «los críticos dicen» y él rechaza, no.'),
    xpHaz('hoja', 'Subraya la idea que **no** se le puede atribuir al autor.', { modo: 'toca', meta: [2], paras: [['El barco es lento.', 'No niego que es bonito.'], ['Hay quienes dicen que es gratis;', 'se equivocan.'], ['Propongo un puente.']], pista: 'Esa la sostiene, la concede o la propone. Busca la que dicen otros.' }, '«Hay quienes dicen» y «se equivocan»: no es suya.')],
  ['Un tercero en la discusión',
    xpMira('hoja', 'Tercera idea: alguien puede tomar ideas de los dos para **discutir con uno**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Tesis del Uno: todos deben ir en bicicleta.'], ['Dos: muchos viven en lomas.'], ['Uno: admito que bajo la lluvia es difícil.'], ['Uno: la bicicleta no contamina.']] }, [
      ['Un vecino quiere argumentos contra el Uno.', { luz: [0] }],
      ['Las lomas: idea del Dos que choca. Le sirve.', { luz: [1], nota: { 1: 'le sirve' } }],
      ['La lluvia: la concede el propio Uno. También le sirve.', { luz: [2], nota: { 2: 'le sirve' } }],
      ['No contaminar favorece al Uno: no le sirve.', { luz: [3], nota: { 3: 'no le sirve' } }],
      ['Un dato apoya, debilita o no pesa frente a esa tesis.', {}],
      ['No importa de qué texto salga.', {}],
    ], 'Sirve lo que su autor sostiene o concede y choca con la tesis.'),
    xpHaz('hoja', 'Tesis del Uno: «El colegio debe empezar a las seis». **Tacha** las dos que no sirven **contra** ella.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Uno: así queda la tarde libre.'], ['Dos: a esa hora nadie se concentra.'], ['Dos: el colegio tiene dos pisos.']], pista: 'Alguna de las tachadas sí choca con empezar a las seis.' }, 'Una la favorece y otra no pesa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Autor: «Los perros deben ir **sueltos en parques cercados**». Subraya lo que diría ante «perros siempre con correa».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['«De acuerdo: siempre con correa.»'], ['«Que anden sueltos por la calle.»'], ['«En un parque con cerca, la correa sobra.»']], pista: 'Esa contradice su tesis o dice más de lo que él pidió.' }, 'Ni se contradice ni exagera.')],
], 'Su tesis es el lente; lo que concede es suyo; lo que rechaza, no.');
;
//#archivo js/explora-pu-rf.js
// Preuniversitario · lectura, mundo 11 «Referencia y cohesión» (Explora): pu-rf-1 y pu-rf-2. Textos cortos propios.
xpLec('pu-rf-1', [
  ['El referente',
    xpMira('hoja', 'Empecemos por la idea: un **pronombre** reemplaza algo ya dicho, su **referente**.', { unidos: true, paras: [['Nora guardó ', 'la carta', ' en ', 'el cajón', '. Después ', 'la', ' buscó y no ', 'lo', ' pudo abrir.']] }, [
      ['«La buscó». ¿Qué buscó? Se mira hacia atrás.', { luz: [5] }],
      ['«Buscó la carta»: femenino y con sentido.', { luz: [1, 5] }],
      ['«No lo pudo abrir». Masculino: el cajón.', { luz: [3, 7] }],
      ['La prueba: reemplaza y lee toda la oración.', {}],
      ['Género y número ayudan; el sentido decide.', { luz: [1, 3] }],
    ], 'Busca hacia atrás, reemplaza y lee: si tiene sentido, ese es.'),
    xpHaz('hoja', 'Subraya el referente de «**ellos**».', { modo: 'toca', unidos: true, quietos: [1, 3, 5], meta: [2], paras: [['Las maestras', ' recibieron a ', 'los abuelos del barrio', ' en ', 'la cancha', '; ellos contaron historias.']], pista: 'Ese no concuerda: «ellos» es masculino y plural.' }, 'Masculino y plural: solo uno concuerda.')],
  ['Este y aquel',
    xpMira('hoja', 'Segunda idea: «**este**» es lo más cercano y «**aquel**», lo más lejano.', { unidos: true, paras: [['Compró ', 'un violín', ' y ', 'un tambor', '; ', 'este', ' suena fuerte, ', 'aquel', ' suena dulce.']] }, [
      ['Dos cosas nombradas en orden.', { luz: [1, 3] }],
      ['«Este»: la más cercana hacia atrás. El tambor.', { luz: [3, 5] }],
      ['«Aquel»: la más lejana. El violín.', { luz: [1, 7] }],
      ['El sentido lo confirma: el tambor suena fuerte.', { luz: [3, 5] }],
      ['«Esto último» es lo último de una lista.', {}],
      ['Y «eso» puede apuntar a un hecho completo.', {}],
    ], 'Este, el cercano; aquel, el lejano; esto último, el final de la lista.'),
    xpHaz('hoja', '«Hablaron la jueza y la testigo; **aquella** preguntó y **esta** respondió». Pon al margen quién es cada una.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['la testigo', 'la jueza'], meta: [1, 0], paras: [['aquella'], ['esta']], pista: 'Alguna no va ahí. Cuenta hacia atrás: ¿cuál está más cerca?' }, 'La jueza, primero y lejos; la testigo, cerca.')],
  ['Lo que da por contado',
    xpMira('hoja', 'Tercera idea: «**la** aplicación», «**en cambio**» o «**al día siguiente**» dan algo por contado.', { paras: [['Dos hermanas tienen un molino.'], ['La mayor madruga;', 'la menor, en cambio, trasnocha.'], ['Una tarde el molino se dañó', 'porque se partió el eje.'], ['Al día siguiente lo arreglaron juntas.']] }, [
      ['«Un molino»: se presenta.', { luz: [0], nota: { 0: 'se presenta' } }],
      ['«En cambio» se opone a lo anterior: va después.', { luz: [1, 2] }],
      ['«El molino»: ya es conocido.', { luz: [3], nota: { 2: 'ya conocido' } }],
      ['«Porque»: el eje partido es la causa.', { luz: [3, 4] }],
      ['«Al día siguiente» ¿de cuál? Del daño.', { luz: [5], nota: { 3: 'después' } }],
      ['Una idea del relato también se lleva a otros casos: se buscan sus piezas.', {}],
    ], '«Un» presenta, «el» retoma; «en cambio» y «al día siguiente» van después de algo.'),
    xpHaz('hoja', 'Subraya la oración que **no puede ir de primera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un pescador encontró una botella.'], ['El pescador, en cambio, no quiso abrirla.'], ['En el puerto vive una niña curiosa.']], pista: 'Esa presenta a alguien: puede abrir el relato. Busca la que da algo por contado.' }, '«El» y «en cambio» piden algo antes.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya aquello a lo que apunta «**eso**».', { modo: 'toca', unidos: true, quietos: [0, 2, 4], meta: [3], paras: [['Cuentan que ', 'el capitán', ' ', 'regaló su barco', '; eso nadie lo esperaba.']], pista: 'Ese es una persona. ¿Qué fue lo que nadie esperaba?' }, '«Eso» apuntó a un hecho completo.')],
], 'Hacia atrás, reemplaza y lee; este cerca, aquel lejos.');

xpLec('pu-rf-2', [
  ['Otro nombre para lo mismo',
    xpMira('hoja', 'Empecemos por la idea: para no repetir, se **sustituye** con otra palabra.', { paras: [['El gato subió al techo.'], ['El felino miró abajo.'], ['El animal no se movió.'], ['El «rey del barrio» se durmió.']] }, [
      ['Primero aparece con su nombre.', { luz: [0], nota: { 0: 'el gato' } }],
      ['«El felino» es el mismo gato, con otra palabra.', { luz: [1], nota: { 1: 'el gato' } }],
      ['«El animal» es más general: sigue siendo él.', { luz: [2], nota: { 2: 'el gato' } }],
      ['Un apodo entre comillas también.', { luz: [3], nota: { 3: 'el gato' } }],
      ['Es una sustitución: cuatro nombres, un solo gato.', {}],
    ], 'Sinónimo, palabra más general o apodo: nombres distintos para lo mismo.'),
    xpHaz('hoja', 'Pon al margen a quién nombra cada expresión: «El tren llevaba carbón para la reina».', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['el carbón', 'la reina', 'el tren'], meta: [1, 2, 0], paras: [['la soberana'], ['el largo gusano de hierro'], ['el mineral negro']], pista: 'Alguno no va ahí. ¿Cuál es una persona, cuál una máquina y cuál se quema?' }, 'Lo que se dice de cada uno lo delata.')],
  ['Lo que se calla',
    xpMira('hoja', 'Segunda idea: la **elipsis** calla lo que ya se dijo, y la **coma** guarda su lugar.', { unidos: true, paras: [['Ana estudia Medicina; Juan', ',', ' Derecho.'], ['Unos trajeron pan; otros', ',', ' queso.']] }, [
      ['«Juan, Derecho». ¿Qué falta?', { luz: [0] }],
      ['«Estudia». Ya se dijo: no se repite.', { luz: [0, 2] }],
      ['La coma ocupa su lugar.', { luz: [1] }],
      ['«Otros, queso»: falta «trajeron».', { luz: [3, 4, 5] }],
      ['Para entenderla, se busca en la primera mitad.', {}],
    ], 'Lo que falta está en la primera mitad; la coma guarda su puesto.'),
    xpHaz('hoja', '«Los lunes hay teatro; los martes, cine». Subraya lo que se **calló**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['los lunes'], ['hay'], ['teatro']], pista: 'Ponlo en vez de la coma: «los martes … cine».' }, 'Los martes hay cine.')],
  ['Contar en orden y unir',
    xpMira('hoja', 'Tercera idea: «el primero», «la segunda» se **cuentan** en el orden en que se nombró.', { unidos: true, paras: [['Tiene ', 'cabras', ', ', 'un horno', ' y ', 'una moto', '.'], ['Las primeras dan leche; el segundo, pan; la tercera lo lleva al pueblo.'], ['Por eso vive bien; sin embargo, trabaja mucho.']] }, [
      ['Tres cosas, en orden.', { luz: [1, 3, 5] }],
      ['Las primeras: las cabras, en plural.', { luz: [1, 7] }],
      ['El segundo: el horno, masculino. La tercera: la moto.', { luz: [3, 5, 7] }],
      ['«Por eso» trae lo que resulta; «sin embargo», lo que choca.', { luz: [8] }],
      ['Un «pero» necesita algo antes, y un balance va al final.', {}],
      ['Un dato apoya una tesis, la debilita o no pesa.', {}],
    ], 'Cuenta en orden y confirma con el género y el número.'),
    xpHaz('hoja', '«Sembró maíz, papa y ají; **el último** picó y **la segunda** se heló». Pon al margen qué es cada uno.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['el ají', 'la papa'], meta: [0, 1], paras: [['el último'], ['la segunda']], pista: 'Alguno no va ahí. Cuenta en orden y mira el género.' }, 'Tercero y segunda: el orden manda.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '**Tacha** las dos oraciones que **no** nombran al río.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['El río creció; la corriente rugía.'], ['El puente aguantó.'], ['El gigante marrón se llevó la cerca.'], ['Los vecinos miraban.']], pista: 'Alguna de las tachadas sí nombra al río con otras palabras.' }, '«Corriente» y «gigante marrón»: el mismo río.')],
], 'Otro nombre, un silencio o un número de orden: todos apuntan a algo ya dicho.');
;
//#archivo js/explora-pu-lf.js
// Preuniversitario · lectura, mundo 12 «Lenguaje figurado» (Explora): pu-lf-1 y pu-lf-2. Textos cortos propios.
xpLec('pu-lf-1', [
  ['Cuatro figuras',
    xpMira('hoja', 'Empecemos por la idea: una **figura** dice una cosa para hacer ver otra.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sus ojos eran dos faroles.'], ['Sus ojos brillaban como faroles.'], ['El mar susurraba su nombre.'], ['Te lo dije un millón de veces.']] }, [
      ['«Eran faroles»: dice que A es B. Metáfora.', { luz: [0], nota: { 0: 'metáfora' } }],
      ['«Como faroles»: con «como». Comparación.', { luz: [1], nota: { 1: 'comparación' } }],
      ['El mar no susurra: se le da algo humano. Personificación.', { luz: [2], nota: { 2: 'personificación' } }],
      ['Un millón de veces: exagera. Hipérbole.', { luz: [3], nota: { 3: 'hipérbole' } }],
      ['Busca «como»; si no está, mira si es, si es humano o si exagera.', {}],
    ], 'Es: metáfora. Como: comparación. Humano: personificación. Exagera: hipérbole.'),
    xpHaz('hoja', 'Pon al margen la figura de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C', 'D'], rotulos: ['hipérbole', 'metáfora', 'personificación', 'comparación'], meta: [3, 2, 0, 1], paras: [['Duerme como un tronco.'], ['La luna espía por la ventana.'], ['Esperé siglos.'], ['Tu risa es un cascabel.']], pista: 'Alguno no va ahí. Busca «como», algo humano, una exageración y un «es».' }, 'Cada figura tiene su seña.')],
  ['Qué quiere decir',
    xpMira('hoja', 'Segunda idea: el examen pregunta qué **significa** la figura, no solo su nombre.', { letras: ['1', 'a', 'b', 'c'], paras: [['El pueblo se quitó el sombrero ante ella.'], ['Todos usaban sombrero.'], ['El pueblo la admiró.'], ['El pueblo la nombró reina para siempre.']] }, [
      ['No se trata de sombreros.', { luz: [0] }],
      ['«Todos usaban»: al pie de la letra.', { luz: [1], nota: { 1: 'al pie de la letra' } }],
      ['«Reina para siempre»: le agrega.', { luz: [3], nota: { 3: 'de más' } }],
      ['Quitarse el sombrero es un gesto de admiración: justa.', { luz: [0, 2], nota: { 2: 'justa' } }],
      ['Se traduce la imagen sin agregarle nada.', {}],
    ], 'Pregunta qué hay de cierto detrás de la imagen y dilo sin agregar.'),
    xpHaz('hoja', '«El invierno se quedó a vivir en la casa». Subraya lo que **quiere decir**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Un señor llamado Invierno se mudó.'], ['Nadie volverá a sentir calor.'], ['En la casa hace mucho frío.']], pista: 'Esa la toma al pie de la letra o le agrega.' }, 'El frío que no se va.')],
  ['Dónde se esconde',
    xpMira('hoja', 'Tercera idea: a veces la figura va en un **inciso**, y la crónica la usa para pintar cada hora.', { paras: [['El trueno, ese viejo gruñón, despertó.'], ['Nadie duerme: la noche tiene ojos.'], ['A las seis ya se calmó.'], ['Pero quien lo oyó no lo olvida.']] }, [
      ['La coma abre otro nombre: una metáfora.', { luz: [0] }],
      ['Los dos puntos anuncian la razón, dicha con una imagen.', { luz: [1] }],
      ['«A las seis» ordena en el tiempo.', { luz: [2], nota: { 2: 'después' } }],
      ['El «Pero» cierra y vuelve al comienzo.', { luz: [3], nota: { 3: 'cierra' } }],
      ['Para resumir, las imágenes se quitan: queda lo que cambia.', {}],
    ], 'La coma puede abrir una metáfora; los dos puntos, su razón. En el resumen no van.'),
    xpHaz('hoja', 'Subraya el trozo que es **otro nombre** del faro.', { modo: 'toca', meta: [1], paras: [['El faro,', 'ese dedo de luz,', 'señala el puerto.'], ['Abajo duermen los barcos.']], pista: 'Ese no es otro nombre del faro. Busca entre las comas.' }, 'El inciso guardaba la metáfora.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '**Tacha** las dos frases que **no** tienen personificación.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['El camino es largo.'], ['El reloj nos regaña.'], ['La lluvia tocó a la puerta.'], ['Corre como el viento.']], pista: 'Alguna de las tachadas le da algo humano a una cosa.' }, 'Regañar y tocar la puerta son cosas de gente.')],
], 'Nombra la figura, tradúcela y no le agregues.');

xpLec('pu-lf-2', [
  ['Decir lo contrario',
    xpMira('hoja', 'Empecemos por la idea: la **ironía** dice lo contrario de lo que se piensa, y los **hechos** la delatan.', { paras: [['Llegó con dos horas de retraso.', '«Qué puntual», le dijeron.'], ['La gotera cayó sobre el piano.', '«Qué buen gusto musical tiene.»']] }, [
      ['Un hecho: llegó tarde.', { luz: [0], nota: { 0: 'hecho y elogio' } }],
      ['«Qué puntual» choca con el hecho.', { luz: [0, 1] }],
      ['Se piensa lo contrario: es ironía.', { luz: [1] }],
      ['Aquí también: nadie elogia de verdad una gotera.', { luz: [2, 3], nota: { 1: 'hecho y elogio' } }],
      ['Compara siempre lo que se dice con lo que pasa.', {}],
    ], 'Si lo que se dice choca con lo que pasa, es ironía.'),
    xpHaz('hoja', 'Subraya la frase **irónica**.', { modo: 'toca', meta: [1], paras: [['El plato llegó frío y sin cubiertos.', '«Aquí sí saben atender.»'], ['El mesero pidió disculpas.', 'Volvimos a los diez minutos.']], pista: 'Esa cuenta un hecho. Busca el elogio que choca con él.' }, 'Frío y sin cubiertos: no saben atender.')],
  ['La ironía sutil',
    xpMira('hoja', 'Segunda idea: en un texto serio la ironía puede ser **sutil**: está en el **tono**.', { letras: ['A', 'B', 'C'], paras: [['Anunció, con aire de gran noticia, una reunión más.'], ['Cargaba el formulario como quien carga una reliquia.'], ['Llegó la «solución»: otro letrero.']] }, [
      ['No hay un hecho que la contradiga.', { luz: [0] }],
      ['Pero el tono solemne no va con algo tan pequeño.', { luz: [0], nota: { 0: 'tono solemne' } }],
      ['Comparar un formulario con una reliquia también se burla.', { luz: [1], nota: { 1: 'comparación' } }],
      ['Y unas comillas toman distancia.', { luz: [2], nota: { 2: 'comillas' } }],
      ['La pregunta: ¿el autor se lo cree o toma distancia?', {}],
    ], 'La sutil no dice lo contrario de un hecho: pone un tono que no va con el asunto.'),
    xpHaz('hoja', 'Subraya la ironía **sutil**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['«Qué silencio», dijo entre los pitos.'], ['El bus pasó a las ocho.'], ['Estrenó, con la solemnidad de un presidente, su nuevo lápiz.']], pista: 'Esa dice lo contrario de un hecho o solo informa.' }, 'Demasiada solemnidad para un lápiz.')],
  ['Lo que de verdad piensa',
    xpMira('hoja', 'Tercera idea: detrás del elogio hay una **tesis escondida**.', { paras: [['Qué veloz es nuestro correo:', 'la carta tardó nueve meses.'], ['¿Para qué apurarse?', 'Las noticias también saben esperar.']] }, [
      ['«Veloz»: dale la vuelta.', { luz: [0] }],
      ['Nueve meses es un dato. Lo dice en serio.', { luz: [1], nota: { 0: 'elogio y dato' } }],
      ['La pregunta no espera respuesta: es retórica.', { luz: [2], nota: { 1: 'pregunta retórica' } }],
      ['Lo que piensa: el correo es muy lento.', { luz: [0, 1, 2, 3] }],
      ['Los datos se pesan contra esa tesis, no contra el elogio.', {}],
      ['Un inciso, como «veloces como son», también puede ser irónico.', {}],
    ], 'Dale la vuelta al elogio: ahí está la tesis. Los datos van en serio.'),
    xpHaz('hoja', '«Felicito al arquitecto: puso la puerta **a dos metros del suelo**». Subraya lo que **piensa** el autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La puerta es hermosa.'], ['La puerta está mal puesta.'], ['El arquitecto ganó un premio.']], pista: 'Esa se queda en el elogio o agrega algo. Dale la vuelta.' }, 'El dato desarma el elogio.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '**Tacha** las dos oraciones que van **en serio**.', { modo: 'tacha', meta: [1, 3], paras: [['Bendito sea el ascensor.', 'Lleva tres meses dañado.'], ['Nos mantiene delgados y unidos.', 'Vivo en el piso doce.']], letras: ['A', 'B'], pista: 'Alguna de las tachadas es un elogio que choca con los hechos.' }, 'Los datos van en serio; el elogio, no.')],
], 'Compara con los hechos, oye el tono y dale la vuelta al elogio.');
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
//#archivo js/explora-det-pu-cm.js
// Lecciones muy detalladas del mundo «pu-cm» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// pu-cm-2 «Fracciones», pu-cm-3 «Decimales y porcentajes» y pu-cm-4 «Potencias, raíces y estimación», para quien casi no sabe
// nada: antes de cada ejercicio hay un ejemplo resuelto despacio, con números que no son los del ejercicio.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas comunes
  // Barra de ancho w cortada en d partes, con las primeras n llenas.
  const tira = (K, x, y, w, h, d, n, cls = 'fa') => {
    let s = '';
    for (let i = 0; i < d; i++) s += K.r(x + i * w / d, y, w / d, h, i < n ? cls : 'fn', 2);
    return s;
  };
  // Tres errores: a la izquierda lo que está mal y a la derecha lo que está bien.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
    return K.l(14, 32, 326, 32, 'ls') + K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(64, v.m1, v.b1, v.f1) + fila(116, v.m2, v.b2, v.f2) + fila(168, v.m3, v.b3, v.f3);
  };
  // Recta de marcas 0..n con una ficha en v.p que salta desde v.de; `rot` escribe la marca donde cae.
  const salto = (K, X, y, de, p, rot) => {
    let h = '';
    if (Math.abs(p - de) > 0.4) {
      const pts = [];
      for (let i = 0; i <= 20; i++) pts.push([X(de + (p - de) * i / 20), y - 10 - Math.sin(Math.PI * i / 20) * 34]);
      h += K.pl(pts, 'lg') + K.c(X(de), y, 5, 'fn');
    }
    return h + K.c(X(p), y, 8, 'fo') + (rot ? K.t(X(p), y + 44, rot, 'to') : '');
  };

  // ======================================================================================================= pu-cm-2
  // Doce galletas repartidas en v.g platos (con v.u, mal repartidas).
  const platos = (v, K) => {
    const g = Math.max(1, R(v.g)), mal = R(v.u) === 1, n = mal ? [6, 3, 3] : Array(g).fill(12 / g), m = n.length, w = (320 - (m - 1) * 10) / m;
    let h = K.t(170, 24, v.t || '', 'ta');
    n.forEach((k, i) => {
      const x = 10 + i * (w + 10), cols = m === 1 ? 6 : k === 4 ? 2 : 3, filas = Math.ceil(k / cols);
      h += K.r(x, 40, w, 76, 'fn', 14);
      for (let j = 0; j < Math.floor(k); j++) h += K.c(x + w / 2 - (cols - 1) * 11 + (j % cols) * 22, 78 - (filas - 1) * 11 + Math.floor(j / cols) * 22, 8, mal ? 'ff' : 'fg');
      h += K.t(x + w / 2, 134, `${Math.floor(k)}`, 'b');
    });
    return h + K.t(170, 164, v.r || '', 'b tg');
  };
  // Tabla de 18 cm: los cortes disparejos (u = 0) se corren hasta quedar parejos (u = 1); v.n partes tomadas.
  const tabla = (v, K) => {
    const mal = [2, 7, 9, 14, 16], c = [0, ...mal.map((x, i) => x + v.u * (3 * (i + 1) - x)), 18], X = q => 30 + q * 280 / 18;
    let h = K.t(170, 24, v.t || '', 'ta');
    for (let i = 0; i < 6; i++) {
      h += K.r(X(c[i]), 46, X(c[i + 1]) - X(c[i]), 40, i < R(v.n) ? 'fa' : 'fn', 3);
      h += K.t((X(c[i]) + X(c[i + 1])) / 2, 106, `${R(c[i + 1] - c[i])}`, 's');
    }
    return h + K.cota(30, 120, 310, 120, 'toda la tabla: 18 cm') + K.t(170, 164, v.r || '', 'b tg');
  };
  // Múltiplos de 4 y de 6: el primero que se repite es 12.
  const multiplos = (v, K) => {
    let h = K.t(170, 22, v.t || '', 'ta');
    [[4, R(v.a), 36], [6, R(v.b), 82]].forEach(([k, n, y]) => {
      h += K.t(12, y + 20, `de ${k}`, 's tm', 'start');
      for (let i = 0; i < n; i++) h += K.r(55 + i * 44, y, 38, 30, R(v.m) && k * (i + 1) === 12 ? 'fg' : 'fa', 7) + K.t(74 + i * 44, y + 20, `${k * (i + 1)}`);
    });
    return h + K.t(95, 142, v.i || '', 'b') + K.t(245, 142, v.d || '', 'b') + K.t(170, 170, v.r || '', 's tm');
  };
  // Recta de 0.2 a 0.4 para meterse entre 1/4 y 1/3.
  const entre = (v, K) => {
    const X = q => 30 + (q - 0.2) * 1400, a = X(0.25), b = X(1 / 3), s = R(v.s);
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 90, 310, 90, 'lm') + K.l(a, 90, b, 90, 'lg gr');
    [[a, '1/4'], [b, '1/3']].forEach(([x, t]) => { h += K.l(x, 80, x, 100) + K.t(x, 70, t, 'b'); });
    if (s === 1) h += K.t(a, 122, '3/12', 's') + K.t(b, 122, '4/12', 's');
    if (s === 2) h += K.t(a, 122, '6/24', 's') + K.t(b, 122, '8/24', 's') + K.c(X(7 / 24), 90, 7, 'fo') + K.t(X(7 / 24), 122, '7/24', 'to');
    if (R(v.p)) h += K.c(X(2 / 7), 90, 7, 'fo') + K.t(X(2 / 7), 122, '2/7', 'to');
    return h + K.t(170, 158, v.r || '', 'b tg');
  };
  // Barra de 16 partes que se llena con pedazos hasta la marca de 13/16.
  const pedazosF = (v, K) => {
    const X = q => 26 + q * 18, a = R(v.a), b = R(v.b), c = R(v.c);
    let h = K.t(170, 20, v.t || '', 'ta') + tira(K, 26, 60, 288, 40, 16, 0);
    for (let i = 0; i < a; i++) h += K.r(X(i), 60, 18, 40, 'fa', 2);
    for (let i = 0; i < b; i++) h += K.r(X(8 + i), 60, 18, 40, 'fg', 2);
    for (let i = 0; i < c; i++) h += K.r(X(12 + i), 60, 18, 40, 'fo', 2);
    if (a === 8) h += K.t(X(4), 85, '1/2', 'b');
    if (b === 4) h += K.t(X(10), 85, '1/4', 'b');
    if (c === 1) h += K.t(X(12.5), 124, '1/16', 'to');
    return h + K.l(X(13), 48, X(13), 110, 'lf gr') + K.t(X(13), 40, '13/16', 'tf') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Jarra antes (7/9) y ahora (1/3, que se corta en novenos con v.k = 3).
  const jarra = (v, K) => {
    const k = Math.max(1, R(v.k)), g = R(v.g);
    let h = K.t(40, 34, 'antes: 7/9', 's', 'start') + tira(K, 40, 42, 260, 30, 9, 7);
    if (g) for (let i = 3; i < 7; i++) h += K.r(40 + i * 260 / 9, 42, 260 / 9, 30, 'ff', 2);
    h += K.t(40, 98, k === 3 ? 'ahora: 3/9' : 'ahora: 1/3', 's', 'start') + tira(K, 40, 106, 260, 30, 3 * k, k, 'fg');
    return h + K.l(40 + 260 / 3, 36, 40 + 260 / 3, 142, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Recta en doceavos, de 0 a 18/12.
  const doceavos = (v, K) => {
    const X = k => 22 + k * 16.4;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(18), 100, 'lm');
    for (let k = 0; k <= 18; k++) h += K.l(X(k), 95, X(k), 105, k % 6 ? 'lm' : '');
    [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, v.de, v.p, `${R(v.p)}/12`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // Un grupo en 9 partes iguales: 4 de ellas son 24 personas.
  const grupo = (v, K) => {
    const val = R(v.val), X = i => 26 + i * 32;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(28, 58, 152, 58, 'lg') + K.l(28, 54, 28, 64, 'lg') + K.l(152, 54, 152, 64, 'lg') + K.t(90, 48, '24 personas', 'tg');
    for (let i = 0; i < 9; i++) {
      h += K.r(X(i), 68, 32, 38, i < 4 ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < 4)) h += K.t(X(i) + 16, 93, '6', 'b');
    }
    return h + K.cota(26, 116, 314, 116, val === 2 ? 'total: 54 personas' : '¿cuántas en total?') + K.t(170, 160, v.r || '', 'b tg');
  };
  // Terreno de 20 lotes: v.s columnas sembradas; v.m marca primero lo sembrado y después su cuarta parte.
  const terreno = (v, K) => {
    const s = R(v.s), m = R(v.m);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) h += K.r(80 + c * 36 + 1, 34 + f * 28 + 1, 34, 26, c < s ? (m >= 2 && f === 3 ? 'fg' : 'fa') : 'fn', 4);
    if (m >= 1) h += K.l(79, 33, 224, 33, 'lg gr') + K.l(224, 33, 224, 147, 'lg gr') + K.l(224, 147, 79, 147, 'lg gr') + K.l(79, 147, 79, 33, 'lg gr');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Producto de fracciones escrito en grande, con los números que se tachan (v.k).
  const tachar = (v, K) => {
    const m = R(v.m), k = R(v.k), res = R(v.res);
    const fr = (x, n, d, tn, td, cls = '') => K.t(x, 70, n, `b ${cls}`) + K.l(x - 14, 80, x + 14, 80) + K.t(x, 102, d, `b ${cls}`)
      + (tn ? K.l(x - 11, 72, x + 11, 54, 'lf gr') : '') + (td ? K.l(x - 11, 104, x + 11, 86, 'lf gr') : '');
    const op = (x, s) => K.t(x, 86, s, 'b');
    let h = K.t(170, 24, v.t || '', 'ta');
    if (m === 0) {
      h += fr(52, '2', '3', 0, k) + op(88, '·') + fr(124, '3', '7', k, 0);
      if (res >= 1) h += op(162, '=') + fr(200, '6', '21', 0, 0);
      if (res >= 2) h += op(240, '=') + fr(282, '2', '7', 0, 0, 'to');
    } else {
      h += fr(34, '3', '4', 0, k) + op(66, '·') + fr(98, '4', '5', k, k) + op(130, '·') + fr(162, '5', '9', k, 0);
      if (res >= 1) h += op(198, '=') + fr(232, '3', '9', 0, 0);
      if (res >= 2) h += op(268, '=') + fr(304, '1', '3', 0, 0, 'to');
    }
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Coro de 20 personas: tres filas de la ciudad y una de veredas; en verde, quienes cantan en la tarde.
  const coro = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(160, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) {
      const canta = f < 3 ? a && c < 2 : b && c < 3;
      h += K.r(60 + c * 40 + 1, 34 + f * 26 + 1, 38, 24, canta ? 'fo' : f < 3 ? 'fa' : 'fg', 4);
    }
    return h + K.t(300, 78, 'ciudad', 's ta') + K.t(300, 130, 'veredas', 's tg') + K.t(170, 166, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de fracciones, veamos qué es **repartir** en partes iguales.', { dib: platos, v: { g: 1, u: 0, t: '', r: '' }, alto: 180 }, [
          ['Un entero es una cosa completa. Aquí, un paquete con 12 galletas.', { g: 1, t: 'el entero: 12 galletas' }],
          ['Repartir es separarlo en grupos. Entre 2 personas, cada una recibe 6.', { g: 2, t: 'entre 2 personas', r: '12 ÷ 2 = 6' }],
          ['El signo ÷ se lee «entre»: doce entre dos es igual a seis.', { r: '12 ÷ 2 = 6' }],
          ['Entre 3 personas, a cada una le tocan menos: 4 galletas.', { g: 3, t: 'entre 3 personas', r: '12 ÷ 3 = 4' }],
          ['El punto · significa «por». Al revés: 3 platos de 4 son 3 · 4 = 12.', { r: '3 · 4 = 12' }],
          ['Ojo: esto es repartir, pero no en partes iguales. A uno le tocaron 6 y a otros 3.', { u: 1, t: 'mal repartido', r: 'partes distintas' }],
        ], 'Repartir en partes iguales es dividir (÷): a todos les toca lo mismo.'),
        xpHaz('casillas', 'Reparte en partes iguales. ¿Cuánto le toca a cada uno?',
          { filas: [{ tex: '$18 \\div 3$', r: '6' }, { tex: '$28 \\div 4$', r: '7' }], fichas: ['6', '15', '7', '24', '9'], pista: 'Busca qué número, repetido 3 o 4 veces, da el total.' },
          '$18 \\div 3 = 6$ porque $3 \\cdot 6 = 18$, y $28 \\div 4 = 7$ porque $4 \\cdot 7 = 28$.'),
        xpMira('barras', 'Cada parte de un entero tiene **nombre**, según en cuántas partes iguales se corta. Escúchalos.', {}, [
          ['Cortado en 2 partes iguales, cada parte es un medio.', { barras: [{ n: 1, d: 2 }] }, '$\\tfrac12 \\text{: un medio}$'],
          ['Cortado en 3, cada parte es un tercio.', { barras: [{ n: 1, d: 3 }] }, '$\\tfrac13 \\text{: un tercio}$'],
          ['En 4, un cuarto. En 5, un quinto. En 6, un sexto.', { barras: [{ n: 1, d: 5 }] }, '$\\tfrac15 \\text{: un quinto}$'],
          ['Después vienen séptimo, octavo, noveno y décimo.', { barras: [{ n: 1, d: 10 }] }, '$\\tfrac{1}{10} \\text{: un décimo}$'],
          ['«Dos quintos»: arriba va el 2, las partes que tomas; abajo, el 5, en cuántas se cortó.', { barras: [{ n: 2, d: 5 }] }, '$\\tfrac25 \\text{: dos quintos}$'],
          ['Desde 11 partes se agrega «avos»: onceavos, doceavos, quinceavos.', { barras: [{ n: 5, d: 12 }] }, '$\\tfrac{5}{12} \\text{: cinco doceavos}$'],
        ], 'El nombre de la fracción dice cuántas partes se toman y en cuántas se cortó el entero.'),
        xpHaz('casillas', 'Escribe con números cada fracción que está en palabras.',
          { filas: [{ tex: '$\\text{dos tercios}$', r: '2/3' }, { tex: '$\\text{tres cuartos}$', r: '3/4' }, { tex: '$\\text{siete décimos}$', r: '7/10' }], fichas: ['2/3', '3/2', '3/4', '4/3', '7/10', '10/7'], pista: 'Primero va el número de partes que se toman; abajo, en cuántas se cortó.' },
          'Arriba, las partes que se toman; abajo, las partes en que se cortó el entero.')],
    ],
    previo: {
      'Comparar y sumar': [['Desde cero: el mismo denominador',
        xpMira('dibujo', 'Para juntar cuartos con sextos hace falta un corte que sirva a los dos. Para hallarlo usamos **múltiplos**.', { dib: multiplos, v: { a: 0, b: 0, m: 0, t: '', i: '', d: '', r: '' }, alto: 184 }, [
          ['Un múltiplo de 4 sale al multiplicar 4 por 1, por 2, por 3, y así.', { a: 6, t: 'múltiplos' }],
          ['Los múltiplos de 6 se hacen igual: 6, 12, 18, 24 y siguen.', { b: 6 }],
          ['El 12 aparece en las dos filas. Es el primer número que se repite.', { m: 1, r: 'el más pequeño que comparten: 12' }],
          ['Por eso cuartos y sextos se pueden convertir en doceavos.', { t: 'denominador común: 12' }],
          ['Un cuarto: abajo se pasó de 4 a 12, por 3. Arriba también por 3: 3/12.', { i: '1/4 = 3/12' }],
          ['Un sexto: de 6 a 12 es por 2. Arriba también por 2: 2/12.', { d: '1/6 = 2/12', r: 'ahora son pedazos del mismo tamaño' }],
        ], 'Denominador común: un número que sea múltiplo de los dos denominadores. Arriba se multiplica por lo mismo que abajo.'),
        xpHaz('casillas', '¿Cuál es el **denominador común más pequeño** de cada pareja?',
          { filas: [{ tex: '$\\tfrac13 \\text{ y } \\tfrac15$', r: '15' }, { tex: '$\\tfrac14 \\text{ y } \\tfrac{1}{10}$', r: '20' }], fichas: ['8', '15', '14', '20', '40'], pista: 'Escribe los múltiplos del número mayor y para en el primero que también sea del otro.' },
          'Para tercios y quintos sirve 15; para cuartos y décimos, 20.')]],
    },
    luego: {
      'Partes iguales': [['Paso a paso: cortar parejo',
        xpMira('dibujo', 'Una tabla de **18 cm** tiene que quedar cortada en sextos para tomar cinco. Pero alguien marcó mal los cortes.', { dib: tabla, v: { u: 0, n: 0, t: '', r: '' }, alto: 180 }, [
          ['Los números de abajo dicen cuánto mide cada pedazo, en centímetros.', { t: 'cortes disparejos' }],
          ['Unos miden 2 cm y otros 5 cm. Así ningún pedazo es un sexto.', { r: '2 no es igual a 5' }],
          ['Sextos son 6 partes iguales. Largo de cada una: 18 entre 6, que da 3.', { r: '18 ÷ 6 = 3 cm' }],
          ['Corremos los cortes a 3, 6, 9, 12 y 15 cm. Ahora todos miden 3.', { u: 1, t: 'cortes parejos' }],
          ['Ya podemos tomar cinco sextos: cinco pedazos de la tabla.', { n: 5, t: 'tomamos 5/6' }],
          ['Cinco pedazos de 3 cm son 15 cm. Quedó sin tomar un sexto.', { r: '5 · 3 = 15 cm' }],
        ], 'Primero largo total ÷ número de partes; después se toman las partes que dice el numerador.'),
        xpHaz('casillas', 'Una cuerda de **32 cm** se corta en octavos. ¿Cuánto mide un octavo? ¿Y tres octavos?',
          { filas: [{ tex: '$\\tfrac18$', r: '4 cm' }, { tex: '$\\tfrac38$', r: '12 cm' }], fichas: ['4 cm', '8 cm', '12 cm', '28 cm', '3 cm'], pista: 'Reparte los 32 cm en 8 partes iguales y luego junta tres.' },
          '$32 \\div 8 = 4$ cm cada octavo, y tres octavos son $3 \\cdot 4 = 12$ cm.')]],
      'Fracciones equivalentes': [['Paso a paso: hallar una gemela',
        xpMira('barras', 'Piden una fracción que mida lo mismo que **6/14** pero con **más** de 14 partes. Vamos en dos pasos.', {}, [
          ['Esta es 6/14: la barra cortada en 14 partes y 6 tomadas.', { barras: [{ n: 6, d: 14, label: '6/14' }] }, '$\\tfrac{6}{14}$'],
          ['Paso 1, simplificar: 6 y 14 se pueden dividir entre 2. Queda 3/7.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 3, d: 7, label: '3/7' }] }, '$\\tfrac{6 \\div 2}{14 \\div 2} = \\tfrac37$'],
          ['Paso 2: multiplicamos arriba y abajo de 3/7 por 3. Sale 9/21.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{3 \\cdot 3}{7 \\cdot 3} = \\tfrac{9}{21}$'],
          ['9/21 tiene 21 partes, más de 14, y termina justo donde 6/14.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ['No es la única: por 4 sale 12/28, que también vale lo mismo.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }, { n: 12, d: 28, label: '12/28' }] }, '$\\tfrac37 = \\tfrac{9}{21} = \\tfrac{12}{28}$'],
        ], 'Simplifica y después multiplica arriba y abajo por el mismo número hasta tener las partes que te piden.'),
        xpHaz('casillas', 'Simplifica la primera. A la segunda escríbela con **27 partes**.',
          { filas: [{ tex: '$\\tfrac{10}{16}$', r: '5/8' }, { tex: '$\\tfrac29$', r: '6/27' }], fichas: ['5/8', '8/10', '6/27', '2/27', '20/27'], pista: 'En la segunda, mira por cuánto hay que multiplicar el 9 para llegar a 27.' },
          '$\\tfrac{10}{16} = \\tfrac58$ dividiendo entre 2, y $\\tfrac29 = \\tfrac{6}{27}$ multiplicando por 3.')]],
      'Comparar y sumar': [
        ['Paso a paso: meterse en medio',
          xpMira('dibujo', '¿Se puede hallar una fracción **entre** 1/4 y 1/3, o sea, mayor que 1/4 y menor que 1/3? Sí. Mira cómo.', { dib: entre, v: { s: 0, p: 0, t: 'buscamos una fracción en medio', r: '' }, alto: 174 }, [
            ['En la recta, lo amarillo es la zona entre un cuarto y un tercio.', {}],
            ['En doceavos son 3/12 y 4/12. Entre 3 y 4 no cabe otro número entero.', { s: 1 }],
            ['Probemos otro corte, séptimos. El candidato es 2/7.', { s: 0, p: 1, t: 'probemos con 2/7' }],
            ['Cruzado: 2 de arriba por 4 de abajo da 8; 1 por 7 da 7. Gana 2/7.', { r: '8 y 7: 2/7 es mayor que 1/4' }],
            ['Con 1/3: 2 · 3 = 6 para 2/7 y 1 · 7 = 7 para 1/3. Gana 1/3.', { r: '6 y 7: 2/7 es menor que 1/3' }],
            ['Otro camino: partes el doble de finas. Entre 6/24 y 8/24 está 7/24.', { s: 2, p: 0, t: 'otro camino: veinticuatroavos', r: 'hay muchas respuestas' }],
          ], 'Prueba una fracción y compárala en cruz con las dos; o usa un corte más fino y escoge una de en medio.'),
          xpHaz('casillas', 'Pon en cada pareja una fracción que caiga **en medio**. Compara en cruz.',
            { filas: [{ tex: '$\\tfrac15 \\text{ y } \\tfrac14$', r: '2/9' }, { tex: '$\\tfrac23 \\text{ y } \\tfrac34$', r: '5/7' }], fichas: ['1/6', '2/9', '5/7', '4/5', '5/8'], pista: 'Prueba una ficha: debe ganarle a la primera y perder con la segunda.' },
            '$\\tfrac15 < \\tfrac29 < \\tfrac14$ y $\\tfrac23 < \\tfrac57 < \\tfrac34$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Hay pedazos sueltos: 1/2, 1/3, 1/4, 1/8 y 1/16. ¿Cuáles **tres** llenan justo **13/16** de la barra?', { dib: pedazosF, v: { a: 0, b: 0, c: 0, t: 'meta: llegar a la raya roja', r: '' }, alto: 172 }, [
            ['La barra está en 16 partes. La raya roja está en la parte 13.', {}],
            ['Pasamos cada pedazo a dieciseisavos: 1/2 son 8, 1/4 son 4 y 1/8 son 2.', { r: '1/2 = 8/16   1/4 = 4/16' }],
            ['El tercio no sirve: 16 no se reparte en 3 partes enteras. Se descarta.', { r: '1/3 no cabe exacto' }],
            ['Ponemos el medio: 8 partes. Faltan 5 para llegar a 13.', { a: 8, r: 'faltan 13 − 8 = 5' }],
            ['Agregamos un cuarto: 4 partes más y vamos en 12. Falta 1.', { b: 4, r: 'faltan 5 − 4 = 1' }],
            ['El último es 1/16. En total 8 + 4 + 1 = 13 partes. ¡Justo!', { c: 1, r: '8 + 4 + 1 = 13' }],
          ], 'Pasa todos los pedazos al mismo denominador y busca los que sumen exactamente lo que pide la meta.'),
          xpHaz('fichas', 'La barra está en **18 partes**. Pon **dos** pedazos que juntos lleguen justo a 11/18.',
            { slots: [{ x: 105, y: 100, w: 70 }, { x: 235, y: 100, w: 70 }], fichas: ['1/2', '1/3', '1/9', '1/6'], alto: 130,
              fondo: K => tira(K, 26, 30, 288, 34, 18, 0) + K.l(26 + 11 * 16, 20, 26 + 11 * 16, 72, 'lf gr') + K.t(26 + 11 * 16, 14, '11/18', 'tf') + K.t(170, 106, '+', 'b'),
              cumple: q => q.flat().sort().join() === '1/2,1/9', sol: ['1/2', '1/9'], pista: 'Convierte cada pedazo a partes de 18 y busca dos que sumen 11.' },
            '$\\tfrac12 + \\tfrac19 = \\tfrac{9}{18} + \\tfrac{2}{18} = \\tfrac{11}{18}$.')],
        ['Paso a paso: restar lo gastado',
          xpMira('dibujo', 'Una jarra estaba llena hasta **7/9** y ahora marca **1/3**. ¿Qué fracción se gastó? Se resta.', { dib: jarra, v: { k: 1, g: 0, r: '' }, alto: 182 }, [
            ['Arriba, cómo estaba la jarra. Abajo, cómo quedó.', {}],
            ['Lo gastado es lo de antes menos lo de ahora: 7/9 menos 1/3.', { r: '7/9 − 1/3 = ?' }],
            ['Para restar se necesitan pedazos iguales. Cada tercio se corta en 3.', { k: 3, r: '1/3 = 3/9' }],
            ['De 7 novenos quedaron 3. En naranja están los 4 que ya no están.', { g: 1, r: '7/9 − 3/9 = 4/9' }],
            ['Comprueba sumando: lo que queda, 3/9, más lo gastado, 4/9, da 7/9.', { r: '3/9 + 4/9 = 7/9' }],
            ['Error: restar arriba y abajo da 6/6, la jarra entera. Imposible gastar tanto.', { r: 'nunca se restan los de abajo' }],
          ], 'Para restar: el mismo denominador y se restan solo los numeradores. El denominador no cambia.'),
          xpHaz('casillas', 'Pasa a partes del mismo tamaño y resta.',
            { filas: [{ tex: '$\\tfrac{9}{10} - \\tfrac12$', r: '4/10' }, { tex: '$\\tfrac45 - \\tfrac12$', r: '3/10' }], fichas: ['4/10', '3/10', '8/8', '3/3', '13/10'], pista: 'En décimos: un medio son cinco décimos y cuatro quintos son ocho.' },
            '$\\tfrac{9}{10} - \\tfrac{5}{10} = \\tfrac{4}{10}$ y $\\tfrac{8}{10} - \\tfrac{5}{10} = \\tfrac{3}{10}$.')],
        ['Paso a paso: saltar en doceavos',
          xpMira('dibujo', 'En esta recta cada marca es **un doceavo**. Sumar es saltar a la derecha y restar, a la izquierda.', { dib: doceavos, v: { de: 0, p: 0, t: '12 marcas hacen 1 entero', r: '' }, alto: 190 }, [
            ['Con 12 marcas se llega al 1. Pasado el 1 hay más de un entero.', {}],
            ['Para 1/6 + 1/4, primero a doceavos: 1/6 es 2/12 y 1/4 es 3/12.', { de: 2, p: 2, t: '1/6 + 1/4', r: '1/6 = 2/12   1/4 = 3/12' }],
            ['La ficha sale de la marca 2 y salta 3 marcas a la derecha: cae en 5.', { p: 5, r: '2/12 + 3/12 = 5/12' }],
            ['Ahora 5/6 − 1/4. Salimos de 10/12 y retrocedemos 3 marcas.', { de: 10, p: 7, t: '5/6 − 1/4', r: '10/12 − 3/12 = 7/12' }],
            ['Y 2/3 + 3/4: salimos de 8/12 y avanzamos 9 marcas.', { de: 8, p: 17, t: '2/3 + 3/4', r: '8/12 + 9/12 = 17/12' }],
            ['17/12 pasa del 1: es un entero, 12/12, y 5 doceavos más. Es correcto.', { r: '17/12 = 12/12 + 5/12' }],
          ], 'Convierte a doceavos: la primera fracción dice dónde sales y la segunda cuántas marcas saltas.'),
          xpHaz('dibujo', 'La ficha sale de 1/4, que es la marca 3. Llévala al resultado de **1/4 + 5/6**.',
            { alto: 176, v: { k: 3 }, manijas: [{ k: 'k', min: 0, max: 18, et: 'marca donde cae' }], metas: { k: 13 },
              dib: (v, K) => {
                const X = k => 22 + k * 16.4; let h = K.l(22, 56, X(18), 56, 'lm') + K.t(170, 20, '1/4 + 5/6', 'b ta');
                for (let k = 0; k <= 18; k++) h += K.l(X(k), 51, X(k), 61, k % 6 ? 'lm' : '');
                [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 78, t, 's tm'); });
                return h + K.c(X(v.k), 56, 8, 'fo') + K.t(170, 104, `estás en ${Math.round(v.k)}/12`, 'to');
              } },
            '$\\tfrac56 = \\tfrac{10}{12}$: desde 3 saltas 10 marcas y caes en $\\tfrac{13}{12}$.')]],
      'La fracción de una cantidad': [
        ['Paso a paso: de la parte al total',
          xpMira('dibujo', 'Ahora al revés: **24 personas** son **4/9** de un grupo. ¿Cuántas personas hay en todo el grupo?', { dib: grupo, v: { val: 0, t: '', r: '' }, alto: 172 }, [
            ['El denominador 9 dice que el grupo entero son 9 partes iguales.', { t: 'el entero: 9 partes' }],
            ['El numerador 4 dice que las 24 personas ocupan 4 de esas partes.', { t: '4 partes son 24' }],
            ['Entonces en una sola parte hay 24 entre 4: son 6 personas.', { val: 1, r: '24 ÷ 4 = 6' }],
            ['Todas las partes son iguales: en cada una de las 9 hay 6.', { val: 2, t: 'las 9 partes' }],
            ['El total son 9 partes de 6, o sea 54 personas.', { r: '9 · 6 = 54' }],
            ['Comprueba: 54 entre 9 es 6, y por 4 da 24. Cuadra.', { r: '4/9 de 54 = 24' }],
          ], 'Si conoces la parte: divídela entre el numerador para hallar una parte y multiplica por el denominador.'),
          xpHaz('casillas', '¿Cuál es el **total**? Primero halla cuánto vale una sola parte.',
            { filas: [{ tex: '$18 \\text{ son } \\tfrac27$', r: '63' }, { tex: '$40 \\text{ son } \\tfrac58$', r: '64' }], fichas: ['63', '25', '64', '36', '126'], pista: 'Divide la cantidad entre el número de arriba y multiplica por el de abajo.' },
            '$18 \\div 2 = 9$ y $9 \\cdot 7 = 63$; $40 \\div 5 = 8$ y $8 \\cdot 8 = 64$.')],
        ['Paso a paso: una parte de otra',
          xpMira('dibujo', 'Un terreno tiene 20 lotes. Se siembran **4/5** y **un cuarto de lo sembrado** es papa. ¿Dónde está la papa?', { dib: terreno, v: { s: 0, m: 0, t: '20 lotes iguales', r: '' }, alto: 186 }, [
            ['El terreno está en 5 columnas de 4 lotes cada una.', {}],
            ['Sembrar 4/5 es ocupar 4 de las 5 columnas: 16 lotes.', { s: 4, t: 'sembrado: 4/5', r: '16 lotes sembrados' }],
            ['La papa es un cuarto de lo sembrado. Miramos solo esos 16, no los 20.', { m: 1, t: 'miramos solo lo sembrado' }],
            ['Un cuarto de 16 es 16 entre 4: la papa ocupa 4 lotes.', { m: 2, t: 'papa: 1/4 de lo sembrado', r: '16 ÷ 4 = 4 lotes' }],
            ['Respecto a todo el terreno son 4 de 20: 4/20, o sea 1/5.', { r: '4/20 = 1/5 del terreno' }],
            ['Atajo: «de» es multiplicar. Arriba por arriba y abajo por abajo.', { t: '«de» quiere decir por', r: '1/4 · 4/5 = 4/20' }],
          ], 'Una parte **de** otra parte se multiplica: numerador por numerador y denominador por denominador.'),
          xpHaz('rejilla', 'En este terreno de 20 lotes se siembran 3/5. Marca **la mitad de lo sembrado**.',
            { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 6, sol: [0, 1, 2, 5, 6, 7], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ lotes}$`, lleno: c => c.filter(x => x === 1).length >= 6, pista: 'Primero cuenta cuántos lotes son 3/5 de 20 y después saca su mitad.' },
            '$\\tfrac35$ de 20 son 12 lotes y la mitad es 6: $\\tfrac12 \\cdot \\tfrac35 = \\tfrac{3}{10}$.')],
        ['Paso a paso: tachar al multiplicar',
          xpMira('dibujo', 'Al multiplicar fracciones hay un atajo para no hacer cuentas grandes: **tachar** lo que se repite arriba y abajo.', { dib: tachar, v: { m: 0, k: 0, res: 0, t: '', r: '' }, alto: 156 }, [
            ['Multiplicamos arriba por arriba y abajo por abajo: sale 6/21.', { res: 1, r: '2 · 3 = 6   3 · 7 = 21' }],
            ['6/21 se simplifica entre 3 y queda 2/7.', { res: 2 }],
            ['Ese 3 estaba abajo y arriba: se podía tachar desde el comienzo.', { k: 1, t: 'un 3 arriba y un 3 abajo', r: '3 ÷ 3 = 1' }],
            ['Ahora una cadena de tres fracciones. Busca números repetidos.', { m: 1, k: 0, res: 0, t: 'tres fracciones', r: '' }],
            ['El 4 está abajo y arriba, y el 5 también. Los tachamos.', { k: 1, t: 'se tachan los 4 y los 5' }],
            ['Solo quedan el 3 de arriba y el 9 de abajo: 3/9, que es 1/3.', { res: 2, r: 'quedó 3/9 = 1/3' }],
          ], 'En un producto, un número de arriba y el mismo de abajo se tachan: dividir los dos entre él no cambia el valor.'),
          xpHaz('casillas', 'Multiplica tachando lo que se repita.',
            { filas: [{ tex: '$\\tfrac56 \\cdot \\tfrac{6}{11}$', r: '5/11' }, { tex: '$\\tfrac47 \\cdot \\tfrac78$', r: '4/8' }], fichas: ['5/11', '4/8', '11/17', '11/15', '6/13'], pista: 'Tacha el número que está arriba en una y abajo en la otra, y mira lo que queda.' },
            'Se tachan los 6 y queda $\\tfrac{5}{11}$; se tachan los 7 y queda $\\tfrac48 = \\tfrac12$.')],
        ['Paso a paso: varios grupos',
          xpMira('dibujo', 'En un coro, **3/4** son de la ciudad. En la tarde cantan 2/5 de ellos y 3/5 de los demás. ¿Qué parte del coro canta?', { dib: coro, v: { a: 0, b: 0, t: 'coro de 20 cuadros', r: '' }, alto: 178 }, [
            ['Tres de las cuatro filas son de la ciudad: 3/4 del coro.', { r: 'ciudad: 3/4' }],
            ['«Los demás» es lo que falta para el entero: 1 − 3/4 = 1/4, de veredas.', { r: '4/4 − 3/4 = 1/4' }],
            ['De la ciudad cantan 2/5. Ese «de» es por: 2/5 · 3/4 = 6/20 del coro.', { a: 1, r: '2/5 · 3/4 = 6/20' }],
            ['De las veredas cantan 3/5: 3/5 · 1/4 = 3/20 del coro.', { b: 1, r: '3/5 · 1/4 = 3/20' }],
            ['Las dos ya son partes del coro entero, así que se pueden sumar.', { r: '6/20 + 3/20 = 9/20' }],
            ['No sumes 2/5 con 3/5: cada una habla de un grupo distinto.', { r: 'cada fracción, con su grupo' }],
          ], 'Pasa cada fracción a parte del total (multiplicando) y solo después suma. «Los demás» es 1 menos lo conocido.'),
          xpHaz('casillas', 'En un taller, 2/3 son mujeres. Usan gafas 1/2 de las mujeres y 1/4 de los hombres. ¿Qué parte del taller usa gafas?',
            { filas: [{ tex: '$\\text{mujeres con gafas}$', r: '1/3' }, { tex: '$\\text{hombres con gafas}$', r: '1/12' }, { tex: '$\\text{total con gafas}$', r: '5/12' }], fichas: ['1/3', '1/12', '5/12', '3/4', '1/4', '2/15'], pista: 'Los hombres son lo que falta para el entero. Multiplica cada fracción por su grupo y luego suma.' },
            'Mujeres $\\tfrac13$ y hombres $\\tfrac{1}{12}$. En total $\\tfrac{4}{12} + \\tfrac{1}{12} = \\tfrac{5}{12}$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Se pinta **1/3** de una pared en la mañana y **2/9** en la tarde. Aquí están los errores más comunes.', { dib: errores, v: { m1: '1/3 + 2/9 = 3/12', b1: '3/9 + 2/9 = 5/9', f1: 0, m2: 'falta 5/9', b2: '1 − 5/9 = 4/9', f2: 0, m3: '1/2 + 4/5', b3: '1/2 · 4/5', f3: 0 }, alto: 192 }, [
            ['Error 1: sumar arriba con arriba y abajo con abajo.', { f1: 1 }],
            ['Bien: primero el mismo denominador. En novenos, 3/9 más 2/9 da 5/9.', {}],
            ['Error 2: responder lo pintado cuando preguntan lo que falta.', { f2: 1 }],
            ['La pared entera es 9/9. Falta 9/9 menos 5/9, o sea 4/9.', {}],
            ['Error 3: sumar cuando dice «de». La mitad de 4/5 se multiplica.', { f3: 1 }],
            ['Antes de operar pregunta: ¿junto pedazos, o saco una parte de una parte?', {}],
          ], 'Para sumar, mismo denominador. «Lo que falta» es 1 menos lo hecho. «De» es multiplicar.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$\\tfrac12 + \\tfrac38$', r: '7/8' }, { tex: '$1 - \\tfrac{3}{11}$', r: '8/11' }, { tex: '$\\tfrac13 \\text{ de } \\tfrac67$', r: '2/7' }], fichas: ['7/8', '4/10', '8/11', '3/11', '2/7', '7/10'], pista: 'En octavos para la primera; el 1 en onceavos para la segunda; multiplica en la tercera.' },
            '$\\tfrac48 + \\tfrac38 = \\tfrac78$, $\\tfrac{11}{11} - \\tfrac{3}{11} = \\tfrac{8}{11}$ y $\\tfrac13 \\cdot \\tfrac67 = \\tfrac27$.')]],
    },
    practica: {
      'Paso a paso: cortar parejo': ['corta-iguales'],
      'Paso a paso: hallar una gemela': ['fraccion-gemela'],
      'Paso a paso: meterse en medio': ['entre-fracciones'],
      'Paso a paso: armar con pedazos': ['piezas-exactas'],
      'Paso a paso: restar lo gastado': ['resta-falta'],
      'Paso a paso: saltar en doceavos': ['lanza-fraccion'],
      'Paso a paso: de la parte al total': ['total-escondido'],
      'Paso a paso: una parte de otra': ['parte-de-parte'],
      'Paso a paso: varios grupos': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Repartir, nombrar, igualar, comparar, sumar, restar, multiplicar fracciones y hallar la parte o el total.',
  });

  // ======================================================================================================= pu-cm-3
  // Cinco cifras en casillas y un punto decimal que se corre (v.p: cuántas cifras quedan a su izquierda).
  const punto = (v, K) => {
    const d = [0, 3, 5, 0, 0], p = R(v.p);
    let h = K.t(170, 30, v.t || '', 'ta');
    d.forEach((c, i) => {
      const sirve = i < p ? d.slice(0, i + 1).some(Boolean) || i === p - 1 : d.slice(i).some(Boolean);
      h += K.f(sirve ? 1 : 0.3, K.r(40 + i * 50, 48, 40, 48, sirve ? 'fa' : 'fn', 8) + K.t(60 + i * 50, 80, `${c}`, 'b'));
    });
    return h + K.c(35 + v.p * 50, 97, 5, 'fF') + K.t(170, 136, v.r || '', 'b tg');
  };
  // Sesenta sillas en 10 columnas: cada columna es el 10 %.
  const sillas = (v, K) => {
    const k = R(v.k);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let c = 0; c < 10; c++) for (let f = 0; f < 6; f++) h += K.r(30 + c * 28 + 2, 34 + f * 22 + 2, 24, 18, c * 6 + f < k ? (c * 6 + f < 18 ? 'fa' : 'fg') : 'fn', 4);
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Barra de 0 % a 100 % llena hasta v.p, con la fracción y el decimal escritos arriba.
  const idiomas = (v, K) => K.t(170, 28, v.f || '', 'b ta') + K.t(170, 56, v.d || '', 'b') + K.r(30, 74, 280, 32, 'fn', 6) + K.r(30, 74, 2.8 * v.p, 32, 'fa', 6)
    + [0, 25, 50, 75, 100].map(q => K.l(30 + 2.8 * q, 108, 30 + 2.8 * q, 116, 'lm')).join('') + K.t(30, 132, '0 %', 's tm') + K.t(170, 132, '50 %', 's tm') + K.t(310, 132, '100 %', 's tm')
    + K.t(170, 166, v.r || '', 'b tg');
  // Recta de 0 % a 100 % con marcas de 5 en 5.
  const marcas5 = (v, K) => {
    const X = k => 22 + k * 14.8;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(20), 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 95, X(k), 105, k % 10 ? 'lm' : '');
    [[0, '0 %'], [10, '50 %'], [20, '100 %']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, 0, v.p, `${R(v.p) * 5} %`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // La parte (12 de 80 canciones) y debajo la barra de porcentaje.
  const cuanto = (v, K) => {
    const a = R(v.a);
    let h = K.t(30, 30, 'todo: 80 canciones', 's', 'start') + K.r(30, 40, 280, 30, 'fn', 5);
    if (a) h += K.r(30, 40, 42, 30, 'fa', 5) + K.t(30, 90, 'parte: 12 de salsa', 's ta', 'start');
    h += K.r(30, 104, 280, 28, 'fn', 5) + K.r(30, 104, 2.8 * v.p, 28, 'fg', 5) + K.t(30, 148, '0 %', 's tm') + K.t(310, 148, '100 %', 's tm');
    if (R(v.p) > 0) h += K.t(38 + 2.8 * v.p, 123, `${R(v.p)} %`, 'tg', 'start');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Total de 300 que se llena con pedazos fáciles hasta el 61 %.
  const faciles = (v, K) => {
    const X = q => 30 + 2.8 * q;
    let h = K.t(30, 24, 'total: 300', 's', 'start') + K.r(30, 60, 280, 36, 'fn', 4) + K.r(30, 60, 2.8 * v.a, 36, 'fa', 3) + K.r(X(50), 60, 2.8 * v.b, 36, 'fg', 3) + K.r(X(60), 60, 2.8 * v.c, 36, 'fo', 3);
    if (R(v.a) === 50) h += K.t(X(25), 83, '150', 'b');
    if (R(v.b) === 10) h += K.t(X(55), 83, '30');
    return h + K.l(X(61), 48, X(61), 108, 'lf') + K.t(X(61), 40, '61 %', 'tf') + K.t(170, 134, v.r || '', 'b tg') + K.t(170, 160, v.n || '', 's tm');
  };
  // Diez partes de 10 %: las k que quedaron valen 56 mil.
  const morral = (v, K) => {
    const k = R(v.k), val = R(v.val), X = i => 30 + i * 28;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 10; i++) {
      h += K.r(X(i), 60, 28, 36, i < k ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < k)) h += K.t(X(i) + 14, 83, '8', 'b');
    }
    if (k === 7) h += K.l(32, 50, X(7) - 2, 50, 'lg') + K.t(128, 42, 'quedó: 56 mil', 'tg');
    return h + K.cota(30, 108, 310, 108, val === 2 ? 'antes: 80 mil' : 'antes: ¿cuánto?') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Precio de antes y precio nuevo: lo que sobra hay que quitarlo del nuevo.
  const regreso = (v, K) => {
    const s = 280 / 250, n = v.n, q = R(v.q);
    let h = K.t(30, 34, 'antes: 100', 's', 'start') + K.r(30, 42, 100 * s, 28, 'fa', 4);
    h += K.t(30, 96, `ahora: ${R(n)}`, 's', 'start') + K.r(30, 104, Math.min(100, n) * s, 28, 'fa', 4);
    if (n > 100) h += K.r(30 + 100 * s, 104, (n - 100) * s, 28, q ? 'ff' : 'fg', 4);
    if (q && n > 140) h += K.t(30 + (100 + (n - 100) / 2) * s, 123, `sobran ${R(n - 100)}`, 's');
    return h + K.l(30 + 100 * s, 38, 30 + 100 * s, 138, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un precio que sube y baja; la raya marca los 100 del comienzo.
  const cambios = (v, K) => {
    const s = 280 / 150, q = R(v.q), p = v.p;
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 56, (q ? 90 : p) * s, 38, 'fa', 5);
    if (q) h += K.r(30 + 90 * s, 56, 60 * s, 38, 'ff', 5) + K.t(30 + 120 * s, 80, 'se va 60', 's');
    return h + K.l(30 + 100 * s, 46, 30 + 100 * s, 106, 'lg gr') + K.t(30 + 100 * s, 40, '100', 'tg') + K.t(30, 122, `precio: ${R(q ? 90 : p)}`, 'b', 'start') + K.t(170, 154, v.r || '', 'b tg');
  };
  // Porcentaje de un porcentaje: colegio, los del bus y, de esos, los que toman dos.
  const cascada = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(30, 24, 'colegio: 600', 's', 'start') + K.r(30, 32, 280, 28, 'fn', 4);
    if (a) h += K.t(30, 80, a === 2 ? 'en bus: 420' : 'en bus: 70 %', 's ta', 'start') + K.r(30, 88, 196, 28, 'fa', 4);
    if (b) h += K.t(30, 136, b === 2 ? 'dos buses: 168' : 'dos buses: 40 % de esos', 's tg', 'start') + K.r(30, 144, 78.4, 28, 'fg', 4);
    return h + K.t(170, 196, v.r || '', 'b tg');
  };
  // Club: niños y adultos; de los adultos, la cuarta parte nada.
  const club = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 36, 112, 34, 'fg', 4) + K.t(86, 58, 'niños 40 %', 's') + K.r(142, 36, 168, 34, a ? 'fa' : 'fn', 4) + K.t(226, 58, a ? 'adultos 60 %' : 'el resto', 's');
    h += K.r(30, 94, 280, 30, 'fn', 4);
    if (b) h += K.r(142, 94, 42, 30, 'fo', 4) + K.t(163, 142, 'nadan', 's to');
    return h + K.t(170, 172, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-3', {
    antes: [
      ['Desde cero: el punto decimal',
        xpMira('cien', 'Empecemos desde cero con los **decimales**: números con un punto, para escribir pedazos de un entero.', {}, [
          ['Un entero, como un litro de jugo, es esta cuadrícula completa.', { k: 100 }, '$1 \\text{ entero}$'],
          ['Está partida en 100 casillas. Una sola es un centésimo: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Una fila de 10 casillas es un décimo del entero: 0.1.', { k: 10 }, '$\\tfrac{1}{10} = 0.1$'],
          ['En 0.07, el 7 está en el segundo lugar: son 7 casillas.', { k: 7 }, '$0.07 = \\tfrac{7}{100}$'],
          ['En 0.7, el 7 está en el primer lugar: son 7 filas, 70 casillas.', { k: 70 }, '$0.7 = \\tfrac{7}{10} = \\tfrac{70}{100}$'],
          ['Agregar un cero al final no cambia nada: 0.7 es igual a 0.70.', { k: 70 }, '$0.7 = 0.70$'],
        ], 'Primer lugar tras el punto: décimos; segundo: centésimos. $0.7 = 0.70$, pero $0.07$ es diez veces menor.'),
        xpHaz('cien', 'La cuadrícula es 1 entero. Pinta **0.09** de ella.', { meta: 9 }, '$0.09 = \\tfrac{9}{100}$: nueve casillas, menos que una fila.'),
        xpMira('dibujo', 'Un truco que usaremos todo el tiempo: **multiplicar o dividir por 10 y por 100** es correr el punto.', { dib: punto, v: { p: 2, t: '', r: '' }, alto: 152 }, [
          ['Este es 3.5: tres enteros y cinco décimos. Los ceros claros no cuentan.', { t: 'el número 3.5', r: '3.5' }],
          ['Por 10, el punto se corre un lugar a la derecha: queda 35.', { p: 3, t: 'por 10: un lugar a la derecha', r: '3.5 · 10 = 35' }],
          ['Por 100, se corre dos lugares desde donde estaba: queda 350.', { p: 4, t: 'por 100: dos lugares', r: '3.5 · 100 = 350' }],
          ['Dividir hace lo contrario. Partimos otra vez de 35.', { p: 3, t: 'partimos de 35', r: '35' }],
          ['Entre 100, el punto se corre dos lugares a la izquierda: 0.35.', { p: 1, t: 'entre 100: dos lugares', r: '35 ÷ 100 = 0.35' }],
        ], 'Por 10 o por 100: el punto va a la derecha, un lugar por cada cero. Al dividir, a la izquierda.'),
        xpHaz('casillas', 'Corre el punto y halla cada resultado.',
          { filas: [{ tex: '$0.8 \\cdot 100$', r: '80' }, { tex: '$6 \\div 100$', r: '0.06' }], fichas: ['80', '8', '0.06', '0.6', '800'], pista: 'Son dos lugares: a la derecha si multiplicas, a la izquierda si divides.' },
          '$0.8 \\cdot 100 = 80$ y $6 \\div 100 = 0.06$.')],
    ],
    luego: {
      'De cada 100': [['Paso a paso: cuando no son 100',
        xpMira('dibujo', 'En un auditorio hay **60 sillas**, no 100. ¿Cuántas son el **35 %**? Se arma con partes fáciles.', { dib: sillas, v: { k: 0, t: '60 sillas', r: '' }, alto: 198 }, [
          ['El signo % se lee «por ciento». Aquí no son 100 sillas, sino 60.', {}],
          ['Por eso 35 % no son 35 sillas: es una parte de las 60.', { r: '35 % no es 35 sillas' }],
          ['El 10 % es una de 10 partes iguales. 60 entre 10 son 6 sillas: una columna.', { k: 6, t: '10 %: una columna', r: '60 ÷ 10 = 6' }],
          ['El 30 % son tres veces el 10 %: tres columnas, 18 sillas.', { k: 18, t: '30 %: tres columnas', r: '3 · 6 = 18' }],
          ['El 5 % es la mitad del 10 %: media columna, 3 sillas.', { k: 21, t: 'y 5 % más: media columna', r: '6 ÷ 2 = 3' }],
          ['En total, 18 más 3: el 35 % de 60 son 21 sillas.', { t: '35 % de 60', r: '18 + 3 = 21' }],
        ], 'Halla el 10 % dividiendo entre 10; con él y con su mitad (5 %) se arman muchos porcentajes.'),
        xpHaz('rejilla', 'Ahora son **20 sillas**. Marca las que forman el **15 %**.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 3, sol: [0, 1, 2], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ sillas}$`, lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Primero el 10 % de 20 y después la mitad de eso. Junta los dos.' },
          'El 10 % de 20 son 2 y el 5 % es 1: el 15 % son $2 + 1 = 3$ sillas.')]],
      'Fracción, decimal y porcentaje': [
        ['Paso a paso: los tres idiomas',
          xpMira('dibujo', 'Para saber en qué **porcentaje** va un número, se escribe «de cada 100». Con fracciones y con decimales.', { dib: idiomas, v: { p: 0, f: '', d: '', r: '' }, alto: 182 }, [
            ['Empecemos con 34/40. Primero simplifica entre 2: queda 17/20.', { f: '34/40 = 17/20' }],
            ['Se busca el 100 abajo: 20 · 5 = 100, y arriba 17 · 5 = 85.', { d: '17/20 = 85/100', p: 85 }],
            ['85 de cada 100 es el 85 %, y en decimal 0.85.', { r: '0.85 = 85 %' }],
            ['Un decimal con una cifra: 0.8 es igual a 0.80, o sea 80 %.', { f: '0.8 = 0.80', d: '80 centésimos', p: 80, r: '0.8 = 80 %' }],
            ['Cuidado: 0.08 son 8 centésimos. Es apenas el 8 %.', { f: '0.08', d: '8 centésimos', p: 8, r: '0.08 = 8 %' }],
            ['Regla: de decimal a porcentaje se multiplica por 100.', { r: '0.08 · 100 = 8' }],
          ], 'Fracción: llévala a denominador 100. Decimal: multiplícalo por 100. El resultado es el porcentaje.'),
          xpHaz('casillas', 'Escribe cada número como porcentaje.',
            { filas: [{ tex: '$\\tfrac{11}{20}$', r: '55 %' }, { tex: '$0.04$', r: '4 %' }, { tex: '$0.9$', r: '90 %' }], fichas: ['55 %', '11 %', '4 %', '40 %', '90 %', '9 %'], pista: 'Para 20, multiplica arriba y abajo por 5. Para los decimales, corre el punto dos lugares.' },
            '$\\tfrac{11}{20} = \\tfrac{55}{100}$, $0.04 = 4\\,\\%$ y $0.9 = 90\\,\\%$.')],
        ['Paso a paso: saltos de 5 en 5',
          xpMira('dibujo', 'En esta recta **cada marca vale 5 %**. Para ubicar un número: pásalo a porcentaje y cuenta marcas.', { dib: marcas5, v: { p: 0, t: 'cada marca: 5 %', r: '' }, alto: 190 }, [
            ['De 0 % a 100 % hay 20 marcas, porque 100 entre 5 es 20.', { r: '100 ÷ 5 = 20 marcas' }],
            ['¿Dónde va 7/10? Es 70 de cada 100: el 70 %.', { t: '7/10 = 70 %', r: '7/10 = 70/100' }],
            ['Contamos desde 0: 70 entre 5 son 14 marcas.', { p: 14, r: '70 ÷ 5 = 14 marcas' }],
            ['Ahora 6/24. Simplificada es 1/4, o sea 25 %: son 5 marcas.', { p: 5, t: '6/24 = 1/4 = 25 %', r: '25 ÷ 5 = 5 marcas' }],
            ['Y 0.95 es 95 %: 19 marcas, una antes del final.', { p: 19, t: '0.95 = 95 %', r: '95 ÷ 5 = 19 marcas' }],
          ], 'Primero pasa el número a porcentaje y después divídelo entre 5: esas son las marcas desde 0.'),
          xpHaz('dibujo', 'Cada marca vale 5 %. Lleva la ficha al porcentaje de **36/60**.',
            { alto: 170, v: { k: 0 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'marcas desde 0' }], metas: { k: 12 },
              dib: (v, K) => {
                const X = k => 22 + k * 14.8; let h = K.t(170, 20, '36/60', 'b ta') + K.l(22, 52, X(20), 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 47, X(k), 57, k % 10 ? 'lm' : '');
                return h + K.t(22, 76, '0 %', 's tm') + K.t(170, 76, '50 %', 's tm') + K.t(X(20), 76, '100 %', 's tm') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `marca ${Math.round(v.k)}`, 'to');
              } },
            '$\\tfrac{36}{60} = \\tfrac{6}{10} = 60\\,\\%$, y $60 \\div 5 = 12$ marcas.')]],
      'El porcentaje de una cantidad': [
        ['Paso a paso: ¿qué porcentaje es?',
          xpMira('dibujo', 'En una lista de **80 canciones**, **12** son de salsa. ¿Qué **porcentaje** de la lista es salsa?', { dib: cuanto, v: { a: 0, p: 0, r: '' }, alto: 186 }, [
            ['El todo es lo completo: las 80 canciones.', {}],
            ['La parte es lo que se compara con el todo: las 12 de salsa.', { a: 1, r: '12 de 80' }],
            ['Se divide la parte entre el todo: 12 entre 80 da 0.15.', { r: '12 ÷ 80 = 0.15' }],
            ['El porcentaje sale multiplicando por 100: es el 15 %.', { p: 15, r: '0.15 · 100 = 15' }],
            ['Comprueba por partes: el 10 % de 80 son 8 y el 5 % son 4.', { r: '8 + 4 = 12' }],
            ['Otro camino: 12/80 simplificada es 3/20, y eso es 15 de cada 100.', { r: '12/80 = 3/20 = 15/100' }],
            ['Ojo: 12 es la cantidad de canciones; 15 % es el porcentaje.', { r: '12 canciones = 15 %' }],
          ], 'Porcentaje que es: parte ÷ todo, y el resultado por 100. La cantidad y el porcentaje son cosas distintas.'),
          xpHaz('casillas', '¿Qué porcentaje es? Divide la parte entre el todo.',
            { filas: [{ tex: '$21 \\text{ de } 35$', r: '60 %' }, { tex: '$9 \\text{ de } 36$', r: '25 %' }], fichas: ['60 %', '21 %', '25 %', '9 %', '14 %'], pista: 'Simplifica la fracción parte sobre todo y llévala a «de cada 100».' },
            '$21 \\div 35 = 0.6$, el $60\\,\\%$; $9 \\div 36 = 0.25$, el $25\\,\\%$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Cualquier porcentaje se arma juntando **pedazos fáciles**. Vamos por el **61 %** de **300**.', { dib: faciles, v: { a: 0, b: 0, c: 0, r: '', n: '' }, alto: 174 }, [
            ['El 50 % es la mitad: 150. El 25 % es la cuarta parte: 75.', { r: '50 % = 150   25 % = 75' }],
            ['El 10 % es el total entre 10: 30. El 5 % es su mitad: 15.', { r: '10 % = 30   5 % = 15' }],
            ['El 1 % es el total entre 100: 3.', { r: '1 % = 3' }],
            ['Para 61 % empezamos con el 50 %, que son 150.', { a: 50, r: '150', n: 'van 50 %' }],
            ['Sumamos el 10 %, otros 30. Ya vamos en el 60 %.', { b: 10, r: '150 + 30', n: 'van 60 %' }],
            ['Falta el 1 %, que es 3. El 61 % de 300 son 183.', { c: 1, r: '150 + 30 + 3 = 183', n: '50 % + 10 % + 1 % = 61 %' }],
          ], 'Halla cuánto vale cada pedazo (50, 25, 10, 5, 1 %) y junta los que sumen el porcentaje pedido.'),
          xpHaz('fichas', 'El total es **500**. Pon **tres** cantidades que juntas sean el **16 %**.',
            { slots: [{ x: 70, y: 70, w: 66 }, { x: 170, y: 70, w: 66 }, { x: 270, y: 70, w: 66 }], fichas: ['250', '50', '25', '5', '100', '16'], alto: 110,
              fondo: K => K.t(170, 28, '16 % de 500', 'b ta') + K.t(120, 75, '+', 'b') + K.t(220, 75, '+', 'b'),
              cumple: q => q.flat().sort().join() === '25,5,50', sol: ['50', '25', '5'], pista: 'Calcula cuánto son el 10 %, el 5 % y el 1 % de 500.' },
            '$10\\,\\% + 5\\,\\% + 1\\,\\%$ son $50 + 25 + 5 = 80$, el $16\\,\\%$ de 500.')]],
      'Subir y bajar': [
        ['Paso a paso: el precio de antes',
          xpMira('dibujo', 'Un morral bajó el **30 %** y ahora cuesta **56 mil** pesos. ¿Cuánto costaba **antes**?', { dib: morral, v: { k: 10, val: 0, t: '', r: '' }, alto: 170 }, [
            ['El precio de antes es el 100 %. Lo partimos en 10 partes de 10 %.', { t: 'antes: 100 %' }],
            ['Bajó 30 %: se van 3 partes y quedan 7. Esas 7 valen 56 mil.', { k: 7, t: 'quedó el 70 %' }],
            ['Cada parte vale 56 entre 7: son 8 mil pesos.', { val: 1, r: '56 ÷ 7 = 8 mil' }],
            ['El precio de antes eran las 10 partes, cada una de 8 mil.', { val: 2, r: '10 · 8 = 80 mil' }],
            ['Atajo: lo que quedó se divide entre su decimal, 0.70.', { t: 'el atajo', r: '56 ÷ 0.70 = 80' }],
            ['Para dividir entre 0.70: divide entre 70 y multiplica por 100.', { t: 'dividir entre un decimal', r: '56 ÷ 70 · 100 = 80' }],
            ['Sumarle 30 % a 56 no sirve: ese 30 % era de los 80, no de los 56.', { r: '80 · 0.70 = 56' }],
          ], 'Precio de antes = precio rebajado ÷ la parte que quedó. Si bajó 30 %, quedó 70 %: se divide entre 0.70.'),
          xpHaz('casillas', 'Un gorro bajó 40 % y quedó en 30 mil. Una bufanda bajó 10 % y quedó en 54 mil. ¿Cuánto costaban **antes**, en miles?',
            { filas: [{ tex: '$\\text{gorro}$', r: '50' }, { tex: '$\\text{bufanda}$', r: '60' }], fichas: ['50', '42', '60', '59.4', '18'], pista: 'Primero di qué porcentaje quedó en cada caso y divide entre su decimal.' },
            '$30 \\div 0.60 = 50$ y $54 \\div 0.90 = 60$ mil.')],
        ['Paso a paso: deshacer un aumento',
          xpMira('dibujo', 'Si un precio sube, ¿qué **descuento** lo devuelve al de antes? No es el mismo porcentaje. Míralo con 100.', { dib: regreso, v: { n: 100, q: 0, r: '' }, alto: 182 }, [
            ['Imaginemos que algo costaba 100 y sube un 100 %: ahora cuesta 200.', { n: 200 }],
            ['Para volver a 100 hay que quitar los 100 que sobran.', { q: 1, r: 'quitar 100 de 200' }],
            ['100 de 200 es la mitad. El descuento es del 50 %, no del 100 %.', { r: '100 ÷ 200 = 0.50 = 50 %' }],
            ['Otro caso: sube 150 %, de 100 pasa a 250.', { n: 250, q: 0, r: '100 + 150 = 250' }],
            ['Sobran 150 y se quitan de 250: 150 entre 250 es 0.60.', { q: 1, r: '150 ÷ 250 = 0.60' }],
            ['El descuento es 60 %. Siempre se divide entre el precio nuevo.', { r: 'descuento: 60 %' }],
          ], 'Descuento que deshace = lo que sobra ÷ precio nuevo. Supón que costaba 100 y haz la cuenta.'),
          xpHaz('casillas', 'Algo costaba 100 y **bajó 75 %**: quedó en 25. ¿Cuánto le falta y qué porcentaje debe **subir** para volver?',
            { filas: [{ tex: '$\\text{le faltan}$', r: '75' }, { tex: '$\\text{debe subir}$', r: '300 %' }], fichas: ['75', '25', '300 %', '75 %', '25 %'], pista: 'Ahora el precio de partida es 25: compara lo que falta con 25.' },
            'Faltan 75, y $75 \\div 25 = 3$: hay que subir el $300\\,\\%$, tres veces lo que quedó.')],
        ['Paso a paso: dos cambios seguidos',
          xpMira('dibujo', 'Un precio de 100 **sube 50 %** y después **baja 40 %**. ¿Termina más caro o más barato?', { dib: cambios, v: { p: 100, q: 0, t: 'al comienzo: 100', r: '' }, alto: 170 }, [
            ['Partimos de 100 pesos, para que sea fácil leer el porcentaje.', {}],
            ['Sube 50 %: se agrega la mitad. Es multiplicar por 1.5.', { p: 150, t: 'sube 50 %', r: '100 · 1.5 = 150' }],
            ['Ahora baja 40 %, pero de 150, no de 100. El 40 % de 150 es 60.', { q: 1, t: 'baja 40 % de 150', r: '0.40 · 150 = 60' }],
            ['Quedan 90. Es lo mismo que multiplicar 150 por 0.6.', { p: 90, q: 0, t: 'resultado', r: '150 · 0.6 = 90' }],
            ['En una sola cuenta: de cada 100 pesos quedan 90.', { r: '100 · 1.5 · 0.6 = 90' }],
            ['Sumar 50 menos 40 daría 10 de más. Está mal: los factores se multiplican.', { r: '1.5 · 0.6 = 0.9' }],
          ], 'Cada cambio es un factor: subir 50 % es $\\times 1.5$ y bajar 40 % es $\\times 0.6$. Se multiplican.'),
          xpHaz('casillas', 'De cada 100 pesos, ¿cuántos quedan?',
            { filas: [{ tex: '$\\text{baja 50 \\% y sube 50 \\%}$', r: '75' }, { tex: '$\\text{sube 10 \\% y sube 10 \\%}$', r: '121' }], fichas: ['75', '100', '121', '120', '150'], pista: 'Haz el primer cambio y calcula el segundo sobre lo que quedó.' },
            '$100 \\cdot 0.5 \\cdot 1.5 = 75$ y $100 \\cdot 1.1 \\cdot 1.1 = 121$.')],
        ['Paso a paso: un porcentaje de otro',
          xpMira('dibujo', 'En un colegio de **600**, el **70 %** va en bus y el **40 % de ellos** toma dos buses. ¿Qué porcentaje del colegio es?', { dib: cascada, v: { a: 0, b: 0, r: '' }, alto: 208 }, [
            ['El primer total es el colegio entero: 600 estudiantes.', {}],
            ['El 70 % del colegio va en bus. Esa es una parte del total.', { a: 1, r: '0.70 · 600' }],
            ['Son 420 estudiantes en bus. Ellos son el segundo total.', { a: 2, r: '0.70 · 600 = 420' }],
            ['El 40 % que toma dos buses se saca de los 420: son 168.', { b: 2, r: '0.40 · 420 = 168' }],
            ['Respecto al colegio: 168 entre 600 da 0.28, el 28 %.', { r: '168 ÷ 600 = 0.28' }],
            ['Atajo: multiplicar los dos decimales da lo mismo.', { r: '0.70 · 0.40 = 0.28' }],
            ['Para multiplicarlos: 7 por 4 son 28 y se ponen dos decimales.', { r: '0.7 · 0.4 = 0.28' }],
          ], 'Cada porcentaje tiene su propio total: pregunta «¿de qué?». Un porcentaje de otro se multiplica.'),
          xpHaz('casillas', 'En una finca hay 200 aves: el 60 % son gallinas y el 25 % de las gallinas son negras.',
            { filas: [{ tex: '$\\text{gallinas}$', r: '120' }, { tex: '$\\text{gallinas negras}$', r: '30' }, { tex: '$\\text{negras del total}$', r: '15 %' }], fichas: ['120', '50', '30', '15 %', '25 %', '85 %'], pista: 'La segunda se saca de las gallinas; la última compara con las 200 aves.' },
            '$0.60 \\cdot 200 = 120$, $0.25 \\cdot 120 = 30$ y $30 \\div 200 = 15\\,\\%$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Estos tres errores con porcentajes son muy comunes. Míralos despacio para no caer.', { dib: errores, v: { m1: '0.07 = 70 %', b1: '0.07 = 7 %', f1: 0, m2: '+20 − 20: igual', b2: '1.2·0.8 = 0.96', f2: 0, m3: '60 · 0.8 = 48', b3: '60 ÷ 1.2 = 50', f3: 0 }, alto: 192 }, [
            ['Error 1: leer 0.07 como 70 %. Son 7 centésimos: el 7 %.', { f1: 1 }],
            ['Error 2: creer que subir 20 % y bajar 20 % deja el precio igual.', { f2: 1 }],
            ['Queda en 0.96: se pierde un 4 %, porque la bajada fue de un precio mayor.', {}],
            ['Otro caso: algo subió 20 % y cuesta 60. Esos 60 son el 120 %.', {}],
            ['Error 3: quitarle 20 % a 60. Da 48, y 48 más su 20 % no es 60.', { f3: 1 }],
            ['Se divide entre 1.2, o sea 60 entre 12 y por 10: antes costaba 50.', {}],
          ], 'El valor de antes se halla dividiendo entre el factor, haya subido o bajado.'),
          xpHaz('casillas', 'A un bulto le quedan 12 kg de arroz, que son el 80 % de lo que traía. Completa.',
            { filas: [{ tex: '$\\text{el bulto traía}$', r: '15 kg' }, { tex: '$0.02$', r: '2 %' }], fichas: ['15 kg', '9.6 kg', '14.4 kg', '2 %', '20 %'], pista: 'Buscas el todo: ¿se multiplica o se divide? El resultado debe ser mayor que 12.' },
            '$12 \\div 0.80 = 15$ kg, y $0.02$ son 2 centésimas: $2\\,\\%$.')],
        ['Paso a paso: del pedazo al total',
          xpMira('dibujo', 'En un club, el **40 %** son niños y el resto, adultos. El **25 % de los adultos** nada: son **45** personas. ¿Cuántos socios hay?', { dib: club, v: { a: 0, b: 0, t: 'todo el club: 100 %', r: '' }, alto: 186 }, [
            ['«El resto» es lo que falta para el 100 %: 100 menos 40.', { a: 1, r: '100 % − 40 % = 60 %' }],
            ['Nada el 25 % de los adultos: una cuarta parte de ese 60 %.', { b: 1, r: '25 % de 60 %' }],
            ['Un porcentaje de otro se multiplica: da 0.15 del club.', { r: '0.25 · 0.60 = 0.15' }],
            ['Entonces el 15 % de todos los socios son las 45 personas.', { t: '15 % del club = 45', r: '15 % son 45' }],
            ['Conozco la parte y busco el todo: divido. Son 300 socios.', { r: '45 ÷ 0.15 = 300' }],
            ['Comprueba: de 300, el 60 % son 180 adultos y el 25 % de 180 es 45.', { r: '300 → 180 → 45' }],
          ], 'Encadena los porcentajes multiplicando para saber qué parte del total es; luego divide la cantidad entre esa parte.'),
          xpHaz('casillas', 'En un cine, el 70 % compra crispetas y el 50 % de ellos compra gaseosa: 84 personas compran las dos cosas.',
            { filas: [{ tex: '$\\text{parte del total}$', r: '35 %' }, { tex: '$\\text{personas en el cine}$', r: '240' }], fichas: ['35 %', '120 %', '240', '42', '168'], pista: 'Multiplica los dos porcentajes y después divide las 84 personas entre ese decimal.' },
            '$0.70 \\cdot 0.50 = 0.35$ y $84 \\div 0.35 = 240$ personas.')]],
    },
    practica: {
      'Paso a paso: cuando no son 100': ['rejilla-otra'],
      'Paso a paso: los tres idiomas': ['cuelga-porcientos'],
      'Paso a paso: saltos de 5 en 5': ['lanza-porciento'],
      'Paso a paso: ¿qué porcentaje es?': ['que-porcentaje'],
      'Paso a paso: armar con pedazos': ['pedazos-porciento'],
      'Paso a paso: el precio de antes': ['etiqueta-vieja'],
      'Paso a paso: deshacer un aumento': ['vuelta-al-precio'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: un porcentaje de otro': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Decimales, de cada 100, las tres formas, partes y totales, subir, bajar, deshacer y encadenar porcentajes.',
  });

  // ======================================================================================================= pu-cm-4
  // v.k fichas «10» unidas con + (v.op = 0) o con · (v.op = 1).
  const unidas = (v, K) => {
    const k = Math.max(1, R(v.k)), x0 = 170 - (k * 56 + (k - 1) * 30) / 2;
    let h = K.t(170, 26, v.t || '', 'ta');
    for (let i = 0; i < k; i++) {
      h += K.r(x0 + i * 86, 46, 56, 44, R(v.op) ? 'fa' : 'fg', 9) + K.t(x0 + i * 86 + 28, 75, '10', 'b');
      if (i) h += K.t(x0 + i * 86 - 15, 75, R(v.op) ? '·' : '+', 'b');
    }
    return h + K.t(170, 128, v.r || '', 'b tg') + K.t(170, 154, v.n || '', 's tm');
  };
  // Un patio de 3 m de lado repetido k × k veces.
  const patios = (v, K) => {
    const k = Math.max(1, R(v.k));
    let h = K.t(170, 18, v.t || '', 'ta');
    for (let i = 0; i < k * k; i++) h += K.r(130 + (i % k) * 27, 30 + Math.floor(i / k) * 27, 27, 27, i ? 'fa' : 'fg', 2);
    return h + K.t(130 + k * 13.5, 48 + k * 27, `lado: ${3 * k} m`, 's') + K.t(58, 80, `${k * k}`, 'B') + K.t(58, 104, k === 1 ? 'patio de 9 m²' : 'patios de 9 m²', 's tm') + K.t(170, 205, v.r || '', 'b tg');
  };
  // v.a sietes arriba y v.b abajo; las primeras v.x parejas se cancelan.
  const cancela = (v, K) => {
    const a = R(v.a), b = R(v.b), x = R(v.x), x0 = 170 - (Math.max(a, b) * 42 - 8) / 2;
    let h = K.t(170, 20, v.t || '', 'ta');
    [[a, 34], [b, 94]].forEach(([n, y]) => {
      for (let i = 0; i < n; i++) {
        h += K.f(i < x ? 0.35 : 1, K.r(x0 + i * 42, y, 34, 32, 'fa', 7) + K.t(x0 + i * 42 + 17, y + 22, '7', 'b'));
        if (i < x) h += K.l(x0 + i * 42 + 5, y + 27, x0 + i * 42 + 29, y + 5, 'lf gr');
      }
    });
    return h + K.l(x0 - 8, 80, 340 - x0 + 8, 80) + K.t(170, 162, v.r || '', 'b tg');
  };
  // Recta de 5 a 8 con los cuadrados encima: para acorralar la raíz de 45.
  const acorrala = (v, K) => {
    const X = q => 30 + (q - 5) * 280 / 3;
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 96, 310, 96, 'lm');
    if (R(v.k)) h += K.l(X(6), 96, X(7), 96, 'lg gr');
    for (let i = 0; i <= 30; i++) h += K.l(X(5 + i / 10), i % 10 ? 93 : 88, X(5 + i / 10), i % 10 ? 99 : 104, 'lm');
    [5, 6, 7, 8].forEach(n => { h += K.t(X(n), 122, `${n}`) + K.t(X(n), 76, `${n * n}`, 's tg'); });
    if (v.p >= 5) h += K.c(X(v.p), 96, 7, 'fo') + K.t(X(v.p), 52, v.p.toFixed(1), 'to');
    return h + K.t(170, 154, v.r || '', 'b tg') + K.t(170, 176, 'arriba, en amarillo: n · n', 's tm');
  };
  // Recta de 0 a 1 con marcas cada 0.05.
  const decimal = (v, K) => {
    const X = q => 30 + q * 280;
    let h = K.t(170, 26, v.t || '', 'ta') + K.l(30, 94, 310, 94, 'lm');
    for (let i = 0; i <= 20; i++) h += K.l(X(i / 20), i % 10 ? 90 : 86, X(i / 20), i % 10 ? 98 : 102, 'lm');
    h += K.t(30, 122, '0') + K.t(170, 122, '0.5') + K.t(310, 122, '1');
    if (v.s) h += K.c(X(v.p), 94, 7, 'fo') + K.t(X(v.p), 68, v.s, 'to');
    return h + K.t(170, 156, v.r || '', 'b tg');
  };
  // Dos números que se redondean antes de multiplicar.
  const redondea = (v, K) => {
    const a = R(v.a), caja = (x, y, s, cls) => K.r(x, y, 100, 38, cls, 8) + K.t(x + 50, y + 26, s, 'b');
    let h = K.t(170, 20, v.t || '', 'ta') + caja(40, 32, v.x, 'fa') + K.t(170, 58, '·', 'b') + caja(200, 32, v.y, 'fa');
    if (a >= 1) h += K.ar(90, 74, 90, 96, 'lg') + caja(40, 100, v.i, 'fg');
    if (a >= 2) h += K.ar(250, 74, 250, 96, 'lg') + K.t(170, 126, '·', 'b') + caja(200, 100, v.d, 'fg');
    return h + K.t(170, 166, v.r || '', 'b tg') + K.t(170, 192, v.n || '', 's');
  };
  // Recta de 0 a 20 con la ficha que espera en el 6.
  const enteros = (v, K) => {
    const X = k => 20 + k * 15;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(20, 100, 320, 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 96, X(k), 104, 'lm') + (k % 2 ? '' : K.t(X(k), 122, `${k}`, 's tm'));
    return h + salto(K, X, 100, 6, v.p) + K.t(170, 160, v.r || '', 'b tg');
  };
  // Cuatro doses y seis cincos que se emparejan.
  const parejas = (v, K) => {
    const x = R(v.x), s = R(v.s);
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 4; i++) h += K.r(37 + i * 46, 34, 36, 32, i < x ? 'fo' : 'fa', 8) + K.t(55 + i * 46, 56, '2', 'b');
    for (let i = 0; i < 6; i++) h += K.r(37 + i * 46, 94, 36, 32, i < x ? 'fo' : s && i >= 4 ? 'ff' : 'fg', 8) + K.t(55 + i * 46, 116, '5', 'b');
    for (let i = 0; i < x; i++) h += K.l(55 + i * 46, 66, 55 + i * 46, 94, 'lg gr');
    return h + K.t(170, 156, v.r || '', 'b tg') + K.t(170, 180, v.n || '', 's tm');
  };
  // Un cuadrado: el área adentro y, con v.p, el borde resaltado.
  const borde = (v, K) => {
    const p = R(v.p);
    let h = K.t(170, 20, v.t || '', 'ta') + K.r(120, 50, 100, 100, 'fa', 2) + K.t(170, 106, v.a || '', 'b');
    if (p) h += [[120, 50, 220, 50], [220, 50, 220, 150], [220, 150, 120, 150], [120, 150, 120, 50]].map(l => K.l(...l, 'lg gr')).join('');
    if (v.l) h += K.t(170, 44, v.l, 's') + K.t(170, 166, v.l, 's') + K.t(112, 105, v.l, 's', 'end') + K.t(228, 105, v.l, 's', 'start');
    return h + K.t(170, 190, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-4', {
    antes: [
      ['Desde cero: sumar y multiplicar repetido',
        xpMira('dibujo', 'Empecemos desde cero. **Sumar** un número varias veces y **multiplicarlo** varias veces son cosas muy distintas.', { dib: unidas, v: { k: 2, op: 1, t: '', r: '', n: '' }, alto: 168 }, [
          ['El punto · significa «por». Cada número que se multiplica es un factor.', { t: 'dos factores', r: '10 · 10 = 100' }],
          ['Primero, sumar repetido: tres veces el diez, unidos con más.', { k: 3, op: 0, t: 'sumar repetido', r: '10 + 10 + 10 = 30' }],
          ['Eso se escribe corto: 3 · 10, tres veces diez.', { r: '3 · 10 = 30' }],
          ['Multiplicar repetido es otra cosa: los tres dieces unidos con «por».', { op: 1, t: 'multiplicar repetido', r: '10 · 10 · 10 = 1 000' }],
          ['Se escribe corto con un número pequeño arriba: es una potencia.', { r: '10³ = 1 000', n: '10 es la base; 3, el exponente' }],
          ['10³ se lee «diez a la tres». Da mil, no treinta.', { n: 'la base se repite; el exponente cuenta' }],
        ], 'Sumar repetido es multiplicar; multiplicar repetido es una potencia: base repetida tantas veces como diga el exponente.'),
        xpHaz('casillas', 'Mira bien el signo: una cuenta suma y la otra multiplica.',
          { filas: [{ tex: '$20 + 20$', r: '40' }, { tex: '$20^2$', r: '400' }], fichas: ['40', '22', '400', '200', '4'], pista: 'El exponente 2 dice: dos veintes unidos con «por».' },
          '$20 + 20 = 40$, pero $20^2 = 20 \\cdot 20 = 400$.')],
    ],
    luego: {
      'Multiplicar repetido': [['Paso a paso: rondas que multiplican',
        xpMira('potencia', 'Una noticia corre: en cada **ronda**, quien se acaba de enterar la cuenta a **6** personas nuevas.', { base: 6 }, [
          ['Al comienzo la sabe 1 sola persona. Todavía no hay rondas.', { base: 6, e: 0 }, '$6^0 = 1$'],
          ['Ronda 1: esa persona se la cuenta a 6. Hay 6 enterados nuevos.', { base: 6, e: 1 }, '$6^1 = 6$'],
          ['Ronda 2: cada uno de esos 6 la cuenta a otros 6. Son 36 nuevos.', { base: 6, e: 2 }, '$6 \\cdot 6 = 36$'],
          ['Ronda 3: los 36 la cuentan a 6 cada uno. Son 216 nuevos.', { base: 6, e: 3 }, '$6 \\cdot 6 \\cdot 6 = 216$'],
          ['El número de la ronda es el exponente: la ronda de los 216 es la 3.', { base: 6, e: 3 }, '$6^3 = 216$'],
          ['No es sumar: sumar 6 en cada ronda apenas llegaría a 18.', { base: 6, e: 3 }, '$6 + 6 + 6 = 18$'],
        ], 'En cada ronda se multiplica por lo mismo. Contar rondas es hallar el exponente.'),
        xpHaz('potencia', 'En un reto, cada persona invita a **4** nuevas por ronda. Arrastra hasta la ronda en que entran **256**.', { base: 4, meta: 4, max: 5 },
          '$4 \\cdot 4 \\cdot 4 \\cdot 4 = 256 = 4^4$: la cuarta ronda.')]],
      'Al cuadrado: un área': [['Paso a paso: veces el área',
        xpMira('dibujo', 'Un patio cuadrado mide **3 m** de lado. Quieren otro con **25 veces** esa área. ¿Cuánto debe medir el lado?', { dib: patios, v: { k: 1, t: '', r: '' }, alto: 214 }, [
          ['El área es lo que cubre el piso: 3 · 3 = 9 metros cuadrados, 9 m².', { k: 1, t: 'el patio de partida', r: '3 · 3 = 9 m²' }],
          ['Con el doble de lado caben 4 patios como el primero, no 2.', { k: 2, t: 'lado por 2', r: '2 · 2 = 4 veces' }],
          ['Con el triple de lado caben 9: el área crece al cuadrado.', { k: 3, t: 'lado por 3', r: '3 · 3 = 9 veces' }],
          ['Para 25 veces: ¿qué número multiplicado por sí mismo da 25? El 5.', { k: 3, t: 'queremos 25 veces', r: '5 · 5 = 25' }],
          ['El lado se multiplica por 5: 3 · 5 = 15 metros.', { k: 5, t: 'lado por 5', r: 'lado nuevo: 15 m' }],
          ['Comprueba: 15 · 15 = 225 m², que son 25 veces los 9 m².', { r: '15² = 225 = 25 · 9' }],
        ], 'Para que el área crezca 25 veces, el lado crece 5: el número que por sí mismo da las veces.'),
        xpHaz('casillas', 'Un tapete de 5 m de lado pasa a tener 4 veces el área. Otro de 4 m, 9 veces el área. ¿Cuánto mide cada lado nuevo?',
          { filas: [{ tex: '$\\text{el de 5 m}$', r: '10 m' }, { tex: '$\\text{el de 4 m}$', r: '12 m' }], fichas: ['10 m', '20 m', '12 m', '36 m', '13 m'], pista: 'Primero busca qué número por sí mismo da las veces; por ese se multiplica el lado.' },
          '$5 \\cdot 2 = 10$ m, porque $2 \\cdot 2 = 4$; y $4 \\cdot 3 = 12$ m, porque $3 \\cdot 3 = 9$.')]],
      'Contar factores': [
        ['Paso a paso: grupos y sueltos',
          xpMira('potencia', 'Ahora las dos leyes juntas: un grupo que **se repite** y después otra potencia que **se agrega**.', { base: 5 }, [
            ['Este grupo es 5 a la 3: tres cincos multiplicados.', { base: 5, grupos: [3] }, '$5^3$'],
            ['El exponente 2 por fuera dice: ese grupo completo, dos veces.', { base: 5, grupos: [3, 3] }, '$(5^3)^2$'],
            ['Después se multiplica por 5 a la 2: dos cincos más, sueltos.', { base: 5, grupos: [3, 3, 2] }, '$(5^3)^2 \\cdot 5^2$'],
            ['Juntos son 3 y 3 y 2: ocho cincos en total.', { base: 5, grupos: [3, 3, 2], junta: true }, '$(5^3)^2 \\cdot 5^2 = 5^8$'],
            ['En números: primero se multiplica el grupo y luego se suma el suelto.', { base: 5, grupos: [3, 3, 2], junta: true }, '$3 \\cdot 2 + 2 = 8$'],
            ['Sumar 3, 2 y 2 daría 7: está mal, porque el grupo se repite.', { base: 5, grupos: [3, 3, 2] }, '$3 + 2 + 2 \\neq 8$'],
            ['Y un número sin exponente tiene exponente 1: 5 es 5 a la 1.', { base: 5, grupos: [1] }, '$5 = 5^1$'],
          ], 'Multiplica el exponente de adentro por el de afuera y después suma el de la potencia suelta.'),
          xpHaz('casillas', 'Cuenta los factores y escribe cada resultado como una sola potencia.',
            { filas: [{ tex: '$(2^2)^3 \\cdot 2^3$', r: '2⁹' }, { tex: '$(7^3)^3 \\cdot 7$', r: '7¹⁰' }], fichas: ['2⁸', '2⁹', '7⁷', '7¹⁰', '7⁹'], pista: 'Multiplica los exponentes del paréntesis y suma el del factor suelto. Un 7 solo vale por uno.' },
            '$2 \\cdot 3 + 3 = 9$ y $3 \\cdot 3 + 1 = 10$.')],
        ['Paso a paso: la misma potencia',
          xpMira('potencia', 'Un mismo número se puede escribir como potencia de **bases distintas**. Veamos con el 81.', { base: 9 }, [
            ['81 es 9 · 9: dos factores 9, o sea 9 a la 2.', { base: 9, grupos: [1, 1] }, '$81 = 9^2$'],
            ['Cada 9 se puede partir en 3 · 3. Ahora hay dos grupos de dos treses.', { base: 3, grupos: [2, 2] }, '$9 = 3^2$'],
            ['En total son cuatro treses: 81 es 3 a la 4.', { base: 3, grupos: [2, 2], junta: true }, '$81 = 3^4$'],
            ['Al revés: 729 son seis treses multiplicados.', { base: 3, grupos: [2, 2, 2], junta: true }, '$729 = 3^6$'],
            ['Juntando los treses de dos en dos salen tres nueves.', { base: 9, grupos: [1, 1, 1], junta: true }, '$729 = 9^3$'],
            ['Con la base más grande hacen falta menos factores.', { base: 9, grupos: [1, 1, 1] }, '$9^3 = 3^6$'],
          ], 'Para cambiar de base, parte cada factor (o júntalos): $9 = 3^2$, así que $9^3 = 3^6$.'),
          xpHaz('casillas', 'Escribe **625** con las dos bases.',
            { filas: [{ tex: '$625 \\text{ con base } 25$', r: '25²' }, { tex: '$625 \\text{ con base } 5$', r: '5⁴' }], fichas: ['25²', '25⁴', '5²', '5⁴', '5⁵'], pista: '¿Cuántos 25 multiplicados dan 625? Y cada 25 son dos cincos.' },
            '$625 = 25 \\cdot 25 = 25^2$ y, como $25 = 5^2$, también es $5^4$.')],
        ['Paso a paso: dividir potencias',
          xpMira('dibujo', 'Falta dividir. La raya de una fracción significa **dividir**: arriba cinco sietes y abajo tres.', { dib: cancela, v: { a: 5, b: 3, x: 0, t: '7⁵ ÷ 7³', r: '' }, alto: 174 }, [
            ['Arriba está 7 a la 5 y abajo 7 a la 3, con todos sus factores.', {}],
            ['Un 7 de arriba dividido entre un 7 de abajo da 1: se cancelan.', { x: 1, r: '7 ÷ 7 = 1' }],
            ['Cancelamos las tres parejas que se pueden formar.', { x: 3 }],
            ['Arriba quedan 2 sietes: 7 a la 2. Se restaron los exponentes.', { r: '5 − 3 = 2, queda 7²' }],
            ['¿Y si arriba y abajo hay lo mismo? Todo se cancela y queda 1.', { a: 3, x: 3, t: '7³ ÷ 7³', r: '7³ ÷ 7³ = 1' }],
            ['Por eso 7 a la 0 vale 1: es restar 3 menos 3.', { r: '7⁰ = 1' }],
          ], 'Al dividir potencias de la misma base, los exponentes se restan. Si son iguales, el resultado es 1.'),
          xpHaz('casillas', 'Cancela factores y halla cada resultado.',
            { filas: [{ tex: '$\\dfrac{5^7}{5^4}$', r: '5³' }, { tex: '$\\dfrac{(2^3)^2}{2^6}$', r: '1' }], fichas: ['5³', '5¹¹', '1', '2¹', '0'], pista: 'Resuelve primero el grupo de arriba y después resta los exponentes.' },
            '$7 - 4 = 3$ factores quedan; y $(2^3)^2 = 2^6$, que entre $2^6$ da 1.')]],
      'Raíces': [
        ['Paso a paso: acorralar una raíz',
          xpMira('dibujo', '¿Cuánto mide el lado de un cuadrado de área **45**? Es la raíz de 45, que se escribe $\\sqrt{45}$. No es exacta.', { dib: acorrala, v: { k: 0, p: 0, t: 'buscamos √45', r: '' }, alto: 188 }, [
            ['En amarillo, encima de cada número, está su cuadrado.', {}],
            ['6 · 6 = 36 no alcanza y 7 · 7 = 49 se pasa: está entre 6 y 7.', { k: 1, r: '36 y 49 encierran al 45' }],
            ['De 45 a 49 faltan 4; de 36 a 45 hay 9. Está más cerca del 7.', { p: 6.5, r: 'va más allá de 6.5' }],
            ['Entre 6 y 7 hay décimas: 6.1, 6.2, 6.3… Probemos 6.7.', { p: 6.7, r: '6.7 · 6.7 = 44.89' }],
            ['44.89 es casi 45. El signo ≈ se lee «aproximadamente igual».', { r: '√45 ≈ 6.7' }],
            ['Para estimar una raíz: dos cuadrados vecinos y mirar de cuál está más cerca.', {}],
          ], 'Encierra el número entre dos cuadrados exactos y prueba décimas multiplicándolas por sí mismas.'),
          xpHaz('dibujo', 'Estima la raíz de **55**: mueve el punto a la décima cuyo cuadrado quede más cerca de 55.',
            { alto: 172, v: { k: 60 }, manijas: [{ k: 'k', min: 60, max: 90, et: 'tu estimación', rot: v => (v.k / 10).toFixed(1) }], metas: { k: 74 },
              dib: (v, K) => {
                const X = q => 30 + (q - 60) * 280 / 30; let h = K.t(170, 20, '¿√55?', 'b ta') + K.l(30, 66, 310, 66, 'lm');
                for (let i = 60; i <= 90; i++) h += K.l(X(i), i % 10 ? 63 : 58, X(i), i % 10 ? 69 : 74, 'lm');
                [6, 7, 8, 9].forEach(n => { h += K.t(X(n * 10), 92, `${n}`) + K.t(X(n * 10), 46, `${n * n}`, 's tg'); });
                return h + K.c(X(v.k), 66, 7, 'fo');
              } },
            '$7.4^2 = 54.76$, a un paso de 55; en cambio $7.5^2 = 56.25$.')],
        ['Paso a paso: con decimales',
          xpMira('dibujo', 'Potencias y raíces también se hacen con **decimales**. El cuidado está en el lugar del punto.', { dib: decimal, v: { p: 0, s: '', t: '', r: '' }, alto: 170 }, [
            ['Para 0.2 al cuadrado, multiplica primero sin el punto: 2 · 2 = 4.', { t: '0.2² = 0.2 · 0.2', r: '2 · 2 = 4' }],
            ['Cada factor tiene una cifra decimal; el resultado lleva dos: 0.04.', { p: 0.04, s: '0.04', r: '0.2 · 0.2 = 0.04' }],
            ['El cuadrado de 0.2 es más pequeño que 0.2: quedó más cerca del 0.', { r: '0.04 es menor que 0.2' }],
            ['La raíz de 0.64 pregunta: ¿qué número por sí mismo da 0.64?', { p: 0.64, s: '0.64', t: '√0.64', r: '? · ? = 0.64' }],
            ['8 · 8 = 64 y se necesitan dos decimales: 0.8 · 0.8 = 0.64.', { p: 0.8, s: '0.8', r: '√0.64 = 0.8' }],
            ['La raíz de un número entre 0 y 1 es más grande que el número.', { r: '0.8 es mayor que 0.64' }],
          ], 'Al cuadrado se duplican las cifras decimales; en la raíz se reducen a la mitad. Comprueba multiplicando.'),
          xpHaz('casillas', 'Cuida el punto decimal.',
            { filas: [{ tex: '$1.2^2$', r: '1.44' }, { tex: '$\\sqrt{0.01}$', r: '0.1' }], fichas: ['1.44', '2.4', '14.4', '0.1', '0.01'], pista: 'Haz la cuenta sin punto y luego cuenta las cifras decimales. En la raíz, comprueba multiplicando.' },
            '$1.2 \\cdot 1.2 = 1.44$ y $0.1 \\cdot 0.1 = 0.01$.')],
        ['Paso a paso: estimar un producto',
          xpMira('dibujo', '**Estimar** es calcular un valor aproximado, sin la cuenta exacta. Veamos con 387 por 22.', { dib: redondea, v: { a: 0, x: '387', y: '22', i: '', d: '', t: '', r: '', n: '' }, alto: 204 }, [
            ['Redondear es cambiar un número por uno cercano y cómodo: una cifra y ceros.', { t: 'redondear a una cifra' }],
            ['387 está más cerca de 400 que de 300: se redondea a 400.', { a: 1, i: '400' }],
            ['22 está más cerca de 20 que de 30: se redondea a 20.', { a: 2, d: '20' }],
            ['Multiplica las cifras, 4 · 2 = 8, y pon los ceros de los dos: tres.', { r: '400 · 20 = 8 000', n: 'cifras: 4 · 2   ceros: 2 + 1' }],
            ['10³ es un 1 con tres ceros. Entonces 8 000 se escribe 8 · 10³.', { r: '8 000 = 8 · 10³', n: '10³ = 1 000' }],
            ['Ojo: en 500 · 40, 5 · 4 = 20 trae otro cero: 20 000 = 2 · 10⁴.', { t: 'un cero extra', x: '512', y: '38', i: '500', d: '40', r: '500 · 40 = 20 000', n: '20 000 = 2 · 10⁴' }],
          ], 'Redondea a una cifra, multiplica las cifras y junta los ceros. El exponente del 10 dice cuántos ceros son.'),
          xpHaz('casillas', 'Redondea cada número a una cifra y estima.',
            { filas: [{ tex: '$296 \\cdot 31$', r: '9 · 10³' }, { tex: '$61 \\cdot 48$', r: '3 · 10³' }], fichas: ['9 · 10³', '9 · 10⁴', '3 · 10³', '3 · 10²', '6 · 10⁴'], pista: 'Escribe los dos redondeados, multiplica sus cifras y cuenta todos los ceros.' },
            '$300 \\cdot 30 = 9\\,000$ y $60 \\cdot 50 = 3\\,000$.')],
        ['Paso a paso: saltar al valor',
          xpMira('dibujo', 'Una ficha espera en el **6**. Hay que llevarla al valor de una potencia o de una raíz.', { dib: enteros, v: { p: 6, t: 'la ficha espera en 6', r: '' }, alto: 170 }, [
            ['Primero se calcula el valor; después se mira hacia qué lado queda.', {}],
            ['3 a la 2 es 3 · 3 = 9: queda a la derecha del 6.', { p: 9, t: '3²', r: '3 · 3 = 9' }],
            ['6 a la 0 vale 1, no 0 ni 6: queda a la izquierda.', { p: 1, t: '6⁰', r: '6⁰ = 1' }],
            ['La raíz de 100 es el número que por sí mismo da 100: 10.', { p: 10, t: '√100', r: '10 · 10 = 100' }],
            ['2 a la 3 es 2 · 2 · 2 = 8, no 2 · 3.', { p: 8, t: '2³', r: '2 · 2 · 2 = 8' }],
            ['Saberse cuadrados ayuda: 13 · 13 da 169 y 15 · 15 da 225.', { p: 13, t: '√169', r: '13 · 13 = 169' }],
          ], 'Potencia: multiplica la base tantas veces como diga el exponente (con 0, vale 1). Raíz: busca el lado.'),
          xpHaz('dibujo', 'La ficha espera en el 6. Llévala al valor de la raíz de **196**.',
            { alto: 166, v: { k: 6 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'valor' }], metas: { k: 14 },
              dib: (v, K) => {
                const X = k => 20 + k * 15; let h = K.t(170, 20, '√196', 'b ta') + K.l(20, 52, 320, 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 48, X(k), 56, 'lm') + (k % 2 ? '' : K.t(X(k), 76, `${k}`, 's tm'));
                return h + K.c(X(6), 52, 5, 'fn') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `estás en ${Math.round(v.k)}`, 'to');
              } },
            '$14 \\cdot 14 = 196$, así que $\\sqrt{196} = 14$.')],
        ['Paso a paso: parejas de 2 y 5',
          xpMira('dibujo', '¿Cuántas **cifras** tiene $2^4 \\cdot 5^6$? Las cifras son los dígitos con que se escribe un número.', { dib: parejas, v: { x: 0, s: 0, t: 'cuatro doses y seis cincos', r: '', n: '' }, alto: 188 }, [
            ['No hay que calcular todo. En un producto se puede cambiar el orden.', {}],
            ['Un 2 con un 5 hacen 10, y multiplicar por 10 es agregar un cero.', { x: 1, r: '2 · 5 = 10' }],
            ['Con cuatro doses se arman cuatro parejas: cuatro dieces.', { x: 4, t: 'cuatro parejas', r: '10⁴ = 10 000' }],
            ['Sobran dos cincos sin pareja.', { s: 1, n: 'sobran: 5 · 5 = 25' }],
            ['Se multiplica lo que sobró por los dieces: 25 · 10 000.', { r: '25 · 10 000 = 250 000' }],
            ['250 000 se escribe con seis dígitos: tiene 6 cifras.', { n: '2 y 5, y detrás 4 ceros: 6 cifras' }],
          ], 'Junta cada 2 con un 5 para formar dieces; lo que sobre multiplica a un 1 con ceros.'),
          xpHaz('casillas', 'Ahora con $2^5 \\cdot 5^3$.',
            { filas: [{ tex: '$\\text{doses que sobran}$', r: '2' }, { tex: '$\\text{ceros de los dieces}$', r: '3' }, { tex: '$\\text{cifras del resultado}$', r: '4' }], fichas: ['2', '3', '4', '5', '8'], pista: 'Cuenta cuántas parejas se arman; calcula lo que sobra y pégale los ceros.' },
            'Tres parejas y sobran dos doses: $4 \\cdot 1\\,000 = 4\\,000$, de 4 cifras.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Los tres errores más comunes con potencias. Míralos antes de seguir.', { dib: errores, v: { m1: '10⁴ = 40', b1: '10⁴ = 10 000', f1: 0, m2: '(2³)² = 2⁵', b2: '(2³)² = 2⁶', f2: 0, m3: '8⁰ = 0', b3: '8⁰ = 1', f3: 0 }, alto: 192 }, [
            ['Error 1: multiplicar la base por el exponente.', { f1: 1 }],
            ['10 a la 4 son cuatro dieces multiplicados: diez mil, no cuarenta.', {}],
            ['Error 2: sumar los exponentes cuando es potencia de potencia.', { f2: 1 }],
            ['El grupo de tres doses está dos veces: se multiplica, son seis.', {}],
            ['Error 3: creer que con exponente 0 el resultado es 0.', { f3: 1 }],
            ['Ante la duda, escribe los factores uno por uno y cuéntalos.', {}],
          ], 'Potencia de potencia: los exponentes se multiplican. Misma base multiplicada: se suman. Exponente 0: da 1.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$(5^4)^2$', r: '5⁸' }, { tex: '$9^0$', r: '1' }, { tex: '$10^2$', r: '100' }], fichas: ['5⁶', '5⁸', '0', '1', '20', '100'], pista: 'Cuenta grupos iguales en la primera y factores en la última.' },
            '$4 \\cdot 2 = 8$ factores; $9^0 = 1$; y $10^2 = 10 \\cdot 10 = 100$.')],
        ['Paso a paso: del área al borde',
          xpMira('dibujo', 'El **perímetro** es la medida del borde: la suma de los cuatro lados. Hallémoslo conociendo solo el área.', { dib: borde, v: { p: 0, t: 'tapete cuadrado', a: '', l: '', r: '' }, alto: 198 }, [
            ['Este tapete cuadrado cubre 40 metros cuadrados de piso.', { a: '40 m²' }],
            ['El lado es la raíz del área. 40 está entre 36 y 49.', { l: '√40', r: 'el lado está entre 6 y 7' }],
            ['Probamos 6.3: por sí mismo da 39.69, muy cerca de 40.', { l: '≈ 6.3 m', r: '6.3 · 6.3 = 39.69' }],
            ['El borde son cuatro lados iguales.', { p: 1, t: 'el borde: cuatro lados' }],
            ['Cuatro por 6.3 son 25.2: el perímetro es cerca de 25 metros.', { r: '4 · 6.3 = 25.2 m' }],
            ['El área se mide en m² y es lo de adentro; el perímetro, en m, es el borde.', { r: 'área adentro, perímetro afuera' }],
          ], 'De área a perímetro en un cuadrado: saca la raíz para tener el lado y multiplícalo por 4.'),
          xpHaz('casillas', 'Un cuadrado tiene **20 m²** de área. Estima su lado y su perímetro.',
            { filas: [{ tex: '$\\text{lado}$', r: '4.5 m' }, { tex: '$\\text{perímetro}$', r: '18 m' }], fichas: ['4.5 m', '5 m', '10 m', '18 m', '80 m'], pista: 'Busca un número que por sí mismo dé casi 20 y luego suma los cuatro lados.' },
            '$4.5^2 = 20.25$, casi 20; el borde mide $4 \\cdot 4.5 = 18$ m.')]],
    },
    practica: {
      'Paso a paso: rondas que multiplican': ['crece-factor'],
      'Paso a paso: veces el área': ['cuadrado-justo'],
      'Paso a paso: grupos y sueltos': ['exponentes-justos'],
      'Paso a paso: la misma potencia': ['misma-potencia'],
      'Paso a paso: acorralar una raíz': ['raiz-bandera'],
      'Paso a paso: con decimales': ['cuelga-decimales'],
      'Paso a paso: estimar un producto': ['estima-diez'],
      'Paso a paso: saltar al valor': ['lanza-potencia'],
      'Paso a paso: parejas de 2 y 5': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Potencias, áreas, leyes contando factores, raíces, decimales, estimación y los errores que más se repiten.',
  });
}
;
//#archivo js/explora-det-pu-el.js
// Lecciones muy detalladas del mundo «pu-el» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Preuniversitario · Estrategias de lectura, para quien casi no sabe nada: cada palabra se explica antes de usarse, cada capítulo
// termina en «tu turno» y los ejercicios van intercalados (`practica`). La escena es casi siempre la hoja, el texto mismo.
{
  // Una hoja con rótulos que se llevan al margen: cada párrafo recibe uno.
  const margen = (texto, letras, lineas, rotulos, meta, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'margen', letras, paras: lineas.map(t => [t]), rotulos, meta, pista }, idea);

  // ------------------------------------------------------------------------------------------------------ pu-el-1 Prelectura
  xpDetalla('pu-el-1', {
    antes: [
      ['Desde cero: leer antes de leer',
        xpMira('hoja', 'Empecemos desde cero. Un **texto** está hecho de partes más pequeñas. Veamos cómo se llama cada una.', { paras: [['Las hormigas no tienen pulmones.', 'Respiran por unos agujeros diminutos que tienen a los lados del cuerpo.'], ['Por esos agujeros entra el aire.', 'Unos tubos muy finos lo reparten por dentro.']] }, [
          ['Esto es un texto: palabras ordenadas para decirle algo a alguien.'],
          ['Una oración es una idea completa. La reconoces porque termina en un punto.', { luz: [0], sello: { 0: 'oración' } }],
          ['Un párrafo es un grupo de oraciones. El siguiente empieza en un renglón nuevo.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
          ['Este texto tiene dos párrafos, y cada uno tiene dos oraciones.', { luz: [2, 3], nota: { 1: 'párrafo 2' } }],
          ['El tema es aquello de lo que habla el texto. Aquí: cómo respiran las hormigas.', { luz: [0, 1, 2, 3] }],
          ['Prelectura significa sacar pistas del texto antes de leerlo completo.'],
          ['Es como mirar la etiqueta de un frasco antes de abrirlo: ya sabes qué esperar.'],
        ], 'Una oración termina en punto, un párrafo agrupa oraciones y el tema es de qué habla el texto.'),
        margen('Pon al margen qué es cada cosa: una oración, un párrafo o solo un tema.', ['A', 'B', 'C'],
          ['El sol seca la ropa tendida.', 'Hoy hace calor. La ropa se cuelga en el patio. En una hora estará seca.', 'El secado de la ropa'],
          ['solo el tema', 'una oración', 'un párrafo'], [1, 2, 0],
          'Cuenta los puntos de cada línea: ¿hay una idea completa, varias seguidas o apenas el nombre de un asunto?',
          'Una oración dice una idea completa, un párrafo junta varias y el tema solo nombra el asunto.')],
      ['Desde cero: los cuatro bordes',
        xpMira('hoja', 'Muchos textos traen unos datos alrededor. Aquí les decimos **bordes**. Vamos a conocerlos de uno en uno.', { cab: ['El chocolate empieza en un árbol', 'Una ingeniera agrónoma', 'Cartilla para cultivadores', 'Junio de 2026'], paras: [] }, [
          ['Estos cuatro datos se leen en segundos y todavía no son el texto.'],
          ['El título es el nombre del texto. Va arriba y casi siempre en letra más grande.', { luz: ['t'], sello: { t: 'título' } }],
          ['El autor es quien lo escribió. Aquí es una ingeniera agrónoma: sabe de cultivos.', { luz: ['a'], sello: { a: 'autor' } }],
          ['La fuente es el lugar donde se publicó: una revista, un periódico, un libro, una cartilla.', { luz: ['f'], sello: { f: 'fuente' } }],
          ['Una cartilla es un folleto sencillo que enseña algo paso a paso.', { luz: ['f'] }],
          ['La fecha dice cuándo se escribió, o sea, qué tan nuevos son sus datos.', { luz: ['d'], sello: { d: 'fecha' } }],
          ['Con los cuatro ya sabes bastante: habla de chocolate y va para quienes lo cultivan.', { luz: ['t', 'f'] }],
        ], 'Título: el nombre. Autor: quién escribió. Fuente: dónde se publicó. Fecha: cuándo.'),
        margen('Los bordes de un texto quedaron revueltos. Pon al margen cómo se llama cada uno.', ['A', 'B', 'C', 'D'],
          ['Profesora de biología', 'Octubre de 2023', 'Por qué brillan las luciérnagas', 'Revista para jóvenes'],
          ['título', 'autor', 'fuente', 'fecha'], [1, 3, 0, 2],
          'Pregúntale a cada línea: ¿nombra el texto, nombra a una persona, un lugar donde se publica o un momento?',
          'Cada borde se reconoce por lo que nombra: un asunto, una persona, un lugar de publicación o un momento.')],
    ],
    luego: {
      'Los bordes del texto': [
        ['Paso a paso: cada pregunta, su borde',
          xpMira('hoja', 'Cada borde **contesta una pregunta** distinta. Veamos cuál responde cada uno, sin afanes.', { cab: ['Cometas: visitantes del frío', 'Un astrónomo de un planetario', 'Boletín que explica el cielo', 'Enero de 2023'], paras: [] }, [
            ['Antes de leer sobre cometas, hagamos cuatro preguntas. Un astrónomo estudia los astros.'],
            ['¿De qué va a hablar? Lo anuncia el título: de los cometas.', { luz: ['t'], sello: { t: '¿de qué?' } }],
            ['¿Quién responde por lo que se afirma? El autor. Si un dato falla, es asunto suyo.', { luz: ['a'], sello: { a: '¿quién?' } }],
            ['¿Se publicó para explicar o para opinar? La fuente: un boletín que explica.', { luz: ['f'], sello: { f: '¿para qué?' } }],
            ['¿Los datos siguen sirviendo? La fecha te dice qué tan viejos son.', { luz: ['d'], sello: { d: '¿vigente?' } }],
            ['Truco: imagina que cambias un borde. La respuesta que cambiaría es la suya.', { luz: ['t', 'a', 'f', 'd'] }],
          ], 'Tema: título. Quién responde: autor. Explicar u opinar: fuente. Datos al día: fecha.'),
          xpHaz('hoja', 'Quieres saber **quién responde** si un precio está mal y **de cuándo** son los precios. Subraya los dos bordes.', { modo: 'toca', meta: ['a', 'd'], cab: ['Cuánto cuesta cuidar un perro', 'Asociación de veterinarios', 'Revista de consejos', 'Marzo de 2023'], paras: [],
            pista: 'Una de tus preguntas es sobre una persona o un grupo; la otra, sobre un momento en el tiempo.' }, 'Quién responde lo dice el autor; de cuándo son los datos, la fecha.')],
        ['Desde cero: clases de texto',
          xpMira('hoja', 'Un mismo asunto puede escribirse de **maneras muy distintas**. Aquí el asunto es la basura.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Informe: kilos de basura recogidos por semana.'], ['¿Cómo se forma el abono? Revista de ciencia.'], ['Hay que separar la basura ya. Columna.'], ['Mis años como recicladora. Testimonio.'], ['Canecas nuevas: lleve dos y pague una.']] }, [
            ['Un informe registra mediciones, o sea, datos medidos: cuánto, dónde y cuándo.', { luz: [0], nota: { 0: 'registra datos' } }],
            ['Divulgar es explicar con palabras sencillas un fenómeno, es decir, algo que pasa.', { luz: [1], nota: { 1: 'explica' } }],
            ['Una columna o un editorial opinan: defienden una postura, lo que alguien piensa.', { luz: [2], nota: { 2: 'defiende' } }],
            ['Un testimonio, como un libro de memorias, cuenta lo vivido: yo, mi, mis.', { luz: [3], nota: { 3: 'cuenta lo vivido' } }],
            ['Un anuncio quiere que compres. Y un cuento, en cambio, inventa una historia.', { luz: [4], nota: { 4: 'vende' } }],
            ['Propósito es el para qué se escribe: registrar, explicar, defender, contar o vender.'],
          ], 'Un informe registra, la divulgación explica, una columna defiende, un testimonio cuenta y un anuncio vende.'),
          margen('Ahora el asunto es el cacao. Pon al margen qué busca cada texto. Sobra un rótulo.', ['A', 'B', 'C', 'D'],
            ['Tabla con la cosecha de cada finca en 2026', 'Promoción: barra de chocolate a mitad de precio', 'El árbol que soñaba con ser dulce: un cuento', 'Recuerdos de mi abuela en el secadero'],
            ['inventa una historia', 'explica un fenómeno', 'registra datos', 'quiere vender', 'cuenta lo vivido'], [2, 3, 0, 4],
            'Mira qué hace cada texto: ¿anota cifras, ofrece algo, imagina cosas imposibles, aclara un porqué o recuerda?',
            'El propósito se nota en lo que el texto hace: anotar, ofrecer, imaginar o recordar.')],
      ],
      'La fuente dice para qué': [
        ['Paso a paso: la voz de cada fuente',
          xpMira('hoja', 'Aunque no veas la fuente, **la manera de hablar** la delata. Escucha estas cuatro frases sobre un árbol.', { letras: ['A', 'B', 'C', 'D'], paras: [['«La ceiba midió 18 metros el martes a las 9 a. m.»'], ['«La alcaldía debería proteger esa ceiba cuanto antes.»'], ['«Imagina que la raíz es una esponja que recoge agua.»'], ['«Aún recuerdo las tardes que pasé bajo su sombra.»']] }, [
            ['Cuatro frases sueltas, sin título ni autor. Leámoslas con atención.'],
            ['Cifra, día y hora, sin opiniones ni recuerdos: así anota un informe.', { luz: [0], nota: { 0: 'informe' } }],
            ['«Debería» pide que alguien haga algo. Es la voz de quien opina.', { luz: [1], nota: { 1: 'opinión' } }],
            ['«Imagina que…» compara con algo conocido para que entiendas. Es divulgación.', { luz: [2], nota: { 2: 'divulgación' } }],
            ['«Aún recuerdo» y «pasé»: quien habla estuvo allí. Es un testimonio.', { luz: [3], nota: { 3: 'testimonio' } }],
            ['A esas señales las llamamos marcas: cifras, «debería», «imagina» y «recuerdo».'],
          ], 'Cifras y horas: informe. «Debería»: opinión. «Imagina»: divulgación. «Recuerdo»: testimonio.'),
          margen('Cuatro frases sobre el cruce de una calle. Pon al margen de qué fuente salió cada una.', ['A', 'B', 'C', 'D'],
            ['«De niño, yo veía a un guarda dirigir ese cruce a puro silbato.»', '«No podemos esperar más: ese cruce necesita un semáforo.»', '«Entre las 7 y las 8 pasaron por el cruce 840 carros.»', '«Un sensor es como un ojo que avisa si hay un carro esperando.»'],
            ['informe', 'opinión', 'divulgación', 'testimonio'], [3, 1, 0, 2],
            'Pregunta a cada frase: ¿anota una medida, pide algo, compara para explicar o recuerda algo propio?',
            'La fuente se reconoce por lo que hace la frase: medir, pedir, comparar o recordar.')],
        ['Paso a paso: armar la apuesta',
          xpMira('hoja', 'Con los bordes se hace una **apuesta**: lo que esperas del texto antes de leerlo. Tiene tres partes.', { cab: ['¿Por qué el cielo se ve azul?', 'Profesores de física de un colegio', 'Revista escolar de ciencia', 'Julio de 2026'], tapa: true, paras: [['La luz del Sol parece blanca, pero reúne todos los colores.', 'Al cruzar el aire, el azul se esparce mucho más que el rojo.']] }, [
            ['El texto está tapado. Armemos la apuesta, una parte a la vez.'],
            ['Parte uno, ¿qué tema? El título responde: el color del cielo.', { luz: ['t'], sello: { t: 'tema' } }],
            ['Parte dos, ¿para qué? Profesores en una revista de ciencia escriben para explicar.', { luz: ['a', 'f'] }],
            ['Parte tres, ¿qué clase de texto? La fuente avisa: uno divulgativo, que explica ciencia.', { luz: ['f'], sello: { f: 'clase' } }],
            ['Apuesta completa: «hablará del color del cielo, para explicarlo; será divulgativo».'],
            ['No apuestes lo que los bordes no anuncian: ni un cuento ni un anuncio de telescopios.'],
            ['Al destaparlo se cumple: el texto explica, con luz y aire, por qué se ve azul.', { tapa: false, luz: [0, 1] }],
          ], 'La apuesta tiene tres partes: el tema (título), el para qué y la clase de texto (autor y fuente).'),
          xpHaz('hoja', 'El texto está tapado. Mira sus bordes y subraya las **tres** fichas que forman la mejor apuesta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D', 'E', 'F'], meta: [2, 3, 4], quietos: ['t', 'a', 'f', 'd'],
            cab: ['Ya basta de basura en la plaza', 'Una comerciante del sector', 'Columna de un periódico', 'Mayo de 2026'],
            paras: [['Tema: la historia de la plaza'], ['Clase: un cuento'], ['Para: pedir un cambio'], ['Tema: la basura en la plaza'], ['Clase: un texto de opinión'], ['Para: vender canecas']],
            pista: 'Elige una ficha de cada clase (tema, para qué y clase de texto) y compruébala con el título y la fuente.' }, 'Un título que reclama en una columna anuncia el tema, el pedido y un texto de opinión.')],
        ['Paso a paso: preguntas que promete',
          xpMira('hoja', 'Los bordes también dicen qué preguntas **no** va a responder un texto. Miremos «Cómo se forman las nubes».', { cab: ['Cómo se forman las nubes', 'Una meteoróloga', 'Revista de divulgación', 'Abril de 2026'], letras: ['A', 'B', 'C', 'D', 'E'], paras: [['¿De qué están hechas las nubes?'], ['¿Quién ganó la apuesta sobre si llovería?'], ['¿Por qué unas nubes se ven grises?'], ['¿Cuál es el horario del museo?'], ['¿Qué dijo el alcalde en la inauguración?']] }, [
            ['La autora estudia el clima y escribe para explicar. Probemos cinco preguntas.', { luz: ['a', 'f'] }],
            ['De qué están hechas: explicar las nubes obliga a decirlo. Se queda.', { luz: [0], nota: { 0: 'sí promete' } }],
            ['Por qué se ven grises: también pide una explicación. Se queda.', { luz: [2], nota: { 2: 'sí promete' } }],
            ['Quién ganó una apuesta pide una historia, un relato. Fuera.', { tacha: [1], nota: { 1: 'pide un relato' } }],
            ['El horario del museo pide un aviso, que da datos prácticos. Fuera.', { tacha: [3], nota: { 3: 'pide un aviso' } }],
            ['Lo que dijo el alcalde pide una crónica, que cuenta un hecho. Fuera también.', { tacha: [4], nota: { 4: 'pide una crónica' } }],
          ], 'Imagina qué clase de texto contestaría cada pregunta. Si es otra clase, este no la promete.'),
          xpHaz('hoja', 'Es un libro de memorias de un cartero. **Tacha** las dos preguntas que seguramente **no** responde.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D', 'E'], meta: [1, 3], quietos: ['t', 'a', 'f', 'd'],
            cab: ['Mis veinte años como cartero', 'Un cartero retirado', 'Libro de memorias', 'Febrero de 2023'],
            paras: [['¿Qué carta recuerda con más cariño?'], ['¿Cuánto cuesta hoy enviar un paquete?'], ['¿Cómo era su recorrido diario?'], ['¿Con qué fórmula se calcula una velocidad?'], ['¿Qué le pasó con los perros del barrio?']],
            pista: 'Quien escribe cuenta lo que vivió. Busca las preguntas que se contestarían en otra clase de texto.' }, 'Unas memorias responden por lo vivido, no por tarifas ni por fórmulas.')],
      ],
      'La vista rápida': [
        ['Paso a paso: dicho con otras palabras',
          xpMira('hoja', 'Casi nunca una pregunta usa **las mismas palabras** del texto. Aprendamos a reconocer la misma idea.', { paras: [['Los manglares crecen en la orilla del mar.', 'Sus árboles resisten el agua salada.'], ['Entre sus raíces nacen muchos peces.', 'Allí se esconden de los que quieren comérselos.'], ['Además, frenan las olas.', 'El pueblo que queda detrás sufre menos en las tormentas.'], ['Aun así, cada año se talan muchos.', 'Los cortan para construir y sacar leña.']] }, [
            ['Un manglar es un bosque de la costa. Miraremos solo el comienzo de cada párrafo.', { luz: [0, 2, 4, 6] }],
            ['«¿En qué lugar viven?» El comienzo 1 dice «crecen en la orilla»: misma idea.', { luz: [0], nota: { 0: '¿en qué lugar?' } }],
            ['«¿Qué animales los aprovechan?» «Nacen muchos peces» habla de animales: el 2.', { luz: [2], nota: { 1: '¿qué animales?' } }],
            ['«¿Cómo cuidan a la gente?» «Frenar las olas» es una forma de proteger: el 3.', { luz: [4], nota: { 2: '¿cómo cuidan?' } }],
            ['«¿Qué peligro corren?» «Se talan» significa que los cortan: el párrafo 4.', { luz: [6], nota: { 3: '¿qué peligro?' } }],
            ['Decir lo mismo con otras palabras se llama paráfrasis. Busca la idea, no la copia.'],
          ], 'La pregunta suele decir con otras palabras lo que anuncia el comienzo del párrafo. Busca la idea.'),
          margen('Solo ves los comienzos. Pon al margen la pregunta que buscarías en cada párrafo.', ['1', '2', '3', '4'],
            ['Hace miles de años, el maíz daba pocos granos.', 'En la cocina, hoy está presente desde el desayuno.', 'Sin embargo, una plaga amenaza varias cosechas.', 'Para defenderlo, algunos campesinos guardan semillas.'],
            ['¿Qué lo pone en riesgo?', '¿Cómo era antes?', '¿Qué se hace para cuidarlo?', '¿En qué comidas aparece?'], [1, 3, 0, 2],
            'Di cada pregunta con otras palabras y busca el comienzo que anuncie esa misma idea.',
            'Antes, comida, riesgo y cuidado: cada comienzo promete una cosa distinta.')],
        ['Paso a paso: revisar la apuesta',
          xpMira('hoja', 'Al leer, se **revisa** la apuesta. Esta decía: «el colibrí es un trabajador del jardín, no solo un adorno».', { paras: [['El colibrí es un ave muy pequeña.', 'Sus plumas brillan con el sol.', 'Visita muchísimas flores cada día.', 'Por eso, para quien estudia las plantas no es una simple decoración: reparte su polen.']] }, [
            ['Confirmar es hallar una oración que diga lo mismo que la apuesta, aunque con otras palabras.'],
            ['La primera dice que es pequeño. No habla de ningún trabajo.', { luz: [0], sello: { 0: 'otro asunto' } }],
            ['La segunda habla de su brillo: muestra que es bonito, no que trabaje.', { luz: [1], sello: { 1: 'otro asunto' } }],
            ['La tercera se acerca, porque visita flores. Pero no dice que sea más que un adorno.', { luz: [2], sello: { 2: 'a medias' } }],
            ['La cuarta trae las dos partes: no es decoración y reparte polen, un trabajo.', { luz: [3], sello: { 3: 'confirma' } }],
            ['El polen es un polvillo que las flores necesitan pasarse para poder dar fruto.', { luz: [3] }],
            ['Si ninguna oración la confirmara, se cambia la apuesta. Corregirla también es leer bien.'],
          ], 'Confirma la oración que dice las dos partes de la apuesta: lo que algo es y lo que no es.'),
          xpHaz('hoja', 'Subraya en el párrafo 1 la oración que **mejor confirma** la apuesta.', { modo: 'toca', letras: ['★', '1'], meta: [3], quietos: [0],
            paras: [['**Apuesta:** caminar cuida la salud; no es solo una forma de llegar.'], ['Cada día millones de personas caminan al trabajo.', 'Algunas tardan más de media hora.', 'Para los médicos, esos pasos no son simple transporte: protegen el corazón.', 'Los andenes, eso sí, no siempre ayudan.']],
            pista: 'La que confirma habla de las dos cosas: lo que caminar hace por la gente y lo que no es solamente.' }, 'La oración que confirma dice con otras palabras las dos partes de la apuesta.')],
        ['Paso a paso: cuál fuente sirve más',
          xpMira('hoja', 'Necesitas un dato: **cuánto vale hoy** una libra de papa en tu pueblo. Ordenemos cuatro fuentes.', { letras: ['A', 'B', 'C', 'D'], paras: [['Cuento: «La papa que quería viajar»'], ['Lista de precios del mercado, de esta semana'], ['Columna de ayer: «La papa está por las nubes»'], ['Lista de precios del mercado, de hace ocho años']] }, [
            ['Dos preguntas guían: ¿la fuente mide lo que busco? y ¿qué tan reciente es?'],
            ['Las dos listas traen precios anotados. Esas dos miden: van arriba.', { luz: [1, 3] }],
            ['Entre ellas gana la reciente: la de esta semana es el puesto 1.', { luz: [1], nota: { 1: 'puesto 1' } }],
            ['La de hace ocho años también mide, pero los precios cambian: puesto 2.', { luz: [3], nota: { 3: 'puesto 2' } }],
            ['La columna habla de algo real, pero no dice cuánto vale: puesto 3.', { luz: [2], nota: { 2: 'puesto 3' } }],
            ['El cuento es inventado: no sirve para saber un precio. Queda de último.', { luz: [0], nota: { 0: 'puesto 4' } }],
          ], 'Primero lo que mide y es reciente; luego lo que mide; después lo real sin cifras; al final, lo inventado.'),
          margen('Quieres saber **cuántos estudiantes** tiene hoy un colegio. Pon el puesto de cada fuente.', ['A', 'B', 'C', 'D'],
            ['Un exalumno recuerda: «Éramos un montón»', 'Lista de inscritos de este año', 'Poema inventado sobre un salón', 'Lista de inscritos de hace diez años'],
            ['puesto 1', 'puesto 2', 'puesto 3', 'puesto 4'], [2, 0, 3, 1],
            'Separa las que traen un número de las que no. Después compara fechas y mira cuál habla de algo real.',
            'Una cifra reciente vale más que una vieja, y lo real vale más que lo inventado.')],
        ['Errores comunes antes de leer',
          xpMira('hoja', 'Estas cuatro ideas **parecen** útiles y hacen perder puntos. Tachémoslas con calma.', { letras: ['A', 'B', 'C', 'D'], paras: [['«Con el título ya sé todo lo que dice».'], ['«La fuente es un detalle sin importancia».'], ['«Con los comienzos basta; no vuelvo al párrafo».'], ['«Mi apuesta no se cambia».']] }, [
            ['Veamos por qué cada una está mal y qué conviene hacer en su lugar.'],
            ['El título solo anuncia el tema. Lo que se dice de él hay que leerlo.', { luz: [0], tacha: [0] }],
            ['La fuente importa mucho: avisa si el texto explica, opina, cuenta o vende.', { luz: [1], tacha: [1] }],
            ['El comienzo dice dónde buscar. Después se vuelve y se lee el párrafo.', { luz: [2], tacha: [2] }],
            ['La apuesta es una sospecha. Si el texto dice otra cosa, manda el texto.', { luz: [3], tacha: [3] }],
            ['La prelectura toma un momento y no reemplaza la lectura: la prepara.'],
          ], 'Los bordes orientan pero no responden: la apuesta se revisa leyendo y manda el texto.'),
          xpHaz('hoja', 'Subraya las **dos** frases de alguien que usa bien la prelectura.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2],
            paras: [['«Miro los bordes y apuesto de qué tratará».'], ['«El título dice gatos, así que no leo más».'], ['«Si el texto contradice mi apuesta, la cambio».'], ['«Contesto con los comienzos, sin abrir los párrafos».']],
            pista: 'Un buen lector usa las pistas para empezar a leer mejor, nunca para dejar de leer.' }, 'La prelectura prepara la lectura: se apuesta, se lee y se corrige.')],
      ],
    },
    practica: {
      'Paso a paso: cada pregunta, su borde': ['hilo-bordes'],
      'La fuente dice para qué': ['portadas'],
      'Paso a paso: la voz de cada fuente': ['voz-de-la-fuente'],
      'Paso a paso: armar la apuesta': ['antes-de-leer'],
      'Paso a paso: preguntas que promete': ['preguntas-previas'],
      'Paso a paso: dicho con otras palabras': ['donde-mirar'],
      'Paso a paso: revisar la apuesta': ['comprueba-apuesta'],
      'Paso a paso: cuál fuente sirve más': ['orden-fuentes'],
    },
    cierre: 'Antes de leer: mira los bordes, apuesta, lee los comienzos, revisa tu apuesta y elige bien la fuente.',
  });

  // ------------------------------------------------------------------------------------- pu-el-2 Idea central y mapa del texto
  xpDetalla('pu-el-2', {
    antes: [
      ['Desde cero: tema, idea y detalle',
        xpMira('hoja', 'Empecemos desde cero con dos preguntas que parecen iguales y no lo son: **de qué habla** y **qué dice**.', { paras: [['Los perros se expresan con la cola.', 'Si la mueven amplia y suelta, suelen estar contentos.', 'Si la meten entre las patas, sienten miedo.']] }, [
          ['Un párrafo es un grupo de oraciones. Cada oración termina en punto: aquí hay tres.'],
          ['¿De qué habla? De la cola de los perros. Eso es el tema: se dice en pocas palabras.', { nota: { 0: 'tema: la cola' } }],
          ['¿Y qué afirma de ese tema? Que con ella los perros expresan lo que sienten.', { luz: [0] }],
          ['Esa afirmación es la idea central: una frase completa que reúne el párrafo.', { luz: [0], sello: { 0: 'idea central' } }],
          ['La cola suelta es un caso concreto. A un caso o a un dato se le llama detalle.', { luz: [1], sello: { 1: 'detalle' } }],
          ['La cola entre las patas es otro detalle. Los dos apoyan la idea central.', { luz: [2], sello: { 2: 'detalle' } }],
        ], 'Tema: de qué habla. Idea central: qué afirma de eso. Detalle: un caso o un dato que la apoya.'),
        margen('Pon al margen si cada línea es el tema, la idea central o un detalle.', ['A', 'B', 'C'],
          ['Mi gata duerme encima de la nevera.', 'El sueño de los gatos', 'Los gatos pasan buena parte del día durmiendo.'],
          ['tema', 'idea central', 'detalle'], [2, 0, 1],
          'Una línea solo nombra un asunto, otra afirma algo de todos y otra cuenta un caso particular.',
          'El tema nombra, la idea central afirma en general y el detalle cuenta un caso.')],
    ],
    luego: {
      'Una idea por párrafo': [
        ['Paso a paso: la talla justa',
          xpMira('hoja', 'Resumir es como elegir ropa: la idea puede quedar **corta**, **pasarse** o quedar **justa**.', { letras: ['P', 'A', 'B', 'C'], paras: [['El barrio abrió un salón de juegos los sábados.', 'Allí los niños aprenden a turnarse.', 'Los padres, mientras esperan, se conocen y se ayudan.'], ['Los niños aprenden a turnarse.'], ['El salón de juegos ayuda a convivir a niños y padres.'], ['El salón de juegos acabó con todas las peleas del barrio.']] }, [
            ['Arriba está el párrafo P. Abajo, tres resúmenes. Solo uno tiene la talla justa.'],
            ['A cuenta solo un detalle, lo de los niños. Deja fuera a los padres: se queda corta.', { luz: [3], nota: { 1: 'se queda corta' } }],
            ['C dice que se acabaron las peleas. El párrafo nunca lo dijo: se pasa.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['B incluye a niños y padres y no agrega nada inventado: es la justa.', { luz: [4], nota: { 2: 'justa' } }],
            ['Haz dos pruebas: ¿cabe todo el párrafo? ¿hay algo que el párrafo no dijo?', { luz: [0, 1, 2] }],
            ['Ojo con «todos», «nadie» o «nunca»: suelen afirmar más de lo que está escrito.', { luz: [5] }],
          ], 'Corta: deja por fuera algo importante. Dice de más: afirma lo no escrito. Justa: cubre todo sin agregar.'),
          xpHaz('hoja', 'P es el párrafo. Subraya el resumen de **talla justa**.', { modo: 'toca', letras: ['P', 'A', 'B', 'C'], meta: [3], quietos: [0, 1],
            paras: [['Caminar en grupo al colegio despierta a los estudiantes.', 'También quita carros de la puerta a la hora de entrada.'], ['Hay menos carros en la puerta.'], ['Caminar en grupo les sirve a los estudiantes y al tráfico.'], ['Nadie debería volver a usar carro.']],
            pista: 'Busca el que recoge las dos cosas que cuenta el párrafo y no exige nada que él no diga.' }, 'La talla justa recoge las dos ideas del párrafo sin inventar una orden.')],
      ],
      'El mapa del texto': [
      ['Paso a paso: qué hace cada párrafo',
        xpMira('hoja', 'En una **columna**, un texto de opinión, cada párrafo cumple un trabajo. Conozcamos los más comunes.', { letras: ['1', '2', '3', '4', '5', '6'], paras: [['La plaza necesita otra vez un bebedero.'], ['La razón es de salud: quien camina bajo el sol necesita agua.'], ['Además, ahorra botellas que terminan en la calle.'], ['Algunos temen que se dañe; pero un daño se puede arreglar.'], ['Por eso la junta debería instalar uno y revisarlo cada mes.'], ['Agua para todos: así de simple.']] }, [
          ['El primero dice lo que se va a defender: plantea la tesis.', { luz: [0], nota: { 0: 'plantea la tesis' } }],
          ['«La razón» anuncia un porqué. Este es de salud; uno de dinero sería económico.', { luz: [1], nota: { 1: 'da una razón' } }],
          ['«Además» suma un segundo porqué en la misma dirección.', { luz: [2], nota: { 2: 'agrega otra razón' } }],
          ['Una objeción es la queja de quien no está de acuerdo. Aquí se nombra y se contesta.', { luz: [3], nota: { 3: 'responde objeción' } }],
          ['Proponer es pedir una acción concreta: «la junta debería instalar uno».', { luz: [4], nota: { 4: 'hace una propuesta' } }],
          ['Rematar es cerrar repitiendo lo esencial en pocas palabras, sin razones nuevas.', { luz: [5], nota: { 5: 'remata' } }],
          ['Esa lista de trabajos es el mapa. Se dibuja mirando cómo empieza cada párrafo.'],
        ], 'Tesis, razones, respuesta a la objeción, propuesta y remate: cada párrafo hace un trabajo distinto.'),
        margen('Otra columna, sobre un cine club. Pon al margen qué hace cada párrafo. Sobra un rótulo.', ['1', '2', '3', '4'],
          ['El colegio debería tener un cine club.', 'Dirán que es perder el tiempo; pero conversar una película enseña a argumentar.', 'Una razón más es el precio: bastan un salón y un televisor.', 'Por eso conviene abrirlo los viernes desde el próximo mes.'],
          ['hace una propuesta', 'da una razón', 'plantea la tesis', 'responde a una objeción', 'cuenta un chiste'], [2, 3, 1, 0],
          'Mira cómo empieza cada párrafo y decide si afirma, contesta a alguien, explica un porqué o pide una acción.',
          'El comienzo de cada párrafo deja ver su trabajo dentro del texto.')],
      ['Paso a paso: ordenar una columna',
        xpMira('hoja', 'Estas seis tiras de una columna sobre murales están **revueltas**. Sus primeras palabras dicen dónde van.', { letras: ['A', 'B', 'C', 'D', 'E', 'F'], paras: [['Además, quienes pintan cuidan después esa pared.'], ['Por eso el colegio debería prestar un muro cada año.'], ['Pintar murales en el colegio vale la pena.'], ['Algunos dicen que ensucian; pero un mural planeado no es un rayón.'], ['La razón es que enseña a trabajar en equipo.'], ['Una pared de todos se cuida entre todos.']] }, [
          ['C afirma algo sin apoyarse en nada anterior: es la tesis y abre. Puesto 1.', { luz: [2], nota: { 2: 'puesto 1' } }],
          ['E empieza con «La razón»: explica lo recién afirmado. Puesto 2.', { luz: [4], nota: { 4: 'puesto 2' } }],
          ['A empieza con «Además»: necesita una razón antes para sumarle otra. Puesto 3.', { luz: [0], nota: { 0: 'puesto 3' } }],
          ['D contesta a quienes dudan, cuando las razones ya se dieron. Puesto 4.', { luz: [3], nota: { 3: 'puesto 4' } }],
          ['B empieza con «Por eso»: propone a partir de todo lo anterior. Puesto 5.', { luz: [1], nota: { 1: 'puesto 5' } }],
          ['F es corta, no trae razones nuevas y recoge la idea: cierra. Puesto 6.', { luz: [5], nota: { 5: 'puesto 6' } }],
        ], 'Orden común: tesis, razón, «además», respuesta a quienes dudan, «por eso» y cierre.'),
        margen('Ordena esta columna sobre perros: pon en cada tira su puesto.', ['A', 'B', 'C', 'D'],
          ['Además, un perro adulto ya muestra su carácter.', 'Por eso, antes de comprar, conviene visitar un refugio.', 'Adoptar un perro suele ser mejor que comprarlo.', 'La razón es que le das casa a un animal sin hogar.'],
          ['1.º', '2.º', '3.º', '4.º'], [2, 3, 0, 1],
          'Las tiras que empiezan con un conector no pueden abrir: piensa qué necesita cada una antes de ella.',
          'Primero lo que se defiende, luego sus razones y al final lo que se pide.')],
      ],
      'Lo que sostiene y lo que adorna': [
        ['Paso a paso: columnas y adornos',
          xpMira('hoja', 'Imagina una casa: el **techo** es la idea central, las **columnas** la sostienen y los **adornos** solo decoran.', { letras: ['I', 'A', 'B', 'C', 'D', 'E'], paras: [['El coro del colegio les hace bien a quienes cantan.'], ['Aprenden a respirar y a cuidar la voz.'], ['Usan camisetas verdes.'], ['Ganan confianza para hablar en público.'], ['Ensayan junto a una ventana.'], ['Hacen amigos de otros cursos.']] }, [
            ['La línea I es el techo. Pregunta por las demás: ¿le hacen bien a quien canta?', { luz: [0], nota: { 0: 'techo' } }],
            ['Respirar mejor y cuidar la voz es un beneficio para quien canta: columna.', { luz: [1], nota: { 1: 'sostiene' } }],
            ['¿Las camisetas verdes? Si fueran azules, el coro haría el mismo bien: adorno.', { luz: [2], nota: { 2: 'adorna' } }],
            ['La confianza para hablar en público es otro beneficio: otra columna.', { luz: [3], nota: { 3: 'sostiene' } }],
            ['La ventana es cierta, pero sobra. Los amigos nuevos, en cambio, sí hacen bien.', { luz: [4, 5], nota: { 4: 'adorna', 5: 'sostiene' } }],
            ['Pregunta clave: si quito esta línea, ¿el techo pierde apoyo?'],
          ], 'Sostiene lo que explica por qué la idea es cierta; adorna lo que puede quitarse sin que ella pierda nada.'),
          xpHaz('hoja', 'Idea central: «Los paneles solares le ahorran dinero al colegio». **Tacha** las dos oraciones que solo adornan.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D', 'E'], meta: [1, 3],
            paras: [['La cuenta de la luz bajó casi a la mitad.'], ['Los paneles se ven azules desde la calle.'], ['Con la plata que sobra se compran materiales.'], ['Los instaló un señor de bigote.'], ['El último recibo fue el más barato en años.']],
            pista: 'Quita cada oración y mira si sigue igual de claro que el colegio está gastando menos.' }, 'El color y el instalador son ciertos, pero no muestran ningún ahorro.')],
        ['Paso a paso: resumir sin estorbos',
          xpMira('hoja', 'Resumir es decir lo mismo en menos palabras **sin perder ninguna parte** del texto. Veámoslo con unos murales.', { letras: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], paras: [['Pintar murales en el colegio vale la pena.'], ['Enseña a trabajar en equipo.'], ['Uno de los murales tiene un tucán.'], ['Quienes pintan cuidan más sus paredes.'], ['Se gastaron nueve tarros de pintura.'], ['Algunos creen que ensucian, pero no son rayones.'], ['El colegio debería prestar un muro cada año.']] }, [
            ['La primera dice lo que se defiende. A eso se le llama tesis, y se queda.', { luz: [0], nota: { 0: 'tesis' } }],
            ['El equipo y el cuidado son razones, o sea, porqués: también se quedan.', { luz: [1, 3], nota: { 1: 'razón', 3: 'razón' } }],
            ['El tucán es un ejemplo y los tarros, una cifra suelta. Se tachan.', { tacha: [2, 4] }],
            ['F contesta a quienes creen que ensucian. Esa respuesta se queda.', { luz: [5], nota: { 5: 'respuesta' } }],
            ['G pide que se haga algo. Es la propuesta y se queda.', { luz: [6], nota: { 6: 'propuesta' } }],
            ['Quedan cinco: tesis, dos razones, respuesta y propuesta. Nada importante se perdió.'],
          ], 'Un resumen guarda tesis, razones, respuesta y propuesta, y suelta ejemplos, cifras sueltas y anécdotas.'),
          xpHaz('hoja', 'Este resumen defiende que conviene adoptar perros. **Tacha** las **dos** oraciones que sobran.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D', 'E', 'F'], meta: [1, 4],
            paras: [['Adoptar un perro suele ser mejor que comprarlo.'], ['El refugio queda al lado de una cafetería.'], ['Se le da casa a un animal que la necesita.'], ['Al adoptar un adulto, ya conoces su carácter.'], ['El primero que vi se llamaba Toby.'], ['Antes de comprar, conviene visitar un refugio.']],
            pista: 'Deja lo que defiende, sus porqués y lo que pide hacer. Lo que no cumpla ningún papel sobra.' }, 'La dirección y el nombre del perro no apoyan ni piden nada.')],
        ['Paso a paso: armar un título',
          xpMira('hoja', 'Un buen **título** es la idea central en pocas palabras. Se arma contestando tres preguntas.', { letras: ['A', 'B', 'C', 'D', 'E', 'F'], paras: [['El coro del colegio'], ['La camiseta verde'], ['da confianza y cuida la voz'], ['ensaya junto a la ventana'], ['de quienes cantan'], ['de todas las ciudades']] }, [
            ['Volvamos al texto del coro. Sus piezas están revueltas con otras que no sirven.'],
            ['Pregunta uno, ¿quién? De quien habla todo el texto: el coro. La camiseta es adorno.', { luz: [0], tacha: [1] }],
            ['Pregunta dos, ¿qué pasa? Lo que el texto repite: da confianza y cuida la voz.', { luz: [2], tacha: [3] }],
            ['Pregunta tres, ¿de quién o para quién? De quienes cantan. «Todas las ciudades» exagera.', { luz: [4], tacha: [5] }],
            ['Unidas: «El coro del colegio da confianza y cuida la voz de quienes cantan».', { luz: [0, 2, 4] }],
            ['Prueba final: el título tiene que servir para el primer párrafo y para el último.'],
          ], 'Título: quién, qué pasa y para quién, sacado de todo el texto, sin detalles ni exageraciones.'),
          xpHaz('hoja', 'P es el texto. Subraya las **tres** fichas que forman su título.', { modo: 'toca', letras: ['P', 'A', 'B', 'C', 'D', 'E', 'F'], meta: [4, 6, 7], quietos: [0, 1, 2],
            paras: [['El colegio debería tener un cine club.', 'Conversar sobre una película enseña a los estudiantes a argumentar.', 'Además, cuesta poco.'], ['El televisor del salón'], ['enseña a argumentar'], ['a los actores famosos'], ['El cine club'], ['a los estudiantes'], ['queda en el segundo piso']],
            pista: 'Elige una ficha para cada pregunta: ¿quién?, ¿qué hace? y ¿a quién? Todas salen del párrafo P.' }, '«El cine club enseña a argumentar a los estudiantes»: quién, qué hace y a quién.')],
        ['Errores comunes con la idea central',
          xpMira('hoja', 'Cuatro intentos de decir la idea central de un párrafo. **Tres fallan**, y cada uno por algo distinto.', { letras: ['P', 'A', 'B', 'C', 'D'], paras: [['La piscina pública abre todo el año.', 'Allí aprenden a nadar niños que no pueden pagar clases.', 'Los mayores hacen ejercicio sin lastimarse las rodillas.'], ['La piscina abre todo el año.'], ['El deporte es lo más importante del mundo.'], ['La piscina les daña las rodillas a los mayores.'], ['La piscina pública sirve a gente de varias edades.']] }, [
            ['A es un solo dato del párrafo. Error uno: confundir un detalle con la idea.', { luz: [3], nota: { 1: 'solo un detalle' } }],
            ['B suena grande, pero P nunca habló del mundo. Error dos: decir de más.', { luz: [4], nota: { 2: 'dice de más' } }],
            ['C voltea el sentido: P dice que no se lastiman. Error tres: cambiar lo leído.', { luz: [5], nota: { 3: 'dice lo contrario' } }],
            ['D reúne a niños y mayores sin agregar nada: esa sí es la idea central.', { luz: [6], nota: { 4: 'justa' } }],
            ['Error cuatro: creer que la idea siempre es la primera oración. Aquí la primera es un dato.', { luz: [0] }],
          ], 'La idea central no es un detalle, ni algo mayor que el texto, ni lo contrario, ni la primera frase por serlo.'),
          margen('Párrafo: «El mural alegró la calle y los vecinos volvieron a sentarse afuera». ¿Cómo quedó cada resumen?', ['A', 'B', 'C'],
            ['Hay un mural en la calle.', 'El mural resolvió todos los problemas del barrio.', 'El mural le dio nueva vida a la calle.'],
            ['justa', 'se queda corta', 'dice de más'], [1, 2, 0],
            'Para cada uno pregunta: ¿le falta lo que pasó o le agrega cosas que el párrafo no cuenta?',
            'Comparar cada resumen con el párrafo muestra si le falta o si le sobra.')],
      ],
    },
    previo: {
      'El mapa del texto': [
        ['Desde cero: qué es una tesis',
          xpMira('hoja', 'Hay textos que no solo informan: **defienden** algo. A lo que defienden se le llama **tesis**.', { paras: [['Algunos quieren cambiar la cancha del barrio por un parqueadero.', 'Alegan que entre semana casi nadie juega.', 'La cancha debe quedarse, porque allí los jóvenes se reúnen sin pagar.', 'El sábado había tres equipos esperando turno.']] }, [
            ['Una columna es un texto de opinión: su autor está a favor o en contra de algo.'],
            ['La primera cuenta lo que quieren otros. Todavía no sabemos qué piensa el autor.', { luz: [0], sello: { 0: 'otros' } }],
            ['La segunda da el motivo de esos otros. Tampoco es lo que se defiende.', { luz: [1], sello: { 1: 'otros' } }],
            ['La tercera dice qué defiende el autor y por qué. Esa es la tesis.', { luz: [2], sello: { 2: 'tesis' } }],
            ['La cuarta es un dato que ayuda a la tesis, pero no es la tesis.', { luz: [3], sello: { 3: 'apoyo' } }],
            ['«Debe», «merece» o «conviene» ayudan: muestran la postura, lo que el autor opina.', { luz: [2] }],
            ['La tesis puede ir al principio, en la mitad o al final. Se reconoce por lo que hace.'],
          ], 'La tesis es lo que el autor defiende; lo que opinan otros y los datos giran alrededor de ella.'),
          xpHaz('hoja', 'Subraya la oración que dice la **tesis**: lo que defiende quien escribe.', { modo: 'toca', meta: [1],
            paras: [['Mi vecino jura que los gatos de la calle solo traen problemas.', 'A esos gatos hay que cuidarlos y operarlos para que no tengan crías.', 'En la cuadra viven seis.', 'Él se queja de los maullidos y de la basura regada.']],
            pista: 'Separa lo que dice el vecino y lo que es un simple dato. Busca lo que el autor propone defender.' }, 'La tesis es la postura propia: ni la queja ajena ni el número de gatos.')],
        ['Desde cero: palabras bisagra',
          xpMira('hoja', 'Un **conector** es una palabra que une dos ideas, como una bisagra, y dice **cómo se relacionan**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Quería salir, **pero** estaba lloviendo.'], ['Llevé sombrilla. **Además**, me puse botas.'], ['La cancha se inundó. **Por eso**, aplazaron el partido.'], ['No fui **porque** tenía fiebre.']] }, [
            ['Cada oración une dos ideas. La palabra resaltada dice qué tienen que ver.'],
            ['«Pero» opone: la segunda idea choca con la primera. Salir contra llover.', { luz: [0], nota: { 0: 'chocan' } }],
            ['«Sin embargo» opone igual que «pero», y suele abrir una oración nueva.', { luz: [0] }],
            ['«Además» suma: botas y sombrilla van en la misma dirección.', { luz: [1], nota: { 1: 'se suman' } }],
            ['«Por eso» saca una consecuencia: lo segundo ocurre debido a lo primero.', { luz: [2], nota: { 2: 'consecuencia' } }],
            ['«Porque» da la causa: lo que sigue explica por qué pasó lo anterior.', { luz: [3], nota: { 3: 'causa' } }],
            ['Para elegir, lee las dos ideas sin la palabra: ¿chocan, se suman o una sale de la otra?'],
          ], '«Pero» y «sin embargo» oponen; «además» suma; «por eso» concluye; «porque» da la causa.'),
          margen('Pon al margen el conector que llena el hueco de cada oración.', ['A', 'B', 'C', 'D'],
            ['La sopa estaba rica, ___ muy caliente.', 'Cancelé la salida ___ no tenía plata.', 'Se acabó el gas. ___, comimos frío.', 'El curso es gratis. ___, queda cerca.'],
            ['además', 'por eso', 'pero', 'porque'], [2, 3, 1, 0],
            'Lee las dos partes sin el hueco: decide si chocan, si una explica a la otra, si resulta de ella o si se suman.',
            'Cada conector marca una relación: oposición, causa, consecuencia o suma.')],
      ],
    },
    practica: {
      'Paso a paso: la talla justa': ['talla-idea'],
      'Desde cero: qué es una tesis': ['subraya-tesis'],
      'Desde cero: palabras bisagra': ['bisagras'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: ordenar una columna': ['ordena-texto'],
      'Paso a paso: columnas y adornos': ['pilares'],
      'Paso a paso: resumir sin estorbos': ['tacha-resumen'],
      'Paso a paso: armar un título': ['arma-titulo'],
    },
    cierre: 'Idea central en su talla, tesis, conectores, un mapa por párrafos y un resumen o título sin adornos.',
  });

  // --------------------------------------------------------------------------------------- pu-el-3 Tiempo y preguntas EXCEPTO
  // Tres cajas de minutos y la barra que las suma: l leer, q responder, r repasar; c elige la cuenta de abajo.
  const bolsas = (v, K) => {
    const T = v.t, X = m => 24 + 292 * m / T, tramo = (a, b, cls) => (b - a > 0.1 ? K.r(X(a), 44, X(b) - X(a), 34, cls, 6) : '');
    const caja = (x, et, m, cls) => K.r(x, 96, 90, 52, cls, 8) + K.t(x + 45, 117, et, 's') + K.t(x + 45, 139, `${Math.round(m)} min`, 'b');
    return K.t(170, 28, `${T} minutos en total`, 'ta') + K.r(24, 44, 292, 34, 'fn', 6) + tramo(0, v.l, 'fa') + tramo(v.l, v.l + v.q, 'fg') + tramo(T - v.r, T, 'fo')
      + caja(24, 'leer', v.l, 'fa') + caja(125, 'responder', v.q, 'fg') + caja(226, 'repasar', v.r, 'fo')
      + K.t(170, 174, ['', '6 + 20 + 4 = 30', '6 + 24 + 0 = 30: sin repaso'][Math.round(v.c)], 'b');
  };

  xpDetalla('pu-el-3', {
    antes: [
      ['Desde cero: texto, pregunta y opciones',
        xpMira('hoja', 'Empecemos desde cero: ¿qué partes tiene una **prueba de lectura**? Aprendamos sus nombres.', { letras: ['1', 'P', 'a', 'b'], paras: [['Las tortugas marinas ponen sus huevos en la arena.'], ['¿Dónde ponen sus huevos las tortugas marinas?'], ['en la arena'], ['en los árboles']] }, [
          ['Primero viene un texto. Sus párrafos se numeran para poder señalarlos.', { luz: [0], nota: { 0: 'texto, párrafo 1' } }],
          ['Después viene una pregunta sobre ese texto.', { luz: [1], nota: { 1: 'pregunta' } }],
          ['La parte de la pregunta que dice qué hay que buscar se llama orden.', { luz: [1] }],
          ['Debajo están las opciones: respuestas posibles, marcadas con letras. Solo una sirve.', { luz: [2, 3], nota: { 2: 'opción', 3: 'opción' } }],
          ['La respuesta se busca en el texto, no en la memoria ni en lo que uno cree.', { luz: [0, 2] }],
          ['El párrafo 1 dice «en la arena». La otra opción no aparece en ninguna parte.', { luz: [0, 2], tacha: [3] }],
        ], 'Hay un texto con párrafos, una pregunta con su orden y varias opciones: la respuesta sale del texto.'),
        margen('Pon al margen cómo se llama cada línea.', ['A', 'B', 'C'],
          ['Las iguanas verdes comen sobre todo hojas.', 'hojas', '¿Qué comen sobre todo las iguanas verdes?'],
          ['párrafo del texto', 'pregunta', 'opción'], [0, 2, 1],
          'Una línea informa sobre el tema, otra pide algo y otra es apenas una respuesta posible.',
          'El texto informa, la pregunta pide y la opción propone una respuesta.')],
    ],
    luego: {
      'El tiempo': [
        ['Paso a paso: tres bolsas de minutos',
          xpMira('dibujo', 'Repartir el tiempo es llenar **tres bolsas**: leer, responder y repasar. Hagámoslo con 30 minutos.', { dib: bolsas, v: { t: 30, l: 0, q: 0, r: 0, c: 0 }, alto: 190 }, [
            ['Tienes 30 minutos para un texto y sus preguntas. Las tres bolsas están vacías.', {}],
            ['Repasar es volver a las preguntas dudosas. Aparta primero esa bolsa: 4 minutos.', { r: 4 }],
            ['Leer es una lectura completa y tranquila. Para este texto separamos 6 minutos.', { l: 6 }],
            ['Lo demás es para responder: 30 menos 4 menos 6 son 20 minutos.', { q: 20 }],
            ['Comprueba sumando las tres bolsas. Deben dar justo el total, 30.', { c: 1 }],
            ['Error común: gastar todo en leer y responder. Entonces no queda nada para repasar.', { q: 24, r: 0, c: 2 }],
          ], 'Aparta el repaso, separa la lectura y deja lo demás para responder. Las tres partes suman el total.'),
          xpHaz('dibujo', 'Tienes **15** minutos. Lee en **3** o más, responde en **9** o más y guarda **2** o más para repasar. Mueve los deslizadores.', {
            dib: (v, K) => bolsas({ t: 15, l: v.l, q: v.q, r: Math.max(0, 15 - v.l - v.q), c: 0 }, K), v: { l: 1, q: 4 }, alto: 270,
            manijas: [{ k: 'l', min: 1, max: 8, paso: 1, et: 'minutos para leer', limita: v => v.l + v.q <= 15 }, { k: 'q', min: 2, max: 13, paso: 1, et: 'minutos para responder', limita: v => v.l + v.q <= 15 }],
            cumple: v => v.l >= 3 && v.q >= 9 && v.l + v.q <= 13, sol: { l: 4, q: 9 },
            pista: 'La caja de repasar muestra lo que sobra. Revisa las tres condiciones, una por una.' }, 'Hay varios repartos buenos: lo importante es que las tres partes cumplan y quepan.')],
        ['Paso a paso: la ruta de una prueba',
          xpMira('hoja', 'Sigamos a Camila haciendo un tinto: **cada paso necesita** que el anterior ya esté hecho.', { letras: ['•', '•', '•', '•', '•', '•'], paras: [['Camila pone agua a calentar.'], ['Espera a que el agua hierva.'], ['Echa el café molido en el filtro.'], ['Vierte el agua caliente sobre el café.'], ['Deja que el tinto caiga en el pocillo.'], ['Sirve el tinto y lo comparte.']] }, [
            ['Primero pone el agua: sin agua en la olla no hay nada que calentar.', { luz: [0] }],
            ['Después espera el hervor. Solo puede hervir el agua que ya puso.', { luz: [1] }],
            ['Echa el café antes de verter: el agua necesita algo por donde pasar.', { luz: [2] }],
            ['Ahora vierte el agua caliente, porque el café ya está en el filtro.', { luz: [3] }],
            ['El tinto cae solo cuando el agua ya pasó por el café.', { luz: [4] }],
            ['Al final sirve. En una prueba pasa igual: piensa qué necesita estar listo antes.', { luz: [5] }],
          ], 'Para ordenar pasos, pregunta qué tiene que estar listo antes de poder hacer cada uno.'),
        xpHaz('hoja', 'Andrés presentó una prueba. Subraya las **dos** cosas que hizo **mal**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2],
            paras: [['Juzgó las opciones sin leer qué pedía la orden.'], ['Marcó una pregunta dudosa y siguió.'], ['Gastó la mitad del tiempo en una sola pregunta.'], ['Antes de entregar, volvió a las marcadas.']],
            pista: 'Busca algo que hizo sin lo que necesitaba antes y un momento en que se quedó pegado.' }, 'Saltarse la orden y pegarse a una pregunta son dos formas de perder.')],
        ['Desde cero: la orden y EXCEPTO',
          xpMira('hoja', '**EXCEPTO** quiere decir «menos esta». Antes de buscar, hay que entender la **orden** completa.', { paras: [['Teniendo en cuenta lo leído,', 'según el párrafo 2,', 'sobre las ballenas', 'se afirma todo lo siguiente,', 'EXCEPTO:']] }, [
            ['En la vida diaria: «trae todo excepto la sombrilla». La sombrilla se queda.'],
            ['En una prueba: todas las opciones cumplen menos una. Esa que no cumple es la respuesta.', { luz: [4] }],
            ['Parte uno que manda: dónde buscar. Aquí, solo el párrafo 2.', { luz: [1], sello: { 1: 'dónde' } }],
            ['Parte dos: de qué. Las ballenas. Lo que hable de otra cosa no interesa.', { luz: [2], sello: { 2: 'de qué' } }],
            ['Parte tres: cuál opción. EXCEPTO pide la que no se afirma.', { luz: [4], sello: { 4: 'cuál' } }],
            ['Lo demás es relleno: si lo borras, la respuesta sigue siendo la misma.', { luz: [0, 3] }],
            ['Subraya esas tres partes antes de leer opciones. Así no respondes al revés.', { luz: [1, 2, 4] }],
          ], 'En la orden mandan tres cosas: dónde buscar, de qué se habla y cuál opción piden.'),
          xpHaz('hoja', 'Subraya las **tres** partes de esta orden que cambian la respuesta.', { modo: 'toca', meta: [1, 3, 5],
            paras: [['Con atención,', 'en el párrafo 1,', 'se dan', 'consejos para las matas.', 'Escoja', 'el que NO se menciona:']],
            pista: 'Imagina que borras un trozo: si con eso pudiera cambiar la respuesta, ese trozo manda.' }, 'Dónde, de qué y cuál: «el que NO se menciona» pide lo mismo que un EXCEPTO.')],
      ],
      'Volver al párrafo': [
        ['Paso a paso: buscar por los comienzos',
          xpMira('hoja', 'Para comprobar algo no hay que releer todo: **los comienzos** de los párrafos dicen dónde buscar.', { paras: [['La sal de tu cocina puede venir del mar.', 'En la costa, el agua se atrapa en pozos poco hondos.'], ['El sol hace el trabajo principal.', 'Evapora el agua y quedan granos en el fondo.'], ['Después llega la parte dura.', 'Los trabajadores recogen la sal con palas.'], ['Antes de venderse, se limpia.', 'Se le quitan la arena y otras basuras.']] }, [
            ['«¿De dónde sale la sal?» El comienzo 1 dice «puede venir del mar».', { luz: [0], nota: { 0: '¿de dónde sale?' } }],
            ['«¿Qué hace que el agua se vaya?» El comienzo 2 nombra al sol.', { luz: [2], nota: { 1: '¿qué la seca?' } }],
            ['«¿Es pesado recogerla?» El comienzo 3 avisa de «la parte dura».', { luz: [4], nota: { 2: '¿es pesado?' } }],
            ['«¿Cómo le quitan la mugre?» El comienzo 4 dice que «se limpia».', { luz: [6], nota: { 3: '¿y la mugre?' } }],
            ['Se lee el párrafo completo. Evaporar es convertir el agua en vapor, que se va.', { luz: [2, 3] }],
            ['El comienzo orienta, pero la prueba está en la oración que lo dice.'],
          ], 'Elige el párrafo por la idea de su comienzo y confirma leyéndolo completo.'),
          margen('Solo ves los comienzos. Pon al margen la pregunta que buscarías en cada párrafo.', ['1', '2', '3', '4'],
            ['Dos veredas vivían separadas por un río hondo.', 'La salida fue un puente colgante.', 'Mantenerlo exige revisar los cables.', 'Desde que existe, la vida es otra.'],
            ['¿Cada cuánto se cuida?', '¿Qué problema había?', '¿Qué cambió después?', '¿Cómo se resolvió?'], [1, 3, 0, 2],
            'Pregunta qué promete cada comienzo: una dificultad, un arreglo, un cuidado o un resultado.',
            'Problema, solución, cuidado y cambio: cada comienzo promete algo distinto.')],
        ['Paso a paso: la prueba de cada opción',
          xpMira('hoja', '«Los guardaparques hacen todo lo siguiente, **EXCEPTO**». Cada opción tiene que mostrar su **prueba**.', { letras: ['1', '2', '3', 'a', 'b', 'c', 'd'], paras: [['Los guardaparques recorren los senderos cada mañana.'], ['También cuentan animales con cámaras escondidas.'], ['Los domingos explican a los visitantes qué no se debe tocar.'], ['revisar caminos'], ['usar cámaras'], ['cobrar multas'], ['orientar visitantes']] }, [
            ['Un sendero es un camino angosto. «Revisar caminos» está en el párrafo 1.', { luz: [0, 3], tacha: [3], nota: { 3: 'párrafo 1' } }],
            ['«Usar cámaras» está en el 2, donde dice «con cámaras escondidas».', { luz: [1, 4], tacha: [4], nota: { 4: 'párrafo 2' } }],
            ['«Orientar visitantes» es lo que dice el 3 con «explican a los visitantes».', { luz: [2, 6], tacha: [6], nota: { 6: 'párrafo 3' } }],
            ['«Cobrar multas» parece parte de su oficio, pero ninguna oración lo dice.', { luz: [5], nota: { 5: 'no está' } }],
            ['No respondas con lo que sabes de la vida: vale lo que puedes señalar con el dedo.', { luz: [5] }],
            ['Tres opciones con prueba y una sin ella: la que no tiene prueba es la respuesta.', { luz: [5] }],
          ], 'Cada opción busca su oración, aunque esté dicha con otras palabras. La que no la halla es la respuesta.'),
          margen('Párrafo 1: «Rosa riega las plantas del patio». Párrafo 2: «Los sábados las vende». ¿Dónde se prueba cada una?', ['A', 'B', 'C'],
            ['Rosa fabrica materas.', 'Rosa vende plantas.', 'Rosa les echa agua a las plantas.'],
            ['párrafo 1', 'párrafo 2', 'no está'], [2, 1, 0],
            'Cambia cada verbo por otro parecido y búscalo en los dos párrafos antes de decir que no está.',
            'Regar es echar agua; vender está dicho tal cual; fabricar materas no aparece.')],
      ],
      'La intrusa disfrazada': [
        ['Paso a paso: tres lugares posibles',
          xpMira('hoja', '«Según el **párrafo 1**…». Cuando la orden nombra un párrafo, cada opción puede estar en **tres lugares**.', { letras: ['1', '2', 'a', 'b', 'c'], paras: [['El oso de anteojos come sobre todo plantas, como frutas y tallos.'], ['Vive en bosques de montaña y trepa muy bien a los árboles.'], ['come frutas'], ['se sube a los árboles'], ['duerme todo el invierno']] }, [
            ['Lugar uno: dentro del párrafo que piden. Lugar dos: en otro párrafo. Lugar tres: en ninguno.'],
            ['«Come frutas» está en el párrafo 1, el que piden: está dentro.', { luz: [0, 2], nota: { 2: 'en el párrafo 1' } }],
            ['«Se sube a los árboles» es cierto, pero lo dice el párrafo 2: está en otro lado.', { luz: [1, 3], nota: { 3: 'en otro párrafo' } }],
            ['«Duerme todo el invierno» no lo dice ningún párrafo: está en ninguno.', { luz: [4], nota: { 4: 'en ninguno' } }],
            ['Para esta orden fallan dos: una por el lugar y otra porque no existe.', { luz: [3, 4] }],
            ['Antes de decidir, abre el texto completo y comprueba dónde aparece cada una.', { luz: [0, 1] }],
          ], 'Con un párrafo nombrado, solo cumple lo que está en él; lo de otro párrafo y lo ausente no.'),
          margen('Párrafo 1: «La llama carga bultos». Párrafo 2: «Con su lana se tejen ruanas». La orden pide el 1. Ubica.', ['A', 'B', 'C'],
            ['Da lana para abrigarse.', 'Sabe nadar en el mar.', 'Transporta cosas.'],
            ['en el párrafo 1', 'en otro párrafo', 'en ninguno'], [1, 2, 0],
            'Busca cada idea primero en el párrafo pedido, después en el otro, y solo entonces di que no aparece.',
            'Transportar es cargar; la lana está en el otro párrafo; nadar no aparece.')],
        ['Paso a paso: dicho, deducido o inventado',
          xpMira('hoja', 'Una afirmación puede estar **dicha**, salir por **deducción** o ser **inventada**. Veamos las tres.', { letras: ['T', 'a', 'b', 'c'], paras: [['La ruta A pasa cada diez minutos.', 'La ruta B pasa cada treinta minutos.'], ['La ruta B pasa cada media hora.'], ['La ruta A pasa más seguido que la B.'], ['La ruta A cobra menos.']] }, [
            ['Lo dice: está escrito en el texto, a veces con otras palabras.'],
            ['Media hora son treinta minutos. La opción a repite lo escrito: lo dice.', { luz: [1, 2], nota: { 1: 'lo dice' } }],
            ['Se deduce: no está escrito, pero lo escrito obliga a que sea cierto.'],
            ['Nadie escribió la b, pero esperar diez es menos que esperar treinta: se deduce.', { luz: [0, 1, 3], nota: { 2: 'se deduce' } }],
            ['Ni lo dice ni se deduce: falta un dato. Afirmarlo sería inventar.'],
            ['De precios no se habla. La c podría ser cierta, pero no se puede saber.', { luz: [4], nota: { 3: 'se inventa' } }],
            ['Pregunta clave: si el texto es verdad, ¿esto tiene que ser verdad?'],
          ], 'Lo dicho está escrito; lo deducido se desprende con seguridad; lo inventado pide un dato que falta.'),
          margen('Texto: «Ana tiene quince años y su hermano Luis, once». ¿Qué pasa con cada afirmación?', ['A', 'B', 'C'],
            ['Ana es mayor que Luis.', 'Luis tiene once años.', 'Ana cuida a Luis por las tardes.'],
            ['lo dice', 'se deduce', 'se inventa'], [1, 0, 2],
            'Primero búscala escrita. Si no está, mira si los datos del texto alcanzan para asegurarla.',
            'La edad está escrita, quién es mayor sale de comparar y el cuidado no se menciona.')],
        ['Paso a paso: desmentir una opción',
          xpMira('hoja', '**Desmentir** es probar que algo es falso con una oración del texto que diga **lo contrario**.', { letras: ['T', 'a', 'b', 'c'], paras: [['La entrada al museo es gratis para estudiantes.', 'Los lunes permanece cerrado.', 'Cada recorrido dura una hora.'], ['El museo abre todos los días.'], ['Los estudiantes pagan al entrar.'], ['Un recorrido toma sesenta minutos.']] }, [
            ['Arriba está el texto y abajo tres opciones. Comparemos una por una.'],
            ['«Abre todos los días» choca con «los lunes permanece cerrado»: es falsa.', { luz: [1, 3], tacha: [3] }],
            ['«Los estudiantes pagan» choca con «es gratis para estudiantes»: es falsa.', { luz: [0, 4], tacha: [4] }],
            ['«Toma sesenta minutos» coincide con «dura una hora»: esta queda en pie.', { luz: [2, 5], nota: { 3: 'queda en pie' } }],
            ['El método: busca la oración que hable de lo mismo y pregunta si coincide o choca.'],
            ['Ojo: que el texto calle un tema no lo desmiente; solo muestra que no está.'],
          ], 'Para desmentir una opción, halla la oración que habla de lo mismo y dice lo contrario.'),
          xpHaz('hoja', 'Opción falsa: «La piscina es solo para adultos». Subraya la oración que la **desmiente**.', { modo: 'toca', meta: [1],
            paras: [['La piscina abre a las ocho.', 'Los niños pueden entrar acompañados.', 'El agua se revisa cada mañana.', 'No se permite comer en la orilla.']],
            pista: 'Fíjate de qué habla la opción: de quiénes pueden entrar. Busca la oración que trate ese mismo asunto.' }, 'Si los niños pueden entrar, la piscina no es solo para adultos.')],
        ['Errores comunes en las preguntas',
          xpMira('hoja', 'Cinco maneras de perder una pregunta que **sí sabías**. Miremos cada una y su remedio.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['«Vi EXCEPTO, pero marqué la que sí está».'], ['«Eso pasa en la vida real, así que vale».'], ['«Está en el texto, no importa en qué párrafo».'], ['«No me suena: la descarto sin buscar».'], ['«De esta no paso hasta resolverla».']] }, [
            ['Olvidar el EXCEPTO hace marcar una verdadera: justo al revés de lo pedido.', { luz: [0], tacha: [0] }],
            ['Que algo sea cierto en la vida no significa que el texto lo diga.', { luz: [1], tacha: [1] }],
            ['Si la orden nombra un párrafo, lo que está en otro no cumple.', { luz: [2], tacha: [2] }],
            ['Quizá está dicho con otras palabras: antes de descartar, búscalo.', { luz: [3], tacha: [3] }],
            ['Quedarse pegado gasta el tiempo de las demás: marca, sigue y vuelve.', { luz: [4], tacha: [4] }],
            ['Remedio: subraya la orden, pide una prueba a cada opción y vigila el reloj.'],
          ], 'Lee bien la orden, busca cada opción en el lugar pedido y no te quedes pegado en una pregunta.'),
          xpHaz('hoja', 'Subraya la frase de quien **evitó** todos esos errores.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1],
            paras: [['«Marqué la primera opción que reconocí».'], ['«Busqué cada opción en el párrafo pedido antes de elegir».'], ['«Escogí la que me pareció más lógica».'], ['«Leí media orden para ir más rápido».']],
            pista: 'Un buen lector no confía en la primera impresión: comprueba antes de decidir.' }, 'Elegir bien es comprobar en el lugar que la orden pide.')],
      ],
    },
    practica: {
      'Paso a paso: tres bolsas de minutos': ['reparte-tiempo'],
      'Paso a paso: la ruta de una prueba': ['ruta-preguntas'],
      'Desde cero: la orden y EXCEPTO': ['lee-la-orden'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: la prueba de cada opción': ['sella-parrafo'],
      'Paso a paso: tres lugares posibles': ['dentro-fuera'],
      'Paso a paso: dicho, deducido o inventado': ['dice-deduce'],
      'Paso a paso: desmentir una opción': ['descarta-prueba'],
    },
    cierre: 'Reparte el tiempo, entiende la orden, busca la prueba de cada opción y distingue lo dicho de lo inventado.',
  });
}
;
//#archivo js/explora-det-pu-ge.js
// Lecciones muy detalladas del mundo «pu-ge» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien casi
// no sabe nada: cada palabra y cada signo se explican antes de usarse, cada capítulo termina en «tu turno» y los ejercicios van
// intercalados. Los números y las figuras son distintos de los de los ejercicios, el gimnasio y la evaluación.
{
  // ------------------------------------------------------------------------------------------------ piezas comunes
  const MATE = { '°': '^\\circ', 'π': '\\pi', '≈': '\\approx', '²': '^{2}', '³': '^{3}' };
  const fq = t => `$\\text{${t.replace(/[°π≈²³]/g, c => `}${MATE[c]}\\text{`)}}$`;
  const N = x => Math.round(x);
  // Las fichas se escriben con las respuestas primero: aquí se revuelven para que tocarlas en orden no resuelva nada.
  const revuelve = (f, r) => {
    const m = [...f.filter((_, i) => i % 2), ...f.filter((_, i) => !(i % 2)).reverse()];
    for (let k = 0; k < m.length; k++) { const g = [...m.slice(k), ...m.slice(0, k)]; if (r.every((x, i) => g[i] !== x)) return g; }
    return m;
  };
  // «Tu turno» de casillas: filas [rótulo o $fórmula$, respuesta].
  const cas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([a, r]) => ({ tex: a.startsWith('$') ? a : fq(a), r })), fichas: revuelve(fichas, filas.map(x => x[1])), pista }, idea);
  const tit = (v, K, y = 18) => (v.t ? K.t(170, y, v.t, 'ta') : '');
  const pie = (v, K, y) => (v.r ? K.t(170, y, v.r, 'b tg') : '');
  // Abertura entre los ángulos a0 y a1 (contra las agujas del reloj), con su rótulo a la distancia d.
  const abre = (K, V, a0, a1, r, label, cls = 'fa', tcls = 'ta', d = r + 18) => {
    const [x, y] = K.at(V[0], V[1], d, (a0 + a1) / 2);
    return K.sec(V[0], V[1], r, a0, a1, cls) + (label ? K.t(x, y + 5, label, tcls) : '');
  };
  const rayo = (K, V, g, L, cls = '') => K.l(...V, ...K.at(...V, L, g), cls);
  // El cuadrito que marca la esquina recta en V, entre los lados hacia P y hacia Q.
  const esquina = (K, V, P, Q, s = 11) => {
    const u = W => { const d = Math.hypot(W[0] - V[0], W[1] - V[1]) || 1; return [(W[0] - V[0]) / d * s, (W[1] - V[1]) / d * s]; };
    const a = u(P), b = u(Q);
    return K.pl([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], 'lm');
  };
  // Cuadrícula de c × f cuadros de lado u, con la esquina de arriba en (x, y).
  const malla = (K, x, y, c, f, u) => {
    let h = '';
    for (let i = 0; i <= c; i++) h += K.l(x + i * u, y, x + i * u, y + f * u, 'ls');
    for (let j = 0; j <= f; j++) h += K.l(x, y + j * u, x + c * u, y + j * u, 'ls');
    return h;
  };
  const elipse = (x, y, rx, ry, cls = '') => `<ellipse class="xf ${cls}" cx="${XPK.n(x)}" cy="${XPK.n(y)}" rx="${XPK.n(rx)}" ry="${XPK.n(ry)}"/>`;
  const curva = (d, cls = '') => `<path class="${cls}" d="${d}"/>`;
  // Añade un cambio de dibujo al momento i de la explicación del capítulo `cap`.
  const mueve = (id, cap, i, v) => {
    const L = EXPLORA[id], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === cap);
    p.momentos[i] = { ...p.momentos[i], v: { ...p.momentos[i].v, ...v } };
  };
  // Tabla de errores: a la izquierda lo que está mal y a la derecha lo correcto; cada fila aparece con f1, f2…
  const errores = filas => (v, K) => K.t(87, 18, 'mal', 's tf') + K.t(253, 18, 'bien', 's to') + filas.map(([m, b], i) => {
    const y = 48 + i * 40;
    return K.f(v['f' + (i + 1)], K.r(6, y - 19, 162, 30, 'ff', 8) + K.t(87, y + 1, m, 's') + K.r(172, y - 19, 162, 30, 'fo', 8) + K.t(253, y + 1, b, 's'));
  }).join('') + (v.t ? K.t(170, 34 + filas.length * 40, v.t, 's ta') : '');

  // ================================================================================================ pu-ge-1 · ángulos
  {
    const abertura = (v, K) => {
      const V = [160, 158], L = 82 + 48 * v.largo, a = N(v.a);
      return tit(v, K) + K.f(v.r2, abre(K, V, 0, v.a, 34, v.num > 0.5 ? `${a}°` : '', 'fa', 'ta', 56) + rayo(K, V, v.a, L, 'la gr'))
        + rayo(K, V, 0, L, 'gr') + K.c(...V, 5, 'fk') + K.f(v.vert, K.t(V[0], 184, 'vértice', 's tg'));
    };
    const conNombre = (v, K) => {
      const V = [170, 118], a = N(v.a);
      return tit(v, K) + abre(K, V, 0, v.a, 40, `${a}°`, 'fa', 'ta', 62) + rayo(K, V, 0, 92) + rayo(K, V, v.a, 92, 'la gr')
        + (a === 90 ? K.f(v.sq, esquina(K, V, [260, 118], [170, 28], 16)) : '') + K.c(...V, 5, 'fk');
    };
    // Tres parientes de un ángulo de 66°: complemento, suplemento y opuesto por el vértice.
    const parientes = (v, K) => {
      const A = [24, 142], B = [168, 142], C = [282, 112], p = N(v.p), nom = (x, s, k) => K.t(x, 182, s, p === k ? 's ta' : 's tm');
      return tit(v, K)
        + abre(K, A, 0, 66, 30, '66°', 'fa', 'ta', 48) + K.f(v.r1, abre(K, A, 66, 90, 40, '24°', 'fg', 'tg', 56)) + rayo(K, A, 0, 70) + rayo(K, A, 90, 70) + rayo(K, A, 66, 70, 'la') + esquina(K, A, [90, 142], [24, 70], 9)
        + abre(K, B, 0, 66, 30, '66°', 'fa', 'ta', 47) + K.f(v.r2, abre(K, B, 66, 180, 24, '114°', 'fg', 'tg', 44)) + K.l(112, 142, 224, 142) + rayo(K, B, 66, 70, 'la')
        + abre(K, C, 0, 66, 22, '66°', 'fa', 'ta', 38) + K.f(v.r3, abre(K, C, 180, 246, 22, '66°', 'fa', 'ta', 38)) + K.l(234, 112, 330, 112) + K.l(...K.at(...C, 52, 66), ...K.at(...C, 52, 246))
        + nom(52, 'complemento', 1) + nom(168, 'suplemento', 2) + nom(282, 'opuesto', 3);
    };
    // Media vuelta repartida en partes de 30°.
    const reparto = (v, K) => {
      const V = [170, 150], n = N(v.n);
      let h = tit(v, K) + abre(K, V, 0, 30, 84, v.a > 0.5 ? '30°' : '', 'fg', 'tg', 106) + abre(K, V, 30, 180, 70, v.b > 0.5 ? '150°' : '', 'fa', 'ta', 92);
      for (let i = 2; i < n; i++) h += rayo(K, V, i * 30, 70, 'lm');
      return h + K.l(40, 150, 300, 150) + rayo(K, V, 30, 100, 'gr') + K.c(...V, 5, 'fk') + pie(v, K, 186);
    };
    const parale = (v, K) => {
      const X = y => 170 + (101 - y) / 2.25, y2a = 140 + v.inc, y2b = 140 - v.inc;
      let h = K.f(v.den, K.r(20, 62, 300, 78, 'fo', 0)) + tit(v, K) + K.l(20, 62, 320, 62, 'gr') + K.f(v.dos, K.l(20, y2a, 320, y2b, 'gr'));
      h += K.f(v.tr, K.l(X(26), 26, X(182), 182, 'la gr'));
      const nums = [[-24, -10], [24, -10], [-28, 20], [20, 20]];
      [62, 140].forEach((y, k) => nums.forEach(([dx, dy], i) => { h += K.f(v.num, K.t(X(y) + dx, y + dy, k * 4 + i + 1, 's')); }));
      return h + (v.r ? K.t(170, 196, v.r, 's tg') : '');
    };
    // Dos paralelas y una transversal que forma a grados con ellas. Esquinas: NE, NO, SO, SE de cada cruce.
    const cruces = a => {
      const t = Math.tan(a * Math.PI / 180), X = y => 170 + (104 - y) / t;
      return { P: [X(62), 62], Q: [X(146), 146], arr: [X(30), 30], aba: [X(178), 178] };
    };
    const esq = (K, V, i, a, label, cls, tcls) => {
      const [d, h] = [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]][i];
      return abre(K, V, d, h, 20, label, cls, tcls, 37);
    };
    const lineas = (K, a) => { const c = cruces(a); return K.l(20, 62, 320, 62) + K.l(20, 146, 320, 146) + K.l(...c.arr, ...c.aba, 'la gr'); };
    const ocho = (v, K) => {
      const c = cruces(68);
      return tit(v, K) + K.f(v.d, esq(K, c.P, 1, 68, '112°', 'fa', 'ta')) + K.f(v.op, esq(K, c.P, 3, 68, '112°', 'fa', 'ta')) + K.f(v.co, esq(K, c.Q, 1, 68, '112°', 'fa', 'ta'))
        + K.f(v.ve, esq(K, c.P, 2, 68, '68°', 'fg', 'tg') + esq(K, c.P, 0, 68, '68°', 'fg', 'tg')) + K.f(v.re, esq(K, c.Q, 0, 68, '68°', 'fg', 'tg') + esq(K, c.Q, 2, 68, '68°', 'fg', 'tg') + esq(K, c.Q, 3, 68, '112°', 'fa', 'ta'))
        + lineas(K, 68) + pie(v, K, 202);
    };
    const balanza = (v, K) => {
      const n = N(v.n), w = N(v.w);
      let h = tit(v, K, 24) + K.l(30, 126, 150, 126, 'gr') + K.l(190, 126, 310, 126, 'gr') + K.l(90, 126, 90, 146) + K.l(250, 126, 250, 146) + K.l(90, 146, 250, 146) + K.p([[170, 146], [152, 176], [188, 176]], 'fn');
      for (let i = 0; i < n; i++) h += K.r(36 + i * 38, 88, 34, 36, 'fa', 6) + K.t(53 + i * 38, 112, 'x', 'b ta');
      h += K.f(v.pw, K.c(130, 105, 18, 'fg') + K.t(130, 110, w, 'b'));
      return h + K.r(220, 88, 60, 36, 'fg', 6) + K.t(250, 112, N(v.d), 'b') + pie(v, K, 200);
    };
    const conj = (v, K) => {
      const c = cruces(66);
      return tit(v, K) + esq(K, c.P, 3, 66, v.va > 0.5 ? '114°' : v.le > 0.5 ? 'x + 48' : '', 'fg', 'tg') + esq(K, c.Q, 0, 66, v.va > 0.5 ? '66°' : v.le > 0.5 ? 'x' : '', 'fa', 'ta') + lineas(K, 66) + pie(v, K, 202);
    };
    // Tres triángulos con rayitas en los lados iguales.
    const raya = (K, P, Q, n) => {
      const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / d, uy = (Q[1] - P[1]) / d;
      let h = '';
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5; h += K.l(mx + ux * o - uy * 6, my + uy * o + ux * 6, mx + ux * o + uy * 6, my + uy * o - ux * 6, 'lg'); }
      return h;
    };
    const EQ = [[18, 130], [102, 130], [60, 57.3]], IS = [[135, 130], [205, 130], [170, 40]], ES = [[232, 130], [330, 130], [250, 60]];
    const tres = (K, cual) => {
      const T = (P, i) => K.p(P, cual === i ? 'fa' : 'fn');
      return T(EQ, 1) + T(IS, 2) + T(ES, 3) + raya(K, EQ[0], EQ[1], 1) + raya(K, EQ[1], EQ[2], 1) + raya(K, EQ[2], EQ[0], 1)
        + raya(K, IS[0], IS[2], 2) + raya(K, IS[1], IS[2], 2);
    };
    const trios = (v, K) => {
      const k = N(v.k);
      return tit(v, K) + tres(K, k) + [...EQ, ...IS, ...ES].map(p => K.f(v.pu, K.c(...p, 3.5, 'fk'))).join('')
        + K.f(v.n1, K.t(60, 160, 'equilátero', 's')) + K.f(v.n2, K.t(170, 160, 'isósceles', 's')) + K.f(v.n3, K.t(282, 160, 'escaleno', 's'));
    };
    // Triángulo isósceles con los ángulos de abajo b (base de 110).
    const techo = b => [[115, 168], [225, 168], [170, 168 - 55 * Math.tan(b * Math.PI / 180)]];
    const techoD = (v, K) => {
      const [A, B, C] = techo(v.b), b = N(v.b), abajo = v.sab > 0.5 ? `${b}°` : '';
      return tit(v, K) + abre(K, A, 0, v.b, 24, abajo, 'fa', 'ta', 39) + abre(K, B, 180 - v.b, 180, 24, abajo, 'fa', 'ta', 39)
        + K.f(v.top, abre(K, C, 180 + v.b, 360 - v.b, 22, '44°', 'fg', 'tg', 40)) + K.pl([A, B, C, A]) + pie(v, K, 196);
    };
    // Triángulo con 38° a la izquierda y exterior de 122° a la derecha.
    const exterior = (v, K) => {
      const A = [50, 170], B = [220, 170], ta = Math.tan(38 * Math.PI / 180), tb = Math.tan(58 * Math.PI / 180), x = 170 * tb / (ta + tb), C = [50 + x, 170 - x * ta];
      return tit(v, K) + abre(K, A, 0, 38, 26, v.i > 0.5 ? '38°' : '', 'fa', 'ta', 44) + K.f(v.e, K.l(220, 170, 326, 170, 'lm d') + abre(K, B, 0, 122, 26, v.ve > 0.5 ? '122°' : 'exterior', 'fo', 'to', 48))
        + K.f(v.ar, abre(K, C, 218, 302, 22, '84°', 'fg', 'tg', 40)) + K.f(v.vec, abre(K, B, 122, 180, 22, '58°', 'ff', 'tf', 38)) + K.pl([A, B, C, A]) + pie(v, K, 196);
    };
    const IRR = [[110, 70], [215, 55], [250, 130], [190, 160], [95, 135]];
    const poli = (v, K) => {
      const n = N(v.n), P = v.irr > 0.5 ? IRR : Array.from({ length: n }, (_, i) => K.at(170, 108, 66, 90 + i * 360 / n));
      return tit(v, K) + K.p(P, 'fa') + P.map(p => K.f(v.pu, K.c(...p, 4, 'fk'))).join('') + pie(v, K, 198);
    };
    const giro = (v, K) => {
      const C = [158, 108], V = i => K.at(...C, 76, 270 + i * 30), P = Array.from({ length: 12 }, (_, i) => V(i)), E = [V(1)[0] + (V(1)[0] - V(0)[0]) * 1.5, V(1)[1] + (V(1)[1] - V(0)[1]) * 1.5];
      return tit(v, K) + K.f(v.ex, K.l(...V(1), ...E, 'lm d') + abre(K, V(1), 15, 45, 28, '', 'fg') + K.t(247, 151, '30°', 'tg'))
        + K.p(P, 'fn') + K.f(v.in, abre(K, V(1), 45, 195, 18, '', 'fa') + K.t(172, 147, '150°', 'ta'))
        + K.f(v.n, K.t(158, 112, '12 lados', 'b ta')) + pie(v, K, 212);
    };
    const tiros = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) { const V = [170, 140]; h += abre(K, V, 0, 38, 44, v.s > 0.5 ? '38°' : '?', 'fg', 'tg', 66) + abre(K, V, 38, 180, 30, '142°', 'fa', 'ta', 50) + K.l(50, 140, 290, 140) + rayo(K, V, 38, 105, 'la gr'); }
      if (p === 2) {
        const A = [80, 150], B = [260, 150], ta = Math.tan(33 * Math.PI / 180), tb = Math.tan(63 * Math.PI / 180), x = 180 * tb / (ta + tb), C = [80 + x, 150 - x * ta];
        h += abre(K, A, 0, 33, 28, '33°', 'fa', 'ta', 47) + abre(K, C, 213, 297, 20, '84°', 'fa', 'ta', 36) + abre(K, B, 117, 180, 22, v.s > 0.5 ? '63°' : '?', 'fg', 'tg', 40) + K.pl([A, B, C, A]);
      }
      if (p === 3) { const c = cruces(66); h += esq(K, c.Q, 0, 66, '66°', 'fa', 'ta') + esq(K, c.P, 3, 66, v.s > 0.5 ? '114°' : '?', 'fg', 'tg') + lineas(K, 66); }
      return h + pie(v, K, 202);
    };
    // Reloj: horas h, minutos m. Los ángulos se miden desde el 12, girando como las agujas.
    const reloj = (v, K) => {
      const C = [170, 118], gm = 90 - 300, gh = 90 - (120 + 25 * v.mv);
      let h = tit(v, K) + K.c(...C, 84, 'fn') + K.f(v.u, abre(K, C, 60, 90, 56, '', 'fo'));
      for (let i = 1; i <= 12; i++) { const [x, y] = K.at(...C, 69, 90 - i * 30); h += K.t(x, y + 4, i, 's'); }
      h += K.f(v.sec, abre(K, C, gm, gh, 22, '', 'fg') + K.t(140, 160, '155°', 'tg'));
      h += K.f(v.mi, rayo(K, C, gm, 56, 'la gr')) + K.f(v.ho, rayo(K, C, gh, 38, 'gr'));
      return h + K.c(...C, 4, 'fk') + pie(v, K, 222);
    };
    const err1 = errores([['conjugados: iguales', 'conjugados: suman 180°'], ['complemento: a 180°', 'complemento: a 90°'], ['horario quieto', 'horario avanza'], ['responder la x', 'responder el ángulo']]);

    // Paralelas con la transversal hacia el otro lado y los ángulos con letras revueltas, para clasificar.
    const letradas = K => {
      const X = y => 170 - (101 - y) / 2.25;
      let h = K.l(20, 62, 320, 62, 'gr') + K.l(20, 140, 320, 140, 'gr') + K.l(X(26), 26, X(182), 182, 'la gr');
      const pos = [[-24, -10], [24, -10], [-24, 20], [28, 20]];
      [['c', 'f', 'a', 'h'], ['e', 'b', 'g', 'd']].forEach((l, k) => l.forEach((s, i) => { const y = [62, 140][k]; h += K.t(X(y) + pos[i][0], y + pos[i][1], s, 'b'); }));
      return h;
    };

    xpDetalla('pu-ge-1', {
      antes: [
        ['Desde cero: qué es un ángulo',
          xpMira('dibujo', 'Empecemos desde cero. ¿Qué es un **ángulo**? Es la abertura entre dos líneas que salen del mismo punto.', { dib: abertura, v: { r2: 0, a: 30, num: 0, largo: 0, vert: 0, t: '' }, alto: 192 }, [
            ['Un rayo es una línea derecha que sale de un punto y sigue en una sola dirección.', { t: 'un rayo' }],
            ['Dos rayos que salen del mismo punto forman un ángulo. Ese punto se llama vértice.', { r2: 1, vert: 1, t: 'dos rayos: un ángulo' }],
            ['El ángulo dice cuánto se abrió un rayo respecto del otro, como una tijera.', { a: 54, t: 'la abertura' }],
            ['Se mide en grados, y su signo es un circulito arriba: 54° se lee 54 grados.', { num: 1, t: '54 grados' }],
            ['Si alargas los rayos, el ángulo no cambia: solo importa la abertura.', { largo: 1, t: 'rayos largos, mismo ángulo' }],
            ['Si abres más los rayos, el número de grados crece.', { a: 128, t: 'más abierto: más grados' }],
          ], 'Un ángulo es la abertura entre dos rayos con el mismo vértice, y se mide en grados (°).'),
          xpHaz('dibujo', 'Abre el rayo hasta que el ángulo mida lo mismo que **dos aberturas de 34°** puestas juntas.', {
            dib: (v, K) => abertura({ ...v, r2: 1, num: 1, largo: 1, vert: 0, t: '' }, K), v: { a: 120 }, metas: { a: 68 }, alto: 192,
            manijas: [{ k: 'a', min: 20, max: 160, paso: 2, en: v => XPK.at(160, 158, 130, v.a), de: (x, y) => (y > 158 ? (x < 160 ? 180 : 0) : Math.atan2(158 - y, x - 160) * 180 / Math.PI) }],
            lee: v => `$\\text{tu ángulo: } ${v.a}^\\circ$`, dice: () => 'Arrastra la punta del rayo.', pista: 'Dos aberturas juntas se suman.' },
            '$34^\\circ + 34^\\circ = 68^\\circ$: las aberturas juntas se suman.')],
        ['Desde cero: ángulos con nombre',
          xpMira('dibujo', 'Hay ángulos que aparecen tanto que tienen **nombre propio**. Vale la pena aprenderlos.', { dib: conNombre, v: { a: 360, sq: 0, t: 'vuelta completa' }, alto: 200 }, [
            ['Girar hasta volver al punto de partida es una vuelta completa: 360°.', { a: 360 }],
            ['Media vuelta es la mitad: 180°. Los rayos quedan en línea recta: es el ángulo llano.', { a: 180, t: 'media vuelta: ángulo llano' }],
            ['Un cuarto de vuelta mide 90°. Es la esquina de una hoja: el ángulo recto.', { a: 90, sq: 1, t: 'ángulo recto' }],
            ['Menos de 90° es un ángulo agudo, como la punta de una porción de pizza.', { a: 38, sq: 0, t: 'agudo: menos de 90°' }],
            ['Entre 90° y 180° es un ángulo obtuso: más abierto que una esquina.', { a: 134, t: 'obtuso: entre 90° y 180°' }],
            ['En los dibujos, un cuadrito en el vértice avisa que ahí hay 90°.', { a: 90, sq: 1, t: 'el cuadrito avisa: 90°' }],
          ], 'Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°. Vuelta: 360°.'),
          cas('Calcula cuánto mide cada abertura.', [['tres rectos juntos', '270°'], ['un tercio de un recto', '30°']], ['270°', '30°', '120°', '60°', '93°'],
            'Un recto mide 90°. En una junta tres; en la otra, repártelo en tres partes iguales.', 'Tres rectos son $3 \\cdot 90 = 270$ grados (el punto · quiere decir «por»); un tercio es 90 repartido en 3 partes: 30.')],
      ],
      previo: {
        'Paralelas y transversal': [['Desde cero: rectas paralelas',
          xpMira('dibujo', 'Antes de seguir, tres palabras sobre líneas: **recta**, **paralelas** y **transversal**.', { dib: parale, v: { dos: 0, inc: 0, tr: 0, num: 0, den: 0, t: '', r: '' }, alto: 204 }, [
            ['Una recta es una línea derecha que sigue sin fin por sus dos lados.', { t: 'una recta' }],
            ['Dos rectas son paralelas si van siempre a la misma distancia, como los rieles del tren.', { dos: 1, t: 'paralelas: nunca se cruzan' }],
            ['Si se van acercando, tarde o temprano se cortan: ya no son paralelas.', { inc: 32, t: 'estas no son paralelas' }],
            ['Una tercera recta que atraviesa a las dos se llama transversal.', { inc: 0, tr: 1, t: 'la transversal' }],
            ['En cada cruce quedan cuatro ángulos. En total son ocho: aquí van numerados.', { num: 1, t: 'ocho ángulos' }],
            ['Los que quedan en la franja del medio son internos; los de afuera, externos.', { den: 1, t: 'internos: en la franja del medio' }],
          ], 'Paralelas: nunca se cruzan. La transversal las atraviesa y forma ocho ángulos: internos y externos.'),
          xpHaz('fichas', 'Otra figura. Lleva cada ángulo, por su letra, a su grupo.', { fondo: letradas, alto: 250,
            slots: [{ x: 88, y: 214, w: 140, h: 40, n: 2, et: 'internos', ey: -26 }, { x: 252, y: 214, w: 140, h: 40, n: 2, et: 'externos', ey: -26 }],
            fichas: ['c', 'a', 'd', 'b'], meta: [['a', 'b'], ['c', 'd']], pista: 'Busca cada letra y mira si está entre las dos paralelas o por fuera.' },
            'a y b están en la franja entre las paralelas; c y d quedan por fuera.')]],
        'Los ángulos de un triángulo': [['Desde cero: triángulos',
          xpMira('dibujo', 'Ahora la figura de tres lados: el **triángulo**. Según sus lados, tiene un apellido.', { dib: trios, v: { k: 0, pu: 0, n1: 0, n2: 0, n3: 0, t: '' }, alto: 176 }, [
            ['Un triángulo es una figura cerrada de tres lados derechos.', { t: 'tres lados' }],
            ['Sus tres puntas son los vértices, y en cada vértice hay un ángulo.', { pu: 1, t: 'tres vértices, tres ángulos' }],
            ['Las rayitas iguales marcan lados que miden lo mismo.', { pu: 0, t: 'rayitas: lados iguales' }],
            ['Equilátero: los tres lados iguales. También sus tres ángulos son iguales.', { k: 1, n1: 1, t: 'tres iguales' }],
            ['Isósceles: dos lados iguales. Los dos ángulos frente a ellos también son iguales.', { k: 2, n2: 1, t: 'dos iguales' }],
            ['Escaleno: los tres lados distintos, y sus tres ángulos también.', { k: 3, n3: 1, t: 'ninguno igual' }],
          ], 'Equilátero: tres lados iguales. Isósceles: dos. Escaleno: ninguno.'),
          xpHaz('fichas', 'Mira las rayitas y ponle su nombre a cada triángulo.', { alto: 196,
            fondo: K => K.p([[14, 120], [104, 120], [30, 52]], 'fn') + K.p([[130, 120], [214, 120], [172, 47.3]], 'fn') + K.p([[240, 120], [328, 120], [284, 20]], 'fn')
              + raya(K, [130, 120], [214, 120], 1) + raya(K, [214, 120], [172, 47.3], 1) + raya(K, [172, 47.3], [130, 120], 1)
              + raya(K, [240, 120], [284, 20], 1) + raya(K, [328, 120], [284, 20], 1),
            slots: [{ x: 56, y: 154, w: 100, h: 40 }, { x: 172, y: 154, w: 100, h: 40 }, { x: 284, y: 154, w: 100, h: 40 }],
            fichas: ['isósceles', 'escaleno', 'equilátero'], meta: ['escaleno', 'equilátero', 'isósceles'], pista: 'Cuenta cuántos lados de cada uno llevan la misma rayita.' },
            'Sin rayitas, escaleno; tres iguales, equilátero; dos iguales, isósceles.')]],
        'Polígonos: cortar en triángulos': [['Desde cero: polígonos',
          xpMira('dibujo', 'Un triángulo es el más pequeño de una familia: los **polígonos**.', { dib: poli, v: { n: 3, irr: 0, pu: 0, t: '3 lados: triángulo', r: '' }, alto: 206 }, [
            ['Un polígono es una figura cerrada hecha solo de lados derechos.', { n: 3 }],
            ['Con 4 lados se llama cuadrilátero, como esta baldosa.', { n: 4, t: '4 lados: cuadrilátero' }],
            ['Con 5 es un pentágono y con 6, un hexágono.', { n: 6, t: '6 lados: hexágono' }],
            ['Siempre tiene tantos vértices, y tantos ángulos, como lados.', { pu: 1, t: '6 lados, 6 vértices' }],
            ['Es regular si todos sus lados y todos sus ángulos miden lo mismo.', { r: 'regular: todo igual' }],
            ['Este tiene cinco lados distintos: es un pentágono, pero no es regular.', { irr: 1, t: 'pentágono no regular', r: '' }],
          ], 'Polígono: lados derechos y figura cerrada. Regular: todos los lados y ángulos iguales.'),
          xpHaz('fichas', 'Pon cada polígono, por su letra, en su grupo.', { alto: 224,
            fondo: K => { const reg = (x, n, g) => Array.from({ length: n }, (_, i) => K.at(x, 70, 36, g + i * 360 / n));
              return K.p(reg(44, 4, 45), 'fn') + K.p([[92, 52], [168, 52], [168, 90], [92, 90]], 'fn') + K.p(reg(216, 3, 90), 'fn') + K.p([[262, 54], [300, 32], [330, 66], [322, 104], [274, 92]], 'fn')
                + [[44, 'A'], [130, 'B'], [216, 'C'], [298, 'D']].map(([x, l]) => K.t(x, 128, l, 'b')).join(''); },
            slots: [{ x: 88, y: 186, w: 140, h: 40, n: 2, et: 'regulares', ey: -26 }, { x: 252, y: 186, w: 140, h: 40, n: 2, et: 'no regulares', ey: -26 }],
            fichas: ['A', 'B', 'C', 'D'], meta: [['A', 'C'], ['B', 'D']], pista: 'Regular exige las dos cosas: lados iguales y ángulos iguales.' },
            'El cuadrado A y el triángulo C tienen todo igual; el rectángulo B y la figura D, no.')]],
      },
      luego: {
        'Ángulos que se completan': [
          ['Paso a paso: tres parientes',
            xpMira('dibujo', 'Un mismo ángulo puede tener **tres parientes**. Se calculan mirando qué figura forman juntos.', { dib: parientes, v: { p: 0, r1: 0, r2: 0, r3: 0, t: 'el dato: 66°' }, alto: 192 }, [
              ['Nos dan un ángulo de 66° y preguntan por sus parientes. Vamos uno por uno.', { p: 0 }],
              ['Complemento: lo que le falta para llegar a 90°, la esquina recta.', { p: 1, t: 'complemento: hasta 90°' }],
              ['90 menos 66 son 24. El complemento de 66° mide 24°.', { r1: 1, t: '90 − 66 = 24' }],
              ['Suplemento: lo que le falta para 180°, la línea recta. 180 menos 66 son 114.', { p: 2, r2: 1, t: '180 − 66 = 114' }],
              ['Opuesto por el vértice: el de enfrente en un cruce. Mide lo mismo, 66°.', { p: 3, r3: 1, t: 'el de enfrente es igual' }],
              ['Antes de restar, mira la figura: ¿esquina recta, línea recta o cruce?', { p: 0, t: 'primero mira la figura' }],
            ], 'Esquina recta: resta a 90°. Línea recta: resta a 180°. De enfrente en un cruce: es igual.'),
            cas('Pon cada pariente.', [['complemento de 32°', '58°'], ['suplemento de 32°', '148°'], ['complemento de 79°', '11°']], ['58°', '148°', '11°', '101°', '68°'],
              'El complemento llega a la esquina recta; el suplemento, a la línea recta.', '$90 - 32 = 58$, $180 - 32 = 148$ y $90 - 79 = 11$.')],
          ['Paso a paso: repartir en partes',
            xpMira('dibujo', 'A veces no dan ningún número, solo cuántas **veces** cabe un ángulo en su vecino.', { dib: reparto, v: { n: 2, a: 0, b: 0, t: 'uno es 5 veces el otro', r: '' }, alto: 196 }, [
              ['Dos ángulos vecinos completan una recta y el azul es 5 veces el dorado.', { n: 2 }],
              ['El dorado es una parte. El azul son 5 partes iguales a esa.', { n: 6, t: 'dorado: 1 parte, azul: 5' }],
              ['Juntos son 1 más 5: seis partes que llenan la media vuelta de 180°.', { r: '1 + 5 = 6 partes' }],
              ['Cada parte mide 180 entre 6, que son 30°: ese es el dorado. El signo ÷ se lee «entre».', { a: 1, r: '180 ÷ 6 = 30' }],
              ['El azul son cinco partes: 5 por 30, que son 150°.', { b: 1, r: '5 · 30 = 150' }],
              ['Comprueba: 30 más 150 dan 180. Se reparte entre 6 partes, no entre 5.', { r: '30 + 150 = 180' }],
            ], 'Si uno es 5 veces el otro, son 6 partes: cuenta también la del pequeño antes de repartir 180°.'),
            cas('Dos vecinos sobre una recta: uno es **8 veces** el otro. Completa.', [['número de partes', '9'], ['el pequeño', '20°'], ['el grande', '160°']], ['9', '8', '20°', '160°', '22.5°', '157.5°'],
              'Cuenta juntas las partes del pequeño y las del grande, y reparte 180°.', 'Son $1 + 8 = 9$ partes; $180 \\div 9 = 20$ y $8 \\cdot 20 = 160$.')],
        ],
        'Paralelas y transversal': [
          ['Paso a paso: un dato, ocho ángulos',
            xpMira('dibujo', 'Con paralelas, **un solo ángulo** alcanza para saber los ocho. Veamos cómo se riegan.', { dib: ocho, v: { d: 1, op: 0, co: 0, ve: 0, re: 0, t: 'un dato: 112°', r: '' }, alto: 210 }, [
              ['El dato: arriba a la izquierda hay un ángulo de 112°. Faltan siete.', { d: 1 }],
              ['Su opuesto por el vértice, el de enfrente, mide lo mismo: 112°.', { op: 1, t: 'opuesto: igual' }],
              ['El correspondiente está en la misma esquina del otro cruce: también 112°.', { co: 1, t: 'correspondiente: igual' }],
              ['Los vecinos sobre una recta completan 180°: miden 180 menos 112, o sea 68°.', { ve: 1, t: 'vecino: 180 − 112 = 68' }],
              ['Abajo se repite la historia: ya están los ocho ángulos.', { re: 1, t: 'los ocho' }],
              ['Solo salen dos medidas: todos los obtusos son iguales y todos los agudos también.', { t: 'solo 112° y 68°' }],
            ], 'Un ángulo da los ocho: los obtusos miden igual, los agudos también, y uno de cada tipo suman 180°.'),
            cas('Las rectas son paralelas. Pon cada medida.', [['conjugado de 124°', '56°'], ['conjugado de 47°', '133°'], ['conjugado del alterno de 98°', '82°']], ['56°', '133°', '82°', '98°', '43°'],
              'Los alternos y los correspondientes copian la medida; los conjugados completan 180°.', '$180 - 124 = 56$ y $180 - 47 = 133$. El alterno de 98° mide 98°, y su conjugado, $82^\\circ$.')],
          ['Desde cero: letras y ecuaciones',
            xpMira('dibujo', 'A veces un ángulo no se conoce. Se le pone una **letra** y se busca con una ecuación.', { dib: balanza, v: { n: 2, w: 14, pw: 1, d: 50, t: '', r: '' }, alto: 206 }, [
              ['Una letra, casi siempre x, guarda el lugar de un número que no conocemos.', { t: 'x: un número escondido' }],
              ['Escribir 2x quiere decir dos veces x: x más x.', { t: '2x = x + x' }],
              ['Una ecuación es una balanza pareja: 2x más 14 pesa lo mismo que 50.', { t: '2x + 14 = 50' }],
              ['Quitamos 14 de los dos lados y sigue pareja: 2x vale 36.', { w: 0, pw: 0, d: 36, t: '2x = 36', r: '50 − 14 = 36' }],
              ['Partimos los dos lados en dos: una sola x vale 18.', { n: 1, d: 18, t: 'x = 18', r: '36 ÷ 2 = 18' }],
              ['Comprueba con el número: 18 más 18, más 14, son 50.', { r: '18 + 18 + 14 = 50' }],
            ], 'Haz lo mismo en los dos lados hasta dejar la x sola, y comprueba reemplazando.'),
            cas('Halla la x de cada balanza.', [['$3x + 15 = 96;\\ x$', '27'], ['$2x + 22 = 180;\\ x$', '79']], ['27', '79', '81', '37', '101', '158'],
              'Primero quita de los dos lados el número suelto; después reparte entre las x.', '$96 - 15 = 81$ y $81 \\div 3 = 27$. $180 - 22 = 158$ y $158 \\div 2 = 79$.')],
          ['Paso a paso: conjugados con diferencia',
            xpMira('dibujo', 'Ahora la letra sirve: dos **conjugados** de los que solo sabemos cuánto se llevan.', { dib: conj, v: { le: 0, va: 0, t: 'se llevan 48°', r: '' }, alto: 210 }, [
              ['El dorado y el azul son conjugados internos, y el dorado mide 48° más.', {}],
              ['Llamamos x al azul. El dorado es entonces x más 48.', { le: 1, t: 'azul: x, dorado: x + 48' }],
              ['Como son conjugados, suman 180°: x, más x, más 48, igual a 180.', { r: '2x + 48 = 180' }],
              ['Quitamos 48 de los dos lados: 2x vale 132.', { r: '2x = 132' }],
              ['La mitad: x vale 66. El dorado es 66 más 48, o sea 114°.', { va: 1, r: 'x = 66' }],
              ['Se comprueban las dos pistas: suman 180 y se llevan 48.', { r: '114 + 66 = 180' }],
            ], 'Conjugados con diferencia: x más x más la diferencia es 180; despeja y suma.'),
            cas('Dos ángulos son conjugados internos y uno mide **16° más** que el otro. Halla los dos.', [['el menor', '82°'], ['el mayor', '98°']], ['82°', '98°', '164°', '74°', '106°'],
              'Llama x al menor, escribe la suma de los dos y despeja.', '$2x + 16 = 180$ da $x = 82$; el mayor mide $82 + 16 = 98$.')],
        ],
        'Los ángulos de un triángulo': [
          ['Paso a paso: el ángulo que falta',
            xpMira('dibujo', 'Con la suma de 180° y un triángulo **isósceles** se resuelve un techo completo.', { dib: techoD, v: { b: 68, top: 1, sab: 0, t: 'arriba abre 44°', r: '' }, alto: 204 }, [
              ['Un techo isósceles abre arriba 44° y sus dos ángulos de abajo son iguales.', {}],
              ['Los tres suman 180°. Quitamos el de arriba: 180 menos 44 son 136.', { r: '180 − 44 = 136' }],
              ['Esos 136 grados son de los dos de abajo juntos.', { t: 'abajo, entre los dos: 136°' }],
              ['Como son iguales, a cada uno le toca la mitad: 68°.', { sab: 1, r: '136 ÷ 2 = 68' }],
              ['Comprueba: 68 más 68 más 44 son 180.', { r: '68 + 68 + 44 = 180' }],
              ['Si te dan uno de abajo, el otro es igual y arriba queda lo que falte.', { t: 'abajo siempre en pareja' }],
            ], 'En un isósceles: resta a 180° el ángulo de arriba y parte lo que queda en dos.'),
            cas('Ahora al revés: en un techo isósceles, **cada** ángulo de abajo mide **42°**.', [['los dos de abajo juntos', '84°'], ['el de arriba', '96°']], ['84°', '96°', '42°', '138°', '48°'],
              'Suma los dos de abajo y mira cuánto falta para la suma de un triángulo.', '$42 + 42 = 84$ y $180 - 84 = 96$.')],
          ['Paso a paso: el ángulo exterior',
            xpMira('dibujo', 'Vamos despacio con el ángulo **exterior**, el que queda por fuera al alargar un lado.', { dib: exterior, v: { i: 0, e: 0, ve: 0, ar: 0, vec: 0, t: '', r: '' }, alto: 204 }, [
              ['Alargamos la base hacia la derecha: por fuera aparece el ángulo exterior.', { e: 1, t: 'un lado alargado' }],
              ['El exterior vale lo mismo que los otros dos ángulos de adentro juntos, los lejanos.', { t: 'exterior = los dos lejanos' }],
              ['Datos: el de la izquierda mide 38° y el exterior, 122°.', { i: 1, ve: 1, t: 'datos: 38° y 122°' }],
              ['El de arriba es lo que falta: 122 menos 38, que son 84°.', { ar: 1, r: '122 − 38 = 84' }],
              ['El de adentro, vecino del exterior, completa la línea: 180 menos 122 son 58°.', { vec: 1, r: '180 − 122 = 58' }],
              ['Comprueba: 38 más 84 más 58 son 180.', { r: '38 + 84 + 58 = 180' }],
            ], 'Exterior = suma de los dos interiores lejanos; con su vecino de adentro suma 180°.'),
            cas('Un triángulo tiene un ángulo de **47°** y, en otro vértice, un exterior de **106°**.', [['el ángulo que falta lejos', '59°'], ['el vecino del exterior', '74°']], ['59°', '74°', '153°', '133°', '27°'],
              'Uno sale restando al exterior; el otro, completando la línea recta.', '$106 - 47 = 59$ y $180 - 106 = 74$.')],
        ],
        'Polígonos: cortar en triángulos': [
          ['Paso a paso: el polígono al revés',
            xpMira('dibujo', 'Ahora al revés: nos dan **un ángulo** de un polígono regular y preguntan cuántos lados tiene.', { dib: giro, v: { ex: 0, in: 0, n: 0, t: '', r: '' }, alto: 220 }, [
              ['Cada ángulo de adentro de un polígono regular mide 150°. ¿Cuántos lados tiene?', { in: 1, t: 'adentro: 150°' }],
              ['Al alargar un lado aparece el exterior: 180 menos 150, que son 30°.', { ex: 1, r: '180 − 150 = 30' }],
              ['Si caminas por el borde, en cada esquina giras esos 30°.', { t: 'en cada esquina giras 30°' }],
              ['Al terminar la vuelta quedas mirando como al inicio: los giros suman 360°.', { t: 'los giros suman 360°', r: '' }],
              ['¿Cuántos giros de 30 caben en 360? 360 entre 30 son 12: doce lados.', { n: 1, r: '360 ÷ 30 = 12' }],
              ['Comprueba: 12 lados son 10 triángulos, 1 800 grados; entre 12 dan 150.', { r: '1 800 ÷ 12 = 150' }],
            ], 'Exterior = 180° menos el interior; número de lados = 360° entre el exterior.'),
            cas('Cada ángulo de un polígono regular mide **160°**. Completa.', [['ángulo exterior', '20°'], ['número de lados', '18']], ['20°', '18', '40°', '36', '10°'],
              'Primero lo que le falta para 180°; después, cuántos giros caben en una vuelta.', '$180 - 160 = 20$ y $360 \\div 20 = 18$ lados.')],
          ['Repaso: tres cuentas rápidas',
            xpMira('dibujo', 'Antes de seguir, repasemos **tres cuentas** que completan 180°. Cambia la figura, no la idea.', { dib: tiros, v: { p: 1, s: 0, t: 'vecino sobre una recta', r: '' }, alto: 208 }, [
              ['Vecino sobre una recta: si uno mide 142°, el otro es lo que falta.', { p: 1 }],
              ['180 menos 142 son 38°.', { s: 1, r: '180 − 142 = 38' }],
              ['Triángulo con 33° y 84°: el tercero completa los 180.', { p: 2, s: 0, t: 'tercer ángulo', r: '' }],
              ['Se restan los dos: 180 menos 33, menos 84, quedan 63°.', { s: 1, r: '180 − 33 − 84 = 63' }],
              ['Conjugado interno de 66°, entre paralelas: también completa 180.', { p: 3, s: 0, t: 'conjugado interno', r: '' }],
              ['180 menos 66 son 114°. Las tres veces fue la misma resta.', { s: 1, r: '180 − 66 = 114' }],
            ], 'Vecino en una recta, tercer ángulo y conjugado: en los tres se completa 180°.'),
            cas('Tres seguidas. Pon cada ángulo.', [['vecino de 134°', '46°'], ['tercero de 29° y 77°', '74°'], ['conjugado de 101°', '79°']], ['46°', '74°', '79°', '56°', '106°', '89°'],
              'En las tres, parte de 180° y quita lo que ya conoces.', '$180 - 134 = 46$, $180 - 29 - 77 = 74$ y $180 - 101 = 79$.')],
          ['Paso a paso: las agujas del reloj',
            xpMira('dibujo', 'Un reloj de agujas también tiene ángulos. La **larga** marca minutos y la **corta**, horas.', { dib: reloj, v: { u: 0, mi: 0, ho: 0, mv: 0, sec: 0, t: '', r: '' }, alto: 230 }, [
              ['Entre un número y el siguiente hay 360 entre 12: son 30°.', { u: 1, r: '360 ÷ 12 = 30' }],
              ['Veamos las 4:50. A los 50 minutos la larga apunta al 10: 10 por 30, 300°.', { u: 0, mi: 1, t: '4:50, la larga', r: '10 · 30 = 300' }],
              ['A las 4 en punto la corta estaba en el 4: 4 por 30, 120° desde el 12.', { ho: 1, t: 'la corta a las 4:00', r: '4 · 30 = 120' }],
              ['Pero no se queda quieta: avanza 30° en 60 minutos, medio grado por minuto.', { t: 'la corta también camina', r: '30 ÷ 60 = 0.5' }],
              ['En 50 minutos avanza 50 por 0.5, que son 25°. Queda en 145°.', { mv: 1, t: 'la corta a las 4:50', r: '120 + 25 = 145' }],
              ['El ángulo entre las dos es la resta: 300 menos 145, o sea 155°.', { sec: 1, t: 'entre las agujas', r: '300 − 145 = 155' }],
            ], 'Larga: 6° por minuto. Corta: 30° por hora más 0.5° por minuto. Resta las dos posiciones.'),
            cas('Son las **10:40**. Mide desde el 12, girando como las agujas.', [['la aguja larga', '240°'], ['la aguja corta', '320°'], ['ángulo entre las dos', '80°']], ['240°', '320°', '80°', '300°', '60°', '200°'],
              'La corta ya pasó del 10: suma lo que caminó durante los 40 minutos.', 'Larga: $40 \\cdot 6 = 240$. Corta: $300 + 40 \\cdot 0.5 = 320$. Resta: $80^\\circ$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, **cuatro errores** muy comunes. Míralos para no caer.', { dib: err1, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: creer que los conjugados internos son iguales. Se completan: suman 180°.', { f1: 1 }],
              ['Error 2: confundir complemento, que llega a 90°, con suplemento, que llega a 180°.', { f2: 1 }],
              ['Error 3: olvidar que la aguja corta se mueve mientras pasan los minutos.', { f3: 1 }],
              ['Error 4: responder con la x cuando preguntan cuánto miden los ángulos.', { f4: 1 }],
              ['Con la x hallada, reemplázala en cada ángulo y revisa la suma.', { t: 'reemplaza y comprueba' }],
            ], 'Conjugados suman 180°, el reloj no se detiene y después de la x faltan los ángulos.'),
            cas('Dos conjugados internos miden $5x + 6$ y $x + 12$ grados. Completa.', [['valor de x', '27'], ['el ángulo mayor', '141°'], ['el ángulo menor', '39°']], ['27', '141°', '39°', '32', '166°', '28'],
              'Suma las dos expresiones, iguálalas a 180 y al final reemplaza la x.', '$6x + 18 = 180$ da $x = 27$; entonces $5 \\cdot 27 + 6 = 141$ y $27 + 12 = 39$.')],
        ],
      },
      practica: {
        'Paso a paso: tres parientes': ['tres-parientes'],
        'Paso a paso: repartir en partes': ['vecinos-razon'],
        'Paso a paso: un dato, ocho ángulos': ['cruce-ocho'],
        'Paso a paso: conjugados con diferencia': ['conjugados-justos'],
        'Paso a paso: el ángulo que falta': ['tercer-angulo'],
        'Paso a paso: el ángulo exterior': ['exterior-alcanza'],
        'Paso a paso: el polígono al revés': ['poligono-regular'],
        'Repaso: tres cuentas rápidas': ['lanza-angulo'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Ángulos con nombre, parientes, paralelas, ecuaciones, triángulos, polígonos y las agujas del reloj.',
    });
  }

  // ================================================================================================ pu-ge-2 · Pitágoras
  {
    // Triángulo rectángulo con la esquina recta arriba.
    const A = [60, 168], B = [282, 166], C = [150, 58];
    const partes = (v, K) => tit(v, K) + K.p([A, B, C], 'fa') + K.f(v.sq, esquina(K, C, A, B, 15))
      + K.f(v.cat, K.l(...A, ...C, 'lg gr') + K.l(...C, ...B, 'lg gr') + K.t(66, 108, 'cateto', 's tg') + K.t(252, 100, 'cateto', 's tg'))
      + K.f(v.hip, K.l(...A, ...B, 'lf gr') + K.t(176, 188, 'hipotenusa', 's tf'));
    const cuadro = (v, K) => {
      const n = N(v.n), u = 23, x = 170 - n * u / 2;
      let h = tit(v, K);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.f(j < v.llena ? 1 : 0.18, K.r(x + i * u + 2, 40 + j * u + 2, u - 4, u - 4, 'fa', 4));
      return h + K.r(x, 40, n * u, n * u, 'fn', 4) + K.t(170, 40 + n * u + 18, n, 's tm') + K.t(x - 12, 40 + n * u / 2 + 5, n, 's tm') + pie(v, K, 224);
    };
    // Lista de cuadrados del 1 al 11.
    const lista = (v, K) => {
      let h = tit(v, K);
      for (let i = 1; i <= 11; i++) {
        const x = 40 + ((i - 1) % 6) * 52, y = 54 + Math.floor((i - 1) / 6) * 52, on = N(v.a) === i || N(v.b) === i;
        h += K.f(v.ver, K.r(x - 23, y - 18, 46, 36, on ? (v.no > 0.5 ? 'ff' : 'fo') : 'fn', 7) + K.t(x, y + 5, i * i, 's'));
      }
      return h + (v.w ? K.t(170, 160, v.w, 's tg') : '') + pie(v, K, 190);
    };
    // Cometa a 60 de altura con un hilo de 65; quien la sostiene está a 25.
    const mastil = (v, K) => tit(v, K) + K.l(30, 184, 310, 184, 'lm') + K.l(130, 184, 130, 40, 'lm d') + K.l(130, 40, 190, 184, 'la gr') + K.p([[130, 28], [140, 40], [130, 54], [120, 40]], 'fg') + esquina(K, [130, 184], [130, 40], [190, 184])
      + K.f(v.dc, K.t(196, 108, 'hilo 65', 's ta')) + K.f(v.dp, K.t(160, 202, '25', 's')) + K.t(121, 116, v.alt > 0.5 ? '60' : '?', 'b tg', 'end') + pie(v, K, 226);
    // Dos cables desde la misma punta.
    const dos = (v, K) => tit(v, K) + K.l(16, 180, 324, 180, 'lm') + K.l(110, 180, 110, 36, 'gr') + K.l(110, 36, 50, 180, 'la gr') + esquina(K, [110, 180], [110, 36], [275, 180])
      + K.t(52, 100, '52', 's ta') + K.t(80, 198, '20', 's') + K.t(120, 132, v.alt > 0.5 ? '48' : '?', 's tg', 'start')
      + K.f(v.c2, K.l(110, 36, 275, 180, 'lg gr') + K.t(194, 198, '55', 's') + K.t(220, 96, v.lar > 0.5 ? '73' : '?', 'b tg')) + pie(v, K, 222);
    // Medidas básicas: diagonal, equilátero y su altura.
    const palabras = (v, K) => {
      const q = [[30, 70], [130, 70], [130, 170], [30, 170]], T = [[190, 170], [310, 170], [250, 66.1]];
      return tit(v, K) + K.p(q, 'fn') + K.p(T, 'fn') + K.f(v.dg, K.l(30, 170, 130, 70, 'lf gr') + K.t(80, 192, 'diagonal', 's tf'))
        + K.f(v.ang, K.ang(T[0], T[1], T[2], 20, '', 'fg') + K.ang(T[1], T[2], T[0], 20, '', 'fg') + K.ang(T[2], T[0], T[1], 20, '', 'fg') + K.t(250, 52, '60° cada ángulo', 's tg'))
        + K.f(v.al, K.l(250, 66.1, 250, 170, 'la gr') + esquina(K, [250, 170], [250, 66], [310, 170], 9) + K.t(250, 192, v.mit > 0.5 ? 'dos mitades' : 'altura', 's ta'))
        + K.f(v.borde, K.pl([...T, T[0]], 'lg gr')) + pie(v, K, 218);
    };
    // Un triángulo 3-4-5 con los rótulos que se le pongan.
    const familia = (v, K) => {
      const P = [86, 180], Q = [246, 180], R = [246, 60];
      return tit(v, K) + K.p([P, Q, R], 'fa') + esquina(K, Q, P, R, 13) + K.t(166, 200, v.a || '', 'b') + K.t(258, 126, v.b || '', 'b', 'start') + K.t(150, 108, v.c || '', 'b tg', 'end') + pie(v, K, 226);
    };
    // La diagonal del cuadrado de lado 7, encerrada entre dos enteros.
    const raizD = (v, K) => {
      const X = x => 44 + (x - 9) * 252;
      return tit(v, K) + K.r(135, 34, 70, 70, 'fn', 0) + K.l(135, 104, 205, 34, 'lf gr') + K.t(124, 74, '7', 's') + K.t(170, 120, '7', 's') + K.t(216, 40, '√98', 's tf', 'start')
        + K.f(v.re, K.l(X(9), 166, X(10), 166) + [9, 10].map(x => K.l(X(x), 160, X(x), 172) + K.t(X(x), 190, x, 's')).join('') + K.t(X(9), 208, '81', 's tm') + K.t(X(10), 208, '100', 's tm'))
        + K.f(v.med, K.l(X(9.5), 160, X(9.5), 172) + K.t(X(9.5), 190, '9.5', 's') + K.t(X(9.5), 208, '90.25', 's tm'))
        + K.f(v.pt, K.c(X(9.9), 166, 6, 'ff') + K.t(X(9.9), 150, '98', 's tf')) + pie(v, K, 234);
    };
    // Equilátero de lado 8.
    const equi = (v, K) => {
      const P = [90, 186], Q = [250, 186], R = [170, 47.4], M = [170, 186];
      return tit(v, K) + K.p([P, Q, R], 'fn') + K.f(v.h, K.p([P, M, R], 'fa') + K.l(...R, ...M, 'lf gr') + esquina(K, M, R, P, 10))
        + K.f(v.l, K.t(116, 114, '8', 'b', 'end')) + K.f(v.m, K.t(130, 204, '4', 'b ta') + K.t(210, 204, '4', 'b tm'))
        + K.f(v.al, K.t(180, 138, v.raiz > 0.5 ? '4√3' : '?', 'b tf', 'start')) + pie(v, K, 228);
    };
    // Cuadrícula con A en (1, 1).
    const GP = (x, y) => [58 + x * 32, 190 - y * 32];
    const cuadricula = (v, K) => {
      const a = GP(1, 1), b = GP(5, 4), c = GP(5, 1);
      return tit(v, K) + malla(K, 58, 30, 7, 5, 32) + K.f(v.cat, K.l(...a, ...c, 'lg gr') + K.l(...c, ...b, 'lg gr') + K.t((a[0] + c[0]) / 2, a[1] + 15, '4', 's tg') + K.t(c[0] + 14, (c[1] + b[1]) / 2 + 5, '3', 's tg'))
        + K.f(v.rec, K.l(...a, ...b, 'lf gr') + K.t(124, 96, v.med > 0.5 ? '5' : '?', 'b tf')) + K.c(...a, 6, 'fk') + K.t(a[0] - 14, a[1] - 6, 'A') + K.c(...b, 6, 'fk') + K.t(b[0] + 14, b[1] - 6, 'B') + pie(v, K, 214);
    };
    // Repaso: falta la hipotenusa (20 y 99) o un cateto (39 y 89).
    const sumaResta = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) { const a = [50, 140], b = [288, 140], c = [288, 92]; h += K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(169, 160, '99', 'b') + K.t(300, 122, '20', 'b', 'start') + K.t(150, 96, v.s > 0.5 ? '101' : '?', 'b tg'); }
      if (p === 2) { const a = [50, 170], b = [290, 170], c = [290, 53]; h += K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(170, 190, v.s > 0.5 ? '80' : '?', 'b tg') + K.t(300, 118, '39', 'b', 'start') + K.t(144, 100, '89', 'b'); }
      return h + pie(v, K, 214);
    };
    // Isósceles 65, 65, 32: altura 63.
    const isos = (v, K) => {
      const p = [130, 190], q = [210, 190], r = [170, 32.5], m = [170, 190];
      return tit(v, K) + K.p([p, q, r], 'fa') + K.f(v.lado, K.t(142, 112, '65', 'b', 'end') + K.t(198, 112, '65', 'b', 'start'))
        + K.f(v.base, K.t(170, 208, v.med > 0.5 ? '16  y  16' : '32', 'b')) + K.f(v.al, K.l(...r, ...m, 'lf gr') + esquina(K, m, r, p, 9))
        + K.f(v.num, K.t(250, 120, 'altura', 's tf', 'start') + K.t(250, 140, v.sab > 0.5 ? '63' : '?', 'b tf', 'start')) + pie(v, K, 230);
    };
    const err2 = errores([['restar los lados', 'restar los cuadrados'], ['sumar siempre', 'cateto: se resta'], ['usar la base entera', 'usar media base'], ['parar a medias', 'releer la pregunta']]);
    // Triángulo con letras en los lados (la esquina recta queda abajo a la derecha).
    const letras = K => { const P = [60, 110], Q = [262, 110], R = [262, 24]; return K.p([P, Q, R], 'fn') + esquina(K, Q, P, R, 13) + K.t(160, 128, 'p', 'b') + K.t(276, 72, 'q', 'b') + K.t(150, 56, 'r', 'b'); };

    xpDetalla('pu-ge-2', {
      antes: [
        ['Desde cero: el triángulo rectángulo',
          xpMira('dibujo', 'Empecemos desde cero. Hay un triángulo especial: el que tiene una **esquina como la de una hoja**.', { dib: partes, v: { sq: 0, cat: 0, hip: 0, t: '' }, alto: 200 }, [
            ['Un triángulo es una figura cerrada de tres lados derechos.', { t: 'un triángulo' }],
            ['Un ángulo es la abertura entre dos lados, y se mide en grados: el signo °.', { t: 'ángulos: se miden en grados' }],
            ['La esquina de una hoja abre 90°: es un ángulo recto. Se marca con un cuadrito.', { sq: 1, t: 'ángulo recto: 90°' }],
            ['El triángulo que tiene un ángulo recto se llama triángulo rectángulo.', { t: 'triángulo rectángulo' }],
            ['Los dos lados que forman la esquina recta se llaman catetos.', { cat: 1, t: 'los catetos' }],
            ['El lado de enfrente, que no toca el cuadrito, es la hipotenusa: siempre el más largo.', { hip: 1, t: 'la hipotenusa' }],
          ], 'Catetos: los lados de la esquina recta. Hipotenusa: el de enfrente, el más largo.'),
          xpHaz('fichas', 'La esquina recta tiene el cuadrito. Pon cada letra en su grupo.', { fondo: letras, alto: 196,
            slots: [{ x: 100, y: 168, w: 160, h: 40, n: 2, et: 'catetos', ey: -26 }, { x: 266, y: 168, w: 100, h: 40, et: 'hipotenusa', ey: -26 }],
            fichas: ['r', 'q', 'p'], meta: [['p', 'q'], 'r'], pista: 'Mira cuáles dos lados se juntan en el cuadrito.' },
            'p y q forman la esquina recta; r queda enfrente.')],
        ['Desde cero: cuadrado y raíz',
          xpMira('dibujo', 'Dos operaciones más antes de empezar: **elevar al cuadrado** y sacar **raíz cuadrada**.', { dib: cuadro, v: { n: 4, llena: 0, t: '', r: '' }, alto: 228 }, [
            ['Un cuadrado de lado 4 se llena con 4 filas de 4 cuadritos.', { llena: 4, t: 'lado 4' }],
            ['Son 16. Eso se escribe 4², y se lee cuatro al cuadrado: 4 por 4.', { r: '4² = 4 · 4 = 16' }],
            ['El 16 es su área: cuántos cuadritos caben adentro. El punto · quiere decir «por».', { t: 'área: 16 cuadritos' }],
            ['La raíz cuadrada va al revés: sabes el área y buscas el lado. Se escribe √.', { t: 'raíz: del área al lado', r: '√16 = 4' }],
            ['Con 36 cuadritos el lado es 6, porque 6 por 6 son 36.', { n: 6, llena: 6, t: 'área 36', r: '√36 = 6' }],
            ['Ojo: 6² no es 6 por 2, y √36 no es la mitad de 36.', { t: 'no es duplicar ni partir', r: '6² = 36' }],
          ], 'El cuadrado de un número es multiplicarlo por sí mismo; la raíz busca ese número.'),
          cas('Calcula.', [['$19^2$', '361'], ['$\\sqrt{121}$', '11']], ['361', '11', '38', '60.5', '110'],
            'En una multiplica el número por sí mismo; en la otra busca qué número por sí mismo da 121.', '$19 \\cdot 19 = 361$ y $11 \\cdot 11 = 121$.')],
      ],
      previo: {
        'Triángulos que conviene reconocer': [['Desde cero: diagonal y equilátero',
          xpMira('dibujo', 'Tres palabras que vienen ahora: **diagonal**, **equilátero** y **altura**.', { dib: palabras, v: { dg: 0, ang: 0, al: 0, mit: 0, borde: 0, t: '', r: '' }, alto: 224 }, [
            ['La diagonal de un cuadrado o de un rectángulo une dos esquinas opuestas.', { dg: 1, t: 'diagonal' }],
            ['Esa línea parte la figura en dos triángulos rectángulos.', { t: 'dos triángulos rectángulos' }],
            ['Un triángulo equilátero tiene tres lados iguales y tres ángulos de 60°.', { ang: 1, t: 'equilátero' }],
            ['Su altura es la línea que baja derecha desde una punta hasta la base.', { al: 1, t: 'la altura' }],
            ['La altura cae en el centro: parte la base en dos mitades iguales.', { mit: 1, t: 'media base a cada lado' }],
            ['El perímetro es la suma de los lados: todo lo que mide el borde.', { borde: 1, t: 'perímetro: el borde', r: 'lado + lado + lado' }],
          ], 'Diagonal: de esquina a esquina opuesta. La altura del equilátero parte la base en dos.'),
          cas('Dos triángulos equiláteros.', [['lado, si el borde mide 45', '15'], ['media base, si el lado es 14', '7']], ['15', '7', '28', '22.5', '135'],
            'Los tres lados son iguales; la altura parte la base en dos.', '$45 \\div 3 = 15$ y $14 \\div 2 = 7$.')]],
      },
      luego: {
        'Tres cuadrados': [['Paso a paso: buscar los catetos',
          xpMira('dibujo', 'A veces dan el cuadrado de la hipotenusa y hay que **encontrar los catetos**. Se busca en una lista.', { dib: lista, v: { ver: 0, a: 0, b: 0, no: 0, t: 'meta: suma 130', w: '', r: '' }, alto: 200 }, [
            ['Buscamos dos catetos mayores que 5, cuyos cuadrados sumen 130.', {}],
            ['Escribe los cuadrados: 1, 4, 9, 16, 25, 36 y así hasta pasar cerca de 130.', { ver: 1, t: 'los cuadrados' }],
            ['Toma uno grande, 121. Faltan 9, que es 3 por 3. Pero 3 no pasa de 5.', { a: 11, b: 3, no: 1, w: '121 + 9 = 130', r: '3 no sirve' }],
            ['Prueba con 100. Faltan 30, y 30 no está en la lista.', { a: 10, b: 0, w: '130 − 100 = 30', r: '30 no es cuadrado' }],
            ['Prueba con 81. Faltan 49, que sí está: es 7 por 7.', { a: 9, b: 7, no: 0, w: '81 + 49 = 130', r: '' }],
            ['Los catetos son 9 y 7: los dos pasan de 5 y sus cuadrados suman 130.', { r: 'catetos: 9 y 7' }],
          ], 'Resta cuadrados al total hasta que sobre otro cuadrado, y revisa la condición pedida.'),
          cas('Dos catetos mayores que 2: el cuadrado de la hipotenusa vale **157**.', [['cateto mayor', '11'], ['cateto menor', '6']], ['11', '6', '12', '5', '9', '8'],
            'Réstale a 157 un cuadrado de la lista y mira si lo que queda también está en ella.', '$157 - 121 = 36$, así que los catetos son 11 y 6.')]],
        'El lado que falta': [
          ['Paso a paso: la cometa y su hilo',
            xpMira('dibujo', 'Las escaleras, las cuerdas y las rampas esconden un **triángulo rectángulo**. Hay que verlo.', { dib: mastil, v: { dc: 0, dp: 0, alt: 0, t: '', r: '' }, alto: 232 }, [
              ['Una cometa vuela alta. Su hilo, bien tenso, baja hasta la mano de Sara.', { t: 'cometa, hilo y piso' }],
              ['La altura y el piso hacen esquina recta: son los catetos. El hilo es la hipotenusa.', { t: 'el hilo es la hipotenusa' }],
              ['El hilo mide 65 m y Sara está a 25 m del punto bajo la cometa. Falta un cateto.', { dc: 1, dp: 1, t: 'falta un cateto: se resta' }],
              ['65 por 65 son 4 225, y 25 por 25 son 625.', { r: '65² = 4 225 y 25² = 625' }],
              ['Se restan los cuadrados: 4 225 menos 625 son 3 600.', { r: '4 225 − 625 = 3 600' }],
              ['La raíz de 3 600 es 60 m. La altura es menor que el hilo, como debe ser.', { alt: 1, r: '√3 600 = 60' }],
            ], 'El lado inclinado es la hipotenusa. Para un cateto, resta los cuadrados y saca la raíz.'),
            cas('Una escalera de **51 dm** (decímetros) apoya su pie a **24 dm** de la pared. ¿A qué altura llega?', [['altura al cuadrado', '2 025'], ['altura en dm', '45']], ['2 025', '45', '27', '3 177', '75'],
              'La escalera es el lado largo: resta los cuadrados.', '$51^2 - 24^2 = 2601 - 576 = 2\\,025$ y $\\sqrt{2\\,025} = 45$.')],
          ['Paso a paso: dos triángulos seguidos',
            xpMira('dibujo', 'Algunos problemas piden **dos cuentas**: un triángulo entrega el dato que el otro necesita.', { dib: dos, v: { alt: 0, c2: 0, lar: 0, t: '', r: '' }, alto: 228 }, [
              ['De lo alto de una torre salen dos cuerdas tensas hasta el suelo.', { t: 'primera: 52, a 20 del pie' }],
              ['De la primera se sabe el largo y dónde toca el suelo: falta la altura.', { c2: 1, t: 'dos triángulos, una altura' }],
              ['52 al cuadrado menos 20 al cuadrado: 2 704 menos 400 son 2 304.', { r: '2 704 − 400 = 2 304' }],
              ['La raíz de 2 304 es 48. Esa altura sirve para los dos triángulos.', { alt: 1, r: '√2 304 = 48' }],
              ['La segunda llega a 55 del pie. Ahora falta la hipotenusa: se suma.', { t: 'segunda: se suma', r: '2 304 + 3 025 = 5 329' }],
              ['La raíz de 5 329 es 73: ese es el largo de la segunda cuerda.', { lar: 1, r: '√5 329 = 73' }],
            ], 'Primero halla el lado que comparten los dos triángulos; con él resuelve el segundo.'),
            cas('De una torre salen dos cuerdas. Una, de **85** m, llega al suelo a **13** m del pie; la otra llega a **63** m.', [['altura de la torre', '84'], ['segunda cuerda', '105']], ['84', '105', '72', '148', '98'],
              'Con el primero resta cuadrados; con el segundo, súmalos.', '$85^2 - 13^2 = 7056 = 84^2$ y $84^2 + 63^2 = 11\\,025 = 105^2$.')],
        ],
        'Triángulos que conviene reconocer': [
          ['Paso a paso: reconocer la familia',
            xpMira('dibujo', 'Si un triángulo rectángulo es un **3-4-5 agrandado**, el lado que falta sale sin raíces.', { dib: familia, v: { a: '4', b: '3', c: '5', t: 'el modelo', r: '' }, alto: 232 }, [
              ['Este es el modelo: catetos 3 y 4, hipotenusa 5.', {}],
              ['Ahora un triángulo con catetos 44 y 33. Divide los dos entre 11: quedan 4 y 3.', { a: '44', b: '33', c: '?', t: 'divide entre 11', r: '44 ÷ 11 = 4 y 33 ÷ 11 = 3' }],
              ['Falta el 5 del modelo. Se multiplica de vuelta: 5 por 11 son 55.', { c: '55', r: '5 · 11 = 55' }],
              ['Otro: hipotenusa 100 y cateto 60. Divide entre 20: quedan 5 y 3.', { a: '?', b: '60', c: '100', t: 'divide entre 20', r: '100 ÷ 20 = 5 y 60 ÷ 20 = 3' }],
              ['En el modelo falta el 4: 4 por 20 son 80.', { a: '80', r: '4 · 20 = 80' }],
              ['Cuidado: el 5 siempre le toca a la hipotenusa, que es el lado más largo.', { t: 'el 5 es la hipotenusa', r: '' }],
            ], 'Divide los lados conocidos por un mismo número; si salen del 3-4-5, multiplica el que falta.'),
            cas('Los dos triángulos son 3-4-5 agrandados.', [['catetos 39 y 52: hipotenusa', '65'], ['hip. 70 y cateto 42: el otro', '56']], ['65', '56', '91', '28', '80'],
              'Divide los dos lados conocidos por el mismo número y mira cuál del 3-4-5 falta.', 'Entre 13: $5 \\cdot 13 = 65$. Entre 14: $4 \\cdot 14 = 56$.')],
          ['Paso a paso: raíces que no son exactas',
            xpMira('dibujo', 'No toda raíz da un número entero. Aprendamos a **encerrarla** entre dos números.', { dib: raizD, v: { re: 0, med: 0, pt: 0, t: '', r: '' }, alto: 240 }, [
              ['La diagonal de un cuadrado de lado 7: 49 más 49 son 98. Mide √98.', { r: '7² + 7² = 98' }],
              ['Ningún entero multiplicado por sí mismo da 98. Hay que acercarse.', { r: '' }],
              ['9 por 9 son 81 y 10 por 10 son 100: la raíz está entre 9 y 10.', { re: 1, r: 'entre 9 y 10' }],
              ['Probamos la mitad: 9.5 por 9.5 son 90.25. Todavía falta.', { med: 1, r: 'falta todavía' }],
              ['98 está mucho más cerca de 100: la diagonal mide casi 10, unos 9.9.', { pt: 1, r: '√98 ≈ 9.9' }],
              ['El signo ≈ dice «aproximadamente». Atajo: diagonal ≈ lado por 1.41.', { r: '7 · 1.41 = 9.87' }],
            ], 'Encierra la raíz entre dos cuadrados conocidos y mira de cuál queda más cerca.'),
            cas('La diagonal de un cuadrado de lado **4** mide $\\sqrt{32}$. Enciérrala.', [['entero que está debajo', '5'], ['entero que está encima', '6'], ['marca más cercana, de medio en medio', '5.5']], ['5', '6', '5.5', '4', '8', '16'],
              'Multiplica cada candidato por sí mismo y compáralo con 32.', '$5^2 = 25$, $5.5^2 = 30.25$ y $6^2 = 36$: 32 queda más cerca de 30.25.')],
          ['Paso a paso: la altura del equilátero',
            xpMira('dibujo', 'La **altura** de un equilátero se saca con Pitágoras. Hagámoslo con lado 8.', { dib: equi, v: { h: 0, l: 0, m: 0, al: 0, raiz: 0, t: '', r: '' }, alto: 236 }, [
              ['Un equilátero de perímetro 24 tiene lados de 24 entre 3: miden 8.', { l: 1, t: 'perímetro 24', r: '24 ÷ 3 = 8' }],
              ['La altura parte la base en dos: cada mitad mide 4.', { h: 1, m: 1, r: '8 ÷ 2 = 4' }],
              ['Queda un triángulo rectángulo: hipotenusa 8 y un cateto 4.', { al: 1, t: 'medio equilátero', r: '' }],
              ['La altura al cuadrado es 64 menos 16, o sea 48.', { r: '8² − 4² = 48' }],
              ['48 es 16 por 3, y la raíz de 16 es 4: queda 4√3, o sea 4 por √3.', { raiz: 1, r: '√48 = √16 · √3 = 4√3' }],
              ['Siempre pasa: la altura es la media base por √3.', { t: 'altura = media base · √3', r: '4√3 ≈ 6.9' }],
            ], 'Lado entre 2 es la media base; la altura es esa media base por $\\sqrt{3}$.'),
            cas('Un equilátero tiene **perímetro 30**.', [['lado', '10'], ['media base', '5'], ['altura', '5√3']], ['10', '5', '5√3', '10√3', '15', '5√2'],
              'Reparte el borde en tres, parte un lado en dos y usa la regla de la altura.', '$30 \\div 3 = 10$, la mitad es 5 y la altura, $\\sqrt{100 - 25} = 5\\sqrt3$.')],
          ['Paso a paso: distancias en la cuadrícula',
            xpMira('dibujo', 'En una cuadrícula, la distancia **en línea recta** entre dos puntos es una hipotenusa.', { dib: cuadricula, v: { cat: 0, rec: 0, med: 0, t: '', r: '' }, alto: 220 }, [
              ['Queremos la distancia derecha de A a B, no el camino por las líneas.', { rec: 1, t: 'de A a B' }],
              ['De A a B se avanza 4 cuadros a la derecha y 3 hacia arriba: son los catetos.', { cat: 1, t: 'los catetos se cuentan' }],
              ['16 más 9 son 25, y la raíz de 25 es 5.', { r: '4² + 3² = 25' }],
              ['B está a distancia 5 de A.', { med: 1, r: '√25 = 5' }],
              ['No es 7: ir por las líneas es más largo que ir derecho.', { t: '7 es el camino con esquina', r: '5 es la línea recta' }],
              ['Al revés: busca dos cuadrados que sumen el cuadrado de la distancia.', { t: 'al revés: descompón', r: '' }],
            ], 'Cuenta cuánto avanzas a un lado y cuánto subes: esos son los catetos de la distancia.'),
            xpHaz('rejilla', 'Toca **todas** las casillas cuya distancia a A, al cuadrado, sea **20**. Cuenta pasos a la derecha y hacia arriba.',
              { f: 5, c: 6, filas: ['4', '3', '2', '1', '0'], cols: ['0', '1', '2', '3', '4', '5'], izq: 40, cw: 44, ch: 36, estados: 2, rot: ['', 'B'], celda: i => (i === 24 ? 'A' : ''), meta: [2, 16], pie: 'filas: suben, columnas: derecha',
                lleno: c => c.filter(x => x === 1).length >= 2, pista: 'Busca dos cuadrados que sumen 20; luego cámbiales el orden.', dice: c => `Marcaste ${c.filter(x => x === 1).length}. Otro toque quita la marca.` },
              '$4^2 + 2^2 = 20$: sirven 4 a la derecha y 2 arriba, o 2 a la derecha y 4 arriba.')],
          ['Repaso: ¿se suma o se resta?',
            xpMira('dibujo', 'Antes de calcular, una pregunta: ¿falta la **hipotenusa** o un **cateto**?', { dib: sumaResta, v: { p: 1, s: 0, t: '¿qué falta?', r: '' }, alto: 220 }, [
              ['Aquí se conocen los dos catetos, 20 y 99. Falta la hipotenusa: se suma.', { p: 1, t: 'falta la hipotenusa' }],
              ['400 más 9 801 son 10 201.', { r: '20² + 99² = 10 201' }],
              ['La raíz de 10 201 es 101.', { s: 1, r: '√10 201 = 101' }],
              ['Ahora hipotenusa 89 y cateto 39. Falta un cateto: se resta.', { p: 2, s: 0, t: 'falta un cateto', r: '' }],
              ['7 921 menos 1 521 son 6 400.', { r: '89² − 39² = 6 400' }],
              ['Para la raíz, prueba números redondos: 80 por 80 son 6 400.', { s: 1, r: '√6 400 = 80' }],
            ], 'Falta la hipotenusa: suma cuadrados. Falta un cateto: resta. Y al final, la raíz.'),
            cas('Decide si sumas o restas.', [['catetos 13 y 84: hipotenusa', '85'], ['hip. 97 y cateto 65: el otro', '72']], ['85', '72', '97', '32', '162'],
              'La hipotenusa siempre es la más larga; mira cuál de los lados te piden.', '$13^2 + 84^2 = 7225 = 85^2$ y $97^2 - 65^2 = 5184 = 72^2$.')],
          ['Paso a paso: la altura escondida',
            xpMira('dibujo', 'A veces el triángulo rectángulo está **dentro** de otro. Un isósceles esconde dos.', { dib: isos, v: { lado: 0, base: 0, med: 0, al: 0, num: 0, sab: 0, t: '', r: '' }, alto: 236 }, [
              ['Isósceles quiere decir con dos lados iguales. Aquí miden 65, y la base, 32.', { lado: 1, base: 1, t: 'lados 65, 65 y base 32' }],
              ['El área de un triángulo es base por altura, partido en dos. Falta la altura.', { num: 1, al: 1, t: 'falta la altura' }],
              ['La altura cae en la mitad de la base: quedan 16 a cada lado.', { med: 1, r: '32 ÷ 2 = 16' }],
              ['El lado de 65 queda frente a la esquina recta: es hipotenusa. Se resta.', { r: '4 225 − 256 = 3 969' }],
              ['La raíz de 3 969 es 63: esa es la altura, más corta que el lado.', { sab: 1, r: '√3 969 = 63' }],
              ['Área: 32 por 63, entre 2, son 1 008.', { t: 'área', r: '32 · 63 ÷ 2 = 1 008' }],
            ], 'En un isósceles, la altura parte la base en dos y forma un rectángulo con el lado como hipotenusa.'),
            cas('Un isósceles tiene dos lados de **29** y base de **40**.', [['media base', '20'], ['altura', '21'], ['área', '420']], ['20', '21', '420', '840', '35', '40'],
              'Parte la base, resta cuadrados y al final base por altura entre dos.', '$29^2 - 20^2 = 441 = 21^2$ y $40 \\cdot 21 \\div 2 = 420$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** que más se repiten con Pitágoras.', { dib: err2, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: restar o sumar los lados. Pitágoras trabaja con sus cuadrados.', { f1: 1 }],
              ['Error 2: sumar cuando falta un cateto. Para un lado corto se resta.', { f2: 1 }],
              ['Error 3: en un isósceles, usar la base entera. La altura la parte en dos.', { f3: 1 }],
              ['Error 4: parar a medio camino. Quizá piden dos piezas, un borde o un área.', { f4: 1 }],
              ['Prueba rápida: la hipotenusa debe salir más larga que cada cateto.', { t: 'la hipotenusa siempre es mayor' }],
            ], 'Cuadrados antes que lados, resta si falta un cateto y responde justo lo que piden.'),
            cas('Un techo lleva **dos vigas** iguales. Cada una es la hipotenusa de un triángulo de catetos 20 y 48.', [['una viga', '52'], ['las dos vigas', '104']], ['52', '104', '68', '136', '44'],
              'Primero una viga con sus cuadrados; después cuenta cuántas son.', '$20^2 + 48^2 = 2704 = 52^2$ y $2 \\cdot 52 = 104$.')],
        ],
      },
      practica: {
        'Paso a paso: buscar los catetos': ['cuadrado-catetos'],
        'Paso a paso: la cometa y su hilo': ['cateto-falta'],
        'Paso a paso: dos triángulos seguidos': ['dos-pasos'],
        'Paso a paso: reconocer la familia': ['lados-familia'],
        'Paso a paso: raíces que no son exactas': ['diagonal-cuadrado'],
        'Paso a paso: la altura del equilátero': ['equilatero-partes'],
        'Paso a paso: distancias en la cuadrícula': ['a-diez-pasos'],
        'Repaso: ¿se suma o se resta?': ['lanza-cuerda'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Catetos e hipotenusa, cuadrados y raíces, familias de triángulos y la altura escondida.',
    });
    // En «El lado que falta» el dibujo casi no cambiaba: al dar las áreas, se rotulan los cuadrados de los lados conocidos.
    mueve('pu-ge-2', 'El lado que falta', 1, { lc: '29² = 841', lb: '21² = 441' });
    // Al restar los lados, los rótulos vuelven a ser los lados.
    mueve('pu-ge-2', 'El lado que falta', 4, { lc: '29', lb: '21' });
  }

  // ================================================================================================ pu-ge-3 · semejanza
  {
    const razon = (v, K) => {
      const n = N(v.cortes);
      let h = tit(v, K) + K.r(40, 50, 60, 24, 'fa', 5) + K.t(30, 67, '3', 's', 'end') + K.r(40, 108, 240 * v.largo, 24, 'fg', 5) + K.t(30, 125, '12', 's', 'end');
      for (let i = 1; i < n; i++) h += K.l(40 + 60 * i, 104, 40 + 60 * i, 136, 'gr');
      return h + K.f(v.dif, K.pl([[100, 100], [100, 92], [280, 92], [280, 100]], 'lf') + K.t(190, 84, '9 más', 's tf')) + pie(v, K, 172);
    };
    const medidas = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.l(95, 100, 245, 100, 'la gr') + K.l(95, 92, 95, 108) + K.l(245, 92, 245, 108) + K.t(170, 126, 'largo: 5 cm', 's');
      if (p === 2) { for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) h += K.r(97 + i * 30, 60 + j * 30, 28, 28, 'fa', 3); h += K.t(170, 142, '5', 's') + K.t(83, 95, '2', 's') + K.f(v.borde, K.pl([[95, 58], [247, 58], [247, 120], [95, 120], [95, 58]], 'lg gr')); }
      if (p === 3) h += XPK.caja([150, 170], 24, 5, 2, 3, 'fa');
      return h + pie(v, K, 196);
    };
    // Afiche de 5 × 2 ampliado a 17.5 × 7.
    const afiche = (v, K) => {
      const w = 5 + 12.5 * v.k, h = 2 + 5 * v.k;
      return tit(v, K) + K.r(24, 44, 60, 24, 'fa', 2) + K.t(54, 84, '5', 's') + K.t(96, 61, '2', 's')
        + K.r(110, 104, w * 12, h * 12, 'fg', 2) + K.t(110 + w * 6, 104 + h * 12 + 17, v.w || '?', 's tg') + K.t(100, 108 + h * 6, v.h || '?', 's tg', 'end') + pie(v, K, 232);
    };
    // Niño de 1.2 con sombra de 1.6 y edificio con sombra de 12 (misma escala: 14 px por metro).
    const sombra = (v, K) => {
      const U = 14, V = [40, 180], E = [120, 180];
      return tit(v, K) + K.l(16, 180, 324, 180, 'lm') + K.l(V[0], 180, V[0], 180 - 1.2 * U, 'gr') + K.l(V[0], 180 - 1.2 * U, V[0] + 1.6 * U, 180, 'lg gr')
        + K.t(V[0] - 6, 156, '1.2', 's', 'end') + K.t(V[0] + 11, 198, '1.6', 's tg')
        + K.l(E[0], 180, E[0], 54, 'gr') + K.f(v.ray, K.l(E[0], 54, E[0] + 12 * U, 180, 'lg gr d')) + K.t(E[0] + 6 * U, 198, '12', 's tg') + K.t(E[0] - 8, 122, v.alt > 0.5 ? '9' : '?', 'b ta', 'end') + pie(v, K, 224);
    };
    // Tres paralelas: a la izquierda 5 y 8; a la derecha 10 y 16.
    const tales = (v, K) => {
      const Y = [44, 44 + 140 * 5 / 13, 184], Iz = y => 30 + (y - 44) * 0.14, De = y => 76 + (y - 44) * 1.755;
      let h = tit(v, K) + Y.map(y => K.l(16, y, 324, y, 'lm')).join('') + K.l(Iz(30), 30, Iz(196), 196, 'la gr') + K.l(De(34), 34, De(190), 190, 'lg gr');
      const m = [(Y[0] + Y[1]) / 2, (Y[1] + Y[2]) / 2];
      h += K.f(v.iz, K.t(Iz(m[0]) + 14, m[0] + 5, '5', 'b ta') + K.t(Iz(m[1]) + 16, m[1] + 5, '8', 'b ta'));
      h += K.f(v.de, K.t(De(m[0]) + 16, m[0] - 2, '10', 'b tg', 'start') + K.t(De(m[1]) + 16, m[1] - 2, v.res > 0.5 ? '16' : '?', 'b tg', 'start'));
      return h + pie(v, K, 222);
    };
    // Un camino de 9 cm en un mapa 1 : 30 000.
    const mapa = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K) + K.r(40, 30, 260, 62, 'fn', 8) + K.l(80, 70, 260, 70, 'lg gr') + K.c(80, 70, 5, 'fk') + K.c(260, 70, 5, 'fk') + K.t(170, 58, '9 cm en el mapa', 's tg') + K.t(170, 86, '1 : 30 000', 's tm');
      if (p >= 1) h += K.r(100, 98, 140, 26, 'fa', 7) + K.t(170, 116, '270 000 cm', 's');
      if (p >= 2) h += K.ar(170, 126, 170, 136, 'lm') + K.r(100, 138, 140, 26, 'fg', 7) + K.t(170, 156, '2 700 m', 's') + K.t(252, 134, '÷ 100', 's ta', 'start');
      if (p >= 3) h += K.ar(170, 166, 170, 176, 'lm') + K.r(100, 178, 140, 26, 'fo', 7) + K.t(170, 196, '2.7 km', 's') + K.t(252, 174, '÷ 1 000', 's ta', 'start');
      return h + pie(v, K, 226);
    };
    // Un tapete cuadrado que crece 7 veces el lado.
    const tapete = (v, K) => {
      const n = N(v.n), u = 18;
      let h = tit(v, K) + K.r(30, 160 - u, u, u, 'fa', 0) + K.t(40, 180, '1', 's');
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(130 + i * u, 160 - (j + 1) * u, u, u, 'fg', 0);
      return h + K.f(v.lado, K.t(130 + n * u / 2, 180, '7', 'b tg')) + K.f(v.area, K.t(300, 96, '49', 'b ta')) + pie(v, K, 206);
    };
    // Cubo copiado con la arista 7 veces más larga.
    const cubo = (v, K) => {
      const p = N(v.p), o = [200, 180], u = 11;
      let h = tit(v, K) + XPK.caja([48, 180], u, 1, 1, 1, 'fa') + XPK.caja(o, u, 7, 7, 7, p === 3 ? 'fo' : 'fn', p === 3);
      if (p === 1) h += K.l(...K.iso(o, u, 0, 0, 0), ...K.iso(o, u, 7, 0, 0), 'lf gr') + K.l(...K.iso([48, 180], u, 0, 0, 0), ...K.iso([48, 180], u, 1, 0, 0), 'lf gr');
      if (p === 2) h += K.p([K.iso(o, u, 0, 0, 0), K.iso(o, u, 7, 0, 0), K.iso(o, u, 7, 0, 7), K.iso(o, u, 0, 0, 7)], 'ff') + K.p([K.iso([48, 180], u, 0, 0, 0), K.iso([48, 180], u, 1, 0, 0), K.iso([48, 180], u, 1, 0, 1), K.iso([48, 180], u, 0, 0, 1)], 'ff');
      return h + pie(v, K, 214);
    };
    // 21 × 15 achicado a la novena parte.
    const achica = (v, K) => {
      const u = 8, x = 86, y = 40;
      let h = tit(v, K) + K.r(x, y, 21 * u, 15 * u, 'fn', 0);
      for (let i = 1; i < 3; i++) h += K.f(v.corte, K.l(x + 7 * i * u, y, x + 7 * i * u, y + 15 * u, 'lm d') + K.l(x, y + 5 * i * u, x + 21 * u, y + 5 * i * u, 'lm d'));
      h += K.f(v.uno, K.r(x, y + 10 * u, 7 * u, 5 * u, 'fo', 0));
      return h + K.t(x + 21 * u / 2, y + 15 * u + 17, '21', 's') + K.t(x - 8, y + 15 * u / 2, '15', 's', 'end') + K.f(v.med, K.t(x + 28, y + 12.5 * u + 5, '7 × 5', 's')) + pie(v, K, 206);
    };
    const repaso = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.r(60, 70, 7 * 12, 56, 'fn', 0) + K.t(102, 146, '7 cm', 's') + K.t(102, 62, 'plano', 's tm') + K.ar(166, 98, 200, 98, 'la') + K.t(260, 103, v.s > 0.5 ? '28 m' : '? m', 'b ta') + K.t(260, 62, 'real', 's tm') + K.t(183, 86, '1 : 400', 's tm');
      if (p === 2) h += K.r(40, 130, 4 * 6, 9 * 6, 'fa', 0) + K.t(52, 202, '4', 's') + K.t(30, 162, '9', 's', 'end') + K.r(210, 40, 12 * 6, 27 * 6, 'fg', 0) + K.t(246, 218, '12', 's') + K.t(292, 125, v.s > 0.5 ? '27' : '?', 'b tg', 'start');
      if (p === 3) h += K.l(12, 180, 336, 180, 'lm') + K.l(30, 180, 30, 170, 'gr') + K.l(30, 170, 70, 180, 'lg gr') + K.t(22, 170, '1', 's', 'end') + K.t(50, 198, '4', 's') + K.l(90, 180, 90, 120, 'gr') + K.l(90, 120, 330, 180, 'lg gr') + K.t(210, 198, '24', 's') + K.t(82, 146, v.s > 0.5 ? '6' : '?', 'b ta', 'end');
      return h + pie(v, K, 234);
    };
    const err3 = errores([['sumar lo mismo', 'multiplicar'], ['área: factor una vez', 'área: factor dos veces'], ['borde: factor dos veces', 'borde: factor una vez'], ['área del plano · 500', 'primero cada largo']]);

    xpDetalla('pu-ge-3', {
      antes: [
        ['Desde cero: comparar tamaños',
          xpMira('dibujo', 'Empecemos desde cero. ¿De cuántas formas se **comparan** dos tamaños?', { dib: razon, v: { largo: 1, cortes: 1, dif: 0, t: '', r: '' }, alto: 180 }, [
            ['Una cinta mide 3 centímetros y otra, 12. ¿Cómo las comparamos?', { t: '3 cm y 12 cm' }],
            ['Restando: la grande tiene 9 centímetros más.', { dif: 1, t: 'restar: cuánto más', r: '12 − 3 = 9' }],
            ['Dividiendo: 12 entre 3 es 4. La grande es 4 veces la pequeña.', { dif: 0, cortes: 4, t: 'dividir: cuántas veces', r: '12 ÷ 3 = 4' }],
            ['Esa comparación por división se llama razón: la razón de 12 a 3 es 4.', { t: 'la razón' }],
            ['Multiplicar por 4 convierte la corta en la larga. El punto · quiere decir «por».', { r: '3 · 4 = 12' }],
            ['Dividir entre 4 hace el camino de regreso, de la larga a la corta.', { r: '12 ÷ 4 = 3' }],
          ], 'La razón dice cuántas veces es un tamaño respecto de otro: se halla dividiendo.'),
          cas('Una cuerda de 4 se cambia por una de 14.', [['veces que creció', '3.5'], ['una de 6 crecida igual', '21']], ['3.5', '21', '10', '16', '9.5'],
            'Divide la nueva entre la vieja y multiplica por ese número, no le sumes.', '$14 \\div 4 = 3.5$ y $6 \\cdot 3.5 = 21$.')],
        ['Desde cero: largo, área y volumen',
          xpMira('dibujo', 'Hay tres clases de medidas: **largo**, **área** y **volumen**. No crecen igual.', { dib: medidas, v: { p: 1, borde: 0, t: 'una línea', r: '' }, alto: 204 }, [
            ['El largo mide una línea. Se usa el centímetro, cm, o el metro, m.', { p: 1 }],
            ['El área es la superficie que se cubre. Se cuenta en cuadritos.', { p: 2, t: 'una superficie' }],
            ['Este rectángulo de 5 por 2 tiene 10 cuadritos: largo por ancho.', { r: 'área: 5 · 2 = 10' }],
            ['Su perímetro es la vuelta por el borde: 5 más 2, más 5, más 2, que son 14.', { borde: 1, r: 'perímetro: 14' }],
            ['El volumen es el espacio que se llena. Se cuenta en cubitos.', { p: 3, borde: 0, t: 'un cuerpo', r: '' }],
            ['Esta caja de 5, 2 y 3 guarda tres capas de 10: 30 cubitos.', { r: 'volumen: 5 · 2 · 3 = 30' }],
          ], 'Largo: una línea. Área: cuadritos que cubren. Volumen: cubitos que llenan.'),
          cas('Un rectángulo mide **7 por 4**.', [['perímetro', '22'], ['área', '28'], ['cubitos si tiene 2 capas', '56']], ['22', '28', '56', '11', '14'],
            'El borde suma los cuatro lados; el área multiplica dos; cada capa repite el área.', '$7 + 4 + 7 + 4 = 22$, $7 \\cdot 4 = 28$ y $28 \\cdot 2 = 56$.')],
      ],
      luego: {
        'La misma forma': [['Paso a paso: el factor y la copia',
          xpMira('dibujo', 'Para ampliar sin deformar se busca un solo número: el **factor**.', { dib: afiche, v: { k: 0, w: '5', h: '2', t: '', r: '' }, alto: 238 }, [
            ['Un afiche de 5 de ancho y 2 de alto se va a ampliar.', { t: 'el original' }],
            ['La copia debe quedar de 7 de alto. Falta saber el ancho.', { k: 1, w: '?', h: '7', t: 'alto nuevo: 7' }],
            ['Compara lados que se corresponden: alto con alto. 7 entre 2 es 3.5.', { r: '7 ÷ 2 = 3.5' }],
            ['Ese 3.5 es el factor: todos los largos se multiplican por él.', { t: 'factor 3.5' }],
            ['El ancho nuevo es 5 por 3.5, que son 17.5.', { w: '17.5', r: '5 · 3.5 = 17.5' }],
            ['Error típico: el alto creció 5, así que sumar 5 al ancho. Eso deforma.', { r: 'no se suma: se multiplica' }],
          ], 'Factor = medida nueva entre la medida vieja del mismo lado; con él se multiplican los demás.'),
          cas('Una tarjeta de **12 de ancho y 8 de alto** se amplía, sin deformarse, hasta **14 de alto**.', [['factor', '1.75'], ['ancho de la copia', '21']], ['1.75', '21', '18', '6', '3'],
            'Compara los dos altos dividiendo y usa ese número con el ancho.', 'El factor es $14 \\div 8 = 1.75$ y el ancho, $12 \\cdot 1.75 = 21$.')]],
        'Sombras y Tales': [
          ['Paso a paso: la altura con la sombra',
            xpMira('dibujo', 'Con dos **sombras** se mide un edificio sin subirse a él.', { dib: sombra, v: { ray: 0, alt: 0, t: '', r: '' }, alto: 230 }, [
              ['Un niño de 1.2 m de estatura da 1.6 m de sombra.', { t: 'el niño' }],
              ['A la misma hora, un edificio da 12 m de sombra. El sol llega igual de inclinado.', { ray: 1, t: 'misma hora, misma forma' }],
              ['Compara sombra con sombra: 12 entre 1.6 son 7.5.', { r: '12 ÷ 1.6 = 7.5' }],
              ['La sombra del edificio es 7.5 veces la del niño.', { t: 'factor 7.5' }],
              ['Entonces su altura también: 1.2 por 7.5 son 9 m.', { alt: 1, r: '1.2 · 7.5 = 9' }],
              ['Revisa: en los dos, la sombra es más larga que la altura. Tiene sentido.', { r: '9 m de alto, 12 m de sombra' }],
            ], 'El factor sale de las dos sombras y se aplica a la altura conocida.'),
            cas('Un bastón de **0.8 m** da **1.4 m** de sombra; un árbol, **7 m** de sombra.', [['veces que crece la sombra', '5'], ['altura del árbol (m)', '4']], ['5', '4', '6.4', '5.6', '8.75'],
              'Primero compara las sombras; luego aplica ese número a la altura del bastón.', '$7 \\div 1.4 = 5$ y $0.8 \\cdot 5 = 4$ metros.')],
          ['Paso a paso: tres paralelas',
            xpMira('dibujo', 'El teorema de **Tales**, despacio: tres paralelas cortan dos rectas en trozos proporcionales.', { dib: tales, v: { iz: 0, de: 0, res: 0, t: '', r: '' }, alto: 228 }, [
              ['Tres rectas paralelas cortan a otras dos. En cada una quedan dos trozos.', { t: 'dos trozos en cada recta' }],
              ['En la recta izquierda los trozos miden 5 y 8.', { iz: 1, t: 'izquierda: 5 y 8' }],
              ['En la derecha, el trozo de arriba mide 10. Falta el de abajo.', { de: 1, t: 'derecha: 10 y ?' }],
              ['Compara los trozos que están entre las mismas paralelas: 10 es 2 veces 5.', { r: '10 ÷ 5 = 2' }],
              ['Toda la derecha va al doble: el trozo que falta es 2 por 8, o sea 16.', { res: 1, r: '8 · 2 = 16' }],
              ['Nunca se suma la diferencia: 8 más 5 daría 13, y es falso.', { r: '5 es a 8 como 10 es a 16' }],
            ], 'Entre las mismas paralelas, los trozos de una recta y de la otra tienen siempre el mismo factor.'),
            cas('Tres paralelas. Izquierda: trozos **8** y **14**. Derecha: el primero mide **12**.', [['factor de izquierda a derecha', '1.5'], ['trozo que falta', '21']], ['1.5', '21', '18', '4', '2'],
              'Compara los primeros trozos y usa el mismo número con los segundos.', '$12 \\div 8 = 1.5$ y $14 \\cdot 1.5 = 21$.')],
          ['Paso a paso: escalas y unidades',
            xpMira('dibujo', 'Un mapa es una copia semejante muy pequeña. Su factor se llama **escala**.', { dib: mapa, v: { p: 0, t: '', r: '' }, alto: 232 }, [
              ['1 : 30 000 se lee «uno a treinta mil»: 1 cm del mapa son 30 000 cm de verdad.', { t: 'la escala' }],
              ['Un camino de 9 cm en el mapa mide 9 por 30 000: son 270 000 cm.', { p: 1, r: '9 · 30 000' }],
              ['Cambiamos de unidad. Como 100 cm hacen 1 m, son 2 700 m.', { p: 2, r: '100 cm = 1 m' }],
              ['Y como 1 000 m hacen 1 kilómetro, km, son 2.7 km.', { p: 3, r: '1 000 m = 1 km' }],
              ['Al pasar a una unidad más grande se divide: caben menos veces.', { t: 'unidad grande: se divide', r: '' }],
              ['Atajo: 1 cm vale 300 m, y 9 cm valen 9 veces eso.', { r: '9 · 300 m = 2 700 m' }],
            ], 'Multiplica por la escala para tener centímetros reales; luego divide: entre 100 a metros, entre 1 000 a km.'),
            cas('Escala **1 : 5 000**. En el plano, una calle mide **12 cm**.', [['centímetros reales', '60 000'], ['metros', '600'], ['kilómetros', '0.6']], ['60 000', '600', '0.6', '6', '5 012', '6 000'],
              'Multiplica primero; después cambia de unidad en dos pasos.', '$12 \\cdot 5000 = 60\\,000$ cm, que son 600 m, o sea 0.6 km.')],
        ],
        'Largo, área y volumen': [
          ['Paso a paso: del área al factor',
            xpMira('dibujo', 'Ahora al revés: sabemos cuánto creció el **área** y buscamos cuánto creció el lado.', { dib: tapete, v: { n: 1, lado: 0, area: 0, t: '', r: '' }, alto: 212 }, [
              ['Un tapete cuadrado ahora gasta 49 veces la tela de antes.', { area: 1, t: 'área: 49 veces' }],
              ['¿Cuántas veces creció su lado? El área crece a lo ancho y a lo alto.', { t: '¿y el lado?' }],
              ['Buscamos un número que multiplicado por sí mismo dé 49: la raíz, √49.', { r: 'factor · factor = 49' }],
              ['7 por 7 son 49: caben 7 filas de 7 tapetes pequeños.', { n: 7, r: '√49 = 7' }],
              ['El lado se multiplicó por 7.', { lado: 1, t: 'lado: 7 veces' }],
              ['No se parte el área entre 2: la mitad de 49 no dice nada del lado.', { r: 'raíz, no mitad' }],
            ], 'Si el área se multiplica por un número, el lado se multiplica por su raíz cuadrada.'),
            cas('Dos carteles cuadrados crecieron. ¿Por cuánto se multiplicó cada lado?', [['área por 81: lado por', '9'], ['área por 100: lado por', '10']], ['9', '10', '40.5', '50', '81'],
              'Busca el número que usado dos veces en una multiplicación dé el área.', '$9 \\cdot 9 = 81$ y $10 \\cdot 10 = 100$.')],
          ['Paso a paso: tres crecimientos',
            xpMira('dibujo', 'Un mismo cubo, tres preguntas distintas: **borde**, **cara** y **relleno**.', { dib: cubo, v: { p: 0, t: '', r: '' }, alto: 220 }, [
              ['Copiamos un cubo con la arista, que es cada borde, 7 veces más larga.', { t: 'arista por 7' }],
              ['Una cinta que va por un borde es un largo: se multiplica por 7. El signo × también dice «por».', { p: 1, t: 'cinta: un largo', r: '× 7' }],
              ['La pintura cubre una cara, que es área: por 7 y otra vez por 7.', { p: 2, t: 'pintura: un área', r: '7 · 7 = 49' }],
              ['La arena llena el cubo, que es volumen: por 7 tres veces.', { p: 3, t: 'arena: un volumen', r: '7 · 7 · 7 = 343' }],
              ['Eso se escribe 7³ y se lee siete al cubo.', { r: '7³ = 343' }],
              ['Antes de calcular pregunta: ¿es una línea, una superficie o un relleno?', { p: 0, t: '¿línea, superficie o relleno?', r: '' }],
            ], 'Con factor k, los largos van por k, las áreas por k dos veces y los volúmenes por k tres veces.'),
            cas('Una caja se copia con la arista **10 veces** más larga. ¿Por cuánto se multiplica cada gasto?', [['cinta por un borde', '× 10'], ['pintura', '× 100'], ['arena', '× 1 000']], ['× 10', '× 100', '× 1 000', '× 20', '× 30'],
              'Piensa cuántas direcciones tiene cada material: una, dos o tres.', 'Borde: 10. Cara: $10 \\cdot 10 = 100$. Relleno: $10 \\cdot 10 \\cdot 10 = 1000$.')],
          ['Paso a paso: achicar la copia',
            xpMira('dibujo', 'También se puede **achicar**: el factor es una fracción, un pedazo de 1.', { dib: achica, v: { corte: 0, uno: 0, med: 0, t: '', r: '' }, alto: 212 }, [
              ['Queremos una copia de la misma forma con la novena parte del área.', { t: 'la novena parte' }],
              ['La novena parte es repartir en 9 pedazos iguales y quedarse con uno.', { corte: 1, uno: 1, t: '9 pedazos iguales' }],
              ['Cada lado quedó partido en 3: la copia usa un tercio de cada lado.', { r: 'lados entre 3' }],
              ['Un tercio por un tercio es un noveno. Así sale el factor.', { r: '1/3 · 1/3 = 1/9' }],
              ['21 entre 3 son 7 y 15 entre 3 son 5: la copia mide 7 por 5.', { med: 1, r: '7 · 5 = 35' }],
              ['Si dividieras los lados entre 9, el área quedaría 81 veces más pequeña.', { r: '1/9 · 1/9 = 1/81' }],
            ], 'Para la novena parte del área, cada lado va entre 3: el número que usado dos veces da 9.'),
            cas('Una lámina de **48 por 32** se copia con la misma forma y **1/16** del área.', [['ancho de la copia', '12'], ['alto de la copia', '8']], ['12', '8', '3', '2', '16'],
              'Busca el número que usado dos veces dé 16 y reparte cada lado entre él.', 'Cada lado va entre 4: $48 \\div 4 = 12$ y $32 \\div 4 = 8$.')],
          ['Repaso: plano, copia y sombra',
            xpMira('dibujo', 'Tres situaciones distintas y la misma idea: hallar el **factor** y multiplicar.', { dib: repaso, v: { p: 1, s: 0, t: 'un plano', r: '' }, alto: 240 }, [
              ['Plano 1 : 400: cada centímetro son 400 cm, es decir, 4 metros.', { p: 1, r: '1 cm → 4 m' }],
              ['Una pared de 7 cm en ese plano mide 7 por 4: 28 metros.', { s: 1, r: '7 · 4 = 28' }],
              ['En una copia semejante, el lado de 4 pasa a 12: el factor es 3.', { p: 2, s: 0, t: 'una copia', r: '12 ÷ 4 = 3' }],
              ['Entonces el lado de 9 pasa a 27. Se multiplica, no se suma.', { s: 1, r: '9 · 3 = 27' }],
              ['Una estaca de 1 m da 4 m de sombra, y un muro da 24 m.', { p: 3, s: 0, t: 'dos sombras', r: '24 ÷ 4 = 6' }],
              ['La sombra del muro es 6 veces la otra: el muro mide 6 m.', { s: 1, r: '1 · 6 = 6' }],
            ], 'Plano, copia o sombra: divide dos medidas que se corresponden y multiplica la que falta.'),
            cas('Tres seguidas.', [['1 : 600, 8 cm: metros', '48'], ['6 pasa a 21; 10 pasa a', '35'], ['estaca 3, sombra 4; sombra 36', '27']], ['48', '35', '27', '25', '4 800', '17'],
              'En la primera cambia de centímetros a metros; en las otras halla antes el factor.', '$8 \\cdot 6 = 48$; $10 \\cdot 3.5 = 35$; $3 \\cdot 9 = 27$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **cuatro tropiezos** de la semejanza.', { dib: err3, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: sumar lo mismo a todos los lados. La forma se conserva multiplicando.', { f1: 1 }],
              ['Error 2: usar el factor una sola vez para el área. Va dos veces.', { f2: 1 }],
              ['Error 3: usarlo dos veces para el perímetro. El borde es un largo: va una vez.', { f3: 1 }],
              ['Error 4: multiplicar el área del plano por la escala. Convierte antes cada largo.', { f4: 1 }],
              ['Un patio de 3 por 3 cm, a 1 : 500, mide 15 por 15 m: son 225 metros cuadrados.', { t: '15 m · 15 m = 225 m²' }],
            ], 'Largos por el factor, áreas por el factor dos veces; en un plano, primero los largos.'),
            cas('Triángulos semejantes: el menor mide **4, 5 y 7**. En el mayor, el lado de 4 mide **14**.', [['factor', '3.5'], ['perímetro del mayor', '56']], ['3.5', '56', '196', '26', '10'],
              'El borde es un largo: piensa cuántas veces debe entrar el factor.', '$14 \\div 4 = 3.5$ y $(4 + 5 + 7) \\cdot 3.5 = 56$.')],
        ],
      },
      practica: {
        'Paso a paso: el factor y la copia': ['foto-fiel'],
        'Paso a paso: la altura con la sombra': ['sombra-poste'],
        'Paso a paso: tres paralelas': ['tales-corte'],
        'Paso a paso: escalas y unidades': ['escala-mapa'],
        'Paso a paso: del área al factor': ['papel-factor'],
        'Paso a paso: tres crecimientos': ['tres-crecimientos'],
        'Paso a paso: achicar la copia': ['achica-area'],
        'Repaso: plano, copia y sombra': ['lanza-escala'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Razón y factor, sombras, Tales, escalas, y cómo crecen el borde, el área y el volumen.',
    });
  }

  // ================================================================================================ pu-ge-4 · áreas
  {
    const borde = (v, K) => {
      const x = 80, y = 46, u = 30;
      let h = tit(v, K);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) h += K.f(v.rel, K.r(x + i * u + 2, y + j * u + 2, u - 4, u - 4, 'fa', 3));
      h += malla(K, x, y, 6, 4, u) + K.f(v.per, K.pl([[x, y], [x + 180, y], [x + 180, y + 120], [x, y + 120], [x, y]], 'lg gr'))
        + K.f(v.uno, K.r(x, y, u, u, 'fg', 0) + K.t(x - 8, y + 20, '1 cm²', 's tg', 'end'));
      return h + K.t(170, 184, '6', 's') + K.t(272, 111, '4', 's') + pie(v, K, 212);
    };
    // Paralelogramo, trapecio y rombo.
    const formas = (v, K) => {
      const k = N(v.k);
      let h = tit(v, K);
      if (k === 1) h += K.p([[60, 150], [220, 150], [270, 60], [110, 60]], 'fa') + K.f(v.b, K.l(60, 150, 220, 150, 'lg gr') + K.t(140, 170, 'base', 's tg')) + K.f(v.al, K.l(110, 60, 110, 150, 'lf gr') + esquina(K, [110, 150], [110, 60], [220, 150], 10) + K.t(120, 110, 'altura', 's tf', 'start'));
      if (k === 2) h += K.p([[50, 150], [290, 150], [220, 60], [110, 60]], 'fg') + K.t(170, 170, 'lado paralelo largo', 's') + K.t(165, 52, 'lado paralelo corto', 's');
      if (k === 3) h += K.p([[70, 108], [170, 48], [270, 108], [170, 168]], 'fo') + K.f(v.dg, K.l(70, 108, 270, 108, 'lm d') + K.l(170, 48, 170, 168, 'lm d') + esquina(K, [170, 108], [270, 108], [170, 48], 10));
      return h + pie(v, K, 198);
    };
    const igualar = (v, K) => {
      const u = 11, x = 80;
      return tit(v, K) + K.r(x, 30, 12 * u, 5 * u, 'fa', 0) + K.t(x - 8, 62, '5', 's', 'end') + K.t(x + 6 * u, 100, '12', 's') + K.t(x + 6 * u, 63, v.a || '', 'b')
        + K.f(v.tri, K.p([[x, 192], [x + 15 * u, 192], [x + 4 * u, 192 - 8 * u]], 'fg') + K.t(x + 7.5 * u, 209, '15', 's tg') + K.l(x + 4 * u, 192 - 8 * u, x + 4 * u, 192, 'lf d') + K.t(x + 4 * u + 6, 168, v.h || '?', 'b tf', 'start')) + pie(v, K, 234);
    };
    // Triángulo 5-12-13.
    const pit = (v, K) => {
      const a = [60, 150], b = [276, 150], c = [276, 60];
      return tit(v, K) + K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(168, 170, v.f > 0.5 ? '?' : '12', 'b') + K.t(288, 110, '5', 'b', 'start') + K.f(v.h, K.t(158, 90, '13', 'b tg')) + pie(v, K, 204);
    };
    // Marco de 15 y 13 que se inclina: altura h y corrimiento √(169 − h²).
    const marco = (v, K) => {
      const u = 10, x = 38, y = 190, hh = v.h * u, d = Math.sqrt(Math.max(0, 169 - v.h * v.h)) * u;
      const P = [[x, y], [x + 15 * u, y], [x + 15 * u + d, y - hh], [x + d, y - hh]];
      return tit(v, K) + K.p(P, 'fa') + K.t(x + 7.5 * u, y + 17, '15', 's') + K.t(x + d / 2 - 8, y - hh / 2, '13', 's', 'end')
        + K.f(v.al, K.l(x + d, y - hh, x + d, y, 'lf d') + K.t(x + d + 7, y - hh / 2 + 5, v.num > 0.5 ? '5' : '?', 'b tf', 'start')) + K.f(v.co, K.t(x + d / 2 + 6, y - 5, '12', 's tg')) + pie(v, K, 232);
    };
    // Rombo de diagonales 11 (acostada) y 6.
    const rombo = (v, K) => {
      const u = 22, cx = 170, cy = 112, a = 5.5 * u, b = 3 * u;
      return tit(v, K) + K.f(v.caja, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fc', 0)) + K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa')
        + K.l(cx - a, cy, cx + a, cy, 'lm d') + K.l(cx, cy - b, cx, cy + b, 'lm d') + K.t(cx - 14, cy - 18, '6', 'b', 'end') + K.t(cx + 34, cy + 17, v.d > 0.5 ? '11' : '?', 'b ta') + pie(v, K, 206);
    };
    // Trapecio de bases 13 y 7 y su rectángulo de base 10.
    const gemelo = (v, K) => {
      const u = 18, x = 53, y = 130;
      return tit(v, K) + K.p([[x, y], [x + 13 * u, y], [x + 10 * u, y - 4 * u], [x + 3 * u, y - 4 * u]], 'fa') + K.t(x + 6.5 * u, y + 17, '13', 's ta') + K.t(x + 6.5 * u, y - 4 * u - 8, '7', 's ta') + K.t(x - 6, y - 30, '4', 's', 'end')
        + K.f(v.rec, K.r(x + 1.5 * u, y - 4 * u, 10 * u, 4 * u, 'fg', 0) + K.t(x + 6.5 * u, y - 2 * u + 5, v.base > 0.5 ? '10' : '?', 'b tg')) + pie(v, K, 180);
    };
    const circulo = (v, K) => {
      const C = [170, 112], R = 70;
      return tit(v, K) + K.c(...C, R, 'fa') + K.c(...C, 4, 'fk') + K.f(v.r1, K.l(...C, ...K.at(...C, R, 50), 'lf gr') + K.t(214, 94, 'r', 'b tf'))
        + K.f(v.d, K.l(100, 112, 240, 112, 'lg gr') + K.t(134, 132, 'diámetro', 's tg')) + K.f(v.ci, K.arc(...C, R, 0, 359.99, 'lo gr') + K.t(252, 176, 'borde', 's to', 'start')) + pie(v, K, 212);
    };
    const fuente = (v, K) => {
      const C = [170, 112];
      return tit(v, K) + K.c(...C, 72, 'fa') + K.c(...C, 4, 'fk') + K.l(...C, ...K.at(...C, 72, 30), 'lf gr') + K.t(196, 80, v.r1 > 0.5 ? '9' : '?', 'b tf') + K.t(170, 144, 'área 81π', 'b') + pie(v, K, 212);
    };
    // Rueda de radio 1 (9 px) que avanza una vuelta cada 2π (56.5 px).
    const rueda = (v, K) => {
      const R = 9, P = 2 * Math.PI * R, x = 28 + v.n * P, g = -90 - v.n * 360;
      let h = tit(v, K) + K.l(10, 120, 330, 120, 'lm');
      for (let i = 0; i <= 5; i++) h += K.l(28 + i * P, 115, 28 + i * P, 127, 'lm') + K.f(v.n >= i - 0.05 ? 1 : 0.25, K.t(28 + i * P, 144, i ? `${2 * i}π` : '0', 's'));
      return h + K.c(x, 120 - R, R, 'fa') + K.l(x, 120 - R, ...K.at(x, 120 - R, R, g), 'lf gr') + K.t(170, 66, 'radio 1', 's tm') + pie(v, K, 184);
    };
    // Sector de radio 18 y 40°.
    const sector = (v, K) => {
      const C = [150, 118];
      return tit(v, K) + K.c(...C, 76, 'fn') + K.sec(...C, 76, 0, 40, 'fa') + K.f(v.arco, K.arc(...C, 76, 0, 40, 'lg gr') + K.t(240, 84, '4π', 'b tg', 'start')) + K.t(190, 136, '18', 's') + K.f(v.ang, K.t(196, 109, v.sab > 0.5 ? '40°' : '?', 'b ta'))
        + K.f(v.todo, K.t(70, 52, '36π', 'b')) + pie(v, K, 218);
    };
    // Mesa: rectángulo de 9 × 4 con medio círculo a la derecha.
    const mesa = (v, K) => {
      const x = 30, y = 50, W = 216, H = 96;
      return tit(v, K) + curva(`M${x} ${y} H${x + W} A48 48 0 0 1 ${x + W} ${y + H} H${x} Z`, 'xf fa') + K.l(x + W, y, x + W, y + H, 'lm d')
        + K.t(x + W / 2, y - 8, '9', 's') + K.t(x + W / 2, y + H + 17, '9', 's') + K.t(x - 8, y + H / 2 + 5, '4', 's', 'end')
        + K.f(v.rec, K.pl([[x + W, y], [x, y], [x, y + H], [x + W, y + H]], 'lg gr'))
        + K.f(v.cur, curva(`M${x + W} ${y} A48 48 0 0 1 ${x + W} ${y + H}`, 'xl lf gr') + K.t(x + W + 14, y + H / 2 + 5, '2π', 'b tf', 'start')) + pie(v, K, 196);
    };
    // Cuadrado de lado 4 con medios círculos en tres lados.
    const tresC = (v, K) => {
      const x = 126, y = 80, S = 88;
      return tit(v, K) + curva(`M${x} ${y + S} A44 44 0 0 1 ${x} ${y} A44 44 0 0 1 ${x + S} ${y} A44 44 0 0 1 ${x + S} ${y + S} Z`, 'xf fa') + K.pl([[x, y + S], [x, y], [x + S, y], [x + S, y + S]], 'lm d')
        + K.t(x + S / 2, y + S + 17, '4', 'b') + K.f(v.c1, K.t(x + S / 2, y - 4, '2π', 'b tg') + K.t(x - 12, y + S / 2 + 5, '2π', 'b tg') + K.t(x + S + 12, y + S / 2 + 5, '2π', 'b tg')) + pie(v, K, 214);
    };
    const err4 = errores([['radio por diámetro', 'mirar cuál dan'], ['altura: lado inclinado', 'altura: línea derecha'], ['sumar lados de adentro', 'solo el borde de fuera'], ['vuelta de 180°', 'vuelta de 360°'], ['olvidar la mitad', 'triángulo: entre 2']]);

    xpDetalla('pu-ge-4', {
      antes: [
        ['Desde cero: área y borde',
          xpMira('dibujo', 'Empecemos desde cero. Una figura plana se puede medir de dos formas: **por el borde** o **por dentro**.', { dib: borde, v: { rel: 0, per: 0, uno: 0, t: '', r: '' }, alto: 218 }, [
            ['El perímetro es lo que se camina por el borde de la figura: es un largo.', { per: 1, t: 'perímetro: el borde' }],
            ['El área es lo que ocupa por dentro. Se cuenta en cuadritos.', { per: 0, rel: 1, t: 'área: lo de adentro' }],
            ['Un cuadrito de 1 centímetro de lado es un centímetro cuadrado: 1 cm².', { uno: 1, t: 'la unidad de área' }],
            ['Aquí hay 4 filas de 6 cuadritos. El punto · quiere decir «por».', { uno: 0, r: '6 · 4 = 24 cm²' }],
            ['El borde mide 6 más 4, más 6, más 4: son 20 centímetros.', { per: 1, t: 'perímetro', r: '6 + 4 + 6 + 4 = 20 cm' }],
          ], 'Perímetro: suma de los lados. Área: cuadritos que caben; en un rectángulo, base por altura.'),
          cas('Un rectángulo mide **9 por 7**.', [['área', '63'], ['perímetro', '32']], ['63', '32', '16', '81', '49'],
            'Para dentro multiplica; para el borde suma los cuatro lados.', '$9 \\cdot 7 = 63$ y $9 + 7 + 9 + 7 = 32$.')],
        ['Desde cero: base, altura y figuras',
          xpMira('dibujo', 'Antes de las fórmulas, los **nombres**: base, altura y tres figuras que vas a usar.', { dib: formas, v: { k: 1, b: 0, al: 0, dg: 0, t: '', r: '' }, alto: 204 }, [
            ['La base es el lado sobre el que se apoya la figura.', { b: 1, t: 'la base' }],
            ['La altura se mide derecho desde la base hasta arriba, haciendo esquina recta.', { al: 1, t: 'la altura' }],
            ['Esta figura es un paralelogramo: sus lados de enfrente son paralelos, nunca se cruzan.', { t: 'paralelogramo' }],
            ['El lado inclinado es más largo que la altura: no los confundas.', { t: 'lado inclinado ≠ altura', r: 'el signo ≠ dice «distinto»' }],
            ['El trapecio tiene dos lados paralelos de distinto largo, llamados bases.', { k: 2, t: 'trapecio', r: '' }],
            ['El rombo tiene cuatro lados iguales. Sus diagonales unen las puntas opuestas.', { k: 3, dg: 1, t: 'rombo y sus diagonales' }],
          ], 'Altura: la línea derecha desde la base. Paralelogramo, trapecio y rombo tienen sus propias medidas.'),
          xpHaz('fichas', 'Ponle su nombre a cada figura.', { alto: 184,
            fondo: K => K.p([[22, 79], [52, 34], [82, 79], [52, 124]], 'fn') + K.p([[134, 100], [222, 100], [198, 46], [158, 46]], 'fn') + K.p([[244, 100], [310, 100], [330, 46], [264, 46]], 'fn'),
            slots: [{ x: 52, y: 154, w: 90, h: 40 }, { x: 156, y: 154, w: 92, h: 40 }, { x: 272, y: 154, w: 128, h: 40 }],
            fichas: ['trapecio', 'paralelogramo', 'rombo', 'rectángulo'], meta: ['rombo', 'trapecio', 'paralelogramo'], pista: 'Mira cuáles lados miden igual y cuáles van paralelos.' },
            'Cuatro lados iguales: rombo. Dos bases de distinto largo: trapecio. Rectángulo inclinado: paralelogramo.')],
      ],
      previo: {
        'El círculo': [['Desde cero: radio, diámetro y π',
          xpMira('dibujo', 'Para hablar de **círculos** hacen falta cuatro palabras y un número muy famoso.', { dib: circulo, v: { r1: 0, d: 0, ci: 0, t: '', r: '' }, alto: 220 }, [
            ['En un círculo, todos los puntos del borde quedan a igual distancia del centro.', { t: 'el centro' }],
            ['Esa distancia es el radio, que se escribe r.', { r1: 1, t: 'el radio' }],
            ['De lado a lado, pasando por el centro, está el diámetro: mide dos radios.', { d: 1, t: 'diámetro = 2 radios' }],
            ['El borde del círculo se llama circunferencia.', { ci: 1, t: 'la circunferencia' }],
            ['π, que se lee «pi», es un número: el borde mide π diámetros, unos 3.14.', { t: 'π ≈ 3.14', r: '≈ quiere decir «aproximadamente»' }],
            ['8π quiere decir 8 por π. Muchas respuestas se dejan así, sin calcular.', { r: '8π = 8 · π' }],
          ], 'Radio: del centro al borde. Diámetro: dos radios. π: cuántos diámetros mide el borde.'),
          cas('Completa estas medidas de círculos.', [['diámetro si el radio es 11', '22'], ['radio si el diámetro es 30', '15']], ['22', '15', '60', '5.5', '11π'],
            'El diámetro está hecho de dos radios.', '$2 \\cdot 11 = 22$ y $30 \\div 2 = 15$.')]],
      },
      luego: {
        'Base por altura': [
          ['Paso a paso: igualar dos áreas',
            xpMira('dibujo', 'Un problema típico: que dos figuras **distintas** ocupen lo mismo.', { dib: igualar, v: { tri: 0, a: '', h: '?', t: '', r: '' }, alto: 238 }, [
              ['Un rectángulo mide 12 por 5: ocupa 60 cuadritos.', { a: '60', t: 'el rectángulo' }],
              ['Queremos un triángulo de base 15 con la misma área. ¿Qué altura necesita?', { tri: 1, t: '¿qué altura?' }],
              ['El triángulo vale base por altura, partido en dos.', { r: '15 · altura ÷ 2 = 60' }],
              ['Entonces base por altura debe dar el doble: 120.', { r: '15 · altura = 120' }],
              ['120 entre 15 son 8: esa es la altura.', { h: '8', r: '120 ÷ 15 = 8' }],
              ['Comprueba: 15 por 8 son 120, y la mitad es 60.', { r: '15 · 8 ÷ 2 = 60' }],
            ], 'Calcula el área conocida y deshaz la fórmula de la otra: para el triángulo, duplica y divide.'),
            cas('Un triángulo de **base 24** debe ocupar lo mismo que un rectángulo de **9 por 8**.', [['área del rectángulo', '72'], ['altura del triángulo', '6']], ['72', '6', '3', '144', '24'],
              'El triángulo vale la mitad de base por altura: piensa en el doble del área.', '$9 \\cdot 8 = 72$ y $2 \\cdot 72 \\div 24 = 6$.')],
          ['Desde cero: Pitágoras en un minuto',
            xpMira('dibujo', 'El siguiente reto necesita una regla de los triángulos con **esquina recta**.', { dib: pit, v: { h: 0, f: 0, t: '', r: '' }, alto: 210 }, [
              ['Un triángulo rectángulo tiene una esquina de 90°, como la de una hoja.', { t: 'esquina recta' }],
              ['El lado frente a ella es la hipotenusa. Los otros dos son los catetos.', { h: 1, t: 'catetos e hipotenusa' }],
              ['Pitágoras: cateto al cuadrado más cateto al cuadrado da hipotenusa al cuadrado.', { r: '5 · 5 + 12 · 12 = 13 · 13' }],
              ['5² es 5 por 5, 25. Y 25 más 144 dan 169, que es 13 por 13.', { r: '25 + 144 = 169' }],
              ['Si falta un cateto, se resta: 169 menos 25 son 144.', { f: 1, t: 'falta un cateto', r: '169 − 25 = 144' }],
              ['El número que por sí mismo da 144 es 12: es la raíz cuadrada, √144.', { r: '√144 = 12' }],
            ], 'Para un cateto: hipotenusa al cuadrado menos el otro al cuadrado, y raíz cuadrada.'),
            cas('La hipotenusa mide **17** y un cateto, **8**.', [['$17^2 - 8^2$', '225'], ['el otro cateto', '15']], ['225', '15', '9', '25', '289'],
              'Resta los dos cuadrados y busca qué número por sí mismo da eso.', '$289 - 64 = 225$ y $\\sqrt{225} = 15$.')],
          ['Paso a paso: el marco que se inclina',
            xpMira('dibujo', 'Un marco de varillas se **acuesta**: los lados no cambian, pero el área sí.', { dib: marco, v: { h: 13, al: 0, num: 0, co: 0, t: '', r: '' }, alto: 238 }, [
              ['Un marco de varillas de 15 y 13 está derecho: encierra 15 por 13.', { t: 'derecho: 15 · 13 = 195' }],
              ['Al inclinarlo baja la altura, así que encierra menos área.', { h: 9, al: 1, t: 'inclinado: menos altura' }],
              ['Queremos área 75. Es base por altura: 15 por la altura.', { t: 'meta: área 75', r: '15 · altura = 75' }],
              ['75 entre 15 son 5: la altura debe ser 5.', { h: 5, num: 1, r: '75 ÷ 15 = 5' }],
              ['La varilla de 13 es una hipotenusa: la punta se corrió 169 menos 25, 144.', { r: '13² − 5² = 144' }],
              ['La raíz de 144 es 12: ese es el corrimiento.', { co: 1, r: '√144 = 12' }],
            ], 'Área entre base da la altura; con la varilla y la altura, Pitágoras da el corrimiento.'),
            cas('Un marco de varillas de **30** y **25** se inclina hasta encerrar un área de **210**, con la de 30 como base.', [['altura', '7'], ['cuánto se corrió', '24']], ['7', '24', '18', '8', '32'],
              'La altura sale del área; después la varilla inclinada es la hipotenusa.', '$210 \\div 30 = 7$ y $\\sqrt{25^2 - 7^2} = 24$.')],
        ],
        'El rombo: media caja': [['Paso a paso: la diagonal que falta',
          xpMira('dibujo', 'Nos dan el área del rombo y una diagonal. Hay que **devolverse**.', { dib: rombo, v: { caja: 0, d: 0, t: '', r: '' }, alto: 212 }, [
            ['Una diagonal mide 6 y el rombo debe ocupar 33. ¿Cuánto mide la otra?', { t: 'área 33' }],
            ['El rombo es la mitad de su caja: diagonal por diagonal, entre dos.', { caja: 1, r: '6 · otra ÷ 2 = 33' }],
            ['La caja entera debe ocupar el doble: 66.', { t: 'la caja: el doble', r: '6 · otra = 66' }],
            ['66 entre 6 son 11: la otra diagonal mide 11.', { d: 1, r: '66 ÷ 6 = 11' }],
            ['Comprueba: 11 por 6 son 66, y la mitad es 33.', { r: '11 · 6 ÷ 2 = 33' }],
          ], 'Duplica el área del rombo y divide entre la diagonal que conoces.'),
          cas('Una diagonal mide **10** y el rombo ocupa **65**.', [['área de la caja', '130'], ['la otra diagonal', '13']], ['130', '13', '6.5', '55', '32.5'],
            'La caja es el doble del rombo; después divide entre la diagonal conocida.', '$2 \\cdot 65 = 130$ y $130 \\div 10 = 13$.')]],
        'El trapecio: dos juntos': [['Paso a paso: trapecio y rectángulo',
          xpMira('dibujo', 'Un trapecio ocupa lo mismo que un **rectángulo** de base intermedia.', { dib: gemelo, v: { rec: 0, base: 0, t: '', r: '' }, alto: 186 }, [
            ['Un trapecio de bases 13 y 7, con altura 4.', { t: 'bases 13 y 7' }],
            ['El promedio de dos números es su suma partida en dos.', { t: 'promedio de las bases' }],
            ['13 más 7 son 20, y la mitad es 10.', { r: '13 + 7 = 20 y 20 ÷ 2 = 10' }],
            ['Un rectángulo de base 10 y la misma altura ocupa lo mismo.', { rec: 1, base: 1, r: '10 · 4 = 40' }],
            ['Lo que le sobra al trapecio por abajo es lo que le falta por arriba.', { t: 'sobra abajo, falta arriba' }],
            ['El paréntesis dice qué se hace primero: aquí, la suma.', { r: '(13 + 7) · 4 ÷ 2 = 40' }],
          ], 'Trapecio: promedio de las bases por la altura.'),
          cas('Un trapecio tiene bases **14** y **8** y altura **5**.', [['base del rectángulo igual', '11'], ['área', '55']], ['11', '55', '22', '110', '6'],
            'Primero la base que queda en el medio; después base por altura.', '$(14 + 8) \\div 2 = 11$ y $11 \\cdot 5 = 55$.')]],
        'El círculo': [
          ['Paso a paso: del área al radio',
            xpMira('dibujo', 'Ahora nos dan el **área** de un círculo y piden su radio.', { dib: fuente, v: { r1: 0, t: '', r: '' }, alto: 218 }, [
              ['Una fuente redonda ocupa 81π metros cuadrados. ¿Cuál es su radio?', { t: 'una fuente' }],
              ['El área es π por radio por radio. Entonces radio por radio es 81.', { r: 'π · r · r = 81π' }],
              ['El número que por sí mismo da 81 es 9.', { r1: 1, r: 'r = √81 = 9' }],
              ['Cuidado: no se parte 81 entre 2. Eso mezclaría área con borde.', { t: 'raíz, no mitad' }],
              ['Si el dato fuera el borde, 18π, sería 2 por r: otra vez r igual a 9.', { t: 'con el borde se divide', r: '2 · r = 18' }],
            ], 'Con el área: quita π y saca raíz. Con el borde: quita π y divide entre 2.'),
            cas('Dos círculos. Halla cada radio.', [['radio, si el área es 121π', '11'], ['radio, si el borde es 30π', '15']], ['11', '15', '60.5', '30', '121'],
              'Mira si el dato es área o borde: cada uno se deshace distinto.', '$\\sqrt{121} = 11$ y $30 \\div 2 = 15$.')],
          ['Paso a paso: la rueda que avanza',
            xpMira('dibujo', 'Cuando una **rueda** da una vuelta completa, avanza exactamente el largo de su borde.', { dib: rueda, v: { n: 0, t: '', r: '' }, alto: 190 }, [
              ['Al dar una vuelta, la rueda deja marcado todo su borde en el piso.', { n: 1, t: 'una vuelta = un borde' }],
              ['Ese largo es 2 por π por el radio, o π por el diámetro.', { t: 'borde = 2 · π · r' }],
              ['Con radio 1, cada vuelta avanza 2π.', { n: 2, r: '2 vueltas: 4π' }],
              ['Para avanzar 10π, ¿cuántas veces cabe 2π en 10π?', { n: 5, t: 'meta: 10π', r: '10π ÷ 2π = 5' }],
              ['Si te dan el diámetro, no lo dupliques: con diámetro 6, cada vuelta es 6π.', { t: 'diámetro 6: 6π por vuelta' }],
            ], 'Vueltas = distancia ÷ borde de la rueda; con el radio, el borde es 2 · π · r.'),
            cas('Una rueda de **radio 6** debe avanzar **84π**.', [['avance de una vuelta', '12π'], ['número de vueltas', '7']], ['12π', '7', '14', '6π', '24π'],
              'Primero cuánto mide el borde; después cuántas veces cabe en la distancia.', '$2 \\cdot 6 = 12$, así que una vuelta es $12\\pi$ y $84\\pi \\div 12\\pi = 7$.')],
        ],
        'El sector: una tajada': [['Paso a paso: del arco al ángulo',
          xpMira('dibujo', 'El **arco** es el borde curvo del sector. Con él se sabe cuánto abre la tajada.', { dib: sector, v: { arco: 0, ang: 0, sab: 0, todo: 0, t: '', r: '' }, alto: 224 }, [
            ['Un sector de radio 18 tiene un arco de 4π. ¿Cuántos grados abre?', { arco: 1, ang: 1, t: 'radio 18, arco 4π' }],
            ['El borde del círculo entero es 2 por π por 18: 36π.', { todo: 1, r: '2 · π · 18 = 36π' }],
            ['El arco son 4 de esas 36 partes.', { r: '4π de 36π' }],
            ['4 de 36 es la novena parte de la vuelta, que se escribe 1/9.', { r: '4 ÷ 36 = 1/9' }],
            ['La novena parte de 360° son 40°.', { sab: 1, r: '360 ÷ 9 = 40' }],
            ['Orden: borde entero, qué fracción es el arco y esa fracción de 360°.', { t: 'tres pasos' }],
          ], 'Divide el arco entre el borde entero y toma esa fracción de 360°.'),
          cas('Un sector de **radio 6** tiene un arco de **4π**.', [['borde entero', '12π'], ['ángulo', '120°']], ['12π', '120°', '36π', '90°', '60°'],
            'Compara el arco con el borde de todo el círculo.', 'El borde es $12\\pi$; $4\\pi$ es un tercio, y $360 \\div 3 = 120$.')]],
        'Por el borde': [
          ['Paso a paso: bordes con curvas',
            xpMira('dibujo', 'En una figura mixta, camina el borde **tramo por tramo**: rectos por un lado, curvas por otro.', { dib: mesa, v: { rec: 0, cur: 0, t: '', r: '' }, alto: 202 }, [
              ['Una mesa: rectángulo de 9 por 4 con medio círculo pegado a la derecha.', { t: 'la mesa' }],
              ['Rectos de afuera: 9 arriba, 4 a la izquierda y 9 abajo, que son 22.', { rec: 1, r: '9 + 4 + 9 = 22' }],
              ['El lado derecho del rectángulo quedó adentro, tapado: no se cuenta.', { t: 'lo de adentro no es borde' }],
              ['El medio círculo, o semicírculo, tiene diámetro 4. Su curva es la mitad de 4π: 2π.', { cur: 1, r: '4π ÷ 2 = 2π' }],
              ['El borde mide 22 más 2π. Se dejan sumados: uno lleva π y el otro no.', { t: 'borde total', r: '22 + 2π' }],
            ], 'Suma solo lo que está por fuera; media circunferencia es π por el diámetro, entre 2.'),
            cas('Un rectángulo de **11 de ancho y 10 de alto** lleva medio círculo pegado a la **izquierda**.', [['tramos rectos de afuera', '32'], ['la curva', '5π']], ['32', '5π', '42', '10π', '36'],
              'El lado donde va pegado el medio círculo no se camina; la curva es media vuelta.', '$11 + 11 + 10 = 32$ y $10\\pi \\div 2 = 5\\pi$.')],
          ['Paso a paso: varias curvas',
            xpMira('dibujo', 'Con **varias curvas** conviene agruparlas. Y a veces piden usar π como 3.', { dib: tresC, v: { c1: 0, t: '', r: '' }, alto: 220 }, [
              ['Un cuadrado de lado 4 con medio círculo en tres de sus lados.', { t: 'cuadrado con tres curvas' }],
              ['Por fuera queda un solo lado recto, el de abajo: 4.', { t: 'recto: 4', r: '' }],
              ['Cada curva es la mitad de 4π, o sea 2π.', { c1: 1, r: '4π ÷ 2 = 2π' }],
              ['Dos medias hacen un círculo entero. Las tres suman 6π.', { t: 'las tres curvas', r: '3 · 2π = 6π' }],
              ['Si piden π ≈ 3, o sea que π vale cerca de 3, entonces 6π son unos 18.', { r: '6 · 3 = 18' }],
              ['El borde entero mide unos 4 más 18: 22.', { t: 'borde', r: '4 + 18 = 22' }],
            ], 'Agrupa las medias circunferencias, suma los rectos de afuera y reemplaza π al final.'),
            cas('Un cuadrado de **lado 6** tiene medio círculo en **cada uno** de sus cuatro lados.', [['borde escrito con π', '12π'], ['borde con π ≈ 3', '36']], ['12π', '36', '24π', '72', '18'],
              'Junta las medias de dos en dos. ¿Queda algún tramo recto por fuera?', 'Son 2 círculos de diámetro 6: $2 \\cdot 6\\pi = 12\\pi$, unos $12 \\cdot 3 = 36$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **cinco errores** de áreas y bordes.', { dib: err4, v: { f1: 0, f2: 0, f3: 0, f4: 0, f5: 0, t: '' }, alto: 228 }, [
              ['Error 1: usar el diámetro como si fuera radio, o al revés. Léelo dos veces.', { f1: 1 }],
              ['Error 2: tomar el lado inclinado como altura. La altura es la línea derecha.', { f2: 1 }],
              ['Error 3: sumar al borde un lado que quedó por dentro de la figura.', { f3: 1 }],
              ['Error 4: comparar un sector con media vuelta. El círculo entero son 360°.', { f4: 1 }],
              ['Error 5: olvidar la mitad en el triángulo, el rombo y el trapecio.', { f5: 1 }],
            ], 'Radio o diámetro, altura derecha, solo borde de afuera, 360° y las mitades.'),
            cas('Un sector de **radio 10** abre **72°**.', [['área del círculo entero', '100π'], ['área del sector', '20π']], ['100π', '20π', '40π', '50π', '20'],
              'Mira qué fracción de la vuelta completa es el ángulo.', '$72 \\div 360 = \\tfrac15$ y $100\\pi \\div 5 = 20\\pi$.')],
        ],
      },
      practica: {
        'Paso a paso: igualar dos áreas': ['misma-area'],
        'Paso a paso: el marco que se inclina': ['inclina-marco'],
        'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
        'Paso a paso: trapecio y rectángulo': ['trapecio-gemelo'],
        'Paso a paso: del área al radio': ['radio-area'],
        'Paso a paso: la rueda que avanza': ['rueda-lanza'],
        'Paso a paso: del arco al ángulo': ['arco-justo'],
        'Paso a paso: bordes con curvas': ['borde-mixto'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Área y borde, base y altura, rombo, trapecio, círculos, sectores y figuras mixtas.',
    });
  }

  // ================================================================================================ pu-ge-5 · sombreado
  {
    const sombreado = (v, K) => {
      const x = 65, y = 36, u = 30;
      let h = tit(v, K) + K.r(x, y, 7 * u, 4 * u, v.so > 0.5 ? 'fa' : 'fn', 0) + K.f(v.hu, K.r(x + 2 * u, y + u, 2 * u, 2 * u, 'fz', 0)) + malla(K, x, y, 7, 4, u);
      return h + K.t(170, 174, '7', 's') + K.t(53, 101, '4', 's') + pie(v, K, 204);
    };
    // El mismo triángulo con su copia girada (paralelogramo de base 10 y altura 3, a 15 px).
    const trianguloDoble = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.c(170, 100, 64, 'fa') + K.c(170, 100, 4, 'fk') + K.l(170, 100, 234, 100, 'lf gr') + K.t(202, 92, '4', 'b tf');
      if (p === 2) h += K.f(v.dos, K.p([[210, 142], [270, 97], [120, 97]], 'fn')) + K.p([[60, 142], [210, 142], [120, 97]], 'fa') + K.l(120, 97, 120, 142, 'lf d') + K.t(135, 162, '10', 's') + K.t(128, 128, '3', 's tf', 'start');
      return h + pie(v, K, 196);
    };
    // Lámina de 11 × 6 a la que se le quita un cuadrado.
    const lamina = (v, K) => {
      const x = 40, y = 26, u = 19;
      return tit(v, K) + K.r(x, y, 13 * u, 8 * u, 'fa', 0) + K.f(v.hu, K.r(x + 3 * u, y + u, 6 * u, 6 * u, 'fz', 0)) + malla(K, x, y, 13, 8, u)
        + K.t(x + 6.5 * u, y + 8 * u + 17, '13', 's') + K.t(x - 8, y + 4 * u + 5, '8', 's', 'end') + K.f(v.lado, K.t(x + 6 * u, y + 4 * u + 5, '6 · 6', 'b')) + pie(v, K, 222);
    };
    const anillo = (v, K) => {
      const C = [170, 114];
      return tit(v, K) + K.c(...C, 85, 'fa') + K.f(v.hu, K.c(...C, 51, 'fz')) + K.c(...C, 4, 'fk') + K.l(...C, ...K.at(...C, 85, 20), 'lf gr') + K.t(238, 76, '10', 'b tf')
        + K.f(v.rr, K.l(...C, ...K.at(...C, 51, 150), 'lg gr') + K.t(140, 86, '6', 'b tg')) + pie(v, K, 224);
    };
    // Foto de 5 × 3 con un marco de ancho a.
    const anden = (v, K) => {
      const u = 22, cx = 170, cy = 108, w = (5 + 2 * v.a) * u, h = (3 + 2 * v.a) * u;
      return tit(v, K) + K.r(cx - w / 2, cy - h / 2, w, h, 'fg', 0) + K.r(cx - 55, cy - 33, 110, 66, 'fo', 0) + K.t(cx, cy + 5, '5 × 3', 'b') + K.f(v.med, K.t(cx, cy - h / 2 + 17, '9', 's') + K.t(cx - w / 2 + 12, cy + 5, '7', 's')) + pie(v, K, 212);
    };
    // Base parada de 4: el vértice a 7 cuadros.
    const parada = (v, K) => {
      const x = 42, y = 36, u = 26, B = x + u, V = [B + 7 * u, y + v.y * u];
      return tit(v, K) + malla(K, x, y, 10, 6, u) + K.p([[B, y + u], [B, y + 5 * u], V], 'fa') + K.l(B, y + u, B, y + 5 * u, 'lg gr') + K.t(B - 8, y + 3 * u + 5, '4', 'b tg', 'end')
        + K.f(v.al, K.l(B, V[1], V[0], V[1], 'lf d') + K.t(B + 3.5 * u, V[1] - 6, v.num > 0.5 ? '7' : '?', 'b tf')) + K.c(...V, 5, 'fk') + pie(v, K, 214);
    };
    // El triángulo torcido en una caja de 9 × 6: A(0, 4), B(9, 0), C(5, 6).
    const caja = (v, K) => {
      const u = 26, Q = (x, y) => [53 + x * u, 190 - y * u], A = Q(0, 4), B = Q(9, 0), C = Q(5, 6);
      return tit(v, K) + malla(K, 53, 34, 9, 6, u) + K.f(v.a, K.p([Q(0, 0), B, A], 'fg') + K.t(Q(1.4, 0.9)[0], Q(1.4, 0.9)[1], v.na > 0.5 ? '18' : 'a', 'b'))
        + K.f(v.b, K.p([B, Q(9, 6), C], 'ff') + K.t(Q(7.8, 4.4)[0], Q(7.8, 4.4)[1], v.nb > 0.5 ? '12' : 'b', 'b'))
        + K.f(v.c, K.p([C, Q(0, 6), A], 'fo') + K.t(Q(1.4, 5)[0], Q(1.4, 5)[1], v.nc > 0.5 ? '5' : 'c', 'b'))
        + K.p([A, B, C], 'fa') + K.t(Q(4.8, 2.9)[0], Q(4.8, 2.9)[1], v.nt > 0.5 ? '19' : 'T', 'b ta') + pie(v, K, 214);
    };
    // Letrero: rectángulo de 8 × 4 y punta de altura 5.
    const casa = (v, K) => {
      const u = 17, x = 102, y = 196, p = y - 4 * u, V = [x + v.x * u, p - 5 * u];
      return tit(v, K) + K.r(x, p, 8 * u, 4 * u, 'fg', 0) + K.f(v.te, K.p([[x, p], [x + 8 * u, p], V], 'fa') + K.l(V[0], V[1], V[0], p, 'lf d')) + K.t(x + 4 * u, y + 17, '8', 's') + K.t(x - 8, y - 2 * u + 5, '4', 's', 'end')
        + K.f(v.a1, K.t(x + 4 * u, y - 2 * u + 5, '32', 'b')) + K.f(v.a2, K.t(x + 8 * u + 12, p - 2.5 * u, v.num > 0.5 ? 'altura 5' : 'altura ?', 's tf', 'start')) + pie(v, K, 234);
    };
    // Bandera de 7 × 4 con una onda que falta a la izquierda y sobra a la derecha.
    const bandera = (v, K) => {
      const u = 30, x = 45, y = 40, W = 7 * u, H = 4 * u, r = H / 2, d = W * v.mueve;
      return tit(v, K) + curva(`M${x} ${y} H${x + W} V${y + H} H${x} A${r} ${r} 0 0 0 ${x} ${y} Z`, 'xf fa') + curva(`M${XPK.n(x + W - d)} ${y} a${r} ${r} 0 0 1 0 ${H} Z`, 'xf fg')
        + K.t(x + W / 2, y + H + 18, '7', 's') + K.t(x - 8, y + r + 5, '4', 's', 'end') + pie(v, K, 206);
    };
    // Tres figuras con piezas quitadas, a 18 px.
    const quitar = (v, K) => {
      const p = N(v.p), u = 16;
      let h = tit(v, K);
      if (p === 1) h += K.r(94, 36, 9 * u, 9 * u, 'fa', 0) + K.r(94 + 2 * u, 36 + 3 * u, 5 * u, 2 * u, 'fz', 0) + K.t(94 + 4.5 * u, 36 + 9 * u + 17, '9', 's') + K.t(86, 117, '9', 's', 'end') + K.t(94 + 4.5 * u, 36 + 4 * u + 5, '5 × 2', 's');
      if (p === 2) { const X = x => 68 + x * 20, Y = y => 180 - y * 20; h += K.p([[X(0), Y(0)], [X(10), Y(0)], [X(5), Y(6)]], 'fa') + K.r(X(4), Y(2.5), 40, 40, 'fz', 0) + K.t(X(5), Y(0) + 17, '10', 's') + K.l(X(5), Y(6), X(5), Y(2.5), 'lf d') + K.t(X(5) + 8, Y(4), '6', 's tf', 'start') + K.t(X(5), Y(1.5) + 5, '2×2', 's'); }
      if (p === 3) { const X = x => 60 + x * 20, Y = y => 170 - y * 20; h += K.r(X(0), Y(6), 220, 120, 'fn', 0) + K.p([[X(3), Y(0)], [X(8), Y(0)], [X(11), Y(6)], [X(0), Y(6)]], 'fa') + K.t(X(5.5), Y(6) - 8, '11', 's') + K.t(X(0) - 8, Y(3) + 5, '6', 's', 'end') + K.t(X(1.5), Y(0) + 17, '3', 's') + K.t(X(9.5), Y(0) + 17, '3', 's'); }
      return h + pie(v, K, 222);
    };
    // Cuadrícula con coordenadas.
    const coord = (v, K) => {
      const u = 24, X = x => 40 + x * u, Y = y => 196 - y * u;
      let h = tit(v, K) + malla(K, 40, 28, 12, 7, u);
      for (let i = 0; i <= 12; i += 1) h += K.t(X(i), 213, i, 's tm');
      for (let j = 1; j <= 7; j++) h += K.t(30, Y(j) + 4, j, 's tm', 'end');
      h += K.f(v.tri, K.p([[X(2), Y(2)], [X(11), Y(2)], [X(5), Y(6)]], 'fa'));
      h += K.f(v.p1, K.c(X(2), Y(2), 5, 'fk')) + K.f(v.p2, K.c(X(11), Y(2), 5, 'fk')) + K.f(v.p3, K.c(X(5), Y(6), 5, 'fk') + K.t(X(5) + 10, Y(6) - 4, '(5, 6)', 's', 'start'));
      h += K.f(v.al, K.l(X(5), Y(2), X(5), Y(6), 'lf d')) + K.f(v.ba, K.l(X(2), Y(2), X(11), Y(2), 'lg gr'));
      return h + pie(v, K, 234);
    };
    // Cuadrado de diagonal 8 dentro de su caja.
    const diag = (v, K) => {
      const u = 19, x = 94, y = 40, c = [x + 4 * u, y + 4 * u], D = [[x, c[1]], [c[0], y], [x + 8 * u, c[1]], [c[0], y + 8 * u]];
      return tit(v, K) + K.f(v.circ, K.c(...c, 4 * u, 'fn')) + K.f(v.caja, K.r(x, y, 8 * u, 8 * u, 'fc', 0)) + K.p(D, 'fa') + K.l(x, c[1], x + 8 * u, c[1], 'lf d') + K.t(c[0], c[1] - 8, '8', 'b tf') + pie(v, K, 214);
    };
    const err5 = errores([['triángulo sin mitad', 'base · altura ÷ 2'], ['quitar una sola pieza', 'quitar todas'], ['altura: lado torcido', 'altura en esquina recta'], ['diagonal como lado', 'caja y la mitad']]);

    xpDetalla('pu-ge-5', {
      antes: [
        ['Desde cero: lo pintado',
          xpMira('dibujo', 'Empecemos desde cero: ¿qué quiere decir hallar un **área sombreada**?', { dib: sombreado, v: { so: 0, hu: 0, t: '', r: '' }, alto: 210 }, [
            ['El área de una figura es cuántos cuadritos caben dentro de ella.', { t: 'área: cuadritos' }],
            ['En un rectángulo se cuenta rápido: base por altura. 7 por 4 son 28.', { so: 1, r: '7 · 4 = 28' }],
            ['El punto · quiere decir «por». Sombreado quiere decir pintado.', { t: 'sombreado: pintado' }],
            ['Si se recorta un hueco, esos cuadritos ya no cuentan.', { hu: 1, t: 'el hueco no cuenta', r: 'hueco: 2 · 2 = 4' }],
            ['Pintado y hueco juntos forman la figura entera.', { r: '28 − 4 = 24 pintados' }],
          ], 'Sombreado: lo pintado. Es la figura entera menos lo que está en blanco.'),
          cas('Una lámina de **12 por 5** tiene un hueco de **14** cuadros.', [['lámina entera', '60'], ['parte pintada', '46']], ['60', '46', '74', '34', '17'],
            'Primero la figura entera; después quita lo que no está pintado.', '$12 \\cdot 5 = 60$ y $60 - 14 = 46$.')],
        ['Desde cero: círculo y triángulo',
          xpMira('dibujo', 'Dos figuras que aparecen a cada rato: el **círculo** y el **triángulo**.', { dib: trianguloDoble, v: { p: 1, dos: 0, t: 'el círculo', r: '' }, alto: 202 }, [
            ['En un círculo, el radio va del centro al borde. Aquí mide 4.', { p: 1 }],
            ['Su área es π por radio por radio, donde π es un número cercano a 3.14.', { r: 'π · r · r' }],
            ['Con radio 4 son π por 16, que se escribe 16π.', { r: 'π · 4 · 4 = 16π' }],
            ['En un triángulo, la altura va derecha desde la base hasta la punta de enfrente.', { p: 2, t: 'base 10 y altura 3', r: '' }],
            ['Con una copia girada se forma un paralelogramo, un rectángulo inclinado, de 10 por 3.', { dos: 1, t: 'dos triángulos iguales', r: '10 · 3 = 30' }],
            ['El triángulo es la mitad: base por altura entre dos, o sea 15.', { dos: 0, t: 'la mitad', r: '10 · 3 ÷ 2 = 15' }],
          ], 'Círculo: π por radio por radio. Triángulo: base por altura entre dos.'),
          cas('Dos áreas.', [['círculo de radio 9', '81π'], ['triángulo: base 12, altura 7', '42']], ['81π', '42', '18π', '84', '19'],
            'En el círculo el radio va dos veces; en el triángulo no olvides la mitad.', '$\\pi \\cdot 9 \\cdot 9 = 81\\pi$ y $12 \\cdot 7 \\div 2 = 42$.')],
      ],
      previo: {
        'Triángulos en la cuadrícula': [['Paso a paso: la base parada',
          xpMira('dibujo', 'Un triángulo puede estar de lado. La **base** puede ir parada, y la altura, acostada.', { dib: parada, v: { y: 3, al: 0, num: 0, t: '', r: '' }, alto: 220 }, [
            ['Aquí la base está parada sobre una línea vertical y mide 4 cuadros.', { t: 'base parada: 4' }],
            ['La altura se mide en esquina recta con la base: ahora va de lado.', { al: 1, t: 'altura acostada' }],
            ['Es la distancia horizontal desde la punta hasta la línea de la base.', { t: 'de la punta a la base' }],
            ['Para un área de 14, base por altura debe dar 28: la altura es 7.', { num: 1, r: '4 · 7 ÷ 2 = 14' }],
            ['Si la punta sube o baja, esa distancia no cambia, ni el área.', { y: 1, t: 'subir no cambia', r: 'sigue en 14' }],
            ['Y si baja, tampoco cambia: solo alejarla de la base cambia el área.', { y: 5, t: 'bajar tampoco' }],
          ], 'La altura es la distancia en esquina recta de la punta a la línea de la base, esté como esté.'),
          cas('Dos triángulos con la **base parada**. La distancia se mide desde la punta hasta la línea de la base.', [['área: base 12, distancia 6', '36'], ['distancia: base 10, área 45', '9']], ['36', '9', '72', '4.5', '18'],
            'En uno aplica la fórmula; en el otro devuélvete: duplica el área y divide.', '$12 \\cdot 6 \\div 2 = 36$ y $2 \\cdot 45 \\div 10 = 9$.')]],
      },
      luego: {
        'La grande menos lo que falta': [
          ['Paso a paso: el hueco cuadrado',
            xpMira('dibujo', 'Ahora al revés: sabemos lo que **queda** y buscamos el tamaño del hueco.', { dib: lamina, v: { hu: 0, lado: 0, t: '', r: '' }, alto: 228 }, [
              ['A una lámina de 13 por 8 se le quita un cuadrado y quedan 68 cuadros.', { t: 'quedan 68' }],
              ['La lámina entera son 13 por 8: 104.', { r: '13 · 8 = 104' }],
              ['Lo que se fue es la diferencia: 104 menos 68, o sea 36.', { r: '104 − 68 = 36' }],
              ['Un cuadrado de área 36 tiene lado 6, porque 6 por 6 son 36.', { hu: 1, lado: 1, r: '6 · 6 = 36' }],
              ['Ese signo √ es la raíz cuadrada: busca el lado a partir del área.', { t: '√ : del área al lado', r: '√36 = 6' }],
              ['Comprueba: 104 menos 36 son 68.', { r: '104 − 36 = 68' }],
            ], 'Hueco = entera menos lo que queda; si es cuadrado, su lado es la raíz de esa área.'),
            cas('A una lámina de **10 por 9** se le abre un hueco rectangular de **7** de ancho y quedan **55** cuadros.', [['cuadros que se quitaron', '35'], ['alto del hueco', '5']], ['35', '5', '55', '145', '7'],
              'Mira cuántos cuadros faltan en la lámina; ese es el rectángulo del hueco.', '$90 - 55 = 35$ y $35 \\div 7 = 5$.')],
          ['Paso a paso: el anillo',
            xpMira('dibujo', 'Un disco con un hueco redondo se llama **anillo**. Se resta igual: grande menos pequeño.', { dib: anillo, v: { hu: 0, rr: 0, t: '', r: '' }, alto: 230 }, [
              ['A un disco de radio 10 se le abre un hueco redondo en el centro.', { hu: 1, t: 'un anillo' }],
              ['El disco entero ocupa π por 10 por 10: 100π.', { r: 'π · 10 · 10 = 100π' }],
              ['Queremos que el anillo, lo pintado, valga 64π.', { t: 'anillo: 64π' }],
              ['El hueco es lo que falta: 100π menos 64π, que son 36π.', { r: '100π − 64π = 36π' }],
              ['Un círculo de área 36π tiene radio 6, porque 6 por 6 son 36.', { rr: 1, r: 'radio del hueco: 6' }],
              ['No se restan los radios: se restan las áreas.', { r: '10 − 6 no es el anillo' }],
            ], 'Área del hueco = disco entero menos anillo; su radio es la raíz del número que acompaña a π.'),
            cas('Un disco de **radio 8** debe quedar como anillo de área **39π**.', [['área del hueco', '25π'], ['radio del hueco', '5']], ['25π', '5', '31π', '103π', '12.5'],
              'Calcula el disco entero, quítale el anillo y busca el radio del círculo que sobra.', '$64\\pi - 39\\pi = 25\\pi$, de radio 5.')],
          ['Paso a paso: el andén parejo',
            xpMira('dibujo', 'Un **marco parejo** es una franja del mismo ancho alrededor de un rectángulo.', { dib: anden, v: { a: 0, med: 0, t: '', r: '' }, alto: 218 }, [
              ['Una foto de 5 por 3 va a llevar un marco de 2 de ancho por todo el borde.', { t: 'la foto' }],
              ['El marco suma 2 a cada costado: por fuera crece 4 a lo largo y 4 a lo ancho.', { a: 2, t: 'marco de ancho 2' }],
              ['Afuera mide 5 más 4, por 3 más 4: 9 por 7.', { med: 1, r: '9 · 7 = 63' }],
              ['El marco es lo de afuera menos la foto: 63 menos 15.', { t: 'afuera menos foto' }],
              ['Son 48 cuadros de marco. A esa franja también se le llama andén.', { r: '63 − 15 = 48' }],
              ['Si te dan el área del marco, súmale la foto y busca qué ancho produce ese total.', { t: 'al revés: suma la foto' }],
            ], 'Por fuera, cada medida crece dos anchos; la franja es el rectángulo grande menos el de adentro.'),
            cas('Un espejo de **4 por 2** tiene un marco parejo que ocupa **216** cuadros.', [['área de afuera', '224'], ['ancho del marco', '6']], ['224', '6', '208', '12', '8'],
              'Suma espejo y marco; luego prueba anchos: cada medida crece dos anchos.', '$216 + 8 = 224 = 16 \\cdot 14$, que corresponde a un ancho de 6.')],
        ],
        'Triángulos en la cuadrícula': [
          ['Paso a paso: la caja torcida',
            xpMira('dibujo', 'Vamos despacio con otro triángulo torcido: **caja menos esquinas**.', { dib: caja, v: { a: 0, b: 0, c: 0, na: 0, nb: 0, nc: 0, nt: 0, t: '', r: '' }, alto: 220 }, [
              ['El triángulo T toca los bordes de una caja de 9 por 6.', { t: 'caja de 9 por 6' }],
              ['Esquina a: sus lados rectos, los catetos, miden 9 y 4. Su área: 18.', { a: 1, na: 1, r: '9 · 4 ÷ 2 = 18' }],
              ['Esquina b: catetos de 4 y 6. Su área es 12.', { b: 1, nb: 1, r: '4 · 6 ÷ 2 = 12' }],
              ['Esquina c: catetos de 5 y 2. Su área es 5.', { c: 1, nc: 1, r: '5 · 2 ÷ 2 = 5' }],
              ['Las tres esquinas suman 18 más 12 más 5: 35.', { r: '18 + 12 + 5 = 35' }],
              ['T es la caja menos las esquinas: 54 menos 35, que son 19.', { nt: 1, r: '54 − 35 = 19' }],
            ], 'Cada esquina es medio rectángulo; resta las tres al área de la caja.'),
            xpHaz('fichas', 'Caja de **9 por 8**. Pon el área de cada esquina y la del triángulo T.', {
              fondo: K => { const u = 22, Q = (x, y) => [14 + x * u, 190 - y * u], A = Q(0, 2), B = Q(9, 0), C = Q(5, 8);
                return malla(K, 14, 14, 9, 8, u) + K.p([Q(0, 0), B, A], 'fg') + K.p([B, Q(9, 8), C], 'ff') + K.p([C, Q(0, 8), A], 'fo') + K.p([A, B, C], 'fa')
                  + K.t(...Q(1.5, 0.45), 'a', 'b') + K.t(...Q(8, 5.6), 'b', 'b') + K.t(...Q(1.3, 6.4), 'c', 'b') + K.t(...Q(4.8, 3.2), 'T', 'b ta')
                  + ['a', 'b', 'c', 'T'].map((l, i) => K.t(238, 36 + 48 * i, l, 'b')).join(''); },
              slots: [0, 1, 2, 3].map(i => ({ x: 290, y: 30 + 48 * i, w: 62, h: 36 })), alto: 200,
              fichas: ['40', '15', '32', '9', '18', '16'], meta: ['9', '16', '15', '32'], pista: 'Cuenta en la cuadrícula los dos catetos de cada esquina y toma la mitad.' },
              '$9$, $16$ y $15$ suman 40; $T = 72 - 40 = 32$.')],
          ['Paso a paso: figuras pegadas',
            xpMira('dibujo', 'Cuando dos figuras van **pegadas**, las áreas se suman. Y se puede ir al revés.', { dib: casa, v: { te: 0, a1: 0, a2: 0, num: 0, x: 3, t: '', r: '' }, alto: 240 }, [
              ['Un letrero es un rectángulo con un triángulo encima: su área es la suma.', { te: 1, t: 'dos piezas pegadas' }],
              ['El rectángulo mide 8 por 4: 32.', { a1: 1, r: '8 · 4 = 32' }],
              ['El letrero entero debe ocupar 52: al triángulo le tocan 20.', { a2: 1, t: 'letrero: 52', r: '52 − 32 = 20' }],
              ['En el triángulo, 8 por la altura, entre dos, debe dar 20.', { r: '8 · altura ÷ 2 = 20' }],
              ['8 por la altura son 40: la altura es 5.', { num: 1, r: '40 ÷ 8 = 5' }],
              ['La punta puede correrse a un lado: solo importa su altura.', { x: 7, t: 'la punta se corre', r: 'el área no cambia' }],
            ], 'Resta la parte conocida y deshaz la fórmula del triángulo: duplica y divide entre la base.'),
            cas('Un rectángulo de **10 por 3** lleva un triángulo encima y entre los dos ocupan **65**.', [['área del triángulo', '35'], ['altura del triángulo', '7']], ['35', '7', '3.5', '95', '14'],
              'Quita el rectángulo al total; el triángulo es la mitad de su base por su altura.', '$65 - 30 = 35$ y $2 \\cdot 35 \\div 10 = 7$.')],
        ],
        'Mover piezas': [
          ['Paso a paso: la bandera ondeada',
            xpMira('dibujo', 'Si lo que **falta** y lo que **sobra** son piezas idénticas, se compensan.', { dib: bandera, v: { mueve: 0, t: '', r: '' }, alto: 212 }, [
              ['Una bandera de 7 de largo y 4 de alto, con una onda en cada extremo.', { t: 'la bandera' }],
              ['A la izquierda le falta un medio círculo. A la derecha le sobra uno igual.', { t: 'falta uno, sobra otro' }],
              ['Llevamos la pieza que sobra hasta el hueco.', { mueve: 1, t: 'la movemos' }],
              ['Queda un rectángulo de 7 por 4: 28.', { r: '7 · 4 = 28' }],
              ['Como las dos piezas son iguales, ni siquiera hace falta usar π.', { r: 'área: 28' }],
            ], 'Una pieza que sobra y otra igual que falta se anulan: queda la figura sencilla.'),
            cas('Una franja de **12 por 5** gana un triángulo de área **6** a un lado y pierde otro igual al otro lado.', [['área final', '60'], ['área si solo perdiera uno', '54']], ['60', '54', '66', '48', '72'],
              'Mira qué le pasa a la cuenta cuando se suma y se resta lo mismo.', '$60 + 6 - 6 = 60$; si solo pierde, $60 - 6 = 54$.')],
          ['Repaso: quitar varias piezas',
            xpMira('dibujo', 'Tres casos y una sola idea: área de afuera **menos** todo lo que falta.', { dib: quitar, v: { p: 1, t: 'cuadrado con hueco', r: '' }, alto: 228 }, [
              ['Cuadrado de lado 9 con un hueco de 5 por 2: 81 menos 10.', { p: 1, r: '81 − 10 = 71' }],
              ['Un triángulo de base 10 y altura 6 vale 30.', { p: 2, t: 'triángulo con hueco', r: '10 · 6 ÷ 2 = 30' }],
              ['Con un hueco de 2 por 2 quedan 30 menos 4: 26.', { r: '30 − 4 = 26' }],
              ['Un rectángulo de 11 por 6 sin dos esquinas triangulares, de lados 3 y 6.', { p: 3, t: 'dos esquinas fuera', r: '11 · 6 = 66' }],
              ['Cada esquina vale 3 por 6 entre dos: 9. Son dos esquinas.', { r: '2 · 9 = 18' }],
              ['Quedan 66 menos 18, o sea 48.', { r: '66 − 18 = 48' }],
            ], 'Calcula la figura completa y resta cada pieza que falta, sin olvidar ninguna.'),
            cas('Tres figuras con piezas quitadas.', [['lado 7, hueco 2 por 6', '37'], ['triáng. 14 y 5, hueco 4 por 3', '23'], ['10 por 7 sin 2 triáng. de 4 y 3', '58']], ['37', '23', '58', '49', '64', '47'],
              'La primera es un cuadrado y la tercera pierde dos esquinas triangulares: resta todo lo que falta.', '$49 - 12 = 37$; $35 - 12 = 23$; $70 - 6 - 6 = 58$.')],
          ['Paso a paso: puntos con coordenadas',
            xpMira('dibujo', 'En una cuadrícula, cada punto tiene una **dirección**: dos números entre paréntesis.', { dib: coord, v: { p1: 0, p2: 0, p3: 0, tri: 0, al: 0, ba: 0, t: '', r: '' }, alto: 240 }, [
              ['El punto (5, 6) está 5 pasos a la derecha del cero y 6 hacia arriba.', { p3: 1, t: '(derecha, arriba)' }],
              ['Marcamos otros dos: (2, 2) y (11, 2).', { p1: 1, p2: 1, t: 'tres vértices' }],
              ['Uniendo los tres queda un triángulo.', { tri: 1 }],
              ['Los dos de abajo tienen la misma altura, 2: forman una base acostada de 9.', { ba: 1, r: 'base: 11 − 2 = 9' }],
              ['La altura va desde la base, en 2, hasta el vértice, en 6: mide 4.', { al: 1, r: 'altura: 6 − 2 = 4' }],
              ['El área es 9 por 4, entre dos: 18.', { r: '9 · 4 ÷ 2 = 18' }],
            ], 'Primer número: a la derecha. Segundo: hacia arriba. Restando coordenadas salen base y altura.'),
            cas('Triángulo con vértices **(1, 3)**, **(15, 3)** y **(6, 16)**.', [['base', '14'], ['altura', '13'], ['área', '91']], ['14', '13', '91', '16', '15', '182'],
              'Los dos puntos con el mismo segundo número forman la base.', '$15 - 1 = 14$, $16 - 3 = 13$ y $14 \\cdot 13 \\div 2 = 91$.')],
          ['Paso a paso: cuadrado por su diagonal',
            xpMira('dibujo', 'A veces de un cuadrado solo se conoce la **diagonal**, de punta a punta.', { dib: diag, v: { caja: 0, circ: 0, t: '', r: '' }, alto: 220 }, [
              ['Este cuadrado está girado. Su diagonal, de punta a punta, mide 8.', { t: 'diagonal: 8' }],
              ['La diagonal no es el lado: es más larga que él.', { t: 'diagonal ≠ lado' }],
              ['Lo metemos en una caja de lado 8, igual a la diagonal.', { caja: 1, t: 'caja de 8 por 8' }],
              ['Las cuatro esquinas que sobran juntan lo mismo que el cuadrado.', { t: 'la mitad es cuadrado' }],
              ['Entonces es la mitad de la caja: 8 por 8 entre dos, 32.', { r: '8 · 8 ÷ 2 = 32' }],
              ['Si sus puntas tocan la circunferencia, el borde de un círculo, la diagonal es su diámetro.', { caja: 0, circ: 1, t: 'dentro de un círculo', r: 'diámetro = diagonal' }],
            ], 'Área de un cuadrado desde su diagonal: diagonal por diagonal, entre dos.'),
            cas('Un cuadrado de **diagonal 14** está dentro de un círculo que toca sus cuatro puntas.', [['área del cuadrado', '98'], ['radio del círculo', '7']], ['98', '7', '196', '49', '28'],
              'Piensa en la caja de la diagonal. El diámetro cruza el círculo por el centro y mide dos radios.', '$14 \\cdot 14 \\div 2 = 98$ y $14 \\div 2 = 7$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** que más aparecen en áreas sombreadas.', { dib: err5, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: olvidar la mitad en las esquinas, que son triángulos.', { f1: 1 }],
              ['Error 2: quitar una sola pieza cuando faltan varias iguales.', { f2: 1 }],
              ['Error 3: usar un lado torcido como altura.', { f3: 1 }],
              ['Error 4: multiplicar la diagonal por sí misma como si fuera el lado.', { f4: 1 }],
              ['Revisa al final: lo sombreado nunca puede ser mayor que la figura entera.', { t: 'lo pintado cabe en la figura' }],
            ], 'Mitades en los triángulos, todas las piezas, altura en esquina recta y diagonal con cuidado.'),
            cas('A una lámina de **14 por 11** le cortan sus **cuatro** esquinas: triángulos de lados rectos 6 y 3.', [['cada esquina', '9'], ['las cuatro', '36'], ['lo que queda', '118']], ['9', '36', '118', '18', '82'],
              'Cada esquina es medio rectángulo; al final resta las cuatro.', '$6 \\cdot 3 \\div 2 = 9$, $4 \\cdot 9 = 36$ y $154 - 36 = 118$.')],
        ],
      },
      practica: {
        'Paso a paso: el hueco cuadrado': ['marco-hueco'],
        'Paso a paso: el anillo': ['anillo-justo'],
        'Paso a paso: el andén parejo': ['anden-ancho'],
        'Paso a paso: la base parada': ['vertice-lejos'],
        'Paso a paso: la caja torcida': ['caja-torcida'],
        'Paso a paso: figuras pegadas': ['techo-justo'],
        'Paso a paso: la bandera ondeada': ['bandera-onda'],
        'Repaso: quitar varias piezas': ['llena-lanza'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'La grande menos lo que falta, anillos, andenes, cajas, piezas que se compensan y coordenadas.',
    });
    // En «Mover piezas» la pieza saltaba de una vez: ahora se la ve a medio camino.
    mueve('pu-ge-5', 'Mover piezas', 1, { t: 0.55 });
  }

  // ================================================================================================ pu-ge-6 · volúmenes
  {
    const cubitos = (v, K) => {
      const a = N(v.a), b = N(v.b), c = N(v.c);
      return tit(v, K) + XPK.caja([140, 178], 24, a, b, c, 'fa') + pie(v, K, 208);
    };
    // Cilindro dibujado: centro de la tapa de abajo, radio horizontal y altura.
    const cil = (K, x, y, r, h, cls = 'fa') => curva(`M${x - r} ${y - h} V${y} A${r} ${XPK.n(r * 0.28)} 0 0 0 ${x + r} ${y} V${y - h}`, 'xf ' + cls) + elipse(x, y - h, r, r * 0.28, cls);
    const cono = (K, x, y, r, h, cls = 'fg') => curva(`M${x} ${y - h} L${x - r} ${y} A${r} ${XPK.n(r * 0.28)} 0 0 0 ${x + r} ${y} Z`, 'xf ' + cls);
    const cuerpos = (v, K) => {
      const k = N(v.k), tono = i => (k === i ? 'fa' : 'fn');
      return tit(v, K) + XPK.caja([48, 142], 17, 2, 2, 3, tono(1), false) + cil(K, 130, 142, 28, 70, tono(2))
        + curva('M214 62 L186 130 L222 146 L246 124 Z M214 62 L222 146', 'xf ' + tono(3)) + K.c(296, 112, 32, tono(4))
        + K.f(v.n1, K.t(50, 178, 'prisma', 's')) + K.f(v.n2, K.t(130, 178, 'cilindro', 's')) + K.f(v.n3, K.t(216, 178, 'pirámide', 's')) + K.f(v.n4, K.t(296, 178, 'esfera', 's')) + pie(v, K, 204);
    };
    // Caja de base 6 × 5 que se llena por capas.
    const capas = (v, K) => {
      const c = N(v.c);
      return tit(v, K) + XPK.caja([160, 196], 18, 6, 5, c, 'fa') + K.t(336, 96, `${c} ${c === 1 ? 'capa' : 'capas'}`, 'b ta', 'end') + pie(v, K, 224);
    };
    // Tarro de radio 5 y altura 7 (12 px por unidad).
    const tarro = (v, K) => tit(v, K) + cil(K, 170, 160, 60, 84, 'fa') + K.l(170, 76, 230, 76, 'lf gr') + K.t(200, 72, '5', 's tf') + K.f(v.h, K.l(244, 76, 244, 160, 'lm') + K.t(254, 124, v.num > 0.5 ? '7' : '?', 'b tg', 'start'))
      + K.f(v.base, K.t(100, 124, '25π', 'b', 'end')) + pie(v, K, 206);
    // Tanque de fondo 4 × 3 con agua hasta la altura n (en metros).
    const tanque = (v, K) => {
      const o = [186, 176], u = 24, I = (x, y, z) => XPK.iso(o, u, x, y, z), L = (P, Q) => K.l(...P, ...Q, 'lm');
      return tit(v, K) + K.f(v.ag, XPK.caja(o, u, 4, 3, v.n, 'fa', false)) + L(I(0, 0, 0), I(4, 0, 0)) + L(I(0, 0, 0), I(0, 3, 0)) + L(I(0, 0, 0), I(0, 0, 2.5)) + L(I(4, 0, 0), I(4, 0, 2.5)) + L(I(0, 3, 0), I(0, 3, 2.5))
        + L(I(0, 0, 2.5), I(4, 0, 2.5)) + L(I(0, 0, 2.5), I(0, 3, 2.5)) + K.t(250, 178, '4 m', 's') + K.t(140, 180, '3 m', 's') + K.f(v.num, K.t(336, 112, '1.5 m', 'b ta', 'end')) + pie(v, K, 214);
    };
    // Cilindro de 9 de alto (14 px) que recibe conos de la misma base.
    const vaciar = (v, K) => {
      const y = 180, H = 126, h = v.n * 14;
      return tit(v, K) + K.f(v.n > 0.05 ? 1 : 0, cil(K, 96, y, 46, h, 'fa')) + curva(`M50 ${y - H} V${y} A46 12.9 0 0 0 142 ${y} V${y - H}`, 'xl') + `<ellipse class="xl" cx="96" cy="${y - H}" rx="46" ry="12.9"/>`
        + cono(K, 250, y, 46, H, 'fg') + K.t(36, 122, '9', 's', 'end') + K.f(v.n > 0.5 ? 1 : 0, K.t(160, y - h + 5, N(v.n), 'b ta', 'start')) + pie(v, K, 222);
    };
    // Pirámide de base cuadrada de lado 3 y altura 10 (15 px por unidad).
    const piram = (v, K) => {
      const A = [138, 190], B = [183, 190], C = [201, 174], D = [156, 174], M = [169.5, 182], P = [169.5, 32];
      return tit(v, K) + K.p([A, B, C, D], 'fn') + K.p([A, B, P], 'fa') + K.p([B, C, P], 'fg') + K.t(160, 208, '3', 's') + K.t(206, 190, '3', 's')
        + K.f(v.al, K.l(...M, ...P, 'lf d') + K.t(214, 104, v.num > 0.5 ? 'altura 10' : 'altura ?', 'b tf', 'start')) + pie(v, K, 230);
    };
    // Cilindro, cono y esfera.
    const trio = (v, K) => {
      const k = N(v.k);
      let h = tit(v, K);
      if (k < 3) h += cil(K, 90, 160, 40, 48, k === 1 ? 'fa' : 'fn') + cono(K, 240, 160, 40, 48, k === 2 ? 'fg' : 'fn') + K.t(90, 188, 'cilindro', 's') + K.t(240, 188, 'cono', 's') + K.t(90, 92, '150π', 'b ta') + K.f(v.n2, K.t(240, 92, '50π', 'b tg'));
      else h += cil(K, 170, 166, 48, 96, 'fn') + K.c(170, 118, 48, 'fa') + K.t(70, 116, '432π', 'b', 'end') + K.f(v.n3, K.t(236, 124, '288π', 'b ta', 'start'));
      return h + pie(v, K, 212);
    };
    // Red desplegada de una caja de 7 × 4 de base y 3 de alto (13 px).
    const red = (v, K) => {
      const u = 13, x = 125, y = 28, cara = (f, X, Y, W, H, cls, s) => K.f(f, K.r(X, Y, W * u, H * u, cls, 0) + (s ? K.t(X + W * u / 2, Y + H * u / 2 + 5, s, 's') : ''));
      return tit(v, K) + cara(1, x, y, 7, 3, v.fr > 0.5 ? 'fg' : 'fn', v.fr > 0.5 ? '21' : '') + cara(1, x, y + 3 * u, 7, 4, v.ta > 0.5 ? 'fa' : 'fn', v.ta > 0.5 ? '28' : '') + cara(1, x, y + 7 * u, 7, 3, v.fr > 0.5 ? 'fg' : 'fn', v.fr > 0.5 ? '21' : '')
        + cara(1, x, y + 10 * u, 7, 4, v.ta > 0.5 ? 'fa' : 'fn', v.ta > 0.5 ? '28' : '') + cara(v.lados, x - 3 * u, y + 3 * u, 3, 4, v.co > 0.5 ? 'fo' : 'fn', v.co > 0.5 ? '12' : '') + cara(v.lados, x + 7 * u, y + 3 * u, 3, 4, v.co > 0.5 ? 'fo' : 'fn', v.co > 0.5 ? '12' : '')
        + K.t(x + 3.5 * u, y - 5, '7', 's tm') + K.t(x - 7, y + 1.5 * u + 5, '3', 's tm', 'end') + K.f(v.lados, K.t(x - 3 * u - 7, y + 5 * u + 5, '4', 's tm', 'end')) + pie(v, K, 232);
    };
    // Cubo: una cara y su arista.
    const dado = (v, K) => {
      const o = [170, 176], u = 16, I = (x, y, z) => XPK.iso(o, u, x, y, z);
      return tit(v, K) + XPK.caja(o, u, 5, 5, 5, 'fn', false) + K.f(v.cara, K.p([I(0, 0, 0), I(5, 0, 0), I(5, 0, 5), I(0, 0, 5)], 'fa') + K.t(205, 124, v.a > 0.5 ? '25' : '?', 'b'))
        + K.f(v.ar, K.l(...I(0, 0, 0), ...I(5, 0, 0), 'lf gr') + K.t(214, 180, v.l > 0.5 ? '5' : '?', 'b tf', 'start')) + pie(v, K, 212);
    };
    // Nevera de 50 × 30 × 40 con agua hasta las tres cuartas partes.
    const nevera = (v, K) => {
      const x = 90, y = 44, W = 150, H = 120;
      return tit(v, K) + K.f(v.ag, K.r(x, y + H / 4, W, 3 * H / 4, 'fa', 0)) + K.pl([[x, y], [x, y + H], [x + W, y + H], [x + W, y]], 'gr')
        + [1, 2, 3].map(i => K.f(v.mar, K.l(x - 6, y + H * i / 4, x + 6, y + H * i / 4, 'lg gr'))).join('') + K.t(x + W / 2, y + H + 18, '50 cm', 's') + K.t(x - 14, y + H / 2 + 5, '40 cm', 's', 'end') + K.t(x + W + 10, y + 16, 'fondo 30 cm', 's tm', 'start')
        + K.f(v.num, K.t(x + W + 12, y + 3 * H / 4, '30 cm', 'b ta', 'start')) + pie(v, K, 212);
    };
    // Copa cónica (punta abajo) con agua hasta un tercio de la altura.
    const copa = (v, K) => {
      const x = 150, y = 194, H = 150, R = 66, f = 1 / 3;
      return tit(v, K) + K.p([[x - R, y - H], [x + R, y - H], [x, y]], 'fn') + K.f(v.ag, K.p([[x - R * f, y - H * f], [x + R * f, y - H * f], [x, y]], 'fa'))
        + K.f(v.al, K.l(250, y, 250, y - H * f, 'lg gr') + K.t(258, y - H * f / 2 + 5, '1/3', 's tg', 'start') + K.l(304, y, 304, y - H, 'lm') + K.t(310, y - H / 2 + 5, '1', 's tm', 'start'))
        + K.f(v.ra, K.l(x, y - H * f, x + R * f, y - H * f, 'lf gr') + K.t(x + R * f + 14, y - H * f - 4, 'radio: 1/3', 's tf', 'start')) + pie(v, K, 222);
    };
    // 25.6 m³ en recipientes de 1 m³: 26 cubitos, el último a medio llenar.
    const reparte = (v, K) => {
      const n = N(v.n);
      let h = tit(v, K) + XPK.caja([48, 126], 15, 4, 2, 3.2, 'fa', false) + K.t(60, 160, '25.6 m³', 's');
      for (let i = 0; i < 26; i++) {
        const x = 122 + (i % 7) * 29, y = 50 + Math.floor(i / 7) * 29;
        if (i < n) h += K.r(x, y, 25, 25, i === 25 ? 'fn' : 'fg', 4) + (i === 25 ? K.r(x, y + 10, 25, 15, 'ff', 1) : '');
      }
      return h + K.f(v.cu > 0.5 ? 1 : 0, K.t(223, 186, n === 1 ? '1 recipiente' : `${n} recipientes`, 's')) + pie(v, K, 214);
    };
    const err6 = errores([['cono sin el tercio', 'base · altura ÷ 3'], ['litros = centímetros³', 'dividir entre 1 000'], ['volumen: factor 1 vez', 'volumen: factor 3 veces'], ['redondear hacia abajo', 'que quepa toda el agua']]);

    xpDetalla('pu-ge-6', {
      antes: [
        ['Desde cero: llenar un cuerpo',
          xpMira('dibujo', 'Empecemos desde cero. Una figura plana se cubre; un cuerpo, como una caja, **se llena**.', { dib: cubitos, v: { a: 1, b: 1, c: 1, t: '', r: '' }, alto: 214 }, [
            ['El volumen es el espacio que ocupa un cuerpo: lo que le cabe por dentro.', { t: 'volumen' }],
            ['Se cuenta en cubitos. Un cubito de 1 cm por lado es 1 centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
            ['Una fila de 5 cubitos tiene un volumen de 5.', { a: 5, r: '5 cubitos' }],
            ['Con 3 filas así se forma un piso de 15 cubitos. El punto · quiere decir «por».', { b: 3, r: '5 · 3 = 15' }],
            ['Dos pisos iguales guardan 30 cubitos.', { c: 2, r: '15 · 2 = 30' }],
            ['Largo, ancho y alto: las tres medidas que se multiplican en una caja.', { t: 'largo · ancho · alto', r: '5 · 3 · 2 = 30' }],
          ], 'Volumen: cubitos que caben. En una caja es largo por ancho por alto.'),
          cas('Una caja mide **6 por 2** de base y **4** de alto.', [['cubitos de un piso', '12'], ['cubitos de toda la caja', '48']], ['12', '48', '24', '8', '36'],
            'Primero el piso; después cuántos pisos hay.', '$6 \\cdot 2 = 12$ y $12 \\cdot 4 = 48$.')],
        ['Desde cero: nombres de los cuerpos',
          xpMira('dibujo', 'Para no perderse, hay que reconocer los **cuerpos** por su nombre.', { dib: cuerpos, v: { k: 0, n1: 0, n2: 0, n3: 0, n4: 0, t: '', r: '' }, alto: 210 }, [
            ['Un prisma recto repite su base hasta arriba. Una caja es un prisma.', { k: 1, n1: 1 }],
            ['Un cilindro es redondo y recto, como un tarro: sus dos tapas son círculos.', { k: 2, n2: 1 }],
            ['Una pirámide tiene base plana y termina en punta. Un cono es igual, de base redonda.', { k: 3, n3: 1 }],
            ['La esfera es una bola.', { k: 4, n4: 1 }],
            ['La base del cilindro es un círculo: π por radio por radio. El radio va del centro al borde.', { k: 2, t: 'base redonda', r: 'π · r · r' }],
            ['π, o «pi», vale cerca de 3.14. Se escribe π ≈ 3.14, y 5π es 5 por π.', { k: 0, t: 'π ≈ 3.14', r: '≈ dice «aproximadamente»' }],
          ], 'Prisma y cilindro: base repetida. Pirámide y cono: terminan en punta. Esfera: la bola.'),
          cas('¿Qué nombre recibe cada cuerpo?', [['una lata de atún', 'cilindro'], ['una naranja', 'esfera'], ['un gorro de fiesta', 'cono']], ['cilindro', 'esfera', 'cono', 'prisma', 'pirámide'],
            'Piensa en la forma de la base y en si termina en punta.', 'La lata es un cilindro, la naranja se parece a una esfera y el gorro es un cono.')],
      ],
      luego: {
        'Capas que se apilan': [
          ['Paso a paso: del volumen a la altura',
            xpMira('dibujo', 'Ahora al revés: nos dan el **volumen** y piden la altura.', { dib: capas, v: { c: 1, t: 'base 6 por 5', r: '' }, alto: 230 }, [
              ['Una caja tiene base de 6 por 5 y debe guardar 150 cubitos. ¿Cuántas capas?', { c: 1 }],
              ['Cada capa cubre la base: 6 por 5, que son 30 cubitos.', { r: '6 · 5 = 30 por capa' }],
              ['Con dos capas van 60, y con tres, 90.', { c: 3, r: '3 · 30 = 90' }],
              ['¿Cuántas veces cabe 30 en 150? 150 entre 30 son 5.', { c: 5, r: '150 ÷ 30 = 5' }],
              ['Como cada capa mide 1 de alto, la caja mide 5 de alto.', { r: 'altura: 5' }],
              ['Regla: la altura es el volumen entre el área de la base.', { t: 'altura = volumen ÷ base' }],
            ], 'Divide el volumen entre el área de la base y obtienes la altura.'),
            cas('Una caja de base **7 por 3** debe guardar **168** cubitos.', [['cubitos por capa', '21'], ['número de capas', '8']], ['21', '8', '10', '147', '16'],
              'Mira cuántos caben en un piso y cuántos pisos hacen falta.', '$7 \\cdot 3 = 21$ y $168 \\div 21 = 8$.')],
          ['Paso a paso: la altura de un tarro',
            xpMira('dibujo', 'En el **cilindro** la regla es la misma; solo cambia la base, que es un círculo.', { dib: tarro, v: { h: 0, num: 0, base: 0, t: '', r: '' }, alto: 212 }, [
              ['Un tarro de radio 5 debe guardar 175π. ¿Qué altura necesita?', { h: 1, t: 'volumen 175π' }],
              ['Su base es un círculo: π por 5 por 5, que son 25π.', { base: 1, r: 'π · 5 · 5 = 25π' }],
              ['El volumen es base por altura: 25π por la altura da 175π.', { r: '25π · altura = 175π' }],
              ['π está en los dos lados, así que basta dividir 175 entre 25.', { r: '175 ÷ 25 = 7' }],
              ['La altura del tarro es 7.', { num: 1, t: 'altura 7' }],
              ['Ojo: en la base va radio por radio, no el radio dos veces sumado.', { t: 'r · r, no r + r' }],
            ], 'Altura del cilindro: volumen entre π por radio por radio.'),
            cas('Un cilindro de **radio 3** debe tener volumen **72π**.', [['área de la base', '9π'], ['altura', '8']], ['9π', '8', '6π', '12', '24'],
              'La base lleva el radio dos veces multiplicando; después divide.', '$\\pi \\cdot 3 \\cdot 3 = 9\\pi$ y $72 \\div 9 = 8$.')],
          ['Paso a paso: litros y metros cúbicos',
            xpMira('dibujo', 'El agua se compra en **litros**, pero los tanques se miden en metros. Hay que traducir.', { dib: tanque, v: { n: 0.05, ag: 0, num: 0, t: '', r: '' }, alto: 220 }, [
              ['Un metro cúbico, m³, es un cubo de 1 metro por lado.', { t: '1 m³' }],
              ['Ahí caben 1 000 litros de agua: como mil botellas de un litro.', { t: '1 m³ = 1 000 litros' }],
              ['A un tanque de fondo 4 por 3 m se le echan 18 000 litros: son 18 m³.', { r: '18 000 ÷ 1 000 = 18' }],
              ['El fondo mide 12 metros cuadrados, m².', { r: '4 · 3 = 12' }],
              ['El nivel es el volumen entre el área del fondo: 18 entre 12, 1.5 m.', { n: 1.5, ag: 1, num: 1, r: '18 ÷ 12 = 1.5' }],
              ['En pequeño: 1 litro son 1 000 cm³, un cubo de 10 cm por lado.', { t: '1 litro = 1 000 cm³' }],
            ], 'Pasa los litros a metros cúbicos dividiendo entre 1 000 y luego divide entre el área del fondo.'),
            cas('Un tanque de fondo **5 por 3 m** recibe **12 000 litros**.', [['área del fondo (m²)', '15'], ['altura del agua (m)', '0.8']], ['15', '0.8', '8', '1.25', '80'],
              'Primero cambia de unidad; después reparte el volumen sobre el fondo.', '$5 \\cdot 3 = 15$; son 12 metros cúbicos y $12 \\div 15 = 0.8$.')],
        ],
        'Conos y pirámides: un tercio': [
          ['Paso a paso: vaciar conos',
            xpMira('dibujo', 'Veamos **hasta dónde sube** el agua cuando se vacían conos en un cilindro.', { dib: vaciar, v: { n: 0, t: '', r: '' }, alto: 228 }, [
              ['Un cilindro de altura 9 y un cono con la misma base y la misma altura.', { t: 'misma base y altura' }],
              ['El cono lleno, vaciado en el cilindro, llena un tercio.', { n: 3, t: 'un cono: un tercio', r: '9 ÷ 3 = 3' }],
              ['Un tercio, 1/3, es partir en tres y tomar una parte. El agua llega a 3.', { r: '1/3 de 9 es 3' }],
              ['Con un segundo cono sube hasta 6: son dos tercios, 2/3.', { n: 6, t: 'dos conos: 2/3', r: '2 · 3 = 6' }],
              ['Con el tercer cono llega a 9: el cilindro queda lleno.', { n: 9, t: 'tres conos: lleno', r: '3 · 3 = 9' }],
            ], 'Cada cono igual de base y altura sube el agua un tercio de la altura del cilindro.'),
            cas('Al vaciar **dos** conos llenos en un cilindro de su misma base y altura, el agua llega a **14**.', [['sube un solo cono', '7'], ['alto del cilindro', '21']], ['7', '21', '28', '42', '14'],
              'Reparte la subida entre los dos conos; piensa qué parte del cilindro es cada uno.', '$14 \\div 2 = 7$ es un tercio, así que el cilindro mide $3 \\cdot 7 = 21$.')],
          ['Paso a paso: la altura de una pirámide',
            xpMira('dibujo', 'La **pirámide** es la tercera parte del prisma. Usemos la regla al revés.', { dib: piram, v: { al: 0, num: 0, t: '', r: '' }, alto: 236 }, [
              ['Una pirámide de base cuadrada, de lado 3, debe tener volumen 30.', { al: 1, t: 'volumen 30' }],
              ['La base mide 3 por 3: 9.', { r: '3 · 3 = 9' }],
              ['Su volumen es un tercio de la base por la altura.', { r: '9 · altura ÷ 3 = 30' }],
              ['Un tercio de 9 es 3: cada unidad de altura aporta 3.', { r: '3 · altura = 30' }],
              ['30 entre 3 son 10: esa es la altura.', { num: 1, r: '30 ÷ 3 = 10' }],
              ['El prisma con esa base y esa altura valdría tres veces más: 90.', { t: 'prisma: 90', r: '9 · 10 = 90' }],
            ], 'Toma un tercio del área de la base y divide el volumen entre ese número.'),
            cas('Una pirámide de base cuadrada de **lado 9** tiene volumen **135**.', [['un tercio de la base', '27'], ['altura', '5']], ['27', '5', '81', '15', '1.7'],
              'Calcula la base, toma su tercera parte y mira cuántas veces cabe en el volumen.', '$81 \\div 3 = 27$ y $135 \\div 27 = 5$.')],
          ['Paso a paso: cilindro, cono y esfera',
            xpMira('dibujo', 'Los tres cuerpos redondos se calculan desde **el cilindro**. Basta saber qué fracción es cada uno.', { dib: trio, v: { k: 1, n2: 0, n3: 0, t: '', r: '' }, alto: 218 }, [
              ['Cilindro de radio 5 y altura 6: la base es 25π y por 6 da 150π.', { k: 1, t: 'el cilindro', r: '25π · 6 = 150π' }],
              ['Un cono con esa base y esa altura es un tercio: 50π.', { k: 2, n2: 1, t: 'el cono: 1/3', r: '150π ÷ 3 = 50π' }],
              ['Una esfera que cabe justa en un cilindro toca la tapa, el fondo y los lados.', { k: 3, t: 'la esfera justa', r: '' }],
              ['Esa esfera llena dos tercios del cilindro.', { t: 'la esfera: 2/3' }],
              ['Si ese cilindro vale 432π, un tercio es 144π y dos tercios son 288π.', { n3: 1, r: '2 · 144π = 288π' }],
              ['Resumen: cilindro, todo; esfera, dos tercios; cono, un tercio.', { r: 'todo, 2/3 y 1/3' }],
            ], 'Calcula el cilindro: el cono es su tercera parte y la esfera justa, dos terceras partes.'),
            cas('Calcula los tres volúmenes.', [['cilindro: radio 4, altura 3', '48π'], ['cono: radio 6, altura 5', '60π'], ['esfera en cilindro de 24π', '16π']], ['48π', '60π', '16π', '180π', '8π', '12π'],
              'Halla primero el cilindro de cada caso y toma la fracción que corresponda.', '$16\\pi \\cdot 3 = 48\\pi$; $36\\pi \\cdot 5 \\div 3 = 60\\pi$; $\\tfrac23 \\cdot 24\\pi = 16\\pi$.')],
        ],
        'La piel: desarrollar la caja': [
          ['Paso a paso: cada cara de la caja',
            xpMira('dibujo', 'Abramos una caja de **7 por 4** de base y **3** de alto, y midamos cada cara.', { dib: red, v: { lados: 0, ta: 0, fr: 0, co: 0, t: '', r: '' }, alto: 238 }, [
              ['Cada lado plano de la caja es una cara. Al abrirla se ven las seis.', { lados: 1 }],
              ['Tapa y fondo miden 7 por 4: 28 cada una.', { ta: 1, r: '7 · 4 = 28' }],
              ['Frente y atrás miden 7 por 3: 21 cada una.', { fr: 1, r: '7 · 3 = 21' }],
              ['Los dos costados miden 4 por 3: 12 cada uno.', { co: 1, r: '4 · 3 = 12' }],
              ['Una de cada clase suma 28 más 21 más 12: 61.', { r: '28 + 21 + 12 = 61' }],
              ['Hay dos de cada clase, así que toda la piel mide el doble: 122.', { r: '2 · 61 = 122' }],
            ], 'Calcula tapa, frente y costado; súmalos y duplica.'),
            cas('Una caja mide **8 por 5** de base y **2** de alto.', [['tapa', '40'], ['frente', '16'], ['costado', '10'], ['toda la piel', '132']], ['40', '16', '10', '132', '66', '80'],
              'Cada cara combina dos de las tres medidas, y cada clase aparece dos veces.', '$40 + 16 + 10 = 66$ y $2 \\cdot 66 = 132$.')],
          ['Paso a paso: del área a la arista',
            xpMira('dibujo', 'Con la piel de un **cubo** se descubre cuánto mide su arista, que es cada borde.', { dib: dado, v: { cara: 0, a: 0, ar: 0, l: 0, t: '', r: '' }, alto: 218 }, [
              ['Un cubo tiene 6 caras cuadradas iguales.', { t: 'seis caras iguales' }],
              ['Si toda la piel mide 150, cada cara mide 150 entre 6: 25.', { cara: 1, a: 1, r: '150 ÷ 6 = 25' }],
              ['La arista es el lado de ese cuadrado.', { ar: 1, t: 'la arista' }],
              ['Un cuadrado de área 25 tiene lado 5: es la raíz cuadrada, √25.', { l: 1, r: '√25 = 5' }],
              ['Con la arista sale el volumen: 5 por 5 por 5, que se escribe 5³.', { t: 'volumen', r: '5³ = 125' }],
              ['El orden importa: primero entre 6 y después la raíz.', { t: 'primero ÷ 6, luego √' }],
            ], 'Divide la piel entre 6, saca la raíz cuadrada y tienes la arista.'),
            cas('La piel de un cubo mide **294**.', [['área de una cara', '49'], ['arista', '7'], ['volumen', '343']], ['49', '7', '343', '36', '294', '21'],
              'Reparte entre las caras, busca el lado del cuadrado y multiplícalo tres veces.', '$294 \\div 6 = 49$, $\\sqrt{49} = 7$ y $7^3 = 343$.')],
          ['Paso a paso: llenar una fracción',
            xpMira('dibujo', 'A veces el recipiente no se llena entero, sino hasta una **fracción** de su altura.', { dib: nevera, v: { ag: 0, mar: 0, num: 0, t: '', r: '' }, alto: 218 }, [
              ['Una nevera de caja mide 50 cm por 30 cm, y 40 cm de alto.', { t: 'una nevera' }],
              ['Tiene agua hasta las tres cuartas partes de su altura: 3/4.', { mar: 1, ag: 1, t: 'hasta 3/4' }],
              ['40 entre 4 son 10, y por 3 son 30 cm: esa es la altura del agua.', { num: 1, r: '40 ÷ 4 · 3 = 30' }],
              ['El agua es otra caja: 50 por 30 por 30, que son 45 000 cm³.', { r: '50 · 30 · 30 = 45 000' }],
              ['Cada 1 000 cm³ son un litro: hay 45 litros.', { r: '45 000 ÷ 1 000 = 45' }],
              ['La altura que se usa es la del agua, no la del recipiente.', { t: 'altura del agua' }],
            ], 'Halla primero la altura del agua, luego su volumen y al final cambia a litros.'),
            cas('A una pecera de **80 por 30 cm** y **50** de alto le faltan **30 cm** de agua para llenarse.', [['altura del agua', '20'], ['volumen en cm³', '48 000'], ['litros', '48']], ['20', '48 000', '48', '120 000', '480', '30'],
              'Halla primero hasta dónde llega el agua y solo entonces multiplica.', '$50 - 30 = 20$; $80 \\cdot 30 \\cdot 20 = 48\\,000$; son 48 litros.')],
          ['Paso a paso: cuerpos semejantes',
            xpMira('dibujo', 'Dos cuerpos son **semejantes** si tienen la misma forma en distinto tamaño.', { dib: copa, v: { ag: 0, al: 0, ra: 0, t: '', r: '' }, alto: 228 }, [
              ['Una copa en forma de cono, con la punta abajo.', { t: 'la copa' }],
              ['Tiene agua hasta un tercio de su altura. El agua forma un cono pequeño.', { ag: 1, al: 1, t: 'agua: otro cono' }],
              ['Es semejante a la copa: su altura es un tercio y su radio también.', { ra: 1, t: 'misma forma' }],
              ['El volumen usa radio, radio y altura: el factor entra tres veces.', { r: 'factor tres veces' }],
              ['Un tercio por un tercio por un tercio es un veintisieteavo: 1/27.', { r: '1/3 · 1/3 · 1/3 = 1/27' }],
              ['En esa copa cabrían 27 de esos cononcitos de agua.', { t: 'solo 1/27 de la copa' }],
            ], 'En cuerpos semejantes, el volumen cambia con el factor usado tres veces.'),
            cas('Otra copa igual de forma tiene agua hasta la **cuarta parte** de su altura. Di qué fracción de la copa es cada cosa.', [['radio del agua', '1/4'], ['volumen del agua', '1/64']], ['1/4', '1/64', '1/16', '1/12', '1/3'],
              'El radio crece igual que la altura; el volumen usa ese factor tres veces.', 'El radio es $\\tfrac14$ y el volumen, $\\left(\\tfrac14\\right)^3 = \\tfrac1{64}$.')],
          ['Paso a paso: cuántos recipientes',
            xpMira('dibujo', 'Si hay que repartir agua en **recipientes iguales**, no puede quedar nada por fuera.', { dib: reparte, v: { n: 0, cu: 0, t: '', r: '' }, alto: 220 }, [
              ['Una alberca en forma de caja mide 4 m por 2 m y tiene 3.2 m de agua.', { t: '4 m, 2 m y 3.2 m' }],
              ['Su volumen es 4 por 2, que son 8, y 8 por 3.2.', { r: '4 · 2 · 3.2' }],
              ['Eso da 25.6 metros cúbicos de agua.', { r: '8 · 3.2 = 25.6' }],
              ['Se pasa a cubos de 1 m³. Con 25 cubos queda agua por fuera.', { n: 25, cu: 1, t: '25 no alcanzan' }],
              ['Esos 0.6 m³ que sobran necesitan otro cubo: son 26.', { n: 26, t: 'hacen falta 26', r: 'se redondea hacia arriba' }],
            ], 'Calcula el volumen, divide entre lo que cabe en cada recipiente y redondea hacia arriba.'),
            cas('¿Cuántos recipientes hacen falta, como mínimo?', [['18.3 m³ en cubos de 1 m³', '19'], ['41 litros en jarras de 6', '7']], ['19', '7', '18', '6', '5'],
              'Mira si la división es exacta; si sobra algo, también hay que guardarlo.', 'Con 18 sobran 0.3, así que son 19. Con 6 jarras caben 36: hacen falta 7.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** más repetidos con volúmenes.', { dib: err6, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: olvidar el tercio en conos y pirámides.', { f1: 1 }],
              ['Error 2: dar centímetros cúbicos como si fueran litros. Divide entre 1 000.', { f2: 1 }],
              ['Error 3: creer que el volumen crece igual que el largo. El factor va tres veces.', { f3: 1 }],
              ['Error 4: redondear hacia abajo cuando toda el agua debe caber.', { f4: 1 }],
              ['Pregunta siempre: ¿piden cubrir, que es piel, o llenar, que es volumen?', { t: 'cubrir o llenar' }],
            ], 'El tercio, las unidades, el factor tres veces y el redondeo hacia arriba.'),
            cas('Dos cuentas sin trampas.', [['cono de radio 3, altura 7', '21π'], ['arista doble: volumen por', '8']], ['21π', '63π', '8', '2', '6'],
              'El cono es una parte del cilindro; al duplicar la arista, el factor entra tres veces.', '$9\\pi \\cdot 7 \\div 3 = 21\\pi$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
        ],
      },
      practica: {
        'Paso a paso: del volumen a la altura': ['capas-caja'],
        'Paso a paso: la altura de un tarro': ['cilindro-altura'],
        'Paso a paso: litros y metros cúbicos': ['litros-nivel'],
        'Paso a paso: vaciar conos': ['cono-agua'],
        'Paso a paso: la altura de una pirámide': ['piramide-altura'],
        'Paso a paso: cilindro, cono y esfera': ['llena-tanque'],
        'Paso a paso: cada cara de la caja': ['caras-caja'],
        'Paso a paso: del área a la arista': ['cubo-arista'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Capas, cilindros, litros, conos, pirámides, esferas, la piel y cómo crece el volumen.',
    });
  }
}
;
//#archivo js/explora-det-pu-ie.js
// Lecciones muy detalladas del mundo «pu-ie» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Preuniversitario · Información explícita, para quien casi no sabe nada: se construye sobre «Antes de leer» y «Tipos de texto».
// Cada capítulo explica despacio, termina en «tu turno» y los ejercicios van intercalados (`practica`). La escena es la hoja.
{
  const P = lineas => lineas.map(t => [t]);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const toca = (texto, paras, meta, pista, idea, extra) => xpHaz('hoja', texto, { modo: 'toca', paras, meta, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', paras, meta, pista }, idea);
  // Cada línea recibe un rótulo en el margen; si sobran rótulos, no se usan.
  const margen = (texto, lineas, rotulos, meta, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'margen', paras: P(lineas), rotulos, meta, pista }, idea);

  // ------------------------------------------------------------------------------------------------------ pu-ie-1 Ubicar datos
  xpDetalla('pu-ie-1', {
    antes: [
      ['Desde cero: qué es un dato',
        mira('Empecemos desde cero. Un **dato** es una pieza concreta de información, de las que se pueden **señalar con el dedo**. Mira este aviso.',
          { paras: P(['El puente colgante se estrenó un domingo.', 'Lo construyeron los vecinos de La Cima.', 'Mide cuarenta metros de largo.', 'Queda detrás de la escuela.', 'Es muy bonito.']) }, [
            ['«Un domingo» responde **cuándo**: es un dato de tiempo.', { luz: [0], nota: { 0: 'cuándo' } }],
            ['«Los vecinos de La Cima» responde **quién** lo hizo.', { luz: [1], nota: { 1: 'quién' } }],
            ['«Cuarenta metros» responde **cuánto**: un número con su medida.', { luz: [2], nota: { 2: 'cuánto' } }],
            ['«Detrás de la escuela» responde **dónde**.', { luz: [3], nota: { 3: 'dónde' } }],
            ['«Muy bonito» es un parecer: otro puede pensar distinto. No es un dato que se mida.', { luz: [4], nota: { 4: 'parecer' } }],
            ['Un dato **explícito** es el que está escrito con todas las letras.', { luz: [0, 1, 2, 3] }],
          ], 'Un dato responde quién, cuándo, dónde o cuánto. Explícito significa que está escrito.'),
        margen('Pon al margen qué pregunta responde cada oración. Sobra un rótulo.',
          ['La reunión será en el salón comunal.', 'La convocó la señora Dolores.', 'Empieza a las tres de la tarde.'],
          ['quién', 'cuándo', 'dónde', 'cuánto'], [2, 0, 1],
          'Hazle a cada oración las cuatro preguntas y quédate con la que su dato contesta.',
          'Saber qué clase de dato es ayuda a saber qué buscar.')],
      ['Desde cero: la pregunta manda',
        mira('Antes de volver al texto, lee bien la **pregunta**. Ella te dice **qué clase de dato** buscar, como una lista de mercado.',
          { paras: P(['¿**Cuántas** personas caben en la lancha?', '¿**En qué puerto** atraca?', '¿**A qué hora** zarpa?', '¿**Quién** la maneja?']) }, [
            ['Zarpar es salir un barco o una lancha. Atracar es arrimarla a la orilla.', { luz: [1, 2] }],
            ['«Cuántas» pide un número: busca cifras, o sea, cantidades.', { luz: [0], sello: { 0: 'número' } }],
            ['«En qué puerto» pide un lugar con nombre.', { luz: [1], sello: { 1: 'lugar' } }],
            ['«A qué hora» pide un momento: busca relojes, «mañana» o «tarde».', { luz: [2], sello: { 2: 'hora' } }],
            ['«Quién» pide una persona o un grupo.', { luz: [3], sello: { 3: 'persona' } }],
            ['La primera palabra de la pregunta ya te dice qué pinta tiene la respuesta.'],
          ], 'La pregunta anuncia la pista: un número, un lugar, un momento o una persona.'),
        toca('Un **galón** es una medida de líquidos. ¿Cuánta **gasolina** gasta la lancha en un viaje? Subraya la respuesta.',
          P(['Caben dieciocho personas.', 'Zarpa a las cinco.', 'En cada viaje se van tres galones.', 'Pasa por dos veredas.']), [2],
          'Hay varios números. Pregunta de cada uno qué está contando: ¿combustible, gente, horas o lugares?',
          'No basta con que haya un número: tiene que medir lo que se pregunta.')],
    ],
    luego: {
      'La palabra clave': [
        ['Paso a paso: del comienzo al párrafo',
          mira('En un texto largo no se relee todo. El **comienzo** de cada párrafo anuncia de qué habla, como el letrero de un pasillo.',
            { paras: P(['El primer sábado de agosto, el cerro se llenó de cometas…', 'Para armar una buena cometa se necesitan…', 'Los premios se entregaron…', 'No todo salió bien:…']) }, [
              ['Solo vemos cómo empieza cada párrafo. Con eso se apuesta dónde está cada dato.'],
              ['Pregunta: ¿qué materiales se usan? La palabra clave es «materiales».'],
              ['Ningún comienzo la repite, pero «para armar» promete hablar de eso: el 2.', { luz: [1], nota: { 1: 'materiales' } }],
              ['Pregunta: ¿qué dificultad hubo? «No todo salió bien» anuncia problemas.', { luz: [3], nota: { 3: 'dificultad' } }],
              ['Pregunta: ¿quién recibió trofeo? Los trofeos van con los premios.', { luz: [2], nota: { 2: 'ganadores' } }],
              ['Después de apostar, se abre ese párrafo y se confirma con los ojos.'],
            ], 'El comienzo no tiene que repetir tu palabra: basta con que prometa ese tema.'),
          margen('Un texto sobre una granja de lombrices que hace abono, alimento para la tierra. Pon a cada comienzo su pregunta.',
            ['«La idea nació cuando…»', '«Alimentarlas no cuesta mucho:…»', '«El abono se ofrece en…»'],
            ['¿Dónde se consigue?', '¿Cómo empezó todo?', '¿Qué comen?', '¿Quién pintó el letrero?'], [1, 2, 0],
            'Piensa qué respuesta podría venir después de los puntos suspensivos de cada comienzo.',
            'Un comienzo y una pregunta se juntan por el sentido, no por palabras idénticas.')],
        ['Paso a paso: otra palabra, mismo sentido',
          mira('A veces se dice lo mismo con **palabras distintas**. Dos palabras que significan casi igual se llaman **sinónimos**.',
            { paras: P(['El tanque del pueblo es antiguo.', 'Los vecinos colaboraron en la limpieza.', 'En agosto el agua fue escasa.']) }, [
              ['Un sinónimo ocupa el lugar de otra palabra sin cambiar lo que se dice.'],
              ['Pon «viejo» donde dice «antiguo»: la oración informa lo mismo.', { luz: [0], nota: { 0: 'viejo' } }],
              ['Colaborar es ayudar en un trabajo de varios. Cabe «ayudaron».', { luz: [1], nota: { 1: 'ayudaron' } }],
              ['«Escasa» quiere decir que había poca.', { luz: [2], nota: { 2: 'poca' } }],
              ['¿Y «sucia» por «escasa»? Hablaría de la limpieza, no de cuánta agua hubo.', { luz: [2] }],
              ['Si hay un «no» delante, se queda: «no es antiguo» pasa a «no es viejo».', { luz: [0] }],
              ['Método: pon la palabra nueva, lee todo y revisa que no entre ni salga ninguna idea.'],
            ], 'Un sinónimo sirve solo si, puesto en la oración, dice exactamente lo mismo.'),
          margen('Pon al margen la palabra que dice lo mismo que la resaltada. Sobran dos.',
            ['El sendero es **angosto**.', 'El guía **inició** el recorrido.', 'Fue una caminata **extensa**.'],
            ['empezó', 'estrecho', 'larga', 'empinado', 'canceló'], [1, 0, 2],
            'Cambia la palabra resaltada por cada rótulo y lee: ¿se sigue informando lo mismo?',
            'Se prueba cada palabra en la oración: solo una conserva el sentido.')],
        ['Paso a paso: a qué señala',
          mira('Muchas palabras **señalan** algo ya nombrado, como un dedo. Para saber qué señalan, fíjate en el **número** y el **género**.',
            { paras: P(['Las turistas recibieron unos folletos doblados.', 'Guardamos los remos en la caseta y la cerramos con candado.']) }, [
              ['Singular es uno solo, como «remo». Plural es varios, como «remos».'],
              ['El género dice si es masculino («el remo») o femenino («la caseta»).'],
              ['«Doblados» es plural y masculino. ¿Qué cosa nombrada es así?', { luz: [0] }],
              ['«Turistas» va con «las»: no encaja. Los doblados son los folletos.', { luz: [0], sello: { 0: 'los folletos' } }],
              ['En la otra, «la» es una sola y femenina: algo que se cierra con candado.', { luz: [1] }],
              ['«Remos» no coincide. Lo que se cierra es la caseta.', { luz: [1], sello: { 1: 'la caseta' } }],
              ['Dos pruebas juntas: que coincidan número y género, y que tenga sentido.'],
            ], 'Para hallar a qué señala una palabra se usan el número, el género y el sentido.'),
          margen('Pon al margen a qué señala la palabra resaltada. Sobra un rótulo.',
            ['La monitora entregó los chalecos ya **inflados**.', 'Amarramos el bote a una estaca y **la** hundimos más.', 'Las niñas pidieron binóculos y **los** compartieron.'],
            ['la estaca', 'los chalecos', 'los binóculos', 'la monitora'], [1, 0, 2],
            'Mira si la palabra resaltada es de uno o de varios, si es masculina o femenina, y prueba cada opción.',
            'El número y el género descartan; el sentido confirma.')],
      ],
      'Datos que se juntan': [
        ['Paso a paso: la cuenta en palabras',
          mira('Cuando la respuesta no está escrita, arma primero **la cuenta con palabras**. Así sabes qué oraciones necesitas buscar.',
            { paras: P(['La lancha hizo seis viajes el sábado.', 'En cada viaje llevó catorce pasajeros.', 'El motor es nuevo.', 'El domingo hizo nueve viajes.']) }, [
              ['Pregunta: ¿cuántos pasajeros cruzaron el sábado? Ninguna oración lo dice.'],
              ['La cuenta: los pasajeros de un viaje, repetidos tantas veces como viajes hubo.'],
              ['Primera pieza: el sábado hubo seis viajes.', { luz: [0], sello: { 0: 'viajes' } }],
              ['Segunda pieza: catorce por viaje. Seis veces catorce son 84.', { luz: [1], sello: { 1: 'por viaje' } }],
              ['El motor y el domingo son ciertos, pero la cuenta no los pide.', { luz: [2, 3], tacha: [2, 3] }],
              ['Y «¿cuántos no son…?» pide restar: de 20 chalecos, 5 son rojos; no son rojos 15.'],
            ], 'Escribe la cuenta con palabras: cada pieza te dice qué oración debes buscar.'),
          toca('¿Cuánta plata se recogió con las entradas? Subraya las **dos** oraciones necesarias.',
            P(['Entraron noventa personas.', 'La función empezó a las siete.', 'Cada boleta costó cuatro mil pesos.', 'El salón tiene ciento veinte sillas.']), [0, 2],
            'Di la cuenta: cuánta gente pagó y cuánto pagó cada uno. Las sillas no son personas que entraron.',
            'Los números que sobran se parecen a los que sirven: revisa qué cuenta cada uno.')],
        ['Paso a paso: preguntas con EXCEPTO',
          mira('Ya conoces **EXCEPTO**: pide la opción que **no** cumple. Aquí hay una trampa: palabras que sí aparecen, pero hablando de otra cosa.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: P(['Cada lunes, la emisora escolar graba en un salón forrado con cajas de huevos.', 'Luego los alumnos editan el audio en un computador donde la tesorera lleva las cuentas del colegio.', 'a. Grabar en un cuarto forrado', 'b. Arreglar el sonido en un computador', 'c. Llevar las cuentas del colegio']) }, [
              ['La pregunta: «Los alumnos hacen lo siguiente, EXCEPTO». Busquemos cada opción.'],
              ['«Cuarto forrado» es el «salón forrado»: otras palabras, el mismo hecho.', { luz: [0, 2], nota: { 2: 'párrafo 1' } }],
              ['«Arreglar el sonido» es «editar el audio»: está en el párrafo 2.', { luz: [1, 3], nota: { 3: 'párrafo 2' } }],
              ['«Las cuentas del colegio» aparece tal cual. ¡Cuidado!', { luz: [4] }],
              ['Quien lleva esas cuentas es la tesorera, no los alumnos.', { luz: [1, 4] }],
              ['Esa es la respuesta. Que las palabras estén escritas no basta.', { luz: [4], nota: { 4: 'no es de ellos' } }],
            ], 'Busca cada opción por su sentido y revisa quién lo hizo y cuándo.'),
          toca('«Rubiela amasa a mano y hornea en leña; su primo reparte el pan en moto». Rubiela hace todo, **EXCEPTO**:',
            P(['Trabajar la masa con las manos.', 'Repartir en moto.', 'Hornear con fuego de madera.']), [1],
            'Busca cada opción en la oración y fíjate quién es el que lo hace.',
            'Algo puede estar escrito y ser de otra persona.')],
      ],
      'Ni más ni menos que lo escrito': [
        ['Paso a paso: tres escalones',
          mira('Una afirmación puede estar en tres **escalones**: el texto **la dice**, **se deduce** de él, o **ni lo uno ni lo otro**.',
            { paras: P(['El sendero del parque mide un kilómetro y medio.', 'La pista del colegio, en cambio, tiene novecientos metros.', 'Al salir, la celadora cerró el portón con llave.', 'Los dos lugares abren a las seis.']) }, [
              ['**Lo dice**: «La pista tiene novecientos metros». Se señala la línea.', { luz: [1] }],
              ['**Se deduce**, o sea, queda obligado: «El sendero es más largo que la pista».', { luz: [0, 1] }],
              ['Un kilómetro son 1 000 metros; kilómetro y medio, 1 500. Es más que 900.', { luz: [0, 1] }],
              ['Una pista también obliga: si cerró con llave, el portón tiene cerradura.', { luz: [2] }],
              ['**Ninguno**: «La pista queda junto al sendero». Nada dice dónde queda cada uno.', { luz: [0, 1] }],
              ['Prueba: ¿podría ser falso aunque el texto sea cierto? Entonces no se deduce.'],
            ], 'Lo dicho se señala; lo deducido queda obligado; lo demás podría ser falso.'),
          margen('«El bus llega a las seis y diez; el colegio abre a las seis y media. Rita viaja en ese bus». Pon el escalón.',
            ['Rita va en el bus más cómodo.', 'Rita toma ese bus.', 'El bus llega antes de que abran.'],
            ['lo dice', 'se deduce', 'ni lo uno ni lo otro'], [2, 0, 1],
            'Señala la que está escrita, compara las dos horas y mira si alguien habló de comodidad.',
            'Comparar dos datos permite deducir; lo que nadie dijo ni comparó queda por fuera.')],
        ['Paso a paso: la oración que desmiente',
          mira('**Desmentir** es mostrar que algo es falso. Se hace con una oración del texto que **no puede ser cierta** junto con la opción.',
            { letras: ['1', '2', '3', 'X'], paras: P(['En el cine del parque la entrada es libre; quien quiera, deja una moneda.', 'La pantalla es una sábana amarrada entre dos palos.', 'Si llueve, la función pasa al sábado siguiente.', 'Opción: «Hay que comprar boleta para entrar».']) }, [
              ['La opción X habla de pagar. Busquemos una oración sobre ese mismo asunto.', { luz: [3] }],
              ['La 1 habla de la entrada: es el mismo asunto.', { luz: [0] }],
              ['«Libre» y «hay que comprar boleta» chocan: no pueden ser ciertas a la vez.', { luz: [0, 3], nota: { 0: 'desmiente' } }],
              ['La sábana es cierta, pero no dice nada de pagar. No desmiente.', { luz: [1] }],
              ['La moneda es voluntaria, «quien quiera»: nadie está obligado a dar nada.', { luz: [0] }],
              ['Las palabras fuertes de una opción, como «hay que» o «nunca», son su punto débil.', { luz: [3] }],
            ], 'Desmiente la oración que habla del mismo asunto y choca con la opción.'),
          margen('Dos opciones falsas sobre un vivero, lugar donde se crían matas. Pon la oración que desmiente cada una.',
            ['«El vivero abre los lunes».', '«Allí las matas se consiguen pagando».'],
            ['«Atiende de martes a domingo»', '«Los niños riegan con regaderas»', '«Las matas se prestan, no se venden»'], [0, 2],
            'Para cada opción busca la oración que hable de lo mismo: los días de atención o cómo se consiguen las matas.',
            'Cada opción falsa cae con la oración de su propio asunto.')],
        ['Paso a paso: dejar solo lo necesario',
          mira('Un **resumen** guarda lo esencial. Para hallarlo, hazle al texto tres preguntas: **qué se hizo**, **qué se encontró** y **para qué sirvió**.',
            { paras: P(['Un grupo de grado once pesó durante un mes las sobras del almuerzo.', 'Usaron una báscula prestada por la droguería.', 'Descubrieron que la sopa era lo que más se botaba.', 'Con eso, la cocina empezó a servir porciones a la medida.', 'Anotaban en un cuaderno de espiral.']) }, [
              ['¿Qué se hizo? Pesar las sobras. Sin eso no se entiende nada.', { luz: [0], sello: { 0: 'qué se hizo' } }],
              ['¿Qué se encontró? Que la sopa era lo que más se botaba.', { luz: [2], sello: { 2: 'qué se halló' } }],
              ['¿Para qué sirvió? Para cambiar las porciones.', { luz: [3], sello: { 3: 'para qué' } }],
              ['La báscula prestada es un detalle: si la quitas, las tres respuestas siguen.', { luz: [1], tacha: [1] }],
              ['El cuaderno de espiral, igual: fuera.', { luz: [4], tacha: [4] }],
              ['Un detalle puede ser exacto y curioso, y aun así sobrar en el resumen.'],
            ], 'Se queda lo que responde qué se hizo, qué se halló o para qué; lo demás se tacha.'),
          tacha('Un club cuenta aves en un humedal, terreno cubierto de agua poco honda. **Tacha** las dos líneas que sobran.',
            P(['El club contó las aves del humedal cada domingo.', 'Los binóculos del club son verdes.', 'Halló que en mayo llegan patos de muy lejos.', 'La sede queda en un segundo piso.', 'Con la lista, pidió que no rellenaran el humedal.']), [1, 3],
            'Haz las tres preguntas a cada línea. Las que no contestan ninguna son las que salen.',
            'Tres preguntas deciden: lo que no contesta ninguna, sale.')],
        ['Errores comunes al ubicar datos',
          mira('Antes del problema, cuatro **tropiezos** comunes al buscar datos. Cada uno tiene arreglo.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Contesto de memoria, ya lo leí».', '«Si veo la palabra, esa es la respuesta».', '«Si hay un número, es el que piden».', '«Si lo pidieron, ya ocurrió».']) }, [
              ['A falla: la memoria mezcla cifras. Vuelve a la línea y mírala.', { luz: [0], tacha: [0] }],
              ['B falla: la palabra puede hablar de otra persona o de otro momento.', { luz: [1], tacha: [1] }],
              ['C falla: un texto trae varios números. Revisa qué cuenta cada uno.', { luz: [2], tacha: [2] }],
              ['D falla: pedir, planear o prometer no es hacer.', { luz: [3], tacha: [3] }],
              ['El remedio es señalar con el dedo y comparar con lo que te preguntan.'],
            ], 'Ni memoria, ni palabra suelta, ni número cualquiera: se compara lo preguntado con lo escrito.'),
          toca('¿Cuántos libros **llegaron ya** a la sala de lectura? Un **tomo** es un libro. Subraya la respuesta.',
            P(['La sala tiene doce mesas para leer libros.', 'En julio piensan encargar cien libros.', 'Se recibieron cuarenta y cinco tomos en dos cajas.']), [2],
            'Hay tres números. Pregunta de cada uno qué cuenta y si eso ya pasó.',
            'Revisa qué cuenta cada número y si de verdad ya ocurrió.')],
      ],
    },
    practica: {
      'Paso a paso: del comienzo al párrafo': ['donde-mirar'],
      'Paso a paso: otra palabra, mismo sentido': ['cambia-palabra'],
      'Paso a paso: a qué señala': ['tira-referente'],
      'Paso a paso: la cuenta en palabras': ['subraya-rasgo'],
      'Paso a paso: preguntas con EXCEPTO': ['sella-parrafo'],
      'Paso a paso: tres escalones': ['dice-deduce'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
      'Paso a paso: dejar solo lo necesario': ['tacha-resumen'],
    },
    cierre: 'Mira qué dato piden, apuesta el párrafo, compara por sentido y revisa quién, cuánto y si de verdad ocurrió.',
  });

  // ------------------------------------------------------------------------------------------------------ pu-ie-2 Paráfrasis
  xpDetalla('pu-ie-2', {
    antes: [
      ['Desde cero: una idea, dos vestidos',
        mira('Empecemos desde cero. Una misma idea se puede **decir de varias formas**, como una persona que cambia de ropa y sigue siendo ella.',
          { paras: P(['La cena ya está lista.', 'La cena ya quedó preparada.', 'La cena ya está fría.', 'Ya terminaron de preparar la cena.']) }, [
            ['**Parafrasear** es volver a decir una idea con otras palabras.', { luz: [0] }],
            ['La segunda avisa lo mismo: «preparada» ocupa el lugar de «lista».', { luz: [0, 1], nota: { 1: 'misma idea' } }],
            ['La tercera usa casi las mismas palabras, pero informa otra cosa.', { luz: [0, 2], nota: { 2: 'otra idea' } }],
            ['La cuarta cambia el orden y las palabras, y sigue diciendo que está lista.', { luz: [0, 3], nota: { 3: 'misma idea' } }],
            ['Parecerse en las palabras no es decir lo mismo. Lo que manda es la información.'],
            ['Pregunta para comprobar: ¿una de las dos informa algo que la otra no?'],
          ], 'Parafrasear cambia las palabras sin cambiar lo que se informa.'),
        toca('Original: «El almacén no abre los domingos». Subraya la que **dice lo mismo**.',
          P(['El almacén abre solo los domingos.', 'Los domingos el almacén permanece cerrado.', 'El almacén no abre los lunes.', 'Los domingos el almacén cierra temprano.']), [1],
          'Compara qué informa cada una: ¿qué pasa con el almacén y en qué día?',
          'Otras palabras valen si el hecho y el día siguen iguales.')],
      ['Desde cero: palabras que miden',
        mira('Algunas palabritas **miden**: dicen cuántos, cada cuánto o qué tan seguro. Imagina un salón de treinta estudiantes.',
          { paras: P(['Cuántos: ninguno, pocos, la mitad, la mayoría, todos', 'Cada cuánto: nunca, a veces, a menudo, siempre', 'Qué tan seguro: quizá, probablemente, sin duda']) }, [
            ['«Pocos» pueden ser tres o cuatro; «la mitad», quince.', { luz: [0] }],
            ['«La mayoría» es más de la mitad: dieciséis o más, sin llegar a todos.', { luz: [0] }],
            ['«A veces» es en algunas ocasiones; «a menudo», muchas; «siempre», sin falta.', { luz: [1] }],
            ['«Quizá» duda. «Probablemente» cree que sí. «Sin duda» asegura.', { luz: [2] }],
            ['«Un poco» y «del todo» también miden: calmar un dolor no es quitarlo.'],
            ['Cambiar una de estas palabras cambia el mensaje, aunque lo demás quede igual.'],
          ], 'Cuántos, cada cuánto y qué tan seguro: tres cosas que una paráfrasis debe respetar.'),
        margen('En un salón de treinta, pon al margen la palabra que corresponde. Sobra una.',
          ['Llegaron veintidós.', 'No llegó nadie.', 'Llegaron los treinta.'],
          ['todos', 'la mayoría', 'pocos', 'ninguno'], [1, 3, 0],
          'Compara cada cantidad con treinta y con su mitad, que es quince.',
          'Cada cantidad tiene su palabra, y «la mayoría» no llega a ser «todos».')],
    ],
    luego: {
      'Lo mismo, con otras palabras': [
        ['Paso a paso: cambiar sin subir el volumen',
          mira('Al cambiar una palabra, conserva su **fuerza**. No es igual asegurar algo que insinuarlo, como no es igual gritar que susurrar.',
            { paras: P(['La junta intentó arreglar la fuente.', 'La revisión confirmó la falla.', 'El ruido podría venir del motor.', 'El celador normalmente llega temprano.']) }, [
              ['Intentar es tratar de hacer algo: no dice que se haya logrado.', { luz: [0], nota: { 0: 'trató de' } }],
              ['Cambiarlo por «logró» subiría la fuerza: de tratar pasaría a conseguir.', { luz: [0] }],
              ['Confirmar es comprobar que algo es cierto: ahí sí se asegura.', { luz: [1], nota: { 1: 'comprobó' } }],
              ['«Podría» deja la duda abierta: puede que sí, puede que no.', { luz: [2], nota: { 2: 'duda' } }],
              ['Cambiarlo por «viene» borraría la duda: ya no sería lo mismo.', { luz: [2] }],
              ['«Normalmente» cuenta una costumbre: pasa muchas veces, sin ser obligación.', { luz: [3], nota: { 3: 'costumbre' } }],
              ['Antes de cambiar, pregunta: ¿asegura, duda, intenta o cuenta una costumbre?'],
            ], 'La palabra nueva debe asegurar, dudar o intentar tanto como la original.'),
          margen('Pon al margen la expresión que conserva la fuerza de la resaltada. Sobran dos.',
            ['El equipo **procuró** terminar a tiempo.', '**Quizás** vuelva mañana.', 'Los sábados **por lo general** almuerza en casa.'],
            ['tal vez', 'hizo lo posible por', 'casi siempre', 'logró', 'con toda seguridad'], [1, 0, 2],
            'Pregunta a cada oración si intenta, duda o cuenta algo que pasa muchas veces.',
            'Intentar no es lograr, y una duda no se vuelve certeza.')],
      ],
      'El alcance': [
        ['Paso a paso: tres medidas, tres topes',
          mira('Imagina una **perilla** con varios topes, como la de una estufa. Una paráfrasis fiel la deja **justo donde la puso el texto**.',
            { paras: P(['Texto: «Casi ningún puesto bajó sus precios, y uno hasta los duplicó».', 'Bajaron: ningún puesto · casi ninguno · la mitad', 'Ese puesto: los subió apenas · los duplicó · los triplicó']) }, [
              ['Primero se buscan las palabras que miden: «casi ningún» y «duplicó».', { luz: [0] }],
              ['«Ningún puesto» cierra la puerta del todo: el texto dejó entrar a unos pocos.', { luz: [1] }],
              ['«La mitad» son demasiados. Queda «casi ninguno».', { luz: [1], nota: { 1: 'casi ninguno' } }],
              ['Duplicar es volverse el doble; triplicar, el triple.', { luz: [2] }],
              ['«Apenas» se queda corto y «triplicó» se pasa. Queda «duplicó».', { luz: [2], nota: { 2: 'duplicó' } }],
              ['Cada medida se ajusta por separado, y el tope correcto puede ser cualquiera.'],
            ], 'Halla la palabra que mide en el texto y deja la perilla justo ahí, ni antes ni después.'),
          toca('Texto: «Más de la mitad de los vecinos usa bicicleta de vez en cuando». Subraya los **dos** topes fieles.',
            P(['Todos los vecinos…', 'La mayoría de los vecinos…', 'Pocos vecinos…', '…la usa siempre.', '…la usa a veces.', '…no la usa nunca.']), [1, 4],
            'Una medida dice cuántos vecinos y la otra cada cuánto. Compara cada tope con el texto.',
            'Dos medidas distintas: cuántos y cada cuánto.')],
        ['Paso a paso: frenar una exageración',
          mira('Una opción con trampa suele tener **una palabra que pesa de más**. Para tumbarla, busca la oración que le pone **freno**.',
            { letras: ['1', '2', '3', 'X'], paras: P(['El cajero nuevo funciona hasta las diez de la noche.', 'Los retiros suelen tardar menos de un minuto.', 'Cobra cada consulta, salvo la primera del mes.', 'Opción: «El cajero nunca cobra».']) }, [
              ['En la opción, la palabra que pesa es «nunca».', { luz: [3] }],
              ['Se busca la oración que habla de cobrar.', { luz: [2] }],
              ['«Salvo» quiere decir «menos». Solo la primera consulta es gratis.', { luz: [2] }],
              ['Entonces «nunca cobra» queda desmentido.', { luz: [2, 3], nota: { 2: 'freno' } }],
              ['Una oración sobre otro asunto, como el horario, no frena esa opción.', { luz: [0] }],
              ['Y a «siempre es instantáneo» lo frenaría «suelen tardar menos de un minuto».', { luz: [1] }],
            ], 'Halla la palabra exagerada y la oración del mismo asunto que le pone freno.'),
          margen('Dos opciones exageradas sobre un taller. Pon al margen la frase que frena cada una.',
            ['«El taller arregla cualquier aparato».', '«Entrega siempre el mismo día».'],
            ['«casi siempre entrega al otro día»', '«atiende desde las ocho»', '«repara planchas, no televisores»'], [2, 0],
            'Una opción habla de qué arreglan y otra de cuándo entregan. Empareja por asunto.',
            'Cada exageración cae con la frase que habla de su mismo asunto.')],
        ['Paso a paso: la talla de una paráfrasis',
          mira('A veces se parafrasea **un párrafo entero**. El intento puede quedarse en un **detalle**, **decir de más** o ser **fiel**.',
            { letras: ['1', '2', 'A', 'B', 'C'], paras: P(['El compost, un abono hecho de restos de cocina y hojas, mejora la tierra.', 'Eso sí, tarda meses en estar listo y se daña si le caen plásticos.', 'El compost lleva hojas.', 'El compost arregla cualquier tierra en pocos días.', 'Le sirve al suelo, pero pide tiempo y cuidado con lo que se le echa.']) }, [
              ['El párrafo tiene dos partes: un beneficio y unas condiciones.', { luz: [0, 1] }],
              ['A repite un ingrediente: es cierto, pero deja casi todo fuera. Es un detalle.', { luz: [2], nota: { 2: 'detalle' } }],
              ['B promete «cualquier tierra» y «pocos días»: dice de más.', { luz: [3], nota: { 3: 'de más' } }],
              ['C recoge el beneficio y las condiciones con otras palabras.', { luz: [0, 1, 4] }],
              ['C es la fiel: no inventa nada ni pierde nada importante.', { luz: [4], nota: { 4: 'fiel' } }],
              ['Si el párrafo trae «eso sí», «aunque» o «sin embargo», la fiel guarda ese límite.', { luz: [1] }],
            ], 'La fiel recoge todas las partes; el detalle toma una sola y la exagerada inventa.'),
          margen('«Nadar fortalece la espalda y se puede hacer en un río. Pero sin guía puede lastimar el hombro». Pon la talla.',
            ['Nadar cura todos los dolores.', 'Nadar le sirve a la espalda, aunque sin guía puede dañar el hombro.', 'Se puede nadar en un río.'],
            ['detalle', 'fiel', 'dice de más'], [2, 1, 0],
            'Busca cuál recoge las dos partes, cuál toma una pieza suelta y cuál promete algo nuevo.',
            'La fiel conserva el beneficio y también su límite.')],
      ],
      'Las bisagras también dicen': [
        ['Paso a paso: elegir la bisagra',
          mira('Una **bisagra** une dos ideas. Para escogerla, quítala y pregunta: ¿qué le hace la segunda idea a la primera?',
            { paras: P(['Cortaron el agua. … suspendieron las clases.', 'El horno es viejísimo. … cocina parejo.', 'La finca produce café. … vende miel.', 'No salimos … llovía a cántaros.', 'Hay aves muy coloridas. … el tucán.']) }, [
              ['Suspender las clases **resulta** del corte: cabe «así que» o «por eso».', { luz: [0], nota: { 0: 'resultado' } }],
              ['Que un horno viejo cocine parejo sorprende: «no obstante», o «sin embargo».', { luz: [1], nota: { 1: 'contraste' } }],
              ['Vender miel es otra cosa que hace la finca: «también» o «además».', { luz: [2], nota: { 2: 'suma' } }],
              ['Llover explica por qué no salieron: «porque» trae la **causa**.', { luz: [3], nota: { 3: 'causa' } }],
              ['El tucán es un caso de ave colorida: «por ejemplo».', { luz: [4], nota: { 4: 'ejemplo' } }],
              ['«Por eso» y «porque» miran al revés: una trae el efecto y otra la causa.', { luz: [0, 3] }],
            ], 'Resultado, contraste, suma, causa o ejemplo: la relación decide la bisagra.'),
          margen('Pon al margen la bisagra que va en cada hueco. Sobran dos.',
            ['Estudió toda la semana. … le fue bien.', 'El sofá es bonito. … es incómodo.', 'Faltó al ensayo … tenía gripa.'],
            ['Sin embargo,', 'Por eso,', 'porque', 'Además,', 'Por ejemplo,'], [1, 0, 2],
            'En cada par pregunta si la segunda idea es un efecto, un choque o la explicación de la primera.',
            'La bisagra dice si hay efecto, choque o causa.')],
        ['Paso a paso: signos que meten y anuncian',
          mira('Los **signos** son marcas como la raya (—) o los dos puntos (:). No se pronuncian, pero **avisan** qué viene.',
            { unidos: true, paras: [['Mi tía ', '—', 'la que vive en Honda', '—', ' llamó anoche.'], ['Solo pedía una cosa', ':', ' silencio para dormir.'], ['Trajo frutas ', '—', 'mango y lulo', '—', ' para todos.']] }, [
              ['Dos rayas abren y cierran un **inciso**: un comentario metido en la oración.', { luz: [1, 3] }],
              ['Aquí el inciso aclara de cuál tía se habla.', { luz: [2], nota: { 0: 'aclara' } }],
              ['Si quitas el inciso, la oración se sostiene: «Mi tía llamó anoche».', { luz: [0, 4] }],
              ['«Una cosa» deja una pregunta en el aire: ¿cuál?', { luz: [5] }],
              ['Los dos puntos **anuncian** que enseguida viene la respuesta: silencio.', { luz: [6, 7], nota: { 1: 'anuncia' } }],
              ['Un inciso también puede traer ejemplos: aquí, dos de las frutas.', { luz: [9, 10, 11], nota: { 2: 'ejemplos' } }],
              ['Para saber el oficio de un signo, mira qué viene justo después.'],
            ], 'Dos rayas meten una aclaración o ejemplos; los dos puntos anuncian lo que completa la idea.'),
          margen('Pon al margen el oficio del signo de cada línea. Sobra uno.',
            ['El mercado —sobre todo el sábado— se llena.', 'Volvió por una razón: extrañaba a su perro.', '¿Cuándo piensa regresar?'],
            ['anuncia una razón', 'mete una aclaración', 'hace una pregunta', 'abre una cita'], [1, 0, 2],
            'Mira qué hay dentro de las rayas, qué viene tras los dos puntos y cómo empieza la última.',
            'Un signo se reconoce por lo que viene dentro de él o después.')],
        ['Paso a paso: causas y EXCEPTO',
          mira('Una **causa** es lo que hace que algo pase. En una pregunta sobre causas con **EXCEPTO**, sobra la que ningún párrafo presenta.',
            { letras: ['1', '2', 'A', 'B', 'C'], paras: P(['Las matas del balcón se secan porque el sol pega fuerte toda la tarde.', 'Además, la matera es tan pequeña que casi no guarda agua.', 'El calor del sol', 'El tamaño del recipiente', 'Los mordiscos de un gato']) }, [
              ['Lo que pasa es que las matas se secan. Buscamos por qué.', { luz: [0] }],
              ['A: «el calor del sol» recoge «el sol pega fuerte».', { luz: [0, 2], nota: { 2: 'párrafo 1' } }],
              ['«Además» avisa que viene otra causa. No te la saltes.', { luz: [1] }],
              ['B: la matera es el recipiente de la mata, y es pequeña.', { luz: [1, 3], nota: { 3: 'párrafo 2' } }],
              ['C: un gato que muerde suena posible en una casa…', { luz: [4] }],
              ['…pero ningún párrafo lo nombra. Esa es la excepción.', { luz: [4], nota: { 4: 'en ninguno' } }],
            ], 'Cada causa verdadera tiene párrafo, aunque cambie de palabras; la excepción no.'),
          toca('«Llegó tarde porque el bus se varó y, para colmo, había un derrumbe». Causas de la demora, **EXCEPTO**:',
            P(['Un daño del bus.', 'Tierra caída en la vía.', 'Haberse quedado en la cama.']), [2],
            'Busca cada opción en la oración, aunque esté dicha con otras palabras.',
            'Lo que suele pasar en la vida no cuenta si el texto no lo dice.')],
        ['Paso a paso: razones que sostienen',
          mira('La **tesis** es la idea que se defiende: piensa en un **techo**. Los **pilares** son razones que, si se quitan, lo dejan flojo.',
            { letras: ['T', '1', '2', '3', '4'], paras: P(['«El mercado campesino le conviene al pueblo».', 'Las verduras llegan frescas, cosechadas ese día.', 'Quien siembra gana más al vender sin intermediarios.', 'Montar las carpas toma toda la madrugada.', 'Es bueno llevar una bolsa de tela.']) }, [
              ['Prueba del pilar: si esto fuera falso, ¿la tesis quedaría más débil?', { luz: [0] }],
              ['La 1, sí: es una ventaja para quien compra.', { luz: [1], nota: { 1: 'pilar' } }],
              ['La 2, sí: sin intermediarios, que revenden, gana quien cosecha.', { luz: [2], nota: { 2: 'pilar' } }],
              ['La 3 es un **costo**, un esfuerzo que se paga. No prueba que convenga.', { luz: [3], nota: { 3: 'costo' } }],
              ['La 4 es un **consejo**: dice qué hacer. Tampoco prueba la tesis.', { luz: [4], nota: { 4: 'consejo' } }],
              ['Costos y consejos van aparte, al patio, aunque sean ciertos y útiles.', { luz: [3, 4] }],
            ], 'Pilar es lo que prueba la tesis; un costo o un consejo pueden ser ciertos y no probarla.'),
          margen('Tesis: «Tener perro acompaña a las personas mayores». Pon al margen qué es cada oración.',
            ['Conviene vacunarlo a tiempo.', 'El perro se queda con ellas cuando no hay nadie más.', 'La comida del perro cuesta cada mes.'],
            ['pilar', 'costo', 'consejo'], [2, 0, 1],
            'Pregunta de cada una si prueba la tesis, si habla de un gasto o si recomienda algo.',
            'Una oración puede probar, cobrar o aconsejar.')],
        ['Errores comunes al parafrasear',
          mira('Cuatro **trampas** en las que se cae al parafrasear. Mira por qué no sirven.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Si repite las palabras, es fiel».', '«Si suena cierto, es fiel».', '«Un “puede” más o menos no importa».', '«La bisagra es un adorno».']) }, [
              ['A falla: se pueden repetir las palabras y cambiar quién hace qué.', { luz: [0], tacha: [0] }],
              ['«El perro persigue al gato» no dice lo mismo que «El gato persigue al perro».', { luz: [0] }],
              ['B falla: algo cierto puede no estar en el original.', { luz: [1], tacha: [1] }],
              ['C falla: «puede» deja la duda; sin él, ya se asegura.', { luz: [2], tacha: [2] }],
              ['D falla: cambiar «porque» por «aunque» vuelve la causa un obstáculo.', { luz: [3], tacha: [3] }],
              ['Compara el original y la opción pieza por pieza.'],
            ], 'Revisa quién hace qué, cuánto, qué tan seguro y cómo se unen las ideas.'),
          toca('Original: «Julián le prestó la cicla a Sofía». Subraya la que **dice lo mismo**.',
            P(['Sofía le prestó la cicla a Julián.', 'Julián le regaló la cicla a Sofía.', 'Sofía recibió prestada de Julián la cicla.', 'Julián suele prestar su cicla.']), [2],
            'Revisa quién entrega, quién recibe, si es préstamo o regalo y cuántas veces pasó.',
            'Las personas conservan sus papeles y el hecho sigue siendo el mismo.')],
      ],
    },
    practica: {
      
      'Paso a paso: tres medidas, tres topes': ['ajusta-alcance', 'cambia-palabra'],
      'Paso a paso: frenar una exageración': ['descarta-prueba'],
      'Paso a paso: la talla de una paráfrasis': ['talla-idea'],
      'Paso a paso: elegir la bisagra': ['bisagras'],
      'Paso a paso: signos que meten y anuncian': ['signo-oficio'],
      'Paso a paso: causas y EXCEPTO': ['sella-parrafo'],
      'Paso a paso: razones que sostienen': ['pilares'],
    },
    cierre: 'Cambia las palabras y conserva quién hace qué, cuánto, qué tan seguro y cómo se unen las ideas.',
  });

  // ------------------------------------------------------------------------------------------------------ pu-ie-3 Lo que dice
  xpDetalla('pu-ie-3', {
    antes: [
      ['Desde cero: la hoja y tu cabeza',
        mira('Empecemos desde cero. Al leer juntas **dos cosas**: lo que está en la hoja y lo que ya traes en la cabeza. Hay que saber **separarlas**.',
          { letras: ['T', 'a', 'b', 'c'], paras: P(['Don Aníbal vende mangos bajo un toldo azul.', 'Su toldo es azul.', 'Los mangos tienen vitaminas.', 'Le va muy bien con las ventas.']) }, [
            ['La T es todo el texto. Las otras tres son ideas que a uno se le ocurren.', { luz: [0] }],
            ['«Su toldo es azul» sale de la hoja: puedes señalar dónde.', { luz: [0, 1], nota: { 1: 'de la hoja' } }],
            ['Lo de las vitaminas lo sabes por fuera: la hoja no lo menciona.', { luz: [2], nota: { 2: 'lo sabes tú' } }],
            ['Que le vaya bien es imaginado: no hay ni una palabra sobre ventas.', { luz: [3], nota: { 3: 'imaginado' } }],
            ['Las dos últimas pueden ser ciertas en la vida. Aun así, el texto no las dice.', { luz: [2, 3] }],
            ['Cuando pregunten «según el texto», solo vale lo que sale de la hoja.'],
          ], 'Según el texto vale lo que sale de la hoja; lo que uno sabe o imagina queda fuera.'),
        margen('Texto: «Nelly teje mochilas por la tarde». Pon al margen de dónde sale cada idea.',
          ['Una mochila sirve para cargar cosas.', 'Nelly gana mucha plata.', 'Nelly teje en las tardes.'],
          ['de la hoja', 'de lo que ya sé', 'de la imaginación'], [1, 2, 0],
          'Busca cada idea en la frase. Si no está, piensa si es algo sabido o algo supuesto.',
          'Separa tres cosas: lo escrito, lo sabido y lo imaginado.')],
      ['Desde cero: decir, creer, pedir',
        mira('Los textos usan verbos que muestran **qué hace alguien con una idea**. Ninguno de ellos significa lo mismo. Veamos cinco.',
          { paras: P(['Hugo **asegura** que el puente aguanta.', 'Hugo **cree** que el puente aguanta.', 'Hugo **advierte** que el puente no aguanta camiones.', 'Hugo **pide** que refuercen el puente.', 'La ingeniera **comprobó** que el puente aguanta.']) }, [
            ['Asegurar es decirlo con toda firmeza. Es su palabra, no una prueba.', { luz: [0] }],
            ['Creer es pensar que algo es así, sin haberlo comprobado.', { luz: [1] }],
            ['Advertir es avisar de un riesgo o de un límite.', { luz: [2] }],
            ['Pedir es solicitar algo que todavía no está hecho.', { luz: [3] }],
            ['Comprobar es revisar y mostrar que algo es cierto.', { luz: [4] }],
            ['Si el texto dice «Hugo cree», lo único seguro es que Hugo lo cree.', { luz: [1] }],
          ], 'Asegurar, creer, advertir, pedir y comprobar no son lo mismo: el verbo importa.'),
        margen('Pon al margen qué hace Rocío en cada frase. Sobra un rótulo.',
          ['Rocío supone que va a llover.', 'Rocío avisa que la olla quema.', 'Rocío solicita más cucharas.'],
          ['advierte', 'pide', 'cree', 'comprueba'], [2, 0, 1],
          'Piensa si Rocío está opinando sin pruebas, previniendo a alguien o solicitando algo.',
          'Suponer es creer, prevenir es advertir y solicitar es pedir.')],
    ],
    luego: {
      'Verdadero no es «dicho»': [
        ['Paso a paso: señalar la frase',
          mira('La prueba es **señalar con el dedo** la frase que lo dice, aunque use otras palabras. Si no hay frase, solo suena cierto.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: P(['La rana de cristal tiene la panza transparente.', 'Pone huevos en hojas que cuelgan sobre las quebradas.', 'De noche se oye cantar a los machos.', 'Su vientre deja ver a través.', 'Es muy venenosa.', 'Las quebradas donde vive están sucias.']) }, [
              ['Arriba, el texto en tres frases. Abajo, tres afirmaciones por probar.'],
              ['La a: señalo «panza transparente». Lo dice, con otras palabras.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
              ['La b: recorro las tres frases y no hay dónde señalar lo del veneno.', { luz: [4], nota: { 4: 'no está' } }],
              ['La c: la palabra «quebradas» sí aparece…', { luz: [1, 5] }],
              ['…pero nada dice que estén sucias. Una palabra repetida no basta.', { luz: [1, 5], nota: { 5: 'no está' } }],
              ['Se señala la afirmación completa: de quién se habla y qué se dice de él.'],
            ], 'Lo dice si puedes señalar la afirmación completa, no solo una palabra suelta.'),
          tacha('«El tren turístico sale los sábados y para en tres pueblos». **Tacha** las dos que **solo suenan** ciertas.',
            P(['Hace tres paradas.', 'Es más cómodo que el bus.', 'Parte los sábados.', 'Los pueblos viven del turismo.']), [1, 3],
            'Para cada una intenta señalar las palabras de la oración que dicen eso mismo.',
            'Si no hay palabras que señalar, la idea la pusiste tú.')],
      ],
      'Los huecos que uno llena': [
        ['Paso a paso: la frase que prueba',
          mira('Una **conclusión** es lo que se saca al final. Para **probarla** se busca la frase del texto que la sostiene.',
            { letras: ['1', '2', '3', '4', 'C'], paras: P(['Ismael lleva veinte años conduciendo por la montaña.', 'Los pasajeros le piden que se apure cuando van tarde.', 'Él baja la velocidad si hay neblina, aunque el viaje se alargue.', 'Su bus lleva una estampa junto al espejo.', 'Conclusión: «Ismael pone la seguridad por encima de la prisa».']) }, [
              ['¿Qué frase muestra que él prefiere ir seguro antes que rápido?', { luz: [4] }],
              ['Los veinte años hablan de experiencia, no de qué prefiere.', { luz: [0] }],
              ['La prisa la piden los pasajeros: eso quieren ellos, no lo que hace él.', { luz: [1] }],
              ['La estampa es un adorno: no dice nada de cómo maneja.', { luz: [3] }],
              ['Baja la velocidad «aunque el viaje se alargue»: escoge cuidado y gasta tiempo.', { luz: [2, 4], nota: { 2: 'prueba' } }],
              ['La prueba muestra a la persona haciendo o diciendo justo lo concluido.', { luz: [2] }],
            ], 'La frase que prueba habla de la misma persona y muestra justo lo que afirma la conclusión.'),
          toca('Conclusión: «El entrenador valora más la puntualidad que el talento». Subraya la frase que la prueba.',
            P(['El equipo ganó tres partidos seguidos.', 'Los hinchas piden que juegue siempre el más hábil.', 'Él deja en la banca a quien llega tarde, aunque sea el mejor.', 'El uniforme es verde.']), [2],
            'Busca lo que hace el entrenador, no lo que piden otros.',
            'Lo que piden otros no prueba lo que valora él.')],
        ['Paso a paso: el comienzo promete un tema',
          mira('Ya sabes apostar por los comienzos. Ahora el reto: la pregunta **no usa las mismas palabras**. Hay que unirlas por el **tema**.',
            { paras: P(['Doña Amparo hierve las flores en su cocina…', 'Quien quiera un jabón debe apartarlo con tiempo…', 'Las ganancias no le alcanzan para vivir de esto…', 'Su nieta pega las etiquetas…']) }, [
              ['Pregunta: ¿cómo se consigue uno? Ningún comienzo dice «consigue».'],
              ['«Quien quiera un jabón debe apartarlo» trata de cómo conseguirlo: el 2.', { luz: [1], nota: { 1: 'conseguirlo' } }],
              ['Pregunta: ¿cuánta plata deja? «Ganancias» habla de plata: el 3.', { luz: [2], nota: { 2: 'la plata' } }],
              ['Pregunta: ¿quién colabora? La nieta que pega etiquetas: el 4.', { luz: [3], nota: { 3: 'la ayuda' } }],
              ['Truco: cambia tu pregunta por un tema corto y busca quién habla de él.'],
              ['Si dos comienzos parecen servir, abre ambos párrafos y confirma.'],
            ], 'Convierte la pregunta en un tema y busca el comienzo que lo promete con sus palabras.'),
          margen('Un texto sobre una escuela de patinaje. Pon a cada pregunta el comienzo donde la buscarías. Sobra uno.',
            ['¿Qué hay que llevar?', '¿Desde cuándo existe?', '¿Qué riesgos tiene?'],
            ['«Todo arrancó en un parqueadero…»', '«Las caídas son parte del oficio…»', '«A la primera clase se llega con…»', '«El profesor es de Pasto…»'], [2, 0, 1],
            'Convierte cada pregunta en un tema: los útiles, el origen, los peligros.',
            'Un tema se reconoce aunque se diga con otras palabras.')],
      ],
      'En otro lugar o en ninguno': [
        ['Paso a paso: tres cajones',
          mira('Si la pregunta nombra **un párrafo**, cada opción cae en uno de **tres cajones**: en ese párrafo, en otro, o en ninguno.',
            { paras: P(['El trueque se arma en la cancha el primer domingo del mes.', 'Allí se cambia ropa por herramientas y arepas por libros. No se reciben billetes.', 'La idea la trajo una maestra que lo vio en otro pueblo.']) }, [
              ['Trueque: cambiar una cosa por otra, sin plata. «Según el párrafo 2…»', { luz: [1] }],
              ['«Se cambia ropa por herramientas»: está en el 2. Primer cajón.', { luz: [1], nota: { 1: 'ahí está' } }],
              ['«Es en la cancha»: no está en el 2, pero sí en el 1. Segundo cajón.', { luz: [0], nota: { 0: 'otro párrafo' } }],
              ['«Hay premio para el mejor cambio»: miro el 1, el 2 y el 3. Nada.', { luz: [0, 1, 2] }],
              ['Para decir «en ninguno» hay que haber mirado **todos** los párrafos.'],
              ['Una opción de otro párrafo es cierta, pero no sirve para «según el párrafo 2».'],
            ], 'Revisa primero el párrafo pedido; si no está, recorre los demás antes de decir «ninguno».'),
          margen('Párrafo 1: «El telón tiene un jaguar». Párrafo 2: «Lo cosieron en ocho días con tela regalada». Según el **2**:',
            ['El telón muestra un jaguar.', 'El telón mide diez metros.', 'La tela fue un obsequio.'],
            ['en el párrafo 2', 'en otro párrafo', 'en ninguno'], [1, 2, 0],
            'Busca primero cada idea en el párrafo 2 y, si no aparece, mira el párrafo 1.',
            'Cada opción se busca en todo el texto antes de ponerla en su cajón.')],
        ['Paso a paso: maneras y EXCEPTO',
          mira('Un **EXCEPTO** puede pedir **maneras** de hacer algo. Se busca cada manera en el texto y se anota su párrafo.',
            { letras: ['1', '2', 'A', 'B', 'C'], paras: P(['Para hallarse de noche en la ciénaga, los pescadores cuelgan un farol en la popa.', 'También silban dos veces y golpean la canoa con el remo.', 'Con una luz en la canoa', 'Haciendo ruido con el remo', 'Llamando por radio']) }, [
              ['Ciénaga: laguna de poca hondura. Popa: la parte de atrás de una canoa.', { luz: [0] }],
              ['A: «una luz en la canoa» es el farol del párrafo 1.', { luz: [0, 2], nota: { 2: 'párrafo 1' } }],
              ['«También» avisa que vienen más maneras.', { luz: [1] }],
              ['B: «ruido con el remo» es golpear la canoa con él: párrafo 2.', { luz: [1, 3], nota: { 3: 'párrafo 2' } }],
              ['C: la radio sería útil, pero ningún párrafo la menciona.', { luz: [4], nota: { 4: 'en ninguno' } }],
              ['La manera que no tiene párrafo es la excepción.', { luz: [4] }],
            ], 'Cada manera cierta tiene su párrafo; la excepción no aparece, aunque suene útil.'),
          toca('«En el taller ahorran agua: recogen la lluvia y cierran la llave al enjabonar». La ahorran así, **EXCEPTO**:',
            P(['Guardando el agua que cae del cielo.', 'Volviendo a usar la de la lavadora.', 'Evitando que el chorro corra sin necesidad.']), [1],
            'Busca cada manera en la oración, aunque esté dicha con otras palabras.',
            'Una buena idea que el texto no cuenta es la que queda por fuera.')],
        ['Paso a paso: el contexto da la pista',
          mira('El **contexto** son las palabras vecinas. Muchas veces ellas explican una palabra difícil: con un **contrario** o con una **aclaración**.',
            { paras: P(['La feria estaba bulliciosa, nada que ver con la calma de la mañana.', 'El tallador es meticuloso: revisa cada borde tres veces.', 'Nos recomendó llevar ruana porque arriba hiela.']) }, [
              ['No conozco «bulliciosa». Cerca está su contrario: «la calma».', { luz: [0] }],
              ['Lo contrario de la calma es algo ruidoso y agitado.', { luz: [0], nota: { 0: 'ruidosa' } }],
              ['«Meticuloso» se aclara tras los dos puntos: revisa con mucho cuidado.', { luz: [1], nota: { 1: 'cuidadoso' } }],
              ['Recomendar es aconsejar: proponer algo por el bien del otro.', { luz: [2], nota: { 2: 'aconsejó' } }],
              ['Si pones «obligó» en vez de «recomendó», aparece una orden que nadie dio.', { luz: [2] }],
              ['Al final, lee la oración entera con la palabra nueva.'],
            ], 'Busca en las palabras vecinas un contrario o una aclaración y relee la oración completa.'),
          margen('Pon al margen qué quiere decir cada palabra resaltada. Sobran dos.',
            ['El río venía **manso**, sin la furia de las crecientes.', 'Es **tacaño**: no presta ni un fósforo.', 'Quedó **exhausto**: no daba un paso más.'],
            ['muy cansado', 'tranquilo', 'poco generoso', 'furioso', 'muy contento'], [1, 2, 0],
            'Mira qué se dice al lado de cada palabra: un contrario o un ejemplo de lo que hace.',
            'Las palabras vecinas casi siempre explican la difícil.')],
        ['Paso a paso: palabras que reemplazan',
          mira('Hay palabras que **reemplazan** a otras para no repetirlas. Unas van pegadas al verbo; otras **cuentan** cuántos.',
            { paras: P(['Lucho sacó las butacas y pasó la tarde limpiándolas.', 'Dos ingenieras revisaron el puente y ambas lo aprobaron.', 'Invitaron a tres bandas, pero ninguna llegó a tiempo.']) }, [
              ['En «limpiándolas» hay un verbo y, pegada al final, la palabra «las».', { luz: [0] }],
              ['«Las» es femenino y plural: limpiaba las butacas.', { luz: [0], nota: { 0: 'las butacas' } }],
              ['«Ambas» significa «las dos»: son las dos ingenieras.', { luz: [1], nota: { 1: 'ingenieras' } }],
              ['Y en «lo aprobaron», ese «lo» es el puente.', { luz: [1] }],
              ['«Ninguna» es «ni una»: de las tres bandas, no llegó ni una.', { luz: [2], nota: { 2: 'las bandas' } }],
              ['Reemplaza la palabra por tu respuesta y lee: si suena sensato, acertaste.'],
            ], 'Lo pegado al verbo y palabras como «ambas» o «ninguna» apuntan a un grupo ya nombrado.'),
          margen('Pon al margen a quién apunta la palabra resaltada. Sobra un rótulo.',
            ['Marta fritó buñuelos y salió a repartir**los**.', 'Entraron dos perros y una gallina; **ambos** ladraban.', 'Probé tres guayabas y **ninguna** estaba dulce.'],
            ['las guayabas', 'los buñuelos', 'los perros', 'la gallina'], [1, 2, 0],
            'Mira el número y el género de la palabra y piensa quién puede hacer eso.',
            'El grupo correcto coincide en número y tiene sentido.')],
        ['Paso a paso: detalle o idea necesaria',
          mira('Para dejar una crónica en pocas líneas se quitan los **detalles**. Ojo: a veces un número **sí** es parte de lo importante.',
            { paras: P(['En la vereda casi se acaban las luciérnagas.', 'Rosalba, quien lo cuenta, usa sombrero de paja.', 'De cada cien que se veían, hoy quedan cinco.', 'La caseta comunal tiene doce ventanas.', 'Ahora los vecinos apagan luces de noche para protegerlas.']) }, [
              ['¿Qué pasa? Las luciérnagas se acaban. Sin eso no hay historia.', { luz: [0], sello: { 0: 'el hecho' } }],
              ['El sombrero de quien cuenta es un detalle: fuera.', { luz: [1], tacha: [1] }],
              ['«De cien quedan cinco» trae números, pero mide el problema: se queda.', { luz: [2], sello: { 2: 'lo mide' } }],
              ['Las doce ventanas son una medida suelta: no explican nada. Fuera.', { luz: [3], tacha: [3] }],
              ['Apagar luces es la respuesta de la gente: se queda.', { luz: [4], sello: { 4: 'la respuesta' } }],
              ['A cada número pregúntale: si lo quito, ¿se deja de entender algo importante?'],
            ], 'Un detalle se puede quitar sin perder nada importante, tenga número o no.'),
          tacha('Una **colecta** es juntar plata entre varios. **Tacha** las dos líneas que sobran en esta crónica.',
            P(['El cine del pueblo volvió a abrir.', 'La taquillera usa aretes verdes.', 'Lo salvaron los vecinos con una colecta.', 'La puerta mide dos metros.', 'Ahora tiene funciones para los niños.']), [1, 3],
            'Imagina que cuentas la historia a un amigo: ¿qué no le haría falta para entenderla?',
            'Sobra lo que nadie echaría de menos para entender la historia.')],
        ['Errores comunes con lo que se dice',
          mira('Cuatro **tropiezos** frecuentes al decidir si algo está en un texto.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Es verdad, entonces el texto lo dice».', '«Vi la palabra, entonces está».', '«Alguien lo cree, entonces es así».', '«No lo vi a la primera, entonces no está».']) }, [
              ['A falla: lo cierto en la vida puede no estar en la hoja.', { luz: [0], tacha: [0] }],
              ['B falla: la palabra puede venir dentro de otra afirmación.', { luz: [1], tacha: [1] }],
              ['C falla: creer algo no lo vuelve cierto.', { luz: [2], tacha: [2] }],
              ['D falla: antes de decir «en ninguno», se revisan todos los párrafos.', { luz: [3], tacha: [3] }],
              ['El remedio: señalar con el dedo la frase completa.'],
            ], 'Ni la verdad de la vida, ni una palabra suelta, ni una creencia reemplazan la frase.'),
          toca('«Muchos creen que el viejo samán da suerte; nadie lo ha comprobado». Subraya lo que **sí** se puede afirmar.',
            P(['El samán da suerte.', 'El samán no da suerte.', 'Hay gente que le atribuye buena suerte al samán.', 'Se demostró que el samán da suerte.']), [2],
            'Que nadie lo haya comprobado tampoco demuestra lo contrario. Quédate con lo que la oración sí cuenta.',
            'Sin pruebas no se afirma que sí ni que no: solo que hay quienes lo creen.')],
      ],
    },
    practica: {
      'Paso a paso: señalar la frase': ['todo-o-parte'],
      'Paso a paso: la frase que prueba': ['comprueba-apuesta'],
      'Paso a paso: el comienzo promete un tema': ['donde-mirar'],
      'Paso a paso: tres cajones': ['dentro-fuera'],
      'Paso a paso: maneras y EXCEPTO': ['sella-parrafo'],
      'Paso a paso: el contexto da la pista': ['cambia-palabra'],
      'Paso a paso: palabras que reemplazan': ['tira-referente'],
      'Paso a paso: detalle o idea necesaria': ['tacha-resumen'],
    },
    cierre: 'Señala la frase completa, busca en todo el texto y deja fuera lo que solo suena bien.',
  });

  // ------------------------------------------------------------------------------------------------------ pu-ie-4 Quién dice qué
  xpDetalla('pu-ie-4', {
    antes: [
      ['Desde cero: el micrófono prestado',
        mira('Empecemos desde cero. El **autor** es quien escribe el texto. Dentro de él puede **dar la palabra** a otros, como quien presta un micrófono.',
          { paras: P(['El uniforme nuevo se estrena en febrero.', '«La falda pesa mucho», dijo Dayana, de grado diez.', 'La rectoría informa que la sudadera será opcional.', 'Yo creo que preguntaron demasiado tarde.']) }, [
            ['El primer renglón es un hecho que cuenta el autor, sin dar su parecer.', { luz: [0], nota: { 0: 'el autor cuenta' } }],
            ['En el segundo, el autor le presta la voz a Dayana.', { luz: [1], nota: { 1: 'Dayana' } }],
            ['En el tercero habla una **institución**: la rectoría, oficina que dirige el colegio.', { luz: [2], nota: { 2: 'la rectoría' } }],
            ['En el cuarto, el autor opina hablando de sí mismo: «yo creo».', { luz: [3], nota: { 3: 'el autor opina' } }],
            ['El **dueño** de una idea es quien la piensa o la dice.'],
            ['Aunque todo esté en la misma página, no todo es opinión del autor.'],
          ], 'El autor escribe; dentro del texto hablan personas e instituciones, cada una con sus ideas.'),
        margen('Pon al margen quién es el dueño de cada idea. Sobra un rótulo.',
          ['La oficina de deportes reporta cien inscritos.', 'Pienso que faltó avisar antes.', '«Me inscribí por mi hermana», contó Brayan.'],
          ['Brayan', 'una institución', 'el autor', 'la hermana'], [1, 2, 0],
          'Pregunta quién dice o piensa cada cosa. Que alguien sea nombrado no significa que esté hablando.',
          'Se puede nombrar a una persona sin que sea ella quien habla.')],
      ['Desde cero: palabras que presentan',
        mira('Hay **palabras que presentan** a quien habla, como un animador que anuncia al cantante. Conozcámoslas con calma.',
          { paras: P(['**Según** el portero, la llave no aparece.', 'El portero **sostiene** que la dejó colgada.', 'El portero **reconoce** que salió un momento.', 'El portero **calcula** que fueron diez minutos.', 'El portero **aclara** que no vio a nadie.']) }, [
            ['«Según» alguien: lo que sigue es lo que esa persona dice.', { luz: [0] }],
            ['Sostener, igual que afirmar, es defender que algo es así.', { luz: [1] }],
            ['Reconocer es aceptar algo, muchas veces algo que no le conviene.', { luz: [2] }],
            ['Calcular es dar una cifra aproximada, sacada de cuentas o de experiencia.', { luz: [3] }],
            ['Aclarar es precisar algo para que no se entienda mal.', { luz: [4] }],
            ['También presentan voces: «cuenta», «dice», «explica», «a su juicio».'],
            ['La palabra que presenta puede ir antes, en la mitad o después de la idea.'],
          ], 'Según, sostiene, reconoce, calcula o aclara señalan quién es el dueño de la idea.'),
        toca('Subraya la oración donde alguien **acepta** algo que no le favorece.',
          P(['La arepera calcula que vende cien al día.', 'La arepera reconoce que el sábado se le quemó una tanda.', 'La arepera sostiene que las suyas son las mejores.', 'Según la arepera, madruga mucho.']), [1],
          'Una de las palabras que presentan se usa para admitir una falla. Mira qué cuenta cada oración.',
          'Reconocer es admitir; sostener es defender.')],
    ],
    luego: {
      'Cada idea tiene dueño': [
        ['Paso a paso: cuatro clases de voz',
          mira('Las voces dejan **marcas** distintas. Con ellas reconoces la opinión del autor, la cita exacta, la voz contada y el dato.',
            { paras: P(['Para mí, cada quien debería escoger su uniforme.', '«Con sudadera corro mejor», asegura Kevin.', 'La profe Adela comenta que la tela es caliente.', 'Según la secretaría del colegio, hubo doscientas firmas.']) }, [
              ['«Para mí», sin comillas, es la **opinión** de quien escribe.', { luz: [0], nota: { 0: 'opinión' } }],
              ['Las comillas guardan las palabras **exactas** de Kevin: es una cita.', { luz: [1], nota: { 1: 'cita exacta' } }],
              ['Sin comillas y con «comenta que»: la voz va **contada** por el autor.', { luz: [2], nota: { 2: 'voz contada' } }],
              ['«Según la secretaría» con una cifra: es el **dato** de una oficina.', { luz: [3], nota: { 3: 'dato' } }],
              ['La opinión juzga qué está bien; el dato cuenta o mide algo.', { luz: [0, 3] }],
              ['Ojo: un «yo» o un «para mí» entre comillas es de la persona citada.', { luz: [1] }],
            ], 'Primera persona sin comillas, comillas, «comenta que» y «según» marcan voces distintas.'),
          margen('Pon al margen la clase de voz de cada línea.',
            ['Según la oficina de salud, bajaron las gripas.', '«Yo prefiero caminar», dice don Evelio.', 'Me parece que la idea vale la pena.'],
            ['cita exacta', 'opinión del autor', 'dato de una institución'], [2, 0, 1],
            'Busca comillas, un «según» con una entidad y un juicio en primera persona sin comillas.',
            'El «yo» entre comillas sigue siendo de la persona citada.')],
        ['Paso a paso: comillas y dos puntos',
          mira('Las **comillas** (« ») encierran palabras exactas de alguien. Los **dos puntos** (:) anuncian en qué consiste algo.',
            { unidos: true, paras: [['El lío del patio era uno', ':', ' no había sombra.'], ['«', 'Nos asábamos', '»', ', recuerda Tatiana.'], ['Tatiana recuerda que allí hacía mucho calor.']] }, [
              ['«Consistir» es ser, estar hecho de. «El lío era uno»: ¿cuál?', { luz: [0] }],
              ['Los dos puntos responden: lo que sigue dice en qué consistía el lío.', { luz: [1, 2], nota: { 0: 'anuncia' } }],
              ['Las comillas abren y cierran lo que dijo Tatiana, tal cual.', { luz: [3, 5], nota: { 1: 'cita' } }],
              ['Ese «nos» está adentro: es Tatiana hablando de ella y de otros.', { luz: [4] }],
              ['La tercera cuenta algo parecido sin comillas: las palabras son del autor.', { luz: [7] }],
              ['El signo que abre la cita va antes de la primera palabra prestada.', { luz: [3] }],
            ], 'Comillas: palabras exactas de alguien. Dos puntos: lo que sigue aclara lo anterior.'),
          toca('Subraya la oración que **copia las palabras exactas** de Brayan.',
            P(['Brayan dice que el balón se pinchó.', 'Según Brayan, no hay otro balón.', '«Se nos pinchó el único», lamentó Brayan.', 'La causa fue una: Brayan no lo revisó.']), [2],
            'Nombrar a Brayan no basta. Busca el signo que encierra lo que salió de su boca.',
            'Sin comillas, aunque nombre a alguien, las palabras son de quien escribe.')],
        ['Paso a paso: seguir a cada persona',
          mira('Cuando hay varias personas, cada idea se queda con quien la dijo, **aunque se repita con otras palabras**. Para saberlo, se vuelve.',
            { letras: ['1', '2', '3', 'X'], paras: P(['Ofelia, de ochenta años, cuenta que de niña vio llegar la primera nevera al pueblo.', 'El historiador Mauro Rincón explica que el hielo cambió lo que se comía. Admite que faltan fotos.', 'Me parece que los dos relatos se completan.', 'Idea X: «Poder enfriar los alimentos transformó la cocina».']) }, [
              ['La idea X no está copiada tal cual en ninguna parte.', { luz: [3] }],
              ['¿Quién habló de cambios en la comida? El historiador, en el párrafo 2.', { luz: [1, 3], nota: { 3: 'del historiador' } }],
              ['Aunque venga con otras palabras, sigue siendo suya.', { luz: [1, 3] }],
              ['Haber visto llegar el aparato es cosa de Ofelia: ella lo cuenta.', { luz: [0], nota: { 0: 'Ofelia' } }],
              ['Que faltan fotos lo admite, o sea, lo acepta el historiador, no quien escribe.', { luz: [1] }],
              ['«Me parece» marca la voz del autor, que juzga los dos relatos.', { luz: [2], nota: { 2: 'el autor' } }],
            ], 'Una idea dicha con otras palabras sigue siendo de quien la dijo.'),
          margen('Inés **dice** que antes había más peces. Su nieto **cree** que volverán. **Yo opino** que hay que cuidar el río.',
            ['El río merece protección.', 'Los peces van a regresar.', 'En otra época la pesca abundaba.'],
            ['Inés', 'el nieto', 'el autor', 'un pescador'], [2, 1, 0],
            'Busca en las tres oraciones de arriba cuál dice lo mismo que cada línea y mira su verbo.',
            'Las palabras pueden cambiar; el dueño de la idea, no.')],
      ],
      'La trampa de la voz': [
        ['Paso a paso: hasta dónde llega el autor',
          mira('Si preguntan «**según el autor**», solo valen sus ideas. Mira dónde **empieza** su voz y dónde le entrega la palabra a otro.',
            { paras: P(['La junta anunció que cobrará por prestar el salón comunal.', 'Creo que es un error. Un cobro deja por fuera a quienes menos tienen. Hay otras salidas.', 'El tesorero, en cambio, alega que sin plata no hay arreglos.']) }, [
              ['El primero cuenta un anuncio: la idea de cobrar es de la junta.', { luz: [0], nota: { 0: 'la junta' } }],
              ['«Creo» abre la voz del autor.', { luz: [1], nota: { 1: 'el autor' } }],
              ['Las dos oraciones que siguen son suyas, aunque ya no repitan «creo».', { luz: [1] }],
              ['«El tesorero alega», es decir, argumenta: la palabra pasa a él.', { luz: [2], nota: { 2: 'el tesorero' } }],
              ['Su idea está en el texto, pero no la puedes poner en boca del autor.', { luz: [2] }],
              ['La voz del autor sigue hasta que una marca presenta a otra persona.'],
            ], 'La opinión del autor puede seguir varias oraciones, hasta que aparece otra voz.'),
          toca('Subraya las **dos** oraciones que son **del autor**.',
            [['A mi entender, el reloj de la plaza debe repararse.', 'Es parte de la memoria de todos.'], ['El alcalde responde que no hay presupuesto.', 'Un experto estima que bastan dos días.']], [0, 1],
            'Busca la marca del autor y mira hasta dónde llega antes de que otra persona tome la palabra.',
            'Una sola marca de opinión puede cubrir las oraciones que la siguen.')],
        ['Paso a paso: a quiénes reúne «los dos»',
          mira('«**Los dos**», «**ambas**» o «**las tres**» reúnen cosas ya nombradas. Para entenderlas, **retrocede** y cuenta.',
            { paras: P(['En la tarima había un telón viejo, una cantante y un bailarín.', 'Los dos ensayaron hasta tarde.']) }, [
              ['«Los dos» pide dos cosas ya nombradas. Antes se nombraron tres.', { luz: [1] }],
              ['Las candidatas son el telón, la cantante y el bailarín.', { luz: [0] }],
              ['¿Quiénes pueden ensayar? Un telón, no.', { luz: [0, 1] }],
              ['Quedan la cantante y el bailarín: son dos y tiene sentido.', { luz: [0], nota: { 1: 'cantante y bailarín' } }],
              ['«Los» sirve para un grupo mixto, como una mujer y un hombre.', { luz: [1] }],
              ['Dos pruebas: que sumen el número pedido y que puedan hacer lo que se dice.'],
            ], 'Retrocede hasta hallar dos que puedan hacer lo que dice la oración.'),
          toca('Subraya las **dos** cosas a las que apunta «**Ambas**».',
            [['En el patio hay ', 'una mata de sábila', ', ', 'un banco', ' y ', 'una enredadera', '. Ambas retoñaron.']], [1, 5],
            'Mira si «Ambas» es masculino o femenino y cuáles de las tres cosas pueden retoñar.',
            'El género y lo que cada cosa puede hacer descartan a la que sobra.', { unidos: true, quietos: [0, 2, 4, 6] })],
      ],
      'Quién va antes y quién después': [
        ['Paso a paso: contar el tiempo',
          mira('No todos los hechos traen año. Se calcula desde uno **escrito**, como quien cuenta pasos desde una piedra.',
            { paras: P(['Durante décadas, el pueblo solo oyó radios de afuera.', 'En octubre de 2013, tres jóvenes montaron una emisora.', 'Ese mismo año, en diciembre, salió la primera señal.', 'Un año más tarde ya tenía diez programas.']) }, [
              ['«Durante décadas»: una década son diez años. Es un pasado largo.', { luz: [0] }],
              ['Eso pasaba antes de que naciera la emisora.', { luz: [0, 1], nota: { 0: 'antes de 2013' } }],
              ['«En octubre de 2013» es la piedra: un año escrito.', { luz: [1], nota: { 1: '2013' } }],
              ['«Ese mismo año» no cambia la cuenta: diciembre de 2013.', { luz: [2], nota: { 2: '2013' } }],
              ['«Un año más tarde» suma uno: 2014.', { luz: [3], nota: { 3: '2014' } }],
              ['Un mes sin año toma el año del que se venía hablando, salvo otra señal.'],
            ], '«Ese mismo año» repite, «un año más tarde» suma y «durante décadas» habla de antes.'),
          margen('Pilar abrió su taller en 2016. Pon al margen cuándo pasó cada hecho. Sobra un rótulo.',
            ['Cosió muchos años en su cuarto, cuando no tenía local.', 'Ese mismo año contrató una ayudante.', 'Dos años más tarde se trasteó.'],
            ['2016', '2018', 'antes de 2016', '2017'], [2, 0, 1],
            'Parte del año en que abrió. Fíjate cuál hecho venía de antes y cuál suma años.',
            'Se cuenta desde el año escrito, hacia atrás o hacia adelante.')],
        ['Paso a paso: la cadena del «porque»',
          mira('«**Porque**» trae la causa, que pasó **antes**. Para armar una cadena se ordena desde la primera causa hasta el último efecto.',
            { paras: P(['Los niños llegaron tarde porque no pasó la canoa.', 'No pasó porque el río estaba muy bajo.', 'Estaba bajo porque casi no había llovido.']) }, [
              ['Causa: lo que provoca algo. Efecto: lo que resulta.'],
              ['¿Por qué llegaron tarde? No pasó la canoa. Eso ocurrió antes.', { luz: [0] }],
              ['¿Por qué no pasó? El río estaba bajo. Más atrás todavía.', { luz: [1] }],
              ['¿Por qué estaba bajo? Casi no llovió. Ese es el comienzo.', { luz: [2], nota: { 2: 'comienzo' } }],
              ['Hacia adelante: poca lluvia, río bajo, no hay canoa y llegan tarde.', { luz: [2, 1, 0] }],
              ['Prueba: di la cadena poniendo «y por eso» entre un paso y el siguiente.'],
            ], 'La cadena empieza en la causa más antigua y cada paso se une con «y por eso».'),
          margen('«En el jardín hay mariposas porque hay flores, y hay flores porque Ema sembró». Pon el orden.',
            ['Llegan las mariposas.', 'Ema siembra semillas.', 'Brotan las flores.'],
            ['primero', 'segundo', 'tercero'], [2, 0, 1],
            'Pregunta cuál de los tres hechos tuvo que pasar para que pudiera pasar el siguiente.',
            'El «porque» cuenta hacia atrás; el orden se arma hacia adelante.')],
        ['Paso a paso: quién menciona a quién',
          mira('En un texto revuelto, busca palabras que **suponen algo ya contado**: «ese», «lo recogido», «en él». Van después de aquello.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['En él viajaron los doce jugadores y su profesor.', 'El club de ajedrez fue invitado a un encuentro en Manizales.', 'Con lo recogido alquilaron un bus.', 'Para pagar ese viaje, las familias hicieron una rifa.']) }, [
              ['B presenta al club y la invitación. No depende de ninguna: va primero.', { luz: [1], nota: { 1: '1' } }],
              ['D dice «ese viaje»: antes tuvo que contarse la invitación.', { luz: [3], nota: { 3: '2' } }],
              ['C habla de «lo recogido»: antes tuvo que haber una rifa.', { luz: [2], nota: { 2: '3' } }],
              ['«En él» pide algo masculino donde se viaje: el bus. Va de último.', { luz: [0], nota: { 0: '4' } }],
              ['Quedó así: invitación, rifa, bus y viaje.'],
              ['En un texto con opinión, lo que juzga el final suele cerrar la columna.'],
            ], '«Ese», «lo recogido» o «en él» obligan a ir después de aquello que señalan.'),
          margen('Tres frases revueltas sobre una orquesta escolar. Pon el puesto de cada una.',
            ['Esa donación incluía un violín roto.', 'Una señora donó instrumentos a la escuela.', 'Después de repararlo, un alumno aprendió a tocarlo.'],
            ['va primero', 'va segundo', 'va tercero'], [1, 0, 2],
            'Busca la que no necesita a ninguna otra y luego mira qué señalan «esa» y «lo».',
            'Nada se señala como «esa» ni se repara antes de haber aparecido.')],
        ['Errores comunes con las voces',
          mira('Cuatro **tropiezos** al decidir quién dice qué. Mira por qué no sirven.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Está en el texto, entonces lo dice el autor».', '«Hay un “yo”, entonces habla el autor».', '«El nombre más cercano es el dueño».', '«Lo que se cuenta primero pasó primero».']) }, [
              ['A falla: dentro de un texto pueden hablar muchas personas.', { luz: [0], tacha: [0] }],
              ['B falla: un «yo» entre comillas es de la persona citada.', { luz: [1], tacha: [1] }],
              ['C falla: se puede nombrar a alguien que no está hablando.', { luz: [2], tacha: [2] }],
              ['D falla: un relato puede empezar por el final y devolverse.', { luz: [3], tacha: [3] }],
              ['El remedio: buscar la marca, el verbo y las pistas de tiempo.'],
            ], 'Ni la cercanía de un nombre ni el orden del relato bastan: busca la marca y las fechas.'),
          toca('«Sobre su vecino Jairo, Nubia opina que cocina muy bien». Subraya la afirmación correcta.',
            P(['Jairo opina que él cocina muy bien.', 'Nubia habla bien de la sazón de Jairo.', 'El autor opina que Jairo cocina muy bien.', 'Nubia dice que ella cocina muy bien.']), [1],
            'Separa dos preguntas: quién opina y sobre quién opina.',
            'Una cosa es quién opina y otra de quién se habla.')],
      ],
    },
    practica: {
      'Paso a paso: cuatro clases de voz': ['pista-tipo'],
      'Paso a paso: comillas y dos puntos': ['signo-oficio'],
      'Paso a paso: seguir a cada persona': ['pinta-voces'],
      'Paso a paso: hasta dónde llega el autor': ['genero-o-cita'],
      'Paso a paso: a quiénes reúne «los dos»': ['tira-referente'],
      'Paso a paso: contar el tiempo': ['linea-vida'],
      'Paso a paso: la cadena del «porque»': ['pasos-del-proceso'],
      'Paso a paso: quién menciona a quién': ['ordena-texto'],
    },
    cierre: 'Busca la marca de cada voz, cuenta el tiempo desde lo escrito y ordena según lo que cada frase da por sabido.',
  });
}
;
//#archivo js/explora-det-pu-or.js
// Lecciones muy detalladas del mundo «pu-or» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien casi
// no sabe nada: cada palabra se explica antes de usarse, cada capítulo termina en «tu turno» y los ejercicios van intercalados.
// Los nombres y los casos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ piezas comunes
  const fq = t => `$\\text{${t}}$`;
  // Renglones de pistas encima de unas fichas.
  const pistas = (...l) => K => l.map((t, i) => K.t(170, 15 + i * 17, t, 's')).join('');
  // Puestos en línea para fichas.
  const enFila = (n, y) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (n > 4 ? 66 : 78), y, w: n > 4 ? 62 : 72, et: String(i + 1) }));
  // Sillas alrededor de una mesa para fichas (la primera arriba, en el sentido del reloj) y las pistas debajo.
  const sillas = (n, cy, r, w) => Array.from({ length: n }, (_, i) => { const [x, y] = XPK.at(170, cy, r, 90 - i * 360 / n); return { x: 170 + (x - 170) * 1.35, y, w, h: 38 }; });
  const conPie = (cy, y, ...l) => K => K.c(170, cy, 42, 'fc') + K.arc(170, cy, 28, 60, -60, 'lm') + K.ar(...K.at(170, cy, 28, -50), ...K.at(170, cy, 28, -62), 'lm') +
    l.map((t, i) => K.t(170, y + i * 17, t, 's')).join('');
  // Zonas en columna, con el nombre a la izquierda (para fichas largas).
  const columna = (nombres, y0, paso, n = 3) => nombres.map((et, i) => ({ x: 218, y: y0 + i * paso, w: 240, h: paso - 6, n, et, ex: -168, ey: 5 }));
  // Rejillas.
  const marcas = ['', '✓', '✗'];
  const T = (filas, cols, o = {}) => ({ f: filas.length, c: cols.length, filas, cols, estados: 3, rot: marcas, unoAUno: true, cw: 60, ch: 40, izq: 66, ...o });
  const unos = c => c.filter(x => x === 1).length;
  const emparejar = (n, meta, pista) => ({ meta, pista, dice: c => `${unos(c)} de ${n} ✓. Un toque pone ✓, otro pone ✗ y otro borra.`, lleno: c => unos(c) >= n });
  const lista = (textos, o = {}) => ({ f: textos.length, c: 1, cw: 270, ch: 36, estados: 2, unoAUno: true, celda: i => textos[i], ...o });
  const escoge = (n, meta, pista) => ({ meta, pista, dice: c => `Marcaste ${unos(c)}. Otro toque quita la marca.`, lleno: c => unos(c) >= n });
  const raya = (n, filas) => (K, g) => K.l(g.x(n), g.y(0) - 18, g.x(n), g.y(filas), 'lg');
  // Tabla de errores: a la izquierda lo que está mal y a la derecha lo correcto.
  const errores = filas => (v, K) => K.t(87, 18, 'mal', 's tf') + K.t(253, 18, 'bien', 's to') + filas.map(([m, b], i) => {
    const y = 48 + i * 44;
    return K.f(v['f' + (i + 1)], K.r(8, y - 20, 158, 34, 'ff', 8) + K.t(87, y + 1, m, 's') + K.r(174, y - 20, 158, 34, 'fo', 8) + K.t(253, y + 1, b, 's'));
  }).join('') + (v.t ? K.t(170, 34 + filas.length * 44, v.t, 's ta') : '');
  const marca = (x, y, e, K) => (e > 0.5 ? K.t(x, y, e > 1.5 ? '✗' : '✓', e > 1.5 ? 'b tf' : 'b to') : '');

  // ================================================================================================ pu-or-1 · en línea
  {
    // Cinco puestos en línea; cada quien camina desde la banca hasta su puesto.
    const P5 = [0, 1, 2, 3, 4].map(i => [38 + 66 * i, 136]);
    const cajas = (luz = []) => P5.map(([x], i) => `<rect class="xf ${luz.includes(i) ? 'fg' : 'fn d'}" x="${x - 30}" y="102" width="60" height="68" rx="10"/>`).join('');
    const numeros = K => P5.map(([x], i) => K.t(x, 188, i + 1, 's tm')).join('');

    const vPuestos = (v, K) => {
      const l = Math.round(v.luz), luz = l === 6 ? [0, 4] : l === 7 ? [1, 2, 3] : l ? [l - 1] : [];
      const nombres = ['', 'primero: puesto 1', '', 'centro: puesto 3', '', 'último: puesto 5', 'puntas: 1 y 5', 'fuera de las puntas: 2, 3, 4'];
      return K.t(170, 24, nombres[l] || '', 'ta') + cajas(luz) + K.f(v.num, numeros(K)) +
        K.f(v.a, ['Julián', 'Pilar', 'Bruno', 'Katia', 'Tulio'].map((n, i) => VV.persona(P5[i][0], 136, n, ['fa', 'fg', 'ff', 'fo', 'fa'][i])).join(''));
    };
    const vPalabras = (v, K) => {
      const J = VV.camino(1, [38, 62], P5), Q = VV.camino(v.p, [170, 62], P5);
      return K.t(170, 20, v.t, 'ta') + cajas() + numeros(K) + VV.persona(J[0], J[1], 'Julián', 'fa') +
        VV.persona(Q[0], Q[1], 'Pilar', 'fg') + K.f(v.dos, VV.persona(P5[2][0], 136, 'Pilar', 'fg', true) + K.t(104, 216, 'a un lado o al otro', 's tg'));
    };
    // Edificio de cinco pisos: cada familia sube desde la acera hasta su piso.
    const vEdificio = (v, K) => {
      const Y = i => 176 - i * 32;
      let h = K.t(170, 18, v.t, 'ta');
      for (let i = 0; i < 5; i++) h += K.r(108, Y(i) - 15, 124, 30, 'fc', 4) + K.t(98, Y(i) + 5, `piso ${i + 1}`, 's tm', 'end');
      h += K.f(v.no, K.t(246, Y(0) + 6, '✗', 'b tf'));
      [['pe', 'Peña', 'fa'], ['ni', 'Niño', 'fg'], ['ar', 'Arias', 'ff'], ['go', 'Gómez', 'ff'], ['va', 'Vargas', 'fo']].forEach(([k, nombre, tono], i) => {
        const t = Math.max(0, Math.min(1, v[k] + 1)), y = v[k] < 0 ? XPK.lerp(Y(4 - i), Y(0), t) : Y(v[k]);
        h += VV.chip(XPK.lerp(298, 170, t), y, nombre, tono);
      });
      return h;
    };
    // Nueve casillas numeradas con dos fichas.
    const X9 = i => 8 + 36 * (i - 0.5);
    const vSaltos = (v, K) => {
      let h = K.t(170, 22, v.t, 'ta') + K.t(170, 46, v.s, 's tm');
      for (let i = 1; i <= 9; i++) {
        const dentro = v.e > 0.5 && i > 4 && i < 8, fuera = dentro && v.x > 0.5 && i === 7;
        h += K.r(X9(i) - 16, 96, 32, 38, fuera ? 'ff' : dentro || (v.h > 0.5 && i === 4) ? 'fo' : 'fc', 6) + K.t(X9(i), 154, i, 's tm') + (fuera ? K.t(X9(i), 121, '✗', 'tf') : '');
      }
      const ficha = (p, l, cls) => (p > 0.5 ? K.c(X9(Math.max(1, p)), 115, 13, cls) + K.t(X9(Math.max(1, p)), 120, l) : '');
      h += ficha(v.a, v.la, 'fa') + ficha(v.b, v.lb, 'fg');
      if (v.arco > 0.5 && v.a > 0.5 && v.b > 0.5) {
        const a = X9(v.a), b = X9(v.b), m = (a + b) / 2;
        h += K.pl([[a, 92], [(a + m) / 2, 76], [m, 70], [(m + b) / 2, 76], [b, 92]], 'lg gr') + K.t(m, 182, 'dos saltos', 's tg');
      }
      return h;
    };
    // Seis puestos: parejas con dos puestos en medio.
    const X6 = i => 20 + 50 * (i - 0.5);
    const vParejas = (v, K) => {
      let h = K.t(170, 20, 'entre P y M quedan dos puestos', 'ta') + K.t(170, 40, 'P = Pilar · M = Mireya · B = Bruno', 's tm');
      for (let i = 1; i <= 6; i++) h += K.r(X6(i) - 22, 100, 44, 40, 'fc', 6) + K.t(X6(i), 158, i, 's tm');
      h += K.f(v.b, K.c(X6(4), 120, 14, 'ff') + K.t(X6(4), 125, 'B'));
      if (v.p > 0.5) h += K.c(X6(Math.max(1, v.p)), 120, 14, 'fa') + K.t(X6(Math.max(1, v.p)), 125, 'P');
      if (v.m > 0.5) { const x = X6(Math.max(1, v.m)), y = XPK.lerp(120, 76, v.mal); h += K.c(x, y, 14, 'fg') + K.t(x, y + 5, 'M'); }
      return h + K.f(v.mal, K.t(265, 80, 'ocupado', 's tf', 'start')) + K.t(170, 188, v.l, 'to');
    };
    const X5 = i => 38 + 66 * (i - 1);
    const vPuede = (v, K) => {
      let h = K.t(170, 20, '¿dónde podría ir Lucho?', 'ta') + K.t(170, 42, v.t, 's tm');
      for (let i = 1; i <= 5; i++) {
        const r = v['r' + i];
        h += K.r(X5(i) - 29, 72, 58, 54, r > 1.5 ? 'ff' : r > 0.5 ? 'fo' : 'fc', 8) + K.t(X5(i), 144, i, 's tm') + marca(X5(i), 172, r, K);
      }
      return h + K.f(v.g, VV.persona(X5(2), 96, 'Gabo', 'fa'));
    };
    const FILAS = ['A: Doris · Pilar · Gabo · Lucho', 'B: Lucho · Doris · Pilar · Gabo', 'C: Gabo · Doris · Lucho · Pilar', 'D: Gabo · Pilar · Doris · Lucho'];
    const vRevisa = (v, K) => {
      let h = K.f(v.p, K.t(170, 18, 'Gabo está antes que Lucho', 's ta') + K.t(170, 35, 'Pilar no está en una punta', 's ta') + K.t(170, 52, 'Doris y Lucho van juntos', 's ta'));
      FILAS.forEach((f, i) => { const y = 86 + i * 32, e = v['m' + i]; h += K.r(14, y - 20, 272, 28, e > 1.5 ? 'ff' : e > 0.5 ? 'fo' : 'fc', 7) + K.t(150, y - 1, f, 's') + marca(312, y + 1, e, K); });
      return h + K.t(170, 214, v.w, 's tg');
    };
    const vVagones = (v, K) => {
      const X = p => 50 + 80 * p;
      let h = K.t(170, 18, 'el azul va en el puesto 1', 's ta') + K.t(170, 36, 'el gris va justo después del rojo', 's ta');
      for (let i = 0; i < 4; i++) h += K.r(X(i) - 36, 92, 72, 44, 'fn d', 8) + K.t(X(i), 190, i + 1, 's tm');
      const arco = p => 40 * Math.sin(Math.PI * Math.max(0, Math.min(1, p / 2)));
      h += VV.chip(X(v.r), 114 - arco(v.r), 'rojo', 'ff') + VV.chip(X(1), 114, 'verde', 'fo') + VV.chip(X(v.a), 114 + arco(v.a), 'azul', 'fa') + VV.chip(X(3), 114, 'gris', 'fc');
      return h + K.t(170, 212, v.t, 's tg');
    };
    const SEIS = ['P B T', 'P T B', 'B P T', 'B T P', 'T P B', 'T B P'];
    const vSeis = (v, K) => {
      let h = K.t(170, 18, 'P = Pilar · B = Bruno · T = Tulio', 's tm') + K.t(170, 42, v.t, 's ta');
      SEIS.forEach((s, i) => { const x = 90 + (i % 2) * 160, y = 76 + Math.floor(i / 2) * 36, no = v['x' + i] > 0.5; h += K.r(x - 56, y - 18, 112, 28, no ? 'ff' : 'fc', 7) + K.t(x, y + 1, s, no ? 'tm' : '') + K.f(v['x' + i], K.l(x - 42, y - 4, x + 42, y - 4, 'lf')); });
      return h + K.t(170, 196, v.c, 'to');
    };
    const vSeguro = (v, K) => {
      let h = K.t(170, 20, v.t, 'ta') + K.t(170, 42, 'filas posibles', 's tm');
      ['Pilar · Bruno · Tulio', 'Pilar · Tulio · Bruno', 'Tulio · Pilar · Bruno'].forEach((f, i) => { const y = 78 + i * 36, e = v['s' + i]; h += K.f(v.ver, K.r(30, y - 20, 230, 30, e > 1.5 ? 'ff' : e > 0.5 ? 'fo' : 'fc', 7) + K.t(145, y, f, 's')) + marca(290, y + 2, e, K); });
      return h + K.t(170, 196, v.r, 'b tg');
    };
    const vErr1 = errores([['«antes» es pegado', '«antes»: número menor'], ['«arriba»: piso menor', '«arriba»: piso mayor'], ['a dos: dos en medio', 'a dos: uno en medio'], ['revisar una pista', 'revisarlas todas']]);

    xpDetalla('pu-or-1', {
      antes: [
        ['Desde cero: puestos en una fila',
          xpMira('dibujo', 'Un **acertijo de orden** es un juego: te dan pistas y descubres qué va en cada lugar. Empecemos desde cero, por la fila.', { dib: vPuestos, v: { a: 0, num: 0, luz: 0 }, alto: 196 }, [
            ['Una fila es un grupo puesto en línea, uno tras otro, como en la tienda.', { a: 1 }],
            ['Cada lugar es un puesto. Los numeramos desde donde empieza la fila.', { num: 1 }],
            ['El primero está en el puesto 1: lo atienden antes que a todos.', { luz: 1 }],
            ['El último está en el puesto de número más grande. Aquí, el 5.', { luz: 5 }],
            ['El centro tiene igual de gente a cada lado: dos aquí y dos allá.', { luz: 3 }],
            ['Las puntas, o extremos, son los dos puestos de las orillas: el 1 y el 5.', { luz: 6 }],
            ['Si alguien no está en una punta, solo le sirven el 2, el 3 y el 4.', { luz: 7 }],
          ], 'Primero es el puesto 1, último el de número mayor, centro el del medio y puntas las dos orillas.'),
          xpHaz('casillas', 'Ahora la fila tiene **7** puestos, numerados desde el 1. ¿Qué número tiene cada lugar?',
            { filas: [{ tex: fq('último'), r: '7' }, { tex: fq('centro'), r: '4' }], fichas: ['3', '4', '7', '1', '5'], pista: 'El centro deja la misma cantidad de puestos a cada lado.' },
            'En una fila de 7, el último es el 7 y el centro es el 4: quedan tres a cada lado.')],
        ['Desde cero: las palabras de lugar',
          xpMira('dibujo', 'Las pistas usan palabras muy precisas. Julián está quieto en el puesto 2: mira dónde queda Pilar según cada frase.', { dib: vPalabras, v: { p: -1, dos: 0, t: '' }, alto: 224 }, [
            ['Julián está en el puesto 2. Pilar todavía espera arriba.', { t: 'Julián: puesto 2' }],
            ['Pilar está antes que Julián: su número es menor, más cerca del 1.', { p: 0, t: 'Pilar antes que Julián' }],
            ['Pilar está después de Julián: número mayor. No tiene que ir pegada.', { p: 3, t: 'Pilar después de Julián' }],
            ['Justo después es la casilla siguiente, sin nadie en medio.', { p: 2, t: 'justo después de Julián' }],
            ['Justo antes es la casilla anterior, también pegada.', { p: 0, t: 'justo antes de Julián' }],
            ['Justo detrás significa justo después. Justo delante significa justo antes.', { p: 2, t: 'justo detrás de Julián' }],
            ['Al lado, o junto, es pegado sin decir por cuál lado: el 1 o el 3.', { p: 0, dos: 1, t: 'al lado de Julián' }],
          ], '«Antes» y «después» dan un lado; «justo» obliga a ir pegado; «al lado» es pegado por cualquiera de los dos.'),
          xpHaz('fichas', 'Bruno ya está en el puesto 3. Ubica a los demás con las pistas.', { slots: enFila(5, 112), fijas: { 2: 'Bruno' }, fichas: ['Doris', 'Samuel', 'Tulio', 'Katia'], meta: ['Tulio', 'Katia', 'Bruno', 'Samuel', 'Doris'], alto: 158,
            fondo: pistas('Katia está justo delante de Bruno.', 'Samuel está justo detrás de Bruno.', 'Tulio está antes que Katia.'), pista: 'Delante es hacia el puesto 1; detrás, hacia el último. «Justo» es la casilla pegada.' },
            'Katia queda en el 2 y Samuel en el 4; Tulio solo cabe en el 1 y Doris toma el 5.')],
      ],
      luego: {
        'Bloques que viajan juntos': [
          ['Paso a paso: pisos y pistas con «no»',
            xpMira('dibujo', 'Un edificio es una fila **parada**: el piso 1 queda abajo y los números crecen hacia arriba. Ubiquemos cinco familias.', { dib: vEdificio, v: { pe: -1, ni: -1, ar: -1, go: -1, va: -1, no: 0, t: '' }, alto: 200 }, [
              ['Aquí la fila va hacia arriba: más arriba significa número de piso mayor.', { t: 'abajo el 1, arriba el 5' }],
              ['Los Niño viven en el último piso, el de más arriba: el 5.', { t: 'Niño: el último piso', ni: 4 }],
              ['Una pista como «los Peña no viven en el 1» solo tacha un piso. No dice cuál es.', { t: 'Peña no vive en el 1', no: 1 }],
              ['Arias vive más abajo que Vargas, y Vargas más abajo que Gómez: es una cadena.', { t: 'cadena: Arias, Vargas, Gómez', no: 0 }],
              ['Y los Peña viven justo encima de los Gómez: van pegados, en bloque.', { t: 'bloque: Peña sobre Gómez' }],
              ['La cadena y el bloque llenan, desde abajo, los cuatro pisos libres.', { t: 'del 1 al 4', ar: 0, va: 1, go: 2, pe: 3 }],
              ['Revisa cada pista sobre el edificio armado. Todas se cumplen.', { t: 'todas las pistas cumplen' }],
            ], '«Más abajo» encadena, «justo encima» forma un bloque y una pista con «no» solo tacha un lugar.'),
            xpHaz('fichas', 'Cuatro familias, un piso cada una. Ubícalas en el edificio.', { slots: [0, 1, 2, 3].map(i => ({ x: 180, y: 188 - i * 37, w: 96, h: 32 })), fichas: ['Lara', 'Soto', 'Mejía', 'Rey'], meta: ['Soto', 'Mejía', 'Lara', 'Rey'], alto: 210,
              fondo: K => pistas('Los Lara viven justo debajo de los Rey.', 'Los Soto viven más abajo que los Lara.', 'Los Mejía no viven en el 1 ni en el 4.')(K) + [0, 1, 2, 3].map(i => K.t(122, 193 - i * 37, `piso ${i + 1}`, 's tm', 'end')).join(''),
              pista: 'Ordena primero a Soto, Lara y Rey. Después mira dónde cabe Mejía sin quedar en una orilla.' }, 'Soto, Lara y Rey van en ese orden; Mejía solo cabe en el 2, entre Soto y el bloque.')],
          ['Paso a paso: distancias en la fila',
            xpMira('dibujo', 'Algunas pistas dan una **distancia**: cuántos saltos hay de un puesto a otro. Se cuentan casilla por casilla.', { dib: vSaltos, v: { a: 0, b: 0, la: 'G', lb: 'D', arco: 0, h: 0, e: 0, x: 0, t: '', s: '' }, alto: 192 }, [
              ['Gabo está en el 3. Doris va dos puestos detrás de él.', { a: 3, t: 'Doris, dos puestos detrás', s: 'G = Gabo · D = Doris' }],
              ['Un salto al 4 y otro al 5. Detrás se suma: 3 más 2 es 5.', { b: 5, arco: 1 }, '$3 + 2 = 5$'],
              ['Entre los dos queda una casilla, la 4. A dos puestos no es ir pegados.', { h: 1 }],
              ['Mireya va dos puestos antes que Fabián, que está en el 8. Antes se resta.', { a: 8, b: 6, la: 'F', lb: 'M', h: 0, t: 'Mireya, dos puestos antes', s: 'F = Fabián · M = Mireya' }, '$8 - 2 = 6$'],
              ['En una fila de 9, el último es el 9. Justo delante de él está el 8.', { a: 9, b: 8, la: 'U', lb: 'D', arco: 0, t: 'el último y el de delante', s: 'U = el último · D = delante' }],
              ['Entre el 4 y el 8 están el 5, el 6 y el 7. Las dos orillas no cuentan.', { a: 4, b: 8, la: 'A', lb: 'B', e: 1, t: 'entre el 4 y el 8', s: '' }],
              ['Si además no puede estar al lado del 8, se tacha el 7. Quedan 5 y 6.', { x: 1, t: 'entre ellos, sin tocar al 8' }],
            ], 'Detrás o después se suma; delante o antes se resta. «Entre» no cuenta las orillas.'),
            xpMira('dibujo', '¿Y si no sabes dónde está **ninguno** de los dos? Se hace la lista de parejas posibles, empezando por el puesto 1.', { dib: vParejas, v: { b: 0, p: 0, m: 0, mal: 0, l: '' }, alto: 196 }, [
              ['Fila de 6 y Bruno en el 4. Pilar va antes que Mireya, con dos puestos entre ellas.', { b: 1 }],
              ['Pilar en 1 pide a Mireya en 4. Pero ese puesto ya es de Bruno.', { p: 1, m: 4, mal: 1 }],
              ['Pilar en 2 y Mireya en 5: los dos libres. Se anota esa pareja.', { p: 2, m: 5, mal: 0, l: 'sirve: 2 y 5' }],
              ['Pilar en 3 y Mireya en 6: también sirve. Más allá ya no caben.', { p: 3, m: 6, l: 'sirven: 2 y 5, 3 y 6' }],
              ['Si otra pista dice que Mireya es la última, queda una sola: 3 y 6.', { l: 'queda: 3 y 6' }],
            ], 'Prueba las parejas en orden y borra las que caigan sobre un puesto ocupado.'),
            xpHaz('rejilla', 'Fila de 7. Tulio está en el 2. Doris va **tres** puestos antes que Lucho. Toca todos los puestos posibles de **Doris**.',
              { f: 1, c: 7, filas: ['Doris'], cols: ['1', '2', '3', '4', '5', '6', '7'], izq: 56, cw: 38, ch: 40, estados: 2, rot: ['', 'D'], unoAUno: true, ...escoge(3, [0, 2, 3], 'Prueba cada puesto: Lucho queda tres más allá, y nadie puede caer sobre Tulio.') },
              'Doris puede ir en 1, 3 o 4, con Lucho en 4, 6 o 7. En el 2 chocaría con Tulio.')],
          ['Paso a paso: dónde puede ir alguien',
            xpMira('dibujo', 'A veces no preguntan el puesto de alguien, sino **en cuáles podría ir**. Puede haber varias respuestas.', { dib: vPuede, v: { g: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, t: '' }, alto: 186 }, [
              ['Podría quiere decir que ese puesto no rompe ninguna pista.', { t: '«podría»: no rompe nada' }],
              ['Pistas: Gabo es el segundo, y Lucho está antes que Doris.', { g: 1, t: 'Lucho antes que Doris' }],
              ['Probamos puesto por puesto. El 2 ya es de Gabo: se tacha.', { r2: 2 }],
              ['En el 1, Doris cabe más atrás: sirve. En el 3 también.', { r1: 1, r3: 1 }],
              ['En el 4, Doris va en el 5: sirve. En el 5 no queda nada detrás.', { r4: 1, r5: 2 }],
              ['Lucho podría ir en 1, 3 o 4. No se escoge uno: se dicen todos.', { t: 'podría: 1, 3 y 4' }],
              ['Si se agrega que Doris no es la última, el 4 también se cae.', { r4: 2, t: 'y Doris no es la última' }],
            ], 'Para saber dónde podría ir alguien, prueba cada puesto y guarda todos los que no chocan.'),
            xpHaz('rejilla', 'Fila de 7. Pilar es la cuarta. Bruno y Katia van juntos, en cualquier orden, y Katia no es la última. Toca los puestos de **Katia**.',
              { f: 1, c: 7, filas: ['Katia'], cols: ['1', '2', '3', '4', '5', '6', '7'], izq: 56, cw: 38, ch: 40, estados: 2, rot: ['', 'K'], unoAUno: true, ...escoge(5, [0, 1, 2, 4, 5], 'Los dos juntos caben a un lado o al otro de Pilar. Prueba cada puesto para Katia.') },
              'Juntos caben en 1-2, 2-3, 5-6 o 6-7. Sin el 7, Katia puede ir en 1, 2, 3, 5 o 6.')],
        ],
        'Probar y descartar': [
          ['Paso a paso: revisar filas ya armadas',
            xpMira('dibujo', 'Otras veces te dan **filas ya armadas** y debes decir cuáles no sirven. Se revisan pista por pista.', { dib: vRevisa, v: { p: 0, m0: 0, m1: 0, m2: 0, m3: 0, w: '' }, alto: 224 }, [
              ['Tres pistas. Y cuatro filas que alguien propuso.', { p: 1, w: 'de izquierda a derecha' }],
              ['Fila A: Doris y Lucho quedan separados. Una sola pista rota basta.', { m0: 2, w: 'A rompe la tercera' }],
              ['Fila B: Gabo quedó después de Lucho. Se tacha sin seguir mirando.', { m1: 2, w: 'B rompe la primera' }],
              ['Fila C: Pilar está en la orilla derecha, que es una punta. Fuera.', { m2: 2, w: 'C rompe la segunda' }],
              ['Fila D: cumple la primera, la segunda y la tercera.', { m3: 1, w: 'D cumple las tres' }],
              ['Se descarta con una falla, pero se acepta solo si no hay ninguna.', { w: 'solo D sirve' }],
            ], 'Una fila se descarta con una sola pista rota y se acepta solo si cumple todas.'),
            xpMira('dibujo', 'Si una fila ya armada está mal, se arregla **intercambiando** dos: cada uno toma el puesto del otro.', { dib: vVagones, v: { r: 0, a: 2, t: '' }, alto: 220 }, [
              ['Cuatro vagones de un tren, mal puestos, y dos pistas.', { t: 'así están' }],
              ['La primera pide el azul en el puesto 1. Está en el 3: falla.', { t: 'el azul está mal' }],
              ['En el puesto 1 está el rojo. Esos dos se van a intercambiar.', { t: 'azul por rojo' }],
              ['El azul pasa al 1 y el rojo al 3. Los otros no se mueven.', { r: 2, a: 0, t: 'intercambio hecho' }],
              ['Revisa todo otra vez: azul en el 1, y el gris va justo tras el rojo.', { t: 'las dos cumplen' }],
              ['Un cambio puede dañar una pista que ya servía: por eso se revisa de nuevo.', { t: 'siempre se vuelve a mirar' }],
            ], 'Mueve primero lo que tiene puesto fijo y vuelve a revisar todas las pistas.'),
            xpHaz('rejilla', 'El pan va antes que el queso y la leche no está en una punta. Toca las filas que cumplen **las dos** pistas.',
              lista(['queso · leche · pan · café', 'pan · leche · café · queso', 'leche · pan · queso · café', 'café · pan · leche · queso'], escoge(2, [1, 3], 'Revisa en cada fila primero el pan y el queso, y después las orillas.')),
              'La primera pone el queso antes que el pan y la tercera deja la leche en una punta.')],
          ['Paso a paso: cuántas filas deja una pista',
            xpMira('dibujo', 'Con tres personas se pueden escribir **todas** las filas. Así se ve cuánto sirve cada pista.', { dib: vSeis, v: { x0: 0, x1: 0, x2: 0, x3: 0, x4: 0, x5: 0, t: '', c: '' }, alto: 204 }, [
              ['Primero va uno de los tres, y los otros dos se ordenan de dos formas.', { t: 'tres veces dos: seis filas', c: '6 filas' }],
              ['Pista: Pilar no es la primera. Tacha las dos que empiezan con P.', { x0: 1, x1: 1, t: 'Pilar no es la primera', c: 'quedan 4' }],
              ['Quedan cuatro. Una sola pista casi nunca alcanza.', { t: 'todavía hay varias' }],
              ['Sumamos: Bruno va justo delante de Tulio. Solo B T P lo cumple.', { x2: 1, x4: 1, x5: 1, t: 'y Bruno justo delante de Tulio', c: 'queda 1' }],
              ['Cambiemos la segunda pista por otra: Bruno no es el último.', { x2: 0, x4: 1, x3: 0, x5: 0, t: 'y Bruno no es el último', c: 'quedan 3' }],
              ['Esa pareja deja tres filas: no basta. Hay que buscar la que deja una.', { t: 'no basta' }],
            ], 'Dos pistas bastan cuando entre las dos tachan todas las filas menos una.'),
            xpHaz('casillas', 'P, B y T hacen fila. Quedan **BPT, BTP, TPB y TBP**. ¿Cuántas de esas cuatro sobreviven con cada pista, por separado?',
              { filas: [{ tex: fq('T es primero'), r: '2' }, { tex: fq('T es último'), r: '1' }, { tex: fq('B antes que P'), r: '3' }], fichas: ['1', '2', '3', '4', '0'], pista: 'Lee las cuatro filas una por una con cada pista y cuenta las que cumplen.' },
              'Con T primero quedan TPB y TBP; con T último, BPT; con B antes que P, tres.')],
          ['Paso a paso: lo seguro y lo posible',
            xpMira('dibujo', 'Hay acertijos donde las pistas no dan una sola fila. Aun así hay cosas **seguras**. Veamos cómo reconocerlas.', { dib: vSeguro, v: { ver: 0, s0: 0, s1: 0, s2: 0, t: '', r: '' }, alto: 204 }, [
              ['Pista única: Pilar está antes que Bruno. También juega Tulio.', { t: 'Pilar antes que Bruno' }],
              ['Estas son las tres filas que la cumplen. No hay más.', { ver: 1 }],
              ['Pilar es la primera: pasa en dos filas y en una no. Podría ser.', { t: '¿Pilar es la primera?', s0: 1, s1: 1, s2: 2, r: 'podría' }],
              ['Bruno no es el primero: pasa en las tres. Eso sí es seguro.', { t: '¿Bruno no es el primero?', s0: 1, s1: 1, s2: 1, r: 'seguro' }],
              ['Bruno es el primero: no pasa en ninguna. Es imposible.', { t: '¿Bruno es el primero?', s0: 2, s1: 2, s2: 2, r: 'imposible' }],
              ['Tener certeza es que pase en todas las filas. Una que falle la descarta.', { t: 'certeza: en todas', r: '' }],
            ], 'Seguro: pasa en todas las filas posibles. Podría: en algunas. Imposible: en ninguna.'),
            xpHaz('fichas', 'G es Gabo, D Doris y L Lucho. Solo son posibles **GDL, DGL y DLG**. Lleva cada frase a su lugar.', { slots: columna(['seguro', 'podría', 'nunca'], 58, 54), fichas: ['G es 1.º', 'L es 1.º', 'L no es 1.º', 'D antes de L'], meta: [['L no es 1.º', 'D antes de L'], 'G es 1.º', 'L es 1.º'], alto: 196,
              fondo: pistas('Filas: GDL, DGL y DLG'), pista: 'Cuenta en cuántas de las tres filas se cumple cada frase.' }, 'Dos frases pasan en las tres filas, «G es 1.º» solo en una y «L es 1.º» en ninguna.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira los **cuatro errores** que más se repiten. Conocerlos te ahorra puntos.', { dib: vErr1, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: leer «antes» como si dijera «justo antes».', { f1: 1 }],
              ['Antes admite cualquier número menor, pegado o lejos.', { t: 'solo «justo» obliga a ir pegado' }],
              ['Error 2: en un edificio, creer que más arriba es un número menor.', { f2: 1, t: '' }],
              ['Error 3: creer que a dos puestos quedan dos en medio. Del 1, es el 3.', { f3: 1 }, '$1 + 2 = 3$'],
              ['En una carrera, llegar antes es un puesto menor: el ganador va en el 1.', { t: 'ganar la carrera: puesto 1' }],
              ['Error 4: parar al primer acierto. Lee cada pista sobre tu fila final.', { f4: 1, t: '' }],
            ], '«Antes» no es «justo antes», a dos puestos queda uno en medio y se revisan todas las pistas.'),
            xpHaz('casillas', 'Carrera de 6 sin empates: Katia llegó en el puesto 5. ¿En qué puesto llegó cada uno?',
              { filas: [{ tex: fq('Bruno, dos antes que ella'), r: '3' }, { tex: fq('Tulio, justo después'), r: '6' }], fichas: ['2', '3', '4', '6', '7'], pista: 'Antes se resta y después se suma. Cuenta los saltos desde el puesto de Katia.' },
              'Bruno: $5 - 2 = 3$. Tulio: $5 + 1 = 6$.')],
        ],
      },
      practica: {
        'Bloques que viajan juntos': ['fila-cine'],
        'Paso a paso: pisos y pistas con «no»': ['pisos-edificio'],
        'Paso a paso: distancias en la fila': ['llegada-carrera', 'corre-puesto'],
        'Paso a paso: dónde puede ir alguien': ['puestos-posibles'],
        'Paso a paso: revisar filas ya armadas': ['tacha-filas', 'un-cambio'],
        'Paso a paso: cuántas filas deja una pista': ['pistas-justas'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Puestos, palabras de lugar, bloques, distancias, probar y descartar, y distinguir lo seguro de lo posible.',
    });
  }

  // ================================================================================================ pu-or-2 · en círculo
  {
    const TONOS = ['fa', 'fg', 'ff', 'fo', 'fa', 'fg'];
    const halo = (x, y, cls = 'la gr') => `<circle class="xl ${cls}" cx="${XPK.n(x)}" cy="${XPK.n(y - 1)}" r="33"/>`;
    // Una fila que se cierra en círculo.
    const vCierra = (v, K) => {
      const N = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
      const P = N.map((_, i) => { const [x, y] = K.at(170, 124, 82, 90 - i * 72); return [K.lerp(40 + 65 * i, x, v.k), K.lerp(124, y, v.k)]; });
      const l = Math.round(v.luz);
      let h = K.f(v.flecha, K.arc(170, 124, 30, 60, -60, 'lm') + K.ar(...K.at(170, 124, 30, -50), ...K.at(170, 124, 30, -62), 'lm'));
      const luz = l === 1 ? [0, 4] : l === 2 ? [1, 2, 3] : l === 3 ? [0, 1] : l === 4 ? [4, 0] : [];
      for (const i of luz) h += halo(...P[i], i === 2 && l === 2 ? 'lg gr' : 'la gr');
      N.forEach((n, i) => { h += VV.persona(P[i][0], P[i][1] - 3, n, TONOS[i]); });
      return h + K.t(14, 18, v.t, 'ta', 'start');
    };
    // Mesa de n sillas: s es la silla (puede ser a medio camino).
    const silla = (K, s, n, cy = 122, R = 82) => K.at(170, cy, R, 90 - s * 360 / n);
    const base = (K, n, cy = 122, R = 82) => {
      let h = K.c(170, cy, R - 42, 'fc');
      for (let i = 0; i < n; i++) { const [x, y] = silla(K, i, n, cy, R); h += `<circle class="xf fn d" cx="${K.n(x)}" cy="${K.n(y)}" r="${R > 75 ? 30 : 27}"/>`; }
      return h;
    };
    const quien = (K, s, n, nombre, tono, fantasma, cy, R) => { const [x, y] = silla(K, s, n, cy, R); return VV.persona(x, y - 4, nombre, tono, fantasma); };
    const cruz = (K, s, n) => { const [x, y] = silla(K, s, n); return K.t(x, y + 7, '✗', 'b tf'); };

    const vVecinos = (v, K) => base(K, 6) + K.f(v.p, quien(K, 0, 6, 'Pilar', 'fa')) +
      K.f(v.dos, quien(K, 1, 6, 'Gabo', 'fg', true) + quien(K, 5, 6, 'Gabo', 'fg', true)) +
      K.f(v.no, cruz(K, 1, 6) + cruz(K, 5, 6)) + K.f(v.g, quien(K, 1, 6, 'Gabo', 'fg')) +
      K.f(v.d, quien(K, 2, 6, 'Doris', 'ff') + quien(K, 3, 6, 'Lucho', 'fo')) + K.f(v.luz, halo(...silla(K, 2, 6), 'lg gr'));
    // Dos mesas pequeñas para compararlas.
    const vIguales = (v, K) => {
      const rueda = (x, orden) => { let h = K.c(x, 112, 54, 'fn'); [...orden].forEach((l, i) => { const [a, b] = K.at(x, 112, 54, 90 - i * 90); h += K.c(a, b, 17, l === 'G' ? 'fg' : 'fc') + K.t(a, b + 5, l); }); return h; };
      return K.t(86, 22, 'modelo', 's tm') + K.t(254, 22, 'otra', 's tm') + rueda(86, 'GDLP') + rueda(254, v.o) +
        K.t(86, 204, v.a, 'ta') + K.t(254, 204, v.b, 'tg') + K.t(170, 228, v.r, v.r === 'la misma' ? 'to' : 'tf');
    };
    const vSentar = (v, K) => base(K, 6) + K.f(v.g, quien(K, 0, 6, 'Gabo', 'fa')) + K.f(v.l, quien(K, 3, 6, 'Lucho', 'fg')) +
      K.f(v.dos, quien(K, 1, 6, 'Doris', 'ff', true) + quien(K, 5, 6, 'Doris', 'ff', true)) + K.f(v.d, quien(K, v.ds, 6, 'Doris', 'ff')) +
      K.f(v.p, quien(K, 2, 6, 'Pilar', 'fo')) + K.f(v.mal, cruz(K, 0, 6) + K.t(170, 127, 'choca', 'tf')) +
      K.f(v.b, quien(K, 5, 6, 'Bruno', 'fa')) + K.f(v.k, quien(K, 4, 6, 'Katia', 'fg'));
    const vCambio = (v, K) => {
      const cy = 142, R = 72;
      const dentro = R - 34 * Math.sin(Math.PI * Math.max(0, Math.min(1, v.l - 1)));
      return K.t(170, 16, 'Doris sigue a Gabo', 's ta') + K.t(170, 33, 'Pilar está frente a Doris', 's ta') + base(K, 4, cy, R) +
        quien(K, 0, 4, 'Gabo', 'fa', false, cy, R) + quien(K, v.l, 4, 'Lucho', 'fg', false, cy, dentro) + quien(K, v.d, 4, 'Doris', 'ff', false, cy, R) +
        quien(K, 3, 4, 'Pilar', 'fo', false, cy, R) + K.t(8, 238, v.t, 's tg', 'start');
    };
    const vCollar = (v, K) => {
      const S = i => K.at(170, 120, 84, 90 - i * 60);
      let h = K.arc(170, 120, 84, 0, 360, 'lm');
      for (let i = 0; i < 6; i++) { const [x, y] = S(i); h += K.c(x, y, 29, 'fop') + K.c(x, y, 29, 'fn d'); }
      [['nac', 'nácar', 0, 'fa'], ['oro', 'oro', 5, 'fg'], ['mad', 'madera', 3, 'ff'], ['vid', 'vidrio', 4, 'fo'], ['pla', 'plata', 1, 'fa'], ['cue', 'cuero', 2, 'fg']].forEach(([k, n, s, t]) => { const [x, y] = S(s); h += K.f(v[k], K.c(x, y, 29, t) + K.t(x, y + 5, n, 's')); });
      h += K.f(v.no * (1 - v.mad) * (1 - v.pla), [1, 4].map(i => (i === 4 && v.vid > 0.5 ? '' : K.t(S(i)[0], S(i)[1] + 7, '✗', 'b tf'))).join(''));
      return h + K.t(170, 125, v.t, 's ta');
    };
    // Anillo numerado: `de` (oro), `a` (verde), `b` (naranja) y un señalador en k.
    const vAnillo = (v, K) => {
      const n = v.n, S = s => K.at(170, 118, 90, 90 - (s - 1) * 360 / n);
      const num = s => ((Math.round(s) - 1) % n + n) % n + 1;
      let h = K.c(170, 118, 90, 'fn');
      for (let i = 1; i <= n; i++) {
        const [x, y] = S(i), aqui = v.ver > 0.5 && i === num(v.k) && i !== v.de && i !== v.a && i !== v.b;
        h += K.c(x, y, 14, i === v.de ? 'fg' : i === v.a ? 'fo' : i === v.b ? 'ff' : aqui ? 'fA' : 'fc') + K.t(x, y + 5, i, aqui ? 's tc' : 's');
      }
      h += K.f(v.ver, K.ar(170, 118, ...K.at(170, 118, 66, 90 - (v.k - 1) * 360 / n), 'la gr') + K.c(170, 118, 44, 'fop'));
      return h + K.t(170, 114, v.c1, 'ta') + K.t(170, 134, v.c2, 's tm');
    };
    const vSalen = (v, K) => {
      const N = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
      const S = i => K.at(170, 124, 86, 90 - i * 72);
      let h = K.arc(170, 124, 16, 60, -60, 'lm') + K.ar(...K.at(170, 124, 16, -45), ...K.at(170, 124, 16, -64), 'lm');
      N.forEach((n, i) => { const [x, y] = S(i); const fuera = v['o' + i] > 0.5; h += VV.persona(x, y - 3, n, TONOS[i], fuera) + K.f(v['o' + i], K.t(x, y - 7, '✗', 'b tf')); });
      const dice = (i, t, cls) => { if (i < -0.5) return ''; const [x, y] = K.at(170, 124, 44, 90 - i * 72); return K.t(x, y + 5, t, cls); };
      return h + dice(Math.round(v.u), 'uno', 's ta') + dice(Math.round(v.w), 'dos', 's tg') + K.t(8, 18, v.t, 's tm', 'start');
    };
    const vErr2 = errores([['tras la 12, la 13', 'tras la 12, la 1'], ['frente a 3 de 10: la 7', 'es 3 + 5, la 8'], ['girar: otra mesa', 'girar: la misma'], ['a 3 sillas: una sola', 'a 3: por dos lados']]);

    xpDetalla('pu-or-2', {
      antes: [
        ['Desde cero: la mesa redonda',
          xpMira('dibujo', 'Hay acertijos con gente alrededor de una **mesa redonda**. Antes de resolverlos, veamos qué cambia cuando una fila se cierra.', { dib: vCierra, v: { k: 0, luz: 0, flecha: 0, t: '' }, alto: 228 }, [
            ['Cinco personas en fila: Gabo es el primero y Bruno, el último.', { t: 'en fila' }],
            ['La fila se cierra en círculo, como alrededor de una mesa redonda.', { k: 1, t: 'en ronda' }],
            ['Gabo y Bruno quedaron juntos. En un círculo no hay primero ni último.', { luz: 1 }],
            ['Cada persona tiene dos vecinos: los que quedan pegados a sus lados.', { luz: 2 }],
            ['El sentido del reloj es hacia donde giran las agujas: de arriba a la derecha.', { flecha: 1, luz: 0 }],
            ['Doris sigue a Gabo: es la próxima después de él al girar como el reloj.', { luz: 3 }],
            ['Y quien sigue a Bruno es Gabo otra vez: la ronda nunca se acaba.', { luz: 4 }],
          ], 'Un círculo no tiene puntas: cada uno tiene dos vecinos y «sigue» es el próximo en el sentido del reloj.'),
          xpHaz('casillas', 'En el sentido del reloj se sientan **Mireya, Tulio, Katia y Samuel**. ¿Quién sigue a cada uno?',
            { filas: [{ tex: fq('sigue a Samuel'), r: 'Mireya' }, { tex: fq('sigue a Tulio'), r: 'Katia' }], fichas: ['Tulio', 'Mireya', 'Samuel', 'Katia'], pista: 'La lista se cierra: después del último nombre vuelve el primero.' },
            'Después de Samuel, el último de la lista, vuelve Mireya; y a Tulio lo sigue Katia.')],
        ['Desde cero: vecinos y «entre»',
          xpMira('dibujo', 'Tres frases aparecen todo el tiempo en las mesas: **vecino**, **no es vecino** y **está entre**. Miremos una por una.', { dib: vVecinos, v: { p: 0, dos: 0, no: 0, g: 0, d: 0, luz: 0 }, alto: 236 }, [
            ['Seis sillas en ronda. Sentamos a Pilar en la de arriba.', { p: 1 }],
            ['Gabo es vecino de Pilar: va pegado, a un lado o al otro.', { dos: 1 }],
            ['«Gabo sigue a Pilar» ya dice el lado: es el siguiente como gira el reloj.', { dos: 0, g: 1 }],
            ['«No es vecino de Pilar» tacha las dos sillas pegadas a ella.', { g: 0, no: 1 }],
            ['Doris está entre Gabo y Lucho: es vecina de los dos a la vez.', { no: 0, g: 1, d: 1 }],
            ['Los tres forman un bloque con Doris siempre en la mitad.', { luz: 1 }],
          ], 'Vecino: pegado por cualquier lado. Estar entre dos: ser vecino de ambos, como el queso de un sánduche.'),
          xpHaz('fichas', 'Bruno ya está sentado. Sienta a los demás; «sigue» es en el sentido del reloj.', { slots: sillas(5, 108, 84, 66), fijas: { 0: 'Bruno' }, fichas: ['Mireya', 'Tulio', 'Katia', 'Samuel'], meta: ['Bruno', 'Katia', 'Samuel', 'Tulio', 'Mireya'], alto: 246,
            fondo: conPie(108, 221, 'Katia sigue a Bruno.', 'Samuel está entre Katia y Tulio.'), pista: 'Empieza por quien sigue a Bruno. «Entre» obliga a tocar a los dos.' },
            'Katia sigue a Bruno; Samuel queda tras ella, Tulio al otro lado de Samuel y Mireya donde sobra.')],
      ],
      luego: {
        'Fija a uno': [
          ['Paso a paso: ¿es la misma mesa?',
            xpMira('dibujo', 'Dos dibujos pueden verse distintos y ser **la misma mesa**. Importa quién sigue a quién, no dónde quedó dibujado.', { dib: vIguales, v: { o: 'LPGD', a: '', b: '', r: '' }, alto: 236 }, [
              ['Truco: lee cada mesa como gira el reloj, empezando por la misma persona.', {}],
              ['El modelo, empezando en G: G, D, L, P.', { a: 'G D L P' }],
              ['La otra, empezando en G: G, D, L, P. Es igual, solo está girada.', { b: 'G D L P', r: 'la misma' }],
              ['Ahora esta otra. Desde G se lee: G, P, L, D.', { o: 'GPLD', b: 'G P L D', r: '' }],
              ['Va al revés, como en un espejo: a G ya no lo sigue D. Es otra.', { r: 'otra mesa' }],
              ['Y si dos cambian de silla, como G, L, D, P, tampoco es la misma.', { o: 'GLDP', b: 'G L D P' }],
            ], 'Es la misma mesa si, leída desde la misma persona y como el reloj, sale el mismo orden.'),
            xpHaz('rejilla', 'Modelo, en el sentido del reloj: **K, S, T, M**. Toca las mesas que son la misma, solo girada.',
              lista(['T, M, K, S', 'S, K, M, T', 'M, K, S, T', 'K, T, S, M'], { cw: 200, ...escoge(2, [0, 2], 'Empieza a leer cada mesa desde K, da la vuelta y compara con el modelo.') }),
              'Leídas desde K, la primera y la tercera dan K, S, T, M. Las otras no.')],
        ],
        'Frente a frente': [
          ['Paso a paso: sentar con varias pistas',
            xpMira('dibujo', 'Con muchas pistas, el orden importa: primero las que se apoyan en alguien **ya sentado**. Veámoslo con seis.', { dib: vSentar, v: { g: 0, l: 0, dos: 0, d: 0, ds: 5, p: 0, mal: 0, b: 0, k: 0 }, alto: 236 }, [
              ['Fijamos a Gabo. Ahora buscamos una pista que hable de él.', { g: 1 }],
              ['Lucho está frente a Gabo: se cuentan tres sillas, la mitad.', { l: 1 }],
              ['Doris está entre Gabo y Pilar: va pegada a Gabo. Hay dos lados.', { dos: 1 }],
              ['Pilar sigue a Doris. Si Doris va a la izquierda, Pilar caería sobre Gabo.', { dos: 0, d: 1, mal: 1 }],
              ['Entonces Doris sigue a Gabo, y Pilar sigue a Doris.', { ds: 7, mal: 0, p: 1 }],
              ['Bruno no es vecino de Lucho: de las dos libres, solo le sirve una.', { b: 1 }],
              ['Katia, la que falta, toma la última silla.', { k: 1 }],
            ], 'Fija a uno, usa las pistas que hablan de los ya sentados y descarta el lado que choque.'),
            xpMira('dibujo', 'Otra situación: la mesa ya está llena pero **mal armada**. Se arregla cambiando de silla a dos personas.', { dib: vCambio, v: { l: 1, d: 2, t: '' }, alto: 244 }, [
              ['Dos pistas arriba. Gabo no se puede mover.', { t: 'así están' }],
              ['Revisa cada una. Doris no sigue a Gabo: ahí está Lucho.', { t: 'falla una' }],
              ['Doris necesita esa silla, así que se intercambia con Lucho.', { t: 'cambio' }],
              ['Cada uno toma la silla que tenía el otro.', { l: 2, d: 1, t: 'cambiados' }],
              ['Vuelve a revisar todo: Doris sigue a Gabo y Pilar quedó frente a ella.', { t: 'cumplen' }],
            ], 'Para arreglar una mesa, pon bien lo que depende del fijo y vuelve a revisar todas las pistas.'),
            xpHaz('fichas', 'Samuel ya está sentado. Sienta a los otros cinco.', { slots: sillas(6, 108, 84, 64), fijas: { 0: 'Samuel' }, fichas: ['Yesid', 'Tulio', 'Mireya', 'Katia', 'Fabián'], meta: ['Samuel', 'Mireya', 'Fabián', 'Katia', 'Tulio', 'Yesid'], alto: 282,
              fondo: conPie(108, 224, 'Katia está frente a Samuel.', 'Tulio sigue a Katia.', 'Mireya es vecina de Samuel.', 'Fabián está entre Mireya y Katia.'), pista: 'Sienta primero a Katia y a Tulio; después prueba a Mireya por los dos lados.' },
              'Katia enfrente y Tulio tras ella. Mireya sigue a Samuel para que Fabián quepa entre ella y Katia.')],
          ['Paso a paso: vecinos en un collar',
            xpMira('dibujo', 'Un **collar cerrado** funciona igual que una mesa: cada cuenta, o bolita, tiene dos vecinas. Armemos uno.', { dib: vCollar, v: { nac: 0, oro: 0, mad: 0, vid: 0, pla: 0, cue: 0, no: 0, t: '' }, alto: 238 }, [
              ['El nácar ya está arriba. La última cuenta del collar lo toca.', { nac: 1 }],
              ['El nácar sigue al oro: el oro va justo antes, contra el reloj.', { oro: 1, t: 'oro, luego nácar' }],
              ['La madera no toca ni al oro ni al nácar: se tachan sus vecinas libres.', { no: 1, t: 'quedan 2' }],
              ['El vidrio está entre la madera y el oro: va pegado a los dos.', { vid: 1, t: '' }],
              ['Así la madera queda justo al otro lado del vidrio.', { mad: 1 }],
              ['La plata sigue al nácar y el cuero ocupa el hueco que sobra.', { pla: 1, cue: 1, t: 'completo' }],
            ], 'En un collar cerrado la primera y la última cuenta también son vecinas.'),
            xpHaz('fichas', 'El coco ya está en el collar. Ensarta las demás cuentas.', { slots: sillas(4, 108, 74, 66), fijas: { 0: 'coco' }, fichas: ['vidrio', 'oro', 'plata'], meta: ['coco', 'oro', 'vidrio', 'plata'], alto: 236,
              fondo: conPie(108, 210, 'El coco sigue a la plata.', 'El oro está frente a la plata.'), pista: 'Si el coco sigue a la plata, la plata va justo antes del coco.' },
              'La plata queda antes del coco, el oro frente a ella y el vidrio en el último hueco.')],
        ],
        'Dar la vuelta contando': [
          ['Paso a paso: la silla de enfrente',
            xpMira('dibujo', 'Si las sillas tienen **número**, la de enfrente se calcula sin dibujar: se avanza la mitad de las sillas.', { dib: vAnillo, v: { n: 18, de: 0, a: 0, b: 0, k: 1, ver: 0, c1: '', c2: '' }, alto: 226 }, [
              ['Dieciocho sillas, numeradas como gira el reloj.', { c1: '18 sillas' }],
              ['Media mesa es la mitad de 18, o sea 9 sillas.', { c1: 'mitad', c2: '9 sillas' }, '$18 \\div 2 = 9$'],
              ['Frente a la 2: avanza 9 y llegas a la 11.', { de: 2, a: 11, c1: '2 + 9', c2: '= 11' }, '$2 + 9 = 11$'],
              ['Frente a la 15: 15 más 9 es 24, y no existe la silla 24.', { de: 15, a: 0, c1: '15 + 9', c2: '= 24' }, '$15 + 9 = 24$'],
              ['Al pasar la última se empieza otra vez: quita una vuelta de 18.', { a: 6, c1: '24 − 18', c2: '= 6' }, '$24 - 18 = 6$'],
              ['Retroceder 9 desde la 15 lleva a la misma silla, la 6.', { c1: '15 − 9', c2: '= 6' }, '$15 - 9 = 6$'],
              ['Ojo: frente a la 15 no está la 3. No se resta del total.', { b: 3, c1: 'no es la 3', c2: '' }],
            ], 'Enfrente: suma la mitad de las sillas y, si te pasas del total, resta el total.'),
            xpHaz('casillas', 'La mesa tiene **14** sillas numeradas. ¿Qué silla queda frente a cada una?',
              { filas: [{ tex: fq('frente a la 3'), r: '10' }, { tex: fq('frente a la 12'), r: '5' }], fichas: ['2', '5', '10', '11', '19'], pista: 'La mitad de 14 es 7. Si la suma pasa de 14, resta 14.' },
              '$3 + 7 = 10$. $12 + 7 = 19$ y $19 - 14 = 5$.')],
          ['Paso a paso: muchas vueltas',
            xpMira('dibujo', 'Cuando los pasos son muchos, no se cuentan uno por uno: las **vueltas completas** te dejan donde empezaste.', { dib: vAnillo, v: { n: 6, de: 2, a: 0, b: 0, k: 2, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Seis sillas. Estás en la 2 y vas a avanzar 20 pasos.', { c1: '20 pasos' }],
              ['Con 6 pasos das una vuelta completa y vuelves a la 2.', { k: 8, c1: '1 vuelta', c2: '6 pasos' }],
              ['¿Cuántas vueltas caben en 20? Tres son 18; la cuarta ya se pasa.', { c1: '3 vueltas', c2: '18 pasos' }, '$6 \\cdot 3 = 18$'],
              ['Sobran 2 pasos. Solo esos te cambian de silla.', { c1: 'sobran', c2: '2 pasos' }, '$20 - 18 = 2$'],
              ['Desde la 2, dos pasos más: terminas en la 4.', { k: 10, a: 4, c1: '2 + 2', c2: '= 4' }, '$2 + 2 = 4$'],
              ['Si no sobrara ningún paso, terminarías en la silla de salida.', { c1: 'sobra 0', c2: 'no te mueves' }],
            ], 'Resta vueltas completas hasta que sobre menos de una, y avanza solo lo que sobra.'),
            xpHaz('casillas', 'Hay **8** sillas. Estás en la **3** y avanzas **30** pasos.',
              { filas: [{ tex: fq('vueltas completas'), r: '3' }, { tex: fq('pasos que sobran'), r: '6' }, { tex: fq('silla final'), r: '1' }], fichas: ['1', '3', '4', '6', '9'], pista: 'Resta 8 tantas veces como se pueda. Con lo que sobre, avanza desde la 3.' },
              '$30 - 24 = 6$. Desde la 3: $3 + 6 = 9$ y $9 - 8 = 1$.')],
          ['Paso a paso: los pasos que faltan',
            xpMira('dibujo', 'Ahora al revés: te dan la salida y la llegada, y debes decir **cuántos pasos** hay como gira el reloj.', { dib: vAnillo, v: { n: 12, de: 3, a: 8, b: 0, k: 3, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Doce sillas. Vamos de la 3 a la 8.', { c1: 'de 3 a 8' }],
              ['Si la llegada es un número mayor, basta restar: 5 pasos.', { k: 8, c1: '8 − 3', c2: '= 5' }, '$8 - 3 = 5$'],
              ['Ahora de la 9 a la 4: hay que pasar por la 12 y seguir.', { de: 9, a: 4, k: 9, c1: 'de 9 a 4', c2: '' }],
              ['Hasta la 12 son 3 pasos, y de ahí a la 4 son 4 más.', { k: 16, c1: '3 + 4', c2: '= 7' }, '$3 + 4 = 7$'],
              ['Atajo: suma una vuelta a la llegada y luego resta la salida.', { c1: '4 + 12 − 9', c2: '= 7' }, '$4 + 12 - 9 = 7$'],
              ['Los 5 que salen de 9 menos 4 son el camino contra el reloj.', { c1: '9 − 4 = 5', c2: 'hacia atrás' }],
            ], 'Si la llegada es menor que la salida, súmale una vuelta antes de restar.'),
            xpHaz('casillas', 'Hay **7** sillas. ¿Cuántos pasos hay, en el sentido del reloj?',
              { filas: [{ tex: fq('de la 6 a la 3'), r: '4' }, { tex: fq('de la 1 a la 6'), r: '5' }], fichas: ['2', '3', '4', '5', '10'], pista: 'Si el número de llegada es menor, súmale 7 antes de restar.' },
              '$3 + 7 - 6 = 4$ y $6 - 1 = 5$.')],
          ['Paso a paso: hacia los dos lados',
            xpMira('dibujo', 'Una pista como **está a 4 sillas de Pilar** no dice hacia qué lado. Hay que mirar los dos.', { dib: vAnillo, v: { n: 10, de: 2, a: 0, b: 0, k: 2, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Diez sillas. Pilar está en la 2.', { c1: 'Pilar: 2', c2: 'a 4 sillas' }],
              ['Como gira el reloj: 2 más 4 es 6.', { k: 6, a: 6, c1: '2 + 4', c2: '= 6' }, '$2 + 4 = 6$'],
              ['Hacia atrás no se puede restar 4 a 2: se suma antes una vuelta.', { k: -2, c1: '2 + 10 − 4', c2: '= 8' }, '$2 + 10 - 4 = 8$'],
              ['Quedan dos sillas posibles, la 6 y la 8.', { b: 8, c1: '6 y 8', c2: 'las dos' }],
              ['Si la distancia es media mesa, 5, los dos lados llegan a la misma.', { a: 7, b: 0, k: 7, c1: 'a 5: la 7', c2: 'solo una' }, '$2 + 5 = 7$'],
            ], 'A cierta distancia hay dos sillas, una por cada lado; solo a media mesa es una sola.'),
            xpHaz('casillas', 'Hay **9** sillas. Alguien está a **2** sillas de la silla **1**.',
              { filas: [{ tex: fq('como el reloj'), r: '3' }, { tex: fq('contra el reloj'), r: '8' }], fichas: ['2', '3', '7', '8', '9'], pista: 'Hacia atrás desde la 1 se pasa a la última silla y se sigue contando.' },
              '$1 + 2 = 3$ y $1 + 9 - 2 = 8$.')],
          ['Paso a paso: contar y salir',
            xpMira('dibujo', 'Hay juegos de ronda donde se **cuenta y alguien sale**. La ronda se va quedando con menos gente.', { dib: vSalen, v: { o0: 0, o1: 0, o2: 0, o3: 0, o4: 0, u: -1, w: -1, t: '' }, alto: 238 }, [
              ['Se cuenta uno, dos, y sale quien diga dos. Empieza Gabo.', { t: 'sale el 2' }],
              ['Gabo dice uno y Doris dice dos: sale Doris.', { u: 0, w: 1, o1: 1 }],
              ['Sigue el que viene: Lucho uno, Pilar dos. Sale Pilar.', { u: 2, w: 3, o3: 1 }],
              ['Bruno uno y, como la ronda se cierra, Gabo dos. Sale Gabo.', { u: 4, w: 0, o0: 1 }],
              ['Lucho uno, Bruno dos: sale Bruno. A los que salieron se les salta.', { u: 2, w: 4, o4: 1 }],
              ['Queda Lucho. Tacha cada nombre que sale y cuenta solo a los que quedan.', { u: -1, w: -1, t: 'queda Lucho' }],
            ], 'Tras cada salida, la cuenta sigue en la persona siguiente que todavía está en la ronda.'),
            xpHaz('casillas', 'En ronda, como el reloj: **K, M, T, S**. Se cuenta «uno, dos, tres» desde K y sale quien diga tres.',
              { filas: [{ tex: fq('sale primero'), r: 'T' }, { tex: fq('sale después'), r: 'M' }, { tex: fq('queda al final'), r: 'K' }], fichas: ['S', 'K', 'T', 'M'], pista: 'Después de cada salida, la cuenta sigue en el que viene y salta a quien ya no está.' },
              'Sale T; luego S, K, M cuentan y sale M; después sale S y queda K.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, repasa los **cuatro tropiezos** más comunes en las mesas redondas.', { dib: vErr2, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: inventar una silla después de la última. La ronda vuelve a la 1.', { f1: 1 }],
              ['Por lo mismo, la primera y la última silla son vecinas.', { t: 'la ronda se cierra' }],
              ['Error 2: sacar la silla de enfrente restando del total.', { f2: 1, t: '' }, '$3 + 5 = 8$'],
              ['Error 3: creer que una mesa girada es un acomodo distinto.', { f3: 1 }],
              ['Error 4: olvidar que una distancia se puede contar por los dos lados.', { f4: 1 }],
              ['Solo la palabra sigue, o el sentido del reloj, escoge uno de los lados.', { t: '«sigue» dice el lado' }],
            ], 'La mesa se cierra, enfrente es sumar la mitad, girar no cambia nada y la distancia tiene dos lados.'),
            xpHaz('casillas', 'En una mesa de **16** sillas numeradas, completa.',
              { filas: [{ tex: fq('sigue a la 16'), r: '1' }, { tex: fq('antes de la 1'), r: '16' }, { tex: fq('frente a la 13'), r: '5' }], fichas: ['0', '1', '3', '5', '16', '17'], pista: 'La ronda se cierra, y enfrente es avanzar media mesa.' },
              'Tras la 16 viene la 1, antes de la 1 está la 16 y $13 + 8 - 16 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿es la misma mesa?': ['misma-mesa'],
        'Paso a paso: sentar con varias pistas': ['mesa-amigos', 'cambia-mesa'],
        'Paso a paso: vecinos en un collar': ['collar-cerrado'],
        'Paso a paso: la silla de enfrente': ['frente-silla'],
        'Paso a paso: muchas vueltas': ['vuelta-silla'],
        'Paso a paso: los pasos que faltan': ['gira-ruleta'],
        'Paso a paso: hacia los dos lados': ['dos-lados'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Rondas sin puntas, vecinos, fijar a uno, enfrente, vueltas, pasos por los dos lados y contar para salir.',
    });
  }

  // ================================================================================================ pu-or-3 · tablas
  {
    const vTabla = (v, K) => {
      const N = ['Julián', 'Katia', 'Tulio'], M = ['perro', 'gato', 'pez'];
      let h = '';
      for (let i = 0; i < 3; i++) h += K.f(v.f, K.r(108, 56 + i * 38, 198, 36, 'fn', 5));
      for (let i = 0; i < 3; i++) h += K.f(v.c, K.r(108 + i * 66, 56, 66, 112, 'fn', 5));
      h += K.f(v.q, K.r(176, 58, 62, 32, 'fg', 6) + K.t(207, 80, '?', 'b'));
      h += K.f(v.u * (1 - v.f), [0, 1, 2].map(b => K.l(108, 74, 226, 74 + b * 38, 'lm d')).join(''));
      N.forEach((n, i) => { h += K.t(K.lerp(76, 70, v.f), 79 + i * 38, n); });
      M.forEach((m, i) => { h += K.t(K.lerp(264, 141 + i * 66, v.c), K.lerp(79 + i * 38, 44, v.c), m, 'tg'); });
      return h + K.t(170, 20, v.t, 'ta') + K.t(170, 196, v.s, 's tm');
    };
    const vToldos = (v, K) => {
      const X = i => 70 + i * 100;
      let h = K.t(170, 20, v.t, v.mal > 0.5 ? 'tf' : 'ta');
      h += K.t(8, 46, 'color', 's tm', 'start') + K.t(8, 128, 'venden', 's tm', 'start');
      for (let i = 0; i < 3; i++) {
        h += K.p([[X(i) - 46, 80], [X(i), 56], [X(i) + 46, 80]], 'fn') + K.r(X(i) - 44, 82, 88, 30, 'fc', 6) + K.r(X(i) - 44, 136, 88, 34, 'fc', 6) + K.t(X(i), 190, i + 1, 's tm');
        h += K.t(X(i), 102, v['c' + i], 'ta') + K.t(X(i), 158, v['p' + i], 'tg');
      }
      return h + K.f(v.mal, K.t(X(1), 214, 'ya vende queso', 's tf'));
    };
    const vErr3 = errores([['tachar solo la fila', 'fila y columna'], ['✓ con dos huecos', '✓ con un solo hueco'], ['repetir un dato', 'uno para cada uno'], ['olvidar la otra tabla', 'pasar las marcas']]);
    const planes = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['fútbol', 'tenis', 'nado', 'baile'], { cw: 62 });
    const viajes = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['tren', 'moto', 'taxi', 'bici'], { cw: 62 });
    const talleres = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['ajedrez', 'danza', 'coro', 'pintura'], { cw: 62 });
    const musica = T(['Gabo', 'Doris', 'Lucho'], ['Cali', 'Buga', 'Honda', 'rock', 'salsa', 'pop'], { cw: 45, izq: 58, sobre: raya(3, 3) });

    xpDetalla('pu-or-3', {
      antes: [
        ['Desde cero: emparejar y hacer la tabla',
          xpMira('dibujo', 'Hay acertijos donde debes **emparejar**: decidir qué cosa le toca a cada persona. La mejor ayuda es una tabla.', { dib: vTabla, v: { u: 0, f: 0, c: 0, q: 0, t: '', s: '' }, alto: 206 }, [
            ['Tres niños y tres mascotas: cada uno tiene una, y ninguna se repite.', { t: 'emparejar' }],
            ['Emparejar es descubrir cuál va con cuál. Julián podría tener cualquiera.', { u: 1, s: 'tres opciones para Julián' }],
            ['Para no perderte, haz una fila por niño. La fila va acostada.', { f: 1, u: 0, t: 'una fila por persona', s: '' }],
            ['Y una columna por mascota. La columna va parada, de arriba abajo.', { c: 1, t: 'una columna por cosa' }],
            ['El cuadrito donde se cruzan una fila y una columna se llama casilla.', { q: 1, t: 'la casilla' }],
            ['Esta casilla pregunta si Julián tiene el gato. Se responde sí o no.', { s: '¿Julián tiene el gato?' }],
          ], 'En una tabla de doble entrada las filas son personas, las columnas cosas y cada casilla una pregunta.'),
          xpHaz('rejilla', 'Toca la casilla que pregunta: ¿**Doris** come **mango**?',
            T(['Samuel', 'Doris', 'Yesid'], ['uva', 'piña', 'mango'], { estados: 2, rot: ['', '✓'], meta: [5], lleno: c => unos(c) >= 1, pista: 'Busca la fila de Doris y avanza hasta la columna del mango.' }),
            'La casilla correcta está donde se cruzan la fila de Doris y la columna del mango.')],
        ['Desde cero: las marcas ✓ y ✗',
          xpMira('rejilla', 'En cada casilla se anota lo que se sabe. Hay dos marcas, **✓** y **✗**. Las pistas dicen cuál poner.', T(['Julián', 'Katia', 'Tulio'], ['perro', 'gato', 'pez']), [
            ['✓ quiere decir sí, ✗ quiere decir no y vacía, todavía no se sabe.', {}],
            ['Julián no tiene pez: va una ✗ donde se cruzan.', { x: [2] }],
            ['Katia tiene el gato: va un ✓ en su casilla del gato.', { on: [4] }],
            ['Si Katia tiene el gato, no tiene perro ni pez: dos ✗ en su fila.', { x: [3, 5] }],
            ['Y el gato ya tiene dueña: ✗ para Julián y para Tulio.', { x: [1, 7] }],
            ['A Julián solo le queda el perro, y a Tulio, el pez.', { on: [0, 8], x: [6] }],
          ], '✓ es sí, ✗ es no y vacío es no sé. Al final cada fila y cada columna tienen un solo ✓.'),
          xpHaz('rejilla', 'Un taller para cada uno. Pilar hace danza. Mireya no está en el coro. Marca los tres ✓.',
            T(['Mireya', 'Samuel', 'Pilar'], ['danza', 'coro', 'teatro'], emparejar(3, [2, 4, 6], 'Empieza por la pista que afirma. Luego mira qué le queda a Mireya.')),
            'Pilar tiene danza; a Mireya, sin coro, le queda teatro, y a Samuel el coro.')],
      ],
      luego: {
        'Tachar y marcar': [
          ['Paso a paso: la cruz de un ✓',
            xpMira('rejilla', 'Un solo ✓ da mucha información: **tacha** otras casillas. Veamos exactamente cuáles son.', planes, [
              ['Lucho juega tenis: ponemos el ✓ en su casilla.', { on: [9] }],
              ['Lucho juega un solo deporte: se tacha el resto de su fila.', { x: [8, 10, 11], luz: [8, 10, 11] }],
              ['El tenis ya está tomado: se tacha el resto de su columna.', { x: [1, 5, 13], luz: [1, 5, 13] }],
              ['Mira la forma: es una cruz alrededor del ✓.', { luz: [1, 5, 8, 10, 11, 13] }],
              ['Con cuatro personas son 3 en la fila y 3 en la columna: 6 tachones.', {}],
              ['Las demás casillas siguen vacías: sobre ellas este ✓ no dice nada.', { luz: [0, 2, 3, 4] }],
            ], 'Cada ✓ tacha las demás casillas de su fila y las demás de su columna, y nada más.'),
            xpHaz('rejilla', 'Katia ya tiene el verde. Pon una **✗** en cada casilla que ese ✓ tacha (dos toques).',
              T(['Katia', 'Tulio', 'Bruno'], ['rojo', 'azul', 'verde'], { dados: { 2: 1 }, meta: { 0: 2, 1: 2, 5: 2, 8: 2 }, cumple: c => c.every((x, i) => i === 2 || x === ([0, 1, 5, 8].includes(i) ? 2 : 0)),
                dice: c => `${c.filter(x => x === 2).length} ✗ puestas. Dos toques ponen ✗.`, lleno: c => c.filter(x => x === 2).length >= 4, pista: 'Mira las otras casillas de la fila de Katia y las otras de la columna verde.' }),
              'Dos casillas en la fila de Katia y dos en la columna del verde.')],
          ['Paso a paso: el hueco único',
            xpMira('rejilla', 'Un **hueco** es una casilla sin ✗. Si en una fila o columna queda un solo hueco, ahí va el ✓.', viajes, [
              ['Una tabla con varios tachones ya puestos. Busquemos huecos solitarios.', { x: [0, 8, 12, 13, 14] }],
              ['Fila de Pilar: tres ✗ y un hueco. Es seguro que va en bici.', { luz: [12, 13, 14, 15], on: [15], x: [3, 7, 11] }],
              ['Mira también las columnas. En la del tren queda solo Doris.', { luz: [0, 4, 8, 12], on: [4], x: [5, 6] }],
              ['La fila de Doris no lo mostraba: lo descubrió la columna.', { luz: [4, 5, 6, 7] }],
              ['En otras filas quedan dos huecos: ahí todavía hay duda.', { luz: [1, 2, 9, 10] }],
              ['Con un hueco se marca. Con dos o más, no se adivina.', {}],
            ], 'Revisa filas y también columnas: un hueco único es seguro, dos huecos son una duda.'),
            xpHaz('rejilla', 'Sin poner ninguna ✗ más, marca con **✓** las casillas que ya son seguras.',
              T(['Samuel', 'Mireya', 'Yesid'], ['pan', 'arepa', 'fruta'], { dados: { 1: 2, 2: 2, 4: 2 }, ...escoge(2, [0, 7], 'Mira cada fila y cada columna: ¿en cuál queda una sola casilla sin ✗?') }),
              'En la fila de Samuel solo queda pan, y en la columna de la arepa solo queda Yesid.')],
        ],
        'Un ✓ que tacha a los demás': [
          ['Paso a paso: pistas con «ni» y con «o»',
            xpMira('rejilla', 'Dos palabritas se convierten en tachones: **ni** y **o**. Aprende a traducirlas a ✗.', talleres, [
              ['Gabo hace ajedrez o danza: es una de esas dos. ✗ en las otras.', { x: [2, 3] }],
              ['Doris no hace ajedrez ni danza: son dos «no», dos ✗.', { x: [4, 5] }],
              ['Lucho hace danza: un ✓ y su cruz completa.', { on: [9], x: [8, 10, 11, 1, 13] }],
              ['Gabo tenía ajedrez o danza, y la danza ya salió: ajedrez.', { on: [0], x: [12], luz: [0] }],
              ['Pilar no hace coro: le queda un solo hueco, pintura.', { x: [14, 7], on: [15], luz: [15] }],
              ['Y Doris se queda con el coro. La tabla está completa.', { on: [6], luz: [6] }],
            ], '«A o B» tacha todo lo demás; «ni A ni B» tacha justo esas dos.'),
            xpHaz('rejilla', 'Un plato para cada uno. Katia come sopa o arroz. Tulio come arroz. Bruno no come pasta ni sopa. Marca los ✓.',
              T(['Katia', 'Tulio', 'Bruno', 'Yesid'], ['sopa', 'arroz', 'pasta', 'tamal'], { cw: 62, ...emparejar(4, [0, 5, 11, 14], 'Empieza por la pista que afirma, la de Tulio. Después vuelve a la de Katia.') }),
              'Tulio come arroz, así que Katia come sopa; a Bruno le queda tamal y a Yesid, pasta.')],
          ['Paso a paso: revisar una tabla llena',
            xpMira('rejilla', 'A veces la tabla **ya viene llena** y puede tener errores. Se compara cada ✓ con las pistas.', T(['Gabo', 'Doris', 'Lucho'], ['rojo', 'azul', 'gris']), [
              ['Alguien llenó esta tabla sin cuidado. Vamos a revisarla.', { on: [2, 3, 7] }],
              ['Gabo no tiene el gris. Pero ahí hay un ✓: esa casilla rompe la pista.', { luz: [2] }],
              ['Doris tiene rojo o gris. Tiene rojo: cumple, basta una de las dos.', { luz: [3] }],
              ['Lucho tiene el rojo. La tabla le puso azul: ese ✓ también falla.', { luz: [7] }],
              ['Además revisa que no haya dos ✓ en una fila o en una columna.', {}],
              ['Se señala solo el ✓ que contradice una pista. Los demás se dejan.', { luz: [2, 7] }],
            ], 'Lee pista por pista, busca el ✓ de esa persona y señala solo el que la contradiga.'),
            xpHaz('rejilla', 'Pilar toma té o jugo. Samuel no toma jugo. Mireya toma té. Toca los **✓** que rompen una pista.',
              T(['Pilar', 'Samuel', 'Mireya'], ['té', 'café', 'jugo'], { estados: 2, rot: undefined, celda: i => ([1, 5, 6].includes(i) ? '✓' : ''), ...escoge(2, [1, 5], 'Lee una pista y mira el ✓ de esa persona. ¿Dice lo mismo?') }),
              'Pilar no podía tener café y Samuel no podía tener jugo. El de Mireya cumple.')],
          ['Paso a paso: ¿alcanzan las pistas?',
            xpMira('rejilla', 'Otra pregunta frecuente: **¿qué pista falta** para saberlo todo? Se prueba cada candidata en la tabla.', T(['Gabo', 'Doris', 'Lucho'], ['libro', 'reloj', 'balón']), [
              ['Ya se sabe que Gabo tiene el reloj: ✓ y su cruz.', { on: [1], x: [0, 2, 4, 7] }],
              ['Doris y Lucho dudan entre libro y balón: hay dos repartos, o maneras de entregar.', { luz: [3, 5, 6, 8] }],
              ['Candidata A: Doris no tiene el reloj. Ya estaba tachado: no ayuda.', { luz: [4] }],
              ['Candidata B: Lucho no tiene el balón. Pone una ✗ nueva.', { x: [8], luz: [8] }],
              ['Ahora a Lucho le queda el libro, y a Doris, el balón.', { on: [6, 5], x: [3], luz: [5, 6] }],
              ['Una pista basta si, al usarla, cada persona termina con un solo ✓.', {}],
            ], 'Una pista sirve si agrega marcas nuevas; basta si después de ella no queda ninguna duda.'),
            xpHaz('fichas', 'Katia, Tulio y Bruno: un objeto cada uno (llaves, mapa, lupa). ¿Qué pista, sola, resuelve todo?', { slots: [{ x: 85, y: 112, w: 164, h: 92, n: 2, et: 'basta' }, { x: 255, y: 112, w: 164, h: 92, n: 2, et: 'no basta' }], fichas: ['lupa: Katia', 'llaves: Bruno', 'mapa: Tulio', 'lupa: Bruno'], meta: [['llaves: Bruno', 'lupa: Bruno'], ['lupa: Katia', 'mapa: Tulio']], alto: 180,
              fondo: pistas('Ya se sabe: el mapa no es de Katia.', '«lupa: Bruno» es: la lupa es de Bruno.'), pista: 'Haz el reparto con cada ficha: si queda una sola forma, basta.' },
              'Bastan las que dan a Bruno las llaves o la lupa: Katia, sin el mapa, queda decidida.')],
        ],
        'Dos tablas que se hablan': [
          ['Paso a paso: pistas que unen dos datos',
            xpMira('rejilla', 'Una pista puede **unir** las dos tablas sin nombrar a nadie, como «quien escucha salsa vive en Honda».', musica, [
              ['Dos tablas lado a lado: dónde vive cada uno y qué música oye.', {}],
              ['Gabo vive en Buga y Doris oye rock: dos ✓ con sus cruces.', { on: [1, 9], x: [0, 2, 7, 13, 10, 11, 3, 15] }],
              ['Nueva pista: quien escucha salsa vive en Honda. Une las dos tablas.', { luz: [2, 4] }],
              ['Gabo no vive en Honda: entonces no puede ser el de la salsa.', { x: [4], luz: [4] }],
              ['En la fila de Gabo solo queda el pop.', { on: [5], x: [17], luz: [5] }],
              ['La salsa es de Lucho, así que vive en Honda. Y Doris, en Cali.', { on: [16, 14, 6], x: [8, 12], luz: [14, 16] }],
            ], 'Una pista que une dos datos sirve en los dos sentidos: si falta uno, se tacha el otro.'),
            xpMira('rejilla', 'Antes de contestar una pregunta suelta, mira si las pistas **alcanzan**. A veces la respuesta es «no se sabe».', T(['Pilar', 'Samuel', 'Yesid'], ['mañana', 'tarde', 'noche']), [
              ['Tres personas y tres turnos de trabajo, uno para cada una.', {}],
              ['Solo se sabe que Pilar no trabaja de noche.', { x: [2] }],
              ['Le quedan dos huecos, mañana y tarde: todavía no se sabe.', { luz: [0, 1] }],
              ['Llega otra pista: Samuel trabaja de mañana.', { on: [3], x: [4, 5, 0, 6], luz: [3] }],
              ['Ahora Pilar tiene un solo hueco, la tarde. Ya se sabe.', { on: [1], x: [7], luz: [1] }],
              ['Y en la columna de la noche solo queda Yesid.', { on: [8], luz: [2, 5, 8] }],
            ], 'Responde con certeza solo cuando queda un hueco en la fila o en la columna; si no, no se sabe.'),
            xpHaz('rejilla', 'Tulio va en taxi. Katia come mango. Quien va en moto come uva. Marca los ✓ de las dos tablas.',
              T(['Katia', 'Tulio', 'Bruno'], ['bus', 'moto', 'taxi', 'mango', 'uva', 'kiwi'], { cw: 45, izq: 58, sobre: raya(3, 3), meta: [0, 3, 8, 11, 13, 16], dice: c => `${unos(c)} de 6 ✓. Tres en cada tabla.`, lleno: c => unos(c) >= 6, pista: 'Katia come mango, no uva. ¿Puede entonces ir en moto?' }),
              'Katia no va en moto: va en bus. Bruno va en moto y come uva; a Tulio le queda kiwi.')],
          ['Paso a paso: datos en casillas en fila',
            xpMira('dibujo', 'Algunos acertijos mezclan **puestos en fila** con datos: tres toldos de feria, cada uno con un color y un producto.', { dib: vToldos, v: { t: '', c0: '', c1: '', c2: '', p0: '', p1: '', p2: '', mal: 0 }, alto: 224 }, [
              ['Cada columna es un puesto: arriba su color y abajo lo que venden.', { t: 'tres puestos en fila' }],
              ['El queso no está en una punta: solo le queda el puesto 2.', { t: 'queso: no en una punta', p1: 'queso' }],
              ['La miel está justo a la derecha del verde. Probemos el verde en el 1.', { t: 'miel tras el verde', c0: 'verde' }],
              ['La miel caería en el 2, que ya vende queso. Ese intento choca.', { t: 'choca', mal: 1 }],
              ['Entonces el verde está en el 2 y la miel en el 3.', { t: 'verde 2, miel 3', c0: '', c1: 'verde', p2: 'miel', mal: 0 }],
              ['En el blanco venden mango: van en una misma columna, la 1.', { t: 'blanco con mango', c0: 'blanco', p0: 'mango' }],
              ['Queda el amarillo para el puesto 3. Todo está en su sitio.', { t: 'completo', c2: 'amarillo' }],
            ], 'Dibuja un renglón por cada dato; lo que va junto en una pista queda en la misma columna.'),
            xpHaz('fichas', 'Tres cajas en fila: pon arriba el color de cada una y abajo su objeto.', { slots: [0, 1, 2, 3, 4, 5].map(i => ({ x: 90 + (i % 3) * 90, y: 102 + Math.floor(i / 3) * 48, w: 74, h: 40 })), fichas: ['rosa', 'flauta', 'gris', 'gorro', 'lila', 'reloj'], meta: ['gris', 'lila', 'rosa', 'reloj', 'gorro', 'flauta'], alto: 176,
              fondo: K => pistas('El reloj está en la caja 1.', 'La lila va justo a la derecha del reloj.', 'La flauta está en la caja rosa.')(K) + [0, 1, 2].map(i => K.t(90 + i * 90, 74, i + 1, 's tm')).join('') + K.t(8, 106, 'color', 's tm', 'start') + K.t(8, 154, 'cosa', 's tm', 'start'),
              pista: 'Coloca el reloj y la lila. La rosa y la flauta van juntas en una columna libre.' },
              'Reloj en la 1 y lila en la 2; rosa y flauta solo caben en la 3; quedan gris y gorro.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira las **cuatro fallas** que más dañan una tabla.', { dib: vErr3, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: poner un ✓ y tachar solo su fila.', { f1: 1 }],
              ['La columna también se tacha: nadie más puede tener esa cosa.', { t: 'el ✓ hace una cruz' }],
              ['Error 2: marcar un ✓ cuando todavía quedan dos huecos.', { f2: 1, t: '' }],
              ['Error 3: darle a alguien algo que ya tiene dueño.', { f3: 1 }],
              ['Error 4: usar una pista en una tabla y no pasarla a la otra.', { f4: 1 }],
              ['Al terminar, cuenta: un ✓ por fila y por columna en cada tabla.', { t: 'cuenta los ✓ al final' }],
            ], 'Tacha fila y columna, marca solo huecos únicos, no repitas datos y conecta las dos tablas.'),
            xpHaz('casillas', 'Tabla de **5** personas y 5 colores, uno para cada una. Completa.',
              { filas: [{ tex: fq('tachadas por un acierto'), r: '8' }, { tex: fq('aciertos al final'), r: '5' }, { tex: fq('huecos para decidir'), r: '1' }], fichas: ['1', '4', '5', '8', '10', '25'], pista: 'Cuenta las demás casillas de la fila y de la columna. Y cada persona recibe un color.' },
              'Un ✓ pone 4 ✗ en su fila y 4 en su columna; al final hay 5 ✓; se marca con 1 hueco.')],
        ],
      },
      practica: {
        'Paso a paso: la cruz de un ✓': ['tacha-cruz'],
        'Paso a paso: el hueco único': ['hueco-unico'],
        'Paso a paso: pistas con «ni» y con «o»': ['tabla-oficios'],
        'Paso a paso: revisar una tabla llena': ['tabla-ajena'],
        'Paso a paso: ¿alcanzan las pistas?': ['pista-falta'],
        'Paso a paso: pistas que unen dos datos': ['tabla-dos-datos', 'cae-caja'],
        'Paso a paso: datos en casillas en fila': ['casas-datos'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'La tabla, ✓ y ✗, la cruz, el hueco único, pistas con «o», revisar, y dos tablas que se pasan datos.',
    });
  }

  // ================================================================================================ pu-or-4 · condiciones
  {
    const GENTE = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
    const vGrupo = (v, K) => {
      let h = K.t(170, 22, v.regla, 'b tg') + K.t(170, 46, v.t, 's tm');
      [['g', 'Gabo', 'fa'], ['d', 'Doris', 'fg'], ['l', 'Lucho', 'ff']].forEach(([k, n, t], i) => {
        const x = 70 + i * 100, va = v[k] > 0.5;
        h += K.r(x - 42, 66, 84, 80, va ? 'fo' : 'fn d', 12) + VV.persona(x, 102, n, t, !va) + K.t(x, 164, va ? 'va' : 'no va', va ? 's to' : 's tm');
      });
      return h + K.t(170, 192, v.r, v.r === 'rompe la regla' ? 'tf' : 'ta');
    };
    // Los cuatro casos de «si no va Gabo, tampoco va Doris».
    const vNo = (v, K) => {
      let h = K.t(170, 18, 'si no va Gabo, tampoco va Doris', 'tg');
      [[1, 1], [1, 0], [0, 1], [0, 0]].forEach(([a, b], i) => {
        const x = 46 + i * 83, ve = Math.max(0, Math.min(1, v.n - i)), ok = !(!a && b);
        h += `<rect class="xf fn d" x="${x - 39}" y="40" width="78" height="92" rx="12"/>` + VV.persona(x - 18, 84, 'Gabo', 'fa', !a) + VV.persona(x + 18, 84, 'Doris', 'fg', !b);
        h += K.f(ve, VV.chip(x, 156, ok ? 'se puede' : 'choca', ok ? 'fo' : 'ff'));
        if (!a) h += K.f(v.luz, K.r(x - 41, 38, 82, 3, 'fG sn', 1) + K.r(x - 41, 133, 82, 3, 'fG sn', 1));
      });
      return h + K.t(170, 190, v.t, 's ta');
    };
    const vMisma = (v, K) => {
      let h = K.t(170, 20, 'abre la piscina solo si hay sol', 'tg');
      ['si abre, hay sol', 'si no hay sol, no abre', 'si hay sol, abre', 'si no abre, no hay sol'].forEach((f, i) => {
        const y = 56 + i * 38, s = v['s' + i];
        h += K.f(Math.min(1, s), K.r(14, y - 19, 212, 30, s > 1.5 ? 'ff' : 'fo', 8) + K.t(120, y + 1, f, 's') + VV.chip(284, y - 4, s > 1.5 ? 'distinta' : 'igual', s > 1.5 ? 'ff' : 'fo'));
      });
      return h + K.t(170, 214, v.t, 's ta');
    };
    // Cinco personas: 0 sin decidir, 1 va, 2 no va.
    const vEquipo = (v, K) => {
      let h = K.t(170, 20, v.regla, 's tg') + K.t(170, 42, v.sub, 's tm');
      GENTE.forEach((n, i) => {
        const x = 40 + i * 65, e = v['e' + i], fuera = e > 1.5, va = e > 0.5 && !fuera;
        h += K.r(x - 30, 66, 60, 76, va ? 'fo' : fuera ? 'ff' : 'fc', 10) + VV.persona(x, 100, n, 'fa', fuera) + K.t(x, 162, va ? 'va' : fuera ? 'no va' : '?', va ? 's to' : fuera ? 's tf' : 's tm');
      });
      return h + K.t(170, 192, v.r, 'ta');
    };
    const vTarjetas = (v, K) => {
      let h = K.t(170, 18, 'G Gabo, D Doris, L Lucho, P Pilar', 's tm') + K.t(170, 46, v.t, 'tg');
      ['G-D-L', 'G-L-P', 'D-L-P'].forEach((e, i) => { const x = 62 + i * 108, s = v['s' + i]; h += K.r(x - 46, 72, 92, 54, s > 1.5 ? 'ff' : s > 0.5 ? 'fo' : 'fc', 10) + K.t(x, 104, e) + marca(x, 148, s, K); });
      return h + K.t(170, 182, v.r, 'b ta');
    };
    const vFestivo = (v, K) => {
      let h = K.t(170, 20, 'si es festivo, la tienda cierra', 'tg');
      [['es festivo. ¿Cierra?', 'tiene que', 'fo'], ['está abierta. ¿Es festivo?', 'no puede', 'ff'], ['no es festivo. ¿Cierra?', 'podría', 'fg']].forEach(([q, r, t], i) => {
        const y = 62 + i * 44;
        h += K.f(v['q' + i], K.r(8, y - 20, 224, 32, 'fc', 8) + K.t(120, y + 1, q, 's')) + K.f(v['r' + i], VV.chip(286, y - 4, r, t));
      });
      return h + K.t(170, 200, v.t, 's ta');
    };
    const vChoques = (v, K) => {
      const P = [[70, 74], [270, 74], [70, 172], [170, 122], [270, 172]], fuera = v.fp > 0.5, dos = v.dos > 0.5;
      let h = K.t(170, 20, v.t, 's ta');
      h += K.f(v.rayas * (1 - v.fp) * (1 - v.dos), K.l(96, 86, 146, 112, 'lf gr') + K.l(194, 134, 244, 160, 'lf gr'));
      GENTE.forEach((n, i) => { const [x, y] = P[i]; const no = (i === 3 && fuera) || (dos && (i === 0 || i === 4)); h += VV.persona(x, y, n, ['fa', 'fg', 'fo', 'ff', 'fa'][i], no) + (no ? K.t(x, y - 3, '✗', 'b tf') : ''); });
      return h + K.t(170, 222, v.r, 'tg');
    };
    const vErr4 = errores([['va B: entonces va A', 'va B: A podría ir'], ['«o»: solo uno', '«o»: pueden ir los dos'], ['«solo si» obliga', 'es solo un permiso'], ['un caso: ya es seguro', 'seguro: en todos']]);
    const casos = (a, b, o) => ({ f: 4, c: 1, filas: [`${a} y ${b}`, `solo ${a}`, `solo ${b}`, 'ninguno'], izq: 120, cw: 120, ch: 38, estados: 2, rot: ['', 'se puede'], unoAUno: true, ...o });

    xpDetalla('pu-or-4', {
      antes: [
        ['Desde cero: grupos, reglas y casos',
          xpMira('dibujo', 'En esta lección se escogen personas para un grupo siguiendo **reglas**. Primero, las palabras que se van a usar.', { dib: vGrupo, v: { g: 0, d: 0, l: 0, regla: '', t: '', r: '' }, alto: 202 }, [
            ['Hay tres personas y hay que decidir quiénes van a un paseo.', { t: 'nadie escogido todavía' }],
            ['El grupo, o equipo, son los que van. Aquí: Gabo y Doris.', { g: 1, d: 1, t: 'equipo: Gabo y Doris' }],
            ['Una regla dice qué se permite. Por ejemplo: Gabo tiene que ir.', { regla: 'regla: va Gabo' }],
            ['Un caso es una forma concreta de decidir. Si respeta la regla, la cumple.', { r: 'cumple la regla' }],
            ['Este otro caso deja a Gabo por fuera: rompe la regla, o choca con ella.', { g: 0, l: 1, t: 'equipo: Doris y Lucho', r: 'rompe la regla' }],
            ['Con equipos de dos hay tres casos posibles. La regla deja solo dos.', { g: 1, d: 0, t: 'equipo: Gabo y Lucho', r: 'cumple la regla' }],
          ], 'Un caso es una manera de armar el grupo; sirve cuando cumple todas las reglas y no sirve si rompe una.'),
          xpHaz('rejilla', 'La regla es «**Katia no va**». Toca los equipos que la cumplen.',
            lista(['Katia y Tulio', 'Tulio y Bruno', 'Bruno y Yesid', 'Yesid y Katia'], { cw: 200, ...escoge(2, [1, 2], 'Un equipo cumple la regla si Katia no aparece en él.') }),
            'Cumplen los dos equipos donde no está Katia.')],
        ['Desde cero: «y», «o», «no van juntos»',
          xpMira('rejilla', 'Con dos personas hay **cuatro casos**: van las dos, solo una, solo la otra o ninguna. Probemos tres frases en ellos.', T(['G y D', 'solo G', 'solo D', 'ninguno'], ['y', 'o', 'no juntos'], { cw: 76, izq: 70, ch: 38 }), [
            ['Las filas son los casos de Gabo y Doris. Las columnas, tres frases.', {}],
            ['Van Gabo y Doris: pide a los dos. Solo cumple el primer caso.', { on: [0], x: [3, 6, 9] }],
            ['Va Gabo o va Doris: basta uno, y también sirve que vayan ambos.', { on: [1, 4, 7], x: [10] }],
            ['La palabra «o» solo se rompe cuando no va ninguno de los dos.', { luz: [10] }],
            ['No van juntos: lo único prohibido es que estén los dos a la vez.', { x: [2], on: [5, 8, 11] }],
            ['Esa frase no obliga a que vaya alguien: ninguno también se puede.', { luz: [11] }],
          ], '«Y» exige a los dos, «o» pide al menos uno y «no van juntos» solo prohíbe tener a ambos.'),
          xpHaz('rejilla', 'Dos reglas: «va Katia **o** va Tulio» y «Katia y Tulio **no** van juntos». Toca los casos que cumplen las dos.',
            casos('Katia', 'Tulio', escoge(2, [1, 2], 'Revisa cada caso con una regla y después con la otra.')),
            'Juntas piden exactamente uno de los dos.')],
      ],
      luego: {
        'Leer bien un «si…»': [
          ['Paso a paso: un «si» que empieza con «no»',
            xpMira('dibujo', 'La parte que va después de «si» se llama **condición**. Puede ser negativa: «si no va Gabo, tampoco va Doris».', { dib: vNo, v: { n: 0, luz: 0, t: '' }, alto: 202 }, [
              ['Primero pregunta cuándo se activa: solo cuando Gabo no va.', { luz: 1, t: 'los dos casos sin Gabo' }],
              ['Van los dos: como Gabo va, la regla no pide nada. Se puede.', { n: 1, t: 'regla dormida' }],
              ['Solo Gabo: la regla sigue dormida. Se puede.', { n: 2 }],
              ['Solo Doris: Gabo no va, la regla despierta y prohíbe a Doris. Choca.', { n: 3, t: 'regla despierta y rota' }],
              ['Ninguno: Gabo no va y Doris tampoco. Cumple lo que se pedía.', { n: 4, t: 'regla despierta y cumplida' }],
              ['De cuatro casos, tres se pueden y uno solo choca.', { t: 'solo se prohíbe un caso' }],
            ], 'Mira si pasa la condición: si no pasa, la regla no pide nada; si pasa, hay que cumplirla.'),
            xpHaz('rejilla', 'La regla: «si **no** va Katia, tampoco va Tulio». Además, **Tulio sí va**. Toca lo único que se puede.',
              casos('Katia', 'Tulio', escoge(1, [0], 'Tacha primero los casos sin Tulio. En los que queden, revisa la regla.')),
              'Si Tulio va y Katia faltara, se rompería la regla: tienen que ir los dos.')],
        ],
        '«Solo si» y la vuelta': [
          ['Paso a paso: la misma regla de otra forma',
            xpMira('dibujo', 'Una regla se puede decir de **varias maneras**. Algunas parecidas significan otra cosa: hay que distinguirlas.', { dib: vMisma, v: { s0: 0, s1: 0, s2: 0, s3: 0, t: '' }, alto: 222 }, [
              ['La regla de partida: la piscina abre solo si hay sol.', { t: 'el sol es el permiso' }],
              ['Si abre, hay sol. Dice lo mismo: para abrir se necesita sol.', { s0: 1 }],
              ['Si no hay sol, no abre. También es igual: sin permiso no hay nada.', { s1: 1 }],
              ['Si hay sol, abre. No es igual: con sol podría cerrar por aseo.', { s2: 2, t: '' }],
              ['Si no abre, no hay sol. Tampoco: pudo cerrar por otra razón.', { s3: 2 }],
              ['Para voltear una regla hay que cambiar el orden y negar las dos partes.', { t: 'voltear y negar, las dos cosas' }],
            ], 'Igual a «A solo si B»: «si A, B» y «si no B, no A». Distintas: «si B, A» y «si no A, no B».'),
            xpHaz('rejilla', 'Regla: «**si hay clase, abren el salón**». Toca las frases que dicen exactamente lo mismo.',
              lista(['Si abren el salón, hay clase', 'Si no abren el salón, no hay clase', 'Hay clase solo si abren el salón', 'Si no hay clase, no abren el salón'], { cw: 320, ...escoge(2, [1, 2], 'De cada frase pregunta: ¿permite abrir el salón sin que haya clase? La regla sí lo permite.') }),
              'Dicen lo mismo la negación volteada y la forma con «solo si».')],
          ['Paso a paso: armar un equipo',
            xpMira('dibujo', 'Para armar un equipo se empieza por lo **seguro** y se sigue la cadena. Un **cupo** es un puesto libre del equipo.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Hay que escoger 3 de cinco y cumplir todas las reglas.', { sub: 'equipo de 3', r: '3 cupos' }],
              ['Primera: va Pilar. Entra y quedan 2 cupos.', { regla: 'va Pilar', e3: 1, r: '2 cupos' }],
              ['Si va Pilar, no va Bruno. Como Pilar va, Bruno queda fuera.', { regla: 'si va Pilar, no va Bruno', e4: 2 }],
              ['Lucho va solo si va Bruno. Sin Bruno, Lucho tampoco puede.', { regla: 'Lucho va solo si va Bruno', e2: 2 }],
              ['Quedan 2 cupos y solo 2 personas libres: entran Gabo y Doris.', { regla: '', e0: 1, e1: 1, r: '0 cupos' }],
              ['Revisa la que falta: si va Gabo, va Doris. Van los dos. Listo.', { regla: 'si va Gabo, va Doris', r: 'equipo completo' }],
            ], 'Pon lo obligatorio, saca lo que eso prohíbe y mira quién puede llenar los cupos.'),
            xpHaz('fichas', 'Arma un equipo de **3** que cumpla las cuatro reglas.', { slots: [{ x: 170, y: 118, w: 300, h: 50, n: 3, et: 'equipo' }], fichas: ['Bruno', 'Katia', 'Yesid', 'Mireya', 'Tulio'], meta: [['Katia', 'Tulio', 'Yesid']], alto: 168,
              fondo: pistas('Va Katia.', 'Si va Katia, va Tulio.', 'Bruno y Tulio no van juntos.', 'Mireya va solo si va Bruno.'), pista: 'Empieza por Katia, sigue la cadena y cuenta los cupos que quedan.' },
              'Katia trae a Tulio, que saca a Bruno y por eso a Mireya. El tercer cupo es de Yesid.')],
          ['Paso a paso: quién no puede faltar',
            xpMira('dibujo', '¿Quién **tiene que ir**, armes el equipo que armes? Truco: quita a esa persona y mira si el equipo todavía sale.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Equipo de 3. Gabo va solo si va Doris, y Lucho solo si va Gabo.', { sub: 'además, Pilar y Bruno no van juntos' }],
              ['Imaginemos que Doris no va. Entonces Gabo no puede ir.', { regla: 'prueba: sin Doris', e1: 2, e0: 2 }],
              ['Sin Gabo, tampoco puede ir Lucho: caen en cadena.', { e2: 2 }],
              ['Quedan Pilar y Bruno, que no van juntos: no se llega a tres.', { e3: 1, e4: 2, r: 'imposible: Doris tiene que ir' }],
              ['Probemos sin Gabo: cae Lucho, y con Doris solo cabe uno más.', { regla: 'prueba: sin Gabo', e0: 2, e1: 1, r: 'Gabo también tiene que ir' }],
              ['Sin Lucho sí se puede: Gabo, Doris y Pilar. Lucho no es obligatorio.', { regla: 'prueba: sin Lucho', e0: 1, e2: 2, r: 'sí sale: Lucho puede faltar' }],
            ], 'Alguien es obligatorio si al quitarlo ya no se puede armar ningún equipo que cumpla.'),
            xpHaz('fichas', 'Se escogen **3** de cuatro. Lleva a la zona a quienes **tienen que** ir.', { slots: [{ x: 170, y: 90, w: 300, h: 50, n: 4, et: 'tiene que ir' }], fichas: ['Katia', 'Tulio', 'Bruno', 'Mireya'], meta: [['Katia', 'Mireya']], alto: 142,
              fondo: pistas('Si va Tulio, no va Bruno.', 'Mireya va solo si va Katia.'), pista: 'Quita a una persona a la vez y mira si todavía salen tres sin chocar.' },
              'Los únicos equipos son Katia, Tulio, Mireya y Katia, Bruno, Mireya.')],
        ],
        'Tiene que, podría, no puede': [
          ['Paso a paso: contar en cuántos pasa',
            xpMira('dibujo', 'Si te dan **todos** los equipos posibles, solo hay que mirar en cuántos ocurre cada frase.', { dib: vTarjetas, v: { t: '', s0: 0, s1: 0, s2: 0, r: '' }, alto: 192 }, [
              ['Estos son los tres únicos equipos que cumplen unas reglas.', { t: 'tres equipos posibles' }],
              ['Va Lucho: está en los tres. Pasa siempre, así que tiene que.', { t: 'va Lucho', s0: 1, s1: 1, s2: 1, r: 'tiene que' }],
              ['Va Gabo: está en dos y falta en uno. Pasa a veces: podría.', { t: 'va Gabo', s2: 2, r: 'podría' }],
              ['Van Gabo y Pilar: juntos solo en uno. Con uno basta para decir podría.', { t: 'van Gabo y Pilar', s0: 2, s1: 1, s2: 2 }],
              ['Van Gabo, Doris y Pilar: ninguna tarjeta tiene a los tres. No puede.', { t: 'van Gabo, Doris y Pilar', s1: 2, r: 'no puede' }],
              ['Cuenta: en todos, en algunos o en ninguno. Esas son las tres respuestas.', { t: 'todos, algunos o ninguno', s0: 0, s1: 0, s2: 0, r: '' }],
            ], 'En todos los equipos: tiene que. En alguno: podría. En ninguno: no puede.'),
            xpMira('dibujo', 'Con una sola regla también salen las tres respuestas. Se piensa en qué casos quedan **permitidos**.', { dib: vFestivo, v: { q0: 0, r0: 0, q1: 0, r1: 0, q2: 0, r2: 0, t: '' }, alto: 212 }, [
              ['Se sabe que hoy es festivo. La regla se activa de una vez.', { q0: 1 }],
              ['Todo caso permitido tiene la tienda cerrada: tiene que cerrar.', { r0: 1 }],
              ['Ahora la tienda está abierta. Si fuera festivo, estaría cerrada.', { q1: 1 }],
              ['Ningún caso permitido junta festivo y abierta: no puede serlo.', { r1: 1 }],
              ['Hoy no es festivo. La regla no dice nada: puede cerrar o abrir.', { q2: 1, r2: 1 }],
              ['Si la regla dice solo si, tradúcela primero a la forma con si.', { t: '«A solo si B» es «si A, entonces B»' }],
            ], 'Si todos los casos dicen sí: tiene que. Si todos dicen no: no puede. Si hay de los dos: podría.'),
            xpHaz('fichas', 'Los únicos equipos posibles son **K-T-B, K-B-M y K-T-M**. Lleva cada frase a su zona.', { slots: columna(['tiene que', 'podría', 'no puede'], 58, 54), fichas: ['va B', 'falta K', 'va K', 'van T y M'], meta: ['va K', ['va B', 'van T y M'], 'falta K'], alto: 196,
              fondo: pistas('Equipos: K-T-B, K-B-M, K-T-M'), pista: 'Cuenta en cuántas de las tres listas se cumple cada frase.' },
              'K está en los tres; B en dos y T con M en uno; K no falta en ninguno.')],
          ['Paso a paso: romper una regla a propósito',
            xpMira('dibujo', 'A veces piden lo contrario: un equipo que **rompa** una regla. Un «si» o un «solo si» se rompen de una sola forma.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Regla que hay que romper: Lucho va solo si va Pilar.', { regla: 'romper: Lucho solo si Pilar', sub: 'equipo de 3' }],
              ['Se rompe solo si Lucho está dentro y Pilar está fuera.', { e2: 1, e3: 2, r: '2 cupos' }],
              ['Las otras reglas sí se cumplen. Una: si va Gabo, va Doris.', { regla: 'cumplir: si va Gabo, va Doris' }],
              ['La otra: Doris y Bruno no van juntos. Quedan Gabo, Doris y Bruno.', { sub: 'y Doris y Bruno no van juntos' }],
              ['Con Bruno no se completa: no admite a Doris, y Gabo la necesita.', { e4: 2 }],
              ['Entran Gabo y Doris. Rompe la primera regla y cumple las otras dos.', { e0: 1, e1: 1, r: 'Lucho, Gabo y Doris' }],
            ], '«Si A, B» y «A solo si B» se rompen igual: A está en el equipo y B no está.'),
            xpHaz('fichas', 'Equipo de **3** que **rompa** la primera regla y cumpla las otras dos.', { slots: [{ x: 170, y: 104, w: 300, h: 50, n: 3, et: 'equipo' }], fichas: ['Mireya', 'Katia', 'Bruno', 'Tulio', 'Yesid'], meta: [['Katia', 'Tulio', 'Yesid']], alto: 154,
              fondo: pistas('Romper: Katia y Tulio no van juntos.', 'Bruno va solo si va Mireya.', 'Si va Mireya, va Bruno.'), pista: 'Para romper «no van juntos» tienen que estar los dos. Luego mira quién cabe.' },
              'Van Katia y Tulio; Bruno y Mireya solo entran en pareja, así que el tercero es Yesid.')],
          ['Paso a paso: el grupo más grande',
            xpMira('dibujo', 'Otra petición: el grupo **más grande** que cumpla todo. Empieza suponiendo que van todos y saca lo menos posible.', { dib: vChoques, v: { rayas: 0, fp: 0, dos: 0, t: '', r: '' }, alto: 232 }, [
              ['Empezamos soñando con que van las cinco personas.', { t: '¿pueden ir los cinco?', r: '5 personas' }],
              ['Una raya une a quienes no pueden ir juntos: Pilar con Gabo y con Bruno.', { rayas: 1, t: 'dos choques', r: 'no se puede con 5' }],
              ['Sacar a Gabo y a Bruno arregla todo, pero se pierden dos.', { dos: 1, t: 'opción cara', r: '3 personas' }],
              ['Pilar está en las dos rayas: sacarla las borra de un golpe.', { dos: 0, fp: 1, t: 'opción barata', r: '4 personas' }],
              ['Falta revisar: si va Lucho, va Bruno. Van los dos, así que cumple.', { t: 'si va Lucho, va Bruno: cumple' }],
              ['El grupo más grande es de cuatro. Con cinco se rompe alguna regla.', { t: 'listo', r: 'máximo: 4' }],
            ], 'Para el grupo más grande, saca primero a quien aparece en más choques y revisa las demás reglas.'),
            xpHaz('fichas', 'Arma el grupo **más grande** que cumpla las tres reglas.', { slots: [{ x: 170, y: 104, w: 320, h: 50, n: 5, et: 'grupo' }], fichas: ['Yesid', 'Tulio', 'Mireya', 'Katia', 'Bruno'], meta: [['Katia', 'Bruno', 'Mireya', 'Yesid']], alto: 154,
              fondo: pistas('Tulio y Bruno no van juntos.', 'Tulio y Mireya no van juntos.', 'Yesid va solo si va Mireya.'), pista: 'Busca quién aparece en más reglas de «no van juntos» y prueba sacarlo.' },
              'Sacando solo a Tulio entran los otros cuatro.')],
          ['Paso a paso: contar los equipos',
            xpMira('rejilla', 'Para contar equipos se hace la **lista ordenada** de opciones y se tachan las que rompan algo.', { f: 6, c: 1, filas: ['D y L', 'D y P', 'D y B', 'L y P', 'L y B', 'P y B'], izq: 110, cw: 80, ch: 32, estados: 3, rot: marcas }, [
              ['Equipos de 3 y Gabo va fijo: faltan 2 entre Doris, Lucho, Pilar y Bruno.', {}],
              ['Doris con cada uno, Lucho con los que siguen y al final Pilar con Bruno.', { luz: [0, 1, 2, 3, 4, 5] }],
              ['Si va Doris, va Lucho: caen las parejas con Doris y sin Lucho.', { x: [1, 2] }],
              ['Lucho y Pilar no van juntos: cae esa pareja.', { x: [3] }],
              ['Bruno va solo si va Pilar: cae Lucho con Bruno.', { x: [4] }],
              ['Sobreviven dos parejas: hay 2 equipos posibles.', { on: [0, 5], luz: [0, 5] }],
              ['No comparten a nadie: además de Gabo, ninguno es obligatorio.', {}],
            ], 'Fija a los obligatorios, lista las parejas en orden, tacha y cuenta lo que sobrevive.'),
            xpHaz('casillas', 'Equipo de 3: **Katia** fija y dos más entre T (Tulio), B (Bruno) y M (Mireya). Regla: T y B no van juntos.',
              { filas: [{ tex: fq('parejas posibles'), r: '3' }, { tex: fq('equipos que cumplen'), r: '2' }, { tex: fq('otro fijo'), r: 'M' }], fichas: ['1', '2', '3', 'M', 'T', '6'], pista: 'Escribe las parejas entre T, B y M, tacha la prohibida y mira quién se repite.' },
              'De TB, TM y BM cae TB; quedan dos equipos y en ambos está M.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira las **cuatro trampas** más comunes en las reglas.', { dib: vErr4, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Trampa 1: leer al revés la regla «si va A, va B».', { f1: 1 }],
              ['Que vaya B no obliga a nada sobre A.', { t: 'la regla corre en un solo sentido' }],
              ['Trampa 2: creer que «o» prohíbe que vayan los dos.', { f2: 1, t: '' }],
              ['Trampa 3: pensar que quien tiene permiso está obligado a ir.', { f3: 1 }],
              ['Trampa 4: ver un caso donde algo pasa y llamarlo seguro.', { f4: 1 }],
              ['Un solo caso demuestra que podría. Para tiene que, revisa todos.', { t: 'un caso: podría' }],
            ], 'No inviertas un «si», la «o» admite a ambos, el permiso no obliga y lo seguro pasa en todos los casos.'),
            xpHaz('rejilla', 'La regla es «**si va Katia, va Tulio**», y se sabe que Katia **no** va. Toca todos los casos que se pueden.',
              casos('Katia', 'Tulio', escoge(2, [2, 3], 'Quita los casos donde va Katia y revisa la regla en los que queden.')),
              'Sin Katia la regla no pide nada: Tulio puede ir o no.')],
        ],
      },
      practica: {
        'Paso a paso: un «si» que empieza con «no»': ['casos-si'],
        'Paso a paso: la misma regla de otra forma': ['misma-regla'],
        'Paso a paso: armar un equipo': ['equipo-justo'],
        'Paso a paso: quién no puede faltar': ['quien-seguro'],
        'Paso a paso: contar en cuántos pasa': ['tres-zonas', 'cae-zona'],
        'Paso a paso: romper una regla a propósito': ['rompe-regla'],
        'Paso a paso: el grupo más grande': ['maximo-grupo'],
        'Paso a paso: contar los equipos': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Reglas con «y», «o», «si» y «solo si», armar y romper equipos, contarlos y decir qué es seguro.',
    });
  }
}
;
//#archivo js/explora-det-pu-os.js
// Explora · mundo «pu-oracion», La Oración y sus Signos (specs 2026-12-01-vacios-preuda y 2026-12-01-lecciones-detalladas):
// el primer mundo de Comprensión lectora, para quien casi no sabe nada. Cada palabra se explica antes de usarse, cada capítulo
// termina en «tu turno» y los ejercicios van intercalados (`practica`). Escenas: la hoja (el texto) y dibujos propios.
{
  const frase = (texto, paras, momentos, idea, extra = {}) => xpMira('hoja', texto, { paras, ...extra }, momentos, idea);
  const toca = (texto, paras, meta, pista, idea, modo = 'toca') => xpHaz('hoja', texto, { modo, paras, meta, pista }, idea);
  // Un rótulo distinto al margen de cada renglón.
  const margen = (texto, lineas, rotulos, meta, pista, idea) => xpHaz('hoja', texto,
    { modo: 'margen', letras: ['A', 'B', 'C', 'D'].slice(0, lineas.length), paras: lineas.map(t => [t]), rotulos, meta, pista }, idea);
  // Fichas a tres casilleros en fila.
  const tres = (texto, rotulos, fichas, meta, pista, idea) => xpHaz('fichas', texto,
    { alto: 104, fichas, slots: rotulos.map((et, i) => ({ x: 58 + i * 112, y: 44, w: 108, h: 44, et })), meta, pista }, idea);
  const dibujo = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------------------ dibujos
  // Una escena: quién, la flecha de lo que pasa y a quién le llega (dir = −1 la voltea).
  const accion = (v, K) => {
    const L = 62, R = 278, Y = 92, de = v.dir < 0 ? R : L, a = v.dir < 0 ? L : R, s = v.dir < 0 ? -1 : 1;
    const muneco = (x, cls, lin) => K.c(x, Y - 34, 13, cls) + K.l(x, Y - 21, x, Y + 8, lin) + K.l(x - 14, Y - 6, x + 14, Y - 6, lin) + K.l(x, Y + 8, x - 11, Y + 26, lin) + K.l(x, Y + 8, x + 11, Y + 26, lin);
    return K.t(170, 22, v.s) + muneco(L, v.dir < 0 ? 'fg' : 'fa', v.dir < 0 ? 'lg' : 'la') + muneco(R, v.dir < 0 ? 'fa' : 'fg', v.dir < 0 ? 'la' : 'lg')
      + (v.fl > 0.5 ? K.ar(de + 30 * s, Y - 8, a - 30 * s, Y - 8, 'la') : K.l(94, Y - 8, 246, Y - 8, 'lm'))
      + K.t(170, Y - 20, v.vb, 'ta') + K.t(L, 140, v.a) + K.t(R, 140, v.b)
      + (v.q > 0.5 ? K.t(de, 162, 'quién lo hace', 's ta') : '') + (v.r > 0.5 ? K.t(a, 162, 'a quién le pasa', 's tg') : '');
  };
  const esc0 = { s: '', a: '', b: '', vb: '', fl: 0, q: 0, r: 0, dir: 1 };
  // Una persona ante un letrero: se queda quieta o sigue.
  const letrero = (v, K) => {
    const x = 80 + v.anda * 170;
    return K.t(170, 26, v.s, 'b') + K.l(24, 140, 316, 140, 'lm') + K.c(x, 80, 13, 'fa') + K.l(x, 93, x, 117, 'la') + K.l(x, 117, x - 8 - 6 * v.anda, 140, 'la')
      + K.l(x, 117, x + 8 + 6 * v.anda, 140, 'la') + K.l(x, 100, x + 14, 108, 'la')
      + (v.luz > 1.5 ? K.t(170, 162, 'la orden: correr', 's to') : v.luz > 0.5 ? K.t(170, 162, 'la orden: no correr', 's tf') : K.t(170, 162, 'la pausa agrupa las palabras', 's tm'));
  };
  // La semana: cada casilla encendida es un día en que se puede.
  const semana = (v, K) => K.t(170, 28, v.s) + [...'LMXJVSD'].map((d, i) => {
    const x = 12 + i * 46, on = v.on[i] === '1';
    return K.r(x, 52, 40, 54, on ? 'fo' : 'fc', 8) + K.t(x + 20, 76, d) + K.t(x + 20, 98, on ? 'sí' : 'no', on ? 's to' : 's tf');
  }).join('');
  // Una puerta que se abre o se cierra según la regla.
  const puerta = (v, K) => K.t(170, 24, v.s) + K.r(120, 44, 100, 118, 'fn', 4) + K.r(122, 46, 96 - 70 * v.ab, 114, v.ab > 0.5 ? 'fo' : 'ff', 3)
    + K.c(122 + (96 - 70 * v.ab) - 10, 104, 4, 'fa') + K.t(170, 186, v.q, 's ta') + K.t(274, 108, v.ab > 0.5 ? 'abierta' : 'cerrada', v.ab > 0.5 ? 's to' : 's tf');
  // Cinco personas: las encendidas cumplen.
  const cinco = (v, K) => [0, 1, 2, 3, 4].map(i => {
    const x = 50 + i * 60, on = i < Math.round(v.k);
    return K.c(x, 50, 14, on ? 'fo' : 'fc') + K.r(x - 18, 68, 36, 30, on ? 'fo' : 'fc', 12) + K.t(x, 118, on ? '♪' : '–', on ? 'to' : 'tm');
  }).join('') + K.t(170, 144, v.s, 'ta');
  // «Solo» delante de la persona, de la acción o de la cosa.
  const unico = (v, K) => K.t(170, 26, v.s) + [['q', 'Pablo', 'nadie más'], ['a', 'regala', 'nada más hace'], ['c', 'flores', 'nada distinto']].map(([k, t, otro], i) => {
    const x = 12 + i * 110, on = v.f === k;
    return K.r(x, 50, 96, 40, on ? 'fa' : 'fc', 9) + K.t(x + 48, 75, t) + (on ? K.t(x + 48, 116, otro, 's tf') + K.l(x + 8, 130, x + 88, 130, 'lf') : '');
  }).join('');
  // Dos negaciones: cada interruptor voltea el foco.
  const interruptores = (v, K) => {
    const on = (Math.round(v.a) + Math.round(v.b)) % 2 === 0;
    const sw = (x, p, t) => K.r(x, 66, 64, 30, p > 0.5 ? 'ff' : 'fc', 15) + K.c(x + 16 + 32 * p, 81, 11, 'fa') + K.t(x + 32, 118, t, 's tm');
    return K.t(170, 28, v.s) + sw(30, v.a, '1.ª negación') + sw(138, v.b, '2.ª negación') + K.c(280, 78, 22, on ? 'fg' : 'fc') + K.t(280, 84, on ? 'sí' : 'no', on ? 'tg' : 'tf') + K.t(280, 124, 'queda', 's tm');
  };

  // ----------------------------------------------------------------------------------------------- pu-os-1 Quién hace qué
  xpLec('pu-os-1', [
    ['Desde cero: qué es una oración',
      frase('Empecemos desde cero. Leemos **palabras**, y las palabras se juntan en **oraciones**. Mira estas.', [['El gato duerme.'], ['La lluvia golpea el techo.'], ['Sobre la mesa azul']], [
        ['Cada grupo de letras separado por un espacio es una palabra.'],
        ['Una oración es un grupo de palabras que cuenta algo completo.', { luz: [0] }],
        ['«El gato duerme» dice de quién hablamos y qué pasa con él.', { luz: [0], sello: { 0: 'oración' } }],
        ['«La lluvia golpea el techo» es otra oración, con su propia noticia.', { luz: [1], sello: { 1: 'oración' } }],
        ['En cambio, «Sobre la mesa azul» deja la idea en el aire: falta qué pasa.', { luz: [2], sello: { 2: 'incompleto' } }],
        ['Una oración escrita empieza con mayúscula y suele terminar en punto.', { luz: [0, 1] }],
      ], 'Una oración cuenta algo completo: empieza con mayúscula y suele terminar en punto.'),
      dibujo('Dentro de muchas oraciones hay una **escena**: alguien, algo que pasa y, a veces, a quién le pasa.', accion, esc0, 176, [
        ['Mira esta escena: hay un personaje a cada lado.', { s: 'Nico peina al perro.', a: 'Nico', b: 'el perro' }],
        ['La flecha es lo que pasa entre los dos: peinar.', { vb: 'peina', fl: 1 }],
        ['La flecha sale de quien hace la acción: Nico mueve el peine.', { q: 1 }],
        ['Y llega a quien la recibe: el perro, que queda peinado.', { r: 1 }],
        ['En esta lección vas a encontrar esas tres piezas en cualquier oración.', { s: '¿Quién? ¿Qué hace? ¿A quién?' }],
      ], 'En la oración hay una escena: quién, qué hace y a quién le pasa.'),
      toca('Subraya los **dos** grupos de palabras que sí son oraciones completas.', [['Mi tío cocina arroz.'], ['Detrás de la casa vieja'], ['El niño bosteza.'], ['Un martes por la']], [0, 2],
        'Pregunta en cada uno si cuenta algo que pasa. Si te quedas esperando el resto, todavía no es una oración.', 'Oración es lo que ya cuenta algo completo, sea corto o largo.')],

    ['El verbo: lo que pasa',
      frase('La pieza central es el **verbo**: la palabra que dice **lo que pasa**, lo que alguien hace o cómo está.', [['Rita canta en el patio.'], ['El perro corre.'], ['Mi abuela está cansada.']], [
        ['¿Qué hace Rita? Canta. Esa palabra es el verbo.', { luz: [0], nota: { 0: 'verbo: canta' } }],
        ['El perro corre: aquí el verbo es «corre».', { luz: [1], nota: { 1: 'verbo: corre' } }],
        ['No todo verbo es un movimiento: «está» también es un verbo.', { luz: [2], nota: { 2: 'verbo: está' } }],
        ['«Es», «está», «parece» o «tiene» dicen cómo es o cómo se halla alguien.', { luz: [2] }],
        ['Sin verbo no se sabe qué ocurre: «Rita en el patio» se queda corto.', { luz: [0] }],
      ], 'El verbo dice lo que pasa, lo que alguien hace o cómo está.'),
      frase('¿Y si dudas? Hay un truco: **cambia el tiempo** de la oración con «ayer» y «mañana».', [['Hoy Rita canta.'], ['Ayer Rita cantó.'], ['Mañana Rita cantará.']], [
        ['Vamos a mirar la misma oración en tres momentos distintos.'],
        ['Hoy decimos que Rita canta.', { luz: [0] }],
        ['Ayer, en cambio, Rita cantó: esa palabra tuvo que cambiar.', { luz: [1] }],
        ['Mañana Rita cantará: volvió a cambiar la misma palabra.', { luz: [2] }],
        ['«Rita» no cambió ni una letra. Solo cambió el verbo.', { sello: { 0: 'canta', 1: 'cantó', 2: 'cantará' } }],
      ], 'La palabra que cambia al decir «ayer» o «mañana» es el verbo.'),
      toca('Subraya **el verbo** de cada renglón: la palabra que cambiaría si dijeras «ayer».', [['El panadero', 'amasa', 'la harina.'], ['Los pájaros', 'anidan', 'en el alero.'], ['Mi hermana', 'parece', 'dormida.']], [1, 4, 7],
        'Di cada renglón empezando por «ayer» y fíjate cuál de los pedazos se ve obligado a cambiar.', 'Amasa, anidan y parece cambian con el tiempo: son los verbos.')],

    ['Paso a paso: cazar el verbo',
      frase('Cacemos el verbo **muy despacio** en una oración larga, pedazo por pedazo.', [['En la tarde,', 'el abuelo', 'riega', 'las matas', 'de su balcón.']], [
        ['«En la tarde» dice cuándo. Si digo «ayer», eso no cambia por dentro.', { luz: [0], sello: { 0: 'cuándo' } }],
        ['«El abuelo» nombra a una persona. Tampoco cambia con el tiempo.', { luz: [1], sello: { 1: 'persona' } }],
        ['«Riega» sí cambia: ayer regó, mañana regará. ¡Ese es el verbo!', { luz: [2], sello: { 2: 'verbo' } }],
        ['«Las matas» nombra unas cosas: no es una acción.', { luz: [3] }],
        ['«De su balcón» aclara dónde están las matas.', { luz: [4], sello: { 4: 'dónde' } }],
        ['Ojo: «el riego» nombra una cosa; «riega» cuenta lo que alguien hace.', { luz: [2] }],
      ], 'Prueba cada palabra con «ayer»: la que cambia y cuenta lo que pasa es el verbo.'),
      frase('A veces hay **varios verbos** en una sola oración: cada uno cuenta una cosa que pasa.', [['Julián', 'abre', 'la ventana,', 'mira', 'la calle', 'y', 'saluda.']], [
        ['Esta oración cuenta varias cosas seguidas sobre Julián.'],
        ['Primero, Julián abre la ventana.', { luz: [1], sello: { 1: '1' } }],
        ['Después mira la calle: ahí hay otro verbo.', { luz: [3], sello: { 3: '2' } }],
        ['Al final saluda, y ya van tres verbos.', { luz: [6], sello: { 6: '3' } }],
        ['La «y» no es verbo: solo une lo último con lo anterior.', { luz: [5] }],
      ], 'Una oración puede tener varios verbos: uno por cada cosa que pasa.'),
      toca('Subraya los **dos** verbos de esta oración.', [['La profesora', 'escribe', 'una fecha', 'y', 'borra', 'el tablero.']], [1, 4],
        'Busca las palabras que cuentan algo que la profesora hace. Prueba cada pedazo diciendo «ayer».', 'Escribe y borra son las dos cosas que hace.')],

    ['El sujeto: quién lo hace',
      dibujo('Ya tienes el verbo. Ahora pregunta **¿quién?** junto a él. La respuesta se llama **sujeto**.', accion, esc0, 176, [
        ['Miremos «La vecina barre el andén». El verbo es «barre».', { s: 'La vecina barre el andén.', vb: 'barre' }],
        ['Arma la pregunta con el verbo: ¿quién barre?', { a: '¿quién?', q: 1 }],
        ['La respuesta es la vecina: ella es el sujeto.', { a: 'la vecina' }],
        ['La flecha sale de ella, porque ella hace la acción.', { fl: 1 }],
        ['El andén no barre nada: solo recibe la barrida.', { b: 'el andén', r: 1 }],
      ], 'El sujeto responde «¿quién?» o «¿qué?» hace lo que dice el verbo.'),
      frase('El sujeto puede ser una persona, un animal o una **cosa**. Y puede ocupar varias palabras.', [['El viento de agosto', 'levanta', 'las cometas.'], ['La nieta del carpintero', 'pinta', 'un banco.']], [
        ['Primera oración. Verbo «levanta». Preguntemos qué cosa levanta.', { luz: [1] }],
        ['El viento de agosto levanta: una cosa también puede ser sujeto.', { luz: [0], nota: { 0: 'sujeto: 4 palabras' } }],
        ['En la segunda oración preguntamos quién pinta.', { luz: [4] }],
        ['La nieta del carpintero: el sujeto es todo ese grupo de palabras.', { luz: [3], nota: { 1: 'sujeto: la nieta' } }],
        ['El carpintero no pinta: solo sirve para decir de quién es nieta.', { luz: [3] }],
      ], 'El sujeto puede ser largo, y dentro puede haber nombres que no actúan.'),
      toca('En cada oración, subraya **quién hace** la acción.', [['El perro del portero', 'ladra', 'a la moto.'], ['La lluvia', 'moja', 'las sábanas.'], ['Los primos de Rita', 'arman', 'un rompecabezas.']], [0, 3, 6],
        'Haz la pregunta «¿quién?» o «¿qué?» con cada verbo. La respuesta es el grupo completo de palabras.', 'El sujeto es el grupo entero que responde a la pregunta.')],

    ['A quién le pasa',
      dibujo('La tercera pieza es **a qué o a quién le pasa** la acción. Se pregunta «¿qué?» o «¿a quién?».', accion, esc0, 176, [
        ['Miremos «Un niño lanza la pelota». El verbo es «lanza».', { s: 'Un niño lanza la pelota.', vb: 'lanza' }],
        ['¿Quién lanza? Un niño: ese es el sujeto.', { a: 'un niño', q: 1, fl: 1 }],
        ['¿Qué lanza? La pelota: eso recibe la acción.', { b: 'la pelota', r: 1 }],
        ['La flecha va desde el sujeto hasta lo que recibe.'],
        ['Lo que recibe la acción también se llama objeto.', { s: 'pelota = lo que recibe' }],
      ], 'Quién hace, qué hace y qué lo recibe: tres preguntas, tres piezas.'),
      frase('Cuando quien recibe es una **persona** o un animal querido, el español le pone delante la palabra **a**.', [['La enfermera', 'abraza', 'a su hijo.'], ['El niño', 'come', 'una arepa.'], ['Rita', 'llama', 'al médico.']], [
        ['Mira las tres oraciones: en cada una alguien hace algo.'],
        ['El hijo recibe el abrazo, y por eso lleva la «a» delante.', { luz: [2], sello: { 2: 'lleva a' } }],
        ['La arepa es una cosa: la recibe, pero no necesita «a».', { luz: [5] }],
        ['«Al» es la unión de «a» y «el»: Rita llama al médico.', { luz: [8], sello: { 8: 'a + el' } }],
        ['Esa «a» es una señal: quien la lleva no está haciendo la acción.', { luz: [2, 8] }],
      ], 'La «a» (o «al») marca a la persona o animal que recibe la acción.'),
      tres('Arma las tres piezas de «El gato persigue un ovillo».', ['¿quién?', '¿qué hace?', '¿a qué?'], ['un ovillo', 'El gato', 'persigue'], ['El gato', 'persigue', 'un ovillo'],
        'Pregunta quién lo hace, qué hace y qué cosa recibe esa acción.', 'El gato es el sujeto, persigue el verbo y el ovillo lo que recibe.')],

    ['Cuando el orden se voltea',
      dibujo('El español permite **cambiar el orden**: quien recibe puede ir de primero, y ahí muchos se confunden.', accion, esc0, 176, [
        ['En «Marta saluda a Luis», Marta actúa y Luis recibe.', { s: 'Marta saluda a Luis.', a: 'Marta', b: 'Luis', vb: 'saluda', fl: 1, q: 1, r: 1 }],
        ['Ahora volteemos la frase: «A Luis lo saluda Marta».', { s: 'A Luis lo saluda Marta.' }],
        ['La escena no cambió: Marta sigue saludando y Luis recibiendo.'],
        ['La señal está en la «a»: Luis la lleva, así que recibe.', { q: 0 }],
        ['Además aparece «lo», que repite a Luis: otra pista de quien recibe.', { s: 'A Luis ← lo' }],
        ['Al revés diríamos «A Marta la saluda Luis»: ahora actúa Luis.', { s: 'A Marta la saluda Luis.', a: 'Luis', b: 'Marta', q: 1 }],
      ], 'El primero de la frase no siempre actúa: mira quién lleva la «a».'),
      frase('Las palabritas **lo, la, los, las** y **le, les** repiten a quien recibe. Veámoslas.', [['A mi tía', 'la', 'visitan', 'los sobrinos.'], ['Al cartero', 'le', 'ofrecen', 'agua.']], [
        ['«A mi tía» va de primera, pero lleva «a»: ella recibe la visita.', { luz: [0] }],
        ['Ese «la» está en lugar de la tía y confirma que ella recibe.', { luz: [1], sello: { 1: 'la tía' } }],
        ['¿Quiénes visitan? Los sobrinos: van al final y sin «a».', { luz: [3], nota: { 0: 'actúan: los sobrinos' } }],
        ['En la segunda, «le» repite al cartero: a él le ofrecen agua.', { luz: [4, 5] }],
        ['Quien ofrece no se nombra, pero «ofrecen» dice que son varios.', { luz: [6], nota: { 1: 'actúan: ellos' } }],
      ], '«Lo», «la» y «le» repiten a quien recibe; quien actúa va sin «a».'),
      toca('Subraya en cada oración **quién hace** la acción, aunque vaya al final.', [['A los turistas', 'los guía', 'un pescador.'], ['El arreglo del techo', 'lo paga', 'la dueña.'], ['A la bebé', 'la arrulla', 'su papá.']], [2, 5, 8],
        'Descarta lo que lleva «a» delante o lo que se repite con «lo»: quien actúa es el otro grupo.', 'El pescador guía, la dueña paga y el papá arrulla.')],

    ['Paso a paso: la prueba del plural',
      frase('Una prueba segura: el verbo **concuerda** con el sujeto. Si uno habla de varios, el otro también.', [['El niño salta.'], ['Los niños saltan.'], ['A los niños los asusta el trueno.']], [
        ['Plural quiere decir más de uno; singular, uno solo.'],
        ['Con un niño, el verbo dice «salta».', { luz: [0], sello: { 0: 'uno' } }],
        ['Con varios niños, el verbo cambia a «saltan».', { luz: [1], sello: { 1: 'varios' } }],
        ['En la tercera, «asusta» habla de uno solo, aunque hay varios niños.', { luz: [2] }],
        ['Entonces los niños no son el sujeto: quien asusta es el trueno.', { nota: { 2: 'sujeto: el trueno' } }],
        ['Con varios truenos diríamos «a los niños los asustan los truenos».'],
      ], 'El verbo copia el número del sujeto: úsalo para comprobar quién actúa.'),
      frase('Dos frases pueden **contar lo mismo** en otro orden; otras, muy parecidas, cuentan lo contrario.', [['Lola empuja a Tito.'], ['A Tito lo empuja Lola.'], ['A Lola la empuja Tito.'], ['Tito recibe un empujón de Lola.']], [
        ['Partimos de aquí: Lola empuja y Tito recibe el empujón.', { luz: [0] }],
        ['La segunda voltea el orden, pero Tito conserva la «a»: es igual.', { luz: [1], sello: { 1: 'igual' } }],
        ['La tercera pasó la «a» a Lola: ahora ella recibe. Es lo contrario.', { luz: [2], sello: { 2: 'cambia' } }],
        ['«Tito recibe un empujón de Lola» también cuenta lo del principio.', { luz: [3], sello: { 3: 'igual' } }],
        ['Para comparar, pregunta de quién sale la acción y a quién le llega.'],
      ], 'Dos frases dicen lo mismo si la acción sale del mismo y llega al mismo.'),
      toca('Subraya las **dos** frases que cuentan lo mismo que «El mono moja al elefante».', [['Al elefante lo moja el mono.'], ['Al mono lo moja el elefante.'], ['El elefante recibe agua del mono.'], ['El elefante moja al mono.']], [0, 2],
        'En cada frase pregunta de quién sale el agua y a quién le cae; compara con la frase de arriba.', 'En las dos el agua sale del mono y le cae al elefante.')],

    ['El sujeto callado',
      frase('Muchas veces el sujeto **no se escribe**. Se llama sujeto callado, o **tácito**, y aun así existe.', [['Tomás llegó temprano.', 'Dejó la maleta.', 'Pidió un vaso de agua.']], [
        ['La primera oración nombra a Tomás: él llegó.', { luz: [0], sello: { 0: 'Tomás' } }],
        ['La segunda dice «Dejó la maleta» y no repite quién fue.', { luz: [1] }],
        ['No hace falta: seguimos hablando de Tomás.', { luz: [1], sello: { 1: '(Tomás)' } }],
        ['En la tercera pasa lo mismo: quien pidió agua es Tomás.', { luz: [2], sello: { 2: '(Tomás)' } }],
        ['El texto se ahorra el nombre y tú tienes que guardarlo en la cabeza.'],
      ], 'Si el sujeto no está escrito, suele ser el último que se nombró.'),
      frase('El **final del verbo** también ayuda: dice si actúo yo, actúas tú, actuamos o actúan varios.', [['Canto en la ducha.'], ['Cantas muy bien.'], ['Cantamos juntos.'], ['Cantan temprano.']], [
        ['«Canto» solo lo puedo decir yo: el sujeto callado soy yo.', { luz: [0], sello: { 0: 'yo' } }],
        ['«Cantas» le habla a alguien: el sujeto es tú.', { luz: [1], sello: { 1: 'tú' } }],
        ['«Cantamos» termina en -mos: somos nosotros.', { luz: [2], sello: { 2: 'nosotros' } }],
        ['«Cantan» termina en -n: son varios, como ellos o ustedes.', { luz: [3], sello: { 3: 'ellos' } }],
        ['«Canta» o «cantó», en cambio, hablan de uno: él, ella o usted.'],
      ], 'El final del verbo dice quién actúa: -o yo, -s tú, -mos nosotros, -n varios.'),
      margen('Pon al margen quién hace cada acción, aunque no se escriba.', ['Limpiamos el acuario.', 'Escribes con la zurda.', 'Llegaron empapados.'], ['yo', 'ellos', 'nosotros', 'tú'], [2, 3, 1],
        'Mira la última parte de cada verbo y piensa quién podría decir la frase así.', 'Limpiamos: nosotros. Escribes: tú. Llegaron: ellos.')],

    ['Paso a paso: seguir al sujeto callado',
      frase('Cuando hay **varios personajes**, el sujeto callado puede cambiar. Sigámoslo muy despacio.', [['La profesora entró al salón.', 'Traía una caja.', 'Dos alumnos corrieron a ayudarla.', 'Le quitaron la caja de las manos.', 'Ella sonrió.']], [
        ['Empieza la profesora: ella entró al salón.', { luz: [0] }],
        ['En «Traía una caja» no entró nadie nuevo: la trae la profesora.', { luz: [1], sello: { 1: 'la profesora' } }],
        ['Aparecen dos alumnos: ahora ellos son los que corren.', { luz: [2] }],
        ['«Le quitaron» habla de varios: actúan los alumnos.', { luz: [3], sello: { 3: 'los alumnos' } }],
        ['Ese «le» es la profesora: a ella le quitaron la caja.', { luz: [3] }],
        ['«Ella sonrió» regresa a la profesora y la nombra para no confundir.', { luz: [4] }],
      ], 'Cada vez que entra un personaje, revisa de nuevo quién hace cada verbo.'),
      frase('Otra pista: a veces quien actúa se nombra **después**, en la frase siguiente.', [['Llegó sin avisar.', 'El aguacero tumbó dos ramas.'], ['Se sienta en el primer puesto y saluda.', 'Es Camila.']], [
        ['«Llegó sin avisar»: todavía no sabemos quién o qué llegó.', { luz: [0] }],
        ['La frase que sigue lo aclara: fue el aguacero.', { luz: [1], nota: { 0: 'el aguacero' } }],
        ['En el segundo caso alguien se sienta y saluda, sin nombre todavía.', { luz: [2] }],
        ['Al final se revela quién es: Camila.', { luz: [3], nota: { 1: 'Camila' } }],
        ['Si no lo hallas antes, sigue leyendo: el texto suele decirlo pronto.'],
      ], 'El sujeto callado casi siempre está antes; si no, búscalo justo después.'),
      toca('Subraya la oración cuyo sujeto callado es **el cocinero**.', [['El cocinero encendió el horno.', 'Midió la sal con cuidado.'], ['Los meseros doblaban servilletas.', 'Hablaban en voz baja.']], [1],
        'La que buscas no nombra a nadie: mira de quién se hablaba justo antes y si el verbo habla de uno.', '«Midió» sigue hablando del cocinero; «Hablaban», de los meseros.')],

    ['Errores comunes',
      frase('Primer error de casi todos: creer que **lo primero** que se lee es el sujeto.', [['Mañana llega mi primo.'], ['A Sofía le gustan los mangos.'], ['En el parque juegan los niños.']], [
        ['«Mañana» va de primera, pero dice cuándo: quien llega es mi primo.', { luz: [0], nota: { 0: 'sujeto: mi primo' } }],
        ['«A Sofía» lleva «a»: ella no es el sujeto de «gustan».', { luz: [1] }],
        ['Lo que gusta, y son varios, son los mangos: ellos son el sujeto.', { nota: { 1: 'sujeto: los mangos' } }],
        ['«En el parque» dice dónde. Quienes juegan son los niños.', { luz: [2], nota: { 2: 'sujeto: los niños' } }],
        ['El puesto engaña. La pregunta «¿quién?» junto al verbo no engaña.'],
      ], 'El sujeto no se halla por su puesto, sino preguntando junto al verbo.'),
      frase('Segundo error: creer que el sujeto **siempre actúa**. A veces solo está, o le pasa algo.', [['El vaso se rompió.'], ['La sopa está fría.'], ['Llovió toda la noche.']], [
        ['El vaso no quiso romperse, pero de él se habla: es el sujeto.', { luz: [0] }],
        ['La sopa no hace nada, solo está fría. También es sujeto.', { luz: [1] }],
        ['Con «llover», «nevar» o «amanecer» no hay sujeto: nadie llueve.', { luz: [2] }],
        ['Entonces el sujeto es aquello de lo que habla el verbo.'],
        ['Y algunas oraciones sobre el clima se quedan sin ninguno.', { luz: [2], sello: { 2: 'sin sujeto' } }],
      ], 'El sujeto es aquello de lo que habla el verbo, aunque no haga nada.'),
      margen('Pon al margen el **sujeto** de cada oración. No te fíes del orden.', ['Ayer cantó mi abuela.', 'A Pedro le duelen las muelas.', 'En esa casa vive un loro.'], ['un loro', 'mi abuela', 'las muelas', 'Pedro'], [1, 2, 0],
        'Pregunta «¿quién?» o «¿qué?» con cada verbo y descarta lo que lleve «a» delante.', 'Cantó mi abuela, duelen las muelas y vive un loro.')],

    ['Paso a paso: del dibujo a la frase',
      dibujo('Ahora al revés: **mirar una escena** y contarla con una oración bien armada.', accion, esc0, 176, [
        ['Mira el dibujo: dos personajes y una flecha entre ellos.', { s: '¿Qué pasa aquí?', a: 'el niño', b: 'la abuela', vb: '…', fl: 1 }],
        ['Primero decide quién actúa: de él sale la flecha.', { q: 1 }],
        ['Después di la acción con un verbo: aquí, ayudar.', { vb: 'ayuda' }],
        ['Luego nombra a quien la recibe, con «a» si es una persona.', { r: 1, s: 'El niño ayuda a la abuela.' }],
        ['Si la flecha se voltea, cambia la oración: ahora ayuda la abuela.', { dir: -1, s: 'La abuela ayuda al niño.' }],
        ['Con las mismas personas, la «a» decide toda la historia.'],
      ], 'Sujeto, verbo que concuerde y quién recibe: así se cuenta una escena.'),
      frase('Antes de dar por buena tu oración, revisa que **concuerden** el sujeto y el verbo.', [['Los patos cruza el camino.'], ['Los patos cruzan el camino.'], ['Un pato cruza el camino.']], [
        ['La primera suena rara: son varios patos y «cruza» habla de uno.', { luz: [0], sello: { 0: 'mal' } }],
        ['Con «cruzan», el sujeto y el verbo concuerdan.', { luz: [1], sello: { 1: 'bien' } }],
        ['Si es un solo pato, el verbo vuelve a ser «cruza».', { luz: [2], sello: { 2: 'bien' } }],
        ['Una pieza que no concuerda con el verbo no puede ser su sujeto.'],
      ], 'Sujeto en plural pide verbo en plural; sujeto en singular, verbo en singular.'),
      tres('Escena: varias abejas van cargadas de polen. Arma la oración.', ['¿quiénes?', '¿qué hacen?', '¿qué?'], ['lleva', 'polen', 'Las abejas', 'llevan', 'El polen'], ['Las abejas', 'llevan', 'polen'],
        'Las que actúan son varias: escoge el verbo que concuerde con ellas y deja al final lo que cargan.', 'Las abejas llevan polen: plural con plural.')],

    ['Ahora sí, un problema',
      toca('Don Julio y su nieta arreglan una cometa. Subraya las **dos** oraciones donde quien actúa es la nieta.', [['Don Julio buscó el pegante.', 'A la niña le entregó las varillas.', 'Ella cortó el papel.', 'Luego amarró la cola.']], [2, 3],
        'Sigue quién actúa, una por una: «le entregó» tiene dueño, y la última no presenta a nadie nuevo.', 'Quien actúa se sigue oración por oración, aunque no se nombre.')],
  ], 'Para entender una oración: halla el verbo, pregunta quién y a quién, desconfía del orden y sigue al sujeto callado.');

  // -------------------------------------------------------------------------------------- pu-os-2 Dónde termina una idea
  xpLec('pu-os-2', [
    ['Desde cero: ideas y signos',
      frase('Empecemos desde cero. Los textos traen unos **signos** pequeños que dicen cómo leerlos.', [['Sale el sol', '. ', 'Canta el gallo', '.'], ['Compré pan', ', ', 'queso y café.']], [
        ['Los signos de puntuación no se pronuncian: indican dónde pausar.'],
        ['Este punto cierra una idea: «Sale el sol».', { luz: [0, 1] }],
        ['Empieza otra idea, con mayúscula: «Canta el gallo».', { luz: [2, 3] }],
        ['La coma es una pausa más corta, dentro de la misma idea.', { luz: [5] }],
        ['Aquí separa las cosas de una lista: pan, queso y café.', { luz: [4, 5, 6] }],
        ['Saber dónde termina cada idea es la primera llave de un texto largo.'],
      ], 'El punto cierra una idea; la coma hace una pausa pequeña dentro de ella.', { unidos: true }),
      frase('¿Y qué es una **idea**? Algo que se afirma de alguien o de algo, casi siempre con un verbo.', [['El tren frena.'], ['El tren largo y rojo de la tarde'], ['Mi perro ronca.']], [
        ['«El tren frena» afirma algo completo del tren: es una idea.', { luz: [0], sello: { 0: 'idea' } }],
        ['«El tren largo y rojo de la tarde» solo lo describe: falta qué pasa.', { luz: [1], sello: { 1: 'falta' } }],
        ['Describir mucho no basta: hace falta un verbo que diga qué ocurre.', { luz: [1] }],
        ['«Mi perro ronca» es muy corta, pero está completa.', { luz: [2], sello: { 2: 'idea' } }],
        ['El tamaño no dice nada: lo que cuenta es que haya verbo.'],
      ], 'Una idea completa afirma algo: suele tener un quién y un verbo.'),
      toca('Subraya las **dos** que sí son ideas completas, sin importar su tamaño.', [['Hierve el agua.'], ['La olla grande de aluminio con tapa'], ['El gato de mi vecina maúlla.'], ['Debajo del puesto de flores']], [0, 2],
        'Busca en cada una un verbo que diga qué pasa; lo que solo describe o ubica no alcanza.', 'Hierve y maúlla dicen qué pasa: ahí hay idea.')],

    ['El punto cierra la idea',
      frase('Mira qué pasa si **faltan los puntos**: todo se vuelve un chorro difícil de entender.', [['la profe llegó', 'temprano', 'abrió las ventanas', 'el salón olía a humedad']], [
        ['Aquí no hay puntos ni mayúsculas: cuesta saber dónde parar.'],
        ['La primera idea es que la profe llegó temprano.', { luz: [0, 1], sello: { 1: 'punto' } }],
        ['Después viene otra cosa que hizo: abrió las ventanas.', { luz: [2], sello: { 2: 'punto' } }],
        ['Luego se habla de otro asunto: el salón olía a humedad.', { luz: [3], sello: { 3: 'punto' } }],
        ['Son tres ideas, y cada una tiene su verbo.', { luz: [0, 2, 3] }],
        ['Queda así: La profe llegó temprano. Abrió las ventanas. El salón olía a humedad.'],
      ], 'El punto va donde una idea queda completa y empieza otra.'),
      frase('Para cortar bien, lee hasta que la idea quede **completa** y mira qué viene después.', [['El panadero', 'prendió el horno', 'de leña', 'el humo', 'subió', 'al techo']], [
        ['«El panadero», solo, deja en el aire qué hizo: sigue leyendo.', { luz: [0] }],
        ['«El panadero prendió el horno» ya se entiende, pero mira lo siguiente.', { luz: [0, 1] }],
        ['«De leña» todavía describe el horno: no cortes aún.', { luz: [2], sello: { 2: 'sigue' } }],
        ['«El humo» abre otro asunto con su propio verbo: el punto va antes.', { luz: [3] }],
        ['La segunda idea es que el humo subió al techo.', { luz: [3, 4, 5] }],
      ], 'Antes de cortar, mira si la palabra siguiente todavía completa la idea.'),
      toca('Toca la **última palabra** de la primera idea.', [['la', 'niña', 'pintó', 'un', 'sol', 'amarillo', 'su', 'hermano', 'aplaudió']], [5],
        'Lee palabra por palabra y detente donde empieza a hablarse de otra persona: justo antes va el punto.', 'La primera idea termina en «amarillo»: después habla el hermano.')],

    ['Paso a paso: contar ideas',
      frase('Para saber **cuántas acciones** hay en una frase, cuenta los verbos, no las comas.', [['Ana,', 'la menor de la casa,', 'lava', 'los platos.'], ['Ana', 'lava,', 'seca', 'y', 'guarda.']], [
        ['La primera oración tiene dos comas. ¿Cuántas cosas pasan?', { luz: [0, 1] }],
        ['Solo una: Ana lava. Entre las comas hay un dato sobre ella.', { luz: [2], sello: { 2: '1' } }],
        ['La segunda trae menos adornos, pero más acciones.'],
        ['Lava, seca y guarda: tres verbos, tres acciones.', { luz: [5, 6, 8], sello: { 5: '1', 6: '2', 8: '3' } }],
        ['La coma y la «y» separan o unen: no son acciones.', { luz: [7] }],
      ], 'Cuenta verbos para contar acciones; las comas no cuentan nada.'),
      frase('Cuidado con palabras que **parecen** acciones pero nombran cosas, como «la entrada» o «la cena».', [['La entrada del cine', 'abre', 'a las seis.'], ['La cena', 'huele', 'bien.']], [
        ['«La entrada» no es una acción aquí: es la puerta del cine.', { luz: [0] }],
        ['Prueba con «ayer»: «la entrada» no cambia, pero «abre» sí.', { luz: [1], sello: { 1: 'verbo' } }],
        ['En la segunda, «la cena» nombra la comida.', { luz: [3] }],
        ['El verbo es «huele»: eso es lo que pasa.', { luz: [4], sello: { 4: 'verbo' } }],
        ['Cada una de estas oraciones cuenta una sola acción.'],
      ], 'Si no cambia al decir «ayer», no es verbo, aunque suene a acción.'),
      margen('Pon al margen cuántas **acciones** tiene cada oración.', ['Tito corre y grita.', 'El abuelo de Tito, un hombre calmado, espera.', 'La olla pita, tiembla y se apaga.'], ['una', 'dos', 'tres'], [1, 0, 2],
        'Cuenta las palabras que cambiarían al decir «ayer» en cada oración, sin fijarte en las comas.', 'Corre y grita: dos. Espera: una. Pita, tiembla y se apaga: tres.')],

    ['La coma cambia el sentido',
      dibujo('Una sola **coma** puede voltear lo que se entiende. Mira estas dos órdenes.', letrero, { s: '', anda: 0, luz: 0 }, 176, [
        ['La frase «No corra» le pide a la persona que no corra.', { s: 'No corra.', luz: 1 }],
        ['Ahora escribimos las mismas palabras con una coma: «No, corra».', { s: 'No, corra.', luz: 0 }],
        ['La coma separa el «no», que responde algo, y luego manda correr.', { anda: 1, luz: 2 }],
        ['Las palabras son las mismas, pero la orden es la contraria.', { anda: 1, s: 'No, corra.' }],
        ['La pausa de la coma agrupa lo que va junto: por eso importa.', { luz: 0 }],
      ], 'La coma agrupa las palabras: moverla puede cambiar la orden.'),
      frase('Otro oficio: la coma separa **el nombre de quien escucha** cuando le hablamos.', [['Come, Pedro.'], ['Come Pedro.'], ['Ya llegamos, abuela.']], [
        ['«Come, Pedro»: le hablamos a Pedro para que coma.', { luz: [0], sello: { 0: 'le pide' } }],
        ['Sin coma, «Come Pedro» cuenta que Pedro está comiendo.', { luz: [1], sello: { 1: 'cuenta' } }],
        ['«Ya llegamos, abuela»: le contamos a la abuela que llegamos.', { luz: [2] }],
        ['A ese nombre de quien escucha se le llama vocativo.'],
        ['El vocativo no hace la acción: solo recibe el mensaje.', { luz: [2] }],
      ], 'Un nombre separado por coma puede ser la persona a quien se le habla.'),
      toca('Subraya la frase que **le habla** a Marta para pedirle que escuche.', [['Marta escucha.'], ['Escucha, Marta.'], ['Marta, la que escucha, calla.']], [1],
        'Busca la que le pide algo a Marta y separa su nombre con una coma.', '«Escucha, Marta» le habla a ella; las otras cuentan lo que hace.')],

    ['La coma de las listas',
      frase('La coma también separa las cosas de una **lista**. Antes de la última suele ir «y», sin coma.', [['Empacó', 'medias,', 'un cepillo,', 'dos libros', 'y', 'la linterna.']], [
        ['La lista empieza después de la palabra «empacó».', { luz: [0] }],
        ['Cada coma separa una cosa de la que sigue.', { luz: [1, 2] }],
        ['Antes de la última cosa va «y», sin coma.', { luz: [4, 5] }],
        ['Son cuatro cosas empacadas, pero una sola acción.', { sello: { 1: '1', 2: '2', 3: '3', 5: '4' } }],
        ['Si falta una coma, dos cosas se pegan y parecen una sola.', { luz: [2, 3] }],
      ], 'En una lista, la coma separa cada cosa; la acción sigue siendo una.'),
      frase('Compara dos frases casi iguales: las **comas** dicen cuántas cosas distintas se nombran.', [['Trajo arroz con leche y dulce.'], ['Trajo arroz, leche y dulce.']], [
        ['«Arroz con leche» es un solo plato.', { luz: [0] }],
        ['Con el dulce, la primera frase habla de dos cosas.', { nota: { 0: '2 cosas' } }],
        ['La segunda separa el arroz y la leche con una coma.', { luz: [1] }],
        ['Ahora son tres cosas distintas.', { nota: { 1: '3 cosas' } }],
        ['Una coma puede convertir un plato en dos ingredientes.'],
      ], 'Las comas de una lista dicen cuántas cosas se nombran.'),
      margen('Pon al margen **cuántas cosas** compró cada quien.', ['Lía compró pan, huevos y sal.', 'Beto compró jugo de mora con hielo.', 'Pía compró tiza, cinta, hilo y pegante.'], ['una', 'tres', 'cuatro'], [1, 0, 2],
        'Cuenta lo que queda separado por comas o por «y»; «de» y «con» unen dentro de una misma cosa.', 'Tres, una y cuatro: las comas y la «y» separan cosas.')],

    ['El dato añadido',
      frase('A veces, en medio de una frase aparece un **dato añadido** entre dos comas. Se llama **inciso**.', [['El río,', 'que baja de la montaña,', 'amaneció turbio.']], [
        ['La frase habla del río y cuenta cómo amaneció.'],
        ['Entre las dos comas hay un dato extra sobre el río.', { luz: [1], sello: { 1: 'inciso' } }],
        ['Tapemos el dato: «El río amaneció turbio» sigue completo.', { tacha: [1] }],
        ['Eso prueba que era un añadido y no la noticia principal.', { luz: [0, 2] }],
        ['Las dos comas funcionan como paréntesis: abren y cierran el dato.'],
      ], 'Un inciso va entre dos comas: si lo pliegas, la oración sigue en pie.'),
      frase('El inciso también puede ir entre **rayas** o **paréntesis**. La prueba es la misma: quitarlo.', [['Mi hermano —el que estudia música— llegó tarde.'], ['La plaza (recién pintada) abrió el lunes.']], [
        ['Las rayas largas guardan un dato sobre mi hermano.', { luz: [0] }],
        ['Sin ese dato queda: «Mi hermano llegó tarde».', { nota: { 0: 'llegó tarde' } }],
        ['Los paréntesis hacen lo mismo con la plaza.', { luz: [1] }],
        ['Sin ellos queda: «La plaza abrió el lunes».', { nota: { 1: 'abrió el lunes' } }],
        ['Primero entiende lo que queda y después suma el dato.'],
      ], 'Comas, rayas o paréntesis pueden encerrar datos que se pliegan.'),
      toca('**Tacha** el dato añadido de cada oración.', [['El doctor,', 'un hombre alto,', 'llamó a la paciente.'], ['La bicicleta,', 'que era de mi mamá,', 'perdió una llanta.']], [1, 4],
        'Tacha el pedazo que está entre las dos comas y comprueba que lo que queda cuenta quién y qué pasó.', 'Sin el inciso queda el hecho: quién y qué pasó.', 'tacha')],

    ['¿De quién habla el dato?',
      frase('Un inciso casi siempre describe al **grupo que está justo antes** de la primera coma.', [['Vi a la hija', 'del carnicero,', 'una niña curiosa,', 'mirando hormigas.']], [
        ['En esta frase se habla de una niña curiosa. ¿Quién es?'],
        ['Antes de la coma está el grupo «la hija del carnicero».', { luz: [0, 1] }],
        ['«Una niña» es mujer: habla de la hija, no del carnicero.', { luz: [0, 2] }],
        ['El género, él o ella, y el número ayudan a atar el dato.', { luz: [2] }],
        ['Si dijera «un hombre amable», hablaría del carnicero.', { luz: [1] }],
      ], 'El dato describe al grupo de antes; el género y el número dicen a quién.'),
      frase('Cuando el dato empieza con **que**, esa palabra ocupa el lugar del nombre anterior.', [['El árbol,', 'que perdió las hojas,', 'parece dormido.'], ['Las cartas,', 'que llegaron tarde,', 'siguen cerradas.']], [
        ['En la primera, «que» es el árbol: el árbol perdió las hojas.', { luz: [0, 1] }],
        ['En la segunda, «que» son las cartas: ellas llegaron tarde.', { luz: [3, 4] }],
        ['El verbo ayuda: «perdió» habla de uno y «llegaron», de varias.', { luz: [1, 4] }],
        ['Cambia «que» por el nombre y el dato se entiende solo.'],
        ['Así no le cuelgas el dato a quien no es.'],
      ], '«Que» repite al nombre de antes: cámbialo por el nombre para comprobar.'),
      toca('Subraya **de quién** habla el dato «cansado de tanto remar».', [['Las turistas miraban', 'a un pescador,', 'cansado de tanto remar,', 'desde el muelle.']], [1],
        'El dato habla de uno solo y en masculino: busca quién coincide, justo antes de la coma.', 'Va pegado a «un pescador» y concuerda con él.')],

    ['Idea principal y lo añadido',
      frase('En una frase larga hay una **idea principal** y pedazos que la acompañan: cuándo, cómo o por qué.', [['Cuando suena el timbre,', 'los estudiantes salen', 'corriendo', 'porque tienen hambre.']], [
        ['La idea principal es la que podría quedarse sola.'],
        ['«Los estudiantes salen» se entiende por sí misma.', { luz: [1], sello: { 1: 'principal' } }],
        ['«Cuando suena el timbre» dice cuándo; solo, deja la frase colgando.', { luz: [0], sello: { 0: 'cuándo' } }],
        ['«Porque tienen hambre» da la razón; tampoco va solo.', { luz: [3], sello: { 3: 'por qué' } }],
        ['«Corriendo» cuenta cómo salen.', { luz: [2], sello: { 2: 'cómo' } }],
      ], 'La idea principal se entiende sola; lo demás dice cuándo, cómo o por qué.'),
      frase('Hay palabras que **avisan** que un pedazo depende de otro: cuando, porque, aunque, si, mientras.', [['Aunque hacía frío,', 'salimos a caminar.'], ['Mientras hierve la leche,', 'mi papá lee.'], ['Si llueve,', 'cancelan el paseo.']], [
        ['«Aunque» anuncia una dificultad que no impide lo principal.', { luz: [0] }],
        ['Lo principal ahí es «salimos a caminar».', { luz: [1] }],
        ['«Mientras» dice que pasa a la vez; lo principal: mi papá lee.', { luz: [2, 3] }],
        ['«Si» pone una condición; lo principal: cancelan el paseo.', { luz: [4, 5] }],
        ['Cuando veas esas palabras, busca la otra parte: ahí está el centro.'],
      ], 'Tras «aunque», «cuando», «si» o «porque» hay un pedazo que depende de otro.'),
      toca('Subraya la **idea principal** de cada oración.', [['Porque olvidó la llave,', 'Nora llamó a su vecino.'], ['El mercado cierra temprano', 'cuando hay feria.'], ['Aunque estaba lejos,', 'el faro se veía.']], [1, 2, 5],
        'Busca en cada oración el pedazo que no empieza con «porque», «cuando» ni «aunque» y se entiende solo.', 'Nora llamó, el mercado cierra y el faro se veía.')],

    ['Paso a paso: el esqueleto',
      frase('Hagamos el **esqueleto** de una frase larga: quitar de a uno lo que acompaña hasta ver el hueso.', [['Al amanecer,', 'el viejo pescador,', 'que no había dormido,', 'recogió la red', 'con cuidado.']], [
        ['Primero se ubican los verbos: «había dormido» y «recogió».', { luz: [2, 3] }],
        ['Plegamos «al amanecer», que solo dice cuándo.', { tacha: [0] }],
        ['Plegamos el inciso «que no había dormido», que aclara cómo estaba.', { tacha: [2] }],
        ['Plegamos «con cuidado», que dice de qué manera.', { tacha: [4] }],
        ['Queda el hueso: el viejo pescador recogió la red.', { luz: [1, 3] }],
        ['Entendido el hueso, los detalles vuelven y ya no confunden.', { limpia: true }],
      ], 'Primero el esqueleto (quién y qué hizo); después, los detalles.'),
      frase('Si aparece **pero**, la frase tiene dos huesos: lo que se esperaba y lo que pasó al final.', [['La torre de cartas', 'tembló con el viento,', 'pero', 'no se cayó.']], [
        ['El primer hueso es que la torre tembló.', { luz: [0, 1] }],
        ['«Pero» anuncia un giro: viene algo contrario a lo esperado.', { luz: [2], sello: { 2: 'giro' } }],
        ['El segundo hueso: no se cayó.', { luz: [3] }],
        ['Los dos importan, y lo que sigue al «pero» suele pesar más.'],
        ['El sujeto de «no se cayó» está callado: sigue siendo la torre.', { luz: [0] }],
      ], 'Con «pero» hay dos ideas, y la segunda voltea lo que se esperaba.'),
      toca('**Tacha** todo lo que acompaña y deja el hueso: quién y qué hizo.', [['Esa noche,', 'la enfermera,', 'que hacía turno doble,', 'cerró la puerta', 'sin hacer ruido.']], [0, 2, 4],
        'Quita lo que dice cuándo, de qué manera o aclara con «que»: deben quedar la persona y su acción.', 'El hueso: la enfermera cerró la puerta.', 'tacha')],

    ['Errores comunes',
      frase('Un error muy común: creer que **cada coma** cierra una idea. La coma solo hace una pausa.', [['Rosa,', 'la modista del segundo piso,', 'cose de noche.']], [
        ['Alguien podría ver tres ideas porque ve tres pedazos.'],
        ['Pero hay un solo verbo: «cose».', { luz: [2] }],
        ['«La modista del segundo piso» solo dice quién es Rosa.', { luz: [1] }],
        ['Es una sola idea: Rosa cose de noche.', { luz: [0, 2] }],
        ['Las comas encierran el dato; no parten la frase en dos.'],
      ], 'Una coma no cierra la idea: eso lo hace el punto.'),
      frase('Otro error: tomar **lo primero** que se lee como lo principal. A veces lo principal llega al final.', [['Después de dos horas de fila,', 'con los pies cansados,', 'compramos las boletas.']], [
        ['La frase empieza con un largo rato en la fila.', { luz: [0] }],
        ['Sigue contando cómo estaban los pies.', { luz: [1] }],
        ['Ninguna de esas dos partes dice qué se hizo.', { luz: [0, 1] }],
        ['Lo principal viene al final: compramos las boletas.', { luz: [2], sello: { 2: 'principal' } }],
        ['Lee hasta el punto antes de decidir de qué trata la frase.'],
      ], 'Lo principal puede venir al final: lee hasta el punto.'),
      toca('Subraya **lo principal** de esta frase.', [['Entre risas y empujones,', 'mientras sonaba la campana,', 'los niños formaron la fila.']], [2],
        'Busca el pedazo que se entiende solo y dice quién hizo algo; los otros solo ambientan.', 'Lo principal: los niños formaron la fila.')],

    ['Paso a paso: armar la frase larga',
      frase('Una frase larga es como un **tren**: la primera pieza abre, las comas enganchan y el punto cierra.', [['Cuando bajó la niebla,', 'los excursionistas,', 'que iban sin linterna,', 'se sentaron a esperar.']], [
        ['El vagón con mayúscula va primero: abre diciendo cuándo.', { luz: [0], sello: { 0: 'abre' } }],
        ['Luego se dice quiénes: los excursionistas, seguidos de coma.', { luz: [1] }],
        ['El vagón con «que» se engancha al nombre que describe.', { luz: [2] }],
        ['Después llega lo principal: qué hicieron.', { luz: [3] }],
        ['El punto marca el último vagón: después no cabe nada.', { luz: [3], sello: { 3: 'cierra' } }],
      ], 'La mayúscula abre, «que» se pega a su nombre y el punto cierra.'),
      frase('Si mueves el vagón con **que**, el dato pasa a describir a otro y la historia cambia.', [['El perro,', 'que traía un collar rojo,', 'siguió al ladrón.'], ['El perro siguió al ladrón,', 'que traía un collar rojo.']], [
        ['En la primera, el collar rojo lo lleva el perro.', { luz: [0, 1] }],
        ['En la segunda, el mismo vagón va detrás de «ladrón».', { luz: [3, 4] }],
        ['Ahora el collar rojo lo lleva el ladrón.', { luz: [4], nota: { 1: 'cambió el dueño' } }],
        ['Mismas palabras, otro enganche, otra historia.'],
        ['El puesto del dato importa tanto como sus palabras.'],
      ], 'El dato se pega al nombre de antes: si lo mueves, cambia a quién describe.'),
      margen('Pon al margen **quién** usa gorra en cada oración.', ['El vigilante, que usaba gorra, saludó al cartero.', 'El vigilante saludó al cartero, que usaba gorra.'], ['el cartero', 'el vigilante'], [1, 0],
        'Mira qué nombre está justo antes del dato que empieza con «que» en cada oración.', 'En la primera usa gorra el vigilante; en la segunda, el cartero.')],

    ['Ahora sí, un problema',
      toca('Subraya los **dos** pedazos que forman el hueso de la frase: quiénes y qué lograron.', [['Tras la granizada,', 'las hermanas Ruiz,', 'que apenas dormían,', 'salvaron la cosecha', 'aunque perdieron las flores.']], [1, 3],
        'Pliega lo que dice cuándo, el dato con «que» y lo que empieza con «aunque».', 'Las hermanas Ruiz salvaron la cosecha: ese es el hueso.')],
  ], 'Para no perderte en una frase larga: corta donde termina cada idea, pliega lo añadido y busca quién hace qué.');

  // ------------------------------------------------------------------------------- pu-os-3 Palabras que voltean la frase
  xpLec('pu-os-3', [
    ['Desde cero: afirmar y negar',
      frase('Empecemos desde cero. Una frase puede **afirmar** que algo pasa o **negar** que pase.', [['La carta llegó.'], ['La carta no llegó.'], ['El museo abre.'], ['El museo no abre.']], [
        ['Afirmar es decir que algo sí es o sí pasa.', { luz: [0] }],
        ['Negar es decir que no: basta poner «no» antes del verbo.', { luz: [1], sello: { 1: 'niega' } }],
        ['«El museo abre» afirma: se puede entrar.', { luz: [2] }],
        ['«El museo no abre» niega: no se puede entrar.', { luz: [3], sello: { 3: 'niega' } }],
        ['Una palabra de dos letras cambia por completo lo que se cuenta.'],
      ], 'Afirmar dice que sí; negar dice que no. El «no» suele ir antes del verbo.'),
      dibujo('Mira una **semana**: cada casilla dice si el museo abre ese día.', semana, { on: '1111111', s: '' }, 130, [
        ['Si decimos «el museo abre», quedan encendidos los siete días.', { on: '1111111', s: 'El museo abre.' }],
        ['«No abre los lunes» apaga solamente la casilla del lunes.', { on: '0111111', s: 'No abre los lunes.' }],
        ['«No abre lunes ni martes» apaga dos casillas.', { on: '0011111', s: 'No abre lunes ni martes.' }],
        ['«No abre», sin más palabras, apaga la semana entera.', { on: '0000000', s: 'El museo no abre.' }],
        ['Lee siempre hasta dónde llega el «no»: a todo o a unos días.', { on: '0111111', s: 'No abre los lunes.' }],
      ], 'Un «no» puede apagar todo o solo una parte: mira hasta dónde llega.'),
      toca('Subraya las **dos** frases que niegan algo.', [['Mi hermana vende flores.'], ['El gato no sube al techo.'], ['Hace calor.'], ['No hay clase mañana.']], [1, 3],
        'Busca en cada una la palabra que dice que algo no pasa o no existe.', 'Con «no», la frase dice que algo no ocurre o no existe.')],

    ['El «no» y su alcance',
      frase('El «no» voltea **lo que toca**. Pregunta siempre qué es exactamente lo que no pasó.', [['No llamó Sara.'], ['Sara no llamó.'], ['Sara llamó, pero no a su jefe.']], [
        ['«No llamó Sara» y «Sara no llamó» dicen que ella no llamó.', { luz: [0, 1] }],
        ['En la tercera sí hubo una llamada.', { luz: [2] }],
        ['Lo negado es solo «a su jefe»: llamó a otra persona.', { nota: { 2: 'negado: a su jefe' } }],
        ['Antes de decidir, pregunta qué es exactamente lo que se niega.'],
        ['Cuando el «no» va pegado a una parte, suele negar esa parte.', { luz: [2] }],
      ], 'Pregunta qué es lo negado: toda la acción o solo una parte.'),
      dibujo('Las **prohibiciones** son negaciones que cierran puertas. Mira esta.', puerta, { ab: 0, s: '', q: '' }, 196, [
        ['«Se permite entrar con mochila»: la puerta se abre.', { ab: 1, s: 'Se permite la mochila.', q: 'con mochila' }],
        ['«No se permite entrar con mochila»: la puerta se cierra.', { ab: 0, s: 'No se permite la mochila.' }],
        ['«Se entra sin mochila»: se abre para quien no la trae.', { ab: 1, s: 'Se entra sin mochila.', q: 'sin mochila' }],
        ['«Sin» también niega: quiere decir que algo falta.'],
        ['Parientes del «no»: «sin», «jamás» y «tampoco», que suma otra negación.', { s: 'sin · jamás · tampoco', q: '' }],
      ], '«No», «sin», «jamás» y «tampoco» niegan: cambian lo que se permite.'),
      toca('Subraya las **dos** frases que **prohíben** algo.', [['Se pueden tomar fotos.'], ['No se puede comer en la sala.'], ['Tampoco se puede correr.'], ['Está permitido sentarse.']], [1, 2],
        'Prohibir es decir que no se puede, con «no» o con una palabra que sume otra negación.', '«No se puede» y «tampoco se puede» cierran la puerta.')],

    ['Nunca, nadie, ninguno',
      frase('Algunas palabras niegan solas: **nunca** (ni una vez), **nadie** (ni una persona), **ninguno** (ni uno).', [['Nadie contestó.'], ['Nunca graniza ahí.'], ['Ningún asiento quedó libre.']], [
        ['«Nadie contestó»: de todas las personas, cero contestaron.', { luz: [0], sello: { 0: '0 personas' } }],
        ['«Nunca graniza ahí»: no pasa en ningún momento.', { luz: [1], sello: { 1: '0 veces' } }],
        ['«Ningún asiento quedó libre»: hay cero asientos libres.', { luz: [2], sello: { 2: '0 asientos' } }],
        ['Estas palabras no dejan ninguna excepción por su cuenta.'],
        ['Si la hay, el texto tiene que anunciarla con otra palabra.'],
      ], '«Nunca», «nadie» y «ninguno» significan cero: ni una vez, ni una persona.'),
      frase('Ojo: «**no vino nadie**» es **una sola** negación. En español se juntan para reforzar.', [['No vino nadie.'], ['Nadie vino.'], ['No tengo ninguna duda.'], ['No es nada fácil.']], [
        ['«No vino nadie» y «Nadie vino» dicen exactamente lo mismo.', { luz: [0, 1], sello: { 0: 'igual', 1: 'igual' } }],
        ['El «no» y el «nadie» no se anulan: empujan para el mismo lado.', { luz: [0] }],
        ['«No tengo ninguna duda» significa que tengo cero dudas.', { luz: [2] }],
        ['«No es nada fácil» significa que es difícil.', { luz: [3] }],
        ['«No» antes del verbo y «nadie», «ninguno» o «nada» después: una negación.'],
      ], '«No… nadie», «no… ninguno» o «no… nada» es una sola negación.'),
      toca('Subraya las **dos** frases que significan que **cero** personas llegaron.', [['No llegó nadie.'], ['Llegaron algunos.'], ['Nadie llegó.'], ['No llegaron todos.']], [0, 2],
        'Piensa cuántas personas pudieron llegar según cada frase; mira bien la que dice «todos».', '«No llegó nadie» y «Nadie llegó» son lo mismo.')],

    ['Todos, algunos, ninguno',
      dibujo('Para decir **cuántos** hay escalones: ninguno, algunos, la mayoría, todos.', cinco, { k: 0, s: '' }, 156, [
        ['Hay cinco personas. «Ninguna canta»: cero encendidas.', { k: 0, s: 'ninguna canta' }],
        ['«Algunas cantan»: al menos una, sin decir cuántas.', { k: 2, s: 'algunas cantan' }],
        ['«La mayoría canta»: más de la mitad.', { k: 4, s: 'la mayoría canta' }],
        ['«Todas cantan»: no falta ninguna.', { k: 5, s: 'todas cantan' }],
        ['Ahora negamos «todas»: «No todas cantan». Falta al menos una.', { k: 4, s: 'no todas cantan' }],
        ['También sería verdad si cantaran solo dos: no dice que ninguna.', { k: 2, s: 'no todas cantan' }],
      ], '«No todos» no significa «ninguno»: significa que falta al menos uno.'),
      frase('Un **tope** dice hasta dónde se puede llegar: «máximo», «no más de», «a lo sumo».', [['No más de tres libros.'], ['Máximo tres libros.'], ['Mínimo tres libros.'], ['Exactamente tres libros.']], [
        ['«No más de tres» deja llevar cero, uno, dos o tres.', { luz: [0] }],
        ['«Máximo tres» dice exactamente lo mismo.', { luz: [1], sello: { 0: 'igual', 1: 'igual' } }],
        ['«Mínimo tres» es al revés: tres o más.', { luz: [2], sello: { 2: 'otra cosa' } }],
        ['«Exactamente tres» no deja ni más ni menos.', { luz: [3] }],
        ['Al comparar dos reglas, mira si ponen techo, piso o número fijo.'],
      ], 'Máximo es un techo, mínimo es un piso y «exactamente», un número fijo.'),
      toca('«Máximo dos personas en el ascensor». Subraya las **dos** frases que dicen **lo mismo**.', [['No pueden subir más de dos.'], ['Deben subir dos justas.'], ['A lo sumo suben dos.'], ['Suben dos o más.']], [0, 2],
        'Busca las que ponen un techo en dos sin obligar a llegar hasta él.', 'El máximo es un techo: se puede subir con menos, nunca con más.')],

    ['«Solo»: lo único',
      dibujo('«**Solo**» dice que algo es **lo único**. Cambia según delante de qué lo pongas.', unico, { f: '', s: '' }, 150, [
        ['Partimos de una frase sin límites: «Pablo regala flores».', { f: '', s: 'Pablo regala flores.' }],
        ['«Solo Pablo regala flores»: nadie más lo hace.', { f: 'q', s: 'Solo Pablo regala flores.' }],
        ['«Pablo solo regala flores»: con ellas no hace otra cosa.', { f: 'a', s: 'Pablo solo regala flores.' }],
        ['«Pablo regala solo flores»: no regala nada distinto.', { f: 'c', s: 'Pablo regala solo flores.' }],
        ['La misma palabra cuenta tres historias distintas.', { f: '', s: '¿Delante de qué va «solo»?' }],
      ], '«Solo» limita, por lo general, lo que tiene justo delante.'),
      frase('Delante del verbo, «solo» a veces **se entiende de dos maneras**: el contexto decide.', [['Mi tío solo come arroz.'], ['Mi tío come solo arroz.'], ['Mi tío come solo.']], [
        ['La primera puede querer decir que no come nada distinto del arroz.', { luz: [0] }],
        ['La segunda lo dice sin duda: la palabra va pegada a «arroz».', { luz: [1], sello: { 1: 'clara' } }],
        ['«Come solo», al final, cambia de sentido: come sin compañía.', { luz: [2], sello: { 2: 'sin nadie' } }],
        ['Quien escribe con cuidado pega «solo» a lo que quiere limitar.'],
        ['«Únicamente» y «solamente» significan lo mismo que «solo» limitador.'],
      ], '«Solo» pegado a una palabra la limita; al final puede ser «sin compañía».'),
      toca('Subraya la frase que dice que **ninguna otra persona** tiene la receta.', [['Mi abuela tiene solo la receta.'], ['Solo mi abuela tiene la receta.'], ['Mi abuela solo tiene la receta.']], [1],
        'Lo único debe ser la persona: la palabra tiene que ir pegada delante de ella.', '«Solo mi abuela» limita quién la tiene.')],

    ['«Salvo» y «excepto»',
      dibujo('«**Salvo**» y «**excepto**» sacan un caso de una regla general: todo, menos eso.', semana, { on: '1111111', s: '' }, 130, [
        ['«El museo abre todos los días»: siete casillas encendidas.', { on: '1111111', s: 'Abre todos los días.' }],
        ['Si agregamos «salvo los lunes», se apaga solo el lunes.', { on: '0111111', s: 'Salvo los lunes.' }],
        ['Con «excepto el fin de semana» se apagan sábado y domingo.', { on: '1111100', s: 'Excepto el fin de semana.' }],
        ['«Menos» y «a excepción de» quieren decir lo mismo.', { on: '1111100', s: 'menos · a excepción de' }],
        ['La regla general sigue valiendo para todo lo que no se sacó.', { on: '1101111', s: 'Salvo los miércoles.' }],
      ], '«Salvo» y «excepto» apagan un caso; el resto de la regla sigue igual.'),
      frase('La excepción puede ir **antes** o **después**. Búscala siempre antes de responder.', [['Salvo los jueves,', 'hay ensayo del coro.'], ['Todos entregaron la tarea,', 'menos Iván.']], [
        ['La primera frase empieza por la excepción: los jueves.', { luz: [0] }],
        ['Los demás días sí hay ensayo del coro.', { luz: [1] }],
        ['En la segunda, la excepción llega al final.', { luz: [3] }],
        ['«Todos… menos Iván» significa que Iván no la entregó.', { nota: { 1: 'Iván: no' } }],
        ['Si lees solo el comienzo, creerás que no faltó nadie.', { luz: [2] }],
      ], 'La excepción puede ir al principio o al final: lee la regla completa.'),
      toca('«La piscina abre todo el año, excepto en enero». Subraya los días en que está **abierta**.', [['Un lunes de julio.'], ['Un lunes de enero.'], ['Un sábado de diciembre.']], [0, 2],
        'La regla deja por fuera un solo mes: revisa el mes de cada día, no el día de la semana.', 'Solo enero queda fuera de la regla.')],

    ['«A menos que»: la condición',
      dibujo('«**A menos que**» abre una salida en una prohibición: dice la **condición** que la cambia.', puerta, { ab: 0, s: '', q: '' }, 196, [
        ['«No se entra al laboratorio»: la puerta está cerrada.', { ab: 0, s: 'No se entra.' }],
        ['«…a menos que lleves bata»: existe una forma de abrirla.', { s: 'A menos que lleves bata.', q: '¿tienes bata?' }],
        ['Si llevas bata, la puerta se abre.', { ab: 1, q: 'con bata' }],
        ['Sin bata sigue cerrada, porque la condición no se cumple.', { ab: 0, q: 'sin bata' }],
        ['Es como decir «solo entras si llevas bata».', { ab: 1, s: 'Solo entras con bata.', q: 'con bata' }],
      ], '«A menos que» da la condición con la que la prohibición deja de valer.'),
      frase('Aplica una norma con **tres preguntas**: ¿habla de este caso?, ¿se cumple la condición?, ¿qué pasa?', [['Nadie nada en el lago,', 'a menos que use chaleco.'], ['Leo, con chaleco.', 'Ada, sin chaleco.', 'Un pez.']], [
        ['La regla prohíbe a las personas nadar en el lago.', { luz: [0] }],
        ['La condición que abre la salida es usar chaleco.', { luz: [1] }],
        ['Leo cumple la condición: él sí puede nadar.', { luz: [2], sello: { 2: 'puede' } }],
        ['Ada no la cumple: ella no puede nadar.', { luz: [3], sello: { 3: 'no puede' } }],
        ['El pez no es una persona: la regla ni siquiera habla de él.', { luz: [4], sello: { 4: 'no aplica' } }],
      ], 'Aplica en orden: a quién le habla, qué condición pide y si se cumple.'),
      toca('«No se presta la moto, a menos que tengas licencia». Subraya a quienes **sí** se la pueden prestar.', [['Dora, que tiene licencia.'], ['Raúl, sin licencia.'], ['Inés, que estrena su licencia.']], [0, 2],
        'La única condición que abre la salida es tener la licencia: mira quién la tiene.', 'Quien cumple la condición queda fuera de la prohibición.')],

    ['Paso a paso: leer una norma completa',
      frase('Una norma puede juntar **regla, excepción y condición**. Léela por pedazos y en orden.', [['No se aceptan mascotas,', 'salvo los perros guía,', 'y solo con su arnés puesto.']], [
        ['La regla general es que no se aceptan mascotas.', { luz: [0], sello: { 0: 'regla' } }],
        ['La excepción deja entrar a los perros guía.', { luz: [1], sello: { 1: 'excepción' } }],
        ['La condición: únicamente si llevan puesto su arnés.', { luz: [2], sello: { 2: 'condición' } }],
        ['Un gato no entra, porque no es un perro guía.', { luz: [0, 1] }],
        ['Un perro guía sin arnés tampoco entra: falta la condición.', { luz: [2] }],
      ], 'Regla, excepción y condición: revisa las tres antes de decidir.'),
      frase('Las palabras que marcan **orden** también mandan: primero, después, solo si.', [['Primero se avisa.', 'Solo si vuelve a pasar,', 'se cobra una multa.']], [
        ['«Primero» dice qué ocurre al principio: un aviso.', { luz: [0] }],
        ['«Solo si» pone la condición para lo que viene.', { luz: [1] }],
        ['La multa llega únicamente cuando la falta se repite.', { luz: [2] }],
        ['Sería falso decir que se multa desde la primera vez.'],
        ['Respeta el orden y la condición, y no inventes castigos.'],
      ], '«Primero» y «solo si» marcan orden y condición: no se pueden borrar.'),
      toca('«No se atiende sin cita, salvo las urgencias». Subraya a quienes **sí** atienden.', [['Una persona con cita.'], ['Una urgencia sin cita.'], ['Alguien sin cita y sin urgencia.']], [0, 1],
        'La regla frena solo a quien no tiene cita y además no llega por una urgencia.', 'Con cita se atiende; la urgencia es la excepción.')],

    ['Dos negaciones que se cancelan',
      dibujo('Si una negación **niega otra negación**, se cancelan: como mover dos veces un interruptor.', interruptores, { a: 0, b: 0, s: '' }, 140, [
        ['Partimos de la afirmación «llueve»: queda un sí.', { s: 'Llueve.' }],
        ['Con un «no» decimos «no llueve»: queda un no.', { a: 1, s: 'No llueve.' }],
        ['Ponemos otra negación encima: «no es cierto que no llueva».', { b: 1, s: 'No es cierto que no llueva.' }],
        ['La segunda negación vuelve a voltear: otra vez queda un sí.'],
        ['La frase larga quiere decir lo mismo que «llueve».', { s: '= Llueve.' }],
      ], 'Dos negaciones, una encima de la otra, se cancelan: queda la afirmación.'),
      frase('Hay negaciones escondidas en expresiones: «**es falso que**» o «**no es verdad que**».', [['Es falso que no estudie.'], ['No es verdad que nunca llame.'], ['No vino nadie.']], [
        ['«Es falso que» niega todo lo que viene después.', { luz: [0] }],
        ['Adentro hay un «no»: las dos se cancelan, así que sí estudia.', { nota: { 0: 'sí estudia' } }],
        ['«No es verdad que nunca llame» niega el «nunca»: alguna vez llama.', { luz: [1], nota: { 1: 'sí llama' } }],
        ['La tercera es distinta: «no… nadie» sigue siendo una sola negación.', { luz: [2] }],
        ['La clave es que una expresión niegue una frase que ya venía negada.'],
      ], 'Si «no es verdad que» envuelve una frase negada, el resultado es afirmativo.'),
      toca('Subraya la frase que quiere decir que **sí hay pan**.', [['No hay nada de pan.'], ['No es cierto que no haya pan.'], ['Es falso que haya pan.']], [1],
        'Cuenta las negaciones que se envuelven una a otra: cuando son dos, queda la afirmación.', '«No es cierto que no haya» es lo mismo que «sí hay».')],

    ['Paso a paso: paráfrasis fieles',
      frase('**Parafrasear** es decir lo mismo con otras palabras. Para ser fiel no se cambia cuántos ni cuándo.', [['Casi todos los vecinos votaron.'], ['La gran mayoría de los vecinos votó.'], ['Todos los vecinos votaron.']], [
        ['La frase original dice «casi todos»: faltaron pocos.', { luz: [0] }],
        ['«La gran mayoría» conserva la idea: muchos, pero no todos.', { luz: [1], sello: { 1: 'fiel' } }],
        ['«Todos» cambia la cantidad: ya no dice lo mismo.', { luz: [2], sello: { 2: 'infiel' } }],
        ['Un trozo pequeño basta para volver falso un resumen entero.'],
        ['Revisa las palabras que niegan, miden, excluyen o condicionan.'],
      ], 'Una paráfrasis fiel respeta cantidades, tiempos, negaciones y excepciones.'),
      frase('Para cazar trampas, compara el resumen con el original **trozo por trozo**.', [['El teatro cobra la entrada,', 'salvo a los abuelos.'], ['El teatro cobra la entrada,', 'incluso a los abuelos.']], [
        ['El original dice que cobran, salvo a los abuelos.', { luz: [0, 1] }],
        ['El resumen repite el comienzo: ese trozo es fiel.', { luz: [2] }],
        ['Cambió «salvo» por «incluso» y ahora dice lo contrario.', { luz: [3], sello: { 3: 'trampa' } }],
        ['«Salvo» saca un caso de la regla; «incluso» lo mete.'],
        ['Con una sola de esas palabras, la regla queda al revés.'],
      ], '«Salvo» excluye e «incluso» incluye: confundirlas voltea la frase.'),
      toca('La frase original es «A veces el metro se atrasa». Subraya el **trozo falso** de este resumen.', [['El metro', 'siempre', 'se atrasa.']], [1],
        'Compara cada trozo con la frase original: uno de ellos cambia cada cuánto pasa.', '«A veces» no es «siempre»: la frecuencia se respeta.')],

    ['Errores comunes',
      frase('Antes del problema, **cuatro trampas** típicas. Míralas una por una.', [['«No todos» no es «ninguno».'], ['«No vino nadie» no es «vino alguien».'], ['«Salvo» no es «incluso».'], ['«Máximo» no es «obligatorio».']], [
        ['Primera trampa: «no todos» solo dice que falta alguno.', { luz: [0] }],
        ['Segunda: «no vino nadie» es una sola negación; no llegó ni una persona.', { luz: [1] }],
        ['Tercera: «salvo» saca un caso, mientras que «incluso» lo mete.', { luz: [2] }],
        ['Cuarta: un máximo es un tope, no la obligación de llegar a él.', { luz: [3] }],
        ['Cuando una opción te suene bien, revisa primero estas palabras.'],
      ], 'Las trampas viven en las palabras pequeñas: revísalas siempre.'),
      toca('«No todos aprobaron». Subraya la **única** frase que seguro es verdad.', [['Nadie aprobó.'], ['Al menos uno no aprobó.'], ['La mayoría perdió.']], [1],
        'Quédate con lo mínimo que la frase asegura, sin agregar cuántos fueron.', '«No todos» asegura que al menos uno no aprobó.')],

    ['Ahora sí, un problema',
      toca('«Los sábados nadie usa el horno, salvo la jefa, y solo si ya revisó el gas». Subraya el **único** caso permitido.', [['Un sábado, un aprendiz.'], ['Un sábado, la jefa sin revisar el gas.'], ['Un sábado, la jefa con el gas revisado.']], [2],
        'El caso debe pasar las tres partes: la regla, la excepción y la condición.', 'Solo la jefa, y solo con el gas revisado.')],
  ], 'Las palabras pequeñas mandan: mira qué niega cada «no», qué limita «solo», qué sacan «salvo» y «a menos que».');

  // ---------------------------------------------------------------------------------- los ejercicios, entre los conceptos
  xpDetalla('pu-os-1', {
    practica: {
      'Paso a paso: cazar el verbo': ['lupa-verbo'],
      'El sujeto: quién lo hace': ['quien-lo-hace'],
      'A quién le pasa': ['pinta-oracion'],
      'Cuando el orden se voltea': ['voltea-escena'],
      'Paso a paso: la prueba del plural': ['misma-escena'],
      'El sujeto callado': ['sujeto-margen'],
      'Paso a paso: seguir al sujeto callado': ['perilla-quien'],
      'Paso a paso: del dibujo a la frase': ['arma-dibujo'],
    },
  });
  xpDetalla('pu-os-2', {
    practica: {
      'El punto cierra la idea': ['corta-ideas'],
      'Paso a paso: contar ideas': ['cuenta-ideas'],
      'La coma cambia el sentido': ['mueve-coma'],
      'El dato añadido': ['pliega-incisos'],
      '¿De quién habla el dato?': ['dato-a-quien'],
      'Idea principal y lo añadido': ['pinta-esqueleto'],
      'Paso a paso: el esqueleto': ['esqueleto-largo'],
      'Paso a paso: armar la frase larga': ['arma-vagones'],
    },
  });
  xpDetalla('pu-os-3', {
    practica: {
      'Nunca, nadie, ninguno': ['interruptor-no'],
      'Todos, algunos, ninguno': ['dice-o-contrario'],
      '«Solo»: lo único': ['mueve-solo'],
      '«A menos que»: la condición': ['pinta-gente'],
      'Paso a paso: leer una norma completa': ['caso-regla'],
      'Dos negaciones que se cancelan': ['apaga-negaciones'],
      'Paso a paso: paráfrasis fieles': ['falsa-palabra'],
      'Errores comunes': ['ajusta-alcance'],
    },
  });
}
;
//#archivo js/explora-det-pu-tt.js
// Lecciones muy detalladas del mundo «pu-tt» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Preuniversitario · Tipos de texto y géneros, para quien casi no sabe nada: cada palabra se explica antes de usarse, cada capítulo
// termina en «tu turno» y los ejercicios van intercalados (`practica`). La escena es la hoja, el texto mismo.
{
  const P = lineas => lineas.map(t => [t]);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const toca = (texto, paras, meta, pista, idea, extra) => xpHaz('hoja', texto, { modo: 'toca', paras, meta, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', paras, meta, pista }, idea);
  // Cada línea recibe un rótulo en el margen; si sobran rótulos, no se usan.
  const margen = (texto, lineas, rotulos, meta, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'margen', paras: P(lineas), rotulos, meta, pista }, idea);

  // ------------------------------------------------------------------------------------------------------ pu-tt-1 Tipologías
  xpDetalla('pu-tt-1', {
    antes: [
      ['Desde cero: un texto hace algo',
        mira('Empecemos desde cero. Cuando alguien habla o escribe, **hace algo** con sus palabras. Míralo en cosas de todos los días.',
          { letras: ['A', 'B', 'C', 'D'], paras: P(['«Ayer se me quemó el arroz y salimos a comer.»', '«La olla es grande, plateada y tiene una sola oreja.»', '«El arroz crece de tamaño porque absorbe el agua.»', '«Préstame la olla, porque la mía se dañó.»']) }, [
            ['Un texto es un conjunto de palabras que le dicen algo a alguien.'],
            ['En A alguien cuenta algo que le pasó, como cuando se echa un chisme.', { luz: [0], nota: { 0: 'cuenta' } }],
            ['En B alguien muestra cómo es una cosa, como si te mandara una foto.', { luz: [1], nota: { 1: 'muestra' } }],
            ['En C alguien aclara por qué ocurre algo, como un profesor paciente.', { luz: [2], nota: { 2: 'aclara' } }],
            ['En D alguien quiere convencerte: pide algo y te da un motivo.', { luz: [3], nota: { 3: 'convence' } }],
            ['El propósito es el «para qué». Las cuatro oraciones tienen propósitos distintos.'],
            ['A esas cuatro maneras de escribir se les llama tipologías textuales: tipos de texto.'],
          ], 'El propósito es para qué se escribe: contar, mostrar, aclarar o convencer.'),
        margen('Cuatro frases sobre un perro. Pon al margen qué intenta quien las dice.',
          ['«¿Lo adoptamos? En la casa hay espacio de sobra.»', '«Tiene las orejas caídas y una mancha café en el lomo.»', '«Anoche se escapó y volvió con una media en la boca.»', '«Jadea porque así bota el calor del cuerpo.»'],
          ['cuenta', 'muestra', 'aclara', 'convence'], [3, 1, 0, 2],
          'Pregúntale a cada frase: ¿dice qué pasó, cómo es, por qué ocurre o quiere que aceptes algo?',
          'La misma mascota sirve para contar, mostrar, aclarar o convencer.')],
      ['Desde cero: las palabras que ayudan',
        mira('Antes de buscar pistas, conozcamos **cuatro palabras** que vas a oír mucho: verbo, tiempo, conector y párrafo.',
          { paras: P(['Julián pintó la puerta.', 'Julián pinta la puerta.', 'Julián pintó la puerta porque estaba vieja.', 'La puerta quedó verde. Ahora se ve desde la esquina.']) }, [
            ['El verbo es la palabra que dice lo que se hace o cómo se está: pintar.', { luz: [0], sello: { 0: 'verbo: pintó' } }],
            ['El tiempo del verbo dice cuándo. «Pintó» es pasado: ya ocurrió.', { luz: [0] }],
            ['«Pinta» es presente: pasa ahora o pasa siempre.', { luz: [1], sello: { 1: 'presente' } }],
            ['Un conector une dos ideas. «Porque» une un hecho con su causa.', { luz: [2], sello: { 2: 'conector' } }],
            ['La causa es aquello que hace que algo pase. Aquí: la puerta estaba vieja.', { luz: [2] }],
            ['Un párrafo es un grupo de oraciones seguidas. El cuarto renglón tiene dos oraciones.', { luz: [3], nota: { 3: 'párrafo' } }],
          ], 'El verbo dice la acción o el estado; su tiempo dice cuándo; un conector une ideas.'),
        toca('Subraya las **dos** oraciones cuyo verbo está en **pasado**.',
          P(['Marcela riega las matas.', 'El gato rompió un florero.', 'El jardín tiene tres materas.', 'Nosotros barrimos el patio la semana pasada.']), [1, 3],
          'Pregunta a cada oración: ¿esto ya terminó o está ocurriendo ahora? Fíjate también en las palabras de tiempo.',
          'El pasado habla de lo que ya ocurrió.')],
    ],
    luego: {
      'Cuatro maneras': [
        ['Paso a paso: contar o mostrar',
          mira('**Narrar** y **describir** se confunden. La clave: en una narración **pasa algo**; en una descripción el tiempo se queda quieto.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['El domingo, Teresa abrió el baúl y encontró una carta.', 'El baúl era ancho, oscuro y olía a madera guardada.', 'Primero la leyó en silencio; luego llamó a su hermano.', 'La carta es amarilla, tiene letra inclinada y un doblez roto.']) }, [
              ['Narrar es contar hechos: alguien hace algo en un momento, y la historia avanza.'],
              ['A narra: hay un día, una persona y dos acciones, abrir y encontrar.', { luz: [0], nota: { 0: 'narra' } }],
              ['B describe, aunque diga «era»: nada ocurre, solo sabemos cómo era el baúl.', { luz: [1], nota: { 1: 'describe' } }],
              ['Ojo: un verbo en pasado no basta para narrar. Mira si algo sucede.', { luz: [1] }],
              ['C narra: «primero» y «luego» ordenan lo que hizo Teresa esa vez.', { luz: [2], nota: { 2: 'narra' } }],
              ['D describe: color, letra y un doblez. Podrías dibujar la carta.', { luz: [3], nota: { 3: 'describe' } }],
              ['Prueba rápida: ¿puedo preguntar «¿y qué pasó después?»? Entonces es narración.'],
            ], 'Narrar: pasan hechos en el tiempo. Describir: se dice cómo es algo, aunque el verbo esté en pasado.'),
          toca('Subraya las **dos** oraciones que **describen**: podrías dibujarlas sin que pase nada.',
            P(['El bus frenó en la curva.', 'La estación era pequeña, con bancas azules.', 'Un vendedor corrió detrás de su sombrero.', 'El techo tiene tejas rotas y mucho musgo.']), [1, 3],
            'En las que buscas nadie hace nada: solo se ven formas, colores o tamaños.', 'Describir es pintar con palabras.')],
        ['Paso a paso: aclarar o defender',
          mira('**Explicar** y **argumentar** usan «porque». La diferencia está en lo que ese «porque» sostiene: un hecho o una **opinión**.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['El pan crece porque la levadura produce un gas.', 'Deberíamos comprar pan del barrio, porque así gana un vecino.', 'La ropa se seca porque el agua se evapora.', 'Es mejor tender la ropa afuera, porque se ahorra energía.']) }, [
              ['Explicar es decir cómo funciona algo o por qué ocurre, sin pedir nada.'],
              ['A explica: aclara por qué crece el pan. No es un gusto de quien escribe.', { luz: [0], nota: { 0: 'explica' } }],
              ['Argumentar es defender una postura, o sea, una opinión, y dar razones.', { luz: [1] }],
              ['B argumenta: pide hacer algo, «deberíamos», y da un motivo para convencerte.', { luz: [1], nota: { 1: 'argumenta' } }],
              ['C explica. «Evaporarse» es pasar de líquido a vapor, que sube al aire.', { luz: [2], nota: { 2: 'explica' } }],
              ['D argumenta: «es mejor» es un juicio. Alguien podría opinar lo contrario.', { luz: [3], nota: { 3: 'argumenta' } }],
              ['Truco: si tiene sentido responder «yo opino distinto», hay un argumento.'],
            ], 'Explica quien aclara un porqué; argumenta quien defiende una opinión que se puede discutir.'),
          toca('Subraya las **dos** oraciones que **argumentan**.',
            P(['El hielo flota porque, a igual tamaño, pesa menos que el agua.', 'Habría que apagar las luces al salir, porque no cuesta nada.', 'La sombra se alarga cuando el sol está bajo.', 'Es injusto cerrar la cancha, porque allí entrenan muchos niños.']), [1, 3],
            'Busca palabras que juzgan o piden. Las que solo dicen cómo funciona la naturaleza no cuentan.', 'Argumentar es pedir o juzgar y dar razones.')],
      ],
      'Las pistas': [
        ['Paso a paso: pintar según lo que hace',
          mira('Para clasificar una oración, hazle **cuatro preguntas** en orden. La primera que conteste que sí te da la respuesta.',
            { paras: P(['Para hacer yogur, primero se calienta la leche.', 'La finca queda en una loma fresca y llena de neblina.', 'Hace falta arreglar el corral antes de las lluvias.', 'Esa tarde nació un ternero.']) }, [
              ['Pregunta uno: ¿pide o juzga algo? Entonces argumenta.', { luz: [2], nota: { 2: 'argumenta' } }],
              ['«Hace falta» pide una acción, aunque no diga «porque».', { luz: [2] }],
              ['Pregunta dos: ¿dice los pasos o la causa de algo? Entonces explica.', { luz: [0], nota: { 0: 'explica' } }],
              ['«Para hacer yogur» enseña un procedimiento: una manera de hacer las cosas.', { luz: [0] }],
              ['Pregunta tres: ¿le pasó algo a alguien en un momento? Narra.', { luz: [3], nota: { 3: 'narra' } }],
              ['Pregunta cuatro: ¿solo dice cómo es algo o un lugar? Describe.', { luz: [1], nota: { 1: 'describe' } }],
              ['Ojo: «primero» sirve para explicar pasos y para narrar. Mira si alguien lo vivió una vez.'],
            ], 'Pregunta: ¿pide?, ¿dice pasos o causas?, ¿pasó algo?, ¿cómo es? Así sale la tipología.'),
          margen('Cuatro oraciones de una finca cafetera. Pon al margen lo que hace cada una.',
            ['Hace un año, una tormenta tumbó la cerca.', 'Los granos pierden agua porque el sol los calienta.', 'El cuarto de lavar el café es estrecho, blanco y brillante.', 'Es hora de que la finca compre un secador.'],
            ['pide o juzga', 'cómo es', 'le pasó algo', 'causa o paso'], [2, 3, 1, 0],
            'Haz las cuatro preguntas en orden a cada oración y quédate con la primera que responda que sí.',
            'Cada pregunta descubre una tipología distinta.')],
        ['Paso a paso: la huella en una palabra',
          mira('Una **pista** es la palabra o el trozo que delata la tipología. Se puede **señalar con el dedo** dentro de la oración.',
            { unidos: true, paras: [['**Anoche tembló** y todos salimos al andén.'], ['La fruta es ', '**rugosa, morada y dulce**', '.'], ['**Luego** la mezcla se deja enfriar.'], ['**Urge** poner un reductor de velocidad.']] }, [
              ['Cada oración tiene una huella en negrita. Veamos qué anuncia cada una.'],
              ['«Anoche tembló» dice cuándo y qué ocurrió: huella de un hecho pasado.', { luz: [0], nota: { 0: 'hecho: narra' } }],
              ['«Rugosa, morada y dulce» se toca, se ve y se saborea: huella de descripción.', { luz: [2], nota: { 1: 'sentidos: describe' } }],
              ['«Luego» avisa que antes hubo otro paso: huella de un proceso que se explica.', { luz: [4], nota: { 2: 'paso: explica' } }],
              ['Un proceso es una serie de pasos que llevan a un resultado.', { luz: [4] }],
              ['«Urge» significa que algo no da espera: está pidiendo. Huella de argumento.', { luz: [5], nota: { 3: 'pide: argumenta' } }],
              ['También piden: «conviene», «hay que», «hace falta», «es necesario» y «debería».'],
            ], 'La pista es la palabra que delata: un cuándo, una sensación, un paso o una petición.'),
          toca('Subraya el trozo que sirve de **huella de argumentación**.',
            [['Cada sábado ', 'llegan', ' camiones ', 'enormes y ruidosos', '; ', 'por eso es necesario', ' cambiar el horario de descarga.']], [5],
            'Busca el trozo con el que quien escribe pide algo, no el que cuenta ni el que muestra.',
            '«Es necesario» pide: es la huella de quien argumenta.', { unidos: true, quietos: [0, 2, 4, 6] })],
        ['Paso a paso: ordenar un proceso',
          mira('Cuando un texto **explica un proceso**, el orden importa. Mira cómo se recicla el papel, desordenado primero.',
            { letras: ['A', 'B', 'C', 'D', 'E'], paras: P(['La pulpa se extiende sobre una malla.', 'Se recoge el papel usado.', 'Las hojas nuevas se prensan y se secan.', 'El papel se mezcla con agua hasta volverse pulpa.', 'Se retiran ganchos, plásticos y otros estorbos.']) }, [
              ['Una pulpa es una masa blanda. Busquemos qué paso necesita a cuál.'],
              ['Nada se puede hacer sin papel: recoger, la B, va de primero.', { luz: [1], nota: { 1: '1' } }],
              ['Antes de mojarlo hay que limpiarlo de ganchos y plásticos: la E.', { luz: [4], nota: { 4: '2' } }],
              ['La pulpa solo aparece al mezclar con agua: la D es la tercera.', { luz: [3], nota: { 3: '3' } }],
              ['La A habla de «la pulpa» como algo conocido: tiene que ir después.', { luz: [0], nota: { 0: '4' } }],
              ['Solo hay «hojas nuevas» cuando la pulpa ya está extendida: la C cierra.', { luz: [2], nota: { 2: '5' } }],
              ['Truco: cada paso usa algo que dejó listo el paso anterior.'],
            ], 'Para ordenar, pregunta qué tiene que existir o estar hecho antes de cada paso.'),
          margen('Cómo germina un fríjol en un frasco. Pon a cada paso su número.',
            ['Al fríjol le sale una raíz.', 'Se moja un algodón y se mete en el frasco.', 'Sobre la raíz ya crecida se levanta un tallo con hojas.', 'Sobre el algodón húmedo se acuesta el fríjol seco.'],
            ['paso 1', 'paso 2', 'paso 3', 'paso 4'], [2, 0, 3, 1],
            'Para acostar el fríjol sobre algo húmedo, ¿qué tuvo que hacerse antes? ¿Y qué nace primero?',
            'Un proceso se explica en el orden en que cada paso se vuelve posible.')],
        ['Paso a paso: cambiar de tipología',
          mira('Con la misma cosa puedes **cambiar de tipología**. Solo cambias el verbo y lo que añades. Probemos con un andén.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['El andén es angosto y está lleno de huecos.', 'Una señora tropezó en el andén y perdió sus naranjas.', 'El andén se levanta porque las raíces lo empujan.', 'La junta tiene que reparar el andén, ya que por ahí pasan ancianos.']) }, [
              ['A describe: «es angosto» dice cómo está. No pide ni cuenta.', { luz: [0], nota: { 0: 'describe' } }],
              ['Si pones un verbo de acción pasada, «tropezó», ya estás narrando.', { luz: [1], nota: { 1: 'narra' } }],
              ['Si dices qué lo causa, «porque las raíces lo empujan», explicas.', { luz: [2], nota: { 2: 'explica' } }],
              ['Para argumentar se necesitan piezas. Primera: un verbo que pida, «tiene que reparar».', { luz: [3], sello: { 3: 'pide' } }],
              ['Segunda: un conector de razón. «Ya que» significa lo mismo que «porque».', { luz: [3] }],
              ['Tercera: una razón que de verdad apoye lo pedido: por ahí pasan ancianos.', { luz: [3] }],
              ['Un dato como «era lunes» no es razón: dice cuándo, no por qué.'],
            ], 'Argumentar pide tres piezas: un verbo que pide, un conector de razón y una razón que apoye.'),
          toca('La frase «La plaza es amplia» describe. Subraya la versión que **argumenta**.',
            P(['La plaza se llenó de gente el viernes.', 'Hay que sembrar árboles en la plaza, pues a mediodía no hay sombra.', 'La plaza se calienta porque el cemento guarda el sol.', 'La plaza es amplia, gris y silenciosa.']), [1],
            'Busca la única que pide una acción y además da el motivo para hacerla. «Pues» también da razones.',
            'Un verbo que pide, un conector y una razón: eso es argumentar.')],
      ],
      'Se mezclan': [
        ['Paso a paso: un oficio por párrafo',
          mira('En un texto largo cada párrafo cumple un **oficio**: una tarea. Mira este texto sobre el bus de una escuela rural.',
            { paras: P(['La escuela de la loma no puede quedarse sin bus.', 'De cada diez alumnos, siete viven a más de una hora a pie.', 'La ruta se sostiene porque la junta y el municipio pagan por mitades.', '«Antes llegaba rendida de tanto caminar», recuerda Yesenia.', 'El bus es pequeño, amarillo y de ventanas empañadas.']) }, [
              ['El primero defiende una postura: dice lo que no puede pasar.', { luz: [0], nota: { 0: 'defiende' } }],
              ['El segundo da estadísticas: cifras que sirven para comparar, siete de cada diez.', { luz: [1], nota: { 1: 'da cifras' } }],
              ['El tercero dice por qué la ruta funciona. Explica.', { luz: [2], nota: { 2: 'explica' } }],
              ['El cuarto deja hablar a una testigo, alguien que lo vivió. Las comillas lo marcan.', { luz: [3], nota: { 3: 'da voz a testigo' } }],
              ['El quinto muestra cómo es el bus. Describe.', { luz: [4], nota: { 4: 'describe' } }],
              ['Otros oficios comunes son narrar un hecho y advertir, o sea, avisar de un riesgo.'],
              ['Regla: marca solo lo que de verdad está. Sin cifras, no hay estadísticas.'],
            ], 'Pregunta qué hace cada párrafo: defender, dar cifras, explicar, citar, describir, narrar o advertir.'),
          margen('Tres párrafos sobre una escuela de danza. Pon el oficio de cada uno. Sobran dos.',
            ['«Mi hijo era tímido y ahora no hay quien lo siente», dice una madre.', 'El municipio no puede dejarla sin salón: allí aprenden ochenta niños.', 'La escuela nació cuando dos vecinas empezaron a ensayar en un garaje.'],
            ['presenta cifras para comparar', 'da voz a un testigo', 'narra un origen', 'defiende una postura', 'describe un lugar'], [1, 3, 2],
            'Mira las comillas, las palabras que piden y los verbos que cuentan cómo empezó algo. Un solo número no es una comparación.',
            'Cada párrafo aporta una tarea distinta al mismo texto.')],
        ['Paso a paso: hallar la oración que pide',
          mira('Un párrafo puede **informar** casi todo el tiempo y **pedir** en una sola oración. Esa es la que defiende la postura.',
            { paras: [['Anoche volvió a fallar la luz en toda la cuadra.', 'La empresa tiene que cambiar esos cables este mismo mes.', 'Los cables llevan quince años sin renovarse.', 'Con otro corte, varias neveras podrían dañarse.']] }, [
              ['Una tesis, o postura, es lo que el autor defiende. Busquémosla sin afán.'],
              ['La primera cuenta lo que pasó anoche. Informa, pero no pide.', { luz: [0], sello: { 0: 'cuenta' } }],
              ['La segunda pide: «tiene que cambiar». Ahí está la postura.', { luz: [1], sello: { 1: 'pide' } }],
              ['La tercera da un dato sobre los cables. Sirve de apoyo.', { luz: [2], sello: { 2: 'informa' } }],
              ['La cuarta advierte: dice lo que podría pasar. Asusta, pero no es la petición.', { luz: [3], sello: { 3: 'advierte' } }],
              ['El hecho, el dato y el riesgo respaldan lo que se pide.', { luz: [0, 2, 3] }],
              ['La postura puede ir al comienzo, en la mitad o al final: búscala por lo que hace.'],
            ], 'Contar, informar y advertir respaldan; la postura es la oración que pide.'),
          toca('Subraya la oración donde quien escribe **defiende su postura**.',
            [['El comedor escolar atiende en un solo turno.', 'La fila llega hasta el patio.', 'Conviene abrir un segundo turno para que nadie coma de pie.', 'Si no, algunos preferirán saltarse el almuerzo.']], [2],
            'No siempre va en el mismo puesto. Búscala por la palabra que propone hacer algo.',
            '«Conviene» propone una acción: esa es la postura.')],
        ['Paso a paso: del todo o de una parte',
          mira('El **propósito de todo** el texto es como un paraguas: bajo él caben todos los párrafos. Lo demás es de **una parte**.',
            { letras: ['1', '2', '3', 'a', 'b'], paras: P(['Las rejas del colegio amanecen cubiertas de un polvo rojizo.', 'Es óxido: se forma cuando el hierro se junta con el agua y el aire.', 'El celador cuenta que las pintó para que la humedad no las toque.', '«Explicar por qué se oxidan las rejas y cómo se evita».', '«Contar qué hizo el celador».']) }, [
              ['Arriba hay un texto de tres párrafos; abajo, dos propósitos posibles, a y b.', { luz: [3, 4] }],
              ['Probemos «a» con el párrafo 1: presenta el problema de las rejas. Cabe.', { luz: [0, 3] }],
              ['El párrafo 2 dice por qué se oxidan, y el 3 cómo evitarlo. Caben.', { luz: [1, 2, 3] }],
              ['«a» cubre los tres: es el propósito de todo el texto.', { luz: [3], nota: { 3: 'de todo' } }],
              ['«b» solo cabe en el párrafo 3. Es de una parte.', { luz: [2, 4], nota: { 4: 'de una parte' } }],
              ['Que algo sea cierto no lo vuelve el propósito. Debe cubrirlo todo.'],
            ], 'Cuenta en cuántos párrafos cabe cada propósito: el de todo el texto los cubre.'),
          toca('Un texto cuenta la niñez de un ciclista, su primera carrera y su retiro. Subraya su propósito **general**.',
            P(['Contar cómo fue su primera carrera.', 'Decir de qué color era su uniforme.', 'Recorrer la vida deportiva de ese ciclista.', 'Mostrar el barrio de su niñez.']), [2],
            'El general debe abarcar la niñez, la carrera y el retiro al mismo tiempo.',
            'El propósito general recoge todas las partes.')],
        ['Paso a paso: lo que se puede quitar',
          mira('Para saber lo esencial, **quita** una oración y pregunta: ¿todavía se entiende de qué va el texto? Probemos.',
            { letras: ['A', 'B', 'C', 'D', 'E', 'F'], paras: P(['La caneca de mi cocina es azul.', 'Los restos de verduras se pueden volver abono.', 'Primero se mezclan con hojas secas.', 'Unos seres diminutos los van descomponiendo.', 'Mi hermano le puso apodo a la caneca.', 'A los pocos meses queda tierra rica para las matas.']) }, [
              ['Esencial es lo que, si falta, deja un hueco en la idea del texto.'],
              ['A es un adorno: con caneca de otro color, el abono sale igual.', { luz: [0], tacha: [0] }],
              ['B dice de qué trata todo. Sin ella quedamos perdidos. Se queda.', { luz: [1], nota: { 1: 'el tema' } }],
              ['C y D dicen qué se hace y qué produce el cambio. Se quedan.', { luz: [2, 3], nota: { 2: 'el paso', 3: 'la causa' } }],
              ['E hace sonreír, pero nadie la echaría de menos. Fuera.', { luz: [4], tacha: [4] }],
              ['F cuenta en qué termina el proceso. Se queda.', { luz: [5], nota: { 5: 'el resultado' } }],
              ['En una historia que pide algo, cuida el antes, el cambio, el riesgo y la postura.'],
            ], 'Sobra lo que solo adorna; se queda lo que, al faltar, deja un hueco.'),
          tacha('**Tacha** las **dos** oraciones que sobran para entender por qué se empaña un espejo.',
            P(['El vapor de la ducha llega hasta el espejo frío.', 'El espejo tiene un marco de madera.', 'Al tocar el vidrio, el vapor se vuelve gotitas.', 'Por eso la imagen se ve borrosa.', 'La toalla cuelga de un gancho.']), [1, 4],
            'Quita cada oración y mira si la explicación queda coja. Las que buscas son detalles de objetos.',
            'Los detalles adornan; las causas y el resultado sostienen.')],
        ['Errores comunes con las tipologías',
          mira('Estas cuatro ideas suenan bien y **hacen fallar**. Vamos a tacharlas una por una.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Si dice porque, argumenta».', '«Si el verbo está en pasado, narra».', '«Manda la tipología que ocupa más renglones».', '«Un texto solo puede tener una tipología».']) }, [
              ['A es falsa: «porque» también explica causas, sin defender opiniones.', { luz: [0], tacha: [0] }],
              ['B es falsa: «la torre era alta» está en pasado y describe.', { luz: [1], tacha: [1] }],
              ['C es falsa: manda la que organiza todo, la que da el para qué.', { luz: [2], tacha: [2] }],
              ['Un texto puede narrar muchísimo solo para convencerte al final.', { luz: [2] }],
              ['D es falsa: casi todos los textos largos mezclan varias.', { luz: [3], tacha: [3] }],
              ['Regla segura: mira qué hace la oración, y para qué sirve en el texto.'],
            ], 'Ni «porque», ni el pasado, ni el tamaño deciden solos: mira qué hace cada parte y para qué.'),
          toca('Subraya las **dos** frases de alguien que clasifica bien.',
            P(['«Miro qué hace la oración y no solo una palabra».', '«Como es la parte más larga, esa manda».', '«Pregunto para qué está cada parte dentro del texto».', '«Vi un porque, así que no leo más».']), [0, 2],
            'Un buen lector no decide por el tamaño ni por una sola palabra.',
            'Se clasifica por lo que se hace y para qué.')],
      ],
    },
    practica: {
      'Paso a paso: pintar según lo que hace': ['pinta-tipos'],
      'Paso a paso: la huella en una palabra': ['pista-tipo'],
      'Paso a paso: ordenar un proceso': ['pasos-del-proceso'],
      'Paso a paso: cambiar de tipología': ['cambia-tipo'],
      'Paso a paso: un oficio por párrafo': ['mapa-margen'],
      'Paso a paso: hallar la oración que pide': ['subraya-tesis'],
      'Paso a paso: del todo o de una parte': ['todo-o-parte'],
      'Paso a paso: lo que se puede quitar': ['tacha-resumen'],
    },
    cierre: 'Narrar cuenta, describir muestra, explicar aclara y argumentar defiende: mira cuál organiza todo el texto.',
  });

  // ------------------------------------------------------------------------------------------------- pu-tt-2 Géneros
  xpDetalla('pu-tt-2', {
    antes: [
      ['Desde cero: qué es un género',
        mira('Empecemos desde cero. En música hay salsa o vallenato. Con los textos pasa igual: hay clases, llamadas **géneros**.',
          { letras: ['A', 'B', 'C'], paras: P(['Una receta: ingredientes y pasos.', 'Una noticia: qué pasó, dónde y cuándo.', 'Una carta: saludo, mensaje y despedida.']) }, [
            ['Un género es una clase de texto que reconoces por su forma y su propósito.'],
            ['La forma es cómo se ve: listas, párrafos, preguntas, saludos.', { luz: [0, 1, 2] }],
            ['El propósito es el para qué: la receta enseña a preparar algo.', { luz: [0], nota: { 0: 'enseña' } }],
            ['La noticia informa de un hecho reciente.', { luz: [1], nota: { 1: 'informa' } }],
            ['La carta le habla a una persona concreta.', { luz: [2], nota: { 2: 'comunica' } }],
            ['Cuando sabes el género, ya adivinas qué vas a encontrar adentro.'],
          ], 'El género es la clase de texto: se reconoce por su forma y por para qué se escribió.'),
        margen('Pon al margen qué clase de texto es cada uno. Sobra un rótulo.',
          ['«Querida tía: te escribo para contarte que ya llegué».', '«Dos huevos y harina. Bata durante tres minutos».', '«Anoche un apagón dejó sin luz a cuatro barrios».'],
          ['receta', 'noticia', 'carta', 'poema'], [2, 0, 1],
          'Mira a quién le habla cada texto y qué quiere lograr.',
          'Una sola frase ya deja ver la forma y el propósito.')],
      ['Desde cero: quién habla en un texto',
        mira('Para reconocer géneros hay que oír **quién habla**. La gramática lo llama **persona**: yo, tú o él.',
          { paras: P(['Yo crié gallinas durante años.', 'Usted, señor alcalde, no ha respondido.', 'Ella crió gallinas durante años.', 'Mi finca fue mi escuela.']) }, [
            ['Primera persona: quien habla dice «yo», «mi», «nosotros». Cuenta lo propio.', { luz: [0], nota: { 0: 'primera persona' } }],
            ['Segunda persona: se le habla a alguien, «tú» o «usted».', { luz: [1], nota: { 1: 'segunda persona' } }],
            ['Tercera persona: se habla de otro, «él», «ella», «ellos».', { luz: [2], nota: { 2: 'tercera persona' } }],
            ['El verbo, la palabra de la acción, también avisa: «crié» soy yo; «crió» es otra persona.', { luz: [0, 2] }],
            ['A veces no aparece «yo», pero «mi finca» delata la primera persona.', { luz: [3], nota: { 3: 'primera persona' } }],
            ['Autor es quien escribe el texto. No siempre habla de sí mismo.'],
          ], '«Yo» y «mi» son primera persona; «tú» y «usted», segunda; «él» y «ella», tercera.'),
        toca('Subraya las **dos** oraciones en **primera persona**.',
          P(['Don Ramiro vende flores.', 'Vendí mi primer ramo a los doce.', 'Ustedes deberían visitar el vivero.', 'En mi puesto nunca faltan claveles.']), [1, 3],
          'Busca las que hablan de lo propio: un verbo que hizo quien habla o una palabra como «mi».',
          'La primera persona habla de sí misma.')],
    ],
    luego: {
      'Quién habla y para qué': [
        ['Paso a paso: una frase delata el género',
          mira('A veces solo tienes **una frase** y debes adivinar de dónde salió. Busca su huella.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Todavía me tiembla la voz cuando cuento la noche en que nos inundamos.»', '«Resulta increíble que el colegio siga sin agua potable.»', '«El granizo se forma cuando las gotas se congelan dentro de la nube.»', '«Al caer la noche del viernes, los bomberos apagaron el fuego de la bodega.»']) }, [
              ['Preguntemos a cada frase: ¿recuerda, juzga, explica o relata?'],
              ['A usa «me» y «cuento»: alguien recuerda lo propio. Testimonio.', { luz: [0], nota: { 0: 'testimonio' } }],
              ['B trae un juicio, «resulta increíble»: toma partido. Artículo de opinión.', { luz: [1], nota: { 1: 'opinión' } }],
              ['Un juicio es decir si algo está bien o mal, si es grave o admirable.', { luz: [1] }],
              ['C aclara cómo se forma algo, con palabras sencillas. Texto divulgativo.', { luz: [2], nota: { 2: 'divulgativo' } }],
              ['Divulgar es explicar ciencia a quien no es experto en ella.', { luz: [2] }],
              ['D da momento y sitio de un hecho, sin «yo»: así relata una crónica.', { luz: [3], nota: { 3: 'crónica' } }],
            ], 'Recuerdo propio: testimonio. Juicio: opinión. Cómo se forma algo: divulgación. Hecho con sitio: crónica.'),
          toca('Subraya la frase de un **texto divulgativo** y la de un **testimonio**.',
            P(['«Es una pena que talen los árboles de la avenida.»', '«Las hojas se ven verdes porque reflejan la luz verde.»', '«El lunes al amanecer, los obreros cerraron la avenida.»', '«Nunca olvidaré mi primer día como cartera.»']), [1, 3],
            'Una aclara un fenómeno de la naturaleza; en la otra, quien habla recuerda algo suyo.',
            'Explicar un fenómeno y recordar lo vivido son huellas distintas.')],
        ['Paso a paso: apostar con los bordes',
          mira('Los **bordes** son título, autor, fuente y fecha. Con ellos puedes **apostar** el género antes de leer.',
            { cab: ['Doce horas con los recolectores de la plaza', 'Una reportera local', 'Sección de crónicas de una revista', 'Mayo de 2026'], tapa: true, paras: [['A las cuatro de la mañana ya suena la primera carreta.', 'Wílmer y su cuadrilla empiezan por los puestos de fruta.']] }, [
              ['El texto está tapado. La fuente es el lugar donde se publicó.', { luz: ['f'] }],
              ['Parte uno, ¿qué género? La fuente lo dice: está en crónicas.', { luz: ['f'], sello: { f: 'género' } }],
              ['Parte dos, ¿quiénes aparecen? Una reportera cuenta sobre unos recolectores.', { luz: ['t', 'a'], sello: { t: 'quiénes' } }],
              ['Parte tres, ¿para qué? «Doce horas con» anuncia que mostrará una jornada.', { luz: ['t'] }],
              ['Apuesta: «es una crónica, sobre recolectores, para mostrar un día de su trabajo».'],
              ['Al destaparlo aparecen hora, personas y acciones: la apuesta se cumple.', { tapa: false, luz: [0, 1] }],
              ['Si el texto mostrara otra cosa, se corrige la apuesta sin pena.'],
            ], 'Apuesta en tres partes: qué género, quiénes aparecen y para qué se escribió.'),
          toca('Subraya la **mejor apuesta** para el texto que anuncian estos bordes.',
            P(['Una crónica de un desfile, para vender boletas.', 'Un testimonio de una enfermera, para contar lo que vivió.', 'Un texto divulgativo de un médico, para explicar una vacuna.']), [1],
            'Lee la fuente y el autor. El título está en primera persona: «mis».',
            'Autor, fuente y título juntos señalan un testimonio.',
            { cab: ['«Mis noches en urgencias»', 'Una enfermera jubilada', 'Libro de relatos de vida', 'Abril de 2026'], quietos: ['t', 'a', 'f', 'd'] })],
        ['Paso a paso: la pregunta que viene',
          mira('Cada género **invita** a ciertas preguntas. Si las prevés, lees buscando eso. Miremos varios géneros.',
            { letras: ['A', 'B', 'C', 'D', 'E'], paras: P(['Noticia: ¿qué pasó, dónde y cuándo?', 'Receta: ¿qué se hace primero?', 'Carta: ¿a quién le escribe y qué le pide?', 'Crónica: ¿en qué orden pasaron las cosas?', 'Ensayo: ¿qué idea examina el autor?']) }, [
              ['En una noticia importan los datos: qué pasó, dónde y cuándo.', { luz: [0] }],
              ['En una receta manda el orden: qué se hace primero y qué después.', { luz: [1] }],
              ['En una carta alguien escribe a otra persona y a veces le pide algo.', { luz: [2] }],
              ['En una crónica importan los hechos y su orden: qué fue antes.', { luz: [3] }],
              ['Un ensayo le da vueltas a una idea: pregunta qué examina el autor.', { luz: [4] }],
              ['La tesis es la idea principal que alguien defiende con razones.', { luz: [4] }],
              ['Si una pregunta pide un dato que el género no suele dar, desconfía.'],
            ], 'Noticia: datos. Receta: pasos. Carta: pedido. Crónica: orden. Ensayo: idea que examina.'),
          margen('Pon al margen la pregunta más probable para cada texto. Sobra una.',
            ['Crónica de una carrera de ciclismo por las calles.', 'Ensayo que reflexiona sobre la amistad.', 'Texto divulgativo sobre por qué se oxida el hierro.'],
            ['¿Qué idea defiende al reflexionar?', '¿Qué le pasa al metal?', '¿De qué color es la portada?', '¿Qué ocurrió primero?'], [3, 0, 1],
            'Uno relata hechos en orden, otro piensa alrededor de una idea y el último explica un fenómeno.',
            'El género anticipa lo que conviene buscar.')],
      ],
      'Dos voces y sus signos': [
        ['Paso a paso: de quién es cada oración',
          mira('En una **entrevista** hay un periodista y un entrevistado. A veces una oración aparece **suelta**: ¿de quién es?',
            { paras: [['Marta Peña arregla bicicletas en un local diminuto.', 'Trabaja con la puerta abierta.'], ['—¿Qué daño ve más seguido?'], ['—Las llantas pinchadas.', 'Casi siempre las rompe un vidrio.'], ['—¿Algún consejo?', '—Yo reviso los frenos cada mes.']] }, [
              ['El entrevistado es la persona a la que le hacen las preguntas: Marta.'],
              ['«Arregla» y «trabaja» hablan de ella desde fuera: es el periodista.', { luz: [0, 1], nota: { 0: 'periodista' } }],
              ['Toda pregunta dirigida a Marta la hace el periodista.', { luz: [2], nota: { 1: 'periodista' } }],
              ['Después de la raya de respuesta habla ella, aunque no diga «yo».', { luz: [3], nota: { 2: 'Marta' } }],
              ['«Casi siempre las rompe un vidrio» es saber del oficio: lo dice quien lo practica.', { luz: [4] }],
              ['«Yo reviso» está en primera persona: es Marta, sin duda.', { luz: [6], nota: { 3: 'las dos voces' } }],
              ['Pistas: la presentación habla de «él» o «ella»; la respuesta sale desde el oficio y el «yo».'],
            ], 'El periodista presenta, observa y pregunta; el entrevistado responde y explica lo que sabe.'),
          toca('Entrevista a Rubén, que cría abejas. Subraya las **dos** frases que dice **el periodista**.',
            P(['Yo abro las colmenas sin afán.', 'Rubén Arias camina despacio entre sus cajas.', 'Mis abejas distinguen el olor del humo.', '¿Cuándo se recoge la miel?']), [1, 3],
            'Una frase lo mira desde fuera y la otra busca información. Las demás muestran que saben del oficio.',
            'Quien presenta y quien pregunta es el periodista.')],
        ['Paso a paso: el oficio de cada signo',
          mira('Los **signos de puntuación** son las marquitas del texto. En una entrevista cada una tiene su trabajo.',
            { unidos: true, paras: [['—', ' ¿', 'Qué aprendió allí', '? '], ['—', ' Tres herramientas', ':', ' lupa, pegante y pinzas.'], ['Su lema es «', 'sin prisa', '».']] }, [
              ['La raya, esta línea larga, avisa que alguien toma la palabra.', { luz: [0, 4] }],
              ['El signo ¿ abre una pregunta: desde ahí se pregunta.', { luz: [1] }],
              ['El signo ? la cierra: ahí termina lo que se pregunta.', { luz: [3] }],
              ['Los dos puntos anuncian: después viene lo que se prometió.', { luz: [6] }],
              ['«Tres herramientas»: ¿cuáles? La lista que sigue a los dos puntos lo dice.', { luz: [5, 6, 7] }],
              ['Las comillas encierran palabras copiadas tal como se dijeron.', { luz: [8, 9, 10] }],
              ['Para saber el oficio de un signo, mira qué pasa justo antes y después.'],
            ], 'Raya: turno. ¿ abre y ? cierra la pregunta. Dos puntos: anuncian. Comillas: palabras copiadas.'),
          margen('A cada frase le falta un signo donde está el hueco ▢. Ponlo al margen.',
            ['▢Cuándo abrió el taller?', 'Me dijo: ▢poco a poco» y sonrió.', 'Pido tres cosas▢ calma, orden y luz.', '▢ ¿Y los domingos? ▢Cerramos.'],
            ['—', ':', '¿', '«'], [2, 3, 1, 0],
            'Mira cada hueco: ¿empieza una pregunta, una cita, un turno de habla o anuncia una lista?',
            'Cada signo tiene un puesto de trabajo propio.')],
      ],
      'A qué apunta una palabra': [
        ['Paso a paso: seguir el hilo de «ese» y «lo»',
          mira('Un **pronombre** es una palabra que reemplaza un nombre: él, lo, la, ese. Aquello que reemplaza es su **referente**.',
            { unidos: true, paras: [['Rosa llevó ', 'un pastel', ' y ', 'una vela', ' donde ', 'su abuelo', '. ', 'Ese', ' sonrió y ', 'lo', ' repartió entre todos.']] }, [
              ['Hay tres candidatos: un pastel, una vela y su abuelo.', { luz: [1, 3, 5] }],
              ['«Ese sonrió»: probemos cada uno. Solo una persona sonríe: el abuelo.', { luz: [5, 7] }],
              ['Concordar es coincidir: masculino o femenino, uno o varios.', { luz: [7] }],
              ['«Lo repartió»: «vela» es femenino, así que no puede ser «lo».', { luz: [3, 9] }],
              ['El abuelo es quien reparte; lo repartido es el pastel.', { luz: [1, 9] }],
              ['Aquí «ese» y «lo» apuntan a referentes distintos: una persona y una cosa.', { luz: [1, 5, 7, 9] }],
              ['Otras veces dos pronombres apuntan a lo mismo. Compruébalos uno por uno.'],
            ], 'Pon cada candidato en el lugar del pronombre: debe concordar y tener sentido.'),
          toca('Subraya aquello a lo que apunta el «**la**» de «la afinó».',
            [['El maestro tomó ', 'un atril', ', ', 'una flauta', ' y ', 'varias hojas', '. Antes de empezar, ', 'la', ' afinó con paciencia.']], [3],
            '«La» es femenino y habla de una sola cosa. Además, tiene que poder afinarse.',
            'Género, número y sentido señalan el referente.', { unidos: true, quietos: [0, 2, 4, 6, 7, 8] })],
        ['Paso a paso: probar una idea',
          mira('Una **conclusión** es lo que sacas de un texto. Para probarla se busca la oración que la diga **más de frente**.',
            { paras: [['**Idea a probar:** para Rubén, las abejas enseñan a tener calma.'], ['—¿Le han enseñado algo las abejas?', '—Más de lo que creía.', 'Un alumno mío manoteó una vez y salió picado.', 'Con ellas se aprende que el afán sale caro: hay que moverse despacio.', 'Y la miel sale en agosto.']] }, [
              ['Buscamos la oración que pruebe la idea con las palabras del entrevistado.', { luz: [0] }],
              ['La primera es la pregunta del periodista. No dice qué piensa Rubén.', { luz: [1], sello: { 1: 'pregunta' } }],
              ['«Más de lo que creía» dice que aprendió, pero no qué cosa.', { luz: [2], sello: { 2: 'incompleta' } }],
              ['La del alumno es un ejemplo: un caso que muestra la idea sin decirla.', { luz: [3], sello: { 3: 'ejemplo' } }],
              ['«El afán sale caro: hay que moverse despacio» habla de calma, de frente.', { luz: [4], sello: { 4: 'prueba' } }],
              ['La última habla de la miel: otro asunto.', { luz: [5], sello: { 5: 'otro asunto' } }],
              ['La mejor prueba dice todas las partes de la idea, sin que tengas que adivinar.'],
            ], 'Prueba mejor la oración que dice la idea de frente; una pregunta o un ejemplo se quedan cortos.'),
          toca('Subraya la oración que **mejor prueba** la idea marcada con ★.',
            [['**Idea:** para Luz Dary, cocinar para otros es una forma de cuidar.'], ['—¿Por qué sigue en el comedor?', 'Llego antes de que salga el sol.', 'Para mí, un plato caliente es decirle a alguien que me importa.', 'El martes se acabó la sopa.']], [3],
            'Descarta la pregunta, el horario y la anécdota. ¿Cuál une la comida con el cariño?',
            'La mejor prueba dice la idea entera con otras palabras.', { letras: ['★', '1'], quietos: [0] })],
        ['Paso a paso: la talla de un resumen',
          mira('**Resumir** es decir lo principal en pocas palabras. Un resumen puede quedar **corto**, **justo** o **pasarse**.',
            { paras: [['—¿Es difícil vender en la calle?', '—A veces. El sol cansa y hay días flojos. Pero con clientes fieles, casi siempre alcanza para la casa.'], ['Resumen A: vender en la calle siempre da dinero de sobra.'], ['Resumen B: el sol cansa.'], ['Resumen C: hay días duros, pero los clientes fieles casi siempre permiten sostener la casa.']] }, [
              ['Leamos la respuesta completa: tiene dificultades y también una salida.', { luz: [0, 1] }],
              ['A dice «siempre» y «de sobra»: el texto dice «casi siempre alcanza».', { luz: [2], sello: { 2: 'se pasa' } }],
              ['B toma un solo detalle, el sol. Se queda corto.', { luz: [3], sello: { 3: 'corto' } }],
              ['C recoge lo difícil y lo que lo compensa. Es de la talla justa.', { luz: [4], sello: { 4: 'justo' } }],
              ['Palabras como «siempre», «nunca», «todos» o «nadie» piden revisar con lupa.', { luz: [2] }],
              ['Justo significa que no le falta lo principal ni le sobra nada inventado.'],
            ], 'Corto: solo un detalle. Pasado: afirma más que el texto. Justo: recoge lo principal sin inventar.'),
          toca('Texto: «Varios vecinos ya separan la basura; otros apenas empiezan». Subraya el resumen **justo**.',
            P(['Todo el barrio recicla perfectamente.', 'Algunos vecinos empiezan.', 'En el barrio la separación avanza, aunque no todos van al mismo paso.', 'Nadie ha logrado separar nada.']), [2],
            'Debe contar los dos grupos sin agrandar ni achicar lo que se dice.',
            'El justo conserva las dos partes y no exagera.')],
        ['Errores comunes con los géneros',
          mira('Cuatro creencias que **confunden** al reconocer un género. Tachémoslas con razones.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Si hay comillas, es una entrevista».', '«Si dice yo, siempre es testimonio».', '«Un pronombre apunta al nombre más cercano».', '«El ejemplo es la mejor prueba de una idea».']) }, [
              ['A falla: una cita aparece en muchos géneros. La entrevista alterna preguntas y respuestas.', { luz: [0], tacha: [0] }],
              ['B falla: quien opina también dice «yo creo» y no cuenta su vida.', { luz: [1], tacha: [1] }],
              ['El testimonio gira alrededor de lo vivido; la opinión, de una postura.', { luz: [1] }],
              ['C falla: el más cercano puede no concordar o no tener sentido.', { luz: [2], tacha: [2] }],
              ['D falla: si una oración dice la idea de frente, le gana al ejemplo.', { luz: [3], tacha: [3] }],
              ['Antes de decidir, comprueba: quién habla, para qué y qué dice exactamente.'],
            ], 'Una sola marca no decide: mira quién habla, para qué y qué dice exactamente.'),
          toca('Subraya la frase que es de un **artículo de opinión**, aunque diga «yo».',
            P(['Yo nací en una casa de madera junto al camino.', 'Yo sostengo que el peaje nuevo castiga a los campesinos.', 'Yo tenía siete años cuando vi llegar el primer tractor.']), [1],
            'Una de las tres defiende una postura sobre algo actual; las otras recuerdan.',
            '«Yo» con una postura es opinión; «yo» con recuerdos es testimonio.')],
      ],
    },
    practica: {
      'Paso a paso: una frase delata el género': ['voz-de-la-fuente'],
      'Paso a paso: apostar con los bordes': ['antes-de-leer'],
      'Paso a paso: la pregunta que viene': ['portadas'],
      'Paso a paso: de quién es cada oración': ['pinta-voces'],
      'Paso a paso: el oficio de cada signo': ['signo-oficio'],
      'Paso a paso: seguir el hilo de «ese» y «lo»': ['tira-referente'],
      'Paso a paso: probar una idea': ['comprueba-apuesta'],
      'Paso a paso: la talla de un resumen': ['talla-idea'],
    },
    cierre: 'Mira quién habla y para qué; oye las voces y sus signos; sigue cada pronombre y no digas más que el texto.',
  });

  // ------------------------------------------------------------------------------------- pu-tt-3 Estructura y testimonio
  xpDetalla('pu-tt-3', {
    antes: [
      ['Desde cero: partes que hacen un todo',
        mira('Empecemos desde cero. Una casa tiene piso, paredes y techo. Un texto también tiene **partes**, y cada una sirve para algo.',
          { paras: P(['Quiero contarles mi receta.', 'Se pican la cebolla y el tomate.', 'Todo se sofríe un rato.', 'Y así queda listo el guiso.']) }, [
            ['La estructura es la manera en que están acomodadas las partes de un texto.'],
            ['Esta primera parte abre: anuncia de qué se va a hablar.', { luz: [0], nota: { 0: 'abre' } }],
            ['Las del medio desarrollan: entregan lo prometido, paso por paso.', { luz: [1, 2], nota: { 1: 'desarrolla', 2: 'desarrolla' } }],
            ['La última cierra: avisa que se llegó al final.', { luz: [3], nota: { 3: 'cierra' } }],
            ['El papel de una parte es el trabajo que hace dentro del texto.'],
            ['Si cambias el orden, el texto se enreda: nadie sofríe lo que no ha picado.', { luz: [1, 2] }],
          ], 'La estructura es el orden de las partes; el papel es el trabajo que hace cada una.'),
        margen('Pon al margen el papel de cada parte de este mensaje.',
          ['Eso era todo, nos vemos el sábado.', 'Les escribo para organizar el paseo.', 'Cada uno lleva fruta y su propio vaso.'],
          ['desarrolla', 'abre', 'cierra'], [2, 1, 0],
          'Una parte anuncia el asunto, otra da los detalles y otra se despide.',
          'El papel se reconoce aunque las partes estén revueltas.')],
      ['Desde cero: opinar y recordar',
        mira('Esta lección mira dos clases de texto: el que **defiende una idea** y el que **cuenta una vida**. Distingámoslos.',
          { letras: ['A', 'B', 'C', 'D'], paras: P(['«El mercado debería abrir los domingos.»', '«Los domingos mucha gente descansa y puede comprar.»', '«De pequeña yo acompañaba a mi madre al mercado.»', '«Allí aprendí a dar las vueltas sin equivocarme.»']) }, [
            ['Argumentar es defender una idea con razones para convencer.', { luz: [0, 1] }],
            ['A es la idea que se defiende y B es una razón que la apoya.', { luz: [0, 1], nota: { 0: 'idea', 1: 'razón' } }],
            ['Un testimonio es el relato de alguien sobre lo que vivió.', { luz: [2, 3] }],
            ['C y D usan «yo», «mi» y verbos como «aprendí»: primera persona.', { luz: [2, 3], nota: { 2: 'recuerdo', 3: 'recuerdo' } }],
            ['La primera persona es hablar de uno mismo: yo, me, mi, nosotros.', { luz: [2] }],
            ['Estas dos clases se arman con piezas distintas. Las veremos por separado.'],
          ], 'Argumentar es defender una idea con razones; dar testimonio es contar lo que uno vivió.'),
        toca('Subraya las **dos** frases que podrían salir de un **testimonio**.',
          P(['Las ciclas ocupan menos espacio que los carros.', 'Mi abuelo me enseñó a herrar caballos.', 'La ciudad debe ampliar sus andenes.', 'Aquel invierno dormimos en el granero.']), [1, 3],
          'Busca las que cuentan algo vivido por quien habla, no las que dan datos o piden cambios.',
          'El testimonio habla de la propia vida.')],
    ],
    luego: {
      'Cómo está armado': [
        ['Paso a paso: armar las cuatro piezas',
          mira('En la vida real las piezas de un argumento pueden llegar **revueltas**. Hazle una pregunta a cada oración.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Allí las familias conseguirían verduras frescas y baratas.»', '«El barrio necesita una huerta comunitaria.»', '«Pero con aseo semanal los insectos no se vuelven plaga.»', '«Hay quienes dicen que una huerta atrae insectos.»']) }, [
              ['La tesis responde: ¿qué se defiende? Es la B.', { luz: [1], nota: { 1: 'tesis' } }],
              ['El argumento responde: ¿por qué habría que aceptarla? Es la A.', { luz: [0], nota: { 0: 'argumento' } }],
              ['El contraargumento es la razón en contra que pondrían otros.', { luz: [3] }],
              ['«Hay quienes dicen» presta la voz a los que no están de acuerdo: la D.', { luz: [3], nota: { 3: 'contraargumento' } }],
              ['La respuesta contesta esa razón en contra. Suele empezar con «pero» o «sin embargo».', { luz: [2], nota: { 2: 'respuesta' } }],
              ['Diferencia clave: el argumento apoya la tesis; la respuesta enfrenta al que se opone.', { luz: [0, 2] }],
              ['Busca primero la tesis: las otras tres piezas se entienden gracias a ella.'],
            ], 'Tesis: qué se defiende. Argumento: por qué. Contraargumento: lo que objetan. Respuesta: lo contesta.'),
          toca('Tesis: «Conviene alargar el descanso». Subraya **la razón en contra** y **lo que la contesta**.',
            P(['Algunos temen que se pierda tiempo de clase.', 'Descansar ayuda a volver con más atención.', 'Sin embargo, bastaría salir diez minutos más tarde para no perder ninguna hora.', 'El patio tiene dos canchas.']), [0, 2],
            'Una frase trae el miedo de otros y otra responde justo a ese miedo. Las demás hacen otra cosa.',
            'La razón en contra y su respuesta van emparejadas.')],
      ],
      'La voz del testimonio': [
        ['Paso a paso: ordenar por el tiempo',
          mira('Un testimonio suele seguir el hilo del tiempo. Las **marcas de tiempo** son palabras que dicen **cuándo**.',
            { letras: ['A', 'B', 'C', 'D', 'E'], paras: P(['Desde esa tarde empecé a practicar frente al espejo.', 'De muchacho me temblaban las piernas si me miraban.', 'Hoy presido la junta y hablo sin papel.', 'Una tarde tuve que defender a mi vecino en una reunión.', 'Por mucho tiempo preferí quedarme callado en el último puesto.']) }, [
              ['Es la vida de un hombre tímido, en desorden. Leamos las marcas.'],
              ['«De muchacho» es lo más antiguo: la B abre la historia.', { luz: [1], nota: { 1: '1' } }],
              ['«Por mucho tiempo» habla de una costumbre que siguió: la E.', { luz: [4], nota: { 4: '2' } }],
              ['«Una tarde» señala un día concreto que rompe la costumbre: la D.', { luz: [3], nota: { 3: '3' } }],
              ['«Desde esa tarde» necesita que la tarde ya se haya contado: la A.', { luz: [0], nota: { 0: '4' } }],
              ['«Hoy» es el presente de quien habla: la C cierra.', { luz: [2], nota: { 2: '5' } }],
              ['Palabras como «ese» o «esa» suelen pedir que algo se haya nombrado antes.', { luz: [0] }],
            ], 'Ordena con las marcas: lo antiguo, la costumbre, el día que cambia, lo que siguió y el presente.'),
          margen('Una conductora cuenta su vida. Pon el puesto de cada trozo.',
            ['A partir de ese viaje tomé el curso para conducir.', 'Ahora manejo mi propia ruta.', 'De niña miraba pasar los camiones desde la ventana.', 'Un viernes, en pleno viaje, el chofer se desmayó y nadie supo manejar.'],
            ['puesto 1', 'puesto 2', 'puesto 3', 'puesto 4'], [2, 3, 0, 1],
            'Busca la infancia y el presente. De los otros dos, uno dice «ese viaje»: ¿cuál cuenta primero ese viaje?',
            'Cada marca de tiempo amarra su trozo a un puesto.')],
        ['Paso a paso: antes, cambio y después',
          mira('Una vida contada suele tener **tres momentos**: el antes, el **cambio** y el después. Cada hecho cae en uno.',
            { letras: ['A', 'B', 'C', 'D', 'E'], paras: P(['Hoy reparte domicilios por todo el pueblo.', 'Caminaba una hora larga para llegar a su trabajo.', 'Una noche perdió el último bus con su hijo enfermo en brazos.', 'Ahora revisa las llantas cada mañana antes de salir.', 'La moto de la casa juntaba polvo en el patio.']) }, [
              ['Es la historia de una señora que no sabía manejar moto.'],
              ['El antes es cómo era la vida con el problema: B y E.', { luz: [1, 4], nota: { 1: 'antes', 4: 'antes' } }],
              ['El cambio es el hecho que la empuja a hacer algo distinto: C.', { luz: [2], nota: { 2: 'cambio' } }],
              ['El después muestra lo que ahora sí puede hacer: A y D.', { luz: [0, 3], nota: { 0: 'después', 3: 'después' } }],
              ['Una misma cosa puede salir antes y después: mira qué pasa con ella.', { luz: [3, 4] }],
              ['El orden en la hoja no importa: manda el momento de la vida.'],
              ['Pregunta guía: ¿ya había ocurrido el hecho que lo cambió todo?'],
            ], 'Antes: con el problema. Cambio: el hecho que empuja. Después: lo que ahora sí puede.'),
          toca('Un señor cuenta cómo dejó de temerle al agua. Subraya la frase que es **el cambio**.',
            P(['En los paseos yo cuidaba la ropa en la orilla.', 'Mi nieta resbaló en un pozo hondo y yo no me atreví a entrar.', 'Hoy cruzo la piscina de lado a lado.', 'Siempre inventaba que tenía frío.']), [1],
            'Es un hecho de un solo momento que lo obligó a mirar su problema.',
            'El cambio es el momento que parte la vida en dos.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Ahora mira párrafos enteros. Pon a cada uno un **rótulo**: una frase corta que diga **qué hace** en el relato.',
            { paras: P(['Hoy los viernes cocino para todos y hasta repiten.', 'Para no quedar mal, compraba comida hecha y botaba las cajas.', 'En mi casa solo cocinaba mamá, y a mí no me dejaban acercar al fogón.', 'Cuando ella se fracturó el brazo, mis hermanos me miraron con hambre.', 'Pedí consejo a una vecina y quemé tres ollas antes de acertar.']) }, [
              ['El primero muestra cómo vive hoy: muchas vidas contadas empiezan por ahí.', { luz: [0], nota: { 0: 'el presente' } }],
              ['El segundo muestra los trucos para que no se notara el problema.', { luz: [1], nota: { 1: 'cómo lo tapaba' } }],
              ['El tercero dice de dónde venía el problema: por qué no sabía.', { luz: [2], nota: { 2: 'origen' } }],
              ['El cuarto cuenta el suceso que lo obligó a cambiar.', { luz: [3], nota: { 3: 'el giro' } }],
              ['El quinto cuenta el esfuerzo de aprender, con errores incluidos.', { luz: [4], nota: { 4: 'el aprendizaje' } }],
              ['Ninguno da cifras ni estudios: habla una persona de su propia vida.'],
            ], 'El rótulo dice qué hace el párrafo: presente, ocultamiento, origen, giro o aprendizaje.'),
          margen('Una mujer cuenta cómo perdió el miedo a las cuentas. Pon el rótulo. Sobra uno.',
            ['Hoy llevo las cuentas de la miscelánea de mi prima.', 'Un cliente me cobró dos veces y no supe reclamar.', 'Repasé las tablas con los cuadernos de mi sobrino.'],
            ['cuenta cómo practicó', 'muestra su presente', 'compara datos de un estudio', 'narra el golpe que la movió'], [1, 3, 0],
            'Pregunta a cada una: ¿es lo que hace ahora, el suceso que la empujó o la manera en que aprendió?',
            'Cada párrafo tiene un trabajo que se puede nombrar.')],
        ['Paso a paso: oír cómo se habla',
          mira('**Oralidad** es la manera de hablar que se cuela en lo escrito. Una marca muy común en Colombia es decir **«uno»** por «yo».',
            { paras: P(['Uno madruga tanto que ya ni necesita despertador.', 'Llevé tres bultos y solo me sobró uno.', 'Uno de mis primos es panadero.', 'Pues mire, eso fue duro, ¿no?']) }, [
              ['En la primera, «uno» es quien habla: «yo madrugo tanto…».', { luz: [0], sello: { 0: 'uno = yo' } }],
              ['Prueba: cambia «uno» por «yo». Si el sentido se mantiene, es esa marca.', { luz: [0] }],
              ['En la segunda, «uno de los bultos» cuenta cosas: es una cantidad.', { luz: [1], sello: { 1: 'cantidad' } }],
              ['«Uno de mis primos» señala a una persona entre varias. Tampoco es «yo».', { luz: [2], sello: { 2: 'otra persona' } }],
              ['Hay otras marcas: muletillas como «pues», «mire», «¿no?».', { luz: [3], sello: { 3: 'muletillas' } }],
              ['Una muletilla es una palabra que se repite al hablar y casi no añade información.', { luz: [3] }],
            ], '«Uno» es marca de oralidad cuando significa «yo»; no cuando cuenta cosas o señala a alguien.'),
          toca('Subraya las **dos** oraciones donde «**uno**» habla de quien lo dice.',
            P(['Compré dos mangos y se dañó uno.', 'Con tanto ruido, uno no se concentra.', 'Uno de los alumnos llegó tarde.', 'A cierta edad uno ya no corre igual.']), [1, 3],
            'Cambia «uno» por «yo» en cada una y escucha cuáles siguen teniendo sentido.',
            'Si «yo» cabe en su lugar, es la voz de quien habla.')],
      ],
      'Género o cita': [
        ['Paso a paso: ¿todo el texto o una cita?',
          mira('Para decidir el género no mires un pedazo: pregunta **quién habla de principio a fin**.',
            { letras: ['A', 'B', 'C'], paras: P(['Cuadernos en que una enfermera relata sus turnos de noche.', 'Reportaje sobre un puente que incluye lo que recuerda un obrero.', 'Audio completo en que un arriero narra sus viajes.']) }, [
              ['Una cita son las palabras de alguien copiadas dentro de un texto ajeno.'],
              ['A: ella cuenta sus turnos en todos los cuadernos. Es testimonio.', { luz: [0], nota: { 0: 'testimonio' } }],
              ['B: quien arma el reportaje es otra persona. Un reportaje informa a fondo.', { luz: [1] }],
              ['El obrero solo habla un rato: su recuerdo es una cita.', { luz: [1], nota: { 1: 'trae una cita' } }],
              ['C: aunque sea audio, el arriero, que guía mulas, habla todo el tiempo de su vida.', { luz: [2], nota: { 2: 'testimonio' } }],
              ['Pista: «incluye», «según» o «cuenta un vecino» suelen anunciar una cita.', { luz: [1] }],
            ], 'Si quien vivió habla de principio a fin, es testimonio; si otro escribe y le da un momento, es cita.'),
          toca('Subraya los **dos** textos que, **enteros**, son un testimonio.',
            P(['Diario donde una modista anota lo que vive en su oficio.', 'Informe del municipio con la queja de un comerciante.', 'Grabación en que un bombero repasa sus años de servicio.', 'Artículo de opinión que copia la frase de una madre.']), [0, 2],
            'En cada uno pregunta: ¿de quién es la voz de principio a fin?',
            'El género lo decide la voz que llena todo el texto.')],
        ['Paso a paso: preguntas que no esperan',
          mira('No toda pregunta busca información. La **pregunta retórica** se lanza para decir algo con fuerza, sin esperar respuesta.',
            { paras: P(['—¿A qué hora pasa el último bus? —preguntó Nubia.', 'Llevamos tres meses sin alumbrado. ¿Hasta cuándo vamos a aguantar?', 'El médico preguntó: «¿Le duele aquí?».', 'Si ni mi familia me creyó, ¿qué podía esperar de los extraños?']) }, [
              ['Nubia necesita una hora. Sin respuesta, se queda sin saberla.', { luz: [0], sello: { 0: 'pide un dato' } }],
              ['«¿Hasta cuándo?» no quiere una fecha: reclama y dice que ya es demasiado.', { luz: [1], sello: { 1: 'retórica' } }],
              ['El médico necesita saber si duele para decidir. Espera respuesta.', { luz: [2], sello: { 2: 'pide respuesta' } }],
              ['La última ya trae la contestación implícita: nada podía esperar.', { luz: [3], sello: { 3: 'retórica' } }],
              ['Implícito es lo que no se dice con palabras, pero se entiende.', { luz: [3] }],
              ['Prueba: si alguien contesta con un dato y suena fuera de lugar, es retórica.'],
              ['Mira lo que rodea la pregunta: ahí se ve si alguien aguarda la respuesta.'],
            ], 'Una pregunta real pide un dato o una acción; la retórica afirma o reclama con forma de pregunta.'),
          toca('Subraya las **dos** preguntas que **sí esperan respuesta**.',
            P(['«¿Me presta el martillo?», le dijo al carpintero.', '«Después de tanto esfuerzo, ¿cómo no voy a estar orgulloso?»', '«¿En qué salón es la reunión?», quiso saber el nuevo.', '«¿Acaso alguien nace sabiendo?»']), [0, 2],
            'En las que buscas, quien pregunta no puede seguir hasta que le contesten.',
            'Si se necesita la respuesta, la pregunta no es retórica.')],
        ['Paso a paso: preguntas con EXCEPTO',
          mira('Algunas preguntas dicen **EXCEPTO**, que significa «menos esto». Todas las opciones cumplen con el texto, **menos una**.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: P(['Para pagar el curso vendí empanadas los sábados y arreglé ropa ajena.', 'Mi vecina, en cambio, rifaba tortas. Yo le compraba boletas.', 'Opción: vender empanadas.', 'Opción: rifar tortas.', 'Opción: arreglar ropa.']) }, [
              ['«Para pagar el curso, la narradora hizo todo, EXCEPTO». Narradora: la que cuenta.'],
              ['Cada opción se busca en el texto. Empanadas: párrafo 1. Está.', { luz: [0, 2], nota: { 2: 'párrafo 1' } }],
              ['Arreglar ropa: también en el párrafo 1. Está.', { luz: [0, 4], nota: { 4: 'párrafo 1' } }],
              ['Rifar tortas aparece en el 2, pero revisa quién lo hacía.', { luz: [1, 3] }],
              ['Lo hacía la vecina. La narradora solo compraba boletas.', { luz: [1, 3], nota: { 3: 'otra persona' } }],
              ['La respuesta es esa: la que la narradora no hizo.', { luz: [3] }],
              ['Que una palabra aparezca no basta: revisa quién hizo qué.'],
            ], 'Con EXCEPTO, ubica cada opción y revisa quién la hizo: la respuesta es la que no cumple.'),
          toca('Texto: «Mi papá sembraba yuca y yo cuidaba los pollos y cargaba agua». Quien habla hacía todo, **EXCEPTO**:',
            P(['Cuidar los pollos.', 'Sembrar yuca.', 'Cargar agua.']), [1],
            'Para cada opción pregunta quién la hacía en el texto, y subraya la que no era de quien habla.',
            'Una de las tareas está en el texto, pero la hacía otra persona.')],
        ['Errores comunes con la estructura',
          mira('Cuatro tropiezos frecuentes al leer testimonios y argumentos. Veamos por qué **no sirven**.',
            { letras: ['A', 'B', 'C', 'D'], paras: P(['«Una frase en primera persona vuelve testimonio todo el texto».', '«La primera oración siempre es la tesis».', '«Toda pregunta espera respuesta».', '«Si el texto nombra algo, quien habla lo hizo».']) }, [
              ['A falla: puede ser una sola cita dentro de un texto ajeno.', { luz: [0], tacha: [0] }],
              ['B falla: un texto puede empezar por la razón en contra o por un dato.', { luz: [1], tacha: [1] }],
              ['La tesis se reconoce por su trabajo, no por su puesto.', { luz: [1] }],
              ['C falla: las retóricas afirman o reclaman sin esperar nada.', { luz: [2], tacha: [2] }],
              ['D falla: puede haberlo hecho otra persona, o nadie.', { luz: [3], tacha: [3] }],
              ['La salida es la misma: vuelve al texto y comprueba quién habla y qué hace.'],
            ], 'Ni el puesto, ni un «yo» suelto, ni un signo deciden solos: comprueba en el texto.'),
          toca('Subraya la **tesis** de este texto. Cuidado: no está al comienzo.',
            [['Hay quien piensa que pintar las fachadas es botar la plata.', 'Un barrio colorido, sin embargo, invita a caminarlo.', 'Por todo esto, la junta debería financiar la pintura.', 'La última vez que se pintó fue hace diez años.']], [2],
            'Busca la oración que dice qué hay que hacer; las otras le sirven de apoyo o de contraste.',
            'La tesis puede ir al final: se reconoce porque es lo que se defiende.')],
      ],
    },
    practica: {
      'Paso a paso: armar las cuatro piezas': ['pieza-argumento'],
      'Paso a paso: ordenar por el tiempo': ['ordena-texto'],
      'Paso a paso: antes, cambio y después': ['linea-vida'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: oír cómo se habla': ['subraya-rasgo'],
      'Paso a paso: ¿todo el texto o una cita?': ['genero-o-cita'],
      'Paso a paso: preguntas que no esperan': ['pinta-preguntas'],
      'Paso a paso: preguntas con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Mira las piezas y las marcas de tiempo, oye la voz, pregunta quién habla en todo el texto y comprueba quién hizo qué.',
  });
}
