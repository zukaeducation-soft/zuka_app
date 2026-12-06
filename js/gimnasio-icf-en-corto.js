// Gimnasio de Inglés del Preicfes, mundo corto, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('corto-1', ['icf-en-corto-1'], 2, 'The trip to the Botanical Garden', 'Quién escribe, para qué y qué hay que hacer',
    'La profesora de Valentina escribe a los padres por una salida al Jardín Botánico. La mamá responde, después cambia la cita médica y al final queda una nota con lo que hay que llevar.', [
      ['El correo de la profesora', 'Subraya el día, lo que se pide y para cuándo.', 'en-lee', 'Lee el mensaje y responde',
        { texto: { tipo: 'mensaje', titulo: 'Email from Ms Ortiz', t: 'Dear parents, on Thursday 11A is going to visit the Botanical Garden. Please send a signed permission note before Tuesday. Students must bring lunch and a hat. Back at school at four.\nRegards, Ana Ortiz' },
          q: 'What must parents send before Tuesday?', opciones: ['A signed permission note', 'Lunch and a hat', 'Money for the bus', 'A photo of their child'], answer: 0,
          porque: { 1: 'Eso lo llevan los estudiantes el jueves.', 2: 'El correo no habla de dinero.', 3: 'El correo no pide fotos.' } },
        'El correo pide a los padres una autorización firmada antes del martes; el almuerzo y el sombrero los llevan los estudiantes.',
        ['Lee la oración que va con «before Tuesday».', 'Distingue lo que mandan los padres de lo que llevan los estudiantes.'], 'La autorización firmada.'],
      ['La respuesta de la mamá', 'Un correo formal se despide con «Regards»; lo que no se puede va con «can\'t».', 'en-hueco', 'Completa el mensaje',
        { lines: ['Dear Ms Ortiz, I\'m sorry, but Valentina [[can\'t]] go on Thursday.', 'She has a doctor\'s appointment. Can she [[bring]] her homework on Friday?', '[[Regards]], Lucía Pérez'], extra: ['Love', 'brings', 'can'],
          es: 'Estimada señora Ortiz: lo siento, pero Valentina no puede ir el jueves. Tiene cita médica. ¿Puede traer la tarea el viernes? Saludos cordiales, Lucía Pérez.' },
        '«I\'m sorry, but…» anuncia que no puede: «can\'t». Después de «can» el verbo va sin -s. A una profesora se escribe «Regards».',
        ['«I\'m sorry» anuncia una mala noticia; y es un correo a una profesora.', 'Después de «Can she» el verbo no lleva -s.'], "can't · bring · Regards"],
      ['El cambio de planes', 'Si la cita ya no es el jueves, el plan del jueves vuelve a ser posible.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'Chat, martes a las 5 p.m.', yo: 'Mamá', turnos: [['Valentina', 'Mum! The doctor changed my appointment to Friday!']],
          opciones: ['Great! So you can go on the trip on Thursday.', 'Oh no! So you can\'t go on the trip.', 'Thank you for your email, Ms Ortiz.', 'Back at four. Love, Valentina.'], answer: 0,
          porque: { 1: 'La cita ya no choca con la salida del jueves.', 2: 'Valentina no es la profesora.', 3: 'Eso es una despedida de nota, y la firma sería la de la mamá.' } },
        'La cita pasó al viernes y la salida es el jueves: ahora Valentina sí puede ir.',
        ['Compara el nuevo día de la cita con el día de la salida.', 'Busca la respuesta de una mamá que entiende el cambio.'], 'Ahora sí puede ir.'],
      ['La nota en la nevera', 'Una nota corta empieza la instrucción con el verbo.', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Volvemos a las cuatro. Trae un sombrero.', frase: 'Back at four. Bring a hat.', extra: ['brings', 'six', 'the'] },
        '«Back at four» es «volvemos a las cuatro» y la instrucción empieza con el verbo: «Bring a hat».',
        ['En una nota se dice lo mínimo: sin «we» ni «you».', 'La instrucción empieza con el verbo, sin -s.'], 'Volver a las cuatro y llevar sombrero.'],
    ], 'Valentina sí va el jueves: la mamá firmó la autorización y la cita pasó al viernes.',
    'En un mensaje busca siempre quién escribe, a quién, para qué y qué hay que hacer y cuándo.');

  reto('corto-2', ['icf-en-corto-2'], 3, 'The bicycle library', 'Idea principal, sentido figurado y razones',
    'Un artículo de una revista juvenil cuenta la historia de Wilmer, que lleva libros en bicicleta por los barrios de Ciudad Bolívar, en Bogotá. Hay que entender la idea principal, una frase con sentido figurado, su entrevista y lo que hace con los libros mojados.', [
      ['La idea principal', 'La idea principal sirve para todo el texto, no solo para una oración.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Books on two wheels', t: 'Every Saturday, Wilmer rides a bicycle with a small wooden library on the back through the hills of Ciudad Bolívar, in Bogotá. Ten years ago he had thirty books; now he has more than a thousand, most of them given by neighbours.\nChildren can borrow a book for one week. There is only one rule: when they bring it back, they have to tell Wilmer one thing they learned.' },
          q: 'What is the text mainly about?', opciones: ['A man who brings books to children by bicycle', 'How to repair a bicycle', 'A new library building in Bogotá', 'A man who sells books in the hills'], answer: 0,
          porque: { 1: 'La bicicleta sale, pero nadie la arregla.', 2: 'La biblioteca va en la bicicleta: no es un edificio.', 3: 'Los niños los piden prestados: no los compran.' } },
        'Todo el texto cuenta cómo Wilmer presta libros a los niños desde su bicicleta.',
        ['Busca la opción que sirve para los dos párrafos.', 'Revisa qué opción cambia prestar por vender o la bicicleta por un edificio.'], 'Un hombre que lleva libros en bicicleta.'],
      ['Un libro triste', 'Una frase con sentido figurado se entiende por lo que la rodea.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', t: 'On rainy days the hills are dangerous, and the books can get wet. So Wilmer covers the library with a plastic sheet and visits only the houses near the main road. "A book that stays in a box is a sad book," he says.' },
          q: 'What does Wilmer mean with "a sad book"?', opciones: ['A book that nobody reads', 'A book with a sad story', 'A wet book', 'A book about rain'], answer: 0,
          porque: { 1: 'No habla de lo que cuenta el libro.', 2: 'Habla de un libro guardado, no mojado.', 3: 'La lluvia es el contexto, no el tema del libro.' } },
        'Un libro que se queda en una caja no lo lee nadie: por eso sale a repartirlos aunque llueva.',
        ['Piensa por qué sale con la lluvia en vez de quedarse en casa con los libros.', 'Lee con cuidado dónde está el libro triste: no está mojado.'], 'Un libro que nadie lee.'],
      ['La entrevista', 'A «why» se responde con una razón.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'Entrevista para la revista del colegio', yo: 'Wilmer', turnos: [['Periodista', 'Why don\'t you ask the children for money?']],
          opciones: ['Because many families can\'t pay, and reading should be free.', 'Yes, I ask them every Saturday.', 'At ten in the morning, near the main road.', 'With my bicycle and a plastic sheet.'], answer: 0,
          porque: { 1: 'No es una pregunta de sí o no, y él no cobra.', 2: 'Eso es una hora y un lugar.', 3: 'Eso dice con qué, no por qué.' } },
        'La pregunta empieza con «why»: se responde con una razón, que empieza con «because».',
        ['Mira la primera palabra de la pregunta.', 'Descarta la hora, el «con qué» y la respuesta de sí o no.'], 'Porque leer debe ser gratis.'],
      ['Los libros mojados', 'Mira lo que exige cada hueco: un estado, el verbo de «he» y una duración.', 'en-hueco', 'Completa la frase',
        { lines: ['If a book comes back [[wet]], Wilmer does not get angry.', 'He [[tells]] the child to dry it page by page [[for]] a week.'], extra: ['dry', 'tell', 'during'],
          es: 'Si un libro vuelve mojado, Wilmer no se enoja. Le dice al niño que lo seque página por página durante una semana.' },
        'Lo que podría enojarlo es que el libro vuelva mojado; «he» lleva -s: «tells»; y una duración con número va con «for».',
        ['La primera línea habla de algo que podría molestar a Wilmer.', '«A week» es una duración con número: no se traduce «durante» palabra por palabra.'], 'wet · tells · for'],
    ], 'Wilmer presta libros gratis desde su bicicleta porque un libro guardado no lo lee nadie.',
    'Para la idea principal mira todo el texto; para una frase figurada, lo que la rodea; para un «why», la razón.');
}
