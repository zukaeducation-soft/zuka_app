// Preicfes · Inglés en situación, mundos de base (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): una
// conversación ilustrada por lección, en el lugar donde esas palabras se usan. Va después de explora-sim-icf-en.js.

// ------------------------------------------------------------------------------------------------ Primeros pasos: to be
xpSuma('icf-en-base-1', {
  'Preguntar y contestar': [
    enCharla('Primer día de clase. Pon la respuesta que usa bien **am**, **is** o **are**.', ['At school', 'en el colegio', 'colegio'], ['Teacher', 'Student'], [
      enDice(0, 'Hello! Are you a new student?', '¡Hola! ¿Eres un estudiante nuevo?'), enHueco(1, 0),
      enDice(0, 'Is your sister at this school too?', '¿Tu hermana también está en este colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I is.', es: '(mal dicho)', nota: 'Con «I» siempre va «am»: «Yes, I am». «Is» es para he, she o it.' },
      { t: 'No, she isn’t.', es: 'No, ella no.', ok: 1 },
      { t: 'Yes, I am.', es: 'Sí, lo soy.', ok: 0 },
      { t: 'No, you aren’t.', es: 'No, tú no.', nota: 'Preguntan por «your sister» (ella): la respuesta habla de «she», no de «you».' },
    ], 'La respuesta cambia la persona: «Are you…?» → «I am»; «Is your sister…?» → «she is».'),
  ],
});

// ----------------------------------------------------------------------------------------------- Everyday words: tienda
xpSuma('icf-en-palabras-1', {
  'En la tienda: precios': [
    enCharla('Vas por fruta. Pon lo que dice la **vendedora** en cada momento.', ['At the market', 'en la plaza', 'mercado'], ['You', 'Seller'], [
      enDice(0, 'Good morning. How much are the apples?', 'Buenos días. ¿A cómo las manzanas?'), enHueco(1, 0),
      enDice(0, 'Can I have six, please?', '¿Me da seis, por favor?'), enHueco(1, 1),
    ], [
      { t: 'Here you are.', es: 'Aquí tiene.', ok: 1 },
      { t: 'They are red.', es: 'Son rojas.', nota: 'Dice el color. «How much» pregunta el precio, no cómo son.' },
      { t: 'They’re two dollars a kilo.', es: 'A dos dólares el kilo.', ok: 0 },
      { t: 'There are six.', es: 'Hay seis.', nota: '«How much are…?» pide un precio; «There are six» dice cuántas hay.' },
    ], '«How much…?» pide el precio; al entregar algo se dice «Here you are».'),
  ],
});

// ------------------------------------------------------------------------------------------------ Everyday words: salud
xpSuma('icf-en-palabras-2', {
  'Me duele': [
    enCharla('Estás en el consultorio. Pon lo que le contestas a la **doctora**.', ['At the doctor’s', 'en el consultorio', 'medico'], ['Doctor', 'You'], [
      enDice(0, 'Good afternoon. What’s the matter?', 'Buenas tardes. ¿Qué te pasa?'), enHueco(1, 0),
      enDice(0, 'How long have you had it?', '¿Hace cuánto lo tienes?'), enHueco(1, 1),
      enDice(0, 'Take this and drink a lot of water.', 'Toma esto y bebe mucha agua.'),
    ], [
      { t: 'Since yesterday.', es: 'Desde ayer.', ok: 1 },
      { t: 'I’m a student.', es: 'Soy estudiante.', nota: '«What’s the matter?» pregunta qué te duele o qué te pasa, no a qué te dedicas.' },
      { t: 'My head hurts.', es: 'Me duele la cabeza.', ok: 0 },
      { t: 'It’s long.', es: 'Es largo.', nota: '«How long» aquí pregunta por tiempo: desde cuándo. No pide una medida.' },
    ], '«What’s the matter?» pregunta qué te pasa; «How long…?» pide desde cuándo.'),
  ],
});

