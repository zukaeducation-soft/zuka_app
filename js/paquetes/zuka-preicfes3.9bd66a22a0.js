// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-en-dialogos.js
// Lecciones muy detalladas del mundo «icf-en-dialogos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cómo se contesta en cada situación, en español y con
// la frase inglesa a la vista; los ejercicios van intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Everyday replies
  xpDetalla('icf-en-dialogos-1', {
    antes: [
      ['Desde cero: saludar y pedir paso',
        mira('Empecemos desde cero. Una **conversación** es un ir y venir: alguien dice algo y otro **contesta**.', [['Hello!', 'Good morning!'], ['How are you?'], ['Fine, thanks.', 'Not very well.'], ['Excuse me.', 'Don’t worry.'], ['Of course.', 'Thank you.'], ['Finally,']], [
          ['«Hello» es hola y «good morning», buenos días.', [0, 1]],
          ['«How are you?» quiere decir: ¿cómo estás?', [2]],
          ['«Fine, thanks» es bien, gracias; «not very well», no muy bien.', [3, 4]],
          ['«Excuse me», disculpe, se dice antes de preguntarle algo a alguien.', [5]],
          ['«Don’t worry» es no te preocupes.', [6]],
          ['«Of course» es claro que sí, y «thank you», gracias.', [7, 8]],
          ['«Finally» quiere decir finalmente: el último paso de una historia.', [9]],
        ], 'hello hola, how are you cómo estás, excuse me disculpe, don’t worry no te preocupes.'),
        toca('Un amigo dañó sin querer tu lápiz y te pide perdón. Toca cómo lo **tranquilizas**.', [1], ['Excuse me.', 'Don’t worry.', 'Good morning!', 'How are you?'],
          'Busca la que le quita la preocupación.', 'Con «don’t worry» le dices que no se preocupe.')],
      ['Desde cero: el paradero y el colegio',
        mira('Estas son las **cosas** de la historia de esta lección. Léelas despacio.', [['bus stop', 'umbrella', 'rain'], ['shoes', 'wet', 'dry'], ['test', 'subject', 'teacher'], ['notebook', 'key', 'student'], ['week', 'class', 'room'], ['full', 'late', 'early'], ['new', 'nervous', 'across the street']], [
          ['«Bus stop» es paradero, «umbrella», sombrilla, y «rain», lluvia o llover.', [0, 1, 2]],
          ['«Shoes» son zapatos, «wet», mojado, y «dry», seco.', [3, 4, 5]],
          ['«Test» es una prueba, «subject», la materia, y «teacher», quien enseña.', [6, 7, 8]],
          ['«Notebook» es cuaderno, «key», llave, y «student», estudiante.', [9, 10, 11]],
          ['«Week» es semana, «class», clase, y «room», salón o espacio libre.', [12, 13, 14]],
          ['«Full» es lleno, «late», tarde o retrasado, y «early», temprano.', [15, 16, 17]],
          ['«New» es nuevo, «nervous», nervioso, y «across the street», al otro lado de la calle.', [18, 19, 20]],
        ], 'umbrella sombrilla, wet mojado, subject materia, full lleno, late tarde, early temprano.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['mojado', 'materia', 'llave', 'sombrilla'], [2, 3, 0, 1],
          ['key', 'umbrella', 'wet', 'subject'], 'Piensa cuáles son objetos y cuál dice cómo quedó algo con la lluvia.',
          'key llave, umbrella sombrilla, wet mojado y subject materia.')],
      ['Desde cero: las acciones de la mañana',
        mira('Y estos son los **verbos**, o sea lo que hacen las personas de la historia.', [['forget', 'forgot'], ['remember', 'study', 'start'], ['wait', 'arrive', 'need'], ['run', 'come', 'take'], ['sit', 'stand', 'get off'], ['open', 'laugh', 'stop'], ['help', 'thank', 'leave']], [
          ['«Forget» es olvidar y su pasado es «forgot», olvidó.', [0, 1]],
          ['«Remember» es recordar, «study», estudiar, y «start», empezar.', [2, 3, 4]],
          ['«Wait» es esperar, «arrive», llegar, y «need», necesitar.', [5, 6, 7]],
          ['«Run» es correr, «come», venir, y «take», tomar o demorarse.', [8, 9, 10]],
          ['«Sit» es sentarse, «stand», estar de pie, y «get off», bajarse del bus.', [11, 12, 13]],
          ['«Open» es abrir, «laugh», reírse, y «stop», parar.', [14, 15, 16]],
          ['«Help» es ayudar, «thank», dar las gracias, y «leave», salir de un lugar.', [17, 18, 19]],
        ], 'forget olvidar, wait esperar, stand estar de pie, get off bajarse, take demorarse.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['olvidar', 'estar de pie', 'bajarse', 'empezar'], [2, 0, 3, 1],
          ['get off', 'forget', 'start', 'stand'], 'Imagina cada acción en el bus o antes de la prueba.',
          'get off bajarse, forget olvidar, start empezar y stand estar de pie.')],
      ['Desde cero: decir la hora',
        mira('En los diálogos preguntan mucho por la **hora**. Se dice distinto que en español.', [['five o’clock'], ['half past two'], ['ten to nine'], ['at noon', 'at night'], ['minutes', 'hours', 'about'], ['at last', 'on time'], ['What time is it?']], [
          ['«O’clock» marca la hora en punto: «five o’clock», las cinco.', [0]],
          ['«Half past two» es media hora pasadas las dos: las 2:30.', [1]],
          ['«Ten to nine» es diez para las nueve, o sea las 8:50.', [2]],
          ['«At» es a: «at noon», al mediodía, y «at night», de noche.', [3, 4]],
          ['«Minutes» son minutos, «hours», horas, y «about», más o menos.', [5, 6, 7]],
          ['«At last» es por fin, y «on time», a la hora justa.', [8, 9]],
          ['«What time is it?» pregunta: ¿qué hora es?', [10]],
        ], 'O’clock: en punto. Half past: y media. Ten to: diez para. About: más o menos.'),
        margen('Pon al margen la hora que dice cada frase.', ['3:30', '3:50', '9:00'], [2, 0, 1],
          ['nine o’clock', 'half past three', 'ten to four'], 'Mira si la frase dice en punto, media o minutos que faltan.',
          'Las 9:00, las 3:30 y diez para las cuatro, que son las 3:50.')],
    ],
    luego: {
      'El auxiliar se repite': [
        ['Paso a paso: qué clase de dato piden',
          mira('Las **primeras palabras** de la pregunta dicen qué dato debe traer la respuesta.', [['What time is lunch?', 'At half past twelve.'], ['How long is the trip?', 'Three days.'], ['Which bag is yours?', 'The blue one.'], ['Does the shop sell milk?', 'Yes, it does.']], [
            ['«What time» pide una hora: la respuesta suena a reloj.', [0, 1], { 0: 'hora' }],
            ['«How long» pide duración: cuánto tiempo toma algo.', [2, 3], { 1: 'duración' }],
            ['«Which» es cuál: pide escoger una cosa entre varias.', [4], { 2: 'escoger' }],
            ['«The blue one» es la azul: «one» evita repetir «bag».', [5, 4]],
            ['«Yours» quiere decir la tuya o el tuyo.', [4]],
            ['Si empieza con «Does», se responde sí o no, repitiendo «does».', [6, 7], { 3: 'sí o no' }],
            ['Antes de responder, di en español qué dato te están pidiendo.', [0, 2, 4, 6]],
          ], 'What time: hora. How long: duración. Which: cuál. Does: sí o no, con does.'),
          margen('Pon al margen la respuesta de cada pregunta.', ['At six.', 'Two weeks.', 'The small one.', 'No, he doesn’t.'], [1, 3, 0, 2],
            ['How long is the course?', 'Does Pedro drive?', 'What time is dinner?', 'Which house is yours?'], 'Nombra en cada pregunta el dato: tiempo que dura, sí o no, hora o elección.',
            'La duración son dos semanas, «does» pide sí o no, la hora es a las seis y la casa, la pequeña.')],
        ['Paso a paso: invitar o pedir un favor',
          mira('Algunas preguntas **invitan** a hacer algo; otras **piden ayuda**.', [['Why don’t you stay?'], ['Let’s play cards.'], ['Would you like to dance?'], ['Can you carry this?'], ['Could you speak slowly?']], [
            ['«Why don’t you stay?», ¿por qué no te quedas?, es una invitación.', [0], { 0: 'invitation' }],
            ['«Let’s», que junta «let us», propone: juguemos cartas.', [1], { 1: 'invitation' }],
            ['«Would you like to dance?», ¿te gustaría bailar?, también invita.', [2], { 2: 'invitation' }],
            ['«Can you carry this?», ¿puedes cargar esto?, pide ayuda.', [3], { 3: 'request' }],
            ['«Could you speak slowly?» pide con más suavidad que hables despacio.', [4], { 4: 'request' }],
            ['«Invitation» es invitación y «request for help», pedido de ayuda.', [0, 3]],
            ['Pregunta clave: ¿ofrece un plan o necesita que le hagan algo?', [2, 4]],
          ], 'Why don’t you, let’s y would you like invitan; can you y could you piden un favor.'),
          margen('Pon al margen qué hace cada frase.', ['invitation', 'request for help'], [1, 0],
            ['Could you lend (prestar) me a ruler?', 'Why don’t you join (unirte a) our team?'], 'Mira cómo empieza cada una y quién gana con lo que se pide.',
            'Prestar una regla es un favor; unirse al equipo es una invitación.')],
        ['Paso a paso: quién está hablando',
          mira('En una historia, las **comillas** encierran lo que se dice. Falta saber **quién** lo dice.', [['“I’m hungry,” says Rosa.'], ['“Me too,” answers Juan.'], ['“Do you have bread?” asks Rosa.'], ['Juan smiles. “Here you are.”']], [
            ['Las comillas muestran las palabras exactas que alguien pronuncia.', [0]],
            ['Detrás va el verbo de decir y el nombre: «says Rosa», dice Rosa.', [0], { 0: 'Rosa' }],
            ['«Answers» es contesta: ahora habla Juan.', [1], { 1: 'Juan' }],
            ['«Asks» es pregunta: vuelve a hablar Rosa.', [2], { 2: 'Rosa' }],
            ['Sin verbo de decir, mira quién actúa justo antes de las comillas.', [3], { 3: 'Juan' }],
            ['«Me too» es yo también y «here you are», aquí tienes.', [1, 3]],
          ], 'Busca says, asks o answers junto a las comillas: el nombre de al lado es quien habla.'),
          margen('«“Stop!” says Clara. “Sure,” answers the driver (conductor). Mario waves: “Bye!”» ¿Quién la dice?', ['Mario', 'Clara', 'the driver'], [2, 0, 1],
            ['“Sure.”', '“Bye!”', '“Stop!”'], 'Vuelve al texto y busca el nombre pegado a cada frase.',
            'Clara pide parar, el conductor acepta y Mario se despide.')],
      ],
      'La trampa de la palabra repetida': [
        ['Paso a paso: él, ella y la cosa',
          mira('**He**, **she** e **it** reemplazan nombres. Hay que saber **a quién** o **a qué**.', [['Camilo', 'has', 'a kite.'], ['Rita', 'has', 'a ball.'], ['He', 'flies', 'it.'], ['She', 'kicks', 'it.']], [
            ['«He» es un hombre o un niño: aquí, Camilo.', [6, 0]],
            ['«Flies» es hace volar. ¿Qué vuela? La cometa, «kite».', [7, 2]],
            ['Entonces «it», en esa línea, es la cometa.', [8, 2]],
            ['«She» es Rita, y «kicks» quiere decir patea.', [9, 10, 3]],
            ['Lo que se patea es el balón: ahí «it» es «a ball».', [11, 5]],
            ['La acción te dice cuál de las cosas puede ser «it».', [7, 10]],
          ], 'He y she son personas; it es una cosa: escoge la que encaja con la acción.'),
          toca('«Hugo has a chair and a guitar. He plays it.» Toca lo que es **it**.', [2], ['Hugo', 'a chair', 'a guitar'],
            'Mira con cuál cosa tiene sentido la acción.', 'Lo que se toca como música es la guitarra.')],
        ['Paso a paso: buscar por el comienzo',
          mira('Para saber **en qué párrafo** buscar, lee solo el **comienzo** de cada uno.', [['Marta is at the market.'], ['She talks with a seller about prices.'], ['The street is very noisy.'], ['At noon she goes home.']], [
            ['«Where is Marta?», ¿dónde está?: «at the market», en el mercado.', [0], { 0: 'lugar' }],
            ['«What do they talk about?», ¿de qué hablan?: de «prices», precios.', [1], { 1: 'tema' }],
            ['«Why» es por qué: pide un motivo.', [2]],
            ['«Why can’t she hear?», ¿por qué no oye?: «noisy», ruidoso, en el tercero.', [2], { 2: 'ruido' }],
            ['«When does she leave?», ¿cuándo se va?: el cuarto, que trae la hora.', [3], { 3: 'hora' }],
            ['Si dudas, busca una palabra del mismo tema, aunque no sea la idéntica.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y une su tema con el comienzo de un párrafo.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['What game do they play?', 'Who arrives late?', 'Where is Julián?'], [2, 0, 1],
            ['Julián is in the park.', 'His friends start a basketball match.', 'His cousin comes after the others.'], 'Piensa qué pide cada pregunta: un juego, una persona o un lugar.',
            'El lugar está en el uno, el juego en el dos y quién llega tarde en el tres.')],
        ['Paso a paso: otra forma de decirlo',
          mira('Para reemplazar una palabra, **prueba cada opción** dentro de la oración.', [['I am', 'glad', 'to see you.'], ['happy', 'angry'], ['Please', 'shut', 'the window.'], ['close', 'paint'], ['huge', '=', 'enormous']], [
            ['La pregunta es: ¿la opción cuenta la misma escena?', [1, 6]],
            ['«Glad» es contento, como «happy»; «huge» y «enormous», enorme.', [1, 3, 10, 12]],
            ['«Angry», bravo, voltea la idea: se tacha.', [], undefined, [4]],
            ['«Shut» es cerrar, y «close», como acción, también.', [6, 8]],
            ['«Paint» es pintar: es otra acción y no sirve.', [], undefined, [9]],
            ['El reemplazo puede tener varias palabras, no solamente una.', [1]],
            ['Y debe contar el mismo tiempo que la palabra que cambia.', [3, 8]],
          ], 'Sirve la opción que deja la oración con la misma idea, aunque use más palabras.'),
          toca('«Marta has a huge bag.» Toca lo que dice **lo mismo** que «huge».', [1], ['very small', 'very big', 'very old'],
            '«Huge» habla del tamaño: decide hacia qué lado.', '«Huge» es enorme, o sea muy grande.')],
        ['Paso a paso: lo contrario',
          mira('Muchas frases **falsas** dicen justo lo **contrario** de lo que cuenta el texto.', [['The café is closed today.'], ['The soup was cold.'], ['“The café is open.”'], ['“The soup was hot.”']], [
            ['Las frases entre comillas son las falsas: busca la prueba.', [2, 3]],
            ['La primera dice que el café está abierto, «open».', [2]],
            ['El texto dice «closed», cerrado: esa es la prueba.', [0], { 0: 'prueba' }, [2]],
            ['La segunda dice que la sopa estaba caliente, «hot».', [3]],
            ['El texto dice «cold», fría: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['Parejas contrarias: «open» y «closed», «hot» y «cold», «near» y «far».', [0, 1]],
          ], 'Busca la oración del mismo tema y mira si trae la palabra contraria.'),
          toca('Es falso que «Pablo is sad (triste)». Toca la oración que lo **desmiente**.', [1], ['Pablo has a dog.', 'Pablo is smiling (sonriendo) and happy.', 'Pablo lives near me.'],
            'Busca la que habla de cómo se siente.', 'Si sonríe y está feliz, no está triste.')],
        ['Errores que quitan puntos al contestar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['How long is it? — At five.', '— About an hour.'], ['Does she cook? — Yes, she is.', '— Yes, she does.'], ['Are you ready? — Yes, I do.', '— Yes, I am.'], ['Where is it? — On Monday.', '— On the table.'], ['What time is it? — It is a clock.', '— It is two o’clock.']], [
            ['«How long» pide duración: una hora de reloj no responde.', [1], undefined, [0]],
            ['La pregunta usa «does»: la respuesta también.', [3], undefined, [2]],
            ['«Are you…?» se contesta con «am», no con «do».', [5], undefined, [4]],
            ['«Where» pide un lugar, no un día.', [7], undefined, [6]],
            ['«What time» pide la hora; «clock», reloj, solo repite la idea.', [9], undefined, [8]],
            ['Mira la primera palabra y el auxiliar antes de escoger.', [1, 3, 5, 7, 9]],
          ], 'Responde el dato que se pide y usa el mismo auxiliar de la pregunta.'),
          toca('Toca los **dos** diálogos bien contestados.', [1, 2], ['Can you swim? — Yes, I do.', 'Can you swim? — Yes, I can.', 'Is he here? — No, he isn’t.', 'Is he here? — No, he doesn’t.'],
            'Compara el primer verbo de la pregunta con el de la respuesta.', '«Can» se contesta con «can» e «is» con «isn’t».')],
      ],
    },
    practica: {
      'Paso a paso: qué clase de dato piden': ['voz-de-la-fuente'],
      'Paso a paso: invitar o pedir un favor': ['genero-o-cita'],
      'Paso a paso: quién está hablando': ['pinta-voces'],
      'Paso a paso: él, ella y la cosa': ['tira-referente'],
      'Paso a paso: buscar por el comienzo': ['donde-mirar'],
      'Paso a paso: otra forma de decirlo': ['cambia-palabra'],
      'Paso a paso: lo contrario': ['descarta-prueba'],
    },
    cierre: 'Mira cómo empieza la pregunta, qué dato pide y qué auxiliar usa; luego contesta como una persona.',
  });

  // ============================================================================================================ 2 · Polite answers
  xpDetalla('icf-en-dialogos-2', {
    antes: [
      ['Desde cero: la tienda de ropa',
        mira('Empecemos desde cero con las **cosas** y la **gente** de una tienda de ropa.', [['shop', 'boss', 'rule'], ['customer', 'tourist', 'boy'], ['shirt', 'boots', 'jacket'], ['hole', 'pair', 'photo'], ['money', 'price', 'dollars'], ['Saturday', 'afternoon', 'exam']], [
          ['«Shop» es tienda, «boss», jefe, y «rule», regla o norma.', [0, 1, 2]],
          ['«Customer» es cliente, «tourist», turista, y «boy», muchacho.', [3, 4, 5]],
          ['«Shirt» es camisa, «boots», botas, y «jacket», chaqueta.', [6, 7, 8]],
          ['«Hole» es hueco o roto, «pair», par, y «photo», foto.', [9, 10, 11]],
          ['«Money» es plata, «price», precio, y «dollars», dólares.', [12, 13, 14]],
          ['«Saturday» es sábado, «afternoon», tarde, y «exam», examen.', [15, 16, 17]],
        ], 'shop tienda, boss jefe, rule regla, customer cliente, hole hueco, price precio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['jefe', 'cliente', 'regla', 'hueco'], [2, 3, 0, 1],
          ['rule', 'hole', 'boss', 'customer'], 'Separa primero las que son personas.',
          'rule regla, hole hueco, boss jefe y customer cliente.')],
      ['Desde cero: lo que pasa en la tienda',
        mira('Ahora los **verbos**: lo que hacen quien vende y quien compra.', [['work', 'cost', 'forget'], ['remember', 'speak', 'expect'], ['show', 'buy', 'smile'], ['arrive', 'close', 'think'], ['follow', 'take a photo', 'get'], ['go home', 'come in', 'answer']], [
          ['«Work» es trabajar, «cost», costar, y «forget», olvidar.', [0, 1, 2]],
          ['«Remember» es recordar, «speak», hablar, y «expect», contar con que algo pase.', [3, 4, 5]],
          ['«Show» es mostrar, «buy», comprar, y «smile», sonreír.', [6, 7, 8]],
          ['«Arrive» es llegar, «close», cerrar, y «think», pensar.', [9, 10, 11]],
          ['«Follow» es seguir o cumplir, «take a photo», tomar una foto, y «get», conseguir.', [12, 13, 14]],
          ['«Go home» es irse a casa, «come in», entrar, y «answer», contestar.', [15, 16, 17]],
        ], 'expect contar con que pase, show mostrar, follow cumplir, get conseguir.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['mostrar', 'contar con que pase', 'cumplir'], [1, 2, 0],
          ['expect', 'follow', 'show'], 'Piensa en una regla, en una sorpresa y en una vitrina.',
          'expect contar con que pase, follow cumplir y show mostrar.')],
      ['Desde cero: cómo se siente o cómo es',
        mira('Estas palabras dicen **cómo está** alguien o **cómo es** algo.', [['angry', 'soft', 'softer'], ['expensive', 'cheap', 'a bit'], ['tiring', 'nice', 'strange'], ['kind', 'polite', 'broken'], ['foreign', 'robbery', 'hungry'], ['annoyed', 'high', 'exhausting']], [
          ['«Angry» es bravo; «soft», suave, y «softer», más suave.', [0, 1, 2]],
          ['«Expensive» es caro, «cheap», barato, y «a bit», un poco.', [3, 4, 5]],
          ['«Tiring» es cansón, que cansa; «nice», agradable, y «strange», raro.', [6, 7, 8]],
          ['«Kind» es amable, «polite», cortés, y «broken», roto o dañado.', [9, 10, 11]],
          ['«Foreign» es extranjero, «robbery», robo, y «hungry», con hambre.', [12, 13, 14]],
          ['«Annoyed» es molesto, «high», alto, y «exhausting», que deja sin fuerzas.', [15, 16, 17]],
        ], 'angry bravo, hungry con hambre, expensive caro, strange raro, kind amable.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['amable', 'raro', 'suave', 'extranjero'], [1, 2, 3, 0],
          ['strange', 'soft', 'foreign', 'kind'], 'Piensa en cómo trata alguien, en una voz y en un visitante.',
          'strange raro, soft suave, foreign extranjero y kind amable.')],
    ],
    luego: {
      'Do you mind?': [
        ['Paso a paso: ofrecer, pedir permiso o rechazar',
          mira('Pregunta **quién** va a hacer la acción y **qué busca** la frase.', [['Would you like a chair?'], ['Can I get you a taxi?'], ['May I sit down?'], ['Do you mind if I turn on the fan?'], ['I’d love to, but I’m busy.']], [
            ['«Would you like a chair?» ofrece algo: ¿quieres una silla?', [0], { 0: 'offers' }],
            ['«Can I get you…?» también ofrece: ¿te consigo un taxi?', [1], { 1: 'offers' }],
            ['«May I sit down?» pide permiso para algo que voy a hacer yo.', [2], { 2: 'permission' }],
            ['«Do you mind if I…?» pide permiso: ¿te molesta si prendo el ventilador?', [3], { 3: 'permission' }],
            ['«I’d love to, but…» rechaza con cariño: me encantaría, pero estoy ocupado.', [4], { 4: 'refuses' }],
            ['«Offers» es ofrece, «asks permission», pide permiso, y «refuses», rechaza.', [0, 2, 4]],
            ['Ojo: «Can I get you» da algo al otro; «Can I sit» pide para mí.', [1, 2]],
          ], 'Ofrecer es dar algo al otro; pedir permiso es querer hacer algo yo; rechazar es decir que no.'),
          margen('Pon al margen qué hace cada frase.', ['offers', 'asks permission', 'refuses'], [1, 2, 0],
            ['May I try these on (medírmelos)?', 'Sorry, I can’t. I’m working.', 'Would you like some help?'], 'En cada una pregunta quién haría algo y si lo acepta.',
            'Probarse algo pide permiso, «I can’t» rechaza y «would you like» ofrece.')],
        ['Paso a paso: la respuesta dice sí o no',
          mira('Una respuesta cortés rara vez dice solo **sí** o **no**. Hay que leerla completa.', [['May I borrow a chair?', 'Sure.'], ['Do you mind if I sing?', 'No, of course not.'], ['Is there a free table?', 'I’m afraid we’re full.'], ['Can you come?', 'I wish I could, but I’m ill.']], [
            ['«Borrow» es pedir prestado; «Sure» es claro: la respuesta es sí.', [0, 1], { 0: 'sí' }],
            ['Con «Do you mind», decir «no» significa: no me molesta, hazlo.', [2, 3], { 1: 'sí' }],
            ['«I’m afraid» aquí no habla de miedo: suaviza una mala noticia.', [5]],
            ['«We’re full», estamos llenos: no hay mesa, es un no.', [4, 5], { 2: 'no' }],
            ['«I wish I could» es ojalá pudiera, «ill», enfermo; tras «but» va el motivo.', [6, 7], { 3: 'no' }],
            ['«Says yes» es dice que sí; «says no», dice que no.', [1, 5]],
          ], 'Sure y of course not aceptan; I’m afraid y but suelen anunciar un no.'),
          margen('Pon al margen si la respuesta dice sí o no.', ['says yes', 'says no'], [1, 0],
            ['Can I pay later? — I’m sorry, you can’t.', 'May I wait inside? — Please do (adelante).'], 'Lee la respuesta entera y mira si deja o no deja.',
            '«You can’t» niega; «please do» invita a hacerlo.')],
      ],
      'Quejas, gracias y disculpas': [
        ['Paso a paso: la situación y su respuesta',
          mira('Antes de contestar, **nombra la situación**: gracias, un reto, una queja o un permiso.', [['Thanks for the ride!', 'My pleasure.'], ['I’m going to sing on stage tonight.', 'Good luck!'], ['This soup has a fly!', 'I’m very sorry.'], ['May I open the window?', 'Sure.']], [
            ['Agradece que lo llevaron, «ride»: «My pleasure» es con mucho gusto.', [0, 1], { 0: 'gracias' }],
            ['Va a cantar en un escenario, «stage»: «Good luck» es buena suerte.', [2, 3], { 1: 'reto' }],
            ['Una mosca, «fly», en la sopa es una queja: se pide disculpa.', [4, 5], { 2: 'queja' }],
            ['Pide abrir la ventana: «Sure» le da permiso.', [6, 7], { 3: 'permiso' }],
            ['«Thank you for…» agradece; «You’re welcome», de nada, lo responde.', [0]],
            ['«Good luck» se dice antes de algo difícil, no después.', [3]],
          ], 'Gracias: my pleasure. Reto: good luck. Queja: sorry. Permiso: sure.'),
          margen('Pon al margen la respuesta de cada frase.', ['Good luck!', 'I’m sorry about that.', 'My pleasure.'], [2, 0, 1],
            ['Thanks for the cake!', 'Tomorrow I play the final.', 'My food is cold!'], 'Di en español qué hace la persona: agradece, avisa o se queja.',
            'Las gracias, «my pleasure»; la final, «good luck»; la queja, una disculpa.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo de una historia **hace un trabajo**: presentar, contar un caso o cerrar.', [['Our library asks everyone to speak softly.'], ['A little girl cried because she lost a book.'], ['Then an old man wanted a newspaper.'], ['Mrs. Lara said bye and went home.']], [
            ['El primero presenta cómo portarse en la biblioteca, «library».', [0], { 0: 'presenta' }],
            ['El segundo cuenta un caso: «a sad child», una niña triste.', [1], { 1: 'caso' }],
            ['El tercero trae a otra persona: «an old reader», un lector mayor.', [2], { 2: 'caso' }],
            ['El último es la despedida, «the goodbye»: ahí se cierra.', [3], { 3: 'cierre' }],
            ['«Presents» es presenta, y «a question about…», una pregunta sobre algo.', [0]],
            ['Una etiqueta sobre algo que no pasa en ningún párrafo, sobra.', [0, 1, 2, 3]],
          ], 'Resume cada párrafo con pocas palabras y busca la etiqueta que diga lo mismo.'),
          margen('Pon al margen qué hace cada parte del viaje.', ['the arrival (la llegada)', 'the start (el comienzo)', 'a problem', 'a wedding (boda)'], [1, 2, 0],
            ['We left Cali early.', 'Then the bus broke down (se varó).', 'At night we reached (llegamos a) Pasto.'], 'Pregunta qué momento del viaje cuenta cada línea.',
            'Salir es el comienzo, vararse es un problema y llegar es la llegada.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de una pista o **no aparecer**.', [['Mr. Gil has a small bakery.'], ['This morning he sang and whistled while he worked.'], ['“He has a bakery.”', '“He is in a good mood.”', '“He is forty years old.”']], [
            ['«Bakery» es panadería. Lee primero lo que está escrito.', [0]],
            ['La primera frase está en el texto: «it says so», así lo dice.', [2, 0], { 0: 'escrito' }],
            ['Cantó y silbó, «whistled», mientras trabajaba.', [1]],
            ['Que está de buen ánimo, «in a good mood», se deduce: «you can deduce it».', [3, 1], { 1: 'pista' }],
            ['Nadie cuenta su edad: «it does not say», no lo dice.', [4]],
            ['Las acciones y el tono de voz son pistas de cómo se siente alguien.', [1]],
          ], 'Escrito: it says so. Sale de una pista: you can deduce it. Sin pistas: it does not say.'),
          margen('«Nina yawns (bosteza) and closes her eyes in class.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Nina is sleepy (tiene sueño).', 'Nina has a brother.', 'Nina closes her eyes.'], 'Compara cada frase con lo escrito y con las pistas.',
            'Cerrar los ojos está escrito; el sueño se deduce; del hermano no se habla.')],
        ['Paso a paso: otra palabra, misma idea',
          mira('Cambiar una palabra está bien si la oración **sigue contando lo mismo**.', [['The puppy is', 'tiny.'], ['very small', 'very strong'], ['The room is', 'quiet.'], ['quite', 'calm']], [
            ['«Tiny» es diminuto: busca una opción que diga lo mismo.', [1]],
            ['«Very small», muy pequeño, cuenta lo mismo.', [2, 1]],
            ['«Very strong» es muy fuerte: es otra idea.', [], undefined, [3]],
            ['«Quiet», tranquilo, se parece en la forma a «quite», bastante.', [5, 6]],
            ['No te guíes por la forma: sirve «calm», tranquilo.', [7, 5], undefined, [6]],
            ['Prueba la opción en la oración completa antes de decidir.', [4, 7]],
          ], 'Escoge por el sentido, no porque las palabras se parezcan.'),
          toca('«The test was easy.» Toca la que dice **lo mismo**.', [0], ['It was not difficult.', 'It was not easy.', 'It was very expensive.'],
            'Piensa en contrarios: qué no fue la prueba.', 'Si fue fácil, no fue difícil.')],
        ['Paso a paso: la prueba que desmiente',
          mira('La frase falsa **cambia un detalle**: la cosa, el lugar, la cantidad o el deseo.', [['Eva wants to visit the museum.'], ['She pays with her card.'], ['“Eva wants to visit the zoo.”'], ['“She pays in cash.”']], [
            ['La primera falsa cambió el lugar: habla del zoológico, «zoo».', [2]],
            ['El texto dice «the museum»: queda desmentida.', [0], { 0: 'prueba' }, [2]],
            ['«Cash» es efectivo: billetes y monedas.', [3]],
            ['Ella paga con tarjeta, «card»: la otra frase también es falsa.', [1], { 1: 'prueba' }, [3]],
            ['La prueba es una sola oración: la que habla del mismo detalle.', [0, 1]],
          ], 'Halla el detalle cambiado y la oración del texto que dice lo correcto.'),
          toca('Es falso que «Tom works in the morning». Toca la oración que lo **desmiente**.', [1], ['Tom works at a bakery.', 'He starts at nine at night.', 'He likes warm bread.'],
            'Busca la que habla de a qué hora trabaja.', 'Si empieza a las nueve de la noche, no trabaja de mañana.')],
        ['Errores que quitan puntos al ser cortés',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“Do you mind?” — “Yes, go ahead.”', '— “No, go ahead.”'], ['“Some tea?” — “Yes, I like.”', '— “Yes, please.”'], ['“Thank you!” — “Please.”', '— “You’re welcome.”'], ['“I’m so sorry!” — “You’re welcome.”', '— “That’s OK.”'], ['You step on someone’s foot: “Thank you.”', '“Sorry!”']], [
            ['«Yes, go ahead» se contradice: «yes» dice que sí molesta.', [1], undefined, [0]],
            ['A «Some tea?» se contesta «Yes, please», no «Yes, I like».', [3], undefined, [2]],
            ['«Please» sirve para pedir; a las gracias, «You’re welcome».', [5], undefined, [4]],
            ['A una disculpa se tranquiliza: «That’s OK», está bien.', [7], undefined, [6]],
            ['Si pisas a alguien, «step on», lo que va es «Sorry».', [9], undefined, [8]],
            ['«No problem», sin problema, sirve ante unas gracias o una disculpa.', [5, 7]],
          ], 'Cada situación tiene su fórmula: no cruces la de las gracias con la de la disculpa.'),
          toca('Toca los **dos** intercambios bien contestados.', [0, 2], ['“Thanks!” — “My pleasure.”', '“Thanks!” — “Yes, please.”', '“Some bread?” — “No, thanks.”', '“Some bread?” — “You’re welcome.”'],
            'Di qué pasa en cada uno: unas gracias o un ofrecimiento.', 'A las gracias, «my pleasure»; a un ofrecimiento, «no, thanks».')],
      ],
    },
    practica: {
      'Paso a paso: ofrecer, pedir permiso o rechazar': ['pinta-tipos'],
      'Paso a paso: la respuesta dice sí o no': ['genero-o-cita'],
      'Paso a paso: la situación y su respuesta': ['voz-de-la-fuente'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: otra palabra, misma idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la situación, mira quién hace la acción y escoge la fórmula amable que le toca.',
  });

  // ============================================================================================================ 3 · Feelings and plans
  xpDetalla('icf-en-dialogos-3', {
    antes: [
      ['Desde cero: un viaje del curso',
        mira('Empecemos desde cero con las **cosas** de un paseo que organiza un curso.', [['class', 'trip', 'desert'], ['meeting', 'plane', 'bus'], ['money', 'family', 'fair'], ['food', 'juice', 'ticket'], ['speaker', 'pillow', 'museum'], ['floor', 'silence', 'month']], [
          ['«Class» es el curso o la clase, «trip», viaje, y «desert», desierto.', [0, 1, 2]],
          ['«Meeting» es reunión, «plane», avión, y «bus», bus.', [3, 4, 5]],
          ['«Money» es plata, «family», familia, y «fair», feria.', [6, 7, 8]],
          ['«Food» es comida, «juice», jugo, y «ticket», pasaje o boleta.', [9, 10, 11]],
          ['«Speaker» es parlante, «pillow», almohada, y «museum», museo.', [12, 13, 14]],
          ['«Floor» es piso, «silence», silencio, y «month», mes.', [15, 16, 17]],
        ], 'trip viaje, meeting reunión, plane avión, fair feria, pillow almohada.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['reunión', 'feria', 'almohada', 'avión'], [3, 2, 0, 1],
          ['plane', 'pillow', 'meeting', 'fair'], 'Piensa cuál vuela y cuál se usa para dormir.',
          'plane avión, pillow almohada, meeting reunión y fair feria.')],
      ['Desde cero: las acciones del plan',
        mira('Los **verbos** para hacer planes. Al final, tres pasados que cambian mucho.', [['dream', 'decide', 'listen'], ['agree', 'answer', 'suggest'], ['fly', 'pay', 'sell'], ['count', 'sing', 'laugh'], ['leave', 'bring', 'visit'], ['say → said', 'sell → sold', 'think → thought']], [
          ['«Dream» es soñar, «decide», decidir, y «listen», escuchar.', [0, 1, 2]],
          ['«Agree» es estar de acuerdo, «answer», contestar, y «suggest», proponer.', [3, 4, 5]],
          ['«Fly» es volar o ir en avión, «pay», pagar, y «sell», vender.', [6, 7, 8]],
          ['«Count» es contar números, «sing», cantar, y «laugh», reírse.', [9, 10, 11]],
          ['«Leave» es salir, «bring», llevar o traer, y «visit», visitar.', [12, 13, 14]],
          ['En pasado: «said», dijo; «sold», vendió; «thought», pensó.', [15, 16, 17]],
        ], 'suggest proponer, fly ir en avión, sell vender, leave salir, bring llevar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['proponer', 'vender', 'salir'], [1, 2, 0],
          ['sell', 'leave', 'suggest'], 'Imagina cada uno en la reunión, en la feria o el día del viaje.',
          'sell vender, leave salir y suggest proponer.')],
      ['Desde cero: más palabras de ánimo',
        mira('Para entender a la gente hacen falta más palabras de **sentimiento**.', [['proud', 'excited', 'disappointed'], ['exhausted', 'worried'], ['calm', 'comfortable', 'ready'], ['brilliant', 'enough', 'almost'], ['quietly', 'at the beginning'], ['for the first time'], ['everybody', 'nobody', 'ill']], [
          ['«Proud» es orgulloso, «excited», emocionado, y «disappointed», decepcionado.', [0, 1, 2]],
          ['«Exhausted» es agotado y «worried», preocupado.', [3, 4]],
          ['«Calm» es tranquilo, «comfortable», cómodo, y «ready», listo.', [5, 6, 7]],
          ['«Brilliant» es brillante, «enough», suficiente, y «almost», casi.', [8, 9, 10]],
          ['«Quietly» es en voz baja, y «at the beginning», al comienzo.', [11, 12]],
          ['«For the first time» quiere decir por primera vez.', [13]],
          ['«Everybody» es todos, «nobody», nadie, e «ill», enfermo.', [14, 15, 16]],
        ], 'proud orgulloso, disappointed decepcionado, worried preocupado, calm tranquilo.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['orgulloso', 'decepcionado', 'cómodo', 'suficiente'], [2, 3, 0, 1],
          ['comfortable', 'enough', 'proud', 'disappointed'], 'Piensa en una silla, en una cuenta de plata y en dos maneras de sentirse.',
          'comfortable cómodo, enough suficiente, proud orgulloso y disappointed decepcionado.')],
    ],
    luego: {
      'Cómo se siente': [
        ['Paso a paso: la noticia y su reacción',
          mira('Primero nombra la noticia: ¿es **triste**, **buena**, un **problema** o una **despedida**?', [['I lost my wallet.', 'What a pity!'], ['I got the job!', 'That’s great news! Congratulations!'], ['My suitcase is too heavy.', 'Let me help you, I’ll do it.'], ['We’re leaving. Bye!', 'Enjoy your day!']], [
            ['Perder la billetera es triste: «What a pity», qué lástima.', [0, 1], { 0: 'triste' }],
            ['«I got the job», conseguí el empleo: «great news», gran noticia.', [2, 3], { 1: 'logro' }],
            ['A un logro también se dice «Congratulations!», felicitaciones.', [3]],
            ['Una maleta muy pesada es un problema: «Let me help you», te ayudo.', [4, 5], { 2: 'problema' }],
            ['Quien se va recibe un buen deseo: «Enjoy your day», disfruta tu día.', [6, 7], { 3: 'despedida' }],
            ['«Have a nice…» desea algo bueno: «Have a nice weekend».', [7]],
            ['«I’ll» junta «I will»: «I’ll call you» es yo te llamo.', [5]],
          ], 'Triste: lamenta. Logro: celebra. Problema: ofrece ayuda. Despedida: desea algo bueno.'),
          margen('Pon al margen la reacción de cada noticia.', ['What a pity!', 'Let me help you.', 'That’s great news!', 'Enjoy the party!'], [2, 3, 1, 0],
            ['I passed the exam!', 'I’m going to a party now.', 'My bike has a flat tyre (pinchada).', 'My team lost again.'], 'Di en cada línea si es logro, salida, problema o mala noticia.',
            'Pasar se celebra, la fiesta se disfruta, la llanta pide ayuda y perder da lástima.')],
        ['Paso a paso: cuando el ánimo cambia',
          mira('Para ver un **cambio** de ánimo, mira cómo estaba alguien **antes** y cómo **después**.', [['Hugo was nervous before the play.'], ['His friends told him a joke.'], ['After that, he felt calm.'], ['The play started at seven.']], [
            ['«Nervous before the play»: antes de la obra estaba nervioso.', [0], { 0: 'antes' }],
            ['Contarle un chiste, «joke», es un hecho: aún no dice cómo se siente.', [1]],
            ['«He felt calm», se sintió tranquilo: ahí aparece el cambio.', [2], { 2: 'cambio' }],
            ['La hora de la obra no dice nada sobre Hugo.', [3]],
            ['«After that», después de eso, y «felt», se sintió, suelen anunciarlo.', [2]],
            ['La apuesta es una idea; la prueba es la oración que la demuestra.', [2]],
          ], 'La prueba de un cambio es la oración con el sentimiento nuevo.'),
          toca('Toca la oración que muestra que Lía **cambió** de ánimo.', [2], ['Lía was bored (aburrida) at home.', 'Her cousin (prima) brought a game.', 'Soon (pronto) she was very excited.', 'The game had dice (dados).'],
            'Primero mira cómo estaba al comienzo y busca un sentimiento distinto.', 'De aburrida pasó a estar muy emocionada.')],
      ],
      'Planes y promesas': [
        ['Paso a paso: ubicar cada hecho',
          mira('Cada hecho tiene su **momento**. Mira el **verbo** y las palabras de tiempo.', [['On Monday we chose a song.'], ['On Wednesday we practised.'], ['On Friday we will sing.']], [
            ['«Chose», escogimos, es pasado: ocurrió el lunes.', [0], { 0: 'primero' }],
            ['«Practised», ensayamos: también es pasado, el miércoles.', [1], { 1: 'después' }],
            ['«Will sing», cantaremos, todavía no pasa.', [2], { 2: 'falta' }],
            ['«On» con un día lo ubica: el viernes es «on Friday».', [2]],
            ['Un texto puede nombrar el momento: una reunión, una feria o un viaje.', [0, 1, 2]],
            ['Lo que lleva «will» va en el momento que aún no llega.', [2]],
          ], 'Los pasados se ordenan con las palabras de tiempo; will queda para lo que viene.'),
          margen('Pon al margen cuándo pasa cada cosa.', ['primero', 'después', 'en el futuro'], [2, 0, 1],
            ['Tomorrow we will paint the wall.', 'Last Sunday we bought the paint.', 'Yesterday we cleaned the wall.'], 'Compara las palabras de tiempo: cuál queda más lejos de hoy.',
            'El domingo pasado fue antes que ayer, y mañana todavía no llega.')],
      ],
      '¿De acuerdo?': [
        ['Paso a paso: de acuerdo o no',
          mira('Alguien **propone** algo. La respuesta lo **apoya** o prefiere **otra cosa**.', [['Let’s eat pizza.'], ['I agree.'], ['That’s true.'], ['I don’t agree.'], ['I’d prefer soup.']], [
            ['La propuesta: comamos pizza. Mira qué contesta cada uno.', [0]],
            ['«I agree» es estoy de acuerdo.', [1], { 1: 'agrees' }],
            ['«That’s true», eso es cierto, también apoya.', [2], { 2: 'agrees' }],
            ['«I don’t agree» es no estoy de acuerdo: el «don’t» lo voltea.', [3], { 3: 'disagrees' }],
            ['«I’d prefer», preferiría, propone otra cosa.', [4], { 4: 'disagrees' }],
            ['«Agrees» es está de acuerdo; «disagrees», no lo está.', [1, 3]],
            ['Pregunta si quien habla seguiría con la misma idea.', [0]],
          ], 'Apoyar es seguir la misma idea; preferir otra o negarla es no estar de acuerdo.'),
          margen('Pon al margen si cada respuesta apoya o no.', ['agrees', 'disagrees'], [1, 0],
            ['I’m not sure that’s a good plan.', 'Yes, I think the same.'], 'Mira si la persona se une a la idea o la pone en duda.',
            'Dudar del plan es no apoyar; pensar igual es estar de acuerdo.')],
        ['Paso a paso: quién dijo qué',
          mira('Cada intervención trae **las palabras**, un **verbo de decir** y un **nombre**.', [['“Let’s paint it yellow,” suggested Iris.'], ['“No way,” replied Beto.'], ['“Why not white?” asked Gina quietly.']], [
            ['«Suggested», propuso: la idea del amarillo es de Iris.', [0], { 0: 'Iris' }],
            ['«Replied» es respondió, y «No way», de ninguna manera: habla Beto.', [1], { 1: 'Beto' }],
            ['«Asked», preguntó: Gina lo dijo en voz baja, «quietly».', [2], { 2: 'Gina' }],
            ['«Why not…?», ¿por qué no…?, propone otra opción.', [2]],
            ['También verás «said», dijo, y «answered», contestó.', [0, 1]],
            ['Una idea contada con otras palabras sigue siendo de quien la dijo.', [0]],
          ], 'Busca el nombre pegado al verbo de decir: said, asked, answered o suggested.'),
          margen('«“I’m cold,” said Sami. “Take my coat,” answered Lola. “Let’s go in,” suggested Ramiro.» ¿Quién?', ['Sami', 'Lola', 'Ramiro'], [1, 2, 0],
            ['offers a coat (abrigo)', 'wants to go inside', 'feels cold'], 'Vuelve al texto: une cada idea con las palabras y su nombre.',
            'Lola ofrece el abrigo, Ramiro propone entrar y Sami siente frío.')],
        ['Paso a paso: el sentimiento con otras palabras',
          mira('Antes de cambiar una palabra de ánimo, piensa **qué pasó** para sentirse así.', [['I am', 'glad', 'today.'], ['happy', 'sad'], ['The child is', 'scared.'], ['afraid', 'proud']], [
            ['«Glad» es contento, y «happy» dice lo mismo.', [1, 3]],
            ['«Sad», triste, es lo contrario: no sirve.', [], undefined, [4]],
            ['«Scared» es asustado; «afraid» cuenta lo mismo.', [6, 7]],
            ['«Proud», orgulloso, es otro sentimiento: se descarta.', [], undefined, [8]],
            ['Una opción puede ser «not» con un adjetivo: dice lo que alguien no está.', [1]],
            ['Prueba la opción en la oración y mira si la historia sigue igual.', [5, 7]],
          ], 'Sirve la opción que cuenta el mismo sentimiento, a veces con dos palabras.'),
          toca('«Leo is not well.» Toca la que dice **lo mismo**.', [0], ['Leo is ill.', 'Leo is proud.', 'Leo is ready.'],
            '«Not well» habla de la salud.', 'No estar bien de salud es estar «ill», enfermo.')],
        ['Paso a paso: la oración que desmiente',
          mira('Cada frase **falsa** cambia un detalle: el día, la hora, el transporte o el plan.', [['The team travels on Sunday.'], ['They will go by train.'], ['“The team travels on Friday.”'], ['“They will go by boat.”']], [
            ['La primera falsa habla del día: ¿viernes o domingo?', [2]],
            ['El texto dice «on Sunday»: esa oración la desmiente.', [0], { 0: 'prueba' }, [2]],
            ['La segunda habla de cómo viajan: en barco, «boat».', [3]],
            ['«By train», en tren: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['La prueba habla del mismo tema, aunque use otras palabras.', [0, 1]],
          ], 'Mira qué detalle cambió la frase falsa y busca la oración que lo dice bien.'),
          toca('Es falso que «The concert is free (gratis)». Toca la oración que lo **desmiente**.', [1], ['The concert is in the park.', 'Each ticket costs ten dollars.', 'Many people will go.'],
            'Busca la que habla de pagar.', 'Si la boleta cuesta, el concierto no es gratis.')],
        ['Errores que quitan puntos al reaccionar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“I lost my keys.” — “Congratulations!”', '— “Oh, I’m so sorry.”'], ['I am agree.', 'I agree.'], ['The class is long. I’m boring.', 'I’m bored.'], ['I will to help you.', 'I will help you.'], ['I’d rather to walk.', 'I’d rather walk.']], [
            ['A una mala noticia no se felicita: se lamenta.', [1], undefined, [0]],
            ['«Agree» ya es verbo: va sin «am».', [3], undefined, [2]],
            ['«Boring» es que aburre a otros; si tú lo sientes, «bored».', [5], undefined, [4]],
            ['Después de «will» el verbo va solo, sin «to».', [7], undefined, [6]],
            ['Después de «I’d rather» tampoco va «to».', [9], undefined, [8]],
            ['Revisa el sentimiento primero y luego cómo está armada la frase.', [1, 3, 5, 7, 9]],
          ], 'I agree sin am; bored para lo que sientes; will y I’d rather sin to.'),
          toca('Toca las **dos** frases bien escritas.', [1, 2], ['He will to come.', 'He will come.', 'She’d rather stay.', 'She’d rather to stay.'],
            'Fíjate en si sobra una palabra antes del verbo.', '«Will come» y «she’d rather stay» van sin «to».')],
      ],
    },
    practica: {
      'Paso a paso: la noticia y su reacción': ['voz-de-la-fuente'],
      'Paso a paso: cuando el ánimo cambia': ['comprueba-apuesta'],
      'Paso a paso: ubicar cada hecho': ['linea-vida'],
      'Paso a paso: de acuerdo o no': ['genero-o-cita'],
      'Paso a paso: quién dijo qué': ['pinta-voces'],
      'Paso a paso: el sentimiento con otras palabras': ['cambia-palabra'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la emoción, mira el plan y el auxiliar, y contesta como lo haría alguien que escucha.',
  });
}
;
//#archivo js/explora-det-icf-en-gramatica.js
// Lecciones muy detalladas del mundo «icf-en-gramatica» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cada idea de gramática en español con la palabra
// inglesa a la vista, y los ejercicios intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Verbs and tenses
  xpDetalla('icf-en-gramatica-1', {
    antes: [
      ['Desde cero: cuándo pasa algo',
        mira('Empecemos desde cero. Un **verbo** dice la acción, y su **forma** cuenta **cuándo** pasa.', [['yesterday', 'now', 'tomorrow'], ['I cooked.', 'I cook.', 'I will cook.'], ['the past', 'the present', 'the future'], ['last', 'ago', 'next', 'tonight', 'this afternoon']], [
          ['«Yesterday» es ayer, «now», ahora, y «tomorrow», mañana.', [0, 1, 2]],
          ['«The past» es el pasado, «the present», el presente, y «the future», lo que viene.', [6, 7, 8]],
          ['«I cooked» es cociné: la terminación «-ed» manda la acción al pasado.', [3, 0]],
          ['«I cook» es yo cocino: el verbo sin nada habla del presente.', [4, 1]],
          ['«I will cook» es cocinaré: la palabra «will» anuncia el futuro.', [5, 2]],
          ['«Last» es pasado o último, como «last year», el año pasado; «ago», hace: «a week ago».', [9, 10]],
          ['«Next» es próximo, «tonight», esta noche, y «this afternoon», esta tarde.', [11, 12, 13]],
        ], 'El verbo cambia de forma según cuándo pasa; las palabras de tiempo ayudan a saberlo.'),
        toca('Toca las frases que hablan de algo que **ya pasó**.', [0, 2], ['last Monday', 'next week', 'two days ago', 'tomorrow night'],
          'Dos miran hacia atrás y dos hacia adelante.', '«Last Monday», el lunes pasado, y «two days ago», hace dos días.')],
      ['Desde cero: la gente y las cosas',
        mira('Las historias de esta lección usan estas **palabras**. Léelas en voz alta, sin afán.', [['grandfather', 'grandmother', 'uncle'], ['factory', 'river', 'garage'], ['blanket', 'box', 'spider'], ['wheel', 'chain', 'brake'], ['pedal', 'spoke', 'bicycle'], ['knee', 'hand', 'stomach']], [
          ['«Grandfather» es abuelo, «grandmother», abuela, y «uncle», tío.', [0, 1, 2]],
          ['«Factory» es fábrica, «river», río, y «garage», el cuarto del carro.', [3, 4, 5]],
          ['«Blanket» es cobija, «box», caja, y «spider», araña.', [6, 7, 8]],
          ['«Wheel» es rueda, «chain», cadena, y «brake», freno.', [9, 10, 11]],
          ['«Pedal» es pedal, «spoke», el radio de una rueda, y «bicycle», bicicleta.', [12, 13, 14]],
          ['«Knee» es rodilla, «hand», mano, y «stomach», estómago.', [15, 16, 17]],
        ], 'grandfather abuelo, factory fábrica, blanket cobija, wheel rueda, knee rodilla.'),
        mira('Y las palabras que dicen **cómo** es algo, o cómo y cuándo pasa.', [['weak', 'difficult', 'empty'], ['old', 'young', 'sad', 'afraid'], ['piece', 'sandwich', 'car'], ['together', 'slowly', 'too'], ['first time', 'one day', 'someone'], ['because of', 'still'], ['stay', 'must', 'how much']], [
          ['«Weak» es débil, «difficult», difícil, y «empty», vacío.', [0, 1, 2]],
          ['«Old» es viejo, «young», joven, «sad», triste, y «afraid», asustado.', [3, 4, 5, 6]],
          ['«Piece» es pieza, «sandwich», sánduche, y «car», carro.', [7, 8, 9]],
          ['«Together» es juntos, «slowly», despacio, y «too», también.', [10, 11, 12]],
          ['«First time» es primera vez, «one day», algún día, y «someone», alguien.', [13, 14, 15]],
          ['«Because of» es por o a causa de una cosa, y «still», todavía.', [16, 17]],
          ['«Stay» es quedarse, «must», tener que, y «how much», cuánto.', [18, 19, 20]],
        ], 'weak débil, together juntos, too también, still todavía, stay quedarse.'),
        margen('Pon al margen qué quiere decir cada grupo de palabras.', ['una caja vacía', 'una cobija vieja', 'manos débiles'], [2, 0, 1],
          ['weak hands', 'an empty box', 'an old blanket'], 'En cada grupo, la última palabra dice de qué cosa se habla.',
          '«Weak hands», manos débiles; «empty box», caja vacía; «old blanket», cobija vieja.')],
      ['Desde cero: las acciones y su pasado',
        mira('Algunos verbos **cambian** en el pasado: son irregulares y se aprenden en parejas.', [['buy', 'bought'], ['take', 'took'], ['ride', 'rode'], ['cost', 'cost'], ['find', 'found'], ['choose', 'chose'], ['tell', 'told']], [
          ['«Buy» es comprar y su pasado es «bought», compró.', [0, 1]],
          ['«Take» es llevar; en pasado es «took», llevó.', [2, 3]],
          ['«Ride» es montar en bicicleta y su pasado es «rode».', [4, 5]],
          ['«Cost», costar, no cambia: el pasado también se escribe «cost».', [6, 7]],
          ['«Find» es encontrar y pasa a «found», encontró.', [8, 9]],
          ['«Choose» es escoger y pasa a «chose», escogió.', [10, 11]],
          ['«Tell» es contar o decirle algo a alguien: en pasado, «told».', [12, 13]],
        ], 'bought, took, rode, cost, found, chose y told son pasados que no siguen la regla de -ed.'),
        mira('Y los demás **verbos** de las historias.', [['repair', 'ask', 'watch'], ['smile', 'stop', 'learn'], ['finish', 'paint', 'look for'], ['turn on', 'turn off', 'hurt'], ['know', 'bring', 'come'], ['give', 'break', 'run away'], 'look sad'], [
          ['«Repair» es arreglar, «ask», preguntar o pedir, y «watch», mirar.', [0, 1, 2]],
          ['«Smile» es sonreír, «stop», parar o dejar de, y «learn», aprender.', [3, 4, 5]],
          ['«Finish» es terminar, «paint», pintar, y «look for», buscar.', [6, 7, 8]],
          ['«Turn on» es prender, «turn off», apagar, y «hurt», doler.', [9, 10, 11]],
          ['«Know» es saber o conocer, «bring», traer, y «come», venir.', [12, 13, 14]],
          ['«Give» es dar, «break», dañarse o romper, y «run away», escaparse.', [15, 16, 17]],
          ['Cuando alguien «looks sad», se ve triste: «look» con un adjetivo es verse.', [18]],
        ], 'repair arreglar, turn off apagar, hurt doler, know saber, bring traer.'),
        margen('Vuelve a los irregulares: pon al margen qué quiere decir cada pasado.', ['compró', 'encontró', 'contó', 'montó'], [3, 2, 1, 0],
          ['rode', 'told', 'found', 'bought'], 'Recuerda primero de qué verbo en presente sale cada forma.',
          'rode montó, told contó, found encontró y bought compró.')],
    ],
    luego: {
      'Desde cero: el verbo cambia con el tiempo': [
        ['Paso a paso: ¿antes, hoy o después?',
          mira('Para saber **cuándo** pasa, mira primero **solo el verbo**.', [['My aunt', 'sold', 'her car.'], ['My aunt', 'sells', 'cars.'], ['My aunt', 'will sell', 'her car.'], ['The ticket', 'cost', 'a lot.'], ['The ticket', 'costs', 'a lot.']], [
            ['«Sold» es el pasado de «sell», vender: eso fue antes, «before».', [1], { 0: 'before' }],
            ['«Sells», con -s, habla de hoy, «now»: ella vende carros.', [4], { 1: 'now' }],
            ['«Will sell» es venderá: todavía no pasa, está en «the future».', [7], { 2: 'the future' }],
            ['Un solo tiquete y «cost» sin -s: es pasado, costó.', [9, 10], { 3: 'before' }],
            ['Para decir cuesta, hoy, haría falta la -s: «costs».', [12, 13], { 4: 'now' }],
            ['Cada frase tiene su pista dentro del verbo, aunque no diga la fecha.', [1, 4, 7, 10, 13]],
          ], 'Antes: -ed o irregular. Hoy: forma normal o con -s. Futuro: will.'),
          margen('Pon al margen el momento de cada oración.', ['before', 'now', 'the future'], [2, 0, 1],
            ['She will call me.', 'He drank (tomó) his juice (jugo).', 'Juan speaks French (francés).'], 'Mira cada verbo: ¿lleva un ayudante, una -s o cambió su forma?',
            '«Will call» es futuro, «drank» ya pasó y «speaks» es de hoy.')],
      ],
      '¿Terminó o llega hasta hoy?': [
        ['Paso a paso: have, has y el participio',
          mira('Para unir el pasado con hoy se usan **have** o **has** y una tercera forma del verbo.', [['I, you, we, they', 'have'], ['he, she, it', 'has'], ['work → worked', 'live → lived'], ['be → been', 'see → seen', 'eat → eaten'], ['Everybody', 'has', 'left.']], [
            ['Con «I», «you», «we» y «they» va «have».', [0, 1]],
            ['Con «he», «she», «it» y una sola persona o cosa va «has».', [2, 3]],
            ['La tercera forma se llama participio: en los regulares termina en -ed.', [4, 5]],
            ['Hay irregulares: «been», estado; «seen», visto; «eaten», comido.', [6, 7, 8]],
            ['Juntos cuentan algo que llega hasta hoy: «I have eaten», he comido.', [1, 8]],
            ['«Everybody», todos, también cuenta como uno: «Everybody has left».', [9, 10, 11]],
          ], 'Have o has + participio. El participio regular lleva -ed; los irregulares se aprenden.'),
          toca('Toca las oraciones **bien armadas**.', [1, 2], ['My cousins has arrived.', 'Marta has danced.', 'We have eaten.', 'The dog have slept.'],
            'En cada una cuenta el sujeto: ¿uno solo o varios?', '«Marta has» porque es una; «we have» porque somos varios.')],
        ['Paso a paso: ¿terminó o sigue?',
          mira('Ahora decide: la acción **terminó** (finished) o **llega hasta hoy** (until now).', [['We', 'moved', 'in 2008.'], ['Last Friday', 'I', 'danced.'], ['They', 'have sold', 'fruit', 'since May.'], ['Rosa', 'has studied', 'English', 'for two months.'], ['since then']], [
            ['«We moved in 2008», nos mudamos en 2008: un año cerrado, terminó.', [1, 2], { 0: 'finished' }],
            ['«Last Friday», el viernes pasado, también cierra el momento.', [3, 5], { 1: 'finished' }],
            ['«Since May», desde mayo: todavía venden fruta, llega hasta hoy.', [7, 9], { 2: 'until now' }],
            ['«For two months», dos meses ya, con «has»: Rosa sigue estudiando.', [11, 13], { 3: 'until now' }],
            ['«Since then» quiere decir desde entonces: también llega hasta ahora.', [14], { 4: 'until now' }],
            ['Cuidado: no mires solo «for»; mira si la oración lleva «have» o «has».', [11, 13]],
          ], 'Año cerrado, yesterday o last: terminó. Have o has con since o for: llega hasta hoy.'),
          margen('Pon al margen si cada oración terminó o llega hasta hoy.', ['finished', 'until now'], [1, 0],
            ['I have worked here since June.', 'My uncle sang at a party last night.'], 'Busca en cada línea las palabras de tiempo y el verbo.',
            '«Have worked… since» sigue hasta hoy; «sang… last night» ya terminó.')],
      ],
      'Mañana': [
        ['Paso a paso: will, won’t y los planes',
          mira('El futuro también se **niega**, y a veces se anuncia con un verbo en **-ing**.', [['will', 'go'], ['will not', '=', 'won’t'], ['I', 'won’t', 'be', 'late.'], ['She', 'is coming', 'today.'], ['He', 'is bringing', 'bread.']], [
            ['«Will» va antes del verbo para hablar de lo que viene: «will go», irá.', [0, 1]],
            ['«Won’t» junta «will not» y suena «uóunt».', [2, 3, 4]],
            ['«I won’t be late» quiere decir: no llegaré tarde.', [5, 6, 7, 8]],
            ['Con «is» y -ing se anuncia un plan cercano: «She is coming today».', [9, 10, 11]],
            ['«He is bringing bread»: él va a traer pan.', [12, 13, 14]],
            ['La palabra de tiempo y el sentido dicen si es ahora o más tarde.', [11]],
          ], 'Will y won’t hablan del futuro; am, is o are con -ing pueden anunciar un plan.'),
          toca('Toca las oraciones que hablan del **futuro**.', [0, 2], ['We won’t leave early.', 'I lost (perdí) my keys (llaves).', 'She will travel (viajar) soon.', 'He cooks every day.'],
            'Busca la palabra que anuncia lo que todavía no pasa.', '«Won’t leave» y «will travel» miran hacia adelante.')],
        ['Paso a paso: reconocer cada tiempo',
          mira('Cuatro formas del mismo verbo. El **ayudante** que va antes te dice cuál es.', [['She', 'sang', 'a song.'], ['She', 'was singing', 'at noon.'], ['She', 'has sung', 'many songs.'], ['She', 'won’t sing', 'tomorrow.']], [
            ['«Sang», cantó, es una acción terminada: en inglés, «a finished action».', [1], { 0: 'terminada' }],
            ['«Was singing», estaba cantando: «an action in progress», en curso.', [4], { 1: 'en curso' }],
            ['La señal de lo que estaba en curso es «was» o «were» con -ing.', [4]],
            ['«Has sung» es «something until now»: algo que llega hasta hoy.', [7], { 2: 'hasta hoy' }],
            ['«Won’t sing», no cantará, es «something about the future».', [10], { 3: 'futuro' }],
            ['«In the past» es en el pasado: así se completan esas etiquetas.', [1, 4]],
          ], 'Pasado simple: terminado. Was -ing: en curso. Has: hasta hoy. Will o won’t: futuro.'),
          margen('Pon al margen qué cuenta cada oración.', ['a finished action', 'in progress in the past', 'something until now', 'about the future'], [1, 3, 0, 2],
            ['We were eating rice.', 'It will be cold.', 'My dad repaired the door.', 'I have found my pen.'], 'En cada línea busca el ayudante; si no hay, mira la forma del verbo.',
            '«Were eating» en curso, «will be» futuro, «repaired» terminado, «have found» hasta hoy.')],
        ['Paso a paso: he, him y it',
          mira('Los **pronombres** son palabras cortas que evitan repetir un nombre.', [['Iván', 'has', 'an apple.'], ['He', 'washes it.'], ['Lucía', 'sees', 'Iván.'], ['She', 'talks to him.']], [
            ['«He» reemplaza a un hombre: en la segunda línea, a Iván.', [3, 0]],
            ['«It» reemplaza a una cosa o a un animal: aquí, a la manzana.', [4, 2]],
            ['«Washes it» es la lava: ¿qué se lava aquí? La manzana.', [4, 2]],
            ['«She» es Lucía, la mujer que habla en la última línea.', [8, 5]],
            ['«Him» también es él, cuando recibe la acción: habla con él.', [9, 7]],
            ['Prueba: pon el nombre en lugar del pronombre y mira si tiene sentido.', [3, 9]],
            ['Entre dos cosas, escoge la que sí puede recibir esa acción.', [4]],
          ], 'He y him: un hombre; she: una mujer; it: una cosa. Prueba cuál encaja con la acción.'),
          toca('«Sofía has a pencil and a book. She reads it.» Toca lo que reemplaza **it**.', [2], ['Sofía', 'a pencil', 'a book'],
            'Mira la acción y pregunta con cuál cosa tiene sentido.', 'Lo que se lee es el libro: ahí «it» es «a book».')],
        ['Paso a paso: decir lo mismo con otras palabras',
          mira('Dos expresiones pueden contar **casi lo mismo**. Primero hay que saber qué dice cada una.', [['big', '=', 'large'], ['begin', '=', 'start'], ['quick', '=', 'fast'], ['I do not live there any more.'], ['He stopped smoking.'], ['discover', 'complete', 'lose'], ['little', '=', 'small'], ['end', '=', 'finish'], ['glad', '=', 'happy']], [
            ['«Big» y «large» quieren decir grande: son sinónimos.', [0, 2]],
            ['«Begin» y «start» son empezar; «quick» y «fast», rápido.', [3, 5, 6, 8]],
            ['«Not any more» es ya no: ya no vivo allá.', [9]],
            ['«Stopped smoking» es dejó de fumar: «stop» con -ing es dejar de.', [10]],
            ['«Discover» es descubrir, «complete», completar, y «lose», perder: «lost».', [11, 12, 13]],
            ['«Little» y «small» son pequeño; «end» y «finish», terminar; «glad» y «happy», contento.', [14, 16, 17, 19, 20, 22]],
            ['El reemplazo va en el mismo tiempo: si una está en pasado, la otra también.', [3, 5]],
          ], 'Sinónimo: otra forma de decir la misma idea, en el mismo tiempo.'),
          margen('Pon al margen la palabra que puede reemplazar a una de cada oración.', ['small', 'finish', 'happy'], [2, 0, 1],
            ['She is glad today.', 'It is a little dog.', 'We end at two.'], 'En cada línea hay una palabra que tiene un sinónimo.',
            '«Glad» equivale a «happy», «little» a «small» y «end» a «finish».')],
        ['Paso a paso: ordenar una historia',
          mira('Para ordenar lo que pasó, busca **edades, años** y palabras de tiempo.', [['As a child,', 'Rosa planted a tree.'], ['Later,', 'her family moved away.'], ['Ten years later,', 'she saw the tree again.'], ['Yesterday,', 'she cleaned the garden.'], ['Tomorrow', 'she will pick the fruit.']], [
            ['«As a child», de niña, es lo más antiguo: sembró un árbol.', [0, 1], { 0: '1' }],
            ['«Later», más tarde, su familia se fue a otro lugar.', [2, 3], { 1: '2' }],
            ['«Ten years later», diez años después, volvió a ver el árbol.', [4, 5], { 2: '3' }],
            ['«Yesterday», ayer, ya está muy cerca de hoy.', [6, 7], { 3: '4' }],
            ['«Tomorrow», con «will», va de último: todavía no pasa.', [8, 9], { 4: '5' }],
            ['Orden: lo antiguo, lo que vino después, lo reciente y al final los planes.', [0, 2, 4, 6, 8]],
          ], 'Las palabras de tiempo ordenan la historia; lo que lleva will queda al final.'),
          margen('Pon el orden en que pasa: 1, 2 o 3.', ['1', '2', '3'], [2, 0, 1],
            ['Tonight Leo will play.', 'As a boy (de niño), he learned the guitar.', 'Last week he practised a lot.'], 'Compara las palabras de tiempo y fíjate cuál lleva «will».',
            'Primero la infancia, luego la semana pasada y al final esta noche.')],
        ['Paso a paso: la oración que desmiente',
          mira('Una frase **falsa** se desmiente con la oración del texto que cuenta **otra cosa**.', [['The shop opens at nine.'], ['Mrs. Díaz sells flowers.'], ['She never works on Mondays.'], ['“The shop opens at seven.”'], ['“She sells bread.”']], [
            ['Las comillas de abajo son frases falsas. Hay que cazar la prueba.', [3, 4]],
            ['La primera falsa habla de una hora: busca la hora en el texto.', [3]],
            ['«At nine», a las nueve: esa oración desmiente lo de las siete.', [0], { 0: 'prueba' }, [3]],
            ['La otra falsa habla de lo que se vende: pan, «bread».', [4]],
            ['«Sells flowers», vende flores: esa es la prueba.', [1], { 1: 'prueba' }, [4]],
            ['Ojo con «not», «never» y los números: pueden voltear la idea.', [2]],
          ], 'Mira de qué habla la frase falsa y busca la oración del texto sobre ese mismo tema.'),
          toca('Es falso que «Lalo walks to school». Toca la oración que lo **desmiente**.', [1], ['Lalo gets up early.', 'He takes the bus to school.', 'His school is big.'],
            'Busca la oración que cuenta cómo llega.', 'Si toma el bus, no va caminando.')],
        ['Errores que quitan puntos con los tiempos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['I have seen him yesterday.', 'I saw him yesterday.'], ['She has went home.', 'She has gone home.'], ['If it will rain, we stay.', 'If it rains, we will stay.'], ['They was playing.', 'They were playing.'], ['He didn’t came.', 'He didn’t come.']], [
            ['«Yesterday» cierra el momento: va pasado simple, «I saw him».', [1], undefined, [0]],
            ['«Has» pide participio: «gone», ido. «Went» no sirve ahí.', [3], undefined, [2]],
            ['Tras «if» va el presente; «will» pasa a la otra parte.', [5], undefined, [4]],
            ['«They» son varios: van con «were».', [7], undefined, [6]],
            ['Después de «didn’t», el verbo vuelve a su forma normal: «come».', [9], undefined, [8]],
            ['Antes de escoger, mira la palabra de tiempo y el ayudante.', [1, 3, 5, 7, 9]],
          ], 'Yesterday sin have; has + participio; if sin will; they were; didn’t + forma normal.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['We have visit the museum.', 'We have visited the museum.', 'Last year we have gone there.', 'Last year we went there.'],
            'Revisa qué va después de «have» y qué pide «last year».', '«Have visited» usa participio y «last year» pide pasado simple.')],
      ],
    },
    practica: {
      'Paso a paso: ¿antes, hoy o después?': ['linea-vida'],
      'Paso a paso: ¿terminó o sigue?': ['genero-o-cita'],
      'Paso a paso: reconocer cada tiempo': ['pista-tipo'],
      'Paso a paso: he, him y it': ['tira-referente'],
      'Paso a paso: decir lo mismo con otras palabras': ['cambia-palabra'],
      'Paso a paso: ordenar una historia': ['pasos-del-proceso'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Mira el verbo y la palabra de tiempo: así sabes si terminó, estaba pasando, llega hasta hoy o viene.',
  });

  // ============================================================================================================ 2 · Small words that matter
  xpDetalla('icf-en-gramatica-2', {
    antes: [
      ['Desde cero: la finca de café',
        mira('Empecemos desde cero con las **cosas** de una finca de café.', [['coffee', 'farm', 'farmer'], ['mountain', 'plant', 'tree'], ['banana', 'sun', 'shade'], ['fruit', 'bean', 'harvest'], ['basket', 'bag', 'cup'], ['red', 'green', 'white']], [
          ['«Coffee» es café, «farm», finca, y «farmer», quien la trabaja.', [0, 1, 2]],
          ['«Mountain» es montaña, «plant», mata o planta, y «tree», árbol.', [3, 4, 5]],
          ['«Banana» es banano, «sun», sol, y «shade», sombra.', [6, 7, 8]],
          ['«Fruit» es fruto, «bean», grano, y «harvest», cosecha.', [9, 10, 11]],
          ['«Basket» es canasto, «bag», bolsa o costal, y «cup», taza.', [12, 13, 14]],
          ['«Red» es rojo, «green», verde, y «white», blanco.', [15, 16, 17]],
        ], 'farm finca, shade sombra, bean grano, harvest cosecha, basket canasto.'),
        mira('Y las palabras de las **personas** que visitan la finca.', [['visitor', 'family', 'tour'], ['house', 'space', 'money'], ['shoes', 'hat', 'lunch'], ['photo', 'postcard', 'machine'], ['metre', 'above', 'sea level'], ['region', 'city']], [
          ['«Visitor» es visitante, «family», familia, y «tour», recorrido guiado.', [0, 1, 2]],
          ['«House» es casa, «space», espacio, y «money», plata.', [3, 4, 5]],
          ['«Shoes» son zapatos, «hat», sombrero, y «lunch», almuerzo.', [6, 7, 8]],
          ['«Photo» es foto, «postcard», tarjeta postal, y «machine», máquina.', [9, 10, 11]],
          ['«Above sea level» es sobre el nivel del mar, y se mide en «metres».', [12, 13, 14]],
          ['«Region» es región, la zona de la que se habla, y «city», ciudad.', [15, 16]],
        ], 'visitor visitante, space espacio, money plata, machine máquina, region región.'),
        margen('Vuelve a las cosas de la finca: pon al margen cada significado.', ['sombra', 'cosecha', 'canasto', 'taza'], [3, 0, 1, 2],
          ['cup', 'shade', 'harvest', 'basket'], 'Piensa en el camino del café: la mata, la recogida y la bebida.',
          'cup taza, shade sombra, harvest cosecha y basket canasto.')],
      ['Desde cero: lo que se hace en la finca',
        mira('Ahora los **verbos**: las acciones que verás en el texto del café.', [['grow', 'need', 'pick'], ['fill', 'wash', 'dry'], ['move', 'cover', 'sell'], ['pay', 'get', 'choose'], ['learn', 'walk', 'drink'], ['book', 'bring', 'wear'], ['ask', 'include', 'taste']], [
          ['«Grow» es crecer, «need», necesitar, y «pick», recoger frutos.', [0, 1, 2]],
          ['«Fill» es llenar, «wash», lavar, y «dry», secar.', [3, 4, 5]],
          ['«Move» es mover, «cover», tapar, y «sell», vender; su pasado es «sold».', [6, 7, 8]],
          ['«Pay» es pagar, «get», recibir, y «choose», escoger.', [9, 10, 11]],
          ['«Learn» es aprender, «walk», caminar, y «drink», tomar.', [12, 13, 14]],
          ['«Book» como verbo es reservar; «bring», traer, y «wear», llevar puesto.', [15, 16, 17]],
          ['«Ask» es preguntar o pedir, «include», incluir, y «taste», saber a algo.', [18, 19, 20]],
        ], 'pick recoger, dry secar, cover tapar, book reservar, wear llevar puesto, taste saber a.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['tapar la mesa', 'llenar un costal', 'reservar un cuarto', 'vender el café'], [3, 2, 1, 0],
          ['sell the coffee', 'book a room', 'fill a bag', 'cover the table'], 'Empieza por el primer verbo de cada grupo.',
          'sell vender, book reservar, fill llenar y cover tapar.')],
      ['Desde cero: cómo, cuándo y cuánto',
        mira('Estas palabras pequeñas dicen **cómo** es algo, **cuándo** pasa o **cuánto** hay.', [['ready', 'bitter', 'sweet'], ['easy', 'difficult', 'hard'], ['every few hours', 'finally', 'at once'], ['too much', 'a lot of', 'only'], ['less than', 'even', 'half'], ['should', 'must', 'by hand']], [
          ['«Ready» es listo, «bitter», amargo, y «sweet», dulce.', [0, 1, 2]],
          ['«Easy» es fácil y «difficult», difícil: son contrarios.', [3, 4]],
          ['«Hard» es duro; si hablas de un oficio, es pesado, de mucho esfuerzo.', [5]],
          ['«Every few hours» es cada pocas horas, «finally», por último, y «at once», ya mismo.', [6, 7, 8]],
          ['«Too much» es demasiado, «a lot of», mucho, y «only», solamente.', [9, 10, 11]],
          ['«Less than» es menos de, «half», la mitad, y «even», incluso; con «not», ni siquiera.', [12, 13, 14]],
          ['«Should» es conviene, «must», hay que, y «by hand», a mano.', [15, 16, 17]],
        ], 'ready listo, bitter amargo, at once ya mismo, half la mitad, should conviene.'),
        mira('Unas pocas más y quedas listo para leer.', [['select', 'throw away'], ['immediately'], ['among', 'between'], ['about five', 'most people'], ['before']], [
          ['«Select» es seleccionar y «throw away», botar a la basura.', [0, 1]],
          ['«Immediately» es enseguida, sin esperar nada.', [2]],
          ['«Among» es en medio de muchos; «between», entre dos límites o por en medio de un camino.', [3, 4]],
          ['«About five» es más o menos cinco.', [5]],
          ['«Most people» es la mayoría de la gente.', [6]],
          ['«Before» quiere decir antes de, o antes de que.', [7]],
        ], 'select seleccionar, throw away botar, among entre, most la mayoría.'),
        margen('Vuelve a la primera tanda: pon el significado de cada palabra.', ['solamente', 'la mitad', 'amargo', 'listo'], [2, 3, 0, 1],
          ['bitter', 'ready', 'only', 'half'], 'Piensa en un café sin azúcar y en las cantidades.',
          'bitter amargo, ready listo, only solamente y half la mitad.')],
    ],
    luego: {
      'In, on, at': [
        ['Paso a paso: from, for, during y before',
          mira('Cuatro palabras de **tiempo**. La clave está en lo que viene **después**.', [['from', 'Monday', 'to', 'Friday'], ['for', 'two', 'weeks'], ['during', 'the match'], ['Wash your hands', 'before', 'you eat.']], [
            ['«From… to» marca dónde empieza y dónde acaba: de lunes a viernes.', [0, 1, 2, 3]],
            ['«For» mide cuánto dura algo: por dos semanas.', [4, 5, 6]],
            ['Detrás de «for» suele venir un número con horas, días o semanas.', [5, 6]],
            ['«During» va con algo que ocurre: durante el partido, «the match».', [7, 8]],
            ['«Before» pone una cosa antes de otra: lávate las manos antes de comer.', [9, 10, 11]],
            ['Detrás de «before» puede venir una acción completa: «you eat».', [10, 11]],
          ], 'From… to: de un punto a otro. For: cuánto dura. During: un evento. Before: antes de algo.'),
          toca('«She stayed with us ___ six days.» Toca la palabra que completa.', [2], ['from', 'during', 'for', 'to'],
            'Fíjate en lo que sigue al hueco: hay un número.', 'Con una cantidad de días se usa «for».'),
          margen('Pon al margen la palabra de cada hueco.', ['from… to', 'during', 'before'], [1, 2, 0],
            ['We heard thunder (truenos) ___ the storm.', 'Close the door ___ you leave.', 'We study ___ eight ___ ten.'], 'Mira qué viene después: un evento, una acción o dos horas.',
            '«During the storm», «before you leave» y «from eight to ten».')],
      ],
      '¿Se puede contar?': [
        ['Paso a paso: contar o medir',
          mira('La prueba es sencilla: ¿se puede poner un **número** delante de la palabra?', [['one chair', 'two chairs'], ['rice', 'bread', 'milk'], ['a kilo of rice', 'two glasses of milk'], ['many chairs', 'a few chairs'], ['much rice', 'a little rice']], [
            ['«One chair», «two chairs», una silla, dos sillas: se cuentan.', [0, 1]],
            ['«Rice», «bread» y «milk» son arroz, pan y leche: no se dice «two rices».', [2, 3, 4]],
            ['Se miden con kilos o vasos, pero la palabra sola no se cuenta.', [5, 6]],
            ['Para lo que se cuenta: «many», muchas, o «a few», unas pocas.', [7, 8]],
            ['Para lo que no se cuenta: «much», mucho, o «a little», un poco.', [9, 10]],
            ['Lo que se cuenta tiene plural; lo que se mide, casi nunca.', [1, 2]],
          ], 'Si admite número y plural: many o a few. Si se mide: much o a little.'),
          margen('Pon al margen qué palabras le sirven a cada una.', ['many / a few', 'much / a little'], [1, 0],
            ['sugar (azúcar)', 'pencils (lápices)'], 'Intenta poner «two» delante de cada palabra en inglés.',
            '«Sugar» se mide; «pencils» se cuentan.')],
      ],
      'Unir ideas': [
        ['Paso a paso: resultado, causa o sorpresa',
          mira('Lee **las dos ideas** por separado y pregunta qué hace la segunda con la primera.', [['The road was closed,', 'so', 'we walked.'], ['We stayed inside', 'because', 'it was cold.'], ['She ran fast,', 'although', 'her leg hurt.'], ['Call me', 'before', 'you leave.'], ['Tea', 'or', 'coffee?']], [
            ['El camino estaba cerrado y por eso caminamos: «so» trae el resultado.', [0, 1, 2], { 0: 'resultado' }],
            ['Nos quedamos adentro; el frío lo explica: «because» trae la causa.', [3, 4, 5], { 1: 'causa' }],
            ['Corrió rápido aunque le dolía la pierna: nadie lo esperaba, «although».', [6, 7, 8], { 2: 'sorpresa' }],
            ['«Before» habla de orden en el tiempo: llámame antes de irte.', [9, 10, 11], { 3: 'tiempo' }],
            ['«Or» es o: sirve para escoger entre dos cosas.', [12, 13, 14], { 4: 'escoger' }],
            ['Si cambias una palabra por otra, la oración puede quedar sin sentido.', [1, 4, 7]],
          ], 'So: resultado. Because: causa. Although: lo que no se esperaba. Before: antes. Or: escoger.'),
          margen('Pon la palabra que une cada pareja de ideas.', ['so', 'because', 'although'], [0, 2, 1],
            ['I was thirsty (con sed), ___ I drank water.', 'He passed, ___ he did not study.', 'They are happy ___ they won.'], 'Pregunta si la segunda idea es lo que pasó después, el motivo o algo raro.',
            'Tener sed lleva a tomar agua; pasar sin estudiar sorprende; ganar explica la alegría.')],
        ['Paso a paso: they, them e it',
          mira('Para no repetir, el inglés usa **pronombres**. Primero cuenta: ¿uno o varios?', [['The cats', 'are hungry.'], ['Feed', 'them.'], ['The lamp', 'is new.'], ['Do not break', 'it.']], [
            ['«Them» reemplaza a varios que reciben la acción.', [3]],
            ['«Feed them» es aliméntalos. ¿A quiénes? A los gatos.', [2, 3, 0]],
            ['«It» reemplaza a una sola cosa o a un animal.', [7]],
            ['«Do not break it»: no la rompas. Se habla de la lámpara.', [6, 7, 4]],
            ['«They» también son varios, pero ellos hacen la acción: «They are hungry».', [0, 1]],
            ['Comprueba con el verbo: ¿qué cosa puede recibir esa acción?', [2, 6]],
          ], 'They y them: varios. It: uno. Comprueba que la acción tenga sentido.'),
          toca('«I have a window and two chairs. I carry them.» Toca lo que reemplaza **them**.', [2], ['I', 'a window', 'two chairs'],
            'Esa palabra solo sirve cuando son varios.', '«Them» son las dos sillas.')],
        ['Paso a paso: encontrar el párrafo',
          mira('No hace falta releer todo: el **comienzo** de cada párrafo anuncia su tema.', [['My town is high in the mountains.'], ['Every Sunday there is a market.'], ['In the evening, bands play in the square.'], ['The old church needs new windows.']], [
            ['Pregunta «Where is the town?», ¿dónde queda?: es un lugar, párrafo uno.', [0], { 0: 'lugar' }],
            ['«What can you buy?», ¿qué se puede comprar?: el mercado, párrafo dos.', [1], { 1: 'compras' }],
            ['«Who plays at night?», ¿quién toca de noche?: las bandas, párrafo tres.', [2], { 2: 'música' }],
            ['«What does the church need?», ¿qué necesita la iglesia?: el cuatro.', [3], { 3: 'iglesia' }],
            ['«When» es cuándo: pide un momento o una hora.', [3]],
            ['«What happens?» es ¿qué pasa?: busca el comienzo que cuenta ese hecho.', [0, 1, 2, 3]],
            ['Une una palabra de la pregunta con la misma idea del comienzo.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y busca el comienzo que habla de ese tema.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['When does it close?', 'Where is the school?', 'What do children learn?'], [1, 2, 0],
            ['Our school is next to the river.', 'There, children learn to swim.', 'The doors close at two.'], 'Fíjate en la palabra con que empieza cada pregunta.',
            'El lugar está en el uno, lo que aprenden en el dos y la hora en el tres.')],
        ['Paso a paso: cambiar sin cambiar la idea',
          mira('Para reemplazar una palabra, **pon cada opción** en el hueco y lee la oración entera.', [['The coffee is', 'bitter.'], ['not sweet', 'sweet'], ['Come', 'at once.'], ['immediately', 'tomorrow']], [
            ['Hay que cambiar «bitter», amargo, sin cambiar lo que se cuenta.', [1]],
            ['«Not sweet», no dulce, deja la idea igual.', [2, 1]],
            ['«Sweet», dulce, es lo contrario: se tacha.', [], undefined, [3]],
            ['«At once» es ya mismo, y «immediately» dice lo mismo.', [5, 6]],
            ['«Tomorrow», mañana, cuenta otra cosa: no sirve.', [], undefined, [7]],
            ['La trampa: el contrario cabe en la gramática, pero cambia la idea.', [1, 2]],
          ], 'Prueba cada opción: debe contar lo mismo, no lo contrario.'),
          toca('«The homework is ready.» Toca lo que dice **lo mismo** que «ready».', [0], ['finished', 'empty (vacía)', 'not ready'],
            'Descarta la contraria y la que habla de otra cosa.', '«Ready», listo, aquí cuenta lo mismo que «finished», terminado.')],
        ['Paso a paso: la prueba que desmiente',
          mira('Ante una frase **falsa**, busca en el texto su **tema** y compara los detalles.', [['The museum opens only on weekends.'], ['Children enter for free.'], ['The guides speak slowly.'], ['“It opens every day.”'], ['“Children buy a ticket.”']], [
            ['La primera frase falsa habla de los días en que abre.', [3]],
            ['El texto dice «only on weekends», solo los fines de semana.', [0], { 0: 'prueba' }],
            ['«Only», solamente, desmiente «every day», todos los días.', [0], undefined, [3]],
            ['La otra habla de niños y de boleta, «ticket»: busca «children».', [4, 1]],
            ['«For free» es gratis: entonces no compran boleta.', [1], { 1: 'prueba' }, [4]],
            ['Mira bien palabras como «only», «not», «never» y «free».', [0, 1]],
          ], 'Busca el mismo tema en el texto y mira la palabra que voltea la idea.'),
          toca('Es falso que «The park is empty at night». Toca la oración que lo **desmiente**.', [1], ['The park is next to the church.', 'Many people walk there at night.', 'It has tall trees.'],
            'Busca la oración que habla de la misma hora del día.', 'Si mucha gente camina allí de noche, no está vacío.')],
        ['Errores que quitan puntos con las palabras cortas',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['in Monday', 'on Monday'], ['many rice', 'a lot of rice'], ['because of it rained', 'because it rained'], ['for Monday to Friday', 'from Monday to Friday'], ['Although it rained, but we went.', 'Although it rained, we went.']], [
            ['Los días van con «on»: «on Monday».', [1], undefined, [0]],
            ['El arroz no se cuenta: nada de «many»; sirve «a lot of».', [3], undefined, [2]],
            ['Antes de una oración con verbo va «because», sin «of».', [5], undefined, [4]],
            ['La pareja es «from… to», no «for… to».', [7], undefined, [6]],
            ['Con «although» no se pone además «but»: sobra uno.', [9], undefined, [8]],
            ['Revisa la palabra corta y lo que viene justo después.', [1, 3, 5, 7, 9]],
          ], 'On con días, much o a lot of con lo que se mide, from… to, y nunca although con but.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['I have much books.', 'I have many books.', 'The class is in nine.', 'The class is at nine.'],
            'Revisa si la cosa se cuenta y qué palabra va con una hora.', 'Los libros llevan «many» y las horas llevan «at».')],
      ],
    },
    practica: {
      'Paso a paso: from, for, during y before': ['pista-tipo'],
      'Paso a paso: contar o medir': ['genero-o-cita'],
      'Paso a paso: resultado, causa o sorpresa': ['bisagras'],
      'Paso a paso: they, them e it': ['tira-referente'],
      'Paso a paso: encontrar el párrafo': ['donde-mirar'],
      'Paso a paso: cambiar sin cambiar la idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.',
  });

  // ============================================================================================================ 3 · Comparing things
  xpDetalla('icf-en-gramatica-3', {
    antes: [
      ['Desde cero: dos hermanas, dos ciudades',
        mira('Empecemos desde cero con las **cosas** que se comparan en esta lección.', [['sister', 'mother', 'father'], ['city', 'town', 'capital'], ['museum', 'concert', 'traffic'], ['sea', 'fish', 'food'], ['trip', 'month', 'weekend'], ['jacket', 'internet', 'service']], [
          ['«Sister» es hermana, «mother», mamá, y «father», papá.', [0, 1, 2]],
          ['«City» es ciudad, «town», pueblo, y «capital», la ciudad principal del país.', [3, 4, 5]],
          ['«Museum» es museo, «concert», concierto, y «traffic», tráfico.', [6, 7, 8]],
          ['«Sea» es mar, «fish», pescado, y «food», comida.', [9, 10, 11]],
          ['«Trip» es viaje o trayecto, «month», mes, y «weekend», fin de semana.', [12, 13, 14]],
          ['«Jacket» es chaqueta, «internet» es internet, y «service», servicio.', [15, 16, 17]],
        ], 'city ciudad, town pueblo, sea mar, trip trayecto, jacket chaqueta.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['pueblo', 'comida', 'trayecto', 'mar'], [2, 0, 3, 1],
          ['trip', 'town', 'sea', 'food'], 'Piensa cuáles son lugares y cuáles no.',
          'trip trayecto, town pueblo, sea mar y food comida.')],
      ['Desde cero: cómo es cada cosa',
        mira('Los **adjetivos** dicen cómo es algo. Estos son los que vas a comparar.', [['big', 'small', 'tiny'], ['hot', 'cold', 'high'], ['cheap', 'expensive'], ['near', 'far'], ['quiet', 'loud', 'relaxed'], ['lazy', 'tired', 'stubborn'], ['bored', 'exciting', 'terrible']], [
          ['«Big» es grande, «small», pequeño, y «tiny», diminuto.', [0, 1, 2]],
          ['«Hot» es caliente o caluroso, «cold», frío, y «high», alto.', [3, 4, 5]],
          ['«Cheap» es barato y «expensive», caro.', [6, 7]],
          ['«Near» es cerca y «far», lejos.', [8, 9]],
          ['«Quiet» es callado o tranquilo, «loud», ruidoso, y «relaxed», relajado.', [10, 11, 12]],
          ['«Lazy» es perezoso, «tired», cansado, y «stubborn», terco.', [13, 14, 15]],
          ['«Bored» es aburrido, así se siente alguien; «exciting», emocionante; «terrible», espantoso.', [16, 17, 18]],
        ], 'tiny diminuto, high alto, quiet tranquilo, loud ruidoso, stubborn terco.'),
        margen('Pon al margen qué quiere decir cada adjetivo.', ['terco', 'diminuto', 'ruidoso', 'perezoso'], [2, 0, 1, 3],
          ['loud', 'stubborn', 'tiny', 'lazy'], 'Piensa primero cuál habla de tamaño y cuál de sonido.',
          'loud ruidoso, stubborn terco, tiny diminuto y lazy perezoso.')],
      ['Desde cero: lo que hacen y dicen',
        mira('Y los **verbos** y expresiones de la historia de las dos hermanas.', [['grow up', 'visit', 'wear'], ['laugh at', 'leave', 'arrive'], ['argue', 'say', 'think'], ['listen', 'wait', 'spend'], ['on foot', 'close', 'everything'], ['never', 'however', 'on the other hand'], ['I can’t wait', 'earn', 'whole']], [
          ['«Grow up» es criarse, «visit», visitar, y «wear», llevar puesto.', [0, 1, 2]],
          ['«Laugh at» es reírse de, «leave», salir, y «arrive», llegar.', [3, 4, 5]],
          ['«Argue» es discutir, «say», decir (pasado «said»), y «think», creer.', [6, 7, 8]],
          ['«Listen» es escuchar, «wait», esperar, y «spend», pasar un tiempo.', [9, 10, 11]],
          ['«On foot» es a pie, «close», cercano, y «everything», todo.', [12, 13, 14]],
          ['«Never» es nunca; «however», sin embargo; «on the other hand», por otro lado.', [15, 16, 17]],
          ['«I can’t wait» es no veo la hora, «earn», ganar plata, y «whole», entero.', [18, 19, 20]],
        ], 'argue discutir, spend pasar tiempo, on foot a pie, never nunca, however sin embargo.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['discutir', 'salir', 'pasar un tiempo'], [2, 0, 1],
          ['spend', 'argue', 'leave'], 'Recuerda en qué grupo salió cada uno: pelear, irse o quedarse un rato.',
          'spend pasar un tiempo, argue discutir y leave salir.')],
    ],
    luego: {
      'Igual o menos': [
        ['Paso a paso: la misma idea con otras palabras',
          mira('Una comparación se puede decir de **otra forma**. Primero mira quién tiene **más**.', [['My bag is not as heavy as yours.'], ['Your bag is heavier.'], ['My bag is heavier.'], ['huge', '=', 'very big'], ['great', '=', 'very good']], [
            ['Mi bolso no es tan pesado, «heavy», como el tuyo.', [0]],
            ['Entonces el tuyo pesa más: «heavier» cuenta lo mismo.', [1], { 1: 'sirve' }],
            ['La que dice que el mío pesa más lo voltea: se tacha.', [], undefined, [2]],
            ['Una palabra puede valer por dos: «huge» es muy grande.', [3, 4, 5]],
            ['Lo mismo pasa con «great», que es muy bueno.', [6, 7, 8]],
            ['Antes de escoger, di en español quién tiene más y quién menos.', [0, 1]],
          ], 'Dos frases dicen lo mismo si dejan arriba y abajo a las mismas cosas.'),
          toca('Toca la que dice **lo mismo** que «Pablo is not as old as Rita».', [1], ['Pablo is older than Rita.', 'Rita is older than Pablo.', 'They are the same age.'],
            'Primero decide quién tiene menos años.', 'Si Pablo no llega a la edad de Rita, ella es mayor.')],
      ],
      'El más de todos': [
        ['Paso a paso: ¿dos o el primero de todos?',
          mira('Hay dos tareas distintas: **comparar dos** o **escoger el primero** de un grupo.', [['Lima is', 'warmer than', 'Tunja.'], ['This is', 'the cheapest', 'shop.'], ['Eva is', 'as clever as', 'her aunt.'], ['It was', 'the most boring', 'day of my life.']], [
            ['«Than», que, avisa que se comparan dos: Lima es más cálida que Tunja.', [1, 0, 2], { 0: 'dos' }],
            ['«The cheapest», la más barata: se escoge una entre todas las tiendas.', [4, 5], { 1: 'el primero' }],
            ['«As… as», tan como, compara dos: Eva es tan lista, «clever», como su tía.', [7, 8], { 2: 'dos' }],
            ['«The most boring», el más aburrido: es el primero de todos los días.', [10], { 3: 'el primero' }],
            ['«Of my life», de mi vida, confirma que se escoge entre muchos.', [11]],
            ['En inglés: «comparing two» es comparar dos y «the top one», el primero.', [1, 4]],
          ], 'Than y as… as comparan dos; the con -est o the most escoge el primero de un grupo.'),
          margen('Pon al margen qué hace cada frase.', ['comparing two', 'the top one'], [1, 0],
            ['the oldest house in town', 'taller than my dad'], 'Mira las palabras que rodean al adjetivo: ¿cuántos entran en juego?',
            'La casa gana entre todas las del pueblo; la estatura se compara solo con papá.')],
        ['Paso a paso: voltear la comparación',
          mira('Si cambias **quién va primero**, la palabra que compara tiene que **voltearse**.', [['The tower is taller than the church.'], ['The church is shorter than the tower.'], ['My town has fewer parks than Cali.'], ['In my town the number of parks is lower.'], ['This road is better.', 'The other road is worse.']], [
            ['La torre es más alta, «taller», que la iglesia.', [0]],
            ['Visto desde la iglesia, ella es más baja, «shorter».', [1], { 1: 'volteada' }],
            ['«Fewer parks» es menos parques: se cuentan cosas.', [2]],
            ['«The number is lower» dice que la cantidad es menor; «higher», que es mayor.', [3]],
            ['«Better», mejor, y «worse», peor, también son una pareja de contrarios.', [4, 5]],
            ['Si ninguno tiene ventaja se dice «the same», lo mismo.', [0, 1]],
          ], 'Al cambiar el sujeto se usa la palabra contraria; con cantidades, higher o lower.'),
          toca('«A plane (avión) is faster than a boat.» Toca cómo es el **barco** frente al avión.', [1], ['faster', 'slower', 'as fast'],
            'Si el avión gana en velocidad, piensa qué le queda al barco.', 'El barco es «slower», más lento.'),
          margen('En la finca A hay diez perros y en la B, dos. En A hay un gato y en B, nueve. Compara la B.', ['higher', 'lower'], [1, 0],
            ['In B, the number of dogs is ___.', 'In B, the number of cats is ___.'], 'Compara en cada línea la cantidad de B con la de A.',
            'En B hay menos perros, «lower», y más gatos, «higher».')],
        ['Paso a paso: ¿de cuál de las dos habla?',
          mira('Cuando un texto habla de **dos lugares**, cada dato es de uno, del otro o de **both**, los dos.', [['My cousin lives in Tunja and I live in Neiva.'], ['Tunja is higher than my city.'], ['In Neiva, people drink more juice.'], ['Each city has a big park.']], [
            ['Primero mira quién vive dónde: yo, «I», en Neiva; mi primo en Tunja.', [0]],
            ['Para saber cuál es más alta, busca «higher»: habla de Tunja.', [1], { 1: 'Tunja' }],
            ['«My city», mi ciudad, es la de quien escribe: Neiva.', [1, 0]],
            ['Lo de tomar más jugo, «juice», está junto a Neiva.', [2], { 2: 'Neiva' }],
            ['«Each city» es cada ciudad: ese dato vale para las dos, «both».', [3], { 3: 'both' }],
          ], 'Busca la oración del dato y mira a qué lugar pertenece; si vale para ambos, es both.'),
          margen('«Cali is warm (cálida). Pasto is cool (fresca). People in both love music.» ¿De cuál habla?', ['Cali', 'Pasto', 'both'], [1, 2, 0],
            ['It is cooler.', 'People love music.', 'It is warmer.'], 'Vuelve a las tres oraciones y busca cada idea.',
            'Pasto es más fresca, Cali más cálida y la música es de las dos.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de lo escrito o **no aparecer**.', [['Mía never eats meat.'], ['Today her aunt cooked chicken and rice.'], ['Mía had only rice.'], ['“Mía ate rice.”', '“Mía did not eat the chicken.”', '“Mía likes dogs.”']], [
            ['«It says so» es el texto lo dice: que comió arroz está escrito.', [2, 3]],
            ['«You can deduce it» es se deduce: no está igual, pero sale de las pistas.', [4]],
            ['Pistas: nunca come carne, «meat», y el pollo, «chicken», es carne.', [0, 1]],
            ['Además solo comió arroz: entonces no comió pollo.', [2, 4]],
            ['De los perros nadie habla: «it does not say», no lo dice.', [5]],
            ['No inventes: sin una pista en el texto, un dato no vale.', [0, 1, 2]],
          ], 'Escrito: it says so. Sale de pistas: you can deduce it. Sin pistas: it does not say.'),
          margen('«The pool (piscina) opens in June. It is May now.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['The pool is closed now.', 'The water is warm.', 'The pool opens in June.'], 'Compara cada frase con las dos oraciones y piensa en los meses.',
            'Abrir en junio está escrito; estar cerrada en mayo se deduce; del agua no se habla.')],
        ['Paso a paso: quién lo dijo',
          mira('Para saber de quién es una idea, busca el **verbo de decir** y su sujeto.', [['My friend Sol says that I talk a lot.'], ['I think that Sol is very funny.'], ['Our teacher said, “Sit down, please.”'], ['“You talk a lot.”']], [
            ['«Sol says», Sol dice: la idea que sigue es de Sol.', [0], { 0: 'Sol' }],
            ['Dice que yo hablo mucho: en el texto, «I» es quien escribe.', [0]],
            ['Dicho por Sol en voz alta sonaría «You talk a lot», tú hablas mucho.', [3, 0]],
            ['«I think», yo creo: esa idea es de quien escribe.', [1], { 1: 'writer' }],
            ['«Said», dijo, y las comillas muestran las palabras de la profesora.', [2], { 2: 'teacher' }],
            ['En «Sol says that I…», el «you» de Sol se vuelve «I» al contarlo.', [0, 3]],
          ], 'El sujeto de say, said o think es el dueño de la idea; fíjate cómo cambian I y you.'),
          margen('«Rafa says I sing badly (mal). I think Rafa dances well. Dad said, “Eat!”» ¿Quién lo diría?', ['Rafa', 'the writer', 'Dad'], [0, 2, 1],
            ['You sing badly.', 'Eat your food!', 'Rafa dances well.'], 'Busca en el texto el verbo de decir que acompaña cada idea.',
            'La crítica al canto es de Rafa, la orden es de papá y el elogio, de quien escribe.')],
        ['Paso a paso: la oración que dice que no',
          mira('Para mostrar que una frase es **falsa**, halla la oración que habla de lo mismo.', [['The library is the quietest place in town.'], ['My brother goes there twice a week.'], ['“The library is very loud.”'], ['“He goes there once a month.”']], [
            ['La primera falsa dice que la biblioteca es muy ruidosa, «loud».', [2]],
            ['El texto dice que es el lugar más tranquilo, «the quietest».', [0], { 0: 'prueba' }, [2]],
            ['La segunda falsa habla de cada cuánto va: «once a month».', [3]],
            ['«Once» es una vez y «twice», dos veces.', [1, 3]],
            ['«Twice a week», dos veces por semana, la desmiente.', [1], { 1: 'prueba' }, [3]],
            ['Compara adjetivos, números y palabras como «never» o «always», siempre.', [0, 1]],
          ], 'La prueba habla del mismo tema y trae un dato que no puede ser cierto a la vez.'),
          toca('Es falso que «Nora is the youngest in her class». Toca lo que lo **desmiente**.', [1], ['Nora likes her class.', 'Many classmates (compañeros) are younger than Nora.', 'Her class has thirty students.'],
            'Busca la oración que habla de edades.', 'Si muchos son menores que ella, no es la más joven.')],
        ['Errores que quitan puntos al comparar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['more big', 'bigger'], ['the most cheap', 'the cheapest'], ['as taller as', 'as tall as'], ['more good than', 'better than'], ['smaller that mine', 'smaller than mine']], [
            ['«Big» es corta: lleva -er, no «more».', [1], undefined, [0]],
            ['«Cheap» es corta: «the cheapest», sin «most».', [3], undefined, [2]],
            ['Entre «as» y «as» el adjetivo va sin -er.', [5], undefined, [4]],
            ['«Good» cambia entero: «better than».', [7], undefined, [6]],
            ['Después de la comparación va «than», no «that».', [9], undefined, [8]],
            ['Revisa el largo del adjetivo y la palabra que lo acompaña.', [1, 3, 5, 7, 9]],
          ], 'Corta: -er o -est. Nunca dos marcas a la vez. Than, con a: no that.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 2], ['She is more fast than me.', 'She is faster than me.', 'It is the most expensive car.', 'It is the expensivest car.'],
            'Cuenta si cada adjetivo es corto o largo.', '«Fast» es corto y lleva -er; «expensive» es largo y lleva «most».')],
      ],
    },
    practica: {
      'Paso a paso: la misma idea con otras palabras': ['cambia-palabra'],
      'Paso a paso: ¿dos o el primero de todos?': ['genero-o-cita'],
      'Paso a paso: voltear la comparación': ['ajusta-alcance'],
      'Paso a paso: ¿de cuál de las dos habla?': ['pinta-tipos'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: quién lo dijo': ['pinta-voces'],
      'Paso a paso: la oración que dice que no': ['descarta-prueba'],
    },
    cierre: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.',
  });
}
;
//#archivo js/explora-det-icf-en-verbos.js
// Lecciones muy detalladas del mundo «icf-en-verbos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada forma del verbo se construye desde cero, en español, con la palabra inglesa a la vista; los
// ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios, el gimnasio y la evaluación.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Una semana con v.n días marcados y la palabra v.w.
  const ORDEN = [0, 3, 5, 1, 4, 2, 6];
  const semana = (v, K) => {
    const n = Math.round(v.n), marcados = ORDEN.slice(0, n);
    let h = K.t(170, 20, 'Lina eats fruit …', 's ta');
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => {
      const x = 14 + i * 45, si = marcados.includes(i);
      h += K.r(x, 32, 40, 52, si ? 'fa' : 'fc', 8) + K.t(x + 20, 52, d, 's tm') + (si ? K.t(x + 20, 74, '✓', 'b') : '');
    });
    return h + K.t(170, 112, v.w || '', 'b tg') + K.t(170, 136, `${n} de 7 días`, 's tm');
  };
  // La línea del tiempo: la oración número v.i y la marca en v.p (−1 sin poner, 0 pasado, 1 costumbre, 2 ahora).
  const CUANDO = ['in the past', 'usually', 'right now'], EN = [62, 170, 278];
  const linea = frases => (v, K) => {
    const p = Math.max(-1, Math.min(2, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const donde = i => (i < 0 ? [170, 66] : [EN[i], 100]), x = K.lerp(donde(a)[0], donde(b)[0], f), y = K.lerp(donde(a)[1], donde(b)[1], f);
    let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, frases[Math.round(v.i)], 's ta') + K.l(30, 100, 310, 100, 'lm');
    EN.forEach((q, i) => { h += K.c(q, 100, 7, 'fa') + K.t(q, 134, CUANDO[i], 's'); });
    return h + K.c(x, y, 12, 'fg');
  };
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const marca = (dib, texto, v, p, alto, pista, idea) => xpHaz('dibujo', texto,
    { dib, v, metas: { p }, manijas: [{ k: 'p', min: 0, max: 2, paso: 1, et: 'momento' }], alto, pista }, idea);

  // ============================================================================================================ 1 · Every day
  const L2 = linea(['She cooked yesterday.', 'She cooks on Mondays.', 'She is cooking now.', 'He plays every afternoon.', 'They are resting at the moment.', 'Lina washes her bike on Fridays.']);
  const L3 = linea(['We rode horses last Sunday.', 'We ride horses on Sundays.', 'We are riding horses now.', 'He gave me a mango.', 'He often gives me mangoes.', 'The cat drank my milk.']);

  xpDetalla('icf-en-verbos-1', {
    antes: [
      ['Desde cero: qué es un verbo',
        mira('Empecemos desde cero. Un **verbo** es la palabra de la **acción**: lo que alguien hace.', [['wake up', 'eat', 'drink'], ['walk', 'drive', 'work'], ['talk', 'laugh', 'sleep'], ['Samuel', 'swims.']], [
          ['«Wake up», que suena «uéik ap», es despertarse.', [0]],
          ['«Eat» es comer y «drink», beber o tomar.', [1, 2]],
          ['«Walk» es caminar, «drive», manejar, y «work», trabajar.', [3, 4, 5]],
          ['«Talk» es hablar, «laugh», que suena «laf», reírse, y «sleep», dormir.', [6, 7, 8]],
          ['En «Samuel swims», Samuel hace la acción: «swims» es el verbo, nada.', [9, 10]],
        ], 'El verbo dice la acción: wake up despertarse, eat comer, drive manejar, laugh reírse, sleep dormir.'),
        mira('Quien hace la acción es el **sujeto**. En inglés va **antes** del verbo y no se puede quitar.', [['Valentina', 'dances.'], ['My cousins', 'laugh.'], ['It', 'rains.'], 'sleeps.'], [
          ['«Valentina dances»: primero quien baila y después la acción.', [0, 1]],
          ['«My cousins laugh»: mis primos se ríen. El sujeto tiene dos palabras.', [2, 3]],
          ['Hasta la lluvia necesita sujeto: «It rains» quiere decir llueve.', [4, 5]],
          ['Decir solo «sleeps» no sirve: falta saber quién duerme.', [6], undefined, [6]],
          ['Antes de mirar el verbo, pregunta siempre: ¿quién?', [0, 2, 4]],
        ], 'En inglés va primero el sujeto (quién) y luego el verbo (qué hace). El sujeto no se quita.'),
        toca('Toca el **verbo** de cada oración: la palabra de la acción.', [1, 4], [['Iván', 'drinks', 'water.'], ['The babies', 'sleep.']],
          'Busca en cada línea la palabra que dice qué se hace.', '«Drinks» es toma y «sleep», duermen: son las acciones.')],
      ['Desde cero: uno o varios',
        mira('Para el presente importa **quién** hace la acción. Hay dos grupos de sujetos.', [['I', 'you', 'we', 'they'], ['he', 'she', 'it'], ['Mr. Silva', '= he'], ['Mrs. Castro', '= she'], ['the dog', '= it'], ['my parents', '= they']], [
          ['Primer grupo: «I», «you», «we» y «they», o sea yo, tú, nosotros y ellos.', [0, 1, 2, 3]],
          ['Segundo grupo: «he», «she» e «it»: él, ella y una cosa o animal.', [4, 5, 6]],
          ['«Mr. Silva», el señor Silva, es un solo hombre: vale por «he».', [7, 8]],
          ['«Mrs. Castro», la señora Castro, vale por «she», y «the dog», el perro, por «it».', [9, 10, 11, 12]],
          ['«My parents», mis papás, son dos: valen por «they».', [13, 14]],
          ['Cambia el nombre por su pronombre y sabrás de qué grupo es.', [7, 13]],
        ], 'Un grupo: I, you, we y they. El otro: he, she, it y lo que se pueda cambiar por uno de esos tres.'),
        margen('Pon al margen el pronombre que reemplaza a cada sujeto.', ['he', 'she', 'it', 'they'], [1, 3, 2, 0],
          ['My sister Paola', 'The two boys', 'Our bus', 'Mateo'], 'Cuenta primero; después mira si es hombre, mujer o cosa.',
          'Paola es «she», los dos niños «they», el bus «it» y Mateo «he».')],
      ['Desde cero: las acciones de un día',
        mira('Un **día normal** tiene acciones que se repiten. Estas son de las que más salen.', [['get up', 'have breakfast', 'go to work'], ['have lunch', 'visit', 'read'], ['cook', 'watch', 'go to bed'], ['say hello', 'turn off the light', 'stop']], [
          ['«Get up» es levantarse y «have breakfast», desayunar.', [0, 1]],
          ['«Go to work» es ir al trabajo y «have lunch», almorzar.', [2, 3]],
          ['«Visit» es visitar y «read», leer.', [4, 5]],
          ['«Cook» es cocinar, «watch», ver, y «go to bed», acostarse.', [6, 7, 8]],
          ['«Say hello» es saludar y «turn off the light», apagar la luz.', [9, 10]],
          ['«Stop» es parar, como un bus que se detiene un rato.', [11]],
        ], 'get up es levantarse, have lunch almorzar, go to bed acostarse, say hello saludar, stop parar.'),
        mira('Y la **gente y las cosas** de un día de trabajo.', [['wife', 'son', 'neighbour'], ['bus driver', 'job', 'village'], ['a cup of coffee', 'fast food', 'fish soup'], ['the news', 'film', 'phone'], ['first', 'then', 'at noon', 'on the way']], [
          ['«Wife» es esposa, «son», hijo, y «neighbour», vecino.', [0, 1, 2]],
          ['«Bus driver» es conductor de bus, «job», empleo, y «village», pueblito.', [3, 4, 5]],
          ['«A cup of coffee» es un pocillo de café y «fast food», comida rápida.', [6, 7]],
          ['«Fish soup» es sopa de pescado y «the news», las noticias.', [8, 9]],
          ['«Film» es película y «phone», celular.', [10, 11]],
          ['«First» es primero, «then», luego, y «at noon», al mediodía.', [12, 13, 14]],
          ['«On the way» quiere decir por el camino, mientras vas.', [15]],
        ], 'wife esposa, son hijo, neighbour vecino, village pueblito, first primero, then luego.'),
        margen('Pon al margen qué quiere decir cada oración.', ['saluda a un vecino', 'leo las noticias', 'mi hijo almuerza'], [1, 0, 2],
          ['Then I read the news.', 'She says hello to her neighbour.', 'My son has lunch at school.'], 'En cada línea busca la acción y la persona.',
          '«Read the news», «says hello» y «has lunch»: leer, saludar y almorzar.')],
    ],
    luego: {
      'Desde cero: lo que se hace siempre': [
        ['Paso a paso: contar un día en orden',
          mira('Para contar una rutina, pon las acciones **en orden** y di a qué hora pasa cada una.', ['I get up at six.', 'First, I take a shower.', 'Then I have breakfast.', 'I work from eight to four.', 'At night I call my friend.', 'every day'], [
            ['«I get up at six»: me levanto a las seis. «At» marca la hora.', [0]],
            ['«First» ordena: primero me baño. «Take a shower» es ducharse.', [1]],
            ['«Then» sigue la cadena: luego desayuno. «Finally» cerraría: por último.', [2]],
            ['«From eight to four»: trabajo desde las ocho hasta las cuatro.', [3]],
            ['«At night» es por la noche: llamo a mi amigo.', [4]],
            ['«Every day» es todos los días: todo esto es costumbre.', [5]],
          ], 'First y then ordenan; at marca la hora; from… to dice desde y hasta; every day es costumbre.'),
          margen('Pon en orden la mañana de Sara.', ['primero', 'segundo', 'tercero'], [1, 2, 0],
            ['Then she drinks hot chocolate.', 'Finally, she goes to school.', 'First, she gets up.'], 'Busca las palabras que ordenan: una dice primero y otra al final.',
            '«First» abre, «then» sigue y «finally», al final, cierra.')],
      ],
      'La -s de he y she': [
        ['Paso a paso: cómo se escribe la -s',
          mira('La -s del presente se pega al verbo con **pequeñas reglas**, según cómo termine.', [['work', 'works'], ['wash', 'washes'], ['go', 'goes'], ['try', 'tries'], ['play', 'plays'], ['have', 'has']], [
            ['La mayoría solo suma -s: «work» se vuelve «works».', [0, 1]],
            ['Tras «sh», «ch», «s» o «x» se suma «es»: «washes», lava.', [2, 3]],
            ['«Go» también recibe «es»: «goes», que suena «gous».', [4, 5]],
            ['Consonante y «y»: se quita la «y» y va «ies»: «tries», intenta.', [6, 7]],
            ['Pero vocal y «y» solo suma -s: «plays».', [8, 9]],
            ['«Have», tener, es especial: con he o she es «has».', [10, 11]],
          ], 'works, washes, goes, tries, plays y has: la terminación depende de cómo acaba el verbo.'),
          margen('Pon al margen la forma que va con «she».', ['teaches', 'carries', 'buys'], [0, 2, 1],
            ['teach (enseñar)', 'buy (comprar)', 'carry (cargar)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Teaches» suma es, «buys» solo s y «carries» cambia la y.')],
        ['Paso a paso: ¿con -s o sin -s?',
          mira('Dos pasos: mira **cómo termina** la forma y escoge el grupo de sujetos que la acompaña.', [['I, you, we, they'], ['he, she, it'], ['clean', 'cleans', 'teach', 'teaches', 'study', 'studies']], [
            ['Hay dos cajas: la de «I, you, we, they» y la de «he, she, it».', [0, 1]],
            ['«Clean», limpiar, sin -s: va en la primera caja.', [2, 0]],
            ['«Cleans», con -s, va con «he», «she» o «it».', [3, 1]],
            ['«Teach» no tiene -s: primera caja. «Teaches» va en la segunda.', [4, 5]],
            ['«Study» va solo y «studies», con «ies», es la forma de él o ella.', [6, 7]],
          ], 'Sin -s: I, you, we, they. Con -s, -es o -ies: he, she, it.'),
          toca('Toca las formas que van con **he** o **she**.', [0, 2], ['sings', 'dance', 'flies', 'write'],
            'Mira solo la terminación de cada forma.', '«Sings» y «flies» llevan la marca de él o ella.')],
        ['Paso a paso: poner el verbo',
          mira('En una oración, primero **cuenta el sujeto** y luego escoge la forma del verbo.', [['Every morning my aunt', '___', 'the bus.'], ['take', 'takes', 'taking'], ['Her students', '___', 'in the yard.'], ['runs', 'running', 'run']], [
            ['«My aunt» es mi tía: una sola mujer, así que es como decir ella.', [0]],
            ['Para el hueco hay tres formas: «take», «takes» y «taking».', [3, 4, 5]],
            ['Con una persona y una costumbre va «takes»: toma el bus.', [4, 1], { 0: 'takes' }],
            ['«Taking», con -ing, no va solo: lo verás en otra lección.', [5], undefined, [5]],
            ['«Her students», sus estudiantes, son varios: va sin -s.', [6]],
            ['Así queda «run»: corren en el «yard», el patio.', [11, 7, 8], { 2: 'run' }],
          ], 'Una persona: verbo con -s; varias: sin -s. La forma en -ing no va sola.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['My neighbour', 'grow', 'grows', 'tomatoes.'], ['The girls', 'dance', 'dances', 'well.']],
            'Cuenta quién hace la acción en cada línea.', '«My neighbour grows» y «The girls dance».', [0, 3, 4, 7])],
      ],
      'Do y does': [
        ['Paso a paso: preguntar con do y does',
          mira('Para preguntar, una palabra **de ayuda** va al comienzo: **do** o **does**.', [['Do', 'your friends', 'play', 'chess?'], ['Does', 'Mr. Silva', 'play', 'chess?'], ['When', 'does', 'she', 'study?']], [
            ['«Do» y «does» no se traducen: avisan que viene una pregunta.', [0, 4]],
            ['«Friends» son varios: «Do your friends play chess?», ¿juegan ajedrez?', [0, 1, 2, 3]],
            ['El señor Silva es uno solo: se usa «Does».', [4, 5]],
            ['Con «does», el verbo se queda sin -s: «play».', [6]],
            ['Si hay «when», cuándo, esa palabra va antes de «does».', [8, 9]],
          ], 'Do para I, you y varios; does para uno. El verbo principal queda sin -s.'),
          toca('Toca las preguntas **bien hechas**.', [0, 3], ['Does your cat sleep a lot?', 'Do your father cook?', 'Does you swim?', 'Do they live here?'],
            'Mira el sujeto de cada una y decide cuál palabra le toca.', 'El gato es uno: «Does». «They» son varios: «Do».')],
        ['Paso a paso: negar con don\'t y doesn\'t',
          mira('Para negar se pone **don\'t** o **doesn\'t** antes del verbo, que queda sin cambios.', [['do not', '=', "don't"], ['does not', '=', "doesn't"], ['I', "don't", 'drive.'], ['Lina', "doesn't", 'cook.'], "Lina isn't cook."], [
            ['«Don\'t» es «do not» pegado y suena «dóunt».', [2, 0]],
            ['«Doesn\'t» es «does not» junto y suena «dásent».', [5, 3]],
            ['«I don\'t drive»: yo no manejo. Con «I» va «don\'t».', [6, 7, 8]],
            ['«Lina doesn\'t cook»: Lina no cocina. Es una persona: «doesn\'t».', [9, 10, 11]],
            ["Aquí no sirve «isn't»: «Lina isn't cook» está mal dicho.", [12], undefined, [12]],
            ['Después de «don\'t» y «doesn\'t», el verbo nunca lleva -s.', [8, 11]],
          ], "Don't con I, you, we y they; doesn't con he, she, it; el verbo queda sin -s."),
          margen('Completa cada oración: pon al margen lo que falta.', ['Do', 'Does', "don't", "doesn't"], [1, 2, 0, 3],
            ['___ your teacher walk to school?', 'We ___ like noise (ruido).', '___ the shops open early?', 'The cat ___ eat bread.'],
            'Dos preguntan y dos niegan. En cada una cuenta el sujeto.', "El maestro pide «Does»; «we», «don't»; las tiendas, «Do», y el gato, «doesn't».")],
        ['Paso a paso: pregunta y respuesta corta',
          mira('Convirtamos una **afirmación** en **pregunta** y contestemos en corto.', [['Paola', 'sells', 'cheese.'], ['Does', 'Paola', 'sell', 'cheese?'], ['Yes,', 'she', 'does.'], ['No,', 'she', "doesn't."], ['Yes,', 'they', 'do.']], [
            ['«Paola sells cheese», Paola vende queso, es una afirmación: cuenta algo.', [0, 1, 2]],
            ['Para preguntar, «Does» va adelante y «sells» pierde la -s.', [3, 5]],
            ['«Does Paola sell cheese?» quiere decir: ¿Paola vende queso?', [3, 4, 5, 6]],
            ['Respuesta corta con sí: «Yes, she does», sin repetir «sell».', [7, 8, 9]],
            ['Respuesta corta con no: «No, she doesn\'t».', [10, 11, 12]],
            ['Para varios se usa «do»: «Yes, they do».', [13, 14, 15]],
          ], "Pregunta: Does + sujeto + verbo sin -s. Respuesta: Yes, she does / No, she doesn't."),
          toca('Toca la respuesta corta de «Does your brother cook?», si él **no** cocina.', [2], ["No, he isn't.", "No, he don't.", "No, he doesn't.", 'No, he does.'],
            'La respuesta repite la palabra que ayuda en la pregunta.', "«Does» se contesta con «doesn't» cuando la respuesta es no.")],
      ],
      'Siempre, a veces, nunca': [
        ['Paso a paso: contar los días',
          mDib(semana, 'Para elegir la palabra de **frecuencia**, cuenta cuántos días de la semana pasa algo.', { n: 0, w: '' }, [
            ['Los días van de «Mon», lunes, a «Sun», domingo; Lina come fruta los siete: «always».', { n: 7, w: 'always' }],
            ['Cinco de siete días es casi siempre: «usually».', { n: 5, w: 'usually' }],
            ['Un solo día es a veces: «sometimes».', { n: 1, w: 'sometimes' }],
            ['Ningún día marcado es «never», nunca.', { n: 0, w: 'never' }],
            ['Tres días no es casi siempre: sigue siendo «sometimes».', { n: 3, w: 'sometimes' }],
            ['Seis de siete son casi todos: otra vez «usually».', { n: 6, w: 'usually' }],
          ], 'Todos los días: always; casi todos: usually; unos pocos: sometimes; ninguno: never.', 150),
          xpHaz('dibujo', 'Mueve el control hasta que la semana muestre **sometimes**.', { dib: semana, v: { n: 0, w: '' }, cumple: v => v.n >= 1 && v.n <= 3, sol: { n: 3 },
            manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'días con fruta' }], alto: 206, pista: 'Esa palabra habla de unas pocas veces: ni ninguna ni casi todas.' },
            '«Sometimes» es a veces: unos pocos días de la semana.')],
        ['Paso a paso: never ya niega',
          mira('**Never** ya quiere decir «nunca»: la oración niega sin usar **don\'t** ni **doesn\'t**.', ['Iván lives far from school.', 'He never walks there.', 'He goes by bike.', "He doesn't never walk.", ['by car', 'by bike', 'on foot']], [
            ['«Far from» es lejos de: Iván vive lejos del colegio.', [0]],
            ['«He never walks there»: nunca va caminando. «There» es allá.', [1]],
            ['«By bike» es en bicicleta: así sí va.', [2, 5]],
            ['«By car» es en carro y «on foot», a pie.', [4, 6]],
            ['No juntes dos negaciones: «doesn\'t never» está mal.', [3], undefined, [3]],
            ['Si preguntan cómo no va, busca «never» junto al transporte.', [1]],
          ], 'Never niega por sí solo. By car en carro, by bike en bicicleta, on foot a pie.'),
          toca('Toca la oración que dice que Sara **no** va en bus.', [1], ['Her brother goes by bus.', 'Sara never takes the bus.', 'The bus stop is near.'],
            'Busca la que habla de Sara y niega.', '«Never takes the bus» dice que nunca toma el bus.')],
      ],
      'Más difícil: preguntas con wh': [
        ['Paso a paso: deducir con horarios',
          mira('Juntando **horas** puedes saber cosas que nadie escribió. Eso es deducir.', [['Mrs. Ruiz is a nurse.', 'She works from 10 p.m. to 6 a.m.', 'She sleeps in the morning.'], 'Mrs. Ruiz sleeps in the morning.', 'She is at work at midnight.', 'She loves her job.'], [
            ['El texto: es enfermera, trabaja de 10 de la noche a 6 y duerme de mañana.', [0, 1, 2]],
            ['La primera frase está escrita casi igual: el texto lo dice.', [3, 2], { 1: 'it says so' }],
            ['«At midnight», a medianoche, trabaja: eso no está escrito así.', [4]],
            ['Pero la medianoche cae entre las 10 y las 6: se deduce.', [4, 1], { 2: 'you can deduce it' }],
            ['«She loves her job», le encanta su trabajo: nadie lo cuenta.', [5], { 3: 'it does not say' }],
            ['Ser enfermera no dice si le gusta: no aparece.', [0, 5]],
          ], 'Con las horas se deduce dónde está alguien; de gustos que nadie cuenta no se sabe nada.'),
          margen('«Felipe has classes from 7 to 12. Then he helps in his parents\' shop.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [2, 1, 0],
            ['The shop sells shoes.', 'Felipe is in class at nine.', 'He helps in the shop.'], 'Compara cada frase con el texto y con sus horas.',
            'Ayudar en la tienda está escrito; estar en clase a las nueve se deduce; de zapatos no se habla.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del presente. Se tacha lo malo y queda lo bueno.', [['He walk home.', 'He walks home.'], ['Does she walks?', 'Does she walk?'], ["She don't know.", "She doesn't know."], ['I go never.', 'I never go.'], ['Do he swim?', 'Does he swim?']], [
            ['Con «he» no olvides la -s: «He walks home».', [1], undefined, [0]],
            ['Tras «Does», el verbo va sin -s: «Does she walk?».', [3], undefined, [2]],
            ['Con «she» se niega con «doesn\'t», no con «don\'t».', [5], undefined, [4]],
            ['«Never» va antes del verbo: «I never go».', [7], undefined, [6]],
            ['Un solo hombre pregunta con «Does», no con «Do».', [9], undefined, [8]],
          ], 'He y she piden -s o does; después de does no hay -s; never va antes del verbo.'),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['My cat sleep all day.', 'My cat sleeps all day.', "They don't smoke.", "He don't smoke."],
            'En cada una mira el sujeto y la forma que lo sigue.', 'Un gato lleva -s y «they» se niega con «don\'t».')],
      ],
    },
    practica: {
      'Paso a paso: ¿con -s o sin -s?': ['genero-o-cita'],
      'Paso a paso: poner el verbo': ['pon-verbo'],
      'Paso a paso: negar con don\'t y doesn\'t': ['llena-hueco'],
      'Paso a paso: pregunta y respuesta corta': ['cambia-tipo'],
      'Paso a paso: contar los días': ['frecuencia'],
      'Paso a paso: never ya niega': ['subraya-rasgo'],
      'Paso a paso: deducir con horarios': ['dice-deduce'],
    },
    cierre: 'Sujeto y verbo, la -s, do y does para preguntar y negar, la frecuencia y cómo deducir con horas.',
  });

  // ============================================================================================================ 2 · Right now
  xpDetalla('icf-en-verbos-2', {
    antes: [
      ['Desde cero: siempre o en este momento',
        mira('Empecemos desde cero. Hay cosas que haces **siempre** y cosas que pasan **en este momento**.', [['every day', 'on Sundays', 'usually'], ['now', 'right now', 'today'], 'I drink coffee every day.', 'I am drinking coffee now.'], [
          ['«Every day» es todos los días y «on Sundays», los domingos.', [0, 1]],
          ['«Usually» es casi siempre: habla de lo que se repite.', [2]],
          ['«Now» es ahora, «right now», ahora mismo, y «today», hoy.', [3, 4, 5]],
          ['«I drink coffee every day»: tomo café todos los días. Es costumbre.', [6]],
          ['«I am drinking coffee now»: estoy tomando café. Pasa ya.', [7]],
          ['En español también cambia: «tomo» no es lo mismo que «estoy tomando».', [6, 7]],
        ], 'Costumbre: I drink. En este momento: I am drinking. Las palabras de tiempo avisan cuál es.'),
        margen('Pon si cada oración habla de **costumbre** o de **ahora**.', ['costumbre', 'ahora'], [1, 0],
          ['I am washing my hands.', 'We play on Fridays.'], 'Busca la forma del verbo y la palabra de tiempo.',
          '«Am washing» pasa ahora; «on Fridays» es costumbre.')],
      ['Desde cero: am, is y are otra vez',
        mira('Para lo de ahora se usa primero el verbo **to be**, que ya conoces: am, is, are.', [['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are'], ['My brother and I', '= we', 'are'], ['not', "isn't", "aren't"]], [
          ['«I» solo puede ir con «am».', [0, 1]],
          ['«He», «she» e «it», y cualquier persona sola, van con «is».', [2, 3]],
          ['«You», «we», «they» y todos los plurales van con «are».', [4, 5]],
          ['«My brother and I» es mi hermano y yo, nosotros: lleva «are».', [6, 7, 8]],
          ['Para negar se suma «not»: las formas cortas son «isn\'t» y «aren\'t».', [9, 10, 11]],
        ], "I am; he, she, it is; you, we, they are. Con not: I am not, isn't y aren't."),
        toca('Toca las oraciones con la forma de **to be** bien puesta.', [0, 2], ['The babies are tired.', 'My sister are here.', 'I am in the kitchen.', 'We is late.'],
          'Cuenta el sujeto de cada una antes de decidir.', 'Varios bebés: «are». «I»: «am».')],
      ['Desde cero: las acciones de la casa',
        mira('Estas son **acciones** de un día en casa. Te harán falta para entender los textos.', [['paint', 'wear', 'sing'], ['fix', 'give', 'whistle'], ['cut', 'look for', 'watch'], ['write', 'take care of', 'send'], ['help', 'finish', 'shine']], [
          ['«Paint» es pintar, «wear», llevar puesto, y «sing», cantar.', [0, 1, 2]],
          ['«Fix» es arreglar, «give», dar, y «whistle», silbar.', [3, 4, 5]],
          ['«Cut» es cortar, «look for», buscar, y «watch», mirar.', [6, 7, 8]],
          ['«Write» es escribir y «take care of», cuidar.', [9, 10]],
          ['«Send» es enviar y «help», ayudar.', [11, 12]],
          ['«Finish» es terminar y «shine», brillar, como el sol.', [13, 14]],
        ], 'paint es pintar, fix arreglar, cut cortar, look for buscar, take care of cuidar, send enviar.'),
        mira('Y las **cosas** de un sábado en casa.', [['kitchen', 'bicycle', 'tools'], ['neighbour', 'lemon', 'lemonade'], ['sugar', 'cartoons', 'floor'], ['busy', 'hot', 'sticky'], ['asleep', 'outside', 'before lunch']], [
          ['«Kitchen» es cocina, «bicycle», bicicleta, y «tools», herramientas.', [0, 1, 2]],
          ['«Neighbour» es vecino, «lemon», limón, y «lemonade», limonada.', [3, 4, 5]],
          ['«Sugar» es azúcar, «cartoons», dibujos animados, y «floor», piso.', [6, 7, 8]],
          ['«Busy» es ocupado, «hot», caliente o con calor, y «sticky», pegajoso.', [9, 10, 11]],
          ['«Asleep» es dormido y «outside», afuera.', [12, 13]],
          ['«Before lunch» es antes del almuerzo.', [14]],
        ], 'tools herramientas, sugar azúcar, cartoons dibujos, busy ocupado, asleep dormido, outside afuera.'),
        margen('Pon al margen qué quiere decir cada oración.', ['Busco mis llaves.', 'Cuido a mi gato.', 'Pintan la puerta.'], [0, 2, 1],
          ['I look for my keys.', 'They paint the door.', 'I take care of my cat.'], 'Busca el verbo de cada oración y recuerda su sentido.',
          '«Look for» es buscar, «paint» pintar y «take care of» cuidar.')],
    ],
    luego: {
      'Desde cero: lo que pasa ahora': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar el hueco antes de un verbo en **-ing**: halla el sujeto y cuéntalo.', [['I', '___', 'opening the window.'], ['The baby', '___', 'crying.'], ['Felipe and Nico', '___', 'dancing.'], ['do', 'be']], [
            ['«I am opening the window»: estoy abriendo la ventana. Con «I», «am».', [0, 1, 2], { 0: 'am' }],
            ['«The baby», el bebé, es uno: está llorando, «crying», y lleva «is».', [3, 4, 5], { 1: 'is' }],
            ['«Felipe and Nico» son dos y están bailando, «dancing»: va «are».', [6, 7, 8], { 2: 'are' }],
            ['«Do» no sirve aquí: ayuda en las costumbres, no con -ing.', [9], undefined, [9]],
            ['«Be» es solo el nombre del verbo: tampoco va así en la oración.', [10], undefined, [10]],
          ], 'I va con am; una persona o cosa, con is; varias, con are. Después, el verbo con -ing.'),
          margen('Pon la forma que va en cada línea.', ['am', 'is', 'are'], [2, 1, 0],
            ['My grandparents ___ resting.', 'The radio ___ playing.', 'I ___ studying.'], 'Cuenta cuántos son en cada línea.',
            'Los abuelos van con «are», la radio con «is» e «I» con «am».')],
      ],
      'La terminación -ing': [
        ['Paso a paso: armar el verbo con -ing',
          mira('Después de **am**, **is** o **are**, el verbo se pone con **-ing**: ni solo ni con -s.', [['Mónica is', 'read', 'reads', 'reading', 'a letter.'], ['open', 'opening'], ['run', 'running'], ['drive', 'driving']], [
            ['«Mónica is…»: después de «is» hay que escoger entre tres formas.', [0, 1, 2, 3]],
            ['«Read» solo no cabe: «is read» no dice que está leyendo.', [1], undefined, [1]],
            ['«Reads», con -s, es de costumbre: tampoco cabe tras «is».', [2], undefined, [2]],
            ['«Reading» sí: Mónica está leyendo una carta, «a letter».', [3, 4]],
            ['Lo normal es sumar -ing: «opening», abriendo.', [5, 6]],
            ['«Run» dobla la «n»: «running». «Drive» pierde la «e»: «driving».', [7, 8, 9, 10]],
          ], 'Am, is, are + verbo con -ing; a veces se dobla la última letra o se quita la e.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['Dad is', 'wash', 'washing', 'the car.'], ['We are', 'swimming', 'swims', 'now.']],
            'Mira lo que está antes del hueco: is o are.', '«Dad is washing» y «We are swimming».', [0, 3, 4, 7])],
      ],
      'Negar y preguntar': [
        ['Paso a paso: negar lo de ahora',
          mira('Para decir que algo **no** está pasando se pone **not** después de am, is o are.', [['She', 'is', 'not', 'studying.'], ['She', "isn't", 'studying.'], ['They', "aren't", 'resting.'], ['I am not', 'joking.']], [
            ['«She is not studying»: ella no está estudiando.', [0, 1, 2, 3]],
            ['La forma corta es «isn\'t», que junta «is not».', [5]],
            ['Para varios es «aren\'t», que suena «arnt»: no están descansando.', [7, 8, 9]],
            ['Con «I» se dice «I am not joking»: no estoy bromeando.', [10, 11]],
            ['El verbo sigue con -ing: el «not» no lo cambia.', [3, 6, 9]],
          ], "Is not o isn't, are not o aren't, y am not; el verbo sigue con -ing."),
          margen('Pon cómo se niega cada una.', ["isn't", "aren't", 'am not'], [1, 2, 0],
            ['The girls ___ shouting.', 'I ___ crying.', 'The phone ___ ringing.'], 'Cuenta el sujeto de cada línea.',
            'Las niñas: «aren\'t». «I»: «am not». El celular: «isn\'t».')],
        ['Paso a paso: preguntar y contestar',
          mira('En la pregunta, **am, is o are** pasa al comienzo. La respuesta corta repite esa palabra.', [['Sara', 'is', 'baking.'], ['Is', 'Sara', 'baking?'], ['Yes,', 'she is.'], ['No,', "she isn't."], ['Are they studying?', "No, they aren't."], ['does', "doesn't"]], [
            ['«Sara is baking» quiere decir: Sara está horneando.', [0, 1, 2]],
            ['«Is» pasa al comienzo: «Is Sara baking?», ¿Sara está horneando?', [3, 4, 5]],
            ['Si es verdad: «Yes, she is», completa, sin juntar.', [6, 7]],
            ['Si no: «No, she isn\'t». Se usa la misma palabra de la pregunta.', [8, 9]],
            ['Con varios: «Are they studying?», «No, they aren\'t».', [10, 11]],
            ['A una pregunta con «is» no se responde con «does» ni «doesn\'t».', [12, 13], undefined, [12, 13]],
          ], "Pregunta: Is o Are + sujeto + verbo en -ing. Respuesta: Yes, she is / No, she isn't."),
          toca('Toca la respuesta correcta a «Are your cousins dancing?», si **sí** están bailando.', [1], ['Yes, they do.', 'Yes, they are.', 'Yes, they is.', "No, they aren't."],
            'Mira con qué palabra empieza la pregunta.', 'Se pregunta con «Are» y se contesta «Yes, they are».')],
      ],
      'Ahora o siempre': [
        ['Paso a paso: la línea del tiempo',
          mDib(L2, 'Toda oración cabe en un punto de esta línea. Mira la **forma del verbo**.', { i: 0, p: -1 }, [
            ['La línea tiene tres puntos: «in the past», «usually» y «right now».', { i: 0, p: -1 }],
            ['«In the past» es en el pasado: «cooked», cocinó, ya pasó.', { i: 0, p: 0 }],
            ['«Usually» es lo de siempre: «cooks on Mondays» es costumbre.', { i: 1, p: 1 }],
            ['«Right now» es ahora mismo: «is cooking» tiene «is» y -ing.', { i: 2, p: 2 }],
            ['«Every afternoon», todas las tardes, se repite: es costumbre.', { i: 3, p: 1 }],
            ['«At the moment» es en este momento: va en «right now».', { i: 4, p: 2 }],
          ], 'Verbo en -ed: pasado. Presente simple: usually. Am, is o are con -ing: right now.', 160),
          marca(L2, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 1, 224, 'Mira si el verbo tiene -ing, -ed o solo una -s, y la palabra de tiempo.',
            '«Washes … on Fridays» es costumbre: va en «usually».')],
        ['Paso a paso: ¿ahora o costumbre?',
          mira('Para separarlas, mira **la forma** del verbo antes que la palabra de tiempo.', [['ahora mismo', 'costumbre'], 'Nico is skating.', 'Nico skates.', 'I am resting.', 'We rest on Sundays.'], [
            ['Hay dos cajas: la de «ahora mismo» y la de la costumbre.', [0, 1]],
            ['«Is skating» tiene «is» y -ing: está patinando ahora.', [2], { 1: 'ahora' }],
            ['«Skates», solo con -s, cuenta lo que hace en general.', [3], { 2: 'costumbre' }],
            ['«I am resting»: estoy descansando. Es de ahora.', [4], { 3: 'ahora' }],
            ['«We rest on Sundays»: descansamos los domingos. Es costumbre.', [5], { 4: 'costumbre' }],
            ['La -s sola no significa ahora: sin «is» delante, es costumbre.', [3]],
          ], 'Am, is o are con -ing: ahora. Verbo solo o con -s: costumbre.'),
          toca('Toca lo que pasa **ahora mismo**.', [0, 2], ['Lina is brushing her hair.', 'Lina brushes her teeth.', 'The dogs are barking.', 'The dogs bark at night.'],
            'Busca la pareja de to be con un verbo terminado en -ing.', '«Is brushing» y «are barking» pasan ahora.')],
        ['Paso a paso: de quién habla cada párrafo',
          mira('En un mensaje, cada párrafo suele hablar de **alguien**. Su comienzo dice de quién.', ['Hello, Nico! Today is our school party.', 'My teacher is hanging balloons.', 'My friend Iván is playing the drums.', 'And me? I am taking photos.', ['greeting', 'plan', 'me']], [
            ['«Hello» es hola: el párrafo trae el saludo, «greeting», y el «plan».', [0, 4, 5], { 0: 'saludo y plan' }],
            ['«My teacher» es mi profesor, que cuelga globos, «balloons».', [1], { 1: 'profesor' }],
            ['Aquí manda «my friend Iván»: toca la batería, «the drums».', [2], { 2: 'Iván' }],
            ['«And me?» es ¿y yo?: el párrafo es de quien escribe.', [3, 6], { 3: 'quien escribe' }],
            ['No inventes: si nadie habla de deportes, ningún párrafo trata de eso.', [0, 1, 2, 3]],
          ], 'Busca en cada párrafo la persona. El primero suele saludar y «And me?» habla de quien escribe.'),
          margen('Pon de qué habla cada párrafo.', ['lo que hace el abuelo', 'el saludo y el plan', 'lo que hace quien escribe'], [2, 0, 1],
            ['And I am cleaning my room.', 'My grandfather is watering the plants.', 'Hi, Sara! We are very busy today.'], 'Mira cómo empieza cada uno: yo, otra persona o un saludo.',
            '«I»: quien escribe. «Grandfather»: el abuelo. «Hi»: saludo y plan.')],
        ['Paso a paso: desmentir una frase',
          mira('Una frase falsa cambia **quién**, **qué** o **cuándo**. Busca la oración que dice la verdad.', [['Valentina is sweeping.', 'Her brother is drying the plates.', 'They usually listen to music.'], 'Her brother is sweeping.', 'They never listen to music.'], [
            ['El texto: Valentina barre, su hermano seca platos y suelen oír música.', [0, 1, 2]],
            ['Primera frase falsa: dice que su hermano barre, «sweeping».', [3]],
            ['Cambió el quién: la que barre es Valentina. Esa oración la desmiente.', [0, 3], undefined, [3]],
            ['«Drying the plates», secar los platos: eso es lo que hace el hermano.', [1]],
            ['Segunda frase falsa: dice que nunca oyen música, «never».', [4]],
            ['«Usually listen» es que casi siempre oyen: lo contrario de «never».', [2, 4], undefined, [4]],
          ], 'Compara quién, qué y cuándo: la oración que dice otra cosa es la que desmiente.'),
          toca('Es falso que «Mateo is making the bed». Toca la oración que lo desmiente.', [0], ['Mateo is washing the windows.', 'His mum is happy.', 'The bed is new.'],
            'Busca la que dice qué está haciendo Mateo.', 'Está lavando ventanas, así que no está tendiendo la cama.')],
      ],
      'Más difícil: verbos que cambian': [
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['She singing.', 'She is singing.'], ['I am work.', 'I am working.'], ['They is eating.', 'They are eating.'], ['Do you coming?', 'Are you coming?'], ['I am like it.', 'I like it.']], [
            ['Falta «is»: sin él, «singing» no arma la oración.', [1], undefined, [0]],
            ['Con «am», el verbo lleva -ing: «I am working».', [3], undefined, [2]],
            ['Varios van con «are»: «They are eating».', [5], undefined, [4]],
            ['La pregunta con -ing empieza con «Are», no con «Do».', [7], undefined, [6]],
            ['«Like», gustar, no lleva «am»: se dice «I like it».', [9], undefined, [8]],
          ], 'Lo de ahora lleva am, is o are con -ing; gustar se dice en presente simple.'),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['He is playing.', 'We are play.', "She isn't sleeping.", 'Is they running?'],
            'Revisa que estén las dos piezas y que to be concuerde.', "«He is playing» y «She isn't sleeping» tienen todo.")],
      ],
    },
    practica: {
      'Paso a paso: elegir am, is o are': ['llena-hueco'],
      'Paso a paso: armar el verbo con -ing': ['pon-verbo'],
      'Paso a paso: preguntar y contestar': ['cambia-tipo'],
      'Paso a paso: la línea del tiempo': ['linea-tiempo'],
      'Paso a paso: ¿ahora o costumbre?': ['genero-o-cita'],
      'Paso a paso: de quién habla cada párrafo': ['mapa-margen'],
      'Paso a paso: desmentir una frase': ['descarta-prueba'],
    },
    cierre: 'Am, is, are con -ing; negar, preguntar, distinguir ahora de costumbre y comprobar en un texto.',
  });

  // ============================================================================================================ 3 · Yesterday
  xpDetalla('icf-en-verbos-3', {
    antes: [
      ['Desde cero: ayer, hoy y mañana',
        mira('Empecemos desde cero: el **pasado** es lo que ya terminó. Hay palabras que lo anuncian.', [['yesterday', 'today', 'tomorrow'], ['last night', 'last week', 'last weekend'], ['two days ago', 'a year ago'], ['on Friday night', 'in the evening']], [
          ['«Yesterday» es ayer, «today», hoy, y «tomorrow», mañana.', [0, 1, 2]],
          ['«Last night» es anoche y «last week», la semana pasada.', [3, 4]],
          ['«Weekend» es fin de semana: «last weekend», el fin de semana pasado.', [5]],
          ['«Ago» quiere decir hace: «two days ago», hace dos días.', [6]],
          ['«A year ago» es hace un año.', [7]],
          ['«On Friday night» es el viernes en la noche; «in the evening», al anochecer.', [8, 9]],
        ], 'yesterday ayer, last pasado, ago hace: con ellas la oración habla de algo que ya terminó.'),
        toca('Toca las frases que hablan del **pasado**.', [1, 3], ['next Monday', 'three weeks ago', 'at this moment', 'last month'],
          'Una apunta a lo que viene y otra a este instante: descártalas.', '«Ago» y «last» miran hacia atrás.')],
      ['Desde cero: un paseo al campo',
        mira('Un viaje al **campo** usa estas palabras. Con ellas entenderás las historias.', [['farm', 'grandparents', 'cousins'], ['cow', 'milk', 'river'], ['tree', 'mango', 'banana', 'cheese'], ['weather', 'sunny', 'fresh'], ['warm', 'cold'], ['story', 'funny', 'scary', 'boring']], [
          ['«Farm» es finca, «grandparents», abuelos, y «cousins», primos.', [0, 1, 2]],
          ['«Cow» es vaca, «milk», leche u ordeñar, y «river», río.', [3, 4, 5]],
          ['«Tree» es árbol; «mango», «banana» y «cheese» son cosas de comer.', [6, 7, 8, 9]],
          ['«Weather» es el clima: «sunny», soleado, y «fresh», fresco.', [10, 11, 12]],
          ['«Warm» es tibio y «cold», frío.', [13, 14]],
          ['«Story» es cuento; «funny», divertido; «scary», que asusta; «boring», aburrido.', [15, 16, 17, 18]],
        ], 'farm finca, cow vaca, river río, weather clima, warm tibio, scary que asusta, boring aburrido.'),
        mira('Y los **verbos** del paseo, primero en su forma normal.', [['arrive', 'show', 'walk'], ['swim', 'drink', 'eat'], ['lose', 'find', 'look for'], ['cook', 'tell', 'give'], ['laugh', 'leave', 'think']], [
          ['«Arrive» es llegar, «show», mostrar, y «walk», caminar.', [0, 1, 2]],
          ['«Swim» es nadar, «drink», beber, y «eat», comer.', [3, 4, 5]],
          ['«Lose» es perder, «find», encontrar, y «look for», buscar.', [6, 7, 8]],
          ['«Cook» es cocinar, «tell», contar, y «give», dar.', [9, 10, 11]],
          ['«Laugh» es reírse, «leave», irse, y «think», pensar.', [12, 13, 14]],
        ], 'Primero los verbos en su forma normal; en el pasado algunos cambiarán.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['contar un cuento', 'perder las llaves', 'mostrar la finca'], [2, 0, 1],
          ['show the farm', 'tell a story', 'lose the keys'], 'Empieza por el verbo de cada grupo.', '«Show» es mostrar, «tell» contar y «lose» perder.')],
    ],
    luego: {
      'Desde cero: ayer': [
        ['Paso a paso: was y were',
          mira('Para decir **cómo estaba** algo en el pasado se usa **was** o **were**. Cuenta el sujeto.', [['I', 'was', 'at the river.'], ['The soup', 'was', 'hot.'], ['The boys', 'were', 'tired.'], ['You', 'were', 'late.'], ['am, is → was', 'are → were']], [
            ['«I was at the river» quiere decir: yo estaba en el río.', [0, 1, 2]],
            ['La sopa es una sola: «The soup was hot», estaba caliente.', [3, 4, 5]],
            ['Los niños son varios: «The boys were tired», estaban cansados.', [6, 7, 8]],
            ['«You» siempre va con «were», aunque sea una sola persona.', [9, 10, 11]],
            ['Truco: si hoy dirías «am» o «is», en el pasado es «was».', [12]],
            ['Y si hoy dirías «are», en el pasado es «were».', [13]],
          ], 'Was con I, he, she, it y una cosa; were con you, we, they y los plurales.'),
          margen('Pon «was» o «were» según va cada oración.', ['was', 'were'], [1, 0],
            ['The streets ___ wet.', 'My grandfather ___ happy.'], 'Cuenta cuántos hay en cada línea.', 'Las calles son varias: «were». El abuelo es uno: «was».')],
        ["Paso a paso: wasn't y weren't",
          mira('Para negar el pasado de **to be** se le pega **not**: wasn\'t y weren\'t.', [['was not', "wasn't"], ['were not', "weren't"], ['The coffee', "wasn't", 'sweet.'], ['The dogs', "weren't", 'inside.'], 'is'], [
            ['«Wasn\'t» junta «was not» y suena «uósent».', [1, 0]],
            ['«Weren\'t» junta «were not» y suena «uernt».', [3, 2]],
            ['«The coffee wasn\'t sweet»: el café no estaba dulce.', [4, 5, 6]],
            ['«The dogs weren\'t inside»: los perros no estaban adentro.', [7, 8, 9]],
            ['«Is» es de hoy: en una historia del pasado no sirve.', [10], undefined, [10]],
            ['Mira primero si la frase dice que sí o que no, y luego cuenta.', [1, 3]],
          ], "Sí y uno: was. Sí y varios: were. No y uno: wasn't. No y varios: weren't."),
          margen('Completa cada oración. Entre paréntesis dice si es sí o no.', ['was', 'were', "wasn't", "weren't"], [2, 1, 3, 0],
            ['The film ___ short. (no)', 'My parents ___ at home. (sí)', 'The cakes ___ cheap. (no)', 'The room ___ clean. (sí)'],
            'Primero mira el sí o el no; después cuenta el sujeto.', "Película: «wasn't». Papás: «were». Tortas: «weren't». Cuarto: «was».")],
      ],
      'El pasado con -ed': [
        ['Paso a paso: escribir y oír -ed',
          mira('La **-ed** sigue pequeñas reglas al escribirse, y casi siempre suena como una «t» o una «d».', [['help', 'helped'], ['live', 'lived'], ['try', 'tried'], ['stop', 'stopped'], ['want', 'wanted']], [
            ['Lo normal: «help» se vuelve «helped», ayudó. Suena «jelpt».', [0, 1]],
            ['Si termina en «e», solo se agrega una «d»: «lived», vivió.', [2, 3]],
            ['Consonante y «y»: queda «ied», como en «tried», intentó.', [4, 5]],
            ['Consonante, vocal y consonante: se dobla: «stopped», paró.', [6, 7]],
            ['Tras «t» o «d» suena una sílaba más: «wanted» es «uónted».', [8, 9]],
          ], 'helped, lived, tried, stopped, wanted: la escritura cambia según el final del verbo.'),
          margen('Pon al margen el pasado de cada verbo.', ['carried', 'smiled', 'planned', 'needed'], [2, 3, 0, 1],
            ['plan (planear)', 'need (necesitar)', 'carry (cargar)', 'smile (sonreír)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Planned» dobla, «needed» suma ed, «carried» cambia la y y «smiled» suma d.')],
        ['Paso a paso: poner el pasado',
          mira('Si la frase habla de **ayer**, el verbo va en pasado: ni solo, ni con -s, ni con -ing.', [['Yesterday', 'Mateo', 'play', 'plays', 'played', 'tennis.'], ['Last night', 'we', 'watched', 'a film.']], [
            ['«Yesterday» manda: lo que viene ya pasó.', [0]],
            ['«Play» es la forma normal: no dice que ya pasó. Se descarta.', [2], undefined, [2]],
            ['«Plays», con -s, es de costumbre: tampoco sirve.', [3], undefined, [3]],
            ['«Played», con -ed, es jugó: esa es.', [4, 5]],
            ['«Last night» es anoche: «we watched a film», vimos una película.', [6, 7, 8, 9]],
            ['El pasado no cambia: Mateo, yo o ellos usan la misma forma.', [4, 8]],
          ], 'Con yesterday o last, el verbo va en pasado, igual para todas las personas.'),
          toca('Toca la forma que falta en cada línea.', [2, 6], [['Last Monday I', 'clean', 'cleaned', 'my room.'], ['Two days ago Sara', 'opens', 'opened', 'a shop.']],
            'Las dos frases ya pasaron: mira la terminación.', '«I cleaned» y «Sara opened».', [0, 3, 4, 7])],
      ],
      'Los irregulares': [
        ['Paso a paso: más irregulares',
          mira('Los **irregulares** no suman -ed: cambian. Aprende estas parejas de presente y pasado.', [['get up', 'got up'], ['drink', 'drank'], ['swim', 'swam'], ['lose', 'lost'], ['tell', 'told'], ['give', 'gave'], ['find', 'found']], [
            ['El pasado de «get up», levantarse, es «got up».', [0, 1]],
            ['El pasado de «drink», beber, es «drank», y el de «swim», nadar, «swam».', [2, 3, 4, 5]],
            ['«Lose», perder, pasa a «lost»; «tell», contar, a «told».', [6, 7, 8, 9]],
            ['«Give», dar, pasa a «gave»; «find», encontrar, a «found».', [10, 11, 12, 13]],
            ['Fíjate: ninguno de estos pasados termina en -ed.', [1, 3, 5, 7, 9, 11, 13]],
            ['Se aprenden de memoria, de a pocos y en voz alta.', [0, 1]],
          ], 'got up, drank, swam, lost, told, gave y found: pasados propios, sin -ed.'),
          margen('Cada oración ya pasó. Pon la palabra que la completa.', ['drank', 'told', 'found', 'gave'], [2, 1, 3, 0],
            ['I ___ my keys under the bed.', 'Last night Dad ___ us a story.', 'She ___ me a present (regalo) on Monday.', 'We ___ cold water after the match.'],
            'Piensa qué se hace con las llaves, un cuento, un regalo y el agua.', 'Las llaves piden «found»; el cuento, «told»; el regalo, «gave», y el agua, «drank».')],
        ['Paso a paso: ¿regular o irregular?',
          mira('Para clasificar un pasado, mira **cómo termina** y compáralo con su forma normal.', [['regular', 'irregular'], 'open → opened', 'see → saw', 'jump → jumped', 'buy → bought'], [
            ['«Regular» sigue la regla y suma -ed. «Irregular» cambia a su manera.', [0, 1]],
            ['«Opened» es «open» más -ed: es regular.', [2], { 1: 'regular' }],
            ['«Saw», vio, no suma -ed a «see»: es irregular.', [3], { 2: 'irregular' }],
            ['«Jumped» es saltó: «jump» más -ed, regular.', [4], { 3: 'regular' }],
            ['«Bought», compró, cambia mucho frente a «buy»: es irregular.', [5], { 4: 'irregular' }],
            ['Si termina en -ed, es regular: «lived» y «tried» también lo son.', [2, 4]],
          ], 'Regular: verbo con -ed, -d o -ied. Irregular: cambia de otra forma.'),
          toca('Toca los pasados **irregulares**.', [1, 3], ['called', 'came', 'closed', 'made'],
            'Mira si cada forma termina en -ed: si no, es irregular.', '«Came» (de come) y «made» (de make) no suman -ed.')],
        ['Paso a paso: la línea del tiempo',
          mDib(L3, 'Volvamos a la línea del tiempo, ahora con el **pasado** incluido.', { i: 0, p: -1 }, [
            ['«Rode», montamos, es pasado, y «last Sunday» lo confirma.', { i: 0, p: 0 }],
            ['«We ride horses on Sundays» es lo de cada domingo: «usually».', { i: 1, p: 1 }],
            ['«We are riding» es estamos montando: «right now».', { i: 2, p: 2 }],
            ['Sin palabra de tiempo manda el verbo: «gave», dio, es pasado.', { i: 3, p: 0 }],
            ['«Gives» con «often», a menudo, vuelve a ser costumbre.', { i: 4, p: 1 }],
          ], 'Pasado, con -ed o irregular: in the past. Presente: usually. Am, is o are con -ing: right now.', 160),
          marca(L3, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 0, 224, 'No hay palabra de tiempo: fíjate en la forma del verbo.',
            '«Drank» es el pasado de «drink»: va en «in the past».')],
      ],
      'Did: preguntar y negar': [
        ['Paso a paso: did en una historia',
          mira('En una historia en pasado, **did** pregunta y **didn\'t** niega. El verbo vuelve a su forma normal.', [['Did', 'you', 'swim?'], ['Yes,', 'I did.'], ['No,', "I didn't."], ['We', "didn't", 'find', 'the ball.'], "We didn't found it."], [
            ['«Did you swim?» quiere decir ¿nadaste? «Did» abre la pregunta.', [0, 1, 2]],
            ['La respuesta corta es «Yes, I did» o «No, I didn\'t».', [3, 4, 5, 6]],
            ['«We didn\'t find the ball» es: no encontramos el balón.', [7, 8, 9, 10]],
            ['«Didn\'t» ya marca el pasado: por eso «find» va normal.', [8, 9]],
            ['Poner dos pasados está mal: «didn\'t found» no se dice.', [11], undefined, [11]],
          ], "Did + sujeto + verbo normal para preguntar; didn't + verbo normal para negar."),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['Did they arrive early?', "I didn't ate the cake.", "She didn't call me.", 'Did you saw it?'],
            'Tras did y tras su negación, mira la forma del verbo.', "«Did they arrive» y «She didn't call» dejan el verbo normal.")],
      ],
      'Más difícil: una historia en pasado': [
        ['Paso a paso: ordenar lo que pasó',
          mira('Para ordenar una historia, busca las **palabras de tiempo**: dicen qué fue antes y qué después.', ['In the morning we packed our bags.', 'After breakfast we took the bus.', 'At noon we arrived at the beach.', 'In the evening we ate fish.', 'The next day we came back.'], [
            ['«In the morning»: por la mañana empacamos, «packed».', [0], { 0: '1' }],
            ['«After breakfast», después del desayuno, tomamos el bus.', [1], { 1: '2' }],
            ['«At noon», al mediodía, llegamos a la playa, «the beach».', [2], { 2: '3' }],
            ['«In the evening», al anochecer, comimos pescado.', [3], { 3: '4' }],
            ['«The next day», al día siguiente, regresamos: «came back».', [4], { 4: '5' }],
          ], 'Morning, after breakfast, noon, evening y the next day ordenan la historia.'),
          margen('Pon el orden en que pasó: 1, 2 o 3.', ['1', '2', '3'], [2, 1, 0],
            ['At night they slept.', 'In the afternoon they played.', 'In the morning they got up.'], '«Afternoon» es la tarde y «slept», durmieron: primero la mañana.',
            'Mañana, tarde y noche: 1, 2 y 3.')],
        ['Paso a paso: lo dice o se deduce',
          mira('En una historia hay cosas **escritas**, cosas que **se deducen** y cosas que **no aparecen**.', [['Mateo forgot his lunch at home.', 'A friend gave him half a sandwich.'], 'Mateo forgot his lunch.', 'His friend was kind to him.', 'The sandwich had cheese.'], [
            ['«Forgot» es olvidó y «half», la mitad: así va la historia.', [0, 1]],
            ['Que olvidó su almuerzo está escrito casi igual: «it says so».', [2, 0], { 1: 'it says so' }],
            ['«Kind» es amable. Esa palabra no está en la historia.', [3]],
            ['Pero compartir su comida muestra que fue amable: se deduce.', [1, 3], { 2: 'you can deduce it' }],
            ['Sobre el queso no hay ni una pista: no aparece.', [4], { 3: 'it does not say' }],
          ], 'Escrito: it says so. Mostrado por los hechos: you can deduce it. Sin pista: it does not say.'),
          margen('«Sara got up at four and took the first bus to Tunja.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Sara got up very early.', 'Sara lives near a bakery.', 'She took a bus.'], 'Una está escrita, otra sale de la hora y de otra no hay pista.',
            'Las cuatro de la mañana es muy temprano; de la panadería no se habla; lo del bus está escrito.')],
        ['Paso a paso: todas menos una',
          mira('Cuando dicen **EXCEPT**, busca cada frase en su párrafo. La que no está en ninguno es la respuesta.', ['In the morning we planted corn.', 'Later, a dog followed us.', 'At night we made a fire.', 'There was a dog.', 'Someone planted something.', 'They flew a kite.'], [
            ['Tres párrafos: sembraron maíz, un perro los siguió y hubo fogata.', [0, 1, 2]],
            ['«There was a dog» quiere decir hubo un perro: está en el segundo.', [3, 1], { 3: 'párrafo 2' }],
            ['«Someone planted something», alguien sembró algo: es el primero.', [4, 0], { 4: 'párrafo 1' }],
            ['«They flew a kite» es elevaron una cometa. ¿Algún párrafo habla de eso?', [5]],
            ['Ninguno: esa es la excepción, la que no está.', [5], { 5: 'no está' }],
          ], 'EXCEPT: ata cada frase a su párrafo; la que no tiene dónde ir es la respuesta.'),
          toca('«I rode a bike. Then I drank juice.» Toca lo que **no** pasó.', [2], ['I had something to drink.', 'I rode a bike.', 'I cooked dinner.'],
            'Busca cada frase en la historia.', 'De cocinar la cena no se cuenta nada.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del pasado. Se tacha lo malo y queda lo bueno.', [['I goed home.', 'I went home.'], ['They was late.', 'They were late.'], ['Did she came?', 'Did she come?'], ['He no played.', "He didn't play."], ['Yesterday I walk.', 'Yesterday I walked.']], [
            ['«Go» es irregular: su pasado es «went», no «goed».', [1], undefined, [0]],
            ['Los plurales van con «were»: «They were late».', [3], undefined, [2]],
            ['Tras «Did» va el verbo normal: «Did she come?».', [5], undefined, [4]],
            ['Negar pide «didn\'t», no un «no» delante del verbo.', [7], undefined, [6]],
            ['Con «yesterday», el verbo va en pasado: «walked».', [9], undefined, [8]],
          ], "Irregulares sin -ed, were para varios, did con verbo normal y didn't para negar."),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['She buyed bread.', 'We were hungry.', 'Did you eat?', 'I no saw it.'],
            'Revisa el pasado de cada verbo y cómo se niega.', '«We were hungry» y «Did you eat?» siguen las reglas.')],
      ],
    },
    practica: {
      "Paso a paso: wasn't y weren't": ['llena-hueco'],
      'Paso a paso: poner el pasado': ['pon-verbo'],
      'Paso a paso: ¿regular o irregular?': ['genero-o-cita'],
      'Paso a paso: la línea del tiempo': ['linea-tiempo'],
      'Paso a paso: ordenar lo que pasó': ['pasos-del-proceso'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
      'Paso a paso: todas menos una': ['sella-parrafo'],
    },
    cierre: 'Was y were, -ed e irregulares, did y didn\'t, y cómo ordenar y comprobar una historia.',
  });
}
;
//#archivo js/explora-det-icf-lc-bases.js
// Lecciones muy detalladas del mundo «icf-lc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra se explica antes de usarse, antes de cada ejercicio hay un ejemplo resuelto despacio y los
// «tu turno» se hacen sobre textos cortos propios, distintos de los de los ejercicios.
{
  // «Tu turno» sobre el texto: subrayar (toca), tachar o poner rótulos al margen.
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpDetalla('icf-lc-bases-1', {
    antes: [
      ['Desde cero: texto, oración y párrafo',
        mira('Antes de buscar ideas, tres palabras que vamos a usar todo el tiempo: **texto**, **oración** y **párrafo**.',
          { cab: ['El pan de la esquina', 'Rosa Pérez', 'Cartelera del barrio', 'Marzo'], paras: [['Don Evaristo abre su panadería a las cinco.', 'A esa hora ya huele a pan caliente.'], ['Los niños pasan por allí antes de ir al colegio.', 'Compran un pan y siguen su camino.']] }, [
            ['Un texto es un grupo de palabras escritas que juntas cuentan o explican algo.', { luz: [0, 1, 2, 3] }],
            ['Arriba está el título: el nombre que le ponen al texto.', { luz: ['t'] }],
            ['Una oración dice una idea completa. Empieza con mayúscula y termina en punto.', { luz: [0] }],
            ['Esta es otra oración, la segunda del mismo bloque.', { luz: [1] }],
            ['Un párrafo es un bloque de oraciones. Este es el párrafo 1.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
            ['Debajo empieza otro bloque: el párrafo 2. Se cuentan de arriba abajo.', { luz: [2, 3], nota: { 1: 'párrafo 2' } }],
            ['Leer por partes es esto: un párrafo, una oración, sin afán.', {}],
          ], 'Texto: palabras que dicen algo. Oración: una idea que termina en punto. Párrafo: un bloque de oraciones.'),
        toca('Subraya **todas las oraciones del párrafo 1**.', [['Mi abuela cultiva flores.', 'Las vende los sábados.'], ['Yo la ayudo a cargar los baldes.']], [0, 1],
          'Un párrafo es un bloque. Mira el número 1 y toca cada oración de ese bloque.', 'El párrafo 1 tiene dos oraciones: cada una termina en su propio punto.'),
        toca('Ahora subraya el **título** de este texto.', [['En agosto el viento sopla fuerte.', 'El potrero se llena de cometas.']], ['t'],
          'Eso es una oración del texto o un dato. El título es el nombre, arriba y en letra grande.', 'El título es el nombre del texto: aparece arriba, antes de los párrafos.',
          { cab: ['Una tarde de cometas', 'Luis Cano', 'Revista del colegio', 'Agosto'] })],
    ],
    luego: {
      'Desde cero: de qué habla un texto': [
        ['Paso a paso: el tema en pocas palabras',
          mira('El tema se dice en **pocas palabras**. Hay que darle la medida: ni demasiado grande ni demasiado pequeño.', { paras: [['La tortuga marina sale a la playa de noche.'], ['Cava un hueco en la arena.'], ['Allí deja sus huevos y los tapa.']] }, [
            ['Primero lee las tres oraciones, una por una.', { luz: [0, 1, 2] }],
            ['Pregunta: ¿qué se repite? Todas cuentan lo que hace la tortuga para poner huevos.', { luz: [0, 1, 2] }],
            ['«Los animales» es demasiado amplio: ahí caben perros, vacas y mil más.', { nota: { 0: '«los animales»: muy amplio' } }],
            ['«La arena» es demasiado pequeño: solo aparece en una parte.', { luz: [1], nota: { 1: '«la arena»: muy pequeño' } }],
            ['«Los huevos de la tortuga marina» cabe justo: cubre las tres.', { luz: [0, 1, 2], nota: { 2: 'tema justo' } }],
          ], 'El tema se nombra en pocas palabras: ni tan amplio que quepa de todo ni tan pequeño que sea una sola parte.'),
          margen('«Los bomberos apagan incendios, rescatan gatos y enseñan a evitar accidentes.» Pon al margen cómo nombra el tema cada frase.',
            suelto(['Las profesiones', 'El rescate de gatos', 'El trabajo de los bomberos']), ['justo', 'muy amplio', 'muy pequeño'], [1, 2, 0],
            'Una de las frases no tiene esa medida. Mira cuál abarca las tres acciones.', '«Las profesiones» abarca de más, el rescate de gatos es una sola cosa y el trabajo de los bomberos es justo.')],
        ['Paso a paso: apostar antes de leer',
          mira('Antes de leer se puede **apostar**: adivinar con pistas de qué va a hablar el texto. Las pistas son el título y la ficha.',
            { cab: ['Del silencio al aplauso: el coro del pueblo', 'Marta Ruiz', 'Boletín del pueblo', 'Octubre'], paras: [['Hace un año, cinco niños empezaron a cantar en la caseta.'], ['Hoy son treinta y cantan en las fiestas del pueblo.']], tapa: true }, [
              ['El texto está tapado. Solo vemos el título y la ficha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['La ficha dice el autor (quién escribe), la fuente (dónde salió) y la fecha.', { luz: ['a', 'f', 'd'] }],
              ['El título nombra el tema: un coro de un pueblo.', { luz: ['t'] }],
              ['«Del silencio al aplauso» anuncia un cambio: cómo era y cómo quedó.', { luz: ['t'] }],
              ['Apuesta: habla de un coro y cuenta cómo creció hasta ser aplaudido.', {}],
              ['Ahora se destapa y se comprueba: la apuesta se cumplió.', { tapa: false, luz: [0, 1] }],
            ], 'Con el título y la ficha se apuesta de qué habla el texto y qué va a contar; al leer, se comprueba.'),
          toca('El texto aún no se lee. Toca la apuesta que **sí tiene apoyo** en el título.', suelto(['Una receta para hacer arepas en casa', 'La historia de un puesto de arepas que lleva muchos años', 'La vida de las gallinas en una granja']), [1],
            'Esa apuesta nombra algo que el título no anuncia. Lee otra vez el título palabra por palabra.', '«Cincuenta años» y «el puesto» anuncian la historia de un puesto antiguo.',
            { cab: ['Cincuenta años de arepas: el puesto de la plaza', 'Jairo Soto', 'Periódico local', 'Junio'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Tema e idea principal': [
        ['Paso a paso: un título que diga la idea',
          mira('Un buen título puede decir la **idea principal** en pocas palabras. Para armarlo se responden tres preguntas.', { paras: [['Una banda de vientos toca en la plaza cada domingo.'], ['Sus músicos mayores enseñan a los niños del pueblo.'], ['Gracias a eso, la música de siempre se sigue oyendo.']] }, [
            ['Primera pregunta: ¿quién? De quién se habla en todo el texto.', { luz: [0, 1, 2] }],
            ['Respuesta: una banda de vientos del pueblo.', { luz: [0], nota: { 0: '¿quién?' } }],
            ['Segunda: ¿qué hace? Toca y enseña a los niños.', { luz: [1], nota: { 1: '¿qué hace?' } }],
            ['Tercera: ¿con qué efecto? La música del pueblo se mantiene viva.', { luz: [2], nota: { 2: '¿efecto?' } }],
            ['Título: «Una banda de vientos mantiene viva la música del pueblo».', { luz: [0, 1, 2] }],
            ['«Los domingos» no sirve de título: es solo un detalle.', {}],
          ], 'Un título con la idea principal responde: ¿quién?, ¿qué hace? y ¿con qué efecto?'),
          margen('Idea: una bibliotecaria lleva libros en mula y ahora más niños leen. Pon al margen qué responde cada pieza.',
            suelto(['y ahora más niños leen', 'Una bibliotecaria', 'lleva libros en mula']), ['¿quién?', '¿qué hace?', '¿con qué efecto?'], [2, 0, 1],
            'Esa pieza responde otra pregunta. ¿Nombra a alguien, cuenta lo que hace o dice lo que se logra?', 'La bibliotecaria es el quién, llevar libros es lo que hace y que lean más es el efecto.'),
          toca('«No había puente sobre el río. Los vecinos se turnan una canoa y nadie se queda sin cruzar. Un día la pintaron.» Toca el mejor título.',
            suelto(['El día en que pintaron una canoa', 'Un pueblo sin puente aprendió a cruzar el río en equipo', 'Los puentes de todo el país se están cayendo']), [1],
            'Ese título cuenta un detalle o algo que el texto no dice. Busca el que vale para todo.', 'El título del medio recoge el problema, lo que hicieron y el resultado.')],
      ],
      'Dónde se esconde la idea': [
        ['Paso a paso: la oración que recoge todo',
          mira('Para hallar la oración de la idea principal, pregúntale a cada una: **¿sirves para todo el texto?**', { paras: [['Mariana no sabía nadar y le daba miedo el agua.', 'Se inscribió en la escuela de natación del municipio.'], ['Las primeras semanas tragó mucha agua.', 'Luego aprendió a flotar.', 'Su historia muestra que un miedo se vence con paciencia.']] }, [
            ['El texto empieza contando un miedo. Guarda ese dato.', { luz: [0, 1] }],
            ['«Tragó mucha agua» cuenta un momento difícil: es un detalle.', { luz: [2], sello: { 2: 'detalle' } }],
            ['«Aprendió a flotar» es un avance, pero es un solo paso.', { luz: [3], sello: { 3: 'un paso' } }],
            ['La última habla del miedo del comienzo y de cómo se venció.', { luz: [4] }],
            ['Sirve para el párrafo 1 y para el 2: es la idea principal.', { luz: [0, 4], sello: { 4: 'la idea' } }],
            ['Suelen anunciarla palabras como «por eso» o frases como «esto muestra que».', { luz: [4] }],
          ], 'La oración de la idea principal sirve para el primer y el último párrafo; las que cuentan un solo hecho son detalles.'),
          toca('En el párrafo 2, subraya la oración que dice la idea de **todo** el texto.',
            [['En el cerro la tierra se resbalaba con las lluvias.', 'Los vecinos sembraron árboles en las partes peladas.'], ['El primer verano muchos se secaron.', 'Entonces volvieron a sembrar.', 'El cerro enseña que cuidar la tierra pide tiempo y trabajo de todos.']], [4],
            'Esa cuenta un solo momento. Busca la que sirve también para el primer párrafo.', 'La última recoge el problema, la siembra y la insistencia: cuidar la tierra pide tiempo y trabajo de todos.', { quietos: [0, 1] })],
      ],
      'Ni detalle ni exageración': [
        ['Paso a paso: medir la talla de un resumen',
          mira('Un **resumen** dice con pocas palabras lo de un párrafo. Su talla puede quedar corta, justa o demasiado grande.', { letras: ['·', '1', '2', '3'], paras: [['El coro ensaya tres tardes por semana.', 'Allí aprenden a respirar, a escuchar y a leer notas.', 'Julián, de séptimo, ya canta solo.'], ['Julián canta solo.'], ['En el coro se aprenden varias cosas de música.'], ['El coro enseña todo lo que se puede saber de música.']] }, [
            ['Primero di de qué habla todo el párrafo: lo que se aprende en el coro.', { luz: [0, 1, 2] }],
            ['Resumen 1: Julián canta solo. Es cierto, pero es una sola persona.', { luz: [3], nota: { 1: 'detalle' } }],
            ['Resumen 3: «todo lo que se puede saber». El párrafo nombra pocas cosas.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['Resumen 2: «varias cosas de música». Cubre el párrafo y no agrega nada.', { luz: [4], nota: { 2: 'justa' } }],
            ['Prueba final: ¿el justo sirve para casi todas las oraciones? Sí.', { luz: [0, 1, 4] }],
          ], 'Para la talla: primero di de qué trata el párrafo entero y luego compara cada resumen con eso.'),
          margen('«En la finca sacan leche, hacen queso y venden en la plaza. El domingo gustó mucho.» Pon al margen la talla de cada resumen.',
            suelto(['La finca alimenta a todo el país.', 'El domingo el queso gustó mucho.', 'En la finca producen y venden alimentos de leche.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Ese resumen tiene otra talla. Compara cuánto del texto cubre cada uno.', '«Todo el país» agranda, el domingo es un solo momento y producir y vender cubre todo.')],
        ['Paso a paso: columnas y adornos',
          mira('Imagina una casa: el **techo** es la idea principal. Unas oraciones la **sostienen** como columnas; otras solo **adornan**.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['El nuevo comedor ayudó a los niños de la escuela.'], ['Ahora todos los inscritos almuerzan antes de las clases de la tarde.'], ['Las sillas del comedor son azules.'], ['Las faltas a clase bajaron.'], ['La cocinera se llama Nidia.']] }, [
            ['Arriba está el techo: el comedor ayudó a los niños.', { luz: [0], nota: { 0: 'techo' } }],
            ['La oración a muestra una ayuda concreta: sostiene el techo.', { luz: [1], nota: { 1: 'columna' } }],
            ['La b: si las sillas fueran verdes, la idea quedaría igual. Adorna.', { luz: [2], nota: { 2: 'adorno' } }],
            ['La c muestra otra ayuda: los niños faltan menos. Columna.', { luz: [3], nota: { 3: 'columna' } }],
            ['La d no prueba que el comedor ayude: el nombre es un adorno.', { luz: [4], nota: { 4: 'adorno' } }],
            ['Sostener es dar una prueba de que la idea es cierta.', { luz: [1, 3] }],
          ], 'Sostiene lo que demuestra la idea; adorna lo que se puede cambiar sin que la idea cambie.'),
          toca('Idea: «El andén nuevo hizo más seguro ir a la escuela». Subraya las **dos columnas** que la sostienen.',
            suelto(['Ya nadie camina entre los carros.', 'El andén es de color gris.', 'Una baranda separa a los niños de la calle.', 'Lo construyó una empresa de otra ciudad.']), [0, 2],
            'Esa oración se puede cambiar sin tocar la idea. Busca las que prueban que hay más seguridad.', 'No caminar entre carros y tener baranda prueban la seguridad; el color y la empresa adornan.')],
        ['Paso a paso: ¿escrito o solo suena cierto?',
          mira('Una frase puede **sonar cierta** y no estar en el texto. Regla: está solo si puedes **señalar** dónde lo dice.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['En el barrio La Loma pusieron canecas de colores.', 'Desde entonces las calles están más limpias.', 'Los niños aprendieron a separar el vidrio.'], ['Las calles mejoraron su limpieza.'], ['Las canecas ahorran mucho dinero.'], ['Todos los barrios deberían hacer lo mismo.'], ['Los niños saben separar el vidrio.']] }, [
            ['Arriba el texto y abajo cuatro frases que suenan bien.', { luz: [0, 1, 2] }],
            ['La a es «están más limpias» dicho con otras palabras. Sí está.', { luz: [1, 3], nota: { 1: 'sí está' } }],
            ['La b habla de dinero. En ninguna oración aparece el dinero.', { luz: [4], nota: { 2: 'no está' } }],
            ['La c dice «deberían»: es un consejo que el texto no da.', { luz: [5], nota: { 3: 'no está' } }],
            ['La d: puedo señalar «aprendieron a separar el vidrio». Sí está.', { luz: [2, 6], nota: { 4: 'sí está' } }],
            ['Si solo lo apoya lo que tú piensas, no lo dice el texto.', {}],
          ], 'Está en el texto lo que puedes señalar, aunque cambien las palabras. Lo demás solo suena bien.'),
          toca('«El museo del pueblo abre los sábados. Presta audífonos con la historia de cada sala.» Toca las **dos** frases que el texto dice.',
            suelto(['El museo presta audífonos.', 'Es el mejor museo del país.', 'El museo abre los sábados.', 'Todos deberían visitarlo.']), [0, 2],
            'Una de tus frases no se puede señalar en el texto. Vuelve a las dos oraciones.', 'Los audífonos y los sábados están escritos; «el mejor» y «deberían» son opiniones que no aparecen.')],
        ['Paso a paso: un resumen sin sobras',
          mira('Resumir un texto es contarlo corto. Se guarda **lo que no puede faltar** y se quita lo que sobra.', { paras: [['Unas niñas del colegio armaron un equipo de microfútbol.'], ['Sus camisetas son moradas.'], ['Al comienzo no tenían cancha.'], ['Con ayuda de las familias la consiguieron.'], ['La arquera tiene un perro.'], ['Hoy juegan el torneo municipal.']] }, [
            ['No puede faltar: qué pasó, el problema, la solución y en qué quedó.', {}],
            ['La primera cuenta qué pasó: armaron un equipo. Se queda.', { luz: [0] }],
            ['Quita las camisetas moradas: se entiende igual. Se tacha.', { tacha: [1] }],
            ['La falta de cancha es el problema y las familias traen la solución.', { luz: [2, 3] }],
            ['El perro de la arquera no cambia la historia. Se tacha.', { tacha: [4] }],
            ['Quedan cuatro oraciones: una historia completa y corta.', { luz: [0, 2, 3, 5] }],
          ], 'Un resumen guarda qué pasó, el problema, la solución y el resultado; lo que se quita sin perder nada, sobra.'),
          tacha('Este resumen salió largo. **Tacha** las dos oraciones que no hacen falta.',
            suelto(['Un pueblo se quedó sin médico.', 'El puesto de salud tiene la puerta azul.', 'Los vecinos pidieron ayuda a la alcaldía.', 'El alcalde viaja en camioneta.', 'Hoy atiende una doctora tres días por semana.']), [1, 3],
            'Esa oración cuenta una parte necesaria. Busca las que se pueden quitar sin perder la historia.', 'El problema, el pedido y la doctora hacen falta; la puerta y la camioneta son detalles.')],
      ],
    },
    previo: {
      'Más difícil: la idea que no está escrita': [['Paso a paso: juntar lo que se repite',
        mira('Cuando varias oraciones cuentan cosas distintas, busca lo que tienen **en común**: aquello que comparten.', { paras: [['Rosa aprendió a arreglar celulares.'], ['Pedro aprendió a cortar pelo.'], ['Luz aprendió a hacer tortas.']] }, [
          ['Tres personas y tres cosas distintas.', { luz: [0, 1, 2] }],
          ['«Arreglar celulares» solo está en la primera: no es lo común.', { luz: [0], nota: { 0: 'solo Rosa' } }],
          ['¿Qué se repite en las tres? La palabra «aprendió».', { luz: [0, 1, 2] }],
          ['Y las tres cosas aprendidas son oficios: trabajos que alguien sabe hacer.', { luz: [0, 1, 2] }],
          ['Idea armada: varias personas aprendieron un oficio.', {}],
          ['No agregues que ya ganan dinero: ninguna oración lo dice.', {}],
        ], 'La idea armada junta lo que comparten todas las oraciones, sin agregar nada que ninguna diga.'),
        toca('«Ana recogió papeles. Beto barrió el andén. Carla lavó las paredes.» Toca la idea que **junta las tres**.',
          suelto(['Carla lavó unas paredes sucias.', 'Tres personas ayudaron a limpiar.', 'La ciudad es la más limpia de todas.']), [1],
          'Esa frase se queda en una persona o inventa algo. Busca lo que comparten las tres.', 'Recoger, barrer y lavar son formas de limpiar: las tres personas ayudaron a limpiar.')]],
      'Así lo pregunta el examen': [['Errores comunes con la idea principal',
        mira('Antes de ver las preguntas, mira las **trampas** en las que cae mucha gente.', { letras: ['·', '1', '2', '3', '4'], paras: [['En la plaza instalaron bancas con sombra.', 'Ahora los abuelos pasan allí la mañana y los jóvenes estudian por la tarde.'], ['Las bancas tienen sombra.'], ['La plaza es el mejor lugar del mundo.'], ['Con las mejoras, más gente usa la plaza.'], ['Los jóvenes deberían estudiar más.']] }, [
          ['Arriba el texto; abajo, cuatro frases que quieren ser la idea principal.', { luz: [0, 1] }],
          ['Trampa 1: elegir un detalle solo porque está escrito igual.', { luz: [2], nota: { 1: 'detalle' } }],
          ['Trampa 2: elegir la frase más grande y bonita, aunque exagere.', { luz: [3], nota: { 2: 'exagera' } }],
          ['Trampa 3: meter una opinión. El texto no aconseja estudiar más.', { luz: [5], nota: { 4: 'opinión' } }],
          ['La 3 no copia las palabras, pero dice lo que muestran las dos oraciones.', { luz: [0, 1, 4], nota: { 3: 'la justa' } }],
          ['Trampa 4: creer que la correcta tiene que repetir el texto.', {}],
        ], 'No elijas por copiar palabras ni por sonar grande: elige la frase que cubre todo y no agrega nada.'),
        margen('«El vivero regala árboles y enseña a sembrarlos. Ya hay sombra en tres calles.» Pon al margen qué es cada frase.',
          suelto(['Todo el país tiene sombra gracias al vivero.', 'Hay sombra en tres calles.', 'Cada persona debe sembrar un árbol.', 'El vivero ayuda a llenar de árboles las calles.']), ['justa', 'detalle', 'exagera', 'consejo que no está'], [2, 1, 3, 0],
          'Esa frase es otra cosa. ¿Cubre todo, es una parte, agranda o aconseja?', 'La justa cubre el regalo, la enseñanza y la sombra; las otras agrandan, recortan o aconsejan.')]],
    },
    practica: {
      'Paso a paso: apostar antes de leer': ['antes-de-leer'],
      'Paso a paso: un título que diga la idea': ['arma-titulo'],
      'Paso a paso: la oración que recoge todo': ['subraya-tesis'],
      'Paso a paso: medir la talla de un resumen': ['talla-idea'],
      'Paso a paso: columnas y adornos': ['pilares'],
      'Paso a paso: ¿escrito o solo suena cierto?': ['todo-o-parte'],
      'Paso a paso: un resumen sin sobras': ['tacha-resumen'],
    },
    cierre: 'Tema: de qué se habla. Idea principal: qué se dice de él, con la talla justa y apoyada en lo que se puede señalar.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpDetalla('icf-lc-bases-2', {
    antes: [
      ['Desde cero: qué quiere decir una palabra',
        mira('Cada palabra nombra o dice algo: eso es su **significado**. Cuando no lo sabes, las palabras de alrededor ayudan.', { paras: [['Mi vecina compró una', 'totuma', 'en la plaza.'], ['La usa para', 'echarle agua', 'a su bebé cuando lo baña.']] }, [
          ['El significado de una palabra es lo que quiere decir.', { luz: [1] }],
          ['Si no conoces «totuma», no sabes todavía qué compró la vecina.', { luz: [0, 1, 2] }],
          ['El contexto son las palabras que la rodean, antes y después.', { luz: [0, 2, 3, 4, 5] }],
          ['El contexto cuenta que sirve para echar agua al bañar a un bebé.', { luz: [3, 4, 5] }],
          ['Entonces es un recipiente: una cosa donde se pone o con la que se echa un líquido.', { luz: [1], sello: { 1: 'recipiente' } }],
          ['No hace falta saberlo todo: basta lo que el texto necesita.', {}],
        ], 'El significado es lo que una palabra quiere decir; el contexto, las palabras de alrededor, ayuda a descubrirlo.'),
        toca('Subraya el trozo que dice **qué clase de cosa** es un zarzo.', [['En la finca guardan el maíz en el', 'zarzo,', 'un cuartico bajo, justo debajo del techo,', 'donde no entra la lluvia.']], [2],
          'Ese trozo no dice qué cosa es. Busca el que podrías poner en lugar de la palabra «zarzo».', 'Un zarzo es un cuartico bajo el techo: lo dice el trozo que sigue a la palabra.')],
    ],
    luego: {
      'Desde cero: no te detengas': [['Paso a paso: la oración que explica',
        mira('En un párrafo, ¿**cuál oración** explica la palabra rara? Se busca en dos pasos.', { paras: [['El humedal de la ciudad guarda sorpresas.', 'En sus orillas crecen plantas altas y delgadas.', 'Algunas forman juncales, es decir, grupos apretados de juncos.', 'Los patos hacen allí sus nidos.']] }, [
          ['Pregunta: ¿qué es un juncal? Paso 1: busca dónde aparece la palabra.', { luz: [2] }],
          ['Paso 2: mira lo que viene justo después. Dice «es decir».', { luz: [2] }],
          ['«Es decir» significa: ahora te lo digo con otras palabras.', { luz: [2] }],
          ['Un juncal es un grupo apretado de juncos, unas plantas largas y delgadas.', { luz: [2] }],
          ['La oración de las plantas altas da una idea, pero no nombra el juncal.', { luz: [1] }],
          ['La de los patos cuenta otra cosa: no explica la palabra.', { luz: [3] }],
        ], 'Busca la oración donde aparece la palabra: la explicación suele venir justo después, a veces tras «es decir».'),
        toca('No sabes qué es un **telar**. Subraya la oración que lo explica.', [['Las mujeres del pueblo tejen en las tardes.', 'Usan un telar, es decir, un marco de madera donde cruzan los hilos.', 'Los turistas compran sus mantas.', 'El de doña Rufina es muy viejo.']], [1],
          'Esa oración no dice qué cosa es un telar. Busca la que trae «es decir».', 'Tras «es decir» viene la explicación: un marco de madera donde se cruzan los hilos.')]],
      'Las pistas alrededor': [
        ['Paso a paso: cuatro pistas, una por una',
          mira('Vamos despacio con **cuatro pistas**: explicar, comparar, contrastar y dar un ejemplo.', { paras: [['La papa es un tubérculo, es decir, un tallo grueso que crece bajo tierra.'], ['El zancudo zumba como un motor diminuto.'], ['El caracol, en apariencia torpe, sube paredes sin caerse.'], ['El armadillo es precavido. Antes de salir, olfatea la entrada varios minutos.']] }, [
            ['Pista 1, explica: «es decir» cuenta con otras palabras qué es un tubérculo.', { luz: [0], nota: { 0: 'explica' } }],
            ['Pista 2, compara: «como» pone al lado una cosa de otra clase, un motor.', { luz: [1], nota: { 1: 'compara' } }],
            ['Pista 3: «en apariencia» quiere decir que parece algo, pero no es del todo así.', { luz: [2], nota: { 2: 'contrasta' } }],
            ['Contrastar es oponer dos cosas: parece torpe y, sin embargo, hace algo difícil.', { luz: [2] }],
            ['Pista 4, ejemplo: un caso concreto muestra qué es ser precavido.', { luz: [3], nota: { 3: 'ejemplo' } }],
            ['Precavido es el que se cuida antes de que pase algo malo.', { luz: [3] }],
          ], 'Explica («es decir»), compara («como»), contrasta («en apariencia») o muestra un caso: así se reconoce cada pista.'),
          margen('Pon al margen qué tipo de pista trae cada oración.',
            suelto(['El viento cortaba como un cuchillo.', 'El cactus, en apariencia seco, guarda agua por dentro.', 'Es un ave granívora, es decir, que come granos.', 'Mi gato es dormilón. Ayer durmió casi veinte horas.']), ['explica', 'compara', 'contrasta', 'da un ejemplo'], [1, 2, 0, 3],
            'Esa pista es de otro tipo. Busca «es decir», «como», «en apariencia» o un caso concreto.', 'El cuchillo compara, «en apariencia» contrasta, «es decir» explica y las horas de sueño son un ejemplo.')],
        ['Paso a paso: los signos que explican',
          mira('Los **signos de puntuación** también ayudan a entender. Mira el paréntesis, los dos puntos y las comillas.', { paras: [['El chigüiro', '(el roedor más grande del mundo)', 'vive cerca del agua.'], ['La abuela tiene un secreto:', 'tuesta el comino antes de molerlo.'], ['En mi casa, el gallo', '«prende»', 'el día.']] }, [
            ['El paréntesis ( ) encierra una aclaración: un dato que explica algo.', { luz: [1], sello: { 1: 'aclara' } }],
            ['Sin lo del paréntesis, la oración sigue completa.', { luz: [0, 2] }],
            ['Los dos puntos : anuncian que ahora se dirá qué es lo anterior.', { luz: [3] }],
            ['¿Cuál es el secreto? Lo que va después de los dos puntos.', { luz: [3, 4], sello: { 4: 'el secreto' } }],
            ['Las comillas « » avisan que la palabra va en un sentido especial.', { luz: [6] }],
            ['El gallo no prende nada: canta cuando empieza el día.', { luz: [5, 6, 7] }],
          ], 'El paréntesis aclara, los dos puntos anuncian una explicación y las comillas avisan un sentido especial.'),
          toca('Subraya la parte que **aclara** qué es el chócolo.', [['Mi tía vende arepas de chócolo', '(maíz tierno)', 'en la esquina del parque.']], [1],
            'Esa parte cuenta quién vende o dónde. Busca la aclaración encerrada.', 'El paréntesis encierra la aclaración: chócolo es maíz tierno.'),
          toca('Subraya lo que los **dos puntos** anuncian.', [['El profesor puso una sola regla:', 'escuchar antes de hablar.', 'Todos la aceptaron.']], [1],
            'Ese trozo no responde cuál es la regla. Mira lo que viene justo después del signo.', 'Los dos puntos anuncian la regla: escuchar antes de hablar.')],
      ],
      'Palabras que apuntan': [['Paso a paso: seguir el hilo hacia atrás',
        mira('Vamos a seguir el hilo de dos palabras que apuntan, **con calma** y comprobando al final.', { paras: [['Las hormigas', 'encontraron', 'un terrón de azúcar.'], ['Ellas', 'lo', 'llevaron al nido.']] }, [
          ['¿Quiénes son «ellas»? Femenino y plural: hay que buscar varias.', { luz: [3] }],
          ['Atrás están «las hormigas»: femenino y plural. Coinciden.', { luz: [0, 3], sello: { 3: 'las hormigas' } }],
          ['¿Qué es «lo»? Masculino y singular: una sola cosa.', { luz: [4] }],
          ['Atrás está «un terrón de azúcar»: es masculino y es uno.', { luz: [2, 4], sello: { 4: 'el terrón' } }],
          ['Comprueba: las hormigas llevaron el terrón al nido. Tiene sentido.', { luz: [0, 2, 5] }],
        ], 'Mira el género y el número de la palabra, busca atrás lo que coincida y prueba la oración completa.'),
        margen('«Camila lavó los platos con su hermano. Ella los secó y él barrió.» Pon al margen a qué apunta cada palabra.',
          suelto(['«los», en «los secó»', '«Ella»', '«él»']), ['Camila', 'el hermano', 'los platos'], [2, 0, 1],
          'Ahí no coinciden el género o el número. Cambia la palabra y lee la oración.', '«Los» son los platos, «ella» es Camila y «él» es el hermano.')]],
      'Probar el significado': [['Paso a paso: la palabra que encaja',
        mira('Dos palabras nuevas: **sinónimo** dice casi lo mismo que otra; **antónimo** dice lo contrario.', { letras: ['·', '1', '2', '3'], paras: [['En la reunión, la junta aprobó la idea de sembrar árboles.'], ['rechazó'], ['aceptó'], ['pasó la materia']] }, [
          ['Queremos otra palabra para «aprobó». Probamos las tres, una por una.', { luz: [0] }],
          ['«La junta rechazó la idea» dice lo contrario: es un antónimo.', { luz: [1], nota: { 1: 'lo contrario' } }],
          ['«Pasó la materia» es otro sentido de aprobar, el del colegio.', { luz: [3], nota: { 3: 'otro sentido' } }],
          ['«La junta aceptó la idea» mantiene lo que se quería decir.', { luz: [2], nota: { 2: 'encaja' } }],
          ['«Aceptó» es sinónimo aquí: se puede cambiar sin dañar la oración.', { luz: [0, 2] }],
          ['Siempre lee la oración entera con la palabra nueva adentro.', {}],
        ], 'Pon cada opción en lugar de la palabra y lee todo: sirve la que no cambia el sentido.'),
        margen('La palabra «cargó» cambia de sentido. Pon al margen cuál puede reemplazarla en cada oración.',
          suelto(['El niño cargó el balde hasta la casa.', 'El celular cargó toda la noche.', 'El hombre cargó su camión de arroz.']), ['recibió energía', 'llevó con las manos', 'llenó'], [1, 0, 2],
          'Pon esa palabra en lugar de «cargó» y lee la oración: algo no tiene sentido.', 'El niño llevó el balde, el celular recibió energía y el hombre llenó el camión.')]],
      'Más difícil: palabras que no se dicen en serio': [
        ['Paso a paso: la frase que explica el texto',
          mira('Para saber qué quiere decir una frase rara, usa **lo que el mismo texto explica**, no lo que significa en otra parte.', { letras: ['·', 'a', 'b', 'c'], paras: [['El mangle «respira» por sus raíces:', 'algunas salen del barro', 'y toman aire.'], ['hace ruido al soplar'], ['toma aire por raíces que asoman'], ['tiene pulmones bajo el barro']] }, [
            ['«Respira por sus raíces» suena raro. No adivines: sigue leyendo.', { luz: [0] }],
            ['Los dos puntos anuncian la explicación: salen del barro y toman aire.', { luz: [1, 2] }],
            ['La a piensa en el ruido de una persona al respirar. El texto no habla de ruido.', { luz: [3], nota: { 1: 'otra cosa' } }],
            ['La c lo toma al pie de la letra, palabra por palabra: un árbol con pulmones.', { luz: [5], nota: { 3: 'al pie de la letra' } }],
            ['La b dice justo lo que explica el texto. Esa se queda.', { luz: [1, 2, 4], nota: { 2: 'la del texto' } }],
          ], 'El significado correcto es el que el mismo texto explica cerca de la frase.'),
          margen('«La plaza era un hormiguero: había tanta gente que no se podía caminar.» Pon al margen qué clase de lectura es cada una.',
            suelto(['En la plaza había muchas hormigas.', 'La plaza cerraba temprano.', 'La plaza estaba repleta de personas.']), ['la que explica el texto', 'al pie de la letra', 'inventada'], [1, 2, 0],
            'Mira lo que viene después de los dos puntos y compara con esa frase.', '«Hormiguero» quiere decir aquí un lugar lleno de gente; no habla de insectos ni de horarios.')],
        ['Paso a paso: comprobar lo que entendiste',
          mira('Cuando crees saber una palabra, **compruébalo**: busca en el texto algo que te dé la razón o te la quite.', { paras: [['El ciclista salió ileso de la caída.', 'Se levantó enseguida.', 'No tenía ni un raspón.', 'La bicicleta quedó con un golpe.']] }, [
            ['Alguien apuesta: «ileso» quiere decir que quedó muy herido.', { luz: [0] }],
            ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
            ['«Se levantó enseguida» hace dudar, pero no habla de heridas.', { luz: [1] }],
            ['«La bicicleta quedó con un golpe» habla de la bicicleta, no de él.', { luz: [3] }],
            ['«No tenía ni un raspón» choca de frente con la apuesta.', { luz: [2], sello: { 2: 'desmiente' } }],
            ['Se corrige: ileso quiere decir sin heridas.', { luz: [0, 2] }],
          ], 'Busca la oración que choca de frente con tu apuesta; si existe, cambia el significado.'),
          toca('Alguien cree que **escasa** quiere decir «que sobra». Subraya la oración que lo **desmiente**.', [['En verano el agua es escasa en el pueblo.', 'La gente usa tanques.', 'Muchos días no alcanza ni para lavar la ropa.', 'Los tanques son de plástico.']], [2],
            'Esa oración no muestra si el agua sobra o falta. Busca la que lo dice sin duda.', 'Si el agua no alcanza ni para lavar, no sobra: escasa quiere decir que hay muy poca.', { quietos: [0] })],
      ],
    },
    previo: {
      'Palabras que apuntan': [['Antes de apuntar: género y número',
        mira('Para saber a qué apunta una palabra hay que conocer dos datos: el **género** y el **número**.', { paras: [['el perro', 'la gata'], ['el niño', 'los niños'], ['la flor', 'las flores']] }, [
          ['Género: masculino, como «el perro», o femenino, como «la gata».', { luz: [0, 1], nota: { 0: 'género' } }],
          ['Número: singular es uno solo, como «el niño».', { luz: [2], nota: { 1: 'número' } }],
          ['Plural es más de uno, como «los niños».', { luz: [3] }],
          ['«La flor» es femenino y singular.', { luz: [4] }],
          ['«Las flores» es femenino y plural.', { luz: [5] }],
          ['Palabras como «él», «ella», «ellos» o «estas» también tienen género y número.', {}],
        ], 'Género: masculino o femenino. Número: singular (uno) o plural (varios).'),
        toca('Subraya **todo** lo que sea **femenino y plural**.', [['los árboles', 'las nubes', 'la piedra', 'unas sillas', 'un camino']], [1, 3],
          'Revisa cada marca: ¿es femenino?, ¿son varias? Tiene que cumplir las dos cosas.', '«Las nubes» y «unas sillas» son femeninas y son varias.')]],
      'Así lo pregunta el examen': [['Errores comunes con las palabras',
        mira('Tres **errores** que hacen elegir mal el significado. Míralos con un ejemplo.', { letras: ['·', '1', '2', '3'], paras: [['El enfermo seguía estable: su temperatura no subía ni bajaba.'], ['Estaba en un establo.'], ['Estaba a punto de morir.'], ['Seguía sin cambios.']] }, [
          ['La palabra es «estable». Mira tres maneras de leerla.', { luz: [0] }],
          ['Error 1: guiarse por el sonido y pensar en un establo.', { luz: [1], nota: { 1: 'por el sonido' } }],
          ['Error 2: suponer que, si está enfermo, está muy grave.', { luz: [2], nota: { 2: 'suposición' } }],
          ['Error 3: dejar de leer antes de los dos puntos.', { luz: [0] }],
          ['La pista dice «no subía ni bajaba»: estable es sin cambios.', { luz: [0, 3], nota: { 3: 'correcta' } }],
        ], 'No te guíes por el sonido ni por lo que supones: lee la pista completa y prueba la opción en la oración.'),
        tacha('«El pan estaba **añejo**: tenía varios días y estaba duro.» **Tacha** los dos significados que no salen del texto.',
          suelto(['Recién salido del horno.', 'Viejo, de varios días.', 'Con sabor a anís.']), [0, 2],
          'Uno de los que tachaste sí encaja con la pista. Lee lo que sigue a los dos puntos.', 'Añejo es viejo: lo explica «tenía varios días»; ni recién hecho ni con anís.')]],
    },
    practica: {
      'Paso a paso: la oración que explica': ['subraya-rasgo'],
      'Paso a paso: cuatro pistas, una por una': ['pista-tipo'],
      'Paso a paso: los signos que explican': ['signo-oficio'],
      'Paso a paso: seguir el hilo hacia atrás': ['tira-referente'],
      'Paso a paso: la palabra que encaja': ['cambia-palabra'],
      'Paso a paso: la frase que explica el texto': ['ajusta-alcance'],
      'Paso a paso: comprobar lo que entendiste': ['comprueba-apuesta'],
    },
    cierre: 'Sigue leyendo, busca la pista y los signos, tira el hilo hacia atrás, prueba la palabra y comprueba con el texto.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpDetalla('icf-lc-bases-3', {
    antes: [
      ['Desde cero: dos ideas y un puente',
        mira('Una **idea** es algo que se dice. Un texto está lleno de ideas, y entre ellas hay **puentes**.', { paras: [['Sonó la alarma.', 'Todos salieron al patio.'], ['Sonó la alarma,', 'así que', 'todos salieron al patio.']] }, [
          ['Aquí hay dos ideas: sonó la alarma y todos salieron.', { luz: [0, 1] }],
          ['Sueltas, no se dice qué tiene que ver una con la otra.', { luz: [0, 1] }],
          ['Abajo van unidas por un puente: «así que».', { luz: [3] }],
          ['El puente dice que salir fue el resultado de la alarma.', { luz: [2, 3, 4], nota: { 1: 'resultado' } }],
          ['Eso es una relación: la manera en que una idea se une con otra.', {}],
          ['Hay varias relaciones. Las vamos a ver una por una.', {}],
        ], 'Un texto une ideas; entre dos ideas puede haber una palabra puente que dice qué tienen que ver.'),
        toca('Subraya las **dos ideas**, sin la palabra que las une.', [['El bus no pasó,', 'entonces', 'caminamos hasta el colegio.']], [0, 2],
          'Una de tus marcas es el puente. Busca los dos trozos que cuentan algo que pasó.', 'Las ideas son «el bus no pasó» y «caminamos»; «entonces» es el puente.')],
    ],
    luego: {
      'Por qué y entonces: causa y consecuencia': [['Paso a paso: cuál es la causa',
        mira('**Causa** es lo que hace que algo pase. **Consecuencia** es lo que pasa por eso. Vamos a distinguirlas sin enredos.', { paras: [['Se mojaron los cuadernos', 'porque', 'dejaron la ventana abierta.'], ['Dejaron la ventana abierta;', 'por lo tanto,', 'se mojaron los cuadernos.']] }, [
          ['Pregunta: ¿qué pasó primero? Dejaron la ventana abierta.', { luz: [2, 3] }],
          ['Eso es la causa: responde a «¿por qué se mojaron?».', { luz: [2], sello: { 2: 'causa' } }],
          ['Los cuadernos mojados son la consecuencia: el resultado.', { luz: [0], sello: { 0: 'resultado' } }],
          ['«Porque», «pues» y «ya que» van justo antes de la causa.', { luz: [1, 2] }],
          ['«Por lo tanto», «así que» y «por eso» van justo antes del resultado.', { luz: [4, 5] }],
          ['El orden en la oración puede cambiar; la causa sigue siendo la misma.', { luz: [2, 3] }],
        ], 'La causa responde «¿por qué?» y la consecuencia «¿y entonces qué pasó?»; el conector anuncia cuál de las dos viene.'),
        toca('Subraya la **causa**: lo que hizo que pasara lo otro.', [['La vía se llenó de barro,', 'así que', 'el camión no pudo subir.']], [0],
          'Eso no es lo que provocó el problema. Pregunta: ¿por qué no pudo subir?', 'El barro es la causa; que el camión no subiera es la consecuencia.')]],
      'Sumar y oponer': [
        ['Paso a paso: las cuatro familias',
          mira('Los conectores se pueden guardar en **cuatro familias**, según el trabajo que hacen.', { paras: [['y, además, también'], ['pero, sin embargo, en cambio'], ['porque, pues, ya que'], ['por eso, así que, por lo tanto']] }, [
            ['Guarda estas cuatro familias. Cada una hace un trabajo distinto.', {}],
            ['La primera suma: agrega una idea que va en la misma dirección.', { luz: [0], nota: { 0: 'suman' } }],
            ['La segunda opone: lo que sigue choca o es distinto de lo anterior.', { luz: [1], nota: { 1: 'oponen' } }],
            ['La tercera da la causa: trae la razón y responde «¿por qué?».', { luz: [2], nota: { 2: 'dan la causa' } }],
            ['La cuarta saca la consecuencia: trae lo que resultó.', { luz: [3], nota: { 3: 'dan el resultado' } }],
            ['«En cambio» compara dos cosas distintas: va en la familia que opone.', { luz: [1] }],
          ], 'Cuatro trabajos: sumar, oponer, dar la causa y sacar la consecuencia.'),
          margen('Pon al margen el trabajo del conector de cada oración.',
            suelto(['No fui, pues estaba enfermo.', 'El mango estaba dulce y también jugoso.', 'Mi hermano madruga; en cambio, yo no.', 'Llovió, así que no regamos.']), ['suma', 'opone', 'da la causa', 'saca la consecuencia'], [2, 0, 1, 3],
            'Ese conector hace otro trabajo. Mira qué le pasa a la segunda idea frente a la primera.', '«Pues» da la causa, «también» suma, «en cambio» opone y «así que» saca la consecuencia.')],
        ['Paso a paso: llenar el hueco',
          mira('A veces falta el conector y hay que ponerlo. Se halla en **cuatro pasos**, sin adivinar.', { letras: ['·', '1', '2', '3'], paras: [['El equipo entrenó muy poco; ___, ganó el torneo.'], ['por eso'], ['además'], ['sin embargo']] }, [
            ['Paso 1: la raya ___ es el hueco. Lee las dos ideas sin él: entrenó poco; ganó.', { luz: [0] }],
            ['Paso 2: ¿qué se esperaba? Que perdiera. Pasó otra cosa: chocan.', { luz: [0] }],
            ['«Por eso» diría que ganó gracias a entrenar poco. No sirve.', { luz: [1], nota: { 1: 'no resulta' } }],
            ['«Además» solo suma, y aquí hay una sorpresa. No sirve.', { luz: [2], nota: { 2: 'no suma' } }],
            ['Paso 3: «sin embargo» marca la sorpresa. Sirve.', { luz: [3], nota: { 3: 'sirve' } }],
            ['Paso 4: lee la oración completa con él y comprueba que tenga lógica.', { luz: [0, 3] }],
            ['Otros dos: «por ejemplo» trae un caso y «primero» ordena pasos. Aquí no sirven.', {}],
          ], 'Di primero qué relación hay entre las dos ideas y solo después escoge el conector.'),
          margen('Pon al margen el conector que va en el hueco de cada oración. Sobra uno.',
            suelto(['Tenía sed; ___, tomé agua.', 'Tomé agua ___ tenía sed.', 'Abrí la llave, ___ no salió ni una gota.']), ['porque', 'pero', 'por eso', 'por ejemplo'], [2, 0, 1],
            'Lee la oración con ese conector adentro: la relación entre las ideas no tiene sentido.', 'Tomar agua resulta de la sed (por eso), la sed es la causa (porque) y la llave seca choca (pero).')],
        ['Paso a paso: causa, consecuencia o contraste',
          mira('Ahora al revés: la oración ya está completa y hay que decir **qué marca** su conector.', { paras: [['El vecino pintó su casa ya que tenía la pintura caída.'], ['Subió el pasaje del bus; por eso muchos caminan.'], ['En la costa hace calor; en cambio, en Pasto hace frío.']] }, [
            ['En cada oración, primero se busca el conector.', {}],
            ['«Ya que» trae la razón de pintar la casa: marca causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['«Por eso» trae lo que resultó de la subida: consecuencia.', { luz: [1], nota: { 1: 'consecuencia' } }],
            ['«En cambio» pone lado a lado dos lugares distintos: contraste.', { luz: [2], nota: { 2: 'contraste' } }],
            ['Contraste es una diferencia o un choque. «Pero» también lo marca.', { luz: [2] }],
            ['Para saberlo, pregunta: ¿por qué?, ¿y entonces?, ¿en qué se diferencian?', {}],
          ], 'Causa: responde por qué. Consecuencia: lo que resultó. Contraste: dos ideas que chocan o se diferencian.'),
          margen('Pon al margen qué marca el conector de cada oración.',
            suelto(['Me puse un saco, pero seguí con frío.', 'Cerraron la escuela, así que no hubo clase.', 'La planta murió, pues nadie la regaba.']), ['causa', 'consecuencia', 'contraste'], [2, 1, 0],
            'Haz las preguntas: ¿esa parte dice por qué, qué resultó o algo que choca?', '«Pero» marca contraste, «así que» consecuencia y «pues» causa.')],
      ],
      'Ejemplo y orden': [
        ['Paso a paso: la línea del tiempo',
          mira('Unas palabras ponen los hechos en una **línea del tiempo**: qué fue antes, qué siguió y cómo está hoy.', { paras: [['Hace veinte años, el barrio tenía una sola calle pavimentada.'], ['Luego, los vecinos pidieron más obras.'], ['Hoy casi todas las calles tienen pavimento.']] }, [
            ['Pavimento es la capa dura que cubre una calle para que no haya barro.', {}],
            ['«Hace veinte años» o «al principio» marcan el comienzo.', { luz: [0], nota: { 0: 'al principio' } }],
            ['«Luego», «después» y «más tarde» marcan el paso siguiente.', { luz: [1], nota: { 1: 'luego' } }],
            ['«Finalmente» y «hoy» marcan el final de la historia.', { luz: [2], nota: { 2: 'al final y hoy' } }],
            ['Si un texto cuenta primero lo de hoy, estas palabras muestran el orden real.', {}],
          ], 'Las palabras de tiempo dicen qué pasó al principio, qué siguió y cómo terminó.'),
          margen('Pon al margen cuándo pasó cada cosa.',
            suelto(['Hoy el equipo juega en el estadio.', 'Al principio entrenaban en un potrero.', 'Después les prestaron una cancha.']), ['al principio', 'luego', 'al final y hoy'], [2, 0, 1],
            'Mira la primera palabra de esa oración: ¿marca el comienzo, la mitad o el final?', '«Al principio» abre, «después» sigue y «hoy» cierra la historia.')],
        ['Paso a paso: ordenar un texto',
          mira('Los conectores de **orden** arman el camino de un texto: presentar, dar razones, mostrar una crítica y cerrar.', { paras: [['En el barrio abrieron un club de ajedrez.'], ['En primer lugar, ayuda a concentrarse.'], ['En segundo lugar, junta a niños y adultos.'], ['Aunque algunos lo ven aburrido, el club sigue creciendo.'], ['En resumen, un tablero puede unir a un barrio.']] }, [
            ['Primero va la presentación: nombra de qué se va a hablar.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En primer lugar» abre una lista de razones.', { luz: [1], nota: { 1: 'razón 1' } }],
            ['«En segundo lugar» solo puede ir después de la primera.', { luz: [2], nota: { 2: 'razón 2' } }],
            ['Una crítica es lo que algunos ven mal. Aquí llega con «aunque».', { luz: [3], nota: { 3: 'crítica' } }],
            ['«En resumen» o «finalmente» recogen todo: van al final.', { luz: [4], nota: { 4: 'cierre' } }],
            ['Ojo: un cierre puede repasar toda la historia con «primero… finalmente».', {}],
          ], 'Presentación, «en primer lugar», «en segundo lugar», las críticas y el cierre: ese es un orden muy común.'),
          margen('Este texto está revuelto. Pon al margen el puesto de cada oración.',
            suelto(['En segundo lugar, es gratis.', 'En resumen, vale la pena ir.', 'El gimnasio del parque abre todo el día.', 'En primer lugar, queda cerca.']), ['va 1.º', 'va 2.º', 'va 3.º', 'va 4.º'], [2, 3, 0, 1],
            'Fíjate en las señales: la presentación no trae conector y el resumen cierra.', 'Presentación, primera razón, segunda razón y resumen.')],
      ],
      'Más difícil: «aunque» y lo que de verdad importa': [
        ['Paso a paso: «aunque» ayuda a descartar',
          mira('**Descartar** es sacar una opción porque es falsa. Se hace mostrando la oración que la **desmiente**.', { letras: ['·', '1', '2'], paras: [['Aunque a muchos les gusta la feria, a otros les molesta el ruido.', 'La mayoría de los vendedores dice que vende más.', 'Algunos vecinos también se quejan de la basura.'], ['Nadie se molesta con la feria.'], ['Los vecinos solo se quejan del ruido.']] }, [
            ['Abajo hay dos frases falsas. Vamos a probar que lo son.', { luz: [3, 4] }],
            ['«Nadie se molesta»: busca a alguien que sí se moleste.', { luz: [3] }],
            ['«Aunque» abre dos caras: a muchos les gusta y a otros les molesta.', { luz: [0, 3], nota: { 1: 'desmentida' } }],
            ['«Solo se quejan del ruido»: busca otra queja distinta.', { luz: [4] }],
            ['La basura es otra queja, y la palabra «también» lo muestra.', { luz: [2, 4], nota: { 2: 'desmentida' } }],
            ['«Nadie» y «solo» caen con un solo caso en contra.', {}],
          ], 'Una frase con «nadie», «todos» o «solo» se desmiente con una oración que muestre un caso distinto.'),
          margen('Pon al margen la frase falsa que cada oración desmiente.',
            suelto(['Aunque el cine es barato, queda lejos.', 'A las funciones también van adultos.']), ['«Solo van niños»', '«El cine queda cerca»'], [1, 0],
            'Esa oración no contradice esa frase. Mira de qué habla cada una: de la distancia o del público.', 'Que quede lejos desmiente que esté cerca; que vayan adultos, que solo vayan niños.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Aquí cada oración es un párrafo corto. Al **margen** se anota qué hace, y su conector ayuda mucho.', { paras: [['Cada noviembre, el pueblo celebra su feria del maíz.'], ['La feria nació porque un año la cosecha fue enorme.'], ['Además, hoy da trabajo a cocineras y artesanos.'], ['Sin embargo, la basura que deja es un problema.'], ['Por eso, la junta quiere poner canecas en cada puesto.']] }, [
            ['El primero presenta el asunto: la feria.', { luz: [0], nota: { 0: 'presenta' } }],
            ['El segundo, con «porque», explica cómo nació.', { luz: [1], nota: { 1: 'explica el origen' } }],
            ['El tercero, con «además», suma un beneficio: algo bueno.', { luz: [2], nota: { 2: 'suma un beneficio' } }],
            ['El cuarto, con «sin embargo», muestra el lado malo.', { luz: [3], nota: { 3: 'muestra un problema' } }],
            ['El quinto, con «por eso», trae lo que resulta: una propuesta.', { luz: [4], nota: { 4: 'propone' } }],
            ['La nota dice qué hace el párrafo; no lo copia.', {}],
          ], 'Mira el conector de cada párrafo: ayuda a saber si explica, suma, muestra un problema o saca un resultado.'),
          margen('Estos párrafos son de otro texto. Pon al margen qué hace cada uno.',
            suelto(['Por eso, la escuela planea abrir otra sala.', 'La escuela abrió una sala de música.', 'Sin embargo, faltan instrumentos.', 'Además, allí hay clases de baile.']), ['presenta', 'suma algo', 'muestra un problema', 'saca un resultado'], [3, 0, 2, 1],
            'Mira el conector con que empieza ese párrafo y di cuál es su trabajo.', '«Por eso» saca un resultado, «sin embargo» muestra un problema, «además» suma y el que no lleva conector presenta.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Cambiar un conector **cambia lo que se entiende**. Mira los errores más comunes.', { paras: [['Estudió toda la noche, pero se durmió en clase.'], ['Estudió toda la noche, por eso se durmió en clase.']] }, [
          ['Las dos oraciones tienen las mismas ideas y distinto puente.', { luz: [0, 1] }],
          ['Con «pero», dormirse choca con el esfuerzo de estudiar.', { luz: [0], nota: { 0: 'choque' } }],
          ['Con «por eso», el sueño es resultado de pasar la noche estudiando.', { luz: [1], nota: { 1: 'resultado' } }],
          ['Error 1: leer todos los conectores como si dijeran «y».', {}],
          ['Error 2: cambiar la causa por la consecuencia. Pregunta «¿por qué?».', {}],
          ['Error 3: quedarse con lo que sigue a «aunque» y no leer lo demás.', {}],
        ], 'El conector decide la relación: léelo con cuidado y no lo cambies por otro.'),
        tacha('«Hacía mucho sol; ___, llevamos sombrero.» **Tacha** los dos conectores que no sirven.',
          suelto(['sin embargo', 'por eso', 'porque']), [0, 2],
          'Pon cada uno en el hueco: llevar sombrero, ¿choca con el sol, resulta de él o lo causa?', 'Llevar sombrero resulta del sol: solo sirve «por eso». Con «porque» el sombrero causaría el sol.')]],
    },
    practica: {
      'Paso a paso: las cuatro familias': ['genero-o-cita'],
      'Paso a paso: llenar el hueco': ['bisagras'],
      'Paso a paso: causa, consecuencia o contraste': ['pinta-tipos'],
      'Paso a paso: la línea del tiempo': ['linea-vida'],
      'Paso a paso: ordenar un texto': ['ordena-texto'],
      'Paso a paso: «aunque» ayuda a descartar': ['descarta-prueba'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
    },
    cierre: 'Cada conector tiene un trabajo: sumar, oponer, explicar, concluir, dar un ejemplo u ordenar. Con él se siguen las ideas.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpDetalla('icf-lc-bases-4', {
    antes: [
      ['Desde cero: texto largo y preguntas',
        mira('Un texto largo tiene **varios párrafos**, y después vienen **preguntas** sobre él. Veamos cómo van juntos.', { paras: [['La abeja angelita es pequeña y no tiene aguijón.'], ['Suele hacer su nido en huecos de troncos y paredes.'], ['Según el párrafo 2, ¿dónde suele hacer su nido?']] }, [
          ['Los párrafos se cuentan de arriba abajo: primero el 1, luego el 2.', { luz: [0, 1], nota: { 0: 'párrafo 1', 1: 'párrafo 2' } }],
          ['Debajo hay una pregunta: pide algo que está en el texto.', { luz: [2], nota: { 2: 'pregunta' } }],
          ['«Según» quiere decir: de acuerdo con lo que dice esa parte.', { luz: [2] }],
          ['La pregunta pide el párrafo 2: se va derecho a él.', { luz: [1] }],
          ['La respuesta: en huecos de troncos y paredes.', { luz: [1] }],
          ['No hubo que releer todo. Eso vamos a aprender a hacer.', {}],
        ], 'Una pregunta de lectura pide algo del texto; muchas veces dice en qué párrafo buscar.'),
        toca('Pregunta: ¿qué comen los titís? Toca el párrafo que lo **responde**.', suelto(['Los titís son monos muy pequeños.', 'Se alimentan de frutas, insectos y savia de árboles.', 'Viven en grupos y se cuidan entre ellos.']), [1],
          'Ese párrafo habla de otra cosa. Busca el que nombra alimentos.', 'Comer es alimentarse: la respuesta está en el párrafo 2.')],
    ],
    luego: {
      'Desde cero: un párrafo a la vez': [['Paso a paso: armar el mapa',
        mira('El **mapa** de un texto es una etiqueta corta al lado de cada párrafo. Armemos uno completo.', { paras: [['Abrir la llave toma un segundo, pero el agua hace un largo viaje.'], ['Primero, el agua se toma de un río o de una represa.'], ['Luego, en una planta, le quitan la tierra y los microbios.'], ['Más tarde viaja por tubos hasta las casas.'], ['La próxima vez que llenes un vaso, piensa en ese camino.']] }, [
          ['El 1 presenta el tema: el viaje del agua.', { luz: [0], nota: { 0: 'presenta' } }],
          ['El 2 cuenta de dónde se toma. Una represa guarda mucha agua de un río.', { luz: [1], nota: { 1: 'la toma' } }],
          ['El 3 explica la limpieza. Los microbios son seres diminutos.', { luz: [2], nota: { 2: 'la limpieza' } }],
          ['El 4 cuenta cómo llega a las casas.', { luz: [3], nota: { 3: 'el reparto' } }],
          ['El 5 cierra: invita a pensar en el camino.', { luz: [4], nota: { 4: 'el cierre' } }],
          ['Cinco etiquetas cortas: ese es el mapa del texto.', { luz: [0, 1, 2, 3, 4] }],
        ], 'Una etiqueta dice en pocas palabras qué hace el párrafo: presenta, cuenta, explica o cierra.'),
        margen('Pon al margen qué hace cada párrafo de este texto revuelto.',
          suelto(['Visita una chocolatería de tu pueblo y pruébalo con calma.', 'Detrás de cada barra de chocolate hay un largo camino.', 'Las semillas de cacao se secan al sol y se tuestan.']), ['presenta el tema', 'explica unos pasos', 'cierra invitando'], [2, 0, 1],
          'Esa etiqueta no va ahí. ¿El párrafo anuncia el asunto, cuenta cómo se hace o invita a algo?', 'La barra y su camino presentan; secar y tostar son pasos; la visita es la invitación del final.')]],
      'Primero la pregunta': [['Paso a paso: las tres partes de la orden',
        mira('La **orden** es lo que pide la pregunta. Muchas veces trae tres partes: **dónde**, **de qué** y **cuál**.', { paras: [['De acuerdo con', 'la lectura,', 'en', 'el párrafo 4', 'se nombran', 'los animales de la finca.', 'Están todos,', 'EXCEPTO:']] }, [
          ['Dónde: «el párrafo 4». Decir «la lectura» no ayuda: es todo.', { luz: [3], sello: { 3: 'dónde' } }],
          ['De qué: «los animales de la finca». Es lo que hay que buscar.', { luz: [5], sello: { 5: 'de qué' } }],
          ['«EXCEPTO» quiere decir «menos»: se pide el que no está.', { luz: [7], sello: { 7: 'cuál' } }],
          ['«Están todos» anuncia una lista, pero lo que se pide lo dice EXCEPTO.', { luz: [6, 7] }],
          ['En palabras sencillas: en el párrafo 4, ¿qué animal no se nombra?', { luz: [3, 5, 7] }],
          ['Las palabras en mayúsculas cambian la pregunta: no las saltes.', { luz: [7] }],
        ], 'Antes de las opciones, halla dónde buscar, de qué se habla y cuál opción se pide.'),
        toca('Subraya las **tres** partes: dónde buscar, de qué y cuál se pide.', [['De', 'todo el escrito,', 'mira solo', 'el párrafo 5:', 'entre', 'los gastos del paseo,', '¿cuál NO', 'se nombra?']], [3, 5, 6],
          'Una marca no dice un lugar preciso, un tema ni qué opción se pide. Revisa las tres.', 'Dónde: el párrafo 5. De qué: los gastos del paseo. Cuál: el que NO se nombra.')]],
      'Resumir cada parte': [
        ['Paso a paso: la talla de un resumen',
          mira('Resumir un párrafo es decir en una frase **de qué trata entero**. Hay resúmenes cortos, justos y exagerados.', { letras: ['·', '1', '2', '3'], paras: [['Mover el banano exige cuidado.', 'Se corta verde para que aguante.', 'Luego viaja en cajas y en cuartos fríos.'], ['Hay cuartos fríos para el banano.'], ['El banano se cuida mucho durante el viaje.'], ['Ningún banano se daña en el camino.']] }, [
            ['Primero el párrafo entero: habla del cuidado al transportar el banano.', { luz: [0, 1, 2] }],
            ['La primera oración suele anunciarlo: «exige cuidado».', { luz: [0] }],
            ['El 1 habla solo de los cuartos fríos, una parte: detalle.', { luz: [3], nota: { 1: 'detalle' } }],
            ['El 3 dice «ningún banano»: el párrafo no promete eso. Exagera.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['El 2 sirve para las tres oraciones sin agregar nada: justo.', { luz: [4], nota: { 2: 'justa' } }],
          ], 'El resumen justo sirve para la primera y la última oración y no promete nada que no esté.'),
          margen('«El pescador remienda su red, sale de madrugada y vende en el muelle.» Pon al margen la talla de cada resumen.',
            suelto(['El pescador es quien más trabaja en el país.', 'El pescador remienda su red.', 'El pescador prepara, pesca y vende.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Compara ese resumen con las tres acciones: ¿cubre una, las tres o promete más?', '«El que más trabaja» exagera, la red es una sola acción y preparar, pescar y vender cubre todo.')],
        ['Paso a paso: resumir el texto entero',
          mira('Para resumir **todo** un texto se junta **una idea por cada parte** del mapa. Lo demás se tacha.', { paras: [['La sal hace un camino hasta la cocina.'], ['En La Guajira, el agua del mar entra a grandes charcas.'], ['Un trabajador usa botas negras.'], ['El sol evapora el agua y queda la sal.'], ['Los camiones tienen llantas grandes.'], ['Después la sal se empaca y se vende.']] }, [
            ['El mapa tiene partes: presenta, entra el agua, se seca y se vende.', { luz: [0, 1, 3, 5] }],
            ['Las botas negras no son un paso del viaje: se tachan.', { tacha: [2] }],
            ['Evaporar es que el agua se vuelve vapor y se va al aire.', { luz: [3] }],
            ['Por eso queda la sal: ese paso no puede faltar.', { luz: [3] }],
            ['Las llantas tampoco cambian la historia: se tachan.', { tacha: [4] }],
            ['Quedan cuatro líneas: el viaje completo y corto.', { luz: [0, 1, 3, 5] }],
          ], 'Un resumen del texto guarda una idea por cada parte, en orden; los detalles se tachan.'),
          tacha('**Tacha** las dos oraciones que sobran en este resumen.',
            suelto(['La lana va de la oveja a la ruana.', 'Primero se corta la lana de la oveja.', 'La tienda queda frente a la iglesia.', 'Luego se lava y se hila.', 'El perro del pastor se llama Rayo.', 'Con el hilo se teje la ruana.']), [2, 4],
            'Una de esas es un paso del camino de la lana. Busca las que no cambian nada si se quitan.', 'La tienda y el perro son detalles; las otras cuatro cuentan el camino de la lana.')],
      ],
      'El mapa lleva a la respuesta': [
        ['Paso a paso: la palabra clave',
          mira('La **palabra clave** es la más importante de la pregunta. Con ella se busca el comienzo que promete la respuesta.', { paras: [['El tren llegó al pueblo hace cien años…'], ['Para arreglar los vagones viejos, los vecinos…'], ['Hoy el mayor problema del museo del tren es…'], ['Los sábados, unos jóvenes guían a quienes…']] }, [
            ['Solo vemos cómo empieza cada párrafo. Eso orienta.', { luz: [0, 1, 2, 3] }],
            ['Pregunta: «¿Qué dificultad tiene el museo?». Clave: dificultad.', {}],
            ['Ningún comienzo dice «dificultad», pero «problema» significa casi lo mismo.', { luz: [2] }],
            ['La respuesta se busca en el párrafo 3.', { luz: [2], nota: { 2: 'dificultad' } }],
            ['Otra: «¿Quiénes muestran el museo?». Clave: muestran, o sea, guían.', {}],
            ['Los jóvenes que guían aparecen en el comienzo del párrafo 4.', { luz: [3], nota: { 3: 'quiénes guían' } }],
          ], 'Halla la palabra clave y busca el comienzo que dice lo mismo, aunque use otra palabra.'),
          margen('Solo ves cómo empieza cada párrafo. Pon al margen la pregunta que se busca en cada uno.',
            suelto(['La fiesta del pueblo nació cuando…', 'El dinero para la fiesta sale de…', 'Este año habrá una novedad:…']), ['¿Quién la paga?', '¿Qué cambia ahora?', '¿Cómo empezó?'], [2, 0, 1],
            'Esa pregunta busca otra cosa. Compara su palabra clave con el comienzo.', 'Nacer es empezar, el dinero responde quién paga y la novedad es lo que cambia.')],
        ['Paso a paso: ordenar un proceso',
          mira('Un **proceso** es una serie de pasos, en orden, para lograr algo. Los conectores de tiempo lo ordenan.', { paras: [['Para hacer queso, primero se calienta un poco la leche.'], ['Luego se le echa cuajo, que la espesa.'], ['Después se saca el suero, el líquido que sobra.'], ['Finalmente, la parte espesa se pone en un molde.']] }, [
            ['«Primero» abre el proceso: se calienta la leche.', { luz: [0], nota: { 0: 'paso 1' } }],
            ['«Luego»: se le echa cuajo y la leche se vuelve espesa.', { luz: [1], nota: { 1: 'paso 2' } }],
            ['«Después»: se saca el líquido que quedó, llamado suero.', { luz: [2], nota: { 2: 'paso 3' } }],
            ['«Finalmente» cierra: la parte espesa va al molde.', { luz: [3], nota: { 3: 'paso 4' } }],
            ['«Luego» y «después» significan lo mismo: entre ellos manda la lógica.', { luz: [1, 2] }],
            ['La lógica ayuda: no se puede llenar el molde antes de que la leche espese.', { luz: [1, 3] }],
          ], 'Ordena un proceso con «primero», «luego», «después» y «finalmente», y comprueba que tenga lógica.'),
          margen('La receta está revuelta. Pon al margen el número de cada paso.',
            suelto(['Finalmente, se sirve con limón.', 'Primero, se lava el pescado.', 'Ya salado, se fríe en aceite.', 'Luego, se le pone sal y ajo.']), ['paso 1', 'paso 2', 'paso 3', 'paso 4'], [3, 0, 2, 1],
            'Mira la palabra de tiempo con que empieza ese paso y piensa qué se hace antes de qué.', 'Primero se lava, luego se le pone sal y ajo, ya salado se fríe y finalmente se sirve.')],
      ],
      'Más difícil: las preguntas EXCEPTO': [['Paso a paso: sellar cada opción',
        mira('**Sellar** una opción es ponerle al lado el número del párrafo que la dice. La que queda sin párrafo es la respuesta.', { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: [['El taller del barrio presta herramientas.'], ['Los sábados enseña a arreglar frenos.'], ['Desde este año también repara patines.'], ['Prestar herramientas'], ['Vender bicicletas nuevas'], ['Enseñar sobre frenos']] }, [
          ['La pregunta: el taller hace todo esto, EXCEPTO. Se sella cada opción.', { luz: [3, 4, 5] }],
          ['«Prestar herramientas» está en el párrafo 1.', { luz: [0, 3], sello: { 3: '1' } }],
          ['«Vender bicicletas nuevas»: búscalo en el 1, en el 2 y en el 3.', { luz: [0, 1, 2, 4] }],
          ['No aparece en ninguno. Que un taller pudiera venderlas no basta.', { luz: [4], sello: { 4: 'ninguno' } }],
          ['«Enseñar sobre frenos» está en el 2.', { luz: [1, 5], sello: { 5: '2' } }],
          ['La que quedó sin párrafo es la respuesta de la pregunta EXCEPTO.', { luz: [4] }],
        ], 'En un EXCEPTO, sella cada opción con su párrafo: la que no tiene dónde ir es la respuesta.'),
        margen('Texto: «(1) La feria vende frutas. (2) Tiene música en vivo. (3) Cierra a las dos.» Pon al margen dónde está cada opción.',
          suelto(['Se oye música en vivo', 'Hay juegos mecánicos', 'Se venden frutas', 'Termina temprano en la tarde']), ['párrafo 1', 'párrafo 2', 'párrafo 3', 'ninguno'], [1, 3, 0, 2],
          'Vuelve al texto y busca esa opción en los tres números.', 'La música está en el 2, las frutas en el 1 y el cierre en el 3; los juegos no aparecen.')]],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes en textos largos',
        mira('En un texto largo se falla mucho por **afán**. Mira cuatro errores y cómo evitarlos.', { paras: [['El festival de cometas empezó con cinco familias en un potrero.'], ['Hoy llegan visitantes de todo el departamento.']] }, [
          ['Error 1: leer las opciones sin saber qué pide la orden.', {}],
          ['Error 2: contestar con lo que uno cree, sin volver al párrafo.', { luz: [0] }],
          ['Error 3: si piden el 1, responder con un dato del 2.', { luz: [1], nota: { 1: 'otro párrafo' } }],
          ['Error 4: saltarse un NO o un EXCEPTO y marcar algo que sí está.', {}],
          ['Remedio: halla dónde, de qué y cuál, y vuelve a ese párrafo.', { luz: [0], nota: { 0: 'volver aquí' } }],
        ], 'Lee la orden completa, vuelve al párrafo que pide y no respondas de memoria.'),
        tacha('**Tacha** los **dos** malos hábitos al leer un texto largo.',
          suelto(['Poner una etiqueta a cada párrafo.', 'Responder de memoria sin volver al texto.', 'Fijarse en qué párrafo pide la orden.', 'Pasar por alto la palabra EXCEPTO.']), [1, 3],
          'Una de las que tachaste sí ayuda a responder bien. Busca las que hacen fallar.', 'Responder de memoria y saltarse EXCEPTO llevan al error; las otras dos ayudan.')]],
    },
    practica: {
      'Paso a paso: armar el mapa': ['mapa-margen'],
      'Paso a paso: las tres partes de la orden': ['lee-la-orden'],
      'Paso a paso: la talla de un resumen': ['talla-idea'],
      'Paso a paso: resumir el texto entero': ['tacha-resumen'],
      'Paso a paso: la palabra clave': ['donde-mirar'],
      'Paso a paso: ordenar un proceso': ['pasos-del-proceso'],
      'Paso a paso: sellar cada opción': ['sella-parrafo'],
    },
    cierre: 'Halla dónde, de qué y cuál; arma el mapa párrafo a párrafo, resume, sigue los pasos y sella cada opción en su lugar.',
  });
}
;
//#archivo js/explora-det-icf-lc-estructura.js
// Lecciones muy detalladas del mundo «icf-lc-estructura» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» y «icf-lc-literal»: aquí cada parte del texto se mira por el trabajo que hace, por cómo se une con
// las demás y por quién la dice, con un ejemplo resuelto despacio antes de cada ejercicio.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------ 1 · función de cada párrafo
  xpDetalla('icf-lc-estructura-1', {
    antes: [
      ['Desde cero: tema y función',
        mira('Dos preguntas distintas: **de qué habla** una parte y **para qué está** ahí. La segunda es su función.',
          { paras: suelto(['Una llave sirve para abrir.', 'Anoche cayó un árbol sobre la vía.', 'La causa fue un viento muy fuerte.']) }, [
            ['Función es el trabajo que hace algo: para qué está.', {}],
            ['Una llave abre puertas: esa es su función.', { luz: [0] }],
            ['En un texto, cada parte también cumple un trabajo.', {}],
            ['«Cayó un árbol» cuenta un hecho.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['La oración siguiente dice por qué pasó: da la causa.', { luz: [2], nota: { 2: 'da la causa' } }],
            ['Las dos tratan del mismo tema, pero hacen trabajos distintos.', { luz: [1, 2] }],
          ], 'Tema: de qué habla. Función: qué trabajo hace esa parte dentro del texto.'),
        margen('Pon al margen la función de cada oración.',
          suelto(['El parque estuvo cerrado todo el sábado.', 'La razón fue una tubería rota.', 'Ojalá no vuelva a ocurrir.']), ['expresa un deseo', 'cuenta un hecho', 'da la causa'], [1, 2, 0],
          'Una función no corresponde. ¿Narra algo, explica por qué o pide que algo pase o no pase?', 'El cierre es un hecho, la tubería rota es la causa y «ojalá» expresa un deseo.')],
    ],
    luego: {
      'El oficio de un párrafo': [
        ['Desde cero: los oficios más usados',
          mira('Hay oficios que aparecen **muy seguido**. Míralos uno por uno, cada uno con un ejemplo suelto.',
            { paras: suelto(['Propongo sembrar una huerta detrás del colegio.', 'Hay otra razón que no se ve: la pared está húmeda por dentro.', 'Antes se lavaba en el río; hoy casi todas las casas tienen lavadero.', 'Hay quien pide multas, pero sin vigilancia nadie las cobra.', 'El tapabocas sirve para frenar las gotas que salen al toser.', 'La razón más visible de la gotera es la teja rota.']) }, [
              ['Proponer es decir qué se debería hacer.', { luz: [0], nota: { 0: 'propone' } }],
              ['Una causa puede estar escondida: actúa sin que nadie la note.', { luz: [1], nota: { 1: 'causa escondida' } }],
              ['Contrastar es poner juntas dos situaciones para ver la diferencia.', { luz: [2], nota: { 2: 'contrasta' } }],
              ['Responder a otra solución es nombrarla y decir por qué no basta.', { luz: [3], nota: { 3: 'responde' } }],
              ['Explicar para qué sirve algo es decir su utilidad.', { luz: [4], nota: { 4: 'explica para qué' } }],
              ['Otras causas, en cambio, se ven a simple vista.', { luz: [5], nota: { 5: 'causa visible' } }],
              ['Un texto escoge los oficios que necesita y los pone en el orden que quiera.', {}],
            ], 'Proponer, dar causas, contrastar, responder a otro o explicar para qué: oficios muy usados.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Mi plan es abrir la biblioteca hasta las nueve.', 'En mi niñez llegaban cartas; hoy llegan mensajes.', 'El casco protege la cabeza en una caída.', 'Dicen que basta prohibir, pero prohibir no enseña.']),
            ['contrasta', 'explica para qué sirve', 'responde a otra idea', 'propone'], [3, 0, 1, 2],
            'Una oración hace otro trabajo. ¿Compara tiempos, dice una utilidad, contesta o plantea qué hacer?', 'El plan propone, cartas y mensajes contrastan, el casco tiene utilidad y la última responde.')],
        ['Paso a paso: un texto, párrafo por párrafo',
          mira('Ahora un texto entero sobre las cartas. En cada párrafo pregunta: **¿qué hace** frente al anterior?',
            { paras: suelto(['¿Por qué ya casi nadie escribe cartas?', 'Una carta es un mensaje en papel que viaja hasta alguien.', 'Mi tío guarda en una caja las cartas de su novia.', 'El celular entrega mensajes en segundos, y eso pesó mucho.', 'Con todo, una carta escrita a mano sigue siendo un regalo.']) }, [
              ['El primero abre con una pregunta: pone el asunto sobre la mesa.', { luz: [0], nota: { 0: 'pregunta' } }],
              ['El segundo define qué es una carta.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero muestra un caso: el tío y su caja. Da un ejemplo.', { luz: [2], nota: { 2: 'da un ejemplo' } }],
              ['El cuarto da una razón del cambio por el que preguntó el primero.', { luz: [3], nota: { 3: 'da una razón' } }],
              ['«Con todo» quiere decir «a pesar de lo anterior».', { luz: [4] }],
              ['El quinto recoge el asunto y cierra con una idea.', { luz: [4], nota: { 4: 'concluye' } }],
              ['Las primeras palabras suelen delatar el oficio.', { luz: [0, 4] }],
            ], 'Un párrafo puede preguntar, definir, dar un ejemplo, dar una razón o concluir: míralo frente al anterior.'),
          margen('Pon al margen qué hace cada párrafo sobre los murciélagos.',
            suelto(['Conviene no espantar a los murciélagos.', 'Muchos de ellos comen insectos, como zancudos.', 'Así, una noche con murciélagos puede dejar menos picaduras.']), ['da una razón', 'muestra un resultado', 'aconseja'], [2, 0, 1],
            'Mira las primeras palabras: «conviene», «así»… ¿Cuál recomienda y cuál explica por qué?', 'Primero aconseja, después da la razón y «así» muestra lo que resulta.')],
      ],
      'Las primeras palabras': [
        ['Paso a paso: ordenar con las palabras que enlazan',
          mira('Cuatro comienzos **desordenados**. Algunas palabras apuntan a algo ya dicho y por eso no pueden ir primero.',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['Luego, la botella se lleva a un punto de recolección.', 'En muchas casas, el aceite usado se bota por el lavaplatos.', 'Para evitarlo, basta guardarlo en una botella.', 'Ese hábito termina tapando las tuberías.']) }, [
              ['«Ese hábito» apunta a algo ya contado: la d no puede abrir.', { luz: [3] }],
              ['La b no apunta a nada anterior: puede ir primero.', { luz: [1], sello: { 1: '1.º' } }],
              ['Después va la d: el hábito es botar el aceite.', { luz: [1, 3], sello: { 3: '2.º' } }],
              ['«Para evitarlo» pide un problema ya contado: tapar tuberías. La c es tercera.', { luz: [2, 3], sello: { 2: '3.º' } }],
              ['«Luego, la botella» necesita que antes se hable de una botella: va de último.', { luz: [0, 2], sello: { 0: '4.º' } }],
              ['También ordenan palabras como «primero», «segundo» y «al final».', {}],
            ], 'Lo que dice «ese», «para evitarlo» o «luego» va después de aquello a lo que apunta.'),
          toca('¿Cuál de estos comienzos **puede abrir** un texto? Los otros apuntan a algo anterior.', suelto(['Por esa razón, cerraron la vía.', 'En el pueblo de mi madre hay un puente colgante.', 'Sin embargo, nadie lo repara.']), [1],
            'Esa oración necesita algo antes: mira sus primeras palabras.', '«Por esa razón» y «sin embargo» piden algo anterior; el puente se puede presentar de una.')],
        ['Paso a paso: evocar, definir, comparar y recomendar',
          mira('También cada **oración** tiene su oficio. Cuatro muy usados: evocar, definir, comparar y recomendar.',
            { paras: suelto(['Todavía recuerdo las calles llenas de timbres de bicicleta.', 'Un timbre es una campanita que avisa que alguien llega.', 'Un timbre oxidado suena igual que una rana ronca.', 'Antes de salir, hay que probar que suene.']) }, [
              ['Evocar es traer un recuerdo: «todavía recuerdo».', { luz: [0], nota: { 0: 'evoca' } }],
              ['Definir es decir qué es algo: «es un…», «es una…».', { luz: [1], nota: { 1: 'define' } }],
              ['Comparar pone una cosa al lado de otra: «igual que», «como».', { luz: [2], nota: { 2: 'compara' } }],
              ['Recomendar dice qué conviene hacer: «hay que», «es mejor».', { luz: [3], nota: { 3: 'recomienda' } }],
              ['Para evocar sirven mucho los verbos en pasado, como «sonaba» o «jugábamos».', { luz: [0] }],
              ['La pista suele estar en una o dos palabras de la oración.', {}],
            ], 'Evocar: recordar. Definir: decir qué es. Comparar: poner al lado. Recomendar: qué conviene.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Un bastón es un palo que ayuda a caminar.', 'Es mejor llevar capa si el cielo se oscurece.', 'Cuando yo era niña, la lluvia olía a tierra recién regada.', 'Esa nube pesa en el cielo como una cobija mojada.']),
            ['evoca', 'define', 'compara', 'recomienda'], [1, 3, 0, 2],
            'Busca «es un», «es mejor», un recuerdo y la palabra «como».', 'El bastón se define, la capa se recomienda, la niñez se evoca y la nube se compara.')],
      ],
      'Sostener o adornar': [
        ['Paso a paso: pruebas, explicaciones y adornos',
          mira('Una idea se **sostiene** con pruebas y explicaciones. Lo que solo pinta la escena **adorna**.',
            { letras: ['·', 'a', 'b', 'c', 'd'], paras: suelto(['Leer en voz alta ayuda a los niños pequeños a aprender palabras.', 'En un salón donde leían a diario, usaban más palabras nuevas.', 'Al oír cuentos escuchan palabras que en casa casi no se dicen.', 'El libro preferido tenía la tapa roja.', 'La maestra leía sentada en un cojín.']) }, [
              ['Arriba, la idea; debajo, cuatro oraciones que la acompañan.', { luz: [0] }],
              ['La a es una prueba: un caso que muestra que la idea se cumple.', { luz: [1], nota: { 1: 'sostiene' } }],
              ['La b explica por qué leer ayuda: también sostiene.', { luz: [2], nota: { 2: 'sostiene' } }],
              ['La c: si el libro fuera azul, la idea seguiría igual. Adorna.', { luz: [3], nota: { 3: 'adorna' } }],
              ['La d cuenta dónde se sentaba: ambienta, pero no prueba nada.', { luz: [4], nota: { 4: 'adorna' } }],
              ['Ambientar es pintar la escena: colores, objetos o lugares.', { luz: [3, 4] }],
              ['Otra palabra útil: una larva es la cría de un insecto antes de ser adulta.', {}],
            ], 'Sostiene la prueba o la explicación; adorna el color, el objeto o el dato que solo ambienta.'),
          tacha('Idea: «La olla a presión ahorra gas». **Tacha** las dos oraciones que solo adornan.',
            suelto(['Esa olla cocina los fríjoles en menos tiempo.', 'La olla es de mi tía Nelly.', 'Con menos tiempo en el fogón se gasta menos gas.', 'La estufa es de color blanco.']), [1, 3],
            'Una de las que tachaste sí ayuda a probar el ahorro. Quítala y mira si la idea queda igual.', 'Cocinar rápido y gastar menos gas sostienen; la dueña y el color adornan.')],
        ['Paso a paso: la idea y su prueba',
          mira('Un párrafo suele traer una **idea** y una **prueba**. La prueba apoya, pero sola no es la idea.',
            { letras: ['·', 'a', 'b', 'c'], paras: [['El ruido que no para dificulta el estudio.', 'En un salón junto a una obra terminaron menos ejercicios que en uno callado.'], ['Un salón quedaba al lado de una obra.'], ['Con ruido es imposible aprender cualquier cosa.'], ['El ruido continuo le quita fuerza al estudio.']] }, [
              ['La primera oración afirma algo; la segunda cuenta un caso que lo demuestra.', { luz: [0, 1] }],
              ['Pregunta: ¿para qué se cuenta lo de la obra? Para probar la idea.', { luz: [1] }],
              ['La a es cierta, pero solo cuenta la escena de la prueba: detalle.', { luz: [2], nota: { 1: 'detalle' } }],
              ['La b dice «imposible» y «cualquier cosa»: promete mucho más.', { luz: [3], nota: { 2: 'dice de más' } }],
              ['La c recoge la idea que la prueba apoya, sin pasarse: es justa.', { luz: [0, 4], nota: { 3: 'justa' } }],
              ['Compara siempre cada resumen con las dos oraciones.', { luz: [0, 1] }],
            ], 'La prueba sola es un detalle; la idea justa es la que esa prueba demuestra, sin agrandarla.'),
          margen('«Las plantas necesitan luz. Una mata guardada en un clóset se puso amarilla». Pon la talla.',
            suelto(['Cualquier planta muere en un solo día sin luz.', 'La falta de luz hace daño a las plantas.', 'Una mata estuvo metida en un clóset.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: ¿se pasa, cubre lo dicho o cuenta solo la escena?', 'El primero exagera, el segundo cubre idea y prueba y el tercero solo cuenta la escena.')],
      ],
      'Más difícil: función no es tema': [
        ['Paso a paso: la idea de otro y su respuesta',
          mira('Muchos textos presentan lo que **otros piensan** y luego le **contestan**. Hay que distinguir los movimientos.',
            { paras: suelto(['Hay quien pide cerrar de noche la cancha del barrio.', 'No obstante, cerrarla solo mudaría los partidos a la calle.', 'Mejor sería apagar los reflectores a las diez.']) }, [
              ['«Hay quien pide» presenta una idea ajena: no es la del autor.', { luz: [0], nota: { 0: 'idea de otros' } }],
              ['«No obstante» quiere decir «pero»: abre la respuesta.', { luz: [1] }],
              ['La respuesta muestra por qué esa idea no sirve.', { luz: [1], nota: { 1: 'respuesta' } }],
              ['La tercera propone qué hacer en su lugar: es la salida.', { luz: [2], nota: { 2: 'salida' } }],
              ['La respuesta contradice; la salida propone. No son lo mismo.', { luz: [1, 2] }],
              ['Si piden la respuesta, busca la oración que choca con la idea ajena.', { luz: [0, 1] }],
            ], 'Idea ajena, respuesta y salida: la respuesta contradice y suele abrirse con «pero» o «no obstante».'),
          toca('Subraya la oración que **responde** a quienes quieren talar el samán, un árbol enorme.',
            suelto(['Unos vecinos quieren talar el samán de la plaza.', 'Dicen que sus ramas tocan los cables.', 'Olvidan que ese árbol da la única sombra del mercado.', 'Bastaría podar esas ramas.']), [2],
            'Esa oración presenta el pedido, su motivo o la salida. Busca la que les contradice.', '«Olvidan que» contesta el pedido: el árbol hace falta. La poda es la salida.')],
        ['Paso a paso: escrito, deducido o inventado',
          mira('Ya conoces los **tres escalones**. Ahora con una palabra que ayuda a deducir: **«solo»**.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Solo los socios reciben libros prestados.', 'Ayer a Yenny le prestaron una novela.', 'Para recibir un préstamo hay que ser socio.', 'Yenny es socia.', 'A Yenny le encantó la novela.']) }, [
              ['«Solo los socios» cierra la puerta a los demás.', { luz: [0] }],
              ['La a repite la oración 1 con otras palabras: lo dice.', { luz: [0, 2], sello: { 2: 'lo dice' } }],
              ['La b junta las dos: si le prestaron un libro, tiene que ser socia.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de gustos: ninguna oración cuenta qué sintió.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Pregunta: si lo escrito es cierto, ¿esto tiene que serlo?', {}],
            ], 'Lo dice: está escrito. Se deduce: lo escrito obliga a aceptarlo. Lo demás se inventa.'),
          margen('«Todos los buses de la ruta 3 son verdes. El de las seis es de la ruta 3». Pon el escalón.',
            suelto(['El bus de las seis lleva mucha gente.', 'El bus de las seis es verde.', 'Los buses de la ruta 3 son verdes.']), ['lo dice', 'se deduce', 'inventada'], [2, 1, 0],
            'Una frase está en otro escalón. ¿Se puede señalar, sale de juntar las dos o nada la apoya?', 'Lo de la gente no aparece, el color del de las seis se deduce y el de la ruta está escrito.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las funciones',
        mira('Tres **errores**: decir el tema en vez de la función, fiarse de una palabra o guiarse solo por el puesto.',
          { paras: suelto(['Como llovió, el partido se aplazó.', 'El campo quedó como una laguna.', 'La entrada cuesta dos mil pesos.']) }, [
            ['Error 1: contestar de qué habla («el partido») en lugar de qué hace.', { luz: [0] }],
            ['Error 2: fiarse de una palabra. Aquí «como» da la causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['Aquí la misma palabra compara el campo con una laguna.', { luz: [1], nota: { 1: 'compara' } }],
            ['Error 3: creer que la última siempre concluye. Esta solo da un dato.', { luz: [2], nota: { 2: 'dato' } }],
            ['Mira qué hace cada oración frente a las otras.', { luz: [0, 1, 2] }],
          ], 'No confundas función con tema, ni te guíes por una sola palabra o por el puesto de la oración.'),
        toca('Subraya la oración en la que «como» **compara**. Un turpial es un pájaro cantor.',
          suelto(['Como no había bus, fuimos a pie.', 'La abuela canta como un turpial.', 'Como es festivo, no hay clase.']), [1],
          'En esa, «como» se puede cambiar por «porque». Busca la que pone dos cosas lado a lado.', 'La abuela y el turpial se ponen lado a lado; en las otras «como» da la causa.')]],
    },
    practica: {
      'Paso a paso: un texto, párrafo por párrafo': ['mapa-margen'],
      'Paso a paso: ordenar con las palabras que enlazan': ['ordena-texto'],
      'Paso a paso: evocar, definir, comparar y recomendar': ['pista-tipo'],
      'Paso a paso: pruebas, explicaciones y adornos': ['pilares'],
      'Paso a paso: la idea y su prueba': ['talla-idea'],
      'Paso a paso: la idea de otro y su respuesta': ['comprueba-apuesta'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
    },
    cierre: 'Pregunta qué hace cada parte: si presenta, explica, prueba, adorna, responde o propone, y mira sus primeras palabras.',
  });

  // ------------------------------------------------------------------------------------------ 2 · conectores y relaciones
  xpDetalla('icf-lc-estructura-2', {
    antes: [
      ['Desde cero: dos ideas y su relación',
        mira('Una **relación** es la forma en que se juntan dos ideas. La palabra que las junta se llama **conector**.',
          { paras: [['Compré pan', 'y', 'compré leche.'], ['No compré huevos', 'porque', 'no había.'], ['Había arepas,', 'así que', 'desayuné bien.'], ['Quería café,', 'pero', 'se acabó.']] }, [
            ['«Y» suma: hubo una compra y también otra.', { luz: [0, 1, 2], nota: { 0: 'suma' } }],
            ['«Porque» trae la causa: la razón de no comprar.', { luz: [3, 4, 5], nota: { 1: 'causa' } }],
            ['«Así que» trae el resultado de que hubiera arepas.', { luz: [6, 7, 8], nota: { 2: 'resultado' } }],
            ['«Pero» opone: lo que quería no se pudo.', { luz: [9, 10, 11], nota: { 3: 'oposición' } }],
            ['«Pues» y «ya que» hacen el mismo trabajo que «porque».', { luz: [4] }],
            ['Si cambias el conector, cambias la relación entre las ideas.', {}],
          ], 'Dos ideas pueden sumarse, oponerse o ser causa y resultado; el conector muestra cuál es.'),
        margen('Pon al margen la relación que hay en cada oración.',
          suelto(['Quiso nadar, pero el agua estaba helada.', 'Barrió la sala y regó las matas.', 'Madrugó, pues tenía cita.', 'Olvidó la llave; por eso esperó afuera.']), ['suma', 'causa', 'resultado', 'oposición'], [3, 0, 1, 2],
          'Busca el conector de cada una y piensa qué parte explica, resulta, se agrega o choca.', '«Pero» opone, «y» suma, «pues» da la causa y «por eso» trae el resultado.')],
    ],
    luego: {
      'Oponer y limitar': [
        ['Paso a paso: chocar no es borrar',
          mira('No toda oposición **borra** lo anterior. A veces solo le pone un **límite**: sí, pero hasta cierto punto.',
            { paras: suelto(['La nueva ruta es más rápida.', 'Ahora bien, solo pasa dos veces al día.', 'No obstante, muchos la prefieren.', 'Aunque queda lejos, vamos a pie.']) }, [
              ['Primera idea: la ruta nueva es rápida.', { luz: [0] }],
              ['«Ahora bien» lo acepta y agrega un tope: pasa poco.', { luz: [1], nota: { 1: 'limita' } }],
              ['«No obstante» quiere decir «pero»: a pesar del tope, la prefieren.', { luz: [2], nota: { 2: 'opone' } }],
              ['«Aunque» trae un obstáculo que no alcanza a detener la acción.', { luz: [3], nota: { 3: 'obstáculo' } }],
              ['La distancia estorba, pero igual van caminando.', { luz: [3] }],
              ['Limitar no es negar: la ruta sigue siendo rápida.', { luz: [0, 1] }],
            ], '«Ahora bien» limita; «no obstante» y «pero» oponen; «aunque» trae un obstáculo que no detiene.'),
          toca('Subraya la opción que **acepta** lo primero y le pone un **límite**.',
            suelto(['La aplicación es gratis. Por eso muchos la usan.', 'La aplicación es gratis. Ahora bien, gasta muchos datos.', 'La aplicación es gratis. Además, es fácil.']), [1],
            'Ese conector trae un resultado o suma una ventaja. Busca el que pone un «pero» suave.', '«Ahora bien» acepta que es gratis y pone un tope: gasta datos.')],
      ],
      'Causa y consecuencia': [
        ['Paso a paso: primero la relación, luego la ficha',
          mira('Para llenar un hueco, primero **nombra la relación** y solo después busca el conector que la haga.',
            { letras: ['1', '2', '3'], paras: [['Llevaba paraguas;', '___', 'llegó empapado.'], ['No fue a la fiesta,', '___', 'tenía fiebre.'], ['Se acabó el arroz,', '___', 'hicimos pasta.']] }, [
              ['Llevar paraguas y llegar empapado chocan: va «aun así», que opone.', { luz: [0, 2], sello: { 1: 'aun así' } }],
              ['La fiebre explica por qué no fue: va «pues», que da la razón.', { luz: [3, 5], sello: { 4: 'pues' } }],
              ['Sin arroz, el resultado fue pasta: va «así que».', { luz: [6, 8], sello: { 7: 'así que' } }],
              ['«Es decir» solo sirve si lo segundo repite lo primero con otras palabras.', {}],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
              ['Lee la oración completa con el conector puesto y mira si tiene lógica.', { luz: [0, 1, 2] }],
              ['Palabra para lo que viene: el trueque es cambiar unas cosas por otras, sin dinero.', {}],
            ], 'Nombra la relación (choque, razón o resultado) y solo después busca el conector de esa familia.'),
          margen('Pon al margen el conector que completa cada oración.',
            suelto(['La olla estaba rota; ___, compramos otra.', 'No salimos, ___ el sol quemaba demasiado.', 'Tenía sueño; ___, siguió leyendo.']), ['aun así', 'por lo tanto', 'ya que'], [1, 2, 0],
            'Tapa los conectores y di qué pasa entre las dos partes: choque, razón o resultado.', 'Comprar otra resulta de la rotura, el sol es la razón y seguir leyendo choca con el sueño.')],
      ],
      'Sumar, ejemplificar, recoger': [
        ['Paso a paso: las familias, con más palabras',
          mira('Tres **familias**: los que **oponen o limitan**, los que **suman** y los de **causa o resultado**.',
            { paras: suelto(['Asimismo, abrieron un comedor.', 'Debido a la lluvia, se aplazó el desfile.', 'En cambio, mi hermana prefiere el té.', 'De modo que todos volvieron temprano.', 'Aunque era caro, lo compró.']) }, [
              ['«Asimismo» quiere decir «también»: suma.', { luz: [0], nota: { 0: 'suma' } }],
              ['«Debido a» presenta la causa: la lluvia.', { luz: [1], nota: { 1: 'causa' } }],
              ['«En cambio» marca una diferencia: opone.', { luz: [2], nota: { 2: 'opone' } }],
              ['«De modo que» trae un resultado.', { luz: [3], nota: { 3: 'resultado' } }],
              ['«Aunque» pone un tope que no impidió la compra.', { luz: [4], nota: { 4: 'limita' } }],
              ['Causa y resultado van en la misma familia: son las dos caras de un hecho.', { luz: [1, 3] }],
              ['Prueba: cambia el conector por otro de su familia; si todo sigue igual, acertaste.', {}],
            ], 'Opone o limita: pero, aunque, en cambio. Suma: además, asimismo. Causa o resultado: porque, así que.'),
          margen('Pon al margen la familia del conector de cada oración.',
            suelto(['Aunque llovía, nadie se fue.', 'Además, trajeron música.', 'Debido a eso, la fiesta duró más.']), ['suma', 'opone o limita', 'causa o resultado'], [1, 0, 2],
            'Busca el conector de cada una y recuerda a qué familia pertenece.', '«Aunque» limita, «además» suma y «debido a eso» une causa y resultado.')],
        ['Paso a paso: la cadena de causas',
          mira('En una **cadena de causas** cada hecho empuja al siguiente. Pregunta: ¿qué tuvo que pasar antes?',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['La tienda no tuvo queso fresco.', 'La nevera dejó de enfriar.', 'Se fue la luz en la vereda.', 'La leche se dañó.']) }, [
              ['Cuatro hechos en desorden. Se arma la cadena preguntando por el antes.', { luz: [0, 1, 2, 3] }],
              ['Que se fuera la luz no resulta de otro hecho de la lista: va primero.', { luz: [2], sello: { 2: '1.º' } }],
              ['Sin luz, la nevera no enfría: segundo.', { luz: [1], sello: { 1: '2.º' } }],
              ['Sin frío, la leche se daña: tercero.', { luz: [3], sello: { 3: '3.º' } }],
              ['Sin leche buena, no hay queso fresco: cuarto.', { luz: [0], sello: { 0: '4.º' } }],
              ['Que algo pase antes no basta: tiene que haber provocado lo que sigue.', {}],
            ], 'Pregunta a cada hecho qué lo provocó: la causa va siempre antes de su resultado.'),
          margen('Pon el puesto de cada hecho en la cadena.',
            suelto(['El río creció mucho.', 'Los niños no pudieron ir a la escuela.', 'Llovió toda la noche en la montaña.', 'El agua tapó el puente.']), ['1.º', '2.º', '3.º', '4.º'], [1, 3, 0, 2],
            'Busca el hecho que no necesita a ningún otro y sigue desde ahí.', 'Lluvia, río crecido, puente tapado y niños sin escuela: cada uno empuja al siguiente.')],
        ['Paso a paso: seguir a las palabras cortas',
          mira('Un **pronombre** es una palabra corta que reemplaza un nombre: **lo, la, las, les**. Hay que saber a quién apunta.',
            { paras: [['Los pescadores', 'remiendan', 'las redes', 'y después las cuelgan.', 'Un turista', 'les compra', 'un sombrero', 'y lo guarda.']] }, [
              ['«Las cuelgan»: femenino y plural. Se cuelgan las redes.', { luz: [2, 3], sello: { 3: 'las redes' } }],
              ['«Les compra»: ¿a quiénes? A los pescadores.', { luz: [0, 5], sello: { 5: 'pescadores' } }],
              ['«Lo guarda»: masculino y uno solo. ¿Qué cosa? El sombrero.', { luz: [6, 7], sello: { 7: 'el sombrero' } }],
              ['«Lo» no es el turista: él es quien guarda.', { luz: [4, 7] }],
              ['Prueba: «el turista guarda el sombrero». Tiene sentido.', { luz: [4, 6] }],
              ['Mira género, número y sentido, en ese orden.', {}],
            ], 'Para hallar a qué apunta lo, la, las o les: género, número y probar el nombre en su lugar.'),
          toca('«Mi tía sembró cilantro junto a las flores. Ella lo riega cada tarde». Subraya a qué apunta **«lo»**.',
            [['Mi tía', 'sembró', 'cilantro', 'junto a las flores.', 'Ella lo riega', 'cada tarde.']], [2],
            '«Lo» es masculino y uno solo. Mira cuál de los nombres es así.', '«Lo» es masculino y singular: apunta al cilantro, no a las flores.', { quietos: [1, 4, 5] })],
      ],
      'Más difícil: mismas palabras, otra relación': [
        ['Paso a paso: los signos que ordenan ideas',
          mira('Los signos también **relacionan**: el punto y coma, los dos puntos, la coma y el punto.',
            { paras: suelto(['En la mañana cocina mi papá; en la noche cocina mi mamá.', 'El bolso lleva tres cosas: llaves, agua y un libro.']) }, [
              ['El punto y coma ; separa dos ideas completas y emparentadas.', { luz: [0] }],
              ['Aquí van lado a lado: quién cocina en la mañana y quién en la noche.', { luz: [0], nota: { 0: 'ideas paralelas' } }],
              ['Ideas paralelas: dos partes que se parecen en su forma.', { luz: [0] }],
              ['Los dos puntos : anuncian lo que viene.', { luz: [1], nota: { 1: 'anuncia' } }],
              ['«Tres cosas» promete algo y, tras los dos puntos, aparece.', { luz: [1] }],
              ['La coma separa cada cosa de la lista y el punto cierra.', { luz: [1] }],
            ], 'Punto y coma: separa ideas paralelas. Dos puntos: anuncian. Coma: separa elementos. Punto: cierra.'),
          margen('Pon al margen qué hace el signo principal de cada oración.',
            suelto(['Traigan una sola cosa: pegante.', 'Compré arroz, panela y sal.', 'Ana estudia música; Beto practica danza.']), ['separa ideas paralelas', 'anuncia algo', 'separa una lista'], [1, 2, 0],
            'Mira cuál signo tiene cada una: dos puntos, comas o punto y coma.', 'Los dos puntos anuncian, las comas separan la lista y el punto y coma separa dos ideas.')],
        ['Paso a paso: EXCEPTO cuando el texto lo niega',
          mira('En una pregunta **EXCEPTO**, a veces la palabra sí aparece, pero el texto dice que **eso no pasa**.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['El nuevo salón sirve para entrenar después de clase.', 'Allí también se reúne el grupo de danza.', 'Antes prestaban bicicletas, pero ese servicio se suspendió.', 'Hacer ejercicio al salir de clase', 'Juntar a los bailarines', 'Pedir una bicicleta prestada']) }, [
              ['El salón sirve hoy para todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['La a está en el 1 con otras palabras: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['La b está en el 2: bailarines es el grupo de danza.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Las bicicletas aparecen en el 3, pero el servicio se suspendió.', { luz: [2, 5] }],
              ['Suspender es dejar de hacer: hoy ya no las prestan.', { luz: [2] }],
              ['La c es la respuesta: se nombra, pero el texto la niega.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Que la palabra aparezca no basta: revisa si el texto la afirma, la niega o dice que ya no pasa.'),
          toca('«El puesto de salud vacuna y atiende urgencias leves. Ya no hace exámenes de sangre». Hoy hace todo, **EXCEPTO**…',
            suelto(['Vacunar', 'Hacer exámenes de sangre', 'Atender urgencias leves']), [1],
            'Esa sí la hace hoy. Busca la que el texto da por terminada.', '«Ya no hace exámenes»: aparece en el texto, pero negada.')],
        ['Paso a paso: ni más ni menos',
          mira('El **alcance** es hasta dónde llega una afirmación. Hay que ajustarlo a lo que el texto dice.',
            { paras: suelto(['El comité cambia las reglas del torneo cada año.', 'El torneo comenzó hace sesenta años.', 'Las inscripciones ayudan con los gastos, pero no los cubren todos.']) }, [
              ['«Cambia cada año» no es «nunca cambia» ni «cambia cada día».', { luz: [0] }],
              ['«Hace sesenta años» es viejo, pero no milenario, o sea, de miles de años.', { luz: [1] }],
              ['Reciente es de hace poco; la Colonia fue hace siglos, cuando mandaba España.', { luz: [1] }],
              ['«Ayudan, pero no cubren todos» no es «pagan todo» ni «no sirven».', { luz: [2] }],
              ['Reemplazar es quitar algo y poner otra cosa en su lugar.', {}],
              ['Complementar es sumar lo que falta, sin quitar lo que había.', {}],
              ['Compara siempre el verbo y las palabras de medida con las del texto.', { luz: [0, 1, 2] }],
            ], 'Ajusta fuerza, tiempo y medida a lo que dice el texto: ni lo agrandes ni lo achiques.'),
          toca('«Casi todos los puestos abren el domingo». Subraya la frase que dice **lo mismo**.',
            suelto(['Todos los puestos abren el domingo, sin excepción.', 'Solo uno que otro puesto deja de abrir el domingo.', 'Ningún puesto abre el domingo.', 'Muy pocos puestos abren el domingo.']), [1],
            'Esa frase agranda o achica lo dicho. «Casi todos» deja algunos por fuera.', '«Casi todos» quiere decir que apenas unos pocos no abren.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Tres **tropiezos**: elegir por parecido, voltear la causa con el resultado y no leer la oración completa.',
          { paras: suelto(['Perdió el bus; por el contrario, llegó tarde.', 'Perdió el bus; por lo tanto, llegó tarde.', 'Las calles se mojaron porque llovió.', 'Llovió porque las calles se mojaron.']) }, [
            ['«Por el contrario» y «por lo tanto» se parecen, pero hacen otra cosa.', { luz: [0, 1] }],
            ['La primera está mal: llegar tarde no es lo contrario de perder el bus.', { luz: [0], nota: { 0: 'mal' } }],
            ['La segunda sí sirve: llegar tarde resulta de perderlo.', { luz: [1], nota: { 1: 'bien' } }],
            ['Después de «porque» va la causa: la lluvia moja las calles.', { luz: [2], nota: { 2: 'bien' } }],
            ['Al voltearlo, diría que las calles hicieron llover: absurdo.', { luz: [3], nota: { 3: 'volteada' } }],
            ['Di en voz baja qué provocó qué antes de elegir.', {}],
          ], 'No elijas por parecido: nombra la relación y comprueba cuál hecho causó cuál.'),
        tacha('**Tacha** las dos oraciones que usan mal el conector.',
          suelto(['Hacía calor; por lo tanto, abrimos las ventanas.', 'Abrimos las ventanas; por eso hacía calor.', 'Hacía calor, pues el sol pegaba fuerte.', 'Hacía calor; es decir, nos fuimos a dormir.']), [1, 3],
          'Una de las que tachaste tiene sentido. Pregunta en cada una qué causó qué.', 'Abrir ventanas no calienta, y acostarse no repite que hacía calor.')]],
    },
    practica: {
      'Paso a paso: primero la relación, luego la ficha': ['bisagras'],
      'Paso a paso: las familias, con más palabras': ['pinta-tipos'],
      'Paso a paso: la cadena de causas': ['pasos-del-proceso'],
      'Paso a paso: seguir a las palabras cortas': ['tira-referente'],
      'Paso a paso: los signos que ordenan ideas': ['signo-oficio'],
      'Paso a paso: EXCEPTO cuando el texto lo niega': ['sella-parrafo'],
      'Paso a paso: ni más ni menos': ['ajusta-alcance'],
    },
    cierre: 'Nombra la relación, ordena causa y resultado, sigue cada pronombre y no dejes que una frase crezca ni se encoja.',
  });

  // ----------------------------------------------------------------------------------------------------- 3 · voces del texto
  xpDetalla('icf-lc-estructura-3', {
    antes: [
      ['Desde cero: quién cuenta y quién habla',
        mira('Una **crónica** es el relato de hechos reales contado por alguien que suele haberlos visto: el **cronista**.',
          { paras: suelto(['Llegué a la feria cuando apenas abrían.', '«Hoy vendemos desde temprano», dijo un artesano.', 'Los turistas aparecieron hacia las once.']) }, [
            ['La voz que va contando el relato se llama narrador.', { luz: [0, 2] }],
            ['«Llegué» está en primera persona: quien cuenta habla de sí.', { luz: [0], nota: { 0: 'primera persona' } }],
            ['Palabras como yo, me, mi o llegué son marcas de primera persona.', { luz: [0] }],
            ['Entre comillas suena otra voz: la del artesano.', { luz: [1], nota: { 1: 'otra voz' } }],
            ['«Los turistas aparecieron» habla de otros, pero lo cuenta el narrador.', { luz: [2], nota: { 2: 'narrador' } }],
            ['Una emisora es una estación de radio, y el locutor es quien habla al aire.', {}],
          ], 'El cronista cuenta; la primera persona lo delata; las comillas dejan oír a otros.'),
        toca('Subraya la oración escrita en **primera persona**.', suelto(['El mercado abre a las seis.', 'Caminé entre los puestos con hambre.', 'Un niño vendía limones.']), [1],
          'En esa oración quien cuenta no habla de sí. Busca un verbo hecho por «yo».', '«Caminé» es algo que hace quien cuenta: primera persona.')],
    ],
    luego: {
      '¿Quién habla?': [
        ['Paso a paso: pintar cada voz',
          mira('Para saber de quién es una idea, busca su **marca**: comillas, «según», un verbo de decir o la primera persona.',
            { paras: suelto(['Volví al pueblo en plena fiesta.', '«Aquí bailamos hasta el amanecer», cuenta Yesid.', 'Algunos visitantes la llaman un ruido sin fin.', 'Según la policía, no hubo peleas.', 'Creo que la gente se acuesta feliz.']) }, [
              ['«Volví» es primera persona: habla quien cuenta.', { luz: [0], nota: { 0: 'cronista' } }],
              ['Las comillas y «cuenta Yesid» le dan la frase a Yesid.', { luz: [1], nota: { 1: 'Yesid' } }],
              ['«Algunos visitantes la llaman»: esa opinión es de ellos.', { luz: [2], nota: { 2: 'visitantes' } }],
              ['«Según la policía» le entrega la idea a la policía.', { luz: [3], nota: { 3: 'policía' } }],
              ['«Creo que» devuelve la voz a quien escribe.', { luz: [4], nota: { 4: 'cronista' } }],
              ['Una pregunta puede repetir la idea con otras palabras.', {}],
              ['Entonces busca la oración original y mira qué marca tiene.', {}],
            ], 'Comillas, «según», «llaman», «cuenta» o «creo» dicen quién sostiene cada idea.'),
          margen('Pon al margen quién sostiene cada idea.',
            suelto(['Los comerciantes consideran la fiesta una bendición.', '«Yo toco el tambor desde niña», dice Mayra.', 'Salí antes de que acabara el baile.']), ['quien escribe', 'Mayra', 'los comerciantes'], [2, 1, 0],
            'Busca quiénes «consideran», quién habla entre comillas y quién usa la primera persona.', 'La bendición es de los comerciantes, el tambor lo dice Mayra y «salí» es de quien escribe.')],
      ],
      'Directa o indirecta': [
        ['Paso a paso: comillas o palabras contadas',
          mira('**Citar** es traer lo que otro dijo. Se puede copiar **tal cual** o **contarlo** con palabras propias.',
            { paras: suelto(['El portero avisó: «Cerramos a las nueve».', 'El portero avisó que cerraban a las nueve.', 'Según el portero, ya no hay boletas.', '«No queda ni una», repitió.']) }, [
              ['Primera: sus palabras exactas, entre comillas. Cita directa.', { luz: [0], nota: { 0: 'directa' } }],
              ['Segunda: lo cuenta quien escribe, con «que». Indirecta.', { luz: [1], nota: { 1: 'indirecta' } }],
              ['Fíjate: «cerramos» se volvió «cerraban».', { luz: [0, 1] }],
              ['Tercera: «según» también cuenta sin copiar. Indirecta.', { luz: [2], nota: { 2: 'indirecta' } }],
              ['Cuarta: hay comillas y palabras tal cual. Directa.', { luz: [3], nota: { 3: 'directa' } }],
              ['No mires quién habla: mira si copian sus palabras.', {}],
            ], 'Directa: comillas y palabras exactas. Indirecta: «que» o «según», contado sin copiar.'),
          toca('Subraya **las dos** citas directas.',
            suelto(['La vendedora aseguró que el queso era del día.', '«Llévelo, está fresco», insistió.', 'Según un cliente, el precio subió.', '«Mañana traigo más», prometió ella.']), [1, 3],
            'Una de las marcadas cuenta lo dicho sin copiarlo. Busca las comillas.', 'Solo las que van entre comillas copian las palabras exactas.')],
      ],
      'Voces que no coinciden': [
        ['Paso a paso: traducir una imagen',
          mira('A veces una voz opina con una **imagen**. Hay que traducirla a una frase sencilla.',
            { paras: suelto(['Los tenderos llaman al parque nuevo un imán de clientes.', 'Una vecina dice que es el pulmón del barrio.', 'El constructor asegura que fue su obra más difícil.', 'Un niño dice que ese parque es su segunda casa.']) }, [
              ['Cuatro personas miran el mismo parque y escogen palabras distintas.', { luz: [0, 1, 2, 3] }],
              ['Un imán atrae: los tenderos creen que traerá gente a comprar.', { luz: [0], nota: { 0: 'atrae gente' } }],
              ['Con el pulmón se respira: para la vecina, el parque da aire limpio.', { luz: [1], nota: { 1: 'da aire' } }],
              ['El constructor habla de su esfuerzo.', { luz: [2], nota: { 2: 'costó mucho' } }],
              ['El niño habla de cariño: allí se siente a gusto y vuelve mucho.', { luz: [3], nota: { 3: 'le tiene cariño' } }],
              ['Para atar una frase, busca quién usó palabras que digan lo mismo.', {}],
            ], 'Traduce cada imagen a una frase sencilla y busca en el texto quién la usó.'),
          margen('Tres voces hablan del puente nuevo. Pon al margen qué quiere decir cada una.',
            suelto(['El alcalde lo llama la puerta del progreso.', 'Un lanchero dice que le quitó el pan.', 'Una maestra dice que acortó las distancias.']), ['perdió su trabajo', 'ahora se llega antes', 'traerá mejoras'], [2, 0, 1],
            'Traduce cada imagen: ¿qué se abre con una puerta?, ¿qué es quedarse sin pan?', 'La puerta anuncia mejoras, quitar el pan es dejar sin trabajo y acortar es llegar antes.')],
        ['Paso a paso: buscar en una crónica',
          mira('Para saber **dónde buscar**, une la palabra clave de la pregunta con un comienzo que diga **lo mismo**.',
            { paras: suelto(['Llegué al taller de tambores antes de que abriera…', 'Eusebio aprendió el oficio de su abuelo…', 'El cuero se pone al sol durante varios días…', 'Le pregunto por las fábricas de la ciudad y frunce el ceño…']) }, [
              ['Son comienzos de una crónica sobre un hombre que hace tambores.', { luz: [0, 1, 2, 3] }],
              ['¿Quién le enseñó? «Aprendió de su abuelo» lo promete.', { luz: [1], sello: { 1: '¿quién enseñó?' } }],
              ['¿Cómo se prepara el material? El material es el cuero.', { luz: [2], sello: { 2: '¿cómo?' } }],
              ['¿Qué piensa de la competencia? Competencia son otros que venden lo mismo.', { luz: [3] }],
              ['Aquí la competencia son las fábricas: el cuarto lo promete.', { luz: [3], sello: { 3: '¿qué piensa?' } }],
              ['Fruncir el ceño es arrugar la frente: una señal de molestia.', { luz: [3] }],
            ], 'La pregunta y el comienzo pueden usar palabras distintas: busca la pareja que significa lo mismo.'),
          toca('¿Dónde buscarías **cuánto cuesta** un tambor?', suelto(['El primer tambor lo hizo a los doce…', 'Los precios dependen del tamaño…', 'Su hija toca en una banda…']), [1],
            'Ese comienzo promete otra cosa. Busca el que habla de dinero.', '«Los precios» es lo que cuesta: ahí está la respuesta.')],
      ],
      'Más difícil: para qué se cita a alguien': [
        ['Paso a paso: a quién apunta cada palabra',
          mira('En una crónica, **él, ella, lo** y **la** evitan repetir nombres. Hay que seguirlos con cuidado.',
            { paras: [['Un periodista', 'entrevistó', 'a las cocineras.', 'Ellas', 'le mostraron', 'el fogón.', 'Entonces', 'él', 'lo fotografió.']] }, [
              ['«Ellas» es femenino y plural: las cocineras.', { luz: [2, 3], sello: { 3: 'cocineras' } }],
              ['«Él» es masculino y uno solo. Candidatos: el periodista y el fogón.', { luz: [0, 5, 7] }],
              ['Un fogón no toma fotos: «él» es el periodista.', { luz: [0, 7], sello: { 7: 'periodista' } }],
              ['«Lo fotografió»: ¿qué cosa? El fogón que acaban de mostrarle.', { luz: [5, 8], sello: { 8: 'el fogón' } }],
              ['Lee con los nombres puestos: el periodista fotografió el fogón.', { luz: [0, 5] }],
              ['Si dos nombres coinciden, manda el sentido.', {}],
            ], 'Si dos nombres coinciden en género y número, decide el sentido: ¿quién puede hacer eso?'),
          toca('«La alcaldesa visitó el vivero con su perro. Este olfateó cada maceta». Subraya a quién apunta **«Este»**.',
            [['La alcaldesa', 'visitó', 'el vivero', 'con su perro.', 'Este olfateó', 'cada maceta.']], [3],
            'Piensa cuál de los nombres masculinos puede olfatear.', 'El vivero no huele nada: quien olfatea es el perro.', { quietos: [1, 4, 5] })],
        ['Paso a paso: deducir cómo es alguien',
          mira('A veces el texto no dice **cómo es** una persona, pero lo **muestra** con lo que hace.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Hernán, el frutero, devuelve el cambio completo aunque nadie lo cuente.', 'Una vez corrió dos cuadras para entregar una billetera olvidada.', 'Hernán entregó una billetera.', 'Hernán es honrado.', 'Hernán tiene mucho dinero.']) }, [
              ['Dos oraciones cuentan acciones; ninguna lo califica.', { luz: [0, 1] }],
              ['La a repite una acción escrita: lo dice.', { luz: [1, 2], sello: { 2: 'lo dice' } }],
              ['Honrado es quien no se queda con lo ajeno.', { luz: [3] }],
              ['Sus dos acciones muestran eso: la b se deduce.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de su dinero: ninguna acción lo muestra.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Presumir es darse aires: contar lo propio para lucirse.', {}],
            ], 'Una actitud se deduce de lo que la persona hace o dice; sin acciones que la apoyen, se inventa.'),
          margen('«Leo casi nunca habla en clase. Si le preguntan, se pone rojo». Pon a cada frase su escalón.',
            suelto(['Leo tiene un perro.', 'Leo casi no habla en clase.', 'A Leo le da pena hablar.']), ['lo dice', 'se deduce', 'inventada'], [2, 0, 1],
            'Una frase está en otro escalón. ¿Está escrita, la muestran sus gestos o nada la apoya?', 'El silencio está escrito, la pena se deduce del rubor y el perro no aparece.')],
        ['Paso a paso: la línea del tiempo de una crónica',
          mira('Una crónica avanza en el tiempo. Las **marcas de hora y de momento** dicen cuándo ocurre cada cosa.',
            { paras: suelto(['Entré al colegio cuando aún barrían el patio.', 'Un profesor me saludó mientras abría su salón.', 'A las diez sonó el timbre del recreo.', 'Me fui cuando ya apagaban las luces.']) }, [
              ['«Cuando aún barrían» es al comienzo, apenas llega.', { luz: [0], sello: { 0: 'antes' } }],
              ['El saludo pasa al abrir el salón: todavía es temprano.', { luz: [1], sello: { 1: 'antes' } }],
              ['«A las diez» es una hora exacta: el momento del recreo.', { luz: [2], sello: { 2: 'recreo' } }],
              ['«Me fui» y las luces apagadas marcan el final.', { luz: [3], sello: { 3: 'salida' } }],
              ['Si un hecho no tiene hora, mira entre cuáles aparece contado.', { luz: [1] }],
              ['Palabras útiles: antes, mientras, luego, al salir.', {}],
            ], 'Las horas, la luz y palabras como antes, mientras o al salir ubican cada hecho.'),
          margen('Pon al margen en qué momento de la tarde ocurre cada hecho.',
            suelto(['Al despedirme, ya había oscurecido.', 'Apenas llegué, el entrenador me saludó.', 'En punto de las tres comenzó el partido.']), ['al llegar', 'a las tres', 'al irse'], [2, 0, 1],
            'Busca las marcas: «apenas llegué», una hora o «al despedirme».', 'Despedirse es al irse, el saludo es al llegar y el partido empieza a las tres.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las voces',
        mira('Tres **errores**: darle al autor la idea de otro, creer que citar es apoyar y tomar un «según» como verdad probada.',
          { paras: suelto(['«Los jóvenes ya no leen», se queja un librero.', 'Sin embargo, esta semana vi fila para el club de lectura.', 'Según una encuesta del colegio, la mitad pide más libros.']) }, [
            ['Error 1: creer que la queja es del autor. Es del librero.', { luz: [0], nota: { 0: 'librero' } }],
            ['Error 2: pensar que citar es estar de acuerdo.', { luz: [0] }],
            ['«Sin embargo» muestra que el autor le contesta con lo que vio.', { luz: [1], nota: { 1: 'autor' } }],
            ['Error 3: tomar «según» como verdad probada: es lo que dice esa encuesta.', { luz: [2], nota: { 2: 'encuesta' } }],
            ['Pregunta dos cosas: ¿quién lo dice? y ¿qué piensa de eso el autor?', { luz: [0, 1, 2] }],
          ], 'Citar no es apoyar: separa lo que dice cada voz de lo que piensa quien escribe.'),
        toca('Subraya **las dos** ideas que sostiene quien escribe.',
          suelto(['Según el conductor, el bus nunca se atrasa.', 'Yo esperé cuarenta minutos.', '«Fue un caso raro», responde él.', 'Me parece que deben revisar el horario.']), [1, 3],
          'Una de las marcadas es del conductor. Busca la primera persona: «yo», «me».', 'La espera y el parecer están en primera persona; las otras dos son del conductor.')]],
    },
    practica: {
      'Paso a paso: pintar cada voz': ['pinta-voces'],
      'Paso a paso: comillas o palabras contadas': ['genero-o-cita'],
      'Paso a paso: traducir una imagen': ['voz-de-la-fuente'],
      'Paso a paso: buscar en una crónica': ['donde-mirar'],
      'Paso a paso: a quién apunta cada palabra': ['tira-referente'],
      'Paso a paso: deducir cómo es alguien': ['dice-deduce'],
      'Paso a paso: la línea del tiempo de una crónica': ['linea-vida'],
    },
    cierre: 'Cada idea tiene dueño: mira sus marcas, traduce sus imágenes y no le des al autor lo que dijo otro.',
  });
}
;
//#archivo js/explora-det-icf-lc-literal.js
// Lecciones muy detalladas del mundo «icf-lc-literal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» (texto, ficha, tema, talla, conectores y referentes ya se vieron allí): aquí se va un paso más allá,
// con un ejemplo resuelto despacio antes de cada ejercicio y textos propios, distintos de los de los ejercicios.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · datos e ideas del texto
  xpDetalla('icf-lc-literal-1', {
    antes: [
      ['Desde cero: para qué se escribe un texto',
        mira('Antes de buscar datos, algo muy simple: todo texto se escribe **para algo**. Saberlo ayuda a leerlo.',
          { paras: suelto(['Mezcle la harina con agua y amase diez minutos.', 'Había una vez un loro que no quería hablar.', 'Desde el lunes, el colegio abre media hora más tarde.', 'Creo que todos deberíamos caminar más.']) }, [
            ['Para qué se escribe algo se llama propósito.', {}],
            ['Esta frase enseña a hacer algo paso a paso: es de una receta.', { luz: [0], nota: { 0: 'enseña' } }],
            ['Esta cuenta una historia inventada: es de un cuento.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['Esta informa: hace saber algo que pasa o va a pasar.', { luz: [2], nota: { 2: 'informa' } }],
            ['Esta quiere que pienses como quien escribe: busca convencer. Es una opinión.', { luz: [3], nota: { 3: 'convence' } }],
            ['La clase de texto se llama género: receta, cuento, noticia u opinión.', {}],
            ['Un artículo es un escrito de periódico o revista sobre un tema.', {}],
          ], 'Propósito: para qué se escribe (enseñar, contar, informar o convencer). Género: la clase de texto.'),
        margen('Pon al margen para qué está escrita cada frase.',
          suelto(['Corte la cartulina en cuatro partes iguales.', 'Una noche, la luna bajó a beber al río.', 'El museo cerrará el primer lunes de cada mes.', 'A mi parecer, el parque necesita más árboles.']),
          ['informa', 'enseña a hacer', 'quiere convencer', 'cuenta un cuento'], [1, 3, 0, 2],
          'Una frase tiene otro propósito. ¿Dice cómo hacer algo, avisa, opina o inventa?', 'Cortar es una instrucción, la luna que bebe es cuento, el cierre informa y «a mi parecer» opina.')],
    ],
    luego: {
      'Desde cero: oración y párrafo': [
        ['Paso a paso: apostar con el título y la ficha',
          mira('Con el texto tapado, tres preguntas: **¿de qué tema?**, **¿para qué?** y **¿qué clase de texto?**',
            { cab: ['Cilantro en el balcón, sin complicaciones', 'Marta, del vivero La Mata', 'Folleto del vivero', 'Julio'], paras: [['Primero llene la matera con tierra suelta.'], ['Luego riegue poco, cada mañana.']], tapa: true }, [
              ['El texto no se ve. Solo están el título, el autor, la fuente y la fecha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['El tema lo da el título: sembrar cilantro en un balcón.', { luz: ['t'] }],
              ['El propósito lo sugieren autor y fuente: un vivero suele enseñar a cuidar plantas.', { luz: ['a', 'f'] }],
              ['La clase de texto sale de las pistas: un folleto con instrucciones.', { luz: ['f'] }],
              ['Cada respuesta tiene su pista; ninguna se saca del aire.', { luz: ['t', 'a', 'f'] }],
              ['Se destapa y se comprueba: hay pasos, uno detrás de otro.', { tapa: false, luz: [0, 1] }],
            ], 'El título responde el tema; el autor y la fuente, para qué; juntos dicen qué clase de texto esperar.'),
          toca('El texto está tapado. Toca la apuesta que **sí tiene apoyo** en sus bordes.', suelto(['Un cuento sobre un gallo que un día no pudo cantar', 'Un manual para criar gallinas ponedoras', 'Una noticia sobre el precio del huevo']), [0],
            'Mira la fuente y el título: ¿dónde salió esto y qué le pasó al gallo?', '«Quedó mudo» y «libro de cuentos» apoyan una historia sobre un gallo sin canto.',
            { cab: ['La tarde en que el gallo quedó mudo', 'Rosalba Mina', 'Libro de cuentos del Pacífico', 'Abril'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Qué hace cada párrafo': [
        ['Desde cero: las palabras del margen',
          mira('Para decir qué hace un párrafo hacen falta unas palabras. Míralas una por una, cada una con su ejemplo.',
            { paras: suelto(['La junta mandó pintar un paso peatonal frente a la escuela.', 'Los carros corren porque la calle es larga y recta.', 'En fin, una obra pequeña puede cuidar muchas vidas.', 'Por esa esquina pasan trescientos carros cada hora.', 'Para muchos abuelos, esa calle los separa de sus amigos.', 'Desde entonces no ha habido ningún accidente.']) }, [
              ['Medida: algo que alguien hace para arreglar un problema, algo que está mal.', { luz: [0], nota: { 0: 'medida' } }],
              ['Causa: la razón por la que algo pasa.', { luz: [1], nota: { 1: 'causa' } }],
              ['Concluir: cerrar con una idea que recoge lo dicho.', { luz: [2], nota: { 2: 'conclusión' } }],
              ['Dato: algo preciso, muchas veces con un número.', { luz: [3], nota: { 3: 'dato' } }],
              ['Lado social: cómo toca el asunto la vida de las personas.', { luz: [4], nota: { 4: 'lado social' } }],
              ['Resultado: lo que pasó después de la medida.', { luz: [5], nota: { 5: 'resultado' } }],
            ], 'Dato: algo preciso. Medida: lo que se hace. Resultado: lo que pasó. Lado social: cómo toca a la gente.'),
          margen('Pon al margen la palabra que le toca a cada oración.',
            suelto(['La orilla ya no se derrumba.', 'Para los pescadores, esa orilla es su lugar de trabajo.', 'La comunidad sembró árboles junto al agua.', 'El río se desborda porque en abril llueve mucho.']),
            ['medida', 'causa', 'resultado', 'lado social'], [2, 3, 0, 1],
            'Esa oración hace otra cosa. ¿Alguien actúa, algo explica, algo cambió o toca a la gente?', 'Dejar de derrumbarse es resultado, los pescadores son el lado social, sembrar es medida y llover, causa.')],
        ['Paso a paso: ponerle verbo al párrafo',
          mira('Para el margen no preguntes de qué habla, sino **qué hace**. La respuesta empieza con un **verbo**.',
            { paras: suelto(['De niña me despertaba el olor del trapiche de mi abuela.', 'Un trapiche es un molino que exprime caña de azúcar.', 'Adentro giran tres rodillos y el jugo cae a una olla.', 'El molino aprieta la caña como unas manos un trapo mojado.', '¿Y lo que sobra? Se seca y alimenta el fogón.', 'Si pasa por una vereda panelera, deténgase a mirar.']) }, [
              ['El primero nombra un olor, pero lo que hace es contar un recuerdo.', { luz: [0], nota: { 0: 'cuenta' } }],
              ['El segundo define: dice qué cosa es un trapiche.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero describe: cuenta cómo es y cómo funciona por dentro.', { luz: [2], nota: { 2: 'describe' } }],
              ['El cuarto compara: pone el molino al lado de unas manos.', { luz: [3], nota: { 3: 'compara' } }],
              ['El quinto hace una pregunta sobre lo que sobra y la contesta.', { luz: [4], nota: { 4: 'responde' } }],
              ['El sexto le pide algo al lector: lo invita.', { luz: [5], nota: { 5: 'invita' } }],
              ['Todos hablan del trapiche; lo que cambia es el trabajo de cada uno.', {}],
            ], 'Al margen va lo que hace el párrafo: contar, definir, describir, comparar, responder o invitar.'),
          margen('Pon al margen qué hace cada párrafo sobre la plaza de mercado.',
            suelto(['Venga un sábado y pregunte por las frutas raras.', 'Una plaza de mercado es un lugar con muchos vendedores de comida.', 'La primera vez que fui, casi me pierdo entre los bultos.']),
            ['define', 'invita', 'cuenta lo que le pasó'], [1, 0, 2],
            'Uno de los verbos no corresponde. ¿Pide algo, dice qué es o narra un momento vivido?', 'Pedir que venga es invitar, decir qué es la plaza es definir y el casi perderse es contar.')],
        ['Paso a paso: adivinar dónde está la respuesta',
          mira('Si solo ves **cómo empieza** cada párrafo, igual puedes saber dónde buscar. Los puntos «…» dicen que sigue.',
            { paras: suelto(['Guardar semillas es una costumbre muy antigua…', 'El cuidado comienza al secarlas a la sombra…', 'Las encargadas son tres vecinas de la loma…', 'El costo de sostener el banco no es poco…']) }, [
              ['Son los comienzos de un texto sobre un banco de semillas, un lugar donde se guardan.', { luz: [0, 1, 2, 3] }],
              ['Pregunta: ¿cuánto vale mantenerlo? La palabra clave es «vale».', {}],
              ['«El costo» es lo que algo vale: el cuarto comienzo lo promete.', { luz: [3], sello: { 3: '¿cuánto vale?' } }],
              ['¿Quiénes lo atienden? Hay que buscar personas: el tercero anuncia tres vecinas.', { luz: [2], sello: { 2: '¿quiénes?' } }],
              ['¿Cómo se preparan las semillas? El segundo habla de secarlas.', { luz: [1], sello: { 1: '¿cómo?' } }],
              ['La pista puede venir con otra palabra que dice casi lo mismo.', { luz: [3] }],
            ], 'Toma la palabra clave de la pregunta y busca el comienzo que la promete, aunque use otra parecida.'),
          toca('¿**Cuándo** se celebra la feria? Toca el comienzo donde lo buscarías.', suelto(['La feria nació por idea de una maestra…', 'Cada octubre la plaza se llena de toldos…', 'Para participar basta anotarse en la casa comunal…']), [1],
            'Ese comienzo anuncia otra cosa. La pregunta pide un momento del año.', '«Cada octubre» responde cuándo: ahí buscarías la fecha.')],
      ],
      'Dice, se deduce o no está': [
        ['Paso a paso: los tres escalones',
          mira('Una afirmación está en uno de **tres escalones**: el texto la dice, se deduce, o no pasa ninguna de las dos.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['Don Rubén abre su taller a las siete.', 'Los lunes el taller permanece cerrado.', 'Hoy es lunes.', 'El taller abre a las siete.', 'Hoy no atienden en el taller.', 'Don Rubén descansa viendo fútbol.']) }, [
              ['Arriba, lo que cuenta el texto; abajo, tres afirmaciones para ubicar.', { luz: [0, 1, 2] }],
              ['Deducir es sacar algo que obligatoriamente resulta de juntar lo escrito.', {}],
              ['La a repite la oración 1 casi con las mismas palabras: lo dice.', { luz: [0, 3], sello: { 3: 'lo dice' } }],
              ['La b no está escrita, pero sale de juntar la 2 y la 3: se deduce.', { luz: [1, 2, 4], sello: { 4: 'se deduce' } }],
              ['La c habla de fútbol y ninguna oración da pista alguna: es inventada.', { luz: [5], sello: { 5: 'inventada' } }],
              ['Si algo pudiera ser falso aunque lo escrito sea cierto, no se deduce.', {}],
              ['Ojo con palabras nuevas: «racionar», por ejemplo, es repartir poco a poco lo que escasea.', {}],
            ], 'Lo dice: puedes señalarlo. Se deduce: sale obligatoriamente de unir frases. Lo demás se inventa.'),
          margen('«Toda la familia de Lucho es de Tumaco. Rita es hermana de Lucho». Pon a cada frase su escalón.',
            suelto(['Rita es de Tumaco.', 'Rita es hermana de Lucho.', 'Rita vende pescado.']), ['lo dice', 'se deduce', 'inventada'], [1, 0, 2],
            'Una frase está en otro escalón. ¿La puedes señalar, sale de juntar las dos o nada la apoya?', 'La hermandad está escrita, que sea de Tumaco sale de las dos y la venta de pescado no aparece.')],
      ],
      'Más difícil: cierto, pero no está': [
        ['Paso a paso: la talla sin promesas de más',
          mira('Un resumen se mide por su **talla**. Ojo con palabras que **prometen de más**, como «garantiza» o «ningún».',
            { letras: ['·', 'a', 'b', 'c'], paras: [['Desde que cierran la avenida los domingos, salen más familias en bicicleta.', 'Allí los niños practican lejos de los carros.', 'En una esquina, un señor alquila triciclos.'], ['En una esquina de la avenida alquilan triciclos.'], ['La avenida cerrada garantiza que ningún niño volverá a caerse.'], ['Sin carros los domingos, la avenida sirve de pista a las familias.']] }, [
              ['Primero resume tú: el cierre del domingo pone a montar a familias y niños.', { luz: [0, 1] }],
              ['La a solo mira la última oración: es cierta, pero se queda en un detalle.', { luz: [2, 3], nota: { 1: 'detalle' } }],
              ['«Garantiza» es asegurar sin falta. El párrafo no asegura nada así.', { luz: [4], nota: { 2: 'dice de más' } }],
              ['Además, la b habla de caídas: agrega algo que nadie escribió.', { luz: [4] }],
              ['La c cubre las dos primeras oraciones sin agregar nada: es la justa.', { luz: [0, 1, 5], nota: { 3: 'justa' } }],
              ['Siempre, nunca, todo o ningún piden una prueba igual de grande en el texto.', {}],
            ], 'Detalle: una sola parte. De más: promete lo que no está. Justa: cubre el párrafo sin agregar.'),
          margen('«El comedor del barrio sirve almuerzos baratos. Muchos abuelos comen allí acompañados». Pon la talla.',
            suelto(['Gracias al comedor, nadie en la ciudad está solo.', 'Al comedor se va a comer barato y a estar acompañado.', 'Hay abuelos que van al comedor.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: uno se pasa y otro se queda corto.', '«Nadie en la ciudad» exagera; comida y compañía cubre todo; los abuelos son solo una parte.')],
        ['Paso a paso: EXCEPTO y la palabra trampa',
          mira('**EXCEPTO** significa «menos». Buscas la opción que el texto **no** prueba. Se ata cada una a su párrafo.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La biblioteca lleva libros a las casas.', 'Los jueves hay cuentos en voz alta para niños.', 'Junto a la biblioteca venden helados.', 'Llevar libros a domicilio', 'Leer a los pequeños', 'Vender helados']) }, [
              ['La pregunta: la biblioteca hace todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['«Llevar libros» está probado en el párrafo 1: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['«Leer a los pequeños» está en el 2 con otras palabras: se ata.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Los helados aparecen en el 3, pero se venden junto a la biblioteca.', { luz: [2, 5] }],
              ['Se nombra la palabra, pero no es algo que haga la biblioteca.', { luz: [2, 5] }],
              ['La opción sin párrafo que la pruebe es la respuesta.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Ata cada opción a su prueba; la que solo comparte una palabra, y no el hecho, es la respuesta.'),
          toca('«El polideportivo abre temprano y presta balones. Afuera, un vecino repara bicicletas». Hace todo, **EXCEPTO**…', suelto(['Abrir temprano', 'Reparar bicicletas', 'Prestar balones']), [1],
            'Esa sí la hace el polideportivo. Busca la que hace otra persona.', 'Las bicicletas las repara un vecino afuera: no es cosa del polideportivo.')],
        ['Paso a paso: quién sostiene cada frase',
          mira('Cada frase tiene un **dueño**: quien la afirma. Unas son del **autor** y otras de personas que él cita.',
            { paras: suelto(['El puesto de salud vacunó hoy a cuarenta niños.', '«El pinchazo dura un segundo y cuida por años», explica la enfermera Luz.', 'Los padres piden que la jornada se repita en junio.', 'Fue una mañana larga.']) }, [
              ['Sin comillas ni nombre: la afirma quien escribe, o sea, el autor.', { luz: [0], nota: { 0: 'el autor' } }],
              ['Las comillas y «explica la enfermera» muestran que habla Luz.', { luz: [1], nota: { 1: 'la enfermera' } }],
              ['«Los padres piden»: esa petición es de ellos, no del autor.', { luz: [2], nota: { 2: 'los padres' } }],
              ['«Fue una mañana larga» no tiene otro dueño: es del autor.', { luz: [3], nota: { 3: 'el autor' } }],
              ['Verbos como explica, cuenta, pide o concluye presentan una voz.', { luz: [1, 2] }],
              ['Si la idea llega con otras palabras, sigue siendo de la misma persona.', {}],
            ], 'Las comillas y los verbos de decir muestran quién habla; sin esas marcas, habla el autor.'),
          margen('Pon al margen quién sostiene cada frase.',
            suelto(['El parque cumple veinte años este mes.', 'Los niños aseguran que allí está el mejor columpio.', '«Yo sembré ese árbol grande», recuerda don Efraín.']), ['el autor', 'don Efraín', 'los niños'], [0, 2, 1],
            'Busca las comillas y los verbos como «recuerda» o «aseguran».', 'Sin marcas habla el autor; «aseguran» es de los niños y «recuerda», de don Efraín.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes al buscar datos',
        mira('Antes de ver la pregunta, mira las **trampas** en las que cae mucha gente al buscar un dato.',
          { letras: ['1', '2', 'a', 'b', 'c', 'd'], paras: suelto(['La piscina del barrio abre de martes a domingo.', 'Los menores de ocho años solo entran con un adulto.', 'La piscina abre todos los días.', 'Nadar es un buen ejercicio.', 'Los menores de ocho años entran solos.', 'Un niño de seis años debe ir acompañado.']) }, [
            ['Dos oraciones del texto y cuatro opciones que quieren engañar.', { luz: [0, 1] }],
            ['Trampa 1: leer rápido. «De martes a domingo» deja por fuera el lunes.', { luz: [0, 2], nota: { 2: 'olvida un dato' } }],
            ['Trampa 2: es verdad en la vida, pero el texto no habla de ejercicio.', { luz: [3], nota: { 3: 'no está' } }],
            ['Trampa 3: usa las mismas palabras y dice justo lo contrario.', { luz: [1, 4], nota: { 4: 'al revés' } }],
            ['La d: seis es menos de ocho, así que necesita un adulto. Esa se queda.', { luz: [1, 5], nota: { 5: 'correcta' } }],
            ['Antes de elegir, señala con el dedo la oración que la respalda.', {}],
          ], 'Vuelve al texto: cuidado con leer a medias, con lo cierto que no está y con las frases al revés.'),
        tacha('«La ruta escolar pasa a las seis. Quien llegue después debe ir a pie». **Tacha** las dos sin respaldo.',
          suelto(['La ruta pasa a las seis.', 'Caminar es más sano que ir en la ruta.', 'Quien llega después espera otra ruta.']), [1, 2],
          'Una de las que tachaste sí está escrita. Compara cada frase con las dos oraciones.', 'La hora está escrita; la salud no aparece y el texto dice que se va a pie, no que se espera.')]],
    },
    practica: {
      'Paso a paso: apostar con el título y la ficha': ['antes-de-leer'],
      'Paso a paso: ponerle verbo al párrafo': ['mapa-margen'],
      'Paso a paso: adivinar dónde está la respuesta': ['donde-mirar'],
      'Paso a paso: los tres escalones': ['dice-deduce'],
      'Paso a paso: la talla sin promesas de más': ['talla-idea'],
      'Paso a paso: EXCEPTO y la palabra trampa': ['sella-parrafo'],
      'Paso a paso: quién sostiene cada frase': ['pinta-voces'],
    },
    cierre: 'Apuesta, haz el mapa y busca la prueba: lo que no puedas señalar ni deducir, el texto no lo dice.',
  });

  // -------------------------------------------------------------------------------------------- 2 · palabras y referencias
  xpDetalla('icf-lc-literal-2', {
    antes: [
      ['Desde cero: palabras que nombran, apuntan y unen',
        mira('En una oración hay palabras con **trabajos distintos**: unas nombran, otras apuntan y otras unen ideas.',
          { paras: [['El panadero', 'madruga.'], ['Él', 'amasa', 'temprano.'], ['Trabaja mucho,', 'pero', 'canta.']] }, [
            ['«El panadero» y «madruga» nombran una persona y lo que hace.', { luz: [0, 1] }],
            ['«Él» no nombra a nadie nuevo: apunta al panadero.', { luz: [0, 2], sello: { 2: 'apunta' } }],
            ['Aquello a lo que apunta una palabra se llama referente.', { luz: [0, 2] }],
            ['«Pero» une dos ideas y avisa que la segunda choca con la primera.', { luz: [5, 6, 7], sello: { 6: 'une' } }],
            ['A las palabras que unen se les llama conectores.', { luz: [6] }],
            ['El sentido de cada palabra se mira dentro de su oración.', {}],
          ], 'Unas palabras nombran, otras apuntan a su referente y los conectores unen ideas.'),
        margen('Pon al margen qué trabajo hace lo escrito en cada renglón.',
          [['sin embargo'], ['ventana'], ['ella']], ['apunta', 'une ideas', 'nombra una cosa'], [1, 2, 0],
          'Piensa: ¿dice qué cosa es, señala a alguien ya dicho o enlaza dos ideas?', '«Sin embargo» une ideas, «ventana» nombra una cosa y «ella» apunta a alguien.')],
    ],
    luego: {
      'La palabra en su lugar': [
        ['Paso a paso: cambiar sin romper',
          mira('Para **reemplazar** una palabra, pon la opción en su sitio y lee la oración entera. A veces es una frase.',
            { letras: ['·', 'a', 'b', 'c'], paras: suelto(['Nuestro equipo encabeza la tabla del torneo.', 'dibuja', 'va de primero en', 'tapa']) }, [
              ['Piden otra forma de decir «encabeza» sin cambiar lo que se cuenta.', { luz: [0] }],
              ['La respuesta puede ser una sola palabra o un grupo de palabras.', { luz: [1, 2, 3] }],
              ['«Dibuja la tabla» se puede decir, pero cuenta algo distinto.', { luz: [0, 1], nota: { 1: 'otra idea' } }],
              ['«Tapar» la tabla es cubrirla: cambia por completo la idea.', { luz: [0, 3], nota: { 3: 'otra idea' } }],
              ['«Va de primero en la tabla» dice justo lo que se quería decir.', { luz: [0, 2], nota: { 2: 'encaja' } }],
              ['Tacha la palabra, pon la opción y lee la oración en voz baja.', {}],
            ], 'La buena puede ser una frase: se prueba dentro de la oración y no cambia lo que cuenta.'),
          margen('El verbo «sacar» cambia de sentido. Pon al margen qué significa en cada oración.',
            suelto(['Mi hermano saca la basura en la noche.', 'La turista sacó una foto del río.', 'Daniel sacó buena nota en música.']), ['obtuvo', 'lleva afuera', 'tomó'], [1, 2, 0],
            'Prueba cada opción en la oración y léela completa: alguna no tiene sentido ahí.', 'La basura se lleva afuera, la foto se toma y la nota se obtiene.')],
      ],
      'Hilos hacia atrás': [
        ['Paso a paso: descartar candidatos',
          mira('Cuando hay **varios candidatos**, primero se descarta por género y número y después se prueba el sentido.',
            { paras: [['Los pescadores', 'dejaron', 'las redes', 'junto', 'al bote.'], ['Estas', 'estaban rotas.', 'Ellos', 'las remendaron.']] }, [
              ['Hay tres candidatos: los pescadores, las redes y el bote.', { luz: [0, 2, 4] }],
              ['«Estas» es femenino y plural. Solo «las redes» coincide.', { luz: [2, 5], sello: { 5: 'las redes' } }],
              ['«Ellos» es masculino y plural: son los pescadores.', { luz: [0, 7], sello: { 7: 'pescadores' } }],
              ['El bote es masculino, pero es uno solo: queda descartado.', { luz: [4] }],
              ['Prueba: «las redes estaban rotas». La oración tiene sentido.', { luz: [2, 6] }],
              ['Si dos candidatos coinciden, decide el sentido: ¿quién puede hacer eso?', {}],
            ], 'Descarta por género y número; si quedan dos, pregunta cuál puede hacer lo que se dice.'),
          toca('«Julián le mostró el dibujo a su bebé. Este, que apenas gatea, quiso comérselo». Subraya a quién apunta **«Este»**.',
            [['Julián', 'le mostró', 'el dibujo', 'a su bebé.', 'Este, que apenas gatea,', 'quiso comérselo.']], [3],
            'Ese candidato no encaja. Piensa en quién apenas gatea.', 'Quien apenas gatea es el bebé: «Este» apunta a él.', { quietos: [1, 4, 5] })],
      ],
      'Bisagras y signos': [
        ['Paso a paso: qué hace la segunda idea',
          mira('Antes de buscar el conector, di qué hace la **segunda idea**: ¿choca, resulta o se suma a la primera?',
            { letras: ['1', '2', '3'], paras: [['Entrenó todo el mes;', '___', 'llegó de último.'], ['Llovió toda la noche,', '___', 'la cancha amaneció encharcada.'], ['Para dormir bien, apague el radio.', '___', 'cene temprano.']] }, [
              ['Entrenar mucho y llegar de último chocan: va una palabra que opone.', { luz: [0, 2], sello: { 1: 'pero' } }],
              ['La cancha mojada resulta de la lluvia: va «así que», que trae el resultado.', { luz: [3, 5], sello: { 4: 'así que' } }],
              ['Cenar temprano es otro consejo del mismo lado: va «además».', { luz: [6, 8], sello: { 7: 'además' } }],
              ['Cuidado: «porque» trae la causa y «así que», el resultado.', { luz: [3, 5] }],
              ['«La cancha se encharcó porque llovió»: ahora la causa va detrás.', { luz: [3, 5] }],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
            ], 'Choca: pero, sin embargo. Resulta: así que, por eso. Suma: además. La causa va tras «porque».'),
          margen('Pon al margen el conector que une las dos ideas de cada renglón.',
            suelto(['Hubo trancón; ___, llegamos tarde.', 'Compre arroz; ___, traiga sal.', 'Hacía mucho frío; ___, salió sin saco.']), ['sin embargo', 'por eso', 'además'], [1, 2, 0],
            'Di primero si las dos ideas chocan, si una resulta de la otra o si se suman.', 'Llegar tarde resulta del trancón, la sal se suma y salir sin saco choca con el frío.')],
        ['Paso a paso: signos con oficio',
          mira('Cada **signo** hace un trabajo. Por ejemplo, el paréntesis agrega un dato y las comillas marcan palabras.',
            { paras: suelto(['La junta (elegida en enero) pidió más luz.', 'La empresa llamó «mejora» a subir el precio.', '«Volveré en diciembre», prometió Ana.']) }, [
              ['Los signos son marcas que organizan lo escrito.', {}],
              ['El paréntesis encierra una aclaración: un dato extra sobre la junta.', { luz: [0], nota: { 0: 'aclara' } }],
              ['Sin el paréntesis, la oración sigue completa.', { luz: [0] }],
              ['En «mejora», el autor repite la palabra de otro y duda de ella.', { luz: [1], nota: { 1: 'toma distancia' } }],
              ['Aquí las comillas citan: son las palabras exactas de Ana.', { luz: [2], nota: { 2: 'cita' } }],
              ['Ante unas comillas pregunta: ¿diría eso el autor con su propia voz?', { luz: [1, 2] }],
              ['Además, el punto cierra la idea y la coma marca una pausa corta.', {}],
            ], 'El paréntesis aclara; las comillas citan o toman distancia; el punto cierra la idea.'),
          margen('Pon al margen qué hacen el paréntesis o las comillas de cada oración.',
            suelto(['Don Beto vendió su «tesoro»: una olla abollada.', 'El pozo (que antes daba agua) está seco.', '«Nos vemos el lunes», dijo el profesor.']), ['aclara', 'toma distancia', 'cita palabras'], [1, 0, 2],
            'Mira si el signo agrega un dato, copia lo que alguien dijo o marca una palabra dudosa.', 'Una olla abollada es un dudoso tesoro; el paréntesis aclara y la tercera cita.')],
      ],
      'Más difícil: el sinónimo que no encaja': [
        ['Paso a paso: para qué está cada oración',
          mira('Ahora cada oración se mira por su **oficio**: ¿presenta un caso, dice para qué sirve algo, compara o aconseja?',
            { paras: suelto(['Rosalba, la tendera de la esquina, vende hielo.', 'Un termómetro sirve para saber si hay fiebre.', 'Desde que arreglaron la nevera, el queso no se daña.', 'Es mejor cerrar bien la puerta de la nevera.']) }, [
              ['Una persona precisa, con nombre y lugar: es un caso concreto.', { luz: [0], nota: { 0: 'un caso' } }],
              ['Concreto significa preciso: se puede señalar quién, dónde o cuándo.', { luz: [0] }],
              ['«Sirve para» dice la utilidad de una cosa.', { luz: [1], nota: { 1: 'para qué sirve' } }],
              ['«Desde que arreglaron» marca antes y ahora: es el resultado de un cambio.', { luz: [2], nota: { 2: 'resultado' } }],
              ['«Es mejor» recomienda qué hacer: es un consejo.', { luz: [3], nota: { 3: 'consejo' } }],
              ['Los verbos y las primeras palabras delatan el trabajo de cada oración.', {}],
            ], 'Caso: alguien preciso. Utilidad: para qué sirve. Resultado: antes y ahora. Consejo: qué hacer.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Lo recomendable es lavarse las manos antes de cocinar.', 'En la tienda de Joel, el lunes se agotó el hielo.', 'La brújula ayuda a encontrar el norte.', 'Tras la poda del árbol, entra más luz al salón.']),
            ['un caso preciso', 'para qué sirve', 'resultado de un cambio', 'un consejo'], [3, 0, 1, 2],
            'Una oración tiene otro oficio. Busca quién y cuándo, la utilidad, el antes y después o la recomendación.', 'Lavarse es consejo, la tienda es caso, la brújula tiene utilidad y la poda trae un resultado.')],
        ['Paso a paso: poner a prueba una apuesta',
          mira('Una **apuesta** es una idea que alguien supone. Se busca en el texto la oración que la **desmiente**.',
            { paras: suelto(['El municipio instaló un semáforo en la esquina.', 'El primer día algunos choferes se quejaron.', 'Un mes después, la fila de carros era más corta que antes.', 'Los peatones cruzan con más calma.']) }, [
              ['Alguien apuesta: «Con el semáforo, las filas serán más largas».', {}],
              ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
              ['La queja de los choferes no mide las filas: no desmiente nada.', { luz: [1] }],
              ['La calma de los peatones es otro asunto: no habla de filas.', { luz: [3] }],
              ['La tercera habla de la fila misma y dice lo contrario: desmiente.', { luz: [2], sello: { 2: 'desmiente' } }],
              ['Busca la oración que trata exactamente de lo mismo que la apuesta.', { luz: [2] }],
            ], 'Desmiente la oración que habla justo de lo que la apuesta supone y afirma lo contrario.'),
          toca('Apuesta: «Sin tareas los viernes, los niños leerán menos». Subraya la oración que la **desmiente**.',
            suelto(['Los maestros dejaron de poner tareas los viernes.', 'Al principio, algunas familias dudaban.', 'Ahora los niños dedican más rato a leer que antes.', 'El viernes se celebra el día del deporte.']), [2],
            'Esa oración no dice cuánto leen. Busca la que habla de lectura.', 'La apuesta decía que leerían menos y el texto cuenta que ahora leen más.')],
        ['Paso a paso: tumbar opciones falsas',
          mira('Una opción falsa se tumba con **la oración que la desmiente**. Las trampas cambian un dato, un dueño o la fuerza.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La banda del colegio ensaya los sábados.', 'La junta de padres compró los tambores nuevos.', 'A veces la banda toca en el parque.', 'La banda ensaya los domingos.', 'La rectora compró los tambores.', 'La banda siempre toca en el parque.']) }, [
              ['Toma la palabra clave de la opción y busca qué dice el texto sobre ella.', { luz: [3, 4, 5] }],
              ['La a cambia un dato: el texto dice sábados, no domingos.', { luz: [0, 3], nota: { 3: 'cambia el dato' } }],
              ['La b cambia de dueño: compró la junta, no la rectora.', { luz: [1, 4], nota: { 4: 'cambia quién' } }],
              ['La c cambia «a veces» por «siempre»: agranda lo dicho.', { luz: [2, 5], nota: { 5: 'agranda' } }],
              ['Cada opción cayó con una oración distinta del texto.', { luz: [0, 1, 2] }],
              ['Cuando haya cuatro, la que quede en pie es la que el texto sostiene.', {}],
            ], 'Cada opción falsa cae con una oración: mira si cambió el dato, el dueño o la fuerza.'),
          margen('«El parque tiene dos canchas. El alcalde prometió arreglar una en julio». Pon a cada opción su trampa.',
            suelto(['El alcalde prometió arreglar todas las canchas.', 'El parque tiene cinco canchas.', 'La junta prometió el arreglo.']), ['cambia el dato', 'cambia quién', 'agranda'], [2, 0, 1],
            'Compara cada opción con las dos oraciones: ¿cambió un número, una persona o la medida?', '«Todas» agranda, «cinco» cambia el dato y «la junta» cambia quién prometió.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con palabras y referencias',
        mira('Tres **errores** que se repiten: el nombre más cercano, el sentido más conocido y adivinar por el sonido.',
          { paras: [['Las tías trajeron un pastel con velas.', 'Todos lo probaron.'], ['El juez falló a favor de la vecina.'], ['Quiso ir; sin embargo, no pudo.']] }, [
            ['Error 1: tomar el nombre más cercano. «Lo» no son las velas: es el pastel.', { luz: [0, 1] }],
            ['Velas es femenino y plural; «lo» es masculino y singular.', { luz: [0, 1] }],
            ['Error 2: usar el sentido más conocido. Aquí «falló» es decidió, no se equivocó.', { luz: [2] }],
            ['Error 3: adivinar un conector por cómo suena.', { luz: [3] }],
            ['«Sin embargo» no habla de embargar o quitar bienes: significa «pero».', { luz: [3] }],
            ['El remedio es el mismo: probar la palabra dentro de su oración.', {}],
          ], 'No elijas por cercanía, por costumbre ni por sonido: prueba cada palabra en su oración.'),
        toca('«Los alumnos pusieron las sillas junto a los pupitres y después las barnizaron». Subraya a qué apunta **«las»**.',
          [['Los alumnos', 'pusieron', 'las sillas', 'junto a los pupitres', 'y después las barnizaron.']], [2],
          'No tomes lo más cercano: mira género y número.', '«Las» es femenino y plural: apunta a las sillas, no a los pupitres.', { quietos: [1, 4] })]],
    },
    practica: {
      'Paso a paso: cambiar sin romper': ['cambia-palabra'],
      'Paso a paso: descartar candidatos': ['tira-referente'],
      'Paso a paso: qué hace la segunda idea': ['bisagras'],
      'Paso a paso: signos con oficio': ['signo-oficio'],
      'Paso a paso: para qué está cada oración': ['pista-tipo'],
      'Paso a paso: poner a prueba una apuesta': ['comprueba-apuesta'],
      'Paso a paso: tumbar opciones falsas': ['descarta-prueba'],
    },
    cierre: 'La palabra se prueba en su oración, el referente por género, número y sentido, y toda opción falsa cae con el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-bases.js
// Lecciones muy detalladas del mundo «icf-sc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para quien
// casi no sabe nada. Antes de cada ejercicio hay un ejemplo despacio con otros datos, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 30, c, 7) + K.t(78, y + 20, a, 's') + K.r(150, y, 182, 30, 'fn', 7) + K.t(241, y + 20, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });

  // ------------------------------------------------------------------------------------------------ lección 1: el tiempo
  // Raya del tiempo: v.m marcas [año, rótulo, 1 si va arriba]; v.k cuántas se ven; llave del año v.a al v.b con su rótulo v.d.
  const raya = (v, K) => {
    const X = a => 28 + (a - v.lo) / (v.hi - v.lo) * 284, Y = 112;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(16, Y, 324, Y, 'lm');
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) h += K.l(X(a), Y - 5, X(a), Y + 5, 'lm') + K.t(X(a), Y + 22, a, 's tm');
    if (v.d) h += K.l(X(v.a), 58, X(v.b), 58, 'lg') + K.l(X(v.a), 58, X(v.a), 68, 'lg') + K.l(X(v.b), 58, X(v.b), 68, 'lg') + K.t((X(v.a) + X(v.b)) / 2, 48, v.d, 's tg');
    v.m.slice(0, Math.round(v.k)).forEach(([a, r, arriba]) => { h += K.c(X(a), Y, 6, 'ff') + K.t(X(a), arriba ? Y - 20 : Y + 46, r, 's'); });
    return h;
  };
  const RA = o => ({ dib: raya, v: { t: '', m: [], k: 0, a: o.lo, b: o.lo, d: '', ...o }, alto: 176 });
  // Letras romanas en baldosas: v.l [letra, valor, clase].
  const romano = (v, K) => {
    const w = 60, x0 = 170 - v.l.length * w / 2;
    let h = K.t(170, 24, v.t || '', 'ta');
    v.l.forEach(([letra, val, cls], i) => { const x = x0 + i * w; h += K.f(Math.min(1, v.k - i), K.r(x + 4, 42, w - 8, 50, cls || 'fa', 8) + K.t(x + w / 2, 76, letra, 'B') + K.t(x + w / 2, 114, val, 's')); });
    return h + K.t(170, 150, v.r || '', 'b tg');
  };

  xpDetalla('icf-sc-bases-1', {
    antes: [
      ['Desde cero: hechos y fechas',
        xpMira('dibujo', 'Empecemos desde cero. La historia cuenta **hechos**, cosas que pasaron, y para ordenarlos mira su **fecha**.', TA([['hecho', 'algo que ya pasó'], ['año', 'doce meses seguidos'], ['fecha', 'cuándo pasó algo'], ['Constitución', 'ley principal de un país']]), [
          ['Un hecho es algo que ya pasó: tu nacimiento, una fiesta del barrio o una batalla.', { k: 1, on: 1 }],
          ['Un año son doce meses, de enero a diciembre. Cuando acaba, empieza otro.', { k: 2, on: 2 }],
          ['La fecha de un hecho dice cuándo ocurrió. En historia, muchas veces basta el año.', { k: 3, on: 3 }],
          ['Los años se numeran en fila a partir del año 1. En esta cuenta no hay año 0.', { on: 0, r: 'año 1, 2, 3… hasta hoy' }],
          ['Un hecho importante puede ser estrenar una Constitución: la ley principal de un país.', { k: 4, on: 4, r: '' }],
          ['Con las fechas podemos decir qué pasó primero y qué pasó después.', { on: 0, r: 'primero y después' }],
        ], 'Un hecho es algo que pasó y su fecha dice cuándo. Los años se cuentan en fila desde el año 1.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['se estrenó un puente', '«fue en 1944»', 'manda sobre las leyes'], ['un hecho', 'la fecha', 'la Constitución'], ['la fecha', 'la Constitución', 'un mapa', 'un hecho'], 'Una cosa es lo que ocurrió y otra, el momento en que ocurrió.'),
          'Hecho: lo que pasó. Fecha: cuándo. Constitución: la ley principal.')],
      ['Desde cero: antiguo y reciente',
        xpMira('dibujo', 'Dos palabras clave: algo **antiguo** pasó hace mucho; algo **reciente** pasó hace poco. El número del año lo delata.', RA({ lo: 1900, hi: 2000, cada: 20, m: [[1912, 'tienda', 1], [1968, 'colegio', 1]] }), [
          ['Esta raya representa el paso del tiempo: avanza de izquierda a derecha.', { t: 'el tiempo avanza' }],
          ['En 1912 abrió la primera tienda de un pueblo.', { k: 1, t: 'tienda: 1912' }],
          ['En 1968 abrió el colegio. El número 1968 es más grande que 1912.', { k: 2, t: 'colegio: 1968' }],
          ['Lo más antiguo es lo que tiene el número de año más pequeño.', { t: 'antiguo: número menor' }],
          ['Lo más reciente es lo que tiene el número de año más grande.', { t: 'reciente: número mayor' }],
          ['Entonces la tienda es más antigua y el colegio, más reciente.', { t: 'tienda antes que colegio' }],
        ], 'Año menor: más antiguo, a la izquierda. Año mayor: más reciente, a la derecha.'),
        xpHaz('fichas', 'Tres casas se construyeron en años distintos. Pon cada año donde va.', ficha(['la más antigua', 'la del medio', 'la más reciente'], ['1790', '1874', '1952'], ['1874', '1952', '1790'], 'Compara los números: el menor es el más antiguo.'),
          '1790 es el número menor y 1952, el mayor.')],
      ['Desde cero: leer números romanos',
        xpMira('dibujo', 'Los siglos se escriben con **números romanos**: letras que valen cantidades. Aquí bastan tres: **I**, **V** y **X**.', { dib: romano, v: { t: '', l: [['I', '1'], ['V', '5'], ['X', '10']], k: 0, r: '' }, alto: 170 }, [
          ['La I vale uno, la V vale cinco y la X vale diez.', { k: 3, t: 'tres letras' }],
          ['Si la letra menor va después, se suma: VII es 5 y 1 y 1.', { l: [['V', '5'], ['I', '1'], ['I', '1']], r: 'VII = 7', t: 'sumar' }],
          ['Si la I va antes de la V, se resta: IV es 5 menos 1.', { l: [['I', '−1', 'ff'], ['V', '5']], r: 'IV = 4', t: 'restar' }],
          ['Lo mismo con la X: IX es 10 menos 1, o sea 9.', { l: [['I', '−1', 'ff'], ['X', '10']], r: 'IX = 9' }],
          ['Para el 13 se pone una X y después tres I.', { l: [['X', '10'], ['I', '1'], ['I', '1'], ['I', '1']], k: 4, r: 'XIII = 13', t: 'sumar' }],
          ['Y XIX es una X seguida de IX: 10 más 9, o sea 19.', { l: [['X', '10'], ['I', '−1', 'ff'], ['X', '10']], k: 3, r: 'XIX = 19', t: 'sumar y restar' }],
        ], 'I es 1, V es 5 y X es 10. Una letra menor detrás suma; una I delante de V o X resta.'),
        xpHaz('fichas', 'Pon a cada número romano su valor.', ficha(['XIV', 'XVI', 'XII'], ['14', '16', '12'], ['16', '15', '12', '14', '17'], 'Mira dónde está la I: delante de la V resta; detrás, suma.'),
          'XIV es 10 más 4; XVI, 10 más 6; XII, 10 más 2.')],
    ],
    previo: {
      'El siglo de un año': [['Paso a paso: por qué se suma uno',
        xpMira('dibujo', 'Antes del truco, entendamos **de dónde sale**. Contemos los siglos desde el primero, de cien en cien.', TA([['años 1 a 100', 'siglo I'], ['101 a 200', 'siglo II'], ['201 a 300', 'siglo III'], ['301 a 400', 'siglo IV']]), [
          ['Los primeros cien años, del 1 al 100, forman el siglo I.', { k: 1, on: 1 }],
          ['En el año 150 ya pasó un siglo completo y vas en el segundo, el II.', { k: 2, on: 2, r: '150: pasó 1, vas en el 2' }],
          ['En el año 250 pasaron dos siglos completos: vas en el III.', { k: 3, on: 3, r: '250: pasaron 2, vas en el 3' }],
          ['En el año 350 pasaron tres completos: vas en el IV. Siempre uno más.', { k: 4, on: 4, r: '350: pasaron 3, vas en el 4' }],
          ['Es como la edad: con 15 años cumplidos estás viviendo tu año número 16.', { on: 0, r: 'completos + 1' }],
          ['En un año de tres cifras, la primera dice los siglos completos: 850 es del IX.', { r: '850: 8 + 1 = 9, siglo IX' }],
        ], 'Las primeras cifras cuentan los siglos completos y tú vas en el siguiente: por eso se suma uno.'),
        xpHaz('fichas', 'Pon a cada año de tres cifras su siglo.', ficha(['año 450', 'año 720', 'año 130'], ['V', 'VIII', 'II'], ['VIII', 'IV', 'II', 'V', 'VII', 'I'], 'La primera cifra son los siglos que ya pasaron. ¿En cuál vas?'),
          '4 + 1 = V, 7 + 1 = VIII y 1 + 1 = II.')]],
    },
    luego: {
      'Desde cero: año, década y siglo': [['Paso a paso: dónde empieza y dónde termina',
        xpMira('dibujo', 'Un siglo y una década son tramos con **primer año** y **último año**, y no empiezan igual. Veamos despacio.', RA({ lo: 1200, hi: 1300, cada: 20, m: [[1201, 'empieza', 1], [1300, 'termina', 1]] }), [
          ['El siglo I empezó en el año 1 y terminó en el 100.', { t: 'siglo I: del 1 al 100' }],
          ['El siglo XIII empieza en 1201: un año que termina en 01.', { k: 1, t: 'siglo XIII' }],
          ['Y termina cien años después, en 1300: un año que termina en 00.', { k: 2, a: 1201, b: 1300, d: 'cien años' }],
          ['La década va distinto: la de 1240 empieza en 1240 y termina en 1249.', { a: 1240, b: 1249, d: 'década de 1240', t: 'década de 1240' }],
          ['Cuenta con los dedos desde 1240 hasta 1249: son diez años justos.', { t: '1240 a 1249: diez años' }],
          ['El año 1250 ya abre la década siguiente.', { a: 1250, b: 1259, d: 'década de 1250', t: 'la siguiente' }],
        ], 'Siglo: del año terminado en 01 al terminado en 00. Década: del terminado en 0 al terminado en 9.'),
        xpHaz('fichas', 'Completa cada tramo de tiempo.', ficha(['el siglo XII', 'la década de 1780', 'duración de un siglo'], ['1101 a 1200', '1780 a 1789', '100 años'], ['1780 a 1789', '1100 a 1199', '100 años', '1101 a 1200', '1780 a 1790'], 'El siglo empieza en 01; la década empieza en 0 y acaba en 9.'),
          'Siglo XII: 1101 a 1200. Década de 1780: 1780 a 1789.')]],
      'El siglo de un año': [['Paso a paso: tres años, tres siglos',
        xpMira('dibujo', 'Hagamos el truco con **tres años**, sin prisa: tapa las dos últimas cifras, suma uno y escribe en romanos.', TA([['1273', '?'], ['1645', '?'], ['1688', '?']], { k: 3 }), [
          ['Año 1273. Primero tapa las dos últimas cifras: queda 12.', { on: 1, f: [['1273', 'queda 12'], ['1645', '?'], ['1688', '?']] }],
          ['A 12 se le suma 1 y da 13. En romanos: siglo XIII.', { f: [['1273', '12 + 1: siglo XIII'], ['1645', '?'], ['1688', '?']] }],
          ['Año 1645: quedan 16; más 1 son 17. Es del siglo XVII.', { on: 2, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '?']] }],
          ['Año 1688: también quedan 16. Cae en el mismo siglo que 1645.', { on: 3, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '16 + 1: siglo XVII']] }],
          ['Dos años distintos pueden compartir siglo: cada siglo guarda cien años.', { on: 0, r: 'varios años, un mismo siglo' }],
        ], 'Dos primeras cifras, más uno, en romanos. Años distintos pueden caer en el mismo siglo.'),
        xpHaz('fichas', 'Pon a cada año su siglo.', ficha(['año 1362', 'año 1534', 'año 1127'], ['XIV', 'XVI', 'XII'], ['XVI', 'XI', 'XII', 'XIII', 'XIV', 'XV'], 'Tapa las dos últimas cifras y suma uno a lo que queda.'),
          '13 + 1 = XIV, 15 + 1 = XVI y 11 + 1 = XII.')]],
      'Cuánto tiempo pasó': [['Paso a paso: restar años sin enredarse',
        xpMira('dibujo', 'Restar es hallar **cuánto falta** para ir de un número a otro. Con años se puede hacer por **saltos**.', RA({ lo: 1860, hi: 1940, cada: 20, m: [[1876, 'puente', 0], [1913, 'tren', 0]] }), [
          ['Un puente se hizo en 1876 y el tren llegó en 1913.', { k: 2, t: '¿cuántos años pasaron?' }],
          ['Primer salto: de 1876 hasta 1900. Son 24 años.', { a: 1876, b: 1900, d: '24 años', t: 'primer salto' }],
          ['Segundo salto: de 1900 hasta 1913. Son 13 años.', { a: 1900, b: 1913, d: '13 años', t: 'segundo salto' }],
          ['Sumamos los dos saltos: 24 más 13 son 37 años.', { a: 1876, b: 1913, d: '37 años', t: '24 + 13 = 37' }],
          ['Es lo mismo que restar 1913 menos 1876: el año reciente va primero.', { t: '1913 − 1876 = 37' }],
          ['Si solo te dan una década, la de 1910, el resultado es aproximado: unos 40 años.', { b: 1915, d: 'unos 40 años', t: 'con una década: aproximado' }],
        ], 'Resta el año antiguo al reciente. Si te enredas, salta hasta el año redondo y suma los saltos.'),
        xpHaz('fichas', 'Haz los saltos y pon cuántos años pasaron.', ficha(['de 1887 a 1904', 'de 1790 a 1806', 'de 1668 a 1700'], ['17 años', '16 años', '32 años'], ['16 años', '27 años', '32 años', '17 años', '42 años'], 'Salta primero hasta el año terminado en 00 y luego lo que falte.'),
          '13 + 4 = 17, 10 + 6 = 16 y de 1668 a 1700 hay 32.')]],
      'La línea de tiempo': [['Paso a paso: ordenar años y décadas',
        xpMira('dibujo', 'Un texto no siempre cuenta los hechos en orden. Para armar la línea, busca la **fecha** de cada uno y ubícalo.', RA({ lo: 1800, hi: 1900, cada: 20, m: [[1847, 'imprenta', 1], [1825, 'escuela', 0], [1862, 'molino', 0], [1884, 'puerto', 1]] }), [
          ['La imprenta llegó en 1847. La marcamos en la raya.', { k: 1, t: 'imprenta: 1847' }],
          ['La escuela es «de la década de 1820»: va entre 1820 y 1829.', { k: 2, a: 1820, b: 1829, d: 'años 20', t: 'va antes de la imprenta' }],
          ['«Los años 20» es otra forma de nombrar la década, aquí la de 1820.', { t: 'años 20 = década de 1820' }],
          ['El molino es de 1862: queda después de la imprenta.', { k: 3, d: '', t: 'molino: 1862' }],
          ['El puerto es de la década de 1880: queda de último.', { k: 4, a: 1880, b: 1889, d: 'años 80', t: 'puerto: década de 1880' }],
          ['Orden final, de izquierda a derecha: escuela, imprenta, molino y puerto.', { d: '', t: 'del más antiguo al más reciente' }],
        ], 'Anota la fecha de cada hecho; una década ocupa su tramo. Luego ordena de menor a mayor.'),
        xpHaz('fichas', 'Ordena: la fuente es de 1858, el estadio de la década de 1870 y el hospital de 1834.', ficha(['primero', 'segundo', 'tercero'], ['el hospital', 'la fuente', 'el estadio'], ['la fuente', 'el estadio', 'el hospital'], 'Ubica cada fecha: el número menor va primero.'),
          '1834, luego 1858 y al final la década de 1870.')],
      ['Las épocas de la historia de Colombia',
        xpMira('dibujo', 'Los historiadores parten el tiempo en **épocas** o **periodos**: tramos largos que tienen algo en común y un nombre.', TA([['antes de 1500', 'pueblos originarios'], ['hacia 1500 a 1550', 'la Conquista'], ['hacia 1550 a 1810', 'la Colonia'], ['1810 a 1819', 'la Independencia'], ['después de 1819', 'la República']], { al: 34 }), [
          ['Antes de 1500 aquí vivían pueblos originarios, como los muiscas y los taironas.', { k: 1, on: 1 }],
          ['Al llegar los españoles vino la Conquista: se tomaron estas tierras por la fuerza.', { k: 2, on: 2 }],
          ['Después vino la Colonia: España gobernó estas tierras hasta comienzos del siglo XIX.', { k: 3, on: 3 }],
          ['La Independencia fue la lucha para dejar de depender de España.', { k: 4, on: 4 }],
          ['Luego el país empezó a gobernarse por sí mismo: la República, que llega hasta hoy.', { k: 5, on: 5 }],
          ['«Hacia» avisa que el año es aproximado: las épocas no cambian en un solo día.', { on: 0, r: 'hacia = más o menos' }],
          ['Un hecho también se ubica por su siglo: algo de 1946 es del siglo XX.', { r: '1946: siglo XX' }],
        ], 'Conquista, Colonia, Independencia y República. El año de un hecho dice en qué época cae.'),
        xpHaz('fichas', '¿De qué periodo es cada hecho? Un virreinato era una gran región que España gobernaba por medio de un virrey.', ficha(['virreinato, 1717', 'Pantano de Vargas, 1819', 'voto femenino, 1957'], ['la Colonia', 'la Independencia', 'el siglo XX'], ['el siglo XX', 'la Colonia', 'la Conquista', 'la Independencia'], 'Busca en qué tramo de años cae cada fecha.'),
          '1717 es de la Colonia, la batalla de 1819 de la Independencia y 1957 del siglo XX.')]],
      'Más difícil: los años que terminan en 00': [['Paso a paso: desmentir una fecha',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba que una afirmación es falsa. La prueba es una oración que choca con ella.', { paras: [['«El siglo XX empezó en 1900».'], ['El año 1900 fue el último del siglo XIX.', 'Una escuela del pueblo abrió ese año.', 'El calendario siguió su marcha.']] }, [
          ['Alguien apuesta esto. Primero entiende bien qué está afirmando.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Asegura que 1900 fue el primer año del siglo XX.', { luz: [0] }],
          ['La primera oración de abajo dice que 1900 fue el último año del siglo XIX.', { luz: [1] }],
          ['Un año no puede cerrar el XIX y abrir el XX a la vez: esa es la prueba.', { luz: [1], nota: { 1: 'la prueba' } }],
          ['La de la escuela habla de 1900, pero no dice cuándo empieza el siglo.', { luz: [2] }],
          ['Repetir el mismo año no basta: la prueba tiene que contradecir la apuesta.', { luz: [1] }],
        ], 'Para desmentir, busca la oración que no puede ser cierta al mismo tiempo que la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «la década de 1850 terminó en 1860». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['La década de 1850 trajo un camino nuevo.'], ['Esa década va de 1850 a 1859.'], ['En 1860 se abrió una droguería.']], pista: 'Busca la oración que dice cuál fue el último año de la década.' },
          'Si la década va hasta 1859, no pudo terminar en 1860.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Sobre un texto, una frase puede estar **escrita**, **deducirse** de lo escrito o no tener de dónde salir.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El teatro del pueblo abrió en 1904.'], ['El mercado cubierto abrió en 1932.'], ['El teatro abrió en 1904.'], ['El teatro es más antiguo que el mercado.'], ['El teatro es más bonito que el mercado.']] }, [
          ['Arriba está el texto, marcado con T. Abajo hay tres frases para revisar.', { luz: [0, 1] }],
          ['La a repite lo que está escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de comparar 1904 con 1932.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['Deducir es sacar algo seguro a partir de lo escrito: comparando o restando.', { luz: [3] }],
          ['La c habla de belleza y el texto no dice nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['Restar también es deducir: entre las dos aperturas pasaron 28 años.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de comparar o restar. No está: no hay de dónde sacarlo.'),
        xpHaz('hoja', 'Texto: «El faro se encendió en 1866 y el muelle se terminó en 1890». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['El faro es más antiguo que el muelle.'], ['El faro era el más alto de la costa.'], ['El muelle se terminó en 1890.']], pista: 'Primero busca la frase que está escrita tal cual; luego, la que sale de comparar.' },
          'Comparar los años permite deducir; la altura no aparece; lo del muelle está escrito.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». La pregunta trae varias opciones que cumplen y una sola que **no**: esa se elige.', { letras: ['?', 'a', 'b', 'c', 'd'], paras: [['En el siglo XIX pasó todo esto, EXCEPTO:'], ['La Constitución de Cúcuta, en 1821.'], ['La ley que acabó con la esclavitud, en 1851.'], ['La fundación de Santa Marta, en 1525.'], ['El ferrocarril de Panamá, en 1855.']] }, [
          ['Lee la pregunta: pide lo que NO ocurrió en el siglo XIX.', { luz: [0] }],
          ['La a es de 1821: 18 más 1, siglo XIX. Esta sí cumple.', { luz: [1], nota: { 1: 'sí' } }],
          ['La b es de 1851 y la d de 1855: también son del XIX.', { luz: [2, 4], nota: { 2: 'sí', 4: 'sí' } }],
          ['La c es de 1525: 15 más 1, siglo XVI. No es del XIX.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que no cumple, la c. La llamamos la intrusa.', { luz: [3] }],
          ['Antes de marcar, relee: ¿piden la que cumple o la que no?', { luz: [0] }],
        ], 'Con EXCEPTO, revisa cada opción con su año y elige la única que no cumple.'),
        xpHaz('hoja', 'En la década de 1840 pasó todo esto, **excepto** una cosa. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Abrió una droguería en 1842.'], ['Se pintó el puente en 1847.'], ['Nació la banda de música en 1852.'], ['Se sembró una ceiba en 1840.']], pista: 'La década va de un año terminado en 0 a uno terminado en 9.' },
          '1852 ya es de la década de 1850.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira los **cuatro errores** más comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['1750: siglo XVII', '1750: siglo XVIII', 'ff'], ['1800: siglo XIX', '1800: siglo XVIII', 'ff'], ['década 1870 a 1880', 'década 1870 a 1879', 'ff'], ['1840 − 1905', '1905 − 1840 = 65', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: quedarse con las dos primeras cifras. A 17 le falta sumar uno.', { k: 1 }],
          ['Error dos: sumar uno a un año terminado en 00. El 1800 cierra el XVIII.', { k: 2 }],
          ['Error tres: alargar la década. La de 1870 acaba en 1879.', { k: 3 }],
          ['Error cuatro: restar al revés. El año reciente va primero.', { k: 4 }],
          ['Antes de marcar, revisa las cifras, el 00, la década y la resta.', { r: 'revisa antes de marcar' }],
        ], 'Suma uno, cuida los años en 00, cierra la década en 9 y resta el antiguo al reciente.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['1620 es del siglo XVI.'], ['La década de 1710 llega hasta 1720.'], ['1600 es del siglo XVI.'], ['De 1855 a 1870 pasaron 25 años.']], pista: 'Revisa una por una: la suma, la década, el año en 00 y la resta.' },
          '1600 termina en 00: es el último año del siglo XVI.')]],
    },
    practica: {
      'Paso a paso: dónde empieza y dónde termina': ['ajusta-alcance'],
      'Paso a paso: tres años, tres siglos': ['genero-o-cita'],
      'Paso a paso: ordenar años y décadas': ['pasos-del-proceso'],
      'Las épocas de la historia de Colombia': ['linea-vida'],
      'Paso a paso: desmentir una fecha': ['comprueba-apuesta'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Fechas, números romanos, décadas, siglos, restas, líneas de tiempo, épocas de Colombia y cómo comprobarlo en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el mapa
  // El salón visto desde arriba (v.c = 0) o una costa (v.c = 1).
  const salon = (v, K) => {
    let h = '';
    const k = Math.round(v.k);
    if (v.c < 0.5) {
      if (k >= 1) h += K.r(60, 14, 220, 150, 'fn', 4) + K.r(272, 106, 10, 34, 'ff', 2) + K.t(310, 128, 'puerta', 's');
      if (k >= 2) h += K.r(110, 22, 120, 9, 'fa', 2) + K.t(170, 50, 'tablero', 's');
      if (k >= 3) { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.r(92 + i * 62, 66 + j * 34, 32, 20, 'fg', 4); h += K.t(170, 146, 'pupitres', 's'); }
    } else h = K.r(30, 14, 140, 140, 'fa', 4) + K.r(170, 14, 140, 140, 'fo', 4) + K.l(170, 14, 170, 154, 'lg gr') + K.t(100, 88, 'mar') + K.t(240, 88, 'tierra') + K.t(170, 172, 'la costa', 'tg');
    return h + K.t(170, 194, v.r || '', 'ta');
  };
  // Plano de un pueblo: v.p cuántos lugares se ven; v.on lugar resaltado.
  const LUGARES = [[150, 100, 'plaza'], [150, 36, 'escuela'], [252, 100, 'mercado'], [56, 100, 'parque'], [150, 156, 'hospital'], [252, 40, 'biblioteca']];
  const plano = (v, K) => {
    let h = K.r(8, 6, 324, 190, 'fn', 10);
    LUGARES.forEach(([x, y, t], i) => { h += K.f(Math.min(1, v.p - i), K.c(x, y, 9, Math.round(v.on) === i + 1 ? 'fo' : 'fa') + K.t(x, y + 25, t, 's')); });
    return h + K.l(300, 142, 300, 170, 'lg') + K.l(286, 156, 314, 156, 'lg') + K.t(300, 138, 'N', 's tg') + K.t(300, 186, 'S', 's tm') + K.t(321, 161, 'E', 's tm') + K.t(278, 161, 'O', 's tm');
  };
  // Cuadro de convenciones: v.k cuántas filas; v.on la resaltada.
  const leyenda = (v, K) => {
    let h = K.t(170, 22, 'Convenciones', 'ta');
    ['ciudad', 'capital', 'río', 'carretera', 'frontera'].forEach((t, i) => {
      const y = 46 + i * 32;
      const s = [K.c(80, y, 7, 'fg'),
        K.p([[80, y - 11], [83, y - 3], [91, y - 3], [85, y + 2], [87, y + 10], [80, y + 5], [73, y + 10], [75, y + 2], [69, y - 3], [77, y - 3]], 'ff'),
        K.pl([[56, y + 3], [68, y - 5], [82, y + 4], [94, y - 4], [106, y + 2]], 'la gr'),
        K.l(56, y, 106, y, 'lf gr'),
        K.l(56, y, 70, y, 'lg gr') + K.l(76, y, 90, y, 'lg gr') + K.l(96, y, 106, y, 'lg gr')][i];
      h += K.f(Math.min(1, v.k - i), K.r(40, y - 14, 260, 28, Math.round(v.on) === i + 1 ? 'fo' : 'fn', 7) + s + K.t(140, y + 5, t, '', 'start'));
    });
    return h + K.t(170, 212, v.r || '', 'tg');
  };
  // Regla sobre el mapa: v.cm centímetros medidos con la escala 1 cm = 40 km.
  const medida = (v, K) => {
    const X = i => 26 + i * 36, cm = Math.round(v.cm);
    let h = K.t(170, 20, v.t || '', 'ta') + K.c(X(0), 54, 7, 'ff') + K.t(X(0), 40, 'A', 's');
    if (v.cm > 0.05) h += K.l(X(0), 54, X(v.cm), 54, 'la gr') + K.c(X(v.cm), 54, 7, 'ff') + K.t(X(v.cm), 40, 'B', 's');
    h += K.r(18, 70, 304, 28, 'fg', 4);
    for (let i = 0; i <= 8; i++) h += K.l(X(i), 70, X(i), 78, 'lm') + K.t(X(i), 93, i, 's');
    for (let i = 1; i <= cm; i++) h += K.t(X(i), 118, i * 40, 's ta');
    return h + K.t(170, 138, 'arriba: cm · abajo: km', 's tm') + K.t(170, 166, v.r || '', 'b tg');
  };
  // Esquema de vecinos de Colombia, sin escala: v.m muestra los mares; v.k cuántos países.
  const vecinos = (v, K) => {
    const caja = (x, y, w, t, c) => K.r(x - w / 2, y - 13, w, 26, c, 8) + K.t(x, y + 5, t, 's');
    let h = caja(170, 104, 104, 'Colombia', 'fo');
    h += K.f(v.m, caja(172, 28, 104, 'mar Caribe', 'fa') + caja(52, 104, 90, 'o. Pacífico', 'fa'));
    [[56, 52, 76, 'Panamá'], [284, 76, 88, 'Venezuela'], [280, 146, 72, 'Brasil'], [172, 176, 64, 'Perú'], [62, 156, 78, 'Ecuador']].forEach(([x, y, w, t], i) => { h += K.f(Math.min(1, v.k - i), caja(x, y, w, t, 'fg')); });
    return h + K.t(170, 212, v.r || '', 'ta');
  };

  xpDetalla('icf-sc-bases-2', {
    antes: [
      ['Desde cero: mirar desde arriba',
        xpMira('dibujo', 'Empecemos desde cero. Para entender un mapa, primero aprende a **mirar un lugar desde arriba**.', { dib: salon, v: { k: 0, c: 0, r: '' }, alto: 204 }, [
          ['Imagina tu salón visto desde el techo, como lo vería una mosca.', { k: 1, r: 'visto desde arriba' }],
          ['El tablero se ve como una raya delgada junto a una pared.', { k: 2 }],
          ['Cada pupitre se ve como un cuadrito. El orden de las cosas se conserva.', { k: 3, r: 'pequeño, pero en orden' }],
          ['Un territorio es una porción de tierra con sus aguas: un barrio o un país.', { r: 'territorio' }],
          ['La costa es la orilla donde la tierra se encuentra con el mar.', { c: 1, r: '' }],
          ['Dibujar un territorio desde arriba y en pequeño es hacer un mapa.', { r: 'eso es un mapa' }],
        ], 'Un mapa es un territorio visto desde arriba y dibujado más pequeño, sin perder el orden de las cosas.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['el suelo de tu barrio', 'donde llegan las olas', 'tu barrio en un papel'], ['territorio', 'costa', 'mapa'], ['costa', 'mapa', 'tablero', 'territorio'], 'Una palabra es el lugar real, otra su orilla y otra el dibujo.'),
          'Territorio: la tierra real. Costa: su orilla con el mar. Mapa: el dibujo.')],
    ],
    luego: {
      'Desde cero: qué es un mapa': [['Paso a paso: el título del mapa',
        xpMira('dibujo', 'El **título** es la frase que dice de qué trata el mapa. El mismo país puede tener muchos mapas distintos.', TA([['Ríos', 'por dónde corre el agua'], ['Vías', 'carreteras para viajar'], ['Población', 'dónde vive la gente'], ['Relieve', 'montañas y llanuras']], { t: 'título y para qué sirve' }), [
          ['Un mapa de ríos muestra por dónde corre el agua.', { k: 1, on: 1 }],
          ['Un mapa de vías muestra las carreteras: sirve para planear un viaje.', { k: 2, on: 2 }],
          ['Un mapa de población muestra dónde vive mucha gente y dónde poca.', { k: 3, on: 3 }],
          ['Un mapa de relieve muestra la forma del suelo: montañas y llanuras.', { k: 4, on: 4 }],
          ['Si buscas carreteras en un mapa de ríos, no las vas a encontrar.', { on: 0, r: 'cada mapa escoge qué mostrar' }],
          ['Por eso el título se lee antes que cualquier otra cosa.', { r: 'primero, el título' }],
        ], 'El título avisa qué muestra el mapa: así sabes si te sirve para tu pregunta.'),
        xpHaz('fichas', 'Pon el mapa que escogerías para cada pregunta.', ficha(['quieres ir a pescar', 'vas a viajar en bus', 'cuentas habitantes'], ['Ríos', 'Vías', 'Población'], ['Vías', 'Relieve', 'Población', 'Ríos'], 'Piensa qué dibuja cada mapa. Uno de los cuatro no se usa.'),
          'Para pescar, ríos; para el bus, vías; para los habitantes, población.')]],
      'Los puntos cardinales': [['Paso a paso: orientarse en un pueblo',
        xpMira('dibujo', 'Probemos la rosa en un **plano**, el mapa de un lugar pequeño. Hay que decir **desde dónde** se mira: aquí, desde la plaza.', { dib: plano, v: { p: 0, on: 0 }, alto: 200 }, [
          ['La plaza está en el centro. La rosa dice que el norte está arriba.', { p: 1, on: 1 }],
          ['La escuela está arriba de la plaza: queda al norte.', { p: 2, on: 2 }],
          ['El mercado está a la derecha: al oriente, el lado por donde sale el Sol.', { p: 3, on: 3 }],
          ['El parque está a la izquierda: al occidente, por donde el Sol se oculta.', { p: 4, on: 4 }],
          ['El hospital está abajo de la plaza: queda al sur.', { p: 5, on: 5 }],
          ['La biblioteca está arriba y a la derecha: queda al nororiente.', { p: 6, on: 6 }],
        ], 'Fija desde dónde miras: arriba norte, abajo sur, derecha oriente e izquierda occidente.'),
        xpHaz('dibujo', 'Mirando desde la plaza, arrastra el punto a un lugar que quede al **suroccidente**.', { dib: plano, v: { p: 6, on: 0, x: 200, y: 72 }, alto: 200,
          cumple: v => v.x <= 120 && v.y >= 128, sol: { x: 80, y: 160 },
          manijas: [{ k: ['x', 'y'], min: [20, 18], max: [320, 184], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }],
          dice: v => (v.x <= 120 && v.y >= 128 ? 'Está al suroccidente.' : 'Sur y occidente a la vez: combina las dos direcciones.'), pista: 'El sur está abajo y el occidente, a la izquierda.' },
          'Suroccidente es abajo y a la izquierda de la plaza.')]],
      'Colombia en el mapa': [['Paso a paso: costas y fronteras',
        xpMira('dibujo', 'Un país **limita** con lo que lo toca: con el mar tiene **costa** y con otro país, **frontera**. Veamos uno por uno.', { dib: vecinos, v: { m: 0, k: 0, r: '' }, alto: 222 }, [
          ['Este esquema no tiene escala: solo muestra qué hay a cada lado.', { r: 'esquema sin escala' }],
          ['Al norte está el mar Caribe y al occidente, el océano Pacífico.', { m: 1, r: 'dos mares' }],
          ['Fronteras de tierra: Panamá al noroccidente y Venezuela al oriente.', { k: 2, r: 'dos vecinos' }],
          ['Siguen Brasil al suroriente y Perú al sur.', { k: 4, r: 'cuatro vecinos' }],
          ['Y Ecuador al suroccidente. Por tierra son cinco vecinos en total.', { k: 5, r: 'cinco vecinos por tierra' }],
          ['Los mares no se cuentan como países: allí el país tiene costas.', { r: 'costas y fronteras' }],
          ['Una pregunta con EXCEPTO pide la intrusa: el país que no está en la lista.', { r: 'EXCEPTO: el que no está' }],
        ], 'Dos mares dan las costas; Panamá, Venezuela, Brasil, Perú y Ecuador, las fronteras de tierra.'),
        xpHaz('hoja', 'Todos estos limitan por tierra con Colombia, **excepto** uno. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Perú'], ['Ecuador'], ['Argentina'], ['Venezuela']], pista: 'Repasa los cinco vecinos, empezando por el noroccidente.' },
          'Argentina está lejos, en el sur del continente.')]],
      'Regiones y departamentos': [['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre lugares, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La Loma queda a la orilla de un río.'], ['Por ese río pasan lanchas todo el año.'], ['A La Loma se puede llegar en lancha.'], ['La Loma está junto a un río.'], ['La Loma es un pueblo muy grande.']] }, [
          ['Leemos el texto, marcado con T, y luego revisamos tres frases.', { luz: [0, 1] }],
          ['La b está escrita casi igual: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
          ['La a no está escrita, pero sale de juntar dos datos: río y lanchas.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
          ['Deducir es llegar a algo seguro uniendo lo escrito, sin inventar datos.', { luz: [2] }],
          ['La c habla del tamaño y nadie lo menciona: no está.', { luz: [4], nota: { 4: 'no está' } }],
          ['Que algo pueda ser verdad en la vida real no significa que el texto lo diga.', { luz: [4] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir datos del texto. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «Sol Alto está en la montaña, a 2 900 metros de altura, y allí hace frío». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 0, 1], paras: [['Sol Alto tiene mil habitantes.'], ['En Sol Alto hace frío.'], ['Para ir de la playa a Sol Alto hay que subir.']], pista: 'Busca primero la frase escrita; luego, la que sale de pensar en la altura.' },
          'El frío está escrito, la subida se deduce de la altura y de los habitantes no se dice nada.')],
      ['Casi siempre no es siempre',
        xpMira('hoja', 'Una frase puede sonar igual al texto y decir **otra cosa**. Vigila palabras como «todos», «siempre», «casi» y «algunos».', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la costa casi siempre hace calor.'], ['Algunas ciudades del país tienen puerto.'], ['En la costa siempre hace calor.'], ['Todas las ciudades del país tienen puerto.'], ['Hay ciudades del país con puerto.']] }, [
          ['«Siempre» no deja excepciones; «casi siempre» sí deja algunas.', { luz: [0] }],
          ['La a borró el «casi»: dice más de lo que dice el texto.', { luz: [0, 2], nota: { 2: 'no lo dice' } }],
          ['«Algunas» es una parte. La b la cambió por «todas»: exagera.', { luz: [1, 3], nota: { 3: 'exagera' } }],
          ['La c usa otras palabras, pero dice lo mismo que el texto.', { luz: [1, 4], nota: { 4: 'lo dice' } }],
          ['Hay frases que suenan ciertas y el texto ni las menciona: tampoco cuentan.', { luz: [] }],
          ['La prueba es señalar con el dedo la oración del texto que respalda la frase.', { luz: [1] }],
        ], 'Compara palabra por palabra: «todos» y «siempre» dicen más que «algunos» y «casi siempre».'),
        xpHaz('hoja', 'El texto dice: «Muchos pueblos del Llano crían ganado». Toca la frase que **sí** dice lo mismo.', { modo: 'toca', meta: [1], paras: [['Todos los pueblos del Llano crían ganado.'], ['Bastantes pueblos llaneros crían ganado.'], ['Solo en el Llano se cría ganado.'], ['El mejor ganado es el del Llano.']], pista: '«Muchos» no es «todos» ni «solo», y tampoco compara calidades.' },
          '«Bastantes» conserva la idea de «muchos».')]],
      'Más difícil: dónde queda una cosa respecto a otra': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['sumar la escala', 'se multiplica', 'ff'], ['derecha: occidente', 'derecha: oriente', 'ff'], ['región = depto.', 'son divisiones distintas', 'ff'], ['adivinar símbolos', 'leer las convenciones', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: sumar centímetros y kilómetros. Con la escala se multiplica.', { k: 1 }],
          ['Error dos: cruzar los lados. Con el norte arriba, la derecha es oriente.', { k: 2 }],
          ['Error tres: confundir región natural con departamento, que se abrevia «depto.».', { k: 3 }],
          ['Error cuatro: adivinar un símbolo sin mirar las convenciones.', { k: 4 }],
          ['Y recuerda mirar desde qué lugar te preguntan la dirección.', { r: '¿desde dónde miras?' }],
        ], 'Multiplica con la escala, cuida oriente y occidente, distingue las divisiones y lee las convenciones.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['Con 1 cm = 60 km, 2 cm son 62 km.'], ['Con el norte arriba, la izquierda es el oriente.'], ['El Meta es una región natural, no un departamento.'], ['Con el norte arriba, abajo queda el sur.']], pista: 'Revisa la escala, los lados y las dos clases de división.' },
          'Abajo es el sur. Las otras suman la escala, cruzan los lados o confunden las divisiones.')]],
    },
    previo: {
      'Colombia en el mapa': [['Las convenciones, el idioma del mapa',
        xpMira('dibujo', 'Un **símbolo** es un dibujito que representa algo. Las **convenciones** son el cuadro que dice qué es cada símbolo.', { dib: leyenda, v: { k: 0, on: 0, r: '' }, alto: 222 }, [
          ['En este mapa, un punto representa una ciudad.', { k: 1, on: 1 }],
          ['Una estrella marca la capital, la ciudad donde está el gobierno.', { k: 2, on: 2 }],
          ['Una línea azul que serpentea es un río.', { k: 3, on: 3 }],
          ['Una línea naranja es una carretera.', { k: 4, on: 4 }],
          ['La raya cortada es una frontera: donde termina un país y empieza otro.', { k: 5, on: 5 }],
          ['Cada mapa escoge sus símbolos: por eso se lee su cuadro antes de adivinar.', { on: 0, r: 'lee el cuadro de ese mapa' }],
        ], 'Las convenciones explican los símbolos de ese mapa. Léelas antes de interpretar un dibujo.'),
        xpHaz('fichas', 'Otro mapa usa: ▲ montaña, ✚ hospital, ■ colegio y ● pueblo. Pon el símbolo que buscarías.', ficha(['necesitas un médico', 'vas a clase', 'quieres escalar'], ['✚', '■', '▲'], ['■', '▲', '●', '✚'], 'Relee la lista de símbolos que usa este mapa.'),
          'Hospital ✚, colegio ■ y montaña ▲.')],
      ['Paso a paso: medir con la escala',
        xpMira('dibujo', 'La **escala** dice cuánto mide de verdad cada **centímetro** (cm) del mapa. La distancia real se da en **kilómetros** (km).', { dib: medida, v: { cm: 0, t: '', r: '' }, alto: 178 }, [
          ['Un kilómetro son mil metros. En este mapa, un centímetro vale 40.', { t: 'escala: 1 cm = 40 km' }],
          ['De A hasta B hay un centímetro: 40 kilómetros reales. El punto · se lee «por».', { cm: 1, r: '1 · 40 = 40 km' }],
          ['Con dos centímetros hay dos tramos de 40: 80 kilómetros.', { cm: 2, r: '2 · 40 = 80 km' }],
          ['Con siete centímetros hay siete tramos de 40: 280 kilómetros.', { cm: 7, r: '7 · 40 = 280 km' }],
          ['Multiplicar es eso: repetir el 40 tantas veces como centímetros midas.', { t: 'centímetros · kilómetros' }],
          ['Sumar no sirve: 7 más 40 da 47, y esa no es la distancia.', { r: 'no es 7 + 40' }],
          ['La escala mide en línea recta; por carretera el camino suele ser más largo.', { r: '280 km en línea recta' }],
        ], 'Distancia real = centímetros del mapa por los kilómetros que vale cada uno. Se multiplica.'),
        xpHaz('fichas', 'Ahora la escala es **1 cm = 30 km**. Pon la distancia real de cada medida.', ficha(['2 cm en el mapa', '7 cm en el mapa', '9 cm en el mapa'], ['60 km', '210 km', '270 km'], ['39 km', '210 km', '270 km', '32 km', '60 km'], 'Repite el 30 tantas veces como centímetros haya.'),
          '2 · 30 = 60, 7 · 30 = 210 y 9 · 30 = 270.')],
      ['Cuatro pasos para leer un mapa',
        xpMira('dibujo', 'Ya conoces las cuatro ayudas. Úsalas **en este orden** antes de responder cualquier pregunta sobre un mapa.', TA([['1. título: ¿qué muestra?'], ['2. orientación: ¿dónde está el norte?'], ['3. convenciones: ¿qué es cada símbolo?'], ['4. escala: ¿cuánto mide de verdad?']], { fl: 1 }), [
          ['Primero el título: así sabes si este mapa trata de lo que te preguntan.', { k: 1, on: 1 }],
          ['Segundo, ubica el norte: sin él no sabes hacia dónde queda nada.', { k: 2, on: 2 }],
          ['Tercero, las convenciones: así entiendes cada dibujito.', { k: 3, on: 3 }],
          ['Cuarto, la escala: con ella calculas distancias reales.', { k: 4, on: 4 }],
          ['Cada pregunta se responde con una ayuda: «¿qué tan lejos?» pide la escala.', { on: 4, r: '¿qué tan lejos? escala' }],
          ['Y «¿qué es esta marca?» pide las convenciones.', { on: 3, r: '¿qué marca? convenciones' }],
        ], 'Título, norte, convenciones y escala: en ese orden, y cada pregunta tiene su ayuda.'),
        xpHaz('fichas', 'Pon la ayuda del mapa que resuelve cada duda.', ficha(['¿es de ríos o de vías?', 'ves un cuadrito raro', 'vas a medir un viaje', 'buscas el occidente'], ['el título', 'las convenciones', 'la escala', 'la orientación'], ['la escala', 'la orientación', 'el título', 'las convenciones'], 'Piensa: ¿la duda es sobre el tema, un símbolo, una distancia o una dirección?'),
          'Tema: título. Símbolo: convenciones. Distancia: escala. Dirección: orientación.')]],
      'Regiones y departamentos': [['Paso a paso: dos maneras de dividir',
        xpMira('dibujo', 'Un país grande se parte en trozos para entenderlo y para gobernarlo. Son **dos maneras distintas** de partirlo.', TA([['región natural', 'paisaje y clima parecidos'], ['departamento', 'tiene gobernador'], ['ejemplo: Meta', 'capital: Villavicencio'], ['Distrito Capital', 'Bogotá, aparte']]), [
          ['Una región natural agrupa lugares con paisajes y climas parecidos.', { k: 1, on: 1 }],
          ['La selva forma una región y las montañas, otra: las marca la naturaleza.', { r: 'la marca la naturaleza' }],
          ['Un departamento es una división para gobernar: tiene gobernador y capital.', { k: 2, on: 2, r: '' }],
          ['El Meta es un departamento de los Llanos; su capital es Villavicencio.', { k: 3, on: 3 }],
          ['Bogotá es el Distrito Capital: se organiza aparte y allí está el gobierno nacional.', { k: 4, on: 4 }],
          ['Una misma región natural puede abarcar varios departamentos.', { on: 0, r: 'dos divisiones, un mismo país' }],
        ], 'Regiones: las marca la naturaleza. Departamentos y Distrito Capital: organizan el gobierno.'),
        xpHaz('hoja', 'Toca la única frase que describe una **región natural**.', { modo: 'toca', meta: [1], paras: [['Nariño, con su gobernador y su capital, Pasto.'], ['La Amazonía, tierras de selva y mucha lluvia.'], ['Boyacá, que se gobierna desde Tunja.'], ['El Distrito Capital, sede del gobierno nacional.']], pista: 'Una región natural se reconoce por su paisaje y su clima, no por quién la gobierna.' },
          'La Amazonía se describe por su paisaje y su clima; las demás, por su gobierno.')]],
    },
    practica: {
      'Paso a paso: medir con la escala': ['ajusta-alcance', 'pinta-tipos'],
      'Cuatro pasos para leer un mapa': ['pasos-del-proceso', 'genero-o-cita'],
      'Paso a paso: costas y fronteras': ['sella-parrafo'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'Casi siempre no es siempre': ['todo-o-parte'],
    },
    cierre: 'Título, norte, convenciones y escala; dos mares, cinco vecinos, regiones y departamentos, y leer sin inventar.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: norma y Estado
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 46 + i * 138; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 110, 58, 'fo', 4) + K.t(x + 55, 104, a, 's') + K.t(x + 55, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 24 + i * 152; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 140, 28, 'ff', 7) + K.t(x + 70, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 'tg');
  };
  // Los tres elementos del Estado: v.k cuántos se ven.
  const estado = (v, K) => {
    const caja = (i, cuerpo, t) => { const x = 60 + i * 110; return K.f(Math.min(1, v.k - i), K.r(x - 50, 32, 100, 104, 'fn', 8) + cuerpo(x) + K.t(x, 156, t, 's')); };
    return K.t(170, 20, 'el Estado', 'ta') +
      caja(0, x => K.p([[x - 36, 100], [x - 12, 54], [x + 12, 100]], 'fo') + K.p([[x - 4, 100], [x + 18, 66], [x + 38, 100]], 'fo') + K.pl([[x - 38, 120], [x - 14, 110], [x + 10, 122], [x + 38, 112]], 'la gr'), 'territorio') +
      caja(1, x => [-28, 0, 28].map(d => K.c(x + d, 66, 10, 'fg') + K.r(x + d - 11, 80, 22, 36, 'fg', 8)).join(''), 'población') +
      caja(2, x => K.p([[x - 38, 66], [x, 44], [x + 38, 66]], 'ff') + [-28, -6, 16].map(d => K.r(x + d, 72, 12, 40, 'ff', 2)).join('') + K.r(x - 38, 114, 76, 9, 'ff', 2), 'poder político') +
      K.t(170, 184, v.r || '', 'tg');
  };

  xpDetalla('icf-sc-bases-3', {
    antes: [
      ['Desde cero: vivir con otros',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de leyes, pensemos en algo diario: **vivir con otras personas**.', TA([['convivir', 'compartir con otros'], ['conflicto', 'deseos que chocan'], ['acordar', 'decidir juntos'], ['regla', 'dice qué se puede hacer']]), [
          ['Vives con otros en tu casa, en el salón y en el barrio: eso es convivir.', { k: 1, on: 1 }],
          ['A veces dos quieren cosas que chocan: ambos piden el único computador.', { k: 2, on: 2, r: 'los dos lo quieren ya' }],
          ['Ese choque se llama conflicto. Es normal; importa cómo se resuelve.', { r: 'conflicto no es golpearse' }],
          ['Se puede acordar: hablar hasta decidir algo que ambos acepten.', { k: 3, on: 3, r: '' }],
          ['Y dejar una regla, «media hora cada uno», para no discutir cada día.', { k: 4, on: 4, r: 'media hora cada uno' }],
        ], 'Convivir trae conflictos. Un acuerdo convertido en regla evita discutir cada día.'),
        xpHaz('fichas', 'Dos hermanos y un solo televisor. Pon el nombre de cada momento.', ficha(['se arrebatan el control', 'conversan y deciden', '«turnos por noche»'], ['un conflicto', 'un acuerdo', 'una regla'], ['una regla', 'un conflicto', 'un castigo', 'un acuerdo'], 'Primero chocan, luego conversan y al final queda algo que dice qué hacer.'),
          'El choque es el conflicto, la conversación lleva al acuerdo y de él queda la regla.')],
    ],
    previo: {
      'Tres clases de normas': [['Tres palabras antes de seguir',
        xpMira('dibujo', 'Para distinguir las normas necesitas tres palabras: **conciencia**, **costumbre** y **sanción**. Vamos despacio.', TA([['conciencia', 'tu idea del bien y el mal'], ['costumbre', 'lo que el grupo suele hacer'], ['sanción', 'castigo por no cumplir'], ['multa', 'sanción que se paga']]), [
          ['La conciencia es esa voz interior que te dice si algo está bien o mal.', { k: 1, on: 1 }],
          ['Una costumbre es lo que un grupo suele hacer y espera que tú hagas.', { k: 2, on: 2 }],
          ['Una sanción es el castigo que recibe quien no cumple una norma.', { k: 3, on: 3 }],
          ['Una multa es una clase de sanción: se paga con dinero.', { k: 4, on: 4 }],
          ['Cumplir es hacer lo que la norma pide; incumplir es no hacerlo.', { on: 0, r: 'cumplir o incumplir' }],
        ], 'Conciencia: tu voz interior. Costumbre: lo que el grupo espera. Sanción: el castigo por incumplir.'),
        xpHaz('fichas', 'Pon la palabra que corresponde a cada situación.', ficha(['algo te pesa por dentro', 'pagas por parquear mal', 'todos suelen hacer fila'], ['conciencia', 'multa', 'costumbre'], ['costumbre', 'conciencia', 'territorio', 'multa'], 'Pregunta si ocurre dentro de ti, si se paga o si es algo que el grupo suele hacer.'),
          'Lo de adentro es la conciencia, lo que se paga es multa y la fila es costumbre.')]],
      'La autoridad legítima': [['Fuerza y autoridad',
        xpMira('dibujo', 'Para que una regla se cumpla, alguien debe decidir en los casos concretos. Pero **mandar a la fuerza** no es tener autoridad.', TA([['fuerza', 'obliga por miedo'], ['autoridad', 'su cargo se reconoce'], ['legítima', 'aceptada según las reglas']]), [
          ['Si alguien obliga a otros por ser más fuerte, usa la fuerza.', { k: 1, on: 1 }],
          ['Quien obedece a la fuerza lo hace por miedo, no porque le parezca justo.', { r: 'miedo no es respeto' }],
          ['Una autoridad decide porque ocupa un cargo reconocido: le toca hacerlo.', { k: 2, on: 2, r: '' }],
          ['Un cargo es un puesto con tareas, como árbitro o monitor del curso.', { r: 'cargo: puesto con tareas' }],
          ['Legítima quiere decir aceptada y justificada según las reglas.', { k: 3, on: 3, r: '' }],
          ['El árbitro pita porque lo nombraron para eso, no por ser el más grande.', { on: 0, r: 'el árbitro tiene un cargo' }],
        ], 'La fuerza obliga por miedo; la autoridad decide porque ocupa un cargo reconocido.'),
        xpHaz('hoja', 'Toca el caso en el que alguien actúa como **autoridad** y no por la fuerza.', { modo: 'toca', meta: [1], paras: [['Un muchacho se queda el balón porque es el más grande.'], ['La tesorera, escogida por el curso, recoge los aportes.'], ['Alguien amenaza para entrar primero.']], pista: 'Busca quién tiene un cargo que el grupo reconoce.' },
          'La tesorera fue escogida por el curso y cumple una tarea de su cargo.')]],
    },
    luego: {
      'Desde cero: para qué sirven las reglas': [['Paso a paso: del problema al acuerdo',
        xpMira('dibujo', 'Veamos **cómo se hace algo en orden**, paso a paso: elegir representante del curso.', TA([['1. candidatos: quién se postula'], ['2. campaña: qué proponen'], ['3. votación: cada uno elige'], ['4. conteo: se suman los votos'], ['5. posesión: asume el cargo']], { fl: 1, al: 34 }), [
          ['Primero se inscriben los candidatos: quienes quieren representar al curso.', { k: 1, on: 1 }],
          ['Segundo, la campaña: cada candidato cuenta qué propone.', { k: 2, on: 2 }],
          ['Tercero, la votación: cada estudiante marca su elección en secreto.', { k: 3, on: 3 }],
          ['Cuarto, el conteo: se suman los votos delante de todos.', { k: 4, on: 4 }],
          ['Quinto, quien ganó asume el cargo: eso se llama posesión.', { k: 5, on: 5 }],
          ['El orden importa: no se puede contar lo que aún no se ha votado.', { on: 0, r: 'primero se vota, luego se cuenta' }],
        ], 'En un proceso cada paso necesita el anterior: se ordena preguntando qué debe pasar primero.'),
        xpHaz('fichas', 'En la rifa del curso hubo estos pasos. Ponlos en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['las boletas', 'la venta', 'el sorteo', 'la entrega'], ['la entrega', 'la venta', 'las boletas', 'el sorteo'], 'Piensa qué tiene que existir antes de que se pueda hacer lo siguiente.'),
          'Sin boletas no hay venta; sin venta, no hay sorteo; sin sorteo, no hay a quién entregar.')]],
      'Tres clases de normas': [['Paso a paso: quién hace cada norma',
        xpMira('dibujo', 'Las **normas jurídicas** tienen autor oficial: una autoridad del Estado, que es la organización de todo el país.', TA([['Constitución', 'la ley principal'], ['ley', 'la hace el Congreso'], ['decreto', 'lo firma quien gobierna'], ['acuerdo', 'lo aprueba el concejo']]), [
          ['La Constitución es la ley principal: ninguna otra norma puede ir en su contra.', { k: 1, on: 1 }],
          ['Las leyes las hace el Congreso, formado por personas elegidas con votos.', { k: 2, on: 2 }],
          ['Un decreto lo firma quien gobierna: el presidente, un gobernador o un alcalde.', { k: 3, on: 3, r: 'alcalde: gobierna un municipio' }],
          ['El concejo municipal, elegido con votos, aprueba normas llamadas acuerdos.', { k: 4, on: 4, r: 'concejo: del municipio' }],
          ['Un acuerdo del concejo obliga en el municipio; uno entre amigos no es ley.', { r: 'ojo: dos clases de «acuerdo»' }],
          ['Las normas morales y sociales no tienen autor oficial: salen de la conciencia o la costumbre.', { on: 0, r: 'sin autor oficial' }],
        ], 'Ley, decreto y acuerdo del concejo son normas jurídicas: las dicta una autoridad y obligan.'),
        xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['norma moral', 'norma social', 'norma jurídica'], meta: [1, 2, 0], paras: [['No interrumpir a quien está hablando.'], ['Usar casco al manejar moto.'], ['Cumplir lo que le prometiste en secreto a un amigo.']], pista: '¿Qué pasa si alguien la rompe: mala cara, sanción del Estado o le pesa la conciencia?' },
          'Interrumpir trae mala cara, el casco lo exige la ley y la promesa depende de tu conciencia.')],
      ['Paso a paso: desmentir una afirmación',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba del texto que una afirmación es falsa. Busca la oración que choca con ella.', { paras: [['«Andar en moto sin casco solo trae una mala mirada».'], ['Una norma de tránsito exige el casco.', 'Hay cascos de muchos colores.', 'Quien no lo usa puede recibir una multa.']] }, [
          ['Alguien afirma esto. Primero entiende bien qué asegura.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Dice que lo único que puede pasar es que te miren mal.', { luz: [0] }],
          ['La primera oración de abajo habla de la norma, pero no dice qué pasa si se rompe.', { luz: [1] }],
          ['La de los colores no tiene nada que ver con el castigo.', { luz: [2] }],
          ['La última choca de frente: puede haber multa. Esa es la prueba.', { luz: [3], nota: { 1: 'la prueba' } }],
          ['La mejor prueba habla justo de lo afirmado y dice lo contrario.', { luz: [0, 3] }],
        ], 'Para desmentir, busca la oración sobre lo mismo que no puede ser cierta junto con la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «a quien mastica con la boca abierta lo pueden meter preso». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Comer con la boca cerrada es una costumbre.'], ['Quien no lo hace cae mal, pero ninguna autoridad lo castiga.'], ['Los niños lo aprenden en casa.']], pista: 'Busca la oración que habla del castigo.' },
          'Si ninguna autoridad lo castiga, no lo pueden meter preso.')]],
      'La autoridad legítima': [['Paso a paso: razones que sostienen una idea',
        xpMira('dibujo', 'Una idea es como un **techo**: necesita **razones** que la sostengan. Lo que no la apoya se queda en el patio.', { dib: pilar, v: { i: 'La capitana es autoridad legítima', c: [['la eligió', 'el equipo'], ['sigue el', 'reglamento']], q: ['es la más alta', 'buen celular'], k: 0, p: 0, r: '' }, alto: 224 }, [
          ['La idea: la capitana de un equipo tiene autoridad legítima.', { r: '¿qué la sostiene?' }],
          ['Primera columna: la eligió el equipo. Llegó por un camino aceptado.', { k: 1, r: 'cómo llegó' }],
          ['Segunda columna: sigue el reglamento. Actúa dentro de sus límites.', { k: 2, r: 'cómo actúa' }],
          ['«Es la más alta» no sostiene nada: la estatura no da autoridad.', { p: 1, r: '' }],
          ['«Tiene buen celular» tampoco: no dice cómo llegó ni cómo actúa.', { p: 2 }],
          ['Pregunta siempre: ¿esto dice cómo llegó o si respeta las reglas?', { r: '¿cómo llegó? ¿respeta límites?' }],
        ], 'Sostienen la legitimidad las razones sobre cómo llegó al cargo y si respeta sus límites.'),
        xpHaz('fichas', 'El monitor de la biblioteca es autoridad legítima. Pon las **dos** razones que sostienen esa idea.', { slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et: 'razones que sostienen la idea' }], meta: [['lo nombró el colegio', 'respeta sus límites']], fichas: ['es muy popular', 'respeta sus límites', 'estrena zapatos', 'lo nombró el colegio'], alto: 122, pista: 'Una razón dice cómo llegó al cargo y la otra, cómo actúa.' },
          'Lo nombró el colegio y respeta sus límites. La fama y los zapatos no dan autoridad.')]],
      'El Estado': [['Paso a paso: los tres elementos del Estado',
        xpMira('dibujo', 'El **Estado** es la organización de todo un país. Tiene **tres elementos**. Veamos cada uno con calma.', { dib: estado, v: { k: 0, r: '' }, alto: 196 }, [
          ['Territorio: suelo y subsuelo, mares y cielo del país, hasta sus fronteras.', { k: 1, r: 'el lugar' }],
          ['Población: toda la gente que vive allí, desde un bebé hasta un anciano.', { k: 2, r: 'las personas' }],
          ['Poder político: quienes deciden para todos, como el Congreso, el presidente o los jueces.', { k: 3, r: 'quienes deciden' }],
          ['Truco: pregunta si te hablan de un lugar, de personas o de quien decide.', { r: '¿lugar, gente o decisión?' }],
          ['Una laguna es lugar; una familia, personas; un alcalde, alguien que decide.', { r: 'laguna, familia, alcalde' }],
        ], 'Territorio es el lugar, población es la gente y poder político son las autoridades que deciden.'),
        xpHaz('hoja', 'Pon al margen a qué elemento del Estado pertenece cada cosa.', { modo: 'margen', rotulos: ['territorio', 'población', 'poder político'], meta: [2, 0, 1], paras: [['Las gobernadoras y los gobernadores.'], ['Las islas, los ríos y las llanuras de Colombia.'], ['Los pescadores que viven en la costa.']], pista: 'Separa lo que es lugar, lo que son habitantes y lo que decide para todos.' },
          'Quienes gobiernan son poder político; islas y ríos, territorio; los pescadores, población.')],
      ['Estado, gobierno y Constitución',
        xpMira('dibujo', 'Tres cosas que se confunden: **Estado**, **gobierno** y **Constitución**. Y una organización que no es del Estado.', TA([['Estado', 'la organización entera'], ['gobierno', 'dirige por un tiempo'], ['Constitución', 'reglas y límites al poder'], ['junta comunal', 'vecinos, no es el Estado']]), [
          ['El Estado es el conjunto completo: territorio, población y poder. Permanece.', { k: 1, on: 1 }],
          ['El gobierno lo forman quienes dirigen un tiempo, como el presidente y sus ministros.', { k: 2, on: 2 }],
          ['Hay elecciones y cambia el gobierno, pero el Estado sigue siendo el mismo.', { r: 'cambia uno, sigue el otro' }],
          ['La Constitución dice cómo se ejerce el poder en Colombia y hasta dónde llega.', { k: 3, on: 3, r: '' }],
          ['La junta de acción comunal organiza vecinos, pero no impone multas como el Estado.', { k: 4, on: 4 }],
          ['Cuando un conflicto la supera, se acude a una autoridad, como la inspección de policía.', { on: 0, r: 'se acude al Estado' }],
        ], 'El Estado permanece, los gobiernos cambian y la Constitución pone reglas y límites al poder.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada oración.', { modo: 'margen', rotulos: ['la Constitución', 'el Estado', 'el gobierno'], meta: [1, 2, 0], paras: [['Colombia, con su tierra, su gente y su poder, sigue ahí tras cada elección.'], ['Una gobernadora nueva y su equipo empiezan a dirigir.'], ['Un texto manda que ninguna autoridad se salga de sus funciones.']], pista: 'Una cosa permanece, otra cambia con los votos y otra pone los límites.' },
          'Lo que permanece es el Estado, quien empieza a dirigir es gobierno y el texto es la Constitución.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre reglas, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la biblioteca, quien entrega tarde un libro no puede sacar otro en una semana.'], ['Julián entregó tarde el suyo este lunes.'], ['Julián entregó tarde un libro.'], ['El martes Julián no puede sacar otro libro.'], ['Julián pidió disculpas.']] }, [
          ['El texto, marcado con T, trae una regla y un hecho.', { luz: [0, 1] }],
          ['La a ya está escrita: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de aplicar la regla al caso de Julián.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['El martes cae dentro de la semana de espera: la conclusión es segura.', { luz: [3] }],
          ['La c puede haber pasado, pero el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['No completes la historia con tu imaginación: usa solo lo escrito.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «A la piscina honda solo entran mayores de 15 años. Nico tiene 12». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Nico no puede entrar a la piscina honda.'], ['Nico quiere ser nadador.'], ['Nico tiene 12 años.']], pista: 'Una está escrita, otra junta la regla con la edad y otra habla de algo que no aparece.' },
          'La edad está escrita, la prohibición se deduce y sus sueños no aparecen.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». Varias opciones sí están en el texto y **una no**: esa es la respuesta.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['Reglas: guardar silencio, devolver en ocho días y no comer junto a los libros.'], ['Guardar silencio.'], ['Devolver en ocho días.'], ['Pagar por entrar.'], ['No comer junto a los libros.']] }, [
          ['La pregunta sería: las reglas incluyen todo esto, EXCEPTO una cosa.', { luz: [0] }],
          ['La a está en el texto: guardar silencio.', { luz: [0, 1], nota: { 1: 'está' } }],
          ['La b y la d también aparecen entre las reglas.', { luz: [2, 4], nota: { 2: 'está', 4: 'está' } }],
          ['La c no aparece por ningún lado: el texto no habla de pagos.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que falta en el texto, aunque suene posible.', { luz: [3] }],
        ], 'Con EXCEPTO, busca cada opción en el texto y elige la única que no está.'),
        xpHaz('hoja', 'El aviso dice: «respetar turnos, apagar el motor y no botar basura». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Respetar los turnos'], ['Apagar el motor'], ['Lavar los carros'], ['No botar basura']], pista: 'Compara cada opción con las palabras del aviso.' },
          'El aviso no habla de lavar carros.')]],
      'Más difícil: cuando una autoridad se pasa': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['gana el fuerte', 'falta un camino aceptado', 'ff'], ['toda falta: multa', 'la social no trae multa', 'ff'], ['Estado = gobierno', 'el gobierno es una parte', 'ff'], ['elegido: todo vale', 'también tiene límites', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: creer que el más fuerte ya es autoridad.', { k: 1 }],
          ['Error dos: creer que romper cualquier norma trae multa.', { k: 2 }],
          ['Error tres: decir que Estado y gobierno son lo mismo.', { k: 3 }],
          ['Error cuatro: pensar que quien fue elegido puede hacer lo que quiera.', { k: 4 }],
          ['La Constitución impide que una autoridad ejerza funciones que las normas no le dan.', { r: 'toda autoridad tiene límites' }],
          ['Y una misma conducta puede ser de dos clases: no robar es moral y es ley.', { r: 'no robar: moral y jurídica' }],
        ], 'La fuerza no da autoridad, no todo trae multa, el gobierno es parte del Estado y todos tienen límites.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Quien gana a gritos ya es autoridad.'], ['Una persona elegida puede decidir lo que quiera.'], ['Llegar sin peinarse llama la atención, pero no trae multa.'], ['Romper una costumbre siempre trae multa.']], pista: 'Descarta las que se equivocan sobre la fuerza, los límites o las multas.' },
          'Peinarse es una costumbre: quien no lo hace recibe comentarios, no una multa.')]],
    },
    practica: {
      'Paso a paso: del problema al acuerdo': ['pasos-del-proceso'],
      'Paso a paso: quién hace cada norma': ['genero-o-cita'],
      'Paso a paso: desmentir una afirmación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: los tres elementos del Estado': ['pinta-tipos'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Reglas para convivir, tres clases de normas, autoridad con límites y un Estado con territorio, población y poder político.',
  });
}
;
//#archivo js/explora-det-icf-sc-ciudadania.js
// Lecciones muy detalladas del mundo «icf-sc-ciudadania» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en los mundos anteriores (derechos, mecanismos, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`); los «tu turno» van sobre la
// escena, sin opciones con letras.
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });
  // Un techo (la idea) con tres columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 8 + i * 110; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 104, 58, 'fo', 4) + K.t(x + 52, 104, a, 's') + K.t(x + 52, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };
  const PI = (i, c, q) => ({ dib: pilar, v: { i, c, q, k: 0, p: 0, r: '' }, alto: 224 });
  // Dos preguntas en árbol: v.k cuántas partes se ven; v.on resalta 1 favor, 2 derecho, 3 deber.
  const arbol = (v, K) => {
    const on = Math.round(v.on), hoja = (n, x, y, w, a, b, c) => K.r(x, y, w, 40, on === n ? 'fo' : c, 8) + K.t(x + w / 2, y + 17, a, 's') + K.t(x + w / 2, y + 33, b, 's tm');
    return K.f(Math.min(1, v.k), K.r(60, 8, 220, 30, 'fa', 8) + K.t(170, 28, '¿alguien está obligado?', 's')) +
      K.f(Math.min(1, v.k - 1), K.ar(110, 38, 62, 78, 'lg') + K.t(66, 56, 'no', 's tg') + hoja(1, 10, 80, 104, 'favor', 'se agradece', 'fg')) +
      K.f(Math.min(1, v.k - 2), K.ar(230, 38, 240, 78, 'la') + K.t(256, 60, 'sí', 's ta') + K.r(150, 80, 180, 40, 'fa', 8) + K.t(240, 105, '¿a quién le toca?', 's')) +
      K.f(Math.min(1, v.k - 3), K.ar(200, 120, 160, 146, 'la') + hoja(2, 100, 148, 108, 'derecho', 'me lo deben', 'fn')) +
      K.f(Math.min(1, v.k - 4), K.ar(280, 120, 280, 146, 'la') + hoja(3, 224, 148, 108, 'deber', 'me toca a mí', 'fn')) +
      K.t(170, 214, v.r || '', 's tg');
  };
  // Cajas una dentro de otra: país, departamento, municipio y barrio. v.k cuántas se ven.
  const cajas = (v, K) => {
    const c = [[10, 8, 320, 188, 'fn', 'Colombia: el país'], [34, 38, 272, 150, 'fa', 'un departamento'], [62, 68, 216, 112, 'fg', 'un municipio'], [96, 104, 148, 66, 'fo', 'barrio o vereda']];
    return c.map(([x, y, w, h, cls, t], i) => K.f(Math.min(1, v.k - i), K.r(x, y, w, h, cls, 10) + K.t(170, i < 3 ? y + 20 : y + 38, t, 's'))).join('') + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: derecho, deber o favor
  xpDetalla('icf-sc-ciudadania-1', {
    antes: [
      ['Desde cero: obligado o porque quiere',
        xpMira('dibujo', 'Empecemos desde cero. Todo en esta lección depende de saber si alguien **está obligado** o lo hace porque quiere.', TA([['norma', 'regla: se puede o no'], ['obligado', 'no puede negarse'], ['voluntario', 'lo hace si quiere'], ['exigir', 'pedir lo que te deben']]), [
          ['Una norma es una regla que dice qué se puede, qué se debe o qué no se puede hacer.', { k: 1, on: 1 }],
          ['Estar obligado es no poder negarse: hay una razón que manda hacerlo.', { k: 2, on: 2 }],
          ['Algo voluntario se hace porque uno quiere: nadie puede forzarlo.', { k: 3, on: 3 }],
          ['Exigir es pedir algo con razón, porque alguien tiene que cumplirlo.', { k: 4, on: 4 }],
          ['No puedes exigirle un regalo a tu tía. Sí puedes exigir que en la tienda te den el vuelto.', { on: 0, r: 'regalo no, vuelto sí' }],
        ], 'La pregunta de fondo: ¿alguien está obligado a hacerlo o lo hace porque quiere?'),
        xpHaz('hoja', 'Pon al margen si cada persona está obligada o lo hace por voluntad.', { modo: 'margen', rotulos: ['por voluntad', 'obligado'], meta: [1, 0], paras: [['Don Iván paga el salario a quien trabaja en su tienda.'], ['Doña Rosa reparte mangos de su patio entre los vecinos.']], pista: 'Pregunta si alguien podría reclamarle en caso de que no lo hiciera.' },
          'El salario se le debe al trabajador; los mangos son un gesto.')],
    ],
    luego: {
      'Derecho, deber o favor': [
        ['Paso a paso: las dos preguntas',
          xpMira('dibujo', 'Con **dos preguntas** puedes ordenar cualquier caso. Sigue las flechas del dibujo.', { dib: arbol, v: { k: 0, on: 0, r: '' }, alto: 224 }, [
            ['La primera pregunta es: ¿alguien está obligado a hacer esto?', { k: 1 }],
            ['Si nadie lo está, es un favor y se agradece.', { k: 2, on: 1 }],
            ['Si alguien sí lo está, viene la segunda: ¿a quién le toca?', { k: 3, on: 0 }],
            ['Si otro te lo debe a ti, es tu derecho: puedes exigirlo.', { k: 4, on: 2 }],
            ['Si te toca a ti hacerlo, es tu deber.', { k: 5, on: 3 }],
            ['Tu primo te enseña a cocinar porque quiere: nadie lo obliga. Favor.', { on: 1, r: 'primo que enseña: favor' }],
            ['Tú pagas el pasaje del bus: te toca a ti. Deber.', { on: 3, r: 'pagar el pasaje: deber' }],
          ], '¿Nadie está obligado? Favor. ¿Te lo deben? Derecho. ¿Te toca a ti? Deber.'),
          xpHaz('fichas', 'Eres tú quien vive cada caso. Pon la palabra que le toca.', ficha(['vacuna del plan público', 'no rayar los pupitres', 'te cargan la maleta'], ['derecho', 'deber', 'favor'], ['favor', 'derecho', 'impuesto', 'deber'], 'Haz las dos preguntas: primero si alguien está obligado y luego a quién le toca.'),
            'La vacuna del plan público se te debe, cuidar el pupitre te toca y cargar la maleta es un gesto.')],
        ['Algunos derechos escritos',
          xpMira('dibujo', 'La **Constitución**, la ley principal, escribe muchos derechos. Conoce algunos, uno por uno.', TA([['vida', 'nadie puede quitarla'], ['igualdad', 'sin discriminación'], ['educación', 'poder estudiar'], ['expresión', 'decir lo que piensas'], ['petición', 'pedir y que respondan']], { al: 34 }), [
            ['La vida: nadie puede quitártela. En Colombia no hay pena de muerte.', { k: 1, on: 1 }],
            ['La igualdad: todos reciben la misma protección de la ley, sin discriminación.', { k: 2, on: 2 }],
            ['La educación: poder estudiar y aprender.', { k: 3, on: 3 }],
            ['La libertad de expresión: decir y difundir lo que piensas.', { k: 4, on: 4 }],
            ['La petición: hacer solicitudes respetuosas a las autoridades, que deben responder.', { k: 5, on: 5 }],
            ['Un derecho escrito no depende del ánimo de quien te atiende.', { on: 0, r: 'no depende del ánimo' }],
          ], 'Vida, igualdad, educación, expresión y petición están escritos en la Constitución.'),
          xpHaz('hoja', 'Pon al margen qué derecho se está usando en cada caso.', { modo: 'margen', rotulos: ['igualdad', 'expresión', 'educación'], meta: [1, 2, 0], paras: [['Una joven escribe en un blog lo que opina de las canchas.'], ['Un niño consigue un puesto en la escuela para aprender a leer.'], ['En una oficina atienden por turno, sin preferir a nadie por su apellido.']], pista: 'Pregunta si el caso habla de opinar, de aprender o de recibir el mismo trato.' },
            'Opinar es expresión, aprender a leer es educación y el mismo trato es igualdad.')],
        ['Los deberes de todos',
          xpMira('dibujo', 'La Constitución dice que tener derechos trae **responsabilidades**. Estos son algunos deberes.', TA([['respetar', 'derechos de los demás'], ['participar', 'en la vida del país'], ['proteger', 'la naturaleza'], ['contribuir', 'pagar impuestos'], ['paz', 'ayudar a lograrla']], { al: 34 }), [
            ['Respetar los derechos de los demás y no abusar de los propios.', { k: 1, on: 1 }],
            ['Participar en la vida política y comunitaria, como ir a la reunión del barrio.', { k: 2, on: 2 }],
            ['Proteger los recursos naturales y culturales: ríos, bosques, monumentos.', { k: 3, on: 3 }],
            ['Contribuir es aportar a los gastos del Estado, por ejemplo con impuestos.', { k: 4, on: 4 }],
            ['Y colaborar para lograr y mantener la paz.', { k: 5, on: 5 }],
            ['Un deber no depende de las ganas: se cumple.', { on: 0, r: 'un deber se cumple' }],
          ], 'Tener derechos trae responsabilidades con los demás, con el país y con la naturaleza.'),
          xpHaz('hoja', 'Toca los **dos** deberes.', { modo: 'toca', meta: [1, 3], paras: [['Recibir atención en una urgencia.'], ['No usar tu libertad para molestar al vecino.'], ['Que un compañero te regale un lápiz.'], ['Aportar dinero para los gastos del país.']], pista: 'Busca lo que te toca hacer a ti, no lo que otro te debe ni los gestos.' },
            'No abusar de la libertad y aportar a los gastos te tocan a ti.')],
      ],
      'Un derecho se exige': [
        ['Paso a paso: contar una historia en orden',
          xpMira('dibujo', 'Para ordenar una historia, pregunta **qué tenía que pasar primero** para que lo demás ocurriera.', TA([['1. se pincha la rueda de Leo'], ['2. un vecino ofrece ayudarle'], ['3. entre los dos la arreglan'], ['4. Leo le da las gracias']], { fl: 1 }), [
            ['Primero aparece la necesidad: a Leo se le pincha la rueda.', { k: 1, on: 1 }],
            ['Después alguien responde: un vecino ofrece su ayuda.', { k: 2, on: 2 }],
            ['Luego se hace lo que se ofreció: la arreglan entre los dos.', { k: 3, on: 3 }],
            ['Las gracias van al final: se agradece lo que ya se hizo.', { k: 4, on: 4 }],
            ['Y como el vecino no estaba obligado, fue un favor.', { on: 2, r: 'nadie lo obligaba: favor' }],
          ], 'Cada paso necesita el anterior: primero la necesidad y al final lo que cierra la historia.'),
          xpHaz('fichas', 'Hubo votación para escoger monitor. Pon cada momento en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['abren la votación', 'Mara marca su voto', 'cuentan los votos', 'dicen quién ganó'], ['cuentan los votos', 'dicen quién ganó', 'abren la votación', 'Mara marca su voto'], 'No se puede contar lo que aún no se ha votado.'),
            'Se abre, se vota, se cuenta y al final se anuncia.')],
        ['Paso a paso: desmentir una obligación',
          xpMira('hoja', '**Desmentir** es mostrar con el texto que algo es falso. Aquí alguien confunde un gesto con una obligación.', { letras: ['?', '1', '2', '3'], paras: [['«Andrés está obligado a prestar sus apuntes».'], ['Andrés suele sacar buenas notas.'], ['Él decide si presta o no su cuaderno.'], ['El cuaderno es de pasta verde.']] }, [
            ['La apuesta dice que prestar es obligatorio. Hay que buscar lo que choca con eso.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de Andrés, pero no dice si debe prestar algo.', { luz: [1] }],
            ['La 2 dice que él decide. Quien puede decir que no, no está obligado.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 es un detalle del cuaderno: no prueba nada.', { luz: [3] }],
            ['Desmentir una obligación es mostrar que hay libertad de negarse.', { luz: [0, 2] }],
            ['La prueba habla de lo mismo que la apuesta y no puede ser cierta junto con ella.', { luz: [0, 2] }],
          ], 'Busca la oración sobre lo mismo que muestre si hay o no hay obligación.'),
          xpHaz('hoja', 'Alguien dice: «los vecinos pueden exigirle sal a Nubia». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Nubia vive en la casa de la esquina.'], ['Ella comparte su sal cuando quiere: nadie puede forzarla.'], ['Su cocina es muy grande.']], pista: 'Busca la oración que habla de si ella tiene que dar la sal.' },
            'Si nadie puede forzarla, nadie puede exigírsela.')],
      ],
      'Derechos y deberes van juntos': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea es como un **techo**: la sostienen razones. Mira cómo se sostiene que algo es un **deber**.', PI('Pagar impuestos es deber de Lucía', [['lo manda la', 'Constitución'], ['si no paga', 'hay sanción'], ['sirve a los', 'gastos comunes']], ['paga en el banco', 'le gusta madrugar']), [
            ['El techo es la idea: pagar impuestos es un deber de Lucía.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución lo pone entre los deberes.', { k: 1, r: 'hay una norma' }],
            ['Segunda: si no cumple, le pueden poner una sanción, un castigo.', { k: 2, r: 'incumplir tiene costo' }],
            ['Tercera: con esa plata se pagan gastos de todos.', { k: 3, r: 'para qué sirve' }],
            ['Que pague en un banco es un detalle: pagando en otra parte seguiría siendo deber.', { p: 1, r: '' }],
            ['Que le guste madrugar tampoco sostiene nada.', { p: 2 }],
          ], 'Sostiene lo que muestra por qué algo es derecho, deber o favor; los detalles de la historia no.'),
          xpHaz('fichas', 'Cuidar el gato de una vecina fue un **favor**. Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['nadie lo obligaba', 'ella no podía exigirlo'], ['el gato es negro', 'ella no podía exigirlo', 'fue un martes', 'nadie lo obligaba'], 'Busca lo que habla de obligación y de reclamo; lo demás describe la escena.'),
            'La falta de obligación y de reclamo sostienen; el color y el día adornan.')],
      ],
      'Más difícil: los derechos tienen límites': [
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['Nadie puede usar su libertad para dañar lo que es de otros.'], ['Pedro pintó un letrero en la pared del vecino, sin permiso.'], ['Pedro pintó en una pared ajena sin que lo autorizaran.'], ['Pedro abusó de su libertad.'], ['A Pedro le encanta dibujar paisajes.']] }, [
            ['Arriba, con T, hay una regla y un hecho. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a está escrita casi igual: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero sale de unir la regla con lo que hizo Pedro.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c habla de sus gustos y el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir es juntar piezas del texto; inventar es agregar piezas que no están.', { luz: [] }],
          ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El conductor debe parar en los paraderos. Hoy pasó de largo frente a uno». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Hoy el conductor no cumplió con lo que le tocaba.'], ['El conductor estaba de mal genio.'], ['El conductor tiene que parar en los paraderos.']], pista: 'Una repite la regla, otra la junta con el hecho y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, el incumplimiento se deduce y el mal genio no aparece.')],
        ['Paso a paso: la intrusa de una lista',
          xpMira('hoja', 'En un **EXCEPTO** con dos listas, la intrusa puede estar en el texto, pero en **la otra lista**.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Derechos del aviso: estudiar, opinar y hacer peticiones.'], ['Deberes del aviso: cuidar el agua y respetar turnos.'], ['Estudiar'], ['Opinar'], ['Cuidar el agua'], ['Hacer peticiones']] }, [
            ['La pregunta: según el aviso, son derechos todos estos, EXCEPTO uno.', { luz: [0] }],
            ['Primero ubica la lista que preguntan: la de derechos es la primera.', { luz: [0] }],
            ['La a, la b y la d están en esa lista.', { luz: [0, 2, 3, 5], nota: { 2: 'derecho', 3: 'derecho', 5: 'derecho' } }],
            ['La c también aparece en el texto, pero en la lista de deberes.', { luz: [1, 4], nota: { 4: 'intrusa' } }],
            ['No basta con que esté en el texto: debe estar en el grupo que preguntan.', { luz: [0, 1] }],
          ], 'Con EXCEPTO, revisa en qué grupo pone el texto cada opción.'),
          xpHaz('hoja', 'Texto: «Favores: regar las matas de un vecino o regalar un dulce. Deber: hacer la fila». Todo es favor, **excepto**:', { modo: 'toca', meta: [1], paras: [['Regar las matas del vecino'], ['Hacer la fila'], ['Regalar un dulce']], pista: 'Mira en cuál grupo puso el texto cada una.' },
            'Hacer la fila aparece como deber.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['favor obligado', 'un favor es voluntario', 'ff'], ['derecho sin deber', 'alguien debe cumplirlo', 'ff'], ['libertad sin límite', 'respeta a los demás', 'ff'], ['rogar un derecho', 'se reclama', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que un favor es una obligación. Quien lo hace podía negarse.', { k: 1, on: 1 }],
            ['Error dos: pensar en un derecho sin nadie que deba cumplirlo.', { k: 2, on: 2 }],
            ['Error tres: creer que tener un derecho permite molestar a los demás.', { k: 3, on: 3 }],
            ['Error cuatro: pedir como limosna lo que se puede reclamar.', { k: 4, on: 4 }],
            ['Y mira el caso desde cada lado: lo que uno recibe, a otro le toca hacerlo.', { on: 0, r: 'mira los dos lados' }],
          ], 'Un favor es libre, cada derecho obliga a alguien y toda libertad respeta a los demás.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Un favor se puede reclamar ante un juez.'], ['Tener un derecho permite pisar los de otros.'], ['Cuando una oficina debe contestarte, no te está regalando nada.'], ['Un deber se cumple solo cuando provoca.']], pista: 'Revisa cada una: quién está obligado y hasta dónde llega la libertad.' },
            'Lo que alguien debe hacer no es un regalo; las otras confunden favor, límite y deber.')],
      ],
    },
    practica: {
      
      'Los deberes de todos': ['genero-o-cita', 'pinta-tipos'],
      'Paso a paso: contar una historia en orden': ['pasos-del-proceso'],
      'Paso a paso: desmentir una obligación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa de una lista': ['sella-parrafo'],
    },
    cierre: 'Dos preguntas separan derecho, deber y favor; derechos y deberes van juntos, y cada libertad respeta la de los demás.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el Estado completo
  xpDetalla('icf-sc-ciudadania-2', {
    antes: [
      ['Desde cero: del país a tu calle',
        xpMira('dibujo', 'Empecemos desde cero. El país se divide en partes, **una dentro de otra**, como cajas.', { dib: cajas, v: { k: 0, r: '' }, alto: 224 }, [
          ['Colombia es el país entero: lo que vale para todos se llama nacional.', { k: 1, r: 'nivel nacional' }],
          ['Se divide en 32 departamentos, como Boyacá o Nariño, y además está Bogotá, Distrito Capital.', { k: 2, r: 'nivel departamental' }],
          ['Cada departamento se divide en municipios: Ipiales es un municipio de Nariño.', { k: 3, r: 'nivel municipal' }],
          ['Dentro de un municipio hay barrios en la zona urbana y veredas en el campo.', { k: 4, r: 'barrios y veredas' }],
          ['Los barrios y las veredas pertenecen a su municipio y a sus autoridades.', { r: 'país, departamento, municipio' }],
        ], 'País, departamento y municipio: cada uno está dentro del anterior.'),
        xpHaz('fichas', 'Pon a cada nombre qué parte del territorio es.', ficha(['Cauca', 'Sogamoso, en Boyacá', 'Colombia'], ['departamento', 'municipio', 'país'], ['país', 'vereda', 'departamento', 'municipio'], 'Piensa cuál caja es la más grande y cuál está dentro de un departamento.'),
          'Cauca es departamento, Sogamoso es municipio y Colombia, el país.')],
      ['Desde cero: gobernar, decidir y votar',
        xpMira('dibujo', 'Cuatro palabras que vas a necesitar. Ninguna es difícil si se mira con un ejemplo.', TA([['gobernar', 'dirigir y hacer cumplir'], ['corporación', 'grupo que decide'], ['voto popular', 'la gente escoge'], ['periodo', 'tiempo en el cargo']]), [
          ['Gobernar es dirigir un territorio y poner en marcha lo que se decidió.', { k: 1, on: 1 }],
          ['Una corporación es un grupo de personas que discuten y deciden juntas.', { k: 2, on: 2 }],
          ['Voto popular: los ciudadanos escogen con su voto quién ocupa un cargo.', { k: 3, on: 3 }],
          ['Periodo es el tiempo que alguien dura en un cargo antes de una nueva elección.', { k: 4, on: 4 }],
          ['En cada nivel hay una persona que gobierna y un grupo que decide normas.', { on: 0, r: 'una gobierna, un grupo decide' }],
        ], 'Quien gobierna dirige, la corporación decide en grupo y el voto escoge por un periodo.'),
        xpHaz('hoja', 'Pon al margen la palabra que se ve en cada situación.', { modo: 'margen', rotulos: ['periodo', 'corporación', 'voto popular'], meta: [2, 1, 0], paras: [['Los ciudadanos marcan en secreto a quién prefieren.'], ['Once personas debaten y deciden juntas.'], ['En diciembre se acaba el tiempo de la alcaldesa y llega otro.']], pista: 'Pregunta si se habla de escoger, de un grupo o de un tiempo.' },
          'Marcar es votar, el grupo es corporación y el tiempo en el cargo es el periodo.')],
    ],
    previo: {
      'Las altas cortes': [['Desde cero: jueces, cortes y temas',
        xpMira('dibujo', 'Antes de las cortes, las palabras de la **justicia**: quién decide y qué clases de casos hay.', TA([['juez', 'decide un caso'], ['alta corte', 'lo más alto'], ['penal', 'delitos'], ['civil', 'bienes y contratos'], ['laboral', 'asuntos de trabajo']], { al: 34 }), [
          ['Un juez escucha un caso y decide según la ley. Un tribunal reúne a varios jueces.', { k: 1, on: 1 }],
          ['Las altas cortes están por encima: son lo más alto de la justicia en su tema.', { k: 2, on: 2 }],
          ['Un asunto penal trata de delitos, como un robo.', { k: 3, on: 3 }],
          ['Un asunto civil es un pleito entre personas por bienes, deudas o contratos.', { k: 4, on: 4 }],
          ['Un asunto laboral es un pleito entre quien trabaja y quien lo contrató.', { k: 5, on: 5 }],
        ], 'Penal: delitos. Civil: bienes y contratos. Laboral: trabajo. Las altas cortes están arriba.'),
        xpHaz('hoja', 'Pon al margen qué clase de asunto es cada caso.', { modo: 'margen', rotulos: ['civil', 'laboral', 'penal'], meta: [2, 1, 0], paras: [['Un asalto a una tienda.'], ['Una empleada pide que le paguen sus horas extra.'], ['Dos hermanos discuten por una casa que heredaron.']], pista: 'Pregunta si hay un delito, un trabajo o un pleito por bienes.' },
          'El asalto es penal, las horas extra son laborales y la herencia es civil.')]],
    },
    luego: {
      'Quién manda en cada nivel': [
        ['Paso a paso: ¿de qué nivel es?',
          xpMira('dibujo', 'El truco para el nivel: pregunta **qué territorio** le toca a esa autoridad.', TA([['alcaldesa de Tunja', 'municipal'], ['gobernador del Meta', 'departamental'], ['ministra de Salud', 'nacional'], ['concejo de Ipiales', 'municipal'], ['asamblea del Huila', 'departamental']], { al: 34 }), [
            ['La alcaldesa de Tunja dirige un solo municipio: nivel municipal.', { k: 1, on: 1 }],
            ['El gobernador del Meta dirige todo un departamento: nivel departamental.', { k: 2, on: 2 }],
            ['Una ministra ayuda al presidente con un tema de todo el país: nivel nacional.', { k: 3, on: 3 }],
            ['El concejo de Ipiales decide para ese municipio: nivel municipal.', { k: 4, on: 4 }],
            ['La asamblea del Huila decide para su departamento: nivel departamental.', { k: 5, on: 5 }],
            ['Estar en una ciudad no basta: importa sobre cuánto territorio manda.', { on: 0, r: '¿sobre qué territorio manda?' }],
          ], 'El nivel lo da el territorio: todo el país, un departamento o un municipio.'),
          xpHaz('hoja', 'Toca las **dos** autoridades del nivel departamental.', { modo: 'toca', meta: [1, 3], paras: [['El concejo de Girón'], ['La gobernadora del Valle del Cauca'], ['La ministra de Educación'], ['La asamblea del Tolima']], pista: 'Busca quienes mandan sobre un departamento entero.' },
            'La gobernadora y la asamblea actúan en un departamento.')],
        ['Paso a paso: qué norma y por cuánto tiempo',
          xpMira('dibujo', 'Cada decisión tiene **su nombre**. Aprende las parejas y cuánto duran los cargos.', TA([['Congreso', 'leyes'], ['asamblea', 'ordenanzas'], ['concejo', 'acuerdos'], ['juez', 'sentencias'], ['cargos elegidos', 'periodo de cuatro años']], { al: 34 }), [
            ['Un congresista es miembro del Congreso, que hace leyes para todo el país.', { k: 1, on: 1 }],
            ['Un diputado es miembro de una asamblea, que aprueba ordenanzas para su departamento.', { k: 2, on: 2 }],
            ['Un concejal es miembro de un concejo, que aprueba acuerdos para su municipio.', { k: 3, on: 3 }],
            ['Un juez no aprueba normas para todos: dicta sentencias, que resuelven un caso.', { k: 4, on: 4 }],
            ['Presidente, gobernadores y alcaldes se eligen por voto popular para cuatro años.', { k: 5, on: 5 }],
            ['Congresistas, diputados y concejales también se eligen para cuatro años.', { on: 5 }],
          ], 'Cada corporación tiene su norma, un juez dicta sentencias y los cargos elegidos duran cuatro años.'),
          xpHaz('fichas', 'Pon el nombre que tendría cada decisión.', ficha(['regla para Girón', 'regla para el Huila', 'regla para el país'], ['acuerdo', 'ordenanza', 'ley'], ['sentencia', 'ordenanza', 'ley', 'acuerdo'], 'Mira el territorio de cada regla y recuerda qué corporación decide allí.'),
            'Municipio: acuerdo. Departamento: ordenanza. Todo el país: ley.')],
      ],
      'Las altas cortes': [
        ['Paso a paso: elegir la corte',
          xpMira('hoja', 'Para escoger la corte, pregunta **de qué trata el caso** y contra quién va. Vamos con cuatro.', { paras: [['Alguien cree que una ley de pensiones choca con la Constitución.'], ['Un obrero pelea su indemnización hasta lo más alto.'], ['Una empresa demanda una multa que le puso un ministerio.'], ['Se revisa un fallo de tutela sobre salud.']] }, [
            ['Una ley contra la Constitución: la decide la Corte Constitucional.', { luz: [0], nota: { 0: 'Constitucional' } }],
            ['La indemnización, un pago por un daño en el trabajo, es asunto laboral: Corte Suprema.', { luz: [1], nota: { 1: 'Suprema' } }],
            ['La multa la puso una autoridad y se demanda: Consejo de Estado.', { luz: [2], nota: { 2: 'Consejo de Estado' } }],
            ['Revisar fallos de tutela también es de la Corte Constitucional.', { luz: [3], nota: { 3: 'Constitucional' } }],
            ['Tres preguntas: ¿toca la Constitución?, ¿es penal, civil o laboral?, ¿va contra una autoridad?', { luz: [] }],
          ], 'Constitución y tutelas: Constitucional. Penal, civil y laboral: Suprema. Contra autoridades: Consejo de Estado.'),
          xpHaz('hoja', 'Pon al margen a qué corte puede llegar cada caso.', { modo: 'margen', rotulos: ['Corte Suprema', 'Consejo de Estado', 'Corte Constitucional'], meta: [0, 2, 1], paras: [['Un condenado por fraude pide revisar su sentencia penal.'], ['Alguien dice que una ley rompe la igualdad que ordena la Constitución.'], ['Una familia demanda al Estado porque un carro oficial le dañó la casa.']], pista: 'Busca el delito, la ley frente a la Constitución y el reclamo contra el Estado.' },
            'El delito va a la Suprema, la ley a la Constitucional y el reclamo contra el Estado al Consejo de Estado.')],
      ],
      'Las elecciones y los documentos': [
        ['Paso a paso: las dos entidades electorales',
          xpMira('hoja', 'Dos entidades cuidan las elecciones. Veamos cómo **desmentir** algo que se diga de una de ellas.', { letras: ['?', '1', '2', '3'], paras: [['«La Registraduría solo trabaja el día de las elecciones».'], ['Muchas personas votan en un colegio.'], ['También entrega documentos de identidad durante todo el año.'], ['Las campañas ponen avisos en las calles.']] }, [
            ['La apuesta usa «solo»: asegura que no hace nada más.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de dónde se vota, no del trabajo de la entidad.', { luz: [1] }],
            ['La 2 muestra un trabajo de todo el año: choca con «solo». La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de las campañas: no toca el tema.', { luz: [3] }],
            ['El Consejo Nacional Electoral es otra entidad: revisa, por ejemplo, las cuentas de las campañas.', { luz: [] }],
            ['Ninguna depende del gobierno de turno, para que nadie arregle las elecciones a su favor.', { luz: [] }],
          ], 'Para desmentir, busca la oración sobre la misma entidad que no pueda ser cierta junto con la apuesta.'),
          xpHaz('hoja', 'Alguien dice: «un adulto puede votar con el carné del gimnasio». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Muchas personas tienen carné de un gimnasio.'], ['Para votar, un adulto presenta su cédula de ciudadanía.'], ['Las mesas de votación abren temprano.']], pista: 'Busca la oración que dice qué documento se necesita.' },
            'Si se vota con la cédula, el carné del gimnasio no sirve.')],
      ],
      'Más difícil: cada nivel en su asunto': [
        ['Paso a paso: buscar por los comienzos',
          xpMira('hoja', 'Si solo ves el **comienzo** de cada párrafo, úsalo como un letrero para saber dónde buscar.', { paras: [['En un colegio hay varias personas a cargo…'], ['En cuanto a las clases, cada profesor…'], ['Cuando dos estudiantes pelean, un comité…'], ['Para escoger personero, cada salón…']] }, [
            ['El primer comienzo solo presenta el tema: habrá varias personas a cargo.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En cuanto a las clases» anuncia que allí se habla de enseñar.', { luz: [1], nota: { 1: 'clases' } }],
            ['¿Quién atiende una pelea? Se busca donde se nombra el comité.', { luz: [2], nota: { 2: 'peleas' } }],
            ['¿Cómo se vota por personero? En el que habla de escogerlo.', { luz: [3], nota: { 3: 'elección' } }],
            ['La pregunta puede decir «votar» y el comienzo «escoger»: es la misma idea.', { luz: [3] }],
          ], 'Une cada pregunta con el tema que anuncia el comienzo, aunque use otras palabras.'),
          xpHaz('hoja', 'Toca el comienzo donde buscarías **quién tapa los huecos de las calles**.', { modo: 'toca', meta: [1], paras: [['Sobre las escuelas, cada municipio…'], ['En materia de vías, las del barrio…'], ['Para votar, cada persona…']], pista: 'Huecos y calles: ¿qué comienzo habla de ese tema?' },
            'Las calles son vías.')],
        ['Paso a paso: deducir una consecuencia',
          xpMira('hoja', 'Deducir también es sacar **lo que se sigue** de una tarea: si alguien revisa algo, puede mirar un caso.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El Consejo Nacional Electoral vigila las cuentas de las campañas.'], ['Una candidata hizo campaña para una alcaldía.'], ['Esa entidad vigila las cuentas de campaña.'], ['Esa entidad puede revisar lo que gastó la candidata.'], ['La candidata ganó las elecciones.']] }, [
            ['Arriba, con T, está el texto. Abajo hay tres frases.', { luz: [0, 1] }],
            ['La a repite lo escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero si vigila las cuentas, puede revisar las de ella.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c cuenta un resultado que el texto nunca menciona.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir lleva a algo seguro. «Seguro ganó» es adivinar.', { luz: [3, 4] }],
          ], 'Se deduce lo que se sigue sin falta de lo escrito; lo que habría que adivinar, no está.'),
          xpHaz('hoja', 'Texto: «Las asambleas aprueban ordenanzas. La del Cauca aprobó hoy una norma». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['La norma aprobada hoy es una ordenanza.'], ['Las asambleas aprueban ordenanzas.'], ['Todos los diputados votaron a favor.']], pista: 'Una está escrita, otra junta las dos oraciones y otra no aparece.' },
            'La regla está escrita, el nombre de la norma se deduce y el resultado de la votación no aparece.')],
        ['Paso a paso: el que no está en el grupo',
          xpMira('hoja', 'En un **EXCEPTO**, una opción puede tener un verbo parecido y no ser del grupo. Mira.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Aprueban normas el Congreso, las asambleas y los concejos.'], ['La Registraduría expide documentos y organiza votaciones.'], ['El Congreso'], ['Una asamblea'], ['La Registraduría'], ['Un concejo']] }, [
            ['La pregunta: según el texto, todos estos aprueban normas, EXCEPTO uno.', { luz: [0] }],
            ['La a, la b y la d están en la primera oración.', { luz: [0, 2, 3, 5], nota: { 2: 'sí', 3: 'sí', 5: 'sí' } }],
            ['La Registraduría aparece, pero en otra oración y con otra tarea.', { luz: [1, 4] }],
            ['«Expide documentos» no es aprobar normas: es la intrusa.', { luz: [4], nota: { 4: 'intrusa' } }],
            ['Lleva cada opción a su oración y mira qué se dice de ella.', { luz: [0, 1] }],
          ], 'Cada opción se prueba en su oración: que se nombre no significa que cumpla.'),
          xpHaz('hoja', 'Texto: «Lo electoral: Registraduría y Consejo Nacional Electoral. Lo municipal: concejo». Toca lo que **no** es electoral.', { modo: 'toca', meta: [2], paras: [['La Registraduría'], ['El Consejo Nacional Electoral'], ['El concejo']], pista: 'Mira en qué grupo pone el texto cada una.' },
            'El concejo es del municipio.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = consejo', 'no son lo mismo', 'ff'], ['asamblea: acuerdos', 'aprueba ordenanzas', 'ff'], ['una sola gran corte', 'cada una, su tema', 'ff'], ['alcaldía: cédulas', 'las da la Registraduría', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: confundir concejo, con c, que es del municipio, con un Consejo nacional.', { k: 1, on: 1 }],
            ['Error dos: cruzar las normas. La asamblea hace ordenanzas; el concejo, acuerdos.', { k: 2, on: 2 }],
            ['Error tres: creer que una sola corte decide todo.', { k: 3, on: 3 }],
            ['Error cuatro: pedir la cédula en la alcaldía.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta el territorio, el tema y la tarea.', { on: 0, r: 'territorio, tema y tarea' }],
          ], 'Lee bien cada nombre y une cada institución con su territorio y su tarea.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal aprueba ordenanzas.'], ['La asamblea departamental gobierna un municipio.'], ['El Consejo de Estado expide cédulas.'], ['La norma sobre un parque de Girón se discute en su concejo.']], pista: 'Revisa la norma, el territorio y la tarea de cada una.' },
            'Un asunto de un municipio lo discute su concejo.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de qué nivel es?': ['genero-o-cita'],
      'Paso a paso: qué norma y por cuánto tiempo': ['ajusta-alcance'],
      'Paso a paso: elegir la corte': ['pinta-tipos'],
      'Paso a paso: las dos entidades electorales': ['comprueba-apuesta'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: deducir una consecuencia': ['dice-deduce'],
      'Paso a paso: el que no está en el grupo': ['sella-parrafo'],
    },
    cierre: 'Tres niveles con sus autoridades y normas, tres altas cortes, dos entidades electorales y cada afirmación probada en el texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: un país diverso
  xpDetalla('icf-sc-ciudadania-3', {
    antes: [
      ['Desde cero: pueblo, lengua y costumbre',
        xpMira('dibujo', 'Empecemos desde cero con cinco palabras que sirven para hablar de **lo distinta** que es la gente.', TA([['pueblo', 'gente con historia común'], ['lengua', 'idioma que se habla'], ['costumbre', 'lo que se suele hacer'], ['creencia', 'lo que se cree'], ['cultura', 'todo eso junto']], { al: 34 }), [
          ['Un pueblo es un grupo que comparte una historia y se siente parte de ella.', { k: 1, on: 1 }],
          ['Una lengua es un idioma, como el castellano en el que estás leyendo.', { k: 2, on: 2 }],
          ['Una costumbre es lo que un grupo suele hacer, como sus fiestas o sus comidas.', { k: 3, on: 3 }],
          ['Una creencia es lo que alguien tiene por cierto sobre el mundo o sobre lo sagrado.', { k: 4, on: 4 }],
          ['La cultura junta lengua, costumbres, creencias y saberes de un grupo.', { k: 5, on: 5 }],
          ['Dos personas del mismo país pueden tener culturas distintas.', { on: 0, r: 'un país, varias culturas' }],
        ], 'Lengua, costumbres y creencias forman la cultura de un pueblo.'),
        xpHaz('hoja', 'Pon al margen de qué se habla en cada oración.', { modo: 'margen', rotulos: ['una costumbre', 'una lengua', 'una creencia'], meta: [1, 0, 2], paras: [['Las abuelas conversan en un idioma propio.'], ['Cada diciembre la familia prepara natilla.'], ['Muchos tienen por sagrada esa montaña.']], pista: 'Pregunta si se habla de un idioma, de algo que se hace o de algo que se cree.' },
          'El idioma es una lengua, la natilla de diciembre una costumbre y lo sagrado una creencia.')],
    ],
    previo: {
      'Derechos de los grupos étnicos': [['Desde cero: tierra de uno y de todos',
        xpMira('dibujo', 'Antes de los derechos sobre la tierra, mira la diferencia entre lo **de una persona** y lo **de una comunidad**.', TA([['propiedad privada', 'de una persona'], ['propiedad colectiva', 'de toda la comunidad'], ['título', 'papel que lo prueba'], ['consultar', 'preguntar y escuchar']]), [
          ['Propiedad privada: una cosa tiene dueño propio, como un lote a nombre de alguien.', { k: 1, on: 1 }],
          ['Propiedad colectiva: la tierra es de todo el grupo junto, no de uno solo.', { k: 2, on: 2 }],
          ['Un título es el documento oficial que prueba de quién es una tierra.', { k: 3, on: 3 }],
          ['Consultar es preguntar la opinión y escuchar antes de decidir.', { k: 4, on: 4 }],
          ['Proteger la tierra común ayuda a que un pueblo conserve su forma de vivir.', { on: 0, r: 'tierra y forma de vivir' }],
        ], 'La propiedad colectiva es del grupo; el título la prueba y consultar es escuchar antes.'),
        xpHaz('hoja', 'Pon al margen de quién es cada tierra.', { modo: 'margen', rotulos: ['de una persona', 'de la comunidad'], meta: [1, 0], paras: [['Un bosque que poseen y cuidan juntas todas las familias.'], ['Un lote que don Jairo compró a su nombre.']], pista: 'Pregunta cuántos son los dueños.' },
          'El bosque es de todas las familias; el lote, de don Jairo.')]],
    },
    luego: {
      'Los grupos étnicos': [
        ['Paso a paso: conocer cada grupo',
          xpMira('dibujo', 'Un **grupo étnico** es un pueblo con historia y rasgos propios dentro del país. Conoce cada uno.', TA([['indígenas', 'pueblos originarios'], ['afrocolombianos', 'raíces africanas'], ['raizales', 'San Andrés y Providencia'], ['palenqueros', 'San Basilio, Bolívar'], ['Rrom', 'pueblo gitano']], { al: 34 }), [
            ['Los pueblos indígenas ya vivían aquí antes de la llegada de los europeos, como el arhuaco.', { k: 1, on: 1 }],
            ['Las comunidades negras descienden de africanos; muchas viven en el Pacífico y el Caribe.', { k: 2, on: 2 }],
            ['Los raizales son el pueblo nativo del archipiélago de San Andrés, Providencia y Santa Catalina.', { k: 3, on: 3 }],
            ['Los palenqueros descienden de africanos esclavizados que huyeron y fundaron pueblos libres.', { k: 4, on: 4 }],
            ['San Basilio de Palenque, en Bolívar, conserva esa historia y su propia lengua.', { on: 4, r: 'palenque: pueblo de los que huyeron' }],
            ['El pueblo Rrom, o gitano, tiene tradiciones propias y su lengua es el romaní.', { k: 5, on: 5, r: '' }],
          ], 'Indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: cada uno con su historia.'),
          xpHaz('hoja', 'Pon al margen qué grupo es cada uno.', { modo: 'margen', rotulos: ['palenquero', 'indígena', 'raizal'], meta: [2, 0, 1], paras: [['Una familia isleña con antiguas raíces en Providencia.'], ['Unos tamboreros cuyo pueblo fundaron africanos que escaparon.'], ['El pueblo ticuna, que habita la Amazonía desde antes de la Colonia.']], pista: 'Fíjate en el lugar y en la historia que cuenta cada oración.' },
            'La isla es raizal, la huida a la libertad es palenquera y los ticuna son indígenas.')],
        ['Paso a paso: partir las palabras grandes',
          xpMira('dibujo', 'Una palabra larga se entiende si la **partes en pedazos**. Hagámoslo con las dos de esta lección.', TA([['pluri', 'varios'], ['étnico', 'de pueblos'], ['multi', 'muchos'], ['cultural', 'de formas de vivir']]), [
            ['«Pluri» quiere decir varios, como en «plural».', { k: 1, on: 1 }],
            ['«Étnico» habla de pueblos con identidad propia.', { k: 2, on: 2 }],
            ['Juntas: pluriétnico es que en un mismo país conviven distintos pueblos.', { on: 0, r: 'pluri + étnico' }],
            ['«Multi» quiere decir muchos.', { k: 3, on: 3, r: '' }],
            ['«Cultural» habla de formas de vivir: idiomas, creencias y costumbres.', { k: 4, on: 4 }],
            ['Ninguna de las dos cuenta cuánta gente hay: hablan de lo distinta que es.', { on: 0, r: 'multi + cultural' }],
            ['Y un archipiélago es un grupo de islas cercanas, como el de San Andrés.', { r: 'archipiélago: grupo de islas' }],
          ], 'Pluri y multi hablan de varios o muchos; étnico, de pueblos; cultural, de formas de vivir.'),
          xpHaz('hoja', 'Con esos pedazos, pon al margen la palabra que describe cada cosa.', { modo: 'margen', rotulos: ['multicolor', 'plurilingüe'], meta: [1, 0], paras: [['Un salón donde se usan varios idiomas.'], ['Una mochila tejida con muchos tonos.']], pista: 'Busca en cada palabra el pedazo que dice cuántos y el que dice de qué cosa se habla.' },
            'Varios idiomas: plurilingüe. Muchos tonos: multicolor.')],
      ],
      'Las lenguas': [
        ['Paso a paso: más lenguas y su territorio',
          xpMira('dibujo', 'Cada lengua étnica se une a **un pueblo** y a **un lugar**, donde es oficial. Mira más ejemplos.', TA([['ikun', 'pueblo arhuaco'], ['namtrik', 'pueblo misak'], ['creole', 'pueblo raizal'], ['palenquera', 'San Basilio'], ['castellano', 'todo el país']], { al: 34 }), [
            ['El ikun lo habla el pueblo arhuaco, en la Sierra Nevada de Santa Marta.', { k: 1, on: 1 }],
            ['El namtrik lo habla el pueblo misak, en el Cauca.', { k: 2, on: 2 }],
            ['El creole del archipiélago tiene base en el inglés.', { k: 3, on: 3 }],
            ['La lengua palenquera toma palabras del castellano y guarda raíces africanas.', { k: 4, on: 4 }],
            ['El castellano es oficial en todo el país; en sus territorios lo acompañan las otras.', { k: 5, on: 5 }],
            ['Oficial quiere decir que el Estado la reconoce: sirve ante las autoridades y en la escuela.', { on: 0, r: 'oficial: la reconoce el Estado' }],
          ], 'Una lengua étnica es oficial en el territorio de su pueblo, junto con el castellano.'),
          xpHaz('fichas', 'Pon la lengua que escucharías en cada lugar.', ficha(['en la Sierra Nevada', 'en Providencia', 'en un palenque de Bolívar'], ['ikun', 'creole', 'palenquera'], ['creole', 'palenquera', 'portugués', 'ikun'], 'Piensa qué pueblo vive en cada lugar y qué lengua habla. Una ficha sobra.'),
            'Sierra Nevada: ikun; Providencia: creole; palenque: lengua palenquera.')],
      ],
      'Derechos de los grupos étnicos': [
        ['Paso a paso: tres derechos, tres pistas',
          xpMira('hoja', 'Cada derecho deja una **pista**: quién es el dueño de la tierra o en qué momento se pregunta.', { paras: [['El pueblo misak siembra en tierras que son de todos sus miembros.'], ['Familias negras del Atrato comparten un título sobre sus tierras.'], ['Antes de hacer un puerto, se escucha al pueblo raizal.']] }, [
            ['Pueblo indígena y tierra de toda la comunidad: es un resguardo.', { luz: [0], nota: { 0: 'resguardo' } }],
            ['Comunidad negra y un solo título para sus familias: título colectivo.', { luz: [1], nota: { 1: 'título colectivo' } }],
            ['«Antes de» un proyecto se escucha al grupo: consulta previa.', { luz: [2], nota: { 2: 'consulta previa' } }],
            ['«Previa» quiere decir que va antes: avisar cuando ya está hecho no sirve.', { luz: [2] }],
            ['Las dos clases de tierra tienen algo en común: son de la comunidad, no de una persona.', { luz: [0, 1] }],
          ], 'Resguardo: tierra indígena común. Título colectivo: tierra común de comunidades negras. Consulta: antes.'),
          xpHaz('hoja', 'Pon al margen el derecho de cada caso.', { modo: 'margen', rotulos: ['consulta previa', 'resguardo', 'título colectivo'], meta: [0, 2, 1], paras: [['Los wayuu piden que los oigan antes de instalar molinos de viento en su tierra.'], ['En el Pacífico, cuarenta familias negras figuran juntas como dueñas de un terreno.'], ['Las tierras de los nasa en el Cauca son de toda la comunidad, no de cada familia.']], pista: 'Busca el «antes», y luego mira de qué pueblo es cada tierra.' },
            'Escuchar antes es consulta; la tierra negra común es título colectivo; la emberá, resguardo.')],
        ['Paso a paso: desmentir sobre la consulta',
          xpMira('hoja', 'Para **desmentir**, busca la oración que habla de lo mismo y no puede ser cierta junto a la apuesta.', { letras: ['?', '1', '2', '3'], paras: [['«La consulta previa se hace cuando la obra ya terminó».'], ['La obra del puerto duraría varios años.'], ['Al grupo se le pregunta antes de decidir el proyecto.'], ['Muchas comunidades viven cerca del mar.']] }, [
            ['La apuesta pone la pregunta al final de la obra.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de cuánto duraría, no de cuándo se pregunta.', { luz: [1] }],
            ['La 2 dice que se pregunta antes de decidir: choca de frente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de dónde viven: no toca el momento de preguntar.', { luz: [3] }],
            ['La prueba trata del mismo asunto y dice algo que no cabe con la apuesta.', { luz: [0, 2] }],
          ], 'Contra una apuesta sobre el momento, busca la oración que dice cuándo ocurre de verdad.'),
          xpHaz('hoja', 'Alguien dice: «solo el castellano puede ser oficial». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['En el país se habla mucho castellano.'], ['En sus territorios, las lenguas étnicas también son oficiales.'], ['Muchos jóvenes estudian inglés.']], pista: 'Busca la oración que nombra otra lengua con carácter oficial.' },
            'Si otras lenguas son oficiales en sus territorios, el castellano no es el único.')],
        ['Paso a paso: pistas para saber el grupo',
          xpMira('dibujo', 'Para saber de qué grupo habla un dato, busca la **pista**: una lengua, un lugar o un derecho.', TA([['el namtrik', 'indígenas misak'], ['Santa Catalina', 'raizales'], ['río Atrato', 'comunidades negras'], ['título colectivo', 'comunidades negras'], ['justicia propia', 'pueblos indígenas']], { al: 34 }), [
            ['Pista de lengua: el namtrik señala a los misak, un pueblo indígena.', { k: 1, on: 1 }],
            ['Pista de lugar: Santa Catalina es una isla del archipiélago, tierra de los raizales.', { k: 2, on: 2 }],
            ['A orillas del Atrato, en el Chocó, hay muchas comunidades negras.', { k: 3, on: 3 }],
            ['Pista de derecho: el título colectivo de la tierra se asocia a comunidades negras.', { k: 4, on: 4 }],
            ['Las autoridades indígenas pueden juzgar en su territorio con sus normas, respetando la Constitución.', { k: 5, on: 5 }],
            ['Usa también lo ya visto: el nombre del pueblo, su lugar y su idioma.', { on: 0, r: 'lengua, lugar o derecho' }],
          ], 'Una lengua, un lugar o un derecho te dicen de qué grupo habla cada dato.'),
          xpHaz('hoja', 'Pon al margen de qué grupo habla cada pista.', { modo: 'margen', rotulos: ['palenqueros', 'pueblo Rrom', 'raizales'], meta: [2, 0, 1], paras: [['Rezan y cantan en creole.'], ['Enseñan a los niños la lengua nacida en su palenque.'], ['Familias que se reconocen como gitanas.']], pista: 'Una pista es el creole, otra una lengua de palenque y otra el nombre del pueblo.' },
            'El creole señala a los raizales, el palenque a los palenqueros y «gitanas» al pueblo Rrom.')],
      ],
      'Más difícil: igualdad sin discriminación': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea se sostiene con **razones**. Los adornos de la historia, aunque ciertos, van al patio.', PI('Nadie vale menos por su religión', [['todos somos', 'iguales'], ['la fe no quita', 'derechos'], ['se puede pedir', 'protección']], ['el templo es azul', 'cantan el domingo']), [
            ['El techo es la idea: nadie vale menos por su religión.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución dice que todos nacen libres e iguales.', { k: 1, r: 'una norma' }],
            ['Segunda: prohíbe discriminar por la religión, así que la fe no quita derechos.', { k: 2, r: 'una prohibición' }],
            ['Tercera: quien es discriminado puede pedir protección, por ejemplo con una tutela.', { k: 3, r: 'un camino para reclamar' }],
            ['El color del templo no dice nada sobre el trato que merecen las personas.', { p: 1, r: '' }],
            ['Tampoco el día en que cantan: es parte de la escena.', { p: 2 }],
          ], 'Sostienen las normas, derechos y protecciones; los detalles de la escena solo adornan.'),
          xpHaz('fichas', '«El colegio respeta las creencias». Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['no obliga a nadie a rezar', 'nadie pierde cupo por su fe'], ['tiene un patio grande', 'nadie pierde cupo por su fe', 'las paredes son verdes', 'no obliga a nadie a rezar'], 'Busca lo que tiene que ver con creer o no creer; el edificio no cuenta.'),
            'No obligar a rezar y no negar cupos sostienen; el patio y las paredes adornan.')],
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto sobre derechos, revisa: ¿está **escrito**, se **deduce** o habría que inventarlo?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La consulta previa se hace antes de un proyecto que afecte a un grupo étnico.'], ['Una mina cambiaría la vida en el territorio de un pueblo indígena.'], ['La consulta va antes del proyecto.'], ['Antes de abrir la mina hay que consultar a ese pueblo.'], ['La mina daría muchos empleos.']] }, [
            ['Arriba, con T, hay una regla y un caso. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a repite la regla con otras palabras: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b sale de aplicar la regla al caso de la mina: se deduce.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c puede discutirse en la vida real, pero el texto no habla de empleos.', { luz: [4], nota: { 4: 'no está' } }],
            ['Una frase con «todos» o «siempre» pide aún más cuidado: ¿el texto llega tan lejos?', { luz: [] }],
          ], 'Escrito: lo señalas. Deducido: unes regla y caso. Inventado: no tiene dónde apoyarse.'),
          xpHaz('hoja', 'Texto: «En ese resguardo las escuelas usan la lengua propia. Irene estudia en una de ellas». Marca cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['En la escuela de Irene se usa la lengua propia.'], ['Las escuelas de ese resguardo usan la lengua propia.'], ['Irene es la mejor alumna de su curso.']], pista: 'Una repite el texto, otra junta las dos oraciones y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, lo de Irene se deduce y sus notas no aparecen.')],
        ['Paso a paso: la intrusa que no está',
          xpMira('hoja', 'En un **EXCEPTO**, busca cada opción en el texto. La que **ningún renglón** respalda es la intrusa.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['La ley protege tierras colectivas, la consulta previa y las lenguas propias.'], ['Tierras colectivas'], ['Consulta previa'], ['Viajar gratis en avión'], ['Lenguas propias']] }, [
            ['La pregunta: según el texto, la ley protege todo esto, EXCEPTO:', { luz: [0] }],
            ['La a y la b están nombradas tal cual en el texto.', { luz: [0, 1, 2], nota: { 1: 'está', 2: 'está' } }],
            ['La d también aparece, al final de la oración.', { luz: [0, 4], nota: { 4: 'está' } }],
            ['La c no sale por ningún lado: el texto no habla de aviones.', { luz: [3], nota: { 3: 'intrusa' } }],
            ['No uses lo que supones: usa solo lo que el texto respalda.', { luz: [0] }],
          ], 'La intrusa es la opción que no encuentra ningún apoyo en el texto.'),
          xpHaz('hoja', 'Texto: «En la fiesta del puerto se canta, se baila y se pesca». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Cantar'], ['Bailar'], ['Esquiar'], ['Pescar']], pista: 'Compara cada opción con las palabras del texto.' },
            'El texto no habla de esquiar.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['diversidad: estorbo', 'es riqueza protegida', 'ff'], ['una sola oficial', 'hay lenguas en su zona', 'ff'], ['avisar después', 'consultar antes', 'ff'], ['tierra común: mía', 'es de la comunidad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: ver la diversidad como un estorbo. La Constitución la reconoce y la protege.', { k: 1, on: 1 }],
            ['Error dos: olvidar que las lenguas étnicas son oficiales en sus territorios.', { k: 2, on: 2 }],
            ['Error tres: creer que basta con avisar cuando la obra ya está hecha.', { k: 3, on: 3 }],
            ['Error cuatro: pensar que una persona puede vender sola la tierra de todos.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta de qué grupo se habla y qué derecho está en juego.', { on: 0, r: '¿qué grupo? ¿qué derecho?' }],
          ], 'La diversidad se protege: lenguas, tierras comunes, consulta antes y el mismo valor para todos.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [0], paras: [['Un indígena tiene los derechos de todo colombiano y otros de su pueblo.'], ['Basta contarle el proyecto a la comunidad cuando termine.'], ['Un solo habitante puede vender el resguardo.'], ['Hablar con otro acento permite pagar menos salario.']], pista: 'Descarta las que se equivocan sobre la consulta, la tierra o la igualdad.' },
            'Los derechos de los grupos étnicos se suman a los de todos.')],
      ],
    },
    practica: {
      'Paso a paso: partir las palabras grandes': ['ajusta-alcance'],
      'Paso a paso: tres derechos, tres pistas': ['pinta-tipos'],
      'Paso a paso: desmentir sobre la consulta': ['comprueba-apuesta'],
      'Paso a paso: pistas para saber el grupo': ['genero-o-cita'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa que no está': ['sella-parrafo'],
    },
    cierre: 'Un país de varios pueblos y lenguas, con tierras comunes, consulta previa e igualdad, y cada afirmación probada en el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-constitucion.js
// Lecciones muy detalladas del mundo «icf-sc-constitucion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en lo que ya enseña el mundo base (normas, Estado, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });

  // Las tres ramas en columnas: v.k cuántas partes se ven (1 legislativa, 2 y 3 ejecutiva, 4 judicial, 5 concejo, 6 colaboran).
  const ramas = (v, K) => {
    const col = (i, t, filas, c) => {
      const x = 8 + i * 110;
      return K.r(x, 24, 104, 28, c, 7) + K.t(x + 52, 43, t, 's') + filas.map(([f, desde], j) => K.f(Math.min(1, v.k - desde + 1), K.r(x, 58 + j * 26, 104, 22, 'fn', 6) + K.t(x + 52, 73 + j * 26, f, 's'))).join('');
    };
    return K.t(170, 15, 'tres ramas', 's ta') +
      K.f(Math.min(1, v.k), col(0, 'legislativa', [['Congreso', 1], ['Senado', 1], ['Cámara', 1]], 'fa')) +
      K.f(Math.min(1, v.k - 1), col(1, 'ejecutiva', [['presidente', 2], ['ministros', 2], ['gobernadores', 3], ['alcaldes', 3]], 'fg')) +
      K.f(Math.min(1, v.k - 3), col(2, 'judicial', [['jueces', 4], ['tribunales', 4], ['altas cortes', 4]], 'ff')) +
      K.f(Math.min(1, v.k - 4), K.r(40, 170, 260, 26, 'fo', 7) + K.t(170, 188, 'concejo: normas del municipio', 's')) +
      K.f(Math.min(1, v.k - 5), K.t(170, 216, 'separadas, pero colaboran', 's tg'));
  };
  // Balanza de una tesis: v.a datos que apoyan, v.d que debilitan, v.n que no pesan; v.g inclinación (positiva: gana «apoya»).
  const balanza = (v, K) => {
    const g = v.g, carta = (x, y, s, c) => K.r(x, y, 150, 24, c, 6) + K.t(x + 75, y + 16, s, 's');
    let h = K.t(170, 18, v.t1, 's ta') + K.t(170, 35, v.t2, 's ta') + K.p([[158, 164], [182, 164], [170, 64]], 'fn') + K.l(85, 62 + g, 255, 62 - g, 'lg gr') +
      K.l(85, 62 + g, 85, 78 + g, 'lm') + K.l(255, 62 - g, 255, 78 - g, 'lm') + K.l(10, 78 + g, 160, 78 + g, 'la') + K.l(180, 78 - g, 330, 78 - g, 'lf');
    v.si.forEach((s, i) => { h += K.f(Math.min(1, v.a - i), carta(10, 82 + g + i * 28, s, 'fa')); });
    v.no.forEach((s, i) => { h += K.f(Math.min(1, v.d - i), carta(180, 82 - g + i * 28, s, 'ff')); });
    return h + K.t(78, 178, 'apoya', 'ta') + K.t(262, 178, 'debilita', 'tf') + K.f(v.n, K.r(60, 188, 220, 26, 'fn', 7) + K.t(170, 206, v.nada, 's tm')) + K.t(170, 232, v.r || '', 's tg');
  };
  const BAL = o => ({ dib: balanza, v: { a: 0, d: 0, n: 0, g: 0, r: '', ...o }, alto: 240 });
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    const n = v.c.length, w = n > 2 ? 104 : 130, x0 = 170 - (n * w + (n - 1) * 6) / 2;
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = x0 + i * (w + 6); h += K.f(Math.min(1, v.k - i), K.r(x, 80, w, 58, 'fo', 4) + K.t(x + w / 2, 104, a, 's') + K.t(x + w / 2, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: Estado y ramas
  xpDetalla('icf-sc-constitucion-1', {
    antes: [
      ['Desde cero: poder, autoridad y dinero público',
        xpMira('dibujo', 'Empecemos desde cero. Esta lección habla del **poder** del Estado. Primero, cuatro palabras que vas a oír mucho.', TA([['poder', 'decidir por otros'], ['autoridad', 'decide por su cargo'], ['funcionario', 'trabaja para el Estado'], ['dinero público', 'es de todos']]), [
          ['Tener poder es poder decidir cosas que afectan a otras personas.', { k: 1, on: 1 }],
          ['Una autoridad decide porque ocupa un cargo reconocido, como una alcaldesa o un juez.', { k: 2, on: 2 }],
          ['Un funcionario es una persona que trabaja para el Estado y cumple tareas oficiales.', { k: 3, on: 3 }],
          ['El dinero público es la plata que se reúne para cosas de todos. No es de quien gobierna.', { k: 4, on: 4 }],
          ['Cuando alguien decide por muchos, conviene preguntar quién lo puede frenar.', { on: 0, r: '¿quién lo frena?' }],
        ], 'Quien decide por muchos necesita reglas, límites y alguien que mire lo que hace.'),
        xpHaz('fichas', 'Pon a cada caso la palabra que le corresponde.', ficha(['empleada de un juzgado', 'la caja del municipio', 'ordenar cerrar calles'], ['funcionaria', 'dinero público', 'poder'], ['poder', 'dinero público', 'contrato', 'funcionaria'], 'Pregunta si es una persona que trabaja, una plata o la capacidad de decidir.'),
          'La empleada es funcionaria, la caja guarda dinero público y ordenar es usar el poder.')],
      ['Desde cero: impuesto, presupuesto y contrato',
        xpMira('dibujo', 'Para seguir el camino de una obra necesitas las palabras de la **plata pública**. Vamos una por una.', TA([['impuesto', 'pago para todos'], ['presupuesto', 'plan del gasto'], ['proyecto', 'propuesta sin aprobar'], ['contrato', 'acuerdo que obliga'], ['obra pública', 'se hace para la gente']], { al: 34 }), [
          ['Un impuesto es un pago obligatorio que sirve para los gastos de todos.', { k: 1, on: 1 }],
          ['El presupuesto dice cuánto dinero habrá en el año y en qué se va a gastar.', { k: 2, on: 2 }],
          ['Un proyecto es una propuesta: todavía no vale hasta que quien decide la apruebe.', { k: 3, on: 3 }],
          ['Un contrato es un acuerdo escrito: una empresa hace un trabajo y le pagan por él.', { k: 4, on: 4 }],
          ['Una obra pública es una construcción para la gente, como un acueducto o una calle.', { k: 5, on: 5 }],
          ['Aprobar es decir oficialmente que sí. Sin ese sí, el proyecto se queda en papel.', { on: 0, r: 'aprobar = dar el sí oficial' }],
        ], 'Cada palabra nombra una pieza distinta del manejo del dinero público: no las mezcles.'),
        xpHaz('fichas', 'Pon el nombre que le toca a cada papel o pago.', ficha(['pago por tener casa', 'cuánto irá a salud', 'firman pintor y colegio'], ['un impuesto', 'el presupuesto', 'un contrato'], ['un contrato', 'una ley', 'un impuesto', 'el presupuesto'], 'Uno se paga por obligación, otro reparte la plata del año y otro lo firman dos partes.'),
          'Lo que se paga es impuesto, el reparto del gasto es presupuesto y lo firmado, contrato.')],
    ],
    luego: {
      'Estado social de derecho': [['Paso a paso: las otras palabras del artículo 1',
        xpMira('dibujo', 'El artículo 1 dice más: Colombia es una **República** y tiene otras características. Vamos palabra por palabra.', TA([['República', 'gobernantes sin rey'], ['descentralizada', 'lo local decide'], ['participativa', 'la gente interviene'], ['pluralista', 'caben ideas distintas'], ['dignidad humana', 'nadie es una cosa']], { al: 34 }), [
          ['República: no hay rey; quienes gobiernan ocupan su cargo por un tiempo.', { k: 1, on: 1 }],
          ['Descentralizada: no todo se decide en la capital; departamentos y municipios deciden lo suyo.', { k: 2, on: 2 }],
          ['Democrática y participativa: la gente elige a quien gobierna y puede intervenir en decisiones.', { k: 3, on: 3 }],
          ['Pluralista: caben personas con ideas, creencias y formas de vivir distintas.', { k: 4, on: 4 }],
          ['Respeta la dignidad humana: cada persona vale por sí misma y merece buen trato.', { k: 5, on: 5 }],
          ['Y pone por delante el interés general: lo que conviene a todos pesa más que un capricho.', { on: 0, r: 'primero, el interés general' }],
        ], 'Además de social y de derecho: República descentralizada, participativa y pluralista.'),
        xpHaz('hoja', 'Pon al margen qué palabra del artículo 1 se ve en cada caso.', { modo: 'margen', rotulos: ['pluralista', 'descentralizada', 'participativa'], meta: [2, 0, 1], paras: [['Los vecinos votan en qué gastar una parte del dinero.'], ['En la misma plaza se reúnen iglesias distintas sin prohibirse.'], ['Un municipio fija el horario de su plaza de mercado.']], pista: 'Pregunta si la gente interviene, si caben creencias distintas o si decide lo local.' },
          'Votar el gasto es participar, las iglesias son pluralismo y el horario local, descentralización.')]],
      'Tres ramas': [['Paso a paso: quién es quién en cada rama',
        xpMira('dibujo', 'Cada rama tiene **sus propias personas**. Pongamos nombres en cada una, sin afán.', { dib: ramas, v: { k: 0 }, alto: 224 }, [
          ['La rama legislativa es el Congreso, con dos grupos elegidos por voto: Senado y Cámara.', { k: 1 }],
          ['En la ejecutiva están el presidente y sus ministros, que le ayudan a gobernar cada tema.', { k: 2 }],
          ['También son de la ejecutiva los gobernadores de departamento y los alcaldes de municipio.', { k: 3 }],
          ['En la judicial están los jueces, los tribunales de varios jueces y las altas cortes.', { k: 4 }],
          ['El concejo aprueba normas de un municipio, pero no es el Congreso: es otra corporación.', { k: 5 }],
          ['Las ramas tienen tareas separadas, pero deben colaborar para cumplir los fines del Estado.', { k: 6 }],
        ], 'Cada rama tiene sus integrantes y su tarea: están separadas, pero colaboran.'),
        xpHaz('fichas', 'Pon quién cumple cada papel.', ficha(['parte del Congreso', 'dirige la salud del país', 'resuelve en un juzgado'], ['la Cámara', 'un ministro', 'un juez'], ['un juez', 'la Cámara', 'un concejal', 'un ministro'], 'Recuerda las columnas: una es de leyes, otra de gobierno y otra de pleitos.'),
          'La Cámara es del Congreso, el ministro ayuda a gobernar y el juez resuelve pleitos.')],
      ['Paso a paso: la rama se reconoce por el verbo',
        xpMira('hoja', 'Para saber la rama, mira **qué se está haciendo**: el verbo. Practiquemos con casos nuevos.', { paras: [['La Cámara aprueba una ley de turismo.'], ['Un alcalde organiza la recolección de basuras.'], ['Un juez decide a quién le toca una herencia.'], ['Una ministra pone en marcha un plan de vacunas.']] }, [
          ['«Aprueba una ley»: crea una regla para todos. Eso es legislar.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['«Organiza las basuras»: pone a funcionar un servicio. Eso es gobernar.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['«Decide a quién le toca»: hay un pleito y alguien lo resuelve según la ley. Es juzgar.', { luz: [2], nota: { 2: 'judicial' } }],
          ['«Pone en marcha un plan»: hace que algo se cumpla. También es gobernar.', { luz: [3], nota: { 3: 'ejecutiva' } }],
          ['Tres preguntas: ¿crea la regla, la pone en marcha o resuelve un pleito?', { luz: [0, 1, 2] }],
        ], 'Crear la ley es legislativa; ponerla en marcha, ejecutiva; resolver un pleito con la ley, judicial.'),
        xpHaz('hoja', 'Pon al margen la rama que actúa en cada oración.', { modo: 'margen', rotulos: ['judicial', 'ejecutiva', 'legislativa'], meta: [2, 0, 1], paras: [['El Congreso cambia las reglas sobre arriendos.'], ['Un tribunal resuelve un pleito entre dos vecinos.'], ['Una alcaldesa pone a funcionar comedores escolares.']], pista: 'Fíjate en el verbo: cambia reglas, resuelve un pleito o pone a funcionar.' },
          'Cambiar reglas es legislar, resolver el pleito es juzgar y abrir comedores es gobernar.')]],
      'Los que vigilan': [['Paso a paso: ¿hace el trabajo o lo vigila?',
        xpMira('dibujo', 'Hay entidades que **hacen** y otras que **vigilan**. Una sola pregunta las separa.', TA([['gobernación', 'rama: gobierna'], ['juzgado', 'rama: juzga'], ['personería', 'control: acompaña'], ['Defensoría', 'control: derechos']]), [
          ['La pregunta es esta: ¿hace el trabajo del Estado o revisa a quienes lo hacen?', { r: '¿hace o vigila?' }],
          ['Una gobernación dirige un departamento: hace el trabajo. Es parte de una rama.', { k: 1, on: 1, r: '' }],
          ['Un juzgado es la oficina de un juez: resuelve pleitos. También es parte de una rama.', { k: 2, on: 2 }],
          ['La personería, en cada municipio, ayuda a la gente y mira que se respeten sus derechos.', { k: 3, on: 3 }],
          ['La Defensoría del Pueblo defiende los derechos en todo el país: es órgano de control.', { k: 4, on: 4 }],
          ['Las cortes juzgan: aunque revisen normas, son parte de la rama judicial.', { on: 0, r: 'quien juzga está en una rama' }],
        ], 'Gobernar, legislar y juzgar son tareas de las ramas; vigilar y pedir cuentas, de los órganos de control.'),
        xpHaz('hoja', 'Toca las **dos** tareas que son de **control**.', { modo: 'toca', meta: [1, 3], paras: [['Repartir los mercados de un programa.'], ['Averiguar si un funcionario maltrató a un usuario.'], ['Dictar la decisión en un pleito de familia.'], ['Revisar en qué se gastó la plata de un comedor.']], pista: 'Controlar es mirar lo que otro hizo y pedirle cuentas.' },
          'Averiguar la conducta y revisar el gasto es vigilar; repartir y decidir pleitos es hacer.')],
      ['Paso a paso: buscar por los comienzos',
        xpMira('hoja', 'A veces solo ves el **comienzo** de cada párrafo. Igual puedes saber dónde buscar cada respuesta.', { paras: [['La biblioteca del pueblo abrió en una casa vieja…'], ['Para prestar un libro se pide un carné…'], ['Cuando un libro se pierde, quien lo tenía…'], ['Los sábados, además, hay talleres de lectura…']] }, [
          ['Cada comienzo anuncia un tema, como el letrero de una caja guardada.', { luz: [] }],
          ['¿Dónde busco qué pasa si pierdo un libro? En el que habla de un libro perdido.', { luz: [2], nota: { 2: 'si se pierde' } }],
          ['¿Y qué necesito para llevarme uno? En el que habla de prestar.', { luz: [1], nota: { 1: 'prestar' } }],
          ['La pregunta puede usar otras palabras: «llevarme uno» quiere decir «prestar».', { luz: [1] }],
          ['No hace falta saber la respuesta: solo en cuál párrafo va a estar.', { luz: [] }],
          ['«Además» avisa que el párrafo suma algo nuevo a lo que ya se contó.', { luz: [3] }],
        ], 'El comienzo dice el tema del párrafo: une cada pregunta con la idea, no solo con una palabra copiada.'),
        xpHaz('hoja', 'Toca el comienzo donde buscarías **cuánto cuesta tener un puesto**.', { modo: 'toca', meta: [1], paras: [['La plaza de mercado se construyó hace muchos años…'], ['Cada mes, los comerciantes pagan por su local…'], ['Para mantenerla limpia, cada mañana…'], ['En diciembre los pasillos se llenan…']], pista: 'La pregunta habla de plata: ¿qué comienzo habla de pagar?' },
          'El párrafo que habla de pagar por el local es el que responde cuánto cuesta.')]],
      'Más difícil: ramas y control en un mismo caso': [
        ['Paso a paso: el camino de una decisión',
          xpMira('dibujo', 'Muchas decisiones del Estado van **en cadena**: cada paso necesita el anterior. Mira el camino de una ley.', TA([['1. el Congreso la aprueba'], ['2. el presidente la firma'], ['3. un ciudadano la demanda'], ['4. la Corte Constitucional decide']], { fl: 1 }), [
            ['Primero, el Congreso discute el proyecto de ley y lo aprueba.', { k: 1, on: 1 }],
            ['Después, el presidente la sanciona: la firma, y la ley se publica para que se conozca.', { k: 2, on: 2 }],
            ['Luego, alguien que la cree contraria a la Constitución puede demandarla.', { k: 3, on: 3 }],
            ['Para una ley, esa demanda la estudia y la decide la Corte Constitucional.', { k: 4, on: 4 }],
            ['Palabras como «primero», «antes» y «solo entonces» muestran el orden.', { on: 0, r: 'palabras que dan el orden' }],
            ['Pregunta siempre: ¿qué tuvo que pasar antes para que esto fuera posible?', { r: '¿qué tuvo que pasar antes?' }],
          ], 'Ordena preguntando qué necesita cada paso para poder ocurrir.'),
          xpHaz('fichas', 'Un **pleito** (desacuerdo) llega a un juez, cuya decisión se llama **sentencia**. Ordena.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['llega la demanda', 'oye a las partes', 'dicta sentencia', 'se cumple'], ['dicta sentencia', 'se cumple', 'llega la demanda', 'oye a las partes'], 'El juez no puede decidir sobre algo que no ha llegado ni sin haber escuchado.'),
            'Primero llega el pedido, luego se escucha, después se decide y al final se cumple.')],
        ['Paso a paso: escrito, deducido o inventado',
          xpMira('hoja', 'Con un caso del Estado, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'T', 'a', 'b', 'c'], paras: [['La personería atiende quejas solo los lunes y los jueves.'], ['Rosa únicamente puede ir un jueves.'], ['El personero pidió a un funcionario explicar una demora.'], ['Esa oficina recibe quejas dos días por semana.'], ['Si Rosa va a poner su queja, será un jueves.'], ['El funcionario es nuevo en el cargo.']] }, [
            ['Las oraciones con T son el texto. Abajo hay tres frases para revisar.', { luz: [0, 1, 2] }],
            ['La a dice con otras palabras la primera oración: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
            ['La b no está escrita, pero sale de juntar los días de atención con los de Rosa.', { luz: [0, 1, 4], nota: { 4: 'se deduce' } }],
            ['La c puede ser cierta o falsa: nada en el texto lo cuenta. No está.', { luz: [5], nota: { 5: 'no está' } }],
            ['Ojo: pedir explicaciones es preguntar. Con eso solo no se sabe si alguien obró mal.', { luz: [2] }],
            ['«Solo» y «únicamente» cierran posibilidades: con ellas se puede deducir.', { luz: [0, 1] }],
          ], 'Dice: está escrito. Se deduce: se sigue de lo escrito. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El inspector no puede multar sin oír antes al dueño de la tienda». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 1, 0], paras: [['El dueño de la tienda dijo mentiras.'], ['Si lo multó sin oírlo, el inspector se saltó una regla.'], ['Antes de multar, el inspector tiene que oír al dueño.']], pista: 'Una repite el texto, otra aplica la regla a un caso y otra cuenta algo que nadie dijo.' },
            'La última repite la regla, la del medio la aplica y las mentiras no aparecen.')],
        ['Paso a paso: una tesis en la balanza',
          xpMira('dibujo', 'Una **tesis** es una idea que alguien defiende. Cada dato puede **apoyarla**, **debilitarla** o no pesar.', BAL({ t1: 'Tesis: el mercado campesino ocupa', t2: 'la plaza, pero abarata la comida', si: ['no se puede jugar'], no: ['la comida subió', 'la plaza sigue libre'], nada: 'la plaza es redonda' }), [
            ['Esta tesis tiene dos partes: ocupa la plaza y abarata la comida.', { r: 'dos partes' }],
            ['Los sábados no se puede jugar allí: eso apoya que el mercado ocupa la plaza.', { a: 1, g: 8, r: 'apoya: ocupa la plaza' }],
            ['Si la comida subió desde que hay mercado, choca con «abarata»: la debilita.', { d: 1, g: 0, r: 'choca con «abarata»' }],
            ['Si la plaza sigue libre los sábados, choca con «ocupa»: también la debilita.', { d: 2, g: -8, r: 'choca con «ocupa»' }],
            ['La plaza es redonda: aunque sea cierto, no cambia nada. No pesa.', { n: 1, r: 'no toca la idea' }],
            ['Pregunta: si este dato es cierto, ¿creo más, creo menos o me da igual?', { r: '¿creo más, menos o igual?' }],
          ], 'Apoya lo que hace creíble alguna parte; debilita lo que choca con ella; lo ajeno no pesa.'),
          xpHaz('hoja', '**Tesis:** reunir al barrio toma tiempo, pero calma las peleas. Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El salón comunal está pintado de amarillo.'], ['Después de reunirse, hubo menos quejas entre vecinos.'], ['Se reunieron muchas veces y las peleas aumentaron.']], pista: 'Imagina que cada dato es cierto: ¿crees más en la tesis, menos o te da igual?' },
            'Menos quejas apoya, más peleas debilita y el color del salón no pesa.')],
        ['Paso a paso: la opción que cambia de actor',
          xpMira('hoja', 'En un **EXCEPTO**, la intrusa a veces usa palabras del texto pero cambia **quién** hizo la acción.', { letras: ['T', 'T', 'T', 'a', 'b', 'c', 'd'], paras: [['La personería recibió las quejas de las familias.'], ['La alcaldesa mandó reparar el acueducto.'], ['Un juez ordenó entregar agua mientras tanto.'], ['Las quejas llegaron a la personería.'], ['La alcaldesa dio la orden de reparar.'], ['Un juez decidió algo sobre el agua.'], ['La personería ordenó entregar agua.']] }, [
            ['La pregunta sería: según el texto, todo esto pasó, EXCEPTO una cosa.', { luz: [0, 1, 2] }],
            ['La a se prueba con la primera oración.', { luz: [0, 3], nota: { 3: 'está' } }],
            ['La b se prueba con la segunda, y la c, con la tercera.', { luz: [1, 2, 4, 5], nota: { 4: 'está', 5: 'está' } }],
            ['La d suena bien: habla de la personería y de entregar agua.', { luz: [6] }],
            ['Pero quien ordenó entregar agua fue un juez: cambió el actor. Es la intrusa.', { luz: [2, 6], nota: { 6: 'intrusa' } }],
            ['Revisa siempre dos cosas: qué se hizo y quién lo hizo.', { luz: [] }],
          ], 'Una opción puede usar palabras del texto y ser falsa: comprueba quién hace cada acción.'),
          xpHaz('hoja', 'Texto: «El Senado aprobó la ley y la alcaldía la aplicó». Todo es cierto, **excepto** una frase. Tócala.', { modo: 'toca', meta: [2], paras: [['El Senado le dio el sí a una norma.'], ['La alcaldía puso en marcha la ley.'], ['La alcaldía fue la que aprobó la ley.'], ['Hubo una ley.']], pista: 'Para cada frase, pregunta quién hizo esa acción según el texto.' },
            'La alcaldía aplicó la ley; quien la aprobó fue el Senado.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = Congreso', 'son corporaciones distintas', 'ff'], ['Contraloría condena', 'condena un juez', 'ff'], ['ramas sin trato', 'colaboran entre sí', 'ff'], ['social = fiesta', 'vida digna para todos', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que el concejo del municipio es el Congreso.', { k: 1, on: 1 }],
            ['Error dos: creer que la Contraloría mete presos. Ella cuida la plata; los delitos los juzga un juez.', { k: 2, on: 2 }],
            ['Error tres: pensar que separar el poder es que las ramas no se hablen.', { k: 3, on: 3 }],
            ['Error cuatro: leer «social» como reunión o fiesta. Habla de garantizar una vida digna.', { k: 4, on: 4 }],
            ['Y recuerda: abrir una investigación no es lo mismo que condenar.', { on: 0, r: 'investigar no es condenar' }],
          ], 'Cada autoridad tiene su tarea: no mezcles al concejo con el Congreso ni a quien vigila con quien condena.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal es una parte del Senado.'], ['La Contraloría manda a la cárcel a quien roba.'], ['Las tres ramas tienen prohibido colaborar.'], ['En un pueblo sin agua, un Estado social tiene una tarea pendiente.']], pista: 'Descarta las que mezclan cargos o exageran lo que significa separar.' },
            'La última es la correcta: «social» obliga a atender necesidades básicas.')],
      ],
    },
    practica: {
      'Paso a paso: la rama se reconoce por el verbo': ['pinta-tipos'],
      'Paso a paso: ¿hace el trabajo o lo vigila?': ['genero-o-cita'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: el camino de una decisión': ['pasos-del-proceso'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
      'Paso a paso: una tesis en la balanza': ['balanza-tesis'],
      'Paso a paso: la opción que cambia de actor': ['sella-parrafo'],
    },
    cierre: 'Poder con límites, Estado social de derecho, tres ramas, órganos de control y cómo comprobar cada cosa en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: mecanismos
  xpDetalla('icf-sc-constitucion-2', {
    antes: [
      ['Desde cero: reclamar ante alguien',
        xpMira('dibujo', 'Empecemos desde cero. Antes de las herramientas, entiende **a quién** se le puede reclamar y quién decide.', TA([['reclamar', 'pedir lo que te deben'], ['autoridad', 'tiene cargo del Estado'], ['particular', 'no es autoridad'], ['juez', 'decide según la ley'], ['fallo', 'decisión del juez']], { al: 34 }), [
          ['Reclamar es pedir, con razones, algo que te deben o que te están quitando.', { k: 1, on: 1 }],
          ['A veces se reclama a una autoridad: una oficina o una persona con un cargo del Estado.', { k: 2, on: 2 }],
          ['Un particular es quien no es autoridad: una empresa, un vecino o un colegio privado.', { k: 3, on: 3 }],
          ['Un juez escucha el caso y decide según la ley.', { k: 4, on: 4 }],
          ['Su decisión se llama fallo, y cumplirlo es obligatorio.', { k: 5, on: 5 }],
        ], 'Se reclama a autoridades o a particulares; si hace falta, un juez decide con un fallo.'),
        xpHaz('hoja', 'Toca los **dos** que son particulares.', { modo: 'toca', meta: [0, 2], paras: [['Una tienda de celulares'], ['Una secretaría de gobierno'], ['El dueño de un edificio de apartamentos'], ['Una gobernación']], pista: 'Descarta las oficinas que son parte del Estado.' },
          'La tienda y el dueño del edificio no son autoridades.')],
      ['Desde cero: lo básico de cada persona',
        xpMira('dibujo', 'Hay derechos tan básicos que se llaman **fundamentales**: son de cada persona. Mira algunos.', TA([['vida', 'seguir viviendo'], ['igualdad', 'sin discriminación'], ['libertad', 'moverte y opinar'], ['salud', 'recibir atención'], ['educación', 'sobre todo de niños']], { al: 34 }), [
          ['La vida es el primero: sin ella no se puede disfrutar ningún otro.', { k: 1, on: 1 }],
          ['La igualdad: nadie puede ser tratado peor por quién es.', { k: 2, on: 2 }],
          ['La libertad: moverte, pensar y decir lo que opinas.', { k: 3, on: 3 }],
          ['La salud y la educación, en especial la de niñas y niños, también se protegen así.', { k: 5, on: 0 }],
          ['Un derecho se vulnera cuando ya se está dañando.', { r: 'vulnerar: ya hay daño' }],
          ['Se amenaza cuando está en peligro de dañarse. En ambos casos se puede reclamar.', { r: 'amenazar: viene el daño' }],
        ], 'Fundamentales: vida, igualdad, libertad, salud y educación. Vulnerar es dañar; amenazar, poner en peligro.'),
        xpHaz('hoja', 'Pon al margen si el derecho ya está vulnerado o solo amenazado.', { modo: 'margen', rotulos: ['ya vulnerado', 'amenazado'], meta: [1, 0], paras: [['Un joven recibe mensajes que anuncian que lo van a golpear.'], ['A una niña ya la sacaron del colegio sin razón.']], pista: 'Pregunta si el daño ya ocurrió o todavía puede ocurrir.' },
          'Los mensajes anuncian un daño; la salida del colegio ya es un daño.')],
    ],
    luego: {
      'Las herramientas': [
        ['Paso a paso: ¿de una persona o de todos?',
          xpMira('hoja', 'Entre **tutela** y **acción popular** decide una pregunta: ¿de quién es el derecho que se afecta?', { paras: [['A Nora le publican sus fotos privadas sin permiso.'], ['Se está malgastando la plata de toda la alcaldía.'], ['A un joven lo echan del trabajo por su religión.'], ['Un teatro público no tiene salidas de emergencia.']] }, [
            ['Publicar sus fotos daña la intimidad de Nora, un derecho fundamental: tutela.', { luz: [0], nota: { 0: 'tutela' } }],
            ['La plata de la alcaldía es de todos: cuidarla es colectivo. Camino: acción popular.', { luz: [1], nota: { 1: 'popular' } }],
            ['Echar a alguien por su religión daña la igualdad de esa persona: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Las salidas protegen a cualquiera que entre: seguridad de todos. Acción popular.', { luz: [3], nota: { 3: 'popular' } }],
            ['Que sean varios no basta: tres alumnos golpeados tienen cada uno su propio derecho.', { luz: [] }],
            ['Pregunta: ¿el daño cae sobre alguien con nombre o sobre un bien que todos comparten?', { luz: [] }],
          ], 'Derecho fundamental de alguien: tutela. Bien que comparten todos: acción popular.'),
          xpHaz('hoja', 'Toca los **dos** casos que afectan un derecho **fundamental** de alguien.', { modo: 'toca', meta: [1, 3], paras: [['Un puente público sin barandas pone en riesgo a cualquiera.'], ['A Leo le leen sus cartas privadas sin permiso.'], ['El humo de una ladrillera ensucia el aire de todo el pueblo.'], ['A dos hermanas las encierran contra su voluntad.']], pista: 'Busca los casos donde el daño cae sobre personas concretas y no sobre un bien de todos.' },
            'Leo y las hermanas sufren un daño propio; el puente y el aire son asunto de todos.')],
        ['Paso a paso: la petición por dentro',
          xpMira('dibujo', 'El **derecho de petición** es la herramienta más usada. Veamos sus piezas, una por una.', TA([['quién', 'cualquier persona'], ['cómo', 'escrita o de palabra'], ['tono', 'con respeto'], ['respuesta', 'de fondo'], ['plazo general', '15 días hábiles']], { al: 34 }), [
            ['Cualquier persona puede presentar una petición, y no necesita abogado.', { k: 1, on: 1 }],
            ['Se puede hacer por escrito o de palabra.', { k: 2, on: 2 }],
            ['Tiene que ser respetuosa: se pide sin insultar a nadie.', { k: 3, on: 3 }],
            ['La respuesta debe ser de fondo: contestar justo lo que se preguntó.', { k: 4, on: 4 }],
            ['Por regla general hay quince días hábiles: no cuentan fines de semana ni festivos.', { k: 5, on: 5 }],
            ['De fondo no significa decir que sí: pueden negar, pero explicando por qué.', { on: 4, r: 'pueden negar, con razones' }],
          ], 'Petición: respetuosa, escrita o de palabra, con respuesta de fondo y dentro del plazo.'),
          xpHaz('hoja', 'Pon al margen si cada respuesta contesta de fondo.', { modo: 'margen', rotulos: ['sí es de fondo', 'no es de fondo'], meta: [1, 0], paras: [['Preguntan cuándo arreglan un techo y responden: «Gracias por escribirnos».'], ['Piden un cupo y responden: «No es posible: todos los grupos están llenos».']], pista: 'Pregunta si, después de leer, la persona ya sabe lo que preguntó.' },
            'El agradecimiento no contesta; la negativa explicada sí resuelve lo pedido.')],
        ['Paso a paso: las otras tres herramientas',
          xpMira('dibujo', 'Quedan tres herramientas que van ante un **juez**. Mira para qué sirve cada una.', TA([['acción popular', 'bienes de todos'], ['de cumplimiento', 'norma ignorada'], ['habeas corpus', 'libertad personal'], ['plazo del habeas', '36 horas']]), [
            ['La acción popular defiende lo de todos: ambiente, espacio público, salud de todos y plata pública.', { k: 1, on: 1 }],
            ['La de cumplimiento sirve cuando una ley o una decisión oficial existe y no se obedece.', { k: 2, on: 2 }],
            ['El habeas corpus protege a quien está privado de su libertad de manera ilegal.', { k: 3, on: 3 }],
            ['Es muy urgente: un juez debe resolverlo en treinta y seis horas como máximo.', { k: 4, on: 4 }],
            ['Otra persona puede pedirlo en nombre de quien está encerrado.', { on: 3, r: 'lo puede pedir un familiar' }],
          ], 'Popular: lo de todos. Cumplimiento: norma ignorada. Habeas corpus: libertad, en 36 horas.'),
          xpHaz('hoja', 'Toca el caso que pide una **acción de cumplimiento**.', { modo: 'toca', meta: [1], paras: [['Un señor quiere saber a qué hora atiende la alcaldía.'], ['Una ordenanza, norma del departamento, manda atender primero a los mayores y no la obedecen.'], ['Un joven sigue encerrado sin ninguna razón legal.']], pista: 'Busca el caso donde ya hay una norma y alguien no la obedece.' },
            'La ordenanza existe y la ignoran: se exige que se cumpla.')],
        ['Paso a paso: atar cada caso a su herramienta',
          xpMira('hoja', 'Ahora todo junto. En cada caso, pregunta **qué está pasando de verdad** antes de escoger.', { paras: [['Una vecina quiere que le den una constancia en la alcaldía.'], ['Una resolución manda abrir los sábados y la oficina no lo hace.'], ['A un estudiante le prohíben publicar su opinión.'], ['Un preso cumplió su pena y no lo dejan salir.']] }, [
            ['Solo necesita que le entreguen un papel: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
            ['Ya hay una resolución, que es una decisión escrita, y la ignoran: cumplimiento.', { luz: [1], nota: { 1: 'cumplimiento' } }],
            ['Le quitan la libertad de expresarse, un derecho fundamental suyo: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Está encerrado sin razón legal: habeas corpus.', { luz: [3], nota: { 3: 'habeas corpus' } }],
            ['Cuatro pistas: pedir algo, una norma ignorada, un derecho fundamental o estar encerrado.', { luz: [] }],
          ], 'Pedir: petición. Norma ignorada: cumplimiento. Derecho fundamental: tutela. Encierro ilegal: habeas corpus.'),
          xpHaz('hoja', 'Pon al margen la herramienta de cada caso.', { modo: 'margen', rotulos: ['petición', 'tutela', 'cumplimiento'], meta: [2, 0, 1], paras: [['Un acuerdo, norma que aprueba el concejo, fija horas sin ruido y nadie lo hace cumplir.'], ['Un egresado pide a la universidad pública copia de sus notas.'], ['A una trabajadora la maltratan por venir de otra región.']], pista: 'Identifica primero el que ya tiene una norma; luego, el que solo pide algo.' },
            'Norma ignorada: cumplimiento; una copia: petición; igualdad atacada: tutela.')],
      ],
      'La tutela y su condición': [
        ['Paso a paso: la tutela de principio a fin',
          xpMira('dibujo', 'Sigamos una **tutela** desde que se presenta hasta que se revisa. Un paso a la vez.', TA([['1. se presenta ante un juez'], ['2. el juez decide: máximo 10 días'], ['3. quien no acepta, impugna'], ['4. la Corte puede revisarla']], { fl: 1 }), [
            ['La presenta la persona afectada, o alguien en su nombre, ante un juez.', { k: 1, on: 1 }],
            ['No hace falta abogado ni palabras difíciles: basta contar lo que pasa.', { on: 1, r: 'sin abogado' }],
            ['El juez tiene máximo diez días para decidir. Ese plazo es el de la tutela.', { k: 2, on: 2, r: '' }],
            ['Impugnar es pedir que un juez superior revise el fallo.', { k: 3, on: 3 }],
            ['La Corte Constitucional puede escoger algunos fallos de tutela para revisarlos.', { k: 4, on: 4 }],
            ['La orden del juez se cumple de inmediato, aunque alguien la impugne.', { on: 2, r: 'se cumple de una vez' }],
            ['No confundas plazos: la petición, la tutela y las órdenes tienen tiempos distintos.', { on: 0, r: 'cada cosa, su plazo' }],
          ], 'Ante un juez y sin abogado; se decide en diez días como máximo y la orden se cumple de una vez.'),
          xpHaz('hoja', 'Pon al margen en qué momento de la tutela ocurre cada cosa.', { modo: 'margen', rotulos: ['antes del fallo', 'es el fallo', 'después del fallo'], meta: [2, 0, 1], paras: [['La entidad pide a otro juez que estudie lo decidido.'], ['Una madre cuenta al juez lo que le pasa a su hijo.'], ['El juez ordena proteger el derecho del niño.']], pista: 'Primero se cuenta el problema, luego se ordena algo y solo entonces se puede discutir.' },
            'Contar el caso va antes, la orden es el fallo y pedir revisión viene después.')],
        ['Paso a paso: palabras que ponen límites',
          xpMira('hoja', 'Algunas palabras **ponen un límite**. Sirven para desmentir a quien dice que algo vale «siempre».', { letras: ['?', '1', '2', '3'], paras: [['«Se puede pedir copia de cualquier documento».'], ['Toda persona puede pedir copias de documentos públicos.'], ['Pero la ley mantiene en reserva algunos de ellos.'], ['La respuesta llega dentro de un plazo.']] }, [
            ['Alguien apuesta esto. «Cualquier» no deja ninguna excepción.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La oración 1 parece darle la razón: habla de pedir documentos.', { luz: [1] }],
            ['La 2 empieza con «Pero»: la ley guarda en secreto algunos de ellos.', { luz: [2] }],
            ['Si algunos documentos son secretos, no se pueden pedir todos. La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla del plazo, no de cuáles documentos: no sirve.', { luz: [3] }],
            ['«Solo», «salvo», «excepto» y «sin embargo» también ponen límites.', { luz: [] }],
          ], 'Contra un «siempre» o un «cualquiera», busca la oración que pone el límite.'),
          xpHaz('hoja', 'Alguien dice: «el parque abre a toda hora». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['El parque es de todos los vecinos.'], ['Tiene una cancha y juegos infantiles.'], ['Pero cierra sus puertas a las nueve de la noche.']], pista: 'Busca la oración que pone un límite al horario.' },
            'Si cierra a las nueve, no abre a toda hora.')],
      ],
      'Más difícil: una herramienta lleva a otra': [
        ['Paso a paso: ordenar un caso hasta el fallo',
          xpMira('dibujo', 'Ordenar un caso es preguntar **qué tuvo que pasar antes**. Mira un caso de habeas corpus.', TA([['1. detienen a alguien sin razón'], ['2. su familia pide habeas corpus'], ['3. un juez revisa en pocas horas'], ['4. el juez ordena soltarlo']], { fl: 1 }), [
            ['Primero está el problema: sin problema, nadie reclama nada.', { k: 1, on: 1 }],
            ['Luego alguien pide ayuda: aquí, la familia pide un habeas corpus.', { k: 2, on: 2 }],
            ['Después el juez estudia el pedido: no puede estudiar lo que nadie le llevó.', { k: 3, on: 3 }],
            ['Al final decide: la orden llega después de revisar.', { k: 4, on: 4 }],
            ['«Entonces», «después» y «al final» son pistas del orden.', { on: 0, r: 'palabras que dan el orden' }],
          ], 'Problema, pedido, estudio y decisión: cada paso se apoya en el anterior.'),
          xpHaz('fichas', 'Un caso de acción de cumplimiento. Pon cada hecho en su puesto.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['sale la norma', 'la piden y nada', 'se acude al juez', 'el juez ordena'], ['se acude al juez', 'sale la norma', 'el juez ordena', 'la piden y nada'], 'No se puede ir al juez sin haberle pedido antes a la autoridad que cumpla.'),
            'Primero la norma, luego el reclamo sin respuesta, después el juez y al final la orden.')],
        ['Paso a paso: las razones de un fallo',
          xpMira('dibujo', 'Un fallo es como un **techo**: se sostiene con razones. Los detalles del cuento se quedan en el patio.', { dib: pilar, v: { i: 'El juez ordena limpiar la quebrada', c: [['el ambiente', 'es de todos'], ['hay pruebas', 'del daño'], ['la empresa', 'lo causó']], q: ['cruza una finca', 'fue un martes'], k: 0, p: 0, r: '' }, alto: 224 }, [
            ['El techo es la decisión: el juez ordena a una empresa limpiar una quebrada.', { r: '¿qué la sostiene?' }],
            ['Primera columna: el ambiente sano es de todos. Por eso cabe la acción popular.', { k: 1, r: 'el derecho' }],
            ['Segunda: hay pruebas de que el agua está dañada.', { k: 2, r: 'el daño probado' }],
            ['Tercera: fue esa empresa la que causó el daño, así que le toca repararlo.', { k: 3, r: 'quién responde' }],
            ['Que la quebrada cruce una finca es parte del cuento: no sostiene nada.', { p: 1, r: '' }],
            ['Prueba: si cambias el día de la queja, ¿cambia la decisión? No. Va al patio.', { p: 2, r: 'cambiarlo no cambia nada' }],
          ], 'Sostiene lo que, si faltara, tumbaría la decisión; los detalles de la historia no.'),
          xpHaz('fichas', 'Un juez ordena soltar a un detenido. Pon las **dos** razones que sostienen el fallo.', zona('razones que sostienen la decisión', ['no había orden legal', 'la libertad es un derecho'], ['tenía puesta una gorra', 'la libertad es un derecho', 'ocurrió de noche', 'no había orden legal'], 'Quita cada dato: ¿sin cuáles el juez ya no podría ordenar lo mismo?'),
            'La falta de orden y el derecho a la libertad sostienen; la gorra y la hora son detalles.')],
        ['Paso a paso: a qué apunta cada palabra',
          xpMira('hoja', 'Hay palabras que no repiten un nombre, sino que **apuntan** a él: «este», «aquel». Veamos cómo.', { paras: [['El abogado llamó al alcalde.'], ['Este contestó enseguida.'], ['Aquel quedó con dudas.'], ['La rectora llamó a la enfermera: esta llegó pronto.']] }, [
            ['Primero se nombra al abogado y, después, al alcalde.', { luz: [0] }],
            ['«Este» señala lo nombrado más cerca: el último, el alcalde.', { luz: [0, 1], nota: { 1: 'el alcalde' } }],
            ['«Aquel» señala lo más lejano: el primero que apareció, el abogado.', { luz: [0, 2], nota: { 2: 'el abogado' } }],
            ['Comprueba poniendo el nombre: «el alcalde contestó» tiene sentido.', { luz: [1] }],
            ['En femenino pasa igual: «esta» es la última nombrada, la enfermera.', { luz: [3], nota: { 3: 'la enfermera' } }],
            ['Y «aquella» sería la primera nombrada, la rectora.', { luz: [3] }],
          ], '«Este» y «esta» apuntan a lo nombrado más cerca; «aquel» y «aquella», a lo más lejano.'),
          xpHaz('hoja', 'Texto: «Julián le escribió al personero. Aquel esperó; este respondió». Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 3], paras: [['Quien esperó fue Julián.'], ['Quien esperó fue el personero.'], ['Quien respondió fue Julián.'], ['Quien respondió fue el personero.']], pista: 'Mira cuál nombre quedó más cerca y cuál más lejos de las dos palabras.' },
            '«Aquel» es Julián, el más lejano; «este», el personero, el más cercano.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['tutela para todo', 'derechos fundamentales', 'ff'], ['pedir es obligar', 'la petición pide respuesta', 'ff'], ['popular: solo mía', 'protege a todos', 'ff'], ['habeas: papeles', 'cuida la libertad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: usar la tutela para cualquier cosa, como cobrar una deuda.', { k: 1, on: 1 }],
            ['Error dos: creer que una petición obliga a decir que sí. Obliga a responder.', { k: 2, on: 2 }],
            ['Error tres: pensar que la acción popular defiende solo a quien la pone.', { k: 3, on: 3 }],
            ['Error cuatro: usar el habeas corpus para pedir documentos. Es para la libertad.', { k: 4, on: 4 }],
            ['Antes de escoger, pregunta de quién es el derecho y si hay otro camino.', { on: 0, r: '¿de quién? ¿hay otro camino?' }],
          ], 'Cada herramienta tiene su problema: no uses una para lo que resuelve otra.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['La tutela sirve para cobrar cualquier deuda.'], ['El habeas corpus sirve para pedir copias.'], ['La acción popular protege solo a quien la presenta.'], ['Un «no» bien explicado sí contesta una petición.']], pista: 'Revisa para qué sirve cada herramienta.' },
            'La petición exige respuesta de fondo, no un sí; las demás usan mal una herramienta.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de una persona o de todos?': ['genero-o-cita'],
      'Paso a paso: atar cada caso a su herramienta': ['voz-de-la-fuente'],
      'Paso a paso: la tutela de principio a fin': ['ajusta-alcance'],
      'Paso a paso: palabras que ponen límites': ['comprueba-apuesta'],
      'Paso a paso: ordenar un caso hasta el fallo': ['pasos-del-proceso'],
      'Paso a paso: las razones de un fallo': ['pilares'],
      'Paso a paso: a qué apunta cada palabra': ['tira-referente'],
    },
    cierre: 'Mira de quién es el derecho, escoge la herramienta, respeta sus plazos y comprueba cada afirmación en el texto.',
  });
}
;
//#archivo js/explora-det-icf-en-palabras.js
// Lecciones muy detalladas del mundo «icf-en-palabras» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su sentido y cómo suena,
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios. Ningún ejercicio sale
// antes de que sus palabras se hayan enseñado.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // El reloj de las tomas: v.n pastillas ya puestas, cada v.c horas desde las v.i.
  const tomas = (v, K) => {
    const X = h => 24 + h / 24 * 292;
    let h = K.r(24, 76, 292, 14, 'fc', 7);
    for (let t = 0; t <= 24; t += 4) h += K.l(X(t), 72, X(t), 94, 'lm') + K.t(X(t), 112, t, 's tm');
    for (let k = 0; k < Math.round(v.n); k++) { const x = X(v.i + k * v.c); h += K.l(x, 52, x, 76, 'lm') + K.c(x, 40, 12, k ? 'fg' : 'fo') + K.t(x, 45, k + 1, 's'); }
    return h + K.t(170, 20, v.t || '', 's tm') + K.t(170, 146, v.r || '', 'b ta');
  };
  // El tiquete: v.n renglones llenos.
  const TIQ = [['Day', 'Monday'], ['Leaves', 'quarter past three'], ['Arrives', 'nine o\'clock'], ['Price', 'fifteen thousand'], ['Seat', 'thirty']];
  const boleta = (v, K) => {
    let h = K.r(14, 8, 312, 178, 'fc', 14) + K.t(170, 30, v.t || 'Bus ticket', 'b ta');
    TIQ.forEach(([a, b], i) => { const y = 58 + i * 27; h += K.t(34, y, a, 's tm', 'start') + K.l(120, y + 5, 306, y + 5, 'ls') + (i < v.n ? K.t(212, y, b, 's tg') : ''); });
    return h;
  };
  // La calle de los edificios: v.n edificios ya nombrados.
  const CALLE = [['bank'], ['church'], ['restaurant']];
  const calle = (v, K) => {
    let h = K.l(12, 118, 328, 118, 'lm gr');
    CALLE.forEach(([t], i) => { const x = 28 + i * 102; h += K.r(x, 46 - (i % 2) * 12, 80, 72 + (i % 2) * 12, i < v.n ? 'fa' : 'fc', 6) + K.r(x + 32, 94, 16, 24, 'fc', 2) + K.t(x + 40, 140, i < v.n ? t : '?', 'b'); });
    return h + K.t(170, 18, v.r || '', 's ta');
  };

  // El cielo con termómetro: v.c 0 sol, 1 nubes, 2 lluvia, 3 viento; v.t 0 frío … 3 mucho calor.
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo2 = (v, K) => {
    const c = Math.round(v.c), t = Math.max(0, Math.min(3, v.t));
    let h = K.r(12, 8, 248, 132, 'fc', 14);
    if (c === 0) h += K.c(136, 72, 28, 'fG') + [0, 60, 120, 180, 240, 300].map(g => K.l(...K.at(136, 72, 36, g), ...K.at(136, 72, 50, g), 'lg gr')).join('');
    if (c === 1) h += nube(K, 100, 62) + nube(K, 180, 88);
    if (c === 3) h += [46, 74, 102].map((y, i) => K.pl([[40 + i * 14, y], [180, y], [200, y - 10], [186, y - 20]], 'la gr')).join('');
    h += K.r(292, 12, 18, 112, 'fc', 9) + K.r(296, 118 - (t + 1) * 25, 10, (t + 1) * 25, 'fF', 4) + K.c(301, 128, 13, 'fF');
    return h + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un recorrido en cuadras: v.x (columna 0..2) y v.y (fila 0..2) donde va la persona.
  const cuadras = (v, K) => {
    const X = x => 80 + x * 90, Y = y => 170 - y * 66;
    let h = '';
    for (let x = 0; x < 3; x++) h += K.l(X(x), Y(0), X(x), Y(2), 'ls gr');
    for (let y = 0; y < 3; y++) h += K.l(X(0), Y(y), X(2), Y(y), 'ls gr');
    h += K.c(X(1), Y(0), 6, 'fo') + K.c(X(v.x), Y(v.y), 12, 'fg');
    return h + K.t(170, 200, v.r || '', 'b tg') + K.t(X(1) + 18, Y(0) + 4, 'salida', 's tm', 'start');
  };

  // ====================================================================================================== 1 · food
  xpDetalla('icf-en-palabras-1', {
    antes: [
      ['Desde cero: ir de compras',
        mira('Empecemos desde cero. **Hacer mercado** es comprar la comida. Estas son las palabras del lugar.', [['market', 'shop'], ['food', 'week'], ['shopping list']], [
          ['«Market», que suena «márket», es el mercado. «Shop», «shop», es tienda.', [0, 1]],
          ['«Food», «fud», es la comida, y «week», «uik», la semana.', [2, 3]],
          ['«Shopping list», «shóping list», es la lista del mercado.', [4]],
          ['«Today» ya la conoces: es hoy.', []],
          ['Con estas cinco ya sabes dónde, qué y para cuándo.', [0, 2, 4]],
        ], 'market mercado, shop tienda, food comida, week semana, shopping list lista de compras.'),
        mira('Lo que **hace** la gente en el mercado se dice con estos verbos.', [['We need food.'], ['She buys bread.'], ['The list says:', 'two onions.'], ['We do not need', 'sugar.']], [
          ['«Need», «nid», es necesitar: necesitamos comida.', [0]],
          ['«Buy», «bai», es comprar. Con «she» lleva «s»: ella compra pan.', [1]],
          ['«The list says» es: la lista dice. «Says», «ses».', [2, 3]],
          ['«Do not need» es: no necesitamos. «Sugar», «shúgar», es azúcar.', [4, 5]],
          ['«Do not» niega el verbo; lo que viene después no se compra.', [4]],
        ], 'need necesitar, buy comprar, says dice, do not need no necesitar.'),
        mira('Tres palabras para **describir** el mercado y la comida.', [['big', 'busy'], ['fresh', 'sweet'], ['The market is busy.']], [
          ['«Big», «big», es grande, y «busy», «bízi», lleno de gente.', [0, 1]],
          ['«Fresh», «fresh», es fresco: recién cogido.', [2]],
          ['«Sweet», «suit», es dulce, como una fruta madura.', [3]],
          ['«The market is busy»: el mercado está lleno de gente.', [4]],
        ], 'big grande, busy con mucha gente, fresh fresco, sweet dulce.'),
        margen('Pon al margen qué quiere decir cada una.', ['necesitamos', 'la semana', 'comprar'], [1, 2, 0], ['week', 'buy', 'we need'], 'Una es de tiempo y dos son de lo que se hace.', 'Week semana, buy comprar y we need necesitamos.')],
    ],
    luego: {
      'Frutas y verduras': [
        ['Paso a paso: leer una lista',
          mira('Una lista dice **cuántos** y **qué**. Primero va el número y después la cosa.', [['The list:'], ['two mangoes,', 'five onions,'], ['a bottle of water,', 'a bag of beans']], [
            ['Los números ya los viste: one, two, three, four, five.', []],
            ['«Two mangoes» son dos mangos; «five onions», cinco cebollas.', [1, 2]],
            ['«A bottle of», «a bótel ov», es una botella de: agua, leche o jugo.', [3]],
            ['«A bag of», «a bag ov», es una bolsa de: fríjoles, arroz o papas.', [4]],
            ['«A bottle» es una sola botella, aunque tenga mucha agua.', [3]],
            ['Lo que la lista no nombra, no se compra.', [1, 2, 3, 4]],
          ], 'El número va antes de la cosa; a bottle of y a bag of cuentan una botella o una bolsa.'),
          mira('Más cosas para beber y algunas que van en **recipientes**.', [['juice', 'water', 'coffee'], ['orange juice'], ['a cup of tea', 'a glass of water'], ['a box of eggs']], [
            ['«Juice», «yus», es jugo; «water», «uóter», agua; «coffee», «cófi», café.', [0, 1, 2]],
            ['«Orange juice» es jugo de naranja: primero la fruta.', [3]],
            ['«A cup of», una taza de; «tea», «ti», es té.', [4]],
            ['«A glass of», un vaso de. «Glass» suena «glas».', [5]],
            ['«A box of», una caja de: una caja de huevos.', [6]],
          ], 'juice jugo, water agua, coffee café, tea té; cup taza, glass vaso, box caja.'),
          margen('Pon al margen lo que pide cada renglón.', ['un vaso de leche', 'seis zanahorias', 'una bolsa de azúcar'], [1, 2, 0], ['six carrots', 'a bag of sugar', 'a glass of milk'], 'Mira el primer pedazo: número, bolsa o vaso.', 'Seis zanahorias, una bolsa de azúcar y un vaso de leche.'),
          toca('«three oranges and a bottle of juice». Toca **lo que compras**.', [1, 2], ['one orange', 'three oranges', 'a bottle of juice', 'a bag of juice'], 'Revisa el número y el recipiente.', 'Tres naranjas y una botella de jugo.')],
      ],
      'Contar la comida': [
        ['Paso a paso: elegir a, an o some',
          mira('Para escoger **a**, **an** o **some** haz dos preguntas.', [['___ egg', '___ carrot'], ['___ lemons', '___ sugar']], [
            ['Primera pregunta: ¿es una sola cosa o varias?', []],
            ['«Egg» es una y empieza con sonido de vocal: «an egg».', [0], { 0: 'an' }],
            ['«Carrot» es una y empieza con consonante: «a carrot».', [1], { 0: 'a' }],
            ['«Lemons», limones, son varios: «some lemons».', [2], { 1: 'some' }],
            ['«Sugar» no se cuenta: «some sugar», un poco de azúcar.', [3], { 1: 'some' }],
          ], 'Una con vocal: an. Una con consonante: a. Varias o sin contar: some.'),
          mira('Cuidado: a veces la **palabra del medio** decide.', [['a bag of onions'], ['an apple pie'], ['some cheese'], ['a big egg']], [
            ['«A bag of onions»: se cuenta la bolsa, una sola, así que «a».', [0]],
            ['«An apple pie», un pastel de manzana: sigue «apple», vocal, y va «an».', [1]],
            ['«Cheese», queso, no se cuenta: «some cheese».', [2]],
            ['«A big egg»: lo que sigue es «big», que empieza con b: «a».', [3]],
          ], 'Mira la palabra que va justo después de a o an.'),
          margen('Escoge a, an o some para cada una.', ['some', 'an', 'a'], [1, 2, 0], ['___ orange', '___ mango', '___ carrots'], 'Cuenta y escucha el primer sonido.', 'An orange, a mango y some carrots.'),
          toca('Toca las que están **bien** escritas.', [0, 3], ['some water', 'a onion', 'an carrots', 'an egg'], 'Revisa el número y el sonido con que empieza.', '«Some water» y «an egg» están bien.')],
      ],
      'En la tienda: precios': [
        ['Paso a paso: leer un precio',
          mira('En Colombia los precios van en **miles**. En inglés: **thousand**.', [['one thousand', 'six thousand'], ['seven thousand pesos'], ['The bread costs', 'nine thousand pesos.']], [
            ['«Thousand», «záusand», es mil. «One thousand» es mil.', [0]],
            ['El número va antes: «six thousand» es seis mil.', [1]],
            ['«Seven thousand pesos»: siete mil pesos.', [2]],
            ['«Costs», «costs», es cuesta. El pan cuesta nueve mil.', [3, 4]],
            ['Para leer un precio, busca la palabra antes de «thousand».', [1, 2, 4]],
          ], 'thousand es mil; el número de antes dice cuántos miles.'),
          mira('Después se **paga** y se agradece.', [['The mangoes are', 'one thousand pesos.'], ['They are cheap.'], ['He pays.'], ['Thank you!']], [
            ['«Are» va con varios: los mangos valen mil pesos.', [0, 1]],
            ['«They are cheap»: son baratos.', [2]],
            ['«Pay», «péi», es pagar: él paga.', [3]],
            ['«Thank you», «zenk yu», es gracias.', [4]],
            ['«Then», luego, une lo que pasa después: paga y luego da las gracias.', [3, 4]],
          ], 'pay pagar, thank you gracias, are + cosas en plural.'),
          margen('Pon al margen cuánto vale cada cosa.', ['$7 000', '$6 000', '$1 000'], [1, 0, 2], ['The cheese is six thousand pesos.', 'The coffee is seven thousand pesos.', 'The lemon is one thousand pesos.'], 'Busca la palabra del número antes de «thousand».', 'Six es 6, seven es 7 y one es 1 mil.'),
          toca('«The juice is eight thousand pesos.» Toca cuánto vale.', [2], ['$18 000', '$800', '$8 000'], '«Eight» es ocho.', '«Eight thousand» son ocho mil.')],
        ['Paso a paso: pedir en la mesa',
          mira('En un restaurante se **pide** con cortesía.', [['restaurant', 'waiter'], ['table', 'hungry'], ['I would like', 'a salad, please.'], ["I'd like a salad."]], [
            ['«Restaurant» es restaurante y «waiter», «uéiter», mesero.', [0, 1]],
            ['«Table», «téibol», es mesa, y «hungry», con hambre.', [2, 3]],
            ['«I would like», «ai ud laik», es quisiera.', [4, 5]],
            ['Corto: «I\'d like», «aid laik». Es lo mismo.', [6]],
            ['«Please», «plis», es por favor, y va al final.', [5]],
          ], 'restaurant, waiter mesero, table mesa, hungry con hambre; I would like es quisiera.'),
          mira('Antes de pedir, hay que **sentarse**.', [['They sit', 'at a small table.'], ['At home,', 'she helps.'], ['This week']], [
            ['«Sit», «sit», es sentarse: «they sit», ellos se sientan.', [0]],
            ['«A small table», una mesa pequeña: «small», «smol».', [1]],
            ['«At home» es en casa.', [2]],
            ['«Helps», «jelps», ayuda: ella ayuda.', [3]],
            ['«This week», «dis uik», es esta semana.', [4]],
          ], 'sit sentarse, small pequeña, at home en casa, helps ayuda, this week esta semana.'),
          mira('Los **platos** y cómo decir lo que **no** quieres.', [['chicken', 'fish', 'meat'], ['soup', 'salad', 'rice'], ['rice with chicken'], ['No meat,', 'thank you.']], [
            ['«Chicken», «chíken», es pollo; «fish», «fish», pescado; «meat», «mit», carne.', [0, 1, 2]],
            ['«Soup», «sup», sopa; «salad», «sálad», ensalada.', [3, 4, 5]],
            ['«With», «uiz», es con: «rice with chicken», arroz con pollo.', [6]],
            ['«No meat» quiere decir sin carne: no la traigan.', [7, 8]],
            ['«His mother» es la mamá de él; «Andrés and his mother», dos pedidos.', []],
          ], 'chicken pollo, fish pescado, meat carne, soup sopa, salad ensalada, with con, no sin.'),
          margen('«I\'d like meat with potatoes. No soup, thank you.» Pon al margen si se sirve.', ['sí, la pide', 'no la quiere', 'sí, con la carne'], [2, 0, 1], ['potatoes', 'meat', 'soup'], 'La palabra «No» quita una comida; «with» la acompaña.', 'La carne con papas se sirve; la sopa no.'),
          toca('Toca la forma **más cortés** de pedir un té.', [2], [['Tea!'], ['I want tea.'], ["I'd like a cup of tea, please."]], 'Busca «please» y la expresión que quiere decir quisiera.', '«I\'d like…, please» es la forma cortés.')],
      ],
      'Más difícil: dónde se guarda': [
        ['Paso a paso: preguntar al comprar',
          mira('Dos preguntas útiles al comprar: el **precio** y **pedir** algo.', [['How much', 'is', 'the cheese?'], ['How much', 'are', 'the mangoes?']], [
            ['Primero «How much», cuánto.', [0, 3]],
            ['Después el verbo: «is» para una sola cosa.', [1]],
            ['«Are» para varias cosas: los mangos.', [4]],
            ['Al final la cosa por la que preguntas.', [2, 5]],
            ['El orden es siempre: How much, is o are, la cosa.', [0, 1, 2]],
          ], 'How much + is (una) o are (varias) + la cosa.'),
          mira('Para **pedir**: **Can I have…?** quiere decir «¿me da…?».', [['Can I', 'have', 'a bottle of water,', 'please?']], [
            ['«Can I», «ken ai», es ¿puedo?', [0]],
            ['«Have», «jav», aquí es llevar o tomar.', [1]],
            ['Después, lo que quieres: una botella de agua.', [2]],
            ['Al final se pone «please», por favor.', [3]],
            ['Después de «can» el verbo va sin «s»: «have».', [1]],
          ], 'Can I have + lo que quieres + please.'),
          xpHaz('fichas', 'Arma la pregunta del precio de **las zanahorias**.', { slots: [{ x: 62, y: 50, w: 110 }, { x: 160, y: 50, w: 64 }, { x: 268, y: 50, w: 128 }], fichas: ['How much', 'are', 'the carrots?', 'is'], meta: ['How much', 'are', 'the carrots?'], alto: 100, pista: 'Las zanahorias son varias.' }, '«How much are the carrots?»'),
          toca('Toca la petición **bien** armada.', [1], [['I can have a tea?'], ['Can I have a tea, please?'], ['Can I has a tea?']], 'Empieza con «Can I» y el verbo va sin «s».', '«Can I have a tea, please?»')],
        ['Errores comunes',
          mira('Tres errores que se repiten. Mira bien cada **par**.', [['How much', 'How many'], ['an apple', 'a apple'], ['two mango', 'two mangoes']], [
            ['Para el precio se usa «How much», no «How many» (cuántos).', [0], { 0: 'precio: much' }],
            ['Antes de sonido de vocal va «an», no «a».', [2], { 1: 'an' }],
            ['Con dos o más la palabra lleva «s» o «es»: «two mangoes».', [5], { 2: 'plural' }],
            ['«I like» es me gusta; «I would like» es quisiera.', []],
            ['«I do not like carrots»: no me gustan las zanahorias. «Favourite», favorito.', []],
          ], 'How much para precio, an antes de vocal, plural con s; like gustar y would like quisiera.'),
          margen('Pon al margen qué quiere decir.', ['mi favorita', 'no me gusta', 'quisiera'], [2, 0, 1], ['I would like soup.', 'My favourite fruit is the mango.', 'I do not like fish.'], 'Busca «would», «favourite» y «not».', 'Would like quisiera, favourite favorita, do not like no me gusta.')],
      ],
    },
    practica: {
      'Paso a paso: leer una lista': ['ew-canasta', 'genero-o-cita'],
      'Paso a paso: elegir a, an o some': ['llena-hueco'],
      'Paso a paso: leer un precio': ['ew-precios'],
      'Paso a paso: pedir en la mesa': ['ew-pedido'],
      'Más difícil: dónde se guarda': ['ew-nevera'],
      'Paso a paso: preguntar al comprar': ['ew-frase'],
    },
    cierre: 'Ya sabes hacer mercado en inglés: listas, cantidades, precios, pedidos y preguntas.',
  });

  // ====================================================================================================== 2 · body
  xpDetalla('icf-en-palabras-2', {
    antes: [
      ['Desde cero: sentirse mal',
        mira('Empecemos desde cero. A veces el cuerpo **no está bien**. Estas palabras lo cuentan.', [['sick', 'healthy'], ['Monday morning'], ['school nurse'], ['busy']], [
          ['«Sick», «sik», es enfermo. Lo contrario es «healthy», «jélzi», sano.', [0, 1]],
          ['«Monday morning» es el lunes por la mañana.', [2]],
          ['«School nurse», la enfermera del colegio. «Nurse», «ners», ya la conoces.', [3]],
          ['«Busy», ocupada: tiene mucho que hacer.', [4]],
          ['«Mrs. Lara» es la señora Lara.', []],
        ], 'sick enfermo, healthy sano, school nurse enfermera del colegio, busy ocupada.'),
        mira('Lo que **pasa** en la enfermería.', [['Many students', 'wait.'], ['They sit', 'on the chairs.'], ['near her door'], ['She asks.', 'He says.']], [
          ['«Many», «méni», es muchos; «wait», «uéit», esperar.', [0, 1]],
          ['«Sit», «sit», es sentarse: se sientan en las sillas.', [2, 3]],
          ['«Near her door», «nir», cerca de su puerta.', [4]],
          ['«Ask», «ask», es preguntar, y «say», decir: ella pregunta, él dice.', [5, 6]],
          ['«Her» es de ella y «his», de él.', [4]],
        ], 'many muchos, wait esperar, sit sentarse, near cerca, ask preguntar, say decir.'),
        mira('La pregunta de la enfermera y las **respuestas** típicas.', [['What is the matter?'], ['I am sick.'], ['I am very hot.'], ['I cannot walk well.', 'because…']], [
          ['«What is the matter?», «uót is de máter», es ¿qué te pasa?', [0]],
          ['«I am sick»: estoy enfermo.', [1]],
          ['«I am very hot»: tengo mucho calor. «Hot» también es caliente.', [2]],
          ['«Cannot walk well»: no puedo caminar bien. «Because», «bicós», es porque.', [3, 4]],
          ['«Comes in» es entra: «Luis comes in», Luis entra.', []],
        ], 'What is the matter? ¿qué te pasa?; hot caliente; cannot no poder; because porque.'),
        margen('Pon al margen qué quiere decir.', ['porque', 'sano', 'esperar'], [2, 0, 1], ['wait', 'because', 'healthy'], 'Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.', 'Wait esperar, because porque y healthy sano.')],
    ],
    luego: {
      'Las partes del cuerpo': [
        ['Paso a paso: nombrar cada parte',
          mira('Del **cuello** a las **manos**, parte por parte.', [['neck', 'shoulder', 'back'], ['arm', 'hand', 'finger'], ['stomach'], ['leg', 'knee', 'foot']], [
            ['«Shoulder», «shóulder», es hombro, y «back», «bak», la espalda.', [1, 2]],
            ['«Finger», «fínguer», es un dedo de la mano.', [5]],
            ['«Knee», «ni», es la rodilla: la «k» no suena.', [8]],
            ['«Arm» y «hand» van juntos: la mano termina el brazo.', [3, 4]],
            ['Abajo: «leg», pierna; «knee», rodilla; «foot», pie.', [7, 8, 9]],
          ], 'neck cuello, shoulder hombro, back espalda, finger dedo, knee rodilla (la k no suena).'),
          mira('Truco: aprende cada parte con **algo que hace**.', [['I see', 'with my eyes.'], ['I hear', 'with my ears.'], ['I write', 'with my hand.'], ['I walk', 'with my legs.']], [
            ['«I see», «ai si», veo: con los ojos, «eyes».', [0, 1]],
            ['«I hear», «ai jir», oigo: con las orejas, «ears».', [2, 3]],
            ['«I write», «ai ráit», escribo: con la mano, «hand».', [4, 5]],
            ['«I walk», camino: con las piernas, «legs».', [6, 7]],
            ['Haz el movimiento y di la palabra en voz alta.', []],
          ], 'Une cada parte con su acción: ver, oír, escribir y caminar.'),
          margen('Pon al margen qué parte es.', ['rodilla', 'hombro', 'dedo'], [1, 2, 0], ['shoulder', 'finger', 'knee'], 'Una dobla la pierna, otra une el brazo y otra está en la mano.', 'Shoulder hombro, finger dedo y knee rodilla.'),
          toca('Toca las partes que **no** están en la pierna.', [1, 3], ['knee', 'neck', 'foot', 'back'], 'Dos de estas quedan arriba de la cintura.', '«Neck», cuello, y «back», espalda, no son de la pierna.')],
      ],
      'Me duele': [
        ['Paso a paso: hurt o hurts',
          mira('Escoger **hurt** o **hurts**: cuenta cuántas partes duelen.', [['My back', '___.'], ['Her legs', '___.'], ['His eye', '___.']], [
            ['«My back» es una espalda: «My back hurts».', [0, 1], { 0: 'hurts' }],
            ['«Her legs», sus piernas, son dos: «Her legs hurt».', [2, 3], { 1: 'hurt' }],
            ['«His eye», un ojo: «His eye hurts».', [4, 5], { 2: 'hurts' }],
            ['«Teeth» y «feet» son plurales, aunque no lleven «s».', []],
            ['Entonces con ellos va «hurt».', []],
          ], 'Una parte: hurts. Varias (también teeth y feet): hurt.'),
          mira('Los **nombres de los males** van con **I have a**.', [['a headache', 'a toothache'], ['a stomach ache'], ['a cough', 'a cold'], ['He has', 'a cold.']], [
            ['«Headache» es dolor de cabeza; «toothache», «túzeik», dolor de muela.', [0, 1]],
            ['«Stomach ache», dolor de estómago. «Ache», «éik», es dolor.', [2]],
            ['«Cough», «cof», es tos; «cold», «cóuld», gripa o resfriado.', [3, 4]],
            ['«Fever», «fíver», es fiebre: también va con «I have a».', []],
            ['Con he o she se dice «has»: «He has a cold».', [5, 6]],
          ], 'I have a headache, a toothache, a cough, a cold o a fever; he y she: has.'),
          margen('Pon al margen qué siente.', ['dolor de muela', 'tos', 'gripa'], [1, 2, 0], ['I have a cough.', 'I have a cold.', 'I have a toothache.'], '«Tooth» es muela o diente.', 'Cough tos, cold gripa y toothache dolor de muela.'),
          toca('Toca la oración correcta: duelen **los dedos**.', [2], [['My finger hurt.'], ['My fingers hurts.'], ['My fingers hurt.']], 'Son varios dedos.', '«My fingers hurt».')],
      ],
      'Quién atiende': [
        ['Paso a paso: ¿a quién voy?',
          mira('Haz una pregunta: ¿son los **dientes**, estoy **enfermo** o quiero **comprar**?', [['teeth', '→ dentist'], ['I am ill.', '→ doctor'], ['I want to buy…', '→ pharmacist']], [
            ['Dientes y muelas van donde el «dentist».', [0, 1]],
            ['Si te sientes mal en todo el cuerpo, va el «doctor».', [2, 3]],
            ['«Ill» es otra palabra para enfermo.', [2]],
            ['«I want to buy» es quiero comprar: va donde el «pharmacist».', [4, 5]],
            ['«Everybody», «évribodi», es todos: la enfermera ayuda a todos.', []],
          ], 'Dientes: dentist. Enfermo: doctor. Comprar remedios: pharmacist.'),
          mira('Los **remedios** que se compran.', [['medicine', 'pill'], ['syrup', 'a box of pills'], ['ice']], [
            ['«Medicine», «médisin», es remedio.', [0]],
            ['«Pill», «pil», es pastilla, y «syrup», «sírop», jarabe.', [1, 2]],
            ['«A box of pills», una caja de pastillas.', [3]],
            ['«Ice», «áis», es hielo: baja la hinchazón de un golpe.', [4]],
            ['«Help», ayudar, «give», dar y «put», poner: lo que hace la enfermera.', []],
          ], 'medicine remedio, pill pastilla, syrup jarabe, ice hielo.'),
          margen('Pon al margen a quién vas.', ['pharmacist', 'dentist', 'doctor'], [1, 2, 0], ['My teeth are bad.', 'I feel very ill.', 'I need to buy pills.'], 'Dientes, todo el cuerpo o comprar.', 'Dientes: dentist; mal: doctor; comprar: pharmacist.'),
          toca('Toca lo que se **toma con cuchara**.', [1], ['pill', 'syrup', 'ice'], 'Es un líquido para la tos.', '«Syrup», jarabe.')],
        ['Paso a paso: la receta y la hora',
          mira('La receta dice **cada cuánto** se toma el remedio.', [['Take one pill', 'every three hours.'], ['once a day'], ['twice a day'], ['after lunch', 'before dinner']], [
            ['«Take» es toma; «every», «évri», es cada: cada tres horas.', [0, 1]],
            ['«Once», «uáns», es una vez: una vez al día.', [2]],
            ['«Twice», «tuáis», dos veces.', [3]],
            ['«After», «áfter», después; «before», «bifór», antes.', [4, 5]],
            ['Tres veces es «three times».', []],
          ], 'every cada; once una vez, twice dos veces; after después, before antes.'),
          mDib(tomas, 'Se **cuenta** desde la primera toma, sumando el mismo número de horas.', { n: 0, i: 8, c: 4, t: '', r: '' }, [
            ['«Every four hours», cada cuatro horas, empezando a las 8:00.', { t: 'every four hours', n: 0 }],
            ['La primera pastilla es a las 8:00.', { n: 1, r: '8:00' }],
            ['Cuatro horas más: 12:00.', { n: 2, r: '8:00 + 4 = 12:00' }],
            ['Se suman otras cuatro horas y salen las 16:00.', { n: 3, r: '12:00 + 4 = 16:00' }],
            ['Para saber la siguiente, suma las horas otra vez.', { r: '8:00 · 12:00 · 16:00' }],
          ], 'Suma el número de horas desde cada toma para hallar la siguiente.', 160),
          mira('Otras palabras de la receta del médico.', [['Tomorrow', 'sees'], ['first pill', 'rest'], ['Drink water.'], ['in bed', 'breakfast and dinner']], [
            ['«Tomorrow», «tumórou», es mañana (el día que sigue).', [0]],
            ['«The doctor sees Luis»: el médico atiende a Luis.', [1]],
            ['«First», primera; «rest», descansar.', [2, 3]],
            ['«Drink», tomar un líquido: «Drink water».', [4]],
            ['«In bed», en cama; «breakfast», desayuno, y «dinner», comida de la noche.', [5, 6]],
          ], 'tomorrow mañana, sees atiende, rest descansar, drink tomar, breakfast desayuno, dinner cena.'),
          margen('Pon al margen cuántas veces.', ['2 veces al día', '3 veces al día', '1 vez al día'], [2, 0, 1], ['Take it once a day.', 'Take it twice a day.', 'Take it three times a day.'], 'Once, twice y three times.', 'Once 1, twice 2 y three times 3.')],
      ],
      'Más difícil: las órdenes del cuerpo': [
        ['Paso a paso: obedecer una orden',
          mira('Tres verbos de **movimiento** y los dos **lados**.', [['raise', 'bend', 'put'], ['left', 'right'], ['Raise your left hand.']], [
            ['«Raise», «réis», es levantar.', [0]],
            ['«Bend», «bend», es doblar.', [1]],
            ['«Put», poner: «put your hand on your back».', [2]],
            ['«Left», «left», izquierda, y «right», «ráit», derecha.', [3, 4]],
            ['«Raise your left hand»: levanta tu mano izquierda.', [5]],
          ], 'raise levanta, bend dobla, put pon; left izquierda, right derecha.'),
          mira('Lee la orden en **tres pasos**: verbo, lado y parte.', [['Put', 'your right', 'hand', 'on your stomach.']], [
            ['Primero el verbo: «Put», pon.', [0]],
            ['Luego el lado: «your right», tu derecha.', [1]],
            ['Después la parte: «hand», mano.', [2]],
            ['Y dónde: «on your stomach», sobre el estómago.', [3]],
            ['Junto: pon tu mano derecha en el estómago.', [0, 1, 2, 3]],
          ], 'Verbo, lado, parte y lugar: así se lee una orden.'),
          mira('En el gimnasio, la orden se da al **grupo** y después se lavan las manos.', [['gym', 'other students'], ['The teacher says:'], ['Then', 'they wash', 'their hands.']], [
            ['«Gym», «yim», es el gimnasio; «other», «áder», los otros.', [0, 1]],
            ['«The teacher says»: el profesor dice.', [2]],
            ['«Then», luego; «wash», «uósh», lavar.', [3, 4]],
            ['«Their hands», las manos de ellos.', [5]],
            ['«Some water» es un poco de agua: «drink some water».', []],
          ], 'gym gimnasio, other otros, wash lavar, their de ellos.'),
          margen('Pon al margen qué pide cada orden.', ['dobla el brazo derecho', 'levanta el pie izquierdo', 'toca tu espalda'], [1, 0, 2], ['Raise your left foot.', 'Bend your right arm.', 'Touch your back.'], 'Mira el verbo y luego el lado.', 'Raise levanta, bend dobla y touch toca.'),
          toca('Toca la orden: **dobla la rodilla derecha**.', [1], [['Raise your right knee.'], ['Bend your right knee.'], ['Bend your left arm.']], 'Doblar es «bend»; derecha, «right».', '«Bend your right knee».')],
        ['Errores comunes',
          mira('Tres confusiones muy comunes. Compara cada **par**.', [['left', 'right'], ['hand', 'head'], ['tooth', 'teeth']], [
            ['«Left» es izquierda y «right», derecha. Míralas bien antes de moverte.', [0, 1]],
            ['«Hand» es mano y «head», cabeza: se parecen pero no son iguales.', [2, 3]],
            ['Un diente es «tooth»; varios, «teeth».', [4, 5]],
            ['En inglés se dice «my», «your» o «his» antes de la parte.', []],
            ['No digas «The head hurts me»: di «My head hurts».', []],
          ], 'left/right, hand/head, tooth/teeth: míralas con cuidado.'),
          margen('Pon al margen qué es cada palabra.', ['cabeza', 'dientes', 'mano'], [2, 0, 1], ['hand', 'head', 'teeth'], 'Dos se parecen: mira las letras del medio.', 'Hand mano, head cabeza y teeth dientes.')],
      ],
    },
    practica: {
      'Paso a paso: nombrar cada parte': ['ew-silueta', 'genero-o-cita'],
      'Paso a paso: hurt o hurts': ['ew-duele', 'llena-hueco'],
      'Paso a paso: ¿a quién voy?': ['ew-atiende'],
      'Paso a paso: la receta y la hora': ['ew-pastillas'],
      'Paso a paso: obedecer una orden': ['ew-muneco'],
    },
    cierre: 'Ya puedes decir qué te duele, buscar ayuda, leer una receta y seguir órdenes.',
  });

  // ====================================================================================================== 3 · clothes
  xpDetalla('icf-en-palabras-3', {
    antes: [
      ['Desde cero: el cielo y la ropa',
        mira('Empecemos desde cero. La ropa depende del **clima**: del calor o del frío.', [['It is hot.'], ['It is cold.'], ['The weather', 'is different.'], ['trip']], [
          ['«It is hot», «it is jot»: hace calor.', [0]],
          ['«It is cold», «cóuld»: hace frío.', [1]],
          ['«Weather», «uéder», es el clima; «different», diferente.', [2, 3]],
          ['«Trip», «trip», es un viaje corto o paseo.', [4]],
          ['Cuando viajas a otra ciudad, el clima cambia y la ropa también.', [4]],
        ], 'hot calor, cold frío, weather clima, different diferente, trip viaje.'),
        mira('Estas palabras cuentan un **viaje**.', [['My family', 'is on a trip.'], ['On Friday', 'we are in Neiva.'], ['because', 'I need']], [
          ['«My family», mi familia; «is on a trip», está de viaje.', [0, 1]],
          ['«On Friday», el viernes, estamos en Neiva.', [2, 3]],
          ['«We» ya lo viste: es nosotros.', [3]],
          ['«Because», porque, da la razón.', [4]],
          ['«I need», necesito: lo que hace falta llevar.', [5]],
        ], 'family familia, because porque, I need necesito, on + día.'),
        toca('Toca la frase que dice que hace **frío**.', [1], [['It is hot.'], ['It is cold.'], ['It is a trip.']], 'La palabra del frío empieza con «c».', '«It is cold».')],
    ],
    luego: {
      'La ropa': [
        ['Paso a paso: vestir a alguien',
          mira('Cada prenda va en una **parte** del cuerpo.', [['head:', 'cap, hat'], ['top:', 'shirt, sweater'], ['legs:', 'trousers, skirt'], ['feet:', 'socks, shoes']], [
            ['En la cabeza: «cap», gorra, o «hat», «jat», sombrero.', [0, 1]],
            ['Arriba: camiseta, camisa, saco o chaqueta.', [2, 3]],
            ['En las piernas: pantalón, pantaloneta o falda.', [4, 5]],
            ['En los pies: medias, zapatos, botas o sandalias.', [6, 7]],
            ['«Sandals», «sándals», son sandalias; «dress», «dres», un vestido.', []],
          ], 'Cabeza: cap, hat. Arriba: shirt, sweater. Piernas: trousers, skirt. Pies: shoes, sandals.'),
          mira('Algunas prendas del **frío** y de la **lluvia**.', [['gloves', 'scarf'], ['raincoat', 'umbrella'], ['sunglasses', 'swimsuit']], [
            ['«Gloves», «glavs», son guantes, y «scarf», «scarf», bufanda.', [0, 1]],
            ['«Raincoat», «réinkout», impermeable; «umbrella», «ambréla», paraguas.', [2, 3]],
            ['«Sunglasses», gafas de sol, y «swimsuit», «suímsut», vestido de baño.', [4, 5]],
            ['«Rain» es lluvia y «coat» abrigo: abrigo para la lluvia.', [2]],
          ], 'gloves guantes, scarf bufanda, raincoat impermeable, umbrella paraguas, sunglasses gafas de sol.'),
          margen('Pon al margen dónde se pone.', ['en las manos', 'en los pies', 'en el cuello'], [1, 2, 0], ['boots', 'scarf', 'gloves'], 'Una es para los dedos, otra para caminar y otra para el cuello.', 'Boots pies, scarf cuello y gloves manos.'),
          mira('Algunas prendas van en **pareja** y siempre se escriben en plural.', [['shoes', 'socks', 'boots'], ['gloves', 'sunglasses'], ['two pairs of socks'], ['trousers', 'shorts']], [
            ['«Shoes», «socks» y «boots» llegan de a dos: llevan «s».', [0, 1, 2]],
            ['«Gloves» y «sunglasses» también.', [3, 4]],
            ['Para contar parejas se usa «pairs of», «pérs ov», pares de.', [5]],
            ['«Two pairs of socks» son dos pares de medias.', [5]],
            ['«Trousers» y «shorts» son una sola prenda, pero se dicen en plural.', [6, 7]],
          ], 'Zapatos, medias y guantes van en pares; trousers y shorts se dicen en plural.'),
          toca('Toca las prendas de las **piernas**.', [0, 2], ['skirt', 'hat', 'trousers', 'scarf'], 'Van de la cintura hacia abajo.', 'Skirt y trousers van en las piernas.')],
      ],
      'Los colores': [
        ['Paso a paso: color y prenda',
          mira('Para entender un pedido, primero la **prenda** y después su **color**.', [['a grey skirt'], ['red boots'], ['a blue sweater'], ['a long dress']], [
            ['«A grey skirt»: la cosa es falda; el color, gris.', [0]],
            ['«Red boots»: botas rojas. Con plural no lleva «a».', [1]],
            ['«A blue sweater»: un saco azul.', [2]],
            ['«A long dress»: un vestido largo; «long», largo, va igual que un color.', [3]],
            ['La última palabra es la cosa; las de antes la describen.', [0, 1, 2, 3]],
          ], 'La cosa va al final: primero color o forma, después la prenda.'),
          mira('Con «she» o «he», también se usa **takes**: lleva consigo.', [['She takes', 'a white scarf.'], ['He takes', 'a black umbrella.'], ['the jacket']], [
            ['«Takes», «téiks», es lleva: ella lleva consigo.', [0]],
            ['«A white scarf» es una bufanda blanca.', [1]],
            ['«He takes a black umbrella»: él lleva un paraguas negro.', [2, 3]],
            ['«The» es el o la: «the jacket», la chaqueta.', [4]],
          ], 'takes quiere decir lleva consigo: el color va antes de la cosa.'),
          mira('A veces hay **varias** prendas en una sola oración.', [['She wears', 'a white shirt,', 'pink shorts', 'and brown shoes.']], [
            ['«She wears»: ella lleva puesto. Con «she», «wears» con «s».', [0]],
            ['«A white shirt» es una camisa blanca.', [1]],
            ['«Pink shorts» es una pantaloneta rosada.', [2]],
            ['«And», y, antes del último: zapatos café.', [3]],
            ['Cada color pertenece solo a la prenda que sigue.', [1, 2, 3]],
          ], 'Cada color describe solo la prenda que viene justo después.'),
          margen('¿De qué color es cada prenda? «a black hat, green socks and a yellow jacket»', ['amarilla', 'negro', 'verdes'], [1, 2, 0], ['the hat', 'the socks', 'the jacket'], 'El color está justo antes de la prenda.', 'Hat negro, socks verdes y jacket amarilla.'),
          xpHaz('fichas', 'Arma: **unos zapatos negros**.', { slots: [{ x: 110, y: 50, w: 110 }, { x: 230, y: 50, w: 110 }], fichas: ['black', 'shoes', 'brown'], meta: ['black', 'shoes'], alto: 100, pista: 'Primero va el color.' }, '«Black shoes»: color y después cosa.')],
      ],
      'El clima': [
        ['Paso a paso: leer el clima',
          mira('Dos palabras juntas: cómo se **siente** y qué pasa en el **cielo**.', [['warm', 'cool'], ['It is warm', 'and cloudy.'], ['It is cool', 'and windy.']], [
            ['«Warm», «uorm», tibio o cálido; «cool», «cul», fresco.', [0, 1]],
            ['«It is warm and cloudy»: está cálido y nublado.', [2, 3]],
            ['La primera palabra habla del aire; la segunda, del cielo.', [2, 3]],
            ['«It is cool and windy»: está fresco y ventoso.', [4, 5]],
            ['«And», y, une las dos.', [3, 5]],
          ], 'warm cálido, cool fresco; la frase dice temperatura y cielo.'),
          mDib(cielo2, 'La misma frase se puede **ver** en un dibujo.', { c: 0, t: 0, r: '' }, [
            ['«Warm and sunny»: calor suave y sol.', { c: 0, t: 2, r: 'warm and sunny' }],
            ['«Cool and cloudy»: fresco y con nubes.', { c: 1, t: 1, r: 'cool and cloudy' }],
            ['«Hot and windy»: mucho calor y viento.', { c: 3, t: 3, r: 'hot and windy' }],
            ['El termómetro sube con «hot» y baja con «cold».', { c: 1, t: 1, r: 'cold < cool < warm < hot' }],
          ], 'De menos a más calor: cold, cool, warm, hot.', 180),
          margen('Pon al margen qué clima es.', ['frío y con viento', 'cálido y con sol', 'fresco y con nubes'], [1, 2, 0], ['It is warm and sunny.', 'It is cool and cloudy.', 'It is cold and windy.'], 'Mira las dos palabras de cada frase.', 'Warm cálido, cool fresco y cold frío.'),
          toca('Toca la palabra **más caliente**.', [3], ['cold', 'cool', 'warm', 'hot'], 'Ordénalas de frío a calor.', '«Hot» es la más caliente.')],
        ['Paso a paso: empacar la maleta',
          mira('**Pack** es empacar: meter la ropa en la **maleta**.', [['suitcase', 'small', 'full'], ['I pack', 'my scarf.'], ['I do not pack', 'my skirt,'], ['because', 'it is big.']], [
            ['«Suitcase», «sútkeis», maleta; «small», pequeña; «full», llena.', [0, 1, 2]],
            ['«I pack my scarf»: empaco mi bufanda.', [3, 4]],
            ['«I do not pack my skirt»: no empaco mi falda.', [5, 6]],
            ['Lo que va después de «do not pack» se queda en casa.', [5, 6]],
            ['«Two pairs of», dos pares de: «two pairs of gloves».', []],
          ], 'pack empacar, suitcase maleta, small pequeña, full llena; do not pack no empaco.'),
          mira('Una lista larga con **comas** y «**or**».', [['I pack', 'a hat, gloves and a scarf.'], ['I do not pack', 'my shorts', 'or my sandals.']], [
            ['Las comas separan las cosas que sí van.', [0, 1]],
            ['«And» agrega la última.', [1]],
            ['Con «do not», la «or» suma otra cosa que tampoco va.', [2, 4]],
            ['Ni pantaloneta ni sandalias se empacan.', [3, 4]],
          ], 'Con do not, or quiere decir que tampoco va esa otra cosa.'),
          margen('«I pack my boots. I do not pack my cap.» ¿Dónde va cada cosa?', ['en casa', 'en la maleta'], [1, 0], ['boots', 'cap'], 'Busca «do not» antes de cada una.', 'Las botas van; la gorra se queda.')],
      ],
      'Más difícil: vestirse paso a paso': [
        ['Paso a paso: las preguntas y órdenes',
          mira('Así se **pregunta** por el clima y así se **manda** a vestirse.', [['What is', 'the weather like?'], ['It is', 'rainy.'], ['Put on', 'your raincoat.'], ['Do not take off', 'your gloves.']], [
            ['«What is the weather like?»: ¿cómo está el clima?', [0, 1]],
            ['La respuesta: «It is rainy».', [2, 3]],
            ['«Put on your raincoat»: ponte el impermeable.', [4, 5]],
            ['«Do not take off your gloves»: no te quites los guantes.', [6, 7]],
            ['«Mum», mamá, y «airport», «érport», aeropuerto.', []],
          ], 'What is the weather like? pregunta el clima; put on ponte; do not take off no te quites.'),
          mira('Verbos de la mañana: **gets dressed** y **puts on**.', [['My sister', 'gets dressed', 'quickly.'], ['She puts on', 'her skirt.'], ['little', 'slowly']], [
            ['«Gets dressed»: se viste. Con ella o él lleva «s».', [0, 1, 2]],
            ['«Puts on her skirt»: se pone la falda.', [3, 4]],
            ['«Little», pequeño o menor: «little brother».', [5]],
            ['«Slowly», «slóuli», despacio; «quickly», rápido.', [6, 2]],
            ['«Your town», tu pueblo; «here», aquí.', []],
          ], 'gets dressed se viste, puts on se pone, little pequeño, slowly despacio.'),
          margen('Pon al margen qué quiere decir.', ['ponte los zapatos', 'no te quites el saco', '¿cómo está el clima?'], [2, 1, 0], ['What is the weather like?', 'Do not take off your sweater.', 'Put on your shoes.'], 'Mira cuál es pregunta y cuál lleva «Do not».', 'Pregunta por el clima, prohíbe quitar y pide ponerse.')],
        ['Errores comunes',
          mira('Tres errores que se repiten con la ropa.', [['a shirt blue', 'a blue shirt'], ['a trousers', 'trousers'], ['I wear', 'She wears']], [
            ['El color va antes: «a blue shirt».', [1], { 0: 'bien' }],
            ['«Trousers» ya es plural: sin «a».', [3], { 1: 'bien' }],
            ['Con «I», «wear»; con «she», «wears».', [4, 5]],
            ['«It is» sirve para el clima: «It is sunny», no «Is sunny».', []],
          ], 'Color antes de la cosa; trousers sin a; she wears con s.'),
          toca('Toca la frase **bien** escrita.', [2], [['She wear a dress.'], ['She wears a dress green.'], ['She wears a green dress.']], 'Revisa la «s» y el orden del color.', '«She wears a green dress».')],
      ],
    },
    practica: {
      'Paso a paso: color y prenda': ['ew-viste', 'ew-pinta'],
      'Paso a paso: leer el clima': ['genero-o-cita', 'ew-clima'],
      'Paso a paso: empacar la maleta': ['ew-maleta'],
      'Más difícil: vestirse paso a paso': ['pasos-del-proceso'],
      'Paso a paso: las preguntas y órdenes': ['llena-hueco'],
    },
    cierre: 'Ya puedes nombrar la ropa y los colores, hablar del clima y vestirte en orden.',
  });

  // ====================================================================================================== 4 · town
  xpDetalla('icf-en-palabras-4', {
    antes: [
      ['Desde cero: salir de la casa',
        mira('Empecemos desde cero. Salir al **pueblo** trae palabras nuevas.', [['Welcome!'], ['visit'], ['holiday'], ['to find', 'To find the bank…']], [
          ['«Welcome», «uélcom», es bienvenidos.', [0]],
          ['«Visit», «vísit», visitar: ir a conocer.', [1]],
          ['«Holiday», «jólidei», vacaciones o día de fiesta.', [2]],
          ['«To find» es para encontrar: «To find the bank», para encontrar el banco.', [3, 4]],
          ['«On holiday», de vacaciones.', [2]],
        ], 'welcome bienvenidos, visit visitar, holiday vacaciones, to find para encontrar.'),
        mira('Para contar y **ordenar** cosas en la calle.', [['four places'], ['first', 'second'], ['next', 'on the left'], ['weekend', 'fun']], [
          ['«Places», «pléises», son lugares.', [0]],
          ['«First», primero; «second», «sécond», segundo.', [1, 2]],
          ['«Next», siguiente; «on the left», a la izquierda.', [3, 4]],
          ['«Weekend», «uíkend», fin de semana, y «fun», «fan», divertido.', [5, 6]],
          ['«Today», hoy, ya la conoces.', []],
        ], 'places lugares, first primero, second segundo, next siguiente, weekend fin de semana, fun divertido.'),
        toca('Toca la palabra que quiere decir **fin de semana**.', [2], ['holiday', 'place', 'weekend'], 'Tiene la palabra «week».', '«Weekend» es fin de semana.')],
    ],
    luego: {
      'Los lugares del pueblo': [
        ['Paso a paso: quién está al lado',
          mira('Los lugares se **ubican** con tres expresiones.', [['next to'], ['between'], ['opposite'], ['The park is', 'next to the bank.']], [
            ['«Next to», «nekst tu», es al lado de.', [0]],
            ['«Between», «bituín», es entre: en medio de dos.', [1]],
            ['«Opposite», «óposit», al frente.', [2]],
            ['«The park is next to the bank»: el parque está al lado del banco.', [3, 4]],
            ['«On the square», en la plaza.', []],
          ], 'next to al lado de, between entre, opposite al frente, on the square en la plaza.'),
          mDib(calle, 'Para saber el orden de una calle, **empieza por el primero**.', { n: 0, r: '' }, [
            ['«The bank is the first building on the left»: el primero es el banco.', { n: 1, r: 'first building: el primer edificio' }],
            ['«The church is next to the bank»: sigue la iglesia.', { n: 2, r: 'next to: al lado' }],
            ['El restaurante queda al otro lado de la iglesia.', { n: 3 }],
            ['Entonces la iglesia está «between» el banco y el restaurante.', { r: 'between: en medio' }],
          ], 'Pon primero el que da la posición y luego los que se ubican respecto a él.', 156),
          mira('Cómo leer una oración de **lugar**: qué se ubica, la expresión y la referencia.', [['The church', 'is', 'opposite', 'the bank.'], ['The cinema', 'is', 'next to', 'the park.']], [
            ['Primero, lo que quieres ubicar: «The church», la iglesia.', [0]],
            ['Luego «is», que aquí quiere decir está o queda.', [1]],
            ['Después la expresión de lugar: «opposite», al frente de.', [2]],
            ['Al final, el sitio que sirve de guía: «the bank», el banco.', [3]],
            ['Igual con «The cinema is next to the park»: el cine queda junto al parque.', [4, 5, 6, 7]],
          ], 'Qué se ubica + is + expresión de lugar + referencia.'),
          mira('Dos lugares más que ya conoces: **bakery** y **drugstore**.', [['bakery', 'drugstore'], ['cinema', 'library'], ['Green Street']], [
            ['«Bakery», «béikeri», panadería; «drugstore», droguería.', [0, 1]],
            ['«Cinema», cine, y «library», biblioteca.', [2, 3]],
            ['«Green Street» es el nombre de una calle: calle Verde.', [4]],
            ['«Building» es edificio: «the first building», el primer edificio.', []],
          ], 'bakery panadería, drugstore droguería, cinema cine, library biblioteca.'),
          margen('«The museum is between the park and the square.» ¿Quién es quién?', ['en medio', 'a un lado', 'al otro lado'], [1, 0, 2], ['the park', 'the museum', 'the square'], '«Between» marca al que queda en medio.', 'El museo queda en medio del parque y la plaza.')],
      ],
      'Cómo llegar': [
        ['Paso a paso: seguir un recorrido',
          mira('Un recorrido tiene **pasos**. Lee uno a la vez.', [['Start at', 'the school.'], ['Pass', 'the first corner.'], ['At the second corner,'], ['Walk to', 'the next corner.']], [
            ['«Start at the school»: empieza en el colegio.', [0, 1]],
            ['«Pass», «pas», es pasar de largo: no gires ahí.', [2, 3]],
            ['«At the second corner»: en la segunda esquina.', [4]],
            ['«Walk to the next corner»: camina hasta la esquina siguiente.', [5, 6]],
            ['«Bus station», «bas stéishon», el terminal de buses.', []],
          ], 'start empieza, pass pasa de largo, at en, walk camina, next la siguiente.'),
          mDib(cuadras, 'Sigue este ejemplo **paso a paso** en el mapa.', { x: 1, y: 0, r: '' }, [
            ['«Go straight on»: avanza hasta la primera esquina.', { y: 1, r: 'first corner' }],
            ['«Turn right»: en esa esquina, a la derecha.', { x: 2, r: 'turn right' }],
            ['«Turn left» y camina: ahora subes otra cuadra.', { y: 2, r: 'turn left' }],
            ['Cada instrucción te mueve una vez.', { r: 'una orden, un movimiento' }],
          ], 'Haz una instrucción a la vez y mira hacia dónde vas.', 210),
          mira('Cuidado con la derecha y la izquierda al **subir** por el mapa.', [['go up ↑'], ['left ←'], ['right →']], [
            ['Si caminas hacia arriba, tu izquierda es la del mapa.', [0, 1]],
            ['Y tu derecha es la derecha del mapa.', [2]],
            ['Gira primero en tu mente y después mueve al viajero.', []],
            ['«The museum is there»: el museo está ahí, donde terminas.', []],
          ], 'Subiendo por el mapa, left es la izquierda y right la derecha de la pantalla.'),
          mira('Las mismas órdenes en una **conversación** para pedir ayuda en la calle.', [['Excuse me,', 'where is the park?'], ['Go straight on', 'and turn left.'], ['It is on your right.'], ['Thank you!']], [
            ['«Excuse me», «ecskiús mi», es disculpe: así empiezas a preguntar.', [0]],
            ['«Where is the park?» pregunta dónde queda el parque.', [1]],
            ['La respuesta junta dos órdenes con «and».', [2, 3]],
            ['«It is on your right»: queda a tu derecha.', [4]],
            ['Y se agradece: «Thank you».', [5]],
          ], 'Excuse me, where is…? para preguntar; on your left o right dice a qué lado queda.'),
          toca('«Pass the first corner.» ¿Qué haces ahí? Tócalo.', [1], [['Giro a la izquierda.'], ['Sigo derecho sin girar.'], ['Me detengo ahí.']], '«Pass» es pasar de largo.', 'En esa esquina sigues derecho.')],
      ],
      'El viaje en bus': [
        ['Paso a paso: leer un tiquete',
          mDib(boleta, 'Un tiquete tiene **renglones**. Cada uno responde una pregunta.', { n: 0, t: '' }, [
            ['«Day» es el día: Monday, lunes.', { n: 1 }],
            ['«Leaves» es la hora de salida: las 3:15.', { n: 2 }],
            ['«Arrives» es la llegada: las 9:00.', { n: 3 }],
            ['«Price», «práis», es el precio: quince mil.', { n: 4 }],
            ['«Seat» es el puesto: el treinta.', { n: 5 }],
          ], 'Day día, Leaves salida, Arrives llegada, Price precio, Seat puesto.', 196),
          mira('La hora y los números del tiquete: **repaso**.', [['quarter past', 'half past'], ['thirteen 13', 'thirty 30'], ['to the city', 'number']], [
            ['«Quarter past»: y cuarto. «Half past»: y media.', [0, 1]],
            ['«Thirteen» es 13 y «thirty», 30. Escucha el final.', [2, 3]],
            ['«City», «síti», ciudad: «the bus to the city», el bus a la ciudad.', [4]],
            ['«Number», número: «seat number three», puesto número tres.', [5]],
            ['Los miles: «twenty thousand» es veinte mil.', []],
          ], '-teen son del 13 al 19; -ty son las decenas; city ciudad.'),
          margen('Pon al margen qué dato es.', ['precio', 'hora de salida', 'puesto'], [1, 0, 2], ['It leaves at one.', 'It costs two thousand pesos.', 'Your seat is six.'], 'Leaves, costs y seat dan la pista.', 'Leaves salida, costs precio y seat puesto.')],
      ],
      'Más difícil: ratos libres y oficios': [
        ['Paso a paso: la agenda del fin de semana',
          mira('El tiempo libre se cuenta con **el momento** y la **actividad**.', [['On Monday morning'], ['she swims.'], ['In the evening'], ['she watches TV.']], [
            ['Primero el momento: «On Monday morning».', [0]],
            ['Después la persona y la acción, con «s».', [1]],
            ['«In the evening», al anochecer.', [2]],
            ['«Watch TV», «uóch tiví», ver televisión.', [3]],
            ['«Morning», mañana; «afternoon», tarde.', []],
          ], 'Momento y actividad: con he o she el verbo lleva s.'),
          mira('Más **actividades** del fin de semana.', [['play football', 'play the drums'], ['ride a bike', 'visit grandma'], ['go to the cinema', 'listen to music']], [
            ['«Play football», jugar fútbol; «play the drums», tocar batería.', [0, 1]],
            ['«Ride a bike», «raid a baik», montar en bici.', [2]],
            ['«Visit grandma», visitar a la abuela.', [3]],
            ['«Go to the cinema», ir a cine.', [4]],
            ['«Listen to music», «lísen», escuchar música.', [5]],
          ], 'play jugar o tocar, ride montar, go to the cinema ir a cine, listen to escuchar.'),
          margen('Pon al margen cuándo lo hace Rosa. «Saturday morning: she dances. Sunday evening: she reads.»', ['el domingo al anochecer', 'el sábado en la mañana'], [1, 0], ['she dances', 'she reads'], 'Mira qué momento va antes de cada verbo.', 'Baila el sábado y lee el domingo.')],
        ['Paso a paso: oficios y herramientas',
          mira('Primero las **cosas** con las que se trabaja.', [['tray', 'books'], ['tractor', 'bus'], ['pan']], [
            ['«Tray», «tréi», es la bandeja.', [0]],
            ['«Books», que suena «bucs», son los libros.', [1]],
            ['«Tractor», «tráctor», es el tractor, y «bus», «bas», el bus.', [2, 3]],
            ['«Pan», «pen», es una olla o sartén: no es el pan de comer.', [4]],
            ['El pan de comer es «bread».', [4]],
          ], 'tray bandeja, books libros, tractor, bus, pan olla (bread es pan de comer).'),
          mira('Y ahora los **verbos** del trabajo y dos oficios más.', [['carry', 'drive'], ['love', 'work'], ['cook', 'police officer']], [
            ['«Carry», «kéri», es llevar en las manos.', [0]],
            ['«Drive», que suena «dráiv», es manejar un vehículo.', [1]],
            ['«Love», amar o encantar, y «work», trabajar.', [2, 3]],
            ['«Cook», «cuk», es cocinar y también cocinero.', [4]],
            ['«Police officer», que suena «polís ófiser», es policía.', [5]],
          ], 'carry llevar, drive manejar, love encantar, work trabajar, cook cocinero, police officer policía.'),
          margen('Pon al margen qué oficio es.', ['campesina', 'mesero', 'cocinero'], [1, 2, 0], ['a waiter', 'a cook', 'a farmer'], 'Uno sirve mesas, otro cocina y otra trabaja la tierra.', 'Waiter mesero, cook cocinero y farmer campesina.')],
        ['Errores comunes',
          mira('Tres confusiones del pueblo y del viaje.', [['library', 'bookshop'], ['leave', 'arrive'], ['turn left', 'turn right']], [
            ['«Library» presta libros; «bookshop» los vende.', [0, 1]],
            ['«Leave» es salir y «arrive», llegar: son contrarios.', [2, 3]],
            ['«Left» y «right» cambian todo el camino.', [4, 5]],
            ['Con una sola persona los verbos llevan «s»: «He plays».', []],
            ['«The bus leaves», «it arrives»: con «s».', [2, 3]],
          ], 'library presta, bookshop vende; leave salir, arrive llegar.'),
          toca('Toca la frase **bien** escrita.', [1], [['He play the drums.'], ['He plays the drums.'], ['He playing the drums.']], 'Con «he» el verbo lleva una letra más.', '«He plays the drums».')],
      ],
    },
    practica: {
      'Paso a paso: quién está al lado': ['ew-letreros'],
      'Paso a paso: seguir un recorrido': ['ew-mapa'],
      'Paso a paso: leer un tiquete': ['ew-tiquete'],
      'Paso a paso: la agenda del fin de semana': ['ew-agenda'],
      'Paso a paso: oficios y herramientas': ['genero-o-cita', 'ew-oficios'],
      'Errores comunes': ['llena-hueco'],
    },
    cierre: 'Ya puedes ubicarte en un pueblo, viajar en bus, contar tu fin de semana y hablar de oficios.',
  });
}
;
//#archivo js/explora-det-icf-en-modales.js
// Lecciones muy detalladas del mundo «icf-en-modales» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada palabra se presenta con su sentido y cómo suena, antes de cada ejercicio hay un ejemplo
// resuelto despacio, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // La escala de obligación: v.p es el renglón encendido (−1 ninguno) y v.r el ejemplo.
  const OBLIGA = [["mustn't", 'está prohibido'], ["don't have to", 'no hace falta'], ['should', 'conviene'], ['have to', 'es obligatorio']];
  const escala = (v, K) => {
    const p = Math.round(v.p);
    let h = '';
    OBLIGA.forEach(([en, es], i) => { const y = 8 + i * 38; h += K.r(16, y, 308, 32, i === p ? 'fa' : 'fc', 8) + K.t(30, y + 21, en, i === p ? 'b ta' : 's', 'start') + K.t(310, y + 21, es, 's tm', 'end'); });
    return h + K.t(170, 180, v.r || '', 's ta');
  };
  // La causa que enciende su efecto: v.on, v.c (causa), v.e (efecto) y v.r.
  const causa = (v, K) => {
    const on = v.on >= 0.5;
    let h = K.r(20, 10, 300, 40, on ? 'fg' : 'fc', 10) + K.t(170, 35, v.c || '', 'b');
    h += K.ar(170, 56, 170, 94, on ? 'lg' : 'lm') + K.r(20, 100, 300, 40, on ? 'fo' : 'fc', 10) + K.t(170, 125, v.e || '', on ? 'b' : 'b tm');
    return h + K.t(170, 166, v.r || '', 's ta');
  };
  // La oración que se vuelve pasiva.
  const giro = (v, K) => {
    const k = Math.max(0, Math.min(1, v.k || 0)), n = Math.round(v.n || 0), X = [62, 170, 278];
    const caja = (x, y, t, cls) => K.r(x - 50, y, 100, 34, cls, 8) + K.t(x, y + 22, t, 's');
    let h = K.t(170, 16, 'activa', 's tm') + caja(X[0], 24, v.q, 'fa') + caja(X[1], 24, v.h, 'fg') + caja(X[2], 24, v.o, 'ff') + K.t(170, 144, 'pasiva', 's tm');
    if (k > 0.02) h += caja(X[2] + (X[0] - X[2]) * k, k < 0.8 ? 76 : 76 + (k - 0.8) * 380, k < 0.5 ? v.o : v.O, 'ff');
    if (n >= 1) h += caja(X[1], 152, v.p, 'fg');
    if (n >= 2) h += caja(X[2], 152, v.b, 'fa');
    return h + K.t(170, 212, v.r || '', 's ta');
  };

  // ====================================================================================================== 1 · should and have to
  xpDetalla('icf-en-modales-1', {
    antes: [
      ['Desde cero: el club deportivo',
        mira('Empecemos desde cero. Un **club** es un grupo de gente que hace deporte. Estas son sus palabras.', [['sports club'], ['swimming pool', 'gym', 'café'], ['member', 'card'], ['coach', 'young people']], [
          ['«Sports club», «sports clab», es un club deportivo.', [0]],
          ['«Swimming pool», o «pool», «pul», es la piscina.', [1]],
          ['«Gym», «yim», es gimnasio, y «café», «caféi», la cafetería.', [2, 3]],
          ['«Member», «mémber», es socio, quien pertenece al club, y «card», «card», su carné.', [4, 5]],
          ['«Coach», «cóuch», es el entrenador. «Young people», «yang pípol», gente joven.', [6, 7]],
          ['«Welcome», «uélcam», es bienvenido: lo primero que le dicen a un socio nuevo.', []],
        ], 'sports club club deportivo, pool piscina, gym gimnasio, member socio, card carné, coach entrenador.'),
        mira('Las **cosas** que se usan en el club y sus lugares.', [['the door', 'the floor'], ['shower', 'towel'], ['cap', 'sandals'], ['glass', 'bottle', 'wet']], [
          ['«Door», «dor», es la puerta, y «floor», «flor», el piso.', [0, 1]],
          ['«Shower», «sháuer», es la ducha: «take a shower» es bañarse. «Towel», «táuel», toalla.', [2, 3]],
          ['«Cap», «kep», aquí es gorro; «swimming cap», gorro de natación.', [4]],
          ['«Sandals», «sándals», son las chanclas o sandalias.', [5]],
          ['«Glass», «glas», es vidrio, y «bottle», «bótel», botella. «Wet», «uet», mojado.', [6, 7, 8]],
        ], 'door puerta, floor piso, shower ducha, towel toalla, cap gorro, sandals chanclas, glass vidrio, wet mojado.'),
        margen('Pon al margen qué cosa es.', ['la toalla', 'el piso mojado', 'el carné'], [2, 0, 1], [['a card'], ['a towel'], ['a wet floor']], 'Una te identifica, otra te seca y otra es donde pisas.', 'Card carné, towel toalla y wet floor piso mojado.')],
      ['Desde cero: lo que se hace en el club',
        mira('Los **verbos** son las acciones. Conoce estos antes de leer las reglas.', [['show', 'bring', 'give'], ['run', 'swim', 'watch'], ['pay', 'stay', 'meet'], ['near', 'before', 'often']], [
          ['«Show», «shóu», es mostrar; «bring», «bring», traer; «give», «guiv», dar.', [0, 1, 2]],
          ['«Run», «ran», es correr; «swim», «suim», nadar; «watch», «uóch», mirar.', [3, 4, 5]],
          ['«Pay», «péi», es pagar; «stay», «stéi», quedarse; «meet», «mit», conocer o reunirse.', [6, 7, 8]],
          ['«Near», «nir», es cerca de; «before», «bifór», antes de; «often», «ófen», a menudo.', [9, 10, 11]],
          ['Como ya viste, con «the club» el verbo lleva -s: «the club gives».', [2]],
        ], 'show mostrar, bring traer, give dar, run correr, pay pagar, stay quedarse, meet reunirse, near cerca.'),
        mira('También hacen falta **everybody** y **because**.', [['Everybody', 'can use the café.'], ['Take a towel', 'because', 'the pool is cold.'], ['Enjoy', 'your first day.']], [
          ['«Everybody», «évribodi», es todo el mundo, todos.', [0]],
          ['«Can use», «ken yus», puede usar: todos pueden usar la cafetería.', [1]],
          ['«Because», «bicós», es porque: da la razón.', [3]],
          ['«Enjoy», «enyói», es disfruta; «first day», «ferst déi», primer día.', [5, 6]],
          ['«These», «díis», es estos o estas, y «message», «mésich», mensaje.', []],
        ], 'everybody todos, can use puede usar, because porque, enjoy disfruta, first day primer día.'),
        toca('Toca el verbo que quiere decir **quedarse**.', [1], [['show'], ['stay'], ['swim']], 'No es mostrar ni nadar.', '«Stay» es quedarse.')],
    ],
    luego: {
      'Should: un consejo': [
        ['Paso a paso: medir cuánto obliga',
          mDib(escala, 'Pon las cuatro expresiones en una **escala**, de lo prohibido a lo obligatorio.', { p: -1, r: '' }, [
            ["Arriba, «mustn't»: está prohibido; «You mustn't shout», no grites.", { p: 0, r: "You mustn't shout." }],
            ["Luego, «don't have to»: no hace falta; tú escoges si lo haces.", { p: 1, r: "You don't have to come." }],
            ['Después, «should»: conviene; te lo recomiendan, no te obligan.', { p: 2, r: 'You should read more.' }],
            ['Abajo, «have to»: es obligatorio, hay que hacerlo.', { p: 3, r: 'You have to wear shoes.' }],
            ['Para medir una oración, busca la expresión que va antes del verbo.', { p: -1, r: 'busca antes del verbo' }],
          ], "Mustn't prohíbe, don't have to libera, should aconseja y have to obliga.", 192),
          mira('Palabras para **medir** otras oraciones.', [['sleep well', 'smoke'], ['player', 'on time'], ['uniform', 'wear'], ['Nurses', 'have to', 'wash their hands.']], [
            ['«Sleep well», «slip uel», dormir bien; «smoke», «smóuk», fumar.', [0, 1]],
            ['«Player», «pléier», es jugador, y «on time», «on táim», puntual, a la hora.', [2, 3]],
            ['«Uniform», «yúniform», uniforme; «wear», «uer», llevar puesto.', [4, 5]],
            ['«Nurses have to wash their hands»: las enfermeras tienen que lavarse las manos.', [6, 7, 8]],
            ['Las palabras de la acción cambian; la fuerza la pone lo que va antes.', [7]],
          ], 'sleep well dormir bien, smoke fumar, player jugador, on time puntual, uniform uniforme.'),
          margen('Pon al margen la fuerza de cada una.', ['prohíbe', 'libera', 'obliga'], [2, 0, 1], [['Visitors have to pay.'], ["Visitors mustn't swim."], ["Visitors don't have to stay."]], "Busca «have to», «mustn't» y «don't».", 'Have to obliga, mustn\'t prohíbe y don\'t have to libera.')],
        ['Paso a paso: leer un letrero',
          mira('Un letrero dice **a quién** le habla, qué **fuerza** tiene y qué **acción**.', [['At the cinema:'], ['Visitors', 'have to', 'be quiet.'], ['Babies', "don't have to", 'buy tickets.'], ['You', "mustn't", 'use phones.']], [
            ['«Cinema», «sínema», es cine; «visitor», «vísitor», visitante.', [0, 1]],
            ['«Visitors have to be quiet»: los visitantes tienen que estar en silencio.', [1, 2, 3]],
            ["«Babies don't have to buy tickets»: los bebés no tienen que comprar boleta.", [4, 5, 6]],
            ["«You mustn't use phones»: está prohibido usar el teléfono.", [7, 8, 9]],
            ['Con «I», «you» o varios va «have to»; con he, she o un solo nombre, «has to».', [2]],
          ], 'Lee quién, luego la fuerza y al final la acción.'),
          mira('Más palabras de **letreros**: cansancio, ser nuevo y llegar temprano.', [['tired', 'rest'], ['new', 'first day'], ['group', 'arrive early'], ['borrow', 'adult', 'under ten']], [
            ['«Tired», «táierd», es cansado, y «rest», «rest», descansar.', [0, 1]],
            ['«New», «niu», nuevo; «first», «ferst», primero.', [2, 3]],
            ['«Group», «grup», es grupo; «arrive early», «aráiv érli», llegar temprano.', [4, 5]],
            ['«Borrow», «bórou», pedir prestado; «adult», «ádalt», adulto.', [6, 7]],
            ['«Under ten», «ánder ten», menor de diez años.', [8]],
          ], 'tired cansado, rest descansar, new nuevo, arrive early llegar temprano, borrow pedir prestado.'),
          margen('A cada letrero, ¿qué fuerza le pones?', ['conviene', 'está prohibido', 'es obligatorio'], [2, 0, 1], [['Members have to sign here.'], ['You should bring water.'], ["You mustn't take photos."]], 'Fíjate en lo que va antes del verbo; «sign» es firmar.', "Have to sign obliga, should bring aconseja y mustn't prohíbe.")],
        ['Paso a paso: dar el consejo justo',
          mira('Primero entiende **qué le pasa** a la persona.', [['I am thirsty.', 'I am hungry.'], ['I have a fever.', 'I am tired.'], ['Where is my group?', 'soon'], ['something light', 'today']], [
            ['«Thirsty», «zérsti», es tener sed, y «hungry», «jángri», tener hambre.', [0, 1]],
            ['«I have a fever», «ai jav a fíver», tengo fiebre; «tired», cansado.', [2, 3]],
            ['«Where is my group?» pregunta dónde está mi grupo; «soon», «sun», pronto.', [4, 5]],
            ['«Something light», «sámzin láit», algo ligero; «today», «tudéi», hoy.', [6, 7]],
            ['«I am new» es: soy nuevo. Un nuevo todavía no conoce a su grupo.', []],
          ], 'thirsty con sed, hungry con hambre, fever fiebre, something light algo ligero, soon pronto.'),
          mira('Después busca el consejo que lo **resuelve**.', [['I have a cold.'], ['You should stay home.'], ["You shouldn't go swimming."], ['My eyes hurt.'], ['You should close them.']], [
            ['«I have a cold», «ai jav a cóuld», estoy resfriado.', [0]],
            ['Conviene quedarse en casa: «You should stay home».', [1]],
            ['Y no conviene nadar: «You shouldn\'t go swimming».', [2]],
            ['Si duelen los ojos, conviene cerrarlos: «You should close them».', [3, 4]],
            ['Un buen consejo responde al problema, no a otra cosa.', [1, 4]],
          ], 'Entiende el problema y escoge el consejo con should o shouldn\'t que lo arregla.'),
          toca('«My feet hurt.» Toca el mejor consejo.', [1], [['You should run all day.'], ['You should sit down.'], ["You shouldn't rest."]], 'Si duelen los pies, conviene que no caminen más; «sit down» es sentarse.', '«You should sit down»: conviene sentarse.')],
        ['Paso a paso: ¿se puede pasar?',
          mira('Para saber si alguien **puede pasar**, compara sus datos con las reglas.', [['Rule:', 'You have to', 'wash your hands.'], ['Rule:', "You mustn't", 'take food in.'], ["You don't have to", 'wear a hat.'], ["Pedro didn't wash his hands."]], [
            ['Primero lo obligatorio: lavarse las manos. ¿Lo cumplió?', [1, 2]],
            ['Después lo prohibido: ¿lleva comida?', [4, 5]],
            ['Lo que «no hace falta» no le cierra la puerta a nadie.', [6, 7]],
            ["«Pedro didn't wash»: Pedro no se lavó. No cumple: no pasa.", [8]],
            ["«Didn't», «dídent», niega algo del pasado.", [8]],
          ], 'Pasa quien cumple lo obligatorio y no hace nada prohibido; lo opcional no cuenta.'),
          mira('Palabras para leer los **casos**.', [['Rosa took a shower.'], ['Luis wears a cap.'], ['His parents are at home.'], ['He has a glass bottle.'], ['She has no towel.']], [
            ['«Took», «tuk», es el pasado de «take»: Rosa se bañó.', [0]],
            ['«Wears», «uers», lleva puesto: con él o ella termina en -s.', [1]],
            ['«Parents», «pérents», son los papás; «at home», en casa.', [2]],
            ['Tiene una botella de vidrio: «glass bottle».', [3]],
            ['«She has no towel»: ella no tiene toalla.', [4]],
          ], 'took se bañó (take a shower), wears lleva puesto, parents papás, has no no tiene.'),
          toca('Reglas: «You have to bring your ID. You mustn\'t bring dogs.» Toca quién entra.', [2], [['Rita has her ID and her dog.'], ['Omar has no ID.'], ['Luz has her ID and no dog.']], '«ID», «ái di», es el documento. Revisa las dos reglas.', 'Entra Luz: trae el documento y no lleva perro.')],
      ],
      'Más difícil: preguntas con have to': [
        ['Paso a paso: armar preguntas y negaciones',
          mira('Las preguntas y las negaciones se arman por **pedazos**, en orden.', [['Do I', 'have to', 'wait here?'], ['My cousin', "doesn't", 'have to run.'], ['You', 'have to be', 'kind.']], [
            ['Pregunta: primero «Do I», luego «have to» y al final la acción.', [0, 1, 2]],
            ['«Do I have to wait here?»: ¿tengo que esperar aquí? «Wait», esperar.', [0, 1, 2]],
            ["Negación: la persona, «doesn't» y «have to»: mi primo no tiene que correr.", [3, 4, 5]],
            ['Para «ser», se dice «have to be»: «have to be kind», tienes que ser amable.', [7, 8]],
            ["Después de «doesn't» va «have», nunca «has».", [4, 5]],
          ], 'Pregunta: Do + persona + have to + acción. Negación: persona + doesn\'t + have to.'),
          xpHaz('fichas', 'Arma: **Nuestro profe no tiene que esperar.**', { slots: [{ x: 60, y: 46, w: 92 }, { x: 160, y: 46, w: 84 }, { x: 272, y: 46, w: 126 }], fichas: ['Our teacher', "doesn't", 'have to wait.', "don't"], meta: ['Our teacher', "doesn't", 'have to wait.'], alto: 90, pista: 'El profe es una sola persona.' }, "«Our teacher doesn't have to wait.»")],
        ['Paso a paso: escoger la forma',
          mira('Primero mira **de quién** se habla: así se escoge la forma.', [['I · you · we · they'], ['have to', 'Do', "don't"], ['he · she · it'], ['has to', 'Does', "doesn't"]], [
            ['Para «I», «you», «we», «they» y varios: «have to», «Do» y «don\'t».', [0, 1, 2, 3]],
            ['Para una sola persona (he, she, it): «has to», «Does» y «doesn\'t».', [4, 5, 6, 7]],
            ['«My friend has to practise»: mi amigo es uno solo.', [5]],
            ['«Do my cousins have to come?»: los primos son varios.', [2]],
            ['Respuesta corta: «Yes, they do», sí, sí tienen que hacerlo.', [2]],
            ["Después de «Do», «Does», «don't» y «doesn't» siempre va «have to».", [2, 6]],
          ], "Varios: have to, Do, don't. Uno solo: has to, Does, doesn't."),
          margen('Pon al margen la palabra que va.', ['has to', 'Do', "doesn't"], [1, 2, 0], [['___ the boys have to run?'], ["Julia ___ have to wait."], ['My dad ___ get up early.']], 'Cuenta de quién se habla en cada oración.', "Do the boys, Julia doesn't y my dad has to.")],
        ['Errores comunes',
          mira('Cuatro errores que se repiten mucho. Mira la forma **correcta**.', [['She have to', 'She has to'], ["don't have to", "mustn't"], ['You should to sleep', 'You should sleep'], ['Does he has to', 'Does he have to']], [
            ['Con «she» no va «have to»: se dice «She has to».', [1], { 0: 'she: has' }],
            ["«Don't have to» no prohíbe; para prohibir está «mustn't».", [2, 3], { 1: 'no es igual' }],
            ['Después de «should» no va «to»: «You should sleep».', [5], { 2: 'sin to' }],
            ['Con «Does» va «have to», no «has to».', [7], { 3: 'have' }],
            ["Después de «mustn't» tampoco va «to»: «You mustn't shout».", [3]],
          ], "Con she, has to; mustn't prohíbe; should y mustn't van sin to; con Does, have to."),
          toca('Toca las **dos** oraciones bien escritas.', [0, 2], [['He has to work.'], ['She should to read.'], ["You mustn't shout."], ['Does she has to go?']], 'Busca un «to» de más o una -s mal puesta.', '«He has to work» y «You mustn\'t shout».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Hay tres casos: el texto **lo dice**, **se deduce** o **no aparece**.', [['Welcome to the school, Tom!'], ['The school has a library.'], ['Students can watch films there.'], ["The teacher's father…"]], [
            ['«Lo dice»: la idea está escrita, quizá con las mismas palabras.', [1]],
            ['«Se deduce»: no está escrito, pero las pistas lo muestran.', [0]],
            ['Si a Tom le dan la bienvenida, se deduce que acaba de llegar.', [0]],
            ['«No aparece»: el texto no habla de eso ni con pistas.', [3]],
            ['«Father», «fáder», es papá; «the teacher\'s father», el papá del profesor.', [3]],
          ], 'Lo dice: está escrito. Se deduce: lo muestran pistas. No aparece: ni una cosa ni la otra.'),
          toca('«Rosa has a card. Only members have cards.» Toca lo que **se deduce**.', [1], [['Rosa has a card.'], ['Rosa is a member.'], ['Rosa has a dog.']], 'Junta las dos oraciones: «only» es solo.', 'Que Rosa es socia se deduce de las dos pistas.')],
      ],
    },
    practica: {
      'Paso a paso: medir cuánto obliga': ['md-medidor'],
      'Paso a paso: leer un letrero': ['md-letrero'],
      'Paso a paso: dar el consejo justo': ['md-consejo'],
      'Paso a paso: ¿se puede pasar?': ['md-puertas'],
      'Paso a paso: armar preguntas y negaciones': ['ew-frase'],
      'Paso a paso: escoger la forma': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: "Ya mides la fuerza de una oración, lees letreros y aconsejas: have to, don't have to, mustn't y should.",
  });

  // ====================================================================================================== 2 · if and will
  xpDetalla('icf-en-modales-2', {
    antes: [
      ['Desde cero: el paseo al lago',
        mira('Empecemos desde cero: una clase planea un **paseo**. Estas son las palabras del viaje.', [['trip', 'lake'], ['bus', 'leave', 'seven'], ['Dear students,', 'plan'], ['wait', 'arrive']], [
          ['«Trip», «trip», es paseo o viaje, y «lake», «léik», lago.', [0, 1]],
          ['«Leave», «liv», es salir: el bus sale a las «seven», las siete.', [2, 3, 4]],
          ['«Dear students», «dir stiúdents», queridos estudiantes.', [5]],
          ['«Plan», «plan», es el plan del paseo.', [6]],
          ['«Wait», «uéit», es esperar, y «arrive», «aráiv», llegar.', [7, 8]],
          ["«At seven o'clock» es a las siete en punto, como ya viste con la hora.", [4]],
        ], 'trip paseo, lake lago, leave salir, seven siete, wait esperar, arrive llegar.'),
        mira('Un paseo depende del **clima** y de la naturaleza.', [['weather', 'sunny', 'rain'], ['windy', 'cold', 'afternoon'], ['turtle', 'birds', 'trees'], ['shy', 'quiet', 'shout']], [
          ['«Weather», «uéder», es el clima; «sunny», soleado; «it rains», «it réins», llueve.', [0, 1, 2]],
          ['«Windy», «uíndi», ventoso; «cold», frío; «afternoon», «áfternun», la tarde.', [3, 4, 5]],
          ['«Turtle», «tértel», tortuga; «birds», «berds», aves; «trees», «tris», árboles.', [6, 7, 8]],
          ['«Shy», «shái», tímido, y «quiet», «cuáiet», callado, en silencio.', [9, 10]],
          ['«Shout», «sháut», es gritar.', [11]],
        ], 'weather clima, rain llover, windy ventoso, turtle tortuga, shy tímido, quiet callado, shout gritar.'),
        margen('Pon al margen qué quiere decir.', ['tímido', 'el clima', 'gritar'], [1, 2, 0], [['the weather'], ['to shout'], ['shy']], 'Una es el cielo, otra la voz fuerte y otra cómo es una tortuga.', 'Weather clima, shout gritar y shy tímido.')],
      ['Desde cero: comer, contar y volver',
        mira('Durante el paseo se **come**, se escuchan historias y se vuelve.', [['noon', 'lunch'], ['food', 'fruit', 'jacket', 'cap'], ['tell stories', 'sing', 'ask'], ['come back', 'question', 'call']], [
          ['«Noon», «nun», es mediodía, y «lunch», «lanch», almuerzo.', [0, 1]],
          ['«Food», comida; «fruit», fruta; «jacket», chaqueta; «cap», gorra.', [2, 3, 4, 5]],
          ['«Tell stories», «tel stóris», contar historias; «sing», cantar; «ask», pedir.', [6, 7, 8]],
          ['«Come back», «cam bak», es volver.', [9]],
          ['«Question», «cuéschon», es pregunta, y «call», «col», llamar.', [10, 11]],
          ['«Old», «óuld», viejo o antiguo; «nobody knows», «nóubodi nóus», nadie sabe.', []],
        ], 'noon mediodía, tell stories contar historias, come back volver, call llamar, nobody knows nadie sabe.'),
        mira('Y lo que le pasa a la gente: **hambre**, **más tarde**, **también**.', [['hungry', 'later', 'too'], ['family', 'school', 'museum'], ['next to', 'under', 'near'], ['fly away', 'someone']], [
          ['«Hungry», «jángri», con hambre; «later», «léiter», más tarde; «too», también.', [0, 1, 2]],
          ['«Family», familia; «school», colegio; «museum», «miusíam», museo.', [3, 4, 5]],
          ['«Next to», al lado de; «under», debajo de; «near», cerca de.', [6, 7, 8]],
          ['«Fly away», «flái auéi», irse volando, y «someone», «sámuan», alguien.', [9, 10]],
          ['«Visit», «vísit», es visitar, y «swim», nadar.', []],
        ], 'hungry con hambre, later más tarde, too también, fly away irse volando, someone alguien.'),
        toca('Toca la palabra que quiere decir **volver**.', [2], [['call'], ['sing'], ['come back']], 'No es llamar ni cantar.', '«Come back» es volver.')],
    ],
    luego: {
      'Might: quizá': [
        ['Paso a paso: encender la causa',
          mDib(causa, 'Si quieres un **resultado**, busca la **causa** que lo trae.', { on: 0, c: '', e: '', r: '' }, [
            ['Imagina que quieres prender la luz: ese es el resultado.', { e: 'I will turn on the light.', r: 'el resultado que quiero' }],
            ['¿Qué causa lo trae? «If it is dark», si está oscuro.', { c: 'If it is dark,', r: 'la causa' }],
            ['Cuando la causa pasa, el resultado se cumple.', { on: 1, r: 'It is dark, so I turn it on.' }],
            ['Otra causa trae otro resultado: si tengo frío, cerraré la puerta.', { c: 'If I am cold,', e: 'I will close the door.', r: 'otra causa, otro resultado' }],
            ['No actives causas que traen cosas que nadie pidió.', { on: 0, r: 'solo las causas necesarias' }],
          ], 'Para lograr un resultado, activa solo la condición que lo trae.', 178),
          toca('«If you push the button, the bell will ring.» Quieres que suene. Toca qué haces.', [1], [['Abro la ventana.'], ['Oprimo el botón.']], '«Push the button» es oprimir el botón y «bell», timbre.', 'La causa es oprimir el botón.')],
        ['Paso a paso: unir las mitades',
          mira('Una oración con **if** tiene **dos mitades** que encajan.', [['If you are late,', 'you will miss the class.'], ['If my sister asks,', 'I will help.'], ['If we have time,', 'we can play.']], [
            ['La primera mitad empieza con «If» y termina en coma: la condición.', [0, 2, 4]],
            ['La segunda es el resultado y cierra con punto.', [1, 3, 5]],
            ['El resultado puede llevar «will», «might» o «can».', [1, 3, 5]],
            ['«Can», «ken», es poder: «we can play», podemos jugar.', [5]],
            ['Lee la condición y pregunta: ¿qué se sigue de esto?', [0]],
          ], 'Condición con if y coma; resultado con will, might o can y punto.'),
          margen('Pon el resultado de cada condición.', ['I will close the window.', 'we will eat.'], [1, 0], [['If we are hungry,'], ['If it is cold,']], 'Piensa qué se hace en cada caso.', 'Con hambre se come; con frío se cierra la ventana.')],
        ['Paso a paso: escoger el camino',
          mira('Para armar bien la oración, revisa **cada pedazo**.', [['If', 'he works,', 'he will win.'], ['If', 'he will work,', 'he win.'], ["If you don't eat,", 'you will be weak.']], [
            ['Junto al «if» va el presente: «he works», con -s porque es él.', [0, 1]],
            ['En el resultado va «will» y el verbo sin cambios: «he will win».', [2]],
            ['«He will work» no sirve junto al «if» en esta oración.', [4], { 1: 'mal' }, [4, 5]],
            ["Para negar junto al «if»: «if you don't eat», si no comes.", [6]],
            ['Con «be», el verbo ser o estar: «will be weak», estarás débil.', [7]],
          ], "Junto al if: presente (don't para negar). En el resultado: will y el verbo."),
          mira('Palabras para las oraciones con **if**.', [['study', 'pass'], ['hurry', 'late'], ['win', 'lose']], [
            ['«Study», «stádi», estudiar; «pass», «pas», aprobar.', [0, 1]],
            ['«Hurry», «jári», apurarse; «late», «léit», tarde.', [2, 3]],
            ['«Win», «uin», ganar, y «lose», «lus», perder.', [4, 5]],
            ['Con «she» y «he» el presente lleva -s o -es: «he watches».', [0]],
          ], 'study estudiar, pass aprobar, hurry apurarse, late tarde, win ganar, lose perder.'),
          toca('Toca la oración **bien** armada.', [1], [['If you will sleep, you rest.'], ["If you don't sleep, you will be sleepy."], ['If you not sleep, you will sleepy.']], 'Mira la negación y busca el «be».', "«If you don't sleep, you will be sleepy.»")],
        ['Paso a paso: will, might o won\'t',
          mira('Las **pistas** dicen cuánto de seguro es algo.', [['The sky is black.', 'It might rain.'], ['The class starts at two.', 'It will start soon.'], ['The shop is closed on Mondays.', "It won't open on Monday."]], [
            ['Cielo negro: puede llover, pero no es seguro: «might».', [0, 1]],
            ['Si hay un horario o un plan, es seguro: «will».', [2, 3]],
            ['Si un dato lo hace imposible: «won\'t».', [4, 5]],
            ['«Tonight», «tunáit», esta noche; «soon», pronto; «sleep», dormir.', []],
            ['«Nobody knows», nadie sabe: es una pista de duda, de «might».', []],
          ], 'Plan u horario: will. Duda: might. Imposible: won\'t.'),
          margen('Pon al margen la palabra que va.', ['might', 'will', "won't"], [1, 2, 0], [['It is on the plan: we ___ eat there.'], ['The museum is closed: we ___ go in.'], ['Nobody knows: she ___ come.']], 'Busca si hay plan, imposibilidad o duda.', "Will eat, won't go y might come.")],
        ['Paso a paso: la cadena',
          mira('En una **cadena**, el resultado de una oración es la condición de la otra.', [['If I plant a seed, a tree will grow.'], ['If a tree grows, birds will come.'], ['If birds come, we will hear songs.']], [
            ['Primera: si siembro una semilla, crecerá un árbol.', [0]],
            ['La segunda empieza con lo que terminó la primera: el árbol crece.', [1]],
            ['La tercera empieza con las aves que llegaron.', [2]],
            ['Para ordenar, mira el final de una y el comienzo de otra.', [0, 1]],
            ['«Seed», «sid», semilla; «hear», «jir», oír; «song», canción.', []],
          ], 'Busca la oración cuyo if repite el resultado de la anterior.'),
          mira('Palabras de la **mañana** para armar cadenas.', [['go to bed', 'get up'], ['miss the bus', 'walk'], ['class', 'start', 'after']], [
            ['«Go to bed», «gou tu bed», acostarse; «get up», «guet ap», levantarse.', [0, 1]],
            ['«Miss», «mis», es perder el bus; «walk», «uók», caminar.', [2, 3]],
            ['«Class», «clas», clase; «start», empezar.', [4, 5]],
            ['«After», «áfter», después de: «after class starts», tras empezar la clase.', [6]],
          ], 'go to bed acostarse, get up levantarse, miss perder, walk caminar, after después de.'),
          toca('Si primero dices «If I run, I will be tired», toca la que **sigue**.', [0], [['If I am tired, I will sit down.'], ['If I sit down, I will run.']], 'El resultado de la primera es estar cansado.', 'La que sigue empieza con «If I am tired».')],
      ],
      'Más difícil: el orden y la negación': [
        ['Paso a paso: completar con if',
          mira('Antes de completar, mira **en qué mitad** está el hueco.', [['If the phone ___,', 'I will answer.'], ['If she ___ not eat,', 'she will be weak.'], ['If we take the bus, we ___ arrive early.']], [
            ['Hueco junto al «if» y una sola cosa: presente con -s: «rings».', [0]],
            ['Una sola persona se niega con «does not eat», no come; «weak», «uik», débil.', [2]],
            ['Hueco en el resultado: «will» si pasa y «won\'t» si no pasa.', [4]],
            ['Si tomamos el bus, llegaremos temprano: «we will arrive early».', [4]],
            ['Siempre revisa si la oración completa tiene sentido.', [1, 3]],
          ], "Junto al if: presente (do o does + not). En el resultado: will o won't."),
          mira('Palabras para estas **oraciones**.', [['shine', 'practise'], ['play better', 'worry'], ['outside', 'tomorrow', 'every day']], [
            ['«Shine», «sháin», brillar; «practise», «práctis», practicar.', [0, 1]],
            ['«Play better», «pléi béter», jugar mejor; «worry», «uári», preocuparse.', [2, 3]],
            ['«Outside», «áutsaid», afuera; «tomorrow», «tumórou», mañana.', [4, 5]],
            ['«Every day» es todos los días; «now», ahora.', [6]],
          ], 'shine brillar, practise practicar, better mejor, worry preocuparse, tomorrow mañana.'),
          margen('Pon al margen la palabra que va.', ['rains', 'will', "won't"], [1, 0, 2], [['If you sleep now, you ___ feel better.'], ['If it ___, I will take an umbrella.'], ['If he is ill, he ___ go to school.']], 'Mira si el hueco está junto al «if» y si la cosa pasa o no. «Ill» es enfermo.', "Will feel better, it rains y he won't go.")],
        ['Errores comunes',
          mira('Errores que se repiten con **if**. Mira la forma buena.', [['If it will rain', 'If it rains'], ['we will goes', 'we will go'], ['She might goes', 'She might go'], ['will not', "won't"]], [
            ['Junto al «if» va el presente: «If it rains», no «will rain».', [1], { 0: 'sin will' }],
            ['Después de «will» el verbo no lleva -s: «we will go».', [3], { 1: 'sin -es' }],
            ['Después de «might» tampoco: «She might go».', [5], { 2: 'sin -es' }],
            ["«Won't» y «will not» son lo mismo: no pasará.", [6, 7]],
            ["Ojo: «won't» no es «want», que es querer.", [7]],
          ], "En estas frases el if no lleva will; tras will y might no hay -s; won't = will not."),
          toca('Toca las **dos** bien escritas.', [1, 3], [['If I will see her, I tell her.'], ['If I see her, I will tell her.'], ['He might comes.'], ["We won't forget."]], 'Revisa el verbo junto al «if» y la -s después de «might».', '«If I see her, I will tell her» y «We won\'t forget».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Con **if** muchas veces se puede **deducir** algo que no está escrito.', [['If you come late, the film will start without you.'], ['The film is about a dog.']], [
            ['El texto: si llegas tarde, la película empezará sin ti.', [0]],
            ['Se deduce que conviene llegar a tiempo, aunque no lo diga.', [0]],
            ['«Without», «uidáut», es sin; «without you», sin ti.', [0]],
            ['Que la película trata de un perro está escrito: se dice.', [1]],
            ['Quién actúa en la película no aparece: no se puede saber.', []],
          ], 'Una condición puede esconder una recomendación: eso se deduce.'),
          toca('«If it rains, the match will be in the gym.» ¿Qué **se deduce**?', [1], [['The match is on Monday.'], ['The gym has a roof.'], ['Nobody likes rain.']], '«Roof», «ruf», es techo: ¿por qué llevar el partido allí si llueve?', 'Allí no se mojan: se deduce que el gimnasio tiene techo.')],
      ],
    },
    practica: {
      'Paso a paso: encender la causa': ['md-interruptor'],
      'Paso a paso: unir las mitades': ['md-mitades'],
      'Paso a paso: escoger el camino': ['md-camino'],
      "Paso a paso: will, might o won't": ['md-seguridad'],
      'Paso a paso: la cadena': ['pasos-del-proceso'],
      'Paso a paso: completar con if': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: "Ya unes causas con resultados, encadenas condiciones y mides la seguridad con will, might y won't.",
  });

  // ====================================================================================================== 3 · it is made
  xpDetalla('icf-en-modales-3', {
    antes: [
      ['Desde cero: la fábrica de chocolate',
        mira('Empecemos desde cero: vamos a una **fábrica de chocolate**. Estas son sus palabras.', [['chocolate', 'cocoa', 'factory'], ['guide', 'room', 'visit'], ['farm', 'river', 'farmer'], ['tree', 'pod', 'bean']], [
          ['«Chocolate», «chócolet»; «cocoa», «cóucou», cacao; «factory», «fáctori», fábrica.', [0, 1, 2]],
          ['«Guide», «gáid», guía; «room», «rum», salón; «visit», visitar.', [3, 4, 5]],
          ['«Farm», «farm», finca; «river», «ríver», río; «farmer», campesino.', [6, 7, 8]],
          ['El cacao crece en un árbol: «tree». Su fruto es una mazorca: «pod».', [9, 10]],
          ['Adentro del «pod» hay granos: «beans», «bins».', [11]],
        ], 'cocoa cacao, factory fábrica, guide guía, farm finca, pod mazorca, bean grano.'),
        mira('Dentro de la fábrica hay **cosas** para transformar los granos.', [['oven', 'machine'], ['shell', 'paste'], ['sugar', 'milk'], ['mould', 'bar', 'wooden box']], [
          ['«Oven», «áven», es horno, donde se hornea: «baked», «béikt». «Machine», máquina.', [0, 1]],
          ['«Shell», «shel», cáscara; «paste», «péist», pasta.', [2, 3]],
          ['«Sugar», «shúgar», azúcar; «milk», leche; «mixing», «míksing», mezclando.', [4, 5]],
          ['«Mould», «móuld», molde; «bar», «bar», barra de chocolate.', [6, 7]],
          ['«Wooden box», «úden boks», caja de madera.', [8]],
          ['Además: «thick», «zik», espeso; «brown», café; «warm», «uorm», tibio.', []],
        ], 'oven horno, shell cáscara, paste pasta, mould molde, bar barra, thick espeso, warm tibio.'),
        margen('Pon al margen qué es.', ['el horno', 'la cáscara', 'el molde'], [2, 0, 1], [['a mould'], ['an oven'], ['a shell']], 'Uno da forma, otro calienta y otra cubre el grano.', 'Mould molde, oven horno y shell cáscara.')],
      ['Desde cero: lo que se le hace al cacao',
        mira('En la fábrica a los granos **les pasan** cosas. Cada acción tiene su participio.', [['grind → ground', 'take out → taken out'], ['dry → dried', 'remove → removed'], ['cut → cut', 'roast → roasted'], ['leave → left', 'grow → grown']], [
          ['«Grind», «gráind», moler, da «ground»; «take out», sacar, da «taken out».', [0, 1]],
          ['«Dry», «drái», secar, da «dried»; «remove», «rimúv», quitar, da «removed».', [2, 3]],
          ['«Cut», cortar, se queda «cut»; «roast», «róust», tostar, da «roasted».', [4, 5]],
          ['«Leave», dejar, da «left»; «grow», «gróu», cultivar, da «grown».', [6, 7]],
          ['La segunda forma de cada par es el participio: lo ya hecho.', [0, 2, 4, 6]],
        ], 'grown cultivado, cut cortado, taken out sacado, left dejado, roasted tostado, ground molido.'),
        mira('Sigue el chocolate hasta la **caja**.', [['wrap → wrapped', 'add → added'], ['cool → cooled', 'keep → kept'], ['mix → mixed', 'pour → poured']], [
          ['«Wrap», «rap», envolver, dobla la p: «wrapped». «Add», agregar: «added».', [0, 1]],
          ['«Cool», «cul», enfriar: «cooled». «Keep», «kip», guardar, es especial: «kept».', [2, 3]],
          ['«Mix», «miks», mezclar, da «mixed».', [4]],
          ['«Pour», «por», verter, da «poured».', [5]],
          ['«Become», «bicám», volverse; «everything», «évrizing», todo; «then», luego.', []],
        ], 'added agregado, mixed mezclado, poured vertido, cooled enfriado, wrapped envuelto, kept guardado.'),
        toca('Toca el participio que quiere decir **molido**.', [2], [['grown'], ['kept'], ['ground']], 'Viene de «grind».', '«Ground» es molido.')],
      ['Desde cero: la tienda y los visitantes',
        mira('Al final de la visita hay una **tienda** y reglas para los visitantes.', [['sell → sold', 'open → opened'], ['allow → allowed', 'give → given'], ['serve → served', 'wash → washed'], ['visitor', 'white hat', 'photo']], [
          ['«Sell», vender, da «sold», «sóuld»; «open», abrir, da «opened».', [0, 1]],
          ['«Allow», «aláu», permitir: «allowed»; «give», dar: «given».', [2, 3]],
          ['«Serve», «serv», servir: «served»; «wash», «uósh», lavar: «washed».', [4, 5]],
          ['«Visitor», «vísitor», visitante; «white hat», gorro blanco; «photo», foto.', [6, 7, 8]],
          ['«So», por eso; «inside», dentro; «drew», dibujé; «visited», visitó; «at the end», al final.', []],
        ], 'sold vendido, allowed permitido, given dado, served servido, visitor visitante, photo foto.'),
        mira('Y palabras de **cantidad** y de tiempo.', [['thirty thousand'], ['five hundred'], ['hours', 'some days'], ['next month', 'ready']], [
          ['«Thirty thousand», «zérti záusand», treinta mil.', [0]],
          ['«Five hundred», «fáiv jándred», quinientos.', [1]],
          ['«Hour», «áuer», hora; «some days», unos días.', [2, 3]],
          ['«Next month» es el mes que viene; «ready», «rédi», listo.', [4, 5]],
          ['«Loved», «lavd», me encantó; «smell», «smel», olor; «pictures», «píkchers», dibujos.', []],
        ], 'thousand mil, hundred cientos, hours horas, next month el mes que viene, ready listo.'),
        margen('Pon al margen qué quiere decir.', ['permitido', 'vendido', 'servido'], [1, 2, 0], [['sold'], ['served'], ['allowed']], 'Piensa de qué verbo viene cada una.', 'Sold vendido, served servido y allowed permitido.'),
        mira('Unas palabras más que vas a encontrar al **final** de la lección.', [['another', 'families'], ['minutes', 'sure'], ['not sure yet'], ['been', 'ice cream']], [
          ['«Another», «anáder», otro, y «families», «fámilis», familias.', [0, 1]],
          ['«Minutes», «mínits», minutos, y «sure», «shur», seguro.', [2, 3]],
          ['«We are not sure yet»: todavía no estamos seguros. «Yet», «iet», todavía.', [4]],
          ['«Been», «bin», es «sido»: aparece después de «have» o «has».', [5]],
          ['«Ice cream», «áis crim», es helado.', [6]],
        ], 'another otro, families familias, sure seguro, yet todavía, been sido, ice cream helado.')],
    ],
    luego: {
      'By: quién lo hace': [
        ['Paso a paso: pasar al frente',
          mDib(giro, 'Mira cómo una oración **activa** se vuelve **pasiva**, caja por caja.', { k: 0, n: 0, q: 'My uncle', h: 'fixes', o: 'the radio', O: 'The radio', p: 'is fixed', b: 'by my uncle', r: '' }, [
            ['«My uncle fixes the radio»: mi tío arregla el radio.', { r: 'activa: quién primero' }],
            ['Paso 1: lo que recibe, «the radio», pasa al frente.', { k: 1, r: 'lo que recibe va primero' }],
            ['Paso 2: «is» más el participio, porque es una sola cosa.', { n: 1, r: 'is + fixed' }],
            ['Paso 3: quien actúa va al final con «by».', { n: 2, r: 'by + quien actúa' }],
            ['Con dos radios cambia a «are fixed»: se cuenta lo que va al frente.', { r: 'una: is · varias: are' }],
          ], 'Pasiva: 1) lo que recibe, 2) is o are + participio, 3) by + quien actúa.', 224),
          mira('Practica con **my aunt** y otras palabras.', [['aunt', 'boys', 'girls'], ['makes → made', 'carries → carried'], ['paint → painted'], ['bread', 'boxes', 'walls']], [
            ['«Aunt», «ant», tía; «boys», «bóis», niños; «girls», «guerls», niñas.', [0, 1, 2]],
            ['«Carry», «kéri», cargar: «he carries», y el participio «carried».', [4]],
            ['«Make», hacer, da «made»; «paint», pintar, da «painted».', [3, 5]],
            ['«Bread», pan; «boxes», cajas; «walls», «uols», paredes.', [6, 7, 8]],
            ['Fíjate en cuántas cosas pasan al frente: eso pide «is» o «are».', [6, 7]],
          ], 'aunt tía, boys niños, carry cargar, paint pintar, walls paredes; made, carried, painted.'),
          xpHaz('fichas', 'Pasa a pasiva: **Girls paint the doors.**', { slots: [{ x: 64, y: 46, w: 100 }, { x: 170, y: 46, w: 100 }, { x: 277, y: 46, w: 106 }], fichas: ['The doors', 'are painted', 'by girls.', 'is painted'], meta: ['The doors', 'are painted', 'by girls.'], alto: 90, pista: '«Doors» son puertas: son varias.' }, '«The doors are painted by girls.»')],
        ['Paso a paso: tapar a quien actúa',
          mira('Para hallar **quién actúa**, pregunta después de «by».', [['The room is painted', 'by my father.'], ['The cake is cut', 'by hand.'], ['The bikes are kept', 'by the tree.'], ['The trees are planted', 'by the neighbours.']], [
            ['«By my father», por mi papá: es una persona, quien actúa.', [1]],
            ['«By hand», a mano: dice cómo, no quién.', [3]],
            ['«By the tree», junto al árbol: dice dónde.', [5]],
            ['«By the neighbours», por los vecinos: quien actúa.', [7]],
            ['Para taparlo, toca solo el pedazo que nombra personas que actúan.', [1, 7]],
          ], 'Tapa lo que dice quién: una persona tras by. Ni cómo ni dónde.'),
          mira('Palabras de las **oraciones** de la fábrica.', [['floor', 'women'], ['closed', 'sacks'], ['hot milk', 'brought'], ['cleaned', 'door']], [
            ['«Floor», piso; «women», «uímen», mujeres.', [0, 1]],
            ['«Closed», «clóusd», cerrado; «sacks», «saks», bultos.', [2, 3]],
            ['«Hot milk», leche caliente; «brought», «brot», traído, de «bring».', [4, 5]],
            ['«Cleaned», «clind», limpiado; «door», puerta.', [6, 7]],
          ], 'floor piso, women mujeres, sacks bultos, brought traído, cleaned limpiado.'),
          toca('«The windows are washed by Carlos.» Toca quién actúa.', [2], [['The windows'], ['are washed'], ['by Carlos.']], 'Busca la persona.', '«By Carlos» dice quién lava.')],
        ['Paso a paso: seguir la fábrica',
          mira('Un proceso se cuenta **en orden**, con palabras de tiempo.', [['First,', 'the oranges are washed.'], ['Next,', 'they are cut.'], ['Then', 'the juice is poured into glasses.'], ['Finally,', 'it is served.']], [
            ['«First», primero: se lavan las naranjas.', [0, 1]],
            ['«Next», después: se cortan.', [2, 3]],
            ['«Then», luego: el jugo se vierte en vasos. «Into», dentro de.', [4, 5]],
            ['«Finally», por último: se sirve.', [6, 7]],
            ['Cada paso es una pasiva: la cosa, «is» o «are» y el participio.', [1, 3, 5, 7]],
          ], 'First, next, then y finally ordenan los pasos; cada paso dice qué se le hace a algo.'),
          margen('Ordena la receta del jugo.', ['1.º', '2.º', '3.º'], [2, 0, 1], [['The juice is served.'], ['The oranges are washed.'], ['The oranges are cut.']], 'No se puede servir lo que todavía no está cortado.', 'Se lavan, se cortan y al final se sirve.')],
      ],
      'Más difícil: ayer y mañana': [
        ['Paso a paso: escoger is, was o will be',
          mira('Dos preguntas: **¿cuándo?** y **¿cuántas cosas?**', [['today · every day', 'is · are'], ['yesterday · last month', 'was · were'], ['tomorrow · next week', 'will be']], [
            ['Hoy y todos los días: «is» (una) o «are» (varias).', [0, 1]],
            ['Ayer o el mes pasado: «was» (una) o «were» (varias).', [2, 3]],
            ['Mañana o la semana que viene: «will be», una o varias.', [4, 5]],
            ['«Last month», el mes pasado; «tomorrow», mañana.', [2, 4]],
            ['«Will» pide «be»: «will» solo no alcanza.', [5]],
          ], 'Presente: is, are. Pasado: was, were. Futuro: will be.'),
          mira('Palabras para completar **oraciones**.', [['pot', 'filled'], ['machine', 'oven'], ['painted', 'cleaned'], ['shop', 'bars']], [
            ['«Pot», «pot», olla; «filled», «fild», llenado.', [0, 1]],
            ['«Machine», máquina, y «oven», horno: ya las viste.', [2, 3]],
            ['«Painted», pintado, y «cleaned», limpiado.', [4, 5]],
            ['«Shop», tienda; «bars», barras de chocolate.', [6, 7]],
            ['«Here», aquí: «brought here», traído aquí.', []],
          ], 'pot olla, filled llenado, painted pintado, cleaned limpiado, here aquí.'),
          margen('Pon al margen la palabra que va.', ['were', 'will be', 'is'], [2, 1, 0], [['Now the soup ___ made.'], ['Tomorrow the cake ___ made.'], ['Yesterday the cakes ___ made.']], 'Mira la palabra de tiempo y cuántas cosas son.', 'Now is, tomorrow will be y yesterday were.')],
        ['Paso a paso: completar un aviso',
          mira('En un **aviso** la pasiva dice qué se hace con algo.', [['Bags are checked', 'at the door.'], ['Shoes are left', 'outside.'], ['The garden is opened', 'at nine.'], ['Lunch is served', 'to every student.']], [
            ['«Bags are checked», «bags ar chekt»: las maletas se revisan en la puerta.', [0, 1]],
            ['«Shoes are left outside»: los zapatos se dejan afuera. «Left», dejado.', [2, 3]],
            ['«Opened», «óupend», abierto: el jardín se abre a las nueve.', [4, 5]],
            ['«Served», «sérvd», servido: el almuerzo se sirve a cada estudiante.', [6, 7]],
            ['Siempre «is» o «are» más participio: una cosa pide «is» y varias, «are».', [0, 6]],
          ], 'Is o are + participio: checked, left, opened, served.'),
          mira('Algunas palabras para **avisos** de la fábrica.', [['pay', 'desk'], ['dogs', 'map'], ['night', 'room'], ['sell', 'sold']], [
            ['«Pay», pagar; «desk», «desk», mostrador.', [0, 1]],
            ['«Dogs», perros; «map», «map», mapa.', [2, 3]],
            ['«Night», «náit», noche; «this room», este salón.', [4, 5]],
            ['«Sell» es la acción de vender; «sold», lo vendido.', [6, 7]],
          ], 'pay pagar, desk mostrador, map mapa, night noche, sell vender, sold vendido.'),
          toca('«El almuerzo se **sirve** aquí.» Toca la pasiva.', [1], [['Lunch serves here.'], ['Lunch is served here.'], ['Lunch is serve here.']], 'Busca «is» más participio.', '«Lunch is served here.»')],
        ['Errores comunes',
          mira('Cuatro errores de la **pasiva**.', [['The cake is make', 'The cake is made'], ['The doors is closed', 'The doors are closed'], ['by the table', '≠ quién'], ['I am washing the car.', 'activa']], [
            ['Después de «is» va el participio: «made», no «make».', [1], { 0: 'participio' }],
            ['Varias cosas piden «are»: «The doors are closed».', [3], { 1: 'varias' }],
            ['«By the table» es junto a la mesa: no dice quién.', [4, 5], { 2: 'lugar' }],
            ['En «I am washing» yo hago la acción: es activa.', [6, 7], { 3: 'yo hago' }],
            ['Pasiva solo si algo recibe la acción: be más participio.', [1, 3]],
          ], 'Participio tras be; are con varias; by + lugar no dice quién; I am washing es activa.'),
          toca('Toca las **dos** pasivas bien escritas.', [0, 3], [['The soup was served.'], ['The soup is serve.'], ['We are serving soup.'], ['The chairs are cleaned.']], 'Busca be más participio.', '«The soup was served» y «The chairs are cleaned».')],
        ['Paso a paso: activa o pasiva',
          mira('Para saberlo, pregunta: ¿el de adelante **hace** o **le hacen**?', [['Pedro grows carrots.'], ['Carrots are grown here.'], ['We are cooking lunch.'], ['Lunch will be cooked.'], ['A girl sold the cake.'], ['The cake was sold.']], [
            ['«Pedro grows»: Pedro hace. Es activa.', [0]],
            ['«Carrots are grown»: las zanahorias reciben. Pasiva.', [1]],
            ['«We are cooking»: cocinamos, con -ing: activa.', [2]],
            ['«Lunch will be cooked»: el almuerzo recibe la acción. Pasiva.', [3]],
            ['«A girl sold»: la niña hace. «The cake was sold»: al pastel le hacen.', [4, 5]],
          ], 'Activa: quien va adelante hace. Pasiva: le hacen, con be + participio.'),
          margen('Pon al margen activa o pasiva.', ['activa', 'pasiva'], [1, 0], [['The rooms were cleaned.'], ['Marta cleans the rooms.']], 'Pregunta quién hace la acción.', 'Were cleaned es pasiva; Marta cleans, activa.')],
        ['Paso a paso: lo dice o se deduce',
          mira('Una **regla** puede dejar pistas de lo que pasó.', [['Food is not allowed in the room,'], ['so we ate in the garden.'], ['The garden was green.']], [
            ['La regla: no se permite comida en el salón.', [0]],
            ['«So», por eso: comimos en el jardín. «Ate», comimos.', [1]],
            ['Se deduce que no comieron en el salón, aunque no se diga.', [0, 1]],
            ['El color del jardín está escrito: se dice.', [2]],
            ['Qué comieron no aparece en el texto.', []],
          ], 'Junta la regla con lo que hicieron: así se deduce.'),
          toca('«Dogs are not allowed, so Rex waited outside.» ¿Qué **se deduce**?', [1], [['Rex is a big animal.'], ['Rex is a dog.'], ['Rex likes chocolate.']], '¿Por qué una regla sobre perros dejó a Rex afuera?', 'Se deduce que Rex es un perro.')],
      ],
    },
    practica: {
      'Paso a paso: pasar al frente': ['md-frente'],
      'Paso a paso: tapar a quien actúa': ['md-tapa'],
      'Paso a paso: seguir la fábrica': ['md-fabrica'],
      'Paso a paso: escoger is, was o will be': ['llena-hueco'],
      'Paso a paso: completar un aviso': ['md-aviso'],
      'Paso a paso: activa o pasiva': ['genero-o-cita'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: 'Ya pasas oraciones a la pasiva, sigues procesos y sabes quién actúa y cuándo pasa.',
  });
}
;
//#archivo js/explora-sim-icf-sc.js
// Preicfes · Sociales y Ciudadanas: modelos manipulables dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Tres clases de ilustración para el componente: el modelo que se mueve (mercado), la línea de tiempo que se arma por causas
// y la fuente que se desarma en su argumento. Va después de las lecciones detalladas (explora-det-icf-sc-*.js).

// ------------------------------------------------------------------------------------------ Economía: oferta y demanda
xpSuma('icf-sc-economia-1', {
  'Oferta y demanda': [
    simHaz('mercado', 'La libra de fresa está a 9 mil pesos y sobra en los puestos. Mueve el **precio** hasta que no sobre ni falte.',
      { v: { p: 9, dem: 0, ofe: 0 }, mueve: ['p'], hasta: c => c.dif === 0, sol: { p: 6 } },
      'El precio de equilibrio es aquel donde lo que se ofrece iguala lo que se pide.'),
    simHaz('mercado', 'Llega una cosecha enorme. Sube la **cosecha** al máximo y busca el **precio** donde otra vez no sobra ni falta.',
      { v: { p: 6, dem: 0, ofe: 0 }, mueve: ['ofe', 'p'], hasta: (c, v) => v.ofe === 2 && c.dif === 0, sol: { ofe: 2, p: 4 },
        predice: { q: 'Hay mucha más fresa y las mismas ganas de comprarla. El precio de equilibrio…', ops: ['baja', 'sube', 'queda igual'], bien: 0,
          porque: 'Con más producto y la misma demanda, sobra: solo se vende todo a menor precio.' } },
      'Cuando la oferta crece y la demanda no, el precio de equilibrio baja y se vende más.'),
  ],
  'Más difícil: dos cambios a la vez': [
    simHaz('mercado', 'Mejora la cosecha y la fresa se pone de moda. Sube al máximo la **cosecha** y las **ganas**, y busca el equilibrio.',
      { v: { p: 9, dem: 0, ofe: 0 }, hasta: (c, v) => v.ofe === 2 && v.dem === 2 && c.dif === 0, sol: { ofe: 2, dem: 2, p: 6 },
        predice: { q: 'Suben a la vez la oferta y la demanda. Lo único seguro es que sube…', ops: ['la cantidad que se vende', 'el precio', 'nada: todo queda igual'], bien: 0,
          porque: 'La cosecha empuja el precio abajo y la moda arriba; las dos hacen vender más.' } },
      'Con dos cambios a la vez, mira hacia dónde empuja cada uno: pueden sumarse o anularse.'),
  ],
});

// ------------------------------------------------------------------------------- Historia: la independencia en una línea
xpSuma('icf-sc-historia-1', {
  'Más difícil: razones de afuera y de adentro': [
    xpLinea('Arma la cadena en la línea: el malestar que venía **de fondo**, el **detonante**, la respuesta criolla y la batalla que la decidió.',
      { hitos: [[1781, 'Comuneros'], [1808, 'Rey preso'], [1810, 'Juntas'], [1819, 'Boyacá']],
        pista: 'Primero la protesta comunera por los impuestos; luego España queda sin rey; después, las juntas.' },
      'El malestar venía de lejos; el rey preso en 1808 fue el detonante de las juntas de 1810.'),
  ],
});

// ---------------------------------------------------------------------------------- Fuentes: qué sostiene un discurso
xpSuma('icf-sc-fuentes-3', {
  'Más difícil: qué sostiene un discurso': [
    xpHaz('mapa', 'Un concejal habla en la plaza. Arma el **esqueleto** de su discurso: qué pide y con qué lo sostiene.', { oraciones: [
      { t: 'Vecinos, hoy cumplimos cien años como municipio.', nota: 'Es el saludo y la ocasión: ambienta el discurso, pero no pide ni sostiene nada.' },
      { t: 'Este municipio debe arreglar la vía al río antes que la plaza.', rol: 'tesis' },
      { t: 'Por esa vía sale toda la cosecha.', rol: 'razon' },
      { t: 'Cada invierno deja incomunicadas a tres veredas.', rol: 'razon' },
      { t: 'Dirán que la plaza es la cara del pueblo.', rol: 'objecion' },
      { t: 'Pero una cara bonita no llena los camiones.', rol: 'respuesta' },
    ] }, 'En un discurso, separa lo que emociona de lo que sostiene: la petición, sus razones y a quién contesta.'),
  ],
});
;
//#archivo js/explora-sim-icf-lc.js
// Preicfes · Lectura Crítica: el mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). El texto sigue siendo la
// escena, y ahora se le arma el esqueleto: tesis, razones, contraargumento y respuesta. Las oraciones que no entran (el tema,
// un recuerdo, un adorno) son las trampas de siempre y dicen por qué no sostienen nada.
// Va después de las lecciones detalladas (explora-det-icf-lc-*.js).
xpSuma('icf-lc-argumento-1', {
  'El otro lado': [
    xpHaz('mapa', 'Arma el **mapa** de este texto: qué defiende, con qué razones, qué le objetan y qué responde.', { oraciones: [
      { t: 'Muchos colegios prohíben el celular en clase.', nota: 'Eso dice de qué se habla: es el tema. Todavía no defiende nada.' },
      { t: 'El celular debería poder usarse en algunas clases.', rol: 'tesis' },
      { t: 'Con él se consulta un dato en segundos.', rol: 'razon' },
      { t: 'Además, casi todos los trabajos de hoy lo exigen.', rol: 'razon' },
      { t: 'Es cierto que distrae.', rol: 'objecion' },
      { t: 'Pero el profesor puede fijar los momentos de uso.', rol: 'respuesta' },
    ] }, 'Un argumento completo: tesis, razones que responden «¿por qué?», lo que diría el otro y su respuesta.'),
  ],
  'Más difícil: la tesis que llega al final': [
    xpHaz('mapa', 'Aquí la tesis **no** va de primera. Arma el mapa: busca la oración que todas las demás sostienen.', { oraciones: [
      { t: 'Mi abuela recuerda el barrio lleno de guayabos.', nota: 'Es un recuerdo que ambienta: no responde por qué hace falta la sombra.' },
      { t: 'A mediodía el cemento del parque quema y nadie sale.', rol: 'razon' },
      { t: 'Los niños terminan jugando en la calle, entre los carros.', rol: 'razon' },
      { t: 'Algunos dirán que sembrar árboles cuesta mucho.', rol: 'objecion' },
      { t: 'Pero más cuesta un parque que nadie puede usar.', rol: 'respuesta' },
      { t: 'Por eso el parque nuevo debe tener sombra antes que otra cancha.', rol: 'tesis' },
    ] }, 'La tesis no se reconoce por su lugar sino por su papel: es lo que las demás oraciones sostienen.'),
  ],
});

xpSuma('icf-lc-argumento-2', {
  'Más firme o más débil': [
    xpHaz('mapa', 'Antes de pesar un argumento hay que verlo armado. Pon cada oración en su casilla.', { oraciones: [
      { t: 'La ciclovía de los domingos debería extenderse al sábado.', rol: 'tesis' },
      { t: 'El domingo pasado la usaron doce mil personas.', rol: 'razon' },
      { t: 'A mí me encanta montar en bicicleta.', nota: 'Es un gusto de quien escribe: no le da a nadie más un motivo para aceptar la tesis.' },
      { t: 'Quienes la usan visitan menos al médico, según el hospital.', rol: 'razon' },
      { t: 'Los comerciantes temen perder clientes.', rol: 'objecion' },
    ] }, 'Un gusto personal no es una razón: una razón tiene que servirle también a quien no piensa igual.'),
  ],
});
;
//#archivo js/explora-sim-icf-en.js
// Preicfes · Inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): la conversación que se arma y
// el aviso que se cuelga en su lugar. Cada respuesta que suena parecida y no contesta dice por qué: son las trampas del examen
// (repetir una palabra, cambiar el auxiliar, contestar otra pregunta). Va después de las lecciones detalladas.
const enCharla = (texto, lugar, quien, turnos, fichas, idea) => xpHaz('charla', texto, { escena: lugar[2], lugar: { en: lugar[0], es: lugar[1] }, quien, turnos, fichas }, idea);
const enDice = (de, t, es) => ({ de, t, es });
const enHueco = (de, hueco) => ({ de, hueco });
// Pistas de los pasos de una lección, en su orden: salen cuando se falla por segunda vez.
const enPistas = t => { for (const [id, l] of Object.entries(t)) EXPLORA[id].pasos.filter(p => p.tipo === 'charla' || p.tipo === 'letrero').forEach((p, k) => { p.pista = l[k]; }); };

// ------------------------------------------------------------------------------------------- Conversaciones: preguntar
xpSuma('icf-en-dialogos-1', {
  'La palabra que pregunta': [
    enCharla('Clara pregunta en el paradero. Pon la **respuesta** que trae el dato que pide cada pregunta.', ['At the bus stop', 'en el paradero', 'paradero'], ['Clara', 'Driver'], [
      enDice(0, 'Excuse me, where does this bus go?', 'Disculpe, ¿adónde va este bus?'), enHueco(1, 0),
      enDice(0, 'And how long does it take?', '¿Y cuánto se demora?'), enHueco(1, 1),
      enDice(0, 'Great, thank you!', '¡Qué bien, gracias!'),
    ], [
      { t: 'About twenty minutes.', es: 'Unos veinte minutos.', ok: 1 },
      { t: 'To the city centre.', es: 'Al centro de la ciudad.', ok: 0 },
      { t: 'Yes, it does.', es: 'Sí, lo hace.', nota: '«Where» y «How long» piden un dato. «Yes, it does» solo contesta una pregunta de sí o no.' },
      { t: 'At seven o’clock.', es: 'A las siete en punto.', nota: 'Eso es una hora: contestaría «What time…?», no «Where» ni «How long».' },
    ], '«Where» pide un lugar y «How long» una duración: la primera palabra dice qué dato esperar.'),
  ],
  'El auxiliar se repite': [
    enCharla('Dos compañeros se conocen. Pon la **respuesta corta** que usa el mismo verbo pequeño de la pregunta.', ['At school', 'en el colegio', 'colegio'], ['Luis', 'Emma'], [
      enDice(0, 'Hi! Do you live near here?', '¡Hola! ¿Vives cerca de aquí?'), enHueco(1, 0),
      enDice(0, 'Is your house far from school?', '¿Tu casa queda lejos del colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I am.', es: 'Sí, lo soy.', nota: 'La pregunta empieza con «Do», así que la respuesta corta lleva «do», no «am».' },
      { t: 'No, it isn’t.', es: 'No, no queda.', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, vivo.', ok: 0 },
      { t: 'No, it doesn’t.', es: 'No, no lo hace.', nota: 'La pregunta empieza con «Is»: la respuesta corta lleva «isn’t», no «doesn’t».' },
    ], 'La respuesta corta repite el auxiliar de la pregunta: «Do you…?» → «I do»; «Is it…?» → «it isn’t».'),
  ],
  'La trampa de la palabra repetida': [
    enCharla('En la tienda preguntan por un precio. Cuidado: una respuesta **repite una palabra** y no contesta.', ['In a shop', 'en una tienda', 'tienda'], ['Customer', 'Seller'], [
      enDice(0, 'How much is this umbrella?', '¿Cuánto cuesta esta sombrilla?'), enHueco(1, 0),
      enDice(0, 'OK, I’ll take it.', 'Bueno, la llevo.'),
    ], [
      { t: 'It’s a big umbrella.', es: 'Es una sombrilla grande.', nota: 'Repite «umbrella», pero no dice el precio. «How much» pide cuánto cuesta.' },
      { t: 'It’s ten dollars.', es: 'Cuesta diez dólares.', ok: 0 },
      { t: 'Yes, it’s mine.', es: 'Sí, es mía.', nota: 'Dice de quién es la sombrilla. Nadie preguntó eso: preguntaron el precio.' },
    ], 'Repetir una palabra de la pregunta no es responderla: mira qué dato pide.'),
  ],
});

// ----------------------------------------------------------------------------------------------- Conversaciones: cortesía
xpSuma('icf-en-dialogos-2', {
  'Pedir y ofrecer': [
    enCharla('Una vendedora ofrece ayuda. Pon lo que diría un cliente **amable** en cada momento.', ['In a clothes shop', 'en una tienda de ropa', 'ropa'], ['Assistant', 'Customer'], [
      enDice(0, 'Good morning. Can I help you?', 'Buenos días. ¿Le puedo ayudar?'), enHueco(1, 0),
      enDice(0, 'Would you like to try this one on?', '¿Le gustaría medirse esta?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I can.', es: 'Sí, yo puedo.', nota: '«Can I help you?» ofrece ayuda. No pregunta qué sabes hacer: se acepta o se rechaza.' },
      { t: 'Yes, I’d love to.', es: 'Sí, me encantaría.', ok: 1 },
      { t: 'Yes, please. I’m looking for a jacket.', es: 'Sí, por favor. Busco una chaqueta.', ok: 0 },
      { t: 'Yes, I like.', es: '(mal dicho)', nota: '«Would you like to…?» invita a hacer algo: se contesta «I’d love to», no «I like».' },
    ], 'Una oferta se acepta con «Yes, please» o «I’d love to», y se rechaza con «No, thanks».'),
  ],
  'Quejas, gracias y disculpas': [
    enCharla('Alguien se disculpa y alguien agradece. Pon la **respuesta de cortesía** que corresponde a cada una.', ['At a café', 'en una cafetería', 'cafe'], ['Waiter', 'Sara'], [
      enDice(0, 'I’m so sorry, your coffee is late.', 'Qué pena, su café se demoró.'), enHueco(1, 0),
      enDice(0, 'Here you are. Thank you for waiting.', 'Aquí tiene. Gracias por esperar.'), enHueco(1, 1),
    ], [
      { t: 'You’re welcome.', es: 'Con gusto.', ok: 1 },
      { t: 'Me too.', es: 'Yo también.', nota: '«Me too» es para decir que a ti te pasa lo mismo. Aquí alguien se disculpa o da las gracias.' },
      { t: 'Don’t worry about it.', es: 'No se preocupe.', ok: 0 },
    ], 'A una disculpa: «Don’t worry about it». A un «thank you»: «You’re welcome».'),
  ],
});

// --------------------------------------------------------------------------------------------- Conversaciones: reaccionar
xpSuma('icf-en-dialogos-3', {
  'Cómo se siente': [
    enCharla('Un amigo te cuenta una noticia buena y una mala. Pon la **reacción** que le corresponde a cada una.', ['After class', 'después de clase', 'colegio'], ['Tom', 'You'], [
      enDice(0, 'Guess what! I passed my driving test.', '¡Adivina! Pasé el examen de conducción.'), enHueco(1, 0),
      enDice(0, 'But my grandmother is in hospital.', 'Pero mi abuela está en el hospital.'), enHueco(1, 1),
    ], [
      { t: 'I’m sorry to hear that.', es: 'Lamento oír eso.', ok: 1 },
      { t: 'You’re welcome.', es: 'Con gusto.', nota: '«You’re welcome» solo responde a «thank you». Aquí nadie dio las gracias.' },
      { t: 'Well done!', es: '¡Bien hecho!', ok: 0 },
      { t: 'Never mind.', es: 'No importa.', nota: '«Never mind» le quita importancia a algo. Ante una noticia triste suena frío.' },
    ], 'La reacción sigue a la noticia: «Well done!» para lo bueno, «I’m sorry to hear that» para lo malo.'),
  ],
  'Planes y promesas': [
    enCharla('Están armando un plan para el sábado. Pon la respuesta que **acepta** y la que **cambia** el plan.', ['On the phone', 'por teléfono', 'casa'], ['Nina', 'Paul'], [
      enDice(0, 'Shall we go to the lake on Saturday?', '¿Vamos al lago el sábado?'), enHueco(1, 0),
      enDice(0, 'Let’s meet at six in the morning.', 'Encontrémonos a las seis de la mañana.'), enHueco(1, 1),
    ], [
      { t: 'That’s too early. How about eight?', es: 'Es muy temprano. ¿Qué tal a las ocho?', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, lo hago.', nota: '«Shall we…?» propone un plan. No es una pregunta con «do»: se contesta «Good idea» o «I’d rather not».' },
      { t: 'Good idea!', es: '¡Buena idea!', ok: 0 },
    ], 'A una propuesta («Shall we…?», «Let’s…») se responde aceptando, rechazando o proponiendo otra cosa.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Avisos en su lugar
xpSuma('icf-en-avisos-1', {
  '¿Dónde está el aviso?': [
    xpHaz('letrero', 'Cuelga cada **aviso** en el lugar donde lo verías. Busca la palabra que delata el lugar.', { lugares: ['library', 'pool', 'restaurant'], avisos: [
      { t: 'No diving in the shallow end', es: 'Prohibido lanzarse en la parte baja', ok: 1, clave: 'diving', nota: '«Diving» es lanzarse al agua: eso solo pasa en una piscina.' },
      { t: 'Please wait here to be seated', es: 'Espere aquí a que le den mesa', ok: 2, clave: 'seated', nota: 'Que te sienten en una mesa («be seated») pasa en un restaurante.' },
      { t: 'Return books by Friday', es: 'Devuelva los libros antes del viernes', ok: 0, clave: 'books', nota: 'Devolver libros («return books») delata una biblioteca.' },
    ] }, 'Un aviso casi nunca dice dónde está: lo delata una palabra que solo cabe en ese lugar.'),
  ],
  'Más difícil: el lugar que comparte una palabra': [
    xpHaz('letrero', 'Los tres avisos hablan de **fish**. Cuélgalos donde se verían: la palabra repetida no ayuda, busca la otra.', { lugares: ['market', 'aquarium', 'restaurant'], avisos: [
      { t: 'Please do not feed the fish', es: 'Por favor no alimente a los peces', ok: 1, clave: 'feed', nota: 'Solo se alimenta («feed») a peces vivos: están en un acuario.' },
      { t: 'Fish of the day: ask your waiter', es: 'Pescado del día: pregunte al mesero', ok: 2, clave: 'waiter', nota: 'El mesero («waiter») atiende en un restaurante.' },
      { t: 'Fresh fish: two kilos for the price of one', es: 'Pescado fresco: dos kilos por el precio de uno', ok: 0, clave: 'kilos', nota: 'Se vende por kilos y con oferta: es un puesto de la plaza de mercado.' },
    ] }, 'Si varios lugares comparten una palabra, esa no decide: decide la que solo cabe en uno.'),
  ],
});

enPistas({
  'icf-en-dialogos-1': ['Mira la primera palabra de cada pregunta: una pide un lugar y la otra, cuánto tiempo.',
    'Fíjate con qué verbo pequeño empieza cada pregunta: ese mismo va en la respuesta.',
    'La pregunta empieza con «How much»: busca la respuesta que trae una cantidad de dinero.'],
  'icf-en-dialogos-2': ['Primero te ofrecen ayuda y luego te invitan a medirte algo: acepta las dos con cortesía.',
    'Una frase le quita importancia a la demora; la otra contesta a las gracias.'],
  'icf-en-dialogos-3': ['Una noticia es alegre y la otra triste: cada una pide un tono distinto.', 'Primero dile que sí al plan; después, pídele cambiar la hora.'],
  'icf-en-avisos-1': ['Busca en cada aviso la cosa o la acción que solo existe en uno de los tres lugares.', 'No mires «fish»: mira qué se hace con el pescado en cada aviso.'],
});
;
//#archivo js/explora-sim-icf-en-2.js
// Preicfes · Inglés en situación, mundos de base (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): una
// conversación ilustrada por lección, en el lugar donde esas palabras se usan. Va después de explora-sim-icf-en.js.

// ------------------------------------------------------------------------------------------------ Primeros pasos: to be
xpSuma('icf-en-base-1', {
  'Preguntar y contestar': [
    enCharla('Primer día de clase. Pon la respuesta que usa bien **am**, **is** o **are**.', ['At school', 'en el colegio', 'colegio'], ['Teacher', 'Student'], [
      enDice(0, 'Hello! Are you a new student?', '¡Hola! ¿Eres un estudiante nuevo?'), enHueco(1, 0),
      enDice(0, 'Is your sister at this school too?', '¿Tu hermana también está en este colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I is.', es: '(mal dicho)', nota: 'Con «I» siempre va «am»: «Yes, I am». «Is» es para he, she o it.' },
      { t: 'No, she isn’t.', es: 'No, ella no.', ok: 1 },
      { t: 'Yes, I am.', es: 'Sí, lo soy.', ok: 0 },
      { t: 'No, you aren’t.', es: 'No, tú no.', nota: 'Preguntan por «your sister» (ella): la respuesta habla de «she», no de «you».' },
    ], 'La respuesta cambia la persona: «Are you…?» → «I am»; «Is your sister…?» → «she is».'),
  ],
});

// ----------------------------------------------------------------------------------------------- Everyday words: tienda
xpSuma('icf-en-palabras-1', {
  'En la tienda: precios': [
    enCharla('Vas por fruta. Pon lo que dice la **vendedora** en cada momento.', ['At the market', 'en la plaza', 'mercado'], ['You', 'Seller'], [
      enDice(0, 'Good morning. How much are the apples?', 'Buenos días. ¿A cómo las manzanas?'), enHueco(1, 0),
      enDice(0, 'Can I have six, please?', '¿Me da seis, por favor?'), enHueco(1, 1),
    ], [
      { t: 'Here you are.', es: 'Aquí tiene.', ok: 1 },
      { t: 'They are red.', es: 'Son rojas.', nota: 'Dice el color. «How much» pregunta el precio, no cómo son.' },
      { t: 'They’re two dollars a kilo.', es: 'A dos dólares el kilo.', ok: 0 },
      { t: 'There are six.', es: 'Hay seis.', nota: '«How much are…?» pide un precio; «There are six» dice cuántas hay.' },
    ], '«How much…?» pide el precio; al entregar algo se dice «Here you are».'),
  ],
});

// ------------------------------------------------------------------------------------------------ Everyday words: salud
xpSuma('icf-en-palabras-2', {
  'Me duele': [
    enCharla('Estás en el consultorio. Pon lo que le contestas a la **doctora**.', ['At the doctor’s', 'en el consultorio', 'medico'], ['Doctor', 'You'], [
      enDice(0, 'Good afternoon. What’s the matter?', 'Buenas tardes. ¿Qué te pasa?'), enHueco(1, 0),
      enDice(0, 'How long have you had it?', '¿Hace cuánto lo tienes?'), enHueco(1, 1),
      enDice(0, 'Take this and drink a lot of water.', 'Toma esto y bebe mucha agua.'),
    ], [
      { t: 'Since yesterday.', es: 'Desde ayer.', ok: 1 },
      { t: 'I’m a student.', es: 'Soy estudiante.', nota: '«What’s the matter?» pregunta qué te duele o qué te pasa, no a qué te dedicas.' },
      { t: 'My head hurts.', es: 'Me duele la cabeza.', ok: 0 },
      { t: 'It’s long.', es: 'Es largo.', nota: '«How long» aquí pregunta por tiempo: desde cuándo. No pide una medida.' },
    ], '«What’s the matter?» pregunta qué te pasa; «How long…?» pide desde cuándo.'),
  ],
});

// ------------------------------------------------------------------------------------------- Everyday words: en la calle
xpSuma('icf-en-palabras-4', {
  'Cómo llegar': [
    enCharla('Un turista está perdido. Pon lo que le **contestas** en cada momento.', ['In the street', 'en la calle', 'calle'], ['Tourist', 'You'], [
      enDice(0, 'Excuse me, where is the bank?', 'Disculpe, ¿dónde queda el banco?'), enHueco(1, 0),
      enDice(0, 'Is it far?', '¿Queda lejos?'), enHueco(1, 1),
      enDice(0, 'Thanks a lot!', '¡Muchas gracias!'),
    ], [
      { t: 'No, it’s five minutes on foot.', es: 'No, queda a cinco minutos a pie.', ok: 1 },
      { t: 'It opens at nine.', es: 'Abre a las nueve.', nota: 'Dice a qué hora abre. Preguntaron dónde queda y si está lejos.' },
      { t: 'Go straight and turn left.', es: 'Siga derecho y voltee a la izquierda.', ok: 0 },
    ], 'A «Where is…?» se contesta con el camino; a «Is it far?», con la distancia o el tiempo.'),
  ],
});

// -------------------------------------------------------------------------------------------- El verbo: todos los días
xpSuma('icf-en-verbos-1', {
  'Do y does': [
    enCharla('Hablan de la rutina. Pon la respuesta con **do** o **does** según de quién se hable.', ['At home', 'en la casa', 'casa'], ['Ana', 'Ben'], [
      enDice(0, 'Do you get up early?', '¿Te levantas temprano?'), enHueco(1, 0),
      enDice(0, 'Does your brother walk to school?', '¿Tu hermano va a pie al colegio?'), enHueco(1, 1),
    ], [
      { t: 'No, he doesn’t. He takes the bus.', es: 'No. Él coge el bus.', ok: 1 },
      { t: 'Yes, I does.', es: '(mal dicho)', nota: '«Does» es solo para he, she o it. Con «I» se dice «Yes, I do».' },
      { t: 'Yes, I do. At six.', es: 'Sí. A las seis.', ok: 0 },
      { t: 'No, he don’t.', es: '(mal dicho)', nota: 'Con «he» el auxiliar es «does»: «he doesn’t», no «he don’t».' },
    ], '«Do» va con I, you, we, they; «does», con he, she, it. La respuesta corta usa el mismo.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Advice, rules and if
xpSuma('icf-en-modales-1', {
  'Should: un consejo': [
    enCharla('En el club, un amigo pide un consejo y pregunta por una regla. Pon **should** y **have to** donde van.', ['At the sports club', 'en el club deportivo', 'club'], ['Leo', 'Coach'], [
      enDice(0, 'My legs hurt after every game.', 'Me duelen las piernas después de cada partido.'), enHueco(1, 0),
      enDice(0, 'Do I have to wear a cap in the pool?', '¿Tengo que usar gorro en la piscina?'), enHueco(1, 1),
    ], [
      { t: 'Yes, you do. It’s a club rule.', es: 'Sí. Es una regla del club.', ok: 1 },
      { t: 'You should drink water.', es: 'Deberías tomar agua.', nota: 'Es un buen consejo, pero no contesta: preguntaron por una regla, y esa se responde con «have to».' },
      { t: 'You should stretch before you play.', es: 'Deberías estirar antes de jugar.', ok: 0 },
    ], '«Should» aconseja (puedes no hacerlo); «have to» obliga (es la regla).'),
  ],
});

enPistas({
  'icf-en-base-1': ['Mira de quién habla cada pregunta: de ti («you») o de tu hermana («she»).'],
  'icf-en-palabras-1': ['La primera pregunta pide un precio; en la segunda te piden que entregues algo.'],
  'icf-en-palabras-2': ['Primero cuenta qué te duele; después, desde cuándo.'],
  'icf-en-palabras-4': ['Primero el camino para llegar; después, qué tan lejos queda.'],
  'icf-en-verbos-1': ['Una pregunta habla de ti («you») y la otra de tu hermano («he»): cambia el auxiliar.'],
  'icf-en-modales-1': ['El dolor de piernas pide un consejo; el gorro de la piscina es una regla del club.'],
});
;
//#archivo js/explora-sim-icf-cn-2.js
// Preicfes · Ciencias Naturales: segunda tanda de simulaciones dentro de la explicación (spec
// 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-sim-icf-cn.js.

// ------------------------------------------------------------------------------------------------ Calor: mezclar agua
xpSuma('icf-cn-energia-2', {
  'Más difícil: mezclar cantidades distintas': [
    simHaz('mezcla', 'Hay agua a 80 °C y a 20 °C. Cambia los **vasos** de cada una hasta que la mezcla quede a **35 °C**.',
      { v: { a: 2, b: 2 }, hasta: c => simCasi(c.T, 35), sol: { a: 1, b: 3 },
        predice: { q: 'Un vaso a 80 °C y tres a 20 °C. La mezcla queda…', ops: ['en 50 °C', 'más cerca de 20 °C', 'más cerca de 80 °C'], bien: 1,
          porque: 'Hay tres veces más agua fría: su temperatura pesa tres veces más en la mezcla.' } },
      'La temperatura final no es el promedio simple: pesa más la que tiene más cantidad.'),
  ],
});

// --------------------------------------------------------------------------------------------------- Célula: ósmosis
xpSuma('icf-cn-celula-1', {
  'El agua busca lo salado': [
    simHaz('osmosis', 'La célula está en agua casi sin sal y se hincha. Sube la **sal de afuera** hasta que ni entre ni salga agua de más.',
      { v: { fuera: 1 }, hasta: c => c.neto === 0, sol: { fuera: 5 } },
      'El agua pasa hacia el lado más salado hasta que los dos lados quedan iguales.'),
    simHaz('osmosis', 'Ahora pásala a agua de mar: sube la **sal de afuera** hasta 10 y mira qué le pasa.',
      { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 10, sol: { fuera: 10 },
        predice: { q: 'En agua mucho más salada que ella, la célula…', ops: ['se hincha', 'se arruga', 'queda igual'], bien: 1,
          porque: 'El agua sale hacia donde hay más sal, y la célula pierde volumen.' } },
      'En un medio más salado la célula pierde agua; en uno menos salado, la gana.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Luz: rebotar y doblarse
xpSuma('icf-cn-ondas-2', {
  Rebotar: [
    simHaz('rayo', 'El rayo llega a 70° de la normal. Cambia el **ángulo con que llega** hasta que rebote a **40°**.',
      { v: { i: 70, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La luz rebota con el mismo ángulo con que llega, medido desde la normal.'),
  ],
  Doblarse: [
    simHaz('rayo', 'Abajo hay aire y la luz sigue derecho. Cambia el **material de abajo** por el que más la frena.',
      { v: { i: 40, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 },
        predice: { q: 'Al pasar del aire a un material que la frena, el rayo…', ops: ['se aleja de la normal', 'se acerca a la normal', 'sigue derecho'], bien: 1,
          porque: 'El lado del rayo que entra primero se frena antes, y el rayo gira hacia la normal.' } },
      'Al entrar a un medio donde viaja más lento, la luz se acerca a la normal; al salir, se aleja.'),
  ],
});

// ------------------------------------------------------------------------------------------------------- El átomo
xpSuma('icf-cn-atomo-1', {
  'Tres partículas': [
    simHaz('atomo', 'Empiezas con hidrógeno. Arma un átomo de **carbono** neutro con masa **14**.',
      { v: { p: 1, n: 0, e: 1 }, hasta: c => c.sim === 'C' && c.masa === 14 && c.carga === 0, sol: { p: 6, n: 8, e: 6 } },
      'Protones: qué elemento es. Protones más neutrones: su masa. Electrones iguales a protones: neutro.'),
  ],
  'Isótopos e iones': [
    simHaz('atomo', 'Este es oxígeno neutro. Conviértelo en un **ion de carga 2−** sin que deje de ser oxígeno.',
      { v: { p: 8, n: 8, e: 8 }, hasta: (c, v) => v.p === 8 && c.carga === -2, sol: { e: 10 },
        predice: { q: 'Para volverlo un ion sin cambiar de elemento hay que mover…', ops: ['los protones', 'los neutrones', 'los electrones'], bien: 2,
          porque: 'Los protones definen el elemento; la carga cambia al ganar o perder electrones.' } },
      'Un ion cambia sus electrones; un isótopo, sus neutrones. Si cambian los protones, es otro elemento.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Disoluciones: diluir
xpSuma('icf-cn-gases-2', {
  Diluir: [
    simHaz('diluye', 'Hay 40 g de soluto en 2 L. Agrega agua: sube el **volumen** hasta que la concentración baje a la **mitad**.',
      { v: { g: 40, V: 2 }, mueve: ['V'], hasta: c => simCasi(c.conc, 10), sol: { V: 4 },
        predice: { q: 'Al agregar agua, los gramos de soluto que hay en el vaso…', ops: ['bajan a la mitad', 'no cambian', 'suben'], bien: 1,
          porque: 'Solo se agregó agua: el mismo soluto queda repartido en más volumen.' } },
      'Diluir no quita soluto: lo reparte en más volumen. El doble de volumen da la mitad de concentración.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc-2.js
// Preicfes · Sociales y Ciudadanas: segunda tanda (spec 2026-12-01-preicfes-mejoras-aprendizaje): inflación y tres líneas de
// tiempo que se arman por causas. Va después de explora-sim-icf-sc.js.

// ------------------------------------------------------------------------------------------------ Economía: inflación
xpSuma('icf-sc-economia-2', {
  Inflación: [
    simHaz('precios', 'Los precios subieron 10 %. Sube el **salario** hasta que alcance para las mismas 10 canastas.',
      { v: { s: 0, i: 10 }, mueve: ['s'], hasta: c => c.alcanza === 10, sol: { s: 10 } },
      'Si el salario sube lo mismo que los precios, se compra lo mismo: el salario real no cambió.'),
    simHaz('precios', 'Este año los precios subieron 15 %. Sube el **salario** solo 5 % y mira cuántas canastas alcanzas.',
      { v: { s: 0, i: 15 }, mueve: ['s'], hasta: (c, v) => v.s === 5, sol: { s: 5 },
        predice: { q: 'El salario sube 5 % y los precios 15 %. Con ese salario se compra…', ops: ['más que antes', 'lo mismo', 'menos que antes'], bien: 2,
          porque: 'Hay más plata en el bolsillo, pero cada cosa subió más: el salario real bajó.' } },
      'Un aumento de salario menor que la inflación es, en la práctica, una pérdida de poder de compra.'),
  ],
});

// ---------------------------------------------------------------------------------------- Historia: el siglo XIX
xpSuma('icf-sc-historia-2', {
  'Más difícil: guerras civiles y un país que se parte': [
    xpLinea('Arma la línea: del país de **estados casi sueltos** al país que **pierde un pedazo**.',
      { hitos: [[1863, 'Federalismo'], [1886, 'Centralismo'], [1899, 'Mil Días'], [1903, 'Sin Panamá']],
        pista: 'Primero los estados con mucho poder; luego el poder vuelve al centro; después la guerra y la separación.' },
      'El péndulo entre federalismo y centralismo terminó en guerra, y la guerra dejó al país sin Panamá.'),
  ],
});

// ----------------------------------------------------------------------------------------- Historia: el siglo XX
xpSuma('icf-sc-historia-3', {
  'Un pacto con puerta cerrada': [
    xpLinea('Arma la línea del siglo XX: de la **huelga reprimida** al pacto de dos partidos y a la **nueva Constitución**.',
      { hitos: [[1928, 'Bananeras'], [1948, '9 de abril'], [1958, 'Frente Nacional'], [1991, 'Constitución']],
        pista: 'Primero la huelga; veinte años después, el asesinato de un líder; luego el pacto, y al final la apertura.' },
      'La violencia llevó al pacto de dos partidos, y la exclusión de ese pacto, a pedir una Constitución más abierta.'),
  ],
});

// -------------------------------------------------------------------------------------- El mundo: de una guerra a otra
xpSuma('icf-sc-mundo-2', {
  'De una guerra a otra': [
    xpLinea('Arma la cadena que va de una guerra mundial a la otra: la paz que **humilla** y la **crisis** van en medio.',
      { hitos: [[1914, 'Gran Guerra'], [1919, 'Versalles'], [1929, 'Crisis del 29'], [1939, 'Segunda Guerra']],
        pista: 'La guerra termina con un tratado; diez años después llega la crisis; con ella crecen los extremismos.' },
      'Una paz que castiga y una crisis económica prepararon el terreno de la Segunda Guerra.'),
  ],
});
