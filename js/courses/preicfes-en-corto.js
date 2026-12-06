// Preicfes · Inglés · mundo 4 «Textos Cortos» (spec 2026-11-25-preicfes-estructura): mensajes y textos de nivel básico, escritos para Zuka.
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

  // ── 1 · Short messages: una semana de notas, chats y correos de la familia Suárez ─────────────────────────────────────
  const l1 = Object.assign(leccion('icf-en-corto-1', 'Short messages', guion(
    ['¿Quién a quién?', 'Mira quién firma y a quién saluda: Dear Mr Ramos… Best wishes, Clara.'],
    ['¿Para qué?', 'Un mensaje pide, avisa, responde, invita o agradece.'],
    ['Datos', 'Subraya día, hora, lugar y lo que hay que hacer.'],
    ['Lo que no se dice', 'Si el abuelo no maneja de noche y va por la tarde, se entiende por qué puede ir.']), [
    parejas([['note', 'nota'], ['email', 'correo'], ['Dear Mr Ramos', 'Estimado señor Ramos'], ['Love, Mum', 'Con cariño, mamá'], ['Regards', 'Saludos cordiales'], ['Back at six', 'Volvemos a las seis']],
      'Son las piezas de un mensaje: cómo se saluda, cómo se despide y lo que se avisa.', 'Escucha cada una y piensa si es un saludo, una despedida o un aviso.'),
    arma('es-en', 'Por favor, pasea al perro antes del colegio.', 'Please walk the dog before school.', ['after', 'walks', 'to'],
      'Una instrucción empieza con el verbo sin «you»: «Please walk…». «Antes» es «before».', 'Una orden en inglés empieza con el verbo; fíjate en la palabra de tiempo.', ['Walk the dog before school please.']),
    lee({ tipo: 'nota', titulo: 'NOTE ON THE FRIDGE', t: 'Sofía, your blue shirt is in the washing machine, so please wear the white one. There are eggs and bread for breakfast.\nLove, Mum' },
      'Who wrote the note?', ['Sofía\'s mother', 'Sofía', 'Sofía\'s teacher', 'Sofía\'s brother'], 0,
      'La firma «Love, Mum» dice quién escribe; «Sofía» es a quien le escriben.', 'Mira la firma al final, no el nombre del comienzo.',
      { porque: { 1: 'Sofía es a quien le escriben: su nombre va al comienzo.', 2: 'Un profesor no firmaría con «Love».', 3: 'La firma no es de un hermano.' } }),
    arma('escucha', null, 'Can Grandpa bring my project tomorrow?', ['brings', 'yesterday', 'does'],
      'Después de «can» el verbo va sin -s: «bring». «Tomorrow» es mañana.', 'Escucha el verbo que va después de «can».'),
    lee({ tipo: 'mensaje', titulo: 'Email to the coach', t: 'Dear Mr Ramos, Lucas hurt his foot this morning. He can\'t run for two weeks, but he would like to come to training to help. Is that all right? Best wishes, Clara Suárez' },
      'Why did Clara write the email?', ['To ask if Lucas can come and help', 'To invite Mr Ramos to a party', 'To say thank you for a game', 'To buy new shoes'], 0,
      'Explica lo del pie y pregunta «Is that all right?»: pide permiso para que Lucas vaya a ayudar.', 'Busca la pregunta del correo: ahí está lo que quiere lograr.'),
    hueco(CF, ['Hi Sofía! Can you [[bring]] my notebook [[tomorrow]]?', 'I [[forgot]] it at your house. Thanks!'], ['bringed', 'yesterday', 'forget'],
      '¡Hola, Sofía! ¿Puedes traer mi cuaderno mañana? Lo dejé en tu casa. ¡Gracias!',
      'Después de «can» va el verbo sin cambios; algo que se pide va mañana; lo que ya pasó va en pasado: «forgot».', 'Mira qué ya pasó y qué todavía no ha pasado.'),
    charla([['Sofía', 'Mum, I left my project at home. Can Grandpa bring it tonight?']],
      ['He doesn\'t drive at night. Send a photo to your teacher.', 'Yes, he does. He drives at night.', 'Good luck with your project!', 'You\'re welcome, Sofía.'], 0,
      'El abuelo ya no maneja de noche; la mamá le da otra solución: mandar una foto.', 'Recuerda que el abuelo ya no sale en carro por la noche.',
      { yo: 'Mamá', lugar: 'Chat, lunes a las 3 p.m.', porque: { 1: 'Sofía preguntó con «can», no con «does», y el abuelo no maneja de noche.', 2: 'Sofía no va a presentar nada todavía: pide ayuda.', 3: 'Sofía no ha dado las gracias.' } }),
    arma('en-es', 'Back at six. There is pizza in the oven.', 'Volvemos a las seis. Hay pizza en el horno.', ['está', 'los', 'al'],
      '«Back at six» es «volvemos a las seis» y «there is» es «hay».', 'En una nota se dice lo mínimo: «back» es volver y «there is», hay.'),
    lee({ tipo: 'aviso', titulo: 'FOOTBALL TRAINING', t: 'New time: Saturday at 2 p.m. (not 10 a.m.)\nPlace: the school field.\nBring water and a hat.\nPlayers who can\'t run can help with the points.' },
      'What time is training now?', ['At 2 p.m.', 'At 10 a.m.', 'At 6 p.m.', 'At noon'], 0,
      'Dice «New time» y entre paréntesis la hora vieja, que ya no vale.', 'Busca «New time» y no te dejes llevar por la hora que está entre paréntesis.'),
    hueco(CF, ['Dear Ms Suárez, I\'m [[sorry]] to hear that.', 'Of course Lucas can come. Tell him to [[bring]] a pencil.', '[[Regards]], Andrés Ramos'], ['Love', 'glad', 'brings'],
      'Estimada señora Suárez: lamento oír eso. Claro que Lucas puede venir. Dígale que traiga un lápiz. Saludos cordiales, Andrés Ramos.',
      'Ante una mala noticia: «I\'m sorry to hear that». Después de «to» va el verbo sin -s. Un correo formal se despide con «Regards».', 'Es un correo formal a una mamá que no conoce bien: elige la despedida que va con «Dear».'),
    lee({ tipo: 'nota', titulo: 'NOTE ON THE FRIDGE · Saturday', t: 'Mum, Dad: we have gone to the game. Grandpa is coming with us, because it is in the afternoon. There is pizza in the oven; we made it, so don\'t worry if it looks strange. Back at six.\nSofía' },
      'Why can Grandpa go with them?', ['Because the game is not at night', 'Because he made the pizza', 'Because he is a player', 'Because Mum is at work'], 0,
      'El abuelo no maneja de noche; el partido es por la tarde, así que sí puede ir.', 'Recuerda lo que dijo la mamá en el chat sobre el abuelo y lee lo que va después de «because».'),
    habla('Please bring a pencil and a hat.', 'Por favor, trae un lápiz y un sombrero.',
      'Una instrucción amable: «please» y el verbo sin «you».', 'Escúchala primero y di despacio «a pencil and a hat».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'One week of messages', t: 'NOTE ON THE FRIDGE (Monday): Kids, I have an early meeting. Lucas, please walk the dog before school. Love, Mum.\nCHAT (Monday): Sofía: Mum, I left my project at home and it is for tomorrow morning. Can Grandpa bring it? Mum: He doesn\'t drive at night any more. Ask your teacher if you can send a photo.\nEMAIL (Wednesday): Dear Ms Suárez, I\'m sorry Lucas hurt his foot. Of course he can come and write down the points on Saturday. Regards, Andrés Ramos.\nNOTE ON THE FRIDGE (Saturday): We have gone to the game with Grandpa. There is pizza in the oven. Back at six. Sofía.' },
      'What is the main idea of the messages?', ['A busy family solves small problems during one week', 'A boy wins a football game', 'A mother looks for a new job', 'Two friends plan a party'], 0,
      'Cada mensaje trae un problema pequeño (el proyecto, el pie) y su solución; la idea vale para todos.', 'Busca la opción que sirve para los cuatro mensajes, no solo para uno.'),
    arma('es-en', 'Lucas no puede correr durante dos semanas.', 'Lucas can\'t run for two weeks.', ['cannot', 'during', 'runs'],
      'Una duración (dos semanas) va con «for», no con «during». Después de «can\'t», el verbo va sin -s.', '«Durante» con un número de días o semanas no se traduce palabra por palabra.', ['Lucas cannot run for two weeks.']),
    opc('Read the note: "Kids, I have an early meeting. Lucas, please walk the dog before school." Mum wrote the note to:', ['give instructions to her children', 'invite the neighbours', 'say sorry to Lucas', 'ask for a dog'], 0,
      'Saluda a los hijos y les dice qué hacer: es una nota con instrucciones.', 'Mira a quién saluda la nota y qué les pide.'),
  ]), { palabras: ['note', 'dear', 'love', 'regards', 'please', 'bring', 'tomorrow', 'back at', 'can\'t'] });

  // ── 2 · What the text says: Nelson lleva libros en burro a las veredas ────────────────────────────────────────────────
  const l2 = Object.assign(leccion('icf-en-corto-2', 'What the text says', guion(
    ['Idea principal', 'De qué trata todo el texto, no un párrafo.'],
    ['Detalles', 'Quién, dónde, cuándo, cuánto: están escritos.'],
    ['Palabra por el contexto', 'Si no conoces una palabra, mira lo que la rodea.'],
    ['Correct, wrong, doesn’t say', 'Una opción puede sonar bien y no estar en el texto.']), [
    parejas([['donkey', 'burro'], ['library', 'biblioteca'], ['village', 'vereda'], ['farm', 'finca'], ['river', 'río'], ['road', 'carretera']],
      'Son las palabras de la historia de un profesor que lleva libros al campo.', 'Escucha cada palabra y piensa en un camino rural.'),
    arma('escucha', null, 'Every weekend he visits eight villages.', ['visit', 'in', 'village'],
      'Con «he» el verbo lleva -s: «visits». Ocho veredas es plural: «villages».', 'Fíjate en quién hace la acción y en cuántas veredas son.'),
    lee({ tipo: 'texto', titulo: 'The library with four legs', t: 'Nelson Bravo is a teacher. Many of his students had no books at home, and there was no road to the town. So he put forty books on his donkey and went from farm to farm. Today he has two donkeys and almost two thousand books. Every weekend children wait for him under a tree in eight villages.' },
      'What is the text mainly about?', ['A teacher who takes books to children on donkeys', 'How to take care of a donkey', 'A new road to the town', 'A teacher who sells books'], 0,
      'Todo el texto cuenta cómo Nelson lleva libros a los niños en burro.', 'Busca la opción que sirve para todo el texto, no solo para una oración.',
      { porque: { 1: 'Los burros salen, pero el texto no explica cómo cuidarlos.', 2: 'Dice que no había carretera.', 3: 'El texto no dice que los venda.' } }),
    arma('es-en', 'Los niños esperan al profesor debajo de un árbol.', 'The children wait for the teacher under a tree.', ['waits', 'on', 'to'],
      '«Esperar a alguien» es «wait for». Con «the children» el verbo va sin -s.', 'Recuerda la palabra corta que va después de «wait» cuando se espera a alguien.', ['Children wait for the teacher under a tree.']),
    lee({ tipo: 'texto', titulo: 'The parents', t: 'At first, some parents were not happy. They thought that reading was a waste of time. Nelson did not argue. He started to bring books about cows, corn and water. Soon the parents were asking for them.' },
      'Which of these does the text NOT say?', ['The parents paid for the books', 'Some parents were not happy at first', 'Nelson brought books about cows', 'Later the parents wanted the books'], 0,
      'Tres opciones están escritas; que los padres pagaran no aparece en ninguna oración.', 'Busca cada opción en el texto: una no se puede señalar.'),
    charla([['Periodista', 'Why don\'t you use a motorbike?']],
      ['Because a motorbike can\'t cross the river.', 'Yes, I use a motorbike every day.', 'At eight in the morning.', 'With my donkeys, Comma and Period.'], 0,
      'A «why» se responde con una razón: la moto no cruza el río.', 'La pregunta empieza con «why»: busca una razón.',
      { yo: 'Nelson', lugar: 'Una entrevista para la revista', porque: { 1: 'No es una pregunta de sí o no, y él no usa moto.', 2: 'Eso es una hora.', 3: 'Eso dice con qué, pero no por qué.' } }),
    hueco(CF, ['The books were [[wet]], so the children put them in the [[sun]] to dry.'], ['hot', 'rain', 'cold'],
      'Los libros estaban mojados, así que los niños los pusieron al sol para que se secaran.',
      'Si hay que secarlos, estaban mojados («wet»); y para secar algo se pone al sol.', 'Lee el final de la oración: «to dry» te dice qué pasaba y dónde los pusieron.'),
    arma('en-es', 'Reading is not a waste of time.', 'Leer no es una pérdida de tiempo.', ['el', 'perder', 'un'],
      '«A waste of time» es «una pérdida de tiempo»: algo que no sirve.', 'La expresión «a waste of time» va junta; tradúcela como una sola idea.'),
    lee({ tipo: 'aviso', titulo: 'MOBILE LIBRARY', t: 'We visit three villages: El Roble and La Palma on Saturday, Santa Rita on Sunday.\nKeep each book for two weeks.\nTell the story to someone and get one more week!' },
      'A boy tells the story to his sister. How long can he keep the book?', ['Three weeks', 'Two weeks', 'One week', 'One month'], 0,
      'Dos semanas de siempre más una extra por contar la historia: tres.', 'Suma las semanas: las de siempre y la extra.'),
    hueco(CF, ['When Nelson arrives, the [[children]] hug the [[donkeys]] first.'], ['child', 'donkey', 'teachers'],
      'Cuando Nelson llega, los niños abrazan primero a los burros.',
      'Son muchos niños («children», plural irregular) y dos burros («donkeys»).', 'Cuenta cuántos son: en los dos huecos va un plural.'),
    lee({ tipo: 'texto', titulo: 'Bad days', t: 'Once, thieves took his bag and found only fairy tales, so they gave it back. Another time, one donkey fell into the river. He was fine, but sixty books were wet. Some of those books look terrible now, but they are everybody\'s favourites.' },
      'In the text, "look terrible" means that the books:', ['are in bad condition', 'are very expensive', 'are boring', 'are new'], 0,
      'Se mojaron en el río: por eso se ven mal, aunque todos los quieran.', 'Lee lo que les pasó a esos libros justo antes.'),
    habla('A book is not finished until you tell it.', 'Un libro no se termina hasta que lo cuentas.',
      'Es la frase de Nelson: «until» es «hasta que».', 'Escúchala primero y di despacio «until you tell it».'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'A library with four legs', t: 'When Nelson Bravo was a young teacher, he put forty books on his donkey and went from farm to farm. He thought that nobody would open the door. He came back with an empty bag.\nNow he has two donkeys and almost two thousand books. Children can keep a book for two weeks and, if they tell the story to someone else, they get an extra week. Once, sixty books were wet after a donkey fell into the river. The children dried them page by page.\nNelson does not use a motorbike. He says that nobody runs out of the house to see a motorbike.' },
      'What can we say about Nelson?', ['He is patient and loves his work', 'He wants to get rich', 'He doesn\'t like children', 'He is a new teacher'], 0,
      'Lleva años yendo de vereda en vereda y no cambia los burros: eso muestra paciencia y amor por lo que hace.', 'No está escrito con esas palabras: piensa en lo que hace cada fin de semana desde joven.'),
    arma('es-en', 'Si cuentan la historia, reciben una semana extra.', 'If they tell the story, they get an extra week.', ['tells', 'one', 'gets'],
      'Con «they» los verbos van sin -s: «tell», «get». «Una semana extra» es «an extra week».', 'Revisa la terminación de los dos verbos: los hace «they».'),
    opc('Why did the thieves give Nelson\'s bag back?', ['It had only fairy tales in it', 'Nelson asked them', 'The police came', 'The donkey ran after them'], 0,
      'Solo encontraron cuentos de hadas, «so they gave it back»: no les servía.', 'Busca la oración de los ladrones y lee lo que hay antes de «so».'),
  ]), { palabras: ['donkey', 'library', 'villages', 'children', 'books', 'river', 'tell', 'wet', 'week'] });

  const PIANO = {
    id: 'icf-en-piano', title: 'The piano at the station',
    paras: [
      'Last year, somebody left an old piano at the train station in our town. There was a note on it: "Play me. I am free." At first, people only looked at it. Then a cleaner called Marta sat down one night, after work, and played a song that she had learned when she was six.',
      'Someone made a video, and soon the station was full of music. Students played before class, and an old man came every day at five to play the same waltz. The trains were still late, but nobody complained as much as before.',
      'In December, the company wanted to take the piano away because some passengers could not hear the announcements. People signed a letter, and the company had a better idea: now there is a small red light on the piano. When it turns on, you stop playing for a minute.',
      'Marta still cleans the station. On Fridays she gives lessons there for free. Her oldest student is the man of the waltz. He is learning a second song.',
    ],
  };
  const Q = preg(PIANO, 'ingles');
  return mundo('icf-en-corto', 'Textos Cortos', 'ingles', [l1, l2], [
    ['icf-en-corto-1', 'Busca qué hay que hacer y cuándo.', Q('When the red light turns on, people must:', ['Leave the station', 'Play louder', 'Wait for a minute without playing', 'Buy a ticket'], 2, '«You stop playing for a minute»: hay que parar un minuto.', 'Lee la última oración del párrafo 3.')],
    ['icf-en-corto-2', 'La idea principal vale para todo el texto.', Q('What is the text mainly about?', ['A train company that loses money', 'An old man who can\'t play', 'A cleaner who leaves her job', 'How a piano changed life at a station'], 3, 'Todo el texto cuenta lo que pasó en la estación desde que apareció el piano.', 'Busca la opción que sirve para los cuatro párrafos.')],
    // Ejercicios de idioma nuevos (spec 2026-12-05-ingles-idiomas): otros mensajes, otra biblioteca que viaja.
    ['icf-en-corto-1', 'Un mensaje avisa, pide o invita: el propósito sale de lo que pide hacer.',
      lee({ tipo: 'nota', titulo: 'NOTE ON THE DOOR', t: 'Dear neighbours, the water will be off tomorrow from 8 a.m. to 1 p.m. because of repairs. Please keep some water in bottles.\nRegards, Building Administration' },
        'Why did the administration write the note?', ['To warn neighbours about the water', 'To invite neighbours to a meeting', 'To ask for money for repairs', 'To sell water bottles'], 0,
        'La nota avisa que mañana no habrá agua y pide guardar agua en botellas: es un aviso.', 'Lee qué pasará mañana y qué piden que hagan los vecinos.',
        { porque: { 1: 'La nota no habla de ninguna reunión.', 2: 'Habla de arreglos, pero no pide dinero.', 3: 'Pide guardar agua, no comprarla.' } })],
    ['icf-en-corto-1', '«Can\'t» y «can» cambian todo el mensaje; lo que se pide va en el futuro.',
      hueco(CF, ['Hi Tomás! I [[can\'t]] play football [[tomorrow]] because I have a cold.', 'Please [[bring]] my ball back on Saturday. Thanks!'], ['yesterday', 'brings', 'can'],
        '¡Hola, Tomás! No puedo jugar fútbol mañana porque tengo gripa. Por favor, devuélveme el balón el sábado. ¡Gracias!',
        'Con gripa no se puede jugar: «can\'t». «Can\'t play» habla de algo que viene: «tomorrow». Después de «please» va el verbo sin -s: «bring».', 'Piensa qué hace alguien con gripa y si el partido ya pasó o todavía no.')],
    ['icf-en-corto-1', 'Un correo formal saluda con «Dear» y el nombre de la persona.',
      arma('escucha', null, 'Dear Ms Rojas, I can\'t come to class today.', ['comes', 'tomorrow', 'at'],
        '«Dear Ms Rojas» saluda con respeto; después de «can\'t» el verbo va sin -s: «come».', 'Escucha el saludo formal y el verbo que va después de la negación.')],
    ['icf-en-corto-2', 'La causa de lo que alguien hace suele ir antes de «so».',
      lee({ tipo: 'texto', titulo: 'The boat library', t: 'In the villages along the Atrato River there are no roads, so Doña Carmen takes books by boat. She visits five villages every month. The children choose two books each and keep them for four weeks. When the books come back wet, she dries them on the roof of her boat.' },
        'Why does Doña Carmen travel by boat?', ['Because there are no roads', 'Because she likes rivers', 'Because the books are wet', 'Because the children live on the boat'], 0,
        '«There are no roads, so Doña Carmen takes books by boat»: lo que va antes de «so» es la causa.', 'Busca la palabra «so»: lo que va antes explica el viaje.',
        { porque: { 1: 'El texto no habla de sus gustos.', 2: 'Los libros mojados son un problema del viaje, no su causa.', 3: 'Los niños viven en las veredas.' } })],
    ['icf-en-corto-2', 'La respuesta da el dato que pide la pregunta: «how long» pide una duración.',
      charla([['Periodista', 'How long can the children keep the books?']],
        ['For four weeks, and then I come back.', 'Every month, by boat.', 'Five villages.', 'Because there are no roads.'], 0,
        '«How long» pide una duración: cuatro semanas.', 'Mira qué dato pide la pregunta: ¿un lugar, una razón o un tiempo?',
        { yo: 'Doña Carmen', lugar: 'Una entrevista en la radio', porque: { 1: 'Eso dice cada cuánto va ella, no cuánto tiempo los guardan.', 2: 'Eso es un número de lugares.', 3: 'Eso es una razón.' } })],
    ['icf-en-corto-2', 'Los plurales y el contexto: un bote llega por el río.',
      hueco(CF, ['The [[children]] were waiting by the [[river]] when the boat arrived.'], ['child', 'road', 'library'],
        'Los niños estaban esperando junto al río cuando llegó el bote.',
        '«Were» pide un plural: «children». Un bote llega por el agua: «river».', 'El verbo «were» dice si son uno o varios; y piensa por dónde llega un bote.')],
  ]);
})());
