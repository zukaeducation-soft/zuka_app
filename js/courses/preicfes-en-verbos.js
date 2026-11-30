// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): el puente entre Avisos y
// Gramática. Presente simple, presente continuo y pasado. Las instrucciones, pistas y explicaciones van en español; los textos,
// en inglés sencillo. Cada lección trabaja un texto original con ocho juegos (siete en la lección, uno en el gimnasio); la
// evaluación usa otro texto con preguntas A–D.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, S, preg, guion } = ICF;

  const TIO = {
    id: 'icf-en-tio', title: "My uncle's day",
    ficha: { autor: 'Daniela, a student', fuente: 'Class notebook', fecha: 'April 2026' },
    paras: [
      'My uncle Pedro lives in a small town. He is a bus driver, and he loves his job. Every day he gets up at five o\'clock. His house has a green door and a small garden. He lives with his wife and his son.',
      'First, he drinks a cup of coffee. Then he walks to the bus station. He never goes by car because the station is near his house. On the way, he says hello to his neighbours.',
      "He drives from six to two. He usually has lunch with the other drivers. They talk and laugh a lot. My uncle doesn't eat fast food. His bus goes to three villages and the market. At noon he stops for twenty minutes.",
      'In the afternoon he always plays football with his son. His son is nine and he runs very fast. On Fridays they visit my grandmother, and she cooks fish soup for them.',
      "At night Pedro reads the news on his phone. He sometimes watches a film, but he doesn't go to bed late. He says, \"A driver needs a good sleep.\" Then he turns off the light.",
    ],
  };

  const SABADO = {
    id: 'icf-en-sabado', title: 'A busy Saturday',
    ficha: { autor: 'Andrés', fuente: 'Message to a friend', fecha: 'June 2026' },
    paras: [
      'Hi, Julia! It is Saturday morning and my house is very busy today. I usually sleep late on Saturdays, but today I am helping my family. We want to finish before lunch. Outside, the sun is shining.',
      'Right now my mum is painting the kitchen. She is wearing an old shirt and a big hat. She is singing because she likes the new colour. The windows are open. The new colour is a soft green.',
      'My dad is not painting. He is fixing the bicycle in the garden. He fixes things every weekend, but today he is working slowly because it is hot. A neighbour is giving him some tools. My dad is whistling a song.',
      'My sisters are making lemonade. Ana is cutting the lemons and Luisa is looking for the sugar. They normally watch cartoons at this time. The floor is getting sticky!',
      'And me? I am writing to you! I am also taking care of the dog. He is sleeping under the table. What are you doing today? Please send me a photo. My friends are probably still asleep.',
    ],
  };

  const FINCA = {
    id: 'icf-en-finca', title: 'Last weekend at the farm',
    ficha: { autor: 'Carolina', fuente: 'School blog', fecha: 'July 2026' },
    paras: [
      "Last weekend I visited my grandparents' farm. The weather was sunny and the air was fresh. My cousins were there too, so I was very happy. We arrived on Friday night. The farm is two hours from the city.",
      'On Saturday morning we got up early. My grandfather showed us the cows, and I milked one for the first time. It was difficult! Then we drank the warm milk. The cow looked at me and did not move.',
      "After lunch we walked to the river. We swam for an hour and ate mangoes under a big tree. My cousin Tomás lost one of his shoes. We looked for it, but we didn't find it. He walked home with one bare foot.",
      "In the evening my grandmother cooked rice with chicken. We didn't watch television. Instead, my grandfather told old stories about the town. The stories were funny and a little scary. My cousins laughed a lot.",
      "On Sunday we went home. Did I want to leave? No, I didn't. My grandmother gave us cheese and bananas. I still think about that river. The trip back was long and quiet.",
    ],
  };

  // ------------------------------------------------------------------------------------------------------------ 1 · every day
  const l1 = leccion('icf-en-verbos-1', 'Every day', guion(
    ['Lo de siempre', 'Para lo que pasa **siempre o por costumbre** se usa el presente simple: «I walk», «We play».'],
    ['La -s', 'Con **he**, **she** o **it** el verbo lleva **-s**: «He walks», «She goes».'],
    ['Do y does', 'Para preguntar y negar se usan **do** o **does**: «Does he drive?», «She doesn\'t swim».'],
    ['Qué tan seguido', '**Always** siempre, **usually** casi siempre, **sometimes** a veces y **never** nunca.']), [
    x('genero-o-cita', '¿Con qué sujetos va cada forma del verbo?', { doc: TIO, rot: ['I, you, we, they', 'he, she, it'],
      ...F(['walk', 0, 'Esta forma no tiene -s.'], ['walks', 1, 'Mira la terminación del verbo.'], ['drive', 0, 'Esta forma no tiene -s.'], ['goes', 1, 'Mira bien cómo termina.'], ['cooks', 1, 'Mira la terminación del verbo.'], ['play', 0, 'Esta forma no tiene -s.']),
      bien: 'La -s va solo con he, she o it.' },
      '«Walks», «goes» y «cooks» llevan -s y van con he, she o it; las otras van con I, you, we y they.', 'Busca la letra que se agrega al final del verbo cuando habla una tercera persona.'),
    x('pon-verbo', 'Mueve cada perilla hasta que el verbo quede bien, **según el texto**.', { doc: TIO,
      filas: [{ antes: 'Every day my uncle', topes: ['get', 'gets', 'getting'], va: 1, despues: "up at five o'clock." }, { antes: 'The drivers', topes: ['talks', 'talking', 'talk'], va: 2, despues: 'a lot.' }, { antes: 'At night Pedro', topes: ['reads', 'read', 'reading'], va: 0, despues: 'the news.' }],
      mira: ['«My uncle» es una sola persona: revisa la terminación.', '«The drivers» son varios: revisa si lleva -s.', '«Pedro» es una sola persona: revisa la terminación.'],
      bien: 'Uno solo: con -s; varios: sin -s.' },
      'Quedan «gets», «talk» y «reads»: con una persona el verbo lleva -s y con varias, no.', 'Cuenta primero si el sujeto es una persona o varias.'),
    x('llena-hueco', 'Completa **según el texto** con la palabra que ayuda al verbo.', { doc: TIO, lineas: [['', 'your uncle live in a town?'], ['My uncle', 'eat fast food.'], ['', 'the drivers talk a lot?'], ['The drivers', 'eat alone: they have lunch together.']],
      ...F(['Does', 0, '¿Qué palabra pregunta por una sola persona?'], ["doesn't", 1, '¿Qué palabra niega cuando es una sola persona?'], ['Do', 2, '¿Qué palabra pregunta por varias personas?'], ["don't", 3, '¿Qué palabra niega cuando son varios?'], ['Is', null, '«Is» no ayuda a verbos como «live» o «eat».']),
      bien: 'Does y doesn\'t con uno; do y don\'t con varios.' },
      '«Does your uncle…?», «My uncle doesn\'t eat», «Do the drivers…?» y «The drivers don\'t eat alone».', 'Mira si el sujeto es uno o varios y si la oración pregunta o niega.'),
    x('cambia-tipo', 'Convierte la afirmación en **pregunta** y contéstala **según el texto**.', { doc: TIO, de: 'Afirmación', antes: 'Your uncle drives a bus.', frase: '[0] your uncle drive a bus? Yes, he [1].', rot: ['empieza la pregunta', 'respuesta corta'],
      ...F(['Does', 0, 'Pregunta por una sola persona.'], ['does', 1, 'La respuesta corta repite la palabra que ayuda.'], ['Do', null, '«Do» es para I, you, we y they.'], ['do', null, '«Do» no va con «he».'], ['drives', null, 'El verbo principal ya está en la pregunta.']),
      bien: 'La respuesta corta repite «does».' },
      'La pregunta es «Does your uncle drive a bus?» y la respuesta, «Yes, he does».', 'Recuerda que en la pregunta el verbo principal queda sin -s.'),
    x('frecuencia', 'Mueve la perilla hasta la palabra que dice **qué tan seguido** Pedro ve una película.', { doc: TIO, quien: 'Pedro watches a film…', dias: [0, 1, 0, 0, 0, 1, 0], meta: 'sometimes' },
      'Solo hay película dos de los siete días: eso es «sometimes», a veces.', 'Cuenta en cuántos de los siete días hay una marca.'),
    x('subraya-rasgo', 'Subraya la oración del párrafo 2 que dice que Pedro **no** va en carro.', { doc: TIO, nums: [2], n: 1, va: ['2.2'],
      mira: { '2.0': 'Dice qué toma primero.', '2.1': 'Dice a dónde camina, pero no habla del carro.', '2.3': 'Dice a quién saluda.' }, bien: '«He never goes by car» niega con «never».', falta: 'Busca la oración con la palabra del carro.' },
      'La oración «He never goes by car» dice que nunca va en carro.', 'Busca la palabra «car» y mira qué palabra de frecuencia la acompaña.'),
    x('dice-deduce', '¿El texto la **dice**, se **deduce** (se sabe juntando pistas) o **no aparece**?', { doc: TIO, nums: [3, 4], rot: ['lo dice', 'se deduce', 'no aparece'],
      ...F(['Pedro has lunch with the drivers.', 0, 'Busca «lunch».'], ['Pedro has time for his son after work.', 1, '¿A qué hora termina de manejar y qué hace después?'], ['His son goes to school by bus.', 2, '¿Algún párrafo habla del colegio del niño?'], ['His son runs very fast.', 0, 'Busca «fast» en el párrafo 4.']),
      luz: [[3, 'He drives from six to two'], [4, 'he always plays football']], bien: 'Escrito, pensado con pistas o ausente.' },
      'El almuerzo y la velocidad del niño están escritos; que tiene tiempo para su hijo se deduce del horario; el colegio no aparece.', 'Para cada frase busca la palabra principal en los párrafos 3 y 4.'),
    x('sella-parrafo', 'Todo está en el texto, **EXCEPTO** una cosa. Ata cada frase a su párrafo o a «No está».', { doc: TIO,
      ...T(['He gets up very early.', 0, 'Busca a qué hora se levanta.'], ['He says hello to people.', 1, 'Busca «hello».'], ['His bus goes to the market.', 2, 'Busca «market».'], ['He works on Saturday nights.', 5, '¿Algún párrafo habla de los sábados?']),
      luz: [[1, "he gets up at five o'clock"], [2, 'says hello to his neighbours'], [3, 'the market']], bien: 'De los sábados no se dice nada.' },
      'El madrugón, el saludo y el mercado están en los párrafos 1, 2 y 3; no se habla de trabajar los sábados.', 'Busca la palabra clave de cada frase en el texto.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------- 2 · right now
  const l2 = leccion('icf-en-verbos-2', 'Right now', guion(
    ['Lo que pasa ahora', 'Para lo que está pasando **ahora** se usa **am / is / are** + verbo con **-ing**: «I am eating».'],
    ['La -ing', 'Al verbo se le agrega **-ing**; a veces cambia un poco: «make → making», «run → running».'],
    ['Negar y preguntar', 'Se niega con **not** y se pregunta poniendo **am / is / are** primero.'],
    ['Ahora o siempre', '**Right now** va con -ing; **every day** va con el presente simple.']), [
    x('llena-hueco', 'Completa con **am**, **is** o **are**.', { doc: SABADO, lineas: [['I', 'helping my family.'], ['My mum', 'painting the kitchen.'], ['My sisters', 'making lemonade.']],
      ...F(['am', 0, '¿Cuál va solo con «I»?'], ['is', 1, '¿Cuál va con una sola persona?'], ['are', 2, '¿Cuál va con varias personas?'], ['do', null, '«Do» no acompaña a un verbo con -ing.'], ['be', null, '«Be» no va así después del sujeto.']), bien: 'Se usa «am» con «I», «is» con una persona y «are» con varias.' },
      'Quedan «I am helping», «My mum is painting» y «My sisters are making».', 'Mira si el sujeto es «I», una persona o varias.'),
    x('pon-verbo', 'Mueve cada perilla hasta la forma que dice lo que pasa **ahora**.', { doc: SABADO,
      filas: [{ antes: 'Right now Ana is', topes: ['cut', 'cutting', 'cuts'], va: 1, despues: 'the lemons.' }, { antes: 'The dog is', topes: ['sleeping', 'sleep', 'sleeps'], va: 0, despues: 'under the table.' }, { antes: 'Luisa is', topes: ['look', 'looks', 'looking'], va: 2, despues: 'for the sugar.' }],
      mira: ['Después de «is», el verbo necesita una terminación especial.', 'Después de «is», revisa la terminación del verbo.', 'Después de «is» falta una terminación.'], bien: 'Is + verbo con -ing.' },
      'Quedan «cutting», «sleeping» y «looking»: después de «is» va el verbo con -ing.', 'Fíjate en la palabra que está antes del hueco: pide una terminación.'),
    x('cambia-tipo', 'Haz la **pregunta** sobre el papá y contéstala **según el texto**.', { doc: SABADO, de: 'Afirmación', antes: 'Your mum is painting the kitchen.', frase: '[0] your dad painting the kitchen? No, he [1].', rot: ['empieza la pregunta', 'respuesta corta'],
      ...F(['Is', 0, 'El verbo «to be» pasa al comienzo.'], ["isn't", 1, 'El texto dice que él no pinta.'], ['Does', null, '«Does» no va con un verbo en -ing.'], ["doesn't", null, '«Doesn\'t» no responde una pregunta con «is».'], ['are', null, '«Are» es para varias personas.']),
      bien: 'La respuesta corta usa «isn\'t».' },
      'La pregunta es «Is your dad painting the kitchen?» y, como él no pinta, se responde «No, he isn\'t».', 'Busca en el párrafo 3 qué dice de la pintura y repite el verbo que empieza la pregunta.'),
    x('linea-tiempo', '¿Cuándo pasa lo que dice la oración? Arrastra la marca.', { doc: SABADO, frase: 'My dad fixes things at weekends.', meta: 'usually' },
      '«Fixes» está en presente simple: es una costumbre, así que va en «usually».', 'Mira si el verbo lleva -ing o es una costumbre que se repite.'),
    x('genero-o-cita', '¿Pasa **ahora mismo** o es una **costumbre**?', { doc: SABADO, rot: ['ahora mismo', 'costumbre'],
      ...F(['She is singing.', 0, 'Mira el verbo: ¿tiene -ing?'], ['I sleep late on Saturdays.', 1, 'Habla de lo que hace en general.'], ['Ana is cutting the lemons.', 0, 'Mira «is» + -ing.'], ['They watch cartoons.', 1, 'Mira: el verbo no tiene -ing.'], ['He fixes things.', 1, 'La -s sin «is» es presente simple.']),
      bien: '«Is / are» + -ing es ahora.' },
      'Las oraciones con «is» y -ing pasan ahora; las de presente simple son costumbres.', 'Busca «am, is, are» seguidos de un verbo con -ing.'),
    x('mapa-margen', 'Pon al margen de qué habla cada párrafo.', { doc: SABADO,
      ...F(['el saludo y el plan', 0, 'Es el párrafo que empieza saludando.'], ['lo que hace la mamá', 1, 'Busca la palabra «mum».'], ['lo que hace el papá', 2, 'Busca la palabra «dad».'], ['lo que hacen las hermanas', 3, 'Busca «sisters».'], ['lo que hace Andrés', 4, 'Es el párrafo que dice «And me?».'], ['el almuerzo de la familia', null, 'Ningún párrafo cuenta el almuerzo.']),
      bien: 'Cada párrafo presenta a alguien.' },
      'El texto saluda, y luego cuenta lo que hacen la mamá, el papá, las hermanas y Andrés.', 'Mira de quién habla cada párrafo y qué está haciendo.'),
    x('descarta-prueba', 'Estas tres frases son falsas. Ata cada una a la oración que la desmiente.', { doc: SABADO, nums: [4], pregunta: 'Es verdad', queda: 'The sisters are making lemonade today.',
      ...T(['The sisters are painting.', 0, 'Busca qué están haciendo las hermanas.'], ['Luisa is cutting the lemons.', 1, 'Busca quién corta los limones.'], ['The sisters never watch cartoons.', 2, 'Busca qué ven normalmente.']), bien: 'Cada frase tiene su oración que la desmiente.' },
      'Las hermanas hacen limonada, quien corta es Ana y normalmente sí ven dibujos animados.', 'Busca en cada oración el nombre y el verbo de la frase falsa.'),
    x('donde-mirar', 'De cada párrafo solo ves el comienzo. Lleva cada pregunta al párrafo donde la buscarías.', { doc: SABADO,
      ...F(['What is the mum wearing?', 1, 'Busca el comienzo que habla de la persona de la pregunta.'], ['What is the dad fixing?', 2, 'Busca el comienzo que habla de la persona de la pregunta.'], ['Who is cutting the lemons?', 3, 'Piensa quiénes preparan una bebida con limones.']),
      luz: [[2, 'an old shirt'], [3, 'the bicycle'], [4, 'Ana is cutting']], bien: 'El comienzo anuncia de quién se habla.' },
      'La ropa de la mamá está en el párrafo 2, la bicicleta del papá en el 3 y los limones en el 4.', 'Piensa de qué persona o de qué cosa habla cada pregunta.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------- 3 · yesterday
  const l3 = leccion('icf-en-verbos-3', 'Yesterday', guion(
    ['Was y were', 'El pasado de «to be» es **was** (I, he, she, it) y **were** (you, we, they).'],
    ['La -ed', 'Muchos verbos forman el pasado con **-ed**: «play → played».'],
    ['Los irregulares', 'Otros cambian: **buy → bought**, **see → saw**, **take → took**.'],
    ['Did', 'Para preguntar y negar en pasado se usa **did**: «Did you go?», «He didn\'t call».']), [
    x('llena-hueco', 'Completa **según el texto** con el pasado de «to be».', { doc: FINCA, lineas: [['The weather', 'sunny.'], ['My cousins', 'there too.'], ['The stories', 'boring.'], ['The milk', 'cold: it was warm.']],
      ...F(['was', 0, '¿Cuál va con una sola cosa y dice que sí?'], ['were', 1, '¿Cuál va con varias personas y dice que sí?'], ["weren't", 2, '¿Cuál niega algo de varias cosas?'], ["wasn't", 3, '¿Cuál niega algo de una sola cosa?'], ['is', null, '«Is» es presente y el texto habla del pasado.']),
      bien: 'Was y wasn\'t con uno; were y weren\'t con varios.' },
      '«The weather was sunny», «My cousins were there», «The stories weren\'t boring» y «The milk wasn\'t cold».', 'Mira si hablas de uno o varios y si la frase afirma o niega lo que cuenta el texto.'),
    x('pon-verbo', 'Mueve cada perilla hasta el **pasado** de cada verbo.', { doc: FINCA,
      filas: [{ antes: 'Last weekend I', topes: ['visit', 'visited', 'visits'], va: 1, despues: "my grandparents' farm." }, { antes: 'After lunch we', topes: ['walked', 'walk', 'walking'], va: 0, despues: 'to the river.' }, { antes: 'Last Saturday my grandmother', topes: ['cooks', 'cooking', 'cooked'], va: 2, despues: 'rice with chicken.' }],
      mira: ['Habla de la semana pasada: revisa la terminación.', 'Habla de algo que ya pasó: revisa la terminación.', '«Last Saturday» es el sábado pasado: revisa la terminación.'], bien: 'El pasado regular termina en -ed.' },
      'Quedan «visited», «walked» y «cooked»: los tres forman el pasado con -ed.', 'Las palabras de tiempo dicen que ya pasó: busca la terminación del pasado.'),
    x('genero-o-cita', '¿El pasado es **regular** (con -ed) o **irregular**?', { doc: FINCA, rot: ['regular', 'irregular'],
      ...F(['visited', 0, 'Mira cómo termina.'], ['went', 1, 'Mira bien cómo termina.'], ['showed', 0, 'Mira cómo termina.'], ['swam', 1, 'Mira bien cómo termina.'], ['looked', 0, 'Mira cómo termina.'], ['ate', 1, 'Mira bien cómo termina.']),
      bien: 'Regular: -ed. Irregular: cambia de otra forma.' },
      '«Visited», «showed» y «looked» terminan en -ed; «went», «swam» y «ate» cambian por completo.', 'Fíjate solo en cómo termina cada verbo: ¿lleva -ed o cambia?'),
    x('pasos-del-proceso', 'Ordena lo que pasó el fin de semana.', { doc: FINCA, que: 'el fin de semana', de: 'En la finca', fija: 1, ini: [0, 3, 1, 4, 2],
      tiras: ['They got up early.', 'They saw the cows.', 'They swam in the river.', 'Grandfather told stories.', 'They went home.'],
      mira: ['Es lo primero del sábado.', 'Pasa en la mañana del sábado, antes del almuerzo.', 'Pasa después del almuerzo.', 'Pasa por la noche del sábado.', 'Es lo del domingo.'], bien: 'Sábado por la mañana, tarde, noche y domingo.' },
      'Se levantaron temprano, vieron las vacas, nadaron, oyeron cuentos y el domingo volvieron a casa.', 'Usa las palabras de tiempo del texto: morning, after lunch, evening y Sunday.'),
    x('linea-tiempo', '¿Cuándo pasa lo que dice la oración? Arrastra la marca.', { doc: FINCA, frase: 'We swam for an hour.', meta: 'in the past' },
      '«Swam» es el pasado de «swim»: ya pasó, así que va en «in the past».', 'Piensa si «swam» es presente, pasado o algo que pasa ahora.'),
    x('dice-deduce', '¿El texto la **dice**, se **deduce** (se sabe juntando pistas) o **no aparece**?', { doc: FINCA, nums: [3, 4], rot: ['lo dice', 'se deduce', 'no aparece'],
      ...F(['Tomás lost a shoe.', 0, 'Busca «lost».'], ['They were together in the evening.', 1, '¿Qué hicieron en vez de ver televisión?'], ['The river was very cold.', 2, '¿Algún párrafo habla del frío del río?'], ["They didn't watch television.", 0, 'Busca «television».']),
      luz: [[3, 'lost one of his shoes'], [4, 'my grandfather told old stories']], bien: 'Escrito, pensado con pistas o ausente.' },
      'El zapato y la televisión están escritos; que pasaron la noche juntos se deduce de los cuentos; el frío no aparece.', 'Busca cada palabra principal en los párrafos 3 y 4.'),
    x('sella-parrafo', 'Todo pasó en el texto, **EXCEPTO** una cosa. Ata cada frase a su párrafo o a «No está».', { doc: FINCA,
      ...T(['Carolina milked a cow.', 1, 'Busca «milked».'], ['They ate mangoes.', 2, 'Busca «mangoes».'], ['The grandfather told stories.', 3, 'Busca «stories».'], ['They bought a horse.', 5, '¿Algún párrafo habla de un caballo?']),
      luz: [[2, 'I milked one'], [3, 'ate mangoes'], [4, 'told old stories']], bien: 'Del caballo no se dice nada.' },
      'La vaca, los mangos y los cuentos están en los párrafos 2, 3 y 4; nadie compró un caballo.', 'Busca la palabra clave de cada frase en el texto.'),
    x('tira-referente', 'Ata cada pronombre a aquello de lo que habla.', { doc: FINCA, texto: '|My grandfather| showed us |the cows|. They were very big. He told us old stories. |My grandmother| cooked rice, and she gave us cheese.',
      ...T(['«He», en «He told us old stories»', 0, '«He» es un hombre.'], ['«They», en «They were very big»', 1, '«They» sirve para varios animales.'], ['«she», en «she gave us cheese»', 2, '«She» es una mujer.']), bien: 'He, they y she apuntan hacia atrás.' },
      '«He» es el abuelo, «they» son las vacas y «she» es la abuela.', 'Mira si el pronombre habla de un hombre, de una mujer o de varios.'),
  ]);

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
    ['icf-en-verbos-1', '«What» pregunta qué, «where» dónde y «when» cuándo.',
      Q('La respuesta es «She takes the bus». ¿Cuál es la pregunta?', ['Where does Rosa study?', 'When does Rosa start?', 'What does Rosa take to work?', 'What do you paint?'], 2, 'La respuesta dice qué toma Rosa: la pregunta usa «What», y «does» porque es una sola persona.', 'Piensa qué dato da la respuesta: una cosa, un lugar o un momento.')],
    ['icf-en-verbos-1', 'En las preguntas con «does», el verbo va sin -s.',
      Q('¿Qué pregunta sobre Marta está bien hecha?', ['Do Marta work on Mondays?', 'Does Marta works on Mondays?', 'Is Marta work on Mondays?', 'Does Marta work on Mondays?'], 3, 'Una sola persona pregunta con «Does», y el verbo queda sin -s.', 'Revisa qué palabra ayuda y cómo queda el verbo principal.')],
    ['icf-en-verbos-2', '«Am / is / are» + -ing dice lo que pasa ahora.',
      Q('¿Qué está haciendo Marta hoy?', ['Working at the clinic', 'Studying for a course', 'Painting the walls', 'Riding to work'], 1, 'El párrafo 3 dice «I am studying for a course».', 'Busca el párrafo que empieza con «Today».')],
    ['icf-en-verbos-2', 'Lo que pasa hoy se cuenta con -ing.',
      Q('¿Quién está cuidando hoy a los pacientes?', ['Marta', 'A local artist', 'The children', 'Rosa'], 3, '«Rosa is looking after my patients»: es Rosa.', 'Busca la palabra «patients» y mira quién aparece antes.')],
    ['icf-en-verbos-2', 'La terminación -ing con «is» marca el momento presente.',
      Q('¿Cuál oración habla de algo que está pasando ahora mismo?', ['I am drinking a lot of tea.', 'I ride my bicycle every day.', 'The clinic opened a new room.', 'I start at seven.'], 0, '«I am drinking» pasa ahora; las otras son costumbres o pasado.', 'Busca «am», «is» o «are» seguidos de un verbo con -ing.')],
    ['icf-en-verbos-3', '«Last month» pide el pasado.',
      Q('¿Qué pasó el mes pasado en la clínica?', ['It closed for two weeks', "It opened a children's room", 'Rosa bought a bicycle', 'Marta started to work there'], 1, 'El párrafo 4 dice «the clinic opened a new room for children».', 'Busca el párrafo que empieza con «Last month».')],
    ['icf-en-verbos-3', '«Were» es el pasado de «are».',
      Q('¿Cómo se sintieron los niños al comienzo?', ['Nervous', 'Sleepy and bored', 'Happy and noisy', 'Angry'], 0, '«They were nervous at first»: estaban nerviosos.', 'Busca la oración que dice «at first».')],
    ['icf-en-verbos-3', 'Muchos verbos tienen pasado irregular.',
      Q('En el texto, ¿cuál es el pasado de «draw» (dibujar)?', ['drawing', 'drawed', 'drew', 'draws'], 2, '«A local artist drew animals»: el pasado es «drew».', 'Busca la oración del artista en el párrafo 4.')],
  ]);
})());
