// Generado por tools/empaquetar.js: no editar a mano.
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
//#archivo js/explora-sim-icf-cn.js
// Preicfes · Ciencias Naturales: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Cada idea que antes solo se leía ahora se prueba: se mueve una variable y se ve el efecto. Va después de las lecciones
// detalladas (explora-det-icf-cn-*.js): xpSuma añade la práctica al final del capítulo que explica esa idea.

// ---------------------------------------------------------------------------------------------- Electricidad: circuitos
xpSuma('icf-cn-electrico-1', {
  Ohm: [
    simHaz('circuito', 'La pila es de 6 V. Mueve la **resistencia** hasta que por el bombillo pasen exactamente **3 A**.',
      { v: { V: 6, R: 6 }, mueve: ['R'], hasta: c => simCasi(c.I, 3), sol: { R: 2 } },
      'Con el mismo voltaje, menos resistencia deja pasar más corriente.'),
    simHaz('circuito', 'La resistencia se queda en 4 Ω. Sube el **voltaje** de 4 V a 12 V y mira la corriente.',
      { v: { V: 4, R: 4 }, mueve: ['V'], hasta: (c, v) => v.V === 12, sol: { V: 12 },
        predice: { q: 'Si el voltaje se triplica, la corriente…', ops: ['se triplica', 'no cambia', 'baja a la tercera parte'], bien: 0,
          porque: 'Con la misma resistencia, la corriente crece en la misma proporción que el voltaje.' } },
      'Con la resistencia fija, corriente y voltaje son directamente proporcionales.'),
  ],
  Potencia: [
    simHaz('circuito', 'La resistencia es de 3 Ω. Busca el **voltaje** con que el bombillo gasta **12 W**.',
      { v: { V: 3, R: 3 }, mueve: ['V'], hasta: c => simCasi(c.P, 12), sol: { V: 6 } },
      'Potencia es voltaje por corriente: al doblar el voltaje, la potencia se multiplica por cuatro.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Ondas: medir una onda
xpSuma('icf-cn-ondas-1', {
  'Medir una onda': [
    simHaz('onda', 'Arma una onda con **4 m** de longitud de onda y **3 cuadros** de amplitud.',
      { v: { f: 1, A: 1 }, hasta: (c, v) => simCasi(c.lam, 4) && v.A === 3, sol: { f: 2, A: 3 } },
      'La longitud de onda va de cresta a cresta; la amplitud, del centro a la cresta.'),
  ],
  'La rapidez': [
    simHaz('onda', 'La cuerda es la misma. Sube la **frecuencia** de 2 a 4 ondas por segundo y mira la longitud de onda.',
      { v: { f: 2, A: 2 }, mueve: ['f'], hasta: (c, v) => v.f === 4, sol: { f: 4 },
        predice: { q: 'En la misma cuerda, si la frecuencia se duplica, la longitud de onda…', ops: ['baja a la mitad', 'se duplica', 'queda igual'], bien: 0,
          porque: 'La rapidez la pone la cuerda: más ondas por segundo tienen que ser más cortas.' } },
      'En un mismo medio la rapidez no cambia: si sube la frecuencia, baja la longitud de onda.'),
  ],
});

// ---------------------------------------------------------------------------------- Materia: el tramo plano y la densidad
xpSuma('icf-cn-materia-1', {
  'El tramo plano': [
    simHaz('calienta', 'Sacas hielo a −40 °C y lo pones en la estufa. Avanza el **tiempo** hasta que todo el hielo se haya derretido.',
      { v: { t: 0 }, hasta: (c, v) => v.t >= 5, sol: { t: 5 },
        predice: { q: 'Mientras el hielo se derrite, la temperatura…', ops: ['se queda en 0 °C', 'sube poco a poco', 'baja'], bien: 0,
          porque: 'El calor que entra se gasta en soltar las partículas, no en subir la temperatura.' } },
      'Durante un cambio de estado la temperatura no cambia: la energía separa las partículas.'),
  ],
  Densidad: [
    simHaz('flota', 'El bloque pesa 100 g. Cambia su **volumen** hasta que flote con justo la **mitad** bajo el agua.',
      { v: { m: 100, vol: 50 }, mueve: ['vol'], hasta: c => simCasi(c.d, 0.5), sol: { vol: 200 } },
      'Lo que se hunde de un cuerpo que flota es su densidad comparada con la del agua.'),
    simHaz('flota', 'El volumen queda en 100 cm³. Sube la **masa** de 80 g a 160 g y mira qué hace el bloque.',
      { v: { m: 80, vol: 100 }, mueve: ['m'], hasta: (c, v) => v.m === 160, sol: { m: 160 },
        predice: { q: 'Mismo tamaño y el doble de masa. El bloque…', ops: ['se hunde', 'flota igual', 'flota más alto'], bien: 0,
          porque: 'El doble de masa en el mismo espacio es el doble de densidad: de 0.8 pasa a 1.6.' } },
      'No se hunde lo pesado sino lo denso: mucha masa en poco espacio.'),
  ],
});

// ------------------------------------------------------------------------------------------- Reacciones: ácidos, bases y pH
xpSuma('icf-cn-reacciones-3', {
  'Por diez': [
    simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **1 000 veces más ácida**.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 4, sol: { pH: 4 } },
      'Cada unidad de pH es un factor de 10: tres unidades son 10 · 10 · 10 = 1 000.'),
  ],
  'Neutralizar y diluir': [
    simHaz('neutraliza', 'En el vaso hay 6 gotas de ácido. Agrega **base** hasta que la mezcla quede **neutra**.',
      { v: { ac: 6, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === 0, sol: { ba: 6 } },
      'Neutralizar es emparejar: cada H⁺ con un OH⁻. Si sobra de alguno, ese manda.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Herencia: genes y cruces
xpSuma('icf-cn-herencia-1', {
  'El cuadro': [
    simHaz('punnett', 'Cambia a los **dos progenitores** hasta que 1 de cada 4 hijos muestre el rasgo recesivo.',
      { v: { a: 0, b: 0 }, hasta: c => c.dom === 3, sol: { a: 1, b: 1 } },
      'Tres dominantes por cada recesivo solo sale de dos progenitores Aa.'),
  ],
  'Más difícil: el cruce de prueba': [
    simHaz('punnett', 'El progenitor 2 es **aa**. Mueve el **progenitor 1** hasta que salgan hijos de los dos rasgos.',
      { v: { a: 0, b: 2 }, mueve: ['a'], hasta: c => c.dom === 2, sol: { a: 1 },
        predice: { q: 'Si el progenitor 1 es Aa y el otro aa, los hijos con el rasgo recesivo serán…', ops: ['la mitad', 'ninguno', 'todos'], bien: 0,
          porque: 'El aa siempre da una a; el Aa da una A la mitad de las veces y una a la otra mitad.' } },
      'Cruzar con un aa delata al dominante: si aparece un recesivo, era Aa.'),
  ],
});

// ------------------------------------------------------------------------------------------ Ecosistemas: pirámide de energía
xpSuma('icf-cn-ecosistemas-1', {
  'La décima parte': [
    simHaz('piramide', 'Los productores captan 10 000 kJ. Busca el **nivel** al que solo llegan **10 kJ**.',
      { v: { E: 10000, n: 1 }, mueve: ['n'], hasta: c => simCasi(c.llega, 10), sol: { n: 4 } },
      'Tres pasos de la cadena dividen la energía entre 1 000: por eso hay pocos depredadores.'),
    simHaz('piramide', 'Una sequía deja a los productores con la mitad. Baja su **energía** de 10 000 a 5 000 kJ y mira a los carnívoros.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: (c, v) => v.E === 5000, sol: { E: 5000 },
        predice: { q: 'Si los productores captan la mitad, a los carnívoros les llega…', ops: ['la mitad', 'lo mismo', 'la décima parte'], bien: 0,
          porque: 'Cada nivel recibe la décima parte del anterior: la mitad abajo es la mitad arriba.' } },
      'Lo que pasa en la base de la pirámide se siente, en la misma proporción, en todos los niveles.'),
  ],
});

// ------------------------------------------------------------------------------------------------------ Gases: las leyes
xpSuma('icf-cn-gases-1', {
  Boyle: [
    simHaz('gas', 'El gas está a 2 atm. Empuja el pistón: cambia el **volumen** hasta que la presión sea de **8 atm**.',
      { v: { V: 4, T: 300 }, mueve: ['V'], hasta: c => simCasi(c.P, 8), sol: { V: 1 },
        predice: { q: 'Si el volumen baja a la mitad (sin calentar), la presión…', ops: ['se duplica', 'baja a la mitad', 'no cambia'], bien: 0,
          porque: 'En la mitad del espacio, las partículas chocan el doble contra las paredes.' } },
      'A temperatura fija, presión por volumen no cambia: si uno se divide, la otra se multiplica.'),
  ],
  'Recipiente rígido': [
    simHaz('gas', 'El recipiente no cambia de tamaño. Sube la **temperatura** hasta que la presión sea el **doble**.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => simCasi(c.P, 4), sol: { T: 600 } },
      'A volumen fijo, la presión crece en la misma proporción que la temperatura en kelvin.'),
  ],
});

// ------------------------------------------------------------------------------------------- Movimiento: fuerzas y equilibrio
xpSuma('icf-cn-movimiento-2', {
  'Juntar las fuerzas': [
    ilHaz('empuje', 'Alguien empuja a la derecha con 8 N. Ajusta el **empuje a la izquierda** hasta dejar el carrito en equilibrio.',
      { v: { F1: 8, F2: 2, m: 2 }, mueve: ['F2'], hasta: c => c.neta === 0, sol: { F2: 8 } },
      'Equilibrio no es que no haya fuerzas: es que se anulan y la neta vale cero.'),
  ],
  'Fuerza, masa y aceleración': [
    ilHaz('empuje', 'La fuerza neta es de 8 N. Sube la **masa** de 2 kg a 4 kg con más pesas y mira la aceleración.',
      { v: { F1: 8, F2: 0, m: 2 }, mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 },
        predice: { q: 'Con la misma fuerza neta, si la masa se duplica, la aceleración…', ops: ['baja a la mitad', 'se duplica', 'no cambia'], bien: 0,
          porque: 'La misma fuerza repartida en el doble de masa acelera la mitad.' } },
      'La aceleración es la fuerza neta entre la masa: más masa, más cuesta cambiar el movimiento.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Energía mecánica
xpSuma('icf-cn-energia-1', {
  'Dos formas': [
    simHaz('energia', 'El carro está quieto a 10 m. Baja su **altura** hasta que la energía cinética iguale a la potencial.',
      { v: { h: 10 }, hasta: c => simCasi(c.Ep, c.Ec), sol: { h: 5 } },
      'Sin roce, lo que baja la energía potencial es exactamente lo que sube la cinética.'),
  ],
  'El cuadrado': [
    simHaz('energia', 'Abajo el carro va a 14.1 m/s. Súbelo de 0 m hasta la **altura** donde va a la mitad: 7.1 m/s.',
      { v: { h: 0 }, hasta: c => simCasi(c.Ec, 50), sol: { h: 7.5 },
        predice: { q: 'Para ir a la mitad de la rapidez máxima, el carro necesita…', ops: ['un cuarto de la energía cinética', 'la mitad de la energía cinética', 'la misma energía cinética'], bien: 0,
          porque: 'La energía cinética va con el cuadrado de la rapidez: la mitad de rapidez es un cuarto.' } },
      'La energía cinética depende del cuadrado de la rapidez: doble rapidez, cuatro veces la energía.'),
  ],
});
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
