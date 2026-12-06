// Gimnasio de Inglés del Preicfes, mundo dialogos, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('chat-1', ['icf-en-dialogos-1'], 2, 'First trip alone', 'La palabra que pregunta dice qué dato se responde',
    'Juan Pablo viaja solo por primera vez, de Bucaramanga a Bogotá en bus. En la terminal pregunta la hora y la duración del viaje, lee un mensaje de su mamá y, en el bus, entiende lo que pregunta otro pasajero.', [
      ['En la taquilla', 'Antes de responder, mira qué pide la palabra de pregunta.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la terminal de Bucaramanga', yo: 'Empleada', turnos: [['Juan Pablo', 'Excuse me, what time does the bus to Bogotá leave?']],
          opciones: ['At half past nine, from gate 5.', 'About nine hours.', 'In Bogotá.', 'Yes, it does.'], answer: 0,
          porque: { 1: 'Eso es cuánto dura el viaje.', 2: 'Eso es un lugar.', 3: 'No es una pregunta de sí o no.' } },
        '«What time» pide una hora: a las nueve y media, por la puerta 5.',
        ['La pregunta pide un dato concreto: fíjate en sus dos primeras palabras.', 'Descarta la duración, el lugar y la respuesta de sí o no.'], 'Una hora.'],
      ['La duración', 'Una duración se pregunta con «how long»; el bus, una sola cosa, lleva -s.', 'en-hueco', 'Completa la conversación',
        { lines: ['Juan Pablo: And how [[long]] does the trip take?', 'Empleada: About nine hours. It [[arrives]] at half past six.'], extra: ['much', 'arrive', 'time'],
          es: '—¿Y cuánto dura el viaje? —Unas nueve horas. Llega a las seis y media.' },
        '«How long» pregunta por una duración. «It» es el bus, uno solo: «arrives».',
        ['La respuesta es una cantidad de horas: ¿qué palabra va con «how» para preguntar eso?', 'El segundo hueco va después de «It»: revisa la terminación del verbo.'], 'long · arrives'],
      ['El mensaje de mamá', 'Una palabra como «not» corrige el lugar: léela con cuidado.', 'en-lee', 'Lee el mensaje y responde',
        { texto: { tipo: 'mensaje', titulo: 'Mamá', t: 'Hi, my love! Is the bus late? Text me when you get on. Your uncle is going to wait for you at the bus stop in front of the terminal, not inside. He has a black umbrella.' },
          q: 'Where will the uncle wait?', opciones: ['At the bus stop in front of the terminal', 'Inside the terminal', 'At gate 5', 'On the bus'], answer: 0,
          porque: { 1: 'El mensaje dice «not inside».', 2: 'La puerta 5 es en Bucaramanga, de donde sale el bus.', 3: 'El tío no viaja.' } },
        'El tío espera en el paradero del frente de la terminal; «not inside» descarta adentro.',
        ['Lee la oración sobre el tío; ojo con la palabra que corrige el lugar.', 'Busca dónde espera y dónde no espera.'], 'En el paradero del frente.'],
      ['En el bus', 'Escucha el auxiliar del comienzo y el verbo que va sin -s.', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'Does this bus stop in Tunja?', extra: ['do', 'stops', 'on'] },
        'Con «does», el verbo va sin -s: «Does this bus stop…?». Una ciudad va con «in».',
        ['Escucha cómo empieza la pregunta del pasajero.', 'Después del auxiliar el verbo no lleva -s.'], 'Pregunta si para en Tunja.'],
    ], 'El bus sale a las nueve y media, dura unas nueve horas y el tío lo espera en el paradero del frente.',
    'En una conversación, la palabra de pregunta (what time, how long, where, does) dice qué tipo de respuesta encaja.');

  reto('chat-2', ['icf-en-dialogos-2', 'icf-en-dialogos-3'], 3, 'At the hostel desk', 'Cortesía, sentimiento y la fórmula que encaja',
    'Isabela trabaja en la recepción de un hostal en Cartagena. Un huésped llega con un problema, escribe en el libro de visitas cómo se siente y al final ella le da un consejo para el paseo a las islas.', [
      ['La queja', 'A un pedido cortés se responde ofreciendo algo; «Not at all» solo responde a «Do you mind».', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la recepción del hostal', yo: 'Isabela', turnos: [['Huésped', 'Excuse me. The air conditioner in my room doesn\'t work, and it\'s very hot.'], ['Isabela', 'I\'m really sorry about that.'], ['Huésped', 'Could I change rooms, please?']],
          opciones: ['Of course. Would you like a room with a sea view?', 'Not at all. Go ahead.', 'Yes, I mind. Go ahead.', 'Good luck with your room!'], answer: 0,
          porque: { 1: '«Not at all» responde a «Do you mind…?», no a «Could I…?».', 2: 'Dice que sí molesta y a la vez deja pasar: se contradice.', 3: 'Eso se dice antes de un reto, no ante una queja.' } },
        'A «Could I…?» se responde que sí y se ofrece algo con «Would you like…?».',
        ['Fíjate en cómo pide el huésped: no es «Do you mind».', 'La mejor respuesta acepta y ofrece algo concreto.'], 'Aceptar y ofrecer otra habitación.'],
      ['El libro de visitas', 'Un sentimiento puede cambiar en el texto: busca el de mañana, no el de la primera noche.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Guest book', t: 'We stayed three nights. On the first night the air conditioner broke, and we were exhausted and a bit angry. But Isabela was very kind: she gave us a better room and a free breakfast.\nTomorrow we are going to visit the islands. We are excited, although my husband is worried about the sea, because he gets sick on boats.' },
          q: 'How does the husband feel about tomorrow?', opciones: ['Nervous about the boat trip', 'Angry about the room', 'Proud of the hostel', 'Tired of the islands'], answer: 0,
          porque: { 1: 'El enojo fue la primera noche, y ya pasó.', 2: 'El texto no dice que esté orgulloso.', 3: 'Todavía no han ido a las islas.' } },
        '«My husband is worried about the sea, because he gets sick on boats»: le preocupa el paseo en lancha.',
        ['Busca la palabra «although» y lee lo que dice del esposo.', '«Worried» no está en las opciones: busca otra palabra con la misma idea.'], 'Preocupado por la lancha.'],
      ['El consejo', 'Primero se pide permiso con cortesía; después se sugiere con «What if…?».', 'en-hueco', 'Completa la conversación',
        { lines: ['Isabela: Do you mind [[if]] I give you some advice?', 'Huésped: Not at [[all]].', 'Isabela: [[What if]] you sit in the middle of the boat? It moves less there.'], extra: ['when', 'Why', 'much'],
          es: '—¿Le molesta si le doy un consejo? —Para nada. —¿Y si se sienta en la mitad de la lancha? Allí se mueve menos.' },
        '«Do you mind if…?» pide permiso, «Not at all» lo da y «What if…?» sugiere una idea.',
        ['El primer hueco une «Do you mind» con lo que Isabela quiere hacer.', 'La última línea sugiere algo: no pregunta una razón.'], 'if · all · What if'],
      ['La despedida', 'A las gracias se responde «You\'re welcome»; a un viaje, se desea que salga bien.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la recepción, a la mañana siguiente', yo: 'Isabela', turnos: [['Huésped', 'Thank you! That\'s very kind of you. I think I will try.']],
          opciones: ['You\'re welcome. Have a great trip!', 'I\'m sorry to hear that.', 'Congratulations on your exam!', 'Not at all. Go ahead.'], answer: 0,
          porque: { 1: 'El huésped no dio una mala noticia.', 2: 'Nadie habló de un examen.', 3: 'Eso responde a «Do you mind…?».' } },
        'El huésped agradece y se va de paseo: «You\'re welcome» y se le desea buen viaje.',
        ['El huésped da las gracias y se va de paseo.', 'Busca la opción que responde al agradecimiento y al viaje a la vez.'], 'Con gusto, buen viaje.'],
    ], 'Isabela le cambió la habitación, entendió que el esposo teme a la lancha y le dio un consejo con cortesía.',
    'Cada situación tiene su fórmula: Could I…? se acepta, Do you mind…? se responde Not at all, y a las gracias, You\'re welcome.');
}
