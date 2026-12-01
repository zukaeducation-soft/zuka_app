// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): el primero de la ruta del componente, para
// quien casi no sabe inglés. To be y pronombres; números, hora y días; el mundo cercano; órdenes, permisos y prohibiciones.
// Las instrucciones, pistas y explicaciones van en español; los textos, en inglés muy sencillo. Cada lección trabaja un texto
// original con ocho juegos (siete en la lección, uno en el gimnasio); la evaluación usa otro texto con preguntas A–D.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const CLASE = {
    id: 'icf-en-clase', title: 'My new class',
    ficha: { autor: 'A new student', fuente: 'English notebook', fecha: 'February 2026' },
    paras: [
      'Hello! I am Sofia. I am fifteen years old and I am from Pasto. Today is my first day at a new school. I am very happy, but I am a little nervous too. My bag is blue and it is full of books.',
      'This is my English teacher. His name is Mr. López. He is not very tall, and he is very friendly. He is from Cali. He is also the coach of the football team. Our class is in room twelve.',
      'The girl next to me is Valentina. She is my new friend. She is sixteen. Her favourite subject is art. We are different: she is quiet and I am talkative. Our desks are near the window.',
      'Those two boys are Juan and Mateo. They are brothers, but they are not twins. Juan is a good singer. Mateo is great at maths. They are always together. Their mother is the school nurse.',
      "And who is under the teacher's table? It is Pepa, the school dog! Is she a student? No, she isn't. But she is in every class. Are you new here too? Welcome!",
    ],
  };

  const CLUB = {
    id: 'icf-en-club', title: 'A week at the Sun Club',
    ficha: { autor: 'Sun Club', fuente: 'Information leaflet', fecha: 'January 2026' },
    paras: [
      'Welcome to the Sun Club! We are open from Monday to Saturday. On Sunday the club is closed. The doors open at seven o\'clock in the morning and close at eight in the evening. Our office is next to the main door. There is a small café with juice and fruit.',
      'Swimming classes are on Monday and Wednesday. The class starts at four o\'clock in the afternoon and finishes at five. There are twelve places in each group. Please bring your swimming cap.',
      'Football is on Tuesday and Thursday at half past three. The coach is Ana. Players are between ten and fifteen years old. Please bring water and a towel.',
      'On Friday evening there is a dance class. It starts at quarter past six. It is free for members, but visitors pay eight thousand pesos. Parents can sit and watch the class.',
      'A month at the club costs forty-five thousand pesos. Students pay thirty thousand. The first class is free in February and August.',
      'Our holidays are in July. Call us or visit the office on Saturday morning, between nine and eleven. You can call us all day. See you soon!',
    ],
  };

  const CASA = {
    id: 'icf-en-casa', title: 'My house and my street',
    ficha: { autor: 'Nico, ten years old', fuente: 'Class presentation', fecha: 'March 2026' },
    paras: [
      'My name is Nico. I live in a small house with my family: my mother, my father, my grandmother and my little sister, Luna.',
      "In our house there are two bedrooms, a kitchen, a bathroom and a living room. There isn't a garage, but there is a small garden with flowers and an orange tree.",
      'My mother is a nurse and she works at the hospital. My father is a cook in a restaurant. My grandmother is at home. She makes the best soup in the world. I love her soup.',
      'In my room there is a bed, a desk and a big chair. My books are on the desk. My shoes are under the bed. The cat sleeps on the chair, next to the window.',
      "Our street is nice. There is a bakery, a drugstore and a park. The school is opposite the park. There aren't any cinemas near here.",
      'On Sundays we walk to the park. Luna plays with other children, and I ride my bike. Then we buy bread at the bakery and go back home. It is a quiet and happy day.',
    ],
  };

  const PISCINA = {
    id: 'icf-en-piscina', title: 'Rules at the swimming pool',
    ficha: { autor: 'Riverside Pool', fuente: 'Notice board', fecha: 'June 2026' },
    paras: [
      'Welcome to the Riverside Swimming Pool. Please read these rules before you swim. They are for everybody\'s safety. We open every day at nine in the morning. Thank you.',
      'Take a shower before you get in the water. Wear a swimming cap. Long hair must be tied back. Leave your shoes in the changing room. Sunscreen is a good idea on hot days.',
      "Don't run near the pool. The floor is wet and you can fall. Don't jump from the sides. Don't push other people. Walk slowly and look where you are going.",
      "Children under ten must come with an adult. You can't bring glass bottles, food or pets. You can bring a towel and a bottle of water in a plastic bag.",
      "Can you take photos? Yes, you can take photos of your family, but you mustn't take photos of other people without permission. Always ask first and be kind.",
      'The pool closes at six. Please leave the water ten minutes before closing. If you have a problem, ask the lifeguard. He is on the red chair. Enjoy your swim!',
    ],
  };

  // ------------------------------------------------------------------------------------------------------ 1 · I am, you are
  const l1 = leccion('icf-en-base-1', 'I am, you are', guion(
    ['Quién', '**I** es yo, **you** tú o ustedes, **he** él, **she** ella, **it** una cosa o un animal, **we** nosotros y **they** ellos.'],
    ['Ser o estar', 'El verbo **to be** es ser o estar: **I am**, **he / she / it is**, **we / you / they are**.'],
    ['Decir que no', 'Para negar se pone **not**: «I am not», «He isn\'t», «They aren\'t».'],
    ['Preguntar', 'En la pregunta el verbo va primero: «Are you new?» Respuesta corta: «Yes, I am» o «No, I\'m not».']), [
    x('tira-referente', 'Ata cada pronombre a la persona de la que habla.', { doc: CLASE, texto: '|Mr. López| is the English teacher. |Juan and Mateo| are brothers. |Valentina| is my friend. He is friendly, they are together and she is quiet.',
      ...T(['«He», en «He is friendly»', 0, '«He» es para un solo hombre.'], ['«they», en «they are together»', 1, '«They» es para varias personas.'], ['«she», en «she is quiet»', 2, '«She» es para una sola mujer.']), bien: 'He, they y she apuntan a quien ya se nombró.' },
      '«He» es Mr. López, un hombre; «they» son Juan y Mateo, dos personas; y «she» es Valentina, una mujer.', 'Pregunta si el pronombre habla de un hombre, de una mujer o de varias personas.'),
    x('llena-hueco', 'Completa con la forma correcta de **to be**.', { doc: CLASE, lineas: [['I', 'fifteen years old.'], ['She', 'my new friend.'], ['They', 'brothers.']],
      ...F(['am', 0, '¿Qué forma acompaña solo a «I»?'], ['is', 1, '¿Qué forma acompaña a he, she o it?'], ['are', 2, '¿Qué forma acompaña a varias personas?'], ['be', null, '«Be» es el nombre del verbo: así no va después del sujeto.'], ['not', null, '«Not» sirve para negar y no reemplaza al verbo.']), bien: 'Se usa «am» con «I», «is» con una persona y «are» con varias.' },
      '«I» va con «am», «she» con «is» y «they», que son varios, con «are».', 'Mira quién es el sujeto: yo, una sola persona o varias.'),
    x('genero-o-cita', '¿Con qué pronombre reemplazas cada una?', { doc: CLASE, rot: ['he', 'she', 'they'],
      ...F(['Mr. López', 0, 'El texto dice «His name»: es un hombre.'], ['Valentina', 1, 'El texto la llama «the girl».'], ['Juan and Mateo', 2, 'Son dos personas: no es una sola.'], ['my mother', 1, '«Mother» es mamá.'], ['the two boys', 2, '«Boys» está en plural.'], ['my father', 0, '«Father» es papá.']),
      bien: 'He para un hombre, she para una mujer y they para varios.' },
      'Mr. López y el papá son «he»; Valentina y la mamá, «she»; Juan y Mateo y los dos niños, «they».', 'Primero cuenta si es una persona o varias; después mira si es hombre o mujer.'),
    x('subraya-rasgo', 'Subraya la oración del párrafo 5 que dice que Pepa **no** es estudiante.', { doc: CLASE, nums: [5], n: 1, va: ['5.3'],
      mira: { '5.0': 'Es la pregunta de quién está bajo la mesa.', '5.1': 'Dice quién es Pepa: la perra del colegio.', '5.2': 'Pregunta si es estudiante, pero no responde.', '5.4': 'Dice que está en todas las clases.', '5.5': 'Es una pregunta para ti.', '5.6': 'Es la bienvenida.' },
      bien: '«No, she isn\'t» es la respuesta corta negativa.', falta: 'Busca una respuesta que empiece con «No».' },
      'La respuesta corta «No, she isn\'t» niega la pregunta «Is she a student?».', 'Busca la respuesta que niega la pregunta sobre si es estudiante.'),
    x('cambia-tipo', 'Pregunta lo mismo sobre **Sofia** y responde según el texto.', { doc: CLASE, de: 'Afirmación', antes: 'Valentina is quiet.', frase: '[0] Sofia quiet? No, she [1].', rot: ['empieza la pregunta', 'respuesta corta'],
      ...F(['Is', 0, 'En la pregunta, el verbo pasa al comienzo; Sofia es una sola.'], ["isn't", 1, 'Para decir que no, «is» lleva «not».'], ['Are', null, '«Are» es para varias personas.'], ["aren't", null, '«Aren\'t» es para varias personas.']), bien: 'El verbo va primero y la respuesta lleva «not».' },
      'La pregunta empieza con «Is» porque Sofia es una persona. El texto dice que ella es conversadora: «No, she isn\'t».', 'Piensa cuántas personas son y dónde va el verbo en una pregunta.'),
    x('dice-deduce', '¿El texto la **dice**, se **deduce** (se sabe juntando pistas) o **no aparece**?', { doc: CLASE, nums: [2, 4], rot: ['lo dice', 'se deduce', 'no aparece'],
      ...F(['Mr. López is from Cali.', 0, 'Busca «Cali» en el párrafo 2.'], ['The school nurse has two sons.', 1, 'Junta «brothers» con quién es la mamá.'], ['Mr. López is married.', 2, '¿Algún párrafo habla de su familia?'], ['Juan and Mateo are not twins.', 0, 'Busca la palabra «twins».']),
      luz: [[2, 'He is from Cali'], [4, 'Their mother is the school nurse']], bien: 'Escrito, pensado con el texto o ausente.' },
      'Cali y los gemelos están escritos; que la enfermera tiene dos hijos se deduce; el matrimonio del profesor no aparece.', 'Busca cada dato en el texto. Si no está con esas palabras, mira si dos frases juntas lo muestran.'),
    x('mapa-margen', 'Pon al margen de quién habla cada párrafo.', { doc: CLASE,
      ...F(['Sofia', 0, 'Es el párrafo en primera persona: «I am».'], ['el profesor', 1, 'Busca «teacher».'], ['una amiga nueva', 2, 'Busca «my new friend».'], ['dos hermanos', 3, 'Busca «brothers».'], ['la perra del colegio', 4, 'Busca la palabra «dog».'], ['la cafetería', null, 'Ningún párrafo habla de comida.']),
      bien: 'Cada párrafo presenta a alguien.' },
      'El texto presenta a Sofia, al profesor, a Valentina, a los hermanos y a Pepa.', 'En cada párrafo, busca el nombre o la palabra que dice de quién se habla.'),
    x('sella-parrafo', 'Todo esto está en el texto, **EXCEPTO** una cosa. Ata cada frase a su párrafo o a «No está».', { doc: CLASE,
      ...T(['Sofia is from Pasto.', 0, 'Busca «Pasto».'], ['The teacher is the football coach.', 1, 'Busca «coach».'], ['Juan and Mateo are brothers.', 3, 'Busca «brothers».'], ['Valentina is a good singer.', 5, '¿Quién canta bien según el texto?']),
      luz: [[1, 'from Pasto'], [2, 'the coach of the football team'], [4, 'They are brothers']], bien: 'El que canta es Juan, no Valentina.' },
      'Pasto está en el párrafo 1, el entrenador en el 2 y los hermanos en el 4. El texto no dice que Valentina cante: canta Juan.', 'Busca la palabra clave de cada frase y mira a quién se le atribuye.'),
  ]);

  // ------------------------------------------------------------------------------------------------ 2 · números, hora y días
  const l2 = leccion('icf-en-base-2', 'Numbers, time and days', guion(
    ['Los números', 'Del 13 al 19 terminan en **-teen** (fifteen, 15); las decenas en **-ty** (fifty, 50). Las compuestas llevan guion: forty-five, 45.'],
    ['La hora', '**O\'clock** es en punto; **half past three**, las 3:30; **quarter past six**, las 6:15.'],
    ['Días y meses', 'En inglés los días y los meses se escriben con mayúscula: Monday, July.'],
    ['In, on, at', '**At** para la hora, **on** para el día, **in** para el mes y la parte del día; **from … to …** desde y hasta.']), [
    x('numero-ingles', 'Un mes en el club cuesta **forty-five** mil pesos. Arma el número **forty-five**.', { doc: CLUB, n: 45 },
      '«Forty» son las cuatro decenas y «five», las cinco unidades: el número es 45.', 'La primera palabra, terminada en -ty, dice las decenas; la segunda, las unidades.'),
    x('reloj-ingles', 'El fútbol empieza a las **half past three**. Marca esa hora.', { doc: CLUB, h: 3, m: 30 },
      '«Half past three» es la mitad de la hora después de las tres: las 3:30.', '«Half» es la mitad de una hora y «past» quiere decir que ya pasó la hora que se nombra.'),
    x('genero-o-cita', '¿Es un **día**, un **mes** o una **hora**?', { doc: CLUB, rot: ['día', 'mes', 'hora'],
      ...F(['Wednesday', 0, 'Es el que va en la mitad de la semana.'], ['August', 1, 'Se parece a «agosto».'], ['half past three', 2, 'Habla de «half», la mitad.'], ['Sunday', 0, 'El club cierra ese día.'], ['July', 1, 'Es cuando hay vacaciones.'], ["seven o'clock", 2, '«O\'clock» es en punto.']),
      bien: 'Días y meses con mayúscula; las horas, con números.' },
      'Wednesday y Sunday son días; August y July, meses; half past three y seven o\'clock, horas.', 'Las palabras que terminan en -day son días; «o\'clock» y «past» hablan de horas.'),
    x('llena-hueco', 'Completa con **on**, **at**, **in** o **from**.', { doc: CLUB, lineas: [['The club is closed', 'Sunday.'], ['The class starts', "four o'clock."], ['Our holidays are', 'July.'], ['We are open', 'Monday to Saturday.']],
      ...F(['on', 0, '¿Cuál va delante de un día?'], ['at', 1, '¿Cuál va delante de una hora?'], ['in', 2, '¿Cuál va delante de un mes?'], ['from', 3, '¿Cuál forma pareja con «to»?'], ['of', null, '«Of» quiere decir «de» y no sirve para decir cuándo.']), bien: 'Día con on, hora con at, mes con in.' },
      'Las frases quedan así: «on Sunday», «at four o\'clock», «in July» y «from Monday to Saturday».', 'Mira qué viene después del hueco: un día, una hora, un mes o una pareja con «to».'),
    x('linea-vida', 'Lleva cada actividad a la parte del día.', { doc: CLUB, rot: ['in the morning', 'in the afternoon', 'in the evening'],
      ...F(['The doors open.', 0, 'Busca a qué hora abren.'], ['The swimming class starts.', 1, 'Busca «four o\'clock».'], ['The dance class starts.', 2, 'Busca «Friday evening».'], ['You can visit the office on Saturday.', 0, 'Mira el último párrafo: «Saturday morning».']),
      luz: [[1, 'in the morning'], [2, 'in the afternoon'], [4, 'On Friday evening']], bien: 'Cada actividad en su parte del día.' },
      'Las puertas abren y se visita la oficina por la mañana, la natación es por la tarde y el baile, al anochecer.', 'Busca cada actividad y mira la palabra de tiempo que la acompaña.'),
    x('subraya-rasgo', 'Subraya la oración del párrafo 5 que dice cuánto pagan los **estudiantes**.', { doc: CLUB, nums: [5], n: 1, va: ['5.1'],
      mira: { '5.0': 'Es lo que cuesta un mes en general.', '5.2': 'Habla de una clase gratis, no del pago de estudiantes.' }, bien: 'La frase dice que los estudiantes pagan treinta mil.', falta: 'Busca la palabra «Students».' },
      'La frase «Students pay thirty thousand» dice que los estudiantes pagan treinta mil pesos.', 'Busca la palabra que significa «estudiantes» y el verbo «pay», que es pagar.'),
    x('sella-parrafo', 'Ata cada pregunta al párrafo que la responde, o a «No está».', { doc: CLUB,
      ...T(['¿Cuándo es la natación?', 1, 'Busca «Swimming».'], ['¿Qué edad tienen los de fútbol?', 2, 'Busca «years old».'], ['¿Cuánto pagan los visitantes?', 3, 'Busca «visitors».'], ['¿Dónde queda la piscina?', 6, '¿Algún párrafo dice dónde queda la piscina?']),
      luz: [[2, 'on Monday and Wednesday'], [3, 'between ten and fifteen years old'], [4, 'visitors pay eight thousand pesos']], bien: 'La piscina no se ubica en ningún párrafo.' },
      'La natación está en el párrafo 2, las edades en el 3 y el pago de visitantes en el 4; dónde queda la piscina no está.', 'Busca la palabra principal de cada pregunta en los párrafos.'),
    x('pasos-del-proceso', 'Ordena la semana del club.', { doc: CLUB, que: 'la semana', de: 'De lunes a viernes', fija: 1, ini: [0, 3, 1, 4, 2],
      tiras: ['Monday: swimming', 'Tuesday: football', 'Wednesday: swimming', 'Thursday: football', 'Friday: dance'],
      mira: ['El lunes abre la semana del club.', 'Es el día que sigue al lunes.', 'Es el día de la mitad de la semana.', 'Va después del miércoles.', 'Es el último día de clases de la semana.'], bien: 'La semana en orden, de Monday a Friday.' },
      'El orden es Monday, Tuesday, Wednesday, Thursday y Friday.', 'Di los días en voz baja desde Monday y pon cada tarjeta en su turno.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------ 3 · my world
  const l3 = leccion('icf-en-base-3', 'My world', guion(
    ['Familia y casa', 'Mother, father, sister y brother son de la familia; kitchen, bedroom y garden, de la casa.'],
    ['A, an, plural', '**A** o **an** para una sola cosa (a bed, an orange); el plural suele llevar **-s** (two bedrooms).'],
    ['There is / there are', '**There is** una cosa y **there are** varias: es «hay». Se niega con «isn\'t» y «aren\'t».'],
    ['Dónde está', '**On** encima, **under** debajo, **in** dentro, **next to** al lado.']), [
    x('genero-o-cita', '¿Es de la **familia**, de la **casa** o de la **calle**?', { doc: CASA, rot: ['familia', 'casa', 'calle'],
      ...F(['grandmother', 0, 'Busca quién cocina sopa.'], ['kitchen', 1, 'Está en el párrafo de la casa.'], ['bakery', 2, 'Se compra pan allí, en la calle.'], ['sister', 0, 'Luna es «my little ___».'], ['bathroom', 1, 'Es un cuarto de la casa.'], ['drugstore', 2, 'Es una tienda de la calle.']),
      bien: 'Personas, cuartos y lugares de la calle.' },
      'Grandmother y sister son familia; kitchen y bathroom, partes de la casa; bakery y drugstore, de la calle.', 'Busca cada palabra en el texto y mira de qué habla ese párrafo.'),
    x('tira-referente', 'Ata cada pronombre a aquello de lo que habla.', { doc: CASA, texto: '|My mother| is a nurse. |My books| are on the desk. |My father| is a cook. She is at the hospital, they are on the desk and he is in the restaurant.',
      ...T(['«She», en «She is at the hospital»', 0, '«She» es una mujer.'], ['«they», en «they are on the desk»', 1, '«They» sirve para varias cosas.'], ['«he», en «he is in the restaurant»', 2, '«He» es un hombre.']), bien: 'She, they y he apuntan hacia atrás.' },
      '«She» es la mamá, «they» son los libros y «he» es el papá.', 'Mira si el pronombre habla de una mujer, de un hombre o de varias cosas.'),
    x('llena-hueco', 'Completa las oraciones sobre la casa.', { doc: CASA, lineas: [['', 'two bedrooms.'], ['', 'a small garden.'], ['My mother is', 'nurse.'], ['The cat sleeps', 'the chair.']],
      ...F(['There are', 0, '¿Qué expresión se usa para varias cosas?'], ['There is', 1, '¿Qué expresión se usa para una sola cosa?'], ['a', 2, 'Antes de un oficio en singular va esta palabra.'], ['on', 3, 'El gato está encima de la silla.'], ["There aren't", null, 'El texto dice que sí hay.'], ['an', null, '«An» va antes de un sonido de vocal.']),
      bien: 'Varias: there are; una: there is.' },
      'Quedan así: «There are two bedrooms», «There is a small garden», «a nurse» y «on the chair».', 'Cuenta si después del hueco hay una cosa o varias.'),
    x('pon-gato', 'Pon el gato **under the table**.', { doc: CASA, meta: 'under' },
      '«Under» quiere decir debajo: el gato va debajo de la mesa.', 'Recuerda dónde dice el texto que están los zapatos: «under the bed».'),
    x('dice-deduce', '¿El texto la **dice**, se **deduce** (se sabe juntando pistas) o **no aparece**?', { doc: CASA, nums: [3, 5], rot: ['lo dice', 'se deduce', 'no aparece'],
      ...F(["Nico's father is a cook.", 0, 'Busca «cook».'], ["People can buy medicine on Nico's street.", 1, '¿Qué tienda de la calle vende remedios?'], ['The bakery sells chocolate cake.', 2, '¿Algún párrafo habla de tortas?'], ['The school is opposite the park.', 0, 'Busca «opposite».']),
      luz: [[3, 'a cook in a restaurant'], [5, 'a drugstore']], bien: 'Escrito, pensado con el texto o ausente.' },
      'El cocinero y el colegio frente al parque están escritos; que se compren remedios se deduce de la droguería; la torta no aparece.', 'Busca cada dato; si no está tal cual, piensa qué lugar de la calle sirve para eso.'),
    x('descarta-prueba', 'Estas tres frases son falsas. Ata cada una a la oración que la desmiente.', { doc: CASA, nums: [4], pregunta: 'Es verdad', queda: "Nico's room has a bed, a desk and a chair.",
      ...T(['The books are under the bed.', 1, 'Busca dónde están los libros.'], ['The shoes are on the desk.', 2, 'Busca dónde están los zapatos.'], ['The cat sleeps under the bed.', 3, 'Busca dónde duerme el gato.']), bien: 'On, under y next to cambian el lugar.' },
      'Los libros están «on the desk», los zapatos «under the bed» y el gato duerme «on the chair».', 'Busca la oración que nombra el mismo objeto y compara la palabra de lugar.'),
    x('donde-mirar', 'De cada párrafo solo ves el comienzo. Lleva cada pregunta al párrafo donde la buscarías.', { doc: CASA,
      ...F(['What is the mother\'s job?', 2, 'Busca el comienzo que habla de la mamá.'], ['Is there a garage?', 1, 'Busca el comienzo que habla de la casa.'], ['What is in the street?', 4, 'Busca el comienzo que habla de la calle.']),
      luz: [[3, 'My mother is a nurse'], [2, "There isn't a garage"], [5, 'a bakery, a drugstore and a park']], bien: 'El comienzo anuncia el tema.' },
      'El trabajo de la mamá está en el párrafo 3, el garaje en el 2 y la calle en el 5.', 'Identifica la palabra principal de la pregunta y busca qué comienzo la promete.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que la frase diga lo mismo que el texto.', { doc: CASA,
      filas: [{ antes: 'Nico lives with', topes: ['one person', 'four people', 'ten people'], va: 1 }, { antes: 'In the house there', topes: ['is a garage', 'is a garden', 'are four bedrooms'], va: 1 }],
      mira: ['Cuenta a las personas del primer párrafo sin contar a Nico.', 'Lee el párrafo 2: ¿qué hay y qué no hay?'], luz: [[1, 'my mother, my father, my grandmother and my little sister'], [2, 'there is a small garden']], bien: 'Cuatro personas y un jardín.' },
      'Nico vive con cuatro personas y en la casa hay un jardín, pero no garaje.', 'Cuenta con cuidado y compara cada opción con lo escrito.'),
  ]);

  // --------------------------------------------------------------------------------------------------- 4 · do it, don't do it
  const l4 = leccion('icf-en-base-4', "Do it, don't do it", guion(
    ['Órdenes', 'Para pedir algo se empieza con el verbo: **Take** a shower (dúchate).'],
    ['Prohibir', '**Don\'t** + verbo prohíbe: «Don\'t run» (no corras).'],
    ['Can y must', '**Can** es poder, **can\'t** no poder; **must** es deber y **mustn\'t**, está prohibido.'],
    ['Con cortesía', '**Please** pide por favor. En un aviso, mira primero el verbo y si lleva «don\'t» o «not».']), [
    x('portadas', 'Pon en cada letrero lo que quiere decir. Sobra una ficha.', { doc: PISCINA,
      portadas: [['Sign A', 'NO RUNNING'], ['Sign B', 'TAKE A SHOWER'], ['Sign C', 'YOU CAN BRING A TOWEL'], ['Sign D', 'CHILDREN MUST COME WITH AN ADULT']],
      ...F(['No corras', 0, '«No» con un verbo en -ing prohíbe esa acción.'], ['Dúchate', 1, '«Take a shower» es una orden de aseo.'], ['Puedes traer toalla', 2, 'La palabra «can» es la que da permiso.'], ['Los niños van con un adulto', 3, 'La palabra «must» es la que obliga.'], ['No traigas toalla', null, 'Ningún letrero prohíbe la toalla.']),
      bien: 'Se distingue lo que se prohíbe, se ordena, se permite y se obliga.' },
      '«No running» prohíbe correr, «Take a shower» pide ducharse, «can» permite la toalla y «must» obliga a ir con un adulto.', 'Fíjate en las palabras que mandan: No, Take, can y must.'),
    x('genero-o-cita', '¿El aviso pide **hacerlo** o **no hacerlo**?', { doc: PISCINA, rot: ['hazlo', 'no lo hagas'],
      ...F(['Take a shower.', 0, 'Empieza con el verbo y no tiene «not».'], ["Don't run.", 1, 'Mira la primera palabra.'], ['Wear a cap.', 0, 'Empieza con el verbo.'], ["Don't push.", 1, 'Mira la primera palabra.'], ['Ask the lifeguard.', 0, 'Pide que preguntes.'], ["Don't jump.", 1, 'Mira la primera palabra.']),
      bien: '«Don\'t» convierte la orden en prohibición.' },
      'Los que empiezan con el verbo piden hacerlo; los que empiezan con «Don\'t» lo prohíben.', 'La primera palabra del aviso dice si se pide o se prohíbe.'),
    x('llena-hueco', 'Completa las reglas **según el texto**.', { doc: PISCINA, lineas: [['You', 'bring a towel.'], ['You', 'bring glass bottles.'], ['Long hair', 'be tied back.'], ['', 'run near the pool.']],
      ...F(['can', 0, 'El texto permite la toalla.'], ["can't", 1, 'El texto no deja llevar vidrio.'], ['must', 2, 'El pelo largo es obligatorio recogerlo.'], ["Don't", 3, 'Correr está prohibido y la orden empieza aquí.'], ['is', null, '«Is» no va antes de «be»: sería repetir el verbo.']),
      bien: 'Can permite, can\'t prohíbe, must obliga.' },
      'Quedan así: «You can bring a towel», «You can\'t bring glass bottles», «Long hair must be tied back» y «Don\'t run».', 'Decide primero si cada regla permite, prohíbe u obliga.'),
    x('pinta-tipos', 'Pinta cada oración según lo que hace.', { doc: PISCINA, plumas: ['orden', 'prohibición', 'permiso', 'información'],
      ...P(['Wear a swimming cap.', 0, '¿Pide hacer algo, lo prohíbe, lo permite o solo cuenta?'], ["You can't bring pets.", 1, '¿Qué hace «can\'t»?'], ['You can bring a towel.', 2, '¿Qué hace «can»?'], ['The floor is wet.', 3, '¿Pide algo o describe cómo está el piso?']),
      bien: 'Orden, prohibición, permiso e información.' },
      '«Wear» ordena, «can\'t» prohíbe, «can» permite y «The floor is wet» informa.', 'Busca si hay un verbo al comienzo, un «can», un «can\'t» o solo una descripción.'),
    x('subraya-rasgo', 'Subraya la oración del párrafo 4 que dice lo que **sí** puedes traer.', { doc: PISCINA, nums: [4], n: 1, va: ['4.2'],
      mira: { '4.0': 'Habla de los niños, no de lo que se trae.', '4.1': 'Esa dice lo que no puedes traer.' }, bien: 'La oración con «You can bring» es la que da permiso.', falta: 'Busca la oración con «can» sin «not».' },
      '«You can bring a towel and a bottle of water in a plastic bag» es el permiso.', 'Hay dos oraciones con «bring»: mira cuál usa «can» y cuál «can\'t».'),
    x('sella-parrafo', 'Todas son reglas del texto, **EXCEPTO** una. Ata cada una a su párrafo o a «No está».', { doc: PISCINA,
      ...T(['Take a shower first.', 1, 'Busca «shower».'], ["Don't push other people.", 2, 'Busca «push».'], ['A child of nine needs an adult.', 3, 'Busca «under ten».'], ['Pay at the door.', 6, '¿Algún párrafo habla de pagar?']),
      luz: [[2, 'Take a shower before you get in the water'], [3, "Don't push other people"], [4, 'Children under ten must come with an adult']], bien: 'De pagar no se dice nada.' },
      'La ducha está en el párrafo 2, empujar en el 3 y los niños en el 4; el texto no habla de pagar.', 'Busca la palabra clave de cada regla; la que no aparezca es la respuesta.'),
    x('dice-deduce', '¿El texto la **dice**, se **deduce** (se sabe juntando pistas) o **no aparece**?', { doc: PISCINA, nums: [3, 6], rot: ['lo dice', 'se deduce', 'no aparece'],
      ...F(['The floor near the pool is wet.', 0, 'Busca la palabra «wet».'], ['Running there can be dangerous.', 1, 'Junta «Don\'t run» con lo que puede pasar.'], ['The water is cold.', 2, '¿Algún párrafo habla de la temperatura?'], ['The lifeguard is on the red chair.', 0, 'Busca la palabra «red».']),
      luz: [[3, 'The floor is wet and you can fall'], [6, 'He is on the red chair']], bien: 'Escrito, pensado con el texto o ausente.' },
      'El piso mojado y la silla roja están escritos; que correr es peligroso se deduce; el agua fría no aparece.', 'Busca cada dato; para lo que no está escrito, mira qué consecuencia menciona el texto.'),
    x('linea-vida', 'Lleva cada regla a su momento.', { doc: PISCINA, rot: ['antes de nadar', 'junto a la piscina', 'al salir'],
      ...F(['Read the rules.', 0, 'El primer párrafo dice cuándo leerlas.'], ['Take a shower.', 0, 'Mira «before you get in the water».'], ["Don't push people.", 1, 'Es una regla del borde de la piscina.'], ['Leave the water before six.', 2, 'Es lo que se hace cuando cierran.']),
      luz: [[1, 'before you swim'], [6, 'The pool closes at six']], bien: 'Cada regla en su momento: antes, durante y al final.' },
      'Leer las reglas y ducharse van antes; no empujar, junto a la piscina; salir del agua, al final.', 'Busca las palabras «before» y «closes», que marcan el momento.'),
  ]);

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
