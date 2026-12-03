// Simulacro impreso 1 · Inglés (24 preguntas A–D). Formato: docs/kit-impreso/simulacros/FORMATO.md
const P = (m, q, o, r, e, d, g) => ({ m, q, o, r, e, d: d ?? null, g: g ?? null });
const T = (title, paras, g) => ({ title, paras, g: g ?? null });

module.exports = {
  textos: {
    avisos: T('Parte 1 · ¿Dónde puedes ver estos avisos o qué significan?', [
      'Lee cada aviso y elige la opción correcta.',
    ]),
    palabras: T('Parte 2 · ¿Qué palabra corresponde a cada descripción?', [
      'Lee la descripción y elige la palabra que corresponde.',
    ]),
    dialogos: T('Parte 3 · Completa las conversaciones', [
      'Lee lo que dice la primera persona y elige la respuesta más adecuada.',
    ]),
    bici: T('Parte 4 · Lee el texto «The bike repair club» y elige la palabra que falta en cada hueco', [
      'Last year, our school (1) ____ a bicycle repair club. At first, only six students came to the meetings, but now there are almost thirty. We meet every Thursday (2) ____ the afternoon, in an old classroom next to the football field.',
      'Mr. Ospina, the physics teacher, shows us how to fix brakes, chains and flat tyres. (3) ____ he started the club, many students walked to school or paid for the bus. Now some of them ride bikes that we repaired ourselves.',
      'Repairing a bike is (4) ____ than I thought, but it is also more fun. Next month we (5) ____ a small workshop for the families of our neighbourhood, so that they can learn to look after their own bicycles. Everybody is welcome, and it is completely free.',
    ]),
    vivero: T('Parte 5 · Lee el correo de Valentina y responde las preguntas', [
      'Hi Andrés,',
      'How are you? I have some news: since the beginning of the month I\'ve had a weekend job at a plant nursery near the river. It belongs to Mrs. Quintero, a friend of my mother\'s.',
      'I work on Saturdays and Sundays from eight in the morning until two in the afternoon. My main job is to water the plants and move the big pots, so I get really tired. At first I also had to answer the phone, but I was too shy to talk to the customers, so now Mrs. Quintero does that herself.',
      'The best part is learning about plants. Did you know that orchids don\'t like too much water? I killed two of them in my first week! Mrs. Quintero wasn\'t angry. She just laughed and showed me how to check the soil with my finger before watering.',
      'I\'m saving the money for a photography course that starts in January. It costs 600 000 pesos and I have already saved half of it. If everything goes well, I will have the rest by December.',
      'When you come to visit at Christmas, I\'ll take you to the nursery. You can help me with the pots! Write back soon and tell me about your new school.',
      'Hugs, Valentina',
    ]),
    calle: T('Parte 6 · Lee el texto «A street without cars» y responde las preguntas', [
      'Every Sunday morning, the main street of our town closes to cars from seven until one. For six hours, the road belongs to cyclists, skaters, runners and families with small children. The idea started three years ago as an experiment, and now the town council is discussing whether to stop it. I think that would be a serious mistake.',
      'Some shop owners say that they sell less on Sundays because drivers cannot park in front of their shops. I understand their worry, but I am not sure it is true. Last month I counted the people who went into the bakery on the corner: more than two hundred in one morning. Most of them arrived on foot or by bicycle, and many stayed to have breakfast at the tables outside. People who walk slowly see more shop windows than people who drive past.',
      'Others say that the street gets noisy and that the music and the crowds disturb the neighbours. This is a fair point, and it has an easy solution: the council could ask the groups that play music to stop at eleven, and it could put more rubbish bins along the street.',
      'For me, the most important reason to keep the car-free Sunday is not economic. It is the only time in the week when children from different neighbourhoods play together, when grandparents sit in the sun without fear of traffic, and when we remember that a street can be a place to meet and not only a place to pass through.',
      'The council will vote next Tuesday. If you agree with me, come to the meeting and say so. A town is not only what its leaders decide; it is also what its people ask for.',
    ]),
  },
  preguntas: [
    // Parte 1 · avisos
    P('icf-en-avisos', 'Where can you see this notice? "Please show your boarding pass at the gate."',
      ['In a hospital', 'At an airport', 'In a supermarket', 'At a school'], 1,
      'El «boarding pass» es el pase de abordar y «gate» es la puerta de embarque: el aviso está en un aeropuerto.', 'avisos'),
    P('icf-en-avisos', 'What does this notice mean? "Keep this medicine out of the reach of children."',
      ['Give this medicine only to children.', 'Children must carry this medicine with them.', 'This medicine is for children who live nearby.', 'Put this medicine where children cannot get it.'], 3,
      '«Out of the reach of» significa fuera del alcance: hay que guardar el medicamento donde los niños no lo alcancen.', 'avisos'),
    P('icf-en-avisos', 'A notice at the entrance of a shop says: "Please leave bicycles outside." What does it mean?',
      ['You cannot take your bicycle into the shop.', 'You can rent a bicycle here.', 'Bicycles are sold outside the shop.', 'The shop repairs bicycles outside.'], 0,
      '«Leave bicycles outside» pide dejar las bicicletas afuera: no se pueden entrar a la tienda.', 'avisos'),
    P('icf-en-avisos', 'A notice in a library says: "Books must be returned by Friday 14th. Late returns: 500 pesos per day." Which sentence is true?',
      ['You pay 500 pesos to borrow a book.', 'The library is closed on Friday 14th.', 'If you return a book on Saturday 15th, you pay 500 pesos.', 'You can keep the book until the 14th of next month.'], 2,
      'La fecha límite es el viernes 14; devolverlo el sábado 15 es un día de retraso, que cuesta 500 pesos. Prestar el libro no cuesta nada.', 'avisos'),

    // Parte 2 · vocabulario
    P('icf-en-avisos', 'People open this over their heads when it is raining. What is it?',
      ['blanket', 'ticket', 'umbrella', 'mattress'], 2,
      '«Umbrella» es el paraguas; blanket, ticket y mattress son cobija, boleto y colchón.', 'palabras'),
    P('icf-en-avisos', 'A person whose job is to write the news for a newspaper or a website is a ____.',
      ['journalist', 'librarian', 'carpenter', 'cashier'], 0,
      '«Journalist» es periodista; librarian, carpenter y cashier son bibliotecario, carpintero y cajero.', 'palabras'),
    P('icf-en-avisos', 'The meal that people usually eat in the evening, before going to bed, is ____.',
      ['breakfast', 'a snack', 'lunch', 'dinner'], 3,
      '«Dinner» es la comida de la noche; breakfast es el desayuno y lunch el almuerzo.', 'palabras'),
    P('icf-en-avisos', 'An official document that you need to travel to another country is a ____.',
      ['receipt', 'passport', 'envelope', 'menu'], 1,
      '«Passport» es el pasaporte; receipt es un recibo, envelope un sobre y menu la carta de un restaurante.', 'palabras'),

    // Parte 3 · conversaciones
    P('icf-en-dialogos', 'Complete the conversation. "I\'ve lost my phone again!" —',
      ['Oh no! When did you last have it?', 'Congratulations! That\'s great news.', 'Yes, it\'s a very nice phone.', 'I\'d like a coffee, please.'], 0,
      'Ante un problema se muestra preocupación y se ayuda a buscar: «¿cuándo lo tuviste por última vez?».', 'dialogos'),
    P('icf-en-dialogos', 'Complete the conversation. "How often do you go swimming?" —',
      ['For two hours.', 'Next Saturday.', 'Twice a week.', 'With my brother.'], 2,
      '«How often» pregunta con qué frecuencia: «twice a week», dos veces por semana. «For two hours» responde a «how long».', 'dialogos'),
    P('icf-en-dialogos', 'Complete the conversation. "Shall we take a taxi or walk?" —',
      ['Yes, we shall.', 'Let\'s walk. It isn\'t far.', 'I took a taxi yesterday.', 'It\'s ten o\'clock.'], 1,
      'La pregunta ofrece dos opciones; se responde eligiendo una y dando una razón. «Yes, we shall» no elige nada.', 'dialogos'),
    P('icf-en-dialogos', 'Complete the conversation. "I\'m afraid I can\'t come to your birthday dinner." —',
      ['Great! See you there, then.', 'Yes, I\'m afraid of dogs too.', 'Happy birthday to you!', 'That\'s a pity. Maybe next time.'], 3,
      '«I\'m afraid I can\'t» es una forma amable de decir que no puede ir; se responde lamentándolo: «qué lástima, quizá la próxima».', 'dialogos'),

    // Parte 4 · texto con huecos
    P('icf-en-gramatica', 'Choose the word or words for gap (1).',
      ['starts', 'has started', 'is starting', 'started'], 3,
      '«Last year» marca un momento terminado del pasado: pasado simple, «started».', 'bici'),
    P('icf-en-gramatica', 'Choose the word for gap (2).',
      ['on', 'in', 'at', 'by'], 1,
      'Con las partes del día se usa «in»: «in the afternoon».', 'bici'),
    P('icf-en-gramatica', 'Choose the word for gap (3).',
      ['Before', 'Because', 'Although', 'Unless'], 0,
      'Habla de cómo iban al colegio antes de que existiera el club; «Now» contrasta con ese antes: «Before he started the club».', 'bici'),
    P('icf-en-gramatica', 'Choose the word or words for gap (4).',
      ['hard', 'hardest', 'harder', 'more hard'], 2,
      'Se compara con «than» y «hard» es un adjetivo corto: comparativo «harder».', 'bici'),
    P('icf-en-gramatica', 'Choose the words for gap (5).',
      ['are going to organise', 'organised', 'have organised', 'were organising'], 0,
      '«Next month» habla de un plan futuro: «are going to organise». Las demás formas hablan de algo que ya pasó o estaba pasando.', 'bici'),

    // Parte 5 · comprensión de lectura
    P('icf-en-corto', 'What does Valentina do most of the time at work?',
      ['She answers the phone.', 'She sells orchids to the customers.', 'She waters the plants and moves heavy pots.', 'She takes photos of the plants.'], 2,
      'Lo dice el tercer párrafo: «My main job is to water the plants and move the big pots».', 'vivero'),
    P('icf-en-corto', 'Why doesn\'t Valentina answer the phone any more?',
      ['The phone at the nursery is broken.', 'Mrs. Quintero never let her answer it.', 'She has too many plants to water.', 'She was too shy to talk to the customers.'], 3,
      'Al principio contestaba, pero era demasiado tímida para hablar con los clientes, así que ahora lo hace la señora Quintero.', 'vivero'),
    P('icf-en-corto', 'How much money has Valentina saved so far?',
      ['600 000 pesos', '300 000 pesos', '150 000 pesos', '900 000 pesos'], 1,
      'El curso cuesta 600 000 pesos y ya ahorró la mitad: 300 000. Los 600 000 son el precio total, no lo ahorrado.', 'vivero'),
    P('icf-en-inferencia', 'What can we infer about Mrs. Quintero?',
      ['She is patient when Valentina makes mistakes.', 'She doesn\'t know much about orchids.', 'She is going to close the nursery in December.', 'She is Valentina\'s aunt.'], 0,
      'Cuando Valentina mató dos orquídeas, no se enojó: se rio y le enseñó a revisar la tierra. Es una amiga de la mamá, no la tía.', 'vivero'),

    // Parte 6 · lectura más larga
    P('icf-en-largo', 'What is the main purpose of the text?',
      ['To describe the history of the town\'s main street', 'To complain about the noise on Sunday mornings', 'To explain how shops can sell more on Sundays', 'To persuade readers to support the car-free Sunday'], 3,
      'El autor da razones para mantener la calle sin carros e invita al lector a ir a la reunión y decirlo: quiere convencer.', 'calle'),
    P('icf-en-inferencia', 'Why does the writer mention the bakery on the corner?',
      ['To show that the shop owners are right', 'To question the idea that shops lose customers', 'To recommend a good place to have breakfast', 'To show that the bakery needs more parking'], 1,
      'Contó más de doscientas personas en una mañana, casi todas a pie o en bicicleta: con eso pone en duda que las tiendas vendan menos.', 'calle'),
    P('icf-en-largo', 'How does the writer see the neighbours\' complaints about noise?',
      ['As completely wrong and not worth discussing', 'As a good reason to open the street to cars again', 'As reasonable and easy to solve', 'As the most important problem in the town'], 2,
      'Dice «This is a fair point» (es razonable) y propone parar la música a las once y poner más canecas.', 'calle'),
  ],
};