// ------------------------------------------------------------------------------------------- Everyday words: en la calle
xpSuma('icf-en-palabras-4', {
  'Cómo llegar': [
    enCharla('Un turista está perdido. Pon lo que le **contestas** en cada momento.', ['In the street', 'en la calle', 'calle'], ['Tourist', 'You'], [
      enDice(0, 'Excuse me, where is the bank?', 'Disculpe, ¿dónde queda el banco?'), enHueco(1, 0),
      enDice(0, 'Is it far?', '¿Queda lejos?'), enHueco(1, 1),
      enDice(0, 'Thanks a lot!', '¡Muchas gracias!'),
    ], [
      { t: 'No, it’s five minutes on foot.', es: 'No, queda a cinco minutos a pie.', ok: 1 },
      { t: 'It opens at nine.', es: 'Abre a las nueve.', nota: 'Dice a qué hora abre. Preguntaron dónde queda y si está lejos.' },
      { t: 'Go straight and turn left.', es: 'Siga derecho y voltee a la izquierda.', ok: 0 },
    ], 'A «Where is…?» se contesta con el camino; a «Is it far?», con la distancia o el tiempo.'),
  ],
});

// -------------------------------------------------------------------------------------------- El verbo: todos los días
xpSuma('icf-en-verbos-1', {
  'Do y does': [
    enCharla('Hablan de la rutina. Pon la respuesta con **do** o **does** según de quién se hable.', ['At home', 'en la casa', 'casa'], ['Ana', 'Ben'], [
      enDice(0, 'Do you get up early?', '¿Te levantas temprano?'), enHueco(1, 0),
      enDice(0, 'Does your brother walk to school?', '¿Tu hermano va a pie al colegio?'), enHueco(1, 1),
    ], [
      { t: 'No, he doesn’t. He takes the bus.', es: 'No. Él coge el bus.', ok: 1 },
      { t: 'Yes, I does.', es: '(mal dicho)', nota: '«Does» es solo para he, she o it. Con «I» se dice «Yes, I do».' },
      { t: 'Yes, I do. At six.', es: 'Sí. A las seis.', ok: 0 },
      { t: 'No, he don’t.', es: '(mal dicho)', nota: 'Con «he» el auxiliar es «does»: «he doesn’t», no «he don’t».' },
    ], '«Do» va con I, you, we, they; «does», con he, she, it. La respuesta corta usa el mismo.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Advice, rules and if
xpSuma('icf-en-modales-1', {
  'Should: un consejo': [
    enCharla('En el club, un amigo pide un consejo y pregunta por una regla. Pon **should** y **have to** donde van.', ['At the sports club', 'en el club deportivo', 'club'], ['Leo', 'Coach'], [
      enDice(0, 'My legs hurt after every game.', 'Me duelen las piernas después de cada partido.'), enHueco(1, 0),
      enDice(0, 'Do I have to wear a cap in the pool?', '¿Tengo que usar gorro en la piscina?'), enHueco(1, 1),
    ], [
      { t: 'Yes, you do. It’s a club rule.', es: 'Sí. Es una regla del club.', ok: 1 },
      { t: 'You should drink water.', es: 'Deberías tomar agua.', nota: 'Es un buen consejo, pero no contesta: preguntaron por una regla, y esa se responde con «have to».' },
      { t: 'You should stretch before you play.', es: 'Deberías estirar antes de jugar.', ok: 0 },
    ], '«Should» aconseja (puedes no hacerlo); «have to» obliga (es la regla).'),
  ],
});

enPistas({
  'icf-en-base-1': ['Mira de quién habla cada pregunta: de ti («you») o de tu hermana («she»).'],
  'icf-en-palabras-1': ['La primera pregunta pide un precio; en la segunda te piden que entregues algo.'],
  'icf-en-palabras-2': ['Primero cuenta qué te duele; después, desde cuándo.'],
  'icf-en-palabras-4': ['Primero el camino para llegar; después, qué tan lejos queda.'],
  'icf-en-verbos-1': ['Una pregunta habla de ti («you») y la otra de tu hermano («he»): cambia el auxiliar.'],
  'icf-en-modales-1': ['El dolor de piernas pide un consejo; el gorro de la piscina es una regla del club.'],
});
