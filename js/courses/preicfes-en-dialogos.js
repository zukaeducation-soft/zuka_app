// Preicfes · Inglés · mundo 2 «Conversaciones Cortas» (spec 2026-11-25-preicfes-estructura): completar una conversación con la respuesta
// que encaja. Diálogos escritos para Zuka; las explicaciones van en español.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): doce cortos por lección, dos para el gimnasio y la A–D.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg, guion } = ICF;
  const TR = 'Traduce esta frase', OYE = 'Escucha y arma lo que oíste', CF = 'Completa la frase', CC = 'Completa la conversación';
  const LEE = { aviso: 'Lee el aviso y responde', mensaje: 'Lee el mensaje y responde', nota: 'Lee el mensaje y responde', texto: 'Lee el texto y responde' };
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? OYE : TR, { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const charla = (turnos, opciones, answer, explain, hint, mas = {}) => x('en-dialogo', '¿Qué respondes?', { ...mas, turnos, opciones, answer }, explain, hint);
  const lee = (texto, q, opciones, answer, explain, hint, mas = {}) => x('en-lee', LEE[texto.tipo], { texto, q, opciones, answer, ...mas }, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // ── 1 · Everyday replies: Laura, Diego y Samuel en el paradero, camino del colegio ─────────────────────────────────────
  const l1 = Object.assign(leccion('icf-en-dialogos-1', 'Everyday replies', guion(
    ['La palabra que pregunta', 'What time pide una hora; where, un lugar; who, una persona; how long, una duración; why, una razón.'],
    ['Do, does, is', 'Does it go…? se responde Yes, it does o No, it doesn’t. Is it…? se responde Yes, it is.'],
    ['Dar y aceptar', 'Why don’t you come? invita; That would be great acepta.'],
    ['La trampa', 'Una opción puede repetir una palabra de la pregunta y no responderla.']), [
    parejas([['bus stop', 'paradero'], ['umbrella', 'dib:umbrella'], ['wet', 'mojado'], ['late', 'tarde'], ['notebook', 'dib:notebook'], ['full', 'lleno']],
      'Son las palabras de la mañana de Laura: llueve en el paradero, el bus llega tarde y va lleno.', 'Escucha cada palabra y piensa en una mañana de lluvia esperando el bus.'),
    arma('escucha', null, 'The test starts at eight in room twelve.', ['on', 'start', 'twelfth'],
      'Una hora va con «at» y un salón con «in». Con «the test» el verbo lleva -s: «starts».', 'Pon atención a la hora y al número del salón.'),
    hueco(CC, ['A: [[What time]] does the bus come?', 'B: At ten to seven.', 'A: And [[how long]] does it take?', 'B: About twenty minutes.'], ['Where', 'Which', 'Who'],
      '—¿A qué hora viene el bus? —A las siete menos diez. —¿Y cuánto se demora? —Unos veinte minutos.',
      'La respuesta dice qué preguntaron: una hora pide «what time»; una duración, «how long».', 'Lee primero cada respuesta: ¿es una hora, un lugar o una duración?'),
    charla([['Señora', 'Excuse me, does this bus go to the hospital?']],
      ['No, it doesn\'t. You need number forty.', 'No, it isn\'t. You need number forty.', 'No, I don\'t. You need number forty.', 'No, it didn\'t. You need number forty.'], 0,
      'La respuesta corta repite el auxiliar de la pregunta: «does it…?» → «No, it doesn\'t».', 'Mira el auxiliar y la palabra que va después en la pregunta.',
      { lugar: 'En el paradero, a las siete menos diez', porque: { 1: 'La pregunta no usa «is».', 2: 'Preguntan por el bus, no por ti.', 3: 'La pregunta está en presente.' } }),
    arma('es-en', '¿Cuánto tiempo se demora el bus?', 'How long does the bus take?', ['much', 'do', 'takes'],
      '«How long» pregunta por una duración. Con «does», el verbo va sin -s: «take».', 'Empieza con las dos palabras que piden una duración; después va el auxiliar.'),
    charla([['Samuel', 'I\'m new. I don\'t know where room twelve is.']],
      ['Why don\'t you come with us?', 'Why do you come with us?', 'Where are you come with us?', 'Yes, it does.'], 0,
      '«Why don\'t you…?» invita a alguien a hacer algo con nosotros.', 'Samuel necesita ayuda para llegar: busca la frase que invita.',
      { lugar: 'Al bajarse del bus', porque: { 1: 'Así se pregunta una razón, no se invita.', 2: 'Esa pregunta está mal armada.', 3: 'Samuel no hizo una pregunta de sí o no.' } }),
    arma('en-es', 'Can you help me with the test?', '¿Puedes ayudarme con la prueba?', ['puedo', 'el', 'para'],
      '«Can you…?» pide un favor: «¿puedes…?». «Help me» es «ayudarme».', 'Piensa quién pide el favor y a quién.'),
    charla([['Samuel', 'Which class are you in?']],
      ['I\'m in 11B.', 'I\'m in the bus.', 'At eight o\'clock.', 'Yes, I am.'], 0,
      '«Which class» pide un curso: «11B». Las demás repiten «in» o «I am» sin responder.', 'Fíjate en lo que pide la palabra de pregunta; no te dejes llevar por una palabra repetida.',
      { lugar: 'En el bus, de pie', porque: { 1: 'Repite «in», pero no dice un curso.', 2: 'Eso es una hora.', 3: 'No es una pregunta de sí o no.' } }),
    hueco(CF, ['Diego has a green umbrella. [[He]] opens [[it]] for Laura.'], ['She', 'him', 'them'],
      'Diego tiene un paraguas verde. Él lo abre para Laura.',
      '«He» reemplaza a Diego, que hace la acción; «it», al paraguas, una sola cosa.', 'Pregunta quién abre y qué se abre.'),
    lee({ tipo: 'mensaje', titulo: 'Laura y Diego', t: 'Laura: Diego, where are you? The bus is late again.\nDiego: I\'m at the bus stop across the street. Can you see my green umbrella?\nLaura: Yes! Wait for me, I\'m coming.' },
      'Where is Diego?', ['At the bus stop across the street', 'On the bus', 'In room twelve', 'At home'], 0,
      'Diego contesta «where are you?» con un lugar: el paradero del frente.', 'Busca la respuesta de Diego a la primera pregunta de Laura.'),
    lee({ tipo: 'aviso', titulo: 'BUS STOP · ROUTE 40', t: 'Goes to: City Hospital, Central Park, Main Square.\nFirst bus: 5:30 a.m. Last bus: 10:00 p.m.\nEvery 15 minutes.\nThis bus does not stop at the school.' },
      'Which sentence is true?', ['The bus does not go to the school.', 'The first bus leaves at 10:00 p.m.', 'It comes every hour.', 'It doesn\'t go to the hospital.'], 0,
      'La última línea dice que el 40 no para en el colegio; las demás dicen lo contrario del aviso.', 'Compara cada opción con una línea del aviso: tres dicen lo contrario.'),
    habla('Excuse me, what time does the bus come?', 'Disculpe, ¿a qué hora viene el bus?',
      '«Excuse me» abre con cortesía y «what time» pide una hora.', 'Escúchala primero y di despacio «what time does».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'On the way to school', t: 'The bus is late. At ten to seven a woman asks them a question. "Excuse me, does this bus go to the hospital?" "No, it doesn\'t," says Diego. "You need number forty."\nFinally their bus arrives. It is full, so they have to stand. "How long does it take?" asks a new student. His name is Samuel and it is his first week. "About twenty minutes," says Laura.' },
      'Why do Laura and Diego stand on the bus?', ['Because there are no free seats', 'Because they are late', 'Because Samuel is sitting', 'Because the trip is short'], 0,
      '«It is full, so they have to stand»: el bus va lleno y no hay sillas libres.', 'Busca la palabra «so»: lo que va antes es la causa.'),
    charla([['Samuel', 'How long does it take?'], ['Laura', 'About twenty minutes. Which class are you in?'], ['Samuel', 'I\'m in 11B.']],
      ['So are we!', 'So do we!', 'Neither are we!', 'So we are!'], 0,
      'Para decir «nosotros también» se repite el verbo de la frase anterior: «I\'m» → «So are we!».', 'Samuel usó el verbo «be»: la respuesta corta lo repite después de «so».',
      { yo: 'Laura y Diego', lugar: 'En el bus', porque: { 1: 'Samuel no usó «do».', 2: '«Neither» es para frases negativas.', 3: 'El orden es «so» + verbo + persona.' } }),
    opc('Diego: "What time does the test start?" Laura: "___"', ['In room twelve.', 'At eight.', 'About two hours.', 'Yes, it does.'], 1,
      '«What time» pide una hora: «At eight».', 'Mira qué dato pide la pregunta.'),
  ]), { palabras: ['what time', 'how long', 'which', 'does', 'take', 'umbrella', 'bus stop', 'late'] });

  // ── 2 · Polite answers: Paula atiende una tienda de ropa los sábados ──────────────────────────────────────────────────
  const l2 = Object.assign(leccion('icf-en-dialogos-2', 'Polite answers', guion(
    ['Pedir con cortesía', 'Could you…?, May I…? y Would you like…? son más corteses que una orden.'],
    ['Do you mind', 'Do you mind if…? pregunta si molesta: para decir que sí se puede, se responde No o Not at all.'],
    ['Rechazar sin ofender', 'I’d love to, but… dice que no con amabilidad y da la razón.'],
    ['Disculpas y suerte', 'A una queja: I’m sorry. A un examen: Good luck. A un favor: That’s very kind of you.']), [
    parejas([['shirt', 'dib:shirt'], ['jacket', 'dib:jacket'], ['shoes', 'dib:shoes'], ['customer', 'cliente'], ['price', 'precio'], ['expensive', 'caro']],
      'Son las palabras de la tienda: ropa, clientes y precios.', 'Escucha cada palabra y míralas en la tienda de ropa.'),
    arma('escucha', null, 'Could you tell me how much this jacket is?', ['are', 'many', 'these'],
      '«Could you…?» pide algo con cortesía y «how much» pregunta un precio.', 'Escucha el comienzo cortés y la pregunta por el precio.'),
    charla([['Cliente', 'This shirt has a hole in it!'], ['Paula', 'I\'m very sorry about that. Would you like a new one or your money back?']],
      ['A new one, please.', 'Yes, I would like.', 'You\'re welcome.', 'Good luck!'], 0,
      'Paula ofrece dos cosas; se escoge una y se agrega «please».', 'Paula da dos opciones: la respuesta escoge una de ellas.',
      { yo: 'Cliente', lugar: 'En la tienda, el sábado', porque: { 1: 'No se dice así: falta lo que quieres.', 2: 'Eso se dice cuando alguien da las gracias.', 3: 'Eso se le dice a alguien antes de un reto.' } }),
    hueco(CC, ['A: [[Do you mind]] if I take a photo?', 'B: Not at all. [[Go ahead]].'], ['May I', 'Would you like', 'Stop'],
      '—¿Le molesta si tomo una foto? —Para nada. Adelante.',
      '«Do you mind if…?» pregunta si molesta; «Not at all. Go ahead» da permiso.', 'La respuesta empieza con «Not at all»: ¿qué pregunta se contesta así?'),
    arma('es-en', '¿Puedo ver esas botas?', 'May I see those boots?', ['can', 'these', 'do'],
      '«May I…?» pide permiso con cortesía; «those» señala algo que está lejos: «esas».', 'Para pedir permiso con cortesía, empieza con el verbo que lo pide y luego «I».', ['Can I see those boots?']),
    charla([['Cliente', 'Do you mind if I try on this jacket?']],
      ['No, not at all. The fitting room is there.', 'Yes, go ahead. The fitting room is there.', 'Yes, I do. The fitting room is there.', 'You\'re welcome. The fitting room is there.'], 0,
      'Con «Do you mind», decir «no» es dar permiso: «No, not at all».', 'Ojo: aquí decir «sí» significa «sí me molesta».',
      { yo: 'Paula', lugar: 'Junto a los probadores', porque: { 1: '«Yes» aquí quiere decir que sí molesta.', 2: 'Eso dice que sí te molesta y luego lo dejas pasar.', 3: 'Eso se responde a un «gracias».' } }),
    hueco(CC, ['Customer: This shirt is broken!', 'Paula: I\'m very [[sorry]] about that.', 'Customer: Thank you for your help.', 'Paula: You\'re [[welcome]].'], ['please', 'luck', 'kind'],
      '—¡Esta camisa está dañada! —Lo siento mucho. —Gracias por su ayuda. —Con gusto.',
      'A una queja se pide disculpa («sorry»); a las gracias se responde «You\'re welcome».', 'Mira qué hace el cliente en cada turno: se queja o agradece.'),
    arma('en-es', 'I\'d love to, but I have an exam.', 'Me encantaría, pero tengo un examen.', ['quiero', 'una', 'y'],
      '«I\'d love to» es «me encantaría»; con «but» se rechaza con amabilidad y se da la razón.', 'La segunda parte da una razón para decir que no.'),
    lee({ tipo: 'aviso', titulo: 'MODA REYES · CHANGES', t: 'Is something wrong with your clothes? We\'re very sorry!\nYou can change them in the next 30 days. Could you bring the receipt, please?\nYou can choose a new one or your money back.' },
      'What do you need to change a shirt?', ['The receipt', 'A photo', 'Thirty dollars', 'A new shirt'], 0,
      'El aviso pide con cortesía «Could you bring the receipt, please?».', 'Busca la línea que pide algo con «Could you».'),
    charla([['Turista', 'These boots are a bit too expensive for me.']],
      ['I see. May I show you another pair?', 'Yes, they are very cheap.', 'Not at all. Go ahead.', 'Good luck with your exam.'], 0,
      'La turista no puede pagar: lo cortés es ofrecerle otro par.', 'La turista tiene un problema con el precio: ¿qué le ofrecerías?',
      { yo: 'Paula', lugar: 'En la sección de zapatos', porque: { 1: 'Ella acaba de decir lo contrario.', 2: 'Eso responde a un «Do you mind».', 3: 'Ella no habló de un examen.' } }),
    lee({ tipo: 'mensaje', titulo: 'Mr. Reyes', t: 'Hi Paula, would you mind working next Saturday? Two customers asked for you! If you can\'t, no problem. Good luck with your exam on Friday.' },
      'What does Mr. Reyes want?', ['Paula to work next Saturday', 'Paula to study on Saturday', 'To close the shop on Friday', 'To buy new clothes'], 0,
      '«Would you mind working next Saturday?» pide con cortesía que trabaje el sábado.', 'Busca la pregunta cortés del mensaje.'),
    habla('These boots are too expensive for me.', 'Estas botas son demasiado caras para mí.',
      '«Too expensive» es «demasiado caro»: así se dice con cortesía que algo no se puede pagar.', 'Escúchala y marca bien «too».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'A day at the clothes shop', t: 'In the afternoon a boy asks, "Do you mind if I take a photo of this jacket? I want to show it to my mother." Paula knows that Do you mind is a strange question, because the polite answer is no. "Not at all," she says. "Go ahead." Ten minutes later the mother arrives and buys two jackets.' },
      'Why does Paula think "Do you mind" is a strange question?', ['To say yes, you answer no', 'Because the boy speaks English', 'Because photos are not allowed', 'Because the jacket is expensive'], 0,
      'Con «Do you mind», el «no» es el permiso: para decir que sí, se responde que no.', 'Lee lo que va después de «because» en la oración sobre la pregunta.'),
    charla([['Mr. Reyes', 'How was your day?'], ['Paula', 'Tiring, but nice.'], ['Mr. Reyes', 'Would you mind working next Saturday too?']],
      ['I\'d love to, but I have an exam.', 'Yes, I mind, I\'d love to.', 'You\'re welcome.', 'Not at all, but I can\'t come.'], 0,
      '«I\'d love to, but…» rechaza con amabilidad y da la razón.', 'Paula no puede ir el sábado: busca la forma amable de decir que no.',
      { yo: 'Paula', lugar: 'A las seis, al cerrar', porque: { 1: 'Dice que le molesta y que le encantaría: se contradice.', 2: 'Eso se responde a un «gracias».', 3: '«Not at all» da permiso, y luego dice que no puede.' } }),
    opc('A customer says: "Could you help me, please?" The best answer is:', ['Of course. What do you need?', 'No, I could.', 'You\'re welcome.', 'Good luck!'], 0,
      'A un favor pedido con cortesía se responde que sí y se ofrece ayuda.', 'La persona pide ayuda: ¿qué respuesta se la da?'),
  ]), { palabras: ['could you', 'may i', 'do you mind', 'not at all', 'sorry', 'expensive', 'jacket', 'shirt', 'would you'] });

  // ── 3 · Feelings and plans: el curso planea un viaje al desierto ──────────────────────────────────────────────────────
  const l3 = Object.assign(leccion('icf-en-dialogos-3', 'Feelings and plans', guion(
    ['Cómo se siente', 'Worried, proud, exhausted, excited: la respuesta debe ir con el sentimiento.'],
    ['Planes', 'Be going to: lo que ya se decidió. Will: lo que se promete o se calcula. What if…?: se sugiere.'],
    ['De acuerdo o no', 'I agree, So do I aceptan; I don’t agree, I’d rather… prefieren otra cosa.'],
    ['Reaccionar', 'A una buena noticia: That’s great! A una mala: I’m sorry to hear that.']), [
    parejas([['happy', 'dib:happy'], ['sad', 'dib:sad'], ['tired', 'dib:tired'], ['worried', 'preocupado'], ['proud', 'orgulloso'], ['excited', 'emocionado']],
      'Son palabras para decir cómo se siente alguien.', 'Mira la cara de cada dibujo y escucha cada palabra.'),
    arma('escucha', null, 'We were exhausted, but we were proud.', ['was', 'tired', 'and'],
      'Con «we» el pasado de «be» es «were». «Exhausted» es muy cansado y «proud», orgulloso.', 'Escucha las dos palabras de sentimiento y el verbo que va con «we».'),
    charla([['Tatiana', 'My family can\'t pay for the plane. I\'m worried.']],
      ['Don\'t worry. We\'ll find a way.', 'Congratulations! That\'s great news.', 'Have a nice trip!', 'Yes, please.'], 0,
      'A alguien preocupado se le da ánimo y se le ofrece ayuda.', 'Tatiana tiene un problema: la respuesta debe ir con su sentimiento.',
      { lugar: 'En la reunión del curso', porque: { 1: 'Eso se dice ante una buena noticia.', 2: 'Eso se dice a quien se va de viaje.', 3: 'Eso responde a un ofrecimiento.' } }),
    arma('en-es', 'For the first time she looked happy.', 'Por primera vez ella se veía feliz.', ['triste', 'última', 'era'],
      '«For the first time» es «por primera vez» y «looked happy», «se veía feliz».', 'Empieza por la expresión de tiempo; «looked» habla de cómo se veía.', ['Por primera vez se veía feliz.']),
    hueco(CC, ['We [[are going to]] visit the desert next month.', 'Don\'t worry, I [[will]] help you with the money.'], ['going', 'will to', 'am going'],
      'Vamos a visitar el desierto el próximo mes. No te preocupes, te ayudaré con el dinero.',
      'Lo que ya se decidió va con «be going to»; una promesa del momento, con «will».', 'El primero es un plan ya decidido; el segundo, una promesa.'),
    charla([['Manuela', 'We need more money for the trip.']],
      ['What if we sell food at the school fair?', 'Congratulations! We need more money.', 'I\'m proud of the money.', 'Have a nice trip!'], 0,
      '«What if…?» propone una idea para resolver el problema.', 'Manuela plantea un problema: busca la frase que propone una solución.',
      { lugar: 'En la reunión del curso', porque: { 1: 'No es una buena noticia.', 2: 'Eso no propone nada.', 3: 'Todavía no viajan.' } }),
    arma('es-en', 'Vamos a vender comida en la feria.', 'We are going to sell food at the fair.', ['we\'re', 'in', 'sells'],
      'Un plan ya decidido: «are going to» + verbo. Un evento como una feria va con «at».', 'Es un plan ya decidido; fíjate en la palabra corta que va con un evento.', ['We\'re going to sell food at the fair.']),
    hueco(CC, ['A: Let\'s sell empanadas at the fair.', 'B: That\'s a brilliant idea! I [[agree]].', 'C: So [[do]] I.'], ['am agree', 'am', 'does'],
      '—Vendamos empanadas en la feria. —¡Qué gran idea! Estoy de acuerdo. —Yo también.',
      'En inglés «estar de acuerdo» es un verbo: «I agree» (sin «am»). «Yo también» con «agree» es «So do I».', '«Agree» ya es un verbo: no necesita «am». Para «yo también» se usa el auxiliar del presente.'),
    charla([['Manuela', 'I think we should go by bus. It\'s cheaper.']],
      ['I don\'t agree. I\'d rather fly.', 'I\'m agree. I\'d rather fly.', 'I don\'t agree. I\'d rather to fly.', 'I agree. I\'d rather fly.'], 0,
      '«I don\'t agree» y «I\'d rather» + verbo sin «to» prefieren otra cosa.', 'Nico prefiere el avión: revisa que no sobre ninguna palabra.',
      { yo: 'Nico', lugar: 'En la reunión del curso', porque: { 1: '«Agree» no lleva «am».', 2: 'Después de «I\'d rather» el verbo va sin «to».', 3: 'Dice que está de acuerdo y luego prefiere otra cosa.' } }),
    lee({ tipo: 'mensaje', titulo: '11B · Desert trip', t: 'Nico: I\'m a little disappointed. No plane for us.\nManuela: Come on! The bus is comfortable.\nTatiana: I agree. And I\'m bringing a speaker. We can sing for fourteen hours!\nNico: OK, OK. Now I\'m excited too.' },
      'How does Nico feel at the end?', ['Excited', 'Disappointed', 'Worried', 'Exhausted'], 0,
      'Al principio está decepcionado, pero su último mensaje dice «Now I\'m excited too».', 'Lee su último mensaje: ¿cambió su ánimo?'),
    lee({ tipo: 'aviso', titulo: 'CLASS TRIP TO THE DESERT', t: 'We will leave on 10 June at 5:00 a.m.\nBring water, a hat and a pillow.\nIf it rains, we are going to visit the museum first.\nThe bus is going to stop for lunch at noon.' },
      'What will the class do if it rains?', ['Visit the museum first', 'Stay at school', 'Leave at noon', 'Go by plane'], 0,
      'La tercera línea lo dice: «If it rains, we are going to visit the museum first».', 'Busca la línea que empieza con «If».'),
    habla('I\'m so proud of our class.', 'Estoy muy orgulloso de nuestro curso.',
      '«Proud of» es «orgulloso de».', 'Escúchala primero y di despacio «proud of».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'The trip that almost did not happen', t: '"I think we should go by bus," said Manuela. "It\'s cheaper." "I don\'t agree," answered Nico. "I\'d rather fly." Then Tatiana said quietly, "I\'m worried about the money. My family can\'t pay for a plane." There was a long silence.\nNico looked at the floor. "I\'m sorry. I didn\'t think about that," he said. "What if we sell food at the school fair?" suggested Manuela. "That\'s a brilliant idea!" said almost everybody.' },
      'Why was there a long silence at the meeting?', ['Tatiana said her family couldn\'t pay for a plane', 'Nico wanted to go by bus', 'The teacher was angry', 'Everybody agreed'], 0,
      'El silencio llega justo después de lo que dice Tatiana sobre el dinero.', 'Lee la oración que está justo antes del silencio.'),
    hueco(CC, ['A: [[What if]] we sell juice too?', 'B: Good idea! I\'m sure we [[will]] get enough money.', 'C: And I [[am going to]] make empanadas tomorrow.'], ['Why', 'going', 'will to'],
      '—¿Y si vendemos jugo también? —¡Buena idea! Seguro que conseguiremos suficiente dinero. —Y yo voy a hacer empanadas mañana.',
      '«What if» sugiere, «will» calcula lo que pasará y «am going to» cuenta un plan ya decidido.', 'Uno sugiere, otro predice y otro cuenta un plan.'),
    opc('Nico says: "I\'m a little disappointed, but I\'m excited too." This means that Nico:', ['feels sad and happy at the same time', 'is angry with the class', 'is exhausted', 'doesn\'t want to go'], 0,
      '«Disappointed» es un poco triste y «excited», emocionado: siente las dos cosas.', 'Mira las dos palabras de sentimiento que une «but».'),
  ]), { palabras: ['worried', 'proud', 'excited', 'exhausted', 'going to', 'will', 'what if', 'agree', 'trip'] });

  const CAFE = {
    id: 'icf-en-cafe', title: 'Two friends and a new job',
    paras: [
      'Sara meets her friend Julio at a café on Sunday morning. "You look happy," she says. "I am," he answers. "I got the job at the animal hospital!" "Congratulations!" says Sara. "When do you start?" "Tomorrow at seven. I\'m a little nervous."',
      'The waiter comes. "Are you ready to order?" "Could I have a coffee, please?" says Julio. "I\'m sorry, the machine is broken," says the waiter. "Would you like some tea?" Julio does not like tea very much, but he smiles. "Tea is fine, thank you."',
      '"How are you going to get there?" asks Sara. "By bike. It takes half an hour." "Do you mind if I go with you? My school is on the same street." "Not at all," says Julio. "We can talk on the way."',
      'Sara looks at her watch. Her grandmother is waiting for her. "I\'d love to stay longer, but I have to go," she says. "What about lunch on Friday? You can tell me about your first week." "That sounds great," he says. "And Sara… thanks for coming."',
    ],
  };
  const Q = preg(CAFE, 'ingles');
  return mundo('icf-en-dialogos', 'Conversaciones Cortas', 'ingles', [l1, l2, l3], [
    ['icf-en-dialogos-1', '«When» pide un momento y «how» con un viaje pide el medio.', Q('When Sara asks "How are you going to get there?", she wants to know:', ['The time Julio starts', 'The place of the hospital', 'The way Julio will travel', 'The price of the bike'], 2, 'Julio responde «By bike»: la pregunta es por el medio de transporte.', 'Mira qué responde Julio a esa pregunta.')],
    ['icf-en-dialogos-1', 'La respuesta debe dar el dato que pide la palabra de pregunta.', Q('Which answer is correct for "When do you start?"', ['By bike', 'Tomorrow at seven', 'At the animal hospital', 'A little nervous'], 1, '«When» pide un momento: mañana a las siete.', '¿Cuál opción es un momento?')],
    ['icf-en-dialogos-2', 'A «Do you mind if…?» se responde «Not at all» para dar permiso.', Q('When Julio says "Not at all", he means that:', ['He prefers to go alone', 'He does not like Sara', 'He does not have a bike', 'Sara can go with him'], 3, 'No le molesta: ella puede ir con él. Después dice que pueden hablar en el camino.', 'Lee lo que Julio agrega después.')],
    ['icf-en-dialogos-2', '«I’d love to, but…» rechaza con cortesía.', Q('Sara says "I\'d love to stay longer, but I have to go" to:', ['Leave politely', 'Order more tea', 'Invite the waiter', 'Say she is bored'], 0, 'Dice con cortesía que no puede quedarse, porque la esperan.', 'Fíjate en lo que va después de «but».')],
    ['icf-en-dialogos-3', 'La reacción va con la noticia: a un logro se felicita.', Q('Sara says "Congratulations!" because Julio:', ['Has a new job', 'Drinks tea', 'Has a new bike', 'Is nervous'], 0, 'Acaba de contar que consiguió el trabajo en el hospital de animales.', 'Lee lo que Julio dijo justo antes.')],
    ['icf-en-dialogos-3', '«What about…?» sugiere un plan.', Q('At the end, Sara and Julio decide to:', ['Work together', 'Go to see her grandmother', 'Have lunch on Friday', 'Drink coffee every Sunday'], 2, 'Sara sugiere almorzar el viernes y Julio responde que suena muy bien.', 'Busca la sugerencia que empieza con «What about».')],
  ]);
})());
