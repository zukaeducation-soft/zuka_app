// Gimnasio de Inglés del Preicfes, mundo largo, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const EFRAIN = "Every Monday and Wednesday at night, Don Efraín, 70, walks to the community hall in Sogamoso. He used to drive a truck, and for forty years he signed his name with an X. Now he is in a reading class with twelve other adults. Most of them arrive tired after a long day in the fields. Still, almost nobody misses a class.\n\"I no longer ask my neighbour to read my letters,\" he says, and he shows us a notebook full of careful letters.";

  reto('largo-1', ['icf-en-largo-1'], 2, 'Reading at seventy', 'Primero la idea general, después los detalles',
    'El periódico de Sogamoso publica un artículo sobre Don Efraín, que aprende a leer a los 70 años. Lee el artículo, busca los detalles y termina la entrevista.', [
      ['La idea principal', 'Busca lo que tienen en común todas las oraciones.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Never too late', t: EFRAIN },
          q: 'What is the main idea of the article?', opciones: ['Truck drivers in Sogamoso', 'An older man who is learning to read', 'A neighbour who reads letters for others'], answer: 1, glosas: { 'community hall': 'salón comunal', fields: 'campos' },
          porque: { 0: 'Manejar un camión era su trabajo de antes: es un detalle.', 2: 'El vecino aparece en una sola oración.' } },
        'Todo el artículo cuenta que Don Efraín, a los 70, aprende a leer en una clase nocturna para adultos.',
        ['Busca la idea que sirve para todo el artículo, no solo para una oración.', 'Descarta las opciones que salen en una sola línea.'], 'Un señor mayor que aprende a leer.'],
      ['Los detalles', 'La periodista resume el artículo con otras palabras.', 'en-hueco', 'Completa la frase',
        { lines: ['Don Efraín [[used]] to sign his name with an X.', 'Today he can read his letters, so he no [[longer]] needs help.'], extra: ['uses', 'more', 'still'] },
        '«Used to» cuenta lo que hacía antes; «no longer» dice lo que ya no hace.',
        ['La primera línea habla de antes y la segunda de un cambio.', 'Las dos son formas fijas: una de dos palabras y otra que termina la expresión «no…».'], 'used to · no longer'],
      ['La última pregunta', 'La periodista quiere saber si va a seguir yendo.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'Una periodista entrevista a Don Efraín', yo: 'Don Efraín', turnos: [['Periodista', 'Are you going to stop the class when you can read the newspaper?']],
          opciones: ['No. I will still come back every Monday.', 'Yes. I used to come back every Monday.', 'No. I am no longer tired.'], answer: 0,
          porque: { 1: '«Used to» hablaría de algo que ya no hace, y no responde si va a seguir.', 2: 'No responde la pregunta: le preguntan si va a dejar la clase.' } },
        'Le preguntan si va a dejar de ir: «still» dice que seguirá igual y «come back», que volverá.',
        ['Le preguntan si va a dejar de ir: busca la respuesta que lo responde.', 'Una de las opciones habla del pasado y otra cambia de tema.'], 'Seguirá yendo a clase.'],
    ], 'El artículo trata de un señor que aprende a leer a los 70; antes firmaba con una X y ya no necesita ayuda.',
    'En un texto largo, primero la idea que sirve para todo y después los detalles, que la pregunta suele decir con otras palabras.');

  const CARTA = "Dear editor,\nI am writing to complain about the new timetable of the school cafeteria. Since March, it closes at 12:30, but the afternoon students arrive at 12:45. I understand that the staff need a break, and I want to thank them for their delicious empanadas. However, many of us travel more than an hour and arrive hungry. Last week two students in my class felt sick during the maths test.\nI think there is an easy solution: one person could stay until 1:15 on weekdays. I'm afraid that if nothing changes, more students will buy junk food outside.\nValentina Ospina, 10A";

  reto('largo-2', ['icf-en-largo-2'], 3, 'The cafeteria letter', 'Para qué escribe, con qué razones y qué pide',
    'Valentina le escribe una carta al periódico del colegio porque la cafetería cierra antes de que lleguen los de la tarde. Lee la carta, entiende sus razones, completa la respuesta del editor y el mensaje que ella manda después.', [
      ['El propósito', 'Mira la primera oración y lo que propone al final.', 'en-lee', 'Lee la carta y responde',
        { texto: { tipo: 'mensaje', titulo: 'Letters to the school newspaper', t: CARTA },
          q: "What is Valentina's main purpose?", opciones: ['To thank the staff for the empanadas', 'To complain and ask for a change in the timetable', 'To sell food outside the school', 'To explain the maths test'], answer: 1, glosas: { staff: 'el personal', 'junk food': 'comida chatarra' },
          porque: { 0: 'Agradece, pero solo de paso, antes de su queja.', 2: 'Teme que otros compren comida afuera; ella no vende nada.', 3: 'El examen es un ejemplo de lo que pasa.' } },
        'Empieza con «I am writing to complain» y termina con una propuesta: se queja y pide un cambio de horario.',
        ['Mira la primera oración y lo que propone al final.', 'Agradecer y contar un examen son partes de la carta, no su propósito.'], 'Quejarse y pedir otro horario.'],
      ['Una razón', 'Un buen argumento usa hechos.', 'en-lee', 'Lee la carta y responde',
        { texto: { tipo: 'mensaje', titulo: 'Letters to the school newspaper', t: CARTA },
          q: 'Why does Valentina mention the two students who felt sick?', opciones: ['To give a fact that supports her complaint', 'To complain about the maths teacher', 'To show that the empanadas are bad', 'To ask for a new test'], answer: 0, glosas: { hungry: 'con hambre' },
          porque: { 1: 'No dice nada del profesor.', 2: 'Al contrario: dice que son deliciosas.', 3: 'No pide repetir el examen.' } },
        'Llegar con hambre tiene consecuencias: dos estudiantes se enfermaron. Es un hecho que apoya su queja.',
        ['Piensa qué relación tiene ese hecho con la hora en que cierra la cafetería.', 'Fíjate en lo que dice justo antes: llegan con hambre.'], 'Es un hecho que apoya la queja.'],
      ['La respuesta del editor', 'El editor responde con cortesía, pero no puede decidir.', 'en-hueco', 'Completa la frase',
        { lines: ['Dear Valentina, [[thank]] you for your letter.', 'I [[understand]] your point, and I [[think]] your idea is fair.', "[[However]], I'm afraid the decision is not ours: we will send your letter to the principal."], extra: ['complain', 'Moreover', 'ask'] },
        'Agradece («thank you»), reconoce («I understand»), opina («I think») y pone el límite con «however».',
        ['Cada línea hace algo distinto: agradecer, reconocer y opinar, y al final poner un límite.', 'La última oración va en contra de lo que esperaba Valentina: escoge un conector que se oponga.'], 'thank · understand · think · However'],
      ['El mensaje al grupo', 'Valentina les cuenta a sus compañeros cómo va todo.', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Me temo que no hay respuesta, pero pedí una reunión.', frase: "I'm afraid there is no answer, but I asked for a meeting.", extra: ['scared', 'ask', 'complained'] },
        '«I\'m afraid» da la mala noticia con amabilidad; pedir algo es «ask for», aquí en pasado: «asked for».',
        ['Empieza con la expresión amable de dos palabras que no habla de miedo.', 'Pedir lleva una preposición detrás, y la acción ya pasó.'], 'Una mala noticia amable y lo que pidió.'],
    ], 'Valentina se queja con hechos y propone una solución; el editor la apoya, pero la decisión es del rector.',
    'Para leer una carta: ¿para qué escribe?, ¿con qué hechos lo apoya?, ¿qué pide? El tono se nota en cómo agradece y reconoce al otro.');
}
