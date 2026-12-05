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
      'Desde cero: el club deportivo': ['en-imagen'],
      'Desde cero: lo que se hace en el club': ['en-parejas'],
      'Have to: tener que': ['en-arma', 'en-hueco'],
      "Don't have to y mustn't": ['en-arma', 'en-arma'],
      'Paso a paso: dar el consejo justo': ['en-dialogo', 'en-arma'],
      'Paso a paso: ¿se puede pasar?': ['en-lee'],
      'Paso a paso: armar preguntas y negaciones': ['en-arma'],
      'Paso a paso: escoger la forma': ['en-hueco'],
      'Errores comunes': ['en-habla'],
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
      'Desde cero: el paseo al lago': ['en-imagen'],
      'Desde cero: comer, contar y volver': ['en-parejas'],
      'If: la condición': ['en-arma', 'en-hueco'],
      "Will y won't: lo que pasará": ['en-arma'],
      'Might: quizá': ['en-arma', 'en-hueco'],
      'Paso a paso: unir las mitades': ['en-lee'],
      'Paso a paso: escoger el camino': ['en-dialogo'],
      'Paso a paso: completar con if': ['en-arma'],
      'Errores comunes': ['en-arma'],
      'Paso a paso: lo dice o se deduce': ['en-habla'],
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
      'Desde cero: la fábrica de chocolate': ['en-imagen'],
      'Desde cero: lo que se le hace al cacao': ['en-parejas'],
      'Lo que le pasa a algo': ['en-arma'],
      'Is, are y el participio': ['en-hueco', 'en-arma'],
      'Paso a paso: pasar al frente': ['en-arma'],
      'Paso a paso: seguir la fábrica': ['en-lee'],
      'Paso a paso: escoger is, was o will be': ['en-hueco'],
      'Paso a paso: completar un aviso': ['en-arma'],
      'Errores comunes': ['en-arma'],
      'Paso a paso: activa o pasiva': ['en-dialogo'],
      'Paso a paso: lo dice o se deduce': ['en-habla'],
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
;
//#archivo js/explora-cn-medir.js
// Ciencias del Preicfes, mundo medir: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala: probeta, báscula, dinamómetro o jeringa. o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Plano de una gráfica: abajo de 0 a xm (marcas cada sx), a la izquierda de 0 a ym (rayas cada sy, número cada et).
  const G = { x0: 56, y0: 160, W: 250, H: 120 };
  const px = (o, a) => G.x0 + a / o.xm * G.W, py = (o, b) => G.y0 - b / o.ym * G.H;
  const plano = (K, o) => {
    let s = '';
    for (let a = 0; a <= o.xm + 1e-9; a += o.sx) s += K.l(px(o, a), G.y0, px(o, a), G.y0 - G.H, 'ls') + K.t(px(o, a), G.y0 + 22, fmt(a), 's tm');
    for (let b = 0; b <= o.ym + 1e-9; b += o.sy) s += K.l(G.x0, py(o, b), G.x0 + G.W, py(o, b), 'ls') + (Math.abs(b / o.et - Math.round(b / o.et)) < 1e-9 ? K.t(G.x0 - 8, py(o, b) + 4, fmt(b), 's tm', 'end') : '');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    return s + K.t(G.x0 + G.W, G.y0 + 38, o.ex, 's ta', 'end') + K.t(12, 22, o.ey, 's tg', 'start');
  };

  // ───────────────────────────────── medir-1: (primera de la ruta, sin conecta) prepara medir-2 con la báscula en gramos
  const BAS = { x: 150, w: 50, y0: 176, h: 140, min: 0, max: 2000, marca: 100, et: 500, paso: 100, uni: 'gramos' };
  const bascula = (v, K) => K.r(30, 120, 86, 56, 'fg', 10) + K.t(73, 144, 'arroz', 's') + K.t(73, 162, '1.5 kg', 's tg')
    + columna(K, BAS, v.g) + K.ar(126, 148, 144, 148, 'lm');
  xpCambia('icf-cn-medir-1', {
    '$': { ...xpHaz('dibujo', 'Una bolsa de arroz dice **1.5 kg**, pero la báscula marca en **gramos**. Arrastra la aguja hasta esa masa: en la lección que sigue medirás masas así, en gramos y kilos.', {
      dib: bascula, v: { g: 0 }, metas: { g: 1500 }, alto: 204,
      manijas: [sube('g', BAS)],
      lee: v => `$${v.g} \\div 1\\,000 = ${r2(v.g / 1000)} \\text{ kg}$`, dice: () => 'Kilo quiere decir mil: cuenta cuántos gramos hay en un kilo y medio.',
    }, 'Kilo es mil: $1.5 \\cdot 1\\,000 = 1\\,500$ g. De kilos a gramos, el punto corre tres lugares a la derecha.'), prepara: 'icf-cn-medir-2' },
  });

  // ───────────────────────────────── medir-2: conecta medir-1 (mili) y prepara movimiento-3 (el peso en la Luna)
  const JAR = { x: 140, w: 64, y0: 180, h: 144, min: 0, max: 500, marca: 25, et: 100, paso: 25, uni: 'mL', cls: 'fa' };
  const jarra = (v, K) => columna(K, JAR, v.m) + K.t(70, 100, 'leche', 's tm') + K.t(70, 120, '0.35 L', 's tg');
  const DIN = { x: 196, w: 40, y0: 176, h: 140, min: 0, max: 20, marca: 1, et: 5, paso: 1, uni: 'newtons', cls: 'fg' };
  const dinamo = (v, K) => {
    const y = Math.min(Yv(DIN, v.p), 156);
    return K.t(80, 22, 'en la Luna', 's tg') + columna(K, DIN, v.p) + K.l(150, 30, 150, y, 'lm d') + K.l(150, y, 196, y, 'lm')
      + K.r(110, y + 4, 80, 40, 'ff', 10) + K.t(150, y + 22, 'mochila', 's') + K.t(150, y + 38, '5 kg', 's tm');
  };
  xpCambia('icf-cn-medir-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de prefijos: **mili** es la milésima parte. Una receta pide **0.35 L** de leche. Arrastra el nivel de la jarra, marcada en **mL**, hasta esa cantidad.', {
      dib: jarra, v: { m: 0 }, metas: { m: 350 }, alto: 204,
      manijas: [sube('m', JAR)],
      lee: v => `$${v.m} \\div 1\\,000 = ${r2(v.m / 1000)} \\text{ L}$`, dice: () => 'Un litro tiene mil mililitros: pasa de litros a mililitros corriendo el punto.',
    }, '$0.35 \\cdot 1\\,000 = 350$ mL: de litros a mililitros el punto corre tres lugares a la derecha.'), conecta: 'icf-cn-medir-1' },
    '$': { ...xpHaz('dibujo', 'En la Luna cada kilo pesa **1.6 N**. Arrastra el dinamómetro hasta el peso de una mochila de **5 kg** allá. En Gravedad verás por qué la masa no cambia y el peso sí.', {
      dib: dinamo, v: { p: 0 }, metas: { p: 8 }, alto: 204,
      manijas: [sube('p', DIN)],
      lee: v => `$${v.p} \\div 5 = ${r2(v.p / 5)} \\text{ N por kilo}$`, dice: () => 'El peso es la masa por lo que jala cada kilo en ese lugar.',
    }, 'Peso = masa · g: $5 \\cdot 1.6 = 8$ N. La masa, 5 kg, es la misma en la Tierra y en la Luna; el peso cambia con g.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ───────────────────────────────── medir-3: conecta medir-2 (cada raya vale) y prepara medir-4 (los puntos del grifo)
  const PRO = { x: 140, w: 46, y0: 180, h: 150, min: 0, max: 50, marca: 2, et: 10, paso: 2, uni: 'mL', cls: 'fa' };
  const probeta = (v, K) => columna(K, PRO, v.n) + K.t(64, 96, 'cada raya', 's tm') + K.t(64, 114, 'vale lo mismo', 's tm');
  const GR = { xm: 6, ym: 24, sx: 1, sy: 4, et: 8, ex: 'minutos', ey: 'litros' };
  const grifo = (v, K) => {
    let s = plano(K, GR);
    [1, 2, 3].forEach(a => { s += K.c(px(GR, a), py(GR, 4 * a), 5, 'fG'); });
    return s + K.l(px(GR, 5), G.y0, px(GR, 5), py(GR, v.y), 'la d') + K.c(px(GR, 5), py(GR, v.y), 6, 'fa');
  };
  xpCambia('icf-cn-medir-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una escala: entre dos números hay **5 rayas**, y cada raya vale lo mismo. Arrastra el nivel hasta **26 mL**: así se leen también los ejes de una gráfica.', {
      dib: probeta, v: { n: 0 }, metas: { n: 26 }, alto: 204,
      manijas: [sube('n', PRO)],
      lee: v => `$${v.n / 2}$ rayas desde el 0`, dice: () => 'Mira cuánto hay entre dos números y repártelo entre los saltos de raya a raya.',
    }, 'Entre 20 y 30 hay 5 saltos: $10 \\div 5 = 2$ mL por raya. 26 mL son tres rayas sobre el 20.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un grifo echa **4 litros cada minuto**; ya están los minutos 1, 2 y 3. Arrastra el punto del minuto **5** a su altura. En la lección que sigue verás qué dice esa fila.', {
      dib: grifo, v: { y: 0 }, metas: { y: 20 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 24, paso: 1, cara: 'v', en: v => [px(GR, 5), py(GR, v.y)], de: (x, y) => (G.y0 - y) / G.H * GR.ym }],
      lee: v => `$${v.y} \\div 5 = ${r2(v.y / 5)} \\text{ L por minuto}$`, dice: () => 'Cada minuto suma lo mismo: cuenta cuánto llevan cinco minutos.',
    }, '$5 \\cdot 4 = 20$ litros. Los puntos quedan en una recta que sale del 0: eso es una relación directa.'), prepara: 'icf-cn-medir-4' },
  });

  // ───────────────────────────────── medir-4: conecta medir-3 (leer un punto) y prepara gases-1 (la jeringa de Boyle)
  const BUS = { xm: 5, ym: 250, sx: 1, sy: 50, et: 100, ex: 'horas', ey: 'km' };
  const bus = (v, K) => plano(K, BUS) + K.c(px(BUS, 3), py(BUS, 150), 6, 'fG') + K.t(px(BUS, 3) + 10, py(BUS, 150) - 8, 'el bus', 's tg', 'start')
    + K.l(G.x0, py(BUS, v.y), G.x0 + G.W, py(BUS, v.y), 'la d');
  const JER = { x: 150, w: 52, y0: 180, h: 144, min: 0, max: 120, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const jeringa = (v, K) => {
    const y = Yv(JER, v.V);
    return columna(K, JER, v.V) + K.r(146, y - 6, 60, 8, 'fk', 3) + K.l(176, y - 6, 176, 26, 'lm') + K.r(156, 18, 40, 8, 'fk', 3)
      + K.t(72, 70, 'antes: 1 atm', 's tm') + K.t(72, 88, '60 mL', 's tm') + K.t(72, 130, 'ahora: 3 atm', 's tg') + K.t(176, 196, 'tapada', 's tm');
  };
  xpCambia('icf-cn-medir-4', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica: abajo van las **horas** y a la izquierda los **km**. Arrastra la raya hasta la altura del punto de las **3 horas** para saber cuántos km lleva el bus.', {
      dib: bus, v: { y: 0 }, metas: { y: 150 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 250, paso: 10, cara: 'v', en: v => [G.x0 + 20, py(BUS, v.y)], de: (x, y) => (G.y0 - y) / G.H * BUS.ym }],
      lee: v => `$${v.y}$ km`, dice: () => 'La raya tiene que tocar el punto; las líneas sin número también valen 50.',
    }, 'El punto es (3, 150): en 3 horas, 150 km. Leer los dos ejes es lo primero para ver una relación: $150 \\div 3 = 50$ km por hora.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'En una jeringa tapada, **presión · volumen** no cambia: a **1 atm** el aire ocupa **60 mL**. Arrastra el émbolo hasta **3 atm**. Es la ley de Boyle, de Leyes de los gases.', {
      dib: jeringa, v: { V: 120 }, metas: { V: 20 }, alto: 204,
      manijas: [sube('V', JER)],
      lee: v => `$3 \\cdot ${v.V} = ${3 * v.V}$`, dice: () => 'Con el triple de presión, el producto tiene que seguir dando lo mismo que antes.',
    }, 'Inversa: $1 \\cdot 60 = 3 \\cdot V$, así que $V = 60 \\div 3 = 20$ mL. Triple de presión, un tercio del volumen.'), prepara: 'icf-cn-gases-1' },
  });
}
;
//#archivo js/explora-cn-indaga.js
// Ciencias del Preicfes, mundo indaga: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (regla o resorte). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Plano de una gráfica: abajo de 0 a xm (marcas cada sx), a la izquierda de 0 a ym (rayas cada sy, número cada et).
  const G = { x0: 56, y0: 160, W: 250, H: 120 };
  const px = (o, a) => G.x0 + a / o.xm * G.W, py = (o, b) => G.y0 - b / o.ym * G.H;
  const plano = (K, o) => {
    let s = '';
    for (let a = 0; a <= o.xm + 1e-9; a += o.sx) s += K.l(px(o, a), G.y0, px(o, a), G.y0 - G.H, 'ls') + K.t(px(o, a), G.y0 + 22, fmt(a), 's tm');
    for (let b = 0; b <= o.ym + 1e-9; b += o.sy) s += K.l(G.x0, py(o, b), G.x0 + G.W, py(o, b), 'ls') + (Math.abs(b / o.et - Math.round(b / o.et)) < 1e-9 ? K.t(G.x0 - 8, py(o, b) + 4, fmt(b), 's tm', 'end') : '');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    return s + K.t(G.x0 + G.W, G.y0 + 38, o.ex, 's ta', 'end') + K.t(12, 22, o.ey, 's tg', 'start');
  };

  // ───────────────────────────────── indaga-1: conecta medir-4 (el resorte, relación directa) y prepara indaga-2 (el promedio)
  const RES = { x: 196, w: 40, y0: 30, h: -150, min: 0, max: 20, marca: 1, et: 5, paso: 1, cls: 'fg' };
  // La regla del resorte crece hacia abajo: y0 arriba y h negativa.
  const resorte = (v, K) => {
    const y = Yv(RES, v.e);
    let s = K.r(110, 14, 120, 10, 'fk', 3) + K.t(100, 22, 'soporte', 's tm', 'end');
    for (let i = 0; i <= 10; i++) s += K.l(150 + (i % 2 ? 10 : -10), 24 + (y - 24) * i / 10, 150 + ((i + 1) % 2 ? 10 : -10), 24 + (y - 24) * (i + 1) / 10, 'lm');
    s += [0, 1, 2, 3].map(i => K.r(132, y + 2 + i * 9, 36, 8, 'ff', 3)).join('') + K.t(176, y + 22, '4 pesas', 's tm', 'start');
    for (let k = 0; k <= 20; k++) { const yy = Yv(RES, k), big = k % 5 === 0; s += K.l(236, yy, 236 + (big ? 10 : 5), yy, 'lm') + (big ? K.t(250, yy + 4, k, 's tm', 'start') : ''); }
    return s + K.l(232, 30, 232, 180, 'lm') + K.t(250, 196, 'cm', 's tm', 'start') + K.t(60, 70, 'con 2 pesas:', 's tm') + K.t(60, 88, '6 cm', 's tg');
  };
  const REG = { x: 160, w: 40, y0: 180, h: 150, min: 30, max: 50, marca: 1, et: 5, paso: 1, uni: 'cm', cls: 'fa' };
  const promedio = (v, K) => {
    let s = columna(K, REG, v.m);
    [[40, '1', 120], [47, '2', 120], [42, '3', 62]].forEach(([c, n, x]) => { const y = Yv(REG, c); s += K.l(x, y, 158, y, 'lf d') + K.t(x - 6, y + 4, `ensayo ${n}`, 's tf', 'end'); });
    return s + K.t(60, 22, 'altura del rebote', 's tm');
  };
  xpCambia('icf-cn-indaga-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: con **2 pesas** el resorte se estira **6 cm**. Arrastra el final del resorte hasta lo que se estira con **4 pesas** iguales.', {
      dib: resorte, v: { e: 2 }, metas: { e: 12 }, alto: 224,
      manijas: [{ k: 'e', min: 0, max: 20, paso: 1, cara: 'v', en: v => [150, Yv(RES, v.e)], de: (x, y) => (y - 30) / 150 * 20 }],
      lee: v => `$${v.e} \\div 4 = ${r2(v.e / 4)} \\text{ cm por pesa}$`, dice: () => 'Si las pesas se duplican, el estiramiento también.',
    }, 'Doble de pesas, doble de estiramiento: $6 \\cdot 2 = 12$ cm. Las pesas son la variable independiente; el estiramiento, la dependiente.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Repetiste el ensayo **tres veces**: la pelota rebotó **40**, **47** y **42 cm**. Arrastra la marca hasta el promedio. En Datos y conclusiones resumirás así cada grupo de ensayos.', {
      dib: promedio, v: { m: 30 }, metas: { m: 43 }, alto: 204,
      manijas: [sube('m', REG)],
      lee: v => `$3 \\cdot ${v.m} = ${3 * v.m}$`, dice: () => 'El promedio, tres veces, tiene que dar lo mismo que la suma de los tres ensayos.',
    }, 'Se suman y se reparten: $40 + 47 + 42 = 129$ y $129 \\div 3 = 43$ cm. Repetir y promediar quita el azar de un solo ensayo.'), prepara: 'icf-cn-indaga-2' },
  });

  // ───────────────────────────────── indaga-2: conecta medir-3 (armar barras) y prepara materia-3 (seguir la tendencia)
  const BA = { xm: 8, ym: 12, sx: 2, sy: 1, et: 3, ex: 'horas de luz', ey: 'cm que creció' };
  const barras = (v, K) => {
    let s = plano(K, BA);
    [[2, 3], [4, 6]].forEach(([h, c]) => { s += K.r(px(BA, h) - 14, py(BA, c), 28, G.y0 - py(BA, c), 'fG', 4); });
    return s + K.r(px(BA, 6) - 14, py(BA, v.c), 28, G.y0 - py(BA, v.c), 'fa', 4);
  };
  const SO = { xm: 80, ym: 80, sx: 20, sy: 5, et: 20, ex: 'temperatura (°C)', ey: 'g que se disuelven' };
  const tendencia = (v, K) => {
    let s = plano(K, SO);
    [[20, 30], [40, 40]].forEach(([t, g]) => { s += K.c(px(SO, t), py(SO, g), 5, 'fG'); });
    return s + K.l(px(SO, 60), G.y0, px(SO, 60), py(SO, v.g), 'la d') + K.c(px(SO, 60), py(SO, v.g), 6, 'fa');
  };
  xpCambia('icf-cn-indaga-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes armar una gráfica de barras: la tabla dice que con **6 horas** de luz la planta creció **9 cm**. Arrastra la barra de las 6 horas hasta su altura.', {
      dib: barras, v: { c: 0 }, metas: { c: 9 }, alto: 204,
      manijas: [{ k: 'c', min: 0, max: 12, paso: 1, cara: 'v', en: v => [px(BA, 6), py(BA, v.c)], de: (x, y) => (G.y0 - y) / G.H * BA.ym }],
      lee: v => `$${v.c}$ cm`, dice: () => 'Busca el 9 en el eje de la izquierda: hay un número cada tres rayas.',
    }, 'La barra llega al 9 de la izquierda: 2 h → 3 cm, 4 h → 6 cm, 6 h → 9 cm. Con la gráfica armada, la tendencia salta a la vista.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Un polvo se disuelve **30 g** a 20 °C y **40 g** a 40 °C: sube lo mismo cada 20 °C. Arrastra el punto de **60 °C** siguiendo la tendencia. Así leerás las curvas de Solubilidad.', {
      dib: tendencia, v: { g: 0 }, metas: { g: 50 }, alto: 204,
      manijas: [{ k: 'g', min: 0, max: 80, paso: 5, cara: 'v', en: v => [px(SO, 60), py(SO, v.g)], de: (x, y) => (G.y0 - y) / G.H * SO.ym }],
      lee: v => `$${v.g} - 40 = ${v.g - 40} \\text{ g más}$`, dice: () => 'De 40 a 60 °C hay otro salto de 20 °C: suma lo mismo que en el salto anterior.',
    }, 'Cada 20 °C, 10 g más: $40 + 10 = 50$ g a 60 °C. Seguir la tendencia de los datos es predecir; una curva de solubilidad se lee igual.'), prepara: 'icf-cn-materia-3' },
  });
}
;
//#archivo js/explora-cn-particulas.js
// Ciencias del Preicfes, mundo particulas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (contador, balanza o termómetro). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Átomo: bolita con su símbolo.
  const at = (K, x, y, el, r = 11) => K.c(x, y, r, el === 'H' ? 'fc' : el === 'O' ? 'ff' : el === 'S' ? 'fa' : 'fg') + K.t(x, y + 4, el, 's');

  // ───────────────────────────────── particulas-1: conecta medir-4 (directa) y prepara reacciones-1 (contar a cada lado)
  const CON = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 24, marca: 1, et: 6, paso: 1, uni: 'átomos', cls: 'fg' };
  const agua = (v, K) => at(K, 90, 96, 'O', 15) + at(K, 66, 116, 'H') + at(K, 114, 116, 'H') + K.t(90, 150, 'una molécula H₂O', 's tm')
    + K.t(160, 106, '× 6', 'ta') + columna(K, CON, v.a);
  const CH = { x: 240, w: 36, y0: 180, h: 140, min: 0, max: 8, marca: 1, et: 2, paso: 1, uni: 'H', cls: 'fa' };
  const reaccion = (v, K) => {
    let s = K.t(112, 26, '2 H₂ + O₂ → 2 H₂O', 'ta');
    s += at(K, 40, 70, 'H', 9) + at(K, 58, 70, 'H', 9) + at(K, 40, 100, 'H', 9) + at(K, 58, 100, 'H', 9) + at(K, 100, 86, 'O', 10) + at(K, 120, 86, 'O', 10);
    s += K.ar(140, 86, 170, 86, 'lm') + K.r(180, 54, 44, 70, 'fz', 8) + K.t(202, 94, '?', 'b tm');
    return s + K.t(112, 150, 'izquierda', 's tm') + K.t(202, 150, 'derecha', 's tm') + columna(K, CH, v.h);
  };
  xpCambia('icf-cn-particulas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: una molécula de agua, **H₂O**, tiene **3 átomos**. Arrastra el contador hasta los átomos que hay en **6 moléculas**.', {
      dib: agua, v: { a: 0 }, metas: { a: 18 }, alto: 204,
      manijas: [sube('a', CON)],
      lee: v => `$${v.a} \\div 6 = ${r2(v.a / 6)} \\text{ por molécula}$`, dice: () => 'Cada molécula aporta los mismos átomos: seis veces lo de una.',
    }, 'Cada molécula aporta lo mismo: $6 \\cdot 3 = 18$ átomos, 12 de hidrógeno y 6 de oxígeno. Doble de moléculas, doble de átomos.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'En **2 H₂ + O₂ → 2 H₂O** ningún átomo se crea ni se pierde. Arrastra el contador hasta los **H** de la derecha. En Reacciones y conservación contarás así cada lado.', {
      dib: reaccion, v: { h: 0 }, metas: { h: 4 }, alto: 204,
      manijas: [sube('h', CH)],
      lee: v => `$${v.h} \\div 2 = ${r2(v.h / 2)} \\text{ H por molécula de agua}$`, dice: () => 'El 2 de adelante cuenta moléculas; el 2 pequeño, los H de cada una.',
    }, '$2 \\cdot 2 = 4$ H a la derecha, y a la izquierda también hay 4 en 2 H₂: los átomos se reacomodan, pero ninguno se pierde.'), prepara: 'icf-cn-reacciones-1' },
  });

  // ───────────────────────────────── particulas-2: conecta particulas-1 (leer fórmulas) y prepara materia-2 (las partes de una mezcla)
  const OX = { x: 230, w: 40, y0: 180, h: 150, min: 0, max: 12, marca: 1, et: 3, paso: 1, uni: 'O', cls: 'ff' };
  const sulfurico = (v, K) => {
    let s = K.t(110, 26, '2 H₂SO₄', 'ta');
    [[58, 0], [162, 1]].forEach(([x]) => { s += at(K, x, 96, 'S', 12) + at(K, x - 22, 80, 'O', 9) + at(K, x + 22, 80, 'O', 9) + at(K, x - 22, 112, 'O', 9) + at(K, x + 22, 112, 'O', 9) + at(K, x - 34, 134, 'H', 7) + at(K, x + 34, 134, 'H', 7); });
    return s + K.t(110, 170, 'dos moléculas', 's tm') + columna(K, OX, v.o);
  };
  const MZ = { x: 220, w: 44, y0: 180, h: 150, min: 0, max: 30, marca: 1, et: 5, paso: 1, uni: 'g de arena', cls: 'fa' };
  const mezcla = (v, K) => K.r(30, 40, 110, 50, 'fz', 10) + K.t(85, 62, 'arena + sal', 's') + K.t(85, 80, '30 g', 's tg')
    + K.ar(85, 96, 60, 120, 'lm') + K.ar(85, 96, 150, 120, 'lm') + K.r(24, 126, 72, 36, 'fc', 8) + K.t(60, 149, 'sal: 12 g', 's')
    + K.r(114, 126, 72, 36, 'fa', 8) + K.t(150, 149, 'arena: ?', 's') + columna(K, MZ, v.g);
  xpCambia('icf-cn-particulas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer fórmulas: el número pequeño cuenta átomos y el de adelante, moléculas. Arrastra el contador hasta los átomos de **oxígeno** que hay en **2 H₂SO₄**.', {
      dib: sulfurico, v: { o: 0 }, metas: { o: 8 }, alto: 204,
      manijas: [sube('o', OX)],
      lee: v => `$${v.o} \\div 2 = ${r2(v.o / 2)} \\text{ O por molécula}$`, dice: () => 'Mira el número pequeño de la O y repítelo por cada molécula.',
    }, 'En H₂SO₄ hay 4 O; dos moléculas: $2 \\cdot 4 = 8$ O. Saber qué clases de átomo hay dice si algo es elemento o compuesto: este une tres.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...xpHaz('dibujo', 'Una mezcla de **arena y sal** pesa **30 g**; al separarla salen **12 g** de sal. Arrastra la marca hasta la arena. En Mezclas y separación verás que cada parte sale sin cambiar.', {
      dib: mezcla, v: { g: 0 }, metas: { g: 18 }, alto: 204,
      manijas: [sube('g', MZ)],
      lee: v => `$12 + ${v.g} = ${12 + v.g} \\text{ g}$`, dice: () => 'Las dos partes juntas tienen que volver a dar la masa de la mezcla.',
    }, 'En una mezcla nada se transforma: $30 - 12 = 18$ g de arena. La masa de las partes suma la del todo.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── particulas-3: conecta medir-3 (leer una curva) y prepara energia-2 (el equilibrio)
  const G = { x0: 56, y0: 164, W: 250, H: 124, xm: 20, ym: 80 };
  const px = a => G.x0 + a / G.xm * G.W, py = b => G.y0 - b / G.ym * G.H;
  const TE = [[0, 80], [5, 60], [10, 48], [15, 40], [20, 35]];
  const te = (v, K) => {
    let s = '';
    for (let a = 0; a <= 20; a += 5) s += K.l(px(a), G.y0, px(a), G.y0 - G.H, 'ls') + K.t(px(a), G.y0 + 16, a, 's tm');
    for (let b = 0; b <= 80; b += 20) s += K.l(G.x0, py(b), G.x0 + G.W, py(b), 'ls') + K.t(G.x0 - 14, py(b) + 4, b, 's tm', 'end');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    s += K.pl(TE.map(([a, b]) => [px(a), py(b)]), 'lf gr') + K.t(G.x0 + G.W, G.y0 + 34, 'minutos', 's ta', 'end') + K.t(12, 22, '°C del té', 's tg', 'start');
    return s + K.l(px(v.t), G.y0, px(v.t), G.y0 - G.H, 'la d');
  };
  const TER = { x: 214, w: 30, y0: 176, h: 146, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: '°C', cls: 'ff' };
  const mezclaT = (v, K) => K.r(30, 50, 56, 60, 'fa', 8) + K.t(58, 86, '20 °C', 's') + K.r(110, 50, 56, 60, 'ff', 8) + K.t(138, 86, '60 °C', 's')
    + K.t(98, 30, 'misma cantidad', 's tm') + K.ar(98, 118, 98, 140, 'lm') + K.r(60, 146, 76, 40, 'fz', 8) + K.t(98, 171, 'juntas: ?', 's')
    + columna(K, TER, v.T);
  xpCambia('icf-cn-particulas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica de dos ejes: esta muestra un té que se enfría. Arrastra la raya hasta el minuto en que el té llega a **40 °C**.', {
      dib: te, v: { t: 0 }, metas: { t: 15 }, alto: 204,
      manijas: [{ k: 't', min: 0, max: 20, paso: 1, cara: 'h', en: v => [px(v.t), 44], de: x => (x - G.x0) / G.W * G.xm }],
      lee: v => `minuto $${v.t}$`, dice: () => 'Entra por el 40 de la izquierda, ve hasta la curva y baja.',
    }, 'Se entra por los 40 °C, se va hasta la curva y se baja: minuto 15. Al enfriarse, las partículas del té se mueven cada vez más despacio.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Juntas **la misma cantidad** de agua a **20 °C** y a **60 °C**, sin perder calor. Arrastra el termómetro hasta donde quedan. En Calor y temperatura lo harás con cantidades distintas.', {
      dib: mezclaT, v: { T: 0 }, metas: { T: 40 }, alto: 204,
      manijas: [sube('T', TER)],
      lee: v => `$${v.T} - 20 = ${v.T - 20}$ y $60 - ${v.T} = ${60 - v.T}$`, dice: () => 'Lo que sube la fría tiene que ser lo que baja la caliente.',
    }, 'Lo que pierde la caliente lo gana la fría: con cantidades iguales quedan en la mitad, $(20 + 60) \\div 2 = 40$ °C.'), prepara: 'icf-cn-energia-2' },
  });
}
;
//#archivo js/explora-cn-materia.js
// Ciencias del Preicfes, mundo materia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (probeta, balanza, regla de densidad). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });

  // ───────────────────────────────── materia-1: conecta medir-2 (volumen por lo que sube el agua) y prepara materia-2 (capas)
  const PR = { x: 140, w: 56, y0: 180, h: 150, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const piedra = (v, K) => columna(K, PR, v.n) + K.p([[46, 160], [56, 142], [74, 138], [84, 150], [80, 161]], 'fk') + K.ar(92, 148, 132, 148, 'lm d')
    + K.t(66, 90, 'antes: 40 mL', 's tm') + K.t(66, 110, 'piedra: 25 cm³', 's tg');
  const DE = { x: 150, w: 44, y0: 180, h: 150, min: 0, max: 2, marca: 0.1, et: 0.5, paso: 0.1, uni: 'g/mL', cls: 'fa' };
  const densidad = (v, K) => {
    const yA = Yv(DE, 1);
    return columna(K, DE, v.d) + K.l(110, yA, 150, yA, 'lg d') + K.t(104, yA + 4, 'agua', 's tg', 'end')
      + K.r(30, 40, 70, 44, 'fz', 8) + K.t(65, 60, '50 mL', 's') + K.t(65, 76, '40 g', 's tm');
  };
  xpCambia('icf-cn-materia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes medir volumen por lo que sube el agua: la probeta tiene **40 mL** y entra una piedra de **25 cm³**. Arrastra el nivel hasta donde sube.', {
      dib: piedra, v: { n: 40 }, metas: { n: 65 }, alto: 204,
      manijas: [sube('n', PR)],
      lee: v => `$${v.n} - 40 = ${v.n - 40} \\text{ mL}$`, dice: () => 'La piedra empuja el agua hacia arriba tanto como espacio ocupa.',
    }, 'Un cm³ ocupa lo mismo que un mL: $40 + 25 = 65$ mL. Con ese volumen y la masa se calcula la densidad.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un líquido: **50 mL** tienen **40 g**. Arrastra la marca hasta su densidad, en g/mL. En Mezclas y separación verás que con el agua queda en capas y se separa con un embudo.', {
      dib: densidad, v: { d: 0 }, metas: { d: 0.8 }, alto: 204,
      manijas: [sube('d', DE)],
      lee: v => `$${r2(v.d)} \\cdot 50 = ${r2(v.d * 50)} \\text{ g}$`, dice: () => 'La densidad es lo que pesa cada mililitro: reparte la masa entre el volumen.',
    }, '$40 \\div 50 = 0.8$ g/mL, menos que el agua (1 g/mL): ese líquido no se mezcla con ella y flota encima.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── materia-2: conecta particulas-2 (la mezcla conserva sus partes) y prepara gases-2 (% en masa)
  const BAL = { x: 200, w: 44, y0: 180, h: 150, min: 0, max: 150, marca: 5, et: 25, paso: 5, uni: 'g', cls: 'fg' };
  const balanza = (v, K) => K.r(30, 60, 60, 46, 'fa', 8) + K.t(60, 82, 'agua', 's') + K.t(60, 98, '80 g', 's tm')
    + K.t(108, 86, '+', 'ta') + K.r(124, 66, 50, 34, 'fa', 8) + K.t(149, 82, 'sal', 's') + K.t(149, 96, '20 g', 's tm')
    + K.r(40, 140, 130, 30, 'fz', 8) + K.t(105, 160, 'mezcla en la balanza', 's tm') + columna(K, BAL, v.m);
  const POR = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 50, marca: 1, et: 10, paso: 1, uni: '%', cls: 'fa' };
  const porcentaje = (v, K) => {
    // Un gramo, un píxel: la mezcla entera mide 150; abajo, la parte que dice tu porcentaje.
    let s = K.r(24, 50, 150, 26, 'fz', 4) + K.t(99, 68, 'mezcla: 150 g', 's') + K.t(24, 40, 'azúcar disuelta: 15 g', 's tg', 'start');
    s += K.pl([[24, 96], [24, 126], [174, 126], [174, 96]], 'gr') + K.r(25, 98, v.p * 1.5, 26, 'fa', 3);
    return s + K.t(99, 146, 'tu porcentaje de la mezcla', 's tm') + columna(K, POR, v.p);
  };
  xpCambia('icf-cn-materia-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en una mezcla cada sustancia sigue siendo ella: echas **20 g** de sal en **80 g** de agua. Arrastra la aguja de la balanza hasta la masa de la mezcla.', {
      dib: balanza, v: { m: 0 }, metas: { m: 100 }, alto: 204,
      manijas: [sube('m', BAL)],
      lee: v => `$${v.m} - 80 = ${v.m - 80} \\text{ g de sal}$`, dice: () => 'Al mezclar no se pierde nada: la sal sigue ahí aunque no se vea.',
    }, 'Nada se crea ni se pierde al mezclar: $80 + 20 = 100$ g. La sal sigue ahí y se puede recuperar evaporando el agua.'), conecta: 'icf-cn-particulas-2' },
    '$': { ...xpHaz('dibujo', 'Disuelves **15 g** de azúcar y la mezcla pesa **150 g** en total. Arrastra la marca hasta el porcentaje de azúcar. En Concentración lo llamarás **% en masa**.', {
      dib: porcentaje, v: { p: 0 }, metas: { p: 10 }, alto: 204,
      manijas: [sube('p', POR)],
      lee: v => `$${v.p}\\,\\% \\text{ de } 150 = ${r2(v.p * 1.5)} \\text{ g}$`, dice: () => 'El porcentaje dice cuántos gramos de azúcar hay en cada 100 g de mezcla.',
    }, '$15 \\div 150 = 0.1$, o sea 10 %: de cada 100 g de mezcla, 10 son azúcar.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────── materia-3: conecta medir-4 (directa) y prepara gases-2 (concentración en g/L)
  const SAL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g de sal', cls: 'fa' };
  const vaso = (v, K) => K.r(30, 70, 70, 80, 'fa', 8) + K.t(65, 104, '100 g', 's') + K.t(65, 122, 'agua', 's tm') + K.t(65, 168, 'caben 36 g', 's tg')
    + K.r(124, 100, 52, 50, 'fa', 8) + K.t(150, 124, '50 g', 's') + K.t(150, 168, 'caben ?', 's tm') + columna(K, SAL, v.s);
  const GL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g/L', cls: 'fa' };
  const litro = (v, K) => {
    let s = K.r(42, 106, 76, 68, 'fa', 6) + K.pl([[40, 30], [40, 176], [120, 176], [120, 30]], 'gr') + K.l(120, 106, 132, 106, 'lm') + K.t(136, 110, '0.5 L', 's tm', 'start');
    s += K.l(120, 38, 132, 38, 'lm') + K.t(136, 42, '1 L', 's tm', 'start');
    return s + K.t(80, 196, 'con 12 g de sal', 's tg') + columna(K, GL, v.c);
  };
  xpCambia('icf-cn-materia-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: **100 g** de agua disuelven a lo sumo **36 g** de sal. Arrastra la marca hasta la sal que cabe en **50 g** de agua.', {
      dib: vaso, v: { s: 0 }, metas: { s: 18 }, alto: 204,
      manijas: [sube('s', SAL)],
      lee: v => `$2 \\cdot ${v.s} = ${2 * v.s} \\text{ g}$`, dice: () => 'Con la mitad del agua cabe la mitad de la sal.',
    }, 'La mitad del agua, la mitad de la sal: $36 \\div 2 = 18$ g. Lo que cabe depende de cuánta agua hay y de la temperatura.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Disuelves **12 g** de sal en agua hasta tener **0.5 L** de mezcla. Arrastra la marca hasta su concentración en **g/L**. En Concentración la usarás para comparar mezclas.', {
      dib: litro, v: { c: 0 }, metas: { c: 24 }, alto: 204,
      manijas: [sube('c', GL)],
      lee: v => `$${v.c} \\cdot 0.5 = ${r2(v.c * 0.5)} \\text{ g}$`, dice: () => 'Gramos por litro: cuánta sal habría si la mezcla llenara un litro entero.',
    }, 'Gramos por cada litro: $12 \\div 0.5 = 24$ g/L. Un litro de esa misma mezcla tendría el doble de sal, 24 g.'), prepara: 'icf-cn-gases-2' },
  });
}
;
//#archivo js/explora-cn-movimiento.js
// Ciencias del Preicfes, mundo movimiento: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const d1 = x => String(Math.round(x * 10) / 10);

  // ─────────────────────────────────────────────── movimiento-1: un patinador en la gráfica y una piedra que cae
  // Plano posición–tiempo: 0 a 6 s y 0 a 30 m. Solo se ven los dos datos y el punto que se arrastra (sin recta que lo delate).
  const PX = t => 44 + t * 44, PY = m => 170 - m * 5;
  const patinador = (v, K) => {
    let s = K.l(PX(0), PY(0), PX(6), PY(0), 'lm') + K.l(PX(0), PY(0), PX(0), PY(30), 'lm');
    for (let t = 1; t <= 6; t++) s += K.l(PX(t), PY(0) - 4, PX(t), PY(0) + 4, 'lm') + K.t(PX(t), 192, t, 's tm');
    for (let m = 10; m <= 30; m += 10) s += K.l(PX(0), PY(m), PX(6), PY(m), 'ls') + K.t(PX(0) - 8, PY(m) + 4, m, 's tm', 'end');
    s += K.t(PX(6), 208, 'segundos', 's tm', 'end') + K.t(PX(0) + 6, 14, 'metros', 's tm', 'start');
    s += K.c(PX(0), PY(0), 5, 'fG') + K.c(PX(2), PY(10), 5, 'fG') + K.t(PX(2) + 8, PY(10) - 8, '(2, 10)', 's tg', 'start');
    return s + K.l(PX(5), PY(0), PX(5), PY(v.y), 'lm d') + K.c(PX(5), PY(v.y), 6, 'fA');
  };
  const PIEDRA = v => 46 + v * 2.4;
  const piedra = (v, K) => {
    let s = K.r(150, 20, 40, 14, 'fz', 4) + K.c(170, 40, 11, 'fg') + K.t(118, 44, 'a los 3 s', 's tm', 'end');
    for (let k = 0; k <= 50; k += 10) s += K.l(236, PIEDRA(k), 246, PIEDRA(k), 'lm') + K.t(252, PIEDRA(k) + 4, `${k} m/s`, 's tm', 'start');
    s += K.l(241, PIEDRA(0), 241, PIEDRA(50), 'lm');
    return s + (v.v > 0 ? K.ar(170, 52, 170, PIEDRA(v.v), 'la gr') : '') + K.t(118, 64, 'velocidad', 's tm', 'end');
  };

  xpCambia('icf-cn-movimiento-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **ubicar un punto** en una gráfica. Un patinador avanza parejo: en el segundo **2** iba en **10 m**. Arrastra su punto del segundo **5**.', {
      dib: patinador, v: { y: 0 }, metas: { y: 25 }, alto: 216,
      manijas: [{ k: 'y', min: 0, max: 30, paso: 1, cara: 'v', en: v => [PX(5), PY(v.y)], de: (x, y) => (170 - y) / 5 }],
      lee: v => `$${v.y} \\div 5 = ${d1(v.y / 5)}$ metros por segundo`, dice: () => 'Parejo quiere decir lo mismo en cada segundo, también del 2 al 5.',
    }, 'Parejo: $10 \\div 2 = 5$ m cada segundo, y en 5 s, $5 \\times 5 = 25$ m. Esa inclinación de la gráfica es la velocidad.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Una piedra se suelta quieta y gana **10 m/s cada segundo**. Arrastra la flecha de su velocidad a los **3 s**: lo vas a usar en la lección de gravedad.', {
      dib: piedra, v: { v: 0 }, metas: { v: 30 }, alto: 180,
      manijas: [{ k: 'v', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, PIEDRA(v.v)], de: (x, y) => (y - 46) / 2.4 }],
      lee: v => `$${v.v} \\div 3 = ${d1(v.v / 3)}$ m/s cada segundo`, dice: () => 'Parte de 0 y cada segundo suma lo mismo.',
    }, 'Parte de 0 y suma 10 cada segundo: $3 \\times 10 = 30$ m/s. En la lección de gravedad verás que así cae todo sin aire.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-2: el carrito que acelera y el peso de una caja
  // Barras de velocidad cada segundo: se ven la del segundo 0 y la del 4; la del 2 se arrastra.
  const BX = t => 64 + t * 56, BY = v => 172 - v * 9;
  const carrito = (v, K) => {
    let s = K.l(30, BY(0), 320, BY(0), 'lm');
    for (let k = 4; k <= 16; k += 4) s += K.l(30, BY(k), 320, BY(k), 'ls') + K.t(24, BY(k) + 4, k, 's tm', 'end');
    for (let t = 0; t <= 4; t++) s += K.t(BX(t), 190, `${t} s`, 's tm');
    s += K.r(BX(0) - 14, BY(2), 28, BY(0) - BY(2), 'fg', 4) + K.t(BX(0), BY(2) - 6, '2 m/s', 's tg');
    s += K.r(BX(4) - 14, BY(14), 28, BY(0) - BY(14), 'fg', 4) + K.t(BX(4), BY(14) - 6, '14 m/s', 's tg');
    s += K.r(BX(2) - 14, BY(v.v), 28, BY(0) - BY(v.v), 'fa', 4);
    return s + K.t(30, 12, 'velocidad (m/s)', 's tm', 'start');
  };
  const CAJA = p => 84 + p * 2;
  const caja = (v, K) => {
    let s = K.l(120, 10, 220, 10, 'lm') + K.l(170, 10, 170, 28, 'lm') + VV.bloque(170, 84, 64, 56, '3 kg', 'fa');
    for (let k = 0; k <= 50; k += 10) s += K.l(244, CAJA(k), 254, CAJA(k), 'lm') + K.t(260, CAJA(k) + 4, `${k} N`, 's tm', 'start');
    s += K.l(249, CAJA(0), 249, CAJA(50), 'lm') + K.t(100, 160, 'peso', 's tm', 'end');
    return s + (v.p > 0 ? K.ar(170, 84, 170, CAJA(v.p), 'lf gr') : '');
  };

  xpCambia('icf-cn-movimiento-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **calcular una aceleración**. Un carrito pasa parejo de **2 m/s** a **14 m/s** en **4 s**. Sube la barra de su velocidad a los **2 s**.', {
      dib: carrito, v: { v: 2 }, metas: { v: 8 }, alto: 200,
      manijas: [{ k: 'v', min: 0, max: 16, paso: 1, cara: 'v', en: v => [BX(2), BY(v.v)], de: (x, y) => (172 - y) / 9 }],
      lee: v => `$${v.v} - 2 = ${v.v - 2}$ m/s ganados en 2 s`, dice: () => 'Primero halla cuánto gana en cada segundo; después cuenta dos segundos.',
    }, 'Gana $(14 - 2) \\div 4 = 3$ m/s cada segundo: a los 2 s, $2 + 2 \\times 3 = 8$ m/s. Ese cambio lo causa una fuerza neta.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...xpHaz('dibujo', 'En la Tierra cada kilo **pesa unos 10 N**. Arrastra la flecha del **peso** de esta caja de **3 kg**: en la lección de gravedad separarás masa y peso.', {
      dib: caja, v: { p: 0 }, metas: { p: 30 }, alto: 196,
      manijas: [{ k: 'p', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, CAJA(v.p)], de: (x, y) => (y - 84) / 2 }],
      lee: v => `$${v.p} \\div 3 = ${d1(v.p / 3)}$ N por cada kilo`, dice: () => 'Cada kilo de la caja aporta lo mismo al peso.',
    }, 'Peso = masa × 10: $3 \\times 10 = 30$ N. En la Luna la masa seguiría en 3 kg; el peso no, porque allá la gravedad hala menos.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-3: la fuerza neta y la energía que se guarda en lo alto
  const MY = h => 178 - 28 * h;
  const maleta = (v, K) => {
    let s = K.l(52, 178, 200, 178, 'lm');
    for (let k = 1; k <= 5; k++) s += K.l(52, MY(k), 200, MY(k), 'ls') + K.t(44, MY(k) + 4, `${k} m`, 's tm', 'end');
    s += VV.bloque(116, MY(v.h), 52, 30, '', 'fa') + K.t(150, MY(v.h) - 10, '20 N', 's', 'start');
    return s + K.t(266, 70, 'peso × altura', 's tm') + K.t(266, 96, `${d1(20 * v.h)} J`, 'b ta') + K.t(266, 120, 'se buscan 60 J', 's tg');
  };

  xpCambia('icf-cn-movimiento-3', {
    '^': { ...simHaz('fuerzas', 'Ya sabes que la aceleración es la **fuerza neta entre la masa**. El bloque de **3 kg** recibe **9 N** a la derecha: ajusta el **empuje a la izquierda** para que acelere **1 m/s²**.',
      { v: { F1: 9, F2: 0, m: 3 }, mueve: ['F2'], hasta: c => Math.abs(c.a - 1) < 1e-9, sol: { F2: 6 } },
      'Neta $= 3 \\times 1 = 3$ N, y $9 - 6 = 3$. Al caer sin aire la neta es el peso, $m \\times 10$: entre la masa da 10 m/s² para todos.'), conecta: 'icf-cn-movimiento-2' },
    '$': { ...xpHaz('dibujo', 'Una maleta pesa **20 N**. Súbela hasta que **peso × altura** dé **60 J**: así contarás la energía que guarda en lo alto, en la lección de energía mecánica.', {
      dib: maleta, v: { h: 0 }, metas: { h: 3 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 5, paso: 0.5, cara: 'v', en: v => [116, MY(v.h) - 15], de: (x, y) => (163 - y) / 28 }],
      lee: v => `$20 \\times ${d1(v.h)} = ${d1(20 * v.h)}$ J`, dice: () => 'Cada metro que la subes guarda lo que pesa.',
    }, '$20 \\times 3 = 60$ J. Peso por altura es la energía potencial, $m \\cdot g \\cdot h$: $m \\cdot g$ es el peso de esta lección.'), prepara: 'icf-cn-energia-1' },
  });
}
;
//#archivo js/explora-cn-atomo.js
// Ciencias del Preicfes, mundo atomo: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── atomo-1: contar átomos en una fórmula (de Átomo y molécula)
  // Un contador de diez puestos: los encendidos son los átomos que el estudiante cuenta. La fórmula no se dibuja bolita a bolita.
  const CX = k => 44 + k * 28;
  const contador = (v, K) => {
    let s = K.r(110, 14, 120, 50, 'fc', 10) + K.t(170, 48, '2 H₂O', 'b') + K.t(170, 82, 'dos moléculas de agua', 's tm');
    for (let k = 1; k <= 10; k++) s += K.c(CX(k), 130, 10, k <= v.n ? 'fA' : 'fc') + K.t(CX(k), 160, k, 's tm');
    return s + K.l(CX(1) - 14, 130, CX(10) + 14, 130, 'ls') + K.t(CX(1) - 14, 184, 'átomos contados', 's tm', 'start');
  };

  xpCambia('icf-cn-atomo-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una fórmula: el número grande cuenta **moléculas**; el pequeño, **átomos**. Arrastra el contador al **total de átomos** de **2 H₂O**.', {
      dib: contador, v: { n: 0 }, metas: { n: 6 }, alto: 192,
      manijas: [{ k: 'n', min: 0, max: 10, paso: 1, cara: 'h', en: v => [CX(v.n), 104], de: x => (x - 44) / 28 }],
      lee: v => `$${v.n}$ átomos contados`, dice: () => 'Cuenta los átomos de una molécula y después repite por cada molécula.',
    }, 'Cada H₂O trae 3 átomos (2 H y 1 O); con 2 moléculas, $2 \\times 3 = 6$. Ahora verás qué hay dentro de cada átomo.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simDib('cargas-cero', 'Un metal pierde **2 electrones** y cada no metal gana **1**. Pon cuántos átomos del **no metal** dejan todo neutro: así se arma el enlace iónico que sigue.',
      { v: { a: 1, b: 1, m: 2, x: 1 }, mueve: ['b'], hasta: c => c.total === 0, sol: { b: 2 } },
      'Salen 2 electrones y cada no metal recibe 1: hacen falta 2. $1 \\times (+2) + 2 \\times (-1) = 0$, como en el MgCl₂.'), prepara: 'icf-cn-atomo-2' },
  });

  // ─────────────────────────────────────────────── atomo-2: el octeto del cloro y los átomos que no se pierden
  xpCambia('icf-cn-atomo-2', {
    '^': { ...simHaz('atomo-ion', 'Ya sabes la **regla del octeto**: se ganan o pierden electrones para completar la última capa. Este es **cloro** neutro: complétala por el camino **más corto**.',
      { v: { p: 17, e: 17 }, mueve: ['e'], hasta: c => c.completa && Math.abs(c.carga) <= 3, sol: { e: 18 } },
      'El cloro tiene 2, 8 y 7: le falta 1. Con 18 queda Cl⁻, como el argón. Ese electrón se lo entrega el sodio en la sal.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simHaz('reacciones-balanza-nh3', 'Se rompen los **enlaces** de **2 NH₃** y salen N₂ y H₂. Pon el coeficiente del **H₂** para que no sobre ni falte hidrógeno: lo usarás en Reacciones.',
      { v: { a: 2, b: 1, c: 1 }, mueve: ['c'], hasta: c => c.ok && c.min, sol: { c: 3 } },
      'Hay $2 \\times 3 = 6$ hidrógenos y cada H₂ lleva 2: hacen falta 3. Cambian los enlaces; los átomos no se crean ni se destruyen.'), prepara: 'icf-cn-reacciones-1' },
  });
}
;
//#archivo js/explora-cn-energia.js
// Ciencias del Preicfes, mundo energia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── energia-1: el dinamómetro (de Gravedad) y la mezcla (para Calor)
  // Un dinamómetro: el resorte se estira con el peso y la aguja baja por la escala en newtons. La sandía cuelga del gancho.
  const DY = n => 40 + n * 2.2;
  const dinamometro = (v, K) => {
    let s = K.l(150, 8, 190, 8, 'lm') + K.r(150, 16, 40, 162, 'fc', 8) + K.l(170, 8, 170, 16, 'lm');
    for (let n = 0; n <= 60; n += 10) s += K.l(190, DY(n), 200, DY(n), 'lm') + K.t(206, DY(n) + 4, `${n} N`, 's tm', 'start');
    const y = DY(v.n), vueltas = 7, paso = (y - 30) / vueltas;
    let res = [[170, 26]];
    for (let k = 0; k < vueltas; k++) res.push([k % 2 ? 160 : 180, 30 + paso * (k + 0.5)]);
    res.push([170, y]);
    s += K.pl(res, 'lm') + K.r(156, y - 2, 28, 4, 'fz', 2) + K.l(170, y + 2, 170, 182, 'lm');
    return s + K.c(170, 194, 13, 'fg') + K.t(150, 198, '4 kg', 's', 'end');
  };

  xpCambia('icf-cn-energia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en la Tierra cada kilo **pesa unos 10 N**. Cuelgas una sandía de **4 kg** del dinamómetro: baja la aguja hasta lo que marca.', {
      dib: dinamometro, v: { n: 0 }, metas: { n: 40 }, alto: 212,
      manijas: [{ k: 'n', min: 0, max: 60, paso: 5, cara: 'v', en: v => [170, DY(v.n)], de: (x, y) => (y - 40) / 2.2 }],
      lee: v => `$${v.n} \\div 4 = ${Math.round(v.n / 4 * 10) / 10}$ N por kilo`, dice: () => 'El resorte se estira con el peso, no con la masa sola.',
    }, 'Peso = $4 \\times 10 = 40$ N. Ese $m \\cdot g$ es la primera parte de la energía potencial: $m \\cdot g \\cdot h$.'), conecta: 'icf-cn-movimiento-3' },
    '$': { ...simDib('mezcla', 'Con roce la energía pasa a **calor**, que va de lo caliente a lo frío. Hay **2 vasos** a 80 °C: pon los fríos que dejan la mezcla en **60 °C**. Lo verás en Calor.',
      { v: { a: 2, b: 3 }, mueve: ['b'], hasta: c => Math.abs(c.T - 60) < 1e-9, sol: { b: 1 } },
      'Con 1 vaso frío: $\\dfrac{2 \\cdot 80 + 1 \\cdot 20}{3} = 60$ °C. La caliente cede el calor que gana la fría.'), prepara: 'icf-cn-energia-2' },
  });

  // ─────────────────────────────────────────────── energia-2: el hielo en la estufa (de Estados) y el gas (para Gases)
  xpCambia('icf-cn-energia-2', {
    '^': { ...simDib('calienta', 'Ya sabes que al **cambiar de estado** el termómetro se queda quieto. Avanza al **primer minuto** en que el agua ya hierve: la estufa nunca deja de dar calor.',
      { v: { t: 6 }, mueve: ['t'], hasta: (c, v) => c.estado === 'hierve' && v.t === 10, sol: { t: 10 } },
      'Desde el minuto 9 marca 100 °C aunque entra calor: esa energía separa partículas en vez de subir la temperatura.'), conecta: 'icf-cn-materia-1' },
    '$': { ...simDib('gas', 'Más temperatura, más **agitación**: los choques son más fuertes. Sin cambiar el cilindro, sube la **temperatura** hasta **3 atm** de presión. Lo usarás en Gases.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => Math.abs(c.P - 3) < 1e-9, sol: { T: 450 } },
      'A volumen fijo la presión va con la temperatura absoluta: de 300 K a 450 K es 1.5 veces, y $2 \\times 1.5 = 3$ atm.'), prepara: 'icf-cn-gases-1' },
  });
}
;
//#archivo js/explora-cn-celula.js
// Ciencias del Preicfes, mundo celula: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── celula-1: dos vasos de agua con sal (de Solubilidad)
  // Cada punto es 2 g de sal en 100 g de agua. El vaso B se llena con la regla de la derecha.
  const SY = g => 162 - g * 3;
  const sal = (K, x, g, sem) => {
    let s = '';
    for (let i = 0; i < Math.round(g / 2); i++) s += K.c(x + 12 + (i * 29 + sem) % 76, 92 + (i * 17 + sem * 3) % 64, 2.8, 'fk');
    return s;
  };
  const vasos = (v, K) => {
    let s = K.pl([[40, 40], [40, 166], [140, 166], [140, 40]]) + K.r(42, 84, 96, 80, 'fa sn', 0) + sal(K, 42, 10, 5) + K.t(90, 186, 'A: 10 g de sal', 's');
    s += K.pl([[170, 40], [170, 166], [270, 166], [270, 40]]) + K.r(172, 84, 96, 80, 'fa sn', 0) + sal(K, 172, v.g, 11) + K.t(220, 186, 'B', 's');
    s += K.t(90, 30, '100 g de agua', 's tm') + K.t(220, 30, '100 g de agua', 's tm') + K.l(296, SY(0), 296, SY(40), 'lm');
    for (let g = 0; g <= 40; g += 10) s += K.l(291, SY(g), 301, SY(g), 'lm') + K.t(306, SY(g) + 4, `${g} g`, 's tm', 'start');
    return s;
  };

  xpCambia('icf-cn-celula-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que más **soluto** en la misma agua es más **concentrado**. El vaso A tiene **10 g** de sal: echa en B la que lo deja **3 veces** más concentrado.', {
      dib: vasos, v: { g: 0 }, metas: { g: 30 }, alto: 194,
      manijas: [{ k: 'g', min: 0, max: 40, paso: 5, cara: 'v', en: v => [296, SY(v.g)], de: (x, y) => (162 - y) / 3 }],
      lee: v => `$${v.g} \\div 10 = ${Math.round(v.g / 10 * 10) / 10}$ veces la sal de A`, dice: () => 'Las dos tienen la misma agua: compara solo la sal.',
    }, 'Misma agua, triple de soluto: $3 \\times 10 = 30$ g. Así se compara el adentro y el afuera de una célula.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('celula-calor', 'Como la célula, el cuerpo cuida su interior: su **temperatura**. Hace **calor**: escoge la **respuesta** que lo devuelve a **37 °C**. Lo verás en Sistemas del cuerpo.',
      { v: { amb: 1, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -1 } },
      'El calor sube medio grado y sudar lo baja medio grado: $37 + 0.5 - 0.5 = 37$ °C. Ir en contra del cambio es homeostasis.'), prepara: 'icf-cn-celula-2' },
  });

  // ─────────────────────────────────────────────── celula-2: el glóbulo rojo (de Célula y transporte) y el CO₂ (para Respiración)
  xpCambia('icf-cn-celula-2', {
    '^': { ...simDib('osmosis', 'Ya sabes que el agua va hacia donde hay **más sal**. Un glóbulo rojo tiene **5** de sal. Sube la **sal de afuera** hasta que la sangre quede **3 más salada**.',
      { v: { fuera: 5 }, mueve: ['fuera'], hasta: c => c.neto === -3, sol: { fuera: 8 } },
      'Afuera $5 + 3 = 8$ y adentro 5: el agua sale y el glóbulo se arruga. Por eso el riñón cuida que la sangre no se concentre.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simDib('celula-co2', 'Al trotar, las células queman más glucosa y sueltan más **CO₂**. Ajusta las **respiraciones** para sacarlo todo. En Respiración celular verás de dónde sale.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Producen 3 porciones y 12 respiraciones sacan 1: $3 \\times 12 = 36$ por minuto. El CO₂ sale de la respiración en las mitocondrias.'), prepara: 'icf-cn-organelos-2' },
  });

  // ─────────────────────────────────────────────── celula-3: la insulina (de Sistemas del cuerpo) y los cruces (para Genes)
  xpCambia('icf-cn-celula-3', {
    '^': { ...simDib('celula-glucosa', 'Ya sabes que la **insulina** avisa a las células que tomen glucosa. Van **3 horas** después de comer: pon un **páncreas** que no la produce y mira la glucosa.',
      { v: { c: 1, h: 3, p: 1 }, mueve: ['p'], hasta: c => c.G > 100, sol: { p: 0 } },
      'Sin insulina la glucosa sigue alta: 116 y no 93 mg/dL. La insulina es una proteína: si su receta en el ADN falla, no sale bien.'), conecta: 'icf-cn-celula-2' },
    '$': { ...simDib('punnett', 'Un **gen** es un tramo de ADN y cada quien trae **dos copias**. Con un progenitor **Aa**, mueve el **otro** hasta que la **mitad** de los hijos sea recesiva. Lo verás en Genes.',
      { v: { a: 1, b: 0 }, mueve: ['b'], hasta: c => c.dom === 2, sol: { b: 2 } },
      'Aa por aa da Aa, Aa, aa y aa: 2 de 4 con el rasgo recesivo. Cada hijo recibe una copia del gen de cada progenitor.'), prepara: 'icf-cn-herencia-1' },
  });
}
;
//#archivo js/explora-cn-organelos.js
// Ciencias del Preicfes, mundo organelos: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let x = min; x <= max + 1e-9; x += cada) s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm');
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  // Un cromosoma: dos brazos unidos por el centro.
  const cromo = (K, x, y, cls) => K.r(x - 1.6, y - 5, 3.2, 10, cls, 1.5);

  // ───────────────────────────────────────────────────────────── organelos-1: las partes de la célula
  // El gameto: lleva la mitad de los cromosomas del núcleo. v.n los que se ponen en él.
  const G1 = eje(0, 50, 10, 168);
  const gameto = (v, K) => {
    let s = K.c(90, 70, 58, 'fc') + K.c(90, 70, 36, 'fa') + K.t(90, 146, 'núcleo: 46', 's ta');
    for (let i = 0; i < 46; i++) s += cromo(K, 90 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 2.5) * 11, 'fz');
    s += K.ar(156, 70, 190, 70, 'lm') + K.c(256, 70, 50, 'fc') + K.t(256, 146, 'gameto', 's tg');
    for (let i = 0; i < Math.min(v.n, 50); i++) s += cromo(K, 256 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 3) * 10, 'fg');
    return s + G1.dib(K, 'cromosomas en el gameto');
  };

  xpCambia('icf-cn-organelos-1', {
    '^': { ...simHaz('celula-gen', 'Ya sabes copiar ADN en ARN. En el **núcleo**, el ADN dice **A C C**. Arma con los mandos el **ARN** que saldrá a buscar un **ribosoma**.',
      { v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, hasta: c => c.listo, sol: { r1: 0, r2: 3, r3: 3 } },
      'A pasa a U y C pasa a G: ACC da UGG, el codón del triptófano. El núcleo guarda el mensaje; el ribosoma arma la proteína.'), conecta: 'icf-cn-celula-3' },
    '$': { ...xpHaz('dibujo', 'El **núcleo** de una célula de tu piel guarda **46 cromosomas**. Un **gameto** lleva solo la mitad: arrástralos hasta el número justo. Lo usarás al estudiar la reproducción.', {
      dib: gameto, v: { n: 46 }, metas: { n: 23 }, alto: 216, manijas: [G1.asa('n', 1)],
      lee: v => `$${v.n} + ${v.n} = ${2 * v.n}$ al juntarse dos gametos`,
      dice: v => (v.n === 46 ? 'Con 46, al unirse dos gametos el hijo tendría 92: demasiados.' : 'Dos gametos se juntan para formar al hijo, que debe volver a tener 46.'),
    }, 'Un gameto lleva la mitad: $46 \\div 2 = 23$. Al unirse dos gametos, el hijo vuelve a tener 46 cromosomas en cada núcleo.'), prepara: 'icf-cn-herencia-2' },
  });

  // ───────────────────────────────────────────────────────────── organelos-2: respiración celular
  // La regla del seis al revés: 18 CO₂ y las glucosas que se arman con ellos. v.g glucosas.
  const G2 = eje(0, 6, 1, 170);
  const alReves = (v, K) => {
    const usa = 6 * v.g;
    let s = K.t(170, 16, '18 CO₂ que entraron a la hoja', 's tm');
    for (let i = 0; i < 18; i++) {
      const x = 46 + (i % 9) * 31, y = 36 + Math.floor(i / 9) * 26, cls = i < usa ? 'fo' : 'fc';
      s += K.c(x - 8, y, 4, 'ff') + K.c(x, y, 5, cls) + K.c(x + 8, y, 4, 'ff');
    }
    for (let k = 0; k < Math.min(v.g, 6); k++) {
      const cx = 46 + k * 50, cy = 112, r = 14;
      s += K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), 'fg');
    }
    s += usa > 18 ? K.t(320, 140, `faltan ${usa - 18} CO₂`, 's tf', 'end') : K.t(320, 140, `sobran ${18 - usa} CO₂`, 's tm', 'end');
    return s + G2.dib(K, 'glucosas armadas');
  };

  xpCambia('icf-cn-organelos-2', {
    '^': { ...simHaz('celula-co2', 'Ya sabes que los pulmones sacan el **CO₂** que dejan las células. Trotando, sus células producen **3 porciones** por minuto: ajusta las **respiraciones** para que no se acumule.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Cada 12 respiraciones por minuto sacan 1 porción: $3 \\times 12 = 36$. Ese CO₂ sale de la respiración celular, en las mitocondrias.'), conecta: 'icf-cn-celula-2' },
    '$': { ...xpHaz('dibujo', 'La fotosíntesis es la respiración **al revés**: con **6 CO₂** se arma **1 glucosa**. Una hoja tomó **18 CO₂**: arrastra cuántas glucosas arma. Así empieza la próxima lección.', {
      dib: alReves, v: { g: 1 }, metas: { g: 3 }, alto: 218, manijas: [G2.asa('g', 1)],
      lee: v => `$${v.g} \\times 6 = ${6 * v.g}$ CO₂`,
      dice: v => (6 * v.g > 18 ? 'No alcanzan los CO₂ para tantas glucosas.' : 'Cada glucosa se lleva seis CO₂; mira cuántos quedan sin usar.'),
    }, 'La regla del seis al revés: $18 \\div 6 = 3$ glucosas. Lo que la respiración suelta, la fotosíntesis lo vuelve a tomar.'), prepara: 'icf-cn-organelos-3' },
  });

  // ───────────────────────────────────────────────────────────── organelos-3: fotosíntesis
  // Cloroplastos en fila a lo ancho de una célula de hoja de 50 µm: cada uno mide 5 µm, 26 unidades del dibujo.
  const fila = (v, K) => {
    let s = K.r(40, 52, 260, 50, 'fc', 22) + K.t(170, 36, 'célula de hoja: 50 µm', 's ta') + K.l(40, 118, 300, 118, 'lm') + K.l(40, 112, 40, 124, 'lm') + K.l(300, 112, 300, 124, 'lm');
    for (let i = 0; i < v.n; i++) s += K.r(42 + i * 26, 64, 22, 26, 40 + (i + 1) * 26 > 300.5 ? 'ff' : 'fo', 11);
    return s + K.t(170, 150, 'cada cloroplasto: 5 µm', 's tg') + (40 + v.n * 26 > 300.5 ? K.t(170, 176, 'se salen de la célula', 's tf') : '');
  };

  xpCambia('icf-cn-organelos-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que para saber cuántos caben en fila se **divide**. Una célula de hoja mide **50 µm** y un cloroplasto **5 µm**: arrastra la fila hasta llenar el ancho.', {
      dib: fila, v: { n: 2 }, metas: { n: 10 }, alto: 190,
      manijas: [{ k: 'n', min: 1, max: 11, paso: 1, cara: 'h', en: v => [40 + v.n * 26, 77], de: x => (x - 40) / 26 }],
      lee: v => `$${v.n} \\times 5 = ${5 * v.n}$ µm`,
      dice: v => (5 * v.n > 50 ? 'Ya no caben: la fila es más ancha que la célula.' : 'Llena el ancho sin pasarte del borde.'),
    }, '$50 \\div 5 = 10$ cloroplastos en fila. Con tantos, cada célula de hoja es una fábrica de fotosíntesis.'), conecta: 'icf-cn-organelos-1' },
    '$': { ...simHaz('piramide', 'La glucosa de las plantas alimenta a todos, pero en cada paso solo pasa el **10 %**. Ajusta la energía de los productores para que a los **carnívoros** lleguen **50 kJ**.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: c => c.niv[2] === 50, sol: { E: 5000 } },
      '$5\\,000 \\div 10 \\div 10 = 50$ kJ. En la lección de cadenas y pirámides verás a dónde se va el resto de cada paso.'), prepara: 'icf-cn-ecosistemas-1' },
  });

  // ───────────────────────────────────────────────────────────── organelos-4: alimento y enzimas
  xpCambia('icf-cn-organelos-4', {
    '^': { ...simHaz('celula-difusion', 'Ya sabes que las partículas pasan solas de donde hay muchas a donde hay pocas. Así cruzan los trozos de la digestión: avanza el **tiempo** hasta que al otro lado haya **6**.',
      { hasta: c => c.der === 6, sol: { t: 2 } },
      'Sin gastar energía, a los 2 minutos van $16 - 10 = 6$. Por eso la digestión corta todo en trozos: solo los pequeños cruzan.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simHaz('ph', 'El jugo del estómago, donde trabaja la pepsina, es **100 000** veces más ácido que el agua pura. Busca su **pH**: así se mide lo ácido en la lección de ácidos y bases.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 2, sol: { pH: 2 } },
      '$100\\,000 = 10^5$: cinco pasos por debajo de 7 dan pH 2. Cada paso del pH multiplica la acidez por 10.'), prepara: 'icf-cn-reacciones-3' },
  });
}
;
//#archivo js/explora-cn-reacciones.js
// Ciencias del Preicfes, mundo reacciones: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const bola = (K, x, y, el, r, cls) => K.c(x, y, r, cls) + K.t(x, y + 4, el, 's');

  // ───────────────────────────────────────────────────────────── reacciones-1: reacciones y conservación
  // Cuatro moléculas de agua arriba; abajo, la bandeja con los hidrógenos que se cuentan. v.h hidrógenos.
  const aguas = (v, K) => {
    let s = K.t(170, 16, '4 moléculas de H₂O', 's tm');
    for (let i = 0; i < 4; i++) { const x = 58 + i * 75; s += bola(K, x, 52, 'O', 13, 'ff') + bola(K, x - 17, 70, 'H', 8, 'fc') + bola(K, x + 17, 70, 'H', 8, 'fc'); }
    s += K.r(18, 130, 312, 40, 'fz', 10) + K.t(24, 122, 'átomos de hidrógeno contados', 's tm', 'start');
    for (let i = 0; i < v.h; i++) s += bola(K, 42 + i * 24, 150, 'H', 8, 'fc');
    return s;
  };

  xpCambia('icf-cn-reacciones-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes multiplicar los átomos de una fórmula. Hay **4 moléculas de H₂O**: arrastra la fila hasta tener todos los átomos de **hidrógeno** que suman.', {
      dib: aguas, v: { h: 4 }, metas: { h: 8 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 12, paso: 1, cara: 'h', en: v => [42 + v.h * 24, 150], de: x => (x - 42) / 24 }],
      lee: v => `$${v.h}$ átomos de H en la bandeja`,
      dice: v => (v.h === 4 ? 'Cuatro es el número de moléculas, no de hidrógenos.' : 'Mira el subíndice: cada molécula de agua trae su propia pareja de H.'),
    }, '$4 \\times 2 = 8$ átomos de H, y 4 de O. Balancear una reacción es esto mismo: contar los átomos a cada lado de la flecha.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simHaz('reacciones-balanza-fe', 'El hierro arde en cloro: Fe + Cl₂ → FeCl₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños: con ellos se calculan los gramos después.',
      { hasta: c => c.ok && c.min, sol: { a: 2, b: 3, c: 2 } },
      '$2\\,\\text{Fe} + 3\\,\\text{Cl}_2 \\to 2\\,\\text{FeCl}_3$: 6 cloros a cada lado. Esos números dicen en qué proporción de moles reaccionan.'), prepara: 'icf-cn-reacciones-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-2: estequiometría
  // El cloro natural: de cada 4 átomos, 3 son cloro 35 y 1 es cloro 37. v.m la masa promedio que se propone.
  const M2 = eje(34, 38, 1, 160);
  const cloros = (v, K) => {
    let s = K.t(170, 16, 'de cada 4 átomos de cloro', 's tm');
    [35, 35, 35, 37].forEach((a, i) => { const x = 62 + i * 72; s += K.c(x, 58, a === 37 ? 22 : 20, a === 37 ? 'fg' : 'fa') + K.t(x, 63, 'Cl', 's') + K.t(x, 98, `cloro ${a}`, 's tm'); });
    return s + K.t(170, 128, 'masa promedio', 's ta') + M2.dib(K, 'masa de un átomo promedio');
  };
  // Un litro de agua por cada marca: 117 g de sal disueltos hasta completar 2 L. v.c los moles por litro.
  const C2 = eje(0, 3, 0.5, 168);
  const molar = (v, K) => {
    let s = K.pl([[110, 24], [110, 130], [230, 130], [230, 24]], 'lm') + K.r(112, 50, 116, 78, 'fa sn', 0) + K.l(104, 50, 116, 50, 'lm') + K.t(100, 54, '2 L', 's tm', 'end');
    s += K.r(250, 30, 82, 46, 'fc', 8) + K.t(291, 50, '117 g', 's') + K.t(291, 68, 'de NaCl', 's tm');
    s += K.t(24, 40, '1 mol', 's tm', 'start') + K.t(24, 56, 'de NaCl', 's tm', 'start') + K.t(24, 74, '= 58.5 g', 's tg', 'start');
    return s + C2.dib(K, 'moles por litro (mol/L)');
  };

  xpCambia('icf-cn-reacciones-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la masa de la tabla es un **promedio**. De cada **4** átomos de cloro, **3** son cloro 35 y **1** es cloro 37. Arrastra la masa promedio: con ella se pesa un mol.', {
      dib: cloros, v: { m: 36 }, metas: { m: 35.5 }, alto: 214, manijas: [M2.asa('m', 0.5)],
      lee: v => `$4 \\times ${v.m} = ${4 * v.m}$`,
      dice: v => (v.m === 36 ? 'Con 36 los dos tipos pesarían lo mismo, pero el cloro 35 es mucho más común.' : 'Los cuatro átomos juntos deben pesar lo mismo que tres de 35 y uno de 37.'),
    }, '$(3 \\cdot 35 + 37) \\div 4 = 142 \\div 4 = 35.5$. La tabla dice 35.45: por eso un mol de cloro pesa unos 35.5 g.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...xpHaz('dibujo', 'Se disuelven **117 g** de sal, NaCl, que pesa **58.5 g por mol**, hasta completar **2 L**. Arrastra los **moles por litro**: así se mide la concentración, más adelante.', {
      dib: molar, v: { c: 0.5 }, metas: { c: 1 }, alto: 222, manijas: [C2.asa('c', 0.25)],
      lee: v => `$${v.c} \\times 2 = ${2 * v.c}$ mol en el vaso`,
      dice: () => 'Primero pasa los gramos a moles; después reparte esos moles entre los litros.',
    }, '$117 \\div 58.5 = 2$ mol, y $2 \\div 2 = 1$ mol/L. Primero gramos a moles, después moles entre litros: eso es la molaridad.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-3: ácidos, bases y pH
  // El átomo del mundo del átomo (js/explora-det-icf-cn-atomo.js), con una vía abajo para poner los electrones.
  const ION = SIM.modelos['atomo-ion'], E3 = eje(8, 12, 1, 196);
  // La tira del pH: la manija se lleva sobre la casilla. Solo dice cuántas veces bajó la acidez frente al limpiador.
  const tiraPH = (v, K) => {
    let s = K.r(110, 14, 120, 44, 'fc', 8) + K.t(170, 32, 'limpiador: pH 1', 's') + K.t(170, 50, '+ agua', 's tm');
    for (let k = 0; k <= 14; k++) s += K.r(20 + k * 20, 98, 19, 18, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 3) + K.t(29.5 + k * 20, 140, k, 's tm');
    return s + K.t(20, 164, 'muy ácido', 's tm', 'start') + K.t(320, 164, 'muy básico', 's tm', 'end');
  };

  xpCambia('icf-cn-reacciones-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en un enlace iónico un átomo entrega electrones. El HCl y el NaOH dejan **sal**: Na⁺ y Cl⁻. Ajusta los **electrones** del sodio hasta que sea el ion **Na⁺**.',
      { dib: (v, K) => ION.dib(v, K, ION.calc(v)) + E3.dib(K, 'electrones del sodio'), v: { p: 11, e: 11 }, metas: { e: 10 }, alto: 240, manijas: [E3.asa('e', 1)],
        lee: v => `Carga: $11 - ${v.e} = ${11 - v.e}$`, dice: v => (v.e === 11 ? 'Neutro, con un solo electrón afuera: el sodio tiende a soltarlo.' : 'Mira la carga y la última capa.') },
      'Con 11 protones y 10 electrones, el sodio queda $11 - 10 = +1$ y con su capa completa: así está en la sal de una neutralización.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...xpHaz('dibujo', 'Un limpiador ácido tiene **pH 1**. Al diluirlo con agua, su acidez queda **1 000** veces más baja. Busca su **pH** nuevo: diluir lo verás en la lección de concentración.',
      { dib: tiraPH, v: { pH: 1 }, metas: { pH: 4 }, alto: 176,
        manijas: [{ k: 'pH', min: 0, max: 14, paso: 1, cara: 'h', en: v => [29.5 + v.pH * 20, 107], de: x => (x - 29.5) / 20 }],
        lee: v => `$10^{${v.pH - 1}}$ veces menos ácido que el limpiador`, dice: () => 'Cada paso del pH hacia el 7 divide la acidez entre 10.' },
      'Diluir 1 000 veces es $10^3$: tres pasos hacia el 7, de pH 1 a pH 4. Sigue siendo ácido, pero mucho menos.'), prepara: 'icf-cn-gases-2' },
  });
}
;
//#archivo js/explora-cn-ecosistemas.js
// Ciencias del Preicfes, mundo ecosistemas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '', rot = simV) => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, rot(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const co2 = (K, x, y, cls = 'fc') => K.c(x - 6, y, 3.5, 'ff') + K.c(x, y, 4.5, cls) + K.c(x + 6, y, 3.5, 'ff');
  const hexa = (K, cx, cy, r, cls) => K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), cls);
  const arbolito = (K, x, y, cls = 'fo') => K.r(x - 1.5, y, 3, 7, 'fz', 1) + K.p([[x - 7, y + 1], [x + 7, y + 1], [x, y - 13]], cls);

  // ───────────────────────────────────────────────────────────── ecosistemas-1: cadenas y pirámides tróficas
  // Lo que fija la hoja, lo que respira y lo que le queda guardado. v.q la barra de lo guardado; 12 unidades por porción.
  const BASE = 170, U = 12;
  const guarda = (v, K) => {
    const barra = (x, q, cls, nom) => K.r(x - 26, BASE - q * U, 52, q * U, cls, 5) + K.t(x, BASE + 16, nom, 's tm');
    let s = K.l(20, BASE, 320, BASE, 'lm');
    s += barra(70, 10, 'fo', 'fija con luz') + K.t(70, BASE - 10 * U - 6, '10', 's') + barra(170, 4, 'ff', 'respira') + K.t(170, BASE - 4 * U - 6, '4', 's');
    s += barra(270, v.q, 'fg', 'queda guardado');
    for (let k = 0; k <= 12; k += 2) s += K.l(312, BASE - k * U, 318, BASE - k * U, 'lm') + K.t(324, BASE - k * U + 4, k, 's tm', 'start');
    return s;
  };

  // El ciclo del carbono del mundo (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para llevar el átomo.
  const CARB = SIM.modelos['ecosistemas-carbono'], L1 = eje(0, 3, 1, 214, 70, 270);

  xpCambia('icf-cn-ecosistemas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que de día la hoja hace fotosíntesis y a la vez **respira**. Fija **10** porciones de carbono y respira **4**: sube la barra de lo que **le queda guardado**.', {
      dib: guarda, v: { q: 10 }, metas: { q: 6 }, alto: 196,
      manijas: [{ k: 'q', min: 0, max: 12, paso: 1, cara: 'v', en: v => [270, BASE - v.q * U], de: (x, y) => (BASE - y) / U }],
      lee: v => `$${v.q} + 4 = ${v.q + 4}$ porciones`,
      dice: v => (v.q === 10 ? 'La planta también gasta: lo que respira no se queda en su cuerpo.' : 'Lo guardado más lo respirado tiene que dar lo que fijó.'),
    }, '$10 - 4 = 6$ porciones quedan en el cuerpo de la planta. Solo eso puede pasar al herbívoro: es la base de la pirámide.'), conecta: 'icf-cn-organelos-3' },
    '$': { ...xpHaz('dibujo', 'El carbono del cuy no se queda en él. Lleva el **átomo** al lugar al que vuelve cuando el cuy **respira**: así empieza la lección de los ciclos.', {
      dib: (v, K) => CARB.dib(v, K, CARB.calc(v)) + L1.dib(K, '', l => ['aire', 'pasto', 'cuy', 'suelo'][l]), v: { l: 2 }, metas: { l: 0 }, alto: 250, manijas: [L1.asa('l', 1)],
      dice: v => (v.l === 2 ? 'Mira los caminos que salen del cuy: uno es su respiración.' : 'Busca a dónde lleva la respiración del cuy.'),
    }, 'Al respirar, el cuy suelta CO₂ y el carbono vuelve al aire. La energía se pierde en la cadena; la materia da la vuelta.'), prepara: 'icf-cn-ecosistemas-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-2: ciclos de la materia
  // Dos glucosas que se respiran y la fila de CO₂ que sale al aire. v.c moléculas de CO₂.
  const respira = (v, K) => {
    let s = K.t(80, 18, '2 glucosas respiradas', 's tm') + hexa(K, 56, 54, 20, 'fg') + hexa(K, 106, 54, 20, 'fg') + K.ar(140, 54, 186, 54, 'lm');
    s += K.r(196, 26, 132, 56, 'fc', 26) + K.t(262, 58, 'aire', 's tm');
    s += K.r(14, 126, 312, 40, 'fz', 10) + K.t(20, 118, 'CO₂ que vuelve al aire', 's tm', 'start');
    for (let i = 0; i < v.c; i++) s += co2(K, 30 + i * 16, 146);
    return s;
  };
  // Un carro, lo que suelta al año y los árboles que lo compensan. v.a árboles.
  const A2 = eje(0, 200, 50, 160);
  const compensa = (v, K) => {
    let s = K.r(20, 36, 70, 26, 'fa', 8) + K.r(34, 22, 40, 18, 'fa', 6) + K.c(36, 64, 8, 'fz') + K.c(74, 64, 8, 'fz') + K.t(55, 92, '2 000 kg de CO₂', 's') + K.t(55, 108, 'al año', 's tm');
    s += K.t(220, 22, 'cada árbol toma unos 20 kg al año', 's tg');
    for (let i = 0; i < Math.round(v.a / 10); i++) s += arbolito(K, 120 + (i % 10) * 20, 56 + Math.floor(i / 10) * 30);
    s += K.t(220, 124, 'cada árbol dibujado vale por 10', 's tm');
    return s + A2.dib(K, 'árboles');
  };

  xpCambia('icf-cn-ecosistemas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes la regla del seis: cada **glucosa** que se respira suelta **6 CO₂**. Un cuy respiró **2 glucosas**: arrastra la fila hasta las moléculas de CO₂ que devolvió al aire.', {
      dib: respira, v: { c: 6 }, metas: { c: 12 }, alto: 182,
      manijas: [{ k: 'c', min: 0, max: 18, paso: 1, cara: 'h', en: v => [22 + v.c * 16, 146], de: x => (x - 22) / 16 }],
      lee: v => `$${v.c}$ CO₂ en el aire`,
      dice: v => (v.c === 6 ? 'Seis es lo que suelta una sola glucosa.' : 'Cuenta seis CO₂ por cada glucosa respirada.'),
    }, '$2 \\times 6 = 12$ CO₂. Ese carbono vuelve al aire y la fotosíntesis lo puede tomar otra vez: así gira el ciclo.'), conecta: 'icf-cn-organelos-2' },
    '$': { ...xpHaz('dibujo', 'Un carro suelta **2 000 kg** de CO₂ al año y un árbol toma unos **20 kg** al año. Arrastra cuántos **árboles** compensan ese carro: lo usarás en recursos y ambiente.', {
      dib: compensa, v: { a: 20 }, metas: { a: 100 }, alto: 214, manijas: [A2.asa('a', 10)],
      lee: v => `$${v.a} \\times 20 = ${simMil(v.a * 20).replace(/ /g, '\\,')}$ kg al año`,
      dice: () => 'Los árboles deben tomar del aire lo mismo que suelta el carro.',
    }, '$2\\,000 \\div 20 = 100$ árboles. Compensar es tomar del aire lo mismo que se suelta.'), prepara: 'icf-cn-cts-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-3: relaciones entre especies
  // Las polillas que sobreviven en troncos oscuros: 10 claras y 40 oscuras. v.p el porcentaje de oscuras que se propone.
  const P3 = eje(0, 100, 20, 166);
  const polillas = (v, K) => {
    const pol = (x, y, cls) => K.p([[x, y], [x - 9, y - 6], [x - 8, y + 5]], cls) + K.p([[x, y], [x + 9, y - 6], [x + 8, y + 5]], cls);
    let s = K.r(14, 22, 312, 84, 'fz', 10) + K.t(170, 16, 'sobreviven en los troncos oscuros', 's tm');
    for (let i = 0; i < 10; i++) s += pol(36 + i * 28, 42, 'fc');
    for (let i = 0; i < 40; i++) s += pol(30 + (i % 14) * 22, 64 + Math.floor(i / 14) * 14, 'fk');
    s += K.t(24, 124, 'claras: 10', 's', 'start') + K.t(316, 124, 'oscuras: 40', 's', 'end');
    return s + P3.dib(K, '% de oscuras entre las que sobreviven');
  };

  // La red trófica del potrero (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para escoger la especie que falta.
  const RED = SIM.modelos['ecosistemas-red'], Q3 = eje(0, 5, 1, 210);

  xpCambia('icf-cn-ecosistemas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una red trófica. Quita la **especie** cuya falta deja **más ranas y más ratones**, y con **menos comida al gavilán**.', {
      dib: (v, K) => RED.dib(v, K, RED.calc(v)) + Q3.dib(K, 'especie que desaparece (0: ninguna)'), v: { q: 0 }, metas: { q: 4 }, alto: 256, manijas: [Q3.asa('q', 1)],
      dice: v => (v.q ? RED.dice(v, RED.calc(v)) : 'Mueve la vía para quitar una especie y mira quién sube y quién baja.'),
    }, 'Sin culebra suben sus presas, la rana y el ratón, y el gavilán pierde una de las suyas: cada relación toca a varias especies.'), conecta: 'icf-cn-ecosistemas-1' },
    '$': { ...xpHaz('dibujo', 'En un bosque de troncos oscuros había **50** polillas claras y **50** oscuras. Las aves se comieron **40 claras** y **10 oscuras**. Arrastra el **porcentaje** de oscuras que quedan.', {
      dib: polillas, v: { p: 50 }, metas: { p: 80 }, alto: 222, manijas: [P3.asa('p', 10)],
      lee: v => `$${v.p}\\ \\%$ de las 50 que quedan`,
      dice: v => (v.p === 50 ? 'Antes eran mitad y mitad; mira cuántas de cada color quedaron.' : 'Compara las oscuras con el total de las que sobrevivieron.'),
    }, 'Quedan 10 claras y 40 oscuras: $40 \\div 50 = 80\\ \\%$. Si el depredador escoge, la población cambia: es la selección natural.'), prepara: 'icf-cn-herencia-3' },
  });
}
;
//#archivo js/explora-cn-gases.js
// Ciencias del Preicfes, mundo gases: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // ───────────────────────────────────────────── gases-1: lo inverso de «Directa, inversa y al cuadrado» (medir-4)
  // El trabajo como columnas: cada bomba es una columna y su alto son las horas. Bombas por horas siempre da 24.
  const bombas = (v, K) => {
    const a = Math.max(1, Math.round(v.a)), h = 24 / a * 6;
    let s = K.l(30, 170, 322, 170, 'lm') + K.t(18, 16, `${a} ${a === 1 ? 'bomba' : 'bombas'}`, 's ta', 'start');
    for (let c = 0; c < a; c++) s += K.r(38 + c * 22, 170 - h, 18, h, 'fa', 3);
    for (let k = 0; k <= 24; k += 6) s += K.l(30, 170 - k * 6, 36, 170 - k * 6, 'lm') + (k % 12 ? '' : K.t(26, 174 - k * 6, k, 's tm', 'end'));
    return s + K.t(322, 16, 'el tanque pide 4 · 6 horas de bomba', 's tm', 'end') + K.t(170, 214, 'alto de cada columna: horas', 's tm');
  };

  xpCambia('icf-cn-gases-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de relaciones **inversas**: **4** bombas vacían un tanque en **6** horas. Arrastra la última columna hasta las bombas que lo vacían en **3** horas.', {
      dib: bombas, v: { a: 4 }, metas: { a: 8 }, alto: 222,
      manijas: [{ k: 'a', min: 1, max: 12, paso: 1, cara: 'h', en: v => [25 + v.a * 22, 184], de: x => (x - 25) / 22 }],
      lee: v => `$${v.a} \\cdot h = 24 \\;\\Rightarrow\\; h = ${Math.round(24 / v.a * 100) / 100}$ horas`,
      dice: () => 'Bombas por horas tiene que dar siempre lo mismo: 24.',
    }, 'Lo fijo es el producto: $4 \\cdot 6 = 24$ y $24 \\div 3 = 8$. Boyle es igual: con la mitad del volumen, el doble de presión.'), conecta: 'icf-cn-medir-4' },
    '$': { ...simDib('diluye', 'Un gas apretado tiene más partículas por litro; lo disuelto, igual. Hay **30 g** de azúcar: cambia el **volumen** hasta dejar **10 g por litro**. Es la lección que sigue.',
      { v: { g: 30, V: 1 }, mueve: ['V'], hasta: c => Math.abs(c.conc - 10) < 1e-9, sol: { V: 3 } },
      'Concentración es soluto entre volumen: $30 \\div 3 = 10$ g/L. Con más volumen queda más repartido, como el gas.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────── gases-2: lo que cabe, de «Solubilidad» (materia-3)
  // Un vaso con 250 g de agua y, en la balanza, la sal que se va a echar (columna que sube).
  const salero = (v, K) => {
    const s = Math.round(v.s), hs = s * 1.2;
    let h = K.r(36, 56, 118, 118, 'fn', 8) + K.r(40, 78, 110, 92, 'fa', 6) + K.t(95, 194, '250 g de agua', 's');
    h += K.r(214, 172, 72, 6, 'fz', 3) + K.l(250, 178, 250, 190, 'lm') + K.l(226, 190, 274, 190, 'lm');
    if (s > 0) h += K.r(228, 170 - hs, 44, hs, 'fg', 4);
    for (let k = 0; k <= 120; k += 30) h += K.l(292, 170 - k * 1.2, 300, 170 - k * 1.2, 'lm') + K.t(304, 174 - k * 1.2, `${k} g`, 's tm', 'start');
    return h + K.t(250, 206, `${s} g de sal`, 's tg');
  };

  xpCambia('icf-cn-gases-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en **100 g** de agua caben **36 g** de sal. Tienes **250 g** de agua: sube la sal de la balanza hasta dejar el vaso justo **saturado**.', {
      dib: salero, v: { s: 0 }, metas: { s: 90 }, alto: 212,
      manijas: [{ k: 's', min: 0, max: 120, paso: 6, cara: 'v', en: v => [250, 170 - v.s * 1.2], de: (x, y) => (170 - y) / 1.2 }],
      lee: v => `$\\dfrac{${Math.round(v.s)}}{250} = \\dfrac{${Math.round(v.s * 40) / 100}}{100}$ · sal por cada 100 g de agua`,
      dice: () => 'Lo que cabe crece con el agua: ¿cuántas veces 100 g hay en 250 g?',
    }, '250 g son 2.5 veces 100 g: caben $2.5 \\cdot 36 = 90$ g. La concentración dice cuánto soluto hay por cada cantidad.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('cts-riesgo', 'Contar **por cada 100**, como el % en masa, deja comparar grupos distintos. B tiene **150** personas: sube sus **casos** hasta igualar el riesgo de A. Va en Salud y tecnología.',
      { v: { n2: 150, c2: 0 }, mueve: ['c2'], hasta: c => c.igual, sol: { c2: 36 } },
      'A: $12 \\div 50 \\cdot 100 = 24$ por cada 100. B igual: $24 \\cdot 1.5 = 36$ casos de 150.'), prepara: 'icf-cn-cts-1' },
  });
}
;
//#archivo js/explora-cn-herencia.js
// Ciencias del Preicfes, mundo herencia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // herencia-1: el gen como tramo de ADN que se copia (celula-3), y la mitad que llevan los gametos (herencia-2).
  xpCambia('icf-cn-herencia-1', {
    '^': { ...simDib('celula-gen', 'Ya sabes que un **gen** es ADN que se copia en ARN; un **alelo** es una versión del gen con alguna letra distinta. Un alelo dice **G A T**: arma su ARN.',
      { v: { adn: 0, d: 1, r1: 0, r2: 0, r3: 0 }, mueve: ['r1', 'r2', 'r3'], hasta: c => c.bien === 3, sol: { r1: 1, r2: 0, r3: 2 } },
      'G da C, A da U y T da A: CUA, leucina. Otro alelo, con otra letra, puede dar otra proteína y otro rasgo.'), conecta: 'icf-cn-celula-3' },
    '$': { ...simDib('herencia-divide', 'Cada progenitor da **un** alelo de cada par: sus gametos llevan la **mitad**. Avanza la **etapa** de una célula de **8** cromosomas hasta tener gametos. Es la lección que sigue.',
      { v: { n: 8, e: 0 }, mueve: ['e'], hasta: c => c.mei.cel === 4, sol: { e: 3 } },
      'La meiosis deja 4 gametos de $8 \\div 2 = 4$: uno de cada par. Al unirse dos gametos se vuelve a 8.'), prepara: 'icf-cn-herencia-2' },
  });

  // herencia-2: el cuadro de Punnett (herencia-1) y la variación que luego escoge el ambiente (herencia-3).
  xpCambia('icf-cn-herencia-2', {
    '^': { ...simDib('punnett', 'Ya sabes que cada hijo recibe **un** alelo de cada progenitor. El progenitor 2 es **aa**: cambia el **progenitor 1** hasta que **todos** los hijos salgan **Aa**.',
      { v: { a: 1, b: 2 }, mueve: ['a'], hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0 } },
      'Con AA × aa uno solo da A y el otro solo a: los 4 hijos son Aa. La reproducción sexual junta una mitad de cada uno.'), conecta: 'icf-cn-herencia-1' },
    '$': { ...simDib('herencia-poblacion', 'Los hijos salen **distintos** y el ambiente escoge. En pasto **seco** y con aves, avanza las **generaciones** hasta que los **pardos** sean la **mitad**. Lo verás en Selección natural.',
      { v: { f: 1, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par === 10, sol: { g: 2 } },
      'En pasto seco los pardos se esconden y dejan más crías: de 4 a 10 de 20. Sin variación no habría qué escoger.'), prepara: 'icf-cn-herencia-3' },
  });

  // herencia-3: el depredador que decide quién sobrevive (ecosistemas-3) y la resistencia a los antibióticos (cts-1).
  xpCambia('icf-cn-herencia-3', {
    '^': { ...simDib('ecosistemas-presa', 'Ya sabes que un **depredador** controla a su presa. Llegaron **4** gavilanes: mueve el **año** hasta el momento en que quedan **menos ratones**.',
      { v: { d: 4, a: 0 }, mueve: ['a'], hasta: c => c.n === Math.min(...c.N), sol: { a: 10 } },
      'En el año 10 quedan 22 ratones. Los que se libran dejan las crías: así el depredador escoge qué rasgos siguen.'), conecta: 'icf-cn-ecosistemas-3' },
    '$': { ...simDib('cts-resiste', 'Un antibiótico escoge como las aves. Úsalo varias **veces** hasta que las **resistentes** sean **más de la mitad** de la colonia. Lo usarás en Salud y tecnología.',
      { v: { n: 0 }, mueve: ['n'], hasta: c => c.k > 50, sol: { n: 2 } },
      'Cada uso mata 9 de cada 10 sensibles y ninguna resistente: con dos usos ya son 67 de 100.'), prepara: 'icf-cn-cts-1' },
  });
}
;
//#archivo js/explora-cn-ondas.js
// Ciencias del Preicfes, mundo ondas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // ───────────────────────────────────────────── ondas-1: la rapidez de «Posición, velocidad y aceleración» (movimiento-1)
  // Una regla de 0 a 600 m: a la izquierda cae el rayo y el frente del trueno se arrastra.
  const X = d => 20 + d * 0.5;
  const regla = (v, K) => {
    const d = Math.round(v.d);
    let s = K.l(X(0), 120, X(600), 120, 'lm');
    for (let m = 0; m <= 600; m += 100) s += K.l(X(m), 114, X(m), 126, 'lm') + K.t(X(m), 144, m, 's tm');
    s += K.t(X(600), 162, 'metros', 's tm', 'end') + K.c(X(0), 84, 7, 'fG') + K.t(X(0) + 14, 70, 'rayo', 's tm', 'start');
    for (let r = 14; r <= Math.max(14, d * 0.5); r += 22) s += K.arc(X(0), 84, r, -15, 15, 'la');
    s += K.l(X(d), 52, X(d), 120, 'la gr') + K.t(X(d), 46, 'en 1 s', 's ta');
    return s + K.t(170, 186, 'el trueno recorre 1 020 m en 3 s', 's tm');
  };

  xpCambia('icf-cn-ondas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la **rapidez** es distancia entre tiempo. El trueno recorre **1 020 m** en **3 s**. Arrastra el frente del sonido hasta donde llega en **1 s**.', {
      dib: regla, v: { d: 0 }, metas: { d: 340 }, alto: 196,
      manijas: [{ k: 'd', min: 0, max: 600, paso: 20, cara: 'h', en: v => [X(v.d), 86], de: x => (x - 20) / 0.5 }],
      lee: v => `$${Math.round(v.d)} \\cdot 3 = ${Math.round(v.d) * 3}\\ \\text{m}$`,
      dice: () => 'Lo de un segundo, tres veces, tiene que dar lo de tres segundos.',
    }, 'Rapidez: $1020 \\div 3 = 340$ m/s. En una onda, esa rapidez es longitud de onda por frecuencia.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...simDib('rayo', 'En la lección que sigue: lo que rebota sale con el **mismo ángulo** con que llega, medido desde la **normal**. Haz que el rayo que rebota forme **50°** con la **superficie**.',
      { v: { i: 30, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La normal es perpendicular a la superficie: $90 - 50 = 40°$ desde la normal, y llega con esos mismos 40°.'), prepara: 'icf-cn-ondas-2' },
  });

  // ondas-2: λ = 340 ÷ f (ondas-1) y la luz como onda electromagnética que nace de campos que cambian (electrico-2).
  xpCambia('icf-cn-ondas-2', {
    '^': { ...simDib('ondas-sonido', 'Ya sabes que en el aire la longitud de onda es **340 ÷ frecuencia**. Pon el parlante en la frecuencia cuya longitud de onda mide **0.5 m**.',
      { v: { f: 340, A: 2 }, mueve: ['f'], hasta: c => Math.abs(c.lam - 0.5) < 1e-9, sol: { f: 680 } },
      '$340 \\div 680 = 0.5$ m. En otro material cambia la rapidez y con ella λ; la frecuencia la pone la fuente.'), conecta: 'icf-cn-ondas-1' },
    '$': { ...simDib('electrico-induce', 'La luz es una onda **electromagnética**: nace de campos que cambian. Mueve el imán de fuerza **2** hasta que el brillo llegue a **6**: es la inducción de Cargas e imanes.',
      { v: { vel: 0, im: 2 }, mueve: ['vel'], hasta: c => c.luz === 6, sol: { vel: 3 } },
      'Rapidez por fuerza: $3 \\cdot 2 = 6$. Un campo magnético que cambia mueve cargas; cargas que vibran hacen luz.'), prepara: 'icf-cn-electrico-2' },
  });
}
;
//#archivo js/explora-cn-electrico.js
// Ciencias del Preicfes, mundo electrico: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // electrico-1: el probador de «Tipos de enlace» (atomo-2) y la potencia que luego se cuenta en kWh (cts-2).
  xpCambia('icf-cn-electrico-1', {
    '^': { ...simDib('probador', 'Ya sabes que conduce lo que tiene cargas **libres**. Un cable debe conducir estando **sólido**: cambia la **muestra** hasta dar con el material para hacer cables.',
      { v: { m: 0 }, mueve: ['m'], hasta: c => c.i === 3, sol: { m: 3 } },
      'En el cobre los electrones andan sueltos aun en el sólido: con una pila todos avanzan, y eso es la corriente.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...simDib('circuito', 'La **potencia** es la energía que gasta un aparato cada segundo. Con **6 Ω**, sube el **voltaje** hasta gastar **24 W**: con vatios y horas contarás kWh en Recursos y ambiente.',
      { v: { V: 6, R: 6 }, mueve: ['V'], hasta: c => Math.abs(c.P - 24) < 1e-9, sol: { V: 12 } },
      'Con 12 V pasan $12 \\div 6 = 2$ A y $12 \\cdot 2 = 24$ W. Encendido 10 horas gasta 0.24 kWh.'), prepara: 'icf-cn-cts-2' },
  });

  // electrico-2: la carga del átomo (atomo-1) y la electricidad de los generadores y su CO₂ (cts-2).
  xpCambia('icf-cn-electrico-2', {
    '^': { ...simDib('atomo-ion', 'Ya sabes que la carga de un átomo es **protones menos electrones**. Este sodio tiene **11** protones y es neutro: cambia sus **electrones** hasta dejarlo con carga **1+**.',
      { v: { p: 11, e: 11 }, mueve: ['e'], hasta: (c, v) => Math.round(v.p) === 11 && Math.round(v.e) === 10, sol: { e: 10 } },
      '$11 - 10 = 1+$: le falta un electrón. Cargar algo es quitar o poner electrones; las cargas distintas se atraen.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simDib('cts-casa', 'Los generadores giran imanes en bobinas; a carbón, cada kWh suelta **1 kg** de CO₂. Sube la **ducha** hasta que la casa suelte **60 kg** al mes. Lo verás en Recursos y ambiente.',
      { v: { d: 0, t: 2, b: 6 }, mueve: ['d'], hasta: c => Math.abs(c.mes - 60) < 1e-9, sol: { d: 30 } },
      'La ducha gasta 1.5 kWh al mes por minuto diario: $1.5 \\cdot 30 + 6 + 9 = 60$ kWh, 60 kg de CO₂.'), prepara: 'icf-cn-cts-2' },
  });
}
;
//#archivo js/explora-cn-cts.js
// Ciencias del Preicfes, mundo cts: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // cts-1: la selección natural (herencia-3) y la muestra al azar de «Decisiones con evidencia» (cts-3).
  xpCambia('icf-cn-cts-1', {
    '^': { ...simDib('herencia-poblacion', 'Ya sabes que el ambiente escoge qué variantes sobreviven. En pasto **verde** y con aves, avanza las **generaciones** hasta que queden **menos de 2** pardos.',
      { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par < 2, sol: { g: 2 } },
      'Sobre el verde las aves ven a los pardos: de 4 queda 1. Con un antibiótico, quedan las bacterias que lo resisten.'), conecta: 'icf-cn-herencia-3' },
    '$': { ...simDib('cts-muestra', 'Para saber si algo funciona se mira una **muestra** bien escogida. Preguntas a **30**: cambia **cómo se escogen** hasta que se parezca al pueblo. Va en Decisiones con evidencia.',
      { v: { n: 30, m: 0 }, mueve: ['m'], hasta: c => c.m === 1 && c.err <= 5, sol: { m: 1 } },
      'En la fila del gimnasio sale 80 %; al azar, 40 %, como el pueblo. Un ensayo reparte el remedio al azar.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-2: el ciclo del carbono (ecosistemas-2) e ir juntos no es causar (cts-3).
  xpCambia('icf-cn-cts-2', {
    '^': { ...simDib('ecosistemas-carbono', 'Ya sabes que el carbono gira entre aire, seres vivos y suelo. Quemar carbón suma CO₂ al aire: lleva el **carbono** del aire al único **lugar** que lo saca de ahí.',
      { v: { l: 0 }, mueve: ['l'], hasta: (c, v) => Math.round(v.l) === 1, sol: { l: 1 } },
      'Solo la fotosíntesis saca CO₂ del aire: bosques y cultivos compensan parte de lo que sueltan los combustibles.'), conecta: 'icf-cn-ecosistemas-2' },
    '$': { ...simDib('cts-juntos', 'Dos datos que suben juntos parecen causa y efecto. Helados y quemaduras suben con el sol: **prohíbe** los helados y mira las **quemaduras**. Va en Decisiones con evidencia.',
      { v: { s: 8, p: 1 }, mueve: ['p'], hasta: (c, v) => Math.round(v.p) === 0, sol: { p: 0 } },
      'Las quemaduras siguen en $3 \\cdot 8 = 24$: el helado no las causaba. Las causa el sol, que mueve a los dos.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-3: el riesgo «por cada 100» de Salud y tecnología (cts-1). Es la última lección de la ruta: no prepara nada.
  xpCambia('icf-cn-cts-3', {
    '^': { ...simDib('cts-riesgo', 'Ya sabes comparar riesgos **por cada 100**. El grupo B tiene **200** personas: sube sus **casos** hasta que su riesgo sea la **mitad** del de A.',
      { v: { n2: 200, c2: 0 }, mueve: ['c2'], hasta: c => Math.abs(c.r2 - c.r1 / 2) < 1e-9, sol: { c2: 24 } },
      'A: $12 \\div 50 \\cdot 100 = 24$; la mitad, 12 por cada 100: en 200 personas, 24 casos.'), conecta: 'icf-cn-cts-1' },
  });
}
