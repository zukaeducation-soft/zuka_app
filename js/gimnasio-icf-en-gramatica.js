// Gimnasio de Inglés del Preicfes, mundo gramatica, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('gram-1', ['icf-en-gramatica-1'], 2, "Grandma's sewing machine", 'La palabra de tiempo decide el verbo',
    'Martín encuentra la vieja máquina de coser de su abuela y la lleva a arreglar donde don Luis. Cada paso de la historia pasa en un tiempo distinto: antes, mientras, hasta hoy y mañana.', [
      ['La historia de la máquina', '«Since» marca desde cuándo y llega hasta hoy.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'An old friend', t: 'My grandmother bought her sewing machine in 1985. She made all our school uniforms with it. Last year it stopped working, and since then it has been in a box under her bed.' },
          q: 'Where has the machine been since last year?', opciones: ['In a box under her bed', 'In a repair shop', 'At our school', 'In the kitchen'], answer: 0,
          porque: { 1: 'Todavía no la han llevado a arreglar.', 2: 'En el colegio se usan los uniformes, no la máquina.', 3: 'El texto no habla de la cocina.' } },
        '«Since then it has been in a box under her bed»: desde el año pasado sigue en una caja.',
        ['Busca la oración con «has been» y lee lo que viene después.', '«Since then» quiere decir desde que dejó de funcionar.'], 'En una caja bajo la cama.'],
      ['En el taller', 'Lo que estaba pasando va con «was» + -ing; lo que lo interrumpe, en pasado simple.', 'en-hueco', 'Completa la frase',
        { lines: ['Yesterday I [[took]] the machine to Don Luis.', 'He [[was]] repairing a radio when we [[arrived]].'], extra: ['take', 'were', 'arrive'],
          es: 'Ayer le llevé la máquina a don Luis. Él estaba arreglando un radio cuando llegamos.' },
        '«Yesterday» pide pasado: «took». «He» va con «was», y la llegada interrumpe: «arrived».',
        ['Mira la palabra de tiempo del comienzo y quién estaba arreglando.', 'Dos de las fichas son el mismo verbo en presente: con «yesterday» no sirven.'], 'took · was · arrived'],
      ['La promesa de don Luis', 'A una pregunta con «will» se responde con «will».', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En el taller de don Luis', yo: 'Don Luis', turnos: [['Don Luis', 'It needs a new part. I will call you on Friday.'], ['Martín', 'Great! Will it work like before?']],
          opciones: ['Yes, it will. It is a very good machine.', 'Yes, it did. It is a very good machine.', 'Yes, it was. It is a very good machine.', 'Yes, it has. It is a very good machine.'], answer: 0,
          porque: { 1: '«Did» responde preguntas en pasado.', 2: '«Was» responde preguntas con «was».', 3: '«Has» responde preguntas con «has».' } },
        'La pregunta usa «will»: la respuesta corta lo repite, «Yes, it will».',
        ['Mira qué auxiliar usa Martín en su pregunta.', 'Las cuatro opciones terminan igual: solo cambia la respuesta corta.'], 'Yes, it will.'],
      ['Hasta hoy', 'El presente perfecto en español se dice con «ha» + participio.', 'en-arma', 'Traduce esta frase',
        { modo: 'en-es', dice: 'She has used the machine every day since Friday.', frase: 'Ella ha usado la máquina todos los días desde el viernes.', extra: ['usó', 'hace'] },
        '«Has used» es «ha usado» y «since Friday», «desde el viernes»: empezó el viernes y sigue hoy.',
        ['Busca la forma con «ha» que corresponde al auxiliar «has».', '«Since» no es «hace»: marca el punto de partida.'], 'Ha usado… desde el viernes.'],
    ], 'La máquina estuvo guardada desde el año pasado, don Luis la arregló y la abuela la usa desde el viernes.',
    'Antes de elegir un verbo, busca la palabra de tiempo: yesterday, since, when, will.');

  reto('gram-2', ['icf-en-gramatica-2', 'icf-en-gramatica-3'], 3, 'Choosing a farm for the trip', 'Comparar con cuidado y leer el conector',
    'El curso 11B escoge una finca para la salida de fin de año: La Palma o El Recreo. Hay que leer la comparación, completarla, opinar en la votación y entender lo que se decidió.', [
      ['Las dos fincas', 'Una opción verdadera puede estar dicha con otras palabras; las falsas cambian un detalle.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'Two farms for 11B', t: 'Our class is choosing a farm for the end-of-year trip. La Palma is closer to school, so the bus is cheaper, although the rooms are smaller and there isn\'t much space for games.\nEl Recreo is farther, but it has the biggest pool in the region and many trees for shade. During the rainy season, however, the road to El Recreo is often closed.' },
          q: 'Which sentence is TRUE according to the text?', opciones: ['El Recreo can be difficult to reach when it rains', 'La Palma has the biggest pool', 'The bus to El Recreo is cheaper', 'La Palma has a lot of space for games'], answer: 0,
          porque: { 1: 'La piscina más grande es la de El Recreo.', 2: 'El bus más barato es el de La Palma, que está más cerca.', 3: 'El texto dice que en La Palma no hay mucho espacio.' } },
        'En temporada de lluvias la vía a El Recreo se cierra a menudo: es difícil llegar cuando llueve.',
        ['Compara cada opción con una frase del texto: tres cambian de finca un detalle.', 'Lee la última oración: dice qué pasa en la temporada de lluvias.'], 'La vía a El Recreo se cierra con lluvia.'],
      ['La comparación', 'Adjetivo corto con -er y «than»; «not as … as» es «no tan … como».', 'en-hueco', 'Completa la frase',
        { lines: ['La Palma is [[cheaper]] than El Recreo, but its rooms are not [[as]] big [[as]] the rooms at El Recreo.'], extra: ['more cheap', 'than', 'cheapest'],
          es: 'La Palma es más barata que El Recreo, pero sus habitaciones no son tan grandes como las de El Recreo.' },
        '«Cheap» es corto: «cheaper than». «Not as big as» es «no tan grande como»: la misma palabra a los dos lados.',
        ['El primer hueco compara dos fincas con un adjetivo corto.', 'Para «tan … como» se repite una palabra corta antes y después del adjetivo.'], 'cheaper · as · as'],
      ['La votación', 'Una buena respuesta cambia de idea con un conector que encaje.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la reunión del curso', yo: 'Valeria', turnos: [['Profesora', 'So, which farm do you prefer?'], ['Valeria', 'I prefer El Recreo. It is the most beautiful.'], ['Profesora', 'But remember: the trip is in October, during the rainy season.']],
          opciones: ['Then La Palma is better, although it is smaller.', 'Then El Recreo is the better because it rains.', 'Then La Palma is more good, so it is smaller.', 'Then El Recreo is worse than beautiful.'], answer: 0,
          porque: { 1: 'Para comparar dos no va «the», y la lluvia no hace mejor a El Recreo.', 2: '«Good» es irregular, y «so» no une bien esas ideas.', 3: 'Esa comparación no tiene sentido.' } },
        'Con lluvia la vía a El Recreo se cierra: La Palma es mejor («better»), aunque («although») sea más pequeña.',
        ['Recuerda qué pasa con la vía a El Recreo en temporada de lluvias.', 'Revisa cómo se compara «good» y qué conector une algo bueno con algo malo.'], 'La Palma es mejor, aunque más pequeña.'],
      ['Lo que se decidió', 'Escucha la razón después de «because» y el comparativo.', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'We chose La Palma because the road is safer.', extra: ['choose', 'so', 'safe'] },
        '«Chose» es el pasado de «choose»; «because» da la razón y «safer» compara: más segura.',
        ['Escucha el verbo del comienzo: ya pasó.', 'Al final hay un adjetivo que compara: fíjate en su terminación.'], 'Escogieron La Palma.'],
    ], 'Escogieron La Palma: es más barata y su vía es más segura en temporada de lluvias, aunque sea más pequeña.',
    'Comparar bien es mirar los dos lados y el conector: although, so, because y however cambian lo que se concluye.');
}
