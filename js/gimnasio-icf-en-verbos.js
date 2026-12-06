// Gimnasio de Inglés del Preicfes, mundo verbos, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('verbos-1', ['icf-en-verbos-1', 'icf-en-verbos-2'], 2, 'La panadería de Tunja', 'Costumbre o ahora mismo',
    'La familia de Juliana tiene una panadería en Tunja. Primero cuenta lo que hacen todos los días; después, un sábado lleno de clientes, lo que cada uno está haciendo en ese momento.', [
      ['Todos los días', 'Busca el verbo de abrir y mira quién va antes.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Our bakery', t: 'My family has a small bakery in Tunja. Every day my dad gets up at four and makes the bread. My mum opens the shop at six. I usually help after school, but I never work on Sundays.' },
          q: '¿Quién abre la tienda?', opciones: ['La mamá de Juliana', 'El papá de Juliana', 'Juliana', 'El abuelo de Juliana'], answer: 0,
          glosas: { bakery: 'panadería', bread: 'pan' },
          porque: { 1: 'El papá se levanta a las cuatro y hace el pan.', 2: 'Juliana ayuda después del colegio.', 3: 'El texto no nombra a ningún abuelo.' } },
        '«My mum opens the shop at six»: la mamá abre la tienda. El papá hace el pan.',
        ['Busca el verbo «opens» y mira quién está antes.', 'Cada persona de la familia tiene su tarea: lee la oración de cada una.'], 'La mamá'],
      ['El sábado', 'Hoy pasa algo distinto: lo que pasa ahora lleva dos piezas.', 'en-hueco', 'Completa la frase',
        { lines: ['Today is Saturday and the bakery is very busy.', 'Right now my dad [[is]] [[making]] cakes and I [[am]] selling bread.'], extra: ['makes', 'are', 'does'],
          es: 'Hoy es sábado y la panadería está muy llena. Ahora mismo mi papá está haciendo tortas y yo estoy vendiendo pan.' },
        '«Right now» pide «to be» más el verbo con -ing: «is making» con el papá y «am selling» con «I».',
        ['«Right now» dice que pasa en este momento: busca una forma de «to be» y un verbo con -ing.', 'Con una persona va «is» y con «I» va «am».'], 'is making · am'],
      ['La pregunta del cliente', 'El cliente pregunta por una costumbre del papá.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la panadería', yo: 'Juliana', turnos: [['Cliente', 'Hi, Juliana! Does your dad make the bread every day?']],
          opciones: ['Yes, he does. He gets up at four.', 'Yes, he is. He gets up at four.', 'Yes, he does. He get up at four.', "No, he doesn't. He gets up at four."], answer: 0,
          porque: { 1: 'La pregunta se hizo con «does», no con «is».', 2: 'Con «he» el verbo de la segunda frase lleva -s.', 3: 'El texto dice que sí lo hace todos los días.' } },
        'A «Does he…?» se responde «Yes, he does»; y con «he», «gets up» lleva -s.',
        ['Revisa dos cosas: la respuesta corta repite la palabra de la pregunta y la segunda frase habla del papá.', 'Recuerda lo que dijo Juliana sobre su papá en el primer texto.'], 'Yes, he does.'],
      ['¿Y tu hermano?', 'Es una pregunta sobre ahora: empieza con «to be».', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: '¿Tu hermano está ayudando hoy?', frase: 'Is your brother helping today?', extra: ['Does', 'help', 'are'] },
        'Lo que pasa ahora se pregunta con «Is» al comienzo y el verbo con -ing: «Is your brother helping…?».',
        ['Es algo que pasa hoy: la pregunta empieza con una forma de «to be», no con «does».', 'Tu hermano es uno solo: elige la forma de «to be» que va con él.'], 'Is your brother helping today?'],
    ], 'La mamá abre la tienda; hoy el papá está haciendo tortas y Juliana está vendiendo pan.',
    'La costumbre va con el presente simple (y su -s); lo de ahora mismo, con «am / is / are» y -ing.');

  reto('verbos-2', ['icf-en-verbos-2', 'icf-en-verbos-3'], 3, 'El correo de Sergio', 'Lo que pasó y lo que pasa ahora',
    'Sergio le escribe a su amiga Ana sobre la salida de su clase a una finca cerca de Villavicencio. Cuenta lo que hicieron el fin de semana y lo que está haciendo hoy en su casa.', [
      ['El correo', 'Lee todo el primer párrafo: la razón está después de los dos puntos.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'mensaje', titulo: 'Sergio', t: "Hi, Ana! Last weekend our class went to a farm near Villavicencio. On Saturday we got up at five and rode horses by the river. In the afternoon it was very hot, so we swam in a small lake. My friend Camilo didn't swim: he was sick, and he stayed in his room with the teacher.\nOn Sunday we ate fish and visited a cocoa farm. Now I'm at home and I'm writing a story about the trip for our English class. My mum is reading it right now!" },
          q: '¿Por qué Camilo no nadó?', opciones: ['Estaba enfermo', 'Hacía mucho frío', 'No sabía nadar', 'Estaba montando a caballo'], answer: 0,
          glosas: { rode: 'montamos', stayed: 'se quedó', cocoa: 'cacao' },
          porque: { 1: 'El texto dice que esa tarde hizo mucho calor.', 2: 'El texto no dice que Camilo no sepa nadar.', 3: 'Los caballos fueron en la mañana, y con todo el grupo.' } },
        '«Camilo didn\'t swim: he was sick»: no nadó porque estaba enfermo y se quedó en su cuarto.',
        ['Busca la oración de Camilo y lee lo que viene después de los dos puntos.', '«Sick» es una palabra del mundo de las palabras de todos los días: piensa en la enfermería.'], 'Estaba enfermo'],
      ['El fin de semana y hoy', 'Cada línea habla de un momento distinto.', 'en-hueco', 'Completa la frase',
        { lines: ['Last weekend we [[swam]] in a lake and [[visited]] a cocoa farm.', 'Right now my mum [[is]] [[reading]] my story.'], extra: ['swim', 'visit', 'was', 'reads'],
          es: 'El fin de semana pasado nadamos en un lago y visitamos una finca de cacao. Ahora mismo mi mamá está leyendo mi cuento.' },
        '«Last weekend» pide pasado: «swam» (irregular) y «visited» (con -ed). «Right now» pide «is» más -ing: «is reading».',
        ['Mira la palabra de tiempo de cada línea: una ya pasó y la otra pasa ahora.', 'El pasado de «swim» no lleva -ed; lo de ahora necesita dos piezas.'], 'swam · visited · is reading'],
      ['La videollamada', 'Ana pregunta por ahora: la respuesta cambia de tiempo.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'Videollamada con Ana', turnos: [['Ana', 'Did Camilo swim in the lake?'], ['Tú', "No, he didn't. He was sick."], ['Ana', 'Oh no! Is he OK now? What is he doing?']],
          opciones: ["Yes, he's fine. He's playing football right now.", "Yes, he's fine. He plays football right now.", "Yes, he's fine. He played football right now.", 'Yes, he was fine. He is play football.'], answer: 0,
          porque: { 1: '«Right now» no va con el presente simple.', 2: '«Right now» no va con el pasado.', 3: 'Ana pregunta por ahora, y al verbo le falta la -ing.' } },
        'Ana pregunta qué hace ahora: «He\'s playing», con «is» y -ing, va con «right now».',
        ['La pregunta es sobre este momento: busca la respuesta con las dos piezas de lo que pasa ahora.', 'Descarta las que mezclan «right now» con otro tiempo.'], "He's playing football right now."],
      ['Lo que no hicieron', 'Para negar en pasado, el verbo vuelve a su forma normal.', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'No montamos a caballo el domingo.', frase: "We didn't ride horses on Sunday.", extra: ['rode', "don't", 'in'] },
        'En pasado se niega con «didn\'t» y el verbo queda normal: «didn\'t ride». El día va con «on».',
        ['Después de la negación del pasado, el verbo no cambia; el día lleva su palabra pequeña.', 'La negación del pasado no es la del presente.'], "We didn't ride horses on Sunday."],
    ], 'Camilo no nadó porque estaba enfermo; hoy Sergio escribe un cuento y su mamá lo está leyendo.',
    'Las palabras de tiempo mandan: «last weekend» pide pasado y «right now», «is» con -ing.');
}
