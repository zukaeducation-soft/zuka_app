// Gimnasio de Inglés del Preicfes, mundo vocabulario, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('vocab-1', ['icf-en-vocabulario-1'], 2, 'A weekend job at the bakery', 'Cada verbo con su compañía',
    'Juliana, de 16 años, busca trabajo de fin de semana en Pereira. Encuentra un aviso de una panadería, habla con el dueño y el primer sábado algo le sale mal. Sigue su historia en inglés.', [
      ['El aviso', 'Lee qué tendrá que hacer quien consiga el trabajo.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'HELP WANTED · Panadería La Espiga', t: 'Are you looking for a weekend job?\nWe need someone to make coffee and tell customers about our bread.\nSaturdays and Sundays, 7 a.m. to 1 p.m. Ask for Don Hernán.' },
          q: 'What will the new worker do?', opciones: ['Make bread at night', 'Make coffee and talk to customers', "Look after Don Hernán's children"], answer: 1, glosas: { customers: 'clientes' },
          porque: { 0: 'El horario es de 7 a 1, y no dice que haga el pan.', 2: 'El aviso no habla de niños.' } },
        '«We need someone to make coffee and tell customers about our bread»: hacer café y contarles a los clientes sobre el pan.',
        ['Busca la oración que empieza con «We need someone».', 'Fíjate en los dos verbos que van después de «to».'], 'Hacer café y atender a los clientes.'],
      ['La entrevista', 'Don Hernán cuenta qué pasó con el último muchacho.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la panadería, el lunes por la tarde', yo: 'Juliana', turnos: [['Don Hernán', 'Last week I offered this job to a boy, but he said no. He wanted to work on weekdays.']],
          opciones: ['Oh, so he turned it down?', 'Oh, so he looked after it?', 'Oh, so he looked for it?'], answer: 0,
          porque: { 1: 'Así dirías que cuidó el trabajo, como a una mascota.', 2: 'Él no lo buscaba: se lo ofrecieron.' } },
        'Decir que no a una oferta es «turn down»: en pasado, «turned it down».',
        ['Decir que no a una oferta tiene su propio verbo con partícula.', 'Descarta los verbos que significan cuidar o buscar.'], 'El muchacho rechazó la oferta.'],
      ['El primer sábado', 'Juliana le cuenta a su mamá cómo le fue.', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Me sentí avergonzada, pero no me rendí.', frase: "I felt embarrassed, but I didn't give up.", otras: ['I felt embarrassed, but I did not give up.'], extra: ['embarrassing', 'down', 'did', 'not'] },
        'Quien siente la vergüenza está «embarrassed»; rendirse es «give up», y en negativo pasado, «didn\'t give up».',
        ['Hay una palabra para cómo se siente alguien y un verbo con partícula para rendirse.', 'Ojo con la terminación: -ed es lo que tú sientes, -ing lo que lo causa.'], 'Se sintió avergonzada y siguió adelante.'],
    ], 'Juliana consiguió el trabajo, que otro había rechazado, y no se rindió aunque se equivocó.',
    'En inglés muchas palabras vienen en pareja: tell me, make coffee, turn down an offer, give up. Apréndelas juntas.');

  reto('vocab-2', ['icf-en-vocabulario-2'], 3, 'The blog about the Gold Museum', 'La forma de la palabra y el conector dicen el sentido',
    'Martín, de grado 10, escribe para el blog del colegio una entrada sobre la salida al Museo del Oro en Bogotá. Lee su entrada, ayúdale con las correcciones de la profesora y con la frase final.', [
      ['La entrada', 'Compara lo que esperaban con lo que pasó.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Our trip to the Gold Museum', t: 'Most of my classmates expected a boring morning. Old objects behind glass? However, our guide, Doña Marta, was anything but boring. She asked us to walk carefully into a dark room, and suddenly the lights came on: thousands of gold pieces were shining around us. Moreover, she explained how the Muisca people made them without modern tools.\nAlthough the bus back to school was slow and hot, nobody felt bored. Only Felipe was a bit unhappy: he left his phone in the museum café.' },
          q: 'What does "However" show in the first paragraph?', opciones: ['The visit was more interesting than they expected.', 'The guide was boring, too.', 'The objects were not made of gold.', 'The students arrived late.'], answer: 0, glosas: { 'anything but': 'todo menos', shining: 'brillando' },
          porque: { 1: '«Anything but boring» dice lo contrario.', 2: 'Eran miles de piezas de oro.', 3: 'El texto no habla de la hora de llegada.' } },
        'Antes de «however» esperaban una mañana aburridora; después, la guía la cambia por completo: fue mejor de lo esperado.',
        ['Compara lo que esperaban los compañeros con lo que hizo la guía.', '«Anything but boring» es lo contrario de aburridora.'], 'La visita superó lo que esperaban.'],
      ['Las correcciones', 'La profesora le marcó cuatro palabras: decide la clase de palabra de cada hueco.', 'en-hueco', 'Completa la frase',
        { lines: ['Felipe was [[unhappy]] because he lost his phone.', 'Doña Marta explained everything very [[carefully]].', 'The film at the end was a little [[boring]], [[although]] the music was nice.'], extra: ['unhappily', 'careful', 'bored', 'moreover'] },
        'Después de «was» va un adjetivo; «explained» pide un adverbio; la película es lo que aburre; «although» une dos ideas que no cuadran dentro de la oración.',
        ['Primero decide si cada hueco pide un adjetivo, un adverbio o un conector.', 'Después de una coma, en medio de la oración, no todos los conectores encajan.'], 'unhappy · carefully · boring · although'],
      ['La pregunta de la profesora', 'En el borrador escribió «we were very boring on the bus».', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En clase, revisando el borrador', yo: 'Martín', turnos: [['Profe', 'Martín, you wrote "we were very boring on the bus". What did you really mean?']],
          opciones: ['I meant that we were bored: the trip was long.', 'I meant that we made everybody on the bus feel bored.', 'I meant that the bus was very careful.'], answer: 0,
          porque: { 1: 'Eso es lo que dice la frase equivocada, y no es lo que pasó.', 2: 'Un bus no puede ser cuidadoso, y no responde la pregunta.' } },
        '«We were boring» diría que ellos aburrían a los demás; lo que quería decir es que se sentían aburridos: «bored».',
        ['Piensa en la diferencia entre sentir aburrimiento y causarlo.', 'La frase equivocada dice algo de ellos que no pasó en el bus.'], 'Quería decir que estaban aburridos.'],
      ['La frase final', 'Martín lee en voz alta el cierre de su entrada.', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'Although the trip was long, it was not boring at all.', extra: ['however', 'bored', 'because'] },
        '«Although» une dos ideas que no cuadran en una sola oración; el viaje es «boring» o no, porque es lo que aburre.',
        ['Escucha la primera palabra: une dos ideas opuestas dentro de una oración.', 'La palabra que describe el viaje dice lo que causa, no lo que se siente.'], 'Una oración con although y boring.'],
    ], 'La visita fue mejor de lo esperado, y Martín corrigió «boring» por «bored» y escogió los conectores.',
    'El final de una palabra (-ed, -ing, -ful, -ly, un-) y el conector (however, moreover, although) cambian el sentido de todo el texto.');
}
