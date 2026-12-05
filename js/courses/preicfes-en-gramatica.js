// Preicfes · Inglés · mundo 3 «Gramática en Contexto» (spec 2026-11-25-preicfes-estructura): textos escritos para Zuka; se explica en español.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): doce cortos por lección, dos para el gimnasio y la A–D.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg, guion } = ICF;
  const TR = 'Traduce esta frase', OYE = 'Escucha y arma lo que oíste', CF = 'Completa la frase', CC = 'Completa la conversación';
  const LEE = { aviso: 'Lee el aviso y responde', mensaje: 'Lee el mensaje y responde', nota: 'Lee el mensaje y responde', texto: 'Lee el texto y responde' };
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? OYE : TR, { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const charla = (turnos, opciones, answer, explain, hint, mas = {}) => x('en-dialogo', '¿Qué respondes?', { ...mas, turnos, opciones, answer }, explain, hint);
  const lee = (texto, q, opciones, answer, explain, hint, mas = {}) => x('en-lee', LEE[texto.tipo], { texto, q, opciones, answer, ...mas }, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // ── 1 · Verbs and tenses: Valentina y su abuelo arreglan la bicicleta de 1971 ─────────────────────────────────────────
  const l1 = Object.assign(leccion('icf-en-gramatica-1', 'Verbs and tenses', guion(
    ['Pasado simple', 'Bought, rode, took: algo que terminó. Va con yesterday, last month, in 1971.'],
    ['Presente perfecto', 'Has been, have worked… since: empezó antes y sigue o importa hoy.'],
    ['Pasado continuo', 'Was looking: lo que estaba pasando cuando ocurrió otra cosa.'],
    ['Futuro', 'Will para promesas; am riding this afternoon para planes ya hechos.']), [
    parejas([['grandfather', 'abuelo'], ['bicycle', 'bicicleta'], ['garage', 'garaje'], ['river', 'río'], ['wheel', 'rueda'], ['brake', 'freno']],
      'Son las palabras de la historia: el abuelo guarda su bicicleta en el garaje y la monta hasta el río.', 'Escucha cada palabra en inglés; varias se parecen al español.'),
    arma('es-en', 'Mi abuelo compró una bicicleta en 1971.', 'My grandfather bought a bicycle in 1971.', ['buyed', 'buys', 'on'],
      '«Buy» es irregular: su pasado es «bought». Con un año se usa «in».', 'Con una fecha cerrada va el pasado simple; recuerda que ese verbo es irregular.'),
    arma('escucha', null, 'He rode it to the river yesterday.', ['ride', 'rided', 'tomorrow'],
      '«Rode» es el pasado irregular de «ride», y «yesterday» confirma que ya pasó.', 'Pon atención al verbo: suena distinto de su forma normal.'),
    hueco(CF, ['The bicycle has been in our garage [[for]] ten years, and nobody [[has]] used it.'], ['since', 'have', 'is'],
      'La bicicleta ha estado en el garaje durante diez años y nadie la ha usado.',
      '«For» va con una duración (ten years); «since», con el punto de partida. «Nobody» es singular: lleva «has».', 'Mira lo que viene después del primer hueco: ¿es una duración o una fecha?'),
    lee({ tipo: 'mensaje', titulo: 'Valentina', t: 'Grandpa! I found your old bicycle in the garage yesterday. It has been there since 2016. Can we repair it on Saturday? I will bring the tools.' },
      'Which action continues until now?', ['Valentina found the bicycle', 'The bicycle has been in the garage', 'They repaired it on Saturday', 'Grandpa bought new tools'], 1,
      '«Has been… since 2016» empezó en 2016 y sigue hoy; «found… yesterday» ya terminó.', 'Busca el verbo que va con «has» y la palabra «since».',
      { porque: { 0: 'Lo encontró ayer: eso ya terminó.', 2: 'Eso todavía no pasa: es un plan.', 3: 'El mensaje no dice que el abuelo comprara nada.' } }),
    hueco(CF, ['I [[was]] looking for a box when I [[found]] the bicycle.'], ['were', 'find', 'am'],
      'Estaba buscando una caja cuando encontré la bicicleta.',
      '«Was looking» cuenta lo que estaba pasando; «found» es lo que ocurrió de repente, en pasado simple.', 'Con «I» el pasado de «be» tiene una forma; la acción que interrumpe va en pasado.'),
    charla([['Abuelo', 'What are you doing this afternoon?']],
      ['I\'m riding the bicycle to the river.', 'I rode the bicycle to the river.', 'I have ridden the bicycle since 1971.', 'I was riding the bicycle at that moment.'], 0,
      'Para un plan ya decidido de hoy se usa el presente continuo: «I\'m riding… this afternoon».', 'La pregunta es por un plan de esta tarde: busca la forma que habla de algo que ya está decidido.',
      { lugar: 'En la casa, el sábado por la mañana', porque: { 1: 'Ese verbo está en pasado y la tarde aún no llega.', 2: 'Eso cuenta algo desde hace años, no un plan de hoy.', 3: 'Eso describe algo que estaba pasando antes.' } }),
    charla([['Abuelo', 'Will you help me repair the brakes tomorrow?']],
      ['Yes, I will. See you at nine.', 'Yes, I did. See you at nine.', 'Yes, I was. See you at nine.', 'Yes, I have. See you at nine.'], 0,
      'A una pregunta con «will» se responde con el mismo auxiliar: «Yes, I will».', 'Mira qué auxiliar usa la pregunta: la respuesta corta lo repite.',
      { lugar: 'En el garaje', porque: { 1: '«Did» responde preguntas en pasado.', 2: '«Was» responde preguntas con «were» o «was».', 3: '«Have» responde preguntas con «have».' } }),
    arma('en-es', 'Nobody has used the bicycle since 2016.', 'Nadie ha usado la bicicleta desde 2016.', ['usó', 'hace'],
      '«Has used» es «ha usado» y «since» es «desde»: la acción llega hasta hoy.', 'Busca en español la forma con «ha» que corresponde al auxiliar «has».'),
    hueco(CC, ['My grandfather was watching TV. I asked [[him]] about the bicycle.', 'He turned [[it]] off and smiled.'], ['he', 'them', 'she'],
      'Mi abuelo estaba viendo televisión. Le pregunté por la bicicleta. Él la apagó y sonrió.',
      'Después de un verbo va «him» (no «he»); lo que se apaga es una sola cosa, el televisor: «it».', 'Después de «asked» se usa la forma de objeto; para una sola cosa hay un pronombre corto.'),
    lee({ tipo: 'texto', titulo: 'The green bicycle', t: 'Yesterday we finished. I was going to paint it blue, but he looked so sad that I chose green. This afternoon I am riding it to the river for the first time. My grandfather is coming too, in my uncle\'s car.' },
      'Which sentence is FALSE?', ['The bicycle is green now.', 'They finished the bicycle yesterday.', 'Grandpa is riding the bicycle today.', 'Grandpa is going to the river by car.'], 2,
      'Quien monta la bicicleta es la nieta; el abuelo va en el carro del tío.', 'Lee con cuidado quién monta y quién va en carro esta tarde.'),
    habla('He was watching TV when I found the bicycle.', 'Él estaba viendo televisión cuando encontré la bicicleta.',
      'Dos tiempos en una oración: «was watching» estaba pasando y «found» lo interrumpió.', 'Escúchala primero y di despacio el verbo con «-ing».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'My grandfather\'s bicycle', t: 'My grandfather bought his bicycle in 1971. It was green, and it cost him three months of work. He rode it to the factory every morning. When he was seventy, he stopped riding because his knees hurt.\nFor ten years the bicycle has been in our garage, under an old blanket. Last month, while I was looking for a box, I found it. I asked my grandfather if I could repair it. He was watching television. He turned it off and smiled.' },
      'Why did the grandfather stop riding?', ['Because his knees hurt', 'Because the bicycle broke', 'Because he bought a car', 'Because it was green'], 0,
      '«He stopped riding because his knees hurt»: la razón va después de «because».', 'Busca la oración con «stopped» y lee lo que sigue.'),
    arma('es-en', 'Hemos trabajado en la bicicleta todos los sábados desde entonces.', 'We have worked on the bicycle every Saturday since then.', ['has', 'for', 'work'],
      '«Have worked… since then» empezó en un momento y sigue hasta hoy; con «we» el auxiliar es «have».', 'Empezó antes y sigue: usa el auxiliar que va con «we» y la palabra que marca el punto de partida.'),
    opc('Choose the correct option: "My grandfather ___ his bicycle in 1971."', ['will buy', 'bought', 'was buying', 'has bought'], 1,
      'Con un año ya cerrado (in 1971) va el pasado simple: «bought».', 'Mira la fecha: ¿la acción terminó o sigue?'),
  ]), { palabras: ['grandfather', 'bicycle', 'bought', 'rode', 'yesterday', 'since', 'has been', 'was watching', 'will', 'repair'] });

  // ── 2 · Small words that matter: una finca de café que recibe visitantes ──────────────────────────────────────────────
  const l2 = Object.assign(leccion('icf-en-gramatica-2', 'Small words that matter', guion(
    ['Preposiciones', 'In un mes o un lugar cerrado, on un día o una superficie, at una hora o un punto, from… to un tramo.'],
    ['Cantidades', 'Much con lo que no se cuenta; many y a few con lo que sí; a little con lo que no.'],
    ['Conectores', 'So trae el resultado; because, la causa; although, un obstáculo; but, un contraste.'],
    ['Somebody, anybody, nobody', 'Nobody ya niega; anybody va en preguntas y negaciones.']), [
    parejas([['farm', 'finca'], ['coffee', 'café'], ['bean', 'grano'], ['basket', 'canasta'], ['pick', 'recoger'], ['shade', 'sombra']],
      'Son las palabras de la finca: se recoge el café en canastas y las plantas necesitan sombra.', 'Escucha cada palabra y piensa en una finca cafetera.'),
    arma('escucha', null, 'They pick the coffee by hand.', ['picks', 'with', 'on'],
      '«By hand» es «a mano». Con «they» el verbo va sin -s: «pick».', 'Fíjate en quién hace la acción para saber si el verbo lleva -s.'),
    hueco(CF, ['The coffee tour starts [[at]] seven [[on]] Saturday, [[in]] April.'], ['to', 'for', 'during'],
      'El recorrido del café empieza a las siete el sábado, en abril.',
      '«At» va con una hora, «on» con un día y «in» con un mes.', 'Mira qué viene después de cada hueco: una hora, un día o un mes.'),
    lee({ tipo: 'aviso', titulo: 'LA ESPERANZA COFFEE FARM', t: 'Harvest: from September to December.\nTours every day at 8 a.m. The tour is for three hours.\nLearn how to pick the best fruits!\nPlease do not take photos during the harvest without asking.' },
      'How long is the tour?', ['Three hours', 'From September to December', 'Every day', 'At 8 a.m.'], 0,
      '«For» mide cuánto dura algo: «for three hours».', 'Busca la palabra «for»: dice cuánto dura algo.',
      { porque: { 1: 'Eso es cuándo hay cosecha, no cuánto dura el recorrido.', 2: 'Eso dice qué tan seguido hay recorridos.', 3: 'Eso es la hora en que empieza.' } }),
    arma('es-en', 'No hay mucho espacio en la casa.', 'There isn\'t much space in the house.', ['many', 'aren\'t', 'on'],
      '«Space» no se cuenta: va con «much». Es singular: «there isn\'t».', 'Pregúntate si esa palabra se puede contar con un número.'),
    hueco(CF, ['We have [[many]] visitors in December, but not [[much]] money in March.'], ['a little', 'few'],
      'Tenemos muchos visitantes en diciembre, pero no mucho dinero en marzo.',
      'Los visitantes se cuentan («many»); el dinero no se cuenta con un número («much»).', 'Prueba poner «two» delante de cada palabra: ¿suena bien?'),
    hueco(CC, ['It was raining, [[so]] we covered the beans.', 'I enjoyed the tour, [[although]] it was very hot.'], ['because', 'during', 'before'],
      'Estaba lloviendo, así que cubrimos los granos. Disfruté el recorrido, aunque hacía mucho calor.',
      '«So» trae el resultado (llovía → cubrimos); «although» une algo que no se esperaba (calor, pero lo disfruté).', 'Pregunta qué hace la segunda idea: ¿es un resultado o algo inesperado?'),
    charla([['Guía', 'Why do farmers put banana trees among the coffee plants?']],
      ['Because the plants need shade.', 'So the plants need shade.', 'Although the plants need shade.', 'During the plants need shade.'], 0,
      'A «why» se responde con la causa, y la causa la trae «because».', 'Una pregunta con «why» pide una razón: ¿qué palabra la introduce?',
      { lugar: 'En la finca, durante el recorrido', porque: { 1: '«So» trae un resultado, no una razón.', 2: '«Although» une algo inesperado, no una razón.', 3: '«During» va con un evento, como «during the tour».' } }),
    arma('en-es', 'The beans are wet, so we move them every few hours.', 'Los granos están mojados, así que los movemos cada pocas horas.', ['lo', 'porque', 'muchos'],
      '«Them» son los granos (plural): «los». «So» es «así que».', 'Fíjate en a qué se refiere «them» y cuántas cosas son.'),
    lee({ tipo: 'mensaje', titulo: 'Juliana', t: 'Hi Mateo! The farm is amazing. We picked coffee during the morning, but I filled only a little of my basket, because I picked some green fruits by mistake. Lunch was included, so I didn\'t spend much money!' },
      'Why did Juliana fill only a little of her basket?', ['She picked green fruits by mistake', 'She had no money', 'It rained all morning', 'She didn\'t like the farm'], 0,
      'La razón va después de «because»: recogió frutos verdes por error.', 'Busca la palabra que trae la causa y lee lo que sigue.'),
    charla([['Ana', 'Do we need to bring a lot of money for the tour?']],
      ['No, we don\'t. Lunch is included.', 'Yes, we need many money.', 'No, because it is during the harvest.', 'Yes, although lunch is included.'], 0,
      'A «Do we…?» se responde «No, we don\'t», y la razón es que el almuerzo está incluido.', 'Recuerda qué dice el mensaje de Juliana sobre el almuerzo y el dinero.',
      { lugar: 'Antes de salir para la finca', porque: { 1: 'El dinero no se cuenta: no va con «many».', 2: 'La cosecha no explica por qué no se necesita dinero.', 3: '«Although» no une bien un «sí» con algo que lo contradice.' } }),
    habla('The coffee farm is open from September to December.', 'La finca de café está abierta de septiembre a diciembre.',
      '«From… to» marca un tramo: desde un mes hasta otro.', 'Escúchala primero y marca bien «from» y «to».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'Where your coffee comes from', t: 'After the harvest, the beans are washed and dried in the sun for about ten days. Finally they are put into bags and sold. A farmer gets only a little of the money that you pay for a cup in a big city.\nThat is why some families have opened their farms to visitors. During the tour, you can walk between the plants and drink a cup at the end. The money from the tours helps them in the months without harvest.' },
      'Why have some families opened their farms to visitors?', ['Because farmers get little money for their coffee', 'Because they need more workers', 'Because visitors pick faster', 'Because there is no coffee'], 0,
      '«That is why» une el problema (el campesino gana poco) con la solución (los recorridos).', 'Lee lo que está justo antes de «That is why».'),
    hueco(CC, ['[[Although]] the work is hard, many visitors come [[during]] the harvest.', 'There isn\'t [[much]] space, [[so]] book before you come.'], ['because', 'many', 'for', 'in'],
      'Aunque el trabajo es duro, muchos visitantes vienen durante la cosecha. No hay mucho espacio, así que reserva antes de venir.',
      '«Although» une algo inesperado, «during» va con un evento, «much» con lo que no se cuenta y «so» trae el resultado.', 'Resuelve primero los huecos que conoces y deja para el final los conectores.'),
    opc('Complete: "Farmers put banana trees among the coffee plants ___ the plants need shade."', ['although', 'so', 'because', 'during'], 2,
      'Lo segundo explica lo primero: es una causa, y la causa la trae «because».', 'Pregunta qué hace la segunda parte: ¿explica, contrasta o resulta?'),
  ]), { palabras: ['farm', 'coffee', 'pick', 'at', 'on', 'during', 'many', 'much', 'because', 'although', 'so'] });

  // ── 3 · Comparing things: dos hermanas, Bogotá y Santa Marta ──────────────────────────────────────────────────────────
  const l3 = Object.assign(leccion('icf-en-gramatica-3', 'Comparing things', guion(
    ['Más que', 'Cortas: bigger than, colder than. Largas: more tired than.'],
    ['Menos o igual', 'As… as: tan como. Not as… as: no tan como.'],
    ['El más', 'The biggest, the most beautiful, the best, the worst.'],
    ['Irregulares', 'Good, better, the best. Bad, worse, the worst.']), [
    parejas([['hot', 'dib:hot'], ['cold', 'dib:cold'], ['cheap', 'barato'], ['expensive', 'caro'], ['near', 'cerca'], ['far', 'lejos']],
      'Son adjetivos opuestos: con ellos se comparan las dos ciudades.', 'Busca las parejas de opuestos: si una es «caliente», la otra es «frío».'),
    arma('escucha', null, 'Bogotá is bigger than Santa Marta.', ['more', 'that', 'big'],
      'Los adjetivos cortos comparan con -er: «bigger than». «Than» es «que».', 'Escucha cómo termina el adjetivo y qué palabra va antes de la segunda ciudad.'),
    arma('es-en', 'La comida es más barata en mi ciudad.', 'Food is cheaper in my city.', ['more', 'cheap', 'than'],
      '«Cheap» es corto: «más barata» es «cheaper», sin «more».', 'El adjetivo es corto: cambia su terminación en vez de añadir otra palabra.'),
    hueco(CF, ['My town is not [[as]] big [[as]] Bogotá.'], ['than', 'so', 'smaller'],
      'Mi pueblo no es tan grande como Bogotá.',
      '«Not as… as» es «no tan… como»: la misma palabra va antes y después del adjetivo.', 'Para decir «tan… como» se repite una palabra corta a los dos lados.'),
    lee({ tipo: 'mensaje', titulo: 'Dani', t: 'Hi Ana! The bus to Santa Marta is cheaper than the plane, but it isn\'t as fast and the seats are worse. It takes fifteen hours! I think I\'ll take the plane. Love, Dani' },
      'What does Dani say about the bus?', ['It is slower than the plane', 'It is more expensive than the plane', 'It is as fast as the plane', 'It is the best way to travel'], 0,
      '«It isn\'t as fast» es lo mismo que «it is slower»: no tan rápido = más lento.', 'Recuerda que «not as… as» quiere decir menos.'),
    hueco(CC, ['Santa Marta has [[the most]] beautiful sea I know.', 'Bogotá has [[the best]] museums in the country.'], ['more', 'better', 'the more'],
      'Santa Marta tiene el mar más bonito que conozco. Bogotá tiene los mejores museos del país.',
      'Para el primero de todos: «the most» con adjetivos largos y «the best», el superlativo de «good».', 'Aquí no se comparan dos cosas: se escoge la primera de todas.'),
    charla([['Ana', 'Which city do you like more, Bogotá or Santa Marta?']],
      ['Santa Marta. It is warmer than Bogotá.', 'Santa Marta. It is the warmer than Bogotá.', 'Santa Marta. It is more warm that Bogotá.', 'Santa Marta. It is warmest than Bogotá.'], 0,
      'Para comparar dos: adjetivo corto con -er y «than», sin «the».', 'Comparas dos ciudades: revisa la terminación del adjetivo y la palabra que sigue.',
      { lugar: 'Una llamada entre hermanas', porque: { 1: 'Para comparar dos no se usa «the».', 2: '«Warm» es corto y la palabra que sigue es «than», no «that».', 3: 'La terminación -est es para el primero de todos.' } }),
    arma('en-es', 'Santa Marta is smaller than Bogotá.', 'Santa Marta es más pequeña que Bogotá.', ['grande', 'menos', 'como'],
      '«Smaller than» es «más pequeña que».', 'La terminación -er de un adjetivo se dice en español con «más».'),
    lee({ tipo: 'texto', titulo: 'Santa Marta', t: 'Santa Marta is not as exciting as Bogotá, but the sea is the most beautiful thing I know. Everything is closer. Food is cheaper too, especially fish. On the other hand, some services, like the internet, are worse than in the capital.' },
      'According to the text, the internet in Santa Marta is:', ['worse than in Bogotá', 'better than in Bogotá', 'as good as in Bogotá', 'the best in the country'], 0,
      '«The capital» es Bogotá, y el texto dice que allí el internet es mejor.', 'Busca «on the other hand» y lo que dice de los servicios.'),
    charla([['Ana', 'You are lazier than me!']],
      ['No way! You are more tired than me.', 'No way! You are tireder than me.', 'No way! You are more tired that me.', 'No way! You are the more tired than me.'], 0,
      '«Tired» se compara con «more»: «more tired than».', 'Cuenta cómo se compara ese adjetivo y qué palabra va antes de «me».',
      { lugar: 'Navidad, en la casa de la mamá', porque: { 1: 'Ese adjetivo no lleva -er.', 2: 'Después de la comparación va «than», no «that».', 3: 'Para comparar dos no se usa «the».' } }),
    habla('Santa Marta has the most beautiful sea.', 'Santa Marta tiene el mar más bonito.',
      '«The most» va con adjetivos largos como «beautiful» para decir «el más».', 'Escúchala primero y une bien «the most».'),
    hueco(CC, ['The internet in my town is [[worse]] than in the capital,', 'but the food is [[better]] and [[cheaper]].'], ['badder', 'gooder', 'more good'],
      'El internet en mi pueblo es peor que en la capital, pero la comida es mejor y más barata.',
      '«Good» y «bad» son irregulares: «better» y «worse». «Cheap» es corto: «cheaper».', 'Dos de estos adjetivos cambian por completo al comparar.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'Two sisters, two cities', t: 'My sister Ana lives in Bogotá and I live in Santa Marta. Her city is bigger than mine, and it is also higher and colder.\nBogotá has the best museums in the country. However, it isn\'t as relaxed as Santa Marta. The traffic is terrible. Ana\'s trip to work is longer than my whole morning: she leaves home at five to arrive at seven.' },
      'Why does Ana leave home at five?', ['Because the traffic is terrible', 'Because the museums open early', 'Because she lives near her work', 'Because she likes concerts'], 0,
      'El viaje es larguísimo por el tráfico: sale a las cinco para llegar a las siete.', 'Busca lo que se dice justo antes del viaje de Ana al trabajo.'),
    arma('es-en', 'Bogotá tiene los mejores museos del país.', 'Bogotá has the best museums in the country.', ['better', 'more', 'good'],
      '«Los mejores» es «the best», el superlativo irregular de «good». «Del país» se dice «in the country».', 'Es el primero de todos y el adjetivo es irregular.'),
    opc('Read: "Bogotá is bigger than Santa Marta." This means that Santa Marta is:', ['smaller than Bogotá', 'bigger than Bogotá', 'as big as Bogotá', 'the biggest city'], 0,
      'Si cambias quién va primero, la comparación se voltea: más grande ↔ más pequeña.', 'Pon a Santa Marta de primera y voltea el adjetivo.'),
  ]), { palabras: ['city', 'bigger', 'smaller', 'cheaper', 'than', 'as', 'the best', 'the most', 'better', 'worse'] });

  const MUSEO = {
    id: 'icf-en-museo', title: 'The smallest museum in the valley',
    paras: [
      'In 2012, Teresa Gómez opened a museum in her own kitchen. She had only eleven objects: old radios that her neighbours did not want any more. Today there are more than three hundred, and the kitchen has become the smallest but the most visited museum in the valley.',
      'Teresa has never asked anybody for money. People bring radios because they have a story. A taxi driver brought the one that his father was listening to when he was born. A nurse gave her a tiny radio that is smaller than a matchbox.',
      'Although many of them do not work, Teresa repairs at least one every month. She learned by herself, from books, and she is better than most of the technicians in the city. While she works, she tells visitors who owned each radio.',
      'Next year she will move the museum to a bigger house, because there isn\'t much space. "The new place is as old as the radios," she says. "They will feel at home."',
    ],
  };
  const Q = preg(MUSEO, 'ingles');
  return mundo('icf-en-gramatica', 'Gramática en Contexto', 'ingles', [l1, l2, l3], [
    ['icf-en-gramatica-1', '«Has become» llega hasta hoy; «In 2012, … opened» cierra el pasado.', Q('According to the text, the museum started:', ['Last year', 'In 2012', 'Next year', 'When Teresa was born'], 1, '«In 2012, Teresa Gómez opened»: un pasado con fecha.', 'Busca el verbo «opened».')],
    ['icf-en-gramatica-1', '«Will» habla del futuro.', Q('According to Teresa, what will happen next year?', ['The museum will close', 'Teresa will learn English', 'The museum will be in a bigger house', 'Teresa will sell the radios'], 2, '«Next year she will move the museum to a bigger house».', 'Busca «will» en el último párrafo.')],
    ['icf-en-gramatica-2', '«Although» une una idea con lo que no se esperaba.', Q('"Although many of them do not work" means that:', ['All the radios work', 'A lot of radios are broken, but she repairs some', 'Teresa does not work', 'Nobody visits the museum'], 1, 'Muchas no funcionan; aun así, ella repara al menos una al mes.', '¿Qué hace Teresa a pesar de eso?')],
    ['icf-en-gramatica-2', '«Much» va con lo que no se cuenta: much space.', Q('Teresa needs a new house because:', ['The kitchen is too small now', 'The kitchen is too old', 'Her neighbours want the kitchen', 'She has a lot of money'], 0, '«There isn’t much space»: hay poco espacio para más de trescientas radios.', 'Busca lo que va después de «because».')],
    ['icf-en-gramatica-3', '«Smaller than» compara dos cosas.', Q('In the text, the nurse\'s radio is:', ['As big as a matchbox', 'Bigger than a matchbox', 'The biggest radio', 'Not as big as a matchbox'], 3, '«Smaller than a matchbox» es lo mismo que «not as big as a matchbox».', '«Not as… as» quiere decir menos.')],
    ['icf-en-gramatica-3', '«Better than most» no es lo mismo que «the best».', Q('According to the text, Teresa is:', ['A better technician than most in the city', 'The worst technician in the city', 'As good as her neighbours', 'The youngest technician'], 0, '«She is better than most of the technicians in the city».', 'Busca «better than» y mira con quién la comparan.')],
  ]);
})());
