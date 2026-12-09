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
