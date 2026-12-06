// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases; rehecho con la spec
// 2026-12-05-lectura-creativa): el primero de la ruta del componente, para un estudiante de nivel muy bajo. Tema e idea principal,
// palabras que no se conocen, conectores básicos y un texto largo leído párrafo a párrafo. Cada lección presenta su texto en una
// forma de la vida real (revista, divulgación con glosario, receta y reportaje) y lo trabaja con siete juegos lc- distintos, el
// primero «Lee a tu ritmo»; la evaluación conserva una pregunta A–D por lección y suma dos juegos sobre otros textos. Textos
// escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;
  const gente2 = (a = {}, b = {}) => [{ x: 80, ropa: 't', pelo: 'largo', piel: 1, ...a }, { x: 236, ropa: 'a', pelo: 'corto', ...b }];

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  const TIMBRE = {
    forma: 'revista', titulo: 'El colegio que apagó el timbre',
    ficha: { revista: 'Órbita', numero: 'N.º 18 · Mayo', seccion: 'Vida escolar', bajada: 'Un mes de prueba que terminó en algo más que silencio.', autor: 'Valentina Arango',
      esc: { lugar: 'aula', gente: gente2({ cara: 'feliz', brazos: 'senala' }, { cara: 'serio', brazos: 'piensa' }), cosas: [{ t: 'reloj', x: 160, y: 30, s: 1.4 }] } },
    partes: [
      'Durante cuarenta años, un timbre agudo marcó cada cambio de clase en un colegio público de Manizales. Sonaba once veces al día y, según los estudiantes, «te sacaba el corazón del pecho». El año pasado, el consejo estudiantil propuso algo que parecía una locura: apagarlo para siempre y confiar en que cada uno mirara el reloj.',
      'La rectora aceptó probar durante un mes. Los primeros días fueron un caos: algunos profesores seguían explicando cuando ya era hora de salir, y varios grupos llegaban tarde al laboratorio. Pero a la tercera semana pasó algo inesperado. Los estudiantes empezaron a organizarse solos: cada salón nombró un encargado del tiempo y pegó un reloj grande junto a la puerta.',
      { t: 'Sin timbre aprendimos que la hora no la manda un ruido: la manda uno mismo.', cita: true },
      'Los resultados sorprendieron incluso a los más desconfiados. Los retrasos a clase bajaron casi a la mitad. La coordinadora dice que los pasillos se volvieron más tranquilos, porque ya nadie sale en estampida cuando suena una alarma. Los profesores de los grados menores notaron otra cosa: los niños se ponen de acuerdo para recoger el salón antes de salir.',
      'No todos están convencidos. Algunos padres temen que sin timbre se pierdan minutos de clase, y un grupo de profesores pidió conservarlo al menos para la entrada de la mañana. Por ahora, el colegio solo lo usa en los ensayos de evacuación.',
      'Lo que empezó como un experimento de un mes se volvió una lección para todos: cuando a los jóvenes se les da una responsabilidad de verdad, muchos la cumplen mejor que cuando se les manda con un ruido.',
    ],
  };
  const SIESTA = {
    forma: 'revista', titulo: '¿Siesta en el colegio?',
    ficha: { revista: 'Órbita', numero: 'N.º 18 · Mayo', seccion: 'Salud', bajada: 'Veinte minutos que pueden salvar la tarde.', autor: 'Laura Peña' },
    partes: [
      'En varios países, algunos colegios dejan que los estudiantes duerman veinte minutos después del almuerzo. Suena a pereza, pero tiene una razón. A esa hora el cuerpo baja su energía de forma natural, y por eso cuesta tanto atender en la primera clase de la tarde.',
      'Una siesta corta funciona como reiniciar un celular: no se apaga del todo, pero vuelve más rápido. Quienes la toman recuerdan mejor lo que estudian después y se distraen menos. Eso sí, debe ser corta: si pasa de media hora, uno se levanta más cansado que antes.',
      'En Colombia casi ningún colegio la ha probado, porque el horario ya está lleno. Sin embargo, algunos estudiantes la hacen por su cuenta en el bus o en la biblioteca, y dicen que la tarde les rinde el doble.',
    ],
  };
  const BANDA = {
    forma: 'revista', titulo: 'La banda que ensaya en un parqueadero',
    ficha: { revista: 'Órbita', numero: 'N.º 18 · Mayo', seccion: 'Música', autor: 'Tomás Rueda' },
    partes: [
      'Cinco amigos de Cúcuta formaron una banda de rock en grado décimo. El bajista tiene una chaqueta roja que heredó de su tío. Como no tenían dónde ensayar, un vecino les prestó su parqueadero los sábados. La guitarra del cantante es de segunda mano y tiene una calcomanía de un tigre. Este año grabaron su primera canción, y ya suena en la emisora de la ciudad.',
    ],
  };
  const IDEA_COMIC = {
    forma: 'comic', titulo: '¿De qué trataba?', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'biblioteca', gente: gente2({ cara: 'feliz', brazos: 'saluda' }, { cara: 'serio' }), cosas: [{ t: 'libro', x: 160, y: 110 }] },
        globos: [{ t: '¿Leíste el artículo del colegio sin timbre?', quien: 0 }, { t: 'Sí. La profe pide la idea principal en una frase.', quien: 1 }] },
      { esc: { lugar: 'biblioteca', gente: gente2({ cara: 'sorpresa', brazos: 'arriba' }, { cara: 'serio', brazos: 'piensa' }) },
        globos: [{ t: '¿Que el timbre sonaba once veces al día?', quien: 0 }, { t: 'Eso es un detalle. Tiene que valer para todo el texto.', quien: 1 }] },
      { esc: { lugar: 'biblioteca', gente: gente2({ cara: 'feliz', brazos: 'pecho' }, { cara: 'feliz' }) },
        globos: [{ t: 'Entonces, ¿cuál es?', quien: 1 }, { t: 'Sin timbre, los estudiantes aprendieron a cuidar su propio tiempo.', quien: 0 }] },
    ],
  };
  const SIN_REDES = {
    forma: 'revista', titulo: 'Una semana sin redes',
    ficha: { revista: 'Órbita', numero: 'N.º 18 · Mayo', seccion: 'Experimentos', autor: 'Redacción Órbita' },
    partes: [
      'Mariana, de grado once, borró las redes sociales de su celular durante una semana.',
      'El martes terminó un libro que llevaba meses sin abrir. El jueves volvió a jugar baloncesto con sus primos en la cancha del barrio. El sábado notó que se dormía media hora antes que de costumbre.',
      'Su celular es de color azul y tiene la pantalla rota.',
    ],
  };

  const l1 = Object.assign(leccion('icf-lc-bases-1', 'Tema e idea principal', guion(
    ['El tema', 'El **tema** es de qué habla el texto, en pocas palabras: «un colegio que quitó el timbre». El título y la bajada suelen anunciarlo antes de leer.'],
    ['La idea principal', 'La **idea principal** es lo que el texto dice de su tema: «sin timbre, los estudiantes aprendieron a manejar su tiempo». Responde a «¿y qué pasa con eso?».'],
    ['Leer rápido sin perderte', 'Primero el título y la primera frase; luego, grupos de palabras sin volver atrás sin motivo, y más despacio donde aparecen cifras o palabras nuevas.'],
    ['Ni detalle ni exageración', 'Una buena idea principal vale para todo el texto: no se queda en un ejemplo ni promete más de lo que el texto dice.']), [
    x('lc-ritmo', 'Lee a tu ritmo y responde: ¿qué idea defiende el texto?', { doc: SIESTA, q: '¿Qué idea defiende el texto?',
      opciones: ['Una siesta corta después del almuerzo ayuda a rendir mejor en la tarde.', 'Dormir más de media hora durante el día es lo más saludable.', 'Los colegios de Colombia ya tienen una hora de siesta.'], answer: 0,
      porque: { 1: 'El texto dice lo contrario: más de media hora deja más cansado.', 2: 'El texto dice que casi ningún colegio la ha probado.' } },
      'Los tres párrafos hablan de la siesta corta y de lo que mejora en la tarde. El bus, el celular y la biblioteca son detalles que la apoyan.',
      'Fíjate en lo que el texto repite en sus tres párrafos y descarta lo que contradice una cifra que sí da.'),
    x('lc-titular', 'Arma otro titular que diga la **idea principal** del artículo. Sobran fichas.', { doc: TIMBRE, casillas: ['Tema', 'Qué se dice de él'],
      answer: ['Un colegio sin timbre', 'aprendió a manejar su propio tiempo'], extra: ['El reloj del laboratorio', 'acabó con todas las clases'], detalles: ['El reloj del laboratorio'] },
      'Todo el artículo habla del colegio que apagó el timbre y de cómo sus estudiantes se organizaron solos. El reloj es un detalle y «acabó con todas las clases» no está en el texto.',
      'El tema aparece en el título y en casi todos los párrafos; lo que se dice de él es lo que cambió después de la prueba.'),
    x('lc-tijera', 'Tacha las **dos** frases que sobran para que quede el resumen de la noticia.', { doc: BANDA, sobran: ['chaqueta roja', 'calcomanía de un tigre'] },
      'Lo que cuenta la historia es que cinco amigos formaron una banda, ensayan en un parqueadero prestado y ya suenan en la radio. La chaqueta y la calcomanía se pueden borrar sin perder nada.',
      'Lee cada frase y pregúntate si el resumen cambia al quitarla: lo que solo describe un objeto suele sobrar.'),
    x('lc-vineta', 'Completa el último globo: ¿cómo dice Sara la idea principal?', { modo: 'globo', doc: IDEA_COMIC, vineta: 2, globo: 1,
      opciones: ['Sin timbre, los estudiantes aprendieron a cuidar su propio tiempo.', 'Todos los colegios del país apagaron el timbre.', 'El reloj del salón está junto a la puerta.'], answer: 0,
      porque: { 1: 'Agranda lo que pasó: el texto habla de un solo colegio.', 2: 'Es un detalle del segundo párrafo.' } },
      'La idea justa cubre el cambio de todo el artículo. «Todos los colegios del país» exagera y el reloj junto a la puerta es un detalle.',
      'Descarta la frase que agranda lo que pasó y la que se queda en un objeto del salón.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** esta afirmación (todas y solo esas).', { doc: TIMBRE,
      afirmacion: 'Sin timbre, los estudiantes se organizaron solos y llegaron más puntuales.', prueban: ['empezaron a organizarse solos', 'bajaron casi a la mitad'] },
      'Una oración cuenta que cada salón nombró un encargado del tiempo y otra da la cifra de los retrasos. La frase destacada es bonita, pero no prueba ninguna de las dos cosas.',
      'Busca hechos que se puedan comprobar: lo que hicieron los salones y lo que pasó con los retrasos. Las frases que solo adornan no prueban.'),
    x('lc-esquema', 'Llena el mapa del artículo: ¿qué hace cada párrafo? Sobra una ficha.', { doc: TIMBRE,
      casillas: [{ parte: 0 }, { parte: 3 }, { parte: 4 }, { parte: 5 }],
      answer: ['presenta la propuesta de apagar el timbre', 'cuenta los resultados', 'muestra quiénes dudan', 'dice la idea de todo el texto'], extra: ['da la opinión de la rectora'] },
      'El primer párrafo presenta la propuesta, el cuarto da los resultados, el quinto muestra las dudas y el último recoge la idea de todo el artículo.',
      'Lee la primera oración de cada párrafo: anuncia de qué tratan las demás. El último suele cerrar con lo que vale para todo.'),
    x('lc-detective', 'La idea principal no está escrita. Marca las pistas y elige la que se puede concluir.', { doc: SIN_REDES,
      pistas: ['terminó un libro', 'volvió a jugar baloncesto', 'se dormía media hora antes'],
      conclusiones: ['Sin redes, a Mariana le quedó tiempo para otras cosas.', 'Mariana odia las redes sociales.', 'Todos los jóvenes deberían borrar sus redes.'], answer: 0,
      porque: { 1: 'El texto no dice qué siente por las redes.', 2: 'Agranda: el texto habla de una sola persona.' } },
      'Leer, jugar y dormir más son tres cosas que pasaron durante la semana sin redes: juntas dicen que le quedó tiempo. El color del celular no es una pista.',
      'Marca solo lo que pasó durante la semana y pregúntate qué tienen en común; descarta lo que el texto no dice o lo que generaliza.'),
  ]), { forma: 'revista' });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  const ANGELITAS = {
    forma: 'divulgacion', titulo: 'Las abejas que no pican',
    ficha: { seccion: 'Ciencia para todos', autor: 'Por Juliana Restrepo',
      glosario: { meliponicultura: 'Cría de abejas sin aguijón para obtener miel y polinizar.', polinizan: 'Llevan el polen de una flor a otra para que se formen frutos.' } },
    partes: [
      'En los patios de muchas casas del Caribe y de los Llanos vive un insecto diminuto que casi nadie nota: la abeja angelita. Es más pequeña que una mosca y tiene una particularidad que la hace famosa: carece de aguijón, es decir, no tiene con qué picar. Por eso se defiende de otra manera: si alguien molesta su nido, decenas de obreras se le enredan en el pelo y le hacen cosquillas hasta que se aleja.',
      'Las angelitas construyen sus nidos dentro de troncos huecos o en grietas de las paredes. En la entrada levantan un tubo de cera (una especie de puerta) que cierran por la noche para que no entren hormigas. Adentro guardan la miel en pequeñas vasijas de cera, en lugar de los panales que fabrican las abejas comunes.',
      'Su miel es escasa. Un nido produce apenas un litro al año, mientras que una colmena de abejas comunes puede dar treinta. Por eso es tan apreciada: las abuelas la usan para la tos y para curar heridas, y en algunos mercados un frasco pequeño cuesta tanto como un almuerzo completo. ¡Qué negocio tan «rápido»: esperar un año entero por un litro!',
      'Pero su verdadero tesoro no es la miel. Al ir de flor en flor, las angelitas polinizan el aguacate, el café y muchas plantas del monte. Sin ellas, esos árboles darían menos frutos. Hoy, además, varias familias campesinas practican la meliponicultura: crían angelitas en cajas de madera, las protegen y venden su miel sin dañar los nidos silvestres.',
      'El mayor peligro para estas abejas es la tala. Cuando se tumba un árbol viejo, con él cae el nido que ellas habían construido durante años. Cuidar un tronco hueco, entonces, puede ser una forma sencilla de cuidar la comida de todos.',
    ],
  };
  const SUDOR = {
    forma: 'divulgacion', titulo: '¿Para qué sirve sudar?',
    ficha: { seccion: 'Ciencia para todos', autor: 'Por Andrés Gil', glosario: { glándulas: 'Órganos pequeños que producen una sustancia, como el sudor.' } },
    partes: [
      'Después de un partido de fútbol, la camiseta queda empapada. Ese sudor no es un error del cuerpo: es su sistema de enfriamiento. La piel tiene millones de glándulas que sacan agua cuando la temperatura sube.',
      'El truco está en la evaporación, es decir, en el paso del agua a vapor. Para evaporarse, el sudor se lleva calor de la piel, y así el cuerpo se enfría. Es lo mismo que pasa cuando sales de la piscina y sientes frío aunque haga sol.',
      'Por eso el calor húmedo de ciudades como Cartagena se siente peor: el aire ya está lleno de agua, el sudor se evapora despacio y el cuerpo no logra refrescarse. Ahí lo importante es tomar agua, porque cada gota que se suda hay que reponerla.',
    ],
  };
  const MIEL_COMIC = {
    forma: 'comic', titulo: 'El negocio de la miel', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'casa', gente: gente2({ cara: 'feliz', brazos: 'pecho' }, { cara: 'serio' }), cosas: [{ t: 'taza', x: 160, y: 104 }] },
        globos: [{ t: 'Mi papá cría angelitas. Este año sacó un litro de miel.', quien: 0 }, { t: '¿Un litro en todo el año?', quien: 1 }] },
      { esc: { lugar: 'casa', gente: gente2({ cara: 'feliz' }, { cara: 'sorpresa', brazos: 'arriba' }) },
        globos: [{ t: 'Sí. Esperó doce meses para llenar un frasco.', quien: 0 }, { t: '¡Uy, qué negocio tan rápido!', quien: 1 }] },
      { esc: { lugar: 'casa', gente: gente2({ cara: 'serio', brazos: 'piensa' }, { cara: 'feliz', brazos: 'senalaIzq' }) },
        globos: [{ t: '¿Lo dijiste en serio?', quien: 0 }, { t: 'No: quería decir que es un negocio muy lento.', quien: 1 }] },
    ],
  };
  const GUACHARO = {
    forma: 'divulgacion', titulo: 'El guácharo, un pájaro de las cuevas',
    ficha: { seccion: 'Ciencia para todos', autor: 'Por Andrés Gil' },
    partes: [
      'El guácharo vive en cuevas oscuras de la cordillera. Sale solo cuando cae la noche, a buscar frutos de palma. Durante el día duerme en lo alto de la cueva, donde no entra la luz. Sus plumas son de color café con manchas blancas. Por todo esto, los biólogos lo llaman un ave nocturna.',
    ],
  };

  const l2 = Object.assign(leccion('icf-lc-bases-2', 'Palabras que no conozco', guion(
    ['No te detengas', 'Una palabra desconocida no es una pared. Se sigue leyendo: casi siempre la oración o la siguiente la explican, y a veces el glosario del lado.'],
    ['Las pistas', 'Hay pistas que definen («es decir», unos paréntesis, los dos puntos), que comparan con cifras o con algo conocido, que dan un ejemplo o que oponen.'],
    ['Palabras que apuntan', '«Ella», «la», «adentro» o «esos» apuntan a algo dicho antes: se busca hacia atrás lo que concuerda.'],
    ['Probar el significado', 'Para elegir un significado se pone en el lugar de la palabra y se lee la oración completa: se queda el que no cambia el sentido.']), [
    x('lc-ritmo', 'Lee a tu ritmo, sin detenerte en las palabras raras, y responde.', { doc: SUDOR, q: '¿Qué explica principalmente el texto?',
      opciones: ['Cómo el sudor enfría el cuerpo al evaporarse.', 'Por qué en Cartagena hace más calor que en otras ciudades.', 'Cuántas glándulas tiene la piel humana.'], answer: 0,
      porque: { 1: 'Cartagena es un ejemplo del último párrafo, no lo que explica todo el texto.', 2: 'Las glándulas se nombran una vez, sin contarlas.' } },
      'Los tres párrafos explican el sudor como sistema de enfriamiento: la evaporación se lleva el calor. Cartagena y las glándulas son detalles.',
      'Busca la idea que une los tres párrafos; la ciudad y las glándulas aparecen una sola vez.'),
    x('lc-lupa', '¿Qué quiere decir «se tumba» en esta oración?', { doc: ANGELITAS, frase: 'Cuando se tumba un árbol viejo, con él cae el nido que ellas habían construido durante años.', palabra: 'se tumba',
      opciones: ['se corta y se derriba', 'se entierra a alguien', 'se acuesta a descansar'], answer: 0 },
      'El párrafo habla de la tala y dice que con el árbol «cae» el nido: el árbol se corta y se derriba. Los otros sentidos existen, pero no caben en esta oración.',
      'Pon cada opción en el lugar de la palabra y lee la oración completa: ¿qué le pasa al árbol si con él cae el nido?'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: ANGELITAS,
      afirmacion: 'Las angelitas ayudan a que los árboles den más frutos.', prueban: ['polinizan el aguacate', 'darían menos frutos'] },
      'Una oración dice que las angelitas polinizan el aguacate y el café, y la siguiente dice que sin ellas esos árboles darían menos frutos.',
      'Busca el párrafo que dice cuál es el verdadero tesoro de las angelitas y marca lo que une las flores con los frutos.'),
    x('lc-voces', '¿A quién apunta cada palabra en negrilla? Lleva cada frase a su lugar.', { doc: ANGELITAS,
      voces: [{ nombre: 'la miel', rol: 'lo que producen' }, { nombre: 'el nido', rol: 'su casa' }, { nombre: 'las angelitas', rol: 'las abejas' }],
      citas: [{ t: '«Las abuelas **la** usan para la tos.»', de: 0 }, { t: '«**Adentro** guardan la miel en pequeñas vasijas.»', de: 1 }, { t: '«Sin **ellas**, esos árboles darían menos frutos.»', de: 2 }] },
      '«La» es femenino y singular y va con la miel; «adentro» es dentro del nido; «ellas» son las angelitas que polinizan, no los árboles.',
      'Lee la oración anterior a cada frase y busca hacia atrás la palabra que concuerda en género y número.'),
    x('lc-esquema', 'Cada palabra difícil trae su pista. Pon la pista que la explica. Sobra una ficha.', { doc: ANGELITAS,
      casillas: [{ parte: 0, rotulo: 'carece de' }, { parte: 1, rotulo: 'tubo de cera' }, { parte: 2, rotulo: 'escasa' }, { parte: 3, rotulo: 'meliponicultura' }],
      answer: ['un «es decir» la aclara', 'un paréntesis la explica', 'una comparación de cifras', 'los dos puntos dicen qué es'], extra: ['un dibujo la muestra'] },
      '«Carece de» se aclara con «es decir»; el tubo de cera, con el paréntesis; «escasa», comparando un litro con treinta, y «meliponicultura», con lo que sigue a los dos puntos.',
      'Busca cada palabra en su párrafo y mira el signo o la frase que la rodea: paréntesis, dos puntos, «es decir» o números.'),
    x('lc-vineta', 'Completa el último globo: ¿qué quería decir Lucas?', { modo: 'globo', doc: MIEL_COMIC, vineta: 2, globo: 1,
      opciones: ['No: quería decir que es un negocio muy lento.', 'Sí: un litro al año es muchísima miel.', 'No: quería decir que la miel sabe mal.'], answer: 0,
      porque: { 1: 'Doce meses por un frasco no es mucho: la palabra no se dijo en serio.', 2: 'Nadie habló del sabor.' } },
      'Esperar doce meses por un frasco no es rápido: Lucas usó la palabra al revés, en broma, para decir lo contrario.',
      'Compara lo que dice el personaje con lo que pasó: un año de espera por un frasco, ¿es rápido o es mucho tiempo?'),
    x('lc-detective', 'No sabes qué es **nocturna**. Marca las pistas y elige su significado.', { doc: GUACHARO,
      pistas: ['Sale solo cuando cae la noche', 'Durante el día duerme'],
      conclusiones: ['Que está activa de noche y descansa de día.', 'Que come solo frutos de palma.', 'Que tiene plumas con manchas blancas.'], answer: 0,
      porque: { 1: 'Es lo que come, no cuándo vive.', 2: 'Es cómo se ve, no cuándo sale.' } },
      'El texto dice cuándo sale el guácharo y cuándo duerme: «nocturna» resume eso. Lo que come y el color de sus plumas no explican la palabra.',
      'Marca lo que cuenta cuándo sale y cuándo descansa; las plumas y la comida no hablan de horarios.'),
  ]), { forma: 'divulgacion' });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  const PATACONES = {
    forma: 'receta', titulo: 'Patacones crocantes para la tarde de películas',
    ficha: { tiempo: '35 minutos', porciones: '4 porciones', ingredientes: ['2 plátanos verdes grandes', 'Aceite suficiente para freír', '1 taza de agua con sal', 'Hogao o guacamole para acompañar'] },
    partes: [
      'Primero, pela los plátanos. La cáscara del plátano verde es dura, [[así que]] conviene hacerle un corte a lo largo y despegarla con el dedo.',
      'Corta cada plátano en trozos de tres dedos de grosor. [[Después]], calienta el aceite a fuego medio en una olla honda.',
      'Fríe los trozos unos cuatro minutos, hasta que estén amarillos pero todavía blandos. No deben dorarse todavía, [[porque]] si se tuestan ahora se quiebran al aplastarlos.',
      'Saca los trozos y aplástalos uno por uno con el fondo de un plato. [[Por ejemplo]], un trozo de tres dedos se vuelve un patacón del tamaño de la palma de la mano.',
      'Pasa cada patacón por el agua con sal. Ese baño parece un paso de más; [[sin embargo]], es el secreto para que queden crocantes por fuera.',
      '[[Finalmente]], vuelve a freírlos dos o tres minutos por cada lado, hasta que estén dorados, y ponlos sobre papel de cocina para que suelten la grasa.',
      'Sírvelos calientes con hogao o guacamole. Aunque se pueden guardar para el otro día, recalentados pierden lo crocante.',
    ],
  };
  const LIMONADA = {
    forma: 'receta', titulo: 'Limonada de panela sin licuadora',
    ficha: { tiempo: '10 minutos', porciones: '6 vasos', ingredientes: ['1 panela pequeña', '6 limones', '2 litros de agua fría', 'Hielo'] },
    partes: [
      'Primero, raspa la panela con un cuchillo sobre un plato hondo, porque en trozos grandes tarda mucho en disolverse.',
      'Luego, agrega un litro de agua y revuelve con una cuchara de palo hasta que no queden grumos. Si tienes prisa, usa agua tibia: la panela se deshace más rápido.',
      'Después, exprime los limones sobre un colador, para que las semillas no caigan en el agua. Así evitas que la bebida quede amarga.',
      'Por último, añade el resto del agua y el hielo, y prueba. Si quedó muy ácida, raspa un poco más de panela; si quedó muy dulce, agrega otro limón.',
      'Sírvela enseguida en vasos grandes. Si sobra, guárdala tapada en la nevera, pero tómala ese mismo día, porque el limón se amarga con las horas.',
    ],
  };
  const PASTEL_COMIC = {
    forma: 'comic', titulo: 'El pastel de la abuela', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'cocina', gente: [{ x: 110, ropa: 'c', pelo: 'largo', piel: 2, cara: 'feliz', brazos: 'pecho' }], cosas: [{ t: 'mesa', x: 170, w: 120 }] },
        globos: [{ t: 'El sábado temprano, Juana compró harina, huevos y fresas.', tipo: 'cartucho' }, { t: '¡Hoy cumple mi abuela!', quien: 0 }] },
      { esc: { lugar: 'cocina', gente: [{ x: 110, ropa: 'c', pelo: 'largo', piel: 2, cara: 'serio', brazos: 'piensa', delantal: true }], cosas: [{ t: 'reloj', x: 250, y: 40 }] },
        globos: [{ t: 'Después, mientras el pastel se horneaba, preparó la crema.', tipo: 'cartucho' }, { t: 'Cuarenta minutos más…', quien: 0, tipo: 'piensa' }] },
      { esc: { lugar: 'casa', noche: true, gente: [{ x: 90, ropa: 'c', pelo: 'largo', piel: 2, cara: 'feliz', brazos: 'arriba' }, { x: 230, ropa: 'p', pelo: 'canas', cara: 'sorpresa' }] },
        globos: [{ t: 'Por la noche, la abuela apagó las velas.', tipo: 'cartucho' }, { t: '¡Sorpresa!', quien: 0, tipo: 'grita' }] },
    ],
  };

  const l3 = Object.assign(leccion('icf-lc-bases-3', 'Conectores básicos', guion(
    ['Las bisagras', 'Los **conectores** unen dos ideas y dicen cómo se relacionan. «Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'],
    ['Causa y consecuencia', '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto» sacan la consecuencia.'],
    ['Ejemplo y orden', '«Por ejemplo» trae un caso. «Primero», «después» y «finalmente» ordenan los pasos de una receta o de una historia.'],
    ['Conceder', '«Aunque» reconoce algo para después decir lo contrario: lo importante viene en la otra parte de la oración.']), [
    x('lc-ritmo', 'Lee la receta a tu ritmo y responde.', { doc: LIMONADA, q: '¿Qué enseña principalmente esta receta?',
      opciones: ['A preparar limonada de panela paso a paso, sin licuadora.', 'Por qué la panela es más saludable que el azúcar.', 'Cómo se cultivan los limones en tierra caliente.'], answer: 0,
      porque: { 1: 'El texto nunca compara la panela con el azúcar.', 2: 'El texto no habla de cultivos.' } },
      'Todos los pasos llevan a preparar la limonada sin licuadora: raspar, disolver, exprimir y ajustar. Lo demás no aparece en la receta.',
      'Piensa en lo que hacen todos los pasos juntos y descarta lo que el texto nunca menciona.'),
    x('lc-lupa', '¿Qué relación marca «así que» en esta oración?', { doc: PATACONES, frase: 'La cáscara del plátano verde es dura, así que conviene hacerle un corte a lo largo y despegarla con el dedo.', palabra: 'así que',
      opciones: ['por eso: lo que sigue resulta de lo anterior', 'aunque: lo que sigue choca con lo anterior', 'por ejemplo: lo que sigue es un caso'], answer: 0 },
      'Hacer el corte es lo que conviene porque la cáscara es dura: lo segundo resulta de lo primero. Es una consecuencia, como «por eso».',
      'Pregúntate si cortar la cáscara choca con que sea dura, es un caso de eso o pasa a causa de eso.'),
    x('lc-puente', 'Lleva cada conector a su unión en la receta. Sobran dos.', { doc: PATACONES, extra: ['si', 'a menos que'] },
      '«Así que» saca una consecuencia, «después» y «finalmente» ordenan, «porque» da la causa, «por ejemplo» trae un caso y «sin embargo» opone: el baño parece de más, pero es el secreto.',
      'Lee cada unión y decide qué relación hay entre las dos ideas: causa, consecuencia, orden, ejemplo o choque.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: PATACONES,
      afirmacion: 'En la primera fritura hay que tener cuidado: si el plátano se tuesta, el patacón se daña.', prueban: ['amarillos pero todavía blandos', 'No deben dorarse todavía'] },
      'Una oración dice cómo deben quedar los trozos en la primera fritura y la siguiente da la causa: si se tuestan, se quiebran al aplastarlos.',
      'Ve al paso de la primera fritura y marca lo que dice cómo deben quedar los trozos y qué pasa si no.'),
    x('lc-vineta', 'Ordena las viñetas de la historia. Las palabras de tiempo ayudan.', { modo: 'orden', doc: PASTEL_COMIC },
      'La historia empieza el sábado temprano con la compra, sigue con la crema mientras el pastel se hornea y termina por la noche con las velas.',
      'Fíjate en las palabras de tiempo de los recuadros: cuál abre la historia, cuál está en medio y cuál la cierra.'),
    x('lc-ordena', 'Los pasos se desordenaron. El primero está fijo: ordena los demás.', { doc: PATACONES, fija: [0] },
      'Pelar, cortar y calentar, freír suave, aplastar, bañar en agua con sal, freír otra vez y servir: cada conector de orden y cada «ahora» o «todavía» lo confirman.',
      'Sigue al plátano: qué forma tiene en cada paso. No se puede aplastar algo que todavía no se ha frito.'),
    x('lc-detective', 'Lo que viene después de «aunque» importa más. Marca las pistas y elige el consejo.', { doc: PATACONES,
      pistas: ['Sírvelos calientes', 'recalentados pierden lo crocante'],
      conclusiones: ['Lo mejor es comer los patacones recién hechos.', 'Los patacones no se pueden guardar nunca.', 'Recalentados quedan más crocantes.'], answer: 0,
      porque: { 1: 'El texto dice que sí se pueden guardar: eso es lo que concede.', 2: 'Dice lo contrario: recalentados pierden lo crocante.' } },
      '«Aunque se pueden guardar» concede algo; lo importante viene después: recalentados pierden lo crocante, y por eso se sirven calientes.',
      'Lo que va con «aunque» se concede; lo que importa está en la otra mitad de la oración y en el consejo que la acompaña.'),
  ]), { forma: 'receta' });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  const MANGLAR = {
    forma: 'reportaje', titulo: 'Los guardianes del manglar',
    ficha: { antetitulo: 'Reportaje', bajada: 'Tres años de trabajo en el barro, contados por quienes lo hacen.', autor: 'Daniel Cuero', lugar: 'Tumaco, Nariño',
      esc: { lugar: 'rio', gente: [{ x: 70, ropa: 't', brazos: 'senala' }, { x: 170, ropa: 'c', pelo: 'largo', piel: 1, cara: 'feliz' }], cosas: [{ t: 'planta', x: 240 }, { t: 'arbol', x: 290, y: 126, s: 0.8 }] },
      pie: 'Siembra de mangle en marea baja.' },
    partes: [
      { sub: 'Un barrio que perdía terreno', t: 'En un barrio de Tumaco, las casas de madera se levantan sobre pilotes a la orilla del mar. Hace diez años, entre las casas y el agua había un bosque de mangle. Hoy queda la mitad. Los vecinos lo cortaron para hacer leña y abrir espacio, y desde entonces las olas golpean más fuerte en cada marea alta.' },
      'El mangle es un árbol que crece donde se mezclan el agua dulce y la salada. Sus raíces se enredan sobre el barro como patas de araña y frenan las olas antes de que lleguen a tierra. Además, entre esas raíces se crían peces, cangrejos y piangua, la concha negra que muchas familias recogen para vender.',
      { sub: 'La idea de unos estudiantes', t: 'Hace tres años, un grupo de estudiantes del colegio del barrio decidió hacer algo. Primero, recogieron las semillas de mangle que el mar dejaba en la playa. Luego, las sembraron en botellas plásticas cortadas, hasta que tuvieron un vivero de más de mil plantas pequeñas. Cuando alcanzaron un palmo de altura, las llevaron al barro en marea baja.' },
      'Al principio, muchos adultos se reían. «Decían que estábamos perdiendo el tiempo, que el mar se lo llevaba todo», cuenta Yesica, de diecisiete años. Sin embargo, de cada diez plantas sembradas, siete sobrevivieron. Las nuevas raíces ya forman una franja verde frente a la escuela.',
      { sub: 'Lo que falta', t: 'El trabajo no ha terminado. Los mangles tardan unos quince años en volverse árboles grandes, y mientras tanto algunas personas siguen cortando los viejos. Por eso, los jóvenes visitan ahora casa por casa para explicar por qué el bosque protege el barrio, y piden a la alcaldía que vigile la tala.' },
      'Para ellos, sembrar mangle es como construir un muro que crece solo. «No lo hacemos por nosotros», dice Yesica. «Lo hacemos para que nuestros hermanos menores todavía tengan dónde vivir».',
    ],
  };
  const BICIS = {
    forma: 'reportaje', titulo: 'El taller de las bicicletas prestadas',
    ficha: { antetitulo: 'Crónica breve', autor: 'Laura Mena', lugar: 'Bogotá' },
    partes: [
      { sub: 'Un garaje lleno de ruedas', t: 'En un garaje del sur de Bogotá hay más de cuarenta bicicletas colgadas del techo. Ninguna está a la venta. Son bicicletas viejas que los vecinos regalan y que un grupo de jóvenes arregla para prestarlas a quienes no tienen cómo ir al colegio.' },
      'Los sábados, el garaje se llena de llaves, cadenas y manos negras de grasa. Quien quiere una bicicleta no paga con dinero: paga aprendiendo. Debe ayudar a reparar otra antes de llevarse la suya. Así, cada bicicleta que sale del garaje deja detrás a alguien que ya sabe arreglar un freno o parchar una llanta.',
      { sub: 'Más que transporte', t: 'Desde que empezó el taller, unos sesenta estudiantes llegan a clase en bicicleta y ahorran el pasaje del bus. Pero lo que más valoran es otra cosa: haber aprendido a arreglar lo que se daña en lugar de botarlo.' },
    ],
  };
  const EMISORA = {
    forma: 'reportaje', titulo: 'La emisora del recreo',
    ficha: { antetitulo: 'Breve', autor: 'Redacción', lugar: 'Pasto' },
    partes: [
      'En un colegio de Pasto, los estudiantes de grado once crearon una emisora que suena en el recreo. El micrófono lo compraron con la rifa de una ancheta. Cada día un curso distinto escoge la música y lee las noticias del colegio. El locutor más famoso usa siempre una gorra verde. Desde que existe la emisora, según la coordinadora, hay menos peleas en el patio.',
    ],
  };
  const VIVERO = {
    forma: 'reportaje', titulo: 'Del mar al barro: cómo crece un mangle',
    ficha: { antetitulo: 'Paso a paso', autor: 'Daniel Cuero', lugar: 'Tumaco' },
    partes: [
      'Los jóvenes recogen en la playa las semillas que deja el mar.',
      'Las siembran en botellas plásticas cortadas, llenas de barro.',
      'Las riegan con agua del estero durante tres meses, hasta que miden un palmo.',
      'En marea baja, llevan las plantas al barro y las entierran hasta la mitad.',
      'Cada mes vuelven a contar cuántas siguen vivas.',
    ],
  };

  const l4 = Object.assign(leccion('icf-lc-bases-4', 'Un texto largo, párrafo a párrafo', guion(
    ['Primero la pregunta', 'Ante un texto largo, se lee primero qué pide la pregunta: dónde buscar, de qué y qué opción se pide.'],
    ['Un párrafo a la vez', 'Se lee un párrafo, se para y se le pone una etiqueta corta: qué hace o de qué habla. Los subtítulos de un reportaje ayudan a armar el mapa.'],
    ['Resumir cada parte', 'Cada etiqueta es una idea pequeña. Juntas, en orden, son el resumen del texto entero.'],
    ['El mapa sirve', 'Con el mapa no hay que releer todo: se va directo al párrafo donde está la respuesta, también en las preguntas EXCEPTO.']), [
    x('lc-ritmo', 'Lee la crónica a tu ritmo y responde.', { doc: BICIS, q: '¿Qué cuenta principalmente la crónica?',
      opciones: ['Un taller donde jóvenes arreglan bicicletas regaladas y las prestan a cambio de aprender.', 'Que en Bogotá el pasaje del bus es muy caro.', 'Cómo se cambia la cadena de una bicicleta.'], answer: 0,
      porque: { 1: 'El pasaje se nombra una vez, como uno de los logros.', 2: 'Las cadenas aparecen, pero el texto no enseña a cambiarlas.' } },
      'Los tres párrafos hablan del taller: qué hace, cómo se paga aprendiendo y qué logró. El pasaje y las cadenas son detalles.',
      'Piensa en lo que une los tres párrafos; el precio del bus y las herramientas aparecen una sola vez.'),
    x('lc-esquema', 'Arma el mapa del reportaje: ¿qué hace cada párrafo? Sobra una ficha.', { doc: MANGLAR,
      casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }, { parte: 4 }],
      answer: ['presenta el problema del barrio', 'explica qué es el mangle y para qué sirve', 'cuenta cómo empezó la siembra', 'muestra los primeros resultados', 'dice lo que falta por hacer'],
      extra: ['compara Tumaco con otra ciudad'] },
      'El reportaje va del problema (el mangle cortado) a la explicación del árbol, la siembra, los resultados y lo que falta. Ningún párrafo compara con otra ciudad.',
      'Lee los subtítulos y la primera oración de cada párrafo, y ponle a cada uno un verbo: presenta, explica, cuenta, muestra o dice.'),
    x('lc-titular', 'Arma el resumen del reportaje en una línea. Sobran fichas.', { doc: MANGLAR, casillas: ['Quiénes', 'Qué hacen', 'Para qué'],
      answer: ['Jóvenes de Tumaco', 'siembran mangle', 'para proteger su barrio del mar'], extra: ['Los cangrejos', 'cortan leña', 'para vender piangua'], detalles: ['Los cangrejos', 'para vender piangua'] },
      'El reportaje entero cuenta que unos jóvenes siembran mangle para que el mar no se lleve su barrio. Los cangrejos y la piangua son detalles del segundo párrafo, y cortar leña es lo que hacían otros.',
      'Busca quiénes actúan en todo el reportaje, qué hacen y con qué fin; deja por fuera lo que aparece en un solo párrafo.'),
    x('lc-tijera', 'Tacha las **dos** frases que sobran para que quede el resumen.', { doc: EMISORA, sobran: ['rifa de una ancheta', 'gorra verde'] },
      'Lo que importa es quién creó la emisora, cómo funciona y qué logró. La rifa y la gorra se pueden borrar sin perder la idea.',
      'Quita lo que se puede borrar sin que cambie lo que cuenta el texto: quién hizo qué, cómo funciona y qué logró.'),
    x('lc-evidencia', '¿Funcionó la siembra? Toca las oraciones que lo **prueban**.', { doc: MANGLAR,
      afirmacion: 'La mayoría de las plantas sembradas por los jóvenes siguen vivas.', prueban: ['siete sobrevivieron', 'franja verde frente a la escuela'] },
      'El cuarto párrafo da la cifra (siete de cada diez) y cuenta que las raíces ya forman una franja verde. Las risas de los adultos no prueban nada.',
      'Busca el párrafo que cuenta qué pasó después de sembrar y marca las oraciones que lo demuestran con hechos.'),
    x('lc-ordena', 'Los pasos de la siembra se desordenaron. El primero está fijo: ordena los demás.', { doc: VIVERO, fija: [0] },
      'Primero se recogen las semillas, luego se siembran en botellas, se riegan hasta que miden un palmo, se llevan al barro y después se cuentan las vivas.',
      'Sigue la vida de la semilla: dónde está, dónde crece, cuándo llega al barro y qué se hace después.'),
    x('lc-detective', 'Pregunta EXCEPTO. Marca el párrafo donde se dice para qué sirve el mangle y elige lo que el texto **no** dice.', { doc: MANGLAR, unidad: 'parte',
      pistas: [1], conclusiones: ['Da agua dulce para que beban las familias.', 'Frena las olas antes de que lleguen a tierra.', 'Sirve de criadero de peces y cangrejos.'], answer: 0, holgura: 1,
      porque: { 1: 'Esa función sí está en el párrafo que explica el árbol.', 2: 'Esa función sí está en el párrafo que explica el árbol.' } },
      'El segundo párrafo dice que el mangle frena las olas y que entre sus raíces se crían peces y cangrejos. Que dé agua para beber no aparece.',
      'Busca cada opción en el párrafo que describe el árbol: la que no puedas señalar allí es la respuesta.'),
  ]), { forma: 'reportaje' });

  // ---------------------------------------------------------------------------------------------------- evaluación
  const LANCHA = {
    id: 'icf-lancha', title: 'La biblioteca que llega por el río',
    ficha: { autor: 'Redacción regional', fuente: 'Periódico del Pacífico', fecha: 'Agosto de 2026' },
    paras: [
      'En los pueblos que quedan a orillas del río, donde no llega ninguna carretera, los libros eran casi un lujo. La escuela tenía unos pocos, viejos y sin portada, y los niños los leían tantas veces que terminaban sabiéndolos de memoria. Hace cuatro años, sin embargo, empezó a llegar cada quince días una lancha pintada de amarillo con una carga distinta: cajas llenas de cuentos, enciclopedias y revistas.',
      'La idea fue de Yolanda Mosquera, una maestra jubilada que creció en uno de esos pueblos. Con donaciones de librerías y de familias de la ciudad reunió más de dos mil libros. Un pescador le presta la lancha a cambio de la gasolina. Yolanda viaja en cada recorrido, y dos jóvenes de la zona la acompañan como lectores voluntarios.',
      'Cuando la lancha atraca, el muelle se vuelve una sala de lectura. Los niños escogen dos libros cada uno y los devuelven en la siguiente visita. Mientras tanto, los voluntarios leen en voz alta para quienes todavía no saben leer, y algunos abuelos aprovechan para pedir los periódicos. «Aquí el río no nos separa: nos trae», dice Yolanda.',
      'Los resultados se notan. Según las maestras de la zona, los niños que participan leen con más fluidez y se atreven más a hablar en clase. Además, como los libros viajan de casa en casa, también los padres han empezado a leer. En uno de los pueblos, un grupo de madres formó un club de lectura que se reúne los sábados.',
      'Aun así, el proyecto es frágil. Depende de la gasolina, que es cara, y de una sola lancha, que ya necesita reparación. En la temporada seca, cuando el río baja, hay pueblos a los que no se puede llegar. Por eso Yolanda busca apoyo de la alcaldía para comprar un motor nuevo y abrir pequeñas bibliotecas fijas en cada escuela, de modo que los libros no dependan solo del agua.',
    ],
  };
  const Q = preg(LANCHA, 'lectura');
  const CANCHA = {
    forma: 'periodico', titulo: 'Jóvenes pintan la cancha abandonada del barrio',
    ficha: { medio: 'Noticias del Barrio', fecha: 'Domingo 9 de marzo', ciudad: 'Cali', seccion: 'Comunidad' },
    partes: [
      'Veinte jóvenes del barrio pintaron la cancha que llevaba años abandonada.',
      'Consiguieron la pintura con una venta de empanadas que duró dos fines de semana.',
      'Ahora la cancha se usa todas las tardes para fútbol y baloncesto, y hasta los adultos volvieron a jugar.',
    ],
  };
  const HERMANITA = {
    forma: 'blog', titulo: 'Lo que aprendí cuidando a mi hermanita',
    ficha: { blog: 'Diario de Sara', autor: 'Sara Ospina', fecha: 'Domingo', etiquetas: ['familia'], comentarios: 8, megusta: 31 },
    partes: [
      'Este año cuidé a mi hermana de tres años todas las tardes. Ella tiene un peluche de jirafa que se llama Pepa. Aprendí a tener paciencia cuando llora y a inventar juegos en un minuto. Mi mamá llega a las seis en el bus azul. Ahora entiendo mejor el trabajo que hacían mis papás conmigo.',
    ],
  };
  const COLIBRI = {
    forma: 'divulgacion', titulo: 'El colibrí no descansa',
    ficha: { seccion: 'Ciencia para todos', autor: 'Por Andrés Gil', glosario: { néctar: 'Líquido dulce que producen las flores.' } },
    partes: [
      'El colibrí bate las alas hasta setenta veces por segundo. Ese esfuerzo lo deja exhausto, es decir, tan cansado que de noche baja su temperatura y casi no se mueve. Al amanecer toma néctar y recupera la energía.',
    ],
  };
  const CEIBA = {
    forma: 'divulgacion', titulo: 'La ceiba de la plaza',
    ficha: { seccion: 'Ciencia para todos', autor: 'Por Juliana Restrepo' },
    partes: [
      'En la plaza de muchos pueblos hay una ceiba enorme. Los murciélagos visitan sus flores de noche y se llevan el polen a otros árboles.',
      'Los abuelos cuentan que bajo ella se hacían las reuniones del pueblo. Por eso, cuando un alcalde quiso cortarla, los vecinos se opusieron.',
    ],
  };
  const CARRERA = {
    forma: 'blog', titulo: 'Mi primera carrera de cinco kilómetros',
    ficha: { blog: 'Corre, Mateo', autor: 'Mateo Díaz', fecha: 'Lunes', etiquetas: ['deporte'], comentarios: 5, megusta: 22 },
    partes: [
      'Entrené tres meses, [[por eso]] llegué a la meta sin caminar.',
      'En el kilómetro tres me dolía el costado; [[sin embargo]], seguí a mi ritmo.',
      'Gané una medalla y [[además]] conocí a otros corredores del barrio.',
    ],
  };
  const AZOTEA = {
    forma: 'reportaje', titulo: 'La huerta de la azotea',
    ficha: { antetitulo: 'Reportaje breve', autor: 'Redacción', lugar: 'Ibagué' },
    partes: [
      { sub: 'Antes', t: 'La azotea del colegio era una bodega de pupitres rotos y tejas viejas.' },
      'Un grupo de noveno le propuso al rector sembrar allí cilantro, tomate y fríjol.',
      'Hoy la huerta lleva verduras al restaurante escolar y es la clase favorita de muchos.',
      { sub: 'Lo que falta', t: 'Todavía necesitan un tanque para guardar el agua de lluvia.' },
    ],
  };
  const PUENTE = {
    forma: 'reportaje', titulo: 'El puente que construyó una vereda',
    ficha: { antetitulo: 'Crónica', autor: 'Redacción', lugar: 'Santander' },
    partes: [
      'Durante años, los niños de la vereda cruzaban la quebrada saltando sobre piedras.',
      'Un invierno, la quebrada creció y nadie pudo ir a la escuela durante una semana.',
      'Entonces, las familias reunieron tablas, cables y trabajo de fin de semana.',
      'En dos meses terminaron un puente colgante de veinte metros.',
      'Hoy los niños llegan secos a clase, aunque llueva.',
    ],
  };

  return mundo('icf-lc-bases', 'Leer por Partes', 'lectura', [l1, l2, l3, l4], [
    ['icf-lc-bases-1', 'La idea principal dice qué pasa con el tema y vale para todo el texto.',
      Q('¿Cuál enunciado expresa mejor la idea principal del texto?', ['La lancha amarilla necesita una reparación urgente', 'Una biblioteca en lancha acercó los libros a pueblos aislados, aunque el proyecto es frágil', 'Todos los niños del río ya leen con fluidez', 'Yolanda Mosquera fue maestra durante muchos años'], 1,
        'La idea principal junta lo que logró la biblioteca y lo que la pone en riesgo. La reparación y la historia de Yolanda son detalles, y «todos los niños» exagera.',
        'Descarta las opciones que solo hablan de un párrafo y las que dicen más de lo que el texto dice.')],
    ['icf-lc-bases-1', 'El titular dice el tema y lo que pasa con él, sin quedarse en un detalle.',
      x('lc-titular', 'Arma el titular que diga la idea de la noticia. Sobran fichas.', { doc: CANCHA, casillas: ['Tema', 'Qué se dice'],
        answer: ['La cancha del barrio', 'volvió a llenarse gracias a sus jóvenes'], extra: ['Las empanadas', 'se vendieron en un día'], detalles: ['Las empanadas'] },
        'La noticia cuenta que unos jóvenes recuperaron la cancha y que ahora se usa todas las tardes. Las empanadas son un detalle y «en un día» contradice el texto.',
        'Busca de qué hablan las tres oraciones y qué cambió al final; desconfía de lo que solo sale en una.')],
    ['icf-lc-bases-1', 'Un resumen conserva lo que cuenta la idea y deja los adornos.',
      x('lc-tijera', 'Tacha las **dos** frases que sobran para que quede el resumen.', { doc: HERMANITA, sobran: ['peluche de jirafa', 'bus azul'] },
        'La idea es lo que Sara aprendió cuidando a su hermana. El peluche y el bus de la mamá se pueden borrar sin cambiarla.',
        'Lee cada frase y pregúntate si el resumen cambia al quitarla: lo que solo describe un objeto suele sobrar.')],
    ['icf-lc-bases-2', 'El sentido de una palabra se prueba en su oración.',
      Q('En el párrafo 3, la expresión «cuando la lancha atraca» quiere decir:', ['Cuando la lancha es asaltada', 'Cuando la lancha se hunde', 'Cuando la lancha llega y se detiene en el muelle', 'Cuando la lancha sale del pueblo'], 2,
        'Justo después dice que el muelle se vuelve una sala de lectura: la lancha llegó y se detuvo allí. «Asaltar» es otro sentido de la palabra que no cabe en la oración.',
        'Lee lo que pasa justo después en la misma oración: ¿dónde está la lancha?')],
    ['icf-lc-bases-2', 'Un «es decir» o unos paréntesis explican la palabra difícil.',
      x('lc-lupa', '¿Qué quiere decir «exhausto» en esta oración?', { doc: COLIBRI, frase: 'Ese esfuerzo lo deja exhausto, es decir, tan cansado que de noche baja su temperatura y casi no se mueve.', palabra: 'exhausto',
        opciones: ['agotado, sin fuerzas', 'feliz y lleno de energía', 'enfermo de gravedad'], answer: 0 },
        'Después de «es decir» el texto lo explica: tan cansado que casi no se mueve. Eso es estar agotado.',
        'Busca la frase que viene justo después de la palabra: el texto mismo dice qué significa.')],
    ['icf-lc-bases-2', 'Una palabra que apunta se aclara buscando hacia atrás.',
      x('lc-voces', '¿A quién apunta cada parte en negrilla? Lleva cada frase a su lugar.', { doc: CEIBA,
        voces: [{ nombre: 'la ceiba', rol: 'árbol' }, { nombre: 'los murciélagos', rol: 'animales' }, { nombre: 'los vecinos', rol: 'personas' }],
        citas: [{ t: '«Bajo **ella** se hacían las reuniones.»', de: 0 }, { t: '«**Visitan** sus flores de noche.» ¿Quiénes?', de: 1 }, { t: '«Se **opusieron** a cortarla.» ¿Quiénes?', de: 2 }] },
        '«Ella» es la ceiba; los que visitan las flores son los murciélagos, y los que se opusieron, los vecinos.',
        'Busca en la misma oración o en la anterior quién hace cada cosa o a qué palabra femenina remite el pronombre.')],
    ['icf-lc-bases-3', '«Sin embargo» presenta algo que contrasta con lo anterior.',
      Q('En el párrafo 1, la expresión «sin embargo» introduce:', ['Un cambio frente a la falta de libros que se acaba de describir', 'Una causa de que hubiera pocos libros', 'Un ejemplo de los libros viejos', 'Una conclusión de todo el texto'], 0,
        'Primero se describe que casi no había libros; «sin embargo» anuncia lo contrario: empezó a llegar la lancha cargada de libros.',
        'Compara lo que se dice antes y después del conector: ¿van en la misma dirección o chocan?')],
    ['icf-lc-bases-3', 'Cada conector une dos ideas con una relación: causa, contraste o suma.',
      x('lc-puente', 'Lleva cada conector a su unión. Sobran dos.', { doc: CARRERA, extra: ['porque', 'por ejemplo'] },
        'Llegar sin caminar resulta del entrenamiento («por eso»); seguir a pesar del dolor es un contraste («sin embargo»), y conocer corredores se suma a la medalla («además»).',
        'Pregúntate en cada unión si la segunda idea resulta de la primera, choca con ella o se le suma.')],
    ['icf-lc-bases-3', '«Pues» en medio de la oración suele presentar una causa.',
      x('lc-lupa', '¿Qué relación marca «pues» en esta oración?', { frase: 'No fui a la fiesta, pues tenía examen al otro día.', palabra: 'pues',
        opciones: ['porque', 'aunque', 'después'], answer: 0 },
        'Tener examen es la razón de no ir a la fiesta: «pues» presenta la causa.',
        'Pregúntate qué hay entre no ir a la fiesta y tener examen: ¿una razón, un choque o un orden en el tiempo?')],
    ['icf-lc-bases-4', 'Para saber qué hace un párrafo, mira qué agrega frente al anterior.',
      Q('El párrafo 2 cumple la función de:', ['Presentar quién tuvo la idea y cómo la puso en marcha', 'Describir lo que pasa en el muelle', 'Contar los resultados del proyecto', 'Mostrar las dificultades del proyecto'], 0,
        'El párrafo 2 cuenta que la idea fue de Yolanda, cómo reunió los libros y quién le ayuda con la lancha. El muelle, los resultados y las dificultades vienen después.',
        'Ponle una etiqueta corta a cada párrafo y mira cuál corresponde al segundo.')],
    ['icf-lc-bases-4', 'Etiqueta cada párrafo para saber qué hace en el texto.',
      x('lc-esquema', 'Arma el mapa del reportaje. Sobra una ficha.', { doc: AZOTEA, casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }],
        answer: ['describe cómo era el lugar', 'cuenta la propuesta', 'muestra el resultado', 'dice lo que hace falta'], extra: ['da una opinión del rector'] },
        'El reportaje va de cómo era la azotea a la propuesta, el resultado y lo que falta. El rector no opina en ninguna parte.',
        'Ponle un verbo a cada párrafo: describe, cuenta, muestra o dice. Los subtítulos ayudan con el primero y el último.')],
    ['icf-lc-bases-4', 'En un texto largo, el orden de los hechos ayuda a ubicar cada parte.',
      x('lc-ordena', 'La crónica se desordenó. La primera parte está fija: ordena las demás.', { doc: PUENTE, fija: [0] },
        'Primero el cruce por las piedras, luego la creciente, «entonces» la reunión de materiales, el puente terminado y, al final, cómo están hoy los niños.',
        'Busca las palabras que marcan el tiempo (un invierno, entonces, en dos meses, hoy) y sigue la historia de la quebrada.')],
  ]);
})());
