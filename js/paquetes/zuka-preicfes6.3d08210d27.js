// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-en-palabras.js
// Lecciones muy detalladas del mundo «icf-en-palabras» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su sentido y cómo suena,
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios. Ningún ejercicio sale
// antes de que sus palabras se hayan enseñado.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // El reloj de las tomas: v.n pastillas ya puestas, cada v.c horas desde las v.i.
  const tomas = (v, K) => {
    const X = h => 24 + h / 24 * 292;
    let h = K.r(24, 76, 292, 14, 'fc', 7);
    for (let t = 0; t <= 24; t += 4) h += K.l(X(t), 72, X(t), 94, 'lm') + K.t(X(t), 112, t, 's tm');
    for (let k = 0; k < Math.round(v.n); k++) { const x = X(v.i + k * v.c); h += K.l(x, 52, x, 76, 'lm') + K.c(x, 40, 12, k ? 'fg' : 'fo') + K.t(x, 45, k + 1, 's'); }
    return h + K.t(170, 20, v.t || '', 's tm') + K.t(170, 146, v.r || '', 'b ta');
  };
  // El tiquete: v.n renglones llenos.
  const TIQ = [['Day', 'Monday'], ['Leaves', 'quarter past three'], ['Arrives', 'nine o\'clock'], ['Price', 'fifteen thousand'], ['Seat', 'thirty']];
  const boleta = (v, K) => {
    let h = K.r(14, 8, 312, 178, 'fc', 14) + K.t(170, 30, v.t || 'Bus ticket', 'b ta');
    TIQ.forEach(([a, b], i) => { const y = 58 + i * 27; h += K.t(34, y, a, 's tm', 'start') + K.l(120, y + 5, 306, y + 5, 'ls') + (i < v.n ? K.t(212, y, b, 's tg') : ''); });
    return h;
  };
  // La calle de los edificios: v.n edificios ya nombrados.
  const CALLE = [['bank'], ['church'], ['restaurant']];
  const calle = (v, K) => {
    let h = K.l(12, 118, 328, 118, 'lm gr');
    CALLE.forEach(([t], i) => { const x = 28 + i * 102; h += K.r(x, 46 - (i % 2) * 12, 80, 72 + (i % 2) * 12, i < v.n ? 'fa' : 'fc', 6) + K.r(x + 32, 94, 16, 24, 'fc', 2) + K.t(x + 40, 140, i < v.n ? t : '?', 'b'); });
    return h + K.t(170, 18, v.r || '', 's ta');
  };

  // El cielo con termómetro: v.c 0 sol, 1 nubes, 2 lluvia, 3 viento; v.t 0 frío … 3 mucho calor.
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo2 = (v, K) => {
    const c = Math.round(v.c), t = Math.max(0, Math.min(3, v.t));
    let h = K.r(12, 8, 248, 132, 'fc', 14);
    if (c === 0) h += K.c(136, 72, 28, 'fG') + [0, 60, 120, 180, 240, 300].map(g => K.l(...K.at(136, 72, 36, g), ...K.at(136, 72, 50, g), 'lg gr')).join('');
    if (c === 1) h += nube(K, 100, 62) + nube(K, 180, 88);
    if (c === 3) h += [46, 74, 102].map((y, i) => K.pl([[40 + i * 14, y], [180, y], [200, y - 10], [186, y - 20]], 'la gr')).join('');
    h += K.r(292, 12, 18, 112, 'fc', 9) + K.r(296, 118 - (t + 1) * 25, 10, (t + 1) * 25, 'fF', 4) + K.c(301, 128, 13, 'fF');
    return h + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un recorrido en cuadras: v.x (columna 0..2) y v.y (fila 0..2) donde va la persona.
  const cuadras = (v, K) => {
    const X = x => 80 + x * 90, Y = y => 170 - y * 66;
    let h = '';
    for (let x = 0; x < 3; x++) h += K.l(X(x), Y(0), X(x), Y(2), 'ls gr');
    for (let y = 0; y < 3; y++) h += K.l(X(0), Y(y), X(2), Y(y), 'ls gr');
    h += K.c(X(1), Y(0), 6, 'fo') + K.c(X(v.x), Y(v.y), 12, 'fg');
    return h + K.t(170, 200, v.r || '', 'b tg') + K.t(X(1) + 18, Y(0) + 4, 'salida', 's tm', 'start');
  };

  // ====================================================================================================== 1 · food
  xpDetalla('icf-en-palabras-1', {
    antes: [
      ['Desde cero: ir de compras',
        mira('Empecemos desde cero. **Hacer mercado** es comprar la comida. Estas son las palabras del lugar.', [['market', 'shop'], ['food', 'week'], ['shopping list']], [
          ['«Market», que suena «márket», es el mercado. «Shop», «shop», es tienda.', [0, 1]],
          ['«Food», «fud», es la comida, y «week», «uik», la semana.', [2, 3]],
          ['«Shopping list», «shóping list», es la lista del mercado.', [4]],
          ['«Today» ya la conoces: es hoy.', []],
          ['Con estas cinco ya sabes dónde, qué y para cuándo.', [0, 2, 4]],
        ], 'market mercado, shop tienda, food comida, week semana, shopping list lista de compras.'),
        mira('Lo que **hace** la gente en el mercado se dice con estos verbos.', [['We need food.'], ['She buys bread.'], ['The list says:', 'two onions.'], ['We do not need', 'sugar.']], [
          ['«Need», «nid», es necesitar: necesitamos comida.', [0]],
          ['«Buy», «bai», es comprar. Con «she» lleva «s»: ella compra pan.', [1]],
          ['«The list says» es: la lista dice. «Says», «ses».', [2, 3]],
          ['«Do not need» es: no necesitamos. «Sugar», «shúgar», es azúcar.', [4, 5]],
          ['«Do not» niega el verbo; lo que viene después no se compra.', [4]],
        ], 'need necesitar, buy comprar, says dice, do not need no necesitar.'),
        mira('Tres palabras para **describir** el mercado y la comida.', [['big', 'busy'], ['fresh', 'sweet'], ['The market is busy.']], [
          ['«Big», «big», es grande, y «busy», «bízi», lleno de gente.', [0, 1]],
          ['«Fresh», «fresh», es fresco: recién cogido.', [2]],
          ['«Sweet», «suit», es dulce, como una fruta madura.', [3]],
          ['«The market is busy»: el mercado está lleno de gente.', [4]],
        ], 'big grande, busy con mucha gente, fresh fresco, sweet dulce.'),
        margen('Pon al margen qué quiere decir cada una.', ['necesitamos', 'la semana', 'comprar'], [1, 2, 0], ['week', 'buy', 'we need'], 'Una es de tiempo y dos son de lo que se hace.', 'Week semana, buy comprar y we need necesitamos.')],
    ],
    luego: {
      'Frutas y verduras': [
        ['Paso a paso: leer una lista',
          mira('Una lista dice **cuántos** y **qué**. Primero va el número y después la cosa.', [['The list:'], ['two mangoes,', 'five onions,'], ['a bottle of water,', 'a bag of beans']], [
            ['Los números ya los viste: one, two, three, four, five.', []],
            ['«Two mangoes» son dos mangos; «five onions», cinco cebollas.', [1, 2]],
            ['«A bottle of», «a bótel ov», es una botella de: agua, leche o jugo.', [3]],
            ['«A bag of», «a bag ov», es una bolsa de: fríjoles, arroz o papas.', [4]],
            ['«A bottle» es una sola botella, aunque tenga mucha agua.', [3]],
            ['Lo que la lista no nombra, no se compra.', [1, 2, 3, 4]],
          ], 'El número va antes de la cosa; a bottle of y a bag of cuentan una botella o una bolsa.'),
          mira('Más cosas para beber y algunas que van en **recipientes**.', [['juice', 'water', 'coffee'], ['orange juice'], ['a cup of tea', 'a glass of water'], ['a box of eggs']], [
            ['«Juice», «yus», es jugo; «water», «uóter», agua; «coffee», «cófi», café.', [0, 1, 2]],
            ['«Orange juice» es jugo de naranja: primero la fruta.', [3]],
            ['«A cup of», una taza de; «tea», «ti», es té.', [4]],
            ['«A glass of», un vaso de. «Glass» suena «glas».', [5]],
            ['«A box of», una caja de: una caja de huevos.', [6]],
          ], 'juice jugo, water agua, coffee café, tea té; cup taza, glass vaso, box caja.'),
          margen('Pon al margen lo que pide cada renglón.', ['un vaso de leche', 'seis zanahorias', 'una bolsa de azúcar'], [1, 2, 0], ['six carrots', 'a bag of sugar', 'a glass of milk'], 'Mira el primer pedazo: número, bolsa o vaso.', 'Seis zanahorias, una bolsa de azúcar y un vaso de leche.'),
          toca('«three oranges and a bottle of juice». Toca **lo que compras**.', [1, 2], ['one orange', 'three oranges', 'a bottle of juice', 'a bag of juice'], 'Revisa el número y el recipiente.', 'Tres naranjas y una botella de jugo.')],
      ],
      'Contar la comida': [
        ['Paso a paso: elegir a, an o some',
          mira('Para escoger **a**, **an** o **some** haz dos preguntas.', [['___ egg', '___ carrot'], ['___ lemons', '___ sugar']], [
            ['Primera pregunta: ¿es una sola cosa o varias?', []],
            ['«Egg» es una y empieza con sonido de vocal: «an egg».', [0], { 0: 'an' }],
            ['«Carrot» es una y empieza con consonante: «a carrot».', [1], { 0: 'a' }],
            ['«Lemons», limones, son varios: «some lemons».', [2], { 1: 'some' }],
            ['«Sugar» no se cuenta: «some sugar», un poco de azúcar.', [3], { 1: 'some' }],
          ], 'Una con vocal: an. Una con consonante: a. Varias o sin contar: some.'),
          mira('Cuidado: a veces la **palabra del medio** decide.', [['a bag of onions'], ['an apple pie'], ['some cheese'], ['a big egg']], [
            ['«A bag of onions»: se cuenta la bolsa, una sola, así que «a».', [0]],
            ['«An apple pie», un pastel de manzana: sigue «apple», vocal, y va «an».', [1]],
            ['«Cheese», queso, no se cuenta: «some cheese».', [2]],
            ['«A big egg»: lo que sigue es «big», que empieza con b: «a».', [3]],
          ], 'Mira la palabra que va justo después de a o an.'),
          margen('Escoge a, an o some para cada una.', ['some', 'an', 'a'], [1, 2, 0], ['___ orange', '___ mango', '___ carrots'], 'Cuenta y escucha el primer sonido.', 'An orange, a mango y some carrots.'),
          toca('Toca las que están **bien** escritas.', [0, 3], ['some water', 'a onion', 'an carrots', 'an egg'], 'Revisa el número y el sonido con que empieza.', '«Some water» y «an egg» están bien.')],
      ],
      'En la tienda: precios': [
        ['Paso a paso: leer un precio',
          mira('En Colombia los precios van en **miles**. En inglés: **thousand**.', [['one thousand', 'six thousand'], ['seven thousand pesos'], ['The bread costs', 'nine thousand pesos.']], [
            ['«Thousand», «záusand», es mil. «One thousand» es mil.', [0]],
            ['El número va antes: «six thousand» es seis mil.', [1]],
            ['«Seven thousand pesos»: siete mil pesos.', [2]],
            ['«Costs», «costs», es cuesta. El pan cuesta nueve mil.', [3, 4]],
            ['Para leer un precio, busca la palabra antes de «thousand».', [1, 2, 4]],
          ], 'thousand es mil; el número de antes dice cuántos miles.'),
          mira('Después se **paga** y se agradece.', [['The mangoes are', 'one thousand pesos.'], ['They are cheap.'], ['He pays.'], ['Thank you!']], [
            ['«Are» va con varios: los mangos valen mil pesos.', [0, 1]],
            ['«They are cheap»: son baratos.', [2]],
            ['«Pay», «péi», es pagar: él paga.', [3]],
            ['«Thank you», «zenk yu», es gracias.', [4]],
            ['«Then», luego, une lo que pasa después: paga y luego da las gracias.', [3, 4]],
          ], 'pay pagar, thank you gracias, are + cosas en plural.'),
          margen('Pon al margen cuánto vale cada cosa.', ['$7 000', '$6 000', '$1 000'], [1, 0, 2], ['The cheese is six thousand pesos.', 'The coffee is seven thousand pesos.', 'The lemon is one thousand pesos.'], 'Busca la palabra del número antes de «thousand».', 'Six es 6, seven es 7 y one es 1 mil.'),
          toca('«The juice is eight thousand pesos.» Toca cuánto vale.', [2], ['$18 000', '$800', '$8 000'], '«Eight» es ocho.', '«Eight thousand» son ocho mil.')],
        ['Paso a paso: pedir en la mesa',
          mira('En un restaurante se **pide** con cortesía.', [['restaurant', 'waiter'], ['table', 'hungry'], ['I would like', 'a salad, please.'], ["I'd like a salad."]], [
            ['«Restaurant» es restaurante y «waiter», «uéiter», mesero.', [0, 1]],
            ['«Table», «téibol», es mesa, y «hungry», con hambre.', [2, 3]],
            ['«I would like», «ai ud laik», es quisiera.', [4, 5]],
            ['Corto: «I\'d like», «aid laik». Es lo mismo.', [6]],
            ['«Please», «plis», es por favor, y va al final.', [5]],
          ], 'restaurant, waiter mesero, table mesa, hungry con hambre; I would like es quisiera.'),
          mira('Antes de pedir, hay que **sentarse**.', [['They sit', 'at a small table.'], ['At home,', 'she helps.'], ['This week']], [
            ['«Sit», «sit», es sentarse: «they sit», ellos se sientan.', [0]],
            ['«A small table», una mesa pequeña: «small», «smol».', [1]],
            ['«At home» es en casa.', [2]],
            ['«Helps», «jelps», ayuda: ella ayuda.', [3]],
            ['«This week», «dis uik», es esta semana.', [4]],
          ], 'sit sentarse, small pequeña, at home en casa, helps ayuda, this week esta semana.'),
          mira('Los **platos** y cómo decir lo que **no** quieres.', [['chicken', 'fish', 'meat'], ['soup', 'salad', 'rice'], ['rice with chicken'], ['No meat,', 'thank you.']], [
            ['«Chicken», «chíken», es pollo; «fish», «fish», pescado; «meat», «mit», carne.', [0, 1, 2]],
            ['«Soup», «sup», sopa; «salad», «sálad», ensalada.', [3, 4, 5]],
            ['«With», «uiz», es con: «rice with chicken», arroz con pollo.', [6]],
            ['«No meat» quiere decir sin carne: no la traigan.', [7, 8]],
            ['«His mother» es la mamá de él; «Andrés and his mother», dos pedidos.', []],
          ], 'chicken pollo, fish pescado, meat carne, soup sopa, salad ensalada, with con, no sin.'),
          margen('«I\'d like meat with potatoes. No soup, thank you.» Pon al margen si se sirve.', ['sí, la pide', 'no la quiere', 'sí, con la carne'], [2, 0, 1], ['potatoes', 'meat', 'soup'], 'La palabra «No» quita una comida; «with» la acompaña.', 'La carne con papas se sirve; la sopa no.'),
          toca('Toca la forma **más cortés** de pedir un té.', [2], [['Tea!'], ['I want tea.'], ["I'd like a cup of tea, please."]], 'Busca «please» y la expresión que quiere decir quisiera.', '«I\'d like…, please» es la forma cortés.')],
      ],
      'Más difícil: dónde se guarda': [
        ['Paso a paso: preguntar al comprar',
          mira('Dos preguntas útiles al comprar: el **precio** y **pedir** algo.', [['How much', 'is', 'the cheese?'], ['How much', 'are', 'the mangoes?']], [
            ['Primero «How much», cuánto.', [0, 3]],
            ['Después el verbo: «is» para una sola cosa.', [1]],
            ['«Are» para varias cosas: los mangos.', [4]],
            ['Al final la cosa por la que preguntas.', [2, 5]],
            ['El orden es siempre: How much, is o are, la cosa.', [0, 1, 2]],
          ], 'How much + is (una) o are (varias) + la cosa.'),
          mira('Para **pedir**: **Can I have…?** quiere decir «¿me da…?».', [['Can I', 'have', 'a bottle of water,', 'please?']], [
            ['«Can I», «ken ai», es ¿puedo?', [0]],
            ['«Have», «jav», aquí es llevar o tomar.', [1]],
            ['Después, lo que quieres: una botella de agua.', [2]],
            ['Al final se pone «please», por favor.', [3]],
            ['Después de «can» el verbo va sin «s»: «have».', [1]],
          ], 'Can I have + lo que quieres + please.'),
          xpHaz('fichas', 'Arma la pregunta del precio de **las zanahorias**.', { slots: [{ x: 62, y: 50, w: 110 }, { x: 160, y: 50, w: 64 }, { x: 268, y: 50, w: 128 }], fichas: ['How much', 'are', 'the carrots?', 'is'], meta: ['How much', 'are', 'the carrots?'], alto: 100, pista: 'Las zanahorias son varias.' }, '«How much are the carrots?»'),
          toca('Toca la petición **bien** armada.', [1], [['I can have a tea?'], ['Can I have a tea, please?'], ['Can I has a tea?']], 'Empieza con «Can I» y el verbo va sin «s».', '«Can I have a tea, please?»')],
        ['Errores comunes',
          mira('Tres errores que se repiten. Mira bien cada **par**.', [['How much', 'How many'], ['an apple', 'a apple'], ['two mango', 'two mangoes']], [
            ['Para el precio se usa «How much», no «How many» (cuántos).', [0], { 0: 'precio: much' }],
            ['Antes de sonido de vocal va «an», no «a».', [2], { 1: 'an' }],
            ['Con dos o más la palabra lleva «s» o «es»: «two mangoes».', [5], { 2: 'plural' }],
            ['«I like» es me gusta; «I would like» es quisiera.', []],
            ['«I do not like carrots»: no me gustan las zanahorias. «Favourite», favorito.', []],
          ], 'How much para precio, an antes de vocal, plural con s; like gustar y would like quisiera.'),
          margen('Pon al margen qué quiere decir.', ['mi favorita', 'no me gusta', 'quisiera'], [2, 0, 1], ['I would like soup.', 'My favourite fruit is the mango.', 'I do not like fish.'], 'Busca «would», «favourite» y «not».', 'Would like quisiera, favourite favorita, do not like no me gusta.')],
      ],
    },
    practica: {
      'Paso a paso: leer una lista': ['ew-canasta', 'genero-o-cita'],
      'Paso a paso: elegir a, an o some': ['llena-hueco'],
      'Paso a paso: leer un precio': ['ew-precios'],
      'Paso a paso: pedir en la mesa': ['ew-pedido'],
      'Más difícil: dónde se guarda': ['ew-nevera'],
      'Paso a paso: preguntar al comprar': ['ew-frase'],
    },
    cierre: 'Ya sabes hacer mercado en inglés: listas, cantidades, precios, pedidos y preguntas.',
  });

  // ====================================================================================================== 2 · body
  xpDetalla('icf-en-palabras-2', {
    antes: [
      ['Desde cero: sentirse mal',
        mira('Empecemos desde cero. A veces el cuerpo **no está bien**. Estas palabras lo cuentan.', [['sick', 'healthy'], ['Monday morning'], ['school nurse'], ['busy']], [
          ['«Sick», «sik», es enfermo. Lo contrario es «healthy», «jélzi», sano.', [0, 1]],
          ['«Monday morning» es el lunes por la mañana.', [2]],
          ['«School nurse», la enfermera del colegio. «Nurse», «ners», ya la conoces.', [3]],
          ['«Busy», ocupada: tiene mucho que hacer.', [4]],
          ['«Mrs. Lara» es la señora Lara.', []],
        ], 'sick enfermo, healthy sano, school nurse enfermera del colegio, busy ocupada.'),
        mira('Lo que **pasa** en la enfermería.', [['Many students', 'wait.'], ['They sit', 'on the chairs.'], ['near her door'], ['She asks.', 'He says.']], [
          ['«Many», «méni», es muchos; «wait», «uéit», esperar.', [0, 1]],
          ['«Sit», «sit», es sentarse: se sientan en las sillas.', [2, 3]],
          ['«Near her door», «nir», cerca de su puerta.', [4]],
          ['«Ask», «ask», es preguntar, y «say», decir: ella pregunta, él dice.', [5, 6]],
          ['«Her» es de ella y «his», de él.', [4]],
        ], 'many muchos, wait esperar, sit sentarse, near cerca, ask preguntar, say decir.'),
        mira('La pregunta de la enfermera y las **respuestas** típicas.', [['What is the matter?'], ['I am sick.'], ['I am very hot.'], ['I cannot walk well.', 'because…']], [
          ['«What is the matter?», «uót is de máter», es ¿qué te pasa?', [0]],
          ['«I am sick»: estoy enfermo.', [1]],
          ['«I am very hot»: tengo mucho calor. «Hot» también es caliente.', [2]],
          ['«Cannot walk well»: no puedo caminar bien. «Because», «bicós», es porque.', [3, 4]],
          ['«Comes in» es entra: «Luis comes in», Luis entra.', []],
        ], 'What is the matter? ¿qué te pasa?; hot caliente; cannot no poder; because porque.'),
        margen('Pon al margen qué quiere decir.', ['porque', 'sano', 'esperar'], [2, 0, 1], ['wait', 'because', 'healthy'], 'Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.', 'Wait esperar, because porque y healthy sano.')],
    ],
    luego: {
      'Las partes del cuerpo': [
        ['Paso a paso: nombrar cada parte',
          mira('Del **cuello** a las **manos**, parte por parte.', [['neck', 'shoulder', 'back'], ['arm', 'hand', 'finger'], ['stomach'], ['leg', 'knee', 'foot']], [
            ['«Shoulder», «shóulder», es hombro, y «back», «bak», la espalda.', [1, 2]],
            ['«Finger», «fínguer», es un dedo de la mano.', [5]],
            ['«Knee», «ni», es la rodilla: la «k» no suena.', [8]],
            ['«Arm» y «hand» van juntos: la mano termina el brazo.', [3, 4]],
            ['Abajo: «leg», pierna; «knee», rodilla; «foot», pie.', [7, 8, 9]],
          ], 'neck cuello, shoulder hombro, back espalda, finger dedo, knee rodilla (la k no suena).'),
          mira('Truco: aprende cada parte con **algo que hace**.', [['I see', 'with my eyes.'], ['I hear', 'with my ears.'], ['I write', 'with my hand.'], ['I walk', 'with my legs.']], [
            ['«I see», «ai si», veo: con los ojos, «eyes».', [0, 1]],
            ['«I hear», «ai jir», oigo: con las orejas, «ears».', [2, 3]],
            ['«I write», «ai ráit», escribo: con la mano, «hand».', [4, 5]],
            ['«I walk», camino: con las piernas, «legs».', [6, 7]],
            ['Haz el movimiento y di la palabra en voz alta.', []],
          ], 'Une cada parte con su acción: ver, oír, escribir y caminar.'),
          margen('Pon al margen qué parte es.', ['rodilla', 'hombro', 'dedo'], [1, 2, 0], ['shoulder', 'finger', 'knee'], 'Una dobla la pierna, otra une el brazo y otra está en la mano.', 'Shoulder hombro, finger dedo y knee rodilla.'),
          toca('Toca las partes que **no** están en la pierna.', [1, 3], ['knee', 'neck', 'foot', 'back'], 'Dos de estas quedan arriba de la cintura.', '«Neck», cuello, y «back», espalda, no son de la pierna.')],
      ],
      'Me duele': [
        ['Paso a paso: hurt o hurts',
          mira('Escoger **hurt** o **hurts**: cuenta cuántas partes duelen.', [['My back', '___.'], ['Her legs', '___.'], ['His eye', '___.']], [
            ['«My back» es una espalda: «My back hurts».', [0, 1], { 0: 'hurts' }],
            ['«Her legs», sus piernas, son dos: «Her legs hurt».', [2, 3], { 1: 'hurt' }],
            ['«His eye», un ojo: «His eye hurts».', [4, 5], { 2: 'hurts' }],
            ['«Teeth» y «feet» son plurales, aunque no lleven «s».', []],
            ['Entonces con ellos va «hurt».', []],
          ], 'Una parte: hurts. Varias (también teeth y feet): hurt.'),
          mira('Los **nombres de los males** van con **I have a**.', [['a headache', 'a toothache'], ['a stomach ache'], ['a cough', 'a cold'], ['He has', 'a cold.']], [
            ['«Headache» es dolor de cabeza; «toothache», «túzeik», dolor de muela.', [0, 1]],
            ['«Stomach ache», dolor de estómago. «Ache», «éik», es dolor.', [2]],
            ['«Cough», «cof», es tos; «cold», «cóuld», gripa o resfriado.', [3, 4]],
            ['«Fever», «fíver», es fiebre: también va con «I have a».', []],
            ['Con he o she se dice «has»: «He has a cold».', [5, 6]],
          ], 'I have a headache, a toothache, a cough, a cold o a fever; he y she: has.'),
          margen('Pon al margen qué siente.', ['dolor de muela', 'tos', 'gripa'], [1, 2, 0], ['I have a cough.', 'I have a cold.', 'I have a toothache.'], '«Tooth» es muela o diente.', 'Cough tos, cold gripa y toothache dolor de muela.'),
          toca('Toca la oración correcta: duelen **los dedos**.', [2], [['My finger hurt.'], ['My fingers hurts.'], ['My fingers hurt.']], 'Son varios dedos.', '«My fingers hurt».')],
      ],
      'Quién atiende': [
        ['Paso a paso: ¿a quién voy?',
          mira('Haz una pregunta: ¿son los **dientes**, estoy **enfermo** o quiero **comprar**?', [['teeth', '→ dentist'], ['I am ill.', '→ doctor'], ['I want to buy…', '→ pharmacist']], [
            ['Dientes y muelas van donde el «dentist».', [0, 1]],
            ['Si te sientes mal en todo el cuerpo, va el «doctor».', [2, 3]],
            ['«Ill» es otra palabra para enfermo.', [2]],
            ['«I want to buy» es quiero comprar: va donde el «pharmacist».', [4, 5]],
            ['«Everybody», «évribodi», es todos: la enfermera ayuda a todos.', []],
          ], 'Dientes: dentist. Enfermo: doctor. Comprar remedios: pharmacist.'),
          mira('Los **remedios** que se compran.', [['medicine', 'pill'], ['syrup', 'a box of pills'], ['ice']], [
            ['«Medicine», «médisin», es remedio.', [0]],
            ['«Pill», «pil», es pastilla, y «syrup», «sírop», jarabe.', [1, 2]],
            ['«A box of pills», una caja de pastillas.', [3]],
            ['«Ice», «áis», es hielo: baja la hinchazón de un golpe.', [4]],
            ['«Help», ayudar, «give», dar y «put», poner: lo que hace la enfermera.', []],
          ], 'medicine remedio, pill pastilla, syrup jarabe, ice hielo.'),
          margen('Pon al margen a quién vas.', ['pharmacist', 'dentist', 'doctor'], [1, 2, 0], ['My teeth are bad.', 'I feel very ill.', 'I need to buy pills.'], 'Dientes, todo el cuerpo o comprar.', 'Dientes: dentist; mal: doctor; comprar: pharmacist.'),
          toca('Toca lo que se **toma con cuchara**.', [1], ['pill', 'syrup', 'ice'], 'Es un líquido para la tos.', '«Syrup», jarabe.')],
        ['Paso a paso: la receta y la hora',
          mira('La receta dice **cada cuánto** se toma el remedio.', [['Take one pill', 'every three hours.'], ['once a day'], ['twice a day'], ['after lunch', 'before dinner']], [
            ['«Take» es toma; «every», «évri», es cada: cada tres horas.', [0, 1]],
            ['«Once», «uáns», es una vez: una vez al día.', [2]],
            ['«Twice», «tuáis», dos veces.', [3]],
            ['«After», «áfter», después; «before», «bifór», antes.', [4, 5]],
            ['Tres veces es «three times».', []],
          ], 'every cada; once una vez, twice dos veces; after después, before antes.'),
          mDib(tomas, 'Se **cuenta** desde la primera toma, sumando el mismo número de horas.', { n: 0, i: 8, c: 4, t: '', r: '' }, [
            ['«Every four hours», cada cuatro horas, empezando a las 8:00.', { t: 'every four hours', n: 0 }],
            ['La primera pastilla es a las 8:00.', { n: 1, r: '8:00' }],
            ['Cuatro horas más: 12:00.', { n: 2, r: '8:00 + 4 = 12:00' }],
            ['Se suman otras cuatro horas y salen las 16:00.', { n: 3, r: '12:00 + 4 = 16:00' }],
            ['Para saber la siguiente, suma las horas otra vez.', { r: '8:00 · 12:00 · 16:00' }],
          ], 'Suma el número de horas desde cada toma para hallar la siguiente.', 160),
          mira('Otras palabras de la receta del médico.', [['Tomorrow', 'sees'], ['first pill', 'rest'], ['Drink water.'], ['in bed', 'breakfast and dinner']], [
            ['«Tomorrow», «tumórou», es mañana (el día que sigue).', [0]],
            ['«The doctor sees Luis»: el médico atiende a Luis.', [1]],
            ['«First», primera; «rest», descansar.', [2, 3]],
            ['«Drink», tomar un líquido: «Drink water».', [4]],
            ['«In bed», en cama; «breakfast», desayuno, y «dinner», comida de la noche.', [5, 6]],
          ], 'tomorrow mañana, sees atiende, rest descansar, drink tomar, breakfast desayuno, dinner cena.'),
          margen('Pon al margen cuántas veces.', ['2 veces al día', '3 veces al día', '1 vez al día'], [2, 0, 1], ['Take it once a day.', 'Take it twice a day.', 'Take it three times a day.'], 'Once, twice y three times.', 'Once 1, twice 2 y three times 3.')],
      ],
      'Más difícil: las órdenes del cuerpo': [
        ['Paso a paso: obedecer una orden',
          mira('Tres verbos de **movimiento** y los dos **lados**.', [['raise', 'bend', 'put'], ['left', 'right'], ['Raise your left hand.']], [
            ['«Raise», «réis», es levantar.', [0]],
            ['«Bend», «bend», es doblar.', [1]],
            ['«Put», poner: «put your hand on your back».', [2]],
            ['«Left», «left», izquierda, y «right», «ráit», derecha.', [3, 4]],
            ['«Raise your left hand»: levanta tu mano izquierda.', [5]],
          ], 'raise levanta, bend dobla, put pon; left izquierda, right derecha.'),
          mira('Lee la orden en **tres pasos**: verbo, lado y parte.', [['Put', 'your right', 'hand', 'on your stomach.']], [
            ['Primero el verbo: «Put», pon.', [0]],
            ['Luego el lado: «your right», tu derecha.', [1]],
            ['Después la parte: «hand», mano.', [2]],
            ['Y dónde: «on your stomach», sobre el estómago.', [3]],
            ['Junto: pon tu mano derecha en el estómago.', [0, 1, 2, 3]],
          ], 'Verbo, lado, parte y lugar: así se lee una orden.'),
          mira('En el gimnasio, la orden se da al **grupo** y después se lavan las manos.', [['gym', 'other students'], ['The teacher says:'], ['Then', 'they wash', 'their hands.']], [
            ['«Gym», «yim», es el gimnasio; «other», «áder», los otros.', [0, 1]],
            ['«The teacher says»: el profesor dice.', [2]],
            ['«Then», luego; «wash», «uósh», lavar.', [3, 4]],
            ['«Their hands», las manos de ellos.', [5]],
            ['«Some water» es un poco de agua: «drink some water».', []],
          ], 'gym gimnasio, other otros, wash lavar, their de ellos.'),
          margen('Pon al margen qué pide cada orden.', ['dobla el brazo derecho', 'levanta el pie izquierdo', 'toca tu espalda'], [1, 0, 2], ['Raise your left foot.', 'Bend your right arm.', 'Touch your back.'], 'Mira el verbo y luego el lado.', 'Raise levanta, bend dobla y touch toca.'),
          toca('Toca la orden: **dobla la rodilla derecha**.', [1], [['Raise your right knee.'], ['Bend your right knee.'], ['Bend your left arm.']], 'Doblar es «bend»; derecha, «right».', '«Bend your right knee».')],
        ['Errores comunes',
          mira('Tres confusiones muy comunes. Compara cada **par**.', [['left', 'right'], ['hand', 'head'], ['tooth', 'teeth']], [
            ['«Left» es izquierda y «right», derecha. Míralas bien antes de moverte.', [0, 1]],
            ['«Hand» es mano y «head», cabeza: se parecen pero no son iguales.', [2, 3]],
            ['Un diente es «tooth»; varios, «teeth».', [4, 5]],
            ['En inglés se dice «my», «your» o «his» antes de la parte.', []],
            ['No digas «The head hurts me»: di «My head hurts».', []],
          ], 'left/right, hand/head, tooth/teeth: míralas con cuidado.'),
          margen('Pon al margen qué es cada palabra.', ['cabeza', 'dientes', 'mano'], [2, 0, 1], ['hand', 'head', 'teeth'], 'Dos se parecen: mira las letras del medio.', 'Hand mano, head cabeza y teeth dientes.')],
      ],
    },
    practica: {
      'Paso a paso: nombrar cada parte': ['ew-silueta', 'genero-o-cita'],
      'Paso a paso: hurt o hurts': ['ew-duele', 'llena-hueco'],
      'Paso a paso: ¿a quién voy?': ['ew-atiende'],
      'Paso a paso: la receta y la hora': ['ew-pastillas'],
      'Paso a paso: obedecer una orden': ['ew-muneco'],
    },
    cierre: 'Ya puedes decir qué te duele, buscar ayuda, leer una receta y seguir órdenes.',
  });

  // ====================================================================================================== 3 · clothes
  xpDetalla('icf-en-palabras-3', {
    antes: [
      ['Desde cero: el cielo y la ropa',
        mira('Empecemos desde cero. La ropa depende del **clima**: del calor o del frío.', [['It is hot.'], ['It is cold.'], ['The weather', 'is different.'], ['trip']], [
          ['«It is hot», «it is jot»: hace calor.', [0]],
          ['«It is cold», «cóuld»: hace frío.', [1]],
          ['«Weather», «uéder», es el clima; «different», diferente.', [2, 3]],
          ['«Trip», «trip», es un viaje corto o paseo.', [4]],
          ['Cuando viajas a otra ciudad, el clima cambia y la ropa también.', [4]],
        ], 'hot calor, cold frío, weather clima, different diferente, trip viaje.'),
        mira('Estas palabras cuentan un **viaje**.', [['My family', 'is on a trip.'], ['On Friday', 'we are in Neiva.'], ['because', 'I need']], [
          ['«My family», mi familia; «is on a trip», está de viaje.', [0, 1]],
          ['«On Friday», el viernes, estamos en Neiva.', [2, 3]],
          ['«We» ya lo viste: es nosotros.', [3]],
          ['«Because», porque, da la razón.', [4]],
          ['«I need», necesito: lo que hace falta llevar.', [5]],
        ], 'family familia, because porque, I need necesito, on + día.'),
        toca('Toca la frase que dice que hace **frío**.', [1], [['It is hot.'], ['It is cold.'], ['It is a trip.']], 'La palabra del frío empieza con «c».', '«It is cold».')],
    ],
    luego: {
      'La ropa': [
        ['Paso a paso: vestir a alguien',
          mira('Cada prenda va en una **parte** del cuerpo.', [['head:', 'cap, hat'], ['top:', 'shirt, sweater'], ['legs:', 'trousers, skirt'], ['feet:', 'socks, shoes']], [
            ['En la cabeza: «cap», gorra, o «hat», «jat», sombrero.', [0, 1]],
            ['Arriba: camiseta, camisa, saco o chaqueta.', [2, 3]],
            ['En las piernas: pantalón, pantaloneta o falda.', [4, 5]],
            ['En los pies: medias, zapatos, botas o sandalias.', [6, 7]],
            ['«Sandals», «sándals», son sandalias; «dress», «dres», un vestido.', []],
          ], 'Cabeza: cap, hat. Arriba: shirt, sweater. Piernas: trousers, skirt. Pies: shoes, sandals.'),
          mira('Algunas prendas del **frío** y de la **lluvia**.', [['gloves', 'scarf'], ['raincoat', 'umbrella'], ['sunglasses', 'swimsuit']], [
            ['«Gloves», «glavs», son guantes, y «scarf», «scarf», bufanda.', [0, 1]],
            ['«Raincoat», «réinkout», impermeable; «umbrella», «ambréla», paraguas.', [2, 3]],
            ['«Sunglasses», gafas de sol, y «swimsuit», «suímsut», vestido de baño.', [4, 5]],
            ['«Rain» es lluvia y «coat» abrigo: abrigo para la lluvia.', [2]],
          ], 'gloves guantes, scarf bufanda, raincoat impermeable, umbrella paraguas, sunglasses gafas de sol.'),
          margen('Pon al margen dónde se pone.', ['en las manos', 'en los pies', 'en el cuello'], [1, 2, 0], ['boots', 'scarf', 'gloves'], 'Una es para los dedos, otra para caminar y otra para el cuello.', 'Boots pies, scarf cuello y gloves manos.'),
          mira('Algunas prendas van en **pareja** y siempre se escriben en plural.', [['shoes', 'socks', 'boots'], ['gloves', 'sunglasses'], ['two pairs of socks'], ['trousers', 'shorts']], [
            ['«Shoes», «socks» y «boots» llegan de a dos: llevan «s».', [0, 1, 2]],
            ['«Gloves» y «sunglasses» también.', [3, 4]],
            ['Para contar parejas se usa «pairs of», «pérs ov», pares de.', [5]],
            ['«Two pairs of socks» son dos pares de medias.', [5]],
            ['«Trousers» y «shorts» son una sola prenda, pero se dicen en plural.', [6, 7]],
          ], 'Zapatos, medias y guantes van en pares; trousers y shorts se dicen en plural.'),
          toca('Toca las prendas de las **piernas**.', [0, 2], ['skirt', 'hat', 'trousers', 'scarf'], 'Van de la cintura hacia abajo.', 'Skirt y trousers van en las piernas.')],
      ],
      'Los colores': [
        ['Paso a paso: color y prenda',
          mira('Para entender un pedido, primero la **prenda** y después su **color**.', [['a grey skirt'], ['red boots'], ['a blue sweater'], ['a long dress']], [
            ['«A grey skirt»: la cosa es falda; el color, gris.', [0]],
            ['«Red boots»: botas rojas. Con plural no lleva «a».', [1]],
            ['«A blue sweater»: un saco azul.', [2]],
            ['«A long dress»: un vestido largo; «long», largo, va igual que un color.', [3]],
            ['La última palabra es la cosa; las de antes la describen.', [0, 1, 2, 3]],
          ], 'La cosa va al final: primero color o forma, después la prenda.'),
          mira('Con «she» o «he», también se usa **takes**: lleva consigo.', [['She takes', 'a white scarf.'], ['He takes', 'a black umbrella.'], ['the jacket']], [
            ['«Takes», «téiks», es lleva: ella lleva consigo.', [0]],
            ['«A white scarf» es una bufanda blanca.', [1]],
            ['«He takes a black umbrella»: él lleva un paraguas negro.', [2, 3]],
            ['«The» es el o la: «the jacket», la chaqueta.', [4]],
          ], 'takes quiere decir lleva consigo: el color va antes de la cosa.'),
          mira('A veces hay **varias** prendas en una sola oración.', [['She wears', 'a white shirt,', 'pink shorts', 'and brown shoes.']], [
            ['«She wears»: ella lleva puesto. Con «she», «wears» con «s».', [0]],
            ['«A white shirt» es una camisa blanca.', [1]],
            ['«Pink shorts» es una pantaloneta rosada.', [2]],
            ['«And», y, antes del último: zapatos café.', [3]],
            ['Cada color pertenece solo a la prenda que sigue.', [1, 2, 3]],
          ], 'Cada color describe solo la prenda que viene justo después.'),
          margen('¿De qué color es cada prenda? «a black hat, green socks and a yellow jacket»', ['amarilla', 'negro', 'verdes'], [1, 2, 0], ['the hat', 'the socks', 'the jacket'], 'El color está justo antes de la prenda.', 'Hat negro, socks verdes y jacket amarilla.'),
          xpHaz('fichas', 'Arma: **unos zapatos negros**.', { slots: [{ x: 110, y: 50, w: 110 }, { x: 230, y: 50, w: 110 }], fichas: ['black', 'shoes', 'brown'], meta: ['black', 'shoes'], alto: 100, pista: 'Primero va el color.' }, '«Black shoes»: color y después cosa.')],
      ],
      'El clima': [
        ['Paso a paso: leer el clima',
          mira('Dos palabras juntas: cómo se **siente** y qué pasa en el **cielo**.', [['warm', 'cool'], ['It is warm', 'and cloudy.'], ['It is cool', 'and windy.']], [
            ['«Warm», «uorm», tibio o cálido; «cool», «cul», fresco.', [0, 1]],
            ['«It is warm and cloudy»: está cálido y nublado.', [2, 3]],
            ['La primera palabra habla del aire; la segunda, del cielo.', [2, 3]],
            ['«It is cool and windy»: está fresco y ventoso.', [4, 5]],
            ['«And», y, une las dos.', [3, 5]],
          ], 'warm cálido, cool fresco; la frase dice temperatura y cielo.'),
          mDib(cielo2, 'La misma frase se puede **ver** en un dibujo.', { c: 0, t: 0, r: '' }, [
            ['«Warm and sunny»: calor suave y sol.', { c: 0, t: 2, r: 'warm and sunny' }],
            ['«Cool and cloudy»: fresco y con nubes.', { c: 1, t: 1, r: 'cool and cloudy' }],
            ['«Hot and windy»: mucho calor y viento.', { c: 3, t: 3, r: 'hot and windy' }],
            ['El termómetro sube con «hot» y baja con «cold».', { c: 1, t: 1, r: 'cold < cool < warm < hot' }],
          ], 'De menos a más calor: cold, cool, warm, hot.', 180),
          margen('Pon al margen qué clima es.', ['frío y con viento', 'cálido y con sol', 'fresco y con nubes'], [1, 2, 0], ['It is warm and sunny.', 'It is cool and cloudy.', 'It is cold and windy.'], 'Mira las dos palabras de cada frase.', 'Warm cálido, cool fresco y cold frío.'),
          toca('Toca la palabra **más caliente**.', [3], ['cold', 'cool', 'warm', 'hot'], 'Ordénalas de frío a calor.', '«Hot» es la más caliente.')],
        ['Paso a paso: empacar la maleta',
          mira('**Pack** es empacar: meter la ropa en la **maleta**.', [['suitcase', 'small', 'full'], ['I pack', 'my scarf.'], ['I do not pack', 'my skirt,'], ['because', 'it is big.']], [
            ['«Suitcase», «sútkeis», maleta; «small», pequeña; «full», llena.', [0, 1, 2]],
            ['«I pack my scarf»: empaco mi bufanda.', [3, 4]],
            ['«I do not pack my skirt»: no empaco mi falda.', [5, 6]],
            ['Lo que va después de «do not pack» se queda en casa.', [5, 6]],
            ['«Two pairs of», dos pares de: «two pairs of gloves».', []],
          ], 'pack empacar, suitcase maleta, small pequeña, full llena; do not pack no empaco.'),
          mira('Una lista larga con **comas** y «**or**».', [['I pack', 'a hat, gloves and a scarf.'], ['I do not pack', 'my shorts', 'or my sandals.']], [
            ['Las comas separan las cosas que sí van.', [0, 1]],
            ['«And» agrega la última.', [1]],
            ['Con «do not», la «or» suma otra cosa que tampoco va.', [2, 4]],
            ['Ni pantaloneta ni sandalias se empacan.', [3, 4]],
          ], 'Con do not, or quiere decir que tampoco va esa otra cosa.'),
          margen('«I pack my boots. I do not pack my cap.» ¿Dónde va cada cosa?', ['en casa', 'en la maleta'], [1, 0], ['boots', 'cap'], 'Busca «do not» antes de cada una.', 'Las botas van; la gorra se queda.')],
      ],
      'Más difícil: vestirse paso a paso': [
        ['Paso a paso: las preguntas y órdenes',
          mira('Así se **pregunta** por el clima y así se **manda** a vestirse.', [['What is', 'the weather like?'], ['It is', 'rainy.'], ['Put on', 'your raincoat.'], ['Do not take off', 'your gloves.']], [
            ['«What is the weather like?»: ¿cómo está el clima?', [0, 1]],
            ['La respuesta: «It is rainy».', [2, 3]],
            ['«Put on your raincoat»: ponte el impermeable.', [4, 5]],
            ['«Do not take off your gloves»: no te quites los guantes.', [6, 7]],
            ['«Mum», mamá, y «airport», «érport», aeropuerto.', []],
          ], 'What is the weather like? pregunta el clima; put on ponte; do not take off no te quites.'),
          mira('Verbos de la mañana: **gets dressed** y **puts on**.', [['My sister', 'gets dressed', 'quickly.'], ['She puts on', 'her skirt.'], ['little', 'slowly']], [
            ['«Gets dressed»: se viste. Con ella o él lleva «s».', [0, 1, 2]],
            ['«Puts on her skirt»: se pone la falda.', [3, 4]],
            ['«Little», pequeño o menor: «little brother».', [5]],
            ['«Slowly», «slóuli», despacio; «quickly», rápido.', [6, 2]],
            ['«Your town», tu pueblo; «here», aquí.', []],
          ], 'gets dressed se viste, puts on se pone, little pequeño, slowly despacio.'),
          margen('Pon al margen qué quiere decir.', ['ponte los zapatos', 'no te quites el saco', '¿cómo está el clima?'], [2, 1, 0], ['What is the weather like?', 'Do not take off your sweater.', 'Put on your shoes.'], 'Mira cuál es pregunta y cuál lleva «Do not».', 'Pregunta por el clima, prohíbe quitar y pide ponerse.')],
        ['Errores comunes',
          mira('Tres errores que se repiten con la ropa.', [['a shirt blue', 'a blue shirt'], ['a trousers', 'trousers'], ['I wear', 'She wears']], [
            ['El color va antes: «a blue shirt».', [1], { 0: 'bien' }],
            ['«Trousers» ya es plural: sin «a».', [3], { 1: 'bien' }],
            ['Con «I», «wear»; con «she», «wears».', [4, 5]],
            ['«It is» sirve para el clima: «It is sunny», no «Is sunny».', []],
          ], 'Color antes de la cosa; trousers sin a; she wears con s.'),
          toca('Toca la frase **bien** escrita.', [2], [['She wear a dress.'], ['She wears a dress green.'], ['She wears a green dress.']], 'Revisa la «s» y el orden del color.', '«She wears a green dress».')],
      ],
    },
    practica: {
      'Paso a paso: color y prenda': ['ew-viste', 'ew-pinta'],
      'Paso a paso: leer el clima': ['genero-o-cita', 'ew-clima'],
      'Paso a paso: empacar la maleta': ['ew-maleta'],
      'Más difícil: vestirse paso a paso': ['pasos-del-proceso'],
      'Paso a paso: las preguntas y órdenes': ['llena-hueco'],
    },
    cierre: 'Ya puedes nombrar la ropa y los colores, hablar del clima y vestirte en orden.',
  });

  // ====================================================================================================== 4 · town
  xpDetalla('icf-en-palabras-4', {
    antes: [
      ['Desde cero: salir de la casa',
        mira('Empecemos desde cero. Salir al **pueblo** trae palabras nuevas.', [['Welcome!'], ['visit'], ['holiday'], ['to find', 'To find the bank…']], [
          ['«Welcome», «uélcom», es bienvenidos.', [0]],
          ['«Visit», «vísit», visitar: ir a conocer.', [1]],
          ['«Holiday», «jólidei», vacaciones o día de fiesta.', [2]],
          ['«To find» es para encontrar: «To find the bank», para encontrar el banco.', [3, 4]],
          ['«On holiday», de vacaciones.', [2]],
        ], 'welcome bienvenidos, visit visitar, holiday vacaciones, to find para encontrar.'),
        mira('Para contar y **ordenar** cosas en la calle.', [['four places'], ['first', 'second'], ['next', 'on the left'], ['weekend', 'fun']], [
          ['«Places», «pléises», son lugares.', [0]],
          ['«First», primero; «second», «sécond», segundo.', [1, 2]],
          ['«Next», siguiente; «on the left», a la izquierda.', [3, 4]],
          ['«Weekend», «uíkend», fin de semana, y «fun», «fan», divertido.', [5, 6]],
          ['«Today», hoy, ya la conoces.', []],
        ], 'places lugares, first primero, second segundo, next siguiente, weekend fin de semana, fun divertido.'),
        toca('Toca la palabra que quiere decir **fin de semana**.', [2], ['holiday', 'place', 'weekend'], 'Tiene la palabra «week».', '«Weekend» es fin de semana.')],
    ],
    luego: {
      'Los lugares del pueblo': [
        ['Paso a paso: quién está al lado',
          mira('Los lugares se **ubican** con tres expresiones.', [['next to'], ['between'], ['opposite'], ['The park is', 'next to the bank.']], [
            ['«Next to», «nekst tu», es al lado de.', [0]],
            ['«Between», «bituín», es entre: en medio de dos.', [1]],
            ['«Opposite», «óposit», al frente.', [2]],
            ['«The park is next to the bank»: el parque está al lado del banco.', [3, 4]],
            ['«On the square», en la plaza.', []],
          ], 'next to al lado de, between entre, opposite al frente, on the square en la plaza.'),
          mDib(calle, 'Para saber el orden de una calle, **empieza por el primero**.', { n: 0, r: '' }, [
            ['«The bank is the first building on the left»: el primero es el banco.', { n: 1, r: 'first building: el primer edificio' }],
            ['«The church is next to the bank»: sigue la iglesia.', { n: 2, r: 'next to: al lado' }],
            ['El restaurante queda al otro lado de la iglesia.', { n: 3 }],
            ['Entonces la iglesia está «between» el banco y el restaurante.', { r: 'between: en medio' }],
          ], 'Pon primero el que da la posición y luego los que se ubican respecto a él.', 156),
          mira('Cómo leer una oración de **lugar**: qué se ubica, la expresión y la referencia.', [['The church', 'is', 'opposite', 'the bank.'], ['The cinema', 'is', 'next to', 'the park.']], [
            ['Primero, lo que quieres ubicar: «The church», la iglesia.', [0]],
            ['Luego «is», que aquí quiere decir está o queda.', [1]],
            ['Después la expresión de lugar: «opposite», al frente de.', [2]],
            ['Al final, el sitio que sirve de guía: «the bank», el banco.', [3]],
            ['Igual con «The cinema is next to the park»: el cine queda junto al parque.', [4, 5, 6, 7]],
          ], 'Qué se ubica + is + expresión de lugar + referencia.'),
          mira('Dos lugares más que ya conoces: **bakery** y **drugstore**.', [['bakery', 'drugstore'], ['cinema', 'library'], ['Green Street']], [
            ['«Bakery», «béikeri», panadería; «drugstore», droguería.', [0, 1]],
            ['«Cinema», cine, y «library», biblioteca.', [2, 3]],
            ['«Green Street» es el nombre de una calle: calle Verde.', [4]],
            ['«Building» es edificio: «the first building», el primer edificio.', []],
          ], 'bakery panadería, drugstore droguería, cinema cine, library biblioteca.'),
          margen('«The museum is between the park and the square.» ¿Quién es quién?', ['en medio', 'a un lado', 'al otro lado'], [1, 0, 2], ['the park', 'the museum', 'the square'], '«Between» marca al que queda en medio.', 'El museo queda en medio del parque y la plaza.')],
      ],
      'Cómo llegar': [
        ['Paso a paso: seguir un recorrido',
          mira('Un recorrido tiene **pasos**. Lee uno a la vez.', [['Start at', 'the school.'], ['Pass', 'the first corner.'], ['At the second corner,'], ['Walk to', 'the next corner.']], [
            ['«Start at the school»: empieza en el colegio.', [0, 1]],
            ['«Pass», «pas», es pasar de largo: no gires ahí.', [2, 3]],
            ['«At the second corner»: en la segunda esquina.', [4]],
            ['«Walk to the next corner»: camina hasta la esquina siguiente.', [5, 6]],
            ['«Bus station», «bas stéishon», el terminal de buses.', []],
          ], 'start empieza, pass pasa de largo, at en, walk camina, next la siguiente.'),
          mDib(cuadras, 'Sigue este ejemplo **paso a paso** en el mapa.', { x: 1, y: 0, r: '' }, [
            ['«Go straight on»: avanza hasta la primera esquina.', { y: 1, r: 'first corner' }],
            ['«Turn right»: en esa esquina, a la derecha.', { x: 2, r: 'turn right' }],
            ['«Turn left» y camina: ahora subes otra cuadra.', { y: 2, r: 'turn left' }],
            ['Cada instrucción te mueve una vez.', { r: 'una orden, un movimiento' }],
          ], 'Haz una instrucción a la vez y mira hacia dónde vas.', 210),
          mira('Cuidado con la derecha y la izquierda al **subir** por el mapa.', [['go up ↑'], ['left ←'], ['right →']], [
            ['Si caminas hacia arriba, tu izquierda es la del mapa.', [0, 1]],
            ['Y tu derecha es la derecha del mapa.', [2]],
            ['Gira primero en tu mente y después mueve al viajero.', []],
            ['«The museum is there»: el museo está ahí, donde terminas.', []],
          ], 'Subiendo por el mapa, left es la izquierda y right la derecha de la pantalla.'),
          mira('Las mismas órdenes en una **conversación** para pedir ayuda en la calle.', [['Excuse me,', 'where is the park?'], ['Go straight on', 'and turn left.'], ['It is on your right.'], ['Thank you!']], [
            ['«Excuse me», «ecskiús mi», es disculpe: así empiezas a preguntar.', [0]],
            ['«Where is the park?» pregunta dónde queda el parque.', [1]],
            ['La respuesta junta dos órdenes con «and».', [2, 3]],
            ['«It is on your right»: queda a tu derecha.', [4]],
            ['Y se agradece: «Thank you».', [5]],
          ], 'Excuse me, where is…? para preguntar; on your left o right dice a qué lado queda.'),
          toca('«Pass the first corner.» ¿Qué haces ahí? Tócalo.', [1], [['Giro a la izquierda.'], ['Sigo derecho sin girar.'], ['Me detengo ahí.']], '«Pass» es pasar de largo.', 'En esa esquina sigues derecho.')],
      ],
      'El viaje en bus': [
        ['Paso a paso: leer un tiquete',
          mDib(boleta, 'Un tiquete tiene **renglones**. Cada uno responde una pregunta.', { n: 0, t: '' }, [
            ['«Day» es el día: Monday, lunes.', { n: 1 }],
            ['«Leaves» es la hora de salida: las 3:15.', { n: 2 }],
            ['«Arrives» es la llegada: las 9:00.', { n: 3 }],
            ['«Price», «práis», es el precio: quince mil.', { n: 4 }],
            ['«Seat» es el puesto: el treinta.', { n: 5 }],
          ], 'Day día, Leaves salida, Arrives llegada, Price precio, Seat puesto.', 196),
          mira('La hora y los números del tiquete: **repaso**.', [['quarter past', 'half past'], ['thirteen 13', 'thirty 30'], ['to the city', 'number']], [
            ['«Quarter past»: y cuarto. «Half past»: y media.', [0, 1]],
            ['«Thirteen» es 13 y «thirty», 30. Escucha el final.', [2, 3]],
            ['«City», «síti», ciudad: «the bus to the city», el bus a la ciudad.', [4]],
            ['«Number», número: «seat number three», puesto número tres.', [5]],
            ['Los miles: «twenty thousand» es veinte mil.', []],
          ], '-teen son del 13 al 19; -ty son las decenas; city ciudad.'),
          margen('Pon al margen qué dato es.', ['precio', 'hora de salida', 'puesto'], [1, 0, 2], ['It leaves at one.', 'It costs two thousand pesos.', 'Your seat is six.'], 'Leaves, costs y seat dan la pista.', 'Leaves salida, costs precio y seat puesto.')],
      ],
      'Más difícil: ratos libres y oficios': [
        ['Paso a paso: la agenda del fin de semana',
          mira('El tiempo libre se cuenta con **el momento** y la **actividad**.', [['On Monday morning'], ['she swims.'], ['In the evening'], ['she watches TV.']], [
            ['Primero el momento: «On Monday morning».', [0]],
            ['Después la persona y la acción, con «s».', [1]],
            ['«In the evening», al anochecer.', [2]],
            ['«Watch TV», «uóch tiví», ver televisión.', [3]],
            ['«Morning», mañana; «afternoon», tarde.', []],
          ], 'Momento y actividad: con he o she el verbo lleva s.'),
          mira('Más **actividades** del fin de semana.', [['play football', 'play the drums'], ['ride a bike', 'visit grandma'], ['go to the cinema', 'listen to music']], [
            ['«Play football», jugar fútbol; «play the drums», tocar batería.', [0, 1]],
            ['«Ride a bike», «raid a baik», montar en bici.', [2]],
            ['«Visit grandma», visitar a la abuela.', [3]],
            ['«Go to the cinema», ir a cine.', [4]],
            ['«Listen to music», «lísen», escuchar música.', [5]],
          ], 'play jugar o tocar, ride montar, go to the cinema ir a cine, listen to escuchar.'),
          margen('Pon al margen cuándo lo hace Rosa. «Saturday morning: she dances. Sunday evening: she reads.»', ['el domingo al anochecer', 'el sábado en la mañana'], [1, 0], ['she dances', 'she reads'], 'Mira qué momento va antes de cada verbo.', 'Baila el sábado y lee el domingo.')],
        ['Paso a paso: oficios y herramientas',
          mira('Primero las **cosas** con las que se trabaja.', [['tray', 'books'], ['tractor', 'bus'], ['pan']], [
            ['«Tray», «tréi», es la bandeja.', [0]],
            ['«Books», que suena «bucs», son los libros.', [1]],
            ['«Tractor», «tráctor», es el tractor, y «bus», «bas», el bus.', [2, 3]],
            ['«Pan», «pen», es una olla o sartén: no es el pan de comer.', [4]],
            ['El pan de comer es «bread».', [4]],
          ], 'tray bandeja, books libros, tractor, bus, pan olla (bread es pan de comer).'),
          mira('Y ahora los **verbos** del trabajo y dos oficios más.', [['carry', 'drive'], ['love', 'work'], ['cook', 'police officer']], [
            ['«Carry», «kéri», es llevar en las manos.', [0]],
            ['«Drive», que suena «dráiv», es manejar un vehículo.', [1]],
            ['«Love», amar o encantar, y «work», trabajar.', [2, 3]],
            ['«Cook», «cuk», es cocinar y también cocinero.', [4]],
            ['«Police officer», que suena «polís ófiser», es policía.', [5]],
          ], 'carry llevar, drive manejar, love encantar, work trabajar, cook cocinero, police officer policía.'),
          margen('Pon al margen qué oficio es.', ['campesina', 'mesero', 'cocinero'], [1, 2, 0], ['a waiter', 'a cook', 'a farmer'], 'Uno sirve mesas, otro cocina y otra trabaja la tierra.', 'Waiter mesero, cook cocinero y farmer campesina.')],
        ['Errores comunes',
          mira('Tres confusiones del pueblo y del viaje.', [['library', 'bookshop'], ['leave', 'arrive'], ['turn left', 'turn right']], [
            ['«Library» presta libros; «bookshop» los vende.', [0, 1]],
            ['«Leave» es salir y «arrive», llegar: son contrarios.', [2, 3]],
            ['«Left» y «right» cambian todo el camino.', [4, 5]],
            ['Con una sola persona los verbos llevan «s»: «He plays».', []],
            ['«The bus leaves», «it arrives»: con «s».', [2, 3]],
          ], 'library presta, bookshop vende; leave salir, arrive llegar.'),
          toca('Toca la frase **bien** escrita.', [1], [['He play the drums.'], ['He plays the drums.'], ['He playing the drums.']], 'Con «he» el verbo lleva una letra más.', '«He plays the drums».')],
      ],
    },
    practica: {
      'Paso a paso: quién está al lado': ['ew-letreros'],
      'Paso a paso: seguir un recorrido': ['ew-mapa'],
      'Paso a paso: leer un tiquete': ['ew-tiquete'],
      'Paso a paso: la agenda del fin de semana': ['ew-agenda'],
      'Paso a paso: oficios y herramientas': ['genero-o-cita', 'ew-oficios'],
      'Errores comunes': ['llena-hueco'],
    },
    cierre: 'Ya puedes ubicarte en un pueblo, viajar en bus, contar tu fin de semana y hablar de oficios.',
  });
}
;
//#archivo js/explora-det-icf-en-modales.js
// Lecciones muy detalladas del mundo «icf-en-modales» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada palabra se presenta con su sentido y cómo suena, antes de cada ejercicio hay un ejemplo
// resuelto despacio, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // La escala de obligación: v.p es el renglón encendido (−1 ninguno) y v.r el ejemplo.
  const OBLIGA = [["mustn't", 'está prohibido'], ["don't have to", 'no hace falta'], ['should', 'conviene'], ['have to', 'es obligatorio']];
  const escala = (v, K) => {
    const p = Math.round(v.p);
    let h = '';
    OBLIGA.forEach(([en, es], i) => { const y = 8 + i * 38; h += K.r(16, y, 308, 32, i === p ? 'fa' : 'fc', 8) + K.t(30, y + 21, en, i === p ? 'b ta' : 's', 'start') + K.t(310, y + 21, es, 's tm', 'end'); });
    return h + K.t(170, 180, v.r || '', 's ta');
  };
  // La causa que enciende su efecto: v.on, v.c (causa), v.e (efecto) y v.r.
  const causa = (v, K) => {
    const on = v.on >= 0.5;
    let h = K.r(20, 10, 300, 40, on ? 'fg' : 'fc', 10) + K.t(170, 35, v.c || '', 'b');
    h += K.ar(170, 56, 170, 94, on ? 'lg' : 'lm') + K.r(20, 100, 300, 40, on ? 'fo' : 'fc', 10) + K.t(170, 125, v.e || '', on ? 'b' : 'b tm');
    return h + K.t(170, 166, v.r || '', 's ta');
  };
  // La oración que se vuelve pasiva.
  const giro = (v, K) => {
    const k = Math.max(0, Math.min(1, v.k || 0)), n = Math.round(v.n || 0), X = [62, 170, 278];
    const caja = (x, y, t, cls) => K.r(x - 50, y, 100, 34, cls, 8) + K.t(x, y + 22, t, 's');
    let h = K.t(170, 16, 'activa', 's tm') + caja(X[0], 24, v.q, 'fa') + caja(X[1], 24, v.h, 'fg') + caja(X[2], 24, v.o, 'ff') + K.t(170, 144, 'pasiva', 's tm');
    if (k > 0.02) h += caja(X[2] + (X[0] - X[2]) * k, k < 0.8 ? 76 : 76 + (k - 0.8) * 380, k < 0.5 ? v.o : v.O, 'ff');
    if (n >= 1) h += caja(X[1], 152, v.p, 'fg');
    if (n >= 2) h += caja(X[2], 152, v.b, 'fa');
    return h + K.t(170, 212, v.r || '', 's ta');
  };

  // ====================================================================================================== 1 · should and have to
  xpDetalla('icf-en-modales-1', {
    antes: [
      ['Desde cero: el club deportivo',
        mira('Empecemos desde cero. Un **club** es un grupo de gente que hace deporte. Estas son sus palabras.', [['sports club'], ['swimming pool', 'gym', 'café'], ['member', 'card'], ['coach', 'young people']], [
          ['«Sports club», «sports clab», es un club deportivo.', [0]],
          ['«Swimming pool», o «pool», «pul», es la piscina.', [1]],
          ['«Gym», «yim», es gimnasio, y «café», «caféi», la cafetería.', [2, 3]],
          ['«Member», «mémber», es socio, quien pertenece al club, y «card», «card», su carné.', [4, 5]],
          ['«Coach», «cóuch», es el entrenador. «Young people», «yang pípol», gente joven.', [6, 7]],
          ['«Welcome», «uélcam», es bienvenido: lo primero que le dicen a un socio nuevo.', []],
        ], 'sports club club deportivo, pool piscina, gym gimnasio, member socio, card carné, coach entrenador.'),
        mira('Las **cosas** que se usan en el club y sus lugares.', [['the door', 'the floor'], ['shower', 'towel'], ['cap', 'sandals'], ['glass', 'bottle', 'wet']], [
          ['«Door», «dor», es la puerta, y «floor», «flor», el piso.', [0, 1]],
          ['«Shower», «sháuer», es la ducha: «take a shower» es bañarse. «Towel», «táuel», toalla.', [2, 3]],
          ['«Cap», «kep», aquí es gorro; «swimming cap», gorro de natación.', [4]],
          ['«Sandals», «sándals», son las chanclas o sandalias.', [5]],
          ['«Glass», «glas», es vidrio, y «bottle», «bótel», botella. «Wet», «uet», mojado.', [6, 7, 8]],
        ], 'door puerta, floor piso, shower ducha, towel toalla, cap gorro, sandals chanclas, glass vidrio, wet mojado.'),
        margen('Pon al margen qué cosa es.', ['la toalla', 'el piso mojado', 'el carné'], [2, 0, 1], [['a card'], ['a towel'], ['a wet floor']], 'Una te identifica, otra te seca y otra es donde pisas.', 'Card carné, towel toalla y wet floor piso mojado.')],
      ['Desde cero: lo que se hace en el club',
        mira('Los **verbos** son las acciones. Conoce estos antes de leer las reglas.', [['show', 'bring', 'give'], ['run', 'swim', 'watch'], ['pay', 'stay', 'meet'], ['near', 'before', 'often']], [
          ['«Show», «shóu», es mostrar; «bring», «bring», traer; «give», «guiv», dar.', [0, 1, 2]],
          ['«Run», «ran», es correr; «swim», «suim», nadar; «watch», «uóch», mirar.', [3, 4, 5]],
          ['«Pay», «péi», es pagar; «stay», «stéi», quedarse; «meet», «mit», conocer o reunirse.', [6, 7, 8]],
          ['«Near», «nir», es cerca de; «before», «bifór», antes de; «often», «ófen», a menudo.', [9, 10, 11]],
          ['Como ya viste, con «the club» el verbo lleva -s: «the club gives».', [2]],
        ], 'show mostrar, bring traer, give dar, run correr, pay pagar, stay quedarse, meet reunirse, near cerca.'),
        mira('También hacen falta **everybody** y **because**.', [['Everybody', 'can use the café.'], ['Take a towel', 'because', 'the pool is cold.'], ['Enjoy', 'your first day.']], [
          ['«Everybody», «évribodi», es todo el mundo, todos.', [0]],
          ['«Can use», «ken yus», puede usar: todos pueden usar la cafetería.', [1]],
          ['«Because», «bicós», es porque: da la razón.', [3]],
          ['«Enjoy», «enyói», es disfruta; «first day», «ferst déi», primer día.', [5, 6]],
          ['«These», «díis», es estos o estas, y «message», «mésich», mensaje.', []],
        ], 'everybody todos, can use puede usar, because porque, enjoy disfruta, first day primer día.'),
        toca('Toca el verbo que quiere decir **quedarse**.', [1], [['show'], ['stay'], ['swim']], 'No es mostrar ni nadar.', '«Stay» es quedarse.')],
    ],
    luego: {
      'Should: un consejo': [
        ['Paso a paso: medir cuánto obliga',
          mDib(escala, 'Pon las cuatro expresiones en una **escala**, de lo prohibido a lo obligatorio.', { p: -1, r: '' }, [
            ["Arriba, «mustn't»: está prohibido; «You mustn't shout», no grites.", { p: 0, r: "You mustn't shout." }],
            ["Luego, «don't have to»: no hace falta; tú escoges si lo haces.", { p: 1, r: "You don't have to come." }],
            ['Después, «should»: conviene; te lo recomiendan, no te obligan.', { p: 2, r: 'You should read more.' }],
            ['Abajo, «have to»: es obligatorio, hay que hacerlo.', { p: 3, r: 'You have to wear shoes.' }],
            ['Para medir una oración, busca la expresión que va antes del verbo.', { p: -1, r: 'busca antes del verbo' }],
          ], "Mustn't prohíbe, don't have to libera, should aconseja y have to obliga.", 192),
          mira('Palabras para **medir** otras oraciones.', [['sleep well', 'smoke'], ['player', 'on time'], ['uniform', 'wear'], ['Nurses', 'have to', 'wash their hands.']], [
            ['«Sleep well», «slip uel», dormir bien; «smoke», «smóuk», fumar.', [0, 1]],
            ['«Player», «pléier», es jugador, y «on time», «on táim», puntual, a la hora.', [2, 3]],
            ['«Uniform», «yúniform», uniforme; «wear», «uer», llevar puesto.', [4, 5]],
            ['«Nurses have to wash their hands»: las enfermeras tienen que lavarse las manos.', [6, 7, 8]],
            ['Las palabras de la acción cambian; la fuerza la pone lo que va antes.', [7]],
          ], 'sleep well dormir bien, smoke fumar, player jugador, on time puntual, uniform uniforme.'),
          margen('Pon al margen la fuerza de cada una.', ['prohíbe', 'libera', 'obliga'], [2, 0, 1], [['Visitors have to pay.'], ["Visitors mustn't swim."], ["Visitors don't have to stay."]], "Busca «have to», «mustn't» y «don't».", 'Have to obliga, mustn\'t prohíbe y don\'t have to libera.')],
        ['Paso a paso: leer un letrero',
          mira('Un letrero dice **a quién** le habla, qué **fuerza** tiene y qué **acción**.', [['At the cinema:'], ['Visitors', 'have to', 'be quiet.'], ['Babies', "don't have to", 'buy tickets.'], ['You', "mustn't", 'use phones.']], [
            ['«Cinema», «sínema», es cine; «visitor», «vísitor», visitante.', [0, 1]],
            ['«Visitors have to be quiet»: los visitantes tienen que estar en silencio.', [1, 2, 3]],
            ["«Babies don't have to buy tickets»: los bebés no tienen que comprar boleta.", [4, 5, 6]],
            ["«You mustn't use phones»: está prohibido usar el teléfono.", [7, 8, 9]],
            ['Con «I», «you» o varios va «have to»; con he, she o un solo nombre, «has to».', [2]],
          ], 'Lee quién, luego la fuerza y al final la acción.'),
          mira('Más palabras de **letreros**: cansancio, ser nuevo y llegar temprano.', [['tired', 'rest'], ['new', 'first day'], ['group', 'arrive early'], ['borrow', 'adult', 'under ten']], [
            ['«Tired», «táierd», es cansado, y «rest», «rest», descansar.', [0, 1]],
            ['«New», «niu», nuevo; «first», «ferst», primero.', [2, 3]],
            ['«Group», «grup», es grupo; «arrive early», «aráiv érli», llegar temprano.', [4, 5]],
            ['«Borrow», «bórou», pedir prestado; «adult», «ádalt», adulto.', [6, 7]],
            ['«Under ten», «ánder ten», menor de diez años.', [8]],
          ], 'tired cansado, rest descansar, new nuevo, arrive early llegar temprano, borrow pedir prestado.'),
          margen('A cada letrero, ¿qué fuerza le pones?', ['conviene', 'está prohibido', 'es obligatorio'], [2, 0, 1], [['Members have to sign here.'], ['You should bring water.'], ["You mustn't take photos."]], 'Fíjate en lo que va antes del verbo; «sign» es firmar.', "Have to sign obliga, should bring aconseja y mustn't prohíbe.")],
        ['Paso a paso: dar el consejo justo',
          mira('Primero entiende **qué le pasa** a la persona.', [['I am thirsty.', 'I am hungry.'], ['I have a fever.', 'I am tired.'], ['Where is my group?', 'soon'], ['something light', 'today']], [
            ['«Thirsty», «zérsti», es tener sed, y «hungry», «jángri», tener hambre.', [0, 1]],
            ['«I have a fever», «ai jav a fíver», tengo fiebre; «tired», cansado.', [2, 3]],
            ['«Where is my group?» pregunta dónde está mi grupo; «soon», «sun», pronto.', [4, 5]],
            ['«Something light», «sámzin láit», algo ligero; «today», «tudéi», hoy.', [6, 7]],
            ['«I am new» es: soy nuevo. Un nuevo todavía no conoce a su grupo.', []],
          ], 'thirsty con sed, hungry con hambre, fever fiebre, something light algo ligero, soon pronto.'),
          mira('Después busca el consejo que lo **resuelve**.', [['I have a cold.'], ['You should stay home.'], ["You shouldn't go swimming."], ['My eyes hurt.'], ['You should close them.']], [
            ['«I have a cold», «ai jav a cóuld», estoy resfriado.', [0]],
            ['Conviene quedarse en casa: «You should stay home».', [1]],
            ['Y no conviene nadar: «You shouldn\'t go swimming».', [2]],
            ['Si duelen los ojos, conviene cerrarlos: «You should close them».', [3, 4]],
            ['Un buen consejo responde al problema, no a otra cosa.', [1, 4]],
          ], 'Entiende el problema y escoge el consejo con should o shouldn\'t que lo arregla.'),
          toca('«My feet hurt.» Toca el mejor consejo.', [1], [['You should run all day.'], ['You should sit down.'], ["You shouldn't rest."]], 'Si duelen los pies, conviene que no caminen más; «sit down» es sentarse.', '«You should sit down»: conviene sentarse.')],
        ['Paso a paso: ¿se puede pasar?',
          mira('Para saber si alguien **puede pasar**, compara sus datos con las reglas.', [['Rule:', 'You have to', 'wash your hands.'], ['Rule:', "You mustn't", 'take food in.'], ["You don't have to", 'wear a hat.'], ["Pedro didn't wash his hands."]], [
            ['Primero lo obligatorio: lavarse las manos. ¿Lo cumplió?', [1, 2]],
            ['Después lo prohibido: ¿lleva comida?', [4, 5]],
            ['Lo que «no hace falta» no le cierra la puerta a nadie.', [6, 7]],
            ["«Pedro didn't wash»: Pedro no se lavó. No cumple: no pasa.", [8]],
            ["«Didn't», «dídent», niega algo del pasado.", [8]],
          ], 'Pasa quien cumple lo obligatorio y no hace nada prohibido; lo opcional no cuenta.'),
          mira('Palabras para leer los **casos**.', [['Rosa took a shower.'], ['Luis wears a cap.'], ['His parents are at home.'], ['He has a glass bottle.'], ['She has no towel.']], [
            ['«Took», «tuk», es el pasado de «take»: Rosa se bañó.', [0]],
            ['«Wears», «uers», lleva puesto: con él o ella termina en -s.', [1]],
            ['«Parents», «pérents», son los papás; «at home», en casa.', [2]],
            ['Tiene una botella de vidrio: «glass bottle».', [3]],
            ['«She has no towel»: ella no tiene toalla.', [4]],
          ], 'took se bañó (take a shower), wears lleva puesto, parents papás, has no no tiene.'),
          toca('Reglas: «You have to bring your ID. You mustn\'t bring dogs.» Toca quién entra.', [2], [['Rita has her ID and her dog.'], ['Omar has no ID.'], ['Luz has her ID and no dog.']], '«ID», «ái di», es el documento. Revisa las dos reglas.', 'Entra Luz: trae el documento y no lleva perro.')],
      ],
      'Más difícil: preguntas con have to': [
        ['Paso a paso: armar preguntas y negaciones',
          mira('Las preguntas y las negaciones se arman por **pedazos**, en orden.', [['Do I', 'have to', 'wait here?'], ['My cousin', "doesn't", 'have to run.'], ['You', 'have to be', 'kind.']], [
            ['Pregunta: primero «Do I», luego «have to» y al final la acción.', [0, 1, 2]],
            ['«Do I have to wait here?»: ¿tengo que esperar aquí? «Wait», esperar.', [0, 1, 2]],
            ["Negación: la persona, «doesn't» y «have to»: mi primo no tiene que correr.", [3, 4, 5]],
            ['Para «ser», se dice «have to be»: «have to be kind», tienes que ser amable.', [7, 8]],
            ["Después de «doesn't» va «have», nunca «has».", [4, 5]],
          ], 'Pregunta: Do + persona + have to + acción. Negación: persona + doesn\'t + have to.'),
          xpHaz('fichas', 'Arma: **Nuestro profe no tiene que esperar.**', { slots: [{ x: 60, y: 46, w: 92 }, { x: 160, y: 46, w: 84 }, { x: 272, y: 46, w: 126 }], fichas: ['Our teacher', "doesn't", 'have to wait.', "don't"], meta: ['Our teacher', "doesn't", 'have to wait.'], alto: 90, pista: 'El profe es una sola persona.' }, "«Our teacher doesn't have to wait.»")],
        ['Paso a paso: escoger la forma',
          mira('Primero mira **de quién** se habla: así se escoge la forma.', [['I · you · we · they'], ['have to', 'Do', "don't"], ['he · she · it'], ['has to', 'Does', "doesn't"]], [
            ['Para «I», «you», «we», «they» y varios: «have to», «Do» y «don\'t».', [0, 1, 2, 3]],
            ['Para una sola persona (he, she, it): «has to», «Does» y «doesn\'t».', [4, 5, 6, 7]],
            ['«My friend has to practise»: mi amigo es uno solo.', [5]],
            ['«Do my cousins have to come?»: los primos son varios.', [2]],
            ['Respuesta corta: «Yes, they do», sí, sí tienen que hacerlo.', [2]],
            ["Después de «Do», «Does», «don't» y «doesn't» siempre va «have to».", [2, 6]],
          ], "Varios: have to, Do, don't. Uno solo: has to, Does, doesn't."),
          margen('Pon al margen la palabra que va.', ['has to', 'Do', "doesn't"], [1, 2, 0], [['___ the boys have to run?'], ["Julia ___ have to wait."], ['My dad ___ get up early.']], 'Cuenta de quién se habla en cada oración.', "Do the boys, Julia doesn't y my dad has to.")],
        ['Errores comunes',
          mira('Cuatro errores que se repiten mucho. Mira la forma **correcta**.', [['She have to', 'She has to'], ["don't have to", "mustn't"], ['You should to sleep', 'You should sleep'], ['Does he has to', 'Does he have to']], [
            ['Con «she» no va «have to»: se dice «She has to».', [1], { 0: 'she: has' }],
            ["«Don't have to» no prohíbe; para prohibir está «mustn't».", [2, 3], { 1: 'no es igual' }],
            ['Después de «should» no va «to»: «You should sleep».', [5], { 2: 'sin to' }],
            ['Con «Does» va «have to», no «has to».', [7], { 3: 'have' }],
            ["Después de «mustn't» tampoco va «to»: «You mustn't shout».", [3]],
          ], "Con she, has to; mustn't prohíbe; should y mustn't van sin to; con Does, have to."),
          toca('Toca las **dos** oraciones bien escritas.', [0, 2], [['He has to work.'], ['She should to read.'], ["You mustn't shout."], ['Does she has to go?']], 'Busca un «to» de más o una -s mal puesta.', '«He has to work» y «You mustn\'t shout».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Hay tres casos: el texto **lo dice**, **se deduce** o **no aparece**.', [['Welcome to the school, Tom!'], ['The school has a library.'], ['Students can watch films there.'], ["The teacher's father…"]], [
            ['«Lo dice»: la idea está escrita, quizá con las mismas palabras.', [1]],
            ['«Se deduce»: no está escrito, pero las pistas lo muestran.', [0]],
            ['Si a Tom le dan la bienvenida, se deduce que acaba de llegar.', [0]],
            ['«No aparece»: el texto no habla de eso ni con pistas.', [3]],
            ['«Father», «fáder», es papá; «the teacher\'s father», el papá del profesor.', [3]],
          ], 'Lo dice: está escrito. Se deduce: lo muestran pistas. No aparece: ni una cosa ni la otra.'),
          toca('«Rosa has a card. Only members have cards.» Toca lo que **se deduce**.', [1], [['Rosa has a card.'], ['Rosa is a member.'], ['Rosa has a dog.']], 'Junta las dos oraciones: «only» es solo.', 'Que Rosa es socia se deduce de las dos pistas.')],
      ],
    },
    practica: {
      'Paso a paso: medir cuánto obliga': ['md-medidor'],
      'Paso a paso: leer un letrero': ['md-letrero'],
      'Paso a paso: dar el consejo justo': ['md-consejo'],
      'Paso a paso: ¿se puede pasar?': ['md-puertas'],
      'Paso a paso: armar preguntas y negaciones': ['ew-frase'],
      'Paso a paso: escoger la forma': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: "Ya mides la fuerza de una oración, lees letreros y aconsejas: have to, don't have to, mustn't y should.",
  });

  // ====================================================================================================== 2 · if and will
  xpDetalla('icf-en-modales-2', {
    antes: [
      ['Desde cero: el paseo al lago',
        mira('Empecemos desde cero: una clase planea un **paseo**. Estas son las palabras del viaje.', [['trip', 'lake'], ['bus', 'leave', 'seven'], ['Dear students,', 'plan'], ['wait', 'arrive']], [
          ['«Trip», «trip», es paseo o viaje, y «lake», «léik», lago.', [0, 1]],
          ['«Leave», «liv», es salir: el bus sale a las «seven», las siete.', [2, 3, 4]],
          ['«Dear students», «dir stiúdents», queridos estudiantes.', [5]],
          ['«Plan», «plan», es el plan del paseo.', [6]],
          ['«Wait», «uéit», es esperar, y «arrive», «aráiv», llegar.', [7, 8]],
          ["«At seven o'clock» es a las siete en punto, como ya viste con la hora.", [4]],
        ], 'trip paseo, lake lago, leave salir, seven siete, wait esperar, arrive llegar.'),
        mira('Un paseo depende del **clima** y de la naturaleza.', [['weather', 'sunny', 'rain'], ['windy', 'cold', 'afternoon'], ['turtle', 'birds', 'trees'], ['shy', 'quiet', 'shout']], [
          ['«Weather», «uéder», es el clima; «sunny», soleado; «it rains», «it réins», llueve.', [0, 1, 2]],
          ['«Windy», «uíndi», ventoso; «cold», frío; «afternoon», «áfternun», la tarde.', [3, 4, 5]],
          ['«Turtle», «tértel», tortuga; «birds», «berds», aves; «trees», «tris», árboles.', [6, 7, 8]],
          ['«Shy», «shái», tímido, y «quiet», «cuáiet», callado, en silencio.', [9, 10]],
          ['«Shout», «sháut», es gritar.', [11]],
        ], 'weather clima, rain llover, windy ventoso, turtle tortuga, shy tímido, quiet callado, shout gritar.'),
        margen('Pon al margen qué quiere decir.', ['tímido', 'el clima', 'gritar'], [1, 2, 0], [['the weather'], ['to shout'], ['shy']], 'Una es el cielo, otra la voz fuerte y otra cómo es una tortuga.', 'Weather clima, shout gritar y shy tímido.')],
      ['Desde cero: comer, contar y volver',
        mira('Durante el paseo se **come**, se escuchan historias y se vuelve.', [['noon', 'lunch'], ['food', 'fruit', 'jacket', 'cap'], ['tell stories', 'sing', 'ask'], ['come back', 'question', 'call']], [
          ['«Noon», «nun», es mediodía, y «lunch», «lanch», almuerzo.', [0, 1]],
          ['«Food», comida; «fruit», fruta; «jacket», chaqueta; «cap», gorra.', [2, 3, 4, 5]],
          ['«Tell stories», «tel stóris», contar historias; «sing», cantar; «ask», pedir.', [6, 7, 8]],
          ['«Come back», «cam bak», es volver.', [9]],
          ['«Question», «cuéschon», es pregunta, y «call», «col», llamar.', [10, 11]],
          ['«Old», «óuld», viejo o antiguo; «nobody knows», «nóubodi nóus», nadie sabe.', []],
        ], 'noon mediodía, tell stories contar historias, come back volver, call llamar, nobody knows nadie sabe.'),
        mira('Y lo que le pasa a la gente: **hambre**, **más tarde**, **también**.', [['hungry', 'later', 'too'], ['family', 'school', 'museum'], ['next to', 'under', 'near'], ['fly away', 'someone']], [
          ['«Hungry», «jángri», con hambre; «later», «léiter», más tarde; «too», también.', [0, 1, 2]],
          ['«Family», familia; «school», colegio; «museum», «miusíam», museo.', [3, 4, 5]],
          ['«Next to», al lado de; «under», debajo de; «near», cerca de.', [6, 7, 8]],
          ['«Fly away», «flái auéi», irse volando, y «someone», «sámuan», alguien.', [9, 10]],
          ['«Visit», «vísit», es visitar, y «swim», nadar.', []],
        ], 'hungry con hambre, later más tarde, too también, fly away irse volando, someone alguien.'),
        toca('Toca la palabra que quiere decir **volver**.', [2], [['call'], ['sing'], ['come back']], 'No es llamar ni cantar.', '«Come back» es volver.')],
    ],
    luego: {
      'Might: quizá': [
        ['Paso a paso: encender la causa',
          mDib(causa, 'Si quieres un **resultado**, busca la **causa** que lo trae.', { on: 0, c: '', e: '', r: '' }, [
            ['Imagina que quieres prender la luz: ese es el resultado.', { e: 'I will turn on the light.', r: 'el resultado que quiero' }],
            ['¿Qué causa lo trae? «If it is dark», si está oscuro.', { c: 'If it is dark,', r: 'la causa' }],
            ['Cuando la causa pasa, el resultado se cumple.', { on: 1, r: 'It is dark, so I turn it on.' }],
            ['Otra causa trae otro resultado: si tengo frío, cerraré la puerta.', { c: 'If I am cold,', e: 'I will close the door.', r: 'otra causa, otro resultado' }],
            ['No actives causas que traen cosas que nadie pidió.', { on: 0, r: 'solo las causas necesarias' }],
          ], 'Para lograr un resultado, activa solo la condición que lo trae.', 178),
          toca('«If you push the button, the bell will ring.» Quieres que suene. Toca qué haces.', [1], [['Abro la ventana.'], ['Oprimo el botón.']], '«Push the button» es oprimir el botón y «bell», timbre.', 'La causa es oprimir el botón.')],
        ['Paso a paso: unir las mitades',
          mira('Una oración con **if** tiene **dos mitades** que encajan.', [['If you are late,', 'you will miss the class.'], ['If my sister asks,', 'I will help.'], ['If we have time,', 'we can play.']], [
            ['La primera mitad empieza con «If» y termina en coma: la condición.', [0, 2, 4]],
            ['La segunda es el resultado y cierra con punto.', [1, 3, 5]],
            ['El resultado puede llevar «will», «might» o «can».', [1, 3, 5]],
            ['«Can», «ken», es poder: «we can play», podemos jugar.', [5]],
            ['Lee la condición y pregunta: ¿qué se sigue de esto?', [0]],
          ], 'Condición con if y coma; resultado con will, might o can y punto.'),
          margen('Pon el resultado de cada condición.', ['I will close the window.', 'we will eat.'], [1, 0], [['If we are hungry,'], ['If it is cold,']], 'Piensa qué se hace en cada caso.', 'Con hambre se come; con frío se cierra la ventana.')],
        ['Paso a paso: escoger el camino',
          mira('Para armar bien la oración, revisa **cada pedazo**.', [['If', 'he works,', 'he will win.'], ['If', 'he will work,', 'he win.'], ["If you don't eat,", 'you will be weak.']], [
            ['Junto al «if» va el presente: «he works», con -s porque es él.', [0, 1]],
            ['En el resultado va «will» y el verbo sin cambios: «he will win».', [2]],
            ['«He will work» no sirve junto al «if» en esta oración.', [4], { 1: 'mal' }, [4, 5]],
            ["Para negar junto al «if»: «if you don't eat», si no comes.", [6]],
            ['Con «be», el verbo ser o estar: «will be weak», estarás débil.', [7]],
          ], "Junto al if: presente (don't para negar). En el resultado: will y el verbo."),
          mira('Palabras para las oraciones con **if**.', [['study', 'pass'], ['hurry', 'late'], ['win', 'lose']], [
            ['«Study», «stádi», estudiar; «pass», «pas», aprobar.', [0, 1]],
            ['«Hurry», «jári», apurarse; «late», «léit», tarde.', [2, 3]],
            ['«Win», «uin», ganar, y «lose», «lus», perder.', [4, 5]],
            ['Con «she» y «he» el presente lleva -s o -es: «he watches».', [0]],
          ], 'study estudiar, pass aprobar, hurry apurarse, late tarde, win ganar, lose perder.'),
          toca('Toca la oración **bien** armada.', [1], [['If you will sleep, you rest.'], ["If you don't sleep, you will be sleepy."], ['If you not sleep, you will sleepy.']], 'Mira la negación y busca el «be».', "«If you don't sleep, you will be sleepy.»")],
        ['Paso a paso: will, might o won\'t',
          mira('Las **pistas** dicen cuánto de seguro es algo.', [['The sky is black.', 'It might rain.'], ['The class starts at two.', 'It will start soon.'], ['The shop is closed on Mondays.', "It won't open on Monday."]], [
            ['Cielo negro: puede llover, pero no es seguro: «might».', [0, 1]],
            ['Si hay un horario o un plan, es seguro: «will».', [2, 3]],
            ['Si un dato lo hace imposible: «won\'t».', [4, 5]],
            ['«Tonight», «tunáit», esta noche; «soon», pronto; «sleep», dormir.', []],
            ['«Nobody knows», nadie sabe: es una pista de duda, de «might».', []],
          ], 'Plan u horario: will. Duda: might. Imposible: won\'t.'),
          margen('Pon al margen la palabra que va.', ['might', 'will', "won't"], [1, 2, 0], [['It is on the plan: we ___ eat there.'], ['The museum is closed: we ___ go in.'], ['Nobody knows: she ___ come.']], 'Busca si hay plan, imposibilidad o duda.', "Will eat, won't go y might come.")],
        ['Paso a paso: la cadena',
          mira('En una **cadena**, el resultado de una oración es la condición de la otra.', [['If I plant a seed, a tree will grow.'], ['If a tree grows, birds will come.'], ['If birds come, we will hear songs.']], [
            ['Primera: si siembro una semilla, crecerá un árbol.', [0]],
            ['La segunda empieza con lo que terminó la primera: el árbol crece.', [1]],
            ['La tercera empieza con las aves que llegaron.', [2]],
            ['Para ordenar, mira el final de una y el comienzo de otra.', [0, 1]],
            ['«Seed», «sid», semilla; «hear», «jir», oír; «song», canción.', []],
          ], 'Busca la oración cuyo if repite el resultado de la anterior.'),
          mira('Palabras de la **mañana** para armar cadenas.', [['go to bed', 'get up'], ['miss the bus', 'walk'], ['class', 'start', 'after']], [
            ['«Go to bed», «gou tu bed», acostarse; «get up», «guet ap», levantarse.', [0, 1]],
            ['«Miss», «mis», es perder el bus; «walk», «uók», caminar.', [2, 3]],
            ['«Class», «clas», clase; «start», empezar.', [4, 5]],
            ['«After», «áfter», después de: «after class starts», tras empezar la clase.', [6]],
          ], 'go to bed acostarse, get up levantarse, miss perder, walk caminar, after después de.'),
          toca('Si primero dices «If I run, I will be tired», toca la que **sigue**.', [0], [['If I am tired, I will sit down.'], ['If I sit down, I will run.']], 'El resultado de la primera es estar cansado.', 'La que sigue empieza con «If I am tired».')],
      ],
      'Más difícil: el orden y la negación': [
        ['Paso a paso: completar con if',
          mira('Antes de completar, mira **en qué mitad** está el hueco.', [['If the phone ___,', 'I will answer.'], ['If she ___ not eat,', 'she will be weak.'], ['If we take the bus, we ___ arrive early.']], [
            ['Hueco junto al «if» y una sola cosa: presente con -s: «rings».', [0]],
            ['Una sola persona se niega con «does not eat», no come; «weak», «uik», débil.', [2]],
            ['Hueco en el resultado: «will» si pasa y «won\'t» si no pasa.', [4]],
            ['Si tomamos el bus, llegaremos temprano: «we will arrive early».', [4]],
            ['Siempre revisa si la oración completa tiene sentido.', [1, 3]],
          ], "Junto al if: presente (do o does + not). En el resultado: will o won't."),
          mira('Palabras para estas **oraciones**.', [['shine', 'practise'], ['play better', 'worry'], ['outside', 'tomorrow', 'every day']], [
            ['«Shine», «sháin», brillar; «practise», «práctis», practicar.', [0, 1]],
            ['«Play better», «pléi béter», jugar mejor; «worry», «uári», preocuparse.', [2, 3]],
            ['«Outside», «áutsaid», afuera; «tomorrow», «tumórou», mañana.', [4, 5]],
            ['«Every day» es todos los días; «now», ahora.', [6]],
          ], 'shine brillar, practise practicar, better mejor, worry preocuparse, tomorrow mañana.'),
          margen('Pon al margen la palabra que va.', ['rains', 'will', "won't"], [1, 0, 2], [['If you sleep now, you ___ feel better.'], ['If it ___, I will take an umbrella.'], ['If he is ill, he ___ go to school.']], 'Mira si el hueco está junto al «if» y si la cosa pasa o no. «Ill» es enfermo.', "Will feel better, it rains y he won't go.")],
        ['Errores comunes',
          mira('Errores que se repiten con **if**. Mira la forma buena.', [['If it will rain', 'If it rains'], ['we will goes', 'we will go'], ['She might goes', 'She might go'], ['will not', "won't"]], [
            ['Junto al «if» va el presente: «If it rains», no «will rain».', [1], { 0: 'sin will' }],
            ['Después de «will» el verbo no lleva -s: «we will go».', [3], { 1: 'sin -es' }],
            ['Después de «might» tampoco: «She might go».', [5], { 2: 'sin -es' }],
            ["«Won't» y «will not» son lo mismo: no pasará.", [6, 7]],
            ["Ojo: «won't» no es «want», que es querer.", [7]],
          ], "En estas frases el if no lleva will; tras will y might no hay -s; won't = will not."),
          toca('Toca las **dos** bien escritas.', [1, 3], [['If I will see her, I tell her.'], ['If I see her, I will tell her.'], ['He might comes.'], ["We won't forget."]], 'Revisa el verbo junto al «if» y la -s después de «might».', '«If I see her, I will tell her» y «We won\'t forget».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Con **if** muchas veces se puede **deducir** algo que no está escrito.', [['If you come late, the film will start without you.'], ['The film is about a dog.']], [
            ['El texto: si llegas tarde, la película empezará sin ti.', [0]],
            ['Se deduce que conviene llegar a tiempo, aunque no lo diga.', [0]],
            ['«Without», «uidáut», es sin; «without you», sin ti.', [0]],
            ['Que la película trata de un perro está escrito: se dice.', [1]],
            ['Quién actúa en la película no aparece: no se puede saber.', []],
          ], 'Una condición puede esconder una recomendación: eso se deduce.'),
          toca('«If it rains, the match will be in the gym.» ¿Qué **se deduce**?', [1], [['The match is on Monday.'], ['The gym has a roof.'], ['Nobody likes rain.']], '«Roof», «ruf», es techo: ¿por qué llevar el partido allí si llueve?', 'Allí no se mojan: se deduce que el gimnasio tiene techo.')],
      ],
    },
    practica: {
      'Paso a paso: encender la causa': ['md-interruptor'],
      'Paso a paso: unir las mitades': ['md-mitades'],
      'Paso a paso: escoger el camino': ['md-camino'],
      "Paso a paso: will, might o won't": ['md-seguridad'],
      'Paso a paso: la cadena': ['pasos-del-proceso'],
      'Paso a paso: completar con if': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: "Ya unes causas con resultados, encadenas condiciones y mides la seguridad con will, might y won't.",
  });

  // ====================================================================================================== 3 · it is made
  xpDetalla('icf-en-modales-3', {
    antes: [
      ['Desde cero: la fábrica de chocolate',
        mira('Empecemos desde cero: vamos a una **fábrica de chocolate**. Estas son sus palabras.', [['chocolate', 'cocoa', 'factory'], ['guide', 'room', 'visit'], ['farm', 'river', 'farmer'], ['tree', 'pod', 'bean']], [
          ['«Chocolate», «chócolet»; «cocoa», «cóucou», cacao; «factory», «fáctori», fábrica.', [0, 1, 2]],
          ['«Guide», «gáid», guía; «room», «rum», salón; «visit», visitar.', [3, 4, 5]],
          ['«Farm», «farm», finca; «river», «ríver», río; «farmer», campesino.', [6, 7, 8]],
          ['El cacao crece en un árbol: «tree». Su fruto es una mazorca: «pod».', [9, 10]],
          ['Adentro del «pod» hay granos: «beans», «bins».', [11]],
        ], 'cocoa cacao, factory fábrica, guide guía, farm finca, pod mazorca, bean grano.'),
        mira('Dentro de la fábrica hay **cosas** para transformar los granos.', [['oven', 'machine'], ['shell', 'paste'], ['sugar', 'milk'], ['mould', 'bar', 'wooden box']], [
          ['«Oven», «áven», es horno, donde se hornea: «baked», «béikt». «Machine», máquina.', [0, 1]],
          ['«Shell», «shel», cáscara; «paste», «péist», pasta.', [2, 3]],
          ['«Sugar», «shúgar», azúcar; «milk», leche; «mixing», «míksing», mezclando.', [4, 5]],
          ['«Mould», «móuld», molde; «bar», «bar», barra de chocolate.', [6, 7]],
          ['«Wooden box», «úden boks», caja de madera.', [8]],
          ['Además: «thick», «zik», espeso; «brown», café; «warm», «uorm», tibio.', []],
        ], 'oven horno, shell cáscara, paste pasta, mould molde, bar barra, thick espeso, warm tibio.'),
        margen('Pon al margen qué es.', ['el horno', 'la cáscara', 'el molde'], [2, 0, 1], [['a mould'], ['an oven'], ['a shell']], 'Uno da forma, otro calienta y otra cubre el grano.', 'Mould molde, oven horno y shell cáscara.')],
      ['Desde cero: lo que se le hace al cacao',
        mira('En la fábrica a los granos **les pasan** cosas. Cada acción tiene su participio.', [['grind → ground', 'take out → taken out'], ['dry → dried', 'remove → removed'], ['cut → cut', 'roast → roasted'], ['leave → left', 'grow → grown']], [
          ['«Grind», «gráind», moler, da «ground»; «take out», sacar, da «taken out».', [0, 1]],
          ['«Dry», «drái», secar, da «dried»; «remove», «rimúv», quitar, da «removed».', [2, 3]],
          ['«Cut», cortar, se queda «cut»; «roast», «róust», tostar, da «roasted».', [4, 5]],
          ['«Leave», dejar, da «left»; «grow», «gróu», cultivar, da «grown».', [6, 7]],
          ['La segunda forma de cada par es el participio: lo ya hecho.', [0, 2, 4, 6]],
        ], 'grown cultivado, cut cortado, taken out sacado, left dejado, roasted tostado, ground molido.'),
        mira('Sigue el chocolate hasta la **caja**.', [['wrap → wrapped', 'add → added'], ['cool → cooled', 'keep → kept'], ['mix → mixed', 'pour → poured']], [
          ['«Wrap», «rap», envolver, dobla la p: «wrapped». «Add», agregar: «added».', [0, 1]],
          ['«Cool», «cul», enfriar: «cooled». «Keep», «kip», guardar, es especial: «kept».', [2, 3]],
          ['«Mix», «miks», mezclar, da «mixed».', [4]],
          ['«Pour», «por», verter, da «poured».', [5]],
          ['«Become», «bicám», volverse; «everything», «évrizing», todo; «then», luego.', []],
        ], 'added agregado, mixed mezclado, poured vertido, cooled enfriado, wrapped envuelto, kept guardado.'),
        toca('Toca el participio que quiere decir **molido**.', [2], [['grown'], ['kept'], ['ground']], 'Viene de «grind».', '«Ground» es molido.')],
      ['Desde cero: la tienda y los visitantes',
        mira('Al final de la visita hay una **tienda** y reglas para los visitantes.', [['sell → sold', 'open → opened'], ['allow → allowed', 'give → given'], ['serve → served', 'wash → washed'], ['visitor', 'white hat', 'photo']], [
          ['«Sell», vender, da «sold», «sóuld»; «open», abrir, da «opened».', [0, 1]],
          ['«Allow», «aláu», permitir: «allowed»; «give», dar: «given».', [2, 3]],
          ['«Serve», «serv», servir: «served»; «wash», «uósh», lavar: «washed».', [4, 5]],
          ['«Visitor», «vísitor», visitante; «white hat», gorro blanco; «photo», foto.', [6, 7, 8]],
          ['«So», por eso; «inside», dentro; «drew», dibujé; «visited», visitó; «at the end», al final.', []],
        ], 'sold vendido, allowed permitido, given dado, served servido, visitor visitante, photo foto.'),
        mira('Y palabras de **cantidad** y de tiempo.', [['thirty thousand'], ['five hundred'], ['hours', 'some days'], ['next month', 'ready']], [
          ['«Thirty thousand», «zérti záusand», treinta mil.', [0]],
          ['«Five hundred», «fáiv jándred», quinientos.', [1]],
          ['«Hour», «áuer», hora; «some days», unos días.', [2, 3]],
          ['«Next month» es el mes que viene; «ready», «rédi», listo.', [4, 5]],
          ['«Loved», «lavd», me encantó; «smell», «smel», olor; «pictures», «píkchers», dibujos.', []],
        ], 'thousand mil, hundred cientos, hours horas, next month el mes que viene, ready listo.'),
        margen('Pon al margen qué quiere decir.', ['permitido', 'vendido', 'servido'], [1, 2, 0], [['sold'], ['served'], ['allowed']], 'Piensa de qué verbo viene cada una.', 'Sold vendido, served servido y allowed permitido.'),
        mira('Unas palabras más que vas a encontrar al **final** de la lección.', [['another', 'families'], ['minutes', 'sure'], ['not sure yet'], ['been', 'ice cream']], [
          ['«Another», «anáder», otro, y «families», «fámilis», familias.', [0, 1]],
          ['«Minutes», «mínits», minutos, y «sure», «shur», seguro.', [2, 3]],
          ['«We are not sure yet»: todavía no estamos seguros. «Yet», «iet», todavía.', [4]],
          ['«Been», «bin», es «sido»: aparece después de «have» o «has».', [5]],
          ['«Ice cream», «áis crim», es helado.', [6]],
        ], 'another otro, families familias, sure seguro, yet todavía, been sido, ice cream helado.')],
    ],
    luego: {
      'By: quién lo hace': [
        ['Paso a paso: pasar al frente',
          mDib(giro, 'Mira cómo una oración **activa** se vuelve **pasiva**, caja por caja.', { k: 0, n: 0, q: 'My uncle', h: 'fixes', o: 'the radio', O: 'The radio', p: 'is fixed', b: 'by my uncle', r: '' }, [
            ['«My uncle fixes the radio»: mi tío arregla el radio.', { r: 'activa: quién primero' }],
            ['Paso 1: lo que recibe, «the radio», pasa al frente.', { k: 1, r: 'lo que recibe va primero' }],
            ['Paso 2: «is» más el participio, porque es una sola cosa.', { n: 1, r: 'is + fixed' }],
            ['Paso 3: quien actúa va al final con «by».', { n: 2, r: 'by + quien actúa' }],
            ['Con dos radios cambia a «are fixed»: se cuenta lo que va al frente.', { r: 'una: is · varias: are' }],
          ], 'Pasiva: 1) lo que recibe, 2) is o are + participio, 3) by + quien actúa.', 224),
          mira('Practica con **my aunt** y otras palabras.', [['aunt', 'boys', 'girls'], ['makes → made', 'carries → carried'], ['paint → painted'], ['bread', 'boxes', 'walls']], [
            ['«Aunt», «ant», tía; «boys», «bóis», niños; «girls», «guerls», niñas.', [0, 1, 2]],
            ['«Carry», «kéri», cargar: «he carries», y el participio «carried».', [4]],
            ['«Make», hacer, da «made»; «paint», pintar, da «painted».', [3, 5]],
            ['«Bread», pan; «boxes», cajas; «walls», «uols», paredes.', [6, 7, 8]],
            ['Fíjate en cuántas cosas pasan al frente: eso pide «is» o «are».', [6, 7]],
          ], 'aunt tía, boys niños, carry cargar, paint pintar, walls paredes; made, carried, painted.'),
          xpHaz('fichas', 'Pasa a pasiva: **Girls paint the doors.**', { slots: [{ x: 64, y: 46, w: 100 }, { x: 170, y: 46, w: 100 }, { x: 277, y: 46, w: 106 }], fichas: ['The doors', 'are painted', 'by girls.', 'is painted'], meta: ['The doors', 'are painted', 'by girls.'], alto: 90, pista: '«Doors» son puertas: son varias.' }, '«The doors are painted by girls.»')],
        ['Paso a paso: tapar a quien actúa',
          mira('Para hallar **quién actúa**, pregunta después de «by».', [['The room is painted', 'by my father.'], ['The cake is cut', 'by hand.'], ['The bikes are kept', 'by the tree.'], ['The trees are planted', 'by the neighbours.']], [
            ['«By my father», por mi papá: es una persona, quien actúa.', [1]],
            ['«By hand», a mano: dice cómo, no quién.', [3]],
            ['«By the tree», junto al árbol: dice dónde.', [5]],
            ['«By the neighbours», por los vecinos: quien actúa.', [7]],
            ['Para taparlo, toca solo el pedazo que nombra personas que actúan.', [1, 7]],
          ], 'Tapa lo que dice quién: una persona tras by. Ni cómo ni dónde.'),
          mira('Palabras de las **oraciones** de la fábrica.', [['floor', 'women'], ['closed', 'sacks'], ['hot milk', 'brought'], ['cleaned', 'door']], [
            ['«Floor», piso; «women», «uímen», mujeres.', [0, 1]],
            ['«Closed», «clóusd», cerrado; «sacks», «saks», bultos.', [2, 3]],
            ['«Hot milk», leche caliente; «brought», «brot», traído, de «bring».', [4, 5]],
            ['«Cleaned», «clind», limpiado; «door», puerta.', [6, 7]],
          ], 'floor piso, women mujeres, sacks bultos, brought traído, cleaned limpiado.'),
          toca('«The windows are washed by Carlos.» Toca quién actúa.', [2], [['The windows'], ['are washed'], ['by Carlos.']], 'Busca la persona.', '«By Carlos» dice quién lava.')],
        ['Paso a paso: seguir la fábrica',
          mira('Un proceso se cuenta **en orden**, con palabras de tiempo.', [['First,', 'the oranges are washed.'], ['Next,', 'they are cut.'], ['Then', 'the juice is poured into glasses.'], ['Finally,', 'it is served.']], [
            ['«First», primero: se lavan las naranjas.', [0, 1]],
            ['«Next», después: se cortan.', [2, 3]],
            ['«Then», luego: el jugo se vierte en vasos. «Into», dentro de.', [4, 5]],
            ['«Finally», por último: se sirve.', [6, 7]],
            ['Cada paso es una pasiva: la cosa, «is» o «are» y el participio.', [1, 3, 5, 7]],
          ], 'First, next, then y finally ordenan los pasos; cada paso dice qué se le hace a algo.'),
          margen('Ordena la receta del jugo.', ['1.º', '2.º', '3.º'], [2, 0, 1], [['The juice is served.'], ['The oranges are washed.'], ['The oranges are cut.']], 'No se puede servir lo que todavía no está cortado.', 'Se lavan, se cortan y al final se sirve.')],
      ],
      'Más difícil: ayer y mañana': [
        ['Paso a paso: escoger is, was o will be',
          mira('Dos preguntas: **¿cuándo?** y **¿cuántas cosas?**', [['today · every day', 'is · are'], ['yesterday · last month', 'was · were'], ['tomorrow · next week', 'will be']], [
            ['Hoy y todos los días: «is» (una) o «are» (varias).', [0, 1]],
            ['Ayer o el mes pasado: «was» (una) o «were» (varias).', [2, 3]],
            ['Mañana o la semana que viene: «will be», una o varias.', [4, 5]],
            ['«Last month», el mes pasado; «tomorrow», mañana.', [2, 4]],
            ['«Will» pide «be»: «will» solo no alcanza.', [5]],
          ], 'Presente: is, are. Pasado: was, were. Futuro: will be.'),
          mira('Palabras para completar **oraciones**.', [['pot', 'filled'], ['machine', 'oven'], ['painted', 'cleaned'], ['shop', 'bars']], [
            ['«Pot», «pot», olla; «filled», «fild», llenado.', [0, 1]],
            ['«Machine», máquina, y «oven», horno: ya las viste.', [2, 3]],
            ['«Painted», pintado, y «cleaned», limpiado.', [4, 5]],
            ['«Shop», tienda; «bars», barras de chocolate.', [6, 7]],
            ['«Here», aquí: «brought here», traído aquí.', []],
          ], 'pot olla, filled llenado, painted pintado, cleaned limpiado, here aquí.'),
          margen('Pon al margen la palabra que va.', ['were', 'will be', 'is'], [2, 1, 0], [['Now the soup ___ made.'], ['Tomorrow the cake ___ made.'], ['Yesterday the cakes ___ made.']], 'Mira la palabra de tiempo y cuántas cosas son.', 'Now is, tomorrow will be y yesterday were.')],
        ['Paso a paso: completar un aviso',
          mira('En un **aviso** la pasiva dice qué se hace con algo.', [['Bags are checked', 'at the door.'], ['Shoes are left', 'outside.'], ['The garden is opened', 'at nine.'], ['Lunch is served', 'to every student.']], [
            ['«Bags are checked», «bags ar chekt»: las maletas se revisan en la puerta.', [0, 1]],
            ['«Shoes are left outside»: los zapatos se dejan afuera. «Left», dejado.', [2, 3]],
            ['«Opened», «óupend», abierto: el jardín se abre a las nueve.', [4, 5]],
            ['«Served», «sérvd», servido: el almuerzo se sirve a cada estudiante.', [6, 7]],
            ['Siempre «is» o «are» más participio: una cosa pide «is» y varias, «are».', [0, 6]],
          ], 'Is o are + participio: checked, left, opened, served.'),
          mira('Algunas palabras para **avisos** de la fábrica.', [['pay', 'desk'], ['dogs', 'map'], ['night', 'room'], ['sell', 'sold']], [
            ['«Pay», pagar; «desk», «desk», mostrador.', [0, 1]],
            ['«Dogs», perros; «map», «map», mapa.', [2, 3]],
            ['«Night», «náit», noche; «this room», este salón.', [4, 5]],
            ['«Sell» es la acción de vender; «sold», lo vendido.', [6, 7]],
          ], 'pay pagar, desk mostrador, map mapa, night noche, sell vender, sold vendido.'),
          toca('«El almuerzo se **sirve** aquí.» Toca la pasiva.', [1], [['Lunch serves here.'], ['Lunch is served here.'], ['Lunch is serve here.']], 'Busca «is» más participio.', '«Lunch is served here.»')],
        ['Errores comunes',
          mira('Cuatro errores de la **pasiva**.', [['The cake is make', 'The cake is made'], ['The doors is closed', 'The doors are closed'], ['by the table', '≠ quién'], ['I am washing the car.', 'activa']], [
            ['Después de «is» va el participio: «made», no «make».', [1], { 0: 'participio' }],
            ['Varias cosas piden «are»: «The doors are closed».', [3], { 1: 'varias' }],
            ['«By the table» es junto a la mesa: no dice quién.', [4, 5], { 2: 'lugar' }],
            ['En «I am washing» yo hago la acción: es activa.', [6, 7], { 3: 'yo hago' }],
            ['Pasiva solo si algo recibe la acción: be más participio.', [1, 3]],
          ], 'Participio tras be; are con varias; by + lugar no dice quién; I am washing es activa.'),
          toca('Toca las **dos** pasivas bien escritas.', [0, 3], [['The soup was served.'], ['The soup is serve.'], ['We are serving soup.'], ['The chairs are cleaned.']], 'Busca be más participio.', '«The soup was served» y «The chairs are cleaned».')],
        ['Paso a paso: activa o pasiva',
          mira('Para saberlo, pregunta: ¿el de adelante **hace** o **le hacen**?', [['Pedro grows carrots.'], ['Carrots are grown here.'], ['We are cooking lunch.'], ['Lunch will be cooked.'], ['A girl sold the cake.'], ['The cake was sold.']], [
            ['«Pedro grows»: Pedro hace. Es activa.', [0]],
            ['«Carrots are grown»: las zanahorias reciben. Pasiva.', [1]],
            ['«We are cooking»: cocinamos, con -ing: activa.', [2]],
            ['«Lunch will be cooked»: el almuerzo recibe la acción. Pasiva.', [3]],
            ['«A girl sold»: la niña hace. «The cake was sold»: al pastel le hacen.', [4, 5]],
          ], 'Activa: quien va adelante hace. Pasiva: le hacen, con be + participio.'),
          margen('Pon al margen activa o pasiva.', ['activa', 'pasiva'], [1, 0], [['The rooms were cleaned.'], ['Marta cleans the rooms.']], 'Pregunta quién hace la acción.', 'Were cleaned es pasiva; Marta cleans, activa.')],
        ['Paso a paso: lo dice o se deduce',
          mira('Una **regla** puede dejar pistas de lo que pasó.', [['Food is not allowed in the room,'], ['so we ate in the garden.'], ['The garden was green.']], [
            ['La regla: no se permite comida en el salón.', [0]],
            ['«So», por eso: comimos en el jardín. «Ate», comimos.', [1]],
            ['Se deduce que no comieron en el salón, aunque no se diga.', [0, 1]],
            ['El color del jardín está escrito: se dice.', [2]],
            ['Qué comieron no aparece en el texto.', []],
          ], 'Junta la regla con lo que hicieron: así se deduce.'),
          toca('«Dogs are not allowed, so Rex waited outside.» ¿Qué **se deduce**?', [1], [['Rex is a big animal.'], ['Rex is a dog.'], ['Rex likes chocolate.']], '¿Por qué una regla sobre perros dejó a Rex afuera?', 'Se deduce que Rex es un perro.')],
      ],
    },
    practica: {
      'Paso a paso: pasar al frente': ['md-frente'],
      'Paso a paso: tapar a quien actúa': ['md-tapa'],
      'Paso a paso: seguir la fábrica': ['md-fabrica'],
      'Paso a paso: escoger is, was o will be': ['llena-hueco'],
      'Paso a paso: completar un aviso': ['md-aviso'],
      'Paso a paso: activa o pasiva': ['genero-o-cita'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: 'Ya pasas oraciones a la pasiva, sigues procesos y sabes quién actúa y cuándo pasa.',
  });
}
;
//#archivo js/explora-sim-icf-cn.js
// Preicfes · Ciencias Naturales: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Cada idea que antes solo se leía ahora se prueba: se mueve una variable y se ve el efecto. Va después de las lecciones
// detalladas (explora-det-icf-cn-*.js): xpSuma añade la práctica al final del capítulo que explica esa idea.

// ---------------------------------------------------------------------------------------------- Electricidad: circuitos
xpSuma('icf-cn-electrico-1', {
  Ohm: [
    simHaz('circuito', 'La pila es de 6 V. Mueve la **resistencia** hasta que por el bombillo pasen exactamente **3 A**.',
      { v: { V: 6, R: 6 }, mueve: ['R'], hasta: c => simCasi(c.I, 3), sol: { R: 2 } },
      'Con el mismo voltaje, menos resistencia deja pasar más corriente.'),
    simHaz('circuito', 'La resistencia se queda en 4 Ω. Sube el **voltaje** de 4 V a 12 V y mira la corriente.',
      { v: { V: 4, R: 4 }, mueve: ['V'], hasta: (c, v) => v.V === 12, sol: { V: 12 },
        predice: { q: 'Si el voltaje se triplica, la corriente…', ops: ['se triplica', 'no cambia', 'baja a la tercera parte'], bien: 0,
          porque: 'Con la misma resistencia, la corriente crece en la misma proporción que el voltaje.' } },
      'Con la resistencia fija, corriente y voltaje son directamente proporcionales.'),
  ],
  Potencia: [
    simHaz('circuito', 'La resistencia es de 3 Ω. Busca el **voltaje** con que el bombillo gasta **12 W**.',
      { v: { V: 3, R: 3 }, mueve: ['V'], hasta: c => simCasi(c.P, 12), sol: { V: 6 } },
      'Potencia es voltaje por corriente: al doblar el voltaje, la potencia se multiplica por cuatro.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Ondas: medir una onda
xpSuma('icf-cn-ondas-1', {
  'Medir una onda': [
    simHaz('onda', 'Arma una onda con **4 m** de longitud de onda y **3 cuadros** de amplitud.',
      { v: { f: 1, A: 1 }, hasta: (c, v) => simCasi(c.lam, 4) && v.A === 3, sol: { f: 2, A: 3 } },
      'La longitud de onda va de cresta a cresta; la amplitud, del centro a la cresta.'),
  ],
  'La rapidez': [
    simHaz('onda', 'La cuerda es la misma. Sube la **frecuencia** de 2 a 4 ondas por segundo y mira la longitud de onda.',
      { v: { f: 2, A: 2 }, mueve: ['f'], hasta: (c, v) => v.f === 4, sol: { f: 4 },
        predice: { q: 'En la misma cuerda, si la frecuencia se duplica, la longitud de onda…', ops: ['baja a la mitad', 'se duplica', 'queda igual'], bien: 0,
          porque: 'La rapidez la pone la cuerda: más ondas por segundo tienen que ser más cortas.' } },
      'En un mismo medio la rapidez no cambia: si sube la frecuencia, baja la longitud de onda.'),
  ],
});

// ---------------------------------------------------------------------------------- Materia: el tramo plano y la densidad
xpSuma('icf-cn-materia-1', {
  'El tramo plano': [
    simHaz('calienta', 'Sacas hielo a −40 °C y lo pones en la estufa. Avanza el **tiempo** hasta que todo el hielo se haya derretido.',
      { v: { t: 0 }, hasta: (c, v) => v.t >= 5, sol: { t: 5 },
        predice: { q: 'Mientras el hielo se derrite, la temperatura…', ops: ['se queda en 0 °C', 'sube poco a poco', 'baja'], bien: 0,
          porque: 'El calor que entra se gasta en soltar las partículas, no en subir la temperatura.' } },
      'Durante un cambio de estado la temperatura no cambia: la energía separa las partículas.'),
  ],
  Densidad: [
    simHaz('flota', 'El bloque pesa 100 g. Cambia su **volumen** hasta que flote con justo la **mitad** bajo el agua.',
      { v: { m: 100, vol: 50 }, mueve: ['vol'], hasta: c => simCasi(c.d, 0.5), sol: { vol: 200 } },
      'Lo que se hunde de un cuerpo que flota es su densidad comparada con la del agua.'),
    simHaz('flota', 'El volumen queda en 100 cm³. Sube la **masa** de 80 g a 160 g y mira qué hace el bloque.',
      { v: { m: 80, vol: 100 }, mueve: ['m'], hasta: (c, v) => v.m === 160, sol: { m: 160 },
        predice: { q: 'Mismo tamaño y el doble de masa. El bloque…', ops: ['se hunde', 'flota igual', 'flota más alto'], bien: 0,
          porque: 'El doble de masa en el mismo espacio es el doble de densidad: de 0.8 pasa a 1.6.' } },
      'No se hunde lo pesado sino lo denso: mucha masa en poco espacio.'),
  ],
});

// ------------------------------------------------------------------------------------------- Reacciones: ácidos, bases y pH
xpSuma('icf-cn-reacciones-3', {
  'Por diez': [
    simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **1 000 veces más ácida**.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 4, sol: { pH: 4 } },
      'Cada unidad de pH es un factor de 10: tres unidades son 10 · 10 · 10 = 1 000.'),
  ],
  'Neutralizar y diluir': [
    simHaz('neutraliza', 'En el vaso hay 6 gotas de ácido. Agrega **base** hasta que la mezcla quede **neutra**.',
      { v: { ac: 6, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === 0, sol: { ba: 6 } },
      'Neutralizar es emparejar: cada H⁺ con un OH⁻. Si sobra de alguno, ese manda.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Herencia: genes y cruces
xpSuma('icf-cn-herencia-1', {
  'El cuadro': [
    simHaz('punnett', 'Cambia a los **dos progenitores** hasta que 1 de cada 4 hijos muestre el rasgo recesivo.',
      { v: { a: 0, b: 0 }, hasta: c => c.dom === 3, sol: { a: 1, b: 1 } },
      'Tres dominantes por cada recesivo solo sale de dos progenitores Aa.'),
  ],
  'Más difícil: el cruce de prueba': [
    simHaz('punnett', 'El progenitor 2 es **aa**. Mueve el **progenitor 1** hasta que salgan hijos de los dos rasgos.',
      { v: { a: 0, b: 2 }, mueve: ['a'], hasta: c => c.dom === 2, sol: { a: 1 },
        predice: { q: 'Si el progenitor 1 es Aa y el otro aa, los hijos con el rasgo recesivo serán…', ops: ['la mitad', 'ninguno', 'todos'], bien: 0,
          porque: 'El aa siempre da una a; el Aa da una A la mitad de las veces y una a la otra mitad.' } },
      'Cruzar con un aa delata al dominante: si aparece un recesivo, era Aa.'),
  ],
});

// ------------------------------------------------------------------------------------------ Ecosistemas: pirámide de energía
xpSuma('icf-cn-ecosistemas-1', {
  'La décima parte': [
    simHaz('piramide', 'Los productores captan 10 000 kJ. Busca el **nivel** al que solo llegan **10 kJ**.',
      { v: { E: 10000, n: 1 }, mueve: ['n'], hasta: c => simCasi(c.llega, 10), sol: { n: 4 } },
      'Tres pasos de la cadena dividen la energía entre 1 000: por eso hay pocos depredadores.'),
    simHaz('piramide', 'Una sequía deja a los productores con la mitad. Baja su **energía** de 10 000 a 5 000 kJ y mira a los carnívoros.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: (c, v) => v.E === 5000, sol: { E: 5000 },
        predice: { q: 'Si los productores captan la mitad, a los carnívoros les llega…', ops: ['la mitad', 'lo mismo', 'la décima parte'], bien: 0,
          porque: 'Cada nivel recibe la décima parte del anterior: la mitad abajo es la mitad arriba.' } },
      'Lo que pasa en la base de la pirámide se siente, en la misma proporción, en todos los niveles.'),
  ],
});

// ------------------------------------------------------------------------------------------------------ Gases: las leyes
xpSuma('icf-cn-gases-1', {
  Boyle: [
    simHaz('gas', 'El gas está a 2 atm. Empuja el pistón: cambia el **volumen** hasta que la presión sea de **8 atm**.',
      { v: { V: 4, T: 300 }, mueve: ['V'], hasta: c => simCasi(c.P, 8), sol: { V: 1 },
        predice: { q: 'Si el volumen baja a la mitad (sin calentar), la presión…', ops: ['se duplica', 'baja a la mitad', 'no cambia'], bien: 0,
          porque: 'En la mitad del espacio, las partículas chocan el doble contra las paredes.' } },
      'A temperatura fija, presión por volumen no cambia: si uno se divide, la otra se multiplica.'),
  ],
  'Recipiente rígido': [
    simHaz('gas', 'El recipiente no cambia de tamaño. Sube la **temperatura** hasta que la presión sea el **doble**.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => simCasi(c.P, 4), sol: { T: 600 } },
      'A volumen fijo, la presión crece en la misma proporción que la temperatura en kelvin.'),
  ],
});

// ------------------------------------------------------------------------------------------- Movimiento: fuerzas y equilibrio
xpSuma('icf-cn-movimiento-2', {
  'Juntar las fuerzas': [
    ilHaz('empuje', 'Alguien empuja a la derecha con 8 N. Ajusta el **empuje a la izquierda** hasta dejar el carrito en equilibrio.',
      { v: { F1: 8, F2: 2, m: 2 }, mueve: ['F2'], hasta: c => c.neta === 0, sol: { F2: 8 } },
      'Equilibrio no es que no haya fuerzas: es que se anulan y la neta vale cero.'),
  ],
  'Fuerza, masa y aceleración': [
    ilHaz('empuje', 'La fuerza neta es de 8 N. Sube la **masa** de 2 kg a 4 kg con más pesas y mira la aceleración.',
      { v: { F1: 8, F2: 0, m: 2 }, mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 },
        predice: { q: 'Con la misma fuerza neta, si la masa se duplica, la aceleración…', ops: ['baja a la mitad', 'se duplica', 'no cambia'], bien: 0,
          porque: 'La misma fuerza repartida en el doble de masa acelera la mitad.' } },
      'La aceleración es la fuerza neta entre la masa: más masa, más cuesta cambiar el movimiento.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Energía mecánica
xpSuma('icf-cn-energia-1', {
  'Dos formas': [
    simHaz('energia', 'El carro está quieto a 10 m. Baja su **altura** hasta que la energía cinética iguale a la potencial.',
      { v: { h: 10 }, hasta: c => simCasi(c.Ep, c.Ec), sol: { h: 5 } },
      'Sin roce, lo que baja la energía potencial es exactamente lo que sube la cinética.'),
  ],
  'El cuadrado': [
    simHaz('energia', 'Abajo el carro va a 14.1 m/s. Súbelo de 0 m hasta la **altura** donde va a la mitad: 7.1 m/s.',
      { v: { h: 0 }, hasta: c => simCasi(c.Ec, 50), sol: { h: 7.5 },
        predice: { q: 'Para ir a la mitad de la rapidez máxima, el carro necesita…', ops: ['un cuarto de la energía cinética', 'la mitad de la energía cinética', 'la misma energía cinética'], bien: 0,
          porque: 'La energía cinética va con el cuadrado de la rapidez: la mitad de rapidez es un cuarto.' } },
      'La energía cinética depende del cuadrado de la rapidez: doble rapidez, cuatro veces la energía.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc.js
// Preicfes · Sociales y Ciudadanas: modelos manipulables dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Tres clases de ilustración para el componente: el modelo que se mueve (mercado), la línea de tiempo que se arma por causas
// y la fuente que se desarma en su argumento. Va después de las lecciones detalladas (explora-det-icf-sc-*.js).

// ------------------------------------------------------------------------------------------ Economía: oferta y demanda
xpSuma('icf-sc-economia-1', {
  'Oferta y demanda': [
    simHaz('mercado', 'La libra de fresa está a 9 mil pesos y sobra en los puestos. Mueve el **precio** hasta que no sobre ni falte.',
      { v: { p: 9, dem: 0, ofe: 0 }, mueve: ['p'], hasta: c => c.dif === 0, sol: { p: 6 } },
      'El precio de equilibrio es aquel donde lo que se ofrece iguala lo que se pide.'),
    simHaz('mercado', 'Llega una cosecha enorme. Sube la **cosecha** al máximo y busca el **precio** donde otra vez no sobra ni falta.',
      { v: { p: 6, dem: 0, ofe: 0 }, mueve: ['ofe', 'p'], hasta: (c, v) => v.ofe === 2 && c.dif === 0, sol: { ofe: 2, p: 4 },
        predice: { q: 'Hay mucha más fresa y las mismas ganas de comprarla. El precio de equilibrio…', ops: ['baja', 'sube', 'queda igual'], bien: 0,
          porque: 'Con más producto y la misma demanda, sobra: solo se vende todo a menor precio.' } },
      'Cuando la oferta crece y la demanda no, el precio de equilibrio baja y se vende más.'),
  ],
  'Más difícil: dos cambios a la vez': [
    simHaz('mercado', 'Mejora la cosecha y la fresa se pone de moda. Sube al máximo la **cosecha** y las **ganas**, y busca el equilibrio.',
      { v: { p: 9, dem: 0, ofe: 0 }, hasta: (c, v) => v.ofe === 2 && v.dem === 2 && c.dif === 0, sol: { ofe: 2, dem: 2, p: 6 },
        predice: { q: 'Suben a la vez la oferta y la demanda. Lo único seguro es que sube…', ops: ['la cantidad que se vende', 'el precio', 'nada: todo queda igual'], bien: 0,
          porque: 'La cosecha empuja el precio abajo y la moda arriba; las dos hacen vender más.' } },
      'Con dos cambios a la vez, mira hacia dónde empuja cada uno: pueden sumarse o anularse.'),
  ],
});

// ------------------------------------------------------------------------------- Historia: la independencia en una línea
xpSuma('icf-sc-historia-1', {
  'Más difícil: razones de afuera y de adentro': [
    xpLinea('Arma la cadena en la línea: el malestar que venía **de fondo**, el **detonante**, la respuesta criolla y la batalla que la decidió.',
      { hitos: [[1781, 'Comuneros'], [1808, 'Rey preso'], [1810, 'Juntas'], [1819, 'Boyacá']],
        pista: 'Primero la protesta comunera por los impuestos; luego España queda sin rey; después, las juntas.' },
      'El malestar venía de lejos; el rey preso en 1808 fue el detonante de las juntas de 1810.'),
  ],
});

// ---------------------------------------------------------------------------------- Fuentes: qué sostiene un discurso
xpSuma('icf-sc-fuentes-3', {
  'Más difícil: qué sostiene un discurso': [
    xpHaz('mapa', 'Un concejal habla en la plaza. Arma el **esqueleto** de su discurso: qué pide y con qué lo sostiene.', { oraciones: [
      { t: 'Vecinos, hoy cumplimos cien años como municipio.', nota: 'Es el saludo y la ocasión: ambienta el discurso, pero no pide ni sostiene nada.' },
      { t: 'Este municipio debe arreglar la vía al río antes que la plaza.', rol: 'tesis' },
      { t: 'Por esa vía sale toda la cosecha.', rol: 'razon' },
      { t: 'Cada invierno deja incomunicadas a tres veredas.', rol: 'razon' },
      { t: 'Dirán que la plaza es la cara del pueblo.', rol: 'objecion' },
      { t: 'Pero una cara bonita no llena los camiones.', rol: 'respuesta' },
    ] }, 'En un discurso, separa lo que emociona de lo que sostiene: la petición, sus razones y a quién contesta.'),
  ],
});
;
//#archivo js/explora-sim-icf-lc.js
// Preicfes · Lectura Crítica: el mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). El texto sigue siendo la
// escena, y ahora se le arma el esqueleto: tesis, razones, contraargumento y respuesta. Las oraciones que no entran (el tema,
// un recuerdo, un adorno) son las trampas de siempre y dicen por qué no sostienen nada.
// Va después de las lecciones detalladas (explora-det-icf-lc-*.js).
xpSuma('icf-lc-argumento-1', {
  'El otro lado': [
    xpHaz('mapa', 'Arma el **mapa** de este texto: qué defiende, con qué razones, qué le objetan y qué responde.', { oraciones: [
      { t: 'Muchos colegios prohíben el celular en clase.', nota: 'Eso dice de qué se habla: es el tema. Todavía no defiende nada.' },
      { t: 'El celular debería poder usarse en algunas clases.', rol: 'tesis' },
      { t: 'Con él se consulta un dato en segundos.', rol: 'razon' },
      { t: 'Además, casi todos los trabajos de hoy lo exigen.', rol: 'razon' },
      { t: 'Es cierto que distrae.', rol: 'objecion' },
      { t: 'Pero el profesor puede fijar los momentos de uso.', rol: 'respuesta' },
    ] }, 'Un argumento completo: tesis, razones que responden «¿por qué?», lo que diría el otro y su respuesta.'),
  ],
  'Más difícil: la tesis que llega al final': [
    xpHaz('mapa', 'Aquí la tesis **no** va de primera. Arma el mapa: busca la oración que todas las demás sostienen.', { oraciones: [
      { t: 'Mi abuela recuerda el barrio lleno de guayabos.', nota: 'Es un recuerdo que ambienta: no responde por qué hace falta la sombra.' },
      { t: 'A mediodía el cemento del parque quema y nadie sale.', rol: 'razon' },
      { t: 'Los niños terminan jugando en la calle, entre los carros.', rol: 'razon' },
      { t: 'Algunos dirán que sembrar árboles cuesta mucho.', rol: 'objecion' },
      { t: 'Pero más cuesta un parque que nadie puede usar.', rol: 'respuesta' },
      { t: 'Por eso el parque nuevo debe tener sombra antes que otra cancha.', rol: 'tesis' },
    ] }, 'La tesis no se reconoce por su lugar sino por su papel: es lo que las demás oraciones sostienen.'),
  ],
});

xpSuma('icf-lc-argumento-2', {
  'Más firme o más débil': [
    xpHaz('mapa', 'Antes de pesar un argumento hay que verlo armado. Pon cada oración en su casilla.', { oraciones: [
      { t: 'La ciclovía de los domingos debería extenderse al sábado.', rol: 'tesis' },
      { t: 'El domingo pasado la usaron doce mil personas.', rol: 'razon' },
      { t: 'A mí me encanta montar en bicicleta.', nota: 'Es un gusto de quien escribe: no le da a nadie más un motivo para aceptar la tesis.' },
      { t: 'Quienes la usan visitan menos al médico, según el hospital.', rol: 'razon' },
      { t: 'Los comerciantes temen perder clientes.', rol: 'objecion' },
    ] }, 'Un gusto personal no es una razón: una razón tiene que servirle también a quien no piensa igual.'),
  ],
});
;
//#archivo js/explora-sim-icf-en.js
// Preicfes · Inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): la conversación que se arma y
// el aviso que se cuelga en su lugar. Cada respuesta que suena parecida y no contesta dice por qué: son las trampas del examen
// (repetir una palabra, cambiar el auxiliar, contestar otra pregunta). Va después de las lecciones detalladas.
const enCharla = (texto, lugar, quien, turnos, fichas, idea) => xpHaz('charla', texto, { escena: lugar[2], lugar: { en: lugar[0], es: lugar[1] }, quien, turnos, fichas }, idea);
const enDice = (de, t, es) => ({ de, t, es });
const enHueco = (de, hueco) => ({ de, hueco });
// Pistas de los pasos de una lección, en su orden: salen cuando se falla por segunda vez.
const enPistas = t => { for (const [id, l] of Object.entries(t)) EXPLORA[id].pasos.filter(p => p.tipo === 'charla' || p.tipo === 'letrero').forEach((p, k) => { p.pista = l[k]; }); };

// ------------------------------------------------------------------------------------------- Conversaciones: preguntar
xpSuma('icf-en-dialogos-1', {
  'La palabra que pregunta': [
    enCharla('Clara pregunta en el paradero. Pon la **respuesta** que trae el dato que pide cada pregunta.', ['At the bus stop', 'en el paradero', 'paradero'], ['Clara', 'Driver'], [
      enDice(0, 'Excuse me, where does this bus go?', 'Disculpe, ¿adónde va este bus?'), enHueco(1, 0),
      enDice(0, 'And how long does it take?', '¿Y cuánto se demora?'), enHueco(1, 1),
      enDice(0, 'Great, thank you!', '¡Qué bien, gracias!'),
    ], [
      { t: 'About twenty minutes.', es: 'Unos veinte minutos.', ok: 1 },
      { t: 'To the city centre.', es: 'Al centro de la ciudad.', ok: 0 },
      { t: 'Yes, it does.', es: 'Sí, lo hace.', nota: '«Where» y «How long» piden un dato. «Yes, it does» solo contesta una pregunta de sí o no.' },
      { t: 'At seven o’clock.', es: 'A las siete en punto.', nota: 'Eso es una hora: contestaría «What time…?», no «Where» ni «How long».' },
    ], '«Where» pide un lugar y «How long» una duración: la primera palabra dice qué dato esperar.'),
  ],
  'El auxiliar se repite': [
    enCharla('Dos compañeros se conocen. Pon la **respuesta corta** que usa el mismo verbo pequeño de la pregunta.', ['At school', 'en el colegio', 'colegio'], ['Luis', 'Emma'], [
      enDice(0, 'Hi! Do you live near here?', '¡Hola! ¿Vives cerca de aquí?'), enHueco(1, 0),
      enDice(0, 'Is your house far from school?', '¿Tu casa queda lejos del colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I am.', es: 'Sí, lo soy.', nota: 'La pregunta empieza con «Do», así que la respuesta corta lleva «do», no «am».' },
      { t: 'No, it isn’t.', es: 'No, no queda.', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, vivo.', ok: 0 },
      { t: 'No, it doesn’t.', es: 'No, no lo hace.', nota: 'La pregunta empieza con «Is»: la respuesta corta lleva «isn’t», no «doesn’t».' },
    ], 'La respuesta corta repite el auxiliar de la pregunta: «Do you…?» → «I do»; «Is it…?» → «it isn’t».'),
  ],
  'La trampa de la palabra repetida': [
    enCharla('En la tienda preguntan por un precio. Cuidado: una respuesta **repite una palabra** y no contesta.', ['In a shop', 'en una tienda', 'tienda'], ['Customer', 'Seller'], [
      enDice(0, 'How much is this umbrella?', '¿Cuánto cuesta esta sombrilla?'), enHueco(1, 0),
      enDice(0, 'OK, I’ll take it.', 'Bueno, la llevo.'),
    ], [
      { t: 'It’s a big umbrella.', es: 'Es una sombrilla grande.', nota: 'Repite «umbrella», pero no dice el precio. «How much» pide cuánto cuesta.' },
      { t: 'It’s ten dollars.', es: 'Cuesta diez dólares.', ok: 0 },
      { t: 'Yes, it’s mine.', es: 'Sí, es mía.', nota: 'Dice de quién es la sombrilla. Nadie preguntó eso: preguntaron el precio.' },
    ], 'Repetir una palabra de la pregunta no es responderla: mira qué dato pide.'),
  ],
});

// ----------------------------------------------------------------------------------------------- Conversaciones: cortesía
xpSuma('icf-en-dialogos-2', {
  'Pedir y ofrecer': [
    enCharla('Una vendedora ofrece ayuda. Pon lo que diría un cliente **amable** en cada momento.', ['In a clothes shop', 'en una tienda de ropa', 'ropa'], ['Assistant', 'Customer'], [
      enDice(0, 'Good morning. Can I help you?', 'Buenos días. ¿Le puedo ayudar?'), enHueco(1, 0),
      enDice(0, 'Would you like to try this one on?', '¿Le gustaría medirse esta?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I can.', es: 'Sí, yo puedo.', nota: '«Can I help you?» ofrece ayuda. No pregunta qué sabes hacer: se acepta o se rechaza.' },
      { t: 'Yes, I’d love to.', es: 'Sí, me encantaría.', ok: 1 },
      { t: 'Yes, please. I’m looking for a jacket.', es: 'Sí, por favor. Busco una chaqueta.', ok: 0 },
      { t: 'Yes, I like.', es: '(mal dicho)', nota: '«Would you like to…?» invita a hacer algo: se contesta «I’d love to», no «I like».' },
    ], 'Una oferta se acepta con «Yes, please» o «I’d love to», y se rechaza con «No, thanks».'),
  ],
  'Quejas, gracias y disculpas': [
    enCharla('Alguien se disculpa y alguien agradece. Pon la **respuesta de cortesía** que corresponde a cada una.', ['At a café', 'en una cafetería', 'cafe'], ['Waiter', 'Sara'], [
      enDice(0, 'I’m so sorry, your coffee is late.', 'Qué pena, su café se demoró.'), enHueco(1, 0),
      enDice(0, 'Here you are. Thank you for waiting.', 'Aquí tiene. Gracias por esperar.'), enHueco(1, 1),
    ], [
      { t: 'You’re welcome.', es: 'Con gusto.', ok: 1 },
      { t: 'Me too.', es: 'Yo también.', nota: '«Me too» es para decir que a ti te pasa lo mismo. Aquí alguien se disculpa o da las gracias.' },
      { t: 'Don’t worry about it.', es: 'No se preocupe.', ok: 0 },
    ], 'A una disculpa: «Don’t worry about it». A un «thank you»: «You’re welcome».'),
  ],
});

// --------------------------------------------------------------------------------------------- Conversaciones: reaccionar
xpSuma('icf-en-dialogos-3', {
  'Cómo se siente': [
    enCharla('Un amigo te cuenta una noticia buena y una mala. Pon la **reacción** que le corresponde a cada una.', ['After class', 'después de clase', 'colegio'], ['Tom', 'You'], [
      enDice(0, 'Guess what! I passed my driving test.', '¡Adivina! Pasé el examen de conducción.'), enHueco(1, 0),
      enDice(0, 'But my grandmother is in hospital.', 'Pero mi abuela está en el hospital.'), enHueco(1, 1),
    ], [
      { t: 'I’m sorry to hear that.', es: 'Lamento oír eso.', ok: 1 },
      { t: 'You’re welcome.', es: 'Con gusto.', nota: '«You’re welcome» solo responde a «thank you». Aquí nadie dio las gracias.' },
      { t: 'Well done!', es: '¡Bien hecho!', ok: 0 },
      { t: 'Never mind.', es: 'No importa.', nota: '«Never mind» le quita importancia a algo. Ante una noticia triste suena frío.' },
    ], 'La reacción sigue a la noticia: «Well done!» para lo bueno, «I’m sorry to hear that» para lo malo.'),
  ],
  'Planes y promesas': [
    enCharla('Están armando un plan para el sábado. Pon la respuesta que **acepta** y la que **cambia** el plan.', ['On the phone', 'por teléfono', 'casa'], ['Nina', 'Paul'], [
      enDice(0, 'Shall we go to the lake on Saturday?', '¿Vamos al lago el sábado?'), enHueco(1, 0),
      enDice(0, 'Let’s meet at six in the morning.', 'Encontrémonos a las seis de la mañana.'), enHueco(1, 1),
    ], [
      { t: 'That’s too early. How about eight?', es: 'Es muy temprano. ¿Qué tal a las ocho?', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, lo hago.', nota: '«Shall we…?» propone un plan. No es una pregunta con «do»: se contesta «Good idea» o «I’d rather not».' },
      { t: 'Good idea!', es: '¡Buena idea!', ok: 0 },
    ], 'A una propuesta («Shall we…?», «Let’s…») se responde aceptando, rechazando o proponiendo otra cosa.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Avisos en su lugar
xpSuma('icf-en-avisos-1', {
  '¿Dónde está el aviso?': [
    xpHaz('letrero', 'Cuelga cada **aviso** en el lugar donde lo verías. Busca la palabra que delata el lugar.', { lugares: ['library', 'pool', 'restaurant'], avisos: [
      { t: 'No diving in the shallow end', es: 'Prohibido lanzarse en la parte baja', ok: 1, clave: 'diving', nota: '«Diving» es lanzarse al agua: eso solo pasa en una piscina.' },
      { t: 'Please wait here to be seated', es: 'Espere aquí a que le den mesa', ok: 2, clave: 'seated', nota: 'Que te sienten en una mesa («be seated») pasa en un restaurante.' },
      { t: 'Return books by Friday', es: 'Devuelva los libros antes del viernes', ok: 0, clave: 'books', nota: 'Devolver libros («return books») delata una biblioteca.' },
    ] }, 'Un aviso casi nunca dice dónde está: lo delata una palabra que solo cabe en ese lugar.'),
  ],
  'Más difícil: el lugar que comparte una palabra': [
    xpHaz('letrero', 'Los tres avisos hablan de **fish**. Cuélgalos donde se verían: la palabra repetida no ayuda, busca la otra.', { lugares: ['market', 'aquarium', 'restaurant'], avisos: [
      { t: 'Please do not feed the fish', es: 'Por favor no alimente a los peces', ok: 1, clave: 'feed', nota: 'Solo se alimenta («feed») a peces vivos: están en un acuario.' },
      { t: 'Fish of the day: ask your waiter', es: 'Pescado del día: pregunte al mesero', ok: 2, clave: 'waiter', nota: 'El mesero («waiter») atiende en un restaurante.' },
      { t: 'Fresh fish: two kilos for the price of one', es: 'Pescado fresco: dos kilos por el precio de uno', ok: 0, clave: 'kilos', nota: 'Se vende por kilos y con oferta: es un puesto de la plaza de mercado.' },
    ] }, 'Si varios lugares comparten una palabra, esa no decide: decide la que solo cabe en uno.'),
  ],
});

enPistas({
  'icf-en-dialogos-1': ['Mira la primera palabra de cada pregunta: una pide un lugar y la otra, cuánto tiempo.',
    'Fíjate con qué verbo pequeño empieza cada pregunta: ese mismo va en la respuesta.',
    'La pregunta empieza con «How much»: busca la respuesta que trae una cantidad de dinero.'],
  'icf-en-dialogos-2': ['Primero te ofrecen ayuda y luego te invitan a medirte algo: acepta las dos con cortesía.',
    'Una frase le quita importancia a la demora; la otra contesta a las gracias.'],
  'icf-en-dialogos-3': ['Una noticia es alegre y la otra triste: cada una pide un tono distinto.', 'Primero dile que sí al plan; después, pídele cambiar la hora.'],
  'icf-en-avisos-1': ['Busca en cada aviso la cosa o la acción que solo existe en uno de los tres lugares.', 'No mires «fish»: mira qué se hace con el pescado en cada aviso.'],
});
;
//#archivo js/explora-sim-icf-en-2.js
// Preicfes · Inglés en situación, mundos de base (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): una
// conversación ilustrada por lección, en el lugar donde esas palabras se usan. Va después de explora-sim-icf-en.js.

// ------------------------------------------------------------------------------------------------ Primeros pasos: to be
xpSuma('icf-en-base-1', {
  'Preguntar y contestar': [
    enCharla('Primer día de clase. Pon la respuesta que usa bien **am**, **is** o **are**.', ['At school', 'en el colegio', 'colegio'], ['Teacher', 'Student'], [
      enDice(0, 'Hello! Are you a new student?', '¡Hola! ¿Eres un estudiante nuevo?'), enHueco(1, 0),
      enDice(0, 'Is your sister at this school too?', '¿Tu hermana también está en este colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I is.', es: '(mal dicho)', nota: 'Con «I» siempre va «am»: «Yes, I am». «Is» es para he, she o it.' },
      { t: 'No, she isn’t.', es: 'No, ella no.', ok: 1 },
      { t: 'Yes, I am.', es: 'Sí, lo soy.', ok: 0 },
      { t: 'No, you aren’t.', es: 'No, tú no.', nota: 'Preguntan por «your sister» (ella): la respuesta habla de «she», no de «you».' },
    ], 'La respuesta cambia la persona: «Are you…?» → «I am»; «Is your sister…?» → «she is».'),
  ],
});

// ----------------------------------------------------------------------------------------------- Everyday words: tienda
xpSuma('icf-en-palabras-1', {
  'En la tienda: precios': [
    enCharla('Vas por fruta. Pon lo que dice la **vendedora** en cada momento.', ['At the market', 'en la plaza', 'mercado'], ['You', 'Seller'], [
      enDice(0, 'Good morning. How much are the apples?', 'Buenos días. ¿A cómo las manzanas?'), enHueco(1, 0),
      enDice(0, 'Can I have six, please?', '¿Me da seis, por favor?'), enHueco(1, 1),
    ], [
      { t: 'Here you are.', es: 'Aquí tiene.', ok: 1 },
      { t: 'They are red.', es: 'Son rojas.', nota: 'Dice el color. «How much» pregunta el precio, no cómo son.' },
      { t: 'They’re two dollars a kilo.', es: 'A dos dólares el kilo.', ok: 0 },
      { t: 'There are six.', es: 'Hay seis.', nota: '«How much are…?» pide un precio; «There are six» dice cuántas hay.' },
    ], '«How much…?» pide el precio; al entregar algo se dice «Here you are».'),
  ],
});

// ------------------------------------------------------------------------------------------------ Everyday words: salud
xpSuma('icf-en-palabras-2', {
  'Me duele': [
    enCharla('Estás en el consultorio. Pon lo que le contestas a la **doctora**.', ['At the doctor’s', 'en el consultorio', 'medico'], ['Doctor', 'You'], [
      enDice(0, 'Good afternoon. What’s the matter?', 'Buenas tardes. ¿Qué te pasa?'), enHueco(1, 0),
      enDice(0, 'How long have you had it?', '¿Hace cuánto lo tienes?'), enHueco(1, 1),
      enDice(0, 'Take this and drink a lot of water.', 'Toma esto y bebe mucha agua.'),
    ], [
      { t: 'Since yesterday.', es: 'Desde ayer.', ok: 1 },
      { t: 'I’m a student.', es: 'Soy estudiante.', nota: '«What’s the matter?» pregunta qué te duele o qué te pasa, no a qué te dedicas.' },
      { t: 'My head hurts.', es: 'Me duele la cabeza.', ok: 0 },
      { t: 'It’s long.', es: 'Es largo.', nota: '«How long» aquí pregunta por tiempo: desde cuándo. No pide una medida.' },
    ], '«What’s the matter?» pregunta qué te pasa; «How long…?» pide desde cuándo.'),
  ],
});

// ------------------------------------------------------------------------------------------- Everyday words: en la calle
xpSuma('icf-en-palabras-4', {
  'Cómo llegar': [
    enCharla('Un turista está perdido. Pon lo que le **contestas** en cada momento.', ['In the street', 'en la calle', 'calle'], ['Tourist', 'You'], [
      enDice(0, 'Excuse me, where is the bank?', 'Disculpe, ¿dónde queda el banco?'), enHueco(1, 0),
      enDice(0, 'Is it far?', '¿Queda lejos?'), enHueco(1, 1),
      enDice(0, 'Thanks a lot!', '¡Muchas gracias!'),
    ], [
      { t: 'No, it’s five minutes on foot.', es: 'No, queda a cinco minutos a pie.', ok: 1 },
      { t: 'It opens at nine.', es: 'Abre a las nueve.', nota: 'Dice a qué hora abre. Preguntaron dónde queda y si está lejos.' },
      { t: 'Go straight and turn left.', es: 'Siga derecho y voltee a la izquierda.', ok: 0 },
    ], 'A «Where is…?» se contesta con el camino; a «Is it far?», con la distancia o el tiempo.'),
  ],
});

// -------------------------------------------------------------------------------------------- El verbo: todos los días
xpSuma('icf-en-verbos-1', {
  'Do y does': [
    enCharla('Hablan de la rutina. Pon la respuesta con **do** o **does** según de quién se hable.', ['At home', 'en la casa', 'casa'], ['Ana', 'Ben'], [
      enDice(0, 'Do you get up early?', '¿Te levantas temprano?'), enHueco(1, 0),
      enDice(0, 'Does your brother walk to school?', '¿Tu hermano va a pie al colegio?'), enHueco(1, 1),
    ], [
      { t: 'No, he doesn’t. He takes the bus.', es: 'No. Él coge el bus.', ok: 1 },
      { t: 'Yes, I does.', es: '(mal dicho)', nota: '«Does» es solo para he, she o it. Con «I» se dice «Yes, I do».' },
      { t: 'Yes, I do. At six.', es: 'Sí. A las seis.', ok: 0 },
      { t: 'No, he don’t.', es: '(mal dicho)', nota: 'Con «he» el auxiliar es «does»: «he doesn’t», no «he don’t».' },
    ], '«Do» va con I, you, we, they; «does», con he, she, it. La respuesta corta usa el mismo.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Advice, rules and if
xpSuma('icf-en-modales-1', {
  'Should: un consejo': [
    enCharla('En el club, un amigo pide un consejo y pregunta por una regla. Pon **should** y **have to** donde van.', ['At the sports club', 'en el club deportivo', 'club'], ['Leo', 'Coach'], [
      enDice(0, 'My legs hurt after every game.', 'Me duelen las piernas después de cada partido.'), enHueco(1, 0),
      enDice(0, 'Do I have to wear a cap in the pool?', '¿Tengo que usar gorro en la piscina?'), enHueco(1, 1),
    ], [
      { t: 'Yes, you do. It’s a club rule.', es: 'Sí. Es una regla del club.', ok: 1 },
      { t: 'You should drink water.', es: 'Deberías tomar agua.', nota: 'Es un buen consejo, pero no contesta: preguntaron por una regla, y esa se responde con «have to».' },
      { t: 'You should stretch before you play.', es: 'Deberías estirar antes de jugar.', ok: 0 },
    ], '«Should» aconseja (puedes no hacerlo); «have to» obliga (es la regla).'),
  ],
});

enPistas({
  'icf-en-base-1': ['Mira de quién habla cada pregunta: de ti («you») o de tu hermana («she»).'],
  'icf-en-palabras-1': ['La primera pregunta pide un precio; en la segunda te piden que entregues algo.'],
  'icf-en-palabras-2': ['Primero cuenta qué te duele; después, desde cuándo.'],
  'icf-en-palabras-4': ['Primero el camino para llegar; después, qué tan lejos queda.'],
  'icf-en-verbos-1': ['Una pregunta habla de ti («you») y la otra de tu hermano («he»): cambia el auxiliar.'],
  'icf-en-modales-1': ['El dolor de piernas pide un consejo; el gorro de la piscina es una regla del club.'],
});
;
//#archivo js/explora-sim-icf-cn-2.js
// Preicfes · Ciencias Naturales: segunda tanda de simulaciones dentro de la explicación (spec
// 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-sim-icf-cn.js.

// ------------------------------------------------------------------------------------------------ Calor: mezclar agua
xpSuma('icf-cn-energia-2', {
  'Más difícil: mezclar cantidades distintas': [
    simHaz('mezcla', 'Hay agua a 80 °C y a 20 °C. Cambia los **vasos** de cada una hasta que la mezcla quede a **35 °C**.',
      { v: { a: 2, b: 2 }, hasta: c => simCasi(c.T, 35), sol: { a: 1, b: 3 },
        predice: { q: 'Un vaso a 80 °C y tres a 20 °C. La mezcla queda…', ops: ['en 50 °C', 'más cerca de 20 °C', 'más cerca de 80 °C'], bien: 1,
          porque: 'Hay tres veces más agua fría: su temperatura pesa tres veces más en la mezcla.' } },
      'La temperatura final no es el promedio simple: pesa más la que tiene más cantidad.'),
  ],
});

// --------------------------------------------------------------------------------------------------- Célula: ósmosis
xpSuma('icf-cn-celula-1', {
  'El agua busca lo salado': [
    simHaz('osmosis', 'La célula está en agua casi sin sal y se hincha. Sube la **sal de afuera** hasta que ni entre ni salga agua de más.',
      { v: { fuera: 1 }, hasta: c => c.neto === 0, sol: { fuera: 5 } },
      'El agua pasa hacia el lado más salado hasta que los dos lados quedan iguales.'),
    simHaz('osmosis', 'Ahora pásala a agua de mar: sube la **sal de afuera** hasta 10 y mira qué le pasa.',
      { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 10, sol: { fuera: 10 },
        predice: { q: 'En agua mucho más salada que ella, la célula…', ops: ['se hincha', 'se arruga', 'queda igual'], bien: 1,
          porque: 'El agua sale hacia donde hay más sal, y la célula pierde volumen.' } },
      'En un medio más salado la célula pierde agua; en uno menos salado, la gana.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Luz: rebotar y doblarse
xpSuma('icf-cn-ondas-2', {
  Rebotar: [
    simHaz('rayo', 'El rayo llega a 70° de la normal. Cambia el **ángulo con que llega** hasta que rebote a **40°**.',
      { v: { i: 70, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La luz rebota con el mismo ángulo con que llega, medido desde la normal.'),
  ],
  Doblarse: [
    simHaz('rayo', 'Abajo hay aire y la luz sigue derecho. Cambia el **material de abajo** por el que más la frena.',
      { v: { i: 40, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 },
        predice: { q: 'Al pasar del aire a un material que la frena, el rayo…', ops: ['se aleja de la normal', 'se acerca a la normal', 'sigue derecho'], bien: 1,
          porque: 'El lado del rayo que entra primero se frena antes, y el rayo gira hacia la normal.' } },
      'Al entrar a un medio donde viaja más lento, la luz se acerca a la normal; al salir, se aleja.'),
  ],
});

// ------------------------------------------------------------------------------------------------------- El átomo
xpSuma('icf-cn-atomo-1', {
  'Tres partículas': [
    simHaz('atomo', 'Empiezas con hidrógeno. Arma un átomo de **carbono** neutro con masa **14**.',
      { v: { p: 1, n: 0, e: 1 }, hasta: c => c.sim === 'C' && c.masa === 14 && c.carga === 0, sol: { p: 6, n: 8, e: 6 } },
      'Protones: qué elemento es. Protones más neutrones: su masa. Electrones iguales a protones: neutro.'),
  ],
  'Isótopos e iones': [
    simHaz('atomo', 'Este es oxígeno neutro. Conviértelo en un **ion de carga 2−** sin que deje de ser oxígeno.',
      { v: { p: 8, n: 8, e: 8 }, hasta: (c, v) => v.p === 8 && c.carga === -2, sol: { e: 10 },
        predice: { q: 'Para volverlo un ion sin cambiar de elemento hay que mover…', ops: ['los protones', 'los neutrones', 'los electrones'], bien: 2,
          porque: 'Los protones definen el elemento; la carga cambia al ganar o perder electrones.' } },
      'Un ion cambia sus electrones; un isótopo, sus neutrones. Si cambian los protones, es otro elemento.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Disoluciones: diluir
xpSuma('icf-cn-gases-2', {
  Diluir: [
    simHaz('diluye', 'Hay 40 g de soluto en 2 L. Agrega agua: sube el **volumen** hasta que la concentración baje a la **mitad**.',
      { v: { g: 40, V: 2 }, mueve: ['V'], hasta: c => simCasi(c.conc, 10), sol: { V: 4 },
        predice: { q: 'Al agregar agua, los gramos de soluto que hay en el vaso…', ops: ['bajan a la mitad', 'no cambian', 'suben'], bien: 1,
          porque: 'Solo se agregó agua: el mismo soluto queda repartido en más volumen.' } },
      'Diluir no quita soluto: lo reparte en más volumen. El doble de volumen da la mitad de concentración.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc-2.js
// Preicfes · Sociales y Ciudadanas: segunda tanda (spec 2026-12-01-preicfes-mejoras-aprendizaje): inflación y tres líneas de
// tiempo que se arman por causas. Va después de explora-sim-icf-sc.js.

// ------------------------------------------------------------------------------------------------ Economía: inflación
xpSuma('icf-sc-economia-2', {
  Inflación: [
    simHaz('precios', 'Los precios subieron 10 %. Sube el **salario** hasta que alcance para las mismas 10 canastas.',
      { v: { s: 0, i: 10 }, mueve: ['s'], hasta: c => c.alcanza === 10, sol: { s: 10 } },
      'Si el salario sube lo mismo que los precios, se compra lo mismo: el salario real no cambió.'),
    simHaz('precios', 'Este año los precios subieron 15 %. Sube el **salario** solo 5 % y mira cuántas canastas alcanzas.',
      { v: { s: 0, i: 15 }, mueve: ['s'], hasta: (c, v) => v.s === 5, sol: { s: 5 },
        predice: { q: 'El salario sube 5 % y los precios 15 %. Con ese salario se compra…', ops: ['más que antes', 'lo mismo', 'menos que antes'], bien: 2,
          porque: 'Hay más plata en el bolsillo, pero cada cosa subió más: el salario real bajó.' } },
      'Un aumento de salario menor que la inflación es, en la práctica, una pérdida de poder de compra.'),
  ],
});

// ---------------------------------------------------------------------------------------- Historia: el siglo XIX
xpSuma('icf-sc-historia-2', {
  'Más difícil: guerras civiles y un país que se parte': [
    xpLinea('Arma la línea: del país de **estados casi sueltos** al país que **pierde un pedazo**.',
      { hitos: [[1863, 'Federalismo'], [1886, 'Centralismo'], [1899, 'Mil Días'], [1903, 'Sin Panamá']],
        pista: 'Primero los estados con mucho poder; luego el poder vuelve al centro; después la guerra y la separación.' },
      'El péndulo entre federalismo y centralismo terminó en guerra, y la guerra dejó al país sin Panamá.'),
  ],
});

// ----------------------------------------------------------------------------------------- Historia: el siglo XX
xpSuma('icf-sc-historia-3', {
  'Un pacto con puerta cerrada': [
    xpLinea('Arma la línea del siglo XX: de la **huelga reprimida** al pacto de dos partidos y a la **nueva Constitución**.',
      { hitos: [[1928, 'Bananeras'], [1948, '9 de abril'], [1958, 'Frente Nacional'], [1991, 'Constitución']],
        pista: 'Primero la huelga; veinte años después, el asesinato de un líder; luego el pacto, y al final la apertura.' },
      'La violencia llevó al pacto de dos partidos, y la exclusión de ese pacto, a pedir una Constitución más abierta.'),
  ],
});

// -------------------------------------------------------------------------------------- El mundo: de una guerra a otra
xpSuma('icf-sc-mundo-2', {
  'De una guerra a otra': [
    xpLinea('Arma la cadena que va de una guerra mundial a la otra: la paz que **humilla** y la **crisis** van en medio.',
      { hitos: [[1914, 'Gran Guerra'], [1919, 'Versalles'], [1929, 'Crisis del 29'], [1939, 'Segunda Guerra']],
        pista: 'La guerra termina con un tratado; diez años después llega la crisis; con ella crecen los extremismos.' },
      'Una paz que castiga y una crisis económica prepararon el terreno de la Segunda Guerra.'),
  ],
});
