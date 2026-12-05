// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): el primero de la ruta del componente, para
// quien casi no sabe inglés. To be y pronombres; números, hora y días; el mundo cercano; órdenes, permisos y prohibiciones.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): doce cortos por lección que repiten sus palabras nuevas, dos para el
// gimnasio y la A–D. Instrucciones, pistas y explicaciones en español; las frases, en inglés muy sencillo. La evaluación usa
// otro texto con preguntas A–D.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg, guion } = ICF;
  const TR = 'Traduce esta frase', OYE = 'Escucha y arma lo que oíste', CF = 'Completa la frase', CC = 'Completa la conversación';
  const LEE = { aviso: 'Lee el aviso y responde', mensaje: 'Lee el mensaje y responde', nota: 'Lee la nota y responde', texto: 'Lee el texto y responde' };
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? OYE : TR, { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const imagen = (palabra, opciones, answer, explain, hint) => x('en-imagen', `¿Cuál es «${palabra}»?`, { palabra, opciones, answer }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const charla = (turnos, opciones, answer, explain, hint, mas = {}) => x('en-dialogo', '¿Qué respondes?', { ...mas, turnos, opciones, answer }, explain, hint);
  const lee = (texto, q, opciones, answer, explain, hint, mas = {}) => x('en-lee', LEE[texto.tipo], { texto, q, opciones, answer, ...mas }, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // ── 1 · I am, you are: el primer día de Sofía en un colegio nuevo de Pasto ─────────────────────────────────────────────
  const l1 = Object.assign(leccion('icf-en-base-1', 'I am, you are', guion(
    ['Quién', '**I** es yo, **you** tú o ustedes, **he** él, **she** ella, **it** una cosa o un animal, **we** nosotros y **they** ellos.'],
    ['Ser o estar', 'El verbo **to be** es ser o estar: **I am**, **he / she / it is**, **we / you / they are**.'],
    ['Decir que no', 'Para negar se pone **not**: «I am not», «He isn\'t», «They aren\'t».'],
    ['Preguntar', 'En la pregunta el verbo va primero: «Are you new?» Respuesta corta: «Yes, I am» o «No, I\'m not».']), [
    parejas([['sister', 'hermana'], ['brother', 'hermano'], ['friend', 'amigo'], ['teacher', 'profesor'], ['student', 'estudiante']],
      'Son las personas del primer día de clase: tu hermana, tu hermano, un amigo, el profesor y los estudiantes.', 'Escucha cada palabra; «student» y «teacher» se parecen a palabras del colegio en español.'),
    hueco(CF, ['Valentina is my friend. [[She]] is sixteen.', 'Juan and Mateo are brothers. [[They]] are from Cali.'], ['He', 'We', 'It'],
      'Valentina es mi amiga. Ella tiene dieciséis. Juan y Mateo son hermanos. Ellos son de Cali.',
      'Valentina es una mujer: «she». Juan y Mateo son dos personas: «they».', 'Antes de elegir, cuenta si se habla de una persona o de varias, y si es hombre o mujer.'),
    hueco(CF, ['I [[am]] a new student.', 'My brother [[is]] fifteen.', 'My friends [[are]] in room twelve.'], ['be', 'does'],
      'Soy un estudiante nuevo. Mi hermano tiene quince. Mis amigos están en el salón doce.',
      '«I» va con «am»; una sola persona, con «is»; varias personas, con «are».', 'Mira el sujeto de cada oración: yo, una persona o varias.'),
    arma('es-en', 'Ella es mi hermana.', 'She is my sister.', ['he', 'are', 'her'],
      '«She» es ella y con ella va «is». «My sister» es mi hermana.', 'Empieza por quién es (una mujer) y sigue con el verbo que le toca.'),
    imagen('happy', ['happy', 'sad', 'tired', 'angry'], 0,
      '«Happy» es feliz o contento. «Sad» es triste, «tired» cansado y «angry» enojado.', 'Piensa en una cara que sonríe porque algo salió bien.'),
    arma('escucha', null, 'I am very happy today.', ['is', 'sad', 'are'],
      '«I am» es yo estoy y «very happy», muy contento. «Today» es hoy.', 'Fíjate en la palabra que va justo después de «I»: con «I» el verbo es corto.'),
    arma('en-es', 'Valentina is my friend.', 'Valentina es mi amiga.', ['amigo', 'su', 'son'],
      '«My friend» es mi amigo o mi amiga; como Valentina es mujer, en español se dice «amiga».', 'En español la palabra cambia si es hombre o mujer: piensa quién es Valentina.'),
    arma('es-en', 'Él no es mi hermano.', 'He is not my brother.', ["isn't", 'are', 'she'],
      'Para negar, «not» va después de «is»: «He is not». También vale la forma corta «He isn\'t».', 'Primero quién, luego el verbo y después la palabra que niega.',
      ["He isn't my brother."]),
    charla([['Valentina', 'Hi! Are you a new student?']], ['Yes, I am.', "Yes, I'm.", 'Yes, I are.', 'Yes, you are.'], 0,
      'A «Are you…?» se responde con «I»: «Yes, I am». Con «yes» la respuesta corta no se junta.', 'Te preguntan por ti: responde con «I» y el verbo que le corresponde, sin juntarlo.',
      { lugar: 'Primer día de clases', porque: { 1: 'En la respuesta corta con «yes» el verbo no se junta con «I».', 2: 'Con «I» el verbo no es «are».', 3: 'Te preguntan por ti, no por la otra persona.' } }),
    lee({ tipo: 'mensaje', titulo: 'Sofia', t: 'Hi, Grandma! I am at my new school in Pasto. I am very happy. My teacher is Mr. López. He is very friendly. My new friend is Valentina. She is sixteen and she is very quiet. Juan and Mateo are brothers. They are always together. Love, Sofia' },
      '¿Quién es Valentina?', ['La nueva amiga de Sofía', 'La profesora de Sofía', 'La hermana de Sofía', 'La mamá de Juan'], 0,
      'El mensaje dice «My new friend is Valentina»: es su amiga nueva. El profesor es Mr. López.', 'Busca la oración donde aparece su nombre y mira la palabra que va antes.',
      { glosas: { Grandma: 'abuela', quiet: 'callada', together: 'juntos' }, porque: { 1: 'El profesor del mensaje es un hombre, Mr. López.', 2: 'El mensaje no habla de hermanas de Sofía.', 3: 'El mensaje no dice quién es la mamá de Juan.' } }),
    arma('escucha', null, 'They are my new friends.', ['is', 'he', 'friend'],
      '«They are» es ellos son; «my new friends», mis amigos nuevos, en plural.', 'Escucha el final: si son varios amigos, la palabra lleva una letra más.'),
    habla('She is my big sister.', 'Ella es mi hermana mayor.',
      '«Big sister» es la hermana mayor; «little sister», la menor.', 'Oye la frase despacio y di cada palabra; «sister» suena «síster».'),
    // Gimnasio
    hueco(CC, ['Sofia: Is Pepa a student?', "Mr. López: No, she [[isn't]]. She is the school dog.", 'Mr. López: [[Are]] you a new student?', 'Sofia: Yes, I [[am]].'], ['Is', "aren't", "I'm"],
      'Sofía: ¿Pepa es estudiante? Profesor: No, no lo es. Es la perra del colegio. ¿Eres una estudiante nueva? Sofía: Sí, lo soy.',
      'Pepa es una sola: «she isn\'t». La pregunta a Sofía es con «you»: «Are». Y «Yes, I am» no se junta.', 'Mira quién es el sujeto de cada parte; recuerda que con «yes» la respuesta corta va completa.'),
    arma('es-en', '¿Tu profesor es de Cali? No, no lo es.', "Is your teacher from Cali? No, he isn't.", ['are', 'she', 'does'],
      'La pregunta empieza con «Is» porque el profesor es uno solo; la respuesta corta con «no» sí se junta: «he isn\'t».', 'Empieza con el verbo; el profesor es un hombre y la respuesta niega.'),
    opc('¿Cuál oración está bien escrita?', ['They is my friends.', 'They are my friends.', 'They am my friends.', 'They be my friends.'], 1,
      'Con «they», que son varios, el verbo es «are».', 'Busca la forma de «to be» que va con varias personas.'),
  ]), { palabras: ['sister', 'brother', 'friend', 'teacher', 'student', 'happy', 'I am', 'she is', 'they are', "isn't"] });

  // ── 2 · Numbers, time and days: el horario del Sun Club ─────────────────────────────────────────────────────────────────
  const l2 = Object.assign(leccion('icf-en-base-2', 'Numbers, time and days', guion(
    ['Los números', 'Del 13 al 19 terminan en **-teen** (fifteen, 15); las decenas en **-ty** (fifty, 50). Las compuestas llevan guion: forty-five, 45.'],
    ['La hora', '**O\'clock** es en punto; **half past three**, las 3:30; **quarter past six**, las 6:15.'],
    ['Días y meses', 'En inglés los días y los meses se escriben con mayúscula: Monday, July.'],
    ['In, on, at', '**At** para la hora, **on** para el día, **in** para el mes y la parte del día; **from … to …** desde y hasta.']), [
    parejas([['fifteen', '15'], ['fifty', '50'], ['thirteen', '13'], ['thirty', '30'], ['twelve', '12']],
      'Las que terminan en -teen van del 13 al 19 (fifteen, thirteen); las que terminan en -ty son decenas (fifty, thirty).', 'Mira cómo termina cada palabra: -teen o -ty.'),
    arma('escucha', null, 'I am fifteen years old.', ['fifty', 'is', 'year'],
      'La edad se dice con «to be»: «I am fifteen years old», tengo quince años.', 'Escucha el número con atención: la última parte dice si es -teen o -ty.'),
    imagen('clock', ['clock', 'calendar', 'key', 'money'], 0,
      '«Clock» es el reloj; «calendar», el calendario. De esa palabra viene «o\'clock», en punto.', 'Es el objeto que tiene agujas y los números del 1 al 12.'),
    hueco(CF, ["The swimming class starts at four [[o'clock]].", 'Football starts at half [[past]] three.'], ['to', 'quarter', 'hour'],
      'La clase de natación empieza a las cuatro en punto. El fútbol empieza a las tres y media.',
      '«O\'clock» es en punto; «half past three» es la mitad de la hora después de las tres.', 'En la primera falta la palabra de «en punto»; en la segunda, la que dice que la hora ya pasó.'),
    arma('es-en', 'Son las tres y media.', "It's half past three.", ['quarter', 'to', 'four'],
      'Media hora después de las tres es «half past three». «It\'s» es la forma corta de «It is».', 'Primero la mitad, luego la palabra que dice que ya pasó y al final la hora.'),
    arma('escucha', null, 'We are open from Monday to Saturday.', ['in', 'at', 'Sunday'],
      '«From Monday to Saturday» es de lunes a sábado: «from» y «to» marcan el comienzo y el final.', 'Escucha los dos días y las dos palabras pequeñas que los unen.'),
    arma('en-es', 'The dance class is on Friday evening.', 'La clase de baile es el viernes por la noche.', ['sábado', 'mañana', 'martes'],
      '«Friday» es viernes y «evening», el final de la tarde y la noche. «Dance class» es clase de baile.', 'Busca primero el día; después, la parte del día.',
      ['El viernes por la noche es la clase de baile.']),
    hueco(CF, ['The club is closed [[on]] Sunday.', "Swimming starts [[at]] four o'clock.", 'Our holidays are [[in]] July.'], ['of', 'to', 'from'],
      'El club cierra el domingo. La natación empieza a las cuatro. Nuestras vacaciones son en julio.',
      'Con un día va «on», con una hora «at» y con un mes «in».', 'Mira qué viene después del hueco: un día, una hora o un mes.'),
    arma('es-en', 'Abrimos a las siete de la mañana.', 'We open at seven in the morning.', ['on', 'afternoon', 'opens'],
      'La hora va con «at» y la parte del día con «in the»: «at seven in the morning».', 'Recuerda qué palabra pequeña va con la hora y cuál con «morning».'),
    charla([['Recepcionista', 'Good morning! Welcome to the Sun Club.'], ['Tú', 'Hi! How much is a month at the club?'], ['Recepcionista', 'It is forty-five thousand pesos. Students pay thirty thousand. Are you a student?']],
      ['Yes, I am. I am fifteen.', 'Yes, it is.', 'At half past three.', 'On Monday.'], 0,
      'Te preguntan si eres estudiante: «Yes, I am». Así pagas thirty thousand, treinta mil.', 'Lee la última pregunta: es sobre ti, no sobre una hora ni un día.',
      { lugar: 'En la oficina del club', porque: { 1: 'Te preguntan por ti, así que la respuesta habla de «I».', 2: 'Esa respuesta dice una hora, pero te preguntaron otra cosa.', 3: 'Esa respuesta dice un día, pero te preguntaron otra cosa.' } }),
    lee({ tipo: 'aviso', titulo: 'SUN CLUB', t: "Open: Monday to Saturday, 7:00 a.m. to 8:00 p.m.\nSwimming: Monday and Wednesday at four o'clock.\nFootball: Tuesday and Thursday at half past three.\nDance: Friday at quarter past six.\nOne month: forty-five thousand pesos.\nClosed on Sunday and in July." },
      '¿Qué día es la clase de baile?', ['El viernes', 'El miércoles', 'El domingo', 'El sábado'], 0,
      'La línea «Dance: Friday at quarter past six» dice que el baile es el viernes a las 6:15.', 'Busca la palabra «Dance» y lee el día que la acompaña.',
      { porque: { 1: 'El miércoles es día de natación.', 2: 'El domingo el club está cerrado.', 3: 'El aviso no pone ninguna clase el sábado.' } }),
    habla('The club is closed in July.', 'El club cierra en julio.',
      '«Closed» es cerrado y los meses van con «in»: «in July».', 'Escúchala despacio; «July» suena «yulái».'),
    // Gimnasio
    arma('es-en', 'Los lunes, la clase de natación empieza a las cuatro y cuarto.', 'On Monday the swimming class starts at quarter past four.', ['half', 'to', 'start'],
      '«Quarter past four» es un cuarto de hora después de las cuatro. El día va con «on» y «starts» lleva -s porque la clase es una.', 'Primero el día con su palabra pequeña; la hora empieza por el cuarto.',
      ['The swimming class starts at quarter past four on Monday.']),
    hueco(CF, ['One month costs forty-five [[thousand]] pesos.', 'Students are [[fifteen]] or sixteen years old.', 'The club opens [[at]] seven [[in]] the morning.'], ['fifty', 'on', 'hundred'],
      'Un mes cuesta cuarenta y cinco mil pesos. Los estudiantes tienen quince o dieciséis años. El club abre a las siete de la mañana.',
      '«Thousand» es mil; «fifteen» es 15 (fifty sería 50, y no encaja con «or sixteen»); la hora con «at» y la mañana con «in the».', 'Revisa cada hueco: un precio en miles, una edad cercana a dieciséis y dos palabras de tiempo.'),
    opc('«The dance class starts at quarter past six.» ¿A qué hora empieza la clase de baile?', ['6:15', '6:45', '6:30', '5:15'], 0,
      '«Quarter past six» es un cuarto de hora después de las seis: las 6:15.', '«Quarter» es un cuarto de hora y «past» quiere decir que ya pasó la hora nombrada.'),
  ]), { palabras: ['fifteen', 'fifty', "o'clock", 'half past', 'quarter past', 'Monday', 'July', 'thousand', 'morning'] });

  // ── 3 · My world: la casa de Nico y su calle ───────────────────────────────────────────────────────────────────────────
  const l3 = Object.assign(leccion('icf-en-base-3', 'My world', guion(
    ['Familia y casa', 'Mother, father, sister y brother son de la familia; kitchen, bedroom y garden, de la casa.'],
    ['A, an, plural', '**A** o **an** para una sola cosa (a bed, an orange); el plural suele llevar **-s** (two bedrooms).'],
    ['There is / there are', '**There is** una cosa y **there are** varias: es «hay». Se niega con «isn\'t» y «aren\'t».'],
    ['Dónde está', '**On** encima, **under** debajo, **in** dentro, **next to** al lado.']), [
    parejas([['kitchen', 'dib:kitchen'], ['bed', 'dib:bed'], ['table', 'dib:table'], ['window', 'dib:window'], ['sofa', 'dib:sofa']],
      'Son cosas de la casa: la cocina, la cama, la mesa, la ventana y el sofá.', 'Escucha cada palabra y busca el dibujo; «sofa» suena casi igual que en español.'),
    parejas([['bedroom', 'habitación'], ['garden', 'jardín'], ['bathroom', 'baño'], ['street', 'calle'], ['bakery', 'panadería']],
      '«Bedroom» junta «bed» (cama) y «room» (cuarto); «bathroom», «bath» (baño) y «room».', 'Busca dentro de cada palabra otra que ya conoces.'),
    arma('es-en', 'Hay una cama en mi habitación.', 'There is a bed in my bedroom.', ['are', 'an', 'beds'],
      'Para una sola cosa, «hay» es «there is»: «There is a bed».', 'Cuenta: es una sola cama, así que usa la forma de «hay» para una cosa.',
      ['In my bedroom there is a bed.']),
    hueco(CF, ['[[There are]] two bedrooms in my house.', '[[There is]] a small garden.'], ['It is', 'They are', 'Is there'],
      'Hay dos habitaciones en mi casa. Hay un jardín pequeño.',
      'Dos habitaciones son varias: «There are». Un jardín es uno: «There is».', 'Cuenta lo que viene después del hueco: una cosa o varias.'),
    arma('escucha', null, 'There are four chairs in the kitchen.', ['is', 'chair', 'on'],
      'Cuatro sillas son varias: «There are four chairs». Dentro de la cocina es «in the kitchen».', 'Escucha el número: si son varias cosas, el verbo y la palabra cambian.'),
    hueco(CF, ['My shoes are [[under]] the bed.', 'The lamp is next [[to]] the window.'], ['of', 'at', 'from'],
      'Mis zapatos están debajo de la cama. La lámpara está al lado de la ventana.',
      '«Under» es debajo; «next to» es al lado y siempre lleva «to».', 'En la segunda, «next» necesita su compañera para decir al lado.'),
    arma('es-en', 'El gato está debajo de la mesa.', 'The cat is under the table.', ['on', 'are', 'in'],
      '«Está» es «is» y debajo es «under»: «The cat is under the table».', 'Piensa en la palabra de lugar que quiere decir debajo.'),
    arma('en-es', 'My grandmother is in the kitchen.', 'Mi abuela está en la cocina.', ['es', 'abuelo', 'baño'],
      '«Grandmother» es abuela y «kitchen», cocina. Para un lugar, «is» se dice «está».', 'Cuando «is» dice dónde está alguien, en español se usa «estar».'),
    charla([['Mamá', 'Hi! Where is my phone? Is it in the kitchen?']],
      ["No, it isn't. It is on the table, next to the window.", 'There are two phones.', 'Yes, I am.', 'I am in the garden.'], 0,
      'Te preguntan dónde está el teléfono: la respuesta dice un lugar con «on» y «next to».', 'La pregunta empieza con «Where»: busca la respuesta que dice dónde está la cosa.',
      { lugar: 'Por teléfono con tu mamá', porque: { 1: 'No te preguntan cuántos teléfonos hay.', 2: 'La pregunta es sobre el teléfono, no sobre ti.', 3: 'Esa respuesta dice dónde estás tú, no el teléfono.' } }),
    lee({ tipo: 'mensaje', titulo: 'Nico', t: "Hi, Mateo! This is my new house. There are three bedrooms and a big kitchen. There isn't a garage, but there is a garden with an orange tree. My room is small: there is a bed, a desk and a chair next to the window. Come on Saturday!" },
      '¿Qué NO hay en la casa nueva?', ['Un garaje', 'Un jardín', 'Una cocina grande', 'Un escritorio'], 0,
      '«There isn\'t a garage» dice que no hay garaje; sí hay jardín, cocina grande y escritorio.', 'Busca la expresión que niega que algo exista.',
      { glosas: { desk: 'escritorio', tree: 'árbol' } }),
    arma('escucha', null, 'The garden is next to the kitchen.', ['under', 'are', 'in'],
      '«Next to» es al lado de: el jardín queda al lado de la cocina.', 'Escucha las dos palabras de lugar que van juntas.'),
    habla('There is a big window in my bedroom.', 'Hay una ventana grande en mi habitación.',
      'Una sola ventana: «There is a big window».', 'Di «there is» como si fueran una sola palabra y sigue despacio.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'My house', t: "My name is Nico. I live in a small house with my family. There are two bedrooms, a kitchen, a bathroom and a living room. There isn't a garage, but there is a small garden.\nIn my room there is a bed, a desk and a big chair. My books are on the desk and my shoes are under the bed. Our cat sleeps on the chair, next to the window.\nMy grandmother is in the kitchen all morning. She makes the best soup in the world!" },
      '¿Dónde duerme el gato de Nico?', ['En la silla, al lado de la ventana', 'Debajo de la cama', 'En el escritorio', 'En la cocina'], 0,
      '«Our cat sleeps on the chair, next to the window»: duerme en la silla. Debajo de la cama están los zapatos y en el escritorio, los libros.', 'Busca la palabra «cat» y lee las palabras de lugar que la siguen.'),
    arma('es-en', 'No hay garaje, pero hay un jardín.', "There isn't a garage, but there is a garden.", ['are', 'an', 'not'],
      '«There isn\'t» niega que haya algo; «there is» dice que sí hay. Los dos son de una sola cosa.', 'La frase tiene dos partes: una niega y otra afirma; las dos hablan de una sola cosa.'),
    opc('¿Cuál oración está bien escrita?', ['There is two beds in my bedroom.', 'There are two beds in my bedroom.', 'There are a bed in my bedroom.', 'There is beds in my bedroom.'], 1,
      'Son dos camas, o sea varias: se dice «There are two beds».', 'Cuenta las camas y mira si la oración usa la forma para una cosa o para varias.'),
  ]), { palabras: ['kitchen', 'bedroom', 'garden', 'bed', 'table', 'window', 'there is', 'there are', 'under', 'next to'] });

  // ── 4 · Do it, don't do it: las reglas de la piscina Riverside ────────────────────────────────────────────────────────
  const l4 = Object.assign(leccion('icf-en-base-4', "Do it, don't do it", guion(
    ['Órdenes', 'Para pedir algo se empieza con el verbo: **Take** a shower (dúchate).'],
    ['Prohibir', '**Don\'t** + verbo prohíbe: «Don\'t run» (no corras).'],
    ['Can y must', '**Can** es poder, **can\'t** no poder; **must** es deber y **mustn\'t**, está prohibido.'],
    ['Con cortesía', '**Please** pide por favor. En un aviso, mira primero el verbo y si lleva «don\'t» o «not».']), [
    parejas([['bring', 'traer'], ['wear', 'llevar puesto'], ['leave', 'dejar'], ['swim', 'nadar'], ['run', 'correr']],
      'Son los verbos de las reglas: traer, llevar puesto, dejar, nadar y correr.', 'Escucha cada verbo y piensa en lo que se hace en una piscina.'),
    arma('es-en', 'Por favor, espera en la puerta.', 'Please wait at the door.', ['waits', 'to', 'in'],
      'Una orden empieza con el verbo solo: «Wait here». «Please» puede ir al comienzo o al final.', 'Recuerda que en una orden el verbo va sin «to» y sin -s.',
      ['Wait at the door, please.']),
    arma('escucha', null, "Don't run near the pool.", ['runs', 'not', 'to'],
      '«Don\'t» más el verbo prohíbe: no corras cerca de la piscina.', 'Escucha la primera palabra: es la que prohíbe.'),
    arma('en-es', "Don't eat in the pool.", 'No comas en la piscina.', ['come', 'playa', 'corras'],
      '«Don\'t eat» es no comas: «don\'t» convierte la orden en prohibición. «Pool» es piscina.', 'Primero traduce la palabra que prohíbe y después el verbo.',
      ['En la piscina no comas.']),
    hueco(CF, ['TOWELS: YES · GLASS BOTTLES: NO', 'You [[can]] bring a towel.', "You [[can't]] bring glass bottles."], ['cans', 'is', 'to'],
      'Toallas sí, botellas de vidrio no. Puedes traer una toalla. No puedes traer botellas de vidrio.',
      '«Can» da permiso y «can\'t» lo quita. «Can» nunca lleva -s.', 'Mira el letrero de arriba: lo que dice YES se permite y lo que dice NO, no.'),
    arma('es-en', 'Los niños deben venir con un adulto.', 'Children must come with an adult.', ['musts', 'to', 'a'],
      '«Must» es deber y va con el verbo solo. «Adult» empieza con vocal: «an adult».', 'Después de la palabra que obliga, el verbo va sin «to»; mira cómo empieza «adult».'),
    hueco(CF, ['POOL RULES', 'You [[must]] wear a swimming cap.', '[[Please]] wait for the lifeguard.'], ['musts', 'Not', 'to'],
      'Reglas de la piscina. Debes usar gorro de natación. Por favor, espera al salvavidas.',
      '«Must» obliga y no lleva -s; «Please» pide con cortesía al comienzo de la orden.', 'La primera es una obligación; la segunda, una petición amable.'),
    parejas([['No smoking', 'dib:no-smoking'], ['No phones', 'dib:no-phones'], ['No food', 'dib:no-food'], ['Wet floor', 'dib:wet-floor'], ['Exit', 'dib:exit']],
      'Son letreros sin verbo: «No» más una cosa o una acción prohíbe; «Wet floor» avisa que el piso está mojado y «Exit» es la salida.', 'Escucha cada letrero y busca la figura que lo muestra.'),
    lee({ tipo: 'aviso', titulo: 'RIVERSIDE POOL', t: "Please take a shower before you swim.\nDon't run: the floor is wet.\nYou can bring a towel and a bottle of water.\nYou can't bring glass bottles or food.\nChildren under ten must come with an adult.\nPlease wait for the lifeguard before you get in the water." },
      'Tienes ocho años. Según el aviso, ¿qué debes hacer?', ['Venir con un adulto', 'Traer comida', 'Correr con cuidado', 'Dejar la toalla en casa'], 0,
      '«Children under ten must come with an adult»: con ocho años, debes venir con un adulto.', 'Busca la regla que habla de los niños y la palabra que obliga.',
      { glosas: { shower: 'ducha', lifeguard: 'salvavidas', wet: 'mojado' }, porque: { 1: 'El aviso dice que la comida no se puede traer.', 2: 'El aviso prohíbe correr.', 3: 'El aviso permite traer toalla.' } }),
    arma('escucha', null, 'You must leave the water at six.', ['leaves', 'in', 'can'],
      '«Must leave» es debes salir: es una obligación. La hora va con «at».', 'Escucha la palabra que va antes de «leave»: dice si es permiso u obligación.'),
    charla([['Salvavidas', 'Welcome! Can you swim?']], ['Yes, I can.', 'Yes, I must.', 'Yes, you can.', "No, don't."], 0,
      'A «Can you…?» se responde con «can» y con «I»: «Yes, I can».', 'La respuesta corta repite la palabra de la pregunta y habla de ti.',
      { lugar: 'En la piscina', porque: { 1: 'Te preguntan si sabes nadar, no si estás obligado.', 2: 'Te preguntan por ti: responde con «I».', 3: 'Esa forma da una orden; no responde una pregunta.' } }),
    habla("Please don't run near the pool.", 'Por favor, no corras cerca de la piscina.',
      '«Please» suaviza la prohibición «don\'t run».', 'Escucha cómo se une «don\'t» con «run» y repítelo despacio.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'More rules', t: "Children under ten must come with an adult. You can't bring glass bottles, food or pets. You can bring a towel and a bottle of water in a plastic bag.\nCan you take photos? Yes, you can take photos of your family, but you mustn't take photos of other people without permission. Always ask first and be kind." },
      '¿Qué está prohibido según el texto?', ['Tomar fotos de otras personas sin permiso', 'Traer una toalla', 'Tomar fotos de tu familia', 'Traer agua en una bolsa plástica'], 0,
      '«You mustn\'t take photos of other people without permission»: eso está prohibido. Las fotos de tu familia sí se permiten.', 'Busca la palabra que prohíbe con «not» pegado y lee qué acción acompaña.'),
    arma('es-en', 'No puedes traer comida, pero puedes traer agua.', "You can't bring food, but you can bring water.", ['must', 'brings', 'not'],
      '«Can\'t» quita el permiso y «can» lo da. Después de los dos, el verbo va solo: «bring».', 'La frase tiene dos partes que se oponen: una sin permiso y otra con permiso.'),
    opc('Quieres un letrero que diga que no se puede usar el celular. ¿Cuál es?', ['NO PHONES', 'PHONES HERE', 'YOU CAN USE YOUR PHONE', 'CALL NOW'], 0,
      '«No» más una cosa prohíbe: «NO PHONES».', 'Busca el letrero que empieza con la palabra que prohíbe.'),
  ]), { palabras: ["don't", 'run', 'can', "can't", 'must', 'please', 'bring', 'swim', 'wait', 'towel'] });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const BIBLIOTECA = {
    id: 'icf-en-library', title: 'Welcome to the Green Library',
    ficha: { autor: 'Carla, the librarian', fuente: 'Welcome leaflet', fecha: 'August 2026' },
    paras: [
      'Hi! My name is Carla and I am the librarian. This is the Green Library, and it is new. It is next to the central park. My assistant is Pedro. He is very kind and he is from our town.',
      'We are open from Tuesday to Saturday, from nine in the morning to half past five in the afternoon. On Monday we are closed. You can call us all day.',
      "On the ground floor there is a children's room, a big table and thirty-two chairs. The computers are upstairs, next to the window. There isn't a café. There are two bathrooms near the door.",
      "You can take three books home for fifteen days. You must show your card. Don't eat in the library, and please speak quietly.",
      'On Friday at four there is story time for children under eight. It is free. Parents are welcome. Children can draw and listen to music. Come and see us!',
    ],
  };
  const Q = preg(BIBLIOTECA, 'ingles');
  return mundo('icf-en-base', 'Primeros Pasos', 'ingles', [l1, l2, l3, l4], [
    ['icf-en-base-1', '«I am» es yo soy; «he is» y «she is» hablan de una persona.',
      Q('Según el texto, ¿quién es Carla?', ['A new student', 'The librarian', 'A cook', 'A nurse'], 1, 'El primer párrafo dice «I am the librarian»: Carla es la bibliotecaria.', 'Busca la oración donde Carla habla de sí misma.')],
    ['icf-en-base-1', '«He is» habla de un hombre solo.',
      Q('¿Cuál oración sobre Pedro es verdadera según el texto?', ['He is very kind', 'He is a student', 'She is very kind', 'They are very kind'], 0, 'El texto dice «He is very kind». Pedro es el asistente y se habla de él con «he».', 'Busca lo que se dice justo después de nombrar a Pedro.')],
    ['icf-en-base-1', 'En la pregunta, el verbo «to be» va primero.',
      Q('¿Cuál es la pregunta correcta para «Carla is the librarian»?', ['Are Carla the librarian?', 'Carla is the librarian?', 'Am Carla the librarian?', 'Is Carla the librarian?'], 3, 'Carla es una persona, así que va «Is», y en la pregunta se pone al comienzo.', 'Piensa cuántas personas son y dónde va el verbo en una pregunta.')],
    ['icf-en-base-2', '«Half past five» son las cinco y media.',
      Q('¿A qué hora cierra la biblioteca por la tarde?', ['At five o\'clock', 'At half past four', 'At half past five', 'At quarter past five'], 2, 'El párrafo 2 dice «to half past five in the afternoon».', 'Busca la hora que va después de «to» en el párrafo del horario.')],
    ['icf-en-base-2', 'Los días se escriben con mayúscula: Monday es lunes.',
      Q('¿Qué día está cerrada la biblioteca?', ['On Tuesday', 'On Friday', 'On Monday', 'On Saturday'], 2, '«On Monday we are closed»: cierra los lunes.', 'Busca la palabra que significa «cerrado».')],
    ['icf-en-base-2', '«-ty» marca las decenas: thirty-two es treinta y dos.',
      Q('¿Cuántas sillas hay en la planta baja?', ['Thirty-two', 'Twenty-three', 'Thirteen', 'Twelve'], 0, 'El párrafo 3 dice «thirty-two chairs»: treinta y dos sillas.', 'Busca la palabra «chairs» y lee el número que la acompaña.')],
    ['icf-en-base-3', '«Upstairs» es arriba y «next to» al lado.',
      Q('¿Dónde están los computadores de la biblioteca?', ['Upstairs', 'On the ground floor', 'In the bathroom', 'Under the big table'], 0, 'El texto dice «The computers are upstairs»: están arriba.', 'Busca la palabra «computers».')],
    ['icf-en-base-3', '«There isn\'t» quiere decir que no hay.',
      Q('Según el texto, ¿qué NO hay en la biblioteca?', ["A children's room", 'A big table', 'Computers', 'A café'], 3, '«There isn\'t a café»: no hay cafetería.', 'Busca la expresión que niega que algo exista.')],
    ['icf-en-base-3', '«There is» va con una cosa y «there are», con varias.',
      Q('¿Cuál oración sobre la planta baja está bien escrita?', ['There are a big table.', 'There is a big table.', 'There is chairs.', 'There be a big table.'], 1, 'Es una sola mesa, así que va «There is a big table».', 'Cuenta si la oración habla de una cosa o de varias.')],
    ['icf-en-base-4', '«Must» dice lo que es obligatorio.',
      Q('¿Qué debes hacer para llevar libros a tu casa?', ['Pay for each book', 'Call Pedro on Monday', 'Eat in the library', 'Show your card'], 3, '«You must show your card»: hay que mostrar el carné.', 'Busca la oración con «must».')],
    ['icf-en-base-4', '«Please» pide algo y «quietly» es en voz baja.',
      Q('El aviso «Please speak quietly» quiere decir:', ['No se puede hablar con nadie', 'Hay que hablar muy fuerte', 'Hay que hablar en voz baja', 'Está prohibido entrar'], 2, '«Speak» es hablar y «quietly», en voz baja: se pide hacerlo así.', 'Busca qué verbo trae el aviso y qué quiere decir «quietly».')],
    ['icf-en-base-4', '«Don\'t» + verbo prohíbe.',
      Q('¿Cuál aviso resume una norma de la biblioteca?', ['You can eat here', 'Don\'t eat in the library', 'You mustn\'t show your card', 'Run to your chair'], 1, 'El párrafo 4 prohíbe comer: «Don\'t eat in the library».', 'Compara cada aviso con las reglas del párrafo 4.')],
  ]);
})());
