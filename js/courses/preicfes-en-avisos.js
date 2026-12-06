// Preicfes · Inglés · mundo 1 «Avisos y Vocabulario» (spec 2026-11-20-curso-preicfes): las primeras partes de la prueba de inglés:
// qué dice un aviso, dónde se vería y qué palabra corresponde a una descripción. Las instrucciones van en español, como en el
// examen; los textos, en inglés. Desde la spec 2026-12-05-ingles-idiomas cada lección tiene doce ejercicios cortos de idioma,
// con más peso en leer avisos, completar y responder (es un mundo de examen), dos para el gimnasio y la pregunta A–D de la
// práctica; la evaluación, por lección una pregunta A–D sobre otros avisos y dos o tres ejercicios de idioma nuevos. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg } = ICF;
  // Ejercicios de idioma (js/games/idioma-kit.js), con los enunciados fijos de cada tipo.
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? 'Escucha y arma lo que oíste' : 'Traduce esta frase',
    { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const dialogo = (d, explain, hint) => x('en-dialogo', '¿Qué respondes?', d, explain, hint);
  const lee = (q, d, explain, hint) => x('en-lee', q, d, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // Situación: los avisos de un pueblo (colegio, parque, piscina, museo, estación) y dónde se verían.
  const l1 = leccion('icf-en-avisos-1', 'Signs and notices', [
    sc(6, 'La prueba de inglés empieza con avisos cortos: hay que saber **qué dicen** y **dónde se verían**. No hace falta entender cada palabra, sino la idea.', { title: 'Avisos cortos' }),
    sc(7, 'Las palabras que mandan: **No** + verbo en -ing prohíbe («No smoking»); **must** obliga («You must wear a helmet»); **Please** pide con cortesía («Please close the door»).', { title: 'Prohibir, obligar, pedir' }),
    sc(7, 'Ejemplo: «Staff only» quiere decir «solo empleados»: no se puede entrar si no trabajas allí. «Out of order» quiere decir «no funciona».', { title: 'Avisos que se repiten' }),
    sc(7, 'Las palabras de tiempo cambian todo: «until» (hasta), «before» (antes de), «after» (después de), «from … to …» (de … a …).', { title: 'Hasta, antes, después' }),
    sc(6, 'Truco del examen: lee la opción y vuelve al aviso. Una opción que agrega algo que el aviso no dice es incorrecta, aunque suene lógica.', { title: 'Volver al aviso' }),
  ], [
    parejas([['exit', 'dib:exit'], ['wet floor', 'dib:wet-floor'], ['no smoking', 'dib:no-smoking'], ['closed', 'dib:closed'], ['stairs', 'dib:stairs']],
      'Son los avisos más comunes: salida, piso mojado, no fumar, cerrado y escaleras.', 'Escucha cada aviso y busca el dibujo que muestra esa idea.'),
    parejas([['staff only', 'solo empleados'], ['out of order', 'no funciona'], ['until', 'hasta'], ['must', 'tiene que'], ['please', 'por favor'], ['open', 'abierto']],
      '«Staff only» y «out of order» se ven en todas partes; «must» obliga, «please» pide y «until» marca hasta cuándo.', 'Empieza por las dos frases de tres palabras: una es de una puerta y otra de una máquina.'),
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', t: 'Please turn off your phone. The patients need to rest.' },
      q: 'Where can you see this notice?', opciones: ['In a hospital', 'In a swimming pool', 'In a restaurant', 'In a classroom'], answer: 0,
      porque: { 1: 'En una piscina nadie es paciente.', 2: 'En un restaurante hay clientes, no pacientes.', 3: 'En un salón hay estudiantes.' } },
      '«Patients» son pacientes: solo tiene sentido en un lugar donde se cuida a los enfermos.', 'Busca la palabra que solo encaja en un lugar y piensa quiénes descansan ahí.'),
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'SCIENCE MUSEUM', t: 'Free entry for students on Wednesdays.\nPlease show your student card at the ticket office.\nGroups of more than ten must book one week before.' },
      q: 'What do students need for free entry?', opciones: ['Their student card', 'A ticket from their school', 'A group of ten people', 'Money for the ticket office'], answer: 0,
      porque: { 1: 'El aviso no habla de un tiquete del colegio.', 2: 'Lo de los grupos es para reservar, no para entrar gratis.', 3: 'La entrada es gratis.' } },
      'El aviso pide mostrar el carné de estudiante en la taquilla para la entrada gratis de los miércoles.', 'Lee la línea que empieza con «Please» justo después de la entrada gratis.'),
    arma('escucha', null, 'You must wear a helmet here.', ['wears', "mustn't", 'to'],
      '«Must» obliga y después va el verbo sin «to»: «must wear». «Helmet» es casco.', 'Escucha la palabra que obliga; el verbo que la sigue va tal cual.'),
    hueco('Completa el aviso', ['SWIMMING POOL', 'Children under ten [[must]] swim with an adult.', 'The pool is [[closed]] [[until]] Monday for repairs.'], ['must to', 'closing', 'at'], 'Piscina. Los niños menores de diez tienen que nadar con un adulto. La piscina está cerrada hasta el lunes por arreglos.',
      '«Must» va sin «to»; «closed until Monday» es cerrada hasta el lunes.', 'Después de la palabra que obliga no va «to»; y piensa cómo se dice «hasta» un día.'),
    hueco('Completa el aviso', ['DANGER: [[wet]] floor.', 'Please [[use]] the stairs [[until]] the floor is dry.'], ['dry', 'using', 'for'], 'Peligro: piso mojado. Por favor, use las escaleras hasta que el piso esté seco.',
      'El peligro es el piso mojado, «wet»; «please» va con el verbo normal, «use», y «until» es hasta que.', 'El aviso advierte de un peligro; después de «please» el verbo va sin cambios.'),
    arma('es-en', 'Esta puerta es solo para empleados.', 'This door is for staff only.', ['are', 'in', 'staffs'],
      '«Staff only» es solo empleados; «the door» es una sola cosa: «is».', 'Busca las dos palabras que se ven en las puertas de las oficinas.'),
    arma('en-es', 'Please keep your bags with you.', 'Por favor, mantén tus maletas contigo.', ['deja', 'sus'],
      '«Please keep» pide mantener algo; «with you» es contigo.', '«Keep» no es dejar: es lo contrario.', ['Mantén tus maletas contigo, por favor.']),
    dialogo({ lugar: 'En un centro comercial', turnos: [['Tu amigo', 'The elevator is out of order. What can we do?']],
      opciones: ['We can use the stairs.', 'We can use the elevator.', 'We must to wait here.', 'It is order out.'], answer: 0,
      porque: { 1: 'Si no funciona, no se puede usar.', 2: 'Después de «must» no va «to».', 3: 'La frase está desordenada.' } },
      '«Out of order» es que no funciona: hay que subir por las escaleras.', 'Piensa qué quiere decir que una máquina esté «out of order».'),
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'LOST AND FOUND', t: 'Did you lose a blue jacket in the gym on Monday? Come to the main office before 3 p.m. and describe it. Things that nobody collects go to charity after one month.' },
      q: 'What must you do to get the jacket back?', opciones: ['Describe it at the main office', 'Pay at the gym', 'Wait for one month', 'Call the gym on Monday'], answer: 0,
      porque: { 1: 'El aviso no habla de pagar.', 2: 'Si esperas un mes, la chaqueta se dona.', 3: 'El lunes es cuando se perdió.' } },
      'El aviso pide ir a la oficina principal antes de las 3 y describir la chaqueta.', 'Busca la oración que empieza con «Come» y lee las dos acciones que pide.'),
    habla('This machine is out of order.', 'Esta máquina no funciona.',
      '«Out of order» es no funciona, y se dice de corrido, como una sola idea.', 'Escúchala despacio; las tres últimas palabras van juntas.'),
    // gimnasio
    lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'BUS STATION', t: 'The 8:15 bus to the airport is cancelled today because of the storm. Passengers can take the 9:00 bus with the same ticket.' },
      q: 'A passenger has a ticket for the 8:15 bus. What can she do?', opciones: ['Take the 9:00 bus with her ticket', 'Buy a new ticket for the 9:00 bus', 'Travel at 8:15 after the storm', 'Ask for her money back'], answer: 0,
      porque: { 1: 'El aviso dice que sirve el mismo tiquete.', 2: 'El bus de las 8:15 no sale.', 3: 'El aviso no habla de devolver dinero.' } },
      'El bus de las 8:15 se canceló y los pasajeros pueden tomar el de las 9:00 con el mismo tiquete.', 'Lee qué pasa con el bus de las 8:15 y qué dice la segunda oración sobre el tiquete.'),
    hueco('Completa el aviso', ['STAFF ONLY. Visitors [[must]] not go in.', 'Shop hours: open from 9 a.m. [[until]] 6 p.m. Closed on Sundays.'], ['must to', 'at', "mustn't"], 'Solo empleados. Los visitantes no pueden entrar. Horario de la tienda: abierta de 9 a. m. a 6 p. m. Cerrada los domingos.',
      '«Must not» prohíbe (ya trae el «not» escrito) y «from … until …» dice desde y hasta.', 'En la primera línea el «not» ya está escrito; en la segunda falta la palabra que cierra el horario.'),
    opc('You see this notice: «Please do not feed the animals.» Where are you?', ['At a zoo', 'At a bank', 'At a library', 'At a cinema'], 0,
      '«Feed the animals» es dar de comer a los animales: es un aviso de un zoológico.', 'Busca la palabra que dice qué hay en ese lugar.'),
  ]);
  Object.assign(l1, { palabras: ['must', 'please', 'closed', 'until', 'staff only', 'out of order'] });

  // Situación: el mercado del sábado en un pueblo: personas, cosas y lugares descritos sin decir la palabra.
  const l2 = leccion('icf-en-avisos-2', 'Words and meanings', [
    sc(6, 'Otra parte del examen da una **descripción** en inglés y pide la palabra: «This person makes bread» → «baker».', { title: 'De la descripción a la palabra' }),
    sc(7, 'Las profesiones se reconocen por lo que la persona **hace**: «a farmer grows food», «a nurse helps doctors», «a driver takes you from one place to another».', { title: 'Lo que hace cada uno' }),
    sc(7, 'En un texto, «he», «she», «it» y «they» apuntan a algo dicho antes. Ejemplo: «My aunt has a dog. She walks it every day»: «she» es la tía y «it» el perro.', { title: 'He, she, it, they' }),
    sc(7, 'Una palabra se entiende por su oración: en «the roads become dangerous», «dangerous» tiene que ser algo malo que causa la lluvia.', { title: 'El contexto ayuda' }),
    sc(6, 'Palabras que cambian el sentido: «however» (sin embargo), «because» (porque), «so» (así que), «but» (pero).', { title: 'Bisagras en inglés' }),
  ], [
    parejas([['farmer', 'campesino'], ['baker', 'panadero'], ['customer', 'cliente'], ['cash', 'efectivo'], ['basket', 'canasta'], ['square', 'plaza']],
      'Son las palabras del mercado: quién vende, quién compra, con qué se paga, en qué se carga y dónde pasa.', 'Separa primero las personas de las cosas y del lugar.'),
    arma('escucha', null, 'The baker sells bread with cheese.', ['sell', 'farmer', 'in'],
      '«The baker» es una persona: el verbo lleva -s, «sells».', 'Escucha quién vende: es una sola persona, así que mira la terminación del verbo.'),
    lee('Lee la definición y responde', { texto: { tipo: 'nota', t: 'This person grows food on a farm.' },
      q: 'Which word is it?', opciones: ['farmer', 'baker', 'customer', 'driver'], answer: 0,
      porque: { 1: 'Esa persona hace pan; no cultiva.', 2: 'Esa persona compra.', 3: 'Esa persona maneja.' } },
      '«Grows food on a farm» es cultivar comida en una finca: un campesino.', 'Fíjate en el verbo de la definición: dice qué hace la persona.'),
    arma('es-en', 'El panadero vende todo antes de las diez.', 'The baker sells everything before ten.', ['sell', 'after', 'at'],
      'Una persona lleva -s en el verbo («sells») y «before» es antes de.', 'El panadero es uno solo; para «antes de» hay una palabra corta.'),
    lee('Lee la definición y responde', { texto: { tipo: 'nota', t: 'You carry bread or fruit in it.' },
      q: 'Which word is it?', opciones: ['a basket', 'a square', 'cash', 'a farmer'], answer: 0,
      porque: { 1: 'Es un lugar: no se carga.', 2: 'Es dinero.', 3: 'Es una persona.' } },
      '«You carry… in it» describe una cosa donde se lleva algo: una canasta.', 'Decide primero si la definición habla de una persona, un lugar o una cosa.'),
    arma('escucha', null, 'He started with one basket two years ago.', ['starts', 'baskets', 'since'],
      '«Started» es pasado y «two years ago» es hace dos años: ya pasó.', 'Escucha la palabra del final: dice hace cuánto pasó.'),
    hueco('Completa la frase', ['Doña Rosa grows vegetables in the mountains. [[She]] sells [[them]] in the square.'], ['He', 'it', 'They'], 'Doña Rosa cultiva verduras en las montañas. Las vende en la plaza.',
      '«She» apunta a doña Rosa y «them» a las verduras, que son varias.', 'Mira quién vende y qué vende: una mujer y varias cosas.'),
    hueco('Completa la frase', ['Customers do not [[need]] cash [[because]] Camila takes payments with her phone.'], ['so', 'needs', 'however'], 'Los clientes no necesitan efectivo porque Camila recibe pagos con su celular.',
      'Después de «do not» el verbo va sin -s; «because» da la razón de que no haga falta efectivo.', 'La segunda parte explica la primera: busca la palabra que da una razón.'),
    arma('en-es', 'However, transport is expensive.', 'Sin embargo, el transporte es caro.', ['porque', 'barato'],
      '«However» es sin embargo: anuncia algo que va en contra de lo anterior. «Expensive» es caro.', '«However» no da una razón: anuncia un contraste.'),
    lee('Lee el texto y responde', { texto: { tipo: 'texto', titulo: 'Saturday at the market',
      t: 'Every Saturday morning, farmers arrive in the main square of San Rafael with potatoes, oranges, cheese and flowers. Doña Rosa has sold vegetables here for thirty years. People come back because they know where their food comes from. Next to her, a young baker called Julián sells bread made with corn and cheese.\nHowever, life is not easy for the farmers. Transport is expensive, and when it rains the roads become dangerous. Some young people prefer to move to the city.' },
      q: 'What is the problem for the farmers?', opciones: ['Transport is expensive and the roads are dangerous', 'They have no customers', 'The square is too small', 'The baker sells their food'], answer: 0,
      porque: { 1: 'El texto dice que la gente vuelve a comprarles.', 2: 'El texto no habla del tamaño de la plaza.', 3: 'El panadero vende su propio pan.' } },
      'El segundo párrafo empieza con «However» y cuenta el problema: el transporte es caro y las vías se vuelven peligrosas.', 'Busca la palabra que anuncia un contraste y lee lo que viene después.'),
    dialogo({ lugar: 'En el mercado, el sábado', turnos: [['Doña Rosa', 'Good morning! Do you want some oranges?']],
      opciones: ['Yes, please. Can I pay with my phone?', 'Yes, please. Can I pays with my phone?', 'Yes, I want. Can I paying with my phone?', 'No, thank. I want they.'], answer: 0,
      porque: { 1: 'Después de «can» el verbo no lleva -s.', 2: 'Después de «can» el verbo va normal.', 3: 'Se dice «thanks» y el pronombre no va así.' } },
      'Se acepta con «Yes, please» y después de «can» el verbo va normal: «Can I pay…?».', 'Revisa el verbo que va después de «can» en cada opción.'),
    habla('I usually pay in cash at the market.', 'Normalmente pago en efectivo en el mercado.',
      '«In cash» es en efectivo; «usually» va antes del verbo.', 'Escúchala despacio y fíjate en la palabra que va antes del verbo.'),
    // gimnasio
    lee('Lee el texto y responde', { texto: { tipo: 'texto', t: 'Life is not easy for the farmers. However, they love their work. "If nobody buys from us, the farms will disappear," Doña Rosa explains. That is why the town council now gives free stalls to farmers who come to the square every week.' },
      q: 'Why does the town council give free stalls?', opciones: ['To help the farms continue', 'Because the farmers are rich', 'Because the square is new', 'To sell more bread'], answer: 0,
      porque: { 1: 'El texto no dice eso de los campesinos.', 2: 'El texto no habla de una plaza nueva.', 3: 'El texto no habla del pan.' } },
      '«That is why» une la ayuda con lo que dice doña Rosa: si nadie les compra, las fincas desaparecen.', 'Busca «That is why» y mira a qué oración anterior responde.'),
    dialogo({ lugar: 'En el puesto de pan', turnos: [['Julián', 'I started with one basket. Now I bake three hundred pieces every Friday.'], ['Tú', 'Wow! Do you sell everything?'], ['Julián', 'Yes, usually before ten.']],
      opciones: ['So you are a very busy baker!', 'So you are a very busy farmer!', 'So you is a very busy baker!', 'So you are a very busy customer!'], answer: 0,
      porque: { 1: 'Julián no cultiva: hornea.', 2: 'Con «you» va otra forma de «to be».', 3: 'Julián vende, no compra.' } },
      'Julián hornea y vende pan: es un panadero; y con «you» va «are».', 'Piensa qué hace Julián todos los viernes y qué forma de «to be» va con «you».'),
    opc('«This person brings food to your table in a restaurant.» Which word is it?', ['a waiter', 'a farmer', 'a baker', 'a customer'], 0,
      'Quien lleva la comida a la mesa en un restaurante es un mesero, «waiter».', 'Busca la persona que trabaja en un restaurante atendiendo las mesas.'),
  ]);
  Object.assign(l2, { palabras: ['farmer', 'baker', 'customer', 'cash', 'basket', 'square', 'however', 'because'] });

  const TERMINAL = {
    id: 'icf-terminal', title: 'Notices at the bus station',
    paras: [
      'TICKETS. Buy your ticket before you get on the bus. Drivers do not sell tickets. Students pay half price from Monday to Friday if they show their student card at the ticket office.',
      'WAITING ROOM. Please keep your bags with you at all times. Bags left alone will be removed by security. Do not leave food on the seats, and please keep the room clean for other passengers.',
      'PLATFORM 4. Closed for repairs until 15 July. Buses to the coast now leave from Platform 6. Ask at the information desk if you are not sure where to go.',
      'CAFÉ. Open every day from 5 a.m. to 10 p.m. Fresh coffee, fruit and sandwiches. Bring your own cup and get a 10 % discount on hot drinks.',
      'LOST TICKETS. If you lose your ticket, go to Window 2 with your ID. We cannot give you a new ticket without it, so always carry it when you travel.',
    ],
  };
  const Q = preg(TERMINAL, 'ingles');
  return mundo('icf-en-avisos', 'Avisos y Vocabulario', 'ingles', [l1, l2], [
    ['icf-en-avisos-1', 'Un aviso da información concreta: búscala en él antes de elegir.',
      Q('According to the notices, buses to the coast now leave from:', ['Platform 4', 'Window 2', 'Platform 6', 'The café'], 2,
        'El aviso del andén 4 dice que está cerrado por reparaciones y que los buses a la costa salen ahora del andén 6.', 'Lee el aviso PLATFORM 4 completo: dice dónde salen ahora los buses.')],
    ['icf-en-avisos-2', '«It» apunta a algo dicho antes que concuerda con él.',
      Q('In the LOST TICKETS notice, the word "it" in "without it" refers to:', ['Your ticket', 'Your ID', 'Window 2', 'The bus'], 1,
        'Para dar un tiquete nuevo hace falta el documento: «without it» es sin tu ID. Por eso dicen que lo lleves siempre.', 'Pregúntate qué hay que llevar a la ventanilla 2 para recibir un tiquete nuevo.')],
    // Ejercicios de idioma nuevos (spec 2026-12-05-ingles-idiomas): otros avisos, otro mercado.
    ['icf-en-avisos-1', 'Un aviso puede dar una regla general y una excepción: lee a quién va cada parte.',
      lee('Lee el aviso y responde', { texto: { tipo: 'aviso', titulo: 'CITY LIBRARY', t: 'The lift is out of order today. Please use the stairs on the left.\nVisitors in wheelchairs can ask a member of staff for help at the front desk.' },
        q: 'What should a visitor in a wheelchair do?', opciones: ['Ask for help at the front desk', 'Use the stairs on the left', 'Wait in the lift', 'Go to another library'], answer: 0,
        porque: { 1: 'Las escaleras son para los demás visitantes.', 2: 'El ascensor no funciona hoy.', 3: 'El aviso no manda a nadie a otra biblioteca.' } },
        'La segunda línea es para quien va en silla de ruedas: puede pedir ayuda a un empleado en la recepción.', 'Busca la línea que habla de las sillas de ruedas y lee qué pueden pedir.')],
    ['icf-en-avisos-1', '«Must» va sin «to» y «closed from … until …» dice desde cuándo y hasta cuándo.',
      hueco('Completa el aviso', ['PARK RULES', 'Dogs [[must]] stay on a lead.', 'The playground is [[closed]] from 6 p.m. [[until]] 7 a.m.'], ['must to', 'close', 'since'],
        'Reglas del parque. Los perros deben ir con correa. El parque infantil está cerrado de 6 p. m. a 7 a. m.',
        '«Must» obliga y va sin «to»; un lugar está «closed» (cerrado) y «from … until …» marca el horario.', 'Después de la palabra que obliga no va «to»; y piensa cómo se dice «hasta» una hora.')],
    ['icf-en-avisos-1', '«Staff only» es solo empleados: la respuesta cortés pide otra salida.',
      dialogo({ lugar: 'En la puerta de la sala de profesores', turnos: [['Portero', 'Sorry, this room is for staff only.']],
        opciones: ['Oh, sorry. Where can students wait?', 'Thanks, I am staff only.', 'OK, I must to go out.', 'Yes, the room is out of order.'], answer: 0,
        porque: { 1: 'Tú no trabajas ahí: eres estudiante.', 2: 'Después de «must» no va «to».', 3: 'Nadie habló de algo dañado.' } },
        'El portero dice que solo entran empleados: se pide disculpa y se pregunta dónde se puede esperar.', 'El portero te dice que no puedes entrar: responde con cortesía y pregunta otra cosa.')],
    ['icf-en-avisos-2', 'Una definición dice qué hace la persona: el verbo decide la palabra.',
      lee('Lee la definición y responde', { texto: { tipo: 'nota', t: 'This person buys things in a shop or at a market.' },
        q: 'Which word is it?', opciones: ['customer', 'baker', 'farmer', 'basket'], answer: 0,
        porque: { 1: 'Esa persona hace pan y lo vende.', 2: 'Esa persona cultiva.', 3: 'Es una cosa, no una persona.' } },
        '«Buys things» es comprar: la persona que compra es un cliente.', 'Lee el verbo de la definición: ¿esa persona vende, hace o compra?')],
    ['icf-en-avisos-2', '«Because» da la razón; «so» trae el resultado.',
      hueco('Completa la frase', ['At the fruit stall, Don Hernán only takes [[cash]] [[because]] his phone is very old.'], ['basket', 'so', 'however'],
        'En el puesto de frutas, don Hernán solo recibe efectivo porque su celular es muy viejo.',
        'Con lo que se paga es el efectivo, «cash»; y la segunda parte explica la primera, así que va «because».', 'Lo primero es con qué se paga; lo segundo explica por qué no usa el celular.')],
    ['icf-en-avisos-2', 'Una sola persona hace la acción: el verbo lleva -s.',
      arma('es-en', 'La panadera trabaja en la plaza los domingos.', 'The baker works in the square on Sundays.', ['work', 'farmer', 'sunday'],
        '«The baker» es una sola persona: «works». «En la plaza» es «in the square» y «los domingos», «on Sundays».', 'Una sola persona hace la acción: revisa la terminación del verbo y el plural del día.', ['On Sundays the baker works in the square.'])],
  ]);
})());
