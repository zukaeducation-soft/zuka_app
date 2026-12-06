// Gimnasio de Inglés del Preicfes, mundo modales, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('modales-1', ['icf-en-modales-1', 'icf-en-modales-2'], 2, 'El campamento en el parque', 'Regla, consejo o condición',
    'La clase de Santiago acampa una noche en un parque natural cerca de Bogotá. Lee las reglas del campamento, pregunta qué tiene que llevar y escucha los planes de la profesora por si llueve.', [
      ['Las reglas', 'Distingue la palabra que obliga, la que prohíbe, la que libera y la que aconseja.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'CAMPING RULES', t: "All campers have to stay with their group.\nYou mustn't make fires.\nYou don't have to bring a tent: the park gives you one.\nYou should bring a jacket: nights are cold." },
          q: '¿Cuál de estas cosas es solo un consejo?', opciones: ['Llevar una chaqueta', 'Quedarse con el grupo', 'No hacer fogatas', 'Recibir una carpa del parque'], answer: 0,
          glosas: { campers: 'campistas', fires: 'fogatas', tent: 'carpa' },
          porque: { 1: 'Esa regla va con «have to»: es obligatoria.', 2: 'Esa regla va con «mustn\'t»: es una prohibición.', 3: 'Eso es lo que hace el parque, no un consejo para ti.' } },
        '«You should bring a jacket»: «should» aconseja sin obligar. «Have to» obliga y «mustn\'t» prohíbe.',
        ['Busca la línea con la palabra que recomienda sin obligar.', 'Descarta las líneas que obligan o prohíben, y la que habla de lo que hace el parque.'], 'Llevar una chaqueta'],
      ['La carpa', 'Santiago pregunta si es necesario: la respuesta corta repite la palabra que ayuda.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En el bus al parque', yo: 'Tú (profesora)', turnos: [['Santiago', 'Do I have to bring my own tent?']],
          opciones: ["No, you don't. The park gives you one.", "No, you mustn't. The park gives you one.", "No, you doesn't. The park gives you one.", 'Yes, you have. The park gives you one.'], answer: 0,
          porque: { 1: 'Llevar una carpa no está prohibido; solo no hace falta.', 2: 'Con «you» se niega de otra forma.', 3: 'La pregunta se hizo con «do», y el parque ya da la carpa.' } },
        'A «Do I have to…?» se responde «No, you don\'t» si no hace falta: el parque da la carpa.',
        ['La respuesta corta repite la palabra que ayuda en la pregunta, con «you».', 'No hacer algo porque no hace falta no es lo mismo que una prohibición.'], "No, you don't."],
      ['Si llueve', 'La condición va en presente; el resultado, con «will».', 'en-hueco', 'Completa la frase',
        { lines: ['Teacher: If it [[rains]] tonight, we [[will]] sleep in the big cabin.', 'Teacher: It [[might]] be cold, so bring a jacket.'], extra: ['will rain', "won't", 'rain'],
          es: 'Profesora: Si llueve esta noche, dormiremos en la cabaña grande. Puede que haga frío, así que traigan una chaqueta.' },
        'Después de «if» va el presente con -s («it rains»); el resultado lleva «will»; «might» dice que quizá haga frío.',
        ['En la mitad del «if» no va futuro; en la otra, sí. La última línea no está segura del frío.', '«It» es una sola cosa: el verbo en presente lleva -s.'], 'rains · will · might'],
      ['El último consejo', 'Escucha la palabra que va antes de «bring».', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'You should bring warm socks.', extra: ['to', 'brings', 'must'] },
        '«Should» aconseja y el verbo va justo después, sin «to» y sin -s: «should bring».',
        ['Escucha la palabra del consejo; después va el verbo tal cual.', '«Warm» es abrigado: va antes de lo que hay que llevar.'], 'You should bring warm socks.'],
    ], 'La chaqueta es un consejo; la carpa no hace falta; si llueve, duermen en la cabaña.',
    '«Have to» obliga, «mustn\'t» prohíbe, «don\'t have to» libera y «should» aconseja; «if» con presente y «will» para el resultado.');

  reto('modales-2', ['icf-en-modales-2', 'icf-en-modales-3'], 3, 'La finca cafetera', 'Proceso, planes y reglas',
    'La clase visita una finca de café en el Quindío. Lee cómo se hace su café, completa el boletín de la finca, conversa con el guía y deja un plan para la tarde.', [
      ['Cómo se hace el café', 'Ordena los pasos del texto y busca el que va justo antes.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Finca El Mirador', t: "Welcome to El Mirador! Our coffee is grown on the hills behind the house. The red cherries are picked by hand from September to December. Then the beans are washed and dried in the sun for ten days. After that, they are roasted in the small factory next to the river.\nLast year, two thousand bags of coffee were sold to shops in Armenia. Next year, a new café will be opened for visitors.\nIf it rains during your visit, the tour will be in the factory. You mustn't touch the machines, but you can take photos." },
          q: '¿Qué pasa justo antes de tostar los granos?', opciones: ['Se secan al sol diez días', 'Se recogen a mano', 'Se venden en Armenia', 'Se lavan en el río'], answer: 0,
          glosas: { hills: 'colinas', cherries: 'cerezas del café', picked: 'recogidas' },
          porque: { 1: 'Eso pasa al comienzo, antes de lavarlos.', 2: 'Eso pasa al final, con el café ya listo.', 3: 'El texto no dice que se laven en el río; el río está junto a la fábrica.' } },
        '«The beans are washed and dried in the sun… After that, they are roasted»: lo último antes de tostar es secarlos al sol.',
        ['Busca la oración que empieza con «After that» y mira la que va justo antes.', 'Lavar y secar están en la misma oración: ¿cuál de los dos va de último?'], 'Se secan al sol'],
      ['El boletín de la finca', 'Mira cuántas cosas son y cuándo pasa cada una.', 'en-hueco', 'Completa la frase',
        { lines: ['The red cherries [[are]] picked by hand.', 'Two thousand bags [[were]] sold to shops last year.', 'A café for visitors [[will be]] opened next year.'], extra: ['is', 'was', 'be'],
          es: 'Las cerezas rojas se recogen a mano. El año pasado se vendieron dos mil bultos a las tiendas. El próximo año se abrirá una cafetería para visitantes.' },
        'Las cerezas son varias y la oración está en presente: «are picked». Los bultos, en pasado: «were sold». La cafetería, en futuro: «will be opened».',
        ['Cada línea tiene un tiempo distinto: busca la palabra que dice cuándo pasa y cuenta las cosas.', 'La pasiva del futuro necesita dos palabras antes del participio.'], 'are · were · will be'],
      ['Con el guía', 'El guía te recuerda una regla del texto: ¿cuál es?', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la fábrica de la finca', turnos: [['Guía', 'This is our factory. Any questions?'], ['Tú', 'Can we take photos here?'], ['Guía', 'Yes, you can. But remember the other rule.']],
          opciones: ["OK. We mustn't touch the machines.", "OK. We don't have to touch the machines.", 'OK. We should touch the machines.', "OK. We mustn't to touch the machines."], answer: 0,
          porque: { 1: 'La regla no dice que no haga falta: dice que está prohibido.', 2: 'El texto no aconseja tocarlas; dice lo contrario.', 3: 'Después de esa palabra el verbo va sin «to».' } },
        'La otra regla es «You mustn\'t touch the machines»: tocar las máquinas está prohibido.',
        ['Vuelve a la última línea del texto: hay una cosa permitida y otra prohibida.', 'Busca la opción que prohíbe y está bien armada.'], "We mustn't touch the machines."],
      ['El plan de la tarde', 'Una condición negativa en presente y un resultado con «will».', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Si no llueve, caminaremos por las colinas.', frase: "If it doesn't rain, we will walk on the hills.", otras: ["We will walk on the hills if it doesn't rain."], extra: ["won't", 'walked', 'rains'] },
        'La condición negativa va en presente con «doesn\'t» y el verbo normal («doesn\'t rain»); el resultado, con «will walk».',
        ['En la parte del «si» se niega con la palabra que ayuda del presente; en la otra va el futuro.', 'Después de «doesn\'t» el verbo no lleva -s.'], "If it doesn't rain, we will walk on the hills."],
    ], 'Antes de tostar, los granos se secan al sol; no se tocan las máquinas; si no llueve, caminan por las colinas.',
    'La pasiva cuenta lo que se le hace al café; «if» y «will» arman los planes, y «mustn\'t» marca lo prohibido.');
}
