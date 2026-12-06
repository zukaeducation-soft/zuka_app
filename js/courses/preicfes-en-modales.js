// Preicfes · Inglés · mundo base «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): lo que los textos usan y ningún
// capítulo enseñaba, después de «El Verbo Paso a Paso» y antes de «Avisos y Vocabulario». Consejo y obligación (should, have to,
// don't have to, mustn't); condición y resultado (if, will, might); y la voz pasiva (is made, was sold, will be opened).
// Desde la spec 2026-12-05-ingles-idiomas cada lección tiene doce ejercicios cortos de idioma con su vocabulario repetido, dos
// para el gimnasio y la pregunta A–D de la práctica. Instrucciones, pistas y explicaciones en español; las frases, en inglés
// sencillo. La evaluación usa otro texto.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg, guion } = ICF;
  // Ejercicios de idioma (js/games/idioma-kit.js), con los enunciados fijos de cada tipo.
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? 'Escucha y arma lo que oíste' : 'Traduce esta frase',
    { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const imagen = (palabra, opciones, answer, explain, hint) => x('en-imagen', `¿Cuál es «${palabra}»?`, { palabra, opciones, answer }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const dialogo = (d, explain, hint) => x('en-dialogo', '¿Qué respondes?', d, explain, hint);
  const lee = (q, d, explain, hint) => x('en-lee', q, d, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // ------------------------------------------------------------------------------------------------------ 1 · should and have to
  // Situación: Valentina entra a un club deportivo; reglas de la piscina y consejos del entrenador.
  const l1 = leccion('icf-en-modales-1', 'Should and have to', guion(
    ['Tener que', '**Have to** (con he, she, it: **has to**) es «tener que»: una obligación.'],
    ['No hace falta', '**Don\'t have to** y **doesn\'t have to** quieren decir que no es necesario.'],
    ['Prohibido', '**Mustn\'t** quiere decir que está prohibido.'],
    ['Un consejo', '**Should** es «deberías»: conviene hacerlo; **shouldn\'t**, no conviene.']), [
    imagen('swim', ['run', 'swim', 'ball', 'bike'], 1,
      '«Swim» es nadar: lo que se hace en la piscina del club.', 'Piensa en lo que se hace dentro del agua de una piscina.'),
    parejas([['have to', 'tener que'], ["don't have to", 'no hace falta'], ["mustn't", 'está prohibido'], ['should', 'deberías'], ['towel', 'toalla'], ['pool', 'piscina']],
      '«Have to» obliga, «don\'t have to» libera, «mustn\'t» prohíbe y «should» aconseja. «Towel» es toalla y «pool», piscina.', 'Fíjate en las negaciones: una prohíbe y la otra solo dice que no es necesario.'),
    arma('es-en', 'Tienes que mostrar tu carné.', 'You have to show your card.', ['has', 'showing', 'in'],
      'Con «you» la obligación es «have to», y después va el verbo sin cambios: «have to show».', 'Con «you» la forma de «tener que» no lleva -s; después va la acción tal cual.'),
    hueco('Completa la frase', ['Every member [[has to]] show a card.', 'You [[have to]] take a shower before you swim.'], ['having to', 'is to'], 'Cada socio tiene que mostrar un carné. Tienes que ducharte antes de nadar.',
      '«Every member» es una persona: «has to». Con «you», «have to».', 'Cuenta de quién se habla en cada línea: una sola persona cambia la forma.'),
    arma('escucha', null, "New members don't have to pay.", ["doesn't", 'has', 'pays'],
      '«Don\'t have to» quiere decir que no hace falta: los socios nuevos no tienen que pagar.', 'Escucha la negación: va con varias personas y después viene «tener que».'),
    arma('en-es', "You mustn't run near the pool.", 'No puedes correr cerca de la piscina.', ['está', 'prohibido', 'lejos'],
      '«Mustn\'t» prohíbe: no puedes, está prohibido. «Near» es cerca de.', '«Mustn\'t» no es «no hace falta»: es más fuerte.', ['Está prohibido correr cerca de la piscina.']),
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'BLUE CLUB · POOL RULES',
      t: "Every member has to show a card at the door.\nYou have to take a shower before you swim.\nYou mustn't run near the pool.\nYou don't have to bring a towel: the club gives you one." },
      q: '¿Cuál de estas cosas NO es obligatoria?', opciones: ['Traer una toalla', 'Mostrar el carné', 'Ducharse antes de nadar', 'Caminar cerca de la piscina'], answer: 0,
      porque: { 1: 'El aviso dice que cada socio tiene que hacerlo.', 2: 'Esa va con «have to»: es obligatoria.', 3: 'Correr está prohibido, así que hay que caminar.' } },
      '«You don\'t have to bring a towel»: no hace falta traerla, porque el club la presta.', 'Busca la regla que dice que algo no es necesario y por qué.'),
    dialogo({ lugar: 'En la cafetería del club', turnos: [['Julián', "I'm really thirsty after the class."]],
      opciones: ['You should drink some water.', "You shouldn't drink water.", 'You should to drink some water.', "You mustn't drink water."], answer: 0,
      porque: { 1: 'Ese consejo no le ayuda a quien tiene sed.', 2: 'Después de «should» el verbo va sin «to».', 3: 'Tomar agua no está prohibido.' } },
      'Para aconsejar se usa «should» y el verbo va sin «to»: «You should drink».', 'Piensa qué le conviene a alguien con sed y cómo se aconseja sin ordenar.'),
    arma('es-en', 'No deberías nadar si tienes fiebre.', "You shouldn't swim if you have a fever.", ['should', 'has', 'to'],
      '«Shouldn\'t» aconseja no hacer algo; después va el verbo sin «to»: «shouldn\'t swim».', 'Es un consejo negativo: busca la forma que lleva la negación pegada.'),
    arma('escucha', null, 'Do I have to bring a towel?', ['Does', 'has', 'bringing'],
      'Con «I» la pregunta empieza con «Do» y sigue «have to» más el verbo: «Do I have to bring…?».', 'Escucha la palabra que abre la pregunta: con «I» no lleva -s.'),
    hueco('Completa la conversación', ['— [[Does]] your brother have to pay to use the café?', "— No, he [[doesn't]]. Everybody can use it."], ['Do', "don't", 'Has'], '—¿Tu hermano tiene que pagar para usar la cafetería? —No. Todos la pueden usar.',
      'Con una sola persona se pregunta «Does … have to…?» y se responde «No, he doesn\'t».', 'El hermano es uno solo: la palabra que ayuda a preguntar y la respuesta corta tienen que ir con él.'),
    habla('You should drink water often.', 'Deberías tomar agua seguido.',
      '«Should» da un consejo y el verbo va justo después, sin «to».', 'Escúchala despacio; fíjate en que «should» no lleva «to» después.'),
    // gimnasio
    hueco('Completa el aviso', ['MUST DO: you [[have to]] wear a cap.', "NOT ALLOWED: you [[mustn't]] run.", "NOT NECESSARY: you [[don't have to]] bring a towel.", 'ADVICE: you [[should]] rest when you are tired.'], ['has to', 'must to'], 'Obligatorio: usar gorro. Prohibido: correr. No hace falta: traer toalla. Consejo: descansar si estás cansado.',
      'Obligación: have to; prohibición: mustn\'t; no hace falta: don\'t have to; consejo: should.', 'Cada rótulo en mayúsculas dice qué fuerza tiene la regla de su línea.'),
    dialogo({ lugar: 'En la entrada del club', yo: 'Tú (entrenador)', turnos: [['Valentina', 'Do I have to wear sandals at the pool?'], ['Tú (entrenador)', 'Yes, you do. The floor is wet.'], ['Valentina', 'And does my brother have to be a member to use the café?']],
      opciones: ["No, he doesn't. Everybody can use it.", "No, he don't. Everybody can use it.", "No, he mustn't. Everybody can use it.", 'Yes, he has. Everybody can use it.'], answer: 0,
      porque: { 1: 'Con «he» se niega de otra forma.', 2: 'No es una prohibición: todos pueden usarla.', 3: 'La pregunta se hizo con «does».' } },
      'A «Does he have to…?» se responde «No, he doesn\'t»: no hace falta ser socio para la cafetería.', 'La respuesta corta repite la palabra que ayuda en la pregunta, y la segunda frase dice que todos pueden.'),
    opc('Un aviso en un hospital dice: «Visitors ___ smoke in this building.» ¿Qué palabra va?', ["mustn't", "don't have to", 'should', 'have to'], 0,
      'En un hospital fumar está prohibido: «mustn\'t smoke».', 'Piensa si fumar en un hospital es obligatorio, opcional, recomendable o prohibido.'),
  ]);
  Object.assign(l1, { palabras: ['have to', 'has to', "don't have to", "mustn't", 'should', 'pool', 'towel'] });

  // ------------------------------------------------------------------------------------------------------------- 2 · if and will
  // Situación: la carta de la profesora sobre el paseo al lago, y lo que puede pasar ese día.
  const l2 = leccion('icf-en-modales-2', 'If and will', guion(
    ['La condición', '**If** es «si»: lo que tiene que pasar primero. En las oraciones con will, va con el verbo en presente.'],
    ['El resultado', '**Will** habla de lo que pasará; **won\'t** es «will not», no pasará.'],
    ['Quizá', '**Might** quiere decir que algo puede pasar, pero no es seguro.'],
    ['El orden', 'Puede ir primero el «if» o primero el resultado. La coma va cuando «if» abre.']), [
    imagen('rain', ['sun', 'rain', 'snow', 'wind'], 1,
      '«Rain» es lluvia: el agua que cae de las nubes.', 'Piensa en el agua que cae del cielo en un día gris.'),
    parejas([['if', 'si'], ['will', 'va a (futuro)'], ["won't", 'no va a'], ['might', 'quizá'], ['jacket', 'chaqueta'], ['sunny', 'soleado']],
      '«If» pone la condición, «will» y «won\'t» dicen lo que pasará o no, y «might», lo que quizá pase.', 'Separa primero las palabras de futuro: una asegura, otra niega y otra duda.'),
    arma('es-en', 'Si llueve, visitaremos el museo.', 'If it rains, we will visit the museum.', ['rain', 'visited', 'are'],
      'Después de «if» va el presente («it rains») y el resultado lleva «will» más el verbo normal.', 'En la parte de la condición el verbo va en presente; en la otra, la palabra del futuro.', ['We will visit the museum if it rains.']),
    hueco('Completa la frase', ['If the weather [[is]] sunny, we [[will]] swim in the lake.'], ['will be', 'are', 'swims'], 'Si hace sol, nadaremos en el lago.',
      'Tras «if» va el presente, «is»; el resultado lleva «will» y el verbo sin cambios.', 'En la mitad del «if» no va futuro; en la otra mitad, sí.'),
    arma('escucha', null, "If you arrive late, the bus won't wait.", ['will', 'arrives', "don't"],
      '«Won\'t» es «will not»: si llegas tarde, el bus no esperará.', 'Escucha la condición y fíjate si el resultado pasará o no.'),
    arma('en-es', 'We might see turtles.', 'Quizá veamos tortugas.', ['puede', 'que', 'vemos'],
      '«Might» deja algo en duda: quizá pase, quizá no.', '«Might» no asegura nada: en español empieza con una palabra de duda.', ['Puede que veamos tortugas.']),
    hueco('Completa la frase', ['It is windy, so it [[might]] be cold. Bring a [[jacket]]!'], ['umbrella', 'be', 'is'], 'Hace viento, así que quizá haga frío. ¡Trae una chaqueta!',
      '«Might be» dice que quizá haga frío; con «a» delante va una palabra que empieza con consonante: «a jacket».', 'Después de «it» falta la palabra de la duda; y mira el artículo antes del último hueco.'),
    lee('Lee la nota y responde', { texto: { tipo: 'nota', titulo: 'Trip to Blue Lake',
      t: "Dear students,\nOn Friday we will visit Blue Lake. The bus will leave at seven. If you arrive after seven, the bus won't wait. If it is sunny, we will swim in the lake. If it rains, we will visit the small museum. It might be cold in the afternoon, so bring a jacket.\nMrs. Pardo" },
      q: '¿Qué harán si llueve?', opciones: ['Visitarán el museo', 'Nadarán en el lago', 'Volverán al colegio', 'Esperarán en el bus'], answer: 0,
      porque: { 1: 'Eso harán si hace sol.', 2: 'La nota no dice eso.', 3: 'El bus solo aparece en la salida.' } },
      '«If it rains, we will visit the small museum»: con lluvia, el plan es el museo.', 'Busca la oración que empieza con la condición de la lluvia y lee su final.'),
    dialogo({ lugar: 'En casa, el jueves', turnos: [['Mamá', 'Will you swim in the lake on Friday?']],
      opciones: ["Maybe. If it's sunny, we will swim.", "Yes, if it will be sunny.", "Maybe. If it's sunny, we swim will.", 'I might to swim.'], answer: 0,
      porque: { 1: 'Después de «if» no va «will».', 2: '«Will» va antes del verbo.', 3: 'Después de «might» el verbo va sin «to».' } },
      'La condición va en presente («it\'s sunny») y el resultado con «will» antes del verbo.', 'Revisa en cada opción qué va después de «if» y dónde queda la palabra del futuro.'),
    arma('es-en', 'Si no te apuras, vas a perder el bus.', "If you don't hurry, you will miss the bus.", ["won't", 'hurries', 'missed'],
      'La condición negativa va en presente con «don\'t»; el resultado, con «will» y el verbo normal.', 'Para negar la condición hace falta la palabra que ayuda del presente.', ["You will miss the bus if you don't hurry."]),
    arma('escucha', null, 'We might see many birds.', ['will', 'sees', 'much'],
      '«Might see» es quizá veamos; «many» va con cosas que se cuentan, como los pájaros.', 'Escucha la palabra de duda después de «we».'),
    habla('If it rains, I will stay home.', 'Si llueve, me quedaré en casa.',
      'Condición en presente («it rains») y resultado con «will».', 'Escúchala despacio y haz una pausa corta en la coma.'),
    // gimnasio
    hueco('Completa la frase', ['If you [[bring]] fruit, you [[won\'t]] be hungry later.'], ['will bring', 'brings', 'will'], 'Si traes fruta, no tendrás hambre después.',
      'Tras «if» va el presente sin -s con «you» («bring»); con fruta no habrá hambre: «won\'t».', 'Piensa qué pasa si llevas comida y qué forma va después de «if».'),
    dialogo({ lugar: 'En el bus, camino al lago', turnos: [['Profe', 'If it rains on Friday, what will we do?'], ['Tú', 'We will visit the museum.'], ['Profe', 'Good! And if we are quiet near the lake?']],
      opciones: ['We might see many birds.', 'We might to see many birds.', 'We might saw many birds.', 'We mights see many birds.'], answer: 0,
      porque: { 1: 'Después de esa palabra no va «to».', 2: 'Después de esa palabra el verbo va normal.', 3: 'Esa palabra nunca cambia.' } },
      '«Might» nunca cambia y lleva el verbo normal después: «might see».', 'Todas dicen lo mismo: busca la que arma bien la palabra de duda con el verbo.'),
    opc('Completa: «If it ___ tomorrow, we will stay at home.»', ['will rain', 'rains', 'rain', 'raining'], 1,
      'Después de «if» va el presente; «it» pide -s: «rains».', 'La palabra «if» pide presente, y «it» es una sola cosa.'),
  ]);
  Object.assign(l2, { palabras: ['if', 'will', "won't", 'might', 'rain', 'sunny', 'jacket', 'bus'] });

  // -------------------------------------------------------------------------------------------------------------- 3 · it is made
  // Situación: una visita escolar a una fábrica de chocolate.
  const l3 = leccion('icf-en-modales-3', 'It is made', guion(
    ['La pasiva', 'La **pasiva** cuenta lo que le pasa a algo: «The window is washed», lavan la ventana.'],
    ['La receta', '**Is** o **are** + la forma del participio: **made**, **sold**, **washed**.'],
    ['Quién', '**By** puede decir quién lo hace; muchas veces no se dice.'],
    ['Cuándo', '**Was / were** hablan del pasado y **will be**, del futuro.']), [
    imagen('milk', ['milk', 'water', 'juice', 'coffee'], 0,
      '«Milk» es leche: en la fábrica se le agrega al chocolate con el azúcar.', 'Piensa en la bebida blanca que da la vaca.'),
    parejas([['made', 'hecho'], ['sold', 'vendido'], ['grown', 'cultivado'], ['given', 'dado'], ['beans', 'granos'], ['factory', 'fábrica']],
      'Made, sold, grown y given son participios: la forma que va después de «is» o «are» en la pasiva.', 'Empieza por «factory» y «beans»; luego piensa qué se le hace a una cosa: hacerla, venderla, cultivarla, darla.'),
    arma('es-en', 'El chocolate se hace en una fábrica.', 'Chocolate is made in a factory.', ['makes', 'are', 'by'],
      '«Se hace» se dice con la pasiva: «is made». El chocolate es una cosa: «is».', 'En inglés, «se hace» lleva una forma de «to be» y el participio.'),
    hueco('Completa la frase', ['Cocoa [[is]] grown on farms, and the beans [[are]] dried in the sun.'], ['be', 'am', 'been'], 'El cacao se cultiva en fincas, y los granos se secan al sol.',
      'Una cosa («cocoa») va con «is»; varias («the beans») van con «are».', 'Cuenta en cada mitad si es una cosa o varias.'),
    arma('escucha', null, 'The bars are wrapped by hand.', ['is', 'wraps', 'for'],
      '«Are wrapped» es pasiva: las barras se envuelven. «By hand» es a mano: dice cómo.', 'Escucha cuántas barras son y la forma de «to be» que va con ellas.'),
    arma('en-es', 'The beans are roasted in a big oven.', 'Los granos se tuestan en un horno grande.', ['son', 'tostados', 'pequeño'],
      '«Are roasted» es pasiva: a los granos se les hace algo, los tuestan.', 'En español la pasiva suele decirse con «se»: piensa qué se les hace a los granos.', ['Los granos son tostados en un horno grande.']),
    lee('Lee el texto y responde', { texto: { tipo: 'texto', titulo: 'How chocolate is made',
      t: "First, cocoa is grown on farms near the river. The beans are taken out of the pods and dried in the sun.\nIn the factory, the beans are roasted in a big oven. Next, the shells are removed by a machine. Then sugar and milk are added, and the chocolate is poured into moulds. Finally, the bars are wrapped by hand.\nLast year, thirty thousand bars were sold. Next month, a new shop will be opened next to the factory." },
      q: '¿Qué pasa justo después de tostar los granos?', opciones: ['Una máquina les quita la cáscara', 'Se les agrega azúcar y leche', 'Se secan al sol', 'Se envuelven a mano'], answer: 0,
      porque: { 1: 'Eso viene un paso más tarde.', 2: 'Eso pasa antes, todavía en la finca.', 3: 'Es el último paso.' } },
      'Después de «roasted» viene «Next, the shells are removed by a machine»: una máquina les quita la cáscara.', 'Busca la oración de tostar y mira la que empieza con «Next».'),
    hueco('Completa la frase', ['Last year thirty thousand bars [[were]] sold.', 'Next month a new shop [[will be]] opened.'], ['are', 'be', 'was'], 'El año pasado se vendieron treinta mil barras. El próximo mes se abrirá una tienda nueva.',
      'Pasado y varias cosas: «were sold». Futuro: «will be opened».', 'Mira las palabras de tiempo de cada línea y cuenta si es una cosa o varias.'),
    arma('es-en', 'Las fotos no se permiten adentro.', 'Photos are not allowed inside.', ["aren't", 'allow', 'is'],
      '«No se permiten» es pasiva negativa: «are not allowed». Las fotos son varias: «are».', 'Busca la forma de «to be» para varias cosas y el participio de «permitir».', ["Photos aren't allowed inside."]),
    dialogo({ lugar: 'En la fábrica de chocolate', yo: 'Tú (guía)', turnos: [['Mariana', 'Who made these chocolate bars?']],
      opciones: ['They were made by workers here.', 'They made by workers here.', 'They were make by workers here.', 'They was made by workers here.'], answer: 0,
      porque: { 1: 'Falta la forma de «to be».', 2: 'Después de «were» va el participio.', 3: '«They» pide la otra forma del pasado.' } },
      'La pasiva en pasado es «were» más el participio, y «by» dice quién: «They were made by workers».', 'Revisa que estén las dos piezas de la pasiva y que «to be» vaya con «they».'),
    arma('escucha', null, 'Hot chocolate was served to every student.', ['were', 'serves', 'by'],
      '«Was served» es pasiva en pasado: a cada estudiante le sirvieron chocolate caliente.', 'Escucha la forma de «to be» en pasado: el chocolate es una sola cosa.'),
    habla('Chocolate is made from cocoa beans.', 'El chocolate se hace con granos de cacao.',
      '«Is made from» dice de qué se hace algo.', 'Escúchala despacio y fíjate en las dos piezas de la pasiva.'),
    // gimnasio
    arma('es-en', 'El próximo mes se abrirá una tienda nueva.', 'A new shop will be opened next month.', ['was', 'opens', 'is'],
      'Futuro en pasiva: «will be» más el participio, «will be opened».', 'Es algo que todavía no pasa: la pasiva necesita tres piezas.', ['Next month a new shop will be opened.']),
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'FACTORY VISITS',
      t: "Visits are given every Saturday at 10 a.m.\nWhite hats are given to all visitors.\nPhotos are not allowed inside.\nChocolate is sold at the shop, not in the factory." },
      q: '¿Dónde se puede comprar chocolate?', opciones: ['En la tienda', 'Dentro de la fábrica', 'Con el guía de la visita', 'En la entrada, con los gorros'], answer: 0,
      porque: { 1: 'El aviso dice que ahí no se vende.', 2: 'El aviso no habla de que el guía venda.', 3: 'En la entrada se entregan gorros, no chocolate.' } },
      '«Chocolate is sold at the shop, not in the factory»: se vende en la tienda.', 'Busca la línea con el participio de «sell» y lee las dos partes que compara.'),
    opc('Completa: «The windows of our school ___ every Friday.»', ['clean', 'are cleaned', 'is cleaned', 'cleaning'], 1,
      'Las ventanas no limpian: las limpian. Pasiva en presente con varias cosas: «are cleaned».', 'Pregúntate si las ventanas hacen la acción o la reciben, y cuántas son.'),
  ]);
  Object.assign(l3, { palabras: ['made', 'sold', 'grown', 'by', 'will be', 'chocolate', 'factory', 'beans'] });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const BIBLIO = {
    id: 'icf-en-biblioteca', title: 'News from the new library',
    ficha: { autor: 'Mr. León, librarian', fuente: 'Town newsletter', fecha: 'November 2026' },
    paras: [
      'Hello, neighbours! The new town library will open on Monday. It is next to the park, and the walls were painted by students from our school.',
      'Library rules. You have to show your card to borrow a book. You mustn\'t eat inside. Children under ten have to come with an adult. The card is free, so you don\'t have to pay.',
      'Our advice: you should bring a bag for your books. You shouldn\'t leave them in the sun.',
      'If you return a book late, you will not borrow another one for a week. If the weather is bad on Monday, the party will be in the reading room. There might be music too, but we are not sure yet.',
      'Every Friday, stories are read to small children. Last year, five hundred books were given to us by families. Thank you!',
      'How can you get a card? Bring a photo to the desk. Your card will be ready in ten minutes. If you have a question, ask me. I am there every day.',
    ],
  };
  const Q = preg(BIBLIO, 'ingles');
  return mundo('icf-en-modales', 'Advice, Rules and If', 'ingles', [l1, l2, l3], [
    ['icf-en-modales-1', '«Have to» es tener que: una obligación.',
      Q('What do you have to do to borrow a book?', ['Pay at the desk', 'Show your card', 'Come with an adult', 'Bring a bag'], 1, 'El párrafo 2 dice «You have to show your card to borrow a book».', 'Busca la palabra «borrow» y lee qué obligación va con ella.')],
    ['icf-en-modales-1', '«Have to» obliga, «mustn\'t» prohíbe y «don\'t have to» libera.',
      hueco('Completa el aviso', ['At the museum you [[have to]] leave your bag at the door.', "You [[mustn't]] touch the paintings.", "You [[don't have to]] pay on Sundays: it is free."], ['has to', 'should to'],
        'En el museo tienes que dejar tu maleta en la puerta. No puedes tocar las pinturas. Los domingos no hace falta pagar: es gratis.',
        'Dejar la maleta es obligatorio: «have to». Tocar las pinturas está prohibido: «mustn\'t». Si es gratis, no hace falta pagar: «don\'t have to».', 'Piensa en cada línea si la regla obliga, prohíbe o solo dice que algo no es necesario.')],
    ['icf-en-modales-1', '«Should» aconseja y va sin «to».',
      dialogo({ lugar: 'En el pasillo del colegio', turnos: [['Daniela', "I have a big exam tomorrow and I'm very tired."]],
        opciones: ['You should go to bed early tonight.', 'You should to go to bed early tonight.', "You mustn't sleep tonight.", 'You has to go to bed early tonight.'], answer: 0,
        porque: { 1: 'Después de «should» el verbo va sin «to».', 2: 'Ese consejo no le ayuda a alguien cansado.', 3: 'Con «you» la forma de «tener que» no lleva -s.' } },
        'Para aconsejar se usa «should» con el verbo justo después, sin «to»: «You should go to bed early».', 'Piensa qué le conviene a alguien cansado y cómo se aconseja sin ordenar.')],
    ['icf-en-modales-2', 'La condición escoge qué resultado pasa.',
      Q('Where will the party be if the weather is bad?', ['In the reading room', 'In the park', 'At the school', 'At the desk'], 0, '«If the weather is bad on Monday, the party will be in the reading room».', 'Busca la palabra «weather» y lee el final de esa oración.')],
    ['icf-en-modales-2', 'Después de «if» va el presente; el resultado lleva «will».',
      arma('es-en', 'Si hace sol, iremos a la playa.', 'If it is sunny, we will go to the beach.', ['are', 'went', 'goes'],
        'La condición va en presente («it is sunny») y el resultado con «will» y el verbo normal: «we will go».', 'En la parte del «si» no va futuro; en la otra, la palabra del futuro va antes del verbo.',
        ['We will go to the beach if it is sunny.'])],
    ['icf-en-modales-2', '«Won\'t» es «will not»: no pasará.',
      lee('Lee la nota y responde', { texto: { tipo: 'nota', titulo: 'Football match',
        t: "Hi, team! Our match is on Saturday at nine. If it rains, we will play on Sunday. If you arrive late, you won't play in the first half. Bring water: it might be very hot.\nCoach Ríos" },
        q: 'El sábado no llueve, pero Juan llega tarde. ¿Qué pasará?', opciones: ['No jugará el primer tiempo', 'Jugarán el domingo', 'No habrá partido', 'Tendrá que traer agua para todos'], answer: 0,
        glosas: { match: 'partido', half: 'tiempo' },
        porque: { 1: 'El partido pasa al domingo solo si llueve.', 2: 'La nota no dice que se cancele.', 3: 'La nota pide traer agua, pero no para todos.' } },
        '«If you arrive late, you won\'t play in the first half»: quien llega tarde no juega el primer tiempo.', 'Busca la condición de llegar tarde y lee su resultado; la de la lluvia no aplica.')],
    ['icf-en-modales-3', 'En la pasiva, «by» presenta a quien hace la acción.',
      Q('Who painted the walls of the library?', ['The neighbours', 'The librarian', 'Students', 'Families'], 2, '«The walls were painted by students»: los pintaron estudiantes.', 'Busca la palabra «painted» y lee quién va después de «by».')],
    ['icf-en-modales-3', 'Pasiva: «is» + participio, como «is grown».',
      arma('escucha', null, 'Coffee is grown in the mountains.', ['grows', 'are', 'by'],
        '«Is grown» es pasiva: el café se cultiva. El café es una sola cosa: «is».', 'Escucha las dos piezas de la pasiva: una forma de «to be» y el participio.')],
    ['icf-en-modales-3', '«Was» para el pasado de la pasiva y «will be» para el futuro.',
      hueco('Completa la frase', ['This bridge [[was]] built in 1950.', 'Next year it [[will be]] painted green.'], ['were', 'is', 'be'],
        'Este puente se construyó en 1950. El próximo año lo pintarán de verde.',
        'Un puente en el pasado: «was built». El próximo año es futuro: «will be painted».', 'Mira la palabra de tiempo de cada línea y cuenta si se habla de una cosa o de varias.')],
  ]);
})());
