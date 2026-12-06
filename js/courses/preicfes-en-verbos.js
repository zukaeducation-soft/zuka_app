// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): el puente entre Avisos y
// Gramática. Presente simple, presente continuo y pasado. Desde la spec 2026-12-05-ingles-idiomas cada lección tiene doce
// ejercicios cortos de idioma (fichas, audio, parejas, huecos, diálogos, lectura y voz) con su vocabulario repetido, dos para el
// gimnasio y la pregunta A–D de la práctica. Instrucciones, pistas y explicaciones en español; las frases, en inglés sencillo.
// La evaluación usa otro texto con preguntas A–D.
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

  // ------------------------------------------------------------------------------------------------------------ 1 · every day
  // Situación: la rutina de Pedro, un conductor de bus de pueblo, y la de la familia de quien estudia.
  const l1 = leccion('icf-en-verbos-1', 'Every day', guion(
    ['Lo de siempre', 'Para lo que pasa **siempre o por costumbre** se usa el presente simple: «I walk», «We play».'],
    ['La -s', 'Con **he**, **she** o **it** el verbo lleva **-s**: «He walks», «She goes».'],
    ['Do y does', 'Para preguntar y negar se usan **do** o **does**: «Does he drive?», «She doesn\'t swim».'],
    ['Qué tan seguido', '**Always** siempre, **usually** casi siempre, **sometimes** a veces y **never** nunca.']), [
    imagen('driver', ['driver', 'teacher', 'chef', 'nurse'], 0,
      '«Driver» es conductor: la persona que maneja un bus, un taxi o un camión, como Pedro.', 'Piensa en quién va detrás del volante de un vehículo.'),
    arma('escucha', null, 'I usually have breakfast at seven.', ['has', 'in', 'am'],
      '«I usually have breakfast» es casi siempre desayuno; con «I» el verbo va sin -s, y «at seven» dice la hora.', 'Con «I» el verbo no lleva -s; la palabra de frecuencia va antes del verbo y la hora, al final.'),
    hueco('Completa la frase', ['My sister [[works]] at a hospital.', 'My parents [[work]] at a school.'], ['working', 'to work'], 'Mi hermana trabaja en un hospital. Mis papás trabajan en un colegio.',
      'Una sola persona («my sister») lleva el verbo con -s; varias («my parents»), sin -s.', 'Cuenta en cada línea si el sujeto es una persona o varias.'),
    arma('es-en', 'Mi tío se levanta temprano.', 'My uncle gets up early.', ['get', 'is', 'in'],
      '«My uncle» es una sola persona: el verbo lleva -s, «gets up». «Early» es temprano y va al final.', 'Tu tío es uno solo: revisa la terminación del verbo de levantarse.'),
    hueco('Completa la conversación', ['— [[Does]] your brother walk to school?', '— No, he [[doesn\'t]]. He takes the bus.'], ['Do', "don't", 'Is'], '—¿Tu hermano camina al colegio? —No. Toma el bus.',
      'Para una sola persona se pregunta con «Does» y se responde corto con «doesn\'t»; «Is» no ayuda a un verbo como «walk».', 'El hermano es uno solo: la palabra que ayuda a preguntar y la de la respuesta corta tienen que ir con él.'),
    arma('escucha', null, 'Does your mother cook every day?', ['Do', 'cooks', 'is'],
      'La pregunta empieza con «Does» porque la mamá es una sola persona, y «cook» queda sin -s. «Every day» es todos los días.', 'Escucha la palabra del comienzo: pregunta por una sola persona y el verbo queda sin -s.'),
    arma('es-en', 'Mi papá no trabaja los sábados.', "My dad doesn't work on Saturdays.", ['works', "don't", 'in'],
      'Una persona se niega con «doesn\'t» y el verbo queda sin -s: «doesn\'t work». Los días van con «on».', 'Después de la palabra que niega, el verbo queda sin cambios; los días llevan una palabra corta antes.'),
    parejas([['always', 'siempre'], ['usually', 'casi siempre'], ['sometimes', 'a veces'], ['never', 'nunca'], ['early', 'temprano'], ['breakfast', 'desayuno']],
      'Always, usually, sometimes y never dicen qué tan seguido; early es temprano y breakfast, el desayuno.', 'Empieza por las palabras de frecuencia: van de todos los días a ninguno.'),
    arma('en-es', 'We never eat fast food.', 'Nosotros nunca comemos comida rápida.', ['siempre', 'come'],
      '«Never» es nunca y ya niega la frase; «fast food» es comida rápida.', 'Busca la palabra que dice qué tan seguido y no olvides que ya trae la negación.', ['Nunca comemos comida rápida.']),
    dialogo({ lugar: 'En el colegio, a la hora del descanso', turnos: [['Camila', 'How do you go to school?']],
      opciones: ['I sometimes walk, and sometimes I take the bus.', 'I sometimes walks to school.', 'Yes, I do.', "At seven o'clock."], answer: 0,
      porque: { 1: 'Con «I» el verbo va sin -s.', 2: '«How» no se responde con sí o no.', 3: 'Eso responde cuándo, no cómo.' } },
      '«How» pregunta cómo; la respuesta dice el modo de ir y usa el verbo sin -s porque habla de «I».', 'Fíjate en la primera palabra de la pregunta: pide una manera, no una hora ni un sí.'),
    lee('Lee el texto y responde', { texto: { tipo: 'texto', titulo: "My uncle's day",
      t: "My uncle Pedro is a bus driver. Every day he gets up at five o'clock and has breakfast early: coffee and bread.\nHe works from six to two. He never goes to work by car, because the station is near his house. He usually has lunch with the other drivers.\nIn the afternoon he always plays football with his son. At night he sometimes watches a film, but he doesn't go to bed late." },
      q: 'Según el texto, ¿qué hace Pedro a las diez de la mañana?', opciones: ['Maneja su bus', 'Juega fútbol con su hijo', 'Duerme en su casa', 'Almuerza con su familia'], answer: 0,
      porque: { 1: 'El fútbol es por la tarde.', 2: 'Se levanta a las cinco.', 3: 'Almuerza con los otros conductores.' } },
      'Trabaja de seis a dos y es conductor de bus: a las diez está manejando. No está escrito así, pero se deduce del horario.', 'Busca desde qué hora y hasta qué hora trabaja, y mira dónde cae la mañana.'),
    habla('I always get up early.', 'Siempre me levanto temprano.',
      '«Always» va antes del verbo; con «I», «get up» va sin -s.', 'Escucha primero la frase despacio y fíjate dónde va la palabra de frecuencia.'),
    // gimnasio
    arma('es-en', '¿Tu hermano juega fútbol todos los días?', 'Does your brother play football every day?', ['Do', 'plays', 'in'],
      'Una persona pregunta con «Does» y el verbo queda sin -s: «play». «Every day» va al final.', 'Empieza por la palabra que ayuda a preguntar por una sola persona.'),
    dialogo({ lugar: 'Chat con un amigo', turnos: [['Tomás', 'What time does your mom get up?'], ['Tú', 'She gets up at five.'], ['Tomás', 'Wow, that is early! Does she have breakfast at home?']],
      opciones: ["No, she doesn't. She eats at work.", "No, she don't. She eats at work.", "No, she isn't. She eats at work.", "No, she doesn't. She eat at work."], answer: 0,
      porque: { 1: 'Con «she» se niega de otra forma.', 2: 'La pregunta se hizo con «Does», no con «is».', 3: 'En la segunda frase, «she» pide el verbo con -s.' } },
      'A «Does she…?» se responde «No, she doesn\'t»; y en «She eats», con «she», el verbo lleva -s.', 'Revisa dos cosas: la respuesta corta repite la palabra de la pregunta y la segunda frase habla de ella.'),
    opc('Completa: «Every day, my brother ___ to school by bike.»', ['go', 'goes', 'going', 'is go'], 1,
      '«My brother» es una sola persona y «every day» es costumbre: presente simple con -es, «goes».', 'Piensa si es costumbre o algo de ahora, y cuántas personas hacen la acción.'),
  ]);
  Object.assign(l1, { palabras: ['always', 'usually', 'sometimes', 'never', 'breakfast', 'early', 'does', "doesn't", 'every', 'works'] });

  // ------------------------------------------------------------------------------------------------------------- 2 · right now
  // Situación: un sábado ocupado en casa; Andrés le cuenta a su amiga por mensajes lo que hace cada uno.
  const l2 = leccion('icf-en-verbos-2', 'Right now', guion(
    ['Lo que pasa ahora', 'Para lo que está pasando **ahora** se usa **am / is / are** + verbo con **-ing**: «I am eating».'],
    ['La -ing', 'Al verbo se le agrega **-ing**; a veces cambia un poco: «make → making», «run → running».'],
    ['Negar y preguntar', 'Se niega con **not** y se pregunta poniendo **am / is / are** primero.'],
    ['Ahora o siempre', '**Right now** va con -ing; **every day** va con el presente simple.']), [
    imagen('kitchen', ['bathroom', 'kitchen', 'bed', 'sofa'], 1,
      '«Kitchen» es la cocina: el lugar de la casa donde se prepara la comida.', 'Piensa en el lugar de la casa donde están la estufa y las ollas.'),
    hueco('Completa la frase', ['I [[am]] writing to you.', 'My mum [[is]] painting the kitchen.', 'My sisters [[are]] making lemonade.'], ['be', 'do'], 'Te estoy escribiendo. Mi mamá está pintando la cocina. Mis hermanas están haciendo limonada.',
      '«I» va con «am», una persona con «is» y varias con «are»; después viene el verbo con -ing.', 'Mira en cada línea si el sujeto es «I», una persona o varias.'),
    parejas([['painting', 'pintando'], ['cooking', 'cocinando'], ['sleeping', 'durmiendo'], ['watching', 'mirando'], ['right now', 'ahora mismo'], ['today', 'hoy']],
      'La terminación -ing es como «-ando» o «-iendo» en español: painting, pintando; sleeping, durmiendo.', 'Busca primero la acción de cada verbo; la terminación -ing equivale a «-ando» o «-iendo».'),
    arma('es-en', 'El perro está durmiendo debajo de la mesa.', 'The dog is sleeping under the table.', ['sleeps', 'are', 'on'],
      'El perro es uno: «is» más el verbo con -ing, «is sleeping». «Under» es debajo de.', 'Lo que pasa ahora lleva dos piezas: una forma de «to be» y el verbo con -ing.'),
    arma('escucha', null, "My sisters aren't watching TV.", ["isn't", 'watch', "don't"],
      'Varias personas se niegan con «aren\'t» y el verbo sigue con -ing: «aren\'t watching».', 'Escucha quiénes son: varias personas. El verbo conserva su terminación.'),
    arma('es-en', 'Hoy no estoy cocinando.', 'I am not cooking today.', ["i'm", 'cook', "don't"],
      'Con «I» se niega «am not» (o «I\'m not») y el verbo sigue con -ing; «today» va al final.', 'Con «I» la negación va pegada a «am», no a «do».', ["I'm not cooking today."]),
    hueco('Completa la conversación', ['— [[Is]] your dad painting the kitchen?', "— No, he [[isn't]]. He is fixing his bike."], ['Does', "doesn't", "aren't"], '—¿Tu papá está pintando la cocina? —No. Está arreglando su bicicleta.',
      'Con -ing, la pregunta empieza con «Is» y la respuesta corta repite esa palabra: «No, he isn\'t».', 'La pregunta lleva un verbo con -ing: empieza con una forma de «to be», no con «does».'),
    arma('en-es', 'My mum is painting the kitchen today.', 'Mi mamá está pintando la cocina hoy.', ['pinta', 'ayer'],
      '«Is painting» es «está pintando»: pasa ahora, no es costumbre.', 'La forma con -ing se dice en español con «está» y un verbo en «-ando».', ['Hoy mi mamá está pintando la cocina.']),
    lee('Lee el mensaje y responde', { texto: { tipo: 'mensaje', titulo: 'Andrés',
      t: "Hi, Julia! It's Saturday and my house is very busy today. Right now my mum is painting the kitchen. My dad isn't painting: he is fixing his bike in the garden. My sisters aren't watching cartoons today; they are making lemonade. The dog is sleeping under the table. What are you doing?" },
      q: '¿Qué está haciendo el papá de Andrés?', opciones: ['Pintando la cocina', 'Arreglando su bicicleta', 'Haciendo limonada', 'Durmiendo debajo de la mesa'], answer: 1,
      porque: { 0: 'Eso lo hace la mamá: el mensaje dice que él no pinta.', 2: 'Eso lo hacen las hermanas.', 3: 'Ese es el perro.' } },
      'El mensaje dice «My dad isn\'t painting: he is fixing his bike»: está arreglando su bicicleta en el jardín.', 'Busca la oración que habla del papá y lee lo que viene después de los dos puntos.'),
    dialogo({ lugar: 'Por teléfono, un sábado', turnos: [['Julia', 'Are you watching TV right now?']],
      opciones: ["No, I'm not. I'm helping my family.", "No, I don't. I help my family.", 'Yes, I watching TV.', "No, I isn't."], answer: 0,
      porque: { 1: 'La pregunta empieza con «Are», no con «Do».', 2: 'Falta la forma de «to be».', 3: 'Con «I» no se usa esa forma.' } },
      'A «Are you…?» se responde con «I\'m not» y lo que pasa ahora va con «am» más -ing.', 'Mira con qué palabra empieza la pregunta y qué forma de «to be» va con «I».'),
    arma('escucha', null, 'Are your friends playing football right now?', ['Is', 'play', 'do'],
      'Varios amigos: la pregunta empieza con «Are» y el verbo va con -ing. «Right now» es ahora mismo.', 'Escucha cómo empieza: es una pregunta de algo que pasa ahora, sobre varias personas.'),
    habla('We are painting the kitchen today.', 'Hoy estamos pintando la cocina.',
      '«We are» va con el verbo en -ing: «are painting».', 'Escúchala despacio y fíjate en las dos piezas del verbo.'),
    // gimnasio
    hueco('Completa la frase', ['My dad usually [[fixes]] bikes on Sundays, but right now he [[is]] [[sleeping]] on the sofa.'], ['fixed', 'sleeps', 'are'], 'Mi papá casi siempre arregla bicicletas los domingos, pero ahora mismo está durmiendo en el sofá.',
      '«Usually» pide presente simple con -es («fixes»); «right now» pide «is» más -ing («is sleeping»).', 'Hay dos momentos en la frase: una costumbre y lo que pasa ahora. Cada uno pide su forma.'),
    dialogo({ lugar: 'Chat con tu prima', turnos: [['Sara', 'Hi! What are you doing?'], ['Tú', "I'm cooking rice with my dad."], ['Sara', 'Cool! Is your sister cooking too?']],
      opciones: ["No, she isn't. She's watching a film.", "No, she doesn't. She watches a film.", "No, she isn't. She watching a film.", "Yes, she isn't."], answer: 0,
      porque: { 1: 'La pregunta se hizo con «Is».', 2: 'A la segunda frase le falta una pieza del verbo.', 3: '«Yes» y una negación no van juntos.' } },
      'A «Is she…?» se responde «No, she isn\'t», y lo que hace ahora es «She\'s watching», con las dos piezas.', 'Revisa la respuesta corta y que la segunda frase tenga «to be» y el verbo con -ing.'),
    opc('Completa: «Look! The children ___ in the park right now.»', ['play', 'plays', 'are playing', 'is playing'], 2,
      '«Right now» y «Look!» dicen que pasa ahora; «the children» son varios: «are playing».', 'Piensa si es algo que pasa ahora y cuántos hacen la acción.'),
  ]);
  Object.assign(l2, { palabras: ['right now', 'painting', 'cooking', 'sleeping', 'watching', "isn't", "aren't", 'kitchen', 'today'] });

  // ------------------------------------------------------------------------------------------------------------- 3 · yesterday
  // Situación: un fin de semana en la finca de los abuelos, contado el lunes en el colegio.
  const l3 = leccion('icf-en-verbos-3', 'Yesterday', guion(
    ['Was y were', 'El pasado de «to be» es **was** (I, he, she, it) y **were** (you, we, they).'],
    ['La -ed', 'Muchos verbos forman el pasado con **-ed**: «play → played».'],
    ['Los irregulares', 'Otros cambian: **buy → bought**, **see → saw**, **take → took**.'],
    ['Did', 'Para preguntar y negar en pasado se usa **did**: «Did you go?», «He didn\'t call».']), [
    imagen('cow', ['horse', 'cow', 'pig', 'dog'], 1,
      '«Cow» es vaca: el animal de la finca que da leche.', 'Piensa en el animal que se ordeña en una finca.'),
    hueco('Completa la frase', ['Last weekend the weather [[was]] sunny, and my cousins [[were]] at the farm too.'], ['is', 'are'], 'El fin de semana pasado hizo sol, y mis primos también estaban en la finca.',
      '«Last weekend» pide pasado: «was» con una cosa (el clima) y «were» con varias personas (los primos).', 'La frase habla de algo que ya pasó; después cuenta si es una cosa o varias.'),
    arma('escucha', null, "The river wasn't cold.", ['was', "weren't", 'is'],
      'El río es uno solo y la frase niega en pasado: «wasn\'t».', 'Escucha si la frase dice que sí o que no, y cuenta cuántos ríos hay.'),
    arma('es-en', 'El fin de semana pasado visité a mis abuelos.', 'Last weekend I visited my grandparents.', ['visit', 'was', 'on'],
      '«Visit» forma el pasado con -ed: «visited». «Last weekend» puede ir al comienzo o al final.', 'La frase ya pasó: busca el verbo con la terminación del pasado.', ['I visited my grandparents last weekend.']),
    parejas([['went', 'fue'], ['swam', 'nadó'], ['ate', 'comió'], ['visited', 'visitó'], ['saw', 'vio'], ['yesterday', 'ayer']],
      'Went, swam, ate y saw son pasados irregulares (de go, swim, eat y see); visited es regular, con -ed.', 'Piensa en el verbo normal de cada pasado: go, swim, eat, visit, see.'),
    arma('escucha', null, 'We swam in the river and ate mangoes.', ['swim', 'eated', 'was'],
      '«Swam» y «ate» son los pasados irregulares de «swim» y «eat»: no llevan -ed.', 'Los dos verbos que oyes son irregulares: ninguno termina en -ed.'),
    hueco('Completa la conversación', ['— [[Did]] you find the shoe?', "— No, we [[didn't]]. We looked for it all afternoon."], ['Do', "don't", 'Were'], '—¿Encontraron el zapato? —No. Lo buscamos toda la tarde.',
      'En pasado se pregunta con «Did» y se responde corto con «didn\'t»; el verbo «find» queda normal.', 'La historia ya pasó: la palabra que ayuda a preguntar y a negar tiene que ser la del pasado.'),
    arma('es-en', 'Ayer no vimos televisión.', "We didn't watch TV yesterday.", ['watched', "don't", 'saw'],
      'Para negar en pasado se usa «didn\'t» y el verbo vuelve a su forma normal: «didn\'t watch».', 'Después de la negación del pasado, el verbo no lleva -ed.', ["Yesterday we didn't watch TV."]),
    arma('en-es', 'My grandfather told us a funny story.', 'Mi abuelo nos contó una historia divertida.', ['un', 'cuento', 'divertido', 'cuenta'],
      '«Told» es el pasado de «tell», contar; «funny» es divertido.', '«Told» está en pasado: en español va «contó», no «cuenta».', ['Mi abuelo nos contó un cuento divertido.']),
    lee('Lee el texto y responde', { texto: { tipo: 'texto', titulo: 'Last weekend at the farm',
      t: "Last weekend I visited my grandparents' farm. The weather was sunny and my cousins were there too. On Saturday we got up early and I milked a cow for the first time.\nAfter lunch we walked to the river. We swam for an hour and ate mangoes under a big tree. My cousin Tomás lost one of his shoes in the water. We looked for it, but we didn't find it, so he walked home with one bare foot." },
      q: '¿Por qué Tomás caminó a casa con un pie descalzo?', opciones: ['Perdió un zapato en el río', 'Le dolía un pie', 'Sus zapatos estaban mojados', 'Le regaló un zapato a su primo'], answer: 0,
      porque: { 1: 'El texto no habla de dolor.', 2: 'El texto no dice eso de sus zapatos.', 3: 'Nadie regaló nada.' } },
      '«Tomás lost one of his shoes in the water… we didn\'t find it»: perdió un zapato y no lo encontraron.', 'Busca la oración que habla de Tomás y lee también las dos que siguen.'),
    dialogo({ lugar: 'El lunes, en el colegio', turnos: [['Profe', 'Did you go to the farm last weekend?']],
      opciones: ['Yes, I did. It was great!', 'Yes, I do. It is great!', 'Yes, I did. It were great!', "No, I didn't went."], answer: 0,
      porque: { 1: 'La pregunta está en pasado.', 2: 'Con «it» el pasado de «to be» es otro.', 3: 'Después de la negación del pasado, el verbo va normal.' } },
      'A «Did you…?» se responde «Yes, I did», y con «it» el pasado de «to be» es «was».', 'La pregunta habla del fin de semana pasado: la respuesta tiene que seguir en pasado.'),
    habla('We went to the river yesterday.', 'Ayer fuimos al río.',
      '«Went» es el pasado irregular de «go».', 'Escúchala despacio y fíjate en el verbo: es un pasado sin -ed.'),
    // gimnasio
    arma('es-en', '¿Tus primos nadaron en el río ayer?', 'Did your cousins swim in the river yesterday?', ['swam', 'Do', 'was'],
      'En la pregunta en pasado va «Did» y el verbo queda normal: «swim», no «swam».', 'La palabra del pasado ya está al comienzo: el verbo no necesita cambiar.'),
    hueco('Completa la frase', ['Last weekend we [[went]] to the farm. My cousin [[lost]] a shoe, and we [[didn\'t]] find it. The stories [[were]] funny.'], ['go', 'losed', 'was'], 'El fin de semana pasado fuimos a la finca. Mi primo perdió un zapato y no lo encontramos. Los cuentos fueron divertidos.',
      '«Went» y «lost» son pasados irregulares, «didn\'t» niega en pasado y «were» va con varias cosas.', 'Todo pasó el fin de semana: revisa cuáles verbos son irregulares y cuántas cosas eran divertidas.'),
    opc('Completa: «Yesterday my sister ___ a cake for my birthday.»', ['makes', 'made', 'make', 'making'], 1,
      '«Yesterday» pide pasado, y el pasado de «make» es irregular: «made».', 'La palabra del comienzo dice cuándo pasó; busca la forma de ese tiempo.'),
  ]);
  Object.assign(l3, { palabras: ['was', 'were', 'visited', 'went', 'swam', 'ate', 'did', "didn't", 'yesterday', 'last weekend'] });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const MARTA = {
    id: 'icf-en-marta', title: "A nurse's week",
    ficha: { autor: 'Marta, a nurse', fuente: 'Clinic newsletter', fecha: 'September 2026' },
    paras: [
      'Hello, I am Marta. I am a nurse at the town clinic. I work from Monday to Friday, and I start at seven. My clinic is small but busy.',
      "Every day I ride my bicycle to work. My friend Rosa doesn't ride; she takes the bus. The ride takes fifteen minutes and I like it. Sometimes I stop to buy bread.",
      'Today is different. I am not working because I am studying for a course. Rosa is looking after my patients. My books are all over the table. I am drinking a lot of tea.',
      'Last month the clinic opened a new room for children. We painted the walls blue and a local artist drew animals on them. We worked there for two weekends. Now it is my favourite room.',
      "On the first day, many children came. They were nervous at first, but they didn't cry. Now they ask to visit the room. One boy gave me a drawing of a lion.",
    ],
  };
  const Q = preg(MARTA, 'ingles');
  return mundo('icf-en-verbos', 'El Verbo Paso a Paso', 'ingles', [l1, l2, l3], [
    ['icf-en-verbos-1', '«Every day» habla de una costumbre: presente simple.',
      Q('¿Cómo va Marta al trabajo normalmente?', ['By bus', 'By car', 'By bicycle', 'On foot'], 2, 'El párrafo 2 dice «Every day I ride my bicycle to work».', 'Busca la oración que empieza con «Every day».')],
    ['icf-en-verbos-1', '«Never» ya niega; con una persona el verbo lleva -s.',
      arma('es-en', 'Mi hermana nunca toma café.', 'My sister never drinks coffee.', ['drink', 'always', 'does'],
        '«Never» es nunca y va antes del verbo; «my sister» es una sola persona, así que «drinks» lleva -s.', 'Tu hermana es una sola persona: revisa la terminación del verbo; la palabra de frecuencia va antes de él.')],
    ['icf-en-verbos-1', 'A «Does he…?» se responde «Yes, he does» o «No, he doesn\'t».',
      dialogo({ lugar: 'En el bus del colegio', turnos: [['Felipe', 'Does your dad work on Sundays?']],
        opciones: ['Yes, he does. He is a nurse.', 'Yes, he do. He is a nurse.', 'Yes, he is. He is a nurse.', 'Yes, I does. He is a nurse.'], answer: 0,
        porque: { 1: 'Con «he» la palabra que ayuda lleva -es.', 2: 'La pregunta se hizo con «does», no con «is».', 3: 'Felipe pregunta por tu papá, no por ti.' } },
        'La respuesta corta repite la palabra de la pregunta: «Does…?» → «Yes, he does».', 'Fíjate con qué palabra empieza la pregunta y de quién se habla.')],
    ['icf-en-verbos-1', '«Usually» dice casi siempre; con «she» el verbo lleva -s.',
      hueco('Completa la frase', ['Lina [[usually]] walks to school, but on rainy days she [[takes]] a taxi.'], ['never', 'take', 'always'],
        'Lina casi siempre camina al colegio, pero los días de lluvia toma un taxi.',
        'Si a veces toma taxi, no camina siempre ni nunca: «usually». Con «she», «takes» lleva -s.', 'Lee la frase entera: el «but» dice que hay días distintos; después mira quién toma el taxi.')],
    ['icf-en-verbos-2', 'Lo que pasa hoy se cuenta con -ing.',
      Q('¿Quién está cuidando hoy a los pacientes?', ['Marta', 'A local artist', 'The children', 'Rosa'], 3, '«Rosa is looking after my patients»: es Rosa.', 'Busca la palabra «patients» y mira quién aparece antes.')],
    ['icf-en-verbos-2', '«Is» + verbo con -ing dice lo que pasa ahora.',
      arma('escucha', null, 'My grandmother is cooking soup right now.', ['cooks', 'are', 'cook'],
        '«Is cooking» es está cocinando: pasa ahora. La abuela es una sola, así que va «is».', 'Escucha las dos piezas del verbo: una forma de «to be» y el verbo con -ing.')],
    ['icf-en-verbos-2', '«I\'m not» + -ing niega lo que pasa ahora.',
      lee('Lee el mensaje y responde', { texto: { tipo: 'mensaje', titulo: 'Valeria',
        t: "Hi, Juan! I can't talk now. I'm at the park with my cousins. Right now Andrea is playing basketball and Simón is sleeping under a tree. I'm not playing: I'm eating an ice cream. My dog is running after a ball. See you later!" },
        q: '¿Qué está haciendo Valeria?', opciones: ['Comiéndose un helado', 'Jugando baloncesto', 'Durmiendo bajo un árbol', 'Corriendo detrás de una pelota'], answer: 0,
        glosas: { cousins: 'primos', after: 'detrás de' },
        porque: { 1: 'Eso lo hace Andrea; Valeria dice que ella no juega.', 2: 'Ese es Simón.', 3: 'Ese es el perro.' } },
        '«I\'m not playing: I\'m eating an ice cream»: Valeria no juega, se está comiendo un helado.', 'Busca la oración con «I\'m not» y lee lo que viene después de los dos puntos.')],
    ['icf-en-verbos-3', '«Were» es el pasado de «are».',
      Q('¿Cómo se sintieron los niños al comienzo?', ['Nervous', 'Sleepy and bored', 'Happy and noisy', 'Angry'], 0, '«They were nervous at first»: estaban nerviosos.', 'Busca la oración que dice «at first».')],
    ['icf-en-verbos-3', '«Went» y «bought» son pasados irregulares; «didn\'t» niega en pasado.',
      hueco('Completa la frase', ['Yesterday I [[went]] to the market with my mum.', "We [[bought]] mangoes, but we [[didn't]] buy bread."], ['go', 'buyed', "don't"],
        'Ayer fui al mercado con mi mamá. Compramos mangos, pero no compramos pan.',
        '«Went» es el pasado de «go» y «bought» el de «buy»; para negar en pasado va «didn\'t» y el verbo normal.', '«Yesterday» pide pasado en todo: busca las formas irregulares y la negación del pasado.')],
    ['icf-en-verbos-3', '«Saw» es el pasado de «see».',
      arma('en-es', 'We saw a big cow at the farm.', 'Vimos una vaca grande en la finca.', ['vemos', 'pequeña', 'caballo'],
        '«Saw» es el pasado de «see»: vimos. «Cow» es vaca y «farm», finca.', '«Saw» está en pasado: en español el verbo también tiene que estar en pasado.',
        ['En la finca vimos una vaca grande.'])],
  ]);
})());
