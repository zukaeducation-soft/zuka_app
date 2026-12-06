// Gimnasio de Inglés del Preicfes, mundo avisos, con los juegos de idioma (spec 2026-12-05-ingles-idiomas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-cn-cts.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('notice-1', ['icf-en-avisos-1'], 2, 'Saturday at the sports centre', 'Cada aviso dice a quién va y cuándo vale',
    'Mariana va el sábado al polideportivo del barrio para nadar. En la entrada, en la recepción y en el gimnasio hay avisos en inglés: tiene que entender cada uno para saber qué puede hacer.', [
      ['El aviso de la entrada', 'Lo que vale para todo el centro no siempre vale para la piscina.', 'en-lee', 'Lee el aviso y responde',
        { texto: { tipo: 'aviso', titulo: 'MUNICIPAL SPORTS CENTRE', t: 'Open every day from 7 a.m. until 8 p.m.\nPlease show your card at the door.\nThe swimming pool is closed on Saturdays for cleaning.' },
          q: 'Mariana wants to swim this Saturday. Can she?', opciones: ['No, the pool is closed on Saturdays', 'Yes, from 7 a.m. until 8 p.m.', 'Yes, if she shows her card', 'No, the centre is closed today'], answer: 0,
          porque: { 1: 'Ese es el horario del centro, no de la piscina.', 2: 'El carné sirve para entrar al centro, no abre la piscina.', 3: 'El centro abre todos los días.' } },
        'La última línea dice que la piscina cierra los sábados por limpieza; el horario y el carné valen para el resto del centro.',
        ['Busca la línea que habla de la piscina y fíjate en el día.', 'El horario y el carné son para todo el centro; la piscina tiene su propia regla.'], 'La piscina cierra los sábados.'],
      ['En la recepción', 'Si una regla obliga, la respuesta cortés busca cómo cumplirla.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En la recepción del polideportivo', yo: 'Mariana', turnos: [['Recepcionista', 'Good morning! Can I see your card, please?'], ['Mariana', 'Oh no! I left it at home.'], ['Recepcionista', 'Sorry, you must show it to go in.']],
          opciones: ['OK. I will go home and bring it.', 'OK. I must to show it.', 'Thanks, the pool is open.', 'Yes, this door is staff only.'], answer: 0,
          porque: { 1: 'Después de «must» no va «to».', 2: 'La piscina está cerrada hoy.', 3: 'Nadie habló de empleados.' } },
        '«You must show it» obliga a mostrar el carné: lo sensato es ir por él a la casa.',
        ['La recepcionista dice que sin carné no se entra: ¿qué puede hacer Mariana?', 'Descarta la opción con «must to» y las que no responden a lo del carné.'], 'Ir por el carné.'],
      ['El aviso del gimnasio', 'Después de «please» el verbo va sin cambios; «until» dice hasta cuándo.', 'en-hueco', 'Completa el aviso',
        { lines: ['GYM', 'Please [[wear]] sports shoes.', 'The running machine is [[out]] of order [[until]] Tuesday.'], extra: ['wears', 'in', 'since'],
          es: 'Gimnasio. Por favor, use zapatos deportivos. La caminadora no funciona hasta el martes.' },
        '«Please wear» pide algo con el verbo normal; «out of order» es que no funciona y «until Tuesday», hasta el martes.',
        ['El primer hueco va después de «please»: el verbo no lleva -s.', 'La segunda línea dice que una máquina está dañada y hasta qué día.'], 'wear · out · until'],
      ['La regla de la piscina', 'Escucha la palabra que obliga y el «not» que la vuelve prohibición.', 'en-arma', 'Escucha y arma lo que oíste',
        { modo: 'escucha', frase: 'You must not run near the pool.', extra: ['runs', 'to', "mustn't"] },
        '«Must not» prohíbe, y después va el verbo sin «to» y sin -s: «run».',
        ['Escucha cómo se prohíbe algo cerca de la piscina.', 'Después de la palabra que obliga y del «not» va el verbo tal cual.'], 'No correr cerca de la piscina.'],
    ], 'Hoy no puede nadar: vuelve con su carné y usa el gimnasio, sin la caminadora hasta el martes.',
    'En un aviso, cada línea tiene su alcance: el horario es del centro, la regla del sábado es de la piscina.');

  reto('notice-2', ['icf-en-avisos-2'], 3, 'The food festival', 'Juntar dos datos y leer la palabra que cambia el sentido',
    'Este fin de semana hay un festival de comida en la plaza de Jardín (Antioquia). Llegan campesinos y panaderos de las veredas. Tú vas como visitante: lee el anuncio, encuentra a quién buscas, habla con un vendedor y entiende el resumen del festival.', [
      ['El anuncio', 'La respuesta sale de juntar dos datos del texto, no de uno solo.', 'en-lee', 'Lee el texto y responde',
        { texto: { tipo: 'texto', titulo: 'FOOD FESTIVAL IN THE MAIN SQUARE', t: 'This weekend, twenty farmers from the villages near Jardín will sell cheese, coffee, fruit and bread in the main square. Most stalls only take cash, because the internet signal in the square is weak.\nThere is a cash machine next to the church. However, on Saturdays it is often empty by midday.' },
          q: 'What is the best advice for a visitor on Saturday afternoon?', opciones: ['Bring cash before arriving', 'Pay with your phone', 'Use the cash machine at 3 p.m.', 'Buy only bread'], answer: 0,
          porque: { 1: 'La señal es débil y casi todos los puestos solo reciben efectivo.', 2: 'Los sábados el cajero suele quedar vacío al mediodía.', 3: 'El texto no da ninguna razón para comprar solo pan.' } },
        'Casi todos los puestos solo reciben efectivo y el cajero se vacía al mediodía del sábado: lo mejor es llevar efectivo desde antes.',
        ['Junta dos datos: cómo se paga en los puestos y qué pasa con el cajero el sábado.', 'Una opción choca con la señal de internet y otra con la hora en que el cajero se vacía.'], 'Llevar efectivo desde casa.'],
      ['¿A quién buscas?', 'Una descripción dice qué hace la persona: eso decide la palabra.', 'en-lee', 'Lee la definición y responde',
        { texto: { tipo: 'nota', t: 'At stall 7 you will meet a woman who gets up at 3 a.m. every day to make arepas, almojábanas and pandebono. She sells everything before ten.' },
          q: 'Which word describes her job?', opciones: ['baker', 'farmer', 'customer', 'driver'], answer: 0,
          porque: { 1: 'Ella no cultiva: hornea lo que vende.', 2: 'Ella vende; los clientes compran.', 3: 'El texto no habla de manejar.' } },
        'Hace arepas, almojábanas y pandebono cada madrugada: es panadera, «baker».',
        ['Fíjate en lo que hace con sus manos cada madrugada, no en dónde vende.', 'Almojábanas y pandebono salen de un horno.'], 'baker'],
      ['En el puesto de naranjas', '«However» anuncia algo en contra y «because» da la razón.', 'en-dialogo', '¿Qué respondes?',
        { lugar: 'En el festival, el sábado', turnos: [['Don Efraín', 'These oranges come from my farm. However, they are a little expensive this year.'], ['Tú', 'Oh, why?'], ['Don Efraín', 'Because it did not rain for three months.']],
          opciones: ['That makes sense. I will take six, please.', 'So it rained a lot this year.', 'However, oranges are cheap this year.', 'Because I am a farmer.'], answer: 0,
          porque: { 1: 'Él dijo lo contrario: no llovió.', 2: 'Él acaba de decir que están caras.', 3: 'El campesino es él; tú eres el cliente.' } },
        'Don Efraín explica por qué están caras (no llovió); el cliente lo entiende y compra con cortesía.',
        ['Revisa qué opción contradice lo que acaba de decir don Efraín.', 'Tú eres el cliente: la respuesta muestra que entendiste la razón y pide algo con cortesía.'], 'Entender la razón y comprar.'],
      ['El resumen del festival', 'Primero quién va a la plaza; después la razón y el contraste.', 'en-hueco', 'Completa la frase',
        { lines: ['Many [[customers]] come to the square [[because]] the food is fresh.', '[[However]], the road from the villages is bad when it rains.'], extra: ['customer', 'so', 'until'],
          es: 'Muchos clientes vienen a la plaza porque la comida es fresca. Sin embargo, la carretera de las veredas es mala cuando llueve.' },
        'Quienes vienen a comprar son los clientes; «because» da la razón (comida fresca) y «however» anuncia el problema de la carretera.',
        ['La primera línea habla de quienes llegan a comprar y de por qué vienen.', 'La segunda línea va en contra de lo bueno: busca la palabra que anuncia un contraste.'], 'customers · because · However'],
    ], 'Llevar efectivo, buscar a la panadera del puesto 7 y entender que las naranjas están caras por la sequía.',
    'En el examen la respuesta muchas veces sale de juntar dos datos, y «however» o «because» cambian el sentido de lo que sigue.');
}
