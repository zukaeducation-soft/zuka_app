// Gimnasio de Inglés del Preicfes, mundo base, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('primeros-1', ['icf-en-base-1', 'icf-en-base-2'], 2, 'El campamento de Santa Marta', 'Quién es quién y a qué hora',
    'Mariana llega a un campamento de inglés en Santa Marta. Conoce a Kevin y a su hermana, lee el horario del lunes y queda con ellos para los juegos de playa.', [
      ['Las presentaciones', 'Kevin pregunta por ti: la respuesta corta habla de «I».', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'Campamento de verano en Santa Marta', turnos: [['Kevin', 'Hi! I am Kevin. Are you from Santa Marta?']],
          opciones: ["No, I'm not. I am from Bogotá.", "No, I amn't. I am from Bogotá.", "No, you aren't. I am from Bogotá.", "No, I isn't. I am from Bogotá."], answer: 0,
          porque: { 1: 'Esa forma corta no existe en inglés.', 2: 'Kevin pregunta por ti, no por él.', 3: 'Con «I» el verbo no es «is».' } },
        'A «Are you…?» se responde con «I»: «No, I\'m not». La forma corta de «I am not» es «I\'m not».',
        ['Kevin pregunta por ti: busca la respuesta que usa «I» con su verbo y la negación bien escrita.', 'Con «I» va «am»; la forma corta junta «I» y «am», y «not» queda aparte.'], "No, I'm not."],
      ['Kevin y su hermana', 'Mira de quién se habla en cada línea: una mujer, un hombre o varios.', 'en-hueco', 'Completa la frase',
        { lines: ['Kevin: This is my sister Paula. [[She]] is fourteen.', 'Kevin: Our parents [[are]] teachers in Cali.'], extra: ['He', 'is', 'They'],
          es: 'Kevin: Esta es mi hermana Paula. Ella tiene catorce. Nuestros papás son profesores en Cali.' },
        'Paula es una mujer: «she». «Our parents» son dos personas: «are».',
        ['Antes de elegir, piensa si Paula es hombre o mujer, y cuántas personas son los papás.', 'Una persona va con «is» y varias con «are»; «he» es él y «she» es ella.'], 'She · are'],
      ['El horario del lunes', 'Busca la línea de los juegos y lee la hora con calma.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'SUMMER CAMP · MONDAY', t: "Breakfast: 7:30 a.m.\nEnglish class: from eight o'clock to ten.\nBeach games: quarter past ten.\nLunch: half past twelve.\nFilm night: Monday at seven p.m." },
          q: 'Kevin te escribe: «See you at the beach games!» ¿A qué hora vas?', opciones: ['A las 10:15', 'A las 10:30', 'A las 8:00', 'A las 12:30'], answer: 0,
          porque: { 1: 'Eso sería «half past ten», media hora.', 2: 'A esa hora empieza la clase de inglés.', 3: 'A esa hora es el almuerzo.' } },
        '«Beach games: quarter past ten»: un cuarto de hora después de las diez, las 10:15.',
        ['Busca la línea de los juegos de playa y recuerda cuánto es un «quarter».', '«Quarter» es un cuarto de hora y «past» quiere decir que ya pasó la hora nombrada.'], '10:15'],
      ['Tu respuesta a Kevin', 'Primero la hora, después el día; cada uno con su palabra pequeña.', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Nos vemos a las diez y cuarto el lunes.', frase: 'See you at quarter past ten on Monday.', extra: ['half', 'in', 'to'] },
        'La hora va con «at» («at quarter past ten») y el día con «on» («on Monday»). «See you» es nos vemos.',
        ['Empieza con «nos vemos»; la hora lleva una palabra pequeña y el día otra distinta.', 'Un cuarto de hora después de las diez: la palabra del cuarto y la que dice que ya pasó.'], 'See you at quarter past ten on Monday.'],
    ], 'Mariana es de Bogotá; Paula tiene catorce y los papás son profesores; los juegos son a las 10:15.',
    'Con «to be» dices quién es cada uno, y con «at» y «on» quedas a una hora y un día.');

  reto('primeros-2', ['icf-en-base-3', 'icf-en-base-4'], 3, 'La casa de huéspedes', 'Dónde está cada cosa y qué se puede hacer',
    'En una salida del colegio a Villa de Leyva, Tomás duerme en una casa de huéspedes. Lee cómo es la casa, le escribe a su mamá y, ya de noche, tiene que decidir con las reglas de la casa si puede cocinar.', [
      ['La bienvenida', 'Lee el segundo párrafo con cuidado: la llave sale dos veces en el texto.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Casa Azul', t: "Welcome to Casa Azul! Our house is next to the main square. There are four bedrooms upstairs and a big kitchen downstairs. There isn't a TV in the bedrooms, but there is one in the living room.\nIn your bedroom there are two beds, a small table and a lamp. The towels are in the bathroom, under the window. Your key is on the table, next to the lamp.\nPlease leave the key at the door when you go out." },
          q: 'Tomás acaba de llegar. ¿Dónde encuentra la llave de su cuarto?', opciones: ['En la mesa, al lado de la lámpara', 'Debajo de la ventana del baño', 'En la puerta', 'En la sala, junto al televisor'], answer: 0,
          glosas: { upstairs: 'arriba', downstairs: 'abajo', towels: 'toallas' },
          porque: { 1: 'Debajo de la ventana están las toallas.', 2: 'En la puerta se deja la llave al salir, no se encuentra al llegar.', 3: 'El texto no pone la llave en la sala.' } },
        '«Your key is on the table, next to the lamp»: está en la mesa. La puerta es donde se deja al salir.',
        ['Busca la palabra «key» en el segundo párrafo, no en el último.', 'El último párrafo dice qué hacer al salir; tú acabas de llegar.'], 'En la mesa, al lado de la lámpara'],
      ['El mensaje a mamá', 'Cuenta las cosas y piensa si el texto dice que sí hay o que no hay.', 'en-hueco', 'Completa la frase',
        { lines: ["Mum, there [[are]] two beds in my room, but there [[isn't]] a TV.", 'My towels are [[in]] the bathroom.'], extra: ['is', "aren't", 'on'],
          es: 'Mamá, hay dos camas en mi cuarto, pero no hay televisor. Mis toallas están en el baño.' },
        'Dos camas son varias: «there are». El texto dice que en los cuartos no hay televisor: «there isn\'t». Dentro del baño es «in».',
        ['Cuenta las camas y vuelve al texto: ¿hay televisor en los cuartos?', 'Para una sola cosa que no existe va la forma de «there is» con la negación pegada.'], "are · isn't · in"],
      ['Las reglas de la casa', 'Compara la hora de Tomás con el horario de la regla que le sirve.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'HOUSE RULES', t: "Breakfast is from seven to nine.\nYou can use the kitchen from six to ten p.m.\nYou mustn't smoke in the house.\nDon't play loud music after ten.\nGuests must be in the house at eleven: the door closes then." },
          q: 'Son las 10:30 p.m. y Tomás quiere cocinar una arepa. ¿Qué dice el aviso?', opciones: ['No puede: la cocina se usa solo hasta las diez', 'Puede, si no pone música', 'Puede, porque la puerta cierra a las once', 'Debe esperar a la mañana para fumar'], answer: 0,
          glosas: { loud: 'fuerte', guests: 'huéspedes' },
          porque: { 1: 'La música es otra regla; la de la cocina tiene su propio horario.', 2: 'La puerta habla de cuándo entrar, no de la cocina.', 3: 'Fumar está prohibido en la casa a cualquier hora.' } },
        '«You can use the kitchen from six to ten p.m.»: después de las diez ya no se puede. Las otras reglas no hablan de la cocina.',
        ['Busca la regla de la cocina y mira hasta qué hora vale.', 'A las 10:30 ya pasó la hora que pone esa regla; las demás reglas hablan de otras cosas.'], 'No puede cocinar'],
      ['En la recepción', 'Doña Rosa ya respondió: escúchala y contesta según lo que dijo.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la recepción, de noche', turnos: [['Doña Rosa', 'Good night, Tomás! Can I help you?'], ['Tú', 'Yes, please. Can I use the kitchen now?'], ['Doña Rosa', "Sorry, you can't. It is half past ten. But you can have breakfast at seven."]],
          opciones: ['OK, thank you. See you in the morning!', 'Great! I can cook now.', 'OK. I must smoke in the kitchen.', 'Yes, I am.'], answer: 0,
          porque: { 1: 'Doña Rosa te dijo que ahora no se puede.', 2: 'Fumar está prohibido en la casa.', 3: 'Doña Rosa no te hizo una pregunta de sí o no sobre ti.' } },
        'Doña Rosa dice «you can\'t» y ofrece el desayuno a las siete: lo natural es aceptar con cortesía y despedirse.',
        ['Doña Rosa ya dijo que no y te ofreció otra cosa: responde con cortesía y de acuerdo con eso.', '«Can\'t» quita el permiso; descarta las respuestas que hacen lo contrario de lo que ella dijo.'], 'OK, thank you.'],
    ], 'La llave está en la mesa; hay dos camas y no hay televisor; a las 10:30 ya no se puede usar la cocina.',
    'Las palabras de lugar dicen dónde está cada cosa, y «can», «can\'t» y «must» dicen qué se puede, qué no y qué es obligatorio.');
}
