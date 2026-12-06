// Gimnasio de Inglés del Preicfes, mundo palabras, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('palabras-1', ['icf-en-palabras-1', 'icf-en-palabras-2'], 2, 'El almuerzo de la salida', 'Precios, pedidos y lo que duele',
    'En una salida del colegio, Mateo almuerza en un restaurante con diez mil pesos. Escoge, pide con cortesía y, en la tarde, se siente mal y va donde la doctora.', [
      ['La carta', 'Suma cada plato con el jugo y compara con lo que tiene Mateo.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'DOÑA ROSA RESTAURANT', t: 'Chicken soup: $7 000\nRice with fish: $12 000\nEgg sandwich: $8 000\nOrange juice: $3 000\nToday: cheese cake, only $4 000!' },
          q: 'Mateo tiene $10 000 y quiere comida y un jugo. ¿Qué puede pedir?', opciones: ['Una sopa de pollo y un jugo de naranja', 'Arroz con pescado y un jugo', 'Un sándwich de huevo y un jugo', 'Dos sopas de pollo'], answer: 0,
          porque: { 1: 'Solo el arroz con pescado ya pasa de diez mil.', 2: 'Ocho mil más tres mil son once mil.', 3: 'Dos sopas son catorce mil, y no lleva jugo.' } },
        'Sopa ($7 000) más jugo ($3 000) son exactamente $10 000. Las demás opciones pasan de diez mil.',
        ['Suma el precio de cada plato con el del jugo y compara con lo que tiene Mateo.', 'Solo una suma da diez mil o menos; «thousand» es mil.'], '7 000 + 3 000 = 10 000'],
      ['El pedido', 'La mesera pregunta qué quiere: se pide con «would like» y «please».', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En el restaurante', turnos: [['Mesera', 'Hello! What would you like?']],
          opciones: ['I would like chicken soup and an orange juice, please.', 'I would likes chicken soup, please.', 'How much is the cheap?', 'My stomach hurts.'], answer: 0,
          porque: { 1: 'Después de «would» el verbo no lleva -s.', 2: '«Cheap» dice que algo es barato; esa pregunta no tiene sentido.', 3: 'La mesera pregunta qué vas a comer, no cómo te sientes.' } },
        '«I would like…, please» es la forma cortés de pedir; después de «would» va «like», sin -s.',
        ['La mesera quiere saber qué vas a comer: busca el pedido bien escrito y cortés.', 'Revisa el verbo que va después de «would».'], 'I would like…, please.'],
      ['En la tarde', 'Escucha qué le pasa a Mateo: dos partes unidas por «and».', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'My stomach hurts and I am very tired.', extra: ['hurt', 'is', 'have'] },
        '«My stomach hurts» es me duele el estómago (una parte: «hurts»); «I am very tired» es estoy muy cansado.',
        ['Escucha primero la parte del cuerpo y después cómo se siente Mateo.', 'Una sola parte del cuerpo lleva el verbo con -s; con «I» el verbo es «am».'], 'My stomach hurts and I am very tired.'],
      ['Donde la doctora', 'Cada hueco pide algo distinto: un verbo con «you», una cosa contada y una orden.', 'en-hueco', 'Completa la conversación',
        { lines: ['Teacher: Mateo, you [[need]] a doctor.', 'Doctor: Take one [[pill]] now and drink a glass of water.', 'Doctor: Then go home and [[rest]].'], extra: ['needs', 'pills', 'fever'],
          es: 'Profesora: Mateo, necesitas un médico. Doctora: Toma una pastilla ahora y bebe un vaso de agua. Luego ve a casa y descansa.' },
        'Con «you» el verbo va sin -s: «need». Con «one» va una sola: «pill». «Rest» es descansar, una orden.',
        ['Mira quién hace la acción en la primera línea y el número que va antes del segundo hueco.', 'La última línea es una orden: falta el verbo de lo que se hace en la cama cuando uno está enfermo.'], 'need · pill · rest'],
    ], 'Sopa de pollo y jugo de naranja; en la tarde, una pastilla y a descansar.',
    'Con «how much», «would like» y las partes del cuerpo te defiendes en una tienda, un restaurante y donde el médico.');

  reto('palabras-2', ['icf-en-palabras-3', 'icf-en-palabras-4'], 3, 'De Barranquilla a Ipiales', 'Clima, maleta y camino',
    'Laura vive en Barranquilla y va a visitar a su prima Diana en Ipiales. Lee los consejos de Diana para la maleta, revisa el horario del bus al santuario y sigue las indicaciones hasta la casa.', [
      ['El mensaje de Diana', 'Lee hasta el final: una de las cosas ya la tiene Diana.', 'en-lee', 'Lee el mensaje y responde',
        { texto: { tipo: 'mensaje', titulo: 'Diana', t: "Hi, Laura! I'm so happy you are coming. Ipiales is very different from Barranquilla: it is cold in the morning and at night, and it is often cloudy. Sometimes it is sunny at noon, but the wind is strong. Don't bring shorts or sandals! You need a warm jacket, socks and boots. I have an umbrella for you, so you don't need to bring one." },
          q: '¿Qué NO necesita empacar Laura?', opciones: ['Un paraguas', 'Una chaqueta abrigada', 'Botas', 'Medias'], answer: 0,
          glosas: { often: 'a menudo', noon: 'mediodía', strong: 'fuerte' },
          porque: { 1: 'Diana dice que la necesita: hace frío.', 2: 'Las botas están en la lista de lo que necesita.', 3: 'Las medias están en la lista de lo que necesita.' } },
        '«I have an umbrella for you, so you don\'t need to bring one»: Diana ya tiene uno para ella.',
        ['Lee la última oración: Diana le ofrece algo a Laura.', '«Don\'t need to bring» es no hace falta traer; busca de qué cosa lo dice.'], 'El paraguas'],
      ['La maleta', 'Une el clima y lo que te pones con «so».', 'en-arma', 'Traduce esta frase',
        { modo: 'es-en', dice: 'Hace frío y está nublado, así que me pongo las botas.', frase: 'It is cold and cloudy, so I put on my boots.', extra: ['hot', 'puts', 'off', 'sunny'] },
        'El clima va con «it is»; «so» es así que, y «put on» es ponerse (con «I», sin -s).',
        ['Primero el clima con dos palabras; después «así que» y lo que te pones.', 'El verbo de ponerse tiene dos palabras; «take off» sería lo contrario.'], 'It is cold and cloudy, so I put on my boots.'],
      ['El bus al santuario', 'Mira hasta qué hora sale el último bus.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'IPIALES BUS STATION', t: 'Bus to Las Lajas\nLeaves: every hour, from 7:00 a.m. to 4:00 p.m.\nTrip: twenty minutes.\nTicket: $3 000. Buy it on the bus.' },
          q: 'Laura llega a la terminal a las 4:30 p.m. ¿Qué pasa?', opciones: ['Ese día ya no hay bus a Las Lajas', 'Compra el tiquete en una ventanilla', 'Espera veinte minutos el bus siguiente', 'Toma el bus de las 5:00 p.m.'], answer: 0,
          glosas: { every: 'cada', trip: 'viaje' },
          porque: { 1: 'El aviso dice que el tiquete se compra en el bus.', 2: 'Veinte minutos es lo que dura el viaje, no la espera.', 3: 'El aviso no pone ningún bus después de las cuatro.' } },
        'El último bus sale a las 4:00 p.m. («to 4:00 p.m.»); a las 4:30 ya no hay más ese día.',
        ['Busca la línea de las salidas y lee la última hora.', '«From… to…» dice desde qué hora y hasta qué hora; compara con la llegada de Laura.'], 'Ya no hay bus'],
      ['Hasta la casa', 'Cada hueco es una pieza de una indicación.', 'en-hueco', 'Completa la frase',
        { lines: ['Diana: From the station, go straight [[on]] and turn [[left]] at the church.', 'Diana: My house is the blue one, [[next to]] the bakery.'], extra: ['in', 'between', 'turns'],
          es: 'Diana: Desde la terminal, sigue derecho y gira a la izquierda en la iglesia. Mi casa es la azul, al lado de la panadería.' },
        '«Go straight on» es sigue derecho; «turn left», gira a la izquierda; «next to», al lado de una sola cosa.',
        ['La primera línea junta dos indicaciones; la segunda dice dónde queda la casa junto a un solo lugar.', '«Between» necesita dos lugares; aquí solo hay una panadería.'], 'on · left · next to'],
    ], 'No empaca paraguas; a las 4:30 ya no hay bus; la casa está al lado de la panadería.',
    'El clima decide la ropa, y las indicaciones son órdenes: empiezan con el verbo.');
}
