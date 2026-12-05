// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-icf-en-modales.js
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
;
//#archivo js/explora-icf-en.js
// Preicfes · Inglés, mundo 1 «Avisos y Vocabulario» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-avisos-1', [
  ['¿Dónde está el aviso?',
    xpMira('hoja', 'Empecemos por la idea: un aviso tiene una palabra que **delata el lugar**.', { paras: [['Fasten your', 'seat belt.'], ['Do not feed the', 'animals.'], ['Try on', 'clothes', 'here.']] }, [
      ['Tres avisos sin lugar. ¿Dónde los verías?', {}],
      ['«Seat belt» es cinturón: un carro o un avión.', { luz: [1], nota: { 0: 'on a plane' } }],
      ['Y «animals» lleva a un zoológico.', { luz: [3], nota: { 1: 'at the zoo' } }],
      ['«Clothes» es ropa: una tienda para probarse.', { luz: [5], nota: { 2: 'in a shop' } }],
      ['No hace falta entender todo: basta la palabra clave.', { luz: [1, 3, 5] }],
    ], 'Busca la palabra que solo tiene sentido en un lugar.'),
    xpHaz('hoja', 'Pon al margen dónde se ve cada aviso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['in a hotel', 'at the beach', 'in a cinema'], meta: [2, 0, 1], paras: [['The film starts at 8.'], ['Leave your room key here.'], ['Do not swim after 5.']], pista: 'Alguno no va ahí: busca film, room y swim.' }, '«Film», «room» y «swim» delatan el lugar.')],
  ['¿Ordena o informa?',
    xpMira('hoja', 'Segunda idea: el verbo dice si el aviso **te pide algo** o solo **informa**.', { paras: [['You must wear a helmet.'], ['No smoking.'], ['Please wait here.'], ['The shop opens at nine.']] }, [
      ['«Must» obliga: hay que usar casco.', { luz: [0], nota: { 0: 'obliga' } }],
      ['«No» y un verbo en «-ing»: prohíbe.', { luz: [1], nota: { 1: 'prohíbe' } }],
      ['«Please» y un verbo: pide.', { luz: [2], nota: { 2: 'pide' } }],
      ['«Opens» solo cuenta a qué hora.', { luz: [3], nota: { 3: 'informa' } }],
      ['«Can» permite y «cannot» no deja.', {}],
    ], 'Must obliga, no -ing prohíbe, please pide; lo demás informa.'),
    xpHaz('hoja', 'Subraya los **dos** avisos que **prohíben**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Open until six.'], ['No parking.'], ['You can pay by card.'], ['You cannot take photos.']], pista: 'Alguno informa o permite. Busca «no -ing» o «cannot».' }, '«No parking» y «cannot» prohíben.')],
  ['Decirlo con otras palabras',
    xpMira('hoja', 'Tercera idea: la opción correcta casi nunca **repite** las palabras del aviso.', { letras: ['1', 'a', 'b', 'c'], paras: [['Children under five travel free.'], ['Children of five pay nothing.'], ['A child of three does not pay.'], ['Children cannot travel.']] }, [
      ['El aviso: los menores de cinco viajan gratis.', { luz: [0] }],
      ['La a repite «children» y «five», pero «under five» no incluye cinco.', { luz: [1], nota: { 1: 'falsa' } }],
      ['La b no repite casi nada y dice lo mismo: tres es menor que cinco.', { luz: [2], nota: { 2: 'igual' } }],
      ['La c cambia «free» por «cannot»: es otra cosa.', { luz: [3], nota: { 3: 'falsa' } }],
      ['Compara ideas, no palabras iguales.', {}],
    ], 'Desconfía de la opción que copia palabras: compara la idea.'),
    xpHaz('hoja', '«Cash only.» Subraya la opción que dice **lo mismo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['You can only buy cash.'], ['Only one person can pay.'], ['You cannot use a card.']], pista: 'Esa copia una palabra, pero cambia la idea.' }, 'Solo efectivo es lo mismo que no se puede usar tarjeta.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Keep this door closed. Baby sleeping.» Subraya dónde lo verías.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In a car park'], ['In a house'], ['In a football stadium']], pista: '¿Dónde hay una puerta y un bebé dormido?' }, '«Baby sleeping» delata el lugar.')],
], 'Palabra que delata, verbo que ordena o informa y la misma idea con otras palabras.');

xpLec('icf-en-avisos-2', [
  ['¿Persona, lugar o cosa?',
    xpMira('hoja', 'Empecemos por la idea: la descripción dice primero **qué clase** de palabra es.', { paras: [['This person', 'drives a bus.'], ['A place', 'where you see paintings.'], ['You use it', 'to cut bread.']] }, [
      ['«This person»: buscas una persona.', { luz: [0], nota: { 0: 'person' } }],
      ['Maneja un bus: «driver».', { luz: [1] }],
      ['«A place»: buscas un lugar. Pinturas: «museum».', { luz: [2, 3], nota: { 1: 'place' } }],
      ['«You use it»: buscas una cosa. Cortar pan: «knife».', { luz: [4, 5], nota: { 2: 'thing' } }],
      ['Con la clase ya descartas la mitad de las opciones.', {}],
    ], 'Primero la clase de palabra, después el significado.'),
    xpHaz('hoja', 'Pon al margen la palabra de cada descripción.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['kitchen', 'nurse', 'umbrella'], meta: [1, 2, 0], paras: [['This person helps sick people.'], ['You need it when it rains.'], ['You cook in this room.']], pista: 'Mira si pide persona, cosa o lugar.' }, '«Person», «it» y «room» ya dicen la clase.')],
  ['Las pistas del verbo',
    xpMira('hoja', 'Segunda idea: el verbo dice **cuándo** pasa algo.', { paras: [['She lived in Cali.'], ['She lives in Cali.'], ['She will live in Cali.'], ['She has lived here for years.']] }, [
      ['«Lived» termina en «-ed»: eso ya pasó.', { luz: [0], nota: { 0: 'past' } }],
      ['«Lives» está en presente: es así ahora.', { luz: [1], nota: { 1: 'present' } }],
      ['«Will live» habla del futuro: pasará.', { luz: [2], nota: { 2: 'future' } }],
      ['«Has lived… for years»: empezó antes y sigue.', { luz: [3], nota: { 3: 'until now' } }],
      ['«Ago» va con el pasado; «now», con el presente.', {}],
    ], '-ed ya pasó, will pasará, has… for sigue hasta hoy.'),
    xpHaz('hoja', 'Subraya la oración que dice que **todavía** enseña.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He taught here ten years ago.'], ['He has taught here for ten years.'], ['He will teach here in ten years.']], pista: 'Esa ya terminó o no ha empezado. Busca «has… for».' }, '«Has taught for ten years»: empezó y sigue.')],
  ['Palabras que apuntan',
    xpMira('hoja', 'Tercera idea: «he», «she», «it» y «they» **apuntan** a algo ya dicho.', { paras: [['Laura', 'gave', 'the keys', 'to', 'her brother.'], ['He', 'lost', 'them', 'that night.']] }, [
      ['«He» es un hombre: ¿quién?', { luz: [5] }],
      ['En la oración hay un hombre: su hermano, «her brother».', { luz: [4, 5], sello: { 5: 'brother' } }],
      ['«Them» son varias cosas: ¿cuáles?', { luz: [7] }],
      ['Varias cosas hay una sola vez: las llaves, «the keys».', { luz: [2, 7], sello: { 7: 'keys' } }],
      ['«It» es una sola cosa; «they» y «them», varias.', {}],
    ], 'He, she: personas. It: una cosa. They, them: varias.'),
    xpHaz('hoja', 'Subraya a qué apunta «it»: «She read it in one day».', { modo: 'toca', meta: [2], paras: [['Marta', 'took two pens', 'and a book', 'to her friends.', 'She read it in one day.']], pista: '«It» es una sola cosa y se puede leer.' }, 'Solo el libro es una cosa que se lee.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«You wear it on your head when it is sunny.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['sunglasses'], ['beach'], ['shoes'], ['hat']], pista: 'Debe ser una cosa y va en la cabeza, no en los ojos.' }, '«Wear it on your head»: una cosa para la cabeza.')],
], 'Clase de palabra, tiempo del verbo y a qué apunta cada pronombre.');
;
//#archivo js/explora-icf-en-pasos.js
// Preicfes · Inglés, mundo 1 «Avisos y Vocabulario», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Avisos dibujados con XLAB en la calle.
{
  const X = XLAB;
  // Un aviso en su poste, en la calle (v.i escoge el aviso; v.r pone abajo lo que significa).
  const AV = [[['NO PARKING', 'Fire exit'], 'rojo'], [['PLEASE KNOCK', 'Doctor inside'], 'azul'], [['WET PAINT', 'Do not touch'], 'peligro'], [['OPEN', '8 a.m. to 6 p.m.'], 'verde']];
  const unAviso = v => {
    const [lin, tipo] = AV[Math.round(v.i || 0)];
    return X.foto(X.aviso(85, 26, 170, 76, lin, tipo, { poste: 64 }) + (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'ciudad');
  };

  xpAmplia('icf-en-avisos-1', {
    conecta: 'icf-en-modales-3',
    desde: [
      ['Desde cero: qué es un aviso',
        xpMira('dibujo', 'Antes de todo: un **aviso** es un letrero corto que te dice qué hacer o qué saber.', { dib: unAviso, v: { i: 0 }, alto: 200 }, [
          ['Ya viste «have to», «mustn\'t» y la pasiva («is closed»): muchos avisos usan esas formas.', { i: 0 }],
          ['Un aviso es un letrero corto que te habla en la calle, en un bus o en una tienda.', { i: 0 }],
          ['Usa muy pocas palabras porque se lee de pasada, en dos segundos.', { i: 0 }],
          ['«No parking» significa no parquear: no dejes el carro aquí.', { i: 0, r: 'no parquear' }],
          ['«Wet paint» es pintura fresca; el amarillo avisa un peligro.', { i: 2, r: 'pintura fresca' }],
          ['«Open» es abierto, y las horas dicen desde cuándo y hasta cuándo.', { i: 3, r: 'abierto' }],
        ], 'Un aviso es un mensaje corto: pocas palabras que te dicen qué hacer o qué saber.'),
        xpHaz('hoja', 'En la puerta de un consultorio dice «Please knock». Subraya lo que te pide.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Toca la puerta antes de entrar.'], ['Entra sin hacer ruido.'], ['Espera afuera hasta mañana.']], pista: '«Knock» es el golpe con los nudillos en la puerta.' }, '«Knock» es tocar la puerta: el aviso pide avisar antes de entrar.')],
      ['Desde cero: las palabras de siempre',
        xpMira('hoja', 'Unas pocas palabras salen en **casi todos** los avisos. Con ellas ya entiendes la mitad.', { paras: [['exit', 'salida'], ['entrance', 'entrada'], ['push · pull', 'empuja · hala'], ['free', 'gratis']] }, [
          ['Hay unas pocas palabras que se repiten en casi todos los avisos.', {}],
          ['«Exit» es la salida; «entrance», la entrada.', { luz: [0, 2], nota: { 0: 'salir', 1: 'entrar' } }],
          ['En las puertas: «push» es empujar y «pull» es halar.', { luz: [4], nota: { 2: 'puertas' } }],
          ['«Free» casi siempre es gratis: no se paga.', { luz: [6], nota: { 3: 'sin pagar' } }],
          ['Con estas pocas ya entiendes muchos avisos de la calle.', { luz: [0, 2, 4, 6] }],
        ], 'Exit salida, entrance entrada, push empuja, pull hala, free gratis.'),
        xpHaz('hoja', 'En una puerta de vidrio dice «PULL». Subraya lo que haces.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La empujas hacia adentro.'], ['La halas hacia ti.'], ['Esperas a que se abra sola.']], pista: '«Push» sería empujar; este aviso dice lo otro.' }, '«Pull» es halar: la puerta se abre hacia ti.')],
    ],
    despues: [
      ['Más difícil: el lugar que comparte una palabra',
        xpMira('hoja', 'Un paso más: la opción que **repite** una palabra del aviso suele ser la trampa del lugar.', { letras: ['aviso', 'A', 'B', 'C'], paras: [['Keep your ticket until the end of your journey.'], ['At a ticket office'], ['On a train'], ['In a cinema']] }, [
          ['El aviso dice: guarda el tiquete hasta el final del viaje.', { luz: [0] }],
          ['La A repite «ticket», pero allí se compra; no se viaja.', { luz: [1], nota: { 1: 'trampa' } }],
          ['«Journey» es viaje: dentro del tren se viaja.', { luz: [2], nota: { 2: 'sirve' } }],
          ['En un cine hay tiquete, pero no hay ningún viaje.', { luz: [3], nota: { 3: 'trampa' } }],
          ['Busca la palabra que solo encaja en un lugar, no la que se repite.', {}],
        ], 'El lugar que repite una palabra del aviso suele ser la trampa.'),
        xpHaz('hoja', '«Swimmers must wear a cap in the water.» Subraya dónde lo verías.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In a hat shop'], ['At a swimming pool'], ['In a bathroom']], pista: 'Esa repite «cap», pero allí nadie nada. ¿Dónde hay nadadores?' }, 'Nadadores con gorro en el agua: una piscina.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te muestran un aviso y cuatro frases: solo una dice **lo mismo**.', { letras: ['aviso', 'A', 'B', 'C', 'D'], paras: [['PHONES OFF DURING THE SHOW'], ['You must switch off your phone while the show is on.'], ['Phones are on sale at the show.'], ['The show is about phones.'], ['You can use your phone during the show.']] }, [
        ['Pregunta típica: ¿qué dice el aviso? Cuatro opciones y una sola idea igual.', { luz: [0] }],
        ['La B repite «phones» y «show», pero habla de vender.', { luz: [2], nota: { 2: 'trampa' } }],
        ['La C también copia palabras y cambia el tema.', { luz: [3], nota: { 3: 'trampa' } }],
        ['La D dice lo contrario: «off» es apagado.', { luz: [4], nota: { 4: 'al revés' } }],
        ['La A usa otras palabras y dice lo mismo: esa es.', { luz: [1], nota: { 1: 'igual' } }],
      ], 'Descarta lo que copia palabras o dice lo contrario; queda la misma idea.'),
      xpHaz('hoja', '«Shop closed for lunch. Back at 2 p.m.» Subraya lo que dice el aviso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['The shop sells lunch.'], ['The shop opens again at two.'], ['The shop is closed all day.'], ['You can have lunch in the shop at two.']], pista: 'Hay opciones que copian «lunch». Busca la que dice cuándo vuelven.' }, '«Back at 2» es que a las dos abren otra vez.')],
    cierre: 'Palabra que delata el lugar, verbo que manda y la misma idea con otras palabras.',
  });

  xpAmplia('icf-en-avisos-2', {
    conecta: 'icf-en-avisos-1',
    desde: [
      ['Desde cero: describir sin decir la palabra',
        xpMira('hoja', 'Antes de todo: aquí te **describen** algo en inglés y tú pones el nombre.', { paras: [['This person', 'works in a school.'], ['A place', 'where you buy medicine.'], ['You use it', 'to write on paper.']] }, [
          ['En la lección de avisos viste que una palabra clave delata el lugar.', {}],
          ['Aquí es al revés: te describen algo y tú pones la palabra.', {}],
          ['Es una persona y trabaja en un colegio: «teacher», profesor.', { luz: [0, 1], nota: { 0: 'teacher' } }],
          ['Un lugar donde compras medicina: «pharmacy», la droguería.', { luz: [2, 3], nota: { 1: 'pharmacy' } }],
          ['Una cosa para escribir en papel: «pen», el lapicero.', { luz: [4, 5], nota: { 2: 'pen' } }],
        ], 'Una definición en inglés describe sin nombrar: tú adivinas la palabra.'),
        xpHaz('hoja', 'Pon al margen la palabra de cada descripción.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['bakery', 'pilot', 'fork'], meta: [1, 2, 0], paras: [['This person flies a plane.'], ['You eat with it.'], ['A shop that sells bread.']], pista: 'Flies, eat y sells: cada verbo apunta a alguien o a algo.' }, 'Pilot vuela, fork sirve para comer y bakery vende pan.')],
    ],
    despues: [
      ['Más difícil: opciones del mismo tema',
        xpMira('hoja', 'Un paso más: cuando todas las opciones son del **mismo tema**, decide por cada detalle.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['You put food in it to keep it cold.'], ['oven'], ['fridge'], ['ice'], ['kitchen']] }, [
          ['Las cuatro opciones son de la cocina: por eso confunden.', { luz: [0] }],
          ['«Oven», el horno, también guarda comida, pero la calienta.', { luz: [1], nota: { 1: 'al revés' } }],
          ['«Ice» repite la idea de frío, pero no guardas comida en él.', { luz: [3], nota: { 3: 'trampa' } }],
          ['«Kitchen» es un lugar, y la pista dice «put food in it»: una cosa.', { luz: [4], nota: { 4: 'es lugar' } }],
          ['«Fridge», la nevera, cumple todo: cosa, comida y frío.', { luz: [2], nota: { 2: 'sirve' } }],
        ], 'Si todas son del mismo tema, decide por cada detalle de la pista.'),
        xpHaz('hoja', '«This person checks your teeth.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['nurse'], ['dentist'], ['farmer']], pista: '«Teeth» son dientes. ¿Quién se ocupa solo de ellos?' }, '«Teeth» son dientes: el que los revisa es el dentist.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te dan una **descripción** y cuatro palabras: gana la que cumple todas las pistas.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['You need this to travel to another country. It has your photo.'], ['ticket'], ['passport'], ['photo'], ['suitcase']] }, [
        ['Una descripción con dos pistas: viajar a otro país y tener tu foto.', { luz: [0] }],
        ['«Photo» repite una palabra de la pista: trampa clásica.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Ticket» sirve para viajar, pero no lleva tu foto.', { luz: [1], nota: { 1: 'falta algo' } }],
        ['«Suitcase», la maleta, viaja contigo, pero tampoco tiene foto.', { luz: [4], nota: { 4: 'falta algo' } }],
        ['«Passport» cumple las dos pistas: viajar y tu foto.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'La palabra correcta cumple todas las pistas, no solo una.'),
      xpHaz('hoja', '«You look at it to know the time. You wear it on your arm.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['clock'], ['watch'], ['arm'], ['time']], pista: 'Dos repiten palabras de la pista y otra da la hora, pero no se lleva puesta.' }, 'Watch da la hora y se lleva en el brazo; clock va en la pared.')],
    cierre: 'Persona, lugar o cosa; el tiempo del verbo; a qué apunta, y que cumpla todas las pistas.',
  });
}
;
//#archivo js/explora-icf-en-2.js
// Preicfes · Inglés, mundo 2 «Conversaciones Cortas» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-dialogos-1', [
  ['La palabra que pregunta',
    xpMira('hoja', 'Empecemos por la idea: la palabra del comienzo dice **qué dato** se pide.', { paras: [['Where', 'is my bag?'], ['When', 'is the party?'], ['Who', 'is that man?'], ['How long', 'is the film?']] }, [
      ['«Where» pide un lugar: «under the table».', { luz: [0], nota: { 0: 'lugar' } }],
      ['«When» pide un momento: «on Friday».', { luz: [2], nota: { 1: 'momento' } }],
      ['«Who» pide una persona: «my uncle».', { luz: [4], nota: { 2: 'persona' } }],
      ['«How long» pide duración: «two hours».', { luz: [6], nota: { 3: 'duración' } }],
      ['Y «why» pide una razón: «because…».', {}],
    ], 'Where lugar, when momento, who persona, how long duración, why razón.'),
    xpHaz('hoja', '«Where did you buy it?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Yesterday morning.'], ['At the market.'], ['Because I like it.']], pista: 'Esa es un momento o una razón: se pide un lugar.' }, '«Where» pide un lugar.')],
  ['El auxiliar se repite',
    xpMira('hoja', 'Segunda idea: la respuesta corta usa el **mismo auxiliar** de la pregunta.', { paras: [['Do you like tea?', 'Yes, I do.'], ['Is she at home?', 'No, she isn\'t.'], ['Can they swim?', 'Yes, they can.'], ['Did he call?', 'No, he didn\'t.']] }, [
      ['«Do» se responde con «do».', { luz: [0, 1], nota: { 0: 'do' } }],
      ['«Is» se responde con «is».', { luz: [2, 3], nota: { 1: 'is' } }],
      ['Si pregunta con «can», se responde con «can».', { luz: [4, 5], nota: { 2: 'can' } }],
      ['Y si pregunta con «did», va «did».', { luz: [6, 7], nota: { 3: 'did' } }],
      ['Cuidado: «you» se responde con «I».', { luz: [0, 1] }],
    ], 'Do con do, is con is, can con can, did con did.'),
    xpHaz('hoja', '«Does your sister work here?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Yes, she is.'], ['Yes, I do.'], ['No, she doesn\'t.']], pista: 'Debe llevar «does» y hablar de ella.' }, '«Does» y «she» vuelven en la respuesta.')],
  ['La trampa de la palabra repetida',
    xpMira('hoja', 'Tercera idea: repetir una palabra **no es** responder.', { letras: ['?', 'a', 'b', 'c'], paras: [['How much is the ticket?'], ['The ticket is blue.'], ['Five dollars.'], ['I have a ticket.']] }, [
      ['«How much» pide un precio.', { luz: [0] }],
      ['La a repite «ticket», pero dice un color.', { luz: [1], nota: { 1: 'trampa' } }],
      ['La b no repite nada y sí responde.', { luz: [2], nota: { 2: 'responde' } }],
      ['La c repite y cuenta otra cosa.', { luz: [3], nota: { 3: 'trampa' } }],
      ['Primero piensa qué dato se pide; luego busca.', {}],
    ], 'Busca el dato que se pide, no la palabra que se repite.'),
    xpHaz('hoja', '«What time does the shop close?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The shop is closed.'], ['At nine.'], ['It is close to the park.']], pista: 'Esa repite una palabra, pero no da una hora.' }, 'Se pide una hora.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Why don\'t we go to the cinema?» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Good idea!'], ['Because it is dark.'], ['It is in the cinema.']], pista: 'No pregunta la razón: invita.' }, '«Why don’t we» invita; se acepta o se rechaza.')],
], 'Qué dato pide, qué auxiliar usa y sin caer en la palabra repetida.');

xpLec('icf-en-dialogos-2', [
  ['Pedir y ofrecer',
    xpMira('hoja', 'Empecemos por la idea: la cortesía tiene **fórmulas** fijas.', { paras: [['Could you help me?', 'Of course.'], ['Would you like some juice?', 'Yes, please.'], ['May I come in?', 'Sure, go ahead.']] }, [
      ['«Could you» pide un favor.', { luz: [0], nota: { 0: 'pide' } }],
      ['Se acepta con «of course» o «sure».', { luz: [1] }],
      ['«Would you like» ofrece: «yes, please» o «no, thanks».', { luz: [2, 3], nota: { 1: 'ofrece' } }],
      ['«May I» pide permiso.', { luz: [4], nota: { 2: 'permiso' } }],
      ['Y se da con «go ahead».', { luz: [5] }],
    ], 'Could you pide, would you like ofrece, may I pide permiso.'),
    xpHaz('hoja', '«Would you like some cake?» Subraya la respuesta cortés.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Yes, I would go.'], ['You\'re welcome.'], ['No, thanks. I\'m full.']], pista: 'Te ofrecen algo: se acepta o se agradece.' }, 'A una oferta: «yes, please» o «no, thanks».')],
  ['Do you mind?',
    xpMira('hoja', 'Segunda idea: «Do you mind…?» pregunta si **te molesta**.', { paras: [['Do you mind if I open the window?'], ['No, not at all.'], ['Yes, I do. It\'s cold.']] }, [
      ['Significa: ¿te molesta que la abra?', { luz: [0] }],
      ['«No, not at all»: no me molesta, ábrela.', { luz: [1], nota: { 1: 'da permiso' } }],
      ['«Yes, I do»: sí me molesta.', { luz: [2], nota: { 2: 'lo niega' } }],
      ['Es al revés de lo que parece.', { luz: [1, 2] }],
      ['También sirven «of course not» y «go ahead».', {}],
    ], 'Con «Do you mind», decir no es dar permiso.'),
    xpHaz('hoja', '«Do you mind if I sit here?» Subraya la respuesta que **da permiso**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Yes, I mind.'], ['Of course not.'], ['Yes, it\'s my seat.']], pista: 'Esa dice que sí molesta.' }, '«Of course not»: claro que no me molesta.')],
  ['Quejas, gracias y disculpas',
    xpMira('hoja', 'Tercera idea: escoge según lo que la otra persona **siente**.', { paras: [['My soup is cold.', 'I\'m sorry. I\'ll bring another.'], ['Thanks a lot!', 'You\'re welcome.'], ['Come to my house!', 'I\'d love to, but I can\'t.'], ['I\'m sorry I\'m late.', 'That\'s all right.']] }, [
      ['A una queja: disculpa y solución.', { luz: [0, 1], nota: { 0: 'queja' } }],
      ['A las gracias: «you’re welcome».', { luz: [2, 3], nota: { 1: 'gracias' } }],
      ['Para rechazar: «I’d love to, but…».', { luz: [4, 5], nota: { 2: 'rechazo amable' } }],
      ['A una disculpa: «that’s all right».', { luz: [6, 7], nota: { 3: 'disculpa' } }],
      ['Ponle nombre a la situación y la fórmula sale sola.', {}],
    ], 'Queja, gracias, invitación o disculpa: cada una con su fórmula.'),
    xpHaz('hoja', 'Pon al margen la respuesta de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['That\'s all right', 'You\'re welcome', 'I\'m sorry'], meta: [1, 2, 0], paras: [['Thank you!'], ['This plate is dirty.'], ['Sorry, I broke your pen.']], pista: '¿Agradece, se queja o se disculpa?' }, 'Gracias, queja y disculpa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Could you turn down the music? I\'m studying.» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Sure, I\'m sorry.'], ['Yes, please.'], ['No, I\'m not studying.']], pista: 'Pide un favor porque algo le molesta.' }, 'Se acepta el favor y se ofrece disculpa.')],
], 'Nombra la situación, usa su fórmula y cuidado con «Do you mind».');

xpLec('icf-en-dialogos-3', [
  ['Cómo se siente',
    xpMira('hoja', 'Empecemos por la idea: la reacción va con el **sentimiento**.', { paras: [['I failed the test.', 'Oh, I\'m sorry to hear that.'], ['I got a scholarship!', 'Congratulations!'], ['I\'m nervous about tomorrow.', 'Don\'t worry, you\'ll be fine.']] }, [
      ['Una mala noticia: se lamenta.', { luz: [0, 1], nota: { 0: 'triste' } }],
      ['Un logro: se felicita.', { luz: [2, 3], nota: { 1: 'logro' } }],
      ['Un susto: se anima.', { luz: [4, 5], nota: { 2: 'nervios' } }],
      ['«Sorry» no siempre es disculpa: también es lamento.', { luz: [1] }],
      ['Busca primero el sentimiento.', {}],
    ], 'Triste se lamenta, un logro se felicita, un susto se anima.'),
    xpHaz('hoja', '«My grandmother is in hospital.» Subraya la reacción.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Congratulations!'], ['You\'re welcome.'], ['I\'m sorry to hear that.']], pista: 'Es una noticia triste.' }, 'Se lamenta la noticia.')],
  ['Planes y promesas',
    xpMira('hoja', 'Segunda idea: «going to» es un plan; «will», una promesa o un cálculo.', { paras: [['I\'m going to visit my aunt.'], ['Don\'t worry, I will help you.'], ['It will rain tonight.'], ['What if we sell juice?']] }, [
      ['«Going to»: ya está decidido.', { luz: [0], nota: { 0: 'plan' } }],
      ['«Will»: promesa del momento.', { luz: [1], nota: { 1: 'promesa' } }],
      ['O lo que se calcula que pasará.', { luz: [2], nota: { 2: 'cálculo' } }],
      ['«What if» y «what about» sugieren.', { luz: [3], nota: { 3: 'sugerencia' } }],
      ['Una sugerencia se acepta: «sounds great».', {}],
    ], 'Going to: plan. Will: promesa o cálculo. What if: sugerencia.'),
    xpHaz('hoja', 'Pon al margen qué hace cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['promesa', 'sugerencia', 'plan'], meta: [1, 2, 0], paras: [['What about a pizza?'], ['We are going to paint the room.'], ['I will call you, I promise.']], pista: 'Mira «what about», «going to» y «will».' }, 'Sugerir, planear y prometer.')],
  ['¿De acuerdo?',
    xpMira('hoja', 'Tercera idea: aprende a ver si alguien **acepta** o **prefiere otra cosa**.', { paras: [['So do I.'], ['You\'re right.'], ['I don\'t think so.'], ['I\'d rather stay here.']] }, [
      ['«So do I»: yo también.', { luz: [0], nota: { 0: 'de acuerdo' } }],
      ['«You’re right»: tienes razón.', { luz: [1], nota: { 1: 'de acuerdo' } }],
      ['«I don’t think so»: no lo creo.', { luz: [2], nota: { 2: 'en desacuerdo' } }],
      ['«I’d rather»: prefiero otra cosa.', { luz: [3], nota: { 3: 'otra opción' } }],
      ['«Neither do I» es «yo tampoco»: también está de acuerdo.', {}],
    ], 'So do I y neither do I coinciden; I’d rather prefiere otra cosa.'),
    xpHaz('hoja', '«I don\'t like horror films.» Subraya a quien piensa **igual**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['So do I.'], ['Neither do I.'], ['I\'d rather watch one.']], pista: 'La frase es negativa: yo tampoco.' }, 'A una negación se le responde «neither do I».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«I\'m exhausted. I worked twelve hours.» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['You should get some rest.'], ['Congratulations on your work!'], ['At twelve o\'clock.']], pista: '«Exhausted» es muy cansado: ¿qué le aconsejas?' }, 'A alguien agotado se le aconseja descansar.')],
], 'Sentimiento, plan y acuerdo: con eso se escoge la respuesta.');
;
//#archivo js/explora-icf-en-2-pasos.js
// Preicfes · Inglés, mundo 2 «Conversaciones Cortas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (diálogos A–D con sus trampas).
{
  xpAmplia('icf-en-dialogos-1', {
    conecta: 'icf-en-verbos-1',
    desde: [
      ['Desde cero: cómo se pregunta en inglés',
        xpMira('hoja', 'Antes de todo: en inglés, una pregunta **empieza** con un verbo pequeño que ayuda.', { paras: [['You', 'are', 'happy.'], ['Are', 'you', 'happy?'], ['You', 'like', 'rice.'], ['Do', 'you', 'like', 'rice?']] }, [
          ['En la lección de la rutina viste que se pregunta con «do» y «does».', {}],
          ['Para preguntar, el inglés pone un verbo pequeño adelante.', {}],
          ['Con «are» basta cambiarlo de puesto: «Are you happy?».', { luz: [3, 4], nota: { 1: 'se voltea' } }],
          ['Con otros verbos entra un ayudante nuevo: «do».', { luz: [9], nota: { 3: 'entra do' } }],
          ['A ese verbo pequeño se le llama auxiliar: is, are, do, does, did, can.', {}],
        ], 'Una pregunta de sí o no empieza con un auxiliar: is, are, do, does, did o can.'),
        xpHaz('hoja', 'Subraya la pregunta bien formada.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['You speak English?'], ['Do you speak English?'], ['Speak you English?']], pista: 'Busca la que empieza con un auxiliar antes de «you».' }, '«Do» va primero y luego la persona.')],
    ],
    despues: [
      ['Más difícil: preguntas que engañan',
        xpMira('hoja', 'Un paso más: algunas preguntas **no se traducen** palabra por palabra.', { paras: [['What do you do?', 'I\'m a mechanic.'], ['What are you doing?', 'I\'m cooking.'], ['How often do you swim?', 'Twice a week.']] }, [
          ['Algunas preguntas no se entienden traduciendo cada palabra.', {}],
          ['«What do you do?» pregunta tu trabajo, no lo que haces ahora.', { luz: [0, 1], nota: { 0: 'trabajo' } }],
          ['«What are you doing?» sí es lo que haces en este momento.', { luz: [2, 3], nota: { 1: 'ahora' } }],
          ['«How often» pide cada cuánto: twice a week, dos veces por semana.', { luz: [4, 5], nota: { 2: 'frecuencia' } }],
          ['Lee la pregunta entera, no solo la primera palabra.', {}],
        ], 'What do you do pide el oficio; how often, cada cuánto.'),
        xpHaz('hoja', '«How often do you visit your grandparents?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In Medellín.'], ['Every Sunday.'], ['They are fine.']], pista: 'Pide cada cuánto: busca una frecuencia.' }, '«Every Sunday» dice cada cuánto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen alguien dice una frase y tú escoges la **respuesta natural** entre cuatro.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['Is this seat free?'], ['Yes, it is free of charge.'], ['Sure, sit down.'], ['I\'m free tomorrow.'], ['It is a seat.']] }, [
        ['Alguien pregunta si el puesto está libre. ¿Qué dirías tú?', { luz: [0] }],
        ['La A repite «free», pero habla de no pagar: no tiene sentido aquí.', { luz: [1], nota: { 1: 'repite' } }],
        ['La C también usa «free» y habla de su tiempo libre.', { luz: [3], nota: { 3: 'repite' } }],
        ['La D repite «seat» y no responde nada.', { luz: [4], nota: { 4: 'repite' } }],
        ['La B no repite y es lo que dirías: siéntate.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Escoge lo que una persona diría de verdad, no lo que repite palabras.'),
      xpHaz('hoja', '«Can I borrow your pen?» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Yes, I can borrow it.'], ['Here you are.'], ['It\'s a blue pen.'], ['No, I don\'t borrow.']], pista: 'Tres opciones repiten palabras de la pregunta. ¿Qué dices al prestar algo?' }, '«Here you are» se dice al entregar algo.')],
    cierre: 'Auxiliar adelante, el dato que se pide y la respuesta natural, no la que repite.',
  });

  xpAmplia('icf-en-dialogos-2', {
    conecta: 'icf-en-dialogos-1',
    desde: [
      ['Desde cero: ser amable en inglés',
        xpMira('hoja', 'Antes de todo: cuatro palabras de cortesía que se usan **todo el día**.', { paras: [['please', 'por favor'], ['thank you', 'gracias'], ['sorry', 'perdón'], ['excuse me', 'disculpe']] }, [
          ['En la lección anterior viste que una pregunta empieza con un auxiliar.', {}],
          ['Las preguntas amables usan auxiliares suaves: could, would, may.', {}],
          ['«Please» suaviza un pedido, como el «por fa» de la casa.', { luz: [0], nota: { 0: 'pide' } }],
          ['«Thank you» agradece, y se responde «you’re welcome».', { luz: [2], nota: { 1: 'agradece' } }],
          ['«Sorry» pide perdón después; «excuse me» llama la atención antes.', { luz: [4, 6], nota: { 2: 'después', 3: 'antes' } }],
        ], 'Please pide, thank you agradece, sorry perdona y excuse me llama.'),
        xpHaz('hoja', 'Quieres pasar entre dos personas en el bus. Subraya lo que dices **antes**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Thank you.'], ['Excuse me.'], ['You\'re welcome.']], pista: 'Una agradece y otra responde a las gracias. ¿Cuál pide paso?' }, '«Excuse me» pide paso antes de molestar.')],
    ],
    despues: [
      ['Más difícil: quién hace la acción',
        xpMira('hoja', 'Un paso más: la misma puerta, tres preguntas, y en cada una la **hace alguien distinto**.', { paras: [['Could you close the door?'], ['Can I close the door?'], ['Shall I close the door?']] }, [
          ['Las tres hablan de la misma puerta, pero no de la misma persona.', {}],
          ['«Could you» pide que la otra persona lo haga.', { luz: [0], nota: { 0: 'tú lo haces' } }],
          ['«Can I» pide permiso para hacerlo yo.', { luz: [1], nota: { 1: 'yo, con permiso' } }],
          ['«Shall I» ofrece ayuda: ¿quieres que yo la cierre?', { luz: [2], nota: { 2: 'yo, ofrezco' } }],
          ['A una oferta se responde «yes, please» o «no, thanks, I’m fine».', {}],
        ], 'Could you pide un favor; can I pide permiso; shall I ofrece ayuda.'),
        xpHaz('hoja', '«Shall I carry your bag?» Subraya la respuesta que encaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Yes, please. It\'s heavy.'], ['Yes, I shall.'], ['Sorry, I can\'t carry it.']], pista: 'Te ofrecen ayuda a ti: acepta o agradece.' }, 'A una oferta se responde «yes, please» o «no, thanks».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la trampa suele ser una **fórmula de otra situación**.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['I\'m sorry, I broke your glass.'], ['You\'re welcome.'], ['Don\'t worry, it was old.'], ['Yes, it is broken.'], ['I\'d love to.']] }, [
        ['Alguien se disculpa: rompió un vaso tuyo.', { luz: [0] }],
        ['La A responde a unas gracias, no a una disculpa.', { luz: [1], nota: { 1: 'otra fórmula' } }],
        ['La C repite «broke» y no calma a nadie.', { luz: [3], nota: { 3: 'repite' } }],
        ['La D acepta una invitación, y aquí nadie invita.', { luz: [4], nota: { 4: 'otra fórmula' } }],
        ['La B tranquiliza: así se responde una disculpa.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Nombra la situación y escoge su fórmula; descarta las de otra situación.'),
      xpHaz('hoja', '«Would you like to come to my birthday party?» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Yes, I like birthdays.'], ['You\'re welcome.'], ['I\'d love to. What time?'], ['It\'s my birthday.']], pista: 'Te invitan: acepta o rechaza con amabilidad.' }, '«I’d love to» acepta y pregunta la hora.')],
    cierre: 'Please, could you, can I y shall I: cada situación tiene su fórmula amable.',
  });

  xpAmplia('icf-en-dialogos-3', {
    conecta: 'icf-en-dialogos-2',
    desde: [
      ['Desde cero: palabras para sentir',
        xpMira('hoja', 'Antes de todo: para responder bien hay que **nombrar** lo que el otro siente.', { paras: [['happy', 'feliz'], ['sad', 'triste'], ['tired', 'cansado'], ['worried', 'preocupado'], ['angry', 'bravo']] }, [
          ['En la lección anterior viste que la cortesía tiene fórmulas fijas.', {}],
          ['Para reaccionar bien, primero hay que nombrar lo que el otro siente.', {}],
          ['«Happy» es feliz y «sad», triste: las más fáciles.', { luz: [0, 2] }],
          ['«Tired» es cansado; «worried», preocupado.', { luz: [4, 6] }],
          ['«Angry» es bravo, como cuando alguien está de mal genio.', { luz: [8] }],
          ['Con «I feel» o «I am», la persona te cuenta cómo está.', {}],
        ], 'Happy, sad, tired, worried, angry: nombra la emoción antes de responder.'),
        xpHaz('hoja', '«I didn\'t sleep at all last night.» Subraya cómo se siente.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['happy'], ['tired'], ['angry']], pista: '¿Cómo queda alguien que no durmió nada?' }, 'Sin dormir se queda cansado: tired.')],
    ],
    despues: [
      ['Más difícil: yo también, con el auxiliar justo',
        xpMira('hoja', 'Un paso más: «yo también» **cambia** según el verbo que usó la otra persona.', { paras: [['I\'m hungry.', 'So am I.'], ['I can dance.', 'So can I.'], ['I went to Cali.', 'So did I.'], ['I didn\'t go.', 'Neither did I.']] }, [
          ['«Yo también» cambia según el auxiliar de la frase.', {}],
          ['Con «am», va «so am I».', { luz: [0, 1], nota: { 0: 'am' } }],
          ['Con «can», va «so can I».', { luz: [2, 3], nota: { 1: 'can' } }],
          ['Con un pasado como «went», va «so did I».', { luz: [4, 5], nota: { 2: 'did' } }],
          ['Si la frase niega, «yo tampoco» es «neither did I».', { luz: [6, 7], nota: { 3: 'tampoco' } }],
        ], 'So + el mismo auxiliar + I; si la frase niega, neither.'),
        xpHaz('hoja', '«I\'m from Cartagena.» Subraya «yo también».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['So do I.'], ['So am I.'], ['Neither am I.']], pista: 'La frase usa «am» y no niega.' }, '«I’m» pide «so am I».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la respuesta buena va con la **emoción** de quien habla.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['I lost my job yesterday.'], ['Congratulations!'], ['Oh no, I\'m so sorry.'], ['Yes, you lost it.'], ['Sounds great!']] }, [
        ['Una mala noticia: perdió el trabajo.', { luz: [0] }],
        ['«Congratulations» felicita: va con logros, no con pérdidas.', { luz: [1], nota: { 1: 'otra emoción' } }],
        ['La C repite «lost» y suena frío.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Sounds great» acepta un plan, y aquí no hay plan.', { luz: [4], nota: { 4: 'otra fórmula' } }],
        ['La B lamenta la noticia: es lo natural.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Primero la emoción del otro; luego la fórmula que va con ella.'),
      xpHaz('hoja', '«I won the school chess tournament!» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['I\'m sorry to hear that.'], ['Well done! You must be happy.'], ['Yes, I won it.'], ['Neither did I.']], pista: 'Es una buena noticia: descarta lo que lamenta o repite.' }, 'Un logro se felicita: well done.')],
    cierre: 'Nombra la emoción, mira el auxiliar y responde como lo haría una persona.',
  });
}
;
//#archivo js/explora-icf-en-3.js
// Preicfes · Inglés, mundo 3 «Gramática en Contexto» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-gramatica-1', [
  ['¿Terminó o llega hasta hoy?',
    xpMira('hoja', 'Empecemos por la idea: la **palabra de tiempo** escoge el verbo.', { paras: [['I', 'moved', 'here', 'in 2015.'], ['I', 'have lived', 'here', 'since 2015.'], ['I', 'have lived', 'here', 'for ten years.']] }, [
      ['«In 2015» es una fecha cerrada: pasado simple.', { luz: [1, 3], nota: { 0: 'terminó' } }],
      ['«Since 2015» va desde entonces hasta hoy.', { luz: [5, 7], nota: { 1: 'hasta hoy' } }],
      ['Por eso lleva «have» y participio.', { luz: [5] }],
      ['«For ten years» dice cuánto tiempo.', { luz: [11], nota: { 2: 'cuánto' } }],
      ['Con «yesterday», «ago» o «last»: pasado simple.', {}],
    ], 'Yesterday, ago, in 2015: pasado. Since y for: have + participio.'),
    xpHaz('hoja', '«She ___ three books since January.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['wrote'], ['has written'], ['writes']], pista: '«Since» llega hasta hoy: busca «has».' }, '«Since January» pide «has written».')],
  ['Lo que estaba pasando',
    xpMira('hoja', 'Segunda idea: «was + -ing» es lo que **estaba pasando** cuando algo ocurrió.', { paras: [['I', 'was cooking', 'when', 'the phone', 'rang.'], ['While', 'they', 'were sleeping,', 'it', 'rained.']] }, [
      ['«Was cooking»: la acción larga.', { luz: [1], nota: { 0: 'la larga' } }],
      ['«Rang»: la corta que la interrumpe.', { luz: [4] }],
      ['«When» trae la corta.', { luz: [2, 4] }],
      ['«While» trae la larga.', { luz: [5, 7], nota: { 1: 'while + larga' } }],
      ['Con «they» es «were».', { luz: [6, 7] }],
    ], 'Larga: was o were + -ing. Corta: pasado simple.'),
    xpHaz('hoja', '«We ___ football when it started to rain.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['play'], ['was playing'], ['were playing']], pista: 'Es la acción larga y el sujeto es «we».' }, '«We» va con «were».')],
  ['Mañana',
    xpMira('hoja', 'Tercera idea: hay varias maneras de hablar del **futuro**.', { paras: [['I am seeing the doctor at four.'], ['I am going to study medicine.'], ['I think it will be easy.'], ['If it rains, I will stay.']] }, [
      ['Con hora fijada: «am seeing».', { luz: [0], nota: { 0: 'cita' } }],
      ['Un plan: «going to».', { luz: [1], nota: { 1: 'plan' } }],
      ['Lo que se cree: «will».', { luz: [2], nota: { 2: 'predicción' } }],
      ['Después de «if» va presente; en la otra parte, «will».', { luz: [3], nota: { 3: 'condición' } }],
      ['Nunca «if it will rain».', {}],
    ], 'Cita: am -ing. Plan: going to. Predicción: will. If + presente.'),
    xpHaz('hoja', '«If you ___ the red fruits, the coffee will taste good.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['pick'], ['will pick'], ['picked']], pista: 'Después de «if» no va «will».' }, '«If» con presente y «will» en la otra parte.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nobody ___ this door for years.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['opened'], ['has opened'], ['have opened']], pista: '«For years» llega hasta hoy y «nobody» va en singular.' }, '«Nobody» va con «has».')],
], 'Mira la palabra de tiempo, la acción larga y la condición.');

xpLec('icf-en-gramatica-2', [
  ['In, on, at',
    xpMira('hoja', 'Empecemos por la idea: de lo más **grande** a lo más **pequeño**: in, on, at.', { paras: [['in', 'July', 'in the garage'], ['on', 'Monday', 'on the table'], ['at', 'six o\'clock', 'at the door']] }, [
      ['«In»: un mes, un año, un lugar cerrado.', { luz: [0, 1, 2], nota: { 0: 'grande' } }],
      ['«On»: un día o una superficie.', { luz: [3, 4, 5], nota: { 1: 'mediano' } }],
      ['«At»: una hora o un punto.', { luz: [6, 7, 8], nota: { 2: 'pequeño' } }],
      ['«From… to» va de un punto a otro.', {}],
      ['«During» con un evento; «for» con una duración.', {}],
    ], 'In: mes o adentro. On: día o encima. At: hora o punto.'),
    xpHaz('hoja', 'Pon al margen la palabra que falta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['on', 'at', 'in'], meta: [2, 1, 0], paras: [['___ December'], ['___ half past nine'], ['___ Saturday']], pista: 'Alguna no va ahí: mes, hora o día.' }, 'Mes con in, hora con at y día con on.')],
  ['¿Se puede contar?',
    xpMira('hoja', 'Segunda idea: **many** y **a few** cuentan; **much** y **a little**, no.', { paras: [['three apples', 'many apples', 'a few apples'], ['some water', 'much water', 'a little water']] }, [
      ['Se puede decir tres manzanas: se cuentan.', { luz: [0] }],
      ['Muchas: «many». Unas pocas: «a few».', { luz: [1, 2], nota: { 0: 'se cuentan' } }],
      ['No se dice «three waters» al medir agua.', { luz: [3] }],
      ['Mucha: «much». Un poco: «a little».', { luz: [4, 5], nota: { 1: 'no se cuenta' } }],
      ['Money, time, space y work tampoco se cuentan.', {}],
    ], 'Cuenta: many, a few. No se cuenta: much, a little.'),
    xpHaz('hoja', '«There isn\'t ___ milk, but there are ___ eggs.» Subraya las **dos**, en la pareja correcta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['many / a little'], ['much / a few'], ['a few / much']], pista: 'La leche no se cuenta; los huevos, sí.' }, 'Leche con much y huevos con a few.')],
  ['Unir ideas',
    xpMira('hoja', 'Tercera idea: la palabra que une dice **cómo** se relacionan.', { paras: [['It rained,', 'so', 'we stayed.'], ['We stayed', 'because', 'it rained.'], ['Although', 'it rained,', 'we went.'], ['It rained,', 'but', 'we went.']] }, [
      ['«So» trae el resultado.', { luz: [1], nota: { 0: 'resultado' } }],
      ['«Because» trae la causa.', { luz: [4], nota: { 1: 'causa' } }],
      ['«Although»: pasó lo que no se esperaba.', { luz: [6], nota: { 2: 'a pesar de' } }],
      ['Y «but» contrasta las dos ideas.', { luz: [10], nota: { 3: 'contraste' } }],
      ['Al revés cambia todo: «so» no es «because».', { luz: [1, 4] }],
    ], 'So: resultado. Because: causa. Although y but: contraste.'),
    xpHaz('hoja', '«___ he was tired, he finished the race.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Although'], ['Because'], ['So']], pista: 'Estaba cansado y aun así terminó.' }, 'No se esperaba que terminara.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«I looked in the room, but there wasn\'t ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['nobody'], ['somebody'], ['anybody']], pista: '«Wasn\'t» ya niega: no se niega dos veces.' }, 'En negación va «anybody».')],
], 'Lugar y tiempo, lo que se cuenta y lo que une.');

xpLec('icf-en-gramatica-3', [
  ['Más que',
    xpMira('hoja', 'Empecemos por la idea: las palabras **cortas** llevan -er; las **largas**, more.', { paras: [['cold', 'colder than'], ['big', 'bigger than'], ['happy', 'happier than'], ['expensive', 'more expensive than']] }, [
      ['Corta: se agrega -er y «than».', { luz: [0, 1] }],
      ['A veces se dobla la última letra.', { luz: [2, 3] }],
      ['Si termina en -y, cambia a -ier.', { luz: [4, 5] }],
      ['Si es larga, va «more» adelante.', { luz: [6, 7], nota: { 3: 'larga' } }],
      ['Nunca las dos: «more colder» no existe.', {}],
    ], 'Corta: -er than. Larga: more… than. Nunca las dos juntas.'),
    xpHaz('hoja', '«This bag is ___ than mine.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['more heavy'], ['heavier'], ['heaviest']], pista: 'Termina en -y y compara dos.' }, '«Heavy» pasa a «heavier».')],
  ['Igual o menos',
    xpMira('hoja', 'Segunda idea: «as… as» es **tan como**; con «not», es **menos**.', { paras: [['Leo is as tall as Ana.'], ['Leo is not as tall as Ana.'], ['Leo is shorter than Ana.']] }, [
      ['Tan alto como: iguales.', { luz: [0], nota: { 0: 'iguales' } }],
      ['No tan alto como: es menos.', { luz: [1], nota: { 1: 'menos' } }],
      ['Dice lo mismo que esta.', { luz: [1, 2], nota: { 2: 'lo mismo' } }],
      ['«Less… than» también: less tired than.', {}],
      ['Entre «as» y «as» no va -er.', { luz: [0] }],
    ], 'As… as: igual. Not as… as: menos.'),
    xpHaz('hoja', '«The train isn\'t as fast as the plane.» Subraya lo que dice **lo mismo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['The train is faster.'], ['They are equally fast.'], ['The plane is faster.']], pista: '¿Cuál de los dos es menos rápido?' }, 'El tren es menos rápido: el avión es más.')],
  ['El más de todos',
    xpMira('hoja', 'Tercera idea: para el **primero de todos** va «the» con -est o most.', { paras: [['the coldest month'], ['the most expensive house'], ['the best friend'], ['the worst day']] }, [
      ['Corta: «the» y -est.', { luz: [0], nota: { 0: 'el más frío' } }],
      ['Si es larga, va «the most».', { luz: [1], nota: { 1: 'la más cara' } }],
      ['«Good» cambia: better, the best.', { luz: [2], nota: { 2: 'el mejor' } }],
      ['«Bad» también: worse, the worst.', { luz: [3], nota: { 3: 'el peor' } }],
      ['Pista: «in the world», «of all», «of my life».', {}],
    ], 'The + -est o the most. Good: best. Bad: worst.'),
    xpHaz('hoja', '«It was ___ film of the year.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['the best'], ['better'], ['the more good']], pista: '«Of the year» escoge entre todas.' }, 'Entre todas: «the best».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Ana is taller than Leo. Leo is as tall as Sam.» Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sam is the tallest.'], ['Ana is taller than Sam.'], ['Leo is taller than Sam.']], pista: 'Leo y Sam son iguales. ¿Y Ana?' }, 'Si Leo y Sam son iguales, Ana es más alta que los dos.')],
], 'Dos se comparan con than, iguales con as… as y el primero con the.');
;
//#archivo js/explora-icf-en-3-pasos.js
// Preicfes · Inglés, mundo 3 «Gramática en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (un texto con huecos, A–D).
{
  xpAmplia('icf-en-gramatica-1', {
    conecta: 'icf-en-avisos-2',
    desde: [
      ['Desde cero: el verbo cambia con el tiempo',
        xpMira('hoja', 'Antes de todo: en inglés el **mismo verbo** cambia un poquito según el día del que hablas.', { paras: [['Today', 'I walk', 'to school.'], ['Yesterday', 'I walked', 'to school.'], ['Tomorrow', 'I will walk', 'to school.']] }, [
          ['En el mundo de los verbos viste «-ed» y «went»: así se cuenta el pasado.', {}],
          ['Aquí se arma la idea completa: el verbo cambia según el día.', {}],
          ['Hoy: «walk», el verbo tal cual.', { luz: [0, 1], nota: { 0: 'presente' } }],
          ['Ayer: se le pega «-ed» y queda «walked».', { luz: [3, 4], nota: { 1: 'pasado' } }],
          ['Mañana: «will» adelante y el verbo tal cual.', { luz: [6, 7], nota: { 2: 'futuro' } }],
          ['Algunos verbos son irregulares: go se vuelve went; buy, bought.', {}],
        ], 'Presente tal cual, pasado con -ed o irregular, futuro con will.'),
        xpHaz('hoja', '«Last Saturday we ___ to the river.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['go'], ['went'], ['will go']], pista: '«Last Saturday» ya pasó, y «go» es irregular.' }, '«Went» es el pasado de go.')],
    ],
    despues: [
      ['Más difícil: became o become, still o already',
        xpMira('hoja', 'Un paso más: formas **casi iguales** que se ponen juntas para confundir.', { paras: [['She became a doctor in May.'], ['She has become a doctor.'], ['He is still sleeping.'], ['He has already left.']] }, [
          ['Formas casi iguales: por eso aparecen juntas en las opciones.', {}],
          ['«Became» es pasado, con un momento cerrado como «in May».', { luz: [0], nota: { 0: 'pasado' } }],
          ['Con «has» va «become», la tercera forma, que no cambia.', { luz: [1], nota: { 1: 'has + become' } }],
          ['«Still» es todavía: la acción sigue pasando.', { luz: [2], nota: { 2: 'todavía' } }],
          ['«Already» es ya: pasó antes de lo que se esperaba.', { luz: [3], nota: { 3: 'ya' } }],
        ], 'Became con fecha; has become con has. Still: todavía. Already: ya.'),
        xpHaz('hoja', '«It\'s noon and my brother is ___ in bed.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['already'], ['still'], ['became']], pista: 'A mediodía sigue en la cama: ¿ya o todavía?' }, '«Still» dice que sigue en la cama.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **texto con huecos** y cuatro formas del mismo verbo.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['My grandfather ___ a farmer when he was twenty.'], ['become'], ['became'], ['has become'], ['becoming']] }, [
        ['Un hueco y cuatro formas del verbo «become», volverse.', { luz: [0] }],
        ['«When he was twenty» es un momento cerrado del pasado.', { luz: [0] }],
        ['«Become» y «becoming» no están en pasado.', { luz: [1, 4], nota: { 1: 'no', 4: 'no' } }],
        ['«Has become» llega hasta hoy: no va con «when he was».', { luz: [3], nota: { 3: 'trampa' } }],
        ['«Became» es el pasado simple: esa completa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Busca la palabra de tiempo y escoge la forma que va con ella.'),
      xpHaz('hoja', '«I ___ my homework. Can I watch TV now?» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['still do'], ['have already done'], ['will do yesterday'], ['am doing last week']], pista: 'Ya terminó: por eso pide ver televisión. Mira «already».' }, '«Have already done»: ya la terminó.')],
    cierre: 'Mira la palabra de tiempo, la forma del verbo y cuidado con became, still y already.',
  });

  xpAmplia('icf-en-gramatica-2', {
    conecta: 'icf-en-gramatica-1',
    desde: [
      ['Desde cero: las palabras pequeñas de lugar',
        xpMira('hoja', 'Antes de todo: unas **palabras pequeñas** dicen dónde está algo.', { paras: [['in', 'dentro'], ['on', 'encima'], ['under', 'debajo'], ['next to', 'al lado']] }, [
          ['En la lección anterior viste que la palabra de tiempo escoge el verbo.', {}],
          ['Ahora, palabras pequeñas que dicen dónde está algo.', {}],
          ['«In» es dentro: el celular está in the bag.', { luz: [0], nota: { 0: 'dentro' } }],
          ['«On» es encima: el libro está on the table.', { luz: [2], nota: { 1: 'encima' } }],
          ['«Under» es debajo y «next to», al lado.', { luz: [4, 6] }],
          ['Se llaman preposiciones y casi nunca se traducen palabra por palabra.', {}],
        ], 'In dentro, on encima, under debajo, next to al lado.'),
        xpHaz('hoja', '«My phone is ___ my bag. I have to open it to get it.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['on'], ['in'], ['next to']], pista: 'Para sacarlo tiene que abrir el bolso.' }, 'Si hay que abrirlo, está dentro: in.')],
    ],
    despues: [
      ['Más difícil: few o little, who, where o which',
        xpMira('hoja', 'Un paso más: parejas que el examen pone juntas para **confundir**.', { paras: [['few', 'friends'], ['little', 'money'], ['the man', 'who', 'cooks'], ['the town', 'where', 'I live'], ['the bike', 'which', 'I bought']] }, [
          ['«Few» va con lo que se cuenta: pocos amigos.', { luz: [0, 1], nota: { 0: 'se cuenta' } }],
          ['«Little» va con lo que no se cuenta: poca plata.', { luz: [2, 3], nota: { 1: 'no se cuenta' } }],
          ['Para unir ideas, «who» se usa con personas.', { luz: [5], nota: { 2: 'persona' } }],
          ['«Where» se usa con lugares.', { luz: [8], nota: { 3: 'lugar' } }],
          ['Y «which» se usa con cosas.', { luz: [11], nota: { 4: 'cosa' } }],
        ], 'Few cuenta y little no. Who persona, where lugar, which cosa.'),
        xpHaz('hoja', '«This is the café ___ we met.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['who'], ['where'], ['which']], pista: 'El café es un lugar donde pasó algo.' }, 'Un lugar donde pasó algo: where.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen el hueco se decide con **toda la oración**: gramática y sentido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['There were ___ people at the concert, so we got good seats.'], ['few'], ['little'], ['much'], ['a lot of']] }, [
        ['El texto tiene un hueco; la pista está en el resto de la oración.', { luz: [0] }],
        ['«People» se cuenta: «little» y «much» quedan fuera.', { luz: [2, 3], nota: { 2: 'no cuenta', 3: 'no cuenta' } }],
        ['«A lot of» encaja en gramática, pero con mucha gente no hay buenos puestos.', { luz: [4], nota: { 4: 'sin sentido' } }],
        ['«Few»: poca gente, por eso hubo buenos puestos.', { luz: [1], nota: { 1: 'sirve' } }],
        ['Revisa dos cosas: la gramática y el sentido de toda la oración.', {}],
      ], 'Gramática y sentido: la opción correcta cumple las dos.'),
      xpHaz('hoja', '«My aunt, ___ lives in Pasto, sends us coffee every month.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['where'], ['which'], ['who'], ['when']], pista: '¿El hueco habla de una persona, de un lugar o de una cosa?' }, '«My aunt» es una persona: who.')],
    cierre: 'Preposiciones de lugar y tiempo, few o little, who, where o which y el conector justo.',
  });

  xpAmplia('icf-en-gramatica-3', {
    conecta: 'icf-en-gramatica-2',
    desde: [
      ['Desde cero: palabras que describen',
        xpMira('hoja', 'Antes de comparar hace falta un **adjetivo**: la palabra que dice cómo es algo.', { paras: [['a', 'big', 'house'], ['a', 'fast', 'car'], ['an', 'old', 'man']] }, [
          ['En la lección anterior viste palabras pequeñas como in, few y who.', {}],
          ['Para comparar hace falta primero un adjetivo: dice cómo es algo.', {}],
          ['«Big» es grande y va antes de la cosa: a big house.', { luz: [1] }],
          ['Al revés del español: no se dice «a house big».', { luz: [0, 1, 2] }],
          ['«Fast» es rápido y «old» es viejo.', { luz: [4, 7] }],
          ['Los adjetivos no cambian en plural: two big houses.', {}],
        ], 'El adjetivo dice cómo es algo y va antes de la cosa, sin plural.'),
        xpHaz('hoja', 'Subraya la frase bien escrita.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['a dog black'], ['a black dog'], ['a blacks dogs']], pista: 'El adjetivo va antes y no lleva s.' }, '«Black» va antes de «dog»: a black dog.')],
    ],
    despues: [
      ['Más difícil: el doble y la mitad',
        xpMira('hoja', 'Un paso más: comparaciones con **números** que se dicen de varias maneras.', { paras: [['Juice A: 2 000 pesos'], ['Juice B: 4 000 pesos'], ['B is twice as expensive as A.'], ['A is cheaper than B.'], ['A is half the price of B.']] }, [
          ['Dos jugos: A cuesta 2 000 pesos y B cuesta 4 000.', { luz: [0, 1] }],
          ['«Twice as expensive as»: B cuesta el doble.', { luz: [2], nota: { 2: 'el doble' } }],
          ['«Cheaper than» dice lo mismo, mirado desde el otro jugo.', { luz: [3], nota: { 3: 'más barato' } }],
          ['«Half the price»: A cuesta la mitad.', { luz: [4], nota: { 4: 'la mitad' } }],
          ['Tres frases distintas y una comparación: mira quién es el sujeto.', {}],
        ], 'Twice as… as: el doble. Half: la mitad. Cambiar el sujeto voltea la palabra.'),
        xpHaz('hoja', 'Sara tiene 16 años y Tomás, 8. Subraya la que es **cierta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tomás is older than Sara.'], ['Sara is twice as old as Tomás.'], ['Sara is as old as Tomás.']], pista: '16 es el doble de 8.' }, 'Sara tiene el doble de años que Tomás.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen aparecen **cuatro formas** del mismo adjetivo y un solo hueco.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Bogotá is ___ than Cartagena in December.'], ['cold'], ['colder'], ['more cold'], ['the coldest']] }, [
        ['Un hueco y cuatro formas del mismo adjetivo: típico de esta parte.', { luz: [0] }],
        ['«Than» avisa que se comparan dos ciudades.', { luz: [0] }],
        ['«Cold» sola no compara nada.', { luz: [1], nota: { 1: 'no compara' } }],
        ['«More cold» mezcla dos reglas, y «cold» es corta.', { luz: [3], nota: { 3: 'trampa' } }],
        ['«The coldest» es para el primero de todos, no para dos.', { luz: [4], nota: { 4: 'de todos' } }],
        ['«Colder than» es la que completa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Than pide -er o more; the pide -est o most; nunca las dos.'),
      xpHaz('hoja', '«Of all my friends, Juan is ___ person.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['the funniest'], ['funnier'], ['more funny'], ['the most funniest']], pista: '«Of all» escoge entre todos, y «funny» termina en -y.' }, 'Entre todos: the funniest.')],
    cierre: 'Adjetivo antes de la cosa; -er o more con than; the -est o the most entre todos.',
  });
}
;
//#archivo js/explora-icf-en-4.js
// Preicfes · Inglés, mundo 4 «Textos Cortos» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-corto-1', [
  ['¿Quién le escribe a quién?',
    xpMira('hoja', 'Empecemos por la idea: mira el **saludo** y la **firma** antes de leer.', { paras: [['Dear Ms Gil,', 'thank you for the books.', 'Regards, Omar'], ['Hi Tina!', 'See you at six.', 'Love, Dad']] }, [
      ['«Dear Ms Gil»: se le escribe a ella, con respeto.', { luz: [0], nota: { 0: 'formal' } }],
      ['«Regards, Omar»: escribe Omar.', { luz: [2] }],
      ['«Hi Tina!» y «Love, Dad» son de familia.', { luz: [3, 5], nota: { 1: 'informal' } }],
      ['El del saludo recibe; el de la firma escribe.', { luz: [0, 2] }],
      ['Con eso ya sabes quién es «I» y quién es «you».', {}],
    ], 'Saludo: quien recibe. Firma: quien escribe.'),
    xpHaz('hoja', '«Dear Coach, I can\'t come tomorrow. Regards, Nina.» Subraya quién **no puede ir**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The coach'], ['Nina'], ['Both']], pista: 'Quien firma es «I».' }, '«I» es Nina, que firma.')],
  ['¿Para qué?',
    xpMira('hoja', 'Segunda idea: un mensaje corto siempre **quiere algo**.', { paras: [['Could you bring a chair?'], ['The shop is closed today.'], ['Would you like to come?'], ['Thanks for the cake!']] }, [
      ['«Could you…?» pide un favor.', { luz: [0], nota: { 0: 'pide' } }],
      ['Decir que está cerrado es avisar.', { luz: [1], nota: { 1: 'avisa' } }],
      ['«Would you like…?» invita a alguien.', { luz: [2], nota: { 2: 'invita' } }],
      ['«Thanks for» agradece algo que ya pasó.', { luz: [3], nota: { 3: 'agradece' } }],
      ['Con el propósito claro, lo demás son detalles.', {}],
    ], 'Pide, avisa, invita o agradece.'),
    xpHaz('hoja', 'Pon al margen el propósito.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['invita', 'avisa', 'pide'], meta: [2, 0, 1], paras: [['Can you feed the cat, please?'], ['Would you like to have dinner with us?'], ['The meeting is now at four.']], pista: 'Alguna no va ahí: busca «can you», «would you like» y un dato nuevo.' }, 'Pide, invita y avisa.')],
  ['Los datos y lo que se entiende',
    xpMira('hoja', 'Tercera idea: subraya **qué hacer y cuándo**, y une dos datos.', { paras: [['Grandma doesn\'t eat sugar.'], ['Please buy her cake', 'at the new bakery,', 'not at Luigi\'s.']] }, [
      ['Qué hay que comprar: un pastel.', { luz: [1] }],
      ['Dónde: en la panadería nueva.', { luz: [2], nota: { 1: 'dónde' } }],
      ['Y dónde no: «not at Luigi\'s».', { luz: [3] }],
      ['Une los datos: ella no come azúcar.', { luz: [0, 2] }],
      ['Se entiende que la nueva vende pastel sin azúcar.', {}],
    ], 'Qué, dónde, cuándo; y une dos datos para entender más.'),
    xpHaz('hoja', '«Wear your boots. It rained all night and we are walking to the farm.» Subraya lo que se entiende.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['The road is muddy.'], ['The farm is closed.'], ['They are going by car.']], pista: 'Une la lluvia, las botas y que van a pie.' }, 'Llovió, van a pie y piden botas: hay barro.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Hi Leo, the film starts at 7, not 8. Don\'t eat before: we are having pizza after. Ana». Subraya lo que Leo **debe hacer**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Eat at home'], ['Arrive at eight'], ['Arrive before seven']], pista: 'Cambió la hora y hay comida después.' }, 'La película empieza a las siete y comerán después.')],
], 'Quién, para qué, qué hacer y cuándo.');

xpLec('icf-en-corto-2', [
  ['La idea de todo el texto',
    xpMira('hoja', 'Empecemos por la idea: la **idea principal** sirve para todo el texto.', { letras: ['1', '2', '3'], paras: [['Rosa makes toys from old bottles.'], ['Children bring her the bottles on Fridays.'], ['Last year she made 300 toys.']] }, [
      ['El primer renglón presenta a Rosa y sus juguetes.', { luz: [0] }],
      ['El segundo dice de dónde salen las botellas.', { luz: [1], nota: { 1: 'detalle' } }],
      ['El tercero dice cuántos hizo.', { luz: [2], nota: { 2: 'detalle' } }],
      ['Lo común: una mujer convierte botellas en juguetes.', { luz: [0], nota: { 0: 'idea' } }],
      ['«300 toys» es cierto, pero no es la idea.', { luz: [2] }],
    ], 'La idea principal cubre todo; un detalle, solo una parte.'),
    xpHaz('hoja', '«The old cinema is a school now. Students paint where the seats were. The screen is a map.» Subraya la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The screen is a map.'], ['A cinema became a school.'], ['Students like painting.']], pista: 'Debe servir para las tres oraciones.' }, 'Todo el texto habla de un cine que hoy es escuela.')],
  ['Correct, wrong, doesn\'t say',
    xpMira('hoja', 'Segunda idea: **wrong** es que el texto dice lo contrario; **doesn\'t say**, que no lo menciona.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Tom has a small boat. He fishes every morning.'], ['Tom fishes every day.'], ['Tom\'s boat is big.'], ['Tom has a brother.']] }, [
      ['«Every morning» es todos los días: correcto.', { luz: [0, 1], nota: { 1: 'correct' } }],
      ['Dice «small» y aquí «big»: lo contrario.', { luz: [0, 2], nota: { 2: 'wrong' } }],
      ['Del hermano no dice nada.', { luz: [3], nota: { 3: 'doesn\'t say' } }],
      ['Aunque pueda ser verdad, no está en el texto.', { luz: [3] }],
      ['Señala la oración; si no puedes, no lo dice.', {}],
    ], 'Correct: está. Wrong: dice lo contrario. Doesn\'t say: no está.'),
    xpHaz('hoja', 'Texto: «Lia works at night and sleeps in the morning. She has two cats». Pon al margen.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['doesn\'t say', 'correct', 'wrong'], meta: [2, 0, 1], paras: [['Lia works in the morning.'], ['Lia is a nurse.'], ['Lia has pets.']], pista: 'Alguna no va ahí: busca la oración que lo dice o lo niega.' }, 'De día duerme, no dice el oficio y los gatos son mascotas.')],
  ['La palabra por el contexto',
    xpMira('hoja', 'Tercera idea: si no conoces una palabra, **mira lo que la rodea**.', { paras: [['The bag was so heavy', 'that two men', 'could not lift it.'], ['She was exhausted:', 'she slept for ten hours.']] }, [
      ['¿«Heavy»? Dos hombres no pudieron con la bolsa.', { luz: [0, 1] }],
      ['Entonces «heavy» es pesada.', { luz: [0], nota: { 0: 'pesada' } }],
      ['¿«Exhausted»? Durmió diez horas.', { luz: [3, 4] }],
      ['Entonces es muy cansada.', { luz: [3], nota: { 1: 'muy cansada' } }],
      ['Cambia la palabra por la tuya y mira si suena.', {}],
    ], 'Lee antes y después: el contexto la explica.'),
    xpHaz('hoja', '«The soup was tasteless, so he added salt and lemon.» Subraya lo que significa «tasteless».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['sin sabor'], ['muy caliente'], ['deliciosa']], pista: '¿Por qué alguien agrega sal y limón?' }, 'Le agrega sal y limón porque no sabe a nada.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«They thought few people would come, so they brought ten chairs. People sat on the floor.» Subraya lo que se entiende.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Nobody came.'], ['More than ten people came.'], ['The chairs were broken.']], pista: '¿Por qué se sentarían en el piso?' }, 'Faltaron sillas: llegaron más de diez.')],
], 'La idea de todo, lo que se puede señalar y la palabra por su contexto.');
;
//#archivo js/explora-icf-en-4-pasos.js
// Preicfes · Inglés, mundo 4 «Textos Cortos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde
// cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (lectura literal, A–D). Nota dibujada con XLAB.
{
  const X = XLAB;
  // Una nota pegada sobre la mesa; v.s, v.m y v.f ponen los rótulos del saludo, el mensaje y la firma.
  const nota = v => X.foto(X.aviso(70, 26, 170, 124, ['Hi Carla,', 'I\'m at the bank.', 'Back in ten minutes.', 'Pedro'], 'papel') +
    (v.s ? X.rot(292, 54, 'saludo', 'oscuro') : '') + (v.m ? X.rot(292, 92, 'mensaje', 'oscuro') : '') + (v.f ? X.rot(292, 128, 'firma', 'oscuro') : ''), 200, 'mesa');

  xpAmplia('icf-en-corto-1', {
    conecta: 'icf-en-dialogos-2',
    desde: [
      ['Desde cero: qué es un mensaje corto',
        xpMira('dibujo', 'Antes de todo: un **mensaje corto** es una nota, un chat o un correo de pocas líneas.', { dib: nota, v: {}, alto: 200 }, [
          ['En la lección de cortesía viste que «could you» pide un favor.', {}],
          ['Un mensaje corto es una nota, un chat o un correo de pocas líneas.', {}],
          ['Arriba va el saludo: a quién se le escribe.', { s: 1 }],
          ['En el medio, el mensaje: qué pasa o qué se pide.', { s: 1, m: 1 }],
          ['Abajo va la firma: quién escribe.', { s: 1, m: 1, f: 1 }],
          ['Pedro avisa que vuelve pronto: esta vez no pide nada.', { s: 1, m: 1, f: 1 }],
        ], 'Saludo, mensaje y firma: tres partes que se leen en segundos.'),
        xpHaz('hoja', 'En esa nota, subraya **quién** vuelve en diez minutos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Carla'], ['Pedro'], ['The bank']], pista: 'Mira quién habla en primera persona, con «I».' }, '«I» es quien firma: Pedro.')],
    ],
    despues: [
      ['Más difícil: el dato que cambia',
        xpMira('hoja', 'Un paso más: muchos mensajes **corrigen** algo. Hay un dato viejo y uno nuevo.', { paras: [['The meeting is on Tuesday,', 'not Monday.'], ['Bring juice', 'instead of soda.'], ['Room 5 is closed;', 'we\'ll use Room 8.']] }, [
          ['Muchos mensajes corrigen algo: hay un dato viejo y uno nuevo.', {}],
          ['«Not Monday» tacha el dato viejo: la reunión es el martes.', { luz: [0], tacha: [1], nota: { 0: 'martes' } }],
          ['«Instead of» es en vez de: jugo, no gaseosa.', { luz: [2], tacha: [3], nota: { 1: 'jugo' } }],
          ['Un salón cerrado y otro que lo reemplaza: el 8.', { luz: [5], tacha: [4], nota: { 2: 'salón 8' } }],
          ['La pregunta casi siempre busca el dato nuevo.', {}],
        ], 'Not, instead of y closed marcan el dato viejo: responde con el nuevo.'),
        xpHaz('hoja', '«Dinner is at Grandma\'s, not at our house. Come at 7 instead of 6.» Subraya lo que es **cierto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Dinner is at home at 6.'], ['Dinner is at Grandma\'s at 7.'], ['Dinner is at Grandma\'s at 6.']], pista: 'Quédate con el dato nuevo en los dos casos.' }, 'Donde la abuela y a las siete: los datos nuevos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen lees un mensaje corto y escoges la frase que **coincide** con él.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Hi Sam, the pool is closed today. Let\'s play tennis at 4. Bring your racket. Kim'], ['Kim wants to swim today.'], ['Kim invites Sam to play tennis.'], ['Sam must buy a racket.'], ['The tennis court is closed.']] }, [
        ['Pregunta: ¿para qué escribe Kim? La respuesta está en el texto.', { luz: [0] }],
        ['La A dice nadar, pero la piscina está cerrada: al revés.', { luz: [1], nota: { 1: 'al revés' } }],
        ['La C cambia «bring» por «buy»: traer no es comprar.', { luz: [3], nota: { 3: 'cambia' } }],
        ['La D pone «closed» en otro lugar: lo cerrado es la piscina.', { luz: [4], nota: { 4: 'cambia' } }],
        ['La B: invita a jugar tenis a las cuatro.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Compara cada opción con el texto: una palabra cambiada la vuelve falsa.'),
      xpHaz('hoja', '«Mum, I\'m at Lina\'s to study. Her dad will drive me home at 9. Don\'t wait for dinner. Eva» Subraya lo cierto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Eva will eat at home.'], ['Lina\'s dad will take Eva home.'], ['Eva will walk home at 9.'], ['Mum must pick Eva up.']], pista: 'Busca quién maneja y si Eva come en casa.' }, 'El papá de Lina la lleva a las nueve.')],
    cierre: 'Quién escribe, para qué, el dato nuevo y cada opción comparada con el texto.',
  });

  xpAmplia('icf-en-corto-2', {
    conecta: 'icf-en-corto-1',
    desde: [
      ['Desde cero: tema, idea y detalle',
        xpMira('hoja', 'Antes de todo: tres palabras para hablar de un texto: **tema**, **detalle** e **idea principal**.', { paras: [['My street has a new garden.'], ['Neighbours planted tomatoes.'], ['Kids water them after school.']] }, [
          ['En la lección anterior viste que un mensaje corto quiere algo.', {}],
          ['Un texto tiene un tema: de qué habla, en dos o tres palabras.', {}],
          ['Aquí el tema es un jardín nuevo en la calle.', { luz: [0], nota: { 0: 'tema' } }],
          ['Las demás oraciones dan detalles: quién siembra y quién riega.', { luz: [1, 2], nota: { 1: 'detalle', 2: 'detalle' } }],
          ['La idea principal junta todo: los vecinos cuidan un jardín nuevo.', { luz: [0, 1, 2] }],
        ], 'Tema: de qué habla. Detalle: un dato. Idea principal: todo junto.'),
        xpHaz('hoja', 'En ese texto, subraya un **detalle**, no la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The neighbours look after a new garden.'], ['Kids water the plants after school.'], ['The street has a garden now.']], pista: 'Un detalle es un solo dato: quién, cuándo o cuánto.' }, 'Regar después del colegio es solo un dato.')],
    ],
    despues: [
      ['Más difícil: lo cierto que el texto no dice',
        xpMira('hoja', 'Un paso más: una opción puede ser **verdad en la vida** y no estar en el texto.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Coffee grows well in the mountains of Caldas.'], ['Colombia sells coffee to other countries.'], ['Caldas has mountains.'], ['Coffee only grows in Caldas.']] }, [
          ['Trampa frecuente: una opción cierta en la vida, pero ausente del texto.', { luz: [0] }],
          ['La a es verdad, pero aquí nadie habla de vender afuera.', { luz: [1], nota: { 1: 'doesn\'t say' } }],
          ['La b sale de «the mountains of Caldas».', { luz: [2], nota: { 2: 'correct' } }],
          ['La c exagera: «grows well» no es «solo crece ahí».', { luz: [3], nota: { 3: 'exagera' } }],
          ['Responde con el texto en la mano, no con lo que sabes.', {}],
        ], 'Si no lo puedes señalar en el texto, no lo dice, aunque sea cierto.'),
        xpHaz('hoja', 'Texto: «Owls hunt at night and sleep during the day.» Subraya lo que el texto **sí** dice.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Owls are birds.'], ['Owls are awake at night.'], ['Owls eat mice.']], pista: 'Dos son ciertas en la vida, pero el texto no las menciona.' }, '«Hunt at night» dice que de noche están despiertos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **de qué trata** el texto: una sola opción lo cubre entero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Diana teaches dance in her garage. At first, two girls came. Now forty children learn salsa there every week.'], ['Forty children.'], ['A garage that Diana built.'], ['A dance class that grew.'], ['Salsa music in Colombia.']] }, [
        ['Pregunta: ¿de qué trata el texto? Una opción cubre todo.', { luz: [0] }],
        ['La A es un número cierto, pero es solo un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La B inventa: el texto no dice que ella construyó el garaje.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['La D es demasiado amplia: habla de todo un país.', { luz: [4], nota: { 4: 'muy amplia' } }],
        ['La C junta el inicio y el ahora: una clase que creció.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'La idea principal no es un detalle, no inventa y no es más amplia que el texto.'),
      xpHaz('hoja', '«Mateo found an old bike in the street. He fixed it and gave it to his neighbour.» ¿De qué trata? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Old bikes in the city.'], ['A boy who repairs a bike and gives it away.'], ['Mateo\'s neighbour.'], ['How to fix a bike.']], pista: 'Busca la que cubre todo el texto: ni más amplia ni solo un detalle.' }, 'La B junta encontrar, arreglar y regalar.')],
    cierre: 'La idea cubre todo, el detalle es una parte y lo que no se señala, el texto no lo dice.',
  });
}
;
//#archivo js/explora-icf-en-5.js
// Preicfes · Inglés, mundo 5 «Textos Largos» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-largo-1', [
  ['Primero, de qué trata',
    xpMira('hoja', 'Empecemos por la idea: no leas todo de una vez; mira **título y primeras oraciones**.', { letras: ['título', '1', '2', '3'], paras: [['The doctor who travels by canoe'], ['Dr Mena visits twelve villages.'], ['Her canoe is also a small hospital.'], ['Last year she built a radio.']] }, [
      ['El título: una doctora que viaja en canoa.', { luz: [0] }],
      ['Párrafo 1: adónde va.', { luz: [1], nota: { 1: 'where' } }],
      ['Párrafo 2: con qué trabaja.', { luz: [2], nota: { 2: 'what with' } }],
      ['Párrafo 3: qué hizo después.', { luz: [3], nota: { 3: 'what next' } }],
      ['Ya tienes un mapa: sabes dónde buscar.', {}],
    ], 'Título y primeras oraciones: un mapa del texto.'),
    xpHaz('hoja', '«How does she talk to the villages?». Subraya dónde buscarías.', { modo: 'toca', letras: ['1', '2', '3'], meta: [2], paras: [['Dr Mena visits twelve villages.'], ['Her canoe is also a small hospital.'], ['Last year she built a radio.']], pista: '¿Cuál habla de un aparato para comunicarse?' }, 'La radio sirve para hablar con las veredas.')],
  ['La misma idea, otras palabras',
    xpMira('hoja', 'Segunda idea: la pregunta usa **otras palabras** que el texto.', { paras: [['She used to live in Cali.'], ['In the past, her home was Cali.'], ['The bus no longer stops here.'], ['The bus doesn\'t stop here any more.']] }, [
      ['«Used to live»: antes vivía, ya no.', { luz: [0], nota: { 0: 'antes' } }],
      ['«In the past» dice lo mismo.', { luz: [1], nota: { 1: 'igual' } }],
      ['«No longer»: ya no.', { luz: [2], nota: { 2: 'ya no' } }],
      ['«Any more», con «doesn\'t», también es ya no.', { luz: [3], nota: { 3: 'igual' } }],
      ['Busca la idea, no la misma palabra.', {}],
    ], 'Used to: antes. No longer y not any more: ya no.'),
    xpHaz('hoja', '«Tim gave up coffee in May.» Subraya la que dice lo mismo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tim started to drink coffee in May.'], ['Tim stopped drinking coffee in May.'], ['Tim sold coffee in May.']], pista: '«Give up» es dejar de hacer algo.' }, '«Gave up» es dejó: «stopped».')],
  ['Detalle o idea',
    xpMira('hoja', 'Tercera idea: una opción puede ser **cierta** y no ser la **idea principal**.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Ema repairs toys. She mends forty a week and gives them to schools.'], ['Ema gives repaired toys to schools.'], ['Ema mends forty toys.'], ['Ema sells toys.']] }, [
      ['Esto cuenta el texto.', { luz: [0] }],
      ['Esta lo cubre todo: idea principal.', { luz: [0, 1], nota: { 1: 'main idea' } }],
      ['Esta es cierta, pero es una parte.', { luz: [2], nota: { 2: 'detail' } }],
      ['Esta cambia la verdad.', { luz: [3], tacha: [3], nota: { 3: 'wrong' } }],
      ['Cierta no es lo mismo que principal.', {}],
    ], 'La principal cubre todo; el detalle, una parte.'),
    xpHaz('hoja', '«The lake was dirty. Neighbours cleaned it in two years. Now there are fish.» Subraya la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['There are fish.'], ['It took two years.'], ['Neighbours brought a lake back to life.']], pista: 'Debe cubrir el antes, el cómo y el ahora.' }, 'Las otras dos son detalles ciertos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Few people finished the race, although hundreds had started.» Subraya lo que dice.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Most runners didn\'t finish.'], ['Everybody finished.'], ['Nobody started.']], pista: '«Few» es pocos; «although», aunque.' }, 'Empezaron cientos y terminaron pocos.')],
], 'Haz el mapa, busca la idea con otras palabras y separa lo principal.');

xpLec('icf-en-largo-2', [
  ['¿Para qué escribe?',
    xpMira('hoja', 'Empecemos por la idea: pregunta **qué quiere** quien escribe.', { letras: ['A', 'B', 'C', 'D'], paras: [['You should try it at home.'], ['The bus was late again. This can\'t continue.'], ['This is how the machine works.'], ['When I was six, I met a bear.']] }, [
      ['«You should» quiere convencer o aconsejar.', { luz: [0], nota: { 0: 'to advise' } }],
      ['«This can\'t continue»: se queja.', { luz: [1], nota: { 1: 'to complain' } }],
      ['«This is how» explica algo.', { luz: [2], nota: { 2: 'to explain' } }],
      ['«When I was six» cuenta una historia.', { luz: [3], nota: { 3: 'to tell a story' } }],
      ['El propósito está en todo el texto, no en una palabra.', {}],
    ], 'To advise, to complain, to explain, to tell.'),
    xpHaz('hoja', 'Pon al margen el propósito.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['to complain', 'to thank', 'to explain'], meta: [2, 0, 1], paras: [['First, you open the box.'], ['The soup was cold and nobody apologised.'], ['You have helped us so much.']], pista: 'Alguna no va ahí: ¿enseña pasos, se queja o agradece?' }, 'Explica, se queja y agradece.')],
  ['Hecho u opinión',
    xpMira('hoja', 'Segunda idea: un **hecho** se comprueba; una **opinión** se discute.', { paras: [['The film lasts two hours.'], ['The film is too long.'], ['I think it needs music.'], ['It was made in Pasto.']] }, [
      ['Dos horas se miden: hecho.', { luz: [0], nota: { 0: 'fact' } }],
      ['«Too long» depende de quien mira.', { luz: [1], nota: { 1: 'opinion' } }],
      ['«I think» anuncia una opinión.', { luz: [2], nota: { 2: 'opinion' } }],
      ['El lugar se comprueba: hecho.', { luz: [3], nota: { 3: 'fact' } }],
      ['Adjetivos como «best» o «terrible» suelen opinar.', {}],
    ], 'Fact: se comprueba. Opinion: alguien puede no estar de acuerdo.'),
    xpHaz('hoja', 'Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['The museum opens at nine.'], ['Entrance is free on Sundays.'], ['Nobody should miss it.']], pista: 'Busca la que alguien podría discutir.' }, '«Nobody should miss it» es lo que piensa quien escribe.')],
  ['Aceptar y limitar',
    xpMira('hoja', 'Tercera idea: el autor puede **reconocer** algo y luego decir **lo suyo**.', { paras: [['I understand why people use phones.'], ['They are useful.'], ['However,', 'I don\'t want them at dinner.'], ['I am asking for one hour.']] }, [
      ['«I understand» reconoce al otro.', { luz: [0, 1], nota: { 0: 'reconoce' } }],
      ['«However» avisa un cambio.', { luz: [2] }],
      ['Lo que viene es su opinión.', { luz: [3], nota: { 2: 'su opinión' } }],
      ['Y al final, lo que pide.', { luz: [4], nota: { 3: 'lo que pide' } }],
      ['No está contra los teléfonos: pide una hora.', { luz: [0, 4] }],
    ], '«I understand… However… I am asking for…».'),
    xpHaz('hoja', '«I love dogs. However, the beach isn\'t a good place for them.» Subraya lo que piensa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He hates dogs.'], ['He doesn\'t want dogs on the beach.'], ['He wants more dogs on the beach.']], pista: 'Lo suyo viene después de «however».' }, 'Le gustan, pero no en la playa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Thank you for your three letters. I have read them all, twice, and I still won\'t sell my house.» Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Polite but firm'], ['Afraid'], ['Very happy to sell']], pista: 'Agradece, pero ¿cambia de idea?' }, 'Es amable y no cede.')],
], 'Para qué escribe, qué opina y qué pide.');
;
//#archivo js/explora-icf-en-5-pasos.js
// Preicfes · Inglés, mundo 5 «Textos Largos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde
// cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (mejor título y propósito, A–D).
{
  xpAmplia('icf-en-largo-1', {
    conecta: 'icf-en-corto-2',
    desde: [
      ['Desde cero: un texto largo sin miedo',
        xpMira('hoja', 'Antes de todo: un texto largo es como un tren: cada **párrafo** es un vagón con su carga.', { letras: ['1', '2', '3', '4'], paras: [['Juana grew up near the sea.'], ['She learned to swim at four.'], ['Later she trained every morning.'], ['Today she teaches children to swim, like her father did.']] }, [
          ['En la lección de textos cortos viste que la idea principal cubre todo.', {}],
          ['Un texto largo es lo mismo, pero repartido en varios párrafos.', {}],
          ['Cada párrafo tiene su propia tarea, como los vagones de un tren.', { luz: [0, 1, 2, 3] }],
          ['Casi siempre el primero presenta y el último cierra.', { luz: [0, 3], nota: { 0: 'presenta', 3: 'cierra' } }],
          ['Los del medio cuentan cómo pasó: aquí, cómo aprendió.', { luz: [1, 2], nota: { 1: 'cuenta', 2: 'cuenta' } }],
          ['No hace falta entender cada palabra: basta saber qué hace cada párrafo.', {}],
        ], 'Un texto largo son varios párrafos, cada uno con su tarea.'),
        xpHaz('hoja', 'Otro texto, de una cocinera. Subraya el párrafo que **cierra**.', { modo: 'toca', letras: ['1', '2', '3'], meta: [2], paras: [['Rocío learned to cook with her grandmother.'], ['At twenty she opened a small restaurant.'], ['Today her restaurant uses her grandmother\'s recipes.']], pista: 'El cierre mira hacia hoy y vuelve al comienzo.' }, 'El último cierra: hoy usa las recetas de la abuela.')],
    ],
    despues: [
      ['Más difícil: la respuesta en otro párrafo y con otras palabras',
        xpMira('hoja', 'Un paso más: la pregunta usa una palabra que **no está** en el texto.', { letras: ['1', '2', '3'], paras: [['The old factory gave jobs to the town for fifty years.'], ['People were proud of it.'], ['In the end it shut down: nobody bought its radios any more.']] }, [
          ['Pregunta: why did the factory close? Busquemos la respuesta.', {}],
          ['«Close» no aparece en el texto. ¿Se rinde uno? No.', {}],
          ['«Shut down» es cerrar: la respuesta está en el párrafo 3.', { luz: [2], nota: { 2: 'aquí' } }],
          ['La razón viene después de los dos puntos: nadie compraba radios.', { luz: [2] }],
          ['«Any more» es ya no: antes sí los compraban.', { luz: [2] }],
          ['Busca la idea en todo el texto, no la palabra exacta.', {}],
        ], 'La pregunta y el texto usan palabras distintas: busca la idea.'),
        xpHaz('hoja', 'Con ese texto: «How long did the factory work?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fifty years.'], ['Until people were proud.'], ['It sold radios.']], pista: '«How long» pide una duración; está en el primer párrafo.' }, '«For fifty years» es la duración.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan el **mejor título**: ni más amplio ni más estrecho que el texto.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Every year, students in Leticia count the pink dolphins of the Amazon. They use boats and cameras. This year they counted more than last year.'], ['Animals of the world'], ['A camera in a boat'], ['Young people who count river dolphins'], ['Why dolphins are pink']] }, [
        ['Pregunta clásica: ¿cuál es el mejor título para el texto?', { luz: [0] }],
        ['La A es demasiado amplia: el texto no habla de todo el mundo.', { luz: [1], nota: { 1: 'muy amplio' } }],
        ['La B es demasiado estrecha: la cámara es solo un detalle.', { luz: [2], nota: { 2: 'muy estrecho' } }],
        ['La D promete algo que el texto no explica.', { luz: [4], nota: { 4: 'no lo dice' } }],
        ['La C cubre quién, qué y dónde: ese es el título.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'El buen título no es más amplio ni más estrecho que el texto.'),
      xpHaz('hoja', '«In Barichara, old builders teach young people to make houses with earth. The houses stay cool in the heat.» Subraya el mejor título.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Houses of the world'], ['Learning to build with earth'], ['Hot days'], ['A young builder\'s hat']], pista: 'Descarta el muy amplio, el muy estrecho y el que no está en el texto.' }, 'La B cubre lo que se enseña y con qué material.')],
    cierre: 'Mapa de párrafos, la idea con otras palabras y el título justo: ni amplio ni estrecho.',
  });

  xpAmplia('icf-en-largo-2', {
    conecta: 'icf-en-largo-1',
    desde: [
      ['Desde cero: quién escribe y para quién',
        xpMira('hoja', 'Antes de todo: detrás de cada texto hay **alguien que escribe** y **alguien que lee**.', { paras: [['To: the Mayor'], ['Dear Sir,'], ['The park lights have not worked for a month.'], ['Please repair them.'], ['Yours, Luisa Díaz']] }, [
          ['En la lección anterior viste que cada párrafo tiene su tarea.', {}],
          ['Detrás de todo texto hay alguien que escribe y alguien que lee.', {}],
          ['Aquí lee el alcalde: el texto es formal, con «Dear Sir».', { luz: [0, 1], nota: { 1: 'formal' } }],
          ['Escribe Luisa, una vecina: lo dice la firma.', { luz: [4], nota: { 4: 'escribe' } }],
          ['Cuenta un problema y pide algo: se queja con respeto.', { luz: [2, 3], nota: { 2: 'problema', 3: 'pide' } }],
        ], 'Quién escribe, para quién y qué quiere: eso es el propósito.'),
        xpHaz('hoja', 'En esa carta, subraya la frase que dice **qué quiere** Luisa.', { modo: 'toca', letras: ['1', '2', '3'], meta: [1], paras: [['The park lights have not worked for a month.'], ['Please repair them.'], ['Yours, Luisa Díaz']], pista: 'El problema ya lo conoces; busca lo que pide.' }, '«Please repair them» es lo que pide.')],
    ],
    despues: [
      ['Más difícil: el tono',
        xpMira('hoja', 'Un paso más: el **tono** es cómo suena quien escribe, aunque no lo diga.', { paras: [['I can\'t wait for the trip!'], ['This is the third time I have written. I expect an answer today.'], ['I hope my son is all right there.']] }, [
          ['El tono es cómo suena quien escribe: alegre, bravo o preocupado.', {}],
          ['«Can\'t wait» y el signo de admiración: está emocionado.', { luz: [0], nota: { 0: 'excited' } }],
          ['«Third time» y «I expect»: está molesto y es firme.', { luz: [1], nota: { 1: 'angry' } }],
          ['«I hope… all right»: está preocupado por su hijo.', { luz: [2], nota: { 2: 'worried' } }],
          ['El tono no se dice: se nota en las palabras que escoge.', {}],
        ], 'El tono se nota en las palabras: excited, angry, worried, polite.'),
        xpHaz('hoja', '«Thank you for the invitation. I\'m afraid I can\'t go, but I hope it goes well.» Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Angry'], ['Polite'], ['Excited']], pista: 'Agradece, se excusa con suavidad y desea suerte.' }, 'Agradece y se excusa: es amable, polite.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **para qué** escribió el autor: mira todo el texto, sobre todo el final.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Our school needs more trees. In the afternoon the yard is too hot to play. Each student can bring one plant on Friday.'], ['To describe the school building.'], ['To complain about the students.'], ['To ask students to bring plants.'], ['To explain how trees grow.']] }, [
        ['Pregunta: ¿para qué escribió esto el autor? Mira todo el texto.', { luz: [0] }],
        ['La A habla del colegio, pero el texto no describe el edificio.', { luz: [1], nota: { 1: 'no lo hace' } }],
        ['La B: hay un problema, el calor, pero no culpa a los estudiantes.', { luz: [2], nota: { 2: 'trampa' } }],
        ['La D usa «trees», pero nadie explica cómo crecen.', { luz: [4], nota: { 4: 'repite' } }],
        ['La C: el final pide traer una planta. Ese es el propósito.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'El propósito sale de todo el texto; muchas veces se ve al final.'),
      xpHaz('hoja', '«Last week I lost my grey cat, Tito, near the church. He is friendly. Please call 300 555 0101.» ¿Para qué se escribe?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['To sell a cat.'], ['To find a lost cat.'], ['To describe a church.'], ['To complain about cats.']], pista: 'Mira lo que pide al final.' }, 'Pide que llamen: quiere encontrar a su gato.')],
    cierre: 'Quién escribe, para quién, con qué tono y para qué: todo el texto lo dice.',
  });
}
;
//#archivo js/explora-icf-en-6.js
// Preicfes · Inglés, mundo 6 «Palabras en Contexto» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-vocabulario-1', [
  ['Mira alrededor',
    xpMira('hoja', 'Empecemos por la idea: la palabra que falta debe encajar **antes y después**.', { letras: ['texto', 'a', 'b', 'c'], paras: [['It was raining, so she took her ___.'], ['umbrella'], ['sunglasses'], ['sing']] }, [
      ['«It was raining»: la pista está antes.', { luz: [0] }],
      ['Con lluvia se lleva paraguas.', { luz: [1], nota: { 1: 'encaja' } }],
      ['Gafas de sol no tiene sentido.', { luz: [2], tacha: [2] }],
      ['«Sing» es un verbo: aquí va una cosa.', { luz: [3], tacha: [3] }],
      ['Comprueba sentido y también gramática.', { luz: [0, 1] }],
    ], 'La palabra debe encajar en sentido y en gramática.'),
    xpHaz('hoja', '«The soup is too hot. ___ for a minute.» Subraya lo que encaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Run'], ['Wait'], ['Spoon']], pista: 'Debe ser una acción que tenga sentido con una sopa caliente.' }, 'Está caliente: hay que esperar.')],
  ['Cada palabra y su compañía',
    xpMira('hoja', 'Segunda idea: algunas palabras tienen su **compañía**.', { paras: [['make', 'a cake, a mistake, a noise'], ['do', 'homework, the dishes, sport'], ['say', 'something, hello'], ['tell', 'a person, a story']] }, [
      ['«Make» sirve para crear algo.', { luz: [0, 1] }],
      ['«Do» es para tareas y actividades.', { luz: [2, 3] }],
      ['«Say» lleva lo que se dice.', { luz: [4, 5] }],
      ['«Tell» lleva a quién: tell me.', { luz: [6, 7], nota: { 3: 'a quién' } }],
      ['Apréndelas en pareja, no sueltas.', {}],
    ], 'Make crea, do realiza, say algo, tell a alguien.'),
    xpHaz('hoja', '«Can you ___ me the truth?» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['say'], ['speak'], ['tell']], pista: 'Después va la persona: «me».' }, '«Tell me»: tell lleva a quién.')],
  ['Verbos con partícula',
    xpMira('hoja', 'Tercera idea: un verbo con **partícula** cambia de sentido.', { paras: [['look', 'mirar'], ['look after', 'cuidar'], ['look for', 'buscar'], ['turn down', 'rechazar']] }, [
      ['«Look» solo es mirar.', { luz: [0, 1] }],
      ['Con «after» es cuidar.', { luz: [2, 3] }],
      ['Con «for» es buscar.', { luz: [4, 5] }],
      ['«Turn down» es decir que no.', { luz: [6, 7] }],
      ['No traduzcas por partes: mira el contexto.', {}],
    ], 'La partícula manda: after cuida, for busca, down rechaza.'),
    xpHaz('hoja', '«I can\'t find my keys. I\'m looking ___ them.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['for'], ['after'], ['down']], pista: 'No las encuentra: las está buscando.' }, '«Looking for» es buscar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«She was offered a job in Paris, but she turned it down because of her mother.» Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['She went to Paris.'], ['She didn\'t take the job.'], ['Her mother got the job.']], pista: '«Turn down» es rechazar.' }, 'Rechazó el empleo por su mamá.')],
], 'Antes y después, la compañía y la partícula.');

xpLec('icf-en-vocabulario-2', [
  ['Familias',
    xpMira('hoja', 'Empecemos por la idea: el **final** dice qué clase de palabra es.', { paras: [['help', 'helpful', 'helpfully'], ['danger', 'dangerous', 'dangerously'], ['act', 'action', 'active']] }, [
      ['«-ful» forma adjetivos: helpful, útil.', { luz: [1], nota: { 0: 'cómo es' } }],
      ['«-ly» forma adverbios: cómo se hace.', { luz: [2, 5] }],
      ['«-ous» también forma adjetivos.', { luz: [4] }],
      ['«-tion» o «-ion» forma sustantivos.', { luz: [7], nota: { 2: 'la cosa' } }],
      ['Después de «very» va adjetivo o adverbio.', { luz: [1, 4] }],
    ], '-ful y -ous: cómo es. -ly: cómo se hace. -tion: la cosa.'),
    xpHaz('hoja', '«He drives very ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['careful'], ['care'], ['carefully']], pista: 'Dice cómo maneja: un adverbio.' }, '«Carefully» dice cómo.')],
  ['Prefijos y -ed o -ing',
    xpMira('hoja', 'Segunda idea: «un-» y «dis-» dicen **lo contrario**; -ed siente, -ing causa.', { paras: [['happy', 'unhappy'], ['agree', 'disagree'], ['I am bored.'], ['The film is boring.']] }, [
      ['«Un-» le da la vuelta a happy.', { luz: [0, 1] }],
      ['«Dis-» le da la vuelta a agree.', { luz: [2, 3] }],
      ['«Bored»: así me siento.', { luz: [4], nota: { 2: 'siente' } }],
      ['«Boring»: así es la película.', { luz: [5], nota: { 3: 'causa' } }],
      ['Decir «I am boring» sería otra cosa.', { luz: [4, 5] }],
    ], 'Un- y dis-: contrario. -ed siente, -ing causa.'),
    xpHaz('hoja', '«The news was ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['surprised'], ['surprising'], ['surprise']], pista: 'La noticia causa la sorpresa.' }, 'Lo que causa lleva «-ing».')],
  ['Conectores',
    xpMira('hoja', 'Tercera idea: el **conector** dice qué hace la segunda idea.', { paras: [['It was late.', 'However,', 'we went out.'], ['It is cheap.', 'Moreover,', 'it is near.'], ['He was ill.', 'Therefore,', 'he stayed at home.']] }, [
      ['«However» contrasta: no se esperaba.', { luz: [1, 2], nota: { 0: 'contraste' } }],
      ['«Moreover» agrega algo del mismo lado.', { luz: [4, 5], nota: { 1: 'suma' } }],
      ['«Therefore» da el resultado.', { luz: [7, 8], nota: { 2: 'resultado' } }],
      ['«Although» también contrasta, pero une en una oración.', {}],
      ['Pregunta: ¿se opone, se suma o resulta?', {}],
    ], 'However contrasta, moreover suma, therefore resulta.'),
    xpHaz('hoja', '«The room was small. ___, it was very comfortable.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['However'], ['Therefore'], ['Moreover']], pista: 'Pequeño parece malo y cómodo, bueno.' }, 'Se oponen: «however».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Although it was ___, the soup was delicious.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['tasty'], ['taste'], ['cold']], pista: '«Although» pide algo que se oponga a «delicious».' }, 'Fría, y aun así deliciosa.')],
], 'El final, el prefijo y el conector te dicen qué va.');
;
//#archivo js/explora-icf-en-6-pasos.js
// Preicfes · Inglés, mundo 6 «Palabras en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (un texto con huecos de vocabulario, A–D).
{
  xpAmplia('icf-en-vocabulario-1', {
    conecta: 'icf-en-corto-2',
    desde: [
      ['Desde cero: una palabra, dos sentidos',
        xpMira('hoja', 'Antes de todo: el **contexto** son las palabras de alrededor, y ellas escogen el sentido.', { paras: [['I drink a', 'glass', 'of milk every morning.'], ['The window is made of', 'glass.']] }, [
          ['En la lección de textos cortos viste que el contexto explica una palabra.', {}],
          ['El contexto son las palabras que rodean el hueco o la palabra rara.', {}],
          ['Aquí «glass» es un vaso: en él se toma leche.', { luz: [1], nota: { 0: 'vaso' } }],
          ['Aquí «glass» es vidrio: de eso está hecha la ventana.', { luz: [4], nota: { 1: 'vidrio' } }],
          ['La misma palabra cambia de sentido según lo que la rodea.', { luz: [1, 4] }],
        ], 'El contexto escoge el sentido: la misma palabra puede decir dos cosas.'),
        xpHaz('hoja', '«Turn on the light, please. It\'s very dark in here.» Subraya lo que significa «light».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['liviano'], ['luz'], ['claro de color']], pista: '¿Qué se prende cuando está oscuro?' }, '«Turn on the light»: prender la luz.')],
    ],
    despues: [
      ['Más difícil: las palabras que se disfrazan',
        xpMira('hoja', 'Un paso más: algunas palabras **se parecen** al español y significan otra cosa.', { paras: [['library', 'biblioteca, no librería'], ['actually', 'en realidad, no actualmente'], ['carpet', 'alfombra, no carpeta'], ['embarrassed', 'con vergüenza, no embarazada']] }, [
          ['Algunas palabras se parecen al español y significan otra cosa.', {}],
          ['«Library» es biblioteca: allí los libros se prestan.', { luz: [0, 1] }],
          ['«Actually» es en realidad, no actualmente.', { luz: [2, 3] }],
          ['«Carpet» es alfombra, no la carpeta del colegio.', { luz: [4, 5] }],
          ['«Embarrassed» es con vergüenza: un clásico para confundir.', { luz: [6, 7] }],
          ['Si el sentido no encaja, desconfía del parecido.', {}],
        ], 'Library, actually, carpet, embarrassed: se parecen, pero dicen otra cosa.'),
        xpHaz('hoja', '«I forgot his name. I was so embarrassed!» Subraya cómo se sintió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Con vergüenza'], ['Embarazada'], ['Muy feliz']], pista: 'Olvidar el nombre de alguien da… ¿qué sientes?' }, 'Olvidar un nombre da vergüenza: embarrassed.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen el texto tiene huecos y escoges la palabra que **encaja** en sentido y en pareja.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['We missed the bus, so we ___ a taxi.'], ['took'], ['made'], ['missed'], ['said']] }, [
        ['Un hueco y cuatro verbos: hay que escoger el que encaja.', { luz: [0] }],
        ['«Missed» repite el verbo de antes: copiar no es responder.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Made» y «said» son verbos, pero no se dice «make a taxi».', { luz: [2, 4], nota: { 2: 'no encaja', 4: 'no encaja' } }],
        ['«Take a taxi» es la pareja natural: tomar un taxi.', { luz: [1], nota: { 1: 'sirve' } }],
        ['Prueba cada opción en voz baja dentro de la oración.', {}],
      ], 'Gana la palabra que encaja en sentido y en su pareja natural.'),
      xpHaz('hoja', '«It\'s cold in here. Please ___ the window.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['close'], ['open'], ['cold'], ['look']], pista: 'Hace frío: ¿qué haces con la ventana?' }, 'Con frío se cierra la ventana: close.')],
    cierre: 'Contexto, falsos amigos, parejas de palabras y partículas: así se escoge la palabra.',
  });

  xpAmplia('icf-en-vocabulario-2', {
    conecta: 'icf-en-gramatica-2',
    desde: [
      ['Desde cero: las cuatro clases de palabras',
        xpMira('hoja', 'Antes de las familias de palabras, conoce las **cuatro clases** que más se usan.', { paras: [['noun', 'una cosa: music'], ['verb', 'una acción: play'], ['adjective', 'cómo es: loud'], ['adverb', 'cómo se hace: loudly']] }, [
          ['En la lección de palabras pequeñas viste que «so» y «because» unen ideas.', {}],
          ['Un sustantivo nombra una cosa: music, la música.', { luz: [0, 1] }],
          ['Un verbo es una acción: play, tocar.', { luz: [2, 3] }],
          ['Un adjetivo dice cómo es algo: loud, ruidosa.', { luz: [4, 5] }],
          ['Un adverbio dice cómo se hace: loudly, con mucho ruido.', { luz: [6, 7] }],
        ], 'Sustantivo cosa, verbo acción, adjetivo cómo es, adverbio cómo se hace.'),
        xpHaz('hoja', '«She sings beautifully.» Subraya la palabra que dice **cómo** canta.', { modo: 'toca', meta: [2], paras: [['She', 'sings', 'beautifully.']], pista: 'Busca la que termina en -ly.' }, '«Beautifully» es un adverbio: dice cómo canta.')],
    ],
    despues: [
      ['Más difícil: el conector que suena bien y no cuadra',
        xpMira('hoja', 'Un paso más: un conector equivocado **suena bien**, pero cambia la lógica.', { paras: [['I studied a lot.', 'However,', 'I passed.'], ['I studied a lot.', 'Therefore,', 'I passed.'], ['I didn\'t study.', 'However,', 'I passed.']] }, [
          ['Las tres oraciones se parecen; solo cambia el conector o el dato.', {}],
          ['Estudiar mucho y pasar no sorprende: «however» no cuadra.', { luz: [1], nota: { 0: 'no cuadra' } }],
          ['Aquí sí: estudió, por eso pasó. «Therefore».', { luz: [4], nota: { 1: 'resultado' } }],
          ['No estudió y pasó: eso sí sorprende. «However».', { luz: [7], nota: { 2: 'sorpresa' } }],
          ['Pregunta siempre: ¿lo segundo se esperaba o no?', {}],
        ], 'Si lo segundo se esperaba, therefore; si sorprende, however.'),
        xpHaz('hoja', '«The bus was late. ___, we missed the start of the film.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['However'], ['Therefore'], ['Although']], pista: '¿Perderse el comienzo es una sorpresa o un resultado?' }, 'Perderse el comienzo es el resultado: therefore.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen las opciones son de la **misma familia**: decide la clase y luego el sentido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['The guide was very ___ and smiled at everybody.'], ['friend'], ['friendly'], ['friendship'], ['unfriendly']] }, [
        ['Cuatro palabras de la misma familia: hay que escoger la clase correcta.', { luz: [0] }],
        ['Después de «very» va un adjetivo: «friend» y «friendship» son cosas.', { luz: [1, 3], nota: { 1: 'cosa', 3: 'cosa' } }],
        ['«Unfriendly» es adjetivo, pero dice lo contrario de sonreír.', { luz: [4], nota: { 4: 'al revés' } }],
        ['«Friendly», amable, encaja en clase y en sentido.', { luz: [2], nota: { 2: 'sirve' } }],
        ['Primero la clase de palabra; después, el sentido.', {}],
      ], 'Mira qué clase pide el hueco y luego el sentido de la oración.'),
      xpHaz('hoja', '«The test was easy. Everybody finished it ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['easy'], ['easily'], ['ease'], ['uneasy']], pista: 'Dice cómo lo terminaron: hace falta un adverbio.' }, '«Easily» dice cómo: sin problema.')],
    cierre: 'Clase de palabra, prefijo, final y conector: cada pista dice qué va en el hueco.',
  });
}
;
//#archivo js/explora-icf-en-7.js
// Preicfes · Inglés, mundo 7 «Inferir y Opinar» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-inferencia-1', [
  ['Unir dos datos',
    xpMira('hoja', 'Empecemos por la idea: **inferir** es unir dos datos del texto.', { letras: ['1', '2', 'idea', 'no'], paras: [['Her umbrella is wet.'], ['She is taking off her coat.'], ['It is raining outside.'], ['She is late for work.']] }, [
      ['Primer dato: la sombrilla está mojada.', { luz: [0] }],
      ['Segundo: se quita el abrigo, acaba de llegar.', { luz: [1] }],
      ['Juntos dicen que afuera llueve.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
      ['Esto no tiene ningún dato.', { luz: [3], tacha: [3] }],
      ['Si no puedes señalar el dato, es imaginación.', {}],
    ], 'Dos datos señalados, una idea.'),
    xpHaz('hoja', '«Tom\'s plate is empty and he is asking for more.» Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['He cooked it.'], ['He is ill.'], ['He liked the food.']], pista: '¿Por qué pediría más?' }, 'Plato vacío y pedir más: le gustó.')],
  ['Los gestos',
    xpMira('hoja', 'Segunda idea: lo que alguien **hace** dice lo que siente.', { paras: [['She read the letter three times.'], ['He looked at the floor.'], ['They closed the door quietly.']] }, [
      ['Leerla tres veces: le importa mucho.', { luz: [0], nota: { 0: 'it matters' } }],
      ['Mirar al piso: siente pena o culpa.', { luz: [1], nota: { 1: 'ashamed' } }],
      ['Cerrar sin ruido: no quieren molestar.', { luz: [2], nota: { 2: 'careful' } }],
      ['Nadie escribió la emoción.', {}],
      ['Pregúntate por qué harías tú ese gesto.', { luz: [0, 1, 2] }],
    ], 'Gesto, razón, emoción.'),
    xpHaz('hoja', '«He kept looking at his watch.» Subraya lo que muestra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He loves his watch.'], ['He is impatient.'], ['He is asleep.']], pista: '¿Por qué alguien mira la hora muchas veces?' }, 'Mirar la hora muestra impaciencia.')],
  ['Must, might, can\'t',
    xpMira('hoja', 'Tercera idea: **must** es casi seguro, **might** es quizá, **can\'t** es imposible.', { paras: [['The lights are off and the car isn\'t there.'], ['They must be out.'], ['They might be at the cinema.'], ['They can\'t be at home.']] }, [
      ['Los datos: sin luz y sin carro.', { luz: [0] }],
      ['«Must be out»: casi seguro que salieron.', { luz: [1], nota: { 1: 'casi seguro' } }],
      ['«Might be at the cinema»: puede ser, no se sabe.', { luz: [2], nota: { 2: 'quizá' } }],
      ['«Can\'t be at home»: no puede ser.', { luz: [3], nota: { 3: 'imposible' } }],
      ['Escoge según la fuerza de la pista.', {}],
    ], 'Must: casi seguro. Might: quizá. Can\'t: imposible.'),
    xpHaz('hoja', '«He is eating a huge lunch. He ___ be hungry.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['must'], ['can\'t'], ['mustn\'t']], pista: 'La pista es fuerte: se come un almuerzo enorme.' }, 'Casi seguro: «must».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nina put the photo back in the drawer before her brother came in.» Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Her brother took the photo.'], ['She didn\'t want him to see it.'], ['The drawer was broken.']], pista: '¿Por qué la guardó antes de que entrara?' }, 'La guarda a tiempo: no quería que la viera.')],
], 'Señala los datos, mira los gestos y mide la fuerza.');

xpLec('icf-en-inferencia-2', [
  ['Fact or opinion',
    xpMira('hoja', 'Empecemos por la idea: un **hecho** se comprueba; una **opinión** se discute.', { paras: [['The park has 300 trees.'], ['The park should be bigger.'], ['In my opinion, it is dirty.'], ['It opens at six.']] }, [
      ['Los árboles se cuentan.', { luz: [0], nota: { 0: 'fact' } }],
      ['«Should» dice lo que alguien cree mejor.', { luz: [1], nota: { 1: 'opinion' } }],
      ['«In my opinion» lo anuncia.', { luz: [2], nota: { 2: 'opinion' } }],
      ['La hora se comprueba.', { luz: [3], nota: { 3: 'fact' } }],
      ['Busca should, I think, best, terrible.', {}],
    ], 'Contar o comprobar: fact. Should, I think: opinion.'),
    xpHaz('hoja', 'Subraya el **hecho**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['The bridge is 90 metres long.'], ['The bridge is ugly.'], ['They should paint it.']], pista: '¿Cuál se puede medir?' }, 'La longitud se mide.')],
  ['Opinion + reason',
    xpMira('hoja', 'Segunda idea: una opinión vale más con **razones**.', { letras: ['opinion', 'a', 'b', 'c'], paras: [['The library should open on Sundays.'], ['Many people only have free time then.'], ['The door is blue.'], ['In the next town, it is full on Sundays.']] }, [
      ['Esto es lo que opina.', { luz: [0] }],
      ['Esto responde por qué.', { luz: [1], nota: { 1: 'reason' } }],
      ['Esto no responde nada.', { luz: [2], tacha: [2] }],
      ['Esto es un hecho que la apoya.', { luz: [3], nota: { 3: 'evidence' } }],
      ['Únelas con «because»: si suena, sirve.', { luz: [0, 1] }],
    ], 'Opinion + because + reason.'),
    xpHaz('hoja', 'Opinion: «We shouldn\'t use plastic bags». Subraya la **razón**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['They are white.'], ['I have two bags.'], ['They stay in the sea for years.']], pista: 'Une con «because».' }, 'Solo esa responde por qué.')],
  ['Agree, disagree, change',
    xpMira('hoja', 'Tercera idea: alguien puede **aceptar** una parte y **cambiar** de idea.', { paras: [['You are right about the noise.'], ['But I don\'t agree with closing the bar.'], ['After the meeting, I changed my mind.']] }, [
      ['«You are right»: acepta una parte.', { luz: [0], nota: { 0: 'agrees' } }],
      ['«But I don\'t agree»: rechaza otra.', { luz: [1], nota: { 1: 'disagrees' } }],
      ['«Changed my mind»: ya piensa distinto.', { luz: [2], nota: { 2: 'change' } }],
      ['Aceptar algo no es aceptar todo.', { luz: [0, 1] }],
      ['Mira qué viene después de «but».', { luz: [1] }],
    ], 'You are right… but… changed my mind.'),
    xpHaz('hoja', '«I see your point, but I still think we need the road.» Subraya lo que piensa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He doesn\'t want the road.'], ['He wants the road.'], ['He has no opinion.']], pista: '«Still» dice que sigue pensando lo mismo.' }, 'Entiende al otro, pero mantiene su idea.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«The film lasts three hours. I enjoyed every minute, although my brother fell asleep.» Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['It lasts three hours.'], ['It is enjoyable.'], ['Her brother fell asleep.']], pista: '¿En cuál podrían no estar de acuerdo?' }, 'La duración y el sueño son hechos.')],
], 'Comprueba hechos, pide razones y mira qué cambia.');
;
//#archivo js/explora-icf-en-7-pasos.js
// Preicfes · Inglés, mundo 7 «Inferir y Opinar», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (inferencia y opinión del autor, A–D).
{
  xpAmplia('icf-en-inferencia-1', {
    conecta: 'icf-en-corto-1',
    desde: [
      ['Desde cero: qué es inferir',
        xpMira('hoja', 'Antes de todo: **inferir** es descubrir lo que el texto no dice, usando lo que sí dice.', { letras: ['dato', 'idea'], paras: [['Sebastián is carrying a towel and a swimsuit.'], ['He is going to swim.']] }, [
          ['En la lección de mensajes viste que se pueden unir dos datos.', {}],
          ['Inferir es descubrir algo que el texto no dice, usando lo que sí dice.', {}],
          ['Como un detective: la toalla y el vestido de baño son pistas.', { luz: [0], nota: { 0: 'pistas' } }],
          ['Nadie escribió «va a nadar», pero las pistas lo muestran.', { luz: [1], nota: { 1: 'se infiere' } }],
          ['Si una idea no tiene pistas en el texto, es inventada.', {}],
        ], 'Inferir: sacar lo que no se dice a partir de lo que sí se dice.'),
        xpHaz('hoja', '«Valentina has a backpack, a map and hiking boots.» Subraya lo que se infiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['She is going to a party.'], ['She is going for a long walk.'], ['She is sleeping.']], pista: 'Une las pistas: el mapa y las botas.' }, 'Mapa y botas de caminar: va de caminata.')],
    ],
    despues: [
      ['Más difícil: la inferencia que se pasa',
        xpMira('hoja', 'Un paso más: una buena inferencia **no va más allá** de las pistas.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Pablo bought flowers and a cake on Sunday.'], ['Pablo bought something sweet.'], ['It was his mum\'s birthday.'], ['Pablo always buys flowers.']] }, [
          ['Una inferencia buena no va más allá de las pistas.', { luz: [0] }],
          ['«Something sweet» sale seguro: un pastel es dulce.', { luz: [1], nota: { 1: 'segura' } }],
          ['El cumpleaños de la mamá puede ser, pero nada lo dice.', { luz: [2], nota: { 2: 'quizá' } }],
          ['«Always» exagera: un domingo no es siempre.', { luz: [3], nota: { 3: 'exagera' } }],
          ['Desconfía de always, never, everybody y nobody.', {}],
        ], 'La inferencia correcta es la más segura; los absolutos exageran.'),
        xpHaz('hoja', '«Andrés smiled when he read his test result.» Subraya lo **más seguro**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He got the best grade in the world.'], ['He was happy with his result.'], ['He never fails.']], pista: 'Una exagera y otra usa «never».' }, 'Sonreír al leerlo: quedó contento, nada más.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **qué se puede inferir**: la buena usa todas las pistas.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['When Marta got home, the TV was on, there were two cups on the table and the dog was quiet.'], ['Marta\'s house was empty.'], ['Somebody the dog knows was at home.'], ['A thief came in.'], ['Marta drank two cups of coffee.']] }, [
        ['Pregunta típica: ¿qué se puede inferir? Las pistas están en el texto.', { luz: [0] }],
        ['La A choca con los datos: la tele encendida y dos tazas.', { luz: [1], nota: { 1: 'contradice' } }],
        ['La C asusta, pero el perro tranquilo no apoya un ladrón.', { luz: [3], nota: { 3: 'sin pistas' } }],
        ['La D usa las tazas, pero Marta apenas acaba de llegar.', { luz: [4], nota: { 4: 'trampa' } }],
        ['La B une las tres pistas: alguien conocido estaba en casa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'La inferencia buena usa todas las pistas y no choca con ninguna.'),
      xpHaz('hoja', '«The fridge was empty. Dad wrote a list, took the car keys and two big bags.» Subraya lo que se infiere.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Dad is going to buy food.'], ['Dad is cleaning the fridge.'], ['Dad sold the car.'], ['The family never eats.']], pista: 'Une la nevera vacía, la lista y las bolsas.' }, 'Va a mercar: nevera vacía, lista y bolsas.')],
    cierre: 'Pistas señaladas, inferencias seguras y nada de absolutos: así se lee entre líneas.',
  });

  xpAmplia('icf-en-inferencia-2', {
    conecta: 'icf-en-largo-2',
    desde: [
      ['Desde cero: qué es opinar',
        xpMira('hoja', 'Antes de todo: **opinar** es decir lo que uno piensa, aunque otro piense distinto.', { paras: [['fact', 'Bogotá is about 2 600 metres high.'], ['opinion', 'Bogotá is the best city to live in.']] }, [
          ['En la lección del autor y el lector viste que un hecho se comprueba.', {}],
          ['Opinar es decir lo que uno piensa, aunque otro piense distinto.', {}],
          ['La altura de Bogotá se mide: es un hecho, «fact».', { luz: [0, 1], nota: { 0: 'se mide' } }],
          ['«The best city» depende de cada persona: es una opinión.', { luz: [2, 3], nota: { 1: 'se discute' } }],
          ['Una opinión no es mentira: es una mirada personal.', {}],
        ], 'Fact se comprueba; opinion es una mirada que se puede discutir.'),
        xpHaz('hoja', 'Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Medellín has a metro.'], ['Medellín is the most beautiful city.'], ['Medellín is in Antioquia.']], pista: '¿Cuál podría discutir alguien de otra ciudad?' }, '«The most beautiful» depende de quien mira.')],
    ],
    despues: [
      ['Más difícil: de quién es la opinión',
        xpMira('hoja', 'Un paso más: en un texto puede haber **varias voces**: la del autor y la de otros.', { paras: [['Some parents say that video games are a waste of time.'], ['However, I believe they can teach teamwork.']] }, [
          ['En un texto puede haber dos opiniones: la del autor y la de otros.', {}],
          ['«Some parents say» es la opinión de unos padres, no del autor.', { luz: [0], nota: { 0: 'otros' } }],
          ['«However, I believe» trae la del autor.', { luz: [1], nota: { 1: 'autor' } }],
          ['La trampa: atribuirle al autor lo que dijeron otros.', { luz: [0] }],
          ['Busca «I think», «I believe» o «in my view»: ahí habla el autor.', {}],
        ], 'Say o claim: otros. I think o I believe: el autor.'),
        xpHaz('hoja', '«Many people claim that cities are too noisy. In my view, the noise shows a city full of life.» Subraya lo que piensa el **autor**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cities are too noisy.'], ['Noise shows a lively city.'], ['Nobody likes cities.']], pista: 'Su opinión viene después de «in my view».' }, 'Lo suyo va después de «in my view».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan qué **opina el autor**: separa su voz de la de los demás.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Some people think school uniforms are boring. I agree they are not very nice. But I think they help students feel equal, so I want to keep them.'], ['Uniforms are boring and should go.'], ['Uniforms are very nice clothes.'], ['Uniforms help students feel equal.'], ['All students hate uniforms.']] }, [
        ['Pregunta: ¿qué opina el autor? Hay varias voces en el texto.', { luz: [0] }],
        ['La A es lo que piensan otros: «some people think».', { luz: [1], nota: { 1: 'otros' } }],
        ['La B dice lo contrario: él acepta que no son bonitos.', { luz: [2], nota: { 2: 'al revés' } }],
        ['La D exagera con «all»: nadie habló de todos.', { luz: [4], nota: { 4: 'exagera' } }],
        ['La C sale de «I think»: es la opinión del autor.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Separa las voces: la opinión del autor va con I think o I believe.'),
      xpHaz('hoja', '«My friends say the new park is too small. I don\'t agree: it is small, but it is safe and clean.» Subraya lo que opina el autor.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['The park is too small to use.'], ['The park is good: it is safe and clean.'], ['All parks are dirty.'], ['The park is very big.']], pista: 'Lo de los amigos no es lo suyo; busca lo que viene después de «I don\'t agree».' }, 'Acepta que es pequeño, pero lo defiende.')],
    cierre: 'Hecho u opinión, de quién es la opinión y con qué razón la sostiene.',
  });
}
;
//#archivo js/explora-det-icf-cn-atomo.js
// Lecciones muy detalladas del mundo «icf-cn-atomo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Átomo y Enlaces», para quien no sabe nada de química: el picómetro, los modelos del átomo, las capas y los
// electrones de valencia, los niveles y la luz, el octeto, metales y no metales, la masa promedio; y en los enlaces, las tres
// pruebas (fundir, disolver, conducir), quién jala más el par, la red, la molécula y el mar, y las cargas que suman cero.
// Trae cuatro modelos de simulación propios: `atomo-ion`, `enlace-jala`, `probador` y `cargas-cero`.
{
  const R = Math.round, TAU = Math.PI * 2;
  const SIMB = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const NOMB = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón', 'sodio', 'magnesio', 'aluminio', 'silicio', 'fósforo', 'azufre', 'cloro', 'argón', 'potasio', 'calcio'];
  const NOBLE = { 2: 'helio', 10: 'neón', 18: 'argón' };
  const dec = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cuántos electrones van en cada capa (hasta el calcio): 2, 8, 8 y 2.
  const capas = e => { const c = []; let q = Math.max(0, R(e)); for (const m of [2, 8, 8, 2]) { if (q <= 0) break; c.push(Math.min(m, q)); q -= m; } return c; };
  const cargaTxt = q => (q === 0 ? '0' : `${Math.abs(q)}${q > 0 ? '+' : '−'}`);
  const aro = (K, x, y, r, cls = 'lm d') => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  // Un átomo con sus capas. o: { r1, dr, capas (mínimo de aros), ult (resalta la última capa), rn, re }.
  const atomo = (K, cx, cy, e, o = {}) => {
    const cs = capas(e), r1 = o.r1 || 20, dr = o.dr || 13, n = Math.max(cs.length, o.capas || 0);
    let h = '';
    for (let i = 0; i < n; i++) h += aro(K, cx, cy, r1 + i * dr);
    h += K.c(cx, cy, o.rn || 6, 'fF');
    cs.forEach((m, i) => {
      for (let k = 0; k < m; k++) {
        const a = k / m * TAU - Math.PI / 2 + i * 0.4, r = r1 + i * dr;
        h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), o.re || 3.6, o.ult && i === cs.length - 1 ? 'fG' : 'fA');
      }
    });
    return h;
  };
  // Lo que se cree (izquierda) frente a lo que pasa (derecha): una fila por error, con su dibujito. Aparecen con v.f1, v.f2…
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([icoL, tL, icoR, tR], i) => {
      const y = 24 + i * 46;
      h += K.r(8, y, 158, 40, 'fc d', 8) + K.r(174, y, 158, 40, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(8, y, 158, 40, 'ff', 8) + icoL(K, 28, y + 20) + K.t(48, y + 17, tL[0], 's', 'start') + K.t(48, y + 33, tL[1], 's', 'start')
        + K.r(174, y, 158, 40, 'fo', 8) + icoR(K, 194, y + 20) + K.t(214, y + 17, tR[0], 's', 'start') + K.t(214, y + 33, tR[1], 's', 'start'));
    });
    return h;
  };
  const icoBola = (K, x, y) => K.c(x, y, 11, 'fz');
  const icoVacio = (K, x, y) => aro(K, x, y, 12) + K.c(x, y, 2, 'fF') + K.c(x + 12, y, 2.6, 'fA');
  const icoAtomo = nuc => (K, x, y) => aro(K, x, y, 11) + K.c(x, y, 4, nuc) + K.c(x - 11, y, 2.6, 'fA');
  const icoNucleo = (K, x, y) => K.c(x - 4, y - 4, 4.5, 'fF') + K.c(x + 4, y - 4, 4.5, 'fz') + K.c(x - 4, y + 4, 4.5, 'fz') + K.c(x + 4, y + 4, 4.5, 'fF');
  const icoEntra = (K, x, y) => aro(K, x + 3, y, 9) + K.c(x + 3, y, 3, 'fF') + K.c(x - 12, y, 2.6, 'fA') + K.l(x - 9, y, x - 6, y, 'la');
  const icoVaso = puntos => (K, x, y) => K.r(x - 10, y - 12, 20, 24, 'fn', 3) + K.r(x - 8, y - 4, 16, 14, 'fa sn', 2) + puntos.map(([a, b, f]) => K.c(x + a, y + b, 2.4, f)).join('');
  const icoRed = (K, x, y) => K.c(x - 6, y - 6, 5.5, 'fa') + K.c(x + 6, y - 6, 3.5, 'fF') + K.c(x - 6, y + 6, 3.5, 'fF') + K.c(x + 6, y + 6, 5.5, 'fa');
  const icoBarra = (K, x, y) => K.r(x - 12, y - 5, 24, 10, 'fg', 3);
  // Un vaso: borde, líquido y puntos disueltos.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0) => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, 'fa', 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 20), 2.6, 'fk');
    return s;
  };
  // Luz que sale: una onda con su punta.
  const onda = (K, x, y, n, cls = 'lg gr') => `<path class="xl ${cls}" d="M${x} ${K.n(y)}${' q6 -9 12 0 t12 0'.repeat(n)}"/>` + K.ar(x + 24 * n, y, x + 24 * n + 12, y, 'lg');

  // =========================================================================================== modelos de simulación
  // Armar un ion: los protones dicen el elemento; al quitar o poner electrones cambian la carga y la última capa.
  SIM.modelos['atomo-ion'] = {
    alto: 170, v: { p: 11, e: 11 },
    mandos: { p: { min: 3, max: 20, paso: 1, et: 'Protones (qué elemento es)' }, e: { min: 0, max: 20, paso: 1, et: 'Electrones' } },
    calc(v) {
      const p = R(v.p), e = R(v.e), cs = capas(e);
      return { p, e, cs, ult: cs.length ? cs[cs.length - 1] : 0, completa: e in NOBLE, noble: NOBLE[e] || '', carga: p - e, sim: SIMB[p], nombre: NOMB[p] };
    },
    dib(v, K, c) {
      let h = atomo(K, 104, 84, c.e, { r1: 22, dr: 15, capas: 3, rn: 12, ult: true }) + K.c(104, 84, 12, 'fc') + K.t(104, 88, `${c.p}+`, 's tf');
      h += VV.num(262, 50, c.sim) + K.t(262, 72, c.nombre, 's tm') + K.t(262, 98, `carga ${cargaTxt(c.carga)}`, c.carga ? 's tf' : 's');
      h += K.t(262, 124, c.e ? `última capa: ${c.ult}` : 'sin electrones', 's tg');
      return h + K.t(262, 144, c.completa ? 'completa' : 'incompleta', c.completa ? 's to' : 's tm');
    },
    lee: (v, c) => `Carga: $${c.p} - ${c.e} = ${c.carga}$${c.e ? ` · por capas: $${c.cs.join(',\\ ')}$` : ''}`,
    dice(v, c) {
      if (!c.e) return 'Sin electrones no hay capas: solo queda el núcleo, con toda su carga positiva.';
      if (c.carga === 0) return c.completa ? `Es ${c.nombre}, un gas noble: neutro y con la última capa completa. No necesita cambiar.` : `Neutro: ${c.p} protones y ${c.e} electrones. Su última capa tiene ${c.ult}: no está completa.`;
      return c.completa ? `Quedó con ${c.e} electrones, como el ${c.noble}: última capa completa. Es un ion ${cargaTxt(c.carga)}.` : `Es un ion ${cargaTxt(c.carga)}, pero su última capa tiene ${c.ult}: todavía no está completa.`;
    },
  };

  // Dos átomos y los electrones del enlace: se quedan donde manda la diferencia de electronegatividad (escala de Pauling).
  const PARES = [
    { a: 'Na', b: 'Cl', na: 'sodio', nb: 'cloro', xa: 0.9, xb: 3.2, est: 4 },
    { a: 'Cl', b: 'Cl', na: 'cloro', nb: 'cloro', xa: 3.2, xb: 3.2, est: 2 },
    { a: 'H', b: 'Cl', na: 'hidrógeno', nb: 'cloro', xa: 2.2, xb: 3.2, est: 3 },
  ];
  SIM.modelos['enlace-jala'] = {
    alto: 170, v: { par: 0, e: 0 },
    mandos: { par: { min: 0, max: 2, paso: 1, et: 'Pareja de átomos', rot: () => '' }, e: { min: 0, max: 4, paso: 1, et: 'Dónde quedan los electrones del enlace', rot: () => '' } },
    calc(v) { const P = PARES[xpClamp(R(v.par), 0, 2)], e = xpClamp(v.e, 0, 4); return { ...P, e, i: xpClamp(R(v.par), 0, 2), dif: Math.round((P.xb - P.xa) * 10) / 10, estable: R(e) === P.est }; },
    dib(v, K, c) {
      const x = 90 + c.e * 35;
      let h = K.t(170, 20, c.i === 1 ? 'cloro y cloro' : `${c.na} y ${c.nb}`, 's tm');
      h += K.c(90, 78, c.a === 'H' ? 22 : c.a === 'Na' ? 34 : 30, 'fa') + K.c(230, 78, 30, 'fg') + K.t(90, 100, c.a, '') + K.t(230, 100, c.b, '');
      h += K.t(90, 132, `jala ${dec(c.xa)}`, 's tm') + K.t(230, 132, `jala ${dec(c.xb)}`, 's tm');
      h += K.c(x - 5, 66, 4.2, 'fk') + K.c(x + 5, 66, 4.2, 'fk');
      if (!c.estable) return h + K.t(160, 158, 'ahí no se quedan', 's tf');
      if (c.est === 4) return h + K.t(90, 52, '+', 'b tf') + K.t(250, 44, '−', 'b tf') + K.t(160, 158, 'enlace iónico', 's to');
      if (c.est === 3) return h + K.t(90, 52, 'un poco +', 's tf') + K.t(248, 44, 'un poco −', 's tf') + K.t(160, 158, 'covalente polar', 's to');
      return h + K.t(160, 158, 'covalente apolar', 's to');
    },
    lee: (v, c) => `Diferencia de fuerza: $${dec(c.xb)} - ${dec(c.xa)} = ${dec(c.dif)}$`,
    dice(v, c) {
      if (c.estable) return c.est === 4 ? 'El cloro jala tanto más que se queda con el electrón: quedan Na⁺ y Cl⁻. Enlace iónico.' : c.est === 3 ? 'El cloro jala más, pero no los arranca: quedan más cerca de él. Covalente polar.' : 'Los dos jalan igual: el par queda justo en el medio. Covalente apolar.';
      if (c.est === 2) return 'Ahí no se quedan: los dos átomos jalan con la misma fuerza.';
      return R(c.e) > c.est ? 'Tan lejos no llegan: el hidrógeno también jala y no los suelta del todo.' : `Ahí no se quedan: el ${c.nb} los jala con más fuerza que el ${c.na}.`;
    },
  };

  // Probador de conductividad: pila, bombillo y dos electrodos. Enciende solo si en la muestra hay cargas que se muevan.
  const MUESTRAS = [
    ['sal en grano', 0, 'La sal sólida tiene iones, pero están fijos en la red: no pueden llevar la carga.'],
    ['sal disuelta en agua', 1, 'El agua separó los iones de la sal: ahora se mueven y llevan la carga. Enciende.'],
    ['azúcar disuelta en agua', 0, 'El azúcar se disuelve en moléculas enteras, sin carga: nada lleva la corriente.'],
    ['alambre de cobre', 1, 'El cobre conduce aun sólido: sus electrones libres corren por todo el alambre.'],
    ['agua destilada', 0, 'El agua destilada casi no tiene iones: sola, prácticamente no conduce.'],
    ['sal fundida, muy caliente', 1, 'Fundida, la red se desarma y los iones quedan libres: conduce sin necesidad de agua.'],
  ];
  SIM.modelos.probador = {
    alto: 176, v: { m: 0 },
    mandos: { m: { min: 0, max: 5, paso: 1, et: 'Muestra que se prueba', rot: () => '' } },
    calc(v) { const i = xpClamp(R(v.m), 0, 5); return { i, nombre: MUESTRAS[i][0], on: MUESTRAS[i][1], por: MUESTRAS[i][2] }; },
    dib(v, K, c) {
      let h = K.r(24, 20, 40, 18, 'fz', 3) + K.t(44, 56, 'pila', 's tm') + K.pl([[64, 29], [124, 29], [124, 60]]) + K.pl([[200, 60], [200, 29], [257, 29]]) + K.pl([[283, 29], [312, 29], [312, 8], [12, 8], [12, 29], [24, 29]]);
      h += K.c(270, 29, 13, c.on ? 'fG' : 'fc') + K.t(270, 62, c.on ? 'enciende' : 'apagado', c.on ? 's tg' : 's tm');
      if (c.on) h += K.l(250, 12, 244, 6, 'lg') + K.l(290, 12, 296, 6, 'lg') + K.l(250, 46, 244, 52, 'lg') + K.l(290, 46, 296, 52, 'lg');
      const liquido = cls => K.pl([[100, 72], [100, 142], [224, 142], [224, 72]]) + K.r(102, 86, 120, 54, cls, 2);
      if (c.i === 0) for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) h += (r + k) % 2 ? K.c(132 + k * 15, 96 + r * 15, 4, 'fF') : K.c(132 + k * 15, 96 + r * 15, 6.5, 'fa');
      if (c.i === 1 || c.i === 5) h += liquido(c.i === 5 ? 'ff sn' : 'fa sn') + VV.particulas(132, 90, 62, 46, 6, { r: 3.5, a: 12, t: 1.4, tono: 'fF', semilla: 3 }) + VV.particulas(132, 90, 62, 46, 6, { r: 5, a: 12, t: 1.8, tono: 'fk', semilla: 8 });
      if (c.i === 2) h += liquido('fa sn') + VV.particulas(132, 90, 62, 46, 8, { r: 5, a: 10, t: 2, tono: 'fG', semilla: 5 });
      if (c.i === 3) h += K.r(124, 98, 76, 16, 'fg', 4) + VV.particulas(128, 100, 68, 12, 7, { r: 2.2, a: 12, t: 0.8, tono: 'fk', semilla: 2 });
      if (c.i === 4) h += liquido('fa sn');
      h += K.r(120, 60, 8, 72, 'fz', 2) + K.r(196, 60, 8, 72, 'fz', 2);
      return h + K.t(162, 164, c.nombre, '');
    },
    lee: (v, c) => (c.on ? 'Hay cargas que se mueven: pasa corriente' : 'No hay cargas que se muevan: no pasa corriente'),
    dice: (v, c) => c.por,
  };

  // Un compuesto iónico es neutro: los electrones que sueltan los metales son los que reciben los no metales.
  SIM.modelos['cargas-cero'] = {
    alto: 170, v: { a: 1, b: 1, m: 2, x: 1 },
    mandos: { a: { min: 1, max: 3, paso: 1, et: 'Átomos del metal' }, b: { min: 1, max: 3, paso: 1, et: 'Átomos del no metal' },
      m: { min: 1, max: 3, paso: 1, et: 'Electrones que pierde cada metal' }, x: { min: 1, max: 3, paso: 1, et: 'Electrones que gana cada no metal' } },
    calc(v) { const a = R(v.a), b = R(v.b), m = R(v.m), x = R(v.x); return { a, b, m, x, salen: a * m, entran: b * x, total: a * m - b * x }; },
    dib(v, K, c) {
      let h = K.t(58, 16, 'metal', 's tm') + K.t(168, 16, 'no metal', 's tm');
      for (let i = 0; i < c.a; i++) h += K.c(58, 44 + i * 46, 17, 'fa') + K.t(58, 49 + i * 46, `${c.m}+`, 's');
      for (let i = 0; i < c.b; i++) h += K.c(168, 44 + i * 46, 19, 'fg') + K.t(168, 49 + i * 46, `${c.x}−`, 's');
      for (let j = 0; j < c.entran; j++) { const px = 196 + (j % c.x) * 10, py = 44 + Math.floor(j / c.x) * 46; h += j < c.salen ? K.c(px, py, 3.6, 'fk') : aro(K, px, py, 3.6); }
      for (let j = c.entran; j < c.salen; j++) h += K.c(104 + ((j - c.entran) % 2) * 12, 34 + Math.floor((j - c.entran) / 2) * 14, 3.6, 'fF');
      if (c.total > 0) h += K.t(110, 150, 'sin dueño', 's tf');
      h += VV.num(284, 62, cargaTxt(c.total), '', c.total ? 'tf' : 'ta') + K.t(284, 86, 'carga total', 's tm');
      return h + K.t(284, 112, c.total ? 'no es neutro' : 'neutro', c.total ? 's tf' : 's to');
    },
    lee: (v, c) => `$${c.a} \\times (+${c.m}) + ${c.b} \\times (-${c.x}) = ${c.total}$`,
    dice: (v, c) => (c.total === 0 ? `Cada electrón que sale tiene dónde llegar: ${c.salen} salen y ${c.entran} entran. Queda neutro.`
      : c.total > 0 ? `${c.total === 1 ? 'Sobra 1 electrón' : `Sobran ${c.total} electrones`} sin dueño: falta no metal que reciba, o sobra metal.`
        : `${c.total === -1 ? 'Queda 1 puesto vacío' : `Quedan ${-c.total} puestos vacíos`}: falta metal que entregue, o sobra no metal.`),
  };

  // ================================================================================ 1 · el átomo y la tabla periódica
  {
    // De la regla al átomo: milímetro, micrómetro, picómetro.
    const escalaPm = (v, K) => {
      let h = '';
      let regla = K.r(16, 16, 96, 24, 'fg', 3);
      for (let k = 1; k < 10; k++) regla += K.l(16 + k * 9.6, 16, 16 + k * 9.6, k === 5 ? 30 : 25, 'lm');
      h += K.f(v.a, regla + K.t(222, 26, 'entre dos rayitas:', 's') + K.t(222, 42, '1 milímetro (mm)', 's tg'));
      h += K.f(v.b, K.c(64, 76, 17, 'fa') + K.c(60, 73, 5, 'fA') + K.t(222, 70, 'micrómetro: 1 mm ÷ 1 000', 's') + K.t(222, 86, 'una célula mide unos 10', 's tm'));
      h += K.f(v.c, atomo(K, 64, 128, 6, { r1: 9, dr: 8, rn: 2.4, re: 2.4 }) + K.t(222, 114, 'picómetro (pm):', 's') + K.t(222, 130, '1 micrómetro ÷ 1 000 000', 's tg'));
      h += K.f(v.d, K.t(222, 160, 'ancho de un átomo:', 's') + K.t(222, 176, 'de 60 a 500 pm', 's ta'));
      h += K.f(v.e, K.t(64, 164, 'núcleo: un punto', 's tf'));
      return h + K.f(v.f, K.t(64, 180, 'lo demás: vacío', 's tm'));
    };
    // Cuatro modelos del átomo, uno al lado del otro. Con v.m (práctica) se resalta el elegido y no hay notas.
    const modelos = (v, K) => {
      const X = [47, 129, 211, 293], sel = R(v.m || 0), y = 88;
      const pic = [
        x => K.c(x, y, 26, 'fa'),
        x => K.c(x, y, 26, 'ff') + [[-10, -8], [9, -11], [-3, 6], [12, 7], [-13, 9]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 26) + K.c(x, y, 3.2, 'fF') + [[-17, -12], [19, -6], [-6, 21]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 13, 'lm') + aro(K, x, y, 26, 'lm') + K.c(x, y, 3.2, 'fF') + K.c(x + 13, y, 3.4, 'fA') + K.c(x - 18.4, y - 18.4, 3.4, 'fA') + K.c(x, y + 26, 3.4, 'fA'),
      ];
      const quien = [['Dalton', '1803'], ['Thomson', '1897'], ['Rutherford', '1911'], ['Bohr', '1913']];
      const nota = [['esfera', 'maciza'], ['masa con', 'electrones'], ['núcleo', 'y vacío'], ['niveles', 'de energía']];
      let h = '';
      X.forEach((x, i) => {
        h += K.r(x - 38, 8, 76, 152, sel === i + 1 ? 'fa' : 'fc d', 10);
        h += K.f(v.m ? 1 : v.k - i, K.t(x, 26, quien[i][0], 's') + K.t(x, 42, quien[i][1], 's tm') + pic[i](x));
        h += K.f(v.m ? 0 : v.k - i, K.t(x, 134, nota[i][0], 's ta') + K.t(x, 150, nota[i][1], 's ta'));
      });
      return h + K.f(v.z, K.t(170, 180, 'cada modelo corrige al anterior', 's to'));
    };
    // Un átomo que se llena capa por capa.
    const capasDib = (v, K) => {
      const e = R(v.e), cs = capas(e);
      let h = atomo(K, 100, 92, e, { r1: 20, dr: 15, capas: 3, ult: v.u > 0.5 });
      if (e < 1) return h + K.t(250, 62, 'solo el núcleo', 's tm');
      h += K.t(250, 36, NOMB[e], 'ta') + K.t(250, 58, `${e} ${e === 1 ? 'electrón' : 'electrones'}`, 's') + K.t(250, 86, cs.join(' · '), 'b') + K.t(250, 104, 'por capa', 's tm');
      h += K.f(v.u, K.t(250, 130, `externos: ${cs[cs.length - 1]}`, 's tg'));
      return h + K.f(v.w, K.t(250, 154, 'los que se mueven', 's tm') + K.t(250, 170, 'al unirse', 's tm'));
    };
    // Escalera de niveles de energía (los de arriba quedan más juntos) y un electrón que sube o baja.
    const NY = [0, 150, 100, 66, 44];
    const yNivel = n => { const a = xpClamp(n, 1, 4), i = Math.floor(a); return i >= 4 ? NY[4] : NY[i] + (NY[i + 1] - NY[i]) * (a - i); };
    const escalera = K => { let h = K.c(135, 176, 7, 'fF') + K.t(150, 180, 'núcleo', 's tm', 'start'); for (let n = 1; n <= 4; n++) h += K.l(70, NY[n], 200, NY[n], 'lm') + K.t(62, NY[n] + 4, `nivel ${n}`, 's tm', 'end'); return h; };
    const nivelesDib = (v, K) => {
      let h = escalera(K) + K.c(135, yNivel(v.n || 1), 6, 'fA');
      h += K.f(v.c, K.ar(226, 150, 226, 70, 'lf gr') + K.t(278, 106, 'recibe', 's tf') + K.t(278, 122, 'energía', 's tf'));
      h += K.f(v.p, K.t(135, 26, 'arriba no se queda', 's tm'));
      h += K.f(v.l, onda(K, 150, 112, 4) + K.t(294, 116, 'luz', 'tg'));
      h += K.f(v.s, K.t(276, 142, 'salto grande:', 's tm') + K.t(276, 158, 'más energía', 's tg'));
      return h + K.f(v.h, K.t(250, 196, 'litio: rojo · potasio: lila', 's ta'));
    };
    // Las primeras veinte casillas de la tabla: metales, no metales y gases nobles.
    const CLASE = z => ([2, 10, 18].includes(z) ? 'o' : [3, 4, 11, 12, 13, 19, 20].includes(z) ? 'm' : [5, 14].includes(z) ? 'x' : 'n');
    const CASILLAS = [[1, 0, 0], [2, 7, 0], [19, 0, 3], [20, 1, 3]];
    for (let z = 3; z <= 18; z++) CASILLAS.push([z, (z - 3) % 8, 1 + Math.floor((z - 3) / 8)]);
    const tablaMini = (v, K) => {
      let h = '';
      for (const [z, col, fila] of CASILLAS) {
        const x = 26 + col * 36, y = 34 + fila * 34, c = CLASE(z);
        const f = c === 'm' && v.m > 0.5 ? 'fa' : c === 'o' && v.o > 0.5 ? 'fo' : c === 'n' && (z === 1 ? v.h > 0.5 : v.n > 0.5) ? 'fg' : 'fc';
        h += K.r(x, y, 34, 30, f, 4) + K.t(x + 17, y + 20, SIMB[z], 's');
      }
      let cab = '';
      for (let c = 0; c < 8; c++) cab += K.t(43 + c * 36, 26, c + 1, 's tm');
      h += K.f(v.g, cab);
      return h + K.f(v.m, VV.chip(60, 188, 'metales', 'fa')) + K.f(v.n, VV.chip(162, 188, 'no metales', 'fg')) + K.f(v.o, VV.chip(272, 188, 'gases nobles', 'fo'));
    };
    // Cuatro átomos de cloro y su promedio.
    const bola = (K, x, y, r, s, f, cls = '') => K.c(x, y, r, f) + K.t(x, y + 5, s, cls);
    const promedioDib = (v, K) => {
      let h = K.f(v.a, bola(K, 60, 56, 24, '35', 'fa') + K.t(60, 100, '17 p + 18 n', 's tm'));
      h += K.f(v.b, bola(K, 280, 56, 24, '37', 'fg') + K.t(280, 100, '17 p + 20 n', 's tm'));
      h += K.f(v.c, bola(K, 132, 56, 24, '35', 'fa') + bola(K, 204, 56, 24, '35', 'fa'));
      h += K.f(v.d, K.t(170, 134, '3 × 35 + 37 = 142', ''));
      h += K.f(v.e, K.t(170, 160, '142 ÷ 4 = 35.5', 'b tg'));
      return h + K.f(v.f, K.t(170, 186, 'ningún átomo vale 35.5: es un promedio', 's tm'));
    };

    xpDetalla('icf-cn-atomo-1', {
      luego: {
        'Desde cero: de qué está hecha la materia': [
          ['Paso a paso: el picómetro, la regla de los átomos',
            xpMira('dibujo', 'Un átomo es tan pequeño que el milímetro no sirve para medirlo. Su unidad es el **picómetro**, que se escribe **pm**.', { dib: escalaPm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 192 }, [
              ['Un milímetro es el espacio entre dos rayitas seguidas de una regla escolar.', { a: 1 }],
              ['Parte ese milímetro en mil pedazos: cada uno es un micrómetro. Una célula mide unos diez.', { b: 1 }],
              ['Parte un micrómetro en un millón de pedazos: cada uno es un picómetro.', { c: 1 }],
              ['Un átomo mide entre 60 y 500 picómetros de ancho. Por eso nadie lo ve.', { d: 1 }],
              ['Y el núcleo es decenas de miles de veces más angosto que el átomo entero.', { e: 1 }],
              ['Casi todo el átomo es espacio vacío, con los electrones lejos del núcleo.', { f: 1 }],
            ], 'Picómetro, pm: la unidad para medir átomos. Un átomo mide cientos de pm y casi todo es vacío.'),
            xpHaz('dibujo', 'El radio de un átomo de cloro es de unos **100 pm**. Sube la barra hasta ese valor: las líneas van de 40 en 40.', {
              dib: (v, K) => { let h = K.t(60, 14, 'radio (pm)', 's tm'); for (let k = 0; k <= 4; k++) { const y = 150 - k * 30; h += K.l(96, y, 250, y, k ? 'ls' : 'lm') + K.t(88, y + 4, k * 40, 's tm', 'end'); } return h + K.r(150, 150 - v.h * 0.75, 46, v.h * 0.75, 'fa', 3) + K.t(173, 168, 'cloro', 's'); },
              v: { h: 40 }, metas: { h: 100 }, alto: 226, dice: () => 'Cada línea vale 40 pm: mira entre cuáles dos queda el tope de la barra.',
              manijas: [{ k: 'h', min: 10, max: 160, paso: 10, et: 'altura de la barra', rot: () => '' }], pista: 'Busca las dos líneas entre las que cae el valor y decide a qué parte del camino queda.' }, 'Entre 80 y 120 hay 40: el 100 queda justo a la mitad del camino.')],
        ],
        'Tres partículas': [
          ['La historia de una idea: cuatro modelos del átomo',
            xpMira('dibujo', 'Nadie ha visto un átomo por dentro. Lo que hay son **modelos**: dibujos que se corrigen cuando un experimento los contradice.', { dib: modelos, v: { k: 0, z: 0 }, alto: 190 }, [
              ['Un modelo es una idea de cómo es algo que no se puede ver directamente.', {}],
              ['Dalton, en 1803: cada átomo es una esfera maciza, sin partes por dentro.', { k: 1 }],
              ['Thomson descubrió el electrón en 1897: el átomo sí tiene partes, y con carga.', { k: 2 }],
              ['Rutherford, en 1911, disparó partículas contra una lámina de oro: casi todas pasaron derecho.', { k: 3 }],
              ['Concluyó que hay un núcleo diminuto en el centro y que el resto es vacío.', {}],
              ['Bohr, en 1913: los electrones solo pueden estar en ciertos niveles de energía.', { k: 4 }],
              ['Ninguno se equivocó por descuido: cada uno explicó lo que se sabía en su época.', { z: 1 }],
            ], 'Dalton: esfera. Thomson: electrón. Rutherford: núcleo. Bohr: niveles. Cada modelo corrige al anterior.'),
            xpHaz('dibujo', 'Recorre la historia y detente en el **primer** modelo en el que el átomo tiene un **núcleo** pequeño y casi todo es vacío.', {
              dib: modelos, v: { m: 1 }, metas: { m: 3 }, alto: 214,
              dice: v => ['', 'Una esfera maciza: aquí todavía no hay partes.', 'Electrones repartidos dentro de una masa positiva.', 'Un punto en el centro y los electrones lejos.', 'El centro sigue ahí; ahora los electrones van por niveles.'][R(v.m)],
              manijas: [{ k: 'm', min: 1, max: 4, paso: 1, et: 'modelo', rot: () => '' }], pista: 'Mira los dibujos, no los nombres: busca el primero que tiene un punto en el centro.' }, 'El experimento de la lámina de oro mostró el núcleo: es el modelo de Rutherford.')],
          ['Capas: dónde se acomodan los electrones',
            xpMira('dibujo', 'Los electrones se acomodan en **capas** alrededor del núcleo. Los de la última capa se llaman **electrones de valencia**.', { dib: capasDib, v: { e: 0, u: 0, w: 0 }, alto: 184 }, [
              ['Los electrones no andan en cualquier parte: se acomodan por capas. Este es el hidrógeno.', { e: 1 }],
              ['La primera capa, la más cercana al núcleo, se llena con solo dos electrones.', { e: 2 }],
              ['El tercer electrón ya no cabe ahí: abre una segunda capa. Así es el litio.', { e: 3 }],
              ['La segunda capa recibe hasta ocho. Con diez electrones, el neón la deja llena.', { e: 10 }],
              ['El sodio tiene once: el último queda solo en una tercera capa.', { e: 11 }],
              ['Los de la última capa se llaman electrones externos o de valencia.', { u: 1 }],
              ['Son los que el átomo pierde, gana o comparte cuando se une con otros.', { w: 1 }],
            ], 'Las capas se llenan de adentro hacia afuera: 2, 8, 8. Los de la última son los de valencia.'),
            xpHaz('dibujo', 'Agrega electrones de uno en uno hasta armar el átomo neutro con **3 capas** y **6 electrones externos**.', {
              dib: capasDib, v: { e: 1, u: 1, w: 0 }, cumple: v => R(v.e) === 16, sol: { e: 16 }, alto: 232,
              lee: v => `$${capas(v.e).join(' + ')} = ${R(v.e)}$`, dice: v => `${capas(v.e).length} ${capas(v.e).length === 1 ? 'capa' : 'capas'} y ${capas(v.e).at(-1)} en la última. Una capa nueva solo se abre cuando la anterior se llena.`,
              manijas: [{ k: 'e', min: 1, max: 18, paso: 1, et: 'electrones' }], pista: 'Llena primero las dos capas de adentro y después cuenta los que van en la tercera.' }, '$2 + 8 + 6 = 16$ electrones: es el azufre, con 6 electrones de valencia.')],
          ['Niveles de energía: de dónde sale la luz',
            xpMira('dibujo', 'Cada capa es también un **nivel de energía**. Cuando un electrón baja de nivel, el átomo **emite luz**.', { dib: nivelesDib, v: { n: 1, c: 0, p: 0, l: 0, s: 0, h: 0 }, alto: 206 }, [
              ['Cuanto más lejos del núcleo está un nivel, más energía tiene el electrón que anda en él.', {}],
              ['Si el átomo recibe energía, por ejemplo calor, un electrón salta a un nivel más alto.', { n: 3, c: 1 }],
              ['Allá arriba no se queda: es inestable, como una pelota en lo alto de una escalera.', { p: 1 }],
              ['Al regresar a su nivel devuelve esa energía, y la devuelve en forma de luz.', { n: 1, c: 0, p: 0, l: 1 }],
              ['Un salto grande da luz de más energía; uno corto, de menos. Cada salto tiene su color.', { s: 1 }],
              ['Cada elemento tiene sus propios niveles: el litio da llama roja y el potasio, lila.', { h: 1 }],
              ['Por eso, mirando la luz que emite algo, se sabe qué elementos tiene.', {}],
            ], 'Sube de nivel: absorbe energía. Baja de nivel: emite luz. Cada elemento emite sus propios colores.'),
            xpHaz('dibujo', 'Escoge de qué nivel **sale** el electrón y a cuál **llega** para que el átomo **emita luz** con el salto más grande.', {
              dib: (v, K) => {
                const a = R(v.a), b = R(v.b), ym = (NY[a] + NY[b]) / 2;
                let h = escalera(K) + K.c(135, NY[a], 7, 'fc') + (a === b ? '' : K.ar(135, NY[a], 135, NY[b] + (b > a ? 7 : -7), b > a ? 'lf' : 'lg')) + K.c(135, NY[b], 6, 'fA');
                if (b < a) h += onda(K, 152, ym, a - b) + K.t(288, ym + 5, 'luz', 'tg');
                if (b > a) h += K.t(270, ym - 4, 'recibe', 's tf') + K.t(270, ym + 12, 'energía', 's tf');
                return a === b ? h + K.t(270, 104, 'sin salto', 's tm') : h;
              },
              v: { a: 1, b: 3 }, cumple: v => R(v.a) === 4 && R(v.b) === 1, sol: { a: 4, b: 1 }, alto: 276,
              dice: v => (v.b > v.a ? 'Sube de nivel: para eso tiene que recibir energía, no la emite.' : v.a === v.b ? 'Sale y llega al mismo nivel: no hay salto ni luz.' : v.a === 4 && v.b === 1 ? 'Baja por toda la escalera: el salto más grande que hay.' : 'Baja y emite luz, pero todavía hay un salto más grande que este.'),
              manijas: [{ k: 'a', min: 1, max: 4, paso: 1, et: 'sale del nivel' }, { k: 'b', min: 1, max: 4, paso: 1, et: 'llega al nivel' }], pista: 'Para emitir luz tiene que bajar. Y para que el salto sea grande, que baje lo más que pueda.' }, 'Del nivel 4 al 1: el electrón baja lo máximo y el átomo emite la luz de más energía.')],
        ],
        'Isótopos e iones': [
          ['La regla del octeto: por qué se forman los iones',
            simMira('atomo-ion', 'Los **gases nobles** casi no reaccionan. La **regla del octeto** dice que los demás átomos ganan o pierden electrones para parecerse a ellos.', { p: 10, e: 10 }, [
              ['Los gases nobles, como el neón, tienen su última capa completa. Por eso casi no reaccionan.', {}],
              ['Regla del octeto: los demás átomos tienden a quedar con ocho electrones en la última capa.', {}],
              ['El sodio tiene un solo electrón externo. Le queda más fácil soltarlo que conseguir siete.', { p: 11, e: 11 }],
              ['Al perderlo queda con diez electrones, como el neón, y con carga positiva.', { e: 10 }],
              ['Al cloro, en cambio, le falta uno para completar ocho en su última capa.', { p: 17, e: 17 }],
              ['Lo gana: queda con dieciocho, como el argón, y con carga negativa.', { e: 18 }],
              ['El helio es la excepción: su única capa se llena con dos electrones.', { p: 2, e: 2 }],
            ], 'Octeto: los átomos ganan o pierden electrones hasta quedar con la última capa completa, como un gas noble.'),
            xpHaz('hoja', 'Pon al margen qué hará cada átomo para quedar con la última capa completa.', { modo: 'margen', rotulos: ['gana 1 electrón', 'pierde 2 electrones', 'no cambia'], meta: [1, 2, 0], paras: [['Calcio: tiene 2 electrones externos'], ['Argón: su última capa ya tiene 8'], ['Flúor: tiene 7 electrones externos']], pista: 'Pregunta qué es más corto para llegar a ocho: soltar los pocos que hay o conseguir los que faltan.' }, 'El calcio suelta sus 2, el flúor consigue 1 y el argón, que es gas noble, se queda como está.')],
        ],
        'La tabla': [
          ['Metales, no metales y gases nobles',
            xpMira('dibujo', 'En la tabla, los **metales** quedan a la izquierda, los **no metales** a la derecha y los **gases nobles** en la última columna.', { dib: tablaMini, v: { g: 0, m: 0, n: 0, o: 0, h: 0 }, alto: 208 }, [
              ['Esta es la parte alta de la tabla. Cada casilla es un elemento, ordenado por sus protones.', {}],
              ['El número de arriba dice cuántos electrones externos tienen los de esa columna.', { g: 1 }],
              ['A la izquierda están los metales: brillan, conducen la electricidad y tienen pocos electrones externos.', { m: 1 }],
              ['Como son pocos, tienden a perderlos: los metales forman iones positivos.', {}],
              ['A la derecha están los no metales: les faltan pocos para ocho y tienden a ganarlos.', { n: 1 }],
              ['La última columna son los gases nobles: capa completa, casi no reaccionan.', { o: 1 }],
              ['El hidrógeno es un no metal aunque esté a la izquierda. Casi todo el resto de la tabla son metales.', { h: 1 }],
            ], 'Metales a la izquierda: pierden electrones. No metales a la derecha: los ganan. Gases nobles: completos.'),
            xpHaz('dibujo', 'Recorre el tercer periodo, del sodio al argón, hasta el elemento que **gana 2 electrones** para completar ocho.', {
              dib: (v, K) => {
                const k = R(v.k), z = 10 + k;
                let h = atomo(K, 80, 66, z, { r1: 13, dr: 12, ult: true }) + K.t(232, 40, NOMB[z], 'ta') + K.t(232, 62, `externos: ${k}`, 's tg') + K.t(232, 84, ['', 'metal', 'metal', 'metal', 'metaloide', 'no metal', 'no metal', 'no metal', 'gas noble'][k], 's');
                for (let i = 1; i <= 8; i++) h += K.r(26 + (i - 1) * 36, 122, 34, 30, i === k ? 'fa' : 'fc', 4) + K.t(43 + (i - 1) * 36, 142, SIMB[10 + i], 's');
                return h;
              },
              v: { k: 1 }, metas: { k: 6 }, alto: 232,
              dice: v => (v.k <= 3 ? 'Metal: tiene pocos externos y le queda más fácil perderlos.' : v.k === 4 ? 'Metaloide: a medio camino entre metal y no metal; suele compartir.' : v.k === 8 ? 'Gas noble: capa completa. No gana ni pierde.' : 'No metal: cuenta cuántos le faltan a sus externos para llegar a ocho.'),
              manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'casilla del tercer periodo', rot: () => '' }], pista: 'Si gana 2 y queda con ocho, antes de ganarlos tenía dos menos.' }, 'El azufre tiene 6 electrones externos: con 2 más completa ocho y queda como ion 2−.')],
        ],
        'Más difícil: leer una casilla de la tabla': [
          ['Paso a paso: número de masa y masa atómica promedio',
            xpMira('dibujo', 'El **número de masa** es de un solo átomo y siempre es entero. La **masa atómica** de la tabla es el promedio de muchos átomos.', { dib: promedioDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['El número de masa cuenta los protones y neutrones de un átomo: siempre da un entero.', { a: 1 }],
              ['Pero el cloro de la naturaleza mezcla dos isótopos: el cloro 35 y el cloro 37.', { b: 1 }],
              ['De cada cuatro átomos de cloro, más o menos tres son del liviano y uno del pesado.', { c: 1 }],
              ['Se promedian: tres veces 35 más una vez 37, y el total entre cuatro.', { d: 1 }, '$3 \\times 35 + 37 = 142$'],
              ['Da 35.5: esa es la masa atómica que trae la casilla del cloro.', { e: 1 }, '$142 \\div 4 = 35.5$'],
              ['Ningún átomo de cloro tiene masa 35.5: es un promedio, como decir 2.5 hijos por familia.', { f: 1 }],
            ], 'Número de masa: entero, de un átomo. Masa atómica: promedio de los isótopos, por eso trae decimales.'),
            xpHaz('dibujo', 'El boro natural mezcla **boro 10** y **boro 11**. Pon cuántos de cada 10 átomos son boro 11 para que el promedio dé **10.8**.', {
              dib: (v, K) => { const k = R(v.k); let h = ''; for (let i = 0; i < 10; i++) h += bola(K, 35 + i * 30, 46, 13, i < k ? '11' : '10', i < k ? 'fg' : 'fa', 's'); return h + VV.num(170, 112, dec(10 + k / 10)) + K.t(170, 134, 'promedio de los 10', 's tm'); },
              v: { k: 5 }, metas: { k: 8 }, alto: 222,
              lee: v => `$\\dfrac{${R(v.k)} \\times 11 + ${10 - R(v.k)} \\times 10}{10} = ${dec(10 + R(v.k) / 10)}$`, dice: () => 'Con más átomos pesados, el promedio se acerca a 11; con menos, a 10.',
              manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'átomos de boro 11' }], pista: 'El promedio queda mucho más cerca de 11 que de 10: tiene que haber más del pesado.' }, '$(8 \\times 11 + 2 \\times 10) \\div 10 = 10.8$: ocho de cada diez átomos son boro 11.')],
          ['Errores comunes sobre el átomo',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** muy comunes sobre el átomo. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoBola, ['átomo: bolita', 'maciza'], icoVacio, ['casi todo', 'es vacío']],
              [icoAtomo('fz'), ['perdió un electrón', 'ya no es sodio'], icoAtomo('fF'), ['11 protones:', 'aún es sodio']],
              [icoNucleo, ['masa 23:', '23 neutrones'], icoNucleo, ['23 − 11 protones', '= 12 neutrones']],
              [icoEntra, ['ganó un electrón:', 'carga positiva'], icoEntra, ['el electrón es −:', 'carga negativa']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'gana electrones: −  ·  los pierde: +', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: imaginar el átomo como una bolita maciza. Casi todo él es espacio vacío.', { f1: 1 }],
              ['Error 2: creer que un ion es otro elemento. Los protones no cambiaron: es el mismo.', { f2: 1 }],
              ['Error 3: creer que el número de masa son los neutrones. Hay que restarle los protones.', { f3: 1 }],
              ['Error 4: creer que ganar un electrón deja carga positiva. El electrón es negativo.', { f4: 1 }],
              ['Ganar electrones deja carga negativa; perderlos, positiva. Suena al revés, pero así es.', { z: 1 }],
            ], 'Vacío por dentro; el ion sigue siendo el mismo elemento; neutrones = masa − protones; ganar electrones da carga −.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un átomo con 15 protones y 18 electrones tiene carga 3−'], ['El ion K⁺ dejó de ser potasio'], ['Con número de masa 31 y 15 protones hay 16 neutrones'], ['El átomo es una esfera maciza, sin huecos']], pista: 'Compara protones con electrones, y réstale los protones al número de masa.' }, '$15 - 18 = -3$ y $31 - 15 = 16$: la carga sale de los electrones y los neutrones, de restar.')],
        ],
      },
      practica: {
        'La historia de una idea: cuatro modelos del átomo': ['atomo-lamina-oro'],
        'Niveles de energía: de dónde sale la luz': ['atomo-salto-luz'],
        'Isótopos e iones': ['atomo-isotopo-ion'],
        'Metales, no metales y gases nobles': ['atomo-casilla-tabla'],
        'Paso a paso: número de masa y masa atómica promedio': ['atomo-mezcla-isotopos', 'completa-solucion'],
        'Errores comunes sobre el átomo': ['caza-error'],
      },
      cierre: 'Protones: qué elemento es. Capas y electrones externos: cómo reacciona. Octeto: por qué hay iones. La tabla lo ordena.',
    });

    // Armar un ion moviendo los electrones de la última capa (va después de la explicación del octeto).
    xpSuma('icf-cn-atomo-1', {
      'La regla del octeto: por qué se forman los iones': [
        simHaz('atomo-ion', 'Este es **magnesio** neutro. Quítale o ponle **electrones** hasta que su última capa quede completa por el camino más corto.',
          { v: { p: 12, e: 12 }, mueve: ['e'], hasta: (c, v) => v.p === 12 && v.e === 10, sol: { e: 10 } },
          'Soltó sus 2 electrones externos: quedó con 10, como el neón, y con carga 2+.'),
        simHaz('atomo-ion', 'Este es **azufre** neutro. Dale los **electrones** que le faltan para completar su última capa.',
          { v: { p: 16, e: 16 }, mueve: ['e'], hasta: (c, v) => v.p === 16 && v.e === 18, sol: { e: 18 },
            predice: { q: 'Al azufre le faltan 2 electrones para completar ocho. Si los gana, su carga queda…', ops: ['2−', '2+', 'en cero'], bien: 0,
              porque: 'Cada electrón que entra suma una carga negativa: con dos de más queda 2−.' } },
          'Ganó 2 electrones: quedó con 18, como el argón, y con carga 2−.'),
      ],
    });
  }

  // ============================================================================================== 2 · tipos de enlace
  {
    // Las tres pruebas: fundir, disolver y conducir.
    const pruebas = (v, K) => {
      let h = '';
      [[60, 'fundir'], [170, 'disolver'], [280, 'conducir']].forEach(([x, s]) => { h += K.r(x - 50, 8, 100, 150, 'fc d', 10) + K.t(x, 28, s, 'ta'); });
      h += K.f(v.a, K.r(24, 66, 28, 26, 'fz', 3) + K.ar(58, 80, 72, 80, 'lm') + `<ellipse class="xf fa" cx="90" cy="88" rx="16" ry="6"/>` + K.t(60, 124, 'de sólido', 's') + K.t(60, 140, 'a líquido', 's'));
      h += K.f(v.b, vaso(K, 146, 46, 48, 56, 0.75, 8) + K.t(170, 124, 'se reparte', 's') + K.t(170, 140, 'en el agua', 's'));
      h += K.f(v.c, K.r(244, 84, 30, 14, 'fz', 3) + K.pl([[259, 84], [259, 60], [288, 60]]) + K.pl([[274, 91], [300, 91], [300, 72]]) + K.c(300, 60, 12, 'fG') + K.t(280, 124, 'deja pasar', 's') + K.t(280, 140, 'la corriente', 's'));
      h += K.f(v.c - 1, K.c(259, 70, 2.6, 'fk') + K.c(272, 60, 2.6, 'fk') + K.c(288, 91, 2.6, 'fk') + K.t(170, 192, 'corriente: cargas que se mueven', 's ta'));
      return h + K.f(v.a - 1, K.t(170, 174, 'fusión alta: partículas bien agarradas', 's tg'));
    };
    // Sodio, neón y cloro con su última capa.
    const octeto2 = (v, K) => {
      let h = K.f(v.a, atomo(K, 60, 76, 11, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(60, 22, 'sodio', 's') + K.t(60, 128, 'externos: 1', 's tg'));
      h += K.f(v.b, atomo(K, 170, 76, 10, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(170, 22, 'neón', 's') + K.t(170, 128, 'externos: 8', 's tg') + K.t(170, 146, 'estable', 's to'));
      h += K.f(v.c, K.t(60, 146, 'metal: suelta 1', 's ta'));
      h += K.f(v.d, atomo(K, 280, 76, 17, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(280, 22, 'cloro', 's') + K.t(280, 128, 'externos: 7', 's tg') + K.t(280, 146, 'no metal: falta 1', 's ta'));
      return h + K.f(v.e, K.t(170, 178, 'solos no pueden: necesitan a otro átomo', 's to'));
    };
    // Los tres enlaces por dentro: red de iones, moléculas sueltas y mar de electrones.
    const tresClases = (v, K) => {
      let h = '';
      [[60, 'iónico'], [170, 'covalente'], [280, 'metálico']].forEach(([x, s]) => { h += K.r(x - 52, 8, 104, 150, 'fc d', 10) + K.t(x, 26, s, 'ta'); });
      let red = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) red += (r + c) % 2 ? K.c(27 + c * 22, 44 + r * 22, 6, 'fF') : K.c(27 + c * 22, 44 + r * 22, 9.5, 'fa');
      h += K.f(v.a, red + K.t(60, 134, 'red de iones', 's')) + K.f(v.a - 1, K.t(60, 150, 'fijos', 's tf'));
      let mol = '';
      [[140, 52], [192, 48], [162, 82], [200, 96], [140, 108]].forEach(([x, y], i) => { const g = i * 1.3; mol += K.c(x + 9 * Math.cos(g), y + 9 * Math.sin(g), 4.5, 'fc') + K.c(x + 9 * Math.cos(g + 1.9), y + 9 * Math.sin(g + 1.9), 4.5, 'fc') + K.c(x, y, 7.5, 'fg'); });
      h += K.f(v.b, mol + K.t(170, 134, 'moléculas', 's') + K.t(170, 150, 'sin carga', 's tm'));
      let mar = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) mar += K.c(244 + c * 24, 48 + r * 28, 8, 'fz');
      h += K.f(v.c, mar + VV.particulas(232, 36, 96, 84, 10, { r: 2.6, a: 14, t: 1.1, tono: 'fA', semilla: 6 }) + K.t(280, 134, 'mar de electrones', 's') + K.t(280, 150, 'libres', 's to'));
      return h + K.f(v.d, K.t(170, 184, 'conduce: si hay cargas que se muevan', 's tg'));
    };
    // Tres medidas de una planta y cuánto creció cada tramo.
    const pctDib = (v, K) => {
      let h = K.l(30, 150, 310, 150, 'lm');
      h += K.f(v.a, [[60, 20], [150, 30], [240, 42]].map(([x, n]) => K.r(x, 150 - n * 2, 40, n * 2, 'fa', 3) + K.t(x + 20, 144 - n * 2, n, 's')).join(''));
      h += K.f(v.b, K.ar(104, 104, 144, 90, 'lg') + K.t(118, 82, '+10', 's tg') + K.ar(194, 84, 234, 66, 'lg') + K.t(208, 58, '+12', 's tg'));
      h += K.f(v.c, K.t(125, 174, '10 ÷ 20: 50 %', 's tg'));
      h += K.f(v.d, K.t(225, 174, '12 ÷ 30: 40 %', 's tm'));
      return h + K.f(v.e, K.t(170, 198, 'en porcentaje gana el primer tramo', 's to'));
    };

    xpDetalla('icf-cn-atomo-2', {
      luego: {
        'Desde cero: por qué se pegan los átomos': [
          ['Tres pruebas: fundir, disolver y conducir',
            xpMira('dibujo', 'Un enlace no se ve, pero se delata. A cada sustancia se le hacen tres pruebas: **fundirla**, **disolverla** y ver si **conduce**.', { dib: pruebas, v: { a: 0, b: 0, c: 0 }, alto: 202 }, [
              ['Para descubrir un enlace no hace falta ver átomos: basta hacerle tres pruebas a la sustancia.', {}],
              ['Fundir es pasar de sólido a líquido. La temperatura a la que ocurre es el punto de fusión.', { a: 1 }],
              ['Un punto de fusión alto dice que las partículas están agarradas con mucha fuerza.', { a: 2 }],
              ['Disolverse es repartirse en el agua hasta que no se ven granos.', { b: 1 }],
              ['Conducir es dejar pasar la corriente eléctrica. Se prueba con una pila y un bombillo.', { c: 1 }],
              ['La corriente son cargas que se mueven. Sin cargas libres, el bombillo no enciende.', { c: 2 }],
            ], 'Fundir: de sólido a líquido. Disolver: repartirse en el agua. Conducir: dejar pasar cargas que se mueven.'),
            xpHaz('dibujo', 'Hay tres sólidos en la estufa. Calienta hasta que **dos** estén fundidos y el otro siga sólido.', {
              dib: (v, K) => {
                let h = VV.num(170, 34, R(v.T), '°C');
                [[60, 'azufre', 115], [170, 'estaño', 232], [280, 'bromuro de sodio', 747]].forEach(([x, s, pf]) => {
                  h += (v.T >= pf ? `<ellipse class="xf fa" cx="${x}" cy="98" rx="30" ry="8"/>` : K.r(x - 20, 70, 40, 34, 'fz', 4)) + K.t(x, 128, s, 's') + K.t(x, 144, `funde a ${pf} °C`, 's tm');
                });
                return h;
              },
              v: { T: 0 }, cumple: v => v.T >= 250 && v.T < 750, sol: { T: 400 }, alto: 226,
              dice: v => (v.T < 115 ? 'Todavía ninguno llega a su punto de fusión.' : v.T < 232 ? 'Ya se fundió el azufre: sus partículas eran las menos agarradas.' : v.T < 747 ? 'Dos ya son líquidos. La sal sigue sólida: su red es muy firme.' : 'Se fundieron los tres: te pasaste del punto de fusión de la sal.'),
              manijas: [{ k: 'T', min: 0, max: 900, paso: 50, et: 'temperatura (°C)' }], pista: 'Busca una temperatura que quede por encima de dos puntos de fusión y por debajo del tercero.' }, 'Entre 232 °C y 747 °C: el azufre y el estaño ya fundieron; la sal, de unión más fuerte, todavía no.'),
          ],
          ['Recuerda: ocho electrones y quién los consigue',
            xpMira('dibujo', 'Todo enlace sale de lo mismo: cada átomo busca **ocho electrones** en su última capa, y **solo** no lo logra.', { dib: octeto2, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 190 }, [
              ['En la lección anterior viste las capas: los electrones de la última son los externos.', { a: 1 }],
              ['También viste el octeto: un átomo queda estable con ocho electrones en su última capa.', { b: 1 }],
              ['Un metal, como el sodio, tiene pocos externos: le sale más fácil soltarlos.', { c: 1 }],
              ['Un no metal, como el cloro, tiene siete: le sale más fácil conseguir el que falta.', { d: 1 }],
              ['Ninguno lo logra solo. Para completar su capa necesita a otro átomo: eso es un enlace.', { e: 1 }],
            ], 'Metal: pocos electrones externos, los suelta. No metal: casi ocho, consigue los que faltan.'),
            xpHaz('hoja', 'Pon al margen qué hace cada átomo para completar su última capa.', { modo: 'margen', rotulos: ['pierde electrones', 'gana electrones', 'ya está completo'], meta: [1, 0, 2], paras: [['Yodo: no metal con 7 electrones externos'], ['Potasio: metal con 1 electrón externo'], ['Kriptón: gas noble con 8 electrones externos']], pista: 'Mira si es metal o no metal y cuántos electrones externos tiene.' }, 'El yodo consigue 1, el potasio suelta el suyo y el kriptón no necesita nada.')],
        ],
        Compartir: [
          ['Paso a paso: quién jala más los electrones',
            simMira('enlace-jala', 'Cada átomo **jala** los electrones del enlace con cierta fuerza: eso es su **electronegatividad**. Compararlas decide el enlace.', { par: 1, e: 2 }, [
              ['La electronegatividad es un número: cuanto más alto, más fuerte jala ese átomo los electrones.', {}],
              ['Dos cloros jalan igual, 3.2 cada uno: el par queda en el medio. Es covalente apolar.', {}],
              ['Hidrógeno y cloro: 2.2 contra 3.2. En el medio los electrones no se quedan.', { par: 2, e: 2 }],
              ['Se corren hacia el cloro, que queda un poco negativo. Es covalente polar.', { e: 3 }],
              ['Sodio y cloro: 0.9 contra 3.2. La diferencia es enorme.', { par: 0, e: 2 }],
              ['El cloro se lleva el electrón del todo: ya no comparten. Es iónico.', { e: 4 }],
              ['Diferencia nula, apolar; mediana, polar; muy grande, iónico.', {}],
            ], 'Electronegatividad: qué tan fuerte jala. Igual: apolar. Algo distinta: polar. Muy distinta: iónico.'),
            simHaz('enlace-jala', 'Pasa a la pareja **hidrógeno y cloro** y deja los **electrones** del enlace donde se quedan de verdad.',
              { v: { par: 1, e: 2 }, hasta: (c, v) => v.par === 2 && c.estable, sol: { par: 2, e: 3 },
                predice: { q: 'El cloro jala más que el hidrógeno. Los electrones del enlace quedan…', ops: ['más cerca del cloro', 'justo en el medio', 'más cerca del hidrógeno'], bien: 0,
                  porque: 'El que más jala acerca los electrones, y ese lado queda un poco negativo.' } },
              'Jalan distinto, pero ninguno se los arranca al otro: covalente polar.'),
            simHaz('enlace-jala', 'Ahora la pareja **sodio y cloro**: lleva los **electrones** hasta donde quedan estables.',
              { v: { par: 2, e: 3 }, hasta: (c, v) => v.par === 0 && c.estable, sol: { par: 0, e: 4 } },
              'Con una diferencia tan grande, el electrón pasa completo al cloro: enlace iónico.')],
        ],
        'Un mar': [
          ['Paso a paso: red, molécula y mar frente al bombillo',
            xpMira('dibujo', 'Los tres enlaces arman cosas distintas: una **red de iones**, **moléculas** sueltas o un **mar de electrones**.', { dib: tresClases, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 196 }, [
              ['Así se verían por dentro, muy aumentadas, una sal, el agua y un metal.', {}],
              ['Iónico: iones positivos y negativos intercalados en una red ordenada. No hay moléculas sueltas.', { a: 1 }],
              ['En el sólido cada ion está fijo en su puesto: hay cargas, pero no se pueden mover.', { a: 2 }],
              ['Covalente: grupos pequeños de átomos, las moléculas. Cada una es neutra, sin carga.', { b: 1 }],
              ['Metálico: átomos en fila que soltaron sus electrones externos. Esos electrones andan libres.', { c: 1 }],
              ['Solo conduce lo que tiene cargas que se muevan: electrones libres o iones sueltos.', { d: 1 }],
            ], 'Red iónica: cargas fijas. Moléculas: sin carga. Mar de electrones: cargas libres. Conduce lo que mueve cargas.'),
            simHaz('probador', 'El probador está sobre **sal en grano** y no enciende. Cambia la muestra a **sal disuelta en agua**.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 1, sol: { m: 1 },
                predice: { q: 'La sal sólida no enciende el bombillo. Disuelta en agua…', ops: ['sí lo enciende', 'tampoco lo enciende', 'depende del color de la sal'], bien: 0,
                  porque: 'Disuelta, sus iones quedan sueltos y llevan la carga de un electrodo al otro.' } },
              'Son los mismos iones: fijos en la red no conducen; sueltos en el agua, sí.'),
            simHaz('probador', 'Busca la muestra que tiene algo **disuelto** y aun así **no** enciende el bombillo.',
              { v: { m: 1 }, hasta: (c, v) => v.m === 2, sol: { m: 2 } },
              'El azúcar se disuelve en moléculas sin carga: disolverse no basta para conducir.'),
            simHaz('probador', 'Ahora encuentra la única muestra **sólida** que sí enciende el bombillo.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 3, sol: { m: 3 } },
              'Solo el metal conduce estando sólido: su mar de electrones ya anda suelto.')],
        ],
        'Más difícil: el enlace por sus propiedades': [
          ['Paso a paso: crecer en porcentaje',
            xpMira('dibujo', 'A veces preguntan en qué tramo algo creció más **en porcentaje**. No gana el salto más alto: se compara con el valor de **partida**.', { dib: pctDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Una planta medía 20 centímetros, después 30 y después 42.', { a: 1 }],
              ['Primer tramo: creció 10. Segundo tramo: creció 12. En centímetros gana el segundo.', { b: 1 }],
              ['En porcentaje se divide lo que creció entre el valor con que empezó el tramo.', {}],
              ['Primer tramo: 10 entre 20 da 0.5, o sea 50 %.', { c: 1 }, '$10 \\div 20 = 0.5$'],
              ['Segundo tramo: 12 entre 30 da 0.4, o sea 40 %.', { d: 1 }, '$12 \\div 30 = 0.4$'],
              ['En porcentaje gana el primero: creció menos centímetros, pero partía de menos.', { e: 1 }],
            ], 'Crecimiento en porcentaje: lo que creció dividido entre el valor de partida del tramo.'),
            xpHaz('dibujo', 'Una barra vale **25**. Súbela hasta que haya crecido un **40 %**.', {
              dib: (v, K) => K.l(60, 150, 280, 150, 'lm') + K.r(110, 150 - v.x * 2.4, 50, v.x * 2.4, 'fa', 3) + K.r(110, 90, 50, 60, 'fn d', 3) + K.t(86, 94, 'antes: 25', 's tm', 'end') + K.t(226, 100, `creció ${R(v.x) - 25}`, 'tg'),
              v: { x: 25 }, metas: { x: 35 }, alto: 226, lee: v => `$${R(v.x) - 25} \\div 25$`, dice: () => 'Lo que creció se compara con el valor de partida, que es 25.',
              manijas: [{ k: 'x', min: 25, max: 50, paso: 5, et: 'valor de la barra' }], pista: 'Halla primero cuánto es el 10 % de 25 y repítelo cuatro veces.' }, '$10 \\div 25 = 0.4$, o sea 40 %: la barra llega a 35.')],
          ['Paso a paso: cargas que suman cero',
            simMira('cargas-cero', 'Un compuesto iónico es **neutro**: los electrones que entrega el metal son justo los que reciben los no metales.', { a: 1, b: 1, m: 2, x: 1 }, [
              ['El bario es un metal que pierde 2 electrones: queda con carga 2+.', {}],
              ['Cada yodo es un no metal que gana 1 electrón: queda con carga 1−.', {}],
              ['Con un solo yodo sobra un electrón sin dueño: la cuenta da 1+, no cero.', {}],
              ['Con dos yodos cada electrón tiene dónde llegar: la suma da cero.', { b: 2 }, '$+2 - 1 - 1 = 0$'],
              ['Al revés: el potasio pierde 1 y el azufre gana 2. Con uno de cada uno queda un puesto vacío.', { a: 1, b: 1, m: 1, x: 2 }],
              ['Hacen falta dos potasios por cada azufre para que la suma dé cero.', { a: 2 }, '$+1 + 1 - 2 = 0$'],
            ], 'Las cargas de un compuesto iónico suman cero: se ajusta cuántos átomos de cada uno hacen falta.'),
            simHaz('cargas-cero', 'El sodio pierde 1 electrón y el oxígeno gana 2. Pon cuántos **átomos de cada uno** dejan la carga total en **cero**.',
              { v: { a: 1, b: 2, m: 1, x: 2 }, mueve: ['a', 'b'], hasta: c => c.total === 0, sol: { a: 2, b: 1 } },
              'Dos sodios entregan 2 electrones y un oxígeno los recibe: $+1 + 1 - 2 = 0$.')],
          ['Errores comunes sobre los enlaces',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** sobre los enlaces. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoVaso([[-4, 0, 'fA'], [3, 4, 'fA'], [4, -1, 'fA']]), ['sal disuelta:', 'electrones libres'], icoVaso([[-4, 0, 'fF'], [3, 4, 'fk'], [4, -1, 'fF']]), ['lleva la carga', 'con iones sueltos']],
              [icoVaso([[-3, 2, 'fk']]), ['todo lo disuelto', 'conduce'], icoVaso([[-4, 0, 'fG'], [3, 4, 'fG']]), ['azúcar disuelta:', 'no conduce']],
              [icoBola, ['sal sólida:', 'no tiene iones'], icoRed, ['sí tiene: están', 'fijos en la red']],
              [icoRed, ['funde muy alto:', 'es una sal'], icoBarra, ['un metal también', 'funde muy alto']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'pregunta siempre: ¿qué carga se mueve?', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: creer que la sal disuelta conduce con electrones libres. Conduce con iones.', { f1: 1 }],
              ['Error 2: creer que todo lo que se disuelve conduce. El azúcar se disuelve y no conduce.', { f2: 1 }],
              ['Error 3: creer que la sal sólida no tiene iones. Los tiene, pero fijos en la red.', { f3: 1 }],
              ['Error 4: decidir con una sola pista. Un metal también puede fundir muy alto.', { f4: 1 }],
              ['Ante cada prueba pregunta lo mismo: ¿hay cargas?, ¿se pueden mover?', { z: 1 }],
            ], 'Metal: electrones libres. Sal disuelta o fundida: iones sueltos. Sal sólida: iones fijos. Azúcar: sin cargas.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Un cristal de sal tiene iones, pero no se pueden mover'], ['El alcohol disuelto en agua conduce solo por estar disuelto'], ['El aluminio conduce porque sus iones nadan en agua'], ['Una sal fundida conduce porque sus iones quedan libres']], pista: 'En cada frase busca qué carga hay y si de verdad se puede mover.' }, 'Iones fijos no conducen; iones libres, sí. El alcohol no forma iones y el aluminio conduce con electrones.')],
        ],
      },
      practica: {
        'Compartir': ['atomo-comparte-hidrogenos'],
        'Paso a paso: quién jala más los electrones': ['atomo-jala-par'],
        'Paso a paso: red, molécula y mar frente al bombillo': ['atomo-probador-bombillo'],
        'Más difícil: el enlace por sus propiedades': ['atomo-estufa-molecular'],
        'Paso a paso: cargas que suman cero': ['atomo-pareja-tabla', 'completa-solucion'],
        'Errores comunes sobre los enlaces': ['caza-error'],
      },
      cierre: 'Entregar, compartir o soltar electrones: se descubre fundiendo, disolviendo y probando si hay cargas que se muevan.',
    });

    // La explicación de «Un mar» que ya estaba casi no cambiaba de un momento a otro: ahora el metal conduce y se dobla a la vista.
    const marDib = (v, K) => {
      let h = '';
      for (let i = 0; i < 6; i++) h += K.c(50 + i * 40, 62, 13, 'fz') + K.c(50 + i * 40 + 20 * (v.d || 0), 98, 13, 'fz');
      h += K.f(v.m, VV.particulas(34, 44, 262, 72, 16, { r: 2.6, a: 16, t: 1.1, tono: 'fA', semilla: 4 }));
      h += K.f(v.c, VV.flecha(40, 136, 300, 136, 'la gr', { fluye: true }));
      h += K.f(v.x, K.c(292, 160, 6.5, 'fa') + K.c(308, 160, 4, 'fF') + K.c(300, 176, 6.5, 'fa') + K.c(316, 176, 4, 'fF') + K.l(284, 168, 324, 168, 'lf'));
      const s = v.x > 0.5 ? 'la sal se parte: cargas iguales chocan' : v.d > 0.5 ? 'se dobla: una capa resbala sobre otra' : v.s > 0.5 ? 'conduce aunque esté sólido' : v.c > 0.5 ? 'las cargas corren: conduce' : v.m > 0.5 ? 'mar de electrones' : '';
      return h + K.t(150, 172, s, 's ta');
    };
    const L2 = EXPLORA['icf-cn-atomo-2'], iMar = L2.pasos.findIndex(p => p.tipo === 'muestra' && L2.caps[p.cap] === 'Un mar');
    if (iMar >= 0) L2.pasos[iMar] = { ...xpMira('dibujo', L2.pasos[iMar].texto, { dib: marDib, v: { m: 0, c: 0, s: 0, d: 0, x: 0 }, alto: 190 }, [
      ['Los electrones externos quedan sueltos entre los átomos del metal.', { m: 1 }],
      ['Por eso conduce la electricidad y el calor: esas cargas pueden correr.', { c: 1 }],
      ['Y conduce aunque esté sólido, sin fundirlo ni disolverlo.', { s: 1 }],
      ['También se dobla: una capa de átomos resbala sobre otra y el mar las sigue uniendo.', { d: 1, c: 0 }],
      ['Una sal, en cambio, se parte: al correrse la red quedan frente a frente cargas iguales.', { x: 1 }],
    ], L2.pasos[iMar].idea), cap: L2.pasos[iMar].cap };
  }
}
;
//#archivo js/explora-det-icf-cn-celula.js
// Lecciones muy detalladas del mundo «icf-cn-celula» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Célula y Organismos», para quien no sabe nada de biología. Va ANTES de «Dentro de la Célula»: aquí no se dan
// por sabidos los organelos. Cada palabra se explica antes de usarse, los ejercicios van entre un concepto y otro
// (`practica`) y en cada lección varios «Tu turno» se responden moviendo la escena (modelos SIM propios, abajo).
// Ejemplos propios, distintos de los de los ejercicios. Código genético real (tabla estándar de 64 codones).
{
  const X = XLAB, { el, via } = OGX, n = OGX.n;
  const tope = x => Math.max(0, Math.min(1, x));
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  // Valor de una lista en un punto intermedio (los dibujos se animan pasando por valores con decimales).
  const li = (a, x) => { const i = Math.max(0, Math.min(a.length - 1, Math.floor(x))), j = Math.min(a.length - 1, i + 1); return a[i] + (a[j] - a[i]) * tope(x - i); };

  // ------------------------------------------------------------------------------------- piezas realistas (sobre XLAB)
  const G = k => `url(#xlb-${k})`, borde = (c = 'ink', w = 1.2) => `style="stroke:var(--${c});stroke-width:${w}"`;
  // Bacteria: pared, membrana, ADN suelto y flagelo.
  const bact = (x, y, s = 1) => `<path d="M${n(x + 30 * s)} ${n(y)} q${n(8 * s)} ${n(-14 * s)} ${n(16 * s)} ${n(-3 * s)} t${n(14 * s)} ${n(2 * s)}" fill="none" ${borde('mute', 1.6)}/>` +
    `<rect x="${n(x - 34 * s)}" y="${n(y - 17 * s)}" width="${n(68 * s)}" height="${n(34 * s)}" rx="${n(17 * s)}" fill="${G('l-aceite')}" ${borde('gold', n(3.2 * s))}/>` +
    `<rect x="${n(x - 29 * s)}" y="${n(y - 12 * s)}" width="${n(58 * s)}" height="${n(24 * s)}" rx="${n(12 * s)}" fill="none" ${borde('ink', 1)}/>` +
    `<path d="M${n(x - 14 * s)} ${n(y - 2 * s)} c${n(6 * s)} ${n(-10 * s)} ${n(16 * s)} ${n(8 * s)} ${n(22 * s)} ${n(-2 * s)} c${n(4 * s)} ${n(-8 * s)} ${n(-10 * s)} ${n(-6 * s)} ${n(-8 * s)} ${n(4 * s)} c${n(2 * s)} ${n(10 * s)} ${n(-18 * s)} ${n(8 * s)} ${n(-14 * s)} ${n(-2 * s)}Z" fill="none" ${borde('fire', 1.6)}/>`;
  const mini = (x, y, r) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 0.85)}" fill="${G('celula')}" ${borde('fire', 0.9)}/><circle cx="${n(x + r * 0.15)}" cy="${n(y)}" r="${n(r * 0.32)}" fill="${G('nucleo')}"/>`;
  const miniV = (x, y, r) => `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="3" fill="${G('cel-v')}" ${borde('ok', 1.6)}/><circle cx="${n(x + r * 0.4)}" cy="${n(y + r * 0.2)}" r="${n(r * 0.25)}" fill="${G('nucleo')}"/>`;
  const globo = (x, y, r = 16) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${G('l-rojo')}" ${borde('fire', 1)}/><ellipse class="xf fk" cx="${n(x)}" cy="${n(y)}" rx="${n(r * 0.45)}" ry="${n(r * 0.4)}" opacity=".16"/>`;
  const hoz = (x, y, r = 16) => `<path d="M${n(x - r)} ${n(y - r * 0.6)} Q${n(x)} ${n(y + r * 0.2)} ${n(x + r)} ${n(y - r * 0.6)} Q${n(x + r * 0.1)} ${n(y + r * 1.1)} ${n(x - r)} ${n(y - r * 0.6)}Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
  // Lo que se ve por el microscopio: un círculo con la muestra adentro y las líneas del aumento.
  const ocular = (cx, cy, r, dentro) => `<circle class="xf fk" cx="${cx}" cy="${cy}" r="${r + 3}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${G('papel')}" ${borde('ink', 3)}/>${dentro}`;
  const aumento = (x, y1, y2) => `<path d="M${x - 8} ${y1} L${x - 22} ${y2} M${x + 8} ${y1} L${x + 22} ${y2}" fill="none" style="stroke:var(--mute);stroke-width:1;stroke-dasharray:3 4"/>`;
  // Flecha con la tinta del tema (se ve en claro y en oscuro).
  const flecha = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 8 * Math.cos(a + d))} ${n(y2 - 8 * Math.sin(a + d))}`; return `<path d="M${x1} ${y1} L${x2} ${y2} M${q(0.45)} L${x2} ${y2} L${q(-0.45)}" fill="none" stroke-linecap="round" ${borde('ink', 1.8)}/>`; };
  const guia = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${borde('mute', 1)}/>`;

  // Todo lo vivo está hecho de células: una persona, una mata y una bacteria (k cuántos se ven).
  const vivos = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.persona(60, 166, 0.8);
    if (k >= 2) s += aumento(60, 110, 92) + ocular(60, 60, 32, [[-14, -10], [10, -12], [-2, 9], [17, 10], [-18, 12]].map(([a, b]) => mini(60 + a, 60 + b, 9.5)).join('')) + X.rot(60, 186, 'billones');
    if (k >= 3) s += X.planta(170, 166, 22, 1, { hojas: 4 }) + aumento(170, 104, 92) + ocular(170, 60, 32, [[-17, -12], [3, -12], [-17, 6], [3, 6]].map(([a, b]) => miniV(170 + a + 7, 60 + b + 3, 9)).join('')) + X.rot(170, 186, 'millones');
    if (k >= 4) s += X.gota(282, 150, 11) + aumento(282, 136, 92) + ocular(282, 60, 32, bact(272, 62, 0.55)) + X.rot(282, 186, 'una sola');
    if (v.t) s += X.rot(170, 13, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Bacteria, célula animal y célula vegetal lado a lado.
  const tres = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += bact(52, 96, 1) + X.rot(60, 150, 'bacteria');
    if (v.a) s += X.rot(60, 52, 'ADN suelto');
    if (k >= 2) s += X.celula(172, 96, 40, 'animal') + X.rot(172, 150, 'animal');
    if (v.b) s += X.rot(172, 44, 'núcleo') + guia(174, 50, 174, 88);
    if (k >= 3) s += X.celula(286, 96, 36, 'vegetal') + X.rot(286, 150, 'vegetal');
    if (v.c) s += X.rot(286, 52, 'núcleo y pared');
    if (v.e) s += X.rot(60, 20, 'procariota', 'oscuro') + X.rot(229, 20, 'eucariotas', 'oscuro');
    if (v.m) s += X.rot(170, 186, 'las tres: membrana, citoplasma y ADN');
    return X.foto(s, 200, 'lab');
  };
  // Agua de la llave, agua destilada y una gota de sangre vista al microscopio.
  const sales = (x, y, k) => Array.from({ length: k }, (_, i) => `<circle class="xf fk" cx="${n(x - 18 + (i * 13) % 36)}" cy="${n(y - 12 - (i * 17) % 34)}" r="1.8" opacity=".6"/>`).join('');
  const sangre = v => {
    const k = v.k || 0; let s = '';
    if (k >= 1) s += X.vaso(50, 166, 58, 68, 0.7, 'agua') + sales(50, 166, 9) + X.rot(50, 186, 'de la llave') + X.rot(50, 84, 'agua + sales');
    if (k >= 2) s += X.vaso(150, 166, 58, 68, 0.7, 'agua') + X.rot(150, 186, 'destilada') + X.rot(150, 84, v.a ? 'nada disuelto' : 'solo agua');
    if (k >= 3) s += X.gota(262, 150, 11, 'rojo') + aumento(262, 136, 106) + ocular(262, 70, 36, [[-16, -12], [12, -16], [-2, 6], [20, 10], [-20, 14]].map(([a, b]) => globo(262 + a, 70 + b, 10)).join('')) + X.rot(262, 186, 'glóbulos rojos');
    if (k >= 4) s += X.rot(262, 16, 'sin núcleo ni pared', 'oscuro');
    if (v.q) s += flecha(184, 124, 220, 96);
    return X.foto(s, 200, 'lab');
  };
  // El cuerpo con un órgano de cada sistema (k cuántos se ven).
  const ORG = [['respiratorio · pulmones', [141, 88]], ['circulatorio · corazón', [120, 98]], ['digestivo · estómago', [134, 126]], ['excretor · riñones', [152, 130]], ['endocrino · páncreas', [116, 141]]];
  const cuerpo = v => {
    const k = v.k || 0;
    let s = `<circle cx="110" cy="30" r="15" fill="${G('piel')}"/><path d="M96 46 H124 Q160 50 160 78 V196 H60 V78 Q60 50 96 46Z" fill="${G('piel')}"/>`;
    if (k >= 1) s += guia(110, 48, 110, 74) + `<ellipse cx="92" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/><ellipse cx="128" cy="92" rx="13" ry="22" fill="${G('celula')}" ${borde('fire', 1)}/>`;
    if (k >= 2) s += `<path d="M112 112 C96 100 100 86 112 94 C124 86 128 100 112 112Z" fill="${G('l-rojo')}" ${borde('fire', 1)}/>`;
    if (k >= 3) s += `<ellipse cx="120" cy="128" rx="15" ry="9" transform="rotate(-20 120 128)" fill="${G('l-aceite')}" ${borde('gold', 1)}/><path d="M84 154 h52 a6 6 0 0 1 0 12 h-52 a6 6 0 0 0 0 12 h52" fill="none" ${borde('gold', 5)}/>`;
    if (k >= 4) s += `<ellipse cx="78" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/><ellipse cx="150" cy="130" rx="6" ry="10" fill="${G('l-cafe')}"/>`;
    if (k >= 5) s += `<ellipse cx="104" cy="141" rx="13" ry="4.5" fill="${G('seca')}" ${borde('ink', 0.8)}/>`;
    ORG.slice(0, k).forEach(([t, [x, y]], i) => { s += guia(x, y, 250 - (t.length * 6.4 + 14) / 2, 48 + i * 30) + X.rot(250, 50 + i * 30, t); });
    if (v.t) s += X.rot(250, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'papel');
  };
  // Del gen al glóbulo: arriba la hemoglobina normal, abajo la de la anemia falciforme.
  const falci = v => {
    const k = v.k || 0, fl = (x1, x2, y) => flecha(x1, y, x2, y);
    let s = X.rot(50, 24, 'ADN') + X.rot(132, 24, 'ARN') + X.rot(214, 24, 'aminoácido') + X.rot(296, 24, 'glóbulo');
    if (k >= 1) s += X.rot(170, 48, 'hemoglobina normal', 'oscuro') + X.rot(50, 78, 'CTC');
    if (k >= 2) s += fl(74, 108, 76) + X.rot(132, 78, 'GAG') + fl(156, 174, 76) + X.rot(214, 78, 'glutámico') + fl(254, 274, 76) + globo(296, 76, 16);
    if (k >= 3) s += X.rot(170, 114, 'una T cambiada por una A', 'oscuro') + X.rot(50, 146, 'CAC');
    if (k >= 4) s += fl(74, 108, 144) + X.rot(132, 146, 'GUG') + fl(156, 174, 144) + X.rot(214, 146, 'valina');
    if (k >= 5) s += fl(254, 274, 144) + hoz(296, 142, 17);
    if (k >= 6) s += X.rot(170, 186, 'los glóbulos en hoz se atascan');
    return X.foto(s, 200, 'papel');
  };

  // ---------------------------------------------------------------------------------------- dibujos planos (clases)
  // La membrana de canto: dos capas de grasa y una puerta. o, w, i, g: cuánto ha bajado cada partícula.
  const membrana = (v, K) => {
    const baja = (x, f, pieza) => pieza(x, 50 + 104 * tope(f || 0));
    let h = '';
    for (let x = 26; x <= 316; x += 14) { if (x > 208 && x < 250) continue; h += K.l(x, 92, x, 99, 'lm') + K.l(x, 103, x, 110, 'lm') + K.c(x, 88, 5, 'fg') + K.c(x, 114, 5, 'fg'); }
    h += K.r(213, 80, 12, 42, 'fv', 5) + K.r(237, 80, 12, 42, 'fv', 5);
    h += K.t(22, 70, 'afuera', 's tm', 'start') + K.t(22, 140, 'adentro', 's tm', 'start');
    h += K.t(90, 24, 'oxígeno', 's') + K.t(159, 24, 'agua', 's') + K.t(231, 24, 'sodio', 's') + K.t(296, 24, 'grande', 's');
    h += baja(90, v.o, (x, y) => K.c(x - 4, y, 4.5, 'fA') + K.c(x + 4, y, 4.5, 'fA')) + baja(159, v.w, (x, y) => K.c(x, y, 5.5, 'fa')) + baja(231, v.i, (x, y) => K.c(x, y, 5.5, 'fF') + K.t(x, y + 4, '+', 's tc'));
    h += K.c(296, 46 + 20 * tope(v.g || 0), 13, 'fz');
    return h + (v.t ? K.t(170, 190, v.t, 's ta') : '');
  };
  // Barras de antes y después y la cuenta del cambio en porcentaje, paso a paso.
  const cambio = (a, b, u, verbo, fin) => (v, K) => {
    const m = Math.max(a, b), H = x => 96 * x / m, d = Math.abs(b - a), p = Math.round(d / a * 100);
    let h = K.l(24, 150, 176, 150, 'lm');
    h += K.f(v.k, K.r(40, 150 - H(a), 52, H(a), 'fa', 6) + K.t(66, 142 - H(a), `${a} ${u}`, 's') + K.t(66, 168, 'antes', 's tm'));
    h += K.f((v.k || 0) - 1, K.r(108, 150 - H(b), 52, H(b), b > a ? 'fg' : 'ff', 6) + K.t(134, 142 - H(b), `${b} ${u}`, 's') + K.t(134, 168, 'después', 's tm'));
    h += K.f(v.a, K.l(40, 150 - H(a), 160, 150 - H(a), 'lm d') + K.t(256, 40, `${verbo} ${d} ${u}`, ''));
    h += K.f(v.b, K.t(256, 64, `se compara con ${a}`, 's tm')) + K.f(v.c, VV.num(256, 112, `${p} %`));
    return h + K.f(v.d, VV.chip(256, 152, fin, 'fo'));
  };
  // El mismo cambio para responder: p es el porcentaje que propone el estudiante y el dibujo dice cuánto es.
  const pct = (a, b, u, verbo) => (v, K) => K.r(30, 26, 120, 44, 'fa', 10) + K.t(90, 44, 'antes', 's tm') + K.t(90, 62, `${a} ${u}`, '') + K.ar(156, 48, 184, 48, 'lm') +
    K.r(190, 26, 120, 44, b > a ? 'fg' : 'ff', 10) + K.t(250, 44, 'después', 's tm') + K.t(250, 62, `${b} ${u}`, '') +
    K.t(170, 100, `${verbo} el ${v.p} %`, 'b tg') + K.t(170, 124, `${v.p} % de ${a} ${u} son ${simV(v.p * a / 100)} ${u}`, 's tm');
  // Errores comunes como situación: a la izquierda lo que se cree y a la derecha lo que pasa. k: cuál; a, b: qué lado se ve.
  const creePasa = esc => (v, K) => {
    const [tit, izq, ti, der, td] = esc[Math.max(0, Math.min(esc.length - 1, Math.round(v.k || 1) - 1))];
    return K.t(50, 22, 'se cree', 's tf') + K.t(292, 22, 'lo que pasa', 's to') + VV.chip(170, 18, tit) + K.l(170, 44, 170, 162, 'ls') +
      K.f(v.a, izq(K) + K.t(88, 182, ti, 's')) + K.f(v.b, der(K) + K.t(252, 182, td, 's'));
  };
  const puntos = (K, l, cls = 'fk', r = 2.6) => l.map(([x, y]) => K.c(x, y, r, cls)).join('');

  // ================================================================================================ modelos SIM propios
  // Difusión: 16 partículas a un lado de una membrana que las deja pasar. La diferencia se reduce a la mitad cada minuto.
  const DIF = [16, 12, 10, 9, 8, 8];
  SIM.modelos['celula-difusion'] = {
    alto: 160, v: { t: 0 },
    mandos: { t: { min: 0, max: 5, paso: 1, et: 'Minutos que pasan' } },
    calc(v) { const izq = Math.round(li(DIF, v.t)); return { izq, der: 16 - izq }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.l(170, 24, 170, 130, 'lm d') + K.t(170, 15, 'membrana', 's tm');
      h += VV.particulas(26, 30, 138, 94, c.izq, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 2 }) + VV.particulas(176, 30, 138, 94, c.der, { r: 4, a: 10, t: 2.4, tono: 'fF', semilla: 6 });
      if (c.izq > c.der) h += VV.flecha(146, 77, 194, 77, 'la gr');
      return h + K.t(95, 150, `${c.izq} partículas`, 's') + K.t(245, 150, `${c.der} partículas`, 's');
    },
    lee: (v, c) => `Izquierda $${c.izq}$ · derecha $${c.der}$`,
    dice: (v, c) => (c.der === 0 ? 'Todas están a un lado: allá hay mucha concentración. Deja pasar el tiempo.' : c.izq > c.der ? 'Pasan más hacia el lado donde hay menos. Nadie las empuja ni se gasta energía.'
      : 'Quedaron iguales: siguen cruzando, pero tantas van como vuelven.'),
  };

  // Transporte activo: sin energía el potasio queda repartido igual; cada punto de energía mete 2 más a la célula.
  SIM.modelos['celula-bomba'] = {
    alto: 160, v: { e: 0 },
    mandos: { e: { min: 0, max: 4, paso: 1, et: 'Energía que gasta la bomba' } },
    calc(v) { const e = Math.round(v.e); return { e, fuera: 10 - 2 * e, dentro: 10 + 2 * e }; },
    dib(v, K, c) {
      let h = K.r(20, 24, 300, 106, 'fc', 10) + K.r(170, 24, 150, 106, 'fa', 10) + K.t(95, 15, 'afuera', 's tm') + K.t(245, 15, 'dentro de la célula', 's tm');
      h += VV.particulas(26, 30, 126, 94, c.fuera, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 3 }) + VV.particulas(190, 30, 124, 94, c.dentro, { r: 4, a: 8, t: 2.6, tono: 'fG', semilla: 8 });
      h += `<g class="${c.e ? 'xv-gira' : ''}">${K.c(170, 77, 15, 'fg') + K.l(170, 65, 170, 89, 'gr') + K.l(158, 77, 182, 77, 'gr')}</g>`;
      if (c.e) h += VV.flecha(140, 48, 200, 48, 'lg gr', { fluye: true });
      return h + K.t(95, 150, `${c.fuera} de potasio`, 's') + K.t(245, 150, `${c.dentro} de potasio`, 's');
    },
    lee: (v, c) => `Afuera $${c.fuera}$ · adentro $${c.dentro}$`,
    dice: (v, c) => (c.e ? 'La bomba gasta energía y mete potasio hacia donde ya hay más: transporte activo.' : 'Bomba apagada: la difusión deja igual de potasio a los dos lados.'),
  };

  // El termostato del cuerpo: el ambiente lo saca de 37 °C y la respuesta lo devuelve si va en contra.
  const AMB = ['helado', 'frío', 'templado', 'calor', 'mucho calor'], RESP = ['suda mucho', 'suda', 'sin respuesta', 'tirita', 'tirita mucho'];
  SIM.modelos['celula-calor'] = {
    alto: 170, v: { amb: 0, resp: 0 },
    mandos: { amb: { min: -2, max: 2, paso: 1, et: 'Ambiente: −2 helado · 2 mucho calor' }, resp: { min: -2, max: 2, paso: 1, et: 'Respuesta: −2 sudar mucho · 2 tiritar mucho' } },
    calc: v => ({ T: Math.round((37 + 0.5 * (v.amb + v.resp)) * 10) / 10 }),
    dib(v, K, c) {
      const Xt = t => 60 + (xpClamp(t, 35, 39) - 35) * 55, a = xpClamp(Math.round(v.amb), -2, 2) + 2, r = xpClamp(Math.round(v.resp), -2, 2) + 2, tono = c.T > 37.2 ? 'ff' : c.T < 36.8 ? 'fa' : 'fo';
      let cu = K.c(60, 50, 16, tono) + `<path class="xf ${tono}" d="M32 104 C32 62 88 62 88 104 Z"/>`;
      if (r > 2) cu = `<g class="xv-vibra">${cu}</g>`;
      if (r < 2) cu += puntos(K, [[36, 44], [84, 40], [92, 62]].slice(0, r === 0 ? 3 : 2), 'fA', 3.5);
      let h = cu + K.t(170, 14, 'ambiente', 's tm') + VV.chip(170, 34, AMB[a], a > 2 ? 'ff' : a < 2 ? 'fa' : 'fc') + K.t(170, 68, 'respuesta', 's tm') + VV.chip(170, 88, RESP[r], r === 2 ? 'fc' : 'fg');
      h += VV.num(280, 70, simV(c.T), '°C', c.T === 37 ? 'to' : 'tf') + K.r(Xt(36.5), 124, Xt(37.5) - Xt(36.5), 12, 'fo', 6) + K.l(60, 130, 280, 130, 'lm');
      for (let t = 35; t <= 39; t++) h += K.l(Xt(t), 126, Xt(t), 134, 'lm') + K.t(Xt(t), 154, t, 's tm');
      return h + VV.punto(Xt(c.T), 130, c.T === 37 ? 'fG' : 'fF');
    },
    lee: (v, c) => `Temperatura del cuerpo: $${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (c.T > 37 ? 'Está por encima de 37 °C: hace falta una respuesta que enfríe.' : c.T < 37 ? 'Está por debajo de 37 °C: hace falta una respuesta que caliente.'
      : v.amb === 0 ? 'Ambiente templado y sin respuesta: el cuerpo está en su meta, 37 °C.' : 'La respuesta va en contra del cambio y lo anula: el cuerpo vuelve a 37 °C.'),
  };

  // Glucosa después de comer: sube y, con insulina, vuelve a 90 mg/dL; sin insulina se queda alta. En ayuno la sostiene el glucagón.
  const GL_CON = [0, 1, 0.4, 0.1, 0], GL_SIN = [0, 1, 0.9, 0.85, 0.8], GL_AYU = [90, 85, 80, 86, 90], GL_GLU = [0.1, 0.5, 1, 0.6, 0.2];
  SIM.modelos['celula-glucosa'] = {
    alto: 180, v: { c: 2, h: 0, p: 1 },
    mandos: { h: { min: 0, max: 4, paso: 1, et: 'Horas después de comer' }, c: { min: 0, max: 3, paso: 1, et: 'Porciones de arroz que comió' }, p: { min: 0, max: 1, paso: 1, et: 'Insulina del páncreas: 0 no produce · 1 sí' } },
    calc(v) {
      const Gl = h => Math.round(v.c < 0.5 ? li(GL_AYU, h) : 90 + 30 * v.c * li(v.p > 0.5 ? GL_CON : GL_SIN, h)), g = Gl(v.h);
      return { G: g, curva: [0, 1, 2, 3, 4].map(Gl), ins: v.p > 0.5 ? Math.max(0.05, tope((g - 90) / 90)) : 0, glu: v.c < 0.5 ? li(GL_GLU, v.h) : 0.05 };
    },
    dib(v, K, c) {
      const E = VV.ejes(44, 136, 140, 104, { xmax: 4, ymin: 50, ymax: 200, xp: 1, yp: 50, xl: 'horas', yl: 'glucosa (mg/dL)' });
      const pts = c.curva.map((g, h) => [E.px(h), E.py(g)]), alta = c.G > 96, baja = c.G < 87;
      let h = E.h + K.l(44, E.py(90), 184, E.py(90), 'lo d') + K.pl(pts, 'lm d') + VV.curva(pts.slice(0, Math.round(v.h) + 1)) + VV.punto(E.px(v.h), E.py(c.G), alta ? 'fF' : baja ? 'fA' : 'fG');
      h += VV.num(268, 44, c.G, 'mg/dL', alta ? 'tf' : 'to') + VV.barra(214, 82, 112, 11, c.ins, 'fA', 'insulina', c.ins > 0.3 ? 'alta' : 'baja') + VV.barra(214, 122, 112, 11, c.glu, 'fG', 'glucagón', c.glu > 0.3 ? 'alto' : 'bajo');
      return h + VV.chip(270, 158, alta ? 'glucosa alta' : baja ? 'un poco baja' : 'en su valor', alta ? 'ff' : baja ? 'fa' : 'fo');
    },
    lee: (v, c) => `Glucosa: $${c.G}$ mg/dL`,
    dice(v, c) {
      if (v.h === 0) return 'Antes de comer está en su valor, 90. Avanza las horas y mira qué pasa.';
      if (v.c === 0) return v.h <= 2 ? 'Sin comer baja un poco: el páncreas suelta glucagón.' : 'El glucagón hizo que el hígado soltara glucosa guardada: vuelve a su valor.';
      if (v.p === 0) return v.h === 1 ? 'Subió después de comer, pero no hay insulina que avise a las células.' : 'Sin insulina las células casi no la toman: la glucosa sigue alta.';
      return v.h === 1 ? 'Acaba de comer: la glucosa sube y el páncreas suelta insulina.' : c.G > 91 ? 'Con la insulina las células toman glucosa: ya va bajando.' : 'Volvió a su valor y la insulina bajó: el aviso se apaga solo.';
    },
  };

  // El dióxido de carbono que producen las células sale por los pulmones: cada 12 respiraciones por minuto sacan 1 porción.
  SIM.modelos['celula-co2'] = {
    alto: 170, v: { es: 1, r: 12 },
    mandos: { r: { min: 12, max: 48, paso: 12, et: 'Respiraciones por minuto' }, es: { min: 1, max: 4, paso: 1, et: 'Esfuerzo: 1 reposo · 2 caminar · 3 trotar · 4 correr' } },
    calc(v) { const prod = xpClamp(Math.round(v.es), 1, 4), sale = xpClamp(Math.round(v.r / 12), 1, 4); return { prod, sale, neto: prod - sale }; },
    dib(v, K, c) {
      let h = K.c(56, 66, 30, 'fv') + K.t(56, 70, 'células', 's') + K.r(92, 54, 124, 24, 'ff', 12) + K.t(154, 96, 'sangre', 's tf');
      h += VV.particulas(98, 58, 112, 16, c.prod * 3, { r: 3, a: 5, t: 2.6 - c.prod * 0.4, tono: 'fk', semilla: 4 }) + VV.flecha(220, 66, 230, 66, 'lf');
      h += el(250, 70, 17, 28, 'fa') + el(288, 70, 17, 28, 'fa') + K.l(269, 28, 269, 50, 'gr') + K.pl([[258, 56], [269, 50], [280, 56]], 'gr');
      h += VV.flecha(269, 26, 269, 8, 'lf gr', { fluye: true }) + K.t(300, 20, 'CO₂', 's tf') + K.t(56, 116, `producen ${c.prod}`, 's') + K.t(269, 116, `pulmones: sacan ${c.sale}`, 's');
      return h + VV.barra(50, 148, 240, 11, tope(0.5 + c.neto * 0.16), c.neto > 0 ? 'fF' : c.neto < 0 ? 'fA' : 'fG', 'CO₂ en la sangre', c.neto > 0 ? 'se acumula' : c.neto < 0 ? 'baja de más' : 'en su valor');
    },
    lee: (v, c) => `CO₂ por minuto: producen $${c.prod}$ · salen $${c.sale}$`,
    dice: (v, c) => (c.neto > 0 ? 'Sale menos CO₂ del que producen las células: se acumula en la sangre.' : c.neto < 0 ? 'Sale más CO₂ del que se produce: respira más rápido de lo que hace falta.'
      : 'Sale tanto CO₂ como producen las células: la sangre queda en su valor.'),
  };

  // El código genético estándar: primera, segunda y tercera base en el orden U, C, A, G.
  const B4 = 'UCAG', TABLA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const AA = { F: ['fen', 'fenilalanina'], L: ['leu', 'leucina'], S: ['ser', 'serina'], Y: ['tir', 'tirosina'], '*': ['pare', 'señal de pare'], C: ['cis', 'cisteína'], W: ['trp', 'triptófano'],
    P: ['pro', 'prolina'], H: ['his', 'histidina'], Q: ['gln', 'glutamina'], R: ['arg', 'arginina'], I: ['ile', 'isoleucina'], M: ['met', 'metionina'], T: ['tre', 'treonina'], N: ['asn', 'asparagina'],
    K: ['lis', 'lisina'], V: ['val', 'valina'], A: ['ala', 'alanina'], D: ['asp', 'ácido aspártico'], E: ['glu', 'ácido glutámico'], G: ['gli', 'glicina'] };
  const amino = cod => TABLA[B4.indexOf(cod[0]) * 16 + B4.indexOf(cod[1]) * 4 + B4.indexOf(cod[2])];
  const PAR_ARN = { A: 'U', T: 'A', C: 'G', G: 'C' }, PAR_ADN = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const MOLDES = ['', 'GAT', 'CAG', 'ACC', 'CTA', 'CAC', 'TTC'];
  const letra = (v, k) => (v.adn > 0.5 ? 'TCAG' : B4)[xpClamp(Math.round(v[k]), 0, 3)];
  // Tres letras que se arman con los mandos. Con molde (d > 0): la pareja de un trío de ADN, en ADN (adn = 1) o en ARN.
  // Sin molde: un codón libre de ARN y el aminoácido que indica.
  SIM.modelos['celula-gen'] = {
    alto: 170, v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 },
    mandos: { r1: { min: 0, max: 3, paso: 1, et: 'Primera letra', rot: v => letra(v, 'r1') }, r2: { min: 0, max: 3, paso: 1, et: 'Segunda letra', rot: v => letra(v, 'r2') }, r3: { min: 0, max: 3, paso: 1, et: 'Tercera letra', rot: v => letra(v, 'r3') } },
    calc(v) {
      const cod = ['r1', 'r2', 'r3'].map(k => letra(v, k)).join(''), adn = v.adn > 0.5, molde = MOLDES[xpClamp(Math.round(v.d), 0, MOLDES.length - 1)], par = adn ? PAR_ADN : PAR_ARN;
      const ok = [...molde].map((b, i) => par[b] === cod[i]), bien = ok.filter(Boolean).length;
      return { cod, adn, molde, ok, bien, listo: !molde || bien === 3, aa: adn ? '' : amino(cod) };
    },
    dib(v, K, c) {
      const Xc = i => 46 + i * 56, y2 = c.molde ? 94 : 52;
      let h = '';
      if (c.molde) h += K.t(24, 46, 'ADN', 's ta') + [...c.molde].map((b, i) => K.r(Xc(i), 22, 44, 36, 'fa', 8) + K.t(Xc(i) + 22, 47, b, 'b') + K.l(Xc(i) + 22, 62, Xc(i) + 22, 90, c.ok[i] ? 'lo gr' : 'lm d')).join('');
      h += K.t(24, y2 + 24, c.adn ? 'ADN' : 'ARN', 's tg') + [...c.cod].map((b, i) => K.r(Xc(i), y2, 44, 36, c.molde && c.ok[i] ? 'fo' : 'fg', 8) + K.t(Xc(i) + 22, y2 + 25, b, 'b')).join('');
      h += K.t(124, 156, c.molde ? (c.adn ? 'A con T · G con C' : 'A→U · T→A · C→G · G→C') : 'un codón: tres letras de ARN', 's tm');
      if (!c.adn && c.listo) h += VV.flecha(206, y2 + 18, 240, 66, 'lm') + K.c(272, 62, 26, c.aa === '*' ? 'ff' : 'fv') + K.t(272, 67, AA[c.aa][0], '') + K.t(272, 110, AA[c.aa][1], 's');
      else h += K.t(272, 70, `${c.bien} de 3`, 'b') + K.t(272, 92, c.adn ? 'parejas armadas' : 'letras bien copiadas', 's tm');
      return h;
    },
    lee: (v, c) => (c.molde ? `$\\text{${c.molde}} \\to \\text{${c.cod}}$` : `$\\text{${c.cod}}$`) + (!c.adn && c.listo ? ` · ${AA[c.aa][1]}` : ''),
    dice: (v, c) => (c.molde && !c.listo ? `Van ${c.bien} de 3. Frente a cada base va su pareja${c.adn ? '' : '; en el ARN no hay T'}.` : c.adn ? 'Las tres parejas encajan: A con T y G con C.'
      : c.aa === '*' ? `${c.cod} es una señal de pare: ahí termina la proteína.` : `${c.molde ? 'Copia completa: ' : ''}${c.cod} indica ${AA[c.aa][1]}.`),
  };

  // Un mensaje de cuatro codones (AUG GAG CCU AAG) y una letra de más para llenar al quitar. Se cambia una letra (A↔U, G↔C)
  // o se quita, y se vuelve a leer de tres en tres con el código real.
  const SEQ = 'AUGGAGCCUAAGU', CAMBIO = { A: 'U', U: 'A', G: 'C', C: 'G' };
  const leeMarco = (pos, quita) => {
    let s = SEQ;
    if (pos >= 1) s = quita ? s.slice(0, pos - 1) + s.slice(pos) : s.slice(0, pos - 1) + CAMBIO[s[pos - 1]] + s.slice(pos);
    return [0, 1, 2, 3].map(k => s.slice(3 * k, 3 * k + 3));
  };
  SIM.modelos['celula-marco'] = {
    alto: 166, v: { pos: 0, tipo: 0 },
    mandos: { pos: { min: 0, max: 12, paso: 1, et: 'Letra que se toca (0: ninguna)' }, tipo: { min: 0, max: 1, paso: 1, et: 'Qué se le hace: 0 cambiarla · 1 quitarla' } },
    calc(v) {
      const pos = xpClamp(Math.round(v.pos), 0, 12), quita = v.tipo > 0.5, cods = leeMarco(pos, quita), aas = cods.map(amino), antes = leeMarco(0, false).map(amino), corte = aas.indexOf('*');
      const dif = aas.map((a, i) => a !== antes[i]);
      return { pos, quita, cods, aas, dif, n: dif.filter(Boolean).length, corte };
    },
    dib(v, K, c) {
      const Xl = i => 16 + i * 24 + Math.floor(i / 3) * 10;
      let h = K.t(16, 15, 'mensaje original', 's tm', 'start') + [...SEQ.slice(0, 12)].map((b, i) => (i === c.pos - 1 ? K.r(Xl(i) + 2, 21, 18, 20, 'ff', 5) : '') + K.t(Xl(i) + 11, 36, b, i === c.pos - 1 ? '' : 'tm')).join('');
      h += K.t(16, 60, c.pos ? (c.quita ? `sin la letra ${c.pos}, se lee así` : `con la letra ${c.pos} cambiada`) : 'así se lee, de tres en tres', 's tm', 'start');
      h += c.cods.map((cod, k) => [...cod].map((b, j) => K.r(Xl(3 * k + j), 66, 22, 26, c.dif[k] ? 'ff' : 'fc', 6) + K.t(Xl(3 * k + j) + 11, 85, b, 'b')).join('') +
        K.l(Xl(3 * k), 98, Xl(3 * k) + 70, 98, c.dif[k] ? 'lf gr' : 'lm') + K.c(Xl(3 * k) + 35, 122, 17, c.dif[k] ? 'ff' : 'fa') + K.t(Xl(3 * k) + 35, 126, AA[c.aas[k]][0], 's')).join('');
      return h + K.t(170, 158, `cambian ${c.n} de 4 aminoácidos`, 's ta');
    },
    lee: (v, c) => (c.pos ? `Cambian $${c.n}$ de $4$ aminoácidos` : 'Mensaje sin tocar'),
    dice: (v, c) => (!c.pos ? 'Elige una letra del mensaje y mira qué pasa con los aminoácidos.' : c.quita ? `Sin esa letra la lectura se corre desde ahí: ${c.n === 1 ? 'cambia 1 aminoácido' : `cambian ${c.n} aminoácidos`}.`
      : c.corte >= 0 ? 'Apareció una señal de pare: la proteína queda más corta.' : c.n === 0 ? 'El codón nuevo indica el mismo aminoácido: la proteína no cambia.' : 'Cambió un solo aminoácido; los demás codones siguen iguales.'),
  };

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  const IDS = ['icf-cn-celula-1', 'icf-cn-celula-2', 'icf-cn-celula-3'], simulas = id => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
  const ANTES = IDS.map(simulas);

  // =========================================================================================== 1 · célula y transporte
  const errores1 = creePasa([
    ['berenjena con sal', K => K.c(88, 104, 40, 'ff') + puntos(K, [[80, 96], [98, 110], [84, 118], [100, 92]]) + K.ar(26, 104, 46, 104, 'lf') + K.ar(150, 104, 130, 104, 'lf'), 'la sal entra y la infla',
      K => K.c(252, 104, 26, 'fo') + puntos(K, [[246, 100], [258, 110]]) + puntos(K, [[204, 76], [300, 82], [210, 134], [296, 130], [224, 150]]) + K.ar(224, 104, 198, 104, 'la') + K.ar(280, 104, 306, 104, 'la'), 'sale agua: se ablanda'],
    ['igual concentración', K => K.c(88, 104, 32, 'ff') + puntos(K, [[80, 98], [96, 110]]) + puntos(K, [[30, 80], [146, 128]]), 'el agua se queda quieta',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110]]) + puntos(K, [[194, 80], [310, 128]]) + K.ar(194, 96, 218, 96, 'la') + K.ar(218, 112, 194, 112, 'la') + K.ar(310, 96, 286, 96, 'la') + K.ar(286, 112, 310, 112, 'la'), 'entra tanta como sale'],
    ['el gasto', K => K.c(88, 104, 32, 'ff') + K.pl([[84, 86], [94, 100], [82, 104], [92, 122]], 'lg gr') + K.ar(26, 104, 52, 104, 'lf') + K.ar(150, 104, 124, 104, 'lf'), 'gasta energía para chuparla',
      K => K.c(252, 104, 32, 'fo') + puntos(K, [[244, 98], [260, 110], [250, 116]]) + K.ar(194, 104, 218, 104, 'la') + K.ar(310, 104, 286, 104, 'la'), 'el agua pasa sin gasto'],
  ]);

  xpDetalla('icf-cn-celula-1', {
    antes: [
      ['Desde cero: todo lo vivo está hecho de células',
        xpMira('dibujo', 'Mira de cerca cualquier ser vivo y siempre encuentras lo mismo: está hecho de **células**.', { dib: vivos, v: { k: 0, t: '' }, alto: 200 }, [
          ['Empecemos contigo: tu piel, tus músculos y tus huesos están vivos.', { k: 1 }],
          ['Con un microscopio, que agranda cientos de veces, la piel se ve hecha de bolsitas: son células.', { k: 2 }],
          ['Una mata también: cada hoja está armada con millones de células.', { k: 3 }],
          ['En una gota de agua de charco hay bacterias: seres vivos de una sola célula.', { k: 4 }],
          ['Una piedra o el agua misma no tienen células: no están vivas.', { t: 'sin células no hay vida' }],
          ['Por eso se dice que la célula es la unidad de la vida.', { t: 'célula: unidad de la vida' }],
        ], 'Todo ser vivo está hecho de células: de una sola o de muchísimas.'),
        xpHaz('fichas', 'Lleva cada cosa a su casilla, según cuántas células tiene.', { slots: fila('una sola célula', 'muchas células', 'ninguna'), fichas: ['bacteria', 'helecho', 'piedra', 'nube'], meta: ['bacteria', 'helecho', 'piedra'], alto: 96, pista: 'Pregunta primero si está viva y luego si se ve a simple vista.' }, 'La bacteria es una sola célula, el helecho tiene muchísimas y la piedra, ninguna.')],
    ],
    luego: {
      'Desde cero: qué es una célula': [
        ['Tres clases de célula',
          xpMira('dibujo', 'No todas las células son iguales. Hay **tres modelos** que debes reconocer con solo mirarlos.', { dib: tres, v: { k: 0, a: 0, b: 0, c: 0, e: 0, m: 0 }, alto: 200 }, [
            ['La más sencilla es la bacteria: una cápsula diminuta con una pared por fuera.', { k: 1 }],
            ['Sus instrucciones, el ADN, flotan sueltas: no tiene núcleo. Por eso se llama procariota.', { a: 1 }],
            ['La célula animal es mucho más grande y guarda su ADN en una bolsa: el núcleo.', { k: 2, b: 1 }],
            ['La célula vegetal también tiene núcleo, y además una pared firme por fuera.', { k: 3, c: 1 }],
            ['Las que tienen núcleo, como las de animales, plantas y hongos, se llaman eucariotas.', { e: 1 }],
            ['Las tres comparten lo básico: membrana, un relleno llamado citoplasma y ADN.', { m: 1 }],
          ], 'Procariota: sin núcleo (bacterias). Eucariota: con núcleo (animales, plantas y hongos).'),
          xpHaz('hoja', 'Pon al margen a qué célula corresponde cada descripción.', { modo: 'margen', rotulos: ['célula vegetal', 'bacteria', 'célula animal'], meta: [1, 2, 0], paras: [['ADN suelto, sin núcleo'], ['Con núcleo y sin pared'], ['Con núcleo y con pared']], pista: 'Mira dos cosas en cada una: si tiene núcleo y si tiene pared.' }, 'Sin núcleo: bacteria. Con núcleo: animal si no hay pared, vegetal si la hay.')],
        ['La membrana: una capa con puertas',
          xpMira('dibujo', 'Toda célula está envuelta por la **membrana**: una capa finísima y aceitosa que separa el adentro del afuera.', { dib: membrana, v: { o: 0, w: 0, i: 0, g: 0, t: '' }, alto: 200 }, [
            ['Así se vería de canto. Es tan delgada que diez mil apiladas igualan el grosor de un papel.', { t: 'la membrana, vista de canto' }],
            ['Está hecha de dos capas de grasa: por eso no cualquier cosa la atraviesa.', { t: 'dos capas de grasa' }],
            ['Moléculas muy pequeñas, como el oxígeno, se cuelan solas entre la grasa.', { o: 1, t: 'el oxígeno pasa solo' }],
            ['El agua también cruza, sobre todo por unos poros diminutos.', { w: 1, t: 'el agua cruza' }],
            ['Lo que tiene carga eléctrica, como el sodio de la sal, solo pasa por puertas especiales.', { i: 1, t: 'el sodio usa una puerta' }],
            ['Y lo muy grande no pasa. Por eso se dice que la membrana es selectiva: escoge.', { g: 1, t: 'selectiva: escoge qué pasa' }],
          ], 'La membrana es selectiva: lo pequeño cruza solo, lo cargado usa puertas y lo grande no pasa.'),
          xpHaz('hoja', 'Pon al margen qué le pasa a cada cosa cuando llega a la membrana.', { modo: 'margen', rotulos: ['no pasa', 'cruza sola', 'usa una puerta'], meta: [1, 2, 0], paras: [['Una molécula de oxígeno'], ['Sodio de la sal, que tiene carga'], ['Un grano entero de almidón']], pista: 'Fíjate en el tamaño de cada una y en si tiene carga.' }, 'El oxígeno cruza solo, el sodio necesita una puerta y lo muy grande no pasa.')],
      ],
      'Desde cero: qué es estar concentrado': [
        ['Difusión: de donde hay más a donde hay menos',
          simMira('celula-difusion', 'Antes de hablar del agua, una idea más general: las partículas se **riegan solas** de donde hay muchas a donde hay pocas.', { t: 0 }, [
            ['Las partículas de un perfume, de la tinta o de un gas nunca están quietas.', {}],
            ['Al comienzo todas están a la izquierda: allá la concentración es alta.', {}],
            ['Al moverse al azar, pasan más hacia el lado vacío que de regreso.', { t: 1 }],
            ['Nadie las empuja y la célula no gasta nada: eso es la difusión.', { t: 2 }],
            ['Cada vez la diferencia es menor y el paso se hace más lento.', { t: 3 }],
            ['Cuando los dos lados quedan iguales hay equilibrio, aunque sigan moviéndose.', { t: 4 }],
          ], 'Difusión: paso espontáneo de más concentrado a menos concentrado, sin gastar energía.'),
          simHaz('celula-difusion', 'Cae una gota de tinta a un lado. Avanza el **tiempo** hasta que los dos lados queden iguales.',
            { v: { t: 0 }, hasta: c => c.izq === c.der, sol: { t: 4 },
              predice: { q: 'Cuando los dos lados queden iguales, las partículas…', ops: ['se quedan quietas', 'siguen cruzando por igual', 'se devuelven todas'], bien: 1,
                porque: 'Nunca dejan de moverse; solo que ya cruzan tantas hacia un lado como hacia el otro.' } },
            'En el equilibrio no hay paso neto: cruzan tantas partículas de ida como de vuelta.')],
      ],
      'El agua busca lo salado': [
        ['Agua destilada y glóbulo rojo',
          xpMira('dibujo', 'Dos nombres que salen mucho en las preguntas de ósmosis: **agua destilada** y **glóbulo rojo**.', { dib: sangre, v: { k: 0, a: 0, q: 0 }, alto: 200 }, [
            ['El agua de la llave trae sales disueltas, aunque no se vean.', { k: 1 }],
            ['El agua destilada se obtiene hirviendo agua y enfriando su vapor: queda agua sola.', { k: 2 }],
            ['Sin nada disuelto, es el líquido menos concentrado que existe.', { a: 1 }],
            ['En una gota de sangre hay millones de glóbulos rojos: células en forma de disco.', { k: 3 }],
            ['Su trabajo es llevar oxígeno. No tienen núcleo ni pared: solo su membrana.', { k: 4 }],
            ['Por dentro llevan sales. Piensa qué pasará si quedan rodeados de agua destilada.', { q: 1 }],
          ], 'Agua destilada: agua sin nada disuelto. Glóbulo rojo: célula de la sangre, sin pared.'),
          simHaz('osmosis', 'Esta célula es un glóbulo rojo con 5 de sal adentro. Baja la **sal de afuera** hasta **0**: agua destilada.',
            { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 0, sol: { fuera: 0 },
              predice: { q: 'En agua destilada, sin nada disuelto, el glóbulo rojo…', ops: ['se arruga', 'se hincha', 'queda igual'], bien: 1,
                porque: 'Adentro hay más sal que afuera: el agua entra y el glóbulo se hincha.' } },
            'En agua destilada hay más soluto dentro de la célula: el agua entra y la hincha.')],
      ],
      'A favor o en contra': [
        ['Transporte pasivo y activo: la bomba',
          simMira('celula-bomba', 'Ponle nombre a lo que viste: sin gasto es **transporte pasivo**; con gasto de energía, **transporte activo**.', { e: 0 }, [
            ['Difusión y ósmosis son transporte pasivo: van de más a menos y no cuestan.', {}],
            ['Sin gastar energía, el potasio queda repartido igual adentro y afuera.', {}],
            ['Pero la célula necesita mucho potasio adentro. Enciende una bomba de su membrana.', { e: 1 }],
            ['La bomba lo mete a la fuerza, hacia donde ya hay más: transporte activo.', { e: 2 }],
            ['Entre más diferencia quiere mantener, más energía tiene que gastar.', { e: 4 }],
            ['Si se queda sin energía, la bomba para y la difusión vuelve a igualar todo.', { e: 0 }],
          ], 'Pasivo: de más a menos, sin gasto. Activo: de menos a más, con una bomba que gasta energía.'),
          simHaz('celula-bomba', 'Esta célula necesita **16** de potasio adentro. Sube la **energía** de la bomba hasta lograrlo.',
            { v: { e: 0 }, hasta: c => c.dentro === 16, sol: { e: 3 },
              predice: { q: 'Para pasar potasio del lado con menos al lado con más, la célula…', ops: ['no gasta nada', 'gasta energía', 'espera a que pase solo'], bien: 1,
                porque: 'Ir de menos a más es ir cuesta arriba: solo ocurre si una bomba gasta energía.' } },
            'Acumular una sustancia donde ya hay más exige transporte activo, que gasta energía.')],
      ],
      'Más difícil: el agua no se detiene': [
        ['Paso a paso: cuánto cambió la masa',
          xpMira('dibujo', 'En los experimentos de ósmosis se **pesa** antes y después. El cambio se dice en **porcentaje** de la masa inicial.', { dib: cambio(20, 23, 'g', 'ganó', 'ganó: entró agua'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['Una rodaja de pepino pesa 20 gramos antes de entrar al vaso.', { k: 1 }],
            ['Después de media hora en agua destilada pesa 23 gramos.', { k: 2 }],
            ['Primero la resta: ganó 3 gramos.', { a: 1 }, '$23 - 20 = 3$'],
            ['Luego se compara con lo que pesaba al comienzo: 3 de 20.', { b: 1 }],
            ['Se divide y se pasa a porcentaje: 0.15 es el 15 %.', { c: 1 }, '$3 \\div 20 = 0.15$'],
            ['Ganó masa, así que entró agua. Si hubiera perdido, habría salido.', { d: 1 }],
          ], 'Cambio en porcentaje: lo que ganó o perdió, dividido entre la masa inicial.'),
          xpHaz('dibujo', 'Un cubo de yuca pasa de **50 g** a **44 g** en agua salada. Pon el **porcentaje** de masa que perdió.', { dib: pct(50, 44, 'g', 'perdió'), v: { p: 0 }, metas: { p: 12 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 30, paso: 2, et: 'porcentaje que perdió (%)' }], pista: 'Resta primero y compara lo que perdió con la masa del comienzo.' }, '$6 \\div 50 = 0.12$: perdió el 12 %, así que salió agua de sus células.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas equivocadas muy comunes sobre la ósmosis, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores1, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Berenjena con sal. Se cree que la sal entra a las células y las infla.', { a: 1 }],
            ['Lo que pasa: la sal casi no cruza. Sale agua y la tajada se ablanda.', { b: 1 }],
            ['Igual concentración a los dos lados. Se cree que el agua se queda quieta.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: sigue cruzando, pero entra tanta como sale.', { b: 1 }],
            ['Se cree que la célula gasta energía para chupar el agua.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: la ósmosis es pasiva. Solo ir de menos a más gasta energía.', { b: 1 }],
          ], 'La sal casi no cruza, el agua nunca se detiene y la ósmosis no gasta energía.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['En agua muy salada la célula pierde agua'], ['La sal entra rápido y hincha la célula'], ['Con igual concentración el agua deja de cruzar'], ['La ósmosis ocurre sin gasto de energía']], pista: 'Revisa qué cruza la membrana, si alguna vez se detiene y si cuesta energía.' }, 'En agua salada la célula pierde agua, y la ósmosis no gasta energía.')],
      ],
    },
    practica: {
      'La membrana: una capa con puertas': ['celula-membrana-puertas'],
      'Difusión: de donde hay más a donde hay menos': ['celula-difusion-camaras'],
      'El agua busca lo salado': ['celula-tubo-osmosis'],
      'Agua destilada y glóbulo rojo': ['celula-suero-globulo'],
      'Transporte pasivo y activo: la bomba': ['celula-bomba-yodo'],
      'Paso a paso: cuánto cambió la masa': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ========================================================================================== 2 · sistemas y homeostasis
  // De la arepa a la célula: el almidón se corta en glucosas, que viajan por la sangre.
  const glucosa = (v, K) => {
    let h = K.f(v.a, K.r(20, 24, 70, 34, 'fg', 12) + K.t(55, 46, 'arepa', 's'));
    h += K.f(v.b, K.l(130, 41, 194, 41, 'gr') + [0, 1, 2, 3, 4].map(i => K.c(130 + i * 16, 41, 7, 'fg')).join('') + K.t(162, 72, 'almidón: cadena', 's tm'));
    h += K.f(v.c, [0, 1, 2, 3, 4].map(i => K.c(246 + (i % 3) * 22, 30 + Math.floor(i / 3) * 20, 7, 'fG')).join('') + K.t(268, 76, 'glucosas sueltas', 's tm'));
    h += K.r(20, 104, 300, 36, 'ff', 18) + K.t(30, 96, 'sangre', 's tf', 'start') + K.f(v.d, VV.particulas(30, 108, 280, 28, 9, { r: 4.5, tono: 'fG', a: 8, t: 2.2, semilla: 5 }));
    h += K.f(v.e, VV.num(150, 172, '90', 'mg/dL') + K.t(150, 192, 'valor normal en ayunas', 's tm'));
    h += K.f(v.f, K.ar(262, 142, 280, 158, 'lg gr') + K.c(292, 178, 22, 'fa') + K.t(292, 182, 'célula', 's'));
    return h + (v.t ? K.t(170, 210, v.t, 's ta') : '');
  };
  // Un termostato: nevera (c = 0) o cuerpo (c = 1). T: temperatura; on: 1 enfría, −1 calienta, 0 nada.
  const termo = (v, K) => {
    const cu = v.c > 0.5, lo = cu ? 35 : 0, hi = cu ? 39 : 8, meta = cu ? 37 : 4, T = Math.round(v.T * 10) / 10, on = Math.round(v.on || 0);
    const Y = t => 170 - (xpClamp(t, lo, hi) - lo) / (hi - lo) * 130;
    let h = '';
    if (cu) {
      const tono = T > meta + 0.2 ? 'ff' : T < meta - 0.2 ? 'fa' : 'fo';
      let c = K.c(80, 66, 20, tono) + `<path class="xf ${tono}" d="M40 166 C40 100 120 100 120 166 Z"/>`;
      if (on < 0) c = `<g class="xv-vibra">${c}</g>`;
      if (on > 0) c += puntos(K, [[52, 56], [108, 52], [112, 78]], 'fA', 4);
      h += c + K.t(80, 190, 'tu cuerpo', 's tm');
    } else {
      h += K.r(34, 26, 92, 148, 'fc', 10) + K.l(34, 80, 126, 80, 'lm') + K.l(114, 42, 114, 66, 'gr') + K.l(114, 94, 114, 130, 'gr') +
        `<g class="${on > 0 ? 'xv-gira' : ''}">${K.c(70, 150, 12, on > 0 ? 'fg' : 'fc') + K.l(70, 140, 70, 160, 'lm') + K.l(60, 150, 80, 150, 'lm')}</g>` + K.t(80, 190, 'nevera', 's tm');
    }
    h += K.l(220, 40, 220, 170, 'lm') + K.l(214, 40, 226, 40, 'lm') + K.l(214, 170, 226, 170, 'lm') + K.t(232, 44, `${hi} °C`, 's tm', 'start') + K.t(232, 174, `${lo} °C`, 's tm', 'start');
    h += K.l(206, Y(meta), 234, Y(meta), 'lo gr') + K.t(242, Y(meta) + 4, `meta: ${meta} °C`, 's to', 'start') + VV.punto(220, Y(T), T > meta + 0.2 ? 'fF' : T < meta - 0.2 ? 'fA' : 'fG') + K.t(204, Y(T) + 4, `${simV(T)} °C`, 's', 'end');
    return h + VV.chip(236, 200, cu ? (on > 0 ? 'suda: se enfría' : on < 0 ? 'tirita: se calienta' : 'en calma') : on > 0 ? 'motor encendido' : 'motor apagado', on ? 'fg' : 'fc');
  };
  // Una glándula suelta su hormona a la sangre; solo responde la célula que tiene el receptor.
  const hormona = (v, K) => {
    const tri = (x, y, cls = 'fG') => K.p([[x - 6, y + 5], [x + 6, y + 5], [x, y - 6]], cls);
    let h = K.c(50, 70, 26, 'fg') + K.f(v.g, K.t(50, 30, 'glándula', 's tg')) + K.r(16, 124, 308, 30, 'ff', 15) + K.t(30, 172, 'sangre', 's tf', 'start');
    h += K.c(180, 66, 24, 'fa') + K.t(180, 62, 'célula', 's') + tri(180, 84, 'fc') + K.c(280, 66, 24, 'fa') + K.t(280, 70, 'célula', 's');
    h += K.f(v.s, K.ar(56, 98, 62, 120, 'lg gr') + [0, 1, 2, 3].map(i => tri(64 + i * 14 + 190 * tope(v.h || 0) * (0.55 + i * 0.15), 139)).join(''));
    h += K.f(v.r, tri(180, 84) + K.ar(180, 122, 180, 96, 'lg') + VV.chip(180, 22, 'responde', 'fo')) + K.f(v.e, VV.chip(280, 22, 'no se entera'));
    return h + (v.t ? K.t(170, 196, v.t, 's ta') : '');
  };
  const errores2 = creePasa([
    ['homeostasis', K => K.l(30, 150, 146, 150, 'lm') + K.pl([[30, 110], [146, 110]], 'lf gr'), 'nada cambia nunca',
      K => K.l(194, 150, 310, 150, 'lm') + K.l(194, 120, 310, 120, 'lm d') + K.pl([[194, 120], [220, 78], [248, 100], [276, 116], [310, 120]], 'lo gr'), 'cambia y vuelve a su meta'],
    ['la insulina', K => VV.chip(88, 70, 'insulina', 'fa') + K.ar(88, 142, 88, 96, 'lf gr') + K.t(124, 124, 'glucosa', 's tf'), 'sube el azúcar',
      K => VV.chip(252, 70, 'insulina', 'fa') + K.ar(252, 96, 252, 142, 'lo gr') + K.t(288, 124, 'glucosa', 's to'), 'baja el azúcar'],
    ['el CO₂ que botas', K => el(72, 104, 16, 26, 'ff') + el(104, 104, 16, 26, 'ff') + K.ar(40, 62, 62, 80, 'lf') + K.ar(114, 80, 136, 62, 'lf'), 'es aire que no se usó',
      K => K.c(208, 108, 18, 'fv') + K.ar(230, 108, 258, 108, 'lo gr') + el(278, 104, 14, 24, 'fo') + el(304, 104, 14, 24, 'fo') + K.ar(291, 76, 291, 54, 'lo'), 'lo fabrican tus células'],
  ]);

  xpDetalla('icf-cn-celula-2', {
    luego: {
      'Desde cero: de la célula al cuerpo': [
        ['Cinco sistemas y sus órganos',
          xpMira('dibujo', 'Un **sistema** es un equipo de órganos con una tarea común. Conoce los cinco que más se preguntan.', { dib: cuerpo, v: { k: 0, t: '' }, alto: 200 }, [
            ['Respiratorio: los pulmones meten oxígeno del aire y sacan dióxido de carbono.', { k: 1 }],
            ['Circulatorio: el corazón bombea la sangre, que reparte todo por el cuerpo.', { k: 2 }],
            ['Digestivo: boca, estómago e intestinos rompen la comida en moléculas pequeñas.', { k: 3 }],
            ['Excretor: los riñones filtran la sangre y sacan los desechos en la orina.', { k: 4 }],
            ['Endocrino: órganos como el páncreas mandan mensajes químicos por la sangre.', { k: 5 }],
            ['Ninguno puede solo: cada uno depende de lo que hacen los demás.', { t: 'cinco equipos, un cuerpo' }],
          ], 'Respirar, repartir, digerir, filtrar y avisar: cada sistema es un equipo de órganos.'),
          xpHaz('fichas', 'Lleva cada órgano a su sistema.', { slots: fila('digestivo', 'excretor', 'respiratorio'), fichas: ['intestino', 'riñón', 'pulmón', 'corazón'], meta: ['intestino', 'riñón', 'pulmón'], alto: 96, pista: 'Piensa qué hace cada órgano: romper comida, filtrar la sangre o tomar aire.' }, 'El intestino digiere, el riñón filtra y el pulmón toma aire.')],
        ['La glucosa: el azúcar de la sangre',
          xpMira('dibujo', 'El combustible de tus células es un azúcar pequeño: la **glucosa**. Viaja disuelta en la sangre.', { dib: glucosa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, t: '' }, alto: 218 }, [
            ['Una arepa, el arroz o el pan tienen almidón: cadenas largas de glucosa.', { a: 1, b: 1 }],
            ['El sistema digestivo corta esas cadenas hasta dejar las glucosas sueltas.', { c: 1 }],
            ['Las glucosas pasan del intestino a la sangre, que las reparte.', { d: 1 }],
            ['Se mide en miligramos por decilitro de sangre: cerca de 90 cuando llevas horas sin comer.', { e: 1 }],
            ['Cada célula la toma de la sangre y saca de ella su energía.', { f: 1 }],
            ['Con muy poca, el cerebro falla; con demasiada, se dañan vasos y nervios.', { t: 'ni muy poca ni demasiada' }],
          ], 'Glucosa: azúcar que la sangre reparte como combustible. En ayunas, cerca de 90 mg/dL.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas sobre la glucosa.', { modo: 'toca', meta: [0, 2], paras: [['Sale del almidón cuando se digiere'], ['Es un mensaje químico del páncreas'], ['Viaja por la sangre hasta las células'], ['Solo sirve para dar sabor dulce']], pista: 'Recuerda de dónde viene y quién la reparte por el cuerpo.' }, 'Viene de digerir el almidón y la sangre la lleva a las células.')],
      ],
      'Volver al equilibrio': [
        ['El termostato: corregir lo que se desvía',
          xpMira('dibujo', 'El cuerpo regula como un **termostato**: mide, compara con una meta y responde **en contra** del cambio.', { dib: termo, v: { c: 0, T: 4, on: 0 }, alto: 218 }, [
            ['Una nevera tiene una meta: 4 grados. Un sensor mide la temperatura todo el tiempo.', {}],
            ['Abres la puerta y entra calor: la temperatura sube por encima de la meta.', { T: 7 }],
            ['El termostato lo nota y enciende el motor, que enfría: responde en contra.', { on: 1 }],
            ['Al volver a 4 grados, el motor se apaga solo. Eso es retroalimentación negativa.', { T: 4, on: 0 }],
            ['Tu cuerpo hace igual con su meta de 37 grados: si sube, sudas y te enfrías.', { c: 1, T: 38, on: 1 }],
            ['Y si baja, tiritas: los músculos tiemblan y producen calor hasta volver.', { T: 36, on: -1 }],
          ], 'Retroalimentación negativa: la respuesta va en contra del cambio y se apaga al volver a la meta.'),
          simHaz('celula-calor', 'Hace mucho calor y el cuerpo subió a 38 °C. Elige la **respuesta** que lo devuelve a 37 °C.',
            { v: { amb: 2, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -2 },
              predice: { q: 'Hace mucho calor y el cuerpo sube a 38 °C. Para volver a 37 °C debe…', ops: ['tiritar', 'sudar', 'no hacer nada'], bien: 1,
                porque: 'Sudar enfría: la respuesta va en contra del cambio y lo corrige.' } },
            'La respuesta que corrige siempre se opone al cambio: con calor, sudar; con frío, tiritar.')],
      ],
      'El cuerpo se avisa': [
        ['Hormonas: mensajes que viajan por la sangre',
          xpMira('dibujo', 'El aviso puede viajar por un nervio o por la sangre. Los mensajes químicos de la sangre se llaman **hormonas**.', { dib: hormona, v: { g: 0, s: 0, h: 0, r: 0, e: 0, t: '' }, alto: 204 }, [
            ['Una glándula es un órgano que fabrica una sustancia y la suelta.', { g: 1 }],
            ['Las glándulas endocrinas sueltan sus hormonas directo a la sangre.', { s: 1 }],
            ['La sangre las lleva a todo el cuerpo, como un cartero que pasa por todos los barrios.', { h: 1 }],
            ['Pero solo responden las células que tienen el receptor: la cerradura de esa llave.', { r: 1 }],
            ['Las demás la dejan pasar de largo, como una carta que no es para ellas.', { e: 1 }],
            ['Todas esas glándulas forman el sistema endocrino: páncreas, tiroides y otras.', { t: 'sistema endocrino' }],
          ], 'Hormona: mensaje químico que una glándula suelta a la sangre; responde la célula con receptor.'),
          xpHaz('fichas', 'Arma el recorrido de una hormona: quién la fabrica, por dónde viaja y qué necesita la célula que responde.', { slots: fila('la fabrica', 'viaja por', 'la recibe'), fichas: ['glándula', 'sangre', 'receptor', 'nervio', 'músculo'], meta: ['glándula', 'sangre', 'receptor'], alto: 96, pista: 'Empieza por el órgano que la suelta y termina en la cerradura.' }, 'La fabrica una glándula, viaja por la sangre y la recibe un receptor.')],
        ['Insulina: la llave de la glucosa',
          simMira('celula-glucosa', 'Ahora el caso que más se pregunta: cómo el **páncreas** usa una hormona, la **insulina**, para regular la glucosa.', { c: 2, h: 0, p: 1 }, [
            ['En ayunas la glucosa está en su valor, cerca de 90, y casi no hay insulina.', {}],
            ['Comes. Una hora después la glucosa subió: el páncreas lo detecta y suelta insulina.', { h: 1 }],
            ['La insulina es la llave que deja entrar la glucosa a las células: empieza a bajar.', { h: 2 }],
            ['Al acercarse a 90, el páncreas suelta menos insulina: el aviso se apaga solo.', { h: 4 }],
            ['Si pasas muchas horas sin comer, baja un poco y actúa otra hormona: el glucagón.', { c: 0, h: 2 }],
            ['El glucagón hace que el hígado suelte glucosa guardada, y vuelve a su valor.', { h: 4 }],
          ], 'Sube la glucosa: insulina y las células la toman. Baja: glucagón y el hígado la suelta.'),
          simHaz('celula-glucosa', 'Comió dos porciones de arroz. Avanza las **horas** hasta que la glucosa vuelva a **90**.',
            { v: { c: 2, h: 0, p: 1 }, mueve: ['h'], hasta: (c, v) => v.h > 0 && c.G === 90, sol: { h: 4 },
              predice: { q: 'Después de comer la glucosa sube. Cuatro horas después…', ops: ['sigue igual de alta', 'vuelve cerca de 90', 'baja hasta cero'], bien: 1,
                porque: 'La insulina hace que las células la tomen hasta que vuelve a su valor.' } },
            'Con insulina, la glucosa sube al comer y en pocas horas vuelve a su valor.'),
          simHaz('celula-glucosa', 'Otra persona comió lo mismo, pero su páncreas falla. Pon la **insulina** en 0 y mira su glucosa a las 4 horas.',
            { v: { c: 2, h: 4, p: 1 }, mueve: ['p'], hasta: (c, v) => v.p === 0, sol: { p: 0 },
              predice: { q: 'Sin insulina, cuatro horas después de comer la glucosa…', ops: ['vuelve a 90 igual', 'sigue alta', 'baja más rápido'], bien: 1,
                porque: 'Sin la llave, las células casi no toman glucosa y se queda en la sangre.' } },
            'Sin insulina la glucosa se queda en la sangre: es lo que ocurre en la diabetes.')],
      ],
      'Nadie trabaja solo': [
        ['El dióxido de carbono: un desecho que se exhala',
          simMira('celula-co2', 'Cuando una célula saca energía de la glucosa con oxígeno, le queda un desecho: el **dióxido de carbono**, CO₂.', { es: 1, r: 12 }, [
            ['En reposo tus células producen poco CO₂, y con respirar tranquilo sale todo.', {}],
            ['El CO₂ sale de cada célula a la sangre, viaja a los pulmones y lo botas al exhalar.', {}],
            ['Empiezas a trotar: los músculos gastan más glucosa y producen más CO₂.', { es: 3 }],
            ['Si respiraras igual de lento, el CO₂ se acumularía en la sangre.', {}],
            ['El cuerpo lo detecta y acelera la respiración hasta sacar tanto como produce.', { r: 36 }],
            ['De paso entra más oxígeno, y el corazón late más rápido para repartirlo.', {}],
          ], 'El CO₂ es un desecho de las células: va por la sangre a los pulmones y sale al exhalar.'),
          simHaz('celula-co2', 'Sube una loma corriendo: sus células producen **4 porciones** de CO₂ por minuto. Ajusta las **respiraciones** para sacarlas.',
            { v: { es: 4, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 48 },
              predice: { q: 'Al hacer ejercicio las células producen más CO₂. La respiración debe…', ops: ['hacerse más lenta', 'seguir igual', 'hacerse más rápida'], bien: 2,
                porque: 'Más respiraciones por minuto sacan más CO₂ y de paso traen más oxígeno.' } },
            'A más esfuerzo, más CO₂ producen las células y más rápido hay que respirar para sacarlo.')],
      ],
      'Más difícil: el riñón y el agua': [
        ['Paso a paso: en qué porcentaje subió',
          xpMira('dibujo', 'Muchas preguntas piden decir un cambio en **porcentaje**. Siempre se compara con el valor **de antes**.', { dib: cambio(80, 100, 'latidos', 'subió', 'se divide entre 80'), v: { k: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 180 }, [
            ['En reposo, el corazón de Lina late 80 veces por minuto.', { k: 1 }],
            ['Después de subir unas escaleras late 100 veces por minuto.', { k: 2 }],
            ['Primero la resta: subió 20 latidos.', { a: 1 }, '$100 - 80 = 20$'],
            ['Se compara con el valor de antes, que es 80, no con el de después.', { b: 1 }],
            ['Veinte de ochenta es la cuarta parte: subió el 25 %.', { c: 1 }, '$20 \\div 80 = 0.25$'],
            ['Si dividieras entre 100 te daría 20 %: ese es el error más común.', { d: 1 }],
          ], 'Porcentaje de cambio: lo que cambió, dividido entre el valor de antes.'),
          xpHaz('dibujo', 'La glucosa de Raúl pasó de **80** a **104** mg/dL después de un jugo. Pon en qué **porcentaje** subió.', { dib: pct(80, 104, 'mg/dL', 'subió'), v: { p: 0 }, metas: { p: 30 }, alto: 200,
            manijas: [{ k: 'p', min: 0, max: 60, paso: 5, et: 'porcentaje que subió (%)' }], pista: 'Halla cuánto subió y busca qué parte es eso del valor de antes.' }, '$24 \\div 80 = 0.3$: subió el 30 %.')],
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el equilibrio del cuerpo, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores2, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que homeostasis es que nada cambie nunca dentro del cuerpo.', { a: 1 }],
            ['Lo que pasa: los valores suben y bajan, pero el cuerpo los devuelve a su meta.', { b: 1 }],
            ['Se cree que la insulina sube el azúcar, porque se oye junto a la diabetes.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: la insulina la baja, porque hace que las células la tomen.', { b: 1 }],
            ['Se cree que el CO₂ que botas es parte del aire que entró y no se usó.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: lo fabrican tus células al sacar energía, y la sangre lo trae.', { b: 1 }],
          ], 'Homeostasis es volver a la meta; la insulina baja la glucosa; el CO₂ lo producen las células.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La insulina hace que las células tomen glucosa'], ['Homeostasis quiere decir que nada cambia'], ['El CO₂ que exhalas lo produjeron tus células'], ['Las hormonas viajan por los nervios']], pista: 'Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.' }, 'La insulina mete glucosa a las células y el CO₂ lo fabrican ellas.')],
      ],
    },
    practica: {
      'Insulina: la llave de la glucosa': ['celula-insulina-dosis'],
      'Nadie trabaja solo': ['celula-falla-organo'],
      'El dióxido de carbono: un desecho que se exhala': ['celula-pulmon-ritmo'],
      'Más difícil: el riñón y el agua': ['celula-rinon-balance'],
      'Paso a paso: en qué porcentaje subió': ['celula-curva-desayuno', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · del ADN a la proteína
  // Una proteína: n aminoácidos en cadena que se pliega (p de 0 a 1); j: trabajos que se nombran; x: uno cambiado.
  const PL = [[150, 104], [172, 94], [194, 104], [200, 126], [186, 144], [162, 146], [144, 130], [168, 120]], PT = ['fa', 'fg', 'ff', 'fo', 'fv', 'fa', 'fg', 'ff'];
  const proteina = (v, K) => {
    const p = tope(v.p || 0), P = i => [K.lerp(44 + i * 36, PL[i][0], p), K.lerp(70, PL[i][1], p)], k = Math.round(v.n || 0);
    let h = '';
    for (let i = 0; i < k - 1; i++) h += K.l(...P(i), ...P(i + 1), 'gr');
    for (let i = 0; i < k; i++) h += K.c(...P(i), 11, PT[i]);
    h += K.f(v.q, K.t(170, 24, 'hay 20 clases de aminoácidos', 's ta')) + K.f(v.x, `<circle class="xl lf gr" cx="${K.n(P(2)[0])}" cy="${K.n(P(2)[1])}" r="16"/>`);
    return h + K.f(v.j, VV.chip(80, 180, 'pelo: queratina', 'fg')) + K.f((v.j || 0) - 1, VV.chip(252, 180, 'sangre: hemoglobina', 'ff') + VV.chip(170, 210, 'digestión: enzimas', 'fo'));
  };
  // Los tres personajes de la fábrica de proteínas.
  const fabrica = (v, K) => {
    let h = K.f(v.k, K.c(52, 76, 40, 'fv') + via('M34 68 q8 -14 16 0 t16 0', 'xl lf') + via('M34 86 q8 -14 16 0 t16 0', 'xl lf') + K.t(52, 134, 'núcleo: ADN', 's'));
    h += K.f(v.m, K.r(104, 112, 216, 16, 'fg', 8) + K.ar(84, 98, 104, 112, 'lg') + K.t(270, 148, 'ARN mensajero', 's tg'));
    h += K.f(v.r, el(178, 124, 44, 20, 'fa') + K.r(134, 112, 88, 16, 'fg', 0) + K.t(178, 168, 'ribosoma', 's ta'));
    h += K.f(v.t, K.p([[170, 108], [186, 108], [182, 84], [174, 84]], 'fo') + K.c(178, 72, 10, 'ff') + K.t(196, 76, 'aminoácido', 's', 'start') + K.t(196, 98, 'ARN de transferencia', 's to', 'start'));
    h += K.f(v.c, K.l(118, 60, 168, 68, 'gr') + [0, 1, 2].map(i => K.c(118 + i * 20, 60 + i * 2, 9, ['fa', 'fg', 'fv'][i])).join('') + K.t(138, 40, 'proteína que crece', 's'));
    return h + K.f(v.f, K.t(170, 192, 'copia · piezas · máquina', 's ta'));
  };
  const cuadritos = (K, x0, n3, cls) => Array.from({ length: 15 }, (_, i) => K.r(x0 + i * 8.6 + (n3 ? Math.floor(i / 3) * 5 : 0), 100, 7, 12, cls, 2)).join('');
  const errores3 = creePasa([
    ['el ADN', K => K.c(58, 108, 30, 'fv') + K.ar(90, 108, 136, 108, 'lf gr') + VV.chip(118, 76, 'ADN', 'ff'), 'el ADN sale a fabricar',
      K => K.c(216, 108, 30, 'fv') + K.t(216, 112, 'ADN', 's') + K.ar(248, 108, 300, 108, 'lo gr') + VV.chip(282, 76, 'ARN', 'fo'), 'sale una copia en ARN'],
    ['una mutación', K => [56, 88, 120].map(x => K.c(x, 104, 13, 'ff') + K.l(x - 6, 98, x + 6, 110, 'lf') + K.l(x + 6, 98, x - 6, 110, 'lf')).join(''), 'siempre daña la proteína',
      K => K.t(216, 80, 'GGU', '') + K.t(290, 80, 'GGA', '') + K.c(216, 112, 16, 'fo') + K.t(216, 116, 'gli', 's') + K.c(290, 112, 16, 'fo') + K.t(290, 116, 'gli', 's') + K.t(253, 116, '=', 'b'), 'a veces no cambia nada'],
    ['quince letras', K => cuadritos(K, 22, false, 'ff') + K.t(88, 140, '15', 'b tf'), '15 letras: 15 aminoácidos',
      K => cuadritos(K, 180, true, 'fo') + K.t(252, 140, '5 codones', 's to'), 'de a tres: 5 aminoácidos'],
  ]);

  xpDetalla('icf-cn-celula-3', {
    antes: [
      ['Desde cero: proteínas, las que hacen el trabajo',
        xpMira('dibujo', 'Antes del ADN, conoce lo que el ADN manda fabricar: las **proteínas**. Casi todo lo que hace una célula lo hacen ellas.', { dib: proteina, v: { n: 3, p: 0, q: 0, j: 0, x: 0 }, alto: 228 }, [
          ['Una proteína es una cadena de piezas pequeñas llamadas aminoácidos.', { n: 8 }],
          ['Hay veinte clases de aminoácidos, como veinte letras para escribir palabras.', { q: 1 }],
          ['El orden de la cadena hace que se doble de una forma precisa.', { p: 1 }],
          ['Y la forma decide el trabajo: la queratina arma tu pelo y tus uñas.', { j: 1 }],
          ['La hemoglobina lleva oxígeno en la sangre; las enzimas digieren tu comida.', { j: 2 }],
          ['Si cambia un solo aminoácido, la forma puede cambiar y el trabajo fallar.', { x: 1 }],
        ], 'Proteína: cadena de aminoácidos. El orden da la forma y la forma, el trabajo.'),
        xpHaz('fichas', 'El orden de los aminoácidos decide una cosa, y esa cosa decide otra. Pon cada una.', { slots: fila('el orden da la', 'y ella decide el'), fichas: ['forma', 'trabajo', 'color', 'tamaño'], meta: ['forma', 'trabajo'], alto: 96, pista: 'Piensa en una llave: primero importa cómo quedó hecha y después qué abre.' }, 'El orden da la forma, y la forma decide el trabajo de la proteína.')],
    ],
    luego: {
      'Desde cero: un recetario en cada célula': [
        ['Las cuatro bases y sus parejas',
          simMira('celula-gen', 'Las cuatro letras del ADN son sustancias llamadas **bases**. Cada base encaja con una sola pareja.', { adn: 1, d: 1, r1: 3, r2: 3, r3: 3 }, [
            ['Las bases son adenina, timina, guanina y citosina: A, T, G y C.', {}],
            ['Son los peldaños de la escalera: cada peldaño es una pareja de bases.', {}],
            ['La G solo encaja con la C. Frente a la G de arriba va una C.', { r1: 1 }],
            ['La A solo encaja con la T. Frente a la A va una T.', { r2: 0 }],
            ['Y frente a la T va una A: la pareja funciona en los dos sentidos.', { r3: 2 }],
            ['Por eso, si conoces una tira del ADN, puedes escribir la otra sin verla.', {}],
          ], 'A con T y G con C: conociendo una tira del ADN se deduce la otra.'),
          simHaz('celula-gen', 'Una tira del ADN dice **C A G**. Arma con los tres mandos la tira que le hace **pareja**.',
            { v: { adn: 1, d: 2, r1: 0, r2: 1, r3: 0 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 0, r3: 1 } },
            'Frente a C va G, frente a A va T y frente a G va C: la pareja de CAG es GTC.')],
      ],
      'Copiar la receta': [
        ['Paso a paso: transcribir letra por letra',
          simMira('celula-gen', '**Transcribir** es copiar un tramo de ADN en ARN, base por base. Hazlo siempre en el mismo orden.', { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, [
            ['El ARN se parece al ADN, pero es una sola tira y mucho más corta.', {}],
            ['En vez de la base T usa otra llamada uracilo, que se escribe U.', {}],
            ['Primera base del ADN: A. En el ARN, la pareja de la A es U.', { r1: 0 }],
            ['Segunda: C. Su pareja es G, igual que en el ADN.', { r2: 3 }],
            ['Tercera: C otra vez, así que va otra G. El ARN queda UGG.', { r3: 3 }],
            ['Ese trío ya se puede leer: UGG indica un aminoácido llamado triptófano.', {}],
          ], 'Transcribir: A da U, T da A, C da G y G da C, una base a la vez y sin dejar ninguna T.'),
          simHaz('celula-gen', 'El ADN dice **C T A**. Arma su **ARN mensajero** con los tres mandos.',
            { v: { adn: 0, d: 4, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 3, r2: 2, r3: 0 } },
            'C da G, T da A y A da U: el ARN es GAU, que indica ácido aspártico.')],
      ],
      'Leer de tres en tres': [
        ['El código genético: de codón a aminoácido',
          simMira('celula-gen', 'Cada trío de letras del ARN es un **codón**. El **código genético** dice qué aminoácido indica cada codón.', { adn: 0, d: 0, r1: 2, r2: 2, r3: 2 }, [
            ['Con cuatro letras tomadas de a tres se arman 64 codones distintos.', {}],
            ['El codón AAA indica lisina. Casi todos los seres vivos usan este mismo código.', {}],
            ['Si cambias la primera letra por G, queda GAA: indica ácido glutámico.', { r1: 3 }],
            ['Cambia ahora la última por G: GAG indica el mismo aminoácido.', { r3: 3 }],
            ['Hay 64 codones y solo 20 aminoácidos: varios codones indican lo mismo.', {}],
            ['Tres codones no indican ninguno: son la señal de pare, como UAA.', { r1: 0, r2: 2, r3: 2 }],
          ], 'Codón: tres letras de ARN. El código genético asigna a cada codón un aminoácido o un pare.'),
          simHaz('celula-gen', 'El codón **G A G** indica ácido glutámico. Cambia **una sola letra** para que indique **valina**.',
            { v: { adn: 0, d: 0, r1: 3, r2: 2, r3: 3 }, mueve: ['r2'], hasta: c => c.aa === 'V', sol: { r2: 0 } },
            'GUG indica valina: cambiar una sola letra del codón cambió el aminoácido.'),
          simHaz('celula-gen', 'El codón **G G U** indica glicina. Cambia su **tercera letra** por una **A** y mira el aminoácido.',
            { v: { adn: 0, d: 0, r1: 3, r2: 3, r3: 0 }, mueve: ['r3'], hasta: (c, v) => v.r3 === 2, sol: { r3: 2 },
              predice: { q: 'Si la tercera letra de GGU cambia a A, el aminoácido…', ops: ['cambia siempre', 'puede seguir siendo el mismo', 'desaparece'], bien: 1,
                porque: 'Varios codones indican el mismo aminoácido: GGU y GGA son los dos glicina.' } },
            'GGU y GGA indican glicina: hay cambios de una letra que no alteran la proteína.')],
      ],
      'Cuando cambia una letra': [
        ['Cambiar una letra o correr la lectura',
          simMira('celula-marco', 'Una **mutación** es un cambio en las letras de un gen. No es lo mismo **cambiar** una letra que **quitarla**.', { pos: 0, tipo: 0 }, [
            ['Este mensaje tiene cuatro codones y da cuatro aminoácidos.', {}],
            ['Cambiar la letra 9 no altera nada: el codón nuevo indica el mismo aminoácido.', { pos: 9 }],
            ['Cambiar la letra 5 sí: sale un aminoácido distinto, pero solo uno.', { pos: 5 }],
            ['Cambiar la letra 10 crea una señal de pare: la proteína queda cortada.', { pos: 10 }],
            ['Ahora se quita la letra 4. Todo lo que sigue se corre un puesto.', { pos: 4, tipo: 1 }],
            ['Los tríos quedan armados distinto: cambian todos los aminoácidos desde ahí.', {}],
          ], 'Cambiar una letra afecta un codón; quitar o agregar una corre la lectura de todos los que siguen.'),
          simHaz('celula-marco', 'La letra **4** está elegida. Pasa de cambiarla a **quitarla** y cuenta cuántos aminoácidos cambian.',
            { v: { pos: 4, tipo: 0 }, mueve: ['tipo'], hasta: (c, v) => v.tipo === 1, sol: { tipo: 1 },
              predice: { q: 'Cambiar la letra 4 daña un aminoácido. Quitarla dañará…', ops: ['también uno solo', 'ninguno', 'todos los que siguen'], bien: 2,
                porque: 'Al faltar una letra, todos los tríos siguientes quedan armados con otras letras.' } },
            'Quitar una letra corre el marco de lectura: cambian los aminoácidos desde ese punto.')],
        ['Un caso real: la anemia falciforme',
          xpMira('dibujo', 'Una enfermedad causada por **una sola letra**: la anemia falciforme. Mira toda la cadena, del gen al glóbulo.', { dib: falci, v: { k: 0 }, alto: 200 }, [
            ['La hemoglobina es la proteína que lleva el oxígeno dentro del glóbulo rojo.', { k: 1 }],
            ['En su gen, un trío del ADN dice CTC: se copia GAG e indica ácido glutámico.', { k: 2 }],
            ['En algunas personas ese trío dice CAC: una T quedó cambiada por una A.', { k: 3 }],
            ['Ahora se copia GUG, que indica valina: un solo aminoácido distinto.', { k: 4 }],
            ['Con valina, la hemoglobina se pega en fibras y el glóbulo toma forma de hoz.', { k: 5 }],
            ['Esos glóbulos se rompen fácil y se atascan en vasos finos: llega menos oxígeno.', { k: 6 }],
          ], 'Anemia falciforme: una letra del ADN cambia un aminoácido de la hemoglobina y deforma el glóbulo.'),
          simHaz('celula-gen', 'Otra variante real cambia ese mismo trío a **T T C**. Arma su **ARN** y mira qué aminoácido pone.',
            { v: { adn: 0, d: 6, r1: 0, r2: 0, r3: 1 }, hasta: c => c.bien === 3, sol: { r1: 2, r2: 2, r3: 3 } },
            'TTC se copia AAG, que indica lisina en vez de ácido glutámico: otra hemoglobina distinta.')],
      ],
      'Más difícil: el mismo libro, otras recetas': [
        ['Errores comunes: lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres confusiones sobre el ADN y las proteínas, **dibujadas**: lo que se cree y lo que de verdad pasa.', { dib: errores3, v: { k: 1, a: 0, b: 0 }, alto: 196 }, [
            ['Se cree que el ADN sale del núcleo y va hasta el ribosoma.', { a: 1 }],
            ['Lo que pasa: el ADN se queda. Lo que viaja es su copia, el ARN mensajero.', { b: 1 }],
            ['Se cree que cualquier mutación daña la proteína.', { k: 2, a: 1, b: 0 }],
            ['Lo que pasa: si el codón nuevo indica el mismo aminoácido, nada cambia.', { b: 1 }],
            ['Se cree que quince letras de ARN dan quince aminoácidos.', { k: 3, a: 1, b: 0 }],
            ['Lo que pasa: se leen de tres en tres. Quince letras son cinco codones.', { b: 1 }, '$15 \\div 3 = 5$'],
          ], 'El ADN no sale del núcleo, no toda mutación daña y los aminoácidos se cuentan por codones.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El ARN mensajero lleva la letra U'], ['El ADN viaja hasta el ribosoma'], ['Un ARN de 21 letras indica 7 aminoácidos'], ['Toda mutación cambia la proteína']], pista: 'Revisa qué sale del núcleo, qué letras usa el ARN y cómo se cuentan los aminoácidos.' }, 'El ARN usa U, y 21 letras son 7 codones: 7 aminoácidos.')],
      ],
    },
    previo: {
      'Leer de tres en tres': [
        ['Quién es quién: mensajero, ribosoma y transferencia',
          xpMira('dibujo', 'Para fabricar la proteína trabajan **tres personajes**. Conócelos antes de ver cómo leen.', { dib: fabrica, v: { k: 0, m: 0, r: 0, t: 0, c: 0, f: 0 }, alto: 204 }, [
            ['El ADN se queda en el núcleo: es el recetario original y no sale.', { k: 1 }],
            ['El ARN mensajero es la copia de una receta, y sí sale hacia el citoplasma.', { m: 1 }],
            ['El ribosoma es una máquina diminuta que se monta sobre el mensajero y lo lee.', { r: 1 }],
            ['Cada ARN de transferencia trae un aminoácido y reconoce tres letras del mensaje.', { t: 1 }],
            ['El ribosoma va uniendo los aminoácidos que llegan: así crece la proteína.', { c: 1 }],
            ['El mensajero lleva la receta, el de transferencia trae las piezas y el ribosoma las une.', { f: 1 }],
          ], 'ARN mensajero: la copia. ARN de transferencia: trae aminoácidos. Ribosoma: lee y une.'),
          xpHaz('hoja', 'Pon al margen quién hace cada tarea.', { modo: 'margen', rotulos: ['ribosoma', 'ARN de transferencia', 'ARN mensajero'], meta: [2, 0, 1], paras: [['Lleva la copia de la receta fuera del núcleo'], ['Lee el mensaje y une los aminoácidos'], ['Trae cada aminoácido hasta la máquina']], pista: 'Uno es la copia, otro es la máquina y otro es el que trae las piezas.' }, 'El mensajero lleva la copia, el ribosoma lee y une, y el de transferencia trae aminoácidos.')],
      ],
    },
    practica: {
      'Las cuatro bases y sus parejas': ['celula-hebra-pareja'],
      'Paso a paso: transcribir letra por letra': ['celula-transcribe-arn'],
      'El código genético: de codón a aminoácido': ['celula-ribosoma-pare'],
      'Cuando cambia una letra': ['celula-mutacion-silenciosa'],
      'Cambiar una letra o correr la lectura': ['celula-corre-marco'],
      'Más difícil: el mismo libro, otras recetas': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
  });

  IDS.forEach((id, i) => { const k = simulas(id) - ANTES[i]; if (k) XP_SUMA[id] = (XP_SUMA[id] || 0) + k; });
}
;
//#archivo js/explora-det-icf-cn-cts.js
// Lecciones muy detalladas del mundo «icf-cn-cts» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ciencia y Sociedad», para quien casi no sabe nada: microbios, antibióticos y vacunas; recursos, kWh, CO₂ y
// residuos; placebo, muestra, azar, correlación y conflicto de interés. Cada palabra se explica antes de usarse y los
// ejercicios van entre un concepto y otro (`practica`). Seis modelos de simulación propios (`SIM.modelos['cts-…']`).
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un orden fijo de 100 puestos (siempre el mismo: nada es al azar de verdad, para que el dibujo no salte).
  const orden = semilla => {
    const a = [...Array(100).keys()];
    let s = semilla;
    for (let i = 99; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ORD_A = orden(7), ORD_B = orden(19), ORD_M = orden(46);
  const sol = (K, x, y, r) => {
    let h = K.c(x, y, r, 'fG');
    for (let a = 0; a < 360; a += 45) { const p = K.at(x, y, r + 3, a), q = K.at(x, y, r + 9, a); h += K.l(p[0], p[1], q[0], q[1], 'lg'); }
    return h;
  };
  const arbol = (K, x, y) => K.p([[x - 10, y + 10], [x + 10, y + 10], [x, y - 14]], 'fo') + K.r(x - 2, y + 10, 4, 7, 'fz', 1);
  const pastilla = (K, x, y, tono) => K.r(x - 12, y - 6, 24, 12, tono, 6) + K.l(x, y - 6, x, y + 6, 'lm');
  // Un virus: una bolita con espigas.
  const virus = (K, x, y, r, tono = 'ff') => {
    let h = '';
    for (let a = 0; a < 360; a += 45) { const p = K.at(x, y, r, a), q = K.at(x, y, r + r * 0.4, a); h += K.l(p[0], p[1], q[0], q[1], 'lf') + K.c(q[0], q[1], Math.max(1.2, r * 0.12), 'fF'); }
    return h + K.c(x, y, r, tono);
  };
  const bacilo = (K, x, y, w, giro, tono = 'fo') => `<g transform="rotate(${giro} ${x} ${y})">${K.r(x - w / 2, y - 5, w, 10, tono, 5)}</g>`;

  // ------------------------------------------------------------------------------------------------------- simulaciones
  // Cobertura de vacunación: 100 personas, `p` vacunadas, y un microbio en que cada enfermo contagia a `R` si nadie está
  // protegido. Con vacunados, contagia a R · (1 − p/100). Si eso no pasa de 1, el brote se apaga; si pasa, el tamaño del
  // brote sale de la ecuación del tamaño final de una epidemia: a = 1 − e^(−Re · a), entre los que no tienen vacuna.
  SIM.modelos['cts-cobertura'] = {
    alto: 192, v: { p: 0, R: 4 },
    mandos: { p: { min: 0, max: 100, paso: 5, et: 'Vacunados (de cada 100)' }, R: { min: 2, max: 16, paso: 1, et: 'A cuántos contagia cada enfermo' } },
    calc(v) {
      const s = (100 - v.p) / 100, Re = v.R * (100 - v.p) / 100, apaga = Re <= 1 + 1e-9, sin = 100 - R(v.p);
      let a = 0;
      if (!apaga) { a = 0.9; for (let i = 0; i < 80; i++) a = 1 - Math.exp(-Re * a); }
      return { s, Re, apaga, sin, enf: sin <= 0 ? 0 : apaga ? 1 : Math.max(2, Math.min(sin, R(100 * s * a))) };
    },
    dib(v, K, c) {
      const vac = R(v.p);
      let h = '', e = c.enf;
      ORD_A.forEach((i, k) => { h += K.c(22 + (i % 10) * 16, 20 + Math.floor(i / 10) * 16, 6, k < vac ? 'fo' : e-- > 0 ? 'fF' : 'fc'); });
      h += K.c(26, 182, 5, 'fo') + K.t(36, 186, 'vacuna', 's', 'start') + K.c(98, 182, 5, 'fF') + K.t(108, 186, 'enfermo', 's', 'start');
      h += K.t(258, 24, 'vacunados', 's tm') + VV.num(258, 54, vac, '%', 'to') + K.t(258, 90, 'se enferman', 's tm') + VV.num(258, 120, c.enf, '', 'tf') + K.t(258, 140, 'de cada 100', 's tm');
      return h + VV.chip(258, 170, c.apaga ? 'se apaga' : 'el brote crece', c.apaga ? 'fo' : 'ff');
    },
    lee: (v, c) => `Cada enfermo contagia a $${simX(v.R)} \\cdot ${simX(c.s)} = ${simX(c.Re)}$`,
    dice: (v, c) => (v.p >= 100 ? 'Con todos vacunados, el microbio no tiene a quién pasar.'
      : c.apaga ? 'Cada enfermo contagia a uno o menos: el brote se apaga y protege también a los sin vacuna.'
        : `Cada enfermo aún contagia a ${simV(c.Re)}: el brote crece entre los que no tienen vacuna.`),
  };

  // Resistencia: de 100 bacterias, 2 ya resisten. Cada uso del antibiótico mata 9 de cada 10 sensibles y ninguna resistente;
  // las que quedan vuelven a llenar la colonia en la misma proporción.
  SIM.modelos['cts-resiste'] = {
    alto: 192, v: { n: 0 },
    mandos: { n: { min: 0, max: 4, paso: 1, et: 'Veces que se usó el antibiótico' } },
    calc(v) { const sens = 98 * 0.1 ** v.n; return { sens, k: R(200 / (sens + 2)) }; },
    dib(v, K, c) {
      let h = '';
      ORD_B.forEach((i, k) => { h += K.c(22 + (i % 10) * 16, 20 + Math.floor(i / 10) * 16, 6, k < c.k ? 'fG' : 'fa'); });
      h += K.c(26, 182, 5, 'fG') + K.t(36, 186, 'resiste', 's', 'start') + K.c(98, 182, 5, 'fa') + K.t(108, 186, 'sensible', 's', 'start');
      h += K.t(258, 44, 'resistentes', 's tm') + VV.num(258, 78, c.k, '', 'tg') + K.t(258, 98, 'de cada 100', 's tm');
      return h + VV.chip(258, 140, v.n < 0.5 ? 'sin usarlo' : `usos: ${R(v.n)}`, 'fc');
    },
    lee: (v, c) => `Resistentes: $${c.k}$ de cada $100$`,
    dice: (v, c) => (v.n < 0.5 ? 'Antes del antibiótico ya hay 2 resistentes entre 100. Úsalo y mira quiénes quedan.'
      : `Murieron las sensibles; las resistentes quedaron y se multiplicaron: ya son ${c.k} de cada 100.`),
  };

  // Riesgo por grupos: casos ÷ personas × 100. El grupo A viene dado (n1, c1); el B se arma con los mandos.
  SIM.modelos['cts-riesgo'] = {
    alto: 176, v: { n1: 50, c1: 12, n2: 300, c2: 30 },
    mandos: { n2: { min: 50, max: 400, paso: 50, et: 'Personas del grupo B' }, c2: { min: 0, max: 40, paso: 2, et: 'Casos en el grupo B' } },
    calc: v => ({ r1: v.c1 / v.n1 * 100, r2: v.c2 / v.n2 * 100, igual: v.c1 * v.n2 === v.c2 * v.n1, veces: v.c2 > 0 ? (v.c1 * v.n2) / (v.c2 * v.n1) : 0 }),
    dib(v, K, c) {
      const panel = (cx, nom, cs, n, r, tono, tt) => {
        let h = K.t(cx, 18, `${nom}: ${R(cs)} de ${R(n)}`, 's');
        const lit = Math.min(100, R(r));
        for (let i = 0; i < 100; i++) h += K.r(cx - 45 + (i % 10) * 9, 28 + Math.floor(i / 10) * 9, 7, 7, i < lit ? tono : 'fc', 1.5);
        return h + VV.num(cx, 148, simV(r), '', tt) + K.t(cx, 166, 'por cada 100', 's tm');
      };
      return panel(89, 'A', v.c1, v.n1, c.r1, 'fF', 'tf') + panel(251, 'B', v.c2, v.n2, c.r2, 'fG', 'tg');
    },
    lee: (v, c) => `A: $\\dfrac{${v.c1}}{${v.n1}} \\cdot 100 = ${simX(c.r1)}$ · B: $\\dfrac{${v.c2}}{${v.n2}} \\cdot 100 = ${simX(c.r2)}$`,
    dice: (v, c) => (v.c2 <= 0 ? 'Sin casos en B no hay riesgo que comparar. Sube los casos.'
      : c.igual ? `Los dos grupos corren el mismo riesgo: ${simV(c.r1)} por cada 100, aunque los casos no sean los mismos.`
        : c.veces > 1 ? `El riesgo de A es ${simV(c.veces)} veces el de B: se comparan los «por cada 100», no los casos.`
          : `Ahora B tiene más riesgo: ${simV(c.r2)} por cada 100 frente a ${simV(c.r1)} de A.`),
  };

  // Consumo de una casa en un mes de 30 días: ducha eléctrica de 3 000 W (minutos al día), televisor de 100 W y cinco bombillos
  // LED de 10 W (horas al día). kWh = kW × horas. Emisiones: 1 kg de CO₂ por kWh con carbón y 0.02 kg con una represa.
  SIM.modelos['cts-casa'] = {
    alto: 196, v: { d: 20, t: 4, b: 6 },
    mandos: { d: { min: 0, max: 60, paso: 10, et: 'Ducha eléctrica, 3 000 W (minutos al día)' }, t: { min: 0, max: 10, paso: 1, et: 'Televisor, 100 W (horas al día)' }, b: { min: 0, max: 10, paso: 1, et: 'Cinco bombillos LED de 10 W (horas al día)' } },
    calc(v) { const kd = 1.5 * v.d, kt = 3 * v.t, kb = 1.5 * v.b; return { kd, kt, kb, mes: kd + kt + kb }; },
    dib(v, K, c) {
      let h = VV.barra(14, 26, 200, 12, c.kd / 90, 'fF', 'ducha', `${simV(c.kd)} kWh`) + VV.barra(14, 60, 200, 12, c.kt / 90, 'fA', 'televisor', `${simV(c.kt)} kWh`) + VV.barra(14, 94, 200, 12, c.kb / 90, 'fG', 'bombillos', `${simV(c.kb)} kWh`);
      h += K.t(280, 30, 'al mes', 's tm') + VV.num(280, 62, simV(c.mes), '', 'ta') + K.t(280, 82, 'kWh', 's tm');
      h += K.l(14, 118, 326, 118, 'ls') + K.t(280, 140, 'CO₂ al mes', 's tm');
      return h + VV.barra(14, 140, 200, 12, c.mes / 135, 'fz', 'con carbón', `${simV(c.mes)} kg`) + VV.barra(14, 174, 200, 12, c.mes * 0.02 / 135, 'fo', 'con represa', `${simV(c.mes * 0.02)} kg`);
    },
    lee: (v, c) => `$${simX(c.kd)} + ${simX(c.kt)} + ${simX(c.kb)} = ${simX(c.mes)}$ kWh al mes`,
    dice(v, c) {
      if (c.mes <= 0) return 'Todo apagado: 0 kWh. Enciende algo y mira crecer las barras.';
      const [nom, x] = [['la ducha', c.kd], ['el televisor', c.kt], ['los bombillos', c.kb]].sort((p, q) => q[1] - p[1])[0];
      return `El mayor gasto: ${nom}, con ${simV(x)} de los ${simV(c.mes)} kWh. Cuentan la potencia y las horas.`;
    },
  };

  // Una muestra de un pueblo de 100 donde 40 hacen ejercicio. Los 30 de arriba salen del gimnasio (24 dicen sí). Con m = 0 se
  // pregunta a los primeros de la fila (sesgada); con m = 1, a un orden fijo «al azar».
  const SI = i => (i < 30 ? i % 5 !== 4 : [2, 6].includes((i - 30) % 9));
  SIM.modelos['cts-muestra'] = {
    alto: 192, v: { n: 10, m: 0 },
    mandos: { n: { min: 5, max: 50, paso: 5, et: 'Personas a las que se pregunta' }, m: { min: 0, max: 1, paso: 1, et: 'Se escogen: 0 en la fila del gimnasio · 1 al azar' } },
    calc(v) {
      const n = Math.max(5, Math.min(50, R(v.n))), m = R(v.m), lista = m ? ORD_M.slice(0, n) : [...Array(n).keys()];
      const si = lista.filter(SI).length, pct = R(si / n * 100);
      return { n, m, lista, si, pct, err: Math.abs(pct - 40) };
    },
    dib(v, K, c) {
      const en = new Set(c.lista);
      let h = K.t(89, 13, 'arriba: salen del gimnasio', 's tm') + K.l(14, 65.5, 164, 65.5, 'ls d');
      for (let i = 0; i < 100; i++) {
        const x = 22 + (i % 10) * 15, y = 28 + Math.floor(i / 10) * 15;
        h += `<g opacity="${en.has(i) ? 1 : 0.3}">${K.c(x, y, 5.5, SI(i) ? 'fa' : 'fc')}</g>` + (en.has(i) ? K.c(x, y, 7.4, 'fn') : '');
      }
      h += K.c(26, 180, 5, 'fa') + K.t(36, 184, 'hace ejercicio', 's', 'start');
      h += K.t(258, 22, 'en la muestra', 's tm') + VV.num(258, 52, c.pct, '%', 'ta') + K.t(258, 72, `${c.si} de ${c.n} dicen sí`, 's') + K.t(258, 102, 'en todo el pueblo', 's tm') + VV.num(258, 132, 40, '%', 'tg');
      return h + VV.chip(258, 166, c.err <= 5 ? 'se parece' : 'no se parece', c.err <= 5 ? 'fo' : 'ff');
    },
    lee: (v, c) => `$\\dfrac{${c.si}}{${c.n}} \\cdot 100 \\approx ${c.pct}$ · en todo el pueblo: $40$`,
    dice: (v, c) => (!c.m ? `Solo la fila del gimnasio: sale ${c.pct} %, lejos del 40 % real. Es una muestra sesgada.`
      : c.err > 5 ? `Al azar, pero con ${c.n} personas manda la suerte: sale ${c.pct} %, lejos del 40 % real.`
        : `Al azar y con ${c.n} personas, la muestra da ${c.pct} %: se parece al 40 % de todo el pueblo.`),
  };

  // Ir juntos no es causar: el sol fuerte sube los helados vendidos y las quemaduras. Prohibir los helados no cambia las quemaduras.
  SIM.modelos['cts-juntos'] = {
    alto: 164, v: { s: 8, p: 1 },
    mandos: { s: { min: 2, max: 10, paso: 1, et: 'Horas de sol fuerte al día' }, p: { min: 0, max: 1, paso: 1, et: 'Venta de helados: 0 prohibida · 1 permitida' } },
    calc: v => ({ h: R(v.p) ? 12 * v.s : 0, q: 3 * v.s }),
    dib(v, K, c) {
      let h = sol(K, 52, 64, 8 + v.s * 1.6) + K.t(52, 122, `${simV(v.s)} h de sol`, 's tg');
      h += VV.flecha(98, 54, 140, 46, 'lg') + VV.flecha(98, 78, 140, 112, 'lg');
      h += VV.barra(150, 40, 170, 14, c.h / 120, 'fA', R(v.p) ? 'helados vendidos' : 'helados: prohibidos', simV(c.h)) + VV.barra(150, 110, 170, 14, c.q / 30, 'fF', 'quemaduras de sol', simV(c.q));
      return h + K.t(235, 150, 'personas al día', 's tm');
    },
    lee: (v, c) => `Helados: $${simX(c.h)}$ · quemaduras: $3 \\cdot ${simX(v.s)} = ${simX(c.q)}$`,
    dice: (v, c) => (!R(v.p) ? `Sin helados, las quemaduras siguen en ${simV(c.q)}: el helado no era la causa.`
      : v.s <= 4 ? 'Con menos sol bajan las quemaduras y también los helados: el sol es la causa común.'
        : 'Helados y quemaduras suben y bajan juntos. Prueba qué cambia de verdad las quemaduras.'),
  };

  // ================================================================================================ 1 · salud y tecnología
  {
    // Una bacteria por dentro, dos bacterias con nombre y un virus que se copia dentro de una célula.
    const microbios = (v, K) => {
      let h = K.l(170, 8, 170, 214, 'ls d') + K.t(76, 16, 'bacteria', 'ta') + K.t(254, 16, 'virus', 'tf');
      h += K.f(v.a, `<g transform="translate(6 -4) scale(.62)">${OGX.bacteria({ par: 1, mem: 1, cit: 1, adn: 1, rib: 1, fla: 1 }, K)}</g>` + K.t(76, 106, 'una célula completa', 's'));
      let racimo = '';
      [[30, 140], [42, 138], [36, 150], [48, 150], [28, 152], [40, 160]].forEach(([x, y]) => { racimo += K.c(x, y, 6.5, 'fg'); });
      h += K.f(v.b, racimo + K.t(38, 184, 'estafilococo', 's') + K.t(38, 200, 'en racimo', 's tm'));
      h += K.f(v.c, bacilo(K, 110, 140, 30, -20) + bacilo(K, 132, 150, 30, 15) + bacilo(K, 114, 160, 28, -8) + K.t(122, 184, 'bacilo de Koch', 's') + K.t(122, 200, 'tuberculosis', 's tm'));
      h += K.f(v.d, virus(K, 254, 60, 18) + K.pl([[244, 60], [249, 54], [254, 66], [259, 54], [264, 60]], 'lf') + K.t(254, 106, 'no es una célula', 's'));
      h += K.f(v.g, K.t(254, 122, 'mucho más pequeño', 's tg'));
      let dentro = K.c(254, 160, 28, 'fa') + OGX.nucleo(K, 246, 156, 10);
      [[266, 148], [270, 164], [258, 176], [240, 174]].forEach(([x, y]) => { dentro += virus(K, x, y, 3.2, 'fF'); });
      return h + K.f(v.e, dentro + virus(K, 292, 142, 3.2, 'fF') + K.ar(288, 146, 280, 152, 'lf') + K.t(254, 208, 'se copia en tus células', 's'));
    };
    // 6 de 200 con toldillo y 9 de 50 sin él, puestos «por cada 100».
    const porCien = (v, K) => {
      const cien = (y, n, tono) => { let s = ''; for (let i = 0; i < 100; i++) s += K.r(190 + (i % 20) * 7, y + Math.floor(i / 20) * 7, 5.5, 5.5, i < n ? tono : 'fc', 1); return s; };
      let h = K.f(v.a, K.t(14, 28, 'con toldillo', 'ta', 'start') + K.t(14, 48, '6 enfermos de 200', 's', 'start'));
      h += K.f(v.b, cien(14, 3, 'fo') + K.t(14, 68, '6 ÷ 200 × 100 = 3', 's tg', 'start') + K.t(260, 66, '3 por cada 100', 's to'));
      h += K.f(v.c, K.t(14, 106, 'sin toldillo', 'tf', 'start') + K.t(14, 126, '9 enfermos de 50', 's', 'start'));
      h += K.f(v.d, cien(92, 18, 'fF') + K.t(14, 146, '9 ÷ 50 × 100 = 18', 's tg', 'start') + K.t(260, 144, '18 por cada 100', 's tf'));
      h += K.f(v.e, K.r(40, 160, 260, 26, 'fg', 8) + K.t(170, 178, '18 ÷ 3 = 6 veces más riesgo', 's'));
      return h + K.f(v.g, K.t(170, 206, 'con toldillo, en 1 000: 30', 's tm'));
    };
    // Dos grupos de diez círculos: remedio y placebo.
    const ensayo = (v, K) => {
      const fila = (y, n, tono) => { let s = ''; for (let i = 0; i < 10; i++) s += K.c(126 + i * 21, y, 7, i < n ? tono : 'fc'); return s; };
      let h = K.f(v.a, K.t(170, 16, 'cada círculo: 10 personas', 's tm') + fila(46, 0) + fila(116, 0));
      h += K.f(v.b, K.t(14, 36, 'remedio', 's', 'start') + pastilla(K, 34, 54, 'fF'));
      h += K.f(v.c, K.t(14, 106, 'placebo', 's', 'start') + pastilla(K, 34, 124, 'fc') + K.t(50, 146, 'sin medicina', 's tm'));
      h += K.f(v.d, fila(46, 7, 'fo') + fila(116, 4, 'fg') + K.t(220, 72, 'mejoran 70 de cada 100', 's to') + K.t(220, 142, 'mejoran 40 de cada 100', 's tg'));
      return h + K.f(v.e, K.r(50, 164, 240, 28, 'fg', 8) + K.t(170, 183, '70 − 40 = 30 puntos del remedio', 's'));
    };
    // Tres creencias y lo que pasa de verdad.
    const erroresSalud = (v, K) => {
      let h = K.l(8, 72, 332, 72, 'ls') + K.l(8, 140, 332, 140, 'ls');
      h += K.f(v.a, pastilla(K, 30, 30, 'fg') + K.ar(48, 30, 66, 30, 'lm') + virus(K, 86, 30, 9) + K.l(74, 18, 98, 42, 'lf gr') + K.l(98, 18, 74, 42, 'lf gr') + K.t(76, 62, 'se cree: mata el virus', 's tf'));
      h += K.f(v.b, virus(K, 250, 30, 9) + K.t(250, 62, 'pasa: el virus ni se entera', 's to'));
      let dias = '';
      for (let i = 0; i < 7; i++) dias += K.r(22 + i * 16, 86, 12, 12, i < 3 ? 'fa' : 'fc', 2);
      h += K.f(v.c, dias + K.t(76, 114, '3 días de 7', 's tm') + K.t(86, 132, 'se cree: ya puedo dejarlo', 's tf'));
      let duras = '';
      [[230, 92], [244, 88], [258, 94], [238, 104], [252, 106], [266, 104]].forEach(([x, y]) => { duras += K.c(x, y, 6, 'fG'); });
      h += K.f(v.d, duras + K.t(250, 132, 'pasa: quedan las más duras', 's to'));
      h += K.f(v.e, K.r(20, 150, 72, 10, 'fo', 3) + K.t(98, 159, '12 vacunados', 's', 'start') + K.r(20, 166, 48, 10, 'ff', 3) + K.t(74, 175, '8 sin vacuna', 's', 'start') + K.t(76, 200, 'se cree: la vacuna falla', 's tf'));
      return h + K.f(v.g, K.r(182, 150, 8, 10, 'fo', 3) + K.t(196, 159, '12 de 600: 2 por cien', 's', 'start') + K.r(182, 166, 80, 10, 'ff', 3) + K.t(250, 190, '8 de 40: 20 por cien', 's') + K.t(250, 206, 'pasa: la vacuna protegió', 's to'));
    };

    xpDetalla('icf-cn-cts-1', {
      luego: {
        'Desde cero: microbios y defensas': [['Paso a paso: ¿virus o bacteria?',
          xpMira('dibujo', 'Para saber qué remedio sirve, primero hay que saber **quién** causa la enfermedad: una **bacteria** o un **virus**.', { dib: microbios, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 218 }, [
            ['Los microbios no son todos iguales: hay dos grupos que debes distinguir.', {}],
            ['Una bacteria es una célula completa: come, crece y se divide sola.', { a: 1 }],
            ['Los estafilococos son bacterias redondas, en racimo: infectan heridas de la piel.', { b: 1 }],
            ['El bacilo de Koch es una bacteria alargada: causa la tuberculosis.', { c: 1 }],
            ['Un virus no es una célula: es un paquete diminuto con instrucciones.', { d: 1 }],
            ['Es mucho más pequeño: no se ve con el microscopio de un colegio.', { g: 1 }],
            ['Solo se copia dentro de tus células. La gripa y el sarampión son de virus.', { e: 1 }],
          ], 'Bacteria: célula que vive sola (estafilococo, bacilo de Koch). Virus: se copia dentro de células (gripa, sarampión).'),
          xpHaz('hoja', 'Toca las **dos** enfermedades causadas por **bacterias**.', { modo: 'toca', meta: [0, 2], paras: [['Cólera: una célula que se divide sola en el agua sucia'], ['Dengue: algo que solo se copia dentro de tus células'], ['Salmonela: una célula alargada que crece en comida mal guardada'], ['Rabia: un paquete de instrucciones que entra en las neuronas']], pista: 'Pregunta en cada una: ¿se multiplica sola o necesita meterse en una célula?' }, 'Lo que se divide solo es una célula: una bacteria. Lo que necesita tus células es un virus.')]],
        'Prevenir y curar': [['Paso a paso: por qué aparece la resistencia',
          simMira('cts-resiste', '**Resistencia**: cuando un antibiótico deja de matar a una bacteria. No aparece por arte de magia: mira cómo.', { n: 0 }, [
            ['Un antibiótico es un remedio que mata bacterias o les impide dividirse.', {}],
            ['Entre millones de bacterias, unas pocas nacen distintas: aguantan el remedio.', {}],
            ['Primer uso: mueren casi todas las sensibles. Las resistentes quedan.', { n: 1 }],
            ['Con el campo libre, las que quedaron se multiplican. Ya son muchas más.', { n: 2 }],
            ['Otro uso, y otro más: al final casi todas resisten.', { n: 3 }],
            ['El antibiótico no las creó: solo dejó vivas a las que ya resistían.', {}],
            ['Es la selección que viste en evolución: el ambiente escoge quién queda.', {}],
          ], 'El antibiótico no crea la resistencia: mata a las sensibles y deja crecer a las que ya resistían.'),
          simHaz('cts-resiste', 'Usa el antibiótico **una y otra vez** hasta que **90 o más** de cada 100 bacterias sean resistentes.',
            { v: { n: 0 }, mueve: ['n'], hasta: c => c.k >= 90, sol: { n: 3 },
              predice: { q: 'Tras varios usos casi todas resisten. ¿Por qué?', ops: ['El antibiótico las volvió resistentes', 'Ya había resistentes y quedaron ellas', 'Aprendieron a esquivarlo'], bien: 1,
                porque: 'El antibiótico no crea la resistencia: mata a las sensibles y deja a las resistentes.' } },
            'Usarlo sin necesidad, o contra un virus, solo sirve para seleccionar bacterias resistentes.')]],
        'Comparar riesgos': [['Paso a paso: riesgo por cada cien',
          xpMira('dibujo', 'Un **riesgo** se escribe en «casos por cada cien». Así se comparan grupos de **tamaños distintos**.', { dib: porCien, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
            ['Riesgo es qué tan probable es que algo malo pase. Se mide con una división.', {}],
            ['Con toldillo, 6 de 200 personas enfermaron de dengue. Parecen pocos.', { a: 1 }],
            ['Casos entre personas, por cien: son 3 enfermos por cada 100.', { b: 1 }, '$6 \\div 200 \\times 100 = 3$'],
            ['Sin toldillo fueron 9 de 50: casi los mismos enfermos en un grupo pequeño.', { c: 1 }],
            ['Su riesgo es 18 por cada 100. Ahora sí se pueden comparar.', { d: 1 }, '$9 \\div 50 \\times 100 = 18$'],
            ['Para decir cuántas veces mayor, divide un riesgo entre el otro: 6 veces.', { e: 1 }, '$18 \\div 3 = 6$'],
            ['Y «en mil» es diez veces el «por cien»: 30 de cada 1 000 con toldillo.', { g: 1 }],
          ], 'Riesgo: casos ÷ personas del grupo × 100. Para comparar, divide un riesgo entre el otro.'),
          simHaz('cts-riesgo', 'En A se enfermaron **12 de 50**. B tiene 300 personas: mueve sus **casos** hasta que su riesgo sea **4 veces menor** que el de A.',
            { v: { n1: 50, c1: 12, n2: 300, c2: 36 }, mueve: ['c2'], hasta: (c, v) => v.c2 > 0 && v.c1 * v.n2 === 4 * v.c2 * v.n1, sol: { c2: 18 } },
            'A: 24 por cada 100. B: 18 de 300 son 6 por cada 100, la cuarta parte, aunque tenga más casos.')]],
        'Más difícil: la protección de grupo': [
          ['Paso a paso: cuánta gente hay que vacunar',
            simMira('cts-cobertura', 'No hay un número mágico de vacunados: depende de **a cuántos contagia** cada enfermo.', { p: 0, R: 4 }, [
              ['Inmunidad de grupo: tantos protegidos que el microbio no logra pasar.', {}],
              ['Aquí cada enfermo contagia a 4. Sin vacunas, casi todos caen.', {}],
              ['Con la mitad vacunada, de esos 4 solo 2 se enferman. Todavía crece.', { p: 50 }],
              ['Con 80 de cada 100, cada enfermo contagia a menos de uno: se apaga.', { p: 80 }],
              ['El sarampión es otra cosa: un enfermo contagia a unas 15 personas.', { R: 15 }],
              ['Con el mismo 80 % vacunado, el sarampión sigue pasando.', {}],
              ['Por eso pide cerca de 95 de cada 100. El umbral depende del microbio.', { p: 95 }],
            ], 'Más contagioso, más vacunados hacen falta: con 4 contagios basta el 75 %; el sarampión pide cerca del 95 %.'),
            simHaz('cts-cobertura', 'En este microbio cada enfermo contagia a **5**. Sube los **vacunados** hasta que el brote **se apague**.',
              { v: { p: 20, R: 5 }, mueve: ['p'], hasta: c => c.apaga, sol: { p: 80 },
                predice: { q: 'Para que el brote se apague, ¿hay que vacunar a todos?', ops: ['Sí: al 100 %', 'No: basta pasar un umbral', 'Con la mitad siempre alcanza'], bien: 1,
                  porque: 'Con 80 de cada 100 vacunados, cada enfermo contagia a 1 o menos y el brote no crece.' } },
              'De 5 contagios posibles, con 80 % vacunado solo queda 1: el brote ya no crece.')],
          ['Paso a paso: probar un remedio con placebo',
            xpMira('dibujo', 'Un **placebo** es una pastilla **sin medicina** que se ve igual a la de verdad. Sirve para comparar.', { dib: ensayo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Para saber si un remedio sirve hay que comparar: no basta ver gente que mejora.', { a: 1 }],
              ['A un grupo se le da el remedio de verdad.', { b: 1 }],
              ['Al otro, un placebo: una pastilla igual por fuera, pero sin medicina.', { c: 1 }],
              ['Muchos mejoran solos, o por confiar en la pastilla. El placebo lo deja ver.', {}],
              ['Se cuenta cuántos mejoran en cada grupo, por cada cien.', { d: 1 }],
              ['La resta es lo que de verdad aporta el remedio: 30 puntos.', { e: 1 }, '$70 - 40 = 30$'],
            ], 'Placebo: pastilla sin medicina para el grupo de comparación. El efecto del remedio es la diferencia.'),
            xpHaz('hoja', 'De 400 con una crema sanaron 300; de 400 con crema placebo, 220. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Con la crema sanó el 75 %'], ['El placebo no sanó a nadie'], ['La crema aporta 20 puntos sobre el placebo'], ['Como 220 sanaron sin medicina, la crema no sirve']], pista: 'Divide cada cantidad entre su grupo y después resta los dos porcentajes.' }, '$300 \\div 400 = 75\\%$ y $220 \\div 400 = 55\\%$: la crema aporta 20 puntos.')],
          ['Errores comunes con microbios y vacunas',
            xpMira('dibujo', 'Antes del final, **tres errores** que se repiten con los microbios, los remedios y las vacunas.', { dib: erroresSalud, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Error 1: tomar antibiótico para una gripa. La gripa es de virus.', { a: 1 }],
              ['El virus ni se entera, y de paso se seleccionan bacterias resistentes.', { b: 1 }],
              ['Error 2: dejar el antibiótico apenas te sientes mejor.', { c: 1 }],
              ['Quedan vivas las más difíciles de matar. Se toma completo, como lo recetan.', { d: 1 }],
              ['Error 3: «hubo más enfermos vacunados, luego la vacuna falla».', { e: 1 }],
              ['Eran 12 de 600 frente a 8 de 40: dos por cada cien contra veinte.', { g: 1 }],
              ['Y una vacuna previene: no cura a quien ya está enfermo.', {}],
            ], 'Antibiótico: solo bacterias y completo. Vacuna: previene. Y los enfermos se comparan por cada cien.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un antibiótico no acorta un resfriado, que es causado por virus'], ['Si la fiebre baja al segundo día, ya se puede botar el antibiótico'], ['Enfermaron 5 de 500 vacunados y 5 de 50 sin vacuna: la vacuna protegió'], ['Vacunarse hoy cura el sarampión que ya se tiene']], pista: 'Revisa contra qué microbio actúa cada cosa y compara los enfermos con el tamaño de su grupo.' }, 'Contra virus no hay antibiótico que valga, y 1 de cada 100 es mucho menos que 10 de cada 100.')],
        ],
      },
      practica: {
        'Prevenir y curar': ['cts-botiquin'],
        'Paso a paso: por qué aparece la resistencia': ['cts-quedan-resistentes'],
        'Paso a paso: riesgo por cada cien': ['cts-riesgo-mas-casos'],
        'Ver por dentro': ['cts-ver-por-dentro'],
        'Paso a paso: cuánta gente hay que vacunar': ['cts-dos-pueblos'],
        'Paso a paso: probar un remedio con placebo': ['completa-solucion'],
        'Errores comunes con microbios y vacunas': ['caza-error'],
      },
      cierre: 'Antibiótico: solo bacterias; la vacuna previene y su umbral depende del microbio; los riesgos se comparan por cada cien.',
    });
  }

  // ================================================================================================ 2 · recursos y ambiente
  {
    // Lo que vuelve pronto y lo que tardó millones de años.
    const reponer = (v, K) => {
      let h = K.r(8, 8, 158, 26, 'fc d', 8) + K.r(174, 8, 158, 26, 'fc d', 8) + K.f(v.a, K.r(8, 8, 158, 26, 'fo', 8)) + K.f(v.c, K.r(174, 8, 158, 26, 'ff', 8));
      h += K.t(87, 26, 'renovable', 's') + K.t(253, 26, 'no renovable', 's');
      h += K.f(v.a, sol(K, 36, 72, 10) + K.t(36, 108, 'sol', 's'));
      let aire = '';
      [0, 11, 22].forEach(d => { aire += K.pl([[70, 62 + d], [80, 57 + d], [92, 62 + d], [104, 57 + d]], 'la'); });
      h += K.f(v.b, aire + K.t(87, 108, 'viento', 's') + K.pl([[124, 62], [131, 56], [138, 62], [145, 56], [152, 62]], 'la gr') + K.pl([[124, 78], [131, 72], [138, 78], [145, 72], [152, 78]], 'la gr') + K.t(138, 108, 'río', 's') + K.t(87, 130, 'vuelven cada día', 's to') + K.t(87, 146, 'o con cada lluvia', 's to'));
      h += K.f(v.c, K.r(182, 50, 142, 50, 'fz', 6) + K.c(206, 76, 9, 'fk') + K.p([[253, 64], [262, 82], [253, 88], [244, 82]], 'fk') + K.c(300, 76, 9, 'fc') + K.t(206, 118, 'carbón', 's') + K.t(253, 118, 'petróleo', 's') + K.t(300, 118, 'gas', 's') + K.t(253, 138, 'millones de años', 's tf'));
      h += K.f(v.d, K.t(253, 162, 'diésel y gasolina:', 's') + K.t(253, 178, 'salen del petróleo', 's'));
      return h + K.f(v.e, arbol(K, 28, 170) + K.t(100, 170, 'un bosque: solo si', 's') + K.t(100, 186, 'no se tala de más', 's tg'));
    };
    // Potencia, kilovatio y bloques de 1 kWh.
    const kwh = (v, K) => {
      let h = K.f(v.a, K.c(48, 30, 11, 'fG') + K.r(43, 40, 10, 7, 'fz', 2) + K.t(48, 68, 'bombillo: 10 W', 's') + K.p([[124, 44], [168, 44], [162, 26], [136, 26]], 'ff') + K.r(138, 18, 20, 6, 'fz', 3) + K.t(146, 68, 'plancha: 1 000 W', 's'));
      h += K.f(v.b, K.t(266, 32, '1 000 W = 1 kW', 's tg') + K.t(266, 50, 'kilo: mil', 's tm'));
      h += K.f(v.c, K.r(20, 90, 48, 34, 'fa', 5) + K.t(44, 111, '1 kWh', 's') + K.t(200, 111, '1 kW encendido 1 hora', 's'));
      h += K.f(v.d, K.r(20, 134, 48, 34, 'ff', 5) + K.r(72, 134, 48, 34, 'ff', 5) + K.t(230, 155, 'plancha, 2 h: 2 kWh', 's'));
      return h + K.f(v.e, K.r(20, 178, 48, 34, 'fg', 5) + K.t(210, 199, 'bombillo, 100 h: 1 kWh', 's'));
    };
    // CO₂, kilogramos y toneladas.
    const toneladas = (v, K) => {
      let h = K.f(v.a, K.c(40, 34, 10, 'ff') + K.c(60, 34, 10, 'fz') + K.c(80, 34, 10, 'ff') + K.t(60, 64, 'CO₂', 'ta') + K.t(220, 30, 'dióxido de carbono', 's') + K.t(220, 48, 'gas que sale al quemar', 's tm'));
      h += K.f(v.b, K.r(30, 82, 22, 26, 'fg', 4) + K.t(41, 124, '1 kg', 's'));
      h += K.f(v.c, K.ar(60, 95, 94, 95, 'lm') + K.r(102, 76, 56, 38, 'fa', 6) + K.t(130, 100, '1 t', '') + K.t(248, 90, '1 tonelada = 1 000 kg', 's tg') + K.t(248, 108, 'como un carro pequeño', 's tm'));
      h += K.f(v.d, K.t(170, 148, 'bus: 1 kg por km × 4 500 km = 4 500 kg', 's'));
      h += K.f(v.e, K.r(90, 158, 160, 26, 'fo', 8) + K.t(170, 176, '4 500 ÷ 1 000 = 4.5 t', 's'));
      return h + K.f(v.g, arbol(K, 26, 198) + K.t(184, 206, '300 kg ÷ 25 kg por árbol = 12 árboles', 's tm'));
    };
    // Una gráfica de barras con líneas de 40 en 40.
    const Y = x => 170 - x * 0.875;
    const escala = (v, K) => {
      let h = '';
      [0, 40, 80, 120, 160].forEach(x => { h += K.f(v.a, K.l(60, Y(x), 304, Y(x), x ? 'ls' : 'lm') + K.t(52, Y(x) + 4, x, 's tm', 'end')); });
      h += K.f(v.a, K.t(14, 20, 'kg', 's tm', 'start'));
      [[90, 120, 'enero', 'c'], [160, 100, 'febrero', 'd'], [230, 60, 'marzo', 'e']].forEach(([x, val, mes, k]) => {
        h += K.f(v.a, K.r(x, Y(val), 44, val * 0.875, 'fa', 3) + K.t(x + 22, 188, mes, 's'));
        h += K.f(v[k], K.r(x, Y(val), 44, val * 0.875, 'fg', 3) + K.t(x + 22, Y(val) - 6, val, 's tg'));
      });
      h += K.f(v.b, K.l(310, Y(0), 310, Y(40), 'lg gr') + K.t(190, 16, 'cada línea vale 40', 's tg'));
      return h + K.f(v.g, K.t(170, 210, 'de enero a marzo bajó 120 − 60 = 60', 's to'));
    };
    // Tres canecas y lo que sale de la orgánica.
    const residuos = (v, K) => {
      const caneca = (cx, tono) => K.r(cx - 34, 50, 68, 56, tono, 8) + K.r(cx - 38, 42, 76, 8, 'fz', 3);
      let h = K.f(v.a, K.t(170, 16, '¿todo es «basura»?', 's tm'));
      h += K.f(v.b, K.t(60, 34, 'orgánico', 's') + caneca(60, 'fo') + K.c(46, 82, 6, 'fG') + K.c(62, 90, 6, 'fG') + K.c(76, 80, 6, 'fG') + K.t(60, 122, 'cáscaras, sobras', 's'));
      h += K.f(v.c, K.ar(60, 128, 60, 146, 'lo') + K.p([[24, 184], [96, 184], [60, 154]], 'fz') + K.l(60, 154, 60, 144, 'lo') + K.c(65, 142, 4, 'fo') + K.t(60, 200, 'compost: abono', 's to'));
      h += K.f(v.d, K.t(170, 34, 'reciclable', 's') + caneca(170, 'fa') + K.r(154, 64, 9, 28, 'fc', 3) + K.r(170, 72, 13, 20, 'fc', 2) + K.r(188, 76, 10, 16, 'fc', 1) + K.t(170, 122, 'vidrio, papel,', 's') + K.t(170, 138, 'latas, plástico', 's'));
      h += K.f(v.e, K.t(280, 34, 'especial', 's') + caneca(280, 'ff') + K.r(270, 68, 20, 30, 'fz', 3) + K.r(276, 64, 8, 4, 'fz', 1) + K.t(280, 122, 'pilas, remedios', 's') + K.t(280, 138, 'punto especial', 's tf'));
      return h + K.f(v.g, K.r(118, 158, 214, 42, 'fc', 8) + K.t(225, 176, 'reducir › reutilizar › reciclar', 's') + K.t(225, 192, 'en ese orden', 's tg'));
    };
    // La balanza de un bus eléctrico.
    const balanza = (v, K) => {
      const g = (v.b + v.c - v.d - v.e) * 5;
      let h = K.f(v.a, K.r(110, 6, 120, 24, 'fa', 8) + K.t(170, 23, 'bus eléctrico', 's'));
      h += K.l(70, 70 + g, 270, 70 - g, 'gr') + K.p([[158, 100], [182, 100], [170, 72]], 'fz') + K.t(70, 56 + g, 'beneficios', 's to') + K.t(270, 56 - g, 'costos', 's tf');
      h += K.f(v.b, K.r(8, 108, 152, 26, 'fo', 8) + K.t(84, 126, 'sin humo en la calle', 's'));
      h += K.f(v.c, K.r(8, 138, 152, 26, 'fo', 8) + K.t(84, 156, 'menos ruido', 's'));
      h += K.f(v.d, K.r(180, 108, 152, 26, 'ff', 8) + K.t(256, 126, 'cuesta más', 's'));
      h += K.f(v.e, K.r(180, 138, 152, 26, 'ff', 8) + K.t(256, 156, 'batería con minerales', 's'));
      return h + K.f(v.g, K.r(60, 172, 220, 28, 'fg', 8) + K.t(170, 191, 'corrección: reciclar baterías', 's'));
    };
    // Tres confusiones y lo que pasa de verdad.
    const erroresAmb = (v, K) => {
      let h = K.l(8, 74, 332, 74, 'ls') + K.l(8, 144, 332, 144, 'ls');
      h += K.f(v.a, K.t(14, 22, '«el efecto invernadero es malo»', 's tf', 'start'));
      h += K.f(v.b, K.c(30, 50, 14, 'fa') + K.t(50, 54, 'sin gases: −18 °C', 's', 'start') + K.c(200, 50, 14, 'fo') + K.t(220, 54, 'con gases: 15 °C', 's', 'start'));
      h += K.f(v.c, K.t(14, 94, '«el hueco de ozono calienta»', 's tf', 'start'));
      h += K.f(v.d, K.r(20, 112, 100, 8, 'fa', 4) + K.ar(46, 100, 54, 110, 'lg') + K.ar(84, 100, 92, 110, 'lg') + K.t(72, 136, 'filtra el ultravioleta', 's') + K.t(245, 116, 'es otro problema:', 's') + K.t(245, 132, 'no atrapa el calor', 's to'));
      h += K.f(v.e, K.t(14, 164, '«kW y kWh son lo mismo»', 's tf', 'start'));
      return h + K.f(v.g, K.r(20, 174, 140, 30, 'fg', 8) + K.t(90, 193, 'kW: qué tan rápido', 's') + K.r(180, 174, 140, 30, 'fo', 8) + K.t(250, 193, 'kWh: cuánto gastó', 's'));
    };
    // «Tu turno»: un bosque dentro de 10 años, según cuánto se tala.
    const bosque = (v, K) => {
      const n = Math.max(0, 500 + 10 * (40 - R(v.t)));
      let h = K.t(170, 22, `en 10 años: ${n} árboles`, n === 500 ? 'to' : n < 500 ? 'tf' : 'tg') + K.t(170, 42, `cada año crecen 40 y se talan ${R(v.t)}`, 's tm');
      for (let i = 0; i < R(n / 50); i++) h += arbol(K, 26 + (i % 9) * 36, 72 + Math.floor(i / 9) * 40);
      return h;
    };
    // «Tu turno»: bloques de una tonelada.
    const bloques = (v, K) => {
      let h = K.t(170, 28, `${simV(v.t)} t = ${simMil(v.t * 1000)} kg`, 'b tg') + K.t(170, 122, 'cada bloque: 1 tonelada', 's tm');
      for (let i = 0; i < 10; i++) h += K.r(16 + i * 31, 52, 27, 44, 'fc d', 4) + (v.t >= i + 1 ? K.r(16 + i * 31, 52, 27, 44, 'fa', 4) : v.t > i ? K.r(16 + i * 31, 74, 27, 22, 'fa', 4) : '');
      return h;
    };
    // «Tu turno»: una barra en una escala de 50 en 50.
    const barra175 = (v, K) => {
      const y = x => 130 - x * 0.44;
      let h = '';
      for (let x = 0; x <= 250; x += 50) h += K.l(70, y(x), 290, y(x), x ? 'ls' : 'lm') + K.t(62, y(x) + 4, x, 's tm', 'end');
      return h + K.r(150, y(v.h), 60, v.h * 0.44, 'fa', 3);
    };

    xpDetalla('icf-cn-cts-2', {
      previo: {
        'Efecto invernadero': [['Paso a paso: kilogramos, toneladas y CO₂',
          xpMira('dibujo', 'El **CO₂** se cuenta en kilogramos y, cuando es mucho, en **toneladas**. Una tonelada son **1 000 kg**.', { dib: toneladas, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 216 }, [
            ['Al quemar leña, gasolina o carbón sale un gas: dióxido de carbono, CO₂.', { a: 1 }],
            ['No se ve, pero tiene masa. Se mide en kilogramos, kg.', { b: 1 }],
            ['Mil kilogramos son una tonelada: más o menos la masa de un carro pequeño.', { c: 1 }],
            ['Un bus suelta cerca de 1 kg por kilómetro. En 4 500 km son 4 500 kg.', { d: 1 }, '$1 \\times 4\\,500 = 4\\,500$'],
            ['Para pasar a toneladas, divide entre mil: 4.5 toneladas.', { e: 1 }, '$4\\,500 \\div 1\\,000 = 4.5$'],
            ['Compensar es absorber lo mismo que se suelta. Los árboles toman CO₂ del aire.', {}],
            ['Si un árbol absorbe 25 kg al año, 300 kg piden 12 árboles.', { g: 1 }, '$300 \\div 25 = 12$'],
          ], 'CO₂: gas que sale al quemar. 1 tonelada = 1 000 kg: de kilogramos a toneladas se divide entre mil.'),
          xpHaz('dibujo', 'El horno de una panadería suelta **7 500 kg** de CO₂ al año. Llena los bloques hasta marcar esas **toneladas**.', { dib: bloques, v: { t: 2 }, metas: { t: 7.5 }, alto: 190,
            manijas: [{ k: 't', min: 0, max: 10, paso: 0.5, et: 'toneladas' }], pista: 'Cada bloque completo vale mil kilogramos; medio bloque, quinientos.' }, '$7\\,500 \\div 1\\,000 = 7.5$ toneladas: siete bloques y medio.')]],
      },
      luego: {
        'Desde cero: de dónde sale la energía': [['Paso a paso: renovable o no renovable',
          xpMira('dibujo', 'Un recurso es **renovable** si se repone pronto y **no renovable** si tardó millones de años en formarse.', { dib: reponer, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['La pregunta que decide es una sola: ¿cuánto tarda en volver a formarse?', {}],
            ['El sol sale cada día. No se gasta por usarlo: es renovable.', { a: 1 }],
            ['El viento y el agua del río vuelven con el clima y la lluvia.', { b: 1 }],
            ['Carbón, petróleo y gas se formaron bajo tierra durante millones de años.', { c: 1 }],
            ['Lo que se quema hoy no vuelve en tu vida: son no renovables.', {}],
            ['El diésel y la gasolina se sacan del petróleo: tampoco son renovables.', { d: 1 }],
            ['Ojo: un bosque es renovable solo si se tala más despacio de lo que crece.', { e: 1 }],
          ], 'Renovable: vuelve en días o años (sol, viento, agua). No renovable: tardó millones de años (carbón, petróleo, gas).'),
          xpHaz('dibujo', 'Un bosque de 500 árboles **crece 40** al año. Mueve la **tala** hasta que, en 10 años, siga teniendo **500**.', { dib: bosque, v: { t: 90 }, metas: { t: 40 }, alto: 200,
            lee: v => `$500 + 10 \\cdot (40 - ${R(v.t)}) = ${500 + 10 * (40 - R(v.t))}$`,
            manijas: [{ k: 't', min: 0, max: 100, paso: 10, et: 'árboles talados al año' }], pista: 'El bosque queda igual si cada año sale lo mismo que entra.' }, 'Crecen 40 y se talan 40: queda igual. Renovable no es inagotable: depende del ritmo de uso.')]],
        'Energía': [['Paso a paso: qué es un kWh',
          xpMira('dibujo', 'La electricidad se cobra en **kWh**. Para entender esa unidad hacen falta dos ideas: **potencia** y **tiempo**.', { dib: kwh, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['La potencia dice qué tan rápido gasta energía un aparato. Se mide en vatios, W.', { a: 1 }],
            ['Un bombillo LED gasta 10 W; una plancha, 1 000 W: cien veces más rápido.', {}],
            ['Mil vatios son un kilovatio, kW. Kilo quiere decir mil.', { b: 1 }],
            ['Un kilovatio-hora, kWh, es la energía de 1 kW encendido durante 1 hora.', { c: 1 }],
            ['Consumo: potencia en kW por horas. La plancha, en 2 horas, gasta 2 kWh.', { d: 1 }, '$1 \\times 2 = 2$'],
            ['El bombillo de 10 W son 0.01 kW: necesita 100 horas para gastar 1 kWh.', { e: 1 }, '$0.01 \\times 100 = 1$'],
            ['El recibo de la luz cobra los kWh del mes, no los vatios.', {}],
          ], 'kW mide qué tan rápido gasta; kWh, cuánto gastó. Consumo en kWh = potencia en kW × horas.'),
          simHaz('cts-casa', 'El televisor es de 100 W, o sea 0.1 kW. Mueve sus **horas al día** hasta que gaste **12 kWh** en un mes de 30 días.',
            { v: { d: 0, t: 0, b: 0 }, mueve: ['t'], hasta: c => c.mes === 12, sol: { t: 4 } },
            '$0.1 \\times 4 = 0.4$ kWh al día; en 30 días, $0.4 \\times 30 = 12$ kWh.')]],
        'Efecto invernadero': [['Paso a paso: leer una gráfica de barras',
          xpMira('dibujo', 'Muchos datos del ambiente llegan en **gráficas de barras**. Se leen con la **escala**: cuánto vale cada línea.', { dib: escala, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 218 }, [
            ['Esta gráfica muestra la basura de un colegio. La altura de cada barra es su valor.', { a: 1 }],
            ['Antes de leer, mira cuánto vale cada línea: aquí sube de 40 en 40.', { b: 1 }],
            ['La barra de enero llega justo a una línea: vale 120.', { c: 1 }],
            ['La de febrero quedó a mitad de camino entre 80 y 120: vale 100.', { d: 1 }],
            ['La mitad de un tramo de 40 son 20. Por eso marzo, entre 40 y 80, vale 60.', { e: 1 }],
            ['Para saber cuánto bajó, resta el último valor al primero.', { g: 1 }, '$120 - 60 = 60$'],
          ], 'Primero la escala: cuánto vale cada línea. Una barra a mitad de tramo vale la mitad del salto.'),
          xpHaz('dibujo', 'En esta gráfica las líneas van de **50 en 50**. Sube la barra hasta que marque **175**.', { dib: barra175, v: { h: 50 }, metas: { h: 175 }, alto: 190,
            manijas: [{ k: 'h', min: 0, max: 250, paso: 25, et: 'altura de la barra' }], pista: 'Busca las dos líneas entre las que cae 175 y piensa si queda en la mitad.' }, 'Entre 150 y 200, justo en la mitad: $150 + 25 = 175$.')]],
        'Residuos': [['Paso a paso: residuos y compost',
          xpMira('dibujo', 'No todo lo que sobra es igual. Separarlo permite hacer **compost** con lo orgánico y reciclar lo demás.', { dib: residuos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
            ['Un residuo es lo que sobra después de usar algo. No todo va al mismo sitio.', { a: 1 }],
            ['Orgánico: lo que viene de seres vivos, como cáscaras y sobras de comida.', { b: 1 }],
            ['Bacterias y hongos lo descomponen. El resultado es compost: abono para la tierra.', { c: 1 }],
            ['Reciclable: vidrio, papel, latas y plástico limpio. Se vuelven materia prima.', { d: 1 }],
            ['Pilas y remedios vencidos van aparte: sus sustancias contaminan agua y suelo.', { e: 1 }],
            ['Antes de separar está lo mejor: no producir el residuo. Después, reutilizar.', { g: 1 }],
          ], 'Compost: abono que sale de descomponer lo orgánico. Lo reciclable, aparte; las pilas, a un punto especial.'),
          xpHaz('hoja', 'Pon al margen a dónde va cada residuo.', { modo: 'margen', rotulos: ['compost', 'reciclaje', 'punto especial'], meta: [1, 2, 0], paras: [['Un frasco de vidrio vacío y lavado'], ['Una batería de celular hinchada'], ['Las hojas secas que se barren del patio']], pista: 'Pregunta de qué está hecho: de un ser vivo, de un material que se funde o de sustancias peligrosas.' }, 'Las hojas se descomponen, el vidrio se funde y se reusa, y la batería tiene metales que contaminan.')]],
        'Más difícil: comparar fuentes en una tabla': [
          ['Paso a paso: la huella de una casa',
            simMira('cts-casa', 'La **huella de carbono** de una casa sale de dos cosas: cuántos **kWh** gasta y de **dónde** viene esa energía.', { d: 0, t: 0, b: 0 }, [
              ['Huella de carbono: el CO₂ que se suelta por lo que hacemos o consumimos.', {}],
              ['Cinco bombillos LED, 6 horas diarias: apenas 9 kWh al mes.', { b: 6 }],
              ['Un televisor de 100 W, 4 horas al día: 12 kWh al mes.', { t: 4 }],
              ['Una ducha eléctrica de 3 000 W, solo 20 minutos diarios: 30 kWh.', { d: 20 }],
              ['La huella depende de la fuente: con carbón, cerca de 1 kg de CO₂ por kWh.', {}],
              ['Con una represa, unas cincuenta veces menos por el mismo consumo.', {}],
              ['Dos caminos para bajarla: gastar menos kWh o cambiar de fuente.', {}],
            ], 'Huella = kWh gastados × CO₂ por cada kWh de la fuente. Baja gastando menos o con fuentes limpias.'),
            simHaz('cts-casa', 'Esta casa gasta 81 kWh al mes. Bájala a **51 kWh o menos** con el **cambio más pequeño** que puedas en sus hábitos.',
              { v: { d: 40, t: 4, b: 6 }, hasta: c => c.mes <= 51, sol: { d: 20 },
                predice: { q: '¿Cuál de los tres conviene usar menos para ahorrar más?', ops: ['Los bombillos LED', 'El televisor', 'La ducha eléctrica'], bien: 2,
                  porque: 'La ducha tiene 3 000 W: en minutos gasta más que el televisor o los bombillos en horas.' } },
              'Veinte minutos menos de ducha ahorran 30 kWh: más que apagar del todo el televisor y los bombillos.')],
          ['Paso a paso: costo y beneficio de una tecnología',
            xpMira('dibujo', 'Toda tecnología trae **beneficios** y **costos**. Decidir bien es ponerlos **todos** en la balanza.', { dib: balanza, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
              ['Ninguna tecnología es solo buena o solo mala. Se pone en una balanza.', { a: 1 }],
              ['Beneficio: lo que se gana. Un bus eléctrico no suelta humo en la calle.', { b: 1 }],
              ['Otro beneficio: hace menos ruido. La balanza se inclina a su favor.', { c: 1 }],
              ['Costo: lo que se paga, en plata o en ambiente. El bus cuesta más.', { d: 1 }],
              ['Y su batería exige minerales que hay que sacar de una mina.', { e: 1 }],
              ['Corrección: un cambio que reduce un costo, como reciclar las baterías.', { g: 1 }],
              ['Se decide midiendo las dos columnas, no mirando una sola.', {}],
            ], 'Beneficio: lo que mejora. Costo: lo que se paga. Corrección: el ajuste que reduce un costo.'),
            xpHaz('hoja', 'Una vereda instala riego por goteo. Pon al margen qué es cada dato.', { modo: 'margen', rotulos: ['beneficio', 'costo', 'corrección'], meta: [1, 2, 0], paras: [['Las mangueras costaron el ahorro de dos cosechas'], ['Los goteros se tapaban y pusieron un filtro que lo evita'], ['Ahora se gasta la mitad del agua que antes']], pista: 'Pregunta qué se ganó, qué se pagó y qué se arregló después.' }, 'Pagar las mangueras es el costo, el filtro corrige una falla y ahorrar agua es el beneficio.')],
          ['Errores comunes sobre energía y ambiente',
            xpMira('dibujo', 'Antes del final, **tres confusiones** frecuentes sobre el clima y la energía.', { dib: erroresAmb, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Error 1: creer que el efecto invernadero es puro daño.', { a: 1 }],
              ['Sin esos gases la Tierra estaría a unos 18 bajo cero. El problema es el exceso.', { b: 1 }],
              ['Error 2: culpar al hueco de la capa de ozono del calentamiento.', { c: 1 }],
              ['El ozono filtra los rayos ultravioleta del sol. Es otro problema, aparte.', { d: 1 }],
              ['Error 3: confundir kW con kWh al leer un recibo o un aparato.', { e: 1 }],
              ['kW dice qué tan rápido gasta; kWh, cuánta energía gastó en total.', { g: 1 }],
              ['Y renovable no es gratis: fabricar paneles y represas también cuesta.', {}],
            ], 'El invernadero es necesario y su exceso calienta; el ozono es otro tema; kW no es kWh.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sin gases de invernadero, la Tierra sería mucho más fría'], ['Tapar el hueco de ozono detendría el calentamiento global'], ['Un calentador de 2 kW encendido 3 horas gasta 6 kWh'], ['Una fuente renovable no deja ninguna huella']], pista: 'Piensa qué hace cada gas y multiplica la potencia por las horas.' }, 'Los gases retienen calor, y $2 \\times 3 = 6$ kWh. El ozono y la huella de fabricar son otra historia.')],
        ],
      },
      practica: {
        'Paso a paso: qué es un kWh': ['cts-bombillos-casa'],
        'Paso a paso: kilogramos, toneladas y CO₂': ['cts-co2-arboles'],
        'Efecto invernadero': ['cts-invernadero-capas'],
        'Paso a paso: residuos y compost': ['cts-tres-canecas'],
        'Paso a paso: costo y beneficio de una tecnología': ['cts-panel-se-paga', 'completa-solucion'],
        'Errores comunes sobre energía y ambiente': ['caza-error'],
      },
      cierre: 'Renovable si se repone pronto; kWh = kW × horas; 1 tonelada = 1 000 kg; y toda tecnología se pesa con beneficios y costos.',
    });
  }

  // ============================================================================================ 3 · decisiones con evidencia
  {
    // De la opinión a la evidencia más sólida, en escalera.
    const escalera = (v, K) => {
      let h = K.f(v.a, K.r(10, 8, 150, 36, 'fc', 10) + K.t(85, 23, '«el azul es más bonito»', 's') + K.t(85, 38, 'opinión: un gusto', 's tm'));
      h += K.f(v.b, K.r(180, 8, 150, 36, 'fa', 10) + K.t(255, 23, '«el té baja la fiebre»', 's') + K.t(255, 38, 'se puede medir', 's to'));
      h += K.l(10, 202, 330, 202, 'lm');
      h += K.f(v.c, K.r(14, 180, 77, 22, 'fc', 4) + K.t(52, 172, 'un testimonio', 's'));
      h += K.f(v.d, K.r(93, 164, 77, 38, 'fg', 4) + K.t(131, 140, 'cien', 's') + K.t(131, 156, 'testimonios', 's'));
      h += K.f(v.e, K.r(172, 116, 77, 86, 'fo', 4) + K.t(210, 92, 'experimento', 's') + K.t(210, 108, 'con control', 's'));
      return h + K.f(v.g, K.r(251, 84, 77, 118, 'fo', 4) + K.t(289, 60, 'muchos estudios', 's') + K.t(289, 76, 'que coinciden', 's'));
    };
    // Por qué mejora la gente: sola, por el placebo y por el remedio.
    const control = (v, K) => {
      let h = K.l(40, 180, 300, 180, 'lm') + K.t(95, 198, 'grupo control', 's') + K.t(235, 198, 'con remedio', 's');
      h += K.f(v.a, K.r(60, 132, 70, 48, 'fz', 3) + K.r(200, 132, 70, 48, 'fz', 3) + K.t(165, 160, 'solos', 's tm'));
      h += K.f(v.b, K.r(60, 108, 70, 24, 'fg', 3) + K.r(200, 108, 70, 24, 'fg', 3) + K.t(165, 124, 'placebo', 's tg'));
      h += K.f(v.c, K.r(200, 68, 70, 40, 'fo', 3) + K.t(304, 92, 'remedio', 's to'));
      h += K.f(v.d, K.t(95, 100, '45', 'b') + K.t(235, 60, '70', 'b'));
      return h + K.f(v.e, K.r(96, 12, 148, 26, 'fo', 8) + K.t(170, 30, '70 − 45 = 25 puntos', 's'));
    };
    // Una persona de diferencia en grupos de 20, y cien en grupos de 2 000.
    const azar = (v, K) => {
      const tira = (y, n, tono) => { let s = ''; for (let i = 0; i < 20; i++) s += K.c(20 + i * 12, y, 5, i < n ? tono : 'fc'); return s; };
      let h = K.f(v.a, tira(22, 11, 'fo') + tira(42, 10, 'fg') + K.t(296, 26, '11 de 20', 's') + K.t(296, 46, '10 de 20', 's'));
      h += K.f(v.b, K.t(170, 72, '55 y 50 por cien: 5 puntos, 1 persona', 's tg'));
      let monedas = '';
      for (let i = 0; i < 10; i++) monedas += K.c(62 + i * 24, 98, 8, [0, 1, 3, 4, 6, 9].includes(i) ? 'fG' : 'fc');
      h += K.f(v.c, monedas + K.t(170, 126, '10 monedas: 6 caras, sin truco', 's tm'));
      h += K.f(v.d, K.r(20, 142, 220, 12, 'fo', 4) + K.t(248, 153, '1 100 de 2 000', 's', 'start') + K.r(20, 160, 200, 12, 'fg', 4) + K.t(248, 171, '1 000 de 2 000', 's', 'start'));
      return h + K.f(v.e, K.r(40, 182, 260, 26, 'fo', 8) + K.t(170, 200, 'los mismos 5 puntos: 100 personas', 's'));
    };
    // Pie grande y buena lectura: la edad está detrás de las dos.
    const correla = (v, K) => {
      let h = '';
      [[30, 20, 16], [74, 34, 32], [118, 48, 50]].forEach(([x, pie, lee]) => { h += K.f(v.a, K.r(x, 110 - pie, 14, pie, 'fa', 2) + K.r(x + 16, 110 - lee, 14, lee, 'fg', 2)); });
      h += K.f(v.a, K.l(20, 110, 160, 110, 'lm') + K.r(30, 10, 8, 8, 'fa', 2) + K.t(42, 18, 'pie', 's', 'start') + K.r(84, 10, 8, 8, 'fg', 2) + K.t(96, 18, 'lectura', 's', 'start') + K.t(89, 128, 'tres niños', 's tm'));
      h += K.f(v.b, K.t(89, 152, 'suben juntos:', 's') + K.t(89, 172, 'correlación', 'ta'));
      h += K.f(v.a, K.r(176, 84, 66, 26, 'fa', 8) + K.t(209, 102, 'pie grande', 's') + K.r(270, 84, 66, 26, 'fg', 8) + K.t(303, 102, 'lee mejor', 's'));
      h += K.f(v.c, K.ar(244, 97, 267, 97, 'lf') + K.t(256, 88, '?', 'tf'));
      h += K.f(v.d, K.r(226, 22, 60, 26, 'fo', 8) + K.t(256, 40, 'edad', 's') + K.ar(240, 50, 214, 82, 'lo') + K.ar(272, 50, 298, 82, 'lo'));
      h += K.f(v.e, K.t(256, 132, 'o pura casualidad', 's tm'));
      return h + K.f(v.g, K.r(176, 146, 160, 46, 'fc', 8) + K.t(256, 165, 'para probar causa:', 's') + K.t(256, 182, 'experimento con control', 's to'));
    };
    // Dos estudios: uno lo pagó quien vende.
    const interes = (v, K) => {
      const hoja = (x, tono) => K.r(x, 12, 120, 72, 'fc', 8) + K.l(x + 16, 46, x + 104, 46, 'ls') + K.l(x + 16, 72, x + 104, 72, 'ls') + K.c(x + 60, 59, 9, tono);
      let h = K.f(v.a, hoja(20, 'fG') + K.t(80, 34, 'estudio A', 's') + K.t(80, 63, '$', 's') + K.t(80, 100, 'lo pagó quien vende', 's tf'));
      h += K.f(v.b, K.r(70, 110, 200, 24, 'ff', 8) + K.t(170, 127, 'conflicto de interés', 's'));
      h += K.f(v.c, hoja(200, 'fo') + K.t(260, 34, 'estudio B', 's') + K.t(260, 100, 'lo pagó una universidad', 's to'));
      h += K.f(v.d, K.c(84, 150, 4, 'fo') + K.t(96, 154, '¿cuántos casos?', 's', 'start'));
      h += K.f(v.e, K.c(84, 170, 4, 'fo') + K.t(96, 174, '¿cómo se escogieron?', 's', 'start'));
      return h + K.f(v.g, K.c(84, 190, 4, 'fo') + K.t(96, 194, '¿se repitió? ¿quién pagó?', 's', 'start'));
    };
    // Tres trampas al leer datos.
    const erroresEv = (v, K) => {
      let h = K.l(8, 66, 332, 66, 'ls') + K.l(8, 140, 332, 140, 'ls');
      h += K.f(v.a, K.t(14, 22, '«a mi tío le funcionó»', 's tf', 'start'));
      let gente = '';
      for (let i = 0; i < 16; i++) gente += K.c(22 + i * 14, 44, 5, i ? 'fc' : 'fo');
      h += K.f(v.b, gente + K.t(290, 48, '¿y los demás?', 's'));
      h += K.f(v.c, K.t(14, 86, '«9 de cada 10 clientes felices»', 's tf', 'start'));
      let fieles = '', idos = '';
      for (let i = 0; i < 10; i++) fieles += K.c(22 + i * 14, 106, 5, i < 9 ? 'fo' : 'fc');
      for (let i = 0; i < 11; i++) idos += K.c(190 + i * 13, 106, 5, 'fn d');
      h += K.f(v.d, fieles + idos + K.t(86, 130, 'los que siguen comprando', 's') + K.t(255, 130, 'los que se fueron', 's tm'));
      h += K.f(v.e, K.t(14, 160, '«está probado: salió un estudio»', 's tf', 'start'));
      let muro = '';
      for (let i = 0; i < 8; i++) muro += K.r(200 + (i % 4) * 30, 170 + Math.floor(i / 4) * 16, 28, 14, 'fo', 2);
      return h + K.f(v.g, K.r(20, 174, 40, 20, 'fg', 3) + K.t(100, 188, 'uno solo', 's') + muro + K.t(259, 216, 'muchos que coinciden', 's to'));
    };
    // «Tu turno»: la barra del grupo control.
    const barrasControl = (v, K) => {
      const c = R(v.c);
      let h = K.l(20, 120, 210, 120, 'lm') + K.r(40, 120 - c, 60, c, 'fg', 3) + K.r(130, 56, 60, 64, 'fo', 3) + K.t(70, 136, 'control', 's') + K.t(160, 136, 'con jarabe', 's');
      h += K.t(70, Math.max(14, 114 - c), c, 's tg') + K.t(160, 50, '64', 's to');
      return h + K.t(272, 62, `64 − ${c}`, 'b') + K.t(272, 86, `= ${64 - c} puntos`, 's tg');
    };

    xpDetalla('icf-cn-cts-3', {
      luego: {
        'Desde cero: qué es una evidencia': [['Paso a paso: opinión o afirmación que se puede medir',
          xpMira('dibujo', 'Primero separa **opinión** de **afirmación que se puede medir**. Después pregunta qué tan fuerte es la prueba.', { dib: escalera, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
            ['Una opinión dice un gusto o un valor: no hay con qué medirla.', { a: 1 }],
            ['Una afirmación sobre el mundo sí se puede poner a prueba midiendo.', { b: 1 }],
            ['Pero no toda prueba pesa igual. Mira la escalera, de menos a más.', {}],
            ['Un testimonio: le pasó a una persona. Pudo ser casualidad.', { c: 1 }],
            ['Cien testimonios siguen sin compararse con nadie: suben poco.', { d: 1 }],
            ['Un experimento con grupo de comparación sube mucho: descarta la casualidad.', { e: 1 }],
            ['Lo más sólido: muchos estudios distintos que llegan a lo mismo.', { g: 1 }],
          ], 'Opinión: gusto. Afirmación: se puede medir. Es más sólida si compara grupos y si muchos estudios coinciden.'),
          xpHaz('hoja', 'Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['opinión', 'afirmación sin prueba', 'afirmación con evidencia'], meta: [1, 0, 2], paras: [['«Este jabón mata microbios», dice la etiqueta, sin mostrar datos'], ['«El olor a lavanda es el más agradable»'], ['«En 200 manos lavadas hubo menos bacterias que en 200 sin lavar»']], pista: 'Pregunta si se puede medir y, si se puede, si alguien mostró la medición.' }, 'El gusto no se mide; la etiqueta afirma sin datos; el conteo en dos grupos sí es evidencia.')]],
        'Testimonio y prueba': [['Paso a paso: placebo y grupo control',
          xpMira('dibujo', 'El **grupo control** recibe un **placebo**: una pastilla sin medicina. Sin él no se sabe cuánto hace el remedio.', { dib: control, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Sin tomar nada, parte de la gente mejora sola: el cuerpo se defiende.', { a: 1 }],
            ['Otros mejoran por esperar mejorar. Eso es el efecto placebo.', { b: 1 }],
            ['Y solo una parte mejora por lo que el remedio hace de verdad.', { c: 1 }],
            ['Grupo control: el que recibe el placebo. Muestra cuántos mejoran sin remedio.', { d: 1 }],
            ['La diferencia entre los dos grupos es el efecto real: 25 puntos.', { e: 1 }, '$70 - 45 = 25$'],
            ['Sin grupo control verías 70 de 100 y creerías que todo es por el remedio.', {}],
          ], 'Grupo control: recibe placebo y sirve de comparación. Efecto real = grupo con remedio − grupo control.'),
          xpHaz('dibujo', 'Con un jarabe mejoran **64 de cada 100**. Mueve la barra del **grupo control** hasta que el efecto real del jarabe sea de **12 puntos**.', { dib: barrasControl, v: { c: 20 }, metas: { c: 52 }, alto: 200,
            manijas: [{ k: 'c', min: 0, max: 100, paso: 4, et: 'mejoran con placebo (de cada 100)' }], pista: 'El efecto real es la resta entre los dos grupos: busca qué número, restado de 64, deja 12.' }, '$64 - 52 = 12$: de los 64 que mejoran, 52 habrían mejorado igual sin el jarabe.')]],
        'Un buen experimento': [['Paso a paso: la muestra, bien o mal escogida',
          simMira('cts-muestra', 'Casi nunca se puede preguntar a todos. Se toma una **muestra**, y de cómo se escoja depende el resultado.', { n: 5, m: 0 }, [
            ['Población: todos los que interesan. Aquí, un pueblo de 100; hacen ejercicio 40.', {}],
            ['Muestra: los pocos a quienes de verdad se les pregunta.', {}],
            ['Si solo preguntas a la salida del gimnasio, sale 80 %: muestra sesgada.', { n: 10 }],
            ['Sesgada quiere decir torcida: deja por fuera a un tipo de gente.', {}],
            ['Al azar, cualquiera puede salir. Pero con 5 personas manda la suerte.', { m: 1, n: 5 }],
            ['Con 50 escogidos al azar, el resultado se acerca al 40 % real.', { n: 50 }],
            ['Dos condiciones, entonces: escoger al azar y con suficientes casos.', {}],
          ], 'Muestra sesgada: escogida de un solo lado. Buena muestra: al azar y con suficientes casos.'),
          simHaz('cts-muestra', 'Consigue una **muestra** cuyo resultado quede a **5 puntos o menos** del 40 % real. Puedes cambiar **cuántos** y **cómo** se escogen.',
            { v: { n: 10, m: 0 }, hasta: c => c.m === 1 && c.err <= 5, sol: { m: 1, n: 30 },
              predice: { q: 'En la fila del gimnasio, ¿preguntar a más gente arregla el resultado?', ops: ['Sí: con más gente siempre mejora', 'No: sigue torcido', 'Sí, si responden rápido'], bien: 1,
                porque: 'Una muestra sesgada no se arregla con tamaño: primero al azar, después suficientes casos.' } },
            'Al azar y con 25 personas o más, la muestra ya se parece al pueblo; en la fila, nunca.')]],
        'Más difícil: ir juntos no es causar': [
          ['Paso a paso: correlación no es causa',
            xpMira('dibujo', '**Correlación**: dos cosas cambian juntas. **Causa**: una produce la otra. La primera no prueba la segunda.', { dib: correla, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 200 }, [
              ['Entre niños de primaria, los de pie más grande leen mejor. Es un dato real.', { a: 1 }],
              ['Dos cosas que suben o bajan juntas tienen una correlación.', { b: 1 }],
              ['¿El pie grande hace leer mejor? Esa flecha no está probada.', { c: 1 }],
              ['Hay algo detrás: la edad. Los mayores tienen más pie y más años de práctica.', { d: 1 }],
              ['A veces ni eso: con pocos datos, dos cosas van juntas por casualidad.', { e: 1 }],
              ['Para afirmar una causa hay que cambiar una sola cosa y comparar grupos.', { g: 1 }],
            ], 'Correlación no es causa: puede haber una causa común o casualidad. La causa se prueba con un experimento.'),
            simHaz('cts-juntos', 'En esta playa, helados y quemaduras suben juntos. Baja las **quemaduras** a **12 o menos** por día.',
              { v: { s: 8, p: 1 }, hasta: c => c.q <= 12, sol: { s: 4 },
                predice: { q: 'Helados y quemaduras suben juntos. ¿Qué baja las quemaduras?', ops: ['Prohibir la venta de helados', 'Menos horas de sol fuerte', 'Vender helados más pequeños'], bien: 1,
                  porque: 'Van juntos porque el sol causa los dos; quitar el helado no cambia las quemaduras.' } },
              'Cambiar una cosa y mirar la otra: así se descubre cuál es la causa y cuál solo la acompaña.')],
          ['Paso a paso: casos por cada cien y azar',
            xpMira('dibujo', 'Una diferencia entre dos grupos puede ser **real** o puro **azar**. El tamaño de los grupos ayuda a decidir.', { dib: azar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Con un remedio mejoran 11 de 20 personas; con placebo, 10 de 20.', { a: 1 }],
              ['En casos por cada cien: 55 y 50. Cinco puntos, pero una sola persona.', { b: 1 }, '$55 - 50 = 5$'],
              ['Una persona de diferencia aparece sola, como 6 caras en 10 monedas.', { c: 1 }],
              ['Eso es el azar: diferencias pequeñas que salen sin ninguna causa.', {}],
              ['Ahora con 2 000 por grupo: mejoran 1 100 y 1 000.', { d: 1 }],
              ['Los mismos 5 puntos ya son 100 personas: difícil que sea pura suerte.', { e: 1 }],
              ['Por eso se piden grupos grandes y que el estudio se repita.', {}],
            ], 'Pasa a casos por cada cien y resta. Diferencia pequeña en grupos pequeños: puede ser azar.'),
            simHaz('cts-riesgo', 'A tiene **8 casos de 50**. Arma un grupo **B de 200 personas** que corra el **mismo riesgo** que A.',
              { v: { n1: 50, c1: 8, n2: 100, c2: 8 }, mueve: ['n2', 'c2'], hasta: (c, v) => v.n2 === 200 && c.igual, sol: { n2: 200, c2: 32 },
                predice: { q: 'A y B tienen 8 casos cada uno. ¿Corren el mismo riesgo?', ops: ['Sí: 8 y 8 son iguales', 'No: depende del tamaño del grupo', 'No se puede saber nunca'], bien: 1,
                  porque: 'El riesgo es casos entre personas: 8 de 50 son 16 por cada 100; 8 de 100, solo 8.' } },
              '8 de 50 son 16 por cada 100; en 200 personas, $16 \\times 2 = 32$ casos dan el mismo riesgo.')],
          ['Paso a paso: quién lo dice y quién paga',
            xpMira('dibujo', 'Importa **quién** hizo el estudio. Hay **conflicto de interés** cuando al autor le conviene un resultado.', { dib: interes, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
              ['Dos estudios dicen que una bebida mejora la memoria. Uno lo pagó la marca.', { a: 1 }],
              ['Conflicto de interés: quien hace o paga el estudio gana si sale bien.', { b: 1 }],
              ['Eso no lo vuelve falso. Obliga a mirarlo con más cuidado y a pedir los datos.', {}],
              ['Si otro grupo, sin nada que ganar, encuentra lo mismo, la confianza sube.', { c: 1 }],
              ['Ante cualquier dato, primera pregunta: ¿cuántos casos hubo?', { d: 1 }],
              ['Segunda: ¿cómo se escogieron? ¿Al azar, o solo los que convenían?', { e: 1 }],
              ['Tercera: ¿alguien más lo repitió?, ¿y quién lo pagó?', { g: 1 }],
            ], 'Conflicto de interés: al autor le conviene el resultado. No lo anula, pero pide datos y repetición.'),
            xpHaz('hoja', 'Toca los **dos** casos en que hay **conflicto de interés**.', { modo: 'toca', meta: [0, 2], paras: [['Una fábrica de gaseosas paga un estudio sobre azúcar y salud'], ['Un hospital público compara dos vendajes que no fabrica'], ['Un vendedor de filtros mide el agua de sus posibles clientes'], ['Dos universidades repiten por separado la misma medición']], pista: 'Pregunta en cada caso si quien mide gana algo cuando el resultado sale de cierta manera.' }, 'A la fábrica y al vendedor les conviene un resultado: sus datos piden una mirada más cuidadosa.')],
          ['Errores comunes al leer evidencia',
            xpMira('dibujo', 'Antes del final, **tres trampas** al leer una noticia o un anuncio que trae datos.', { dib: erroresEv, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 224 }, [
              ['Error 1: tomar un caso suelto como prueba. «A mi tío le funcionó».', { a: 1 }],
              ['Un caso no dice qué les pasó a los demás, ni qué habría pasado sin eso.', { b: 1 }],
              ['Error 2: creer en «9 de cada 10» sin mirar a quién se le preguntó.', { c: 1 }],
              ['Si solo responden los que siguen comprando, la muestra está sesgada.', { d: 1 }],
              ['Error 3: dar por cerrado un tema porque salió en un estudio.', { e: 1 }],
              ['Un estudio es un ladrillo. La confianza llega cuando muchos coinciden.', { g: 1 }],
              ['Tampoco vale decir «no sirve jamás»: solo «no hay evidencia de que sirva».', {}],
            ], 'Un caso no prueba, una muestra escogida engaña y un solo estudio no cierra un tema.'),
            xpHaz('hoja', 'Toca las **dos** conclusiones bien sacadas.', { modo: 'toca', meta: [1, 2], paras: [['Mi vecina dejó el pan y adelgazó; entonces el pan engorda a todos'], ['Un estudio con 40 personas no basta: conviene esperar a que se repita'], ['La encuesta fue solo a clientes fieles; no dice qué opinan los demás'], ['Un experimento no halló efecto; entonces es imposible que sirva']], pista: 'Desconfía de «todos» e «imposible»: mira cuántos casos hubo y a quién se le preguntó.' }, 'Una buena conclusión dice hasta dónde llegan los datos: ni un caso prueba, ni un estudio lo cierra.')],
        ],
      },
      practica: {
        'Paso a paso: opinión o afirmación que se puede medir': ['cts-escalera-prueba'],
        'Paso a paso: placebo y grupo control': ['cts-mejoran-solos'],
        'Un buen experimento': ['cts-arma-ensayo'],
        'Paso a paso: la muestra, bien o mal escogida': ['cts-faltan-callados'],
        'Paso a paso: correlación no es causa': ['cts-ranas-dengue'],
        'Paso a paso: casos por cada cien y azar': ['completa-solucion'],
        'Errores comunes al leer evidencia': ['caza-error'],
      },
      cierre: 'Un testimonio no es prueba: compara con un grupo control, escoge al azar, mira el tamaño y pregunta quién paga.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-ecosistemas.js
// Lecciones muy detalladas del mundo «icf-cn-ecosistemas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ecosistemas y Energía», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada tipo de cuenta y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Modelos de simulación nuevos (datos, como los de explora-simula-2.js): `ecosistemas-red`, `ecosistemas-bio`,
// `ecosistemas-carbono` y `ecosistemas-presa`. Los pasos `simula` entran con xpSuma, después de cada xpDetalla.
{
  const n = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const P = (d, c) => `<path class="${c}" vector-effect="non-scaling-stroke" d="${d}"/>`;
  // Óvalo como trozo de trazado (los seres se dibujan solo con trazados, en su propio sistema, y se llevan a su sitio con `en`).
  const O = (x, y, rx, ry = rx) => `M${n(x - rx)} ${n(y)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const en = (x, y, s, h, g = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * g)} ${n(s)})">${h}</g>`;
  const paso = (K, v, k, h) => K.f((v.k || 0) - k + 1, h);
  const pie = (K, v, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // ------------------------------------------------------------------------------------------------- seres y cosas
  // Cada uno mira a la derecha y cabe en una caja de unos 44 × 34 alrededor de (0, 0). Son las ilustraciones naturalistas de
  // BIO (js/explora-bio.js); aquí solo se traducen los tonos que usaban las escenas a sus variantes de color.
  const DE_TONO = { fa: 'azul', fz: 'gris', ff: 'rojo', fg: 'dorado' };
  const B = {
    ...Object.fromEntries(['pasto', 'mata', 'alga', 'arbol', 'grillo', 'rana', 'garza', 'culebra', 'lombriz', 'raton', 'cuy', 'chiguiro', 'hipo', 'vaca', 'hongo', 'bacteria', 'hormiga', 'garrapata',
      'abeja', 'hoja', 'persona', 'sol', 'nube', 'gota', 'piedra', 'termo', 'fuego'].map(k => [k, o => BIO[k](o)])),
    pez: (c = 'fa') => BIO.pez(DE_TONO[c] || 'azul'),
    ave: (c = 'fz') => BIO.rapaz(DE_TONO[c] || 'gris'),
    flor: () => `<g transform="translate(0 -1)">${BIO.flor({ v: 'rosada', tallo: 11 })}</g>`,
  };
  const ser = (K, x, y, tipo, nombre, s = 1, arg) => en(x, y, s, B[tipo](arg)) + (nombre ? K.t(x, y + 16 * s + 12, nombre, 's') : '');

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // Red trófica de un potrero. El mando quita una especie (0: ninguna) y cada una muestra el efecto directo: sube quien era su
  // comida, baja quien se la comía. [figura, nombre, x, y, lo que come, dónde va el rótulo]
  const RED = [
    ['pasto', 'pasto', 170, 156, [], [170, 184, 'middle']],
    ['grillo', 'grillo', 100, 112, [0], [74, 116, 'end']],
    ['raton', 'ratón', 246, 112, [0, 1], [270, 116, 'start']],
    ['rana', 'rana', 88, 60, [1], [62, 64, 'end']],
    ['culebra', 'culebra', 176, 66, [3, 2], [176, 42, 'middle']],
    ['ave', 'gavilán', 268, 24, [2, 4], [238, 18, 'end']],
  ];
  SIM.modelos['ecosistemas-red'] = {
    alto: 192, v: { q: 0 },
    mandos: { q: { min: 0, max: 5, paso: 1, et: 'Especie que desaparece (0: ninguna)' } },
    calc(v) {
      const e = RED.map((s, i) => (!v.q || i === v.q ? 0 : s[4].includes(v.q) ? -1 : RED[v.q][4].includes(i) ? 1 : 0));
      const lista = d => RED.filter((_, i) => e[i] === d).map(s => s[1]).join(' y ');
      return { e, sube: lista(1), baja: lista(-1), sin: v.q ? RED[v.q][1] : '' };
    },
    dib(v, K, c) {
      let h = '';
      RED.forEach(([, , x, y, come], i) => come.forEach(j => {
        const [, , x0, y0] = RED[j], d = Math.hypot(x - x0, y - y0), ux = (x - x0) / d, uy = (y - y0) / d, fuera = v.q && (i === v.q || j === v.q);
        h += K.ar(x0 + ux * 24, y0 + uy * 20, x - ux * 26, y - uy * 22, fuera ? 'ls d' : 'lm');
      }));
      RED.forEach(([fig, nom, x, y, , [tx, ty, a]], i) => {
        const fuera = v.q && i === v.q, e = c.e[i];
        h += fuera ? K.f(0.28, en(x, y, 0.85, B[fig]())) + K.l(x - 14, y - 12, x + 14, y + 12, 'lf') + K.l(x + 14, y - 12, x - 14, y + 12, 'lf') : en(x, y, 0.85, B[fig]());
        h += K.t(tx, ty, `${i ? `${i}·` : ''}${nom}${e > 0 ? ' ▲' : e < 0 ? ' ▼' : ''}`, `s${fuera ? ' tm' : e > 0 ? ' to' : e < 0 ? ' tf' : ''}`, a);
      });
      return h;
    },
    lee: () => '',
    dice: (v, c) => (!v.q ? 'Cada flecha va de la comida hacia quien se la come. Quita una especie con el mando.'
      : `Sin ${c.sin}: ${c.sube ? `más ${c.sube}` : 'nadie sube'}; ${c.baja ? `menos ${c.baja}` : 'nadie baja'}. Es el efecto directo.`),
  };

  // Bioacumulación: una sustancia que no se degrada ni se bota. En este modelo cada nivel concentra diez veces lo del anterior,
  // porque para hacer 1 kg de cuerpo se comen cerca de 10 kg del nivel de abajo: la energía se va, la sustancia se queda.
  const ACUM = [['alga', 'algas'], ['pez', 'sardina'], ['pez', 'bagre'], ['ave', 'águila']];
  SIM.modelos['ecosistemas-bio'] = {
    alto: 172, v: { d: 2, n: 1 },
    mandos: { d: { min: 1, max: 5, paso: 1, et: 'Sustancia en las algas (mg en cada kg)' }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
    calc: v => ({ conc: [0, 1, 2, 3].map(k => v.d * 10 ** k), mira: v.d * 10 ** (v.n - 1) }),
    dib(v, K, c) {
      let h = '';
      ACUM.forEach(([fig, nom], k) => {
        const x = 50 + k * 80, aqui = k === v.n - 1, puntos = Math.min(36, Math.round([1, 3, 8, 20][k] * (0.6 + v.d * 0.2)));
        h += en(x, 24, k === 2 ? 1 : 0.8, B[fig](k === 2 ? 'fz' : k === 3 ? 'fg' : 'fa')) + K.t(x, 54, nom, `s${aqui ? '' : ' tm'}`) + K.r(x - 28, 62, 56, 56, aqui ? 'fa' : 'fc', 8);
        for (let j = 0; j < puntos; j++) { const q = (j * 7) % 36; h += K.c(x - 21 + (q % 6) * 8.4, 69 + Math.floor(q / 6) * 8.4, 2.4, 'fF'); }
        h += K.t(x, 136, `${mil(c.conc[k])} mg`, aqui ? 'ta' : 's tm');
        if (k) h += K.t(x - 40, 94, '×10', 's tf');
      });
      return h + K.t(170, 160, 'sustancia en cada kilo de cuerpo', 's tm');
    },
    lee: (v, c) => `$${v.d}${' \\times 10'.repeat(v.n - 1)} = ${mil(c.mira).replace(/ /g, '\\,')}\\ \\text{mg en cada kg}$`,
    dice: (v, c) => (v.n === 1 ? 'Las algas toman la sustancia del agua y no la botan. Sube de nivel y mira cada kilo.'
      : `Nivel ${v.n}: ${mil(c.mira)} mg en cada kilo. Comió muchos del nivel de abajo y guardó lo de todos.`),
  };

  // Ciclo del carbono: el mando lleva un átomo a uno de cuatro lugares y se encienden los caminos por los que puede salir de ahí.
  const CAR = { lugar: ['aire', 'pasto', 'cuy', 'suelo'], pos: [[206, 31], [40, 96], [300, 96], [214, 170]],
    via: [[0, 1, 140, 46, 84, 92, 'fotosíntesis', 72, 60, 'middle'], [1, 0, 96, 102, 150, 54, 'respiración', 96, 74, 'end'], [1, 2, 92, 118, 244, 118, 'lo comen', 214, 110, 'middle'],
      [1, 3, 76, 136, 118, 160, 'hojas caídas', 58, 164, 'middle'], [2, 0, 256, 94, 198, 50, 'respiración', 250, 66, 'start'], [2, 3, 262, 136, 226, 160, 'restos', 288, 164, 'middle'],
      [3, 0, 170, 148, 170, 54, 'descomponen y respiran', 178, 90, 'start']] };
  SIM.modelos['ecosistemas-carbono'] = {
    alto: 192, v: { l: 0 },
    mandos: { l: { min: 0, max: 3, paso: 1, et: 'Lugar donde está el átomo de carbono', rot: v => CAR.lugar[v.l] } },
    calc: v => ({ sale: CAR.via.filter(c => c[0] === v.l).map(c => CAR.lugar[c[1]]), entra: CAR.via.filter(c => c[1] === v.l).map(c => CAR.lugar[c[0]]) }),
    dib(v, K) {
      let h = K.r(118, 14, 104, 34, 'fc', 14) + K.t(162, 36, 'aire: CO₂', 's') + K.r(112, 152, 116, 34, 'fz', 8) + K.t(152, 174, 'suelo', 's') + en(184, 164, 0.6, B.hongo());
      h += en(64, 116, 1, B.pasto()) + K.t(64, 146, 'pasto', 's') + en(276, 116, 1, B.cuy()) + K.t(276, 146, 'cuy', 's');
      for (const [de, , x1, y1, x2, y2, nom, tx, ty, a] of CAR.via) h += de === v.l ? K.ar(x1, y1, x2, y2, 'la gr') + K.t(tx, ty, nom, 's ta', a) : K.ar(x1, y1, x2, y2, 'ls d');
      const [x, y] = CAR.pos[v.l];
      return h + K.c(x, y, 9, 'fA') + K.t(x, y + 4, 'C', 's tc');
    },
    lee: () => '',
    dice: v => ['En el aire, el carbono va dentro del CO₂. Solo la fotosíntesis lo saca de ahí.', 'En el pasto ya es azúcar. Puede volver al aire, ser comido o caer al suelo.',
      'En el cuy es parte de su cuerpo. Sale al respirar o queda en restos y excremento.', 'En el suelo, hongos y bacterias lo usan y, al respirar, lo devuelven al aire.'][v.l],
  };

  // Presa y depredador: ratones que crecen hasta el tope del lugar (100) y gavilanes que crían según cuánto comen.
  const presa = d => {
    let N = 40, G = d;
    const a = [], b = [];
    for (let t = 0; t <= 12; t++) {
      a.push(Math.round(N)); b.push(Math.round(G));
      const n1 = N + 0.8 * N * (1 - N / 100) - 0.03 * N * G, g1 = G + 0.012 * N * G - 0.45 * G;
      N = Math.max(0, n1); G = Math.max(0, g1);
    }
    return [a, b];
  };
  SIM.modelos['ecosistemas-presa'] = {
    alto: 182, v: { d: 4, a: 0 },
    mandos: { d: { min: 0, max: 10, paso: 2, et: 'Gavilanes que llegan al principio' }, a: { min: 0, max: 12, paso: 1, et: 'Año que miras' } },
    calc(v) {
      const [N, G] = presa(v.d);
      return { N, G, n: N[v.a], g: G[v.a], maxN: Math.max(...N), maxG: Math.max(...G) };
    },
    dib(v, K, c) {
      const X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
      let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, Y(100), 324, Y(100), 'ls d') + K.t(320, Y(100) - 5, 'tope del lugar', 's tm', 'end');
      for (const q of [0, 50, 100]) h += K.t(38, Y(q) + 4, q, 's tm', 'end');
      for (const t of [0, 4, 8, 12]) h += K.t(X(t), 155, t, 's tm');
      h += K.l(X(v.a), 140, X(v.a), 24, 'lm d') + K.pl(c.N.map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(c.G.map((q, t) => [X(t), Y(q)]), 'lf gr');
      h += K.c(X(v.a), Y(c.n), 5, 'fA') + K.c(X(v.a), Y(c.g), 5, 'fF');
      return h + K.t(44, 176, `ratones: ${c.n}`, 's ta', 'start') + K.t(184, 176, `año ${v.a}`, 's tm') + K.t(324, 176, `gavilanes: ${c.g}`, 's tf', 'end');
    },
    lee: () => '',
    dice: (v, c) => (v.d === 0 ? 'Sin gavilanes, los ratones crecen hasta el tope que aguanta el lugar: 100.'
      : `Año ${v.a}: ${c.n} ratones y ${c.g} gavilanes. Lo máximo de ratones fue ${c.maxN}.`),
  };
  // En una explicación los números viajan de un valor a otro: cada modelo trabaja con el valor redondeado.
  for (const m of ['red', 'bio', 'carbono', 'presa']) {
    const M = SIM.modelos[`ecosistemas-${m}`], r = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
    for (const f of ['calc', 'dib', 'lee', 'dice']) { const g = M[f]; M[f] = (v, ...o) => g(r(v), ...o); }
  }
  const redMira = (texto, v, momentos, idea) => simMira('ecosistemas-red', texto, v, momentos, idea);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos tableros «lo que se cree» y «lo que pasa»: el error dibujado como situación. k: 1 la creencia, 2 se tacha, 3 lo que pasa.
  const cree = (izq, der) => (v, K) => K.r(8, 26, 158, 124, 'fc', 12) + K.r(174, 26, 158, 124, 'fc', 12) + K.t(87, 18, 'lo que se cree', 's tf') + K.t(253, 18, 'lo que pasa', 's to')
    + paso(K, v, 1, izq(K)) + paso(K, v, 2, K.l(22, 40, 152, 136, 'lf') + K.l(152, 40, 22, 136, 'lf')) + paso(K, v, 3, der(K)) + pie(K, v, 172);
  // Crecer en porcentaje: dos barras, lo que subió y la división. v.a de dónde parte, v.b a dónde llega.
  const crece = (u, nomA, nomB) => (v, K) => {
    const e = 1.3, a = Math.round(v.a), b = Math.round(v.b), d = b - a, p = a ? Math.round(d / a * 1000) / 10 : 0;
    let h = K.l(30, 150, 310, 150, 'lm') + K.r(70, 150 - a * e, 60, a * e, 'fa', 5) + K.t(100, 144 - a * e, `${a} ${u}`, 's') + K.t(100, 166, nomA, 's tm');
    h += K.r(200, 150 - b * e, 60, b * e, 'fo', 5) + K.t(230, 144 - b * e, `${b} ${u}`, 's') + K.t(230, 166, nomB, 's tm');
    h += paso(K, v, 1, K.l(130, 150 - a * e, 268, 150 - a * e, 'lm d') + (d ? K.cota(272, 150 - b * e, 272, 150 - a * e, '', 'tf') : '') + K.t(304, 150 - (a + b) / 2 * e + 4, `${d > 0 ? '+' : ''}${d}`, 'tf'));
    h += paso(K, v, 2, K.t(170, 186, `${d} ÷ ${a} = ${n(d / a)}`, 's'));
    return h + paso(K, v, 3, K.t(170, 204, `creció ${p} %`, 'ta'));
  };

  // ================================================================================================ lección 1
  // Del individuo al ecosistema: v.z aleja la vista. v.mudo: no dice el nombre del nivel.
  const niveles = (v, K) => {
    const z = v.z || 0, k = Math.round(z), nom = ['individuo: una sola rana', 'población: las ranas de la charca', 'comunidad: todos los seres vivos', 'ecosistema: lo vivo + agua, luz y suelo'][k];
    let h = K.f(z - 2, P(O(170, 122, 138, 46), 'xf fa') + en(24, 46, 0.9, B.sol()) + en(308, 44, 0.9, B.nube()) + en(52, 160, 0.9, B.piedra()));
    h += K.f(z - 1, en(292, 104, 1.1, B.garza()) + en(44, 110, 1, B.mata()) + en(96, 150, 0.8, B.alga()) + en(236, 150, 0.9, B.pez()) + en(150, 156, 0.7, B.grillo()));
    h += K.f(z, en(108, 108, 0.75, B.rana()) + en(142, 86, 0.7, B.rana()) + en(214, 90, 0.7, B.rana()) + en(232, 118, 0.75, B.rana()));
    h += en(172, 112, z > 0.5 ? 0.8 : 1.4, B.rana());
    return h + (v.mudo ? '' : K.t(170, 16, nom, k === 3 ? 's ta' : 'ta'));
  };
  // Lo vivo y lo no vivo de la misma charca.
  const vivoNo = (v, K) => K.t(85, 20, 'bióticos: lo vivo', 's to') + K.t(255, 20, 'abióticos: lo no vivo', 's ta')
    + paso(K, v, 1, K.r(10, 28, 150, 124, 'fc', 12) + ser(K, 50, 58, 'rana', 'rana', 0.8) + ser(K, 120, 58, 'mata', 'planta', 0.8) + ser(K, 50, 112, 'hongo', 'hongo', 0.8) + ser(K, 120, 112, 'bacteria', 'bacteria', 1))
    + paso(K, v, 2, K.r(180, 28, 150, 124, 'fc', 12) + ser(K, 220, 58, 'sol', 'luz', 0.7) + ser(K, 290, 58, 'gota', 'agua', 0.8) + ser(K, 220, 112, 'termo', 'temperatura', 0.8) + ser(K, 290, 112, 'piedra', 'suelo', 0.8))
    + paso(K, v, 3, K.ar(182, 90, 158, 90, 'la gr') + K.ar(158, 100, 182, 100, 'lo gr')) + pie(K, v, 174);
  // Fotosíntesis y respiración, recordadas: la hoja guarda energía en azúcar; quien la usa suelta calor.
  const foto = (v, K) => en(34, 34, 1, B.sol()) + en(110, 100, 1.5, B.hoja()) + K.t(110, 144, 'hoja', 's')
    + paso(K, v, 1, K.ar(50, 48, 82, 80, 'lg gr') + K.t(84, 52, 'luz', 's tg') + K.ar(150, 40, 126, 76, 'lm') + K.t(160, 34, 'CO₂', 's') + K.ar(110, 178, 110, 152, 'la') + K.t(140, 176, 'agua', 's ta'))
    + paso(K, v, 2, K.ar(148, 100, 196, 100, 'lo gr') + K.t(172, 92, 'azúcar', 's to') + K.t(110, 16, 'fotosíntesis', 's to'))
    + paso(K, v, 3, en(238, 102, 1.3, B.grillo()) + K.t(250, 16, 'respiración', 's tf') + K.t(244, 132, 'usa el azúcar', 's'))
    + paso(K, v, 4, P('M262 84q6 -8 0 -16q-6 -8 0 -16M284 86q6 -8 0 -16q-6 -8 0 -16', 'xl lf') + K.t(300, 44, 'calor', 's tf')) + pie(K, v, 198);
  // Una cadena de río, armada eslabón por eslabón.
  const RIO = [['alga', 'algas', 'productor', 'fa'], ['pez', 'bocachico', 'primario', 'fa'], ['pez', 'bagre', 'secundario', 'fz'], ['ave', 'águila', 'terciario', 'fg']];
  const cadenaRio = (v, K) => RIO.map(([fig, nom, niv, c], i) => {
    const x = 46 + i * 83;
    return paso(K, v, i + 1, en(x, 60, i === 2 ? 1.05 : 0.85, B[fig](c)) + K.t(x, 96, nom, 's') + K.r(x - 36, 108, 72, 24, i ? 'fc' : 'fo', 8) + K.t(x, 124, niv, 's') + (i ? K.ar(x - 60, 60, x - 30, 60, 'lm') : ''));
  }).join('') + paso(K, v, 5, en(170, 160, 0.8, B.hongo()) + K.t(246, 166, 'descomponedores', 's tm') + K.l(46, 136, 46, 150, 'ls d') + K.l(295, 136, 295, 150, 'ls d') + K.l(46, 150, 150, 158, 'ls d') + K.l(295, 150, 290, 158, 'ls d')) + pie(K, v, 192);
  // A dónde van 100 kJ que come un grillo. v.c: lo que queda en su cuerpo; v.x muestra las tres partes.
  const reparto = (v, K) => {
    const c = Math.round(v.c ?? 10), tot = 60 + 30 + c, e = 2.4;
    let h = en(44, 34, 1.2, B.grillo()) + K.t(44, 64, 'come 100 kJ', 's') + K.r(50, 84, 240, 22, 'fn', 6) + K.t(170, 78, 'los 100 kJ de pasto que comió', 's tm');
    h += paso(K, v, 1, K.r(50, 84, 60 * e, 22, 'ff', 6) + K.t(50 + 30 * e, 100, '60', 's') + K.t(50 + 30 * e, 124, 'calor al respirar', 's tf'));
    h += paso(K, v, 2, K.r(50 + 60 * e, 84, 30 * e, 22, 'fz', 6) + K.t(50 + 75 * e, 100, '30', 's') + K.t(50 + 75 * e, 140, 'excremento', 's tm') + K.l(50 + 75 * e, 108, 50 + 75 * e, 128, 'ls'));
    h += paso(K, v, 3, K.r(50 + 90 * e, 84, Math.min(c, 60) * e, 22, 'fo', 6) + K.t(Math.min(318, 50 + 90 * e + c * e / 2 + 4), 124, `${c}`, 's to') + K.t(276, 162, 'queda en su cuerpo', 's to') + K.l(50 + 90 * e + 8, 128, 268, 150, 'ls'));
    if (v.suma) h += K.t(170, 180, `60 + 30 + ${c} = ${tot} kJ`, tot === 100 ? 'to' : 'tf');
    return h + pie(K, v, 186);
  };
  // La energía pasa y sale; la materia da la vuelta.
  const fluye = (v, K) => {
    const xs = [70, 150, 230];
    let h = en(26, 40, 0.9, B.sol()) + ser(K, 70, 74, 'pasto', '', 0.9) + ser(K, 150, 74, 'grillo', '', 0.9) + ser(K, 230, 74, 'rana', '', 0.9) + en(150, 150, 0.9, B.hongo()) + K.t(150, 178, 'descomponedores', 's tm');
    h += paso(K, v, 1, K.ar(40, 50, 54, 62, 'lg gr') + K.ar(94, 74, 126, 74, 'lg gr') + K.ar(174, 74, 206, 74, 'lg gr') + K.t(40, 20, 'energía', 's tg'));
    h += paso(K, v, 2, xs.map(x => P(`M${x} 52q5 -6 0 -12q-5 -6 0 -12`, 'xl lf') + K.ar(x, 30, x, 24, 'lf')).join('') + K.t(296, 30, 'sale: calor', 's tf'));
    h += paso(K, v, 3, K.ar(70, 92, 126, 142, 'la') + K.ar(230, 92, 174, 142, 'la') + K.ar(150, 92, 150, 130, 'la') + K.t(296, 120, 'materia', 's ta'));
    h += paso(K, v, 4, P('M128 156Q40 160 58 96', 'xl la gr') + K.ar(57, 100, 58, 94, 'la gr') + K.t(52, 168, 'vuelve', 's ta'));
    return h + pie(K, v, 196);
  };
  // Errores de la lección 1, como situación.
  const barraDe = (K, x, alto, tono, nom, val) => K.r(x - 16, 132 - alto, 32, alto, tono, 4) + K.t(x, 146, nom, 's tm') + K.t(x, 126 - alto, val, 's');
  const errToda = cree(K => barraDe(K, 52, 70, 'fo', 'pasto', '1 000') + barraDe(K, 122, 70, 'fg', 'águila', '1 000'),
    K => barraDe(K, 204, 70, 'fo', 'pasto', '1 000') + barraDe(K, 246, 7, 'fa', '1.º', '100') + barraDe(K, 280, 2, 'fz', '2.º', '10') + barraDe(K, 314, 1, 'fg', '3.º', '1'));
  const errFlecha = cree(K => en(46, 88, 1, B.grillo()) + en(126, 84, 0.9, B.rana()) + K.ar(104, 88, 72, 88, 'lf gr') + K.t(87, 132, 'hacia el comido', 's tf'),
    K => en(212, 88, 1, B.grillo()) + en(292, 84, 0.9, B.rana()) + K.ar(238, 88, 270, 88, 'lo gr') + K.t(253, 132, 'hacia quien come', 's to'));

  xpDetalla('icf-cn-ecosistemas-1', {
    antes: [
      ['Desde cero: del individuo al ecosistema',
        xpMira('dibujo', 'Antes de hablar de quién se come a quién, hay que saber **cómo se agrupan** los seres vivos. Piensa en una charca cerca de tu casa.', { dib: niveles, v: { z: 0 }, alto: 190 }, [
          ['En «Dentro de la Célula» viste lo más pequeño de un ser vivo. Ahora miramos hacia afuera.'],
          ['Un solo ser vivo es un individuo: esta rana, aquel árbol, tú.'],
          ['Todas las ranas de la misma clase que viven en la charca forman una población.', { z: 1 }],
          ['Las ranas, las garzas, los peces y las matas del lugar forman juntos la comunidad.', { z: 2 }],
          ['Si a la comunidad le sumas el agua, la luz y el suelo, tienes el ecosistema.', { z: 3 }],
          ['Cada palabra encierra a la anterior, como cajas una dentro de otra.'],
        ], 'Individuo: uno. Población: los de su clase en el lugar. Comunidad: todas las poblaciones. Ecosistema: comunidad más lo no vivo.'),
        xpHaz('dibujo', 'Aleja la **vista** hasta ver la **comunidad**: todos los seres vivos de la charca, sin contar todavía el agua ni la luz.', { dib: niveles, v: { z: 0, mudo: 1 }, alto: 240,
          manijas: [{ k: 'z', min: 0, max: 3, paso: 1, et: 'qué tan lejos miras' }], metas: { z: 2 }, pista: 'Deben verse seres vivos de varias clases, pero todavía no el sol ni el agua.' },
        'La comunidad son todas las poblaciones juntas: ranas, garza, peces, insectos y plantas.')],
      ['Lo vivo y lo no vivo',
        xpMira('dibujo', 'En un ecosistema hay dos clases de cosas. Los libros las llaman **factores bióticos** y **factores abióticos**: suena difícil y no lo es.', { dib: vivoNo, alto: 186 }, [
          ['«Bio» quiere decir vida. Lo biótico es todo lo que está vivo.', { k: 1 }],
          ['Ranas, plantas, hongos y bacterias: todos son factores bióticos.', { t: 'biótico = con vida' }],
          ['La «a» de adelante niega: abiótico es lo que no tiene vida.', { k: 2 }],
          ['La luz, el agua, la temperatura y el suelo son factores abióticos.', { t: 'abiótico = sin vida' }],
          ['Los dos se afectan: sin luz la planta no crece, y la planta le da sombra al suelo.', { k: 3, t: 'cada lado cambia al otro' }],
        ], 'Bióticos: los seres vivos. Abióticos: luz, agua, temperatura, suelo y aire. El ecosistema son los dos juntos.'),
        xpHaz('hoja', 'En un potrero hay todo esto. Pon al margen si es un factor **biótico** o **abiótico**.', { modo: 'margen', rotulos: ['biótico', 'abiótico'], meta: [1, 0, 1, 0],
          paras: [['La lluvia de la tarde'], ['Las lombrices del suelo'], ['El calor del mediodía'], ['El moho de un tronco']], pista: 'Pregunta de cada uno si nace, crece y muere.' },
        'Lombrices y moho están vivos: bióticos. La lluvia y el calor no: abióticos.')],
      ['De dónde sale la comida: recuerda la hoja',
        xpMira('dibujo', 'Todo ser vivo necesita **energía**. En «Dentro de la Célula» viste los dos procesos que la mueven; aquí los recordamos con un dibujo.', { dib: foto, alto: 204 }, [
          ['La hoja toma luz, agua y un gas del aire, el dióxido de carbono o CO₂.', { k: 1 }],
          ['Con eso fabrica azúcar: es la fotosíntesis. La energía de la luz queda guardada en el azúcar.', { k: 2 }],
          ['Quien come la hoja usa ese azúcar para moverse y crecer: es la respiración de sus células.', { k: 3 }],
          ['Al usar el azúcar, buena parte de la energía se escapa como calor.', { k: 4 }],
          ['Guarda esa idea: la energía entra como luz y termina saliendo como calor.', { t: 'entra luz, sale calor' }],
        ], 'La fotosíntesis guarda energía de la luz en azúcar; la respiración la saca para vivir y una parte sale como calor.'),
        xpHaz('fichas', 'Completa lo que hace cada proceso con la **energía**.', { slots: fila('la fotosíntesis la guarda en', 'al respirar, parte sale como'), fichas: ['azúcar', 'calor', 'luz', 'agua'], meta: ['azúcar', 'calor'], alto: 96,
          pista: 'Uno fabrica el alimento; el otro lo gasta y calienta el cuerpo.' },
        'Se guarda en azúcar y, al usarla, una parte sale como calor.')],
    ],
    luego: {
      'La cadena': [
        ['Paso a paso: armar una cadena y nombrar sus niveles',
          xpMira('dibujo', 'Vamos despacio con una cadena del río Magdalena. A cada escalón se le llama **nivel trófico**: «trófico» quiere decir «de la comida».', { dib: cadenaRio, alto: 198 }, [
            ['Primero busca quién fabrica su comida con luz: las algas. Es el productor.', { k: 1 }],
            ['El bocachico come algas. Quien come productores es consumidor primario.', { k: 2 }],
            ['El bagre come bocachicos. Quien come primarios es consumidor secundario.', { k: 3 }],
            ['El águila pescadora atrapa bagres: es consumidora terciaria.', { k: 4 }],
            ['Y cuando cualquiera muere, hongos y bacterias lo descomponen.', { k: 5 }],
            ['Truco: cuenta las flechas desde el productor. Una flecha, primario; dos, secundario.', { t: 'cuenta las flechas' }],
          ], 'Nivel trófico: el puesto en la cadena. Productor, y luego consumidor primario, secundario y terciario.'),
          xpHaz('fichas', 'Arma la cadena de un guayabo: cada uno se come al de su izquierda.', { slots: fila('productor', 'primario', 'secundario', 'terciario'), fichas: ['araña', 'guayaba', 'pájaro', 'mosca', 'hongo'],
            meta: ['guayaba', 'mosca', 'araña', 'pájaro'], alto: 96, pista: 'Empieza por quien no se come a nadie y sigue con quien se alimenta de la fruta.' },
          'Guayaba, mosca de la fruta, araña y pájaro. El hongo no va en la fila: descompone a todos.')],
      ],
      'La décima parte': [
        ['A dónde se va el resto de la energía',
          xpMira('dibujo', 'Si un grillo se come 100 kJ de pasto, ¿por qué a la rana que se lo come solo le tocan 10? Sigamos esos **100 kJ**. El kJ mide energía.', { dib: reparto, v: { c: 10 }, alto: 192 }, [
            ['El grillo salta, crece y mantiene su cuerpo andando: eso gasta energía.', { k: 0.5 }],
            ['Cerca de 60 de cada 100 se van como calor cuando sus células respiran.', { k: 1 }],
            ['Otros 30 ni siquiera los digiere: salen en el excremento.', { k: 2 }],
            ['Solo unos 10 quedan guardados en su cuerpo, como carne nueva.', { k: 3 }],
            ['La rana solo puede comerse lo que quedó en el cuerpo del grillo.', { t: 'a la rana le tocan esos 10' }],
            ['Además hay partes que nadie se come, como raíces, cáscaras y huesos.', { t: 'y hay partes que nadie come' }],
          ], 'De lo que come un animal, la mayor parte sale como calor o no se digiere; cerca del 10 % queda en su cuerpo.'),
          xpHaz('dibujo', 'Otro grillo comió 100 kJ. Gastó 60 en calor y botó 30. Ajusta lo que **queda en su cuerpo** para que la cuenta cierre.', { dib: reparto, v: { c: 40, k: 3, suma: 1 }, alto: 240,
            manijas: [{ k: 'c', min: 0, max: 60, paso: 5, et: 'queda en su cuerpo (kJ)' }], metas: { c: 10 }, pista: 'Las tres partes juntas tienen que dar exactamente lo que comió.' },
          '$100 - 60 - 30 = 10$ kJ: eso es todo lo que puede pasar al que se coma al grillo.')],
        ['La energía pasa, la materia vuelve',
          xpMira('dibujo', 'Hay dos cosas que viajan por la cadena y se portan distinto: la **energía** y la **materia**, que es de lo que están hechos los cuerpos.', { dib: fluye, alto: 202 }, [
            ['La energía entra con la luz del Sol y pasa de uno a otro con la comida.', { k: 1 }],
            ['En cada paso una parte sale como calor, y ese calor ya no regresa.', { k: 2 }],
            ['Por eso se dice que la energía fluye: va en una sola dirección.', { t: 'la energía fluye y se va' }],
            ['La materia de hojas, cuerpos y excrementos llega a los descomponedores.', { k: 3 }],
            ['Ellos la devuelven al suelo, y las plantas la toman otra vez.', { k: 4 }],
            ['Por eso se dice que la materia circula: los mismos átomos dan la vuelta.', { t: 'la materia circula y vuelve' }],
          ], 'La energía fluye en una dirección y sale como calor; la materia circula gracias a los descomponedores.'),
          xpHaz('hoja', 'Pon al margen si la frase habla de la **energía** o de la **materia**.', { modo: 'margen', rotulos: ['energía', 'materia'], meta: [0, 1, 0],
            paras: [['Sale como calor y no regresa'], ['Los hongos la devuelven al suelo'], ['Llega al potrero con la luz']], pista: 'Una de las dos da vueltas; la otra entra por un lado y sale por otro.' },
          'El calor y la luz son energía: pasa y se va. Lo que los hongos devuelven es materia.')],
      ],
      'Mover un eslabón': [
        ['De la cadena a la red',
          redMira('En la vida real casi nadie come una sola cosa. Varias cadenas cruzadas forman una **red trófica**. Mira esta de un potrero.', { q: 0 }, [
            ['Cada flecha sale de la comida y llega a quien se la come.'],
            ['El grillo solo come pasto: es consumidor primario.', ],
            ['El ratón come pasto y también grillos: ocupa dos niveles, primario y secundario.', ],
            ['Si desaparecen las ranas, a los grillos nadie los frena y aumentan.', { q: 3 }],
            ['Y la culebra pierde una comida, pero le quedan los ratones: baja menos.', ],
            ['Si falta el ratón, bajan dos cazadores a la vez: la culebra y el gavilán.', { q: 2 }],
          ], 'Red trófica: cadenas cruzadas. Un animal ocupa tantos niveles como clases de comida tenga.'),
          xpHaz('hoja', 'El ratón de la red come pasto y come grillos. Toca **los dos niveles** que ocupa.', { modo: 'toca', meta: [1, 2], paras: [['Productor'], ['Consumidor primario'], ['Consumidor secundario'], ['Descomponedor']],
            pista: 'Mira qué es cada una de sus comidas y súbele un escalón.' },
          'Al comer pasto es primario; al comer grillos, que ya son primarios, es secundario.')],
        ['Paso a paso: cuánto creció en porcentaje',
          xpMira('dibujo', 'Muchas gráficas de poblaciones preguntan dónde se creció **más en porcentaje**. No es lo mismo que crecer más en cantidad.', { dib: crece('', 'antes', 'después'), v: { a: 20, b: 30 }, alto: 212 }, [
            ['Un año había 20 venados y al siguiente 30. Primero resta: subió 10.', { k: 1 }],
            ['Ahora divide lo que subió entre lo que había al empezar.', { k: 2 }],
            ['Diez entre veinte da 0.5, que es lo mismo que 50 de cada 100.', { k: 3 }],
            ['Otro caso: de 60 a 75 suben 15, más venados que antes.', { a: 60, b: 75 }],
            ['Pero 15 entre 60 es apenas 25 %: creció más en cantidad y menos en porcentaje.', ],
          ], 'Porcentaje de crecimiento: lo que subió dividido entre lo que había al empezar.'),
          xpHaz('dibujo', 'Había 40 ranas. Sube la barra de **después** hasta que el crecimiento sea exactamente del 25 %.', { dib: crece('', 'antes', 'después'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'ranas después' }], metas: { b: 50 }, pista: 'Busca la cuarta parte de lo que había y súmasela.' },
          'La cuarta parte de 40 es 10: con 50 ranas, $10 \\div 40 = 0.25$.')],
      ],
      'Más difícil: comer en dos niveles': [
        ['Lo que no se degrada se acumula',
          simMira('ecosistemas-bio', 'Algunas sustancias, como el mercurio que deja la minería en los ríos, no se degradan ni salen del cuerpo. A eso se le llama **bioacumulación**.', { d: 2, n: 1 }, [
            ['Las algas toman un poco de la sustancia que hay en el agua.'],
            ['Una sardina come muchísimas algas en su vida y se queda con lo de todas.', { n: 2 }],
            ['El bagre come muchas sardinas: junta en su cuerpo lo que ellas juntaron.', { n: 3 }],
            ['Y el águila que come bagres termina con la mayor cantidad en cada kilo.', { n: 4 }],
            ['La energía se perdió en cada paso, pero la sustancia no: se fue concentrando.'],
            ['Por eso el daño aparece primero en lo más alto de la cadena.', { d: 3 }],
          ], 'Bioacumulación: lo que no se degrada ni se bota se concentra más en cada nivel; arriba hay más por kilo.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: bajar por la pirámide',
          simMira('piramide', 'Si dibujas la energía de cada nivel como un piso, sale una **pirámide**. Hagamos una cuenta completa, despacio.', { E: 4000, n: 1 }, [
            ['Los productores de un potrero guardan 4 000 kJ. Es el piso de abajo.'],
            ['Al primer consumidor pasa la décima parte: divide entre 10 y quedan 400.', { n: 2 }],
            ['Otro paso, otra división entre 10: al secundario le llegan 40.', { n: 3 }],
            ['Y al terciario, apenas 4. Tres pasos, tres divisiones.', { n: 4 }],
            ['Antes de dividir, cuenta cuántos pasos hay entre los dos niveles de la pregunta.', { n: 3 }],
          ], 'Cuenta los pasos entre los dos niveles y divide entre 10 una vez por cada paso.'),
          xpHaz('fichas', 'Los productores guardan 7 000 kJ. Pon lo que llega a cada consumidor.', { slots: fila('primario', 'secundario', 'terciario'), fichas: ['7', '70', '700', '3 500', '6 990'], meta: ['700', '70', '7'], alto: 96,
            pista: 'En cada casilla cabe la décima parte de la casilla anterior.' },
          '$7\\,000 \\div 10 = 700$, luego 70 y luego 7.')],
        ['Errores comunes sobre cadenas y pirámides',
          xpMira('dibujo', 'Primer error, muy repetido: creer que al último de la cadena le llega **toda** la energía de las plantas.', { dib: errToda, alto: 180 }, [
            ['Se cree que lo que guardó el pasto llega completo hasta el águila.', { k: 1 }],
            ['No puede ser: cada animal del camino gastó casi todo en vivir.', { k: 2 }],
            ['De 1 000 pasan 100, luego 10 y al tercer consumidor le llega 1.', { k: 3 }],
            ['Por eso hay pocas águilas y muchísimo pasto: arriba casi no queda energía.', { t: 'arriba queda muy poca' }],
          ], 'Al último nivel le llega muy poca energía: por eso los grandes cazadores son escasos.'),
          xpMira('dibujo', 'Segundo error: dibujar la flecha **al revés**, apuntando al que es comido.', { dib: errFlecha, alto: 180 }, [
            ['Se cree que la flecha señala a la víctima, como una lanza.', { k: 1 }],
            ['Pero la flecha no dice quién ataca: dice hacia dónde va la energía.', { k: 2 }],
            ['La energía del grillo termina en la rana: la flecha va del grillo a la rana.', { k: 3 }],
            ['Léela siempre como «es comido por».', { t: 'grillo → rana: «es comido por»' }],
          ], 'La flecha va de la comida hacia quien come, porque muestra el camino de la energía.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Los hongos son el último nivel: solo comen águilas'], ['El calor que pierde un animal vuelve a las plantas'], ['Un animal puede ocupar dos niveles a la vez'], ['Arriba hay menos animales porque son más débiles']],
            pista: 'Recuerda al ratón de la red y lo que comía.' },
          'Quien come de dos niveles ocupa dos niveles. Los hongos reciben de todos y el calor no vuelve.')],
      ],
    },
    practica: {
      'La cadena': ['ecosistemas-flechas'],
      'Paso a paso: armar una cadena y nombrar sus niveles': ['ecosistemas-pisos'],
      'La décima parte': ['ecosistemas-potrero'],
      'De la cadena a la red': ['ecosistemas-quita'],
      'Lo que no se degrada se acumula': ['ecosistemas-mercurio'],
      'Paso a paso: bajar por la pirámide': ['completa-solucion'],
      'Errores comunes sobre cadenas y pirámides': ['caza-error'],
    },
    cierre: 'La energía fluye y pierde cerca del 90 % en cada nivel; la materia circula, y lo que no se degrada se acumula hacia arriba.',
  });
  xpSuma('icf-cn-ecosistemas-1', {
    'De la cadena a la red': [
      simHaz('ecosistemas-red', 'Quita la **especie** que, al faltar, deja más grillos y menos comida para la culebra, sin que cambie el gavilán.',
        { hasta: c => c.e[1] === 1 && c.e[4] === -1 && c.e[5] === 0, sol: { q: 3 },
          predice: { q: 'Si se acaban las ranas, ¿qué les pasa primero a los grillos?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin ranas nadie se come a los grillos: su número sube.' } },
        'Sin ranas suben los grillos y la culebra pierde una de sus comidas.'),
      simHaz('ecosistemas-red', 'Ahora quita la **especie** cuya falta deja con menos comida a la culebra y al gavilán al mismo tiempo.',
        { hasta: c => c.e[4] === -1 && c.e[5] === -1, sol: { q: 2 } },
        'El ratón alimenta a la culebra y al gavilán: sin él bajan los dos, y suben el pasto y los grillos.'),
    ],
    'Lo que no se degrada se acumula': [
      simHaz('ecosistemas-bio', 'Las algas tienen 2 mg en cada kilo. Sube de **nivel** hasta encontrar al primero que pasa de 100 mg en cada kilo.',
        { v: { d: 2, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 3, sol: { n: 3 },
          predice: { q: '¿Quién tendrá más sustancia en cada kilo de su cuerpo?', ops: ['Las algas', 'La sardina', 'El águila'], bien: 2, porque: 'Cada nivel junta lo de todos los que se comió: arriba hay más.' } },
        'El bagre ya tiene 200 mg en cada kilo, cien veces lo de las algas.'),
      simHaz('ecosistemas-bio', 'Mira al águila. Baja la **sustancia de las algas** hasta que el águila no pase de 1 000 mg en cada kilo.',
        { v: { d: 4, n: 4 }, mueve: ['d'], hasta: c => c.mira <= 1000, sol: { d: 1 } },
        'Una diferencia pequeña abajo se multiplica por mil arriba: cuidar el agua protege a toda la cadena.'),
    ],
  });

  // ================================================================================================ lección 2
  // Los mismos átomos en una hoja, en una arepa y en tu cuerpo.
  const BOLAS = [[18, 62, 'C'], [45, 56, 'H'], [72, 64, 'O'], [30, 90, 'O'], [58, 94, 'C'], [76, 98, 'N']], TONO = { C: 'fz', H: 'fc', O: 'ff', N: 'fv' };
  const atomos = (v, K) => [['una hoja', 20], ['una arepa', 125], ['tu cuerpo', 230]].map(([nom, x], i) => paso(K, v, i + 1, K.r(x, 36, 90, 82, 'fn', 12) + K.t(x + 45, 28, nom, 's')
    + BOLAS.map(([bx, by, l]) => K.c(x + bx, by, 9, TONO[l]) + K.t(x + bx, by + 4, l, 's')).join(''))).join('')
    + paso(K, v, 4, K.ar(111, 77, 124, 77, 'la gr') + K.ar(216, 77, 229, 77, 'la gr')) + K.t(95, 142, 'C carbono · H hidrógeno', 's tm') + K.t(250, 142, 'O oxígeno · N nitrógeno', 's tm') + pie(K, v, 168);
  // El agua pasa por dentro de los seres vivos.
  const aguaViva = (v, K) => K.l(14, 150, 326, 150, 'lm') + P('M110 148L96 166M110 148L110 172M110 148L124 166', 'xl lg') + en(110, 98, 3.2, B.arbol())
    + paso(K, v, 1, en(60, 168, 0.6, B.gota()) + en(160, 168, 0.6, B.gota()) + K.ar(70, 168, 92, 166, 'la') + K.ar(150, 168, 128, 166, 'la') + K.t(60, 192, 'agua del suelo', 's ta'))
    + paso(K, v, 2, P('M92 24q6 -6 0 -12M110 22q6 -6 0 -12M128 24q6 -6 0 -12', 'xl la') + K.t(226, 26, 'transpiración: sale vapor', 's ta'))
    + paso(K, v, 3, en(256, 130, 1.2, B.vaca()) + K.ar(216, 168, 238, 152, 'la') + K.t(204, 184, 'bebe', 's ta') + P('M272 106q5 -6 0 -12q-5 -6 0 -12', 'xl la') + K.t(274, 70, 'aliento y sudor', 's ta'))
    + pie(K, v, 206);
  // Fotosíntesis y respiración, una frente a la otra.
  const frente = (v, K) => K.t(170, 20, 'fotosíntesis: toma CO₂', 's to') + en(170, 56, 1.1, B.hoja()) + K.t(170, 104, 'respiración: devuelve CO₂', 's tf') + en(170, 136, 1.3, B.cuy())
    + paso(K, v, 1, K.t(60, 52, 'CO₂ + agua', 's') + K.t(60, 68, '+ luz', 's tg') + K.ar(104, 56, 136, 56, 'lm'))
    + paso(K, v, 2, K.ar(204, 56, 236, 56, 'lm') + K.t(282, 52, 'azúcar', 's to') + K.t(282, 68, '+ oxígeno', 's'))
    + paso(K, v, 3, K.t(60, 132, 'azúcar', 's to') + K.t(60, 148, '+ oxígeno', 's') + K.ar(104, 136, 136, 136, 'lm'))
    + paso(K, v, 4, K.ar(204, 136, 236, 136, 'lm') + K.t(282, 132, 'CO₂ + agua', 's') + K.t(282, 148, '+ energía', 's tf')) + pie(K, v, 180);
  // Dónde queda guardado el carbono, y qué pasa al quemarlo.
  const guardado = (v, K) => K.r(118, 10, 104, 30, 'fc', 14) + K.t(170, 30, 'aire: CO₂', 's') + K.l(14, 112, 326, 112, 'lm')
    + paso(K, v, 1, en(64, 84, 1.7, B.arbol()) + K.t(64, 130, 'madera: décadas', 's'))
    + paso(K, v, 2, en(150, 106, 0.5, B.hoja()) + en(176, 108, 0.5, B.hoja()) + en(196, 106, 0.4, B.hoja()) + K.t(170, 130, 'suelo: años', 's'))
    + paso(K, v, 3, K.r(216, 138, 116, 30, 'fz', 6) + K.t(274, 158, 'carbón y petróleo', 's') + K.t(274, 184, 'millones de años', 's tm'))
    + paso(K, v, 4, en(280, 96, 1, B.fuego()) + K.ar(272, 74, 226, 40, 'lf gr') + K.t(302, 60, 'quemar', 's tf')) + pie(K, v, 204);
  // La raíz del fríjol y las bacterias que fijan el nitrógeno.
  const nodulos = (v, K) => en(90, 62, 1.8, B.mata()) + K.l(14, 100, 200, 100, 'lm') + P('M90 98Q88 120 76 140M90 104Q100 124 112 138M84 122Q70 126 62 134', 'xl lg gr')
    + K.c(80, 128, 5, 'fv') + K.c(104, 128, 5, 'fv') + K.c(66, 131, 4, 'fv') + K.t(90, 162, 'nódulos de la raíz', 's')
    + paso(K, v, 1, K.t(250, 20, 'aire: 78 % es nitrógeno', 's ta') + K.ar(196, 28, 132, 44, 'ls d') + K.t(178, 62, 'no lo puede usar', 's tf'))
    + paso(K, v, 2, K.l(109, 128, 222, 116, 'ls d') + K.c(264, 122, 42, 'fc') + en(252, 108, 1, B.bacteria()) + en(276, 126, 1, B.bacteria()) + en(250, 140, 1, B.bacteria()) + K.t(264, 180, 'bacterias fijadoras', 's'))
    + paso(K, v, 3, K.ar(264, 30, 264, 76, 'la gr') + K.t(300, 56, 'lo fijan', 's ta'))
    + paso(K, v, 4, K.ar(222, 112, 126, 98, 'lo gr') + K.t(176, 88, 'se lo dan a la mata', 's to')) + pie(K, v, 202);
  // Una prueba justa con tres materas. v.w: agua de la matera B; v.plan: todavía no han crecido.
  const prueba = (v, K) => {
    const k = v.k || 0, fin = k >= 3 && !v.plan, w = Math.round(v.w ?? 200);
    return [['A', 'sin abono', 1.2, 200, '12 cm'], ['B', 'con compost', 2, w, '20 cm'], ['C', 'abono químico', 2.2, 200, '22 cm']].map(([l, ab, s, agua, alt], i) => {
      const x = 70 + i * 100, e = fin ? s : 1.2;
      return paso(K, v, 1, en(x, 118 - 14 * e, e, B.mata()) + K.p([[x - 20, 118], [x + 20, 118], [x + 15, 140], [x - 15, 140]], 'fg') + K.t(x, 134, l, 's'))
        + paso(K, v, 2, K.t(x, 156, ab, 's tf')) + (fin ? K.t(x, 112 - 35 * e, alt, 's') : '') + paso(K, v, 4, K.t(x, 172, `${agua} mL de agua`, `s${agua === 200 ? ' ta' : ' tf'}`));
    }).join('') + paso(K, v, 5, K.r(34, 30, 72, 114, 'fn d', 10)) + pie(K, v, 16);
  };
  // La pila de compost: lo que falta no se destruyó, salió como gas. v.ini al empezar, v.q lo que queda, v.g el gas.
  const pila = (v, K) => {
    const ini = v.ini || 25, q = v.q || 16, g = Math.round(v.g ?? ini - q);
    let h = P('M20 130Q40 56 90 56Q140 56 160 130Z', 'xf fg') + K.t(90, 150, `al empezar: ${ini} kg`, 's');
    h += paso(K, v, 2, K.ar(166, 106, 194, 106, 'lm') + P('M200 130Q215 84 260 84Q305 84 320 130Z', 'xf fg') + K.t(260, 150, `quedan ${q} kg`, 's'));
    h += paso(K, v, 3, P('M240 78q5 -6 0 -12M280 78q5 -6 0 -12', 'xl lf') + en(258, 40, 1.7, B.nube({ vapor: true })) + K.t(262, 46, `${g} kg`, 's') + K.t(176, 30, 'CO₂ y vapor', 's tf'));
    return h + (v.suma ? K.t(170, 174, `${q} + ${g} = ${q + g} kg`, q + g === ini ? 'to' : 'tf') : '');
  };
  const errSauce = cree(K => en(87, 80, 1.5, B.mata()) + K.p([[67, 102], [107, 102], [102, 124], [72, 124]], 'fg') + K.ar(87, 122, 87, 104, 'lf gr') + K.t(87, 142, 'masa: de la tierra', 's tf'),
    K => en(253, 80, 1.5, B.mata()) + K.p([[233, 102], [273, 102], [268, 124], [238, 124]], 'fg') + K.ar(196, 46, 232, 68, 'lo gr') + K.t(194, 40, 'CO₂', 's') + K.ar(318, 62, 276, 76, 'la gr') + K.t(314, 54, 'agua', 's ta') + K.t(253, 142, 'masa: del aire y el agua', 's to'));

  xpDetalla('icf-cn-ecosistemas-2', {
    antes: [
      ['Desde cero: de qué está hecho lo vivo',
        xpMira('dibujo', 'Ya viste que la energía pasa por la cadena y se va como calor. Ahora la otra pregunta: ¿de qué están **hechos** los cuerpos?', { dib: atomos, alto: 176 }, [
          ['Todo cuerpo está hecho de piezas diminutas llamadas átomos. Hay de varias clases.'],
          ['En una hoja abundan cuatro clases: carbono, hidrógeno, oxígeno y nitrógeno.', { k: 1 }],
          ['Una arepa, que viene del maíz, está hecha de las mismas cuatro.', { k: 2 }],
          ['Y tu cuerpo también: tomaste esos átomos de lo que comes, bebes y respiras.', { k: 3 }],
          ['Los átomos no se gastan ni salen de la nada: solo pasan de un lugar a otro.', { k: 4 }],
          ['A ese ir y venir de los átomos entre el aire, el suelo y los seres vivos se le llama ciclo.', { t: 'los mismos átomos, en otro lugar' }],
        ], 'La materia está hecha de átomos. No se crean ni se destruyen: pasan de un cuerpo a otro y dan vueltas en ciclos.'),
        xpHaz('hoja', 'Te comes un mango. Toca lo que pasa con sus **átomos**.', { modo: 'toca', meta: [1], paras: [['Se destruyen cuando los digieres'], ['Pasan a ser parte de tu cuerpo o salen de él'], ['Se vuelven energía y desaparecen']],
          pista: 'Un átomo no se gasta: piensa a dónde puede haber ido.' },
        'Los átomos del mango siguen existiendo: unos quedan en tu cuerpo y otros salen en el aliento, el sudor o el excremento.')],
    ],
    luego: {
      'Desde cero: la materia da vueltas': [
        ['El agua pasa por los seres vivos',
          xpMira('dibujo', 'El ciclo del agua no pasa solo por mares y nubes. Una parte del camino va **por dentro** de plantas y animales.', { dib: aguaViva, alto: 212 }, [
            ['Mira este árbol: por debajo del suelo tiene raíces.'],
            ['La raíz toma agua del suelo y el tronco la sube hasta las hojas.', { k: 1 }],
            ['Por las hojas sale como vapor. A eso se le llama transpiración.', { k: 2 }],
            ['Los animales beben agua y la devuelven en el sudor, la orina y el aliento.', { k: 3 }],
            ['Un árbol grande puede soltar al aire más de cien litros de agua en un día.', { t: 'más de 100 litros en un día' }],
            ['Por eso sobre las selvas se forman tantas nubes: el bosque ayuda a que llueva.', { t: 'el bosque ayuda a que llueva' }],
          ], 'Transpiración: el agua que las plantas toman por la raíz y sueltan como vapor por las hojas.'),
          xpHaz('hoja', 'Se tala una selva entera y queda pasto corto. Toca lo que más probablemente pasa con el **vapor de agua** del aire.', { modo: 'toca', meta: [0],
            paras: [['Hay menos, porque ya no transpiran tantos árboles'], ['Hay más, porque el suelo queda destapado'], ['Queda igual: el vapor solo sale del mar']], pista: 'Piensa cuánta agua soltaba cada árbol por sus hojas.' },
          'Menos árboles, menos transpiración: el aire recibe menos vapor y tiende a llover menos.')],
      ],
      'El carbono': [
        ['Fotosíntesis y respiración, frente a frente',
          xpMira('dibujo', 'En «Dentro de la Célula» viste estos dos procesos. Ponlos **uno frente al otro** y fíjate en qué entra y qué sale.', { dib: frente, alto: 188 }, [
            ['Arriba, una hoja. Abajo, un cuy. Cada uno hace un proceso distinto con el carbono.'],
            ['La fotosíntesis toma CO₂ del aire, agua y luz.', { k: 1 }],
            ['Y entrega azúcar y oxígeno. El carbono del aire quedó dentro del azúcar.', { k: 2 }],
            ['La respiración hace el camino contrario: gasta azúcar y oxígeno.', { k: 3 }],
            ['Y devuelve CO₂ y agua, además de la energía que el cuerpo necesita.', { k: 4 }],
            ['Todos los seres vivos respiran. Solo plantas, algas y algunas bacterias hacen fotosíntesis.', { t: 'una deshace lo que la otra hace' }],
          ], 'Fotosíntesis: saca CO₂ del aire y lo guarda en azúcar. Respiración: gasta el azúcar y devuelve CO₂.'),
          xpHaz('fichas', 'Pon el proceso que **toma** CO₂ del aire y el que lo **devuelve**.', { slots: fila('lo toma del aire', 'lo devuelve al aire'), fichas: ['respiración', 'fotosíntesis', 'evaporación', 'lluvia'], meta: ['fotosíntesis', 'respiración'], alto: 96,
            pista: 'Uno fabrica azúcar con ese gas; el otro lo suelta al gastarla.' },
          'La fotosíntesis lo toma y la respiración lo devuelve. Evaporación y lluvia son del ciclo del agua.')],
        ['Paso a paso: el viaje de un átomo de carbono',
          simMira('ecosistemas-carbono', 'Sigamos a **un solo átomo de carbono**, marcado con una C. Hoy está en el aire, dentro de una molécula de CO₂.', { l: 0 }, [
            ['Empieza en el aire. De ahí solo hay un camino de salida: la fotosíntesis.'],
            ['Una mata de pasto lo atrapa y lo deja dentro de un azúcar.', { l: 1 }],
            ['Desde el pasto tiene tres salidas: volver al aire, ser comido o caer con una hoja.'],
            ['Un cuy se come el pasto: ahora el átomo hace parte del cuerpo del cuy.', { l: 2 }],
            ['Cuando el cuy deja excremento o muere, el átomo llega al suelo.', { l: 3 }],
            ['Allí hongos y bacterias lo usan, respiran, y el átomo vuelve al aire como CO₂.', { l: 0 }],
          ], 'Un átomo de carbono entra a lo vivo por la fotosíntesis y vuelve al aire por la respiración de alguien.')],
        ['El carbono guardado',
          xpMira('dibujo', 'No todo el carbono vuelve pronto al aire. Una parte queda **guardada** por mucho tiempo, y eso cambia cuánto CO₂ hay arriba.', { dib: guardado, alto: 210 }, [
            ['Un árbol guarda carbono en su madera durante décadas.', { k: 1 }],
            ['Las hojas y raíces que caen lo dejan en el suelo por años.', { k: 2 }],
            ['Hace millones de años, restos de seres vivos quedaron enterrados y se volvieron carbón y petróleo.', { k: 3 }],
            ['Al quemarlos, ese carbono vuelve al aire en poco tiempo.', { k: 4 }],
            ['Sale mucho más rápido de lo que las plantas alcanzan a retirarlo.', { t: 'sale más rápido de lo que entra' }],
            ['Por eso aumenta el CO₂ del aire, un gas que retiene el calor del planeta.', { t: 'más CO₂ en el aire: más calor' }],
          ], 'Madera, suelo y combustibles guardan carbono. Quemar lo devuelve al aire mucho más rápido de lo que la fotosíntesis lo retira.'),
          xpHaz('hoja', 'Toca lo que devuelve carbono al aire **más rápido**.', { modo: 'toca', meta: [1], paras: [['Un bosque joven que crece'], ['Un incendio en ese bosque'], ['Las hojas que se pudren poco a poco']],
            pista: 'Compara cuánto se demora cada uno en soltar lo que tenía guardado.' },
          'El fuego suelta en horas el carbono que el bosque tardó décadas en guardar.')],
      ],
      'El nitrógeno': [
        ['Bacterias que fijan el nitrógeno',
          xpMira('dibujo', 'Miremos de cerca la raíz de una mata de fríjol. Allí está la puerta por donde el **nitrógeno** del aire entra a los seres vivos.', { dib: nodulos, alto: 208 }, [
            ['El nitrógeno hace falta para fabricar proteínas, de las que están hechos hojas y músculos.'],
            ['El aire tiene muchísimo: 78 de cada 100 partes. Pero la planta no puede tomarlo de ahí.', { k: 1 }],
            ['En las raíces del fríjol, la arveja y el trébol hay bolitas llamadas nódulos, llenas de bacterias.', { k: 2 }],
            ['Esas bacterias atrapan el nitrógeno del aire y lo dejan en una forma útil. Eso es fijarlo.', { k: 3 }],
            ['La mata lo recibe y a cambio les da azúcar. Ganan las dos.', { k: 4 }],
            ['Cuando plantas y animales mueren, los descomponedores devuelven ese nitrógeno al suelo.', { t: 'los restos lo devuelven al suelo' }],
          ], 'Bacterias fijadoras: viven en los nódulos de las leguminosas y vuelven útil el nitrógeno del aire.'),
          xpHaz('fichas', 'Ordena el camino de un átomo de **nitrógeno** hasta llegar a una vaca.', { slots: fila('1.º', '2.º', '3.º', '4.º'), fichas: ['trébol', 'vaca', 'aire', 'bacterias', 'sol'], meta: ['aire', 'bacterias', 'trébol', 'vaca'], alto: 96,
            pista: 'La planta no puede tomarlo sola: alguien tiene que prepararlo antes.' },
          'Aire, bacterias del nódulo, trébol y vaca. El sol da energía, pero no nitrógeno.')],
      ],
      'Más difícil: la planta hace las dos cosas': [
        ['Una prueba justa: control y variables',
          xpMira('dibujo', 'Para saber si el **compost** hace crecer más una mata, no basta con echarlo y mirar. Hay que armar una prueba justa.', { dib: prueba, alto: 182 }, [
            ['Se siembran tres matas iguales en tres materas iguales.', { k: 1 }],
            ['Lo único que se cambia a propósito es el abono. Es la variable que tú manejas.', { k: 2, t: 'se cambia: el abono' }],
            ['Lo que se mide al final es la altura. Es la variable que responde.', { k: 3, t: 'se mide: la altura' }],
            ['Todo lo demás se deja igual: agua, luz, matera y tierra. Son las constantes.', { k: 4, t: 'se deja igual: agua, luz y tierra' }],
            ['La matera sin abono es el control: muestra qué pasa cuando no se hace nada.', { k: 5, t: 'control: la que no recibe abono' }],
            ['Si la del compost supera al control y solo cambió el abono, la causa fue el compost.', { t: 'solo así se sabe la causa' }],
          ], 'Se cambia una sola variable, se mide otra y lo demás se deja igual. El control es el grupo sin tratamiento.'),
          xpHaz('dibujo', 'Alguien regó la matera B con 350 mL y las otras con 200. Ajusta el **agua de B** para que la prueba sea justa.', { dib: prueba, v: { k: 4, plan: 1, w: 350 }, alto: 232,
            manijas: [{ k: 'w', min: 50, max: 400, paso: 50, et: 'agua para la matera B (mL)' }], metas: { w: 200 },
            dice: v => (v.w === 200 ? 'Ahora solo cambia el abono: lo que pase con la altura se le puede atribuir.' : 'B recibe otra cantidad de agua: si crece distinto, no sabrás si fue el abono o el agua.'),
            pista: 'Entre una matera y otra solo puede cambiar lo que se quiere poner a prueba.' },
          'Con la misma agua en las tres, la única diferencia es el abono: esa es una prueba justa.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuánto más creció, en porcentaje',
          xpMira('dibujo', 'Con los resultados de una prueba se pregunta **cuánto más** creció una mata que otra. Se compara contra la de referencia.', { dib: crece('cm', 'sin abono', 'con compost'), v: { a: 80, b: 100 }, alto: 212 }, [
            ['La mata sin abono midió 80 cm y la del compost 100. Primero resta: la diferencia es 20.', { k: 1 }],
            ['Divide esa diferencia entre la altura de la mata de referencia, la de 80.', { k: 2 }],
            ['Veinte entre ochenta da 0.25: la del compost creció 25 % más.', { k: 3 }],
            ['Otro par: 50 y 60. La diferencia es 10, y diez entre cincuenta da 0.2: un 20 % más.', { a: 50, b: 60 }],
            ['Ojo: siempre se divide entre la de referencia, no entre la más alta.'],
          ], 'Cuánto más, en porcentaje: la diferencia dividida entre el valor de referencia.'),
          xpHaz('dibujo', 'La mata A mide 40 cm. Sube la **mata B** hasta que sea exactamente 50 % más alta que A.', { dib: crece('cm', 'mata A', 'mata B'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'altura de la mata B (cm)' }], metas: { b: 60 }, pista: 'Busca la mitad de la altura de A y súmasela.' },
          'La mitad de 40 es 20: con 60 cm, $20 \\div 40 = 0.5$, o sea 50 % más.')],
        ['Errores comunes sobre los ciclos',
          xpMira('dibujo', 'Primer error: creer que una planta fabrica su cuerpo **con la tierra** de la matera.', { dib: errSauce, alto: 180 }, [
            ['Se cree que la mata se come la tierra y de ahí saca su tronco y sus hojas.', { k: 1 }],
            ['Hace siglos, alguien sembró un sauce en una matera y por cinco años solo le echó agua.', { k: 2 }],
            ['El árbol ganó cerca de 74 kilos y la tierra perdió apenas 57 gramos.', { t: 'árbol: +74 kg · tierra: −57 g' }],
            ['La madera se fabrica con el CO₂ del aire y con agua: eso es la fotosíntesis.', { k: 3 }],
            ['De la tierra toma poco: agua y sales, como las que traen el nitrógeno.', { t: 'de la tierra: agua y sales' }],
          ], 'Casi toda la masa de una planta viene del CO₂ del aire y del agua, no de la tierra.'),
          xpMira('dibujo', 'Segundo error: creer que lo que se pudre **desaparece**. Pesemos una pila de compost antes y después.', { dib: pila, alto: 184 }, [
            ['La pila de cáscaras y hojas pesa 25 kilos al empezar.', { k: 1 }],
            ['Semanas después pesa 16. Se cree que los 9 kilos que faltan se destruyeron.', { k: 2 }],
            ['No: hongos y bacterias respiraron, y esos 9 kilos salieron como CO₂ y vapor de agua.', { k: 3 }],
            ['Si pudieras pesar también esos gases, la suma daría los mismos 25.', { suma: 1 }],
          ], 'Lo que se descompone no se destruye: una parte sale al aire como CO₂ y vapor, y la masa total se conserva.'),
          xpHaz('dibujo', 'Otra pila pesaba 35 kg y quedó en 23. Ajusta el **gas que salió** para que no falte ni sobre materia.', { dib: pila, v: { ini: 35, q: 23, g: 4, k: 3, suma: 1 }, alto: 232,
            manijas: [{ k: 'g', min: 0, max: 20, paso: 1, et: 'CO₂ y vapor que salieron (kg)' }], metas: { g: 12 }, pista: 'Lo que queda más lo que salió tiene que dar lo que había.' },
          '$35 - 23 = 12$ kg salieron al aire: la materia cambió de lugar, no se destruyó.')],
      ],
    },
    practica: {
      'Paso a paso: el viaje de un átomo de carbono': ['ecosistemas-atomo'],
      'Bacterias que fijan el nitrógeno': ['ecosistemas-rotacion'],
      'Demasiado': ['ecosistemas-laguna-verde'],
      'Más difícil: la planta hace las dos cosas': ['ecosistemas-terrario'],
      'Una prueba justa: control y variables': ['ecosistemas-camas'],
      'Paso a paso: cuánto más creció, en porcentaje': ['completa-solucion'],
      'Errores comunes sobre los ciclos': ['caza-error'],
    },
    cierre: 'Los átomos no se crean ni se destruyen: agua, carbono y nitrógeno circulan, y una prueba justa cambia una sola cosa.',
  });
  xpSuma('icf-cn-ecosistemas-2', {
    'Paso a paso: el viaje de un átomo de carbono': [
      simHaz('ecosistemas-carbono', 'El átomo está en el aire. Llévalo al único **lugar** al que puede pasar directamente desde ahí.',
        { hasta: (c, v) => v.l === 1, sol: { l: 1 },
          predice: { q: '¿Qué proceso saca carbono del aire?', ops: ['La respiración', 'La fotosíntesis', 'La descomposición'], bien: 1, porque: 'Solo la fotosíntesis toma CO₂ del aire; las otras dos lo devuelven.' } },
        'Del aire solo se sale por la fotosíntesis: por eso las plantas son la puerta de entrada del carbono.'),
      simHaz('ecosistemas-carbono', 'Ahora deja el **átomo** en el lugar del que solo sale cuando hongos y bacterias respiran.',
        { v: { l: 1 }, hasta: (c, v) => v.l === 3, sol: { l: 3 } },
        'Del suelo vuelve al aire gracias a los descomponedores: sin ellos, el carbono se quedaría en los restos.'),
    ],
  });

  // ================================================================================================ lección 3
  // Un árbol y sus vecinos: varias relaciones a la vez.
  const vecinos = (v, K) => K.l(14, 148, 326, 148, 'lm') + en(170, 96, 3.2, B.arbol())
    + paso(K, v, 1, en(170, 44, 0.6, B.ave()) + K.t(256, 40, 'un ave anida', 's'))
    + paso(K, v, 2, en(96, 128, 1, B.flor()) + en(70, 104, 0.9, B.abeja()) + K.t(62, 84, 'una abeja visita', 's'))
    + paso(K, v, 3, en(250, 138, 0.9, B.culebra()) + en(304, 136, 0.6, B.rana()) + K.t(280, 116, 'una culebra caza', 's'))
    + paso(K, v, 4, K.t(170, 168, '+ le va mejor   − le va peor', 's ta') + K.t(170, 186, '0 le da igual', 's ta'));
  // Tres relaciones de vivir pegados.
  const tres = (v, K) => paso(K, v, 1, en(46, 62, 1.5, B.arbol()) + en(86, 72, 1, B.hormiga()) + K.t(60, 106, 'yarumo y hormigas', 's') + K.t(60, 128, '+  +', 'to') + K.t(60, 148, 'mutualismo', 's to'))
    + paso(K, v, 2, en(160, 70, 1.1, B.vaca()) + en(200, 62, 0.7, B.garza()) + K.t(172, 106, 'garcita y vaca', 's') + K.t(172, 128, '+  0', 'ta') + K.t(172, 148, 'comensalismo', 's ta'))
    + paso(K, v, 3, en(268, 70, 1.1, B.vaca()) + en(308, 58, 0.8, B.garrapata()) + K.t(282, 106, 'garrapata y res', 's') + K.t(282, 128, '+  −', 'tf') + K.t(282, 148, 'parasitismo', 's tf')) + pie(K, v, 174);
  // Competencia y depredación.
  const dos = (v, K) => K.l(170, 20, 170, 160, 'ls d')
    + paso(K, v, 1, en(46, 52, 0.85, B.ave('fz')) + en(134, 52, 0.85, B.ave('fg')) + en(90, 82, 0.8, B.raton()) + K.t(88, 112, 'gavilán, lechuza y ratón', 's') + K.t(88, 134, '−  −', 'tf') + K.t(88, 154, 'competencia', 's tf'))
    + paso(K, v, 2, en(222, 66, 1, B.culebra()) + en(292, 64, 0.9, B.rana()) + K.t(254, 112, 'culebra y rana', 's') + K.t(254, 134, '+  −', 'ta') + K.t(254, 154, 'depredación', 's ta')) + pie(K, v, 180);
  // Dos seres y lo que le pasa a cada uno: v.a y v.b valen −1, 0 o 1.
  const REL = { '1,1': 'mutualismo', '1,0': 'comensalismo', '0,1': 'comensalismo', '1,-1': 'parasitismo o depredación', '-1,1': 'parasitismo o depredación', '-1,-1': 'competencia',
    '0,0': 'no se afectan', '0,-1': 'uno pierde, al otro le da igual', '-1,0': 'uno pierde, al otro le da igual' };
  const signos = (nomA, figA, nomB, figB) => (v, K) => {
    const a = Math.round(v.a), b = Math.round(v.b), s = x => ['−', '0', '+'][x + 1], w = x => ['pierde', 'le da igual', 'gana'][x + 1], c = x => ['tf', 'tm', 'to'][x + 1];
    return K.t(170, 18, REL[`${a},${b}`], 'ta') + K.l(136, 62, 204, 62, 'lm') + en(90, 62, 1.5, figA()) + en(250, 62, 1.5, figB()) + K.t(90, 100, nomA, 's') + K.t(250, 100, nomB, 's')
      + K.t(90, 132, s(a), `B ${c(a)}`) + K.t(250, 132, s(b), `B ${c(b)}`) + K.t(90, 148, w(a), 's tm') + K.t(250, 148, w(b), 's tm');
  };
  const sig = (texto, nomA, figA, nomB, figB, metas, pista, idea) => xpHaz('dibujo', texto, { dib: signos(nomA, figA, nomB, figB), v: { a: 0, b: 0 }, alto: 250,
    manijas: [{ k: 'a', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomA}`, rot: v => ['−', '0', '+'][v.a + 1] }, { k: 'b', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomB}`, rot: v => ['−', '0', '+'][v.b + 1] }], metas, pista }, idea);
  // Una población que crece hasta su tope. v.a: el año.
  const TOPE = [10, 18, 31, 48, 66, 80, 90, 95, 98, 99, 100, 100, 100];
  const ejes = (K, rot) => {
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, 25, 324, 25, 'ls d') + K.t(320, 20, rot, 's tm', 'end');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 4, 8, 12]) h += K.t(44 + t * 23, 155, t, 's tm');
    return h;
  };
  const tope = (v, K) => {
    const a = Math.round(v.a || 0), X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
    return ejes(K, 'capacidad de carga: 100') + en(292, 112, 1, B.chiguiro()) + K.pl(TOPE.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.c(X(a), Y(TOPE[a]), 5, 'fA')
      + K.t(184, 176, `año ${a}: ${TOPE[a]} chigüiros`, 's ta');
  };
  // Una invasora que crece mientras caen las de aquí. v.a: el año (0 a 8).
  const LEON = [4, 7, 14, 24, 40, 60, 78, 87, 90], LOCAL = LEON.map(x => Math.round(80 - 0.72 * x));
  const invade = (v, K) => {
    const a = Math.min(8, Math.round(v.a || 0)), X = t => 44 + t * 34.5, Y = q => 140 - q * 1.15;
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + en(84, 94, 0.9, B.pez('ff')) + P('M78 82L76 70M84 82L85 69M90 83L94 72', 'xl lf');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 2, 4, 6, 8]) h += K.t(X(t), 155, t, 's tm');
    h += K.pl(LOCAL.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(LEON.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'lf gr') + K.c(X(a), Y(LOCAL[a]), 5, 'fA') + K.c(X(a), Y(LEON[a]), 5, 'fF');
    return h + K.t(44, 176, `pez león: ${LEON[a]}`, 's tf', 'start') + K.t(184, 176, `año ${a}`, 's tm') + K.t(324, 176, `locales: ${LOCAL[a]}`, 's ta', 'end');
  };
  // Cuántos caben: 3 chigüiros por hectárea. v.h hectáreas; v.hay los que se contaron.
  const caben = (v, K) => {
    const h0 = Math.max(1, Math.round(v.h || 1));
    let h = K.t(170, 22, `${h0} ha × 3 = ${h0 * 3} chigüiros`, 'ta');
    for (let i = 0; i < 12; i++) {
      const x = 50 + (i % 6) * 40, y = 36 + Math.floor(i / 6) * 40;
      h += K.r(x + 2, y + 2, 36, 36, i < h0 ? 'fo' : 'fn d', 5);
      if (i < h0) h += K.c(x + 12, y + 14, 3.4, 'fG') + K.c(x + 27, y + 14, 3.4, 'fG') + K.c(x + 20, y + 27, 3.4, 'fG');
    }
    const hay = Math.round(v.hay || 0);
    return h + (hay ? K.t(170, 142, `hay ${hay}: sobran ${hay - h0 * 3}`, 'tf') : '');
  };
  const errEncima = cree(K => en(87, 86, 2.3, B.arbol()) + P('M70 82q-3 10 0 20M80 86q3 10 0 18M100 84q-3 12 0 22', 'xl lm') + K.t(87, 144, '«le chupa la savia»', 's tf'),
    K => en(253, 86, 2.3, B.arbol()) + P('M236 82q-3 10 0 20M246 86q3 10 0 18M266 84q-3 12 0 22', 'xl lm') + en(306, 44, 0.5, B.nube()) + K.ar(298, 54, 272, 78, 'la') + K.t(253, 144, 'solo se apoya en él', 's to'));

  xpDetalla('icf-cn-ecosistemas-3', {
    antes: [
      ['Desde cero: nadie vive solo',
        xpMira('dibujo', 'En la lección de cadenas viste una manera de relacionarse: comerse a otro. Hay más. Mira un solo **árbol** de un parque.', { dib: vecinos, alto: 196 }, [
          ['Un ave arma su nido entre las ramas.', { k: 1 }],
          ['Una abeja visita las flores que crecen a su sombra.', { k: 2 }],
          ['Y entre las raíces, una culebra espera a una rana.', { k: 3 }],
          ['Cada pareja es una relación distinta. A todas se les llama relaciones entre especies.'],
          ['Para entenderlas basta una pregunta: ¿a cada uno le va mejor, peor o igual?', { k: 4 }],
          ['Se anota con signos: más si gana, menos si pierde y cero si le da igual.'],
        ], 'Una relación entre especies se entiende mirando qué le pasa a cada una: gana (+), pierde (−) o le da igual (0).'),
        xpHaz('hoja', 'Un ave hace su nido en un árbol y al árbol no le pasa nada. Toca los **signos** de esa relación.', { modo: 'toca', meta: [1], paras: [['Ave +, árbol +'], ['Ave +, árbol 0'], ['Ave +, árbol −']],
          pista: 'Pregunta por separado qué gana el ave y qué gana o pierde el árbol.' },
        'El ave gana un lugar seguro y al árbol le da igual: más y cero.')],
    ],
    luego: {
      'Quién gana y quién pierde': [
        ['Vivir pegados: tres relaciones de cerca',
          xpMira('dibujo', 'Tres relaciones se parecen porque los dos viven **muy juntos**. Lo que cambia es qué le pasa a cada uno. Van tres casos de Colombia.', { dib: tres, alto: 182 }, [
            ['Las hormigas viven dentro del tronco hueco del yarumo y lo defienden de quien se lo quiera comer.', { k: 1 }],
            ['El árbol les da casa y comida; ellas lo protegen. Ganan los dos: mutualismo.', { t: 'ganan los dos' }],
            ['La garcita del ganado come los insectos que la vaca espanta al caminar.', { k: 2 }],
            ['La garcita gana y a la vaca le da igual: comensalismo.', { t: 'una gana, a la otra le da igual' }],
            ['La garrapata chupa sangre de la res: una gana y la otra pierde. Es parasitismo.', { k: 3 }],
            ['El parásito vive a costa del otro, pero casi nunca lo mata: lo necesita vivo.', { t: 'una gana, la otra pierde' }],
          ], 'Mutualismo: + y +. Comensalismo: + y 0. Parasitismo: + y −, sin matar a quien lo sostiene.'),
          sig('Una rémora viaja pegada a un tiburón y come lo que a él le sobra; al tiburón le da igual. Pon lo que le pasa a **cada uno**.', 'la rémora', () => B.pez('fa'), 'el tiburón', () => B.pez('fz'), { a: 1, b: 0 },
            'Uno consigue comida y transporte; el otro ni se entera.', 'La rémora gana y el tiburón ni gana ni pierde: comensalismo.'),
          sig('Una lombriz vive en el intestino de un niño y le quita parte de lo que come. Pon lo que le pasa a **cada uno**.', 'la lombriz', () => B.lombriz(), 'el niño', () => B.persona(), { a: 1, b: -1 },
            'Uno se alimenta gracias al otro, y el otro queda con menos.', 'La lombriz gana y el niño pierde, sin que ella lo mate: parasitismo.')],
        ['Usar lo mismo o comerse: competencia y depredación',
          xpMira('dibujo', 'Faltan dos relaciones en las que **no** hace falta vivir pegados: en una se necesita lo mismo y en la otra uno se come al otro.', { dib: dos, alto: 188 }, [
            ['El gavilán caza de día y la lechuza de noche, pero los dos comen los mismos ratones.', { k: 1 }],
            ['Lo que atrapa uno ya no lo come el otro: los dos pierden. Es competencia.', { t: 'a cada uno le toca menos' }],
            ['Competir no es pelear: basta con necesitar lo mismo cuando no alcanza para todos.', { t: 'competir no es pelear' }],
            ['La culebra mata a la rana y se la come: una gana y la otra pierde. Es depredación.', { k: 2 }],
            ['En el parasitismo también uno gana y otro pierde, pero el parásito no mata a su víctima.', { t: 'el depredador mata; el parásito no' }],
          ], 'Competencia: − y −, por usar lo mismo. Depredación: + y −, y el depredador mata a su presa.'),
          sig('Dos matas crecen tan juntas que a ninguna le llega suficiente luz. Pon lo que le pasa a **cada una**.', 'una mata', () => B.mata(), 'la otra mata', () => B.mata(), { a: -1, b: -1 },
            'Las dos necesitan lo mismo y no alcanza para ambas.', 'Las dos pierden por usar la misma luz: competencia, aunque no se toquen.')],
      ],
      'Suben y bajan': [
        ['Paso a paso: leer las dos curvas',
          simMira('ecosistemas-presa', 'En esta gráfica van juntas dos poblaciones de una reserva. Aprendamos a **leerla** año por año.', { d: 4, a: 0 }, [
            ['La línea que empieza arriba son los ratones; la que empieza abajo, los gavilanes.'],
            ['Con pocos gavilanes, los ratones crecen: en el año 3 llegan a su punto más alto.', { a: 3 }],
            ['Con tanta comida, los gavilanes sacan adelante más crías y empiezan a subir.', { a: 5 }],
            ['Los gavilanes llegan a su pico en el año 8, cinco años después que los ratones.', { a: 8 }],
            ['Para entonces quedan pocos ratones, y los gavilanes empiezan a bajar por hambre.', { a: 10 }],
            ['Con menos gavilanes, los ratones vuelven a subir y el ciclo se repite.', { a: 12 }],
          ], 'El depredador sigue a la presa con retraso: primero sube la comida y después quien se la come.')],
      ],
      'El límite': [
        ['Por qué una población deja de crecer',
          xpMira('dibujo', 'Ninguna población crece para siempre. Soltemos 10 **chigüiros** en una sabana con pasto y agua, y contémoslos cada año.', { dib: tope, v: { a: 0 }, alto: 184 }, [
            ['Al principio hay comida para todos: cada año nacen más de los que mueren.', { a: 3 }],
            ['Entre más hay, más crías nacen: la curva se empina.', { a: 6 }],
            ['Pero el pasto, el agua y el espacio empiezan a no alcanzar. Nacen menos y mueren más.', { a: 9 }],
            ['La población se queda cerca de un número y ya no sube.', { a: 12 }],
            ['Ese número es la capacidad de carga: lo máximo que el lugar sostiene por mucho tiempo.'],
          ], 'Capacidad de carga: lo máximo que un lugar sostiene. La fijan la comida, el agua y el espacio.'),
          xpHaz('dibujo', 'Vuelve a empezar y avanza los **años** hasta el primero en que la población ya llegó a su tope.', { dib: tope, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 12, paso: 1, et: 'año' }], metas: { a: 10 }, pista: 'Busca el primer año en que el número ya es igual al de la línea punteada.' },
          'En el año 10 llegan a 100 y de ahí no pasan: se acabó lo que el lugar puede dar.')],
        ['Una especie que llega de fuera',
          xpMira('dibujo', 'Una **especie invasora** es la que llega de otro lugar, casi siempre llevada por personas, y se multiplica sin control.', { dib: invade, v: { a: 0 }, alto: 184 }, [
            ['El pez león vivía en otros mares. Alguien lo soltó en el Caribe y hoy está en los arrecifes de Colombia.'],
            ['Aquí ningún animal lo reconoce como comida: no tiene depredadores que lo frenen.', { a: 2 }],
            ['Come peces pequeños sin parar, y los peces locales no saben huir de él.', { a: 5 }],
            ['Él se multiplica y los de aquí caen: los desplaza.', { a: 8 }],
            ['Pasó igual con los hipopótamos del río Magdalena: de 4 animales a más de 160.'],
            ['Invasora no es cualquier forastera: es la que crece sin freno y daña a las de aquí.'],
          ], 'Especie invasora: llega de fuera, no tiene quién la frene, crece rápido y desplaza a las especies locales.'),
          xpHaz('dibujo', 'Avanza los **años** hasta el primero en que ya hay más peces león que peces locales.', { dib: invade, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 8, paso: 1, et: 'años desde que llegó' }], metas: { a: 5 }, pista: 'Compara los dos números de abajo en cada año.' },
          'En cinco años la invasora ya supera a las locales: por eso hay que actuar apenas aparece.')],
      ],
      'Más difícil: cuando una relación sostiene a otra': [
        ['Si falta una especie',
          redMira('Usa una red para predecir qué pasa si **falta una especie**. Empieza siempre por sus vecinos directos.', { q: 0 }, [
            ['Mira dos cosas: quién se la comía y a quién se comía ella.'],
            ['Sin gavilán, a ratones y culebras nadie los caza desde arriba: aumentan.', { q: 5 }],
            ['Pero no para siempre: más ratones comen más pasto, y cuando falte, bajarán.'],
            ['Sin grillos, la rana pierde su única comida: es la que más sufre.', { q: 1 }],
            ['El ratón también comía grillos, pero le queda el pasto: baja menos.'],
            ['Regla: quien pierde su única comida cae más que quien tiene otras.', { q: 0 }],
          ], 'Al faltar una especie, primero cambian quien se la comía y lo que ella comía; después el cambio sigue por la red.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuántos caben y cuántos sobran',
          xpMira('dibujo', 'La cuenta que más se pide con la capacidad de carga: **cuántos caben** en un terreno y cuántos sobran.', { dib: caben, v: { h: 1 }, alto: 156 }, [
            ['Una hectárea es como una manzana de ciudad. En una de sabana hay pasto para 3 chigüiros.'],
            ['Con 6 hectáreas caben seis veces más: 6 por 3 son 18.', { h: 6 }],
            ['La sabana completa tiene 12 hectáreas: su capacidad de carga es 36.', { h: 12 }],
            ['Hoy se cuentan 44 chigüiros. Sobran 44 menos 36: son 8.', { hay: 44 }],
            ['Si nada cambia, el pasto no alcanza y la población bajará hacia 36.'],
          ], 'Capacidad de carga del terreno: los que caben por hectárea por el número de hectáreas. Lo que pase de ahí, sobra.'),
          xpHaz('dibujo', 'Cada hectárea sostiene 3 chigüiros. Ajusta las **hectáreas** para que quepan justo 27.', { dib: caben, v: { h: 2 }, alto: 206,
            manijas: [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hectáreas de sabana' }], metas: { h: 9 }, pista: 'Piensa cuántos grupos de 3 hacen falta.' },
          '$27 \\div 3 = 9$ hectáreas. Con menos terreno, parte de los 27 sobraría.')],
        ['Errores comunes sobre las relaciones',
          xpMira('dibujo', 'Primer error: creer que todo el que vive **encima de otro** le hace daño.', { dib: errEncima, alto: 180 }, [
            ['Las barbas de viejo cuelgan de las ramas. Se cree que le chupan la savia al árbol.', { k: 1 }],
            ['No tienen raíces dentro del árbol: toman el agua de la lluvia y del aire.', { k: 2 }],
            ['Solo usan la rama para estar altas y recibir luz. Al árbol le da igual.', { k: 3 }],
            ['Antes de decir «parásito», pregunta si el otro de verdad pierde algo.', { t: 'más y cero: comensalismo' }],
          ], 'Vivir sobre otro no es parasitarlo: si el otro no pierde nada, es comensalismo.'),
          simMira('ecosistemas-presa', 'Segundo error: creer que si se quitan los depredadores, a la presa le va **bien para siempre**.', { d: 6, a: 12 }, [
            ['Con gavilanes, los ratones suben y bajan sin llegar nunca al tope del lugar.'],
            ['Se cree que sin gavilanes los ratones vivirán tranquilos y sin límite.', { d: 0 }],
            ['Crecen, sí, pero solo hasta el tope: 100. Ahí los frena la falta de comida.', { a: 6 }],
            ['Ya no mueren cazados: mueren de hambre y enfermedad, y acaban con el pasto de todos.', { a: 12 }],
            ['El depredador no es el malo de la historia: mantiene a la presa lejos del hambre.'],
          ], 'Sin depredador, a la presa la frena el hambre. El depredador mantiene sana la población de su presa.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Dos especies solo compiten si se pelean'], ['Un parásito mata rápido a quien lo sostiene'], ['Una invasora crece porque aquí nadie la frena'], ['Sin depredadores, una presa crece sin límite']],
            pista: 'Recuerda al pez león y por qué se multiplicó tanto.' },
          'A la invasora le faltan los enemigos de su lugar de origen: por eso crece sin freno.')],
      ],
    },
    practica: {
      'Usar lo mismo o comerse: competencia y depredación': ['ecosistemas-signos'],
      'Paso a paso: leer las dos curvas': ['ecosistemas-presa'],
      'Por qué una población deja de crecer': ['ecosistemas-carga'],
      'Una especie que llega de fuera': ['ecosistemas-invasora'],
      'Si falta una especie': ['ecosistemas-vecinos'],
      'Paso a paso: cuántos caben y cuántos sobran': ['completa-solucion'],
      'Errores comunes sobre las relaciones': ['caza-error'],
    },
    cierre: 'Pregunta qué gana o pierde cada especie, mira el tope del lugar y sigue por la red el efecto de quien llega o de quien falta.',
  });
  xpSuma('icf-cn-ecosistemas-3', {
    'Paso a paso: leer las dos curvas': [
      simHaz('ecosistemas-presa', 'Llegaron 2 gavilanes. Mueve el **año** hasta el momento en que hay más gavilanes que nunca.',
        { v: { d: 2, a: 0 }, mueve: ['a'], hasta: c => c.g === c.maxG, sol: { a: 9 },
          predice: { q: 'Los ratones tienen su pico en el año 4. ¿Cuándo será el de los gavilanes?', ops: ['Antes', 'Ese mismo año', 'Después'], bien: 2, porque: 'Primero abunda la comida; las crías de gavilán llegan después.' } },
        'El pico de gavilanes llega en el año 9, cinco años después del de ratones: el depredador va con retraso.'),
      simHaz('ecosistemas-presa', 'Sin gavilanes hay 100 ratones. Sube los **gavilanes que llegan**, lo menos posible, hasta que los ratones nunca pasen de 70.',
        { v: { d: 0, a: 12 }, mueve: ['d'], hasta: (c, v) => v.d === 6, sol: { d: 6 } },
        'Con 6 gavilanes al comienzo, los ratones no pasan de 68: el depredador mantiene a la presa por debajo del tope.'),
    ],
    'Si falta una especie': [
      simHaz('ecosistemas-red', 'Quita al **gavilán** de la red y mira a sus vecinos.',
        { hasta: (c, v) => v.q === 5, sol: { q: 5 },
          predice: { q: 'Sin gavilanes, ¿qué les pasa primero a los ratones?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin su cazador mueren menos ratones: la población sube.' } },
        'Sin gavilán suben el ratón y la culebra, sus dos presas.'),
      simHaz('ecosistemas-red', 'Ahora busca la **especie** cuya falta deja a la rana sin su única comida.',
        { hasta: (c, v) => v.q === 1, sol: { q: 1 } },
        'Sin grillos la rana no tiene qué comer; el ratón, que también los comía, todavía tiene el pasto.'),
    ],
  });
}
;
//#archivo js/explora-det-icf-cn-electrico.js
// Lecciones muy detalladas del mundo «icf-cn-electrico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Electricidad y Magnetismo», para quien no sabe nada de física: cada palabra y cada unidad se explica antes de
// usarse, hay un ejemplo resuelto despacio antes de cada cuenta y casi todos los «Tu turno» se responden moviendo la escena.
// Trae cinco modelos de simulación propios (kit SIM, js/explora-simula.js). Ejemplos y cifras propios.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un cable por el que pasa corriente (rayitas que avanzan, más rápido con más corriente) o un cable quieto.
  const hilo = (d, I) => (I > 0.01 ? `<path class="xl la xv-fluye" d="${d}" style="animation-duration:${XPK.n(Math.max(0.22, 1.5 / I))}s"/>` : `<path class="xl lm" d="${d}"/>`);
  const pila = (K, x, y, rot) => K.r(x - 14, y - 14, 28, 28, 'fop', 0) + K.l(x - 14, y - 6, x + 14, y - 6) + K.l(x - 7, y + 6, x + 7, y + 6, 'gr') + (rot ? K.t(x - 20, y + 5, rot, 's', 'end') : '');
  const foco = (K, x, y, luz) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) +
    (luz > 0.01 ? `<circle class="xf fG sn" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` : '') + K.c(x, y, 13, luz > 0.01 ? 'fg' : 'fc');
  const hueco = (K, x, y) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) + K.c(x, y, 13, 'fn d');
  const zig = (K, x, y) => K.r(x - 30, y - 8, 60, 16, 'fop', 0) + K.pl([[x - 30, y], [x - 22, y - 8], [x - 10, y + 8], [x + 2, y - 8], [x + 14, y + 8], [x + 24, y - 8], [x + 30, y]], 'lf');
  const espira = (K, x, y, ry, rx = 6) => `<ellipse class="xl la" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;
  // Dos cuadros para una idea equivocada: a la izquierda lo que se cree y a la derecha lo que pasa.
  const marco = K => K.r(8, 8, 158, 150, 'fc', 10) + K.r(174, 8, 158, 150, 'fc', 10) + K.t(87, 26, 'se cree', 's tf') + K.t(253, 26, 'lo que pasa', 's to');
  const creencias = casos => (v, K) => {
    let h = marco(K);
    casos.forEach(([dib, cree, pasa], i) => {
      const op = clip(1 - Math.abs(v.p - (i + 1)));
      h += K.f(op, dib(K, 8, false) + K.t(170, 178, cree, 's') + K.f(v.r, dib(K, 174, true) + K.t(170, 198, pasa, 's to')));
    });
    return h;
  };

  // ============================================================================================ modelos de simulación
  // Dos bombillos y una pila de 12 V. El bombillo 1 es de 2 Ω; el 2 se cambia. En serie o en paralelo, y el 2 se puede quitar.
  SIM.modelos['electrico-dos'] = {
    alto: 170, v: { par: 0, R2: 2, q: 0 },
    mandos: { par: { min: 0, max: 1, paso: 1, et: 'Conexión: en serie (izq.) o en paralelo (der.)', rot: () => '' },
      R2: { min: 2, max: 10, paso: 4, et: 'Resistencia del bombillo 2 (Ω)' },
      q: { min: 0, max: 1, paso: 1, et: 'Bombillo 2: puesto (izq.) o quitado (der.)', rot: () => '' } },
    calc(v) {
      const par = v.par >= 0.5, q = v.q >= 0.5;
      if (!par) { const I = q ? 0 : 12 / (2 + v.R2); return { par, q, I1: I, I2: I, It: I, V1: I * 2, V2: I * v.R2 }; }
      const I2 = q ? 0 : 12 / v.R2;
      return { par, q, I1: 6, I2, It: 6 + I2, V1: 12, V2: q ? 0 : 12 };
    },
    dib(v, K, c) {
      const luz = (V, I) => Math.min(1, Math.sqrt(V * I / 72));
      let h = '';
      if (!c.par) {
        h += c.q ? '<path class="xl lm" d="M254 34 L300 34 L300 140 L52 140 L52 34 L226 34"/>' : hilo('M52 140 L52 34 L300 34 L300 140 Z', c.It);
        h += foco(K, 140, 34, luz(c.V1, c.I1)) + (c.q ? hueco(K, 240, 34) : foco(K, 240, 34, luz(c.V2, c.I2)));
        h += K.t(140, 70, `${simV(c.V1)} V`, 's') + K.t(140, 86, '2 Ω', 's tm') + K.t(240, 70, c.q ? 'quitado' : `${simV(c.V2)} V`, c.q ? 's tf' : 's') + K.t(240, 86, `${simV(v.R2)} Ω`, 's tm');
        h += K.t(150, 124, 'corriente', 's tm', 'end') + VV.num(196, 128, simV(c.It), 'A') + K.t(170, 162, 'en serie: un solo camino', 's tm');
      } else {
        h += hilo('M52 140 L52 34 L206 34 L206 140 Z', c.It);
        h += c.q ? '<path class="xl lm" d="M206 34 L304 34 L304 71"/><path class="xl lm" d="M304 103 L304 140 L206 140"/>' : hilo('M206 34 L304 34 L304 140 L206 140', c.I2);
        h += foco(K, 206, 87, luz(12, c.I1)) + (c.q ? hueco(K, 304, 87) : foco(K, 304, 87, luz(12, c.I2)));
        h += K.t(172, 74, '12 V', 's', 'end') + K.t(172, 90, '6 A', 's ta', 'end') + K.t(172, 106, '2 Ω', 's tm', 'end');
        h += K.t(272, 74, c.q ? 'quitado' : '12 V', c.q ? 's tf' : 's', 'end') + K.t(272, 90, `${simV(c.I2)} A`, 's ta', 'end') + K.t(272, 106, `${simV(v.R2)} Ω`, 's tm', 'end');
        h += K.t(112, 70, 'total', 's tm') + VV.num(112, 100, simV(c.It), 'A') + K.t(170, 162, 'en paralelo: un camino para cada uno', 's tm');
      }
      return h + pila(K, 52, 87, '12 V');
    },
    lee: (v, c) => (!c.par ? (c.q ? 'Camino abierto: no pasa corriente' : `$${simX(c.V1)}\\ \\text{V} + ${simX(c.V2)}\\ \\text{V} = 12\\ \\text{V}$`)
      : `$6\\ \\text{A} + ${simX(c.I2)}\\ \\text{A} = ${simX(c.It)}\\ \\text{A}$`),
    dice: (v, c) => (!c.par ? (c.q ? 'En serie, sin un bombillo el único camino queda abierto: se apagan los dos.' : 'Un solo camino: la misma corriente pasa por los dos y el voltaje se reparte.')
      : c.q ? 'El otro bombillo conserva su camino y sus 12 V: sigue encendido igual.' : 'Cada bombillo tiene su camino y recibe los 12 V; la pila entrega la suma.'),
  };

  // Un alambre de nicromo (cerca de 1 Ω por cada metro con 1 mm² de grosor) conectado a 6 V: R = largo ÷ grosor.
  SIM.modelos['electrico-alambre'] = {
    alto: 150, v: { L: 2, G: 2 },
    mandos: { L: { min: 1, max: 4, paso: 1, et: 'Largo del alambre (m)' }, G: { min: 1, max: 4, paso: 1, et: 'Grosor del alambre (mm²)' } },
    calc: v => ({ R: v.L / v.G, I: 6 * v.G / v.L }),
    dib(v, K, c) {
      const x0 = 40, w = v.L * 62, g = 5 + v.G * 4;
      let h = K.r(x0, 58 - g / 2, w, g, 'fg', g / 2) + hilo(`M${x0 + 5} 58 L${K.n(x0 + w - 5)} 58`, c.I);
      h += K.l(x0, 34, x0 + w, 34, 'lm') + K.l(x0, 29, x0, 39, 'lm') + K.l(x0 + w, 29, x0 + w, 39, 'lm') + K.t(Math.max(74, x0 + w / 2), 24, `${simV(v.L)} m de largo`, 's');
      h += K.t(x0 + w + 8, 62, `${simV(v.G)} mm²`, 's tm', 'start');
      h += K.t(92, 100, 'resistencia', 's tm') + VV.num(92, 132, simV(c.R), 'Ω', 'tf') + K.t(248, 100, 'con 6 V pasan', 's tm') + VV.num(248, 132, simV(c.I), 'A');
      return h;
    },
    lee: (v, c) => `$R = \\dfrac{\\text{largo}}{\\text{grosor}} = \\dfrac{${v.L}}{${v.G}} = ${simX(c.R)}\\ \\Omega$`,
    dice: (v, c) => (c.R >= 3 ? 'Largo y delgado: a los electrones les cuesta pasar. Resiste mucho.' : c.R <= 0.5 ? 'Corto y grueso: camino breve y ancho. Casi no resiste.'
      : 'Más largo, más resistencia; más grueso, menos resistencia.'),
  };

  // Una casa a 120 V: cada aparato enchufado (en paralelo) pide 4 A y el interruptor automático corta por encima de 15 A.
  // Un cortocircuito deja unos 0.1 Ω entre los dos cables: 120 ÷ 0.1 = 1 200 A.
  SIM.modelos['electrico-casa'] = {
    alto: 172, v: { n: 1, corto: 0 },
    mandos: { n: { min: 1, max: 5, paso: 1, et: 'Aparatos enchufados (4 A cada uno)' },
      corto: { min: 0, max: 1, paso: 1, et: 'Cables pelados: separados (izq.) o juntos (der.)', rot: () => '' } },
    calc(v) { const corto = v.corto >= 0.5, n = R(v.n), It = corto ? 1200 : 4 * n; return { corto, n, It, salta: It > 15 }; },
    dib(v, K, c) {
      const pasa = c.salta ? 0 : c.It;
      let h = hilo('M74 62 L96 62 L96 40 L310 40', pasa) + hilo('M74 98 L96 98 L96 120 L310 120', pasa);
      h += K.r(14, 50, 60, 60, 'fc', 8) + K.t(44, 66, 'caja', 's tm') + K.r(36, 74, 16, 28, c.salta ? 'ff' : 'fo', 4) + K.c(44, c.salta ? 94 : 82, 5, 'fk');
      for (let i = 0; i < 5; i++) {
        const x = 134 + i * 43, on = i < c.n;
        h += on && !c.salta ? hilo(`M${x} 40 L${x} 120`, 4) : `<path class="xl ls${on ? '' : ' d'}" d="M${x} 40 L${x} 120"/>`;
        h += K.r(x - 14, 66, 28, 28, on ? (c.salta ? 'fz' : 'fa') : 'fc d', 5) + (on ? K.t(x, 84, '4 A', 's') : '');
      }
      if (c.corto) h += K.l(110, 40, 110, 120, 'lf gr') + K.t(110, 30, 'corto', 's tf');
      h += K.t(170, 146, `piden ${simMil(c.It)} A · el cable aguanta 15 A`, 's');
      return h + K.t(170, 164, c.salta ? 'el interruptor automático cortó' : 'el interruptor deja pasar', c.salta ? 's tf' : 's to');
    },
    lee: (v, c) => (c.corto ? '$I = \\dfrac{120}{0.1} = 1\\,200\\ \\text{A}$' : `$${c.n} \\cdot 4 = ${c.It}\\ \\text{A}$`),
    dice: (v, c) => (c.corto ? 'Camino casi sin resistencia: la corriente se dispara y el interruptor corta al instante.'
      : c.salta ? 'Más de 15 A calentarían los cables: el interruptor automático corta el paso.' : `En paralelo cada aparato suma sus 4 A: van ${c.It} A de los 15 A que aguanta el cable.`),
  };

  // Ley de Coulomb con dos cargas: a 1 cuadro y con carga 1 la fuerza vale 720. F = 720 · q ÷ d².
  SIM.modelos['electrico-coulomb'] = {
    alto: 160, v: { d: 1, q: 1, s: 0 },
    mandos: { d: { min: 1, max: 4, paso: 1, et: 'Distancia entre las cargas (cuadros)' }, q: { min: 1, max: 3, paso: 1, et: 'Tamaño de la carga de la derecha' },
      s: { min: 0, max: 1, paso: 1, et: 'Signos: distintos (izq.) o iguales (der.)', rot: () => '' } },
    calc: v => ({ F: 720 * v.q / (v.d * v.d), rep: v.s >= 0.5 }),
    dib(v, K, c) {
      const x1 = 60, x2 = 60 + v.d * 56, len = 14 + 42 * Math.sqrt(c.F / 2160);
      let h = K.l(60, 96, 284, 96, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(60 + k * 56, 91, 60 + k * 56, 101, 'lm') + K.t(60 + k * 56, 116, k, 's tm')).join('') + K.t(338, 116, 'cuadros', 's tm', 'end');
      h += K.c(x1, 64, 13, 'ff') + K.t(x1, 69, '+', '') + K.c(x2, 64, 10 + v.q * 3, c.rep ? 'ff' : 'fa') + K.t(x2, 69, c.rep ? '+' : '−', '');
      h += K.t(x1, 16, 'carga 1', 's tm') + K.t(x2, 16, `carga ${simV(v.q)}`, 's tm');
      h += c.rep ? K.ar(x1, 34, x1 - len, 34, 'lg gr') + K.ar(x2, 34, x2 + len, 34, 'lg gr') : K.ar(x1, 30, x1 + len, 30, 'lg gr') + K.ar(x2, 40, x2 - len, 40, 'lg gr');
      return h + K.t(122, 146, 'fuerza', 's tm', 'end') + VV.num(170, 150, simMil(c.F), '', 'tg') + K.t(216, 146, c.rep ? 'se repelen' : 'se atraen', 's', 'start');
    },
    lee: (v, c) => `$\\dfrac{720 \\cdot ${v.q}}{${v.d} \\cdot ${v.d}} = ${simX(c.F)}$`,
    dice: v => (v.d === 1 && v.q === 1 ? 'A 1 cuadro y con carga 1, la fuerza es 720: es el punto de partida.'
      : `Distancia ${v.d}: se divide entre ${v.d * v.d}. Carga ${v.q}: se multiplica por ${v.q}.`),
  };

  // Inducción: un imán dentro de una bobina conectada a un bombillo. El brillo sigue a qué tan rápido cambia el campo:
  // rapidez del imán por su fuerza. Quieto, aunque sea fuerte: nada.
  SIM.modelos['electrico-induce'] = {
    alto: 172, v: { vel: 0, im: 1 },
    mandos: { vel: { min: 0, max: 3, paso: 1, et: 'Rapidez con que se mueve el imán (0: quieto)' }, im: { min: 1, max: 3, paso: 1, et: 'Fuerza del imán' } },
    calc: v => ({ luz: v.vel * v.im }),
    dib(v, K, c) {
      const luz = Math.min(1, c.luz / 9), g = 14 + v.im * 4, mueve = v.vel > 0.01;
      let h = `<g${mueve ? ` class="xv-vaiven" style="--a:66px;animation-duration:${K.n(1.5 / v.vel)}s"` : ''}>` + K.r(118, 70 - g / 2, 32, g, 'fa', 3) + K.r(150, 70 - g / 2, 32, g, 'ff', 3) + K.t(134, 75, 'S', 's') + K.t(166, 75, 'N', 's') + '</g>';
      for (let i = 0; i < 6; i++) h += espira(K, 150 + i * 14, 70, 28, 7);
      h += hilo('M220 42 L290 42 L290 57', c.luz) + hilo('M150 98 L150 118 L290 118 L290 83', c.luz) + foco(K, 290, 70, luz);
      h += K.t(66, 20, mueve ? 'el imán se mueve' : 'imán quieto', 's') + K.t(66, 36, `fuerza ${simV(v.im)}`, 's tm') + K.t(290, 24, c.luz > 0.01 ? 'prende' : 'apagado', c.luz > 0.01 ? 's tg' : 's tm');
      h += K.t(160, 146, 'brillo del bombillo', 's tm', 'end') + VV.num(190, 150, simV(c.luz), '', 'tg');
      return h + K.t(170, 166, mueve ? 'el campo dentro de la bobina cambia' : 'el campo dentro de la bobina no cambia', 's tm');
    },
    lee: (v, c) => (v.vel === 0 ? 'Sin cambio no hay corriente' : `Rapidez por fuerza: $${v.vel} \\cdot ${v.im} = ${simX(c.luz)}$`),
    dice: (v, c) => (v.vel === 0 ? 'El imán está quieto: el campo en la bobina no cambia y no hay corriente.'
      : c.luz >= 6 ? 'Imán fuerte y rápido: el campo cambia muchísimo y la corriente es grande.' : 'El imán se mueve: el campo en la bobina cambia y aparece corriente.'),
  };

  // =============================================================================================== 1 · circuitos
  {
    // Electrones en un cable y el agua de una tubería cerrada.
    const agua = (v, K) => {
      let h = K.r(20, 8, 300, 20, 'fc', 10);
      for (let i = 0; i < 9; i++) h += K.c(36 + i * 32 + 16 * v.m, 18, 4, 'fA');
      h += K.t(170, 44, 'cable de cobre: electrones sueltos', 's tm') + K.f(v.m, K.t(170, 60, 'si avanzan todos: corriente', 's ta'));
      h += K.f(v.a, '<path class="xl la xv-fluye" d="M60 76 L290 76 L290 136 L60 136 Z"/>' + K.c(60, 106, 15, 'fa') + K.r(280, 96, 20, 20, 'ff', 3) + K.t(175, 124, 'tubería cerrada', 's tm'));
      h += K.f(v.b, K.t(60, 158, 'bomba: empuja', 's ta') + K.t(60, 182, 'voltaje', 's ta') + K.t(60, 198, 'voltios, V', 's tm'));
      h += K.f(v.c, K.t(175, 100, 'agua que pasa', 's') + K.t(175, 182, 'corriente', 's') + K.t(175, 198, 'amperios, A', 's tm'));
      h += K.f(v.d, K.t(282, 158, 'parte estrecha', 's tf') + K.t(282, 182, 'resistencia', 's tf') + K.t(282, 198, 'ohmios, Ω', 's tm'));
      return h + K.f(v.e, K.t(170, 220, 'más empuje: más · más estrecho: menos', 's to'));
    };
    // Un circuito con un hueco donde se prueba un material.
    const COSA = [['hueco: solo aire', 0], ['alambre de cobre', 1], ['regla de plástico', 0]];
    const conduce = (v, K) => {
      const k = R(v.k), [nom, si] = COSA[k];
      let h = si ? hilo('M50 30 L290 30 L290 110 L50 110 Z', 2) : '<path class="xl lm" d="M200 30 L290 30 L290 110 L50 110 L50 30 L140 30"/>';
      h += pila(K, 50, 70) + foco(K, 290, 70, si ? 0.7 : 0) + (k === 1 ? K.r(138, 25, 64, 10, 'fg', 5) : k === 2 ? K.r(138, 23, 64, 14, 'fz', 3) : '');
      h += K.t(170, 56, nom, 's') + K.t(170, 86, si ? 'pasa corriente' : 'no pasa corriente', si ? 's to' : 's tf');
      h += K.f(v.n, K.t(170, 136, 'conductores: metales, agua con sal', 's to') + K.t(170, 154, 'aislantes: plástico, caucho, vidrio', 's tf'));
      h += K.f(v.f, K.r(60, 172, 130, 20, 'fz', 10) + K.r(48, 178, 154, 8, 'fg', 4) + K.t(212, 180, 'cobre por dentro,', 's tm', 'start') + K.t(212, 195, 'plástico por fuera', 's tm', 'start'));
      return h + K.f(v.g, K.t(170, 216, 'piel mojada: conduce. ¡Cuidado!', 's tf'));
    };
    const OBJETO = [['borrador de caucho', 0], ['pitillo de plástico', 0], ['cuchara de acero', 1], ['palo de madera seca', 0], ['botón de vidrio', 0]];
    // La ley de Ohm, una cuenta a la vez.
    const ohm = (v, K) => {
      let h = hilo('M60 20 L300 20 L300 70 L60 70 Z', 3) + pila(K, 60, 45) + zig(K, 180, 20);
      h += K.f(1 - v.a, K.t(180, 52, 'tres datos que van juntos', 's tm'));
      h += K.f(v.a, K.t(40, 50, '10 V', 's', 'end') + K.t(180, 42, '2 Ω', 's tf')) + K.f(v.b, K.t(180, 60, 'pasan 5 A', 's ta'));
      [84, 124, 164].forEach(y => { h += K.r(8, y, 324, 34, 'fc d', 10); });
      h += K.f(v.b, K.t(64, 105, 'corriente', 's tm') + K.t(214, 106, '10 V ÷ 2 Ω = 5 A', 'ta'));
      h += K.f(v.c, K.t(64, 145, 'voltaje', 's tm') + K.t(214, 146, '3 A × 4 Ω = 12 V', 'tg'));
      h += K.f(v.d, K.t(64, 185, 'resistencia', 's tm') + K.t(214, 186, '18 V ÷ 6 A = 3 Ω', 'tf'));
      return h + K.f(v.e, K.t(170, 216, 'doble resistencia: mitad de corriente', 's to'));
    };
    // En serie: el voltaje de la pila se reparte.
    const serie = (v, K) => {
      let h = hilo('M60 26 L300 26 L300 76 L60 76 Z', 2) + pila(K, 60, 51, '20 V') + zig(K, 140, 26) + zig(K, 230, 26) + K.t(140, 50, '3 Ω', 's tf') + K.t(230, 50, '7 Ω', 's tf');
      h += K.f(v.b, K.t(185, 68, 'pasan 2 A por las dos', 's ta'));
      h += K.f(v.a, K.t(170, 100, 'todo el camino: 3 + 7 = 10 Ω', 'tf')) + K.f(v.b, K.t(170, 122, 'corriente: 20 ÷ 10 = 2 A', 'ta'));
      h += K.r(40, 136, 260, 24, 'fc d', 4) + K.f(v.c, K.r(40, 136, 78, 24, 'fa', 4) + K.t(79, 153, '6 V', 's') + K.r(118, 136, 182, 24, 'fg', 4) + K.t(209, 153, '14 V', 's') + K.t(79, 176, '2 × 3', 's tm') + K.t(209, 176, '2 × 7', 's tm'));
      h += K.f(v.d, K.t(170, 196, '6 V + 14 V = 20 V: lo que da la pila', 's to'));
      return h + K.f(v.e, K.t(170, 214, 'más resistencia: más voltaje', 's tg'));
    };
    // En paralelo: cada rama recibe todo el voltaje y las corrientes se suman.
    const ramas = (v, K) => {
      let h = hilo('M60 24 L170 24 L170 94 L60 94 Z', 2) + hilo('M170 24 L290 24 L290 94 L170 94', 5) + pila(K, 60, 59, '20 V');
      h += K.r(160, 47, 20, 24, 'ff', 4) + K.t(152, 56, '10 Ω', 's tf', 'end') + K.r(280, 47, 20, 24, 'ff', 4) + K.t(272, 56, '4 Ω', 's tf', 'end');
      h += K.f(v.a, K.t(152, 74, '20 V', 's', 'end') + K.t(272, 74, '20 V', 's', 'end'));
      h += K.f(v.b, K.t(188, 64, '2 A', 's ta', 'start') + K.t(170, 120, 'rama de 10 Ω: 20 ÷ 10 = 2 A', 's'));
      h += K.f(v.c, K.t(308, 64, '5 A', 's ta', 'start') + K.t(170, 140, 'rama de 4 Ω: 20 ÷ 4 = 5 A', 's'));
      h += K.f(v.d, K.t(102, 50, 'total', 's tm') + K.t(102, 68, '7 A', 'tg') + K.t(170, 166, 'total: 2 A + 5 A = 7 A', 'tg'));
      return h + K.f(v.e, K.t(170, 192, 'otra rama: más corriente total', 's to'));
    };
    // Potencia y energía.
    const vatios = (v, K) => {
      let h = K.t(170, 20, 'potencia: energía en cada segundo', 's tm') + K.f(v.a, K.t(170, 42, 'potencia = voltaje × corriente', 'ta'));
      h += K.t(20, 69, 'nevera', 's', 'start') + K.r(84, 56, 240, 16, 'fc d', 8) + K.t(20, 97, 'estufa', 's', 'start') + K.r(84, 84, 240, 16, 'fc d', 8);
      h += K.f(v.b, K.r(84, 56, 32, 16, 'fa', 8) + K.t(124, 69, '120 V × 2 A = 240 W', 's', 'start'));
      h += K.f(v.c, K.r(84, 84, 240, 16, 'ff', 8) + K.t(204, 97, '120 V × 15 A = 1 800 W', 's'));
      h += K.f(v.d, K.t(170, 128, 'energía = potencia × tiempo', 'tg'));
      return h + K.f(v.e, K.r(50, 140, 240, 30, 'fg', 6) + K.t(170, 160, '240 W × 10 h = 2 400 Wh', 's') + K.t(170, 194, '2 400 Wh = 2.4 kWh', 'to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const mini = (K, x) => hilo(`M${x + 24} 56 L${x + 134} 56 L${x + 134} 116 L${x + 24} 116 Z`, 2) + pila(K, x + 24, 86);
    const errores = creencias([
      [(K, x, bien) => mini(K, x) + foco(K, x + 134, 86, 0.5) + K.t(x + 79, 48, 'salen 3 A', 's') + K.t(x + 79, 138, bien ? 'vuelven 3 A' : 'vuelven 0 A', bien ? 's to' : 's tf'),
        '«la corriente se gasta en el bombillo»', 'se gasta energía, no carga'],
      [(K, x, bien) => mini(K, x) + foco(K, x + 62, 56, bien ? 0.35 : 0.7) + foco(K, x + 112, 56, bien ? 0.35 : 0.1) + K.t(x + 84, 104, bien ? 'brillan igual' : 'el primero, más', bien ? 's to' : 's tf'),
        '«el más cercano a la pila brilla más»', 'en serie pasa la misma corriente'],
      [(K, x, bien) => hilo(`M${x + 24} 56 L${x + 84} 56 L${x + 84} 116 L${x + 24} 116 Z`, 2) + hilo(`M${x + 84} 56 L${x + 134} 56 L${x + 134} 116 L${x + 84} 116`, 2) + pila(K, x + 24, 86) + foco(K, x + 84, 86, 0.4) + foco(K, x + 134, 86, 0.4) +
        K.t(x + 79, 48, bien ? 'total: 12 A' : 'total: 6 A', 's') + K.t(x + 79, 138, bien ? 'cada rama: 6 A' : 'cada rama: 3 A', bien ? 's to' : 's tf'),
        '«en paralelo la corriente se reparte»', 'cada rama pide la suya: se suman'],
    ]);

    xpDetalla('icf-cn-electrico-1', {
      antes: [
        ['Desde cero: carga, corriente y agua',
          xpMira('dibujo', 'Tres palabras mandan en esta lección: **voltaje**, **corriente** y **resistencia**. Se entienden pensando en **agua**.', { dib: agua, v: { m: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
            ['En la lección del átomo viste que los electrones tienen carga negativa.', {}],
            ['En un cable de cobre hay electrones sueltos. Si avanzan todos, hay corriente.', { m: 1 }],
            ['Piénsalo como agua en una tubería cerrada: una bomba la empuja a dar la vuelta.', { a: 1 }],
            ['El empuje de la bomba es como el voltaje de la pila. Se mide en voltios.', { b: 1 }],
            ['El agua que pasa cada segundo es como la corriente. Se mide en amperios.', { c: 1 }],
            ['Una parte estrecha deja pasar menos: es la resistencia. Se mide en ohmios.', { d: 1 }],
            ['Con más empuje pasa más agua; con más estrechez pasa menos.', { e: 1 }],
          ], 'Voltaje (V): el empuje. Corriente (A): la carga que pasa cada segundo. Resistencia (Ω): lo que estorba.'),
          xpHaz('dibujo', 'Deja la llave en **estrechez 3** y busca el **empuje** con que pasan **4 litros** cada segundo.', {
            dib: (v, K) => { const q = v.E / v.S; return hilo('M60 22 L280 22 L280 86 L60 86 Z', q) + K.c(60, 54, 15, 'fa') + K.r(268, 42, 24, 24, 'ff', 3) + K.r(280 - (5 - v.S) * 2, 42, (5 - v.S) * 4, 24, 'fop', 0) + VV.num(170, 58, K.sig(q), 'L/s') + K.t(170, 76, 'agua que pasa', 's tm') + K.t(60, 106, `empuje ${v.E}`, 's ta') + K.t(280, 106, `estrechez ${v.S}`, 's tf'); },
            v: { E: 6, S: 2 }, metas: { E: 12, S: 3 }, alto: 214, lee: v => `$${v.E} \\div ${v.S} = ${simX(v.E / v.S)}$`, dice: () => 'Más empuje, más agua; más estrechez, menos agua. Con la corriente pasa igual.',
            manijas: [{ k: 'E', min: 2, max: 12, paso: 2, et: 'Empuje de la bomba' }, { k: 'S', min: 1, max: 4, paso: 1, et: 'Estrechez de la llave' }],
            pista: 'El agua que pasa es el empuje repartido entre la estrechez. Fija primero la llave.' }, '$12 \\div 3 = 4$: con más estrechez hace falta más empuje para que pase lo mismo.')],
      ],
      luego: {
        'Desde cero: qué es un circuito': [['Conductores y aislantes',
          xpMira('dibujo', 'No todos los materiales dejan pasar la carga. Los que sí son **conductores**; los que no, **aislantes**.', { dib: conduce, v: { k: 0, n: 0, f: 0, g: 0 }, alto: 224 }, [
            ['Un circuito con un hueco: el aire no deja pasar la carga y el bombillo no prende.', {}],
            ['Con un alambre de cobre en el hueco, prende. El cobre es un conductor.', { k: 1 }],
            ['Con una regla de plástico, no prende. El plástico es un aislante.', { k: 2 }],
            ['En un conductor los electrones se mueven fácil; en un aislante están amarrados.', { n: 1 }],
            ['Por eso un cable es cobre por dentro y plástico por fuera: el forro te protege.', { k: 1, f: 1 }],
            ['Tu cuerpo mojado también conduce: nunca toques un enchufe con las manos húmedas.', { g: 1 }],
          ], 'Conductores: metales y agua con sales. Aislantes: plástico, caucho, vidrio, madera seca y aire.'),
          xpHaz('dibujo', 'El circuito tiene un hueco. Prueba los objetos y deja puesto el que hace **prender** el bombillo.', {
            dib: (v, K) => { const [nom, si] = OBJETO[R(v.m)]; return (si ? hilo('M50 24 L290 24 L290 96 L50 96 Z', 2) : '<path class="xl lm" d="M200 24 L290 24 L290 96 L50 96 L50 24 L140 24"/>') + pila(K, 50, 60) + foco(K, 290, 60, si ? 0.7 : 0) + K.r(138, 17, 64, 14, si ? 'fg' : 'fz', 4) + K.t(170, 52, nom, 's') + K.t(170, 78, si ? 'el bombillo prende' : 'el bombillo no prende', si ? 's to' : 's tm'); },
            v: { m: 0 }, metas: { m: 2 }, alto: 190, dice: v => (OBJETO[R(v.m)][1] ? 'El metal deja pasar los electrones: el camino quedó cerrado.' : 'Ese material amarra sus electrones: el camino sigue abierto.'),
            manijas: [{ k: 'm', min: 0, max: 4, paso: 1, et: 'Objeto que se pone en el hueco', rot: () => '' }],
            pista: 'Busca el único objeto hecho de metal.' }, 'El acero es un metal: conduce y cierra el camino. Caucho, plástico, madera seca y vidrio son aislantes.')]],
        Ohm: [['El alambre también resiste',
          simMira('electrico-alambre', 'Todo alambre **resiste** un poco. Cuánto, depende de su **largo**, de su **grosor** y del metal.', { L: 1, G: 2 }, [
            ['Un alambre es un pasillo para los electrones: en el camino chocan con los átomos.', {}],
            ['Si el alambre es más largo, hay más choques en el camino: resiste más.', { L: 2 }],
            ['Con el doble de largo otra vez, el doble de resistencia otra vez.', { L: 4 }],
            ['Si es más grueso, hay más espacio para pasar: resiste menos.', { G: 4 }],
            ['Un alambre delgado es un pasillo angosto: resiste más.', { G: 1 }],
            ['Corto y grueso resiste muy poco; largo y delgado, mucho.', { L: 1, G: 4 }],
          ], 'Más largo: más resistencia. Más grueso: menos resistencia. El metal también cuenta.'),
          simHaz('electrico-alambre', 'Cambia el **largo** y el **grosor** hasta que el alambre resista **4 Ω**, lo máximo que puede.',
            { v: { L: 2, G: 2 }, hasta: c => simCasi(c.R, 4), sol: { L: 4, G: 1 },
              predice: { q: 'Para que resista más, el alambre debe quedar…', ops: ['largo y delgado', 'corto y grueso', 'largo y grueso'], bien: 0, porque: 'Largo: más camino con choques. Delgado: menos espacio para pasar.' } },
            'Un alambre largo y delgado resiste más que uno corto y grueso del mismo metal.')]],
        'Serie y paralelo': [
          ['Paso a paso: en serie el voltaje se reparte',
            xpMira('dibujo', 'En **serie** la pila tiene que empujar la carga por todas las resistencias, una tras otra. Su voltaje se **reparte**.', { dib: serie, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['En serie hay un solo camino: las resistencias se suman, como dos tramos estrechos seguidos.', {}],
              ['Con 3 y 7 ohmios, el camino completo resiste 10 ohmios.', { a: 1 }, '$3 + 7 = 10$'],
              ['La corriente sale de todo el camino: 20 voltios entre 10 ohmios son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['Cada resistencia gasta su parte del empuje: la corriente por su resistencia.', { c: 1 }, '$2 \\times 3 = 6$ y $2 \\times 7 = 14$'],
              ['Las partes suman lo que da la pila: 6 más 14 son 20 voltios.', { d: 1 }, '$6 + 14 = 20$'],
              ['La que más resiste se queda con más voltaje. Si son iguales, mitad y mitad.', { e: 1 }],
            ], 'En serie: resistencias que se suman, una sola corriente y un voltaje que se reparte entre todas.'),
            simHaz('electrico-dos', 'Los bombillos están **en serie** con 12 V. Cambia la **resistencia del bombillo 2** hasta que le toquen **9 V**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.V2, 9), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, su parte del voltaje…', ops: ['crece', 'no cambia', 'baja'], bien: 0, porque: 'En serie, el que más resiste se queda con más voltaje. Entre los dos suman 12 V.' } },
              'Con 2 Ω y 6 Ω pasan 1.5 A: al bombillo 1 le tocan 3 V y al 2, 9 V. Suman 12 V.')],
          ['Paso a paso: en paralelo la corriente se suma',
            xpMira('dibujo', 'En **paralelo** cada rama se calcula **por separado**, como si estuviera sola con la pila. Después se suma.', { dib: ramas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['En paralelo, cada rama va directo de un polo de la pila al otro.', {}],
              ['Por eso cada rama recibe el voltaje completo: aquí, 20 voltios cada una.', { a: 1 }],
              ['Cada rama se calcula sola con la ley de Ohm: 20 entre 10 son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['La otra rama resiste menos y deja pasar más: 20 entre 4 son 5 amperios.', { c: 1 }, '$20 \\div 4 = 5$'],
              ['La pila entrega las dos a la vez: 2 más 5 son 7 amperios.', { d: 1 }, '$2 + 5 = 7$'],
              ['Cada rama nueva abre otro camino: la corriente total crece.', { e: 1 }],
            ], 'En paralelo: el mismo voltaje en cada rama; cada corriente se calcula sola y la total es la suma.'),
            simHaz('electrico-dos', 'Los bombillos están **en paralelo**. Cambia la **resistencia del bombillo 2** hasta que la pila entregue **8 A** en total.',
              { v: { par: 1, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.It, 8), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, la corriente total…', ops: ['baja', 'sube', 'no cambia'], bien: 0, porque: 'Por su rama pasa menos y la del bombillo 1 no cambia: la suma baja.' } },
              'El bombillo 1 sigue con sus 6 A; el 2, con 6 Ω, deja pasar $12 \\div 6 = 2$ A. Total: 8 A.')],
          ['Quitar un bombillo',
            simMira('electrico-dos', 'Un bombillo se **quema** o se desenrosca. ¿Se apaga el otro? Depende de cómo estén conectados.', { par: 0, R2: 2, q: 0 }, [
              ['Un bombillo quemado es un hueco en el cable: por ahí ya no pasa la carga.', {}],
              ['En serie ese hueco corta el único camino: no pasa corriente por ninguno.', { q: 1 }],
              ['Así fallaban las luces de Navidad antiguas: una mala y se apagaba toda la tira.', {}],
              ['Ahora en paralelo, con los dos puestos: cada uno tiene su camino.', { par: 1, q: 0 }],
              ['Se quita uno: su rama queda abierta, pero la del otro sigue cerrada.', { q: 1 }],
              ['El que queda recibe los mismos 12 voltios y brilla igual. Así es tu casa.', {}],
            ], 'En serie, uno que falla apaga a todos. En paralelo, cada uno depende solo de su propio camino.'),
            simHaz('electrico-dos', 'Consigue que haya **un bombillo quitado** y que el otro siga **encendido**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['par', 'q'], hasta: (c, v) => v.q === 1 && c.I1 > 0, sol: { par: 1, q: 1 } },
              'Solo en paralelo: el bombillo que queda conserva su camino cerrado y sus 12 V.')],
        ],
        'Más difícil: agregar bombillos': [
          ['Cortocircuito e interruptor automático',
            simMira('electrico-casa', 'En una casa todo va en **paralelo**. Cada aparato suma corriente y un **interruptor automático** vigila el total.', { n: 1, corto: 0 }, [
              ['En la casa cada aparato se enchufa en paralelo: recibe 120 voltios y pide su corriente.', {}],
              ['Con dos aparatos, por el cable principal pasan las dos corrientes sumadas.', { n: 2 }],
              ['Con tres van 12 amperios. Este cable aguanta 15 sin calentarse de más.', { n: 3 }],
              ['Con cuatro pedirían 16: el interruptor automático salta y corta todo.', { n: 4 }],
              ['Un fusible hace lo mismo: es un hilo delgado que se derrite y abre el camino.', { n: 1 }],
              ['Cortocircuito: los dos cables se tocan sin pasar por un aparato. Casi no hay resistencia.', { corto: 1 }],
              ['La corriente se dispara y el interruptor corta al instante. Sin él, habría un incendio.', {}],
            ], 'Más aparatos en paralelo: más corriente total. El interruptor automático o el fusible cortan antes de que el cable se queme.'),
            simHaz('electrico-casa', 'Enchufa **aparatos** de 4 A, uno por uno, hasta que el interruptor automático **salte**.',
              { v: { n: 1, corto: 0 }, mueve: ['n'], hasta: c => c.salta, sol: { n: 4 },
                predice: { q: 'Al enchufar más aparatos, la corriente total…', ops: ['aumenta', 'se reparte y queda igual', 'disminuye'], bien: 0, porque: 'Cada aparato abre otro camino en paralelo y suma sus 4 A al total.' } },
              'Con cuatro aparatos se piden 16 A, más de los 15 A que aguanta el cable: el interruptor corta.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Tres ideas sobre los circuitos que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
              ['Primera idea: la corriente se gasta en el bombillo y por eso no vuelve.', { p: 1 }],
              ['No: por el cable de regreso vuelve la misma corriente. Lo que se gasta es energía.', { r: 1 }],
              ['Segunda idea: en serie, el bombillo más cercano a la pila brilla más.', { p: 2, r: 0 }],
              ['No: por un solo camino pasa la misma corriente. Dos bombillos iguales brillan igual.', { r: 1 }],
              ['Tercera idea: en paralelo la corriente de la pila se reparte y no aumenta.', { p: 3, r: 0 }],
              ['No: cada rama pide su propia corriente y la pila entrega la suma.', { r: 1 }],
            ], 'La corriente no se gasta: vuelve toda. En serie es la misma en todos; en paralelo, las ramas se suman.'),
            xpHaz('dibujo', 'De la pila salen **4 A** hacia el bombillo. Pon lo que marca el medidor del cable de **regreso**.', {
              dib: (v, K) => hilo('M60 24 L280 24 L280 104 L60 104 Z', 4) + pila(K, 60, 64) + foco(K, 280, 64, 0.6) + K.c(170, 24, 16, 'fc') + K.t(170, 29, '4 A', 's') + K.c(170, 104, 16, 'fc') + K.t(170, 109, `${v.r} A`, 's ta') + K.t(170, 56, 'ida', 's tm') + K.t(170, 80, 'regreso', 's tm'),
              v: { r: 2 }, metas: { r: 4 }, alto: 190, dice: v => (v.r === 4 ? 'Entra y sale la misma corriente: el bombillo se queda con energía, no con carga.' : 'Si volviera otra cantidad, la carga se amontonaría o saldría de la nada.'),
              manijas: [{ k: 'r', min: 0, max: 6, paso: 1, et: 'Corriente en el cable de regreso (A)' }],
              pista: 'La carga no se queda en el bombillo ni aparece en él: solo lo atraviesa.' }, 'Vuelven los mismos 4 A. El bombillo transforma energía en luz y calor; la carga sigue su camino.')],
        ],
      },
      previo: {
        Ohm: [['Paso a paso: la ley de Ohm despacio',
          xpMira('dibujo', 'La **ley de Ohm** une voltaje, corriente y resistencia. Con **dos** de los datos se halla el **tercero**.', { dib: ohm, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Los tres datos van juntos: el empuje, lo que pasa y lo que estorba.', {}],
            ['Una pila de 10 voltios empuja la carga por una resistencia de 2 ohmios.', { a: 1 }],
            ['Para la corriente se reparte el empuje: 10 entre 2 son 5 amperios.', { b: 1 }, '$10 \\div 2 = 5$'],
            ['Si falta el voltaje, multiplica: 3 amperios por 4 ohmios piden 12 voltios.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Si falta la resistencia, divide el voltaje entre la corriente: 18 entre 6 son 3 ohmios.', { d: 1 }, '$18 \\div 6 = 3$'],
            ['Misma pila y doble resistencia: pasa la mitad de la corriente.', { e: 1 }],
          ], 'Corriente = voltaje ÷ resistencia. Voltaje = corriente × resistencia. Resistencia = voltaje ÷ corriente.'),
          xpHaz('casillas', 'Completa el dato que falta en cada circuito.', { filas: [{ tex: '$15$ V en $3$ Ω: corriente', r: '5 A' }, { tex: '$2$ A por $8$ Ω: voltaje', r: '16 V' }, { tex: '$30$ V y $6$ A: resistencia', r: '5 Ω' }], fichas: ['5 A', '16 V', '5 Ω', '45 A', '4 V', '180 Ω'], pista: 'Para la corriente y para la resistencia se divide el voltaje; para el voltaje se multiplica.' }, '$15 \\div 3 = 5$, $2 \\times 8 = 16$ y $30 \\div 6 = 5$.')]],
        'Serie y paralelo': [['Paso a paso: un camino o dos',
          simMira('electrico-dos', 'Dos bombillos se pueden conectar de **dos maneras**. Mira qué cambia al pasar de una a la otra.', { par: 0, R2: 2, q: 0 }, [
            ['En serie los dos bombillos van uno tras otro, en un solo camino.', {}],
            ['La carga no puede desviarse: por los dos pasa la misma corriente, 3 amperios.', {}],
            ['Si el bombillo 2 resiste más, pasa menos corriente, pero sigue siendo la misma en los dos.', { R2: 6 }],
            ['En paralelo, cada bombillo tiene su propio camino de ida y vuelta a la pila.', { par: 1, R2: 2 }],
            ['Cada uno queda conectado directo a la pila: recibe los 12 voltios completos.', {}],
            ['La pila alimenta dos caminos a la vez: entrega la suma de las dos corrientes.', { R2: 6 }],
          ], 'En serie: un camino y la misma corriente. En paralelo: un camino para cada uno y el mismo voltaje.'),
          simHaz('electrico-dos', 'Pasa el circuito de serie a **paralelo** y mira cuántos voltios recibe cada bombillo.',
            { v: { par: 0, R2: 2, q: 0 }, mueve: ['par'], hasta: (c, v) => v.par === 1, sol: { par: 1 },
              predice: { q: 'Al pasar a paralelo, cada bombillo recibe…', ops: ['los 12 V completos', 'la mitad: 6 V', 'menos de 6 V'], bien: 0, porque: 'Cada rama va directo de un polo de la pila al otro: recibe todo su voltaje.' } },
            'En serie se repartían los 12 V; en paralelo cada bombillo recibe los 12 V y brilla más.')]],
        Potencia: [['Paso a paso: vatios y kilovatios hora',
          xpMira('dibujo', 'La **potencia** dice qué tan rápido gasta energía un aparato. Con el **tiempo** de uso sale lo que cobra el recibo.', { dib: vatios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['La potencia es la energía que usa un aparato en cada segundo. Se mide en vatios, W.', {}],
            ['Se calcula multiplicando el voltaje por la corriente que pide el aparato.', { a: 1 }],
            ['Una nevera pide 2 amperios a 120 voltios: 240 vatios.', { b: 1 }, '$120 \\times 2 = 240$'],
            ['Una estufa pide 15 amperios: 1 800 vatios. Usa la energía mucho más rápido.', { c: 1 }, '$120 \\times 15 = 1\\,800$'],
            ['La energía gastada es la potencia por el tiempo encendido: vatios por horas.', { d: 1 }],
            ['La nevera, en 10 horas: 2 400 vatios hora. Mil de esos son un kilovatio hora.', { e: 1 }, '$240 \\times 10 = 2\\,400$'],
          ], 'Potencia (W) = voltaje × corriente. Energía (Wh) = potencia × horas. 1 kWh = 1 000 Wh.'),
          xpHaz('dibujo', 'Un bombillo de **25 W** queda encendido. Mueve las **horas** hasta que gaste justo **1 kWh**.', {
            dib: (v, K) => { const e = 25 * v.h; return foco(K, 50, 50, 0.5) + K.t(50, 90, '25 W', 's') + K.r(100, 36, 220, 22, 'fc', 6) + K.r(100, 36, Math.min(220, e / 2500 * 220), 22, 'fg', 6) + K.l(188, 28, 188, 66, 'lf') + K.t(188, 82, '1 kWh', 's tf') + K.t(210, 108, `25 W × ${v.h} h = ${simMil(e)} Wh`, 's'); },
            v: { h: 10 }, metas: { h: 40 }, alto: 184, lee: v => `$25 \\cdot ${v.h} = ${25 * v.h}\\ \\text{Wh}$`,
            manijas: [{ k: 'h', min: 10, max: 100, paso: 10, et: 'Horas encendido' }],
            pista: 'Un kilovatio hora son mil vatios hora: busca cuántas horas hacen falta para juntarlos.' }, '$25 \\times 40 = 1\\,000$ Wh, que es 1 kWh.')]],
      },
      practica: {
        Ohm: ['electrico-pilas-ohm'],
        'El alambre también resiste': ['electrico-alambre-justo'],
        'Paso a paso: en serie el voltaje se reparte': ['electrico-serie-reparto'],
        'Paso a paso: en paralelo la corriente se suma': ['electrico-paralelo-agujas'],
        'Quitar un bombillo': ['electrico-quita-uno'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Camino cerrado y ley de Ohm; en serie se reparte el voltaje, en paralelo se suman las corrientes; energía = potencia × tiempo.',
    });
  }

  // ========================================================================================== 2 · cargas e imanes
  {
    // Un átomo de tres protones: gana o pierde electrones.
    const atomo = (v, K) => {
      const n = R(v.e), neta = 3 - n;
      let h = K.c(96, 92, 62, 'fn d') + K.c(96, 92, 24, 'ff') + K.t(96, 97, '3 +', '');
      [90, 210, 330, 30].slice(0, n).forEach(g => { const [x, y] = K.at(96, 92, 62, g); h += K.c(x, y, 9, 'fA') + K.t(x, y + 4, '−', 's tc'); });
      h += K.t(254, 40, 'protones: 3', 's tf') + K.t(254, 60, `electrones: ${n}`, 's ta');
      h += K.f(v.a, K.r(200, 74, 108, 34, neta ? 'fg' : 'fo', 8) + K.t(254, 96, neta === 0 ? 'neutro' : `carga ${neta > 0 ? '+' : '−'}${Math.abs(neta)}`, ''));
      h += K.f(v.b, K.t(96, 182, 'núcleo: no se mueve', 's tm') + K.t(254, 134, 'electrones:', 's tm') + K.t(254, 150, 'se pueden mudar', 's tm'));
      return h + K.f(v.c, K.t(170, 206, 'cargar: quitar o poner electrones', 's to'));
    };
    // Un globo y un paño de lana: tres electrones cambian de dueño.
    const frota = (v, K) => {
      let h = K.c(86, 86, 44, 'fa') + K.l(86, 130, 86, 154, 'lm') + K.t(86, 26, 'globo', 's') + K.r(206, 52, 100, 68, 'fg', 14) + K.t(256, 26, 'paño de lana', 's');
      h += K.t(86, 112, '+ − + − + −', 's tm') + K.t(256, 106, '+ − + − + −', 's tm');
      for (let i = 0; i < 3; i++) { const f = clip(v.n - i), x = K.lerp(228 + i * 28, 62 + i * 24, f), y = 72 - 26 * Math.sin(Math.PI * f); h += K.c(x, y, 7, 'fA') + K.t(x, y + 4, '−', 's tc'); }
      h += K.f(v.a, K.r(46, 162, 80, 26, 'fa', 8) + K.t(86, 180, 'carga −3', ''));
      h += K.f(v.b, K.r(216, 162, 80, 26, 'ff', 8) + K.t(256, 180, 'carga +3', ''));
      return h + K.f(v.c, K.t(170, 212, 'suma: −3 + 3 = 0. No se creó carga', 's to'));
    };
    // Un papelito neutro frente a un globo negativo: sus cargas se acomodan.
    const neutro = (v, K) => {
      const dx = -66 * v.m, x0 = 220 + dx;
      let h = K.f(v.g, K.c(70, 84, 40, 'fa') + [[52, 74], [88, 70], [60, 102], [90, 100], [72, 86]].map(([x, y]) => K.t(x, y, '−', '')).join('') + K.t(72, 144, 'globo negativo', 's ta'));
      h += K.r(x0, 60, 70, 48, 'fc', 4) + K.t(x0 + 35, 50, 'papel neutro', 's');
      [[20, 46], [46, 22], [30, 54]].forEach(([p, q], i) => { const y = 76 + i * 14; h += K.t(x0 + K.lerp(p, 11, v.s), y, '+', 's tf') + K.t(x0 + K.lerp(q, 59, v.s), y, '−', 's ta'); });
      h += K.f(v.f * (1 - v.m), K.ar(x0 - 4, 78, x0 - 50, 78, 'lo gr') + K.ar(x0 + 74, 92, x0 + 94, 92, 'lf'));
      h += K.f(v.f, K.t(170, 168, 'atracción: de cerca, fuerte', 's to') + K.t(170, 186, 'repulsión: de lejos, débil', 's tf'));
      return h + K.f(v.c, K.t(170, 208, 'el papel sigue neutro: solo se acomodó', 's tg') + K.t(170, 226, 'así se pega un globo a la pared', 's tm'));
    };
    // Un imán de barra y su campo.
    const LINEAS = ['M224 84 C250 30 90 30 116 84', 'M230 90 C310 0 30 0 110 90', 'M224 108 C250 162 90 162 116 108', 'M230 102 C310 192 30 192 110 102'];
    const barra = (K, y) => K.r(110, y, 60, 24, 'fa', 3) + K.r(170, y, 60, 24, 'ff', 3) + K.t(140, y + 17, 'S', '') + K.t(200, y + 17, 'N', '');
    const brujula = (K, x, y, g, r = 10) => K.c(x, y, r, 'fc') + K.ar(...K.at(x, y, r - 3, g + 180), ...K.at(x, y, r - 3, g), 'lf');
    const campo = (v, K) => {
      let h = K.f(v.a, '<ellipse class="xf fn d" cx="170" cy="96" rx="156" ry="84"/>' + K.t(300, 26, 'campo', 's tm'));
      h += K.f(v.b, LINEAS.map(d => `<path class="xl lm" d="${d}"/>`).join('') + K.ar(178, 43.5, 164, 43.5, 'lm') + K.ar(178, 148.5, 164, 148.5, 'lm'));
      h += K.f(v.e, LINEAS.map(d => `<path class="xl lg d gr" d="${d}"/>`).join(''));
      h += barra(K, 84) + K.f(v.c, K.t(262, 126, 'fuerte', 's tf') + K.t(78, 126, 'fuerte', 's tf'));
      h += K.f(v.d, brujula(K, 262, 96, 0) + brujula(K, 78, 96, 0) + brujula(K, 170, 22.5, 180) + brujula(K, 170, 169.5, 180));
      return h + K.f(v.e, K.t(170, 198, 'limaduras de hierro: dibujan las líneas', 's tg'));
    };
    // De Oersted al electroimán: n vueltas, c interruptor cerrado.
    const electro = (v, K) => {
      const n = R(v.n), on = v.c >= 0.5, clips = on && v.b > 0.5 ? (n >= 8 ? 6 : 3) : 0, w = on ? 2 : 0;
      let h = (v.o > 0.5 ? hilo('M20 22 L160 22', 3) : K.l(20, 22, 160, 22, 'lm gr')) + K.c(90, 46, 12, 'fc') + K.ar(...K.at(90, 46, 9, 180 - 90 * v.o), ...K.at(90, 46, 9, -90 * v.o), 'lf');
      h += K.t(250, 26, 'cable recto y brújula', 's tm') + K.f(v.o, K.t(250, 44, 'con corriente: la aguja gira', 's tg'));
      h += K.f(v.b, K.r(84, 106, 192, 12, 'fz', 4) + K.t(56, 150, 'clavo de', 's tm') + K.t(56, 164, 'hierro', 's tm'));
      let bob = '';
      for (let i = 0; i < n; i++) bob += espira(K, 112 + i * 136 / (n - 1), 112, 18);
      bob += hilo('M112 130 L112 178 L160 178', w) + hilo('M248 130 L248 150', w) + hilo('M248 166 L248 178 L180 178', w) + (on ? hilo('M248 150 L248 166', w) : K.l(248, 150, 261, 163));
      bob += K.l(160, 168, 160, 188) + K.l(180, 172, 180, 184, 'gr') + K.t(180, 86, `${n} vueltas`, 's ta') + K.t(266, 162, on ? 'cerrado' : 'abierto', on ? 's to' : 's tm', 'start');
      h += K.f(v.a, bob);
      for (let i = 0; i < clips; i++) h += K.r(280, 104 + i * 12, 8, 10, 'fg', 3);
      return h + K.f(v.b, K.t(296, 202, `${clips} clips`, 's'));
    };
    // Un generador: agua, turbina, imán que gira y bobina.
    const genera = (v, K) => {
      const gira = v.c > 0.5, luz = v.d > 0.5;
      let h = `<g${gira ? ' class="xv-gira" style="--t:1.4s"' : ''}>${K.r(190, 122, 22, 20, 'fa', 3) + K.r(212, 122, 22, 20, 'ff', 3)}</g>` + K.t(212, 168, 'imán', 's tm');
      for (let i = 0; i < 4; i++) h += espira(K, 258 + i * 10, 132, 22, 5);
      h += K.t(273, 176, 'bobina', 's tm') + hilo('M258 110 L258 44 L288 44', luz ? 3 : 0) + hilo('M288 154 L326 154 L326 44 L320 44', luz ? 3 : 0) + foco(K, 304, 44, luz ? 0.8 : 0);
      h += K.f(v.a, K.r(8, 30, 56, 50, 'fa', 4) + K.t(36, 22, 'represa', 's ta') + K.t(36, 60, 'agua', 's') + '<path class="xl la gr" d="M64 70 L92 112"/>');
      h += K.f(v.b, `<g${v.b > 0.5 ? ' class="xv-gira" style="--t:2s"' : ''}>${K.c(110, 132, 24, 'fn') + [0, 45, 90, 135].map(a => K.l(...K.at(110, 132, 24, a), ...K.at(110, 132, 24, a + 180), 'la')).join('')}</g>` + K.t(110, 176, 'turbina', 's tm'));
      h += K.f(v.c, K.l(134, 132, 190, 132, 'gr') + K.t(162, 122, 'eje', 's tm'));
      h += K.f(v.d, K.t(212, 92, 'corriente', 's to'));
      h += K.f(v.e, K.t(96, 200, 'dinamo: lo mueve la rueda', 's tg') + K.t(254, 200, 'molino: el viento', 's tg'));
      return h + K.f(v.f, K.t(170, 222, 'movimiento → imán que gira → corriente', 's to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const bob4 = (K, x) => [0, 1, 2, 3].map(i => espira(K, x + 50 + i * 10, 84, 22, 5)).join('') + K.pl([[x + 50, 62], [x + 124, 62], [x + 124, 71]]) + K.pl([[x + 80, 106], [x + 124, 106], [x + 124, 97]]);
    const errores = creencias([
      [(K, x, bien) => K.c(x + 30, 58, 9, 'ff') + K.c(x + 62, 58, 9, 'fa') + K.t(x + 112, 62, 'fuerza 100', 's') + K.c(x + 30, 104, 9, 'ff') + K.c(x + 94, 104, 9, 'fa') + K.t(x + 79, 138, bien ? 'al doble: fuerza 25' : 'al doble: fuerza 50', bien ? 's to' : 's tf'),
        '«al doble de distancia, la mitad»', 'al doble: se divide entre 4'],
      [(K, x, bien) => K.r(x + 34, 76, 44, 16, 'ff', 3) + bob4(K, x) + foco(K, x + 124, 84, bien ? 0 : 0.6) + K.t(x + 79, 138, bien ? 'quieto: apagado' : 'quieto: prende', bien ? 's to' : 's tf'),
        '«un imán fuerte y quieto da corriente»', 'sin cambio no hay corriente'],
      [(K, x, bien) => K.r(x + 22, 72, 44, 22, 'ff', 3) + K.t(x + 44, 88, 'imán', 's') + K.r(bien ? x + 104 : x + 68, 64, 26, 38, 'fz', 4) + K.t(x + 79, 138, bien ? 'el aluminio no se pega' : 'el aluminio se pega', bien ? 's to' : 's tf'),
        '«un imán atrae cualquier metal»', 'solo hierro, níquel y cobalto'],
    ]);

    xpDetalla('icf-cn-electrico-2', {
      antes: [
        ['Desde cero: de qué está hecha la carga',
          xpMira('dibujo', 'Toda la materia está hecha de átomos, y en cada átomo hay cargas **positivas** y **negativas**.', { dib: atomo, v: { e: 3, a: 0, b: 0, c: 0 }, alto: 214 }, [
            ['En la lección del átomo viste protones, con carga positiva, y electrones, con carga negativa.', {}],
            ['Con tantos electrones como protones, las cargas se compensan: el átomo es neutro.', { a: 1 }],
            ['Los protones están amarrados en el núcleo. Los electrones de afuera sí se pueden mudar.', { b: 1 }],
            ['Si pierde un electrón, sobra un positivo: queda con carga positiva.', { e: 2 }],
            ['Si gana uno, sobra un negativo: queda con carga negativa.', { e: 4 }],
            ['Cargar un objeto es eso: quitarle o ponerle electrones. Los protones no se mueven.', { c: 1 }],
          ], 'Neutro: igual número de positivas y negativas. Cargado: le sobran o le faltan electrones.'),
          xpHaz('dibujo', 'Un objeto tiene **6 protones**. Mueve sus **electrones** hasta dejarlo con carga **−2**.', {
            dib: (v, K) => { let h = K.t(24, 38, 'protones', 's tm', 'start') + K.t(24, 78, 'electrones', 's tm', 'start'); for (let i = 0; i < 6; i++) h += K.c(112 + i * 24, 34, 9, 'ff') + K.t(112 + i * 24, 38, '+', 's'); for (let i = 0; i < v.e; i++) h += K.c(112 + i * 24, 74, 9, 'fA') + K.t(112 + i * 24, 78, '−', 's tc'); const q = 6 - v.e; return h + K.t(170, 116, `carga neta: ${q === 0 ? '0 (neutro)' : (q > 0 ? '+' : '−') + Math.abs(q)}`, 'b'); },
            v: { e: 6 }, metas: { e: 8 }, alto: 190, dice: v => (v.e > 6 ? 'Le sobran electrones: la carga es negativa.' : v.e < 6 ? 'Le faltan electrones: la carga es positiva.' : 'Tantos electrones como protones: neutro.'),
            manijas: [{ k: 'e', min: 3, max: 9, paso: 1, et: 'Electrones del objeto' }],
            pista: 'Carga negativa quiere decir que hay más electrones que protones. ¿Cuántos más?' }, 'Con 8 electrones y 6 protones sobran dos negativos: carga −2.')],
      ],
      luego: {
        'Desde cero: la carga eléctrica': [
          ['Cargar por frotamiento',
            xpMira('dibujo', 'Al **frotar** dos materiales, algunos electrones pasan de uno al otro. Mira un globo y un paño de lana.', { dib: frota, v: { n: 0, a: 0, b: 0, c: 0 }, alto: 222 }, [
              ['Un globo y un paño de lana empiezan neutros: cada uno con sus cargas en equilibrio.', {}],
              ['Al frotarlos se tocan muy de cerca, y un electrón salta de la lana al globo.', { n: 1 }],
              ['El globo agarra los electrones con más fuerza: por eso van en ese sentido.', { n: 3 }],
              ['El globo queda con electrones de más: carga negativa.', { a: 1 }],
              ['A la lana le faltan esos mismos electrones: queda positiva, en la misma cantidad.', { b: 1 }],
              ['No se creó carga: solo cambió de dueño. La suma sigue siendo cero.', { c: 1 }],
            ], 'Frotar no crea carga: pasa electrones de un cuerpo al otro. Uno queda negativo y el otro, igual de positivo.'),
            xpHaz('dibujo', 'Una regla se frota con un trapo y a la regla llegan **5 electrones**. Pon la carga con que queda el **trapo**.', {
              dib: (v, K) => { const s = v.t - 5, sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x); return K.r(30, 30, 130, 26, 'fa', 4) + K.t(95, 48, 'regla: −5', '') + K.r(200, 22, 100, 44, 'fg', 12) + K.t(250, 49, `trapo: ${sg(v.t)}`, '') + K.t(170, 100, `suma de las dos cargas: ${sg(s)}`, s ? 's tf' : 's to') + K.t(170, 122, 'antes de frotar, la suma era 0', 's tm'); },
              v: { t: 0 }, metas: { t: 5 }, alto: 194, dice: v => (v.t === 5 ? 'Lo que ganó la regla lo perdió el trapo: la suma sigue en cero.' : 'Antes de frotar la suma era cero. Frotar no crea ni destruye carga.'),
              manijas: [{ k: 't', min: -6, max: 6, paso: 1, et: 'Carga del trapo', rot: v => (v.t > 0 ? '+' : v.t < 0 ? '−' : '') + Math.abs(v.t) }],
              pista: 'Los electrones que llegaron a la regla salieron del trapo. ¿Qué le sobra ahora al trapo?' }, 'El trapo perdió 5 electrones: le sobran 5 positivas. Queda en +5 y la suma sigue en cero.')],
          ['Por qué atrae a lo neutro',
            xpMira('dibujo', 'Un objeto cargado atrae también a uno **neutro**, como un papelito. No es magia: las cargas del papel se **acomodan**.', { dib: neutro, v: { g: 0, s: 0, f: 0, m: 0, c: 0 }, alto: 234 }, [
              ['Un papelito es neutro: tiene igual cantidad de cargas positivas y negativas, revueltas.', {}],
              ['Se acerca un globo con carga negativa. Las cargas del papel lo sienten.', { g: 1 }],
              ['Las negativas del papel se corren hacia el lado lejano; las positivas quedan cerca.', { s: 1 }],
              ['El globo atrae a las positivas, que están cerca, y repele a las negativas, que están lejos.', { f: 1 }],
              ['Más cerca, más fuerza: la atracción gana y el papel salta hacia el globo.', { m: 1 }],
              ['El papel sigue neutro: solo se acomodó. Igual se pega a la pared un globo frotado.', { c: 1 }],
            ], 'Un objeto cargado atrae a uno neutro porque las cargas del neutro se acomodan: las contrarias quedan más cerca.'),
            xpHaz('dibujo', 'Ahora se acerca una barra **positiva** a una bolita neutra. Acomoda las cargas **negativas** de la bolita como quedan.', {
              dib: (v, K) => { const k = v.k; let h = K.r(30, 38, 26, 74, 'ff', 4) + [56, 80, 104].map(y => K.t(43, y, '+', '')).join('') + K.t(43, 26, 'barra', 's') + K.c(226, 75, 40, 'fc') + K.t(226, 26, 'bolita neutra', 's'); [0, 1, 2].forEach(i => { const y = 59 + i * 20, d = k === 0 ? (i % 2 ? 9 : -9) : 0; h += K.t(226 - 24 * k + d, y, '−', 'ta') + K.t(226 + 24 * k - d, y, '+', 'tf'); }); return h + (k === 1 ? K.ar(178, 75, 112, 75, 'lo gr') : k === -1 ? K.t(132, 81, '?', 'b tm') : ''); },
              v: { k: 0 }, metas: { k: 1 }, alto: 194, dice: v => (v.k === 1 ? 'Las negativas quedan cerca de la barra positiva: la atracción gana.' : v.k === -1 ? 'Una barra positiva no empuja a las negativas: las atrae.' : 'Cerca de una barra cargada las cargas no se quedan revueltas.'),
              manijas: [{ k: 'k', min: -1, max: 1, paso: 1, et: 'Cargas negativas: lejos (izq.) o cerca (der.)', rot: () => '' }],
              pista: 'Cargas de signo contrario se atraen: ¿hacia dónde se corren las negativas?' }, 'Las negativas se corren hacia la barra positiva. Quedan más cerca que las positivas y la bolita es atraída.')],
        ],
        Cargas: [
          ['Paso a paso: Coulomb y la distancia',
            simMira('electrico-coulomb', 'La fuerza entre dos cargas se divide entre la **distancia multiplicada por sí misma**. Es la ley de Coulomb.', { d: 1, q: 1, s: 0 }, [
              ['Dos cargas a un cuadro de distancia se atraen con una fuerza de 720.', {}],
              ['Al doble de distancia no queda la mitad: se divide entre 2 por 2. Quedan 180.', { d: 2 }, '$720 \\div 4 = 180$'],
              ['Al triple, se divide entre 3 por 3: queda la novena parte, 80.', { d: 3 }, '$720 \\div 9 = 80$'],
              ['A cuatro veces la distancia, se divide entre 4 por 4: un dieciseisavo, 45.', { d: 4 }, '$720 \\div 16 = 45$'],
              ['Al revés también: si se acercan a la mitad, la fuerza se multiplica por 4.', { d: 2 }, '$45 \\times 4 = 180$'],
              ['Con signos iguales la cuenta es idéntica; solo cambia que se repelen.', { s: 1 }],
            ], 'La distancia cuenta al cuadrado y al contrario: ×2 → ÷4, ×3 → ÷9, ×4 → ÷16.'),
            simHaz('electrico-coulomb', 'Las cargas están a 1 cuadro y la fuerza es 720. **Aléjalas** hasta que la fuerza sea la **novena parte**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d'], hasta: c => simCasi(c.F, 80), sol: { d: 3 },
                predice: { q: 'Para que quede la novena parte, la distancia debe ser…', ops: ['el triple', 'nueve veces mayor', 'cuatro veces y media mayor'], bien: 0, porque: 'La distancia se multiplica por sí misma: 3 por 3 da el 9 que divide.' } },
              'Al triple de distancia, $720 \\div 9 = 80$: la novena parte.')],
          ['Paso a paso: Coulomb con dos cambios',
            simMira('electrico-coulomb', 'La **carga** también cuenta, pero **sin cuadrado**. Si cambian dos cosas, se hace **un cambio a la vez**.', { d: 1, q: 1, s: 0 }, [
              ['Si una carga se duplica, la fuerza se duplica: la carga cuenta tal cual.', { q: 2 }, '$720 \\times 2 = 1\\,440$'],
              ['Con una carga triple, la fuerza es triple.', { q: 3 }, '$720 \\times 3 = 2\\,160$'],
              ['Ahora cambia también la distancia. Ya hiciste el cambio de la carga: por 3.', {}],
              ['Después la distancia: al doble, se divide entre 4. Quedan 540.', { d: 2 }, '$2\\,160 \\div 4 = 540$'],
              ['Con centímetros, busca primero el factor: de 3 cm a 12 cm la distancia se multiplicó por 4.', { d: 4 }, '$12 \\div 3 = 4$ y $2\\,160 \\div 16 = 135$'],
              ['Orden seguro: halla el factor; si es de distancia, multiplícalo por sí mismo; luego opera.', {}],
            ], 'Carga: la fuerza cambia igual que ella. Distancia: al cuadrado y al contrario. Un cambio a la vez.'),
            simHaz('electrico-coulomb', 'Mueve la **distancia** y la **carga** hasta que la fuerza sea exactamente **360**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d', 'q'], hasta: c => simCasi(c.F, 360), sol: { d: 2, q: 2 } },
              'Carga doble: $720 \\times 2 = 1\\,440$. Distancia doble: $1\\,440 \\div 4 = 360$.')],
        ],
        Imanes: [['Polos y campo de un imán',
          xpMira('dibujo', 'Un imán actúa **sin tocar**. La zona donde se siente su efecto es su **campo magnético**, y se puede dibujar.', { dib: campo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Un imán tiene dos polos, norte y sur. Ahí es donde atrae con más fuerza.', {}],
            ['Alrededor del imán hay una zona donde se siente su efecto: su campo magnético.', { a: 1 }],
            ['El campo se dibuja con líneas que salen del polo norte y entran por el sur.', { b: 1 }],
            ['Donde las líneas van más juntas, cerca de los polos, el campo es más fuerte.', { c: 1 }],
            ['Una brújula puesta en el campo gira hasta quedar a lo largo de la línea que pasa por ahí.', { d: 1 }],
            ['Las limaduras de hierro hacen lo mismo: dibujan las líneas sobre un papel.', { e: 1 }],
          ], 'El campo sale del polo norte y entra por el sur; es más fuerte cerca de los polos. La brújula sigue sus líneas.'),
          xpHaz('dibujo', 'La brújula está **encima** del centro del imán. Gira su **aguja** hasta dejarla como la pone el campo.', {
            dib: (v, K) => '<path class="xl ls" d="M224 96 C250 42 90 42 116 96"/><path class="xl ls" d="M230 102 C310 12 30 12 110 102"/>' + barra(K, 96) + brujula(K, 170, 46, v.g, 17) + K.t(170, 142, 'la flecha es el norte de la aguja', 's tm'),
            v: { g: 90 }, metas: { g: 180 }, alto: 204, dice: v => (v.g === 180 ? 'La aguja quedó a lo largo de la línea, con la punta hacia donde va el campo.' : v.g === 0 ? 'Quedó a lo largo de la línea, pero al revés: mira hacia dónde va el campo.' : 'La aguja no cruza las líneas del campo: se acuesta a lo largo de ellas.'),
            manijas: [{ k: 'g', min: 0, max: 270, paso: 90, et: 'Giro de la aguja', rot: () => '' }],
            pista: 'Fuera del imán, el campo va del polo norte al polo sur. ¿De qué lado queda el sur?' }, 'Encima del imán la línea va del norte al sur: la punta de la aguja mira hacia el lado del polo sur.')]],
        'De ida y vuelta': [
          ['El electroimán: un imán con interruptor',
            xpMira('dibujo', 'Una **corriente** produce magnetismo. Enrollando el cable en un clavo se arma un imán que se **prende y se apaga**.', { dib: electro, v: { o: 0, a: 0, b: 0, c: 0, n: 4 }, alto: 212 }, [
              ['En 1820, Oersted vio girar la aguja de una brújula cerca de un cable con corriente.', { o: 1 }],
              ['Conclusión: toda corriente eléctrica produce magnetismo a su alrededor.', {}],
              ['Si el cable se enrolla en muchas vueltas, los efectos de todas se suman.', { a: 1 }],
              ['Con un clavo de hierro adentro el efecto crece mucho: es un electroimán.', { b: 1 }],
              ['Con el interruptor cerrado pasa corriente y el clavo atrae clips.', { c: 1 }],
              ['Se abre el interruptor: sin corriente deja de ser imán y los clips caen.', { c: 0 }],
              ['Más vueltas o más corriente lo hacen más fuerte. Así trabaja la grúa de chatarra.', { c: 1, n: 8 }],
            ], 'Corriente → magnetismo. Electroimán: bobina con hierro adentro; se prende, se apaga y se gradúa.'),
            xpHaz('dibujo', 'Arma un electroimán que levante exactamente **4 clips**: elige las **vueltas** y cierra el **interruptor**.', {
              dib: (v, K) => { const on = v.on === 1, k = on ? v.n / 10 : 0, m = v.n / 5; let h = K.r(60, 40, 200, 12, 'fz', 4); for (let i = 0; i < m; i++) h += espira(K, 76 + i * 160 / (m - 1), 46, 15, 4); for (let i = 0; i < k; i++) h += K.r(264, 38 + i * 12, 8, 10, 'fg', 3); return h + K.t(160, 22, `${v.n} vueltas`, 's ta') + K.t(160, 86, on ? 'pasa corriente' : 'sin corriente', on ? 's to' : 's tm') + K.t(304, 62, `${k}`, 'b') + K.t(304, 80, 'clips', 's tm'); },
              v: { n: 20, on: 0 }, metas: { n: 40, on: 1 }, alto: 204, dice: v => (v.on === 1 ? 'Con corriente, cada 10 vueltas levantan un clip más.' : 'Sin corriente, el clavo con alambre no atrae nada.'),
              manijas: [{ k: 'n', min: 10, max: 50, paso: 10, et: 'Vueltas de alambre' }, { k: 'on', min: 0, max: 1, paso: 1, et: 'Interruptor: abierto (izq.) o cerrado (der.)', rot: () => '' }],
              pista: 'Sin corriente no hay imán. Con corriente, mira cuántos clips levanta cada grupo de vueltas.' }, 'Con el interruptor cerrado y 40 vueltas levanta 4 clips; al abrirlo, los suelta todos.')],
          ['La inducción: algo tiene que cambiar',
            simMira('electrico-induce', 'El camino de vuelta: un **imán** puede producir **corriente** en una bobina, pero solo si algo **cambia**.', { vel: 0, im: 1 }, [
              ['Una bobina conectada a un bombillo, sin pila. Dentro hay un imán quieto: nada pasa.', {}],
              ['Aunque el imán sea más fuerte, si está quieto el bombillo sigue apagado.', { im: 3 }],
              ['Al mover el imán, el campo dentro de la bobina cambia y empuja los electrones.', { im: 1, vel: 1 }],
              ['Eso es la inducción: un campo magnético que cambia produce corriente.', {}],
              ['Si se mueve más rápido, el cambio es más brusco y hay más corriente.', { vel: 3 }],
              ['Con un imán más fuerte, todavía más corriente.', { im: 3 }],
              ['En cuanto el imán se detiene, la corriente desaparece: no basta con que esté ahí.', { vel: 0 }],
            ], 'Inducción: aparece corriente mientras el campo magnético cambia. Imán quieto, aunque sea fuerte: nada.'),
            simHaz('electrico-induce', 'El imán está quieto en la bobina. Prueba con uno **más fuerte** y después consigue que el bombillo **prenda**.',
              { v: { vel: 0, im: 1 }, mueve: ['im', 'vel'], hasta: c => c.luz > 0, sol: { vel: 1 },
                predice: { q: 'Con el imán quieto, si se cambia por uno más fuerte, el bombillo…', ops: ['sigue apagado', 'prende un poco', 'prende mucho'], bien: 0, porque: 'Sin movimiento el campo en la bobina no cambia, por fuerte que sea el imán.' } },
              'Solo al mover el imán cambia el campo dentro de la bobina y aparece corriente.')],
          ['El generador: inducción en grande',
            xpMira('dibujo', 'Casi toda la electricidad que usas sale de un **generador**: un imán que gira sin parar frente a una bobina.', { dib: genera, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 230 }, [
              ['Para tener corriente todo el tiempo hay que mover un imán frente a una bobina sin parar.', {}],
              ['En una hidroeléctrica, el agua de la represa baja por una tubería con mucha fuerza.', { a: 1 }],
              ['El agua empuja las aspas de una turbina y la hace girar.', { b: 1 }],
              ['La turbina hace girar un imán que está unido a su eje.', { c: 1 }],
              ['El imán gira frente a la bobina: el campo cambia todo el tiempo y hay corriente.', { d: 1 }],
              ['Un dinamo de bicicleta hace lo mismo con la rueda, y un molino de viento, con el aire.', { e: 1 }],
              ['Siempre es igual: algo mueve el imán y el movimiento se vuelve electricidad.', { f: 1 }],
            ], 'Generador: agua, viento o vapor hacen girar un imán frente a una bobina. Es inducción sin pausa.'),
            simHaz('electrico-induce', 'En un generador el imán no para. Consigue el **mayor brillo**: sube la **rapidez** y la **fuerza del imán**.',
              { v: { vel: 1, im: 1 }, mueve: ['vel', 'im'], hasta: c => simCasi(c.luz, 9), sol: { vel: 3, im: 3 } },
              'Cuanto más rápido cambia el campo y más fuerte es el imán, más corriente se induce.')],
        ],
        'Más difícil: la brújula y la Tierra': [['Lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas sobre cargas e imanes que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
            ['Primera idea: al doble de distancia, la fuerza entre dos cargas baja a la mitad.', { p: 1 }],
            ['No: la distancia cuenta al cuadrado. Al doble, queda la cuarta parte.', { r: 1 }],
            ['Segunda idea: un imán muy fuerte, quieto en una bobina, mantiene la corriente.', { p: 2, r: 0 }],
            ['No: sin movimiento el campo no cambia y el bombillo sigue apagado.', { r: 1 }],
            ['Tercera idea: como es de metal, una lata de aluminio se pega al imán.', { p: 3, r: 0 }],
            ['No: el imán atrae hierro, níquel y cobalto. Al aluminio y al cobre no.', { r: 1 }],
          ], 'La distancia va al cuadrado; la inducción necesita un cambio; el imán no atrae todos los metales.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una carga se aleja a 5 veces la distancia: la fuerza queda 25 veces menor'], ['Un imán muy fuerte y quieto junto a una bobina mantiene encendido un bombillo'], ['Al frotar una regla, la regla y el trapo quedan con cargas contrarias y del mismo tamaño'], ['Una moneda de cobre se pega a un imán porque es de metal']], pista: 'Revisa en cada frase qué va al cuadrado, qué tiene que cambiar y qué metales atrae un imán.' }, '$5 \\times 5 = 25$, y al frotar la carga solo cambia de dueño.')]],
      },
      practica: {
        'Por qué atrae a lo neutro': ['electrico-pendulos'],
        'Paso a paso: Coulomb con dos cambios': ['electrico-coulomb-doble'],
        'Polos y campo de un imán': ['electrico-anillos-flotan'],
        'El electroimán: un imán con interruptor': ['electrico-grua-clips'],
        'El generador: inducción en grande': ['electrico-induce-brillo'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Frotar muda electrones; la fuerza va con la distancia al cuadrado; la corriente da imán y el imán que se mueve da corriente.',
    });
  }

  // Los pasos con simulación de estas dos lecciones cuentan como práctica añadida (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-electrico-1', 'icf-cn-electrico-2']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
;
//#archivo js/explora-det-icf-cn-energia.js
// Lecciones muy detalladas del mundo «icf-cn-energia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Energía y Calor», para quien no sabe nada de física: el julio, m·g·h y ½·m·v·v letra por letra, a dónde va la
// energía con roce, los tres caminos del calor, aislantes, el enfriamiento que se aplana y el color. Ejemplos propios.
// Tres modelos de simulación nuevos (kit SIM): `energia-roce`, `energia-vaso` y `energia-cajas`.
{
  const R = Math.round, r1 = x => Math.round(x * 10) / 10;
  const ve = x => String(r1(x)).replace('-', '−');   // un decimal, en pantalla
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;

  // ------------------------------------------------------------------------------------------------ modelos de simulación
  // Un carro de 2 kg baja desde 10 m por una rampa recta de 30° (g = 10): por cada metro que baja recorre 2 m de pista. El
  // roce (una fuerza de f newtons) convierte f × distancia en calor; lo demás de la potencial perdida se vuelve cinética.
  SIM.modelos['energia-roce'] = {
    alto: 176, v: { h: 10, f: 0 },
    mandos: { h: { min: 0, max: 10, paso: 1, et: 'Altura del carro (m)' }, f: { min: 0, max: 5, paso: 1, et: 'Roce de la pista (N)' } },
    calc(v) {
      const Ep = 20 * v.h, Q = v.f * 2 * (10 - v.h), Ec = 200 - Ep - Q;
      return { Ep, Q, Ec, vel: Math.sqrt(Math.max(0, Ec)) };   // con 2 kg, ½·2·v² = Ec
    },
    dib(v, K, c) {
      const X = h => 22 + (10 - h) * 16.5, Y = h => 150 - h * 11;
      let h = K.l(X(10), Y(10), X(0), Y(0), 'gr') + K.l(14, 152, 200, 152, 'lm') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d');
      for (let i = 1; i <= 9 && v.f; i++) h += K.l(X(i), Y(i) + 4, X(i) - v.f * 1.2, Y(i) + 4 + v.f * 1.8, 'lf');   // pista áspera
      h += VV.bola(X(v.h) + 5, Y(v.h) - 9, 9, 'fA') + K.t(Math.min(168, X(v.h) + 18), Math.max(16, Y(v.h) - 22), `${simV(v.h)} m`, 's', 'start');
      h += VV.barra(214, 34, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 74, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
      h += VV.barra(214, 114, 112, 12, c.Q / 200, 'fF', 'Calor', `${simV(c.Q)} J`);
      return h + K.t(214, 148, 'Total: 200 J', 's tm', 'start') + K.t(214, 168, `Rapidez: ${ve(c.vel)} m/s`, 's', 'start');
    },
    lee: (v, c) => `$E_p + E_c + \\text{calor} = ${simX(c.Ep)} + ${simX(c.Ec)} + ${simX(c.Q)} = 200\\ \\text{J}$`,
    dice: (v, c) => (v.h === 10 ? 'Arriba y quieto: los 200 J son potencial y el roce aún no ha hecho nada.'
      : !v.f ? 'Sin roce, todo lo que pierde la potencial lo gana la cinética.'
        : `El roce ya convirtió ${simV(c.Q)} J en calor: por eso la cinética es menor que sin roce.`),
  };

  // Chocolate a 90 °C en un cuarto a 20 °C: se enfría más rápido cuanto mayor es la diferencia con el cuarto (ley de
  // enfriamiento de Newton, T = 20 + 70·e^(−k·t)); k depende del material del vaso: icopor 0.015, vidrio 0.04, metal 0.08 por minuto.
  SIM.modelos['energia-vaso'] = {
    alto: 176, v: { m: 3, t: 0 },
    mandos: { m: { min: 1, max: 3, paso: 1, et: 'Vaso: 1 icopor · 2 vidrio · 3 metal' }, t: { min: 0, max: 60, paso: 5, et: 'Minutos sobre la mesa' } },
    calc(v) {
      const i = xpClamp(R(v.m), 1, 3) - 1, k = [0.015, 0.04, 0.08][i], T = t => 20 + 70 * Math.exp(-k * t);
      return { T: T(v.t), dif: T(v.t) - 20, baja10: v.t >= 10 ? T(v.t - 10) - T(v.t) : null, i, nombre: ['icopor', 'vidrio', 'metal'][i] };
    },
    dib(v, K, c) {
      const M = SIM.modelos['energia-vaso'], T = t => M.calc({ m: v.m, t }).T, tono = ['fc', 'fa', 'fz'][c.i];
      const g = VV.ejes(168, 136, 150, 100, { xmax: 60, ymax: 100, xp: 20, yp: 50, xl: 'minutos' });
      let h = K.r(26, 50, 68, 84, tono, 8) + K.r(22, 44, 76, 10, tono, 4) + K.r(34, 62, 52, 64, 'fa sn', 0);
      h += `<rect class="xf ff sn" x="34" y="62" width="52" height="64" opacity="${K.n(xpClamp(c.dif / 70, 0, 1))}"/>`;   // más rojo, más caliente
      h += VV.num(60, 30, R(c.T), '°C') + K.t(60, 154, `vaso de ${c.nombre}`, 's');
      h += K.l(168, g.py(20), 318, g.py(20), 'lo d') + K.t(318, g.py(20) + 14, 'cuarto: 20 °C', 's to', 'end') + g.h;
      const todo = [], hecho = [];
      for (let t = 0; t <= 60; t += 2.5) { todo.push([g.px(t), g.py(T(t))]); if (t <= v.t) hecho.push([g.px(t), g.py(T(t))]); }
      h += K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(g.px(v.t), g.py(c.T), 'fA');
      return h + (c.baja10 == null ? K.t(322, 22, 'temperatura (°C)', 's tm', 'end') : K.t(322, 22, `últimos 10 min: −${ve(c.baja10)} °C`, 's tg', 'end'));
    },
    lee: (v, c) => `$${simX(r1(c.T))}\\ ^{\\circ}\\text{C}$ · le faltan ${ve(c.dif)} °C para igualar al cuarto`,
    dice: (v, c) => (v.t === 0 ? 'Recién servido: 90 °C en un cuarto a 20 °C.'
      : c.dif < 1 ? 'Ya casi está a 20 °C: en equilibrio con el cuarto, el calor deja de pasar.'
        : c.baja10 == null ? 'Empieza a enfriarse: el calor pasa del chocolate al aire del cuarto.'
          : `En los últimos 10 minutos bajó ${ve(c.baja10)} °C: cada vez baja más despacio.`),
  };

  // Dos cajas iguales al sol, con el aire a 25 °C. Cada una sube hacia 25 + 40·a (a: la parte de la radiación que absorbe:
  // negra 0.9, gris 0.55, blanca 0.2) con el mismo ritmo: T = 25 + 40·a·(1 − e^(−t/15)).
  SIM.modelos['energia-cajas'] = {
    alto: 170, v: { t: 0, g: 1 },
    mandos: { t: { min: 0, max: 40, paso: 5, et: 'Minutos al sol' }, g: { min: 1, max: 3, paso: 1, et: 'Caja 2: 1 blanca · 2 gris · 3 negra' } },
    calc(v) {
      const i = xpClamp(R(v.g), 1, 3) - 1, k = 1 - Math.exp(-v.t / 15), a = [0.2, 0.55, 0.9][i], Tn = 25 + 36 * k, T2 = 25 + 40 * a * k;
      return { Tn, T2, a, dif: Tn - T2, nombre: ['blanca', 'gris', 'negra'][i] };
    },
    dib(v, K, c) {
      // Los únicos colores escritos del archivo: el de las cajas mismas (negro, gris y blanco reales, iguales en los dos temas).
      const pintura = { negra: '#15171c', gris: '#8a8f98', blanca: '#ffffff' };
      const caja = (x, s, nombre, a, T) => `<rect class="xl lm" x="${x - 38}" y="92" width="76" height="46" rx="5" style="fill:${pintura[nombre]}"/>`
        + K.t(x + s * 24, 84, nombre, 's tm') + K.t(x, 160, `${ve(T)} °C`, 'b')
        + VV.flecha(170 + s * 12, 34, x - s * 36, 86, 'lg')                                                           // la radiación que llega
        + VV.flecha(x - s * 28, 88, x - s * 28 + s * 0.55 * 46 * (1 - a), 88 - 0.83 * 46 * (1 - a), 'lm');            // la que rebota
      let h = K.c(170, 24, 13, 'fG') + K.l(14, 139, 326, 139, 'lm') + caja(76, -1, 'negra', 0.9, c.Tn) + caja(264, 1, c.nombre, c.a, c.T2);
      if (c.dif > 0.05) h += K.t(170, 106, 'diferencia', 's tm') + K.t(170, 124, `${ve(c.dif)} °C`, 's tg');
      return h;
    },
    lee: (v, c) => `negra: $${simX(r1(c.Tn))}\\ ^{\\circ}\\text{C}$ · ${c.nombre}: $${simX(r1(c.T2))}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (v.t === 0 ? 'Todavía no les ha dado el sol: las dos están a 25 °C, como el aire.'
      : c.nombre === 'negra' ? 'Dos cajas negras absorben lo mismo: se calientan igual.'
        : `La negra absorbe más radiación: ya le lleva ${ve(c.dif)} °C a la ${c.nombre}.`),
  };

  // ============================================================================================ 1 · energía mecánica
  {
    // El julio, el milijulio y el decímetro.
    const julio = (v, K) => {
      const y = 122 - 50 * v.s;
      let h = K.l(18, 132, 116, 132, 'lm') + K.f(v.a, K.c(56, y - 10, 11, 'ff') + K.l(56, y - 21, 60, y - 28, 'lo gr') + K.t(60, 152, 'manzana: 100 g', 's'));
      h += K.f(v.s, K.cota(88, 122, 88, 72, '1 m'));
      h += K.f(v.b, K.t(232, 34, 'subirla 1 m pide 1 J', '') + K.t(232, 54, 'J: julio, la unidad de energía', 's tm'));
      h += K.f(v.c, K.r(150, 72, 164, 14, 'fc', 7) + K.r(150, 72, 164 * (v.d ? 0.5 : 1), 14, 'fA', 7) + K.t(232, 104, v.d ? '0.5 J = 500 mJ' : '1 J = 1 000 mJ', 'ta'));
      h += K.f(v.c, K.t(232, 124, 'mJ: milijulio, la milésima', 's tm'));
      h += K.f(v.e, K.t(170, 180, '1 m = 10 dm · 1 m/s = 10 dm/s', 's tg'));
      return h + K.f(v.f, K.t(170, 202, 'mili: entre mil · deci: entre diez', 's to'));
    };
    // m · g · h, letra por letra.
    const mgh = (v, K) => {
      const y = 160 - 30 * v.h;
      let h = K.l(18, 160, 134, 160, 'lm') + VV.bloque(64, y, 46, 30, '4 kg', 'fa') + K.cota(104, 160, 104, y, `${ve(v.h)} m`);
      h += K.t(236, 26, 'potencial = m · g · h', '');
      h += K.f(v.a, K.t(236, 52, 'm: masa, en kilogramos', 's ta')) + K.f(v.b, K.t(236, 72, 'g: unos 10 N por cada kg', 's tg')) + K.f(v.c, K.t(236, 92, 'h: altura, en metros', 's to'));
      h += K.f(v.d, K.t(236, 124, '4 × 10 × 2 = 80 J', 'ta')) + K.f(v.e, K.t(236, 148, 'doble altura: 160 J', 's tg'));
      return h + K.f(v.f, K.t(236, 170, 'en el piso: 0 J', 's tm'));
    };
    // ½ · m · v · v, paso por paso.
    const cin = (v, K) => {
      const x = 40 + 200 * v.x;
      let h = K.l(18, 64, 322, 64, 'lm') + VV.bola(x, 52, 12, 'fA') + VV.flecha(x + 16, 52, x + 52, 52, 'lg') + K.t(170, 20, 'balón: 0.4 kg, a 10 m/s', 's tm');
      h += K.t(170, 92, 'cinética = ½ · m · v · v', '');
      h += K.f(v.a, K.t(88, 116, 'm: masa, en kg', 's ta')) + K.f(v.b, K.t(250, 116, 'v: rapidez, en m/s', 's tg'));
      h += K.f(v.c, K.t(170, 142, 'v · v = 10 × 10 = 100', 's')) + K.f(v.d, K.t(170, 162, 'por la masa: 0.4 × 100 = 40', 's'));
      h += K.f(v.e, K.t(170, 188, 'la mitad: 20 J', 'b ta'));
      return h + K.f(v.f, K.t(170, 210, 'quieto: rapidez 0, cinética 0 J', 's tm'));
    };
    // De la energía a la rapidez.
    const despeja = (v, K) => {
      let h = '';
      [8, 54, 100, 146].forEach(y => { h += K.r(8, y, 324, 40, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 33, 'arriba: 4 × 10 × 1.8 = 72 J', 'tg'));
      h += K.f(v.b, K.t(170, 79, 'abajo: ½ × 4 × v × v = 72', 'ta'));
      h += K.f(v.c, K.t(170, 125, '2 × v × v = 72 · v × v = 36', ''));
      h += K.f(v.d, K.t(170, 171, 'v = 6 m/s, porque 6 × 6 = 36', 'to'));
      h += K.f(v.e, K.t(170, 206, 'raíz cuadrada de 36: 6', 's tg'));
      return h + K.f(v.f, K.t(170, 226, 'con 8 kg: 144 ÷ 4 = 36, igual rapidez', 's tm'));
    };
    // Doble masa y doble altura.
    const dobles = (v, K) => {
      const col = (x, alt, r, f, masa, e, vel, fe, fv) => {
        const y = 126 - alt * 8;
        return K.f(f, K.l(x - 26, y, x + 26, y, 'gr') + K.l(x, y, x, 126, 'lm') + VV.bola(x, y - r - 2, r, 'fA') + K.t(x, 148, masa, 's'))
          + K.f(fe, K.t(x, 168, e, 's tg')) + K.f(fv, K.t(x, 190, vel, ''));
      };
      let h = K.l(14, 126, 326, 126, 'lm');
      h += col(60, 5, 8, v.a, '1 kg · 5 m', '50 J', '10 m/s', v.a, v.a) + col(170, 5, 12, v.b, '2 kg · 5 m', '100 J', '10 m/s', v.b, v.c) + col(280, 10, 8, v.d, '1 kg · 10 m', '100 J', '14.1 m/s', v.d, v.e);
      return h + K.f(v.e * (1 - v.f), K.t(170, 216, 'doble energía no es doble rapidez', 's to')) + K.f(v.f, K.t(170, 216, 'doble rapidez: 4 veces la altura', 's to'));
    };
    // Tres ideas equivocadas, cada una en su situación.
    const erroresE = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · un balón que rebota cada vez menos
      const arcos = [[34, 98, 84], [98, 158, 56], [158, 210, 36], [210, 254, 22], [254, 290, 12]], pts = [];
      arcos.forEach(([a, b, alt], i) => { for (let u = i ? 0 : 0.5; u <= 1.001; u += 0.1) pts.push([a + (b - a) * u, 132 - alt * 4 * u * (1 - u)]); });
      let h = K.f(op(1), K.t(170, 20, '«la energía se gastó»', 's tf') + K.l(18, 134, 322, 134, 'lm') + K.pl(pts, 'la') + VV.bola(66, 42, 8, 'fA')
        + K.f(v.r, [98, 158, 210, 254].map(x => K.c(x, 134, 4, 'fF')).join('') + K.t(170, 162, 'pasó a calor y a sonido en cada rebote', 's to')));
      // 2 · un camión y una moto igual de rápidos
      h += K.f(op(2), K.t(170, 20, '«igual rapidez, igual energía»', 's tf') + K.l(18, 112, 322, 112, 'lm') + VV.carro(100, 112, { w: 110, tono: 'fz' }) + VV.carro(262, 112, { w: 44 })
        + K.t(100, 132, '2 000 kg · 10 m/s', 's') + K.t(262, 132, '200 kg · 10 m/s', 's') + K.f(v.r, K.t(100, 158, '100 000 J', 'tg') + K.t(262, 158, '10 000 J', 'tg')));
      // 3 · frenar al doble de rapidez
      h += K.f(op(3), K.t(170, 20, '«doble rapidez, doble frenada»', 's tf') + VV.carro(36, 70, { w: 36 }) + K.r(60, 58, 55, 10, 'fa', 3) + K.t(124, 68, '30 km/h: frena en 5 m', 's', 'start')
        + VV.carro(36, 122, { w: 36 }) + K.f(1 - v.r, K.r(60, 110, 110, 10, 'ff', 3) + K.t(180, 120, '¿10 m?', 's tf', 'start'))
        + K.f(v.r, K.r(60, 110, 220, 10, 'fg', 3) + K.t(170, 146, '60 km/h: frena en 20 m', 's tg')));
      return h + K.f(v.e, K.t(170, 188, '¿de qué depende? ¿a dónde va?', 's to'));
    };

    xpDetalla('icf-cn-energia-1', {
      luego: {
        'Desde cero: qué es la energía': [['El julio y el milijulio',
          xpMira('dibujo', 'La energía se cuenta en **julios**. Antes de calcular nada, mira cuánto es un julio y qué son un **milijulio** y un **decímetro**.', { dib: julio, v: { a: 0, s: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 212 }, [
            ['En Movimiento y Fuerzas viste que la Tierra jala cada kilo con unos 10 newtons.', {}],
            ['Una manzana de 100 gramos pesa entonces cerca de 1 newton.', { a: 1 }],
            ['Subirla un metro pide 1 julio de energía. Se escribe 1 J.', { s: 1, b: 1 }, '$1 \\text{ N} \\times 1 \\text{ m} = 1 \\text{ J}$'],
            ['Para energías pequeñas se usa el milijulio, mJ: la milésima parte de un julio.', { c: 1 }],
            ['Así, 1 julio son 1 000 milijulios, y medio julio son 500.', { d: 1 }, '$0.5 \\text{ J} = 500 \\text{ mJ}$'],
            ['«Deci» es la décima parte: 1 metro son 10 decímetros, y 1 m/s son 10 dm/s.', { e: 1 }],
            ['Mili divide entre mil y deci entre diez: mira la unidad antes de comparar dos datos.', { f: 1 }],
          ], 'Julio (J): la unidad de energía. 1 J = 1 000 mJ. Y 1 m = 10 dm, así que 1 m/s = 10 dm/s.'),
          xpHaz('dibujo', 'Una canica que rueda lleva **0.35 J**. Pon esa misma energía en **milijulios**.', { dib: (v, K) => K.t(170, 34, `${R(v.e)} mJ`, 'b ta') + VV.barra(34, 70, 272, 16, v.e / 1000, 'fA', '0 J', '1 J = 1 000 mJ')
            + K.l(129.2, 62, 129.2, 96, 'lg gr') + K.t(129.2, 114, '0.35 J', 's tg'), v: { e: 100 }, metas: { e: 350 }, alto: 190,
            manijas: [{ k: 'e', min: 0, max: 1000, paso: 50, et: 'energía (mJ)', rot: () => '' }], pista: 'Cada julio trae mil milijulios: toma 35 centésimas de esos mil.' }, '$0.35 \\times 1\\,000 = 350$ mJ.')]],
        'Dos formas': [
          ['Paso a paso: la potencial, m · g · h',
            xpMira('dibujo', 'La energía **potencial** se calcula multiplicando tres números. Mira qué es cada **letra** antes de usar la fórmula.', { dib: mgh, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, h: 0 }, alto: 186 }, [
              ['La energía potencial es la que guarda un objeto por estar en alto.', { h: 1 }],
              ['Depende de tres cosas. La primera es la masa, m, en kilogramos.', { a: 1 }],
              ['La segunda es g: la Tierra jala cada kilo con unos 10 newtons.', { b: 1 }],
              ['La tercera es la altura, h, en metros, medida desde el piso.', { c: 1, h: 2 }],
              ['Se multiplican: una caja de 4 kg a 2 m de altura guarda 80 julios.', { d: 1 }, '$4 \\times 10 \\times 2 = 80$'],
              ['Si sube al doble de altura, guarda el doble: 160 julios.', { h: 4, e: 1 }, '$4 \\times 10 \\times 4 = 160$'],
              ['En el piso la altura es cero: su energía potencial también es cero.', { h: 0, f: 1 }],
            ], 'Potencial = masa × 10 × altura. Más masa o más altura, más energía guardada; en el piso, cero.'),
            xpHaz('dibujo', 'Sube la maleta de **5 kg** hasta la repisa donde guarda **150 J** de energía potencial.', { dib: (v, K) => {
              const y = 178 - 34 * v.h; let h = K.l(52, 178, 200, 178, 'lm');
              for (let k = 1; k <= 4; k++) h += K.l(52, 178 - 34 * k, 200, 178 - 34 * k, 'ls') + K.t(44, 182 - 34 * k, `${k} m`, 's tm', 'end');
              return h + VV.bloque(116, y, 52, 30, '', 'fa') + K.t(152, y - 10, '5 kg', 's', 'start') + K.t(262, 70, `5 × 10 × ${ve(v.h)}`, 's tm') + K.t(262, 96, `${R(50 * v.h)} J`, 'b ta') + K.t(262, 120, 'se buscan 150 J', 's tg');
            }, v: { h: 1 }, metas: { h: 3 }, alto: 190,
            manijas: [{ k: 'h', min: 0, max: 4, paso: 0.5, cara: 'v', en: v => [116, 163 - 34 * v.h], de: (x, y) => (163 - y) / 34 }], pista: 'Multiplica la masa por 10 y mira cuántos metros hacen falta para completar la energía.' }, '$5 \\times 10 \\times 3 = 150$ J.'),
            simHaz('energia', 'El carro es de 2 kg. Baja su **altura** hasta que le queden **60 J** de energía potencial.', { v: { h: 10 }, mueve: ['h'], hasta: c => cerca(c.Ep, 60), sol: { h: 3 } }, 'Con 2 kg, cada metro de altura guarda $2 \\times 10 = 20$ J: a 3 m quedan 60 J.')],
          ['Paso a paso: la cinética, ½ · m · v · v',
            xpMira('dibujo', 'La energía **cinética** también tiene su cuenta. La rapidez entra **dos veces**: eso quiere decir «al cuadrado».', { dib: cin, v: { x: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 220 }, [
              ['La energía cinética es la que tiene un objeto por estar en movimiento.', { x: 0.25 }],
              ['Depende de la masa, m, en kilogramos: a más masa, más energía.', { a: 1, x: 0.5 }],
              ['Y de la rapidez, v, en metros por segundo. La rapidez entra dos veces.', { b: 1, x: 0.75 }],
              ['Un balón de 0.4 kg va a 10 m/s. Primero, la rapidez por sí misma.', { c: 1 }, '$10 \\times 10 = 100$'],
              ['Después se multiplica por la masa: 0.4 por 100 son 40.', { d: 1 }, '$0.4 \\times 100 = 40$'],
              ['Y al final se saca la mitad: el balón lleva 20 julios.', { e: 1 }, '$\\tfrac12 \\times 40 = 20$'],
              ['Algo quieto tiene rapidez cero: su energía cinética es cero.', { f: 1, x: 1 }],
            ], 'Cinética = la mitad de masa × rapidez × rapidez. «v al cuadrado» es v por v.'),
            xpHaz('dibujo', 'Una patineta de **4 kg** rueda sola. Pon la **rapidez** con la que lleva **50 J** de energía cinética.', { dib: (v, K) => {
              const x = 50 + v.v * 22;
              return K.l(18, 72, 322, 72, 'lm') + K.r(x - 24, 56, 48, 8, 'fa', 4) + K.c(x - 15, 68, 4, 'fz') + K.c(x + 15, 68, 4, 'fz') + (v.v ? VV.flecha(x + 28, 60, x + 28 + v.v * 3, 60, 'lg') : '')
                + K.t(170, 24, 'patineta: 4 kg', 's tm') + K.t(170, 104, `½ × 4 × ${R(v.v)} × ${R(v.v)} = ${R(2 * v.v * v.v)} J`, 'b ta') + K.t(170, 126, 'se buscan 50 J', 's tg');
            }, v: { v: 2 }, metas: { v: 5 }, alto: 200,
            manijas: [{ k: 'v', min: 0, max: 10, paso: 1, et: 'rapidez (m/s)' }], pista: 'Saca primero la mitad de la masa; después busca qué número, por sí mismo, completa los 50.' }, '$\\tfrac12 \\times 4 \\times 5 \\times 5 = 50$ J.')],
        ],
        'Con roce': [['La pista con roce',
          simMira('energia-roce', 'Mira la bajada con tres barras: **potencial**, **cinética** y **calor**. Primero sin roce y después con una pista áspera.', { h: 10, f: 0 }, [
            ['Un carro de 2 kg está quieto a 10 m: guarda 200 julios de potencial.', {}],
            ['Sin roce, a mitad de camino tiene 100 de potencial y 100 de cinética.', { h: 5 }],
            ['Abajo, los 200 julios son cinética. La barra de calor sigue vacía.', { h: 0 }],
            ['Ahora la pista roza con 3 newtons. Arriba todavía no ha pasado nada.', { h: 10, f: 3 }],
            ['A mitad de camino el roce ya convirtió 30 julios en calor.', { h: 5 }, '$100 + 70 + 30 = 200$'],
            ['Abajo llega con 140 de cinética: los otros 60 calentaron la pista y las ruedas.', { h: 0 }, '$200 - 60 = 140$'],
            ['Con más roce hay más calor, pero las tres barras siempre suman 200.', { f: 5 }, '$0 + 100 + 100 = 200$'],
          ], 'Con roce, parte de la energía mecánica pasa a calor. Potencial + cinética + calor da siempre el total.'),
          simHaz('energia-roce', 'El carro ya llegó abajo. Sube el **roce** de la pista hasta que llegue con solo **120 J** de cinética.', { v: { h: 0, f: 0 }, mueve: ['f'], hasta: c => cerca(c.Ec, 120), sol: { f: 4 },
            predice: { q: 'Si la pista roza más, la energía total al llegar abajo…', ops: ['sigue siendo 200 J', 'es menor de 200 J', 'es mayor de 200 J'], bien: 0, porque: 'El roce no borra energía: la pasa a calor. Cinética más calor siguen sumando 200 J.' } },
          'Con 4 N de roce, 80 J pasan a calor y quedan 120 J de cinética: $120 + 80 = 200$.')]],
        'El cuadrado': [['Paso a paso: de la energía a la rapidez',
          xpMira('dibujo', 'Si conoces la **energía**, puedes hallar la **rapidez**: se devuelve la cuenta de la cinética, paso por paso.', { dib: despeja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 236 }, [
            ['Si no hay roce, la potencial de arriba es la cinética de abajo.', {}],
            ['Una matera de 4 kg cae desde 1.8 m: arriba guarda 72 julios.', { a: 1 }, '$4 \\times 10 \\times 1.8 = 72$'],
            ['Abajo esos 72 julios son cinética: la mitad de 4, por v, por v.', { b: 1 }],
            ['La mitad de 4 es 2. Entonces v por v vale 72 entre 2: 36.', { c: 1 }, '$72 \\div 2 = 36$'],
            ['Busca el número que por sí mismo da 36: es 6. Llega a 6 m/s.', { d: 1 }, '$6 \\times 6 = 36$'],
            ['Ese último paso se llama raíz cuadrada: la raíz de 36 es 6.', { e: 1 }, '$\\sqrt{36} = 6$'],
            ['Con 8 kg habría 144 julios, pero v por v seguiría en 36: la misma rapidez.', { f: 1 }, '$144 \\div 4 = 36$'],
          ], 'Iguala m·10·h con ½·m·v·v, despeja v·v y busca qué número por sí mismo lo da.'),
          xpHaz('casillas', 'Un coco de **2 kg** cae sin roce desde **3.2 m**. Completa el camino hasta su rapidez.', { filas: [{ tex: 'potencial arriba', r: '64 J' }, { tex: '$v \\times v$ abajo', r: '64' }, { tex: 'rapidez al llegar', r: '8 m/s' }], fichas: ['64 J', '64', '8 m/s', '32', '6.4 J', '32 m/s'], pista: 'Abajo toda la energía es cinética, y la mitad de la masa del coco es 1.' }, '$2 \\times 10 \\times 3.2 = 64$, $v \\times v = 64$ y $v = 8$ m/s.')]],
        'Más difícil: dónde va más rápido': [['Doble altura, doble masa: ¿doble rapidez?',
          xpMira('dibujo', 'Tres bolas caen **sin roce**. Cambia la **masa** en una y la **altura** en otra: mira qué le pasa a la rapidez de llegada.', { dib: dobles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 226 }, [
            ['Una bola de 1 kg cae desde 5 m: guarda 50 julios y llega a 10 m/s.', { a: 1 }, '$\\tfrac12 \\times 1 \\times 10 \\times 10 = 50$'],
            ['Otra bola, de 2 kg, cae desde la misma altura: guarda el doble, 100 julios.', { b: 1 }],
            ['Pero llega también a 10 m/s: la masa no cambia la rapidez de la caída.', { c: 1 }, '$\\tfrac12 \\times 2 \\times 10 \\times 10 = 100$'],
            ['Esa energía extra se nota al chocar: la bola pesada empuja el doble.', {}],
            ['Ahora la bola de 1 kg cae desde 10 m: también guarda 100 julios.', { d: 1 }],
            ['Llega a 14.1 m/s y no a 20: la rapidez crece solo 1.4 veces.', { e: 1 }, '$14.1 \\times 14.1 \\approx 200$'],
            ['Para llegar al doble de rapidez haría falta cuatro veces la altura.', { f: 1 }, '$2 \\times 2 = 4$'],
          ], 'Misma altura, misma rapidez, pese lo que pese. Doble altura: doble energía, rapidez solo 1.4 veces.'),
          xpHaz('dibujo', 'Una pelota de 1 kg llega al piso a **6 m/s**. Pon la rapidez con que llega una de **3 kg** soltada desde la **misma altura**, sin roce.', { dib: (v, K) => K.l(18, 118, 322, 118, 'lm') + K.l(40, 44, 300, 44, 'gr')
            + VV.bola(100, 34, 8, 'fa') + VV.bola(240, 30, 12, 'fA') + VV.flecha(100, 52, 100, 100, 'lm') + VV.flecha(240, 52, 240, 100, 'lg')
            + K.t(100, 138, '1 kg: 6 m/s', 's') + K.t(240, 138, `3 kg: ${R(v.u)} m/s`, 'ta') + K.t(170, 20, 'la misma altura', 's tm'), v: { u: 18 }, metas: { u: 6 }, alto: 208,
            manijas: [{ k: 'u', min: 0, max: 18, paso: 2, et: 'rapidez de la de 3 kg (m/s)' }], pista: 'La pesada guarda más energía, pero también tiene más masa que mover: recuerda las dos primeras bolas.' }, 'Sin roce, la rapidez de llegada depende de la altura y no de la masa: también 6 m/s.')]],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre la energía',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresE, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la energía se gasta y desaparece».', { p: 1 }],
            ['Un balón rebota cada vez menos, pero su energía sigue ahí: calentó el piso y sonó.', { r: 1 }],
            ['Segunda: «si dos cosas van igual de rápido, llevan la misma energía».', { p: 2, r: 0 }],
            ['A 10 m/s, un camión de 2 000 kg lleva diez veces la energía de una moto de 200 kg.', { r: 1 }, '$\\tfrac12 \\times 2\\,000 \\times 10 \\times 10 = 100\\,000$'],
            ['Tercera: «al doble de rapidez, el doble de distancia para frenar».', { p: 3, r: 0 }],
            ['Al doble de rapidez hay cuatro veces la energía: frenar pide cuatro veces la distancia.', { r: 1 }, '$2 \\times 2 = 4$'],
            ['Ante cualquier caso pregunta de qué depende la energía y a dónde va.', { e: 1 }],
          ], 'La energía no se gasta: cambia de forma. Depende de la masa y, sobre todo, de la rapidez al cuadrado.'),
          xpHaz('dibujo', 'A **30 km/h** un carro frena en **6 m**. Pon la distancia que necesita, con los mismos frenos, a **60 km/h**.', { dib: (v, K) => VV.carro(36, 60, { w: 36 }) + K.r(60, 48, 42, 10, 'fa', 3) + K.t(110, 58, '30 km/h: 6 m', 's', 'start')
            + VV.carro(36, 112, { w: 36 }) + K.r(60, 100, v.d * 7, 10, 'fg', 3) + K.t(170, 136, `60 km/h: ${R(v.d)} m`, 'ta') + K.t(170, 20, 'cada metro de frenada vuelve calor la misma energía', 's tm'), v: { d: 12 }, metas: { d: 24 }, alto: 204,
            manijas: [{ k: 'd', min: 6, max: 36, paso: 6, et: 'distancia para frenar a 60 km/h (m)' }], pista: 'La rapidez se duplicó. ¿Por cuánto se multiplica la energía que los frenos deben volver calor?' }, 'Doble rapidez: $2 \\times 2 = 4$ veces la energía y 4 veces la distancia: $6 \\times 4 = 24$ m.')]],
      },
      practica: {
        'Con roce': ['energia-pendulo'],
        'La pista con roce': ['energia-barras', 'energia-lomo'],
        'El cuadrado': ['energia-velocimetro'],
        'Doble altura, doble masa: ¿doble rapidez?': ['energia-tres-bolas'],
        'Errores sobre la energía': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Potencial = m·10·h y cinética = ½·m·v·v. Sin roce su suma no cambia; con roce, una parte pasa a calor.',
    });
  }

  // ========================================================================================= 2 · calor y temperatura
  {
    // Una taza y una olla a la misma temperatura.
    const gradosJ = (v, K) => {
      let h = K.l(18, 112, 322, 112, 'lm') + K.r(50, 78, 40, 34, 'fa', 5) + K.r(184, 52, 112, 60, 'fa', 6) + K.t(70, 130, 'taza', 's tm') + K.t(240, 130, 'olla', 's tm');
      h += K.f(v.a, K.t(70, 68, '60 °C', '') + K.t(240, 42, '60 °C', ''));
      h += K.f(v.b, K.t(137, 86, 'igual', 's ta') + K.t(137, 102, 'temperatura', 's ta'));
      h += K.f(v.c, K.t(70, 150, 'poca energía', 's tg') + K.t(240, 150, 'mucha más energía', 's tg'));
      h += K.f(v.d, K.t(170, 176, 'temperatura: se tiene, en °C', 's ta')) + K.f(v.e, K.t(170, 196, 'calor: energía que pasa, en julios', 's to'));
      return h + K.f(v.f, VV.flecha(40, 76, 22, 52, 'lf') + VV.flecha(210, 48, 210, 14, 'lf') + VV.flecha(270, 48, 270, 14, 'lf'));
    };
    // Una cuchara en la sopa y la sopa en el cuarto.
    const equil = (v, K) => {
      const col = (x, T, nombre, tono) => K.r(x - 22, 150 - T * 1.2, 44, T * 1.2, tono, 5) + K.t(x, 142 - T * 1.2, `${R(T)} °C`, '') + K.t(x, 168, nombre, 's tm');
      let h = K.l(18, 150, 322, 150, 'lm') + col(90, v.s, 'sopa', 'ff') + col(250, v.c, v.der, 'fa');
      h += Math.abs(v.s - v.c) > 1 ? VV.flecha(124, 110, 216, 110, 'lf') + K.t(170, 100, 'calor', 's tf') : K.t(170, 114, 'equilibrio', 'to');
      h += K.f(v.q, K.t(170, 190, 'iguales: el calor deja de pasar', 's to'));
      return h + K.f(v.w, K.t(170, 210, 'el cuarto es enorme: casi no cambia', 's tm'));
    };
    // Los tres caminos, uno a la vez.
    const caminos = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // conducción: una varilla con la punta en la llama
      let h = K.f(op(1), K.r(50, 66, 250, 16, 'fz', 5) + K.p([[28, 96], [40, 62], [52, 96]], 'fF')
        + Array.from({ length: 8 }, (_, i) => K.c(74 + i * 30, 74, 6, i < v.n ? 'fF' : 'fc')).join('')
        + K.t(170, 124, 'conducción: por contacto', 'ta') + K.t(170, 146, 'se empujan; ninguna viaja', 's tm'));
      // convección: el agua de una olla da vueltas
      h += K.f(op(2), K.pl([[110, 44], [110, 104], [230, 104], [230, 44]], 'gr') + K.r(112, 56, 116, 46, 'fa sn', 0) + K.p([[158, 122], [170, 106], [182, 122]], 'fF')
        + VV.flecha(170, 98, 170, 62, 'lf') + VV.flecha(132, 62, 132, 96, 'la') + VV.flecha(208, 62, 208, 96, 'la')
        + K.t(170, 146, 'convección: lo caliente sube', 'ta') + K.f(v.c, K.t(170, 166, 'el fluido viaja y reparte el calor', 's tm')));
      // radiación: ondas del Sol a la mano
      h += K.f(op(3), K.c(54, 80, 20, 'fG') + VV.onda(82, 80, 176, 9, 26, v.o, 'lg') + VV.persona(288, 84, '', 'fa')
        + K.t(170, 124, 'radiación: en ondas, sin tocar', 'ta') + K.f(v.s, K.t(170, 146, 'cruza incluso el espacio vacío', 's tm')));
      return h + K.f(v.e, K.t(170, 190, '¿contacto, fluido que sube u ondas?', 's to'));
    };
    // Conductores y aislantes.
    const conduce = (v, K) => {
      const varilla = (y, nombre, f, tono) => K.t(48, y + 10, nombre, 's', 'end') + K.r(70, y, 220, 12, tono, 4) + K.r(70, y, 220 * f, 12, 'fF', 4) + K.p([[52, y + 22], [62, y - 4], [72, y + 22]], 'fF');
      let h = K.t(170, 18, 'la misma llama en la punta', 's tm') + varilla(34, 'metal', v.m, 'fz') + varilla(74, 'madera', v.w, 'fc');
      h += K.f(v.a, K.t(180, 62, 'conductor: el calor pasa rápido', 's tf')) + K.f(v.b, K.t(180, 104, 'aislante: pasa muy despacio', 's ta'));
      h += K.f(v.c, K.r(90, 118, 160, 34, 'fc', 8) + Array.from({ length: 14 }, (_, i) => K.c(104 + (i % 7) * 22, 128 + Math.floor(i / 7) * 14, 5, 'fn')).join('') + K.t(170, 170, 'icopor, lana, plumas: aire quieto', 's to'));
      h += K.f(v.t, K.t(170, 192, 'frena el calor: entre o salga', 's tm'));
      return h + K.f(v.d, K.t(170, 214, 'el metal se siente frío: roba calor', 's tg'));
    };
    // Tres ideas equivocadas sobre el calor.
    const erroresC = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · dos hielos: uno al aire y otro envuelto en lana
      const s1 = 36 - 24 * v.r, s2 = 36 - 6 * v.r;
      let h = K.f(op(1), K.t(170, 20, '«la lana da calor»', 's tf') + K.l(18, 112, 322, 112, 'lm') + K.r(100 - s1 / 2, 112 - s1, s1, s1, 'fa', 4) + K.r(74, 109, 52 * v.r, 3, 'fa sn', 1)
        + K.r(212, 58, 56, 54, 'fg d', 14) + K.r(240 - s2 / 2, 110 - s2, s2, s2, 'fa', 4) + K.t(100, 132, 'hielo al aire', 's') + K.t(240, 132, 'envuelto en lana', 's')
        + K.f(v.r, K.t(170, 160, 'la lana frena el calor que entra', 's to')));
      // 2 · una ventana abierta en una noche fría
      h += K.f(op(2), K.t(170, 20, '«por la ventana entra el frío»', 's tf') + K.pl([[190, 62], [190, 36], [40, 36], [40, 132], [190, 132], [190, 106]], 'gr') + K.t(112, 90, 'cuarto: 22 °C', '') + K.t(276, 132, 'calle: 8 °C', 's tm')
        + K.f(1 - v.r, VV.flecha(250, 76, 198, 76, 'la') + K.t(262, 66, '¿frío?', 's ta')) + K.f(v.r, VV.flecha(180, 92, 244, 92, 'lf') + K.t(262, 96, 'calor', 's tf', 'start') + K.t(170, 160, 'sale calor: de lo caliente a lo frío', 's to')));
      // 3 · una chispa y una olla
      h += K.f(op(3), K.t(170, 20, '«más temperatura quema más»', 's tf') + K.c(90, 70, 4, 'fF') + K.l(90, 60, 90, 54, 'lf') + K.l(100, 70, 106, 70, 'lf') + K.l(80, 70, 74, 70, 'lf') + K.t(90, 100, 'chispa: 1 000 °C', 's')
        + K.r(196, 50, 88, 46, 'fa', 6) + K.t(240, 78, '80 °C', '') + K.t(240, 116, 'olla de agua', 's')
        + K.f(v.r, K.t(90, 142, 'muy poca energía', 's tm') + K.t(240, 142, 'mucha energía: quema', 's tg')));
      return h + K.f(v.e, K.t(170, 188, 'el calor va de lo caliente a lo frío', 's to'));
    };

    xpDetalla('icf-cn-energia-2', {
      luego: {
        'Desde cero: qué mide un termómetro': [['Grados y julios',
          xpMira('dibujo', 'La temperatura va en **grados** y el calor en **julios**. Una taza y una olla muestran por qué no son la misma cosa.', { dib: gradosJ, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 206 }, [
            ['En De Qué Está Hecho Todo viste que la temperatura dice qué tan agitadas están las partículas.', {}],
            ['Una taza y una olla llenas de agua están las dos a 60 grados Celsius.', { a: 1 }],
            ['Tienen la misma temperatura: sus partículas se agitan igual, en promedio.', { b: 1 }],
            ['Pero la olla tiene muchas más partículas: guarda mucha más energía.', { c: 1 }],
            ['La temperatura se tiene y se mide en grados, con un termómetro.', { d: 1 }],
            ['El calor es energía que pasa de un cuerpo a otro: se mide en julios.', { e: 1 }],
            ['Por eso la olla tarda más en enfriarse: tiene más energía para entregar.', { f: 1 }],
          ], 'Temperatura: agitación promedio, en °C. Calor: energía que pasa, en julios. No son lo mismo.'),
          xpHaz('hoja', 'Toca las **dos** frases que hablan de **calor**, es decir, de energía que pasa.', { modo: 'toca', meta: [1, 3], paras: [['La sopa está a 70 °C'], ['La estufa le entregó 8 000 J a la sopa'], ['Las partículas del hielo se agitan muy poco'], ['La sopa le pasa energía a la cuchara']], pista: 'Busca dónde algo pasa de un cuerpo a otro, o dónde se cuenta en julios.' }, 'Los grados y la agitación son temperatura; lo que se entrega o pasa es calor.')]],
        'No son lo mismo': [['Equilibrio térmico',
          xpMira('dibujo', 'El calor pasa hasta que las temperaturas se **igualan**. A ese final se le llama **equilibrio térmico**.', { dib: equil, v: { s: 70, c: 20, der: 'cuchara', q: 0, w: 0 }, alto: 220 }, [
            ['Una cuchara a 20 grados entra en una sopa que está a 70 grados.', {}],
            ['El calor pasa de la sopa a la cuchara: una se enfría un poco y la otra se calienta.', { s: 68, c: 50 }],
            ['Cuando las dos marcan lo mismo, el calor deja de pasar.', { s: 66, c: 66, q: 1 }],
            ['Eso es el equilibrio térmico: igual temperatura, aunque no igual energía.', {}],
            ['Ahora la sopa queda sobre la mesa, en un cuarto a 22 grados.', { der: 'aire del cuarto', c: 22, q: 0 }],
            ['Le entrega calor al aire hasta llegar a 22: el cuarto es tan grande que casi no cambia.', { s: 22, w: 1 }],
            ['Sola nunca baja de 22: sin diferencia de temperatura no pasa calor.', { q: 1 }],
          ], 'Equilibrio térmico: el calor pasa hasta que las temperaturas se igualan; después ya no pasa.'),
          simHaz('mezcla', 'Hay **3 vasos** de agua a 80 °C. Cambia los vasos de agua **fría** hasta que la mezcla quede justo a **50 °C**.', { v: { a: 3, b: 1 }, mueve: ['b'], hasta: c => cerca(c.T, 50), sol: { b: 3 } },
            'Con cantidades iguales de la misma sustancia, el equilibrio queda en el punto medio: 50 °C.')]],
        'Tres caminos': [
          ['Paso a paso: reconocer el camino',
            xpMira('dibujo', 'Cada camino del calor tiene una **señal** que lo delata: contacto, un fluido que sube u ondas. Míralos uno por uno.', { dib: caminos, v: { p: 0, n: 0, c: 0, o: 0, s: 0, e: 0 }, alto: 198 }, [
              ['Conducción: el calor pasa por contacto, de una partícula a su vecina.', { p: 1, n: 2 }],
              ['Las partículas no viajan: se agitan y empujan a las de al lado, a lo largo de la varilla.', { n: 8 }],
              ['Convección: en un líquido o en un gas, lo caliente sube y lo frío baja.', { p: 2 }],
              ['Ahí el material sí viaja: el agua da vueltas dentro de la olla y reparte el calor.', { c: 1 }],
              ['Radiación: el calor viaja en ondas, sin tocar y sin nada en medio.', { p: 3, o: 1 }],
              ['Así llega el calor del Sol por el espacio vacío, y el de una plancha que no tocas.', { o: 2, s: 1 }],
              ['Para reconocer el camino pregunta: ¿hay contacto, un fluido que sube o solo ondas?', { e: 1 }],
            ], 'Conducción: contacto. Convección: un fluido caliente que sube. Radiación: ondas, aun en el vacío.'),
            xpHaz('hoja', 'Pon al margen el camino por el que viaja el calor en cada caso.', { modo: 'margen', rotulos: ['radiación', 'conducción', 'convección'], meta: [1, 0, 2], paras: [['El mango de metal de una olleta se calienta aunque no toca la llama'], ['Una lámpara mantiene tibios a los pollitos sin tocarlos, desde un lado'], ['El humo de una fogata sube arrastrado por el aire caliente']], pista: 'Mira si el calor recorre un sólido, si algo caliente sube o si llega sin nada en medio.' }, 'El mango conduce, la lámpara radia y el aire caliente sube por convección.')],
          ['Conductores y aislantes',
            xpMira('dibujo', 'No todos los materiales dejan pasar el calor igual. Los **conductores** lo dejan pasar rápido; los **aislantes**, muy despacio.', { dib: conduce, v: { m: 0, w: 0, a: 0, b: 0, c: 0, t: 0, d: 0 }, alto: 224 }, [
              ['Dos varillas, una de metal y otra de madera, con la punta en la misma llama.', {}],
              ['En el metal el calor recorre la varilla en segundos: es un buen conductor.', { m: 1, w: 0.06, a: 1 }],
              ['En la madera casi no avanza: es un aislante, deja pasar el calor muy despacio.', { w: 0.14, b: 1 }],
              ['Los mejores aislantes atrapan aire quieto: icopor, lana, plumas, cartón.', { c: 1 }],
              ['Un aislante no calienta ni enfría: solo frena el paso del calor, entre o salga.', { t: 1 }],
              ['Por eso un termo conserva caliente el tinto y también fría la limonada.', {}],
              ['Y una reja de metal se siente fría: le quita rápido el calor a tu mano.', { d: 1 }],
            ], 'Conductor: el calor pasa rápido (metales). Aislante: pasa despacio (aire quieto, icopor, lana, madera).'),
            simHaz('energia-vaso', 'Sirve chocolate a 90 °C y pon el reloj en **30 minutos**. Elige el **vaso** donde sigue por encima de **60 °C**.', { v: { m: 3, t: 0 }, hasta: (c, v) => v.t === 30 && c.T > 60, sol: { m: 1, t: 30 },
              predice: { q: '¿En cuál vaso se enfría más despacio el chocolate?', ops: ['en el de metal', 'en el de vidrio', 'en el de icopor'], bien: 2, porque: 'El icopor está lleno de aire quieto: es aislante y deja salir el calor muy despacio.' } },
            'A los 30 minutos, en icopor sigue cerca de 65 °C; en vidrio va por 41 °C y en metal por 26 °C.')],
          ['Cada vez más despacio',
            simMira('energia-vaso', 'Una bebida no se enfría parejo: al comienzo baja **rápido** y después cada vez **más despacio**. Mira la curva del vaso de vidrio.', { m: 2, t: 0 }, [
              ['Chocolate a 90 grados en un vaso de vidrio, en un cuarto a 20 grados.', {}],
              ['En los primeros 10 minutos baja 23 grados: hay mucha diferencia con el cuarto.', { t: 10 }, '$90 - 67 = 23$'],
              ['En los 10 siguientes baja cerca de 15: la diferencia con el cuarto ya es menor.', { t: 20 }],
              ['Entre más parecidas son las dos temperaturas, menos calor pasa en cada minuto.', { t: 30 }],
              ['Por eso la curva se va acostando al acercarse a los 20 grados.', { t: 50 }],
              ['Nunca cruza esa línea: al llegar al equilibrio el calor deja de pasar.', { t: 60 }],
              ['En metal la curva cae más rápido, pero termina en el mismo lugar: 20 grados.', { m: 3 }],
            ], 'El calor pasa más rápido cuanto mayor es la diferencia de temperatura: la curva se aplana al final.'),
            simHaz('energia-vaso', 'Con el vaso de vidrio, avanza los **minutos** hasta que en los últimos 10 el chocolate baje **menos de 5 °C**.', { v: { m: 2, t: 0 }, mueve: ['t'], hasta: c => c.baja10 != null && c.baja10 < 5, sol: { t: 50 } },
              'Cerca del equilibrio casi no hay diferencia de temperatura: el calor pasa muy despacio.')],
          ['El color y la radiación',
            simMira('energia-cajas', 'Dos cajas iguales al sol, una **negra** y otra **blanca**. Reciben la misma radiación: ¿se calientan lo mismo?', { t: 0, g: 1 }, [
              ['Las dos cajas empiezan a 25 grados, la temperatura del aire.', {}],
              ['El Sol les manda la misma radiación a las dos.', { t: 5 }],
              ['La negra absorbe casi toda esa radiación: se calienta rápido.', { t: 15 }],
              ['La blanca refleja la mayor parte: absorbe poco y se calienta poco.', { t: 25 }],
              ['A los 40 minutos la negra pasa de 58 grados y la blanca apenas llega a 32.', { t: 40 }],
              ['Una caja gris queda en medio: entre más oscuro el color, más radiación absorbe.', { g: 2 }],
              ['Por eso en clima caliente se usa ropa clara y los techos se pintan de blanco.', { g: 1 }],
            ], 'Lo oscuro absorbe más radiación y se calienta más; lo claro la refleja y se calienta menos.'),
            simHaz('energia-cajas', 'Deja las dos cajas al sol. Avanza los **minutos** hasta que la negra esté **20 °C** más caliente que la blanca.', { v: { t: 0, g: 1 }, mueve: ['t'], hasta: c => c.dif >= 20, sol: { t: 20 },
              predice: { q: 'Una caja negra y una blanca, iguales, al sol. ¿Cuál se calienta más?', ops: ['la blanca', 'la negra', 'las dos igual'], bien: 1, porque: 'El negro absorbe casi toda la radiación que le llega; el blanco refleja la mayor parte.' } },
            'A los 20 minutos la negra ya le lleva más de 20 °C a la blanca: absorbe mucha más radiación.')],
        ],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre el calor',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre el calor. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresC, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la lana da calor».', { p: 1 }],
            ['Un hielo envuelto en lana se derrite más despacio: la lana solo frena el calor que entra.', { r: 1 }],
            ['Segunda: «por la ventana abierta entra el frío».', { p: 2, r: 0 }],
            ['El frío no viaja. Lo que pasa es que el calor del cuarto sale hacia la calle.', { r: 1 }],
            ['Tercera: «lo que tiene más temperatura siempre entrega más calor».', { p: 3, r: 0 }],
            ['Una chispa a 1 000 grados casi no quema; una olla de agua a 80 sí: tiene mucha más energía.', { r: 1 }],
            ['Pregunta siempre qué está más caliente y hacia dónde pasa el calor.', { e: 1 }],
          ], 'Un aislante no produce calor, el frío no viaja y una temperatura alta no es mucha energía.'),
          xpHaz('dibujo', 'Una baldosa y un tapete llevan toda la noche en un cuarto a **18 °C**. Pon la temperatura de la **baldosa**.', { dib: (v, K) => K.t(170, 22, 'aire del cuarto: 18 °C', 's tm') + K.l(18, 104, 322, 104, 'lm')
            + K.r(40, 92, 110, 12, 'fz', 2) + K.r(190, 88, 110, 16, 'fg', 7) + K.t(95, 124, 'baldosa', 's tm') + K.t(245, 124, 'tapete', 's tm') + K.t(95, 76, `${R(v.b)} °C`, 'b ta') + K.t(245, 72, '18 °C', 'b'), v: { b: 12 }, metas: { b: 18 }, alto: 196,
            manijas: [{ k: 'b', min: 10, max: 26, paso: 2, et: 'temperatura de la baldosa (°C)' }], pista: 'Llevan horas en el mismo cuarto: piensa en el equilibrio térmico, no en cómo se sienten al pisarlas.' }, 'Están en equilibrio con el cuarto: 18 °C las dos. La baldosa se siente fría porque conduce mejor.')]],
      },
      practica: {
        'Paso a paso: reconocer el camino': ['energia-caminos-cocina'],
        'Cada vez más despacio': ['energia-curva-enfria'],
        'El color y la radiación': ['energia-termo'],
        'Unos cuestan más': ['energia-arena-agua'],
        'Más difícil: mezclar cantidades distintas': ['energia-mezcla-tina', 'completa-solucion'],
        'Errores sobre el calor': ['caza-error'],
      },
      cierre: 'El calor va de lo caliente a lo frío hasta el equilibrio, por conducción, convección o radiación; un aislante lo frena.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-energia-1', 'icf-cn-energia-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-gases.js
// Lecciones muy detalladas del mundo «icf-cn-gases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Gases y Disoluciones», para quien casi no sabe nada: qué es la presión y en qué se mide, qué quiere decir
// proporcional e inversa, la escala kelvin, y cada forma de medir la concentración (g/L, % en masa, mol/L, ppm) con un
// ejemplo resuelto despacio antes del ejercicio que la pide (`practica`). Tres modelos de simulación propios, al comienzo.
{
  const R = Math.round;
  const L = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // El buzo: bajo el agua la presión es 1 atm del aire más 1 atm por cada 10 m. El globo (24 L arriba) sigue a Boyle.
  SIM.modelos['gases-buzo'] = {
    alto: 170, v: { d: 0 },
    mandos: { d: { min: 0, max: 50, paso: 10, et: 'Profundidad (m)' } },
    calc: v => ({ P: 1 + v.d / 10, V: 24 / (1 + v.d / 10) }),
    dib(v, K, c) {
      const yc = 60 + v.d * 1.8, r = 6 + Math.sqrt(c.V) * 3.6;
      let h = K.r(14, 34, 200, 132, 'fa sn', 0) + K.l(14, 34, 214, 34, 'la') + K.t(20, 24, 'aire: 1 atm', 's tm', 'start');
      for (let k = 0; k <= 5; k++) h += K.l(214, 60 + k * 18, 222, 60 + k * 18, 'lm') + (k % 2 ? '' : K.t(226, 64 + k * 18, `${k * 10} m`, 's tm', 'start'));
      h += K.c(84, yc, r, 'fc') + VV.particulas(84 - r * 0.6, yc - r * 0.6, r * 1.2, r * 1.2, 8, { r: 2.4, a: 3, t: 1.2, tono: 'fA', semilla: 3 });
      h += K.l(143, yc + 2, 84 + r, yc, 'lm') + K.c(150, yc - 8, 6, 'fz') + K.r(143, yc - 2, 14, 16, 'fz', 5);
      return h + K.t(294, 50, 'presión', 's tm') + VV.num(294, 78, simV(c.P), 'atm') + K.t(294, 114, 'globo', 's tm') + VV.num(294, 142, simV(c.V), 'L');
    },
    lee: (v, c) => `$P = 1 + \\dfrac{${simX(v.d)}}{10} = ${simX(c.P)}\\ \\text{atm} \\qquad V = \\dfrac{24}{${simX(c.P)}} = ${simX(c.V)}\\ \\text{L}$`,
    dice: (v, c) => (v.d === 0 ? 'En la superficie solo empuja el aire: 1 atm, y el globo ocupa sus 24 L.' : `A ${simV(v.d)} m hay ${simV(c.P)} atm: el mismo aire, más apretado, ocupa ${simV(c.V)} L.`),
  };

  // Charles: un émbolo libre con una pesa (presión fija). El volumen sigue a los kelvin: V = T / 50.
  SIM.modelos['gases-charles'] = {
    alto: 170, v: { T: 300 },
    mandos: { T: { min: 150, max: 500, paso: 50, et: 'Temperatura (K)' } },
    calc: v => ({ V: v.T / 50 }),
    dib(v, K, c) {
      const yp = 150 - c.V * 11, cal = v.T >= 350;
      let h = K.r(40, yp, 110, c.V * 11, cal ? 'ff sn' : 'fa sn', 0) + VV.particulas(44, yp + 4, 102, c.V * 11 - 8, 10, { r: 3.5, a: 12, t: K.n(1.5 * Math.sqrt(300 / v.T)), tono: cal ? 'fF' : 'fA', semilla: 6 });
      h += K.pl([[40, 26], [40, 150], [150, 150], [150, 26]]) + K.r(40, yp - 8, 110, 8, 'fz', 2) + K.r(78, yp - 22, 34, 14, 'fg', 3);
      for (let k = 2; k <= 10; k += 2) h += K.l(150, 150 - k * 11, 158, 150 - k * 11, 'lm') + K.t(162, 154 - k * 11, `${k} L`, 's tm', 'start');
      h += K.t(95, 166, 'presión fija: 1 atm', 's tm');
      return h + K.t(280, 36, 'temperatura', 's tm') + VV.num(280, 64, R(v.T), 'K', 'tg') + K.t(280, 84, `${simV(R(v.T) - 273)} °C`, 's') + K.t(280, 112, 'volumen', 's tm') + VV.num(280, 140, simV(c.V), 'L');
    },
    lee: (v, c) => `$\\dfrac{V}{T} = \\dfrac{${simX(c.V)}}{${simX(v.T)}} = 0.02\\ \\text{L/K}$`,
    dice: (v, c) => `A ${simV(R(v.T))} K ocupa ${simV(c.V)} L: los litros siguen a los kelvin y su cociente no cambia.`,
  };

  // Un vaso: gramos de soluto y gramos de agua. Porcentaje en masa = soluto entre el total, por cien; el tono lo muestra.
  SIM.modelos['gases-vaso'] = {
    alto: 170, v: { s: 5, a: 100 },
    mandos: { s: { min: 0, max: 50, paso: 5, et: 'Soluto: sal (g)' }, a: { min: 100, max: 250, paso: 10, et: 'Solvente: agua (g)' } },
    calc: v => ({ total: v.s + v.a, pct: v.s / (v.s + v.a) * 100 }),
    dib(v, K, c) {
      const hh = c.total * 0.36, top = 150 - hh;
      let h = K.r(52, top, 116, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="52" y="${K.n(top)}" width="116" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, c.pct / 40))}"/>`;
      h += VV.particulas(56, top + 4, 108, hh - 8, v.s / 2.5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[50, 34], [50, 150], [170, 150], [170, 34]]);
      h += K.t(110, 166, `${simV(v.s)} g + ${simV(v.a)} g = ${simV(c.total)} g`, 's');
      return h + K.t(262, 50, 'porcentaje en masa', 's tm') + VV.num(262, 86, simV(c.pct), '%') + K.t(262, 108, 'de soluto', 's tm');
    },
    lee: (v, c) => `$\\dfrac{${simX(v.s)}}{${simX(v.s)} + ${simX(v.a)}} \\cdot 100 = ${simX(c.pct)}\\ \\%$`,
    dice: (v, c) => (v.s === 0 ? 'Sin soluto es solo agua: 0 %. Agrega gramos de sal y mira el tono.' : `De cada 100 g de disolución, ${simV(c.pct)} g son sal. Se divide entre el total, no entre el agua.`),
  };

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un vaso: borde, líquido (con tinte de 0 a 1), puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.75, puntos = 0, fondo = 0, tinte = 0) => {
    const yl = y + h * (1 - nivel), hl = y + h - 3 - yl;
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, hl, 'fa', 4);
    if (tinte > 0.01) s += `<rect class="xf fF sn" x="${K.n(x + 3)}" y="${K.n(yl)}" width="${K.n(w - 6)}" height="${K.n(hl)}" rx="4" opacity="${K.n(tinte)}"/>`;
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, hl - 20), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };
  // Ideas equivocadas como situación: a la izquierda el dibujo (lo que se cree y, luego, lo que pasa) y a la derecha las dos
  // frases. filas: [clave, se cree, pasa, dibujo(K, x, y, f)]; con v[clave] = 1 sale la idea y con 2, lo que pasa.
  const creePasa = filas => (v, K) => {
    let h = '';
    filas.forEach(([k, cree, pasa, dib], i) => {
      const y = 6 + i * 68;
      h += K.r(6, y, 328, 62, 'fc d', 10);
      h += K.f(v[k], dib(K, 12, y + 4, v[k] - 1) + K.t(124, y + 25, cree, 's tf', 'start'));
      h += K.f(v[k] - 1, K.t(124, y + 47, pasa, 's to', 'start'));
    });
    return h;
  };
  // Cuánto simula añade este archivo a una lección (la prueba de las simulaciones lleva la cuenta en XP_SUMA).
  const detalla = (id, o) => {
    const cuenta = () => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length, antes = cuenta();
    xpDetalla(id, o);
    XP_SUMA[id] = (XP_SUMA[id] || 0) + cuenta() - antes;
  };

  // =========================================================================================== 1 · leyes de los gases
  {
    // Un globo, una botella «vacía» y una jarra de un litro.
    const aire = (v, K) => {
      let h = K.f(v.a, K.c(64, 74, 40, 'fa') + K.p([[58, 120], [70, 120], [64, 112]], 'fa') + K.t(64, 142, 'globo inflado', 's'));
      h += K.f(v.b, VV.particulas(38, 48, 52, 52, 9, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' }));
      h += K.f(v.c, K.r(146, 58, 44, 66, 'fn', 8) + K.r(159, 36, 18, 24, 'fn', 4) + VV.particulas(150, 62, 36, 58, 6, { r: 3.5, a: 10, t: 1, semilla: 7, tono: 'fA' }) + K.t(168, 142, 'botella «vacía»', 's'));
      h += K.f(v.d, K.r(248, 50, 64, 74, 'fn', 6) + [1, 2, 3].map(k => K.l(248, 124 - k * 18.5, 258, 124 - k * 18.5, 'lm')).join('') + K.t(282, 94, '1 L', 'b ta') + K.t(280, 142, 'volumen: litros', 's'));
      return h + K.f(v.e, K.t(170, 174, 'un gas llena todo su recipiente', 's tg'));
    };
    // Una caja con partículas que chocan y la columna de aire sobre una persona.
    const presion = (v, K) => {
      let h = K.r(16, 30, 130, 96, 'fn', 6) + VV.particulas(20, 34, 122, 88, R(6 + 10 * v.n), { r: 3.5, a: 16, t: 0.9, semilla: 5, tono: 'fA' });
      h += K.f(v.a, [48, 78, 108].map(y => VV.flecha(146, y, 164, y, 'lg') + VV.flecha(16, y, 2, y, 'lg')).join(''));
      h += K.f(v.p, K.t(8, 146, 'presión: choques en la pared', 's tg', 'start'));
      h += K.f(v.n, K.t(8, 166, 'más partículas: más presión', 's ta', 'start'));
      h += K.f(v.b, K.r(236, 16, 52, 92, 'fa sn', 0) + VV.particulas(238, 18, 48, 88, 10, { r: 3, a: 10, t: 1, semilla: 2, tono: 'fA' }) + VV.persona(262, 136, '', 'fz') + K.l(206, 148, 318, 148, 'lm') + K.t(304, 60, 'aire', 's tm'));
      h += K.f(v.c, K.t(262, 168, 'junto al mar: 1 atm', 's tg'));
      return h + K.f(v.d, K.t(170, 192, 'una llanta inflada: más de 2 atm', 's'));
    };
    // Dos tablas: panes y precio (proporcional), llaves y minutos (inversa).
    const propor = (v, K) => {
      let h = K.r(6, 6, 160, 174, 'fc d', 10) + K.r(174, 6, 160, 174, 'fc d', 10);
      const tabla = (x, f, titulo, cls, tono, filas, pie) => {
        let s = K.f(f, K.t(x + 80, 28, titulo, cls));
        filas.forEach(([a, b], i) => { s += K.f(f - (i < 2 ? 1 : 2), K.r(x + 10, 38 + i * 36, 140, 30, tono, 8) + K.t(x + 44, 58 + i * 36, a, 's') + K.t(x + 106, 58 + i * 36, b, 's')); });
        return s + K.f(f - 2, K.t(x + 80, 168, pie, `s ${cls}`));
      };
      h += tabla(6, v.a, 'proporcional', 'ta', 'fa', [['2 panes', '1 000 pesos'], ['4 panes', '2 000 pesos'], ['6 panes', '3 000 pesos']], 'precio ÷ panes = 500');
      return h + tabla(174, v.b, 'inversa', 'tg', 'fg', [['1 llave', '12 min'], ['2 llaves', '6 min'], ['3 llaves', '4 min']], 'llaves × minutos = 12');
    };
    // Un cilindro con émbolo: 9 L a 2 atm que se aprietan hasta 6 atm.
    const cuentaBoyle = (v, K) => {
      const w = v.V * 26;
      let h = K.r(24, 30, 240, 60, 'fc', 4) + K.r(24, 30, w, 60, 'fa', 4) + VV.particulas(28, 34, w - 8, 52, 12, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' });
      h += K.r(24 + w, 28, 10, 64, 'fz', 3) + K.l(34 + w, 60, 300, 60, 'gr');
      h += K.f(v.a, K.t(24, 20, v.c > 0.5 && v.d < 0.5 ? '¿? L' : `${simV(R(v.V * 10) / 10)} L`, 'ta', 'start') + K.t(300, 20, v.c > 0.5 ? '6 atm' : '2 atm', 'tg', 'end'));
      h += K.f(v.b, K.t(170, 122, 'presión × volumen: 2 · 9 = 18', 's tg'));
      h += K.f(v.d, K.t(170, 144, 'volumen nuevo: 18 ÷ 6 = 3 L', 's to'));
      h += K.f(v.e, K.t(170, 166, 'presión × 3 → volumen ÷ 3', 's ta'));
      return h + K.f(v.f, K.t(170, 188, 'apretar nunca da más volumen', 's tf'));
    };
    // Dos termómetros lado a lado: Celsius y kelvin.
    const kelvin = (v, K) => {
      const y = k => 168 - k * 0.36;
      let h = K.r(104, 24, 12, 150, 'fc', 6) + K.r(224, 24, 12, 150, 'fc', 6) + K.t(110, 16, '°C', 'ta') + K.t(230, 16, 'K', 'tg');
      const raya = (k, f) => K.f(f, K.l(98, y(k), 122, y(k), 'lm') + K.l(218, y(k), 242, y(k), 'lm'));
      const fila = (k, c, rot, f, cls = '') => K.f(f, K.t(92, y(k) + 4, c, 's', 'end') + K.t(170, y(k) + 4, rot, `s ${cls}`));
      const kel = (k, s, f) => K.f(f, K.t(248, y(k) + 4, s, 's tg', 'start'));
      h += raya(273, v.b) + fila(273, '0', 'hielo se funde', v.b) + raya(373, v.c) + fila(373, '100', 'agua hierve', v.c);
      h += raya(0, v.d) + fila(0, '−273', 'cero absoluto', v.d - 1, 'tf') + kel(0, '0', v.d - 1) + kel(273, '273', v.e) + kel(373, '373', v.e);
      h += K.f(v.e, VV.flecha(128, 120, 212, 120, 'lg') + K.t(170, 112, 'sumar 273', 's tg'));
      h += K.f(v.g, VV.flecha(212, 148, 128, 148, 'la') + K.t(170, 140, 'restar 273', 's ta'));
      h += K.f(v.g, K.c(110, y(310), 4, 'fF') + K.c(230, y(310), 4, 'fF') + K.t(92, y(310) + 2, '37', 's tf', 'end') + K.t(248, y(310) + 2, '310', 's tf', 'start') + K.t(170, y(310) + 2, 'tu cuerpo', 's tf'));
      return h + K.f(v.h, K.t(170, 196, 'doble de kelvin: doble de energía', 's to'));
    };
    // Un tanque rígido con manómetro: 3 atm a 250 K que se calienta a 300 K.
    const gay = (v, K) => {
      const T = R(250 + 50 * v.t), P = R((3 + 0.6 * v.p) * 10) / 10, cal = v.t > 0.5, g = Math.PI * (1 - (P - 2) / 3);
      let h = K.r(24, 52, 126, 86, cal ? 'ff' : 'fa', 14) + VV.particulas(30, 58, 114, 74, 10, { r: 3.5, a: 14, t: K.n(1.3 - 0.5 * v.t), semilla: 4, tono: cal ? 'fF' : 'fA' });
      h += K.l(87, 46, 87, 52, 'lm') + K.c(87, 30, 18, 'fc') + K.l(87, 30, 87 + 13 * Math.cos(g), 30 - 13 * Math.sin(g), 'lg gr');
      h += K.f(v.a, K.t(87, 156, 'tanque rígido', 's tm') + K.t(245, 44, `${T} K`, 'b') + K.t(245, 72, cal && v.p < 0.5 ? '¿? atm' : `${simV(P)} atm`, 'b tg'));
      h += K.f(v.b, K.t(245, 100, '300 ÷ 250 = 1.2', 's ta'));
      h += K.f(v.c, K.t(245, 120, '3 · 1.2 = 3.6 atm', 's to'));
      h += K.f(v.d, K.t(245, 140, 'no es 3 + 50', 's tf'));
      return h + K.f(v.e, K.t(58, 190, 'Boyle: T fija', 's') + K.t(163, 190, 'Charles: P fija', 's') + K.t(276, 190, 'Gay-Lussac: V fijo', 's'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const eCrece = (K, x, y, f) => {
      let s = K.c(x + 52, y + 27, 25, 'fa');
      [[-12, -8], [10, -10], [0, 6], [-10, 10], [12, 8]].forEach(([a, b]) => { s += K.c(x + 52 + a * L(0.9, 1.25, f), y + 27 + b * L(0.9, 1.25, f), L(7, 3.5, f), 'fA'); });
      return s;
    };
    const eTermo = (K, x, y, f) => {
      const a = L(10, 42, f), b = L(20, 44, f);
      return K.r(x + 28, y + 4, 12, 48, 'fc', 6) + K.r(x + 30, y + 50 - a, 8, a, 'fF', 3) + K.r(x + 64, y + 4, 12, 48, 'fc', 6) + K.r(x + 66, y + 50 - b, 8, b, 'fF', 3);
    };
    const eJeringa = (K, x, y, f) => {
      const n = R(L(12, 6, f));
      let s = K.r(x + 8, y + 12, 88, 30, 'fc', 4) + K.r(x + 8, y + 12, 44, 30, 'fa', 4) + K.r(x + 52, y + 9, 7, 36, 'fz', 2) + K.l(x + 59, y + 27, x + 98, y + 27, 'gr');
      for (let i = 0; i < n; i++) s += K.c(x + 14 + (i % 6) * 6.4, y + (n <= 6 ? 27 : 20 + Math.floor(i / 6) * 13), 2.6, 'fA');
      return s;
    };

    detalla('icf-cn-gases-1', {
      antes: [
        ['Desde cero: el aire también es materia',
          xpMira('dibujo', 'Antes de las leyes, lo más básico: el **aire** es un **gas**, ocupa espacio y está hecho de partículas que no ves.', { dib: aire, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 186 }, [
            ['En Materia y Mezclas viste tres estados: sólido, líquido y gas.', {}],
            ['El aire es un gas: no se ve, pero infla un globo porque ocupa espacio.', { a: 1 }],
            ['Por dentro son partículas sueltas, muy separadas, que vuelan en todas direcciones.', { b: 1 }],
            ['Una botella «vacía» en realidad está llena de aire: de esas mismas partículas.', { c: 1 }],
            ['El espacio que ocupa un gas es su volumen y se mide en litros, L.', { d: 1 }],
            ['Un gas no tiene tamaño propio: se riega hasta llenar el recipiente donde esté.', { e: 1 }],
          ], 'Un gas es materia: partículas sueltas que llenan todo el recipiente. Su volumen se mide en litros.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre el aire.', { modo: 'toca', meta: [0, 2], paras: [['Una botella destapada y «vacía» está llena de partículas de aire'], ['El aire no ocupa espacio, porque no se ve'], ['Un gas se riega hasta llenar su recipiente'], ['Las partículas de un gas están pegadas y quietas']], pista: 'Recuerda el globo: algo lo mantiene inflado, aunque no lo veas.' }, 'El aire es materia: ocupa espacio y llena el recipiente, aunque no se vea.')],
      ],
      luego: {
        'Desde cero: qué es un gas': [
          ['Paso a paso: la presión y la atmósfera',
            xpMira('dibujo', 'La **presión** de un gas es el empuje de sus choques sobre cada pedazo de pared. Se mide en **atmósferas**, atm.', { dib: presion, v: { a: 0, p: 0, n: 0, b: 0, c: 0, d: 0 }, alto: 202 }, [
              ['Cada partícula que choca con la pared le da un empujoncito hacia afuera.', { a: 1 }],
              ['La presión es el empuje de todos esos choques sobre cada pedazo de pared.', { p: 1 }],
              ['Si metes más partículas en la misma caja, hay más choques: sube la presión.', { n: 1 }],
              ['El aire que nos rodea también choca contra todo: contra ti y contra la mesa.', { b: 1 }],
              ['A esa presión del aire, medida junto al mar, se le llama una atmósfera: 1 atm.', { c: 1 }],
              ['Una llanta inflada guarda aire a más de 2 atm: empuja más que el aire de afuera.', { d: 1 }],
            ], 'Presión: choques contra la pared. Más partículas, más presión. El aire junto al mar empuja con 1 atm.'),
            xpHaz('dibujo', 'Un balón rígido marca 1 atm con 5 bombazos de aire. Pon los **bombazos** para que marque **3 atm**.', {
              dib: (v, K) => K.c(110, 78, 54, 'fa') + VV.particulas(74, 42, 72, 72, R(v.b * 1.2), { r: 3.2, a: 14, t: 0.9, semilla: 6, tono: 'fA' }) + K.t(250, 46, 'presión', 's tm') + VV.num(250, 78, simV(v.b / 5), 'atm') + K.t(250, 104, `${R(v.b)} bombazos`, 's'),
              v: { b: 5 }, metas: { b: 15 }, alto: 200, manijas: [{ k: 'b', min: 5, max: 25, paso: 5, et: 'bombazos de aire' }],
              pista: 'Piensa cuántas veces más choques necesitas: hacen falta esas mismas veces más partículas.' }, 'Mismo balón y misma temperatura: el triple de partículas da el triple de choques, 3 atm.')],
          ['Paso a paso: proporcional o inversa',
            xpMira('dibujo', 'Dos palabras que usan todas las leyes de los gases: **proporcional** e **inversa**. Míralas con cosas de la casa.', { dib: propor, v: { a: 0, b: 0 }, alto: 186 }, [
              ['Proporcional: dos cantidades que crecen juntas, en la misma medida.', { a: 1 }],
              ['Dos panes cuestan 1 000 pesos; cuatro panes, 2 000. Doble de panes, doble de precio.', { a: 2 }],
              ['Al dividir el precio entre los panes siempre da 500: ese cociente no cambia.', { a: 3 }, '$1\\,000 \\div 2 = 2\\,000 \\div 4 = 500$'],
              ['Inversa: cuando una cantidad crece, la otra se achica en la misma medida.', { b: 1 }],
              ['Una llave llena el tanque en 12 minutos; dos llaves, en 6. Doble de llaves, mitad de tiempo.', { b: 2 }],
              ['Al multiplicar llaves por minutos siempre da 12: ese producto no cambia.', { b: 3 }, '$1 \\cdot 12 = 2 \\cdot 6 = 3 \\cdot 4$'],
            ], 'Proporcional: crecen juntas y su cociente no cambia. Inversa: una crece, la otra baja; su producto no cambia.'),
            xpHaz('dibujo', 'Tres llaves iguales llenan un tanque en **8 min**. Pon los **minutos** que tardan **seis** llaves.', {
              dib: (v, K) => {
                let h = K.r(34, 52, 150, 70, 'fn', 6) + K.r(37, 76, 144, 43, 'fa', 4);
                for (let i = 0; i < 6; i++) h += K.r(40 + i * 24, 20, 12, 18, 'fz', 3) + K.l(46 + i * 24, 38, 46 + i * 24, 50, 'la');
                return h + K.t(262, 44, '3 llaves · 8 min = 24', 's tm') + K.t(262, 76, `6 llaves · ${R(v.m)} min`, 's') + VV.num(262, 108, 6 * R(v.m), '', 6 * R(v.m) === 24 ? 'to' : 'tf');
              },
              v: { m: 16 }, metas: { m: 4 }, alto: 200, manijas: [{ k: 'm', min: 1, max: 16, paso: 1, et: 'minutos con seis llaves' }],
              pista: 'Es una relación inversa: el producto de llaves por minutos debe quedar igual que antes.' }, 'El doble de llaves tarda la mitad: $6 \\cdot 4 = 24$, igual que $3 \\cdot 8$.')],
        ],
        Boyle: [
          ['Paso a paso: una cuenta de Boyle',
            xpMira('dibujo', 'La ley de Boyle es una relación **inversa** entre presión y volumen. Resolvamos una cuenta despacio, en dos pasos.', { dib: cuentaBoyle, v: { V: 9, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['Un gas encerrado ocupa 9 litros a 2 atmósferas. La temperatura no va a cambiar.', { a: 1 }],
              ['Paso 1: multiplica presión por volumen. Ese producto es el que no cambia.', { b: 1 }, '$2 \\cdot 9 = 18$'],
              ['Se empuja el émbolo, la tapa que se desliza, hasta que la presión sube a 6 atm.', { c: 1 }],
              ['Paso 2: divide el producto entre la presión nueva. Quedan 3 litros.', { V: 3, d: 1 }, '$18 \\div 6 = 3$'],
              ['Revisa el sentido: la presión se triplicó y el volumen quedó en la tercera parte.', { e: 1 }],
              ['Si al apretar te da un volumen más grande, multiplicaste donde era dividir.', { f: 1 }],
            ], 'Boyle en dos pasos: el producto de presión por volumen del comienzo; luego se divide entre el dato nuevo.'),
            xpHaz('hoja', 'Un fuelle guarda 15 L de aire a 2 atm. Se aprieta, sin calentarlo, hasta 5 atm. Subraya su volumen.', { modo: 'toca', meta: [1], paras: [['37.5 L, porque la presión creció 2.5 veces.'], ['6 L, porque 30 entre 5 da 6.'], ['12 L, porque la presión subió 3 atm.']], pista: 'Primero el producto del comienzo; después reparte ese producto entre la presión nueva.' }, '$2 \\cdot 15 = 30$ y $30 \\div 5 = 6$ L: más presión, menos volumen.')],
          ['Paso a paso: el globo del buzo',
            simMira('gases-buzo', 'Bajo el agua la presión crece: al aire de arriba se le suma el **peso del agua**. Mira qué le pasa a un globo.', { d: 0 }, [
              ['En la superficie solo empuja el aire de arriba: la presión es de 1 atm.', {}],
              ['El agua también pesa y aprieta: cada 10 metros de agua suman 1 atm más.', { d: 10 }],
              ['A 20 metros son 3 atm: una del aire y dos del agua. El globo queda en la tercera parte.', { d: 20 }],
              ['Es Boyle: presión por volumen da siempre 24, porque el aire del globo es el mismo.', { d: 50 }],
              ['Al subir pasa lo contrario: la presión baja y el aire del globo se expande.', { d: 10 }],
              ['Por eso un buzo nunca sube aguantando el aire: se le hincharían los pulmones.', { d: 0 }],
            ], 'Bajo el agua: 1 atm del aire más 1 atm por cada 10 m. El aire encerrado se encoge según Boyle.'),
            simHaz('gases-buzo', 'Un buzo baja con un globo de 24 L. Cambia la **profundidad** hasta que el globo ocupe **6 L**.',
              { v: { d: 0 }, hasta: c => simCasi(c.V, 6), sol: { d: 30 },
                predice: { q: 'Si el buzo baja de 10 m a 20 m, la presión sobre el globo…', ops: ['se duplica', 'pasa de 2 a 3 atm', 'no cambia'], bien: 1,
                  porque: 'Cuenta también el aire: son 2 atm a 10 m y 3 atm a 20 m. No es el doble.' } },
              'Para la cuarta parte del volumen hacen falta 4 atm: 1 del aire y 3 del agua, o sea 30 m.')],
        ],
        Charles: [
          ['Paso a paso: una cuenta de Charles',
            simMira('gases-charles', 'La ley de Charles es una relación **proporcional** entre el volumen y los kelvin, a presión fija. Una cuenta, despacio.', { T: 250 }, [
              ['Un émbolo libre, que sube y baja, encierra 5 litros de gas a −23 °C.', {}],
              ['Paso 1: pasa a kelvin. Menos 23 más 273 son 250 K.', {}, '$-23 + 273 = 250$'],
              ['Se calienta hasta 77 °C, que son 350 K. El émbolo sube: la presión sigue igual.', { T: 350 }, '$77 + 273 = 350$'],
              ['Paso 2: ¿por cuánto se multiplicaron los kelvin? 350 entre 250 da 1.4.', {}, '$350 \\div 250 = 1.4$'],
              ['Paso 3: el volumen se multiplica por lo mismo. 5 por 1.4 son 7 litros.', {}, '$5 \\cdot 1.4 = 7$'],
              ['Al enfriar pasa lo mismo al revés: a 150 K quedan apenas 3 litros.', { T: 150 }],
            ], 'Charles en tres pasos: a kelvin, cuántas veces cambiaron los kelvin, y el volumen cambia esas mismas veces.'),
            simHaz('gases-charles', 'El émbolo libre encierra 8 L de gas a 400 K. Cambia la **temperatura** hasta que el gas ocupe **6 L**.',
              { v: { T: 400 }, hasta: c => simCasi(c.V, 6), sol: { T: 300 },
                predice: { q: 'Si los kelvin bajan a la mitad, con la misma presión, el volumen…', ops: ['baja a la mitad', 'no cambia', 'se duplica'], bien: 0,
                  porque: 'A presión fija el volumen sigue a los kelvin: mitad de kelvin, mitad de litros.' } },
              'De 8 L a 6 L es quedar en tres cuartos: los kelvin también, de 400 a 300.')],
        ],
        'Recipiente rígido': [
          ['Paso a paso: Gay-Lussac con números',
            xpMira('dibujo', 'En un recipiente rígido manda la ley de **Gay-Lussac**: la presión es **proporcional** a los kelvin.', { dib: gay, v: { t: 0, p: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Un tanque de acero no puede crecer: su volumen es fijo. Marca 3 atm a 250 K.', { a: 1 }],
              ['Se calienta hasta 300 K. Las partículas van más rápido y golpean más fuerte.', { t: 1 }],
              ['Paso 1: ¿por cuánto se multiplicaron los kelvin? 300 entre 250 da 1.2.', { b: 1 }, '$300 \\div 250 = 1.2$'],
              ['Paso 2: la presión se multiplica por lo mismo. 3 por 1.2 son 3.6 atm.', { p: 1, c: 1 }, '$3 \\cdot 1.2 = 3.6$'],
              ['Ojo: subió 50 kelvin, pero a la presión no se le suman 50. Se multiplica.', { d: 1 }],
              ['Las tres leyes se distinguen por lo que queda fijo: temperatura, presión o volumen.', { e: 1 }],
            ], 'Gay-Lussac: con el volumen fijo, la presión cambia las mismas veces que los kelvin.'),
            simHaz('gas', 'Un tanque rígido de 4 L está a 4 atm. Baja la **temperatura** hasta que la presión sea de **1 atm**.',
              { v: { V: 4, T: 600 }, mueve: ['T'], hasta: c => simCasi(c.P, 1), sol: { T: 150 },
                predice: { q: 'Para bajar la presión a la cuarta parte, sin cambiar el volumen, los kelvin deben…', ops: ['bajar a la cuarta parte', 'bajar 4 K', 'quedar iguales'], bien: 0,
                  porque: 'A volumen fijo la presión sigue a los kelvin: la cuarta parte de 600 K son 150 K.' } },
              'De 600 K a 150 K los kelvin quedan en la cuarta parte, y la presión también: de 4 a 1 atm.')],
        ],
        'Más difícil: la gráfica de Boyle': [
          ['Errores con los gases',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes sobre los gases. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: las partículas crecen', 'pasa: corren y se separan', eCrece], ['b', 'idea: de 10 a 20 °C, el doble', 'pasa: 283 a 293 K, casi igual', eTermo], ['c', 'idea: aparece más gas', 'pasa: el mismo, más apretado', eJeringa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: al calentar un gas, cada partícula se infla y por eso ocupa más.', { a: 1 }],
              ['Lo que pasa: las partículas siguen del mismo tamaño; van más rápido y se separan.', { a: 2 }],
              ['Idea equivocada: pasar de 10 °C a 20 °C es duplicar la temperatura del gas.', { b: 1 }],
              ['Lo que pasa: en kelvin va de 283 a 293. Sube muy poco, menos de un 4 %.', { b: 2 }],
              ['Idea equivocada: al apretar una jeringa tapada aparece más gas adentro.', { c: 1 }],
              ['Lo que pasa: son las mismas partículas en menos espacio. Por eso chocan más.', { c: 2 }],
            ], 'Las partículas no crecen ni se multiplican: cambian su rapidez y su separación. Las cuentas van en kelvin.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Al calentar un globo, sus partículas se mueven más rápido y se separan'], ['De 50 °C a 100 °C un gas duplica su volumen, si la presión no cambia'], ['Al apretar aire en una jeringa tapada, la cantidad de aire es la misma'], ['A 0 °C las partículas de un gas ya están quietas']], pista: 'Revisa en cada una si la cuenta está en kelvin y si alguna partícula aparece, crece o se detiene.' }, 'De 323 K a 373 K no hay el doble; y a 0 °C, que son 273 K, las partículas todavía se mueven.')],
        ],
      },
      previo: {
        Charles: [
          ['Paso a paso: la escala kelvin',
            xpMira('dibujo', 'Las leyes de los gases usan la temperatura en **kelvin**, K: una escala que empieza donde el movimiento se acaba.', { dib: kelvin, v: { b: 0, c: 0, d: 0, e: 0, g: 0, h: 0 }, alto: 204 }, [
              ['El termómetro de la casa marca grados Celsius: 0 donde el hielo se funde.', { b: 1 }],
              ['Y 100 donde el agua hierve junto al mar. Pero el cero de Celsius no es «nada».', { c: 1 }],
              ['Al enfriar un gas, sus partículas van más lento. Hay un frío en que casi se detendrían.', { d: 1 }],
              ['Ese frío es −273 °C: el cero absoluto. Los kelvin empiezan a contar desde ahí.', { d: 2 }],
              ['Por eso, para pasar de Celsius a kelvin se suman 273. El hielo se funde a 273 K.', { e: 1 }, '$0 + 273 = 273$'],
              ['Y para volver se restan: tu cuerpo, a 310 K, está a 37 °C.', { g: 1 }, '$310 - 273 = 37$'],
              ['En kelvin no hay negativos, y el doble de kelvin sí es el doble de energía de movimiento.', { h: 1 }],
            ], 'Kelvin = Celsius + 273. Celsius = kelvin − 273. El cero de kelvin es el frío máximo.'),
            xpHaz('dibujo', 'Un horno de laboratorio debe quedar a **323 K**. Mueve el termómetro hasta esa temperatura, en **grados Celsius**.', {
              dib: (v, K) => K.r(40, 60, 260, 22, 'fc', 11) + K.r(40, 60, 26 + v.c * 2.34, 22, 'fF', 11) + K.c(40, 71, 18, 'fF') + VV.num(170, 40, R(v.c), '°C', 'tf') + K.t(170, 118, 'meta del horno: 323 K', 's tm'),
              v: { c: 0 }, metas: { c: 50 }, alto: 200, manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'grados Celsius' }],
              pista: 'Para volver de kelvin a Celsius se quita lo mismo que se había sumado.' }, '$323 - 273 = 50$: el horno queda a 50 °C.')],
        ],
      },
      practica: {
        'Paso a paso: la presión y la atmósfera': ['gases-balon-bombazos'],
        'Paso a paso: una cuenta de Boyle': ['gases-jeringa-manometro'],
        'Paso a paso: una cuenta de Charles': ['gases-globo-congelador'],
        'Paso a paso: Gay-Lussac con números': ['gases-lata-y-globo'],
        'Más difícil: la gráfica de Boyle': ['gases-curva-boyle'],
        'Errores con los gases': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Mira qué queda fijo. Boyle: presión por volumen no cambia. Charles y Gay-Lussac: siguen a los kelvin (°C + 273).',
    });
  }

  // ================================================================================================ 2 · concentración
  {
    // Un vaso donde el azúcar se disuelve y tres tarjetas de unidades.
    const medidas = (v, K) => {
      const dis = Math.min(1, v.b);
      let h = K.f(v.a, vaso(K, 24, 40, 84, 96, 0.75, 12 * dis, 12 * (1 - dis)) + K.t(66, 156, dis < 0.5 ? 'azúcar en el fondo' : 'azúcar disuelta', 's'));
      h += K.f(v.b - 1, K.t(72, 176, '200 g + 10 g = 210 g', 's tg'));
      h += K.f(v.c, K.r(150, 14, 182, 70, 'fg', 10) + K.t(241, 34, 'masa: gramos', 's') + K.t(241, 54, '1 g = 1 000 mg', 's') + K.t(241, 72, '1 kg = 1 000 g', 's'));
      h += K.f(v.d, K.r(150, 92, 182, 52, 'fa', 10) + K.t(241, 112, 'volumen: litros', 's') + K.t(241, 132, '1 L = 1 000 mL', 's'));
      return h + K.f(v.e, K.r(150, 152, 182, 36, 'fc', 10) + K.t(241, 175, '1 mL de agua pesa 1 g', 's'));
    };
    // 21 g en 3 L, repartidos en tres botellas de un litro.
    const gpl = (v, K) => {
      const dots = (x, y, w, hh, n) => { let s = ''; for (let i = 0; i < n; i++) s += K.c(x + 8 + (i * 29) % (w - 16), y + 8 + (i * 17) % (hh - 16), 2.8, 'fk'); return s; };
      let h = K.f(v.a, K.r(20, 34, 90, 110, 'fn', 6) + K.r(23, 54, 84, 87, 'fa', 4) + dots(23, 54, 84, 87, 21) + K.t(65, 162, '21 g en 3 L', 's'));
      h += K.f(v.b, [150, 212, 274].map(x => K.r(x, 64, 48, 80, 'fn', 6) + K.r(x + 3, 80, 42, 61, 'fa', 4) + dots(x + 3, 80, 42, 61, 7) + K.t(x + 24, 162, '1 L · 7 g', 's')).join(''));
      h += K.f(v.c, K.t(236, 30, '21 ÷ 3 = 7 g/L', 'tg'));
      h += K.f(v.d, K.t(236, 50, '«por cada litro»', 's tm'));
      h += K.f(v.e, K.t(170, 186, 'otro vaso: 10 g en 1 L = 10 g/L', 's ta'));
      return h + K.f(v.g, K.t(170, 206, 'gramos = 7 g/L · 3 L = 21 g', 's to'));
    };
    // 12 g de sal en 138 g de agua.
    const pmasa = (v, K) => {
      let h = K.f(v.a, K.r(20, 34, 24, 34, 'fg', 3) + K.r(44, 34, 276, 34, 'fa', 3) + K.t(20, 26, 'sal: 12 g', 's tg', 'start') + K.t(320, 26, 'agua: 138 g', 's ta', 'end'));
      h += K.f(v.b, K.cota(20, 80, 320, 80, 'disolución: 150 g', 'to'));
      h += K.f(v.c, K.t(96, 126, '12 ÷ 150 = 0.08', 'tg'));
      h += K.f(v.d, K.t(250, 126, '0.08 × 100 = 8 %', 'to'));
      h += K.f(v.e, K.r(70, 142, 200, 20, 'fa', 3) + K.r(70, 142, 16, 20, 'fg', 3) + K.t(170, 180, 'en cada 100 g: 8 g de sal', 's'));
      return h + K.f(v.g, K.t(170, 204, 'entre el total, no entre el agua', 's tf'));
    };
    // El mol, la masa molar y una jarra de 4 L con 2 mol.
    const molar = (v, K) => {
      const bolsa = (x, y) => K.r(x - 20, y - 16, 40, 32, 'fg', 9) + K.t(x, y + 4, '1 mol', 's');
      let h = K.f(v.a, bolsa(50, 40) + K.t(86, 36, 'un mol: un paquete de', 's', 'start') + K.t(86, 53, '6.02 × 10²³ partículas', 's ta', 'start'));
      h += K.f(v.b, K.t(170, 84, 'glucosa: 1 mol pesa 180 g', 's tg'));
      h += K.f(v.c, K.t(170, 106, '360 g ÷ 180 = 2 mol', 'tg'));
      h += K.f(v.d, K.r(40, 120, 110, 70, 'fn', 6) + K.r(43, 134, 104, 53, 'fa', 4) + bolsa(72, 162) + bolsa(118, 162) + K.t(95, 206, '4 L de disolución', 's'));
      h += K.f(v.e, K.t(244, 146, '2 mol ÷ 4 L', 's') + K.t(244, 172, '0.5 mol/L', 'b to'));
      return h + K.f(v.g, K.t(244, 196, 'se escribe 0.5 M', 's tm'));
    };
    // Un miligramo en un kilogramo, y un tanque con flúor.
    const ppm = (v, K) => {
      let h = K.f(v.a, K.r(20, 16, 84, 84, 'fa', 4) + K.c(96, 92, 2.2, 'fF') + K.t(62, 62, '1 kg', 'b') + K.t(62, 118, '= 1 000 000 mg', 's') + K.ar(126, 92, 102, 92, 'lg') + K.t(130, 96, '1 mg', 's tf', 'start'));
      h += K.f(v.b, K.t(250, 38, '1 ppm =', 'tg') + K.t(250, 58, '1 mg por cada kg', 's'));
      h += K.f(v.c, K.r(176, 74, 148, 44, 'fc', 8) + K.t(250, 92, 'flúor: 12 mg', 's') + K.t(250, 109, 'agua: 8 kg', 's'));
      h += K.f(v.d, K.t(170, 148, '12 mg ÷ 8 kg = 1.5 ppm', 'to'));
      h += K.f(v.e, K.t(170, 172, 'si viene en gramos: 1 g = 1 000 mg', 's tm'));
      return h + K.f(v.g, K.t(170, 196, 'en agua: 1 kg ≈ 1 L, o sea mg/L', 's ta'));
    };
    // Medio litro a 40 g/L que se lleva a 8 g/L: los mismos 20 puntos en más agua.
    const c1v1 = (v, K) => {
      const dots = (x, y, w, hh) => { let s = ''; for (let i = 0; i < 20; i++) s += K.c(x + 5 + (i * 13) % (w - 10), y + 4 + (i * 7) % Math.max(1, hh - 8), 2.4, 'fk'); return s; };
      const agua = (x, y, hh, op) => K.r(x, y, 66, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="${x}" y="${y}" width="66" height="${hh}" opacity="${op}"/>`;
      let h = K.f(v.a, agua(32, 120, 20, 0.6) + dots(32, 120, 66, 20) + K.pl([[30, 30], [30, 140], [100, 140], [100, 30]]) + K.t(65, 158, '0.5 L a 40 g/L', 's'));
      h += K.f(v.b, K.t(65, 178, '40 · 0.5 = 20 g', 's tg'));
      h += K.f(v.c, VV.flecha(112, 100, 168, 100, 'lm') + K.t(140, 92, '+ agua', 's ta') + agua(182, 40, 100, 0.12) + dots(182, 40, 66, 100) + K.pl([[180, 30], [180, 140], [250, 140], [250, 30]]) + K.t(215, 158, v.d > 0.5 ? '2.5 L a 8 g/L' : '¿? L a 8 g/L', 's'));
      h += K.f(v.d, K.t(215, 178, '20 ÷ 8 = 2.5 L', 's to'));
      h += K.f(v.e, K.t(296, 84, 'agua:', 's tm') + K.t(296, 102, '2.5 − 0.5', 's') + K.t(296, 122, '= 2 L', 'ta'));
      return h + K.f(v.g, K.t(170, 206, 'C₁ · V₁ = C₂ · V₂: 40 · 0.5 = 8 · 2.5', 's tg'));
    };
    // Tres vasos: diluida, concentrada y saturada (con granos en el fondo).
    const tresVasos = (v, K) => {
      let h = K.f(v.a, vaso(K, 20, 32, 84, 90, 0.75, 4, 0, 0.1) + K.t(62, 142, 'diluida', 'ta'));
      h += K.f(v.b, vaso(K, 128, 32, 84, 90, 0.75, 14, 0, 0.45) + K.t(170, 142, 'concentrada', 'tg'));
      h += K.f(v.c, vaso(K, 236, 32, 84, 90, 0.75, 18, 6 * Math.min(1, v.e), 0.7) + K.f(v.d, K.t(278, 142, 'saturada', 'tf')));
      h += K.f(v.d, K.t(170, 168, 'a 20 °C: 36 g de sal en 100 g de agua', 's'));
      h += K.f(v.e, K.t(334, 22, 'lo que sobra, al fondo', 's tm', 'end'));
      return h + K.f(v.g, K.t(170, 192, 'saturada: llegó al tope', 's to'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const tinte = (K, x, y, w, hh, op) => K.r(x, y, w, hh, 'fa', 4) + `<rect class="xf fF sn" x="${K.n(x)}" y="${K.n(y)}" width="${w}" height="${hh}" rx="4" opacity="${K.n(op)}"/>`;
    const eOlla = (K, x, y, f) => tinte(K, x + 4, y + 16, 62, 34, L(0.75, 0.15, f)) + tinte(K, x + 76, y + 28, 22, 22, L(0.15, 0.75, f));
    const eAgua = (K, x, y, f) => {
      const n = R(L(4, 10, f));
      let s = K.r(x + 26, y + 4, 52, 48, 'fn', 5) + K.r(x + 29, y + 12, 46, 37, 'fa', 3);
      for (let i = 0; i < n; i++) s += K.c(x + 36 + (i % 5) * 8, y + 24 + Math.floor(i / 5) * 14, 2.8, 'fk');
      return s;
    };
    const eBolsa = (K, x, y, f) => K.r(x + 16, y + 12, 72, 34, 'fg', 10) + K.t(x + 52, y + 34, f < 0.5 ? '5 g' : '5 000 mg', 's');

    detalla('icf-cn-gases-2', {
      antes: [
        ['Desde cero: disolver y medir cantidades',
          xpMira('dibujo', 'Antes de medir qué tan cargada está una bebida, repasa qué es **disolver** y en qué **unidades** se mide.', { dib: medidas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 196 }, [
            ['En Materia y Mezclas viste mezclas homogéneas: las que se ven iguales en todas partes.', { a: 1 }],
            ['Al revolver, el azúcar se disuelve: se reparte partícula por partícula y deja de verse.', { b: 1 }],
            ['No desapareció: sigue ahí. Por eso el agua queda dulce y pesa más que antes.', { b: 2 }],
            ['Las masas se miden en gramos. Un gramo tiene 1 000 miligramos; un kilogramo, 1 000 gramos.', { c: 1 }],
            ['Los líquidos se miden por su volumen: un litro tiene 1 000 mililitros.', { d: 1 }],
            ['Un dato útil: un mililitro de agua pesa un gramo; un litro, un kilogramo.', { e: 1 }],
          ], 'Disolver es repartir, no desaparecer. 1 g = 1 000 mg, 1 kg = 1 000 g, 1 L = 1 000 mL.'),
          xpHaz('hoja', 'Pon al margen la cantidad que es **igual** a cada una.', { modo: 'margen', rotulos: ['2 000 mg', '500 mL', '3 000 g'], meta: [1, 2, 0], paras: [['Medio litro de leche'], ['Tres kilogramos de arroz'], ['Dos gramos de sal']], pista: 'Cada unidad grande trae mil de la pequeña.' }, 'Medio litro son 500 mL, 3 kg son 3 000 g y 2 g son 2 000 mg.')],
      ],
      luego: {
        'Desde cero: soluto, solvente y disolución': [
          ['Paso a paso: gramos por litro',
            xpMira('dibujo', 'La forma más directa de medir la **concentración**: cuántos **gramos de soluto** le tocan a **cada litro**.', { dib: gpl, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En una jarra hay 21 gramos de panela disueltos en 3 litros de bebida.', { a: 1 }],
              ['Imagina repartir esa bebida en tres botellas de un litro: el soluto se reparte igual.', { b: 1 }],
              ['A cada litro le tocan 7 gramos. Esa es la concentración: 7 gramos por litro.', { c: 1 }, '$21 \\div 3 = 7$'],
              ['Se escribe 7 g/L. La rayita se lee «por cada»: gramos por cada litro.', { d: 1 }],
              ['Un vaso con 10 g en 1 litro tiene menos panela, pero está más cargado: 10 g/L.', { e: 1 }],
              ['Y al revés: si conoces los g/L y los litros, multiplicas para saber los gramos.', { g: 1 }, '$7 \\cdot 3 = 21$'],
            ], 'Concentración en g/L: gramos de soluto entre litros de disolución. Dice cuánto hay en cada litro.'),
            simHaz('diluye', 'Hay 2 L de agua de panela muy clara. Agrega **soluto** hasta que quede a **25 g por litro**.',
              { v: { g: 10, V: 2 }, mueve: ['g'], hasta: c => simCasi(c.conc, 25), sol: { g: 50 },
                predice: { q: 'Si se duplican los gramos de soluto en los mismos litros, la concentración…', ops: ['se duplica', 'no cambia', 'baja a la mitad'], bien: 0,
                  porque: 'El doble de gramos en los mismos litros: a cada litro le toca el doble.' } },
              'Para 25 g en cada litro, con 2 litros, hacen falta $25 \\cdot 2 = 50$ g.')],
        ],
        'Soluto y disolución': [
          ['Paso a paso: molaridad',
            xpMira('dibujo', 'En química el soluto se cuenta en **moles**. La **molaridad** dice cuántos moles hay en cada litro: mol/L.', { dib: molar, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En Reacciones y Cantidades viste el mol: un paquete con un número fijo y enorme de partículas.', { a: 1 }],
              ['La masa molar dice cuánto pesa un mol. Un mol de glucosa, un azúcar, pesa 180 gramos.', { b: 1 }],
              ['Entonces 360 gramos de glucosa son 2 moles: divide los gramos entre la masa molar.', { c: 1 }, '$360 \\div 180 = 2$'],
              ['Esos 2 moles se disuelven en agua hasta completar 4 litros de disolución.', { d: 1 }],
              ['Molaridad: moles de soluto entre litros de disolución. 2 entre 4 da 0.5 mol/L.', { e: 1 }, '$2 \\div 4 = 0.5$'],
              ['También se escribe 0.5 M. Es la misma idea de los g/L, pero contando en moles.', { g: 1 }],
            ], 'Molaridad: moles de soluto entre litros de disolución, en mol/L. Moles: gramos entre la masa molar.'),
            xpHaz('dibujo', 'Hay **3 mol** de sal disueltos. Ajusta el **volumen** de la disolución para que quede a **1.5 mol/L**.', {
              dib: (v, K) => {
                const hh = v.V * 16;
                let s = K.r(50, 20, 110, 104, 'fn', 6) + K.r(53, 121 - hh, 104, hh, 'fa', 4);
                for (let i = 0; i < 3; i++) s += K.c(75 + i * 30, 110, 9, 'fg');
                for (let k = 2; k <= 6; k += 2) s += K.l(160, 121 - k * 16, 168, 121 - k * 16, 'lm') + K.t(172, 125 - k * 16, `${k} L`, 's tm', 'start');
                return s + K.t(262, 50, `3 mol en ${simV(v.V)} L`, 's') + VV.num(262, 84, simV(3 / v.V)) + K.t(262, 104, 'mol/L', 's tm');
              },
              v: { V: 6 }, metas: { V: 2 }, alto: 200, manijas: [{ k: 'V', min: 1, max: 6, paso: 0.5, et: 'volumen de la disolución (L)' }],
              pista: 'Busca el volumen que, al repartir los 3 moles, le deje 1.5 a cada litro.' }, '$3 \\div 2 = 1.5$ mol/L: tres moles repartidos en dos litros.')],
          ['Paso a paso: partes por millón',
            xpMira('dibujo', 'Para cantidades diminutas se usan las **partes por millón**, ppm: miligramos de soluto en cada kilogramo.', { dib: ppm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['Un kilogramo tiene un millón de miligramos. Un miligramo ahí es una parte por millón.', { a: 1 }],
              ['Por eso 1 ppm es 1 miligramo de soluto por cada kilogramo de disolución.', { b: 1 }],
              ['Un tanque tiene 12 miligramos de flúor disueltos en 8 kilogramos de agua.', { c: 1 }],
              ['Divide los miligramos entre los kilogramos: 12 entre 8 da 1.5 ppm.', { d: 1 }, '$12 \\div 8 = 1.5$'],
              ['Antes de dividir revisa las unidades: si el soluto viene en gramos, pásalo a miligramos.', { e: 1 }],
              ['En agua, un kilogramo es casi un litro: por eso también verás miligramos por litro.', { g: 1 }],
            ], 'ppm: miligramos de soluto entre kilogramos de disolución. Sirve para cantidades muy pequeñas.'),
            xpHaz('dibujo', 'Un tanque tiene **5 kg** de agua. Pon los **miligramos** de cloro para que quede a **3 ppm**.', {
              dib: (v, K) => {
                let s = K.r(40, 24, 130, 96, 'fn', 8) + K.r(43, 40, 124, 77, 'fa', 5);
                for (let i = 0; i < R(v.mg); i++) s += K.c(54 + (i % 7) * 17, 54 + Math.floor(i / 7) * 22, 2.6, 'fF');
                return s + K.t(105, 138, '5 kg de agua', 's tm') + K.t(256, 50, `${R(v.mg)} mg ÷ 5 kg`, 's') + VV.num(256, 84, simV(R(v.mg) / 5)) + K.t(256, 104, 'ppm', 's tm');
              },
              v: { mg: 0 }, metas: { mg: 15 }, alto: 200, manijas: [{ k: 'mg', min: 0, max: 20, paso: 1, et: 'miligramos de cloro' }],
              pista: 'Cada ppm es 1 mg por cada kilogramo, y en este tanque hay varios kilogramos.' }, '$15 \\div 5 = 3$ ppm: tres miligramos por cada kilogramo.')],
        ],
        Diluir: [
          ['Paso a paso: la cuenta de diluir',
            xpMira('dibujo', 'Al diluir, el soluto **no se pierde**: lo que había antes es lo que hay después. De ahí sale $C_1 \\cdot V_1 = C_2 \\cdot V_2$.', { dib: c1v1, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Hay medio litro de un jarabe muy cargado: 40 gramos por litro.', { a: 1 }],
              ['Paso 1: ¿cuánto soluto hay? Concentración por volumen: 40 por 0.5 son 20 gramos.', { b: 1 }, '$40 \\cdot 0.5 = 20$'],
              ['Se quiere bajar a 8 g/L agregando solo agua. Los 20 gramos siguen siendo 20.', { c: 1 }],
              ['Paso 2: ¿en cuántos litros quedan 20 gramos a 8 por litro? En 2.5 litros.', { d: 1 }, '$20 \\div 8 = 2.5$'],
              ['Paso 3: ya había medio litro. El agua que se agrega es la diferencia: 2 litros.', { e: 1 }, '$2.5 - 0.5 = 2$'],
              ['En una línea: concentración por volumen de antes es igual a la de después.', { g: 1 }, '$40 \\cdot 0.5 = 8 \\cdot 2.5$'],
            ], 'Al diluir, $C_1 \\cdot V_1 = C_2 \\cdot V_2$: el soluto es el mismo. El agua agregada es $V_2 - V_1$.'),
            xpHaz('dibujo', 'Hay **1 L** de tinta a **18 g/L**. Mueve el **agua que agregas** hasta dejarla a **6 g/L**.', {
              dib: (v, K) => {
                const V = 1 + v.w, hh = V * 20;
                const s = K.r(52, 123 - hh, 96, hh, 'fa sn', 0) + `<rect class="xf fA sn" x="52" y="${K.n(123 - hh)}" width="96" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, 0.05 + 0.75 / V))}"/>` + K.pl([[50, 16], [50, 124], [150, 124], [150, 16]]);
                return s + K.t(100, 142, `volumen: ${simV(V)} L`, 's tm') + K.t(256, 44, `18 g ÷ ${simV(V)} L`, 's') + VV.num(256, 78, simV(18 / V)) + K.t(256, 98, 'g por litro', 's tm');
              },
              v: { w: 0 }, metas: { w: 2 }, alto: 200, manijas: [{ k: 'w', min: 0, max: 4, paso: 0.5, et: 'agua agregada (L)' }],
              pista: 'Los 18 g no cambian. Busca en cuántos litros quedan a 6 por litro y descuenta el litro que ya había.' }, 'Los 18 g a 6 g/L llenan 3 L: como ya había 1 L, se agregan 2 L.')],
        ],
        'Otras cosas que se hacen': [
          ['Paso a paso: diluida, concentrada y saturada',
            xpMira('dibujo', 'Tres palabras describen una disolución sin dar números: **diluida**, **concentrada** y **saturada**.', { dib: tresVasos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 202 }, [
              ['Diluida: tiene poco soluto para su cantidad de solvente. Un tinto claro.', { a: 1 }],
              ['Concentrada: tiene mucho soluto en el mismo solvente. Un tinto bien cargado.', { b: 1 }],
              ['Pero no cabe soluto sin fin: hay un máximo que se puede disolver.', { c: 1 }],
              ['Saturada: ya tiene disuelto ese máximo. Para la sal, 36 g en 100 g de agua, a 20 °C.', { d: 1 }],
              ['Si echas más, no se disuelve: se queda en el fondo, y la concentración no sube.', { e: 1 }],
              ['Diluida y concentrada comparan; saturada dice que llegó al tope a esa temperatura.', { g: 1 }],
            ], 'Diluida: poco soluto. Concentrada: mucho. Saturada: tiene el máximo que se disuelve a esa temperatura.'),
            xpHaz('dibujo', 'A 20 °C caben 36 g de sal por cada 100 g de agua. Aquí hay **200 g** de agua: echa **sal** hasta saturarla, sin que sobre.', {
              dib: (v, K) => {
                const d = Math.min(v.s, 72), f = Math.max(0, v.s - 72);
                return vaso(K, 60, 20, 110, 104, 0.8, d / 4, f / 3, Math.min(0.7, d / 100)) + K.t(115, 140, '200 g de agua a 20 °C', 's tm') + K.t(256, 50, `disueltos: ${R(d)} g`, 's ta') + K.t(256, 76, `en el fondo: ${R(f)} g`, f > 0 ? 's tf' : 's tm') + K.t(256, 102, `echados: ${R(v.s)} g`, 's');
              },
              v: { s: 0 }, metas: { s: 72 }, alto: 200, manijas: [{ k: 's', min: 0, max: 90, paso: 9, et: 'sal que echas (g)' }],
              pista: 'Con el doble de agua cabe el doble de sal. Agrega mientras todo se disuelva y devuélvete si quedan granos.' }, 'En 200 g de agua caben $36 \\cdot 2 = 72$ g: con más, el resto se queda en el fondo.')],
        ],
        'Más difícil: mezclar dos disoluciones': [
          ['Errores con la concentración',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre la concentración. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: más sal, más salada', 'pasa: olla 2 g/L, taza 10 g/L', eOlla], ['b', 'idea: el agua gasta el soluto', 'pasa: mismos gramos, más litros', eAgua], ['c', 'idea: 5 g en 2 kg, 2.5 ppm', 'pasa: 5 000 mg, o sea 2 500 ppm', eBolsa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: la olla tiene más sal que la taza, así que su caldo sabe más salado.', { a: 1 }],
              ['Lo que pasa: la olla va a 2 g/L y la taza a 10 g/L. Cuenta el soluto por cada litro.', { a: 2 }],
              ['Idea equivocada: al agregar agua, parte del soluto se gasta o desaparece.', { b: 1 }],
              ['Lo que pasa: los gramos son los mismos, repartidos en más litros. Solo baja la concentración.', { b: 2 }],
              ['Idea equivocada: 5 gramos en 2 kilogramos son 2.5 ppm, porque 5 entre 2 da 2.5.', { c: 1 }],
              ['Lo que pasa: las ppm van en miligramos. 5 gramos son 5 000 mg: da 2 500 ppm.', { c: 2 }],
            ], 'Concentrada no es «con mucho soluto»: es mucho por litro. Diluir no gasta soluto. Y revisa las unidades.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un tanque puede tener más sal que un vaso y, aun así, estar menos salado'], ['Al agregar agua a un jugo, parte del azúcar se pierde'], ['3 g de soluto en 1 kg de disolución son 3 000 ppm'], ['Una disolución saturada disuelve todo el soluto que se le eche']], pista: 'En cada una pregunta: ¿cuánto soluto por porción?, ¿salió soluto?, ¿en qué unidad va?' }, 'Cuenta el soluto por porción; y 3 g son 3 000 mg, que en 1 kg dan 3 000 ppm.')],
        ],
      },
      previo: {
        'Soluto y disolución': [
          ['Paso a paso: porcentaje en masa',
            xpMira('dibujo', 'El **porcentaje en masa** dice cuántos gramos de soluto hay en cada **100 gramos de disolución**. Ojo: de disolución.', { dib: pmasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Se disuelven 12 gramos de sal en 138 gramos de agua.', { a: 1 }],
              ['Paso 1: la disolución es todo junto, soluto más solvente (o disolvente). Pesa 150 gramos.', { b: 1 }, '$12 + 138 = 150$'],
              ['Paso 2: divide el soluto entre la disolución. 12 entre 150 da 0.08.', { c: 1 }, '$12 \\div 150 = 0.08$'],
              ['Paso 3: multiplica por 100. Es una disolución al 8 % en masa.', { d: 1 }, '$0.08 \\times 100 = 8$'],
              ['Significa que en cada 100 gramos de esa agua salada hay 8 gramos de sal.', { e: 1 }],
              ['El error típico es dividir entre el agua sola. Siempre se divide entre el total.', { g: 1 }],
            ], 'Porcentaje en masa: gramos de soluto entre gramos de disolución (soluto más solvente), por 100.'),
            simHaz('gases-vaso', 'Prepara **200 g** de disolución de sal al **10 %** en masa: ajusta los gramos de soluto y los de agua.',
              { v: { s: 5, a: 100 }, hasta: c => c.total === 200 && simCasi(c.pct, 10), sol: { s: 20, a: 180 },
                predice: { q: 'Con 20 g de sal en 100 g de agua, el porcentaje en masa…', ops: ['es menor que 20 %', 'es justo 20 %', 'es mayor que 20 %'], bien: 0,
                  porque: 'El total es 120 g, no 100: 20 entre 120 da cerca de 16.7 %.' } },
              'El 10 % de 200 g son 20 g de sal; el resto, 180 g, es agua.')],
        ],
      },
      practica: {
        'Paso a paso: porcentaje en masa': ['gases-salmuera-balanza'],
        'Paso a paso: molaridad': ['gases-soda-matraz'],
        'Paso a paso: partes por millón': ['gases-cloro-tanque'],
        'Otras cosas que se hacen': ['gases-salina-evapora'],
        'Paso a paso: diluida, concentrada y saturada': ['gases-vaso-saturado'],
        'Errores con la concentración': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Concentración: soluto entre disolución (g/L, %, mol/L o ppm). Al diluir el soluto no cambia: C₁·V₁ = C₂·V₂.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-herencia.js
// Lecciones muy detalladas del mundo «icf-cn-herencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Herencia y Evolución», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Trae cuatro modelos de simulación propios: `herencia-flores`, `herencia-ligada`, `herencia-divide` y `herencia-poblacion`.
{
  const { el, aro, via } = OGX;
  const R = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const pie = (v, K, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cromosoma sencillo (bastón) o ya copiado (dos bastones cruzados, en X).
  const baston = (K, x, y, h, cls) => K.r(x - 3, y - h / 2, 6, h, cls, 3);
  const doble = (K, x, y, h, cls) => K.l(x - 4, y - h / 2, x + 4, y + h / 2, `${cls} gr`) + K.l(x + 4, y - h / 2, x - 4, y + h / 2, `${cls} gr`);
  // Cromosomas dentro de una célula redonda: n bastones o n equis, en una fila centrada.
  const nucleoCon = (K, x, y, r, n, dup, par) => {
    let h = K.c(x, y, r, 'fc') + aro(x, y, r, r, 'lm');
    const paso = Math.min(9, (r * 1.5) / Math.max(1, n)), alto = Math.min(16, r * 0.8);
    for (let i = 0; i < n; i++) {
      const cx = x + (i - (n - 1) / 2) * paso, tono = par ? (i % 2 ? 'v' : 'a') : 'a';
      h += dup ? doble(K, cx, y, alto, `l${tono === 'v' ? 'g' : 'a'}`) : baston(K, cx, y, alto, `f${tono === 'v' ? 'G' : 'A'}`);
    }
    return h;
  };
  // Los seres vivos son las ilustraciones naturalistas de BIO (js/explora-bio.js). Estos ayudantes conservan el sitio, el tamaño
  // y el sentido de los tonos que usaban las escenas (roja, rosada y blanca; verde y pardo; rojo y amarillo…).
  const VAR = { flor: { fF: 'roja', ff: 'rosada', fc: 'blanca' }, tomate: { fF: 'rojo', fG: 'amarillo' }, salta: { fo: 'verde', fg: 'pardo' },
    caracol: { fg: 'dorado', ff: 'rojizo', fv: 'morado', fo: 'verde' }, liebre: { fc: 'blanca', fg: 'parda' } };
  // Flor de cinco pétalos con su tallo.
  const flor = (K, x, y, cls, s = 1) => BIO.en(x, y, 1.3 * s, 'flor', { v: VAR.flor[cls], tallo: 18 });
  // Tomate con su cáliz.
  const tomate = (K, x, y, r, cls) => BIO.en(x, y, r / 12, 'tomate', VAR.tomate[cls]);
  // Saltamontes de perfil.
  const salta = (K, x, y, cls, s = 1) => BIO.en(x + s, y - s, 0.64 * s, 'saltamontes', VAR.salta[cls]);
  // Ave pequeña que caza.
  const ave = (K, x, y) => BIO.en(x, y, 1, 'pajaro');
  // Caracol: concha en espiral y cuerpo.
  const caracol = (K, x, y, r, cls) => BIO.en(x + r * 0.5, y + r * 0.15, r / 10, 'caracol', VAR.caracol[cls]);
  // Liebre sentada.
  const liebre = (K, x, y, cls) => BIO.en(x + 1, y - 6.5, 1.18, 'liebre', VAR.liebre[cls]);
  // Pez, con patas si hace falta, y anfibio.
  const pez = (K, x, y, patas) => BIO.en(x - 4, y, 1.3, 'pez', { v: 'azul', patas });
  const anfibio = (K, x, y) => BIO.en(x - 3, y - 1, 1.3, 'anfibio');
  // Lo que se cree frente a lo que pasa: cuatro situaciones dibujadas, que aparecen de una en una (v.k).
  const casos = lista => (v, K) => lista.map(([cree, pasa, dib], i) => {
    const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 108, cx = x0 + 81;
    return K.f((v.k || 0) - i, K.r(x0, y0, 162, 102, 'fn', 10) + K.t(cx, y0 + 19, cree, 's tf') + K.l(cx - cree.length * 3.1, y0 + 15, cx + cree.length * 3.1, y0 + 15, 'lf') + dib(K, cx, y0 + 52) + K.t(cx, y0 + 92, pasa, 's to'));
  }).join('') + (v.e ? K.t(170, 234, v.e, 's ta') : '');
  // Fila de casillas con letras (una tira de ADN).
  const tira = (K, letras, y, x0 = 26, w = 24, marca = []) => [...letras].map((c, i) => K.r(x0 + i * w, y, w - 3, 26, marca.includes(i) ? 'ff' : 'fc', 5) + K.t(x0 + i * w + (w - 3) / 2, y + 18, c, marca.includes(i) ? 'tf' : '')).join('');
  // Puntos en rejilla: los primeros n1 de una clase y el resto de otra.
  const puntos = (K, x0, y0, n1, n2, c1, c2, cols = 10, d = 13) => Array.from({ length: n1 + n2 }, (_, i) => K.c(x0 + (i % cols) * d, y0 + Math.floor(i / cols) * d, 4.6, i < n1 ? c1 : c2)).join('');

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // Entre un momento y otro la escena pasa por valores intermedios: los mandos se leen redondeados.
  const ent = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
  // Dominancia incompleta: flores RR rojas, RB rosadas y BB blancas.
  const GF = ['RR', 'RB', 'BB'], CF = { RR: 'fF', RB: 'ff', BB: 'fc' }, NF = { RR: 'roja', RB: 'rosada', BB: 'blanca' };
  SIM.modelos['herencia-flores'] = {
    alto: 176, v: { a: 0, b: 2 },
    mandos: { a: { min: 0, max: 2, paso: 1, et: 'Planta 1', rot: v => `${GF[v.a]} · ${NF[GF[v.a]]}` }, b: { min: 0, max: 2, paso: 1, et: 'Planta 2', rot: v => `${GF[v.b]} · ${NF[GF[v.b]]}` } },
    calc(v0) {
      const v = ent(v0), hijos = [...GF[v.a]].flatMap(x => [...GF[v.b]].map(y => (x === 'B' && y === 'R' ? 'RB' : x + y)));
      const n = g => hijos.filter(h => h === g).length, roja = n('RR'), rosada = n('RB'), blanca = n('BB');
      return { hijos, roja, rosada, blanca, colores: [roja, rosada, blanca].filter(Boolean).length };
    },
    dib(v0, K, c) {
      const v = ent(v0), x0 = 62, y0 = 40, w = 64, hh = 62, A = [...GF[v.a]], B = [...GF[v.b]];
      let h = K.t(x0 - 34, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 12, 'P2', 's tm');
      B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 8, g, 'b'); });
      A.forEach((g, i) => { h += K.t(x0 - 14, y0 + (i + 0.5) * hh + 6, g, 'b'); });
      c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2, cx = x0 + (j + 0.5) * w, cy = y0 + i * hh; h += K.r(x0 + j * w + 2, cy + 2, w - 4, hh - 4, 'fn', 8) + flor(K, cx - 12, cy + 20, CF[g], 0.8) + K.t(cx + 14, cy + 36, g, ''); });
      [['RR', c.roja], ['RB', c.rosada], ['BB', c.blanca]].forEach(([g, q], i) => { const y = 40 + i * 46; h += K.c(226, y, 9, CF[g]) + aro(226, y, 9, 9, 'lm') + K.t(242, y + 5, `${NF[g]}: ${q} de 4`, 's', 'start'); });
      return h;
    },
    lee: (v, c) => `$\\text{${GF[v.a]}} \\times \\text{${GF[v.b]}}$ · rojas $\\tfrac{${c.roja}}{4}$ · rosadas $\\tfrac{${c.rosada}}{4}$ · blancas $\\tfrac{${c.blanca}}{4}$`,
    dice: (v, c) => (c.colores === 3 ? 'Salen los tres colores: 1 roja, 2 rosadas y 1 blanca de cada 4.' : c.colores === 1 ? `Todas las hijas salen iguales: ${NF[c.hijos[0]]}s.`
      : `Salen dos colores: la mitad ${NF[c.hijos[0]]}s y la mitad ${NF[c.hijos[3]]}s.`),
  };

  // Herencia ligada al X: la madre tiene dos X y el padre un X y un Y. D ve bien; d, daltonismo.
  const MA = ['DD', 'Dd', 'dd'], PA = ['D', 'd'], NM = ['ve bien', 'portadora', 'daltónica'], NP = ['ve bien', 'daltónico'];
  const equis = (K, x, y, a) => K.t(x, y, 'X', 'b') + K.c(x + 11, y - 12, 7, a === 'd' ? 'ff' : 'fo') + K.t(x + 11, y - 8, a, 's');
  const ye = (K, x, y) => K.t(x, y, 'Y', 'b tm');
  SIM.modelos['herencia-ligada'] = {
    alto: 196, v: { m: 1, p: 0 },
    mandos: { m: { min: 0, max: 2, paso: 1, et: 'Madre', rot: v => NM[v.m] }, p: { min: 0, max: 1, paso: 1, et: 'Padre', rot: v => NP[v.p] } },
    calc(v0) {
      const v = ent(v0), hijas = [...MA[v.m]].map(x => (x + PA[v.p] === 'dD' ? 'Dd' : x + PA[v.p])), hijos = [...MA[v.m]];
      return { hijas, hijos, hijasDal: hijas.filter(g => g === 'dd').length, hijasPort: hijas.filter(g => g === 'Dd').length, hijosDal: hijos.filter(g => g === 'd').length };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.t(96, 14, 'madre', 's tm') + equis(K, 80, 44, MA[v.m][0]) + equis(K, 112, 44, MA[v.m][1]) + K.t(244, 14, 'padre', 's tm') + equis(K, 228, 44, PA[v.p]) + ye(K, 260, 44);
      h += K.l(20, 62, 320, 62, 'lm d') + K.t(88, 80, 'hijas', 's tm') + K.t(252, 80, 'hijos', 's tm');
      c.hijas.forEach((g, i) => { const x = 50 + i * 76, mal = g === 'dd', por = g === 'Dd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : por ? 'fg' : 'fc', 9) + equis(K, x - 14, 128, g[0]) + equis(K, x + 12, 128, g[1]) + K.t(x, 162, mal ? 'daltónica' : por ? 'portadora' : 've bien', 's'); });
      c.hijos.forEach((g, i) => { const x = 214 + i * 76, mal = g === 'd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : 'fc', 9) + equis(K, x - 14, 128, g) + ye(K, x + 14, 128) + K.t(x, 162, mal ? 'daltónico' : 've bien', 's'); });
      return h;
    },
    lee: (v, c) => `hijas daltónicas $\\tfrac{${c.hijasDal}}{2}$ · hijas portadoras $\\tfrac{${c.hijasPort}}{2}$ · hijos daltónicos $\\tfrac{${c.hijosDal}}{2}$`,
    dice: (v, c) => (c.hijasDal ? `Hay hijas daltónicas: recibieron una d de la madre y otra del padre.` : c.hijosDal === 2 ? 'Todos los hijos varones salen daltónicos: la madre solo tiene X con d.'
      : c.hijosDal === 1 ? 'La mitad de los hijos varones sale daltónica: depende de cuál X les dé la madre.' : c.hijasPort ? 'Nadie es daltónico, pero las hijas quedan portadoras por el X del padre.' : 'Nadie recibe una d: ni hijas ni hijos son daltónicos.'),
  };

  // Mitosis y meiosis lado a lado: cuántas células hay y cuántos cromosomas lleva cada una en cada etapa.
  const ETAPA = ['inicio', 'copia del ADN', '1.ª división', 'final'];
  SIM.modelos['herencia-divide'] = {
    alto: 172, v: { n: 4, e: 0 },
    mandos: { n: { min: 2, max: 8, paso: 2, et: 'Cromosomas de la célula inicial' }, e: { min: 0, max: 3, paso: 1, et: 'Etapa', rot: v => ETAPA[v.e] } },
    calc(v0) {
      const v = ent(v0);
      return { mit: { cel: v.e < 2 ? 1 : 2, crom: v.n, dup: v.e === 1 }, mei: { cel: v.e < 2 ? 1 : v.e === 2 ? 2 : 4, crom: v.e < 2 ? v.n : v.n / 2, dup: v.e === 1 || v.e === 2 } };
    },
    dib(v, K, c) {
      const lado = (cx, nombre, q) => {
        const r = q.cel === 1 ? 34 : q.cel === 2 ? 26 : 17, sep = q.cel === 2 ? 60 : 39;
        let h = K.t(cx, 16, nombre, 's tm');
        for (let i = 0; i < q.cel; i++) h += nucleoCon(K, cx + (i - (q.cel - 1) / 2) * sep, 76, r, q.crom, q.dup, true);
        return h + K.t(cx, 136, `${q.cel} ${q.cel === 1 ? 'célula' : 'células'}`, 's') + K.t(cx, 156, `${q.crom} cromosomas${q.cel > 1 ? ' c/u' : ''}${q.dup ? ', dobles' : ''}`, 's ta');
      };
      return lado(86, 'mitosis', c.mit) + K.l(170, 8, 170, 164, 'lm d') + lado(254, 'meiosis', c.mei);
    },
    lee: (v, c) => `mitosis: $${c.mit.cel}$ de $${c.mit.crom}$ · meiosis: $${c.mei.cel}$ de $${c.mei.crom}$`,
    dice: (v, c) => (v.e === 0 ? `Las dos empiezan igual: una célula con ${v.n} cromosomas.` : v.e === 1 ? 'Las dos copian su ADN: cada cromosoma queda doble, en forma de X.'
      : v.e === 2 ? `La mitosis ya terminó: 2 células de ${v.n}. La meiosis separó los pares: 2 de ${v.n / 2}.` : `Mitosis: 2 células de ${v.n}. Meiosis: 4 gametos de ${v.n / 2}, la mitad.`),
  };

  // Una población de 20 saltamontes, 4 pardos y 16 verdes, que cambia por generaciones según el pasto y las aves.
  const SITIO = Array.from({ length: 20 }, (_, i) => [34 + (i % 5) * 42 + ((i * 7) % 3) * 5, 28 + Math.floor(i / 5) * 28 + ((i * 5) % 4) * 3]);
  SIM.modelos['herencia-poblacion'] = {
    alto: 160, v: { f: 0, d: 0, g: 0 },
    mandos: { f: { min: 0, max: 1, paso: 1, et: 'Pasto', rot: v => (v.f ? 'seco, pardo' : 'verde') }, d: { min: 0, max: 1, paso: 1, et: 'Aves que cazan', rot: v => (v.d ? 'hay' : 'no hay') }, g: { min: 0, max: 6, paso: 1, et: 'Generaciones' } },
    calc(v0) {
      const v = ent(v0);
      let p = 0.2;
      for (let i = 0; i < v.g; i++) if (v.d) p = v.f ? 2 * p / (2 * p + 1 - p) : p / (p + 2 * (1 - p));
      const par = Math.round(20 * p);
      return { par, ver: 20 - par, pct: Math.round(par * 5) };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.r(10, 10, 226, 122, v.f ? 'fg' : 'fo', 12);
      SITIO.forEach(([x, y], i) => { h += salta(K, x, y, (i * 7) % 20 < c.par ? 'fg' : 'fo', 0.85); });
      if (v.d) h += ave(K, 196, 26);
      return h + K.t(124, 150, `generación ${v.g} · pasto ${v.f ? 'seco' : 'verde'}`, 's tm') + VV.num(290, 50, c.par, '', 'tg') + K.t(290, 68, 'pardos', 's tm') + VV.num(290, 108, c.ver, '', 'to') + K.t(290, 126, 'verdes', 's tm');
    },
    lee: (v, c) => `pardos $\\tfrac{${c.par}}{20} = ${c.pct}\\,\\%$ · verdes $\\tfrac{${c.ver}}{20} = ${100 - c.pct}\\,\\%$`,
    dice: (v, c) => (!v.d ? 'Sin aves ningún color tiene ventaja: la proporción se queda como estaba.' : !v.g ? 'Hay aves, pero todavía no ha pasado ninguna generación.'
      : v.f ? `En pasto seco el pardo se esconde mejor: ya son ${c.par} de 20.` : `En pasto verde el pardo se ve más: quedan ${c.par} de 20.`),
  };

  // ------------------------------------------------------------------------------------------------- escenas, lección 1
  // De la persona al gen: cinco pasos de acercamiento.
  const zoom = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(34, 46, 9, 'fa') + K.r(22, 58, 24, 34, 'fa', 9) + K.t(34, 116, 'tú', 's'));
    h += K.f(k - 1, K.ar(54, 66, 76, 66, 'lm') + K.c(104, 66, 24, 'fc') + aro(104, 66, 24, 24, 'lm') + K.c(104, 66, 9, 'fv') + K.t(104, 116, 'célula', 's'));
    h += K.f(k - 2, K.ar(132, 66, 150, 66, 'lm') + K.c(176, 66, 22, 'fv') + via('M164 62 C170 50 176 78 182 64 C186 56 190 70 188 74', 'xl la') + K.t(176, 116, 'núcleo', 's'));
    h += K.f(k - 3, K.ar(202, 66, 220, 66, 'lm') + doble(K, 244, 66, 40, 'la') + K.t(244, 116, 'cromosoma', 's'));
    h += K.f(k - 4, K.ar(262, 66, 278, 66, 'lm') + K.l(294, 44, 294, 88, 'lm') + K.l(318, 44, 318, 88, 'lm') + [48, 56, 64, 72, 80].map((y, i) => K.l(294, y, 318, y, i === 1 || i === 2 ? 'lf gr' : 'lm')).join('') + K.t(306, 116, 'gen', 's tf'));
    return h + pie(v, K, 150);
  };
  // La receta del pigmento: C funciona, c está dañada. Tres plantas de tomate.
  const tarjetas = (K, x, y, g) => [...g].map((a, i) => K.r(x - 24 + i * 26, y, 22, 26, a === 'C' ? 'fo' : 'fc', 5) + K.t(x - 13 + i * 26, y + 18, a, a === 'C' ? '' : 'tm')).join('');
  const receta = (v, K) => [['CC', 60], ['Cc', 170], ['cc', 280]].map(([g, x], i) => K.f((v.k || 0) - i, tomate(K, x, 50, 24, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, x, 86, g) + K.t(x, 132, g === 'cc' ? 'amarillo' : 'rojo', 's'))).join('') + pie(v, K, 158);
  const unaMata = (v, K) => { const g = ['CC', 'Cc', 'cc'][Math.round(v.n)]; return tomate(K, 110, 60, 34, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, 230, 34, g) + K.t(230, 82, `genotipo: ${g}`, 's') + K.t(230, 102, `recetas buenas: ${2 - Math.round(v.n)}`, 's tm') + K.t(110, 122, g === 'cc' ? 'amarillo' : 'rojo', 'ta'); };
  // Tres pares de cromosomas con sus alelos: homocigotos y heterocigoto.
  const pares = (v, K) => [['CC', 60, 'a', 'homocigoto', 'dominante'], ['cc', 280, 'b', 'homocigoto', 'recesivo'], ['Cc', 170, 'c', 'heterocigoto', 'un alelo de cada uno']].map(([g, x, f, n1, n2]) => K.f(v[f],
    [...g].map((a, i) => { const cx = x - 12 + i * 24; return baston(K, cx, 60, 62, 'fc') + aro(cx, 60, 3, 31, 'lm') + K.r(cx - 5, 50, 10, 14, a === 'C' ? 'fF' : 'fG', 3) + K.t(cx, 108, a, 'b'); }).join('') + K.t(x, 130, n1, 's') + K.t(x, 146, n2, 's tm'))).join('') + pie(v, K, 172);
  // El cuadro de Punnett que se arma paso a paso: maíz morado (P) o amarillo (pp).
  const arma = (g1, g2) => (v, K) => {
    const k = v.k || 0, x0 = 122, y0 = 58, w = 62, hh = 46, orden = (a, b) => (a < b ? a + b : b + a);
    let h = K.f(k, K.t(170, 20, `${g1} × ${g2}`, 'b'));
    h += K.f(k - 1, [...g1].map((a, j) => K.c(x0 + (j + 0.5) * w, y0 - 16, 11, 'fa') + K.t(x0 + (j + 0.5) * w, y0 - 11, a, '')).join(''));
    h += K.f(k - 2, [...g2].map((a, i) => K.c(x0 - 18, y0 + (i + 0.5) * hh, 11, 'fg') + K.t(x0 - 18, y0 + (i + 0.5) * hh + 5, a, '')).join(''));
    [...g2].forEach((b, i) => [...g1].forEach((a, j) => { const g = orden(a, b), mor = g.includes('P'); h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, k >= 4 ? (mor ? 'fv' : 'fG') : 'fn', 8) + K.f(k - 3, K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b')); }));
    return h + pie(v, K, 174);
  };
  // Dos plantas, roja y blanca, y su hija rosada.
  const rosadas = (v, K) => K.f(v.k, flor(K, 90, 36, 'fF', 1.2) + K.t(90, 96, 'RR · roja', 's') + flor(K, 250, 36, 'fc', 1.2) + K.t(250, 96, 'BB · blanca', 's') + K.t(170, 50, '×', 'b tm'))
    + K.f((v.k || 0) - 1, K.ar(110, 104, 150, 124, 'lm') + K.ar(230, 104, 190, 124, 'lm') + flor(K, 170, 136, 'ff', 1.2) + K.t(170, 196, 'RB · rosada', 's tf')) + pie(v, K, 216);
  // Glóbulos rojos con sus marcas: grupos A, B, AB y O.
  const globulo = (K, x, y, a, b) => {
    let h = K.c(x, y, 26, 'fF') + aro(x, y, 26, 26, 'lm') + el(x, y, 12, 9, 'ff');
    [30, 150, 270].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (a) h += K.p([[px, py - 6], [px - 5, py + 4], [px + 5, py + 4]], 'fA'); });
    [90, 210, 330].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (b) h += K.r(px - 4.5, py - 4.5, 9, 9, 'fG', 2); });
    return h;
  };
  const sangre = (v, K) => [['grupo A', 1, 0], ['grupo B', 0, 1], ['grupo AB', 1, 1], ['grupo O', 0, 0]].map(([n, a, b], i) => K.f((v.k || 0) - i, globulo(K, 46 + i * 83, 58, a, b) + K.t(46 + i * 83, 118, n, 's'))).join('')
    + K.p([[30, 138], [25, 148], [35, 148]], 'fA') + K.t(42, 148, 'marca A', 's tm', 'start') + K.r(196, 139, 9, 9, 'fG', 2) + K.t(212, 148, 'marca B', 's tm', 'start') + pie(v, K, 174);
  // Los cromosomas sexuales: la madre da X; el padre, X o Y.
  const sexo = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(46, 10, 96, 46, 'fa', 10) + K.t(94, 28, 'madre', 's') + K.t(94, 48, 'X X', 'b') + K.r(198, 10, 96, 46, 'fg', 10) + K.t(246, 28, 'padre', 's') + K.t(246, 48, 'X Y', 'b'));
    h += K.f(k - 1, K.ar(78, 58, 68, 82, 'lm') + K.ar(110, 58, 120, 82, 'lm') + K.c(64, 98, 14, 'fa') + K.t(64, 104, 'X', '') + K.c(124, 98, 14, 'fa') + K.t(124, 104, 'X', '') + K.t(94, 128, 'óvulos', 's tm'));
    h += K.f(k - 2, K.ar(230, 58, 220, 82, 'lm') + K.ar(262, 58, 272, 82, 'lm') + K.c(216, 98, 14, 'fg') + K.t(216, 104, 'X', '') + K.c(276, 98, 14, 'fg') + K.t(276, 104, 'Y', '') + K.t(246, 128, 'espermatozoides', 's tm'));
    h += K.f(k - 3, K.r(60, 142, 100, 40, 'fc', 10) + K.t(110, 160, 'X + X', '') + K.t(110, 176, 'niña', 's ta'));
    h += K.f(k - 4, K.r(180, 142, 100, 40, 'fc', 10) + K.t(230, 160, 'X + Y', '') + K.t(230, 176, 'niño', 's tg'));
    return h + pie(v, K, 202);
  };
  // El gen de ver colores va en el X: portadora, daltónico y daltónica.
  const ligada = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, equis(K, 40, 38, 'D') + K.t(66, 34, 'X: lleva el gen de ver colores', 's', 'start')) + K.f(k - 1, ye(K, 40, 70) + K.t(66, 66, 'Y: no tiene ese gen', 's tm', 'start'));
    h += K.f(k - 2, K.r(14, 88, 100, 84, 'fg', 10) + equis(K, 46, 128, 'D') + equis(K, 76, 128, 'd') + K.t(64, 150, 'mujer', 's tm') + K.t(64, 166, 'portadora', 's'));
    h += K.f(k - 3, K.r(120, 88, 100, 84, 'ff', 10) + equis(K, 152, 128, 'd') + ye(K, 186, 128) + K.t(170, 150, 'hombre', 's tm') + K.t(170, 166, 'daltónico', 's'));
    h += K.f(k - 4, K.r(226, 88, 100, 84, 'ff', 10) + equis(K, 258, 128, 'd') + equis(K, 288, 128, 'd') + K.t(276, 150, 'mujer', 's tm') + K.t(276, 166, 'daltónica', 's'));
    return h + pie(v, K, 190);
  };
  const gente = (K, x, y, n, raro) => Array.from({ length: n }, (_, i) => K.c(x - (n - 1) * 7 + i * 14, y, 5.5, i === raro ? 'fF' : 'fc')).join('');
  const errores1 = casos([
    ['dominante = más común', 'puede ser muy raro', (K, x, y) => gente(K, x, y, 9, 4) + K.t(x, y + 22, 'seis dedos: 1 entre miles', 's tm')],
    ['el hijo sale igual', 'Aa × Aa puede dar aa', (K, x, y) => tomate(K, x - 46, y, 11, 'fF') + tomate(K, x - 18, y, 11, 'fF') + K.ar(x, y, x + 22, y, 'lm') + tomate(K, x + 42, y, 11, 'fG')],
    ['de 4 hijos, 1 exacto', 'es probabilidad, no cuota', (K, x, y) => [0, 1, 2, 3].map(i => tomate(K, x - 39 + i * 26, y, 10, 'fF')).join('')],
    ['papá da el X al hijo', 'al hijo le da el Y', (K, x, y) => K.t(x - 40, y + 6, 'X Y', 'b') + K.ar(x - 14, y, x + 14, y, 'lg') + K.c(x + 34, y, 15, 'fg') + K.t(x + 34, y + 6, 'Y', 'b')],
  ]);

  // ================================================================================================== 1 · genes y cruces
  xpDetalla('icf-cn-herencia-1', {
    antes: [
      ['Desde cero: del ADN al gen',
        xpMira('dibujo', 'Te pareces a tus padres porque heredaste sus **instrucciones**. Vamos a buscarlas, de lo grande a lo pequeño.', { dib: zoom, v: { k: 1, t: '' }, alto: 162 }, [
          ['En «Célula y Organismos» viste que el ADN guarda las instrucciones del cuerpo.', { k: 2 }],
          ['Casi todas tus células tienen un núcleo, y ahí adentro está el ADN.', { k: 3 }],
          ['El ADN es larguísimo: va enrollado en paquetes llamados cromosomas.', { k: 4 }],
          ['Un gen es un trozo de ese ADN con la instrucción para un rasgo.', { k: 5 }],
          ['Tienes 46 cromosomas: 23 vinieron de tu madre y 23 de tu padre.', { t: '46 = 23 + 23' }],
          ['Por eso de cada gen tienes dos copias: una de cada progenitor.', { t: 'dos copias de cada gen' }],
        ], 'Célula, núcleo, cromosoma, gen: de cada gen tienes dos copias, una de la madre y otra del padre.'),
        xpHaz('fichas', 'Ordena del más **grande** al más **pequeño**.', { slots: fila('el más grande', 'en medio', 'el más pequeño'), fichas: ['gen', 'núcleo', 'cromosoma', 'tejido'], meta: ['núcleo', 'cromosoma', 'gen'], alto: 96, pista: 'El gen es un trozo de ADN, y el ADN va enrollado dentro de algo que está en el núcleo.' }, 'El núcleo guarda los cromosomas y cada cromosoma lleva muchos genes.')],
    ],
    luego: {
      'Desde cero: qué se hereda': [['Dominante y recesivo: cuál se nota',
        xpMira('dibujo', 'Un mismo gen puede venir en **versiones** distintas, los alelos. ¿Cuál de las dos se nota?', { dib: receta, v: { k: 0, t: '' }, alto: 170 }, [
          ['Imagina que el gen del color del tomate es una receta para fabricar pigmento rojo.', { k: 1 }],
          ['El alelo C es la receta que funciona. El alelo c está dañado: no fabrica nada.', { t: 'C: funciona · c: no funciona' }],
          ['Con una sola receta buena alcanza: la mata Cc también da tomates rojos.', { k: 2, t: '' }],
          ['Solo la mata cc, sin ninguna receta buena, da tomates amarillos.', { k: 3 }],
          ['Dominante es el alelo que se nota con una sola copia. Recesivo, el que necesita dos.', { t: 'dominante: basta una copia' }],
          ['Dominante no significa más común: un alelo dominante puede ser muy raro.', { t: 'dominante no es «el más frecuente»' }],
        ], 'Dominante: se nota con una copia. Recesivo: solo se nota con dos. Dominante no es «más común».'),
        xpHaz('dibujo', 'Cambia cuántos alelos **c** tiene la mata hasta que el tomate salga **amarillo**.', { dib: unaMata, v: { n: 0 }, metas: { n: 2 }, alto: 190,
          manijas: [{ k: 'n', min: 0, max: 2, paso: 1, et: 'alelos c, la receta dañada', rot: v => ['CC', 'Cc', 'cc'][Math.round(v.n)] }], pista: 'Mientras quede una receta buena, el pigmento rojo se sigue fabricando.' }, 'El rasgo recesivo solo aparece cuando los dos alelos son recesivos: cc.')]],
      'Dos alelos': [['Homocigoto y heterocigoto',
        xpMira('dibujo', 'Dos palabras largas que solo dicen si los dos alelos son **iguales** o **distintos**.', { dib: pares, v: { a: 0, b: 0, c: 0, t: '' }, alto: 184 }, [
          ['Cada cromosoma del par lleva su copia del gen: son los dos alelos.', { a: 1 }],
          ['Si los dos alelos son iguales, el individuo es homocigoto. Homo significa igual.', { t: 'CC: dos iguales' }],
          ['También es homocigoto el que tiene dos recesivos: cc.', { b: 1, t: '' }],
          ['Si los alelos son distintos, es heterocigoto. Hetero significa diferente.', { c: 1 }],
          ['El heterocigoto muestra el rasgo dominante, pero guarda escondido el recesivo.', { t: 'Cc: se ve rojo y guarda una c' }],
          ['Las letras son el genotipo. Lo que se ve, como el color, es el fenotipo.', { t: 'genotipo: letras · fenotipo: aspecto' }],
        ], 'Homocigoto: dos alelos iguales (CC o cc). Heterocigoto: dos distintos (Cc).'),
        xpHaz('casillas', 'Un gen tiene los alelos **G** y **g**. Pon el genotipo que corresponde a cada nombre.', { filas: [{ tex: 'Homocigoto dominante', r: 'GG' }, { tex: 'Heterocigoto', r: 'Gg' }, { tex: 'Homocigoto recesivo', r: 'gg' }], fichas: ['Gg', 'gg', 'GG', 'G', 'g'], pista: 'Homo es «igual» y hetero es «diferente». La mayúscula es el alelo dominante.' }, 'GG y gg son homocigotos; Gg es heterocigoto.')]],
      'Lo que se espera': [['Ni dominante ni recesivo: mezcla y codominancia',
        xpMira('dibujo', 'No siempre un alelo tapa al otro. A veces el heterocigoto sale con un aspecto **intermedio**.', { dib: rosadas, v: { k: 0, t: '' }, alto: 226 }, [
          ['En la flor boca de dragón, una planta roja se cruza con una blanca.', { k: 1 }],
          ['La roja es RR y la blanca es BB: cada una solo puede dar un tipo de alelo.', { t: 'RR × BB' }],
          ['Todas las hijas son RB y salen rosadas: un color a medio camino.', { k: 2, t: '' }],
          ['Se llama dominancia incompleta: ningún alelo domina y el heterocigoto queda intermedio.', { t: 'dominancia incompleta' }],
          ['Aquí cada genotipo tiene su propio aspecto: el rosado delata al heterocigoto.', { t: 'RR roja · RB rosada · BB blanca' }],
        ], 'Dominancia incompleta: el heterocigoto muestra un rasgo intermedio, como la flor rosada.'),
        simHaz('herencia-flores', 'Cruza dos plantas para que entre las hijas salgan flores de los **tres colores**.', { v: { a: 0, b: 2 }, hasta: c => c.colores === 3, sol: { a: 1, b: 1 },
          predice: { q: 'Si cruzas dos plantas rosadas, RB × RB, las hijas…', ops: ['salen de tres colores', 'salen todas rosadas', 'salen rojas y blancas'], bien: 0, porque: 'Cada rosada puede dar R o B: se esperan 1 roja, 2 rosadas y 1 blanca.' } },
          'Dos rosadas dan 1 roja, 2 rosadas y 1 blanca: proporción 1 : 2 : 1.'),
        xpMira('dibujo', 'Otro caso: los dos alelos se muestran **completos a la vez**. Pasa con los grupos de sangre.', { dib: sangre, v: { k: 0, t: '' }, alto: 186 }, [
          ['Los glóbulos rojos de la sangre pueden llevar marcas en su superficie.', { k: 1 }],
          ['El alelo A pone la marca A. El alelo B pone la marca B.', { k: 2 }],
          ['Quien hereda A de un progenitor y B del otro tiene las dos marcas: grupo AB.', { k: 3 }],
          ['Eso es codominancia: los dos alelos se muestran completos, sin mezclarse.', { t: 'codominancia: se ven los dos' }],
          ['El alelo O no pone ninguna marca y es recesivo: solo se nota en quien es OO.', { k: 4, t: '' }],
          ['Por eso AO es grupo A, BO es grupo B y solo OO es grupo O.', { t: 'AO → A · BO → B · OO → O' }],
        ], 'Codominancia: se expresan los dos alelos a la vez, como en el grupo de sangre AB.'),
        xpHaz('casillas', 'Pon el **grupo de sangre** de una persona con cada pareja de alelos.', { filas: [{ tex: 'Alelos A y B', r: 'AB' }, { tex: 'Alelos B y O', r: 'B' }, { tex: 'Alelos O y O', r: 'O' }], fichas: ['B', 'O', 'AB', 'A', 'BO'], pista: 'A y B se muestran siempre. O es recesivo: solo se nota cuando no hay nada más.' }, 'A con B da AB; B con O da B; solo O con O da O.')],
      ['Cromosomas sexuales: XX y XY',
        xpMira('dibujo', 'Un par de cromosomas es especial: decide si nace una **niña** o un **niño**.', { dib: sexo, v: { k: 0, t: '' }, alto: 212 }, [
          ['De los 23 pares de cromosomas, uno decide el sexo: los cromosomas sexuales.', { k: 1 }],
          ['Las mujeres tienen dos cromosomas X. Los hombres, un X y un Y, más pequeño.', { t: 'mujer: XX · hombre: XY' }],
          ['La madre solo tiene X: todos sus óvulos llevan un X.', { k: 2, t: '' }],
          ['El padre reparte: la mitad de sus espermatozoides lleva X y la otra mitad, Y.', { k: 3 }],
          ['Si el espermatozoide trae X, nace una niña. Si trae Y, nace un niño.', { k: 5 }],
          ['Conclusión: el X de todo varón viene de su madre; el padre le dio el Y.', { t: 'varón: X de mamá, Y de papá' }],
        ], 'Mujer XX, hombre XY. El varón recibe siempre el X de la madre y el Y del padre.'),
        xpHaz('fichas', 'Nació un **niño**. ¿Qué cromosoma sexual le dio cada progenitor?', { slots: fila('de la madre', 'del padre'), fichas: ['Y', 'X', 'XX', 'XY'], meta: ['X', 'Y'], alto: 96, pista: 'La madre no tiene Y para dar. Y cada progenitor entrega uno solo.' }, 'La madre le dio un X y el padre el Y: por eso es XY.')],
      ['Herencia ligada al X: la portadora',
        xpMira('dibujo', 'Algunos genes viajan en el cromosoma **X**. Por eso ciertos rasgos se ven más en hombres.', { dib: ligada, v: { k: 0, t: '' }, alto: 200 }, [
          ['Un gen que sirve para distinguir colores está en el cromosoma X.', { k: 1 }],
          ['El Y es pequeño y no tiene ese gen. Eso cambia las cuentas entre hombres y mujeres.', { k: 2 }],
          ['El alelo d, recesivo, causa daltonismo: confundir el rojo con el verde.', { t: 'D: ve bien · d: daltonismo' }],
          ['Una mujer con un D y un d ve bien, pero lleva el alelo escondido: es portadora.', { k: 3, t: '' }],
          ['Un hombre tiene un solo X. Si trae d, no hay otro alelo que lo tape: es daltónico.', { k: 4 }],
          ['Una mujer solo es daltónica si sus dos X traen d. Por eso es menos común en ellas.', { k: 5 }],
        ], 'Portadora: mujer sana con un alelo recesivo en un X. Al hombre le basta un X con d.'),
        simMira('herencia-ligada', 'Paso a paso: madre **portadora** y padre que ve bien. Mira a las hijas y a los hijos por separado.', { m: 0, p: 0 }, [
          ['Empieza con una madre sin ningún d y un padre que ve bien: nadie es daltónico.', {}],
          ['Ahora la madre es portadora: tiene un X con D y otro con d.', { m: 1 }],
          ['Cada hija recibe el X del padre, que trae D. Ninguna hija es daltónica.', {}],
          ['Cada hijo recibe el Y del padre y un X de la madre: la mitad sale daltónica.', {}],
          ['Padre daltónico y madre sin d: él pasa su X solo a las hijas, que quedan portadoras.', { m: 0, p: 1 }],
          ['Ese padre no le pasa el daltonismo a ningún hijo varón: a ellos les da el Y.', {}],
        ], 'En lo ligado al X, el hijo varón depende solo del X de la madre.'),
        simHaz('herencia-ligada', 'Elige una madre y un padre para que pueda nacer una **hija daltónica**.', { v: { m: 0, p: 0 }, hasta: c => c.hijasDal >= 1, sol: { m: 1, p: 1 },
          predice: { q: 'Para que una hija sea daltónica, el alelo d le debe llegar…', ops: ['de los dos progenitores', 'solo de la madre', 'solo del padre'], bien: 0, porque: 'La hija necesita d en sus dos X: uno se lo da la madre y el otro, el padre.' } },
          'Una hija daltónica necesita un padre daltónico y una madre al menos portadora.')]],
      'Más difícil: el cruce de prueba': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro ideas equivocadas sobre la herencia, cada una frente a **lo que de verdad pasa**.', { dib: errores1, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: el rasgo dominante es el que más gente tiene. No: tener seis dedos es dominante y rarísimo.', { k: 1 }],
          ['Creencia: dos padres con el rasgo dominante no tienen hijos recesivos. Sí pueden, si ambos son Aa.', { k: 2 }],
          ['Creencia: si se espera 1 de cada 4, en cuatro hijos sale uno exacto. No: es una probabilidad.', { k: 3 }],
          ['Creencia: un padre daltónico se lo pasa a su hijo varón. No: al varón le entrega el Y.', { k: 4 }],
          ['Antes de marcar, pregúntate qué alelos tiene cada uno y cuál entrega.', { e: '¿qué alelos tiene? ¿cuál entrega?' }],
        ], 'Dominante no es frecuente, dos Aa pueden tener un aa y el padre da el Y al varón.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un alelo dominante puede ser poco común'], ['El padre le da su X al hijo varón'], ['Dos heterocigotos pueden tener un hijo recesivo'], ['El fenotipo son las letras del genotipo']], pista: 'Piensa en qué entrega cada progenitor y en qué significa «dominante».' }, 'Dominante no es común, y de Aa × Aa puede salir un aa.')]],
    },
    previo: {
      'El cuadro': [['Paso a paso: armar el cuadro',
        xpMira('dibujo', 'El **cuadro de Punnett** es una tabla para ver qué hijos pueden salir de un cruce. Se arma en orden.', { dib: arma('Pp', 'Pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['En este maíz, el alelo P da granos morados y es dominante. El amarillo es pp.', { k: 1 }],
          ['Cada progenitor entrega uno solo de sus dos alelos a cada hijo.', { k: 2 }],
          ['Arriba van los alelos que puede dar el primero; a la izquierda, los del segundo.', { k: 3 }],
          ['Cada casilla junta el alelo de su columna con el de su fila.', { k: 4 }],
          ['Tres casillas tienen al menos una P: granos morados. Una es pp: amarillo.', { k: 5, t: '3 morados : 1 amarillo' }],
          ['Es la proporción 3 a 1: tres cuartos dominantes y un cuarto recesivo.', { t: '3 : 1 → 75 % y 25 %' }],
        ], 'Heterocigoto por heterocigoto: 3 dominantes por cada recesivo.'),
        xpMira('dibujo', 'Otro cruce muy preguntado: un **heterocigoto** con un **homocigoto recesivo**.', { dib: arma('Pp', 'pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['Ahora se cruza un maíz Pp con uno amarillo, pp.', { k: 1 }],
          ['El primero puede dar P o p. El segundo solo tiene p para dar.', { k: 3 }],
          ['Se llena igual que antes: columna con fila.', { k: 4 }],
          ['Dos casillas quedan Pp, moradas, y dos quedan pp, amarillas.', { k: 5, t: '2 morados : 2 amarillos' }],
          ['Es la proporción 1 a 1: mitad y mitad.', { t: '1 : 1 → 50 % y 50 %' }],
        ], 'Heterocigoto por recesivo: mitad dominantes y mitad recesivos.'),
        simHaz('punnett', 'Elige dos progenitores para que **todos** los hijos salgan heterocigotos, Aa.', { v: { a: 1, b: 1 }, hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0, b: 2 } },
          'De AA × aa todos salen Aa: uno solo da A y el otro solo da a.')]],
    },
    practica: {
      'El cuadro': ['herencia-cuadro-reparar'],
      'Lo que se espera': ['herencia-cruce-conejos'],
      'Ni dominante ni recesivo: mezcla y codominancia': ['herencia-flores-rosadas'],
      'Herencia ligada al X: la portadora': ['herencia-daltonismo-familia'],
      'Más difícil: el cruce de prueba': ['herencia-prueba-acuario', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Dos alelos por gen, uno de cada progenitor: el cuadro dice qué hijos se esperan y en qué proporción.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 2
  const cuatroFormas = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, el(44, 50, 14, 8, 'fg') + aro(44, 50, 14, 8, 'lm') + K.ar(64, 50, 80, 50, 'lm') + el(98, 50, 12, 7, 'fg') + aro(98, 50, 12, 7, 'lm') + el(128, 50, 12, 7, 'fg') + aro(128, 50, 12, 7, 'lm') + K.t(88, 88, 'bipartición: bacteria', 's'));
    h += K.f(k - 1, K.c(244, 52, 17, 'fG') + aro(244, 52, 17, 17, 'lm') + K.c(264, 38, 9, 'fG') + aro(264, 38, 9, 9, 'lm') + K.t(252, 88, 'gemación: levadura', 's'));
    h += K.f(k - 2, K.l(48, 146, 48, 124, 'lo gr') + el(40, 122, 9, 5, 'fo') + el(57, 118, 9, 5, 'fo') + via('M48 146 C70 134 96 158 120 146', 'xl lo') + K.l(120, 146, 120, 132, 'lo gr') + el(114, 130, 6, 3.5, 'fo') + el(127, 128, 6, 3.5, 'fo')
      + K.l(20, 148, 150, 148, 'lm') + K.t(88, 176, 'estolón: fresa', 's'));
    h += K.f(k - 3, el(214, 138, 22, 7, 'fv') + aro(214, 138, 22, 7, 'lm') + K.l(214, 124, 214, 152, 'lf d') + K.ar(242, 138, 256, 138, 'lm') + el(284, 128, 16, 6, 'fv') + aro(284, 128, 16, 6, 'lm') + el(284, 148, 16, 6, 'fv') + aro(284, 148, 16, 6, 'lm')
      + K.t(252, 176, 'fragmentos: planaria', 's'));
    return h + pie(v, K, 200);
  };
  const colonia = (v, K) => { const n = 2 ** Math.round(v.t / 20); return Array.from({ length: n }, (_, i) => el(22 + (i % 16) * 19.6, 22 + Math.floor(i / 16) * 20, 7, 4, 'fg')).join('') + K.t(170, 124, `${n} ${n === 1 ? 'bacteria' : 'bacterias'}`, 'b ta'); };
  const esperma = (K, x, y) => el(x, y, 7, 4.5, 'fa') + via(`M${x - 7} ${y} C${x - 14} ${y - 7} ${x - 20} ${y + 7} ${x - 28} ${y}`, 'xl la');
  const fecunda = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(46, 60, 24, 'fg') + aro(46, 60, 24, 24, 'lm') + K.c(46, 60, 8, 'fG') + K.t(46, 106, 'óvulo', 's'));
    h += K.f(k - 1, esperma(K, 120, 60) + K.t(112, 106, 'espermatozoide', 's'));
    h += K.f(k - 2, K.ar(132, 60, 160, 60, 'lm') + K.t(146, 46, 'se unen', 's tm'));
    h += K.f(k - 3, K.c(190, 60, 24, 'fg') + aro(190, 60, 24, 24, 'lm') + K.c(184, 60, 7, 'fG') + K.c(197, 60, 6, 'fA') + K.t(190, 106, 'cigoto', 's ta'));
    h += K.f(k - 4, K.ar(220, 60, 244, 60, 'lm') + [[-10, -10], [10, -10], [-10, 10], [10, 10], [0, 0]].map(([dx, dy]) => K.c(282 + dx, 60 + dy, 11, 'fg') + aro(282 + dx, 60 + dy, 11, 11, 'lm')).join('') + K.t(282, 106, 'embrión', 's'));
    return h + pie(v, K, 136);
  };
  const bola = (K, x, y, n, cls) => K.c(x, y, 19, cls) + K.t(x, y + 5, n, '');
  const mitad = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, bola(K, 50, 44, 24, 'fa') + K.t(84, 49, '+', 'b tm') + bola(K, 118, 44, 24, 'fg') + K.t(66, 82, 'si llevaran todo', 's tm'));
    h += K.f(k - 1, K.ar(142, 44, 170, 44, 'lm') + bola(K, 196, 44, 48, 'ff') + K.ar(220, 44, 248, 44, 'lm') + bola(K, 274, 44, 96, 'ff') + K.t(236, 82, 'se duplica cada vez', 's tf'));
    h += K.f(k - 2, bola(K, 50, 128, 12, 'fa') + K.t(84, 133, '+', 'b tm') + bola(K, 118, 128, 12, 'fg') + K.t(84, 166, 'gametos: la mitad', 's tm'));
    h += K.f(k - 3, K.ar(142, 128, 170, 128, 'lm') + bola(K, 196, 128, 24, 'fo') + K.t(240, 166, 'cigoto: completo', 's to'));
    return h + pie(v, K, 192);
  };
  const rana = (v, K) => { const g = Math.round(v.g); return K.c(70, 62, 30, 'fg') + aro(70, 62, 30, 30, 'lm') + K.t(70, 68, g, 'b') + K.t(70, 112, 'óvulo', 's') + K.t(124, 68, '+', 'b tm') + esperma(K, 176, 44) + K.t(166, 76, g, 'b') + K.t(166, 112, 'espermatozoide', 's')
    + K.ar(216, 62, 240, 62, 'lm') + K.c(282, 62, 30, 'fo') + aro(282, 62, 30, 30, 'lm') + K.t(282, 68, 2 * g, 'b') + K.t(282, 112, 'cigoto', 's') + K.t(170, 138, 'la rana necesita 26', 's tm'); };
  // Mitosis o meiosis en cuatro cuadros, con una célula de 6 cromosomas.
  const etapas = tipo => (v, K) => {
    const mei = tipo === 'mei', xs = [46, 128, 212, 294], nom = mei ? ['1 · inicio', '2 · copia', '3 · pares', '4 · gametos'] : ['1 · inicio', '2 · copia', '3 · separa', '4 · dos hijas'];
    const cuenta = mei ? ['6', '6 dobles', '3 dobles c/u', '3 cada una'] : ['6', '6 dobles', '6 dobles', '6 cada una'];
    const cel = [
      x => nucleoCon(K, x, 62, 32, 6, false, true),
      x => nucleoCon(K, x, 62, 32, 6, true, true),
      x => (mei ? nucleoCon(K, x, 40, 19, 3, true, false) + nucleoCon(K, x, 84, 19, 3, true, false) : nucleoCon(K, x, 62, 32, 6, true, true) + K.l(x - 32, 62, x + 32, 62, 'lf d') + K.ar(x, 50, x, 34, 'lf') + K.ar(x, 74, x, 90, 'lf')),
      x => (mei ? [[-17, 42], [17, 42], [-17, 82], [17, 82]].map(([dx, y]) => nucleoCon(K, x + dx, y, 15, 3, false, false)).join('') : nucleoCon(K, x, 40, 19, 6, false, true) + nucleoCon(K, x, 84, 19, 6, false, true)),
    ];
    return xs.map((x, i) => K.f((v.k || 0) - i, cel[i](x) + K.t(x, 122, nom[i], 's') + K.t(x, 138, cuenta[i], 's ta') + (i ? K.ar(x - 48, 62, x - 38, 62, 'lm') : ''))).join('') + pie(v, K, 164);
  };
  const baraja = (v, K) => {
    const k = v.k || 0, g = (x, largo, corto) => K.c(x, 122, 22, 'fc') + aro(x, 122, 22, 22, 'lm') + baston(K, x - 6, 122, 26, largo) + baston(K, x + 7, 124, 14, corto);
    let h = K.f(k, K.c(170, 44, 30, 'fc') + aro(170, 44, 30, 30, 'lm') + baston(K, 152, 44, 30, 'fA') + baston(K, 162, 44, 30, 'fG') + baston(K, 178, 46, 16, 'fA') + baston(K, 188, 46, 16, 'fG') + K.t(248, 40, 'azul: de la madre', 's ta') + K.t(250, 58, 'dorado: del padre', 's tg'));
    h += K.f(k - 1, g(50, 'fA', 'fA') + g(130, 'fA', 'fG') + g(210, 'fG', 'fA') + g(290, 'fG', 'fG') + [50, 130, 210, 290].map(x => K.ar(170 + (x - 170) * 0.2, 78, 170 + (x - 170) * 0.8, 96, 'lm')).join(''));
    return h + pie(v, K, 172);
  };
  const combos = (v, K) => { const p = Math.round(v.p); return Array.from({ length: p }, (_, i) => baston(K, 170 + (i - (p - 1) / 2) * 34 - 6, 40, 34, 'fA') + baston(K, 170 + (i - (p - 1) / 2) * 34 + 6, 40, 34, 'fG')).join('')
    + K.t(170, 86, Array(p).fill(2).join(' × '), 's tm') + K.t(170, 118, `${2 ** p} gametos distintos`, 'b ta'); };
  const mata = (K, x, alto) => K.r(x - 11, 96, 22, 18, 'fg', 3) + K.l(x, 96, x, 96 - alto, 'lo gr') + el(x - 6, 96 - alto * 0.6, 6, 3, 'fo') + el(x + 6, 96 - alto * 0.85, 6, 3, 'fo');
  const experimento = (v, K) => {
    const k = v.k || 0, medido = k >= 4;
    let h = K.f(k, K.t(86, 18, 'grupo 1', 's tm') + K.t(254, 18, 'grupo 2', 's tm') + [50, 86, 122].map(x => mata(K, x, medido ? 30 : 18)).join('') + [218, 254, 290].map(x => mata(K, x, medido ? 52 : 18)).join('') + K.l(170, 10, 170, 150, 'lm d'));
    h += K.f(k - 1, K.r(204, 122, 100, 22, 'ff', 8) + K.t(254, 138, 'con abono', 's'));
    h += K.f(k - 2, K.r(36, 122, 100, 22, 'fc', 8) + K.t(86, 138, 'sin abono: control', 's'));
    h += K.f(k - 3, K.l(316, 44, 316, 96, 'la') + K.l(311, 44, 321, 44, 'la') + K.l(311, 96, 321, 96, 'la') + K.t(86, 54, 'altura: 30 cm', 's ta') + K.t(254, 34, 'altura: 52 cm', 's ta'));
    h += K.f(k - 4, K.t(170, 166, 'igual: agua, luz, maceta y tierra', 's tg'));
    return h + pie(v, K, 186);
  };
  const crece = (v, K) => {
    const k = v.k || 0, B = [[10, 70, 'hora 0'], [15, 170, 'hora 1'], [21, 270, 'hora 2']];
    let h = K.l(20, 140, 320, 140, 'lm') + B.map(([q, x, n], i) => K.f(k - i, K.r(x - 25, 140 - q * 5, 50, q * 5, i ? 'fa' : 'fc', 5) + K.t(x, 132 - q * 5, `${q} mil`, 's') + K.t(x, 158, n, 's tm'))).join('');
    h += K.f(v.a, K.ar(98, 76, 142, 62, 'lf') + K.t(118, 54, '+5 mil', 's tf')) + K.f(k - 2, K.ar(198, 50, 242, 36, 'lf') + K.t(218, 28, '+6 mil', 's tf'));
    return h + pie(v, K, 182);
  };
  const cultivo = (v, K) => { const q = R(20 * (1 + v.p / 100)); return K.l(30, 112, 310, 112, 'lm') + K.r(70, 112 - 40, 60, 40, 'fc', 5) + K.t(100, 64, '20', '') + K.t(100, 130, 'antes', 's tm') + K.r(200, 112 - q * 2, 60, q * 2, 'fa', 5) + K.t(230, 104 - q * 2, q, 'ta')
    + K.t(230, 130, 'después', 's tm') + K.l(190, 112 - 50, 270, 112 - 50, 'lf d') + K.t(296, 112 - 46, '25', 's tf') + K.t(170, 152, `20 + ${Math.round(v.p)} % = ${q}`, 's'); };
  const errores2 = casos([
    ['la mitosis hace gametos', 'los hace la meiosis', (K, x, y) => nucleoCon(K, x - 44, y, 13, 2, false, false) + K.ar(x - 26, y, x - 10, y, 'lm') + [0, 1, 2, 3].map(i => nucleoCon(K, x + 4 + i * 17, y, 7.5, 1, false, false)).join('')],
    ['el cigoto tiene la mitad', 'tiene el número completo', (K, x, y) => K.t(x, y + 7, '12 + 12 = 24', 'b')],
    ['sin pareja: siempre peor', 'rápida si nada cambia', (K, x, y) => el(x - 50, y, 10, 6, 'fg') + K.ar(x - 34, y, x - 18, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => el(x - 4 + (i % 3) * 22, y - 9 + Math.floor(i / 3) * 18, 9, 5, 'fg')).join('')],
    ['hermanos: mismo ADN', 'cada gameto es distinto', (K, x, y) => K.c(x - 22, y, 13, 'fa') + K.c(x + 22, y, 13, 'fg') + K.t(x, y + 6, '≠', 'b tm')],
  ]);

  // ================================================================================================== 2 · reproducción
  xpDetalla('icf-cn-herencia-2', {
    luego: {
      'Desde cero: copiar o mezclar': [['Formas de copiarse sin pareja',
        xpMira('dibujo', 'Muchos seres vivos se reproducen **solos**. Hay varias maneras de hacerlo y todas dan copias.', { dib: cuatroFormas, v: { k: 0, t: '' }, alto: 210 }, [
          ['En la reproducción asexual un solo progenitor hace copias de sí mismo.', { t: 'un solo progenitor' }],
          ['Una bacteria crece, copia su ADN y se parte en dos: bipartición.', { k: 1, t: '' }],
          ['A la levadura le sale un brote que crece y se suelta: gemación.', { k: 2 }],
          ['La fresa echa un tallo rastrero, el estolón, y de él nace otra mata.', { k: 3 }],
          ['A la planaria, un gusano plano, le crece el cuerpo completo desde un pedazo.', { k: 4 }],
          ['En todos los casos los hijos son clones: tienen el mismo ADN del progenitor.', { t: 'clones: el mismo ADN' }],
        ], 'Asexual: un progenitor, hijos idénticos a él (clones). Es rápida y no necesita pareja.'),
        xpHaz('dibujo', 'Una bacteria se parte en dos cada **20 minutos**. Mueve el tiempo hasta que haya **16**.', { dib: colonia, v: { t: 0 }, metas: { t: 80 }, alto: 196,
          manijas: [{ k: 't', min: 0, max: 120, paso: 20, et: 'tiempo (min)' }], pista: 'Cada 20 minutos la cantidad se multiplica por 2.' }, '1, 2, 4, 8, 16: cuatro divisiones, 80 minutos.')]],
      'Uno o dos progenitores': [['Gametos, fecundación y cigoto',
        xpMira('dibujo', 'En la reproducción sexual se **juntan** dos células, una de cada progenitor. Cada cosa tiene su nombre.', { dib: fecunda, v: { k: 0, t: '' }, alto: 148 }, [
          ['Cada progenitor aporta una célula especial para reproducirse: un gameto.', { k: 1 }],
          ['El gameto de la hembra es el óvulo, grande. El del macho es el espermatozoide, con cola.', { k: 2 }],
          ['Cuando un espermatozoide entra al óvulo, sus núcleos se unen: eso es la fecundación.', { k: 3 }],
          ['La célula que resulta se llama cigoto: es la primera célula del nuevo ser.', { k: 4 }],
          ['El cigoto se divide una y otra vez y forma un embrión.', { k: 5 }],
          ['En las plantas con flor pasa igual: el polen lleva el gameto masculino hasta el óvulo.', { t: 'polen + óvulo → semilla' }],
        ], 'Gametos: óvulo y espermatozoide. Fecundación: se unen. Cigoto: la primera célula del hijo.'),
        xpHaz('casillas', 'Ponle su nombre a cada cosa.', { filas: [{ tex: 'La unión de los dos gametos', r: 'fecundación' }, { tex: 'La primera célula del hijo', r: 'cigoto' }, { tex: 'El gameto de la hembra', r: 'óvulo' }], fichas: ['cigoto', 'óvulo', 'fecundación', 'embrión', 'clon'], pista: 'Una palabra nombra un suceso, otra una célula que resulta y otra una célula que se aporta.' }, 'Óvulo y espermatozoide se unen en la fecundación y forman el cigoto.')],
      ['Por qué los gametos llevan la mitad',
        xpMira('dibujo', 'Las células del tomate tienen **24** cromosomas. ¿Cuántos debe llevar cada gameto?', { dib: mitad, v: { k: 0, t: '' }, alto: 202 }, [
          ['Supón que cada gameto llevara los 24 cromosomas completos.', { k: 1 }],
          ['El cigoto tendría 48, el doble. Y sus hijos, 96. El número se dispararía.', { k: 2 }],
          ['Por eso cada gameto lleva solo la mitad: 12, uno de cada par.', { k: 3 }],
          ['Al unirse, 12 más 12 vuelven a dar 24: el número de la especie se mantiene.', { k: 4 }],
          ['Regla: gameto, la mitad. Cigoto y células del cuerpo, el número completo.', { t: 'gameto: mitad · cuerpo: completo' }],
        ], 'Los gametos llevan la mitad de cromosomas; al unirse, el cigoto recupera el número completo.'),
        xpHaz('dibujo', 'Las células del cuerpo de una rana tienen **26** cromosomas. Pon cuántos lleva cada gameto.', { dib: rana, v: { g: 26 }, metas: { g: 13 }, alto: 200,
          manijas: [{ k: 'g', min: 1, max: 26, paso: 1, et: 'cromosomas en cada gameto' }], pista: 'Los dos gametos juntos deben sumar lo que tiene una célula del cuerpo.' }, '$13 + 13 = 26$: cada gameto lleva la mitad.')]],
      'Dos divisiones': [['Paso a paso: la mitosis',
        xpMira('dibujo', 'La **mitosis** es la división con la que el cuerpo crece y se repara. Síguela con una célula de 6 cromosomas.', { dib: etapas('mit'), v: { k: 0, t: '' }, alto: 174 }, [
          ['Así cicatriza una herida y así crece un niño: células que se dividen por mitosis.', { k: 1 }],
          ['Esta célula tiene 6 cromosomas. Antes de dividirse copia cada uno.', { k: 2 }],
          ['Cada cromosoma queda doble, con forma de X: dos copias idénticas pegadas.', { t: '6 cromosomas dobles' }],
          ['Los cromosomas se alinean en el centro y las copias se separan hacia lados opuestos.', { k: 3, t: '' }],
          ['La célula se parte. Cada hija recibe una copia de cada cromosoma: 6 y 6.', { k: 4 }],
          ['Resultado: dos células idénticas a la original, con el mismo número de cromosomas.', { t: '2 células · el mismo número' }],
        ], 'Mitosis: una copia y una división. Dos células idénticas con el mismo número de cromosomas.'),
        xpHaz('casillas', 'Una célula de **14** cromosomas hace **mitosis**.', { filas: [{ tex: 'Células que resultan', r: '2' }, { tex: 'Cromosomas en cada una', r: '14' }], fichas: ['14', '2', '7', '4', '28'], pista: 'La mitosis hace copias fieles: no cambia el número de cromosomas.' }, 'Salen 2 células y cada una conserva los 14 cromosomas.')],
      ['Paso a paso: la meiosis',
        xpMira('dibujo', 'La **meiosis** fabrica los gametos. Empieza igual que la mitosis, pero divide **dos veces**.', { dib: etapas('mei'), v: { k: 0, t: '' }, alto: 174 }, [
          ['La meiosis solo ocurre en los órganos reproductores, donde se forman los gametos.', { k: 1 }],
          ['Empieza igual: la célula de 6 cromosomas copia cada uno.', { k: 2 }],
          ['Primera división: se separan los pares. Cada célula se queda con uno de cada par.', { k: 3 }],
          ['Ya tienen 3 cromosomas, la mitad, aunque todavía dobles.', { t: '3 cromosomas dobles' }],
          ['Segunda división: ahora sí se separan las copias, como en la mitosis.', { k: 4, t: '' }],
          ['Resultado: cuatro células con la mitad de cromosomas y distintas entre sí.', { t: '4 gametos · la mitad' }],
        ], 'Meiosis: una copia y dos divisiones. Cuatro células con la mitad de cromosomas.'),
        simHaz('herencia-divide', 'Lleva las dos divisiones hasta el **final** y logra que cada gameto quede con **3** cromosomas.', { v: { n: 4, e: 0 }, hasta: (c, v) => v.e === 3 && c.mei.crom === 3, sol: { n: 6, e: 3 },
          predice: { q: 'Comparada con la célula inicial, cada célula final de la meiosis tiene…', ops: ['la mitad de cromosomas', 'los mismos cromosomas', 'el doble de cromosomas'], bien: 0, porque: 'La meiosis copia una vez y divide dos: cada gameto queda con la mitad.' } },
          'De una célula de 6: la mitosis da 2 de 6 y la meiosis da 4 de 3.')],
      ['Barajar: por qué cada gameto es distinto',
        xpMira('dibujo', 'La meiosis no solo reduce: también **baraja**. Míralo con una célula de solo 2 pares.', { dib: baraja, v: { k: 0, t: '' }, alto: 182 }, [
          ['De cada par, un cromosoma te llegó de tu madre y el otro de tu padre.', { k: 1 }],
          ['En la meiosis cada par se reparte al azar, sin importar de quién vino.', { k: 2 }],
          ['Con solo 2 pares ya salen 4 gametos distintos.', { t: '2 pares → 4 combinaciones' }],
          ['Cada par más duplica las posibilidades: con 3 pares son 8; con 4, 16.', { t: '2 × 2 × 2 × …' }],
          ['Con 23 pares hay más de 8 millones de gametos distintos por persona.', { t: '23 pares → 8 388 608' }],
          ['Además, los cromosomas del par intercambian trozos antes de separarse: más variedad.', { t: 'y además intercambian trozos' }],
        ], 'Cada par se reparte al azar: por eso dos hermanos no reciben la misma combinación.'),
        xpHaz('dibujo', 'Cada par duplica las combinaciones. Mueve los pares hasta que haya **32** gametos distintos.', { dib: combos, v: { p: 1 }, metas: { p: 5 }, alto: 190,
          manijas: [{ k: 'p', min: 1, max: 8, paso: 1, et: 'pares de cromosomas' }], pista: 'Ve duplicando: 2, 4, 8… y cuenta cuántas veces duplicaste.' }, '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$: cinco pares.')]],
      'El seguro de la variedad': [['Paso a paso: leer un experimento',
        xpMira('dibujo', 'Muchas preguntas describen un **experimento**. Aprende a reconocer sus cuatro piezas.', { dib: experimento, v: { k: 0, t: '' }, alto: 196 }, [
          ['Para saber si un abono hace crecer más unas matas clonadas, se arman dos grupos.', { k: 1 }],
          ['A un grupo se le pone abono. Eso es lo que se cambia a propósito.', { k: 2 }],
          ['El otro grupo no recibe abono: es el control, sirve para comparar.', { k: 3 }],
          ['Después de un mes se mide la altura: eso es lo que se observa.', { k: 4 }],
          ['Todo lo demás debe ser igual en los dos: agua, luz, maceta y tierra.', { k: 5 }],
          ['Si solo cambió el abono, la diferencia de altura se debe al abono.', { t: 'una sola cosa cambia' }],
        ], 'Un experimento: lo que se cambia, lo que se mide, el control y lo que se deja igual.'),
        xpHaz('casillas', 'Se prueba si la **música** hace germinar más rápido unos fríjoles.', { filas: [{ tex: 'Lo que se cambia', r: 'la música' }, { tex: 'Lo que se mide', r: 'días en germinar' }, { tex: 'Lo que se deja igual', r: 'el agua' }], fichas: ['el agua', 'días en germinar', 'la música', 'el precio'], pista: 'Lo que se cambia es lo que se quiere probar; lo que se mide es el resultado.' }, 'Se cambia la música, se miden los días y el agua se deja igual.')],
      ['Paso a paso: crecer en porcentaje',
        xpMira('dibujo', '¿En qué tramo **creció más rápido** una colonia? Se compara cada aumento con lo que había antes.', { dib: crece, v: { k: 0, a: 0, t: '' }, alto: 192 }, [
          ['Una colonia tenía 10 mil bacterias y una hora después tiene 15 mil.', { k: 2 }],
          ['Aumentó 5 mil. Para el porcentaje se compara ese aumento con lo que había antes.', { a: 1 }],
          ['Cinco entre diez es 0.5, o sea, 50 %.', { t: '5 ÷ 10 = 0.50 → 50 %' }],
          ['En la hora siguiente pasa de 15 mil a 21 mil: aumentó 6 mil.', { k: 3, t: '' }],
          ['Seis entre quince es 0.4: creció 40 %. Más bacterias, pero menor porcentaje.', { t: '6 ÷ 15 = 0.40 → 40 %' }],
          ['Siempre se divide entre el valor de antes, no entre el de después.', { t: 'aumento ÷ lo de antes' }],
        ], 'Porcentaje de crecimiento: el aumento dividido entre el valor de antes.'),
        xpHaz('dibujo', 'Un cultivo pasó de **20** a **25** levaduras. Pon el porcentaje en que creció.', { dib: cultivo, v: { p: 0 }, metas: { p: 25 }, alto: 206,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'creció (%)' }], pista: 'Halla cuánto aumentó y compáralo con lo que había al comienzo.' }, 'Aumentó 5 y $5 \\div 20 = 0.25$: creció 25 %.')]],
      'Más difícil: contar cromosomas en cada paso': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro confusiones típicas sobre la reproducción, cada una frente a **lo que de verdad pasa**.', { dib: errores2, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: la mitosis fabrica óvulos y espermatozoides. No: los gametos salen de la meiosis.', { k: 1 }],
          ['Creencia: el cigoto tiene la mitad de cromosomas. No: junta dos mitades y queda completo.', { k: 2 }],
          ['Creencia: reproducirse sin pareja siempre es peor. No: es rápida y sirve si el ambiente no cambia.', { k: 3 }],
          ['Creencia: dos hermanos reciben el mismo ADN. No: cada gameto lleva una combinación distinta.', { k: 4 }],
          ['Pregunta siempre: cuántos progenitores, qué división y cuántos cromosomas quedan.', { e: '¿cuántos progenitores? ¿qué división?' }],
        ], 'Mitosis: crecer y reparar. Meiosis: gametos con la mitad. El cigoto vuelve al número completo.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La meiosis produce cuatro células'], ['La mitosis reduce los cromosomas a la mitad'], ['El cigoto tiene el número completo'], ['Los clones son muy distintos entre sí']], pista: 'Recuerda qué división reduce el número y qué pasa cuando dos gametos se juntan.' }, 'La meiosis da cuatro células y el cigoto recupera el número completo.')]],
    },
    practica: {
      'Paso a paso: la meiosis': ['herencia-fabrica-gametos'],
      'Barajar: por qué cada gameto es distinto': ['herencia-baraja-gameto'],
      'El seguro de la variedad': ['herencia-parcela-hongo'],
      'Paso a paso: leer un experimento': ['herencia-malla-justa'],
      'Más difícil: contar cromosomas en cada paso': ['herencia-ciclo-cebolla', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Asexual: copias rápidas. Sexual: gametos con la mitad que se unen en un cigoto y dan variedad.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 3
  const variacion = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, [[36, 10, 'fg'], [96, 15, 'ff'], [160, 11, 'fv'], [218, 17, 'fg'], [284, 12, 'fo']].map(([x, r, c]) => caracol(K, x, 48 - r * 0.9 + 12, r, c)).join(''));
    h += K.f(k - 1, caracol(K, 214, 122, 14, 'ff') + K.ar(246, 124, 262, 124, 'lm') + caracol(K, 280, 128, 8, 'ff') + K.t(250, 162, 'color: sí se hereda', 's to'));
    h += K.f(k - 2, caracol(K, 66, 122, 14, 'fg') + K.pl([[58, 110], [64, 118], [59, 124], [66, 132]], 'lf gr') + K.t(84, 162, 'concha rota: no se hereda', 's tf'));
    return h + pie(v, K, 188);
  };
  const mutacion = (v, K) => {
    const k = v.k || 0, o = 'ATGCCATG', c = k >= 3 ? 'ATGCTATG' : o;
    return K.t(170, 18, 'ADN original', 's tm') + tira(K, o, 26, 36, 34) + K.f(k - 1, K.ar(170, 58, 170, 72, 'lm') + K.t(206, 70, 'copia', 's tm') + tira(K, c, 80, 36, 34, k >= 3 ? [4] : [])) + pie(v, K, 136);
  };
  const lupa = (v, K) => { const x = Math.round(v.x), o = 'GATTCAGC', c = 'GATTCTGC', cx = 36 + (x - 1) * 34 + 15.5; return K.t(170, 14, 'original', 's tm') + tira(K, o, 20, 36, 34) + K.t(170, 68, 'copia', 's tm') + tira(K, c, 74, 36, 34)
    + K.r(cx - 18, 16, 36, 88, 'fn', 8) + K.l(cx + 14, 104, cx + 24, 116, 'la gr') + K.t(170, 136, `posición ${x}: ${o[x - 1]} arriba, ${c[x - 1]} abajo`, 's ta'); };
  const cuatro = (v, K) => {
    const k = v.k || 0, caja = (i, titulo, dib) => { const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 100; return K.f(k - i, K.r(x0, y0, 162, 94, 'fn', 10) + K.t(x0 + 81, y0 + 20, titulo, 's ta') + dib(x0 + 81, y0 + 56)); };
    return caja(0, '1 · hay variación', (x, y) => salta(K, x - 48, y, 'fo') + salta(K, x - 16, y, 'fg') + salta(K, x + 16, y, 'fo') + salta(K, x + 48, y, 'fo'))
      + caja(1, '2 · se hereda', (x, y) => salta(K, x - 40, y, 'fg', 1.2) + K.ar(x - 18, y, x, y, 'lm') + salta(K, x + 20, y - 10, 'fg', 0.7) + salta(K, x + 20, y + 10, 'fg', 0.7) + salta(K, x + 48, y, 'fg', 0.7))
      + caja(2, '3 · nacen de sobra', (x, y) => Array.from({ length: 12 }, (_, i) => salta(K, x - 55 + (i % 6) * 22, y - 8 + Math.floor(i / 6) * 18, i % 4 === 1 ? 'fg' : 'fo', 0.6)).join(''))
      + caja(3, '4 · unos sobreviven más', (x, y) => K.r(x - 72, y - 16, 144, 34, 'fg', 8) + salta(K, x - 46, y, 'fg') + salta(K, x - 10, y, 'fg') + salta(K, x + 28, y, 'fo') + K.l(x + 18, y - 9, x + 42, y + 9, 'lf gr') + K.l(x + 42, y - 9, x + 18, y + 9, 'lf gr'))
      + pie(v, K, 222);
  };
  const adapta = (v, K) => {
    const k = v.k || 0, lado = (x, cls, nombre, m) => K.r(x - 78, 26, 156, 104, cls, 12) + K.t(x, 18, nombre, 's tm') + liebre(K, x - 38, 86, 'fc') + liebre(K, x + 34, 86, 'fg')
      + K.f(m, K.t(x - 36, 122, cls === 'fc' ? 'se esconde' : 'se ve', `s ${cls === 'fc' ? 'to' : 'tf'}`) + K.t(x + 38, 122, cls === 'fc' ? 'se ve' : 'se esconde', `s ${cls === 'fc' ? 'tf' : 'to'}`));
    return K.f(k, lado(88, 'fc', 'nieve', k - 1)) + K.f(k - 2, lado(252, 'fg', 'bosque sin nieve', k - 3)) + pie(v, K, 152);
  };
  const arbolito = (K, x, y) => K.pl([[x, y + 18], [x, y], [x - 26, y - 18]], 'lm gr') + K.pl([[x, y], [x + 26, y - 18]], 'lm gr') + K.c(x, y + 18, 4, 'fM') + K.c(x - 26, y - 18, 5, 'fA') + K.c(x + 26, y - 18, 5, 'fG');
  const errores3 = casos([
    ['un individuo evoluciona', 'cambia la población', (K, x, y) => salta(K, x - 46, y, 'fo', 1.2) + K.ar(x - 24, y, x - 6, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => salta(K, x + 12 + (i % 3) * 22, y - 8 + Math.floor(i / 3) * 16, i < 4 ? 'fg' : 'fo', 0.6)).join('')],
    ['muta porque lo necesita', 'la variación ya estaba', (K, x, y) => salta(K, x - 44, y, 'fo') + salta(K, x - 12, y, 'fg') + salta(K, x + 20, y, 'fo') + salta(K, x + 50, y, 'fo') + aro(x - 11, y - 1, 17, 11, 'lf d')],
    ['evolucionar es mejorar', 'no hay meta ni perfección', (K, x, y) => K.ar(x - 50, y + 10, x - 14, y - 12, 'lm') + K.t(x + 30, y + 6, 'meta', 's tf') + K.l(x + 12, y + 2, x + 48, y + 2, 'lf')],
    ['venimos del chimpancé', 'un antepasado en común', (K, x, y) => arbolito(K, x, y)],
  ]);
  const artificial = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(8, 24, 150, 96, 'fo', 12) + salta(K, 40, 70, 'fo') + salta(K, 80, 94, 'fg') + salta(K, 112, 62, 'fo') + ave(K, 112, 44) + K.t(83, 16, 'natural', 's tm') + K.t(83, 138, 'escoge: el ambiente', 's'));
    h += K.f(k - 1, K.t(252, 16, 'artificial', 's tm') + tomate(K, 206, 48, 7, 'fF') + tomate(K, 248, 46, 10, 'fF') + tomate(K, 296, 44, 14, 'fF') + K.t(252, 138, 'escoge: una persona', 's'));
    h += K.f(k - 2, aro(296, 43, 19, 19, 'lf d') + K.ar(296, 64, 270, 82, 'lf'));
    h += K.f(k - 3, tomate(K, 206, 100, 12, 'fF') + tomate(K, 250, 100, 14, 'fF') + tomate(K, 298, 100, 15, 'fF'));
    return h + pie(v, K, 164);
  };
  const capasRoca = (K, k) => [['fc', 20], ['fg', 54], ['ff', 88], ['fv', 122]].map(([c, y]) => K.r(40, y, 190, 34, c, 4)).join('') + K.f(k, pez(K, 138, 138, false)) + K.f(k - 1, pez(K, 138, 102, true)) + K.f(k - 2, anfibio(K, 134, 70));
  const capas = (v, K) => capasRoca(K, v.k || 0) + K.f(v.f, K.ar(262, 150, 262, 28, 'lm') + K.t(290, 34, 'reciente', 's tm') + K.t(290, 152, 'antiguo', 's tm')) + pie(v, K, 178);
  // Tres extremidades con los mismos huesos: brazo, aleta y ala.
  const extremidad = (K, x, forma, h) => {
    const [l1, l2, sep, dedos] = { brazo: [34, 34, 5, 12], aleta: [16, 22, 8, 34], ala: [22, 40, 4, 50] }[forma], c1 = h ? 'fA' : 'fc', c2 = h ? 'fG' : 'fc', c3 = h ? 'lf' : 'lm';
    let s = K.r(x - 5, 20, 10, l1, c1, 5) + K.r(x - sep - 3, 22 + l1, 6, l2, c2, 3) + K.r(x + sep - 3, 22 + l1, 6, l2, c2, 3);
    for (let i = 0; i < 5; i++) s += K.l(x + (i - 2) * 3, 24 + l1 + l2, x + (i - 2) * (forma === 'brazo' ? 4 : forma === 'aleta' ? 5 : 11), 24 + l1 + l2 + dedos * (forma === 'ala' && i === 0 ? 0.3 : 1), `${c3} gr`);
    return s;
  };
  const huesos = (v, K) => [['brazo', 60, 'persona'], ['aleta', 170, 'ballena'], ['ala', 280, 'murciélago']].map(([f, x, n], i) => K.f((v.k || 0) - i, extremidad(K, x, f, v.h) + K.t(x, 156, n, 's'))).join('') + pie(v, K, 180);
  const SEC = ['GATTCAGCTA', 'GATTCAGCTT', 'GTTTCGGCAT'];
  const dif = (a, b) => [...a].map((c, i) => (c === b[i] ? -1 : i)).filter(i => i >= 0);
  const adn = (v, K) => SEC.map((s, i) => K.f((v.k || 0) - i, K.t(12, 40 + i * 40, `${'ABC'[i]}`, 'b', 'start') + tira(K, s, 22 + i * 40, 36, 27, v.d && i ? dif(SEC[0], s) : [])
    + (v.n && i ? K.t(322, 40 + i * 40, dif(SEC[0], s).length, 'b tf') : ''))).join('') + pie(v, K, 164);
  const SEQ = ['ATGGCATTCAGA', 'ATGGCTTTCAGC', 'TTGACATGCTGG'];
  const cuentaAdn = (v, K) => { const b = Math.round(v.b), c = Math.round(v.c); return SEQ.map((s, i) => K.t(10, 36 + i * 32, i + 1, '', 'start') + tira(K, s, 18 + i * 32, 30, 25)).join('')
    + K.t(170, 122, b === c ? 'pon cuántas letras cambian en cada una' : `más cercana a la 1: la especie ${b < c ? 2 : 3}`, 's ta'); };
  const antesDespues = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.t(78, 16, 'antes', 's tm') + puntos(K, 20, 30, 10, 40, 'fF', 'fc') + K.f(v.a, K.t(78, 108, '10 de 50 = 20 %', 's')));
    h += K.f(k - 1, K.ar(152, 56, 180, 56, 'lm') + K.t(254, 16, 'después', 's tm') + puntos(K, 196, 30, 8, 12, 'fF', 'fc') + K.f(v.b, K.t(254, 108, '8 de 20 = 40 %', 's')));
    return h + K.c(96, 132, 4.6, 'fF') + K.t(106, 136, 'rayado', 's tm', 'start') + K.c(196, 132, 4.6, 'fc') + K.t(206, 136, 'liso', 's tm', 'start') + pie(v, K, 162);
  };
  const ranasPct = (v, K) => puntos(K, 68, 24, 6, 18, 'fG', 'fo', 12, 18) + K.c(96, 76, 4.6, 'fG') + K.t(106, 80, 'cafés: 6', 's tm', 'start') + K.c(196, 76, 4.6, 'fo') + K.t(206, 80, 'verdes: 18', 's tm', 'start')
    + K.t(170, 112, `${Math.round(v.p)} % de 24 = ${R(24 * v.p / 100)} ranas`, 'ta');

  // ================================================================================================== 3 · selección natural
  xpDetalla('icf-cn-herencia-3', {
    luego: {
      'Desde cero: una población que cambia': [['Variación: nadie es igual a nadie',
        xpMira('dibujo', 'Todo empieza con algo sencillo: dentro de una misma especie **no hay dos iguales**.', { dib: variacion, v: { k: 0, t: '' }, alto: 198 }, [
          ['Mira un grupo de caracoles de la misma especie: ninguno es idéntico a otro.', { k: 1 }],
          ['Cambia el color de la concha, el tamaño, el grosor. Eso es la variación.', { t: 'variación: diferencias en el grupo' }],
          ['Parte de esa variación viene en los genes y pasa de padres a hijos.', { k: 2, t: '' }],
          ['Otra parte se adquiere en la vida, como una concha rota. Esa no se hereda.', { k: 3 }],
          ['Para la evolución solo cuenta la variación heredable: la que va en el ADN.', { t: 'solo cuenta lo heredable' }],
        ], 'Variación: diferencias entre individuos de una especie. Solo importa la que se hereda.'),
        xpHaz('hoja', 'Decide si cada diferencia **se hereda** o no.', { modo: 'margen', rotulos: ['se hereda', 'no se hereda'], meta: [1, 0], paras: [['Un perro con una cicatriz en la pata'], ['Un perro con el pelo rizado de nacimiento']], pista: 'Lo que le pasó al cuerpo durante la vida no cambia el ADN que va a los hijos.' }, 'La cicatriz no pasa a las crías; el pelo rizado de nacimiento va en los genes.')],
      ['Mutación: un cambio en el ADN',
        xpMira('dibujo', '¿De dónde salen los alelos **nuevos**? De errores al copiar el ADN.', { dib: mutacion, v: { k: 1, t: '' }, alto: 148 }, [
          ['Antes de dividirse, la célula copia su ADN letra por letra.', { k: 2 }],
          ['Casi siempre la copia sale perfecta. A veces se cuela un error.', { k: 3 }],
          ['Ese cambio en el ADN se llama mutación. Ocurre al azar, no porque haga falta.', { t: 'mutación: cambio al azar' }],
          ['Muchas mutaciones no cambian nada, algunas dañan y unas pocas ayudan.', { t: 'neutras · dañinas · útiles' }],
          ['Solo se hereda la mutación que queda en un óvulo o un espermatozoide.', { t: 'se hereda si va en un gameto' }],
          ['Las mutaciones son la fuente de los alelos nuevos: sin ellas no habría variación.', { t: 'mutación → alelo nuevo' }],
        ], 'Mutación: cambio al azar en el ADN. Es el origen de los alelos nuevos.'),
        xpHaz('dibujo', 'Compara letra por letra y lleva la lupa hasta la **mutación** de la copia.', { dib: lupa, v: { x: 1 }, metas: { x: 6 }, alto: 206,
          manijas: [{ k: 'x', min: 1, max: 8, paso: 1, et: 'posición de la lupa' }], pista: 'Avanza casilla por casilla: busca dónde la letra de arriba y la de abajo no coinciden.' }, 'En la posición 6 la A quedó copiada como T: esa es la mutación.')]],
      'La población cambia': [['Paso a paso: los cuatro pasos de la selección',
        xpMira('dibujo', 'La **selección natural** no es magia: son cuatro pasos que se repiten en cada generación.', { dib: cuatro, v: { k: 0, t: '' }, alto: 232 }, [
          ['Primero: en la población hay variación. Unos saltamontes son verdes y otros pardos.', { k: 1 }],
          ['Segundo: esa variación es heredable. Los hijos se parecen a sus padres.', { k: 2 }],
          ['Tercero: nacen más crías de las que el ambiente puede sostener. No todas sobreviven.', { k: 3 }],
          ['Cuarto: quienes tienen un rasgo que ayuda en ese ambiente sobreviven y se reproducen más.', { k: 4 }],
          ['Así, generación tras generación, ese rasgo se vuelve más común en la población.', { t: 'el rasgo útil se vuelve común' }],
          ['Nadie escoge: el ambiente filtra lo que ya existía.', { t: 'el ambiente filtra' }],
        ], 'Variación, herencia, más crías de las que caben y supervivencia desigual: eso es selección natural.'),
        simHaz('herencia-poblacion', 'De 20 saltamontes, 4 son pardos. Cambia el ambiente hasta que los **pardos** sean **16 o más**.', { v: { f: 0, d: 0, g: 0 }, hasta: c => c.par >= 16, sol: { f: 1, d: 1, g: 4 },
          predice: { q: 'Si no hay aves que se los coman, al pasar las generaciones los pardos…', ops: ['siguen siendo pocos', 'se vuelven mayoría', 'desaparecen'], bien: 0, porque: 'Sin un filtro ningún color tiene ventaja. Con aves y pasto seco, el pardo se esconde mejor.' } },
          'Con pasto seco y aves, los pardos sobreviven más y en pocas generaciones son mayoría.')]],
      'Al azar y escogido': [['Adaptación: sirve aquí, no en todas partes',
        xpMira('dibujo', 'Una **adaptación** no es buena en sí misma: es buena **para un ambiente**.', { dib: adapta, v: { k: 0, t: '' }, alto: 162 }, [
          ['Una adaptación es un rasgo heredable que ayuda a sobrevivir en un ambiente concreto.', { k: 1 }],
          ['En la nieve, la liebre blanca casi no se ve. La parda queda al descubierto.', { k: 2 }],
          ['Ahora lleva las mismas liebres a un bosque sin nieve.', { k: 3 }],
          ['Aquí la blanca es la que resalta y la parda es la que se esconde.', { k: 4 }],
          ['Ningún rasgo es mejor en todas partes: depende del ambiente.', { t: 'depende del ambiente' }],
          ['Si el ambiente cambia, lo que antes ayudaba puede volverse una desventaja.', { t: 'si el ambiente cambia, cambia la ventaja' }],
        ], 'Adaptación: rasgo heredable que ayuda en un ambiente. Si el ambiente cambia, puede dejar de servir.'),
        simHaz('herencia-poblacion', 'El pasto está **verde** y hay aves. Avanza las generaciones hasta que quede **1 pardo o menos**.', { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par <= 1, sol: { g: 2 },
          predice: { q: 'En pasto verde y con aves, los saltamontes pardos…', ops: ['van quedando menos', 'van quedando más', 'no cambian'], bien: 0, porque: 'Sobre el pasto verde el pardo se ve más: las aves se lo comen primero.' } },
          'El mismo color pardo que ayuda en pasto seco estorba en pasto verde.')],
      ['Errores comunes: la evolución no tiene propósito',
        xpMira('dibujo', 'Las cuatro ideas equivocadas que más se cuelan en las opciones, frente a **lo que de verdad pasa**.', { dib: errores3, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: un animal evoluciona durante su vida. No: el individuo no cambia sus genes; cambia la población.', { k: 1 }],
          ['Creencia: las mutaciones aparecen porque hacen falta. No: la variación ya estaba antes del cambio.', { k: 2 }],
          ['Creencia: evolucionar es volverse mejor. No: no hay meta; solo queda lo que funciona aquí y ahora.', { k: 3 }],
          ['Creencia: los humanos venimos del chimpancé. No: los dos venimos de un antepasado común.', { k: 4 }],
          ['Ojo con frases como «para poder» o «con el fin de»: la evolución no planea.', { e: 'la evolución no planea' }],
        ], 'Evoluciona la población, no el individuo; la variación ya existía y no hay propósito.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La población cambia a lo largo de generaciones'], ['El insecto mutó para resistir el veneno'], ['Los resistentes ya existían antes del veneno'], ['Evolucionar siempre es mejorar']], pista: 'Desconfía de las frases donde un ser vivo cambia «para» lograr algo.' }, 'Cambia la población, y los resistentes ya estaban antes del veneno.')],
      ['Natural o artificial: quién escoge',
        xpMira('dibujo', 'El mismo mecanismo puede tener **dos filtros** distintos: el ambiente o una persona.', { dib: artificial, v: { k: 0, t: '' }, alto: 174 }, [
          ['En la selección natural quien filtra es el ambiente: depredadores, clima, comida.', { k: 1 }],
          ['En la selección artificial quien escoge es una persona, según lo que le conviene.', { k: 2 }],
          ['Un agricultor guarda semillas solo de sus tomates más grandes y las siembra.', { k: 3 }],
          ['Tras muchas cosechas, casi todos sus tomates son grandes.', { k: 4 }],
          ['Así se obtuvieron las razas de perros, las vacas lecheras y el maíz de mazorca grande.', { t: 'perros, vacas lecheras, maíz' }],
          ['El mecanismo es el mismo: variación heredable y unos que dejan más hijos.', { t: 'mismo mecanismo, distinto filtro' }],
        ], 'Natural: filtra el ambiente. Artificial: escoge una persona qué individuos se reproducen.'),
        xpHaz('fichas', '¿Quién **escoge** a los que se reproducen en cada caso?', { slots: fila('cría de gallinas', 'ranas y garzas'), fichas: ['el azar', 'ambiente', 'personas', 'nadie'], meta: ['personas', 'ambiente'], alto: 96, pista: 'En uno hay alguien que decide a propósito; en el otro, un depredador que caza lo que ve.' }, 'En la cría escogen las personas; entre ranas y garzas filtra el ambiente.')]],
      'Las pruebas': [['Paso a paso: leer las capas de roca',
        xpMira('dibujo', 'Las rocas guardan la historia de la vida **en orden**: hay que saber leerlas.', { dib: capas, v: { k: 0, f: 0, t: '' }, alto: 188 }, [
          ['Un fósil es el resto o la huella de un ser vivo, conservado en la roca.', { t: 'fósil: resto en la roca' }],
          ['Las capas se depositan una sobre otra: la de abajo es la más antigua.', { f: 1, t: '' }],
          ['En la capa más honda hay peces con aletas.', { k: 1 }],
          ['Más arriba aparece un pez cuyas aletas ya tienen huesos de pata.', { k: 2 }],
          ['Y más arriba, un anfibio con cuatro patas completas.', { k: 3 }],
          ['Las capas muestran el orden del cambio, con formas intermedias entre un grupo y otro.', { t: 'de abajo hacia arriba: el cambio' }],
        ], 'En las capas de roca, lo de abajo es más antiguo; los fósiles intermedios muestran el cambio.'),
        xpHaz('fichas', 'Pon cada fósil en su capa: **abajo** va el más antiguo.', { slots: [{ x: 216, y: 28, w: 168, h: 36, et: 'arriba', ex: -150, ey: 5 }, { x: 216, y: 74, w: 168, h: 36, et: 'en medio', ex: -150, ey: 5 }, { x: 216, y: 120, w: 168, h: 36, et: 'abajo', ex: -150, ey: 5 }],
          fichas: ['reptil con plumas', 'ave', 'reptil'], meta: ['ave', 'reptil con plumas', 'reptil'], alto: 146, pista: 'La forma intermedia va entre el grupo del que viene y el grupo al que se parece.' }, 'Reptil abajo, reptil con plumas en medio y ave arriba: la forma intermedia queda entre los dos.')],
      ['Huesos y ADN: medir el parentesco',
        xpMira('dibujo', 'Segunda prueba: **comparar cuerpos**. Fíjate en los huesos, no en la forma de afuera.', { dib: huesos, v: { k: 0, h: 0, t: '' }, alto: 190 }, [
          ['Compara el brazo de una persona, la aleta de una ballena y el ala de un murciélago.', { k: 3 }],
          ['Por fuera no se parecen y sirven para cosas distintas.', { t: 'agarrar · nadar · volar' }],
          ['Por dentro tienen los mismos huesos en el mismo orden: uno, luego dos, luego los dedos.', { h: 1, t: '' }],
          ['Eso se explica si los tres heredaron ese esqueleto de un antepasado común.', { t: 'mismo plan: antepasado común' }],
          ['Son estructuras homólogas: mismo origen, aunque hoy tengan usos distintos.', { t: 'homólogas: mismo origen' }],
        ], 'Estructuras homólogas: mismos huesos con usos distintos. Señalan un antepasado común.'),
        xpMira('dibujo', 'Tercera prueba: **comparar el ADN**. Entre más parecido, más cercano el parentesco.', { dib: adn, v: { k: 0, d: 0, n: 0, t: '' }, alto: 174 }, [
          ['El ADN también guarda la historia. Se compara el mismo gen en tres especies.', { k: 3 }],
          ['Se marcan las letras distintas respecto a la especie A.', { d: 1 }],
          ['Entre A y B solo cambia una letra. Entre A y C cambian cuatro.', { n: 1 }],
          ['Menos diferencias: se separaron hace menos tiempo y son parientes más cercanos.', { t: 'menos diferencias: más cercanas' }],
          ['Fósiles, huesos y ADN son pruebas independientes y cuentan la misma historia.', { t: 'tres pruebas, una historia' }],
        ], 'Entre menos diferencias en el ADN, más reciente el antepasado común de dos especies.'),
        xpHaz('dibujo', 'Cuenta cuántas letras de las especies **2** y **3** son distintas de las de la especie **1**.', { dib: cuentaAdn, v: { b: 0, c: 0 }, metas: { b: dif(SEQ[0], SEQ[1]).length, c: dif(SEQ[0], SEQ[2]).length }, alto: 232,
          manijas: [{ k: 'b', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 2' }, { k: 'c', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 3' }], pista: 'Recorre cada fila casilla por casilla comparándola con la primera.' }, 'La especie 2 difiere en menos letras: es la pariente más cercana de la 1.')]],
      'Más difícil: leer la gráfica del cambio': [['Paso a paso: el porcentaje antes y después',
        xpMira('dibujo', 'Para saber si un rasgo **se volvió más común**, se compara su porcentaje antes y después.', { dib: antesDespues, v: { k: 0, a: 0, b: 0, t: '' }, alto: 172 }, [
          ['En una playa hay 50 caracoles: 10 son rayados y 40 son lisos.', { k: 1 }],
          ['Los rayados son 10 de 50. Diez entre cincuenta es 0.2: el 20 %.', { a: 1 }],
          ['Llegan aves que ven mejor a los lisos. Quedan 8 rayados y 12 lisos.', { k: 2 }],
          ['Ahora el total es 20. Ocho entre veinte es 0.4: el 40 %.', { b: 1 }],
          ['Hay menos rayados que antes, pero son una parte mayor del grupo.', { t: 'menos individuos, mayor porcentaje' }],
          ['El porcentaje siempre se saca con el total de ese momento.', { t: 'parte ÷ total de ese momento' }],
        ], 'Porcentaje de un rasgo: los que lo tienen entre el total de ese momento.'),
        xpHaz('dibujo', 'Después de la sequía quedaron **6** ranas cafés y **18** verdes. Pon el porcentaje de cafés.', { dib: ranasPct, v: { p: 0 }, metas: { p: 25 }, alto: 176,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'ranas cafés (%)' }], pista: 'Primero suma para saber cuántas ranas hay en total.' }, '$6 \\div 24 = 0.25$: las cafés son el 25 %.')]],
    },
    practica: {
      'Paso a paso: los cuatro pasos de la selección': ['herencia-caracoles-playa'],
      'Errores comunes: la evolución no tiene propósito': ['herencia-antibiotico-dias'],
      'Natural o artificial: quién escoge': ['herencia-seleccion-tomates'],
      'Paso a paso: leer las capas de roca': ['herencia-capas-fosiles'],
      'Huesos y ADN: medir el parentesco': ['herencia-adn-parentesco'],
      'Paso a paso: el porcentaje antes y después': ['completa-solucion'],
      'Así lo pregunta el examen': ['caza-error'],
    },
    cierre: 'La variación heredable ya existe; el ambiente filtra y, con las generaciones, cambia la población.',
  });

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-herencia-1', 'icf-cn-herencia-2', 'icf-cn-herencia-3']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
;
//#archivo js/explora-det-icf-cn-indaga.js
// Lecciones muy detalladas del mundo «icf-cn-indaga» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Indagación Científica», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Una rampa con un carrito arriba. `alt` = alto en cm (10 a 30); `d` = lo que ya rodó por el piso, en píxeles.
  const rampa = (K, alt, d, y0 = 160) => {
    const top = y0 - alt * 2.4;
    return K.p([[20, y0], [20, top], [130, y0]], 'fa') + K.l(14, y0, 328, y0, 'lm') +
      (d > 1 ? VV.carro(130 + d, y0, { w: 34, tono: 'fg' }) : VV.carro(40, top + 0.18 * (y0 - top), { w: 30, tono: 'fg' }));
  };
  // Un clavo parado dentro de un vaso; `ox` manchas de óxido (0 a 3).
  const clavo = (K, x, y, ox) => K.r(x - 2, y, 4, 40, 'fM', 1) + K.r(x - 6, y - 4, 12, 4, 'fM', 1) +
    [0, 1, 2].slice(0, ox).map(i => K.c(x, y + 8 + i * 12, 4, 'fF')).join('');
  // Tarjetas apiladas a la derecha: [título, contenido]; v.k dice cuántas van.
  const pila = (K, lista, k, x, w, alto = 40, paso = 46, y0 = 14, marca = 0) => lista.map(([t, c], i) => {
    const y = y0 + i * paso;
    return K.r(x, y, w, alto, 'fc d', 8) + K.f(k - i, K.r(x, y, w, alto, marca > 0.5 ? 'fa' : 'fc', 8) + K.t(x + w / 2, y + 16, t, 's ta') + K.t(x + w / 2, y + 33, c, 's'));
  }).join('');

  // ================================================================================== 1 · preguntas, variables y control
  {
    // Dos balones soltados desde la misma altura.
    const rebote = (v, K) => {
      let h = VV.suelo(150) + K.c(80, 48, 13, 'fn d') + K.c(260, 48, 13, 'fn d');
      h += K.f(v.a, K.l(80, 62, 80, 112, 'lm d') + K.c(80, 126, 13, 'ff') + K.t(80, 174, 'balón blando', 's tf'));
      h += K.f(v.b, K.c(260, 70, 13, 'fo') + K.ar(284, 136, 284, 72, 'lo') + K.t(260, 174, 'balón inflado', 's to'));
      h += K.f(v.q, K.t(170, 20, '¿el aire cambia el rebote?', 'ta'));
      h += K.f(v.e, K.r(112, 88, 116, 28, 'fg', 8) + K.t(170, 107, 'experimento', ''));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Tres plántulas de lenteja: germinar, promedio y masa seca.
    const plantulas = (v, K) => {
      let h = K.r(30, 12, 280, 30, 'fc', 8) + K.t(170, 32, 'informe: pregunta, prueba y resultado', 's');
      h += VV.suelo(150);
      [[70, 32, '4 cm'], [170, 40, '5 cm'], [270, 72, '9 cm']].forEach(([x, alto, et], i) => {
        const a = alto * Math.min(1, v.g), tono = v.d > 0.5 ? 'fg' : 'fo';
        h += K.c(x, 146, 5, 'fG');
        h += K.f(v.g, K.l(x, 146, x, 146 - a, v.d > 0.5 ? 'lg gr' : 'lo gr') + K.c(x - 9, 146 - a, 7, tono) + K.c(x + 9, 146 - a, 7, tono));
        h += K.f(v.m, K.t(x, 146 - alto - 13, et, 's ta'));
        h += K.t(x, 173, `planta ${i + 1}`, 's tm');
      });
      return h + K.t(170, 192, v.u || '', 'ta') + K.t(170, 211, v.t || '', 's tg');
    };
    // La rampa: qué se cambia, qué se mide y qué queda igual.
    const papeles = (v, K) => {
      let h = rampa(K, v.h, v.d);
      h += K.f(v.c, K.t(170, 20, 'cambia: la altura (10, 20, 30 cm)', 's tf') + K.cota(10, 160 - v.h * 2.4, 10, 160, '', 'tf'));
      h += K.t(170, 44, v.p || '', 's tm');
      h += K.f(v.m, K.ar(134, 176, 134 + Math.max(4, v.d), 176, 'la') + K.t(220, 193, 'se mide: la distancia', 's ta'));
      return h + K.f(v.g, K.t(170, 214, 'igual: el carrito y el piso', 's to'));
    };
    // El informe de los clavos: cuatro partes.
    const partes = (v, K) => {
      let h = '';
      [[36, 'con sal', 3], [86, 'sin sal', 1]].forEach(([x, n, ox]) => {
        h += K.r(x - 21, 60, 42, 70, 'fa', 6) + clavo(K, x, 76, v.c > 0.5 ? ox : 0) + K.t(x, 150, n, 's');
      });
      return h + pila(K, [['pregunta', '¿la sal adelanta el óxido?'], ['hipótesis', 'con sal aparecerá antes'], ['resultado', 'día 2: 5 con sal, 1 sin sal'], ['conclusión', 'la sal adelantó el óxido']], v.k, 118, 214, 40, 46, 12, v.h);
    };
    // Tres oraciones de un informe y una frase falsa que choca con una de ellas.
    const desmentir = (v, K) => {
      let h = '';
      ['1. ocho aguacates: 4 en bolsa', '2. todos en la misma cocina', '3. al día 3: maduros los de bolsa'].forEach((s, i) => {
        const y = 10 + i * 40;
        h += K.r(20, y, 300, 32, 'fc d', 8) + K.f(v.k - i, K.r(20, y, 300, 32, R(v.t) === i + 1 ? 'fo' : 'fc', 8) + K.t(170, y + 21, s, 's'));
      });
      if (v.f) h += K.r(20, 150, 300, 48, 'ff', 8) + K.t(170, 170, 'frase falsa', 's tf') + K.t(170, 189, v.f, 's');
      return h + K.f(v.t, K.t(170, 140, 'la oración marcada la desmiente', 's to'));
    };
    // Tres escalones: lo dice, se deduce, no se sabe.
    const escalones = (v, K) => {
      let h = K.t(48, 24, 'altura', 's ta') + K.t(112, 24, 'rodó', 's ta');
      [['10 cm', '40 cm'], ['20 cm', '80 cm'], ['30 cm', '120 cm']].forEach(([a, b], i) => {
        const y = 34 + i * 34;
        h += K.r(16, y, 130, 28, i === 1 && v.a > 0.5 && v.b < 0.5 ? 'fo' : 'fc', 6) + K.f(v.t, K.t(48, y + 19, a, 's') + K.t(112, y + 19, b, 's'));
      });
      [['lo dice', 'desde 20: rodó 80', 'fo'], ['se deduce', 'más alto, más lejos', 'fa'], ['no se sabe', v.n || '¿y un carro pesado?', 'ff']].forEach(([n, ej, cls], i) => {
        const y = 12 + i * 62;
        h += K.r(164, y, 168, 52, 'fc d', 8) + K.f([v.a, v.b, v.c][i], K.r(164, y, 168, 52, cls, 8) + K.t(248, y + 21, n, '') + K.t(248, y + 41, ej, 's'));
      });
      return h;
    };
    // Una balanza para pesar datos.
    const balanza = (v, K) => {
      const yl = 74 + v.t, yr = 74 - v.t;
      let h = K.t(170, 18, 'conclusión: más aire, rebota más', 's ta') + K.p([[150, 160], [190, 160], [170, 74]], 'fa') + K.l(70, yl, 270, yr, 'la gr');
      h += K.l(70, yl, 70, yl + 22, 'lm') + K.l(270, yr, 270, yr + 22, 'lm') + K.l(20, yl + 52, 120, yl + 52, 'gr') + K.l(220, yr + 52, 320, yr + 52, 'gr');
      h += K.f(v.a, K.r(22, yl + 24, 96, 26, 'fo', 6) + K.t(70, yl + 41, '90 contra 50', 's'));
      h += K.f(v.b, K.r(218, yr + 24, 104, 26, 'ff', 6) + K.t(270, yr + 41, 'otro: al revés', 's'));
      h += K.t(70, 180, 'a favor', 's to') + K.t(270, 180, 'en contra', 's tf');
      h += K.f(v.c, K.r(76, 188, 188, 26, 'fc', 6) + K.t(170, 205, 'comprado un lunes: no pesa', 's tm'));
      return h + K.f(v.q, K.t(170, 38, 'si es cierto, ¿creo más o menos?', 's tg'));
    };
    // El plan de una prueba con tres pisos.
    const plan = (v, K) => {
      const piso = R(v.f);
      let h = K.p([[14, 130], [14, 80], [70, 130]], 'fa') + VV.carro(28, 94, { w: 24, tono: 'fg' });
      h += K.r(14, 130, 100, 14, ['fc', 'fg', 'ff'][piso] || 'fc', 3) + K.t(64, 164, ['baldosa', 'madera', 'tapete'][piso] || '', 's');
      h += K.t(170, 18, v.q ? '¿el piso cambia lo que rueda?' : '', 'ta');
      [['cambio', 'el piso'], ['mido', 'los cm que rueda'], ['dejo igual', 'carro, rampa y altura'], ['repito', '4 veces en cada piso']].forEach(([a, b], i) => {
        const y = 32 + i * 42;
        h += K.r(130, y, 202, 36, 'fc d', 8) + K.f(v.k - i, K.r(130, y, 202, 36, i === 3 ? 'fo' : 'fc', 8) + K.t(231, y + 15, a, 's ta') + K.t(231, y + 31, b, 's'));
      });
      return h + K.f(v.x, K.t(64, 188, '¿salió raro?', 's tf'));
    };

    xpDetalla('icf-cn-indaga-1', {
      antes: [
        ['Desde cero: observar, preguntar, probar',
          xpMira('dibujo', 'Empecemos por lo más simple: **observar**, hacerse una **pregunta** y buscar la forma de probarla.', { dib: rebote, v: { a: 0, b: 0, q: 0, e: 0, r: 'observar: mirar con atención' }, alto: 210 }, [
            ['Observar es mirar con atención algo que pasa.', {}],
            ['Valeria suelta un balón blando: casi no rebota.', { a: 1, r: 'rebota poco' }],
            ['Después suelta uno bien inflado: sube mucho más.', { b: 1, r: 'rebota mucho' }],
            ['De ahí sale una pregunta: ¿el aire del balón cambia cuánto rebota?', { q: 1, r: 'una pregunta' }],
            ['Preparar una prueba para responderla se llama hacer un experimento.', { e: 1, r: 'una prueba' }],
            ['El aire sería la causa; el rebote, el efecto: lo que pasa por esa causa.', { r: 'causa: aire. efecto: rebote' }],
          ], 'Se observa, se pregunta y se prueba: un experimento averigua si una causa produce un efecto.'),
          xpHaz('hoja', 'Santiago estudia un balón en el parque. Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['observación', 'pregunta', 'experimento'], meta: [2, 1, 0], paras: [['Lo suelto sobre pasto y sobre cemento desde 1 m y mido'], ['¿El tipo de suelo cambia el rebote?'], ['Noté que en el pasto el balón salta poco']], pista: 'Una frase cuenta algo que se vio, otra duda y otra describe una prueba.' }, 'Primero se nota algo, luego se pregunta y después se arma la prueba.')],
      ],
      luego: {
        'Desde cero: qué es investigar': [['Desde cero: palabras de un informe',
          xpMira('dibujo', 'Lo que se investiga se cuenta en un **informe**. Vas a leer palabras nuevas: vamos una por una.', { dib: plantulas, v: { g: 0, m: 0, d: 0, u: '', t: '' }, alto: 216 }, [
            ['Un informe cuenta qué se preguntó, qué se hizo y qué salió.', {}],
            ['Germinar es que la semilla brote. La planta recién nacida es una plántula.', { g: 1 }],
            ['Estas tres plántulas de lenteja miden 4, 5 y 9 centímetros.', { m: 1 }],
            ['El promedio resume las tres. Primero se suman: 4 más 5 más 9 son 18.', { u: '4 + 5 + 9 = 18' }],
            ['Luego se reparte entre cuántas son: 18 entre 3 son 6 centímetros.', { t: '18 ÷ 3 = 6 cm: el promedio' }],
            ['La masa seca es lo que pesa la planta después de quitarle toda el agua.', { d: 1, u: 'masa seca: sin el agua', t: '' }],
            ['Una variedad es otra clase de la misma planta, como otra clase de lenteja.', { t: 'otra variedad: otra clase' }],
          ], 'El promedio resume varias medidas: se suman y se reparte la suma entre cuántas son.'),
          xpHaz('casillas', 'Tres plántulas miden **7, 8 y 12** cm.', { filas: [{ tex: 'suma de las tres', r: '27 cm' }, { tex: 'promedio', r: '9 cm' }], fichas: ['27 cm', '9 cm', '12 cm', '3 cm', '8 cm'], pista: 'Primero junta las tres medidas; después reparte esa suma entre el número de plántulas.' }, '$7 + 8 + 12 = 27$ y $27 \\div 3 = 9$ cm.')]],
        'Los nombres de las variables': [['Paso a paso: repartir los papeles',
          xpMira('dibujo', 'Repartamos los **tres papeles** en un experimento nuevo: un carrito que baja por una **rampa**, una tabla inclinada.', { dib: papeles, v: { h: 20, c: 0, d: 0, m: 0, g: 0, p: '' }, alto: 224 }, [
            ['Nicolás pregunta: ¿la altura de la rampa cambia lo lejos que rueda un carro?', {}],
            ['Primero: ¿qué cambia él a propósito? La altura: 10, 20 y 30 centímetros.', { c: 1, h: 30 }],
            ['Segundo: ¿qué mide después de soltarlo? La distancia que rueda.', { d: 150, m: 1 }],
            ['También puede contar otro resultado: los segundos que tarda en parar.', { p: 'también se mide: los segundos' }],
            ['Tercero: ¿qué deja igual? El mismo carrito y el mismo piso.', { g: 1 }],
            ['Truco: lo que se escoge antes, se cambia; lo que se lee después, se mide.', { h: 10, d: 50 }],
          ], 'Se cambia a propósito una cosa; lo que resulta se mide; lo demás se deja igual.'),
          xpHaz('hoja', '¿El largo de las alas de un avión de papel cambia lo lejos que vuela? Pon cada papel.', { modo: 'margen', rotulos: ['la cambia', 'la mide', 'la deja igual'], meta: [2, 1, 0], paras: [['La clase de papel de los aviones'], ['Los metros que vuela cada avión'], ['El largo de las alas']], pista: 'Mira qué se quiere probar, qué se averigua al lanzar y qué no debe estorbar.' }, 'Las alas se cambian, los metros se miden y el papel queda igual.')]],
        'Una hipótesis se puede tumbar': [['Paso a paso: las partes del informe',
          xpMira('dibujo', 'Un informe tiene **cuatro partes** que no se deben confundir. Probemos con clavos de hierro que se **oxidan**.', { dib: partes, v: { k: 0, c: 0, h: 0 }, alto: 206 }, [
            ['Oxidarse es cubrirse de esa capa café que le sale al hierro.', {}],
            ['La pregunta abre el trabajo: todavía no afirma nada.', { k: 1 }],
            ['La hipótesis es lo que se espera. Se escribe antes de probar.', { k: 2 }],
            ['El resultado es lo que se vio y se contó: un dato.', { c: 1, k: 3 }],
            ['La conclusión se piensa al final, mirando los resultados.', { k: 4 }],
            ['Pistas: pregunta con signos, hipótesis en futuro, resultado con números.', { h: 1 }],
          ], 'La pregunta abre, la hipótesis predice, el resultado es lo medido y la conclusión lo interpreta.'),
          xpHaz('hoja', 'Otro informe, de un carrito y una rampa. Pon al margen qué parte es cada oración.', { modo: 'margen', rotulos: ['resultado', 'conclusión', 'hipótesis', 'pregunta'], meta: [0, 3, 1, 2], paras: [['Desde 30 cm el carrito rodó 150 cm'], ['¿La altura cambia lo que rueda?'], ['En esta prueba, más alto fue más lejos'], ['Si subo la rampa, rodará más']], pista: 'Una trae signos de pregunta, otra una medida, otra habla en futuro y otra resume lo visto.' }, 'Medida: resultado. Signos: pregunta. Resumen: conclusión. Futuro: hipótesis.')],
        ['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es mostrar que es falsa con algo que **sí está escrito** en el informe.', { dib: desmentir, v: { k: 0, f: '', t: 0 }, alto: 204 }, [
            ['Vamos a revisar un informe sobre aguacates, oración por oración.', {}],
            ['Primera: se guardaron 8 aguacates verdes, 4 de ellos en bolsa de papel.', { k: 1 }],
            ['Segunda y tercera: la cocina era la misma y los de bolsa maduraron antes.', { k: 3 }],
            ['Alguien afirma que estaban en cocinas distintas. ¿Será cierto?', { f: '«estaban en cocinas distintas»' }],
            ['Busca su tema, la cocina. La segunda dice que era la misma: desmentida.', { t: 2 }],
            ['Otra: «ninguno maduró». La desmiente la tercera, que habla de madurar.', { f: '«ningún aguacate maduró»', t: 3 }],
          ], 'Toma la palabra clave de la afirmación, busca la oración que habla de eso y mira si dice lo contrario.'),
          xpHaz('hoja', 'Frase falsa: «La rampa se cambió en cada lanzamiento». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El carrito se lanzó tres veces desde cada altura'], ['Siempre se usó la misma tabla como rampa'], ['Desde más alto, el carrito rodó más'], ['La distancia se midió con una cinta']], pista: 'La palabra clave es la rampa: busca la oración que habla de ella.' }, 'Si siempre se usó la misma tabla, la rampa no cambió.')]],
        'Más difícil: el grupo de control': [['Paso a paso: lo dice o se deduce',
          xpMira('dibujo', 'Con un informe, una afirmación puede estar en **tres escalones**. **Deducir** es sacar algo que no está escrito, uniendo datos.', { dib: escalones, v: { t: 0, a: 0, b: 0, c: 0, n: '' }, alto: 200 }, [
            ['Usemos la tabla de un carrito: altura de la rampa y lo que rodó.', {}],
            ['Desde 10, 20 y 30 centímetros rodó 40, 80 y 120 centímetros.', { t: 1 }],
            ['Lo dice: «desde 20 rodó 80». Está en la tabla tal cual.', { a: 1 }],
            ['Se deduce: «a más altura, más lejos». Nadie lo escribió, pero se ve.', { b: 1 }],
            ['Ni lo dice ni se deduce: «un carro pesado llega más lejos». El peso no se cambió.', { c: 1 }],
            ['Tampoco se sabe qué pasa desde 3 metros: nadie probó tan alto.', { n: '¿y desde 3 metros?' }],
          ], 'Lo dice: está escrito. Se deduce: sale de juntar datos. Lo que no se probó, no se sabe.'),
          xpHaz('hoja', 'Clavos, día 2: había óxido en **5** clavos con sal y en **1** sin sal. Pon el escalón de cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no se sabe'], meta: [2, 0, 1], paras: [['En agua caliente se oxidarían igual'], ['Un clavo sin sal ya tenía óxido'], ['Con sal hubo más clavos oxidados']], pista: 'Mira si está escrito, si sale de comparar los dos números o si nadie lo probó.' }, 'El agua caliente no se probó; el clavo sin sal está escrito; «más con sal» sale de comparar.')],
        ['Paso a paso: pesar cada dato',
          xpMira('dibujo', 'Una conclusión se pone a prueba **pesando datos**, como en una balanza: unos la apoyan, otros la debilitan y otros no cuentan.', { dib: balanza, v: { t: 0, a: 0, b: 0, c: 0, q: 0 }, alto: 218 }, [
            ['La conclusión que vamos a pesar es: con más aire, el balón rebota más.', {}],
            ['Con más aire subió 90 cm y con menos, 50. Apoya: pesa a favor.', { a: 1, t: 16 }],
            ['Otro balón con más aire rebotó menos. Debilita: pesa en contra.', { b: 1, t: 4 }],
            ['El balón se compró un lunes. No habla del aire ni del rebote: no pesa.', { c: 1 }],
            ['Truco: imagina que el dato es cierto. ¿Crees más, menos o igual?', { q: 1 }],
          ], 'Apoya si te hace creer más, debilita si te hace creer menos y no pesa si no cambia nada.'),
          xpHaz('hoja', 'Conclusión: «la sal hace que el hierro se oxide antes». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El informe se escribió a lápiz'], ['En otros 20 clavos, los de sal fueron primero'], ['Con otro hierro, la sal no adelantó nada']], pista: 'Supón que cada dato es cierto y mira si la conclusión queda más firme o más débil.' }, 'El lápiz no importa; los 20 clavos apoyan; el otro hierro debilita.')],
        ['Paso a paso: diseñar y repetir',
          xpMira('dibujo', '**Diseñar** es decidir el plan **antes** de empezar. Armemos uno para saber si el **piso** cambia lo que rueda un carrito.', { dib: plan, v: { f: 0, k: 0, q: 0, x: 0 }, alto: 200 }, [
            ['La pregunta: ¿el piso cambia lo que rueda el carrito?', { q: 1 }],
            ['Cambio el piso, baldosa, madera o tapete, y mido los centímetros.', { k: 2, f: 1 }],
            ['Dejo igual el carrito, la rampa y la altura desde donde lo suelto.', { k: 3, f: 2 }],
            ['Una sola prueba puede salir rara: un empujón sin querer la daña.', { x: 1 }],
            ['Por eso en cada piso se prueba 4 veces y se saca el promedio.', { k: 4, x: 0 }],
            ['Si algo más cambiara entre pisos, no sabrías a qué se debe la diferencia.', { f: 0 }],
            ['Disolverse es deshacerse en el agua hasta no verse, como el azúcar en el tinto.', {}],
          ], 'El plan: una cosa que cambio, una que mido, las demás iguales y cada prueba repetida.'),
          xpHaz('casillas', '¿Un paracaídas de juguete más **grande** tarda más en caer? Arma el plan.', { filas: [{ tex: 'lo que cambio', r: 'el tamaño' }, { tex: 'lo que mido', r: 'el tiempo' }, { tex: 'lo que dejo igual', r: 'la altura' }], fichas: ['el tamaño', 'el tiempo', 'la altura', 'mi opinión', 'el gusto'], pista: 'Una cosa la escoges distinta, otra la lees en el reloj y otra no debe estorbar.' }, 'Cambia el tamaño, se mide el tiempo y todos caen desde la misma altura.')],
        ['Errores al armar experimentos',
          xpMira('dibujo', 'Antes del examen, mira **tres errores** que dañan un experimento. Búscalos paso por paso.', { dib: malBien([['cambiar piso y altura', 'cambiar solo el piso'], ['solo con bolsa', 'con bolsa y sin ella'], ['medir una sola vez', 'repetir y promediar']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: cambiar dos cosas a la vez, como el piso y también la altura.', { f1: 1 }],
            ['Así no se sabe cuál de las dos movió el resultado.', {}],
            ['Error 2: no tener con qué comparar, como guardar todo en bolsa.', { f2: 1 }],
            ['Error 3: medir una sola vez y creerle sin revisar.', { f3: 1 }],
            ['Para cazarlos, mira en cada paso en qué se diferencian los grupos.', {}],
          ], 'Entre los grupos solo puede ser distinto lo que se prueba; además hay que comparar y repetir.'),
          xpHaz('hoja', '¿La bolsa de papel madura antes el aguacate? Toca el paso que **daña** la prueba.', { modo: 'toca', meta: [2], paras: [['Compra 6 aguacates verdes el mismo día'], ['Mete 3 en bolsa de papel y deja 3 afuera'], ['Pone la bolsa junto a la estufa y los otros en la nevera'], ['Cada día anota cuáles están blandos']], pista: 'Busca el paso donde los dos grupos dejan de ser iguales en algo que no es la bolsa.' }, 'El lugar también cambiaría: no se sabría si fue la bolsa o el calor.')]],
      },
      practica: {
        'Cambiar una sola cosa': ['indaga-macetas-justas'],
        'Paso a paso: repartir los papeles': ['indaga-vasos-pastilla'],
        'Más difícil: el grupo de control': ['indaga-reparte-grupos'],
        'Paso a paso: lo dice o se deduce': ['indaga-zona-probada'],
        'Paso a paso: pesar cada dato': ['indaga-dato-debilita'],
        'Paso a paso: diseñar y repetir': ['completa-solucion'],
        'Errores al armar experimentos': ['caza-error'],
      },
      cierre: 'Pregunta e hipótesis antes de medir; cambia una sola cosa, compara, repite y concluye solo lo que los datos muestran.',
    });
  }

  // ============================================================================================= 2 · datos y conclusiones
  {
    // Tres baldes que se llenan con una llave.
    const baldes = (v, K) => {
      const llave = R(v.m);
      let h = K.t(170, 20, llave ? 'cambio cuánto abro la llave' : 'cambio el color del balde', 'ta');
      [[60, v.a, v.x, 'ff'], [170, v.b, v.y, 'fa'], [280, v.c, v.z, 'fo']].forEach(([x, t, et, cls], i) => {
        h += K.p([[x - 34, 64], [x + 34, 64], [x + 26, 130], [x - 26, 130]], llave ? 'fc' : cls) + K.r(x - 24, 96, 48, 32, 'fa', 3);
        if (llave) h += K.r(x - 3 - i * 2, 34, 6 + i * 4, 30, 'fa', 2);
        h += K.t(x, 150, et, 's') + K.t(x, 172, t, 'b ta');
      });
      return h + K.t(170, 200, v.r || '', 's to');
    };
    // Bloques: una base de 3 y sus múltiplos.
    const veces = (v, K) => {
      let h = K.t(170, 18, v.r || '', 'ta') + K.l(20, 162, 320, 162, 'lm');
      [3, 6, 9, 12].forEach((n, i) => {
        const x = 56 + i * 76;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(x - 20, 152 - j * 9, 40, 8, i ? 'fg' : 'fa', 2);
        h += K.f(v.n - i, g + K.t(x, 180, n, '') + (i ? K.t(x, 152 - n * 9 + 2, `× ${i + 1}`, 's tg') : ''));
      });
      return h;
    };
    // Reloj de arena y sus dos series de datos.
    const arena = (v, K) => {
      const arenas = ['fG', 'fF', 'fo'][R(v.c)] || 'fG';
      let h = K.p([[28, 34], [86, 34], [57, 90]], 'fc') + K.p([[57, 90], [86, 146], [28, 146]], 'fc') + K.p([[40, 56], [74, 56], [57, 88]], arenas) + K.p([[57, 118], [74, 144], [40, 144]], arenas);
      [[v.a, 12, 'serie 1: color de la arena', 'amarilla, roja y verde', '30, 30 y 30 s'], [v.b, 90, 'serie 2: gramos de arena', '50, 100 y 150 g', '15, 30 y 45 s']].forEach(([f, y, t, d, r]) => {
        h += K.r(108, y, 226, 66, 'fc d', 8) + K.f(f, K.r(108, y, 226, 66, 'fc', 8) + K.t(221, y + 18, t, 's ta') + K.t(221, y + 38, d, 's') + K.t(221, y + 57, r, 's tg'));
      });
      return h + K.t(170, 180, v.t || '', 's to') + K.t(170, 200, v.u || '', 's to');
    };
    // Tres columnas: antes de medir, al medir y después.
    const momentos = (v, K) => {
      let h = K.ar(14, 28, 326, 28, 'lm');
      [['antes de medir', v.a, ['la gruesa', 'tardará', 'más'], 'hipótesis', 'fg'], ['al medir', v.b, ['fina: 28 s', 'gruesa:', '41 s'], 'dato', 'fa'], ['después', v.c, ['el grosor', 'cambia el', 'tiempo'], 'conclusión', 'fo']].forEach(([t, f, l, n, cls], i) => {
        const x = 62 + i * 108;
        h += K.t(x, 18, t, 's tm') + K.r(x - 50, 42, 100, 78, 'fc d', 8);
        h += K.f(f, K.r(x - 50, 42, 100, 78, cls, 8) + l.map((s, j) => K.t(x, 63 + j * 21, s, 's')).join('') + K.t(x, 142, n, ''));
      });
      return h + K.f(v.p, K.t(170, 172, '«tardará», futuro: es hipótesis', 's tg'));
    };
    // La sombra de un palo a lo largo del día y los cinco pasos.
    const sombra = (v, K) => {
      let h = K.l(8, 146, 172, 146, 'lm') + K.c(v.x, 28 + Math.abs(v.x - 95) * 0.35, 13, 'fG') + K.r(92, 84, 6, 62, 'fa', 2);
      h += K.l(95, 149, 95 + v.l, 149, 'lg gr') + K.t(90, 172, v.t || '', 's tg');
      ['1. pregunta', '2. hipótesis', '3. diseño', '4. medir', '5. concluir'].forEach((s, i) => {
        const y = 10 + i * 34;
        h += K.r(190, y, 140, 28, 'fc d', 8) + K.f(v.k - i, K.r(190, y, 140, 28, R(v.k) === i + 1 ? 'fa' : 'fc', 8) + K.t(260, y + 19, s, 's'));
      });
      return h;
    };
    // «Nada influye» frente a tres relojes.
    const tumbar = (v, K) => {
      let h = K.r(8, 12, 164, 38, 'fc', 14) + K.t(90, 36, '«nada influye»', '') + K.f(v.o, K.l(20, 18, 160, 44, 'lf gr'));
      [[v.x, 'repite: «casi igual»', 'ff'], [v.y, 'un dato: «50 g, 15 s»', 'ff'], [v.z, 'la tumba: «sube»', 'fo']].forEach(([f, s, cls], i) => {
        const y = 64 + i * 36;
        h += K.f(f, K.r(8, y, 164, 30, cls, 8) + K.t(90, y + 20, s, 's'));
      });
      h += K.l(188, 150, 330, 150, 'lm');
      [['50 g', 15], ['100 g', 30], ['150 g', 45]].forEach(([g, s], i) => {
        const x = 210 + i * 50, alto = s * 2 * v.a;
        h += K.r(x - 16, 150 - alto, 32, alto, 'fg', 3) + K.t(x, 168, g, 's') + K.f(v.a, K.t(x, 142 - alto, `${s} s`, 's ta'));
      });
      return h;
    };
    // Dos pares de relojes: cuántas cosas cambian.
    const pares = (v, K) => {
      let h = '';
      [[6, 'par A', v.a, [['fina', 'gruesa', 1], ['100 g', '100 g', 0], ['chico', 'chico', 0]], '1 diferencia: sirve'], [174, 'par B', v.b, [['gruesa', 'fina', 1], ['100 g', '100 g', 0], ['grande', 'chico', 1]], '2 diferencias: no']].forEach(([x, t, f, filas, fin], i) => {
        h += K.r(x, 6, 160, 112, 'fc d', 10) + K.t(x + 80, 24, t, 'ta');
        ['arena', 'cantidad', 'hueco'].forEach((n, j) => {
          const y = 50 + j * 26, [a, b, d] = filas[j];
          h += K.f(f, (v.c > 0.5 && d ? K.r(x + 58, y - 16, 98, 23, i ? 'ff' : 'fo', 6) : '') + K.t(x + 6, y, n, 's tm', 'start') + K.t(x + 82, y, a, 's') + K.t(x + 130, y, b, 's'));
        });
        h += K.f(v.c, K.t(x + 80, 138, fin, i ? 's tf' : 's to'));
      });
      return h + K.t(170, 162, v.r || '', 's ta');
    };
    // Un tanque que se llena a ritmo parejo.
    const tanque = (v, K) => {
      const alto = v.l / 55 * 130;
      let h = K.r(20, 20, 80, 130, 'fc', 6) + K.r(22, 150 - alto, 76, alto, 'fa', 3) + K.t(60, 170, `${R(v.l)} L`, 'ta');
      h += K.f(v.o, K.l(14, 20, 106, 20, 'lf gr') + K.t(60, 14, 'cabe 55 L', 's tf'));
      ['0 min: 15 L', '1 min: 19 L', '2 min: 23 L', '3 min: 27 L'].forEach((s, i) => { h += K.f(v.k - i, K.t(150, 36 + i * 22, s, 's', 'start')); });
      return h + K.t(220, 134, v.r || '', 's ta') + K.t(220, 156, v.s || '', 's tg') + K.t(220, 178, v.u || '', 's to');
    };
    // Una máquina que llena botellas: tiempo proporcional.
    const botellas = (v, K) => {
      let h = '';
      [3, 6, 9, 15].forEach((n, i) => {
        const y = 14 + i * 30;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(16 + j * 13, y + 5, 9, 18, 'fa', 3) + K.r(18 + j * 13, y, 5, 6, 'fa', 1);
        h += K.f(v.k - i, g + K.t(326, y + 18, `${n * 2} s`, i === 3 ? 'tg' : 'ta', 'end') + (n < 15 ? K.t(240, y + 18, `${n} botellas`, 's tm') : K.t(240, y + 18, '15', 's tm')));
      });
      return h + K.t(170, 150, v.r || '', 's ta') + K.t(170, 174, v.q || '', 's to');
    };

    xpDetalla('icf-cn-indaga-2', {
      antes: [
        ['Desde cero: ¿influye o no influye?',
          xpMira('dibujo', 'Una **variable** es algo que puede **cambiar**: un color, un largo, un tiempo. Se dice que **influye** si al moverla cambia el resultado.', { dib: baldes, v: { m: 0, a: '', b: '', c: '', x: 'rojo', y: 'azul', z: 'verde', r: '' }, alto: 208 }, [
            ['Vamos a cronometrar cuánto tarda en llenarse un balde.', {}],
            ['Primero cambio solo el color. Tarda 40, 40 y 40 segundos.', { a: '40 s', b: '40 s', c: '40 s' }],
            ['El tiempo quedó igual: el color no influye en el llenado.', { r: 'el color no influye' }],
            ['Ahora abro más la llave cada vez: 40, 30 y 20 segundos.', { m: 1, x: 'poco', y: 'medio', z: 'mucho', b: '30 s', c: '20 s', r: '' }],
            ['El tiempo bajó cada vez: abrir la llave sí influye. El tiempo disminuye.', { r: 'abrir más: el tiempo disminuye' }],
            ['Si el resultado creciera cada vez, se diría que aumenta.', { r: 'si creciera: aumenta' }],
          ], 'Influye si el resultado cambia cuando mueves la variable; si queda igual, no influye.'),
          xpHaz('casillas', 'Cada lista es un resultado mientras una variable iba **subiendo**. ¿Qué le pasó?', { filas: [{ tex: '7, 7 y 7', r: 'no cambia' }, { tex: '12, 15 y 19', r: 'aumenta' }, { tex: '50, 41 y 33', r: 'disminuye' }], fichas: ['no cambia', 'aumenta', 'disminuye', 'se duplica'], pista: 'Lee cada lista de izquierda a derecha: ¿los números suben, bajan o siguen iguales?' }, 'Iguales: no cambia. Cada vez más: aumenta. Cada vez menos: disminuye.')],
      ],
      luego: {
        'Desde cero: qué es un dato': [['Desde cero: doble, triple y cuádruple',
          xpMira('dibujo', 'Para comparar dos datos también se pregunta **cuántas veces** creció uno. Hay palabras para eso.', { dib: veces, v: { n: 1, r: '¿cuántas veces creció?' }, alto: 190 }, [
            ['No basta decir que creció: a veces importa cuántas veces.', {}],
            ['Partimos de un dato base: una torre de 3 bloques.', { r: 'base: 3' }],
            ['Duplicar es multiplicar por 2: de 3 se pasa a 6.', { n: 2, r: 'duplicar: 3 × 2 = 6' }],
            ['Triplicar es multiplicar por 3: de 3 se pasa a 9.', { n: 3, r: 'triplicar: 3 × 3 = 9' }],
            ['Cuadruplicar es multiplicar por 4: de 3 se pasa a 12.', { n: 4, r: 'cuadruplicar: 3 × 4 = 12' }],
            ['Para saber las veces, divide el nuevo entre el viejo: 12 entre 3 son 4.', { r: '12 ÷ 3 = 4 veces' }],
          ], 'Duplicar: por 2. Triplicar: por 3. Cuadruplicar: por 4. Las veces = dato nuevo ÷ dato viejo.'),
          xpHaz('casillas', 'Compara el número nuevo con el viejo y pon qué le pasó.', { filas: [{ tex: 'de $6$ a $12$', r: 'se duplicó' }, { tex: 'de $5$ a $15$', r: 'se triplicó' }, { tex: 'de $2$ a $8$', r: 'se cuadruplicó' }], fichas: ['se duplicó', 'se triplicó', 'se cuadruplicó', 'sumó 6'], pista: 'Divide el segundo número entre el primero y mira cuántas veces salió.' }, '$12 \\div 6 = 2$, $15 \\div 5 = 3$ y $8 \\div 2 = 4$.')]],
        'Leer la tendencia': [['Paso a paso: leer dos series',
          xpMira('dibujo', 'Una **serie** es un grupo de pruebas donde se mueve **una sola variable**. Mira un **reloj de arena** casero.', { dib: arena, v: { a: 0, b: 0, c: 0, t: '', u: '' }, alto: 208 }, [
            ['La arena cae por un hueco y se cronometra cuánto tarda.', {}],
            ['Serie 1: se cambia el color. Tarda 30, 30 y 30 segundos.', { a: 1, c: 1 }],
            ['Conclusión 1: al cambiar el color, el tiempo no cambia.', { t: 'otro color: el tiempo no cambia', c: 2 }],
            ['Serie 2: se echan 50, 100 y 150 g. Tarda 15, 30 y 45 segundos.', { b: 1, c: 0 }],
            ['Conclusión 2: al echar más arena, el tiempo aumenta.', { u: 'más arena: el tiempo aumenta' }],
            ['De 50 a 150 g es el triple, y de 15 a 45 s también. Haz las dos cuentas.', { t: '150 ÷ 50 = 3', u: '45 ÷ 15 = 3' }],
          ], 'Lee cada serie por separado y, para decir cuántas veces creció algo, haz su propia división.'),
          xpHaz('casillas', 'En una olla, **200, 400 y 600** mL de agua tardan **4, 6 y 8** minutos en hervir.', { filas: [{ tex: 'agua: de 200 a 600', r: '× 3' }, { tex: 'tiempo: de 4 a 8', r: '× 2' }, { tex: 'con más agua, el tiempo', r: 'aumenta' }], fichas: ['× 3', '× 2', 'aumenta', '× 4', 'no cambia'], pista: 'Divide cada dato final entre el inicial: el agua por un lado y el tiempo por el otro.' }, '$600 \\div 200 = 3$ y $8 \\div 4 = 2$: el tiempo aumenta, pero no igual que el agua.')]],
        'Qué se puede concluir': [['Paso a paso: dato, hipótesis, conclusión',
          xpMira('dibujo', 'En un informe hay tres clases de oración. Se distinguen preguntando **cuándo** se pudo decir cada una.', { dib: momentos, v: { a: 0, b: 0, c: 0, p: 0 }, alto: 184 }, [
            ['Ahora se compara arena fina con arena gruesa en el mismo reloj.', {}],
            ['Antes de medir: «la gruesa tardará más». Es una hipótesis.', { a: 1 }],
            ['Al medir: «la fina tardó 28 s y la gruesa 41». Son datos.', { b: 1 }],
            ['Después: «el grosor del grano cambia el tiempo». Es una conclusión.', { c: 1 }],
            ['Palabras como «tardará» o «debería» delatan una hipótesis.', { p: 1 }],
            ['Un número leído en un aparato es dato; la idea que junta datos, conclusión.', {}],
          ], 'Antes de medir: hipótesis. Lo leído en el aparato: dato. La idea que junta los datos: conclusión.'),
          xpHaz('hoja', 'Se estudia la sombra de un palo. Pon qué clase de oración es cada una.', { modo: 'margen', rotulos: ['dato', 'hipótesis', 'conclusión'], meta: [1, 2, 0], paras: [['Al mediodía la sombra debería ser más corta'], ['En general, la hora cambia el largo de la sombra'], ['A las 12 la sombra midió 20 cm']], pista: 'Mira cuál se dijo antes de medir, cuál trae una medida y cuál resume todo.' }, '«Debería» es hipótesis; la idea general es conclusión; los 20 cm son un dato.')],
        ['Paso a paso: el orden del método',
          xpMira('dibujo', 'Una investigación sigue un **orden**, llamado **método**: cada paso necesita lo que dejó el anterior.', { dib: sombra, v: { k: 0, x: 45, l: 55, t: '' }, alto: 184 }, [
            ['El tema de hoy: la sombra que hace un palo clavado en el patio.', {}],
            ['Uno, la pregunta: ¿la hora cambia el largo de la sombra?', { k: 1 }],
            ['Dos, la hipótesis: al mediodía la sombra será más corta.', { k: 2, x: 95, l: 8 }],
            ['Tres, el diseño: el mismo palo, en el mismo sitio, a varias horas.', { k: 3 }],
            ['Cuatro, medir: se anota la sombra por la mañana, al mediodía y de tarde.', { k: 4, x: 45, l: 55, t: '9 a. m.' }],
            ['Cinco, concluir: se comparan las medidas y se responde la pregunta.', { k: 5, x: 145, l: -50, t: '3 p. m.' }],
          ], 'Preguntar, suponer, diseñar, medir y concluir: no se puede medir sin saber antes qué se cambia.'),
          xpHaz('hoja', 'Estudio: ¿el piso cambia el rebote de una pelota? Pon el **orden** de cada acción.', { modo: 'margen', rotulos: ['1.º', '2.º', '3.º', '4.º'], meta: [2, 0, 3, 1], paras: [['Soltar la pelota en cada piso y medir'], ['Preguntarse si el piso cambia el rebote'], ['Comparar las alturas y responder'], ['Decidir que siempre se suelta desde 1 m']], pista: 'Piensa qué necesitas tener antes de poder medir y antes de poder comparar.' }, 'Preguntar, diseñar la prueba, medir y comparar para responder.')],
        ['Paso a paso: responder «nada influye»',
          xpMira('dibujo', 'A veces alguien concluye que **nada influye**. Para mostrarle que se equivoca, hay que escoger bien la frase.', { dib: tumbar, v: { a: 0, x: 0, y: 0, z: 0, o: 0 }, alto: 178 }, [
            ['Mateo mira el reloj de arena y dice: «aquí nada influye».', {}],
            ['Miremos los datos: con 50, 100 y 150 g tardó 15, 30 y 45 s.', { a: 1 }],
            ['Repetir lo que dijo Mateo no sirve: eso no lo desmiente.', { x: 1 }],
            ['Un dato suelto, «con 50 g tardó 15 s», no compara nada: tampoco lo desmiente.', { y: 1 }],
            ['Lo tumba un cambio claro: «con más arena, siempre tardó más».', { z: 1 }],
            ['Basta una variable que cambie el resultado siempre hacia el mismo lado.', { o: 1 }],
          ], 'Para tumbar «nada influye», muestra una variable que cambie el resultado siempre en el mismo sentido.'),
          xpHaz('hoja', 'Juan dice: «el sol no cambia nada al secar ropa». Toca la frase que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['Juan está seguro de que el sol no cambia nada'], ['Toda la ropa se lavó con el mismo jabón'], ['Los cuatro días, la ropa al sol secó antes que a la sombra'], ['Toda la ropa tendida era de algodón']], pista: 'Busca la frase donde, al cambiar el sol, el resultado cambia.' }, 'Al sol siempre secó antes: el sol sí influye.')]],
        'Repetir y medir bien': [['Paso a paso: una prueba que aísla',
          xpMira('dibujo', '**Aislar** una variable es lograr que sea **la única** que cambia entre las pruebas que comparas.', { dib: pares, v: { a: 0, b: 0, c: 0, r: '' }, alto: 170 }, [
            ['Quiero probar solamente si el grosor de la arena cambia el tiempo.', {}],
            ['Par A: igual cantidad e igual hueco; una arena fina y otra gruesa.', { a: 1 }],
            ['Par B: arena gruesa por un hueco grande y fina por uno chico.', { b: 1 }],
            ['Cuenta las diferencias de cada par: en A hay una; en B hay dos.', { c: 1 }],
            ['En B, si cambia el tiempo, no se sabe si fue la arena o el hueco.', { r: 'B mezcla dos variables' }],
          ], 'Una prueba sirve para estudiar una variable solo si esa es la única distinta.'),
          xpHaz('hoja', 'Quieres probar solo la **hora** en el largo de una sombra. Toca las **dos** pruebas que sirven.', { modo: 'toca', meta: [0, 2], paras: [['Mismo palo y mismo patio, a las 8 y a las 11'], ['Palo largo a las 8 y palo corto a las 12'], ['Un palo en un solo sitio, a cuatro horas distintas'], ['A las 9 en el patio y a las 4 sobre un techo inclinado']], pista: 'En cada prueba cuenta qué cambia además de la hora.' }, 'Sirven las que dejan igual el palo y el sitio, y solo cambian la hora.')]],
        'Más difícil: ir juntos no es causar': [['Paso a paso: predecir a ritmo parejo',
          xpMira('dibujo', '**Predecir** es calcular un dato que aún no se mide. Sirve si el cambio es **constante**: lo mismo cada vez.', { dib: tanque, v: { l: 15, k: 0, o: 0, r: '', s: '', u: '' }, alto: 188 }, [
            ['Un tanque tenía 15 litros cuando abrieron la llave.', {}],
            ['En los minutos 0, 1, 2 y 3 tenía 15, 19, 23 y 27 litros.', { k: 4, l: 27 }],
            ['Restas: sube 4, 4 y 4. Es constante; si fuera irregular, sería variable.', { r: 'sube 4 L cada minuto' }],
            ['Minuto 6: al comienzo súmale 6 veces 4. Primero 6 por 4, que es 24.', { s: '6 × 4 = 24', r: '¿y en el minuto 6?' }],
            ['Después 15 más 24: en el minuto 6 habrá 39 litros.', { l: 39, s: '15 + 24 = 39 L' }],
            ['El ritmo tiene límite: con 55 litros se llena y no sube más.', { o: 1, l: 55, r: 'tope: 55 L', s: '' }],
            ['En la estufa pasa igual: junto al mar, el agua hierve cerca de 100 °C y no se calienta más.', { r: 'el agua hierve', s: 'cerca de 100 °C', u: 'y ahí se queda' }],
          ], 'Ritmo parejo: al dato inicial súmale minutos × cambio por minuto. Y mira hasta dónde puede seguir.'),
          xpHaz('casillas', 'Una vela mide **18 cm** al encenderla y pierde **2 cm** cada hora.', { filas: [{ tex: 'altura a las 4 horas', r: '10 cm' }, { tex: 'se acaba a las', r: '9 horas' }], fichas: ['10 cm', '9 horas', '8 cm', '26 cm', '18 horas'], pista: 'Calcula cuánto pierde en 4 horas y réstalo. Para el final, mira cuántas veces caben 2 en 18.' }, 'En 4 horas pierde $4 \\times 2 = 8$ cm y quedan $18 - 8 = 10$. Dura $18 \\div 2 = 9$ horas.')],
        ['Paso a paso: ¿es proporcional?',
          xpMira('dibujo', 'Ya viste la relación **directa**: si una cantidad se **duplica**, la otra también. A eso se le llama ser **proporcional**.', { dib: botellas, v: { k: 0, r: '', q: '' }, alto: 186 }, [
            ['Una máquina llena botellas. Medimos cuántos segundos tarda.', { r: 'botellas y segundos' }],
            ['Llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s.', { k: 3 }],
            ['Doble de botellas, doble de tiempo: siempre son 2 s por botella.', { r: 'siempre 2 s por botella' }],
            ['Para 15 botellas: 15 es 5 veces 3, así que son 5 veces 6 s: 30 s.', { k: 4, r: '15 = 5 × 3, y 5 × 6 = 30 s' }],
            ['No sumes de a ojo: de 9 a 15 hay 6 botellas más, que piden 12 s más.', { q: '18 + 12 = 30 s' }],
            ['El tanque no era así: a los 3 min tenía 27 L y a los 6, 39 L, no el doble.', { r: 'el tanque no es proporcional' }],
          ], 'Si es proporcional, halla cuántas veces creció una cantidad y multiplica la otra por lo mismo.'),
          xpHaz('casillas', 'Una llave da **5 L en 2 minutos**, de forma proporcional.', { filas: [{ tex: 'tiempo para 20 L', r: '8 min' }, { tex: 'litros en 6 min', r: '15 L' }], fichas: ['8 min', '15 L', '17 min', '9 L', '24 min'], pista: 'Mira cuántas veces creció el dato que te dan y haz crecer el otro igual.' }, '20 L son 4 veces 5: $4 \\times 2 = 8$ min. 6 min son 3 veces 2: $3 \\times 5 = 15$ L.')],
        ['Errores al sacar conclusiones',
          xpMira('dibujo', 'Antes del examen, **tres errores** que se repiten al calcular y al concluir.', { dib: malBien([['8 cuadernos: 12 000', '4 × 6 000 = 24 000'], ['el tanque no se llena', 'vale hasta llenarse'], ['siempre pasa así', 'pasó en lo medido']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', {}],
            ['Error 1: sumar 6 000 una sola vez más y decir 12 000, sin mirar cuántas veces creció.', { f1: 1 }],
            ['8 es 4 veces 2: se paga 4 veces 6 000, o sea 24 000.', {}],
            ['Error 2: alargar una tendencia sin límite, como un tanque sin fondo.', { f2: 1 }],
            ['Error 3: decir «siempre» cuando solo se midieron unos casos.', { f3: 1 }],
          ], 'Revisa cuántas veces creció, hasta dónde vale la tendencia y qué se midió de verdad.'),
          xpHaz('hoja', 'Una impresora sacó **10** hojas en 30 s y **30** hojas en 90 s. Toca las **dos** conclusiones bien hechas.', { modo: 'toca', meta: [0, 2], paras: [['Para 20 hojas gastaría unos 60 s'], ['Dentro de diez años seguirá igual de rápida'], ['En lo medido, gastó 3 s por hoja'], ['Es rápida porque es nueva']], pista: 'Descarta lo que habla del futuro lejano o de una causa que nadie probó.' }, 'Son 3 s por hoja y $20 \\times 3 = 60$ s; los años y la causa no se midieron.')]],
      },
      practica: {
        'Desde cero: ¿influye o no influye?': ['indaga-barras-dicen'],
        'Paso a paso: leer dos series': ['indaga-pendulo-doble'],
        'Paso a paso: una prueba que aísla': ['indaga-secado-aisla'],
        'Más difícil: ir juntos no es causar': ['indaga-calor-detras'],
        'Paso a paso: predecir a ritmo parejo': ['indaga-carro-cuerda'],
        'Paso a paso: ¿es proporcional?': ['completa-solucion'],
        'Errores al sacar conclusiones': ['caza-error'],
      },
      cierre: 'Lee cada serie, compara cuántas veces cambió, concluye solo lo medido y revisa hasta dónde vale la tendencia.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-materia.js
// Lecciones muy detalladas del mundo «icf-cn-materia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Materia y Mezclas», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color, segundo renglón?].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 34, alto = paso - 6, y0 = o.y || 8;
    let h = '';
    filas.forEach(([k, s, f, s2], i) => {
      const y = y0 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8);
      h += K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + (s2 ? K.t(170, y + alto / 2 - 3, s, 's') + K.t(170, y + alto / 2 + 12, s2, 's') : K.t(170, y + alto / 2 + 4, s, 's')));
    });
    return h;
  };
  // Un vaso: borde, líquido, puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0, fondo = 0, tono = 'fa') => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, tono, 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 24), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };

  // ================================================================================== 1 · estados y propiedades
  {
    // Balanza, cubito y termómetro.
    const tresMedidas = (v, K) => {
      let h = '';
      [[10, 'masa'], [120, 'volumen'], [230, 'temperatura']].forEach(([x, s]) => { h += K.r(x, 10, 100, 142, 'fc d', 10) + K.t(x + 50, 30, s, 'ta'); });
      h += K.f(v.m, K.r(36, 62, 48, 28, 'fg', 5) + K.r(22, 92, 76, 8, 'fz', 3) + K.r(34, 100, 52, 20, 'fa', 5) + K.t(60, 142, 'gramos: g', 's'));
      h += K.f(v.u, K.p([[150, 70], [180, 70], [180, 100], [150, 100]], 'fa') + K.p([[150, 70], [162, 58], [192, 58], [180, 70]], 'fa') + K.p([[180, 70], [192, 58], [192, 88], [180, 100]], 'fa') + K.t(170, 142, 'cm³', 's'));
      h += K.f(v.u - 1, K.t(170, 120, 'lado: 1 cm', 's tm'));
      h += K.f(v.t, K.r(273, 46, 14, 62, 'fc', 7) + K.r(276, 76, 8, 38, 'fF', 3) + K.c(280, 116, 11, 'fF') + K.t(280, 142, 'grados: °C', 's'));
      return h + K.f(v.r, K.t(170, 176, 'masa, espacio y qué tan caliente', 's tg'));
    };
    // Los tres estados y una olla que hierve.
    const estados = (v, K) => {
      let h = '';
      [[10, 'sólido'], [120, 'líquido'], [230, 'gas']].forEach(([x, s], i) => {
        h += K.r(x, 28, 100, 80, 'fn', 8) + K.t(x + 50, 18, s, 'ta');
        let d = '';
        if (i === 0) for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) d += K.c(x + 26 + a * 12, 72 + b * 12, 5.5, 'fA');
        if (i === 1) d += VV.particulas(x + 5, 66, 90, 40, 18, { r: 5.5, a: 8, t: 1.6, semilla: 4, tono: 'fA' });
        if (i === 2) d += VV.particulas(x + 5, 33, 90, 70, 8, { r: 5.5, a: 28, t: 0.7, semilla: 9, tono: 'fA' });
        h += K.f(v.k - i, d);
      });
      h += K.f(v.d, K.r(100, 120, 140, 78, 'fn', 8) + K.t(52, 156, 'olla que', 's') + K.t(52, 172, 'hierve', 's') + VV.particulas(108, 168, 124, 28, 14, { r: 5, a: 7, semilla: 2, tono: 'fA' }));
      return h + K.f(v.d - 1, VV.particulas(108, 124, 124, 36, 4, { r: 5, a: 18, t: 0.7, semilla: 8, tono: 'fG' }) + K.t(290, 156, 'líquido', 's ta') + K.t(290, 172, 'y gas', 's tg'));
    };
    // Dos columnas de cambios: físico y químico.
    const cambios = (v, K) => {
      let h = K.r(8, 8, 158, 42, 'fc d', 8) + K.r(174, 8, 158, 42, 'fc d', 8);
      h += K.f(v.a, K.r(8, 8, 158, 42, 'fa', 8) + K.t(87, 25, 'físico', 's') + K.t(87, 42, 'la misma sustancia', 's'));
      h += K.f(v.c, K.r(174, 8, 158, 42, 'ff', 8) + K.t(253, 25, 'químico', 's') + K.t(253, 42, 'sustancias nuevas', 's'));
      h += K.f(v.b, `<path class="xl la gr" d="M46 90 Q87 56 128 90"/>` + K.t(87, 110, 'estirar un caucho', 's') + K.t(87, 127, 'sigue siendo caucho', 's ta'));
      h += K.f(v.d, `<ellipse class="xf fc" cx="253" cy="76" rx="40" ry="17"/>` + K.c(253, 76, 10, 'fG') + K.t(253, 110, 'fritar un huevo', 's') + K.t(253, 127, 'ya son otras', 's tf'));
      return h + K.f(v.e, K.p([[46, 150], [78, 144], [70, 168]], 'fa') + K.p([[90, 146], [118, 158], [88, 170]], 'fa') + K.t(224, 155, 'vidrio roto: sigue', 's') + K.t(224, 171, 'siendo vidrio', 's'));
    };
    // Tres oraciones de un párrafo y el oficio de cada una.
    const porque = (v, K) => {
      let h = '';
      [['Al salir del río, Ana sintió frío.', '', 'b', 'dato'], ['El agua de su piel, al evaporarse,', 'toma energía de la piel.', 'c', 'causa'], ['Por eso un trapo húmedo refresca', 'una frente caliente.', 'd', 'otro caso']].forEach(([a, b, k, r], i) => {
        const y = 8 + i * 52;
        h += K.r(8, y, 254, 44, 'fc d', 8) + K.f(v.a, b ? K.t(135, y + 19, a, 's') + K.t(135, y + 35, b, 's') : K.t(135, y + 27, a, 's'));
        h += K.f(v[k], K.r(268, y + 8, 68, 28, k === 'c' ? 'fo' : 'fz', 8) + K.t(302, y + 27, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 184, '¿por qué? busca la causa', 's tg'));
    };
    // Tres datos y la palabra que sale de cada comparación.
    const ajustar = (v, K) => {
      let h = '';
      [8, 72, 136].forEach(y => { h += K.r(8, y, 324, 56, 'fc d', 10); });
      h += K.f(v.a, K.t(112, 30, 'sopa: 20 °C, luego 60 °C', 's') + K.t(112, 50, '4 minutos después', 's tm') + K.r(232, 20, 92, 32, 'ff', 8) + K.t(278, 40, 'subió', 's'));
      h += K.f(v.b, K.t(112, 94, 'miel, 10 cm³: 14 g', 's tg') + K.t(112, 114, 'agua, 10 cm³: 10 g', 's ta'));
      h += K.f(v.c, K.r(232, 84, 92, 32, 'fg', 8) + K.t(278, 104, 'más densa', 's'));
      h += K.f(v.d, K.t(112, 158, 'hielo al sol: 50 g', 's') + K.t(112, 178, 'luego quedan 20 g', 's tm') + K.r(232, 148, 92, 32, 'fa', 8) + K.t(278, 168, 'bajó', 's'));
      return h + K.f(v.e, K.t(170, 212, 'cada palabra sale de comparar', 's to'));
    };
    // Dos jeringas tapadas: aire y agua.
    const jeringas = (v, K) => {
      const jeringa = (x, baja, gas) => {
        const top = 66 + baja;
        let s = K.r(x - 30, 46, 60, 104, 'fn', 6) + K.r(x - 27, top + 8, 54, 139 - top, gas ? 'fc' : 'fa', 3) + K.r(x - 27, top, 54, 8, 'fz', 2) + K.r(x - 4, top - 28, 8, 28, 'fz', 2) + K.r(x - 20, top - 36, 40, 8, 'fz', 3) + K.r(x - 10, 150, 20, 8, 'fF', 3);
        if (gas) s += VV.particulas(x - 24, top + 10, 48, 135 - top, 8, { r: 4, a: 8, semilla: 5, tono: 'fA' });
        else for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) s += K.c(x - 20 + i * 10, top + 15 + j * 10, 4.5, 'fA');
        return s;
      };
      let h = K.f(v.a, K.t(170, 18, '¿se aprietan igual?', 's tg'));
      h += K.f(v.b, jeringa(90, 44 * v.c, true) + jeringa(250, 3 * v.d, false) + K.t(90, 176, 'aire', '') + K.t(250, 176, 'agua', ''));
      h += K.f(v.c, K.t(90, 195, 'baja bastante', 's tg')) + K.f(v.d, K.t(250, 195, 'casi no baja', 's tf'));
      return h + K.f(v.e, K.t(170, 216, 'la frase queda desmentida', 's to'));
    };
    // 45 g repartidos en 50 cubitos.
    const vela = (v, K) => {
      let h = K.f(v.a, K.t(170, 20, 'vela: 45 g en 50 cm³', 'tg'));
      for (let k = 0; k < 50; k++) {
        const x = 51 + (k % 10) * 24, y = 32 + Math.floor(k / 10) * 18;
        h += K.r(x, y, 22, 16, 'fc', 3) + K.r(x, y + 16 - 14.4 * v.b, 22, 14.4 * v.b, 'fg', 2);
      }
      h += K.f(v.c, K.t(170, 140, 'en cada cm³: 0.9 g', 's tg'));
      h += K.f(v.d, K.r(40, 150, 260, 54, 'fn', 8) + K.r(43, 168, 254, 33, 'fa', 5) + K.t(236, 190, 'agua: 1 g/cm³', 's'));
      return h + K.f(v.e, K.r(70, 160, 56, 18, 'fg', 6) + K.t(170, 222, '0.9 es menor que 1: flota', 's to'));
    };

    xpDetalla('icf-cn-materia-1', {
      antes: [
        ['Desde cero: masa, volumen y temperatura',
          xpMira('dibujo', 'Antes de empezar, tres palabras que se usan para medir las cosas: **masa**, **volumen** y **temperatura**.', { dib: tresMedidas, v: { m: 0, u: 0, t: 0, r: 0 }, alto: 188 }, [
            ['A una misma cosa se le pueden hacer tres preguntas muy distintas.', {}],
            ['Masa: cuánta cosa hay en un objeto. Se mide con una balanza, en gramos, g.', { m: 1 }],
            ['Volumen: cuánto espacio ocupa. Se puede medir en centímetros cúbicos, cm³.', { u: 1 }],
            ['Un centímetro cúbico es el espacio de un cubito de 1 cm de lado.', { u: 2 }],
            ['Temperatura: qué tan caliente está algo. Se mide en grados Celsius, °C.', { t: 1 }],
            ['Una no reemplaza a otra: algo grande y frío puede tener poca masa.', { r: 1 }],
          ], 'Masa en gramos, volumen en cm³ y temperatura en °C: tres medidas distintas.'),
          xpHaz('hoja', 'Pon al margen qué se está midiendo en cada frase.', { modo: 'margen', rotulos: ['volumen', 'masa', 'temperatura'], meta: [1, 2, 0], paras: [['Una panela marca 450 g en la balanza'], ['Un jarabe está a 18 °C'], ['Una caja ocupa 300 cm³']], pista: 'Mira la unidad que acompaña a cada número.' }, 'Gramos: masa. Grados: temperatura. Centímetros cúbicos: volumen.')],
      ],
      luego: {
        'Partículas': [
          ['Paso a paso: cada estado y sus partículas',
            xpMira('dibujo', 'Una misma materia puede estar **sólida**, **líquida** o **gaseosa**: son sus **estados**. Míralos despacio.', { dib: estados, v: { k: 0, d: 0 }, alto: 206 }, [
              ['Los círculos son partículas: así se dibujan, porque son demasiado pequeñas para verlas.', {}],
              ['Sólido: están juntas y cada una vibra en su puesto. Conserva su forma.', { k: 1 }],
              ['Líquido: siguen juntas, pero resbalan. Toma la forma del vaso.', { k: 2 }],
              ['Gas: están lejos y libres. Se riega por todo el recipiente.', { k: 3 }],
              ['A veces hay dos estados a la vez. En una olla que hierve hay líquido.', { d: 1 }],
              ['Y también gas: unas resbalan juntas y otras ya vuelan separadas.', { d: 2 }],
            ], 'Sólido: vibran en su puesto. Líquido: resbalan. Gas: libres. En un cambio pueden convivir dos.'),
            xpHaz('hoja', 'Pon al margen el estado de cada cosa.', { modo: 'margen', rotulos: ['gas', 'líquido', 'sólido'], meta: [2, 0, 1], paras: [['Un anillo guardado en un cajón'], ['El aire encerrado en un balón'], ['La leche quieta en una jarra']], pista: 'Pregunta cuál conserva su forma, cuál toma la del recipiente y cuál lo llena todo.' }, 'El anillo es sólido, el aire es gas y la leche es líquida.')],
          ['Paso a paso: cambio físico o químico',
            xpMira('dibujo', 'Las cosas cambian de dos maneras: con un cambio **físico** o con un cambio **químico**.', { dib: cambios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 182 }, [
              ['Una sustancia es una clase de materia, como el agua, la sal o el cobre.', {}],
              ['Cambio físico: cambia la forma o el estado, pero la sustancia sigue siendo la misma.', { a: 1 }],
              ['Estiras un caucho: cambia de forma y sigue siendo caucho. Es físico.', { b: 1 }],
              ['Cambio químico: aparecen sustancias nuevas, distintas de las del comienzo.', { c: 1 }],
              ['Al fritar un huevo, sus sustancias se transforman en otras. Es químico.', { d: 1 }],
              ['No basta que se vea distinto: un vidrio roto sigue siendo vidrio.', { e: 1 }],
            ], 'Pregunta decisiva: al final, ¿es la misma sustancia? Sí: físico. No, hay otras: químico.'),
            xpHaz('hoja', 'Toca los **dos** cambios **químicos**.', { modo: 'toca', meta: [1, 3], paras: [['Una olla de aluminio se abolla'], ['La leche olvidada fuera de la nevera se agria'], ['Se moldea una figura de plastilina'], ['La masa de un pan se hornea y se dora']], pista: 'En cada caso pregunta si al final hay una sustancia distinta o solo otra forma.' }, 'La leche agria y el pan dorado tienen sustancias nuevas; abollar y moldear solo cambian la forma.')],
        ],
        'El tramo plano': [['Paso a paso: la oración que dice por qué',
          xpMira('dibujo', 'Un **párrafo** es un bloque de texto y cada **oración** termina en punto. No todas hacen lo mismo.', { dib: porque, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 194 }, [
            ['A veces piden la oración que explica por qué pasa algo.', {}],
            ['Mira este párrafo corto, de tres oraciones, sobre una tarde en el río.', { a: 1 }],
            ['La primera cuenta lo que pasó. Es un dato: no dice la causa.', { b: 1 }],
            ['La segunda dice la causa: para evaporarse, o sea pasar a gas, toma energía.', { c: 1 }],
            ['La tercera lleva la idea a otro caso. Tampoco es la explicación.', { d: 1 }],
            ['Pregunta «¿por qué?» y quédate con la oración que responde.', { e: 1 }],
          ], 'La oración que explica da la causa; las otras cuentan un dato o aplican la idea.'),
          xpHaz('hoja', 'Toca la oración que explica **por qué** se infló el globo.', { modo: 'toca', meta: [1], paras: [['Una botella con un globo en la boca se metió en agua caliente'], ['El aire caliente se mueve más, ocupa más espacio y empuja el globo'], ['El globo era rojo y quedó inflado un rato']], pista: 'Descarta lo que solo cuenta qué se hizo o cómo se veía.' }, 'La causa es el aire caliente, que necesita más espacio.')]],
        'Densidad': [['Paso a paso: ajustar una frase a los datos',
          xpMira('dibujo', 'Una frase sobre un experimento solo puede decir lo que sus **datos** muestran. Vamos a completar tres.', { dib: ajustar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Primero se leen los datos; después se escoge la palabra que encaja.', {}],
            ['Una sopa marca 20 °C y luego 60: la temperatura subió.', { a: 1 }],
            ['Para comparar densidades, toma el mismo volumen: 10 cm³ de cada líquido.', { b: 1 }],
            ['La miel tiene 14 g y el agua 10: la miel es más densa.', { c: 1 }],
            ['Un hielo al sol pasa de 50 g a 20 g: la cantidad de hielo bajó.', { d: 1 }],
            ['Subió, más densa, bajó: cada palabra salió de comparar dos datos.', { e: 1 }],
          ], 'Compara dos datos y elige la palabra: subió, bajó o no cambió; más, igual o menos.'),
          xpHaz('hoja', 'En 10 cm³: alcohol 8 g y agua 10 g. Un agua pasó de 15 a 40 °C. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [1, 2], paras: [['El alcohol es más denso que el agua'], ['La temperatura del agua subió 25 grados'], ['En igual volumen, el alcohol tiene menos masa'], ['El agua llegó a hervir junto al mar']], pista: 'Resta las temperaturas y compara los gramos de los dos líquidos.' }, '$40 - 15 = 25$, y 8 g son menos que 10 g en el mismo volumen.')]],
        'Más difícil: evaporar no es hervir': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar con un hecho que una frase es falsa. Probemos con dos **jeringas**.', { dib: jeringas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Vamos a poner a prueba una frase y buscar un hecho que choque con ella.', {}],
              ['Frase: «el aire y el agua se aprietan igual». La palabra clave es apretar.', { a: 1 }],
              ['Dos jeringas tapadas, con aire y con agua. Se empuja el émbolo, la parte móvil.', { b: 1 }],
              ['Con aire, el émbolo baja: entre las partículas del gas queda mucho espacio.', { c: 1 }],
              ['Con agua casi no se mueve: sus partículas ya están muy juntas.', { d: 1 }],
              ['El hecho «el agua casi no se deja apretar» tumba la frase.', { e: 1 }],
            ], 'Para desmentir: toma la palabra clave y busca un hecho sobre eso que diga lo contrario.'),
            xpHaz('hoja', 'Frase falsa: «un sólido toma la forma del vaso». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El jugo se puede pasar de un vaso a otro'], ['Una piedra conserva su forma al meterla en un vaso'], ['Hay vasos de vidrio y de plástico']], pista: 'Busca el hecho que no puede ser cierto al mismo tiempo que la frase.' }, 'La piedra es un sólido y no tomó la forma del vaso.')],
          ['Paso a paso: calcular una densidad',
            xpMira('dibujo', 'La **densidad** es la masa que le toca a cada cm³. Se calcula **dividiendo**: masa entre volumen.', { dib: vela, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 230 }, [
              ['Su unidad es g/cm³, que se lee gramos por cada centímetro cúbico.', {}],
              ['Una vela tiene 45 g de masa y ocupa 50 cm³.', { a: 1 }],
              ['Dividir es repartir en partes iguales: 45 gramos entre 50 cubitos.', { b: 1 }],
              ['A cada cubito le tocan 0.9 gramos: su densidad es 0.9 g/cm³.', { c: 1 }, '$45 \\div 50 = 0.9$'],
              ['El agua tiene 1 g/cm³: contra ese número se compara.', { d: 1 }],
              ['0.9 es menor que 1, así que flota. Lo que pasa de 1 se hunde.', { e: 1 }],
            ], 'Densidad: masa entre volumen. Menor que la del agua, flota; mayor, se hunde.'),
            xpHaz('dibujo', 'Un bloque ocupa **40 cm³**. Pon la **masa** que le da una densidad de **2 g/cm³**.', { dib: (v, K) => K.r(110, 24, 120, 74, 'fa', 8) + K.t(170, 56, '40 cm³', 'b') + K.t(170, 84, `${R(v.m)} g`, 'b tg') + K.r(90, 102, 160, 8, 'fz', 3) + K.t(170, 134, 'densidad que se busca: 2 g/cm³', 's tm'), v: { m: 10 }, metas: { m: 80 }, alto: 200,
              manijas: [{ k: 'm', min: 10, max: 150, paso: 10, et: 'masa (g)' }], pista: 'Cada uno de los 40 cubitos debe recibir los mismos gramos que pide la densidad.' }, '$80 \\div 40 = 2$ g/cm³, más que el agua: ese bloque se hunde.')],
          ['Errores sobre la materia',
            xpMira('dibujo', 'Antes del final, mira **cuatro errores** muy comunes sobre la materia y sus cambios.', { dib: (v, K) => malBien([['la partícula crece', 'cambia la separación'], ['el vapor desaparece', 'pasa al aire'], ['más espacio, más masa', 'son cosas distintas'], ['tapado gana materia', 'nada entra ni sale']])(v, K) + K.f(v.w, K.t(170, 196, 'el agua, al congelarse, ocupa más', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, w: 0 }, alto: 208 }, [
              ['Error 1: creer que al calentar cada partícula crece. Cambia la separación.', { f1: 1 }],
              ['Error 2: creer que lo evaporado desaparece. Pasó al aire como gas.', { f2: 1 }],
              ['Error 3: creer que ocupar más es tener más masa. Una almohada esponjada pesa igual.', { f3: 1 }],
              ['Error 4: creer que un frasco tapado gana materia al calentarlo. Nada entra ni sale.', { f4: 1 }],
              ['Un dato especial: el agua, al congelarse, ocupa un poco más de espacio.', { w: 1 }],
            ], 'Masa y volumen son distintos: sin que nada entre ni salga, la masa se queda igual.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una bolsa cerrada con 200 g de mantequilla sigue en 200 g al derretirse'], ['Al calentar un clavo, cada partícula se agranda'], ['Cuando un trapo se seca, su agua sigue existiendo, repartida en el aire'], ['Calentar un frasco tapado le agrega materia']], pista: 'Revisa si algo entra o sale, y qué les pasa de verdad a las partículas.' }, 'Cerrada, la masa no cambia; lo evaporado sigue existiendo en el aire.')],
        ],
      },
      practica: {
        'Paso a paso: cada estado y sus partículas': ['materia-frascos-estado'],
        'Paso a paso: cambio físico o químico': ['materia-vela-balanza'],
        'El tramo plano': ['materia-curva-calor'],
        'Densidad': ['materia-flota-capas'],
        'Más difícil: evaporar no es hervir': ['materia-olla-altura'],
        'Paso a paso: calcular una densidad': ['completa-solucion'],
        'Errores sobre la materia': ['caza-error'],
      },
      cierre: 'El estado depende del movimiento; en lo físico la sustancia sigue; al cambiar de estado hay tramo plano; densidad: masa entre volumen.',
    });
  }

  // ====================================================================================== 2 · mezclas y separación
  {
    // Un vinagre y un bronce parejos, y dos mezclas con partes.
    const parejas = (v, K) => {
      let h = '';
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 92, 'fc d', 10) + K.f(f, K.r(x, y, 158, 92, 'fc', 10) + dib + K.t(x + 79, y + 82, rot, 's'));
      h += caja(8, 8, v.a, 'vinagre: homogénea', vaso(K, 54, 16, 66, 50, 0.75));
      h += caja(174, 8, v.b, 'bronce: homogénea', K.r(224, 20, 58, 44, 'fg', 6));
      let ar = vaso(K, 54, 112, 66, 52, 0.75, 0, 0);
      [[68, 138], [84, 150], [100, 134], [74, 154], [104, 152]].forEach(([x, y]) => { ar += K.c(x, y, 5, 'fo'); });
      h += caja(8, 106, v.c, 'caldo con arvejas', ar);
      let gr = '';
      for (let i = 0; i < 12; i++) gr += i % 2 ? K.c(210 + (i % 6) * 17, 128 + Math.floor(i / 6) * 24, 7, 'fz') : K.r(204 + (i % 6) * 17, 122 + Math.floor(i / 6) * 24, 12, 12, 'fg', 4);
      h += caja(174, 106, v.d, 'café y maíz en grano', gr);
      return h + K.f(v.e, K.t(170, 216, 'pareja no quiere decir pura', 's tg'));
    };
    // Cada método con la diferencia que usa.
    const metodoProp = (v, K) => {
      let h = K.t(68, 18, 'mezcla', 's tm') + K.t(172, 18, 'diferencia', 's tm') + K.t(274, 18, 'método', 's tm');
      [['a', 'hierro en harina', 'lo atrae', 'imán'], ['b', 'semillas en jugo', 'tamaño', 'filtro o colador'], ['c', 'vinagre y aceite', 'densidad', 'decantación'], ['d', 'agua y metanol', 'hervor', 'destilación']].forEach(([k, caso, dif, met], i) => {
        const y = 26 + i * 40;
        h += K.r(8, y, 120, 32, 'fc d', 8) + K.r(134, y, 76, 32, 'fc d', 8) + K.r(216, y, 116, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 120, 32, 'fc', 8) + K.t(68, y + 20, caso, 's') + K.r(134, y, 76, 32, 'fg', 8) + K.t(172, y + 20, dif, 's') + K.r(216, y, 116, 32, 'fo', 8) + K.t(274, y + 20, met, 's'));
      });
      return h + K.f(v.e, K.t(170, 204, 'metanol: 65 °C · agua: 100 °C', 's ta'));
    };
    // Un relato con palabras guía.
    const relato = (v, K) => {
      let h = '';
      [['a', 'Primero', 'se cuela: salen las piedras'], ['b', 'Después', 'reposa: el barro baja'], ['c', 'Luego', 'el agua clara pasa a otro balde'], ['d', 'Al final', 'esa agua se hierve']].forEach(([k, g, s], i) => {
        const y = 10 + i * 42;
        h += K.r(8, y, 78, 34, 'fc d', 8) + K.r(92, y, 240, 34, 'fc d', 8) + K.f(v[k], K.r(8, y, 78, 34, 'fg', 8) + K.t(47, y + 22, g, 's') + K.r(92, y, 240, 34, 'fa', 8) + K.t(212, y + 22, s, 's'));
        if (i) h += K.f(v[k], K.ar(47, y - 8, 47, y, 'lg'));
      });
      return h + K.f(v.e, K.t(170, 196, 'cada paso necesita el anterior', 's to'));
    };
    // Tres escalones.
    const escalones = (v, K) => {
      let h = K.r(8, 8, 324, 46, 'fc d', 10) + K.f(v.a, K.t(170, 27, 'había 100 g de mezcla', 's') + K.t(170, 45, 'el imán sacó 30 g de hierro', 's'));
      [['b', 'lo dice', '«salieron 30 g de hierro»', 'fo'], ['c', 'se deduce', '«quedaron 70 g»', 'fg'], ['d', 'ni dice ni deja ver', '«el hierro era nuevo»', 'ff']].forEach(([k, r, s, f], i) => {
        const y = 64 + i * 46;
        h += K.r(8, y, 132, 38, 'fc d', 8) + K.r(146, y, 186, 38, 'fc d', 8) + K.f(v[k], K.r(8, y, 132, 38, f, 8) + K.r(146, y, 186, 38, 'fc', 8) + K.t(239, y + 24, s, 's')) + K.t(74, y + 24, r, 's');
      });
      return h + K.f(v.e, K.t(170, 216, 'deducir no es imaginar', 's to'));
    };
    // Balanza de una idea con tres datos.
    const balanzaAceite = (v, K) => {
      const g = v.d * 4 - v.c * 10;   // el contraejemplo pesa más que un caso a favor
      let h = K.f(v.b, K.r(30, 8, 280, 30, 'fg', 8) + K.t(170, 28, '«el aceite siempre queda debajo»', 's'));
      h += K.l(80, 82 + g, 260, 82 - g, 'gr') + K.p([[156, 122], [184, 122], [170, 84]], 'fz');
      h += K.f(v.a, K.t(80, 60 + g, 'apoya', 's to') + K.t(260, 60 - g, 'debilita', 's tf'));
      h += K.f(v.c, K.r(180, 130, 152, 40, 'ff', 8) + K.t(256, 147, 'el aceite de cocina', 's') + K.t(256, 163, 'quedó arriba', 's'));
      h += K.f(v.d, K.r(8, 130, 152, 40, 'fo', 8) + K.t(84, 147, 'el aceite de clavo', 's') + K.t(84, 163, 'quedó debajo', 's'));
      return h + K.f(v.e, K.r(70, 180, 200, 30, 'fc', 8) + K.t(170, 200, '«era amarillo»: no pesa', 's tm'));
    };
    // 15 g de azúcar en 285 g de agua.
    const parte = (v, K) => {
      let h = K.f(v.a, K.r(20, 40, 15, 40, 'fg', 3) + K.r(35, 40, 285, 40, 'fa', 3) + K.t(20, 30, 'azúcar: 15 g', 's tg', 'start') + K.t(220, 30, 'agua: 285 g', 's ta'));
      h += K.f(v.b, K.cota(20, 98, 320, 98, 'en total: 300 g', 'to'));
      h += K.f(v.c, K.t(170, 146, '15 ÷ 300 = 0.05', 'b tg'));
      h += K.f(v.d, K.t(170, 176, '0.05 × 100 = 5 %', 'b to'));
      return h + K.f(v.e, K.t(170, 204, '5 g en cada 100 g de mezcla', 's tm'));
    };

    xpDetalla('icf-cn-materia-2', {
      antes: [
        ['Desde cero: las propiedades son pistas',
          xpMira('dibujo', 'Para separar cosas revueltas hay que conocer sus **propiedades**: lo que se puede observar o medir de cada una.', { dib: renglones([['a', 'color y olor: se notan sin aparatos', 'fc'], ['b', 'imán: atrae el hierro, no la madera', 'fz'], ['c', 'densidad: decide qué queda encima', 'fg'], ['d', 'ebullición: a qué temperatura hierve', 'ff'], ['e', 'disolverse: repartirse sin verse', 'fa']], { paso: 38 }), v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Una propiedad es una seña que ayuda a distinguir una sustancia de otra.', { a: 1 }],
            ['Otra seña: un imán atrae el hierro, pero no atrae la madera.', { b: 1 }],
            ['Densidad es la masa de cada cm³: lo menos denso tiende a quedar arriba.', { c: 1 }],
            ['Temperatura de ebullición: a la que hierve. El agua, a 100 °C junto al mar.', { d: 1 }],
            ['Disolverse es repartirse en un líquido hasta no ver granos, como la sal.', { e: 1 }],
          ], 'Cada sustancia tiene sus señas: color, imán, densidad, hervor y si se disuelve.'),
          xpHaz('hoja', 'Pon al margen lo que le pasa a cada cosa.', { modo: 'margen', rotulos: ['se disuelve', 'lo atrae el imán', 'flota en agua'], meta: [1, 2, 0], paras: [['Una puntilla de hierro'], ['Un corcho'], ['Una cucharada de azúcar revuelta en agua']], pista: 'Imagina cada cosa cerca de un imán y dentro de un vaso de agua.' }, 'La puntilla es atraída, el corcho flota y el azúcar se disuelve.')],
      ],
      luego: {
        'Mezcla o compuesto': [['Paso a paso: pareja o con partes',
          xpMira('dibujo', 'Una mezcla es **homogénea** si se ve igual en todas partes, y **heterogénea** si se distinguen sus partes.', { dib: parejas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Una sola pregunta decide: mirando de cerca, ¿todo se ve igual?', {}],
            ['Vinagre: agua y ácido acético. Se ve igual en todas partes: homogénea.', { a: 1 }],
            ['Bronce: cobre y estaño fundidos juntos. También se ve parejo: homogénea.', { b: 1 }],
            ['Un caldo con arvejas deja ver las arvejas aparte: heterogénea.', { c: 1 }],
            ['Granos de café y de maíz revueltos se distinguen uno por uno: heterogénea.', { d: 1 }],
            ['Homogénea no quiere decir pura: puede llevar varias sustancias.', { e: 1 }],
          ], 'Si todo se ve igual, homogénea; si se distinguen partes, heterogénea.'),
          xpHaz('hoja', 'Toca las **dos** mezclas **heterogéneas**.', { modo: 'toca', meta: [1, 3], paras: [['Alcohol antiséptico: alcohol y agua'], ['Una mazamorra con granos de maíz'], ['Agua de panela colada, con todo disuelto'], ['Una caja con tornillos y tuercas']], pista: 'Pregunta en cuáles podrías señalar una parte distinta de otra.' }, 'En la mazamorra y en la caja se ven las partes; las otras dos se ven parejas.')]],
        'Busca la diferencia': [['Paso a paso: cada método y su propiedad',
          xpMira('dibujo', 'Cada método usa **una diferencia** entre las sustancias. Primero la encuentras y después eliges el método.', { dib: metodoProp, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['La pregunta es siempre: ¿en qué se diferencia una cosa de la otra?', {}],
            ['Limaduras de hierro en harina: al hierro lo atrae el imán.', { a: 1 }],
            ['Semillas en un jugo: son grandes y no se disuelven. Se filtran o cuelan.', { b: 1 }],
            ['Vinagre y aceite no se mezclan: quedan en capas según su densidad. Se decantan.', { c: 1 }],
            ['Agua y metanol hierven a temperaturas distintas: se destilan.', { d: 1 }],
            ['Al destilar, el primer vapor trae sobre todo lo que hierve antes: metanol.', { e: 1 }],
          ], 'Imán: atracción. Filtro: tamaño. Decantación: densidad. Destilación: temperatura de ebullición.'),
          xpHaz('hoja', 'Pon al margen la **diferencia** que usarías para separar cada mezcla.', { modo: 'margen', rotulos: ['densidad', 'atracción del imán', 'tamaño de los trozos'], meta: [2, 1, 0], paras: [['Cáscaras sueltas en una aromática'], ['Grapas de acero regadas entre granos de arroz'], ['Petróleo que flota sobre el agua de un tanque']], pista: 'Imagina cómo sacarías una cosa sin la otra.' }, 'Las cáscaras se cuelan por tamaño, las grapas salen con imán y el petróleo flota.')]],
        'Más difícil: separar en varios pasos': [
          ['Paso a paso: seguir el orden de un relato',
            xpMira('dibujo', 'Un relato de laboratorio marca el orden con **palabras guía**: primero, después, luego y al final.', { dib: relato, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Hay un balde con agua, piedras y barro, y se limpia por pasos.', {}],
              ['«Primero» abre la historia: se cuela y salen las piedras.', { a: 1 }],
              ['«Después»: se deja quieto el balde y el barro baja al fondo.', { b: 1 }],
              ['«Luego»: con cuidado se pasa el agua clara a otro balde.', { c: 1 }],
              ['«Al final»: esa agua se hierve para matar microbios.', { d: 1 }],
              ['Revisa la lógica: no se pasa el agua clara antes de que repose.', { e: 1 }],
            ], 'Busca las palabras guía y comprueba que cada paso se pueda hacer solo después del anterior.'),
            xpHaz('hoja', 'Pon al margen el orden para preparar un café colado.', { modo: 'margen', rotulos: ['primero', 'segundo', 'tercero'], meta: [2, 0, 1], paras: [['Se bota el residuo que quedó en el filtro'], ['Se muele el grano tostado'], ['Se pasa agua caliente por el café molido']], pista: 'Pregunta qué se necesita tener antes de hacer cada cosa.' }, 'Moler, pasar el agua y, de último, botar el residuo.')],
          ['Paso a paso: lo dice o se deduce',
            xpMira('dibujo', 'Hay tres escalones: lo que un texto **dice**, lo que **se deduce** de él, y lo que **ni dice ni deja deducir**.', { dib: escalones, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
              ['Texto: había 100 g de mezcla y el imán sacó 30 g de hierro.', { a: 1 }],
              ['«Salieron 30 g de hierro» está escrito en el texto: lo dice.', { b: 1 }],
              ['«Quedaron 70 g» no está escrito, pero sale de restar 30 a 100.', { c: 1 }, '$100 - 30 = 70$'],
              ['De la edad del hierro no hay nada: ni está escrito ni se puede calcular.', { d: 1 }],
              ['Se deduce solo lo que los datos obligan a pensar. Imaginar no cuenta.', { e: 1 }],
            ], 'Dice: está escrito. Deduce: sale de unir datos. Ni lo uno ni lo otro: no hay de dónde.'),
            xpHaz('hoja', 'Texto: «En 10 cm³, un aceite tiene 9 g y el agua, 10 g». Pon cada frase en su escalón.', { modo: 'margen', rotulos: ['se deduce', 'lo dice', 'ni lo uno ni lo otro'], meta: [1, 0, 2], paras: [['En 10 cm³, el agua tiene 10 g'], ['El aceite es menos denso que el agua'], ['El aceite era de girasol']], pista: 'Mira cuál se puede señalar en el texto y cuál sale de comparar.' }, 'La primera está escrita, la segunda sale de comparar 9 con 10 y la tercera no aparece.')],
          ['Paso a paso: apoya, debilita o no pesa',
            xpMira('dibujo', 'Un dato **apoya** una afirmación si la hace más creíble, la **debilita** si va en contra, o **no pesa**.', { dib: balanzaAceite, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
              ['Imagina una balanza: cada dato inclina un lado o ninguno.', { a: 1 }],
              ['Afirmación a prueba: «el aceite siempre queda debajo del agua».', { b: 1 }],
              ['«El aceite de cocina quedó arriba»: va en contra, la debilita.', { c: 1 }],
              ['«El aceite de clavo quedó debajo»: es un caso a favor, la apoya algo.', { d: 1 }],
              ['Un caso a favor no la prueba entera: ya hubo otro en contra.', {}],
              ['«El aceite era amarillo»: no dice dónde quedó. No pesa.', { e: 1 }],
            ], 'Supón que el dato es cierto y pregunta: ¿la afirmación gana, pierde o queda igual?'),
            xpHaz('hoja', 'Afirmación: «todos los metales se pegan al imán». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El trozo de hierro medía 5 cm'], ['Diez puntillas de hierro se pegaron'], ['Un alambre de cobre no se pegó']], pista: 'Pregunta si cada dato habla de pegarse o no pegarse.' }, 'El largo no pesa; las puntillas la apoyan y el cobre la debilita.')],
          ['Paso a paso: qué parte del total',
            xpMira('dibujo', 'Un **porcentaje**, %, dice cuántos gramos de cada **100 gramos de mezcla** son de una sustancia.', { dib: parte, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Se calcula en tres pasos: total, división y multiplicar por cien.', {}],
              ['Se disuelven 15 g de azúcar en 285 g de agua.', { a: 1 }],
              ['Paso 1, el total: 15 más 285 son 300 gramos.', { b: 1 }, '$15 + 285 = 300$'],
              ['Paso 2: la parte entre el total. 15 entre 300 es 0.05.', { c: 1 }, '$15 \\div 300 = 0.05$'],
              ['Paso 3: por cien. 0.05 por 100 son 5: hay un 5 % de azúcar.', { d: 1 }, '$0.05 \\times 100 = 5$'],
              ['Compruébalo: 5 g por cada 100, tres veces, son los 15 g.', { e: 1 }],
            ], 'Porcentaje: la parte dividida entre el total de la mezcla, por cien.'),
            xpHaz('dibujo', 'Prepara **60 g** de mezcla con **30 %** de sal. Pon cuántos gramos de **sal** lleva.', { dib: (v, K) => K.r(30, 50, 280, 44, 'fa', 3) + K.r(30, 50, v.s * 280 / 60, 44, 'fg', 3) + K.t(30, 38, `sal: ${R(v.s)} g`, 'tg', 'start') + K.t(310, 38, `agua: ${60 - R(v.s)} g`, 'ta', 'end') + K.cota(30, 112, 310, 112, 'mezcla: 60 g', 'tm'), v: { s: 30 }, metas: { s: 18 }, alto: 210,
              manijas: [{ k: 's', min: 0, max: 60, paso: 3, et: 'sal (g)' }], pista: 'Busca primero cuánto es el 10 % de la mezcla y repítelo las veces que haga falta.' }, '$18 \\div 60 = 0.3$, o sea 30 %: lleva 18 g de sal y 42 g de agua.')],
          ['Errores al separar mezclas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes con las mezclas y su separación.', { dib: malBien([['parejo es puro', 'puede ser mezcla'], ['todo metal se pega', 'no todos'], ['dividir entre el agua', 'entre el total'], ['evaporar da agua', 'enfriar el vapor']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo que se ve parejo es una sola sustancia.', { f1: 1 }],
              ['Error 2: creer que cualquier metal se pega. El aluminio y el cobre no.', { f2: 1 }],
              ['Error 3: sacar el porcentaje dividiendo entre el agua y no entre el total.', { f3: 1 }],
              ['Error 4: evaporar a olla abierta y esperar guardar el agua.', { f4: 1 }],
              ['El vapor se va al aire: solo se recupera si se enfría y se recoge.', {}],
            ], 'Revisa qué hay dentro, qué atrae el imán, cuál es el total y adónde va el vapor.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un imán no sirve para sacar alambres de cobre de la arena'], ['Toda mezcla homogénea es una sustancia pura'], ['Con 9 g de sal y 51 g de agua, la sal es el 15 %'], ['Hervir a olla abierta sirve para guardar el agua']], pista: 'Piensa qué atrae el imán y, en la cuenta, suma primero las dos masas.' }, '$9 \\div 60 = 0.15$, que es 15 %, y el cobre no es atraído.')],
        ],
      },
      practica: {
        'Paso a paso: pareja o con partes': ['materia-lupa-mezcla'],
        'Busca la diferencia': ['materia-embudo-llave'],
        'Paso a paso: cada método y su propiedad': ['materia-destila-vapor'],
        'El orden y la masa': ['materia-filtro-pasa'],
        'Más difícil: separar en varios pasos': ['materia-cadena-separa'],
        'Paso a paso: qué parte del total': ['completa-solucion'],
        'Errores al separar mezclas': ['caza-error'],
      },
      cierre: 'Busca la diferencia entre las sustancias, elige el método, cuida el orden y calcula la parte sobre el total.',
    });
  }

  // ============================================================================================== 3 · solubilidad
  {
    // Los tres datos de un vaso.
    const datos = (v, K) => {
      let h = vaso(K, 118, 42, 104, 100, 0.68, 0, 0);
      h += K.f(v.a, K.r(8, 20, 92, 46, 'fg', 8) + K.t(54, 39, 'polvo', 's') + K.t(54, 57, '4 g', 's') + K.ar(100, 46, 130, 64, 'lg'));
      h += K.f(v.b, K.r(120, 150, 100, 28, 'fa', 8) + K.t(170, 169, 'agua: 100 g', 's'));
      h += K.f(v.c, K.r(284, 30, 14, 92, 'fc', 7) + K.r(287, 74, 8, 52, 'fF', 3) + K.c(291, 128, 11, 'fF') + K.t(291, 160, '20 °C', 's tf'));
      h += K.f(v.d, K.t(58, 100, 'máximo:', 's tg') + K.t(58, 118, 'lo más', 's tg') + K.t(58, 136, 'que cabe', 's tg'));
      return h + K.f(v.e, K.t(170, 200, 'comparar justo: mismos datos', 's to'));
    };
    // Comienzos de párrafo y preguntas.
    const comienzos = (v, K) => {
      let h = K.t(105, 18, 'comienzo de cada párrafo', 's tm') + K.t(284, 18, 'pregunta', 's tm');
      ['«El bicarbonato se usa…»', '«Para fabricarlo se parte…»', '«Hace un siglo se vendía…»'].forEach((s, i) => {
        const y = 28 + i * 46;
        h += K.r(8, y, 196, 36, 'fc d', 8) + K.f(v.a, K.r(8, y, 196, 36, 'fa', 8) + K.t(106, y + 23, s, 's'));
      });
      h += K.f(v.b, K.r(236, 74, 96, 36, 'fg', 8) + K.t(284, 97, '¿se hace?', 's') + K.ar(232, 92, 208, 92, 'lg gr'));
      h += K.f(v.c, K.r(236, 120, 96, 36, 'fo', 8) + K.t(284, 143, '¿antes?', 's') + K.ar(232, 138, 208, 138, 'lo gr'));
      h += K.f(v.d, K.t(170, 176, '«fabricarlo» responde «¿se hace?»', 's tg'));
      return h + K.f(v.e, K.t(170, 198, 'después se lee el párrafo entero', 's to'));
    };
    // Un vaso que pasa por varios nombres (polvo A: caben 60 g).
    const nombres = (v, K) => {
      const s = R(v.s);
      const [echado, disuelto, fondo, rot] = [['', 0, 0, ''], ['25 g', 5, 0, 'insaturada'], ['60 g', 12, 0, 'saturada'], ['70 g', 12, 2, 'saturada con sobrante'], ['70 g', 14, 0, 'ya fría, sigue todo disuelto'], ['70 g', 12, 2, 'estaba sobresaturada']][s];
      let h = K.r(50, 8, 240, 28, 'fc', 8) + K.t(170, 27, 'polvo A a 20 °C: caben 60 g', 's');
      h += vaso(K, 112, 50, 116, 104, 0.8, disuelto, fondo);
      if (s) h += K.t(54, 94, 'echados', 's tm') + K.t(54, 116, echado, 'b tg') + K.t(170, 176, rot, 'ta');
      if (s === 3) h += K.t(286, 100, 'abajo', 's tm') + K.t(286, 120, '10 g', 'tg');
      if (s === 5) h += K.p([[286, 52], [296, 66], [286, 80], [276, 66]], 'fG') + K.t(286, 100, 'un cristal', 's tg') + K.t(286, 116, 'y cae', 's tg') + K.t(286, 132, 'el exceso', 's tg');
      return h + K.f(v.s - 3, K.t(170, 200, 'antes se calentó y se dejó enfriar', 's tm'));
    };
    // Dos pruebas con datos: ¿cambió el tiempo o lo que sobra?
    const pruebas = (v, K) => {
      let h = K.t(120, 18, 'polvo A en el vaso', 's tm') + K.t(236, 18, 'tarda', 's tm') + K.t(302, 18, 'sobran', 's tm');
      [['a', 'en grumos', '90 s', '5 g', 'fc'], ['b', 'molido fino', '20 s', '5 g', 'fc'], ['d', 'con el doble de agua', '90 s', '0 g', 'fc']].forEach(([k, s, t, q, f], i) => {
        const y = 28 + i * 40 + (i === 2 ? 36 : 0);
        h += K.r(8, y, 196, 32, 'fc d', 8) + K.r(210, y, 56, 32, 'fc d', 8) + K.r(272, y, 60, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 196, 32, f, 8) + K.t(106, y + 20, s, 's') + K.r(210, y, 56, 32, f, 8) + K.t(238, y + 20, t, 's') + K.r(272, y, 60, 32, f, 8) + K.t(302, y + 20, q, 's'));
      });
      h += K.f(v.c, K.t(170, 122, 'cambió el tiempo: más rápido', 's ta'));
      return h + K.f(v.e, K.t(170, 188, 'cambió lo que sobra: cabe más', 's tg'));
    };
    // Una frase, su palabra clave y la prueba.
    const grasa = renglones([['a', 'frase: «el agua sola quita la grasa»', 'fg'], ['b', 'texto: «la grasa casi no se', 'fa', 'disuelve en el agua»'], ['c', 'no pueden ser ciertas las dos', 'fo'], ['d', '«la sal se disuelve»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']], { paso: 40 });
    // Tabla de un gas y un polvo.
    const series = (v, K) => {
      let h = '';
      [['10 °C', 118], ['40 °C', 192], ['70 °C', 266]].forEach(([s, x]) => { h += K.t(x, 20, s, 's tm'); });
      h += K.t(44, 52, 'polvo Y', 's tg') + K.t(44, 100, 'gas G', 's ta');
      [[118, '20 g', '12 mg'], [192, '40 g', '8 mg'], [266, '80 g', '5 mg']].forEach(([x, a, b]) => {
        h += K.r(x - 33, 32, 66, 32, 'fc d', 6) + K.r(x - 33, 80, 66, 32, 'fc d', 6);
        h += K.f(v.a, K.r(x - 33, 32, 66, 32, 'fg', 6) + K.t(x, 53, a, '')) + K.f(v.c, K.r(x - 33, 80, 66, 32, 'fa', 6) + K.t(x, 101, b, ''));
      });
      h += K.f(v.b, K.t(170, 134, 'Y: 80 es cuatro veces 20', 's tg'));
      h += K.f(v.c, K.t(170, 152, 'G: de 12 a 5, baja', 's ta'));
      h += K.f(v.d, K.r(20, 164, 300, 28, 'ff', 8) + K.t(170, 183, '30 g de Y a 40 °C: caben 40, sobra 0', 's'));
      return h + K.f(v.e, K.t(170, 214, 'mira qué sustancia y qué temperatura', 's to'));
    };
    // El máximo crece con el agua.
    const triple = (v, K) => {
      let h = K.f(v.a, vaso(K, 34, 34, 56, 50, 0.8, 6, 0) + K.t(62, 102, '100 g de agua', 's') + K.t(62, 118, 'caben 60 g', 's tg'));
      h += K.f(v.b, [0, 1, 2].map(i => vaso(K, 134 + i * 64, 34, 56, 50, 0.8, 5, 0)).join('') + K.t(226, 102, '300 g de agua', 's') + K.t(226, 118, 'caben 3 × 60 = 180 g', 's tg'));
      h += K.f(v.c, K.r(30, 130, 280, 28, 'ff', 8) + K.t(170, 149, 'echas 130 g: aún caben 180 − 130 = 50', 's'));
      h += K.f(v.d, K.t(170, 180, 'aún cabe más: está insaturada', 's to'));
      return h + K.f(v.e, K.t(170, 202, 'siempre a la misma temperatura', 's tm'));
    };

    xpDetalla('icf-cn-materia-3', {
      antes: [
        ['Desde cero: pesar, medir y calentar',
          xpMira('dibujo', 'Antes de hablar de **disolver**, tres datos que se anotan en un vaso: cuánto polvo, cuánta agua y qué temperatura.', { dib: datos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 210 }, [
            ['Todo pasa en un vaso, y de ese vaso se toman medidas.', {}],
            ['El polvo se mide en gramos, g. Una cucharadita de azúcar tiene unos 4 g.', { a: 1 }],
            ['El agua también. 100 g de agua llenan cerca de medio vaso corriente.', { b: 1 }],
            ['La temperatura se mide en grados Celsius, que se escriben °C.', { c: 1 }],
            ['Máximo quiere decir lo más que se puede: el tope de lo que cabe.', { d: 1 }],
            ['Para comparar dos sustancias, usa la misma agua y la misma temperatura.', { e: 1 }],
          ], 'Gramos de polvo, gramos de agua y grados: con esos tres datos se compara.'),
          xpHaz('hoja', 'Vas a comparar cuánta sal y cuánta azúcar caben revueltas en agua. Toca las **dos** cosas que deben ser **iguales** en ambos vasos.', { modo: 'toca', meta: [0, 2], paras: [['La cantidad de agua'], ['La sustancia que se echa'], ['La temperatura del agua'], ['El color de la cuchara']], pista: 'Debe cambiar solo lo que quieres comparar; iguala lo demás que sí influye.' }, 'Misma agua y misma temperatura; la sustancia es justo lo que cambia.')],
      ],
      luego: {
        'Desde cero: qué es disolver': [['Paso a paso: a qué párrafo ir',
          xpMira('dibujo', 'Un texto largo se divide en **párrafos**, y casi siempre las **primeras palabras** de cada uno anuncian su tema.', { dib: comienzos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['A veces solo se pide dónde buscar, sin responder todavía.', {}],
            ['Antes de leerlo todo, mira cómo empieza cada párrafo.', { a: 1 }],
            ['Pregunta «¿cómo se hace?»: busca el comienzo que habla de fabricar.', { b: 1 }],
            ['Pregunta «¿cómo era antes?»: va al comienzo que habla del pasado.', { c: 1 }],
            ['La palabra no tiene que ser idéntica: basta que hable de lo mismo.', { d: 1 }],
            ['Ya elegido el párrafo, léelo entero para hallar la respuesta.', { e: 1 }],
          ], 'Saca la palabra clave de la pregunta y búscala en los comienzos de los párrafos.'),
          xpHaz('hoja', 'Pon a cada comienzo de párrafo la pregunta que ayuda a responder.', { modo: 'margen', rotulos: ['¿quién lo usa?', '¿dónde se consigue?', '¿qué riesgos tiene?'], meta: [2, 0, 1], paras: [['«Cuidado: en gran cantidad puede hacer daño…»'], ['«Panaderos y enfermeras lo emplean a diario…»'], ['«Se vende en tiendas y droguerías…»']], pista: 'Fíjate en de qué habla cada comienzo: de personas, de lugares o de peligros.' }, 'Cuidado es riesgo; panaderos son quienes lo usan; en tiendas se consigue.')]],
        'Hasta cuánto cabe': [['Paso a paso: el nombre de cada vaso',
          xpMira('dibujo', 'Según cuánto tenga disuelto frente a su **máximo**, una **disolución** (o solución) recibe un nombre. Sigue este vaso.', { dib: nombres, v: { s: 0 }, alto: 212 }, [
            ['En 100 g de agua a 20 °C caben, como máximo, 60 g del polvo A.', {}],
            ['Con 25 g disueltos todavía cabe más: está insaturada.', { s: 1 }],
            ['Con 60 g justos ya no cabe más y no sobra: está saturada.', { s: 2 }],
            ['Si echas 70 g, quedan 10 en el fondo: saturada con sobrante.', { s: 3 }],
            ['Caliente se disuelven los 70; al enfriar sin moverla, a veces siguen disueltos.', { s: 4 }],
            ['Ahí tenía de más: sobresaturada. Un cristal hace caer el exceso.', { s: 5 }],
          ], 'Insaturada: cabe más. Saturada: llegó al máximo. Sobresaturada: tiene disuelto más que el máximo.'),
          xpHaz('dibujo', 'En 100 g de agua caben **45 g**. Pon cuánto **echar** para que quede saturada con **8 g** en el fondo.', { dib: (v, K) => vaso(K, 112, 20, 116, 108, 0.8, Math.min(v.e, 45) / 4, 0) + (v.e > 45 ? K.p([[130, 125], [170, 125 - (v.e - 45) * 0.9], [210, 125]], 'fG') : '') + K.t(54, 70, 'echados', 's tm') + K.t(54, 94, `${R(v.e)} g`, 'b tg') + K.t(284, 70, 'caben', 's tm') + K.t(284, 94, '45 g', 'b'), v: { e: 20 }, metas: { e: 53 }, alto: 210,
            manijas: [{ k: 'e', min: 0, max: 75, paso: 1, et: 'polvo que echas (g)' }], pista: 'Primero llena hasta el tope y después añade lo que quieres ver sobrar.' }, '$45 + 8 = 53$ g: se disuelven 45 y 8 quedan abajo.')]],
        'Más rápido o más': [['Paso a paso: rapidez o capacidad',
          xpMira('dibujo', 'Dos efectos distintos: disolver **más rápido** o lograr que **quepa más**. Se descubren comparando dos pruebas.', { dib: pruebas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Para saber qué logra un cambio, mide el tiempo y lo que sobra.', {}],
            ['Vaso 1: polvo en grumos. Tarda 90 s y quedan 5 g sin disolver.', { a: 1 }],
            ['Vaso 2: igual, pero molido fino. Tarda 20 s y quedan los mismos 5 g.', { b: 1 }],
            ['Solo cambió el tiempo: moler logró que fuera más rápido, no que cupiera más.', { c: 1 }],
            ['Vaso 3: en grumos, con el doble de agua. Ya no sobra nada.', { d: 1 }],
            ['Cambió lo que queda sin disolver: con más agua cabe más.', { e: 1 }],
          ], 'Si solo cambia el tiempo que tarda, es rapidez; si cambia lo que alcanza a disolverse, cabe más.'),
          xpHaz('hoja', 'Antes de cada cambio sobraban 8 g y tardaba 60 s. Toca los **dos** cambios que logran que **quepa más**.', { modo: 'toca', meta: [1, 3], paras: [['Cambio P: tarda 10 s y sobran 8 g'], ['Cambio Q: tarda 60 s y no sobra nada'], ['Cambio R: tarda 45 s y sobran 8 g'], ['Cambio S: tarda 70 s y sobran 2 g']], pista: 'No te guíes por el reloj: mira cuánto queda sin disolver.' }, 'Con Q y con S sobra menos: se disolvió más. P y R solo cambian el tiempo.')]],
        'Gases y semejantes': [['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es hallar una oración que no permite que sea cierta. Se busca por su **palabra clave**.', { dib: grasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Frase para revisar: «el agua sola quita la grasa».', { a: 1 }],
            ['La palabra clave es grasa. En un texto aparece esta oración.', { b: 1 }],
            ['Las dos no pueden ser ciertas a la vez: la frase queda desmentida.', { c: 1 }],
            ['Una oración sobre la sal habla de otra cosa: no sirve de prueba.', { d: 1 }],
            ['La prueba debe tocar el mismo asunto y decir lo contrario.', { e: 1 }],
          ], 'Busca la oración que habla de lo mismo que la frase falsa y la contradice.'),
          xpHaz('hoja', 'Frase falsa: «el alcohol y el agua no se mezclan». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [0], paras: [['El alcohol antiséptico trae alcohol y agua bien repartidos'], ['El alcohol se evapora pronto sobre la piel'], ['El agua hierve a 100 °C junto al mar']], pista: 'Pregunta cuál de los hechos choca de frente con la frase.' }, 'Si vienen bien repartidos en un mismo frasco, sí se mezclan.')]],
        'Más difícil: leer la curva y enfriar': [
          ['Paso a paso: comparar dos series',
            xpMira('dibujo', 'Una **serie** es la misma medida repetida en varias condiciones. Aquí: cuánto cabe en 100 g de agua.', { dib: series, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Hay un polvo Y y un gas G, medidos a tres temperaturas.', {}],
              ['Del polvo Y caben 20 g a 10 °C, 40 a 40 y 80 a 70.', { a: 1 }],
              ['Compara el primero con el último: 80 es cuatro veces 20.', { b: 1 }, '$80 \\div 20 = 4$'],
              ['Del gas G caben 12, 8 y 5 mg, milésimas de gramo: al calentar, baja.', { c: 1 }],
              ['Si a 40 °C echas 30 g de Y, caben 40: se disuelve todo.', { d: 1 }],
              ['Antes de afirmar, mira de qué sustancia y de qué temperatura se habla.', { e: 1 }],
            ], 'Compara extremos para ver cómo cambia, y compara lo que echas con el máximo de esa temperatura.'),
            xpHaz('casillas', 'Del polvo C caben **50 g** a 10 °C y **90 g** a 40 °C, en 100 g de agua.', { filas: [{ tex: 'de 10 a 40 °C, sube', r: '40 g' }, { tex: 'echas 100 g a 40 °C, sobran', r: '10 g' }], fichas: ['40 g', '10 g', '50 g', '90 g', '140 g'], pista: 'Resta los dos máximos; para lo que sobra, usa el máximo de esa temperatura.' }, '$90 - 50 = 40$ g y $100 - 90 = 10$ g.')],
          ['Paso a paso: cambia la cantidad de agua',
            xpMira('dibujo', 'El máximo que cabe crece con el **agua**: con el doble de agua, el doble; con el triple, el triple.', { dib: triple, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Las tablas hablan de 100 g de agua, pero puedes tener otra cantidad.', {}],
              ['En 100 g de agua caben 60 g de un polvo.', { a: 1 }],
              ['Con 300 g de agua, tres veces más, caben tres veces 60: 180 g.', { b: 1 }, '$3 \\times 60 = 180$'],
              ['Si echas 130 g, se disuelven todos y todavía caben 50.', { c: 1 }, '$180 - 130 = 50$'],
              ['Como aún cabe más, esa disolución está insaturada.', { d: 1 }],
              ['Todo vale a la misma temperatura: si cambia, cambia el máximo.', { e: 1 }],
            ], 'Ajusta el máximo a la cantidad de agua y después compáralo con lo que echaste.'),
            xpHaz('dibujo', 'En **100 g** de agua caben **80 g** de un polvo. Pon cuánto cabe en **25 g** de agua.', { dib: (v, K) => vaso(K, 40, 14, 90, 80, 0.8, 16, 0) + K.t(85, 114, '100 g de agua', 's') + K.t(85, 132, 'caben 80 g', 's tg') + vaso(K, 232, 52, 56, 42, 0.8, v.c / 8, 0) + K.t(260, 114, '25 g de agua', 's') + K.t(260, 132, `¿${R(v.c)} g?`, 's tg'), v: { c: 80 }, metas: { c: 20 }, alto: 210,
              manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'lo que cabe en 25 g (g)' }], pista: 'Mira qué parte de 100 es 25 y toma esa misma parte del polvo.' }, '25 g es la cuarta parte del agua: cabe la cuarta parte de 80, que son 20 g.')],
          ['Errores sobre disoluciones',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre lo que se disuelve.', { dib: malBien([['lo disuelto se va', 'sigue ahí y pesa'], ['agitar sube el tope', 'solo apura'], ['igual con poca agua', 'cabe menos'], ['saturar exige sobra', 'puede no sobrar']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo disuelto desaparece. Sigue ahí y suma masa.', { f1: 1 }],
              ['Error 2: creer que agitar mucho hace caber más. Solo apura.', { f2: 1 }],
              ['Error 3: usar el mismo máximo aunque haya menos agua.', { f3: 1 }],
              ['Error 4: pensar que saturada exige algo en el fondo.', { f4: 1 }],
              ['Si tiene justo el máximo ya está saturada, aunque no se vea sobrante.', {}],
            ], 'Lo disuelto sigue ahí, el máximo depende de agua y temperatura, y agitar no lo cambia.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Si en 100 g de agua caben 60 g, en 50 g de agua caben 30 g'], ['Un vaso sin nada en el fondo nunca puede estar saturado'], ['Al disolver 8 g de sal, la masa del vaso sube 8 g'], ['Agitar sin parar aumenta el máximo que cabe']], pista: 'Piensa de qué depende el máximo, qué quiere decir saturado y adónde va lo disuelto.' }, 'Con la mitad del agua cabe la mitad, y lo disuelto sigue pesando.')],
        ],
      },
      practica: {
        'Paso a paso: el nombre de cada vaso': ['materia-vaso-saturado'],
        'Paso a paso: rapidez o capacidad': ['materia-agita-calienta'],
        'Gases y semejantes': ['materia-gas-reves'],
        'Más difícil: leer la curva y enfriar': ['materia-curva-solub'],
        'Paso a paso: cambia la cantidad de agua': ['materia-enfria-cristal', 'completa-solucion'],
        'Errores sobre disoluciones': ['caza-error'],
      },
      cierre: 'El máximo que cabe depende del agua y la temperatura; agitar solo apura; en frío cabe más gas.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-medir.js
// Lecciones muy detalladas del mundo «icf-cn-medir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Medir y Leer Datos», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Plano de una gráfica: eje de abajo de xmin a xm (marcas cada sx), eje izquierdo de 0 a ym (cada sy).
  const plano = (K, o) => {
    const x0 = 56, y0 = 160, W = 250, H = 118, xmin = o.xmin || 0;
    const px = a => x0 + (a - xmin) / (o.xm - xmin) * W, py = b => y0 - b / o.ym * H;
    let h = '';
    for (let a = xmin; a <= o.xm; a += o.sx) h += K.l(px(a), y0, px(a), y0 - H, 'ls') + K.t(px(a), y0 + 16, a, 's tm');
    for (let b = 0; b <= o.ym; b += o.sy) h += K.l(x0, py(b), x0 + W, py(b), 'ls') + K.t(x0 - 8, py(b) + 4, b, 's tm', 'end');
    h += K.l(x0, y0, x0 + W + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - H - 6, 'lm');
    h += K.t(x0 + W / 2, y0 + 36, o.ex, 's ta') + K.t(10, y0 - H - 14, o.ey, 's tf', 'start');
    return { h, px, py };
  };
  // Línea quebrada que se va dibujando: k = cuántos tramos van (admite partes).
  const tramos = (K, g, pts, k, cls = 'la gr') => {
    let h = K.c(g.px(pts[0][0]), g.py(pts[0][1]), 4.5, 'fa');
    for (let i = 1; i < pts.length; i++) {
      const f = Math.max(0, Math.min(1, k - (i - 1)));
      if (f <= 0) break;
      const [a, b] = pts[i - 1], [c, d] = pts[i], x = a + (c - a) * f, y = b + (d - b) * f;
      h += K.l(g.px(a), g.py(b), g.px(x), g.py(y), cls) + K.c(g.px(x), g.py(y), 4.5, 'fa');
    }
    return h;
  };

  // ================================================================================================ 1 · unidades y prefijos
  {
    // Una mesa medida con una mano grande (5 veces) y con una pequeña (7 veces).
    const manos = (v, K) => {
      let h = K.r(30, 100, 280, 14, 'fa', 3) + K.r(40, 114, 10, 34, 'fc', 2) + K.r(290, 114, 10, 34, 'fc', 2);
      for (let i = 0; i < R(v.a); i++) h += K.r(32 + i * 56, 70, 52, 24, 'fg', 8) + K.t(58 + i * 56, 87, i + 1, 's');
      for (let i = 0; i < R(v.b); i++) h += K.r(32 + i * 40, 40, 36, 24, 'ff', 8) + K.t(50 + i * 40, 57, i + 1, 's');
      if (v.a >= 0.5) h += K.t(310, 24, `mano grande: ${R(v.a)}`, 's tg', 'end');
      if (v.b >= 0.5) h += K.t(30, 24, `mano pequeña: ${R(v.b)}`, 's tf', 'start');
      h += K.f(v.c, K.l(30, 164, 310, 164, 'lo gr') + K.l(30, 156, 30, 172, 'lo') + K.l(310, 156, 310, 172, 'lo') + K.t(170, 190, 'una unidad igual para todos', 's to'));
      return h + K.f(v.m, K.t(170, 214, 'magnitud: largo · unidad: metro', 's ta'));
    };
    // Un cuaderno y los borradores que caben a lo largo.
    const borradores = (v, K) => {
      let h = K.r(50, 34, 240, 40, 'fa', 6) + K.t(170, 59, 'cuaderno', '');
      h += K.l(50, 74, 50, 116, 'lm d') + K.l(290, 74, 290, 116, 'lm d');
      for (let i = 0; i < R(v.n); i++) h += K.r(52 + i * 40, 86, 36, 24, 'fg', 5) + K.t(70 + i * 40, 103, i + 1, 's');
      return h;
    };
    // Las cuatro magnitudes con su unidad.
    const cuatro = (v, K) => {
      const k = v.k;
      let h = K.t(170, 18, '¿qué se puede medir?', 'ta');
      const nom = (x, y, m, u) => K.t(x, y, m, '') + K.t(x, y + 19, u, v.s > 0.5 ? 'tg' : 's tm');
      let a = K.r(30, 36, 110, 18, 'fg', 3);
      for (let i = 1; i < 11; i++) a += K.l(30 + i * 10, 36, 30 + i * 10, i % 5 ? 43 : 48, 'lm');
      h += K.f(k, a + nom(85, 74, 'largo', 'metro: m'));
      h += K.f(k - 1, K.r(230, 30, 50, 26, 'ff', 6) + K.l(214, 59, 296, 59, 'gr') + nom(255, 78, 'masa', 'gramo: g'));
      h += K.f(k - 2, K.r(79, 112, 12, 12, 'fc', 2) + K.r(68, 124, 34, 40, 'fa', 8) + K.r(71, 140, 28, 21, 'fA', 5) + nom(85, 184, 'volumen', 'litro: L'));
      h += K.f(k - 3, K.c(255, 138, 25, 'fc') + K.l(255, 138, 255, 120, 'gr') + K.l(255, 138, 269, 144, 'la gr') + K.c(255, 138, 3, 'fk') + nom(255, 184, 'tiempo', 'segundo: s'));
      return h;
    };
    // Regla ampliada de 0 a 3 cm (10 px por milímetro).
    const lupa = (v, K) => {
      const X = mm => 20 + mm * 10;
      let h = K.r(X(0), 52, Math.max(0, v.l) * 10, 24, 'ff', 5);
      h += K.r(10, 90, 320, 42, 'fc', 4);
      for (let mm = 0; mm <= 30; mm++) {
        h += K.l(X(mm), 90, X(mm), mm % 10 ? (mm % 5 ? 100 : 105) : 111, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm), 127, mm / 10, 's');
      }
      h += K.t(170, 148, 'cm', 's tm');
      h += K.f(v.z, K.l(X(0), 156, X(10), 156, 'lg gr') + K.t(X(5) + 8, 175, '10 mm = 1 cm', 's tg'));
      if (v.p >= 0.5) h += K.l(X(0), 40, X(20), 40, 'la gr') + K.t(X(10), 28, '2 cm', 's ta');
      if (v.p >= 1.5) h += K.l(X(20) + 2, 40, X(24), 40, 'lg gr') + K.t(X(24) + 8, 28, '4 mm', 's tg', 'start');
      if (v.p >= 2.5) h += K.t(250, 176, 'largo: 2.4 cm', 'to');
      if (v.p >= 3.5) h += K.t(170, 198, '0.4 cm = 4 décimas de cm', 's to');
      return h;
    };
    // Restar con decimales sobre la regla: de 1.3 a 5.8 cm.
    const resta = (v, K) => {
      const X = c => 30 + c * 40;
      let h = K.r(X(1.3), 34, X(5.8) - X(1.3), 20, 'ff', 5) + K.r(20, 72, 300, 36, 'fc', 4);
      for (let mm = 0; mm <= 70; mm++) {
        h += K.l(X(mm / 10), 72, X(mm / 10), mm % 10 ? (mm % 5 ? 78 : 83) : 89, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm / 10), 103, mm / 10, 's');
      }
      if (v.p >= 0.5) h += K.l(X(1.3), 28, X(1.3), 72, 'la d') + K.t(X(1.3), 20, '1.3', 'ta');
      if (v.p >= 1.5) h += K.l(X(5.8), 28, X(5.8), 72, 'lg d') + K.t(X(5.8), 20, '5.8', 'tg');
      if (v.p >= 2.5) h += K.t(200, 134, '5.8', 'b tg', 'end') + K.t(200, 158, '− 1.3', 'b ta', 'end') + K.l(140, 167, 204, 167, 'gr');
      if (v.p >= 3.5) h += K.t(200, 190, '4.5', 'b to', 'end') + K.t(210, 190, 'cm', 's to', 'start');
      if (v.p >= 4.5) h += K.ar(X(1.3), 63, X(5.8), 63, 'lo gr') + K.t(170, 214, 'comprobar: 1.3 + 4.5 = 5.8', 's to');
      return h;
    };
    // Referencias conocidas para saber si una medida tiene sentido.
    const referencias = (v, K) => {
      let h = '';
      [['largo', 'uña: 1 cm', 'paso: 1 m'], ['masa', 'billete: 1 g', 'azúcar: 1 kg'], ['volumen', 'cucharadita: 5 mL', 'leche: 1 L'], ['tiempo', 'latido: 1 s', 'minuto: 60 s']].forEach(([m, a, b], i) => {
        const y = 28 + i * 42;
        h += K.t(10, y + 5, m, 'ta', 'start') + K.f(v.k - i, K.r(78, y - 16, 128, 32, 'fc', 8) + K.t(142, y + 4, a, 's') + K.r(210, y - 16, 124, 32, 'fc', 8) + K.t(272, y + 4, b, 's'));
      });
      h += K.f(v.km, K.r(60, 188, 220, 32, 'fa', 8) + K.t(170, 209, '1 km = 1 000 m', ''));
      return h + K.f(v.q, K.r(30, 188, 280, 32, 'ff', 8) + K.t(170, 209, 'cuaderno de 30 kg: imposible', 's'));
    };
    // Las cifras se corren por las casillas al multiplicar o dividir por 10, 100, 1 000.
    const casillas = (v, K) => {
      const X = i => 34 + i * 44 + (i > 3 ? 14 : 0), Xf = i => { const a = Math.floor(i); return X(a) + (X(a + 1) - X(a)) * (i - a); };
      let h = '';
      ['1 000', '100', '10', '1', '0.1', '0.01', '0.00<tspan>1</tspan>'].forEach((t, i) => { h += K.t(X(i), 40, t, 's tm') + K.r(X(i) - 19, 52, 38, 42, 'fc', 6); });
      h += K.c(195, 88, 4.5, 'fA') + K.t(195, 112, 'punto', 's ta');
      h += K.t(Xf(3 - v.k), 80, '3', 'b') + K.t(Xf(4 - v.k), 80, '5', 'b');
      const k = R(v.k);
      if (Math.abs(v.k - k) < 0.02) for (let j = 0; j < 7; j++) if ((k > 0 && j > 4 - k && j <= 3) || (k < 0 && j >= 3 && j < 3 - k)) h += K.t(X(j), 80, '0', 'b tg');
      return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 20, 'cada casilla vale 10 veces la siguiente', 's tm');
    };
    // Escalera de unidades con los valores de 7 km.
    const escalera = (v, K) => {
      const val = v.val.split('|'), por = ['× 1 000', '× 100', '× 10'];
      let h = '';
      ['km', 'm', 'cm', 'mm'].slice(0, R(v.k)).forEach((u, i) => {
        const x = 14 + i * 80, y = 30 + i * 28;
        h += K.r(x, y, 68, 30, i ? 'fc' : 'fg', 7) + K.t(x + 34, y + 21, u, '');
        if (i) h += K.t(x + 34, y - 7, por[i - 1], 's tf');
        if (val[i]) h += K.t(x + 34, y + 49, val[i], 's ta');
      });
      return h + K.t(170, 190, v.t, 'b');
    };
    // El punto decimal corre por las casillas; v.p lugares (+ derecha). d: las cifras; n: cuántas van antes del punto.
    const punto = (d, n) => (v, K) => {
      const X = i => 50 + i * 40;
      let h = K.t(170, 28, v.t, 'b ta');
      for (let i = 0; i < 7; i++) {
        const c = d[i], cero = c == null && i < n + R(v.p);
        h += K.r(X(i) - 17, 52, 34, 40, c != null ? 'fa' : 'fc d', 6) + (c != null ? K.t(X(i), 79, c, 'b') : cero ? K.t(X(i), 79, '0', 'b tg') : '');
      }
      const base = X(n - 1) + 20, p = R(v.p);
      for (let j = 0; j < Math.abs(p); j++) {
        const a = base + Math.sign(p) * j * 40, b = a + Math.sign(p) * 40;
        h += `<path class="xl lg" d="M${K.n(a)} 112 Q ${K.n((a + b) / 2)} 134 ${K.n(b)} 112"/>`;
      }
      return h + K.c(X(n - 1) + 20 + v.p * 40, 102, 5, 'fA') + K.t(170, 152, v.r || '', 'to');
    };
    // De la unidad pequeña a la grande (y una de vuelta).
    const subir = (v, K) => {
      let h = '';
      [['380 cm', '÷ 100', '3.8 m'], ['650 g', '÷ 1 000', '0.65 kg'], ['5 kg', '× 1 000', '5 000 g']].forEach(([a, op, b], i) => {
        const y = 36 + i * 50;
        h += K.f(v.k - i, K.r(14, y - 18, 96, 36, 'fg', 8) + K.t(62, y + 5, a, '') + K.ar(118, y + 8, 218, y + 8, 'la') + K.t(166, y - 2, op, 's tf'));
        h += K.f(v.r - i, K.r(226, y - 18, 100, 36, 'fo', 8) + K.t(276, y + 5, b, ''));
      });
      return h + K.t(170, 192, v.t, 's ta');
    };
    // 300 cm cortados en trozos de 50 cm.
    const cortar = (v, K) => {
      let h = K.t(170, 26, v.t, 'ta') + K.r(20, 56, 300, 34, 'fc', 4);
      for (let i = 0; i < R(v.c); i++) h += K.r(21 + i * 50, 58, 48, 30, 'fa', 4) + K.t(45 + i * 50, 78, i + 1, 's');
      h += K.cota(20, 104, 320, 104, v.q, 'tm') + K.t(170, 154, v.r, 'b to');
      return h + K.f(v.x, K.r(40, 168, 260, 30, 'ff', 8) + K.t(170, 188, '3 ÷ 50 = 0.06 : sin sentido', 's'));
    };

    xpDetalla('icf-cn-medir-1', {
      antes: [
        ['Desde cero: ¿qué es medir?',
          xpMira('dibujo', 'Empecemos desde el principio. **Medir** es averiguar cuántas veces cabe una cosa conocida en lo que quieres saber.', { dib: manos, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 224 }, [
            ['Quiero contarle a alguien qué tan larga es mi mesa.', {}],
            ['Pongo la mano abierta una y otra vez a lo largo: cabe 5 veces.', { a: 5 }],
            ['Un niño usa su mano, que es más pequeña: le caben 7.', { b: 7 }],
            ['La mesa no cambió, pero salieron dos números distintos.', {}],
            ['Por eso se usa una medida igual para todos. Se llama unidad: por ejemplo, el metro.', { c: 1 }],
            ['Lo que se mide, aquí el largo, se llama magnitud.', { m: 1 }],
          ], 'Medir es comparar con una unidad. La magnitud es lo que se mide; la unidad, con qué se compara.'),
          xpHaz('dibujo', 'Mide el cuaderno usando borradores: arrastra hasta que lo cubran justo de punta a punta.', { dib: borradores, v: { n: 0 }, metas: { n: 6 }, alto: 180,
            manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'borradores en fila' }], lee: v => `$${R(v.n)}$ borradores` }, 'El cuaderno mide 6 borradores: el borrador sirvió de unidad.')],
        ['Desde cero: cuatro magnitudes',
          xpMira('dibujo', 'En ciencias vas a medir sobre todo **cuatro cosas**. Cada una tiene su unidad y un símbolo corto.', { dib: cuatro, v: { k: 0, s: 0 }, alto: 212 }, [
            ['Una magnitud es algo que se puede medir con un número.', {}],
            ['El largo dice cuánto hay de punta a punta. Su unidad es el metro.', { k: 1 }],
            ['La masa dice cuánta materia tiene algo. Se mide en gramos.', { k: 2 }],
            ['El volumen dice cuánto espacio ocupa algo. Para líquidos se usa el litro.', { k: 3 }],
            ['El tiempo dice cuánto dura algo. Su unidad es el segundo.', { k: 4 }],
            ['El símbolo es la forma corta: m, g, L y s. Va sin punto al final.', { s: 1 }],
          ], 'Largo: metro (m). Masa: gramo (g). Volumen: litro (L). Tiempo: segundo (s).'),
          xpHaz('hoja', 'Pon al margen la magnitud que se está preguntando.', { modo: 'margen', rotulos: ['largo', 'tiempo', 'volumen'], meta: [1, 2, 0], paras: [['¿Cuánto dura una canción?'], ['¿Cuánto jugo cabe en un termo?'], ['¿Qué tan alto es un poste?']], pista: 'Pregunta si se habla de duración, de espacio ocupado o de punta a punta.' }, 'Duración: tiempo. Lo que cabe: volumen. Altura: largo.')],
      ],
      luego: {
        'Desde cero: medir es comparar': [['Paso a paso: centímetros y milímetros',
          xpMira('dibujo', 'Miremos la regla **con lupa**. Un **centímetro** (cm) se divide en 10 partes iguales llamadas **milímetros** (mm).', { dib: lupa, v: { l: 0, z: 0, p: 0 }, alto: 206 }, [
            ['Acercamos la regla. Los números grandes marcan los centímetros.', {}],
            ['Entre el 0 y el 1 hay diez espacios iguales: cada uno es un milímetro.', { z: 1 }],
            ['La barra pasa del 2 y no llega al 3. Primero: 2 centímetros completos.', { l: 24, p: 1 }],
            ['Después cuenta los espacios de más, desde el 2: son 4 milímetros.', { p: 2 }],
            ['Se escribe 2.4 cm. El punto separa los centímetros de sus partes.', { p: 3 }],
            ['Cada parte es una décima: el 4 son 4 de las 10 partes de un centímetro.', { p: 4 }],
          ], 'Antes del punto van los centímetros completos; después, los milímetros sobrantes: $2.4$ cm.'),
          xpHaz('casillas', 'Escribe cada largo como un solo número en centímetros.', { filas: [{ tex: '$3$ cm y $5$ mm', r: '3.5 cm' }, { tex: '$0$ cm y $8$ mm', r: '0.8 cm' }], fichas: ['3.5 cm', '0.8 cm', '35 cm', '8 cm', '5.3 cm'], pista: 'Los centímetros completos van antes del punto y los milímetros, después.' }, '$3$ cm y $5$ mm son $3.5$ cm; $8$ mm son $0.8$ cm, porque no completan un centímetro.')]],
        'Desde cero: cuando no empieza en cero': [['Paso a paso: restar para saber el largo',
          xpMira('dibujo', 'Ahora con decimales. Para **restar** dos marcas se escribe un número debajo del otro, con el punto alineado.', { dib: resta, v: { p: 0 }, alto: 224 }, [
            ['Esta barra empieza en 1.3 y termina en 5.8. Vamos despacio.', {}],
            ['Primero anota la marca donde empieza: 1.3 centímetros.', { p: 1 }],
            ['Ahora anota la marca donde termina: 5.8 centímetros.', { p: 2 }],
            ['Pon el final arriba y el comienzo abajo, punto debajo de punto.', { p: 3 }],
            ['Resta: 8 décimas menos 3 son 5; 5 enteros menos 1 son 4. Mide 4.5 cm.', { p: 4 }],
            ['Comprueba: desde 1.3, avanzar 4.5 centímetros te deja en 5.8.', { p: 5 }],
          ], 'Largo = marca final − marca inicial. Se restan primero las décimas y luego los enteros.'),
          xpHaz('casillas', 'Cada objeto va de una marca a otra de la regla. Pon cuánto mide.', { filas: [{ tex: 'de $3.1$ a $8.4$ cm', r: '5.3 cm' }, { tex: 'de $2.7$ a $4.9$ cm', r: '2.2 cm' }], fichas: ['5.3 cm', '2.2 cm', '8.4 cm', '11.5 cm', '7.6 cm'], pista: 'Resta la marca donde empieza de la marca donde termina.' }, '$8.4 - 3.1 = 5.3$ cm y $4.9 - 2.7 = 2.2$ cm.')]],
        'Elegir la unidad': [['Paso a paso: ¿esa medida tiene sentido?',
          xpMira('dibujo', 'Para saber si una medida es **razonable**, compárala con cosas que ya conoces. Guarda estas referencias.', { dib: referencias, v: { k: 0, q: 0, km: 0 }, alto: 226 }, [
            ['Antes de creer una medida, compárala con algo conocido.', {}],
            ['Largo: una uña tiene cerca de 1 cm de ancho; un paso largo mide cerca de 1 m.', { k: 1 }],
            ['Para distancias grandes está el kilómetro, km: son 1 000 metros.', { km: 1 }],
            ['Masa: un billete tiene cerca de 1 g; una bolsa de azúcar, 1 kg, que son 1 000 g.', { k: 2, km: 0 }],
            ['Volumen: una cucharadita son 5 mililitros, mL. En 1 litro caben 1 000 mL.', { k: 3 }],
            ['Tiempo: un latido dura cerca de 1 segundo; un minuto son 60 segundos.', { k: 4 }],
            ['Un cuaderno de 30 kg es imposible: esa es la masa de un niño.', { q: 1 }],
          ], 'Una medida es razonable si se parece a lo que ya conoces. Revisa el número y también la unidad.'),
          xpHaz('hoja', 'Toca las **dos** medidas que son imposibles.', { modo: 'toca', meta: [1, 3], paras: [['Un perro mediano de 20 kg'], ['Un celular de 40 kg'], ['Una cucharada de sopa de 15 mL'], ['Un bus largo que mide 12 cm']], pista: 'Compara cada una con la bolsa de azúcar, la cucharadita o el ancho de la uña.' }, 'Un celular de 40 kg pesaría como 40 bolsas de azúcar, y un bus no mide 12 cm, sino unos 12 m.')]],
        'Convertir sin enredos': [['Paso a paso: bajar varios escalones',
          xpMira('dibujo', '**Convertir** es escribir la misma medida con otra unidad. A veces hay que bajar **varios escalones**, de uno en uno.', { dib: escalera, v: { k: 1, val: '7', t: '7 km' }, alto: 200 }, [
            ['Pregunta: ¿cuánto son 7 km en metros, en centímetros y en milímetros?', {}],
            ['Primer escalón: 1 km son 1 000 m. Entonces 7 km son 7 000 m.', { k: 2, val: '7|7 000', t: '7 × 1 000 = 7 000' }],
            ['Segundo escalón: 1 m son 100 cm. Los 7 000 m son 700 000 cm.', { k: 3, val: '7|7 000|700 000', t: '7 000 × 100' }],
            ['Tercer escalón: 1 cm son 10 mm. Salen 7 000 000 mm.', { k: 4, val: '7|7 000|700 000|7 000 000', t: '700 000 × 10' }],
            ['Cada escalón usa el resultado del anterior, no el 7 del comienzo.', { t: 'de escalón en escalón' }],
            ['Es la misma distancia: unidad más pequeña, número más grande.', { t: 'la distancia no cambia' }],
          ], 'km a m: por 1 000. m a cm: por 100. cm a mm: por 10. Cada paso sale del anterior.'),
          xpHaz('casillas', 'Una viga mide **8 m**. Baja la escalera.', { filas: [{ tex: '$8$ m en cm', r: '800' }, { tex: '$8$ m en mm', r: '8 000' }], fichas: ['800', '8 000', '80', '80 000', '108'], pista: 'Primero pasa a centímetros y usa ese resultado para pasar a milímetros.' }, '$8 \\cdot 100 = 800$ cm y $800 \\cdot 10 = 8\\,000$ mm.')],
        ['Paso a paso: correr el punto',
          xpMira('dibujo', 'Hay un atajo para multiplicar por 10, 100 o 1 000: **correr el punto** tantos lugares como ceros haya.', { dib: punto('236', 1), v: { p: 0, t: '2.36 L → mL', r: '' }, alto: 170 }, [
            ['¿Cuántos mililitros son 2.36 litros? Un litro tiene 1 000 mL.', {}],
            ['Vamos a una unidad más pequeña: hay que multiplicar por 1 000.', { t: '2.36 × 1 000' }],
            ['El 1 000 tiene tres ceros: el punto correrá tres lugares a la derecha.', { r: '3 ceros: 3 lugares' }],
            ['Con dos saltos el punto ya pasó todas las cifras: vamos en 236.', { p: 2, r: 'van 2 saltos: 236' }],
            ['Falta un salto. En la casilla vacía se escribe un cero: 2 360.', { p: 3, r: '2.36 L = 2 360 mL' }],
            ['Si tocara dividir, el punto correría hacia la izquierda.', { r: 'dividir: a la izquierda' }],
          ], 'Por 1 000: tres lugares a la derecha. Entre 1 000: tres lugares a la izquierda.'),
          xpHaz('dibujo', 'Pasa **2 700 mL** a litros. Eso es dividir entre 1 000: mueve el punto con la perilla.', { dib: punto('2700', 4), v: { p: 0, t: '2 700 mL → L' }, metas: { p: -3 }, alto: 210,
            manijas: [{ k: 'p', min: -3, max: 3, paso: 1, et: 'lugares (negativo: izquierda)' }] }, '$2\\,700 \\div 1\\,000 = 2.7$ L: el punto corrió tres lugares a la izquierda.')],
        ['Paso a paso: subir dividiendo',
          xpMira('dibujo', 'Antes de calcular, pregunta: ¿la unidad nueva es **más grande** o **más pequeña**? Eso decide si divides o multiplicas.', { dib: subir, v: { k: 0, r: 0, t: '¿la unidad nueva es más grande?' }, alto: 204 }, [
            ['Ahora el viaje puede ir al revés: de una unidad pequeña a una grande.', {}],
            ['Para pasar 380 cm a metros: el metro es más grande, así que se divide.', { k: 1 }],
            ['Un metro tiene 100 cm. 380 entre 100 es 3.8: dos lugares a la izquierda.', { r: 1 }],
            ['650 g en kilogramos: 1 kg son 1 000 g. 650 entre 1 000 es 0.65.', { k: 2, r: 2 }],
            ['Pero 5 kg en gramos va a una unidad pequeña: 5 por 1 000 son 5 000 g.', { k: 3, r: 3 }],
            ['Revisa: unidad más grande, número más pequeño. Y al contrario.', { t: 'unidad grande, número pequeño' }],
          ], 'Hacia una unidad más grande se divide; hacia una más pequeña se multiplica.'),
          xpHaz('casillas', 'Decide si se multiplica o se divide y pon cada resultado.', { filas: [{ tex: '$720$ cm en m', r: '7.2' }, { tex: '$6$ L en mL', r: '6 000' }, { tex: '$900$ g en kg', r: '0.9' }], fichas: ['7.2', '6 000', '0.9', '72', '600', '9 000'], pista: 'Metro y kilogramo son unidades grandes; el mililitro es pequeña.' }, '$720 \\div 100 = 7.2$; $6 \\cdot 1\\,000 = 6\\,000$; $900 \\div 1\\,000 = 0.9$.')]],
        'Más difícil: el tiempo va de sesenta en sesenta': [['Paso a paso: convertir antes de repartir',
          xpMira('dibujo', '**Dividir** también es preguntar cuántas veces cabe un trozo en un total. Las dos medidas deben tener la **misma unidad**.', { dib: cortar, v: { c: 0, t: '¿cuántos trozos caben?', q: 'el total', r: '', x: 0 }, alto: 204 }, [
            ['Repartir es preguntar cuántas veces cabe un trozo en el total.', {}],
            ['Una cuerda de 3 m se corta en trozos de 50 cm. Hay dos unidades.', { t: 'trozos de 50 cm', q: '3 m' }],
            ['Primero se igualan: 3 m por 100 son 300 cm.', { q: '300 cm' }],
            ['Ahora se corta: un trozo, dos, tres.', { c: 3 }],
            ['Cuatro, cinco y seis. Se escribe 300 entre 50 igual a 6.', { c: 6, r: '300 ÷ 50 = 6 trozos' }],
            ['Si divides 3 entre 50 sin convertir, sale 0.06: ni un trozo.', { x: 1 }],
          ], 'Primero la misma unidad en las dos medidas; después se divide.'),
          xpHaz('casillas', 'Una tira de **4 m** se corta en trozos de **80 cm**.', { filas: [{ tex: 'la tira, en cm', r: '400' }, { tex: 'trozos que salen', r: '5' }], fichas: ['400', '5', '40', '20', '80'], pista: 'Convierte los metros y después mira cuántas veces cabe el trozo.' }, '$4$ m $= 400$ cm y $400 \\div 80 = 5$ trozos.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes al medir. Míralos con calma para no repetirlos.', { dib: malBien([['5 ÷ 20 = 0.25', '500 ÷ 20 = 25'], ['240 cm = 24 000 m', '240 cm = 2.4 m'], ['de 3 a 9: mide 9', 'de 3 a 9: mide 6'], ['la tiza mide 8', 'la tiza mide 8 cm']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: dividir sin tener la misma unidad. Aquí eran 5 m en trozos de 20 cm.', { f1: 1 }],
            ['5 m son 500 cm. Ahora sí: 500 entre 20 son 25 trozos.', {}],
            ['Error 2: multiplicar cuando la unidad nueva es más grande.', { f2: 1 }],
            ['El metro es más grande: 240 entre 100 son 2.4 m. Eso sí tiene sentido.', {}],
            ['Error 3: leer solo la marca final cuando el objeto no empieza en cero.', { f3: 1 }],
            ['Error 4: dar un número sin unidad. Un 8 solo no dice 8 de qué.', { f4: 1 }],
          ], 'Misma unidad antes de operar, pensar si divides o multiplicas, restar marcas y escribir la unidad.'),
          xpHaz('hoja', 'Toca las **dos** igualdades que están bien.', { modo: 'toca', meta: [0, 2], paras: [['60 cm = 0.6 m'], ['4 km = 40 m'], ['800 mL = 0.8 L'], ['2 kg = 0.002 g']], pista: 'Si la unidad de la derecha es más grande, su número debe ser más pequeño. Cuenta los lugares.' }, '$60 \\div 100 = 0.6$ m y $800 \\div 1\\,000 = 0.8$ L. En cambio, 4 km son 4 000 m y 2 kg son 2 000 g.')]],
      },
      previo: {
        'Los prefijos': [['Desde cero: por 10, 100 y 1 000',
          xpMira('dibujo', 'Para cambiar de unidad hay que **multiplicar** o **dividir** por 10, 100 o 1 000. Mira cómo se mueven las cifras.', { dib: casillas, v: { k: 0, t: '3.5' }, alto: 158 }, [
            ['Este número es 3.5: tres unidades y cinco décimas.', {}],
            ['Multiplicar por 10 corre cada cifra una casilla a la izquierda: 35.', { k: 1, t: '3.5 × 10 = 35' }],
            ['Por 100 son dos casillas. El hueco se llena con un cero: 350.', { k: 2, t: '3.5 × 100 = 350' }],
            ['Por 1 000 son tres casillas: 3 500. Tantas casillas como ceros.', { k: 3, t: '3.5 × 1 000 = 3 500' }],
            ['Dividir va al revés: entre 10, una casilla a la derecha: 0.35.', { k: -1, t: '3.5 ÷ 10 = 0.35' }],
            ['Entre 100, dos casillas: 0.035. Multiplicar agranda y dividir achica.', { k: -2, t: '3.5 ÷ 100 = 0.0<tspan>35</tspan>' }],
            ['Una centésima es 1 de 100 partes iguales; una milésima, 1 de 1 000.', { t: '0.01 y 0.00<tspan>1</tspan>' }],
          ], 'Por 10, 100, 1 000 las cifras suben 1, 2 o 3 casillas; al dividir, bajan esas mismas.'),
          xpHaz('casillas', 'Corre las cifras en tu cabeza y pon cada resultado.', { filas: [{ tex: '$6.2 \\times 100$', r: '620' }, { tex: '$47 \\div 100$', r: '0.47' }], fichas: ['620', '0.47', '62', '4.7', '6 200'], pista: 'El 100 tiene dos ceros: son dos casillas. Mira si el número debe crecer o achicarse.' }, '$6.2 \\times 100 = 620$ y $47 \\div 100 = 0.47$.')]],
      },
      practica: {
        'Paso a paso: restar para saber el largo': ['medir-regla-rota'],
        'Paso a paso: ¿esa medida tiene sentido?': ['medir-unidad-sensata'],
        'Paso a paso: subir dividiendo': ['medir-punto-corre', 'medir-podio-unidades'],
        'Paso a paso: convertir antes de repartir': ['medir-rollo-pedazos', 'completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Medir es comparar con una unidad. Resta las marcas, revisa que la medida tenga sentido y usa la misma unidad antes de operar.',
    });
  }

  // =============================================================================================== 2 · masa, volumen y peso
  {
    // Cinco cosas: cuáles son materia.
    const materia = (v, K) => {
      const X = i => 40 + i * 65;
      let h = K.t(170, 20, v.t, 'ta');
      const cosa = [
        () => K.p([[X(0) - 24, 96], [X(0) - 16, 70], [X(0) + 4, 62], [X(0) + 22, 76], [X(0) + 24, 96]], 'fz'),
        () => K.r(X(1) - 8, 48, 16, 12, 'fc', 2) + K.r(X(1) - 17, 60, 34, 38, 'fa', 8),
        () => K.c(X(2), 68, 23, 'ff') + K.l(X(2), 91, X(2) - 6, 108, 'lm'),
        () => `<ellipse class="xf fn d" cx="${X(3)}" cy="92" rx="26" ry="8"/>`,
        () => K.t(X(4), 90, '♪', 'B tg'),
      ];
      ['piedra', 'agua', 'aire', 'sombra', 'música'].forEach((n, i) => {
        h += K.f(v.k - i, cosa[i]() + K.t(X(i), 132, n, 's')) + K.f(v.s - i, K.t(X(i), 158, i < 3 ? 'sí' : 'no', i < 3 ? 'to' : 'tf'));
      });
      return h;
    };
    // Pesas de 100 g que completan un kilogramo.
    const pesas = (v, K) => {
      let h = '';
      for (let i = 0; i < 10; i++) {
        const x = 40 + (i % 5) * 56, y = 24 + Math.floor(i / 5) * 54;
        h += i < R(v.n) ? K.r(x + 14, y, 12, 8, 'fg', 2) + K.r(x - 2, y + 8, 44, 36, 'fg', 6) + K.t(x + 20, y + 31, '100 g', 's') : K.r(x - 2, y + 8, 44, 36, 'fc d', 6);
      }
      return h + K.t(170, 164, v.r, 'b ta');
    };
    // Balanza de dos platos. v.w: pesas disponibles «200,200»; v.n: cuántas van puestas; v.t: inclinación.
    const balanza = (v, K) => {
      const yl = 112 + v.t, yr = 112 - v.t, w = v.w.split(',');
      let h = K.p([[150, 176], [190, 176], [170, 114]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(44, yl - 48, 62, 46, 'ff', 8) + K.t(75, yl - 20, 'bolsa', 's') + K.l(40, yl - 1, 110, yl - 1, 'gr') + K.l(228, yr - 1, 312, yr - 1, 'gr');
      w.slice(0, R(v.n)).forEach((m, i) => { const x = 236 + (i % 2) * 36, y = yr - 26 - Math.floor(i / 2) * 27; h += K.r(x, y, 32, 23, 'fg', 4) + K.t(x + 16, y + 16, m, 's'); });
      return h + K.t(170, 26, 'balanza de dos platos', 's tm') + K.t(170, 200, v.r || '', 'ta');
    };
    // Un cubito de 1 cm³ y un cubo de un litro.
    const espacio = (v, K) => K.t(170, 22, v.t, 'ta') +
      K.f(v.a, K.caja([70, 150], 24, 1, 1, 1, 'fg') + K.t(72, 176, '1 cm³', '')) + K.f(v.b, K.t(72, 200, '= 1 mL', 'tg')) +
      K.f(v.c, K.caja([236, 190], 7, 10, 10, 10, 'fa') + K.t(236, 214, '1 000 cm³ = 1 L', 's ta'));
    // Probeta ampliada: de v.b a v.b + 10, con 5 espacios de 2 mL.
    const rayas = (v, K) => {
      const Y = m => 164 - (m - v.b) * 11.4, y = Y(v.n);
      let h = K.p([[121, y - 7], [136, y - 2], [170, y], [204, y - 2], [219, y - 7], [219, 186], [121, 186]], 'fa');
      h += K.l(120, 24, 120, 187, 'gr') + K.l(220, 24, 220, 187, 'gr') + K.l(120, 187, 220, 187, 'gr');
      for (let i = 0; i <= 5; i++) h += K.l(120, Y(v.b + i * 2), i % 5 ? 138 : 150, Y(v.b + i * 2), i % 5 ? 'lm' : 'lg');
      h += K.t(112, Y(v.b) + 5, v.b, '', 'end') + K.t(112, Y(v.b + 10) + 5, v.b + 10, '', 'end') + K.t(170, 18, 'mL', 's tm');
      h += K.f(v.m, K.t(40, 112, 'menisco', 's tf') + K.l(68, 108, 160, y, 'lf'));
      h += K.f(v.e, `<ellipse class="xf fc" cx="296" cy="${K.n(y)}" rx="17" ry="9"/>` + K.c(292, y, 4, 'fk') + K.l(276, y, 226, y, 'lg d') + K.t(284, y + 28, 'ojo al nivel', 's tg'));
      return h + K.t(170, 212, v.r || '', 's ta');
    };
    // Dos probetas: el agua sola y con un candado hundido.
    const candado = (v, K) => {
      const tubo = (x, mL, hay) => {
        const Y = m => 176 - m * 2.8;
        let h = K.r(x - 30, 30, 60, 150, 'fc', 6) + K.r(x - 28, Y(mL), 56, 178 - Y(mL), 'fa', 3);
        for (let i = 1; i <= 10; i++) h += K.l(x - 30, Y(i * 5), x - (i % 2 ? 22 : 17), Y(i * 5), 'lm');
        if (hay) h += K.arc(x, 156, 8, 0, 180, 'lg gr') + K.r(x - 13, 156, 26, 18, 'fg', 4);
        return h;
      };
      let h = tubo(90, v.a, false) + K.t(90, 198, 'agua sola', 's tm');
      h += K.f(v.l, K.t(90, 176 - v.a * 2.8 - 8, `${R(v.a)} mL`, 'ta'));
      h += K.f(v.w, tubo(250, v.d, true) + K.t(250, 176 - v.d * 2.8 - 8, `${R(v.d)} mL`, 'tg') + K.t(250, 198, 'con el candado', 's tm'));
      return h + K.t(170, 220, v.r, 's to');
    };
    // Una caja que se llena por capas de cubitos.
    const capas = (a, b, u, cuenta) => (v, K) => {
      let h = K.caja([150, 180], u, a, b, Math.max(0.001, v.c), 'fa');
      h += K.t(284, 60, `capas: ${R(v.c)}`, 'ta');
      if (cuenta) h += K.t(284, 86, `cubitos: ${a * b * R(v.c)}`, 's tg');
      return h + K.t(170, 208, v.r || '', 's to');
    };
    // Empujar, jalar y la gravedad.
    const fuerzas = (v, K) => K.t(170, 20, 'fuerza: un empujón o un jalón', 'ta') +
      K.f(v.a, K.r(60, 70, 40, 40, 'fa', 5) + K.ar(16, 90, 56, 90, 'lf gr') + K.t(58, 142, 'empujón', 's')) +
      K.f(v.b, K.r(124, 62, 52, 60, 'fc', 5) + K.r(146, 80, 42, 22, 'fg', 4) + K.ar(190, 91, 228, 91, 'lf gr') + K.t(174, 142, 'jalón', 's')) +
      K.f(v.c, K.c(286, 58, 13, 'ff') + K.l(286, 45, 292, 38, 'lo') + K.ar(286, 76, 286, 112, 'lf gr') + K.l(250, 120, 322, 120, 'lg gr') + K.t(286, 142, 'gravedad', 's')) +
      K.f(v.n, K.t(170, 174, 'unidad de fuerza: newton (N)', 'tg')) + K.f(v.m, K.t(170, 200, 'sostener 100 g: cerca de 1 N', 's to'));
    // Balanza, probeta y dinamómetro.
    const tres = (v, K) => {
      let h = K.p([[48, 116], [72, 116], [60, 82]], 'fa') + K.l(20, 82, 100, 82, 'la gr') + K.r(22, 62, 24, 18, 'ff', 3) + K.r(74, 66, 22, 14, 'fg', 3);
      h += K.r(154, 44, 32, 74, 'fc', 4) + K.r(156, 78, 28, 38, 'fA', 2);
      for (let i = 1; i < 6; i++) h += K.l(154, 118 - i * 12, 164, 118 - i * 12, 'lm');
      const largo = 40 + 24 * v.s, zig = [];
      for (let i = 0; i <= 8; i++) zig.push([280 + (i === 0 || i === 8 ? 0 : i % 2 ? 9 : -9), 30 + largo * i / 8]);
      h += K.l(254, 30, 306, 30, 'gr') + K.pl(zig, 'lm') + K.r(266, 30 + largo, 28, 24, 'fg', 4);
      [[60, 'balanza', 'masa', 'g o kg'], [170, 'probeta', 'volumen', 'mL o L'], [280, 'dinamómetro', 'peso', 'newtons: N']].forEach(([x, n, m, u], i) => {
        h += K.t(x, 144, n, 's') + K.f(v.k - i, K.t(x, 166, m, 'ta') + K.t(x, 186, u, 's tm'));
      });
      return h + K.f(v.e, K.t(170, 212, 'regla: longitud · reloj: tiempo', 's tg'));
    };
    // El peso de la misma maleta en la Tierra y en la Luna (flechas a escala).
    const maleta = (v, K) => {
      const col = (x, lugar, g, largo, n, ver) => K.t(x, 48, lugar, '') + K.f(v.g, K.t(x, 66, g, 's tg')) +
        K.r(x - 30, 78, 60, 30, 'fa', 6) + K.t(x, 98, '20 kg', 's') + K.ar(x, 110, x, 110 + largo, 'lf gr') + K.f(ver, K.t(x, 196, n, 'b tf'));
      let h = K.t(170, 22, 'peso = masa × g', 'b ta');
      h += K.f(v.t, col(86, 'Tierra', 'g: unos 10 N/kg', 64, '200 N', 1));
      h += K.f(v.l, col(254, 'Luna', 'g: 1.6 N/kg', 11, '32 N', v.v));
      return h + K.t(170, 220, v.r || '', 's to');
    };
    // Una persona de 45 kg en dos lugares.
    const dos = (v, K) => K.t(86, 22, 'Tierra: g = 10', 'ta') + K.t(254, 22, 'Luna: g = 1.6', 'tg') +
      VV.persona(86, 62, '45 kg', 'fa') + VV.persona(254, 62, '45 kg', 'fg') + K.l(170, 36, 170, 168, 'ls d') +
      K.f(v.a, K.t(86, 118, '45 × 10', '') + K.t(86, 142, '= 450 N', 'b ta')) +
      K.f(v.b, K.t(254, 112, '45 × 1 = 45', 's')) + K.f(v.c, K.t(254, 132, '45 × 0.6 = 27', 's')) + K.f(v.d, K.t(254, 158, '45 + 27 = 72 N', 'tg')) +
      K.f(v.e, K.r(50, 178, 240, 30, 'fo', 8) + K.t(170, 198, 'masa: 45 kg en los dos', 's'));

    xpDetalla('icf-cn-medir-2', {
      antes: [
        ['Desde cero: ¿qué es la materia?',
          xpMira('dibujo', 'Esta lección habla de las cosas que te rodean. En ciencias, aquello de lo que están hechas se llama **materia**.', { dib: materia, v: { k: 0, s: 0, t: '¿qué es materia?' }, alto: 172 }, [
            ['Materia es todo lo que ocupa un espacio y tiene masa.', {}],
            ['Una piedra es materia: ocupa un lugar y cuesta levantarla.', { k: 1, s: 1 }],
            ['El agua también: llena una botella y la hace más difícil de cargar.', { k: 2, s: 2 }],
            ['El aire es materia aunque no se vea: al inflar un balón ocupa su interior.', { k: 3, s: 3 }],
            ['Una sombra no es materia: no ocupa espacio ni tiene masa. La música tampoco.', { k: 5, s: 5 }],
            ['A la materia se le pueden medir cosas distintas. Vamos una por una.', { t: '¿qué se le puede medir?' }],
          ], 'Materia es lo que ocupa espacio y tiene masa, aunque sea un gas que no se ve.'),
          xpHaz('hoja', 'Toca las **dos** cosas que son materia.', { modo: 'toca', meta: [1, 3], paras: [['El eco de un grito'], ['La arena de una playa'], ['La sombra de un poste'], ['El gas guardado en una pipeta de cocina']], pista: 'Pregunta si ocupa un espacio y si tiene masa, aunque no se vea.' }, 'La arena y el gas ocupan espacio y tienen masa; el eco y la sombra, no.')],
        ['Desde cero: gramos y kilogramos',
          xpMira('dibujo', 'La **masa** de algo se escribe en **gramos** o en **kilogramos**. Antes de usar la balanza, repasemos cómo se juntan.', { dib: pesas, v: { n: 0, r: 'g y kg' }, alto: 176 }, [
            ['La masa se mide en gramos, g, y en kilogramos, kg.', {}],
            ['Esta pesa pequeña tiene una masa de 100 gramos.', { n: 1, r: '100 g' }],
            ['Cinco pesas iguales juntan 500 gramos.', { n: 5, r: '5 × 100 = 500 g' }],
            ['Diez pesas juntan 1 000 gramos.', { n: 10, r: '10 × 100 = 1 000 g' }],
            ['A 1 000 gramos se les llama 1 kilogramo. Es la misma masa.', { r: '1 000 g = 1 kg' }],
          ], 'Las masas se suman. 1 kg = 1 000 g.'),
          xpHaz('casillas', 'Junta las masas.', { filas: [{ tex: '$3$ pesas de $200$ g', r: '600 g' }, { tex: '$2$ kg en gramos', r: '2 000 g' }], fichas: ['600 g', '2 000 g', '200 g', '203 g', '500 g'], pista: 'Repite la pesa tantas veces como haya. Cada kilogramo trae mil gramos.' }, '$3 \\cdot 200 = 600$ g y $2$ kg $= 2\\,000$ g.')],
      ],
      previo: {
        'El volumen y la probeta': [['Desde cero: el espacio que ocupa',
          xpMira('dibujo', 'Segunda pregunta sobre la materia: ¿cuánto **espacio** ocupa? Eso es el **volumen**. Tiene dos tipos de unidades.', { dib: espacio, v: { a: 0, b: 0, c: 0, t: 'volumen: espacio ocupado' }, alto: 226 }, [
            ['Volumen es cuánto espacio ocupa algo.', {}],
            ['Este dado mide 1 cm por cada lado: ocupa 1 centímetro cúbico, 1 cm³.', { a: 1 }],
            ['El 3 pequeño recuerda que cuentan tres medidas: largo, ancho y alto.', { t: 'largo, ancho y alto' }],
            ['Ese mismo espacio, lleno de líquido, se llama 1 mililitro: 1 mL.', { b: 1, t: '1 cm³ = 1 mL' }],
            ['Un cubo de 10 cm de lado guarda 1 000 dados pequeños: es 1 litro.', { c: 1, t: '1 000 mL = 1 L' }],
          ], '1 cm³ = 1 mL, y 1 000 cm³ = 1 000 mL = 1 L.'),
          xpHaz('casillas', 'El mismo espacio con otro nombre.', { filas: [{ tex: '$250$ cm³ en mL', r: '250' }, { tex: '$3$ L en cm³', r: '3 000' }], fichas: ['250', '3 000', '25', '300', '2 500'], pista: 'Un centímetro cúbico es igual a un mililitro, y un litro trae mil.' }, '$250$ cm³ $= 250$ mL y $3$ L $= 3\\,000$ cm³.')],
        ['Paso a paso: leer la probeta',
          xpMira('dibujo', 'La **probeta** es un tubo de vidrio o plástico con rayas. Antes de leerla, averigua **cuánto vale cada raya**.', { dib: rayas, v: { b: 20, n: 20, m: 0, e: 0, r: '' }, alto: 220 }, [
            ['La probeta sirve para medir el volumen de un líquido.', {}],
            ['Entre 20 y 30 mL hay 5 espacios iguales: cada raya vale 2 mL.', { r: '10 ÷ 5 = 2 mL por raya' }],
            ['El agua forma una curva llamada menisco. Se lee en su punto más bajo.', { n: 26, m: 1, r: 'se lee el fondo de la curva' }],
            ['Pon los ojos a la altura del agua, no la mires desde arriba.', { e: 1 }],
            ['El fondo de la curva está 3 rayas sobre el 20: son 20 más 6, o sea 26 mL.', { r: '20 + 3 × 2 = 26 mL' }],
          ], 'Halla cuánto vale cada raya y lee el punto más bajo del menisco, con los ojos a su altura.'),
          xpHaz('dibujo', 'Llena esta probeta hasta que marque **38 mL**.', { dib: rayas, v: { b: 30, n: 30, m: 0, e: 0, r: '' }, metas: { n: 38 }, alto: 260,
            manijas: [{ k: 'n', min: 30, max: 40, paso: 2, et: 'echa agua', rot: () => '' }] }, 'Cada raya vale 2 mL: 38 mL son cuatro rayas por encima del 30.')]],
        'El peso y la gravedad': [['Desde cero: fuerza y gravedad',
          xpMira('dibujo', 'Tercera pregunta: **con qué fuerza** cae algo. Antes hay que saber qué es una **fuerza** y qué es la **gravedad**.', { dib: fuerzas, v: { a: 0, b: 0, c: 0, n: 0, m: 0 }, alto: 210 }, [
            ['Una fuerza es un empujón o un jalón.', {}],
            ['Cuando empujas una caja, le haces una fuerza.', { a: 1 }],
            ['Cuando abres un cajón, lo jalas: también es una fuerza.', { b: 1 }],
            ['La Tierra jala hacia abajo todo lo que tiene masa. Ese jalón es la gravedad.', { c: 1 }],
            ['Las fuerzas se miden en newtons, que se escriben con una N.', { n: 1 }],
            ['Para sostener algo de 100 gramos haces cerca de 1 newton de fuerza.', { m: 1 }],
          ], 'La gravedad es el jalón de un planeta o luna. Las fuerzas se miden en newtons (N).'),
          xpHaz('hoja', 'Pon al margen qué clase de fuerza actúa.', { modo: 'margen', rotulos: ['gravedad', 'empujón', 'jalón'], meta: [1, 0, 2], paras: [['Cierras una gaveta desde afuera, hacia adentro'], ['Un mango se suelta y cae de la rama'], ['Arrastras un trineo con una cuerda']], pista: 'Mira si algo empuja, si algo tira o si nadie toca y aun así cae.' }, 'Empujar la gaveta es un empujón; el mango cae por la gravedad; la cuerda jala.')]],
      },
      luego: {
        'La masa y la balanza': [['Paso a paso: sumar las pesas',
          xpMira('dibujo', 'La **balanza de dos platos** compara dos masas. Cuando queda **derecha**, a cada lado hay la misma masa.', { dib: balanza, v: { w: '200,200,200,100', n: 0, t: 16, r: '' }, alto: 210 }, [
            ['A un lado va la bolsa; al otro se ponen pesas de masa conocida.', {}],
            ['Con 200 g el plato de las pesas sigue arriba: la bolsa tiene más masa.', { n: 1, t: 12, r: '200 g: faltan pesas' }],
            ['Con dos y tres pesas de 200 g la barra se va enderezando.', { n: 3, t: 3, r: '600 g: falta poco' }],
            ['Al sumar una de 100 g, la barra queda derecha.', { n: 4, t: 0, r: 'quedó derecha' }],
            ['Derecha quiere decir masas iguales. Entonces se suman las pesas.', { r: '200+200+200+100 = 700 g' }],
            ['En la Luna se equilibraría con las mismas pesas: compara materia.', { r: 'en la Luna: también 700 g' }],
          ], 'Balanza derecha: la masa del objeto es la suma de todas las pesas del otro plato.'),
          xpHaz('dibujo', 'Esta bolsa equilibra las pesas que ves. Arrastra **su masa**.', { dib: balanza, v: { w: '400,400,100,50', n: 4, t: 0, g: 0 }, metas: { g: 950 }, alto: 244,
            manijas: [{ k: 'g', min: 0, max: 1200, paso: 50, et: 'masa de la bolsa (g)' }], lee: v => `$${v.g}$ g` }, '$400 + 400 + 100 + 50 = 950$ g.')]],
        'El volumen y la probeta': [['Paso a paso: restar para saber el volumen',
          xpMira('dibujo', 'Un objeto de forma rara se mide **hundiéndolo** en agua. Lo que **sube** el nivel es el volumen del objeto.', { dib: candado, v: { a: 24, d: 24, l: 0, w: 0, r: '' }, alto: 228 }, [
            ['Un candado tiene curvas y huecos: con una regla no se mide su volumen.', {}],
            ['Primero se anota el agua sola: 24 mL.', { l: 1 }],
            ['Se mete el candado, que se hunde del todo: el agua sube a 39 mL.', { w: 1, d: 39 }],
            ['No hay más agua que antes: el candado la empujó hacia arriba.', { r: 'el candado empuja el agua' }],
            ['Se resta: 39 menos 24 son 15 mL. Ese es el volumen del candado.', { r: '39 − 24 = 15 mL' }],
            ['Cuidado: 39 mL es hasta dónde llega el agua, no lo que ocupa el candado.', { r: '39 es el nivel, no el objeto' }],
          ], 'Volumen del objeto = nivel con el objeto − nivel del agua sola.'),
          xpHaz('casillas', 'Al hundir dos objetos, el agua subió así. Pon el **volumen** de cada objeto.', { filas: [{ tex: 'de $55$ a $78$ mL', r: '23 mL' }, { tex: 'de $12$ a $20$ mL', r: '8 mL' }], fichas: ['23 mL', '8 mL', '78 mL', '32 mL', '133 mL'], pista: 'Quita del nivel final el agua que ya estaba antes.' }, '$78 - 55 = 23$ mL y $20 - 12 = 8$ mL.')],
        ['Paso a paso: contar cubitos por capas',
          xpMira('dibujo', 'Una caja también tiene volumen. Se cuenta cuántos **cubitos de 1 cm³** caben, **capa por capa**.', { dib: capas(4, 3, 22, true), v: { c: 0, r: '' }, alto: 214 }, [
            ['Esta caja se llena con cubitos de 1 cm³, uno junto a otro.', {}],
            ['En el piso caben 4 a lo largo y 3 a lo ancho: 4 por 3 son 12.', { r: 'piso: 4 × 3 = 12 cubitos' }],
            ['Al llenar ese piso queda una capa: 12 cm³.', { c: 1, r: '1 capa = 12 cm³' }],
            ['Con tres capas iguales son 12, 24 y 36 cm³.', { c: 3, r: '3 capas = 36 cm³' }],
            ['¿Cuántas capas dan 60 cm³? Se divide el total entre una capa.', { r: '60 ÷ 12 = ?' }],
            ['60 entre 12 son 5: hacen falta cinco capas.', { c: 5, r: '5 capas = 60 cm³' }],
          ], 'Volumen = cubitos de una capa × número de capas. Capas = volumen ÷ una capa.'),
          xpHaz('dibujo', 'El piso de esta caja es de **3 por 3** cubitos. Apila capas hasta tener **36 cm³**.', { dib: capas(3, 3, 18, false), v: { c: 1 }, metas: { c: 4 }, alto: 240,
            manijas: [{ k: 'c', min: 1, max: 7, paso: 1, et: 'capas' }] }, 'Cada capa tiene 9 cm³ y $36 \\div 9 = 4$ capas.')]],
        'El peso y la gravedad': [['Paso a paso: cada instrumento',
          xpMira('dibujo', 'Repasemos despacio los **instrumentos**: cada uno mide una magnitud y usa sus propias unidades.', { dib: tres, v: { k: 0, s: 0, e: 0 }, alto: 220 }, [
            ['Cada instrumento sirve para medir una magnitud distinta.', {}],
            ['En la balanza, un queso queda parejo con pesas conocidas: eso da su masa.', { k: 1 }],
            ['En la probeta, el jugo sube hasta una raya: dice cuánto espacio ocupa.', { k: 2 }],
            ['El dinamómetro es un resorte con gancho que se estira según el jalón.', { s: 1 }],
            ['Ese jalón de la Tierra es el peso, y se escribe en newtons.', { k: 3 }],
            ['Para el largo, o longitud, está la regla; para el tiempo, el reloj.', { e: 1 }],
          ], 'Antes de escoger aparato, di qué buscas: materia, espacio, fuerza, largo o tiempo.'),
          xpHaz('hoja', 'Pon al margen el instrumento que usarías.', { modo: 'margen', rotulos: ['balanza', 'probeta', 'dinamómetro'], meta: [1, 2, 0], paras: [['Saber cuánta leche hay en un frasco'], ['Saber con qué fuerza cuelga una sandía'], ['Saber cuánta materia hay en un paquete de café']], pista: 'Primero di la magnitud de cada caso: espacio, fuerza o materia.' }, 'La leche en la probeta, la sandía en el dinamómetro y el café en la balanza.')],
        ['Paso a paso: calcular el peso',
          xpMira('dibujo', 'El peso se puede **calcular** sin resorte: se multiplica la masa por la **gravedad** del lugar, que se escribe **g**.', { dib: maleta, v: { g: 0, t: 0, l: 0, v: 0, r: '' }, alto: 228 }, [
            ['Peso es igual a masa multiplicada por g.', {}],
            ['g dice cuántos newtons jalan a cada kilogramo. Esta g no es el gramo.', { g: 1, r: 'g: newtons por cada kg' }],
            ['Una maleta de 20 kg en la Tierra: 20 por 10 son 200 N.', { t: 1, r: '20 × 10 = 200 N' }],
            ['En la Luna g es 1.6. Para 20 por 1.6, parte el 1.6 en 1 y 0.6.', { l: 1, r: '1.6 = 1 + 0.6' }],
            ['20 por 1 es 20. Para 20 por 0.6: 20 por 6 son 120, y corre el punto: 12.', { r: '20 y 12' }],
            ['Se suman: 20 más 12 son 32 N. Pesa mucho menos allá, con igual masa.', { v: 1, r: '20 + 12 = 32 N' }],
          ], 'Peso (N) = masa (kg) × g (N por cada kg). Con 1.6: la masa más 0.6 veces la masa.'),
          xpHaz('casillas', 'Un bulto de **25 kg**. En la Tierra g = 10 N por kg; en la Luna, 1.6.', { filas: [{ tex: 'peso en la Luna', r: '40 N' }, { tex: 'peso en la Tierra', r: '250 N' }], fichas: ['40 N', '250 N', '25 N', '2.5 N', '400 N'], pista: 'Multiplica los 25 kg por la g de cada lugar. Para 1.6, parte en 1 y 0.6.' }, '$25 \\cdot 1.6 = 25 + 15 = 40$ N y $25 \\cdot 10 = 250$ N.')]],
        'Más difícil: la misma masa, distinto peso': [['Paso a paso: dos lugares, una persona',
          xpMira('dibujo', 'Resolvamos un problema completo: **cuánto pesa** alguien en dos lugares y **qué pasa con su masa**.', { dib: dos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Una joven de 45 kg quiere saber su peso en la Tierra y en la Luna.', {}],
            ['En la Tierra: 45 por 10 son 450 N.', { a: 1 }],
            ['En la Luna es 45 por 1.6. Primero 45 por 1: son 45.', { b: 1 }],
            ['Luego 45 por 0.6: 45 por 6 es 270 y, corriendo el punto, 27.', { c: 1 }],
            ['Se suma: 45 más 27 son 72 N en la Luna.', { d: 1 }],
            ['¿Y su masa allá? Sigue siendo 45 kg: no perdió materia.', { e: 1 }],
          ], 'Calcula cada peso con su g. La masa se copia igual: no depende del lugar.'),
          xpHaz('casillas', 'Un niño de **15 kg** viaja a la Luna, donde g = 1.6 N por kg.', { filas: [{ tex: 'su peso allá', r: '24 N' }, { tex: 'su masa allá', r: '15 kg' }], fichas: ['24 N', '15 kg', '150 N', '9 N', '24 kg'], pista: 'Para el peso, multiplica por 1.6. Para la masa, piensa si cambió su materia.' }, 'Peso: $15 \\cdot 1.6 = 15 + 9 = 24$ N. Masa: los mismos 15 kg.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Tres **errores** que se repiten mucho. Casi siempre vienen de mezclar las palabras masa, peso y volumen.', { dib: malBien([['su peso es 3 kg', 'masa 3 kg, peso 30 N'], ['allá pierde materia', 'igual masa, menos peso'], ['volumen: 75 mL', '75 − 54 = 21 mL']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: decir en ciencias que algo «pesa 3 kilos».', { f1: 1 }],
            ['Los kilos miden la masa. El peso va en newtons: en la Tierra, unos 30 N.', {}],
            ['Error 2: creer que un ladrillo llevado a Marte tiene menos materia.', { f2: 1 }],
            ['La materia es la misma. Lo que cambia es el jalón de la gravedad: el peso.', {}],
            ['Como pesa menos, allá cuesta menos levantarlo con los mismos brazos.', {}],
            ['Error 3: tomar el nivel final de la probeta como volumen del objeto.', { f3: 1 }],
            ['Hay que restar el agua que ya estaba: 75 menos 54 son 21 mL.', {}],
          ], 'Kilos: masa. Newtons: peso. La masa no cambia al viajar y un volumen hundido es una resta.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['En Marte una roca tiene menos masa'], ['La masa de una roca es igual en Marte'], ['En la Luna una roca pesa menos'], ['El peso se mide en kilogramos']], pista: 'Separa la materia de la roca de la fuerza con que la jalan.' }, 'La masa se conserva y el peso baja donde la gravedad es menor; el peso va en newtons.')]],
      },
      practica: {
        'Paso a paso: sumar las pesas': ['medir-balanza-pesas'],
        'Paso a paso: leer la probeta': ['medir-dos-probetas'],
        'Paso a paso: restar para saber el volumen': ['medir-piedra-sube'],
        'Paso a paso: contar cubitos por capas': ['medir-caja-capas'],
        'Paso a paso: dos lugares, una persona': ['medir-roca-viaja', 'completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Masa es materia (balanza, kg), volumen es espacio (probeta, mL) y peso es fuerza (N): masa por g.',
    });
  }

  // =============================================================================================== 3 · gráficas de dos ejes
  {
    // Tabla de datos de una mata de fríjol.
    const tabla = (cab, filas) => (v, K) => {
      const alto = filas.length > 4 ? 26 : 32;
      let h = K.r(56, 12, 228, 28, v.c > 0.5 ? 'fg' : 'fa', 6) + K.t(110, 31, cab[0], '') + K.t(222, 31, cab[1], '');
      filas.forEach(([a, b], i) => {
        const y = 44 + i * alto;
        h += K.f(v.k - i, K.r(56, y, 228, alto - 4, R(v.h) === i + 1 ? 'fo' : 'fc', 5) + K.t(110, y + alto / 2 + 3, a, '') + K.t(222, y + alto / 2 + 3, b, ''));
      });
      return h + K.t(170, 194, v.r || '', 's to');
    };
    // Una recta con marcas cada v.s.
    const regleta = (v, K) => {
      let h = K.t(170, 24, 'una recta con marcas', 'ta') + K.l(20, 80, 322, 80, 'gr');
      for (let i = 0; i <= 6; i++) {
        const x = 30 + i * 46.5;
        h += K.l(x, 72, x, 88, 'lm') + K.f(v.o, K.t(x, 108, R(i * v.s), 's'));
      }
      h += K.f(v.p, K.c(216, 80, 7, 'fF'));
      h += K.f(v.o, K.t(170, 136, `cada paso vale ${R(v.s)}`, 'b tg'));
      return h + K.f(v.b, K.t(216, 56, `punto: ${R(4 * v.s)}`, 'tf'));
    };
    // Armar los ejes de una gráfica: la estatura según la edad.
    const arma = (v, K) => {
      const px = e => 70 + e / 10 * 240, py = c => 150 - c / 140 * 100;
      let h = K.l(70, 150, 318, 150, 'lm') + K.l(70, 150, 70, 46, 'lm');
      h += K.f(v.t, K.t(170, 18, 'La estatura según la edad', 'b'));
      h += K.f(v.x, K.t(200, 188, 'edad (años)', 'ta'));
      h += K.f(v.y, K.t(10, 38, 'estatura (cm)', 'tf', 'start'));
      h += K.f(v.n, [2, 4, 6, 8].map(e => K.l(px(e), 150, px(e), 155, 'lm') + K.t(px(e), 168, e, 's tm')).join('') + [40, 80, 120].map(c => K.l(70, py(c), 318, py(c), 'ls') + K.t(62, py(c) + 4, c, 's tm', 'end')).join(''));
      h += K.f(v.p, [[2, 86], [4, 101], [6, 115], [8, 127]].map(([e, c]) => K.c(px(e), py(c), 5, 'fa')).join(''));
      return h + K.f(v.k, VV.persona(300, 96, '', 'fg') + K.l(278, 66, 322, 112, 'lf gr') + K.l(322, 66, 278, 112, 'lf gr') + K.t(210, 94, 'no va en un eje', 's tf'));
    };
    // Poner un punto: primero a lo largo, después hacia arriba.
    const cometa = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 25, sy: 5, ex: 'segundo', ey: 'altura (m)' });
      let h = g.h;
      h += K.l(g.px(0), g.py(0), g.px(v.a), g.py(0), 'lg gr') + K.l(g.px(v.a), g.py(0), g.px(v.a), g.py(v.b), 'la gr');
      if (v.o > 0.5) h += K.c(g.px(v.a), g.py(v.b), 6.5, 'fF');
      return h + K.t(220, 18, v.r || '', 'b to');
    };
    const libre = (g) => (v, K) => {
      const q = plano(K, g);
      return q.h + K.l(q.px(v.x), q.py(0), q.px(v.x), q.py(v.y), 'la d') + K.l(q.px(0), q.py(v.y), q.px(v.x), q.py(v.y), 'la d');
    };
    const arrastra = (xm, ym, sx, sy) => [{ k: ['x', 'y'], min: [0, 0], max: [xm, ym], paso: [sx, sy], r: 11, en: v => [56 + v.x / xm * 250, 160 - v.y / ym * 118], de: (a, b) => [(a - 56) / 250 * xm, (160 - b) / 118 * ym] }];
    // Barras con líneas de 40 en 40.
    const lineas = (v, K) => {
      const Y = m => 165 - m / 120 * 130;
      let h = '';
      for (let m = 0; m <= 120; m += 40) h += K.l(48, Y(m), 320, Y(m), m ? 'ls' : 'lm') + K.t(40, Y(m) + 4, m, 's', 'end');
      [['enero', v.a], ['febrero', v.b], ['marzo', v.c]].forEach(([m, val], i) => {
        const x = 96 + i * 80;
        h += K.r(x - 22, Y(val), 44, 165 - Y(val), i === 1 ? 'fg' : 'fa', 3) + K.t(x, 182, m, 's');
        if (v.k >= i + 0.5) h += K.t(x, Y(val) - 7, [40, 60, 110][i], 'to');
      });
      return h + K.t(180, 16, v.r || '', 'ta');
    };
    // De la tabla a las barras (líneas de 10 en 10).
    const aBarras = (v, K) => {
      const Y = m => 165 - m * 2.4;
      let h = K.t(48, 44, 'botellas', 's tm');
      [['rojo', 35], ['azul', 20], ['verde', 45]].forEach(([n, q], i) => { h += K.r(8, 54 + i * 32, 82, 28, 'fc', 6) + K.t(49, 73 + i * 32, `${n}: ${q}`, 's'); });
      for (let m = 0; m <= 50; m += 10) h += K.l(142, Y(m), 326, Y(m), v.h > 0.5 && m ? 'lg' : m ? 'ls' : 'lm') + K.t(134, Y(m) + 4, m, 's', 'end');
      [['rojo', v.a, 'ff'], ['azul', v.b, 'fa'], ['verde', v.c, 'fo']].forEach(([n, val, cls], i) => {
        const x = 174 + i * 60;
        h += K.r(x - 18, Y(val), 36, 165 - Y(val), cls, 3) + K.t(x, 182, n, 's');
      });
      return h + K.t(170, 20, v.r || '', 'ta');
    };
    // Una sola barra para subir (líneas de 20 en 20).
    const unaBarra = (v, K) => {
      const Y = m => 150 - m * 1.1;
      let h = '';
      for (let m = 0; m <= 120; m += 20) h += K.l(60, Y(m), 300, Y(m), m ? 'ls' : 'lm') + K.t(50, Y(m) + 4, m, 's', 'end');
      return h + K.r(150, Y(v.h), 60, 150 - Y(v.h), 'ff', 3);
    };
    // La temperatura de una nevera: baja, se queda y sube.
    const nevera = (v, K) => {
      const g = plano(K, { xm: 6, sx: 1, ym: 12, sy: 2, ex: 'horas', ey: '°C' });
      return g.h + tramos(K, g, [[0, 10], [2, 4], [4, 4], [6, 8]], v.k) + K.t(200, 20, v.r || '', 'b ta');
    };
    // Dos restas: cuánto cambió y cuánto duró.
    const restas = (v, K) => {
      const tanque = (x, litros, hora, ver) => K.r(x - 34, 36, 68, 84, 'fc', 6) + K.f(ver, K.r(x - 32, 118 - litros * 3.4, 64, litros * 3.4, 'fa', 3) + K.t(x, 140, `${hora}: ${R(litros)} L`, ''));
      let h = tanque(90, v.a, '7 h', v.u) + tanque(250, v.b, '11 h', v.w) + K.ar(138, 80, 202, 80, 'lm');
      h += K.f(v.e, K.t(170, 20, 'final − comienzo', 'b tg'));
      return h + K.f(v.c, K.t(170, 170, 'cambió: 22 − 10 = 12 L', 'ta')) + K.f(v.d, K.t(170, 196, 'duró: 11 − 7 = 4 h', 'tg'));
    };
    // El estanque: cuánto sube en cada hora.
    const estanque = (v, K) => {
      const g = plano(K, { xmin: 2, xm: 7, sx: 1, ym: 4, sy: 1, ex: 'hora (p. m.)', ey: 'metros' });
      let h = g.h + K.l(g.px(2), g.py(1.4), g.px(7), g.py(3.4), 'la gr') + K.c(g.px(2), g.py(1.4), 5, 'fa') + K.c(g.px(7), g.py(3.4), 5, 'fa');
      h += K.f(v.v, K.l(g.px(7) + 4, g.py(1.4), g.px(7) + 4, g.py(3.4), 'lf gr') + K.t(g.px(7) - 4, g.py(2.1), '2 m', 'tf', 'end'));
      h += K.f(v.h, K.l(g.px(2), g.py(1.4), g.px(7), g.py(1.4), 'lg gr') + K.t(g.px(4.5), g.py(1.4) + 18, '5 horas', 's tg'));
      for (let i = 0; i < R(v.s); i++) h += K.l(g.px(2 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * i), 'lo d') + K.l(g.px(3 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * (i + 1)), 'lo gr');
      return h + K.t(210, 16, v.r || '', 's to');
    };

    xpDetalla('icf-cn-medir-3', {
      antes: [
        ['Desde cero: datos en una tabla',
          xpMira('dibujo', 'Empecemos por lo que se va a dibujar: los **datos**. Lo primero suele ser anotarlos en una **tabla** de filas y columnas.', { dib: tabla(['día', 'altura (cm)'], [[1, 3], [2, 5], [3, 6], [4, 9]]), v: { k: 0, h: 0, c: 0, r: '' }, alto: 200 }, [
            ['Un dato es algo que se anota al observar o al medir.', {}],
            ['Ana mide su mata de fríjol cada día y lo apunta en una tabla.', { k: 2 }],
            ['La primera columna dice el día; la segunda, la altura en centímetros.', { c: 1 }],
            ['Cada fila junta dos datos: el día 3 va con 6 cm.', { k: 4, c: 0, h: 3 }],
            ['La tabla sirve, pero un dibujo deja ver el cambio de un solo vistazo.', { h: 0, r: 'ahora: dibujar esos datos' }],
          ], 'En una tabla, cada fila une dos datos que van juntos.'),
          xpHaz('dibujo', 'Una tienda anotó las arepas vendidas. Marca la fila del **día en que se vendieron 21**.', { dib: tabla(['día', 'arepas'], [['lunes', 12], ['martes', 18], ['miércoles', 9], ['jueves', 21], ['viernes', 15]]), v: { k: 5, h: 1, c: 0, r: '' }, metas: { h: 4 }, alto: 244,
            manijas: [{ k: 'h', min: 1, max: 5, paso: 1, et: 'mueve la marca' }] }, 'La fila del jueves une ese día con 21 arepas.')],
        ['Desde cero: la escala',
          xpMira('dibujo', 'Una gráfica usa rectas con **marcas**. La **escala** es lo que vale cada paso de una marca a la siguiente.', { dib: regleta, v: { s: 1, o: 0, p: 0, b: 0 }, alto: 150 }, [
            ['En una gráfica hay rectas con marcas igual de separadas.', {}],
            ['Si cada paso vale 1, las marcas dicen 0, 1, 2, 3.', { o: 1 }],
            ['Pongamos un punto sobre la cuarta marca después del 0.', { p: 1 }],
            ['El mismo dibujo puede ir de 5 en 5: 0, 5, 10, 15.', { s: 5 }],
            ['O de 20 en 20. A lo que vale cada paso se le llama escala.', { s: 20 }],
            ['El punto no se movió, pero ahora vale 80 en vez de 4.', { b: 1 }],
          ], 'Antes de leer una gráfica, averigua cuánto vale cada paso.'),
          xpHaz('casillas', 'La primera marca es el 0. Pon el número que se pide, contando pasos después del 0.', { filas: [{ tex: 'de $10$ en $10$, paso $3$', r: '30' }, { tex: 'de $4$ en $4$, paso $5$', r: '20' }], fichas: ['30', '20', '13', '9', '25'], pista: 'Multiplica lo que vale un paso por los pasos que diste desde el cero.' }, '$3 \\cdot 10 = 30$ y $5 \\cdot 4 = 20$.')],
      ],
      luego: {
        'Desde cero: dos ejes': [['Paso a paso: armar los ejes',
          xpMira('dibujo', 'Armemos una gráfica completa. Las dos rectas que la sostienen se llaman **ejes**, y cada una lleva algo distinto.', { dib: arma, v: { t: 0, x: 0, y: 0, k: 0, n: 0, p: 0 }, alto: 196 }, [
            ['Vamos a dibujar la estatura de un niño según su edad.', {}],
            ['Arriba va el título: dice de qué trata la gráfica.', { t: 1 }],
            ['Abajo va lo que se escoge para medir: la edad, en años.', { x: 1 }],
            ['A la izquierda va lo que resulta al medir: la estatura, en centímetros.', { y: 1 }],
            ['El niño no es un número con unidad: no va en ninguno de los ejes.', { k: 1 }],
            ['Al final se ponen números en pasos iguales y los puntos de los datos.', { k: 0, n: 1, p: 1 }],
          ], 'Título arriba; abajo lo que se escoge, a la izquierda lo que se mide; cada eje con su unidad.'),
          xpHaz('hoja', 'Vas a graficar una caminata. Pon al margen dónde va cada cosa.', { modo: 'margen', rotulos: ['en ningún eje', 'eje de abajo', 'eje de la izquierda'], meta: [2, 1, 0], paras: [['Los kilómetros que lleva recorridos'], ['Las horas que han pasado'], ['El nombre de la persona que camina']], pista: 'Una cosa la escoges para saber cuándo medir, otra la mides y otra no es una cantidad.' }, 'Las horas abajo, los kilómetros a la izquierda y el nombre en ningún eje.')]],
        'Leer un punto y una barra': [['Paso a paso: poner un punto',
          xpMira('dibujo', 'Ahora al revés: tienes un **dato** y quieres **ubicarlo**. Son dos movimientos, siempre en el mismo orden.', { dib: cometa, v: { a: 0, b: 0, o: 0, r: '' }, alto: 204 }, [
            ['Dato: a los 3 segundos, una cometa va a 15 metros de altura.', {}],
            ['Empezamos en la esquina, donde los dos ejes marcan 0.', { o: 1 }],
            ['Primero caminamos por el eje de abajo hasta el 3.', { a: 3 }],
            ['Después subimos. Cada línea vale 5: una es 5 y dos son 10.', { b: 10 }],
            ['La tercera línea es 15. Allí queda el punto.', { b: 15 }],
            ['Se escribe (3, 15): primero el de abajo y después el de la izquierda.', { r: '(3, 15)' }],
          ], 'Primero a lo largo del eje de abajo, después hacia arriba. Se escribe (abajo, izquierda).'),
          xpHaz('dibujo', 'En el segundo **7**, un ave volaba a **10 m** de altura. Arrastra el punto a ese dato.', { dib: libre({ xm: 8, sx: 1, ym: 16, sy: 2, ex: 'segundo', ey: 'altura (m)' }), v: { x: 0, y: 0 }, metas: { x: 7, y: 10 }, alto: 204,
            manijas: arrastra(8, 16, 1, 2) }, 'Siete a lo largo y diez hacia arriba: el punto (7, 10).')],
        ['Paso a paso: leer entre líneas',
          xpMira('dibujo', 'Muchas barras no terminan justo en una línea. Hay que mirar **qué parte del paso** alcanzan.', { dib: lineas, v: { a: 0, b: 0, c: 0, k: 0, r: '' }, alto: 190 }, [
            ['Aquí las líneas van de 40 en 40: 0, 40, 80 y 120.', { r: 'pasos de 40' }],
            ['La barra de enero toca justo una línea: vale 40.', { a: 40, k: 1, r: 'enero: 40' }],
            ['La de febrero queda a mitad de camino entre 40 y 80.', { b: 60, r: 'a mitad entre 40 y 80' }],
            ['La mitad de un paso de 40 es 20: febrero vale 40 más 20, o sea 60.', { k: 2, r: '40 + 20 = 60' }],
            ['Un cuarto es 1 de 4 partes iguales del paso: aquí 10. Marzo sube tres cuartos.', { c: 110, r: 'tres cuartos: 3 × 10 = 30' }],
            ['Marzo vale 80 más 30: son 110.', { k: 3, r: '80 + 30 = 110' }],
            ['¿Cuánto más es marzo que enero? Se resta: 110 menos 40 son 70.', { r: '110 − 40 = 70 más' }],
          ], 'Línea de abajo + la parte del paso que falta. «Cuánto más» se responde restando.'),
          xpHaz('casillas', 'Un **cuarto** es una de cuatro partes iguales del paso. Pon cada lectura.', { filas: [{ tex: 'a mitad entre $30$ y $40$', r: '35' }, { tex: 'a un cuarto, de $200$ a $300$', r: '225' }], fichas: ['35', '225', '70', '250', '275'], pista: 'Calcula cuánto mide el paso, parte esa cantidad y súmala a la línea de abajo.' }, '$30 + 5 = 35$; y un cuarto de 100 son 25: $200 + 25 = 225$.')],
        ['Paso a paso: de la tabla a las barras',
          xpMira('dibujo', 'También se hace el camino contrario: de una **tabla** a una gráfica de **barras**. La altura de cada barra es su número.', { dib: aBarras, v: { a: 0, b: 0, c: 0, h: 0, r: '' }, alto: 190 }, [
            ['La tabla trae las botellas que recogió cada grupo.', { r: 'de la tabla a la gráfica' }],
            ['Antes de dibujar, mira las líneas: aquí van de 10 en 10.', { h: 1, r: 'cada línea vale 10' }],
            ['El grupo rojo juntó 35: la barra llega a mitad entre 30 y 40.', { a: 35, h: 0 }],
            ['El azul juntó 20: su barra toca justo la línea del 20.', { b: 20 }],
            ['El verde juntó 45: mitad de camino entre 40 y 50.', { c: 45 }],
            ['Al final revisa barra por barra contra la tabla.', { r: 'tabla y barras coinciden' }],
          ], 'Mira cuánto vale cada línea y sube cada barra hasta su número, aunque quede entre dos líneas.'),
          xpHaz('dibujo', 'El grupo naranja juntó **90** botellas. Sube su barra hasta ese número.', { dib: unaBarra, v: { h: 0 }, metas: { h: 90 }, alto: 230,
            manijas: [{ k: 'h', min: 0, max: 120, paso: 5, et: 'altura de la barra', rot: () => '' }] }, '90 queda a mitad de camino entre las líneas de 80 y 100.')]],
        'Sube, quieto o baja': [['Paso a paso: contar la historia',
          xpMira('dibujo', 'Con la **forma** de la línea se cuenta qué pasó, **tramo por tramo**. Un tramo es un pedazo de la línea.', { dib: nevera, v: { k: 0, r: '' }, alto: 204 }, [
            ['Una gráfica se lee de izquierda a derecha, como una historia.', {}],
            ['Esta es la temperatura dentro de una nevera durante seis horas.', { r: 'una nevera' }],
            ['Primer tramo: la línea baja. La temperatura disminuye: se enfría.', { k: 1, r: 'baja: se enfría' }],
            ['Segundo tramo: va horizontal. Pasa el tiempo y la temperatura no cambia.', { k: 2, r: 'horizontal: no cambia' }],
            ['Tercer tramo: sube. La temperatura aumenta: algo la calienta.', { k: 3, r: 'sube: se calienta' }],
            ['Horizontal no quiere decir cero: aquí se quedó en 4 grados.', { r: 'se quedó en 4 °C' }],
          ], 'Mira primero qué mide el eje izquierdo; luego di si en cada tramo sube, baja o no cambia.'),
          xpHaz('hoja', 'La gráfica muestra los **litros** de un tanque. Pon qué pasa en cada tramo.', { modo: 'margen', rotulos: ['se vacía', 'se llena', 'no entra ni sale'], meta: [2, 1, 0], paras: [['Tramo 1: la línea va horizontal'], ['Tramo 2: la línea sube'], ['Tramo 3: la línea baja']], pista: 'El eje izquierdo son litros: piensa qué les pasa a los litros en cada forma.' }, 'Horizontal: los litros no cambian. Sube: se llena. Baja: se vacía.')]],
        'Qué tan rápido': [['Paso a paso: cuánto sube por hora',
          xpMira('dibujo', 'Hagamos la cuenta completa con **decimales**: cuánto subió el agua, cuánto tiempo pasó y cuánto sube **en cada hora**.', { dib: estanque, v: { v: 0, h: 0, s: 0, r: '' }, alto: 204 }, [
            ['Un estanque marca 1.4 m a las 2 p. m. y 3.4 m a las 7 p. m.', {}],
            ['Cuánto subió: 3.4 menos 1.4 son 2 metros.', { v: 1, r: '3.4 − 1.4 = 2 m' }],
            ['Cuánto tiempo pasó: 7 menos 2 son 5 horas.', { h: 1, r: '7 − 2 = 5 horas' }],
            ['Para saber lo de una hora, se reparten los 2 metros en 5 partes iguales.', { s: 5, r: '2 ÷ 5' }],
            ['2 metros son 20 décimas, y 20 entre 5 son 4 décimas: 0.4 m.', { r: '20 décimas ÷ 5 = 4 décimas' }],
            ['El agua sube 0.4 m cada hora. Comprueba: 5 veces 0.4 son 2.', { r: '0.4 m por hora' }],
          ], 'Rapidez = lo que sube ÷ el tiempo que pasó. Las dos cantidades salen de restar final menos comienzo.'),
          xpHaz('casillas', 'Un río pasa de **1 m** a **2.5 m** entre las 3 y las 6 de la tarde.', { filas: [{ tex: 'cuánto subió', r: '1.5 m' }, { tex: 'cuánto sube por hora', r: '0.5 m' }], fichas: ['1.5 m', '0.5 m', '3.5 m', '4.5 m', '0.2 m'], pista: 'Resta los niveles, cuenta las horas y reparte. Piensa en décimas.' }, '$2.5 - 1 = 1.5$ m en 3 horas: $1.5 \\div 3 = 0.5$ m por hora.')]],
        'Más difícil: comparar dos líneas': [['Errores al leer gráficas',
          xpMira('dibujo', 'Antes del examen, mira los **errores** más comunes al leer una gráfica. Casi todos vienen de leer con afán.', { dib: malBien([['mirar abajo otra vez', 'mirar a la izquierda'], ['horizontal = cero', 'horizontal = no cambia'], ['cada línea vale 1', 'mirar los números'], ['subió 6 en 3 h: 6', '6 ÷ 3 = 2 por hora']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: entrar por abajo y volver a leer la respuesta en ese mismo eje.', { f1: 1 }],
            ['Se entra por abajo, se sube hasta la línea y se lee a la izquierda.', {}],
            ['Error 2: creer que un tramo horizontal vale cero.', { f2: 1 }],
            ['Horizontal solo dice que el valor no cambia durante ese rato.', {}],
            ['Error 3: suponer que cada línea vale 1 sin mirar los números.', { f3: 1 }],
            ['Error 4: dar todo lo que subió como rapidez, sin repartirlo en el tiempo.', { f4: 1 }],
          ], 'Entra por un eje y sal por el otro, mira la escala y, para la rapidez, divide entre el tiempo.'),
          xpHaz('hoja', 'Una gráfica muestra las ventas de cada mes. Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El mes se busca abajo y lo vendido se lee a la izquierda'], ['Un tramo horizontal indica que no se vendió nada'], ['Cada eje dice qué muestra y en qué unidad'], ['El mes se lee en el eje de la izquierda']], pista: 'Recuerda qué va en cada eje y qué cuenta una línea que no sube ni baja.' }, 'El mes va abajo y las ventas a la izquierda; cada eje se rotula. Horizontal es igual venta, no cero.')]],
      },
      practica: {
        'Paso a paso: poner un punto': ['medir-punto-corrido', 'medir-cruce-lineas'],
        'Paso a paso: leer entre líneas': ['medir-lluvia-barras'],
        'Paso a paso: contar la historia': ['medir-tanque-historia'],
        'Paso a paso: cuánto sube por hora': ['medir-globo-doble', 'completa-solucion'],
        'Errores al leer gráficas': ['caza-error'],
      },
      previo: {
        'Qué tan rápido': [['Desde cero: dos restas',
          xpMira('dibujo', 'Para saber **qué tan rápido** cambia algo hay que saber dos cosas: **cuánto cambió** y **cuánto tiempo** pasó.', { dib: restas, v: { a: 0, b: 0, u: 0, w: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Miremos un tanque de agua en dos momentos del día.', {}],
            ['A las 7 tenía 10 litros.', { u: 1, a: 10 }],
            ['A las 11 tenía 22 litros.', { w: 1, b: 22 }],
            ['Primera resta, cuánto cambió: 22 menos 10 son 12 litros.', { c: 1 }],
            ['Segunda resta, cuánto duró: 11 menos 7 son 4 horas.', { d: 1 }],
            ['En las dos restas va primero el final y después el comienzo.', { e: 1 }],
          ], 'Cambio = valor final − valor inicial. Tiempo = hora final − hora inicial.'),
          xpHaz('casillas', 'Resta final menos comienzo.', { filas: [{ tex: 'subió de $14$ a $23$ m', r: '9 m' }, { tex: 'duró de las $2$ a las $8$', r: '6 h' }], fichas: ['9 m', '6 h', '37 m', '10 h', '4 h'], pista: 'En cada caso, quita el valor del comienzo al del final.' }, '$23 - 14 = 9$ m y $8 - 2 = 6$ horas.')]],
      },
      cierre: 'Abajo lo que se escoge y a la izquierda lo que se mide. Mira la escala; la forma cuenta la historia y la rapidez se reparte.',
    });
  }

  // ====================================================================================== 4 · directa, inversa y al cuadrado
  {
    // Boletas de cine y lo que cuestan.
    const boletas = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += K.r(26 + i * 74, 48, 66, 40, 'fg', 8) + K.t(59 + i * 74, 73, 'boleta', 's');
      if (n) h += K.t(170, 124, `${n} ${n === 1 ? 'boleta' : 'boletas'}`, '') + K.t(170, 158, `${n * 8} mil pesos`, 'B ta');
      return h;
    };
    // Antes y después: cuántas veces.
    const veces = (v, K) => {
      const col = (x, n, val, cls) => K.r(x - 36, 150 - val * 3.6, 72, val * 3.6, cls, 5) + K.t(x, 142 - val * 3.6, R(val), 'b') + K.t(x, 170, n, 's tm');
      return K.t(170, 18, v.r, 'ta') + col(100, 'antes', v.a, 'fa') + col(240, 'después', v.b, 'fg') + K.l(40, 150, 300, 150, 'lm') + K.ar(148, 120, 192, 120, 'lm');
    };
    // Tabla de lapiceros y precios.
    const lapiceros = (v, K) => {
      let h = K.t(8, 73, 'lapiceros', 's ta', 'start') + K.t(8, 117, 'miles', 's tg', 'start');
      [[4, '10', 1, 1], [1, '2.5', 2, 2], [6, '15', 3, 3], [8, '20', 4, 4]].forEach(([n, p, kn, kp], i) => {
        const x = 108 + i * 58;
        h += K.r(x - 26, 50, 52, 36, 'fa', 6) + K.r(x - 26, 94, 52, 36, 'fg', 6) + K.f(v.k - kn + 1, K.t(x, 74, n, '')) + K.f(v.k - kp + 1, K.t(x, 118, p, ''));
      });
      return h + K.t(170, 24, 'tabla de precios', 's tm') + K.t(170, 164, v.r || '', 'b to');
    };
    // Gráfica de una relación directa: kilos de yuca.
    const yuca = (v, K) => {
      const g = plano(K, { xm: 10, sx: 1, ym: 30, sy: 5, ex: 'kilos', ey: 'miles' });
      const pt = (a, b, f) => K.f(f, K.l(g.px(a), g.py(0), g.px(a), g.py(b), 'lm d') + K.l(g.px(0), g.py(b), g.px(a), g.py(b), 'lm d') + K.c(g.px(a), g.py(b), 6, 'fF'));
      return g.h + K.f(v.l, K.l(g.px(0), g.py(0), g.px(10), g.py(30), 'la gr')) + pt(5, 15, v.a) + pt(1, 3, v.b) + pt(9, 27, v.c) + K.t(210, 18, v.r || '', 's to');
    };
    const precioLibre = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 35, sy: 7, ex: 'kilos', ey: 'miles' });
      return g.h + K.c(g.px(4), g.py(14), 6, 'fa') + K.t(g.px(4) - 10, g.py(14) - 8, '4 kg: 14', 's ta', 'end') + K.l(g.px(6), g.py(0), g.px(6), g.py(35), 'lg d');
    };
    // Un total fijo que se reparte entre n personas.
    const taxi = (v, K) => {
      const n = Math.max(1, R(v.n)), w = 288 / n;
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += VV.persona(26 + w * (i + 0.5), 56, '', 'fa') + K.r(26 + i * w + 1, 80, w - 2, 36, 'fg', 5) + K.t(26 + w * (i + 0.5), 104, `${R(24 / n)} mil`, 's');
      return h + K.cota(26, 130, 314, 130, 'total fijo: 24 mil', 'tm') + K.t(170, 172, v.e || '', 'b to');
    };
    // El trabajo como un rectángulo de casillas: máquinas × horas.
    const trabajo = (v, K) => {
      const a = R(v.a), alto = 60 / a;
      let h = '';
      for (let c = 0; c < a; c++) for (let r = 0; r < alto; r++) h += K.r(24 + c * 28, 14 + r * 11, 25, 9, v.k >= 0.5 ? (v.k >= 1.5 && !c && !r ? 'fF' : 'fa') : 'fc', 2);
      h += K.t(108, 192, 'máquinas →', 's tm');
      h += K.f(v.k, K.t(268, 52, `máquinas: ${a}`, 'ta') + K.t(268, 80, a === 6 || v.k >= 3.5 ? `horas: ${alto}` : 'horas: ?', 'tg'));
      return h + K.f(v.k - 2, K.t(268, 120, 'total: 60', 'b to'));
    };
    // Un número al cuadrado como un cuadrado de puntos.
    const puntos = (v, K) => {
      const n = Math.max(1, R(v.n)), c = Math.min(22, 128 / n);
      let h = '';
      for (let i = 0; i < n * n; i++) h += K.c(40 + (i % n) * c + c / 2, 24 + Math.floor(i / n) * c + c / 2, Math.min(7, c * 0.34), 'fa');
      h += K.t(254, 62, `${n}² = ${n} × ${n}`, 'b ta');
      h += K.f(v.k, K.t(254, 94, `= ${n * n}`, 'B to'));
      if (R(v.k) === 2) h += K.t(254, 128, '5 × 2 = 10: el doble', 's tf');
      return h + K.t(104, 172, n === 1 ? '1 fila de 1' : `${n} filas de ${n}`, 's tm');
    };
    // La canica que baja por una rampa: 2 · t².
    const rampa = (v, K) => {
      const P = d => [30 + d / 32 * 288, 44 + d / 32 * 120];
      let h = K.l(30, 54, 318, 174, 'gr') + K.l(30, 174, 318, 174, 'lm') + K.c(30, 44, 7, 'fc');
      [[2, '1 s: 2 m', 'start', 8, -8], [8, '2 s: 8 m', 'start', 8, -8], [18, '3 s: 18 m', 'start', 8, -8], [32, '4 s: 32 m', 'end', -4, 32]].forEach(([d, t, a, dx, dy], i) => {
        const [x, y] = P(d);
        h += K.f(v.k - i, K.c(x, y, 7, 'fa') + (i < 3 ? K.t(x + dx, y + dy, t, 's', a) : ''));
      });
      const [x, y] = P(v.b);
      return h + K.c(x, y, 8, 'fF') + K.t(14, 200, v.r || '', 'to', 'start');
    };
    // La frenada de una moto a dos rapideces.
    const frenar = (v, K) => {
      let h = K.t(10, 24, 'a 30 km/h', 's ta', 'start') + K.t(10, 86, 'a 90 km/h', 's tf', 'start');
      h += VV.carro(46, 62, { w: 44, tono: 'fa' }) + VV.carro(46, 124, { w: 44, tono: 'ff' }) + K.l(78, 62, 320, 62, 'ls') + K.l(78, 124, 320, 124, 'ls');
      h += K.f(v.a, K.r(78, 48, 25, 12, 'fa', 3) + K.t(110, 58, '6 m', '', 'start'));
      h += K.f(v.b, K.r(78, 110, 225, 12, 'ff', 3) + K.t(190, 104, '54 m', 'tf'));
      h += K.f(v.u, K.l(153, 100, 153, 134, 'lg d gr') + K.t(153, 144, '18 m: no', 's tg'));
      return h + K.f(v.k, K.t(170, 164, 'rapidez: 90 ÷ 30 = 3 veces', 's')) + K.f(v.k - 1, K.t(170, 182, 'distancia: 3² = 9 veces', 's')) + K.f(v.b, K.t(170, 200, '9 × 6 = 54 m', 'to'));
    };

    xpDetalla('icf-cn-medir-4', {
      antes: [
        ['Desde cero: cantidades que van juntas',
          xpMira('dibujo', 'Una **cantidad** es algo que se cuenta o se mide. En ciencias interesa saber cómo **dos** de ellas cambian **juntas**.', { dib: boletas, v: { n: 0, r: 'dos cantidades' }, alto: 176 }, [
            ['Por ejemplo: las boletas de cine, los kilos de arroz o las horas de estudio.', {}],
            ['Muchas veces dos van juntas. Una boleta de cine cuesta 8 mil pesos.', { n: 1 }],
            ['Dos boletas cuestan 16 mil.', { n: 2 }],
            ['Cuatro boletas cuestan 32 mil: cambia una y cambia la otra.', { n: 4 }],
            ['A esa manera de ir juntas se le llama relación.', { r: 'boletas y pesos: una relación' }],
          ], 'Una relación dice qué le pasa a una cantidad cuando cambia la otra.'),
          xpHaz('casillas', 'Un pasaje de bus vale **3 mil** pesos. Pon lo que se paga.', { filas: [{ tex: '$3$ pasajes', r: '9 mil' }, { tex: '$5$ pasajes', r: '15 mil' }], fichas: ['9 mil', '15 mil', '6 mil', '8 mil', '12 mil'], pista: 'Se paga el valor de un pasaje tantas veces como pasajes haya.' }, '$3 \\cdot 3 = 9$ mil y $5 \\cdot 3 = 15$ mil.')],
        ['Desde cero: doble, mitad y veces',
          xpMira('dibujo', 'Para describir un cambio se usan palabras como **doble**, **mitad** o **triple**. Todas dicen **por cuánto** se multiplicó o dividió.', { dib: veces, v: { a: 6, b: 6, r: 'comparar antes y después' }, alto: 180 }, [
            ['El doble es dos veces: se multiplica por 2. Ese 2 se llama factor.', { b: 12, r: '6 × 2 = 12: el doble' }],
            ['La mitad es partir en dos: se divide entre 2.', { a: 12, b: 6, r: '12 ÷ 2 = 6: la mitad' }],
            ['El triple es tres veces: se multiplica por 3.', { a: 5, b: 15, r: '5 × 3 = 15: el triple' }],
            ['La tercera parte es dividir entre 3.', { a: 15, b: 5, r: '15 ÷ 3 = 5: un tercio' }],
            ['Para saber cuántas veces creció algo, divide el nuevo entre el de antes.', { a: 7, b: 28, r: 'de 7 a 28, ¿cuántas veces?' }],
            ['28 entre 7 es 4: creció 4 veces.', { r: '28 ÷ 7 = 4 veces' }],
            ['El resultado de dividir se llama cociente; el de multiplicar, producto.', { r: 'cociente (÷) y producto (×)' }],
          ], 'Veces que creció = valor nuevo ÷ valor de antes.'),
          xpHaz('casillas', 'Usa doble, mitad y división.', { filas: [{ tex: 'el doble de $35$', r: '70' }, { tex: 'la mitad de $90$', r: '45' }, { tex: 'veces: de $6$ a $30$', r: '5' }], fichas: ['70', '45', '5', '24', '180', '37'], pista: 'Doble multiplica, mitad divide y para las veces divide el nuevo entre el de antes.' }, '$35 \\cdot 2 = 70$, $90 \\div 2 = 45$ y $30 \\div 6 = 5$ veces.')],
      ],
      luego: {
        'Directa': [['Paso a paso: completar una tabla',
          xpMira('dibujo', 'En una relación **directa** con precios, la llave es saber cuánto vale **una sola** unidad. Con eso se llena toda la tabla.', { dib: lapiceros, v: { k: 0, r: '' }, alto: 176 }, [
            ['La tabla pone arriba cuántos lapiceros y abajo cuántos miles de pesos.', {}],
            ['Dato conocido: 4 lapiceros cuestan 10 mil.', { k: 1 }],
            ['Primero, el precio de uno: 10 entre 4 es 2.5 mil.', { k: 2, r: '10 ÷ 4 = 2.5' }],
            ['Para 6 lapiceros: 6 veces 2.5 son 15 mil.', { k: 3, r: '6 × 2.5 = 15' }],
            ['Al revés, ¿cuántos compro con 20 mil? Cuántas veces cabe 2.5 en 20.', { r: '20 ÷ 2.5 = ?' }],
            ['Cabe 8 veces: con 20 mil se compran 8 lapiceros.', { k: 4, r: '20 ÷ 2.5 = 8' }],
          ], 'Precio de uno = precio ÷ cantidad. Para hallar el precio multiplicas; para hallar la cantidad, divides.'),
          xpHaz('casillas', '**5** cuadernos iguales cuestan **30 mil**. Completa.', { filas: [{ tex: 'un cuaderno cuesta', r: '6 mil' }, { tex: '$8$ cuadernos cuestan', r: '48 mil' }, { tex: 'cuadernos con $12$ mil', r: '2' }], fichas: ['6 mil', '48 mil', '2', '5 mil', '38 mil', '4'], pista: 'Halla primero el precio de uno. Después decide si toca multiplicar o dividir.' }, '$30 \\div 5 = 6$; $8 \\cdot 6 = 48$; $12 \\div 6 = 2$.')],
        ['Paso a paso: primero una unidad',
          xpMira('dibujo', 'La misma idea vista en una **gráfica**. Para un precio nuevo se dan dos pasos: **uno** y luego **todos**.', { dib: yuca, v: { a: 0, b: 0, c: 0, l: 0, r: '' }, alto: 204 }, [
            ['En una relación directa, el precio de un kilo nunca cambia.', { r: 'mismo precio por kilo' }],
            ['5 kilos de yuca cuestan 15 mil pesos.', { a: 1, r: '5 kg: 15 mil' }],
            ['Paso uno, el valor de un kilo: 15 entre 5 son 3 mil.', { b: 1, r: '15 ÷ 5 = 3' }],
            ['Paso dos, para 9 kilos: 9 veces 3 mil, o sea 27 mil.', { c: 1, r: '9 × 3 = 27' }],
            ['En la gráfica, esos puntos quedan en una recta que sale del 0.', { l: 1, r: 'recta que sale de (0, 0)' }],
            ['La recta sirve de control: un precio bien calculado cae sobre ella.', { r: 'todos sobre la recta' }],
          ], 'Dos pasos: divide para hallar el valor de uno y multiplica por la cantidad que quieres.'),
          xpHaz('dibujo', '**4** kilos de papaya cuestan **14 mil**. Sube el punto al precio de **6** kilos.', { dib: precioLibre, v: { y: 7 }, metas: { y: 21 }, alto: 204,
            manijas: [{ k: 'y', min: 0, max: 35, paso: 0.5, r: 11, rot: v => String(v.y), en: v => [56 + 6 / 8 * 250, 160 - v.y / 35 * 118], de: (a, b) => (160 - b) / 118 * 35 }] }, 'Un kilo: $14 \\div 4 = 3.5$ mil. Seis kilos: $6 \\cdot 3.5 = 21$ mil.')]],
        'Inversa': [['Paso a paso: ¿hay algo fijo que repartir?',
          xpMira('dibujo', 'Para **reconocer** una relación inversa, busca un **total que no cambia** y que se reparte.', { dib: taxi, v: { n: 1, r: 'un taxi cuesta 24 mil', e: '' }, alto: 184 }, [
            ['La pregunta clave es: ¿hay un total fijo que se reparte?', {}],
            ['Si viaja 1 persona, paga los 24 mil completos.', { e: '1 × 24 = 24' }],
            ['Si viajan 2, cada una paga 12 mil.', { n: 2, e: '2 × 12 = 24' }],
            ['Si viajan 4, cada una paga 6 mil: más gente, parte más pequeña.', { n: 4, e: '4 × 6 = 24' }],
            ['Personas por parte siempre da 24: esa relación es inversa.', { r: 'producto fijo: inversa' }],
            ['Boletas y dinero no reparten nada fijo: crecen juntos. No es inversa.', { r: '¿crecen juntas? no es inversa' }],
          ], 'Inversa: al duplicar una, la otra queda a la mitad, porque se reparte algo fijo.'),
          xpHaz('hoja', 'Toca las **dos** parejas inversas.', { modo: 'toca', meta: [0, 2], paras: [['Grifos iguales abiertos y minutos para llenar una alberca'], ['Mangos comprados y dinero que se paga'], ['Páginas leídas cada día y días para acabar un libro'], ['Pasos dados y distancia caminada']], pista: 'Duplica la primera cosa e imagina si la segunda sube o baja.' }, 'Con el doble de grifos o de páginas diarias se tarda la mitad: la alberca y el libro son fijos.')],
        ['Paso a paso: el trabajo total',
          xpMira('dibujo', 'En problemas de **obras** y **tiempos**, lo fijo es el **trabajo total**: trabajadores multiplicados por tiempo.', { dib: trabajo, v: { a: 6, k: 0 }, alto: 196 }, [
            ['Un trabajo se puede ver como un rectángulo lleno de casillas.', {}],
            ['6 máquinas iguales trabajan 10 horas: 6 columnas de 10 casillas.', { k: 1 }],
            ['Cada casilla es lo que hace una máquina durante una hora.', { k: 2 }],
            ['En total son 6 por 10: 60 casillas de trabajo.', { k: 3 }],
            ['Con 4 máquinas, las mismas 60 casillas se acomodan en 4 columnas.', { a: 4 }],
            ['60 entre 4 son 15 horas: menos máquinas, más horas.', { k: 4 }],
          ], 'Trabajo total = cantidad × tiempo. El tiempo nuevo = trabajo total ÷ cantidad nueva.'),
          xpHaz('casillas', '**3** bombas iguales vacían un pozo en **8** horas.', { filas: [{ tex: 'trabajo total', r: '24' }, { tex: 'horas con $6$ bombas', r: '4 h' }], fichas: ['24', '4 h', '16 h', '11', '48 h'], pista: 'Multiplica bombas por horas y reparte ese total entre las bombas nuevas.' }, '$3 \\cdot 8 = 24$ y $24 \\div 6 = 4$ horas: el doble de bombas, la mitad del tiempo.')]],
        'Al cuadrado': [['Paso a paso: una caída al cuadrado',
          xpMira('dibujo', 'Hay distancias que crecen con el **cuadrado del tiempo**: se multiplica el tiempo por sí mismo y luego por un número fijo.', { dib: rampa, v: { k: 0, b: 0, r: '' }, alto: 208 }, [
            ['Una canica se suelta desde arriba en una rampa larga y pareja.', {}],
            ['Al cabo de 1 segundo ha avanzado 2 metros.', { k: 1, b: 2, r: '2 × 1² = 2' }],
            ['A los 2 segundos no lleva 4: lleva 8, porque 2² es 4 y 2 por 4 es 8.', { k: 2, b: 8, r: '2 × 2² = 8' }],
            ['A los 3 segundos: 3² es 9, y 2 por 9 son 18 metros.', { k: 3, b: 18, r: '2 × 3² = 18' }],
            ['A los 4 segundos: 2 por 16, o sea 32 metros.', { k: 4, b: 32, r: '4 s: 2 × 4² = 32 m' }],
            ['Cada segundo avanza más que el anterior: 2, luego 6, 10 y 14 metros.', { r: 'tramos: 2, 6, 10, 14 m' }],
          ], 'Distancia = número fijo × tiempo². El número fijo se saca del caso de 1 segundo.'),
          xpHaz('casillas', 'En otra rampa, la canica avanza **3 m** en 1 s y la distancia crece con el cuadrado del tiempo.', { filas: [{ tex: 'en $2$ s', r: '12 m' }, { tex: 'en $4$ s', r: '48 m' }], fichas: ['12 m', '48 m', '6 m', '24 m', '9 m'], pista: 'Primero el tiempo por sí mismo; después, por los metros del primer segundo.' }, '$3 \\cdot 2^2 = 12$ m y $3 \\cdot 4^2 = 48$ m.')]],
        'Más difícil: reconocer sin saber el tema': [['Paso a paso: cuántas veces creció',
          xpMira('dibujo', 'A veces no dan la fórmula: dan **un caso** y piden **otro**. Se resuelve mirando **cuántas veces** creció la primera cantidad.', { dib: frenar, v: { a: 0, k: 0, b: 0, u: 0 }, alto: 206 }, [
            ['A 30 km/h, o 30 kilómetros por hora, una moto frena en 6 m. ¿Y a 90?', { a: 1 }],
            ['Dato clave: la distancia de frenado crece con el cuadrado de la rapidez.', {}],
            ['Paso 1: ¿cuántas veces creció la rapidez? 90 entre 30 es 3.', { k: 1 }],
            ['Paso 2: la distancia crece ese número al cuadrado: 3² es 9.', { k: 2 }],
            ['Paso 3: multiplica la distancia conocida: 9 por 6 son 54 m.', { b: 1 }],
            ['Si fuera directa serían solo 18 m. Por eso importa saber el tipo.', { u: 1 }],
          ], 'Al cuadrado: halla las veces, elévalas al cuadrado y multiplica la cantidad conocida.'),
          xpHaz('casillas', 'Otra moto frena en **3 m** a 20 km/h. Ahora va a **100 km/h**.', { filas: [{ tex: 'veces la rapidez', r: '5' }, { tex: 'ahora frena en', r: '75 m' }], fichas: ['5', '75 m', '15 m', '25', '80 m'], pista: 'Divide las rapideces, multiplica ese número por sí mismo y úsalo con los 3 metros.' }, '$100 \\div 20 = 5$ veces; $5^2 = 25$ y $25 \\cdot 3 = 75$ m.')],
        ['Errores al reconocer relaciones',
          xpMira('dibujo', 'Tres **errores** que cambian por completo la respuesta. Antes de calcular, pregúntate qué **tipo** de relación es.', { dib: malBien([['mitad: 9 ÷ 2 días', 'mitad: 9 × 2 = 18 días'], ['todo lo que sube', 'directa: doble y doble'], ['6² = 12', '6² = 36']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: con la mitad de la gente, dividir también el tiempo.', { f1: 1 }],
            ['10 obreros tardan 9 días. Con 5, la mitad, tardan el doble: 18 días.', {}],
            ['Error 2: creer que todo lo que crece es directo.', { f2: 1 }],
            ['Un taxi cobra 5 mil fijos y 2 mil por km: 1 km vale 7 mil y 2 km, 9 mil.', {}],
            ['9 no es el doble de 7: crece, pero no es una relación directa.', {}],
            ['Error 3: tomar el cuadrado como si fuera el doble.', { f3: 1 }],
            ['6 al cuadrado es 6 por 6: da 36, no 12.', {}],
          ], 'Duplica y compara: doble es directa, mitad es inversa, cuatro veces es al cuadrado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Con la mitad de grifos, la alberca tarda el doble'], ['Si el lado de un cuadrado se triplica, su área también se triplica'], ['Si el doble de kilos cuesta el doble, es directa'], ['Con más máquinas, el mismo trabajo tarda más']], pista: 'Revisa en cada una si la respuesta tiene sentido y si hay un cuadrado.' }, 'Menos grifos, más tiempo; doble y doble es directa. El área sería 9 veces y con más máquinas se tarda menos.')]],
      },
      previo: {
        'Al cuadrado': [['Desde cero: elevar al cuadrado',
          xpMira('dibujo', 'Antes de la tercera relación, una operación: **elevar al cuadrado**. Se escribe con un **2** pequeño arriba del número.', { dib: puntos, v: { n: 1, k: 0 }, alto: 180 }, [
            ['Un número al cuadrado es ese número multiplicado por sí mismo.', {}],
            ['Se escribe 5² y se lee «cinco al cuadrado».', { n: 5 }],
            ['Son 5 filas de 5 puntos: 25. Forman un cuadrado, de ahí el nombre.', { k: 1 }],
            ['No es el doble: 5 por 2 sería 10, y 5² es 25.', { k: 2 }],
            ['Otro: 4² es 4 por 4, que da 16.', { n: 4, k: 1 }],
            ['Y 7² es 7 por 7: da 49.', { n: 7 }],
          ], '$5^2 = 5 \\cdot 5 = 25$. El 2 pequeño no multiplica: dice cuántas veces se repite el número.'),
          xpHaz('casillas', 'Calcula. Cuando hay un número delante, primero se hace el cuadrado.', { filas: [{ tex: '$8^2$', r: '64' }, { tex: '$2 \\cdot 3^2$', r: '18' }], fichas: ['64', '18', '16', '36', '12'], pista: 'Multiplica el número por sí mismo; en la segunda, multiplica por 2 al final.' }, '$8^2 = 8 \\cdot 8 = 64$ y $2 \\cdot 3^2 = 2 \\cdot 9 = 18$.')]],
      },
      practica: {
        'Paso a paso: completar una tabla': ['medir-directa-recta'],
        'Paso a paso: primero una unidad': ['medir-resorte-pesas'],
        'Paso a paso: el trabajo total': ['medir-llaves-piscina', 'medir-curva-inversa'],
        'Paso a paso: una caída al cuadrado': ['medir-patio-pintura'],
        'Paso a paso: cuántas veces creció': ['completa-solucion'],
        'Errores al reconocer relaciones': ['caza-error'],
      },
      cierre: 'Duplica una y mira la otra: doble es directa, mitad es inversa y cuatro veces es al cuadrado. Calcula según el tipo.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-movimiento.js
// Lecciones muy detalladas del mundo «icf-cn-movimiento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Movimiento y Fuerzas», para quien casi no sabe nada: cada palabra, unidad y cuenta se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 38, alto = paso - 6;
    let h = '';
    filas.forEach(([k, s, f], i) => {
      const y = 8 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8) + K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + K.t(170, y + alto / 2 + 4, s, 's'));
    });
    return h;
  };

  // ======================================================================= 1 · posición, velocidad y aceleración
  {
    // Las tres cuentas.
    const cuentas = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 184, 'm: metro · s: segundo', 's ta'));
      h += K.f(v.b, K.t(58, 36, 'restar', 's tm') + K.t(200, 36, '19 m − 7 m = 12 m', 'tg'));
      h += K.f(v.c, K.t(58, 90, 'multiplicar', 's tm') + K.t(200, 90, '3 veces 4 m = 12 m', 'ta'));
      h += K.f(v.d, K.t(58, 144, 'dividir', 's tm') + K.t(200, 144, '32 m ÷ 8 = 4 m', 'to'));
      return h + K.f(v.e, K.t(170, 206, 'cambiar, juntar y repartir', 's tg'));
    };
    // Velocidad y aceleración en un bus.
    const velAc = (v, K) => {
      let h = K.t(170, 20, 'velocidad: metros cada segundo, m/s', 's ta');
      h += K.f(v.a, K.t(170, 40, 'también km/h: kilómetros cada hora', 's tg'));
      h += K.f(v.b, K.r(20, 50, 300, 28, 'ff', 8) + K.t(170, 69, 'aceleración: cambio de velocidad', 's'));
      [[62, 'antes', '4 m/s', 'c'], [170, '1 s después', '6 m/s', 'c'], [278, 'al frenar', '3 m/s', 'd']].forEach(([x, r, s, k], i) => {
        h += K.f(k === 'c' ? v.c - i : v.d, VV.carro(x, 130, { w: 54, tono: i === 2 ? 'ff' : 'fa' }) + K.t(x, 150, r, 's tm') + K.t(x, 170, s, ''));
      });
      h += K.l(14, 130, 326, 130, 'lm');
      return h + K.f(v.e, K.t(170, 196, '¿avanza, o cambia su rapidez?', 's to'));
    };
    // Dos patinadoras.
    const patines = (v, K) => {
      let h = '';
      [0, 1, 2, 3].forEach(i => { h += K.t(100 + i * 68, 18, `${i} s`, 's tm'); });
      const fila = (y, nom, datos, saltos, f, g, tono) => {
        let s = K.t(34, y + 19, nom, 's');
        datos.forEach((d, i) => { s += K.r(72 + i * 68, y, 56, 28, 'fc d', 6) + K.f(f, K.r(72 + i * 68, y, 56, 28, tono, 6) + K.t(100 + i * 68, y + 19, `${d} m`, 's')); });
        saltos.forEach((d, i) => { s += K.f(g, K.t(134 + i * 68, y + 46, `+${d}`, 's tg')); });
        return s;
      };
      h += fila(28, 'Pili', [0, 12, 20, 24], [12, 8, 4], v.a, v.a, 'fa');
      h += fila(90, 'Queta', [0, 5, 10, 15], [5, 5, 5], v.b, v.b, 'fg');
      h += K.f(v.c, K.t(170, 160, 'Pili: cada salto baja 4 m', 's tg'));
      h += K.f(v.d, K.t(170, 182, 'media: Pili 8 m/s · Queta 5 m/s', 's ta'));
      return h + K.f(v.e, K.t(170, 206, 'mira la media y cada segundo', 's to'));
    };
    // Distancia, velocidad y tiempo.
    const dvt = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'distancia = velocidad × tiempo', 's tm') + K.t(170, 47, '4 m/s × 7 s = 28 m', 'ta'));
      h += K.f(v.c, K.t(170, 81, 'tiempo = distancia ÷ velocidad', 's tm') + K.t(170, 101, '45 m ÷ 9 m/s = 5 s', 'tg'));
      h += K.f(v.d, K.t(170, 135, 'velocidad = distancia ÷ tiempo', 's tm') + K.t(170, 155, '84 km ÷ 1.5 h = 56 km/h', 'to'));
      h += K.f(v.b * (1 - v.c), K.t(170, 92, '¿cuántas veces cabe?', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'km con horas: km/h; m con s: m/s', 's ta'));
    };
    // Un robot sobre una regla.
    const robot = (v, K) => {
      const X = c => 30 + c * 18;
      let h = K.l(X(0), 100, X(15.6), 100, 'lm') + [0, 3, 6, 9, 12, 15].map(c => K.l(X(c), 95, X(c), 105, 'lm') + K.t(X(c), 124, c, 's tm')).join('') + K.t(316, 142, 'cm', 's tm');
      [0, 3, 6, 9].forEach((c, i) => { h += K.f(v.a, K.c(X(c), 100, 8, 'fa') + K.t(X(c), 78, `${i} s`, 's')); });
      h += K.f(v.b, K.c(X(6), 100, 10, 'fG') + K.t(X(6), 56, '6 cm', 's tg'));
      h += K.f(v.c, K.c(X(12), 100, 8, 'fo') + K.t(X(12), 78, '4 s', 's to') + K.ar(X(9), 40, X(12), 40, 'lo') + K.t(X(12), 28, 'si sigue igual: +3', 's to'));
      h += K.f(v.d, K.t(170, 164, '«si sigue igual»: una condición', 's ta'));
      return h + K.f(v.e, K.t(170, 188, '¿de qué color es? no se puede saber', 's tf'));
    };
    // Tres gráficas de posición, una a la vez.
    const grafica = (v, K) => {
      const g = VV.ejes(56, 160, 200, 118, { xmax: 3, ymax: 30, xp: 1, yp: 10, xl: 'segundos', yl: 'posición (m)' });
      const P = (a, b) => [g.px(a), g.py(b)], op = k => Math.max(0, 1 - Math.abs(v.p - k));
      let h = g.h;
      h += K.f(op(1), K.pl([P(0, 0), P(3, 30)], 'la gr') + K.pl([P(0, 14), P(3, 23)], 'lg gr') + K.c(...P(2, 20), 6, 'fo') + K.t(264, g.py(30) + 4, 'Lola', 's ta', 'start') + K.t(264, g.py(23) + 4, 'Beto', 's tg', 'start'));
      h += K.f(op(1) * v.n, K.t(298, 110, 'Lola: más', 's ta') + K.t(298, 126, 'inclinada', 's ta'));
      h += K.f(op(2), K.pl([P(0, 15), P(3, 15)], 'lg gr') + K.t(298, g.py(15) + 4, 'quieto', 's tg'));
      h += K.f(op(3), K.pl([P(0, 25), P(3, 4)], 'lf gr') + K.t(298, 118, 'regresa', 's tf'));
      return h + K.f(v.e, K.t(170, 218, 'signo: sentido; número: rapidez', 's to'));
    };
    // Una aceleración en dos pasos.
    const acelera = (v, K) => {
      let h = '';
      [6, 12, 18, 24, 30].forEach((s, i) => {
        const x = 14 + i * 64, punta = i === 0 || i === 4, f = punta ? v.a : v.e;
        h += K.t(x + 28, 20, `${i} s`, 's tm') + K.r(x, 30, 56, 36, 'fc d', 8) + K.f(f, K.r(x, 30, 56, 36, punta ? 'fa' : 'fo', 8) + K.t(x + 28, 53, s, ''));
      });
      h += K.t(170, 86, 'velocidad en m/s', 's tm');
      h += K.f(v.b, K.t(170, 116, 'cambio: 30 − 6 = 24 m/s', 'tg'));
      h += K.f(v.c, K.t(170, 144, 'en 4 s: 24 ÷ 4 = 6', 'ta'));
      h += K.f(v.d, K.t(170, 176, '6 m/s²: gana 6 m/s cada segundo', 's to'));
      return h + K.f(v.e, K.t(170, 200, 'comprobado: sube de 6 en 6', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-1', {
      antes: [
        ['Desde cero: restar, multiplicar y repartir',
          xpMira('dibujo', 'Para describir un viaje bastan **metros**, **segundos** y tres cuentas: **restar**, **multiplicar** y **dividir**.', { dib: cuentas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
            ['Metro, m: más o menos un paso largo. Segundo, s: lo que dura un latido.', { a: 1 }],
            ['Restar dice cuánto cambió algo: de 7 m a 19 m se avanzaron 12 m.', { b: 1 }, '$19 - 7 = 12$'],
            ['Multiplicar junta partes iguales: tres tramos de 4 m son 12 m.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Dividir reparte en partes iguales: 32 m en 8 tramos dan 4 m cada uno.', { d: 1 }, '$32 \\div 8 = 4$'],
            ['Con esas tres cuentas se resuelve todo lo que sigue.', { e: 1 }],
          ], 'Restar: cuánto cambió. Multiplicar: juntar partes iguales. Dividir: repartir.'),
          xpHaz('casillas', 'Pon el resultado de cada cuenta.', { filas: [{ tex: 'de $5$ m a $26$ m', r: '21 m' }, { tex: '$6$ tramos de $7$ m', r: '42 m' }, { tex: '$40$ m en $5$ partes', r: '8 m' }], fichas: ['21 m', '42 m', '8 m', '31 m', '13 m', '35 m'], pista: 'Decide en cada fila si hay que ver un cambio, juntar o repartir.' }, '$26 - 5 = 21$, $6 \\times 7 = 42$ y $40 \\div 5 = 8$.')],
      ],
      luego: {
        'Más rápido o más lento': [['Paso a paso: velocidad o aceleración',
          xpMira('dibujo', '**Velocidad** y **aceleración** suenan parecido y no son lo mismo. Mira un bus segundo a segundo.', { dib: velAc, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Velocidad: cuánto cambia la posición en cada segundo. Se mide en m/s.', {}],
            ['El velocímetro usa km/h, kilómetros cada hora: también es velocidad.', { a: 1 }],
            ['Aceleración: cuánto cambia la velocidad en cada segundo.', { b: 1 }],
            ['Un bus va a 4 m/s y un segundo después a 6: ganó 2 m/s.', { c: 2 }],
            ['Frenar también es acelerar: si baja a 3 m/s, su velocidad cambió.', { d: 1 }],
            ['Pregunta: ¿hablan de avanzar, o de ganar o perder rapidez?', { e: 1 }],
          ], 'Velocidad: qué tan rápido va. Aceleración: cómo va cambiando esa rapidez.'),
          xpHaz('dibujo', 'Un tren va a **8 m/s** y gana **3 m/s** cada segundo. Pon su velocidad a los **4 s**.', { dib: (v, K) => { let h = K.l(20, 84, 320, 84, 'lm') + VV.carro(170, 84, { w: 70 }) + K.t(170, 24, 'al comienzo: 8 m/s', 's tm') + K.t(170, 44, 'cada segundo: 3 m/s más', 's tg'); return h + K.t(170, 118, `a los 4 s: ${R(v.v)} m/s`, 'b ta'); }, v: { v: 8 }, metas: { v: 20 }, alto: 190,
            manijas: [{ k: 'v', min: 0, max: 32, paso: 1, et: 'velocidad a los 4 s (m/s)' }], pista: 'Suma la ganancia una vez por cada segundo que pasa.' }, '$8 + 4 \\times 3 = 20$ m/s.')]],
        'Media y signo': [
          ['Paso a paso: comparar dos movimientos',
            xpMira('dibujo', 'Dos patinadoras anotan **dónde van** cada segundo. Para compararlas se **resta** cada posición con la anterior.', { dib: patines, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Arriba de cada columna está el segundo en que se miró.', {}],
              ['Pili: 0, 12, 20 y 24 m. Avanza 12, luego 8 y luego 4.', { a: 1 }],
              ['Queta: 0, 5, 10 y 15 m. Avanza 5 en cada segundo: velocidad constante.', { b: 1 }],
              ['Pili avanza cada segundo 4 m menos que en el anterior: va frenando.', { c: 1 }],
              ['La media es todo entre todo: Pili, 24 entre 3; Queta, 15 entre 3.', { d: 1 }, '$24 \\div 3 = 8$ y $15 \\div 3 = 5$'],
              ['Compara las dos cosas: la media y lo que pasa en cada segundo.', { e: 1 }],
            ], 'Resta posiciones seguidas: saltos iguales, velocidad constante; saltos que cambian, hay aceleración.'),
            xpHaz('casillas', 'Una ciclista va en **0, 5, 15 y 30 m** en los segundos 0, 1, 2 y 3.', { filas: [{ tex: 'cuánto crece cada salto', r: '5 m' }, { tex: 'avance del último segundo', r: '15 m' }, { tex: 'velocidad media', r: '10 m/s' }], fichas: ['5 m', '15 m', '10 m/s', '30 m', '7.5 m', '15 m/s'], pista: 'Primero resta las posiciones vecinas; para la media usa todo el recorrido y todo el tiempo.' }, 'Saltos de 5, 10 y 15 m; media $30 \\div 3 = 10$ m/s.')],
          ['Paso a paso: distancia, tiempo o velocidad',
            xpMira('dibujo', 'En un viaje a velocidad constante van juntos tres datos. Con **dos** de ellos se calcula el **tercero**.', { dib: dvt, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Los tres datos son distancia, velocidad y tiempo.', {}],
              ['Distancia: velocidad por tiempo. A 4 m/s durante 7 s son 28 m.', { a: 1 }, '$4 \\times 7 = 28$'],
              ['Si falta el tiempo, pregunta cuántas veces cabe la velocidad en la distancia.', { b: 1 }],
              ['45 m a 9 m/s: 45 entre 9 son 5 segundos.', { c: 1 }, '$45 \\div 9 = 5$'],
              ['Si falta la velocidad, reparte: 84 km en 1.5 h son 56 km/h.', { d: 1 }, '$84 \\div 1.5 = 56$'],
              ['Las unidades se acompañan: kilómetros con horas, metros con segundos.', { e: 1 }],
            ], 'Distancia = velocidad × tiempo. Para el tiempo o la velocidad, divide la distancia.'),
            xpHaz('casillas', 'Completa el dato que falta en cada viaje.', { filas: [{ tex: '$6$ m/s por $11$ s: distancia', r: '66 m' }, { tex: '$54$ m a $6$ m/s: tiempo', r: '9 s' }, { tex: '$130$ km en $2$ h: velocidad', r: '65 km/h' }], fichas: ['66 m', '9 s', '65 km/h', '17 m', '324 s', '260 km/h'], pista: 'La distancia se halla multiplicando; las otras dos, repartiendo la distancia.' }, '$6 \\times 11 = 66$, $54 \\div 6 = 9$ y $130 \\div 2 = 65$.')],
          ['Paso a paso: sacar un dato de una serie',
            xpMira('dibujo', 'Una **serie** de posiciones tiene datos escritos y otros que se pueden **deducir**, si se cuentan bien los segundos.', { dib: robot, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['La primera posición es la de salida: corresponde al segundo 0.', {}],
              ['Un robot va en 0, 3, 6 y 9 cm en los segundos 0, 1, 2 y 3.', { a: 1 }],
              ['A los 2 s estaba en 6 cm: sale de emparejar cada dato con su segundo.', { b: 1 }],
              ['Suma 3 cada segundo: a los 4 s estaría en 12 cm.', { c: 1 }, '$9 + 3 = 12$'],
              ['Eso vale «si sigue igual»: es una deducción con una condición.', { d: 1 }],
              ['El color del robot no está escrito ni sale de esos números.', { e: 1 }],
            ], 'Empieza a contar en el segundo 0; deducir es calcular con los datos, no imaginar.'),
            xpHaz('dibujo', 'Una tortuga de juguete va en **0, 4, 8 y 12 cm** (segundos 0 a 3). Si sigue igual, ¿dónde está a los **6 s**?', { dib: (v, K) => { const X = c => 30 + c * 7; let h = K.l(X(0), 78, X(40), 78, 'lm') + [0, 10, 20, 30, 40].map(c => K.l(X(c), 73, X(c), 83, 'lm') + K.t(X(c), 102, c, 's tm')).join(''); [0, 4, 8, 12].forEach((c, i) => { h += K.c(X(c), 78, 6, 'fa') + K.t(X(c), 60, i, 's'); }); return h + K.c(X(v.d), 78, 8, 'fG') + K.t(170, 26, `a los 6 s: ${R(v.d)} cm`, 'b tg') + K.t(170, 124, 'puntos: segundos 0 a 3 · regla en cm', 's tm'); }, v: { d: 12 }, metas: { d: 24 }, alto: 196,
              manijas: [{ k: 'd', min: 12, max: 40, paso: 2, et: 'posición a los 6 s (cm)' }], pista: 'Halla cuánto suma cada segundo y cuenta cuántos segundos faltan desde el 3.' }, '$12 + 3 \\times 4 = 24$ cm.')],
        ],
        'Más difícil: la gráfica de velocidad': [
          ['Paso a paso: leer sin engañarse',
            xpMira('dibujo', 'Una gráfica de **posición** no es un dibujo del camino. Practica con tres situaciones que suelen confundir.', { dib: grafica, v: { p: 0, n: 0, e: 0 }, alto: 226 }, [
              ['En posición contra tiempo, cada punto dice dónde estaba en ese instante.', {}],
              ['Las líneas de Lola y Beto se cruzan a los 2 s: mismo lugar, 20 m.', { p: 1 }],
              ['La de Lola está más inclinada: iba más rápido, aunque estuvieran juntos.', { n: 1 }],
              ['Una línea horizontal dice que la posición no cambia. No muestra la forma del piso.', { p: 2 }],
              ['Una línea que baja es un regreso: la velocidad lleva signo menos.', { p: 3 }],
              ['El signo dice el sentido; qué tan rápido va lo dice el número.', { e: 1 }],
            ], 'Cruce: mismo lugar. Inclinación: rapidez. Horizontal: quieto. Signo menos: sentido de regreso.'),
            xpHaz('hoja', 'En una gráfica de posición, una línea recta baja de 30 m a 10 m en 4 s. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Se devuelve, acercándose al punto cero'], ['Baja por una loma'], ['Cada segundo se acerca 5 m al cero'], ['Va frenando, porque la línea baja']], pista: 'Resta las dos posiciones y fíjate en que la línea es recta.' }, '$30 - 10 = 20$ m en 4 s: 5 m cada segundo, de regreso.')],
          ['Paso a paso: calcular una aceleración',
            xpMira('dibujo', 'La **aceleración** se halla en dos pasos: cuánto **cambió** la velocidad y en cuántos **segundos**.', { dib: acelera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Solo se necesitan la velocidad del comienzo, la del final y el tiempo.', {}],
              ['Una moto pasa de 6 m/s a 30 m/s en 4 segundos.', { a: 1 }],
              ['Paso 1, restar: de 6 a 30 la velocidad cambió 24 m/s.', { b: 1 }, '$30 - 6 = 24$'],
              ['Paso 2, repartir ese cambio en los 4 segundos: 6 en cada uno.', { c: 1 }, '$24 \\div 4 = 6$'],
              ['Se escribe 6 m/s², que se lee metros por segundo al cuadrado.', { d: 1 }],
              ['Comprueba sumando de 6 en 6: 6, 12, 18, 24 y 30.', { e: 1 }],
            ], 'Aceleración = (velocidad final − inicial) ÷ tiempo; m/s² quiere decir m/s en cada segundo.'),
            xpHaz('casillas', 'Un bus pasa de **4 m/s** a **18 m/s** en **7 s**.', { filas: [{ tex: 'cambio de velocidad', r: '14 m/s' }, { tex: 'aceleración', r: '2 m/s²' }], fichas: ['14 m/s', '2 m/s²', '22 m/s', '7 m/s²', '98 m/s²'], pista: 'Primero resta las dos velocidades; después reparte en los segundos.' }, '$18 - 4 = 14$ y $14 \\div 7 = 2$.')],
          ['Errores al describir un movimiento',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes al describir un viaje.', { dib: malBien([['rápido es acelerar', 'acelerar es cambiar'], ['metro 30: va rápido', '30 m es un lugar'], ['tiempo ÷ distancia', 'distancia ÷ tiempo'], ['signo menos: lento', 'menos: el sentido']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que ir rápido es acelerar. Rápido y parejo: aceleración cero.', { f1: 1 }],
              ['Error 2: confundir posición con velocidad. «En 30 m» no dice qué tan rápido va.', { f2: 1 }],
              ['Error 3: calcular la velocidad dividiendo el tiempo entre la distancia.', { f3: 1 }],
              ['Error 4: creer que una velocidad con signo menos es lenta.', { f4: 1 }],
              ['Antes de responder, di qué mide cada número y mira su unidad.', {}],
            ], 'Distingue lugar, velocidad y cambio de velocidad; el signo menos solo señala el sentido.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un ciclista que pasa de 3 m/s a 9 m/s está acelerando'], ['Quien está en el metro 90 va más rápido que quien está en el 10'], ['40 m en 8 s son 5 m cada segundo'], ['A −7 m/s se va más lento que a 2 m/s']], pista: 'Separa lugar, rapidez y sentido en cada frase.' }, 'Cambiar de velocidad es acelerar, y $40 \\div 8 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: velocidad o aceleración': ['movimiento-viaje-grafica'],
        'Paso a paso: comparar dos movimientos': ['movimiento-estrobo'],
        'Paso a paso: distancia, tiempo o velocidad': ['movimiento-encuentro'],
        'Paso a paso: sacar un dato de una serie': ['movimiento-media-ciclista'],
        'Paso a paso: leer sin engañarse': ['movimiento-cruce-no-es'],
        'Paso a paso: calcular una aceleración': ['completa-solucion'],
        'Errores al describir un movimiento': ['caza-error'],
      },
      cierre: 'Posición es lugar; velocidad, cuánto cambia el lugar; aceleración, cuánto cambia la velocidad. Lee siempre los ejes.',
    });
  }

  // ====================================================================================== 2 · fuerzas y equilibrio
  {
    // Flechas, newtons, kilogramos y roce.
    const palabrasF = (v, K) => {
      let h = '';
      [[8, 8], [174, 8], [8, 100], [174, 100]].forEach(([x, y]) => { h += K.r(x, y, 158, 84, 'fc d', 10); });
      h += K.f(v.a, K.ar(30, 32, 80, 32, 'la gr') + K.ar(30, 56, 140, 56, 'lg gr') + K.t(87, 80, 'más larga, más fuerza', 's'));
      h += K.f(v.b, K.c(253, 40, 15, 'ff') + K.l(253, 25, 258, 16, 'lo gr') + K.t(253, 80, 'manzana: cerca de 1 N', 's'));
      h += K.f(v.c, K.p([[66, 118], [108, 118], [120, 154], [54, 154]], 'fg') + K.t(87, 142, '2 kg', 's') + K.t(87, 172, 'masa: kilogramos', 's'));
      h += K.f(v.d, K.l(190, 146, 316, 146, 'lm') + K.r(242, 120, 42, 26, 'fa', 4) + K.ar(242, 133, 194, 133, 'lf gr') + K.t(263, 112, 'resbala →', 's tm') + K.t(253, 172, 'roce: va en contra', 's tf'));
      return h + K.f(v.e, K.t(170, 208, 'm/s²: m/s que cambian cada segundo', 's ta'));
    };
    // ¿Cambia el movimiento?
    const cambia = renglones([['a', 'sigue quieto: fuerza neta cero', 'fo'], ['b', 'recto y siempre igual: neta cero', 'fo'], ['c', 'arranca o frena: neta distinta de cero', 'ff'], ['d', 'toma una curva: neta distinta de cero', 'ff'], ['e', 'pregunta: ¿cambia su movimiento?', 'fa']]);
    // Un caso y una regla.
    const regla = (v, K) => {
      let h = '';
      [['a', 'b', '«Sara arrastró un cajón de 15 kg.»', 'caso', 'fz'], ['a', 'c', '«Su cajón apenas avanzó.»', 'caso', 'fz'], ['a', 'd', '«Un piso rugoso frena más.»', 'regla', 'fo']].forEach(([k, k2, s, r, f], i) => {
        const y = 10 + i * 50;
        h += K.r(8, y, 250, 40, 'fc d', 8) + K.f(v[k], K.t(133, y + 25, s, 's')) + K.f(v[k2], K.r(266, y + 6, 68, 28, f, 8) + K.t(300, y + 25, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 182, 'regla: vale para cualquiera', 's to'));
    };
    // Una canica en dos pisos.
    const canica = (v, K) => {
      let h = K.f(v.a, K.r(30, 8, 280, 28, 'fg', 8) + K.t(170, 27, '«el piso rugoso frena más»', 's'));
      h += K.t(44, 66, 'baldosa', 's tm') + K.l(84, 72, 320, 72, 'lm gr') + K.t(44, 110, 'tapete', 's tm') + K.pl(Array.from({ length: 48 }, (_, i) => [84 + i * 5, 116 + (i % 2) * 5]), 'lm');
      h += K.c(96 + 190 * v.b, 64, 7, 'fA') + K.c(96 + 70 * v.b + 120 * v.c, 108, 7, 'fA');
      h += K.f(v.b * (1 - v.c), K.t(170, 144, 'más lejos en baldosa: apoya', 's to'));
      h += K.f(v.c, K.t(170, 144, 'igual en los dos: debilita', 's tf'));
      h += K.f(v.d, K.t(170, 166, 'la canica era azul: no pesa', 's tm'));
      return h + K.f(v.e, K.ar(250, 188, 196, 188, 'lf gr') + K.t(100, 192, 'roce, en contra', 's tf'));
    };
    // Restar, triplicar, pesar.
    const pesar = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'empujón 90 N, roce 25 N en contra', 's') + K.t(170, 47, 'neta: 90 − 25 = 65 N', 'ta'));
      h += K.f(v.b, K.t(170, 81, 'la neta pasa de 20 N a 60 N', 's') + K.t(170, 101, 'aceleración: 3 veces', 'tg'));
      h += K.f(v.c, K.t(90, 135, 'Tierra: 1 kg', 's') + K.t(90, 155, 'pesa 10 N', 'to'));
      h += K.f(v.d, K.t(250, 135, 'Luna: 1 kg', 's') + K.t(250, 155, 'cerca de 1.6 N', 'tf'));
      return h + K.f(v.e, K.t(170, 188, 'la masa sigue siendo 1 kg', 's ta'));
    };
    // Cuatro ideas con su caso.
    const ideas = renglones([['a', 'masa y aceleración: morral lleno', 'fa'], ['b', 'pares: tú y la patineta se empujan', 'fg'], ['c', 'roce: la alfombra frena la ficha', 'ff'], ['d', 'peso y masa: en la Luna pesa menos', 'fo'], ['e', '¿rapidez, par, piso o lugar?', 'fc']]);
    // De dos fuerzas a la aceleración.
    const carrito = (v, K) => {
      let h = K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '50 kg', 's');
      h += K.f(v.a, K.ar(200, 74, 304, 74, 'lg gr') + K.t(262, 52, '260 N', 's tg') + K.ar(140, 74, 90, 74, 'lf gr') + K.t(106, 52, '60 N', 's tf'));
      h += K.f(v.b, K.t(170, 122, 'neta: 260 − 60 = 200 N', 'tg'));
      h += K.f(v.c, K.t(170, 150, '200 ÷ 50 = 4', 'ta'));
      h += K.f(v.d, K.t(170, 178, 'acelera 4 m/s²', 'to'));
      return h + K.f(v.e, K.t(170, 202, 'primero se juntan las fuerzas', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-2', {
      antes: [
        ['Desde cero: flechas, kilos y newtons',
          xpMira('dibujo', 'Para hablar de fuerzas usarás **flechas**, la unidad **newton**, la **masa** en kilogramos y la palabra **roce**.', { dib: palabrasF, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
            ['Una fuerza se dibuja con una flecha: la punta dice hacia dónde.', {}],
            ['Una flecha más larga representa una fuerza más grande.', { a: 1 }],
            ['Se mide en newtons, N. Sostener una manzana pide cerca de 1 N.', { b: 1 }],
            ['La masa es cuánta materia tiene algo y se mide en kilogramos, kg.', { c: 1 }],
            ['El roce es una fuerza que se opone a que una cosa resbale sobre otra.', { d: 1 }],
            ['Acelerar es cambiar la velocidad. La aceleración se mide en m/s².', { e: 1 }],
          ], 'Flecha: dirección y tamaño. Newtons para la fuerza, kilogramos para la masa.'),
          xpHaz('dibujo', 'Dibuja sobre la caja una fuerza de **30 N hacia la izquierda**. Cada marca vale 10 N.', { dib: (v, K) => { let h = K.l(20, 96, 320, 96, 'ls'); for (let k = 1; k <= 6; k++) h += K.l(200 + k * 20, 90, 200 + k * 20, 102, 'lm') + K.l(140 - k * 20, 90, 140 - k * 20, 102, 'lm'); h += K.r(140, 52, 60, 44, 'fa', 6); if (v.f > 0) h += K.ar(200, 74, 200 + v.f * 2, 74, 'lg gr'); if (v.f < 0) h += K.ar(140, 74, 140 + v.f * 2, 74, 'lg gr'); return h + K.t(170, 28, 'la flecha es la fuerza', 's tm') + K.t(170, 124, 'cada marca: 10 N', 's tm'); }, v: { f: 20 }, metas: { f: -30 }, alto: 190,
            manijas: [{ k: 'f', min: -60, max: 60, paso: 10, et: 'arrastra: punta de la flecha', rot: () => '' }], pista: 'Primero decide hacia qué lado apunta y después cuenta las marcas desde la caja.' }, 'La flecha sale hacia la izquierda y llega a la tercera marca: 30 N.')],
      ],
      luego: {
        'Juntar las fuerzas': [
          ['Paso a paso: ¿cambia el movimiento?',
            xpMira('dibujo', 'La **fuerza neta** es cero justo cuando el movimiento **no cambia**: ni su rapidez ni su dirección.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Un movimiento cambia si cambia la rapidez o cambia la dirección.', {}],
              ['Una maleta que sigue quieta no cambia: fuerza neta cero.', { a: 1 }],
              ['Si algo va recto y siempre igual de rápido, tampoco cambia: neta cero.', { b: 1 }],
              ['Si arranca o frena, cambia la rapidez: la neta no es cero.', { c: 1 }],
              ['En una curva a igual rapidez cambia la dirección: tampoco es cero.', { d: 1 }],
              ['No preguntes si se mueve: pregunta si su movimiento está cambiando.', { e: 1 }],
            ], 'Quieto o recto y parejo: neta cero. Arrancar, frenar o girar: neta distinta de cero.'),
            xpHaz('hoja', 'Toca los **dos** casos en que la fuerza neta **no** es cero.', { modo: 'toca', meta: [0, 2], paras: [['Una silla de la rueda de la feria da vueltas siempre igual de rápido'], ['Un cuadro cuelga quieto de una puntilla'], ['Una pelota lanzada hacia arriba sube cada vez más lento'], ['Un avión vuela recto y siempre igual de rápido']], pista: 'Busca dónde cambia la rapidez o la dirección.' }, 'La silla cambia de dirección todo el tiempo y la pelota cambia de rapidez.')],
          ['Paso a paso: la regla y el caso',
            xpMira('dibujo', 'En un texto, una oración puede contar un **caso** o dar una **regla** que sirve para cualquiera.', { dib: regla, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 192 }, [
              ['Un caso cuenta lo que le pasó a una persona o a un objeto.', {}],
              ['Mira tres oraciones sobre una tarde de trasteo.', { a: 1 }],
              ['«Sara arrastró un cajón de 15 kg» nombra a Sara y a su cajón: caso.', { b: 1 }],
              ['«Su cajón apenas avanzó» sigue hablando de ese cajón: caso.', { c: 1 }],
              ['«Un piso rugoso frena más» vale en general, no solo para Sara: regla.', { d: 1 }],
              ['La regla no usa nombres ni medidas del cuento: habla de cualquiera.', { e: 1 }],
            ], 'Caso: lo que pasó aquí. Regla: lo que vale para cualquier objeto en esa situación.'),
            xpHaz('hoja', 'Toca la oración que es una **regla**.', { modo: 'toca', meta: [2], paras: [['La bicicleta de Juan tiene las llantas bajas'], ['Juan tardó 20 minutos en llegar al colegio'], ['Cuanta más masa tiene un objeto, más fuerza cuesta arrancarlo igual de rápido']], pista: 'Busca la que no habla de una persona ni de un día en particular.' }, 'Habla de cualquier objeto: es una regla.')],
          ['Paso a paso: el roce frena',
            xpMira('dibujo', 'Sin fuerzas en contra, lo que se mueve **sigue**. En la vida diaria casi siempre hay **roce**, y por eso algo se frena.', { dib: canica, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Vamos a poner a prueba una idea con una canica en dos pisos.', {}],
              ['Idea: «el piso rugoso frena más». La canica sale con igual empujón.', { a: 1 }],
              ['Si llega más lejos en la baldosa que en el tapete, la idea gana apoyo.', { b: 1 }],
              ['Si llegara igual de lejos en los dos, la idea quedaría debilitada.', { c: 1 }],
              ['Que la canica sea azul no dice nada sobre el freno: no pesa.', { d: 1 }],
              ['Lo que la frena es el roce, una fuerza que va contra su movimiento.', { e: 1 }],
            ], 'Un dato apoya, debilita o no pesa; el roce es la fuerza que frena lo que resbala o rueda.'),
            xpHaz('hoja', 'Idea: «con más empujón neto, la misma caja acelera más». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['La caja era de cartón café'], ['Con el doble de empujón neto aceleró más'], ['Con empujones netos distintos aceleró siempre igual']], pista: 'Supón cierto cada dato y mira si la idea sale ganando.' }, 'El color no pesa, acelerar más la apoya y acelerar igual la debilita.')],
        ],
        'Fuerza, masa y aceleración': [['Paso a paso: restar, triplicar y pesar',
          xpMira('dibujo', 'Tres cuentas frecuentes: **restar** fuerzas contrarias, ver qué pasa si la fuerza **crece** y no confundir **peso** con **masa**.', { dib: pesar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Cada tarjeta muestra una de las tres ideas.', {}],
            ['Con 90 N de empujón y 25 N de roce en contra, la neta es 65 N.', { a: 1 }, '$90 - 25 = 65$'],
            ['Misma masa y neta tres veces mayor: la aceleración también se triplica.', { b: 1 }, '$60 \\div 20 = 3$'],
            ['El peso es la fuerza con que la Tierra atrae algo: unos 10 N por kilogramo.', { c: 1 }],
            ['En la Luna ese jalón es unas seis veces menor: el peso baja.', { d: 1 }],
            ['La masa, la materia que tiene, no cambia al viajar.', { e: 1 }],
          ], 'La aceleración crece como la fuerza neta; el peso depende del lugar y la masa no.'),
          xpHaz('casillas', 'A una caja de **18 kg** la empujan con **75 N** y el roce es de **30 N**.', { filas: [{ tex: 'fuerza neta', r: '45 N' }, { tex: 'su peso en la Tierra', r: '180 N' }, { tex: 'su masa en la Luna', r: '18 kg' }], fichas: ['45 N', '180 N', '18 kg', '105 N', '3 kg', '30 N'], pista: 'Resta las fuerzas contrarias, usa 10 N por kilogramo y piensa qué no cambia al viajar.' }, '$75 - 30 = 45$, $18 \\times 10 = 180$ y la masa sigue en 18 kg.')]],
        'Fuerzas por pares': [['Paso a paso: cada idea con su caso',
          xpMira('dibujo', 'Cuatro ideas explican casi todos los casos de fuerzas. Aprende a **reconocer** cada una en una situación.', { dib: ideas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Lee la situación y busca qué es lo que cambia o quién actúa.', {}],
            ['Un morral lleno cuesta más arrancarlo que vacío: masa y aceleración.', { a: 1 }],
            ['Al saltar de una patineta la empujas y ella te empuja: fuerzas en pares.', { b: 1 }],
            ['Una ficha desliza menos en alfombra que en vidrio: es el roce.', { c: 1 }],
            ['La misma piedra marca menos en un resorte en la Luna: peso, no masa.', { d: 1 }],
            ['Fíjate si hablan de rapidez, de dos cuerpos, del piso o del lugar.', { e: 1 }],
          ], 'Rapidez con distinta masa, dos cuerpos que se empujan, un piso que frena o un peso que cambia.'),
          xpHaz('hoja', 'Pon al margen la idea que explica cada caso.', { modo: 'margen', rotulos: ['pares de fuerzas', 'roce', 'masa y aceleración'], meta: [2, 0, 1], paras: [['Un carrito lleno de mercado arranca más despacio con el mismo empujón'], ['Una nadadora empuja la pared y sale impulsada'], ['Los frenos aprietan el aro y la bicicleta se detiene']], pista: 'Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.' }, 'Carga: masa y aceleración. Pared: par de fuerzas. Frenos: roce.')]],
        'Más difícil: equilibrio no es acción y reacción': [
          ['Paso a paso: de las fuerzas a la aceleración',
            xpMira('dibujo', 'Para hallar una **aceleración** con dos fuerzas: primero la **neta** y después se **divide** entre la masa.', { dib: carrito, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['La cuenta final es la fuerza neta dividida entre la masa.', {}],
              ['Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás.', { a: 1 }],
              ['Van en sentidos contrarios, así que se restan: quedan 200 N.', { b: 1 }, '$260 - 60 = 200$'],
              ['Esa neta se reparte en la masa: 200 entre 50 son 4.', { c: 1 }, '$200 \\div 50 = 4$'],
              ['Acelera 4 m/s²: cada segundo gana 4 m/s.', { d: 1 }],
              ['No dividas una sola fuerza: antes junta todas las que actúan.', { e: 1 }],
            ], 'Aceleración = fuerza neta ÷ masa; las fuerzas contrarias se restan primero.'),
            xpHaz('dibujo', 'Un carro de **40 kg** recibe **150 N** hacia adelante. Pon el **roce** que lo deja acelerando a **2 m/s²**.', { dib: (v, K) => K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '40 kg', 's') + K.ar(200, 74, 290, 74, 'lg gr') + K.t(262, 52, '150 N', 's tg') + K.ar(140, 74, 140 - v.r * 0.6, 74, 'lf gr') + K.t(84, 52, `roce: ${R(v.r)} N`, 's tf') + K.t(170, 124, 'aceleración que se busca: 2 m/s²', 's tm'), v: { r: 20 }, metas: { r: 70 }, alto: 200,
              manijas: [{ k: 'r', min: 0, max: 100, paso: 10, et: 'roce (N)' }], pista: 'Halla primero qué fuerza neta necesita esa aceleración y luego cuánto hay que restarle a la de adelante.' }, '$40 \\times 2 = 80$ N de neta, y $150 - 80 = 70$ N de roce.')],
          ['Errores sobre las fuerzas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre las fuerzas.', { dib: malBien([['neta cero: quieto', 'quieto o parejo'], ['contrarias se suman', 'se restan'], ['masa ÷ fuerza', 'fuerza ÷ masa'], ['peso en kilogramos', 'peso en newtons']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que neta cero es estar quieto. También puede ir parejo.', { f1: 1 }],
              ['Error 2: sumar fuerzas contrarias. Las que van al revés se restan.', { f2: 1 }],
              ['Error 3: dividir la masa entre la fuerza. Es la fuerza entre la masa.', { f3: 1 }],
              ['Error 4: dar el peso en kilogramos. Es una fuerza y va en newtons.', { f4: 1 }],
              ['Antes de calcular, dibuja las flechas y di sobre qué objeto actúa cada una.', {}],
            ], 'Dibuja las flechas, di sobre quién actúa cada una y usa la unidad correcta.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sobre un barco que avanza recto y parejo, la fuerza neta es de 0 N'], ['50 N a la derecha y 20 N a la izquierda dan una neta de 70 N'], ['Si 6 kg reciben una neta de 30 N, aceleran 5 m/s²'], ['Un paquete de arroz tiene un peso de 5 kg']], pista: 'Revisa el sentido de las fuerzas, el orden de la división y las unidades.' }, 'Recto y parejo es neta cero, y $30 \\div 6 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿cambia el movimiento?': ['movimiento-contra-neta'],
        'Fuerza, masa y aceleración': ['movimiento-doble-masa'],
        'Paso a paso: restar, triplicar y pesar': ['movimiento-ascensor'],
        'Fuerzas por pares': ['movimiento-pares'],
        'Paso a paso: cada idea con su caso': ['movimiento-roce-oculto'],
        'Paso a paso: de las fuerzas a la aceleración': ['completa-solucion'],
        'Errores sobre las fuerzas': ['caza-error'],
      },
      cierre: 'Junta las fuerzas: neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares actúan en cuerpos distintos.',
    });
  }

  // ================================================================================================= 3 · gravedad
  {
    // Cinco palabras.
    const palabrasG = renglones([['a', 'masa: la materia de algo, en kg', 'fa'], ['b', 'fuerza: empujón o jalón, en N', 'fg'], ['c', 'velocidad: metros cada segundo, m/s', 'fo'], ['d', 'vacío: un lugar sin aire', 'fz'], ['e', 'el aire frena lo que pasa por él', 'ff']]);
    // De qué depende la atracción.
    const depende = (v, K) => {
      let h = '';
      const par = (y, r, d, grosor, rot, tono) => K.c(60, y, r, tono) + K.c(60 + d, y, 7, 'fa') + K.ar(60 + d - 10, y, 60 + r + 5, y, grosor) + K.t(284, y + 4, rot, 's');
      h += K.f(v.a, par(34, 24, 110, 'lg gr', 'más masa: más', 'fg'));
      h += K.f(v.a, par(80, 11, 110, 'lm', 'menos masa', 'fg'));
      h += K.f(v.b, par(122, 11, 170, 'ls', 'más lejos', 'fg'));
      h += K.f(v.c, K.r(8, 142, 324, 34, 'fc', 8) + K.t(170, 163, '«Medimos cuánto tarda en caer…»', 's'));
      h += K.f(v.d, K.t(170, 196, '¿quién midió? mira ese comienzo', 's tg'));
      return h + K.f(v.e, K.t(170, 216, '«medimos» y «midió»: lo mismo', 's ta'));
    };
    // Una piedra en dos lugares: datos para una tesis.
    const luna = renglones([['a', 'tesis: en la Luna se tarda más en caer', 'fg'], ['b', 'tardó más en la Luna: apoya', 'fo'], ['c', 'tardó igual en los dos: debilita', 'ff'], ['d', 'la piedra era gris: no pesa', 'fz'], ['e', 'supón el dato y mira la balanza', 'fa']]);
    // Un bulto en un resorte.
    const bulto = (v, K) => {
      const col = (x, lugar, peso, largo, f, g) => K.l(x - 30, 14, x + 30, 14, 'gr') + K.pl([[x, 14], [x - 8, 14 + largo * 0.25], [x + 8, 14 + largo * 0.5], [x - 8, 14 + largo * 0.75], [x, 14 + largo]], 'lm') +
        K.f(f, K.r(x - 34, 14 + largo, 68, 38, 'fg', 8) + K.t(x, 14 + largo + 24, '25 kg', 's')) + K.f(g, K.t(x, 144, peso, 'b ta')) + K.t(x, 166, lugar, 's tm');
      let h = col(90, 'Tierra', '250 N', 58, v.a, v.b) + col(250, 'Luna', 'cerca de 42 N', 22, v.c, v.d);
      return h + K.f(v.e, K.t(170, 196, 'ciencias: 25 kg es la masa', 's to'));
    };
    // Tres chorros de una manguera sostenida de lado.
    const manguera = (v, K) => {
      let h = K.r(14, 44, 46, 12, 'fz', 4) + K.l(36, 56, 36, 170, 'lm') + K.l(10, 170, 326, 170, 'lm');
      const chorro = (largo, cls, f) => {
        const n = Math.max(0.001, Math.min(1, f)), pts = [];
        for (let i = 0; i <= 20; i++) { const q = n * i / 20; pts.push([62 + largo * q, 50 + 115 * q * q]); }
        return K.f(f * 4, K.pl(pts, cls) + K.c(pts[20][0], pts[20][1], 5, 'fA'));
      };
      h += chorro(60, 'lm gr', v.a) + chorro(130, 'lg gr', v.b) + chorro(225, 'la gr', v.c);
      h += K.f(v.a, K.t(122, 190, '2 m/s', 's tm')) + K.f(v.b, K.t(192, 190, '4 m/s', 's tg')) + K.f(v.c, K.t(287, 190, '7 m/s', 's ta'));
      h += K.f(v.d, K.t(230, 30, 'la gravedad baja los tres', 's tf'));
      return h + K.f(v.e, K.t(170, 212, 'más velocidad de lado: más lejos', 's to'));
    };
    // Una frase, un hecho.
    const frase = renglones([['a', '«solo hay gravedad sobre lo que cae»', 'fg'], ['b', 'un libro quieto en la mesa pesa', 'fa'], ['c', 'peso es gravedad: la frase es falsa', 'fo'], ['d', '«el libro es de papel»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']]);
    // La velocidad crece parejo.
    const caida = (v, K) => {
      let h = K.l(34, 150, 320, 150, 'lm') + K.t(40, 16, 'velocidad (m/s)', 's tm', 'start');
      for (let i = 0; i <= 6; i++) {
        const x = 50 + i * 42, alto = i * 17;
        h += K.t(x, 168, `${i} s`, 's tm');
        h += K.f(v.a, K.r(x - 13, 150 - alto * v.a, 26, alto * v.a, 'fa', 3));
        if (i === 0 || i === 6) h += K.f(v.b, K.t(x, 142 - alto, i * 10, 's tg'));
      }
      h += K.f(v.d, K.l(34, 99, 320, 99, 'lg d') + K.t(100, 90, 'media: 30', 's tg'));
      h += K.f(v.c, K.t(170, 190, '(0 + 60) ÷ 2', 'ta'));
      return h + K.f(v.e, K.t(170, 212, 'sin contar el freno del aire', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-3', {
      antes: [
        ['Desde cero: las palabras de la caída',
          xpMira('dibujo', 'Para entender por qué caen las cosas se necesitan unas pocas palabras: **masa**, **fuerza**, **velocidad**, **vacío** y **aire**.', { dib: palabrasG, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Estas cinco palabras te van a acompañar en toda la lección.', {}],
            ['Masa es la materia que tiene algo. Se mide en kilogramos, kg.', { a: 1 }],
            ['Fuerza es un empujón o un jalón. Se mide en newtons, N.', { b: 1 }],
            ['Velocidad es cuántos metros avanza algo en cada segundo: m/s.', { c: 1 }],
            ['Vacío es un lugar sin aire, como un tubo al que una bomba se lo sacó.', { d: 1 }],
            ['El aire estorba: empuja contra las cosas que lo atraviesan.', { e: 1 }],
          ], 'Masa en kg, fuerza en N, velocidad en m/s; vacío es sin aire.'),
          xpHaz('hoja', 'Pon al margen qué se está diciendo en cada frase.', { modo: 'margen', rotulos: ['velocidad', 'masa', 'fuerza'], meta: [1, 0, 2], paras: [['Un bulto de cemento tiene 50 kg'], ['Una piedra baja 15 metros cada segundo'], ['Halas una cuerda con 80 N']], pista: 'Mira la unidad de cada número.' }, 'Kilogramos: masa. Metros cada segundo: velocidad. Newtons: fuerza.')],
      ],
      luego: {
        'Desde cero: qué es la gravedad': [['Paso a paso: de qué depende',
          xpMira('dibujo', 'La gravedad es más fuerte o más débil según **dos cosas**. Y en un texto, esas ideas se buscan por los **comienzos**.', { dib: depende, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['La atracción entre dos cuerpos depende de sus masas y de la distancia.', {}],
            ['Con más masa, la atracción es mayor: la Tierra jala más que un cerro.', { a: 1 }],
            ['Si los cuerpos se alejan, la atracción se debilita.', { b: 1 }],
            ['En un texto, las primeras palabras de un párrafo anuncian su tema.', { c: 1 }],
            ['Si preguntan quién midió, busca el comienzo que habla de medir.', { d: 1 }],
            ['No tiene que ser la palabra exacta: basta que hable de lo mismo.', { e: 1 }],
          ], 'Más masa, más atracción; más distancia, menos. En un texto, empieza por los comienzos.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre la gravedad.', { modo: 'toca', meta: [0, 2], paras: [['Entre dos libros hay atracción, aunque no se note'], ['Cuanto más lejos están dos cuerpos, más fuerte se atraen'], ['A igual distancia, un planeta con más masa que la Tierra atraería más'], ['Solo la Tierra puede atraer cosas']], pista: 'Piensa en las dos cosas de las que depende y en quiénes se atraen.' }, 'Todo lo que tiene masa atrae, y más cuanta más masa tiene.')]],
        'Caer igual': [['Paso a paso: pruebas a favor y en contra',
          xpMira('dibujo', 'Una **tesis** es una idea que se defiende. Cada dato puede **apoyarla**, **debilitarla** o **no pesar**.', { dib: luna, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Imagina que se suelta una piedra en la Luna y otra igual en la Tierra.', {}],
            ['Tesis: desde la misma altura, en la Luna se tarda más en caer.', { a: 1 }],
            ['Dato: la piedra tardó más en la Luna que en la Tierra. Apoya.', { b: 1 }],
            ['Dato: tardó lo mismo en los dos lugares. Eso la debilita.', { c: 1 }],
            ['Dato: la piedra era gris. No dice nada de la caída: no pesa.', { d: 1 }],
            ['Para decidir, supón que el dato es cierto y mira a qué lado empuja.', { e: 1 }],
          ], 'Apoya si confirma lo que la tesis anuncia; debilita si muestra lo contrario.'),
          xpHaz('hoja', 'Tesis: «el aire frena a las hojas que caen». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [1, 2, 0], paras: [['La hoja tardó igual con aire que sin aire'], ['La hoja era de un árbol de mango'], ['En un tubo sin aire, la hoja cayó más rápido']], pista: 'Si el aire frena, piensa qué debería pasar al quitarlo.' }, 'Igual con aire y sin aire la debilita, el mango no pesa y caer más rápido sin aire la apoya.')]],
        'Masa y peso': [['Paso a paso: ¿masa o peso?',
          xpMira('dibujo', 'Para separar **masa** y **peso** haz dos preguntas: ¿en qué **unidad** va? y ¿**cambia** con el lugar?', { dib: bulto, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Vamos a colgar un bulto de arroz de un resorte.', {}],
            ['El bulto tiene 25 kg. Kilogramos: es su masa.', { a: 1 }],
            ['En la Tierra el resorte marca 250 N. Newtons: es su peso.', { b: 1 }, '$25 \\times 10 = 250$'],
            ['En la Luna el bulto sigue teniendo 25 kg.', { c: 1 }],
            ['Pero el resorte marcaría cerca de 42 N, la sexta parte.', { d: 1 }, '$250 \\div 6 \\approx 42$'],
            ['En casa se dice «pesa 25 kilos», pero en ciencias esa es su masa.', { e: 1 }],
          ], 'Masa: kilogramos, igual en todas partes. Peso: newtons, cambia con la gravedad.'),
          xpHaz('casillas', 'Una mochila tiene **8 kg**. En la Luna, escoge el número entero más cercano.', { filas: [{ tex: 'su peso en la Tierra', r: '80 N' }, { tex: 'su masa en la Luna', r: '8 kg' }, { tex: 'su peso en la Luna', r: '13 N' }], fichas: ['80 N', '8 kg', '13 N', '48 kg', '480 N', '1.3 kg'], pista: 'Usa 10 N por kilogramo en la Tierra y recuerda cuántas veces menor es el jalón en la Luna.' }, '$8 \\times 10 = 80$ N y $80 \\div 6$ es cerca de 13 N; la masa no cambia.')]],
        'Orbitar es caer': [['Paso a paso: ordenar lanzamientos',
          xpMira('dibujo', 'Lo que sale **de lado** desde cierta altura también cae. Su velocidad de salida decide **qué tan lejos** llega.', { dib: manguera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Se sostiene una manguera de lado, siempre a la misma altura.', {}],
            ['Con el agua saliendo a 2 m/s, el chorro toca el piso cerca.', { a: 1 }],
            ['Si sale a 4 m/s, alcanza más distancia antes de tocar el piso.', { b: 1 }],
            ['A 7 m/s llega todavía más lejos.', { c: 1 }],
            ['La gravedad baja los tres chorros; cambia cuánto avanzan de lado.', { d: 1 }],
            ['Para ordenar, pregunta qué salió con más velocidad de lado.', { e: 1 }],
          ], 'A más velocidad de lado, cae más lejos; ninguno deja de caer.'),
          xpHaz('hoja', 'Tres piedras se lanzan de lado desde la misma roca. Pon dónde cae cada una.', { modo: 'margen', rotulos: ['la más cerca', 'en el medio', 'la más lejos'], meta: [2, 0, 1], paras: [['Sale a 12 m/s'], ['Sale a 3 m/s'], ['Sale a 8 m/s']], pista: 'Ordena primero las tres velocidades.' }, 'La de 3 cae más cerca, la de 8 en medio y la de 12 más lejos.')]],
        'Más difícil: con aire, la forma importa': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar un hecho que choca de frente con una frase. Así se descubre que es falsa.', { dib: frase, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Toma la frase y fíjate en su palabra más fuerte.', {}],
              ['Frase: «la gravedad solo actúa sobre lo que va cayendo».', { a: 1 }],
              ['Hecho: un libro quieto sobre la mesa tiene peso.', { b: 1 }],
              ['El peso es gravedad, y el libro no cae: la frase es falsa.', { c: 1 }],
              ['«El libro es de papel» es verdad, pero no toca lo que dice la frase.', { d: 1 }],
              ['Una buena prueba habla del mismo asunto y dice lo contrario.', { e: 1 }],
            ], 'Busca un hecho sobre el mismo asunto que no pueda ser cierto junto con la frase.'),
            xpHaz('hoja', 'Frase falsa: «lo que cae lleva siempre la misma velocidad». Toca el hecho que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['La piedra que soltaron era gris'], ['Una piedra soltada baja cada vez más rápido'], ['La piedra cayó en el patio']], pista: 'Pregunta cuál de los hechos no deja que la frase sea cierta.' }, 'Si baja cada vez más rápido, su velocidad no es siempre la misma.')],
          ['Paso a paso: velocidad final y media',
            xpMira('dibujo', 'Si algo **se suelta** y el aire no cuenta, parte de **0** y gana unos **10 m/s** cada segundo.', { dib: caida, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['Una roca se suelta desde un acantilado y cae durante 6 segundos.', {}],
              ['Cada barra es su velocidad: sube de 10 en 10.', { a: 1 }],
              ['Empieza en 0 y llega a 6 veces 10: 60 m/s.', { b: 1 }, '$6 \\times 10 = 60$'],
              ['Si crece parejo, la velocidad media está justo entre la primera y la última.', { c: 1 }],
              ['Se suman las dos y se divide entre 2: la media es 30 m/s.', { d: 1 }, '$(0 + 60) \\div 2 = 30$'],
              ['Esto no cuenta el aire, que en caídas largas sí frena.', { e: 1 }],
            ], 'Velocidad final: 10 por los segundos. Media, si crece parejo: (inicial + final) ÷ 2.'),
            xpHaz('casillas', 'En un tubo muy alto y sin aire, una moneda se suelta y cae **7 segundos**.', { filas: [{ tex: 'velocidad al soltarla', r: '0 m/s' }, { tex: 'velocidad al final', r: '70 m/s' }, { tex: 'velocidad media', r: '35 m/s' }], fichas: ['0 m/s', '70 m/s', '35 m/s', '7 m/s', '17 m/s', '10 m/s'], pista: 'Piensa cómo empieza, cuánto gana por segundo y qué número queda a mitad de camino.' }, 'Parte de 0, llega a $7 \\times 10 = 70$ y la media es $70 \\div 2 = 35$.')],
          ['Errores sobre la gravedad',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre la gravedad.', { dib: malBien([['en órbita no hay', 'hay, y se orbita'], ['lo pesado gana', 'en vacío, empatan'], ['peso en kilogramos', 'peso en newtons'], ['sale ya con rapidez', 'soltado, parte de 0']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que arriba, en órbita, no hay gravedad. Sin ella no habría órbita.', { f1: 1 }],
              ['Error 2: creer que en el vacío gana lo más pesado. Llegan al tiempo.', { f2: 1 }],
              ['Error 3: escribir el peso en kilogramos. Es una fuerza: newtons.', { f3: 1 }],
              ['Error 4: creer que algo soltado sale ya con velocidad. Empieza en cero.', { f4: 1 }],
              ['Y distingue siempre la caída sin aire de la caída con aire.', {}],
            ], 'Hay gravedad en órbita; sin aire todo cae igual; el peso va en newtons.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una llave soltada, sin contar el aire, va a cerca de 10 m/s al cumplir 1 s'], ['Un satélite ya no siente la gravedad de la Tierra'], ['En un tubo sin aire, una tuerca y un corcho soltados juntos llegan a la par'], ['El peso de un perro es de 12 kg']], pista: 'Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.' }, 'Parte de cero y gana 10 m/s por segundo; sin aire la masa no cambia la caída.')],
        ],
      },
      practica: {
        'Paso a paso: ¿masa o peso?': ['movimiento-bascula-luna'],
        'Orbitar es caer': ['movimiento-cabina-cae'],
        'Paso a paso: ordenar lanzamientos': ['movimiento-canon-orbita'],
        'Más difícil: con aire, la forma importa': ['movimiento-pluma-moneda'],
        'Paso a paso: velocidad final y media': ['movimiento-pozo', 'completa-solucion'],
        'Errores sobre la gravedad': ['caza-error'],
      },
      cierre: 'La gravedad atrae según masa y distancia; sin aire todo cae igual; la masa no cambia, el peso sí; orbitar es caer.',
    });
  }
}
