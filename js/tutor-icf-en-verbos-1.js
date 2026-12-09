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
