// Clase con tutor de icf-en-base-1 (to be: am, is, are; pronombres, posesivos, negar y preguntar). Antes de cada explicación
// el estudiante predice; los errores son los de un hispanohablante (quitar el sujeto, «have» para la edad, «parents» = parientes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-1'] = {
    saludo: 'Hoy vas a armar tus primeras oraciones en inglés: quién es quién, «am», «is» y «are», negar y preguntar. Yo pregunto primero y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 15] },
    pasos: {
      0: q('En español decimos «soy Diego» sin nombrar a nadie más. ¿Crees que en inglés se puede decir solo «am Diego»?', [
        no('Sí, igual que en español', 'En español el «soy» ya te dice que eres tú. ¿El inglés cambia tanto el verbo según la persona?'),
        si('No, hay que decir quién: «I am Diego»'),
        no('Sí, pero solo en preguntas', 'Las preguntas no tienen nada especial aquí. Piensa en si el verbo inglés, solo, dice quién habla.'),
      ], 'Mira cómo se arma el saludo.'),
      1: q('En «Diego is happy», ¿cuál palabra dice de quién se habla?', [
        no('«happy»', 'Esa palabra cuenta cómo está alguien. Pregúntate: ¿quién está así?'),
        si('«Diego»'),
        no('«is»', 'Esa palabra une las otras dos, como un puente. ¿Qué hay al comienzo del puente?'),
      ], 'A eso se le llama sujeto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Truco: el sujeto casi siempre va **al comienzo** de la oración en inglés, antes del verbo.' }] },
      3: q('Si «boy» es muchacho, ¿cómo crees que se dice «dos muchachos»?', [
        no('«two boy»', 'Con el número basta en algunos idiomas, pero en español decimos «muchachos». ¿El inglés marcará también el plural?'),
        si('«two boys»'),
        no('«two boyes»', 'Casi, pero la mayoría de palabras inglesas no agregan una «e» extra. Fíjate en cómo termina «boy».'),
      ]),
      4: q('«My parents are at home.» ¿Quiénes están en casa?', [
        no('Mis parientes: tíos, primos…', '«Parents» se parece a «parientes», pero es un falso amigo: suena igual y dice otra cosa. ¿Quiénes son los dos más cercanos?'),
        si('Mi mamá y mi papá'),
        no('Mis padrinos', 'No hay nada de bautizo aquí. Piensa en las dos personas que más te cuidan en la casa.'),
      ], 'Ojo con esa palabra. Mira la familia.'),
      5: { pistas: ['Una de las palabras es un falso amigo: no es lo que parece en español.', 'Piensa en quién te enseña en el colegio y en quién vive contigo.'] },
      7: q('Hablas de tu mamá y no quieres repetir «my mother». ¿Qué palabra usas?', [
        no('«he»', 'Esa palabra es para un hombre. ¿Tu mamá es hombre o mujer?'),
        no('«it»', 'Esa se usa para una cosa o un animal. Tu mamá es una persona.'),
        si('«she»'),
      ], 'Mira toda la familia de pronombres.'),
      8: { antes: [{ solo: 'cero', di: 'Hazte dos preguntas: ¿es una persona o varias? Si es una, ¿es hombre o mujer?' }] },
      10: {
        antes: [{ elige: '«Pablo and I» son Pablo y yo. ¿Qué pronombre los reemplaza?', opciones: [
          no('«they»', 'Esa palabra es para varios en los que tú no estás. ¿Estás tú en el grupo?'),
          si('«we»'),
          no('«he»', 'Pablo es uno, pero ahí también estás tú. ¿Cuántos son en total?'),
        ], bien: 'Mira las dos preguntas que lo deciden.' }],
        despues: [{ vamos: 10, otra: 'Piénsalo como una lista de asistencia: si en la foto estás tú con otros, es «we»; si estás mirando la foto de otros, es «they».' }],
      },
      11: q('«The book» es el libro. ¿Qué pronombre le toca a una sola cosa?', [
        no('«he», porque «libro» es masculino', 'En español los objetos tienen género, pero en inglés no. ¿Un libro es hombre?'),
        si('«it»'),
        no('«they»', 'Ese es para varios. ¿Cuántos libros hay?'),
      ]),
      12: { pistas: ['Para el lápiz piensa: ¿es persona o cosa?', 'Tus papás son dos personas: ¿cuál pronombre es para varios?'] },
      13: q('Para decir «tengo once años» en inglés, ¿qué verbo crees que se usa?', [
        no('«have», que es tener', 'En español la edad se «tiene», pero el inglés la dice como algo que eres. Piensa en «estoy» o «soy».'),
        si('El mismo verbo de ser o estar'),
        no('No lleva verbo', 'Toda oración en inglés necesita su verbo. ¿Cuál une a una persona con cómo es?'),
      ], 'En inglés la edad se «es». Mira.'),
      14: q('«I am at school today.» ¿Qué quiere decir?', [
        no('Soy del colegio hoy', 'El origen se dice con otra palabra, «from». Aquí «at» dice dónde estás.'),
        si('Estoy en el colegio hoy'),
        no('Voy al colegio hoy', 'No hay nada de moverse: «am» es ser o estar. ¿Dónde estás?'),
      ]),
      15: { pistas: ['«Years old» siempre habla de la edad, aunque no diga «have».'] },
      16: {
        antes: [{ elige: 'Con «I» va «am». ¿Qué forma crees que va con «she»?', opciones: [
          no('«am» también', 'Esa forma es solo para el yo. ¿Ella eres tú?'),
          si('«is»'),
          no('«are»', 'Esa es para varios. ¿Cuántas personas es «she»?'),
        ], bien: 'Mira la regla completa.' }],
        despues: [{ vamos: 16, otra: 'Como camisetas por talla: «am» es solo tuya, «is» le queda a uno solo que no eres tú, y «are» es la talla para el grupo (y para «you»).' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Recuerda la regla: yo, am; una persona o cosa, is; varios, «you» y «we», are.' }] },
      18: q('«Andrés and Julia ___ friends.» ¿Qué va en el hueco?', [
        no('«is», porque Julia está pegada al hueco', 'El verbo no mira solo la palabra de al lado: mira todo el sujeto. ¿Cuántos son?'),
        si('«are»'),
        no('«am»', 'Esa forma solo va con «I». ¿Estás tú en la oración?'),
      ], 'Primero el sujeto, luego contar, luego elegir.'),
      19: q('«My new teacher ___ ready.» Son tres palabras antes del hueco. ¿Qué va?', [
        no('«are», porque son tres palabras', 'Cuenta personas, no palabras. ¿Cuántos profesores hay?'),
        si('«is»'),
        no('«am»', 'Esa forma es solo con «I». ¿Quién está listo?'),
      ], 'Un truco: cambia el sujeto largo por un pronombre.'),
      20: { pistas: ['Cambia cada sujeto por he, she, it, we o they.'] },
      21: q('«My sisters are tall.» ¿Cómo crees que cambia «tall» si son varias?', [
        no('Se vuelve «talls»', 'En español decimos «altas», pero en inglés las palabras que describen no se ponen en plural.'),
        no('Se vuelve «tallas», en femenino', 'El inglés no marca femenino en esas palabras. ¿Cambiará entonces?'),
        si('No cambia: sigue «tall»'),
      ]),
      22: q('Alguien es «talkative». Por la palabra «talk», que es hablar, ¿cómo es?', [
        no('Callado', 'Eso es lo contrario. Si «talk» es hablar, ¿alguien «talkative» habla poco o mucho?'),
        si('Conversador, habla mucho'),
        no('Mentiroso', 'No dice nada de mentir. Solo mira la raíz «talk».'),
      ]),
      23: { pistas: ['Busca primero quién es el sujeto: «we», «she», «he» o «I».'] },
      24: q('«Julia is a nurse. She is at work.» ¿Quién está en el trabajo?', [
        no('Otra persona nueva', 'El pronombre casi nunca trae a alguien nuevo: señala a alguien que ya se nombró. ¿A quién?'),
        si('Julia'),
        no('No se puede saber', 'Mira la oración anterior: ¿hay una mujer nombrada?'),
      ], 'El pronombre mira hacia atrás.'),
      25: {
        antes: [{ elige: 'En un texto hay un señor, dos amigas y tu hermana. Luego dice «They are at the park». ¿Quiénes?', opciones: [
          no('El señor y tu hermana', 'Podrían ser dos, sí, pero el texto no los juntó. ¿Quiénes venían ya de a dos?'),
          si('Las dos amigas'),
          no('Tu hermana', 'Ella es una sola. ¿Para cuántos es «they»?'),
        ], bien: 'Mira cómo se descarta.' }],
        despues: [{ vamos: 25, otra: 'Es como un juego de adivinar: cada pronombre es una pista. «He» deja solo hombres; «they», grupos. Tacha los que no cumplen.' }],
      },
      26: { pistas: ['«They» pide varios: ¿quiénes van juntos?', 'Entre la señora y Andrés, ¿quién es mujer?'] },
      27: q('El libro es de tu hermano. ¿Cómo dices «su libro» (el de él)?', [
        no('«her book»', 'Esa es para una dueña mujer. ¿Tu hermano es mujer?'),
        si('«his book»'),
        no('«he book»', '«He» es el que hace algo, no el dueño. Para dueño hay otra palabra.'),
      ]),
      28: q('«Laura\'s bag.» ¿Qué crees que quiere decir?', [
        no('Laura es una maleta', 'El apóstrofo con «s» aquí no es el verbo. Mira qué tiene Laura.'),
        si('La maleta de Laura'),
        no('Las maletas de Laura', 'La «s» va pegada a Laura, no a «bag». ¿Cuántas maletas hay?'),
      ], 'En español el dueño va al final; en inglés va primero.'),
      29: { pistas: ['La primera palabra de cada grupo es el dueño.'] },
      30: q('¿Dónde crees que va el «not» en «He is at school» para negarla?', [
        no('Antes de todo: «Not he is…»', 'En español decimos «no está», pegado al verbo. ¿Dónde está el verbo aquí?'),
        no('Antes del verbo: «He not is…»', 'Eso es pensar en español, «él no está». En inglés el «not» se pone del otro lado del verbo.'),
        si('Después del verbo: «He is not…»'),
      ]),
      31: { pistas: ['La negación puede estar escondida en «n\'t».'] },
      32: q('«Window» se parece a una palabra de computador. ¿Qué es en un salón?', [
        no('Una pantalla', 'En el computador se llama así por los recuadros. ¿Qué cosa del salón es un recuadro por donde miras afuera?'),
        si('Una ventana'),
        no('Un pupitre', 'El pupitre es «desk». Piensa en lo que deja entrar la luz.'),
      ]),
      33: q('Te presentan a alguien: «This is my coach.» ¿Qué quiere decir?', [
        no('Este es mi carro', 'Se parece a «coche», pero es un falso amigo. ¿Qué persona te entrena?'),
        si('Este es mi entrenador'),
        no('Esta es mi casa', '«This is» presenta, sí, pero «coach» no es un lugar. Piensa en deportes.'),
      ]),
      34: q('«My favourite subject is art.» ¿Qué es «subject» aquí?', [
        no('Sujeto', 'Se parece a «sujeto», pero aquí hablamos del colegio. ¿Qué tienes en el horario?'),
        si('Materia'),
        no('Profesor', 'El profesor es «teacher». ¿Qué hay en el horario además de personas?'),
      ]),
      35: q('«The room is full of books.» ¿Qué dice?', [
        no('El cuarto no tiene libros', '«Full» no es vacío. Piensa en un vaso «full»: ¿tiene poco o mucho?'),
        si('El cuarto está lleno de libros'),
        no('El cuarto es de libros', '«Of» aquí va con «full»: juntas dicen cómo está el cuarto. ¿Cómo está?'),
      ]),
      36: { pistas: ['Una de las palabras dice debajo, otra cerca y otra presenta a alguien.'] },
      37: q('En español preguntamos «¿Tú eres…?» solo con la entonación. ¿Cómo crees que pregunta el inglés?', [
        no('Igual, solo con el signo: «You are…?»', 'El inglés no se fía solo del tono. Algo cambia de lugar en la oración.'),
        si('Pone el verbo primero: «Are you…?»'),
        no('Agrega «question» al final', 'No hay palabra extra. Mira el orden de las que ya están.'),
      ]),
      38: { pistas: ['Las preguntas empiezan con «Is» o «Are».'] },
      39: { antes: [{ solo: 'cero', di: 'Si te preguntan con «you», respondes hablando de ti, con «I». Si preguntan por tu hermana, ella es «she».' }] },
      40: {
        antes: [{ elige: '«Is Diego tall?» Diego sí es alto. ¿Cuál es la respuesta corta?', opciones: [
          no('«Yes, Diego is tall»', 'Es correcta pero larga. La respuesta corta no repite el nombre ni la descripción.'),
          si('«Yes, he is»'),
          no('«Yes, he\'s»', 'Esa forma pegada no puede quedar sola al final. ¿Qué pasa con la respuesta con «yes»?'),
        ], bien: 'Mira cómo se arma.' }],
        despues: [{ vamos: 40, otra: 'Es como el eco de la pregunta: devuelves el mismo verbo con el pronombre, sin repetir todo lo demás.' }],
      },
      41: q('«___ Rosa and Elena nurses?» ¿Cómo empieza la pregunta?', [
        no('«Is», porque Rosa va primero', 'No mires solo a Rosa: el sujeto es todo. ¿Cuántas son?'),
        si('«Are»'),
        no('«Am»', 'Esa forma es solo para «I». ¿Te preguntan por ti?'),
      ]),
      42: { pistas: ['Si la pregunta es sobre ti, tu respuesta empieza con «I».', 'Tus amigos son varios: el pronombre es «they».'] },
      43: { pistas: ['La pregunta empieza con el verbo.'] },
      44: q('«He is» dicho rápido se pega. ¿Cómo crees que se escribe?', [
        no('«Hes»', 'Falta una marca que diga que se quitó una letra. ¿Qué signo usa el inglés para eso?'),
        si('«He\'s»'),
        no('«H\'is»', 'Se quita la primera letra del verbo, no del pronombre. ¿Cuál se pierde?'),
      ]),
      45: { pistas: ['El apóstrofo está donde había letras: ¿cuáles faltan?'] },
      46: q('Lees «Is he a doctor? No, he isn\'t. He is a baker.» ¿Cuál oración dice que NO es médico?', [
        no('«Is he a doctor?»', 'Esa solo pregunta; todavía no afirma ni niega nada.'),
        si('«No, he isn\'t»'),
        no('«He is a baker»', 'Esa cuenta qué es. Por lógica no es médico, pero no lo niega.'),
      ]),
      47: { pistas: ['Busca una respuesta con «no» y lee la pregunta de antes.'] },
      48: {
        antes: [{ elige: 'Una presentación tiene cuatro párrafos. ¿Dónde miras para saber de quién habla cada uno?', opciones: [
          no('Al final de cada párrafo', 'A veces sirve, pero lo usual es que la persona se presente apenas empieza. ¿Dónde?'),
          si('Al comienzo de cada párrafo'),
          no('Hay que traducir todo el párrafo', 'No hace falta tanto. Busca solo el nombre o la palabra de persona, y suele estar en un lugar fijo.'),
        ], bien: 'Mira una presentación.' }],
      },
      49: { pistas: ['Busca una palabra de persona o de animal en cada párrafo.'] },
      50: {
        antes: [{ elige: 'El texto dice: «Mr. Rojas is a driver. He is at home today.» ¿Qué pasa con «He is not at work today»?', opciones: [
          no('Está escrita en el texto', 'Busca esas palabras: ¿aparece «at work»?'),
          si('Se deduce de lo que dice'),
          no('No aparece, no se sabe', 'Piensa: si hoy está en casa, ¿puede estar trabajando fuera?'),
        ], bien: 'Mira las tres clases de frases.' }],
        despues: [{ vamos: 50, otra: 'Como un detective: lo escrito es la huella que ves; lo deducido sale de juntar huellas; lo que no aparece es un rumor sin prueba.' }],
      },
      51: q('«Elena has twins.» ¿Qué quiere decir?', [
        no('Elena es gemela', '«Has» no es ser: es tener. ¿Qué tiene Elena?'),
        si('Elena tiene gemelos'),
        no('Elena tiene dos hijos de edades distintas', 'Si nacieran en años distintos no serían gemelos. ¿Qué tienen de especial?'),
      ]),
      52: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿está escrita?, ¿sale de pensar con lo escrito?, ¿o nadie habló de eso?' }], pistas: ['Con cinco años, ¿es adulta o niña?'] },
      53: q('¿Cuál de estas está bien dicha?', [
        no('«I is ready»', 'Con «I» solo va una forma de «to be», y no es esa.'),
        no('«Is happy»', 'Falta algo que en español sí se puede quitar. ¿Quién está feliz?'),
        si('«I am ready»'),
      ]),
      54: q('¿Cuál pregunta está bien hecha?', [
        no('«Tomás is sad?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
        si('«Is Tomás sad?»'),
        no('«Is sad Tomás?»', 'El verbo va primero, pero el sujeto debe venir enseguida, antes de lo que describe.'),
      ]),
      55: { pistas: ['Mira el verbo de cada una con su sujeto, y cómo se dice la edad.'] },
      56: q('«My parents ___ doctors.» A: are, B: is, C: am, D: be. ¿Cuál va?', [
        no('B: is', 'Esa forma es para una sola persona. ¿Cuántos son tus papás?'),
        si('A: are'),
        no('D: be', 'Esa es solo el nombre del verbo; en la oración cambia de forma.'),
      ]),
      57: { pistas: ['Cambia «your teacher» por un pronombre.'] },
      58: { pistas: ['Tus amigos son varios.'] },
    },
    final: { elige: 'Para cerrar: tu prima Sara tiene doce años y está en el parque. ¿Cuál oración está bien?', opciones: [
      no('«She has twelve years and is at the park»', 'En inglés la edad no se tiene. ¿Con qué verbo se dice?'),
      no('«Is twelve years old and at the park»', 'Falta quién. En inglés el sujeto no se puede quitar.'),
      si('«She is twelve years old and she is at the park»'),
    ], bien: 'Sujeto siempre, la forma justa de «to be» y la edad con ese verbo: ya tienes la base.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas: sirven para empezar, pero el sonido real conviene oírlo.',
  };
})();
