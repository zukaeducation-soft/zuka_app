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
      'Desde cero: la comida': ['en-imagen'],
      'Paso a paso: leer una lista': ['en-parejas', 'en-arma'],
      'Paso a paso: elegir a, an o some': ['en-hueco', 'en-arma'],
      'Paso a paso: leer un precio': ['en-arma'],
      'Paso a paso: pedir en la mesa': ['en-hueco', 'en-arma'],
      'Más difícil: dónde se guarda': ['en-lee'],
      'Paso a paso: preguntar al comprar': ['en-dialogo', 'en-arma'],
      'Errores comunes': ['en-habla'],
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
      'Las partes del cuerpo': ['en-parejas'],
      'Paso a paso: nombrar cada parte': ['en-parejas'],
      'Me duele': ['en-arma'],
      'Paso a paso: hurt o hurts': ['en-hueco', 'en-arma'],
      'Quién atiende': ['en-dialogo'],
      'Paso a paso: ¿a quién voy?': ['en-arma'],
      'Paso a paso: la receta y la hora': ['en-hueco', 'en-lee'],
      'Más difícil: las órdenes del cuerpo': ['en-arma'],
      'Paso a paso: obedecer una orden': ['en-arma'],
      'Errores comunes': ['en-habla'],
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
      'La ropa': ['en-parejas'],
      'Los colores': ['en-arma'],
      'Paso a paso: color y prenda': ['en-arma'],
      'El clima': ['en-imagen'],
      'Paso a paso: leer el clima': ['en-hueco', 'en-arma'],
      'Paso a paso: empacar la maleta': ['en-dialogo'],
      'Más difícil: vestirse paso a paso': ['en-hueco'],
      'Paso a paso: las preguntas y órdenes': ['en-arma', 'en-arma'],
      'Errores comunes': ['en-lee', 'en-habla'],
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
      'Los lugares del pueblo': ['en-parejas'],
      'Paso a paso: quién está al lado': ['en-hueco', 'en-arma'],
      'Cómo llegar': ['en-parejas'],
      'Paso a paso: seguir un recorrido': ['en-arma'],
      'El viaje en bus': ['en-lee'],
      'Paso a paso: leer un tiquete': ['en-arma', 'en-dialogo'],
      'Más difícil: ratos libres y oficios': ['en-arma'],
      'Paso a paso: la agenda del fin de semana': ['en-hueco'],
      'Paso a paso: oficios y herramientas': ['en-arma'],
      'Errores comunes': ['en-habla'],
    },
    cierre: 'Ya puedes ubicarte en un pueblo, viajar en bus, contar tu fin de semana y hablar de oficios.',
  });
}
