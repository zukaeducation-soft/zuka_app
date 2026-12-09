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
