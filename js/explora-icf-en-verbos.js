// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): explicación de cada lección, desde
// cero, en español con ejemplos en inglés, sobre la hoja. Los «Tu turno» se hacen sobre el texto; solo la práctica del examen es
// A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------------------ 1 · every day
  xpLec('icf-en-verbos-1', [
    ['La -s de he y she',
      xpMira('hoja', 'Con **he**, **she** o **it**, el verbo lleva una **-s** al final.', { paras: [['I', 'study', 'at night.'], ['She', 'studies', 'at night.'], ['My brother', 'watches', 'TV.']] }, [
        ['Con «I» el verbo va solo: «study», estudio.', { luz: [0, 1] }],
        ['Con «she» aparece la -s: «studies», ella estudia.', { luz: [3, 4] }],
        ['Tras consonante, la «y» cambia por «ies»: «studies».', { luz: [4] }],
        ['Si termina en -s, -x, -ch, -sh u -o, se agrega -es: «watches», «goes».', { luz: [7] }],
      ], 'La -s va solo con una tercera persona: he, she o it.'),
      xpHaz('hoja', 'Toca las oraciones bien escritas.', { modo: 'toca', meta: [0, 3], paras: [['My dog sleeps a lot.'], ['They plays chess.'], ['She like comics.'], ['We cook on Sundays.']], pista: 'Mira cuántos hacen la acción y si el verbo lleva -s.' }, '«My dog sleeps» (uno, con -s) y «We cook» (varios, sin -s).')],
    ['Do y does',
      xpMira('hoja', 'Para **preguntar** y **negar** el presente se usa **do** o **does**.', { paras: [['Do', 'you', 'dance?'], ['Does', 'your sister', 'dance?'], ['She', "doesn't", 'dance.'], ['Yes,', 'she does.']] }, [
        ['Con «you», la pregunta empieza con «Do».', { luz: [0, 1, 2] }],
        ['Con una sola persona, empieza con «Does».', { luz: [3, 4] }],
        ['Después de «does», el verbo ya no lleva -s.', { luz: [5] }],
        ['Para negar: «She doesn\'t dance», ella no baila.', { luz: [6, 7, 8] }],
        ['La respuesta corta repite «does»: «Yes, she does».', { luz: [9, 10] }],
      ], 'Do con I, you, we, they; does con he, she, it; el verbo queda sin -s.'),
      xpHaz('hoja', 'Pon al margen la palabra que va en cada oración.', { modo: 'margen', rotulos: ["doesn't", 'Do', 'Does'], meta: [2, 0, 1], paras: [['___ your mum work here?'], ['My cat ___ like milk.'], ['___ they speak French?']], pista: 'Mira el sujeto y si la oración pregunta o niega.' }, '«Does your mum…», «My cat doesn\'t…» y «Do they…».')],
    ['Siempre, a veces, nunca',
      xpMira('hoja', 'Las palabras de **frecuencia** dicen cuántas veces pasa algo.', { paras: [['I always', 'brush my teeth.'], ['I usually', 'walk to class.'], ['I sometimes', 'go swimming.'], ['I never', 'smoke.']] }, [
        ['«Always» es siempre: todos los días.', { luz: [0] }],
        ['«Usually» es casi siempre.', { luz: [2] }],
        ['«Sometimes» es a veces.', { luz: [4] }],
        ['«Never» es nunca: cero veces.', { luz: [6] }],
        ['Se ponen antes del verbo principal.', { luz: [0, 2, 4, 6] }],
      ], 'Always siempre, usually casi siempre, sometimes a veces y never nunca.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir cada palabra.', { modo: 'margen', rotulos: ['nunca', 'siempre', 'a veces'], meta: [1, 2, 0], paras: [['always'], ['sometimes'], ['never']], pista: 'Una es todos los días, otra de vez en cuando y otra ninguna vez.' }, 'Always siempre, sometimes a veces y never nunca.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My father ___ to work by bike every day.» Toca la palabra que falta.', { modo: 'toca', meta: [1], paras: [['go'], ['goes'], ['going'], ['gos']], pista: '«My father» es una persona y la costumbre es de todos los días.' }, 'La frase queda: «My father goes to work by bike».')],
  ], 'Presente simple: costumbres; -s con he, she, it; do y does para preguntar y negar.');

  xpAmplia('icf-en-verbos-1', {
    conecta: 'icf-en-palabras-4',
    desde: [
      ['Desde cero: lo que se hace siempre',
        xpMira('hoja', 'Para lo que pasa **todos los días** o por costumbre se usa el **presente simple**.', { paras: [['I', 'get up', 'early.'], ['We', 'eat', 'rice.'], ['They', 'play', 'football.']] }, [
          ['En la lección anterior viste actividades como «play» y «read». Ahora, lo de cada día.', {}],
          ['«I get up early»: yo me levanto temprano.', { luz: [0, 1, 2] }],
          ['«We eat rice»: nosotros comemos arroz.', { luz: [3, 4, 5] }],
          ['«They play football»: ellos juegan fútbol.', { luz: [6, 7, 8] }],
          ['Con I, you, we y they el verbo no cambia.', { luz: [1, 4, 7] }],
        ], 'El presente simple cuenta costumbres; con I, you, we y they el verbo va igual.'),
        xpHaz('hoja', 'Toca las oraciones que cuentan una **costumbre**.', { modo: 'toca', meta: [0, 2], paras: [['I read before bed every night.'], ['Look, it is raining.'], ['We visit the market on Saturdays.'], ['I am calling you now.']], pista: 'Busca palabras como «every» o un día en plural.' }, '«Every night» y «on Saturdays» hablan de costumbres.'),
        xpHaz('hoja', 'Pon al margen qué hace cada persona.', { modo: 'margen', rotulos: ['bebe agua', 'canta', 'corre'], meta: [2, 0, 1], paras: [['I run in the park.'], ['We drink water.'], ['They sing songs.']], pista: 'El verbo es la segunda palabra de cada oración.' }, '«Run» es correr, «drink» beber y «sing» cantar.')],
    ],
    despues: [
      ['Más difícil: preguntas con wh',
        xpMira('hoja', 'Muchas preguntas empiezan con **what**, **where** o **when**.', { paras: [['What', 'do you eat?'], ['Where', 'does she live?'], ['When', 'do they train?']] }, [
          ['«What» pregunta qué: ¿qué comes?', { luz: [0, 1] }],
          ['«Where» pregunta dónde: ¿dónde vive?', { luz: [2, 3] }],
          ['«When» pregunta cuándo: ¿cuándo entrenan?', { luz: [4, 5] }],
          ['Después va do o does, igual que antes.', { luz: [1, 3, 5] }],
        ], 'What qué, where dónde, when cuándo; luego do o does.'),
        xpHaz('hoja', 'Pon al margen qué se pregunta.', { modo: 'margen', rotulos: ['el lugar', 'la hora o el día', 'la cosa'], meta: [2, 0, 1], paras: [['What does he drink?'], ['Where do you study?'], ['When does the bus come?']], pista: 'La primera palabra dice qué se busca.' }, 'What la cosa, where el lugar y when el momento.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **hueco** y eliges la forma del verbo.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Paula ___ English on Mondays.'], ['study'], ['studies'], ['studying'], ['to study']] }, [
        ['Primero el sujeto: «Paula», una persona.', { luz: [0] }],
        ['«On Mondays» es una costumbre: presente simple.', { luz: [0] }],
        ['La A no tiene -s y la C y la D no sirven solas.', { luz: [1, 3, 4], nota: { 1: 'sin -s', 3: 'falta is', 4: 'no va' } }],
        ['Una persona y costumbre: «studies», la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Mira el sujeto y la palabra de tiempo antes de escoger.'),
      xpHaz('hoja', '«My friends ___ near the stadium.» ¿Qué palabra va?', { modo: 'toca', letras: ABCD, meta: [2], paras: [['lives'], ['living'], ['live'], ['does live']], pista: '«My friends» son varias personas y es algo de siempre.' }, 'Con varias personas el verbo va sin -s: «live».')],
    cierre: 'Presente simple para costumbres: -s con he, she, it; do y does para preguntar y negar.',
  });

  // ------------------------------------------------------------------------------------------------------------- 2 · right now
  xpLec('icf-en-verbos-2', [
    ['La terminación -ing',
      xpMira('hoja', 'Al verbo se le agrega **-ing** para decir que algo **está pasando**.', { paras: [['play', '→', 'playing'], ['make', '→', 'making'], ['sit', '→', 'sitting']] }, [
        ['«Play» solo agrega -ing: «playing».', { luz: [0, 2] }],
        ['«Make» pierde la «e»: «making».', { luz: [3, 5] }],
        ['«Sit» dobla la «t»: «sitting».', { luz: [6, 8] }],
        ['Antes del verbo siempre va «am», «is» o «are».', {}],
      ], 'Verbo + -ing, a veces con un cambio: making, sitting.'),
      xpHaz('hoja', 'Pon al margen la forma con -ing.', { modo: 'margen', rotulos: ['writing', 'reading', 'swimming'], meta: [1, 2, 0], paras: [['read'], ['swim'], ['write']], pista: 'Una pierde la «e», otra dobla la «m» y otra no cambia.' }, '«Reading», «swimming» y «writing».')],
    ['Negar y preguntar',
      xpMira('hoja', 'Se niega con **not** y se pregunta poniendo **to be** primero.', { paras: [['The baby', 'is not', 'sleeping.'], ['Is', 'the baby', 'crying?'], ['Yes, she is.']] }, [
        ['«Is not sleeping»: no está durmiendo.', { luz: [0, 1, 2] }],
        ['En la pregunta, «Is» va primero.', { luz: [3] }],
        ['Luego el sujeto y el verbo con -ing.', { luz: [4, 5] }],
        ['La respuesta corta repite «is».', { luz: [6] }],
      ], 'Negar: isn\'t / aren\'t + -ing. Preguntar: Is / Are + sujeto + -ing.'),
      xpHaz('hoja', 'Toca las **preguntas** sobre algo que pasa ahora.', { modo: 'toca', meta: [1, 3], paras: [['We are waiting.'], ['Are you listening?'], ['She is not dancing.'], ['Is the phone ringing?']], pista: 'Las preguntas empiezan con el verbo «to be».' }, '«Are you…?» e «Is the phone…?» son preguntas.')],
    ['Ahora o siempre',
      xpMira('hoja', '**Right now** va con **-ing**; **every day** va con el presente simple.', { paras: [['Right now', 'she is running.'], ['Every day', 'she runs.']] }, [
        ['«Right now» es ahora mismo: «is running».', { luz: [0, 1] }],
        ['«Every day» es una costumbre: «runs».', { luz: [2, 3] }],
        ['Otras pistas de ahora: «Look!» y «at the moment».', { luz: [1] }],
        ['Pistas de costumbre: «usually», «on Mondays».', { luz: [3] }],
      ], 'Primero busca la palabra de tiempo: decide la forma del verbo.'),
      xpHaz('hoja', 'Pon al margen la pista que va con cada oración.', { modo: 'margen', rotulos: ['usually', 'right now'], meta: [1, 0], paras: [['Look, the boys are fighting.'], ['My mum drinks tea.']], pista: 'Una pasa ahora y la otra es una costumbre.' }, 'La pelea es de ahora; el té, una costumbre.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Be quiet! The children ___.» Toca lo que falta.', { modo: 'toca', meta: [2], paras: [['sleep'], ['sleeps'], ['are sleeping'], ['is sleeping']], pista: '«Be quiet!» avisa que pasa ahora y «the children» son varios.' }, 'La frase queda: «The children are sleeping».')],
  ], 'Presente continuo: am, is o are + verbo con -ing para lo que pasa ahora.');

  xpAmplia('icf-en-verbos-2', {
    conecta: 'icf-en-verbos-1',
    desde: [
      ['Desde cero: lo que pasa ahora',
        xpMira('hoja', 'Lo que pasa **en este momento** se dice con **am / is / are** + **-ing**.', { paras: [['I', 'am', 'cooking.'], ['He', 'is', 'washing.'], ['You', 'are', 'laughing.']] }, [
          ['En la lección anterior viste costumbres. Ahora, este momento.', {}],
          ['«I am cooking»: estoy cocinando.', { luz: [0, 1, 2] }],
          ['«He is washing»: él está lavando.', { luz: [3, 4, 5] }],
          ['«You are laughing»: te estás riendo.', { luz: [6, 7, 8] }],
          ['«Am», «is» y «are» se escogen como en «to be».', { luz: [1, 4, 7] }],
        ], 'Am, is o are + verbo en -ing: lo que está pasando.'),
        xpHaz('hoja', 'Pon al margen «am», «is» o «are».', { modo: 'margen', rotulos: ['are', 'am', 'is'], meta: [2, 0, 1], paras: [['The cat ___ jumping.'], ['They ___ singing.'], ['I ___ drawing.']], pista: 'Mira si es uno, varios o «I».' }, 'Quedan «The cat is», «They are» e «I am».'),
        xpHaz('hoja', 'Toca lo que pasa **ahora**.', { modo: 'toca', meta: [1, 2], paras: [['I walk to school.'], ['I am walking home.'], ['Dad is making breakfast.'], ['Dad makes breakfast daily.']], pista: 'Busca «am» o «is» antes de un verbo con -ing.' }, 'Las dos con -ing pasan ahora.')],
    ],
    despues: [
      ['Más difícil: verbos que cambian',
        xpMira('hoja', 'Algunos verbos cambian al recibir **-ing**.', { paras: [['dance', '→', 'dancing'], ['stop', '→', 'stopping'], ['lie', '→', 'lying']] }, [
          ['Los que terminan en «e» la pierden.', { luz: [0, 2] }],
          ['Si termina en consonante, una vocal y consonante, como «stop», se dobla la última.', { luz: [3, 5] }],
          ['«Lie», acostarse, cambia «ie» por «y».', { luz: [6, 8] }],
          ['Los demás solo agregan -ing.', {}],
        ], 'Quita la «e», dobla la consonante o cambia «ie» por «y» según el verbo.'),
        xpHaz('hoja', 'Toca las formas bien escritas.', { modo: 'toca', meta: [0, 3], paras: [['driving'], ['siting'], ['writeing'], ['stopping']], pista: 'Revisa la «e» final y las consonantes dobles.' }, '«Driving» y «stopping» están bien.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen miran las **pistas de tiempo** para escoger.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Listen! Someone ___ the piano.'], ['plays'], ['is playing'], ['play'], ['are playing']] }, [
        ['«Listen!» dice que pasa en este momento.', { luz: [0] }],
        ['La A y la C son para costumbres.', { luz: [1, 3], nota: { 1: 'costumbre', 3: 'costumbre' } }],
        ['La D es para varias personas.', { luz: [4], nota: { 4: 'varios' } }],
        ['«Someone» es uno y pasa ahora: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Busca la pista de tiempo y después cuenta cuántos hacen la acción.'),
      xpHaz('hoja', '«We ___ lunch at the moment.» ¿Qué va en el hueco?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['have'], ['has'], ['is having'], ['are having']], pista: '«At the moment» es ahora y «we» son varios.' }, 'La frase queda: «We are having lunch».')],
    cierre: 'Ahora mismo: am, is, are + -ing. Costumbre: presente simple.',
  });

  // ------------------------------------------------------------------------------------------------------------- 3 · yesterday
  xpLec('icf-en-verbos-3', [
    ['El pasado con -ed',
      xpMira('hoja', 'Muchos verbos forman el pasado agregando **-ed**.', { paras: [['play', '→', 'played'], ['like', '→', 'liked'], ['study', '→', 'studied']] }, [
        ['«Play» agrega -ed: «played», jugó.', { luz: [0, 2] }],
        ['Si ya termina en «e», solo se agrega «d».', { luz: [3, 5] }],
        ['«Study» cambia la «y» por «ied».', { luz: [6, 8] }],
        ['El pasado es igual para todos: I played, she played.', {}],
      ], 'Pasado regular: -ed, y vale para todas las personas.'),
      xpHaz('hoja', 'Pon al margen el pasado.', { modo: 'margen', rotulos: ['danced', 'cried', 'opened'], meta: [2, 0, 1], paras: [['open'], ['dance'], ['cry']], pista: 'Una termina en «e» y otra en consonante más «y».' }, '«Opened», «danced» y «cried».')],
    ['Los irregulares',
      xpMira('hoja', 'Algunos verbos tienen un pasado **propio** que hay que aprender.', { paras: [['go', '→', 'went'], ['eat', '→', 'ate'], ['buy', '→', 'bought'], ['see', '→', 'saw']] }, [
        ['«Go», ir, pasa a «went».', { luz: [0, 2] }],
        ['«Eat», comer, pasa a «ate».', { luz: [3, 5] }],
        ['«Buy», comprar, pasa a «bought».', { luz: [6, 8] }],
        ['«See», ver, pasa a «saw».', { luz: [9, 11] }],
      ], 'Los irregulares cambian: went, ate, bought, saw.'),
      xpHaz('hoja', 'Toca las oraciones en **pasado**.', { modo: 'toca', meta: [1, 2], paras: [['I eat bread.'], ['She bought a map.'], ['We saw a whale.'], ['They go home.']], pista: 'Busca la forma que cambió.' }, '«Bought» y «saw» son pasado.')],
    ['Did: preguntar y negar',
      xpMira('hoja', 'En pasado se pregunta y se niega con **did**.', { paras: [['Did', 'you', 'sleep?'], ['No, I', "didn't."], ['He', "didn't", 'call.']] }, [
        ['«Did you sleep?»: ¿dormiste?', { luz: [0, 1, 2] }],
        ['La respuesta corta repite «did».', { luz: [3, 4] }],
        ['«He didn\'t call»: él no llamó.', { luz: [5, 6, 7] }],
        ['Después de did, el verbo va en su forma normal.', { luz: [2, 7] }],
      ], 'Did para todos; el verbo después va sin pasado: didn\'t call.'),
      xpHaz('hoja', 'Toca las formas **correctas**.', { modo: 'toca', meta: [0, 3], paras: [['Did you finish?'], ['Did she went?'], ["I didn't saw it."], ["We didn't pay."]], pista: 'Después de «did» el verbo no se pone en pasado.' }, '«Did you finish?» y «We didn\'t pay».')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Yesterday my aunt ___ a cake.» Toca la forma que va.', { modo: 'toca', meta: [2], paras: [['makes'], ['maked'], ['made'], ['is making']], pista: '«Yesterday» pide pasado y «make» es irregular.' }, 'La frase queda: «My aunt made a cake».')],
  ], 'Pasado: was/were, -ed, irregulares y did para preguntar y negar.');

  xpAmplia('icf-en-verbos-3', {
    conecta: 'icf-en-verbos-2',
    desde: [
      ['Desde cero: ayer',
        xpMira('hoja', 'El pasado de **to be** es **was** o **were**.', { paras: [['I', 'was', 'tired.'], ['She', 'was', 'at home.'], ['You', 'were', 'late.'], ['They', 'were', 'happy.']] }, [
          ['En la lección anterior viste lo de ahora. Ahora, lo que ya pasó.', {}],
          ['Con «I», «he», «she» e «it» va «was».', { luz: [0, 1, 3, 4] }],
          ['Con «you», «we» y «they» va «were».', { luz: [6, 7, 9, 10] }],
          ['«Yesterday» es ayer y «last week», la semana pasada.', {}],
          ['Negar: «wasn\'t» o «weren\'t».', { luz: [1, 7] }],
        ], 'Was con uno (I, he, she, it); were con you, we y they.'),
        xpHaz('hoja', 'Pon al margen «was» o «were».', { modo: 'margen', rotulos: ['were', 'was'], meta: [1, 0], paras: [['The party ___ fun.'], ['The shops ___ closed.']], pista: 'Mira si el sujeto es uno o son varios.' }, '«The party was» y «The shops were».'),
        xpHaz('hoja', 'Toca las palabras que avisan el **pasado**.', { modo: 'toca', meta: [0, 2], paras: [['last night'], ['right now'], ['two days ago'], ['tomorrow']], pista: 'Busca lo que ya ocurrió.' }, '«Last night» y «two days ago» son pasado.')],
    ],
    despues: [
      ['Más difícil: una historia en pasado',
        xpMira('hoja', 'En una historia en pasado se juntan **regulares** e **irregulares**.', { paras: [['We arrived at noon.'], ['I took many photos.'], ['The guide showed us a cave.'], ["It wasn't dark."]] }, [
          ['«Arrived» es regular: llegamos.', { luz: [0] }],
          ['«Took» es irregular: tomé fotos.', { luz: [1] }],
          ['«Showed» es regular: nos mostró.', { luz: [2] }],
          ['«Wasn\'t» niega con «to be»: no estaba oscura.', { luz: [3] }],
        ], 'Lee verbo por verbo: cada uno dice qué pasó y en qué forma.'),
        xpHaz('hoja', 'Pon al margen lo que cuenta cada oración.', { modo: 'margen', rotulos: ['escribió', 'corrió', 'llegó'], meta: [2, 0, 1], paras: [['He arrived late.'], ['He wrote a letter.'], ['He ran home.']], pista: 'Busca el verbo de cada oración.' }, '«Arrived» llegó, «wrote» escribió y «ran» corrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen miran la **palabra de tiempo** para elegir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Last year we ___ to Cartagena.'], ['travel'], ['travels'], ['are travelling'], ['travelled']] }, [
        ['«Last year» es el año pasado.', { luz: [0] }],
        ['La A y la B son de costumbres.', { luz: [1, 2], nota: { 1: 'costumbre', 2: 'costumbre' } }],
        ['La C pasa ahora.', { luz: [3], nota: { 3: 'ahora' } }],
        ['Solo la D está en pasado: es la correcta.', { luz: [4], nota: { 4: 'correcta' } }],
      ], 'La palabra de tiempo decide: last, ago y yesterday piden pasado.'),
      xpHaz('hoja', '«___ you see the match last night?» ¿Qué va?', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Did'], ['Do'], ['Are'], ['Were']], pista: '«Last night» es pasado y el verbo «see» va sin cambiar.' }, 'La frase queda: «Did you see the match?».')],
    cierre: 'Was, were, -ed, irregulares y did: así se cuenta lo que ya pasó.',
  });
}
