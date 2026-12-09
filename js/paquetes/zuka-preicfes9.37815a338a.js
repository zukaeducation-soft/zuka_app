// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tutor-icf-en-verbos-1.js
// Clase con tutor de icf-en-verbos-1 (presente simple: sujeto y verbo, la -s, do/does, frecuencia y deducir con horas).
// Errores de hispanohablante: quitar el sujeto, olvidar la -s, «Does she walks?», «She don't», «isn't cook» y doble negación.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-1'] = {
    saludo: 'Hoy vas a contar en inglés lo que la gente hace todos los días: la famosa -s, «do» y «does», y qué tan seguido pasa algo. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    pasos: {
      0: q('En «Samuel swims every day», ¿cuál es la palabra de la acción?', [
        no('«Samuel»', 'Samuel es quien la hace. Pregúntate: ¿qué hace Samuel?'),
        si('«swims»'),
        no('«every day»', 'Eso dice cuándo pasa, no qué pasa.'),
      ], 'Esa palabra es el verbo. Mira otros.'),
      1: q('En español decimos «llueve» sin sujeto. ¿Cómo crees que lo dice el inglés?', [
        no('«Rains»', 'En inglés el sujeto no se quita nunca, ni con la lluvia. ¿Qué palabrita le pondrías?'),
        si('«It rains»'),
        no('«Is rain»', 'Lluvia no «es»: llueve, es una acción. Y también le falta el sujeto.'),
      ]),
      2: { pistas: ['Busca en cada línea qué se hace.'] },
      3: q('«My parents» son tus papás. ¿Con qué pronombre los cambias?', [
        no('«he», porque mi papá es hombre', 'Tu papá solo sería «he», pero son dos personas. ¿Qué pronombre es para varios?'),
        si('«they»'),
        no('«we»', '«We» te incluye a ti. ¿Tú eres uno de tus papás?'),
      ]),
      4: { antes: [{ solo: 'cero', di: 'Cuenta primero: ¿uno o varios? Si es uno, ¿hombre, mujer o cosa? Un bus es una cosa.' }] },
      5: q('«Go to bed» suena a «ir a la cama». ¿Qué quiere decir?', [
        no('Hacer la cama', 'Hacer la cama es otra cosa: «make the bed». Esto pasa al final del día.'),
        si('Acostarse'),
        no('Levantarse', 'Es lo contrario: levantarse es «get up».'),
      ]),
      6: q('«My neighbour has a fish shop.» ¿Quién tiene la pescadería?', [
        no('Mi hijo', 'Hijo es «son». «Neighbour» vive en la casa de al lado.'),
        si('Mi vecino'),
        no('Mi esposa', 'Esposa es «wife». Piensa en quien vive cerca de ti.'),
      ]),
      7: { pistas: ['En cada línea busca la acción y la persona.'] },
      8: q('Para contar lo que haces todos los días, ¿cómo crees que cambia el verbo con «I», «we» o «they»?', [
        no('Lleva una -s', 'La -s es solo para un grupo de sujetos, y no es este.'),
        si('No cambia: va igual'),
        no('Lleva -ing', 'El -ing es para lo que está pasando ahora mismo, no para costumbres.'),
      ]),
      9: { pistas: ['Busca «every» o un día en plural.'] },
      10: { pistas: ['El verbo es la segunda palabra de cada oración.'] },
      11: q('«I work from eight to four.» ¿Qué dice?', [
        no('Trabajo ocho horas, desde las cuatro', 'No se cuentan horas. «From» y «to» marcan el comienzo y el final.'),
        si('Trabajo desde las ocho hasta las cuatro'),
        no('Trabajo a las ocho y a las cuatro', 'No son dos momentos sueltos: es un tramo, de una hora a otra.'),
      ]),
      12: { pistas: ['Una palabra dice primero y otra al final.'] },
      13: {
        antes: [{ elige: '«I study» es yo estudio. ¿Cómo crees que se dice «ella estudia»?', opciones: [
          no('«She study»', 'Igual que con «I» no puede ser: con él o ella el verbo cambia un poco.'),
          no('«She studys»', 'Casi: la -s sí va, pero «study» termina en consonante y «y». Esa «y» cambia.'),
          si('«She studies»'),
        ], bien: 'Mira la regla de la -s.' }],
        despues: [{ vamos: 13, otra: 'Piensa en la -s como un sello que solo reciben los que van solos y no son ni tú ni yo: él, ella o una cosa. A los demás no se les pone.' }],
      },
      14: { pistas: ['Mira cuántos hacen la acción y si el verbo lleva -s.'] },
      15: q('«Wash» termina en «sh». ¿Cómo queda con «she»?', [
        no('«washs»', 'Dilo en voz alta: se traba. Tras «sh» se mete una vocal para que suene.'),
        si('«washes»'),
        no('«wash», sin cambio', 'Con «she» siempre hay marca. Solo falta saber cuál.'),
      ]),
      16: { pistas: ['Mira cómo termina cada verbo y aplica su regla.'] },
      17: q('¿Con qué sujeto va «teaches»?', [
        no('Con «they»', 'Con varios el verbo va sin marca. «Teaches» tiene una.'),
        si('Con «he»'),
        no('Con «I»', 'Con «I» el verbo va solo, sin -s ni -es.'),
      ]),
      18: { pistas: ['Mira solo la terminación de cada forma.'] },
      19: {
        antes: [{ elige: '«My aunt ___ the bus every day.» ¿Cuál va: «take», «takes» o «taking»?', opciones: [
          no('«take»', 'Tu tía es una sola mujer, como «she». ¿Qué marca le toca?'),
          si('«takes»'),
          no('«taking»', 'El -ing no va solo, y es para lo que pasa ahora. Esto es costumbre.'),
        ], bien: 'Primero cuenta el sujeto. Mira.' }],
        despues: [{ vamos: 19, otra: 'Como en un mostrador: primero preguntas «¿para cuántos?». Si es para uno solo (él, ella), le sirves el verbo con -s; si es para varios, sin -s.' }],
      },
      20: { pistas: ['Cuenta quién hace la acción en cada línea.'] },
      21: q('¿Cuál pregunta crees que está bien?', [
        no('«Does she dances?»', 'Ya hay una -s en «does». ¿Hace falta otra en el verbo?'),
        si('«Does she dance?»'),
        no('«Do she dance?»', 'Con «she» la palabra de ayuda también cambia.'),
      ]),
      22: { pistas: ['Mira el sujeto y si la oración pregunta o niega.'] },
      23: { antes: [{ solo: 'cero', di: 'Si te preguntan con «Do you…?», contestas con «I do» o «I don\'t». Si es tu hermano, «he does» o «he doesn\'t».' }] },
      24: q('«___ Mr. Silva play chess?» ¿Qué va al comienzo?', [
        no('«Do»', 'El señor Silva es uno solo, como «he». ¿Qué palabra le toca?'),
        si('«Does»'),
        no('«Is»', '«Is» va con descripciones, no con un verbo de acción como «play».'),
      ]),
      25: { pistas: ['Mira el sujeto de cada una y decide cuál palabra le toca.'] },
      26: {
        antes: [{ elige: 'Quieres decir «Lina no cocina». ¿Cuál está bien?', opciones: [
          no('«Lina isn\'t cook»', 'Es mezclar el «ser» con una acción. Para negar acciones hay otra palabra.'),
          no('«Lina don\'t cook»', 'Lina es una sola mujer. ¿Esa forma va con ella?'),
          si('«Lina doesn\'t cook»'),
        ], bien: 'Mira la negación.' }],
        despues: [{ vamos: 26, otra: '«Does» y «doesn\'t» son como una mochila que carga la -s: si la mochila ya la lleva, el verbo camina liviano, sin -s.' }],
      },
      27: { pistas: ['Dos preguntan y dos niegan. Cuenta el sujeto de cada una.'] },
      28: q('«Does Paola sell cheese?» Ella sí vende. ¿Qué respondes en corto?', [
        no('«Yes, she sells»', 'La respuesta corta no repite el verbo de la acción: repite la palabra de ayuda.'),
        si('«Yes, she does»'),
        no('«Yes, she is»', '«Is» respondería una pregunta con «Is». Esta empezó con «Does».'),
      ]),
      29: { pistas: ['La respuesta repite la palabra de ayuda de la pregunta.'] },
      30: q('«I never eat fish.» ¿Cuántas veces comes pescado?', [
        no('A veces', 'A veces sería «sometimes». «Never» es más fuerte.'),
        si('Ninguna vez'),
        no('Siempre', 'Siempre es «always». Este es lo contrario.'),
      ]),
      31: { pistas: ['Una es todos los días, otra de vez en cuando y otra ninguna vez.'] },
      32: q('Lina come fruta cinco días de siete. ¿Qué palabra usas?', [
        no('«always»', 'Esa es para los siete días. Le faltan dos.'),
        si('«usually»'),
        no('«sometimes»', 'Esa es para unos pocos días. Cinco de siete es mucho más.'),
      ]),
      33: { pistas: ['Ni ninguno ni casi todos: unos pocos días.'] },
      34: q('¿Cuál está bien para decir que Iván nunca va caminando?', [
        no('«Iván doesn\'t never walk»', 'Son dos negaciones juntas. En español se usan, pero en inglés una sola basta.'),
        si('«Iván never walks»'),
        no('«Iván never walk»', '«Never» no se lleva la -s. Iván sigue siendo uno solo.'),
      ]),
      35: { pistas: ['Busca la que habla de Sara y niega.'] },
      36: q('Quieres saber dónde vive tu amiga. ¿Con qué palabra empiezas?', [
        no('«What»', 'Esa pregunta qué cosa. Tú buscas un lugar.'),
        si('«Where»'),
        no('«When»', 'Esa pregunta cuándo, un momento.'),
      ]),
      37: { pistas: ['La primera palabra dice qué se busca.'] },
      38: {
        antes: [{ elige: 'Una enfermera trabaja de 10 de la noche a 6 de la mañana. ¿Qué pasa con «She works at midnight»?', opciones: [
          no('Está escrita', 'Busca «midnight» en el texto: ¿aparece?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: la medianoche, ¿está entre las 10 de la noche y las 6?'),
        ], bien: 'Mira cómo se deduce con horas.' }],
      },
      39: { antes: [{ solo: 'cero', di: 'Pon las horas en una línea: de 7 a 12 está en clase. Luego mira dónde cae cada hora que te nombran.' }], pistas: ['¿Las 9 caen entre las 7 y las 12?'] },
      40: q('¿Cuál está bien?', [
        no('«He walk home»', 'Con «he» falta el sello de siempre.'),
        no('«She don\'t walk home»', 'Con «she» la negación cambia de forma.'),
        si('«He walks home»'),
      ]),
      41: { pistas: ['Mira el sujeto de cada una y la forma que lo sigue.'] },
      42: q('«Paula ___ English on Mondays.» ¿Qué va?', [
        no('«study»', 'Paula es una sola: le falta el sello del verbo.'),
        si('«studies»'),
        no('«studying»', 'El -ing no va solo, y «on Mondays» es una costumbre.'),
      ]),
      43: { pistas: ['«My friends» son varias personas.'] },
      44: { pistas: ['«My father» es uno; «go» termina en «o».'] },
    },
    final: { elige: 'Para cerrar: tu hermana va al colegio en bus casi todos los días y nunca camina. ¿Cuál lo dice bien?', opciones: [
      no('«She usually go by bus and she doesn\'t never walk»', 'Le falta la marca a «go», y sobra una negación con «never».'),
      si('«She usually goes by bus and she never walks»'),
      no('«She always goes by bus and she don\'t walk»', '«Always» es todos los días, y con «she» la negación es otra.'),
    ], bien: 'Sujeto, la -s, «does» y la frecuencia: ya cuentas una rutina en inglés.' },
    nota: '«Neighbour» es la forma británica; en Estados Unidos se escribe «neighbor». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-verbos-2.js
// Clase con tutor de icf-en-verbos-2 (presente continuo: am/is/are + -ing, negar, preguntar, ahora o costumbre).
// Errores de hispanohablante: «She singing» sin «is», «Do you dancing?», «I am like it», «makeing», «siting».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-2'] = {
    saludo: 'Hoy vas a contar en inglés lo que está pasando ahora mismo y a separarlo de lo que pasa siempre. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«Tomo café» y «estoy tomando café». ¿Crees que en inglés también son dos formas distintas?', [
        no('No, en inglés se dice igual', 'En español ya cambia la forma según si es costumbre o es ahora. ¿Por qué el inglés no lo marcaría?'),
        si('Sí: una para costumbre y otra para ahora'),
        no('Sí, pero solo cambia la palabra de tiempo', 'La palabra de tiempo ayuda, pero el verbo también cambia de forma.'),
      ], 'Mira la diferencia.'),
      1: { pistas: ['Busca la forma del verbo y la palabra de tiempo.'] },
      2: q('«My brother and I ___.» ¿Qué forma de «to be» va?', [
        no('«am», porque está «I» al lado', 'No mires solo la palabra más cercana: el sujeto completo es tu hermano y tú.'),
        si('«are»'),
        no('«is», porque es mi hermano', 'Tu hermano solo sería «is», pero estás tú también. ¿Cuántos son?'),
      ]),
      3: { pistas: ['Cuenta el sujeto de cada una antes de decidir.'] },
      4: q('«Dad is fixing the bicycle.» ¿Qué hace papá?', [
        no('Pinta la bicicleta', 'Pintar es «paint». «Fix» tiene que ver con herramientas.'),
        si('Arregla la bicicleta'),
        no('Monta en bicicleta', 'Montar es «ride». «Fix» es dejar algo funcionando otra vez.'),
      ]),
      5: q('«The baby is asleep.» ¿Cómo está el bebé?', [
        no('Despierto', 'Es lo contrario. Fíjate en la raíz «sleep», dormir.'),
        si('Dormido'),
        no('Llorando', 'Llorar es «cry». «Asleep» viene de «sleep».'),
      ]),
      6: { pistas: ['Busca el verbo de cada oración y recuerda su sentido.'] },
      7: {
        antes: [{ elige: 'Para decir «estoy cocinando», ¿qué piezas crees que necesitas?', opciones: [
          no('Solo «cooking»', 'En español tampoco basta «cocinando»: falta el «estoy». ¿Cuál es su pareja inglesa?'),
          si('«am» y «cooking»'),
          no('«do» y «cook»', '«Do» ayuda en las costumbres, no en lo que pasa ahora.'),
        ], bien: 'Son dos piezas. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un tren de dos vagones: el primero (am, is, are) dice quién va, y el segundo (verbo con -ing) dice qué está pasando. Sin uno de los dos, no arranca.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Es la misma regla de «to be»: «I» con am, una persona o cosa con is y varios con are.' }] },
      9: { pistas: ['Busca «am» o «is» antes de un verbo con -ing.'] },
      10: q('«Felipe and Nico ___ dancing.» ¿Qué va?', [
        no('«is», porque Nico va al lado', 'El verbo mira a todo el sujeto, no solo a la palabra vecina.'),
        si('«are»'),
        no('«do»', '«Do» no va con un verbo en -ing.'),
      ]),
      11: { pistas: ['Cuenta cuántos son en cada línea.'] },
      12: q('«Make» termina en «e». ¿Cómo crees que queda con -ing?', [
        no('«makeing»', 'Dilo en voz alta: la «e» no suena y estorba. ¿Qué le pasará?'),
        si('«making»'),
        no('«makking»', 'Doblar la consonante es para otros verbos cortos, como «sit». Aquí el cambio es otro.'),
      ]),
      13: { pistas: ['Una pierde la «e», otra dobla la «m» y otra no cambia.'] },
      14: {
        antes: [{ elige: '«Mónica is ___ a letter.» ¿Cuál va: «read», «reads» o «reading»?', opciones: [
          no('«read»', 'Después de «is» el verbo solo no dice que está pasando. Le falta algo.'),
          no('«reads»', 'La -s es de costumbre, y ya hay un «is». ¿Qué terminación pide «is»?'),
          si('«reading»'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un enchufe: «is» es el enchufe y solo encaja la clavija con -ing. La forma sola o con -s es de otro aparato, el de las costumbres.' }],
      },
      15: { pistas: ['Mira lo que está antes del hueco: is o are.'] },
      16: q('¿Cómo crees que se pregunta «¿está durmiendo el bebé?»?', [
        no('«Does the baby sleeping?»', '«Does» es para costumbres y no va con -ing. ¿Qué palabra ya está en la oración?'),
        si('«Is the baby sleeping?»'),
        no('«The baby is sleeping?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
      ]),
      17: { pistas: ['Las preguntas empiezan con «to be».'] },
      18: q('«She ___ studying.» Quieres decir que NO está estudiando. ¿Qué va?', [
        no('«doesn\'t»', 'Esa niega costumbres. Con -ing, la negación se pega a otra palabra.'),
        si('«isn\'t»'),
        no('«not is»', 'El «not» va después de «is», no antes.'),
      ]),
      19: { pistas: ['Cuenta el sujeto de cada línea.'] },
      20: q('«Is Sara baking?» Sí está horneando. ¿Qué respondes?', [
        no('«Yes, she does»', 'La pregunta empezó con «Is», no con «Does». ¿Qué palabra se repite?'),
        si('«Yes, she is»'),
        no('«Yes, she\'s»', 'Con «yes» la respuesta corta no se junta: va completa.'),
      ]),
      21: { pistas: ['Mira con qué palabra empieza la pregunta.'] },
      22: q('«Every day she ___.» ¿Cuál va: «runs» o «is running»?', [
        no('«is running»', '«Every day» habla de lo que se repite. ¿Esa forma es de ahora o de siempre?'),
        si('«runs»'),
        no('Las dos van igual', 'Cada palabra de tiempo pide su forma. Esta es de costumbre.'),
      ]),
      23: { pistas: ['Una pasa ahora y la otra es una costumbre.'] },
      24: {
        antes: [{ elige: '«He cooks on Mondays.» ¿En qué punto de la línea va?', opciones: [
          no('«right now»', 'No tiene «is» ni -ing. ¿Pasa en este instante?'),
          si('«usually»'),
          no('«in the past»', 'El verbo no termina en -ed. ¿Ya pasó?'),
        ], bien: 'Mira la línea.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Tres pistas: con -ed, ya pasó; con am, is o are y -ing, es ahora; solo o con -s, es costumbre.' }] },
      26: q('«She skates.» ¿Pasa ahora mismo?', [
        no('Sí, porque tiene -s', 'La -s sola es la marca de costumbre con «she». ¿Hay «is» delante?'),
        si('No: dice lo que hace en general'),
        no('Sí, porque no dice cuándo', 'Que no haya palabra de tiempo no la vuelve de ahora. Mira la forma.'),
      ]),
      27: { pistas: ['Busca la pareja de «to be» con un verbo en -ing.'] },
      28: q('Un párrafo empieza «And me?». ¿De quién habla?', [
        no('Del profesor', 'El profesor sería «my teacher». «Me» es otra persona.'),
        si('De quien escribe'),
        no('De un amigo', 'Un amigo sería «my friend». «Me» es yo.'),
      ]),
      29: { pistas: ['Mira cómo empieza cada uno: yo, otra persona o un saludo.'] },
      30: {
        antes: [{ elige: 'El texto dice que Valentina barre. Alguien dice: «Her brother is sweeping». ¿Qué cambió?', opciones: [
          no('Qué hace', 'La acción, barrer, es la misma. Mira la persona.'),
          si('Quién lo hace'),
          no('Cuándo lo hace', 'Las dos frases son de ahora. ¿Quién barre?'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 30, otra: 'Como revisar una foto del grupo: si alguien dice que tu primo tiene el balón, miras la foto y ves quién lo tiene de verdad. Esa imagen lo desmiente.' }],
      },
      31: { pistas: ['Busca la que dice qué está haciendo Mateo.'] },
      32: q('«Sit» y «stop» son cortos. ¿Cómo quedan con -ing?', [
        no('«siting» y «stoping»', 'Así la vocal sonaría larga. El inglés protege su sonido corto con un truco.'),
        si('«sitting» y «stopping»'),
        no('«sitng» y «stopng»', 'No se quita nada: se agrega -ing completo.'),
      ]),
      33: { pistas: ['Revisa la «e» final y las consonantes dobles.'] },
      34: q('Te gusta la pizza ahora mismo. ¿Cuál está bien?', [
        no('«I am liking pizza»', '«Like» es un gusto, no una acción que dure. No se pone en -ing.'),
        no('«I am like pizza»', 'Sobra el «am»: con «like» no se usa «to be».'),
        si('«I like pizza»'),
      ]),
      35: { pistas: ['Revisa que estén las dos piezas y que «to be» concuerde.'] },
      36: q('«Listen! Someone ___ the piano.» ¿Qué va?', [
        no('«plays»', '«Listen!» avisa que pasa en este instante. ¿Esa forma es de ahora?'),
        si('«is playing»'),
        no('«are playing»', '«Someone» es una sola persona.'),
      ]),
      37: { pistas: ['«At the moment» es ahora y «we» son varios.'] },
      38: { pistas: ['«Be quiet!» avisa que pasa ahora; «the children» son varios.'] },
    },
    final: { elige: 'Para cerrar: tu hermano siempre juega fútbol los sábados, pero hoy está estudiando. ¿Cuál lo dice bien?', opciones: [
      no('«He is playing football on Saturdays, but today he studies»', 'Las formas quedaron cruzadas: la costumbre lleva la -s y lo de hoy lleva «is» con -ing.'),
      si('«He plays football on Saturdays, but today he is studying»'),
      no('«He plays football on Saturdays, but today he studying»', 'Casi. A lo de hoy le falta una pieza antes del -ing.'),
    ], bien: 'Costumbre con la -s, lo de ahora con «is» y -ing: ya distingues los dos presentes.' },
    nota: '«Lie», acostarse, también es «mentir»: las dos dan «lying». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-verbos-3.js
// Clase con tutor de icf-en-verbos-3 (el pasado: was y were, -ed, irregulares, did y didn't, leer una historia).
// Antes de cada explicación el estudiante predice; los errores son los de un hispanohablante (goed, didn't went, «no» delante).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-3'] = {
    saludo: 'Hoy vas a contar lo que **ya pasó** en inglés: un paseo al campo, ayer y la semana pasada. Yo te pregunto primero y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('En «I saw her two days ago», ¿qué crees que quiere decir «ago»?', [
        no('Dentro de (dos días)', 'Fíjate en «saw»: es algo que ya viste. ¿Puede ser algo que todavía no llega?'),
        si('Hace (dos días)'),
        no('Durante (dos días)', 'No dice cuánto duró, sino cuándo fue. Piensa en el reloj mirando hacia atrás.'),
      ], 'Mira las palabras que anuncian el pasado.'),
      2: q('En una historia del campo aparece «The weather was warm». ¿De qué habla?', [
        no('Del tiempo que duró el viaje', 'En español «tiempo» sirve para las dos cosas, pero en inglés no. «Warm» es una sensación del aire.'),
        si('Del clima: estaba tibio'),
        no('De que el viaje fue aburrido', 'Aburrido es otra palabra de la lista. «Warm» habla de la temperatura, no del ánimo.'),
      ], 'Estas son las palabras del paseo.'),
      3: q('«Lose» y «look for» se parecen en la historia de un balón perdido. ¿Qué crees que es «look for»?', [
        no('Mirar hacia', '«Look» solo es mirar, pero con «for» cambia. ¿Qué haces cuando algo se te perdió?'),
        si('Buscar'),
        no('Encontrar', 'Encontrar es el final feliz. Antes de eso, ¿qué estás haciendo con los ojos y las manos?'),
      ], 'Los verbos del paseo, en su forma normal.'),
      5: q('Hoy dirías «I am at home». ¿Cómo crees que se dice «yo estaba en casa»?', [
        no('I were at home', 'Hay dos formas del pasado de «to be». Cuenta: ¿«I» es uno o son varios?'),
        si('I was at home'),
        no('I am at home yesterday', 'Una palabra de tiempo no basta: el verbo mismo tiene que cambiar a pasado.'),
      ], 'Mira con quién va cada forma.'),
      8: q('«You» puede ser una sola persona. En pasado, ¿qué crees que lleva: «you was» o «you were»?', [
        no('«You was», porque es uno', 'Contar funciona con casi todos, pero «you» tiene su propia costumbre. ¿Qué lleva hoy: «you is» o «you are»?'),
        si('«You were», siempre'),
        no('Depende de si es hombre o mujer', 'El inglés no cambia el verbo por eso. Piensa en qué forma lleva «you» en el presente.'),
      ], 'Hay un truco que conecta hoy con ayer.'),
      10: q('¿Cómo dirías «los perros no estaban adentro»?', [
        no('The dogs no were inside', 'En español el «no» va delante, pero en inglés el «not» se pega después del verbo.'),
        no('The dogs wasn\'t inside', 'La negación está bien puesta, pero cuenta: ¿cuántos perros son?'),
        si('The dogs weren\'t inside'),
      ], 'Mira las cuatro formas juntas.'),
      12: q('«Play» es jugar. ¿Cómo crees que se dice «jugó»?', [
        no('Plays', 'Esa -s es de costumbre: «she plays every day». ¿Habla de algo que ya terminó?'),
        si('Played'),
        no('Playing', 'Con -ing la acción sigue en curso. Buscas algo que ya acabó.'),
      ], 'Muchos verbos hacen lo mismo.'),
      14: q('«Stop» es parar. ¿Cómo crees que se escribe «paró»?', [
        no('Stoped', 'Suena bien, pero mira el final: consonante, vocal, consonante. Hay algo que se repite antes de la terminación.'),
        si('Stopped'),
        no('Stopt', 'Así suena, sí, pero no se escribe como suena. La terminación del pasado es la de siempre.'),
      ], 'Hay unas pocas reglas para escribir y oír la -ed.'),
      16: q('«Yesterday Mateo ___ soccer.» ¿Qué forma va?', [
        no('Play', 'La forma normal no dice que ya pasó. ¿Qué te avisa «yesterday»?'),
        no('Plays', 'La -s es de lo que se hace siempre. ¿Ayer es una costumbre?'),
        si('Played'),
      ], 'Mira cómo se descarta cada una.'),
      18: q('«Go» es ir. Muchos dicen «goed» para «fue». ¿Crees que está bien?', [
        no('Sí, todos los verbos suman -ed', 'Muchos sí, pero no todos. ¿Has oído «goed» en alguna canción o serie?'),
        si('No, «go» tiene su propio pasado'),
        no('Sí, pero solo al hablar', 'Ni al hablar ni al escribir. Algunos verbos muy comunes no siguen la regla.'),
      ], 'Estos son los que cambian a su manera.'),
      20: q('«Find» es encontrar. ¿Cuál crees que es su pasado?', [
        no('Finded', 'La regla de -ed no le sirve a este verbo. Busca una forma que cambie por dentro.'),
        si('Found'),
        no('Fand', 'Cambiar solo una vocal funciona con «drink, drank», pero este verbo cambia más.'),
      ], 'Más parejas de presente y pasado.'),
      22: q('¿«Bought» es regular o irregular?', [
        no('Regular, porque termina en «t»', 'Los regulares terminan en una letra fija, y no es esa. ¿Se parece «bought» a «buy» más una terminación?'),
        si('Irregular'),
        no('No es pasado', '«Bought» sí es pasado: compró. La pregunta es si siguió la regla para llegar ahí.'),
      ], 'Mira cómo se clasifica uno por uno.'),
      24: q('«She gave me a book», sin palabra de tiempo. ¿Cuándo pasó?', [
        no('Pasa ahora mismo', 'Para «ahora mismo» haría falta «is» y -ing. ¿Ves algo de eso?'),
        no('Lo hace siempre', 'Para costumbre sería «gives», con -s. Mira bien la forma del verbo.'),
        si('Ya pasó'),
      ], 'Ubiquemos todo en la línea del tiempo.'),
      26: q('Para preguntar «¿dormiste?», ¿cuál crees que va?', [
        no('You slept?', 'Así se pregunta en español, solo con el tono. En inglés hace falta una palabra que abra la pregunta.'),
        si('Did you sleep?'),
        no('Did you slept?', 'Vas bien con la palabra de adelante, pero ¿hace falta marcar el pasado dos veces?'),
      ], 'Una sola palabrita lleva el pasado.'),
      28: {
        antes: [{ elige: '¿Cómo dirías «no encontramos el balón»?', opciones: [
          no('We didn\'t found the ball', 'La negación ya está y ya marca el pasado. ¿Necesita el verbo marcarlo otra vez?'),
          no('We no found the ball', 'Ese «no» delante es la costumbre del español. En inglés la negación pide su ayudante.'),
          si('We didn\'t find the ball'),
        ], bien: 'Míralo en la historia.' }],
        despues: [{ vamos: 28, otra: 'Piensa en una mochila que solo carga una cosa: si «did» ya lleva el pasado, el verbo va con las manos vacías, en su forma normal.' }],
      },
      29: { antes: [{ solo: 'cero', di: 'Truco: busca «did» o su negación. Si aparece, el verbo que sigue va **sin** -ed y sin cambiar.' }], pistas: ['Revisa el verbo que va justo después de «did».', 'Si ese verbo ya está en pasado, la oración marca el pasado dos veces.'] },
      30: q('En «We arrived at the farm and I took photos», ¿qué tienen de distinto los dos verbos?', [
        no('Nada: los dos suman -ed', 'Mira el segundo: ¿termina en -ed? ¿Se parece a «take»?'),
        si('Uno suma -ed y el otro cambia'),
        no('Uno es pasado y el otro presente', 'Los dos cuentan lo que ya pasó en el paseo. La diferencia está en cómo llegaron al pasado.'),
      ], 'En una historia se mezclan.'),
      32: q('Una historia dice «In the evening we ate fish» y luego «In the morning we packed». ¿Qué pasó primero?', [
        no('Comer pescado, porque se lee primero', 'El orden del texto no siempre es el orden de los hechos. ¿Qué parte del día llega antes?'),
        si('Empacar'),
        no('No se puede saber', 'Sí se puede: las palabras de tiempo lo dicen. ¿Cuál es antes, «morning» o «evening»?'),
      ], 'Las palabras de tiempo ordenan la historia.'),
      34: {
        antes: [{ elige: 'Una niña compartió la mitad de su comida con un amigo. La historia no dice «kind». ¿Se puede decir que fue amable?', opciones: [
          no('No, porque no está escrito', 'No todo lo que se sabe está escrito. ¿Qué te dicen sus acciones de ella?'),
          si('Sí, se deduce de lo que hizo'),
          no('Sí, porque está escrito', 'Busca la palabra «kind» en la historia: no aparece. Entonces, ¿de dónde sale?'),
        ], bien: 'Hay tres casos. Míralos.' }],
        despues: [{ vamos: 34, otra: 'Como un detective: si ves huellas de barro en el piso, nadie te dijo que alguien entró, pero lo deduces. Si no hay nada, no puedes afirmarlo.' }],
      },
      36: q('Te preguntan qué pasó en la historia, EXCEPT. ¿Qué buscas?', [
        no('Lo que más se repite', 'EXCEPT pide lo contrario de lo común. ¿Qué frase se queda sin lugar en el texto?'),
        si('La frase que no está en ningún párrafo'),
        no('Lo que pasó al final', 'El orden no importa aquí. Ata cada opción a su párrafo y mira cuál sobra.'),
      ], 'Así se hace, párrafo por párrafo.'),
      38: q('¿Cuál de estas oraciones está bien escrita?', [
        no('Did she came?', 'Tras «did» el verbo vuelve a su forma normal. ¿Está así aquí?'),
        no('They was late', 'Mira el sujeto: ¿es uno o son varios?'),
        si('We were hungry'),
      ], 'Estos son los tropiezos más comunes.'),
      40: q('«Last year we ___ to the sea.» ¿Qué palabra decide la respuesta?', [
        no('«We», el sujeto', 'En pasado la forma es igual para todos. ¿Qué parte de la oración dice cuándo pasó?'),
        si('«Last year»'),
        no('«The sea», el lugar', 'El lugar no cambia el verbo. Busca la que dice cuándo.'),
      ], 'Mira cómo se descartan las opciones.'),
      41: { pistas: ['Es una pregunta en pasado: ¿qué palabra la abre?', 'Fíjate en «see»: no cambió. Eso pasa solo con un ayudante.'] },
    },
    final: { elige: 'Para cerrar: «___ your brother call you yesterday? No, he ___.» ¿Qué va en los dos huecos?', opciones: [
      no('Was / wasn\'t', 'Esas son del verbo «to be». Aquí ya hay otro verbo, «call». ¿Qué ayudante pide?'),
      si('Did / didn\'t'),
      no('Did / didn\'t called', 'El ayudante ya marca el pasado. ¿Hace falta repetirlo en el verbo?'),
    ], bien: 'Was y were, -ed, irregulares y did: ya cuentas el pasado.' },
    nota: 'Los sonidos de la -ed se escribieron como suenan en español («jelpt», «uónted»): son aproximados.',
  };
})();
;
//#archivo js/tutor-icf-en-vocabulario-1.js
// Clase con tutor de icf-en-vocabulario-1 (contexto, la palabra que encaja, parejas de palabras, partículas y falsos amigos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-1'] = {
    saludo: 'Hoy vas a escoger la palabra justa en inglés sin diccionario: mirando lo que la rodea y desconfiando de las que se parecen al español.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«I drink milk from a glass» y «The window is made of glass». ¿Qué pasa con «glass»?', [
        no('Significa lo mismo en las dos', 'Tomar leche de una ventana sería raro. ¿Qué cosa sostienes al tomar leche?'),
        si('Cambia de sentido: vaso en una y vidrio en otra'),
        no('Una de las dos frases está mal escrita', 'Las dos son correctas. En español también pasa: «banco» para sentarse y para guardar plata.'),
      ], 'Las palabras de alrededor deciden. Mira.'),
      2: {
        antes: [{ elige: '«It was raining, so I took my ___.» ¿Qué encaja?', opciones: [
          no('sunglasses', 'Mira lo que va antes: «raining». ¿Para qué sirven unas gafas de sol con lluvia?'),
          si('umbrella'),
          no('sing', 'Fíjate en «my»: después va una cosa tuya. ¿«Mi cantar» suena bien?'),
        ], bien: 'Mira cómo se revisan sentido y gramática.' }],
        despues: [{ vamos: 2, otra: 'Es como una pieza de rompecabezas: tiene que tener el dibujo correcto y también la forma de los bordes. Sentido es el dibujo; gramática, el borde.' }],
      },
      3: { pistas: ['Si algo está muy caliente, ¿qué haces antes de comerlo?', 'Busca una acción que tenga que ver con el tiempo, un minuto.'] },
      4: q('Quieres decir «hacer la tarea». ¿Cómo va en inglés?', [
        no('«make my homework»', 'En español todo es «hacer», pero en inglés «make» es para crear algo nuevo, como un pastel. ¿La tarea se fabrica o se realiza?'),
        si('«do my homework»'),
        no('Las dos valen igual', 'Un hablante nativo nota la diferencia de inmediato. Algunas palabras tienen su compañía fija.'),
      ], 'En inglés, cada verbo tiene su compañía.'),
      5: { antes: [{ solo: 'cero', di: 'Truco: «say» va con lo que se dice («say hello») y «tell» va con **a quién** se le dice («tell me»).' }] },
      6: q('«My grandmother looks after my little brother.» ¿Qué hace la abuela?', [
        no('Lo mira por detrás', 'Es traducir pieza por pieza: «look» y «after». Juntos dicen otra cosa. ¿Qué hace una abuela con un niño pequeño?'),
        si('Lo cuida'),
        no('Lo busca', 'Buscar sería «look for». Aquí la partícula es otra y cambia el sentido.'),
      ], 'La partícula manda. Mira.'),
      7: { pistas: ['No encuentra las llaves: ¿qué está haciendo?', 'Recuerda los verbos con partícula que acabas de ver.'] },
      8: {
        antes: [{ elige: '«Actually, I don\'t like coffee.» ¿Qué significa «actually»?', opciones: [
          no('Actualmente', 'Se parece al español, pero aquí es un falso amigo. ¿Tiene sentido «actualmente no me gusta el café» como corrección?'),
          si('En realidad'),
          no('Activamente', 'Ni la forma ni el sentido cuadran. La frase corrige algo que el otro creía.'),
        ], bien: 'Hay más disfrazadas. Mira.' }],
        despues: [{ vamos: 8, otra: 'Son como gemelos que no son la misma persona: se parecen por fuera, pero cada uno tiene su nombre. Si el sentido no encaja, desconfía del parecido.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Embarrassed» parece «embarazada», pero no tiene nada que ver con bebés. Piensa en lo que se siente al olvidar un nombre.' }] },
      10: q('«We missed the bus, so we ___ a taxi.» ¿Qué verbo encaja?', [
        no('missed', 'Esa palabra ya está antes en la oración. Copiar una palabra del texto no la hace correcta.'),
        no('made', '«Make» es fabricar. ¿Alguien fabrica un taxi para ir a casa?'),
        si('took'),
      ], 'Mira cómo el examen pone cada trampa.'),
      12: { pistas: ['Le ofrecieron un trabajo y luego hay un «but». ¿Lo aceptó?', 'Recuerda «turn down» del paso de las partículas.'] },
    },
    final: { elige: 'Para cerrar: «I was so ___ when I fell in front of the whole class.» ¿Qué completa?', opciones: [
      no('pregnant', 'Esa sería la palabra para «embarazada». ¿Tiene que ver con caerse en clase?'),
      si('embarrassed'),
      no('excited', 'Emocionado es una alegría. ¿Te alegra caerte frente a todos?'),
      no('library', 'Además del sentido, mira la gramática: después de «so» va cómo te sientes, no un lugar.'),
    ], bien: 'Contexto, compañía, partícula y desconfianza del parecido: así se escoge la palabra.' },
    nota: 'Las parejas como «make» y «do» tienen excepciones; aquí van las más comunes.',
  };
})();
;
//#archivo js/tutor-icf-en-vocabulario-2.js
// Clase con tutor de icf-en-vocabulario-2 (clases de palabras, familias por el final, prefijos, -ed o -ing y conectores).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-2'] = {
    saludo: 'Hoy vas a ver que el final de una palabra en inglés te dice qué clase es, y que un conector decide si dos ideas chocan o se suman.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En «The music is loud», ¿qué hace la palabra «loud»?', [
        no('Nombra una cosa', 'La cosa ya está nombrada: «music». ¿«Loud» es otra cosa o dice algo de ella?'),
        si('Dice cómo es la música'),
        no('Es una acción', 'La acción de la frase es «is». ¿Se puede «loud» algo, como se puede «play»?'),
      ], 'Hay cuatro clases que se usan todo el tiempo. Mira.'),
      2: {
        antes: [{ elige: '«care» es cuidado. Si alguien maneja «con cuidado», ¿qué palabra usas?', opciones: [
          no('careful', 'Esa dice cómo es una persona: «a careful driver». Aquí preguntas cómo se hace la acción.'),
          si('carefully'),
          no('caretion', 'Ese final forma cosas, no maneras, y esa palabra ni existe. ¿Qué final dice cómo se hace algo?'),
        ], bien: 'Mira qué dice cada final.' }],
        despues: [{ vamos: 2, otra: 'Los finales son como uniformes: por la camiseta sabes de qué equipo es el jugador. «-ly» es el uniforme de los que dicen cómo se hace algo.' }],
      },
      3: { pistas: ['Pregúntate: ¿la palabra dice cómo es él o cómo maneja?', 'Busca el final que viste para «cómo se hace».'] },
      4: q('La película no te gustó: te dio sueño. ¿Qué dices?', [
        no('«I am boring»', 'Así dices que tú aburres a los demás. ¿Eres tú el que causa el aburrimiento?'),
        si('«I am bored» y «The film is boring»'),
        no('«The film is bored»', 'Una película no siente nada. El final que dice «siente» va con personas.'),
      ], 'Mira los prefijos y los finales -ed e -ing.'),
      5: { antes: [{ solo: 'cero', di: 'Regla corta: **-ed** es como se siente alguien; **-ing** es lo que causa ese sentimiento. Una noticia no siente: causa.' }] },
      6: q('«It was raining. ___, we went to the beach.» ¿Qué conector va?', [
        no('Therefore', '¿La lluvia es la razón para ir a la playa? «Therefore» presenta un resultado esperado.'),
        no('Moreover', '«Moreover» suma algo del mismo lado. ¿Ir a la playa va en la misma dirección que la lluvia?'),
        si('However'),
      ], 'Cada conector hace un trabajo distinto.'),
      7: { pistas: ['¿Pequeño y cómodo van en la misma dirección o chocan?', 'Busca el conector de contraste que viste.'] },
      8: {
        antes: [{ elige: '«She studied a lot. ___, she passed the exam.» ¿Qué conector va?', opciones: [
          no('However', 'Suena bien, pero «however» anuncia una sorpresa. ¿Te sorprende que pase quien estudió?'),
          si('Therefore'),
          no('Although', '«Although» une dos ideas que chocan en una sola oración. ¿Estudiar y pasar chocan?'),
        ], bien: 'Mira cómo un conector cambia la lógica.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una carretera: «therefore» sigue derecho, hacia lo que se esperaba; «however» es una curva, un giro que no se esperaba. Antes de escoger, mira si el camino gira.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿lo segundo se esperaba después de lo primero? Si sí, es un resultado; si no, es una sorpresa.' }] },
      10: q('«She is very ___. She always smiles.» Las opciones son friend, friendship, unfriendly y friendly. ¿Cuál?', [
        no('friend', 'Después de «very» va cómo es alguien, no una cosa. ¿Se puede ser «muy amigo» con esa palabra en inglés?'),
        no('unfriendly', 'La clase está bien, pero «un-» voltea el sentido. ¿Alguien que siempre sonríe es antipático?'),
        si('friendly'),
        no('friendship', 'El final «-ship» nombra una cosa, la amistad. Después de «very» no va una cosa.'),
      ], 'Primero la clase, luego el sentido. Mira.'),
      12: { pistas: ['«Although» pide algo que choque con «delicious».', '¿Cómo esperarías que no estuviera una sopa rica?'] },
    },
    final: { elige: 'Para cerrar: «The trip was long. ___, the children were not ___.» ¿Qué pareja completa?', opciones: [
      no('Therefore / bored', 'Si fue un viaje largo, lo esperado sería aburrirse. ¿Decir «por eso no se aburrieron» tiene lógica?'),
      si('However / bored'),
      no('However / boring', 'El conector va bien, pero los niños sienten, no causan. Revisa el final.'),
      no('Moreover / boringly', 'Ese conector suma del mismo lado y después de «were» no va un «cómo se hace».'),
    ], bien: 'Clase de palabra, final y conector: cada pista dice qué va en el hueco.' },
    nota: 'Los finales son una guía: hay palabras como «friendly», que termina en -ly y es adjetivo, no adverbio.',
  };
})();
;
//#archivo js/tutor-icf-lc-argumento-1.js
// Clase con tutor de icf-lc-argumento-1 (tesis, tema, razones, objeción y respuesta, premisas y tesis al final).
// Antes de cada explicación, el estudiante predice qué parte de un argumento es cada oración.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-1'] = {
    saludo: 'Hoy vas a ver el esqueleto de un argumento: qué se defiende y con qué se sostiene. Es lo mismo que haces cuando pides permiso para salir. Yo pregunto y tú lo armas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Le pides a tu mamá ir al paseo: «Ya hice las tareas y vuelvo antes de las seis». ¿Qué quieres que ella acepte?', [
        no('Que ya hiciste las tareas', 'Eso lo dices para algo, no es lo que buscas. ¿Para qué le cuentas lo de las tareas?'),
        no('Que vuelves a las seis', 'Esa también es una de las cosas que das para convencerla. ¿Qué es lo que pides?'),
        si('Que te deje ir al paseo'),
      ], 'Eso que se quiere lograr tiene nombre. Mira.'),
      2: q('¿Cuál de estas es una tesis?', [
        no('«El reciclaje en el colegio»', 'Eso dice de qué se habla, pero no afirma nada. ¿Alguien podría decir «no estoy de acuerdo» con eso?'),
        no('«El colegio tiene tres canecas»', 'Eso se cuenta y se comprueba contando. ¿Hay algo que discutir?'),
        si('«El colegio debería separar la basura»'),
      ], 'Hay una prueba sencilla para reconocerla.'),
      1: { antes: [{ solo: 'cero', di: 'La tesis es lo que se **pide** o se **defiende**. Las razones responden «¿por qué?». Busca la oración que pide algo.' }] },
      4: {
        antes: [{ elige: 'Tesis: «Hay que cerrar la calle los domingos para jugar». ¿Cuál NO es una razón?', opciones: [
          no('«Los niños no tienen dónde jugar»', 'Prueba: «Hay que cerrarla porque los niños no tienen dónde jugar». ¿Suena bien?'),
          si('«La calle es la número 12»'),
          no('«En otro barrio funcionó»', 'Prueba unirla con «porque». ¿Que haya funcionado en otra parte apoya la idea?'),
        ], bien: 'Una razón responde «¿por qué?».' }],
        despues: [{ vamos: 4, otra: 'Piensa en una mesa: la tesis es el tablero y las razones son las patas. El color del mantel no sostiene nada, aunque esté encima.' }],
      },
      5: { pistas: ['Une cada oración con la tesis usando «porque» y escucha si suena.', 'Las puertas y el calendario no dicen por qué abrir el sábado.'] },
      6: q('Propones una huerta en el colegio. ¿Por qué conviene nombrar lo que diría alguien que no está de acuerdo?', [
        no('Para darle la razón y cambiar de idea', 'Nombrar una objeción no es rendirse. ¿Qué pasa si la contestas bien?'),
        si('Para contestarla y que la propuesta quede más firme'),
        no('No conviene: debilita la propuesta', 'Si nadie la nombra, el que no está de acuerdo igual la piensa. ¿Quién gana si ya tienes la respuesta?'),
      ], 'Mira cómo se hace con tres palabras.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «conviene» propone, «dirán» trae lo que piensa otro y «sin embargo» le contesta.' }] },
      8: { pistas: ['Empieza por lo que el texto pide: esa es la tesis.', 'Luego busca la voz contraria y la oración que le contesta.'] },
      9: {
        antes: [{ elige: '«El río se desborda cada invierno. Las casas están en la orilla. Por eso, hay que reubicar a las familias». ¿Dónde está la tesis?', opciones: [
          no('En la primera oración, porque la tesis siempre va primero', 'No siempre. ¿La primera pide algo o da un dato?'),
          si('En la última'),
          no('En la segunda', 'Esa dice dónde están las casas. ¿Pide algo que se pueda discutir?'),
        ], bien: 'Mira cómo la anuncia «por eso».' }],
        despues: [{ vamos: 9, otra: 'Es como un detective que reúne pistas y al final dice quién fue. Las pistas son las premisas; el «fue él» es la tesis, aunque llegue de último.' }],
      },
      10: { pistas: ['Busca un verbo que pida: «debería», «hay que», «conviene».', 'Las demás oraciones dan datos que la apoyan.'] },
      11: { pistas: ['Pregúntale a cada oración: ¿a cuál de las otras estás sosteniendo?', 'La tesis es la única a la que todas apuntan.'] },
      12: q('Te preguntan «¿cuál es la tesis?» de un texto sobre los parques. ¿Qué opción es la trampa más común?', [
        no('La que pide algo y se puede discutir', 'Esa es justo lo que buscas. La trampa se le parece, pero no pide nada.'),
        si('La que solo dice el tema: «los parques del barrio»'),
        no('La más larga', 'El largo no es la trampa típica. Piensa qué se confunde con la tesis.'),
      ], 'Así se resuelve en el examen.'),
      14: { pistas: ['Busca la oración que dice «hay que».', '«Aunque sea bonito» le reconoce algo al otro lado: no es la tesis.'] },
    },
    final: { elige: 'Para cerrar: «Muchos estudiantes llegan sin desayunar. Les cuesta concentrarse. El colegio debería dar desayuno». ¿Cuál es la tesis y qué hacen las otras?', opciones: [
      no('La tesis es «llegan sin desayunar»; las otras la explican', 'Esa es un dato. ¿Pide algo que se pueda discutir?'),
      si('La tesis es dar desayuno; las otras dos son las razones'),
      no('La tesis es el desayuno; no hay razones', '«El desayuno» es el tema. Y las otras dos sí responden «¿por qué?».'),
    ], bien: 'Tesis que se defiende y premisas que la sostienen: ya ves el esqueleto.' },
    nota: 'Aquí razones y premisas se tratan como lo mismo; en lógica formal hay diferencias que no hacen falta para leer.',
  };
})();
;
//#archivo js/tutor-icf-lc-argumento-2.js
// Clase con tutor de icf-lc-argumento-2 (pesar un argumento: razones firmes y débiles, fortalecer y debilitar, otra causa,
// generalizar de pocos casos, dato, ejemplo, imagen y autoridad). Antes de cada explicación, el estudiante predice qué pesa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-2'] = {
    saludo: 'Hoy vas a pesar argumentos: qué razones sostienen de verdad y qué dato hace que una idea se tambalee. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tesis: «Esta tienda es la más barata del barrio». ¿Cuál razón te convence más?', [
        no('«Me lo dijo el dueño»', 'Piensa: ¿al dueño le conviene que creas eso? Una razón pesa menos si quien la da gana algo.'),
        si('«Comparé diez productos y aquí costaban menos»'),
        no('Las dos pesan igual', 'Una se puede comprobar y la otra no. ¿Cuál revisarías tú mismo si quisieras?'),
      ], 'Un argumento es como una mesa: unas patas sostienen más que otras.'),
      2: {
        antes: [{ elige: 'Tesis: «Leer de noche ayuda a dormir». Te cuentan que quienes leyeron también apagaron el celular. ¿Qué le pasa a la tesis?', opciones: [
          no('Se hace más firme', 'Pregúntate: si durmieron mejor, ¿fue por el libro o por algo más que hicieron?'),
          si('Se debilita: quizá fue el celular'),
          no('Nada: el celular no tiene que ver', 'Las pantallas también cambian el sueño. ¿Puede haber otra explicación?'),
        ], bien: 'Un dato nuevo cambia cuánto crees. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como cuando alguien jura que su amuleto le hizo ganar el partido, y luego ves que también entrenó toda la semana. El amuleto ya no explica tanto.' }],
      },
      3: { pistas: ['Pregúntate si algo distinto del semáforo pudo bajar los choques.', 'Si la avenida estaba cerrada, ¿habría tantos carros para chocar?'] },
      4: { antes: [{ solo: 'cero', di: 'Primero busca la tesis: lo que se pide. Después mira qué oraciones dicen por qué, y cuál solo cuenta un gusto personal.' }] },
      5: q('Tres vecinos tuyos madrugan y son alegres. ¿Qué puedes concluir?', [
        no('Que todo el que madruga es alegre', 'Viste tres casos. ¿Conoces a todos los que madrugan en el mundo?'),
        si('Que esos tres madrugan y son alegres'),
        no('Que madrugar da alegría', 'Eso pone una causa que nadie probó. ¿Y si son alegres por otra cosa y además madrugan?'),
      ], 'La conclusión no puede ser más grande que la prueba.'),
      6: { pistas: ['Busca palabras que lleguen más lejos de lo visto: «todos», «siempre».', 'Una de las tres dice justo lo que pasó en los dos colegios.'] },
      7: q('«El agua es como la paciencia: se acaba». ¿Eso prueba que hay que ahorrar agua?', [
        no('Sí, porque es una comparación muy clara', 'Que se entienda fácil no la vuelve prueba. ¿Contó algo o solo te hizo ver?'),
        si('No: hace ver la idea, pero no la prueba'),
        no('Sí, porque todos lo saben', 'Que algo suene sabido no lo prueba. ¿Hay algún conteo o caso ahí?'),
      ], 'No todo lo que convence prueba. Mira cuatro maneras.'),
      8: { antes: [{ solo: 'cero', di: 'Un número o un conteo es un **dato**; un caso de una persona es un **ejemplo**; un «es como» es una **imagen**.' }] },
      9: {
        antes: [{ elige: 'Tesis: «La música subió las notas de matemáticas». ¿Qué dato la haría MÁS firme?', opciones: [
          no('Que los de música tenían más tutorías', 'Ese dato trae otra explicación posible de las notas. ¿Eso ayuda o estorba a la música?'),
          si('Que los dos grupos tenían las mismas tutorías'),
          no('Que la profesora de música es nueva', 'Que sea nueva, ¿cambia algo de por qué subieron las notas?'),
        ], bien: 'Quitar la duda también fortalece.' }],
        despues: [{ vamos: 9, otra: 'Como en un experimento de cocina: si cambias la sal y además el horno, no sabes cuál mejoró el pan. Si solo cambiaste la sal, ya sabes a quién darle el crédito.' }],
      },
      10: { pistas: ['Busca el dato que deja al horario solo, sin otra explicación.', 'Un puente nuevo es otra causa; lo que buscas dice que nada más cambió.'] },
      11: q('«Desde que hay cámaras, bajaron los robos. Las cámaras evitan el delito». ¿Qué dato lo debilitaría?', [
        no('«Las cámaras son costosas»', 'El precio habla de cámaras, pero ¿cambia por qué bajaron los robos?'),
        si('«Ese año llegó una patrulla fija al barrio»'),
        no('«Los vecinos están contentos con las cámaras»', 'El gusto de los vecinos no explica los robos. ¿Pesa sobre la causa?'),
      ], 'Así se resuelve en el examen.'),
      12: { pistas: ['Busca otra cosa que también podría subir las notas.', 'Si los que desayunan también duermen más, ¿qué explica las notas?'] },
      13: { pistas: ['Descarta lo que no pesa y lo que va en contra.', 'Busca el dato que deja todo lo demás igual.'] },
    },
    final: { elige: 'Para cerrar: «Desde que pintaron el salón, los estudiantes se portan mejor. El color calma». ¿Qué lo debilita más?', opciones: [
      no('«El color es azul claro»', 'Saber el color no cambia la causa. ¿Pesa?'),
      no('«Todos los salones deberían pintarse»', 'Eso es otra propuesta, no un dato sobre por qué se portan mejor.'),
      si('«Ese mes también cambiaron de profesor»'),
    ], bien: 'Pesar, buscar otra causa y cuidar el alcance: ya mides la fuerza de un argumento.' },
    nota: 'Aquí «fortalecer» y «debilitar» se tratan como más o menos creíble; un dato no prueba ni tumba una tesis del todo.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-1.js
// Clase con tutor de icf-lc-bases-1 (texto, oración y párrafo; leer rápido; tema e idea principal; talla justa de un resumen;
// columnas y adornos; lo escrito frente a lo que suena cierto; la idea que hay que armar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-1'] = {
    saludo: 'Hoy vas a encontrar **de qué habla** un texto y **qué dice** de eso, con la medida justa. Yo te pregunto antes y tú lo compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 6, 7, 8] },
    pasos: {
      0: q('Ves un bloque de cuatro renglones con dos puntos seguidos adentro. ¿Cuántas oraciones tiene ese bloque?', [
        no('Cuatro: una por renglón', 'Un renglón se acaba porque se llena la hoja, no porque acabe la idea. ¿Qué marca el final de una idea?'),
        si('Dos: una por cada punto'),
        no('Una: todo el bloque', 'El bloque entero tiene su propio nombre. Adentro, ¿cuántas veces se cierra una idea?'),
      ], 'Tres palabras que vamos a usar todo el tiempo. Mira.'),
      3: q('Tienes poco tiempo para leer un texto. ¿Cómo se lee rápido sin perderse?', [
        no('Saltando palabras al azar', 'Si saltas al azar, puedes saltarte justo el dato que importa. ¿Y si en vez de palabras sueltas lees bloques?'),
        si('Por grupos de palabras, y más despacio donde se complica'),
        no('Leyendo todo igual de rápido', 'Una cifra o una palabra nueva no se lee igual que «había una vez». ¿Dónde conviene frenar?'),
      ], 'Mira el orden: título, primera oración y grupos.'),
      5: { antes: [{ solo: 'cero', di: 'Frena cuando veas un número o una palabra que no usas a diario. Lo sencillo se puede leer de corrido.' }] },
      6: q('«Los gatos duermen mucho. Cazan de noche. Buscan lugares tibios.» ¿Cuál es el tema?', [
        no('El sueño', 'Dormir sale en una oración, pero ¿cazar también es dormir? Busca lo que está en las tres.'),
        si('Los gatos'),
        no('La noche', 'La noche aparece en una sola oración. ¿De qué hablan las tres?'),
      ], 'El título lo suele avisar. Mira.'),
      9: {
        antes: [{ elige: 'Tres oraciones cuentan lo que hace la tortuga para poner huevos en la arena. ¿Qué tema tiene la medida justa?', opciones: [
          no('Los animales', 'Ahí caben perros, vacas y mil más. ¿Es un cajón del tamaño de lo que cuenta el texto?'),
          no('La arena', 'La arena es solo una parte del cuento. ¿Las tres oraciones hablan de arena?'),
          si('Los huevos de la tortuga marina'),
        ], bien: 'Ni tan grande ni tan pequeño. Mira cómo se mide.' }],
        despues: [{ vamos: 9, otra: 'Es como escoger una caja para una camisa: la de nevera es enorme, la de anillo no le cabe; buscas la que le queda justa.' }],
      },
      11: q('Ves el título «Del silencio al aplauso: el coro de Mompox». ¿Qué apuestas que cuenta el texto?', [
        no('Que el coro siempre fue famoso', '«Del silencio» dice cómo empezó. ¿Fue siempre aplaudido?'),
        si('Cómo un coro pasó de nadie oírlo a ser aplaudido'),
        no('Que en Mompox no hay ruido', 'Lee el título completo: habla de un coro, no del ruido del pueblo. ¿Qué cambio anuncia?'),
      ], 'Con el título y la ficha se apuesta. Mira.'),
      13: q('«Las abejas llevan polen de flor en flor. Sin él, muchas plantas no darían fruto.» ¿Cuál es la idea principal?', [
        no('Las abejas', 'Eso dice de qué se habla. Pero la idea principal dice algo más: ¿qué afirma el texto de ellas?'),
        si('Las abejas ayudan a que las plantas den fruto'),
        no('El polen es amarillo', 'Busca eso en el texto: ¿dónde dice de qué color es el polen?'),
      ], 'Tema e idea principal no son lo mismo. Mira.'),
      15: q('Quieres un título que diga la idea de un texto sobre una banda de pueblo. ¿Qué preguntas te ayudan a armarlo?', [
        no('¿Cuándo?, ¿a qué hora? y ¿con qué ropa?', 'Esas preguntas dan detalles. Un título con la idea no habla del horario: ¿de qué habla?'),
        si('¿Quién?, ¿qué hace? y ¿con qué efecto?'),
        no('¿Cuántas palabras?, ¿rima?, ¿es corto?', 'Eso es sobre la forma del título, no sobre lo que dice el texto. Piensa en el contenido.'),
      ], 'Mira cómo se arma con tres respuestas.'),
      18: q('¿Dónde crees que suele estar la oración que dice la idea principal?', [
        no('Siempre en el medio', 'En el medio suelen ir los ejemplos y los hechos. ¿Dónde se presenta o se recoge todo?'),
        si('Al comienzo o al final'),
        no('En cualquier lado, al azar', 'Los textos tienen un orden. ¿Dónde pondrías tú una oración que presenta o recoge todo?'),
      ], 'Mira los dos casos.'),
      19: { pistas: ['Pregúntale a cada oración: ¿hablas de un solo hecho o de todos juntos?', 'Basura, limpieza y flores son hechos sueltos. Busca la que dice qué lograron todos.'] },
      20: q('«Le tenía miedo al agua. Tragó mucha. Aprendió a flotar. Hoy nada y ya no siente miedo.» ¿Cuál sirve para todo el texto?', [
        no('«Tragó mucha agua»', 'Es un momento difícil, pero uno solo. ¿Dice algo del final?'),
        no('«Aprendió a flotar»', 'Es un avance, sí. ¿Habla del miedo del comienzo y de cómo terminó?'),
        si('La última, que vuelve al miedo del comienzo'),
      ], 'La que sirve para el comienzo y para el final. Mira.'),
      22: q('Un texto cuenta cómo varias veredas cuidan el agua. Un resumen dice «todo el país cuida el agua». ¿Qué tal?', [
        no('Justo: cubre todo', 'El texto habla de unas veredas. ¿«Todo el país» es lo mismo?'),
        no('Corto: es un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o se pasa?'),
        si('Exagera: dice más que el texto'),
      ], 'La talla justa no se queda ni se pasa. Mira.'),
      24: {
        antes: [{ elige: 'Antes de comparar resúmenes de un párrafo, ¿qué conviene hacer primero?', opciones: [
          no('Leer las opciones y elegir la más larga', 'El largo no mide si cubre el párrafo. ¿Con qué vas a comparar cada resumen?'),
          si('Decir tú de qué trata el párrafo entero'),
          no('Buscar la opción que copie más palabras', 'Copiar palabras no garantiza la talla. Un detalle copiado sigue siendo un detalle.'),
        ], bien: 'Con eso en la mano, cada resumen se mide. Mira.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una cobija: si tapa solo los pies es corta, si cubre la cama y medio cuarto es enorme; la justa tapa la cama entera.' }],
      },
      26: q('Idea: «el comedor ayudó a los niños». La oración «las sillas son azules», ¿la sostiene?', [
        no('Sí: está en el texto', 'Estar en el texto no la vuelve prueba. Si las sillas fueran verdes, ¿cambiaría la idea?'),
        si('No: solo adorna'),
        no('Sí: sin sillas no hay comedor', 'Las sillas existen, claro. Pero ¿el color prueba que el comedor ayudó?'),
      ], 'Columnas y adornos. Mira.'),
      28: q('Texto: «Las calles están más limpias y los vecinos aprendieron a separar el vidrio». Frase: «ahora ahorran dinero». ¿Está?', [
        no('Sí: limpiar ahorra', 'Puede pasar en la vida, pero ¿puedes señalar la palabra «dinero» en el texto?'),
        si('No: no se puede señalar'),
        no('Sí: se entiende entre líneas', 'Entre líneas solo cabe lo que sale a la fuerza. ¿Separar vidrio obliga a ahorrar?'),
      ], 'Regla: está solo si lo puedes señalar. Mira.'),
      30: q('Al resumir la historia de un equipo de barrio, ¿qué se puede quitar sin perder nada?', [
        no('El problema que tenían', 'Sin el problema, la solución no tiene sentido. ¿Qué parte puedes quitar y la historia se entiende igual?'),
        si('Un detalle como el color de las camisetas'),
        no('El final: cómo quedó todo', 'Una historia sin final queda en el aire. Busca algo que no cambie nada.'),
      ], 'Mira qué no puede faltar.'),
      31: { antes: [{ solo: 'cero', di: 'Prueba tapar cada oración con el dedo. Si la historia se entiende igual sin ella, esa sobra.' }] },
      32: q('«Ana aprendió a arreglar celulares. Beto aprendió carpintería. Luz aprendió a coser.» ¿Qué tienen en común?', [
        no('Arreglar celulares', 'Eso solo lo hizo Ana. ¿Qué comparten los tres?'),
        si('Los tres aprendieron un oficio'),
        no('Los tres ya ganan dinero', 'Busca el dinero en las tres oraciones. ¿Alguna lo dice?'),
      ], 'Lo común se junta sin agregar nada. Mira.'),
      34: q('«La quebrada se secó. Los peces murieron. Ahora compran agua.» Ninguna oración resume. ¿Qué haces?', [
        no('Elijo la primera: siempre es la principal', 'Aquí la primera cuenta solo el comienzo. ¿Dice algo de los peces o del agua comprada?'),
        no('Digo que no hay idea principal', 'Siempre la hay, aunque no esté escrita. ¿Qué une a las tres?'),
        si('La armo con lo que tienen en común'),
      ], 'Mira cómo se arma.'),
      36: q('Entre cuatro opciones de idea principal, una copia una frase del texto palabra por palabra. ¿Es la correcta?', [
        no('Sí: si está escrita, es la principal', 'Un detalle también está escrito igual. ¿Copiar asegura que cubra todo?'),
        si('No necesariamente: puede ser un detalle'),
        no('Sí, siempre es la que más se parece', 'La correcta puede decir lo mismo con otras palabras. ¿Qué tiene que cubrir?'),
      ], 'Mira las cuatro trampas.'),
      38: q('Pregunta del examen: ¿cuál expresa mejor la idea principal de un texto sobre una radio comunitaria? ¿Cuál descartas primero?', [
        no('La que dice lo mismo con otras palabras', 'Decirlo distinto no es un error. ¿Qué opciones se quedan cortas, se pasan o cambian de tema?'),
        si('La que habla de otro tema'),
        no('La más corta', 'El largo no dice nada. Busca primero la que ni siquiera habla de la radio.'),
      ], 'Descarta y queda la justa. Mira.'),
    },
    final: { elige: 'Para cerrar: un texto cuenta que un grupo de jóvenes pintó murales y que ahora el barrio recibe turistas. ¿Cuál es la idea principal?', opciones: [
      no('Los jóvenes usaron pintura azul', 'Eso, si estuviera, sería un adorno. ¿Cubre lo que pasó con el barrio?'),
      no('El arte salva a todos los barrios del país', 'El texto habla de un barrio. ¿«Todos los del país» es la talla justa?'),
      si('Los murales de unos jóvenes atrajeron visitantes al barrio'),
    ], bien: 'Tema, idea principal con la talla justa y apoyada en lo que se puede señalar: ya tienes la base.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En textos largos la idea puede repartirse en varios párrafos; el método de medir la talla es el mismo.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-2.js
// Clase con tutor de icf-lc-bases-2 (palabras desconocidas: pistas de contexto, signos que explican, referentes por género y
// número, significado que encaja, expresiones que no se dicen en serio y comprobar con el texto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-2'] = {
    saludo: 'Hoy vas a perderle el miedo a las palabras que no conoces: casi siempre el texto mismo te explica lo que quieren decir. Yo pregunto y tú lo buscas en la hoja.',
    salta: { repaso: [0, 1, 2, 3, 4, 14, 15] },
    pasos: {
      0: q('«La vecina compró una **totuma** para echarle agua al bebé cuando lo baña.» No conoces la palabra. ¿Qué es una totuma?', [
        no('Una comida para bebés', 'Mira para qué la usa: ¿el bebé se la come o con ella le echan algo?'),
        si('Un recipiente para echar agua'),
        no('No se puede saber sin diccionario', 'El resto de la oración ya te cuenta para qué sirve. ¿Qué cosa sirve para echar agua?'),
      ], 'Las palabras de alrededor te lo dijeron. Mira.'),
      2: q('Lees «el chulo es un ave carroñera» y no sabes qué es carroñera. ¿Qué haces?', [
        no('Dejo de leer: sin esa palabra no entiendo', 'Una palabra rara no es una pared. ¿Qué podría venir justo después?'),
        si('Sigo leyendo: la explicación suele estar al lado'),
        no('Me la salto y nunca vuelvo', 'Saltarla sin mirar alrededor puede dejarte sin el dato. Busca primero cerca.'),
      ], 'Mira qué viene después de los dos puntos.'),
      5: q('Un párrafo dice: «Los patos nadan en el juncal, es decir, un grupo apretado de juncos». ¿Qué te anuncia «es decir»?', [
        no('Que viene un ejemplo', 'Un ejemplo sería un caso, como «por ejemplo, el de mi finca». ¿Aquí dan un caso o lo dicen con otras palabras?'),
        si('Que lo anterior se va a decir con otras palabras'),
        no('Que viene algo contrario', 'Lo contrario lo anunciaría un «pero» o un «en cambio». ¿Choca lo que sigue con el juncal?'),
      ], 'Se busca en dos pasos. Mira.'),
      7: {
        antes: [{ elige: '«Su alegría fue **efímera**; en cambio, la tristeza le duró años.» ¿Qué quiere decir efímera?', opciones: [
          no('Muy grande', 'Mira lo que se le opone: «le duró años». ¿Eso habla de tamaño o de tiempo?'),
          si('Que dura poco'),
          no('Que dura para siempre', 'Eso es lo que se dice de la tristeza. «En cambio» avisa que la alegría es lo opuesto.'),
        ], bien: 'Ese «en cambio» fue la pista. Mira las demás.' }],
        despues: [{ vamos: 7, otra: 'Es como adivinar quién llegó por las huellas: una explicación es que te lo digan, un ejemplo es ver otros zapatos iguales y un contraste es saber quién no fue.' }],
      },
      9: q('«El búho es **nocturno**, como el murciélago.» ¿Qué clase de pista te da el murciélago?', [
        no('Una explicación con otras palabras', 'Una explicación diría qué es nocturno. ¿Aquí lo definen o te muestran otro animal parecido?'),
        si('Un ejemplo de algo parecido'),
        no('Un contraste', 'Un contraste pone al lado algo distinto. ¿El murciélago es lo opuesto del búho en esto?'),
      ], 'Vamos con calma por las cuatro pistas.'),
      10: { pistas: ['Para cada oración, busca la palabrita clave: «es decir», «como», «en apariencia» o un caso con nombre.', 'Si compara con algo de otra clase, como un cuchillo, es la pista que pone dos cosas al lado.'] },
      11: q('«Vende **chócolo** (maíz tierno) en la esquina.» Si quitas lo del paréntesis, ¿qué pasa?', [
        no('La oración queda rota', 'Léela sin el paréntesis: «Vende chócolo en la esquina». ¿Le falta algo para entenderse?'),
        si('La oración sigue completa, pero sin la aclaración'),
        no('Cambia lo que vende', 'Sigue vendiendo lo mismo. Lo de adentro, ¿agrega un producto o explica la palabra?'),
      ], 'Los signos también explican. Mira.'),
      14: q('¿Qué tienen en común «las flores» y «estas»?', [
        no('Que las dos son masculinas', 'Pon «las» al lado de «el». ¿Cuál de los dos acompaña a «flores»?'),
        si('Femenino y plural'),
        no('Que las dos son singulares', '«Flores» habla de varias. ¿Singular es una sola o varias?'),
      ], 'Género y número, dos datos que vamos a usar. Mira.'),
      16: q('«Laura encontró un perro en la calle y **lo** llevó a su casa.» ¿Qué llevó?', [
        no('La calle', '«Lo» es masculino. ¿«La calle» lo es? Y además, ¿se puede llevar una calle?'),
        si('El perro'),
        no('A Laura', 'Laura es quien lleva. «Lo» apunta a lo que fue llevado.'),
      ], 'Se busca hacia atrás lo que concuerde. Mira.'),
      18: q('«Las hormigas hallaron un terrón de azúcar y **ellas** lo llevaron al nido.» Para hallar a «ellas», ¿qué buscas hacia atrás?', [
        no('Lo último que se nombró', 'Lo último es el terrón. ¿Concuerda con «ellas»?'),
        si('Algo femenino y plural'),
        no('Algo masculino y singular', 'Mira la forma de «ellas»: ¿es masculina?, ¿es una sola?'),
      ], 'Con calma y comprobando al final. Mira.'),
      19: { antes: [{ solo: 'cero', di: 'Para cada palabra, dilo así: «los» busca algo masculino y varios; «ella», una mujer; «él», un hombre. Luego cámbiala y lee.' }] },
      20: q('«Me senté en el **banco** del parque» y «fui al **banco** a pagar». ¿Cómo sabes qué banco es cada uno?', [
        no('Siempre es el de sentarse', 'Fíjate en «a pagar». ¿Pagas en un asiento?'),
        si('Probando el significado dentro de cada oración'),
        no('Por la primera vez que aparece', 'La palabra no se queda con un sentido fijo. ¿Qué deciden las palabras de al lado?'),
      ], 'Se queda el que encaja. Mira.'),
      22: {
        antes: [{ elige: '«La junta **aprobó** la idea.» ¿Cuál la reemplaza sin cambiar el sentido?', opciones: [
          no('Rechazó', 'Ponla en la oración: «La junta rechazó la idea». ¿Dice lo mismo o lo contrario?'),
          no('Pasó', 'Aprobar una materia es pasarla. Pero aquí se habla de una idea en una junta: ¿una idea se pasa?'),
          si('Aceptó'),
        ], bien: 'Sinónimo y antónimo tienen nombre. Mira.' }],
        despues: [{ vamos: 22, otra: 'Es como probarse unos zapatos: no basta que sean de tu talla en la caja; hay que caminar con ellos. La palabra se prueba dentro de la oración.' }],
      },
      24: q('«La noticia le cayó como un **balde de agua fría** a la familia.» ¿Qué pasó?', [
        no('Les echaron agua fría encima', 'Al pie de la letra no tiene sentido: ¿quién mojaría a una familia por una noticia?'),
        si('La noticia los sorprendió y les dolió'),
        no('La noticia los refrescó', 'Mira la situación: es una noticia para una familia. ¿Se siente bien o la golpea?'),
      ], 'Hay frases que no se dicen en serio. Mira.'),
      26: q('«El mangle **respira por sus raíces**: algunas salen del barro y toman aire.» ¿Qué quiere decir?', [
        no('Que hace ruido al respirar', 'Busca ruido en el texto. ¿Lo mencionan?'),
        no('Que tiene pulmones en las raíces', 'Eso es tomarlo palabra por palabra. Lee lo que viene después de los dos puntos.'),
        si('Que sus raíces salen del barro y toman aire'),
      ], 'El mismo texto lo explica. Mira.'),
      28: q('Alguien cree que **ileso** quiere decir «muy herido». ¿Qué oración lo desmentiría?', [
        no('«Se levantó enseguida»', 'Uno herido también puede levantarse. ¿Esa oración habla de heridas?'),
        no('«La bicicleta quedó con un golpe»', 'Esa habla de la bicicleta, no de la persona. ¿De quién se dice que está ileso?'),
        si('«No tenía ni un raspón»'),
      ], 'Comprobar es buscar la oración que choca de frente. Mira.'),
      30: q('«El enfermo sigue **estable**: la fiebre no subía ni bajaba.» Alguien piensa en un establo. ¿Qué error comete?', [
        no('Ninguno: suena parecido, debe ser eso', 'Que suene parecido no es una pista del texto. ¿Qué dicen los dos puntos?'),
        si('Guiarse por el sonido y no por la pista'),
        no('Leer muy despacio', 'Leer despacio no es el problema. El problema es de dónde saca el significado.'),
      ], 'Hay tres errores típicos. Míralos.'),
      31: { pistas: ['Lee lo que sigue a los dos puntos: «tenía varios días y estaba duro».', 'Pan de varios días no es recién hecho. ¿Qué significado habla de tiempo?'] },
      32: q('«El bosque es muy **húmedo**: las nubes lo atraviesan todos los días.» En el examen, ¿qué opción buscas?', [
        no('La que dice algo cierto de cualquier bosque', 'Algo puede ser cierto de los bosques y no ser lo que dice la palabra. ¿Con qué pista la pruebas?'),
        si('La que encaja con la pista de las nubes'),
        no('La que dice lo contrario, por si acaso', '¿Con nubes todos los días puede ser seco? Prueba la opción en la oración.'),
      ], 'Se prueba cada una. Mira.'),
    },
    final: { elige: 'Para cerrar: «Las calles quedaron **desiertas**: por el aguacero nadie salió de su casa». ¿Qué hiciste para saber qué es desiertas?', opciones: [
      no('Pensé en el desierto de arena', 'Eso es guiarse por el sonido. ¿Hay arena en esas calles?'),
      no('Me salté la palabra', 'Saltarla sin mirar alrededor te deja sin dato. ¿Qué venía justo después?'),
      si('Leí lo que sigue a los dos puntos: sin gente'),
    ], bien: 'Sigue leyendo, busca la pista y prueba la palabra en su oración: así ninguna palabra te detiene.' },
    nota: 'Los ejemplos traen la pista muy cerca para ver el método. En textos reales a veces está una o dos oraciones más allá: igual se busca alrededor.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-3.js
// Clase con tutor de icf-lc-bases-3 (conectores: causa y consecuencia, sumar y oponer, las cuatro familias, llenar el hueco,
// ejemplo y orden, línea del tiempo, «aunque» y qué hace cada párrafo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-3'] = {
    saludo: 'Hoy vas a mirar las palabritas que unen ideas: un «pero» o un «por eso» cambian todo lo que se entiende. Yo pregunto primero y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Sonó la alarma. Todos salieron.» Así, sueltas, ¿qué sabes de cómo se relacionan?', [
        no('Que salir causó la alarma', 'Nada en esas dos oraciones lo dice. ¿Hay alguna palabra entre ellas que diga cuál vino por cuál?'),
        si('Nada seguro: falta algo que las una'),
        no('Que no tienen nada que ver', 'Pueden tener mucho que ver. El problema es que, sueltas, nadie te lo dice.'),
      ], 'Mira qué pasa cuando se les pone un puente.'),
      2: q('«Llovió; **por eso** se suspendió el partido.» ¿Qué te dice «por eso»?', [
        no('Que las dos cosas pasaron por casualidad', 'Si fuera casualidad, no haría falta unirlas así. ¿Qué tiene que ver la lluvia con suspender?'),
        si('Que se suspendió a causa de la lluvia'),
        no('Que el partido hizo llover', 'Lee el orden: primero la lluvia, luego la suspensión. ¿Qué vino primero?'),
      ], 'Esa bisagra tiene nombre. Mira.'),
      4: q('«El puente se cayó **porque** el río creció.» Lo que sigue a «porque», ¿qué es?', [
        no('Lo que resultó', 'Pregúntale a la oración: ¿por qué se cayó el puente? ¿Qué te contesta lo que sigue a «porque»?'),
        si('La razón: la causa'),
        no('Un ejemplo', 'Un ejemplo sería un caso de otra cosa. ¿El río crecido es un caso o la razón?'),
      ], 'La misma historia se puede contar de dos maneras. Mira.'),
      6: {
        antes: [{ elige: '«Los cuadernos se mojaron porque dejaron la ventana abierta.» ¿Cuál es la causa?', opciones: [
          no('Los cuadernos mojados', 'Eso es lo que pasó al final. Pregunta: ¿por qué se mojaron?'),
          si('La ventana abierta'),
          no('La palabra «porque»', '«Porque» es el puente que anuncia algo. ¿Qué viene después de él?'),
        ], bien: 'Mira cómo se distinguen sin enredos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dominós: la ficha que empuja es la causa; la que cae, la consecuencia. Puedes contarlo empezando por cualquiera, pero la que empuja es siempre la misma.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Truco: pregunta «¿por qué pasó esto?». Lo que conteste esa pregunta es la causa.' }] },
      8: q('«Ana estudia mucho; **sin embargo**, perdió el examen.» ¿Qué hace «sin embargo»?', [
        no('Suma otra cosa buena de Ana', 'Sumar sería «además». ¿Perder el examen va en la misma dirección que estudiar mucho?'),
        si('Opone: pasó algo que no se esperaba'),
        no('Da la causa de perder', 'Estudiar mucho no es razón para perder. ¿Esperabas que perdiera?'),
      ], 'Unos suman y otros oponen. Mira.'),
      10: q('«Allá hace frío; **en cambio**, aquí hace calor.» ¿En qué familia guardas «en cambio»?', [
        no('En la que suma', 'Frío y calor, ¿van en la misma dirección o son distintos?'),
        si('En la que opone'),
        no('En la que da la consecuencia', '¿El calor de aquí resulta del frío de allá? Mira qué hace con los dos lugares.'),
      ], 'Cuatro familias, cuatro trabajos. Mira.'),
      12: {
        antes: [{ elige: '«Entrenó poco; ___, ganó la carrera.» ¿Qué conector va en el hueco?', opciones: [
          no('por eso', 'Con «por eso» diría que ganó gracias a entrenar poco. ¿Eso tiene lógica?'),
          no('además', '«Además» suma algo del mismo lado. Aquí hay una sorpresa: ¿qué se esperaba?'),
          si('sin embargo'),
        ], bien: 'Mira los cuatro pasos para no adivinar.' }],
        despues: [{ vamos: 12, otra: 'Es como armar un rompecabezas: primero miras la forma del hueco (la relación) y solo después buscas la ficha (el conector) que encaja.' }],
      },
      13: { pistas: ['Para cada oración, di primero si las ideas chocan, si una resulta de la otra o si una explica por qué.', 'Tener sed lleva a tomar agua; la llave seca choca con querer agua. Busca el conector de cada relación.'] },
      14: q('«Pintaron la casa **ya que** estaba muy vieja.» ¿Qué marca «ya que»?', [
        no('Consecuencia', 'Pregunta: ¿por qué la pintaron? ¿Qué te contesta lo que sigue a «ya que»?'),
        si('Causa'),
        no('Contraste', 'Un contraste pone dos cosas que chocan. ¿Pintar y estar vieja chocan?'),
      ], 'Ahora al revés: la oración ya está completa. Mira.'),
      16: q('«Hay deportes de equipo, **por ejemplo**, el fútbol.» ¿Qué trae «por ejemplo»?', [
        no('Un orden de pasos', 'Ordenar sería «primero, luego, al final». ¿El fútbol es un paso?'),
        si('Un caso de lo que se acaba de decir'),
        no('Una consecuencia', '¿El fútbol resulta de que existan deportes de equipo? ¿O es uno de ellos?'),
      ], 'Unos traen casos y otros ordenan. Mira.'),
      18: q('Un texto empieza con «hoy la calle está pavimentada» y luego dice «hace veinte años era de barro». ¿Qué pasó primero?', [
        no('El pavimento, porque se cuenta primero', 'El orden en que se cuenta no siempre es el orden en que pasó. ¿Qué dice «hace veinte años»?'),
        si('El barro'),
        no('No se puede saber', 'Las palabras de tiempo te lo dicen. Busca «hoy» y «hace veinte años».'),
      ], 'Las palabras de tiempo arman la línea. Mira.'),
      20: q('Un texto revuelto trae: «En segundo lugar…», «En resumen…», «En primer lugar…». ¿Cuál va de último?', [
        no('«En segundo lugar»', 'Después de una segunda razón todavía puede venir algo que recoja todo. ¿Cuál lo recoge?'),
        si('«En resumen»'),
        no('«En primer lugar»', '«Primer lugar» abre la lista de razones. ¿Abrir va al final?'),
      ], 'Hay un orden muy común. Mira.'),
      21: { antes: [{ solo: 'cero', di: 'La presentación no suele traer conector: solo dice de qué se va a hablar. Ubícala primero y el resto se ordena con sus señales.' }] },
      22: q('«**Aunque** el camino era largo, llegamos a tiempo.» ¿Qué es lo que de verdad quiere decir quien escribe?', [
        no('Que el camino era largo', 'Eso lo reconoce, sí. Pero ¿es lo que más le importa contar?'),
        si('Que llegaron a tiempo'),
        no('Que el camino era corto', 'El texto dice que era largo. Nadie lo niega: ¿qué pesa más en la oración?'),
      ], 'Con «aunque», lo importante está en la otra parte. Mira.'),
      24: q('Frase falsa: «**Nadie** se molesta con la feria». ¿Qué basta para tumbarla?', [
        no('Que a muchos les guste la feria', 'Que a muchos les guste no dice nada de los que se molestan. ¿Qué tendrías que encontrar?'),
        si('Encontrar a una sola persona que sí se moleste'),
        no('Que el texto diga que la feria es grande', 'El tamaño no tiene que ver con molestarse. Busca algo que hable de quejas.'),
      ], '«Nadie» y «solo» caen con un caso en contra. Mira.'),
      26: q('Un párrafo empieza con «**Sin embargo**, el ruido de la feria…». ¿Qué crees que hace ese párrafo?', [
        no('Presenta el tema', 'Para presentar no hace falta oponerse a nada. ¿Qué anuncia «sin embargo»?'),
        no('Suma un beneficio', 'Sumar sería «además». ¿El ruido suena a beneficio?'),
        si('Muestra el lado malo'),
      ], 'El conector de cada párrafo dice su oficio. Mira.'),
      28: q('«Estudió toda la noche, ___ se durmió en clase.» Si pones «pero» o «por eso», ¿cambia lo que se entiende?', [
        no('No: los dos dicen casi lo mismo', 'Con «pero», dormirse choca con el esfuerzo. Con «por eso», es su resultado. ¿Es lo mismo?'),
        si('Sí: uno opone y el otro da el resultado'),
        no('Solo cambia el sonido', 'El conector no es adorno: decide cómo se relacionan las ideas.'),
      ], 'Mira los errores más comunes.'),
      30: q('En el examen: «El bus es popular; ___, de noche casi nadie lo toma». Antes de ver las opciones, ¿qué haces?', [
        no('Elijo el conector que más suene', 'Elegir por el sonido es uno de los errores. ¿Qué te conviene decir antes de mirar?'),
        si('Digo si la segunda idea suma, opone o resulta'),
        no('Busco el conector más largo', 'El largo no dice nada. La relación entre las ideas es la que decide.'),
      ], 'Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: «El río creció ___ evacuaron el barrio. Aunque fue difícil, nadie salió herido». ¿Qué es lo correcto?', opciones: [
      no('En el hueco va «porque» y lo importante es que fue difícil', 'Evacuar no es la causa de que el río crezca. Y con «aunque», ¿qué parte pesa más?'),
      si('En el hueco va «así que» y lo importante es que nadie salió herido'),
      no('En el hueco va «sin embargo» y lo importante es el río', 'Evacuar por una creciente no es una sorpresa. ¿Choca o resulta?'),
    ], bien: 'Causa, consecuencia, oposición y lo que pesa tras «aunque»: ya sigues los puentes de un texto.' },
    nota: 'Las familias de conectores son una guía. Algunos conectores cambian de trabajo según la oración, por eso siempre se prueban dentro de ella.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-4.js
// Clase con tutor de icf-lc-bases-4 (textos largos: un párrafo a la vez, el mapa, leer primero la pregunta, resumir, la palabra
// clave, ordenar un proceso y sellar cada opción en las preguntas EXCEPTO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-4'] = {
    saludo: 'Hoy vas a ver que un texto largo no es un muro: con un mapa de sus párrafos y leyendo bien la pregunta, vas derecho a la respuesta. Yo pregunto y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una pregunta dice: «**Según el párrafo 2**, ¿dónde hacen nido los pájaros?». ¿Por dónde empiezas a buscar?', [
        no('Releo todo el texto desde el principio', 'La pregunta ya te dio una dirección. ¿Para qué recorrer todo el texto?'),
        si('Voy derecho al párrafo 2'),
        no('Respondo con lo que sé de pájaros', '«Según» pide lo que dice esa parte del texto, no lo que tú sabes. ¿Qué parte te señala?'),
      ], 'Así van juntos el texto y sus preguntas. Mira.'),
      2: q('Te toca un texto de cinco párrafos. ¿Cuál es la mejor forma de leerlo?', [
        no('De un tirón, sin parar', 'Al final de un tirón se te mezclan las partes. ¿Y si te detienes un momento en cada una?'),
        si('Párrafo a párrafo, poniéndole a cada uno una etiqueta'),
        no('Solo el primero y el último', 'En los del medio puede estar justo el dato que te piden. ¿Cómo los tienes presentes sin releer?'),
      ], 'Mira cómo se etiqueta cada párrafo.'),
      4: q('El párrafo 3 de un texto sobre el agua dice cómo la limpian antes de llegar a las casas. ¿Qué etiqueta le pones?', [
        no('Presenta el tema', 'Presentar es lo que hace el que abre el texto. Este ya está en la mitad: ¿qué cuenta?'),
        si('Explica cómo se limpia el agua'),
        no('Cierra con una invitación', 'Un cierre suele ir al final y pedirte algo. ¿Este te pide algo?'),
      ], 'Cinco etiquetas cortas forman el mapa. Mira.'),
      6: q('Ante un texto largo con preguntas, ¿qué lees primero?', [
        no('Las opciones de respuesta', 'Sin saber qué te piden, las opciones solo confunden. ¿Qué te dice dónde y qué buscar?'),
        si('La pregunta'),
        no('Solo el título', 'El título dice el tema, pero no qué te van a preguntar. ¿Qué te guía hacia un párrafo?'),
      ], 'La pregunta tiene partes que guían. Mira.'),
      8: {
        antes: [{ elige: '«En el párrafo 4 están todos los animales de la finca, **EXCEPTO**…» ¿Qué te piden de verdad?', opciones: [
          no('Todos los animales del párrafo 4', '«Están todos» anuncia una lista, pero ¿qué pide la palabra en mayúsculas?'),
          si('El animal que no se nombra en el párrafo 4'),
          no('El animal más importante de la finca', 'Nadie habla de importancia. «Excepto» significa «menos»: ¿menos cuál?'),
        ], bien: 'Dónde, de qué y cuál: las tres partes de la orden. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una dirección: «calle 4» es dónde, «la casa azul» es de qué, y «la que NO tiene perro» es cuál. Si te saltas el NO, tocas la puerta equivocada.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Busca tres cosas en la pregunta: un número de párrafo (dónde), el asunto (de qué) y una palabra como NO o EXCEPTO (cuál).' }] },
      10: q('Tienes el mapa de un texto: empezó pequeña, creció, hoy es grande, quiere ir a los barrios. ¿Qué es un buen resumen?', [
        no('Copiar el párrafo más largo', 'Un párrafo es una sola parte. ¿Cubre lo de los otros?'),
        si('Juntar las etiquetas en orden'),
        no('Contar todos los detalles', 'Un resumen con todos los detalles ya no es corto. ¿Qué dejas por fuera?'),
      ], 'Las etiquetas juntas son el resumen. Mira.'),
      12: q('Un párrafo habla del cuidado al transportar banano. Un resumen dice «**ningún** banano se daña nunca». ¿Qué tal?', [
        no('Justo: cubre todo', '¿El párrafo promete que ninguno se daña? Busca esa promesa.'),
        no('Corto: un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o promete de más?'),
        si('Exagera'),
      ], 'Corto, justo o exagerado. Mira.'),
      14: q('Resumes cómo se hace la sal: entra el agua, se seca y se vende. Una oración dice que el trabajador usa botas negras. ¿Va?', [
        no('Sí: todo lo del texto va', 'Si todo fuera, el resumen sería igual de largo que el texto. ¿Las botas cambian el viaje de la sal?'),
        si('No: no es un paso del proceso'),
        no('Sí: da color a la historia', 'Dar color no es lo que busca un resumen. ¿Qué pasa si la quitas?'),
      ], 'Una idea por cada parte, lo demás se tacha. Mira.'),
      15: { pistas: ['Tapa cada oración con el dedo: si el camino de la lana se entiende igual, esa sobra.', 'Una tienda y un perro, ¿cambian lo que le pasa a la lana?'] },
      16: q('Preguntan «¿qué **quieren hacer** los organizadores?» y tu mapa dice: 1 inicio, 2 crecimiento, 3 hoy, 4 planes. ¿A cuál vas?', [
        no('Al 1: ahí empieza todo', 'El comienzo cuenta cómo nació. ¿«Quieren hacer» habla del pasado o del futuro?'),
        no('Al 3: lo que pasa hoy', 'Hoy es lo que ya es. Lo que quieren hacer todavía no pasa: ¿qué etiqueta habla de eso?'),
        si('Al 4'),
      ], 'El mapa te lleva directo. Mira.'),
      18: q('Pregunta: «¿Qué **dificultad** tiene el museo?». Ningún comienzo de párrafo dice «dificultad». ¿Qué buscas?', [
        no('Me rindo: no está', 'El texto puede decir lo mismo con otra palabra. ¿Cómo más se le dice a una dificultad?'),
        si('Un comienzo con una palabra parecida, como «problema»'),
        no('El primer párrafo, por si acaso', 'Ir por si acaso es adivinar. Busca la palabra que signifique casi lo mismo.'),
      ], 'La palabra clave puede venir disfrazada. Mira.'),
      20: q('Para hacer queso: echar cuajo, calentar la leche, llenar el molde, sacar el suero. ¿Qué va primero?', [
        no('Llenar el molde', '¿Qué echarías en el molde si la leche todavía no ha cambiado?'),
        no('Sacar el suero', 'El suero es lo que queda después de que la leche espesa. ¿Ya espesó al empezar?'),
        si('Calentar la leche'),
      ], 'Las palabras de tiempo y la lógica ordenan. Mira.'),
      21: { pistas: ['Fíjate en la palabra de tiempo con que empieza cada paso.', 'No se fríe algo antes de lavarlo y salarlo. ¿Qué paso tiene que ir antes de la sartén?'] },
      22: q('«El mercado vende frutas, verduras y queso.» Pregunta: vende todo esto, **EXCEPTO**: frutas, verduras, queso, pescado. ¿Cómo la resuelves?', [
        no('Elijo lo que un mercado no suele vender', 'Lo que suele o no suele no importa. ¿Qué dice este texto?'),
        si('Busco cada opción en el texto: la que no está es la respuesta'),
        no('Elijo la primera que encuentre en el texto', 'La que encuentras está, y te piden la que no. Lee otra vez «excepto».'),
      ], 'Así se resuelve un EXCEPTO. Mira.'),
      24: {
        antes: [{ elige: 'Un taller presta herramientas y enseña a arreglar frenos. Opción: «vende bicicletas nuevas». Un taller podría venderlas. ¿La sellas?', opciones: [
          no('Sí: es lógico que un taller venda', 'Lo lógico no es un párrafo. ¿Puedes ponerle al lado el número donde lo dice?'),
          si('No: ningún párrafo la dice'),
          no('Sí, en el párrafo 1, con las herramientas', 'El párrafo 1 habla de prestar, no de vender. ¿Prestar y vender son lo mismo?'),
        ], bien: 'Sellar es ponerle a cada opción su párrafo. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como revisar el equipaje en el aeropuerto: cada maleta lleva su etiqueta con el número del vuelo. La que llega sin etiqueta no viajó en ese avión.' }],
      },
      26: q('Te preguntan por el párrafo 1 y recuerdas un dato muy claro del párrafo 2. ¿Lo usas?', [
        no('Sí: un dato claro es un buen dato', 'Claro, pero ¿de qué párrafo te preguntaron? Un dato de otro lado responde otra pregunta.'),
        si('No: vuelvo al párrafo 1'),
        no('Sí, si suena a respuesta', 'Sonar bien no basta. ¿De dónde tiene que salir la respuesta?'),
      ], 'Ese es uno de cuatro errores por afán. Mira.'),
      28: q('Mapa: 1 cómo nació el club, 2 quiénes van, 3 qué leen, 4 qué les falta. ¿Dónde buscas qué libros leen?', [
        no('En el 2: ahí están los lectores', 'El 2 habla de las personas. ¿Habla de los libros?'),
        si('En el 3'),
        no('En el 4: ahí piden libros', 'El 4 habla de lo que les falta. Te preguntan lo que ya leen.'),
      ], 'El mapa responde. Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: texto de 5 párrafos y la pregunta «En el párrafo 3, el colegio hace todo esto, EXCEPTO…». ¿Qué haces?', opciones: [
      no('Leo las opciones y elijo la más rara', 'La más rara para ti no es la que falta en el texto. ¿Dónde tienes que buscar?'),
      no('Releo los cinco párrafos con calma', 'La pregunta ya te dijo dónde. ¿Para qué gastar tiempo en los otros cuatro?'),
      si('Voy al párrafo 3 y sello cada opción: la que no tiene sitio es la respuesta'),
    ], bien: 'Dónde, de qué y cuál; mapa, resumen y sellos: un texto largo ya no te asusta.' },
    nota: 'En la lección los textos son cortos y los mapas ya vienen hechos para ver el método. Con un texto real, el mapa lo armas tú en una pasada.',
  };
})();
;
//#archivo js/tutor-icf-lc-comparar-1.js
// Clase con tutor de icf-lc-comparar-1 (leer dos textos a la vez: tema común, propósito y tono, y si uno ejemplifica,
// amplía, matiza o contradice al otro). Antes de cada explicación, una predicción sobre cómo se relacionan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-1'] = {
    saludo: 'Hoy vas a leer dos textos a la vez, como quien compara dos fotos del mismo lugar. Yo pregunto primero y tú buscas qué se repite y qué cambia.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('T1: «La plaza de mercado abre a las cinco y vende frutas de la región». T2: «Desde niña voy a la plaza con mi abuela; huele a guayaba». ¿Qué tienen en común?', [
        no('Los dos cuentan un recuerdo', 'T1 da horarios y productos. ¿Eso es un recuerdo de alguien?'),
        si('Los dos hablan de la plaza de mercado'),
        no('Los dos hablan de la abuela', 'La abuela solo aparece en uno. Busca algo que puedas señalar en los dos.'),
      ], 'Mira qué hace distinto cada uno.'),
      2: q('T1: «Las bicicletas reducen el ruido y el humo». T2: «Mi bicicleta cruje, pero me lleva». ¿Qué se puede decir de los dos?', [
        no('Los dos hablan del humo', 'Busca la palabra humo en T2. ¿Aparece?'),
        si('Los dos hablan de bicicletas'),
        no('Los dos informan un efecto', 'T2 cuenta algo de su propia bicicleta. ¿Eso es informar un efecto?'),
      ], 'Para decir «los dos», tiene que estar en los dos. Mira.'),
      4: q('Tres textos sobre el agua: «Hierva el agua cinco minutos», una broma de una tía y «El 30 % de los pozos no es potable». ¿Qué cambia entre ellos?', [
        no('El tema', 'Los tres hablan del agua. Busca lo que cambia en lo que cada uno quiere de ti.'),
        si('Lo que cada uno busca en el lector'),
        no('Nada: los tres dicen lo mismo', 'Uno da una orden, otro hace reír y otro da un número. ¿Eso es decir lo mismo?'),
      ], 'Mismo tema, otro propósito y otro tono. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'Para cada texto pregúntate: ¿me da datos?, ¿me hace sentir algo?, ¿me avisa para que actúe? Esa respuesta es su propósito.' }] },
      6: {
        antes: [{ elige: 'T1: «Caminar hace bien». Otro texto: «Caminar hace bien, salvo con calor extremo». ¿Qué hace el segundo con T1?', opciones: [
          no('Lo contradice', 'Contradecir sería decir que caminar no hace bien. ¿El segundo niega eso?'),
          si('Lo acepta, pero le pone un límite'),
          no('Lo repite igual', 'Lee el final: «salvo con calor extremo». Eso no estaba en T1.'),
        ], bien: 'Hay cuatro relaciones posibles. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como «puedes salir a jugar». Si tu mamá agrega «pero vuelve antes de las seis», no te prohibió salir: le puso una condición.' }],
      },
      7: { pistas: ['¿T2 dice que las redes NO informan rápido?', 'Si acepta lo de T1 y le agrega un cuidado, ¿cómo se llama esa relación?'] },
      8: {
        antes: [{ elige: 'T1: «Caminar media hora protege el corazón». Otro: «Mi tío camina cada mañana y su médico lo felicitó». ¿Qué hace con T1?', opciones: [
          no('Lo amplía: agrega un beneficio nuevo', 'El tío no trae un beneficio distinto. ¿Es una idea nueva o una persona que vive lo mismo?'),
          si('Lo ejemplifica: muestra un caso'),
          no('Lo contradice', 'El tío y su médico están del mismo lado que T1. ¿Dónde hay una negación?'),
        ], bien: 'Mira la diferencia entre un caso, algo nuevo y lo mismo.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta de arepas: ejemplificar es mostrar una arepa hecha; ampliar es decir «además se pueden rellenar»; repetir es leer la receta otra vez.' }],
      },
      9: { pistas: ['Para cada texto pregunta: ¿es una persona concreta, una idea nueva o lo mismo con otras palabras?', 'Fíjate cuál trae una palabra como «además».'] },
      10: q('T1: «Las vacunas protegen a los niños». T2: «Las vacunas protegen, pero hay que ponerlas a tiempo». ¿Qué relación hay?', [
        no('T2 contradice a T1', 'T2 empieza diciendo «las vacunas protegen». ¿Eso niega a T1?'),
        si('T2 matiza a T1: le agrega una condición'),
        no('T2 repite a T1', 'Mira lo que viene después del «pero». ¿Eso estaba en T1?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['¿T2 niega el reciclaje, le pone un límite o cuenta algo que pasó?', 'El conjunto de T2 es un lugar concreto donde se vio lo que dice T1.'] },
    },
    final: { elige: 'Para cerrar: T1: «Leer antes de dormir relaja». T2: «Leer antes de dormir relaja, aunque en pantalla puede quitar el sueño». ¿Qué hace T2?', opciones: [
      no('Contradice a T1', 'T2 empieza diciendo lo mismo que T1. ¿Dónde está la negación?'),
      no('Muestra un caso de T1', 'Un caso sería una persona concreta. ¿T2 habla de alguien?'),
      si('Matiza a T1: acepta la idea y le pone un límite'),
    ], bien: 'Tema común, propósito de cada uno y cómo se relacionan: ya comparas dos textos.' },
    nota: 'En textos reales las relaciones se mezclan: un texto puede ejemplificar y matizar a la vez. Aquí se pide la que domina.',
  };
})();
;
//#archivo js/tutor-icf-lc-comparar-2.js
// Clase con tutor de icf-lc-comparar-2 (posturas de dos autores: tesis de cada uno, cómo responde uno al otro, lo que
// nadie contestó y qué le diría uno al otro). Antes de cada explicación, una predicción sobre el debate.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-2'] = {
    saludo: 'Hoy vas a leer un debate entre dos textos: qué defiende cada uno, cómo se responden y qué quedó sin contestar. Yo pregunto y tú lo encuentras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Asunto: ¿uniforme obligatorio? Sara dice: «Sí, pero solo para las salidas». ¿Cuál es su postura?', [
        no('A favor, sin más', 'Fíjate en el «pero». ¿Acepta el uniforme en todos los casos?'),
        no('En contra', 'Empieza con «sí». ¿Alguien en contra diría sí?'),
        si('A favor, con una condición'),
      ], 'Hay tres lados posibles. Mira.'),
      2: q('T1: «Cierren la pista: hace ruido». T2: «No la cierren: pónganle horario». ¿Cuál es la mejor comparación?', [
        no('T1 habla de ruido y T2 de horas', 'Eso nombra temas, no lo que propone cada uno. ¿Qué pide hacer cada texto?'),
        si('T1 pide cerrar; T2, regular'),
        no('Los dos quieren cerrar la pista', 'T2 empieza con «no la cierren». Vuelve a leer.'),
      ], 'Tesis contra tesis, no tema contra tema. Mira.'),
      3: { pistas: ['Busca la opción que dice qué pone primero cada uno.', 'Una comparación buena nombra lo que defiende T1 y lo que defiende T2, no solo el tema.'] },
      4: {
        antes: [{ elige: 'Alguien critica unos paneles solares por caros. Le responden: «Su propio dato dice que se pagan en seis años». ¿Qué hace esa respuesta?', opciones: [
          no('Ataca a la persona', 'No dice nada de quién habla. ¿De dónde saca la razón?'),
          si('Usa el dato del otro para responderle'),
          no('Le da toda la razón', 'No acepta que sea mala idea. Le devuelve algo que el otro mismo dijo.'),
        ], bien: 'Hay varias formas de responder. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como en un partido: conceder es aceptar que el rival hizo un buen pase; refutar, quitarle el balón; atacar, empujar al jugador. Usar su dato es meter gol con su propio pase.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿reconoce algo del otro?, ¿le da una razón en contra? o ¿habla de la persona y no de la idea?' }] },
      6: q('A defiende una obra con dos razones: da empleo y acorta el viaje. B solo discute lo del viaje. ¿Qué pasa con la razón del empleo?', [
        no('B la refutó', 'Mira lo que dice B: ¿menciona el empleo?'),
        si('Quedó en pie: nadie la contestó'),
        no('Ya no cuenta, porque B respondió', 'B respondió una sola de las dos. La otra, ¿desapareció?'),
      ], 'Eso no da toda la razón a A, pero dice algo. Mira.'),
      7: { pistas: ['Pon cada razón de A al lado de la respuesta de B.', 'Una alarma cuida, sí. ¿Hace también lo otro que dice A del perro?'] },
      8: {
        antes: [{ elige: 'T1: «Hay que construir más vías para acabar el trancón». T2: «Más vías atraen más carros; el trancón vuelve». ¿Qué le diría T2 a T1?', opciones: [
          no('Hagan vías más anchas', 'Eso le da la razón a T1. ¿T2 cree que más espacio para carros arregla algo?'),
          si('Las vías nuevas se llenarán pronto'),
          no('El trancón no existe', 'T2 habla de que el trancón vuelve: sí cree que existe.'),
        ], bien: 'Usa la idea de uno contra la propuesta del otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un clóset: si compras uno más grande porque tienes mucha ropa, y sigues comprando ropa, al poco tiempo también se llena.' }],
      },
      9: { pistas: ['Primero di qué causa la basura según T2.', 'Si la causa es otra, ¿multar ataca esa causa?'] },
      10: q('T1: «El festival del río debe cancelarse: deja toneladas de basura». T2: «La basura es un problema, sí; pongamos canecas en vez de cancelarlo». ¿En qué coinciden?', [
        no('Los dos quieren cancelar el festival', 'T2 dice «en vez de cancelarlo». ¿Eso es querer cancelarlo?'),
        si('En que hay un problema de basura, no en la salida'),
        no('En que hay que poner canecas', 'Las canecas son la salida de uno solo. ¿Cuál?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Busca el «sí» de T2: ¿qué acepta de T1?', 'Lo que aceptan los dos está antes del «pero».'] },
    },
    final: { elige: 'Para cerrar: T1: «Hay que prohibir el celular en clase: distrae». T2: «Distrae, es cierto; enseñemos a usarlo para aprender». ¿Qué hace T2 con T1?', opciones: [
      no('Le da toda la razón', 'T2 no pide prohibirlo. ¿Qué propone en cambio?'),
      no('Niega que el celular distraiga', 'T2 dice «es cierto». ¿Eso es negar?'),
      si('Concede el problema y propone otra salida'),
    ], bien: 'Tesis de cada uno, cómo se responden y qué quedó sin contestar: ya lees un debate.' },
    nota: 'Los debates de la lección son de una o dos frases; en textos largos la tesis puede estar al final o repartida.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-1.js
// Clase con tutor de icf-lc-discontinuo-1 (textos discontinuos: infografías, tamaño y color, números con su total y lo
// que una tabla no dice). Antes de cada explicación, una predicción sobre cómo se lee la pieza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-1'] = {
    saludo: 'Hoy vas a leer textos que no van en fila: carteles, tablas, etiquetas. Yo pregunto, tú miras cada pieza y descubrimos juntos qué dice y qué no.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una noticia y un cartel de precios de la tienda. ¿Cómo lees el cartel?', [
        no('Renglón por renglón, de principio a fin, como la noticia', 'Piensa en la última vez que miraste un menú. ¿Leíste todo en orden o fuiste directo al plato?'),
        si('Saltando al dato que buscas'),
        no('Solo miro los dibujos', 'En un cartel los números importan mucho. ¿Cómo encuentras el precio que te interesa?'),
      ], 'Esa forma de leer tiene nombre. Mira.'),
      2: q('Una infografía sobre el sueño de los perros trae al final, en letra chica: «Datos de 60 perros de ciudad». ¿Para qué sirve esa nota?', [
        no('Para rellenar el espacio', 'Si sobrara, no la pondrían. ¿Valdrían igual los datos para un perro de finca?'),
        si('Para decir de dónde salen los datos'),
        no('Para dar la idea principal', 'La idea principal suele estar arriba y en grande. La nota hace un oficio más chiquito, pero importante.'),
      ], 'Cada parte tiene su oficio. Mira las demás.'),
      4: q('Un aviso dice «¡Gratis!» en letra enorme y, abajo, en letra diminuta: «Aplican condiciones». ¿Por qué crees que lo diseñaron así?', [
        no('Porque no cabía más grande', 'Había espacio de sobra para la palabra gratis. ¿Qué querían que vieras primero y qué de último?'),
        si('Para que veas lo que conviene y casi no leas lo demás'),
        no('Porque lo pequeño no importa', 'Las condiciones pueden cambiarlo todo. ¿Será que no importa, o que no conviene que lo mires?'),
      ], 'La forma también habla. Mira.'),
      6: {
        antes: [{ elige: 'Barrio A: 30 robos. Barrio B: 20. ¿En cuál es más peligroso vivir?', opciones: [
          no('En el A, porque tiene más robos', 'Te falta un dato: ¿cuánta gente vive en cada barrio? Treinta entre muchísimos no es lo mismo que treinta entre pocos.'),
          no('Son iguales: la diferencia es pequeña', 'No se puede decir sin saber de cuántas personas hablamos. ¿Qué número te hace falta?'),
          si('No se sabe todavía: falta saber cuánta gente vive en cada uno'),
        ], bien: 'Mira qué pasa cuando aparece ese dato.' }],
        despues: [{ vamos: 6, otra: 'Es como dos ollas de sopa: 3 cucharadas de sal en una olla gigante saben suave; 2 en una ollita quedan saladísimas.' }],
      },
      7: { pistas: ['No compares 6 con 5: compara qué parte del curso es cada número.', 'Saca la fracción de cada curso y simplifícala: ¿cuál parte es mayor?'] },
      8: {
        antes: [{ elige: 'En abril se vendió el triple de sombrillas y hubo el triple de gripas que en enero. ¿Qué puedes afirmar con solo esa tabla?', opciones: [
          no('Que las sombrillas causan gripa', 'Que dos cosas suban juntas no dice que una cause la otra. ¿La tabla habla de causas?'),
          no('Que en abril llovió más', 'Puede ser cierto, pero mira bien: ¿la tabla dice algo de lluvia?'),
          si('Que en abril se vendió el triple de sombrillas'),
        ], bien: 'Mira cuál se queda en los números.' }],
        despues: [{ vamos: 8, otra: 'En verano se vende más helado y hay más quemaduras de sol. Nadie se quema por comer helado: las dos cosas suben por otra razón.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Un truco: lee cada opción y pregúntate «¿esto lo veo en los números o lo estoy suponiendo yo?». Quédate con lo que ves.' }] },
      10: q('Grado 6 (40 estudiantes): 20 van a pie. Grado 11 (100 estudiantes): 30 van a pie. ¿Qué es correcto?', [
        no('En grado 11 caminan más, porque son 30', 'Treinta es más que veinte, sí. Pero ¿de cuántos estudiantes sale cada número?'),
        si('En grado 6 camina la mitad; en grado 11, menos de un tercio'),
        no('Nadie en grado 11 llega en bus', 'La tabla solo cuenta a los que caminan. ¿Dice algo del bus?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['No te quedes con el número más grande: busca cuántos hay en cada barrio.', 'Pasa cada cantidad a «tantos de cada 10» y compara.'] },
    },
    final: { elige: 'Para cerrar: un cartel dice en grande «¡El 90 % lo recomienda!» y en letra chica: «Encuesta a 10 empleados de la marca». ¿Qué se concluye?', opciones: [
      no('Que el producto es excelente para todos', 'El número grande impresiona. ¿A cuántas personas y a quiénes les preguntaron?'),
      si('Que el dato vale poco: son pocos y trabajan para la marca'),
      no('Que la letra chica no importa', 'Ahí está justo de dónde salen los datos. ¿Qué oficio cumple una nota así?'),
    ], bien: 'Mira cada pieza, compara con el total y no leas lo que no está: ya lees un texto discontinuo.' },
    nota: 'Las tablas y carteles de la lección son inventados y muy simples, para que se vea la idea; uno real trae más datos y notas.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-2.js
// Clase con tutor de icf-lc-discontinuo-2 (cómics y caricaturas: viñetas, globos, planos y color, lo que pasa entre
// viñetas e ironía). Antes de cada explicación, una predicción sobre cómo se lee el dibujo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-2'] = {
    saludo: 'Hoy vas a leer cómics como un detective: el borde de un globo, un color o un cuadro vacío también dicen cosas. Yo pregunto y tú miras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tres cuadros: una niña mira la lluvia, busca sus botas y salta en un charco. ¿En qué orden se leen?', [
        no('En cualquier orden: son dibujos sueltos', 'Si saltara al charco antes de buscar las botas, ¿la historia tendría sentido?'),
        si('De izquierda a derecha, como los renglones'),
        no('Primero el más llamativo', 'Lo llamativo atrae la vista, pero no cuenta la historia. ¿Cómo lees una página de un libro?'),
      ], 'Cada cuadro tiene su nombre. Mira.'),
      2: q('Un personaje dice «Ya voy» en un globo con forma de nube. ¿Qué significa esa nube?', [
        no('Que lo grita', 'Para gritar, los cómics usan otra forma, con puntas. ¿Qué pasa con lo que va dentro de una nube?'),
        no('Que lo dice el narrador', 'El narrador va en un recuadro, no en un globo. Este sale del personaje.'),
        si('Que lo piensa y nadie lo oye'),
      ], 'El borde dice cómo habla cada uno. Mira los cuatro.'),
      4: q('Primero se ve una niña diminuta en un patio enorme, todo en gris. ¿Qué te hace sentir ese dibujo?', [
        no('Que es muy importante', 'Lo importante suele verse grande y de cerca. Aquí es diminuta. ¿Cómo se siente alguien así?'),
        si('Que está sola'),
        no('Nada: el tamaño no dice nada', 'Prueba: ¿se siente igual un patio vacío y enorme que uno lleno de amigos?'),
      ], 'Nadie escribió una emoción. Mira cómo la dice el dibujo.'),
      6: {
        antes: [{ elige: 'Viñeta 1: un jarrón en la mesa y un balón en el aire. Viñeta 2: un niño barre con cara inocente. ¿Qué pasó entre las dos?', opciones: [
          no('Nada: el niño solo barre', 'Si no pasó nada, ¿por qué el balón estaba en el aire y por qué esa cara de inocente?'),
          si('El balón rompió el jarrón'),
          no('No se puede saber nada', 'No se dibujó, pero las pistas están. ¿Qué une el balón volando con alguien que barre?'),
        ], bien: 'No se ve, pero lo completas tú. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como llegar a la cocina y ver harina en el piso y a tu hermano con la cara blanca: nadie te lo contó, pero lo sabes.' }],
      },
      8: {
        antes: [{ elige: 'Una calle llena de huecos, un carro hundido hasta el techo y el alcalde diciendo: «¡Nuestras vías son un ejemplo!». ¿Qué piensa el caricaturista?', opciones: [
          no('Que las vías están muy bien', 'Eso dice el alcalde. Pero mira el dibujo: ¿el autor nos muestra vías buenas?'),
          si('Que las vías están mal y el alcalde no lo reconoce'),
          no('Que los carros son muy pesados', 'El carro no es el tema. ¿Qué choca entre lo que dice el globo y lo que se ve?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como cuando llueve a cántaros y alguien dice «qué día tan lindo para ir a la playa»: dice lo contrario y todos entienden la burla.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Separa dos voces: la del personaje, que va en el globo, y la del autor, que es todo el dibujo. Si no coinciden, cree al dibujo.' }] },
      10: q('Un señor carga diez bolsas plásticas y dice: «Yo sí cuido el planeta: traje mi termo». ¿Qué critica la caricatura?', [
        no('Nada: el señor cuida el planeta, como dice', 'Esa es la voz del personaje. ¿Qué muestran sus manos cargadas?'),
        no('Que los termos dañan el planeta', 'El termo aparece, pero no es lo criticado. ¿Qué contradice al señor en el dibujo?'),
        si('A quien dice cuidar el planeta y no lo hace'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Lee el globo del gerente y luego mira qué hay alrededor en el dibujo.', 'Si lo dicho y lo dibujado no coinciden, ¿a quién le cree el autor?'] },
    },
    final: { elige: 'Para cerrar: en una viñeta, un estudiante rodeado de libros cerrados y el celular en la mano dice: «Llevo cinco horas estudiando». ¿Qué expresa?', opciones: [
      no('Que el estudiante es muy juicioso', 'Esa es su voz. ¿Qué muestran los libros cerrados y el celular?'),
      si('Una burla: lo que dice no coincide con lo que hace'),
      no('Que los libros son aburridos', 'El autor no opina de los libros. Compara el globo con lo que se ve.'),
    ], bien: 'Viñetas en orden, globos, lo que falta y la ironía: ya lees un cómic de verdad.' },
    nota: 'En los cómics reales los globos y los planos se usan con más libertad; aquí se muestran las formas más comunes.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-3.js
// Clase con tutor de icf-lc-discontinuo-3 (textos mixtos: titular, dato, voz y foto; piezas que se completan o se
// contradicen; la conclusión que cabe en todas; la foto que no prueba). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-3'] = {
    saludo: 'Hoy vas a leer una página con muchas piezas a la vez: titular, foto, datos y voces. Yo pregunto y tú pruebas qué aporta cada una.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una página de periódico hay titular, foto y texto largo. ¿Cuál da los datos con detalle?', [
        no('El titular', 'El titular es corto a propósito. ¿Caben ahí todos los detalles?'),
        no('La foto', 'La foto deja ver, pero no cuenta cifras ni explica. ¿Dónde se explica con calma?'),
        si('El texto'),
      ], 'Cada pieza aporta algo distinto. Mira.'),
      2: q('Una noticia del río trae: titular, «de 3 especies a 11 en cinco años», la voz de un pescador y una foto. ¿Qué pieza dice **cuánto** cambió?', [
        no('El titular', 'El titular da la noticia, pero ¿trae algún número?'),
        si('El dato de las especies'),
        no('La voz del pescador', 'Luis cuenta lo que significó para él. ¿Dice cuántas especies hay?'),
      ], 'Cada una aporta lo que las otras no tienen. Mira.'),
      4: {
        antes: [{ elige: 'Una encuesta dice: «9 de cada 10 exalumnos que contestaron tienen empleo». ¿Qué te preguntarías antes de creer que casi todos tienen empleo?', opciones: [
          no('Nada: 9 de 10 es un número claro', 'Fíjate en «que contestaron». ¿Contestaron todos?'),
          si('Quiénes no contestaron y por qué'),
          no('Cuánto gana cada uno', 'El sueldo es otro tema. La duda está en el grupo que respondió.'),
        ], bien: 'Mira qué trae la otra pieza.' }],
        despues: [{ vamos: 4, otra: 'Es como preguntar en un salón «¿quién trajo la tarea?» y contar solo las manos levantadas: los que no la trajeron no levantan la mano.' }],
      },
      5: { pistas: ['Piensa en cómo se respondía esa encuesta.', '¿Qué necesitaba una persona para poder contestar en una página web?'] },
      6: q('Una tabla dice: menos basura en el parque y más en el río. Un niño del parque dice: «Da gusto jugar aquí». ¿Qué conclusión es justa?', [
        no('La basura se acabó', 'Esa cabe en la voz del niño, pero choca con una parte de la tabla. ¿Qué pasó en el río?'),
        si('La basura bajó en el parque y subió en el río'),
        no('El parque está igual que antes', 'Choca con la tabla y con el niño. Revisa qué dice cada pieza.'),
      ], 'La buena cabe en todas las piezas. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Un método: toma cada conclusión y pásala por la tabla y luego por la voz. Si una de las dos la contradice, descártala.' }] },
      8: {
        antes: [{ elige: 'Foto: una cancha llena de niños. Pie: «Domingo en el barrio Las Flores». ¿Qué puedes afirmar?', opciones: [
          no('Que en la ciudad los niños juegan mucho', 'La foto es de un barrio. ¿Sabes qué pasa en los demás?'),
          no('Que la cancha siempre está llena', 'La foto es de un día. ¿Sabes cómo está el lunes?'),
          si('Que ese domingo había niños jugando en esa cancha'),
        ], bien: 'Mira por qué las otras dicen de más.' }],
        despues: [{ vamos: 8, otra: 'Una foto es como una ventana abierta un segundo: ves ese pedacito, en ese momento. No ves la calle entera ni lo que pasa mañana.' }],
      },
      9: { pistas: ['Busca las palabras que agrandan: «nadie», «toda la ciudad», «siempre».', 'La que se queda solo en lo que el pie de foto dice (cuándo y dónde) no se tacha.'] },
      10: q('Titular: «Más turistas en el pueblo». Gráfica: de 2 000 a 5 000. Una vendedora: «Vendo más, pero el arriendo se me duplicó». ¿Qué se concluye?', [
        no('A todos en el pueblo les fue mejor', 'Pruébala con la voz de la vendedora. ¿A ella todo le salió mejor?'),
        no('La vendedora vende menos que antes', 'Ella misma dice lo contrario. Vuelve a leer su frase.'),
        si('Llegaron más turistas, aunque no todo fue ganancia'),
      ], 'Mira cómo se prueba cada opción con las tres piezas.'),
    },
    final: { elige: 'Para cerrar: titular «Los jóvenes ya no leen». Gráfica: libros prestados bajaron. Voz: «Leo todo en el celular», dice una joven. ¿Qué crítica al titular es justa?', opciones: [
      no('Ninguna: la gráfica lo prueba', 'La gráfica habla de libros prestados. ¿Y lo que cuenta la joven?'),
      si('Dice de más: bajó el préstamo, pero algunos leen de otra forma'),
      no('Que la joven miente', 'Nada en las piezas dice que mienta. Pon la conclusión a prueba con cada una.'),
    ], bien: 'Qué aporta cada pieza y qué conclusión cabe en todas: ya lees una página completa.' },
    nota: 'Las noticias y gráficas de la lección son inventadas para practicar; los datos no son reales.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-1.js
// Clase con tutor de icf-lc-estructura-1 (función de párrafos y oraciones: qué hace cada parte, comienzos que anuncian,
// sostener o adornar, idea y prueba, respuesta a otro). Antes de cada explicación, el estudiante predice qué hace un fragmento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-1'] = {
    saludo: 'Hoy vas a leer un texto como se mira un equipo en la cancha: no solo de qué habla, sino qué trabajo hace cada parte. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Cayó un árbol. El viento sopló toda la noche». Las dos hablan de lo mismo. ¿Hacen el mismo trabajo?', [
        no('Sí: si hablan de lo mismo, hacen lo mismo', 'Un martillo y un serrucho trabajan en la misma mesa, pero no hacen lo mismo. ¿Qué aporta la segunda que la primera no?'),
        si('No: una cuenta el hecho y la otra dice por qué pasó'),
        no('No: la segunda cambia de tema', 'Las dos tratan del árbol y del viento de esa noche. El tema sigue; lo que cambia es otra cosa.'),
      ], 'Eso que cambia tiene nombre: la función. Mira.'),
      2: q('Un texto tiene tres párrafos sobre un barrio sin agua. ¿Qué crees que hace cada uno?', [
        no('Los tres dicen lo mismo con otras palabras', 'Si repitieran lo mismo, sobrarían dos. Piensa en un equipo: ¿todos juegan de arqueros?'),
        si('Cada uno cumple un papel distinto, como en un equipo'),
        no('Solo el primero importa; los demás rellenan', 'Si quitas el último y era el que traía la salida, ¿el texto queda completo?'),
      ], 'Mira qué papel juega cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Un truco: para cada oración pregúntate si **cuenta** algo que pasó, **explica por qué** pasó o **pide** que algo pase.' }] },
      4: {
        antes: [{ elige: 'Un párrafo dice que el 40 % de los estudiantes llega tarde. El siguiente empieza «Eso significa que pierden la primera clase». ¿Qué hace ese segundo párrafo?', opciones: [
          no('Da otro dato distinto', 'No trae un número nuevo: mira la palabra «eso». ¿A qué apunta y qué hace con ella?'),
          si('Muestra por qué el dato es un problema'),
          no('Propone una solución', 'Proponer sería decir qué hacer. ¿Esa oración dice qué hacer o qué pasa por el dato?'),
        ], bien: 'Un párrafo se entiende frente al anterior. Mira la cadena completa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una conversación en familia: uno cuenta, otro se preocupa, otro propone, alguien no está de acuerdo y el primero le contesta. Cada turno responde al anterior.' }],
      },
      5: { pistas: ['Las primeras palabras de cada párrafo delatan su trabajo.', '«Conviene» dice qué hacer; «algunos creen» trae una voz que no está de acuerdo.'] },
      6: q('«Hay que poner semáforo en la esquina». ¿Qué oficio cumple esa oración?', [
        no('Da la causa de algo', 'Una causa explica por qué pasó algo. ¿Esa oración explica algo o dice qué hacer?'),
        no('Compara dos situaciones', 'Para comparar se necesitan dos cosas lado a lado. ¿Cuántas situaciones ves ahí?'),
        si('Propone qué hacer'),
      ], 'Ese es uno de los oficios más usados. Mira los demás.'),
      8: q('Un texto sobre las cartas abre con: «¿Por qué ya casi nadie escribe cartas?». ¿Qué hace ese primer párrafo?', [
        no('Responde la pregunta de una vez', 'Una pregunta abre algo, no lo cierra. ¿Ya sabes la respuesta con solo leerla?'),
        si('Pone el asunto sobre la mesa'),
        no('Da un ejemplo de alguien que escribe', 'Un ejemplo cuenta un caso concreto. ¿Aparece alguna persona o caso en esa pregunta?'),
      ], 'Sigue párrafo por párrafo.'),
      9: { antes: [{ solo: 'cero', di: 'Lee solo las tres o cuatro primeras palabras de cada párrafo. Casi siempre ahí está su oficio: «conviene» aconseja, «porque» explica, «así» muestra lo que resulta.' }] },
      10: q('Un párrafo empieza «La primera causa es…». ¿Qué esperas encontrar más adelante?', [
        no('Un ejemplo de esa causa, y nada más', 'Fíjate en la palabra «primera». Si hay primera, ¿qué número esperas después?'),
        si('Otra causa más'),
        no('La conclusión de inmediato', 'Se puede concluir al final, sí, pero «primera» promete algo antes de cerrar.'),
      ], 'Los comienzos son el mapa del texto.'),
      12: {
        antes: [{ elige: '¿Cuál de estos comienzos NO puede abrir un texto?', opciones: [
          no('«Muchas casas botan el aceite por el lavaplatos»', 'Esa oración presenta algo nuevo sin apoyarse en nada. ¿Necesita que algo venga antes?'),
          si('«Ese hábito tapa las tuberías»'),
          no('«El aceite usado se puede reciclar»', 'Esa se entiende sola: cuenta algo sin señalar hacia atrás.'),
        ], bien: 'Las palabras que apuntan hacia atrás ordenan el texto.' }],
        despues: [{ vamos: 12, otra: 'Es como un chiste que empieza «Y entonces él le dijo…»: si nadie sabe quién es «él», falta algo antes. Una palabra como «ese» funciona igual.' }],
      },
      14: q('«Todavía recuerdo el olor del pan en casa de mi abuela». ¿Qué hace esa oración?', [
        no('Define qué es el pan', 'Definir sería decir qué es algo: «el pan es…». ¿Dice eso la oración?'),
        si('Evoca: trae un recuerdo'),
        no('Recomienda comer pan', 'Recomendar sería «hay que…» o «es mejor…». ¿Aparece alguna de esas?'),
      ], 'Mira los cuatro oficios con sus palabras pista.'),
      16: q('Idea: «Las ferias del barrio ayudan a la economía». ¿Cuál oración NO la sostiene?', [
        no('«Dan trabajo a muchos vecinos»', 'Si quitas esa, ¿la idea pierde una razón? Dar trabajo tiene mucho que ver con la economía.'),
        si('«Las carpas son de colores»'),
        no('«Los vendedores pagan sus arriendos con lo que ganan»', 'Pagar arriendos con lo ganado habla de dinero. ¿Quitarla deja la idea igual de firme?'),
      ], 'Hay una prueba fácil para saberlo.'),
      18: q('Idea: «Leer en voz alta ayuda a los niños». «El libro tenía tapa azul». ¿Qué hace esa oración frente a la idea?', [
        no('La prueba con un caso', 'Una prueba muestra que la idea se cumple. ¿El color de la tapa demuestra que leer ayude?'),
        no('Explica por qué leer ayuda', 'Explicar sería decir cómo o por qué ayuda. ¿Qué dice el color sobre eso?'),
        si('Solo adorna'),
      ], 'Mira las cuatro oraciones y cuáles sostienen.'),
      20: {
        antes: [{ elige: '«El agua quita la sed rápido. En la obra, los obreros tomaban agua y seguían trabajando». ¿Cuál resumen es justo?', opciones: [
          no('Los obreros de la obra tomaban agua', 'Eso es cierto, pero solo cuenta la escena. ¿Para qué se contó lo de la obra?'),
          no('Sin agua es imposible hacer cualquier cosa', 'Fíjate en «imposible» y «cualquier». ¿El texto promete tanto?'),
          si('El agua quita la sed rápido, como se vio en la obra'),
        ], bien: 'La prueba apoya; la idea es lo que demuestra.' }],
        despues: [{ vamos: 20, otra: 'Como un abogado: la foto del choque es la prueba, pero lo que defiende es quién tuvo la culpa. Resumir solo la foto se queda corto.' }],
      },
      21: { pistas: ['Pon cada resumen al lado de las dos oraciones y mira si se pasa, cubre o se queda corto.', 'Uno de ellos promete más que «necesitan luz»; otro solo habla del clóset.'] },
      22: q('Te preguntan qué función cumple: «Por ejemplo, mi primo ahorró así para su bicicleta». ¿Cómo empiezas a responder?', [
        no('Diciendo que habla de una bicicleta', 'Eso dice de qué habla. Te preguntan otra cosa: ¿para qué está ahí esa oración?'),
        si('Con un verbo: qué hace frente a lo anterior'),
        no('Mirando si es la última oración', 'El puesto no basta. Una oración del final puede dar un dato y no cerrar nada.'),
      ], 'Función se responde con un verbo.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntale a la segunda oración: ¿para qué estás aquí? Si contesta «por qué» de la primera, ya tienes su función.' }] },
      24: q('«Hay quien pide cerrar la biblioteca. No obstante, es el único lugar con internet gratis». ¿De quién es la idea de cerrarla?', [
        no('Del autor', 'Fíjate en «hay quien pide». ¿Habla el autor por sí mismo o cuenta lo que dicen otros?'),
        si('De otras personas, y el autor le contesta'),
        no('De nadie: es un dato', 'Un dato no se «pide». Alguien quiere algo: ¿quién?'),
      ], 'Hay que distinguir la idea ajena, la respuesta y la salida.'),
      26: q('«Solo los socios pueden sacar libros. A Ana le prestaron uno». ¿Qué puedes asegurar de Ana?', [
        no('Que le gusta leer', 'Ninguna oración cuenta qué siente Ana. ¿Lo dicho obliga a aceptarlo?'),
        si('Que es socia'),
        no('Nada: no se dice nada de ella', 'Sí se dice algo: le prestaron un libro. Júntalo con la palabra «solo».'),
      ], 'Ese es el escalón de lo deducido.'),
      28: q('En «Como llovió, se suspendió el partido», ¿qué hace «como»?', [
        no('Compara la lluvia con el partido', 'Prueba cambiar «como» por «porque». ¿La oración sigue teniendo sentido?'),
        si('Da la causa'),
        no('Da un ejemplo', 'Un ejemplo muestra un caso de algo dicho. ¿De qué sería caso la lluvia?'),
      ], 'Una misma palabra puede hacer trabajos distintos. Mira los errores.'),
      30: {
        antes: [{ elige: 'Alguien dice que los libros de papel van a desaparecer. El autor responde: «Claro, se venden menos que antes». ¿Qué hace esa oración?', opciones: [
          no('Muestra que el autor está de acuerdo con todo', 'El autor discute la idea del comienzo. Aceptar un pedacito no es aceptarlo todo.'),
          si('Concede una parte del otro lado'),
          no('Da un ejemplo de un libro', 'No aparece ningún libro concreto. Mira la palabra que abre la oración.'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 30, otra: 'Como en una discusión de amigos: «Bueno, sí, el bus es más barato… pero el metro llega primero». El «sí» da algo para luego ganar el punto.' }],
      },
      32: { pistas: ['Fíjate qué hace la última con la idea del veneno.', '¿El agua limpia apoya lo del veneno o lo pone en duda?'] },
    },
    final: { elige: 'Para cerrar: «Hay que sembrar árboles en el colegio. En el patio no hay sombra y a mediodía nadie aguanta». ¿Qué función cumple la segunda oración?', opciones: [
      no('Habla del patio del colegio', 'Eso es el tema. La pregunta es para qué está esa oración frente a la primera.'),
      no('Concluye el texto', 'Va al final, pero no recoge nada. Mira qué hace con lo de sembrar.'),
      si('Da una razón para sembrar los árboles'),
      no('Solo adorna la escena', 'Quítala: ¿la propuesta queda igual de firme o pierde su porqué?'),
    ], bien: 'Pregúntale a cada parte qué hace y ya lees la estructura de cualquier texto.' },
    nota: 'Los nombres de las funciones (proponer, objetar, conceder…) son una guía: un fragmento real puede cumplir dos a la vez.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-2.js
// Clase con tutor de icf-lc-estructura-2 (conectores y relaciones: sumar, oponer, limitar, causa y resultado, pronombres,
// signos y alcance). Antes de cada explicación, el estudiante predice qué relación arma una palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-2'] = {
    saludo: 'Hoy vas a ver cómo unas palabras pequeñas, los conectores, deciden qué tienen que ver dos ideas. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«No compré pan ___ había arepas». ¿Qué palabra deja la segunda idea como la razón de la primera?', [
        no('«y»', '«Y» pone una idea al lado de la otra, como en una lista. ¿Dice por qué no compraste pan?'),
        si('«porque»'),
        no('«pero»', '«Pero» anuncia un choque. ¿Chocan no comprar pan y tener arepas, o una explica la otra?'),
      ], 'La palabra que junta dos ideas se llama conector. Mira.'),
      2: q('«Hizo sol ___ fuimos a la playa». Si cambias el conector, ¿qué cambia?', [
        no('Nada: los hechos son los mismos', 'Los hechos sí, pero compara «y fuimos» con «pero no fuimos». ¿Te cuentan lo mismo?'),
        si('La relación entre las dos ideas'),
        no('El tema de la oración', 'El sol y la playa siguen ahí con cualquier conector. Lo que se mueve es otra cosa.'),
      ], 'El conector es como una bisagra. Mira tres.'),
      1: { antes: [{ solo: 'cero', di: 'Tapa el conector con el dedo y pregúntate: ¿la segunda idea se **suma**, **choca**, **explica** la primera o **resulta** de ella?' }] },
      4: q('«La película es larga. Ahora bien, no aburre». ¿Qué hace «ahora bien»?', [
        no('Niega que sea larga', 'Fíjate: el texto no retira lo de «larga». ¿Sigue siendo larga al final?'),
        si('Lo acepta y le pone un tope'),
        no('Da la causa de que sea larga', 'Una causa diría por qué es larga. ¿Explica eso «no aburre»?'),
      ], 'Unos conectores chocan; otros solo ponen un tope.'),
      6: {
        antes: [{ elige: '«La ruta nueva es rápida. Ahora bien, pasa poco». Después de eso, ¿la ruta sigue siendo rápida?', opciones: [
          no('No: «ahora bien» borra lo anterior', 'Piensa en «la sopa está rica; ahora bien, un poco salada». ¿Dejó de estar rica?'),
          si('Sí, pero con un límite'),
          no('Ya no se sabe', 'El texto no se contradice: dijo dos cosas que pueden ser ciertas juntas.'),
        ], bien: 'Chocar no siempre es borrar. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo en amarillo: no dice «para», dice «sigue, pero con cuidado». «Ahora bien» deja pasar la idea con una advertencia.' }],
      },
      8: q('«Llegó tarde, ya que perdió el bus». ¿Qué viene después de «ya que»?', [
        no('El resultado de llegar tarde', 'Pregúntate qué pasó primero: ¿perder el bus o llegar tarde?'),
        si('La causa'),
        no('Una idea que se opone', 'Perder el bus y llegar tarde no chocan: van en la misma dirección.'),
      ], 'Hay conectores de causa y conectores de resultado.'),
      10: {
        antes: [{ elige: '«Llevé paraguas; ___, llegué empapado». Antes de elegir el conector, ¿qué conviene decir?', opciones: [
          no('Cuál conector suena más elegante', 'Sonar bonito no dice si encaja. ¿Qué pasa entre llevar paraguas y mojarse?'),
          si('Qué relación hay: aquí las ideas chocan'),
          no('Cuál conector es más corto', 'El largo no importa. Un conector corto puede decir lo contrario de lo que necesitas.'),
        ], bien: 'Primero la relación y luego la ficha.' }],
        despues: [{ vamos: 10, otra: 'Como en la ferretería: primero dices «necesito algo para apretar un tornillo» y después escoges el destornillador. No al revés.' }],
      },
      11: { pistas: ['Tapa el hueco y di qué pasa entre las dos partes.', 'Una parte resulta de la otra, otra da una razón y otra choca con el sueño.'] },
      12: q('«El parque es bonito. ___, es seguro». ¿Qué conector agrega otra idea del mismo lado?', [
        no('«Por ejemplo»', '«Por ejemplo» trae un caso concreto de lo dicho. ¿Ser seguro es un caso de ser bonito?'),
        no('«Es decir»', '«Es decir» repite con otras palabras. ¿Seguro significa lo mismo que bonito?'),
        si('«Además»'),
      ], 'Hay conectores que suman, muestran o resumen.'),
      14: q('«Asimismo» y «además», ¿son de la misma familia?', [
        no('No: «asimismo» opone', 'Prueba: «El barrio es limpio; asimismo, es tranquilo». ¿Chocan las dos cosas?'),
        si('Sí: los dos suman'),
        no('No: «asimismo» trae una causa', 'Pregunta si la segunda idea explica la primera. ¿Ser tranquilo explica ser limpio?'),
      ], 'Mira las tres familias con más palabras.'),
      16: q('Se fue la luz, la nevera no enfrió, la leche se dañó. ¿Cuál va primero en la cadena?', [
        no('La leche se dañó', 'Pregúntale a la leche: ¿por qué te dañaste? Si hay un porqué, algo pasó antes.'),
        no('La nevera no enfrió', 'Pregúntale a la nevera por qué no enfrió. ¿Hay algo en la lista que lo explique?'),
        si('Se fue la luz'),
      ], 'Cada hecho empuja al siguiente. Mira.'),
      18: {
        antes: [{ elige: '«El pescador arregla las redes y las cuelga». ¿Qué cuelga?', opciones: [
          no('Al pescador', '«Las» es femenino y plural. ¿«El pescador» es así?'),
          si('Las redes'),
          no('No se puede saber', 'Sí se puede: busca un nombre femenino y plural antes de «las».'),
        ], bien: 'Las palabras cortas apuntan a algo dicho antes.' }],
        despues: [{ vamos: 18, otra: 'Es como cuando alguien dice «pásamela» en la mesa: miras qué cosa femenina está cerca y tiene sentido pasar. Con «lo», «la», «les» haces lo mismo.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Primero mira si «lo» es masculino o femenino, y si es uno o varios. Después prueba poner el nombre en su lugar.' }] },
      20: q('Texto: «El pueblo creció porque llegó la carretera». ¿Cuál opción cambia la relación?', [
        no('«La carretera hizo crecer el pueblo»', 'Ahí la carretera sigue siendo la que provoca. Mira quién causa a quién.'),
        si('«Llegó la carretera porque el pueblo creció»'),
        no('«Llegó la carretera; por eso, el pueblo creció»', '«Por eso» trae el resultado, y el resultado sigue siendo que creció. ¿Se volteó algo?'),
      ], 'Las mismas palabras pueden esconder otra flecha.'),
      21: { pistas: ['Busca en cada opción qué pone como causa.', 'Solo una deja el precio como lo que provocó la caída.'] },
      22: q('«Necesito tres cosas: arroz, huevos y sal». ¿Qué hacen los dos puntos?', [
        no('Cierran la oración', 'Después de los dos puntos todavía viene algo. ¿Quién cierra de verdad?'),
        si('Anuncian lo que viene'),
        no('Separan dos ideas opuestas', '¿Chocan «tres cosas» y la lista? La lista cumple lo que se prometió.'),
      ], 'Los signos también relacionan ideas.'),
      24: q('«El salón hoy sirve para danza y reuniones. Antes prestaba bicicletas, pero se suspendió». Hoy sirve para todo, EXCEPTO…', [
        no('Danza', 'Esa aparece y el texto la da como algo de hoy.'),
        no('Reuniones', 'Esa también sigue activa. Busca la que el texto da por terminada.'),
        si('Prestar bicicletas'),
      ], 'Que la palabra aparezca no basta.'),
      26: q('El texto dice «la feria cambia de lugar cada año». ¿Cuál frase dice lo mismo?', [
        no('La feria nunca cambia de lugar', 'Eso dice lo contrario. Compara «cada año» con «nunca».'),
        si('Cada año la feria se hace en otro sitio'),
        no('La feria cambia de lugar cada día', 'Ahí el tiempo se encoge mucho. ¿Cada año o cada día?'),
      ], 'El alcance es hasta dónde llega lo dicho.'),
      28: {
        antes: [{ elige: '«Perdió el bus; ___, llegó tarde». ¿Cuál completa bien?', opciones: [
          no('«por el contrario»', 'Se parece a la buena, pero mira: ¿llegar tarde es lo contrario de perder el bus?'),
          si('«por lo tanto»'),
          no('«es decir»', '«Es decir» repetiría lo mismo con otras palabras. ¿Perder el bus es lo mismo que llegar tarde?'),
        ], bien: 'Mira los tres tropiezos más comunes.' }],
        despues: [{ vamos: 28, otra: 'Es como confundir dos llaves que se parecen: entran, pero no abren. Un conector parecido no sirve si arma otra relación.' }],
      },
      29: { pistas: ['En cada oración, di qué provocó qué.', 'Una dice que abrir ventanas calienta; otra usa un conector que solo repite.'] },
      30: q('«Bajó los precios. ___, vendió menos». ¿Qué relación hay entre las dos ideas?', [
        no('Resultado: bajar precios hizo vender menos', 'Lo esperado al bajar precios es vender más. ¿Pasó lo esperado?'),
        si('Choque: pasó lo contrario de lo esperado'),
        no('Ejemplo: vender menos es un caso de bajar precios', 'Un caso muestra lo dicho. Aquí la segunda idea sorprende, no ilustra.'),
      ], 'Así se resuelve en el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de mirar las fichas, piensa qué se esperaba de una buena cosecha y compáralo con lo que pasó.' }] },
    },
    final: { elige: 'Para cerrar: «Estudió toda la semana. ___, el examen le salió mal». ¿Qué conector va?', opciones: [
      no('«Por eso»', 'Eso diría que estudiar hizo que le fuera mal. ¿Tiene lógica?'),
      si('«Sin embargo»'),
      no('«Además»', '«Además» suma algo del mismo lado. ¿Estudiar y que salga mal van para el mismo lado?'),
      no('«Es decir»', 'Aquí no se repite nada con otras palabras: son dos hechos distintos.'),
    ], bien: 'Primero la relación, luego el conector: así se leen los textos por dentro.' },
    nota: 'Las familias de conectores son una guía: algunos, como «como» o «mientras», cambian de familia según la oración.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-3.js
// Clase con tutor de icf-lc-estructura-3 (voces en una crónica: quién cuenta, quién habla, citas directas e indirectas,
// para qué se cita, pronombres, tiempo y actitudes). Antes de cada explicación, el estudiante predice de quién es cada idea.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-3'] = {
    saludo: 'Hoy vas a escuchar un texto como una conversación: quién cuenta, quién habla y de quién es cada idea. Yo pregunto y tú buscas las marcas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Llegué al taller temprano. “Este cuero viene de lejos”, me dijo el artesano». ¿Quién cuenta la historia?', [
        no('El artesano', 'El artesano habla, sí, pero solo dentro de las comillas. ¿Quién dice «llegué»?'),
        si('Alguien que estuvo ahí y habla de sí mismo'),
        no('Nadie en especial: es un texto informativo', 'Fíjate en «llegué» y en «me dijo». Esas palabras tienen dueño.'),
      ], 'Ese que cuenta se llama narrador o, en una crónica, cronista.'),
      2: q('«Mi papá dice: “Mañana llueve”». ¿De quién es la idea de que mañana llueve?', [
        no('De quien escribe', 'Quien escribe solo la cuenta. ¿Quién la dijo con sus propias palabras?'),
        si('Del papá'),
        no('De la radio', 'En la oración no aparece ninguna radio. Mira quién va antes de las comillas.'),
      ], 'Quien escribe no siempre es quien dice cada idea.'),
      1: { antes: [{ solo: 'cero', di: 'Busca un verbo hecho por «yo»: caminé, llegué, vi. Esa es la primera persona.' }] },
      4: q('«Según la capitanía, el puerto cierra a las seis». ¿Quién sostiene que cierra a las seis?', [
        no('El narrador', 'El narrador lo trae, pero «según» le pasa la palabra a alguien. ¿A quién?'),
        si('La capitanía'),
        no('Todo el mundo lo sabe', 'Nada en la oración dice que lo sepan todos. Hay una marca que tiene dueño.'),
      ], 'En un texto suenan varias voces. Mira sus marcas.'),
      6: {
        antes: [{ elige: '«Algunos visitantes la llaman la mejor playa del país». ¿Es una opinión del autor?', opciones: [
          no('Sí, porque está en su texto', 'Estar escrito en el texto no lo vuelve suyo. ¿Quiénes la llaman así?'),
          si('No, es de algunos visitantes'),
          no('Sí, porque no lleva comillas', 'No todas las voces van entre comillas. «La llaman» también le da la idea a otros.'),
        ], bien: 'Cada idea tiene una marca que dice de quién es.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un chat de grupo: cada mensaje lleva el nombre de quien lo envió. En un texto, ese nombre lo ponen las comillas, «según» o «creo».' }],
      },
      7: { pistas: ['Mira el verbo de cada idea: «consideran», «dice» o una primera persona.', 'Hay una idea con comillas, otra con «consideran» y otra con «salí».'] },
      8: q('«Juan dijo: “Tengo hambre”» y «Juan dijo que tenía hambre». ¿Qué cambia?', [
        no('El significado: en una tiene hambre y en la otra no', 'Las dos dicen que Juan tiene hambre. Lo que cambia es cómo llegan sus palabras.'),
        si('Una copia sus palabras y la otra las cuenta'),
        no('Nada: son idénticas', 'Mira las comillas y el verbo: «tengo» frente a «tenía». Algo sí cambió.'),
      ], 'Citar tal cual o contar con otras palabras.'),
      10: q('«Según la dueña, cerraban a las nueve». ¿Es cita directa o indirecta?', [
        no('Directa, porque nombra a la dueña', 'Nombrar a alguien no basta. ¿Ves sus palabras exactas entre comillas?'),
        si('Indirecta'),
        no('No es cita: es un dato', 'La idea viene de alguien: «según» lo indica. Sí se está citando.'),
      ], 'Mira cuatro citas y decide.'),
      11: { antes: [{ solo: 'cero', di: 'Para saber si es directa, busca dos cosas a la vez: **comillas** y las palabras **tal cual** las dijo esa persona.' }] },
      12: q('El alcalde dice «reubicación» y los vendedores dicen «desalojo» del mismo hecho. ¿Por qué?', [
        no('Porque no saben lo que pasó', 'Los dos estuvieron ahí. Lo que cambia no es lo que saben, sino lo que quieren mostrar.'),
        si('Cada uno escoge la palabra que le sirve a su interés'),
        no('Porque son palabras sinónimas', 'Compara cómo suena cada una. ¿Te da la misma impresión «reubicar» que «desalojar»?'),
      ], 'La palabra escogida delata a quien habla.'),
      14: {
        antes: [{ elige: 'Un tendero dice: «El parque nuevo será un imán». ¿Qué quiere decir?', opciones: [
          no('Que tiene piezas de metal', 'Es una imagen, no un dato. ¿Qué hace un imán con lo que está cerca?'),
          si('Que va a atraer gente'),
          no('Que es peligroso', 'Un imán no hace daño: atrae. Piensa qué le conviene a un tendero.'),
        ], bien: 'Las imágenes se traducen a una frase sencilla.' }],
        despues: [{ vamos: 14, otra: 'Es como cuando dices «estoy muerto» después del partido: nadie piensa que moriste. Traduces: «estoy muy cansado». Con las imágenes de un texto haces lo mismo.' }],
      },
      15: { pistas: ['Pregúntale a cada imagen qué hace en la vida real: una puerta, el pan, un atajo.', 'Una puerta deja pasar a algo mejor; quedarse sin pan es quedarse sin con qué vivir.'] },
      16: q('Preguntan: «¿Qué piensa el artesano de la competencia?». ¿Qué comienzo de párrafo buscarías?', [
        no('El que usa la palabra «competencia» exacta', 'Puede que el texto diga lo mismo con otras palabras. ¿Quiénes compiten con un artesano?'),
        si('El que habla de quienes venden lo mismo, como las fábricas'),
        no('El primero, porque ahí está todo', 'El primero presenta al personaje. Cada párrafo promete algo distinto.'),
      ], 'Une la palabra clave con un comienzo que signifique lo mismo.'),
      18: q('«El concejal dice que sobran bibliotecas. Pero cada tarde hay fila para entrar». ¿El autor está de acuerdo con el concejal?', [
        no('Sí, porque lo cita', 'Citar no es firmar. ¿Qué hace el «pero» con lo que dijo el concejal?'),
        si('No: lo cita para discutirle'),
        no('No se puede saber', 'Sí hay señal: la palabra que viene después de la cita y el dato que trae.'),
      ], 'Un autor cita para algo. Mira dos casos.'),
      20: {
        antes: [{ elige: '«El periodista miró el fogón de leña. Él lo fotografió». ¿Quién tomó la foto?', opciones: [
          no('El fogón', '«Él» puede apuntar a los dos nombres masculinos. ¿Cuál de ellos puede tomar fotos?'),
          si('El periodista'),
          no('No se puede saber', 'Género y número no deciden aquí, pero el sentido sí. Pregunta quién puede hacer eso.'),
        ], bien: 'Cuando dos nombres coinciden, manda el sentido.' }],
        despues: [{ vamos: 20, otra: 'Como en una foto con dos personas de camiseta roja: si dicen «el que está tocando guitarra», ya no importa el color, importa qué está haciendo.' }],
      },
      22: q('«Don Luis devolvió la billetera que encontró. Nunca cobra de más». ¿Qué puedes decir de él?', [
        no('Que es rico', 'Ninguna acción habla de su dinero. ¿Qué muestran devolver y no cobrar de más?'),
        si('Que es honrado'),
        no('Nada: el texto no lo califica', 'No lo dice con un adjetivo, pero lo muestra con lo que hace. Eso también cuenta.'),
      ], 'Una actitud se deduce de las acciones.'),
      23: { antes: [{ solo: 'cero', di: 'Hay tres escalones: lo que **está escrito**, lo que **muestran** sus gestos y lo que **nada apoya**. Ubica cada frase en uno.' }] },
      24: q('Una crónica dice: «A las diez sonó el timbre del recreo». ¿Esa marca para qué sirve?', [
        no('Para decir quién habla', 'Una hora no tiene dueño de voz. ¿Qué te ubica?'),
        si('Para ubicar cuándo pasó'),
        no('Para dar la opinión del cronista', 'Una hora no opina. Es un dato que pone el hecho en algún lugar.'),
      ], 'Las marcas de tiempo arman la línea de la crónica.'),
      26: q('«Según una encuesta, la mitad del barrio no lee». ¿Eso es una verdad probada?', [
        no('Sí: si hay encuesta, es cierto', 'Una encuesta es una voz más. ¿El autor dice que la revisó o solo la trae?'),
        si('No: es lo que dice esa encuesta'),
        no('Sí, porque el autor lo escribió', 'Escribirlo no es afirmarlo como suyo. Mira la palabra que abre la oración.'),
      ], 'Mira los tres errores más comunes con las voces.'),
      28: {
        antes: [{ elige: '«Algunos padres quieren más tareas. La rectora dice que basta con leer. Yo creo que lo importante es jugar». Según el autor, ¿qué es lo importante?', opciones: [
          no('Más tareas', 'Esa idea tiene dueño: «algunos padres». ¿Es la voz de quien escribe?'),
          no('Leer', '«Dice que» le da esa idea a otra persona. Busca la marca de primera persona.'),
          si('Jugar'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 28, otra: 'Es como un presentador de noticias que pasa el micrófono: primero habla un padre, luego la rectora, y solo al final él dice lo que piensa. «Según el autor» pregunta por ese último turno.' }],
      },
      30: { pistas: ['Mira qué palabra abre la primera oración.', 'La otra persona dice «a mí me sonó igual»: ella no cree que mejoró.'] },
    },
    final: { elige: 'Para cerrar: «El vendedor jura que su mango es el más dulce. Lo probé: estaba ácido». ¿Qué piensa el autor del mango?', opciones: [
      no('Que es el más dulce', 'Esa es la voz del vendedor: «jura que». ¿Qué dice quien lo probó?'),
      no('No da su opinión', 'Sí la da, en primera persona. Busca «probé».'),
      si('Que estaba ácido'),
    ], bien: 'Cada idea tiene dueño: ya sabes buscar sus marcas.' },
    nota: 'Las marcas de voz (comillas, «según», «creo») son las más comunes; un texto también puede dar una idea ajena sin marcarla.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-1.js
// Clase con tutor de icf-lc-evalua-1 (supuestos, intención del autor, recursos y límites, supuesto frente a premisa).
// Antes de cada explicación, una predicción sobre lo que el texto da por hecho o busca en el lector.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-1'] = {
    saludo: 'Hoy vas a leer lo que un texto no escribe pero necesita, y para qué fue escrito. Yo pregunto antes y tú lo compruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu mamá te dice: «Lleva sombrilla». Nadie habló del clima. ¿Qué está dando por hecho?', [
        no('Que la sombrilla es bonita', 'Si fuera por bonita, no te diría que la lleves justo hoy. ¿Para qué sirve una sombrilla?'),
        si('Que va a llover'),
        no('Nada: es solo un consejo', 'Todo consejo tiene una razón. Si hiciera un sol seco, ¿tendría sentido decirlo?'),
      ], 'Eso que no se dice tiene nombre. Mira.'),
      2: {
        antes: [{ elige: '«Hay que poner más buses para que la gente deje el carro». ¿Qué necesita ser cierto para que esa idea funcione?', opciones: [
          no('Que los buses son grandes', 'Es cierto, pero si los buses fueran pequeños, ¿la idea se caería?'),
          si('Que si hay más buses, la gente los usará'),
          no('Que la gente deja el carro por gusto', 'Si la gente lo dejara por puro gusto, no harían falta más buses. ¿Ayuda eso a la idea?'),
        ], bien: 'Mira cómo se prueba un supuesto.' }],
        despues: [{ vamos: 2, otra: 'Un supuesto es como la pata escondida de una mesa: no la ves desde arriba, pero si la quitas, todo se viene al piso.' }],
      },
      3: { pistas: ['Niega cada opción en voz alta: «los niños NO…». ¿Con cuál la propuesta ya no sirve?', 'Regalar libros solo sirve si, al tenerlos, los niños hacen algo con ellos.'] },
      4: q('Un texto dice: «Vuelva a mirar su plato antes de botarlo», da un dato de toneladas botadas y habla del abuelo que sembró. ¿Qué busca el autor en ti?', [
        no('Solo informarte cuánta comida se bota', 'El dato está, pero mira la primera frase: le habla a usted y le pide algo.'),
        no('Que sientas lástima por los campesinos', 'La emoción está en una frase. Pero ¿qué quiere que hagas después de sentirla?'),
        si('Que no desperdicies comida'),
      ], 'La intención es del texto completo. Mira.'),
      6: q('Alguien dice: «Mi vecina tomó esa agua y se curó». ¿Qué tanto prueba eso?', [
        no('Que el agua cura a todos', 'Es un solo caso. ¿Basta una vecina para hablar de todo el mundo?'),
        si('Muestra un caso, pero no prueba que funcione siempre'),
        no('Nada: las anécdotas siempre mienten', 'Una anécdota puede ser verdad. El problema no es si es cierta, sino cuánto alcanza.'),
      ], 'Cada recurso tiene su efecto. Mira.'),
      7: { pistas: ['Busca palabras de duda como «quizá», «puede que» o «no sé».', 'La frase que reconoce un límite deja abierta otra explicación.'] },
      8: {
        antes: [{ elige: '«El colegio debe tener psicóloga, porque muchos estudiantes están tristes». ¿Cuál es el supuesto, lo que no está escrito?', opciones: [
          no('Que muchos estudiantes están tristes', 'Vuelve a leer el texto: eso ya está escrito, después de «porque».'),
          si('Que una psicóloga puede ayudar a quien está triste'),
          no('Que las psicólogas ganan poco', 'Eso no hace falta para pedir una psicóloga. Si fuera falso, ¿la idea se caería?'),
        ], bien: 'Mira la diferencia entre lo escrito y lo supuesto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta: los ingredientes de la lista son las premisas. Que la estufa prenda nadie lo escribe, pero sin eso no hay comida: ese es el supuesto.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos filtros: primero tacha lo que ya está escrito en la frase. Luego niega lo que queda: el supuesto es el que tumba la propuesta.' }] },
      10: q('«Para que los jóvenes lean más, la biblioteca debe prestar libros por celular». ¿Qué da por sentado el autor?', [
        no('Que los jóvenes deben leer más', 'Esa es la meta y ya está escrita. Busca lo que no se dice.'),
        si('Que los jóvenes usan el celular y leerían en él'),
        no('Que todos los jóvenes odian los libros de papel', 'Fíjate en «todos» y «odian». ¿La propuesta necesita algo tan fuerte?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Tacha la opción que ya está en la frase y la que exagera.', 'Vender fruta solo cambia algo si alguien hace una cosa con ella. ¿Cuál?'] },
    },
    final: { elige: 'Para cerrar: «Pongamos música en el comedor y los estudiantes estarán más tranquilos». ¿Qué da por hecho quien lo dice?', opciones: [
      no('Que en el comedor hay estudiantes', 'Es cierto, pero casi está escrito y no es lo que sostiene la idea. ¿Qué tiene que hacer la música?'),
      si('Que la música calma a los estudiantes'),
      no('Que a todos les gusta la misma canción', 'Eso exagera. Niega la opción: ¿la idea necesita que a todos les guste igual?'),
    ], bien: 'Supuesto, intención y recursos: ya lees lo que el texto no dice.' },
    nota: 'Los textos son frases cortas inventadas; en un artículo real los supuestos están más escondidos y puede haber varios.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-2.js
// Clase con tutor de icf-lc-evalua-2 (validez de un enunciado: respaldo que alcanza, trampas con nombre, quién habla y
// muestras que no representan). Antes de cada explicación, una predicción sobre si el respaldo alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-2'] = {
    saludo: 'Hoy vas a medir si lo que sostiene una frase alcanza para lo que afirma. Yo pregunto primero y tú lo pruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Alguien afirma: «Esta panadería hace el mejor pan del barrio». ¿Qué respaldo alcanza mejor para decir eso?', [
        no('«Me gusta»', 'Es un gusto válido, pero «el mejor del barrio» compara con otras. ¿Con «me gusta» se comparó con alguna?'),
        si('Vecinos que probaron el pan de todas las panaderías del barrio'),
        no('«Siempre está llena»', 'Puede estar llena por estar cerca o ser barata. ¿Eso compara el sabor?'),
      ], 'Mira cuál se acerca de verdad.'),
      2: {
        antes: [{ elige: '12 personas tomaron té y 9 durmieron mejor. ¿Qué se puede decir con eso?', opciones: [
          no('El té hace dormir a todo el mundo', 'Fueron doce personas. ¿Alcanzan doce para hablar de todo el mundo?'),
          si('En ese grupo, la mayoría durmió mejor'),
          no('Nada: el experimento no sirve', 'Algo sí se vio. La pregunta es cuánto se puede decir, no si se puede decir algo.'),
        ], bien: 'Mira qué más le falta a ese dato.' }],
        despues: [{ vamos: 2, otra: 'Probar una cucharada de sopa te dice cómo está esa olla. No te dice cómo cocinan en todos los restaurantes de la ciudad.' }],
      },
      3: { pistas: ['Fíjate en cuántas son y quiénes son las que probaron el champú.', 'Busca la frase que habla solo de esas ocho, sin agrandar.'] },
      4: q('«Siempre se ha hecho así, entonces está bien». ¿Por qué esa razón es una trampa?', [
        no('Porque ataca a una persona', 'Aquí nadie habla de una persona. Mira a qué tiempo apunta la frase.'),
        si('Porque la costumbre no prueba que algo sea bueno'),
        no('Porque solo deja dos opciones', 'La frase no ofrece opciones. Fíjate en la palabra «siempre».'),
      ], 'Hay varias trampas así. Mira sus nombres.'),
      5: { antes: [{ solo: 'cero', di: 'Tres preguntas para cada frase: ¿mira al pasado?, ¿deja solo dos salidas?, ¿habla de la persona y no de la idea?' }] },
      6: q('Un vendedor dice: «Nuestro colchón cura la espalda». ¿Por qué conviene revisarlo con más cuidado?', [
        no('Porque los vendedores siempre mienten', 'Tener interés no es lo mismo que mentir. ¿Qué gana él si le crees?'),
        si('Porque gana si le crees'),
        no('Porque los colchones no importan', 'El colchón sí puede importar. La duda está en quién lo dice.'),
      ], 'Mira qué confiesa la letra gris.'),
      8: {
        antes: [{ elige: 'Preguntaron a 200 personas a la salida de un gimnasio y el 90 % dijo hacer ejercicio. Titular: «Casi todo el país hace ejercicio». ¿Qué falla?', opciones: [
          no('Que 200 personas son muy pocas', 'El tamaño importa, pero aunque fueran 2 000 en el mismo sitio el problema seguiría. ¿Dónde preguntaron?'),
          si('Que a la salida de un gimnasio casi todos hacen ejercicio'),
          no('Que la gente mintió', 'Nada dice que mintieran. Piensa en quiénes salen de un gimnasio.'),
        ], bien: 'Mira por qué esa muestra no representa.' }],
        despues: [{ vamos: 8, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: claro que sí. No es mentira, es que ahí solo hay amantes del helado.' }],
      },
      9: { pistas: ['¿Quién va a un concierto de rock?', 'Compara a ese público con toda la ciudad: ¿se parecen?'] },
      10: q('Un estudiante usó una aplicación de inglés un mes y subió su nota. Concluye que mejora el inglés de cualquiera. ¿Por qué no es válido?', [
        no('Porque las aplicaciones son caras', 'El precio no toca el respaldo. ¿Cuántos casos sostienen la conclusión?'),
        no('Porque el estudiante mintió', 'Nada en el texto dice que mintiera. Mira el tamaño de la prueba.'),
        si('Porque un solo caso no alcanza para hablar de cualquiera'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Cuenta los casos y mira de dónde son.', 'Compara a quiénes se observó con a quiénes se aplica «toda familia».'] },
    },
    final: { elige: 'Para cerrar: una marca de cereal dice: «Probamos con 15 empleados y todos sacaron mejores notas. El cereal hace inteligente a cualquiera». ¿Qué falla?', opciones: [
      no('Que el cereal tiene azúcar', 'Puede ser cierto, pero no toca el respaldo. Mira cuántos, quiénes y con qué se comparó.'),
      si('Pocos casos, elegidos por quien vende y sin comparar con nadie'),
      no('Nada: si todos mejoraron, funciona', 'Pregunta: ¿qué pasó con quienes no comieron cereal? ¿Y a quién le conviene el resultado?'),
    ], bien: 'Cuántos, quiénes, con qué se comparó y quién habla: ya mides el respaldo.' },
    nota: 'Las trampas de razonamiento tienen nombres técnicos (falacias) que aquí se cambiaron por palabras sencillas.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-3.js
// Clase con tutor de icf-lc-evalua-3 (valores, imágenes que delatan una mirada, acuerdos y choques, palabras que revelan
// una visión del mundo). Antes de cada explicación, una predicción sobre qué pone primero quien habla.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-3'] = {
    saludo: 'Hoy vas a descubrir qué valora un autor aunque nunca lo diga. Yo pregunto primero y tú lo encuentras en lo que elige y en sus palabras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ana rechazó un trabajo mejor pagado para cuidar a su mamá. ¿Qué pone Ana primero?', [
        no('El dinero', 'Si el dinero fuera lo primero, ¿habría rechazado el trabajo mejor pagado?'),
        si('Su familia'),
        no('Su comodidad', 'Cuidar a alguien suele ser cansado. ¿Por quién hizo ese esfuerzo?'),
      ], 'Lo que alguien pone primero tiene nombre. Mira.'),
      2: q('En una fila alguien dice: «Primero los que más lo necesitan». ¿Qué valora?', [
        no('El orden de llegada', 'Si valorara el orden, diría «primero el que llegó primero». ¿En qué se fija esta persona?'),
        si('La necesidad de cada uno'),
        no('La libertad de cada quien', 'No deja que cada uno decida: propone un criterio. ¿Cuál?'),
      ], 'Mira las tres posturas juntas.'),
      3: { pistas: ['¿Quiere que todos paguen lo mismo o que se reparta distinto?', 'Piensa en qué quiere que quede más parejo entre los que ganan mucho y los que ganan poco.'] },
      4: {
        antes: [{ elige: 'Alguien dice: «La escuela es una fábrica». ¿Qué ve en la escuela?', opciones: [
          no('Un lugar donde cada uno crece a su paso', 'Eso se parece más a un jardín. ¿Qué hace una fábrica con lo que produce?'),
          si('Un lugar que produce estudiantes iguales'),
          no('Un lugar donde alguien gana y alguien pierde', 'Esa sería otra imagen, la de una cancha. Piensa en una línea de producción.'),
        ], bien: 'Mira cómo cambia la escuela con cada imagen.' }],
        despues: [{ vamos: 4, otra: 'Una imagen es como el lente de una cámara: un gran angular muestra el paisaje y un zoom muestra un detalle. Lo que elige mostrar dice cómo mira el fotógrafo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate para qué sirve lo que nombra la imagen. Un banco guarda plata para gastarla: ¿qué del bosque no cabe en esa idea?' }] },
      6: q('Uno: «Hubo injusticia. Pongan una placa». Otro: «Hubo injusticia. Quiten el busto». ¿En qué están de acuerdo?', [
        no('En nada: piensan lo contrario', 'Lee la primera frase de cada uno. ¿Dicen algo distinto ahí?'),
        si('En que hubo injusticia'),
        no('En qué hay que hacer', 'Uno quiere poner algo y el otro quitar algo. ¿Eso es estar de acuerdo?'),
      ], 'Mira dónde coinciden y dónde chocan.'),
      8: {
        antes: [{ elige: 'Uno escribe «El gasto en bibliotecas es muy alto» y otro «La inversión en bibliotecas es muy alta». ¿Cuál ve las bibliotecas como algo que deja beneficios?', opciones: [
          no('El que dice «gasto»', 'Piensa en el gasto de tu casa: ¿esa plata vuelve o se va?'),
          si('El que dice «inversión»'),
          no('Los dos piensan igual: hablan de la misma plata', 'La plata es la misma, sí. Pero escogieron palabras distintas. ¿Qué hace pensar cada una?'),
        ], bien: 'Una palabra delata toda una mirada. Mira.' }],
        despues: [{ vamos: 8, otra: 'Decir «ese señor es terco» o «ese señor es firme» describe al mismo señor. Pero el primero lo critica y el segundo lo admira.' }],
      },
      9: { pistas: ['Fíjate en el nombre que cada uno les da a los vendedores.', '¿«Invasores» suena a problema o a personas que trabajan?'] },
      10: q('«Construir el estadio en el humedal sería un error. Las aves y el agua de ese lugar no se reponen con ninguna obra». ¿Qué valor defiende el autor?', [
        no('La diversión de los hinchas', 'El texto habla del estadio, pero ¿lo defiende o se opone?'),
        no('El progreso económico de la ciudad', 'Eso es justo lo que el autor deja de lado. ¿Qué dice que no se repone?'),
        si('La protección de la naturaleza'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Ser el mejor del salón es lo que el autor deja en segundo lugar.', 'Busca lo que el autor quiere en lugar de ganar.'] },
    },
    final: { elige: 'Para cerrar: «No tumben el árbol del parque para ampliar la vía. Ese árbol vio crecer a tres generaciones». ¿Qué valora el autor?', opciones: [
      no('La rapidez del tráfico', 'Eso es lo que propone dejar de lado. ¿Qué prefiere cuando hay que escoger?'),
      si('La memoria del barrio, más que una vía amplia'),
      no('El precio de la madera', 'Nada en el texto habla de vender el árbol. Mira qué dice que vio el árbol.'),
    ], bien: 'Lo que pone primero, las imágenes y las palabras que escoge: ya lees los valores de un texto.' },
    nota: 'Un mismo texto puede mezclar varios valores; aquí se tomó el que el autor pone primero cuando debe escoger.',
  };
})();
;
//#archivo js/tutor-icf-lc-filosofico-1.js
// Clase con tutor de icf-lc-filosofico-1 (textos filosóficos: la pregunta que no se cierra con datos, probar y objetar,
// experimento mental, contraejemplo y estrategias). Antes de cada explicación, el estudiante predice cómo se argumenta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-1'] = {
    saludo: 'Hoy vas a leer filosofía: preguntas que no se responden buscando en internet, como qué es un amigo o qué es justo. Yo pregunto y tú piensas en voz alta.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«¿Cuánto cuesta el pasaje del bus?» y «¿Es justo que el pasaje sea igual para todos?». ¿Cuál se responde averiguando un dato?', [
        no('Las dos', 'Para la segunda, ¿qué dato miras? Aunque sepas el precio, la discusión sigue.'),
        si('Solo la del precio'),
        no('Solo la de lo justo', 'Lo justo no está escrito en ninguna tarifa. ¿Cuál sí se cierra mirando un letrero?'),
      ], 'Esa otra pregunta es la que hace la filosofía.'),
      1: { antes: [{ solo: 'cero', di: 'La prueba: si alguien te da un dato, ¿la pregunta se acaba? Si se acaba, es de dato. Si sigue la discusión, es de pensar.' }] },
      2: q('¿Cuál de estas es una pregunta filosófica?', [
        no('«¿Quién ganó el partido?»', 'Mira el marcador y se acabó. ¿Queda algo por discutir?'),
        si('«¿Qué es ganar justamente?»'),
        no('«¿Cuánto mide la cancha?»', 'Un metro la resuelve. ¿Hace falta pensar qué significa algo?'),
      ], 'Hay una prueba para reconocerla.'),
      4: {
        antes: [{ elige: '«¿Qué es un amigo? Alguien que siempre está de acuerdo conmigo». ¿Qué problema tiene esa respuesta?', opciones: [
          no('Ninguno: así son los amigos', 'Piensa en alguien que te da la razón en todo solo para caerte bien. ¿Es tu mejor amigo?'),
          si('Un adulador sería el mejor amigo'),
          no('Que es muy corta', 'El largo no es el problema. Busca un caso que cumpla la respuesta y aun así no sea amistad.'),
        ], bien: 'Así trabaja el filósofo: prueba y busca problemas.' }],
        despues: [{ vamos: 4, otra: 'Es como probar unos zapatos: te los pones, caminas y si aprietan, buscas otros. La primera respuesta se prueba, el caso que aprieta es la objeción y la nueva talla es lo que se defiende.' }],
      },
      5: { pistas: ['Busca «sería»: así se presenta una respuesta que se va a probar.', '«Pero» trae el caso que la tumba; la última es lo que queda en pie.'] },
      6: q('«Supongamos una máquina que te da placer para siempre, pero sin amigos ni proyectos». ¿Para qué sirve imaginar eso?', [
        no('Para contar un invento real', 'No importa si la máquina existe. ¿Qué idea se pone a prueba con ella?'),
        si('Para probar si ser feliz es solo sentir placer'),
        no('Para decir que el placer es malo', 'Nadie dice que sea malo. La pregunta es si alcanza para ser feliz.'),
      ], 'Eso se llama experimento mental.'),
      7: { antes: [{ solo: 'cero', di: 'Después de «supongamos», pregúntate: ¿qué idea quedaría en duda si respondo que sí o que no?' }] },
      8: {
        antes: [{ elige: '«Se dice que lo que hace la mayoría es correcto. Pero una vez la mayoría del salón se burló de un compañero». ¿Qué hace ese caso?', opciones: [
          no('Confirma que la mayoría tiene razón', 'Burlarse de alguien, ¿es correcto? Si no, el caso no confirma: hace otra cosa.'),
          si('Muestra que la idea general falla'),
          no('Cuenta lo que defiende el autor', 'El autor expone esa idea para revisarla. ¿Él cree que burlarse está bien?'),
        ], bien: 'Ese caso se llama contraejemplo.' }],
        despues: [{ vamos: 8, otra: 'Si alguien dice «todas las aves vuelan» y tú le muestras un pingüino, ya no puede decir «todos». Un solo caso basta para tumbar un «siempre».' }],
      },
      9: { pistas: ['Busca la palabra «siempre» y el caso que no la cumple.', 'Quien estudió mucho y perdió: ¿cumple o no la idea general?'] },
      10: q('«Imagina que pudieras saber todo lo que piensan los demás. ¿Seguirías teniendo amigos?». ¿Qué estrategia usa el autor?', [
        no('Cita a un experto', 'No aparece ningún nombre ni cita. ¿Qué palabra abre el texto?'),
        si('Plantea un caso imaginado para probar una idea'),
        no('Da datos de una encuesta', 'No hay ningún número. Mira qué pide el autor que hagas.'),
        no('Cuenta una historia real', '«Imagina» no cuenta algo que pasó. ¿Qué te invita a hacer?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira qué hace el caso del amigo con el «siempre».', 'Ese caso no se imagina como una máquina: tumba una idea general.'] },
      12: { pistas: ['Busca lo que el autor afirma en primera persona.', 'La primera se descarta y la segunda es el caso que la tumba.'] },
    },
    final: { elige: 'Para cerrar: «Dicen que ser libre es hacer lo que uno quiera. Pero quien no puede dejar el celular hace lo que quiere y no es libre. Sostengo que ser libre es poder elegir». ¿Qué defiende el autor?', opciones: [
      no('Que ser libre es hacer lo que uno quiera', 'Esa idea se expone para tumbarla. ¿Qué viene después del «pero»?'),
      no('Que el celular es malo', 'El celular es solo el caso que tumba la primera idea. ¿Qué dice después de «sostengo»?'),
      si('Que ser libre es poder elegir'),
    ], bien: 'Pregunta, prueba, objeción y estrategia: ya lees un texto filosófico.' },
    nota: 'Las estrategias de la lección (experimento mental, contraejemplo) son algunas de muchas; un texto real las suele mezclar.',
  };
})();
;
//#archivo js/tutor-icf-lc-filosofico-2.js
// Clase con tutor de icf-lc-filosofico-2 (conceptos en un texto filosófico: definir, distinguir, ejemplo, analogía,
// objeción y la palabra que el autor redefine). Antes de cada explicación, una predicción sobre cómo se lee el texto.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-2'] = {
    saludo: 'Hoy vas a leer como lee un filósofo: fijándote en cómo el autor usa cada palabra. Yo pregunto primero y tú miras el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una silla de madera, una de plástico y una de ruedas se ven muy distintas. ¿Por qué a las tres las llamamos «silla»?', [
        no('Porque están hechas del mismo material', 'Una es de madera y otra de plástico. ¿Qué tienen en común si no es el material?'),
        si('Porque las tres sirven para que alguien se siente'),
        no('Porque tienen la misma forma', 'Una lleva ruedas y las otras no. Mira mejor para qué sirven, no cómo se ven.'),
      ], 'Eso que comparten tiene nombre. Mira.'),
      2: q('Un autor escribe «Llamaré "saber" a un dato que sé usar». ¿Qué está haciendo con esa frase?', [
        no('Está contando una anécdota', 'No cuenta algo que le pasó. ¿Qué anuncia la palabra «llamaré»?'),
        si('Está definiendo cómo usará esa palabra'),
        no('Está dando un ejemplo de saber', 'Un ejemplo sería un caso concreto, como arreglar algo. Aquí no hay ningún caso: hay otra cosa.'),
      ], 'Y con dos definiciones separa dos ideas. Mira.'),
      4: q('«La costumbre nos vuelve ciegos. Es como unas gafas: terminas por no verlas». ¿Qué papel cumplen las gafas ahí?', [
        no('Son un caso de costumbre', 'Usar gafas no es una costumbre que nos ciegue. ¿El autor habla de gafas o las trae para parecerse a otra cosa?'),
        si('Son una comparación para imaginar la idea'),
        no('Son la idea principal del texto', 'La idea principal está en la primera frase. Las gafas aparecen después, para ayudar a algo.'),
      ], 'El ejemplo y la comparación no son lo mismo. Mira la diferencia.'),
      6: {
        antes: [{ elige: '«Mentir siempre está mal». Alguien objeta: «¿y una fiesta sorpresa?». Si el autor es honesto, ¿qué hace?', opciones: [
          no('Ignora la objeción y repite su idea', 'Repetir no responde el caso de la fiesta. ¿Un buen pensador puede hacerse el que no oyó?'),
          no('Abandona su idea por completo', 'Un solo caso no tumba todo. ¿Engañar para sacar provecho dejó de estar mal?'),
          si('La acepta y ajusta su idea'),
        ], bien: 'Mira cómo queda la idea después.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un sastre: si el pantalón queda largo, no bota la tela; lo recorta para que quede justo. Precisar es eso.' }],
      },
      7: { pistas: ['Lee la idea antes de «preciso» y después: ¿a cuántos trabajos se aplica en cada caso?', 'El autor sigue creyendo en el pago. Lo que cambió es el tamaño del grupo del que habla.'] },
      8: {
        antes: [{ elige: '«Llamo pobreza a no poder elegir cómo vivir». Según ese autor, ¿puede alguien con mucha plata ser pobre?', opciones: [
          no('No: pobre es quien no tiene dinero', 'Ese es el sentido de siempre. Pero el autor acaba de decir cómo usará la palabra. ¿Qué dice él?'),
          si('Sí, si no puede elegir cómo vivir'),
          no('Depende de cuánta plata tenga', 'Para este autor la plata no decide. Vuelve a leer qué llama pobreza.'),
        ], bien: 'Suena raro, pero así funciona. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un juego de mesa con reglas de la casa: si en tu casa el 6 hace retroceder, juegas con esa regla, no con la del manual.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Olvida por un momento lo que «pobreza» significa en la calle. Usa solo la frase del autor y pruébala en cada caso.' }] },
      10: q('Un texto dice: «Entiendo por generosidad no dar lo que sobra, sino dar tiempo a quien lo necesita». Para el autor, generosidad es…', [
        no('Dar las cosas que sobran', 'Mira la palabra «no» en la frase: el autor descarta justo esa idea.'),
        no('Regalar mucho dinero', 'Ese es el sentido de diccionario. ¿Aparece el dinero en la definición del autor?'),
        si('Dedicar tiempo a quien lo necesita'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Fíjate en el «no a obedecer»: esa opción queda por fuera.', 'Busca un caso en el que la persona misma decidió la meta y la cumplió.'] },
    },
    final: { elige: 'Para cerrar: un ensayo dice «Llamo valentía a decir lo que piensas aunque te cueste». Según el autor, ¿qué caso es valentía?', opciones: [
      no('Saltar de un puente por apostar', 'Eso es valentía en el sentido de siempre. ¿Hay ahí algo dicho, una idea propia?'),
      si('Contarle al grupo que no estás de acuerdo, aunque se burlen'),
      no('No tenerle miedo a nada', 'El autor no habla de no tener miedo. Usa su definición: qué hace la persona y qué le cuesta.'),
    ], bien: 'Definición del autor, ejemplo, analogía y objeción: ya lees un texto filosófico por dentro.' },
    nota: 'Los textos de la lección son cortos y escritos para practicar: un ensayo filosófico real define y precisa a lo largo de varias páginas.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-1.js
// Clase con tutor de icf-lc-inferir-1 (deducir: leer entre líneas con pistas, sumar pistas, sentimientos por los gestos,
// no pasarse de lo que las pistas permiten e ironía).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-1'] = {
    saludo: 'Hoy vas a leer lo que el texto **no dice**, pero deja ver con pistas. Como un detective: nada de inventar, solo juntar lo que está. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: '«Juan entró empapado, con barro en los zapatos y un paraguas goteando.» El texto no lo dice, pero ¿qué pasaba afuera?', opciones: [
          no('Hacía un sol fuerte', 'Con sol nadie entra empapado ni con el paraguas goteando. ¿Qué explica las tres cosas?'),
          si('Estaba lloviendo'),
          no('No se puede saber: no está escrito', 'No está escrito, cierto. Pero las pistas sí lo están: ¿qué deja a alguien empapado y con barro?'),
        ], bien: 'Lo supiste sin que nadie lo escribiera. Mira cómo.' }],
        despues: [{ vamos: 0, otra: 'Es como llegar a casa y ver platos sucios y la estufa tibia: nadie te dijo que cocinaron, pero lo sabes. Las pistas están; la conclusión la armas tú.' }],
      },
      2: { antes: [{ solo: 'cero', di: 'Para cada escena pregúntate: ¿en qué momento o situación pasa algo así? Esa respuesta es lo que se deduce.' }] },
      3: q('Un perro ladra. ¿Ya puedes saber qué quiere?', [
        no('Sí: tiene hambre', 'Puede ser hambre, pero también susto o un extraño. ¿Una sola pista cierra todas esas puertas?'),
        si('Todavía no: una pista sola deja muchas posibilidades'),
        no('Sí: quiere salir', 'Podría, pero también podría tener sed o miedo. ¿Qué más necesitarías ver?'),
      ], 'Mira qué pasa cuando se suman pistas.'),
      4: { pistas: ['Pregúntate de cada pista: ¿cambia si alguien cocinó o no?', 'Las baldosas y el reloj están igual siempre. Busca lo que queda justo después de cocinar.'] },
      5: q('Camila mira el reloj una y otra vez y mueve el pie sin parar. El texto no dice cómo se siente. ¿Cómo está?', [
        no('Aburrida y sin nada que hacer', 'El aburrido no suele mirar el reloj como quien espera algo importante. ¿Y el pie que no para?'),
        si('Nerviosa, esperando algo'),
        no('Feliz y tranquila', 'Alguien tranquilo no mueve el pie sin parar. ¿Qué muestran esos gestos?'),
      ], 'Los gestos hablan. Mira.'),
      7: {
        antes: [{ elige: 'De una mujer solo sabes que carga una caja de herramientas. ¿Qué puedes deducir?', opciones: [
          no('Que es la mejor mecánica del país', '¿Dónde está la pista de que es la mejor? Una caja no dice nada de premios.'),
          si('Que quizás usa herramientas en su trabajo'),
          no('Que va a arreglar un carro rojo', 'Nadie habla de un carro ni de su color. ¿Qué pista lo apoya?'),
        ], bien: 'Una deducción no se pasa de las pistas. Mira.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una cuerda: la deducción puede llegar hasta donde alcanza la cuerda de las pistas. Si quieres llegar más lejos, se rompe y ya es una suposición.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Para tachar, señala la pista de cada idea. Si nadie en el texto la apoya, se tacha.' }] },
      9: q('«—Qué puntual eres —le dijo a Andrés, que llegó una hora tarde, mientras ella miraba el reloj con la frente arrugada.» ¿Qué quiso decir?', [
        no('Que Andrés llega a tiempo', 'Llegó una hora tarde. ¿Ella de verdad cree que es puntual?'),
        si('Lo contrario: le está reclamando'),
        no('Que el reloj está dañado', 'Nadie habla de un reloj dañado. Mira su cara: ¿está contenta?'),
      ], 'Cuando las pistas chocan con las palabras, pasa algo especial. Mira.'),
      11: q('«El parqueadero de bicicletas del colegio ya no alcanza.» Opción: «**todos** los estudiantes llegan en bicicleta». ¿Se deduce?', [
        no('Sí: si no alcanza es porque van todos', 'Que no alcance dice que son muchas. ¿Dice que son todos los estudiantes?'),
        si('No: la pista no llega tan lejos'),
        no('Sí: es lo más lógico', 'Lógico no es lo mismo que obligado. ¿Cuántos estudiantes caminan o van en bus? El texto no lo dice.'),
      ], 'Así se descarta en el examen. Mira.'),
    },
    final: { elige: 'Para cerrar: «La tienda tiene la reja a medio bajar, las luces apagadas y un letrero de "Volvemos ya"». ¿Qué se puede deducir?', opciones: [
      no('Que la tienda cerró para siempre', '«Volvemos ya» choca con eso. ¿Para siempre o por un rato?'),
      si('Que el dueño salió un momento'),
      no('Que al dueño lo robaron', '¿Qué pista habla de un robo? Una reja a medio bajar no basta.'),
    ], bien: 'Juntar pistas, no pasarse y mirar si las palabras chocan con los hechos: eso es deducir.' },
    nota: 'Una deducción es la conclusión más segura con las pistas que hay. Siempre puede haber un caso raro; en el examen se elige la que mejor apoyan las pistas.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-2.js
// Clase con tutor de icf-lc-inferir-2 (el propósito de un texto: informar, contar, instruir o convencer; la forma que lo delata,
// la parte y el todo, y el propósito disfrazado).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-2'] = {
    saludo: 'Hoy vas a descubrir **para qué** se escribió un texto, aunque no lo diga. Detrás de cada texto alguien quiere algo de ti. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una receta, una noticia y un aviso de «¡Salga ya del edificio!». ¿Qué tienen en común?', [
        no('Que los tres cuentan una historia', 'Una receta no cuenta que a alguien le pasó algo. ¿Qué busca cada uno de ti?'),
        si('Que cada uno se escribió para algo'),
        no('Nada: son textos muy distintos', 'Son distintos en forma, sí. Pero ¿alguno se escribió porque sí, sin buscar nada?'),
      ], 'Cada uno quiere algo distinto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Informar es solo dar un dato, sin pedirte nada. Si el texto te anima a ir o te cuenta una historia, ya busca otra cosa.' }] },
      3: q('Antes de leer, ves que el texto viene de un **manual** de una licuadora. ¿Para qué crees que se escribió?', [
        no('Para convencerte de comprarla', 'Si ya tienes el manual, ya la compraste. ¿Qué necesitas saber ahora?'),
        si('Para enseñarte a usarla'),
        no('Para contar la historia de la marca', 'Un manual no cuenta historias. ¿Qué tienen los manuales numerados y con órdenes?'),
      ], 'La fuente, los verbos y la forma avisan. Mira.'),
      5: q('«El parque abre de 6 a 6.» Ese texto, ¿qué busca?', [
        no('Convencerte de ir al parque', '¿Te pide algo o te anima a ir? Solo dice el horario.'),
        si('Informar: solo da un dato'),
        no('Instruirte paso a paso', 'Instruir es decir cómo se hace algo. ¿Hay pasos aquí?'),
      ], 'Cuatro propósitos para casi todo. Mira.'),
      6: { pistas: ['Para cada texto pregunta: ¿da un dato, narra algo que pasó o dice qué hacer?', 'Si alguien perdió su sombrero, eso le pasó a alguien. ¿Eso es un dato suelto o una historia?'] },
      7: {
        antes: [{ elige: '«Ayer un niño se cayó en el hueco. Hay tres huecos en la cuadra. ¡Pidamos que los tapen!» ¿Qué busca todo el texto?', opciones: [
          no('Contar lo del niño', 'Lo del niño es solo la primera parte. ¿Para qué crees que la pusieron ahí?'),
          no('Informar cuántos huecos hay', 'El dato está, pero no es el final. ¿Qué te pide la última oración?'),
          si('Convencer de pedir que los tapen'),
        ], bien: 'Las partes sirven al todo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un abogado: cuenta lo que pasó y muestra pruebas, pero todo eso es para que el juez le dé la razón. Las partes sirven a lo que busca al final.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Lee primero la última oración: casi siempre ahí se ve lo que el texto quiere. Lo demás suele estar para apoyarla.' }] },
      9: {
        antes: [{ elige: 'Un texto empieza como cuento: «Pedro siempre llegaba tarde…» y termina: «Con el reloj Tic, eso cambió. ¡Pide el tuyo!». ¿Qué es?', opciones: [
          no('Un cuento sobre Pedro', 'Un cuento no te habla a ti al final para que hagas algo. ¿Qué te pide la última frase?'),
          si('Publicidad que usa una historia'),
          no('Una noticia sobre relojes', 'Una noticia informa lo que pasó, sin pedirte comprar. ¿Qué te dice «pide el tuyo»?'),
        ], bien: 'El disfraz se cae en el final. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como un vendedor que te saluda como amigo y te pregunta por la familia: la conversación es amable, pero al final saca el catálogo. Mira hacia dónde va.' }],
      },
      11: q('Un texto da un dato sobre el dengue, dice cómo lavar los tanques y termina pidiendo que lo hagas. ¿Cuál es su propósito principal?', [
        no('Informar qué es el dengue', 'El dato está, pero es una parte. ¿Explica eso los pasos y la petición del final?'),
        si('Que la gente actúe para prevenir el dengue'),
        no('Contar la historia de un enfermo', '¿Hay algún enfermo con nombre en el texto? Nadie cuenta una historia.'),
      ], 'El propósito principal explica todas las partes. Mira.'),
    },
    final: { elige: 'Para cerrar: «Este año se perdieron 200 perros en la ciudad. Lucas encontró a Toby gracias a su placa. Ponle placa al tuyo». ¿Para qué se escribió?', opciones: [
      no('Para informar cuántos perros se pierden', 'El dato está, pero no es lo último. ¿Qué te pide el final?'),
      no('Para contar la historia de Lucas y Toby', 'La historia es una parte. ¿Para qué la usan?'),
      si('Para convencerte de ponerle placa a tu perro'),
    ], bien: 'La fuente, los verbos y sobre todo el final delatan el propósito.' },
    nota: 'Los cuatro propósitos son una guía. Hay textos que mezclan, como el humor que también critica; en el examen se busca el que explique todas las partes.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-3.js
// Clase con tutor de icf-lc-inferir-3 (hechos y opiniones: lo que se comprueba y lo que se juzga, palabras que avisan, opiniones
// citadas, opiniones con apoyo y opiniones disfrazadas de hecho).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-3'] = {
    saludo: 'Hoy vas a separar lo que **se puede comprobar** de lo que alguien **juzga**. Parece fácil, pero hay opiniones muy bien disfrazadas. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«La cancha mide 40 metros» y «la cancha es la más bonita del barrio». ¿Cuál se puede comprobar?', [
        no('La segunda: todos lo dicen', 'Que muchos lo digan no la vuelve medible. ¿Con qué instrumento comprobarías que es bonita?'),
        si('La primera: se revisa con un metro'),
        no('Las dos por igual', 'Para una tienes un metro. ¿Qué tienes para la otra, además del gusto de cada quien?'),
      ], 'Mira la diferencia.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate de cada oración: ¿se podría revisar con un reloj, un recibo o contando? Si no, es un juicio y se tacha.' }] },
      3: q('«**Para mí**, esta es la mejor arepa.» ¿Qué te avisa «para mí»?', [
        no('Que viene un dato medido', 'Un dato no depende de quién lo diga. ¿«Para mí» habla de una medida o de una persona?'),
        si('Que viene un juicio personal'),
        no('Que viene una orden', 'Una orden te pide hacer algo, como «compra». ¿Aquí te piden algo?'),
      ], 'Hay palabras que avisan. Mira.'),
      5: {
        antes: [{ elige: '«El lunes, la alcaldesa dijo: "Nuestras calles son las mejores del país".» ¿Qué parte es hecho?', opciones: [
          no('Que las calles son las mejores', 'Eso lo juzga ella. ¿Se puede medir que unas calles sean «las mejores»?'),
          si('Que la alcaldesa habló el lunes'),
          no('Todo: lo dijo una autoridad', 'Que lo diga una autoridad no cambia lo que es. ¿Qué se puede revisar en una grabación?'),
        ], bien: 'Que alguien opine es un hecho; lo que opina, no. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como una foto de alguien diciendo «hace calor»: la foto prueba que lo dijo, pero no mide la temperatura. Para eso hace falta un termómetro.' }],
      },
      7: q('«Conviene un semáforo en la esquina. Este año hubo seis choques ahí.» ¿Qué hace la segunda oración?', [
        no('Es otra opinión igual de suelta', '¿Los seis choques se pueden contar en un registro? Entonces, ¿es un juicio?'),
        si('Es un hecho que apoya la opinión'),
        no('Convierte la primera en un hecho', 'Con apoyo la opinión pesa más, pero ¿«conviene» se puede medir?'),
      ], 'Los hechos dan peso a una opinión. Mira.'),
      8: { pistas: ['Busca algo que se pueda contar y que muestre el daño de la gotera.', 'Una oración con un número de cosas mojadas se revisa yendo al salón.'] },
      9: {
        antes: [{ elige: '«**Es un hecho** que el reguetón es la peor música.» ¿Qué es?', opciones: [
          no('Un hecho: lo dice la frase', 'Escribir «es un hecho» no mide nada. ¿Qué cuenta o registro probaría que es la peor?'),
          si('Una opinión disfrazada de hecho'),
          no('Un dato científico', '¿Qué experimento mediría «peor»? Mira si hay algo que se pueda contar.'),
        ], bien: 'Hay opiniones con disfraz. Mira cómo se descubren.' }],
        despues: [{ vamos: 9, otra: 'Es como un billete falso: tiene el dibujo, los colores y hasta el número, pero al ponerlo a la luz no tiene marca de agua. La prueba es si algo lo puede revisar.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'No te fíes de lo seguro que suene. «Sin duda» o «cualquiera sabe» no son pruebas: busca lo que se mide con un reloj o se cuenta.' }] },
      11: q('En el examen: «¿Cuál enunciado es una opinión?». Tres hablan de fechas, cantidades y horarios; uno dice «más agradable». ¿Cómo eliges?', [
        no('El que suene más seguro', 'Sonar seguro no lo hace hecho ni opinión. ¿Qué pregunta le haces a cada uno?'),
        si('Descarto lo que se puede contar o revisar'),
        no('El que tenga un número', 'Un número suele ir con lo que se mide. ¿Eso lo hace opinión?'),
      ], 'Lo que queda juzgando es la opinión. Mira.'),
    },
    final: { elige: 'Para cerrar: «El concierto duró tres horas y vendió 2 000 boletas; sin duda fue el mejor del año». ¿Qué es lo correcto?', opciones: [
      no('Todo es hecho: tiene números', 'Los números van con una parte. ¿«El mejor del año» se puede contar?'),
      si('Duración y boletas son hechos; «el mejor del año» es opinión'),
      no('Todo es opinión: lo dice un fan', 'Las horas y las boletas se revisan aunque las diga un fan. ¿Cuál parte juzga?'),
    ], bien: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.' },
    nota: 'Un hecho se puede comprobar, pero eso no lo hace verdadero: una cifra puede estar mal y por eso se revisa. Aquí «hecho» quiere decir comprobable.',
  };
})();
;
//#archivo js/tutor-icf-lc-literal-1.js
// Clase con tutor de icf-lc-literal-1 (leer lo que el texto dice: propósito, dato, párrafo, apuesta, volver al texto,
// dice / se deduce / no está, talla de un resumen, EXCEPTO y dueño de cada frase).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-1'] = {
    saludo: 'Hoy vas a aprender a encontrar lo que un texto **sí dice**, sin inventar ni recordar de memoria. Yo pregunto primero y tú compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Lees: «Corte la cebolla en cuadritos y sofríala dos minutos». ¿Para qué crees que se escribió esa frase?', [
        no('Para contar una historia', 'En una historia alguien vive algo. Aquí nadie vive nada: ¿qué te está pidiendo que hagas?'),
        si('Para enseñar a hacer algo'),
        no('Para dar una opinión', 'Una opinión dice lo que alguien piensa. ¿Esta frase dice qué piensa alguien o qué hacer?'),
      ], 'Eso, para qué se escribe algo, tiene nombre. Mira.'),
      2: q('«La tienda vende pan. Abre a las seis. Fía solo a los vecinos.» ¿Cuántos datos hay ahí?', [
        no('Uno solo: la tienda', 'La tienda es de lo que se habla. Pero cada oración dice algo distinto de ella. ¿Cuántas cosas te cuentan?'),
        si('Tres: uno por oración'),
        no('Ninguno: no hay números', 'Un dato no tiene que ser un número. «Vende pan» también te informa algo, ¿verdad?'),
      ], 'Cada cosa que el texto afirma es un dato. Míralo.'),
      4: q('¿Cómo sabes dónde termina una oración y empieza otra?', [
        no('Cuando cambia de renglón', 'Una oración larga puede ocupar dos renglones. ¿Qué marca de puntuación la cierra?'),
        si('Por el punto'),
        no('Cuando aparece una coma', 'La coma es una pausa corta dentro de la misma idea. ¿Qué signo cierra la idea del todo?'),
      ], 'Y varias oraciones juntas forman algo más grande.'),
      6: q('Ves solo el título «Cómo sembrar cilantro en tu balcón» y la fuente: un vivero. ¿Qué clase de texto esperas?', [
        no('Un cuento sobre una planta', 'Un vivero vende y cuida plantas. ¿Para qué escribiría algo con «cómo» en el título?'),
        no('Una noticia de última hora', 'Las noticias cuentan algo que pasó. «Cómo sembrar» no cuenta un hecho: ¿qué promete?'),
        si('Unas instrucciones con pasos'),
      ], 'Bien apostado. Mira de dónde sale cada pista.'),
      8: {
        antes: [{ elige: 'Te preguntan qué días abre la feria. Leíste el texto hace un rato y recuerdas «los jueves». ¿Qué haces?', opciones: [
          no('Respondo «los jueves»: ya lo leí', 'La memoria suelta pedazos. ¿Y si el texto decía algo más justo después?'),
          si('Vuelvo al texto y busco la oración'),
          no('Elijo el día más lógico para una feria', 'Lo lógico para ti no es lo que dice el texto. ¿Dónde está la prueba?'),
        ], bien: 'Mira qué se pierde si respondes de memoria.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con lo que crees que tienes en el bolsillo: mejor sacar la billetera y contar. En lectura, la billetera es el texto.' }],
      },
      10: q('Un texto tiene cuatro párrafos sobre un problema del barrio. ¿Qué crees que suele hacer el último?', [
        no('Presentar el problema por primera vez', 'Lo primero que se lee suele ser lo que abre el asunto. ¿Qué queda para el final?'),
        si('Recoger todo en una idea'),
        no('Dar un dato suelto que sobra', 'Un buen texto no guarda el final para lo que sobra. ¿Qué haría falta después de contar todo?'),
      ], 'Cada párrafo tiene su oficio. Mira el mapa.'),
      12: q('«Sembraron árboles en la ladera.» Si eso arregla un problema, ¿cómo llamarías a esa acción?', [
        no('Causa', 'La causa explica por qué pasa el problema. Sembrar no explica el derrumbe: ¿qué hace con él?'),
        si('Medida'),
        no('Resultado', 'El resultado es lo que pasó después. Aquí todavía es la acción que alguien hizo.'),
      ], 'Mira las palabras del margen, cada una con su ejemplo.'),
      13: { antes: [{ solo: 'cero', di: 'Un truco para el margen: si alguien **hace** algo, es medida; si algo **explica por qué**, causa; si algo **cambió**, resultado; si **toca a la gente**, lado social.' }] },
      14: q('Un párrafo empieza: «Un trapiche es un molino que exprime la caña». ¿Qué hace ese párrafo?', [
        no('Cuenta un recuerdo', 'Contar es narrar algo que pasó. ¿Aquí pasa algo o te explican qué es una cosa?'),
        no('Compara dos cosas', 'Para comparar hacen falta dos cosas lado a lado. ¿Ves dos aquí?'),
        si('Define qué es algo'),
      ], 'Al margen va un verbo. Mira los seis párrafos.'),
      16: q('Solo ves los comienzos de cada párrafo. Preguntan «¿cuánto vale mantener el banco de semillas?». ¿Cuál comienzo buscas?', [
        no('El que dice «vale», palabra por palabra', 'El texto puede usar otra palabra que dice casi lo mismo. ¿Qué palabra habla de lo que algo vale?'),
        si('El que habla del costo'),
        no('El primero, porque ahí está todo', 'El primero presenta el tema. Cada dato tiene su propio párrafo: ¿cuál promete dinero?'),
      ], 'La pista viene a veces disfrazada. Mira.'),
      18: q('Un bus salió a las ocho y llegó a las once. Alguien dice «el viaje duró tres horas». ¿Eso está escrito?', [
        no('Sí, está escrito', 'Busca «tres horas» en el texto. ¿Aparece así o lo sacaste tú?'),
        si('No, pero sale de juntar las dos horas'),
        no('No, es inventado', 'Inventado es lo que no tiene de dónde salir. ¿De verdad no tienes con qué calcularlo?'),
      ], 'Hay tres casos distintos. Míralos.'),
      20: {
        antes: [{ elige: 'Si algo **podría ser falso** aunque todo lo escrito sea cierto, ¿se deduce del texto?', opciones: [
          no('Sí, si es probable', 'Probable no es obligatorio. ¿Basta que algo sea posible para decir que el texto lo asegura?'),
          si('No: deducir es que salga a la fuerza'),
          no('Sí, si suena lógico', 'Muchas cosas suenan lógicas y son falsas. ¿Qué le pide la deducción a lo escrito?'),
        ], bien: 'Esa es la diferencia entre deducir e inventar. Mira los tres escalones.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un detective: «la puerta estaba cerrada por dentro y no hay otra salida» obliga una conclusión. «El vecino es raro» no obliga nada.' }],
      },
      21: { pistas: ['Para cada frase pregúntate: ¿la puedo señalar tal cual?', 'Si Rita es hermana de Lucho, ¿es parte de su familia? Mira qué dice la otra oración de esa familia.'] },
      22: q('Texto: «Las frutas se conservan mejor en la nevera». Opción: «Las frutas tienen vitaminas». ¿El texto lo dice?', [
        no('Sí, porque es verdad', 'Que sea cierto en el mundo no lo pone en el texto. ¿Puedes señalar la palabra «vitaminas»?'),
        si('No, aunque sea cierto'),
        no('Sí, se deduce de la nevera', 'Guardar algo en frío no obliga a pensar en vitaminas. ¿Sale a la fuerza o lo agregas tú?'),
      ], 'Esa es la trampa más peligrosa. Mira.'),
      24: q('Un párrafo dice que el domingo cierran la vía y familias y niños salen a montar. Un resumen dice «garantiza que nadie se caiga». ¿Qué tal?', [
        no('Bien: resume todo', 'Busca en el párrafo algo sobre caídas. ¿Aparece?'),
        no('Corto: se queda en un detalle', 'Un detalle es una parte cierta del párrafo. ¿Esto es una parte o algo que nadie escribió?'),
        si('Promete de más'),
      ], 'Un resumen se mide por su talla. Mira.'),
      26: {
        antes: [{ elige: 'Preguntan: «La biblioteca hace todo esto, EXCEPTO…». ¿Qué opción buscas?', opciones: [
          no('La que más se repite en el texto', 'Repetirse no dice nada de quién lo hace. ¿Qué pide la palabra «excepto»?'),
          si('La que el texto no prueba'),
          no('La que suena más importante', 'La importancia no cuenta aquí. Excepto significa «menos»: ¿menos cuál?'),
        ], bien: 'Y ojo con la palabra trampa. Mira.' }],
        despues: [{ vamos: 26, otra: 'Es como pasar lista: cada opción levanta la mano y muestra su párrafo. La que no tiene párrafo que la respalde se queda sin puesto.' }],
      },
      28: q('«El agua del pozo está limpia», explica la enfermera. ¿De quién es esa afirmación?', [
        no('Del autor: él la escribió', 'Escribirla no es lo mismo que afirmarla. ¿Qué dicen las comillas y «explica»?'),
        si('De la enfermera'),
        no('De nadie: es un dato', 'Todo dato tiene alguien que lo sostiene. Mira quién «explica».'),
      ], 'Cada frase tiene dueño. Mira cómo se reconoce.'),
      30: q('Texto: «La piscina abre de martes a domingo». Opción: «abre todos los días». ¿Qué trampa es?', [
        no('Ninguna: es lo mismo', 'Cuenta los días de martes a domingo. ¿Cuál falta?'),
        si('Leer rápido y no ver que falta un día'),
        no('Que es cierto en la vida, pero no está', 'Aquí no se trata de algo del mundo: la opción habla del mismo horario. ¿Qué cambió?'),
      ], 'Hay más trampas así. Míralas.'),
      31: { antes: [{ solo: 'cero', di: 'Antes de tachar, toma cada frase y busca con el dedo la oración que la respalda. Si no la encuentras, se tacha.' }] },
      32: q('En el examen, ¿cómo crees que suelen ser las opciones falsas de una pregunta «Según el texto…»?', [
        no('Absurdas, fáciles de ver', 'Si fueran absurdas nadie caería. ¿Qué tienen que tener para engañar?'),
        si('Suenan bien, pero no se pueden señalar'),
        no('Las más largas', 'El largo no dice si algo está escrito. ¿Qué prueba usas tú?'),
      ], 'Mira cómo cae cada una.'),
    },
    final: { elige: 'Para cerrar: «El gimnasio abre a las seis y presta toallas». Opción: «el gimnasio cuida la salud de todos». ¿Qué haces con ella?', opciones: [
      no('La elijo: es verdad', 'Que sea cierto en la vida no lo pone en el texto. ¿Dónde está escrito?'),
      no('La elijo: se deduce de las toallas', 'Prestar toallas no obliga a pensar en la salud de todos. ¿Sale a la fuerza?'),
      si('La descarto: no la puedo señalar ni deducir'),
    ], bien: 'Apostar, hacer el mapa y buscar la prueba: así se lee lo que el texto dice.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En un texto largo el método es el mismo: volver, señalar y no agregar.',
  };
})();
;
//#archivo js/tutor-icf-lc-literal-2.js
// Clase con tutor de icf-lc-literal-2 (palabras en contexto, referentes, conectores y signos, sinónimos que no encajan,
// oficio de cada oración y opciones falsas que cambian un dato, un dueño o la fuerza).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-2'] = {
    saludo: 'Hoy vas a mirar el texto de cerca: qué quiere decir una palabra **en su oración**, a quién apunta un «ella» y qué hace un «pero». Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«El panadero madruga. Él abre a las cinco, pero cierra temprano.» ¿Qué hace la palabra «él»?', [
        no('Nombra a una persona nueva', 'Si fuera alguien nuevo, ¿quién sería? Fíjate si ya se habló de alguien antes.'),
        si('Apunta a alguien ya nombrado'),
        no('Une dos ideas', 'Las palabras que unen van entre dos ideas, como «pero». ¿«Él» está entre dos ideas o señala a alguien?'),
      ], 'Cada palabra tiene su trabajo. Mira los tres.'),
      2: q('«Tomó el bus» y «tomó una decisión». ¿La palabra «tomó» significa lo mismo en las dos?', [
        no('Sí: una palabra tiene un solo sentido', 'Piensa en «banco»: el de sentarse y el del dinero. ¿Una palabra siempre dice lo mismo?'),
        si('No: lo deciden las palabras vecinas'),
        no('No se puede saber sin diccionario', 'No hace falta diccionario. ¿Qué palabras tiene al lado cada «tomó»?'),
      ], 'Eso que deciden las vecinas tiene nombre. Mira.'),
      4: q('«El rumor corre por el barrio.» ¿Qué significa «corre» aquí?', [
        no('Va rápido con las piernas', 'Un rumor no tiene piernas. Pon esa idea en la oración: ¿tiene sentido?'),
        si('Se extiende'),
        no('Paga los gastos', 'Ese sentido existe, como en «corre con los gastos». ¿Un rumor paga algo?'),
      ], 'Una palabra vale lo que vale en su oración. Mira tres casos.'),
      6: q('Piden otra forma de decir «Colombia **encabeza** la tabla». ¿Cuál dirías?', [
        no('Colombia dibuja la tabla', 'Cambia «encabeza» por «dibuja» y lee: ¿cuenta lo mismo del partido?'),
        si('Colombia va de primera en la tabla'),
        no('Colombia tapa la tabla', 'Tapar algo es cubrirlo. ¿Eso es lo que hace un equipo en una tabla de posiciones?'),
      ], 'La buena puede ser una frase entera. Mira la prueba.'),
      8: q('«La jardinera habló con el dueño del rosal. Ella sabía que este no aguanta el sol.» ¿A quién apunta «ella»?', [
        no('Al dueño', '«Ella» es femenino. ¿«El dueño» es femenino?'),
        si('A la jardinera'),
        no('Al rosal', 'Mira el género: ¿«el rosal» va con «ella»? Y además, ¿un rosal sabe cosas?'),
      ], 'Hay tres pruebas para seguir un hilo hacia atrás. Mira.'),
      10: {
        antes: [{ elige: 'Candidatos: los pescadores, las redes y el bote. «**Estas** estaban rotas.» ¿Qué descartas primero?', opciones: [
          no('Lo que está más lejos en el texto', 'La distancia no decide. ¿Qué te dice «estas» sobre el género y el número?'),
          si('Lo que no es femenino y plural'),
          no('Lo que no se puede romper', 'El sentido sirve, pero va después. Hay una prueba más rápida que mira la forma de la palabra.'),
        ], bien: 'Primero la forma, luego el sentido. Mira.' }],
        despues: [{ vamos: 10, otra: 'Es como buscar a alguien en una fiesta: primero descartas por lo que salta a la vista (mujer, grupo) y, si quedan dos, preguntas quién hizo lo que se cuenta.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Pon cada candidato en lugar de «Este» y lee la oración completa. El que no tiene sentido se cae solo.' }] },
      12: q('«Entrenó todo el año; **sin embargo**, no lo eligieron.» ¿Qué hace «sin embargo»?', [
        no('Trae una consecuencia', 'Una consecuencia es lo que se espera que pase. ¿Era de esperar que no lo eligieran tras entrenar tanto?'),
        si('Opone: pasó lo contrario de lo esperado'),
        no('Suma otra idea del mismo lado', 'Sumar sería «además». ¿Las dos ideas van en la misma dirección o chocan?'),
      ], 'Los conectores y los signos dicen cómo se unen las ideas. Mira.'),
      14: q('«Entrené mucho ___ llegué de último.» ¿Qué conector va?', [
        no('así que', '«Así que» trae lo que resulta. ¿Llegar de último resulta de entrenar mucho?'),
        si('pero'),
        no('además', '«Además» suma ideas del mismo lado. ¿Entrenar y llegar de último van del mismo lado?'),
      ], 'Primero di qué hace la segunda idea. Mira.'),
      15: { pistas: ['Para cada renglón, dilo en voz baja: ¿la segunda idea choca, resulta o se suma?', 'El trancón vino primero y hace que llegues tarde. ¿Qué conector trae lo que resulta?'] },
      16: q('«La junta (elegida en marzo) pidió el parque.» Si quitas el paréntesis, ¿qué pasa?', [
        no('La oración queda incompleta', 'Léela sin lo de adentro: «La junta pidió el parque». ¿Le falta algo para entenderse?'),
        si('La oración sigue completa'),
        no('Cambia quién pidió el parque', 'Sin el paréntesis la junta sigue siendo la que pide. ¿Qué agregaba entonces lo de adentro?'),
      ], 'El paréntesis aclara. Mira qué hacen los demás signos.'),
      18: q('«Fue una derrota **dura**.» ¿Qué palabra la reemplaza sin cambiar el sentido?', [
        no('Rígida', 'Rígida sirve para una piedra o una tabla. ¿Una derrota es sólida?'),
        no('Lenta', 'Cabe en la oración, pero dice otra cosa: que tardó. ¿Eso quería decir «dura»?'),
        si('Dolorosa'),
      ], 'Un sinónimo de diccionario puede romper la oración. Mira.'),
      20: {
        antes: [{ elige: '«Doña Rosa, de Pasto, vende arepas desde 1990.» ¿Qué oficio tiene esa oración dentro de un texto?', opciones: [
          no('Da un consejo', 'Un consejo dice qué hacer, con «es mejor» o «debes». ¿Esta oración te recomienda algo?'),
          si('Presenta un caso concreto'),
          no('Dice para qué sirve algo', 'La utilidad suele venir con «sirve para». ¿Habla de para qué sirve una cosa?'),
        ], bien: 'Nombre, lugar y fecha delatan el caso. Mira los otros oficios.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un partido: unas jugadas muestran a un jugador (caso), otras explican la táctica (utilidad), el marcador cambia (resultado) y el técnico grita qué hacer (consejo).' }],
      },
      22: q('Apuesta: «Con el semáforo las filas serán más largas». ¿Qué oración la desmiente?', [
        no('«Los choferes se quejan del semáforo»', 'Una queja no mide nada. ¿Esa oración dice si la fila creció o bajó?'),
        si('La que dice que la fila es más corta ahora'),
        no('«Los peatones cruzan más tranquilos»', 'Los peatones son otro asunto. La apuesta habla de algo preciso: ¿de qué?'),
      ], 'Desmiente la que habla de lo mismo y dice lo contrario. Mira.'),
      24: q('Texto: «La junta compró libros que se prestan a veces». Opción: «la rectora compró libros». ¿Qué cambió la opción?', [
        no('Un número', '¿Hay algún número en esa opción que no coincida? Mira mejor quién hace la acción.'),
        si('Quién lo hizo'),
        no('La fuerza: agrandó lo dicho', 'Agrandar es cambiar «a veces» por «siempre». Aquí la acción es la misma: ¿qué otra cosa cambió?'),
      ], 'Hay tres trampas típicas. Míralas caer.'),
      25: { pistas: ['Pon cada opción junto a las dos oraciones y busca qué palabra no coincide.', 'Una dice «todas» cuando el texto habla de una; otra cambia el número de canchas; otra cambia a quien prometió.'] },
      26: q('«Le pusimos velas al pastel y lo partimos.» Alguien dice que «lo» son las velas. ¿Por qué falla?', [
        no('Porque las velas no se parten', 'El sentido ayuda, pero hay una razón antes: mira la forma de «lo» y de «velas».'),
        si('«Lo» es masculino singular y «velas» no'),
        no('Porque «lo» siempre apunta a lo primero que se nombró', 'No hay una regla de primero o último. Lo que manda es si concuerdan. ¿Concuerdan?'),
      ], 'Elegir lo más cercano es uno de tres errores. Mira los otros.'),
      28: q('Pregunta: ¿qué palabra puede reemplazar a «frenó» en «la lluvia frenó la obra»?', [
        no('Calmó', 'Calmar sirve para una persona brava. ¿Una obra se pone brava?'),
        no('Aceleró', 'Ponla en la oración: dice justo lo contrario. ¿Era eso?'),
        si('Detuvo'),
      ], 'El método del examen es el mismo. Mira.'),
    },
    final: { elige: 'Para cerrar: «Los vecinos pintaron las bancas del parque; sin embargo, al otro día las rayaron». ¿Qué es lo correcto?', opciones: [
      no('«Las» apunta al parque', '«Las» es femenino y plural. ¿«El parque» lo es?'),
      no('«Sin embargo» trae una consecuencia de pintarlas', 'Rayarlas no resulta de pintarlas: pasó lo que nadie quería. ¿Eso es resultado o choque?'),
      si('«Las» son las bancas y «sin embargo» opone'),
    ], bien: 'Palabra en su oración, hilo por género, número y sentido, y el conector que dice cómo se unen: ya lees de cerca.' },
    nota: 'Los ejemplos son oraciones sueltas para ver la idea. En un texto largo el referente puede estar varias oraciones atrás; la prueba es la misma.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-1.js
// Clase con tutor de icf-lc-literario-1 (texto literario: narrador y autor, personajes por sus actos, el cambio del cuento,
// el narrador que sabe poco). Antes de cada explicación, el estudiante predice qué muestra el cuento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-1'] = {
    saludo: 'Hoy vas a leer un cuento por dentro: quién lo cuenta, cómo son sus personajes y qué cambia de principio a fin. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ayer llovió en Medellín» y «La lluvia recorrió el barrio buscando a Rosa». ¿En qué se diferencian?', [
        no('En nada: las dos hablan de lluvia', 'El tema se parece, pero ¿la lluvia de verdad puede buscar a alguien?'),
        si('Una informa algo real y la otra inventa un mundo'),
        no('La segunda es una noticia más larga', 'Una noticia cuenta hechos que pasaron. ¿Pasó de verdad que la lluvia buscara a Rosa?'),
      ], 'Eso que inventa un mundo con palabras es la literatura.'),
      2: {
        antes: [{ elige: 'Un señor de 80 años escribe un cuento que empieza: «Tengo siete años y hoy perdí un diente». ¿Quién cuenta?', opciones: [
          no('El señor de 80 años', 'Él escribió el libro, sí. Pero ¿quién dice «tengo siete años»?'),
          si('Un niño inventado por el autor'),
          no('Nadie: es una descripción', '«Tengo» y «perdí» están en primera persona. Alguien habla de sí mismo.'),
        ], bien: 'Autor y narrador no son lo mismo. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como un actor que hace de villano: el actor puede ser amable, pero el villano no. El autor es el actor; el narrador es el papel que interpreta.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si quien cuenta dice «yo», «mi» o «me», está dentro de la historia. Si dice «él» o «ella», cuenta desde afuera.' }] },
      4: q('En el pueblo dicen que don Ramiro es tacaño. Pero cada noche deja pan en la puerta de un vecino sin que lo vean. ¿Cómo es él?', [
        no('Tacaño, porque lo dice el pueblo', 'Eso es lo que dicen otros. ¿Qué muestra lo que hace él cada noche?'),
        si('Generoso, y no busca que lo sepan'),
        no('No se puede saber', 'El texto no usa un adjetivo, pero sí cuenta acciones. Las acciones hablan.'),
      ], 'A un personaje se le conoce por sus actos.'),
      5: { pistas: ['¿Por qué alguien revisaría tres veces la misma cerradura?', 'Acostarse y volver a levantarse: ¿está tranquilo o algo no lo deja en paz?'] },
      6: q('Una niña le tiene miedo al perro del vecino. Un día lo oye llorar, enredado en una cerca, y lo suelta. ¿Dónde buscas el tema del cuento?', [
        no('Solo en la primera oración', 'El comienzo es solo una parte. ¿Qué cambia entre la niña del principio y la del final?'),
        si('En lo que cambia entre el comienzo y el final'),
        no('En el nombre del perro', 'Un nombre no dice de qué trata el cuento. Mira qué cambió en la niña.'),
      ], 'Un cuento vive de un cambio.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «nunca» o «siempre» suelen abrir la situación; «un día» la rompe; «ahora» o «desde entonces» la cierran.' }] },
      8: {
        antes: [{ elige: 'Narra un niño: «Mi papá viaja por gusto. Vuelve con las manos rotas y la ropa llena de cemento». ¿Por qué viaja el papá?', opciones: [
          no('Por gusto, como dice el niño', 'El niño cree eso, pero mira las pistas: manos rotas y cemento. ¿Suena a paseo?'),
          si('Para trabajar duro'),
          no('No se sabe nada', 'Sí hay pistas: el cemento y las manos. ¿Qué tipo de viaje deja eso?'),
        ], bien: 'El lector puede entender más que el narrador.' }],
        despues: [{ vamos: 8, otra: 'Como cuando un amigo te cuenta que «el profe lo tiene montado»: le crees a medias y miras los hechos. Las notas y las faltas pueden contar otra historia.' }],
      },
      9: { pistas: ['Junta lo que dice la hermana con lo que se oye.', 'Si dijo que no le gusta bailar, ¿por qué cruje el piso con música cada noche?'] },
      10: q('Te preguntan: «Del personaje se puede afirmar que…». ¿Dónde buscas la respuesta?', [
        no('En lo que dicen de él los vecinos', 'Las opiniones de otros pueden ser la trampa. ¿Qué es más confiable?'),
        si('En lo que el personaje hace'),
        no('En su oficio, aunque el texto no lo diga', 'Inventar un dato es salirse del texto. Quédate con lo que está.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['No abrirla y limpiarla cada día: junta las dos acciones.', '¿Alguien cuida cada día algo que no le importa?'] },
    },
    final: { elige: 'Para cerrar: narra una niña: «Mi abuelo dice que ya no extraña el campo. Cada mañana riega sus matas del balcón y les habla». ¿Qué se deduce?', opciones: [
      no('Que no extraña el campo', 'Eso dice él. ¿Qué muestra lo que hace cada mañana?'),
      si('Que sí extraña el campo, aunque diga otra cosa'),
      no('Que la niña es la autora del cuento', 'Ella cuenta, pero el autor puede ser otra persona. Además, la pregunta es por el abuelo.'),
    ], bien: 'Narrador, actos y cambio: ya lees un cuento por dentro.' },
    nota: 'Los cuentos de las figuras son cortos y escritos para la lección; en un cuento largo el cambio puede ser más sutil.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-2.js
// Clase con tutor de icf-lc-literario-2 (lenguaje figurado: literal y figurado, símil y metáfora, personificación,
// hipérbole, ironía, símbolo y contexto). Antes de cada explicación, el estudiante traduce una figura.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-2'] = {
    saludo: 'Hoy vas a traducir frases que no dicen lo que parecen: «me muero de hambre», «un corazón de oro». Las usas todos los días. Yo pregunto y tú las descifras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu amigo dice: «Ese examen fue un hueso». ¿Qué quiere decir?', [
        no('Que el examen tenía un dibujo de un hueso', 'Eso sería leerlo tal cual. ¿Alguna vez un examen ha sido de verdad un hueso?'),
        si('Que el examen fue difícil'),
        no('Que el examen estuvo fácil', 'Piensa en morder un hueso: ¿es algo que se hace sin esfuerzo?'),
      ], 'Hay dos maneras de leer una frase. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: si esto pasara tal cual, ¿sería posible? Si no, tradúcelo a lo que de verdad le pasa a la persona.' }] },
      2: q('«Sus manos eran como la corteza de un árbol» y «Sus manos eran corteza». ¿Qué tienen en común?', [
        no('Nada: una es real y la otra inventada', 'Las dos hablan de las mismas manos. ¿Qué se parece entre una mano y una corteza?'),
        si('Las dos dicen que las manos están ásperas y gastadas'),
        no('Las dos dicen que la persona es un árbol', 'Solo se habla de las manos, y no se vuelven árbol de verdad. ¿Qué rasgo comparten?'),
      ], 'Cambia una sola palabra entre las dos. Mira cuál.'),
      3: { pistas: ['Busca la frase que no usa «como».', 'De las otras, una compara con «como» y otra describe tal cual.'] },
      4: q('«La puerta se quejó al abrirla». ¿Qué pasó de verdad?', [
        no('La puerta habló', 'Una puerta no tiene voz. ¿Qué ruido hace una puerta vieja al abrirse?'),
        si('La puerta chirrió, como si se quejara'),
        no('Alguien se quejó de la puerta', 'La frase dice que la puerta hizo algo. Piensa qué sonido le dieron como si fuera de persona.'),
      ], 'Se puede dar vida a las cosas o exagerar. Mira.'),
      5: { pistas: ['Pregúntale a cada frase: ¿le da vida a algo, exagera o dice lo contrario?', 'Decir «¡qué silencio!» en medio del ruido es decir lo contrario.'] },
      6: {
        antes: [{ elige: 'En una casa siempre ponían un plato de más en la mesa. Nadie lo usaba. ¿Qué crees que representa?', opciones: [
          no('Que la familia tenía platos de sobra', 'Si fuera por sobrar, cualquier día lo quitarían. ¿Por qué nadie lo quita?'),
          si('Que esperan a alguien que falta'),
          no('Que les gusta la mesa bien puesta', 'Eso no explica por qué siempre es uno solo y nadie lo toca. ¿Para quién sería?'),
        ], bien: 'Un objeto puede cargar con algo más.' }],
        despues: [{ vamos: 6, otra: 'Piensa en la camiseta de un hermano que se fue a estudiar lejos: nadie la usa, nadie la bota. Cuando por fin la guardan, algo cambió en la familia.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Un símbolo cambia junto con el personaje. Mira cómo está la ventana al comienzo y al final, y cómo está ella.' }] },
      8: {
        antes: [{ elige: '«Cuando el hijo se fue, la casa quedó en invierno». ¿De qué habla «invierno»?', opciones: [
          no('Del clima: empezaron las lluvias', 'Fíjate qué pasó justo antes: el hijo se fue. ¿Tiene que ver con el clima?'),
          si('De la tristeza que dejó su partida'),
          no('De que la casa quedó fría porque se dañó algo', 'Nada en la oración habla de daños. ¿Qué cambió en la casa cuando él salió?'),
        ], bien: 'Una figura no tiene un sentido fijo. Mira tres usos de la misma palabra.' }],
        despues: [{ vamos: 8, otra: 'Es como la palabra «brutal»: si un amigo dice que el concierto estuvo brutal, es buenísimo; si es un noticiero hablando de un choque, es terrible. Decide lo que está pasando.' }],
      },
      9: { pistas: ['Pregúntate qué pasa entre dos personas después de pelear.', 'Un muro separa. ¿Hay ladrillos de verdad entre los hermanos?'] },
      10: q('«Desde que cerró la fábrica, el pueblo es un reloj parado». ¿Qué quiere decir?', [
        no('Que el reloj del pueblo se dañó', 'Esa lectura se queda en las palabras. ¿Qué pasó con la fábrica y qué hace un reloj parado?'),
        si('Que en el pueblo la vida se detuvo'),
        no('Que el pueblo llega tarde a todo', 'Usa la idea de tiempo, pero le cambia el sentido. ¿Un reloj parado atrasa o no se mueve?'),
        no('Que el pueblo desapareció', 'Un reloj parado sigue ahí, solo quieto. ¿El pueblo dejó de existir?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['¿El mundo se le cayó encima de verdad?', 'Piensa cómo se siente alguien que recibe una noticia muy dura.'] },
      12: { pistas: ['Un reloj no muere: ¿a quién se parece aquí?', 'Darle cuerda sería seguir adelante. ¿Por qué nadie quiere?'] },
    },
    final: { elige: 'Para cerrar: «Desde que llegó la nieta, la abuela es una planta recién regada». ¿Qué quiere decir?', opciones: [
      no('Que la abuela cuida plantas', 'Eso sería leerlo tal cual. ¿Qué le pasa a una planta seca cuando la riegan?'),
      si('Que la abuela revivió y está contenta'),
      no('Que la abuela está mojada', 'Nadie le echó agua a la abuela. Traduce lo que le pasa a la planta.'),
      no('Que la abuela está cansada', 'Una planta recién regada se levanta. ¿Eso suena a cansancio?'),
    ], bien: 'Traducir y mirar el contexto: ya lees las figuras.' },
    nota: 'Los nombres de las figuras (metáfora, hipérbole, ironía) ayudan a hablar de ellas, pero lo que se pregunta casi siempre es qué quieren decir.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-3.js
// Clase con tutor de icf-lc-literario-3 (poesía: verso, estrofa, voz poética, repetición, tema y tono, el tono que choca).
// Antes de cada explicación, el estudiante predice quién habla y con qué sentimiento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-3'] = {
    saludo: 'Hoy vas a leer poemas sin miedo: quién habla, qué se repite y con qué sentimiento. Un poema es corto, pero cada palabra pesa. Yo pregunto y tú escuchas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un poema dice: «Soy el árbol de la esquina, / me cuelgan cometas y nidos». ¿Quién habla?', [
        no('El poeta, que se llama Árbol', 'El poeta escribe, pero aquí le presta la voz a alguien. ¿Quién dice «soy»?'),
        si('Un árbol al que el poeta le dio voz'),
        no('Nadie: es una descripción', '«Soy» y «me cuelgan» están en primera persona. Alguien habla de sí mismo.'),
      ], 'Ese que habla tiene nombre. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Busca la palabra «soy» o «yo»: quien la dice es la voz poética, aunque sea un objeto.' }] },
      2: q('«Soy la silla del patio, / guardo el peso de los que se fueron». ¿Es la voz del poeta?', [
        no('Sí: el poeta siempre habla de sí', 'Fíjate en «soy la silla». ¿El poeta es una silla?'),
        si('No: es una silla que el poeta inventó para decir algo'),
        no('Sí, porque el poeta la firma', 'Firmar es escribir, no hablar dentro del poema. Pregunta quién dice «soy».'),
      ], 'La voz y el poeta no son la misma persona.'),
      4: {
        antes: [{ elige: '«Vuelvo a la casa, / vuelvo a la puerta, / vuelvo a tu nombre. / Y no estás». ¿Dónde crees que está el golpe del poema?', opciones: [
          no('En el primer verso', 'El primero abre la serie. ¿Pasa algo distinto ahí o se repite?'),
          no('En la palabra «puerta»', 'Una palabra suelta no basta. Mira cuál verso no sigue el «vuelvo».'),
          si('En el verso que rompe la repetición'),
        ], bien: 'Repetir hace que algo pese. Mira.' }],
        despues: [{ vamos: 4, otra: 'Como un tambor que golpea igual tres veces y a la cuarta se calla: ese silencio se oye más que los golpes. El verso que rompe el patrón es ese silencio.' }],
      },
      5: { pistas: ['Tres versos empiezan con la misma palabra. Cuéntalos.', 'Busca el verso que ya no empieza con «nadie».'] },
      6: q('«Cosía mi abuela botones, / cosía la tarde al mantel, / y una noche, sin hilo, / se nos descosió». ¿De qué habla en el fondo?', [
        no('De costura y botones', 'Eso está en la superficie. ¿Qué querrá decir que la abuela «se descosió» sin hilo?'),
        si('De perder a quien une a la familia'),
        no('De que la abuela se cansó de coser', 'Mira el último verso: no habla de la tela, habla de «nos». ¿Qué se rompió?'),
      ], 'Ahí se ven tema y tono.'),
      7: { antes: [{ solo: 'cero', di: 'El **tono** es el sentimiento con que habla la voz. Fíjate si cambia después de una palabra como «aun así».' }] },
      8: {
        antes: [{ elige: '«Qué bonita la fiesta, / todos bailan en la sala; / yo cuido tu silla vacía / por si vuelves a la casa». ¿Cuál es el tono?', opciones: [
          no('Alegre, porque hay fiesta', 'La fiesta es de los demás. ¿Qué hace la voz mientras todos bailan?'),
          si('Triste: la voz espera a alguien que no está'),
          no('Enojado con los que bailan', 'La voz no les reclama nada. Mira qué cuida y para qué.'),
        ], bien: 'Mira cómo choca lo de afuera con lo que siente la voz.' }],
        despues: [{ vamos: 8, otra: 'Es como estar en un cumpleaños con música a todo volumen mientras esperas un mensaje que no llega. La fiesta suena, pero tú no estás en ella.' }],
      },
      9: { pistas: ['Un regalo bonito no garantiza un tono alegre.', 'Mira la última palabra: ¿cómo mira la voz el mar?'] },
      10: q('«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana». ¿Qué expresa la voz?', [
        no('Que el poeta vive junto a una quebrada', 'Ojo: aquí no habla el poeta. ¿Quién dice «soy»?'),
        si('Que reprocha el daño, pero sigue dando'),
        no('Que está feliz con la basura', 'Nadie está feliz con llantas encima. ¿Qué cambia con el «aun así»?'),
        no('Que enseña a reciclar', 'El poema no da instrucciones. Escucha la queja y lo que hace después.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira con qué sueña cada noche.', 'Tiene luz, ruido y prisa. ¿Y qué no tiene?'] },
      12: { pistas: ['Compara por qué canta el mar.', 'La voz sí tiene memoria. ¿Qué hace en vez de cantar?'] },
    },
    final: { elige: 'Para cerrar: «Soy la cancha del barrio, / me llenaron de huecos, / y aun así cada tarde / me llueven goles». ¿Qué expresa la voz?', opciones: [
      no('El poeta cuenta que juega fútbol', 'Aquí habla otro. ¿Quién dice «soy»?'),
      no('Solo una queja por los huecos', 'La queja está, pero después llega un «aun así». ¿Qué agrega?'),
      si('Una cancha maltratada que igual sigue dando alegría'),
    ], bien: 'Quién habla, qué se repite y con qué tono: ya lees un poema.' },
    nota: 'En los poemas de la lección la voz casi siempre se presenta con «soy»; en otros poemas hay que deducirla de pistas más sutiles.',
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-1.js
// Clase con tutor de icf-ma-argumenta-1 (validar afirmaciones: razón, «si… entonces», basta o hace falta, pasos justificados
// y razones que suenan bien pero fallan). Las preguntas se responden antes de ver cada explicación.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-1'] = {
    saludo: 'Hoy vas a aprender a no creerle a una frase solo porque suena bien: a revisarla con una razón o con un caso. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Alguien dice: «todo número que termina en 4 es múltiplo de 4». ¿Cómo lo revisas?', [
        no('Le creo: suena razonable', 'Sonar bien no es una razón. ¿Qué número que termina en 4 podrías probar?'),
        si('Pruebo con un caso, como el 14'),
        no('Pregunto a cuántas personas les parece cierto', 'En matemáticas no se vota. ¿Qué puedes hacer tú con un número concreto?'),
      ], 'Mira cómo se revisa.'),
      1: q('Un precio de 100 baja el 20 % y después sube el 20 %. ¿En cuánto queda?', [
        no('En 100: bajó y subió lo mismo', 'El segundo 20 % no se saca de 100. ¿De cuánto se saca si el precio ya bajó?'),
        si('En 96'),
        no('En 104', 'Después de bajar, el precio es más pequeño. ¿El 20 % de algo más pequeño es más o es menos?'),
      ], 'Ese error suena muy lógico. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Darle la vuelta a una frase es otra frase. Busca un número par cualquiera y mira en qué termina.' }] },
      3: q('«Si un número es múltiplo de 6, es par.» ¿Vale también al revés: «si es par, es múltiplo de 6»?', [
        no('Sí, es la misma frase', 'Cambiar el orden cambia lo que se afirma. ¿El 8 es par? ¿Es múltiplo de 6?'),
        si('No: hay pares que no son de 6'),
        no('Sí, porque 6 es par', 'Que el 6 sea par no hace que todo par sea de 6. Busca un par pequeño que no esté en la tabla del 6.'),
      ], 'Mira los conjuntos.'),
      4: {
        antes: [{ solo: 'cero', di: 'Piensa en círculos: «llueve» está dentro de «piso mojado». Si estás fuera del grande, ¿puedes estar en el chico?' }],
        pistas: ['El piso seco está fuera del círculo grande.', 'Si estás fuera del grande, ¿puedes estar dentro del pequeño?'],
      },
      5: {
        antes: [{ elige: 'Para que un número sea múltiplo de 10, ¿ser par basta o solo hace falta?', opciones: [
          no('Basta: todo par es de 10', 'Prueba con el 6. ¿Es par? ¿Es múltiplo de 10?'),
          si('Solo hace falta'),
          no('Ni basta ni hace falta', 'Busca un múltiplo de 10 que sea impar. ¿Lo encuentras?'),
        ], bien: 'Mira la diferencia.' }],
        despues: [{ vamos: 5, otra: 'Tener cédula hace falta para votar, pero no basta: además hay que estar inscrito. Hacer falta es una puerta; bastar es entrar.' }],
      },
      6: { pistas: ['Un equilátero tiene sus tres lados iguales.', 'Deja dos lados iguales y haz el tercero distinto.'] },
      7: q('Para hallar el 12 % de 500, alguien saca el 10 % y el 2 % y los suma. ¿Vale ese camino?', [
        no('No, solo vale multiplicar por 0.12', 'Pregúntate si 10 % más 2 % es 12 %. Si cada paso es cierto, ¿por qué no valdría?'),
        si('Sí, si cada paso es cierto'),
        no('No, porque los porcentajes no se suman', 'Porcentajes de la misma cantidad sí se suman: la mitad más la mitad es el todo.'),
      ], 'Mira los pasos.'),
      8: { pistas: ['Cada casilla es el 5 %.', '¿Cuántas veces cabe 5 % en 15 %?'] },
      9: {
        antes: [{ elige: 'Camila: «subió el 20 % y luego bajó el 20 %, así que quedó igual». ¿Qué harías antes de creerle?', opciones: [
          no('Nada: más veinte y menos veinte se anulan', 'Eso pasa si se suman y restan cantidades fijas. ¿Aquí los 20 % salen de la misma base?'),
          si('Probar con un precio, como 100'),
          no('Pedirle otra razón que suene mejor', 'Otra frase bonita tampoco prueba nada. ¿Qué cuenta harías tú?'),
        ], bien: 'Mira qué pasa con 100.' }],
        despues: [{ vamos: 9, otra: 'Si un caminante avanza el 20 % del camino que le falta y luego retrocede el 20 % de lo que lleva, no vuelve al punto de partida: las bases son distintas.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'El área de un cuadrado es lado por lado. Si los dos lados crecen, el área crece por los dos lados.' }],
        pistas: ['Calcula el área con lado 3 y con lado 6.', 'Compara las dos áreas: ¿una es el doble de la otra?'],
      },
      11: q('3 camisetas de 20 mil por 50 mil: «ahorras más del 15 %». ¿Sobre qué base se saca el ahorro?', [
        no('Sobre 50 mil, lo que pagas', 'El ahorro se compara con lo que habrías pagado sin oferta. ¿Cuánto era eso?'),
        si('Sobre 60 mil, el precio sin oferta'),
        no('Sobre 20 mil, una camiseta', 'Ahorraste en las tres, no en una. ¿Cuánto costaban las tres juntas?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Saca 2 entre 5 como decimal.', 'Compara ese decimal con 0.5.'] },
      13: { pistas: ['La frase va de «ser de 9» a «ser de 3».', '¿Luis la usó en esa misma dirección?'] },
      14: q('«Todos los primos son impares.» Tres, cinco, siete y once la cumplen. ¿Qué la tumba?', [
        no('Nada: ya hay muchos casos a favor', 'Mil casos a favor no cierran el asunto. ¿Hay algún primo que no sea impar?'),
        si('Un solo primo que sea par'),
        no('Muchos primos pares', 'Para tumbar un «todos» no hace falta una lista. ¿Cuántos casos en contra bastan?'),
      ], 'Ese caso tiene nombre. Mira.'),
    },
    final: { elige: 'Para cerrar: un aviso dice «si compras 2, el segundo va a mitad de precio: ahorras el 50 %». ¿Es cierto?', opciones: [
      no('Sí: la mitad es el 50 %', 'La mitad es solo del segundo. ¿Sobre qué total se saca el ahorro?'),
      si('No: ahorras el 25 % del total'),
      no('No: no ahorras nada', 'Pagas menos que dos precios completos. ¿Cuánto menos?'),
    ], bien: 'Tu propia cuenta, la base correcta y una razón que lo demuestre: así se valida.' },
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-2.js
// Clase con tutor de icf-ma-argumenta-2 (contraejemplos: todos, algunos y ninguno; uno basta; cumplir la condición y fallar
// la conclusión; siempre o a veces; negativos, ceros y decimales). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-2'] = {
    saludo: 'Hoy vas a ser abogado de los números: para tumbar una frase con «todos» basta un solo caso. Yo pregunto y tú buscas el que la tumba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En un salón de ocho, siete usan gafas y uno no. ¿«Todos usan gafas» es verdad?', [
        no('Sí, casi todos usan', 'Casi todos no es todos. ¿Qué pasa con esa persona sin gafas?'),
        si('No: basta uno sin gafas'),
        no('Depende de cuántos haya en total', 'Aquí ya sabes cuántos hay. ¿Todos cumplen o alguien falla?'),
      ], 'Mira las tres palabras.'),
      1: q('Del 1 al 24, casi todos los primos son impares. ¿Qué basta para que «todos los primos son impares» sea falsa?', [
        no('Que la mayoría sean pares', 'No hace falta tanto. ¿Cuántos casos en contra bastan para tumbar un «todos»?'),
        si('Un solo primo par'),
        no('Que haya un impar que no sea primo', 'Eso habla de los impares, no de los primos. La frase dice algo sobre los primos.'),
      ], 'Mira la criba.'),
      2: { antes: [{ solo: 'cero', di: 'Repasa los meses: la mayoría tiene 30 o 31 días. Busca el que se queda corto.' }] },
      3: q('«Todos los impares son primos.» El 3 y el 5 la cumplen. ¿Qué número la tumba?', [
        no('El 4', 'El 4 no es impar: la frase no habla de él. Busca un impar que no sea primo.'),
        si('El 9'),
        no('El 7', 'El 7 es impar y también primo: la cumple. Busca uno que se pueda partir en factores.'),
      ], 'Con uno basta. Mira.'),
      4: { pistas: ['Tiene que estar en la tabla del 3.', 'Y además tiene que ser par.'] },
      5: {
        antes: [{ elige: '«Si un número es mayor que 2, su cuadrado es mayor que 5.» ¿Cuál de estos sirve como contraejemplo?', opciones: [
          no('El 1', 'El 1 no es mayor que 2. Si no cumple la condición, la frase no habla de él.'),
          no('El 3', '3 al cuadrado es 9, que sí es mayor que 5. ¿Cumple o falla la conclusión?'),
          si('El 2.1'),
        ], bien: 'Cumple lo primero y falla lo segundo. Mira.' }],
        despues: [{ vamos: 5, otra: 'Un contraejemplo es como un cliente que cumple todos los requisitos de una promoción y aun así no recibe el regalo: ahí falla la promesa.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Sumar no siempre hace crecer. Piensa qué pasa si al 3 le sumas algo que no es positivo.' }],
        pistas: ['Prueba con números cerca del cero.', '¿Y si el segundo número es negativo?'],
      },
      7: {
        antes: [{ elige: '$6n + 5$ da primo con n de 0 a 4. ¿Qué n podría dar un número que no sea primo?', opciones: [
          no('Ninguno: si dio cinco veces, da siempre', 'Cinco casos a favor no prueban un «todos». Busca un n que comparta factor con el 5.'),
          si('n = 5'),
          no('n = 6', 'Con 6, los sumandos son 36 y 5: no comparten factor. Busca un n que se parezca al número que se suma.'),
        ], bien: 'Mira el factor común.' }],
        despues: [{ vamos: 7, otra: 'Si cada fila de sillas tiene 5 y agregas otra fila de 5, siempre puedes armar un rectángulo de ancho 5: el total no puede ser primo.' }],
      },
      8: { pistas: ['Busca un n que comparta factor con el 3.', 'Prueba con n igual al número que se suma.'] },
      9: q('Pruebas con 2 + 4 y con 6 + 8, y las dos sumas dan par. ¿Ya puedes decir que la suma de dos pares es siempre par?', [
        no('Sí, ya probé dos casos', 'Dos casos no son todos los pares. ¿Qué podrías escribir que valga para cualquiera?'),
        si('No: hace falta una razón general'),
        no('No: hay que probar con cien casos', 'Cien casos tampoco son todos. ¿Hay forma de hablar de todos los pares a la vez?'),
      ], 'Las letras valen por todos. Mira.'),
      10: { pistas: ['Prueba con un n impar y con uno par.', 'Si n es par, ¿n² es par o impar? ¿Y al sumarle 1?'] },
      11: {
        antes: [{ elige: '«Si a es mayor que b, a² es mayor que b².» Con positivos funciona. ¿Dónde buscarías un contraejemplo?', opciones: [
          no('En números muy grandes', 'Con positivos grandes la frase sigue cumpliéndose. ¿Qué otra clase de números no has probado?'),
          si('En los negativos'),
          no('No hay: es una regla de álgebra', 'No es una regla general. Prueba con 1 y con un número por debajo de cero.'),
        ], bien: 'Mira con uno y menos tres.' }],
        despues: [{ vamos: 11, otra: 'Al cuadrado le importa la distancia al cero, no el lado. Quien debe 3 está más abajo que quien tiene 1, pero más lejos del cero.' }],
      },
      12: { pistas: ['Con positivos, la mitad queda a la izquierda.', 'Prueba con el cero y con un negativo.'] },
      13: q('«La suma de dos primos siempre es par.» ¿Qué debe tener la pareja que la tumba?', [
        no('Que sume impar, sean primos o no', 'Si no son primos, la frase no habla de ellos. ¿Qué tienen que cumplir primero?'),
        no('Que sean primos y sumen par', 'Esa pareja apoya la frase. Para tumbarla, ¿qué tiene que fallar?'),
        si('Que sean primos y sumen impar'),
      ], 'Mira cómo se descartan las opciones.'),
      14: { pistas: ['Busca números que terminen en 4.', 'Divídelos entre 4: ¿alguno no da exacto?'] },
      15: { pistas: ['¿Cada cuántos minutos coinciden un 4 y un 6?', 'Busca el primer número que esté en las dos tablas.'] },
      16: q('Solo sabes que $x + y = 8$, con enteros desde 0. ¿Cuántas parejas cumplen?', [
        no('Una sola', 'Prueba: 0 y 8, 1 y 7, 2 y 6… ¿se acaba en una?'),
        si('Nueve parejas'),
        no('Infinitas', 'Con enteros desde 0 no puedes pasarte de 8. Cuenta desde x = 0 hasta x = 8.'),
      ], 'Ahí hace falta otro dato.'),
    },
    final: { elige: 'Para cerrar: «todo número multiplicado por sí mismo da más que él». ¿Cuál la tumba?', opciones: [
      no('El 3', '3 por 3 da 9, que es más que 3. La cumple.'),
      si('El 0.5'),
      no('El −3', 'Un negativo por sí mismo da positivo, más grande que él. La cumple.'),
    ], bien: 'Cumple la condición, falla la conclusión: ya cazas contraejemplos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-3.js
// Clase con tutor de icf-ma-argumenta-3 (suficiencia de datos: una sola respuesta, lo que sobra, datos solos o juntos y el
// dato escondido). Antes de cada explicación, el estudiante decide si la información alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-3'] = {
    saludo: 'Hoy no vas a resolver todo: vas a decidir si con los datos alcanza. Es como saber qué falta en la lista del mercado. Yo pregunto y tú juzgas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Compraste 4 cuadernos iguales. ¿Puedes saber cuánto pagaste?', [
        no('Sí: 4 cuadernos', 'Cuatro cuadernos de qué precio. ¿Pagarías lo mismo si cada uno costara mil o diez mil?'),
        si('No: falta el precio de cada uno'),
        no('Sí: siempre son 12 mil', 'Los cuadernos no tienen un precio fijo. ¿Qué dato te dice cuánto vale uno?'),
      ], 'Mira cuándo alcanza.'),
      1: q('Solo sabes que el promedio de tres compras es 12 mil. ¿Puedes saber cuánto se gastó en total?', [
        no('No: faltan las tres compras', 'El promedio reparte el total en partes iguales. ¿Puedes deshacer ese reparto?'),
        si('Sí: 36 mil'),
        no('Sí: 12 mil', 'Ese es lo de una compra en promedio. ¿Cuántas compras hubo?'),
      ], 'El dato estaba escondido. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'El volumen de una caja es largo por ancho por alto. Si sabes tres de esos cuatro números, el otro sale.' }] },
      3: {
        antes: [{ elige: 'Un rectángulo tiene perímetro 20. ¿Alcanza para saber su área?', opciones: [
          no('Sí: el área es 20', 'El perímetro es el borde y el área lo de adentro: son cosas distintas. Prueba con dos rectángulos de borde 20.'),
          si('No: hay varios rectángulos posibles'),
          no('Sí: el área es 25', 'Eso sería si fuera un cuadrado. ¿Te dijeron que es cuadrado?'),
        ], bien: 'Mira dos casos.' }],
        despues: [{ vamos: 3, otra: 'Con el mismo cordón de 20 m puedes cercar un corral cuadrado o uno largo y angosto. El cordón es igual; lo que cabe adentro, no.' }],
      },
      4: { pistas: ['Cada dato solo permite muchos precios.', 'Busca el punto que está en las dos rectas.'] },
      5: q('Se pregunta cuántos litros le caben a un tanque. Dan sus medidas, su color y su precio. ¿Qué datos sobran?', [
        no('Las medidas', 'Sin medidas, ¿cómo sabrías cuánto cabe? Cambia el largo y mira si cambia la respuesta.'),
        si('El color y el precio'),
        no('Ninguno: todo dato sirve', 'Si el tanque fuera azul en vez de rojo, ¿le cabría distinto?'),
      ], 'Mira cómo se prueba.'),
      6: { pistas: ['Si el promedio de tres es 15, ¿cuánto suman los tres?', 'Quita lo que ya suman los otros dos.'] },
      7: q('Tienes dos datos sobre un número. ¿Cómo sabes si alcanzan?', [
        no('Los uso juntos desde el principio', 'Si los juntas de una vez, no sabrás si uno solo ya bastaba.'),
        si('Pruebo cada uno solo y después los dos'),
        no('Me quedo con el que parezca más útil', 'Parecer útil no es probar. ¿Qué respuestas deja cada dato por su cuenta?'),
      ], 'En ese orden. Mira.'),
      8: {
        antes: [{ solo: 'cero', di: 'Para mostrar que un dato no decide, basta encontrar dos casos que lo cumplan con respuestas distintas.' }],
        pistas: ['Pon y en un número fijo, como 5.', 'Busca un x par que quede por encima de y.'],
      },
      9: {
        antes: [{ elige: 'Ana tiene tres notas (3, 4 y 3) y su promedio de cuatro notas es 3.5. ¿Se puede saber la cuarta?', opciones: [
          no('No: falta la cuarta nota', 'El promedio por la cantidad de notas da el total. ¿Puedes sacar ese total?'),
          si('Sí: sale del promedio'),
          no('Sí: es 3.5, como el promedio', 'Una nota puede ser distinta del promedio. ¿Cuánto deben sumar las cuatro?'),
        ], bien: 'Mira cómo sale.' }],
        despues: [{ vamos: 9, otra: 'Si cuatro amigos pagan una cuenta a partes iguales y cada uno puso 3.5, la cuenta fue 14. Lo que falta sale restando lo que ya pusieron.' }],
      },
      10: { pistas: ['¿Cuánto tiempo pasó entre 8:20 y 10:50?', 'Distancia es velocidad por tiempo.'] },
      11: q('El 30 % de todo el colegio usa bus. ¿Sirve para saber cuántos de once lo usan?', [
        no('Sí: el 30 % de 120', 'Eso supone que en once el porcentaje es igual al del colegio. ¿Te lo dijeron?'),
        si('No: once puede tener otro porcentaje'),
        no('Sí, con el total del colegio', 'Con el total sabrías cuántos usan bus en todo el colegio, pero no cuántos de esos están en once.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Recuerda la fórmula del área de un triángulo.', 'Ya tienes la base: ¿qué otra medida usa la fórmula?'] },
      13: { pistas: ['Lo que no pongan los dos primeros lo pone el tercero.', '¿Cuánto es lo más que pueden poner los dos primeros juntos?'] },
    },
    final: { elige: 'Para cerrar: se quiere la edad de Marta. Dato 1: tiene 5 años más que su hermano. Dato 2: su hermano tiene 9. ¿Qué alcanza?', opciones: [
      no('El dato 1 solo', 'Con el dato 1, Marta puede tener cualquier edad mayor que 5. ¿Cuántas respuestas deja?'),
      no('El dato 2 solo', 'Saber la edad del hermano no dice nada de Marta sin la relación entre ellos.'),
      si('Los dos datos juntos'),
    ], bien: 'Una sola respuesta: la información alcanza. Ya juzgas datos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-azar-1.js
// Clase con tutor de icf-ma-azar-1 (contar casos: principio de multiplicación, de suma, casillas con reglas, repetidos y «al menos uno»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-1'] = {
    saludo: 'Hoy vas a contar de cuántas maneras puede pasar algo sin escribirlas todas: cuándo se multiplica, cuándo se suma y cuándo hay que restar. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Puedes escoger una fruta entre 3. ¿De cuántas maneras puede pasar?', [
        no('1, porque escoges una sola', 'Escoges una, sí, pero ¿cuántas frutas distintas podrías haber escogido?'),
        si('3'),
        no('6', 'Para 6 tendrías que escoger dos cosas. Aquí es una sola fruta.'),
      ], 'Cada manera es un caso. Y hay signos para contarlos.'),
      1: q('Hay 3 sabores y 4 toppings, y cada copa lleva uno de cada uno. ¿Cuántas copas distintas hay?', [
        no('7', 'Sumar sería pedir una sola cosa suelta. Aquí cada copa lleva sabor y además topping.'),
        si('12'),
        no('4', 'Cada sabor puede ir con cada topping. ¿Cuántas veces sale cada sabor en la vitrina?'),
      ], 'Mira cómo crece la vitrina.'),
      3: q('3 camisas y 2 gorras. Si pones las camisas en filas y las gorras en columnas, ¿qué es cada casilla?', [
        no('Una camisa', 'Una camisa es toda una fila. Cada casilla cruza una fila con una columna.'),
        si('Una pinta: una camisa con una gorra'),
        no('Una gorra', 'Una gorra es toda una columna. ¿Qué junta la casilla?'),
      ], 'Contar parejas es contar casillas.'),
      5: q('2 camisas y 3 pantalones. ¿Cuántas pintas distintas hay?', [
        no('5', 'Sumar sería ponerte o una camisa o un pantalón. Te pones los dos a la vez.'),
        si('6'),
        no('3', 'Con cada camisa salen 3 pintas. ¿Y con la otra camisa?'),
      ], 'Cada rama se abre en tres.'),
      6: { antes: [{ solo: 'cero', di: 'Cada sopa va con cada jugo. Busca cuántos jugos hacen que 3 sopas den 15 parejas.' }] },
      7: {
        antes: [{ elige: '4 sabores, 2 tamaños y algunas salsas dan 40 helados. ¿Cuántas salsas hay?', opciones: [
          no('34', 'Restar no deshace un «por». Los helados salen de multiplicar las tres decisiones.'),
          no('10', 'Dividiste solo entre los sabores. ¿Y los tamaños?'),
          si('5'),
        ], bien: 'Mira cómo se halla la decisión que falta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en cajas: cada salsa es una caja con las 8 parejas de sabor y tamaño. Si en total hay 40 helados, cuentas cuántas cajas de 8 caben.' }],
      },
      8: { pistas: ['Multiplica colores por sillas.', 'Divide 45 entre ese resultado.'] },
      9: q('4 buses y 6 trenes. Si vas en bus o en tren, ¿cuántas formas de ir hay?', [
        no('24', 'Multiplicar sería ir en bus y además volver en tren. Aquí escoges uno solo para ir.'),
        si('10'),
        no('6', 'Esos son solo los trenes. Los buses también te llevan.'),
      ], 'Una sola cosa suma; dos decisiones multiplican.'),
      11: q('Pides un solo producto: un buñuelo o un café. Hay 4 buñuelos y 3 cafés. ¿Cuántas opciones?', [
        no('12', 'Doce sería si te llevaras un buñuelo y además un café. ¿Con cuántas cosas te quedas?'),
        si('7'),
        no('4', 'Esos son solo los buñuelos. También podrías pedir un café.'),
      ], 'La clave no está en los números.'),
      12: { pistas: ['Pregúntate con cuántas cosas te quedas al final en cada situación.', 'Si al final tienes dos cosas o haces dos planes, se multiplica.'] },
      13: {
        antes: [{ elige: 'De la casa al parque hay 3 calles y del parque al estadio 5. ¿Cuántos caminos pasan por el parque?', opciones: [
          no('8', 'Sumar sería escoger una sola calle de todas. Pero haces los dos tramos.'),
          si('15'),
          no('5', 'Esos son los del segundo tramo. Cada una de las 3 primeras calles se combina con ellos.'),
        ], bien: 'Y si hay caminos directos, se suman aparte.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un viaje con escala: cada vuelo de ida a la escala se junta con cada vuelo de la escala al destino. Los vuelos directos son otra lista aparte.' }],
      },
      14: { pistas: ['Los 2 directos se suman aparte: quítalos de 14.', 'Lo que queda debe ser 4 por las calles del segundo tramo.'] },
      15: q('Dos letras distintas entre R, S, T, U y V. Si en la primera casilla ya pusiste R, ¿cuántas opciones quedan en la segunda?', [
        no('5', '«Distintas» prohíbe repetir. ¿Puedes volver a usar la R?'),
        si('4'),
        no('3', 'Solo usaste una letra. Quita una, no dos.'),
      ], 'Mira toda la clave.'),
      16: { antes: [{ solo: 'cero', di: 'Prueba un número de letras, por ejemplo 6: la primera casilla tiene 6, la segunda una menos y el número tiene 4.' }], pistas: ['Divide 120 entre los 4 números.', 'Busca dos números seguidos que multiplicados den lo que quedó.'] },
      17: {
        antes: [{ elige: 'Cada luz está prendida o apagada. Con 3 luces, ¿de cuántas maneras puede quedar el grupo?', opciones: [
          no('6', 'Eso es 2 más 2 más 2, o 2 por 3. Pero cada luz nueva combina con todo lo de antes.'),
          si('8'),
          no('3', 'Tres son las luces, no las maneras. Con una sola luz ya hay 2 maneras.'),
        ], bien: 'Cada luz nueva duplica.' }],
        despues: [{ vamos: 17, otra: 'Es como un chisme: cada persona que lo sabe se lo cuenta a otra y los que saben se duplican. Con cada luz pasa lo mismo con las maneras.' }],
      },
      18: { pistas: ['Pon una luz más: ¿las maneras suben en 2 o se duplican?', 'Multiplica doses hasta llegar a 128 y cuenta cuántos usaste.'] },
      19: q('Un candado de 3 ruedas del 1 al 8, y la última solo acepta pares. ¿Qué cambia?', [
        no('Todas las ruedas pierden opciones', 'La regla es solo para la última. ¿Las otras dos ruedas saben de esa regla?'),
        si('Solo la última rueda pierde opciones'),
        no('Nada, la regla no importa', 'Si la última solo acepta pares, no puede tener los 8 números. Algo sí cambia.'),
      ], 'Primero la casilla con regla, después se multiplica.'),
      20: { pistas: ['Si llegan hasta n, la primera rueda tiene n opciones.', 'La segunda solo tiene los impares: prueba números hasta que dé 45.'] },
      21: {
        antes: [{ elige: '16 van a nadar, 12 a correr y 4 hacen las dos cosas. ¿Cuántas personas hacen alguna?', opciones: [
          no('28', 'Sumar cuenta a los 4 del centro dos veces: una en cada grupo.'),
          si('24'),
          no('32', 'Sumar los 4 otra vez los cuenta tres veces. Ellos ya estaban en los dos grupos.'),
        ], bien: 'Lo que está en los dos se cuenta una vez.' }],
        despues: [{ vamos: 21, otra: 'Si 16 compañeros te siguen en una red y 12 en otra, y 4 te siguen en las dos, esas 4 personas no son 8: son las mismas 4.' }],
      },
      22: { pistas: ['Suma los que cantan y los que bailan.', 'Lo que sobra sobre 14 es el cruce, contado dos veces.'] },
      23: q('Dos preguntas de sí o no. ¿Qué es lo contrario de «al menos un sí»?', [
        no('Exactamente un sí', 'Con un sí ya se cumple «al menos uno». Lo contrario no puede tener ninguno.'),
        si('Ningún sí'),
        no('Dos síes', 'Dos síes también cumplen «al menos uno». Busca lo que no lo cumple.'),
      ], 'Juntos completan todos los casos.'),
      24: { pistas: ['Escribe las 8 formas: SSS, SSN…', 'Solo una forma no tiene ninguna S.'] },
      25: {
        antes: [{ elige: 'Claves de 3 dígitos del 0 al 9. Para contar las que tienen al menos un 7, ¿qué es más fácil?', opciones: [
          no('Contar las de un 7, dos 7 y tres 7', 'Se puede, pero hay muchos puestos posibles y es fácil enredarse. ¿Hay un camino más corto?'),
          si('Contar todas y quitar las que no tienen ningún 7'),
          no('Multiplicar 1 por 10 por 10', 'Así fijas el 7 en el primer puesto y olvidas las claves con el 7 en otro lugar.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 25, otra: 'Es como contar cuántos de tu curso tienen al menos un hermano: es más fácil contar a los hijos únicos y restarlos de todo el curso.' }],
      },
      26: { pistas: ['Con n letras hay n por n placas, y sin ninguna A hay una letra menos en cada puesto.', 'Prueba números hasta que la resta dé 11.'] },
      27: q('Con las cifras 1, 2, 3 y 4, ¿cuántos números de dos cifras distintas hay?', [
        no('16', 'Así contaste el 11, el 22, el 33 y el 44. Las cifras deben ser distintas.'),
        si('12'),
        no('8', 'Sumar 4 y 4 no arma parejas. Cada cifra de adelante va con varias de atrás.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { antes: [{ solo: 'cero', di: 'Dibuja dos círculos que se cruzan. Pon primero los 9 del cruce y después reparte el resto de cada grupo.' }] },
      29: q('3 sopas, 5 platos y 2 postres. Un almuerzo lleva uno de cada uno. ¿Cuántos almuerzos hay?', [
        no('10', 'Sumar contaría escoger una sola cosa del menú. El almuerzo lleva tres.'),
        no('15', 'Te faltó el postre: cada sopa con plato puede ir con cualquiera de los 2 postres.'),
        si('30'),
      ], 'Mira cómo cae cada opción.'),
      30: { pistas: ['¿Ana camina y además toma el bus, o escoge uno de los dos?', 'Si es una sola elección, los caminos se juntan.'] },
      32: q('Con 7 letras distintas llenas dos puestos sin repetir. ¿Cuántas opciones tiene el segundo?', [
        no('7', 'La letra del primer puesto ya se usó. ¿Puede repetirse?'),
        si('6'),
        no('5', 'Solo llenaste un puesto antes. Se gasta una opción, no dos.'),
      ], 'Esa idea es la puerta a lo que sigue.'),
    },
    final: { elige: 'Para cerrar: un menú tiene 4 jugos y 3 postres. Pides un jugo y un postre, pero uno de los postres no se vende con el jugo de mora. ¿Cuántos pedidos hay?', opciones: [
      no('12', 'Ese es el total sin la regla. Una pareja está prohibida.'),
      no('7', 'Sumar sería pedir una sola cosa. Aquí pides dos.'),
      si('11'),
    ], bien: 'Multiplicar elecciones, sumar caminos aparte y restar lo que no sirve: ya cuentas sin escribir la lista.' },
    nota: 'Todas las cuentas suponen que cada opción es distinta y se puede escoger. En problemas con reglas raras, a veces toca hacer la lista.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-2.js
// Clase con tutor de icf-ma-azar-2 (permutaciones y combinaciones: llenar puestos, factorial, si importa el orden y grupos sin orden).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-2'] = {
    saludo: 'Hoy vas a contar podios, filas y grupos. La pregunta que lo decide todo es una sola: si cambio a dos de lugar, ¿sale otra cosa? Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Entre 5 voluntarios, uno barre y otro trapea, y nadie hace los dos. ¿Cuántos pueden trapear después de escoger quién barre?', [
        no('5', 'Quien barre ya tiene oficio. ¿Puede hacer los dos a la vez?'),
        si('4'),
        no('1', 'Solo se ocupó una persona. Las demás siguen libres.'),
      ], 'Cada puesto gasta una opción.'),
      1: q('Seis finalistas y tres premios distintos. ¿Cuántos pueden ganar la plata después del oro?', [
        no('6', 'Quien ganó el oro no puede ganar también la plata.'),
        si('5'),
        no('3', 'Tres son los premios, no las personas que quedan.'),
      ], 'Mira cómo se llena el podio.'),
      3: q('Tres libros en un estante. ¿De cuántas maneras se pueden ordenar?', [
        no('3', 'Con 3 maneras cada libro solo podría ir en un orden. Prueba: el primero puede ser cualquiera de los tres, ¿y el segundo?'),
        si('6'),
        no('9', 'Eso es 3 por 3, como si un libro pudiera ir en dos puestos. ¿Cuántos quedan para el segundo?'),
      ], 'Esa cadena tiene nombre.'),
      4: { antes: [{ solo: 'cero', di: 'Multiplica bajando: 1, luego por 2, por 3, por 4… y para cuando llegues a 720. Ahí cuentas cuántos números usaste.' }] },
      5: q('7 cuadernos en 7 puestos. ¿Cuántas opciones tiene el último puesto?', [
        no('7', 'A esa altura ya acomodaste 6 cuadernos. ¿Cuántos te quedan en la mano?'),
        no('0', 'Si quedaran cero, el último puesto quedaría vacío. Hay tantos cuadernos como puestos.'),
        si('1'),
      ], 'Se multiplica hasta llegar a 1.'),
      7: q('Mango y mora en un vaso, o mora y mango. ¿Es otro jugo?', [
        no('Sí: el orden cambió', 'Cambió cómo lo nombras, pero ¿el vaso sabe distinto?'),
        si('No: es el mismo vaso'),
        no('Depende de cuál se echó primero', 'Al revolver da igual cuál cayó primero. ¿Cambia lo que tomas?'),
      ], 'A veces el orden importa y a veces no.'),
      8: { pistas: ['Cambia dos de lugar en cada caso.', 'Si el resultado queda igual, el orden no importa.'] },
      9: {
        antes: [{ elige: 'Ana preside y Luis es vocero. Si los cambias, ¿qué pasa?', opciones: [
          no('Nada: son las mismas personas', 'Son las mismas personas, pero ¿hacen lo mismo? Ahora Luis preside.'),
          si('Es otro resultado'),
          no('Se anula la elección', 'No se anula: solo queda otra asignación. ¿Es la misma o distinta?'),
        ], bien: 'Esa es la prueba del cambio.' }],
        despues: [{ vamos: 9, otra: 'Piensa en las placas de un carro: ABC y CBA son placas distintas. Pero si invitas a Ana y a Luis a una fiesta, la lista es la misma escrita al revés.' }],
      },
      10: { pistas: ['Cambia dos de lugar en cada situación.', 'Si alguien notaría la diferencia, el orden importa.'] },
      11: q('Siete corredoras y tres medallas. ¿Cuántos podios distintos hay?', [
        no('21', 'Eso sería 7 por 3. Pero cada medalla no tiene 7 opciones: cada una gasta a una corredora.'),
        si('210'),
        no('18', 'Sumar 7, 6 y 5 no combina las decisiones. Son decisiones seguidas.'),
      ], 'Con orden, cada puesto gasta una opción.'),
      12: { pistas: ['Multiplica bajando desde 8.', 'Para cuando el producto llegue a 336 y cuenta los factores.'] },
      13: {
        antes: [{ elige: 'Nueve poemas, tres premios distintos. ¿Hasta qué número se multiplica bajando?', opciones: [
          no('Hasta 1', 'Bajar hasta 1 llenaría nueve puestos. ¿Cuántos premios hay?'),
          si('Hasta 7: tres números'),
          no('Hasta 3', 'El 3 es la cantidad de premios, no el último factor. Cuenta tres números desde 9.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 13, otra: 'Es como repartir tres sillas de un bus entre nueve pasajeros: cuando se llenan las tres sillas se acaba la cuenta, aunque haya más gente de pie.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Hay 4 premios: cuenta cuatro números bajando desde 6. Si el renglón sigue después del cuarto, ahí hay algo de más.' }], pistas: ['¿Cuántos puestos hay que llenar?', 'Compara cuántos factores usó la cuenta con la cantidad de premios.'] },
      15: q('Monitor y secretario se pueden elegir de 132 maneras. ¿Cuántas personas son?', [
        no('66', 'Dividir entre 2 serviría si no hubiera cargos. Aquí son dos cargos distintos.'),
        no('11', 'Con 11 personas: 11 por 10. ¿Da 132?'),
        si('12'),
      ], 'Se prueba con números seguidos.'),
      16: { pistas: ['Busca dos números seguidos que multiplicados den 182.', 'Prueba con números cerca de 13 y 14.'] },
      17: q('Sol, Luz y Mar forman un grupo. ¿De cuántas maneras se puede nombrar ese mismo grupo?', [
        no('3', 'Hay tres formas de escoger quién va primero, pero después aún se ordenan los otros dos.'),
        si('6'),
        no('1', 'El grupo es uno, sí. Pero la pregunta es de cuántas formas se puede nombrar en orden.'),
      ], 'Eso es lo que se repite al contar con orden.'),
      18: { pistas: ['La primera baja de uno en uno: 5 por 4 por 3…', 'Las otras dos son divisiones: reparte en montones iguales.'] },
      19: {
        antes: [{ elige: 'Con 7 personas hay 210 maneras de escoger 3 con orden. Sin orden, ¿cuántos grupos hay?', opciones: [
          no('70', 'Dividiste entre 3. Pero un grupo de 3 se puede ordenar de más de 3 maneras.'),
          si('35'),
          no('210', 'Así cuentas el mismo grupo varias veces. Ana, Beto y Caro es el mismo grupo que Caro, Ana y Beto.'),
        ], bien: 'Sin orden se divide.' }],
        despues: [{ vamos: 19, otra: 'Es como contar parejas de baile en una lista que anotó «Ana con Beto» y también «Beto con Ana»: cada pareja salió dos veces, así que divides entre 2.' }],
      },
      20: { pistas: ['Cada saludo es una pareja sin orden.', 'Prueba con n personas: n por n − 1, entre 2.'] },
      21: q('De 9 poemas se escogen 3 para publicar, sin premios. Con orden salen 504. ¿Entre cuánto se divide?', [
        no('Entre 3', 'Tres son los poemas, pero un grupo de 3 se puede ordenar de más maneras.'),
        si('Entre 6'),
        no('No se divide', 'Sin premios, P, Q y R publicados en otro orden son el mismo grupo.'),
      ], 'Tres pasos. Mira.'),
      22: { pistas: ['¿De cuántas maneras se ordenan A, B y C?', 'Esas son las veces que aparece el mismo grupo.'] },
      23: q('De 8 cuadros se escogen 4 y se cuelgan en orden en una pared. ¿Se divide al final?', [
        no('Sí, entre 24', 'Dividir sirve cuando el orden no importa. Aquí decides qué va en cada lugar.'),
        si('No, el orden importa'),
        no('Sí, entre 4', 'Si dividieras, juntarías paredes distintas. ¿Cambiar dos cuadros de lugar da otra pared?'),
      ], 'Renglón por renglón.'),
      24: { pistas: ['Portada y contraportada son lugares distintos.', 'La foto de la portada ya no puede ir atrás.'] },
      25: {
        antes: [{ elige: 'Cinco amigos en fila, y Ana debe ir primera. ¿Cuántas fotos hay?', opciones: [
          no('120', 'Eso es si cualquiera puede ir primero. El puesto de Ana ya está decidido.'),
          si('24'),
          no('5', 'Ana fija un puesto, pero los otros cuatro todavía se ordenan entre sí.'),
        ], bien: 'Y si dos deben ir juntos, se amarran.' }],
        despues: [{ vamos: 25, otra: 'Amarrar es como poner a dos amigos dentro de un mismo abrigo grande: el abrigo se mueve como una sola pieza, pero adentro pueden cambiar de lado.' }],
      },
      26: { pistas: ['El libro de arte ya tiene puesto: no cuenta.', 'Los demás se ordenan libres: busca qué factorial da 120.'] },
      27: q('De 18 personas se escogen jefe y ayudante. ¿Cuántas maneras hay?', [
        no('35', 'Sumar las opciones no combina las decisiones: cada jefe va con cada posible ayudante.'),
        si('306'),
        no('153', 'Dividiste entre 2, pero jefe y ayudante son cargos distintos. ¿Cambiarlos da lo mismo?'),
      ], 'Ese es uno de los cuatro errores.'),
      28: { pistas: ['Con capitán y suplente, cambiar los nombres da otro resultado.', 'Si cargan juntos, cada pareja salió dos veces.'] },
      29: q('De 8 estudiantes se escogen 2 con los mismos deberes. Camilo dice 56. ¿Tiene razón?', [
        no('Sí: son 8 por 7', 'Esa cuenta cuenta a Ana y Beto aparte de Beto y Ana. ¿Son distintos si tienen los mismos deberes?'),
        si('No: son 28'),
        no('No: son 15', 'Sumar 8 y 7 no cuenta parejas. Dos decisiones seguidas no se suman.'),
      ], 'Mira cómo caen las razones.'),
      30: { pistas: ['Un grupo de 3 se puede ordenar de varias maneras: ¿cuántas?', 'Divide 120 entre ese número.'] },
      32: q('En una mesa de 6 hay 15 saludos. Si se sortea uno para la foto, ¿cuántos casos hay?', [
        no('6, uno por persona', 'Un saludo es entre dos personas. ¿Cuántas parejas distintas hay?'),
        si('15'),
        no('30', 'Así cuentas cada saludo dos veces: Ana saluda a Beto y Beto saluda a Ana es el mismo saludo.'),
      ], 'Contar todos los casos abre la puerta a la probabilidad.'),
    },
    final: { elige: 'Para cerrar: de 10 estudiantes se arma un comité de 3 con presidente, tesorero y secretario. ¿Se divide al final?', opciones: [
      no('Sí, entre 6', 'Dividir junta los órdenes de un mismo grupo. Aquí cada cargo es distinto: cambiar a dos da otro comité.'),
      no('Sí, entre 3', 'Hay tres personas, pero los cargos hacen que cada orden cuente. Prueba cambiando al presidente con el tesorero.'),
      si('No: son 10 por 9 por 8'),
    ], bien: 'Llenar puestos, la prueba del cambio y dividir lo repetido: ya sabes contar con y sin orden.' },
    nota: 'En la lección se cuentan personas y cosas todas distintas. Cuando hay objetos repetidos, como letras iguales, la cuenta cambia un poco.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-3.js
// Clase con tutor de icf-ma-azar-3 (probabilidad: favorables entre posibles, escala de 0 a 1, lo contrario, dos dados y
// comparar urnas). Antes de cada explicación va una predicción con ruletas, bolsas y dados; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-3'] = {
    saludo: 'Hoy vas a aprender a medir qué tan fácil es que algo pase cuando no sabes qué va a salir. Yo pregunto, tú predices y la figura te dice si tenías razón.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una barra se corta en 4 partes iguales y pintas 3. ¿Qué parte del total pintaste?', [
        no('3 partes, y ya', '¿Tres de cuántas? Tres de cuatro no es lo mismo que tres de cien. Falta decir el total.'),
        si('Tres de cuatro, o sea $\\tfrac34$'),
        no('$\\tfrac43$', 'Arriba van las partes que pintaste y abajo todas. ¿Pintaste más de lo que había?'),
      ], 'Esa misma parte se puede escribir de tres formas. Mira.'),
      1: q('Una ruleta tiene 8 casillas iguales y 3 son de oro. De cada 8 giros, ¿cuántas veces esperas oro, más o menos?', [
        no('Una de cada 3', 'Las casillas que no son de oro también cuentan: la aguja puede caer en cualquiera de las 8.'),
        no('La mitad de las veces', 'Para ser la mitad, el oro tendría que ocupar 4 de las 8. ¿Cuántas ocupa?'),
        si('Unas 3 de cada 8'),
      ], 'Eso se puede decir antes de girar. Mira.'),
      3: q('Una bolsa tiene 10 bolas y 3 son rojas. Sacas una sin mirar. ¿Qué número mide qué tan fácil es roja?', [
        no('$\\tfrac37$, rojas entre las que no son rojas', 'Las bolas rojas también pueden salir. ¿Entre cuántas bolas en total estás escogiendo?'),
        si('$\\tfrac{3}{10}$'),
        no('3, porque hay tres rojas', 'Tres rojas en una bolsa de 10 no es lo mismo que tres en una bolsa de 1000. Algo falta.'),
      ], 'Contar es todo el secreto. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un dado tiene 6 caras. Si te piden «mayor que» un número, cuenta solo las caras que quedan por encima de él, sin incluirlo.' }] },
      5: {
        antes: [{ elige: 'Bolsa A: 2 doradas de 8 bolas. Bolsa B: 4 doradas de 16. ¿En cuál es más fácil sacar dorada?', opciones: [
          no('En B, porque tiene más doradas', 'B también tiene muchas más bolas. ¿Qué parte de cada bolsa es dorada?'),
          si('Igual en las dos'),
          no('En A, porque es más pequeña', 'Ser pequeña no ayuda por sí solo. Mira qué fracción de cada bolsa es dorada.'),
        ], bien: 'Mira cómo se compara la parte y no la cantidad.' }],
        despues: [{ vamos: 5, otra: 'Piensa en dos pizzas: 2 porciones de una pizza de 8 son tanta pizza como 4 de una de 16 partes más delgadas.' }],
      },
      6: { pistas: ['Piensa cuántas casillas hay en cada quinta parte de la ruleta.', 'Una quinta parte de 15 son 3 casillas. ¿Cuántas quintas partes te piden?'] },
      7: q('Una caja tiene 20 fichas y 7 son doradas. En una recta de 0 a 1, ¿dónde queda la probabilidad de dorada?', [
        no('Pasando la mitad', 'Para pasar la mitad, tendrían que ser doradas más de 10 de las 20. ¿Cuántas son?'),
        si('Entre 0.3 y 0.4'),
        no('En el 7', 'La recta solo llega hasta 1. Hay que convertir «7 de 20» en un decimal.'),
      ], 'Mira cómo se ubica.'),
      9: {
        antes: [{ elige: 'La urna A tiene 4 naranjas de 16 bolas. La B tiene 6 naranjas. ¿Cuántas bolas en total debe tener B para ser igual de probable?', opciones: [
          no('18 bolas', 'Ese número son solo las que no son naranjas. ¿Las naranjas no cuentan en el total?'),
          no('16 bolas, como A', 'Con 6 naranjas de 16 ya no sería un cuarto. B tiene más naranjas, así que necesita más bolas.'),
          si('24 bolas'),
        ], bien: 'Ahora mira el paso a paso.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta: si A usa 1 taza de naranja por cada 4, B con 6 tazas de naranja debe llegar a 4 veces eso en total.' }],
      },
      10: { pistas: ['Compara las naranjas de B con las de A: ¿cuántas veces más tiene?', 'Si B tiene el doble de naranjas, su total debe ser el doble del total de A.'] },
      11: q('Con un dado de seis caras, ¿qué probabilidad tiene que salga un 7?', [
        no('$\\tfrac17$', 'El 7 no está en ninguna cara. ¿Cuántas caras sirven?'),
        si('0, es imposible'),
        no('$\\tfrac16$, como cualquier número', 'Cada cara tiene $\\tfrac16$, sí, pero el 7 no es una cara. ¿Cuántos casos favorables hay?'),
      ], 'Hay un piso y un techo. Mira.'),
      12: { antes: [{ solo: 'cero', di: '**Seguro** quiere decir que sirven todas las tarjetas. Prueba cada frase con el 1, el 2, el 3… hasta el 6.' }] },
      13: q('Tarjetas del 1 al 12. ¿Cuántas son múltiplos de 4?', [
        no('4 tarjetas', 'Cuenta de 4 en 4 sin pasarte de 12. ¿Cuántos saltos das?'),
        si('3: el 4, el 8 y el 12'),
        no('2 tarjetas', 'No olvides la última tarjeta del mazo. ¿Es múltiplo de 4?'),
      ], 'Mira cómo se cuentan y qué pasa con «mayor que».'),
      15: q('Si la probabilidad de lluvia es 30 %, ¿cuál es la de que no llueva?', [
        no('30 % también', 'Si fueran iguales, entre las dos no completarían todo. ¿Cuánto falta para llegar a 100 %?'),
        si('70 %'),
        no('No se puede saber', 'O llueve o no llueve: no hay otra opción. Entre las dos suman todo.'),
      ], 'Y con dos dados la historia tiene su truco. Mira.'),
      16: { pistas: ['Primero cuenta en cuántas parejas sale la suma; lo contrario es lo que falta para 36.', 'Para no salir con $\\tfrac{31}{36}$, la suma debe salir en 5 parejas.'] },
      17: {
        antes: [{ elige: 'Lanzas dos dados. ¿En cuántas parejas suman 6?', opciones: [
          no('3: (1, 5), (2, 4) y (3, 3)', 'El primer dado y el segundo son distintos. Sacar 1 y 5 no es lo mismo que sacar 5 y 1.'),
          si('5 parejas'),
          no('6 parejas', 'La pareja (3, 3) volteada es ella misma. ¿Cuenta dos veces?'),
        ], bien: 'Mira la tabla.' }],
        despues: [{ vamos: 17, otra: 'Imagina un dado rojo y uno azul: rojo 2 y azul 4 es otra jugada que rojo 4 y azul 2, aunque sumen lo mismo.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Ve fila por fila: si el primer dado es 2, al segundo le falta 6; si es 3, le falta 5… Si lo que falta pasa de 6, esa fila no tiene casilla.' }] },
      19: q('Lo contrario de «todos los buses llegan a tiempo» es…', [
        no('«Ningún bus llega a tiempo»', 'Si uno solo se retrasa, ya no llegaron todos. ¿Hace falta que fallen todos?'),
        si('«Al menos un bus no llega a tiempo»'),
        no('«Todos llegan tarde»', 'Con que falle uno basta para romper el «todos». Piensa en la lista del salón: falta uno y ya no vino «todo el curso».'),
      ], 'Lo que pasa y lo que no completan el todo. Mira.'),
      21: q('Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas. ¿Probabilidad de naranja o dorada?', [
        no('$\\tfrac{6}{9}$', 'Abajo va el total de canicas, no solo las azules. ¿Cuántas hay en la caja?'),
        no('$\\tfrac{4}{15}$', 'Así solo cuentas las naranjas. Con «o» también te sirven las doradas.'),
        si('$\\tfrac{6}{15}$, que es $\\tfrac25$'),
      ], 'Tres renglones. Mira.'),
      22: { pistas: ['Las de coco y las de limón sirven las dos; arriba va su suma.', 'Si la probabilidad es $\\tfrac23$, por cada 3 galletas 2 sirven: las de avena son la tercera parte del total.'] },
      23: {
        antes: [{ elige: 'Lanzas dos monedas. ¿Qué probabilidad tiene salir una cara y un sello?', opciones: [
          no('$\\tfrac13$: hay tres resultados', 'Esos tres resultados no son igual de fáciles. ¿De cuántas maneras sale «una de cada una»?'),
          si('$\\tfrac12$'),
          no('$\\tfrac14$', 'Hay cuatro casos, sí, pero el mixto aparece en más de uno de ellos.'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 23, otra: 'Piensa en una moneda de 100 y una de 500: cara en la de 100 y sello en la de 500 es otra jugada que al revés.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Con 1 moneda hay 2 casos; cada moneda nueva duplica los casos. Y «exactamente una cara» sale tantas veces como monedas haya: la cara puede estar en cualquiera.' }] },
      25: q('Urna A: 3 doradas de 5. Urna B: 13 doradas de 20. ¿En cuál es más fácil sacar dorada?', [
        no('En A: es más fácil con pocas bolas', 'El tamaño solo no decide. Pon las dos sobre el mismo total y compara.'),
        si('En B, por poco'),
        no('En B, porque tiene 13 doradas', 'Esa urna sí gana, pero no por tener más doradas: también tiene más bolas. ¿Qué parte es dorada en cada una?'),
      ], 'Mira cómo se comparan.'),
      27: q('Una bolsa tiene 3 fichas doradas y 7 azules. ¿Probabilidad de dorada?', [
        no('$\\tfrac37$', 'El 7 son solo las azules. Las doradas también pueden salir: ¿cuántas fichas hay en total?'),
        si('$\\tfrac{3}{10}$'),
        no('$\\tfrac{10}{3}$', 'Una probabilidad nunca pasa de 1. ¿Cuál número va arriba y cuál abajo?'),
      ], 'Ese es uno de los cuatro errores que quitan puntos. Mira los demás.'),
      29: q('Ruleta de 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál es más probable?', [
        no('Todos los colores igual: son tres colores', 'Los colores ocupan distinto número de casillas. ¿Cae la aguja en colores o en casillas?'),
        si('Rojo'),
        no('Verde, porque «ya le toca»', 'La ruleta no recuerda los giros anteriores. Cada giro empieza igual.'),
      ], 'Mira cómo se descarta cada opción.'),
      30: { pistas: ['Suma todos los lápices antes de dividir.', 'Revisa cada frase: ¿divide entre todos los lápices o solo entre algunos?'] },
      32: q('De 21 galletas sacas una de limón y no la devuelves. ¿Cuántas quedan para el segundo saque?', [
        no('21, la bolsa es la misma', 'Esa galleta te la comiste: ya no está en la bolsa. ¿Cambia el total?'),
        si('20'),
        no('14', 'Ese era el número de las que servían. Aquí te preguntan por todas las que quedan.'),
      ], 'Eso cambia la segunda probabilidad. Mira.'),
    },
    final: { elige: 'Para cerrar: en una rifa hay 50 boletas y compras 5. Tu amigo, en otra rifa de 20 boletas, compra 3. ¿Quién tiene más probabilidad de ganar?', opciones: [
      no('Tú, porque compraste más boletas', 'Tu rifa también es más grande. ¿Qué parte de cada rifa tiene cada uno?'),
      si('Tu amigo'),
      no('Los dos igual', 'Pásalas a decimal: 5 entre 50 y 3 entre 20. ¿Dan lo mismo?'),
    ], bien: 'Favorables entre posibles, y se compara la parte: ya sabes medir el azar.' },
    nota: 'Todo supone casos igual de probables: dados y monedas justos y ruletas con casillas iguales. En la vida real eso casi nunca es perfecto.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-4.js
// Clase con tutor de icf-ma-azar-4 (probabilidad en tablas de doble entrada, «entre quiénes», sin devolver, árboles,
// independencia y «al menos uno»). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-4'] = {
    saludo: 'Hoy vas a leer probabilidades en tablas y a sacar dos cosas seguidas sin enredarte. La pregunta clave será siempre: ¿entre quiénes se escoge?',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es la mitad de $\\tfrac34$?', [
        no('$\\tfrac32$', 'La mitad tiene que ser más pequeña que lo que tenías. ¿$\\tfrac32$ es menos que $\\tfrac34$?'),
        si('$\\tfrac38$'),
        no('$\\tfrac14$', 'Partir en dos no es quitar una parte de cuatro. Imagina pintar solo la fila de arriba de lo pintado.'),
      ], 'Mira cómo se multiplica una parte de una parte.'),
      1: q('De 40 estudiantes, 15 son de la tarde y 10 de ellos usan bus. Si escoges entre los de la tarde, ¿probabilidad de bus?', [
        no('$\\tfrac{10}{40}$', 'Ya no escoges entre los 40: los de la mañana quedaron fuera. ¿Cuántos hay en tu grupo?'),
        si('$\\tfrac{10}{15}$'),
        no('$\\tfrac{15}{40}$', 'Esa es la probabilidad de ser de la tarde. Te preguntan otra cosa: usar bus.'),
      ], 'El total de abajo cambia según la pregunta. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para multiplicar: arriba con arriba y abajo con abajo. Para restar de 1, piensa el 1 como tantas partes como diga el número de abajo.' }] },
      3: q('En una tabla con totales, ¿dónde está el número de todos los estudiantes?', [
        no('En la primera casilla de arriba', 'Esa casilla cruza dos cosas a la vez: una fila y una columna. Busca la que junta todo.'),
        no('Hay que sumar todas las casillas a mano', 'Se puede, pero la tabla ya te lo regala. ¿Qué suman las filas y columnas de los bordes?'),
        si('En la esquina de abajo a la derecha'),
      ], 'Mira cómo se lee.'),
      5: {
        antes: [{ elige: 'Grupo de 20: 10 mujeres y 6 con gafas; 4 mujeres usan gafas. Entre las mujeres, ¿probabilidad de gafas?', opciones: [
          no('$\\tfrac{4}{20}$', 'Escoges solo entre mujeres. ¿Los hombres siguen en el total de abajo?'),
          no('$\\tfrac46$', 'Ese 6 son los de gafas. Aquí el grupo del que escoges son las mujeres.'),
          si('$\\tfrac{4}{10}$'),
        ], bien: 'El mismo 4 cambia de valor según el total. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como un concurso: no es lo mismo ganar entre 10 que entre 20. El grupo con el que compites va abajo.' }],
      },
      6: { pistas: ['Los 18 del día no cuentan: abajo van solo los de la noche.', 'Un cuarto de los 12 de la noche, ¿cuántos son?'] },
      7: q('Hay 28 niñas y 20 niños; 12 niñas usan gorra. Se escoge **entre todos**. ¿Probabilidad de niña sin gorra?', [
        no('$\\tfrac{16}{28}$', 'Así escoges solo entre niñas. La frase dice «entre todos»: ¿cuántas personas hay?'),
        si('$\\tfrac{16}{48}$, o sea $\\tfrac13$'),
        no('$\\tfrac{12}{48}$', 'Esas 12 son las niñas que sí usan gorra. ¿Cuántas quedan sin ella?'),
      ], 'Mira cómo se arma cada cuenta.'),
      8: { pistas: ['Abajo van las 40 personas. ¿Cuántos ciclistas hacen falta para $\\tfrac{3}{10}$?', 'Si en total deben ir 12 en bici y 5 son mujeres, ¿cuántos hombres faltan?'] },
      9: q('Bolsa con 3 naranjas de 5. Sacas una naranja y **no** la devuelves. ¿Probabilidad de naranja la segunda vez?', [
        no('$\\tfrac35$, igual que antes', 'La que sacaste ya no está en la bolsa. ¿Cambió algo adentro?'),
        no('$\\tfrac25$', 'Ya quitaste una naranja de arriba, bien. ¿Y el total de bolas sigue siendo 5?'),
        si('$\\tfrac24$'),
      ], 'Cambian los dos números. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Tras sacar una roja quedan 3 rojas. Busca cuántas bolas debe haber en total para que 3 sea un tercio; las blancas son el resto.' }] },
      11: {
        antes: [{ elige: 'Bolsa con 6 azules y 3 doradas. Sale azul y no se devuelve. ¿Probabilidad de dorada en la segunda?', opciones: [
          no('$\\tfrac39$', 'La azul que salió ya no está. ¿Cuántas bolas quedan?'),
          si('$\\tfrac38$'),
          no('$\\tfrac28$', 'Salió una azul, no una dorada. ¿Cuántas doradas siguen adentro?'),
        ], bien: 'Mira el árbol completo.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una fila de concierto: cada persona que entra deja la fila con una menos, y lo que pasa después depende de quién ya entró.' }],
      },
      12: { pistas: ['Multiplica a lo largo de la rama: la primera dorada y luego la segunda, con una bola menos.', 'Prueba con 7 azules: ¿cuántas bolas hay y qué da la rama?'] },
      13: q('Bolsa con 3 doradas de 8. Sacas dos **devolviendo** la primera. ¿Probabilidad de dos doradas?', [
        no('$\\tfrac68$', 'Sumar haría que dos doradas fuera más fácil que una. ¿Es más fácil lograr dos cosas que una?'),
        si('$\\tfrac{9}{64}$'),
        no('$\\tfrac{3}{28}$', 'Esa cuenta sería sin devolver. Aquí la dorada regresa a la bolsa.'),
      ], 'Y mira qué cambia si no se devuelve.'),
      14: { pistas: ['Con devolución la caja está igual en el segundo turno; sin devolución falta una roja.', 'Sin devolver, la blanca de la segunda vez es 4 de 6: multiplícala por la primera.'] },
      15: q('Eliges dos monitores de un curso de 30, uno tras otro. ¿El primero cambia las opciones del segundo?', [
        no('No, cada elección es nueva', 'El primero ya fue escogido: ¿puede volver a salir de monitor?'),
        si('Sí: para el segundo queda uno menos'),
        no('Solo si son amigos', 'No es cuestión de amistad. Fíjate en cuántos quedan para escoger.'),
      ], 'Eso es depender. Mira otros casos.'),
      16: { pistas: ['Pregúntate en cada caso: lo que salió, ¿vuelve a estar disponible?'] },
      17: q('Uno acierta con $\\tfrac12$ y otro, por su lado, con $\\tfrac14$. ¿Probabilidad de que acierte alguno?', [
        no('$\\tfrac34$: se suman', 'Al sumar, las veces que aciertan los dos se cuentan doble. ¿Cuándo no acierta ninguno?'),
        si('$\\tfrac58$'),
        no('$\\tfrac18$: se multiplican', 'Multiplicar los aciertos da que acierten los dos. Te preguntan por «alguno», que es más fácil.'),
      ], 'El truco es mirar lo contrario. Mira.'),
      18: { pistas: ['Primero piensa: ¿con qué probabilidad deben fallar los dos?', 'Fallan los dos con $\\tfrac16$. ¿Por cuánto hay que multiplicar $\\tfrac12$ para llegar ahí?'] },
      19: {
        antes: [{ elige: 'Ana encesta con $\\tfrac14$ y Beto con $\\tfrac25$. ¿Qué conviene calcular primero para saber si alguno encesta?', opciones: [
          no('Sumar $\\tfrac14$ y $\\tfrac25$', 'Esa suma cuenta doble las veces que encestan ambos. ¿Qué es lo único que no es «alguno encesta»?'),
          si('Que fallen los dos'),
          no('Que encesten los dos', 'Eso es solo un caso de «alguno». Faltarían los casos en que encesta uno solo.'),
        ], bien: 'Mira la rejilla.' }],
        despues: [{ vamos: 19, otra: 'Es como preguntar si alguien del salón trajo paraguas: más fácil contar cuándo nadie trajo y restar eso del todo.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Cosas que no se afectan entre sí se multiplican. Busca qué fracción, por $\\tfrac25$, da $\\tfrac{6}{25}$.' }] },
      21: q('Club de 30: juegan ajedrez 6 mujeres y 4 hombres. Escoges **entre quienes no juegan**. ¿Cuál es el total de abajo?', [
        no('30, todo el club', 'La frase deja por fuera a los que juegan. ¿Cuántos quedan?'),
        no('10', 'Ese número son los que sí juegan. Te piden el grupo contrario.'),
        si('20'),
      ], 'Mira los tres renglones.'),
      22: { pistas: ['Escoges solo entre varones: las niñas no entran ni arriba ni abajo.'] },
      23: q('Tabla de 40: con gafas hay 15 y de ellos 9 son niñas. ¿Cuántos niños usan gafas?', [
        no('9', 'Ese número ya son las niñas. ¿Qué falta para completar a los 15?'),
        si('6'),
        no('24', 'Sumar te aleja: los niños con gafas son parte de los 15, no más que ellos.'),
      ], 'Así se llenan los huecos. Mira.'),
      24: { pistas: ['Las 18 son de ropa y tarjeta; abajo va el total de la fila de ropa.', '¿18 son tres cuartos de qué número?'] },
      25: q('Lanzas una moneda y un dado. ¿Probabilidad de cara y un 6?', [
        no('$\\tfrac46$', 'Esa suma da más que solo la cara. ¿Puede ser más fácil lograr dos cosas que una de ellas?'),
        si('$\\tfrac{1}{12}$'),
        no('$\\tfrac18$', 'El dado tiene 6 caras, no 4. Multiplica los totales con cuidado.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      26: { pistas: ['La primera es azul sobre el total; la segunda, dorada sobre una bola menos.', 'Prueba con 4 azules: ¿cuánto vale cada rama?'] },
      27: q('De 80 personas, 30 viven en el campo y 12 de ellas tienen moto. Escoges a alguien **del campo**. ¿Probabilidad de moto?', [
        no('$\\tfrac{12}{80}$', 'La frase «del campo» saca a los de la ciudad. ¿Siguen siendo 80?'),
        si('$\\tfrac{12}{30}$'),
        no('$\\tfrac{30}{80}$', 'Esa es la probabilidad de vivir en el campo. Te preguntan por la moto.'),
      ], 'Mira cómo se descartan las demás.'),
      28: { pistas: ['Multiplica la primera de mora por la segunda, con un jugo menos y una mora menos.'] },
      30: q('Alguien dice: «usar bus en la tarde es $\\tfrac{10}{40}$». ¿Qué opinas?', [
        no('Está bien: son 40 estudiantes', 'Se escogía entre los de la tarde. ¿Los de la mañana deberían estar abajo?'),
        si('Está mal: dividió entre todos y no entre los de la tarde'),
        no('Está mal: debía ser $\\tfrac{40}{10}$', 'Una probabilidad nunca pasa de 1. El problema está en el total que usó.'),
      ], 'Saber por qué está mal es lo que sigue.'),
    },
    final: { elige: 'Para cerrar: en un colegio, 50 de 200 estudiantes juegan fútbol; de ellos, 20 son de once. Escoges a uno de los futbolistas. ¿Probabilidad de que sea de once?', opciones: [
      no('$\\tfrac{20}{200}$', 'Escoges entre los futbolistas, no entre todos. ¿Quiénes van abajo?'),
      si('$\\tfrac{20}{50}$, o sea $\\tfrac25$'),
      no('$\\tfrac{50}{200}$', 'Esa es la parte del colegio que juega fútbol. Te preguntan otra cosa.'),
    ], bien: 'Entre quiénes, qué queda y qué se multiplica: ya lees cualquier tabla.' },
    nota: 'Se supone que cada persona o bola tiene la misma oportunidad de salir y que «por su lado» quiere decir que una cosa no afecta a la otra.',
  };
})();
;
//#archivo js/tutor-icf-ma-base-1.js
// Clase con tutor de icf-ma-base-1 (enteros: recta, sumar y restar con signo, dos signos juntos, multiplicar).
// Antes de cada explicación va una predicción con termómetros, deudas y ascensores; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-1'] = {
    saludo: 'Hoy vas a entender los números con signo: deber, tener, bajo cero y sobre cero. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('No tienes plata y además le debes 2 mil a un amigo. ¿Cómo describirías lo que tienes?', [
        no('Cero: no tengo nada', 'Con cero estarías a mano con todos. Pero todavía debes: ¿estás en la nada o por debajo?'),
        si('Menos que nada'),
        no('2 mil, porque es la cantidad', 'Tener 2 mil y deber 2 mil son situaciones opuestas. ¿Qué las diferencia?'),
      ], 'Para eso la fila sigue a la izquierda.'),
      2: { antes: [{ solo: 'cero', di: 'La calle es el piso 0. Arriba van los pisos 1, 2, 3; abajo, los sótanos, que llevan signo menos.' }] },
      3: q('¿Qué temperatura es más fría: −6 °C o −2 °C?', [
        no('−2 °C, porque 2 es menor que 6', 'Bajo cero, entre más grande el número, más lejos del cero. ¿Deber 6 es mejor o peor que deber 2?'),
        si('−6 °C'),
        no('Son igual de frías: las dos son negativas', 'Las dos están bajo cero, pero no a la misma distancia. ¿Cuál está más abajo en el termómetro?'),
      ], 'Mira dónde quedan en la recta.'),
      6: {
        antes: [{ elige: '¿Qué número es −(−7)?', opciones: [
          no('−7', 'El menos de afuera no se ignora: pide el opuesto. ¿El opuesto queda del mismo lado del cero?'),
          si('7'),
          no('−14', 'No se están juntando dos sietes. El menos de afuera es una instrucción: «al otro lado».'),
        ], bien: 'Mira el espejo en el cero.' }],
        despues: [{ vamos: 6, otra: 'Piensa en «no es cierto que no vino»: dos negaciones dicen que sí vino. El menos de afuera voltea al de adentro.' }],
      },
      8: q('Un termómetro marca 2 grados y la temperatura baja 7. ¿Qué marca ahora?', [
        no('5 grados', 'Ese es el tamaño del cambio sin el lado. Al bajar 7 desde 2, ¿pasas por el cero?'),
        no('−9 grados', 'Eso sería bajar 7 desde −2. Pero partes de 2 sobre cero.'),
        si('−5 grados'),
      ], 'Sumar es moverse. Mira.'),
      10: { pistas: ['Primero cuenta los pasos que hay entre 1 y −5.', 'Caminaste hacia la izquierda: el número que sumaste lleva ese signo.'] },
      11: q('El termómetro marca 1 grado, baja 6 y luego sube 3. ¿Desde dónde se cuenta la subida?', [
        no('Desde 1, el punto de partida', 'Cuando sube, el termómetro ya no está en 1. ¿Dónde lo dejó la bajada?'),
        si('Desde donde quedó tras bajar'),
        no('Desde 0, siempre', 'El cero no es siempre el punto de partida. ¿Qué marcaba el termómetro justo antes de subir?'),
      ], 'Un cambio a la vez.'),
      12: { antes: [{ solo: 'cero', di: 'Haz un cambio a la vez y anota dónde queda. El segundo cambio sale de ahí, no del principio.' }] },
      13: {
        antes: [{ elige: 'Tienes 4 mil y te perdonan una deuda de 3 mil, es decir 4 − (−3). ¿Cómo quedas?', opciones: [
          no('Con 1 mil', 'Eso sería pagar 3 mil. Si te perdonan una deuda, ¿quedas mejor o peor?'),
          si('Con 7 mil'),
          no('Con −7 mil', 'Quitarte una deuda no te hunde. ¿Hacia qué lado se mueve tu saldo?'),
        ], bien: 'Restar es caminar al revés. Mira.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un globo con sacos de arena: los sacos son negativos. Quitarle un saco no lo hunde: lo hace subir.' }],
      },
      15: { pistas: ['Sumar −4 te movería a la izquierda. Restarlo es lo contrario.'] },
      16: q('¿Cómo queda − (−3) con un solo signo?', [
        no('− 3', 'Te quitan una deuda: ¿eso te baja o te sube?'),
        si('+ 3'),
        no('Queda igual, con dos signos', 'Dos signos seguidos siempre se pueden resumir en uno. Mira si son iguales o distintos.'),
      ], 'Hay cuatro casos.'),
      18: {
        antes: [{ elige: 'Quieres ir de un saldo de 6 a uno de −2. ¿Cuánto tienes que moverte en total?', opciones: [
          no('Bajar 4', 'De 6 a 2 son 4, pero la meta está bajo el cero. ¿Cuántos pasos faltan después del cero?'),
          no('Subir 8', 'La meta es un número menor. ¿Hacia dónde queda en la recta?'),
          si('Bajar 8'),
        ], bien: 'Con eso se eligen tarjetas.' }],
        despues: [{ vamos: 18, otra: 'Es como un ascensor: del piso 6 al sótano 2 bajas 6 hasta la calle y 2 más. Las tarjetas son los botones que te llevan.' }],
      },
      19: { pistas: ['Primero escribe cada tarjeta como un solo movimiento: cuánto sube o baja.'] },
      20: q('Cuatro grupos de 5 monedas. ¿Cómo se escribe corto 5 + 5 + 5 + 5?', [
        no('5 + 4', 'Sumar 4 una vez no repite el 5. ¿Cuántas veces aparece el 5?'),
        si('5 · 4'),
        no('5 · 5 · 5 · 5', 'Eso multiplica cinco por sí mismo. Aquí el 5 se suma, no se multiplica.'),
      ], 'Eso es multiplicar.'),
      21: { antes: [{ solo: 'cero', di: 'Cada semana es un salto de −3. Cuenta cuántos saltos necesitas para llegar a −12.' }] },
      22: q('Si le debes 2 mil a cada uno de 3 amigos, ¿cuánto debes en total?', [
        no('5 mil', 'Sumar 2 y 3 mezcla la deuda con la cantidad de amigos. ¿Cuántas veces se repite la deuda?'),
        no('6 mil a favor', 'Una deuda repetida sigue siendo deuda. ¿Tienes plata o la debes?'),
        si('6 mil de deuda: −6'),
      ], 'Y si las veces son negativas, pasa algo curioso.'),
      24: q('Multiplicas cuatro números y dos de ellos son negativos. ¿Qué signo tiene el producto?', [
        no('Negativo: hay negativos', 'Cada menos le da media vuelta al resultado. Dos medias vueltas, ¿adónde te dejan?'),
        si('Positivo'),
        no('Depende de cuáles sean los negativos', 'Prueba con distintos: lo único que importa es cuántos signos menos hay.'),
      ], 'Se cuentan los menos.'),
      26: q('Con las veces negativas quieres caer en −15. ¿Qué signo debe tener cada salto?', [
        no('Negativo, para llegar a un negativo', 'Las veces negativas ya voltean la cadena. Si el salto también es negativo, ¿cuántas vueltas da?'),
        si('Positivo'),
        no('Da igual el signo', 'Con salto −5 y veces −3, la cadena da dos vueltas. ¿Dónde caería?'),
      ], 'Mira la cadena volteada.'),
      28: q('Con 2, 3 y 6 quieres producto positivo y suma negativa. ¿Cuántos signos menos pones?', [
        no('Uno', 'Con un solo menos, el producto queda negativo. ¿Eso es lo que pides?'),
        si('Dos'),
        no('Tres', 'Con tres menos el producto da negativo. Cuenta las vueltas.'),
      ], 'Y además importa dónde van.'),
      29: { pistas: ['Para que la suma quede negativa, las deudas deben pesar más que lo positivo.'] },
      30: {
        antes: [{ elige: 'De madrugada hacía −5 grados y al mediodía 2. ¿Cuánto subió la temperatura?', opciones: [
          no('3 grados', 'Restar 5 menos 2 olvida el tramo bajo el cero. ¿Cuántos pasos hay hasta el cero y cuántos después?'),
          si('7 grados'),
          no('−3 grados', 'Si la temperatura subió, el cambio no puede ser negativo.'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 30, otra: 'Es como subir de un sótano: del piso −5 al piso 2 subes 5 hasta la calle y otros 2 encima. Los dos tramos cuentan.' }],
      },
      32: q('Tienes 20 mil y pagas un recibo de 32 mil. ¿Cómo queda tu cuenta?', [
        no('En 12 mil a favor', 'Pagaste más de lo que tenías. ¿Te queda plata o quedas debiendo?'),
        si('En −12 mil: en rojo'),
        no('En cero: el banco no deja pagar más', 'En la figura el banco sí lo permite. ¿Qué le pasa al saldo si sale más de lo que hay?'),
      ], 'Un movimiento a la vez.'),
      33: { antes: [{ solo: 'cero', di: 'Pagar es restar y recibir es sumar. Pon la primera barra tras el pago y la segunda tras lo que llega.' }] },
      34: q('Estás en −9 y subes 4. ¿Dónde quedas?', [
        no('En −13', 'Subir acerca al cero desde abajo. ¿−13 está más arriba o más abajo que −9?'),
        si('En −5'),
        no('En 5', 'Cuatro pasos desde −9 no alcanzan a cruzar el cero. Cuenta hasta dónde llegas.'),
      ], 'Ese es el primer error. Hay más.'),
      36: q('Un minero está a 50 m bajo tierra. Sube 20 y luego baja dos veces 15. ¿Dónde queda?', [
        no('A −80 m', 'Olvidaste la subida. ¿Qué hizo el minero antes de bajar?'),
        no('A −45 m', 'Bajó dos veces, no una. ¿Cuánto bajó en total?'),
        si('A −60 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Escribe cada movimiento con su signo y haz uno a la vez.'] },
    },
    final: { elige: 'Para cerrar: un congelador está a −4 °C. Lo desconectan y sube 10 grados; luego lo prenden y baja 8. ¿Qué marca?', opciones: [
      no('−22 °C', 'La subida no se resta. ¿Qué hace la temperatura al desconectarlo?'),
      si('−2 °C'),
      no('2 °C', 'Después de subir quedó en 6. ¿Al bajar 8 cruzas el cero?'),
    ], bien: 'Recta, signos y un cambio a la vez: ya lees cualquier cuenta con signo.' },
  };
})();
;
//#archivo js/tutor-icf-ma-base-2.js
// Clase con tutor de icf-ma-base-2 (fracciones: repartir, equivalentes, pedazo común, sumar y restar, parte de una parte).
// Antes de cada explicación va una predicción con arepas, cintas, tanques y sueldos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-2'] = {
    saludo: 'Hoy vas a entender las fracciones partiendo cosas de verdad: arepas, cintas, terrenos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Repartes 12 arepas entre 3 personas, todas con lo mismo. ¿Cuántas le tocan a cada una?', [
        no('9', 'Restar 3 es darle 3 a una sola persona. ¿Y las otras dos?'),
        si('4'),
        no('36', 'Multiplicar haría aparecer más arepas de las que hay. Al repartir, ¿cada una recibe más o menos que el total?'),
      ], 'Mira el reparto.'),
      2: q('Partes una barra en 5 pedazos y tomas 3. Para que eso sea la fracción tres quintos, ¿qué deben cumplir los pedazos?', [
        no('Nada: basta con que sean 5', 'Si un pedazo es enorme y otros diminutos, ¿«tres de cinco» diría cuánto tomaste?'),
        si('Ser del mismo tamaño'),
        no('Ser pequeños', 'El tamaño depende de la barra. Lo que importa es compararlos entre sí.'),
      ], 'Mira los nombres de cada número.'),
      4: q('Una cinta de 20 cm se parte en 5 partes iguales. ¿Cuántos cortes haces?', [
        no('5', 'Prueba con algo más simple: para partir una cinta en 2, ¿cuántos cortes haces?'),
        si('4'),
        no('6', 'Cada corte separa dos partes vecinas. ¿Puede haber más cortes que partes?'),
      ], 'Mira dónde van.'),
      5: { antes: [{ solo: 'cero', di: 'Primero reparte los 18 cm entre las 3 partes. El primer corte va a esa distancia de la punta.' }] },
      6: {
        antes: [{ elige: 'Tienes dos tercios de una barra. Partes cada tercio en dos pedazos. ¿Qué fracción tienes ahora?', opciones: [
          no('Dos sextos', 'Partiste los pedazos, pero también los que tenías se partieron. ¿Cuántos pedazos tomados hay ahora?'),
          si('Cuatro sextos'),
          no('Cuatro tercios', 'Los pedazos ahora son más pequeños: ya no son tercios. ¿En cuántos quedó la barra?'),
        ], bien: 'Lo pintado no cambia. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como una pizza: media pizza es lo mismo que dos cuartos o cuatro octavos. Cortar más fino no te da más pizza.' }],
      },
      8: q('Quieres simplificar 6/14. ¿Qué haces?', [
        no('Restar 2 arriba y abajo: 4/12', 'Restar cambia el tamaño de lo pintado. Prueba con 2/3 menos 1: ¿1/2 es lo mismo?'),
        si('Dividir arriba y abajo entre 2'),
        no('Dividir solo el de abajo', 'Si solo cambia el de abajo, los pedazos cambian de tamaño pero no los que tomas.'),
      ], 'Mira los dos sentidos.'),
      9: { pistas: ['Cada quinto se parte en dos décimos. ¿Cuántos décimos son tres quintos?'] },
      10: q('¿Qué es más: 3/4 o 2/3?', [
        no('2/3, porque es más cercano a 1', 'Para saber qué tan cerca están de 1, mira cuánto le falta a cada uno: ¿un cuarto o un tercio?'),
        si('3/4'),
        no('Valen igual: a los dos les falta un pedazo', 'Les falta un pedazo, pero no del mismo tamaño. ¿Un tercio y un cuarto miden igual?'),
      ], 'Con pedazos iguales se compara contando.'),
      11: { antes: [{ solo: 'cero', di: 'Medios y tercios no caben juntos. Busca un corte donde los dos queden exactos: cuenta de a 2 y de a 3.' }] },
      12: q('Para comparar 2/5 y 1/3 buscas pedazos comunes. ¿En cuántas partes conviene cortar?', [
        no('En 8, que es 5 + 3', 'Prueba si los quintos caben exactos en 8 partes. ¿Sale un número entero de pedazos?'),
        si('En 15'),
        no('En 2, el que divide a los dos', 'Partir en 2 no sirve para quintos ni para tercios. Buscas un número que esté en las dos tablas.'),
      ], 'Mira las dos listas.'),
      13: { pistas: ['Cuenta de 4 en 4 y de 6 en 6: el primer número que aparece en las dos listas es donde terminan juntas.'] },
      14: {
        antes: [{ elige: 'En sextos, 1/2 son 3/6 y 2/3 son 4/6. ¿Qué haces para encontrar una fracción en medio?', opciones: [
          no('Decir que no hay ninguna', 'Entre dos números siempre se puede meter otro si cortas más fino. ¿Qué pasa si partes cada sexto?'),
          si('Cortar cada sexto en dos y volver a mirar'),
          no('Sumar arriba y abajo: 7/12', 'Esa cuenta da un número, pero no sabes por qué cae en medio. Busca un camino que se vea en la barra.'),
        ], bien: 'Mira en la recta.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una regla: entre 3 cm y 4 cm parece que no hay nada, pero si miras los milímetros aparecen 3.5 cm y muchos más.' }],
      },
      16: q('Un tanque estaba en 5/6 y quedó en 1/4. ¿Cuánto se usó?', [
        no('4/2', 'Restar arriba y abajo por separado no respeta el tamaño de los pedazos. ¿Sextos y cuartos miden igual?'),
        si('7/12'),
        no('1/6', 'Eso pasaría si quedara en 4/6. ¿Un cuarto es lo mismo que cuatro sextos?'),
      ], 'Primero pedazos iguales.'),
      17: { pistas: ['Pasa las dos fracciones a sextos antes de restar.'] },
      18: q('Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', [
        no('15', 'Eso es la mitad. Dos de cinco partes, ¿es lo mismo que la mitad?'),
        si('12'),
        no('6', 'Ese es un solo quinto. ¿Cuántos quintos pides?'),
      ], 'Mira el reparto en grupos.'),
      19: { antes: [{ solo: 'cero', di: 'Un cuarto es repartir en 4 partes iguales. Después tomas cuantas partes diga el número de arriba.' }] },
      20: {
        antes: [{ elige: 'Las flores ocupan 3/5 de un terreno y un tercio de las flores son rosas. ¿Qué parte del terreno son rosas?', opciones: [
          no('Un tercio del terreno', 'El tercio no se saca del terreno sino de las flores. ¿Las flores ocupan todo el terreno?'),
          si('Un quinto del terreno'),
          no('Tres octavos', 'Sumar arriba y abajo no saca una parte de otra. ¿Cuántas casillas de flores son rosas?'),
        ], bien: 'Mira las casillas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un salón: 3 de cada 5 estudiantes son mujeres y un tercio de ellas juega fútbol. Las futbolistas son una parte de una parte.' }],
      },
      22: q('Tienes 40 mil, gastas un cuarto y luego un tercio de lo que queda. ¿De cuánto se saca ese tercio?', [
        no('De los 40 mil', 'Después del almuerzo ya no tienes 40 mil. ¿Qué dice «de lo que queda»?'),
        si('De los 30 mil que quedaron'),
        no('De los 10 mil del almuerzo', 'Esos 10 mil ya se gastaron. ¿De qué plata estás sacando el segundo gasto?'),
      ], 'Mira la barra que cambia.'),
      24: q('De un sueldo de 900 mil, un tercio va a transporte y un quinto del sueldo a mercado. ¿De cuánto se saca el quinto?', [
        no('De los 600 mil que quedaron', 'Lee bien: dice «del sueldo», no «de lo que queda». ¿Cuál es el sueldo?'),
        si('De los 900 mil'),
        no('De los 300 mil del transporte', 'Ese es otro gasto. El quinto se refiere a una cantidad que se nombra en la frase.'),
      ], 'Leer bien cambia la cuenta.'),
      25: { pistas: ['Las dos fracciones se sacan de los 800 mil.'] },
      26: q('¿Cuánto es 1/5 + 2/5?', [
        no('3/10', 'Sumar los de abajo cambiaría el tamaño del pedazo. ¿Juntar pedazos los vuelve más pequeños?'),
        si('3/5'),
        no('2/25', 'Multiplicar no es juntar. Cuenta los pedazos: uno y dos.'),
      ], 'Ese es el primer error. Hay más.'),
      28: q('Pedro tiene 36 000. Gasta un cuarto en un libro y un tercio de lo que le queda en comida. ¿Cuánto le queda?', [
        no('12 000', 'El tercio no sale de los 36 000. ¿Cuánto le quedaba después del libro?'),
        no('27 000', 'Esa es la plata después del libro. Falta la comida.'),
        si('18 000'),
      ], 'Así lo pregunta el examen.'),
      29: { pistas: ['El tercio se saca de lo que quedó sin maíz.'] },
    },
    final: { elige: 'Para cerrar: una botella de 2 litros está llena hasta 3/4. Te tomas la mitad de lo que hay. ¿Cuánto tomaste?', opciones: [
      no('1 litro', 'Esa es la mitad de la botella entera. Pero no estaba llena: ¿de qué cantidad sacas la mitad?'),
      si('0.75 litros: tres octavos de la botella'),
      no('1.5 litros', 'Eso es lo que había. Falta tomar solo la mitad.'),
    ], bien: 'Pedazos iguales, equivalentes y leer de qué se saca: ya manejas fracciones.' },
    nota: 'En el cierre se usan los litros con punto (0.75) aunque las fracciones con punto son el tema de la próxima lección.',
  };
})();
;
//#archivo js/tutor-icf-ma-base-3.js
// Clase con tutor de icf-ma-base-3 (decimales, correr el punto, porcentajes por piezas, factores y volver atrás).
// Antes de cada explicación va una predicción con chocolate, cuadrículas y precios; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-3'] = {
    saludo: 'Hoy vas a entender el punto decimal y los porcentajes, los de las etiquetas y los recibos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Partes una barra de chocolate en 10 trozos iguales y tomas 7. ¿Cómo se escribe con punto?', [
        no('7.10', 'Ese número tiene 7 enteros: siete barras completas. ¿Tomaste barras enteras o trozos?'),
        si('0.7'),
        no('0.07', 'Eso serían 7 trozos de cien. ¿En cuántos trozos partiste la barra?'),
      ], 'Mira el punto.'),
      2: q('¿Qué es más: 0.5 o 0.25?', [
        no('0.25, porque tiene más cifras', 'Más cifras no es más cantidad. Pinta cada uno en una cuadrícula de 100: ¿cuántas casillas son?'),
        si('0.5'),
        no('Valen igual', 'Uno es la mitad y el otro un cuarto. ¿Media arepa es lo mismo que un cuarto?'),
      ], 'Mira la cuadrícula.'),
      4: q('¿Dónde queda 0.02 en una recta de 0 a 1?', [
        no('En el mismo lugar que 0.2', 'El cero después del punto empuja el 2 a las centésimas. ¿Dos centésimas o veinte?'),
        si('Casi pegado al 0'),
        no('Cerca del 1', 'Para estar cerca de 1 necesitaría muchas centésimas. ¿Cuántas tiene?'),
      ], 'Mira las rayitas.'),
      5: { antes: [{ solo: 'cero', di: 'Pasa 0.65 a centésimas y mira cuántas veces cabe 5 en ese número: esas son las rayitas desde el 0.' }] },
      6: {
        antes: [{ elige: '¿Cuánto es 2.45 · 100?', opciones: [
          no('2.4500', 'Agregar ceros al final de un decimal no lo cambia. ¿Cien veces algo es lo mismo que ese algo?'),
          si('245'),
          no('0.0245', 'Ese número es más pequeño, y multiplicar por 100 agranda. ¿Hacia dónde va el punto?'),
        ], bien: 'Mira cómo corre el punto.' }],
        despues: [{ vamos: 6, otra: 'Piensa en el cambio de unidades: 2.45 metros son 245 centímetros. Las cifras son las mismas; solo cambia dónde va el punto.' }],
      },
      8: q('¿Cuánto es 7 · 0.01?', [
        no('700', 'Por 0.01 el número se achica: es una centésima de 7. ¿Puede dar algo más grande?'),
        no('0.7', 'Eso es correr un solo lugar. ¿Cuántos ceros tiene 0.01 antes del 1?'),
        si('0.07'),
      ], 'Dos preguntas: lado y lugares.'),
      9: { pistas: ['Si el número crece, el punto va a la derecha; si se achica, a la izquierda.'] },
      10: q('¿Cómo se escribe el 8 % como decimal?', [
        no('0.8', 'Eso son 80 de cada 100. ¿Cuántas casillas de la cuadrícula son el 8 %?'),
        si('0.08'),
        no('8.0', 'Eso son ocho enteros, ochocientos por ciento. ¿El 8 % es más o menos que el total?'),
      ], 'Mira la cuadrícula.'),
      12: {
        antes: [{ elige: 'En un salón de 80 sillas, ¿cuántas son el 5 %?', opciones: [
          no('5', 'El 5 % no son 5 sillas: es 5 de cada 100. ¿Cuántas sillas hay?'),
          si('4'),
          no('16', 'Eso es dividir 80 entre 5, que sería el 20 %. ¿Cuánto es el 10 % primero?'),
        ], bien: 'Tres piezas sirven para casi todo.' }],
        despues: [{ vamos: 12, otra: 'Es como pagar con monedas: el 10 % es tu moneda grande, el 5 % media moneda y el 1 % la moneda chiquita. Juntas armas cualquier precio.' }],
      },
      13: { antes: [{ solo: 'cero', di: 'El 25 % se arma con dos veces el 10 % y una vez el 5 %. Saca primero el 10 % de 40.' }] },
      14: q('Para el 36 % de 400 juntas 25 %, 10 % y 1 %. ¿Cuánto es el 25 %?', [
        no('25', 'El 25 % no son 25 unidades: es una cuarta parte. ¿Cuánto es la cuarta parte de 400?'),
        si('100'),
        no('40', 'Ese es el 10 %. El 25 % es una porción más grande.'),
      ], 'Mira cómo se arma.'),
      15: { pistas: ['Saca el 10 % de 600 y de ahí la mitad y la décima.'] },
      16: q('Un arriendo de 600 mil sube 15 %. ¿Por cuánto se multiplica para el precio nuevo en un solo paso?', [
        no('Por 0.15', 'Eso da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('Por 1.15'),
        no('Por 15', 'Eso haría el precio quince veces más caro. Un aumento del 15 % es pequeño.'),
      ], 'Ese número tiene nombre: el factor.'),
      17: { antes: [{ solo: 'cero', di: 'Multiplicar por 0.65 es quedarse con 65 de cada 100. Lo que falta para 100 es lo que bajó.' }] },
      18: {
        antes: [{ elige: 'Un precio de 100 sube 30 % y luego baja 20 %. ¿Cuánto queda?', opciones: [
          no('110', 'Restar los porcentajes supone que los dos se sacan de 100. ¿De qué precio se saca la bajada?'),
          si('104'),
          no('100', 'Para volver a 100, la bajada tendría que ser igual a lo que subió. ¿El 20 % de 130 es 30?'),
        ], bien: 'Mira los factores.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una escalera eléctrica: subes 30 escalones y luego bajas el 20 % de donde estás, no de donde empezaste.' }],
      },
      19: { pistas: ['El segundo cambio se saca de lo que quedó tras subir, no de 100.'] },
      20: {
        antes: [{ elige: 'Con 20 % de descuento, un abrigo quedó en 160 mil. ¿Cuánto costaba antes?', opciones: [
          no('192 mil', 'Sumarle el 20 % a 160 lo calcula sobre el precio rebajado. ¿El descuento se sacó de 160?'),
          si('200 mil'),
          no('180 mil', 'Sumar 20 mil es tratar el porcentaje como pesos. ¿De qué precio era el 20 %?'),
        ], bien: 'Para volver se divide.' }],
        despues: [{ vamos: 20, otra: 'Es como deshacer una receta: si duplicaste una receta, para volver no restas, divides entre 2. El factor se deshace dividiendo.' }],
      },
      21: { pistas: ['5 000 es el 125 % del precio de antes. ¿Qué operación deshace multiplicar por 1.25?'] },
      22: q('Una bicicleta de 900 000 sube 8 %. ¿De cuánto es el aumento?', [
        no('8 pesos', 'Un porcentaje no son pesos sueltos: es una parte del precio.'),
        no('720 000', 'Eso sería el 80 %. ¿Cómo se escribe el 8 % como decimal?'),
        si('72 000'),
      ], 'Hay dos caminos.'),
      24: q('Un precio de 100 sube 10 % y después baja 10 %. ¿Cómo queda?', [
        no('Igual, 100', 'La bajada se saca de 110, no de 100. ¿Cuánto es el 10 % de 110?'),
        si('En 99'),
        no('En 101', 'Si la bajada se saca de un número mayor, quita más de lo que subió. ¿El resultado sube o baja?'),
      ], 'Es uno de los errores. Hay más.'),
      26: q('Un televisor de 1 200 000 baja 25 %. ¿Por cuánto multiplicas?', [
        no('Por 0.25', 'Eso da lo que te descuentan, no lo que pagas.'),
        no('Por 1.25', 'Eso sube el precio. ¿El televisor subió o bajó?'),
        si('Por 0.75'),
      ], 'Así lo pregunta el examen.'),
      27: { pistas: ['Subir 6 % es quedarse con el precio más una parte pequeña.'] },
    },
    final: { elige: 'Para cerrar: un celular cuesta 800 000 y tiene 15 % de descuento. ¿Cuánto pagas?', opciones: [
      no('920 000', 'Eso le sumó el 15 %. ¿Un descuento hace pagar más?'),
      si('680 000'),
      no('785 000', 'Restar 15 mil es tratar el porcentaje como pesos. ¿Cuánto es el 10 % de 800 000?'),
    ], bien: 'Punto que corre, piezas de 10 %, 5 % y 1 %, y factores: ya lees cualquier etiqueta.' },
  };
})();
;
//#archivo js/tutor-icf-ma-base-4.js
// Clase con tutor de icf-ma-base-4 (signos, letras, orden por capas, expresiones, máquinas al revés y ecuaciones).
// Antes de cada explicación va una predicción con parqueaderos, láminas y balanzas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-4'] = {
    saludo: 'Hoy vas a ver que una letra es solo un número escondido y que una ecuación es una balanza. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('¿Qué significa el numerito de arriba en $5^2$?', [
        no('5 por 2', 'Si fuera 5 · 2 se escribiría con el punto. El numerito dice cuántas veces aparece el 5.'),
        si('5 por 5'),
        no('5 más 2', 'Sumar se escribe con +. El numerito de arriba pide repetir algo: ¿qué se repite?'),
      ], 'Mira cada signo.'),
      2: q('Un parqueadero cobra $C = 3 + 2h$ mil. Si te quedas 4 horas, ¿cuánto pagas?', [
        no('20 mil', 'Sumar 3 + 2 primero y luego multiplicar cambia la cuenta. ¿Qué operación va primero?'),
        si('11 mil'),
        no('9 mil', 'La h no se suma, se multiplica por 2. ¿Qué quiere decir 2h?'),
      ], 'Reemplazar es poner el número. Mira.'),
      4: {
        antes: [{ elige: '¿Cuánto da $4 + 2 \\cdot (7 - 3)^2$?', opciones: [
          no('96', 'Sumar 4 + 2 primero se salta el orden. ¿Qué capa va al final?'),
          si('36'),
          no('20', 'Elevar al cuadrado no es duplicar. ¿Cuánto es 4 por 4?'),
        ], bien: 'Por capas. Mira.' }],
        despues: [{ vamos: 4, otra: 'Piensa en vestirte: medias antes de zapatos. La cuenta también tiene un orden: paréntesis, potencias, por y entre, y al final más y menos.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Antes de tocar, busca: ¿hay paréntesis? ¿potencias? Si no, la multiplicación va antes que la resta.' }] },
      7: q('Con $3 + 5 \\cdot 4 - 2$ quieres que dé 30. ¿Dónde pones el paréntesis?', [
        no('Encerrando $4 - 2$', 'Haz la cuenta completa con ese paréntesis: ¿cuánto da al final?'),
        si('Encerrando $3 + 5$'),
        no('No hace falta: ya da 30', 'Sin paréntesis va primero 5 · 4. Termina la cuenta y mira si llega a 30.'),
      ], 'Se prueba cada lugar.'),
      8: { pistas: ['Sin paréntesis la cuenta da menos. ¿Qué suma conviene hacer antes de multiplicar?'] },
      9: {
        antes: [{ elige: 'Rosa tiene $x + 7$. Tomás tiene el doble de Rosa. ¿Cómo se escribe?', opciones: [
          no('$2x + 7$', 'Ahí solo se dobló la x. ¿Tomás tiene el doble de todo lo de Rosa o solo de una parte?'),
          si('$2(x + 7)$'),
          no('$x + 14$', 'Ahí se dobló solo el 7. Prueba con x = 1: Rosa tiene 8, ¿cuánto es el doble?'),
        ], bien: 'El paréntesis importa. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como duplicar un pedido de pan con gaseosa: llegan dos panes y dos gaseosas, no dos panes y una gaseosa.' }],
      },
      10: { pistas: ['Para Iris, todo lo de Hugo va entre paréntesis.'] },
      11: q('El parqueadero ($C = 3 + 2h$) cobró 17 mil. ¿Qué deshaces primero para hallar las horas?', [
        no('Dividir entre 2', 'Lo último que hizo la máquina fue sumar 3. Al revés, ¿qué se deshace primero?'),
        si('Quitar los 3 mil'),
        no('Restar 2', 'El 2 multiplica a la h, no se suma. ¿Cuál es lo contrario de multiplicar?'),
      ], 'Al revés, lo último primero.'),
      12: { antes: [{ solo: 'cero', di: 'Prueba con varias horas: 5, 7, 9… y mira cuál da 21 mil. Luego busca el camino al revés.' }] },
      13: q('Una máquina multiplica por 4 y suma 6. Salió 38. ¿Qué entró?', [
        no('11', 'Dividir 38 entre 4 deshace primero lo que se hizo primero. ¿Qué se hizo de último?'),
        si('8'),
        no('9.5', 'No salió un número entero: señal de que el orden falló. Deshaz la suma antes.'),
      ], 'Cada operación tiene su contraria.'),
      14: { pistas: ['Primero deshaz el + 1, después el × 6.'] },
      15: {
        antes: [{ elige: 'Una balanza está derecha: $5x + 2$ pesa lo mismo que $2x + 17$. Quitas 2x solo del plato izquierdo. ¿Qué pasa?', opciones: [
          no('Sigue derecha', 'El plato izquierdo quedó más liviano y el derecho no cambió. ¿Pueden seguir pesando igual?'),
          si('Se inclina'),
          no('Sigue derecha si x vale 0', 'Eso sería un caso especial. Piensa en un número cualquiera para la x.'),
        ], bien: 'Lo mismo a los dos lados. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta 2 mil, siguen igual. Si solo uno gasta, ya no.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Primero quita una x de cada plato. Luego quita 3 de cada plato. Lo que quede se reparte.' }] },
      17: q('La balanza $2x + 7 = 13$ está nivelada. Duplicas todo lo de cada plato. ¿Cómo queda?', [
        no('Se inclina: un lado creció más', 'Duplicar lo pesado da más que duplicar lo liviano, pero aquí los dos pesan igual. ¿Siguen iguales?'),
        si('Sigue nivelada'),
        no('Se nivela solo si duplicas también la x', 'Duplicar todo el plato incluye la x. Lo importante es si hiciste lo mismo en los dos lados.'),
      ], 'La pregunta clave.'),
      19: q('En $7x - 4 = 3x + 20$, ¿qué haces primero para juntar las x?', [
        no('Sumar 3x a los dos lados', 'Sumar 3x deja 6x a la derecha. ¿Así se van las x de ese lado?'),
        si('Quitar 3x de los dos lados'),
        no('Quitar 3x solo a la derecha', 'Si cambias un solo lado, la balanza se inclina.'),
      ], 'Renglón por renglón.'),
      20: { pistas: ['Primero junta las x de un lado; luego deshaz el −2.'] },
      21: q('«El doble de un número, más 6, da 30». ¿Cuál ecuación lo dice?', [
        no('$2(x + 6) = 30$', 'Eso sería «el doble de la suma». ¿Qué se dobla aquí: el número solo o el número con el 6?'),
        si('$2x + 6 = 30$'),
        no('$x + 6 = 30 \\cdot 2$', 'El doble es del número, no del resultado. ¿A quién le toca el 2?'),
      ], 'Primero traducir.'),
      22: { pistas: ['Primero el triple del número, luego se quitan 4.'] },
      23: {
        antes: [{ elige: 'Un plan cobra 15 000 fijos y 500 por cada giga. Pagaste 22 000. ¿Cuántas gigas?', opciones: [
          no('44', 'Repartir 22 000 entre 500 olvida que los 15 000 no son gigas. ¿Qué parte pagó las gigas?'),
          no('7 000', 'Esa es la plata que pagó las gigas, no cuántas son. ¿Cuánto vale cada una?'),
          si('14'),
        ], bien: 'Lo fijo se quita primero.' }],
        despues: [{ vamos: 23, otra: 'Es como un taxi: el banderazo se paga una vez, y lo demás es cada cuadra. Para saber las cuadras, primero quitas el banderazo.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Quita primero lo fijo del total. Lo que queda son solo piezas: mira cuántas de 6 000 caben.' }] },
      25: q('¿Cuánto da $12 - 2 \\cdot 4$?', [
        no('40', 'Restar 12 − 2 primero se salta el orden. ¿Qué capa va antes?'),
        si('4'),
        no('8', 'El 2 · 4 sí va primero, pero luego hay que terminar con la resta.'),
      ], 'Es el primer error. Hay más.'),
      27: q('Domicilio de 4 000 y 2 500 por libra de arroz. El pedido costó 19 000. ¿Cuántas libras?', [
        no('7.6', 'Repartir 19 000 sin quitar el domicilio cuenta el domicilio como arroz.'),
        si('6'),
        no('15 000', 'Esa es la plata del arroz, no las libras. Falta repartir.'),
      ], 'Así lo pregunta el examen.'),
      28: { pistas: ['La inscripción se paga una sola vez.'] },
    },
    final: { elige: 'Para cerrar: un bus cobra 2 500 fijos y 300 por cada kilómetro. Un viaje costó 5 800. ¿Cuántos kilómetros fueron?', opciones: [
      no('19.3', 'Repartir todo entre 300 cuenta lo fijo como kilómetros. ¿Qué se quita primero?'),
      si('11'),
      no('3 300', 'Esa es la plata de los kilómetros. Falta saber cuántos son.'),
    ], bien: 'Escribir con letras, deshacer al revés y cuidar la balanza: ya resuelves ecuaciones.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-1.js
// Clase con tutor de icf-ma-cuentas-1 (valor posicional, el cero, la recta, comparar y redondear). Antes de cada explicación
// va una predicción con huevos, bloques y billetes; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-1'] = {
    saludo: 'Hoy vas a entender por qué un mismo 5 a veces vale cinco y a veces quinientos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 12, 13] },
    pasos: {
      0: q('¿Cuántos signos distintos crees que se necesitan para escribir todos los números que existen?', [
        no('Infinitos: uno para cada número', 'Si fuera así, nadie podría aprenderlos todos. ¿Cuántas teclas de números tiene una calculadora?'),
        si('Diez, del 0 al 9'),
        no('Nueve, del 1 al 9', 'Piensa cómo escribirías «no hay ninguno». ¿Qué signo usarías?'),
      ], 'Mira qué pasa cuando se acaban.'),
      2: q('Doña Rosa amarra sus piedritas en grupos. Para escribir números como lo hacemos, ¿de cuántas piedritas crees que es cada grupo?', [
        no('De cinco, como los dedos de una mano', 'Con grupos de cinco, ¿qué cifra pondrías cuando tienes seis sueltas? Mira cuántas cifras tenemos.'),
        si('De diez'),
        no('De cien', 'Antes de llegar a cien hay muchos números de dos cifras. ¿Qué grupo pequeño los arma?'),
      ], 'Y los grupos también se agrupan. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Cuenta primero lo grande: una caja son 10 cubetas de 10 huevos. Luego suma lo que traen las cubetas sueltas.' }] },
      4: {
        antes: [{ elige: 'En el número 352, ¿cuánto vale el 5?', opciones: [
          no('5', 'Si valiera cinco, 352 y 325 valdrían casi lo mismo. ¿En qué columna está el 5?'),
          si('50'),
          no('500', 'El que vale cientos es el que está más a la izquierda. Cuenta en qué lugar está el 5 desde la derecha.'),
        ], bien: 'El lugar manda. Míralo.' }],
        despues: [{ vamos: 4, otra: 'Piensa en billetes: un 5 en la columna de las decenas son cinco billetes de diez. El mismo papel con otro número de lugar vale distinto.' }],
      },
      6: q('En una mesa hay 1 placa de cien, ninguna barra de diez y 5 cubitos. ¿Qué número es?', [
        no('15', 'Así parecería que la placa es una barra de diez. ¿Cuánto vale la placa sola?'),
        si('105'),
        no('150', 'Los 5 cubitos son sueltos. ¿Deben ir en la columna de las decenas?'),
      ], 'Mira cómo se cuenta por tamaños.'),
      7: { pistas: ['Diez cuentas sueltas se cambian por una cuenta en la varilla de las decenas.', 'Las 15 unidades son una decena y algunas sueltas. ¿Cuántas sueltas quedan?'] },
      8: q('Quieres escribir 4 centenas y 8 unidades, sin decenas. Si no escribes nada en las decenas, ¿qué número queda?', [
        no('408, igual', 'Sin nada en medio, el 4 queda pegado al 8. ¿Cuántas cifras tiene el número entonces?'),
        si('48, otro número muy distinto'),
        no('480', 'Para eso el 8 tendría que irse a las decenas. ¿Se movió el 8 o desapareció una columna?'),
      ], 'Por eso existe el cero en medio.'),
      10: q('Te dictan «dos mil trescientos nueve». ¿Cuál es el número?', [
        no('2 39', 'Nadie nombró las decenas, pero la columna existe. ¿Qué se escribe en una columna vacía?'),
        no('20 309', 'Ese tiene cinco cifras: serían veinte mil. ¿Cuántas cifras necesita «dos mil»?'),
        si('2 309'),
      ], 'Columna por columna. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe las cuatro columnas: millares, centenas, decenas, unidades. Llena las que se nombran y mira cuál quedó vacía.' }] },
      12: q('En una recta numérica, ¿hacia dónde crecen los números?', [
        no('Hacia la izquierda', 'Piensa en una regla: el 0 está a un lado y el 30 al otro. ¿Hacia qué lado lees los números grandes?'),
        si('Hacia la derecha'),
        no('Da igual: depende de quien la dibuje', 'La recta tiene un acuerdo fijo, como leer de izquierda a derecha. Si cambiara, nadie se entendería.'),
      ]),
      14: {
        antes: [{ elige: 'Entre 0 y 400 hay 10 espacios iguales. ¿Cuánto vale cada espacio?', opciones: [
          no('10', 'Diez espacios de 10 llegarían solo a 100. ¿Alcanzan para 400?'),
          no('400', 'Ese es el total del camino, no un pedazo. ¿Entre cuántos espacios se reparte?'),
          si('40'),
        ], bien: 'Con eso se salta. Mira.' }],
        despues: [{ vamos: 14, otra: 'Es como una escalera de 10 peldaños que sube 400 cm: cada peldaño sube lo mismo, y para llegar a 280 cuentas peldaños.' }],
      },
      15: { pistas: ['Primero averigua cuánto vale un espacio: reparte 600 entre los 12.', 'Ahora cuenta cuántos de esos saltos necesitas para llegar a 450.'] },
      16: q('¿Cuál es mayor: 2 847 o 2 874?', [
        no('2 847: tiene el 8 antes', 'Los dos tienen un 8 en las centenas. Busca la primera columna donde son distintos.'),
        si('2 874'),
        no('Son iguales: tienen las mismas cifras', 'Mismas cifras en otro orden no es lo mismo. ¿352 y 253 valen igual?'),
      ], 'Se compara de izquierda a derecha.'),
      17: { pistas: ['Cuenta cuántas cifras tiene cada número: el de menos cifras es el menor.'] },
      18: q('Un producto cuesta 368 pesos y quieres decir «más o menos» con una centena. ¿Cuál escoges?', [
        no('300: la que tiene el mismo 3', 'Copiar la primera cifra no mira la distancia. ¿Cuánto le falta para cada centena?'),
        si('400'),
        no('350', 'Redondear a la centena es caer en una centena exacta. ¿350 es una centena?'),
      ], 'Mira dónde queda la mitad.'),
      20: {
        antes: [{ elige: 'Redondea 2 683 a la centena. ¿Qué queda?', opciones: [
          no('2 600', 'Cortar las últimas cifras no es redondear. ¿Ya pasó 2 683 la mitad entre las dos centenas?'),
          si('2 700'),
          no('3 000', 'Eso sería redondear a los miles. ¿Cuáles son las dos centenas que lo encierran?'),
        ], bien: 'Mira las dos vecinas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en dos paradas de bus: si ya pasaste la mitad del trayecto, te bajas en la siguiente.' }],
      },
      21: { antes: [{ solo: 'cero', di: 'Primero di cuáles dos centenas encierran 5 218. Luego busca la mitad entre ellas y mira de qué lado queda.' }] },
      22: q('Tienes 5 fichas de diez y 34 sueltas. Si cambias cada diez sueltas por una ficha de diez, ¿la cantidad total…', [
        no('aumenta, porque hay más fichas de diez', 'Entregas diez sueltas y recibes una de diez. ¿Ganaste algo en el cambio?'),
        no('disminuye, porque hay menos fichas', 'Menos fichas no es menos valor: un billete de diez mil vale lo mismo que diez de mil.'),
        si('queda igual, solo se escribe distinto'),
      ], 'Mira los cambios.'),
      24: q('Para leer 4 206 053 sin perderte, ¿cómo conviene partirlo?', [
        no('De a dos cifras desde la izquierda', 'Los nombres «mil» y «millón» aparecen cada tres lugares. ¿Por qué lado se empieza a contar?'),
        si('De a tres cifras desde la derecha'),
        no('De a tres cifras desde la izquierda', 'Desde la izquierda, el primer grupo depende de cuántas cifras haya. El final del número siempre son las unidades.'),
      ], 'Mira los grupos.'),
      26: q('Hay 3 cajas de mil tornillos, 21 bolsas de cien y 4 sueltos. ¿Cuántos tornillos son?', [
        no('3 214', 'Las 21 bolsas no son 21 centenas en una sola columna. ¿Cuánto son veinte bolsas de cien?'),
        si('5 104'),
        no('5 140', 'Los 4 sueltos son unidades. ¿En qué columna van?'),
      ], 'Por partes. Míralo.'),
      27: { pistas: ['Diez bolsas de cien forman un millar: ¿cuántos millares hay en total?'] },
      28: q('¿A cuánto redondearías 4 249 a los miles?', [
        no('5 000: el 2 está cerca del 5', 'Para los miles no importa el 2 solo: importa si el número ya pasó la mitad entre sus dos miles vecinos. ¿Dónde queda esa mitad?'),
        si('4 000'),
        no('4 200', 'Eso es redondear a la centena. A los miles solo quedan dos vecinas.'),
      ], 'Hay más trampas. Míralas.'),
      30: q('Una bodega tiene 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos?', [
        no('752', 'Ese número no tiene millares. ¿Cuántas cifras necesita uno que tenga miles?'),
        no('7 520', 'Corriste las cifras: el 5 quedó en las centenas. ¿Qué columna no se nombró?'),
        si('7 052'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 6 billetes de mil, ninguna moneda de cien, 3 de diez y 8 de un peso. ¿Cuánta plata hay?', opciones: [
      no('638', 'Así desaparecieron los miles. ¿Cuántas columnas tiene un número con millares?'),
      si('6 038'),
      no('6 380', 'Las monedas de diez quedaron en las centenas. ¿Qué columna está vacía?'),
    ], bien: 'Lugar, cero que guarda puesto y diez por diez: ya escribes cualquier cantidad.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-2.js
// Clase con tutor de icf-ma-cuentas-2 (sumar llevando, restar prestando, multiplicar por partes, dividir con residuo).
// Antes de cada explicación va una predicción con tornillos, billetes y baldosas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-2'] = {
    saludo: 'Hoy vas a entender por qué funcionan las cuatro cuentas, no solo cómo se hacen. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 11, 12] },
    pasos: {
      0: q('Tienes 8 fichas y llegan 5. Un truco para sumar sin contar con los dedos es…', [
        no('Contar las 13 desde el uno', 'Eso funciona, pero es lento. ¿Hay un número redondo cerca de 8 que ayude?'),
        si('Completar 10 primero y luego sumar lo que queda'),
        no('Restar 8 menos 5', 'Restar es quitar, y aquí llegan fichas nuevas. ¿Hay más o menos que antes?'),
      ], 'Míralo.'),
      2: q('Vas a sumar 305 y 42. ¿Cómo se escriben uno debajo del otro?', [
        no('Pegados por la izquierda', 'Así el 4 de 42 caería bajo las centenas de 305. ¿El 4 de 42 son centenas?'),
        si('Alineados por la derecha'),
        no('Da igual cómo, la suma es la misma', 'Si se corren, se suman cosas de distinto tamaño: billetes de cien con billetes de diez.'),
      ], 'Unidades con unidades. Mira.'),
      4: {
        antes: [{ elige: 'En 357 + 285, las unidades dan 7 + 5 = 12. ¿Qué se hace con ese 12?', opciones: [
          no('Se escribe 12 completo abajo', 'Una columna guarda una sola cifra. Si escribes dos, ¿dónde queda la decena?'),
          si('Se escribe 2 y se lleva 1 a las decenas'),
          no('Se escribe 1 y se lleva 2', 'Lo que se lleva es lo que formó un grupo de diez. ¿Cuántos grupos de diez hay en 12?'),
        ], bien: 'Mira toda la suma.' }],
        despues: [{ vamos: 4, otra: 'Es como pagar con monedas: si juntas doce de mil, cambias diez por un billete de diez mil y te quedan dos monedas sueltas.' }],
      },
      6: { pistas: ['Revisa cada columna: si sus cifras suman 10 o más, se lleva algo a la de la izquierda.', 'No olvides que lo que llega de la derecha también entra en la suma de la columna.'] },
      7: {
        antes: [{ elige: 'En 524 − 268, las unidades piden 4 − 8. ¿Qué se hace?', opciones: [
          no('Se resta al revés: 8 − 4', 'Darle la vuelta cambia la cuenta. ¿Quién tenía 4 y a quién le quitan 8?'),
          no('Se pone 0, porque no alcanza', 'Si pones 0, las 8 unidades nunca se quitaron. ¿De dónde podrías sacar más unidades?'),
          si('Se pide una decena prestada: quedan 14 unidades'),
        ], bien: 'Mira cómo se presta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una tienda sin monedas: para darte 8 de vuelto, el tendero cambia un billete de diez por diez monedas.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Una resta se puede pensar al revés: ¿cuánto le falta a 17 para llegar a 52? Prueba números y suma.' }] },
      9: q('41 son 4 barras de diez y 1 cubito. Rompes una barra en diez cubitos. ¿Cuánto hay ahora?', [
        no('Menos: rompiste una barra', 'La barra no se botó, se volvió cubitos. ¿Se perdió alguno?'),
        no('51: aparecieron diez cubitos más', 'Los diez cubitos salieron de la barra. ¿La barra sigue estando?'),
        si('Siguen siendo 41'),
      ], 'Prestar no cambia la cantidad. Mira.'),
      10: { pistas: ['Solo hace falta romper lo justo para poder quitar 9 cubitos.'] },
      11: q('Hay 3 filas de 6 puntos. Si giras el dibujo quedan 6 filas de 3. ¿Cuántos puntos hay ahora?', [
        no('Más, porque hay más filas', 'Girar el papel no agrega puntos. ¿Alguien dibujó alguno nuevo?'),
        si('Los mismos'),
        no('Menos, porque cada fila es más corta', 'Las filas son más cortas, pero hay más. Cuenta: ¿se borró algún punto al girar?'),
      ], 'Así se ve multiplicar.'),
      12: { antes: [{ solo: 'cero', di: 'Multiplicar es contar grupos iguales: arma una fila de 6 y sigue poniendo filas iguales hasta llegar a 24.' }] },
      13: q('No te sabes 9 · 6 de memoria. ¿Cuál truco te da el resultado?', [
        no('9 · 6 es 9 + 6', 'Sumar una vez no es repetir. ¿Cuántas veces se suma el 6?'),
        si('Sacar 10 · 6 y quitarle un 6'),
        no('Sacar 10 · 6 y quitarle un 9', 'Diez seises menos uno son nueve seises. ¿Qué se repite en la cuenta?'),
      ], 'Las tablas se arman. Mira.'),
      15: {
        antes: [{ elige: 'Hay 6 filas de 24 cuadritos. Para contar sin tabla del 24, ¿qué conviene?', opciones: [
          no('6 · 2 y 6 · 4, y pegar los resultados', 'El 2 de 24 son dos decenas, no dos unidades. ¿Cuánto vale ese 2?'),
          si('Partir el 24 en 20 y 4, multiplicar cada parte y sumar'),
          no('Sumar 6 + 24', 'Sumar una vez no cuenta las 6 filas. ¿Cuántas veces aparece el 24?'),
        ], bien: 'Mira el rectángulo partido.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar 6 almuerzos de 24 mil: pagas 6 veces 20 mil y aparte 6 veces 4 mil. Al final juntas las dos cuentas.' }],
      },
      17: q('9 estantes con 35 cajas cada uno. Partes 35 en 30 y 5. ¿Cuánto da 9 · 30?', [
        no('27', 'Eso es 9 · 3. El 30 son tres decenas: ¿qué le pasa al resultado?'),
        si('270'),
        no('39', 'Sumar 9 y 30 no repite el 30 nueve veces.'),
      ]),
      18: { pistas: ['Busca un corte donde un pedazo tenga un número redondo de columnas.'] },
      19: q('Repartes 23 dulces en 4 bolsas iguales, lo más que se pueda. ¿Qué sobra?', [
        no('Nada: 23 se divide justo entre 4', 'Prueba la tabla del 4: ¿alguna da justo 23?'),
        si('Sobran 3'),
        no('Sobran 7', 'Con 7 dulces todavía alcanza otra ronda para las 4 bolsas.'),
      ], 'Lo que sobra tiene nombre.'),
      20: { antes: [{ solo: 'cero', di: 'Reparte por rondas: un color a cada niño cuesta 3. ¿Cuántas rondas completas caben en 26?' }] },
      21: q('Tres amigos reparten 7 billetes de 10 mil y 5 de mil. Cada uno toma 2 de diez y sobra 1. ¿Qué se hace con él?', [
        no('Se lo queda el primero', 'El reparto debe ser igual para todos. ¿Cómo se podría partir ese billete?'),
        si('Se cambia por 10 billetes de mil'),
        no('Se bota del reparto', 'Esos 10 mil también son de los tres. ¿Por qué billetes se pueden cambiar?'),
      ], 'Mira cómo termina.'),
      23: q('Empacas 33 jugos de a 4. ¿Cuántos paquetes llenos salen?', [
        no('9', 'Nueve paquetes de 4 necesitan 36 jugos. ¿Tienes tantos?'),
        si('8'),
        no('7', 'Siete paquetes usan 28 y sobran 5. ¿Alcanza para otro?'),
      ], 'Sin pasarse. Míralo.'),
      25: q('Un piso de 5 filas tiene 40 baldosas. ¿Cuántas columnas tiene?', [
        no('35', 'Restar 5 no reparte las baldosas en filas. ¿Cuántas van en cada fila?'),
        no('200', 'Multiplicar daría un piso enorme. Aquí ya sabes el total y buscas un pedazo.'),
        si('8'),
      ], 'Dividir es buscar el factor que falta.'),
      27: q('Compras 3 bolsas de 12 mil y un balón de 25 mil, y pagas con 100 mil. ¿Qué haces primero?', [
        no('100 − 25', 'El balón no es lo único que pagas. ¿Qué otra cosa cuesta?'),
        si('3 · 12, lo que se repite'),
        no('12 + 25', 'Así pagarías una sola bolsa. ¿Cuántas compraste?'),
      ], 'Una cuenta a la vez. Mira.'),
      28: { pistas: ['Primero el costo de los cuadernos, luego el total, luego la devuelta.'] },
      29: {
        antes: [{ elige: '14 gorras de 23 mil. Partes 23 en 20 y 3. ¿Cuánto cuestan las 14?', opciones: [
          no('280', 'Esas son solo las 14 veces 20 mil. ¿Y los 3 mil de cada gorra?'),
          si('322'),
          no('37', 'Sumar 14 y 23 no repite el precio para cada gorra.'),
        ], bien: 'Y después, la devuelta.' }],
        despues: [{ vamos: 29, otra: 'Piensa en una fila de 14 personas pagando: primero todos dan un billete de 20 mil y después todos dan 3 mil más.' }],
      },
      30: { antes: [{ solo: 'cero', di: 'Doce son diez y dos: multiplica 35 por cada parte, suma, y luego resta ese costo de los 500.' }] },
      31: q('Alguien hizo 52 − 38 y le dio 26. ¿Qué haces para saber si está bien?', [
        no('Volver a restar igual', 'Si repites el mismo método, repites el mismo error. ¿Qué operación deshace una resta?'),
        si('Sumar 26 + 38 y ver si da 52'),
        no('Restar 52 − 26', 'Puede servir, pero es otra resta con el mismo riesgo. ¿Cuál operación es la contraria?'),
      ], 'Comprobar destapa los errores.'),
      32: { pistas: ['Comprueba cada opción con la operación contraria: la que vuelva al número de partida es la buena.'] },
      33: q('7 salones de 32 niños y hoy faltaron 15. ¿Cuántos asistieron?', [
        no('224', 'Esos son todos los niños. ¿Ya quitaste los que no fueron?'),
        si('209'),
        no('239', 'Los que faltaron no se suman. ¿Vinieron o no?'),
      ], 'Así lo pregunta el examen.'),
      34: { pistas: ['Primero cuenta todos los puestos de los 6 viajes.'] },
    },
    final: { elige: 'Para cerrar: 5 cajas de 48 lápices se reparten entre 6 salones. ¿Cuántos lápices recibe cada salón?', opciones: [
      no('59', 'Sumar 5, 48 y 6 no cuenta grupos ni reparte. ¿Cuántos lápices hay en total?'),
      si('40'),
      no('240', 'Ese es el total de lápices. Falta repartirlos entre los salones.'),
    ], bien: 'Multiplicar junta grupos, dividir reparte y comprobar te cuida.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-3.js
// Clase con tutor de icf-ma-cuentas-3 (múltiplos, divisores, primos, mcm y mcd). Antes de cada explicación va una
// predicción con tapas, conejos, campanas y varillas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-3'] = {
    saludo: 'Hoy vas a descubrir qué números se reparten sin que sobre nada y cuándo dos cosas que se repiten vuelven a coincidir. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Tienes 10 tapas. ¿En filas de cuántas quedan todas las filas completas?', [
        no('De a 3', 'Prueba: 3, 6, 9… ¿qué pasa con la tapa que queda?'),
        si('De a 5'),
        no('De a 4', 'Dos filas de 4 son 8. ¿Alcanzan las 2 que quedan para otra fila?'),
      ], 'Mira qué pasa con cada ancho.'),
      2: q('Repartes 22 entre 5 grupos. ¿Es una división exacta?', [
        no('Sí, a cada uno le tocan 4', 'A cada grupo le tocan 4, sí. Pero 5 por 4 son 20: ¿qué pasó con los otros dos?'),
        si('No, sobran 2'),
        no('Sí, porque 22 es par', 'Ser par sirve para repartir entre 2, no entre 5. Mira la tabla del 5.'),
      ]),
      3: { antes: [{ solo: 'cero', di: 'Prueba anchos de fila mayores que 5, uno a uno: 6, 7, 8… y mira con cuál no sobra ningún tornillo.' }] },
      4: q('Saltas de 5 en 5 desde el 0. ¿Hasta dónde llegan esos saltos?', [
        no('Hasta el 50, donde acaba la tabla', 'La tabla del colegio para en 10 veces, pero tú puedes seguir saltando. ¿Hay un último salto?'),
        si('No se acaban nunca'),
        no('Hasta el 25, cinco veces cinco', 'Nada te obliga a parar en cinco saltos. ¿Qué pasa si das uno más?'),
      ], 'Esos lugares tienen nombre.'),
      6: {
        antes: [{ elige: 'Con 12 puntos, ¿cuál de estos anchos de fila **no** sirve para acomodarlos sin sobrante?', opciones: [
          no('4', 'Cuenta: 4, 8, 12. ¿Sobró alguno?'),
          no('6', 'Dos filas de 6, ¿cuántos puntos usan?'),
          si('5'),
        ], bien: 'Míralo con los puntos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una bandeja de 12 huevos: se puede empacar en cajitas de 2, 3, 4 o 6 sin que quede ninguno suelto, pero no de a 5.' }],
      },
      8: q('Buscas los divisores de 28 probando en orden: 1, 2, 3… ¿Cuándo puedes parar?', [
        no('Hasta llegar al 28', 'Funciona, pero hay atajo: cada ancho que sirve trae su pareja. ¿Cuándo empiezan a repetirse?'),
        si('Cuando las parejas empiezan a repetirse al revés'),
        no('En el 10, porque nadie pasa de ahí', 'El 14 también divide a 28. ¿Qué número lo trajo como pareja?'),
      ], 'Mira las parejas.'),
      9: { pistas: ['Cada pareja multiplica 32. Si un lado es 2, ¿cuánto falta para el otro?'] },
      10: q('Un conejo salta de 4 en 4 y otro de 10 en 10, desde el 0. ¿Dónde caen juntos por primera vez?', [
        no('En el 40, que es 4 · 10', 'Ahí coinciden, sí. Pero antes de eso, ¿hay algún número en las dos listas?'),
        no('En el 14, que es 4 + 10', 'Sumar no es saltar. ¿Algún conejo cae en el 14?'),
        si('En el 20'),
      ], 'Mira las dos listas.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe la tabla del 6 y la del 9 una al lado de la otra. El primer número que aparece en las dos es la respuesta.' }] },
      12: {
        antes: [{ elige: '¿Cómo sabes, sin dividir, si 372 se divide exacto entre 3?', opciones: [
          no('Mirando si termina en 3', 'El 13 termina en 3 y no está en la tabla del 3. La última cifra no decide aquí.'),
          si('Sumando sus cifras'),
          no('Mirando si es impar', 'El 372 es par y aun así puede ir en la tabla del 3. Ser impar no tiene que ver.'),
        ], bien: 'Hay una regla para cada uno.' }],
        despues: [{ vamos: 12, otra: 'Es como revisar una placa de carro: para el 2, el 5 y el 10 basta mirar el último número; para el 3 y el 9 hay que sumar todos.' }],
      },
      13: { pistas: ['Para el 2 y el 5 mira la última cifra; para el 3 suma todas.'] },
      14: q('Con 7 puntos, ¿cuántos rectángulos distintos puedes armar?', [
        no('Muchos, como con el 12', 'Prueba filas de 2, de 3, de 4… ¿alguna queda completa?'),
        si('Solo una fila larga, de 7'),
        no('Ninguno', 'Una sola fila de 7 también cuenta como rectángulo delgado.'),
      ], 'Esos números son especiales.'),
      15: { antes: [{ solo: 'cero', di: 'Para cada número, prueba si está en la tabla del 2, del 3 o del 5. Si está en alguna, se parte.' }] },
      16: q('Para hallar los primos hasta 30 se tachan múltiplos. ¿Se tacha también el 2?', [
        no('Sí, es múltiplo de 2', 'El 2 tiene solo dos divisores: el 1 y él mismo. ¿Qué tipo de número es?'),
        si('No: se tachan sus múltiplos, no él'),
        no('Sí, porque es par', 'Ser par significa estar en la tabla del 2. ¿Qué otros divisores tiene el 2?'),
      ], 'Mira la criba.'),
      17: { pistas: ['Los pares y los terminados en 5 ya caen. Revisa los otros con la tabla del 3 y del 7.'] },
      18: {
        antes: [{ elige: 'Partes el 90 en primos: 90 = 2 · 45. ¿Ya terminaste?', opciones: [
          no('Sí, ya tiene dos factores', 'Dos factores no bastan: todos deben ser primos. ¿Lo es el 45?'),
          si('No, el 45 todavía se parte'),
          no('No, falta partir el 2', 'El 2 solo se divide entre 1 y 2. ¿Se puede partir más?'),
        ], bien: 'Mira el árbol.' }],
        despues: [{ vamos: 18, otra: 'Es como desarmar un juguete de bloques: sigues hasta que cada pieza ya no se puede separar. Esas piezas son los primos.' }],
      },
      20: q('Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12, 18… ¿Cuál es el primero que comparten?', [
        no('24', 'Lo comparten, pero hay uno antes. Mira bien las dos listas.'),
        si('12'),
        no('2', 'Ese divide a los dos, pero no está en sus tablas. ¿Es múltiplo o divisor?'),
      ], 'Y los divisores también se comparten.'),
      22: q('Varillas de 18 y 24 cm se cortan en trozos iguales, sin sobrante y lo más largos posible. ¿De cuánto es cada trozo?', [
        no('8 cm', 'En la de 24 sirve. Prueba en la de 18: ¿cuánto sobra?'),
        si('6 cm'),
        no('72 cm', 'Un trozo no puede ser más largo que la varilla. ¿Buscas algo que cabe o algo que contiene?'),
      ], 'Mira cada largo.'),
      23: { antes: [{ solo: 'cero', di: 'El trozo tiene que caber exacto en 20 y en 30. Escribe los divisores de cada uno y busca el mayor que se repite.' }] },
      24: q('De 28 = 4 · 7, ¿cuál frase es cierta?', [
        no('4 es múltiplo de 28', 'Los múltiplos de 28 son 28, 56, 84… ¿Aparece el 4 ahí?'),
        si('28 es múltiplo de 4'),
        no('28 es divisor de 7', 'Un divisor parte al número sin sobrar. ¿Puedes repartir 7 en grupos de 28?'),
      ], 'Son las dos caras de una cuenta.'),
      26: {
        antes: [{ elige: 'Una campana suena cada 4 minutos y otra cada 14. Sonaron juntas. ¿Cuándo vuelven a sonar juntas?', opciones: [
          no('A los 56 minutos', 'A los 56 coinciden, pero antes ya lo hicieron. Revisa las dos listas.'),
          si('A los 28 minutos'),
          no('A los 2 minutos', 'El 2 divide a los dos, pero ninguna campana suena a los 2 minutos.'),
        ], bien: 'Mira las listas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos que trotan en una pista: uno da la vuelta en 4 minutos y otro en 14. Se vuelven a cruzar en la salida cuando los dos completan vueltas justas.' }],
      },
      27: { pistas: ['Escribe la lista de 15 en 15 y revisa cuál está también en la tabla del 9.'] },
      28: q('¿Es primo el 9?', [
        no('Sí, porque es impar', 'Ser impar solo dice que no está en la tabla del 2. Prueba otras tablas.'),
        no('Sí, porque no se parte por 2', 'Ese es solo el primer divisor a probar. Sigue con el siguiente primo.'),
        si('No: se parte en 3 filas de 3'),
      ], 'Hay más trampas.'),
      30: q('Un bus pasa cada 8 minutos y otro cada 12. Pasan juntos a las 6:00. ¿Cuándo coinciden otra vez?', [
        no('A las 6:20', 'Sumar 8 y 12 no busca coincidencias. ¿Algún bus pasa a los 20 minutos?'),
        no('A las 6:04', 'El 4 divide a los dos, pero a los 4 minutos no ha pasado ningún bus.'),
        si('A las 6:24'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['El número de estuches debe partir exacto a los dos totales. Busca el mayor.'] },
    },
    final: { elige: 'Para cerrar: tienes 30 galletas y 45 chocolatinas para armar bolsas iguales sin que sobre nada. ¿Cuántas bolsas, como máximo?', opciones: [
      no('90', 'Eso es un múltiplo: las bolsas no pueden ser más que las galletas. ¿Coincidir o repartir?'),
      si('15'),
      no('5', 'Con 5 bolsas sí se reparte, pero se pueden hacer más. Busca el mayor que parte a los dos.'),
    ], bien: 'Coincidir pide múltiplos; repartir sin sobras, divisores.' },
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-1.js
// Clase con tutor de icf-ma-curvas-1 (la parábola: x², simetría, ceros como producto, máximo o mínimo, tiempo o altura y
// lectura de gráficas). Las preguntas usan chorros de agua, balones y piedras que se lanzan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-1'] = {
    saludo: 'Hoy vas a entender la curva que hace un balón en el aire: dónde sale, dónde cae y qué tan alto llega. Yo pregunto y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $y = x^2$, ¿cuánto vale y cuando $x = -2$?', [
        no('$-4$', 'Menos por menos, ¿qué signo da? Multiplica $-2$ por $-2$ con cuidado.'),
        si('4'),
        no('$-2$', 'Elevar al cuadrado es multiplicar el número por sí mismo, no dejarlo igual.'),
      ], 'Mira los saltos de la curva.'),
      1: q('En la recta $y = 2x$ cada paso sube 2. En $y = x^2$, de 0 a 1 sube 1 y de 1 a 2 sube 3. ¿Y de 2 a 3?', [
        no('Sube 3 otra vez', 'Si subiera siempre lo mismo, sería una recta. ¿Cuánto es 3 al cuadrado menos 2 al cuadrado?'),
        si('Sube 5'),
        no('Sube 9', 'El 9 es la altura en x = 3, no el salto. ¿Cuánto subió desde la altura anterior?'),
      ], 'Por eso se curva. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica el número por sí mismo. Con un negativo, menos por menos da más.' }] },
      3: {
        antes: [{ elige: 'Un chorro de agua sale en x = 2 y cae en x = 10. ¿Dónde está el punto más alto?', opciones: [
          no('En x = 10, donde termina', 'En x = 10 el agua ya está en el suelo. ¿Está ahí lo más alto?'),
          si('En x = 6'),
          no('En x = 5, la mitad de 10', 'El chorro no sale del 0, sale del 2. ¿Cuál es la mitad entre la salida y la caída?'),
        ], bien: 'La curva es un espejo. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos viven en las calles 2 y 10 y se encuentran a mitad de camino, se ven en la calle que está justo entre los dos: así se halla el eje.' }],
      },
      4: { pistas: ['El punto más alto queda justo entre la salida y la caída.', 'Suma 1 y 7 y parte entre dos.'] },
      5: q('Una curva vale $(x - 3)(x - 4)$. ¿Cuándo vale cero?', [
        no('Cuando x vale 12', 'Doce es lo que dan 3 por 4, pero reemplaza 12 en los paréntesis: ¿alguno da cero?'),
        no('Cuando x vale −3 o −4', 'Reemplaza −3 en $x - 3$: ¿da cero? Cuida el signo.'),
        si('Cuando x vale 3 o 4'),
      ], 'Un producto es cero si un factor es cero. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: 'Iguala cada paréntesis a cero por separado. Cuidado: $x + 5$ se anula con un número negativo.' }],
        pistas: ['¿Qué número hace cero a $x - 2$?', '¿Y qué número hace cero a $x + 5$?'],
      },
      7: q('¿Cómo sabes si una parábola tiene máximo o mínimo?', [
        no('Por el número suelto del final', 'El número suelto dice dónde corta el eje y. ¿Qué término decide hacia dónde abre?'),
        si('Por el signo del término con x²'),
        no('Por cuántos ceros tiene', 'Una parábola con dos ceros puede abrir hacia arriba o hacia abajo. Busca otro detalle.'),
      ], 'Mira cómo abre.'),
      8: { pistas: ['Busca el término con x².', '¿Cuál tiene un menos delante de x²?'] },
      9: {
        antes: [{ elige: 'Un balón sigue $h = -t^2 + 8t$ y cae a los 8 s. Te piden la **altura máxima**. ¿Qué haces?', opciones: [
          no('Respondo 4', 'El 4 sale de la mitad del tiempo: está en segundos. ¿Te piden un tiempo o una altura?'),
          no('Respondo 8', 'Ese es cuándo cae. La altura máxima pasa antes. ¿En qué momento está arriba?'),
          si('Reemplazo la mitad del tiempo en la fórmula'),
        ], bien: 'Mira las tres preguntas de la misma curva.' }],
        despues: [{ vamos: 9, otra: 'Es como un viaje de ida y vuelta: el «cuándo» del punto más lejano lo da el reloj; el «qué tan lejos» lo dice el mapa. Son dos datos distintos.' }],
      },
      10: { pistas: ['Saca primero los ceros: $t$ por algo igual a cero.', 'En la mitad de los ceros, reemplaza para hallar la altura.'] },
      11: q('Una piedra se lanza hacia arriba desde un puente de 15 m. ¿Dónde empieza su gráfica de altura?', [
        no('En cero', 'Al lanzarla, ¿la piedra está en el suelo o arriba del puente?'),
        si('En 15'),
        no('En el punto más alto', 'Al principio todavía no ha subido. ¿Dónde está en el instante cero?'),
      ], 'Mira cómo se descartan las gráficas.'),
      12: { pistas: ['¿Desde qué altura despega?', '¿Sube o baja primero? ¿Dónde termina?'] },
      13: {
        antes: [{ solo: 'cero', di: 'Saca $-5t$ como factor común para hallar los ceros. El punto más alto está en la mitad de los ceros.' }],
        pistas: ['Factoriza: $-5t(t - 6)$.', 'La mitad entre 0 y 6 es el instante del punto más alto.'],
      },
      14: q('Una parábola abre hacia arriba y su vértice está a altura 1. ¿Qué alturas alcanza?', [
        no('Todas, también por debajo de 1', 'Si abre hacia arriba, el vértice es el punto más bajo. ¿Puede bajar de ahí?'),
        si('De 1 hacia arriba'),
        no('Solo la altura 1', 'Desde el vértice la curva sube por los dos lados. ¿Se queda en una sola altura?'),
      ], 'Eso es el rango.'),
    },
    final: { elige: 'Para cerrar: un clavadista sigue $h = -t^2 + 6t$. Te preguntan **cuándo** está más alto. ¿Qué respondes?', opciones: [
      no('A los 9 m', 'Esa es la altura, no el momento. Te preguntan cuándo, en segundos.'),
      si('A los 3 segundos'),
      no('A los 6 segundos', 'A los 6 vuelve a la altura cero. Lo más alto está en el medio.'),
    ], bien: 'Ceros, mitad y reemplazo, y mirar qué piden: ya lees parábolas.' },
    nota: 'Las curvas de los lanzamientos ignoran el aire; con viento o resistencia, el camino real deja de ser una parábola perfecta.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-2.js
// Clase con tutor de icf-ma-curvas-2 (exponenciales y logaritmos: potencias, multiplicar por lo mismo, decaimiento, el
// logaritmo como exponente y distinguir lineal de exponencial). Las preguntas usan bacterias, medicamentos y videos virales.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-2'] = {
    saludo: 'Hoy vas a entender lo que crece multiplicando: bacterias, videos virales, deudas. Al principio parece poco y luego se dispara. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una bacteria se parte en dos cada hora. ¿Cuántas hay a la hora 3?', [
        no('6', 'Eso sería sumar 2 cada hora. Pero cada bacteria se parte: ¿se suma o se multiplica?'),
        si('8'),
        no('3', 'A la hora 1 ya hay 2. ¿Cuántas habrá cuando cada una se vuelva a partir?'),
      ], 'Eso es una potencia. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica 3 por 3, y otra vez por 3, contando cuántas veces lo haces hasta llegar a 243.' }] },
      3: {
        antes: [{ elige: 'Empiezas con 4 y cada paso duplica. Al principio va 4, 8, 16… ¿Cómo sigue la gráfica?', opciones: [
          no('Como una recta que sube parejo', 'Una recta suma lo mismo cada paso. Aquí, ¿cuánto suma en cada paso?'),
          si('Cada vez sube más rápido'),
          no('Sube y luego se aplana', 'Duplicar algo grande da un salto aún más grande. ¿Por qué se frenaría?'),
        ], bien: 'Mira cómo se dispara.' }],
        despues: [{ vamos: 3, otra: 'Un rumor: tú se lo cuentas a dos, cada uno a otros dos, y así. Al principio lo saben pocos; en pocas rondas lo sabe todo el colegio.' }],
      },
      4: { pistas: ['Cualquier número elevado a 0 da 1.', 'Para x = 2, multiplica 5 por 3 dos veces.'] },
      5: q('Hay 128 gramos y cada hora queda la mitad. ¿Llega a cero algún día?', [
        no('Sí, a las 128 horas', 'Eso sería quitar un gramo por hora. Aquí, ¿se quita lo mismo o la mitad de lo que hay?'),
        si('No: se acerca a cero sin llegar'),
        no('Sí, a las 2 horas', 'A las 2 horas queda la mitad de la mitad. ¿Eso es cero?'),
      ], 'Mira cómo baja.'),
      6: {
        antes: [{ solo: 'cero', di: 'Cada hora queda el 75 % de lo que había: siempre se pierde una cuarta parte de lo que hay ahora, no de los 60 mg.' }],
        pistas: ['Fíjate cuánto baja en la primera hora y cuánto en la última.', 'Cada hora se pierde un cuarto de lo que queda: ¿llega a cero?'],
      },
      7: {
        antes: [{ elige: '¿A qué exponente hay que elevar 2 para que dé 8?', opciones: [
          no('4', 'Ocho entre dos es cuatro, pero aquí no se divide. Multiplica 2 por sí mismo y cuenta las veces.'),
          si('3'),
          no('6', 'Dos por tres es seis, pero el exponente no multiplica a la base: cuenta cuántas veces se repite.'),
        ], bien: 'Esa pregunta es el logaritmo. Mira.' }],
        despues: [{ vamos: 7, otra: 'El logaritmo es como preguntar «¿cuántas veces doblé esta hoja?» mirando cuántas capas tiene. Cuenta los dobleces, no las capas.' }],
      },
      8: { pistas: ['Cada salto multiplica por 10: 10, 100, 1 000…', 'Cuenta los ceros de 100 000.'] },
      9: q('Dos tablas empiezan en 3 y siguen en 6. ¿Cómo sabes cuál es exponencial?', [
        no('Miro cuál tiene números más grandes', 'Al principio son iguales. Necesitas una prueba que funcione desde el comienzo.'),
        si('Divido cada dato entre el anterior'),
        no('Resto los datos seguidos', 'Restar sirve para reconocer la lineal. Para la que multiplica, ¿qué operación usarías?'),
      ], 'Mira las dos pruebas.'),
      10: { pistas: ['Divide cada número entre el anterior.', 'La exponencial da siempre el mismo cociente.'] },
      11: q('Un lago tiene 400 peces y pierde el 25 % cada año. ¿Qué número va en la base?', [
        no('0.25', 'El 0.25 es lo que se pierde. La base multiplica lo que hay: ¿qué parte queda?'),
        si('0.75'),
        no('1.25', 'Más de 1 haría crecer la población. ¿Los peces aumentan o disminuyen?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pierde el 15 %: ¿qué porcentaje queda?', 'Ese porcentaje, como decimal, va en la base.'] },
      13: { pistas: ['Multiplica por 3 cada día: 300, …', 'Detente en el primer día que pase de 2 500.'] },
      14: q('Un cultivo se duplica cada día y otro suma lo mismo cada día. Empiezan parecido. ¿Qué pasa con el tiempo?', [
        no('El que suma siempre va adelante', 'Al principio puede ir adelante, pero duplicar algo grande da saltos enormes. ¿Qué pasa después?'),
        si('El que se duplica termina pasándolo'),
        no('Van iguales para siempre', 'Uno sube en escalones iguales y el otro en escalones que crecen. ¿Pueden ir siempre juntos?'),
      ], 'Así se reconoce en los datos.'),
    },
    final: { elige: 'Para cerrar: un celular de 2 millones pierde el 30 % de su valor cada año. ¿Qué expresión da su valor tras t años?', opciones: [
      no('$2 \\cdot 0.3^t$', 'El 0.3 es lo que pierde. Multiplica por lo que conserva cada año.'),
      si('$2 \\cdot 0.7^t$'),
      no('$2 - 0.3t$', 'Restar lo mismo cada año sería una recta. Aquí pierde un porcentaje de lo que vale ahora.'),
    ], bien: 'Multiplicar por lo mismo, poner en la base lo que queda: ya reconoces una exponencial.' },
    nota: 'Las bacterias no se duplican para siempre: se les acaba el espacio o la comida. El modelo exponencial sirve solo por un tiempo.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-3.js
// Clase con tutor de icf-ma-curvas-3 (funciones periódicas: periodo, línea media, amplitud y seno).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-3'] = {
    saludo: 'Hoy vas a entender las cosas que se repiten: una noria, una marea, una luz que titila. Con tres números las describes todas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una cabina gira en una noria de 10 m de radio. Cuando el radio forma 30° con la horizontal, ¿a qué altura está sobre el centro?', [
        no('A 10 m', 'Esa sería la altura en lo más alto, con el radio de pie. A 30° el radio va bastante inclinado.'),
        si('A 5 m: el radio por el seno de 30°'),
        no('A 30 m', 'Los grados no son metros. Y la cabina nunca se aleja del centro más que el radio, ¿cierto?'),
      ], 'Mira cómo la altura sale del seno.'),
      2: { antes: [{ solo: 'cero', di: 'Primero ubica el centro a 7 m. Estar a 1 m del suelo es estar 6 m **por debajo** del centro: justo un radio.' }],
        pistas: ['¿Cuánto hay que bajar desde 7 m para llegar a 1 m?', 'Si bajas un radio entero desde el centro, la cabina queda en el punto más bajo.'] },
      3: q('Una luz sube y baja de brillo una y otra vez. ¿Cómo medirías cuánto tarda en repetirse?', [
        no('De una cresta al valle siguiente', 'Del alto al bajo la luz todavía no ha vuelto a empezar. ¿Ya hizo el ciclo completo?'),
        si('De una cresta a la cresta siguiente'),
        no('Desde el cero hasta la primera cresta', 'Ese tramo es apenas un pedazo del ciclo. Falta que baje y vuelva a subir.'),
      ], 'Eso es el periodo. Mira.'),
      5: {
        antes: [{ elige: 'Un nivel de agua va de 2 a 10. ¿Cuánto mide su amplitud?', opciones: [
          no('8: de 2 a 10', 'Esa es la distancia del mínimo al máximo. La amplitud se mide desde el centro, no desde el fondo.'),
          si('4: de la línea media al máximo'),
          no('6: donde está el centro', 'Ese número dice dónde queda la línea media, no cuánto se aleja de ella. Mide desde ahí hasta arriba.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un columpio: la amplitud es cuánto se aleja del punto donde cuelga quieto, no todo el arco de un lado al otro.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Primero la línea media: la mitad entre el mínimo y el máximo. Luego cuenta cuánto falta desde ahí hasta la cresta.' }],
        pistas: ['Suma 4 y 20 y parte entre dos para el centro.', 'Del centro a 20, ¿cuánto hay? Esa distancia cabe dos veces en el recorrido total.'] },
      7: q('Un punto gira en un círculo de radio 1. Su altura es el seno. ¿Hasta dónde puede llegar esa altura?', [
        no('Hasta 360', 'Eso son los grados de la vuelta, no la altura. ¿Puede subir más alto que el borde del círculo?'),
        si('Entre −1 y 1'),
        no('De 0 a 1, nunca negativa', 'Cuando el punto pasa por debajo del centro, ¿su altura sigue siendo positiva?'),
      ], 'Mira cómo sube y baja.'),
      9: {
        antes: [{ elige: 'La marea marca 3, 5, 3, 1 y 3 m, cada tres horas. ¿Cuál es su periodo?', opciones: [
          no('6 horas', 'En 6 horas va de lo alto a lo bajo, pero aún no ha vuelto a lo alto. ¿Ya se repitió?'),
          si('12 horas'),
          no('3 horas', 'Ese es el tiempo entre dos lecturas de la tabla, no lo que tarda el agua en repetirse.'),
        ], bien: 'Mira cómo salen las tres cosas.' }],
        despues: [{ vamos: 9, otra: 'Es como un reloj de péndulo: ir de un lado al otro es media oscilación; ida y vuelta es el periodo.' }],
      },
      10: { pistas: ['La cresta queda una amplitud arriba del centro: halla el centro entre 3 y 9.', 'Sale del centro subiendo: llega arriba a un cuarto del periodo. ¿Cuánto es un cuarto de 12 s?'] },
      11: q('Un cuarto frío va de −4 °C a 6 °C. ¿Dónde queda su línea media?', [
        no('En 5 °C', 'Esa es la mitad del recorrido, no el punto del medio. Ubica la mitad entre las dos temperaturas.'),
        no('En 10 °C', 'Ese es el recorrido total, y queda por encima del máximo. La línea media va entre el mínimo y el máximo.'),
        si('En 1 °C'),
      ], 'Ahora revisa cada opción con eso.'),
      12: { pistas: ['La mitad entre 20 y 80 es el centro.', 'Busca la expresión con ese centro, la distancia al 80 como amplitud y que se repita cada 2 s.'] },
      14: q('Una onda va de 4 a 14 una y otra vez. ¿Qué alturas toma?', [
        no('Solo 4 y 14', 'Para ir de abajo a arriba pasa por todas las alturas del camino, ¿o salta?'),
        si('Todas las alturas de 4 a 14'),
        no('Todas desde 0 hasta 14', 'Nunca baja de 4. ¿Por qué incluirías alturas donde no llega?'),
      ], 'Eso se llama rango. Mira.'),
    },
    final: { elige: 'Para cerrar: una rueda de chicago lleva tu cabina entre 2 m y 42 m del suelo y da una vuelta cada 10 minutos. ¿Qué describe mejor su altura?', opciones: [
      no('Centro 22, amplitud 40, periodo 10', 'El 40 es todo el recorrido de abajo a arriba. ¿Desde dónde se mide la amplitud?'),
      no('Centro 20, amplitud 20, periodo 5', 'Revisa el centro: la mitad entre 2 y 42. Y en 5 minutos va solo media vuelta.'),
      si('Centro 22, amplitud 20, periodo 10'),
    ], bien: 'Centro a la mitad, amplitud desde el centro y periodo de cresta a cresta: ya lees cualquier vaivén.' },
    nota: 'Las mareas reales no son ondas perfectas: el modelo con seno es una aproximación útil.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-4.js
// Clase con tutor de icf-ma-curvas-4 (funciones: una salida por entrada, dominio, rango y cortes con los ejes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-4'] = {
    saludo: 'Hoy vas a ver una función como una máquina: entra un número y sale otro. Vas a saber qué puede entrar, qué puede salir y dónde corta los ejes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una máquina tiene la regla «sumar tres». Si le entra un 2, ¿qué sale?', [
        no('Sale 6', 'Eso sería multiplicar por tres. La regla dice sumar: ¿qué es 2 más 3?'),
        si('Sale 5'),
        no('Sale 3', 'El 3 es lo que la regla añade, no el resultado. Falta juntarlo con lo que entró.'),
      ], 'Mira cómo esa pareja se vuelve un punto.'),
      2: { antes: [{ solo: 'cero', di: '«El triple más dos» quiere decir: multiplica la entrada por 3 y luego súmale 2. Hazlo con cada entrada por separado.' }] },
      3: q('A una máquina le entra el 3 y a veces sale 7, a veces sale 9. ¿Es una función?', [
        no('Sí, mientras salga algo', 'Si le pides a una calculadora 3 × 2, ¿aceptarías que a veces diga 6 y a veces 8?'),
        si('No: una entrada no puede dar dos salidas'),
        no('Sí, si las dos salidas son impares', 'Que sean impares no importa. Lo que importa es cuántas salidas tiene la misma entrada.'),
      ], 'Mira la regla con calma.'),
      5: {
        antes: [{ elige: '¿Cuál de estas entradas **no** puede entrar en y = 1 ÷ x?', opciones: [
          no('Un número negativo', 'Prueba con −2: ¿puedes partir 1 entre −2? Da un número, aunque sea negativo.'),
          no('Un decimal como 0.5', 'Partir 1 entre 0.5 da un número normal. Busca una división que no se pueda hacer.'),
          si('El cero'),
        ], bien: 'Mira qué más pone límites.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una taquilla de cine: el dominio son los pedidos que acepta (no media boleta ni menos dos) y el rango, lo que puede cobrar.' }],
      },
      6: { pistas: ['¿Qué valor de x hace que lo de abajo, x − 3, valga cero?', 'Prueba entradas cerca de ella: ¿cuál deja la división sin poderse hacer?'] },
      7: q('La recta y = 2x − 10 corta el eje y. ¿Cuánto vale x en ese punto?', [
        no('Vale lo mismo que y', 'Sobre el eje vertical no te has movido nada a los lados. ¿Qué número dice «nada a los lados»?'),
        si('x vale 0'),
        no('Vale 10', 'El 10 está en la fórmula, pero no dice dónde estás. ¿Cuánto te corres a la derecha para estar sobre el eje y?'),
      ], 'Mira las dos cuentas, una por eje.'),
      8: { antes: [{ solo: 'cero', di: 'Dos cuentas: para el eje y pon x = 0; para el eje x pon y = 0 y despeja.' }],
        pistas: ['Con x = 0, ¿cuánto da 2 · 0 − 6?', 'Para el otro corte: 2x − 6 = 0. ¿Qué número por 2 da 6?'] },
      9: {
        antes: [{ elige: 'Un tanque de 500 L pierde 25 L por minuto. ¿Cuánto tarda en vaciarse?', opciones: [
          no('475 minutos', 'Restar te dice cuánto queda tras un minuto, no cuántos minutos caben. ¿Cuántas veces cabe 25 en 500?'),
          si('20 minutos'),
          no('Nunca se vacía', 'Si sale agua cada minuto y no entra, en algún momento se acaba. ¿Cuándo?'),
        ], bien: 'Mira qué dominio y qué rango deja eso.' }],
        despues: [{ vamos: 9, otra: 'Como la batería del celular: el dominio es cuánto tiempo dura prendido y el rango, los porcentajes que va mostrando.' }],
      },
      10: { pistas: ['¿Cuántas horas de 6 % caben en el 90 %?', 'Cuando la batería llega a 0 % ya no hay más horas: ahí acaba el dominio.'] },
      11: q('Para f(x) = (x − 1)(x − 5), ¿dónde corta el eje y?', [
        no('En 1 y en 5', 'Esos salen poniendo y = 0: son los cortes con el eje x. Para el eje y, ¿qué letra vale cero?'),
        no('En −4, el punto más bajo', 'El punto más bajo está en x = 3, no sobre el eje y. Pon la entrada que te deja sobre ese eje.'),
        si('En 5, al poner x = 0'),
      ], 'Ahora revisa las opciones con eso.'),
      12: { pistas: ['Calcula g(0) y g(10): son los bordes de lo que sale.', 'Busca también qué x da g igual a cero: 2x − 8 = 0.'] },
      13: { pistas: ['El menor cobro es con 0 km y el mayor con 30 km.', 'El rango va en miles de pesos, no en kilómetros.'] },
      14: q('Una gráfica de barras muestra visitas a una biblioteca de lunes a viernes. ¿Qué es el dominio?', [
        no('Las alturas de las barras', 'Las alturas son lo que salió en cada día. ¿Qué es lo que «entra» en esta gráfica?'),
        si('Los días de lunes a viernes'),
        no('El número total de visitas', 'Eso es una suma de salidas. El dominio es lo que se midió, abajo en el eje.'),
      ], 'Mira cómo se lee.'),
    },
    final: { elige: 'Para cerrar: un ascensor sube 3 m por segundo desde el piso de 0 m, durante 10 s. ¿Cuál es el rango de su altura?', opciones: [
      no('De 0 a 10', 'Eso son los segundos: el dominio. El rango va en metros, lo que sale.'),
      si('De 0 a 30 metros'),
      no('Solo 30 metros', 'Antes de llegar arriba pasa por todas las alturas del camino. ¿Desde dónde arranca?'),
    ], bien: 'Una salida por entrada, dominio lo que entra y rango lo que sale: ya lees cualquier función.' },
    nota: 'Las funciones de los problemas son modelos: valen solo dentro del dominio que tiene sentido en el contexto.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-1.js
// Clase con tutor de icf-ma-datos-1 (tablas, gráficas de barras y de línea, cambio porcentual y torta).
// Antes de cada explicación va una predicción con huevos, lluvias, visitas y cafeterías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-1'] = {
    saludo: 'Hoy vas a leer tablas y gráficas sin dejarte engañar: escala, cambios y tortas. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Hay 12 mangos y se reparten entre 4 personas por igual. ¿Qué signo describe eso?', [
        no('El −, porque se quitan', 'Quitar sería que algunos se van y el resto queda. Aquí todos se entregan en partes iguales.'),
        si('El ÷, porque se reparten'),
        no('El ·, porque son 4 personas', 'El punto repite grupos para juntar más. Aquí se parte un total, no se agranda.'),
      ], 'Mira cada signo.'),
      3: q('En una gráfica de barras, ¿cómo sabes cuánto vale una barra?', [
        no('Por lo ancha que es', 'Todas las barras suelen tener el mismo ancho. ¿Qué cambia de una a otra?'),
        si('Siguiendo su punta hasta el eje'),
        no('Contando las rayas sin mirar los números', 'Si las rayas van de 10 en 10, contar rayas no da el valor. ¿Dónde se ven los números?'),
      ], 'Mira las partes.'),
      4: { antes: [{ solo: 'cero', di: 'Busca en el eje el número de cada dato y lleva la punta de su barra hasta esa altura.' }] },
      5: q('¿Dónde está la piña vendida el martes en una tabla de días y frutas?', [
        no('Al final de la columna de la piña', 'Al final suele ir el total. Busca el día también.'),
        si('Donde se cruzan la fila del martes y la columna de la piña'),
        no('En la primera casilla de la fila del martes', 'Esa casilla es de otra fruta. ¿Qué columna es la de la piña?'),
      ], 'Como un casillero.'),
      7: q('Pintas 10 de 20 casillas. ¿Qué porcentaje es?', [
        no('10 %', 'El porcentaje no es cuántas pintaste: es cuántas de cada 100. ¿Qué parte del total pintaste?'),
        si('50 %'),
        no('20 %', 'Ese es el total, no lo pintado. ¿Pintaste todo, la mitad o poco?'),
      ], 'De cada cien.'),
      8: { antes: [{ solo: 'cero', di: '6 de 20 es lo mismo que cuántas de 100: piensa por cuánto multiplicas 20 para llegar a 100.' }] },
      9: q('Las rayas van de 50 en 50 y una barra llega a la mitad entre 50 y 100. ¿Cuánto vale?', [
        no('55', 'Eso sería si cada raya valiera 10. ¿Cuánto hay entre 50 y 100?'),
        si('75'),
        no('1.5', 'Una raya y media no es el valor: falta multiplicar por lo que vale cada raya.'),
      ], 'Primero, la escala.'),
      11: {
        antes: [{ elige: 'Rayas de 200 en 200. Una barra pasa la raya del 400 y sube tres de cuatro pedazos del hueco. ¿Cuánto vale?', opciones: [
          no('403', 'Cada pedazo no vale 1: hay que repartir el hueco entre 4. ¿Cuánto vale un pedazo?'),
          si('550'),
          no('600', 'Esa sería la raya siguiente. La barra no llega hasta allá.'),
        ], bien: 'Mira los pedazos.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un reloj: entre las 12 y la 1 hay cuatro cuartos de hora. Si la aguja pasó tres, no son las 12:03, son las 12:45.' }],
      },
      12: { pistas: ['Primero cuánto vale un pedazo: divide la escala entre 4.'] },
      13: q('Un eje empieza en 200 y cada raya vale 10. Una barra llega a raya y media. ¿Cuánto vale?', [
        no('15', 'Contaste desde cero, pero el eje no empieza ahí. ¿Cuál es el número de abajo?'),
        si('215'),
        no('201.5', 'Cada raya vale 10, no 1. Raya y media, ¿cuánto suma?'),
      ], 'Mira el piso.'),
      14: { pistas: ['Calcula cuántas rayas hay sobre el piso: lo que falta desde 40 entre 5.'] },
      15: q('La escala va de 100 en 100. ¿Hasta dónde sube la barra de 175?', [
        no('Un cuarto entre 100 y 200', 'Un cuarto del hueco son 25. ¿Cuánto le falta a 100 para llegar a 175?'),
        no('La mitad entre 100 y 200', 'La mitad sería 150. ¿Es eso lo que dice la tabla?'),
        si('Tres cuartos entre 100 y 200'),
      ], 'Al revés: de la tabla a la barra.'),
      16: { pistas: ['Con rayas de 20, un cuarto del hueco son 5. Compara cada punta con la tabla.'] },
      17: q('Una cuerda costaba 30 mil y ahora 21 mil. ¿Cómo se escribe el cambio?', [
        no('+9', 'El precio bajó. ¿Qué signo dice que algo bajó?'),
        si('−9'),
        no('21', 'Ese es el precio nuevo, no el cambio. ¿Cuánto se movió?'),
      ], 'El signo dice hacia dónde.'),
      19: {
        antes: [{ elige: 'Un coro pasa de 8 a 12 estudiantes. ¿Cuánto creció en porcentaje?', opciones: [
          no('4 %', 'Entraron 4 personas, pero el porcentaje compara con lo que había. ¿Qué parte de 8 son 4?'),
          no('33 %', 'Dividiste entre 12, lo de después. ¿Contra qué se mide un cambio?'),
          si('50 %'),
        ], bien: 'Siempre sobre lo de antes.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un sueldo: si te suben 100 mil y ganabas 200 mil, es mucho; si ganabas 2 millones, es poco. Importa de dónde partes.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Saca el 25 % de 40: es la cuarta parte. Súmalo a lo que había y sube la barra hasta ahí.' }] },
      21: q('Había 80 libros prestados y la cifra baja 35 %. ¿Hasta dónde llega la barra nueva?', [
        no('Hasta 28', 'Ese es lo que se fue. La barra muestra lo que queda.'),
        si('Hasta 52'),
        no('Hasta 45', 'Restar 35 trata el porcentaje como libros. ¿Cuánto es el 35 % de 80?'),
      ], 'Mira la barra que baja.'),
      22: { pistas: ['Saca el 10 % de 150 y dóblalo; luego réstalo.'] },
      23: {
        antes: [{ elige: 'Un curso pasa de 300 a 600 y luego vuelve a 300. ¿Los dos porcentajes son iguales?', opciones: [
          no('Sí, 100 % en los dos', 'La diferencia es la misma, pero el «antes» cambia. ¿300 es qué parte de 600?'),
          si('No: sube 100 % y baja 50 %'),
          no('Sí, 50 % en los dos', 'Para el primer cambio, compara 300 con los 300 de antes. ¿Qué parte es?'),
        ], bien: 'Mira cada paso.' }],
        despues: [{ vamos: 23, otra: 'Es como subir y bajar una montaña por la misma escalera: los escalones son los mismos, pero la altura desde donde mides cambia.' }],
      },
      24: { pistas: ['El 60 % se saca de 50, no de 20.'] },
      25: q('Una línea sube de 60 a 90 y luego de 90 a 130. ¿Cuál tramo creció más en porcentaje?', [
        no('El segundo, porque sube 40', 'Subir más unidades no es crecer más en porcentaje. Divide cada subida entre donde empieza.'),
        si('El primero'),
        no('Iguales, porque los dos suben', 'Suben distinto y parten de distinto lugar. Haz las dos divisiones.'),
      ], 'Mira cada tramo.'),
      26: { pistas: ['Solo los tramos que suben: divide cada subida entre su número de partida.'] },
      27: q('¿Cuántos grados mide un cuarto de vuelta?', [
        no('25°', 'El 25 es el porcentaje. La vuelta entera no mide 100 grados. ¿Cuánto mide?'),
        si('90°'),
        no('45°', 'Eso es un octavo. Reparte la vuelta completa en 4.'),
      ], 'La vuelta completa.'),
      28: { antes: [{ solo: 'cero', di: 'Primero mira qué fracción del curso es el grupo del cine. El sector es esa misma fracción de 360°.' }] },
      29: q('En una torta, el 30 % de los datos ocupa un sector de…', [
        no('30°', 'Los grados no son porcentajes. La vuelta mide 360, no 100.'),
        si('108°'),
        no('120°', 'Eso es un tercio de la vuelta. ¿30 % es un tercio?'),
      ], 'Mira cómo se reparte la vuelta.'),
      30: { pistas: ['10 de 50 es el 20 %: ¿cuántos grados son el 10 %?'] },
      31: {
        antes: [{ elige: 'Arroz 100, pasta 70 y sopa 30 personas. ¿Qué sector le toca a la sopa?', opciones: [
          no('30°', 'Ese número son personas, no grados. ¿Qué parte del total son?'),
          si('54°'),
          no('108°', 'Dividiste entre 100 en vez del total. ¿Cuántas personas hay en total?'),
        ], bien: 'Del total a la torta.' }],
        despues: [{ vamos: 31, otra: 'Piensa en repartir una torta de cumpleaños entre todos los invitados: primero cuentas cuántos son, y la tajada de cada grupo es su parte de la torta entera.' }],
      },
      32: { pistas: ['Suma los tres votos; el baile es una parte de ese total.'] },
      33: q('La tabla dice 20, 35 y 30. Una gráfica sube y luego baja, pero empieza en 30. ¿Sirve?', [
        no('Sí: tiene la forma correcta', 'La forma no basta. Compara el primer punto con la tabla.'),
        si('No: empieza en otro valor'),
        no('Sí, si termina en 30', 'Que el final coincida no arregla el comienzo. Revisa cada punto.'),
      ], 'Forma y punto de partida.'),
      35: q('De 50 a 65, ¿cuál es el cambio porcentual?', [
        no('15 %', 'Subieron 15 unidades, pero el porcentaje mira qué parte de 50 son.'),
        si('30 %'),
        no('23 %', 'Dividiste entre 65, lo de después. ¿Cuál es el punto de partida?'),
      ], 'Hay cuatro errores.'),
      37: q('Helados: 30 en abril, 45 en mayo y 36 en junio. ¿Cuál es correcta?', [
        no('Subieron 15 % de abril a mayo', 'Subieron 15 helados. ¿Qué parte de 30 son?'),
        si('Subieron 50 % de abril a mayo'),
        no('De mayo a junio bajaron 25 %', 'Dividiste entre 36. ¿Cuántos había antes de ese cambio?'),
      ], 'Así lo pregunta el examen.'),
      38: { pistas: ['Compara lo que bajó con lo que había el sábado.'] },
    },
    final: { elige: 'Para cerrar: una tienda vendió 40 balones en mayo y 30 en junio. En una torta de las ventas de los dos meses, ¿cuánto mide el sector de junio?', opciones: [
      no('30°', 'Los balones no son grados. ¿Qué parte del total son los de junio?'),
      no('90°, porque bajó 25 %', 'El 25 % es el cambio, no la parte del total. La torta reparte el total de los dos meses.'),
      si('Unos 154°'),
    ], bien: 'Escala, cambios sobre lo de antes y partes de 360°: ya lees cualquier gráfica.' },
    nota: 'En el cierre el sector de junio es 30 de 70 de la vuelta, unos 154.3°: se redondea.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-2.js
// Clase con tutor de icf-ma-datos-2 (promedio, mediana, moda, dato que falta, notas con peso y grupos de distinto tamaño).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-2'] = {
    saludo: 'Hoy vas a entender qué dice de verdad un promedio, cuándo conviene más el dato del centro y cómo se saca una nota con porcentajes. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una niña leyó 8, 6 y 10 páginas en tres noches. ¿Cuántos datos hay en esa lista?', [
        no('24', 'Eso sale al juntar las páginas. La pregunta es cuántos números anotó, no cuánto suman.'),
        si('3'),
        no('10', 'Ese es el dato más grande. Cuenta cuántos números hay, uno por noche.'),
      ], 'Contar y sumar son cosas distintas. Mira.'),
      3: q('Tres amigos tienen 5, 1 y 3 panes. Si juntan todo y lo reparten parejo, ¿cuántos le tocan a cada uno?', [
        no('9', 'Eso es lo que hay entre todos. Ahora repártelo: ¿cuántos amigos son?'),
        no('1', 'Ese es el que menos tiene. Si el que tiene 5 le pasa algo, ¿sube o baja?'),
        si('3'),
      ], 'Juntar y repartir: eso es todo el promedio.'),
      4: { antes: [{ solo: 'cero', di: 'Primero junta todos los dulces en una sola pila. Después parte esa pila en tantos montones iguales como hermanos haya.' }] },
      5: q('Ana tiene 2 láminas, Bea 11 y Ciro 5. Si quedan todos iguales, ¿quién tiene que dar láminas?', [
        no('Ana', 'Ana es la que menos tiene. ¿Puede dar algo quien está por debajo de lo justo?'),
        si('Bea'),
        no('Nadie: ya están parejos', 'Mira las tres cantidades: ¿se parecen? Una está muy por encima de las otras.'),
      ], 'Lo que sobra arriba llena lo que falta abajo.'),
      7: {
        antes: [{ elige: 'Cestas con 12, 4, 10 y 6 naranjas. Si pones la línea en 6, ¿qué pasa?', opciones: [
          no('Sobra lo mismo que falta', 'Mira cuánto queda por encima de 6 en las cestas de 12 y 10, y cuánto falta en la de 4.'),
          si('Sobra mucho más de lo que falta'),
          no('Falta más de lo que sobra', 'Solo la cesta de 4 queda por debajo de 6, y por poco. ¿Y las de arriba?'),
        ], bien: 'Entonces la línea está muy baja. Mira cómo se busca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en llenar con agua varios vasos conectados por abajo: el agua pasa de los altos a los bajos hasta quedar a la misma altura. Esa altura es el promedio.' }],
      },
      8: { pistas: ['Vuelve a sumar los cuatro datos tú mismo.', 'Si la suma escrita no es la tuya, todo lo que sigue sale corrido.'] },
      9: {
        antes: [{ elige: 'Cuatro datos deben tener promedio 12. ¿Cuánto deben sumar entre todos?', opciones: [
          no('12', 'Ese es lo que le toca a cada uno. Si a cada uno de los cuatro le tocan 12, ¿cuánto había en la pila?'),
          no('16', 'Sumar 12 y 4 no reparte nada. Piensa al revés: ¿qué número, partido en 4, da 12?'),
          si('48'),
        ], bien: 'Con ese total se encuentra el dato que falta.' }],
        despues: [{ vamos: 9, otra: 'Es como una vaca entre amigos: si cada uno de cuatro debe poner 12, la vaca es de 48. Lo que no han puesto los tres primeros lo pone el cuarto.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos pasos: primero cuánto deben sumar las cinco partidas; después réstale lo que ya hay.' }], pistas: ['Cinco partidas con promedio 18: ¿cuánto suman?', 'Suma las cuatro que ya jugó y mira cuánto le falta a ese total.'] },
      11: q('Datos que llegaron así: 14, 9, 21 y 9. Al ordenarlos, ¿qué haces con el 9 repetido?', [
        no('Lo escribo una sola vez', 'Si borras uno, la lista queda con 3 datos. ¿Cuántos había al principio?'),
        si('Lo escribo dos veces, juntos al principio'),
        no('Pongo uno al principio y otro al final', 'Ordenar es de menor a mayor. ¿El segundo 9 es más grande que el 21?'),
      ]),
      13: q('Cinco datos revueltos. Para hallar el del centro, ¿qué haces primero?', [
        no('Tomo el que está en el medio tal como vienen', 'Revueltos, el del medio es cualquiera. ¿Qué tendría que pasar para que «el centro» signifique algo?'),
        si('Los ordeno de menor a mayor'),
        no('Los sumo y divido', 'Eso da otro resumen, el promedio. Aquí se busca un dato de la lista, no una cuenta.'),
      ], 'Ese dato del centro tiene nombre.'),
      15: q('Bolsas: 38, 25, 41, 25 y 33. ¿Cuál crees que es la mediana?', [
        no('41', 'Ese está en el medio de la lista revuelta. ¿Qué paso te saltaste?'),
        no('25', 'Esa es la que más se repite. La mediana deja la misma cantidad de datos a cada lado.'),
        si('33'),
      ], 'Mira cómo se tachan las puntas.'),
      17: {
        antes: [{ elige: 'Seis datos ordenados: 4, 4, 6, 9, 12, 13. ¿Dónde queda la mediana?', opciones: [
          no('En 6', 'Con seis datos, el 6 deja dos a la izquierda y tres a la derecha. ¿Está en el centro?'),
          si('A mitad de camino entre 6 y 9'),
          no('En 4, que se repite', 'El que más se repite es otro resumen. La mediana mira el centro de la fila.'),
        ], bien: 'Con cantidad par hay dos en el centro. Mira qué se hace.' }],
        despues: [{ vamos: 17, otra: 'Si dos amigos viven en las casas 6 y 9 de una calle y quieren verse a mitad de camino, se encuentran en el punto que queda a la misma distancia de los dos.' }],
      },
      18: { pistas: ['Primero el promedio: suma los seis y reparte.', 'Para la mediana ordena: con seis datos hay dos en el centro.'] },
      19: q('El 30 % de algo, escrito como decimal, es…', [
        no('30', 'Treinta de cada cien no es treinta enteros. ¿Qué parte de uno es?'),
        no('3.0', 'Eso sería tres veces el entero completo. El 30 % es menos de la mitad.'),
        si('0.3'),
      ], 'Con ese decimal se calcula cuánto aporta una nota.'),
      21: {
        antes: [{ elige: 'Cinco sueldos de 2 millones. Uno sube a 22. ¿Qué le pasa a la mediana?', opciones: [
          no('Sube mucho, como el promedio', 'La mediana mira el dato del centro. Después de ordenar, ¿cuál queda en el medio?'),
          si('Se queda en 2'),
          no('Baja', 'Ningún sueldo bajó. ¿Cómo podría bajar el del centro?'),
        ], bien: 'El promedio, en cambio, sí se mueve. Mira cuánto.' }],
        despues: [{ vamos: 21, otra: 'Si un jugador de baloncesto entra a un salón de primaria, la estatura promedio sube bastante. Pero el niño del medio de la fila sigue siendo el mismo.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cada nota aporta su peso por la nota. Aquí el 70 % es mucho más que el 30 %, así que la definitiva queda más cerca de una de las dos.' }] },
      24: q('En 4, 4, 4, 9, 14 un 4 se copió como 44. ¿Cuál resumen NO cambia?', [
        no('El promedio', 'El promedio usa la suma de todos. Si un dato sube 40, ¿la suma queda igual?'),
        no('La mediana', 'Ordena la lista nueva y mira quién queda en el centro. ¿Sigue siendo el mismo?'),
        si('La moda'),
      ], 'Revisemos uno por uno.'),
      26: q('Un curso de 10 promedia 4.0 y otro de 30 promedia 3.0. Juntos, el promedio queda…', [
        no('En 3.5, justo en la mitad', 'Eso trata igual a 10 estudiantes que a 30. ¿Qué grupo tiene más votos?'),
        si('Más cerca de 3.0'),
        no('Más cerca de 4.0', 'El 4.0 lo sacan solo 10. ¿Cuántos sacaron alrededor de 3.0?'),
      ], 'Mira la cuenta completa.'),
      28: q('Seis viajes: 25, 40, 25, 30, 25 y 35 minutos. ¿Qué renglón va primero en la solución?', [
        no('La media', 'La media no necesita orden, pero la mediana sí. ¿Qué te ahorra trabajo si va de primero?'),
        si('La lista ordenada'),
        no('La moda', 'La moda se ve mejor con los repetidos juntos. ¿Qué tienes que hacer para juntarlos?'),
      ]),
      29: { pistas: ['Suma los ocho y divide entre 8.', 'Ocho datos: el centro está entre el cuarto y el quinto. Cuenta con el dedo.'] },
      30: q('Notas 3.0, 4.0 y 4.4 con pesos 20 %, 30 % y 50 %. Ya tienes los aportes. ¿Qué haces con ellos?', [
        no('Los sumo y divido entre 3', 'Los pesos ya repartieron. Si divides otra vez, ¿la nota quedaría entre las notas o muy abajo?'),
        si('Solo los sumo'),
        no('Los multiplico entre sí', 'Multiplicar 0.6, 1.2 y 2.2 da un número muy pequeño. ¿Tendría sentido como nota?'),
      ], 'Mira los cuatro errores más comunes.'),
      31: { pistas: ['Escribe 60 % y 40 % como decimales y multiplica cada uno por su nota.', 'Junta los dos aportes. La nota debe quedar entre 2.5 y 4.5.'] },
      32: q('Goles: 2, 0, 3, 0 y 5. Luis dice que el promedio es más de 3. Antes de mirar las opciones, ¿cuánto da el promedio?', [
        no('Más de 3, si no cuento los ceros', 'Un partido en cero también se jugó. ¿Entre cuántos partidos se reparten los goles?'),
        si('2'),
        no('0, que es la moda', 'La moda es el que más se repite. El promedio es juntar y repartir.'),
      ], 'Con tu cuenta en la mano, las opciones se caen solas.'),
    },
    final: { elige: 'Para cerrar: en un barrio casi todos ganan poco y una familia gana muchísimo. ¿Qué resumen describe mejor a la mayoría?', opciones: [
      no('El promedio', 'Recuerda el sueldo de 22: un dato enorme jala una de las dos medidas. ¿Cuál?'),
      si('La mediana'),
      no('La suma de todos', 'La suma dice cuánto hay en total, no cómo le va a una familia típica.'),
    ], bien: 'Juntar y repartir, el centro de la fila y los pesos: ya lees un resumen de datos.' },
    nota: 'Los datos son pequeños para que las cuentas salgan exactas. En la vida real se usan más datos y calculadora, pero las ideas son las mismas.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-3.js
// Clase con tutor de icf-ma-datos-3 (gráficas que engañan, porcentajes entre grupos de distinto tamaño, muestras y conclusiones).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-3'] = {
    saludo: 'Hoy vas a aprender a no dejarte engañar: por una gráfica mal dibujada, por grupos de distinto tamaño o por una encuesta cargada. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('El puesto A vendió 30 panes y el B, 36. ¿Cuántos panes más vendió B?', [
        no('66', 'Eso es lo que vendieron entre los dos. «Cuántos más» pregunta por la diferencia.'),
        si('6'),
        no('1.2', 'Ese número dice cuántas veces cabe 30 en 36, no cuántos panes de más hay.'),
      ], 'Cada pregunta de comparar tiene su signo. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Recuerda: «menos» da la diferencia, «entre» dice cuántas veces cabe uno en otro y «el doble» es multiplicar por 2.' }] },
      3: q('En una gráfica con el eje desde 0, la barra A vale 20 y la B vale 40. ¿Cómo se ve B?', [
        no('Un poquito más alta', 'Con el eje desde cero, cada barra mide justo su número. ¿Cuántas veces cabe 20 en 40?'),
        si('El doble de alta'),
        no('Cuatro veces más alta', 'Mira los números, no adivines: 40 comparado con 20.'),
      ], 'Con piso en cero, el dibujo dice la verdad.'),
      5: q('Quieres saber si una sopa está bien de sal. ¿Qué haces?', [
        no('Me la tomo toda', 'Así sí sabrías, pero no quedaría sopa. ¿Hace falta tanto?'),
        si('La revuelvo y pruebo una cucharada'),
        no('Pruebo del fondo sin revolver', 'Si la sal se fue al fondo, ¿esa cucharada sabría como el resto de la olla?'),
      ], 'Esa cucharada tiene nombre en estadística.'),
      7: q('Dos barras: la segunda se ve el doble de alta, pero el eje empieza en 50. ¿Qué puede estar pasando?', [
        no('La segunda de verdad es el doble', 'Si el eje no arranca en cero, falta un pedazo de cada barra. ¿Se compara igual?'),
        si('Puede que casi sean iguales'),
        no('La primera es en realidad la mayor', 'La más alta sigue siendo la mayor. Lo que puede engañar es cuánto mayor.'),
      ], 'Mira qué pasa al bajar el eje a cero.'),
      9: {
        antes: [{ elige: 'Dos canchas con 90 y 96 horas. Si subes el piso del eje a 88, ¿cómo se verá B frente a A?', opciones: [
          no('Casi iguales', 'Al subir el piso, de cada barra solo se ve lo que pasa de 88. ¿Cuánto sobresale cada una?'),
          no('Un poco más alta', 'Calcula: 90 menos 88 y 96 menos 88. Compara esos dos pedacitos.'),
          si('Cuatro veces más alta'),
        ], bien: 'Y los datos no cambiaron. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como medir a dos personas desde la cintura: una de 1.70 y otra de 1.76 parecen muy distintas si solo miras lo que sobresale de la mesa.' }],
      },
      10: { pistas: ['Lo que se ve de cada barra es su dato menos el piso.', 'Busca un piso donde lo que sobresale de B sea cinco veces lo que sobresale de A.'] },
      11: q('A vendió 80 y B vendió 92. ¿Qué porcentaje más vendió B que A?', [
        no('12 %', 'El 12 son camisetas, no porcentaje. ¿Sobre cuánto hay que comparar esas 12?'),
        si('15 %'),
        no('Unas 7 veces más', 'Esa es la impresión del dibujo cortado. Con los números reales, ¿B vende siete veces lo de A?'),
      ], 'Y hay que dividir entre el correcto. Mira.'),
      13: q('9 de 25 estudiantes llevan almuerzo. ¿Qué porcentaje es?', [
        no('9 %', 'Nueve sería de cada 100. Aquí son de cada 25: ¿cuántas veces cabe 25 en 100?'),
        no('25 %', 'Ese es el total del grupo. La pregunta es qué parte son los 9.'),
        si('36 %'),
      ], 'Hay dos caminos para llegar ahí.'),
      15: {
        antes: [{ elige: 'En el curso A aprobaron 30 de 50 y en el B, 40 de 80. ¿Cuál tiene mejor resultado?', opciones: [
          no('El B, porque aprobaron más', 'El B también tiene más estudiantes. ¿Qué parte de cada curso aprobó?'),
          si('El A'),
          no('Están iguales', 'Calcula qué parte es 30 de 50 y qué parte es 40 de 80. ¿Dan lo mismo?'),
        ], bien: 'Contar no basta. Mira los porcentajes.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos pizzas: una de 8 porciones y otra de 12. Comerte 6 de la grande no es lo mismo que 6 de la pequeña. Importa la parte, no solo el número.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Para cada equipo: partidos ganados entre partidos jugados, y por 100. Cada uno con su propio total.' }] },
      17: q('La meta es «70 % o más». Un equipo tiene exactamente 70 %. ¿Llega?', [
        no('No, tiene que pasarlo', '«O más» quiere decir que también vale lo justo. ¿El 70 está incluido?'),
        si('Sí, entra'),
        no('Depende de cuántos intentos haya', 'El porcentaje ya tiene en cuenta los intentos. Solo hay que compararlo con la meta.'),
      ], 'Ahora cada equipo con su cuenta.'),
      18: { pistas: ['Para 9 de 20 y 10 de 25, lleva cada uno a un total de 100.', 'El 40 justo también entra.'] },
      19: q('En A, 14 de 35 van en bici. B tiene 60 personas. Para la misma proporción, ¿cuántos van en bici en B?', [
        no('39, porque B tiene 25 más', 'Sumar lo mismo cambia la parte. ¿Qué parte de B serían 39?'),
        si('24'),
        no('14, los mismos', 'Catorce de 60 es una parte mucho más pequeña que 14 de 35. ¿Se mantiene la proporción?'),
      ], 'Mira cómo se pasa el porcentaje.'),
      20: { pistas: ['Primero saca qué porcentaje es 21 de 28.', 'Aplica ese mismo porcentaje a los 40 de B.'] },
      21: q('Quieres saber si la gente del pueblo hace deporte. ¿Dónde preguntas?', [
        no('En el gimnasio', 'Allí casi todos hacen deporte. ¿Se parece esa gente a todo el pueblo?'),
        si('A personas sorteadas en todos los barrios'),
        no('Por una línea a la que llama quien quiera', 'Llamarían sobre todo los que tienen algo que decir del tema. ¿Eso es todo el pueblo?'),
      ], 'Una muestra sirve si cualquiera podía salir.'),
      23: {
        antes: [{ elige: 'Un municipio tiene 50 % en el centro, 35 % en la ladera y 15 % en la vereda. Para una muestra de 60, ¿cuántos del centro?', opciones: [
          no('20, un tercio de cada zona', 'Repartir igual daría a la vereda tanto peso como al centro. ¿Viven igual de personas en cada zona?'),
          si('30'),
          no('50', 'El 50 es un porcentaje, no personas. ¿Cuánto es la mitad de 60?'),
        ], bien: 'La muestra copia la mezcla del municipio.' }],
        despues: [{ vamos: 23, otra: 'Como una ensalada de frutas en vaso pequeño: si la olla tiene mitad mango, el vaso también debe llevar mitad mango, no una cucharada de cada fruta.' }],
      },
      24: { pistas: ['Saca el 10 % de 80 y úsalo para armar los demás.', 'Revisa al final que las tres barras sumen 80.'] },
      25: q('De 50 hogares sorteados, 15 tienen perro. El pueblo tiene 2 000 hogares. ¿Qué se puede decir?', [
        no('Exactamente 15 hogares del pueblo tienen perro', 'Esos 15 son solo los visitados. ¿Y los 1 950 hogares que nadie visitó?'),
        si('Que unos 600 hogares tienen perro'),
        no('Nada: la muestra es muy pequeña', 'Si fue por sorteo, una muestra pequeña sí sirve para estimar. ¿Qué parte de la muestra tiene perro?'),
      ], 'Es una estimación. Mira por qué.'),
      26: { antes: [{ solo: 'cero', di: 'Dos pasos: qué porcentaje de los 200 monta en bici, y ese mismo porcentaje de los 30 000.' }] },
      27: q('En un club de lectura, 36 de 40 dicen que les gusta leer. ¿Qué se concluye del municipio?', [
        no('Que al 90 % del municipio le gusta leer', 'La cuenta está bien, pero ¿quién va a un club de lectura? ¿Se parece a todo el municipio?'),
        no('Que a muy poca gente le gusta leer', 'Los datos no dicen eso tampoco. Lo que falla es a quién se preguntó.'),
        si('Casi nada: la muestra está cargada'),
      ], 'La cuenta y la conclusión se revisan por separado.'),
      29: q('Taller A: 28 aprobados de 35. Taller B: 33 de 60. ¿Cuál tiene mejor resultado?', [
        no('El B, porque 33 es más que 28', 'El B tiene casi el doble de estudiantes. ¿Qué parte de cada uno aprobó?'),
        si('El A'),
        no('No se puede saber', 'Sí se puede: divide cada uno entre su propio total.'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      31: {
        antes: [{ elige: 'Se preguntó por una ciclovía a 120 personas en una tienda de bicicletas. ¿Por qué no sirve para el municipio?', opciones: [
          no('Porque 120 personas son muy pocas', 'Pocas bien sorteadas sí sirven. ¿Qué tienen en común las que estaban en esa tienda?'),
          si('Porque solo entró gente que ya usa bicicleta'),
          no('Porque las ciclovías son caras', 'Puede ser, pero eso no habla de la muestra. La pregunta es por qué falla la encuesta.'),
        ], bien: 'Mira cómo se descartan las otras opciones.' }],
        despues: [{ vamos: 31, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: casi todos dirán que sí, porque solo entran los que ya lo comen.' }],
      },
      32: { pistas: ['Piensa quién nunca podría salir en esa muestra.', 'Un banco no tiene obreros, vendedores ni estudiantes que trabajan.'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «nuestros clientes ahorran el doble», con un eje que empieza en 90 y una encuesta a 15 clientes contentos. ¿Qué revisas?', opciones: [
      no('Solo que la cuenta esté bien', 'La cuenta puede estar bien y el dibujo o la muestra engañar. ¿Qué más viste hoy?'),
      si('El piso del eje y a quién se preguntó'),
      no('Que la gráfica sea bonita', 'Bonita no es lo mismo que honesta. ¿Dónde empieza el eje y quiénes respondieron?'),
    ], bien: 'Piso del eje, porcentajes y muestras: ya lees datos sin dejarte engañar.' },
    nota: 'Una buena muestra da una estimación, no un número exacto. Aquí no se calcula el margen de error, que se ve en cursos más avanzados.',
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-1.js
// Clase con tutor de icf-ma-dispersion-1 (dispersión: desviación, rango, varianza y desviación estándar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-1'] = {
    saludo: 'Hoy vas a medir qué tan regados están unos datos. Dos grupos pueden tener el mismo promedio y ser muy distintos. Yo pregunto y tú pruebas con las flechas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Cuatro amigos ahorraron 2, 4, 6 y 8 mil. Si juntan todo y lo reparten igual, ¿cuánto le toca a cada uno?', [
        no('6 mil', 'Ese es uno de los datos, no el reparto. Suma todo y parte entre cuatro.'),
        si('5 mil'),
        no('20 mil', 'Eso es lo que juntan entre todos. Falta repartirlo entre los cuatro.'),
      ], 'Ahora mira qué tan lejos queda cada uno.'),
      2: { antes: [{ solo: 'cero', di: 'El rango es el dato mayor menos el menor. Para que sea 8, las flechas de los extremos tienen que quedar a 8 de distancia, sin mover el promedio.' }] },
      3: q('Los grupos 4, 5, 6 y 1, 5, 9 tienen el mismo promedio. ¿Son iguales?', [
        no('Sí: si el promedio es igual, son iguales', 'Dos cursos con promedio 3.5 pueden tener uno todos en 3.5 y otro mitad en 1 y mitad en 6. ¿Se parecen?'),
        si('No: el segundo está más regado'),
        no('No: el segundo tiene mayor promedio', 'Saca los dos promedios: 15 entre 3 en cada caso. Lo distinto no es el centro.'),
      ], 'Mira cómo se separan.'),
      4: { pistas: ['La línea va en el promedio: suma los cuatro datos y parte entre cuatro.', 'Las distancias de la izquierda y las de la derecha deben compensarse.'] },
      5: {
        antes: [{ elige: 'Datos 4, 6 y 8, con promedio 6. Si sumas sus desviaciones, −2, 0 y 2, ¿qué sale?', opciones: [
          no('4', 'Sumaste solo las distancias, sin signo. Con signo, las de abajo restan.'),
          si('Cero'),
          no('6, el promedio', 'El promedio es el centro, no la suma de las desviaciones. Suma −2, 0 y 2.'),
        ], bien: 'Por eso hace falta otro truco. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar deudas y ahorros: se cancelan. Si elevas al cuadrado, una deuda también cuenta como distancia, y ya no se borran.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Con dos flechas a la misma distancia del 6, las dos desviaciones al cuadrado valen lo mismo. Busca una distancia cuyo cuadrado sea 9.' }],
        pistas: ['Si las dos están a d del 6, la varianza es d al cuadrado.', '¿Qué número al cuadrado da 9?'] },
      7: q('Todos los tiempos de una carrera suben 4 segundos. ¿Qué le pasa a la desviación estándar?', [
        no('Sube 4', 'Si todos se corren juntos, como una fila que avanza un paso, ¿se separan entre sí?'),
        si('No cambia'),
        no('Se multiplica por 4', 'Sumar no es multiplicar. Al sumar, todos avanzan lo mismo y las distancias entre ellos se quedan.'),
      ], 'Mira qué la cambia y qué no.'),
      8: { pistas: ['Las dos máquinas tienen el mismo promedio: eso no decide.', '¿Cuál deja las botellas más parecidas entre sí?'] },
      9: {
        antes: [{ elige: 'Dos grupos van de 2 a 8, con promedio 5. En A, tres datos están en 5; en B, cuatro están a 3 de distancia. ¿Cuál está más disperso?', opciones: [
          no('Ninguno: tienen el mismo rango', 'El rango solo mira el más bajo y el más alto. ¿Qué pasa con los datos de adentro?'),
          no('El grupo A', 'En A casi todos están justo en el promedio. ¿Eso es estar regado?'),
          si('El grupo B'),
        ], bien: 'Mira por qué el rango engaña.' }],
        despues: [{ vamos: 9, otra: 'Es como medir un barrio solo por su casa más alta y la más baja: no sabes si las demás son todas iguales o muy distintas.' }],
      },
      10: { pistas: ['Los tres tienen promedio 7: compara qué tan lejos quedan los datos.', 'Dos datos muy lejos pesan mucho al elevar al cuadrado.'] },
      11: q('Juan y Pedro tienen el mismo promedio en 100 m. Juan tiene menor desviación. ¿Qué dice eso?', [
        no('Que Juan es más rápido', 'Con el mismo promedio, ninguno corre más rápido en general. ¿Qué mide la desviación?'),
        si('Que los tiempos de Juan son más parejos'),
        no('Que Juan corrió más carreras', 'La desviación no cuenta carreras: mide qué tan distintos son los tiempos entre sí.'),
      ], 'Ahora revisa cada opción.'),
      12: { pistas: ['Las dos venden lo mismo en promedio.', 'La desviación dice cuánto cambian las ventas de un día a otro.'] },
      13: { pistas: ['La desviación es la raíz de la varianza.', 'Sumar 4 a todos los corre juntos: ¿se separan?'] },
      14: q('Seis tiros caen cerca de 5 y uno muy lejos, en 20. ¿Cuál medida se mueve menos?', [
        no('El promedio', 'El promedio usa el valor de todos: un 20 lo jala hacia arriba. ¿Cuál solo mira la posición?'),
        si('La mediana'),
        no('Las dos se mueven igual', 'Una usa el tamaño de los datos y otra solo su orden. ¿Cuál le importa qué tan lejos está el raro?'),
      ], 'Mira por qué.'),
    },
    final: { elige: 'Para cerrar: dos termómetros marcan en promedio 20 °C; uno tiene desviación 0.5 y el otro 3. ¿Cuál es más confiable para un laboratorio?', opciones: [
      no('El de desviación 3: mide más temperaturas', 'Variar más no es medir más. Si la temperatura no cambia, ¿quieres que el aparato salte mucho?'),
      si('El de desviación 0.5'),
      no('Da igual: tienen el mismo promedio', 'El promedio coincide, pero uno da lecturas más parecidas entre sí. Eso es lo que importa aquí.'),
    ], bien: 'La dispersión mide qué tan lejos del promedio quedan los datos: menor desviación es más parejo.' },
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-2.js
// Clase con tutor de icf-ma-dispersion-2 (mediana, cuartiles, diagrama de caja y percentiles).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-2'] = {
    saludo: 'Hoy vas a ordenar datos y partirlos en pedazos iguales: así salen la mediana, la caja y los percentiles. Yo pregunto y tú mueves los cortes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Siete tiempos de llegada vienen en desorden. Para hallar el del medio, ¿qué haces primero?', [
        no('Tomar el cuarto de la lista tal como viene', 'En desorden, el cuarto de la lista puede ser el más grande. ¿El «medio» de qué?'),
        si('Ordenarlos de menor a mayor'),
        no('Sumarlos y dividir entre siete', 'Eso da el promedio, que es otra medida. El del medio necesita una fila.'),
      ], 'Mira cómo queda la fila.'),
      1: q('Ya tienes la mediana de unos datos ordenados. ¿Cómo partirías cada mitad otra vez?', [
        no('Con el promedio de cada mitad', 'Aquí todo se hace por posiciones, como con la mediana. ¿Qué buscabas en la fila?'),
        si('Buscando el del medio de cada mitad'),
        no('Dividiendo el mayor entre cuatro', 'Eso parte un número, no los datos. Se buscan cortes que dejen igual cantidad de datos.'),
      ], 'Esos cortes son los cuartiles.'),
      3: {
        antes: [{ elige: 'De 200 personas, 150 sacaron menos que Ana en una prueba. ¿En qué percentil está?', opciones: [
          no('En el 150', 'El percentil es un porcentaje, y no hay porcentajes mayores que 100. Compara 150 con el total.'),
          si('En el 75'),
          no('En el 25', 'Ese sería el porcentaje de los que no quedaron por debajo. El percentil cuenta los de abajo.'),
        ], bien: 'Mira qué significa.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fila para entrar al cine, ordenada de menor a mayor estatura: el percentil dice qué parte de la fila queda detrás de ti, no cuánto mides.' }],
      },
      4: { pistas: ['Cuenta cuántas cajas hay y saca el 85 % de ese número.', 'La compuerta debe dejar antes de ella esa cantidad de cajas.'] },
      5: q('En un diagrama de caja, ¿qué parte de los datos queda dentro de la caja?', [
        no('Todos los datos', 'Los bigotes salen de la caja hasta el mínimo y el máximo. ¿Hay datos ahí afuera?'),
        si('La mitad central'),
        no('Una cuarta parte', 'La caja tiene adentro la mediana y un cuarto a cada lado de ella. Cuenta los dos.'),
      ], 'Mira los cuatro tramos.'),
      6: { antes: [{ solo: 'cero', di: 'Con once datos, la mediana es el sexto. Quedan cinco a cada lado: el del medio de cada grupo de cinco es un cuartil.' }],
        pistas: ['Separa los cinco datos de la izquierda del 9: ¿cuál queda en el centro?', 'Haz lo mismo con los cinco de la derecha.'] },
      7: {
        antes: [{ elige: 'Datos en orden: 2, 3, 5, 6, 9, 11, 14. ¿Cuál es Q1, el medio de la mitad de abajo?', opciones: [
          no('5', 'Ese es el último de la mitad de abajo, pegado a la mediana. Busca el del centro de ese grupo de tres.'),
          si('3'),
          no('2', 'Ese es el mínimo, la punta del bigote. El cuartil está más adentro.'),
        ], bien: 'Mira la caja completa.' }],
        despues: [{ vamos: 7, otra: 'Es como partir una barra de chocolate en dos y luego cada mitad en dos: no importa el peso de cada pedazo, sino que haya cuatro partes con la misma cantidad.' }],
      },
      8: { pistas: ['El promedio usa el total: ¿cuánto deben sumar cinco datos para dar 9 de promedio?', 'Mira la mediana mientras arrastras: solo le importa el orden.'] },
      9: q('Dos cajas: la de B es mucho más larga que la de A. ¿Qué indica eso?', [
        no('Que B tiene más datos', 'Cada caja tiene un cuarto de sus datos en cada tramo, sean pocos o muchos. ¿Qué cambia si se estira?'),
        si('Que los datos de B están más regados'),
        no('Que B tiene mayor promedio', 'La caja muestra mediana y cuartiles, no el promedio. Y el largo no dice dónde está el centro.'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['20 y 30 son el primer y el tercer cuartil.', '¿Cuántos cuartos de los datos hay entre esos dos cortes?'] },
      11: q('Sara quedó en el percentil 90 de 400 estudiantes. ¿Qué quiere decir?', [
        no('Que sacó 90 puntos', 'El percentil no es una nota. Alguien con 40 puntos puede estar en el percentil 90 si la prueba fue difícil.'),
        no('Que acertó el 90 % de las preguntas', 'No habla de sus preguntas sino de los demás. ¿Con quién se compara?'),
        si('Que el 90 % de los estudiantes quedó por debajo'),
      ], 'Ahora cuenta cuántos son.'),
      12: { pistas: ['El percentil cuenta los de abajo.', 'Saca el 60 % de 250.'] },
      13: { pistas: ['Con la caja ves el largo, pero no el promedio ni cuántos datos hay.', 'Descarta lo que la caja no puede decir.'] },
      14: q('Mides el largo y el peso de cada pieza. ¿Cómo mirarías las dos medidas a la vez?', [
        no('Con una caja para las dos', 'Una caja resume una sola medida. Con dos medidas por pieza, ¿cómo pones una pieza?'),
        si('Un punto por pieza: largo en un eje y peso en el otro'),
        no('Sumando el largo y el peso', 'Se mezclarían centímetros con gramos. Cada medida va por su lado.'),
      ], 'Mira lo que viene.'),
    },
    final: { elige: 'Para cerrar: en un curso de 40, Leo quedó en el percentil 25 de estatura. ¿Qué es cierto?', opciones: [
      no('Mide 25 cm más que el promedio', 'El percentil no da centímetros. Cuenta personas en la fila.'),
      si('Unas 10 personas miden menos que él'),
      no('Es de los más altos del curso', 'El 25 % por debajo es poco. ¿Dónde queda él en la fila?'),
    ], bien: 'Ordenar, buscar el medio y partir en cuartos: el percentil es un lugar en la fila, no una nota.' },
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-3.js
// Clase con tutor de icf-ma-dispersion-3 (diagrama de dispersión, correlación y por qué no es causa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-3'] = {
    saludo: 'Hoy vas a mirar dos medidas a la vez: horas de estudio y puntaje, paraguas y choques. Vas a saber si van juntas, qué tan fuerte, y por qué eso no prueba una causa.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Ana estudió 2 horas y sacó 40 puntos. En un plano con horas abajo y puntaje arriba, ¿dónde va su punto?', [
        no('En (40, 2)', 'El primer número va en el eje de abajo. ¿Qué pusimos abajo: horas o puntaje?'),
        si('En (2, 40)'),
        no('En 42, sumando', 'Sumar horas con puntos mezcla cosas distintas. Cada dato va en su propio eje.'),
      ], 'Mira cómo aparece la nube.'),
      1: q('Una recta que baja de izquierda a derecha, ¿qué pendiente tiene?', [
        no('Positiva', 'Positiva es cuando al avanzar a la derecha se sube. ¿Esta sube?'),
        si('Negativa'),
        no('Cero', 'Pendiente cero es una recta plana, sin subir ni bajar. Esta sí cambia.'),
      ], 'Ahora piensa en una nube con esa forma.'),
      3: q('En una nube, los puntos bajan de izquierda a derecha. ¿Qué tipo de relación hay?', [
        no('Positiva', 'Positiva sería que al crecer una, crece la otra. Aquí, al crecer una, ¿qué hace la otra?'),
        no('Ninguna', 'Si no hubiera relación, la nube no tendría rumbo. Esta sí lo tiene.'),
        si('Negativa'),
      ], 'Mira la línea de tendencia.'),
      4: { pistas: ['r negativo: más minutos jugados, menos energía.', 'Para acercarte a −1, la nube debe pegarse a una recta que baja.'] },
      5: {
        antes: [{ elige: '¿Cuál relación es más fuerte: r = −0.9 o r = 0.5?', opciones: [
          no('r = 0.5, porque es positivo', 'El signo dice hacia dónde va la nube, no qué tan apretada está. Mira la distancia a los extremos.'),
          si('r = −0.9'),
          no('Ninguna: los signos no se pueden comparar', 'Sí se puede: la fuerza es qué tan cerca está de 1 o de −1, sin importar el lado.'),
        ], bien: 'Mira nubes de distinta fuerza.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una fila de hormigas: si van en línea perfecta, la relación es fuerte; si caminan desordenadas pero en el mismo sentido, es débil.' }],
      },
      6: { pistas: ['r = 1 pide todos los puntos sobre la recta y subiendo.', 'Sigue apretando la nube hasta que no quede ningún punto suelto.'] },
      7: {
        antes: [{ elige: 'Los días con más paraguas en la calle hay más choques. ¿Los paraguas causan choques?', opciones: [
          no('Sí: los datos lo muestran', 'Los datos muestran que van juntos. ¿Un paraguas puede chocar un carro?'),
          si('No: la lluvia aumenta las dos cosas'),
          no('Sí: los paraguas tapan la vista', 'Puede sonar posible, pero ¿qué otra cosa hay esos días que también aumenta los choques?'),
        ], bien: 'Mira cómo se descubre.' }],
        despues: [{ vamos: 7, otra: 'Es como notar que quien lleva bufanda tose más: la bufanda no da tos, el frío trae las dos.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Cuando dos cosas suben juntas, busca una **tercera** que las empuje a las dos.' }] },
      9: q('En una nube que sube aparece un punto raro: mucho estudio y poco puntaje. ¿Qué le pasa a la correlación?', [
        no('Se vuelve negativa', 'Un solo punto no voltea toda la nube. Los demás siguen subiendo.'),
        si('Se debilita, pero sigue positiva'),
        no('No cambia nada', 'Ese punto queda lejos de la tendencia. ¿La nube sigue igual de apretada?'),
      ], 'Mira la otra trampa.'),
      10: { pistas: ['Estira la recta mes a mes y mira qué tiempo predice.', 'Un tiempo de 0 segundos es imposible: ¿por qué la recta lo predice?'] },
      11: q('En 30 ciudades, con más bibliotecas hay menos delitos (r = −0.7). ¿Qué puedes asegurar?', [
        no('Que construir bibliotecas baja los delitos', 'Eso es una causa, y para afirmarla haría falta un experimento. ¿Qué dicen solo los datos?'),
        no('Que no hay relación, porque r es negativo', 'Negativo no es «nada»: dice que una baja cuando la otra sube.'),
        si('Que suelen ir en sentidos opuestos'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['r = 0.6 es positivo y moderado.', 'Descarta las que dicen «siempre», «causa» o «ninguna relación».'] },
      13: { pistas: ['Para x = 10, reemplaza en 2x + 15.', 'Para y = 25, resta 15 y parte entre 2.'] },
      14: q('Ocho puntos sin ninguna dirección. ¿Cómo queda r?', [
        no('Cerca de 1', 'Cerca de 1 sería una nube apretada que sube. Aquí no hay rumbo.'),
        si('Cerca de cero'),
        no('Cerca de −1', 'Cerca de −1 sería una nube apretada que baja. ¿Estos puntos bajan?'),
      ], 'Mira qué queda entonces.'),
    },
    final: { elige: 'Para cerrar: en un colegio, quienes duermen más horas sacan mejores notas (r = 0.4). ¿Qué conclusión es válida?', opciones: [
      no('Dormir más sube las notas de cualquiera', 'Eso es una causa para todos. Los datos solo dicen cómo suelen ir juntas.'),
      no('No hay relación: 0.4 está lejos de 1', 'Lejos de 1 no es cero. ¿Hacia dónde va la nube?'),
      si('Suelen ir juntas, con una relación positiva moderada'),
    ], bien: 'Sentido, fuerza y nunca causa sin experimento: ya lees cualquier nube de puntos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-1.js
// Clase con tutor de icf-ma-ecuaciones-1 (plantear ecuaciones: la balanza, de la frase a la letra, comprobar, lo que se paga
// una vez y lo que se repite). Cada explicación va precedida de una predicción con cosas de la plaza o de un paseo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-1'] = {
    saludo: 'Hoy vas a convertir problemas con palabras en una ecuación y a resolverla sin adivinar. Yo te pregunto primero y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una caja cerrada y 3 dulces sueltos pesan lo mismo que 11 dulces. ¿Cómo averiguas cuántos hay en la caja sin abrirla?', [
        no('Sumo 11 y 3', 'Si juntas los dulces de los dos lados, la caja queda con más acompañantes, no sola. ¿Qué estorba al lado de la caja?'),
        si('Quito 3 dulces de cada lado'),
        no('Quito 3 dulces solo del lado de la caja', 'Si quitas de un solo plato, la balanza se ladea. ¿Qué tienes que hacer en el otro plato?'),
      ], 'Eso es despejar. Mira.'),
      1: q('Rosa pone una caja cerrada y 2 pesas en un plato y 9 pesas en el otro. La balanza queda derecha. ¿Cuánto guarda la caja?', [
        no('11 kilos', 'Si la caja guardara eso, el plato de la caja pesaría más que el otro. ¿Quedaría derecha?'),
        no('9 kilos', 'La caja no está sola en su plato: la acompañan 2 pesas. ¿Cuánto le falta a ella para igualar?'),
        si('7 kilos'),
      ], 'Sin abrir la caja. Mira cómo.'),
      2: { antes: [{ solo: 'cero', di: 'Un truco: lo que acompaña a la caja es lo que hay que quitar, y se quita igual en el otro plato.' }] },
      3: {
        antes: [{ elige: 'Cuatro cajas y 3 pesas equilibran a dos cajas y 13 pesas. ¿Qué conviene hacer primero?', opciones: [
          no('Quitar 4 cajas de un lado', 'En el otro plato solo hay dos cajas: no puedes quitar cuatro allá. Busca lo que haya en los dos platos.'),
          si('Quitar dos cajas de cada lado'),
          no('Sumar las cajas de los dos lados', 'Sumar de un plato al otro no deja nada solo. ¿Qué tienen en común los dos platos?'),
        ], bien: 'Mira paso a paso.' }],
        despues: [{ vamos: 3, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta lo mismo, siguen empatados. La balanza funciona igual.' }],
      },
      4: { pistas: ['Fíjate qué hay repetido en los dos platos: cajas y pesas.', 'Si en un plato hay 6 cajas y en el otro 4, ¿cuántas puedes quitar de cada uno?'] },
      5: q('Ana tiene x pesos y Beto tiene cuatro más que Ana. ¿Cómo escribes lo de Beto?', [
        no('$4x$', 'Eso sería cuatro veces lo de Ana. ¿«Cuatro más» es multiplicar o agregar?'),
        si('$x + 4$'),
        no('$y$', 'Una letra nueva añade otra incógnita. ¿Puedes decir lo de Beto usando lo que ya sabes de Ana?'),
      ], 'Con una sola letra se escribe todo. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: '«El triple» son tres copias de la barra de Iris. «Menos 5» es cortarle 5 al final, no a cada copia.' }],
        pistas: ['Primero arma tres barras iguales a la de Iris, después corta.', 'Juntos suman 39: Iris más el tío. ¿Cuántas barras de Iris hay en total?'],
      },
      7: {
        antes: [{ elige: 'Dos números suman 37 y uno tiene 9 más que el otro. Ya sabes que el menor es 14. ¿Qué haces antes de responder?', opciones: [
          no('Nada, ya está la respuesta', 'Quizá preguntaban por el otro, o por los dos. ¿Y si te equivocaste en la cuenta?'),
          si('Hallo el otro y compruebo que suman 37'),
          no('Vuelvo a resolver la ecuación igual', 'Repetir la misma cuenta repite el mismo error. Mejor mira si cumple lo que dice el enunciado.'),
        ], bien: 'Mira cómo se comprueba.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar el vuelto en la tienda: no rehaces la cuenta del cajero, miras si lo que te dieron cuadra con lo que pagaste.' }],
      },
      8: { pistas: ['Si los tres fueran iguales, ¿cuánto valdría cada uno?', 'Al de abajo le falta uno y al de arriba le sobra uno: se compensan.'] },
      9: q('Un paseo cobra el bus de 120 mil para todos y 45 mil por persona. ¿Qué parte va con la letra?', [
        no('El bus', 'El bus cuesta lo mismo si van tres o treinta. ¿Cambia con el número de personas?'),
        si('Los 45 mil de cada persona'),
        no('Los dos', 'Si el bus fuera con la letra, lo pagarías una vez por cada viajero. ¿Así se cobra un bus?'),
      ], 'Ese es el dato que más confunde. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'El alquiler se paga una sola vez, juegue quien juegue. Sácalo primero y lo que queda es lo de los jugadores.' }] },
      11: q('Lina pagó 30 mil por un estuche de 6 mil y varios cuadernos de 4 mil. ¿Cuál número va pegado a la c?', [
        no('El 6', 'El estuche es uno solo. ¿Se repite su precio por cada cuaderno?'),
        no('El 30', 'Ese es lo que pagó en total. ¿El total va multiplicando o va al otro lado del igual?'),
        si('El 4'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pregúntate: ¿qué se paga por cada repuesto?', 'La revisión va suelta y el total va al otro lado del igual.'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 50 mil de inscripción y 30 mil por mes. Carlos pagó 230 mil. ¿Qué ecuación sirve?', opciones: [
      no('$50m + 30 = 230$', 'La inscripción se paga una sola vez. ¿Debería multiplicarse por los meses?'),
      si('$30m + 50 = 230$'),
      no('$30m = 230$', 'Faltó algo que Carlos también pagó. ¿Dónde quedó la inscripción?'),
    ], bien: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto: ya planteas ecuaciones.' },
    nota: 'La balanza es una comparación: sirve para sumas y restas; con números negativos la idea de «pesas» ya no alcanza.',
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-2.js
// Clase con tutor de icf-ma-ecuaciones-2 (expresiones algebraicas: piezas, términos semejantes, producto como rectángulo,
// factor común y reemplazar con negativos). Las preguntas usan las piezas del taller de don Efra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-2'] = {
    saludo: 'Hoy las letras se vuelven piezas que se pueden contar, juntar y armar como rectángulos. Yo te pregunto y tú lo ves en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Un cuadrado de lámina mide x de lado. ¿Cómo se escribe su área?', [
        no('$2x$', 'Eso sería sumar dos lados, como medir un borde. El área es lado por lado, no lado más lado.'),
        si('$x^2$'),
        no('$x$', 'Una barra de x por 1 ya vale x. ¿El cuadrado grande ocupa lo mismo que una barra delgada?'),
      ], 'Mira cómo se nombran las piezas.'),
      1: q('Don Efra tiene dos cuadrados, tres barras y un cuadrito, todos revueltos en la mesa. Si los ordena, ¿cambia la expresión?', [
        no('Sí, el orden cambia el valor', 'Cuando cuentas monedas revueltas o en fila, ¿tienes más plata en un caso que en otro?'),
        si('No, solo importa cuántas hay de cada clase'),
        no('Sí, hay que ponerlas siempre de mayor a menor', 'Ordenar ayuda a leer, pero ¿cambia cuánto suman las piezas?'),
      ], 'Mira el montón revuelto.'),
      3: q('Tienes $3x^2 + 5x + 7 - 3x - 3$. ¿Qué puedes juntar?', [
        no('El $3x^2$ con el $-3x$', 'Los dos tienen un 3, pero uno es un cuadrado grande y el otro una barra. ¿Son la misma pieza?'),
        si('Las equis con las equis y los números con los números'),
        no('Todo en un solo término', 'Un cuadrado, una barra y un cuadrito no forman una sola pieza. ¿Qué se puede sumar con qué?'),
      ], 'Lo semejante se junta. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un menos delante de un término lo quita. Si tienes 9 barras y quitas 6, ¿cuántas quedan?' }] },
      5: {
        antes: [{ elige: '$(x + 5)(x + 2)$ es un rectángulo de lados $x + 5$ y $x + 2$. ¿En cuántos pedazos se parte?', opciones: [
          no('Dos: $x \\cdot x$ y $5 \\cdot 2$', 'Cada lado tiene dos tramos. Si cortas una hoja en dos a lo largo y en dos a lo ancho, ¿cuántos trozos salen?'),
          si('Cuatro pedazos'),
          no('Tres pedazos', 'Cuenta otra vez los cruces: cada tramo de un lado se cruza con cada tramo del otro.'),
        ], bien: 'Mira cómo se juntan las franjas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una baldosa que agrandas 5 cm por un lado y 2 por el otro: aparecen dos franjas nuevas y una esquinita.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Las dos franjas juntas dan el término del medio y la esquina da el número suelto.' }],
        pistas: ['Busca dos números que sumen 11.', 'De esos, ¿cuáles multiplicados dan 24?'],
      },
      7: q('En $10x + 15$, ¿qué número divide exacto a los dos términos?', [
        no('10', 'Diez entra en 10x, pero 15 entre 10 no da exacto. ¿Hay uno más pequeño que entre en los dos?'),
        no('15', 'Quince es más grande que 10: no puede dividir exacto a 10x.'),
        si('5'),
      ], 'Ese es el alto que comparten. Mira.'),
      8: { pistas: ['Busca un número que divida a 14 y también a 35.', 'Con 7 filas, ¿cuánto queda en cada fila?'] },
      9: {
        antes: [{ elige: '¿Cuánto vale $3x^2$ si $x = -2$?', opciones: [
          no('$-12$', 'Ese sale si el menos se queda afuera del cuadrado. ¿Qué pasa al multiplicar un negativo por sí mismo?'),
          no('36', 'Eso pasaría si el 3 también se elevara. ¿El cuadrado está sobre el 3 o solo sobre la x?'),
          si('12'),
        ], bien: 'El paréntesis decide. Mira.' }],
        despues: [{ vamos: 9, otra: 'El paréntesis es como una bolsa: lo que está adentro se eleva junto. Lo que queda afuera, como el 3, espera su turno.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el cuadrado, después el por 2. Un negativo al cuadrado siempre queda positivo.' }] },
      11: q('Un rectángulo mide x de ancho y $2x + 4$ de largo. ¿Qué es el perímetro?', [
        no('Ancho por largo', 'Multiplicar los lados mide lo que cubre por dentro. El perímetro es el borde: ¿se recorre o se rellena?'),
        no('Un ancho más un largo', 'Eso es solo media vuelta. ¿Cuántos lados tiene un rectángulo?'),
        si('Dos anchos más dos largos'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Escribe primero el largo con la letra.', 'Área: ¿se suman o se multiplican los lados?'] },
      13: { pistas: ['$5a + 5b$ tiene un número común: sácalo.', 'Lo que queda dentro del paréntesis ya lo conoces.'] },
      14: q('Una máquina cobra 2 mil fijos y 3 mil por hora: $3x + 2$. Si dibujas cada pareja hora y cobro como punto, ¿qué ves?', [
        no('Puntos regados sin orden', 'Cada hora suma lo mismo. Si siempre subes igual, ¿los puntos saltan de cualquier forma?'),
        si('Puntos en fila, sobre una recta'),
        no('Una curva que sube cada vez más rápido', 'Eso pasaría si cada hora costara más que la anterior. Aquí cada hora suma lo mismo.'),
      ], 'Ahí empieza la función lineal.'),
    },
    final: { elige: 'Para cerrar: un jardín mide x de ancho y $x + 3$ de largo. ¿Qué expresión da su área?', opciones: [
      no('$4x + 6$', 'Ese es el borde: dos anchos y dos largos. El área es lo que cubre el pasto.'),
      si('$x^2 + 3x$'),
      no('$2x + 3$', 'Sumaste un ancho y un largo. El área multiplica los lados: piensa en el rectángulo con sus pedazos.'),
    ], bien: 'Piezas que se cuentan, rectángulos y paréntesis: ya lees expresiones.' },
    nota: 'Las piezas solo sirven para valores positivos: con números negativos el área de lámina ya no tiene sentido y se usa la regla del signo.',
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-3.js
// Clase con tutor de icf-ma-ecuaciones-3 (sistemas de dos ecuaciones: dos pistas a la vez, restar recibos, suponer que todos
// son iguales, suma y diferencia, contar cosas y contar dinero). Las preguntas parten del puerto de Nidia.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-3'] = {
    saludo: 'Hoy vas a resolver problemas con dos datos escondidos a la vez, sin adivinar. Yo te pregunto primero y la figura te muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Dos números suman 10. ¿Cuántas parejas cumplen esa pista?', [
        no('Una sola', 'Prueba: 1 y 9, 4 y 6, 7 y 3… ¿se acaban pronto?'),
        si('Muchas'),
        no('Ninguna', 'Busca una pareja cualquiera que sume 10. ¿La encontraste?'),
      ], 'Por eso hace falta otra pista. Mira.'),
      1: q('Faro 1: x y y suman 10. Faro 2: x es 4 más que y. ¿Cuántas lanchas cumplen las dos pistas?', [
        no('Muchas, como cada faro', 'Cada faro solo alumbra muchas, pero aquí la lancha tiene que estar en las dos luces a la vez.'),
        si('Una sola'),
        no('Ninguna: las pistas chocan', 'Prueba con una pareja que se lleve 4 y mira si alguna suma 10.'),
      ], 'Mira dónde se cruzan.'),
      2: { pistas: ['Prueba parejas que sumen 12 y fíjate cuál tiene una el doble de la otra.', 'Si el segundo es y, el primero es 2y: juntos son tres veces y.'] },
      3: {
        antes: [{ elige: 'Tres cuadros y dos círculos valen 19; tres cuadros y cinco círculos, 25. ¿Qué explica los 6 de diferencia?', opciones: [
          no('Los cuadros', 'Los dos recibos tienen tres cuadros. ¿Algo que es igual en los dos puede explicar la diferencia?'),
          si('Los tres círculos de más'),
          no('No se puede saber sin probar números', 'Compara los recibos renglón por renglón: ¿qué cambió de uno al otro?'),
        ], bien: 'Lo igual desaparece. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos piden lo mismo en la tienda, pero uno agrega dos panes y paga 2 mil más, cada pan vale mil. Lo igual no cuenta.' }],
      },
      4: { antes: [{ solo: 'cero', di: 'Compara los dos recibos: lo que se repite no explica la diferencia. Lo que cambió, sí.' }] },
      5: {
        antes: [{ elige: 'Hay 12 animales entre gallinas y vacas, con 34 patas. Si supones que todos son gallinas, ¿cuántas patas habría?', opciones: [
          no('34 patas', 'Ese es el total real, con vacas incluidas. Si todos tuvieran 2 patas, ¿cuánto sumaría?'),
          no('48 patas', 'Eso sería si todos fueran vacas, de 4 patas. Aquí supones que todos son gallinas.'),
          si('24 patas'),
        ], bien: 'Y lo que falta dice cuántas vacas hay. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como cambiar monedas de 200 por monedas de 500: cada cambio sube 300. Cuentas cuántos cambios hacen falta para llegar.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Imagina que las 16 boletas son de 3 mil. Lo que falta para 78 lo da cambiar algunas por boletas de 8.' }],
        pistas: ['¿Cuánto suman 16 boletas de 3 mil?', 'Cada boleta que pasa de 3 a 8 suma 5 más.'],
      },
      7: q('Dos números suman 36 y se llevan 6. Si le quitas la ventaja al mayor, ¿qué queda?', [
        no('Dos números distintos que suman 36', 'Si le quitas 6 al mayor, ya no se llevan nada. ¿Qué pasa con dos números que no se llevan nada?'),
        si('Dos números iguales'),
        no('El mayor solo', 'Quitar la ventaja no borra al menor: los dos siguen ahí. ¿Cómo quedan entre sí?'),
      ], 'Ahí está el truco. Mira.'),
      8: { pistas: ['Quita primero los 8 años que se llevan.', 'Lo que queda son dos edades iguales: repártelo.'] },
      9: q('100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas ecuaciones necesitas?', [
        no('Una sola, con todo junto', 'Hay dos datos escondidos. Con una sola pista, ¿cuántas parejas la cumplen?'),
        si('Dos: una para las boletas y otra para el dinero'),
        no('Tres: una por cada precio y una por el total', 'Solo hay dos totales en el enunciado. ¿Qué cuenta cada uno?'),
      ], 'Mira cómo se arma cada una.'),
      10: { pistas: ['Supón que los 40 son de 4 mil.', 'Cada cuaderno que pasa a 8 mil suma 4 más: ¿cuántos cambios hacen falta?'] },
      11: q('Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. ¿Qué debe tener cada ecuación?', [
        no('Las dos compras sumadas', 'Si juntas las compras, pierdes cuál total era de cuál. ¿Qué compra dio 13?'),
        si('Una compra con su propio total'),
        no('Las arepas en una y las gaseosas en otra', 'Ninguna compra fue solo de arepas. Cada recibo tiene de las dos cosas.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Una ecuación cuenta las cosas: manillas más llaveros.', 'La otra cuenta el dinero: cada cosa con su precio.'] },
      13: { pistas: ['¿Qué parte del total es el 20 %?', 'Si 4 L son una quinta parte, ¿cuánto es todo?'] },
      14: q('La lancha A cobra 10 fijos y 2 por hora; la B, 4 por hora sin fijo. ¿Qué significa el cruce de sus rectas?', [
        no('Que la A siempre es más barata', 'Al principio la A ya cobra 10 y la B nada. ¿Qué pasa después de muchas horas?'),
        si('Las horas en que las dos cobran lo mismo'),
        no('Que ya no se puede alquilar', 'Un cruce en la gráfica no apaga nada. ¿Qué tienen igual los dos planes en ese punto?'),
      ], 'Y a cada lado gana uno.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 20 monedas de 500 y de 1 000 que suman 14 000. ¿Qué haces primero?', opciones: [
      no('Divido 14 000 entre 20', 'Eso da un promedio, pero las monedas no valen todas igual. ¿Qué pasa si supones que todas son de una clase?'),
      si('Supongo que todas son de 500 y miro cuánto falta'),
      no('Pruebo números hasta que salga', 'Puede funcionar, pero hay un camino seguro. ¿Qué hiciste con las gallinas y las vacas?'),
    ], bien: 'Una ecuación por cada total y la pareja que cumple las dos: ya resuelves sistemas.' },
    nota: 'Los métodos de restar y suponer son atajos de la eliminación; en el colegio se ven también la sustitución y la igualación.',
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-4.js
// Clase con tutor de icf-ma-ecuaciones-4 (desigualdades: mayor y menor en la recta, muchas respuestas, el signo que se voltea,
// como máximo y al menos, redondear hacia arriba). Las preguntas parten del montacargas de Julián.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-4'] = {
    saludo: 'Hoy vas a trabajar con límites: «como máximo», «al menos», «menos de». Ya no hay un solo número correcto, sino muchos. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuál es menor: $-5$ o $-3$?', [
        no('$-3$, porque 3 es más pequeño que 5', 'Piensa en deudas: ¿quién tiene menos, el que debe 5 o el que debe 3?'),
        si('$-5$'),
        no('Son iguales: los dos son negativos', 'Dos temperaturas bajo cero no son iguales: ¿hace más frío a 5 o a 3 bajo cero?'),
      ], 'En la recta se ve claro. Mira.'),
      1: q('Un montacargas aguanta como máximo 300 kg y cada caja pesa 40. ¿Cuántas cajas puede subir?', [
        no('Solo 7, exactamente', 'Con 3 cajas, ¿se pasa del límite? Piensa si hay una sola respuesta o varias.'),
        si('Cualquier cantidad hasta 7'),
        no('Hasta 8, porque casi llega', 'Calcula cuánto pesan 8 cajas. ¿Pasa o no pasa de 300?'),
      ], 'Mira dónde pita.'),
      2: { pistas: ['Ubica cada pareja en la recta.', 'Con negativos, el que está más lejos del cero es el menor.'] },
      3: q('Pintas los números mayores que 2. ¿El 2 entra?', [
        no('Sí, el 2 está en el borde', 'Pregúntate: ¿2 es mayor que 2? Estar en el borde no basta.'),
        si('No, el círculo queda vacío'),
        no('Depende de si es entero', 'Eso no cambia nada: la pregunta es si 2 cumple «mayor que 2».'),
      ], 'Mira cuándo sí entra.'),
      4: { pistas: ['«Menor o igual» deja entrar al borde.', '¿Hacia qué lado están los números menores que −1?'] },
      5: {
        antes: [{ elige: 'Tres es menor que cinco. Si multiplicas los dos por $-1$, ¿cómo quedan?', opciones: [
          no('$-3 < -5$, sigue igual', 'Ubica $-3$ y $-5$ en la recta. ¿Cuál quedó más a la izquierda?'),
          si('$-3 > -5$: el signo se voltea'),
          no('Quedan iguales', 'Siguen siendo números distintos. ¿Cuál está a la derecha del otro?'),
        ], bien: 'Mira el reflejo en la recta.' }],
        despues: [{ vamos: 5, otra: 'Multiplicar por menos uno es mirar la recta en un espejo puesto en el cero: lo que estaba a la derecha queda a la izquierda.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Para dejar sola la x tienes que dividir. Fíjate bien en el signo del número que divide.' }],
        pistas: ['¿Entre qué número divides para despejar x?', 'Ese número es negativo: prueba un valor de x y mira si la desigualdad se sigue cumpliendo.'],
      },
      7: q('«Como máximo 10 personas» en un ascensor. ¿Pueden subir 10?', [
        no('No, tienen que ser menos', 'Si el aviso dice máximo 10, ¿está prohibido llegar justo a 10?'),
        si('Sí, el 10 entra'),
        no('Sí, y hasta 11 si son delgadas', 'El límite es de personas, no de peso. ¿Se puede pasar del máximo?'),
      ], 'Las palabras dicen qué signo va. Mira.'),
      8: { pistas: ['Quita primero la entrada de los 100 mil.', 'Lo que queda, ¿cuántas veces alcanza para 9?'] },
      9: {
        antes: [{ elige: 'Un vendedor gana 12 mil por venta y quiere al menos 150 mil. $150 \\div 12 = 12.5$. ¿Cuántas ventas necesita?', opciones: [
          no('12 ventas', 'Calcula cuánto gana con 12. ¿Llega a 150?'),
          si('13 ventas'),
          no('12.5 ventas', 'Media venta no existe: o vende o no vende. ¿Con cuál entero sí llega?'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 9, otra: 'Si necesitas 12.5 litros y venden botellas de un litro, con 12 te falta. Con «al menos» se sube al siguiente entero.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'Aquí nadie se puede quedar: si sobra gente después de llenar los buses, hace falta uno más.' }],
        pistas: ['¿Cuántas personas llevan 4 buses?', 'Si quedan personas por fuera, ¿basta con 4?'],
      },
      11: q('Hay que medir al menos 120 cm y menos de 190 cm. ¿Qué bordes entran?', [
        no('Los dos', '«Menos de 190» le pregunta a quien mide 190: ¿190 es menos que 190?'),
        no('Ninguno', '«Al menos 120»: quien mide 120 justos, ¿tiene al menos 120?'),
        si('Solo el 120'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Lee «más de 12» y pregunta: ¿un niño de 12 cumple?', 'Lee «como máximo 17»: ¿alguien de 17 cumple?'] },
      13: { pistas: ['Resta primero lo que pesan las dos personas.', 'Si te da decimal, ¿la caja incompleta cabe?'] },
    },
    final: { elige: 'Para cerrar: una camioneta carga como máximo 600 kg y cada bulto pesa 70. ¿Cuántos bultos lleva como máximo?', opciones: [
      no('9 bultos', 'Calcula cuánto pesan 9 bultos. ¿Pasa del límite?'),
      si('8 bultos'),
      no('8.5 bultos', 'No se carga medio bulto. Con «como máximo», ¿hacia qué lado se redondea?'),
    ], bien: 'Mayor a la derecha, el negativo voltea y cada palabra decide el borde: ya lees desigualdades.' },
    nota: 'Se usan solo desigualdades lineales; las de grado dos y con valor absoluto se ven más adelante.',
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-1.js
// Clase con tutor de icf-ma-espacio-1 (movimientos en el plano: trasladar, reflejar, rotar y homotecia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-1'] = {
    saludo: 'Hoy vas a mover figuras en el plano: correrlas, verlas en un espejo, girarlas y ampliarlas. Todo se reduce a cambiar dos números. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En el punto (2, 3), ¿qué dice el primer número?', [
        no('Cuánto subir', 'Piensa en el orden de lectura: primero se camina por el piso y después se sube. ¿Cuál va primero?'),
        si('Cuánto ir a la derecha'),
        no('Da igual el orden', 'Prueba: (2, 3) y (3, 2), ¿caen en el mismo sitio? Si no, el orden sí importa.'),
      ], 'Mira cómo se ubica.'),
      2: { antes: [{ solo: 'cero', di: 'Un negativo en el primer número es ir a la **izquierda**. Empieza siempre por el primero y luego sube o baja.' }] },
      3: q('Corres un triángulo 4 a la izquierda y 3 hacia abajo. ¿Qué les pasa a sus lados?', [
        no('Se encogen un poco', 'Mover una foto sobre la mesa no la achica. ¿Qué cambia: el tamaño o el lugar?'),
        si('Quedan iguales: solo cambia el lugar'),
        no('Se tuercen hacia donde se mueve', 'Cada punto se mueve exactamente lo mismo. Si todos se mueven igual, ¿cómo se torcería?'),
      ], 'Mira trasladar y luego reflejar.'),
      4: { pistas: ['El espejo es el eje x: la imagen queda justo arriba o abajo del punto, nunca de lado.', 'A está 1 por debajo del eje. ¿Dónde queda lo que está 1 por encima?'] },
      5: {
        antes: [{ elige: 'Giras el punto (3, 1) media vuelta alrededor del origen. ¿A dónde llega?', opciones: [
          no('A (−3, 1)', 'Eso es un espejo en el eje vertical: solo pasó al otro lado. Media vuelta lo deja también abajo.'),
          no('A (1, 3)', 'Cambiar el orden de los números no es girar media vuelta. Imagina el punto del otro lado del centro.'),
          si('A (−3, −1)'),
        ], bien: 'Mira los giros uno por uno.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una manecilla de reloj clavada en el centro: se mueve, pero su largo nunca cambia.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'El punto (0, 5) está arriba. Contra el reloj, un cuarto de vuelta lo lleva hacia la **izquierda**, a la misma distancia del centro.' }],
        pistas: ['El punto viaja por el círculo: no se acerca ni se aleja del centro.', 'Desde arriba, girando contra el reloj, ¿hacia qué lado bajas primero?'] },
      7: {
        antes: [{ elige: 'Amplías un cuadrado con factor 2 desde un punto. ¿Qué le pasa a su área?', opciones: [
          no('Se duplica', 'Cada lado se duplica, sí. Pero el área usa dos lados. ¿Qué pasa al duplicar los dos?'),
          si('Se multiplica por 4'),
          no('Queda igual', 'Las distancias al centro crecieron. Si los lados crecen, ¿el área puede quedar igual?'),
        ], bien: 'Mira con varios factores.' }],
        despues: [{ vamos: 7, otra: 'Es como una baldosa: si la haces el doble de ancha y el doble de larga, caben cuatro baldosas viejas en la nueva.' }],
      },
      8: { pistas: ['La esquina de la copia debe quedar al doble de distancia del centro.', 'Cuenta cuántos cuadrados como el original caben en la copia: no son dos.'] },
      9: q('El punto (2, 1): primero se refleja en el eje y y luego se corre 3 a la derecha. ¿Dónde termina?', [
        no('En (−5, 1)', 'Ese resultado sale al correr primero y reflejar después. Sigue el orden del enunciado.'),
        si('En (1, 1)'),
        no('En (5, 1)', 'Ahí solo hiciste el corrimiento. ¿Qué pasó con el reflejo?'),
      ], 'Mira qué pasa si se cambia el orden.'),
      10: { pistas: ['Media vuelta cambia los dos signos.', 'Bajar 4 solo le resta a la segunda coordenada.'] },
      11: q('Un triángulo pasa de (1, 1), (4, 1), (1, 3) a (−1, 1), (−4, 1), (−1, 3). ¿Qué cambió en cada vértice?', [
        no('Todos se corrieron 2 a la izquierda', 'Revisa (4, 1): si se corriera 2, ¿llegaría a −4?'),
        no('Cambiaron los dos signos', 'Mira la segunda coordenada: ¿alguna pasó a negativa?'),
        si('Solo el signo de la x'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Compara los lados: ¿cuántas veces cabe 2 en 6?', 'Si el tamaño cambió, no es solo trasladar ni girar.'] },
      13: { pistas: ['Primero gira: (4, 0) está a la derecha y un cuarto de vuelta lo sube.', 'Después corre 2 a la derecha: solo cambia la x.'] },
      14: q('Corres la parábola 2 a la derecha. ¿Qué le pasa a su forma?', [
        no('Se abre más', 'Correr no estira. Cada punto se mueve lo mismo, como el triángulo de antes.'),
        si('Queda igual: solo cambia de lugar'),
        no('Se inclina hacia la derecha', 'Si todos los puntos avanzan 2, ¿alguno queda más torcido que otro?'),
      ], 'Mira cómo se mueve la curva.'),
    },
    final: { elige: 'Para cerrar: una figura queda del mismo tamaño, al otro lado del eje y, a la misma altura. ¿Qué movimiento fue?', opciones: [
      no('Una homotecia', 'La homotecia cambia el tamaño, y aquí el tamaño quedó igual.'),
      no('Una rotación de media vuelta', 'Media vuelta también cambiaría la altura de signo. Aquí la altura se quedó.'),
      si('Un reflejo en el eje y'),
    ], bien: 'Cada movimiento cambia los números de los puntos a su manera: ya sabes leerlos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-2.js
// Clase con tutor de icf-ma-espacio-2 (sólidos: caras, aristas y vértices, vistas y desarrollos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-2'] = {
    saludo: 'Hoy vas a mirar cuerpos sólidos por todos lados: contar sus partes, saber qué se ve de frente y abrir una caja en un molde. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Piensa en un dado. ¿Cuántas aristas, es decir bordes, tiene?', [
        no('6, una por cara', 'Las caras son 6, pero cada cara tiene 4 bordes y cada borde lo comparten dos caras. Cuéntalos en un dado.'),
        no('8, una por esquina', 'Las esquinas son los vértices. Un borde va de una esquina a otra: hay más bordes que esquinas.'),
        si('12'),
      ], 'Mira cómo se cuentan las tres cosas.'),
      2: { antes: [{ solo: 'cero', di: 'Una arista es donde se juntan **dos** caras. Si cuentas todos los lados de las caras, cada arista queda contada dos veces.' }] },
      3: {
        antes: [{ elige: 'Dos torres en fila, una de 1 cubo delante y otra de 3 detrás. De frente, ¿qué altura ves en esa columna?', opciones: [
          no('4: se suman las dos', 'Una torre detrás de otra no se monta encima. Piensa en dos personas en fila: ¿ves dos cabezas apiladas?'),
          si('3: la más alta'),
          no('1: la de adelante', 'La de adelante es bajita. ¿La de atrás queda completamente escondida detrás de ella?'),
        ], bien: 'Mira la pila completa.' }],
        despues: [{ vamos: 3, otra: 'Es como una foto de grupo: de cada fila solo se ve la persona más alta, pero en el grupo están todos.' }],
      },
      4: { pistas: ['Mirar de frente es mirar a lo largo de la fila, con todas las torres alineadas.', 'Desde ahí, las torres más bajas quedan detrás de la más alta.'] },
      5: q('Cuatro caras de un cubo están en fila: 1, 2, 3, 4. Al doblar, ¿cuál queda frente a la 1?', [
        no('La 2', 'La 2 está pegada a la 1: comparten un borde. Las caras opuestas nunca se tocan.'),
        si('La 3'),
        no('La 4', 'Al cerrar la vuelta, la 4 se dobla hasta tocar a la 1 por el otro lado. ¿Se tocan las opuestas?'),
      ], 'Mira la fila que da la vuelta.'),
      6: { pistas: ['Al lado de N están M y O: esas la tocan.', 'Salta la que la toca y mira la siguiente.'] },
      7: q('El molde de una pirámide de base cuadrada, ¿cuántos triángulos lleva?', [
        no('3, como todo triángulo', 'Un triángulo tiene 3 lados, pero aquí se cuentan caras. ¿Cuántos lados tiene la base?'),
        si('4, uno por lado de la base'),
        no('5, contando la base', 'La base es un cuadrado, no un triángulo. Cuenta solo las caras que suben a la punta.'),
      ], 'Mira los moldes de otros cuerpos.'),
      8: { pistas: ['Un hexágono tiene 6 lados.', 'Cada lado de la base aporta un rectángulo al costado.'] },
      9: {
        antes: [{ elige: 'Seis cuadrados pegados en una sola fila larga. ¿Se doblan en un cubo?', opciones: [
          no('Sí: son seis, como las caras', 'Tener seis caras no basta: importa dónde quedan al doblar. Da la vuelta con la fila: ¿dónde cae la quinta?'),
          si('No: al dar la vuelta, una cara cae sobre otra'),
          no('Sí, si se dobla con cuidado', 'No es asunto de cuidado. Cuatro caras ya dan la vuelta completa: ¿qué tapa los dos extremos?'),
        ], bien: 'Compáralo con la cruz.' }],
        despues: [{ vamos: 9, otra: 'Piensa en envolver un regalo: una tira da la vuelta y quedan dos huecos, uno a cada lado. Ahí van las tapas.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos reglas para revisar un molde: nunca más de **cuatro** en fila, y las dos tapas a **lados distintos** de la tira.' }] },
      11: q('Una fila de 3 cubos con 2 más encima del de la izquierda. De frente, ¿qué ves en la columna izquierda?', [
        no('5 cubos: todos juntos', 'De frente se mira cada columna por separado. Los de las otras columnas no se suben a esa.'),
        si('Una torre de 3'),
        no('Un solo cubo', 'Eso se vería desde arriba. De frente sí se nota lo que está apilado.'),
      ], 'Ahora mira cada opción.'),
      12: { pistas: ['Cuenta columna por columna, de izquierda a derecha.', 'Solo una columna tiene algo encima.'] },
      13: { pistas: ['Un cono de frente se ve como triángulo; una esfera, como círculo.', '¿Qué cuerpo redondo tiene los costados rectos?'] },
      14: q('Para ubicar un cubo en una pila, ¿cuántos números necesitas?', [
        no('Dos, como en el plano', 'En el plano no había altura. Aquí los cubos se apilan: ¿qué número falta?'),
        si('Tres: ancho, fondo y altura'),
        no('Uno: su número en la pila', 'Un número de lista no dice dónde queda. Dos cubos distintos pueden estar a la misma distancia de la esquina.'),
      ], 'Mira cómo se leen.'),
    },
    final: { elige: 'Para cerrar: dos torres de 2 y 4 cubos están en fila, una detrás de otra. ¿Qué es cierto?', opciones: [
      no('De frente se ve una torre de 6', 'Una detrás de otra no se suman en la vista. ¿Qué tapa a cuál?'),
      no('Hay 4 cubos en total', 'La torre baja queda escondida, pero sigue ahí. ¿Desaparecen los cubos que no ves?'),
      si('De frente se ve una torre de 4 y en total hay 6 cubos'),
    ], bien: 'La vista muestra la torre más alta y el total cuenta todas: ya lees un sólido desde cualquier lado.' },
  };
})();
;
//#archivo js/tutor-icf-ma-espacio-3.js
// Clase con tutor de icf-ma-espacio-3 (coordenadas: distancia y punto medio, polares y 3D).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-3'] = {
    saludo: 'Hoy vas a medir distancias entre puntos, ubicar cosas girando y caminando, y salir del papel al espacio. Restas, promedios y Pitágoras hacen casi todo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Vas de (1, 1) a (3, 5) en escalera. ¿Cuánto caminas hacia la derecha?', opciones: [
          no('3, el número de llegada', 'Ya estabas en 1, no en 0. ¿Cuánto te falta desde donde arrancas?'),
          si('2, la resta de las x'),
          no('4, la resta de las y', 'Esa resta es la subida. A los lados mandan las primeras coordenadas.'),
        ], bien: 'Mira la escalera y la recta.' }],
        despues: [{ vamos: 0, otra: 'Es como cruzar un parque: por los andenes das la vuelta en escalera; por el pasto vas derecho, y ese atajo es la hipotenusa.' }],
      },
      2: { pistas: ['De lado se camina la resta de las x: de 1 a 6.', 'La esquina de la escalera queda a la altura del punto de salida y debajo del de llegada.'] },
      3: q('Entre (1, 2) y (7, 10), ¿cómo hallas el punto del medio?', [
        no('Restando las coordenadas', 'Restar te da cuánto se camina, no dónde queda la mitad. ¿Qué número queda justo entre 1 y 7?'),
        si('Promediando las x y las y'),
        no('Sumando las coordenadas', 'Sumar 1 y 7 da 8, que queda más allá de los dos puntos. Falta algo para quedar en medio.'),
      ], 'Mira las dos cuentas.'),
      4: { pistas: ['La x del medio está entre 2 y 5, a la misma distancia de los dos.', 'Haz lo mismo con las alturas 1 y 5.'] },
      5: q('En polares empiezas mirando a la derecha. Giras un cuarto de vuelta contra el reloj. ¿Hacia dónde miras?', [
        no('Hacia abajo', 'Contra el reloj es al revés de las manecillas. Desde las tres, ¿las manecillas bajan o suben?'),
        si('Hacia arriba'),
        no('Hacia la izquierda', 'Para mirar a la izquierda hay que girar media vuelta. Un cuarto es la mitad de eso.'),
      ], 'Mira los giros.'),
      6: { pistas: ['El punto (0, 7) no está ni a la derecha ni a la izquierda.', 'Desde la derecha, ¿cuánto giras para mirar hacia allá?'] },
      7: q('Un bombillo está 4 m a la derecha, 2 m al fondo y a cierta altura. ¿Qué te falta para ubicarlo?', [
        no('Nada: con dos números basta', 'Con dos números lo ubicas en el piso. Pero el bombillo cuelga del techo.'),
        si('Su altura, un tercer número'),
        no('El ángulo con la pared', 'No hace falta girar. Ya dijiste derecha y fondo: ¿qué dirección falta?'),
      ], 'Mira cómo se mide la distancia en 3D.'),
      8: { antes: [{ solo: 'cero', di: 'Primero mueve la sombra del dron por el piso con los dos primeros números. Después súbelo con el tercero.' }] },
      9: {
        antes: [{ elige: 'Una cometa tiene la cuerda de 10 m a 30° del piso. ¿Qué tan alta está?', opciones: [
          no('A 10 m', 'Eso sería con la cuerda totalmente vertical. A 30° va bastante inclinada.'),
          si('A 5 m'),
          no('A 30 m', 'Los grados no son metros. Y la cometa no puede estar más alta que el largo de su cuerda.'),
        ], bien: 'Mira de dónde sale con el seno.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una escalera recostada a la pared: el seno dice qué tanto de su largo se vuelve altura y el coseno, qué tanto se vuelve piso.' }],
      },
      10: { antes: [{ solo: 'cero', di: '150° es pasar arriba y seguir un poco hacia la izquierda. La altura que alcanzas sale del seno del giro.' }],
        pistas: ['150° queda entre mirar arriba y mirar a la izquierda.', 'El seno de 150° es el mismo de 30°: ¿qué parte de 6 pasos es eso?'] },
      11: q('Una caja está en (3, 4, 12) desde la esquina de una bodega. ¿Cómo hallas su distancia a la esquina?', [
        no('Sumando 3 + 4 + 12', 'Eso es ir por las aristas, dando vueltas. La distancia es en línea recta.'),
        no('Con 3 y 4: la raíz de 25', 'Eso mide solo por el piso. ¿Dónde quedó la altura?'),
        si('Sumando los tres cuadrados y sacando la raíz'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['Eleva al cuadrado 6, 2 y 3.', 'Suma los tres cuadrados: ¿de qué número es cuadrado esa suma?'] },
      13: { pistas: ['270° son tres cuartos de vuelta desde la derecha.', 'Derecha, arriba, izquierda… ¿y después?'] },
      14: q('Un punto da vueltas en el radar. ¿Qué hace su altura mientras gira?', [
        no('Crece sin parar', 'Si el punto vuelve al mismo lugar cada vuelta, ¿puede su altura crecer siempre?'),
        si('Sube y baja, y se repite cada vuelta'),
        no('Se queda igual', 'Arriba del círculo y abajo del círculo no están a la misma altura.'),
      ], 'Mira la onda que dibuja.'),
    },
    final: { elige: 'Para cerrar: un dron sale de (0, 0, 0) y llega a (2, 3, 6). ¿Cuánto mide el viaje en línea recta?', opciones: [
      no('11, sumando los números', 'Sumar es ir por las aristas. El dron vuela derecho.'),
      no('La raíz de 13, con los dos primeros', 'Ese es el recorrido por el piso. Al dron también lo subiste.'),
      si('7'),
    ], bien: 'Restas para los lados, promedios para el medio y Pitágoras con todos los cuadrados: ya mides en el plano y en el espacio.' },
    nota: 'El coseno de 30° es aproximado (0.87); en los problemas se usa así.',
  };
})();
;
//#archivo js/tutor-icf-ma-finanzas-1.js
// Clase con tutor de icf-ma-finanzas-1 (porcentajes de una cantidad, capital, tasa y período, interés simple y compuesto,
// cuándo se duplica la plata y errores comunes). Las preguntas siguen los ahorros de Mateo y de su abuela.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-1'] = {
    saludo: 'Hoy vas a entender por qué una deuda crece y por qué ahorrar temprano rinde más. Yo te pregunto antes y la figura te muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Mateo tiene 80 000 pesos. ¿Cuánto es el 10 %?', [
        no('800', 'Ese sería el 1 %: corriste el punto dos lugares. El 10 % es una de diez partes.'),
        si('8 000'),
        no('70 000', 'Eso es lo que queda si le quitas el 10 %. Te preguntan el pedazo, no lo que sobra.'),
      ], 'Con ese pedazo se arman los demás. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Arma el 12 % como 10 % más dos veces el 1 %. Saca primero el 10 % de 350 000.' }] },
      3: q('Se prestan 750 000 al 4 % mensual durante 3 meses. ¿Cuántas veces se cobra el 4 %?', [
        no('Una vez', 'La tasa dice «mensual»: se cobra cada mes. ¿Cuántos meses dura el préstamo?'),
        si('Tres veces'),
        no('Doce veces', 'Doce son los meses de un año, pero el préstamo no dura un año. ¿Cuánto dura?'),
      ], 'Mira cómo se arma el interés.'),
      4: { pistas: ['El 1 % de 900 000 se saca corriendo el punto dos lugares.', 'Ese interés se repite cada mes. Al final, suma el capital.'] },
      5: q('Prestas 200 mil al 10 % por un año. ¿Cuánto te devuelven al final?', [
        no('20 mil', 'Eso es solo lo que se paga por usar tu plata. ¿Y los 200 mil que prestaste?'),
        si('220 mil'),
        no('210 mil', 'Mira cuánto es el 10 % de 200 mil. ¿Es 10 mil?'),
      ], 'Capital más interés. Mira.'),
      7: q('200 mil al 3 % mensual simple. El primer mes se ganan 6 mil. ¿Cuánto se gana el tercer mes?', [
        no('Más de 6 mil, porque ya hay más plata', 'Eso pasa en otra clase de interés. En el simple, ¿de qué cantidad se saca siempre el 3 %?'),
        si('6 mil, igual que el primero'),
        no('18 mil', 'Ese es lo ganado en los tres meses juntos. La pregunta es solo por el tercer mes.'),
      ], 'Simple suma lo mismo. Mira.'),
      8: { pistas: ['Un bloque es el 6 % de 150.', 'Cinco bloques encima del capital.'] },
      9: {
        antes: [{ elige: '360 000 pesos al 3 % mensual simple, 8 meses. ¿Qué calculas primero?', opciones: [
          no('360 000 por 8', 'Multiplicar el capital por los meses no tiene sentido: no te cobran la deuda ocho veces.'),
          si('El interés de un mes'),
          no('El 3 % de 8', 'El porcentaje se saca de la plata, no de los meses. ¿De qué cantidad sale el 3 %?'),
        ], bien: 'Mira cada cuenta.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un arriendo: cada mes pagas lo mismo, así que el total es el pago de un mes por los meses. El interés simple funciona igual.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el interés de un mes. Después pregúntate cuántas veces cabe ese pedazo en el total cobrado.' }] },
      11: {
        antes: [{ elige: 'Dos ahorros de 200 mil al 50 % anual: uno simple y otro compuesto. Al año 1 tienen 300 mil. ¿Y al año 2?', opciones: [
          no('Los dos tienen 400 mil', 'El compuesto saca el 50 % de lo que hay ahora. ¿Cuánto hay al empezar el año 2?'),
          si('El compuesto tiene más'),
          no('El simple tiene más', 'El simple suma siempre 100 mil. ¿El compuesto suma más o menos que eso en el año 2?'),
        ], bien: 'El interés también gana interés. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una bola de nieve que rueda: cada vuelta recoge nieve según lo grande que ya está. La del simple recoge siempre lo mismo.' }],
      },
      12: { pistas: ['Año 1: el 10 % de 1 000 encima.', 'Año 2: el 10 % de lo que había al cerrar el año 1.'] },
      13: { antes: [{ solo: 'cero', di: 'Avanza de a un año y mira la barra del compuesto: cada año sube un poco más que el anterior.' }] },
      14: q('600 000 al 5 % compuesto. Al año 1 hay 630 000. ¿De qué cantidad se saca el 5 % del año 2?', [
        no('De 600 000, lo que se ahorró', 'Eso sería interés simple. En el compuesto, ¿qué hay en la cuenta al empezar el año 2?'),
        si('De 630 000'),
        no('De 30 000, lo que se ganó', 'El interés sale de todo lo que hay, no solo de lo ganado. ¿Cuánto hay en total?'),
      ], 'Mira año por año.'),
      15: { pistas: ['El 25 % es la cuarta parte.', 'Para el año 2, saca la cuarta parte de lo que dio el año 1.'] },
      16: q('Una tasa es del 2 % mensual y el préstamo dura un año. ¿Cuántas veces se cobra el 2 %?', [
        no('Una vez', 'La tasa es por mes, no por año. ¿Cuántos meses tiene un año?'),
        si('Doce veces'),
        no('Dos veces', 'El 2 es la tasa, no el tiempo. Cuenta los períodos que caben en el plazo.'),
      ], 'Tasa y tiempo deben hablar del mismo período.'),
      17: { pistas: ['Cuenta los trimestres de un año.', 'Cada trimestre suma el 5 %.'] },
      18: {
        antes: [{ elige: 'Un crédito cobra 1.5 % mensual simple durante 2 años. ¿Por cuántos períodos multiplicas?', opciones: [
          no('Por 2', 'Los 2 están en años y la tasa en meses: no hablan el mismo idioma. Pásalos a meses.'),
          si('Por 24'),
          no('Por 12', 'Doce meses es un año. ¿Cuánto dura el crédito?'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 18, otra: 'Si te pagan por hora y trabajaste dos días, primero cuentas las horas, no los días. Con la tasa pasa igual.' }],
      },
      19: {
        antes: [{ solo: 'cero', di: 'Pasa todo a meses: dos años y medio son 30 meses. Luego mira cuántos trimestres de 3 meses caben.' }],
        pistas: ['Un trimestre son 3 meses.', '¿Cuántas veces cabe 3 en 30?'],
      },
      20: q('Al 10 % anual, ¿cuál duplica la plata primero: simple o compuesto?', [
        no('El simple', 'El simple suma siempre el 10 % del inicio. ¿Y la otra cuenta, que gana sobre lo ganado, suma más o menos?'),
        si('El compuesto'),
        no('Los dos al mismo tiempo', 'Si al año 2 ya tienen distinto, ¿cómo llegarían juntos al doble?'),
      ], 'Mira cuántos años tarda cada uno.'),
      21: { pistas: ['La raya del doble está en dos veces lo de hoy.', 'Busca el primer año en que cada punto queda encima de la raya.'] },
      22: { pistas: ['Sube la tasa al 20 %.', 'Avanza año por año hasta que el compuesto pase la raya.'] },
      23: q('2 000 000 al 20 % compuesto. Al año 1 hay 2 400 000. ¿Cuánto se gana en el año 2?', [
        no('400 000, como el año 1', 'Eso es tratar el compuesto como simple. ¿De qué cantidad se saca el 20 % del año 2?'),
        si('480 000'),
        no('800 000', 'Eso sería el doble del año 1. El 20 % de 2 400 000, ¿da tanto?'),
      ], 'Mira los dos errores.'),
      24: { pistas: ['¿Cuánto había al cerrar el año 1?', 'El 10 % de ese saldo es lo que se suma en el año 2.'] },
      25: q('100 mil al 10 % compuesto. ¿Qué debe decir la tabla en el año 0?', [
        no('110 mil', 'En el año 0 todavía no ha pasado ningún año. ¿Ya se ganó algún interés?'),
        si('100 mil'),
        no('10 mil', 'Ese sería el interés de un año. En el año 0, ¿qué hay en la cuenta?'),
      ], 'Mira cómo se descartan las tablas.'),
      26: { pistas: ['En el mes 0 está la deuda original.', 'Cada mes se multiplica por 1.2.'] },
      27: {
        antes: [{ solo: 'cero', di: 'La abuela tiene menos tasa, pero cada año gana sobre lo ganado. Avanza despacio y compara año por año.' }],
        pistas: ['El simple de Mateo suma 12 mil cada año.', 'El compuesto de la abuela multiplica por 1.1: busca cuándo lo alcanza.'],
      },
    },
    final: { elige: 'Para cerrar: una tarjeta cobra 3 % mensual compuesto y no pagas nada en 3 meses. ¿Qué pasa con la deuda?', opciones: [
      no('Sube exactamente el 9 %', 'Sumar 3 + 3 + 3 trata el compuesto como simple. ¿De qué saldo se cobra el segundo mes?'),
      si('Sube un poco más del 9 %'),
      no('Sube el 3 %, porque es la tasa', 'El 3 % es de un mes. Pasan tres meses: ¿se cobra una sola vez?'),
    ], bien: 'Simple suma, compuesto multiplica, y tasa y tiempo en el mismo período: ya entiendes el interés.' },
    nota: 'Se usan tasas fijas y sin cobros extra; los créditos reales suman seguros y comisiones, y los bancos anuncian tasas efectivas anuales.',
  };
})();
;
//#archivo js/tutor-icf-ma-finanzas-2.js
// Clase con tutor de icf-ma-finanzas-2 (precios: porcentajes, contado y crédito, multiplicador, IVA de ida y vuelta,
// descuentos seguidos, cuotas con abono fijo y errores comunes). Las preguntas pasan por la tienda de doña Rosa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-2'] = {
    saludo: 'Hoy vas a leer precios como un experto: descuentos, IVA y cuotas. Ya no te van a engañar con un «60 % de descuento». Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Unos audífonos de 64 000 tienen 15 % de descuento. ¿Cómo armas el 15 %?', [
        no('Dividiendo entre 15', 'Dividir entre 15 da una de quince partes, no quince de cien. ¿Qué pedazos fáciles conoces?'),
        si('El 10 % más el 5 %'),
        no('El 10 % más el 1 %', 'Eso da 11 %. ¿Qué pedazo es la mitad del 10 %?'),
      ], 'Mira los pedazos.'),
      2: { antes: [{ solo: 'cero', di: 'Saca el 10 % corriendo el punto y toma la mitad para el 5 %. Lo que se paga es el precio menos esos dos pedazos.' }] },
      3: q('Una nevera de 1 800 000 se paga en 12 cuotas de 175 000. ¿Pagas más, menos o igual que de contado?', [
        no('Igual: es el mismo precio repartido', 'Multiplica 12 por 175 000 y compáralo con 1 800 000. ¿Da lo mismo?'),
        si('Más'),
        no('Menos: cada cuota es pequeña', 'Cada cuota es pequeña, pero son muchas. ¿Cuánto suman todas?'),
      ], 'Ese extra tiene nombre. Mira.'),
      4: { pistas: ['Cuenta 8 cuotas en la barra.', 'Compara ese total con el precio de contado.'] },
      5: q('Un descuento del 30 %: ¿por cuánto multiplicas el precio para saber lo que pagas?', [
        no('Por 0.3', 'Eso te da el pedazo que te quitan, no lo que pagas. ¿Qué parte del precio queda?'),
        si('Por 0.7'),
        no('Por 1.3', 'Multiplicar por más de 1 sube el precio. Un descuento, ¿lo sube o lo baja?'),
      ], 'Eso es el multiplicador. Mira.'),
      6: { pistas: ['Un descuento deja menos del precio: menos de 1.', 'Un aumento deja más del precio: más de 1.'] },
      7: {
        antes: [{ elige: 'Algo cuesta 357 mil con IVA del 19 %. ¿Cómo hallas el precio sin IVA?', opciones: [
          no('Le quito el 19 % a 357', 'El 19 % se sacó de la base, no de 357. Si lo sacas de 357, ¿quitas lo mismo que se sumó?'),
          si('Divido 357 entre 1.19'),
          no('Multiplico 357 por 0.81', 'Eso es quitarle el 19 % a 357, con otra cara. ¿De qué precio salió el IVA?'),
        ], bien: 'Ir es multiplicar; volver es dividir. Mira.' }],
        despues: [{ vamos: 7, otra: 'Si subiste tres pisos en ascensor, para volver bajas tres pisos, no «el 19 % del edificio». Volver es deshacer lo mismo que se hizo.' }],
      },
      8: { pistas: ['El 10 % se saca de la base, no de 550.', '¿Qué base por 1.1 da 550?'] },
      9: q('Un recibo dice 833 000 con IVA del 19 %. ¿Qué parte del precio base es ese total?', [
        no('El 100 %', 'El total ya trae el IVA encima. ¿Es solo el precio base?'),
        si('El 119 %'),
        no('El 81 %', 'Ese sería el precio menos el 19 %. Aquí el IVA se sumó, no se quitó.'),
      ], 'Mira cada cuenta.'),
      10: { antes: [{ solo: 'cero', di: 'El total es el 119 % del precio sin IVA. Para volver se divide entre el multiplicador.' }] },
      11: {
        antes: [{ elige: 'Una prenda tiene 50 % de descuento y encima otro 20 %. ¿Qué descuento total recibes?', opciones: [
          no('70 %', 'El 20 % no se saca del precio completo. ¿De qué precio se saca, después del primer descuento?'),
          si('60 %'),
          no('100 %, casi gratis', 'Ni sumándolos llegarías a 100. Y el segundo se saca de la mitad que quedó.'),
        ], bien: 'Mira por qué no se suman.' }],
        despues: [{ vamos: 11, otra: 'Si te comes la mitad de una pizza y después el 20 % de lo que queda, no te comiste el 70 % de la pizza: el segundo pedazo salió de la mitad.' }],
      },
      12: { pistas: ['Después del primer 10 %, quedan 90 cuadritos.', 'El segundo 10 % es de esos 90.'] },
      13: q('Unos zapatos de 160 000 bajan 25 % y luego 10 %. ¿De qué precio sale el 10 %?', [
        no('De 160 000', 'Eso sería si el primer descuento no hubiera pasado. ¿Cuánto cuestan después del 25 %?'),
        si('Del precio que quedó después del 25 %'),
        no('Del 25 % que se rebajó', 'El descuento se saca del precio, no de lo rebajado. ¿Qué precio tienen ahora?'),
      ], 'Mira cuenta por cuenta.'),
      14: {
        antes: [{ solo: 'cero', di: 'Devuélvete de a un descuento. Bajar 30 % deja el 70 %: para deshacerlo se divide entre 0.7.' }],
        pistas: ['Los 28 000 son el 70 % del precio tras la primera rebaja.', 'Ese precio es el 80 % del original.'],
      },
      15: q('Debes 300 mil al 3 % mensual y pagas una cuota de 59 mil. ¿Cuánto baja la deuda?', [
        no('59 mil, toda la cuota', 'Una parte de la cuota es interés: el precio de usar la plata. ¿Ese pedazo baja la deuda?'),
        si('Solo lo que se abona'),
        no('Nada: la cuota solo paga interés', 'El interés del mes es solo una parte de la cuota. ¿Qué pasa con el resto?'),
      ], 'Mira la cuota por dentro.'),
      16: { pistas: ['De la cuota, separa los 12 de interés.', 'Solo lo que queda baja la deuda.'] },
      17: {
        antes: [{ elige: 'Debes 1 500 000 al 2 % mensual y abonas 500 000 fijo cada mes. ¿Cómo cambia la cuota mes a mes?', opciones: [
          no('Siempre igual', 'El interés se saca de lo que se debe. ¿Lo que se debe se queda igual?'),
          no('Sube cada mes', 'Cada mes debes menos. ¿El interés de una deuda menor es mayor?'),
          si('Baja cada mes'),
        ], bien: 'Mira mes a mes.' }],
        despues: [{ vamos: 17, otra: 'Es como pagar arriendo por una bodega que vas vaciando: cada mes ocupas menos espacio y pagas menos por él.' }],
      },
      18: { pistas: ['Al empezar el mes 2 ya se abonaron 200 000.', 'Saca el 3 % de lo que se debe ahora y súmale el abono.'] },
      19: q('Un televisor tiene 10 % de descuento y paga IVA del 19 %. ¿Importa en qué orden se aplican?', [
        no('Sí: primero el IVA sale más caro', 'Las dos son multiplicaciones. ¿Importa el orden al multiplicar 2 por 3?'),
        si('No: da lo mismo'),
        no('Sí: primero el descuento sale más barato', 'Las dos son multiplicaciones. Prueba 0.9 por 1.19 y 1.19 por 0.9.'),
      ], 'Mira la trampa del 9 %.'),
      20: { pistas: ['El 25 % es la cuarta parte de 200.', 'El IVA se saca del precio ya rebajado.'] },
      21: q('Una camisa de 100 000 tiene 30 % y luego 10 % de descuento. ¿Cuánto pagas?', [
        no('60 000', 'Eso es sumar los descuentos. El 10 % se saca de lo que quedó, no de 100 000.'),
        si('63 000'),
        no('70 000', 'Ese precio solo tiene el primer descuento. ¿Qué pasó con el 10 %?'),
      ], 'Mira los dos errores.'),
      22: { pistas: ['Primero súbelo: por 1.2.', 'Después el 20 % se saca del precio nuevo, más grande.'] },
      23: q('Un celular cuesta 595 mil con IVA. Laura saca el 19 % de 595. ¿Qué falla?', [
        no('Nada: así se quita el IVA', 'El 19 % se sumó sobre el precio sin IVA. ¿Es lo mismo que el 19 % de 595?'),
        si('La base: 595 ya trae IVA'),
        no('Debió usar el 81 %', 'Usar el 81 % es lo mismo que quitar el 19 % de 595: el mismo error con otra cara.'),
      ], 'El error está donde nace. Mira.'),
      24: { pistas: ['Saca primero el interés del mes.', 'Solo el abono baja la deuda.'] },
      25: { pistas: ['Año 1: el carro vale el 80 % de 1 000.', 'Año 2: el 80 % de lo que valía al empezar ese año.'] },
      26: { pistas: ['Saca el total de cada forma de pago.', 'Compara los totales, no las cuotas.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube los precios 25 % y luego anuncia «20 % de descuento». ¿Qué pasa con el precio original?', opciones: [
      no('Baja un 5 %', 'Restar 25 menos 20 trata los porcentajes como si se sumaran. Prueba con un precio de 100.'),
      si('Queda igual'),
      no('Sube un 5 %', 'El 20 % se saca del precio ya subido, que es más grande. Prueba con 100: 125 y luego…'),
    ], bien: 'Cada porcentaje es un multiplicador: ya no te engañan con los precios.' },
    nota: 'Se usa un IVA del 19 % porque es la tarifa general en Colombia; hay productos con otra tarifa o exentos.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-1.js
// Clase con tutor de icf-ma-forma-1 (ángulos: vecinos sobre una recta, suma en el triángulo, desigualdad triangular y
// paralelas). Antes de cada explicación va una predicción en el taller de Iván; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-1'] = {
    saludo: 'Hoy entras al taller de Iván: tablas que giran, triángulos que cierran y otros que no. Yo pregunto antes de cada idea y tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuántos grados mide la esquina de un cuaderno?', [
        no('180°', 'Con 180° los dos bordes quedarían en línea recta, como media vuelta. La esquina dobla.'),
        si('90°'),
        no('45°', 'Ese ángulo partiría la esquina por la mitad, como una diagonal. Mira la esquina completa.'),
      ], 'Mira cómo se miden las aberturas.'),
      2: { antes: [{ solo: 'cero', di: 'Abre primero un ángulo recto, 90°, y luego sigue abriendo la mitad de otro recto.' }] },
      3: {
        antes: [{ elige: 'Un rayo sale de una recta y abre 60° de un lado. ¿Cuánto mide el ángulo del otro lado?', opciones: [
          no('60°, lo mismo', 'Eso pasaría solo si el rayo estuviera en la mitad. ¿Está derecho hacia arriba?'),
          si('120°'),
          no('300°', 'Eso sería restar de la vuelta completa. Aquí solo hay media vuelta: la recta.'),
        ], bien: 'Mira cómo se mueven juntos.' }],
        despues: [{ vamos: 3, otra: 'Piensa en abrir una puerta pegada a la pared: lo que se abre de un lado es justo lo que se cierra del otro, y entre los dos siempre forman la pared recta.' }],
      },
      4: { pistas: ['Los dos vecinos completan la media vuelta, 180°.'] },
      5: q('Un triángulo tiene ángulos de 60° y 50°. ¿Cuánto mide el tercero?', [
        no('110°', 'Esa es la suma de los dos que conoces. El tercero es lo que falta para completar.'),
        si('70°'),
        no('250°', 'Restaste de la vuelta entera. Los tres ángulos de un triángulo juntos forman solo media vuelta.'),
      ], 'Mira cómo se acomodan.'),
      6: { pistas: ['Resta los dos ángulos conocidos de 180°.', 'El exterior de la punta es lo que le falta a ella para 180°.'] },
      7: {
        antes: [{ elige: 'Iván tiene varillas de 5 y 4. ¿Cierra un triángulo si la tercera mide 10?', opciones: [
          no('Sí, cualquier tercera sirve', 'Imagina las dos cortas pegadas en cada punta de la larga: ¿alcanzan a tocarse arriba?'),
          si('No, las otras dos no alcanzan'),
          no('Sí, si se inclinan bastante', 'Inclinarlas las aleja todavía más. Aunque las estires en línea recta, ¿llegan a 10?'),
        ], bien: 'Mira con varias medidas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos personas que quieren darse la mano a través de un río: si sus brazos juntos no cubren el ancho, no se alcanzan.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Suma las dos varillas que ya tiene: la tercera debe ser menor que esa suma. Busca el entero más grande que cumpla.' }] },
      9: q('Una recta corta dos paralelas y forma ocho ángulos. Uno mide 65°. ¿Cuántas medidas distintas hay entre los ocho?', [
        no('Ocho, una por ángulo', 'Los dos cruces son copias, y en cada cruce los de enfrente son iguales. Se repiten mucho.'),
        no('Una sola: todos miden 65°', 'Los vecinos sobre la misma recta deben sumar 180°. ¿Pueden medir los dos 65°?'),
        si('Solo dos'),
      ], 'Mira cómo se copian.'),
      10: { pistas: ['Si uno mide 70°, su vecino sobre la recta completa 180°.'] },
      11: q('Pablo tiene palitos de 4, 6 y 11 cm. ¿Arma un triángulo?', [
        no('Sí: tiene tres palitos', 'Tres palitos no bastan: deben poder cerrar. Junta los dos cortos y compáralos con el largo.'),
        si('No'),
        no('Sí, porque 11 − 6 = 5', 'Esa resta da 5, y el palito corto mide 4: queda por debajo. ¿Eso ayuda o estorba?'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Halla el tercer ángulo antes de decidir si es obtuso.'] },
      13: { antes: [{ solo: 'cero', di: 'Isósceles quiere decir dos lados iguales. Prueba las dos opciones: que se repita el 4 o que se repita el 9, y mira cuál cierra.' }] },
    },
    final: { elige: 'Para cerrar: en un triángulo, un ángulo mide 100°. ¿Puede otro de sus ángulos medir también 100°?', opciones: [
      no('Sí, si el triángulo es isósceles', 'Isósceles permite dos ángulos iguales, pero los tres siempre suman lo mismo. ¿Cabe un tercero?'),
      si('No: ya sumarían 200°'),
      no('Sí, si los lados son muy largos', 'El tamaño de los lados no cambia la suma de los ángulos. Revisa cuánto suman siempre.'),
    ], bien: 'Media vuelta, los tres que suman 180° y los lados que deben alcanzarse: ya mandas en el taller.' },
    nota: 'Los dibujos son de una geometría plana ideal: rectas perfectas y varillas sin grosor.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-2.js
// Clase con tutor de icf-ma-forma-2 (teorema de Pitágoras: cuadrado y raíz, catetos e hipotenusa, sumar o restar, familias
// y triángulos escondidos). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-2'] = {
    saludo: 'Hoy vas a descubrir por qué dos cuadrados pequeños llenan uno grande. Con eso medirás escaleras, cables y techos sin cinta métrica.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es $3^2$?', [
        no('6', 'El 2 pequeño no multiplica por 2: dice que el 3 se multiplica por sí mismo.'),
        si('9'),
        no('32', 'No se pegan los números. El 2 de arriba es una instrucción, no un dígito más.'),
      ], 'Mira por qué se llama «al cuadrado».'),
      3: q('En un triángulo rectángulo, ¿cuál es el lado más largo?', [
        no('Uno de los que forman la esquina recta', 'Pon la esquina recta abajo: el lado que va de punta a punta por encima, ¿no es más largo?'),
        si('El de enfrente del ángulo recto'),
        no('Depende del triángulo', 'En un triángulo con esquina recta, siempre hay un lado que gana. Mira cuál queda enfrente de esa esquina.'),
      ], 'Mira los nombres.'),
      4: { antes: [{ solo: 'cero', di: 'La hipotenusa queda enfrente del cuadradito del ángulo recto, y siempre es la más larga.' }] },
      5: {
        antes: [{ elige: 'Los catetos miden 3 y 4. Sobre cada lado pones un cuadrado de baldosas. ¿Cuántas baldosas tiene el de la hipotenusa?', opciones: [
          no('49, porque $3 + 4 = 7$', 'Sumar los lados y luego elevar no es lo mismo que sumar los cuadrados. Cuenta las baldosas de cada cuadrado pequeño.'),
          si('25'),
          no('12, porque $3 \\cdot 4$', 'Multiplicar los catetos da el área de un rectángulo, no la del cuadrado grande.'),
        ], bien: 'Mira si las baldosas caben.' }],
        despues: [{ vamos: 5, otra: 'Imagina dos tanques de agua cuadrados que vacías en un tercero: si el triángulo tiene esquina recta, el agua de los dos pequeños llena justo el grande.' }],
      },
      6: { pistas: ['Junta las 36 y las 64 casillas.', 'Busca el lado de un cuadrado de 100 casillas.'] },
      7: q('La hipotenusa mide 20 y un cateto, 12. ¿Qué se hace para hallar el otro cateto?', [
        no('Sumar los cuadrados: $400 + 144$', 'Sumar daría un lado más largo que la hipotenusa. ¿Puede un cateto pasar al lado más largo?'),
        si('Restar: $400 - 144$'),
        no('Restar los lados: $20 - 12$', 'Los lados no se restan directo: se trabaja con los cuadrados.'),
      ], 'Mira lo que falta para llenar el grande.'),
      8: { pistas: ['El cable es la hipotenusa: réstale el cuadrado de los 9 m.'] },
      9: q('Si 3, 4 y 5 forman un triángulo rectángulo, ¿qué pasa con 30, 40 y 50?', [
        no('Ya no es rectángulo: los números cambiaron', 'Multiplicar todos los lados por lo mismo es como ampliar una foto: la forma no cambia.'),
        si('También es rectángulo'),
        no('Solo si se suman 10 a cada lado', 'Sumar lo mismo deforma la figura. Lo que conserva la forma es multiplicar.'),
      ], 'Mira las familias.'),
      10: { pistas: ['12 y 9 son múltiplos de 4 y 3.'] },
      11: {
        antes: [{ elige: 'Un techo tiene dos lados de 10 m y base de 12 m. ¿Cómo hallar su altura?', opciones: [
          no('No se puede: no hay ángulo recto', 'No se ve, pero se puede trazar. ¿Qué pasa si bajas una línea derecha desde la punta?'),
          si('Bajar la altura y usar media base'),
          no('Usar Pitágoras con 10, 10 y 12', 'Ese triángulo no tiene esquina recta. Hay que partirlo para que aparezca una.'),
        ], bien: 'Mira dónde se esconde.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una carpa de camping: el palo del centro la parte en dos mitades iguales, y cada mitad es un triángulo con esquina recta en el piso.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Baja la altura desde la punta: parte la base de 16 en dos mitades de 8. Cada mitad tiene hipotenusa 17.' }] },
      13: q('Una tabla de 25 dm se apoya en un muro con el pie a 7 dm. ¿Puede la altura en el muro ser de 26 dm?', [
        no('Sí, si el muro es alto', 'La tabla misma mide 25. ¿Puede tocar el muro más arriba de lo que mide?'),
        si('No: la tabla es el lado más largo'),
        no('Sí, porque $\\sqrt{674}$ es casi 26', 'La raíz está bien calculada, pero el error está antes. ¿Se debía sumar o restar?'),
      ], 'Mira dónde está el error.'),
      14: { pistas: ['En Pitágoras se suman los cuadrados de los lados, no los lados.'] },
      15: { pistas: ['La parte caída es la hipotenusa; el pedazo en pie, un cateto.'] },
    },
    final: { elige: 'Para cerrar: una escalera de 5 m se apoya en una pared con el pie a 3 m. ¿A qué altura toca la pared?', opciones: [
      no('A unos 5.8 m', 'Eso sale de sumar los cuadrados. Pero la escalera es el lado más largo: nada puede pasarla.'),
      si('A 4 m'),
      no('A 2 m', 'Restaste los lados. Pitágoras trabaja con los cuadrados.'),
    ], bien: 'Busca el ángulo recto, suma para la hipotenusa y resta para un cateto: ya usas Pitágoras.' },
    nota: 'Pitágoras solo vale con un ángulo recto exacto; en la vida real paredes y pisos casi nunca son perfectos.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-3.js
// Clase con tutor de icf-ma-forma-3 (semejanza: mismo factor, sombras, teorema de Tales, área por k² y volumen por k³).
// Antes de cada explicación va una predicción en la ciudad de las sombras de Luna; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-3'] = {
    saludo: 'Hoy acompañas a Luna, la fotógrafa: con una sombra medirás un poste sin subirte. La clave es la misma forma en otro tamaño. Yo pregunto, tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una foto de 2 por 3 se amplía y el ancho pasa a 4. Para que la cara no se deforme, ¿cuánto debe medir el alto?', [
        no('5, sumando 2 también', 'Sumar lo mismo estira más lo corto que lo largo. ¿Por cuánto se multiplicó el ancho?'),
        si('6'),
        no('3, el alto no cambia', 'Si solo crece el ancho, la cara queda aplastada. Mira qué pasa en el dibujo.'),
      ], 'Mira qué es ser semejante.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate por cuánto se multiplicó el ancho: de 2 a 5. Ese mismo número multiplica el alto.' }] },
      3: {
        antes: [{ elige: 'Un palo de 5 da una sombra de 2. Al lado, un poste da una sombra de 6. ¿Cuánto mide el poste?', opciones: [
          no('9, sumando los 4 que creció la sombra', 'En semejanza no se suma: algo creció «tantas veces». ¿Cuántas veces cabe 2 en 6?'),
          si('15'),
          no('12', 'Duplicaste la sombra para sacar el poste, pero el palo no es el doble de su sombra.'),
        ], bien: 'Mira por qué funciona.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fotocopia ampliada: si la nariz quedó tres veces más grande, los ojos y la boca también, porque la máquina amplía todo igual.' }],
      },
      4: { pistas: ['¿Por cuánto se multiplicó el lado de 5 para llegar a 20?'] },
      5: q('Repisas paralelas cortan dos cuerdas. En una, los trozos miden 4 y 6; en la otra, el primero mide 10. ¿Y el segundo?', [
        no('12, sumando lo mismo que en la primera', 'En la primera, el segundo trozo no es «2 más»: es cierto número de veces el primero.'),
        no('6, igual que en la primera', 'Las cuerdas tienen distinto largo; lo que se conserva es la proporción, no la medida.'),
        si('15'),
      ], 'Ese reparto parejo tiene nombre. Mira.'),
      6: { pistas: ['En la primera recta, ¿cuántas veces cabe 3 en 12?', 'El segundo trozo de la otra recta es ese mismo número de veces 5.'] },
      7: {
        antes: [{ elige: 'Un cuadrado duplica su lado. ¿Cuántas baldosas como la de antes caben ahora?', opciones: [
          no('2', 'El cuadrado creció a lo largo y también a lo ancho. Dibuja el doble de lado y cuenta.'),
          si('4'),
          no('8', 'Ese sería un cubo, que crece en tres direcciones. El cuadrado es plano.'),
        ], bien: 'Mira cómo crecen área y volumen.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza del doble de ancho: no alcanza para el doble de personas, sino para cuatro veces más, porque crece en largo y ancho.' }],
      },
      8: { pistas: ['La pintura cubre superficie y el volumen ocupa espacio en tres direcciones.'] },
      9: q('Una paralela a la base corta un triángulo. El lado grande mide 12 y el pequeño, desde la punta, 4. La base grande mide 15. ¿Y la pequeña?', [
        no('7.5, comparando con el trozo de abajo, 8', 'Ese trozo de abajo no es un lado del triángulo pequeño. Compara lados completos desde la punta.'),
        si('5'),
        no('11, restando lo mismo', 'En semejanza no se resta: se multiplica por el factor. ¿Qué parte de 12 es 4?'),
      ], 'Mira la trampa.'),
      10: { antes: [{ solo: 'cero', di: 'El factor sale de comparar el lado del triángulo pequeño, 5, con el lado completo del grande, 20. Nunca con el trozo de abajo.' }] },
      11: q('Dos terrenos con la misma forma; el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', [
        no('120 m²', 'Multiplicaste por 3 una sola vez. El área crece a lo largo y a lo ancho.'),
        si('360 m²'),
        no('1 080 m²', 'Ese factor sirve para volúmenes. Un terreno es plano.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Los litros son volumen: el factor se multiplica tres veces.'] },
      13: { pistas: ['Cada centímetro del plano es medio metro real.'] },
    },
    final: { elige: 'Para cerrar: una maqueta de un edificio está a escala 1 : 10. Si la maqueta usa 2 litros de pintura por fuera, ¿cuánta usaría el edificio real?', opciones: [
      no('20 litros', 'La pintura cubre superficie, y la superficie no crece igual que el largo.'),
      si('200 litros'),
      no('2 000 litros', 'Ese factor sería para llenarlo por dentro. La pintura solo cubre las paredes.'),
    ], bien: 'Mismo factor para los lados, al cuadrado para áreas y al cubo para volúmenes: ya escalas cualquier figura.' },
    nota: 'Se supone que el Sol está tan lejos que sus rayos llegan paralelos: por eso las sombras forman triángulos semejantes.',
  };
})();
;
//#archivo js/tutor-icf-ma-forma-4.js
// Clase con tutor de icf-ma-forma-4 (razones trigonométricas: dividir lados, seno, coseno y tangente, ángulos notables y medir
// sin llegar). Antes de cada explicación va una predicción con rampas y el farero; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-4'] = {
    saludo: 'Hoy vas a medir la altura de un cerro sin subirlo, como el farero de la isla. Todo empieza dividiendo dos lados. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Una rampa sube 1 m por cada 4 que avanza. Otra, igual de inclinada, avanza 8. ¿Cuánto sube?', opciones: [
          no('5 m, sumando lo mismo', 'Sumar cambiaría la inclinación. Si avanza el doble, ¿qué le pasa a lo que sube?'),
          si('2 m'),
          no('1 m, como la primera', 'Con el doble de largo y la misma subida quedaría más plana. Pero son igual de inclinadas.'),
        ], bien: 'Mira qué número no cambia.' }],
        despues: [{ vamos: 0, otra: 'Piensa en una escalera de la casa: cada escalón sube y avanza lo mismo. Subas 2 o 10 escalones, la razón entre subir y avanzar es la misma.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'La sombra mide 1.5 veces la altura del poste. Si la sombra debe medir 12, reparte 12 entre 1.5.' }] },
      3: q('Desde el ángulo θ, ¿cuál es el cateto opuesto?', [
        no('El que toca al ángulo θ', 'Ese lado forma el ángulo junto con la hipotenusa: está pegado a θ. Busca el que queda enfrente.'),
        si('El que queda enfrente de θ'),
        no('El lado más largo', 'El más largo es la hipotenusa, enfrente del ángulo recto. Aquí se mira desde θ.'),
      ], 'Mira los tres nombres.'),
      4: { antes: [{ solo: 'cero', di: 'Recuerda: seno es opuesto sobre hipotenusa, y tangente es opuesto sobre adyacente.' }] },
      5: q('Un triángulo tiene opuesto 3 e hipotenusa 5. Lo agrandas al doble. ¿Qué pasa con el seno?', [
        no('Se duplica', 'Los dos lados de la división crecieron. ¿Qué le pasa a una fracción si duplicas arriba y abajo?'),
        si('No cambia'),
        no('Baja a la mitad', 'La hipotenusa creció, sí, pero el opuesto también, en la misma medida.'),
      ], 'Mira por qué basta saber el ángulo.'),
      6: { pistas: ['Busca por cuánto se multiplicó el 4 de la tangente para llegar a 20.', 'Ese mismo número multiplica al 3 y al 5.'] },
      7: {
        antes: [{ elige: 'Desde 60 m se mira la punta de un cerro; la tangente de ese ángulo es 0.7. ¿Qué altura tiene el cerro?', opciones: [
          no('Unos 86 m, dividiendo 60 entre 0.7', 'La tangente es altura entre distancia. Si despejas la altura, ¿queda dividiendo o multiplicando?'),
          si('42 m'),
          no('60.7 m', 'Sumar mezcla una distancia con una razón. La razón dice cuántas veces cabe.'),
        ], bien: 'Mira cómo se mide sin llegar.' }],
        despues: [{ vamos: 7, otra: 'Es como una receta: si por cada taza de arroz van 0.7 de agua, con 60 tazas de arroz no divides, multiplicas.' }],
      },
      8: { pistas: ['Seno 0.5 quiere decir que la rampa sube la mitad de su largo.'] },
      9: q('Partes un triángulo equilátero de lado 2 por la mitad. Frente al ángulo de 30°, ¿cuánto mide el lado?', [
        no('2, como el lado del equilátero', 'Ese es la hipotenusa del triángulo nuevo. El lado frente a 30° quedó partido.'),
        si('1'),
        no('$\\sqrt3$', 'Ese es la altura, que queda frente al ángulo de 60°. Mira el lado más corto.'),
      ], 'Mira los ángulos notables.'),
      10: { pistas: ['Frente a 30° está la mitad de la hipotenusa.'] },
      11: q('A 30 m de un árbol se ve su punta a 35°. ¿Qué razón une la altura con los 30 m?', [
        no('El seno', 'El seno necesita la hipotenusa, la línea de la mirada, y no te la dan.'),
        no('El coseno', 'El coseno une el adyacente con la hipotenusa. La altura no aparece ahí.'),
        si('La tangente'),
      ], 'Mira cómo se descartan las expresiones.'),
      12: { pistas: ['La cuerda va de la punta al suelo: es la hipotenusa.', 'La altura queda enfrente del ángulo de 60°.'] },
      13: { pistas: ['Lo que sube desde los ojos es distancia por tangente; falta la altura de los ojos.'] },
      14: { pistas: ['Busca el ángulo cuyo seno es un medio.'] },
    },
    final: { elige: 'Para cerrar: una cometa tiene 40 m de cuerda tensa y la cuerda forma 30° con el suelo. ¿A qué altura vuela?', opciones: [
      no('A 40 m', 'La cuerda va inclinada: es la hipotenusa. La altura siempre queda por debajo de ella.'),
      si('A 20 m'),
      no('A unos 80 m', 'Dividiste entre el seno. La altura es opuesto, y opuesto es hipotenusa por seno.'),
    ], bien: 'Nombra los lados desde el ángulo y escoge la razón: ya mides sin llegar.' },
    nota: 'Se supone la cuerda recta y el suelo plano. Los valores como 0.7 se redondean; una calculadora da más decimales.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-1.js
// Clase con tutor de icf-ma-frecuencias-1 (variables, frecuencia absoluta, relativa y acumulada, tablas de frecuencias).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-1'] = {
    saludo: 'Hoy vas a ordenar las respuestas de una encuesta: contarlas, ver qué parte del total es cada una y sumarlas hacia adelante. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Le haces la misma pregunta a 8 personas y anotas cada respuesta. ¿Cuántos datos tienes?', [
        no('1, porque es una sola pregunta', 'La pregunta es una, pero cada persona responde. ¿Qué se anota cada vez?'),
        si('8'),
        no('Depende de cuántas respuestas distintas haya', 'Aunque dos digan lo mismo, cada respuesta se anota. ¿Cuántas anotaste?'),
      ], 'Sueltos todavía no dicen mucho. Mira.'),
      1: q('En una urna hay 12 papeletas y 6 son del mismo candidato. ¿Qué parte de la urna ocupan?', [
        no('6 %', 'Seis serían de cada cien. Aquí son de cada 12: ¿qué parte de 12 es 6?'),
        si('La mitad'),
        no('Un sexto', 'Un sexto de 12 serían 2 papeletas. ¿Cuántas son?'),
      ], 'Contar y luego repartir entre el total. Ese es el tema de hoy.'),
      2: { antes: [{ solo: 'cero', di: 'Una parte se compara con su total. Pregúntate cuántas veces cabe la parte en el total y conviértelo a «de cada cien».' }] },
      3: q('Le preguntas a varias personas su color de ojos. ¿La respuesta es un número?', [
        no('Sí, porque se pueden contar', 'Contar cuántos tienen ojos cafés es otra cosa. La respuesta de una persona, ¿qué es?'),
        si('No: es una cualidad'),
        no('Depende de la persona', 'Todas responden el mismo tipo de cosa. ¿Alguien diría «ojos 3»?'),
      ], 'Esa diferencia le da nombre a la variable.'),
      5: q('El 47 de una ruta de bus, ¿es una cantidad?', [
        no('Sí, porque es un número', 'Que sea número no basta. ¿La ruta 47 tiene más de algo que la ruta 12?'),
        si('No: solo nombra la ruta'),
        no('Sí: es una medida', 'Medir sería algo como el largo o el tiempo. ¿Qué mide el 47?'),
      ], 'Una prueba fácil: ¿tiene sentido sumarlas?'),
      6: { pistas: ['Pregúntate si sumar dos respuestas da algo con sentido.', 'Contar da números enteros; medir puede dar decimales; nombrar no da cantidad.'] },
      7: q('En 17 loncheras hay bananos, uvas y guayabas. Si cuentas cada fruta, ¿cuánto deben sumar las tres cantidades?', [
        no('3, una por fruta', 'Tres son las clases de fruta. ¿Cuántas loncheras hay en total?'),
        si('17'),
        no('Depende de la fruta que más sale', 'La que más sale no cambia el total. Cada lonchera trae una fruta.'),
      ]),
      9: q('Para contar 12 respuestas sin perderte, ¿qué es lo que más ayuda?', [
        no('Contar todas las respuestas de una vez, de memoria', 'De memoria es fácil saltarse una o contarla dos veces. ¿Qué te dejaría una huella?'),
        si('Subir un cuadro por respuesta y marcar las ya usadas'),
        no('Contar solo la respuesta que más se repite', 'Así las demás quedan sin contar. Se necesitan todas.'),
      ], 'Así nunca se pierde una respuesta.'),
      11: q('Pintas 5 de 20 cuadros iguales. ¿Qué parte pintaste?', [
        no('5 %', 'Cinco sería de cada cien. ¿Cuántos serían de cada cien si son 5 de cada 20?'),
        no('La mitad', 'La mitad de 20 son 10. ¿Pintaste 10?'),
        si('La cuarta parte'),
      ], 'Eso se escribe de tres formas. Mira.'),
      12: { pistas: ['Si 40 estudiantes son el 100 %, ¿cuánto vale uno?', 'Multiplica lo que vale uno por los 14 marcados.'] },
      13: {
        antes: [{ elige: 'De 50 casas, 22 tienen perro. Para saber qué parte del total es, ¿qué haces?', opciones: [
          no('Divido 50 entre 22', 'Así sale un número mayor que 1. ¿Una parte puede ser más que el todo?'),
          si('Divido 22 entre 50'),
          no('Resto 50 menos 22', 'Eso da las casas sin perro. La pregunta es qué parte del total son las que sí tienen.'),
        ], bien: 'Esa división tiene nombre.' }],
        despues: [{ vamos: 13, otra: 'Piensa en una pizza: si te comes 3 porciones de 8, tu parte es 3 sobre 8. Una pizza más grande cambia el número de porciones, pero la parte se compara igual.' }],
      },
      15: q('A 25 personas les preguntaron su bebida: 11 agua, 5 avena y el resto leche. ¿Cuántas toman leche?', [
        no('25', 'Ese es el total de personas. A la leche le toca solo lo que queda.'),
        si('9'),
        no('16', 'Esa es la suma de agua y avena. ¿Cuánto falta para llegar a 25?'),
      ], 'En una tabla, lo que falta sale restando del total.'),
      16: { antes: [{ solo: 'cero', di: 'Para la relativa divide entre 50. Para la cantidad que falta, resta del total. Al final las dos relativas suman 100 %.' }] },
      17: q('En la barra del 100 %, salsa es 16 % y cumbia 44 %. ¿Dónde va el corte entre cumbia y lo que sigue?', [
        no('En 44', 'La cumbia no empieza en cero: empieza donde termina la salsa. ¿Dónde termina, entonces?'),
        si('En 60'),
        no('En 28', 'Restar no sirve: los pedazos van uno a continuación del otro. ¿Se juntan o se quitan?'),
      ], 'Cada corte suma lo que va antes.'),
      18: { pistas: ['Té: 3 de 20 en porcentaje. Ahí va el primer corte.', 'El segundo corte es el primero más el porcentaje del café.'] },
      19: {
        antes: [{ elige: 'Sabes que 6 personas son el 30 % de una encuesta. ¿Cuántas personas son en total?', opciones: [
          no('36', 'Sumar 30 y 6 mezcla porcentaje con personas. ¿Cuántas personas son el 10 %?'),
          no('18', 'Con 18, la tercera parte serían 6, y la tercera parte es más del 30 %. Prueba con pedazos de 10 %.'),
          si('20'),
        ], bien: 'Mira cómo se parte la barra en pedazos.' }],
        despues: [{ vamos: 19, otra: 'Es como saber que 3 cuadras de 10 te toman 6 minutos: cada cuadra son 2 minutos y las 10 cuadras, el doble de 10.' }],
      },
      21: q('Goles en 10 partidos: con 0 goles hubo 2 partidos y con 1 gol, 4. ¿Cuántos partidos tuvieron 1 gol o menos?', [
        no('4', 'Esos son solo los de 1 gol. «O menos» también incluye los de 0.'),
        si('6'),
        no('10', 'Ese es el total. Hubo partidos con 2 y 3 goles que no entran.'),
      ], 'Eso es sumar hacia adelante.'),
      22: { antes: [{ solo: 'cero', di: 'El primer escalón es solo la primera fila. Cada escalón siguiente es el anterior más su fila.' }] },
      23: q('En una escalera de acumulados, ¿puede un escalón quedar más bajo que el anterior?', [
        no('Sí, si su fila es pequeña', 'Una fila pequeña sube poco, pero nunca resta. ¿Qué se hace en cada escalón: sumar o quitar?'),
        si('No: siempre sube o se queda igual'),
        no('Sí, en el último', 'El último es el total de datos. ¿Hay algo más grande que todos los datos?'),
      ]),
      25: {
        antes: [{ elige: 'Acumulados hasta 0: 7; hasta 1: 15; total: 25. ¿Cuántos tienen «exactamente 1»?', opciones: [
          no('15', 'Ese acumulado incluye también los de 0. ¿Cómo los quitas?'),
          no('18', 'Ese es «al menos 1»: todos menos los de 0. Aquí se pide solo una columna.'),
          si('8'),
        ], bien: 'Cada frase pide un pedazo distinto. Mira las cuatro.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una fila de un banco por turnos: «hasta el turno 15» son los primeros 15; «exactamente el turno de 8 a 15» se saca quitando los primeros 7.' }],
      },
      26: { pistas: ['Para cada frase, marca primero qué columnas entran.', '«Exactamente» es una sola columna: resta dos acumulados seguidos.'] },
      27: q('En un torneo de 60 jugadores, el equipo rojo es 0.3 del total. ¿Cuántos jugadores tiene?', [
        no('30', 'Eso trata el 0.3 como si fuera 30 jugadores. ¿Qué es tres décimas de 60?'),
        si('18'),
        no('0.3', 'Ese es la frecuencia relativa. Se piden jugadores: multiplica por el total.'),
      ], 'Con dos datos se halla el tercero.'),
      28: { pistas: ['El 45 % de 40: saca primero el 10 %.', 'Las verdes son lo que falta: 40 menos rojas menos azules.'] },
      29: q('De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici. ¿Qué calculas primero para el porcentaje en bici?', [
        no('Divido 9 entre 30', 'Eso da la parte del bus. Antes necesitas cuántos van en bici.'),
        si('Cuántos van en bici, restando del total'),
        no('Paso 15 a porcentaje', 'Eso es a pie. Pregúntate qué dato de la bici no tienes todavía.'),
      ], 'Cada renglón usa lo que halló el anterior.'),
      31: q('En una encuesta de colores favoritos, ¿tiene sentido la frecuencia acumulada?', [
        no('Sí, siempre se puede acumular', 'Acumular es sumar «hasta» un valor. ¿Qué color va antes que otro?'),
        si('No: los colores no tienen orden'),
        no('Sí, si hay muchos colores', 'La cantidad de colores no les da un orden. ¿Azul va «antes» que rojo?'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      32: { pistas: ['Los días sin lluvia son los que faltan para llegar al total.', 'La parte con lluvia va arriba; el total de días, abajo.'] },
      33: {
        antes: [{ elige: 'De 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', opciones: [
          no('16', 'Esa es la cantidad, la frecuencia absoluta. La relativa compara con el total.'),
          si('0.32'),
          no('32', 'Una parte del total nunca pasa de 1 como decimal. ¿Qué forma tiene 32 %?'),
        ], bien: 'Mira cómo cae cada opción falsa.' }],
        despues: [{ vamos: 33, otra: 'Pregúntate siempre qué te piden: ¿cuántos? (cuenta), ¿qué parte? (divide entre el total) o ¿hasta dónde? (acumula).' }],
      },
      34: { pistas: ['«16 o menos» junta dos edades: súmalas.', 'Compara esa suma con todo el equipo.'] },
    },
    final: { elige: 'Para cerrar: en 40 hogares, 10 no tienen televisor, 20 tienen uno y 10 tienen dos. ¿Qué porcentaje tiene uno o menos?', opciones: [
      no('50 %', 'Ese es solo el de un televisor. «O menos» también incluye a los que no tienen.'),
      si('75 %'),
      no('30 %', 'Contaste hogares, no porcentaje. ¿Qué parte de 40 son esos hogares?'),
    ], bien: 'Contar, repartir entre el total y acumular: ya lees cualquier tabla de frecuencias.' },
    nota: 'Las encuestas de la lección son pequeñas y redondas para que las cuentas salgan exactas.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-2.js
// Clase con tutor de icf-ma-frecuencias-2 (intervalos, histogramas, ancho de los tramos y gráficas de líneas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-2'] = {
    saludo: 'Hoy vas a ordenar medidas que casi nunca se repiten: agruparlas en tramos, dibujar un histograma y leer cómo cambia algo con el tiempo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Pesas seis aguacates y ninguna medida se repite. ¿Sirve contar cuántas veces sale cada peso?', [
        no('Sí, igual que con los colores', 'Con colores varias personas dicen lo mismo. Aquí cada peso sale una sola vez: ¿qué dirías al contar?'),
        si('No mucho: todos saldrían una vez'),
        no('Sí, si los pesas dos veces', 'Pesar otra vez no cambia el problema: las medidas siguen siendo distintas entre sí.'),
      ], 'Entonces hay que agruparlas. Mira.'),
      1: q('Nueve corredores llegan en tiempos distintos. ¿Qué conviene para resumirlos?', [
        no('Una barra por cada tiempo', 'Serían nueve barras de altura 1. ¿Eso muestra dónde se juntan los tiempos?'),
        si('Contar cuántos caen en cada tramo de tiempo'),
        no('Quedarse solo con el más rápido', 'El más rápido es un dato. La pregunta es cómo ver a los nueve juntos.'),
      ], 'Esa gráfica tiene nombre.'),
      3: q('El tramo de aguacates va de 200 a menos de 250 gramos. ¿En qué tramo va uno de exactamente 250?', [
        no('En ese mismo, porque toca el borde', '«Menos de 250» deja afuera el propio 250. ¿Puede un dato estar en dos tramos?'),
        si('En el siguiente'),
        no('En ninguno', 'Todo dato debe caer en algún tramo. Si no entra aquí, ¿dónde empieza el próximo?'),
      ], 'Cada signo del borde dice eso. Mira.'),
      5: q('En el tramo $[60, 70)$, ¿cuál de estos números NO entra?', [
        no('60', 'El 60 está junto al corchete. ¿El corchete incluye su borde o lo deja?'),
        no('65', 'El 65 queda entre los dos bordes, bien adentro.'),
        si('70'),
      ], 'Revisemos uno por uno.'),
      6: { pistas: ['El número que toca el corchete entra.', 'El número que toca el paréntesis se va al tramo siguiente.'] },
      7: q('En un histograma con tramos iguales, ¿qué dice la altura de una barra?', [
        no('El valor de los datos de ese tramo', 'Los valores están abajo, en los bordes. Arriba se lee otra cosa.'),
        si('Cuántos datos cayeron en ese tramo'),
        no('El ancho del tramo', 'El ancho se ve acostado, abajo. La altura mide hacia arriba.'),
      ], 'Por eso las barras van pegadas.'),
      9: q('Edades de 10 personas en tramos de 10 años. Al terminar, ¿cuánto deben sumar las barras?', [
        no('El último borde, 50', 'Ese es donde termina el último tramo, no cuántas personas hay.'),
        si('10'),
        no('Depende del ancho', 'Cambiar el ancho cambia las barras, pero ¿cambia cuántas personas hay?'),
      ], 'Un tramo a la vez. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Toma un dato y pregúntate entre qué múltiplos de 5 está. Si es justo un múltiplo de 5, va en el tramo que empieza ahí.' }], pistas: ['El 10 y el 15 son bordes: van en el tramo que empiezan.', 'Revisa que las barras sumen los 8 datos.'] },
      11: {
        antes: [{ elige: 'Edades de 12 personas. Si cambias los tramos de 5 años por tramos de 10, ¿qué pasa?', opciones: [
          no('Hay más personas', 'Las personas son las mismas 12. ¿Qué cambia es cuántas personas, o cómo se juntan?'),
          si('Hay menos barras y más llenas'),
          no('Todo queda igual', 'Si los tramos crecen, cada uno abarca más edades. ¿Caben los mismos datos en cada barra?'),
        ], bien: 'Mira cómo cambia la forma.' }],
        despues: [{ vamos: 11, otra: 'Es como guardar medias en cajones: con muchos cajones pequeños cada uno tiene pocas; con pocos cajones grandes cada uno tiene más. Las medias son las mismas.' }],
      },
      13: q('Con los mismos 10 datos, ¿qué ancho de tramo puede juntar más datos en un solo tramo?', [
        no('El ancho 5', 'Un tramo angosto abarca pocos números. ¿Cabe más gente en un pasillo estrecho o en uno amplio?'),
        si('El ancho 15'),
        no('Da igual el ancho', 'Si fuera igual, el histograma no cambiaría al cambiar el ancho. ¿Viste que cambió?'),
      ], 'Se comprueba contando.'),
      14: { pistas: ['Prueba un ancho y cuenta los puntos del tramo más lleno.', 'Si sale más de 4, prueba un ancho menor; si sale menos, uno mayor.'] },
      15: q('En una gráfica de líneas, el día va abajo y los clientes a la izquierda. ¿Qué dice un punto?', [
        no('Solo el día', 'Si solo dijera el día, todos estarían a la misma altura. ¿Qué indica la altura?'),
        si('Qué día fue y cuántos clientes hubo'),
        no('Solo los clientes', 'Si solo dijera clientes, ¿cómo sabrías cuándo fue?'),
      ], 'Se ubica con los dos ejes.'),
      16: { antes: [{ solo: 'cero', di: 'Primero camina por abajo hasta el día; después sube hasta la altura de la cantidad. Ahí va el punto.' }] },
      17: q('Temperatura de un salón cada dos horas. Si la línea va hacia arriba, ¿qué pasa?', [
        no('Pasa más tiempo', 'El tiempo siempre corre hacia la derecha, suba o baje la línea. ¿Qué mide la altura?'),
        si('La temperatura sube'),
        no('La temperatura baja', 'Más alto en la gráfica es más grados. ¿Subir es ganar o perder grados?'),
      ], 'Y entre dos puntos no se midió nada.'),
      18: { pistas: ['Compara cada número con el siguiente.', 'Si los dos son iguales, no sube ni baja.'] },
      19: q('Panes sobrantes: 40, 20, 30 y 10 en cuatro días. ¿En qué orden se unen los puntos?', [
        no('Del menor al mayor', 'Eso ordena por cantidad y pierde el tiempo. ¿Qué eje manda el orden?'),
        si('En el orden de los días'),
        no('Da igual el orden', 'Si unes en otro orden, la línea contaría otra historia. ¿Qué pasó primero?'),
      ], 'Un dato, un punto. Mira.'),
      21: {
        antes: [{ elige: '¿Qué significa que una línea «suba sin parar» en un tramo?', opciones: [
          no('Que el último punto queda más alto que el primero', 'Puede subir, bajar y volver a subir y aun así terminar más alto. ¿Eso es «sin parar»?'),
          si('Que cada punto queda más alto que el anterior'),
          no('Que la línea es muy empinada', 'Empinada habla de cuánto sube, no de si se detiene. Busca puntos seguidos.'),
        ], bien: 'Busquemos ese tramo en la línea.' }],
        despues: [{ vamos: 21, otra: 'Es como una racha de victorias: cuenta mientras ganes partido tras partido. Con la primera derrota, la racha se acaba.' }],
      },
      22: { pistas: ['Recorre la línea de izquierda a derecha y cuenta pasos seguidos hacia arriba.', 'Una racha se corta con el primer paso que no sube.'] },
      23: q('Un tramo va de 26 a 26. ¿Qué hace?', [
        no('Sube', 'Para subir, el final debe quedar más alto que el comienzo. ¿Es así?'),
        no('Baja', 'Para bajar, el final debe quedar más abajo. Compara los dos números.'),
        si('Se queda igual'),
      ], 'Cada tramo se compara así.'),
      25: {
        antes: [{ elige: 'Un histograma tiene 4 datos en $[0, 10)$ y 6 en $[10, 20)$. ¿Cuántos datos valen exactamente 15?', opciones: [
          no('6', 'Seis datos están entre 10 y 20, pero ¿la barra dice cuánto vale cada uno?'),
          no('3, la mitad de la barra', 'Repartir parejo es una suposición. La barra no dice cómo se reparten por dentro.'),
          si('No se puede saber'),
        ], bien: 'Mira qué sí se puede responder.' }],
        despues: [{ vamos: 25, otra: 'Es como saber que en un bus van 6 personas entre 10 y 20 años: sabes cuántas son, pero no cuántas tienen 15 sin preguntarles.' }],
      },
      26: { pistas: ['Los del segundo tramo empiezan en 5: ¿pueden ser menores que 3?', 'En el mejor caso, todos los del primer tramo quedan a la izquierda.'] },
      27: q('Barras de 5, 8 y 2 en tramos de 20 minutos. ¿Cuántos datos hay en total?', [
        no('60', 'Ese es el borde donde termina el último tramo. Los datos se cuentan arriba, en las alturas.'),
        si('15'),
        no('8', 'Esa es solo la barra más alta. ¿Y las otras dos?'),
      ], 'Cada barra es un renglón de la tabla.'),
      28: { pistas: ['El primer escalón es la primera barra.', 'Cada escalón siguiente suma su barra a lo anterior.'] },
      29: q('De 40 personas hay 14 en el primer tramo y 16 en el segundo. ¿Cuántas en el tercero?', [
        no('30', 'Eso es lo que llevan los dos primeros juntos. ¿Cuánto falta para llegar a 40?'),
        si('10'),
        no('No se puede saber', 'Sí se puede: el total ya te lo dieron. Lo que falta sale restando.'),
      ], 'Cada renglón usa el anterior.'),
      30: { pistas: ['Lo que queda es el total menos las dos barras conocidas.', '«4 o más» junta los tramos que empiezan en 4 o después.'] },
      31: q('Un histograma tiene barras de 3, 5 y 2, y el último tramo termina en 30. ¿Cuántos datos hay?', [
        no('30', 'Ese es un borde de abajo, no una cantidad de datos. ¿Dónde se leen los datos?'),
        si('10'),
        no('3', 'Esa es la cantidad de barras. Cada barra trae varios datos.'),
      ], 'Ese es uno de los errores. Mira los demás.'),
      33: {
        antes: [{ elige: 'Edades: 9 en $[10, 20)$, 15 en $[20, 30)$ y 6 en $[30, 40)$. ¿Cuántas personas tienen 20 o más?', opciones: [
          no('15', 'Solo tomaste un tramo. Quien tiene 35 años, ¿tiene 20 o más?'),
          no('24', 'Sumaste los dos primeros tramos. ¿Quien tiene 12 años tiene 20 o más?'),
          si('21'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Antes de sumar, pinta con el dedo los tramos que cumplen la frase. Lo que queda sin pintar no entra.' }],
      },
      34: { pistas: ['«Menos de 50» toma los tramos que terminan en 50 o antes.', 'Suma solo esas barras.'] },
    },
    final: { elige: 'Para cerrar: un histograma de estaturas tiene 5 personas en $[150, 160)$, 12 en $[160, 170)$ y 3 en $[170, 180)$. ¿Cuántas miden menos de 170?', opciones: [
      no('12', 'Ese es solo un tramo. Quien mide 155, ¿mide menos de 170?'),
      no('20', 'Ese es el total. Los del último tramo miden 170 o más.'),
      si('17'),
    ], bien: 'Tramos con sus bordes, barras que cuentan y líneas que cambian: ya lees gráficas de medidas.' },
    nota: 'Los histogramas de la lección usan tramos del mismo ancho. Con tramos de ancho distinto lo que cuenta es el área de la barra, no solo su altura.',
  };
})();
;
//#archivo js/tutor-icf-ma-frecuencias-3.js
// Clase con tutor de icf-ma-frecuencias-3 (escoger la gráfica, ejes honestos, barras apiladas, circular, partes o personas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-3'] = {
    saludo: 'Hoy vas a escoger la gráfica que responde cada pregunta y a pillar las que exageran. También vas a separar «qué parte» de «cuántas personas». Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una cafetería, de 24 pedidos, 12 fueron arepa. En una gráfica circular, ¿cuánto del círculo le toca a la arepa?', [
        no('12 % del círculo', 'Doce son pedidos, no porcentaje. ¿Qué parte de 24 son 12?'),
        si('La mitad'),
        no('Una cuarta parte', 'Una cuarta parte de 24 serían 6 pedidos. ¿Cuántos fueron?'),
      ], 'Cada figura deja ver una cosa distinta.'),
      1: q('Un titular dice que Norte triplica a Sur: 210 contra 150. ¿Es cierto?', [
        no('Sí, la gráfica lo muestra', 'Una gráfica puede mentir si el eje no empieza en cero. Mira los números: ¿210 es tres veces 150?'),
        si('No: 210 es poco más que 150'),
        no('Sí, porque Norte es mayor', 'Ser mayor no es ser el triple. Tres veces 150 serían 450.'),
      ], 'Mira dónde empieza el eje.'),
      3: q('Quieres mostrar cómo creció una planta semana a semana. ¿Qué gráfica usas?', [
        no('Circular', 'La circular reparte un total en partes. ¿La altura de la planta es una parte de algo?'),
        si('De líneas'),
        no('Histograma', 'El histograma cuenta medidas por tramos. Aquí se sigue una sola planta en el tiempo.'),
      ], 'Cada pregunta tiene su gráfica.'),
      4: { antes: [{ solo: 'cero', di: 'Si la pregunta habla de cambio en el tiempo, piensa en líneas. Si compara cantidades de varias cosas, piensa en barras.' }] },
      5: q('Una familia muestra en qué gasta su sueldo: arriendo, comida, transporte y ahorro. ¿Qué figura se lee mejor?', [
        no('Líneas', 'Las líneas siguen algo en el tiempo. Aquí no hay fechas, hay pedazos de un todo.'),
        no('Histograma', 'El histograma agrupa medidas en tramos. Arriendo y comida no son tramos de un número.'),
        si('Circular'),
      ], 'Cuatro preguntas ayudan a escoger.'),
      7: {
        antes: [{ elige: 'Vereda Alta: 12 de 40 familias tienen huerta. Vereda Baja: 9 de 15. ¿Dónde es mayor la parte con huerta?', opciones: [
          no('En la Alta, porque 12 es más que 9', 'La Alta también tiene muchas más familias. ¿Qué parte de cada vereda tiene huerta?'),
          si('En la Baja'),
          no('Son iguales', 'Calcula: 12 de 40 y 9 de 15. ¿Dan lo mismo?'),
        ], bien: 'Cada vereda se mide con su propio total.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos salones: en uno de 40 hay 12 con gafas, en uno de 15 hay 9. En el salón pequeño, si miras alrededor, ves gafas por todas partes.' }],
      },
      9: q('En el curso rojo, 28 de 80 traen botella; en el azul, 18 de 25. ¿Qué haces antes de comparar?', [
        no('Resto 28 menos 18', 'Esa resta compara cantidades, pero los cursos son de distinto tamaño. ¿Con qué regla común se miden?'),
        si('Paso cada uno a porcentaje de su propio total'),
        no('Divido 28 entre 18', 'Así comparas un curso con el otro, pero no sabes qué parte de cada curso trae botella.'),
      ], 'Así las dos barras miden lo mismo.'),
      10: { pistas: ['17 de 50: multiplica arriba y abajo por 2.', '21 de 25: multiplica arriba y abajo por 4.'] },
      11: q('Un grupo llega a 35 % y otro a 72 %. ¿Cómo se dice la diferencia?', [
        no('El segundo tiene 37 % más', '«Por ciento más» sería comparar contra el 35, que es otra cuenta. ¿Qué nombre tiene una resta de porcentajes?'),
        si('37 puntos porcentuales'),
        no('El segundo tiene el doble', 'El doble de 35 sería 70. Se acerca, pero la pregunta es cómo se nombra la resta.'),
      ], 'Por eso se dice «puntos».'),
      12: { pistas: ['Primero saca cada porcentaje con su propio total.', 'Después resta los dos porcentajes.'] },
      13: q('En un eje, las rayas están igual de separadas y dicen 0, 50, 100, 200. ¿Qué está mal?', [
        no('Nada, los números suben', 'Subir no basta. Mira cuánto avanza cada salto: ¿siempre lo mismo?'),
        si('El último salto vale el doble que los otros'),
        no('Que no empieza en 1', 'Empezar en cero está bien para barras. El problema está más arriba.'),
      ], 'Con saltos distintos, las alturas engañan.'),
      14: { antes: [{ solo: 'cero', di: 'Entre 0 y 40 hay dos saltos iguales. Si los dos suman 40, cada uno vale la mitad.' }] },
      15: {
        antes: [{ elige: 'Un eje dice 0, hueco, 80, hueco, 160. ¿Cuánto vale cada salto?', opciones: [
          no('80', 'Entre el 0 y el 80 hay una raya sin número: son dos saltos, no uno.'),
          si('40'),
          no('20', 'Con saltos de 20, del 0 al 80 harían falta cuatro saltos. ¿Cuántos hay?'),
        ], bien: 'Mira cómo se llenan los huecos.' }],
        despues: [{ vamos: 15, otra: 'Como las escaleras de un edificio: si del piso 0 al 80 hay dos tramos iguales, cada tramo sube la mitad.' }],
      },
      16: { pistas: ['Cuenta cuántos saltos hay del 0 a la tercera raya.', 'Reparte 36 entre esos saltos; la raya siguiente suma un salto más.'] },
      17: q('Una tienda tiene 40 ventas y otra 80. Si cada una se dibuja como barra del 100 %, ¿cómo quedan las barras?', [
        no('La segunda el doble de larga', 'Si fuera así, no serían barras del 100 %. ¿Cuánto vale cada barra completa?'),
        si('Del mismo largo'),
        no('La primera más larga', 'Menos ventas no hace más larga la barra. Cada una representa su total entero.'),
      ], 'Así se comparan partes de grupos distintos.'),
      19: q('De 20 estudiantes, 4 leen, 10 juegan y 6 dibujan. ¿Dónde va el segundo corte de la barra?', [
        no('En 50', 'El 50 % es lo que ocupan los que juegan. Pero ese pedazo empieza donde terminan los que leen.'),
        si('En 70'),
        no('En 10', 'Diez son estudiantes, no porcentaje. Y además el corte suma lo que va antes.'),
      ], 'Los pedazos van uno tras otro.'),
      20: { pistas: ['Cada persona es el 10 % de la barra.', 'El segundo corte suma playa y campo.'] },
      21: {
        antes: [{ elige: 'Un gasto es la mitad del total. ¿Qué ángulo le toca en la gráfica circular?', opciones: [
          no('50 grados', 'El 50 es un porcentaje. La vuelta entera mide 360 grados: ¿cuánto es la mitad de la vuelta?'),
          si('180 grados'),
          no('90 grados', 'Noventa grados es un cuarto de vuelta, como una esquina. ¿Es eso la mitad?'),
        ], bien: 'Cada parte toma de la vuelta lo mismo que del total.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el reloj: un cuarto de hora es un cuarto de vuelta de la aguja. La circular hace lo mismo con cualquier parte.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Reparte los 360 grados entre las 40 personas: así sabes cuánto vale una. Luego multiplícalo por las que van en bus.' }], pistas: ['360 entre 40: ¿cuántos grados vale una persona?', 'Multiplica eso por 14.'] },
      23: q('Una tabla dice 5, 15 y 30. En la circular, ¿qué parte le toca al 5?', [
        no('5 %', 'Cinco es la cantidad, no el porcentaje. ¿Cuál es el total de la tabla?'),
        si('10 %'),
        no('Un tercio, porque son tres datos', 'Los tres datos no son iguales. El 5 es mucho menor que el 30.'),
      ], 'Barras, apilada y circular cuentan lo mismo.'),
      24: { pistas: ['Suma las tres cantidades para hallar el total.', 'Divide cada cantidad entre ese total.'] },
      25: {
        antes: [{ elige: 'En el colegio A el 50 % de 30 usa bus; en el B, el 20 % de 200. ¿Dónde hay más personas en bus?', opciones: [
          no('En A, porque su porcentaje es mayor', 'Un porcentaje mayor habla de la parte. Para contar personas, ¿no importa el tamaño del colegio?'),
          si('En B'),
          no('No se puede saber', 'Sí se puede: tienes el porcentaje y el total de cada uno.'),
        ], bien: 'Partes y personas no siempre van juntas.' }],
        despues: [{ vamos: 25, otra: 'Una taza llena de café es el 100 % de una taza, pero una olla a la cuarta parte tiene más café. La parte no dice la cantidad sin saber el tamaño.' }],
      },
      26: { pistas: ['A: el 40 % de 50.', 'B: el 10 % de 300. Compara las dos cantidades de personas.'] },
      27: q('Taller A: 25 % de 40 llega en bici. Taller B: 15 % de 120. ¿Qué frase es falsa?', [
        no('La parte en bici es mayor en A', 'Compara solo los porcentajes: 25 y 15. ¿Cuál es mayor?'),
        si('Hay más ciclistas en A'),
        no('B tiene más estudiantes', 'Mira los totales: 40 y 120. Esa frase se puede comprobar directo.'),
      ], 'Revisemos cada frase.'),
      29: q('Jornada C: 14 de 40 puestos venden flores. Jornada D: 15 de 25. ¿Por cuántos puntos gana D?', [
        no('Por 1 punto', 'Restaste cantidades: 15 menos 14. Pásalas primero a porcentaje.'),
        si('Por 25 puntos'),
        no('Por 60 puntos', 'Ese es el porcentaje de D. Falta restarle el de C.'),
      ], 'Dos divisiones, una comparación y una resta.'),
      31: q('Una gráfica de barras empieza su eje en 100. ¿Qué efecto tiene?', [
        no('Ninguno, solo ahorra espacio', 'Ahorra espacio, pero corta un pedazo de cada barra. ¿Cómo se ven las diferencias así?'),
        si('Exagera las diferencias'),
        no('Achica las diferencias', 'Al cortar la base, lo que sobresale se compara con menos. ¿Se ven más chicas o más grandes?'),
      ], 'Ese es uno de los cuatro errores.'),
      33: {
        antes: [{ elige: 'Jornada A: 45 de 90 van a un taller. Jornada B: 36 de 48. ¿Qué es cierto?', opciones: [
          no('A tiene mayor parte, porque 45 es más', 'Compara partes, no cantidades: A tiene casi el doble de estudiantes.'),
          si('B tiene mayor parte'),
          no('No se pueden comparar', 'Con porcentajes sí se puede. Divide cada uno entre su total.'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Primero las dos divisiones, después la comparación. Si no dividiste, cualquier opción con «más» te puede atrapar.' }],
      },
    },
    final: { elige: 'Para cerrar: un barrio grande tiene 20 % de jóvenes y uno pequeño 50 %. Alguien dice «hay más jóvenes en el pequeño». ¿Qué necesitas para saberlo?', opciones: [
      no('Nada: 50 % es más que 20 %', 'Eso compara partes. Para contar jóvenes hay que saber cuántas personas tiene cada barrio.'),
      si('Cuántos habitantes tiene cada barrio'),
      no('Una gráfica circular de cada barrio', 'La circular también muestra partes. Lo que falta es otro dato.'),
    ], bien: 'La pregunta escoge la gráfica, el eje debe ser parejo y el total convierte partes en personas.' },
    nota: 'Las cuentas de la lección salen exactas. En datos reales muchos porcentajes se redondean y los sectores pueden sumar 99 % o 101 %.',
  };
})();
;
//#archivo js/tutor-icf-ma-lineal-2.js
// Clase con tutor de icf-ma-lineal-2 (cobros lineales: un fijo más algo por cada unidad, su recta y cómo devolverse).
// Antes de cada explicación va una predicción con el taxi, gimnasios y lavanderías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-2'] = {
    saludo: 'Hoy vas a leer cobros como el del taxi: algo que se paga una vez y algo que se paga por cada kilómetro. Yo pregunto antes; tú predices y la figura lo comprueba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«El triple de un número, menos 1». Si el número es 4, ¿cuánto da?', [
        no('8', 'Primero se hace el triple del número. ¿Cuánto es tres veces 4?'),
        si('11'),
        no('9', 'Ese resultado sale de restar antes de triplicar. El orden de la frase es: triple, y luego menos 1.'),
      ], 'Una letra es una caja para ese número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'La barra mide el 5 suelto más cuatro cajas iguales. Quita el 5 de los 41 y reparte lo que queda entre las 4 cajas.' }] },
      3: {
        antes: [{ elige: 'El taxímetro de Don Elkin marca 3 600 antes de arrancar y suma 800 por kilómetro. ¿Cuánto marca a los 2 km?', opciones: [
          no('1 600', 'Te faltó lo que ya marcaba antes de arrancar. ¿Ese cobro desaparece al moverse?'),
          no('8 800', 'El banderazo se cobra una sola vez, no por cada kilómetro.'),
          si('5 200'),
        ], bien: 'Mira cómo va subiendo.' }],
        despues: [{ vamos: 3, otra: 'Es como la entrada a un parque de diversiones: pagas la boleta una vez al entrar y luego cada atracción aparte.' }],
      },
      4: { pistas: ['Quita primero el banderazo de los 7 600.', 'Lo que queda son 4 000. ¿Cuántas veces cabe 800?'] },
      5: q('Dos cobros suben igual por cada unidad, pero uno tiene un fijo de 6 y el otro no tiene fijo. ¿En qué se diferencian sus rectas?', [
        no('La del fijo está más inclinada', 'La inclinación la da lo que se suma por cada unidad, y eso es igual en los dos.'),
        si('La del fijo empieza más arriba'),
        no('No se diferencian en nada', 'Con cero unidades, uno ya cobra 6 y el otro cero. ¿Dónde empieza cada recta?'),
      ], 'Mira lo fijo y lo que cambia en el plano.'),
      6: { antes: [{ solo: 'cero', di: 'La recta empieza en el fijo, 8. En cada unidad sube 1.5: en 8 unidades sube 8 veces eso.' }] },
      7: {
        antes: [{ elige: 'Pagaste 50: un fijo de 15 y 7 por hora. ¿Cuántas horas fueron?', opciones: [
          no('Unas 7, de dividir 50 entre 7', 'Repartiste también el fijo, que no es por hora. ¿Qué debes quitar primero?'),
          si('5 horas'),
          no('35 horas', 'Ese 35 es lo que se pagó por las horas, en pesos, no la cantidad de horas.'),
        ], bien: 'Mira cómo se devuelve uno.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una cuenta de restaurante con propina fija: para saber cuántos platos pediste, primero quitas la propina y luego divides por el precio del plato.' }],
      },
      8: { pistas: ['Las 96 fotos ya estaban: no son del ritmo diario.', 'Faltan 84 fotos. ¿Cuántos días de 12 son eso?'] },
      9: q('Un gimnasio cobra $C = 50 + 20m$, en miles, con $m$ los meses. ¿Qué significa el 20?', [
        no('Lo que se paga una sola vez al inscribirse', 'Ese número va pegado a la letra de los meses. Lo que se paga una vez va solo.'),
        si('Lo que se paga por cada mes'),
        no('El total después de un mes', 'Con un mes pagarías 50 más 20. El 20 solo es una parte.'),
      ], 'Mira cómo se lee cada número.'),
      10: { pistas: ['El 2 500 va pegado a la letra de los viajes y tiene un menos adelante.'] },
      11: q('Una lavandería cobra 6 000 por servicio y 2 500 por kilo. ¿Cuánto cobra por 2 kilos?', [
        no('17 000', 'Así cobrarías el servicio dos veces. Se paga una sola vez.'),
        si('11 000'),
        no('5 000', 'Te faltó el servicio, que se cobra aunque lleves poca ropa.'),
      ], 'Ahora mira cómo se descartan las expresiones.'),
      12: { pistas: ['Con cero días el tanque tiene sus 800 litros completos.'] },
      13: { pistas: ['De 3 a 8 km son 5 km más y 3 500 pesos más: ¿cuánto por cada km?', 'Para el banderazo, devuélvete 3 km desde los 5 900.'] },
      14: { pistas: ['Quita los 200 000 iniciales y reparte entre lo que suma cada mes.'] },
    },
    final: { elige: 'Para cerrar: un parqueadero cobra 2 000 al entrar y 1 500 por hora. Pagaste 9 500. ¿Cuántas horas dejaste el carro?', opciones: [
      no('Algo más de 6, de dividir 9 500 entre 1 500', 'El cobro de entrada no es por hora: debe salir antes de repartir.'),
      si('5 horas'),
      no('7 500 horas', 'Ese número son los pesos que se pagaron por las horas. ¿Cuántas horas de 1 500 son?'),
    ], bien: 'Fijo solo, cambio pegado a la letra y devolverse quitando el fijo: ya lees cualquier tarifa.' },
    nota: 'En la vida real los taxímetros suelen cobrar por tramos y no por kilómetro exacto; aquí se toma el cobro como si fuera continuo.',
  };
})();
;
//#archivo js/tutor-icf-ma-lineal-3.js
// Clase con tutor de icf-ma-lineal-3 (comparar dos planes lineales: tabla, cruce, quién gana a cada lado y decidir).
// Antes de cada explicación va una predicción con planes de celular y talleres; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-3'] = {
    saludo: 'Hoy vas a decidir entre dos planes como el de un celular. Spoiler: el mejor depende de cuánto uses. Yo pregunto y tú predices antes de ver.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Plan A: 10 fijos y 2 por uso. Plan B: sin fijo y 4 por uso. ¿Con cuántos usos cuestan lo mismo?', opciones: [
          no('Nunca: A siempre es más caro', 'A arranca más caro, pero sube más despacio. Prueba con varios usos y compara.'),
          si('Con 5 usos'),
          no('Con 10 usos', 'Haz la cuenta con 10: A cobra 30 y B cobra 40. Ya se pasaron. El empate llega antes.'),
        ], bien: 'Mira la tabla.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Prueba valores de x: con cada uno, calcula las dos y. Donde den lo mismo, ahí se cruzan las rectas.' }] },
      2: { pistas: ['Calcula los dos planes con 1, 2, 3 usos… hasta que coincidan.'] },
      3: {
        antes: [{ elige: 'Libre: 2 500 por GB sin fijo. Fijo: 10 000 al mes y 500 por GB. ¿Cuál conviene con 1 GB?', opciones: [
          no('El Fijo, porque cada GB es más barato', 'Con 1 GB ese ahorro es poquito y el Fijo ya cobró 10 000 de entrada.'),
          si('El Libre'),
          no('Cuestan lo mismo', 'Haz la cuenta con 1 GB: uno cobra 2 500 y el otro 10 500. ¿Son iguales?'),
        ], bien: 'Mira cómo lo alcanza el otro.' }],
        despues: [{ vamos: 3, otra: 'Es como dos corredores: uno sale con ventaja pero corre lento, el otro sale atrás pero más rápido. El cruce es donde el segundo lo alcanza.' }],
      },
      4: { pistas: ['B empieza 12 más caro y A se le acerca 3 por día.'] },
      5: q('A empieza en 2 y sube 2 por unidad. B cobra 10 fijos y no sube. ¿Quién gana con 7 unidades?', [
        no('A, porque empieza más barato', 'Empezar barato solo ayuda antes del cruce. Calcula A con 7 unidades.'),
        si('B'),
        no('Empatan', 'Empatan en otro punto. Con 7, A ya cobra 16.'),
      ], 'A cada lado del cruce gana uno distinto. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Busca primero el empate: B empieza 30 más caro y A se le acerca 5 por clase. La primera clase en que gana B es la siguiente al empate.' }] },
      7: q('A: 4 fijos y 3 por viaje. B: 16 fijos y 1 por viaje. ¿Cuál conviene con 12 viajes?', [
        no('A, porque tiene menos fijo', 'Con muchos viajes pesa más lo que se paga por cada uno. Haz las dos cuentas.'),
        si('B'),
        no('Da igual', 'Calcula: A da 40 y B da 28. No son iguales.'),
      ], 'Se decide con lo que vas a usar. Mira.'),
      8: { pistas: ['Calcula los dos cobros con 6 GB; el fijo se suma una sola vez.'] },
      9: {
        antes: [{ elige: 'A cobra 3 000 por copia. B, 7 000 fijos y 1 000 por copia. El empate da 3.5 copias. ¿Desde cuántas copias conviene B?', opciones: [
          no('Desde 3', 'Con 3 copias todavía no llegaste al cruce. Calcula los dos cobros con 3.'),
          si('Desde 4'),
          no('Nunca: no existe media copia', 'El empate exacto no existe, pero los planes sí se cruzan. Prueba el entero de después.'),
        ], bien: 'Mira cómo se prueban los vecinos.' }],
        despues: [{ vamos: 9, otra: 'Es como un ascensor que se detiene entre dos pisos: no puedes bajarte en el piso 3.5, así que miras qué hay en el 3 y en el 4.' }],
      },
      10: { pistas: ['La diferencia de fijos es 7 000; por hora se acercan 1 500.'] },
      11: q('Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto. Ana habla 30 minutos. ¿Cuál le conviene?', [
        no('A, porque cada minuto es más barato', 'Ese ahorro necesita muchos minutos para pagar el fijo. Haz la cuenta con 30.'),
        si('B'),
        no('Da igual: empatan en 30', 'Con 30 minutos, A cobra 35 000 y B cobra 30 000. Revisa dónde empatan de verdad.'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Calcula X y Y con 5 horas antes de leer las razones.'] },
      13: { pistas: ['Con 8 GB el Fijo cobra 14 000.', 'Si el nuevo no tiene fijo, ¿cuánto por GB da 14 000 en 8 GB?'] },
      14: { pistas: ['Duplica hora a hora: 1, 2, 4, 8… y compáralo con 40, 50, 60…'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 60 000 de inscripción y 40 000 al mes; otro, 55 000 al mes sin inscripción. Vas a ir 6 meses. ¿Cuál eliges?', opciones: [
      no('El de 55 000, porque no cobra inscripción', 'No cobrar inscripción ayuda poco tiempo. Haz las dos cuentas con 6 meses.'),
      si('El de inscripción'),
      no('Cualquiera: cuestan igual', 'Calcula: uno da 300 000 y el otro 330 000. El empate es en 4 meses.'),
    ], bien: 'Tabla o cruce, un lado y el otro, y tu cantidad decide: ya comparas planes.' },
    nota: 'Los planes reales suelen tener letra pequeña: tramos, promociones y cobros extra. Aquí cada plan es una recta exacta.',
  };
})();
;
//#archivo js/tutor-icf-ma-medida-1.js
// Clase con tutor de icf-ma-medida-1 (perímetro y área: rectángulo, triángulo, paralelogramo, trapecio, rombo, unidades de
// área). Antes de cada explicación va una predicción con patios, cercas y cometas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-1'] = {
    saludo: 'Hoy vas a distinguir rodear de cubrir y a medir figuras sin aprenderte fórmulas de memoria. Yo pregunto, tú predices y la figura lo comprueba.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un triángulo está apoyado sobre la mesa. ¿Qué es su altura?', [
        no('El lado inclinado más largo', 'Si inclinas una escalera contra la pared, ¿su largo es lo mismo que cuánto sube?'),
        si('Lo que sube derecho desde la base hasta la punta'),
        no('El lado de abajo', 'Ese lado es donde se apoya la figura. La altura dice otra cosa: cuánto se levanta.'),
      ], 'Mira los nombres de cada parte.'),
      1: { antes: [{ solo: 'cero', di: 'Un cuadrado de 3 baldosas por lado tiene 3 filas de 3: 9 baldosas. Busca qué número, por sí mismo, da 81.' }] },
      3: q('Un piso mide 5 m por 3 m. ¿Cuántos cuadritos de 1 m por 1 m lo cubren?', [
        no('8', 'Sumar 5 y 3 cuenta palitos de una esquina, no cuadritos. ¿Cuántas filas hay y cuántos en cada fila?'),
        si('15'),
        no('16', 'Ese sería el borde completo, que se mide en metros. Aquí se cuentan los cuadritos de adentro.'),
      ], 'Palitos para bordes, cuadritos para superficies. Mira.'),
      5: {
        antes: [{ elige: 'Dos rectángulos tienen el mismo borde de 26 m: uno de 8 por 5 y otro de 10 por 3. ¿Cubren lo mismo?', opciones: [
          no('Sí: mismo borde, misma superficie', 'Una cerca de cierto largo puede encerrar un corral ancho o uno flaquito. ¿Caben las mismas vacas?'),
          si('No, el de 8 por 5 cubre más'),
          no('No, el de 10 por 3 cubre más, porque es más largo', 'Ser largo no basta: también importa lo ancho. Multiplica cada pareja.'),
        ], bien: 'Rodear no es cubrir. Mira.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una cuerda de 26 m: con ella puedes encerrar un patio cuadradito o un pasillo angosto. La cuerda es igual, el espacio no.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Con 30 m de borde, el largo y el ancho suman 15. Prueba parejas que sumen 15 y mira cuál, multiplicada, da 56.' }] },
      7: q('Un rectángulo de 8 por 6 cubre 48 cuadros. Un triángulo con la misma base y la misma altura, ¿cuánto cubre?', [
        no('48, lo mismo', 'Dibuja el triángulo dentro del rectángulo: ¿queda espacio vacío a los lados?'),
        si('24'),
        no('Depende de dónde quede la punta', 'Corre la punta de lado a lado: la base y lo que sube no cambian. Mira si cambia el área.'),
      ], 'Mira por qué es la mitad.'),
      9: q('Una ventana de 7 por 8 y un banderín triangular de base 16 cubren lo mismo. ¿Qué altura tiene el banderín?', [
        no('3.5', 'Te faltó recordar que el triángulo es solo media caja. ¿Cuánto debe valer la caja completa?'),
        si('7'),
        no('8, como la ventana', 'La base del banderín es otra, así que su altura también cambia. Calcula cuánto cubre la ventana primero.'),
      ], 'Mira el paso a paso.'),
      10: { pistas: ['Primero el área del rectángulo; la caja del triángulo vale el doble.', 'Si la caja vale 60 y la base es 20, ¿cuánto sube?'] },
      11: {
        antes: [{ elige: 'Un marco de varillas de 10 y 6 se empuja de lado y queda acostado. ¿Qué pasa con su área?', opciones: [
          no('Queda igual: las varillas no cambiaron', 'Si lo aplastas del todo, ¿cubre algo? Las varillas son iguales, pero algo sí cambia.'),
          si('Baja, porque sube menos'),
          no('Sube, porque se estira de lado', 'El marco no se agranda: se inclina. Mira la altura derecha antes y después.'),
        ], bien: 'Mira el truco de cortar y pegar.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una pila de cuadernos que empujas de lado: se inclina, pero sigue siendo la misma cantidad de papel apilado a la misma altura.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'En un paralelogramo, área = base por altura derecha. Si te dan el área, divide entre la base; si te dan la altura, multiplica.' }] },
      13: q('¿Qué tienen de especial dos líneas paralelas?', [
        no('Se cruzan formando esquina recta', 'Eso son perpendiculares, como las esquinas de una hoja. Piensa en los rieles del tren.'),
        si('Van siempre a la misma distancia y nunca se cruzan'),
        no('Miden lo mismo', 'Dos rieles pueden ser de largos distintos. Lo especial es cómo van uno respecto al otro.'),
      ], 'Con eso se arman el trapecio y el rombo. Mira.'),
      15: q('Un trapecio tiene bases 14 y 6 y altura 5. ¿A qué rectángulo de altura 5 equivale?', [
        no('Uno de base 20', 'Sumar las bases es como pegar dos trapecios. Mira a mitad de camino entre 14 y 6.'),
        no('Uno de base 14', 'La base larga se pasa: arriba el trapecio es más angosto. Busca un punto medio.'),
        si('Uno de base 10'),
      ], 'Las puntas llenan los huecos. Mira.'),
      17: {
        antes: [{ elige: 'Jardinera en trapecio de bases 15 y 9 y altura 4. ¿Qué área tiene?', opciones: [
          no('96', 'Usaste las bases sumadas como si fueran una sola base. Te faltó partir en dos.'),
          si('48'),
          no('60', 'Con la base larga sola, el rectángulo se sale del trapecio por arriba.'),
        ], bien: 'Mira cómo se convierte en rectángulo.' }],
        despues: [{ vamos: 17, otra: 'Es como nivelar arena: lo que sobra de la parte ancha se pasa a la angosta y todo queda parejo a mitad de camino.' }],
      },
      18: { pistas: ['Suma las dos bases y parte el resultado en dos.'] },
      19: q('Una cometa en rombo tiene una diagonal de 10 y cubre 45. ¿Cuánto mide la otra diagonal?', [
        no('4.5', 'El rombo es solo la mitad de su caja. ¿Cuánto vale la caja entera?'),
        si('9'),
        no('35', 'Restar mezcla un largo con un área. Piensa en la caja que forman las dos diagonales.'),
      ], 'Mira la caja del rombo.'),
      20: { pistas: ['Duplica 20 para tener la caja.', 'La caja vale 40 y un lado es 8: ¿cuánto mide el otro?'] },
      21: q('La base del triángulo está parada y mide 8. El área debe ser 20. ¿A qué distancia de la base va el vértice?', [
        no('2.5', 'Ese número sale si olvidas que el triángulo es media caja. Duplica el área antes.'),
        si('5'),
        no('Depende de qué tan arriba esté', 'Subir o bajar el vértice no lo acerca ni lo aleja de la base parada. Mira la distancia de lado.'),
      ], 'La altura también puede ir acostada. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Con la base de pie, la altura se mide de lado: cuántos cuadros hay entre la base y el vértice.' }] },
      23: {
        antes: [{ elige: 'Un metro tiene 100 cm. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', opciones: [
          no('100', 'Un metro cuadrado es un cuadrado de 100 cm por lado. ¿Cuántos cuadritos caben, y no solo en una fila?'),
          no('200', 'Eso sería sumar dos lados. El área cuenta filas por columnas.'),
          si('10 000'),
        ], bien: 'Mira las filas.' }],
        despues: [{ vamos: 23, otra: 'Piensa en una cuadrícula de 100 filas: si cada fila trae 100 sillas, no tienes 100 sillas sino muchísimas más.' }],
      },
      24: { pistas: ['La baldosa cubre 50 por 50 centímetros cuadrados.', '¿Cuántas veces cabe 2 500 en 10 000?'] },
      25: q('Corral de 12 por 9 con 2 vueltas de alambre, sin la puerta de 2 m. ¿Cuántos metros de alambre?', [
        no('84', 'Duplicaste el borde, pero la puerta no lleva alambre. Réstala en cada vuelta.'),
        si('80'),
        no('216', 'Multiplicar 12 por 9 da la superficie. El alambre va por el borde.'),
      ], 'Mira el orden de las cuentas.'),
      26: { pistas: ['Reparte los 96 m entre las 4 vueltas.', 'Una vuelta mide 24: el frente y el fondo suman la mitad.'] },
      27: q('Un cuadrado de lado 2 cubre 4. Si el lado pasa a 10, ¿cuántas veces más cubre?', [
        no('5 veces, como el lado', 'El área crece en las dos direcciones a la vez: a lo largo y a lo ancho.'),
        si('25 veces'),
        no('10 veces', 'Calcula el área nueva: 10 por 10. ¿Cuántas veces cabe el 4?'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      28: { pistas: ['Para 16 veces el área, piensa qué número multiplicado por sí mismo da 16.'] },
      29: q('Lote de 20 m por 10 m. Para una vuelta de cerca, Lucía compra 200 m de alambre. ¿Hizo bien la cuenta?', [
        no('Sí, 20 por 10 son 200', 'Esa cuenta mide lo que se cubre, no lo que se rodea. La cerca va por la orilla.'),
        no('No, bastaban 30 m', 'Sumaste solo dos lados: el lote tiene cuatro.'),
        si('No: rodearlo pide 60 m'),
      ], 'Mira cómo se descartan las opciones.'),
      30: { pistas: ['Las baldosas cubren el piso: piensa en filas por columnas.'] },
      32: { antes: [{ solo: 'cero', di: 'Junta los 9 y los 16 cuadritos de los dos cuadrados pequeños. El cuadrado grande debe cubrirlos todos.' }] },
    },
    final: { elige: 'Para cerrar: vas a pintar una pared de 4 m por 3 m y ponerle una cinta de borde. ¿Qué necesitas medir para cada cosa?', opciones: [
      no('Para las dos, sumar los lados', 'La pintura cubre la pared; la cinta solo la rodea. ¿Se miden igual?'),
      si('Pintura: 12 m²; cinta: 14 m'),
      no('Pintura: 14 m²; cinta: 12 m', 'Revisa cuál cuenta cuadros y cuál suma lados. ¿Cuál cubre y cuál rodea?'),
    ], bien: 'Rodear suma, cubrir cuenta cuadros: ya mides cualquier figura.' },
    nota: 'Las figuras se dibujan sobre cuadrícula para contar fácil; en la vida real las medidas no siempre son números enteros.',
  };
})();
;
//#archivo js/tutor-icf-ma-medida-2.js
// Clase con tutor de icf-ma-medida-2 (círculo: radio, diámetro, π, borde y área, sectores, anillos y figuras compuestas).
// Antes de cada explicación va una predicción con ruedas, pizzas y jardines; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-2'] = {
    saludo: 'Hoy vas a medir círculos: ruedas, pizzas, plazas y anillos. Yo pregunto antes de cada idea; tú predices y la figura te muestra si acertaste.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('En la fórmula $4 \\cdot l$, el lado $l$ vale 6. ¿Cuánto da?', [
        no('46', 'La letra no se pega como un dígito: el punto quiere decir «por».'),
        si('24'),
        no('10', 'El punto no es un más. Piensa en cuatro lados de 6 cada uno.'),
      ], 'Una letra es solo un puesto para un número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un círculo de radio 4 mide 4 desde el centro hasta cada lado. De un lado al otro, ¿cuántos radios caben?' }] },
      3: q('Si desenrollas el borde de un círculo, ¿cuántas veces cabe su diámetro?', [
        no('Exactamente 2 veces', 'Dos diámetros quedarían cortos: el borde da la vuelta completa, que es bastante más largo.'),
        si('Un poco más de 3 veces'),
        no('4 veces, como en un cuadrado', 'El cuadrado que encierra al círculo sí mide 4 lados, pero el círculo va por dentro, más corto.'),
      ], 'Ese número tiene nombre propio. Mira.'),
      4: { pistas: ['Una vuelta de rueda avanza su borde completo: dos radios por π.', 'Si el borde es $10\\pi$, dos veces el radio debe dar 10.'] },
      5: q('¿Cuánto es $5\\pi + 2\\pi$?', [
        no('$7\\pi^2$', 'Al sumar manzanas no salen manzanas al cuadrado. Cuenta cuántas π tienes.'),
        si('$7\\pi$'),
        no('$10\\pi$', 'Multiplicaste 5 por 2. Aquí se juntan: cinco π y dos π más.'),
      ], 'Contar en π es como contar cualquier objeto. Mira.'),
      7: {
        antes: [{ elige: 'Un círculo pasa de radio 3 a radio 6. ¿Qué le pasa a su superficie?', opciones: [
          no('Se duplica, como el radio', 'El borde sí se duplica. Pero la superficie crece a lo largo y a lo ancho a la vez.'),
          si('Se hace cuatro veces mayor'),
          no('Queda igual: sigue siendo un círculo', 'Un círculo más grande cubre más mesa. ¿Cuánto más?'),
        ], bien: 'Mira las dos fórmulas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza de doble radio: no te alcanza para dos personas más, sino para cuatro veces lo que comía una.' }],
      },
      8: { pistas: ['Media vuelta mide π por el radio.', 'Si medio arco es $3\\pi$, el radio es 3. ¿Cuánto mide el diámetro?'] },
      9: q('Una plaza redonda ocupa $121\\pi$ m². ¿Cuánto mide su radio?', [
        no('60.5', 'Partiste 121 en dos. El área lleva el radio al cuadrado: busca la raíz, no la mitad.'),
        si('11'),
        no('121', 'Ese número es el radio al cuadrado. ¿Qué número, por sí mismo, da eso?'),
      ], 'Mira cómo se deshace la fórmula.'),
      10: { antes: [{ solo: 'cero', di: 'Quita la π y pregúntate: ¿qué número multiplicado por sí mismo da 144? Prueba con 10, 11, 12…' }] },
      11: q('¿Cómo se llama la tajada de pizza que va desde el centro hasta el borde?', [
        no('Arco', 'El arco es solo la orilla curva, sin lo de adentro. La tajada incluye el relleno.'),
        si('Sector'),
        no('Anillo', 'Un anillo rodea todo el centro como una dona. La tajada es solo una porción.'),
      ], 'Cada parte tiene su nombre. Mira.'),
      13: q('Un círculo mide $36\\pi$. ¿Cuánto mide un sector de 90°?', [
        no('$90\\pi$', 'Los grados dicen qué parte de la vuelta es, no el área. ¿Qué parte de 360 es 90?'),
        si('$9\\pi$'),
        no('$18\\pi$', 'Eso sería la mitad del círculo. 90° es menos que media vuelta.'),
      ], 'Un sector es una fracción y un anillo, una resta. Mira.'),
      14: { antes: [{ solo: 'cero', di: 'Pregúntate qué parte de $36\\pi$ es $15\\pi$; esa misma parte de 360° es el ángulo que debes abrir.' }] },
      15: {
        antes: [{ elige: 'Círculo de radio 9. Quieres un arco de $3\\pi$. ¿Cuántos grados abres?', opciones: [
          no('3 grados', 'El 3 del arco es largo, no grados. Compara el arco con el borde completo.'),
          no('120 grados', 'Para eso el arco sería un tercio del borde. Calcula el borde de radio 9 y compara.'),
          si('60 grados'),
        ], bien: 'Mira el paso a paso.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pista circular: si caminaste un sexto del recorrido, también giraste un sexto de la vuelta alrededor del centro.' }],
      },
      16: { pistas: ['El borde completo es dos veces π por el radio.', 'Compara $5\\pi$ con $20\\pi$: ¿qué parte es?'] },
      17: {
        antes: [{ elige: 'Un anillo tiene radio de afuera 7 y ocupa $24\\pi$. ¿Cuánto ocupa el hueco?', opciones: [
          no('$24\\pi$, lo mismo que el anillo', 'El anillo y el hueco juntos forman el disco completo. ¿Cuánto mide ese disco?'),
          si('$25\\pi$'),
          no('$7\\pi$', 'El 7 es un radio, no un área. Calcula primero el área del disco completo.'),
        ], bien: 'Mira cómo sale su radio.' }],
        despues: [{ vamos: 17, otra: 'Es como un CD: el plástico más el agujero dan el disco entero. Si sabes el disco y el plástico, el agujero es lo que falta.' }],
      },
      18: { pistas: ['El disco completo, de radio 10, ocupa $100\\pi$.', 'Resta el anillo y busca qué número, por sí mismo, da lo que queda.'] },
      19: q('Una casa de juguete: pared de 12 por 7 y techo en triángulo de base 12 y altura 6. ¿Cuánto cubre?', [
        no('156', 'Esa es la caja completa. Sobran las dos esquinas de arriba, a los lados del techo.'),
        si('120'),
        no('84', 'Te faltó el techo. Súmale el triángulo.'),
      ], 'Sumar piezas o quitar sobras da lo mismo. Mira.'),
      20: { pistas: ['¿Cuánto hay que quitar de la placa para que queden 45?'] },
      21: q('Jardín de 12 por 6 con medio círculo en un extremo. ¿Qué lados se caminan por el borde?', [
        no('Los cuatro lados del rectángulo y la curva', 'Uno de los lados cortos quedó tapado por la curva: está adentro. ¿Alguien camina por ahí?'),
        si('Dos largos, un corto y la curva'),
        no('Solo la curva y un lado largo', 'Recorre el jardín por fuera: hay más lados rectos a la vista.'),
      ], 'Mira el recorrido.'),
      22: { pistas: ['El lado de 8 queda tapado por la curva.', 'La curva es medio círculo de diámetro 8.'] },
      23: q('Tabla de 11 por 9 con un hueco cuadrado; deben quedar 50 cuadritos. ¿Qué lado tiene el hueco?', [
        no('49', 'Ese es el área del hueco. Te preguntan el lado: ¿qué número, por sí mismo, da eso?'),
        si('7'),
        no('24.5', 'Partir en dos no da el lado de un cuadrado. Busca la raíz.'),
      ], 'Mira el paso a paso.'),
      24: { antes: [{ solo: 'cero', di: 'Primero el total: 12 por 10. Luego resta lo que debe quedar. El hueco es un cuadrado: busca su lado con la raíz.' }] },
      25: q('Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', [
        no('$900\\pi$', 'La fórmula pide el radio, y el 30 va de borde a borde. ¿Cuánto mide el radio?'),
        si('$225\\pi$'),
        no('$30\\pi$', 'Esa es la fórmula del borde. El área lleva el radio al cuadrado.'),
      ], 'Es la trampa más común. Mira.'),
      26: { pistas: ['¿Qué radio, multiplicado por sí mismo, da 9?', 'De borde a borde es el diámetro: ¿cuántos radios caben ahí?'] },
      27: q('Patio: rectángulo de 10 por 8 con medio círculo sobre el lado de 8. ¿Área del medio círculo?', [
        no('$32\\pi$', 'Usaste el 8 como radio. El lado de 8 cruza todo el medio círculo: ¿qué es entonces?'),
        no('$16\\pi$', 'Ese sería el círculo entero. Es solo medio.'),
        si('$8\\pi$'),
      ], 'Mira cómo se arma el total.'),
      28: { pistas: ['El lado de 12 es el diámetro: el radio es su mitad.'] },
      29: q('Anillo con radios 8 y 6. ¿Cuánto mide su área?', [
        no('$4\\pi$', 'Restaste los radios y luego elevaste. Hay que restar las áreas de los dos círculos.'),
        si('$28\\pi$'),
        no('$2\\pi$', 'Un anillo así es bastante grueso. Calcula el área de cada círculo antes de restar.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      30: { pistas: ['Parte 18 en dos antes de usar cualquier fórmula.'] },
      31: {
        antes: [{ elige: 'De una lámina cuadrada de 10 cm se recorta el círculo más grande posible. ¿Qué radio tiene ese círculo?', opciones: [
          no('10 cm', 'Un círculo de radio 10 mediría 20 de borde a borde: no cabe en la lámina.'),
          si('5 cm'),
          no('Depende de dónde se corte', 'El más grande toca los cuatro lados. Su ancho es justo el lado del cuadrado.'),
        ], bien: 'Mira cómo se descartan las opciones.' }],
      },
      32: { pistas: ['El prado es el cuadrado menos la fuente.', 'La fuente da el diámetro: pártelo en dos antes de elevar.'] },
      33: { pistas: ['El jardín ocupa $16\\pi$; súmale el camino.', 'El círculo grande ocupa $25\\pi$. ¿Qué radio tiene?'] },
    },
    final: { elige: 'Para cerrar: ¿qué trae más pizza, una de 40 cm de diámetro o dos de 20 cm?', opciones: [
      no('Las dos de 20: son dos pizzas', 'Calcula con radios: la grande tiene radio 20 y cada pequeña radio 10. Luego compara las áreas.'),
      no('Es lo mismo: 40 es el doble de 20', 'Duplicar el ancho no duplica la superficie. Recuerda qué pasa con el radio al cuadrado.'),
      si('La de 40 cm'),
    ], bien: 'Radio al cuadrado, contar en π y restar áreas: ya dominas el círculo.' },
    nota: 'π es un número con infinitos decimales; 3.14 es solo una aproximación. Por eso muchas respuestas se dejan escritas con π.',
  };
})();
;
//#archivo js/tutor-icf-ma-medida-3.js
// Clase con tutor de icf-ma-medida-3 (volumen y capacidad: capas, cilindros, conos y pirámides, piel de una caja y litros).
// Antes de cada explicación va una predicción con cajas, tarros y acuarios; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-3'] = {
    saludo: 'Hoy pasamos de lo plano al espacio: cajas, tarros, conos y cuántos litros caben. Antes de cada idea te pregunto qué crees, y luego la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es $5^3$?', [
        no('15', 'El 3 pequeño no multiplica por 3: dice cuántas veces se repite el 5 como factor.'),
        si('125'),
        no('25', 'Ese es 5 por 5, dos veces. El 3 pide una vez más.'),
      ], 'Una caja tiene tres medidas. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Un cubo de arista 2 guarda 2 por 2 por 2 cubitos: 8. Prueba con 3, con 4… hasta llegar a 64.' }] },
      3: q('Una caja de 3 por 2 por 2 se llena con cubitos de 1 cm. ¿Cuántos caben?', [
        no('7', 'Sumar las medidas cuenta palitos de una esquina, no cubitos. Piensa en filas, columnas y pisos.'),
        si('12'),
        no('6', 'Así llenas solo el fondo. Falta apilar el segundo piso.'),
      ], 'Mira cómo se cuenta el espacio.'),
      4: { pistas: ['Cada centímetro de altura agrega una capa de 10 por 10 cubitos.', 'Una capa son 100 cm³. ¿Cuántas capas hacen 2 000?'] },
      5: {
        antes: [{ elige: 'Una capa de 4 por 3 cubos se repite 5 veces hacia arriba. ¿Cuántos cubos hay?', opciones: [
          no('12', 'Esa es una sola capa. ¿Cuántas capas apilaste?'),
          si('60'),
          no('17', 'Sumar la capa y la altura mezcla cubos con pisos. Cada piso trae su propia capa entera.'),
        ], bien: 'Y con un cilindro es igual. Mira.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un paquete de galletas: el volumen es cuántas galletas tiene cada piso por cuántos pisos hay, sea el paquete cuadrado o redondo.' }],
      },
      7: q('El fondo de una caja es de 6 por 4 cubitos y debe llevar 168. ¿Cuántas capas son?', [
        no('14', 'Ese número sale de repartir entre 12, pero el fondo tiene más cubitos. Cuenta la capa primero.'),
        si('7'),
        no('158', 'Restar no cuenta capas. Pregunta cuántas veces cabe una capa en 168.'),
      ], 'Mira el paso a paso.'),
      8: { antes: [{ solo: 'cero', di: 'Primero reparte 120 entre las 4 capas: eso es lo que trae una capa. Luego mira cuántas filas de 5 forman esa capa.' }] },
      9: q('Un tarro de radio 5 debe tener volumen $150\\pi$. ¿Qué altura necesita?', [
        no('15', 'Dividiste entre $10\\pi$, que es el borde. Las capas de un tarro son círculos: usa su área.'),
        si('6'),
        no('30', 'El radio no se usa solo: la base es un círculo. Calcula su área primero.'),
      ], 'Mira cómo se reparte.'),
      10: { pistas: ['Reparte $80\\pi$ entre los 5 de alto: eso mide la base.', 'La base es $16\\pi$. ¿Qué número, por sí mismo, da 16?'] },
      11: q('¿Cuál de estos sólidos termina en punta?', [
        no('El prisma', 'El prisma tiene dos bases iguales y paredes derechas, como una columna. ¿Tiene punta arriba?'),
        no('La esfera', 'La esfera es redonda por todos lados. Piensa en un balón.'),
        si('El cono'),
      ], 'Mira los cuatro nombres.'),
      13: {
        antes: [{ elige: 'Un cono y un cilindro tienen la misma base y la misma altura. ¿Cuántos conos llenos de agua llenan el cilindro?', opciones: [
          no('2', 'Cerca de la punta el cono casi no guarda nada. Le cabe menos que medio cilindro.'),
          si('3'),
          no('1, son del mismo tamaño', 'Misma base y altura, pero el cono se va cerrando. Mira cuánto espacio le falta.'),
        ], bien: 'Mira cómo se vacían.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un barquillo de helado frente a un vaso del mismo ancho y alto: el barquillo se ve grande, pero la punta guarda muy poco.' }],
      },
      14: { pistas: ['El cono es un tercio del cilindro y la esfera justa, dos tercios.'] },
      15: q('Vacías dos conos llenos en un cilindro de igual base y 15 cm de alto. ¿Hasta dónde sube el agua?', [
        no('Hasta arriba: 15 cm', 'Para llenarlo hacen falta tres conos. Con dos, todavía falta.'),
        no('Hasta 7.5 cm, la mitad', 'Cada cono no llena la mitad. Piensa qué parte del cilindro llena uno solo.'),
        si('Hasta 10 cm'),
      ], 'Mira cono por cono.'),
      16: { pistas: ['Un solo cono llena una de tres partes iguales.'] },
      17: q('Una pirámide de base cuadrada de lado 4 debe tener volumen 32. ¿Qué altura necesita?', [
        no('2', 'Te olvidaste del tercio: la pirámide es solo una parte de su caja. ¿Cuánto vale la caja?'),
        si('6'),
        no('8', 'Dividiste entre el lado y no entre el área de la base. La base es un cuadrado de 4 por 4.'),
      ], 'Mira cómo ayuda la caja.'),
      18: { pistas: ['La caja vale el triple de 84.', 'La base mide 36. ¿Cuántas veces cabe en 252?'] },
      19: q('Un cubo de 2 m de arista. ¿Cuántos metros cuadrados mide toda su piel?', [
        no('8', 'Ese es el volumen, en metros cúbicos. La piel suma las caras de afuera.'),
        no('4', 'Esa es una sola cara. ¿Cuántas caras tiene un cubo?'),
        si('24'),
      ], 'Piel y litros. Mira.'),
      20: { pistas: ['Cada cara se repite dos veces: tapa y fondo, frente y atrás, dos costados.'] },
      21: {
        antes: [{ elige: 'Caja de 6 de largo, 3 de fondo y 4 de alto. ¿Cuánto mide su piel?', opciones: [
          no('72', 'Ese es el volumen: multiplicaste las tres medidas. La piel suma caras.'),
          no('54', 'Esas son las tres caras que ves. Cada una tiene una gemela escondida al otro lado.'),
          si('108'),
        ], bien: 'Mira cara por cara.' }],
        despues: [{ vamos: 21, otra: 'Piensa en forrar un regalo: el papel cubre la tapa y la base, el frente y la parte de atrás, y los dos costados.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Tapa y fondo miden 5 por 4 cada uno: 40 entre los dos. Lo demás, 54, se reparte en la franja de alrededor, que mide 18 de largo.' }] },
      23: q('Un metro tiene 100 cm. ¿Cuántos centímetros cúbicos hay en un metro cúbico?', [
        no('100', 'Eso sería solo una fila de cubitos. El metro cúbico tiene filas, columnas y pisos.'),
        no('10 000', 'Ese número cubre solo el piso. Faltan los 100 pisos hacia arriba.'),
        si('Un millón'),
      ], 'Mira cómo crece.'),
      24: { pistas: ['Cada metro cúbico son 1 000 litros.'] },
      25: q('Un acuario guarda 240 000 cm³ lleno. Tiene agua en dos quintas partes. ¿Cuántos litros tiene?', [
        no('96 000 litros', 'Esos son centímetros cúbicos. Un litro son 1 000 de ellos.'),
        si('96 litros'),
        no('48 litros', 'Eso es solo un quinto. Te piden dos quintos.'),
      ], 'Mira el paso a paso.'),
      26: { pistas: ['30 litros son 30 000 cm³.', 'El fondo mide 1 500 cm². ¿Cuántas veces cabe en 30 000?'] },
      27: q('Un cubo de lado 10 guarda 1 000. Si el lado pasa a 30, ¿cuántas veces más guarda?', [
        no('3 veces', 'El cubo crece a lo largo, a lo ancho y a lo alto a la vez. Calcula el volumen nuevo.'),
        no('9 veces', 'Eso es lo que crece una cara. Falta la tercera medida.'),
        si('27 veces'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      28: { pistas: ['Calcula los dos volúmenes multiplicando cada lado tres veces.'] },
      29: q('Un tanque cilíndrico de 1 m de radio y 2 m de alto. ¿Cuántos litros le caben, más o menos?', [
        no('Unos 6.28 litros', 'Ese 6.28 está en metros cúbicos. ¿Cuántos litros trae cada metro cúbico?'),
        si('Unos 6 280 litros'),
        no('Unos 2 093 litros', 'Eso sale de tomar un tercio, como si tuviera punta. El tanque tiene paredes derechas.'),
      ], 'Mira cómo se descartan las opciones.'),
      30: { pistas: ['Multiplica las tres medidas y pasa los metros cúbicos a litros.'] },
      31: { pistas: ['Busca un número que, multiplicado tres veces por sí mismo, dé 8.'] },
    },
    final: { elige: 'Para cerrar: una nevera portátil por dentro mide 40 cm por 25 cm por 30 cm. ¿Cuántos litros le caben?', opciones: [
      no('30 000 litros', 'Ese número está en centímetros cúbicos. ¿Cuántos de ellos hacen un litro?'),
      no('95 litros', 'Sumar las medidas no da espacio. Hay que multiplicar las tres.'),
      si('30 litros'),
    ], bien: 'Base por altura, el tercio con punta y las unidades bien revisadas: ya mides el espacio.' },
    nota: 'Las paredes de cajas y tarros se suponen sin grosor; en un recipiente real, por dentro cabe un poco menos que lo que mide por fuera.',
  };
})();
;
//#archivo js/tutor-icf-ma-numeros-1.js
// Clase con tutor de icf-ma-numeros-1 (fracciones, decimales, porcentajes y notación científica).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-1'] = {
    saludo: 'Hoy vas a ver que una fracción, un decimal y un porcentaje pueden ser el mismo número, y a escribir lo enorme y lo diminuto con potencias de diez.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $\\tfrac{3}{5}$, ¿qué dice el 5?', [
        no('Cuántos pedazos se toman', 'Ese es el trabajo del número de arriba. El de abajo habla de cómo se partió el entero.'),
        si('En cuántos pedazos iguales se parte el entero'),
        no('Cuánto mide cada pedazo en centímetros', 'La fracción no trae unidades. Dice cómo se reparte, no cuánto mide.'),
      ], 'Mira cómo se vuelve decimal.'),
      1: q('En una regla donde cada raya es diez veces la anterior, ¿cuántas rayas hay de 1 metro a 1 000 metros?', [
        no('1 000 rayas', 'Cada raya multiplica por diez, no suma uno. ¿Cuántas veces multiplicas 1 por 10 para llegar a 1 000?'),
        si('3 rayas'),
        no('100 rayas', 'Piensa en los ceros: cada raya agrega uno. ¿Cuántos ceros tiene 1 000?'),
      ], 'Mira el museo de escalas.'),
      2: { antes: [{ solo: 'cero', di: '0.625 es una parte de la barra. Prueba pintando un pedazo, mira el decimal, y sigue hasta que coincida: cada pedazo es 1 ÷ 8.' }] },
      3: {
        antes: [{ elige: '¿Qué porcentaje es lo mismo que $\\tfrac{2}{5}$?', opciones: [
          no('25 %', 'Ese juntó los dos números sin dividir. La raya de la fracción es una división: ¿cuánto da 2 entre 5?'),
          si('40 %'),
          no('2.5 %', 'Eso sale al dividir 5 entre 2 y correr mal la coma. Divide el de arriba entre el de abajo.'),
        ], bien: 'Mira las tres formas.' }],
        despues: [{ vamos: 3, otra: 'Es como decir la hora: «media hora», «0.5 horas» y «30 minutos» son lo mismo escrito de tres maneras.' }],
      },
      4: { pistas: ['Cada franja de 5 casillas es una veinteava parte.', 'Cuenta las casillas pintadas: de 100, ¿cuántas son?'] },
      5: {
        antes: [{ elige: '¿Cuánto da $\\tfrac{1}{2} + \\tfrac{1}{5}$?', opciones: [
          no('$\\tfrac{2}{7}$', 'Sumar arriba y abajo da menos que la mitad sola. ¿Puede la suma ser menor que uno de los sumandos?'),
          si('$\\tfrac{7}{10}$'),
          no('$\\tfrac{1}{10}$', 'Eso es multiplicar. Para sumar, los pedazos tienen que ser del mismo tamaño.'),
        ], bien: 'Mira cómo se igualan los pedazos.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar monedas de 200 y de 500: no dices «dos monedas de 700»; las pasas a pesos y ahí sí sumas.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Busca un número de partes que sirva para las dos barras: que se pueda partir en 3 y también en 4.' }],
        pistas: ['Los cortes caen juntos cuando las dos barras tienen partes del mismo tamaño.', 'Piensa en un número que esté en la tabla del 3 y en la del 4.'] },
      7: q('¿Cuál es 7 200 000 en notación científica?', [
        no('$72 \\cdot 10^5$', 'El valor está bien, pero adelante debe ir un número entre 1 y 10. ¿72 cumple?'),
        si('$7.2 \\cdot 10^6$'),
        no('$7.2 \\cdot 10^5$', 'Cuenta los lugares que corre la coma desde el final hasta quedar después del 7.'),
      ], 'Mira cómo se corre la coma.'),
      8: { pistas: ['Adelante debe quedar un número entre 1 y 10.', 'Cuenta cuántos lugares corriste la coma: ese es el exponente.'] },
      9: q('¿Cuál es mayor: $\\tfrac{3}{8}$, 0.4 o 35 %?', [
        no('$\\tfrac{3}{8}$, porque tiene el 8', 'Un número grande abajo hace los pedazos más pequeños. Pasa todo a decimal antes de comparar.'),
        no('35 %, porque 35 es el número más grande', 'El 35 % no es 35: es 35 de cada 100. Pásalo a decimal.'),
        si('0.4'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['Pasa todos a decimal: 65 % es 0.65.', 'Compara cifra por cifra: 0.666…, 0.6 y 0.65.'] },
      11: {
        antes: [{ elige: 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena $5 \\cdot 10^{-4}$ m. ¿Qué haces con los exponentes para saber cuántas veces cabe la célula?', opciones: [
          no('Sumarlos', 'Se suman al multiplicar. Aquí se divide el grande entre el pequeño.'),
          si('Restarlos'),
          no('Multiplicarlos', 'Eso no pasa con potencias de la misma base. Piensa qué hace dividir con los exponentes.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 11, otra: 'Restar exponentes es contar cuántas rayas del museo hay entre las dos piezas.' }],
      },
      12: { pistas: ['Divide el número de la hormiga entre el del glóbulo: 4 entre 8.', 'Resta los exponentes: −3 menos −6.'] },
      13: { pistas: ['El grueso de cada hoja es el grueso total entre el número de hojas.', 'Divide 2 entre 2 y resta los exponentes.'] },
      14: q('Una pelota rebota cada vez a la mitad de la altura anterior. ¿Qué pasa con las alturas?', [
        no('Llegan a cero en el segundo rebote', 'La mitad de algo nunca es cero. ¿Qué queda después de partir a la mitad?'),
        si('Se acercan a cero sin llegar'),
        no('Bajan lo mismo cada vez', 'Bajar a la mitad de 4 es bajar 2; a la mitad de 2 es bajar 1. ¿Es lo mismo?'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en una tienda, una camisa tiene 3/10 de descuento y otra el 25 %. ¿Cuál descuento es mayor?', opciones: [
      no('El 25 %, porque 25 es mayor que 3', 'Comparas números que no están en la misma forma. Pasa los dos a decimal.'),
      si('El de 3/10'),
      no('Son iguales', 'Divide 3 entre 10 y compáralo con 25 entre 100.'),
    ], bien: 'Fracción, decimal y porcentaje son el mismo número: para comparar, todo a decimal.' },
  };
})();
;
//#archivo js/tutor-icf-ma-numeros-2.js
// Clase con tutor de icf-ma-numeros-2 (conjuntos y diagramas de Venn: zonas, operaciones y contar sin repetir).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-2'] = {
    saludo: 'Hoy vas a contar grupos que se cruzan: los que juegan, los que cantan, los que hacen las dos cosas. El truco es no contar a nadie dos veces.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('¿Cuál de estas colecciones es un conjunto bien definido?', [
        no('Las canciones más bonitas del año', 'Pregúntale a dos amigos y te darán listas distintas. ¿Se sabe con seguridad quién está?'),
        si('Los días de la semana que empiezan por m'),
        no('Los estudiantes altos del curso', '¿Desde cuántos centímetros se es alto? Si nadie lo dijo, cada quien pone el corte donde quiere.'),
      ], 'Mira cómo se dibuja.'),
      2: {
        antes: [{ elige: 'De 20 personas, 10 están en A, 7 en B y 4 en los dos. ¿Cuántas están solo en A?', opciones: [
          no('10', 'Esos 10 incluyen a los 4 que también están en B. «Solo A» deja por fuera a los del centro.'),
          si('6'),
          no('14', 'Sumaste en vez de quitar. Los del centro ya están dentro de los 10.'),
        ], bien: 'Mira cómo se llena todo el diagrama.' }],
        despues: [{ vamos: 2, otra: 'Es como acomodar invitados en dos mesas que comparten una banca: primero sientas a los de la banca y después reparten el resto.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si sumas los dos clubes, los que están en los dos quedan contados dos veces. La diferencia entre esa suma y los que están en alguno es justo el centro.' }],
        pistas: ['Suma 14 y 11: ¿cuánto se pasa de 19?', 'Ese exceso son las personas contadas dos veces.'] },
      4: q('A = {1, 2, 3} y B = {3, 4}. ¿Qué es la intersección?', [
        no('{1, 2, 3, 4}', 'Eso junta todo lo que hay en alguno de los dos. La intersección pide algo más exigente.'),
        si('{3}'),
        no('{1, 2}', 'Esos están en A pero no en B. La intersección pide estar en los dos a la vez.'),
      ], 'Mira las cuatro operaciones.'),
      5: { pistas: ['La a y la o están en P, pero no en Q.', 'Busca la operación «en uno, pero no en el otro».'] },
      6: {
        antes: [{ elige: '12 cantan, 9 bailan y 5 hacen las dos cosas. ¿Cuántas personas hay en total en los dos grupos?', opciones: [
          no('21', 'Así contaste dos veces a los que hacen las dos cosas. ¿Esas 5 personas son dobles?'),
          si('16'),
          no('26', 'Sumaste también los 5, pero ya estaban dentro de los 12 y de los 9.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dos listas de invitados a una fiesta: quien aparece en las dos no va a comer dos veces. Se cuenta una vez.' }],
      },
      7: { pistas: ['Suma 28 y 22: ¿cuánto se pasa de 41?', 'Lo que se monta entre las dos franjas es lo que se contó dos veces.'] },
      8: q('De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. ¿Cuántos no juegan ninguno?', [
        no('7', 'Restaste 18 y 15 de 40, pero los 7 del centro quedaron restados dos veces.'),
        si('14'),
        no('0', 'Hay deporte para muchos, pero no para todos. Cuenta cuántos quedan adentro de los círculos.'),
      ], 'Mira cómo se llena del centro hacia afuera.'),
      9: { antes: [{ solo: 'cero', di: '«Todos los de teatro cantan» quiere decir que no puede haber nadie de teatro fuera del círculo de canto.' }],
        pistas: ['Ningún pedazo del círculo de teatro puede quedar fuera del de canto.', 'Y el de canto debe tener espacio para quien canta sin hacer teatro.'] },
      10: q('Todos los de teatro cantan, y algunos que cantan no hacen teatro. ¿Cómo van los círculos?', [
        no('Separados', 'Separados diría que nadie de teatro canta. Y todos cantan.'),
        no('Canto dentro de teatro', 'Así todos los que cantan harían teatro. ¿Qué pasa con quien solo canta?'),
        si('Teatro dentro de canto'),
      ], 'Ahora revisa los diagramas.'),
      11: { pistas: ['¿Puede un reptil tener plumas?', 'Si no hay nadie que esté en los dos, ¿se tocan los círculos?'] },
      12: { antes: [{ solo: 'cero', di: 'Quita primero a los que no tienen nada: lo que queda es la unión. Luego usa la cuenta de la unión para hallar el centro.' }],
        pistas: ['100 menos 15 da los que tienen algo.', 'Suma 70 y 50: lo que se pasa de los que tienen algo es el centro.'] },
      13: q('Con el diagrama lleno, ¿cómo hallas la probabilidad de que alguien esté solo en un club?', [
        no('Restando esa zona del total', 'Restar te da los que no están ahí. La probabilidad compara la zona con el todo.'),
        si('Dividiendo esa zona entre el total'),
        no('Sumando todas las zonas', 'Sumar todo da el total, que sirve, pero falta compararlo con la zona.'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en un salón de 30, 20 usan bicicleta, 12 usan bus y 5 usan los dos. ¿Cuántos no usan ninguno?', opciones: [
      no('Ninguno: 20 + 12 ya pasa de 30', 'Si pasa de 30 es porque hay gente contada dos veces. Quítala primero.'),
      no('Usan alguno 32 y sobran −2', 'Un número negativo de personas no existe. ¿A quién contaste dos veces?'),
      si('3 estudiantes'),
    ], bien: 'Centro primero, «solo» resta el cruce y la unión no repite: ya cuentas grupos que se cruzan.' },
  };
})();
;
//#archivo js/tutor-icf-ma-numeros-3.js
// Clase con tutor de icf-ma-numeros-3 (sucesiones aritméticas y geométricas, término frente a suma, y límite).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-3'] = {
    saludo: 'Hoy vas a leer listas que siguen una regla: unas suman lo mismo, otras multiplican, y algunas se acercan a un número sin pasarlo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Con palillos, un cuadrado usa 4. Pegas otro al lado y usas 7. ¿Por qué no 8?', [
        no('Porque el segundo cuadrado es más pequeño', 'Los dos cuadrados son iguales. Mira dónde se tocan.'),
        si('Porque el lado del medio se comparte'),
        no('Porque se cayó un palillo', 'No falta nada: los dos cuadrados están completos. ¿Qué palillo sirve a los dos a la vez?'),
      ], 'Mira cómo sigue la lista.'),
      1: { pistas: ['Reemplaza en 1 + 3n: ¿qué n hace que dé 31?', 'Quítale 1 a 31 y parte entre 3.'] },
      2: {
        antes: [{ elige: 'Una lista empieza en 4 y suma 6 cada vez. ¿Cuántos saltos hay del primer término al décimo?', opciones: [
          no('10 saltos', 'Del primero al segundo hay un salto, no dos. ¿Cuántos hay del primero al tercero?'),
          si('9 saltos'),
          no('6 saltos', 'El 6 es lo que se suma en cada salto, no cuántos saltos hay.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 2, otra: 'Es como los postes de una cerca: con diez postes hay solo nueve tramos entre ellos.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Del escalón 1 al escalón 6 hay **cinco** saltos. Lo que sube la escalera en total se reparte entre esos saltos.' }],
        pistas: ['De 9 a 29 la escalera sube 20.', 'Reparte esa subida entre los saltos que hay del 1 al 6.'] },
      4: q('En la lista 3, 6, 12, 24…, ¿qué se hace para pasar de un término al siguiente?', [
        no('Sumar 3', 'De 3 a 6 sí se suman 3, pero de 6 a 12 se suman 6. ¿Siempre se suma lo mismo?'),
        si('Multiplicar por 2'),
        no('Sumar 6', 'Revisa el primer paso: de 3 a 6 no se suman 6.'),
      ], 'Mira cómo se reconoce.'),
      5: { pistas: ['De la ronda 1 a la 4 hay tres multiplicaciones.', 'Prueba un multiplicador: 5 por él tres veces, ¿llega a 40?'] },
      6: {
        antes: [{ elige: 'Caminas hacia una puerta a 1 m: cada paso recorres la mitad de lo que falta. ¿Llegas a la puerta?', opciones: [
          no('Sí, en dos pasos', 'El primer paso te deja a mitad de camino. El segundo recorre la mitad de lo que falta, no todo.'),
          si('Te acercas cada vez más, pero nunca la tocas'),
          no('No: te alejas', 'Cada paso avanza algo hacia la puerta. ¿Puedes alejarte si siempre caminas hacia ella?'),
        ], bien: 'Mira cómo se acerca.' }],
        despues: [{ vamos: 6, otra: 'Piensa en compartir una torta: cada día te comes la mitad de lo que queda. Siempre sobra un pedacito, cada vez más pequeño.' }],
      },
      7: { pistas: ['Con n muy grande, 1/n se vuelve diminuto.', 'Si a 7 le quitas casi nada, ¿qué queda?'] },
      8: q('En 3, 5, 7…, ¿qué es más grande: el término 10 o la suma de los diez primeros?', [
        no('El término 10', 'La suma junta el término 10 y todos los anteriores. ¿Puede ser menor que una sola de sus partes?'),
        si('La suma de los diez primeros'),
        no('Son lo mismo', 'El término es un solo lugar de la lista; la suma junta muchos.'),
      ], 'Mira cómo se calculan.'),
      9: { antes: [{ solo: 'cero', di: 'Para sumar varios términos, empareja el primero con el último: todas las parejas suman lo mismo.' }],
        pistas: ['Suma término por término: 2, 8, 18… hasta llegar a 72.', 'Cuenta cuántos términos sumaste para llegar justo a 72.'] },
      10: q('Una tira de 2 m se dobla por la mitad una y otra vez. ¿Cuánto mide tras el primer doblez?', [
        no('0.5 m', 'Eso sería después de dos dobleces. Un doblez parte el largo a la mitad una sola vez.'),
        si('1 m'),
        no('0 m', 'Doblar no la desaparece. ¿Cuánto es la mitad de 2?'),
      ], 'Ahora mira las opciones.'),
      11: { pistas: ['Escribe 80, 40, 20, 10… y mira qué hace la lista.', 'La mitad de algo nunca es cero.'] },
      12: { pistas: ['Suma 20 + 10 + 5 + … y mira hacia dónde va.', 'Cada día falta justo lo último que se tomó para llegar al doble de la primera dosis.'] },
      13: q('Si dibujas los escalones de una sucesión aritmética y unes sus puntas, ¿qué forma sale?', [
        no('Una curva que sube cada vez más rápido', 'Eso pasa cuando se multiplica. Aquí cada escalón sube lo mismo.'),
        si('Una línea recta'),
        no('Una forma en zigzag', 'El zigzag sube y baja. Esta lista solo sube, y siempre igual.'),
      ], 'Mira cómo se conecta con la pendiente.'),
    },
    final: { elige: 'Para cerrar: ahorras 10 000 pesos la primera semana y cada semana 2 000 pesos más que la anterior. ¿Qué es lo que ahorras en la semana 5?', opciones: [
      no('20 000 pesos', 'Del lugar 1 al lugar 5 no hay cinco saltos. Cuenta los saltos con cuidado.'),
      si('18 000 pesos'),
      no('70 000 pesos', 'Eso es lo que juntas en las cinco semanas. Te piden solo lo de la semana 5.'),
    ], bien: 'Saltos uno menos que el lugar, término no es suma y algunas listas se acercan sin llegar: ya lees sucesiones.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-1.js
// Clase con tutor de icf-ma-potencias-1 (cuadrados y raíces: área y lado, signos, décimas, estimar y escalar).
// Antes de cada explicación va una predicción con tapetes, auditorios y canchas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-1'] = {
    saludo: 'Hoy vas a ver el cuadrado y la raíz como lo que son: el área y el lado de un cuadrado. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Un cuadrado tiene 10 baldosas en cada orilla. ¿Cuántas baldosas lo llenan?', [
        no('40', 'Esas son las baldosas del borde. ¿Y las de adentro?'),
        si('100'),
        no('20', 'Sumar dos orillas no cuenta las filas. ¿Cuántas filas hay y cuántas baldosas tiene cada una?'),
      ], 'Mira cómo se cuenta.'),
      3: q('¿Cuánto es $5^2$?', [
        no('10', 'El 2 de arriba no multiplica al 5: dice cuántas veces aparece el 5. ¿Cuántas filas de cuántos?'),
        si('25'),
        no('7', 'Sumar 5 y 2 no tiene que ver con el cuadrado. Dibuja un cuadrado de lado 5.'),
      ], 'Mira los cuadritos.'),
      6: {
        antes: [{ elige: 'Para calcular $17^2$ partes el lado en 10 y 7. ¿Cuántos pedazos te quedan dentro del cuadrado?', opciones: [
          no('Dos: 10 · 10 y 7 · 7', 'Mira el dibujo de un cuadrado partido así: hay dos rectángulos alargados que también cuentan.'),
          si('Cuatro'),
          no('Uno solo: 17 · 17', 'Ese es el cuadrado entero. Si partes las dos orillas, ¿en cuántas regiones queda dividido?'),
        ], bien: 'Mira los cuatro pedazos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un tablero de cancha: una parte grande, dos franjas a los lados y una esquina chiquita. Si olvidas las franjas, te falta pasto.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Dibuja el cuadrado de lado 21 partido en 20 y 1. Saca el área de cada uno de los cuatro pedazos y súmalas.' }] },
      8: q('Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', [
        no('24.5', 'Partir en dos no da el lado. ¿Un cuadrado de lado 24 tendría solo 49 cuadritos?'),
        si('7'),
        no('12.25', 'Dividir entre 4 da un pedazo del borde, no el lado. ¿Qué número por sí mismo da 49?'),
      ], 'Eso es la raíz.'),
      10: q('Un auditorio cuadrado tiene 676 sillas. Con 20 por fila salen 400 y con 30 salen 900. ¿Cuál es la última cifra del lado?', [
        no('6, igual que la del número', 'Prueba 26 · 26 y 24 · 24: mira con qué cifra termina cada uno. ¿Solo hay una opción?'),
        si('4 o 6'),
        no('Cualquiera: hay que probar todos', 'La última cifra de un cuadrado depende solo de la última cifra del lado. ¿Qué cifras al cuadrado terminan en 6?'),
      ], 'Mira cómo se ajusta.'),
      11: { pistas: ['Parte de 20 · 20 = 400 y sube.', 'Solo los lados que terminan en 2 u 8 dan un cuadrado que termina en 4.'] },
      12: q('Vas a colgar $5^2$, $\\sqrt{4}$ y $\\sqrt{289}$ en la recta. ¿Cuál queda más a la derecha?', [
        no('$\\sqrt{289}$, porque 289 es el más grande', 'El 289 está dentro de una raíz: primero hay que sacarla. ¿Qué número por sí mismo da 289?'),
        si('$5^2$'),
        no('$\\sqrt{4}$', 'La raíz de 4 es un número pequeño. Calcula los tres antes de comparar.'),
      ], 'Primero se calcula.'),
      13: { pistas: ['Resuelve la potencia o la raíz primero y después la resta o la suma.'] },
      14: q('Tres veces una deuda de 2 mil. ¿Qué signo tiene el resultado?', [
        no('Positivo: se está multiplicando', 'Multiplicar una deuda la hace más grande, pero sigue siendo deuda.'),
        si('Negativo'),
        no('Ninguno: se cancelan', 'No hay nada que la cancele. Tres deudas juntas, ¿qué son?'),
      ], 'Mira los cuatro casos.'),
      15: { antes: [{ solo: 'cero', di: 'Multiplica primero los números sin signo. Después mira: signos iguales dan más; distintos dan menos.' }] },
      16: {
        antes: [{ elige: '¿Cuánto es $-4^2$, sin paréntesis?', opciones: [
          no('16', 'Así sería si el menos estuviera dentro de un paréntesis. ¿Qué toma el cuadrado aquí?'),
          si('−16'),
          no('8', 'El cuadrado no multiplica por 2. ¿Cuánto es 4 por 4?'),
        ], bien: 'Mira los dos lados.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un paquete: lo que está dentro del paréntesis se eleva todo junto. Lo que queda afuera espera su turno y se aplica al final.' }],
      },
      18: q('¿Cuánto es $(-2)^3$?', [
        no('8', 'Cuenta los menos: hay tres. ¿Todos forman pareja?'),
        si('−8'),
        no('−6', 'El exponente no multiplica por 3: repite el −2 tres veces.'),
      ], 'Mira cómo cambia con el exponente.'),
      19: { pistas: ['Cuenta los menos de adentro: si quedan sin pareja, el resultado es negativo.'] },
      20: q('¿Cuánto es $1.2 \\cdot 1.2$?', [
        no('14.4', 'Si cada factor tiene una cifra tras el punto, ¿cuántas cifras tiene el producto tras el punto?'),
        si('1.44'),
        no('2.4', 'Eso es 1.2 por 2. Elevar al cuadrado es multiplicar por sí mismo.'),
      ], 'Mira el punto.'),
      21: { antes: [{ solo: 'cero', di: 'Piensa sin punto: ¿qué número por sí mismo da 49? Luego recuerda que el resultado lleva dos cifras tras el punto.' }] },
      22: q('¿Entre qué dos enteros está $\\sqrt{20}$?', [
        no('Entre 10 y 11', 'La raíz no es la mitad. ¿Cuánto es 10 · 10?'),
        si('Entre 4 y 5'),
        no('Entre 19 y 21', 'La raíz es el lado, mucho más pequeño que el área. Busca dos cuadrados que encierren el 20.'),
      ], 'Se encierra.'),
      24: {
        antes: [{ elige: '$\\sqrt{70}$ está entre 8 y 9. Con $8.4^2 = 70.56$ y $8.3^2 = 68.89$, ¿cuál décima es mejor?', opciones: [
          no('8.3, porque no se pasa', 'Aquí se busca la más cercana, por encima o por debajo. ¿Cuál queda a menos distancia de 70?'),
          si('8.4'),
          no('8.5, la mitad', 'La mitad es solo un punto de partida. Calcula 8.5 al cuadrado: ¿se acerca o se aleja?'),
        ], bien: 'Mira cómo se afina.' }],
        despues: [{ vamos: 24, otra: 'Es como sintonizar una emisora: primero buscas la banda y luego mueves la perilla poquito hasta que suena más claro.' }],
      },
      25: { pistas: ['Prueba 6.3 y 6.4 al cuadrado y mira cuál no se pasa de 40.'] },
      26: q('Un cuadrado de lado 3 tiene 9 cuadritos. Si el lado se duplica, ¿cuántos cuadritos tiene?', [
        no('18', 'Duplicar el lado no duplica el área: crece hacia los dos lados. ¿Cuánto es 6 por 6?'),
        si('36'),
        no('12', 'Eso solo suma al borde. Cuenta las filas y las columnas del cuadrado nuevo.'),
      ], 'El área crece mucho más.'),
      27: { antes: [{ solo: 'cero', di: 'Primero calcula cuántos cuadritos son 16 veces 4. Después busca el lado de ese cuadrado.' }] },
      28: q('Una terraza de 4 m de lado se agranda hasta 25 veces su área. ¿Cuánto mide el lado nuevo?', [
        no('100 m', 'Multiplicar el lado por 25 haría el área 625 veces mayor. ¿Por cuánto crece el lado si el área crece 25 veces?'),
        si('20 m'),
        no('29 m', 'Sumar 25 al lado no tiene que ver con el área. ¿Cuántas copias caben en cada orilla?'),
      ], 'Mira las copias.'),
      29: { pistas: ['¿Por qué número se multiplica el lado para que el área crezca 49 veces?'] },
      30: q('¿Qué número multiplicado por sí mismo da 49?', [
        no('Solo el 7', 'Menos por menos da más. ¿Hay otro número que funcione?'),
        si('El 7 y el −7'),
        no('Ninguno negativo, porque el cuadrado es un área', 'El área es una forma de verlo, pero los números negativos también se multiplican. Prueba (−7) · (−7).'),
      ], 'Pero el signo de raíz es más estricto.'),
      32: q('Una cancha cuadrada de 576 m² se rodea con malla. ¿Cuántos metros de malla necesitas?', [
        no('144 m', 'Dividir el área entre 4 no da el lado. ¿Qué número por sí mismo da 576?'),
        si('96 m'),
        no('24 m', 'Ese es un solo lado. La malla rodea toda la cancha.'),
      ], 'Del área al lado y del lado al borde.'),
      33: { antes: [{ solo: 'cero', di: 'Aquí te dan el borde, no el área. Los cuatro lados juntos miden 100 cm.' }] },
      34: q('¿Cuánto es $\\sqrt{900}$?', [
        no('450', 'La raíz no es la mitad. ¿450 por 450 da 900?'),
        si('30'),
        no('300', 'Prueba: 300 por 300 son 90 000. Cuenta los ceros.'),
      ], 'Es uno de los errores. Hay más.'),
      36: q('Un jardín cuadrado tiene 144 m². ¿Cuánta cerca se necesita alrededor?', [
        no('36 m', 'Dividir el área entre 4 no da ningún lado. Saca primero el lado.'),
        no('12 m', 'Ese es un lado. La cerca rodea todo el jardín.'),
        si('48 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Saca el lado con la raíz y luego suma los cuatro lados.'] },
    },
    final: { elige: 'Para cerrar: un mantel cuadrado tiene 2.25 m² de área. ¿Cuántos metros de encaje necesitas para el borde?', opciones: [
      no('9 m', 'Multiplicar el área por 4 no da el borde. Saca primero el lado: ¿qué número por sí mismo da 2.25?'),
      si('6 m'),
      no('1.5 m', 'Ese es el lado. El encaje rodea los cuatro lados.'),
    ], bien: 'Raíz para el lado, por cuatro para el borde: cuadrados y raíces de ida y vuelta.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-2.js
// Clase con tutor de icf-ma-potencias-2 (potencias de diez, estimar, exponentes negativos y notación científica).
// Antes de cada explicación va una predicción con videos virales, virus y tornillos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-2'] = {
    saludo: 'Hoy vas a escribir números gigantes y diminutos sin perderte entre ceros. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Multiplicas 7 por 10 y luego otra vez por 10. ¿Qué número sale?', [
        no('27', 'Multiplicar por 10 no suma 10. Diez bolsas de 7 monedas, ¿cuántas son?'),
        si('700'),
        no('70', 'Ese es el primer paso. Falta multiplicar otra vez por 10.'),
      ], 'Cada 10 deja su huella.'),
      3: q('¿Cuántos ceros tiene $10^6$?', [
        no('5', 'Cuenta los dieces que se multiplican: 10 · 10 ya da 100, con dos ceros. ¿Y con seis dieces?'),
        si('6'),
        no('60', 'El exponente no se multiplica por 10. Cuenta cuántas veces aparece el factor.'),
      ], 'El exponente cuenta ceros.'),
      5: {
        antes: [{ elige: 'Un video empieza con 3 vistas y cada día se multiplican por 10. ¿Cuántos días tarda en llegar a 30 000?', opciones: [
          no('5', 'Cuenta solo los días que pasan desde el comienzo. El 3 del principio ya estaba el día 0.'),
          si('4'),
          no('10 000', 'Eso sería un día por cada vista. Cada día agrega un cero: ¿cuántos ceros tiene 30 000?'),
        ], bien: 'Mira la cadena.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un chisme: tú se lo cuentas a 10, cada uno a 10 más… Cada ronda agrega un cero al número de personas que lo saben.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Cuenta los ceros de 8 000 000. Como cada semana agrega uno, ese es el número de semanas.' }] },
      7: q('¿Cuánto es $10^2 \\cdot 10^3$?', [
        no('$10^6$', 'Multiplicar los exponentes no cuenta los dieces. ¿Cuántos ceros tiene 100 por 1 000?'),
        si('$10^5$'),
        no('$100^5$', 'La base sigue siendo 10: solo cambia cuántos dieces hay.'),
      ], 'Los ceros se juntan.'),
      9: {
        antes: [{ elige: 'Para estimar 3 180 × 27, redondeas cada número a una cifra. ¿Qué cuenta haces?', opciones: [
          no('3 000 · 20', 'El 27 tiene un 7 en la segunda cifra. ¿Está más cerca de 20 o de 30?'),
          si('3 000 · 30'),
          no('3 200 · 27', 'Eso es casi la cuenta exacta, igual de difícil. Estimar es dejar una cifra y ceros.'),
        ], bien: 'Mira cómo se estima.' }],
        despues: [{ vamos: 9, otra: 'Es como calcular un mercado a ojo: si las 27 cosas cuestan unos 3 mil, piensas «unas 30 de 3 mil» y sabes que llevas unos 90 mil.' }],
      },
      10: { pistas: ['Redondea 6 800 a una cifra y 11 a una cifra; luego junta los ceros.'] },
      11: q('Divides 6 entre 10. ¿Qué sale?', [
        no('0', 'Repartir 6 en 10 partes no deja nada en cero: cada parte recibe algo. ¿Cuánto?'),
        si('0.6'),
        no('60', 'Eso es multiplicar. Repartir entre 10 achica el número.'),
      ], 'El punto corre.'),
      12: { antes: [{ solo: 'cero', di: 'Entre 10 el punto se corre un lugar a la izquierda; por 100, dos lugares a la derecha.' }] },
      13: q('¿Qué número es $10^{-3}$?', [
        no('−1 000', 'El menos del exponente no vuelve negativo el número. ¿Qué pasa si divides 1 entre 10 tres veces?'),
        si('0.001'),
        no('0.0001', 'Cuenta los lugares que corre el punto: uno por cada división entre 10.'),
      ], 'Hacia lo pequeño.'),
      15: q('¿Cuánto es $62.8 \\cdot 0.01$?', [
        no('6 280', 'Multiplicar por una centésima achica. ¿Puede dar algo mayor que 62.8?'),
        si('0.628'),
        no('6.28', 'Ese es por 0.1. ¿Cuántas cifras hay tras el punto en 0.01?'),
      ], 'Mira el punto.'),
      16: { pistas: ['Cuenta las cifras tras el punto de 0.0001: tantos lugares corre el punto a la izquierda.'] },
      17: q('¿Cómo se escribe 52 000 en notación científica?', [
        no('$52 \\cdot 10^3$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10. ¿52 lo es?'),
        si('$5.2 \\cdot 10^4$'),
        no('$5.2 \\cdot 10^3$', 'Eso es 5 200. Cuenta los lugares que corrió el punto.'),
      ], 'Mira cómo corre el punto.'),
      19: {
        antes: [{ elige: '¿Qué exponente lleva 0.000047 en notación científica?', opciones: [
          no('5, positivo', 'El número es menor que 1. ¿Un exponente positivo lo haría grande o pequeño?'),
          no('−4', 'Cuenta los saltos hasta que el punto quede después del 4, no antes.'),
          si('−5'),
        ], bien: 'Se cuentan los saltos.' }],
        despues: [{ vamos: 19, otra: 'Es como bajar escalones hacia un sótano: cuentas cuántos bajaste para llegar al primer número que no es cero, y anotas con menos porque bajaste.' }],
      },
      20: { pistas: ['Escribe todas las cifras: el 9 seguido de las demás. Cuenta las que quedan detrás del 9.'] },
      21: q('Una persona mide unos $10^0$ m y un edificio $10^2$ m. ¿Cuántas veces más alto es el edificio?', [
        no('2 veces', 'El 2 cuenta saltos de × 10, no veces. ¿Cuánto es diez por diez?'),
        si('100 veces'),
        no('20 veces', 'Cada salto multiplica por 10, no suma. Dos saltos, ¿cuánto dan?'),
      ], 'Cada salto es por 10.'),
      22: { antes: [{ solo: 'cero', di: 'Pon la pulga en −3 y el perro en 0. Cuenta los saltos entre ellos: cada uno es por 10.' }] },
      23: q('Un plato mide $10^{-1}$ m y un virus $10^{-7}$ m. ¿Cuántos saltos de × 10 hay entre ellos?', [
        no('8', 'Sumar 7 y 1 olvida que los dos son negativos. Cuenta de −7 a −1 en la recta.'),
        si('6'),
        no('−6', 'Los saltos se cuentan como distancia: el plato es más grande, así que el resultado es positivo.'),
      ], 'Mira los saltos.'),
      24: { pistas: ['Ubica los dos tamaños como potencias de diez y cuenta las marcas entre ellos.'] },
      25: q('$(4 \\cdot 10^3) \\cdot (3 \\cdot 10^5)$ da $12 \\cdot 10^8$. ¿Cómo queda en notación científica?', [
        no('Así está bien', 'Adelante debe ir un número entre 1 y 10. ¿Lo es 12?'),
        si('$1.2 \\cdot 10^9$'),
        no('$1.2 \\cdot 10^7$', 'Al achicar el 12 diez veces, el exponente debe compensar: ¿sube o baja?'),
      ], 'Números aparte, potencias aparte.'),
      27: {
        antes: [{ elige: '$8.4 \\cdot 10^7$ tornillos en cajas de $2 \\cdot 10^4$. ¿Qué pasa con las potencias de diez?', opciones: [
          no('Se suman: $10^{11}$', 'Al repartir el número queda más pequeño. ¿Sumar exponentes agranda o achica?'),
          si('Se restan: $10^3$'),
          no('Se dividen: $10^{1.75}$', 'Los exponentes cuentan dieces. Si quitas cuatro dieces de siete, ¿cuántos quedan?'),
        ], bien: 'Mira el reparto.' }],
        despues: [{ vamos: 27, otra: 'Piensa en monedas apiladas en torres de diez: dividir es quitar torres. Si tenías siete niveles y quitas cuatro, quedan tres.' }],
      },
      28: { pistas: ['Arriba hay ocho dieces y abajo dos: cancela los que se repiten.'] },
      29: q('¿Cuánto es $10^4 \\cdot 10^5$?', [
        no('$10^{20}$', 'Multiplicar exponentes no junta dieces. Cuenta: cuatro dieces y cinco dieces.'),
        si('$10^9$'),
        no('$100^9$', 'La base no cambia al juntar dieces: sigue siendo 10.'),
      ], 'Hay más errores.'),
      31: q('Unos 55 000 000 km. ¿Cómo queda en notación científica?', [
        no('$5.5 \\cdot 10^6$', 'Seis son los ceros, pero el punto también salta sobre el segundo 5. Cuenta otra vez.'),
        si('$5.5 \\cdot 10^7$'),
        no('$55 \\cdot 10^6$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10.'),
      ], 'Así lo pregunta el examen.'),
      32: { pistas: ['El número es menor que 1: el exponente lleva menos.'] },
    },
    final: { elige: 'Para cerrar: un glóbulo rojo mide unos $8 \\cdot 10^{-6}$ m. ¿Cuántos caben en fila en 8 cm, es decir $8 \\cdot 10^{-2}$ m?', opciones: [
      no('$10^{-4}$', 'Ese número es menor que 1: menos de un glóbulo. ¿Restaste en el orden correcto?'),
      si('$10^4$, unos diez mil'),
      no('$10^8$', 'Al dividir se restan los exponentes, no se suman. ¿Cuántos saltos hay de −6 a −2?'),
    ], bien: 'Contar ceros, correr el punto y restar exponentes: ya comparas lo gigante con lo diminuto.' },
  };
})();
;
//#archivo js/tutor-icf-ma-potencias-3.js
// Clase con tutor de icf-ma-potencias-3 (plano cartesiano: ubicar, trasladar, reflejar, distancias y áreas).
// Antes de cada explicación va una predicción con mapas de barrio, espejos y terrenos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-3'] = {
    saludo: 'Hoy vas a ubicar cualquier lugar con dos números, como en un mapa de barrio. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('En una recta, ¿dónde queda el −4?', [
        no('Cuatro pasos a la derecha del cero', 'A la derecha van los que no llevan signo menos. ¿Qué le dice el menos al número?'),
        si('Cuatro pasos a la izquierda del cero'),
        no('Antes del −3, pegado al cero', 'El −3 está a tres pasos del cero. ¿El −4 está más cerca o más lejos?'),
      ], 'El signo dice el lado.'),
      3: q('Te dicen «ve a (3, 2)». ¿Qué haces primero desde el cruce de los ejes?', [
        no('Subir 3', 'El primer número del par va de lado, no de alto. ¿Cuál eje va de lado?'),
        si('Caminar 3 a la derecha'),
        no('Caminar 5, la suma', 'Los dos números no se suman: cada uno dice un camino distinto.'),
      ], 'El orden importa. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Sal del cruce de los ejes. El primer número es cuánto caminas de lado; el segundo, cuánto subes.' }] },
      6: q('Un parque está en (−5, 4). ¿En qué parte del mapa queda?', [
        no('Abajo a la izquierda', 'El 4 es positivo. ¿Positivo en la y es arriba o abajo?'),
        si('Arriba a la izquierda'),
        no('Arriba a la derecha', 'La x es −5. ¿Hacia qué lado van los negativos en el eje x?'),
      ], 'Desde el origen.'),
      7: { pistas: ['Cuenta primero las cuadras de lado desde el origen; después las de alto.'] },
      8: q('Una ficha en (−2, 4) va 5 a la derecha y baja 3. ¿Qué cambia al ir a la derecha?', [
        no('La y', 'Ir a la derecha no te sube ni te baja. ¿Qué eje va de lado?'),
        si('Solo la x'),
        no('Las dos', 'Moverse de lado no cambia la altura. Piensa en caminar por una calle plana.'),
      ], 'Mira cada movimiento.'),
      10: {
        antes: [{ elige: 'Un triángulo con punta A en (1, 3) se desliza 4 a la izquierda y 5 hacia abajo. ¿Desde dónde cuentas los pasos?', opciones: [
          no('Desde el origen', 'Si contaras desde el origen, la figura saltaría a otro lugar sin importar dónde estaba. ¿Quién es el que se mueve?'),
          si('Desde A'),
          no('Desde el eje x', 'El eje es solo una referencia. El triángulo se mueve desde donde está.'),
        ], bien: 'Mira la punta A.' }],
        despues: [{ vamos: 10, otra: 'Es como correr una mesa en la sala: cada pata se mueve lo mismo desde donde estaba. No la llevas primero a la puerta.' }],
      },
      11: { pistas: ['Empieza en A: a su x le sumas los pasos a la derecha; a su y, los de arriba.'] },
      12: q('Reflejas (3, 2) en el eje y, como en un espejo parado. ¿Qué cambia?', [
        no('La y', 'Un espejo parado no te sube ni te baja. ¿Qué cambia en tu reflejo?'),
        si('El signo de la x'),
        no('Los dos signos', 'Eso sería dar media vuelta alrededor del origen. Aquí hay un solo espejo.'),
      ], 'Los signos dicen el cuadrante.'),
      14: {
        antes: [{ elige: 'La punta A está en (5, −3), debajo del eje x. Su reflejo en el eje x queda en…', opciones: [
          no('(−5, −3)', 'Ese es el reflejo en el eje parado. ¿Este espejo está acostado o parado?'),
          si('(5, 3)'),
          no('(−5, 3)', 'Cambiar los dos signos es reflejar en los dos ejes. Aquí hay uno solo.'),
        ], bien: 'Mira el espejo acostado.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un lago quieto: un árbol en la orilla se refleja hacia abajo, justo debajo de sí mismo. No se corre de lado.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Cuenta cuántos cuadros hay entre A y la línea resaltada. El reflejo queda igual de lejos, al otro lado y justo al frente.' }] },
      16: q('En un rectángulo con esquinas seguidas A, B y C, ¿qué x tiene la esquina que falta, D?', [
        no('La de B', 'D está enfrente de B, no en su misma línea. ¿Cuál vecina comparte línea parada con D?'),
        si('La de C'),
        no('La suma de las x de A y C', 'Las esquinas no se suman: se copian lados. Mira qué esquina queda en la misma línea parada que D.'),
      ], 'Los lados opuestos se caminan igual.'),
      18: q('A en (4, −3), B en (4, 2) y C en (−1, 2). ¿Dónde queda D?', [
        no('(−1, 2)', 'Ese es C. D está al bajar desde C lo mismo que de B a A.'),
        si('(−1, −3)'),
        no('(4, −1)', 'Ahí se mezclaron las coordenadas. D tiene la x de una vecina y la y de la otra.'),
      ], 'Se copia un lado.'),
      19: { pistas: ['Repite desde C el camino que va de B a A.'] },
      20: q('Dos puntos a la misma altura tienen x = −3 y x = 4. ¿Qué tan lejos están?', [
        no('1', 'Restar 4 − 3 olvida que uno está del otro lado del cero. ¿Cuántos pasos hay hasta el cero?'),
        si('7'),
        no('−7', 'Una distancia nunca es negativa. ¿Se puede caminar menos que cero?'),
      ], 'Dos tramos.'),
      22: {
        antes: [{ elige: 'Dos paradas en (−2, −4) y (−2, 2). ¿Cuántas cuadras hay entre ellas?', opciones: [
          no('2', 'Restar 4 − 2 sin signos olvida un tramo. ¿Dónde está el cero entre ellas?'),
          si('6'),
          no('0', 'Tienen la misma x, pero no la misma y. ¿Están en el mismo sitio?'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 22, otra: 'Es como un ascensor que va del sótano 4 al piso 2: subes 4 hasta la calle y 2 más. Son 6 pisos.' }],
      },
      23: { pistas: ['Cuenta de un punto al cero y del cero al otro.'] },
      24: q('Vas de (−2, −1) a (2, 3) por las calles. ¿Cuántas cuadras caminas?', [
        no('4', 'Ese es solo un tramo. ¿Caminas solo de lado o también de alto?'),
        si('8'),
        no('2', 'Restar sin signos se come los tramos del otro lado del cero. Cuenta cada uno.'),
      ], 'Y a mitad de camino, otra cuenta.'),
      25: { antes: [{ solo: 'cero', di: 'El punto medio promedia: suma las dos x y parte entre 2; luego haz lo mismo con las y.' }] },
      26: q('Un terreno va de x = −4 a x = 2 y de y = −1 a y = 4. ¿Cuánto mide el largo?', [
        no('2', 'Restar 4 − 2 olvida el signo. ¿Cuántos pasos hay de −4 a 2?'),
        si('6'),
        no('−2', 'Sumar −4 y 2 no mide nada. Una medida de lado no puede ser negativa.'),
      ], 'Y luego largo por ancho.'),
      27: { pistas: ['El largo cruza el cero: suma los dos tramos.'] },
      28: q('Te dan el punto (2, 5). ¿Cuál número va de lado?', [
        no('El 5', 'El orden del par es fijo: primero lo de lado. ¿Cuál está primero?'),
        si('El 2'),
        no('El que sea mayor', 'El tamaño no decide. Decide el lugar dentro del paréntesis.'),
      ], 'Hay cuatro errores.'),
      30: q('A = (−2, 3) se traslada 4 a la derecha y 5 hacia abajo. ¿Dónde queda?', [
        no('(2, 8)', 'Hacia abajo la y no crece. ¿Se suma o se resta?'),
        no('(−6, −2)', 'A la derecha no se resta. Revisa qué hace cada movimiento.'),
        si('(2, −2)'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['Tienen la misma y: resta las x con su signo.'] },
    },
    final: { elige: 'Para cerrar: un dron está en (−3, 2). Va 7 a la derecha y luego baja 6. ¿Qué tan lejos quedó, en línea recta parada, del eje x?', opciones: [
      no('8 cuadras', 'Sumar 2 y 6 no tiene en cuenta que bajó. ¿Dónde quedó su y?'),
      si('4 cuadras: está en (4, −4)'),
      no('A 0: quedó sobre el eje', 'Bajar 6 desde 2 pasa el cero. ¿Hasta dónde llega?'),
    ], bien: 'Par ordenado, signos y tramos: ya te mueves por el plano.' },
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-1.js
// Clase con tutor de icf-ma-proporcion-1 (razones, mezclas iguales, repartos proporcionales, escalas de mapas y área).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-1'] = {
    saludo: 'Hoy vas a entender las razones: cuándo dos mezclas saben igual, cómo se reparte algo en partes y cómo se lee un mapa a escala. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Hay 12 empanadas para 3 platos, y a cada plato le debe tocar lo mismo. ¿Cuántas van en cada plato?', [
        no('9', 'Eso es restar los platos a las empanadas. Repartir es dar de a una a cada plato hasta acabar.'),
        si('4'),
        no('36', 'Multiplicar haría que hubiera más empanadas que al principio. ¿Repartir aumenta o reparte lo que hay?'),
      ], 'Eso es dividir. Mira.'),
      2: q('Tienes 12 fichas azules y 18 doradas. Si armas grupos iguales lo más pequeños posible, ¿qué lleva cada grupo?', [
        no('1 azul y 1 dorada', 'Así las doradas no alcanzarían a repartirse igual que las azules: sobrarían. ¿Hay más doradas o azules?'),
        si('2 azules y 3 doradas'),
        no('6 azules y 9 doradas', 'Esos grupos sirven, pero todavía se pueden partir otra vez en partes iguales.'),
      ], 'Eso es simplificar. Mira cómo se para.'),
      4: q('Juan tiene 6 canicas y Leo 2. Si comparas dividiendo, ¿qué dices?', [
        no('Juan tiene 4 más', 'Esa es la comparación restando. Dividiendo se pregunta cuántas veces cabe una en otra.'),
        si('Juan tiene 3 veces las de Leo'),
        no('Leo tiene 3 veces las de Juan', 'Leo tiene menos. ¿Quién cabe en quién?'),
      ], 'Esa comparación es una razón.'),
      6: q('¿Cuánto es 4.2 multiplicado por 100?', [
        no('4.200', 'Poner dos ceros después del punto no cambia el valor: 4.200 sigue siendo 4.2. ¿Hacia dónde debe moverse el punto?'),
        si('420'),
        no('42', 'Eso es por 10: el punto se movió un solo lugar. ¿Cuántos ceros tiene 100?'),
      ], 'Cada cero mueve el punto un lugar.'),
      8: q('¿Cuántos centímetros tiene un kilómetro?', [
        no('1 000', 'Esos son los metros de un kilómetro. Y cada metro todavía tiene sus centímetros.'),
        no('100', 'Esos son los centímetros de un metro. Un kilómetro es mucho más largo.'),
        si('100 000'),
      ], 'Ese número lo vas a usar en los mapas.'),
      10: q('Un jugo lleva 2 de jugo por 3 de agua. Si le pones 3 de jugo y 4 de agua, ¿sabe igual?', [
        no('Sí: sumé uno a cada lado', 'Sumar lo mismo no mantiene cuántas veces cabe uno en otro. Prueba con 1 y 2 más 10: ¿11 y 12 se parecen a 1 y 2?'),
        si('No: la razón cambió'),
        no('Sí: hay más de los dos', 'Más cantidad no garantiza el mismo sabor. Lo que importa es la proporción entre ellos.'),
      ], 'La razón se conserva de otra forma. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'El agua pasó de 2 a 8: ¿cuántas veces creció? El jugo tiene que crecer las mismas veces.' }] },
      12: q('El modelo es 6 de amarillo por 8 de azul. ¿Qué tarro da el mismo color?', [
        no('7 : 9', 'Ese es el modelo con 1 más en cada uno. Sumar no conserva la razón.'),
        si('15 : 20'),
        no('8 : 6', 'Son los mismos números, pero al revés: más amarillo que azul. ¿Sale el mismo color?'),
      ], 'Se simplifica y se compara.'),
      13: { pistas: ['Simplifica primero 10 : 4.', 'Simplifica cada opción y compárala, sin cambiar el orden.'] },
      14: {
        antes: [{ elige: 'Se reparten 56 en razón 3 : 5. ¿Entre cuántas partes iguales se divide el 56?', opciones: [
          no('Entre 3', 'El 3 son solo las partes de uno. Al otro también le tocan partes.'),
          no('Entre 5', 'El 5 son las partes del segundo. ¿Y las del primero?'),
          si('Entre 8'),
        ], bien: 'Con eso sale cuánto vale una parte.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una sociedad: uno puso 3 tarros de pintura y otro 5. Al vender, la ganancia se parte en 8 porciones iguales y cada uno se lleva tantas como tarros puso.' }],
      },
      16: q('Masa: 7 de harina por 2 de azúcar, y se necesitan 45 tazas en total. ¿Cuánto vale una parte?', [
        no('45 entre 7', 'Así solo cuentas la harina. Las 45 tazas son harina y azúcar juntas.'),
        si('5 tazas'),
        no('45 entre 2', 'Así solo cuentas el azúcar. ¿Cuántas partes hay en un grupo completo?'),
      ], 'Mira cómo se arma todo.'),
      17: { antes: [{ solo: 'cero', di: 'Primero cuenta las partes de un grupo: agua más jugo. Después reparte los 55 entre esas partes.' }] },
      18: {
        antes: [{ elige: '90 minutos en razón 2 : 3 : 4. Los tramos miden 20, 30 y 40. ¿Dónde va el segundo corte?', opciones: [
          no('En 30', 'El 30 es el largo del segundo tramo, pero ese tramo empieza donde terminó el primero.'),
          si('En 50'),
          no('En 40', 'Ese es el largo del último tramo. El corte se mide desde el comienzo de la barra.'),
        ], bien: 'Los cortes se cuentan desde el comienzo.' }],
        despues: [{ vamos: 18, otra: 'Es como las paradas de un bus: si de la primera a la segunda hay 20 minutos y de ahí a la tercera 30, la tercera queda a 50 minutos de la salida.' }],
      },
      19: { pistas: ['Suma 2 + 3 + 5 y reparte 70 entre esas partes.', 'El primer corte son 2 partes; el segundo, 2 más 3.'] },
      20: q('Tres hermanas ahorran en razón 5 : 2 : 3 y Bea, la del 2, puso 14 mil. ¿Cuánto vale una parte?', [
        no('14 entre 10 mil', 'Dividir entre 10 sirve cuando conoces el total. Los 14 mil son solo lo de Bea.'),
        si('7 mil'),
        no('14 mil', 'Bea no tiene una parte: tiene dos. ¿Cuánto vale cada una?'),
      ], 'Con una parte salen todas.'),
      21: { pistas: ['¿Cuántas veces cabe el 2 de la receta en tus 10 tazas?', 'La leche crece las mismas veces que la harina.'] },
      22: q('Un mapa dice que 1 cm son 30 000 cm de verdad. ¿Cuántos metros son 4 cm del mapa?', [
        no('120 000 metros', 'Ese número está en centímetros, no en metros. ¿Cuántos centímetros tiene un metro?'),
        si('1 200 metros'),
        no('30 004 metros', 'Una escala no se suma: cada centímetro del mapa se convierte en 30 000.'),
      ], 'Del mapa a la realidad se multiplica.'),
      23: { antes: [{ solo: 'cero', di: 'La puerta mide 200 cm de verdad. En escala 1 : 50, el dibujo es 50 veces más pequeño.' }] },
      24: {
        antes: [{ elige: 'Escala 1 : 25 000 y dos pueblos a 8 cm en el mapa. ¿Cuántos kilómetros hay de verdad?', opciones: [
          no('200 km', 'Mira las unidades: 200 000 son centímetros. ¿Cuántos centímetros hay en un kilómetro?'),
          si('2 km'),
          no('20 km', 'Revisa cuántos ceros quitas al pasar de centímetros a kilómetros: son cinco.'),
        ], bien: 'Tres pasos: multiplicar, pasar a metros y pasar a kilómetros.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una foto de tu casa en tamaño pequeño: todo se encoge igual. Para volver al tamaño real, multiplicas; y al final pasas a la unidad que te piden.' }],
      },
      26: q('Una pared pequeña se pinta con 1 tarro. Si la copias con el doble de ancho y el doble de alto, ¿cuántos tarros gastas?', [
        no('2', 'Si solo creciera el ancho, sí. Pero también creció el alto. ¿Cuántas paredes pequeñas caben ahora?'),
        si('4'),
        no('3', 'Dibuja la pared grande y llénala con copias de la pequeña. ¿Cuántas copias entran?'),
      ], 'La pintura cubre el área. Mira.'),
      27: { pistas: ['Prueba un número para el lado y multiplícalo por sí mismo.', 'Busca el número que por sí mismo da 16.'] },
      28: q('Azul y blanco en razón 2 : 3. ¿Qué parte de toda la pintura es azul?', [
        no('2 de 3', 'El 3 es solo el blanco. Toda la pintura es azul más blanco.'),
        si('2 de 5'),
        no('La mitad', 'Para ser la mitad tendría que haber tanto azul como blanco. ¿Hay?'),
      ], 'Parte a parte no es lo mismo que parte del total.'),
      29: { antes: [{ solo: 'cero', di: 'Imagina un grupo pequeño: 3 perros y 1 gato. ¿Cuántas mascotas hay en ese grupo?' }] },
      30: q('Rojo y blanco en razón 4 : 5 para 63 litros. ¿Qué va en el primer renglón?', [
        no('63 entre 4', 'Dividir entre un solo número olvida al blanco. ¿Cuántas partes hay en total?'),
        si('4 + 5 = 9 partes'),
        no('4 por 5', 'Multiplicar los números de la razón no cuenta partes. Las partes se juntan.'),
      ], 'Cada renglón usa el anterior.'),
      31: { pistas: ['Primer renglón: suma 5 y 3.', 'Segundo renglón: reparte 48 entre esa suma.'] },
      32: q('En escala 1 : 200, una pared mide 3 cm en el plano. ¿Cómo se halla su largo real?', [
        no('3 + 200', 'Sumar no respeta la escala: cada centímetro del plano vale 200 de verdad.'),
        si('3 · 200 cm'),
        no('200 ÷ 3', 'Dividir va de la realidad al plano. Aquí vas del plano a la realidad.'),
      ], 'Ese es uno de los cuatro errores.'),
      33: { pistas: ['Cuenta todas las partes: 4 más 5.', 'Reparte 45 entre esa suma y multiplica.'] },
      34: q('Escala 1 : 20 000 y dos parques a 6 cm. ¿Cuánto hay de verdad?', [
        no('12 km', 'Revisa el paso de centímetros a kilómetros: 120 000 cm, ¿cuántos kilómetros son?'),
        si('1.2 km'),
        no('20 006 cm', 'Una escala nunca se suma: es una razón.'),
      ], 'Mira cómo cae cada opción.'),
      35: { pistas: ['Multiplica 4.5 por la escala.', 'El resultado sale en centímetros: pásalo a metros.'] },
    },
    final: { elige: 'Para cerrar: una mezcla de cemento lleva arena y cemento en razón 3 : 1 y se necesitan 20 bultos. ¿Cuántos de cemento?', opciones: [
      no('Unos 6.7', 'Dividiste entre 3, que es solo la arena. ¿Cuántas partes tiene un grupo completo?'),
      no('20', 'Ese es el total de bultos. El cemento es solo una parte.'),
      si('5'),
    ], bien: 'Razones, partes iguales y escalas: ya sabes repartir y leer un mapa.' },
    nota: 'Las escalas reales de mapas tienen bordes y deformaciones por la curvatura de la Tierra. Aquí se tratan como planos.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-2.js
// Clase con tutor de icf-ma-proporcion-2 (porcentajes con piezas del 10 % y del 1 %, hallar el total, factores y cambios seguidos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-2'] = {
    saludo: 'Hoy vas a sacar porcentajes de cabeza, hallar un total a partir de una parte y entender por qué subir y bajar lo mismo no te deja donde empezaste. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Un cuadrado tiene 100 cuadritos y pintas 7. ¿Cómo se escribe esa parte como decimal?', [
        no('0.7', 'Siete décimas serían 70 cuadritos de 100. ¿Pintaste tantos?'),
        si('0.07'),
        no('7.0', 'Eso serían siete cuadrados enteros. Pintaste solo una parte pequeña de uno.'),
      ], 'Por ciento quiere decir de cada cien.'),
      1: { antes: [{ solo: 'cero', di: 'Pon el porcentaje sobre 100. Para el decimal, corre el punto dos lugares a la izquierda; para la fracción, simplifica.' }] },
      2: q('Sacar el 10 % de algo es lo mismo que…', [
        no('Restarle 10', 'Restar 10 da igual para 20 que para 1 000. ¿El 10 % de 1 000 es solo 10?'),
        si('Dividirlo entre 10'),
        no('Multiplicarlo por 10', 'Así saldría un número diez veces más grande. ¿Una parte puede ser mayor que el total?'),
      ], 'Con ese 10 % se arma todo lo demás.'),
      4: q('El 10 % de 60 es 6. ¿Cuánto es el 35 % de 60?', [
        no('35', 'El 35 es el porcentaje, no la cantidad. ¿Cuántas piezas de 6 necesitas?'),
        si('21'),
        no('18', 'Ese es el 30 %. Te falta un pedacito más.'),
      ], 'Mira cómo se junta.'),
      5: { antes: [{ solo: 'cero', di: 'Parte el 90 en diez pedazos iguales. El 70 % son siete de esos pedazos.' }] },
      6: q('Hay 40 plantas y el 65 % dio flor. ¿Hasta dónde llega la barra?', [
        no('Hasta 65', 'Solo hay 40 plantas en total. ¿Puede una parte ser más que el todo?'),
        no('Hasta 24', 'Ese es el 60 %. Falta un pedacito de 5 %.'),
        si('Hasta 26'),
      ], 'Revisa siempre: 65 % pasa de la mitad.'),
      7: { pistas: ['El 10 % de 120 se saca corriendo el punto.', 'El 5 % es la mitad del 10 %.'] },
      8: {
        antes: [{ elige: 'Quieres el 24 % de 700. Una pieza del 10 % vale 70 y una del 1 % vale 7. ¿Qué piezas tomas?', opciones: [
          no('24 piezas del 10 %', 'Eso sería el 240 %. ¿Cuántos dieces tiene el 24?'),
          si('Dos del 10 % y cuatro del 1 %'),
          no('Una del 50 %', 'El 50 % es más de la mitad de lo que pides. Te pasarías.'),
        ], bien: 'Mira cómo se suman.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con billetes y monedas: billetes de 10 % para lo grueso y monedas de 1 % para completar. 24 son dos billetes y cuatro monedas.' }],
      },
      10: q('En un club de 60 personas, 21 nadan. ¿Qué porcentaje es?', [
        no('21 %', 'Eso sería si el club tuviera 100 personas. Tiene 60: ¿cuánto vale cada 10 %?'),
        si('35 %'),
        no('Alrededor del 40 %', 'El 40 % de 60 serían 24 personas. ¿Nadan 24?'),
      ], 'Al revés: de la parte al porcentaje.'),
      11: { pistas: ['Cada 10 % de 120 son 12 pasajeros.', 'Cuenta cuántos trozos de 12 caben en 66, y si sobra medio trozo.'] },
      12: q('¿Cuántas veces cabe 0.5 en 3?', [
        no('1.5', 'Eso es la mitad de 3. Pero la pregunta es cuántos medios caben, no cuánto es la mitad.'),
        si('6'),
        no('2.5', 'Restar no cuenta cuántas veces cabe. Piensa: ¿cuántos medios tiene un entero?'),
      ], 'Hay un truco para quitar el punto.'),
      13: { pistas: ['Si hay una cifra tras el punto, multiplica los dos por 10.', 'Si hay dos cifras, multiplica los dos por 100.'] },
      14: {
        antes: [{ elige: '14 personas son el 20 % de un grupo. ¿Cuántas son en total?', opciones: [
          no('2.8', 'Eso es sacarle el 20 % a 14: vas al revés. ¿El total es más grande o más pequeño que la parte?'),
          no('34', 'Sumar 20 mezcla un porcentaje con personas. ¿Cuántas veces cabe el 20 % en el 100 %?'),
          si('70'),
        ], bien: 'Del pedazo se sale al todo.' }],
        despues: [{ vamos: 14, otra: 'Si un trozo de pizza que es la quinta parte trae 14 aceitunas, la pizza entera trae cinco trozos así. Del trozo se llega a la pizza.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Si 9 son el 30 %, primero averigua cuánto es el 10 %: el 30 % son tres de esos.' }] },
      16: q('42 sillas son el 35 % de un teatro. ¿Cuántas sillas hay?', [
        no('Unas 15', 'Eso es sacarle el 35 % a 42. Pero 42 es la parte: el total debe ser mayor.'),
        si('120'),
        no('77', 'Sumar 35 mezcla porcentaje con sillas. Parte el 35 % en trozos de 5 %.'),
      ], 'Mira cómo se hace con trozos de 5 %.'),
      17: { pistas: ['El 45 % son nueve trozos de 5 %.', 'Si nueve trozos son 18, ¿cuánto vale uno? El total son veinte trozos.'] },
      18: q('Un precio sube 30 %. ¿Por qué número se multiplica para tener el nuevo?', [
        no('0.30', 'Multiplicar por 0.30 da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('1.30'),
        no('0.70', 'Ese factor deja el 70 %: el precio baja. ¿Este precio sube o baja?'),
      ], 'Un solo factor hace todo el cambio.'),
      19: { pistas: ['Si baja 20 %, ¿qué porcentaje del precio sigues pagando?', 'Escribe ese porcentaje como decimal: ese es el factor.'] },
      20: {
        antes: [{ elige: 'Una chaqueta de 60 mil sube 15 %. ¿Cuánto cuesta ahora?', opciones: [
          no('9 mil', 'Ese es el aumento, el pedazo que se suma. ¿Y el precio de antes?'),
          no('75 mil', 'Sumaste 15 mil, como si el porcentaje fueran pesos. ¿Cuánto es el 15 % de 60?'),
          si('69 mil'),
        ], bien: 'Mira los dos caminos.' }],
        despues: [{ vamos: 20, otra: 'Piensa en una cuerda de 60 cm que estiras un 15 %: le aparecen 9 cm más. Mides la cuerda entera, no solo lo que creció.' }],
      },
      21: { pistas: ['El 25 % es la cuarta parte: divide entre 4.', 'Súmale ese pedazo al precio de antes.'] },
      22: {
        antes: [{ elige: 'Algo vale 100. Sube 20 % y después baja 20 %. ¿Cuánto vale al final?', opciones: [
          no('100: queda igual', 'El segundo 20 % no se saca de 100, sino del precio que ya subió. ¿Es lo mismo el 20 % de 100 que el de 120?'),
          si('96'),
          no('104', 'Al bajar se quita más de lo que se sumó, porque el 20 % ahora es de un número mayor.'),
        ], bien: 'Cada cambio es un factor.' }],
        despues: [{ vamos: 22, otra: 'Es como subir una escalera mecánica de 20 escalones y bajar por otra que corre un 20 % sobre donde llegaste: los tramos no miden lo mismo y no vuelves al mismo piso.' }],
      },
      23: { antes: [{ solo: 'cero', di: 'Si baja 25 %, sigues pagando el 75 %. Multiplica 80 por ese decimal.' }] },
      24: q('De 200 personas, el 50 % usa transporte público y, de esas, el 30 % va en metro. ¿Qué parte del total va en metro?', [
        no('80 %', 'Sumar mezcla dos totales distintos: el 30 % es solo de los que usan transporte.'),
        no('30 %', 'El 30 % es de la mitad, no de todos. ¿Es lo mismo?'),
        si('15 %'),
      ], 'Los porcentajes de porcentajes se multiplican.'),
      25: { pistas: ['Primero el 25 % de 400.', 'Después el 40 % de ese grupo, no de los 400.'] },
      26: q('Un ventilador de 600 mil tiene 10 % de descuento y luego 5 % de envío. ¿Sobre qué precio se calcula el envío?', [
        no('Sobre 600 mil', 'El envío se suma después del descuento. ¿Qué precio había en ese momento?'),
        si('Sobre el precio ya rebajado'),
        no('Da igual', 'El 5 % de 600 no es lo mismo que el 5 % de 540. Hay que saber cuál es.'),
      ], 'Cada paso usa el anterior.'),
      27: { pistas: ['Si sube 15 %, pagas el 115 %.', 'Ese porcentaje como decimal es el factor.'] },
      28: q('Un precio de 100 sube 50 % y luego baja 50 %. ¿Dónde queda?', [
        no('En 100', 'El segundo 50 % se saca de 150. ¿Cuánto es la mitad de 150?'),
        no('En 150', 'Después de subir, también bajó. No te quedes en el primer paso.'),
        si('En 75'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      29: { pistas: ['Primero cuenta cuántos juegan fútbol.', 'El 30 % se saca de los que juegan, no del colegio entero.'] },
      30: {
        antes: [{ elige: 'Rebajan 30 % y luego 20 % sobre lo rebajado. ¿Cuánto rebajaron en total?', opciones: [
          no('50 %', 'Sumar trata los dos porcentajes como si fueran del mismo precio. ¿El 20 % es de 100 o de 70?'),
          si('44 %'),
          no('10 %', 'Restar los porcentajes no sale de ninguna cuenta. Prueba con un precio de 100.'),
        ], bien: 'Mira cómo caen las opciones.' }],
        despues: [{ vamos: 30, otra: 'Truco del examen: si te dan porcentajes seguidos, inventa un precio de 100 y aplica uno tras otro. El número final te dice todo.' }],
      },
      31: { pistas: ['Empieza con un salario de 100.', 'Aplica el 10 % al salario que ya subió, no al de 100.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube todo 25 % y anuncia «25 % de descuento». ¿Qué pagas comparado con el precio original?', opciones: [
      no('Lo mismo', 'El descuento se saca del precio subido, que es más grande. ¿Se quita lo mismo que se sumó?'),
      si('Menos que el original'),
      no('Más que el original', 'Prueba con 100: sube a 125 y luego quita la cuarta parte de 125. ¿Queda por encima de 100?'),
    ], bien: 'Piezas del 10 %, el total desde la parte y factores en cadena: ya no te engaña ningún descuento.' },
    nota: 'Los precios de la lección son redondos para que las cuentas salgan de cabeza. Con precios reales, la idea es la misma con calculadora.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-3.js
// Clase con tutor de icf-ma-proporcion-3 (valor unitario, proporción directa e inversa, trabajo fijo y regla de tres).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-3'] = {
    saludo: 'Hoy vas a resolver regla de tres sin memorizar fórmulas: preguntando cuánto vale uno y si una cantidad sube o baja cuando la otra crece. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una empanada cuesta 2 000 pesos. ¿Cuánto pagas por 3?', [
        no('2 003 pesos', 'Sumar 3 no paga tres empanadas. Cada empanada cobra sus propios 2 000.'),
        si('6 000 pesos'),
        no('5 000 pesos', 'Eso es sumar 3 000 al precio de una. Cuenta: una, dos, tres empanadas de 2 000.'),
      ], 'Al cambiar una cantidad, cambia la otra.'),
      2: q('5 panes cuestan 2 000. Para saber cuánto cuestan 8, ¿qué conviene hallar primero?', [
        no('Cuánto valen 3 panes más', 'Puedes, pero ¿cómo sabrías cuánto valen 3 sin saber cuánto vale cada uno?'),
        si('Cuánto vale un solo pan'),
        no('Cuántos panes hay en 8 000', 'Ese es otro problema. Aquí ya sabes los panes que quieres.'),
      ], 'Ese valor tiene nombre.'),
      3: { antes: [{ solo: 'cero', di: 'Divide 21 000 entre los 6 cuadernos para saber lo que vale uno. Después multiplica por los que quieres.' }] },
      4: q('4 kilos de mango cuestan 14 mil. ¿Cuánto vale un kilo?', [
        no('3 mil', '3 kilos por 4 dan 12, no 14. ¿Qué haces con los 2 que sobran?'),
        si('3.5 mil'),
        no('10 mil', 'Restar 4 no reparte el precio. Divide entre los 4 kilos.'),
      ], 'El unitario puede tener punto.'),
      5: { pistas: ['Divide 10 000 entre 4.', 'Multiplica ese valor por 6.'] },
      6: q('2 kilos cuestan 6 mil. Si llevas el doble de kilos, ¿qué pasa con el precio?', [
        no('Sube 2 mil', 'Subir de 2 a 4 kilos no es sumar un kilo: son dos kilos más. ¿Cuánto vale cada kilo?'),
        si('También se duplica'),
        no('Se queda igual', 'Más mango no sale gratis. Cada kilo cuesta lo mismo.'),
      ], 'Eso es una proporción directa.'),
      8: q('¿Cuántas veces cabe 1.5 en 3?', [
        no('1.5', 'Eso es restar. La pregunta es cuántos trozos de 1.5 caben en 3.'),
        si('2'),
        no('4.5', 'Sumar no cuenta cuántas veces cabe. Prueba poniendo 1.5 más 1.5.'),
      ], 'Y hay un truco para quitar el punto.'),
      9: { pistas: ['Multiplica los dos números por 10.', 'Luego divide como siempre.'] },
      10: {
        antes: [{ elige: '4 copias valen 6 mil. ¿Cuántas copias pagas con 18 mil?', opciones: [
          no('16', 'Sumar 12 a las copias no sigue el precio. ¿Cuántas veces cabe 6 en 18?'),
          no('27', 'Multiplicaste por el precio de una: así sale pesos, no copias. Ve al revés.'),
          si('12'),
        ], bien: 'Mira cómo se llena la tabla.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una tienda que cobra igual cada copia: el doble de plata compra el doble de copias, el triple compra el triple. La tabla solo repite eso.' }],
      },
      11: { pistas: ['Halla lo que vale un jugo.', 'Divide 21 mil entre ese valor.'] },
      12: q('4 obreros tardan 6 días. Si son 8 obreros, ¿cuántos días tardan?', [
        no('12 días', 'Más gente para el mismo trabajo, ¿tarda más o menos?'),
        si('3 días'),
        no('10 días', 'Sumar 4 no tiene sentido aquí. El trabajo total se reparte entre más personas.'),
      ], 'Eso es una proporción inversa.'),
      13: { antes: [{ solo: 'cero', di: 'Calcula el trabajo total: obreros por días. Ese número no cambia aunque cambie la gente.' }] },
      14: {
        antes: [{ elige: '9 bombas llenan una piscina en 4 horas. Con 12 bombas, ¿cuántas horas?', opciones: [
          no('Unas 5.3 horas', 'Eso trata la relación como directa. Con más bombas, ¿la piscina se llena antes o después?'),
          si('3 horas'),
          no('1 hora', 'Restar 3 bombas a las horas mezcla cantidades distintas. Busca el trabajo total.'),
        ], bien: 'El trabajo total no cambia. Mira.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una torta de 36 porciones: si la reparten entre 9 personas, cada una come 4; si llegan 12, cada una come menos. La torta es la misma.' }],
      },
      15: { pistas: ['Multiplica 7 por 8: ese es el trabajo del muro.', 'Reparte ese trabajo entre 4 obreros.'] },
      16: q('2 máquinas en 3 horas hacen 60 piezas. ¿Cuántas piezas hace una máquina en una hora?', [
        no('30', 'Dividiste solo entre las máquinas. También trabajaron 3 horas.'),
        no('20', 'Dividiste solo entre las horas. También eran 2 máquinas.'),
        si('10'),
      ], 'Desde ahí se arma cualquier pregunta.'),
      17: { pistas: ['Con 3 máquinas, ¿cuántas piezas salen en una hora?', 'Divide 120 entre esa cantidad.'] },
      18: {
        antes: [{ elige: '3 sastres cosen 36 camisas en 4 horas. ¿Cuántas camisas cose un sastre en una hora?', opciones: [
          no('12', 'Eso es lo que cosen los 3 sastres en una hora. ¿Y uno solo?'),
          si('3'),
          no('9', 'Eso es lo que cose uno en las 4 horas. ¿Y en una sola hora?'),
        ], bien: 'Con eso se calcula el equipo nuevo.' }],
        despues: [{ vamos: 18, otra: 'Es como una tabla de turnos: cada casilla es un sastre en una hora. Cuenta casillas, mira cuánto sale por casilla y luego busca cuántas casillas necesitas.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Cinco máquinas de 4 piezas por hora: primero mira cuántas piezas salen en una hora entre todas.' }] },
      20: q('Si al doble de velocidad se tarda la mitad del tiempo, ¿qué tipo de proporción es?', [
        no('Directa', 'En la directa, si una se duplica la otra también. ¿El tiempo se duplicó?'),
        si('Inversa'),
        no('No es proporcional', 'Sí lo es: el doble da exactamente la mitad. Eso tiene nombre.'),
      ], 'La prueba del doble decide el tipo.'),
      21: { pistas: ['Duplica la primera cantidad de cada situación.', 'Busca la que, al duplicar, deja la otra en la mitad.'] },
      22: q('A los 10 años alguien mide 1.40 m. ¿Medirá 2.80 m a los 20?', [
        no('Sí: es directa', 'Si fuera así, los adultos medirían cerca de 3 metros. ¿Cuadra con la gente que conoces?'),
        no('No: medirá 0.70 m, es inversa', 'Nadie se encoge al crecer. Inversa tampoco es.'),
        si('No: edad y estatura no son proporcionales'),
      ], 'La prueba del doble sirve para saberlo.'),
      23: { pistas: ['Duplica la primera cantidad de cada pareja.', 'Si la otra queda a la mitad, es inversa.'] },
      24: q('Una impresora de 20 hojas por minuto tarda 15 minutos. ¿Cuánto tarda una de 30 hojas por minuto?', [
        no('22.5 minutos', 'Trataste la relación como directa. Una impresora más rápida, ¿tarda más?'),
        si('10 minutos'),
        no('25 minutos', 'Sumar 10 al tiempo no tiene sentido: imprimir más rápido no alarga el trabajo.'),
      ], 'El producto no cambia.'),
      25: { pistas: ['En 10 minutos deben entrar 180 litros.', '¿Cuántos litros por minuto hacen falta?'] },
      26: q('Un trabajo son 48 días de una persona. Con 6 personas, ¿cuántos días?', [
        no('288 días', 'Multiplicar haría que más gente tardara más. ¿Tiene sentido?'),
        si('8 días'),
        no('42 días', 'Restar no reparte el trabajo. Piensa en repartir 48 entre 6.'),
      ], 'Ese es uno de los cuatro errores.'),
      27: { pistas: ['Pregúntate primero: más litros por minuto, ¿más o menos tiempo?', 'Divide 240 entre los minutos que te piden.'] },
      28: {
        antes: [{ elige: '2 grifos llenan un tanque en 9 horas. ¿Cuántas horas tardan 3 grifos?', opciones: [
          no('13.5 horas', 'Esa es la cuenta de una directa. Con más grifos, ¿el tanque se llena antes?'),
          si('6 horas'),
          no('10 horas', 'Sumar un grifo no suma una hora. El trabajo total se reparte.'),
        ], bien: 'Mira cómo se escribe con x.' }],
        despues: [{ vamos: 28, otra: 'Antes de multiplicar en cruz, pregúntate si la x debe salir mayor o menor. Si tu cuenta da lo contrario, volteaste la fracción equivocada.' }],
      },
      29: { pistas: ['Halla lo que vale un jugo.', 'Multiplica ese valor por 8.'] },
      30: q('4 pintores tardan 6 horas. Sofía dice que 8 pintores tardan 12. ¿Dónde está el error?', [
        no('En la división final', 'De 4x = 48 sí sale 12: la cuenta del final está bien hecha. El problema viene de antes.'),
        si('En decir que es directa'),
        no('En no usar decimales', 'Aquí no hacen falta decimales. Pregúntate si más pintores tardan más.'),
      ], 'Mira cómo se revisa cada paso.'),
      31: { pistas: ['Leo dijo que con más velocidad hay menos tiempo.', 'Mira el paso 3: ¿el tiempo bajó o subió?'] },
    },
    final: { elige: 'Para cerrar: 5 amigos alquilan una finca y cada uno paga 80 mil. Si van 8, ¿cuánto paga cada uno?', opciones: [
      no('128 mil', 'Con más amigos para el mismo alquiler, ¿cada uno paga más o menos?'),
      si('50 mil'),
      no('77 mil', 'Restar 3 mil por cada amigo nuevo no sale del problema. Busca el valor total del alquiler.'),
    ], bien: 'Lo que vale uno, la prueba del doble y el total fijo: ya resuelves cualquier regla de tres.' },
    nota: 'Se supone que todos trabajan al mismo ritmo y que nada se estorba. En la vida real, muchos obreros en un muro pequeño se estorban.',
  };
})();
;
//#archivo js/tutor-icf-ma-proporcion-4.js
// Clase con tutor de icf-ma-proporcion-4 (tasas, velocidad, tiempo con minutos, encuentros, persecuciones, llaves juntas y monedas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-4'] = {
    saludo: 'Hoy vas a entender las tasas: kilómetros por hora, pesos por kilo, litros por minuto. Con ellas sabrás cuándo se encuentran dos buses o cuánto tardan dos llaves juntas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una moto avanza 50 km en una hora y sigue igual. ¿Cuánto lleva en 3 horas?', [
        no('53 km', 'Sumar 3 no cuenta las horas: cada hora agrega sus propios 50 km.'),
        si('150 km'),
        no('Unos 17 km', 'Dividir haría que más tiempo diera menos camino. ¿Tiene sentido?'),
      ], 'Esa rapidez tiene nombre y unidad.'),
      2: q('Una llave echa 60 litros en 5 minutos. ¿Cuántos litros echa por minuto?', [
        no('300', 'Multiplicar daría más litros que los que echó en total. ¿Un minuto echa más que cinco?'),
        si('12'),
        no('55', 'Restar mezcla litros con minutos. Reparte los litros entre los minutos.'),
      ], 'Eso es una tasa.'),
      4: q('¿Cuántas horas son 45 minutos?', [
        no('0.45', 'Una hora no tiene 100 minutos sino 60. ¿Qué parte de 60 son 45?'),
        si('0.75'),
        no('0.5', 'Media hora son 30 minutos. 45 es más que eso.'),
      ], 'Minutos a horas: siempre entre 60.'),
      5: { antes: [{ solo: 'cero', di: 'Piensa en el reloj: 0.25 es un cuarto de vuelta del minutero, 0.5 media vuelta y 0.75 tres cuartos.' }] },
      6: q('500 gramos de café cuestan 10 000 y 250 gramos cuestan 6 000. ¿Cuál sale más barato por gramo?', [
        no('El de 250, porque cuesta menos', 'Cuesta menos plata, pero también trae menos café. Compara lo que vale un gramo de cada uno.'),
        si('El de 500'),
        no('Salen igual', 'Si salieran igual, el paquete grande costaría el doble del pequeño. ¿Es así?'),
      ], 'Se compara lo que vale una unidad.'),
      7: { pistas: ['Halla cuántos pesos vale un dólar.', 'Divide 100 000 entre ese valor.'] },
      8: q('¿Cuánto es 140 ÷ 80?', [
        no('1.6', 'Sobran 60 después de una vez. ¿Qué parte de 80 son esos 60?'),
        si('1.75'),
        no('60', 'El 60 es lo que sobra, no el resultado de la división.'),
      ], 'Lo que sobra se escribe como parte con punto.'),
      9: { pistas: ['Cuenta cuántas veces cabe completo.', 'Lo que sobra, ¿es la mitad, un cuarto o tres cuartos del divisor?'] },
      10: {
        antes: [{ elige: 'Un carro a 60 km/h viaja media hora. ¿Cuántos kilómetros avanza?', opciones: [
          no('18 km', 'Eso es usar 0.30 como media hora. Media hora es la mitad de una hora: ¿cómo se escribe?'),
          si('30 km'),
          no('120 km', 'Eso sería en dos horas. ¿Media hora es más o menos que una hora?'),
        ], bien: 'Distancia es velocidad por tiempo.' }],
        despues: [{ vamos: 10, otra: 'Si caminas por un pasillo de baldosas y pisas 60 cada hora, en media hora pisas la mitad. El tiempo siempre en horas, como pide km/h.' }],
      },
      11: { pistas: ['Tiempo es distancia entre velocidad.', 'El 60 cabe dos veces en 150 y sobra la mitad de 60.'] },
      12: q('Una persona camina 14 km a 4 km/h. ¿Qué operación da el tiempo?', [
        no('14 · 4', 'Eso daría 56, que serían kilómetros, no horas. ¿Se multiplica o se divide?'),
        si('14 ÷ 4'),
        no('4 ÷ 14', 'Dividir al revés da menos de una hora para 14 km a pie. ¿Tiene sentido?'),
      ], 'Con dos datos sale el tercero.'),
      13: { antes: [{ solo: 'cero', di: 'Si falta la distancia, multiplica. Si falta el tiempo o la velocidad, divide la distancia entre el otro.' }] },
      14: {
        antes: [{ elige: 'Vas 180 km a 90 km/h y otros 180 km a 45 km/h. ¿Cuál es tu velocidad media?', opciones: [
          no('67.5 km/h', 'Ese es el punto medio entre 90 y 45. Pero en el tramo lento pasaste mucho más tiempo.'),
          si('60 km/h'),
          no('135 km/h', 'Sumar velocidades da más que el tramo más rápido. ¿Puedes ir en promedio más rápido que tu máximo?'),
        ], bien: 'Toda la distancia entre todo el tiempo.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un día con 2 horas de clase alegre y 4 de clase aburrida: el día se siente más aburrido que alegre, porque pesa lo que dura más.' }],
      },
      15: { pistas: ['Calcula cuántas horas dura cada tramo.', 'Divide la distancia total entre el tiempo total.'] },
      16: q('Dos carros salen uno hacia el otro a 50 y 30 km/h. ¿Cuánto se acercan cada hora?', [
        no('20 km', 'Restar sirve cuando uno persigue al otro. Aquí los dos se mueven para juntarse.'),
        si('80 km'),
        no('50 km', 'Ese es solo el primero. El otro también avanza hacia él.'),
      ], 'De frente o detrás cambia la cuenta.'),
      17: { pistas: ['Uno persigue al otro: ¿cuántos km descuenta cada hora?', 'Divide la ventaja entre esa diferencia.'] },
      18: q('Dos buses salen de las puntas de una vía de 270 km, a 50 y 40 km/h. ¿Cuándo se encuentran?', [
        no('A las 27 horas', 'Restaste las velocidades. Van de frente: cada hora se acercan lo que avanzan los dos.'),
        si('A las 3 horas'),
        no('A las 5.4 horas', 'Solo usaste la velocidad de uno. El otro también está acortando la vía.'),
      ], 'Mira cómo se acortan.'),
      19: { antes: [{ solo: 'cero', di: 'Van de frente: suma las dos velocidades. Eso es lo que se acercan cada hora.' }] },
      20: {
        antes: [{ elige: 'Un camión con 50 km de ventaja va a 50 km/h y un carro lo sigue a 70. ¿En cuánto lo alcanza?', opciones: [
          no('En 1 hora: 70 es más que 50', 'Ir más rápido no basta: primero hay que comerse la ventaja. ¿Cuánto descuenta cada hora?'),
          no('En unos 0.4 horas', 'Sumaste las velocidades, pero van en la misma dirección. ¿Se acercan tanto?'),
          si('En 2.5 horas'),
        ], bien: 'Detrás, las velocidades se restan.' }],
        despues: [{ vamos: 20, otra: 'En una escalera eléctrica que sube, si caminas hacia arriba vas más rápido que alguien quieto: lo que te acercas cada segundo es la diferencia de los dos ritmos.' }],
      },
      21: { pistas: ['Resta las velocidades.', 'Divide la ventaja entre esa resta.'] },
      22: q('En una gráfica distancia-tiempo, ¿qué significa que dos rectas se crucen?', [
        no('Que van a la misma velocidad', 'Con la misma velocidad las rectas serían paralelas. ¿Las paralelas se cruzan?'),
        si('Que están en el mismo kilómetro a la misma hora'),
        no('Que uno se detuvo', 'Detenerse se ve como una recta acostada. Cruzarse es otra cosa.'),
      ], 'Mira cómo se dibuja la persecución.'),
      23: { pistas: ['Halla dónde va el camión a las 2 horas.', 'El carro sale del cero: divide esa distancia entre 2.'] },
      24: q('Un camión a 50 km/h sale 3 horas antes que un carro. ¿Qué ventaja tiene cuando arranca el carro?', [
        no('3 km', 'Tres son horas, no kilómetros. ¿Cuánto avanza el camión en esas horas?'),
        si('150 km'),
        no('53 km', 'Sumar horas y velocidad mezcla unidades. Cada hora el camión avanza 50.'),
      ], 'Salir antes es tener ventaja.'),
      25: { pistas: ['La ventaja ya te la dan: 30 km.', 'Divide esa ventaja entre la diferencia de velocidades.'] },
      26: {
        antes: [{ elige: 'Una llave llena un tanque en 10 horas y otra en 15. Abiertas las dos, ¿cuánto tardan?', opciones: [
          no('25 horas', '¿Con dos llaves abiertas el tanque se llena más despacio? Piensa: ¿ayudan o estorban?'),
          no('12.5 horas', 'Ese es el punto medio. Pero juntas deben ser más rápidas que la más rápida sola.'),
          si('6 horas'),
        ], bien: 'Se suman las partes del tanque, no las horas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos pintando una pared: uno solo tarda 10 horas y el otro 15. Juntos, cada hora la pared avanza lo de los dos, así que terminan antes que cualquiera.' }],
      },
      27: { antes: [{ solo: 'cero', di: 'Parte el tanque en 6 cuadritos. En una hora la primera llena 2 y la segunda 1.' }] },
      28: q('Un tren va a 90 km/h. Para saber cuántos metros avanza por minuto, ¿qué cambias?', [
        no('Solo los kilómetros a metros', 'Así tendrías metros por hora. Te piden por minuto: falta la unidad de abajo.'),
        no('Solo las horas a minutos', 'Así tendrías kilómetros por minuto. Te piden metros: falta la de arriba.'),
        si('Las dos unidades'),
      ], 'Una tasa tiene dos unidades.'),
      29: { pistas: ['30 minutos, ¿qué parte de una hora son?', 'Con el tiempo en horas, divide los 6 km.'] },
      30: q('Un euro vale 4 500 pesos. ¿Cuántos pesos son 300 euros?', [
        no('15 pesos', 'Dividiste: así vas de pesos a euros. Aquí tienes euros y quieres pesos.'),
        si('1 350 000'),
        no('4 800', 'Sumar no convierte monedas. Cada euro vale sus 4 500 pesos.'),
      ], 'Todo a la misma moneda y luego se compara.'),
      31: { pistas: ['De pesos a dólares se divide.', 'Divide 57 000 entre 3 800.'] },
      32: q('Un trote dura 1 hora y 45 minutos. ¿Cuántas horas son?', [
        no('1.45', 'Pegar los minutos tras el punto trata la hora como si tuviera 100 minutos.'),
        si('1.75'),
        no('105', 'Esos son los minutos. La velocidad pide horas.'),
      ], 'Antes de dividir, todo en horas.'),
      33: { pistas: ['15 minutos son un cuarto de hora.', 'Divide 9 km entre las horas con punto.'] },
      34: q('Ida a 40 km/h y vuelta a 120 km/h por el mismo camino. ¿Cuál es el error típico para la velocidad media?', [
        no('Dividir distancia total entre tiempo total', 'Ese es justo el camino correcto. El error es otro atajo más tentador.'),
        si('Promediar 40 y 120'),
        no('Pasar los minutos a horas', 'Eso hay que hacerlo cuando hay minutos. El error que buscas es con las velocidades.'),
      ], 'Ese es uno de cuatro errores.'),
      35: { pistas: ['Calcula el tiempo de cada tramo.', 'Divide los 180 km entre el tiempo total.'] },
      36: q('Un bus sale a las 6:00 y va a 60 km/h. ¿Qué dato falta para saber cuánto tarda?', [
        no('La hora de salida de otro bus', 'Otro bus no cambia este viaje. ¿Qué entra en la cuenta del tiempo?'),
        si('La distancia de A a B'),
        no('Ninguno: basta la velocidad', 'Con solo la velocidad, ¿qué divides entre 60?'),
      ], 'Escribe la cuenta y mira qué número te falta.'),
      37: { pistas: ['Piensa en la cuenta que convierte pesos en dólares.', '¿Qué número va en esa cuenta además de los 500 000?'] },
    },
    final: { elige: 'Para cerrar: dos amigas salen al tiempo de dos pueblos a 12 km uno del otro, caminando una hacia la otra a 4 y 2 km/h. ¿Cuándo se encuentran?', opciones: [
      no('A las 6 horas', 'Restaste las velocidades, pero van de frente. ¿Cuánto se acercan cada hora?'),
      no('A las 3 horas', 'Usaste solo la de 4 km/h. La otra también camina.'),
      si('A las 2 horas'),
    ], bien: 'Tasas, tiempo en horas y velocidades que se suman o se restan: ya resuelves viajes y llaves.' },
    nota: 'Se supone velocidad constante en cada tramo. En la vida real se frena y se acelera: la velocidad media resume todo eso.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-1.js
// Clase con tutor de icf-sc-bases-1 (el tiempo en la historia: fechas, romanos, décadas, siglos, restas y épocas de Colombia).
// Antes de cada explicación va una predicción con cosas de la vida diaria (la edad, el barrio, los cumpleaños).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-1'] = {
    saludo: 'Hoy vas a ubicar cualquier hecho en el tiempo: su siglo, cuánto pasó y en qué época de Colombia cae. Yo pregunto y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('¿Cuál de estas cosas es un **hecho** histórico?', [
        no('El año 1991', 'Un año es solo una marca en el calendario. ¿Qué pasó en ese año?'),
        si('Que se estrenó una Constitución'),
        no('Lo que crees que pasará mañana', 'Un hecho ya ocurrió. ¿Lo de mañana ya pasó?'),
      ], 'Hecho y fecha van juntos. Mira.'),
      2: q('La tienda abrió en 1912 y el colegio en 1968. ¿Cuál es más antiguo?', [
        no('El colegio, porque su número es más grande', 'Un número más grande quiere decir más tarde. ¿Quién llegó primero al pueblo?'),
        si('La tienda'),
        no('Son igual de antiguos', 'Entre los dos hay más de cincuenta años. ¿Abrieron el mismo año?'),
      ], 'El número del año lo delata.'),
      4: q('En números romanos, I vale 1 y V vale 5. ¿Cuánto vale **IV**?', [
        no('6', 'Eso pasaría si la I fuera detrás, como en VI. Fíjate de qué lado está la I.'),
        si('4'),
        no('15', 'No se ponen las cifras una al lado de la otra como en nuestros números. Las letras se suman o se restan.'),
      ], 'Veamos cómo se leen.'),
      6: q('¿Cuántos años tiene una **década**?', [
        no('Cien', 'Cien años es otra medida, más larga. Piensa en «decena».'),
        si('Diez'),
        no('Mil', 'Mil años es un milenio. La década se parece a la palabra «decena».'),
      ], 'Año, década y siglo: tres medidas.'),
      8: {
        antes: [{ elige: '¿En qué año **empieza** el siglo XIII?', opciones: [
          no('1200', 'Ese año cierra el siglo anterior. Recuerda: el primer siglo empezó en el año 1, no en el 0.'),
          si('1201'),
          no('1300', 'Ese es el último año del siglo XIII, no el primero.'),
        ], bien: 'Siglo y década no empiezan igual. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en contar cien monedas empezando en 1: la moneda cien cierra la bolsa y la 101 abre la siguiente. Los siglos se cuentan igual.' }],
      },
      10: {
        antes: [{ elige: 'En el año 250, ¿cuántos siglos completos ya pasaron?', opciones: [
          no('Tres', 'Para tres completos habría que llegar al año 300. ¿Ya llegó?'),
          si('Dos'),
          no('Dos y medio, así que vas en el II', 'Ojo: aquí te preguntan cuántos ya terminaron, no en cuál vas. ¿Cuántos tramos de cien caben enteros hasta el 250?'),
        ], bien: 'De ahí sale el truco de sumar uno.' }],
        despues: [{ vamos: 10, otra: 'Es como los pisos de un edificio de cien escalones cada uno: si ya subiste dos pisos completos, estás caminando en el tercero.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Recuerda la edad: con 15 años cumplidos vas en tu año 16. Con los siglos es igual: la primera cifra son los que ya pasaron.' }] },
      12: q('¿De qué siglo es 1492?', [
        no('Siglo XIV', 'Te quedaste con las dos primeras cifras. Con 14 siglos completos, ¿en cuál vas?'),
        si('Siglo XV'),
        no('Siglo XIX', 'Mira solo las dos primeras cifras del año. El 9 y el 2 no cuentan para el siglo.'),
      ], 'Así funciona el truco.'),
      14: q('Los años 1645 y 1688, ¿caen en el mismo siglo?', [
        no('No, porque son años distintos', 'Un siglo guarda cien años. ¿Caben dos años distintos en él?'),
        si('Sí, los dos son del XVII'),
        no('Sí, los dos son del XVI', 'Tapa las dos últimas cifras: quedan 16. Falta un paso.'),
      ], 'Hagamos el truco con calma.'),
      16: q('La radio llegó en 1940 y la televisión en 1975. ¿Cómo sabes cuántos años pasaron?', [
        no('Sumo 1940 más 1975', 'Sumar dos años da un número enorme. ¿Pasaron casi cuatro mil años?'),
        si('Resto 1975 menos 1940'),
        no('Resto 1940 menos 1975', 'Así sale un número negativo. ¿Cuál año debe ir primero en la resta?'),
      ], 'Mira la llave entre los dos años.'),
      18: q('Un puente es de 1876 y el tren llegó en 1913. Si saltas primero hasta 1900, ¿cuánto llevas?', [
        no('76 años', 'Esas son las dos últimas cifras de 1876. ¿Cuánto falta de 76 para llegar a 100?'),
        si('24 años'),
        no('13 años', 'Ese es el segundo salto, de 1900 a 1913. ¿Y el primero?'),
      ], 'Por saltos no te enredas.'),
      19: { pistas: ['Primero salta hasta el año terminado en 00 más cercano.', 'Luego suma lo que falta desde ese año redondo hasta el final.'] },
      20: q('En una línea de tiempo, ¿dónde va la fundación de Bogotá (1538) frente a la Constitución de 1991?', [
        no('A la derecha, porque es muy importante', 'La importancia no decide el lugar. ¿Qué decide el lado en una línea de tiempo?'),
        si('A la izquierda'),
        no('En el mismo punto', 'Hay más de cuatrocientos años entre las dos. Cada año tiene su lugar.'),
      ], 'Mira la línea.'),
      22: q('La escuela es «de la década de 1820» y la imprenta de 1847. ¿Cuál va primero?', [
        no('La imprenta: tiene año exacto', 'Tener año exacto no la hace más antigua. ¿En qué tramo de años cae la década de 1820?'),
        si('La escuela'),
        no('No se puede saber sin el año exacto', 'La década da un tramo: de 1820 a 1829. ¿Ese tramo está antes o después de 1847?'),
      ], 'Ordenemos varios hechos.'),
      23: { antes: [{ solo: 'cero', di: 'Escribe al lado de cada hecho su número de año. Si es una década, piensa en su primer año. Luego ordena del menor al mayor.' }] },
      24: {
        antes: [{ elige: '¿En qué orden van estas épocas de Colombia?', opciones: [
          no('Colonia, Conquista, Independencia, República', 'Para gobernar una tierra, España primero tuvo que tomarla. ¿Qué va antes?'),
          si('Conquista, Colonia, Independencia, República'),
          no('Independencia, Conquista, Colonia, República', 'Para independizarse de España, antes hubo que depender de ella. ¿Cuándo empezó esa dependencia?'),
        ], bien: 'Veamos cada época.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una casa: alguien la toma a la fuerza, después vive en ella mandando, luego los de adentro pelean para echarlo y al final se administran solos.' }],
      },
      26: q('¿De qué siglo es el año 1700?', [
        no('Siglo XVIII', 'El truco de sumar uno falla aquí. ¿1700 abre un siglo o cierra uno?'),
        si('Siglo XVII'),
        no('Siglo XVI', 'Ese siglo terminó en 1600. Te fuiste uno de más hacia atrás.'),
      ], 'Ojo con los años que terminan en 00.'),
      27: { pistas: ['Un año terminado en 00 cierra su siglo: no le sumes uno.', 'El año siguiente, el terminado en 01, sí abre el siglo nuevo.'] },
      28: q('Alguien dice: «1900 fue el primer año del siglo XX». ¿Qué oración lo desmiente?', [
        no('«En 1900 se abrió una escuela»', 'Habla del mismo año, pero ¿dice algo de cuándo empieza el siglo?'),
        si('«1900 fue el último año del siglo XIX»'),
        no('«El siglo XX fue muy largo»', 'Todos los siglos duran cien años. ¿Esa frase choca con la apuesta?'),
      ], 'Desmentir es mostrar que no pueden ser ciertas las dos.'),
      30: q('Texto: «La biblioteca abrió en 1904 y el teatro en 1932». Frase: «la biblioteca es más antigua que el teatro». ¿Cómo lo sabes?', [
        no('El texto lo dice tal cual', 'Busca esa frase en el texto. ¿Aparece «más antigua»?'),
        si('Se deduce comparando los años'),
        no('No está: habría que inventarlo', 'Sí hay de dónde sacarlo. Compara 1904 con 1932.'),
      ], 'Escrito, deducido o sin dónde salir.'),
      32: q('Pregunta: «Todo esto pasó en el siglo XIX, EXCEPTO…». ¿Qué opción buscas?', [
        no('La que sí es del siglo XIX', 'Excepto quiere decir «menos». ¿Buscas las que cumplen o la que sobra?'),
        si('La única que no es del siglo XIX'),
        no('La más antigua de todas', 'La edad no importa aquí. Importa si cumple o no la condición.'),
      ], 'Mira cómo se cazan las intrusas.'),
      34: q('¿Cuál es el último año de la década de 1870?', [
        no('1880', 'Ese año abre la década siguiente. ¿Con qué cifra termina una década?'),
        si('1879'),
        no('1870', 'Ese es el primero. Cuenta diez años desde ahí.'),
      ], 'Cuatro errores que quitan puntos.'),
      36: q('Un hecho pasó entre 1810 y 1819. ¿En qué siglo fue?', [
        no('Siglo XVIII', 'Te quedaste con 18 sin sumar uno. Es el error más común.'),
        si('Siglo XIX'),
        no('Siglo XX', 'Ese empieza en 1901. Te fuiste un siglo hacia adelante.'),
      ], 'Así lo pregunta el examen.'),
      38: { antes: [{ solo: 'cero', di: 'Cumplir 50 años es ir hacia adelante desde el nacimiento: al año de nacer se le suman los años.' }] },
    },
    final: { elige: 'Para cerrar: un fuerte se construyó en 1600 y otro en 1650. ¿Qué es cierto?', opciones: [
      no('Los dos son del siglo XVII', '1600 termina en 00. ¿Abre un siglo o cierra el anterior?'),
      si('El primero es del XVI, el segundo del XVII y entre ellos pasaron 50 años'),
      no('Los dos son del XVI y pasaron 50 años', 'La resta está bien, pero revisa el siglo de 1650: 16 más uno.'),
    ], bien: 'Siglos, el truco del 00 y la resta: ya ubicas cualquier fecha.' },
    nota: 'Las fechas de las épocas son aproximadas: la Conquista, la Colonia y la Independencia no empezaron ni terminaron en un solo día.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-2.js
// Clase con tutor de icf-sc-bases-2 (leer mapas: título, rosa de los vientos, convenciones, escala; Colombia, vecinos y regiones).
// Antes de cada explicación va una predicción con cosas cotidianas (el salón visto desde el techo, un plano del pueblo, un viaje).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-2'] = {
    saludo: 'Hoy vas a leer un mapa como quien lee una carta: qué muestra, hacia dónde queda cada cosa y qué tan lejos. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una mosca en el techo de tu salón mira hacia abajo. ¿Cómo ve los pupitres?', [
        no('Como sillas de lado, con sus patas', 'Así los ves tú, sentado. Desde el techo, ¿alcanzas a ver las patas?'),
        si('Como cuadritos ordenados'),
        no('Desordenados, cada uno en otro sitio', 'Mirar desde arriba no mueve las cosas. ¿Cambia el orden de los pupitres?'),
      ], 'Esa mirada desde arriba es la base de un mapa.'),
      2: q('En un mapa, ¿qué ayuda te dice dónde queda el **norte**?', [
        no('El título', 'El título dice de qué trata el mapa. Busca la ayuda que tiene forma de estrella con letras.'),
        si('La rosa de los vientos'),
        no('La escala', 'La escala sirve para medir distancias. ¿Mide direcciones?'),
      ], 'Un mapa trae cuatro ayudas. Míralas.'),
      4: q('Quieres saber por qué carretera ir de un pueblo a otro. Te dan un mapa titulado «Ríos de Colombia». ¿Te sirve?', [
        no('Sí, todo mapa trae carreteras', 'Cada mapa escoge qué mostrar. ¿Qué te promete este título?'),
        si('No: ese mapa muestra ríos, no vías'),
        no('Sí, si tiene escala', 'La escala mide, pero no dibuja lo que el mapa no trae. ¿Qué dice el título?'),
      ], 'Por eso el título se lee primero.'),
      6: q('En un mapa con el norte arriba, ¿hacia qué lado queda el **oriente**?', [
        no('A la izquierda', 'Por la izquierda se oculta el Sol en estos mapas. ¿Y por dónde sale?'),
        si('A la derecha'),
        no('Abajo', 'Abajo es el opuesto del norte. El oriente queda de lado.'),
      ], 'Mira la rosa sobre Colombia.'),
      8: q('En el plano de un pueblo, la biblioteca está arriba y a la derecha de la plaza. ¿Dónde queda, mirando desde la plaza?', [
        no('Al noroccidente', 'Arriba es norte, bien. Pero revisa el lado: ¿la derecha es oriente u occidente?'),
        si('Al nororiente'),
        no('Al suroriente', 'La derecha está bien. Pero, ¿arriba es norte o sur?'),
      ], 'Probemos la rosa en el pueblo.'),
      9: { antes: [{ solo: 'cero', di: 'Separa la palabra en dos: «sur» te dice si es arriba o abajo y «occidente» si es derecha o izquierda. Junta las dos.' }], pistas: ['Primero decide: ¿arriba o abajo de la plaza?', 'Luego decide el lado: el occidente es por donde se oculta el Sol.'] },
      10: q('En un mapa ves una estrella junto a una ciudad. ¿Cómo sabes qué significa?', [
        no('Siempre significa algo bonito', 'Adivinar engaña. Cada mapa elige sus dibujitos. ¿Dónde los explica?'),
        si('Leyendo el cuadro de convenciones'),
        no('Por el título del mapa', 'El título dice el tema general, no qué es cada dibujito.'),
      ], 'Las convenciones son el idioma del mapa.'),
      12: {
        antes: [{ elige: 'Escala: 1 cm = 40 km. Entre dos ciudades mides 7 cm. ¿Qué distancia real hay?', opciones: [
          no('47 km', 'Sumar mezcla centímetros con kilómetros. ¿Cuántas veces se repite el 40?'),
          si('280 km'),
          no('Unos 6 km', 'Dividir haría las distancias más chiquitas que el mapa. ¿El país real es más pequeño que el papel?'),
        ], bien: 'Veamos la escala tramo a tramo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en baldosas: si cada baldosa del piso mide 40 cm y caminas 7 baldosas, recorriste siete veces 40. La escala es igual, pero en kilómetros.' }],
      },
      14: q('Te preguntan «¿qué tan lejos queda el puerto?». ¿Qué ayuda del mapa usas?', [
        no('Las convenciones', 'Ellas te dicen qué es cada símbolo, no cuánto mide un camino.'),
        si('La escala'),
        no('La rosa de los vientos', 'La rosa te dice hacia dónde, no a cuánto.'),
      ], 'Cuatro ayudas, en orden.'),
      16: q('¿En cuáles mares tiene costa Colombia?', [
        no('Solo en el Caribe', 'Mira el occidente del país, donde está el Chocó. ¿Llega al mar?'),
        si('En el Caribe y en el Pacífico'),
        no('En el Atlántico y en el Índico', 'El océano Índico queda al otro lado del mundo. Busca los mares que tocan a Colombia.'),
      ], 'Mira a Colombia en Suramérica.'),
      18: {
        antes: [{ elige: '¿Con cuántos países limita Colombia por tierra?', opciones: [
          no('Tres', 'Cuenta otra vez por todos los lados: también hay vecinos en el noroccidente y en el suroriente.'),
          si('Cinco'),
          no('Siete', 'Algunos países de Suramérica quedan lejos y no tocan a Colombia. Cuenta solo los que comparten borde.'),
        ], bien: 'Vamos uno por uno.' }],
        despues: [{ vamos: 18, otra: 'Piensa en tu casa: los vecinos son los que tocan tu pared, no todos los del barrio. Colombia tiene dos mares a los lados y cinco paredes con otros países.' }],
      },
      20: q('La Amazonía y el departamento del Meta. ¿Son la misma clase de división?', [
        no('Sí, las dos son departamentos', 'Una se reconoce por la selva y el clima. ¿Tiene gobernador la selva?'),
        si('No: una es región natural y otro es división para gobernar'),
        no('Sí, las dos son regiones naturales', 'El Meta tiene gobernador y capital, Villavicencio. ¿Eso lo marca la naturaleza?'),
      ], 'Hay dos maneras de partir un país.'),
      22: q('¿Cuántas regiones naturales tiene Colombia?', [
        no('Cinco', 'Te falta una que no está en el continente: está en el mar Caribe.'),
        si('Seis'),
        no('Treinta y dos', 'Ese número es de los departamentos, la otra manera de dividir.'),
      ], 'Recorramos las regiones.'),
      23: { pistas: ['Brasil queda al suroriente de Colombia: mira los departamentos de esa esquina.', 'Busca los que tocan la frontera con Brasil, desde la selva hasta el río Amazonas.'] },
      24: q('Texto: «El pueblo queda junto al río y la gente viaja en lancha». Frase: «el río sirve para transportarse». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca esa frase exacta en el texto. ¿Aparece?'),
        si('Se deduce de unir río y lanchas'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo. Junta los dos datos del texto.'),
      ], 'Escrito, deducido o inventado.'),
      26: q('El texto dice: «En el Llano **casi siempre** hace calor». Frase: «En el Llano siempre hace calor». ¿Dicen lo mismo?', [
        no('Sí, es casi igual', 'Una palabra de diferencia puede cambiarlo todo. ¿«Casi» deja excepciones?'),
        si('No: borró el «casi» y exagera'),
        no('Sí, porque en el Llano hace calor', 'Que sea cierto en la vida no basta. Compara palabra por palabra con el texto.'),
      ], 'Ojo con esas palabritas.'),
      28: q('Leticia está abajo y a la derecha de Bogotá en el mapa. Mirando desde Bogotá, ¿dónde queda?', [
        no('Al suroccidente', 'Abajo es sur, bien. ¿Pero la derecha es occidente?'),
        si('Al suroriente'),
        no('Al sur, sin más', 'También se corrió hacia un lado. Combina las dos direcciones.'),
      ], 'Todo depende de desde dónde miras.'),
      30: q('Escala 1 cm = 50 km. Mides 3 cm. Alguien responde «53 km». ¿Qué error cometió?', [
        no('Ninguno, está bien', 'Haz la prueba: ¿3 tramos de 50 km dan solo 53?'),
        si('Sumó en vez de multiplicar'),
        no('Se equivocó de norte', 'El norte no tiene que ver con medir. Revisa la operación que hizo.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('Escala 1 cm = 20 km. Dos pueblos están a 6 cm en el mapa. ¿Qué distancia real hay?', [
        no('26 km', 'Ese es el error más común: sumar. ¿Cuántas veces se repite el 20?'),
        si('120 km'),
        no('600 km', 'Usaste 100 en vez de 20. Revisa cuánto vale cada centímetro.'),
      ], 'Así lo pregunta el examen.'),
      34: { antes: [{ solo: 'cero', di: 'Con decimales es igual: 2.4 cm son dos centímetros y cuatro décimas. Multiplica por lo que vale cada centímetro.' }] },
    },
    final: { elige: 'Para cerrar: escala 1 cm = 10 km. Un pueblo está 5 cm arriba y a la izquierda de otro. ¿Dónde queda y a qué distancia?', opciones: [
      no('Al nororiente, a 15 km', 'Revisa dos cosas: el lado izquierdo y la operación con la escala.'),
      si('Al noroccidente, a 50 km'),
      no('Al suroccidente, a 50 km', 'La distancia está bien. ¿Arriba es sur?'),
    ], bien: 'Norte, lados y escala: ya lees un mapa completo.' },
    nota: 'La escala da la distancia en línea recta; por carretera suele ser más largo. El norte casi siempre va arriba, pero hay mapas que lo ponen de otra manera: por eso se mira la rosa.',
  };
})();
;
//#archivo js/tutor-icf-sc-bases-3.js
// Clase con tutor de icf-sc-bases-3 (convivir con reglas: normas morales, sociales y jurídicas, autoridad legítima y el Estado).
// Antes de cada explicación va una predicción con escenas del barrio, la casa y el colegio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-3'] = {
    saludo: 'Hoy vas a entender por qué existen las reglas, quién puede hacerlas cumplir y qué es el Estado. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Dos hermanos quieren usar el único computador al mismo tiempo. ¿Qué es eso?', [
        no('Algo raro que no debería pasar', 'Piensa en tu casa o tu salón: ¿nunca chocan dos que quieren lo mismo?'),
        si('Un conflicto normal, que se puede resolver'),
        no('Una pelea que solo se arregla a gritos', 'Gritar es una forma de reaccionar, no la única. ¿Podrían hablar y repartirse el tiempo?'),
      ], 'Así empieza todo. Mira.'),
      2: q('En el barrio todos quieren la cancha a la misma hora y hay peleas. ¿Qué ayuda más?', [
        no('Que gane el que llegue más fuerte', 'Así se repetiría la pelea cada día. ¿Qué evitaría discutirlo siempre?'),
        si('Acordar turnos y escribirlos en un cartel'),
        no('Cerrar la cancha', 'Así nadie pelea, pero nadie juega. ¿Hay una forma de compartirla?'),
      ], 'Para eso sirven las normas.'),
      4: q('Para elegir representante del curso, ¿qué va antes del conteo de votos?', [
        no('La posesión del ganador', 'La posesión es cuando el ganador asume. ¿Se puede saber quién ganó sin contar?'),
        si('La votación'),
        no('Nada: se cuenta primero', 'No se puede contar lo que aún no existe. ¿Qué hay que tener antes en la urna?'),
      ], 'Veamos el orden completo.'),
      6: q('Encuentras una billetera, nadie te ve, y algo por dentro te dice que la devuelvas. ¿Cómo se llama esa voz?', [
        no('Costumbre', 'La costumbre es lo que el grupo suele hacer y espera de ti. Aquí nadie te mira.'),
        si('Conciencia'),
        no('Sanción', 'La sanción es un castigo de afuera. Aquí nadie te castiga: es algo tuyo.'),
      ], 'Tres palabras clave.'),
      8: {
        antes: [{ elige: 'No saludar al llegar a una reunión. ¿Qué te pasa si lo haces?', opciones: [
          no('Te ponen una multa', 'Piensa: ¿alguna autoridad del Estado te cobra por no saludar?'),
          si('Te miran mal'),
          no('Nada en absoluto', 'Algo pasa: la gente lo nota. ¿Cómo reacciona el grupo?'),
        ], bien: 'Cada clase de norma tiene su consecuencia.' }],
        despues: [{ vamos: 8, otra: 'Piensa en tres jueces distintos: uno vive dentro de ti, otro es el grupo que te rodea y otro es el Estado con su multa. Cada norma tiene su juez.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Para clasificar, imagina que alguien rompe la norma: ¿le pesa la conciencia, el grupo lo mira mal o el Estado lo sanciona?' }] },
      10: q('¿Quién hace las **leyes** en Colombia?', [
        no('El presidente', 'El presidente firma decretos y gobierna. Las leyes salen de un grupo elegido con votos.'),
        si('El Congreso'),
        no('El concejo municipal', 'El concejo aprueba acuerdos que valen en su municipio, no leyes para todo el país.'),
      ], 'Las normas jurídicas tienen autor oficial.'),
      12: q('Alguien dice: «Si rompes una norma, lo único que pasa es que te miran mal». ¿Qué oración lo desmiente?', [
        no('«Las normas sirven para convivir»', 'Es cierta, pero no habla de qué pasa al romperlas. ¿Choca con la afirmación?'),
        si('«Por no llevar casco te ponen una multa»'),
        no('«Las señales de tránsito son de colores»', 'Los colores no tienen nada que ver con el castigo. Busca una que hable de consecuencias.'),
      ], 'Desmentir es mostrar el choque.'),
      14: q('El más grande del grupo obliga a todos a darle su turno en la cancha. ¿Es una autoridad?', [
        no('Sí, porque todos le obedecen', 'Obedecer por miedo no es lo mismo que reconocer un cargo. ¿Por qué le obedecen?'),
        si('No: usa la fuerza, no un cargo reconocido'),
        no('Sí, si nadie se queja', 'Callar por miedo no es aceptar. ¿Alguien le dio ese puesto?'),
      ], 'Fuerza y autoridad no son lo mismo.'),
      16: q('¿Qué hace **legítima** a la presidenta de la junta de vecinos?', [
        no('Que grite más fuerte que todos', 'Gritar es imponer. ¿Cómo llegó ella al cargo?'),
        si('Que la eligieron y actúa dentro de las reglas'),
        no('Que lleva muchos años en el barrio', 'La antigüedad no da cargo. ¿Hubo una elección?'),
      ], 'Mira los dos requisitos.'),
      17: { pistas: ['Mira primero cómo llegó cada uno a mandar.', 'Luego revisa si hace lo que sus reglas le permiten o si impone a la fuerza.'] },
      18: {
        antes: [{ elige: 'La capitana del equipo tiene autoridad legítima. ¿Qué razón sostiene esa idea?', opciones: [
          no('Es la más alta', 'Si midiera menos, ¿dejaría de ser capitana? La estatura no dice cómo llegó.'),
          si('La eligió el equipo'),
          no('Tiene buen celular', 'Eso no dice nada del cargo. ¿Qué tiene que ver con mandar en la cancha?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 18, otra: 'Es como una silla: sus patas son cómo llegó al cargo y si respeta las reglas. El cojín bonito, la estatura o la fama, no la sostiene.' }],
      },
      20: q('¿Qué tres cosas tiene un Estado?', [
        no('Un presidente, un himno y una bandera', 'Son símbolos y un cargo. Piensa en algo más grande: la tierra, la gente y quien decide.'),
        si('Territorio, población y poder político'),
        no('Ríos, montañas y mares', 'Eso es solo una parte: el lugar. ¿Y la gente que vive allí?'),
      ], 'Por encima de la junta está el Estado.'),
      22: q('Una familia de pescadores que vive en la costa. ¿A qué elemento del Estado pertenece?', [
        no('Territorio, porque viven en la costa', 'La costa es el lugar. Pero aquí hablamos de las personas, no de la orilla.'),
        si('Población'),
        no('Poder político, porque votan', 'Votar es participar, pero ellos no deciden por todos desde un cargo.'),
      ], 'Veamos cada elemento.'),
      24: {
        antes: [{ elige: 'Hay elecciones y llega un presidente nuevo. ¿Qué cambió?', opciones: [
          no('El Estado', 'El territorio y la población siguen ahí. ¿Desapareció Colombia?'),
          si('El gobierno'),
          no('La Constitución', 'La Constitución no se cambia por elegir a alguien. Sigue poniendo los límites.'),
        ], bien: 'Tres cosas que se confunden.' }],
        despues: [{ vamos: 24, otra: 'Piensa en un bus: el bus es el Estado, el conductor de turno es el gobierno y el manual de tránsito es la Constitución. Cambia el conductor, el bus sigue.' }],
      },
      26: q('Texto: «Quien llega tarde espera una semana para volver a entrar. Julián llegó tarde el lunes». ¿Puede Julián entrar el martes?', [
        no('Sí, porque el texto no lo prohíbe', 'El texto sí trae una regla. Aplícala al caso de Julián.'),
        si('No, se deduce de la regla'),
        no('No se sabe: no está escrito', 'No está escrito con esas palabras, pero sale de juntar la regla con el día.'),
      ], 'Escrito, deducido o inventado.'),
      28: q('Pregunta: «El reglamento incluye todo esto, EXCEPTO…». ¿Qué buscas?', [
        no('La regla más importante', 'Importancia no es la pregunta. ¿Buscas las que están o la que falta?'),
        si('La que no aparece en el texto'),
        no('La que suena más rara', 'Algo puede sonar raro y estar en el texto. Compara con lo escrito.'),
      ], 'Así se caza la intrusa.'),
      30: q('Un rector, nombrado según la ley, cobra una multa que ninguna norma permite. ¿Sigue actuando bien?', [
        no('Sí, porque es la autoridad', 'Ser autoridad no es un permiso para todo. ¿Alguna regla le da esa multa?'),
        si('No: se pasó de lo que sus reglas le permiten'),
        no('Sí, si la multa es pequeña', 'El tamaño no importa. Importa si las reglas lo permiten.'),
      ], 'La legitimidad tiene límites.'),
      31: { antes: [{ solo: 'cero', di: 'Para cada caso pregúntate: ¿hay alguna regla que le permita hacer eso? Si no la hay, se está pasando.' }] },
      32: q('Robar está mal según tu conciencia y también lo prohíbe la ley. ¿Qué clase de norma es «no robar»?', [
        no('Solo moral', 'También hay una sanción del Estado para quien roba. ¿Eso es solo conciencia?'),
        no('Solo jurídica', 'También te pesa por dentro aunque nadie te vea. ¿Solo cuenta la ley?'),
        si('Moral y jurídica a la vez'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('¿Qué hace legítima a una autoridad?', [
        no('Que lleve más tiempo que nadie', 'La antigüedad no da el cargo. ¿Cómo llegó y cómo actúa?'),
        si('Llegar por un camino aceptado y respetar las reglas'),
        no('Que todos le tengan miedo', 'El miedo es imponer. La autoridad legítima no necesita asustar.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'La junta organiza vecinos, pero no puede multar. Busca a quien sí es autoridad del Estado en el barrio.' }] },
    },
    final: { elige: 'Para cerrar: la alcaldesa, elegida por votos, quiere cobrar un impuesto que ninguna norma permite. ¿Qué pasa?', opciones: [
      no('Puede, porque la eligieron', 'Ser elegida es una de las dos condiciones. ¿Y la otra?'),
      si('Se pasa: actúa fuera de sus límites'),
      no('Puede, si lo cobra con la fuerza', 'La fuerza no da autoridad. Al contrario, la quita.'),
    ], bien: 'Reglas, autoridad con límites y Estado: ya tienes la base.' },
    nota: 'Se simplificó: hay más clases de normas jurídicas (ordenanzas, resoluciones) y más autoridades. Aquí está la idea central.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-1.js
// Clase con tutor de icf-sc-ciudadania-1 (derecho, deber y favor; derechos escritos, deberes, límites de un derecho).
// Antes de cada explicación va una predicción con escenas cotidianas (la tienda, el bus, el vecino que presta la sal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-1'] = {
    saludo: 'Hoy vas a separar lo que te deben, lo que te toca y lo que te regalan. Con dos preguntas lo vas a resolver. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Pagas en la tienda y no te dan el vuelto. ¿Puedes exigirlo?', [
        no('No, sería como pedir un regalo', 'Un regalo depende de las ganas de otro. ¿El vuelto es de la tienda o es tuyo?'),
        si('Sí: te lo deben'),
        no('Solo si el tendero es amable', 'La amabilidad no cambia lo que te deben. ¿Podrías reclamarlo aunque esté de mal genio?'),
      ], 'Todo depende de si alguien está obligado.'),
      2: q('Una estudiante va al colegio público. ¿Su cupo depende de que la rectora sea amable?', [
        no('Sí, ella decide a quién recibe', 'Si dependiera de su ánimo, podría negarlo por capricho. ¿Hay algo escrito que la obligue?'),
        si('No: una norma le reconoce ese derecho'),
        no('Sí, si no paga matrícula', 'Que sea gratis no lo vuelve un favor. Lo garantiza una norma.'),
      ], 'Eso es un derecho.'),
      4: q('Un amigo te presta su cuaderno para copiar los apuntes. ¿Qué es?', [
        no('Un derecho tuyo', 'Si fuera tu derecho, podrías exigírselo. ¿Puedes obligarlo a prestarlo?'),
        si('Un favor'),
        no('Un deber de él', 'Si fuera su deber, alguien podría reclamarle por no hacerlo. ¿Le pueden reclamar?'),
      ], 'Tres palabras que se confunden.'),
      6: {
        antes: [{ elige: 'Tú pagas el pasaje del bus. Con las dos preguntas, ¿qué es?', opciones: [
          no('Un favor al conductor', 'Si fuera favor, podrías no pagar y nadie te diría nada. ¿Es así?'),
          si('Un deber tuyo'),
          no('Un derecho tuyo', 'El derecho es algo que otro te debe. Aquí, ¿a quién le toca hacer algo?'),
        ], bien: 'Sigue las dos preguntas del dibujo.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo de dos luces: la primera dice si hay obligación o no; si la hay, la segunda dice si la deuda va hacia ti o sale de ti.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Hazlo en voz baja: «¿Alguien está obligado?». Si sí: «¿me lo deben o me toca a mí?». Con eso basta.' }] },
      8: q('En Colombia, ¿puede un juez condenar a alguien a muerte?', [
        no('Sí, por delitos muy graves', 'La Constitución protege la vida con fuerza. Piensa qué dice sobre la pena de muerte.'),
        si('No: el derecho a la vida lo impide'),
        no('Depende del presidente', 'El presidente no está por encima de la Constitución. ¿Qué derecho escrito protege a todos?'),
      ], 'Algunos derechos están escritos.'),
      10: q('Tener derechos, ¿trae también algo que te toca hacer?', [
        no('No: los derechos solo dan', 'Si nadie cumpliera nada, ¿quién haría que tus derechos funcionen?'),
        si('Sí: trae responsabilidades'),
        no('Solo para los adultos', 'Los deberes también tocan a los jóvenes: cuidar el agua, respetar a los demás.'),
      ], 'Mira los deberes de todos.'),
      12: q('En el hospital público le dicen a un señor que vuelva «cuando haya tiempo» por la historia clínica de su hija. ¿Qué hace?', [
        no('Ruega y espera', 'Rogar es para un favor. ¿Le están haciendo un favor o le deben algo?'),
        si('Lo reclama con una petición respetuosa'),
        no('Grita hasta que lo atiendan', 'Gritar no es una herramienta. La petición debe ser respetuosa y obliga a responder.'),
      ], 'Un derecho se reclama.'),
      14: q('A Leo se le pinchó la rueda y un vecino lo ayudó a arreglarla. ¿Qué va de último?', [
        no('Que se pinche la rueda', 'Eso es lo que arranca todo. ¿Puede ir al final?'),
        si('Las gracias'),
        no('La oferta de ayuda', 'Primero hay que ofrecer y después arreglar. ¿Qué cierra la historia?'),
      ], 'Ordenar es preguntar qué tenía que pasar antes.'),
      16: q('Alguien dice: «Andrés está obligado a prestar su cuaderno». Texto: «Andrés decide si presta o no sus cosas». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si él decide, puede decir que no. ¿Eso es estar obligado?'),
        si('Lo desmiente'),
        no('No dice nada sobre eso', 'Habla justo de prestar. Revisa si deja libertad o no.'),
      ], 'Desmentir una obligación.'),
      18: q('Tienes derecho a estudiar. ¿A quién le toca algo para que se cumpla?', [
        no('A nadie: el derecho se cumple solo', 'Un cupo no aparece solo. ¿Quién tiene que darlo?'),
        si('Al Estado, que debe darte un cupo'),
        no('Solo a tus papás', 'Ellos ayudan, pero hay alguien más obligado a garantizar el colegio. ¿Quién?'),
      ], 'Derechos y deberes van juntos.'),
      20: {
        antes: [{ elige: 'Lucía paga impuestos en un banco. ¿Qué razón sostiene que eso es un deber?', opciones: [
          no('Que paga en un banco', 'Si pagara en otra parte, ¿dejaría de ser deber? Ese dato es del cuento.'),
          si('Que la Constitución lo pone entre los deberes'),
          no('Que le gusta madrugar', 'Sus gustos no cambian sus obligaciones. ¿Qué la obliga?'),
        ], bien: 'Mira las columnas que sostienen el techo.' }],
        despues: [{ vamos: 20, otra: 'Como una carpa: las varas son la norma, la sanción y el gasto de todos. Los adornos de la historia, el banco o madrugar, se pueden quitar y la carpa sigue en pie.' }],
      },
      22: {
        antes: [{ elige: 'Pones música a todo volumen a medianoche porque «tienes derecho». ¿Es cierto?', opciones: [
          no('Sí: la libertad no tiene límite', 'Si tu libertad no tuviera límite, la del vecino tampoco. ¿Qué pasa con su descanso?'),
          si('No: pisas el derecho de los vecinos a descansar'),
          no('Sí, si es tu casa', 'Tu casa es tuya, pero el ruido sale y llega a otros. ¿Afecta a alguien?'),
        ], bien: 'Los derechos tienen límites.' }],
        despues: [{ vamos: 22, otra: 'Piensa en estirar los brazos en el bus: puedes moverlos, pero tu brazo se detiene donde empieza la cara de quien va al lado.' }],
      },
      23: { pistas: ['En cada caso, mira si alguien más sale dañado.', 'Opinar con respeto es distinto de humillar con mentiras.'] },
      24: q('Texto: «En la biblioteca no se come. Pedro comió en la biblioteca». Frase: «Pedro incumplió la regla». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca la palabra «incumplió» en el texto. ¿Aparece?'),
        si('Se deduce de unir la regla y el hecho'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo: junta la regla con lo que hizo Pedro.'),
      ], 'Leer sin inventar.'),
      26: q('Un aviso tiene dos listas: derechos y deberes. Te preguntan cuál NO es derecho. Una opción aparece en el aviso, pero en la lista de deberes. ¿Es la intrusa?', [
        no('No: aparece en el aviso', 'Estar en el texto no basta. ¿En qué grupo la puso el aviso?'),
        si('Sí: está en la otra lista'),
        no('No se puede saber', 'Sí se puede: mira en qué lista quedó cada opción.'),
      ], 'La intrusa de una lista.'),
      27: { antes: [{ solo: 'cero', di: 'Primero ubica la lista que te preguntan. Luego revisa en cuál grupo puso el texto cada opción.' }] },
      28: q('Pides «por favor, si se puede» que la alcaldía responda tu petición. ¿Qué error hay?', [
        no('Ninguno: así se pide', 'Ser amable está bien. Pero, ¿la respuesta es un regalo o algo que te deben?'),
        si('Pides como limosna lo que puedes reclamar'),
        no('Que la petición debe ser grosera', 'Debe ser respetuosa. El problema no es el tono, es creer que te hacen un favor.'),
      ], 'Cuatro errores que quitan puntos.'),
      30: q('Un ciudadano manda una petición y la alcaldía no contesta. ¿Contestar era…?', [
        no('Un favor de la alcaldía', 'Si fuera favor, nadie podría reclamar. ¿La ley la obliga a responder?'),
        si('Un deber de la alcaldía'),
        no('Un derecho de la alcaldía', 'El derecho es de quien pide. A la alcaldía, ¿qué le toca?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: el colegio debe darte el boletín, tú debes cuidar los libros prestados y una compañera te regala un lápiz. ¿Qué es cada uno?', opciones: [
      no('Tres favores', 'Haz la primera pregunta en cada caso: ¿alguien está obligado?'),
      si('Derecho, deber y favor'),
      no('Deber, derecho y favor', 'Revisa el primero: el boletín, ¿te lo deben o te toca a ti?'),
    ], bien: 'Se exige, se cumple o se agradece: ya lo distingues.' },
    nota: 'Se simplificó: hay muchos más derechos y deberes en la Constitución. Aquí están los que más se preguntan.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-2.js
// Clase con tutor de icf-sc-ciudadania-2 (niveles del Estado, autoridades y normas de cada nivel, altas cortes y organización electoral).
// Antes de cada explicación va una predicción con casos del barrio, el departamento y el país.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-2'] = {
    saludo: 'Hoy vas a saber a qué puerta tocar: quién gobierna tu municipio, tu departamento y el país, qué corte decide cada caso y quién te da la cédula.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Ipiales, Nariño y Colombia. ¿Cuál está dentro de cuál?', [
        no('Nariño está dentro de Ipiales', 'Piensa en cajas: ¿cuál es más grande, un departamento o un municipio?'),
        si('Ipiales dentro de Nariño, y Nariño dentro de Colombia'),
        no('Los tres son del mismo tamaño', 'Si fueran iguales, no habría que repetir los nombres. Uno es un país entero.'),
      ], 'Como cajas, una dentro de otra.'),
      2: q('El alcalde dura en su cargo cuatro años y luego hay elecciones. ¿Cómo se llama ese tiempo?', [
        no('Corporación', 'Una corporación es un grupo que decide junto. Aquí hablamos de un tiempo.'),
        si('Periodo'),
        no('Voto popular', 'El voto es cómo se escoge. ¿Cómo se llama lo que dura en el cargo?'),
      ], 'Cuatro palabras con ejemplo.'),
      4: q('¿Cuál es el nivel del Estado más cercano a la gente?', [
        no('La Nación', 'La Nación decide para todo el país, lejos de tu calle. ¿Y quién arregla el parque del barrio?'),
        si('El municipio'),
        no('El departamento', 'El departamento agrupa muchos municipios. Hay un nivel más pequeño.'),
      ], 'Tres niveles, cada uno con sus autoridades.'),
      6: {
        antes: [{ elige: 'El concejo de un municipio aprueba una norma. ¿Cómo se llama?', opciones: [
          no('Ley', 'Las leyes las hace el Congreso para todo el país. El concejo es del municipio.'),
          no('Ordenanza', 'Esa norma es de la asamblea del departamento. El concejo tiene la suya.'),
          si('Acuerdo'),
        ], bien: 'Cada nivel tiene quien gobierna y quien hace normas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una familia, un edificio y un conjunto residencial: cada uno tiene quien manda y su propio reglamento con nombre distinto. Así son Nación, departamento y municipio.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Tres parejas: Congreso y ley, asamblea y ordenanza, concejo y acuerdo. Repítelas antes de responder.' }] },
      8: q('Una alcaldesa vive y trabaja en Tunja, que es capital de Boyacá. ¿De qué nivel es?', [
        no('Departamental, porque Tunja es capital', 'Ser capital no cambia lo que ella manda. ¿Dirige todo Boyacá o solo Tunja?'),
        si('Municipal'),
        no('Nacional, porque es una autoridad', 'Nacional es para todo el país. ¿Hasta dónde llega lo que decide?'),
      ], 'El truco es el territorio.'),
      10: q('Un juez resuelve un pleito entre dos personas. ¿Qué dicta?', [
        no('Una ley', 'Las leyes son para todos y las hace el Congreso. El juez resuelve un caso.'),
        si('Una sentencia'),
        no('Un acuerdo', 'Los acuerdos los aprueba el concejo para un municipio. El juez no hace normas para todos.'),
      ], 'Cada decisión tiene su nombre.'),
      12: q('Dos vecinos pelean porque uno no le pagó al otro una deuda. ¿Qué clase de asunto es?', [
        no('Penal', 'Penal es cuando hay un delito, como un robo. ¿No pagar una deuda es lo mismo?'),
        si('Civil'),
        no('Laboral', 'Laboral es entre quien trabaja y quien lo contrató. Aquí son dos vecinos.'),
      ], 'Las palabras de la justicia.'),
      14: {
        antes: [{ elige: 'Alguien cree que una ley nueva va contra la Constitución. ¿Qué corte decide eso?', opciones: [
          no('La Corte Suprema', 'Ella es la cabeza en delitos, contratos y trabajo. ¿Cuál corte cuida la Constitución?'),
          si('La Corte Constitucional'),
          no('El Consejo de Estado', 'Allí llegan las demandas contra las autoridades. Aquí se trata de la Constitución.'),
        ], bien: 'Tres altas cortes, tres tipos de caso.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un hospital con tres especialistas: uno ve corazones, otro huesos y otro la piel. Antes de buscar médico, miras qué te duele. Antes de la corte, de qué trata el caso.' }],
      },
      16: q('Una autoridad te pone una multa que crees injusta y la demandas. ¿A qué alta corte puede llegar?', [
        no('A la Corte Constitucional', 'Ella revisa leyes frente a la Constitución y tutelas. Aquí demandas una decisión de una autoridad.'),
        no('A la Corte Suprema', 'Ella ve delitos, contratos y trabajo. ¿Y las demandas contra el Estado?'),
        si('Al Consejo de Estado'),
      ], 'Escojamos la corte en cuatro casos.'),
      17: { pistas: ['Busca primero el caso que habla de un delito.', 'Luego separa la ley que choca con la Constitución del reclamo contra una entidad del Estado.'] },
      18: q('Cumpliste 18 años. ¿Quién te expide la cédula?', [
        no('La alcaldía', 'La alcaldía gobierna el municipio. Los documentos los da una entidad electoral.'),
        si('La Registraduría'),
        no('El Consejo Nacional Electoral', 'Suena parecido, pero él vigila a los partidos y las campañas.'),
      ], 'Dos entidades electorales.'),
      20: q('Alguien dice: «la Registraduría solo trabaja el día de las elecciones». ¿Qué oración lo desmiente?', [
        no('«Se vota en los colegios»', 'Habla de dónde se vota, no de lo que hace la entidad el resto del año.'),
        si('«Expide documentos durante todo el año»'),
        no('«Las campañas gastan mucho»', 'Eso es de las campañas y no toca a la Registraduría.'),
      ], 'Desmentir con la palabra «solo».'),
      22: q('Una carretera une varios municipios de un departamento. ¿A quién le toca?', [
        no('Solo al alcalde de uno de ellos', 'Un alcalde manda en su municipio. ¿La vía es de uno solo?'),
        si('Puede ser del departamento'),
        no('Siempre al Congreso', 'El Congreso hace leyes para todo el país, no arregla vías de una región.'),
      ], 'Cada asunto en su nivel.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿a cuántos municipios afecta? Uno solo, municipio. Varios del mismo departamento, el departamento.' }] },
      24: q('Solo ves los comienzos de los párrafos de un manual del colegio. Quieres saber cómo se vota por personero. ¿Dónde buscas?', [
        no('En el que dice «En cuanto a las clases»', 'Ese anuncia algo de enseñar. ¿Hablará de elecciones?'),
        si('En el que habla de escoger al personero'),
        no('En el primero, siempre', 'El primero suele presentar el tema general. Busca el que anuncia tu tema.'),
      ], 'Los comienzos son letreros.'),
      26: q('Texto: «El Consejo Nacional Electoral vigila las cuentas de las campañas. Ana hizo campaña». ¿Se deduce que pueden revisar sus cuentas?', [
        no('No, el texto no lo dice', 'No con esas palabras. Pero si vigila las cuentas de las campañas, ¿Ana queda por fuera?'),
        si('Sí, se sigue de lo escrito'),
        no('Sí, y además seguro ganó', 'Lo primero sí sale del texto. ¿Lo de ganar aparece en algún lado?'),
      ], 'Deducir no es adivinar.'),
      28: q('Pregunta: «Todos estos aprueban normas, EXCEPTO…». La Registraduría aparece en el texto, pero expidiendo documentos. ¿Es la intrusa?', [
        no('No, porque aparece en el texto', 'Que la nombren no basta. ¿Qué dice el texto que hace?'),
        si('Sí: expedir documentos no es aprobar normas'),
        no('No, porque es una entidad del Estado', 'Ser del Estado no la vuelve parte del grupo. Mira su tarea.'),
      ], 'La que no está en el grupo.'),
      30: q('Alguien escribe «el Consejo del municipio aprobó un acuerdo». ¿Qué error hay?', [
        no('Ninguno', 'Lee bien el nombre de la corporación del municipio. ¿Con qué letra se escribe?'),
        si('Es concejo, con c: el del municipio'),
        no('Que debía ser una ley', 'Las leyes son del Congreso. El acuerdo sí es la norma del municipio.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('¿Qué entidad expide la cédula?', [
        no('El Consejo Nacional Electoral', 'Suena electoral, pero vigila partidos. ¿Expide documentos?'),
        si('La Registraduría'),
        no('La asamblea departamental', 'La asamblea aprueba ordenanzas. Los documentos van por otro lado.'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: un municipio del Huila quiere una norma sobre su mercado y alguien demanda una decisión de la gobernación. ¿A quién va cada cosa?', opciones: [
      no('Norma: Congreso. Demanda: Corte Suprema', 'El mercado es de un municipio. ¿Lo decide el Congreso de todo el país?'),
      si('Norma: concejo, con un acuerdo. Demanda: justicia administrativa, hasta el Consejo de Estado'),
      no('Norma: asamblea. Demanda: Corte Constitucional', 'La asamblea es del departamento. Y la demanda es contra una autoridad, no contra una ley.'),
    ], bien: 'Territorio, tema y tarea: ya sabes a qué puerta tocar.' },
    nota: 'Se simplificó: hay más altas cortes y entidades, y las demandas contra el Estado empiezan en juzgados y tribunales antes de llegar al Consejo de Estado.',
  };
})();
;
//#archivo js/tutor-icf-sc-ciudadania-3.js
// Clase con tutor de icf-sc-ciudadania-3 (diversidad: grupos étnicos, lenguas oficiales, tierras colectivas, consulta previa e igualdad).
// Antes de cada explicación va una predicción con casos cotidianos (la natilla de diciembre, un lote, una represa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-3'] = {
    saludo: 'Hoy vas a conocer los pueblos y las lenguas de Colombia y los derechos que protegen esa diversidad. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Hacer natilla y buñuelos en diciembre en tu familia. ¿Qué es eso?', [
        no('Una lengua', 'Una lengua es un idioma. ¿La natilla se habla?'),
        si('Una costumbre'),
        no('Una creencia', 'Una creencia es lo que alguien tiene por cierto. Aquí se trata de algo que se hace.'),
      ], 'Cinco palabras para hablar de lo distinta que es la gente.'),
      2: q('En Colombia viven muchos pueblos distintos dentro de un mismo Estado. ¿Cómo se dice eso?', [
        no('Que es un país dividido', 'Varios pueblos no quiere decir que estén peleados. ¿Qué palabra habla de pueblos?'),
        si('Que es pluriétnico'),
        no('Que es muy poblado', 'La cantidad de gente es otra cosa. Aquí se habla de pueblos distintos.'),
      ], 'Dos palabras grandes.'),
      4: q('Los raizales, ¿de dónde son?', [
        no('De San Basilio de Palenque', 'Allí viven los palenqueros. Los raizales viven rodeados de mar.'),
        si('Del archipiélago de San Andrés'),
        no('De la Sierra Nevada', 'En la Sierra viven pueblos indígenas, como el arhuaco. Piensa en islas.'),
      ], 'Conozcamos los grupos étnicos.'),
      6: {
        antes: [{ elige: '¿Quiénes fundaron pueblos libres como San Basilio de Palenque?', opciones: [
          no('Los españoles', 'Los españoles llegaron a gobernar estas tierras. ¿Necesitaban huir de alguien?'),
          si('Africanos esclavizados que huyeron'),
          no('El pueblo Rrom', 'El pueblo Rrom es el gitano, con su lengua romaní. Aquí se habla de una huida a la libertad.'),
        ], bien: 'Veamos cada grupo con su historia.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una gran casa con muchas familias: cada una tiene su historia, su forma de hablar y su cuarto, pero todas viven bajo el mismo techo con los mismos derechos.' }],
      },
      8: q('«Pluri» y «multi» quieren decir varios o muchos. ¿Qué es **multicolor**?', [
        no('De un solo color muy fuerte', '«Multi» no habla de fuerza. ¿Cuántos colores serían?'),
        si('De muchos colores'),
        no('Que tiene mucha gente', 'Aquí el segundo pedazo es «color». ¿De qué cosa se habla?'),
      ], 'Partamos las palabras grandes.'),
      9: { antes: [{ solo: 'cero', di: 'Separa cada palabra en dos: el comienzo dice cuántos (pluri, multi) y el final dice de qué se habla (lingüe, color, étnico).' }] },
      10: q('¿Dónde es oficial el wayuunaiki, la lengua del pueblo wayuu?', [
        no('En todo el país, como el castellano', 'El castellano sirve en todo el país. Las lenguas étnicas tienen su lugar propio.'),
        si('En el territorio wayuu'),
        no('En ninguna parte: solo el castellano es oficial', 'La Constitución también reconoce otras lenguas. ¿Dónde?'),
      ], 'Muchas lenguas en un mismo país.'),
      12: q('En Providencia hablas con una señora raizal. ¿Qué lengua propia escucharías?', [
        no('Wayuunaiki', 'Esa lengua es del pueblo wayuu, en La Guajira. Providencia es una isla.'),
        si('Creole'),
        no('Lengua palenquera', 'Esa se habla en San Basilio, en Bolívar. Piensa en el archipiélago.'),
      ], 'Cada lengua va con un pueblo y un lugar.'),
      13: { pistas: ['Primero piensa qué pueblo vive en cada lugar.', 'Luego une ese pueblo con su lengua. Sobra una ficha.'] },
      14: q('Un bosque es de todas las familias de una comunidad juntas. ¿Qué clase de propiedad es?', [
        no('Privada', 'Privada es cuando tiene un dueño propio. ¿Cuántos dueños tiene el bosque?'),
        si('Colectiva'),
        no('De nadie', 'Sí tiene dueños: todas las familias a la vez.'),
      ], 'Tierra de uno y de todos.'),
      16: {
        antes: [{ elige: 'Una empresa quiere hacer una mina en un resguardo indígena. ¿Qué tiene que pasar?', opciones: [
          no('Nada: la empresa decide', 'El territorio es de la comunidad. ¿Se puede decidir sin escucharla?'),
          si('Consultar a la comunidad antes'),
          no('Avisarles cuando ya esté abierta', 'Avisar después no es escuchar. ¿Cuándo debe ser la pregunta?'),
        ], bien: 'La diversidad trae derechos concretos.' }],
        despues: [{ vamos: 16, otra: 'Es como cuando alguien quiere hacer una obra en el patio común de un conjunto: antes de empezar, se reúne a los vecinos. Después ya no sirve preguntar.' }],
      },
      18: q('Una comunidad negra tiene un solo documento para las tierras de todas sus familias. ¿Qué es?', [
        no('Un resguardo', 'El resguardo es la tierra común de un pueblo indígena. Aquí se trata de otra comunidad.'),
        si('Un título colectivo'),
        no('Una consulta previa', 'La consulta es preguntar antes de un proyecto. Aquí se habla de un documento de tierra.'),
      ], 'Tres derechos, tres pistas.'),
      20: q('Alguien dice: «a la comunidad se le pregunta cuando la obra ya terminó». ¿Qué oración lo desmiente?', [
        no('«La obra duraría tres años»', 'Habla de cuánto dura, no de cuándo se pregunta.'),
        si('«Se le pregunta antes de decidir»'),
        no('«La comunidad vive junto al río»', 'Dice dónde viven, no el momento de preguntar.'),
      ], 'Desmentir sobre la consulta.'),
      22: q('Un dato menciona el namtrik. ¿De qué grupo habla?', [
        no('De los raizales', 'Los raizales hablan creole en las islas. El namtrik es de una montaña del Cauca.'),
        si('Del pueblo misak, indígena'),
        no('Del pueblo Rrom', 'La lengua del pueblo Rrom es el romaní. Busca otra pista.'),
      ], 'Pistas para saber el grupo.'),
      23: { pistas: ['El creole es lengua del archipiélago.', 'La lengua de un palenque va con su pueblo, y «gitanas» nombra a otro pueblo.'] },
      24: q('Una empresa no contrata a alguien por su acento. ¿Qué está pasando?', [
        no('Nada: la empresa escoge a quien quiera', 'Puede escoger por lo que sabe hacer. ¿El acento dice si trabaja bien?'),
        si('Lo discrimina por su origen'),
        no('Protege el castellano', 'El acento no daña ninguna lengua. ¿Se trata peor a la persona por quién es?'),
      ], 'Igualdad sin discriminación.'),
      26: q('Idea: «nadie vale menos por su religión». ¿Qué razón la sostiene?', [
        no('El templo es de color blanco', 'Si fuera azul, ¿cambiaría la idea? Ese es un adorno.'),
        si('La Constitución prohíbe discriminar por la religión'),
        no('Cantan los domingos', 'El día del canto es parte de la escena. ¿Sostiene la idea?'),
      ], 'Razones que sostienen una idea.'),
      28: {
        antes: [{ elige: 'Texto: «Antes de una mina en territorio étnico se consulta a la comunidad. Habrá una mina en un resguardo». Frase: «hay que consultar». ¿Cómo lo sabemos?', opciones: [
          no('Está escrito tal cual', 'Busca «hay que consultar» en el texto. ¿Lo dice así?'),
          si('Se deduce de unir la regla y el caso'),
          no('No está: hay que inventarlo', 'Sí tiene apoyo: la regla y el caso están ahí.'),
        ], bien: 'Leer sin inventar.' }],
        despues: [{ vamos: 28, otra: 'Es como una receta: si dice «todo pastel lleva huevo» y vas a hacer un pastel, no tiene que decir «este lleva huevo». Lo sacas tú.' }],
      },
      30: q('Pregunta EXCEPTO: tres opciones están nombradas en el texto y una no aparece en ningún renglón. ¿Cuál marcas?', [
        no('La que más te gusta', 'Tu gusto no cuenta aquí. ¿Qué respalda el texto?'),
        si('La que ningún renglón respalda'),
        no('La que está al final del texto', 'Estar al final igual es estar. Busca la que no aparece.'),
      ], 'La intrusa que no está.'),
      32: q('Un comunero quiere vender por su cuenta un pedazo del resguardo. ¿Puede?', [
        no('Sí, si vive allí', 'Vivir allí no lo vuelve dueño único. ¿De quién es esa tierra?'),
        si('No: es tierra de toda la comunidad'),
        no('Sí, si tiene un buen precio', 'El precio no cambia de quién es la tierra.'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('Un proyecto afecta a un grupo étnico en su territorio. ¿Qué debe hacerse?', [
        no('Hacerlo y avisar después', 'Avisar después llega tarde. ¿Qué quiere decir «previa»?'),
        si('Consultar al grupo antes'),
        no('Comprarle la tierra a una familia', 'Esas tierras son colectivas: una familia no las vende sola.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'El tucano es la lengua de un pueblo del Vaupés. Recuerda dónde son oficiales las lenguas de los grupos étnicos.' }] },
    },
    final: { elige: 'Para cerrar: quieren construir un hotel en un resguardo wayuu, en La Guajira, y la escuela de allí enseña en wayuunaiki. ¿Qué es cierto?', opciones: [
      no('El wayuunaiki no vale porque solo el castellano es oficial', 'En su territorio, las lenguas étnicas también son oficiales.'),
      no('Basta avisar a la comunidad cuando el hotel abra', 'Avisar al final no es consultar. ¿Cuándo se escucha?'),
      si('Se consulta antes y el wayuunaiki es oficial en su territorio'),
    ], bien: 'Pueblos, lenguas, tierras comunes y consulta: ya ves la diversidad con sus derechos.' },
    nota: 'Se simplificó: la consulta previa tiene reglas propias y no todos los proyectos la exigen; y los derechos de cada grupo étnico tienen detalles distintos.',
  };
})();
;
//#archivo js/tutor-icf-sc-constitucion-1.js
// Clase con tutor de icf-sc-constitucion-1 (Estado social de derecho, tres ramas del poder y órganos de control).
// Antes de cada explicación va una predicción con casos de la vida diaria (un torneo, la junta del barrio, la alcaldía).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-1'] = {
    saludo: 'Hoy vas a entender cómo se reparte el poder en Colombia y quién vigila a quien manda. Yo pregunto primero y tú decides; luego lo comprobamos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('La alcaldesa decide cerrar una calle y eso cambia la vida de todo el barrio. ¿Qué conviene preguntar siempre ante alguien que decide por muchos?', [
        no('Si es simpática o no', 'El carácter cambia de persona a persona. Piensa en algo que no dependa del gusto: ¿qué pasa si se equivoca?'),
        si('Quién la puede frenar si se pasa'),
        no('Cuánta plata tiene ella', 'La plata que importa aquí no es la suya. Piensa en el poder: ¿hay alguien que mire lo que hace?'),
      ], 'Mira cuatro palabras básicas del poder.'),
      2: q('El concejo tiene sobre la mesa un **proyecto** para construir un parque. ¿Ya se puede empezar la obra?', [
        no('Sí, ya está escrito', 'Escribir una idea no basta. Piensa en una propuesta de paseo: ¿se va si nadie dijo que sí?'),
        si('No, falta que lo aprueben'),
        no('Sí, si la empresa ya quiere', 'Las ganas de la empresa no deciden. ¿Quién tiene que dar el sí oficial antes?'),
      ], 'Vamos por las palabras de la plata pública.'),
      4: q('En un torneo de fútbol hay un reglamento. ¿A quién obliga?', [
        no('Solo a los jugadores', 'Si el árbitro pudiera inventar reglas a su gusto, ¿sería justo el partido?'),
        si('A jugadores y también a árbitros'),
        no('A nadie: es una guía', 'Si fuera solo una guía, cualquiera haría trampa. ¿Para qué se escribiría entonces?'),
      ], 'La Constitución funciona igual para un país.'),
      6: {
        antes: [{ elige: 'Un gobernador quiere hacer una obra aunque un juez le ordenó parar. En un Estado **de derecho**, ¿qué pasa?', opciones: [
          no('Puede seguir: lo eligió el pueblo', 'Ganar las elecciones da un cargo, no un permiso para todo. ¿La ley vale menos que su voto?'),
          si('Debe obedecer: también está bajo la ley'),
          no('Decide el que tenga más apoyo', 'Eso sería la ley del más fuerte. ¿Para qué existirían entonces jueces y reglas?'),
        ], bien: 'Y «social» añade algo más. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un salvavidas en la piscina: «de derecho» es que él también respeta las reglas; «social» es que, si alguien se ahoga, no puede quedarse mirando.' }],
      },
      8: q('Colombia es una **República**. ¿Qué quiere decir eso?', [
        no('Que manda un rey elegido', 'Un rey suele mandar de por vida y heredar el cargo. ¿Cuánto dura un presidente en su puesto?'),
        si('Que no hay rey y los cargos duran un tiempo'),
        no('Que todo se decide en Bogotá', 'Eso tiene que ver con dónde se decide, otra palabra del artículo. República habla de quién gobierna y por cuánto.'),
      ], 'Hay más palabras en el artículo 1. Vamos una por una.'),
      10: q('Si una sola persona hiciera las leyes, gobernara y además juzgara, ¿qué problema habría?', [
        no('Ninguno: todo sería más rápido', 'Rápido no siempre es justo. Si esa persona se equivoca, ¿a quién le reclamas?'),
        si('Nadie podría frenarla'),
        no('Que tendría mucho trabajo', 'El cansancio no es lo grave. Piensa en un árbitro que también juega en un equipo.'),
      ], 'Por eso el poder se divide en tres.'),
      12: q('El **concejo** de tu municipio aprueba normas. ¿Es lo mismo que el Congreso?', [
        no('Sí, es el Congreso local', 'El Congreso hace leyes para todo el país. ¿El concejo manda en todo Colombia o solo en un municipio?'),
        si('No, es otra corporación, del municipio'),
        no('Sí, porque también lo elige la gente', 'Que los elijan por voto no los vuelve iguales. Mira hasta dónde llega lo que cada uno aprueba.'),
      ], 'Pongamos nombres en cada rama.'),
      14: q('«La alcaldía organiza la recolección de basuras.» ¿Qué rama actúa?', [
        no('Legislativa, porque es una norma', 'No está creando una regla nueva. ¿Está escribiendo algo o poniendo a funcionar un servicio?'),
        si('Ejecutiva'),
        no('Judicial, porque hay un problema', 'No hay dos partes peleando ante un juez. Fíjate en el verbo: organizar.'),
      ], 'El verbo te dice la rama. Practiquemos.'),
      16: {
        antes: [{ elige: 'Alguien quiere saber si la plata de un colegio público se gastó bien. ¿Quién sigue ese rastro?', opciones: [
          no('La Procuraduría', 'Ella mira cómo se portan los funcionarios. Aquí la pregunta es por la plata.'),
          si('La Contraloría'),
          no('La Defensoría del Pueblo', 'Ella acompaña a la gente cuando se tocan sus derechos. Aquí se sigue el dinero.'),
        ], bien: 'Mira a los tres que vigilan.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un partido: el árbitro no mete goles, el revisor de tarjetas mira la conducta y el tesorero de la liga cuenta la plata. Vigilan, pero no juegan.' }],
      },
      18: q('Una **gobernación** dirige un departamento. ¿Es un órgano de control?', [
        no('Sí, porque controla el departamento', 'Dirigir no es vigilar a otro. ¿Hace el trabajo del Estado o revisa a quien lo hace?'),
        si('No: hace el trabajo, es de una rama'),
        no('Sí, porque es una autoridad', 'Ser autoridad no basta. Un alcalde también es autoridad y gobierna, no vigila.'),
      ], 'Una sola pregunta separa a los que hacen de los que vigilan.'),
      20: q('Ves solo el comienzo de cada párrafo de un reglamento de biblioteca. Te preguntan qué pasa si pierdes un libro. ¿Qué haces?', [
        no('Lees todo desde el principio', 'Sirve, pero gasta tiempo. ¿Para qué crees que está el comienzo de cada párrafo?'),
        si('Buscas el comienzo que habla de un libro perdido'),
        no('Buscas la palabra «pasa» en los comienzos', 'Copiar una palabra suelta engaña. Une la pregunta con el tema, no con una palabra.'),
      ]),
      22: q('En un mismo caso, el Congreso aprueba un gasto y luego alguien se roba parte. ¿Quién decide castigar ese delito?', [
        no('La Contraloría', 'Ella revisa si el dinero rindió. ¿Puede mandar a alguien a la cárcel?'),
        si('Un juez'),
        no('El Congreso, porque aprobó el gasto', 'El Congreso hace leyes, no resuelve casos de personas. ¿Qué rama decide según la ley?'),
      ], 'En un caso real, cada actor hace solo su parte.'),
      24: q('Una ley nueva. ¿Qué tiene que pasar primero?', [
        no('Que el presidente la firme', 'Firmar es un paso, pero ¿qué firmaría si nadie la ha discutido y aprobado?'),
        si('Que el Congreso la apruebe'),
        no('Que la Corte la revise', 'La Corte puede estudiarla si alguien la demanda. ¿Se puede demandar una ley que no existe?'),
      ], 'Mira el camino completo.'),
      26: {
        antes: [{ elige: 'Un texto dice: «La oficina atiende solo lunes y martes». ¿Se puede deducir que el jueves está cerrada para atender?', opciones: [
          no('No, porque no lo dice', 'No está escrito con esas palabras, cierto. Pero, ¿qué te cierra la palabra «solo»?'),
          si('Sí, sale de «solo lunes y martes»'),
          no('Depende de quién atienda', 'El texto no habla de personas aquí. Fíjate en la palabra que pone un límite a los días.'),
        ], bien: 'Escrito, deducido o inventado: mira la diferencia.' }],
        despues: [{ vamos: 26, otra: 'Como un detective: lo escrito es lo que dijo el testigo, lo deducido es lo que sale al juntar pistas y lo inventado es una sospecha sin prueba.' }],
      },
      27: {
        antes: [{ solo: 'cero', di: 'Antes de responder, lee la regla y pregúntate de cada frase: ¿la repite, la aplica a un caso o cuenta algo que nadie dijo?' }],
        pistas: ['Busca primero la frase que dice lo mismo que el texto con otras palabras.', 'Si una frase habla de algo que el texto nunca menciona, no puede salir de él.'],
      },
      28: q('Tesis: «el mercado ocupa la plaza y abarata la comida». Dato: «desde que hay mercado, la comida subió». ¿Qué hace el dato?', [
        no('La apoya, porque habla de comida', 'Hablar del mismo tema no es apoyar. Si es cierto, ¿crees más o menos en «abarata»?'),
        si('La debilita'),
        no('No pesa', 'Sí toca una parte de la tesis. ¿Cuadra «subió» con «abarata»?'),
      ], 'Pongamos varios datos en la balanza.'),
      30: q('Texto: «La personería recibió la queja y un juez ordenó entregar agua». Opción: «la personería ordenó entregar agua». ¿Es cierta?', [
        no('Sí, usa palabras del texto', 'Usar las palabras no basta. Revisa quién hizo cada acción.'),
        si('No: cambió quién dio la orden'),
        no('Sí, porque el agua se entregó', 'Que algo pasara no dice quién lo ordenó. ¿Qué actor nombra el texto para la orden?'),
      ], 'Ese truco es típico de las preguntas EXCEPTO.'),
      32: q('«La Contraloría abrió una investigación por un contrato.» ¿Eso quiere decir que el alcalde ya está condenado?', [
        no('Sí, si lo investigan es culpable', 'Investigar es averiguar. Piensa en un profesor que revisa un examen: ¿ya decidió la nota?'),
        si('No: investigar no es condenar'),
        no('Sí, y la Contraloría lo meterá preso', 'Ella cuida la plata pública. ¿Quién decide sobre los delitos?'),
      ], 'Mira cuatro errores que quitan puntos.'),
      34: q('Propuesta: el presidente podrá nombrar y retirar jueces cuando quiera. ¿Qué principio se afecta más?', [
        no('El sueldo de los jueces', 'La propuesta no habla de sueldos. ¿Qué cambia de verdad si el jefe del gobierno manda a los jueces?'),
        si('La separación de poderes'),
        no('Nada, si la mayoría lo aprueba', 'Ni la mayoría está por encima de la Constitución. Piensa en el árbitro que obedece a un solo equipo.'),
      ], 'Así lo pregunta el examen.'),
      35: { pistas: ['Imagina que nadie le pide cuentas al alcalde. ¿Qué deja de mirar alguien?', 'Una opción puede decir algo cierto sin responder qué se debilita. Busca la que habla del dinero de todos.'] },
      36: { antes: [{ solo: 'cero', di: 'Recuerda: el alcalde ejecuta y el concejo aprueba. Pregúntate qué pasa con el reparto del poder si uno se salta al otro.' }] },
    },
    final: { elige: 'Para cerrar: un ministro firma un contrato, se sospecha que la plata se perdió y alguien quiere un castigo. ¿Cómo se reparte el caso?', opciones: [
      no('El ministro mismo revisa y castiga', 'Si quien gasta se revisa solo, nadie lo frena. ¿Para qué existen los órganos de control?'),
      si('Contraloría sigue la plata y un juez decide el castigo'),
      no('El Congreso lo juzga y lo condena', 'El Congreso hace leyes. ¿Qué rama resuelve un caso según la ley?'),
    ], bien: 'Ramas que hacen, órganos que vigilan y jueces que deciden: ya ves el mapa del poder.' },
    nota: 'Se simplificó: los órganos de control tienen más tareas y el camino de una ley tiene más pasos (debates en cada cámara, objeciones). Aquí está lo esencial.',
  };
})();
;
//#archivo js/tutor-icf-sc-constitucion-2.js
// Clase con tutor de icf-sc-constitucion-2 (derechos y mecanismos: petición, tutela, acción popular, cumplimiento, habeas corpus).
// Antes de cada explicación va una predicción con casos cotidianos (una EPS, un humedal, un cupo escolar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-2'] = {
    saludo: 'Hoy vas a aprender qué hacer cuando te pasan por encima un derecho: a quién reclamar y con qué herramienta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una tienda no te quiere devolver la plata de un producto dañado. ¿La tienda es una autoridad del Estado?', [
        no('Sí, porque te puede negar algo', 'Poder negarte algo no la vuelve oficina del Estado. ¿Alguien la nombró en un cargo público?'),
        si('No, es un particular'),
        no('Sí, si es grande', 'El tamaño no cambia lo que es. Una empresa enorme sigue sin ser parte del Estado.'),
      ], 'Mira a quién se le reclama.'),
      2: q('Te llegan mensajes anunciando que te van a sacar del colegio, pero aún no ha pasado. ¿Tu derecho está…?', [
        no('Vulnerado: ya te dañaron', 'Todavía estás en el colegio. ¿El daño ya ocurrió o está por ocurrir?'),
        si('Amenazado: está en peligro'),
        no('Bien: no ha pasado nada', 'Que no haya pasado no quiere decir que estés tranquilo. ¿Hay un peligro anunciado?'),
      ], 'Veamos los derechos más básicos.'),
      4: q('El colegio público te da cupo. ¿Es un favor del rector?', [
        no('Sí, si te lo dio él', 'Un favor depende del gusto de quien lo da. ¿Te lo podría negar solo porque le caes mal?'),
        si('No, es un derecho que te deben'),
        no('Sí, porque no pagas', 'No pagar no lo vuelve regalo. Lo pagan los impuestos de todos para garantizarlo.'),
      ], 'Un derecho tiene su herramienta para reclamarlo.'),
      6: q('Una fábrica ensucia el aire de toda una ciudad. ¿De quién es ese derecho?', [
        no('Solo de quien vive al lado', 'El humo no se queda en una casa. Si se arregla, ¿gana una persona o ganan todos?'),
        si('De todos a la vez'),
        no('De la fábrica, que paga impuestos', 'Pagar impuestos no compra el aire. ¿El aire es de alguien en particular?'),
      ], 'Mira la diferencia entre lo de uno y lo de todos.'),
      8: {
        antes: [{ elige: 'Solo quieres que la alcaldía te diga cuándo arreglan tu calle. ¿Qué herramienta usas?', opciones: [
          no('Una tutela', 'La tutela protege derechos fundamentales en peligro. Aquí solo buscas que te contesten.'),
          si('Un derecho de petición'),
          no('Un habeas corpus', 'Ese es para alguien encerrado ilegalmente. ¿Alguien está preso aquí?'),
        ], bien: 'Cada problema tiene su herramienta. Mira las cinco.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una caja de herramientas: no clavas con un destornillador. Primero miras qué está dañado y después escoges.' }],
      },
      10: q('Tres alumnos son golpeados por un profesor. Como son varios, ¿el camino es la acción popular?', [
        no('Sí, porque son varios', 'Contar personas no basta. ¿El golpe a cada uno es un bien que todos comparten?'),
        si('No: cada uno tiene su derecho propio'),
        no('Sí, porque pasó en un colegio', 'El lugar no decide. Pregunta sobre quién cae el daño.'),
      ], 'Una pregunta decide entre tutela y acción popular.'),
      12: q('Mandas un derecho de petición y te responden: «Gracias por escribirnos». ¿Te respondieron de fondo?', [
        no('Sí, porque contestaron', 'Contestar algo no es contestar lo que preguntaste. ¿Ya sabes lo que querías saber?'),
        si('No: no contestaron lo pedido'),
        no('Sí, si fue rápido', 'La rapidez no reemplaza el contenido. ¿Qué te dijeron sobre tu pregunta?'),
      ], 'Mira las piezas de la petición.'),
      13: { pistas: ['Lee cada respuesta y pregúntate: ¿la persona ya sabe lo que quería saber?', 'Una negativa también puede contestar, si explica el porqué.'] },
      14: q('Un amigo está detenido sin orden de nadie y sin razón legal. ¿Qué herramienta lo protege?', [
        no('Un derecho de petición', 'La petición pide información o algo a una entidad. Aquí lo urgente es la libertad.'),
        si('El habeas corpus'),
        no('La acción popular', 'Ella defiende bienes de todos. Aquí el daño cae sobre una persona encerrada.'),
      ], 'Quedan tres herramientas que van ante un juez.'),
      16: {
        antes: [{ elige: 'Ya existe una resolución que ordena poner un semáforo, y la alcaldía la ignora. ¿Qué herramienta encaja?', opciones: [
          no('Tutela, porque es peligroso', 'Puede ser peligroso, pero la pista clave es otra: ¿ya existe una norma que ordena algo?'),
          si('Acción de cumplimiento'),
          no('Derecho de petición', 'Con la petición pides algo. Aquí lo que pides ya está ordenado; solo falta que lo hagan.'),
        ], bien: 'Ahora todo junto.' }],
        despues: [{ vamos: 16, otra: 'Es como pedir algo en un restaurante: preguntar el menú es petición; exigir lo que ya pagaste es cumplimiento; si te sacan a la fuerza, defiendes tu libertad.' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Truco: en cada caso, busca la pista. ¿Hay una norma ignorada? ¿Solo se pide algo? ¿Se ataca un derecho fundamental de alguien?' }] },
      18: q('Un vecino te debe plata y no te paga. ¿Pones una tutela?', [
        no('Sí, la tutela sirve para todo', 'La tutela es rápida, pero tiene condición. ¿Una deuda tiene otro camino ante un juez?'),
        si('No: hay otro camino para cobrar'),
        no('Sí, si es mucha plata', 'El monto no la vuelve derecho fundamental. Piensa si hay otro camino eficaz.'),
      ], 'La tutela no sirve para todo. Mira por qué.'),
      20: q('Presentas una tutela. ¿Cuánto tiempo tiene el juez para decidir, como máximo?', [
        no('Quince días hábiles', 'Ese plazo suena a la petición. La tutela es más rápida.'),
        si('Diez días'),
        no('Treinta y seis horas', 'Ese plazo tan corto es del habeas corpus, por la libertad.'),
      ], 'Sigamos una tutela de principio a fin.'),
      22: q('Alguien dice: «Cualquier documento de la alcaldía se puede pedir». El texto agrega: «Pero la ley guarda algunos en secreto». ¿Qué hace esa frase?', [
        no('Le da la razón', 'Si hay secretos, ¿se pueden pedir todos? Fíjate en la palabra que abre la frase.'),
        si('Lo desmiente'),
        no('No tiene que ver', 'Habla de los mismos documentos. ¿Pone o no un límite a «cualquier»?'),
      ], 'Hay palabras que ponen límites.'),
      24: q('Una señora pidió su cita por petición, pasó el plazo sin respuesta y su salud empeora. ¿Qué puede hacer?', [
        no('Esperar: la petición sigue en curso', 'El plazo ya pasó y su salud está en riesgo. ¿Esperar la protege?'),
        si('Poner una tutela'),
        no('Mandar otra petición igual', 'Repetir lo mismo no cambia nada. ¿Qué herramienta protege un derecho fundamental ya?'),
      ], 'A veces una herramienta lleva a otra.'),
      25: { pistas: ['Separa los dos problemas: el ruido del barrio y el bebé enfermo.', 'Una opción da un camino para lo de todos y otro para lo de una persona.'] },
      26: q('En un habeas corpus, ¿qué va antes de que el juez estudie el caso?', [
        no('Que el juez decida', 'El juez no decide algo que no ha estudiado. ¿Qué necesita tener en la mano primero?'),
        si('Que alguien pida ayuda'),
        no('Que el detenido salga', 'Salir sería el final, si el juez lo ordena. ¿Qué arranca todo?'),
      ], 'Ordenar es preguntar qué tuvo que pasar antes.'),
      28: {
        antes: [{ elige: 'Un juez ordena a una empresa limpiar una quebrada. ¿Cuál dato sostiene esa decisión?', opciones: [
          no('Que la quebrada cruza una finca', 'Si la quebrada pasara por otro lado, ¿cambiaría la orden? Eso es parte del cuento.'),
          si('Que hay pruebas de que el agua está dañada'),
          no('El día en que pusieron la queja', 'Cambia la fecha y la decisión sigue igual. ¿Eso la sostiene?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 28, otra: 'Piensa en una mesa: las patas la sostienen; el mantel la adorna. Quita el mantel y la mesa sigue en pie.' }],
      },
      29: { antes: [{ solo: 'cero', di: 'Prueba de la columna: quita un dato. Si sin él el juez ya no podría ordenar lo mismo, ese dato sostiene el fallo.' }] },
      30: q('«El abogado llamó al alcalde. Este contestó.» ¿Quién contestó?', [
        no('El abogado', 'Él fue nombrado primero, más lejos. ¿A cuál apunta «este», al cercano o al lejano?'),
        si('El alcalde'),
        no('No se puede saber', 'Sí se puede: «este» y «aquel» apuntan según qué tan cerca se nombró a cada uno.'),
      ], 'Veamos cómo apuntan estas palabras.'),
      32: q('¿Para qué sirve el habeas corpus?', [
        no('Para pedir documentos', 'Para pedir papeles hay otra herramienta. Este protege algo muy urgente.'),
        si('Para proteger la libertad'),
        no('Para cobrar una deuda', 'Las deudas tienen su propio camino. Piensa en alguien encerrado sin razón.'),
      ], 'Mira cuatro errores comunes.'),
      34: q('A Pedro le niegan un cupo escolar por ser extranjero. ¿Procede la tutela?', [
        no('No: los extranjeros no tienen derechos aquí', 'Los derechos fundamentales protegen a las personas en Colombia. ¿Pedro es persona?'),
        si('Sí: se afecta un derecho fundamental y no hay otro camino eficaz'),
        no('Sí, porque la tutela sirve para todo', 'La conclusión puede ser buena con una razón falsa. ¿La tutela sirve para cobrar deudas?'),
      ], 'En el Sí/No revisa la conclusión y también la razón.'),
      35: { pistas: ['Pregunta de quién es el humedal: ¿de una persona o de todos?', 'Pedir información no obliga a nadie a frenar una obra.'] },
    },
    final: { elige: 'Para cerrar: un hospital público no entrega la medicina urgente a una niña y no hay otro camino rápido. ¿Qué mecanismo y por qué?', opciones: [
      no('Acción popular, porque es un hospital público', 'Que el hospital sea de todos no decide. ¿Sobre quién cae el daño aquí?'),
      no('Derecho de petición, porque se pide algo', 'La petición obliga a responder, no a proteger ya. Piensa en lo urgente.'),
      si('Tutela: su salud y su vida están en riesgo'),
    ], bien: 'Mira de quién es el derecho, si hay otro camino y escoge la herramienta.' },
    nota: 'Se simplificó: la petición tiene plazos distintos según lo que se pida (documentos, consultas) y la tutela tiene más detalles de procedencia.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-1.js
// Clase con tutor de icf-sc-economia-1 (oferta y demanda, monopolio y cartel, impuestos progresivos y regresivos).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-1'] = {
    saludo: 'Hoy vas a entender de dónde sale un precio, quién manda en un mercado y a quién le pesa un impuesto. Yo pregunto; tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una subasta hay un solo cuadro y diez personas lo quieren. ¿Qué crees que pasa con el precio?', [
        no('Baja, porque hay mucha gente', 'Más gente queriendo lo mismo no abarata nada. ¿Qué hace cada uno para quedarse con el cuadro?'),
        si('Sube'),
        no('Queda igual al precio de salida', 'Si nadie ofreciera más, la subasta no tendría gracia. ¿Qué hacen los que lo quieren?'),
      ], 'Un mercado funciona parecido. Mira.'),
      2: q('Se daña la cosecha de tomate en todo el país y la gente quiere el mismo tomate de siempre. ¿Qué pasa con su precio?', [
        no('Baja', 'Hay menos tomate para el mismo número de compradores. ¿Eso abarata o encarece?'),
        si('Sube'),
        no('No cambia: el precio lo fija el gobierno', 'En un mercado libre nadie fija el precio del tomate. Sale del tira y afloje.'),
      ], 'Mira cómo se cruzan oferta y demanda.'),
      4: { antes: [{ solo: 'cero', di: 'Si sobra fresa en los puestos, los vendedores tienen más de lo que la gente compra a ese precio. ¿Para vender todo, lo suben o lo bajan?' }], pistas: ['Fíjate en la cuenta: ¿sobra o falta a este precio?', 'Mueve el precio hasta que lo que se ofrece y lo que se pide den igual.'] },
      6: {
        antes: [{ elige: 'Una helada daña la papa. ¿Cuál cambia primero: las ganas de comprar papa o cuánta papa hay para vender?', opciones: [
          no('Las ganas de comprar', 'Una helada no le quita el antojo a nadie. ¿Qué daña la helada?'),
          si('Cuánta papa hay para vender'),
          no('Las dos al mismo tiempo', 'La helada cae sobre los cultivos, no sobre los compradores. Solo uno de los lados cambió.'),
        ], bien: 'Esa es la pregunta clave: quién cambió. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una fiesta: si llega menos comida, cambia lo que hay (oferta); si llegan más invitados con hambre, cambia lo que se quiere (demanda). Primero mira qué llegó distinto.' }],
      },
      8: q('En un pueblo hay una sola tienda que vende gas. ¿Qué crees que puede hacer con el precio?', [
        no('Nada: el precio lo pone el mercado', 'Con un solo vendedor, ¿a dónde se va el comprador si no le gusta el precio?'),
        si('Subirlo, porque nadie más le compite'),
        no('Tiene que bajarlo para no perder clientes', 'Bajaría si hubiera otra tienda que le robara clientes. Aquí no la hay.'),
      ], 'Importa cuántos venden y si se ponen de acuerdo.'),
      10: q('Si varias empresas compitieran de verdad, ¿qué haría una para quitarle clientes a las otras?', [
        no('Subir el precio igual que las demás', 'Si todas suben igual, nadie gana clientes. ¿Qué atrae a un comprador?'),
        si('Bajar su precio'),
        no('Dejar de vender un tiempo', 'Sin vender, pierde clientes en vez de ganarlos. Piensa en el precio.'),
      ], 'Por eso un aumento igual y a la vez es una señal. Mira.'),
      11: { pistas: ['Si compitieran, ¿alguna intentaría quedarse con los clientes de las otras?', 'Busca la opción que habla de una señal, no de una prueba segura.'] },
      12: q('Un impuesto cobra el 5 % a quien gana poco y el 20 % a quien gana mucho. ¿Cómo se llama?', [
        no('Regresivo', 'Regresivo le pesa más al que tiene menos. Aquí, ¿a quién se le cobra mayor parte?'),
        si('Progresivo'),
        no('Indirecto', 'Indirecto es el que va en el precio de lo que compras. Este depende de cuánto gana cada uno.'),
      ], 'Pregunta cuándo se paga y a quién le pesa más.'),
      14: {
        antes: [{ elige: 'El IVA es igual para todos en el precio de lo que se compra. ¿A quién crees que se le lleva una parte más grande de lo que gana?', opciones: [
          no('Al que gana más, porque compra más cosas', 'Paga más pesos, sí. Pero ¿qué parte de su ingreso es eso?'),
          si('Al que gana menos'),
          no('A todos igual, porque la tarifa es igual', 'La tarifa es igual por compra, no por ingreso. Quien gasta casi todo lo que gana, ¿qué parte entrega?'),
        ], bien: 'Mira la gráfica y lee primero las unidades.' }],
        despues: [{ vamos: 14, otra: 'Mil pesos de más en el bus le duelen distinto a quien gana poco que a quien gana mucho: el valor es igual, el peso no. Eso mide la gráfica.' }],
      },
      15: { pistas: ['Separa el dato de lo que alguien opina sobre él.', 'La gráfica muestra cuánto se gasta en comida; no dice por qué ni qué se debería hacer.'] },
      16: q('¿Quién crees que decide en Colombia que exista un impuesto nacional nuevo?', [
        no('El presidente, con un decreto', 'El presidente firma al final, pero no puede crear impuestos solo. ¿Quién vota las leyes?'),
        no('El ministro de Hacienda, en televisión', 'El ministro puede proponer, pero anunciar no es aprobar. Falta quien vota.'),
        si('El Congreso, con una ley'),
      ], 'Mira el camino de un impuesto.'),
      18: q('Hay sequía y la cebolla escasea; a la vez llegan muchos turistas que la quieren. ¿Qué pasa con el precio?', [
        no('No se sabe: son dos cambios', 'Mira hacia dónde empuja cada uno. Si los dos empujan al mismo lado, ¿hay duda?'),
        si('Sube con seguridad'),
        no('Baja, porque se compensan', 'Para compensarse tendrían que empujar a lados contrarios. ¿Es así?'),
      ], 'Mira cuándo se sabe y cuándo no.'),
      19: { antes: [{ solo: 'cero', di: 'Más cosecha empuja el precio hacia abajo. Más ganas de comprar lo empujan hacia arriba. Si empujan a lados contrarios, ¿se puede saber sin datos cuál gana?' }] },
      21: q('Sube el precio del arroz y la gente compra menos arroz. ¿Qué crees que cambió?', [
        no('Subió la demanda', 'Si más gente quisiera arroz, se compraría más, no menos. Mira qué pasó con la cantidad.'),
        si('Bajó la oferta'),
        no('Bajó la demanda', 'Si la gente quisiera menos arroz, el precio no tendría por qué subir. Busca el otro lado.'),
      ], 'Ese es uno de los errores que quitan puntos. Mira los demás.'),
      23: q('Un impuesto pone el mismo valor por botella de gaseosa a ricos y pobres. ¿A quién le pesa más?', [
        no('Al rico, porque compra más botellas', 'Puede pagar más pesos, pero piensa qué parte de su ingreso es eso.'),
        no('A la tienda, que lo cobra', 'La tienda lo recoge, pero va en el precio. ¿Quién saca la plata al final?'),
        si('Al que gana menos'),
      ], 'Mira cómo caen las otras opciones.'),
      25: { pistas: ['Si venden por debajo de lo que les cuesta, ¿ganan o pierden en cada libra?', 'Piensa en lo que harán los productores con su queso a ese precio.'] },
    },
    final: { elige: 'Para cerrar: en un pueblo hay dos panaderías que se ponen de acuerdo para subir el pan, y llega una tercera. ¿Qué es lo más probable?', opciones: [
      no('Las tres suben igual para siempre', 'La nueva quiere clientes. Si cobra igual, ¿por qué se iría la gente con ella?'),
      si('La nueva baja el precio y el pacto se debilita'),
      no('Nada cambia: el precio lo fija el alcalde', 'El precio del pan no lo fija el alcalde. Sale de cuántos venden y de la competencia.'),
    ], bien: 'Oferta y demanda, cuántos venden y a quién le pesa cada cobro: ya lees un mercado.' },
    nota: 'Los mercados de la lección son ideales: muchos compradores bien informados. En la vida real hay costos, publicidad y reglas que los cambian.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-2.js
// Clase con tutor de icf-sc-economia-2 (inflación, salario real, tasa de interés, desempleo, informalidad, pobreza y desigualdad).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-2'] = {
    saludo: 'Hoy vas a entender por qué la plata rinde menos, quién cuenta como desempleado y por qué un promedio puede engañar. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Hace un año tu mercado costaba 15 000 pesos y hoy cuesta 18 000 pesos. Tienes el mismo billete de antes. ¿Qué pasa?', [
        no('Alcanza igual: el billete vale lo mismo', 'El billete dice el mismo número, pero el mercado costó más. ¿Te alcanza para todo?'),
        si('Ahora llevas menos cosas'),
        no('Llevas más, porque el billete sube con los precios', 'Los billetes no cambian su número solos. ¿Quién subió: el billete o los precios?'),
      ], 'Eso tiene nombre: inflación.'),
      2: q('Tu sueldo no cambia en un año y los precios suben 8 %. ¿Qué pasa con lo que puedes comprar?', [
        no('Nada: el recibo dice lo mismo', 'El recibo dice los mismos pesos, pero cada cosa cuesta más. ¿Te alcanza para lo mismo?'),
        si('Puedes comprar menos'),
        no('Puedes comprar más', 'Para comprar más, tu sueldo tendría que subir más que los precios. Aquí no subió.'),
      ], 'Pesos en el recibo frente a cosas que compras: mira.'),
      4: { antes: [{ solo: 'cero', di: 'Si los precios subieron 10 %, el salario tiene que subir lo mismo para comprar igual. Mira la cuenta de canastas mientras mueves.' }] },
      6: {
        antes: [{ elige: 'Un producto pasa de 10 000 a 12 000 pesos. ¿Contra qué precio se compara la subida para sacar el porcentaje?', opciones: [
          no('Contra el precio nuevo, 12 000 pesos', 'Si comparas con el nuevo, la subida se ve más pequeña. ¿Desde dónde empezó a subir?'),
          si('Contra el precio de antes, 10 000 pesos'),
          no('Contra la suma de los dos', 'Sumar los dos precios no tiene sentido aquí. La subida se mide desde un punto de partida.'),
        ], bien: 'Esa es la clave. Mira la cuenta.' }],
        despues: [{ vamos: 6, otra: 'Si medías 150 cm y ahora mides 165 cm, creciste 15 cm de los 150 que tenías: un 10 %. Siempre se compara con lo que había al empezar.' }],
      },
      7: { pistas: ['Saca primero cuántos pesos subió.', 'Compara esos pesos con el precio que tenía antes: ¿qué parte son?'] },
      8: {
        antes: [{ elige: 'El Banco de la República sube la tasa de interés. ¿Qué crees que hace la gente con los créditos?', opciones: [
          no('Pide más, porque los bancos ganan más', 'Que el banco gane más no le conviene a quien pide prestado. ¿Le sale más caro o más barato?'),
          si('Aplaza compras a crédito'),
          no('Nada: la tasa no afecta a la gente', 'La tasa es lo que cuesta prestar. Si cambia, cambia la cuota de una moto o una casa.'),
        ], bien: 'Sigue la cadena hasta los precios.' }],
        despues: [{ vamos: 8, otra: 'Es como bajarle el fuego a una olla que hierve: la calma, pero también se cocina más lento todo lo demás, como el empleo.' }],
      },
      10: q('Andrés no trabaja y tampoco está buscando trabajo: estudia. ¿Cuenta como desempleado?', [
        no('Sí: no trabaja', 'No trabajar no basta. ¿Qué tiene que hacer alguien para contar como desempleado?'),
        si('No: no está buscando'),
        no('Sí, pero como informal', 'Informal es quien trabaja sin contrato. Andrés ni trabaja ni busca.'),
      ], 'Mira quién entra en la cuenta.'),
      11: { antes: [{ solo: 'cero', di: 'La tasa de desempleo se saca solo con los que trabajan y los que buscan. Los que no buscan se quedan por fuera de la cuenta.' }], pistas: ['Suma solo los que trabajan y los que buscan.', 'Divide los que buscan entre esa suma.'] },
      12: q('Alguien vende tintos en la calle todos los días, sin contrato. Para la encuesta de empleo, ¿qué es?', [
        no('Desempleado, porque no tiene contrato', 'Tiene un trabajo, aunque sea informal. ¿Busca y no encuentra?'),
        si('Ocupado, en la informalidad'),
        no('No cuenta para nada', 'Sí cuenta: trabaja todos los días. Lo que le falta es protección, no trabajo.'),
      ], 'Informal no es desempleado. Mira por qué igual es un problema.'),
      14: q('Dos pueblos tienen el mismo ingreso promedio. ¿Quiere decir que la gente vive igual en los dos?', [
        no('Sí: el promedio lo dice todo', 'Si una persona gana 91 y nueve ganan 1, el promedio es 10. ¿Viven todos con 10?'),
        si('No: el reparto puede ser muy distinto'),
        no('Sí, si tienen la misma población', 'Igual número de gente no dice cómo se reparte la plata. Mira el reparto.'),
      ], 'Cuánto falta y cómo se reparte son preguntas distintas.'),
      16: q('Un hogar tiene ingreso para comer, pero no tiene agua potable y los niños no van a la escuela. ¿Es pobre?', [
        no('No: si come, no es pobre', 'La comida es una parte. ¿Qué le falta a esa casa y a esos niños?'),
        si('Sí, en otras dimensiones de la vida'),
        no('Solo si gana menos que el promedio', 'Compararse con el promedio no mide el agua ni la escuela. Mira lo que le falta.'),
      ], 'Mira las cinco cosas que se miden.'),
      18: {
        antes: [{ elige: 'Este mes la comida sube mucho más que lo demás. ¿A quién crees que golpea más?', opciones: [
          no('A todos igual: la inflación es una sola cifra', 'La cifra es un promedio. ¿Todos gastan lo mismo en comida?'),
          si('Al hogar que gasta casi todo en comida'),
          no('Al hogar rico, porque compra más cosas', 'Compra más, pero la comida es poquito de su gasto. ¿Para quién es casi todo?'),
        ], bien: 'Mira qué compra cada hogar.' }],
        despues: [{ vamos: 18, otra: 'Si sube la gasolina, le duele más al taxista que a quien casi no sale de casa, aunque la subida sea la misma para los dos.' }],
      },
      20: q('Doña Marta debe una cuota fija de su casa y llega una inflación alta. ¿Qué le pasa a esa deuda?', [
        no('Pesa más, porque todo sube', 'La cuota no cambia, pero los precios y quizá su sueldo sí. ¿Esa cuota pesa más o menos?'),
        si('Pesa un poco menos frente a los precios'),
        no('Desaparece', 'La deuda sigue; tiene que pagarla. Solo cambia cuánto le cuesta en comparación.'),
      ], 'La inflación no le quita a todos igual.'),
      21: { pistas: ['Piensa en alguien cuyo ingreso no se mueve aunque todo suba.', 'Quien puede subir sus propios precios se defiende. ¿Quién no puede?'] },
      22: q('Una vendedora ambulante trabaja todos los días. ¿Cuenta como desempleada?', [
        no('Sí, porque no tiene contrato', 'No tener contrato no es no tener trabajo. ¿Busca trabajo o ya trabaja?'),
        no('Sí, porque gana poco', 'Ganar poco es otro problema. Desempleado es quien busca y no encuentra.'),
        si('No: es informal'),
      ], 'Mira cómo se descartan las demás.'),
      23: { pistas: ['Si alguien deja de buscar, sale de la cuenta del desempleo.', 'Que la tasa no cambie no prueba que haya más empleo.'] },
      24: { pistas: ['Si la tasa baja, ¿los créditos salen más caros o más baratos?', 'Con créditos baratos, la gente compra más. ¿Qué les pasa a los precios?'] },
    },
    final: { elige: 'Para cerrar: el sueldo de Juan sube 4 % y la inflación del año es 7 %. Su papá dice que Juan está mejor. ¿Qué le respondes?', opciones: [
      no('Tiene razón: subió el sueldo', 'Subió en pesos. Pero ¿qué subió más rápido: el sueldo o los precios?'),
      si('Juan puede comprar menos que antes'),
      no('Juan quedó igual', 'Quedaría igual si el sueldo subiera lo mismo que los precios. Aquí no.'),
    ], bien: 'Pesos y compras, quién busca trabajo y cómo se reparte: ya lees la economía de un hogar.' },
    nota: 'Las cifras son ejemplos redondos. La inflación y el desempleo oficiales se miden con encuestas más complejas.',
  };
})();
;
//#archivo js/tutor-icf-sc-economia-3.js
// Clase con tutor de icf-sc-economia-3 (comercio internacional, cadenas globales, aranceles y tratados, globalización).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-3'] = {
    saludo: 'Hoy vas a ver cómo los países compran y venden entre sí, y por qué un problema lejano puede subir el precio del pan aquí. Yo pregunto; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Colombia le vende café a Alemania. Para Colombia, ¿eso qué es?', [
        no('Importar', 'Importar es traer algo de afuera. Aquí el café sale de Colombia hacia otro país.'),
        si('Exportar'),
        no('Un arancel', 'Un arancel es un impuesto a lo que entra. Aquí nadie está cobrando: Colombia está vendiendo.'),
      ], 'Unas palabras para empezar.'),
      2: q('Un celular que compras en Nariño, ¿en cuántos países crees que se hizo?', [
        no('En uno solo: el que dice la caja', 'La caja nombra dónde lo armaron. ¿Y los minerales, la pantalla, los programas?'),
        si('En muchos'),
        no('En Colombia, porque aquí lo compraste', 'Comprarlo aquí no quiere decir que se hizo aquí. Piensa de dónde salen sus partes.'),
      ], 'Sigue al celular por el mundo.'),
      4: {
        antes: [{ elige: 'Si el celular se hace en muchos países, ¿qué crees que pasa si una fábrica de chips para tres meses?', opciones: [
          no('Nada: otro país los hace de inmediato', 'Los chips se hacen en pocos lugares, con máquinas carísimas. ¿Se reemplazan de un día para otro?'),
          si('Se retrasan teléfonos en todo el mundo'),
          no('Solo le afecta al país de la fábrica', 'Esa fábrica le vende a muchas marcas de muchos países. ¿A quién le llegan tarde?'),
        ], bien: 'Mira la cadena parada por parada.' }],
        despues: [{ vamos: 4, otra: 'Es como un plato de bandeja paisa hecho por cinco cocineros: si el del chicharrón no llega, el plato no sale aunque los otros cuatro estén listos.' }],
      },
      5: { pistas: ['Recuerda cuántos lugares del mundo fabrican chips.', 'Piensa a cuántas marcas, en cuántos países, les vende esa fábrica.'] },
      6: q('Hace dos mil años, por la Ruta de la Seda, ¿qué crees que viajaba además de mercancías?', [
        no('Nada más: solo se movía seda', 'Por ahí llegaron el papel y la pólvora a Europa. Y también algo que nadie quería.'),
        si('Ideas, inventos y hasta enfermedades'),
        no('Solo soldados que conquistaban', 'Era sobre todo una red de comercio. Piensa qué más lleva un viajero que va de pueblo en pueblo.'),
      ], 'El comercio lejano no es nuevo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Una mercancía es algo que se compra y se vende. Busca algo que se lleva de un lugar a otro sin que nadie lo pague.' }] },
      8: q('Colombia quita el arancel a unos zapatos importados. ¿Crees que todos ganan?', [
        no('Sí: todos pagan menos', 'El comprador ahorra, sí. ¿Y el taller colombiano que hace zapatos?'),
        si('No: el comprador ahorra y el taller de aquí arriesga'),
        no('No: todos pierden', 'Alguien sí gana: quien compra zapatos más baratos y quien los importa.'),
      ], 'La puerta se abre en los dos sentidos.'),
      10: {
        antes: [{ elige: 'Colombia firma un tratado de libre comercio con otro país. ¿Quién baja los aranceles?', opciones: [
          no('Solo Colombia', 'Si solo Colombia bajara, no sería un acuerdo entre dos. ¿Qué gana Colombia a cambio?'),
          no('Solo el otro país', 'El otro país no regala su mercado. ¿Qué pide a cambio?'),
          si('Los dos países'),
        ], bien: 'Mira quién gana y quién puede perder.' }],
        despues: [{ vamos: 10, otra: 'Es como dos vecinos que acuerdan quitar la reja entre sus patios: los dos pasan más fácil, pero la mascota del otro también entra a tu jardín.' }],
      },
      11: { pistas: ['Piensa en quién vendía leche en polvo aquí antes del tratado.', 'Si ahora llega una más barata de afuera, ¿a quién le compran menos?'] },
      12: q('Un grupo colombiano canta reguetón con palabras de su región. ¿Qué crees que es eso?', [
        no('Algo cien por ciento extranjero', 'Tiene palabras y sonidos de aquí. No es solo de afuera.'),
        no('Algo cien por ciento local', 'El género viajó por el mundo antes de llegar. No es solo de aquí.'),
        si('Una mezcla de lo mundial con lo local'),
      ], 'También viajan costumbres, reglas y problemas.'),
      14: q('¿Qué crees que le trae más plata de afuera a Colombia?', [
        no('Las flores', 'Colombia vende muchas flores, pero no son lo que más plata trae. Busca algo que se saca de la tierra y se acaba.'),
        si('El petróleo y el carbón'),
        no('El banano', 'El banano es importante en Urabá, pero no es lo primero. Piensa en minas y pozos.'),
      ], 'Mira qué vende cada región.'),
      15: { antes: [{ solo: 'cero', di: 'El petróleo sale sobre todo de los Llanos Orientales. Busca el departamento grande de los Llanos que queda junto a Cundinamarca.' }] },
      16: q('Una sequía en otro continente arruina la cosecha de trigo. ¿Puede subir el pan en Colombia?', [
        no('No: el problema fue lejos', 'Colombia compra casi todo su trigo afuera. Si hay menos trigo en el mundo, ¿a qué precio lo compra?'),
        si('Sí, porque baja la oferta de trigo'),
        no('Sí, pero solo si Colombia también tiene sequía', 'No hace falta sequía aquí. Basta con que el trigo que se importa salga más caro.'),
      ], 'Mira cómo viaja el problema.'),
      18: q('Colombia compra más celulares de afuera que antes. ¿Cómo se llama eso?', [
        no('Exportar', 'Exportar es vender afuera. Aquí los celulares entran al país.'),
        si('Importar'),
        no('Arancel', 'El arancel es el impuesto que se puede cobrar. Lo que pasa aquí es comprar afuera.'),
      ], 'Leer al revés cambia toda la respuesta. Mira otros errores.'),
      20: q('Un tratado quita el arancel al maíz importado, que es más barato. ¿Quién tiene más razones para oponerse?', [
        no('Las familias que compran maíz', 'Las familias pagarían menos. ¿Por qué se opondrían?'),
        no('Las empresas que importan maíz', 'Ellas venden más barato y ganan. Estarían a favor.'),
        si('Los que siembran maíz aquí'),
      ], 'Mira la tabla de quién gana y quién pierde.'),
      22: { pistas: ['Piensa quién respira el aire o toma el agua cerca de esas fábricas.', 'Busca el argumento que dice que otros pagan el daño.'] },
    },
    final: { elige: 'Para cerrar: sube mucho el precio mundial del petróleo. ¿Qué lección de hoy te ayuda a prever el efecto en Colombia?', opciones: [
      no('Que el comercio solo afecta a los países ricos', 'Colombia vende petróleo afuera. ¿No le llega nada de ese cambio?'),
      no('Que un cambio lejano nunca se siente aquí', 'Recuerda el trigo y los chips: en una red, lo lejano llega.'),
      si('Que entra más plata, sobre todo a las regiones petroleras'),
    ], bien: 'Lo que entra y sale, quién gana y quién arriesga, y lo lejano que llega: ya lees el comercio.' },
    nota: 'Las cadenas y tratados se cuentan de forma simple. En la realidad intervienen precios, monedas y reglas que aquí no caben.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-1.js
// Clase con tutor de icf-sc-fuentes-1 (qué es una fuente, primaria y secundaria, propósito, contexto y silencios).
// Antes de cada explicación va una predicción con huellas cotidianas (la bisabuela, un aviso, un periódico viejo, un afiche).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-1'] = {
    saludo: 'Hoy vas a leer el pasado como un detective: cada fuente es un testigo, y a los testigos se les pregunta quién son, cuándo hablaron y para qué. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Quieres saber cómo vivía tu bisabuela cuando era joven. ¿Qué podría servirte?', [
        no('Solo un libro de historia', 'Un libro ayuda, pero no es lo único. ¿Qué dejó ella misma de su tiempo en los cajones de la casa?'),
        si('Cartas, fotos, recibos y objetos de su época'),
        no('Nada: si no está en internet, no existe', 'Mucho del pasado nunca se subió a internet. ¿Qué guarda un baúl viejo?'),
      ], 'Y cada huella tiene un autor. Mira.'),
      2: q('Sobre 1948 tienes un diario escrito ese año y un libro escrito hoy. ¿Cuál es fuente primaria?', [
        no('El libro, porque es más completo', 'Completo no es lo mismo que cercano. ¿Cuál se escribió mientras pasaban las cosas?'),
        si('El diario de 1948'),
        no('Los dos, porque hablan de 1948', 'Hablar de una época no basta. Fíjate en cuándo se hizo cada uno.'),
      ], 'Y ojo: cercana no quiere decir verdadera.'),
      4: {
        antes: [{ elige: 'Un aviso de 1930 dice: «Compre tierra: aquí no llueve de más». ¿Le crees sin más?', opciones: [
          no('Sí: es de la época', 'Ser de la época no le quita el interés. ¿Qué quería lograr quien pagó el aviso?'),
          si('No: quería vender, hay que compararlo con otras fuentes'),
          no('No: todo aviso viejo es mentira', '«Todo» dice de más. ¿Cómo sabrías si este aviso en particular exagera?'),
        ], bien: 'Mira qué dicen otras dos fuentes del mismo año.' }],
        despues: [{ vamos: 4, otra: 'Es como el anuncio de un apartamento «con vista al mar»: lo escribió quien quiere venderlo. Le crees más cuando un vecino, sin nada que ganar, te dice lo mismo.' }],
      },
      6: q('Un periódico de 1954 dice: «La política no es para damas». ¿Qué conviene hacer al leerlo?', [
        no('Botarlo: es machista', 'Botarlo te deja sin saber cómo pensaba esa época. ¿Qué te dice la frase sobre 1954?'),
        no('Creerle: era la verdad de ese tiempo', 'Era lo que decía ese periódico. ¿Hablaban también las mujeres en él?'),
        si('Ubicarlo en su época y buscar la voz de quienes faltan'),
      ], 'Mira el dato que le da contexto.'),
      8: {
        antes: [{ elige: 'Un afiche del gobierno muestra campos felices y graneros llenos. ¿Para qué pregunta sirve mejor?', opciones: [
          no('Para saber si había pobres', 'Un afiche hecho para convencer esconde lo que no le conviene. ¿Para qué otra pregunta sí es una prueba directa?'),
          si('Para saber qué quería mostrar el gobierno'),
          no('Para nada: tiene interés', 'Hasta lo que exagera dice algo. ¿De quién habla mejor ese afiche?'),
        ], bien: 'La utilidad cambia con la pregunta. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en la foto de perfil de alguien: no prueba cómo es su vida, pero sí muestra cómo quiere que lo vean. Lo mismo pasa con un afiche oficial.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate quién escribió el diario y qué le convenía que se creyera. Con eso sabes de quién habla mejor.' }] },
      10: q('Una investigadora quiere saber cómo vivían las mujeres de un pueblo minero hacia 1900, y solo tiene la nómina de la mina. ¿Le sirve?', [
        no('Sí: es de la época', 'Ser de la época no basta. ¿A quiénes les pagaba la mina en ese tiempo?'),
        no('Sí: es un documento oficial', 'Que sea oficial no la vuelve útil para todo. ¿Aparecen ellas en esa lista?'),
        si('Poco: en esa nómina las mujeres no aparecen'),
      ], 'Fíjate en las trampas de las otras opciones.'),
      11: { pistas: ['Necesitas algo de ese tiempo que haya anotado lo que entraba al puerto.', 'Descarta lo que se escribió después o lo que no habla de mercancías.'] },
    },
    final: { elige: 'Para cerrar: encuentras el diario de un hacendado de 1880 que dice que su hacienda era la mejor del valle. ¿Qué haces?', opciones: [
      no('Le crees: es fuente primaria', 'Primaria quiere decir cercana, no verdadera. ¿Qué le convenía decir a él?'),
      si('Miras quién lo escribió y para qué, y lo comparas con otras voces'),
      no('Lo botas: tenía interés', 'Una fuente interesada todavía dice mucho de quien la hizo. ¿Para qué te sirve?'),
    ], bien: 'Cuándo, quién, para qué y de quién calla: así se interroga a un testigo del pasado.' },
    nota: 'Los documentos de los ejemplos son inventados. Las mujeres votaron por primera vez en Colombia en 1957.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-2.js
// Clase con tutor de icf-sc-fuentes-2 (qué prueba una fuente, sus límites, comparar, apoyar o debilitar una tesis).
// Antes de cada explicación va una predicción con datos cotidianos (encuestas, quejas, multas, una ciclorruta).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-2'] = {
    saludo: 'Hoy vas a medir cuánto prueba un dato: ni más ni menos de lo que midió. Es lo que hace un buen juez. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un titular dice «Toda la ciudad quiere ciclorrutas», y la encuesta se hizo en un solo barrio. ¿Qué prueba esa encuesta?', [
        no('Lo mismo que dice el titular', 'El titular habla de toda la ciudad. ¿A cuántos barrios les preguntaron?'),
        si('Solo lo que piensa la gente de ese barrio'),
        no('Nada: las encuestas no sirven', 'La encuesta sí dice algo. La pregunta es hasta dónde llega lo que dice.'),
      ], 'Mira dónde se pasa el titular.'),
      2: q('En la alcaldía hay 40 quejas por ruido. ¿Qué queda probado?', [
        no('Que el barrio es muy ruidoso', 'Se contaron quejas, no decibeles. ¿Qué aparato mide de verdad el ruido?'),
        si('Que 40 veces alguien se quejó'),
        no('Que solo a 40 personas les molesta', 'Quizá otros no se quejan porque es difícil o no sirve. ¿Qué se contó exactamente?'),
      ], 'Cada fuente cuenta una cosa distinta. Mira.'),
      4: q('Una encuesta por internet pregunta si la gente usa internet. Sale 100 % que sí. ¿Qué piensas?', [
        no('Que toda la ciudad tiene internet', 'Mira cómo se hizo la encuesta: ¿quién pudo responderla?'),
        si('Que quien no tiene internet no pudo responder'),
        no('Que la encuesta está mal sumada', 'La suma puede ser exacta. El problema está en a quién llegó.'),
      ], 'El dato es exacto; la conclusión, no. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'El límite de una muestra es a quién no le llega. Piensa quién pasa por ese lugar y quién no pasa nunca.' }] },
      6: {
        antes: [{ elige: 'Una fuente dice que bajaron las multas de tránsito; otra, que subieron los choques. ¿Qué conclusión es prudente?', opciones: [
          no('La gente maneja mejor', 'Esa solo mira la primera fuente. ¿Qué dice la segunda?'),
          si('Bajaron las multas y subieron los choques; falta saber por qué'),
          no('Una de las dos fuentes miente', 'No tienen que mentir para no cuadrar. ¿Pueden bajar las multas por otra razón?'),
        ], bien: 'Mira cómo se comparan.' }],
        despues: [{ vamos: 6, otra: 'Es como un amigo que dice «estudié mucho» y una nota que dice 2.0. No eliges a uno: dices lo que muestran los dos y buscas qué pasó en medio.' }],
      },
      8: {
        antes: [{ elige: 'Tesis: «la ciclorruta bajó los accidentes de la avenida». Ese mismo año pusieron cámaras de velocidad allí. ¿Qué hace ese dato con la tesis?', opciones: [
          no('La apoya: hubo menos accidentes', 'El dato no habla de la ciclorruta. Si las cámaras también frenan a los carros, ¿a quién le das el crédito?'),
          si('La debilita: ofrece otra explicación'),
          no('No pesa: habla de otra cosa', 'Las cámaras sí tienen que ver con chocar o no chocar. ¿Podrían ellas haber bajado los accidentes?'),
        ], bien: 'Mira los demás datos uno por uno.' }],
        despues: [{ vamos: 8, otra: 'Es como sanarte de una gripa: tomaste jarabe, pero también descansaste tres días. ¿Fue el jarabe? Otra causa posible siempre le quita fuerza a la explicación.' }],
      },
      9: { pistas: ['Busca algo que haya cambiado al mismo tiempo que el comedor.', 'Si los niños llegan más fácil al colegio, ¿eso también subiría la asistencia?'] },
      10: q('Las denuncias por robo bajaron 30 % y la alcaldía concluye que hay menos robos. ¿Qué haría falta para sostenerlo?', [
        no('Que el alcalde lo repita en televisión', 'Repetir algo no lo vuelve cierto. ¿Qué otra cosa pudo bajar las denuncias?'),
        no('Nada: 30 % es una cifra grande', 'El tamaño del número no separa las explicaciones. ¿Denunciar y ser robado son lo mismo?'),
        si('Saber si la gente dejó de denunciar'),
      ], 'Mira por qué las otras opciones son trampa.'),
    },
    final: { elige: 'Para cerrar: un gimnasio dice: «El 90 % de nuestros clientes bajó de peso». Solo preguntó a quienes siguen inscritos. ¿Qué falla?', opciones: [
      no('Nada: 90 % es mucho', 'El tamaño no importa si la muestra está torcida. ¿A quién no le preguntaron?'),
      no('Que los números de un gimnasio nunca se creen', '«Nunca» dice de más. El dato puede ser exacto; el problema está en otra parte.'),
      si('Deja por fuera a quienes se fueron, quizá porque no bajaron'),
    ], bien: 'Qué midió, a quién dejó por fuera y qué otra causa cabe: así se pesa una prueba.' },
    nota: 'Los datos de los ejemplos son inventados para practicar. Un estudio serio usa grupos de comparación y muestras al azar.',
  };
})();
;
//#archivo js/tutor-icf-sc-fuentes-3.js
// Clase con tutor de icf-sc-fuentes-3 (caricatura, símbolos, ironía, razones y recursos en un discurso).
// Antes de cada explicación va una predicción con dibujos y frases cotidianas (un puente, una fila, un concejal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-3'] = {
    saludo: 'Hoy vas a leer dibujos que opinan y discursos que quieren convencerte. Aprenderás a ver qué exageran y qué queda cuando quitas los adornos. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un dibujo, un político es enorme y la gente a su lado es diminuta. ¿Qué crees que quiere decir el autor?', [
        no('Que el político es muy alto', 'Una caricatura no mide estaturas. Si el tamaño es un símbolo, ¿de qué podría ser?'),
        si('Que el político tiene mucho poder y está lejos de la gente'),
        no('Nada: es solo un dibujo gracioso', 'La caricatura hace reír, sí, pero siempre toma partido. ¿Qué te quiere hacer pensar?'),
      ], 'Mira cómo se lee.'),
      2: q('Dibujo: un puente gigante cortado por la mitad, un alcalde sonriente corta la cinta y la gente cruza en canoa. ¿Qué opina el autor?', [
        no('Que el puente quedó muy bonito', 'Mira qué hace la gente para cruzar. ¿Les sirve el puente?'),
        no('Que la gente prefiere la canoa', 'La canoa no es gusto: es lo único que tienen. ¿Por qué no usan el puente?'),
        si('Que se inauguran obras sin terminar'),
      ], 'Fíjate en los tres símbolos.'),
      4: {
        antes: [{ elige: 'Dibujo: una fila que da la vuelta a la manzana. El letrero de la oficina dice «Trámite exprés». ¿Qué se entiende?', opciones: [
          no('Que el trámite es rapidísimo', 'Eso dice el letrero. ¿Qué muestra el dibujo de la fila?'),
          si('Que el trámite es lentísimo'),
          no('Que hay mucha gente feliz', 'Nadie celebra una fila de una cuadra. ¿Qué choca con qué?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como cuando llueve a cántaros y tu amigo dice «¡qué día tan lindo para ir a la playa!». Nadie le cree: lo dice para que entiendas lo contrario.' }],
      },
      6: q('Un candidato dice: «Ellos odian esta ciudad». ¿Eso es una razón para votar por él?', [
        no('Sí: si odian la ciudad, hay que sacarlos', 'Pregúntate qué dato trae la frase. ¿Se puede revisar si alguien «odia» una ciudad?'),
        si('No: ataca a personas y no da ningún dato'),
        no('Sí, si lo dice con mucha fuerza', 'La fuerza de la voz no prueba nada. ¿Qué propone él y con qué lo sostiene?'),
      ], 'Mira cómo se separan razones de recursos.'),
      7: { antes: [{ solo: 'cero', di: 'Hazle tres preguntas a cada frase: ¿habla mal de una persona?, ¿deja solo dos salidas?, ¿trae un dato que se pueda revisar?' }] },
      8: {
        antes: [{ elige: 'Un discurso mezcla una cita de un científico famoso, un dato revisable y un ataque a un rival. ¿Qué sostiene la propuesta?', opciones: [
          no('La cita del famoso', 'Un nombre importante adorna, pero no prueba. ¿Qué pasaría si el famoso se equivocó?'),
          si('El dato que se puede revisar'),
          no('El ataque al rival', 'Hablar mal del otro no dice nada de la propuesta. ¿Qué le da apoyo de verdad?'),
        ], bien: 'Mira cómo queda el esqueleto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un vendedor que te dice «este celular lo usa un futbolista» y «la otra marca es de gente boba». Ninguna de las dos frases te dice cuánto dura la batería.' }],
      },
      9: { pistas: ['Una razón revisable se puede contar o comprobar.', 'Descarta las frases que se apoyan solo en quién lo dijo.'] },
      11: q('Dibujo: un río lleno de basura con un cartel que dice «Río limpio, gracias a nosotros». ¿Qué critica?', [
        no('Que todos los ríos del país están sucios', 'El dibujo muestra un río, no todos. Busca el choque dentro de la escena.'),
        no('Que hay basura en el río', 'Eso es lo literal. ¿Qué dice el cartel y qué se ve debajo?'),
        si('La propaganda que presume de lo que no cumple'),
      ], 'Mira cómo caen las otras opciones.'),
    },
    final: { elige: 'Para cerrar: un cartel muestra a un estudiante dormido sobre un libro y dice: «Jornada única: más energía para aprender». ¿Qué hace el cartel?', opciones: [
      no('Elogia la jornada única', 'Mira la imagen: ¿el estudiante tiene energía?'),
      si('Usa la ironía para criticarla'),
      no('Informa el horario del colegio', 'No da horas ni datos. ¿Qué choca entre la frase y el dibujo?'),
    ], bien: 'Qué exagera, con qué choca la frase y qué queda sin adornos: así se lee una opinión.' },
    nota: 'Las caricaturas y discursos de los ejemplos son inventados. En la vida real, para entender una caricatura también hay que saber de qué noticia habla.',
  };
})();
;
//#archivo js/tutor-icf-sc-geografia-1.js
// Clase con tutor de icf-sc-geografia-1 (regiones de Colombia, clima y altura, escala de mapas y densidad de población).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-1'] = {
    saludo: 'Hoy recorremos el territorio colombiano: sus regiones, por qué hace frío en la montaña y cómo se lee un mapa. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Colombia está cerca del ecuador. ¿Qué crees que cambia más el clima de un lugar a otro aquí?', [
        no('Las estaciones: invierno y verano', 'Cerca del ecuador no hay estaciones fuertes como en Europa. ¿Qué sí cambia entre Cartagena y Bogotá?'),
        si('La altura'),
        no('La distancia al mar', 'Medellín y Bogotá están lejos del mar y tienen climas distintos. ¿Qué tienen diferente?'),
      ], 'Y una región es una zona con rasgos en común. Mira.'),
      1: q('Colombia tiene seis regiones naturales. ¿Cuál crees que es la más grande, pero con menos gente?', [
        no('La Andina', 'En la Andina vive la mayor parte de la gente del país. Busca una región de selva.'),
        no('La Caribe', 'La Caribe tiene ciudades grandes como Barranquilla y Cartagena. Busca una con muy pocas ciudades.'),
        si('La Amazonía'),
      ], 'Míralas encenderse una por una.'),
      2: { antes: [{ solo: 'cero', di: 'Busca el departamento del occidente que toca el Pacífico y que, por el norte, llega hasta el golfo de Urabá, en el Caribe.' }] },
      4: q('Si subes mil metros por una montaña colombiana, ¿cuánto crees que baja la temperatura?', [
        no('Nada: el clima es igual en todo el país', 'Piensa en Cartagena y Bogotá el mismo día. ¿Sientes lo mismo?'),
        si('Unos seis grados'),
        no('Unos treinta grados', 'Con eso, a 2 000 metros todo estaría congelado. Bogotá está más alto y no lo está.'),
      ], 'Con eso se calcula el clima de cualquier pueblo.'),
      5: { antes: [{ solo: 'cero', di: 'Tres mil metros son tres veces mil. Si cada mil quita unos seis grados, ¿cuántos grados quitan los tres?' }] },
      6: q('Un mapa de lluvias y un mapa de carreteras del mismo país, ¿muestran lo mismo?', [
        no('Sí: todo mapa muestra todo', 'Si un mapa lo mostrara todo, no se podría leer. ¿Qué tiene que hacer quien lo dibuja?'),
        si('No: cada mapa escoge qué mostrar'),
        no('Sí, pero con colores distintos', 'No es solo el color: uno tiene ríos y nubes, el otro vías. Cada uno deja cosas por fuera.'),
      ], 'Y además escoge a qué escala. Mira.'),
      7: { pistas: ['Pasa primero los 50 000 cm de cada centímetro a metros.', 'Si un centímetro son 500 metros, ¿cuántos metros son cuatro?'] },
      8: q('Hoy en Colombia, ¿dónde crees que vive la mayoría de la gente?', [
        no('En el campo, en veredas', 'Eso era así hace mucho. Muchas familias se movieron a las ciudades en el siglo XX.'),
        si('En las ciudades'),
        no('Repartida igual entre campo y ciudad', 'No hay empate: de cada cuatro personas, la mayoría está en un solo lado.'),
      ], 'La población se concentra, se mueve y envejece.'),
      9: {
        antes: [{ elige: 'Un departamento enorme de la Amazonía y uno pequeño del Caribe. ¿Cuál crees que tiene más personas por kilómetro cuadrado?', opciones: [
          no('El enorme, porque cabe más gente', 'Que quepa más no quiere decir que haya más. ¿Qué tan llena está la Amazonía de ciudades?'),
          si('El pequeño del Caribe'),
          no('Los dos igual', 'Densidad es gente entre área. Si el área es muy distinta y la gente también, ¿saldría igual?'),
        ], bien: 'Míralo en el mapa de densidad.' }],
        despues: [{ vamos: 9, otra: 'Densidad es qué tan apretados están: diez personas en un ascensor están más apretadas que cien en un estadio, aunque sean menos.' }],
      },
      10: { pistas: ['Divide la gente de cada lugar entre sus kilómetros cuadrados.', 'Compara los dos resultados: ¿cuál da más personas por km²?'] },
      11: {
        antes: [{ elige: 'En un mapa a escala 1 : 100 000, ¿cuánto vale en la realidad cada centímetro del mapa?', opciones: [
          no('100 metros', 'Son 100 000 centímetros. ¿Cuántos centímetros tiene un metro?'),
          si('Un kilómetro'),
          no('100 kilómetros', 'Te pasaste: 100 000 cm son 1 000 metros. ¿Cuántos kilómetros son mil metros?'),
        ], bien: 'Con eso, mira cómo se saca el área y la densidad.' }],
        despues: [{ vamos: 11, otra: 'Es como una receta en miniatura: primero pasas cada medida a tamaño real, y solo después cocinas. Si cocinas con las medidas del mapa, todo sale mal.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Ve en orden: convierte cada lado a kilómetros, multiplica para el área y al final divide la gente entre esa área.' }], pistas: ['A escala 1 : 50 000, cada centímetro es medio kilómetro.', 'Con los lados en kilómetros, el área sale pequeña. Divide 900 entre ella.'] },
      13: q('A un municipio llegan muchas familias jóvenes desde el campo. ¿Qué crees que va a necesitar más?', [
        no('Más hogares para ancianos', 'Llegan jóvenes, no viejos. ¿Qué traen las familias jóvenes?'),
        si('Más colegios y vivienda'),
        no('Nada: la población no cambia', 'Llegó más gente al mismo espacio. Algo tiene que cambiar.'),
      ], 'Mira cómo se descartan las otras.'),
      15: { pistas: ['En una pirámide de población, abajo van los más jóvenes.', 'Si la base es ancha, hay muchos de esas edades. ¿Qué necesitan?'] },
    },
    final: { elige: 'Para cerrar: un pueblo andino a 2 000 m crece rápido porque llegan familias del campo. ¿Qué dos datos de esta lección lo describen?', opciones: [
      no('Clima caliente y densidad que baja', 'A 2 000 m hace más fresco que en la costa, y con más gente en el mismo espacio la densidad no baja.'),
      si('Clima más fresco que en la costa y densidad que sube'),
      no('Clima igual al de la costa y densidad igual', 'La altura sí cambia el clima, y llegó gente nueva. Ninguno de los dos queda igual.'),
    ], bien: 'Regiones, altura, escala y población: ya lees el territorio.' },
    nota: 'La regla de unos seis grados por cada mil metros es aproximada. El clima también depende de vientos, lluvias y vegetación.',
  };
})();
;
//#archivo js/tutor-icf-sc-geografia-2.js
// Clase con tutor de icf-sc-geografia-2 (recursos naturales, sostenibilidad, quién gana y quién paga en un territorio).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-2'] = {
    saludo: 'Hoy vas a entender cómo usar la naturaleza sin acabarla y por qué una decisión en la montaña le llega a la ciudad. Yo pregunto; tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un bosque y un pozo de petróleo. Si los usas durante muchos años, ¿cuál crees que puede volver a crecer?', [
        no('El petróleo, si se espera un poco', 'El petróleo tardó millones de años en formarse. ¿Tu vida alcanza para esperarlo?'),
        si('El bosque, si no se tala demasiado rápido'),
        no('Ninguno de los dos', 'Los árboles sí vuelven a crecer con el tiempo. La pregunta es a qué ritmo se cortan.'),
      ], 'A eso se le llama renovable y no renovable.'),
      1: { pistas: ['Pregúntate cuál tardó millones de años en formarse bajo tierra.', 'Si lo sacas y lo quemas, ¿vuelve a crecer en tu vida?'] },
      2: q('Los peces de un río se reproducen cada año. Si se pescan más de los que nacen, ¿qué crees que pasa?', [
        no('Nada: los peces son renovables', 'Renovable quiere decir que se repone, pero a su ritmo. ¿Qué pasa si sacas más rápido?'),
        si('Se acaban igual'),
        no('Nacen más para compensar', 'Los peces no saben que los están pescando. Nacen a su ritmo, no al tuyo.'),
      ], 'Renovable no es infinito. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Piensa en una cuenta de ahorros: entra un poco cada mes y sacas más. ¿Qué le pasa al saldo con el tiempo?' }] },
      4: q('Una mina da mucho empleo, pero envenena el río del pueblo. ¿Es sostenible?', [
        no('Sí, porque da empleo', 'El empleo es una sola pata. ¿Qué pasa con la gente que toma agua de ese río?'),
        no('Sí, si gana mucha plata', 'Ganar plata no arregla el río envenenado. ¿Cuántas cosas debe cuidar lo sostenible?'),
        si('No: le falla la pata del ambiente'),
      ], 'Lo sostenible se para en tres patas.'),
      5: { pistas: ['Revisa en cada proyecto si da ingreso, si incluye a la gente y si cuida el lugar.', 'Descarta los que fallan en alguna de las tres.'] },
      6: q('Se construye una carretera nueva. ¿Crees que todos ganan con ella?', [
        no('Sí: las carreteras siempre benefician a todos', 'Piensa en quien vivía justo donde pasa la vía. ¿Ganó o perdió?'),
        si('No: unos ganan y otros pierden'),
        no('No: nadie gana con una carretera', 'Alguien gana tiempo, ventas o un servicio. Pero no todos ganan lo mismo.'),
      ], 'Pregunta quién gana, quién pierde y quién decide.'),
      8: {
        antes: [{ elige: 'Arriba en la montaña alguien tala el bosque para poner ganado. ¿Dónde crees que se siente el costo?', opciones: [
          no('Solo en la finca de quien taló', 'El agua que cae allí no se queda en la finca. ¿Hacia dónde corre?'),
          si('Río abajo, en otros pueblos'),
          no('En ninguna parte: talar no tiene costo', 'Sin bosque, el agua baja de golpe o se acaba. Alguien lo nota.'),
        ], bien: 'Mira cómo el costo viaja con el agua.' }],
        despues: [{ vamos: 8, otra: 'Es como el vecino del piso de arriba que deja la llave abierta: él se ahorra el trabajo de cerrarla, pero el agua le cae al de abajo.' }],
      },
      9: {
        antes: [{ elige: 'El agua de los grifos de Bogotá, ¿de dónde crees que sale en su mayor parte?', opciones: [
          no('De pozos debajo de la ciudad', 'La mayor parte viene de lejos, por túneles y tubos. Piensa en una montaña con mucha agua.'),
          si('De un páramo lejos de la ciudad'),
          no('Del mar, después de quitarle la sal', 'Bogotá está a más de 2 500 metros y lejos del mar. Sería carísimo subirla.'),
        ], bien: 'Mira el caso real.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una huerta que te da comida y que cuida un vecino: si quieres seguir comiendo de ella, tiene sentido ayudarle con el abono.' }],
      },
      10: { pistas: ['Recuerda el caso de Bogotá: ¿dónde nace el agua y quién la usa?', 'Busca la razón que conecta el páramo con lo que sale por los grifos del pueblo.'] },
      11: q('Van a sembrar palma en unos humedales para dar empleo. ¿Qué pregunta ayuda más a saber si es sostenible?', [
        no('¿Cuánta plata dará el primer año?', 'Eso mira una sola pata y por poco tiempo. ¿Qué pasa con el humedal y la gente?'),
        no('¿Al alcalde le gusta el proyecto?', 'Que a alguien le guste no mide nada del lugar. Busca una pregunta con datos.'),
        si('¿Qué pasa con la gente, la economía y el humedal a la vez?'),
      ], 'Mira cómo se descartan las demás.'),
      13: { pistas: ['Busca primero cuál es la mayor fuente de gases en ese país.', 'Una buena medida ataca esa fuente sin dejar sin sustento a la gente.'] },
    },
    final: { elige: 'Para cerrar: un pueblo de río abajo paga para que una vereda de arriba cuide su bosque. ¿Qué idea de la lección explica ese acuerdo?', opciones: [
      no('Que el bosque es no renovable', 'Un bosque sí se repone si se cuida. El acuerdo responde a otra cosa.'),
      si('Que quien usa el recurso y quien lo cuida viven en lugares distintos'),
      no('Que solo importa la pata económica', 'El acuerdo cuida el agua y a la gente de arriba. No es solo plata.'),
    ], bien: 'Usar con medida, tres patas y mirar la cuenca entera.' },
    nota: 'Los ejemplos se simplificaron. Un páramo, una represa o un cultivo tienen más efectos de los que caben aquí.',
  };
})();
;
//#archivo js/tutor-icf-sc-historia-1.js
// Clase con tutor de icf-sc-historia-1 (orden colonial, resistencias, comuneros, independencia, cambios y permanencias).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-1'] = {
    saludo: 'Hoy vas a entender cómo era la vida en la Colonia, quiénes dijeron no y cómo empezó Colombia a separarse de España. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Colombia celebra el 20 de julio de 1810. ¿Quedó libre de España ese mismo día?', [
        no('Sí: ese día terminó todo', 'Una fiesta nacional no siempre marca el final. ¿Hubo batallas contra el rey después de 1810?'),
        si('No: empezó un camino que se aseguró años después'),
        no('No: Colombia nunca se independizó', 'Hoy Colombia no depende de España. ¿En qué batalla crees que se aseguró eso?'),
      ], 'Mira tres palabras clave.'),
      2: q('En la Colonia, ¿qué decidía casi siempre si podías tener un cargo alto?', [
        no('Tu esfuerzo y tus estudios', 'Muchos criollos tenían estudios y aun así no llegaban arriba. ¿Qué les faltaba?'),
        si('Dónde naciste y de quién eras hijo'),
        no('Cuánta plata tenías', 'Muchos criollos eran ricos y no mandaban. ¿Qué pesaba más que la plata?'),
      ], 'Mira los escalones de ese orden.'),
      4: {
        antes: [{ elige: '¿Por qué crees que el reclamo de los criollos pesó tanto en 1810?', opciones: [
          no('Porque eran pobres y pasaban hambre', 'Los criollos tenían tierras, minas y comercio. Si no era plata, ¿qué les faltaba?'),
          si('Porque tenían riqueza, pero casi no llegaban a mandar'),
          no('Porque querían liberar a los esclavizados', 'Muchos criollos tenían esclavizados en sus minas y haciendas. ¿Qué querían para ellos mismos?'),
        ], bien: 'Mira la pirámide paso a paso.' }],
        despues: [{ vamos: 4, otra: 'Imagina al estudiante con las mejores notas al que nunca dejan ser personero porque «no es de aquí». Con los años, ese reclamo crece. Así se sentían los criollos.' }],
      },
      6: q('En la Colonia, ¿la única forma de resistir era con armas?', [
        no('Sí: sin armas no hay resistencia', 'Piensa en alguien que huye o que va ante un juez. ¿Eso es aceptar las cosas como están?'),
        si('No: también se podía huir, pleitear o guardar la cultura'),
        no('No había resistencia: todos aceptaban', 'El orden colonial era duro con muchos. ¿Crees que todos callaron durante casi tres siglos?'),
      ]),
      7: { antes: [{ solo: 'cero', di: 'Fíjate en dónde pasa cada forma de resistir: en la plaza es protesta, en un tribunal es pleito, y en la lengua o la música es cultura.' }] },
      8: {
        antes: [{ elige: 'Unos esclavizados huyen y fundan un pueblo libre en el monte. ¿Cómo se llamaban esos pueblos?', opciones: [
          no('Resguardos', 'Los resguardos eran tierras de comunidades indígenas. Busca el nombre del pueblo de los cimarrones.'),
          si('Palenques'),
          no('Cabildos', 'El cabildo era una forma de gobierno local, no un pueblo fundado por quienes huían.'),
        ], bien: 'Mira las otras formas de decir no.' }],
        despues: [{ vamos: 8, otra: 'Piensa en las maneras de decir no en un colegio: irse, poner una queja formal, organizar una protesta o seguir hablando como en tu tierra aunque te corrijan. Todas resisten, de modos distintos.' }],
      },
      10: q('En 1781 una vendedora arranca en la plaza el edicto de un impuesto nuevo. ¿Qué crees que pedían los que se sumaron?', [
        no('Separarse de España', 'Faltaban casi treinta años para 1810. ¿Contra qué era el papel que ella arrancó?'),
        si('Que bajaran los impuestos'),
        no('Que se fuera el rey', 'No iban contra el rey. ¿Qué anunciaba el edicto roto?'),
      ], 'Sigamos la marcha en el mapa.'),
      11: { antes: [{ solo: 'cero', di: 'El Socorro queda en el nororiente, en la cordillera, al norte de Boyacá. Es tierra de tejedores.' }] },
      12: q('Después de la independencia, ¿cambió todo?', [
        no('Sí: con el gobierno nuevo cambió todo', 'Mira quiénes seguían sin libertad años después. ¿Cambió todo para ellos?'),
        si('No: cambió quién mandaba, pero algunas cosas siguieron'),
        no('No cambió nada', 'Ya no mandaba el rey y apareció la palabra ciudadano. ¿Eso no es un cambio?'),
      ], 'Mira qué cambió y qué siguió.'),
      14: q('La rebelión comunera fue en 1781 y la junta de Santafé en 1810. ¿Cuántos años pasaron entre las dos?', [
        no('19 años', 'Resta con calma: 1810 menos 1781. ¿Te alcanza con 19?'),
        si('29 años'),
        no('39 años', 'Revisa la resta: de 1781 a 1800 van 19, y de 1800 a 1810, diez más.'),
      ], 'Así se lee una línea de tiempo.'),
      16: {
        antes: [{ elige: '¿Por qué crees que hubo independencia?', opciones: [
          no('Únicamente por las ideas que llegaban de Europa', '«Únicamente» es una palabra peligrosa. ¿Qué sentían los criollos aquí adentro?'),
          si('Se juntaron ideas de afuera y malestar de adentro'),
          no('Únicamente por los impuestos', 'Los impuestos pesaron, pero ¿no circulaban también ideas nuevas en libros prohibidos?'),
        ], bien: 'Mira las piezas que se juntaron.' }],
        despues: [{ vamos: 16, otra: 'Es como una olla a presión: el calor de adentro (el malestar criollo) y la tapa que se suelta (el rey preso en 1808). Sin las dos cosas, no estalla.' }],
      },
      18: { pistas: ['Primero va lo que venía de años atrás; al final, la batalla.', 'Entre la protesta por impuestos y las juntas pasó algo en España que dejó a América sin rey.'] },
      19: q('Una opción de examen dice: «Criollo es quien nació en España y vino a América». ¿Es cierto?', [
        no('Sí: los criollos venían de España', 'Piensa en dónde nacía un criollo. ¿Y cómo se llamaba al que nacía en España?'),
        si('No: criollo es el nacido en América, de familia española'),
        no('Sí, si era rico', 'La plata no cambia el lugar donde naciste. ¿Qué define a un criollo?'),
      ], 'Mira otros errores frecuentes.'),
      21: q('En 1781 gritaban: «Viva el rey y muera el mal gobierno». ¿Qué muestra esa frase?', [
        no('Que ya querían la independencia total', 'Recuerda a quién vivaban. ¿Alguien que quiere echar al rey grita «viva el rey»?'),
        si('Que protestaban contra funcionarios e impuestos, sin rechazar al rey'),
        no('Que en la Nueva Granada todos estaban de acuerdo', 'Una protesta muestra que unos no estaban conformes. ¿Habla por todos?'),
      ], 'Mira cómo se leen las opciones con ojos de la época.'),
      22: { pistas: ['Ubica 1812 entre la junta de 1810 y la reconquista española de 1816.', '¿Qué pasaba entre los propios patriotas en esos años?'] },
    },
    final: { elige: 'Para cerrar: en 1809, un criollo rico lee a escondidas sobre libertad e igualdad y se queja de que nunca lo nombran en un cargo alto. ¿Qué te muestra ese caso?', opciones: [
      no('Que la independencia salió solo de los libros', 'Los libros cuentan, pero él también tiene una queja propia. ¿De dónde viene?'),
      si('Ideas de afuera y malestar de adentro, juntos'),
      no('Que los criollos eran pobres', 'Dice que es rico. ¿Qué le faltaba entonces?'),
    ], bien: 'Orden colonial, resistencia, causas que se juntan y lo que cambió y siguió: ya puedes leer esta época.' },
    nota: 'Se resume mucho: la independencia tuvo más actores, regiones y guerras de las que caben aquí. La esclavitud se abolió por ley en 1851.',
  };
})();
;
//#archivo js/tutor-icf-sc-historia-2.js
// Clase con tutor de icf-sc-historia-2 (siglo XIX: federalismo y centralismo, partidos, constituciones, guerras y Panamá).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-2'] = {
    saludo: 'Hoy vas a ver cómo Colombia, recién independiente, se armó y se desarmó varias veces en el siglo XIX. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Se ganó la independencia. ¿Ya estaba listo el país?', [
        no('Sí: solo faltaba celebrar', 'Ganar una guerra no dice quién va a mandar ni cómo. ¿Quién hacía las leyes ahora?'),
        si('No: faltaba decidir quién manda, cómo y desde dónde'),
        no('Sí: se siguió con el gobierno de España', 'Precisamente se querían reglas propias. ¿Quién iba a decidirlas ahora?'),
      ], 'Mira las dos maneras de repartir el poder.'),
      1: { antes: [{ solo: 'cero', di: 'Una pista para siempre: si el poder se reparte entre las regiones, es federalismo; si se concentra en la capital, es centralismo.' }] },
      2: q('Si te tocara escribir la constitución de un país nuevo en el siglo XIX, ¿qué preguntas causarían más pelea?', [
        no('El himno y la bandera', 'Eso se decide, pero rara vez lleva a una guerra. ¿Qué toca el poder de verdad?'),
        si('Centro o regiones, el lugar de la Iglesia y quién vota'),
        no('Solo cuánto cobrar de impuestos', 'Los impuestos importaban, pero había peleas más hondas sobre el poder y las creencias.'),
      ], 'Mira las tres preguntas del siglo.'),
      4: {
        antes: [{ elige: 'En un país federal, ¿quién tiene mucho poder?', opciones: [
          no('Solo el presidente en la capital', 'Eso describe lo contrario. ¿Qué pasa cuando cada región hace sus propias leyes?'),
          si('Cada estado, con su gobierno y sus leyes'),
          no('Nadie: no hay gobierno', 'Sí hay gobierno, solo que repartido. ¿Entre quiénes?'),
        ], bien: 'Mira cómo osciló Colombia.' }],
        despues: [{ vamos: 4, otra: 'Piensa en dos edificios: en uno, la administración decide todo; en el otro, cada piso pone sus reglas y hasta su vigilante. Colombia pasó del segundo al primero en 1886.' }],
      },
      6: q('A mediados del siglo XIX nacen dos partidos. ¿En qué crees que se diferenciaban más?', [
        no('En el color de su bandera, nada más', 'Había ideas de fondo, no solo colores. ¿Qué pensaba cada uno sobre el poder?'),
        si('En el poder del centro y el lugar de la Iglesia'),
        no('En que uno quería volver a depender de España', 'Ninguno pedía volver a la Colonia. ¿Qué discutían sobre las regiones y la religión?'),
      ], 'Mira lo que defendía cada uno, en general.'),
      8: {
        antes: [{ elige: 'Un zapatero de Bogotá, hacia 1850, ve llegar zapatos baratos de Europa. ¿Qué idea liberal lo molestaba?', opciones: [
          no('Separar la Iglesia del Estado', 'Eso no le quita ventas a un zapatero. ¿Qué idea abría la puerta a lo importado?'),
          si('El comercio libre, con pocos impuestos a lo importado'),
          no('El federalismo', 'Que las regiones manden no trae zapatos de Europa. ¿Qué regla hacía más baratos los importados?'),
        ], bien: 'Compáralos punto por punto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en dos grupos del consejo estudiantil: uno quiere que el rector decida todo; el otro, que cada curso decida. Y dentro de cada grupo hay quien piensa distinto. Así eran los partidos.' }],
      },
      10: q('Entre 1863 y 1886, ¿cómo crees que cambió el poder en Colombia?', [
        no('Siguió igual de repartido', 'Mira qué pasó con los nueve estados en 1886. ¿Siguieron con ejército propio?'),
        si('Pasó de las regiones al centro'),
        no('Pasó del centro a las regiones', 'Revisa el orden: ¿cuál fue federal, la de 1863 o la de 1886?'),
      ], 'Mira el péndulo.'),
      12: q('En el siglo XIX, ¿quién escribía casi siempre una constitución nueva?', [
        no('Todo el pueblo, votando', 'Aún no votaban todos. ¿Qué pasaba justo antes de cada constitución nueva?'),
        si('El bando que ganaba la guerra'),
        no('Un tribunal de otro país', 'Las constituciones se hacían aquí. ¿Quién quedaba con el poder después de cada guerra?'),
      ], 'Mira el caso de 1886.'),
      14: q('¿Por qué crees que Panamá pudo separarse en 1903?', [
        no('Solo porque Estados Unidos lo quiso', '«Solo» es trampa. ¿Cómo estaba Colombia justo después de 1902?'),
        si('Por el interés de Estados Unidos y un país debilitado por la guerra'),
        no('Porque Colombia se la vendió', 'No hubo una venta. ¿Qué había pasado en Colombia entre 1899 y 1902?'),
      ], 'Mira la cadena de hechos.'),
      16: { pistas: ['Primero los estados con mucho poder; luego el poder vuelve a la capital.', 'Después del giro al centro vienen la guerra más larga y, al final, la pérdida de territorio.'] },
      17: {
        antes: [{ elige: 'En 1821 la Gran Colombia incluía lo que hoy son cuatro países. ¿Cuándo se separaron Venezuela y Ecuador?', opciones: [
          no('En 1903, junto con Panamá', 'Son dos momentos distintos, separados por más de setenta años. ¿Cuál fue antes?'),
          si('En 1830'),
          no('En 1819, con la batalla de Boyacá', 'En Boyacá se aseguró la independencia, y la Gran Colombia se organizó después. ¿Se iban a ir antes de que existiera?'),
        ], bien: 'Míralo sobre el mapa real.' }],
        despues: [{ vamos: 17, otra: 'Piensa en amigos que alquilan juntos una casa grande: a los años, dos se van porque no se entienden; mucho después, otro se va cuando la casa está en ruinas y un vecino poderoso le ofrece ayuda.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Busca el territorio angosto que une a Suramérica con Centroamérica, donde hoy pasa un canal entre dos océanos.' }] },
      19: q('Una opción dice: «Panamá se separó en 1830, junto con Venezuela y Ecuador». ¿Qué falla?', [
        no('Nada: los tres se fueron juntos', 'Venezuela y Ecuador se fueron en un momento; Panamá, en otro muy posterior. ¿Lo recuerdas?'),
        si('Junta dos momentos: Panamá se fue en 1903'),
        no('Que Panamá nunca fue parte de Colombia', 'Panamá sí formaba parte de la Nueva Granada. La pregunta es cuándo se separó.'),
      ], 'Mira otros errores que quitan puntos.'),
      21: q('Un acuerdo de 1887 le da a la Iglesia católica un papel central en la educación. ¿Con qué proceso lo relacionas?', [
        no('Con el Olimpo Radical', 'Los radicales querían alejar a la Iglesia del Estado. ¿Les habría gustado ese acuerdo?'),
        no('Con la Constitución de 1991', 'Revisa la fecha: falta más de un siglo. ¿Qué gobierno había justo en 1887?'),
        si('Con la Regeneración'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Nueve estados con poder propio: ¿centro o regiones?', 'Revisa también que la fecha de cada opción cuadre con 1863.'] },
    },
    final: { elige: 'Para cerrar: un periódico de 1890 cuenta que el presidente nombra a los gobernadores de los departamentos. ¿Qué te dice eso?', opciones: [
      no('Que el país era federal', 'En un país federal cada región elige y manda. ¿Quién nombra aquí?'),
      si('Que el poder estaba en el centro, como lo dejó la Constitución de 1886'),
      no('Que ya regía la Constitución de 1991', 'Revisa la fecha: ¿qué constitución regía en 1890?'),
    ], bien: 'Centro o regiones, Iglesia, partidos, guerras y un mapa que se encoge: ya lees el siglo XIX.' },
    nota: 'Liberales y conservadores se resumen en ideas generales; dentro de cada partido había alas moderadas y radicales que a veces pactaban entre sí.',
  };
})();
;
//#archivo js/tutor-icf-sc-historia-3.js
// Clase con tutor de icf-sc-historia-3 (Colombia en el siglo XX: huelgas, la Violencia, Frente Nacional, 1991, víctimas y paz).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-historia-3'] = {
    saludo: 'Hoy recorremos el siglo XX colombiano: de una huelga reprimida a un acuerdo de paz. Yo pregunto primero y tú piensas; después lo vemos juntos.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Unos obreros de una fábrica quieren un mejor salario. ¿Qué crees que es una **huelga**?', [
        no('Que cada obrero renuncie por su cuenta', 'Si cada uno se va solo, el dueño contrata a otro y ya. ¿Qué pesa más: uno que se va o todos que se detienen?'),
        si('Que paren el trabajo todos juntos para exigir algo'),
        no('Que los obreros se tomen la fábrica a la fuerza', 'Eso ya sería otra cosa, con armas o violencia. Piensa en algo más sencillo que pueden hacer con los brazos cruzados.'),
      ], 'Esa y otras palabras del siglo te van a servir. Mira.'),
      2: q('El 9 de abril de 1948 asesinaron a Gaitán y la violencia creció. ¿Crees que ese día **empezó** la violencia entre partidos?', [
        no('Sí, antes de ese día había paz', 'En el siglo XIX ya hubo guerras entre los dos partidos. ¿Una rivalidad así desaparece y vuelve de golpe?'),
        si('No, ya venía de antes y ese día la multiplicó'),
        no('No, empezó mucho después, con las guerrillas', 'Las guerrillas llegaron más tarde. Antes de ellas, ¿quiénes se mataban en el campo?'),
      ], 'Un hecho grande puede agravar algo que ya existía.'),
      4: {
        antes: [{ elige: 'En 1928, en Ciénaga, los trabajadores de las bananeras hicieron huelga. ¿Qué crees que pasó?', opciones: [
          no('La empresa les subió el sueldo de inmediato', 'Este capítulo habla de fechas que el país «todavía recuerda». ¿Se recuerda así un aumento de sueldo?'),
          no('Los huelguistas atacaron al ejército', 'Ellos estaban parados, sin trabajar. Piensa quién tenía las armas ese día.'),
          si('El ejército disparó contra los huelguistas'),
        ], bien: 'Esa es la primera de cinco fechas en el mapa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en estas fechas como las cicatrices de un cuerpo: cada una recuerda una herida y el lugar donde ocurrió, y la última es el intento de cerrarlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Ciénaga queda en la costa Caribe, cerca de Santa Marta. Busca el departamento que tiene a Santa Marta como capital.' }] },
      6: q('Entre 1946 y 1958 hubo una ola de muertes en el campo colombiano. ¿Quiénes crees que se enfrentaban?', [
        no('Guerrillas y paramilitares', 'Esos grupos aparecieron después. En esos años, la pelea era por el color político de cada vecino.'),
        si('Liberales y conservadores'),
        no('Colombia y un país vecino', 'No fue una guerra con otro país: los muertos eran vecinos de las mismas veredas.'),
      ], 'A ese tiempo se le llama la Violencia, con mayúscula.'),
      8: q('Para acabar la guerra entre dos partidos, ellos pactaron turnarse el poder. ¿Qué problema crees que trajo eso?', [
        no('Ninguno: todos quedaron contentos', 'Turnarse entre dos sirve a esos dos. ¿Y quién no era de ninguno de los dos?'),
        no('Que los dos partidos siguieron en guerra', 'Lo que buscaban sí lo lograron en buena parte. El problema fue con otros, no entre ellos.'),
        si('Que los demás grupos quedaron por fuera'),
      ], 'Una solución para dos puede ser una puerta cerrada para el resto.'),
      9: { pistas: ['Piensa quiénes podían ganar cargos en esos años.', 'Él no era liberal ni conservador. ¿Tenía puerta de entrada?'] },
      10: { pistas: ['Ubica primero la huelga de 1928 y el 9 de abril de 1948.', 'El pacto de dos partidos vino antes que la Constitución que abrió la puerta a todos.'] },
      11: {
        antes: [{ elige: 'Si los cargos del gobierno se reparten por mitades entre dos partidos durante dieciséis años, ¿qué pasa con un tercer partido?', opciones: [
          no('Gana si saca muchos votos', 'Si el pacto ya decía de quién era cada turno, ¿de qué le servían los votos a un tercero?'),
          si('No puede llegar al gobierno por las urnas'),
          no('Se le da un turno también', 'El pacto era entre liberales y conservadores. Nadie más estaba en el reparto.'),
        ], bien: 'Ahí está el costo. Mira las ventajas y lo que vino después.' }],
        despues: [{ vamos: 11, otra: 'Es como dos hermanos que se turnan el control del televisor para no pelear: dejan de pelear entre ellos, pero los primos nunca lo tocan, y se cansan.' }],
      },
      13: q('A finales de los ochenta, ¿quiénes crees que propusieron cambiar la Constitución?', [
        no('Los dos partidos del Frente Nacional', 'Ellos estaban cómodos con las reglas viejas. ¿Quién tenía más ganas de cambiarlas?'),
        si('Unos estudiantes'),
        no('Un gobierno militar', 'En esos años no gobernaban los militares. Busca a gente joven, sin cargos.'),
      ], 'La idea fue una papeleta de más en las elecciones.'),
      15: q('En el conflicto armado colombiano, ¿quiénes crees que pusieron la mayoría de las víctimas?', [
        no('Los soldados y los guerrilleros', 'Ellos tenían armas y sufrieron, sí. Pero piensa en Bojayá: ¿quiénes estaban en la iglesia?'),
        si('La población civil, que no tenía armas'),
        no('Los políticos de Bogotá', 'Hubo políticos asesinados, pero son pocos frente a todo el país. ¿Quién vivía en las zonas de guerra?'),
      ], 'Y la paz se ha intentado varias veces. Mira.'),
      17: {
        antes: [{ elige: 'En 2016 ganó el No en el plebiscito sobre el acuerdo. ¿Qué es lo primero que conviene mirar antes de decir qué piensa el país?', opciones: [
          no('Solo quién ganó', 'Si votó poca gente, ganar no dice lo que piensa todo el país. ¿Qué dato falta?'),
          si('Cuánta gente votó'),
          no('Qué dijeron los noticieros', 'Los noticieros opinan. El resultado se lee con números: ¿cuál primero?'),
        ], bien: 'Mira cómo se lee ese resultado paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como una encuesta en tu colegio a la que solo responden tres de cada diez: lo que ganó es lo que piensan esos tres, no el colegio entero.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Hay dos datos distintos: cuántos votaron y quién ganó entre los que votaron. «La mayoría de los colombianos» habla del país entero.' }] },
      19: q('La tierra mal repartida y el narcotráfico aparecen en el conflicto. ¿Cuál llegó cuando la guerra ya existía y la alargó?', [
        no('La tierra mal repartida', 'La tierra fue un problema desde el principio. Busca lo que llegó después y trajo dinero.'),
        si('El narcotráfico'),
        no('Los dos al mismo tiempo, desde el inicio', 'Uno estaba en el fondo desde antes; el otro creció en los años setenta y ochenta. No son iguales.'),
      ], 'Originar y alimentar son cosas distintas.'),
      20: { pistas: ['Pregúntate qué existía antes de que empezaran las guerrillas.', 'Busca lo que trajo dinero a los grupos armados cuando ya peleaban.'] },
      21: q('Un testimonio dice: «Nos sacaron de la finca en una noche». ¿Qué palabras pesan más para responder?', [
        no('«En una noche»', 'La hora importa poco. Fíjate en quién decide que se vayan.'),
        si('«Nos sacaron»'),
        no('«La finca»', 'La finca dice de dónde venían, pero no cómo salieron. ¿Salieron por gusto?'),
      ], 'Mira cómo esas palabras tumban las opciones malas.'),
    },
    final: { elige: 'Para cerrar: un amigo dice que el conflicto colombiano empezó con el narcotráfico y que la Constitución de 1991 lo terminó. ¿Qué le respondes?', opciones: [
      no('Tiene razón en las dos cosas', 'Recuerda la tierra, el Frente Nacional y todo lo que pasó después de 1991. ¿Cuadra?'),
      no('Solo se equivoca en lo de 1991', 'Lo del narcotráfico también falla: llegó a alimentar algo que ya existía.'),
      si('Se equivoca en las dos: tuvo varias causas y la guerra siguió después de 1991'),
    ], bien: 'Varias causas, varios actores, víctimas civiles e intentos de paz: así se lee el siglo XX.' },
    nota: 'La historia del siglo XX colombiano tiene muchos más hechos y actores. Aquí van los que más se preguntan; las cifras son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-sc-modelos-1.js
// Clase con tutor de icf-sc-modelos-1 (poder, legal y legítimo, Estado, gobierno y nación, clase, etnia, género y cultura).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-1'] = {
    saludo: 'Hoy vas a entender de dónde sale el poder y por qué no es lo mismo mandar que ser aceptado. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En tu barrio, la gente respeta lo que decide la junta de acción comunal, sin miedo y sin que les paguen. ¿Por qué crees que obedecen?', [
        no('Por miedo a un castigo', 'Dijimos que no hay miedo. ¿Qué otra razón tendrían para hacer caso?'),
        no('Porque la junta les paga', 'Tampoco hay pago. Piensa en lo que la gente piensa de la junta.'),
        si('Porque reconocen que la junta tiene derecho a decidir'),
      ], 'El poder puede salir de varios lugares. Mira.'),
      2: q('Hay elecciones y cambia el presidente. ¿Qué crees que cambió: el Estado o el gobierno?', [
        no('El Estado', 'Al día siguiente siguen los jueces, las leyes y los ministerios. ¿Desapareció el Estado?'),
        si('El gobierno'),
        no('La nación', 'La nación es el grupo que comparte historia y lengua. ¿Cambia eso con unas elecciones?'),
      ], 'Tres palabras que se confunden. Mira.'),
      3: { pistas: ['Pregúntate qué cambia cada cuatro años y qué sigue igual.', 'La nación es lo que se siente: historia, lengua, costumbres.'] },
      4: {
        antes: [{ elige: 'Un alcalde ganó limpio las elecciones, pero casi nadie acepta lo que hace. ¿Cómo describes su poder?', opciones: [
          no('Ilegal', 'Ganó siguiendo las reglas. ¿Rompió alguna norma?'),
          si('Legal, pero poco legítimo'),
          no('Legítimo, pero ilegal', 'Es al revés: cumplió la norma, lo que le falta es que lo acepten.'),
        ], bien: 'Legal y legítimo no son lo mismo. Mira.' }],
        despues: [{ vamos: 4, otra: 'Un árbitro puede pitar según el reglamento (legal) y aun así el estadio entero no le cree (poco legítimo). Las dos cosas se miden por separado.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Legal: se hizo según la norma. Legítimo: la gente lo acepta como justo. Busca el caso que cumple lo primero y le falta lo segundo.' }] },
      6: q('Alguien dice: «En ese pueblo comen raro; nuestra comida sí es la normal». ¿Qué está haciendo?', [
        no('Respetando la otra cultura', 'Llamar raro a lo ajeno no es respetarlo. ¿Con qué medida está juzgando?'),
        si('Juzgando lo ajeno con la medida propia'),
        no('Describiendo un dato científico', 'Que una comida sea «normal» no se mide en un laboratorio. Es una opinión desde su costumbre.'),
      ], 'Clase, etnia, género y cultura: mira las capas.'),
      8: {
        antes: [{ elige: 'Hace mucho, una ley permitía la esclavitud. ¿Era legítima solo porque era legal?', opciones: [
          no('Sí: si es ley, es justa', 'Muchas leyes se han cambiado porque eran injustas. ¿Ley y justicia son lo mismo?'),
          si('No: legal y legítimo pueden separarse'),
          no('No, porque nunca fue legal', 'Sí fue legal: una ley la permitía hasta 1851. El punto está en otra parte.'),
        ], bien: 'Mira las cuatro combinaciones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una tabla de dos por dos: arriba, ¿cumple la norma?; al lado, ¿la gente lo acepta? Cada caso cae en una de las cuatro casillas.' }],
      },
      9: { pistas: ['Revisa la fecha que da el enunciado antes de elegir.', 'Busca la opción que separa lo que decía la ley de lo que es justo.'] },
      10: q('Un grupo armado manda en un pueblo y la gente obedece por miedo. ¿Qué concepto lo describe?', [
        no('Legitimidad', 'Obedecer por miedo no es aceptar. ¿La gente reconoce su derecho a mandar?'),
        no('Estado de derecho', 'En un Estado de derecho el que manda también está bajo la ley. ¿Este grupo lo está?'),
        si('Poder por la fuerza'),
      ], 'Mira cómo se descartan las palabras que se confunden.'),
      11: { pistas: ['Separa a las personas que se fueron de lo que siguió funcionando.', 'El gobierno son quienes mandan ahora; el Estado es la organización que queda.'] },
      12: { pistas: ['Compara la posición de los abuelos con la de la nieta.', 'Busca el concepto que habla de pasar de un lugar social a otro.'] },
    },
    final: { elige: 'Para cerrar: un líder indígena es reconocido por su comunidad aunque no tiene cargo oficial. ¿Qué concepto de hoy describe su poder?', opciones: [
      no('Poder por la fuerza', 'No obligan a nadie con armas ni castigos. ¿De dónde sale que le hagan caso?'),
      no('Poder por el dinero', 'No paga para que le obedezcan. Busca otra fuente.'),
      si('Legitimidad, aunque no tenga cargo legal'),
    ], bien: 'Poder, legal y legítimo, Estado y gobierno, y las capas de cada persona.' },
    nota: 'Los conceptos se separan para entenderlos; en la vida real el poder suele mezclar fuerza, dinero y reconocimiento.',
  };
})();
;
//#archivo js/tutor-icf-sc-modelos-2.js
// Clase con tutor de icf-sc-modelos-2 (modelos de sociedad, lógicas del Estado, evaluar decisiones, igualdad de oportunidades y de resultados).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-2'] = {
    saludo: 'Hoy vas a comparar formas de organizar una sociedad sin perderte en los nombres. Yo pregunto antes de cada idea; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('La maqueta de una casa no tiene tubos ni enchufes. ¿Sirve para algo?', [
        no('No: si no tiene todo, no sirve', 'Un mapa tampoco tiene cada piedra, y te lleva a donde vas. ¿Para qué se hace una maqueta?'),
        si('Sí: deja ver si caben los cuartos'),
        no('Sí, para vivir en ella', 'Es de cartón y pequeña. Sirve para pensar, no para habitar.'),
      ], 'Eso es un modelo. Mira.'),
      2: q('Un mapa de Colombia no muestra cada árbol. ¿Por qué crees que eso es útil?', [
        no('No es útil: es un mapa mal hecho', 'Si mostrara cada árbol sería del tamaño del país. ¿Podrías usarlo?'),
        si('Porque simplificar deja comparar lo importante'),
        no('Porque los árboles no importan', 'Sí importan, pero no para esa pregunta. Un modelo escoge según lo que quiere responder.'),
      ], 'Con unas pocas preguntas se compara cualquier propuesta.'),
      4: {
        antes: [{ elige: 'Una propuesta dice: «que cada uno compita y el Estado se meta lo menos posible». ¿Qué valor pone primero?', opciones: [
          no('La igualdad', 'La igualdad pediría repartir para emparejar. ¿Esta propuesta reparte?'),
          si('La libertad'),
          no('La comunidad', 'La comunidad pondría a decidir al grupo y sus costumbres. Aquí cada uno va por su lado.'),
        ], bien: 'Mira las cuatro lógicas.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cómo repartir una torta en una fiesta: que cada uno tome lo que alcance, partirla igual, que sea de todos o que la familia decida según la costumbre.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate en cada medida quién decide: el mercado con competencia, el Estado que reparte o la comunidad en asamblea.' }] },
      6: q('Un municipio decide cobrar el bus escolar. ¿Qué crees que conviene preguntar primero para evaluarlo?', [
        no('Si al alcalde le parece bien', 'Que le guste a alguien no evalúa nada. ¿Qué mira una buena evaluación?'),
        si('Quién gana y quién queda por fuera'),
        no('Cuánto cuesta un bus nuevo', 'El costo importa, pero solo es una parte. Falta ver a quién le sirve y a quién no.'),
      ], 'Valor, beneficio y costo. Mira.'),
      7: { pistas: ['Desde la igualdad, la pregunta es a quién deja por fuera.', 'Piensa en los estudiantes que no están entre los mejores.'] },
      8: {
        antes: [{ elige: 'Dos políticos dicen «igualdad». Uno pide becas para que todos arranquen parejo; el otro, un ingreso mínimo para todos. ¿Piden lo mismo?', opciones: [
          no('Sí: los dos dicen igualdad', 'La palabra es la misma, pero mira qué hace cada medida y en qué momento.'),
          si('No: uno mira el arranque y el otro la llegada'),
          no('No: uno pide igualdad y el otro libertad', 'Los dos hablan de igualdad. La diferencia está en dónde la buscan.'),
        ], bien: 'Mira las dos clases de igualdad.' }],
        despues: [{ vamos: 8, otra: 'En una carrera, puedes poner a todos en la misma línea de salida, o esperar a los últimos en la meta para que nadie llegue muy atrás. Son dos ideas de «justo».' }],
      },
      9: { pistas: ['Oportunidades mira el punto de partida, no el final.', 'Busca la medida que ayuda antes de competir, a quien empieza con desventaja.'] },
      10: q('Una empresa privada manejará el agua y cobrará según el consumo. Desde la igualdad, ¿cuál es la crítica más fuerte?', [
        no('Que las empresas privadas siempre roban', 'Eso es un prejuicio con «siempre», no un argumento. ¿Qué pregunta la igualdad?'),
        no('Que cobrar por consumo no existe en ningún lado', 'Es un dato falso: es común. La crítica debe salir de la lógica pedida.'),
        si('Que quien no pueda pagar se quede sin agua'),
      ], 'Mira cómo se descartan las otras.'),
      11: { pistas: ['Fíjate en quién toma la decisión.', 'Y de quién es el bosque: ¿de una persona, del Estado o de todos los de allí?'] },
    },
    final: { elige: 'Para cerrar: un país deja que las empresas compitan, pero da salud pública gratuita. ¿Qué te dice eso de los modelos?', opciones: [
      no('Que ese país no tiene ningún modelo', 'Sí tiene: mezcla dos. ¿Recuerdas qué pasa casi siempre en la realidad?'),
      si('Que la realidad casi siempre mezcla lógicas'),
      no('Que el mercado y los derechos no pueden convivir', 'Este país muestra que sí conviven. Un modelo puro es una maqueta, no la casa.'),
    ], bien: 'Simplificar para comparar, distinguir lógicas y ver a quién deja por fuera.' },
    nota: 'Las cuatro lógicas son modelos: ningún país real es una sola de ellas, y cada una tiene versiones y críticas que aquí no caben.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-1.js
// Clase con tutor de icf-sc-mundo-1 (revoluciones: trece colonias, Francia, Haití e Industrial).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-1'] = {
    saludo: 'Hoy vas a entender las revoluciones de hace más de dos siglos: quién mandaba, qué cambió y para quién. Yo pregunto primero; tú piensas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un rey hace las leyes, gobierna y además juzga, sin rendirle cuentas a nadie. ¿Cómo se llama ese tipo de gobierno?', [
        no('Democracia', 'En una democracia el poder sale de los que votan. Aquí, ¿alguien votó por algo?'),
        si('Monarquía absoluta'),
        no('República', 'En una república nadie hereda el poder ni lo junta todo. Aquí hay un rey que no rinde cuentas.'),
      ], 'Tres palabras te van a acompañar toda la lección.'),
      2: q('La Revolución Industrial se llama «revolución» aunque no derrocó a ningún rey. ¿Qué crees que cambió?', [
        no('Quién gobernaba en Inglaterra', 'En Inglaterra siguió habiendo rey. Busca algo que pasó en los talleres, no en el palacio.'),
        si('Cómo se producían las cosas'),
        no('Las fronteras de Europa', 'Las fronteras no se movieron por ella. Piensa en máquinas, telares y vapor.'),
      ], 'Hay revoluciones de dos clases. Mira.'),
      4: {
        antes: [{ elige: 'Los colonos de las trece colonias protestaban contra unos impuestos. ¿Qué crees que les molestaba más?', opciones: [
          no('Que fueran impuestos muy altos', 'No era solo cuánto pagaban. Su lema hablaba de quién decidía esos impuestos.'),
          si('Que nadie los había elegido para votar esos impuestos'),
          no('Que se pagaran en otra moneda', 'La moneda no era el problema. Piensa en quién se sentaba en el Parlamento a decidir.'),
        ], bien: 'Mira cómo esa queja terminó en un país nuevo.' }],
        despues: [{ vamos: 4, otra: 'Imagina que en tu casa te cobran una cuota cada mes, pero nunca te dejan opinar en la reunión donde se decide. Te molesta pagar sin voz, no solo pagar.' }],
      },
      6: q('Si en Francia se proclamó en 1789 que los hombres nacen libres e iguales, ¿qué crees que preguntaron los esclavizados de su colonia en Haití?', [
        no('Nada: no se enteraron de esas ideas', 'Las noticias viajaban en barco y llegaban a las colonias. Este capítulo trata justo de eso.'),
        no('Si podían volverse franceses ricos', 'No pedían riqueza. Piensa en lo primero que le falta a quien está esclavizado.'),
        si('Si esa libertad también era para ellos'),
      ], 'Sigue el viaje de las ideas en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Haití comparte una isla del Caribe con República Dominicana, al oriente de Cuba. Busca la mitad occidental de esa isla.' }] },
      8: q('La Declaración de 1789 hablaba de los derechos de «todos». ¿Crees que en la práctica todos los tenían?', [
        no('Sí: si estaba escrito, se cumplía', 'Escribir algo no lo cumple solo. Piensa en las mujeres de esa época: ¿votaban?'),
        si('No: grupos enteros quedaron por fuera'),
        no('No: solo los tenía el rey', 'Al rey justamente le quitaron poder. El problema era otro: ¿quién no entraba en ese «todos»?'),
      ], 'Pregunta siempre quién entra en «todos».'),
      10: {
        antes: [{ elige: 'El artículo 3 de la Declaración dice de dónde sale el poder. ¿Qué crees que dice?', opciones: [
          no('Que sale de Dios, a través del rey', 'Eso es lo que decía el orden viejo. Una revolución, ¿lo repetiría?'),
          si('Que sale de la nación, del pueblo'),
          no('Que sale de los nobles', 'Los nobles perdían privilegios con esta revolución. ¿A quién se lo dieron?'),
        ], bien: 'Ahora lee frase por frase lo que dice y lo que calla.' }],
        despues: [{ vamos: 10, otra: 'Leer un documento de época es como leer un contrato: cuenta lo que promete, pero también fíjate en quién no aparece firmando.' }],
      },
      11: { pistas: ['Quédate solo con lo que dice el artículo 3, no con todo lo que pasó en Francia.', 'El artículo habla del origen del poder. Busca la frase que diga eso y nada más.'] },
      12: q('Con las fábricas se produjo mucho más. ¿Qué crees que les pasó a quienes trabajaban en ellas?', [
        no('Se volvieron ricos como los dueños', 'Producir más no quiere decir que se reparta igual. ¿Quién se quedaba con la ganancia?'),
        si('Muchos vivían mal y se organizaron para pedir derechos'),
        no('Dejaron de trabajar porque las máquinas lo hacían todo', 'Las máquinas no se movían solas: alguien las atendía catorce horas al día.'),
      ], 'De ese choque salieron ideas nuevas.'),
      14: q('Hacia 1840, en una fábrica inglesa, ¿quiénes crees que trabajaban?', [
        no('Solo hombres adultos', 'Los dueños buscaban mano de obra barata. ¿Quién cobraba menos que un hombre adulto?'),
        si('Adultos y también niños de ocho o nueve años'),
        no('Solo máquinas, casi sin personas', 'Las máquinas necesitaban manos que las alimentaran y vigilaran. Mira quiénes eran.'),
      ], 'Mira un día en esa fábrica.'),
      15: { antes: [{ solo: 'cero', di: 'Una consecuencia social habla de la vida de las personas: dónde viven, cómo trabajan, cómo se organizan. Una máquina nueva es un cambio técnico.' }] },
      16: q('La Revolución Francesa fue en 1789 y la independencia de las trece colonias en 1776. ¿Cuál pudo influir en cuál?', [
        no('La francesa influyó en la de las colonias', 'Mira los años: ¿algo que todavía no ha pasado puede dar ejemplo?'),
        si('La de las colonias pudo influir en la francesa'),
        no('Ninguna influyó en la otra', 'Lafayette peleó en América y volvió a Francia con ideas nuevas. ¿No hubo contacto?'),
      ], 'Ordénalas y verás la cadena.'),
      18: q('¿La Revolución Industrial empezó un día exacto, como la toma de la Bastilla?', [
        no('Sí, el día que inventaron la máquina de vapor', 'Un invento no cambia un país en un día. ¿Cuánto tardaron las fábricas en llenar las ciudades?'),
        si('No, fue un proceso de décadas'),
        no('Sí, el día que abrió la primera fábrica', 'Una fábrica no es toda una revolución. Piensa en cuántos años tardó en cambiar el trabajo de millones.'),
      ], 'Ese y otros errores comunes. Míralos.'),
      20: q('Un informe inglés de 1833 dice que niños de 9 años trabajaban 12 horas. ¿Qué se puede concluir con esa fuente?', [
        no('Que en toda Europa los niños trabajaban así', 'El informe es de Inglaterra. ¿Habla por Francia o por España?'),
        si('Que en esas fábricas había condiciones que pedían leyes'),
        no('Que los niños estaban contentos de trabajar', 'El informe cuenta horas y edades. ¿Dice algo de lo que sentían?'),
      ], 'Mira cómo se descartan las que le hacen decir de más.'),
      22: { pistas: ['Fíjate en por qué el conde no paga: ¿por lo que hace o por cómo nació?', 'La revolución atacó los privilegios que venían con el nacimiento.'] },
    },
    final: { elige: 'Para cerrar: un país nuevo proclama «libertad para todos», pero solo votan los hombres con tierras. ¿Qué pregunta de esta lección le harías?', opciones: [
      no('¿Cuándo inventó máquinas?', 'Las máquinas cambian cómo se produce. Aquí el asunto es otro: quién tiene derechos.'),
      si('¿Quiénes entran de verdad en ese «todos»?'),
      no('¿Por qué no tiene rey?', 'No tener rey no garantiza que todos voten. Mira a quién deja por fuera.'),
    ], bien: 'Qué cambió y para quién, en qué orden pasó: así se leen las revoluciones.' },
    nota: 'Se cuentan pocas revoluciones y con fechas redondas. Cada una tuvo muchos más actores y matices que los de esta lección.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-2.js
// Clase con tutor de icf-sc-mundo-2 (guerras mundiales, crisis de 1929 y Guerra Fría).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-2'] = {
    saludo: 'Hoy vas a entender por qué el siglo XX tuvo dos guerras mundiales y una guerra «fría». Yo te pregunto antes de cada idea y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el colegio, dos se pelean y de pronto entran los amigos de cada uno. ¿Qué tiene que ver eso con 1914?', [
        no('Nada: los países no tienen amigos', 'Los países firmaban pactos de defensa. ¿Qué hace un amigo con pacto cuando atacan al otro?'),
        si('Los países tenían pactos y entraron a defender a sus aliados'),
        no('Que todos los países querían pelear desde el principio', 'Muchos entraron por un compromiso, no por ganas. ¿Qué los obligaba?'),
      ], 'Tres palabras para entender el siglo. Míralas en el mapa.'),
      2: q('Un disparo en Sarajevo, en 1914, terminó en guerra mundial. ¿Bastó con ese disparo?', [
        no('Sí, sin ese disparo no habría pasado nada', 'Un fósforo solo prende si hay algo para quemar. ¿Qué se venía acumulando?'),
        si('No: había tensiones de años y el disparo las encendió'),
        no('No: el disparo no tuvo nada que ver', 'Sí tuvo que ver: fue lo que lo disparó todo. Pero ¿solo eso?'),
      ], 'Chispa y pólvora: mira la diferencia.'),
      4: {
        antes: [{ elige: '¿Cuál de estas es una **causa de fondo** de la Primera Guerra Mundial y no la chispa?', opciones: [
          no('El atentado en Sarajevo', 'Ese hecho tiene día y lugar exactos. Una causa de fondo se acumula durante años.'),
          si('La competencia entre potencias por las colonias'),
          no('La firma de la paz en 1919', 'Eso pasó al final de la guerra. ¿Puede causar algo que ya ocurrió?'),
        ], bien: 'Mira cómo se juntó la pólvora.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una olla a presión: la presión sube por horas (causas de fondo) y la tapa salta en un segundo (chispa). La tapa no explica por qué había presión.' }],
      },
      6: q('Alemania perdió la Primera Guerra y tuvo que pagar mucho. ¿Qué crees que sembró eso?', [
        no('Paz duradera, porque aprendieron la lección', 'Unos veinte años después hubo otra guerra. Una paz que humilla, ¿calma o enciende rencores?'),
        si('Rencor y crisis, que ayudaron a otra guerra'),
        no('Nada, porque Alemania se olvidó pronto', 'La humillación no se olvida fácil. Mira qué prometió alguien a los alemanes después.'),
      ], 'De una guerra a otra hay una cadena. Mira.'),
      8: { pistas: ['La guerra termina con un tratado: eso va primero.', 'Después del tratado viene la crisis, y con ella crecen los extremismos.'] },
      9: {
        antes: [{ elige: 'En 1929 mucha gente había comprado acciones con plata prestada. ¿Qué crees que pasa si todos quieren vender a la vez?', opciones: [
          no('Los precios suben porque hay mucho movimiento', 'Si todos venden y nadie compra, ¿el precio sube o baja?'),
          si('Los precios se hunden'),
          no('No pasa nada: cada uno recupera su plata', 'Si el precio cae, lo que vendes vale menos de lo que pagaste. Y la deuda sigue.'),
        ], bien: 'Mira cómo esa caída se regó por el mundo.' }],
        despues: [{ vamos: 9, otra: 'Es como una fila de fichas de dominó: cae la bolsa, caen los bancos, cierran fábricas, nadie compra café y la ficha llega hasta Colombia.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Colombia vendía sobre todo café al exterior. Si en el mundo la gente tiene menos plata, ¿compra igual o compra menos?' }] },
      11: q('Después de 1945, Estados Unidos y la Unión Soviética eran rivales, pero nunca se atacaron directamente. ¿Por qué crees?', [
        no('Porque se volvieron amigos', 'Eran rivales en todo: armas, espacio, deportes. ¿Eso es amistad?'),
        si('Porque las dos tenían bombas atómicas'),
        no('Porque estaban muy lejos una de otra', 'La distancia no los frenó en Corea ni en Cuba. Piensa en qué arma tenían.'),
      ], 'Fría entre ellas; caliente en otros países.'),
      13: q('En la Unión Soviética, ¿quién crees que era dueño de las fábricas?', [
        no('Empresarios particulares', 'Eso es lo que pasaba en el otro bloque. Aquí, ¿quién planeaba qué producir?'),
        si('El Estado'),
        no('Cada obrero, de su propia máquina', 'Sonaba así en el discurso, pero la planeación la hacía alguien desde arriba.'),
      ], 'Compara los dos modelos punto por punto.'),
      15: q('Si las dos potencias nunca se dispararon, ¿dónde crees que murió la gente en la Guerra Fría?', [
        no('En casi ningún lado: fue una guerra sin muertos', 'Corea y Vietnam fueron guerras de verdad. ¿Quiénes pusieron los muertos?'),
        si('En otros países, donde los bloques se enfrentaban'),
        no('En Estados Unidos y Rusia', 'Esos territorios no fueron campo de batalla. Busca países ajenos.'),
      ], 'Mira el mapa de los puntos calientes.'),
      16: { antes: [{ solo: 'cero', di: 'Cuba es la isla más grande del Caribe, justo al sur de la Florida.' }] },
      17: q('La Guerra Fría terminó sin una gran batalla. ¿Cómo crees que terminó?', [
        no('Estados Unidos invadió la Unión Soviética', 'No hubo invasión. Mira lo que pasaba dentro de la Unión Soviética.'),
        si('Uno de los bloques se deshizo por dentro'),
        no('Las dos potencias firmaron que eran iguales', 'No fue un empate. Uno de los dos dejó de existir.'),
      ], 'Mira los años: 1989, 1990, 1991.'),
      19: q('Después del horror de la Segunda Guerra, ¿qué crees que creó el mundo?', [
        no('Un ejército mundial que acabó con las guerras', 'Después de 1945 hubo Corea, Vietnam y muchas más. Nada las acabó del todo.'),
        si('La ONU y derechos para toda persona'),
        no('Nada nuevo: todo siguió igual', 'Por primera vez se juzgó a líderes por crímenes contra la humanidad. Algo sí cambió.'),
      ], 'Mira las reglas nuevas, y una trampa.'),
      21: q('En 1962 la Unión Soviética puso misiles en Cuba. ¿Por qué fue tan grave?', [
        no('Porque Cuba iba a invadir Estados Unidos', 'Cuba era pequeña frente a Estados Unidos. El peligro era de quién eran los misiles.'),
        no('Porque empezaba la Segunda Guerra Mundial', 'Esa guerra había terminado en 1945. Ubica el hecho en su época.'),
        si('Porque las dos potencias casi chocan de frente'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Pregúntate quién hizo el cartel y qué quería lograr.', 'Una fuente con interés dice mucho de su autor; no prueba lo que acusa.'] },
    },
    final: { elige: 'Para cerrar: un país vive una crisis con mucho desempleo y aparece un líder que culpa a un grupo de todo. ¿Qué te enseña esta lección?', opciones: [
      no('Que eso nunca puede terminar mal', 'Recuerda Alemania en 1933: la crisis y los culpables inventados terminaron en dictadura y guerra.'),
      no('Que la crisis es la única causa de una guerra', 'Una crisis ayuda, pero las guerras tienen varias causas. Cuidado con «la única».'),
      si('Que la crisis puede abonar el terreno para extremismos'),
    ], bien: 'Chispa y pólvora, crisis y dictaduras, dos bloques: ya lees el siglo XX.' },
    nota: 'Las dos guerras y la Guerra Fría se resumen en pocas causas; los historiadores discuten muchas más.',
  };
})();
;
//#archivo js/tutor-icf-sc-mundo-3.js
// Clase con tutor de icf-sc-mundo-3 (descolonización, fronteras heredadas y movimientos sociales).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-3'] = {
    saludo: 'Hoy vas a ver cómo muchos pueblos dejaron de ser colonias y cómo la gente organizada cambió leyes injustas. Yo pregunto y tú apuestas primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un salón entero se pone de acuerdo, durante semanas, para pedir que cambien una regla injusta. ¿Cómo se llama algo así en grande?', [
        no('Un partido político', 'Un partido busca ganar elecciones para gobernar. Este salón no quiere gobernar: quiere cambiar una regla.'),
        si('Un movimiento social'),
        no('Una revolución armada', 'Nadie tomó armas. Fíjate en lo que hacen: organizarse y pedir juntos.'),
      ], 'Dos ideas para la segunda mitad del siglo XX.'),
      2: q('Después de 1945 casi todas las colonias se volvieron países. ¿Qué crees que pesó más?', [
        no('Que los europeos decidieron regalar la libertad', 'Pocas potencias soltaron sus colonias por gusto. ¿Qué hicieron los pueblos colonizados?'),
        si('Que la gente de las colonias se organizó'),
        no('Que las colonias ya no tenían riquezas', 'Muchas tenían oro, petróleo o algodón. No fue por falta de riqueza.'),
      ], 'Dos causas y dos caminos. Mira.'),
      4: {
        antes: [{ elige: 'Gandhi quería vencer al Imperio británico sin disparar. ¿Qué crees que hizo con la sal, que pagaba impuesto?', opciones: [
          no('Atacó los depósitos de sal del imperio', 'Atacar sería violencia, y ese no era su método. Piensa en una ley que se incumple en paz.'),
          si('Caminó hasta el mar y tomó sal sin pagar'),
          no('Pidió que bajaran el impuesto por carta', 'Pedir por carta no presiona mucho. Su idea era desobedecer en público, con miles de personas.'),
        ], bien: 'Mira el camino de la India paso a paso.' }],
        despues: [{ vamos: 4, otra: 'Es como si todo un barrio dejara de pagar un peaje injusto a la vez y en calma: no hay pelea, pero el dueño del peaje no puede encarcelarlos a todos sin quedar mal.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Fíjate en lo que tienen en común: en ninguna de las dos hubo armas ni golpes, pero las dos le quitaban algo al imperio.' }] },
      6: q('En 1950 casi toda África era colonia. ¿Cuánto crees que tardó en llenarse el mapa de países nuevos?', [
        no('Más de cien años', 'Fue mucho más rápido. Solo en 1960 se independizaron diecisiete países.'),
        si('Unos treinta años'),
        no('Un solo año, todos a la vez', 'Hubo un año muy fuerte, pero Ghana fue en 1957 y las colonias portuguesas en 1975.'),
      ], 'Míralo en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Este país está en el norte de África, frente a España y Francia, cruzando el mar Mediterráneo.' }] },
      8: q('Un país se independiza y estrena bandera. ¿Crees que eso borra las fronteras y leyes que dejó la colonia?', [
        no('Sí, con la bandera empieza todo de cero', 'Las fronteras siguieron donde estaban. ¿Quién las había trazado?'),
        si('No, muchas fronteras y leyes heredadas siguieron'),
        no('No, porque el país vuelve a ser colonia', 'Ya es independiente. El problema es lo que heredó, no que vuelva atrás.'),
      ], 'Mira las rayas y las leyes que quedaron.'),
      10: {
        antes: [{ elige: 'Muchas fronteras de África son rayas rectas. ¿Quiénes crees que las trazaron?', opciones: [
          no('Los pueblos africanos, según sus territorios', 'Un pueblo que vive allí sigue ríos, montañas y su propia gente, no reglas rectas. ¿Quién no conocía el terreno?'),
          si('Países europeos, reunidos en una mesa'),
          no('Nadie: son los límites naturales de los desiertos', 'La naturaleza casi nunca hace líneas rectas. Alguien usó una regla.'),
        ], bien: 'Mira dónde y cómo se repartió un continente.' }],
        despues: [{ vamos: 10, otra: 'Imagina que un desconocido divide tu barrio con una regla sobre el mapa: tu casa queda en una ciudad y la de tu abuela, en otra. Así quedaron muchos pueblos.' }],
      },
      12: q('¿En qué crees que se diferencia un movimiento social de un partido político?', [
        no('El movimiento usa armas y el partido no', 'Un movimiento social no usa armas. La diferencia está en lo que busca.'),
        si('El movimiento no busca llegar a gobernar'),
        no('No hay diferencia: son lo mismo', 'Un partido quiere ganar elecciones. Un movimiento, ¿quiere eso?'),
      ], 'Mira sus herramientas.'),
      14: q('En Montgomery, miles de personas negras dejaron de subirse a los buses. ¿Por qué crees que eso presionaba?', [
        no('Porque los buses se dañaban sin uso', 'Un bus vacío no se daña. Piensa en la caja de la empresa al final del día.'),
        si('Porque la empresa perdía su plata'),
        no('Porque así el alcalde los oía mejor', 'Nadie habló con el alcalde al principio. Fue la empresa la que sintió el golpe primero.'),
      ], 'Mira cómo cayó una ley injusta.'),
      16: q('El voto femenino llegó a Colombia en 1954. ¿Crees que ese mismo año ya votaron las mujeres?', [
        no('Sí, apenas salió la ley', 'Una ley no siempre se aplica el mismo día. Hubo que esperar a unas elecciones.'),
        si('No, se usó por primera vez tres años después'),
        no('No, nunca se usó', 'Sí se usó: hoy las mujeres votan. Lo que tardó fue la primera vez.'),
      ], 'La ley llega antes que la práctica.'),
      17: { pistas: ['Separa lo que la ley ordena de lo que la gente ya hace.', 'Busca la frase que dé por hecho algo que la ley sola no prueba.'] },
      18: q('Un país africano se independiza y luego lo gobierna un dictador. ¿Es eso posible?', [
        no('No: al independizarse se vuelve democracia', 'Ser libre de afuera no dice cómo se gobierna adentro. ¿Un país libre no puede tener dictador?'),
        si('Sí: independencia y democracia son cosas distintas'),
        no('No: los dictadores solo existen en colonias', 'Hubo dictadores en países libres en todo el mundo. Separa las dos ideas.'),
      ], 'Ese y otros errores que quitan puntos.'),
      19: { pistas: ['Recuerda el país que se independizó y luego tuvo dictador.', 'Fíjate en la palabra «todos»: ¿qué la desmiente?'] },
      20: q('Argelia se independizó de Francia en 1962 tras una guerra. Una opción dice «todas las independencias fueron por guerra». ¿Qué tiene de malo?', [
        no('Nada: Argelia lo demuestra', 'Un caso no habla por todos. Recuerda a Ghana y a la India.'),
        si('Generaliza: hubo independencias sin guerra'),
        no('Que Argelia se independizó de España', 'La metrópoli de Argelia fue Francia. El problema de la frase está en otra palabra.'),
      ], 'Mira cómo se descartan las que exageran.'),
    },
    final: { elige: 'Para cerrar: un pueblo logra una ley que prohíbe discriminarlo, pero años después la discriminación sigue. ¿Qué te enseña esta lección?', opciones: [
      no('Que la ley no sirvió de nada', 'La ley abre una puerta y da con qué reclamar. ¿Eso es nada?'),
      si('Que la ley llega antes que el cambio en la vida diaria'),
      no('Que mejor debieron hacer un partido', 'Un partido busca gobernar. El reto aquí es otro: que la práctica alcance a la ley.'),
    ], bien: 'Caminos para dejar de ser colonia, gente organizada y leyes que se demoran en cumplirse.' },
    nota: 'Se cuentan pocos casos de descolonización y de movimientos; cada uno tuvo muchos más actores y matices.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-1.js
// Clase con tutor de icf-sc-participacion-1 (democracia representativa y participativa, mecanismos de participación, revocatoria y consulta).
// Antes de cada explicación va una predicción con casos del barrio y del municipio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-1'] = {
    saludo: 'Hoy vas a ver que participar no es solo votar por alguien: también se puede decidir, proponer y hasta retirar a un alcalde. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Los habitantes de un pueblo votan para escoger el nombre nuevo de su plaza. ¿Qué están haciendo?', [
        no('Eligiendo a alguien que decida por ellos', 'Fíjate en lo que marcan en el voto: ¿un nombre de persona o el nombre de la plaza?'),
        si('Decidiendo el asunto directamente'),
        no('Nada: solo el alcalde decide', 'Si la decisión sale de sus votos, ellos sí participan. ¿Quién decide aquí?'),
      ], 'Participar tiene dos caras.'),
      2: q('Votas por un concejal y él decide en el concejo durante cuatro años. ¿Qué clase de democracia es esa?', [
        no('Participativa', 'Votaste, sí, pero ¿quién decide después cada asunto?'),
        si('Representativa'),
        no('Ninguna: votar no es democracia', 'Votar es la forma más conocida de democracia. Falta saber de cuál clase.'),
      ], 'Elegir a quien decide o decidir tú.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan para aprobar o rechazar una **norma**. ¿Qué mecanismo es?', opciones: [
          no('Plebiscito', 'El plebiscito apoya o rechaza una decisión del presidente. Aquí se vota una norma.'),
          si('Referendo'),
          no('Cabildo abierto', 'En el cabildo se conversa con el concejo. No se vota una norma.'),
        ], bien: 'Cada mecanismo tiene su uso.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una caja de herramientas otra vez: si es una norma, referendo; si es lo que decidió el presidente, plebiscito; si es un tema, consulta; si es para hablar, cabildo; si traes la norma con firmas, iniciativa.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'En cada caso pregúntate qué se pone en manos de la gente: ¿una norma, una decisión del presidente, un asunto o una conversación?' }] },
      6: q('Los ciudadanos están molestos con el presidente. ¿Pueden revocarle el mandato?', [
        no('Sí, como a cualquier elegido', 'La revocatoria tiene condiciones. ¿A qué cargos alcanza?'),
        si('No: la revocatoria es para alcaldes y gobernadores'),
        no('Sí, si lleva más de un año', 'El año es una condición, pero antes está otra: ¿a quién se le puede aplicar?'),
      ], 'Retirar del cargo tiene reglas.'),
      7: { pistas: ['Primero mira el cargo: solo alcaldes y gobernadores pueden ser revocados.', 'Luego revisa el tiempo: ¿ya pasó un año desde que empezó?'] },
      8: {
        antes: [{ elige: 'En una consulta popular el Sí sacó el 90 %, pero votaron muy pocas personas. ¿Obliga?', opciones: [
          no('Sí: ganó con mucha ventaja', 'Ganar es una condición. ¿Hay otra sobre cuánta gente votó?'),
          si('No, si no votó el mínimo de personas'),
          no('Sí, si el alcalde la aceptó', 'Lo que la vuelve obligatoria son los votos, no el gusto del alcalde.'),
        ], bien: 'Ganar no siempre basta.' }],
        despues: [{ vamos: 8, otra: 'Es como una reunión de padres: para que lo decidido valga, no basta que todos los presentes estén de acuerdo; tiene que llegar un mínimo de padres.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos cuentas: primero, el tercio de los inscritos (divide entre 3). Segundo, la mitad de los que votaron. Compara cada una.' }], pistas: ['El tercio de 12 000 es el mínimo de votantes. ¿Votaron más o menos?', 'Ahora mira si 3 000 pasa de la mitad de los que votaron.'] },
      10: q('Unos jóvenes quieren que el concejo discuta en público la falta de parques. ¿Qué mecanismo les sirve?', [
        no('Revocatoria del alcalde', 'Ellos quieren discutir, no sacar a nadie. ¿Qué mecanismo es para hablar?'),
        si('Cabildo abierto'),
        no('Plebiscito', 'El plebiscito lo convoca el presidente. Aquí son jóvenes ante el concejo.'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo: proponen un acuerdo y reúnen firmas. ¿Qué mecanismo es presentar una norma?' }] },
    },
    final: { elige: 'Para cerrar: un municipio tiene 9 000 inscritos; en una consulta votan 2 500 y el Sí saca 2 000. ¿Obliga?', opciones: [
      no('Sí: el Sí sacó más de la mitad', 'Ganó, sí. Pero revisa el mínimo de votantes: ¿cuánto es un tercio de 9 000?'),
      si('No: no votó un tercio de los inscritos'),
      no('Sí, porque votaron más de 2 000', 'El mínimo no es 2 000. Saca el tercio de los inscritos.'),
    ], bien: 'Mecanismo correcto, condiciones cumplidas: así se participa.' },
    nota: 'Se simplificó: cada mecanismo tiene más requisitos (firmas, plazos, quién lo convoca) que dice la ley de participación.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-2.js
// Clase con tutor de icf-sc-participacion-2 (control: Contraloría, Procuraduría, Fiscalía, Ministerio Público y veedurías).
// Antes de cada explicación va una predicción con casos cotidianos (la vaca del paseo, una obra a medias, una EPS).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-2'] = {
    saludo: 'Hoy vas a descubrir quién vigila lo que es de todos: el dinero, la conducta de los funcionarios y los delitos. Y qué puedes hacer tú. Yo pregunto primero.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un paseo, todos ponen plata para la comida: una «vaca». ¿Qué es lo más natural que quieran saber?', [
        no('Quién cocina mejor', 'Eso es un gusto. La plata es de todos: ¿qué pregunta harías sobre ella?'),
        si('En qué se gastó la plata'),
        no('Nada: el que la guardó decide', 'Si la puso cada uno, ¿no tienen derecho a ver las cuentas?'),
      ], 'Con lo público pasa igual.'),
      2: {
        antes: [{ elige: 'Un funcionario se quedó con plata de una obra. ¿Cuántas preguntas distintas abre esa falta?', opciones: [
          no('Una sola: si se robó la plata', 'Piensa en tres cosas: la plata perdida, cómo se portó como funcionario y si cometió un delito.'),
          si('Tres: el dinero, la conducta y el delito'),
          no('Ninguna, si devuelve la plata', 'Devolver ayuda con el dinero, pero ¿borra cómo se portó o el delito?'),
        ], bien: 'Cada pregunta tiene su entidad.' }],
        despues: [{ vamos: 2, otra: 'Piensa en un jugador que golpea a otro: el árbitro lo expulsa, la liga lo sanciona y, si hubo lesión grave, puede ir a un juez. Tres preguntas, tres respuestas.' }],
      },
      4: q('La Fiscalía investiga delitos. ¿Es un organismo de control?', [
        no('Sí, porque investiga', 'Investigar delitos no es vigilar el gasto ni la conducta. ¿A qué rama pertenece?'),
        si('No: es de la rama judicial'),
        no('Sí, es igual a la Contraloría', 'La Contraloría sigue el dinero. La Fiscalía persigue delitos y está en otra parte del Estado.'),
      ], 'No todos son de control.'),
      5: { antes: [{ solo: 'cero', di: 'Los de control son la Contraloría y el Ministerio Público: Procuraduría, Defensoría y personerías. Lo demás es de una rama.' }] },
      6: q('Unos vecinos forman una veeduría para mirar la obra del parque. ¿Pueden multar al contratista?', [
        no('Sí, si encuentran fallas', 'Encontrar fallas les permite algo, pero no castigar. ¿Quién puede sancionar?'),
        si('No: pueden mirar y denunciar, no castigar'),
        no('Sí, porque son ciudadanos', 'Ser ciudadano da derecho a vigilar, no a poner multas.'),
      ], 'Los ojos de la gente.'),
      8: {
        antes: [{ elige: 'La Procuraduría ya destituyó a un funcionario por un contrato amañado. ¿Puede igual ir a juicio por delito?', opciones: [
          no('No: ya lo castigaron una vez', 'La destitución respondió a su conducta. ¿Respondió también si hubo delito?'),
          si('Sí: cada sanción responde algo distinto'),
          no('Solo si la Procuraduría lo pide', 'La Fiscalía actúa por su cuenta cuando hay un posible delito.'),
        ], bien: 'Una falta, varias sanciones.' }],
        despues: [{ vamos: 8, otra: 'Es como dañar el carro de un vecino: te pueden castigar en casa, el seguro te cobra el arreglo y, si fue a propósito, la ley también actúa. Una cosa no borra la otra.' }],
      },
      9: { pistas: ['La destitución responde a cómo se portó como funcionario.', 'Si además hubo delito, otra entidad hace esa otra pregunta.'] },
      10: q('Un hospital público pagó ambulancias que nunca llegaron. ¿Quién revisa ese gasto?', [
        no('La Defensoría del Pueblo', 'Ella acompaña cuando se tocan derechos. Aquí la pregunta es por el gasto.'),
        si('La Contraloría'),
        no('El Congreso', 'El Congreso hace leyes. ¿Revisa un contrato de un hospital?'),
      ], 'Así lo pregunta el examen.'),
      12: { antes: [{ solo: 'cero', di: 'Lee bien: no se perdió dinero y no hay delito a la vista. Lo que se discute es cómo se porta la funcionaria.' }] },
    },
    final: { elige: 'Para cerrar: una veeduría descubre que un alcalde pagó una calle que no existe. ¿Cómo sigue el caso?', opciones: [
      no('La veeduría lo multa y lo destituye', 'Ella mira y denuncia. ¿Puede castigar?'),
      si('Denuncia y cada entidad investiga su pregunta: dinero, conducta y delito'),
      no('Solo la Contraloría actúa y las demás esperan', 'Una pregunta no reemplaza a las otras. ¿Quién mira la conducta y quién el delito?'),
    ], bien: 'La gente mira, el Estado sanciona: así se cuida lo de todos.' },
    nota: 'Se simplificó: cada entidad tiene más funciones y procedimientos; aquí está la pregunta principal de cada una.',
  };
})();
;
//#archivo js/tutor-icf-sc-participacion-3.js
// Clase con tutor de icf-sc-participacion-3 (la Constitución como regla mayor y sus tres caminos de reforma).
// Antes de cada explicación va una predicción con casos cotidianos (el reglamento de un conjunto, una norma del concejo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-3'] = {
    saludo: 'Hoy vas a entender por qué la Constitución manda sobre todas las normas y por qué cambiarla cuesta tanto. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un conjunto de casas, un vecino quiere cambiar el reglamento a su gusto. ¿Puede hacerlo solo?', [
        no('Sí, si es el dueño más antiguo', 'La antigüedad no le da el poder de cambiar las reglas de todos. ¿Quién debería decidir?'),
        si('No: se necesita una asamblea y más votos'),
        no('Sí, si avisa antes', 'Avisar no es lo mismo que decidir entre todos. ¿Qué piden las reglas importantes?'),
      ], 'Con la Constitución pasa igual, pero más exigente.'),
      2: q('Un concejo aprueba una norma que choca con la Constitución. ¿Qué pasa con esa norma?', [
        no('Vale, porque es más reciente', 'Que sea nueva no la pone más arriba. ¿Quién está en el escalón más alto?'),
        si('No vale'),
        no('Vale solo en ese municipio', 'Ningún territorio está por fuera de la regla mayor. ¿Puede una norma de abajo contradecirla?'),
      ], 'Las normas tienen escalones.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan directamente un texto que cambia un artículo de la Constitución. ¿Qué camino es?', opciones: [
          no('Acto legislativo', 'Ese camino se recorre en el Congreso. Aquí vota la gente.'),
          si('Referendo'),
          no('Asamblea constituyente', 'En la asamblea deciden miembros elegidos para eso. Aquí la gente vota el texto mismo.'),
        ], bien: 'Tres caminos para reformarla.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cambiar las reglas de un torneo: las puede cambiar el comité tras varias reuniones, todos los equipos votando una propuesta, o un grupo elegido solo para reescribirlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada caso, mira quién discute o quién vota: ¿el Congreso, toda la gente o unos miembros elegidos para eso?' }] },
      6: q('¿Para qué sirve que cambiar la Constitución sea lento y difícil?', [
        no('Para que nunca se pueda cambiar', 'Sí se puede: hay tres caminos. La dificultad tiene otro fin.'),
        si('Para proteger a quien hoy es minoría'),
        no('Para que los congresistas trabajen más', 'El trabajo no es el objetivo. Piensa en una mayoría que cambia de un año a otro.'),
      ], 'La lentitud tiene un para qué.'),
      8: {
        antes: [{ elige: 'Un acto legislativo para reformar la Constitución, ¿cuántos debates necesita en el Congreso?', opciones: [
          no('Uno, si hay muchos votos', 'Muchos votos no reemplazan los pasos. Una reforma pide más que una ley.'),
          no('Cuatro, como una ley', 'Una ley ordinaria pide cuatro. La Constitución exige el doble.'),
          si('Ocho'),
        ], bien: 'Los pasos y el límite.' }],
        despues: [{ vamos: 8, otra: 'Es como cambiar los cimientos de una casa: puedes cambiar ventanas y pisos con permisos, pero no tumbar las columnas que la sostienen. Reformar no es reemplazar los pilares.' }],
      },
      9: { pistas: ['Recuerda cuántos debates pide un acto legislativo.', 'Piensa en quién revisa si el camino de la reforma se respetó.'] },
      10: q('¿Qué argumento apoya mejor que reformar la Constitución sea difícil?', [
        no('Que nunca se puede cambiar', 'Eso es falso: hay tres caminos. Un argumento no puede apoyarse en algo falso.'),
        si('Que protege los derechos de quien hoy es minoría'),
        no('Que todo cambio es malo', 'El «todo» generaliza sin datos. ¿Explica el porqué?'),
      ], 'Así lo pregunta el examen.'),
      11: { antes: [{ solo: 'cero', di: 'En un referendo vota la gente, pero antes alguien debe aprobar que se lleve a las urnas: el Congreso, con una ley.' }] },
    },
    final: { elige: 'Para cerrar: una mayoría en el Congreso quiere, en un solo debate, quitar la división del poder. ¿Qué pasa?', opciones: [
      no('Se puede: tienen la mayoría', 'Los votos no saltan los pasos ni los límites. ¿Cuántos debates y qué se puede tocar?'),
      si('No vale: faltan debates y no se puede sustituir un pilar'),
      no('Vale si después lo firma el presidente', 'La firma no arregla un camino mal hecho. ¿Quién revisa el procedimiento?'),
    ], bien: 'Regla mayor, tres caminos exigentes y un límite: ya lo tienes.' },
    nota: 'Se simplificó: los tres caminos tienen más requisitos (mayorías, firmas, umbrales) y la doctrina de la sustitución tiene matices.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-1.js
// Clase con tutor de icf-sc-perspectivas-1 (conflicto, actores, posición e interés, el actor ausente).
// Antes de cada explicación va una predicción con casos del barrio (un lote, una discoteca, una mina, una vereda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-1'] = {
    saludo: 'Hoy vas a aprender a mirar un conflicto como lo mira un buen mediador: quién está, qué pide, para qué lo pide y quién falta. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el barrio hay un lote vacío. Unos lo quieren como parque y otros como parqueadero. Nadie ha peleado todavía. ¿Ya hay un conflicto?', [
        no('No: un conflicto es cuando hay pelea', 'Los golpes son solo una forma de mostrarlo. ¿Caben el parque y el parqueadero a la vez en el mismo lote?'),
        si('Sí: lo que quieren unos no cabe con lo que quieren otros'),
        no('No: solo cuando la alcaldía se mete', 'La alcaldía puede decidir, pero el choque ya existe antes. ¿Qué pasa si los dos grupos insisten?'),
      ], 'Mira cómo se arma la tabla de un conflicto.'),
      2: q('Unos vecinos gritan: «¡Que cierren la discoteca!». ¿Qué es lo que de verdad buscan?', [
        no('Que el dueño pierda su negocio', 'Eso sería ir contra alguien. Pregúntales para qué la quieren cerrada: ¿qué les quita el ruido de noche?'),
        si('Poder dormir tranquilos'),
        no('Que abran otra discoteca más lejos', 'Eso es otra petición, no la razón de fondo. ¿Qué necesitan ellos cada noche?'),
      ], 'Lo que se pide y para qué se pide son dos cosas distintas.'),
      4: {
        antes: [{ elige: 'Una mina quiere entrar a un pueblo. ¿Cuántos lados crees que tiene ese conflicto?', opciones: [
          no('Dos: la mina y el pueblo', 'El pueblo no es una sola voz. ¿El agricultor y el transportador ganan o pierden lo mismo con la mina?'),
          si('Varios, y algunos ni siquiera están en la mesa'),
          no('Uno: la alcaldía decide y ya', 'Quien decide también es un actor, con su propio interés. ¿Y los que ganan o pierden no cuentan?'),
        ], bien: 'Mira cuántos aparecen.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el paseo del curso: quien organiza, quien paga, el conductor del bus y el profe que da permiso. Todos cuentan, aunque solo dos discutan en voz alta.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate de cada actor qué hace en el mercado: ¿compra, vende u ordena el paso de los carros? Lo que hace te dice lo que quiere.' }] },
      6: q('Una bióloga y un hotelero se oponen a talar un bosque. ¿Piensan igual?', [
        no('Sí: están del mismo lado', 'Estar del mismo lado no dice por qué. ¿Qué gana cada uno si el bosque se queda en pie?'),
        si('No: coinciden, pero por razones distintas'),
        no('No: uno de los dos finge', 'Nadie tiene que fingir para coincidir. Pregúntale a cada uno para qué quiere el bosque.'),
      ], 'Y dentro de un mismo grupo también hay diferencias. Mira.'),
      8: {
        antes: [{ elige: 'Una minera quiere sacar material cerca del río donde pescan. La alcaldía organiza la reunión. ¿La alcaldía es neutral?', opciones: [
          no('Sí: solo organiza la reunión', 'Organizar no le quita intereses. ¿Recibe algo la alcaldía si la mina empieza a trabajar?'),
          si('No del todo: también puede ganar con la mina'),
          no('No: está del lado de los pescadores', 'Mira qué le entra a la alcaldía si la mina trabaja. ¿Eso la acerca a quienes necesitan el río limpio?'),
        ], bien: 'Llenemos la tabla con los cuatro actores.' }],
        despues: [{ vamos: 8, otra: 'Es como un árbitro que también apostó al partido: dice ser neutral, pero algo gana con un resultado. Y siempre mira quién se quedó sin silla en la mesa.' }],
      },
      9: {
        antes: [{ solo: 'cero', di: 'Para hallar al ausente, haz la lista de todos a quienes les cambia la vida con la decisión y luego tacha a los que estaban en la reunión.' }],
        pistas: ['Piensa en un día normal con la jornada nueva: ¿a quién le toca reorganizarse además de profesores y directivos?', 'Busca a quien no trabaja en el colegio pero vive cada día las horas del colegio.'],
      },
      10: q('Quieren convertir una vereda cafetera en zona de turismo de aventura. ¿Qué actor tendría más razones para oponerse?', [
        no('Las agencias de turismo', 'Pregúntate qué ganan ellas con el cambio. ¿Alguien se opone a lo que le trae clientes?'),
        no('Todos los habitantes, sin excepción', '«Todos» borra diferencias: dentro de una vereda hay quien gana y quien pierde con el turismo.'),
        si('Quienes cultivan café allí'),
      ], 'Fíjate cómo se descartan las otras opciones.'),
      11: { pistas: ['Arma la tabla: ¿quién pierde con la norma y quién gana con ella?', 'El choque está entre quien se gana la vida en el andén y quien solo quiere pasar por él.'] },
    },
    final: { elige: 'Para cerrar: en un conjunto quieren prohibir las mascotas en las zonas comunes. Una señora dice: «Mi perro es mi única compañía». ¿Qué ayuda más a buscar una salida?', opciones: [
      no('Ver quién grita más en la asamblea', 'El volumen no dice quién gana o pierde. ¿Qué pide cada uno y para qué?'),
      si('Separar lo que pide cada uno de para qué lo pide, y ver a quién falta oír'),
      no('Votar ya, sin hablar', 'Votar sin entender deja intereses por fuera. ¿Qué necesita la señora en el fondo?'),
    ], bien: 'Actor, qué quiere y por qué: con esa tabla ves el conflicto entero.' },
    nota: 'Los casos son inventados y cortos. En la vida real un conflicto tiene más actores y matices de los que caben en una tabla de tres columnas.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-2.js
// Clase con tutor de icf-sc-perspectivas-2 (cosmovisión, prejuicio, motivos de una acción, supuestos escondidos).
// Antes de cada explicación va una predicción con casos cotidianos (un río, un cerro, un barrio, una tienda).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-2'] = {
    saludo: 'Hoy vas a descubrir las gafas con las que cada quien mira el mundo, y a cazar un prejuicio aunque venga disfrazado de dato. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una ingeniera y una comunidad indígena miran el mismo río. ¿Ven lo mismo?', [
        no('Sí: un río es un río', 'El agua es la misma, pero ¿le dan el mismo valor? Piensa qué querría hacer cada una con él.'),
        si('No: cada una lo mira desde lo que valora'),
        no('No: una de las dos está equivocada', 'Mirar distinto no es equivocarse. ¿Hay una sola manera correcta de valorar un río?'),
      ], 'Mira de dónde sale esa diferencia.'),
      2: q('Un geólogo, una comunidad y un alpinista miran el mismo cerro y lo ven distinto. ¿De dónde sale esa diferencia?', [
        no('De qué tan bien ve cada uno', 'No es cosa de vista: los tres ven las mismas rocas. ¿Qué traen ellos en la cabeza?'),
        si('De lo que cada uno cree, hace y ha vivido'),
        no('De cuánta plata tiene cada uno', 'Al alpinista el cerro no le da plata y aun así lo valora. ¿Qué otra cosa moldea su mirada?'),
      ]),
      4: {
        antes: [{ elige: '¿Cuál es un prejuicio? A: «Los de ese barrio son peligrosos». B: «Juan, de ese barrio, robó». C: «En ese barrio hubo dos robos este año».', opciones: [
          no('La B, porque habla de un robo', 'Habla de una persona y de un hecho concreto. ¿Juzga a alguien más que a Juan?'),
          si('La A'),
          no('La C, porque le da mala fama al barrio', 'Un conteo se puede revisar. Busca la frase que no trae ningún dato y habla de todos.'),
        ], bien: 'Mira cómo se separan las tres.' }],
        despues: [{ vamos: 4, otra: 'Piensa en el profe que, sin conocerte, dice «los de once no estudian». No te ha visto estudiar: te juzgó por el grupo. Eso es un prejuicio.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Hazle a cada frase una pregunta: ¿juzga a todo un grupo o cuenta algo que se puede revisar? Las que juzgan a todos son las que buscas.' }] },
      6: q('Tres personas siembran árboles. ¿Tienen que tener el mismo motivo?', [
        no('Sí: si hacen lo mismo, piensan lo mismo', 'Tres personas madrugan: una por el trabajo, otra por el gimnasio, otra por el trancón. ¿Hacer lo mismo dice por qué?'),
        si('No: la misma acción puede tener motivos distintos'),
        no('Sí: todos lo hacen por el ambiente', 'Ese motivo lo supones tú. ¿Y si a alguno le dan un beneficio por sembrar?'),
      ]),
      8: {
        antes: [{ elige: 'Alguien dice: «Conozco tres vecinos de ese barrio que no pagan sus deudas; allá nadie paga». ¿Qué falla?', opciones: [
          no('Nada: trae casos reales', 'Que los casos sean ciertos no basta. ¿Cuántos vecinos tiene un barrio y cuántos casos trae él?'),
          si('Salta de unos pocos casos a todo el barrio'),
          no('Que se inventó los casos', 'Supón que los tres casos son verdad. Aun así, ¿qué no puede concluir con ellos?'),
        ], bien: 'Así se disfraza un prejuicio de dato.' }],
        despues: [{ vamos: 8, otra: 'Es como probar una uva verde y decir que todo el racimo está verde: la uva es real, pero el salto a todo el racimo no tiene base.' }],
      },
      10: q('Frase: «Para qué un colegio en la vereda, si los campesinos no quieren estudiar». ¿Qué da por cierto sin decirlo?', [
        no('Que el colegio cuesta mucho', 'La frase no habla de plata. ¿Qué cree sobre las personas de la vereda?'),
        si('Algo sobre todo un grupo, sin haberle preguntado'),
        no('Que en la vereda no hay profesores', 'Ese dato no está en la frase. Busca lo que ella necesita creer para sonar lógica.'),
      ], 'Mira cómo caen las demás opciones.'),
      11: { pistas: ['Una buena crítica no responde con otro grupo juzgado.', 'Busca la opción que habla del error de juzgar al grupo, no de quién es mejor o peor.'] },
    },
    final: { elige: 'Para cerrar: un tendero dice: «A los estudiantes no les fío: a uno le fié y nunca me pagó». ¿Qué le dirías?', opciones: [
      no('Que tiene razón: tuvo un caso real', 'El caso es real, pero ¿habla por todos los estudiantes del barrio?'),
      si('Que un caso no habla por todo un grupo'),
      no('Que los tenderos también son tramposos', 'Responder con otro grupo juzgado es caer en lo mismo. ¿Qué error comete él?'),
    ], bien: 'Lente, prejuicio y supuesto: ya sabes ver lo que una frase da por cierto.' },
    nota: 'Las frases son inventadas para practicar. Un dato real puede mostrar una tendencia de un grupo; lo que no vale es juzgar a cada persona por eso.',
  };
})();
;
//#archivo js/tutor-icf-sc-perspectivas-3.js
// Clase con tutor de icf-sc-perspectivas-3 (soluciones: a quién deja por fuera, viabilidad, cumplimiento, lo innegociable).
// Antes de cada explicación va una predicción con casos cotidianos (el televisor, el trancón, una vereda lejana, una cancha).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-3'] = {
    saludo: 'Hoy vas a evaluar salidas a un conflicto: a quién ayudan, si se pueden hacer y si alguien las va a cumplir. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Dos hermanos pelean cada noche por el control del televisor. ¿Qué salida crees que se cumple más?', [
        no('Que la mamá esconda el control', 'Así se acaba la pelea esa noche, pero nadie quedó de acuerdo. ¿Cuánto crees que dura?'),
        si('Turnos que acuerdan los dos y dejan escritos'),
        no('Que el mayor decida siempre', 'El menor no ganó nada. ¿Va a respetar eso o buscará cómo saltárselo?'),
      ], 'Mira qué tiene una salida que dura.'),
      2: q('Para bajar el trancón proponen un peaje en el centro. ¿A quién puede dejar por fuera?', [
        no('A nadie: menos carros es bueno para todos', 'Toda salida le cuesta algo a alguien. ¿A quién le duele más pagar cada vez que entra?'),
        si('A quien gana poco y necesita entrar en carro'),
        no('A quienes van en bus', 'Al que va en bus el peaje casi no le cobra. ¿Quién paga cada vez que pasa?'),
      ], 'Y cada salida tiene su propio costo. Mira.'),
      4: q('En unas veredas lejanas no hay atención médica. ¿Qué salida se puede hacer de verdad?', [
        no('Un hospital en cada vereda', 'Ayudaría mucho, sí. ¿Pero alcanza el dinero para construir y sostener todos esos hospitales?'),
        si('Una lancha ambulancia'),
        no('Un decreto que prohíba enfermarse', 'Escribirlo es fácil. ¿Alguien puede cumplir una orden así?'),
      ], 'Buena no es lo mismo que posible.'),
      6: {
        antes: [{ elige: 'En una cuadra quieren acabar con la basura en la acera. ¿Qué regla crees que se cumple más?', opciones: [
          no('La que llega impuesta desde arriba', 'Cuando una regla cae de arriba, mucha gente busca cómo esquivarla. ¿Tú la cuidarías?'),
          si('La que acordaron los vecinos y todos pueden ver si se cumple'),
          no('Cualquiera, si la multa es alta', 'Una multa que nadie cobra no asusta a nadie. ¿Qué hace que la gente cuide una regla?'),
        ], bien: 'Mira las tres reglas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en las reglas del grupo de chat del curso: las que propusieron todos se respetan; las que puso uno solo se rompen el primer día.' }],
      },
      8: {
        antes: [{ elige: 'Una vía pasaría por un sitio sagrado de un resguardo indígena. La empresa ofrece pagar bien. ¿Se arregla así?', opciones: [
          no('Sí: con buena plata todo se negocia', 'Para ellos ese sitio no tiene precio. ¿Venderías la tumba de tus abuelos?'),
          si('No: hay cosas que para ese grupo no se venden'),
          no('Sí, si el gobierno decide sin preguntarles', 'Decidir sin ellos choca con un derecho que tienen los pueblos étnicos en Colombia. ¿Recuerdas cuál?'),
        ], bien: 'Mira qué choca con qué.' }],
        despues: [{ vamos: 8, otra: 'Es como invitar a una familia vegetariana a un asado y ofrecerles plata para que coman carne: no arregla nada. Hay que buscar juntos un plato que todos puedan comer.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Algo innegociable es lo que un grupo no cambia ni por plata ni por comodidad. Busca la salida que no le deja ningún espacio a eso.' }] },
      10: q('Unos vecinos quieren dormir y unos jugadores usan de noche una cancha iluminada. ¿Qué propuesta aceptarían los dos?', [
        no('Cerrar la cancha para siempre', 'Los vecinos dormirían, sí. ¿Y qué ganan los jugadores con eso?'),
        no('Dejar jugar a cualquier hora', 'Los jugadores quedan felices. ¿Y quién duerme?'),
        si('Un horario acordado por los dos, con límite y revisión'),
      ], 'Mira por qué caen las demás.'),
      11: { pistas: ['Descarta primero las salidas que dejan a un grupo sin nada.', 'Entre las que quedan, ¿cuál tiene a alguien que lleve la cuenta de lo acordado?'] },
    },
    final: { elige: 'Para cerrar: en el colegio, los de once y los pequeños quieren la cancha en el descanso. ¿Qué salida tiene más chance de durar?', opciones: [
      no('Que el rector se la dé a los de once', 'Los pequeños quedan por fuera y no acordaron nada. ¿La van a respetar?'),
      si('Turnos que acuerdan los dos grupos, a la vista y con revisión'),
      no('Quitar la cancha para que nadie pelee', 'Se acaba la pelea, pero todos pierden. ¿Eso atiende a alguien?'),
    ], bien: 'A quién atiende, si se puede y si la acordaron: así se mide una salida.' },
    nota: 'La consulta previa es un derecho de los pueblos indígenas y afrocolombianos ante proyectos que los afectan; aquí se resume mucho cómo funciona.',
  };
})();
;
//#archivo js/tutor-icf-sc-sistemico-1.js
// Clase con tutor de icf-sc-sistemico-1 (causa y consecuencia, detonante y fondo, cadenas y círculos, juntas no es por).
// Antes de cada explicación va una predicción con casos del barrio (un río, un bombillo, una panadería, el precio del agua).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-1'] = {
    saludo: 'Hoy vas a seguir las flechas de un problema: qué lo dispara, qué lo venía preparando y qué trae después. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una fábrica bota residuos al río y, meses después, desaparecen los peces. ¿Qué es cada cosa?', [
        no('Los peces son la causa y los residuos la consecuencia', 'Mira el orden: ¿qué pasó primero y qué resultó de eso?'),
        si('Los residuos son la causa y la falta de peces, la consecuencia'),
        no('Las dos son causas', 'Una de las dos es lo que resultó. ¿Los peces desaparecieron solos o por algo?'),
      ], 'Como fichas de dominó: una tumba a la siguiente.'),
      2: q('Se fundió un bombillo de la cuadra y los vecinos protestaron. Llevaban un año sin alumbrado. ¿Por qué protestaron?', [
        no('Solo por el bombillo de ese día', 'Un bombillo se cambia en minutos. ¿Protestarías tanto si fuera la primera vez?'),
        si('Por algo que se venía acumulando; el bombillo fue la gota que rebosó'),
        no('Por gusto de protestar', 'Juzgar a los vecinos no explica nada. ¿Qué venía pasando en esa cuadra?'),
      ], 'Mira las capas del problema.'),
      4: {
        antes: [{ elige: 'Baja la venta de una panadería y despide a dos personas. ¿Qué puede pasar después?', opciones: [
          no('Nada más: ahí termina', 'Esas dos personas también compran en el barrio. ¿Qué cambia si se quedan sin sueldo?'),
          si('Ellas compran menos y las ventas bajan otra vez'),
          no('La panadería vende más porque gasta menos', 'Ahorrar en sueldos no trae clientes. ¿De dónde salen los clientes del barrio?'),
        ], bien: 'Sigue las flechas.' }],
        despues: [{ vamos: 4, otra: 'Es como un perro que se persigue la cola: cada vuelta lo lleva al mismo punto. Para frenarlo, basta con cambiar un punto del círculo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para ordenar una cadena, pregúntale a cada hecho: ¿qué tuvo que pasar antes para que esto ocurriera?' }] },
      6: q('En enero llegó una familia nueva al barrio y en enero subió el precio del agua. Alguien dice: «El agua subió por ellos». ¿Qué opinas?', [
        no('Tiene razón: pasó el mismo mes', 'Pasar juntas no prueba que una cause la otra. ¿Qué más pudo cambiar en enero?'),
        si('Falta revisar si subió también en otros lugares'),
        no('Tiene razón: los recién llegados gastan mucho', 'Eso es juzgar sin un dato. ¿Tiene la familia algo que ver con la tarifa?'),
      ], 'Mira el dato que lo resuelve.'),
      8: {
        antes: [{ elige: 'Cierran la única fábrica de un pueblo. ¿Cuál es la consecuencia más directa?', opciones: [
          no('Baja la matrícula del colegio', 'Puede pasar, pero mucho después. ¿Cuántos pasos hay entre el cierre y el colegio?'),
          si('Cien personas quedan sin empleo'),
          no('Las tiendas venden menos', 'Eso pasa porque antes pasó otra cosa. ¿Qué ocurre el mismo día del cierre?'),
        ], bien: 'Mira los eslabones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una piedra que cae al lago: la primera onda es pequeña y cercana; las lejanas llegan después y se mezclan con el viento. Cuanto más lejos, más cosas las mueven.' }],
      },
      9: { pistas: ['Busca lo que pasa el primer día, sin esperar a nada más.', 'Las otras consecuencias necesitan que antes ocurra algo en el medio.'] },
      10: q('Las inundaciones de una ciudad aumentaron tras diez años de tapar humedales y quebradas con cemento. Llueve igual que antes. ¿Cuál es la causa de fondo?', [
        no('La lluvia', 'La lluvia dispara cada inundación, pero llueve igual que antes. ¿Qué cambió?'),
        si('Ya no hay dónde guardar el agua'),
        no('Que la gente bota basura', 'El caso no da ningún dato sobre la basura. Busca lo que sí cambió en diez años.'),
      ], 'Mira cómo se descartan las otras.'),
    },
    final: { elige: 'Para cerrar: en un colegio, tras años sin arreglar los baños, un estudiante se resbala y los padres protestan. ¿Qué cambia de fondo el problema?', opciones: [
      no('Secar el piso ese día', 'Eso apaga el detonante, pero el problema sigue ahí. ¿Qué venía de años atrás?'),
      si('Arreglar los baños, que llevan años dañados'),
      no('Castigar al estudiante que se resbaló', 'Él no causó el daño. ¿Qué lo venía preparando?'),
    ], bien: 'Detonante, fondo y cadena: ya sabes seguir las flechas de un problema.' },
    nota: 'Los casos son inventados. En la vida real una consecuencia casi siempre tiene varias causas a la vez.',
  };
})();
;
//#archivo js/tutor-icf-sc-sistemico-2.js
// Clase con tutor de icf-sc-sistemico-2 (dimensiones de un problema, choques entre ellas, ceder y el paso del tiempo).
// Antes de cada explicación va una predicción con casos del día a día (una fábrica, las ventas en la acera, una veda, un páramo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-2'] = {
    saludo: 'Hoy vas a girar un problema como un dado y ver todas sus caras: dinero, naturaleza, costumbres, normas. Y a ver cuáles chocan. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una fábrica da empleo al pueblo, pero ensucia el río. ¿Es un problema económico o ambiental?', [
        no('Solo económico: lo importante es el empleo', 'Si miras solo el sueldo, ¿qué les pasa a los peces? Hay más de una cara.'),
        no('Solo ambiental: lo importante es el río', 'Si miras solo el agua, ¿qué les pasa a las familias que viven de la fábrica?'),
        si('Las dos cosas a la vez, y quizá más'),
      ], 'Mira las caras del dado.'),
      2: q('Un proyecto da empleo, seca un humedal, tapa un camino sagrado y no tiene un permiso. ¿Cuántas dimensiones toca?', [
        no('Una: la económica', 'El empleo es solo una cara. ¿Qué tienen que ver el humedal y el permiso con la plata?'),
        no('Dos: económica y ambiental', 'Vas bien, pero ¿y el camino sagrado? ¿Y el permiso que falta?'),
        si('Cuatro: económica, ambiental, cultural y legal'),
      ]),
      4: q('Prohíben vender en la acera. ¿Qué crees que pasa?', [
        no('Todos ganan: se camina mejor', 'Se camina mejor, sí. ¿Y las familias que vivían de esos puestos?'),
        si('Mejora el paso, pero muchas familias pierden su ingreso'),
        no('Nadie gana: es una mala medida', 'Algo sí mejora. ¿Quién camina más cómodo ahora?'),
      ], 'Eso es un choque entre dimensiones. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'Nombrar un choque es decir dos cosas: qué gana y qué se pierde. Busca la frase que diga las dos.' }] },
      6: {
        antes: [{ elige: 'Hay tres opciones para los puestos de la acera: prohibir todo, no tocar nada, o puestos por turnos con una franja libre. ¿Cuál dura más?', opciones: [
          no('Prohibir todo', 'Los peatones ganan, pero los vendedores lo pierden todo. ¿Lo van a aceptar?'),
          no('No tocar nada', 'Los vendedores siguen, pero la acera sigue tapada. ¿Qué dicen los peatones?'),
          si('Turnos y una franja libre'),
        ], bien: 'Mira qué cede cada opción.' }],
        despues: [{ vamos: 6, otra: 'Es como repartir la última pizza entre tres: nadie se come la mitad, pero todos comen algo y nadie se va bravo.' }],
      },
      8: {
        antes: [{ elige: 'Se prohíbe pescar en una ciénaga tres meses al año para que los peces se reproduzcan. ¿Los pescadores pierden?', opciones: [
          no('Sí, y pierden para siempre', 'Piensa qué pasa con los peces cuando los dejan crecer. ¿Habrá más o menos para pescar después?'),
          si('Pierden ahora, pero pueden ganar después'),
          no('No pierden nada', 'Esos tres meses no pueden pescar. ¿De qué viven mientras tanto?'),
        ], bien: 'Mira el tiempo como otra dimensión.' }],
        despues: [{ vamos: 8, otra: 'Es como guardar parte de tu mesada: hoy tienes menos para gastar, pero en unos meses te alcanza para algo grande. Y si alguien te ayuda mientras ahorras, mejor.' }],
      },
      10: q('Un municipio quiere hacer un aeropuerto en un páramo para traer turistas. ¿Qué dimensiones chocan?', [
        no('La política: quién decide', 'Quién decide importa, pero no es lo que choca aquí. ¿Qué gana y qué se pierde?'),
        no('Ninguna: todos ganan con turistas', 'El caso muestra algo que se pierde. ¿Qué da un páramo?'),
        si('La económica y la ambiental'),
      ], 'Mira por qué caen las otras.'),
      11: { pistas: ['Pregúntate qué se pierde que no se puede volver a comprar.', 'Las casas viejas guardan la historia del barrio. ¿Qué dimensión cuida eso?'] },
    },
    final: { elige: 'Para cerrar: una ciudad quiere un relleno sanitario cerca de una vereda. Da empleo, pero huele y afecta el agua. ¿Qué propuesta atiende más dimensiones?', opciones: [
      no('Hacerlo igual: el empleo es lo primero', 'Atiende lo económico, pero ¿y el agua y la gente de la vereda?'),
      no('No hacer nada y dejar la basura donde está', 'Eso no resuelve dónde va la basura. ¿Quién gana con eso?'),
      si('Hacerlo con control del agua, empleo para la vereda y revisión cada año'),
    ], bien: 'Caras, choques, tiempo y ceder: así se mira un problema completo.' },
    nota: 'Hay otras formas de nombrar las dimensiones; aquí se usan seis: económica, ambiental, social, cultural, legal y política.',
  };
})();
;
//#archivo js/tutor-icf-sc-sistemico-3.js
// Clase con tutor de icf-sc-sistemico-3 (intervenir, efectos no buscados, a quién le pesa, medir y corregir).
// Antes de cada explicación va una predicción con medidas cotidianas (ratas, citas médicas, multas, un jardín infantil).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-3'] = {
    saludo: 'Hoy vas a pensar como quien diseña una medida: qué busca, cómo se acomodará la gente, a quién le pesa y cómo saber si sirvió. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Para bajar el trancón ponen pico y placa. ¿Qué crees que hace la gente?', [
        no('Obedece y ya: menos carros', 'La gente no se queda quieta ante una regla. ¿Qué harías tú si no pudieras sacar el carro ciertos días?'),
        si('Busca cómo acomodarse: otro horario, otro carro, otro camino'),
        no('Nada: las reglas no cambian lo que la gente hace', 'Si no cambiaran nada, nadie haría leyes. ¿Cambia algo en tu casa cuando hay pico y placa?'),
      ], 'Mira qué es intervenir.'),
      2: {
        antes: [{ elige: 'Una ciudad paga por cada rata muerta que le lleven. Al principio bajan las ratas. ¿Qué puede pasar después?', opciones: [
          no('Se acaban las ratas para siempre', 'Piensa en quien vive de cobrar ese pago. ¿Le conviene que se acaben?'),
          si('Alguien empieza a criarlas para cobrar'),
          no('Nadie vuelve a cazar ratas', 'Mientras paguen, hay quien quiere cobrar. ¿Cómo conseguiría más ratas?'),
        ], bien: 'Mira cómo se acomoda alguien.' }],
        despues: [{ vamos: 2, otra: 'Es como apretar una bomba de agua: lo que hundes por un lado se infla por otro. La gente se acomoda a la regla, y no siempre como esperabas.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'El efecto no buscado es lo que nadie quería cuando se hizo la medida. Pregúntate: ¿para qué regalaron las bolsas?' }] },
      4: q('Una cita médica cuesta 50 mil pesos para todos. ¿La regla pesa igual para todos?', [
        no('Sí: el precio es el mismo', 'El número es el mismo. ¿Pero qué parte de su plata es para cada quien?'),
        si('No: a quien gana poco le cuesta mucho más'),
        no('Sí: en promedio todos pueden pagar', 'El promedio junta al que gana mucho con el que gana poco. ¿Qué esconde?'),
      ], 'Mira a Ana y a Luis.'),
      6: q('Meta: menos accidentes de tránsito. ¿Qué conviene medir?', [
        no('El número de multas', 'Más multas no quiere decir menos choques. ¿Qué mide de verdad la meta?'),
        si('Cuántos heridos hay cada mes'),
        no('Cuántos agentes salen a la calle', 'Eso mide lo que se hizo, no lo que se logró. ¿Qué se quería bajar?'),
      ], 'Y además hay que decidir cuándo corregir.'),
      8: {
        antes: [{ elige: 'Un jardín infantil empieza a multar a los padres que recogen tarde a los niños. ¿Qué crees que pasa?', opciones: [
          no('Todos llegan a tiempo', 'Piensa cómo cambia llegar tarde cuando se puede pagar por ello. ¿Sigue dando la misma pena?'),
          no('Nada cambia', 'La multa sí cambia algo en la cabeza de los padres. ¿Qué piensan ahora al llegar tarde?'),
          si('Llegan tarde más padres que antes'),
        ], bien: 'Mira por qué salió al revés.' }],
        despues: [{ vamos: 8, otra: 'Es como cobrar por pedir prestado un lápiz: antes daba pena pedirlo; ahora lo pagas y lo pides cada día. El cobro cambió el sentido de pedir.' }],
      },
      9: { pistas: ['Una de las opciones es justo lo que se buscaba: no es esa.', 'Piensa en alguien que antes entraba al parque y ahora no tiene con qué pagar.'] },
      10: q('Ponen un impuesto alto, solo a las gaseosas de botella grande, para que se tome menos. ¿Qué es lo más probable?', [
        no('Que nadie vuelva a tomar gaseosa', '«Nadie» casi nunca es verdad. ¿Qué otra gaseosa sigue barata?'),
        si('Que la gente se pase a la botella pequeña'),
        no('Que desaparezcan las botellas grandes', 'Un impuesto encarece, pero no borra un producto. ¿Por dónde se escapa la gente?'),
      ], 'Mira por qué caen las demás.'),
    },
    final: { elige: 'Para cerrar: para que los estudiantes lean más, un colegio da un punto por cada libro reportado como leído. ¿Qué es lo más probable?', opciones: [
      no('Que todos lean mucho más y mejor', 'Piensa en cómo se acomoda alguien que quiere el punto sin leer. ¿Quién revisa?'),
      si('Que algunos reporten libros que no leyeron'),
      no('Que nadie reporte ningún libro', 'Hay un premio de por medio. ¿Por qué nadie lo querría?'),
    ], bien: 'Meta, acomodo, a quién le pesa y cómo medir: así se piensa una medida.' },
    nota: 'El caso del jardín infantil se parece a un experimento real que se ha estudiado; los demás son inventados.',
  };
})();
