// Gimnasio de Inglés del Preicfes, mundo inferencia, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('infer-1', ['icf-en-inferencia-1'], 2, 'The new girl', 'Los gestos dicen lo que nadie dice',
    'Isabela llegó de Pasto a un colegio de Cali. Nadie dice cómo se siente, pero sus gestos sí. Lee la historia, deduce con must y might y responde como ella cuando alguien se le acerca.', [
      ['El primer día', 'Une varios gestos para saber qué siente.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'First day', t: 'Isabela arrived in Cali from Pasto in January. On her first day, she sat at the back of the class and did not speak. At break time she ate her lunch alone near the library and looked at her phone, but the screen was off. When the bell rang, she was the first to go back inside.' },
          q: 'How does Isabela probably feel?', opciones: ['Lonely in her new school', 'Proud of her phone', 'Angry with the teacher'], answer: 0, glosas: { 'break time': 'el descanso', bell: 'timbre' },
          porque: { 1: 'Ni siquiera tiene la pantalla encendida.', 2: 'El texto no dice nada de la profesora.' } },
        'Se sienta atrás, no habla, come sola y mira un teléfono apagado: son pistas de que se siente sola.',
        ['Une tres gestos: dónde se sienta, con quién come y qué hace con el teléfono.', 'Escoge la idea que puedes señalar en el texto sin inventar.'], 'Se siente sola.'],
      ['Lo que piensa Kevin', 'Mide qué tan fuerte es cada pista.', 'en-hueco', 'Completa la frase',
        { lines: ['Kevin saw her alone near the library.', 'He thought: "She [[must]] be the new girl. I know everyone in this school, and I have never seen her before."', 'She [[might]] be shy, or she [[might]] just miss her old friends.'], extra: ['is', 'does', 'proud'] },
        'Nunca la había visto: es casi seguro que es nueva («must»). Para sus sentimientos hay dos posibilidades: «might».',
        ['Una pista casi lo asegura; la otra línea deja dos posibilidades abiertas.', 'Cuando la frase dice «o esto o aquello», no es seguro.'], 'must · might · might'],
      ['Kevin se acerca', 'Responde como Isabela, con lo que sabes de ella.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En el descanso, junto a la biblioteca', yo: 'Isabela', turnos: [['Kevin', "Hi! I'm Kevin. You must be new here. Do you want to play volleyball with us?"]],
          opciones: ['Really? Thanks! I thought nobody would talk to me.', "No, thanks. I'm proud of my phone.", "I can't. My friends are waiting for me here."], answer: 0,
          porque: { 1: 'No tiene sentido: el teléfono estaba apagado y no responde la invitación.', 2: 'Acaba de llegar y come sola: todavía no tiene amigos ahí.' } },
        'Se sentía sola, así que agradece la invitación con alivio.',
        ['Recuerda cómo pasó Isabela el descanso y responde como ella.', 'Descarta la respuesta que contradice lo que sabes de su primer día.'], 'Acepta con alivio.'],
    ], 'Isabela se sentía sola; Kevin dedujo que era nueva y la invitó a jugar.',
    'Inferir es unir pistas del texto: must cuando son fuertes, might cuando hay varias posibilidades, can\'t cuando una pista lo descarta.');

  const FORO = 'The principal claims that the school cannot pay for the end-of-year trip and new computers this year. Our computer room has 15 old machines for 40 students. In my view, the trip should wait one year. A trip lasts three days, but computers help us every day.\n— Daniel, 11B\nI disagree with Daniel. For many of us, this trip is the only chance to see the sea. Moreover, we have saved money for it since tenth grade. Computers are important, but the school should look for other ways to pay for them.\n— Mariana, 11A';

  reto('infer-2', ['icf-en-inferencia-2'], 3, 'The trip or the computers?', 'Hechos, opiniones, razones y un cambio de idea',
    'En el foro del colegio, en Barranquilla, discuten si cancelar el paseo de grado once para comprar computadores. Lee las dos opiniones, separa hechos y razones, y sigue la discusión hasta que el rector pide una propuesta.', [
      ['Un hecho', 'Un hecho se comprueba; una opinión se discute.', 'en-lee', 'Lee el foro y responde',
        { texto: { tipo: 'texto', titulo: 'School forum · Should we cancel the trip?', t: FORO },
          q: 'Which sentence from the forum is a fact?', opciones: ['The trip should wait one year.', 'Our computer room has 15 old machines for 40 students.', 'Computers are important.', 'The school should look for other ways to pay.'], answer: 1, glosas: { principal: 'el rector', saved: 'ahorrado' },
          porque: { 0: '«Should» anuncia una opinión de Daniel.', 2: 'Alguien podría discutirlo: es una opinión.', 3: 'Otra vez «should»: es lo que Mariana opina.' } },
        'Los números de la sala se pueden contar; lo demás lleva «should» o es algo que se discute.',
        ['Busca la frase que se podría comprobar contando, no discutiendo.', 'Las frases con «should» dicen lo que alguien cree que se debe hacer.'], 'El dato de la sala de computadores.'],
      ['La razón de Mariana', 'Pregúntate qué problema responde cada dato.', 'en-lee', 'Lee el foro y responde',
        { texto: { tipo: 'texto', titulo: 'School forum · Should we cancel the trip?', t: FORO },
          q: 'Why does Mariana say that the students have saved money since tenth grade?', opciones: ['To give a reason why the trip should not be cancelled', 'To show that her family is rich', 'To agree with Daniel', 'To ask for new computers'], answer: 0, glosas: { chance: 'oportunidad' },
          porque: { 1: 'Habla de lo que ahorró todo el curso, no de su familia.', 2: 'Empieza diciendo «I disagree with Daniel».', 3: 'Dice que el colegio busque otra forma de pagarlos.' } },
        'El rector dice que no alcanza el dinero; Mariana responde que ellos ya ahorraron para el paseo: es una razón para no cancelarlo.',
        ['Piensa qué problema del rector responde ese dato.', 'Mira con quién está de acuerdo o en desacuerdo Mariana desde la primera oración.'], 'Es una razón para no cancelar el paseo.'],
      ['Daniel responde', 'A veces un buen argumento hace cambiar de idea.', 'en-hueco', 'Completa la frase',
        { lines: ['Mariana, yesterday I read your post and I [[changed]] my mind.', 'I still think the computers are important. However, I [[agree]] that the trip [[should]] not be cancelled.'], extra: ['change', 'agrees', 'opinion'] },
        '«Changed my mind» va en pasado como «read»; con «I», «agree» va sin -s; «should not» es lo que él cree que no se debe hacer.',
        ['La primera línea cuenta algo que ya pasó ayer.', 'Mira quién hace la acción del segundo hueco y qué forma pide el verbo que viene después del tercero.'], 'changed · agree · should'],
      ['La propuesta', 'El rector dice que los dos tienen razón.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la oficina del rector, con Daniel y Mariana', yo: 'Mariana', turnos: [['Rector', 'I read the forum. In my view, you are both right. So, what do you suggest?']],
          opciones: ['We could organise a sale to pay for some computers and keep the trip.', 'You are wrong: the computer room has 15 machines.', 'I agree with you, so we should cancel the trip.'], answer: 0,
          porque: { 1: 'Repite un hecho, pero no propone nada y además le lleva la contraria.', 2: 'Si los dos tienen razón, cancelar el paseo deja por fuera lo que ella defendía.' } },
        'El rector pide una propuesta que tenga en cuenta las dos opiniones: buscar dinero para computadores sin cancelar el paseo.',
        ['El rector pide una propuesta que tenga en cuenta a los dos.', 'Descarta lo que solo repite un dato o lo que olvida lo que defendía Mariana.'], 'Una venta para los computadores, y el paseo sigue.'],
    ], 'El dato de la sala es un hecho; Mariana da una razón para el paseo; Daniel cambia de idea y la propuesta une las dos posiciones.',
    'Separar hechos de opiniones, encontrar la razón de cada una y notar quién cambia de idea es lo que pide el examen en los textos de opinión.');
}
