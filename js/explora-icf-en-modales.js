// Preicfes · Inglés · mundo base «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): la explicación de cada lección,
// desde cero, en español, con cada expresión en inglés, su sentido y cómo suena. Escenas: la hoja y tres dibujos (la escala de
// obligación, la causa y su efecto, y la oración que se vuelve pasiva). Ejemplos propios, distintos de los de los ejercicios.
// Las lecciones se amplían en explora-det-icf-en-modales.js, que también reparte los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const abcd = (texto, meta, opciones, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ABCD, meta: [meta], paras: filas(opciones), pista }, idea);
  const examen = (texto, paras, momentos, idea) => xpMira('hoja', texto, { letras: ['texto', ...ABCD], paras: filas(paras) },
    momentos.map(([dice, luz = [], nota]) => [dice, { luz, ...(nota ? { nota } : {}) }]), idea);

  // ====================================================================================================== 1 · should and have to
  xpLec('icf-en-modales-1', [
    ['Have to: tener que',
      mira('Para decir que algo es **obligatorio** se usa **have to**.', [['I', 'have to', 'study.'], ['She', 'has to', 'cook.'], ['We', 'have to', 'get up early.']], [
        ['«Have to», que suena «jaf tu», es tener que: algo obligatorio.', [1]],
        ['«I have to study»: tengo que estudiar.', [0, 1, 2]],
        ['Con he, she o it cambia a «has to», que suena «jas tu».', [4]],
        ['«She has to cook»: ella tiene que cocinar.', [3, 4, 5]],
        ['Después de «have to» va el verbo sin cambios: «get up», levantarse.', [8]],
      ], 'Have to es tener que; con he, she, it se dice has to; luego, el verbo sin cambios.'),
      margen('Pon al margen la forma que va.', ['have to', 'has to'], [1, 0], [['My uncle ___ work today.'], ['The boys ___ walk.']], 'Mira si es una sola persona o varias.', 'My uncle has to work y the boys have to walk.')],
    ["Don't have to y mustn't",
      mira('Estas dos **se parecen**, pero dicen cosas muy distintas.', [["You don't have to", 'cook today.'], ["He doesn't have to", 'cook today.'], ["You mustn't", 'play with fire.']], [
        ["«Don't have to», «dóunt jaf tu», es no tener que: no hace falta.", [0]],
        ["«You don't have to cook today»: no hace falta que cocines, pero puedes.", [0, 1]],
        ["Con he, she o it: «doesn't have to», «dásent jaf tu».", [2]],
        ["«Mustn't», «másent», es otra cosa: está prohibido.", [4]],
        ["«You mustn't play with fire»: no juegues con fuego, nunca.", [4, 5]],
        ["Ojo: «don't have to» deja escoger; «mustn't» no deja.", [0, 4]],
      ], "Don't have to: no hace falta. Mustn't: está prohibido."),
      toca('Toca la oración que **prohíbe**.', [1], [["You don't have to shout."], ["You mustn't shout."], ['You have to shout.']], 'Busca la palabra que no deja escoger.', "«You mustn't shout» prohíbe gritar.")],
    ['Should: un consejo',
      mira('Para **aconsejar** se usa **should**: es como decir «deberías».', [['You', 'should', 'sleep early.'], ['You', "shouldn't", 'eat so much candy.'], ['She', 'should', 'call her mum.']], [
        ['«Should», «shud», aconseja: deberías. La «l» no suena.', [1]],
        ['«You should sleep early»: deberías dormir temprano.', [0, 1, 2]],
        ["«Shouldn't», «shúdent», es no deberías: no conviene.", [4]],
        ['«Should» no cambia con she: «She should call her mum».', [6, 7, 8]],
        ['Un consejo se puede seguir o no; una regla se tiene que cumplir.', [1, 4]],
      ], "Should aconseja y shouldn't desaconseja; no cambian con he, she o it."),
      margen('Pon al margen qué dice cada consejo.', ['no conviene', 'conviene'], [1, 0], [['You should walk more.'], ["You shouldn't shout in class."]], "«Shouldn't» lleva la negación.", 'Should: conviene. Shouldn\'t: no conviene.')],
    ['Ahora sí, un problema',
      toca('En la clase de arte **no hace falta** llevar cuadernos. Toca la oración.', [1], [["You mustn't bring notebooks."], ["You don't have to bring notebooks."], ['You should bring notebooks.']], 'Busca la expresión que deja escoger.', "«You don't have to bring notebooks»: no es necesario.")],
  ], "Have to obliga, don't have to libera, mustn't prohíbe y should aconseja.");

  xpAmplia('icf-en-modales-1', {
    conecta: 'icf-en-verbos-3',
    desde: [
      ['Desde cero: obligar o aconsejar',
        mira('En la lección anterior viste el pasado: «walked», «was». Ahora, **lo que se debe hacer**.', [['rule', 'regla'], ['advice', 'consejo'], ['must · mustn\'t']], [
          ['«Rule», «rul», es regla: algo que se tiene que cumplir.', [0, 1]],
          ['«Advice», «adváis», es consejo: algo que conviene hacer.', [2, 3]],
          ["En los primeros pasos viste «must», debes, y «mustn't», prohibido.", [4]],
          ["Hoy aprendes «have to», «don't have to» y «should».", []],
          ['Cada una tiene una fuerza distinta: obligar, liberar, prohibir o aconsejar.', [0, 2]],
        ], 'Rule es regla y advice es consejo: no pesan lo mismo.'),
        toca('Toca las frases que son **consejos**, no reglas.', [0, 2], ['Te conviene dormir más.', 'Está prohibido fumar aquí.', 'Sería bueno que leyeras.'], 'Un consejo se puede seguir o no.', 'Dormir más y leer son consejos; fumar prohibido es regla.')],
    ],
    despues: [
      ['Más difícil: preguntas con have to',
        mira('Para preguntar «**¿tengo que…?**» se empieza con **Do** o **Does**.', [['Do', 'we', 'have to', 'pay?'], ['Does', 'Marta', 'have to', 'come?'], ['Yes, we do.', "No, she doesn't."]], [
          ['«Do we have to pay?»: ¿tenemos que pagar?', [0, 1, 2, 3]],
          ['Con una sola persona va «Does»: ¿Marta tiene que venir?', [4, 5, 6, 7]],
          ['En la pregunta va «have to», no «has to»: la -s ya está en «Does».', [6]],
          ['Respuesta corta: «Yes, we do», sí, tenemos que.', [8]],
          ["«No, she doesn't»: no, ella no tiene que.", [9]],
        ], 'Do o Does + persona + have to + verbo; la respuesta corta repite do o does.'),
        xpHaz('fichas', 'Arma: **¿Pablo tiene que estudiar?**', { slots: [{ x: 45, y: 46, w: 62 }, { x: 122, y: 46, w: 72 }, { x: 203, y: 46, w: 76 }, { x: 288, y: 46, w: 78 }], fichas: ['Does', 'Pablo', 'have to', 'study?', 'has to'], meta: ['Does', 'Pablo', 'have to', 'study?'], alto: 90, pista: 'Con «Does» el verbo va sin la -s.' }, '«Does Pablo have to study?»')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te dan un **aviso** y buscas la frase que dice **lo mismo**.', ['NO NEED TO BOOK. Just come in.', 'You have to book before you come.', "You mustn't come in.", "You don't have to book.", 'You should book a week before.'], [
        ['El aviso dice: no hace falta reservar. «Book», «buk», aquí es reservar.', [0]],
        ['La A obliga a reservar: dice lo contrario.', [1], { 1: 'al revés' }],
        ['La B prohíbe entrar, pero el aviso te invita.', [2], { 2: 'no es' }],
        ['La D aconseja reservar, y el aviso no lo recomienda.', [4], { 4: 'consejo' }],
        ["La C, «don't have to», dice lo mismo: no es necesario.", [3], { 3: 'correcta' }],
      ], 'Primero entiende si el aviso obliga, prohíbe, libera o aconseja; luego busca esa fuerza.'),
      abcd('«Please do not use your phone in class.» ¿Qué quiere decir?', 1, ['You should use your phone.', "You mustn't use your phone.", "You don't have to use it.", 'You have to use your phone.'], 'Es una prohibición: busca la expresión que prohíbe.', "«You mustn't use your phone» dice lo mismo.")],
    cierre: "Ya sabes obligar, liberar, prohibir y aconsejar: have to, don't have to, mustn't y should.",
  });

  // ====================================================================================================== 2 · if and will
  // La causa y su efecto: v.on enciende la flecha; v.c es la causa, v.e el efecto y v.r la nota.
  const causa = (v, K) => {
    const on = v.on >= 0.5;
    let h = K.r(20, 10, 300, 40, on ? 'fg' : 'fc', 10) + K.t(170, 35, v.c || '', 'b');
    h += K.ar(170, 56, 170, 94, on ? 'lg' : 'lm') + K.r(20, 100, 300, 40, on ? 'fo' : 'fc', 10) + K.t(170, 125, v.e || '', on ? 'b' : 'b tm');
    return h + K.t(170, 166, v.r || '', 's ta');
  };
  xpLec('icf-en-modales-2', [
    ['If: la condición',
      mira('**If** quiere decir «**si**»: pone lo que tiene que pasar primero.', [['If', 'it is hot,'], ['we', 'will open', 'the windows.']], [
        ['«If», que suena «if», es «si»: abre una condición.', [0]],
        ['«If it is hot»: si hace calor.', [0, 1]],
        ['Después viene el resultado: «we will open the windows».', [2, 3, 4]],
        ['«Will», «uil», anuncia el futuro: abriremos.', [3]],
        ['Sin la condición no hay resultado: primero se mira el «if».', [0, 1]],
      ], 'If es «si», la condición; will anuncia el resultado.'),
      margen('Pon al margen qué parte es cada pedazo.', ['la condición', 'el resultado'], [1, 0], [['I will make soup.'], ['If you are hungry,']], 'La condición empieza con la palabra que significa «si».', 'If you are hungry es la condición; I will make soup, el resultado.')],
    ["Will y won't: lo que pasará",
      mira('En el resultado va **will**; si algo no pasará, **won\'t**.', [['If', 'you water', 'the plant,'], ['it', 'will grow.'], ['If', 'you forget it,'], ['it', "won't grow."]], [
        ['«Water» aquí es regar: «if you water the plant», si riegas la planta.', [0, 1, 2]],
        ['«It will grow», «it uil gróu»: crecerá.', [3, 4]],
        ["«Won't», «uóunt», es «will not»: no pasará.", [8]],
        ["«If you forget it, it won't grow»: si la olvidas, no crecerá.", [5, 6, 7, 8]],
        ['Ojo: en estas oraciones con will, junto al «if» va el presente.', [1, 4]],
      ], "Junto al if, presente; en el resultado, will o won't y el verbo sin cambios."),
      toca('Toca la oración **bien** armada.', [1], [['If it will snow, we stay.'], ['If it snows, we will stay.'], ['If it snows, we will stays.']], 'Revisa el verbo junto al «if» y el que sigue a «will».', '«If it snows, we will stay».')],
    ['Might: quizá',
      mira('Cuando algo **puede** pasar, pero no es seguro, se usa **might**.', [['It', 'might', 'rain.'], ['It', 'will', 'rain.'], ['It', "won't", 'rain.']], [
        ['«Might», «máit», es quizá: puede pasar, pero no se sabe.', [1]],
        ['«It might rain»: quizá llueva.', [0, 1, 2]],
        ['«It will rain»: lloverá; quien habla está seguro.', [3, 4, 5]],
        ["«It won't rain»: no lloverá; está seguro de que no.", [6, 7, 8]],
        ['Después de «might» y «will», el verbo va sin cambios: «rain».', [2, 5]],
      ], "Won't: seguro que no; might: quizá; will: seguro que sí."),
      margen('Pon al margen qué tan seguro está cada uno.', ['quizá', 'seguro que sí', 'seguro que no'], [2, 0, 1], [["The shop won't open."], ['The shop might open.'], ['The shop will open.']], 'Una palabra deja la duda; las otras dos no.', "Won't no, might quizá y will sí.")],
    ['Ahora sí, un problema',
      toca('«___ you help me, we will finish soon.» Toca la palabra que falta.', [1], [['Will'], ['If'], ['Might']], 'Falta la palabra que pone la condición.', '«If you help me, we will finish soon».')],
  ], "If pone la condición en presente; will, won't y might dicen qué pasará.");

  xpAmplia('icf-en-modales-2', {
    conecta: 'icf-en-modales-1',
    desde: [
      ['Desde cero: causa y efecto',
        xpMira('dibujo', 'En la lección anterior viste consejos con «should». Ahora, **qué pasa si** pasa algo.', { dib: causa, v: { on: 0, c: '', e: '', r: '' }, alto: 178 }, [
          ['Todos los días una cosa trae otra: suena la alarma y te despiertas.', { c: 'suena la alarma', e: 'te despiertas' }],
          ['La primera cosa es la causa: aquí, que suene la alarma.', { r: 'arriba: la causa' }],
          ['Cuando la causa pasa, llega el efecto: te despiertas.', { on: 1, r: 'abajo: el efecto' }],
          ['En inglés la causa va con «if» y el efecto lleva «will».', { c: 'If the alarm rings,', e: 'you will wake up.', r: 'if … will' }],
          ['«Ring», «ring», es sonar, y «wake up», «uéik ap», despertarse.', { r: 'ring: sonar · wake up: despertarse' }],
        ], 'Una causa trae un efecto: en inglés, if con la causa y will con el efecto.'),
        toca('Toca la **causa**.', [1], ['te mojas', 'sales sin paraguas y llueve'], 'La causa es lo que pasa primero.', 'Salir sin paraguas con lluvia es la causa; mojarse, el efecto.')],
    ],
    despues: [
      ['Más difícil: el orden y la negación',
        mira('El **if** puede ir al comienzo o en la mitad de la oración.', [['If she calls,', 'I will go.'], ['I will go', 'if she calls.'], ["If he doesn't call,", "I won't go."]], [
          ['Se puede decir primero la condición: «If she calls, I will go».', [0, 1]],
          ['O primero el resultado: «I will go if she calls». Ahí no va coma.', [2, 3]],
          ["Para negar la condición se usa «don't» o «doesn't»: si él no llama.", [4]],
          ["Y en el resultado, «won't»: no iré.", [5]],
          ['Busca siempre el «if»: la condición es lo que viene pegado a él.', [0, 3]],
        ], 'El if puede ir primero, con coma, o después, sin coma; la condición es lo que lo sigue.'),
        toca('«We will dance if the music starts.» Toca la **condición**.', [1], ['We will dance', 'if the music starts.'], 'Busca el pedazo que empieza con «si».', 'La condición es «if the music starts».')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te muestran un **aviso** con «if» y buscas qué quiere decir.', ['If you lose your ticket, you will pay again.', 'You will not pay if you lose it.', 'You will pay one more time if you lose your ticket.', 'You might get a free ticket.', "You mustn't buy a ticket."], [
        ['El aviso: si pierdes el tiquete, pagarás otra vez.', [0]],
        ['La A dice lo contrario: que no pagarás.', [1], { 1: 'al revés' }],
        ['La C habla de un tiquete gratis: el aviso no.', [3], { 3: 'no es' }],
        ['La D prohíbe comprar: tampoco está en el aviso.', [4], { 4: 'no es' }],
        ['La B tiene la misma condición y el mismo resultado.', [2], { 2: 'correcta' }],
      ], 'Compara por separado la condición y el resultado: los dos tienen que coincidir.'),
      abcd('«If the shop is closed, we ___ come back tomorrow.»', 0, ['will', 'are', 'did', 'was'], 'El hueco está en el resultado y habla de mañana.', '«We will come back tomorrow».')],
    cierre: "Ya puedes decir qué pasará, qué no y qué quizá: if, will, won't y might.",
  });

  // ====================================================================================================== 3 · it is made
  // La oración que se vuelve pasiva: v.k baja lo que recibe la acción; v.n arma lo que sigue. Cajas de 100 de ancho.
  const giro = (v, K) => {
    const k = Math.max(0, Math.min(1, v.k || 0)), n = Math.round(v.n || 0), X = [62, 170, 278];
    const caja = (x, y, t, cls) => K.r(x - 50, y, 100, 34, cls, 8) + K.t(x, y + 22, t, 's');
    let h = K.t(170, 16, 'activa', 's tm') + caja(X[0], 24, v.q, 'fa') + caja(X[1], 24, v.h, 'fg') + caja(X[2], 24, v.o, 'ff') + K.t(170, 144, 'pasiva', 's tm');
    if (k > 0.02) h += caja(X[2] + (X[0] - X[2]) * k, k < 0.8 ? 76 : 76 + (k - 0.8) * 380, k < 0.5 ? v.o : v.O, 'ff');
    if (n >= 1) h += caja(X[1], 152, v.p, 'fg');
    if (n >= 2) h += caja(X[2], 152, v.b, 'fa');
    return h + K.t(170, 212, v.r || '', 's ta');
  };
  xpLec('icf-en-modales-3', [
    ['Lo que le pasa a algo',
      mira('La **pasiva** cuenta lo que **le pasa** a una cosa.', [['Somebody', 'washes', 'the car.'], ['The car', 'is washed.']], [
        ['En «Somebody washes the car» importa quién: alguien lava el carro.', [0, 1, 2]],
        ['«The car is washed» cuenta lo que le pasa al carro: lo lavan.', [3, 4]],
        ['En la pasiva la cosa va de primera: es la protagonista.', [3]],
        ['El verbo cambia: «is» y luego «washed», lavado.', [4]],
        ['Muchas veces no se sabe o no importa quién lo hace.', [4]],
      ], 'La pasiva pone al frente lo que recibe la acción.'),
      margen('Pon al margen si es activa o pasiva.', ['activa', 'pasiva'], [1, 0], [['The door is opened.'], ['Marta opens the door.']], 'En la activa, quien hace va primero.', 'The door is opened es pasiva; Marta opens the door, activa.')],
    ['Is, are y el participio',
      mira('La receta: **is** o **are** y el **participio**, la forma de «lo hecho».', [['The bread', 'is', 'baked.'], ['The apples', 'are', 'washed.'], ['bake → baked', 'make → made']], [
        ['«Participle», el participio, es como «lavado», «hecho» o «vendido».', [2, 5]],
        ['«Is» con una cosa: «The bread is baked», el pan se hornea.', [0, 1, 2]],
        ['«Are» con varias: «The apples are washed», las manzanas se lavan.', [3, 4, 5]],
        ['Muchos participios terminan en «-ed»: «bake» da «baked».', [6]],
        ['Otros son especiales: «make» da «made», que suena «méid».', [7]],
      ], 'Pasiva en presente: is (una cosa) o are (varias) + participio: baked, washed, made.'),
      toca('Toca las **pasivas** bien escritas.', [0, 2], [['The shoes are polished.'], ['The shoes is polished.'], ['The soup is made.'], ['The soup is make.']], 'Cuenta las cosas y mira la forma final.', '«The shoes are polished» y «The soup is made».')],
    ['By: quién lo hace',
      mira('**By** puede decir **quién** hace la acción. Pero no siempre.', [['The song', 'is sung', 'by Camila.'], ['The shirt', 'is washed', 'by hand.'], ['The chair', 'is', 'by the bed.']], [
        ['«By», «bai», puede presentar a quien actúa: «by Camila», por Camila.', [2]],
        ['«The song is sung by Camila»: la canción la canta Camila.', [0, 1, 2]],
        ['Pero «by hand» es a mano: dice cómo se hace, no quién.', [5]],
        ['Y «by the bed» es junto a la cama: dice dónde está.', [8]],
        ['Pregunta siempre: ¿esto dice quién, cómo o dónde?', [2, 5, 8]],
      ], 'By + persona dice quién; by hand dice cómo; by + lugar quiere decir junto a.'),
      margen('Pon al margen qué dice cada pedazo.', ['dónde', 'quién', 'cómo'], [1, 2, 0], [['by Mr. Rojas'], ['by hand'], ['by the window']], 'Mira lo que viene después de «by».', 'By Mr. Rojas quién, by hand cómo y by the window dónde.')],
    ['Ahora sí, un problema',
      toca('Quieres decir que los **platos** se lavan **a mano**. Toca la oración.', [0], [['The plates are washed by hand.'], ['The plates wash by hand.'], ['The plates are washed by the sink.']], 'Busca la pasiva con la expresión que significa «a mano».', '«The plates are washed by hand».')],
  ], 'Pasiva: lo que recibe va primero, luego be y el participio; by puede decir quién.');

  xpAmplia('icf-en-modales-3', {
    conecta: 'icf-en-modales-2',
    desde: [
      ['Desde cero: quién hace y qué recibe',
        xpMira('dibujo', 'En la lección anterior viste «if» y «will». Ahora miremos **quién hace** y **qué recibe**.', { dib: giro, v: { k: 0, n: 0, q: 'My dad', h: 'washes', o: 'the car', O: 'The car', p: 'is washed', b: 'by my dad', r: '' }, alto: 224 }, [
          ['«My dad washes the car»: mi papá lava el carro. Él actúa.', { r: 'My dad: quien hace' }],
          ['El carro recibe la acción. En la pasiva, pasa al frente.', { k: 1, r: 'The car: lo que recibe' }],
          ['Después va «is washed»: es lavado.', { n: 1, r: 'is washed: es lavado' }],
          ['Quien lo hace puede quedar al final con «by»: por mi papá.', { n: 2, r: 'by my dad: por mi papá' }],
          ['Las dos oraciones cuentan lo mismo, con otro protagonista.', { r: 'la misma idea' }],
        ], 'Activa: quién hace va primero. Pasiva: lo que recibe va primero.'),
        toca('En «Ana eats the cake», toca lo que **recibe** la acción.', [2], ['Ana', 'eats', 'the cake'], 'Pregúntate qué es lo que se come.', 'The cake recibe la acción.')],
    ],
    despues: [
      ['Más difícil: ayer y mañana',
        mira('La pasiva también habla del **pasado** y del **futuro**.', [['The letter', 'was', 'sent.'], ['The letters', 'were', 'sent.'], ['The letter', 'will be', 'sent.']], [
          ['Pasado y una cosa: «The letter was sent», la carta fue enviada.', [0, 1, 2]],
          ['Pasado y varias cosas: «The letters were sent».', [3, 4, 5]],
          ['Futuro: «will be», para una o varias: la carta será enviada.', [6, 7, 8]],
          ['El participio no cambia: siempre «sent», enviado.', [2, 5, 8]],
          ['La palabra de tiempo avisa: yesterday, today, tomorrow.', [1, 4, 7]],
        ], 'Was o were para el pasado; will be para el futuro; el participio sigue igual.'),
        margen('Pon al margen cuándo pasa.', ['después', 'antes'], [1, 0], [['The tree was planted.'], ['The tree will be planted.']], '«Will» mira hacia adelante.', 'Was planted ya pasó; will be planted, después.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te muestran un **aviso** en pasiva y buscas lo que quiere decir.', ['Bikes are repaired here on Saturdays.', 'You can buy a new bike here.', "You mustn't ride a bike here.", 'The shop is closed on Saturdays.', 'Someone will fix your bike on a Saturday.'], [
        ['El aviso: aquí arreglan bicicletas los sábados. «Repair» es arreglar.', [0]],
        ['La A habla de comprar, no de arreglar.', [1], { 1: 'no es' }],
        ['La B prohíbe montar: el aviso no prohíbe nada.', [2], { 2: 'no es' }],
        ['La C dice que cierran los sábados: es lo contrario.', [3], { 3: 'al revés' }],
        ['La D dice la misma idea en activa: alguien la arregla el sábado.', [4], { 4: 'correcta' }],
      ], 'La pasiva y la activa pueden decir lo mismo: compara la acción y el momento.'),
      abcd('«Yesterday two windows ___ broken.»', 3, ['was', 'is', 'be', 'were'], 'Es ayer y son dos ventanas.', '«Two windows were broken».')],
    cierre: 'Ya lees la pasiva: is, are, was, were y will be con participio, y by para quién.',
  });
}
